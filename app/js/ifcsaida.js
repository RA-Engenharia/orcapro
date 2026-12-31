/*RA:3ae496182b020aff98cdc81be38dc75a:3f4075ea311a53918dbbf30e55db42ca*/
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
"madeira": 0xb88a5a, "madeira serrada": 0xb88a5a, "vidro": 0x9fd3f0, "alumínio": 0xc9ced6, "aço": 0x8a8f96, "metal": 0x8a8f96 };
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
d(fa && fa.caixas).forEach(function (Qd) { if (Qd && Qd.id != null && Qd.conc && typeof Qd.conc.rotulo === "string" && /A CALCULAR/.test(Qd.conc.rotulo)) wa[String(Qd.id)] = Qd.conc.rotulo; });
function xa(Qd, Rd) { pa++; oa.push("#" + pa + "=" + Qd + "(" + Rd.join(",") + ");"); return pa; }
var ya = String(ga.semente || ga.projeto || "orcapro");
function za(Qd) { return f(p(ya + "|" + Qd)); }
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
var Ya = d(ga.niveis).filter(function (Qd) { return Qd && isFinite(Number(Qd.elevacao)); })
.map(function (Qd) { return { nome: String(Qd.nome || "Nível"), elevacao: Number(Qd.elevacao), id: Qd.id }; })
.sort(function (Qd, Rd) { return Qd.elevacao - Rd.elevacao; });
if (!Ya.length) Ya = [{ nome: "Térreo", elevacao: 0 }];
Ya.forEach(function (Qd, Rd) {
var Sd = xa("IFCCARTESIANPOINT", [l([0, 0, Qd.elevacao])]);
var Td = xa("IFCAXIS2PLACEMENT3D", [k(Sd), k(Ka), k(La)]);
Qd.pl = xa("IFCLOCALPLACEMENT", [k(Wa), k(Td)]);
Qd.ent = xa("IFCBUILDINGSTOREY", [za("nivel:" + (Qd.id || Qd.nome + "@" + Qd.elevacao)), Ha, f(Qd.nome), "$", "$", k(Qd.pl), "$", "$", i("ELEMENT"), g(Qd.elevacao)]);
Qd.contidos = [];
});
xa("IFCRELAGGREGATES", [za("rel:edificio-niveis"), Ha, "$", "$", k(Xa), j(Ya.map(function (Qd) { return k(Qd.ent); }))]);
function Za(Qd) {
var Rd = Ya[0];
Ya.forEach(function (Sd) { if (Sd.elevacao <= Qd + 0.01) Rd = Sd; });
return Rd;
}
function _a(Qd, Rd) {
if (Qd && Qd.nivelId != null) for (var Sd = 0; Sd < Ya.length; Sd++) if (Ya[Sd].id != null && String(Ya[Sd].id) === String(Qd.nivelId)) return Ya[Sd];
return Za(Rd);
}
function $a(Qd, Rd) { var Sd = r(Qd); Sd[2] -= Rd.elevacao; return Sd; }
var ab = {};
function bb(Qd) { Qd = x(Qd); var Rd = g(Qd[0]) + "," + g(Qd[1]) + "," + g(Qd[2]); if (!ab[Rd]) ab[Rd] = xa("IFCDIRECTION", [l(Qd)]); return ab[Rd]; }
function cb(Qd) { return xa("IFCCARTESIANPOINT", [l(Qd)]); }
function db(Qd, Rd, Sd) { return xa("IFCAXIS2PLACEMENT3D", [k(cb(Qd)), k(bb(Rd || [0, 0, 1])), k(bb(Sd || [1, 0, 0]))]); }
function eb(Qd, Rd, Sd, Td) { return xa("IFCLOCALPLACEMENT", [Qd ? k(Qd) : "$", k(db(Rd, Sd, Td))]); }
var fb = {};
var gb = ga.materiaisProjeto && ga.materiaisProjeto.porId ? ga.materiaisProjeto : null, hb = null;
function ib(Qd) { return function (Rd) { hb = gb && Rd && Rd.materialProj ? (gb.porId[String(Rd.materialProj)] || null) : null; try { return Qd.apply(this, arguments); } finally { hb = null; } }; }
function jb(Qd, Rd) {
Qd = String(Qd || "Indefinido").trim() || "Indefinido";
if (fb[Qd]) return fb[Qd];
var Sd = gb && gb.porNome ? gb.porNome[Qd] : null;
var Td = Sd ? Sd.cor : (Rd != null ? Rd : Z(Qd));
var Ud = xa("IFCCOLOURRGB", ["$", g(((Td >> 16) & 255) / 255), g(((Td >> 8) & 255) / 255), g((Td & 255) / 255)]);
var Vd = /vidro/i.test(Qd);
var Wd = xa("IFCSURFACESTYLESHADING", [k(Ud), g(Sd ? Sd.transparencia : (Vd ? 0.65 : 0))]);
var Xd = xa("IFCSURFACESTYLE", [f(Qd), i("BOTH"), j([k(Wd)])]);
var Yd = xa("IFCMATERIAL", [f(Qd), "$", "$"]);
var Zd = xa("IFCSTYLEDITEM", ["$", j([k(Xd)]), "$"]);
var _d = xa("IFCSTYLEDREPRESENTATION", [k(Pa), f("Style"), f("Material"), j([k(Zd)])]);
xa("IFCMATERIALDEFINITIONREPRESENTATION", ["$", "$", j([k(_d)]), k(Yd)]);
fb[Qd] = { m: Yd, estilo: Xd, elementos: [] };
return fb[Qd];
}
function kb(Qd, Rd, Sd) { if (hb) { Rd = hb.nome; Sd = null; } xa("IFCSTYLEDITEM", [k(Qd), j([k(jb(Rd, Sd).estilo)]), "$"]); }
var lb = null, mb = {};
function nb(Qd, Rd) {
Qd = String(Qd || "").trim(); if (!Qd) return null;
if (!lb) lb = xa("IFCCLASSIFICATION", ["$", "$", "$", f("Código de orçamento OrçaPRO"), f("Composição do orçamento (SINAPI ou própria) ligada à peça no OrçaPRO"), "$", "$"]);
if (!mb[Qd]) mb[Qd] = { r: xa("IFCCLASSIFICATIONREFERENCE", ["$", f(Qd), f(Rd ? Rd + " " + Qd : Qd), k(lb), "$", "$"]), elementos: [] };
return mb[Qd];
}
function ob(Qd, Rd) { return xa("IFCRECTANGLEPROFILEDEF", [i("AREA"), "$", k(Na), g(Qd), g(Rd)]); }
var pb = {};
function qb(Qd, Rd, Sd) { var Td = xa("IFCEXTRUDEDAREASOLID", [k(Qd), k(Rd), k(bb([0, 0, 1])), g(Sd)]); pb[Td] = 1; return Td; }
function rb(Qd, Rd, Sd) {
if (Rd === "Brep" && Qd.some(function (Ud) { return pb[Ud]; })) Rd = "SolidModel";
var Td = [xa("IFCSHAPEREPRESENTATION", [k(Pa), f("Body"), f(Rd), j(Qd.map(k))])];
(Sd || []).forEach(function (Ud) { Td.unshift(Ud); });
return xa("IFCPRODUCTDEFINITIONSHAPE", ["$", "$", j(Td.map(k))]);
}
function sb(Qd, Rd, Sd) {
if (!Rd) Rd = Sd ? "OrcaPRO_Quantidades" : "OrcaPRO_Parametros";
var Td = Qd.conj || (Qd.conj = { ordem: [], por: {} });
if (!Td.por[Rd]) { Td.por[Rd] = { nome: Rd, qto: !!Sd, ordem: [], props: {} }; Td.ordem.push(Rd); }
return Td.por[Rd];
}
function tb(Qd, Rd, Sd, Td, Ud) {
if (!Qd.props[Rd]) Qd.ordem.push(Rd);
if (Qd.qto && !vb[Sd]) { qa.push("quantidade " + Qd.nome + "." + Rd + ": tipo desconhecido (" + Sd + ") — ficou de fora do IFC"); return; }
Qd.props[Rd] = { tipo: Sd, valor: Td, def: Ud || null };
}
function ub(Qd, Rd, Sd) {
Sd.filter(function (Td) { return Td && Td[2] != null && Td[2] !== ""; }).forEach(function (Td) { tb(sb(Qd, Rd, false), Td[0], Td[1], Td[2]); });
}
var vb = { L: "IFCQUANTITYLENGTH", A: "IFCQUANTITYAREA", V: "IFCQUANTITYVOLUME", C: "IFCQUANTITYCOUNT", W: "IFCQUANTITYWEIGHT" };
function wb(Qd, Rd, Sd) {
Sd.filter(function (Td) { return Td && isFinite(Number(Td[2])); }).forEach(function (Td) { tb(sb(Qd, Rd, true), Td[0], Td[1], Number(Td[2])); });
}
function xb(Qd, Rd) {
if (ha && Qd === "IFCCOUNTMEASURE") return Qd + "(" + String(Math.round(Rd)) + ")";
return Qd + "(" + (Qd === "IFCBOOLEAN" ? (Rd ? ".T." : ".F.") : (/MEASURE|IFCREAL|IFCINTEGER|IFCCOUNT/.test(Qd) ? (Qd === "IFCINTEGER" ? String(Math.round(Rd)) : h(Rd)) : f(Rd))) + ")";
}
function yb(Qd, Rd, Sd) {
var Td = [];
if (ha) d(Qd.conj && Qd.conj.ordem).slice().forEach(function (Ud) {
if (!/^(Pset|Qto)_/.test(Ud)) return;
var Vd = Qd.conj.por[Ud];
Vd.ordem = Vd.ordem.filter(function (Wd) {
if (aa(Ud, Qd.entidade || Qd.classe, Wd)) return true;
var Xd = Vd.props[Wd]; tb(sb(Qd, $(Ud, Vd.qto), Vd.qto), Wd, Xd.tipo, Xd.valor, Xd.def); delete Vd.props[Wd];
return false;
});
});
d(Qd.conj && Qd.conj.ordem).forEach(function (Ud) {
var Vd = Qd.conj.por[Ud]; if (!Vd.ordem.length) return;
if (Vd.qto) {
if (Sd) Qd.qto = Qd.qto || {};
var Wd = Vd.ordem.map(function (_d) { var $d = Vd.props[_d]; if (Sd) Qd.qto[_d] = $d.valor; return xa(vb[$d.tipo], [f(_d), "$", "$", ha && $d.tipo === "C" ? String(Math.round($d.valor)) : h($d.valor), "$"]); });
var Xd = xa("IFCELEMENTQUANTITY", [za((Sd ? "qto:" : "tqto:") + Rd + ":" + Ud), Ha, f(Ud), "$", f("OrçaPRO — medido na geometria modelada"), j(Wd.map(k))]);
if (Sd) xa("IFCRELDEFINESBYPROPERTIES", [za("rdq:" + Rd + ":" + Ud), Ha, "$", "$", j([k(Qd.ent)]), k(Xd)]);
Td.push(Xd);
} else {
var Yd = Vd.ordem.map(function (_d) { var $d = Vd.props[_d]; return xa("IFCPROPERTYSINGLEVALUE", [f(_d), "$", xb($d.tipo, $d.valor), "$"]); });
var Zd = xa("IFCPROPERTYSET", [za((Sd ? "pset:" : "tpset:") + Rd + ":" + Ud), Ha, f(Ud), "$", j(Yd.map(k))]);
if (Sd) xa("IFCRELDEFINESBYPROPERTIES", [za("rdp:" + Rd + ":" + Ud), Ha, "$", "$", j([k(Qd.ent)]), k(Zd)]);
Td.push(Zd);
}
});
return Td;
}
function zb(Qd, Rd, Sd, Td, Ud, Vd, Wd, Xd, Yd, Zd) {
Zd = Zd || {};
var _d = Rd !== "IFCOPENINGELEMENT" ? wa[String(Qd)] : null;
if (_d && !(Td && String(Td).indexOf(_d) >= 0)) Td = (Td || Sd) + " — " + _d;
var $d = Zd.semente || ("el:" + Qd);
var ae = Rd !== "IFCOPENINGELEMENT" ? ua[Qd] : null, be = ae && ae.marca ? String(ae.marca) : "";
if (!be && Zd.marca) be = String(Zd.marca);
var ce = be ? f(be) : f("ORC_edit_" + Qd), de = be ? f("ORC_edit_" + Qd) : "$";
var ee = Yd || Za(Xd), fe = [f(p(ya + "|" + $d)), Ha, f(Sd), de, Td ? f(Td) : "$", k(Ud), Vd ? k(Vd) : "$", ce];
if (Zd.espacial) fe = [f(p(ya + "|" + $d)), Ha, f(Sd), f("ORC_edit_" + Qd), Td ? f(Td) : "$", k(Ud), Vd ? k(Vd) : "$"];
fe = fe.concat(Wd || []);
var ge = xa(Rd, fe);
if (Zd.espacial) (ee.espacos = ee.espacos || []).push(ge);
else if (Rd !== "IFCOPENINGELEMENT" && !Zd.parte) ee.contidos.push(ge);
ra[Rd] = (ra[Rd] || 0) + 1;
var he = { chave: Qd, ent: ge, entidade: Rd, nome: Sd, nivel: ee.nome, guid: p(ya + "|" + $d) };
var ie = d(Wd).filter(function (ke) { return /^\.[A-Z_]+\.$/.test(String(ke)); });
he.pre = ie.length ? String(Rd === "IFCDOOR" || Rd === "IFCWINDOW" ? ie[0] : ie[ie.length - 1]).replace(/\./g, "") : null;
if (ae) { he.reg = ae; he.marca = be || null; }
ta.push(he);
if (Zd.parte) he.parteDe = Zd.parte;
var je = Zd.mapa || S[Rd];
if (je && R[je]) { he.mapa = je; he.revit = R[je].revit; }
if (Rd !== "IFCOPENINGELEMENT") sa.push(he);
return he;
}
function Ab(Qd, Rd) { if (hb) Rd = hb.nome; var Sd = jb(Rd); Sd.elementos.push(Qd.ent); Qd.material = String(Rd); }
function Bb(Qd, Rd, Sd) {
Qd.codigos = [];
d(Rd).forEach(function (Td) { var Ud = nb(Td, Sd); if (Ud && Ud.elementos.indexOf(Qd.ent) < 0) { Ud.elementos.push(Qd.ent); Qd.codigos.push(String(Td).trim()); } });
}
function Cb(Qd, Rd) {
ub(Qd, "OrcaPRO_Origem", [["Origem", "IFCLABEL", "Criado no OrçaPRO"], ["IdOrcaPRO", "IFCIDENTIFIER", Qd.chave]].concat(Rd || []));
}
var Db = fa || {}, Eb = typeof ga.avaliarFam === "function" ? ga.avaliarFam : function () { return null; };
var Fb = ja && ja.vaosDasParedes ? ja.vaosDasParedes(Db, Eb) : {};
var Gb = b("BimParam", "./bimparam.js"), Hb = null;
function Ib(Qd) { var Rd = /^(.*):lance:(\d+)$/.exec(String(Qd.id)); return Rd ? Rd[1] + ":lance" + (Number(Rd[2]) + 1) : String(Qd.id); }
if (Gb && typeof Gb.resolver === "function") {
try {
Hb = Gb.resolver(Db, { avaliarFam: Eb, categoriaFam: ga.categoriaFam, nomeFam: ga.nomeFam, familia: ga.familia, niveis: ga.niveis,
projeto: ga.parametrosProjeto, ifcGuid: function (Qd) { return p(ya + "|el:" + Ib(Qd)); } });
Hb.pecas.forEach(function (Qd) { ua[Ib(Qd)] = Qd; });
Hb.avisos.forEach(function (Qd) { qa.push("registro de parâmetros: " + Qd); });
} catch (Qd) { qa.push("registro de parâmetros (js/bimparam.js) falhou: " + (Qd && Qd.message) + " — os Psets/Qtos do registro ficaram de fora"); Hb = null; }
} else qa.push("o registro de parâmetros (js/bimparam.js) não carregou: os Psets/Qtos, a marca e os tipos que saem dele ficaram de fora do IFC");
var Jb = {};
function Kb(Qd) { return xa("IFCCARTESIANPOINT", [m(Qd)]); }
function Lb(Qd) { return xa("IFCPOLYLINE", [j(Qd.concat([Qd[0]]).map(function (Rd) { return k(Kb(Rd)); }))]); }
function Mb(Qd, Rd, Sd, Td) {
function Ud(Xd) {
var Yd = U(Xd);
if (Yd.length >= 3 && V(Yd)) qa.push((Td || "perfil" + (Sd ? " " + Sd : "")) + ": o contorno se cruza — o Revit ignora a polilinha autointersectante e a peça chega sem sólido");
return Yd;
}
Qd = Ud(Qd); Rd = d(Rd).map(Ud);
var Vd = Lb(C(Qd, true)), Wd = Rd.filter(function (Xd) { return Xd.length >= 3; });
if (!Wd.length) return xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), Sd ? f(Sd) : "$", k(Vd)]);
return xa("IFCARBITRARYPROFILEDEFWITHVOIDS", [i("AREA"), Sd ? f(Sd) : "$", k(Vd), j(Wd.map(function (Xd) { return k(Lb(C(Xd, false))); }))]);
}
function Nb(Qd) { return xa("IFCCIRCLEPROFILEDEF", [i("AREA"), "$", k(Na), g(Qd)]); }
function Ob(Qd, Rd, Sd) {
if (Rd && !Sd) { var Td = x(Rd), Ud = Math.abs(Td[0]) > 1 - 1e-9 ? [0, 1, 0] : [1, 0, 0]; Sd = x(s(Ud, u(Td, v(Ud, Td)))); }
return xa("IFCAXIS2PLACEMENT3D", [k(cb(Qd)), Rd ? k(bb(Rd)) : "$", Sd ? k(bb(Sd)) : "$"]);
}
function Pb(Qd) {
var Rd = {}, Sd = [];
function Td(Ud) { var Vd = g(Ud[0]) + "," + g(Ud[1]) + "," + g(Ud[2]); if (!Rd[Vd]) Rd[Vd] = xa("IFCCARTESIANPOINT", [l(Ud)]); return Rd[Vd]; }
Qd.forEach(function (Ud) {
var Vd = [];
Ud.forEach(function (Xd) { var Yd = Td(Xd); if (Vd[Vd.length - 1] !== Yd) Vd.push(Yd); });
while (Vd.length > 1 && Vd[0] === Vd[Vd.length - 1]) Vd.pop();
if (Vd.length < 3) return;
var Wd = xa("IFCPOLYLOOP", [j(Vd.map(k))]);
Sd.push(xa("IFCFACE", [j([k(xa("IFCFACEOUTERBOUND", [k(Wd), ".T."]))])]));
});
return Sd.length >= 4 ? xa("IFCFACETEDBREP", [k(xa("IFCCLOSEDSHELL", [j(Sd.map(k))]))]) : null;
}
function Qb(Qd, Rd, Sd) {
var Td = Qd.length, Ud = Qd.map(function (Zd) { return [Zd[0], Zd[1], Rd]; }), Vd = Qd.map(function (Zd, _d) { return [Zd[0], Zd[1], Sd[_d]]; }), Wd = [Ud.slice().reverse(), Vd];
for (var Xd = 0; Xd < Td; Xd++) { var Yd = (Xd + 1) % Td; Wd.push([Ud[Xd], Ud[Yd], Vd[Yd], Vd[Xd]]); }
return Pb(Wd);
}
var Rb = {}, Sb = [];
function Tb(Qd, Rd, Sd, Td) {
var Ud = Qd + "|" + Rd + "|" + Sd;
if (!Rb[Ud]) {
Rb[Ud] = { t: xa(Qd + "TYPE", [za("tipo:" + Ud), Ha, f(Rd), "$", "$", "$", "$", "$", Sd === "USERDEFINED" ? f(Rd) : "$", i(Sd)]), els: [] };
Sb.push(Ud);
}
Rb[Ud].els.push(Td.ent); Td.tipoIfc = Qd + "TYPE";
}
function Ub(Qd, Rd) { var Sd = [-Rd[1], Rd[0], 0]; return function (Td) { var Ud = s(Td, Qd); return [v(Ud, Rd), v(Ud, Sd), Ud[2]]; }; }
var Vb = b("BimMetal", "./metalpeca.js"), Wb = b("BimMetalFab", "./metalfab.js"), Xb = {}, Yb = null, Zb = {};
var _b = [[/terça/i, "PURLIN"], [/contravento/i, "BRACE"], [/banzo/i, "CHORD"], [/montante/i, "POST"], [/diagonal/i, "STRUT"]];
function $b(Qd, Rd, Sd) {
var Td = r(Qd.U), Ud = r(Qd.W), Vd = r(Qd.Vv), Wd = v(w(Ud, Td), Vd) < 0 ? -1 : 1;
var Xd = Qd.poli.map(function (ge) { return [ge[0], Wd * ge[1]]; }), Yd = d(Qd.furos).map(function (ge) { return ge.map(function (he) { return [he[0], Wd * he[1]]; }); });
if (Qd.cisalha && Sd) {
var Zd = C(Qd.poli, true), _d = v(w(Qd.U, Qd.Vv), Qd.W) > 0;
var $d = Zd.map(function (ge) { return $a(Qd.ponto(ge[0], ge[1], Qd.z0), Rd); }), ae = Zd.map(function (ge) { return $a(Qd.ponto(ge[0], ge[1], Qd.z1), Rd); });
var be = [$d.slice().reverse(), ae.slice()];
for (var ce = 0; ce < Zd.length; ce++) { var de = (ce + 1) % Zd.length; be.push([$d[ce], $d[de], ae[de], ae[ce]]); }
if (!_d) be = be.map(function (ge) { return ge.slice().reverse(); });
return { item: Pb(be), tipo: "Brep" };
}
var ee = Mb(Xd, Yd, null, "peça metálica");
var fe = xa("IFCAXIS2PLACEMENT3D", [k(cb($a(Qd.ponto(0, 0, Qd.z0), Rd))), k(bb(Ud)), k(bb(Td))]);
return { item: qb(ee, fe, Qd.z1 - Qd.z0), tipo: "SweptSolid" };
}
function ac(Qd) {
if (!Vb) { qa.push("peça metálica " + Qd.id + ": o motor da metálica (js/metalpeca.js) não carregou — ficou de fora"); return; }
var Rd = Qd.metal, Sd = Vb.solidos(Qd);
if (!Sd.length) { qa.push("peça metálica " + Qd.id + " sem geometria — ficou de fora"); return; }
var Td = c(Qd.cy, 0) - c(Qd.altura, 0) / 2, Ud = Za(Td), Vd = [], Wd = {};
var Xd = Sd.some(function (me) { return d(me.furos).length; });
var Yd = b("BimMetalAcab", "./metalacab.js"), Zd = Qd.acab && Yd ? Yd.normalizar(Qd.acab, Rd.aco) : null;
var _d = ("Aço " + (Rd.aco || (Rd.kind === "parafuso" ? ((dc(Rd.classe) || {}).nome || Rd.classe) : ""))).trim() + (Zd ? " — " + Yd.rotulo(Zd) : "");
var $d = Zd ? parseInt(String(Zd.cor).slice(1), 16) : null;
Sd.forEach(function (me) {
if (me.cisalha && Xd) qa.push("peça metálica " + Qd.id + ": tubo com corte inclinado foi como prisma reto no IFC (o corte está no DSTV)");
var ne = $b(me, Ud, !Xd); if (!ne || !ne.item) return;
if (Zd) kb(ne.item, _d, $d); else kb(ne.item, "Aço");
Vd.push(ne.item); Wd[ne.tipo] = 1;
});
if (!Vd.length) { qa.push("peça metálica " + Qd.id + ": o sólido não fechou — ficou de fora"); return; }
var ae = Object.keys(Wd).length === 1 ? Object.keys(Wd)[0] : "SolidModel";
var be = eb(Ud.pl, [0, 0, 0]), ce = Vb.nome(Qd), de, ee, fe = Rd.papel;
if (Rd.kind === "parafuso") { de = "IFCMECHANICALFASTENER"; ee = [g(c(Rd.db, 0) / 1000), g(c(Rd.Lmm, 0) / 1000), i(Rd.chumbador ? "ANCHORBOLT" : "BOLT")]; }
else if (Rd.kind === "chapa") { de = "IFCPLATE"; ee = [i("USERDEFINED")]; }
else if (Rd.kind === "perfil") {
de = Qd.ifc === "IFCCOLUMN" ? "IFCCOLUMN" : (Qd.ifc === "IFCBEAM" ? "IFCBEAM" : "IFCMEMBER");
var ge = de === "IFCCOLUMN" ? "COLUMN" : (de === "IFCBEAM" ? "BEAM" : "MEMBER");
_b.forEach(function (me) { if (de === "IFCMEMBER" && me[0].test(Rd.papel)) ge = me[1]; });
ee = [i(ge)];
} else { de = "IFCDISCRETEACCESSORY"; ee = [i("USERDEFINED")]; }
var he = zb(Qd.id, de, ce, fe, be, rb(Vd, ae), ee, Td, Ud, { marca: Qd.marca || null });
Ab(he, _d);
var ie = [["Funcao", "IFCLABEL", Rd.papel], ["Aco", "IFCLABEL", Rd.aco || ""], ["Massa", "IFCMASSMEASURE", Qd.massa], ["Ligacao", "IFCIDENTIFIER", Rd.lig || ""]];
if (Zd) ie.push(["Acabamento", "IFCLABEL", Yd.tipoNome(Zd.tipo)], ["CorAcabamento", "IFCLABEL", Yd.corRotulo(Zd)]); if (Zd && Zd.ral) ie.push(["CorRAL", "IFCLABEL", "RAL " + Zd.ral]);
if (Rd.kind === "chapa") ie.push(["Espessura", "IFCPOSITIVELENGTHMEASURE", Rd.t]);
if (Rd.kind === "perfil") ie.push(["Perfil", "IFCLABEL", Rd.perfilRotulo || (Rd.perfil && (Rd.perfil.cat || Rd.perfil.forma))], ["Comprimento", "IFCPOSITIVELENGTHMEASURE", Rd.L]);
if (Rd.kind === "parafuso") ie.push(["Classe", "IFCLABEL", Rd.classe], ["Comprimento", "IFCPOSITIVELENGTHMEASURE", c(Rd.Lmm, 0) / 1000], ["Aperto", "IFCPOSITIVELENGTHMEASURE", Rd.aperto]);
if (Rd.solda) ie.push(["Solda", "IFCLABEL", (Rd.solda.tipo === "topo" ? "Topo" : "Filete") + " " + Rd.solda.perna + " mm" + (Rd.solda.campo ? " (campo)" : " (oficina)")]);
ub(he, "OrcaPRO_Fabricacao", ie);
if (Rd.kind === "parafuso") {
var je = b("BimMetalNorma", "./metalnorma.js"), ke = je ? je.parafuso(Rd.id) : null;
ub(he, "Pset_MechanicalFastenerBolt", [["ThreadDiameter", "IFCPOSITIVELENGTHMEASURE", c(Rd.db, 0) / 1000], ["NutsCount", "IFCCOUNTMEASURE", 1], ["WashersCount", "IFCCOUNTMEASURE", c(Rd.arrCabeca, 0) + c(Rd.arrPorca, 0)],
["HeadShape", "IFCLABEL", Rd.chumbador ? "" : "Sextavada"], ["NutShape", "IFCLABEL", "Sextavada"]]);
var le = (je && je.CLASSES[Rd.classe]) || { norma: Rd.classe };
if (!Yb) Yb = xa("IFCCLASSIFICATION", ["$", "$", "$", f("Normas de parafusos e chumbadores"), f("Classe e norma do fixador (NativBIM — metálica)"), "$", "$"]);
if (!Zb[Rd.classe]) Zb[Rd.classe] = { r: xa("IFCCLASSIFICATIONREFERENCE", ["$", f(Rd.classe), f(le.norma), k(Yb), "$", "$"]), els: [] };
Zb[Rd.classe].els.push(he.ent);
void ke;
}
wb(he, Rd.kind === "chapa" ? "Qto_PlateBaseQuantities" : (Rd.kind === "perfil" ? (de === "IFCCOLUMN" ? "Qto_ColumnBaseQuantities" : (de === "IFCBEAM" ? "Qto_BeamBaseQuantities" : "Qto_MemberBaseQuantities")) : "Qto_BuildingElementProxyQuantities"),
[["NetVolume", "V", Qd.volume], ["NetWeight", "W", Qd.massa]].concat(Rd.kind === "perfil" ? [["Length", "L", Rd.L]] : []).concat(Rd.kind === "chapa" ? [["NetArea", "A", Rd.dim && Rd.dim.areaLiq]] : []));
Cb(he, [["Modelador", "IFCLABEL", "Metálica"]]);
he.volume = e(c(Qd.volume, 0)); he.massa = c(Qd.massa, 0); he.metal = Rd.kind;
Xb[String(Qd.id)] = he;
}
var bc = { telha: 0xc7ced6, rufo: 0xb3bac2, alvenaria: 0xbdb9b2, concreto: 0xc7c7c4 };
function cc(Qd) {
if (!Vb) { qa.push("vedação " + Qd.id + ": o motor de peças (js/metalpeca.js) não carregou — ficou de fora"); return; }
var Rd = Qd.vedacao || {}, Sd = Vb.solidos(Qd);
if (!Sd.length) { qa.push("vedação " + Qd.id + " sem geometria — ficou de fora"); return; }
var Td = c(Qd.cy, 0) - c(Qd.altura, 0) / 2, Ud = Za(Td), Vd = [], Wd = {};
var Xd = Rd.telha || null, Yd = Rd.parede || null, Zd = Xd && Xd.nome ? "Telha " + Xd.nome : (Yd && Yd.nome ? Yd.nome : (Rd.material === "rufo" ? "Aço galvanizado (rufos e arremates)" : "Vedação"));
Sd.forEach(function (de) { var ee = $b(de, Ud, true); if (!ee || !ee.item) return; kb(ee.item, Zd, bc[Rd.material] != null ? bc[Rd.material] : bc.rufo); Vd.push(ee.item); Wd[ee.tipo] = 1; });
if (!Vd.length) { qa.push("vedação " + Qd.id + ": o sólido não fechou — ficou de fora"); return; }
var _d = Object.keys(Wd).length === 1 ? Object.keys(Wd)[0] : "SolidModel";
var $d = Qd.ifc === "IFCWALL" ? "IFCWALL" : (Qd.ifc === "IFCPIPESEGMENT" ? "IFCPIPESEGMENT" : "IFCCOVERING");
var ae = String(Rd.ifcTipo || "NOTDEFINED").toUpperCase().replace(/[^A-Z_]/g, "") || "NOTDEFINED";
var be = zb(Qd.id, $d, String(Rd.nome || Rd.papel || "Vedação"), String(Rd.papel || ""), eb(Ud.pl, [0, 0, 0]), rb(Vd, _d), [i(ae)], Td, Ud, { marca: Qd.marca || null });
Ab(be, Zd);
ub(be, "OrcaPRO_Vedacao", [["Funcao", "IFCLABEL", Rd.papel], ["Face", "IFCLABEL", Rd.face], ["Telha", "IFCLABEL", Xd && Xd.nome], ["Parede", "IFCLABEL", Yd && Yd.nome],
["PesoPorArea_kN_m2", "IFCREAL", Xd ? Xd.peso : (Yd ? Yd.peso : null)], ["FonteDoPeso", "IFCLABEL", Xd ? [Xd.textoPeso, Xd.fonte].filter(Boolean).join(" — ") : (Yd ? Yd.fonte : null)],
["LarguraUtil", "IFCPOSITIVELENGTHMEASURE", Xd && Xd.larguraUtil], ["NumeroDeTelhas", "IFCCOUNTMEASURE", Rd.nPecas], ["ComprimentoDaTelha", "IFCPOSITIVELENGTHMEASURE", Rd.comprimentoPeca],
["Massa", "IFCMASSMEASURE", Qd.massa], ["MedidaDePartida", "IFCBOOLEAN", Rd.partida ? true : null]]);
var ce = $d === "IFCCOVERING" ? "Qto_CoveringBaseQuantities" : ($d === "IFCWALL" ? "Qto_WallBaseQuantities" : "Qto_PipeSegmentBaseQuantities");
wb(be, ce, [["NetArea", "A", Rd.area], ["Length", "L", Rd.comprimento], ["NetVolume", "V", Qd.volume], ["NetWeight", "W", Qd.massa]]);
Cb(be, [["Modelador", "IFCLABEL", "Metálica — vedação"]]);
be.volume = e(c(Qd.volume, 0)); be.massa = c(Qd.massa, 0); be.vedacao = Rd.papel || "";
}
function dc(Qd) { var Rd = b("BimMetalNorma", "./metalnorma.js"); return Rd && Rd.CLASSES[Qd]; }
function ec() {
if (!Vb) return;
var Qd = 0;
d(Db.caixas).forEach(function (Zd) {
if (!Zd) return;
var _d = Vb.furosDe(Zd); if (!_d.length) return;
var $d = null;
for (var ae = 0; ae < ta.length; ae++) { var be = ta[ae]; if (String(be.chave) === String(Zd.id) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER)$/.test(be.entidade)) { $d = be; break; } }
var ce = Vb.membro(Zd); if (!$d || !ce) return;
_d.forEach(function (de, ee) {
var fe = Vb.furoMundo(ce, de); if (!fe) return;
var ge = Za(fe.P[1]), he = fe.t + 0.004, ie = c(de.d, c(de.db, 0) + 1.5) / 2000;
var je = $a([fe.P[0] - fe.eixo[0] * he / 2, fe.P[1] - fe.eixo[1] * he / 2, fe.P[2] - fe.eixo[2] * he / 2], ge), ke = r(fe.eixo);
var le = Math.abs(ke[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], me = x(s(le, u(ke, v(le, ke))));
var ne = qb(Nb(ie), Ob(je, ke, me), he);
var oe = Zd.id + "-furo" + (ee + 1);
var pe = zb(oe, "IFCOPENINGELEMENT", "Furo Ø" + c(de.d, 0) + " mm (" + (de.face || "") + ")", "Furo", eb(ge.pl, [0, 0, 0]), rb([ne], "SweptSolid"), [i("OPENING")], fe.P[1], ge);
xa("IFCRELVOIDSELEMENT", [za("void:" + oe), Ha, "$", "$", k($d.ent), k(pe.ent)]);
Qd++;
});
});
Object.keys(Zb).forEach(function (Zd) { var _d = Zb[Zd]; xa("IFCRELASSOCIATESCLASSIFICATION", [za("clsnorma:" + Zd), Ha, "$", "$", j(_d.els.map(k)), k(_d.r)]); });
if (!ga.fabricacao || !Wb) return;
var Rd = Wb.numerar(Db), Sd = 0;
Rd.conjuntos.forEach(function (Zd) {
Zd.conjuntos.forEach(function (_d, $d) {
var ae = _d.ids.map(function (fe) { return Xb[String(fe)] || ta.filter(function (ge) { return String(ge.chave) === String(fe) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER|IFCPLATE|IFCDISCRETEACCESSORY)$/.test(ge.entidade); })[0]; }).filter(Boolean);
if (!ae.length) return;
var be = ae[0], ce = Ya.filter(function (fe) { return fe.nome === be.nivel; })[0] || Ya[0];
var de = zb("conj:" + _d.principal, "IFCELEMENTASSEMBLY", Zd.marca, "Conjunto de montagem", eb(ce.pl, [0, 0, 0]), null, [i("FACTORY"), i("USERDEFINED")], ce.elevacao, ce, { marca: Zd.marca });
ub(de, "OrcaPRO_Fabricacao", [["Conjunto", "IFCLABEL", Zd.marca], ["PecaPrincipal", "IFCLABEL", Zd.principal], ["Partes", "IFCLABEL", Zd.partes.join(", ")], ["Massa", "IFCMASSMEASURE", Zd.massa]]);
var ee = ae.map(function (fe) { return fe.ent; });
Ya.forEach(function (fe) { fe.contidos = fe.contidos.filter(function (ge) { return ee.indexOf(ge) < 0; }); });
ae.forEach(function (fe) { fe.parteDe = de.ent; fe.conjunto = Zd.marca; ub(fe, "OrcaPRO_Fabricacao", [["Marca", "IFCLABEL", Rd.marcaDe[fe.chave] || ""], ["Conjunto", "IFCLABEL", Zd.marca]]); });
xa("IFCRELAGGREGATES", [za("conj:" + _d.principal + ":" + $d), Ha, f(Zd.marca), "$", k(de.ent), j(ee.map(k))]);
Sd++;
});
});
var Td = function (Zd) { return Xb[String(Zd)] || ta.filter(function (_d) { return String(_d.chave) === String(Zd) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER|IFCPLATE)$/.test(_d.entidade); })[0] || null; };
var Ud = {}, Vd = 0, Wd = 0;
function Xd(Zd) { return Ud[Zd] || (Ud[Zd] = { realiza: [], membros: [] }); }
function Yd(Zd, _d) { if (_d && Zd.indexOf(_d) < 0) Zd.push(_d); }
d(Db.caixas).forEach(function (Zd) {
if (!Zd || !Vb) return;
var _d = Td(Zd.id), $d = Zd.tipo === "metal" && Zd.metal ? Zd.metal : null;
d(Vb.furosDe(Zd)).forEach(function (ie) { if (ie && ie.lig != null && _d) Yd(Xd(String(ie.lig)).membros, _d); });
if (!$d || !_d) return;
if ($d.lig != null && ($d.kind === "parafuso" || $d.kind === "chapa")) Yd(Xd(String($d.lig)).realiza, _d);
var ae = $d.soldadaEm != null ? Td($d.soldadaEm) : null;
if ($d.kind === "chapa" && $d.lig != null && ae) Yd(Xd(String($d.lig)).membros, ae);
if ($d.kind === "chapa" && $d.solda && ae) {
var be = $d.solda, ce = be.tipo === "topo", de = Ya.filter(function (ie) { return ie.nome === _d.nivel; })[0] || Ya[0];
var ee = c(be.perna, 0), fe = ce ? (be.garganta != null ? c(be.garganta, 0) / 1000 : null) : e(0.7071 * ee / 1000);
var ge = "Solda " + (ce ? "de topo" : "de filete") + (ee > 0 ? " " + ee + " mm" : "") + (be.campo ? " (campo)" : " (oficina)");
var he = zb("solda:" + Zd.id, "IFCFASTENER", ge, "Solda", eb(de.pl, [0, 0, 0]), null, [i("WELD")], de.elevacao, de, {});
Tb("IFCFASTENER", ce ? "Solda de topo" : "Solda de filete", "WELD", he);
ub(he, "OrcaPRO_Solda", [["Tipo", "IFCLABEL", ce ? "Topo" : "Filete"], ["Perna", "IFCPOSITIVELENGTHMEASURE", ee > 0 ? ee / 1000 : null], ["Garganta", "IFCPOSITIVELENGTHMEASURE", fe],
["Comprimento", "IFCPOSITIVELENGTHMEASURE", be.comprimento != null && c(be.comprimento, 0) > 0 ? c(be.comprimento, 0) : null], ["Lados", "IFCLABEL", be.lados || ""], ["Local", "IFCLABEL", be.campo ? "Campo" : "Oficina"],
["Ligacao", "IFCIDENTIFIER", $d.lig != null ? String($d.lig) : ""], ["SoldaA", "IFCLABEL", _d.nome], ["SoldaEm", "IFCLABEL", ae.nome]]);
Cb(he, [["Modelador", "IFCLABEL", "Metálica — solda"]]);
he.metal = "solda"; he.massa = 0; he.volume = 0;
xa("IFCRELCONNECTSWITHREALIZINGELEMENTS", [za("solda-lig:" + Zd.id), Ha, f(ge), "$", "$", k(ae.ent), k(_d.ent), j([k(he.ent)]), f("Solda")]);
Vd++;
}
});
Object.keys(Ud).sort().forEach(function (Zd) {
var _d = Ud[Zd]; if (_d.membros.length < 2 || !_d.realiza.length) return;
_d.membros.slice(1).forEach(function ($d, ae) {
xa("IFCRELCONNECTSWITHREALIZINGELEMENTS", [za("lig-par:" + Zd + ":" + ae), Ha, f("Ligação " + Zd), "$", "$", k(_d.membros[0].ent), k($d.ent), j(_d.realiza.map(function (be) { return k(be.ent); })), f("Ligação parafusada")]);
Wd++;
});
});
void Qd; void Sd; void Vd; void Wd;
}
function fc(Qd) {
if (Qd.tipo === "metal" && Qd.metal) { ac(Qd); return true; }
if (Qd.tipo === "vedacao" && Qd.metal) { cc(Qd); return true; }
if (Qd.tipo === "parede" && Qd.b2) {
if (!la || !la.pecasParede) { qa.push("parede " + Qd.id + ": o motor da B2 (js/bimarq.js) não carregou — foi como caixa, sem a união dos cantos e o topo recortado"); return false; }
jc(Qd); return true;
}
if (Qd.tipo === "laje" && d(Qd.contorno).length >= 3) { pc(Qd); return true; }
if ((Qd.tipo === "pilar" || Qd.tipo === "viga") && Qd.perfil) {
if (!rc(Qd.perfil)) { qa.push((Qd.tipo === "pilar" ? "pilar " : "viga ") + Qd.id + ": perfil " + (Qd.perfil.forma || "?") + " sem perfil IFC4 correspondente — ficou de fora"); return true; }
if (Qd.tipo === "pilar") wc(Qd); else xc(Qd);
return true;
}
if (Qd.tipo === "escada") {
if (!Qd.escada || !(d(Qd.escada.lances).length || d(Qd.escada.prismas).length)) { qa.push("escada " + Qd.id + " sem lances calculados (parâmetros inválidos) — ficou de fora"); return true; }
yc(Qd); return true;
}
if (Qd.tipo === "guarda") {
if (!Qd.guarda || !(d(Qd.guarda.montantes).length || d(Qd.guarda.suportes).length)) { qa.push("guarda-corpo " + Qd.id + " sem caminho válido — ficou de fora"); return true; }
Ac(Qd); return true;
}
if (Qd.tipo === "rampa") {
if (!Qd.rampa || !d(Qd.rampa.lances).length) { qa.push("rampa " + Qd.id + " sem segmentos calculados (parâmetros inválidos) — ficou de fora"); return true; }
zc(Qd); return true;
}
return false;
}
var gc = {}, hc = {};
function ic(Qd) {
var Rd = Qd.tipoParede, Sd = d(Rd && Rd.camadas);
if (!Sd.length) return null;
var Td = Sd.reduce(function (Yd, Zd) { return Yd + c(Zd.e, 0); }, 0);
if (Math.abs(Td - c(Qd.espessura, 0)) > 5e-4) {
qa.push("parede " + Qd.id + ": as camadas do tipo \"" + Rd.rotulo + "\" somam " + g(Td) + " m e a parede tem " + g(Qd.espessura) + " m — foi com o material único, sem as camadas");
return null;
}
var Ud = String(Rd.id) + "|" + g(Td);
if (!gc[Ud]) {
var Vd = Sd.map(function (Yd) {
var Zd = String(Yd.rotulo || Yd.id || "Camada");
var _d = jb(Zd);
return xa("IFCMATERIALLAYER", [k(_d.m), g(c(Yd.e, 0)), "$", f(Zd), "$", f(Yd.face === "nucleo" ? "Núcleo" : (Yd.face === "fora" ? "Face de fora" : "Face de dentro")), "$"]);
});
gc[Ud] = xa("IFCMATERIALLAYERSET", [j(Vd.map(k)), f(Rd.rotulo), "$"]);
}
var Wd = !!Qd.inverterFaces, Xd = Ud + "|" + (Wd ? "+" : "-");
if (!hc[Xd]) hc[Xd] = { u: xa("IFCMATERIALLAYERSETUSAGE", [k(gc[Ud]), i("AXIS2"), i(Wd ? "POSITIVE" : "NEGATIVE"), g(Wd ? -Td / 2 : Td / 2), "$"]), elementos: [] };
return hc[Xd];
}
function jc(Qd) {
if (na && na.ehCurva(Qd)) return nc(Qd);
var Rd = la.frameDe(Qd), Sd = Rd.y0, Td = c(Qd.rotY, 0), Ud = [Math.cos(Td), Math.sin(Td), 0];
var Vd = _a(Qd, Sd), Wd = $a([Qd.cx, Sd, Qd.cz], Vd), Xd = Ub(Wd, Ud);
var Yd = eb(Vd.pl, Wd, [0, 0, 1], Ud);
var Zd = la.pecasParede(Qd, []), _d = [], $d = true;
Zd.pecas.forEach(function (ne) {
var oe = [], pe = [];
ne.pts.forEach(function (qe, re) {
var se = Xd($a([qe[0], ne.y0, qe[1]], Vd)), te = oe[oe.length - 1];
if (te && Math.abs(te[0] - se[0]) < 1e-9 && Math.abs(te[1] - se[1]) < 1e-9) return;
oe.push([se[0], se[1]]); pe.push(ne.ytopo[re] - Sd);
});
while (oe.length > 1 && Math.abs(oe[0][0] - oe[oe.length - 1][0]) < 1e-9 && Math.abs(oe[0][1] - oe[oe.length - 1][1]) < 1e-9) { oe.pop(); pe.pop(); }
if (oe.length < 3 || Math.abs(A(oe)) < 1e-12) return;
if (A(oe) < 0) { oe.reverse(); pe.reverse(); }
if (pe.some(function (qe) { return Math.abs(qe - pe[0]) > 1e-9; })) $d = false;
_d.push({ b: oe, z0: ne.y0 - Sd, zt: pe });
});
if (!_d.length) { qa.push("parede " + Qd.id + " sem volume depois das uniões e do topo — ficou de fora"); return; }
var ae = ic(Qd), be = ae ? d(Qd.tipoParede.camadas).filter(function (ne) { return ne.face === "nucleo"; })[0] : null;
var ce = be ? String(be.rotulo || "Núcleo") : G.parede;
var de = _d.map(function (ne) {
var oe = $d ? qb(Mb(ne.b), Ob([0, 0, ne.z0]), ne.zt[0] - ne.z0) : Qb(ne.b, ne.z0, ne.zt);
kb(oe, ce); return oe;
}).filter(Boolean);
var ee = Kb([-Rd.L / 2, 0]), fe = Kb([Rd.L / 2, 0]);
var ge = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(ee), k(fe)])]))])]);
var he = Qd.tipoParede ? String(Qd.tipoParede.rotulo) : "Parede " + String(Math.round(Qd.espessura * 1000) / 10).replace(".", ",") + " cm";
var ie = zb(Qd.id, "IFCWALL", "Parede " + Qd.id, he, Yd, rb(de, $d ? "SweptSolid" : "Brep", [ge]), [i("NOTDEFINED")], Sd, Vd);
if (ae) { ae.elementos.push(ie.ent); ie.material = ce; ie.camadas = d(Qd.tipoParede.camadas).map(function (ne) { return String(ne.rotulo || ne.id); }); }
else Ab(ie, ce);
ub(ie, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", he]]);
var je = Fb[Qd.id], ke = je ? je.areaVaos : 0, le = c(Qd.volume, 0), me = c(Qd.espessura, 0);
wb(ie, "Qto_WallBaseQuantities", [["GrossVolume", "V", le]]);
ub(ie, "OrcaPRO_Parede", [["UniaoCantos", "IFCBOOLEAN", Qd.unir !== false], ["AnexarTopo", "IFCBOOLEAN", !!Qd.anexarTopo],
["Juntas", "IFCLABEL", d(Qd.juntas).map(function (ne) { return ne.tipo + " com " + ne.com; }).join("; ") || null]]);
Bb(ie, d(Qd.servicos).map(function (ne) { return ne.codigo; })); Cb(ie, [["Modelador", "IFCLABEL", "B2"]]);
ie.volume = e(le - ke * me); ie.volumeBruto = e(le);
Jb[Qd.id] = { el: ie, pl: Yd, c: Qd, nivel: Vd, conflitos: je ? je.conflitos : [] };
kc(Qd, ie, Yd, Vd, je);
}
function kc(Qd, Rd, Sd, Td, Ud) {
var Vd = b("WoodFrameQuadro", "./woodframequadro.js");
if (!Vd || !Vd.ehWf || !Vd.ehWf(Qd)) return;
var Wd = Vd.paraParede(Qd, Ud && Ud.aceitos ? Ud.aceitos : []);
if (!Wd || !Wd.ok) { qa.push("Wood Frame " + Qd.id + ": quadro não gerado (" + (Wd && Wd.motivo ? Wd.motivo : "sem motivo") + ") — a parede saiu sem as peças"); return; }
var Xd = !!Qd.inverterFaces, Yd = c(Qd.comprimento, 0), Zd = eb(Sd, [0, 0, 0]), _d = [], $d = 0;
Wd.pecas.forEach(function (ae) {
if (ae.grupo !== "madeira") return;
var be = ae.pol ? ae.pol.map(function (ke) { return [ke[0] - Yd / 2, ke[1]]; }) : [[ae.u0 - Yd / 2, ae.y0], [ae.u1 - Yd / 2, ae.y0], [ae.u1 - Yd / 2, ae.y1], [ae.u0 - Yd / 2, ae.y1]];
var ce = Xd ? ae.w1 : -ae.w0, de = ae.w1 - ae.w0;
var ee = qb(Mb(be.map(function (ke) { return [ke[0], ke[1]]; }), null, ae.tipo, "Wood Frame " + Qd.id + " " + ae.tipo), Ob([0, ce, 0], [0, -1, 0], [1, 0, 0]), de);
kb(ee, "Madeira serrada");
var fe = /^montante|^ombreira|^cripple/.test(ae.tipo) ? "POST" : "MEMBER", ge = (lc[ae.tipo.replace(/-[12]$/, "")] || ae.tipo) + " " + (++$d) + " da parede " + Qd.id;
var he = zb(Qd.id + ":wf:" + ae.id, "IFCMEMBER", ge, (lc[ae.tipo.replace(/-[12]$/, "")] || ae.tipo) + " " + String(ae.secao).replace("x", "×"), Zd, rb([ee], "SweptSolid"), [i(fe)], 0, Td, { parte: Qd.id, mapa: "membroWoodFrame" });
Ab(he, "Madeira serrada");
var ie = /^(\d+)x(\d+)$/.exec(String(ae.secao)), je = ie ? (+ie[1] / 1000) * (+ie[2] / 1000) : 0;
wb(he, "Qto_MemberBaseQuantities", [["Length", "L", ae.comp], ["CrossSectionArea", "A", je], ["NetVolume", "V", ae.vol]]);
ub(he, "OrcaPRO_PecaWoodFrame", [["Papel", "IFCLABEL", lc[ae.tipo.replace(/-[12]$/, "")] || ae.tipo], ["Secao", "IFCLABEL", String(ae.secao).replace("x", "×") + " mm"], ["SecaoCompra", "IFCLABEL", ae.compra ? String(ae.compra).replace("x", "×") + " mm (bruta)" : null],
["Comprimento", "IFCLENGTHMEASURE", ae.comp], ["ComprimentoMinimo", "IFCLENGTHMEASURE", ae.pol ? ae.compMin : null], ["AnguloCorte", "IFCPLANEANGLEMEASURE", ae.pol && ae.ang ? ae.ang * Math.PI / 180 : null],
["Parede", "IFCIDENTIFIER", String(Qd.id)], ["Observacao", "IFCTEXT", "Peça do quadro, parte da parede: o volume NÃO se soma ao da IfcWall"]]);
he.volume = e(ae.vol); he.comprimento = e(ae.comp); _d.push(he.ent);
});
if (_d.length) { xa("IFCRELAGGREGATES", [za("rel:woodframe:" + Qd.id), Ha, "$", "$", k(Rd.ent), j(_d.map(k))]); Rd.partesWoodFrame = _d.length; }
}
var lc = { "guia-inferior": "Guia inferior", "guia-superior": "Guia superior", montante: "Montante", "montante-extremo": "Montante de extremidade", "montante-canto": "Montante de canto", "montante-encontro": "Montante de encontro",
"ombreira-rei": "Ombreira rei", "ombreira-jack": "Ombreira jack", verga: "Verga", "cripple-superior": "Cripple superior", "cripple-inferior": "Cripple inferior", peitoril: "Peitoril", bloco: "Bloco de pregação", bloqueador: "Bloqueador" };
function mc(Qd, Rd) {
var Sd = [], Td = [];
function Ud(Yd) { var Zd = Sd[Sd.length - 1]; if (Zd && Math.abs(Zd[0] - Yd[0]) < 1e-12 && Math.abs(Zd[1] - Yd[1]) < 1e-12) return Sd.length; Sd.push(Yd); return Sd.length; }
var Vd = 0; Qd.forEach(function (Yd) {
var Zd = Yd.a, _d = Yd.m || Yd.b; Vd += (Zd[0] * _d[1] - _d[0] * Zd[1]) / 2;
if (Yd.m) Vd += (Yd.m[0] * Yd.b[1] - Yd.b[0] * Yd.m[1]) / 2;
});
if (Vd < 0) Qd = Qd.slice().reverse().map(function (Yd) { return { a: Yd.b, b: Yd.a, m: Yd.m }; });
Qd.forEach(function (Yd, Zd) {
var _d = Zd === 0 ? Ud(Yd.a) : Sd.length, $d = Zd === Qd.length - 1;
if (Yd.m) { var ae = Ud(Yd.m), be = $d ? 1 : Ud(Yd.b); Td.push("IFCARCINDEX(" + j([_d, ae, be]) + ")"); }
else { var ce = $d ? 1 : Ud(Yd.b); Td.push("IFCLINEINDEX(" + j([_d, ce]) + ")"); }
});
var Wd = xa("IFCCARTESIANPOINTLIST2D", [j(Sd.map(function (Yd) { return m(Yd); }))]);
var Xd = xa("IFCINDEXEDPOLYCURVE", [k(Wd), j(Td), ".F."]);
return xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), Rd ? f(Rd) : "$", k(Xd)]);
}
function nc(Qd) {
var Rd = la.frameDe(Qd), Sd = Rd.y0, Td = c(Qd.rotY, 0), Ud = [Math.cos(Td), Math.sin(Td), 0];
var Vd = _a(Qd, Sd), Wd = $a([Qd.cx, Sd, Qd.cz], Vd), Xd = Ub(Wd, Ud);
var Yd = eb(Vd.pl, Wd, [0, 0, 1], Ud);
function Zd(re) { var se = Xd($a([re.x, Sd, re.z], Vd)); return [se[0], se[1]]; }
var _d = na.pecas(Qd, []), $d = [], ae = true;
var be = ic(Qd), ce = be ? d(Qd.tipoParede.camadas).filter(function (re) { return re.face === "nucleo"; })[0] : null;
var de = ce ? String(ce.rotulo || "Núcleo") : G.parede;
_d.pecas.forEach(function (re) {
var se = re.ytopo, te = re.y0 - Sd, ue = se.every(function (ze) { return Math.abs(ze - se[0]) < 1e-9; }), ve;
if (ue) {
var we = re.segs.map(function (ze) { var Ae = { a: Zd(ze.a), b: Zd(ze.b) }; if (ze.tipo === "arco") Ae.m = Zd(ze.m); return Ae; });
ve = qb(mc(we), Ob([0, 0, te]), se[0] - re.y0);
} else {
ae = false;
var xe = re.pts.map(function (ze) { return Zd({ x: ze[0], z: ze[1] }); }), ye = se.map(function (ze) { return ze - Sd; });
if (A(xe) < 0) { xe.reverse(); ye.reverse(); }
ve = Qb(xe, te, ye);
}
if (ve) { kb(ve, de); $d.push(ve); }
});
if (!$d.length) { qa.push("parede " + Qd.id + " sem volume depois das uniões e do topo — ficou de fora"); return; }
var ee = na.modelo(Qd), fe;
if (ee.arco) {
var ge = ee.pt(0, 0), he = Zd({ x: ee.E[0][0], z: ee.E[0][1] }), ie = Zd({ x: ge[0], z: ge[1] }), je = Zd({ x: ee.E[1][0], z: ee.E[1][1] });
var ke = xa("IFCCARTESIANPOINTLIST2D", [j([m(he), m(ie), m(je)])]);
fe = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCINDEXEDPOLYCURVE", [k(ke), j(["IFCARCINDEX((1,2,3))"]), ".F."]))])]);
} else {
fe = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(Kb([-Rd.L / 2, 0])), k(Kb([Rd.L / 2, 0]))])]))])]);
}
var le = Qd.tipoParede ? String(Qd.tipoParede.rotulo) : "Parede " + String(Math.round(Qd.espessura * 1000) / 10).replace(".", ",") + " cm";
var me = zb(Qd.id, "IFCWALL", "Parede " + Qd.id, le, Yd, rb($d, ae ? "SweptSolid" : "Brep", [fe]), [i("NOTDEFINED")], Sd, Vd);
if (be) { be.elementos.push(me.ent); me.material = de; me.camadas = d(Qd.tipoParede.camadas).map(function (re) { return String(re.rotulo || re.id); }); }
else Ab(me, de);
ub(me, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", le]]);
var ne = Fb[Qd.id], oe = ne ? ne.areaVaos : 0, pe = c(Qd._exato && isFinite(Qd._exato.volume) ? Qd._exato.volume : Qd.volume, 0), qe = c(Qd.espessura, 0);
wb(me, "Qto_WallBaseQuantities", [["GrossVolume", "V", pe]]);
ub(me, "OrcaPRO_Parede", [["UniaoCantos", "IFCBOOLEAN", Qd.unir !== false], ["AnexarTopo", "IFCBOOLEAN", !!Qd.anexarTopo],
["Juntas", "IFCLABEL", d(Qd.juntas).map(function (re) { return re.tipo + " com " + re.com; }).join("; ") || null],
["Curva", "IFCBOOLEAN", !!Qd.arco], ["Raio", "IFCPOSITIVELENGTHMEASURE", ee.arco ? ee.R : null]]);
Bb(me, d(Qd.servicos).map(function (re) { return re.codigo; })); Cb(me, [["Modelador", "IFCLABEL", "B2"]]);
me.volume = e(pe - oe * qe); me.volumeBruto = e(pe);
Jb[Qd.id] = { el: me, pl: Yd, c: Qd, nivel: Vd, conflitos: ne ? ne.conflitos : [], loc: Xd, W: ee };
d(Qd._avisosCurva).forEach(function (re) { qa.push("parede " + Qd.id + ": " + re); });
}
function oc(Qd) {
var Rd = na.vigaPlanta(Qd); if (!Rd) { qa.push("viga " + Qd.id + ": o arco não serve — ficou de fora"); return; }
var Sd = _a(Qd, Rd.y1), Td = eb(Sd.pl, [0, 0, Rd.y0 - Sd.elevacao]);
var Ud = qb(mc(Rd.segs.map(function (Yd) { var Zd = { a: [Yd.a.x, -Yd.a.z], b: [Yd.b.x, -Yd.b.z] }; if (Yd.tipo === "arco") Zd.m = [Yd.m.x, -Yd.m.z]; return Zd; })), Ob([0, 0, 0]), Rd.y1 - Rd.y0);
var Vd = tc(Qd); kb(Ud, Vd);
var Wd = "Viga " + (Qd.perfilRotulo || Qd.perfil.forma) + " curva";
var Xd = zb(Qd.id, "IFCBEAM", "Viga " + Qd.id, Wd, Td, rb([Ud], "SweptSolid"), [i("BEAM")], Rd.y1, Sd);
Ab(Xd, Vd);
ub(Xd, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", Wd]]);
uc(Xd, Qd, "Qto_BeamBaseQuantities", c(Qd.comprimentoViga, 0));
Bb(Xd, d(Qd.servicos).map(function (Yd) { return Yd.codigo; })); Cb(Xd, [["Modelador", "IFCLABEL", "B2"]]);
Xd.volume = e(Qd.volume);
}
function pc(Qd) {
var Rd = Qd.cy - Qd.altura / 2, Sd = Qd.cy + Qd.altura / 2, Td = _a(Qd, Sd);
var Ud = eb(Td.pl, [0, 0, Rd - Td.elevacao]);
var Vd = B(Qd.contorno.map(function (ae) { return [ae.x, -ae.z]; }));
var Wd = d(Qd.furos).map(function (ae) { return B(d(ae && ae.pts).map(function (be) { return [be.x, -be.z]; })); });
var Xd = Qd.tipoLaje && Qd.tipoLaje.rotulo ? String(Qd.tipoLaje.rotulo) : "Laje " + String(Math.round(Qd.altura * 1000) / 10).replace(".", ",") + " cm";
var Yd = null;
if (na && na.temArco(Qd.contorno)) {
if (Wd.length) Vd = na.pontosContorno(Qd.contorno).map(function (ae) { return [ae[0], -ae[1]]; });
else Yd = mc(na.segsContorno(Qd.contorno).map(function (ae) { var be = { a: [ae.a.x, -ae.a.z], b: [ae.b.x, -ae.b.z] }; if (ae.tipo === "arco") be.m = [ae.m.x, -ae.m.z]; return be; }), Xd);
}
var Zd = qb(Yd || Mb(Vd, Wd, Xd), Ob([0, 0, 0]), Qd.altura);
kb(Zd, G.laje);
var _d = zb(Qd.id, "IFCSLAB", "Laje " + Qd.id, Xd, Ud, rb([Zd], "SweptSolid"), [i("FLOOR")], Rd, Td);
Ab(_d, G.laje);
ub(_d, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", Xd]]);
var $d = c(Qd.area, 0) + c(Qd.areaFuros, 0);
wb(_d, "Qto_SlabBaseQuantities", [["GrossArea", "A", $d], ["GrossVolume", "V", $d * Qd.altura]]);
ub(_d, "OrcaPRO_Laje", [["Furos", "IFCINTEGER", Wd.length]]);
Bb(_d, d(Qd.servicos).map(function (ae) { return ae.codigo; })); Cb(_d, [["Modelador", "IFCLABEL", "B2"]]);
_d.volume = e(Qd.volume);
}
var qc = { ret: ["b", "h"], circ: ["d"], I: ["d", "bf", "tw", "tf"], U: ["d", "bf", "tw", "tf"], L: ["a", "b", "t"], "tubo-ret": ["b", "h", "t"], "tubo-circ": ["D", "t"] };
function rc(Qd) {
var Rd = Qd && qc[Qd.forma];
return !!Rd && Rd.every(function (Sd) { return c(Qd[Sd], NaN) > 0; });
}
function sc(Qd, Rd) {
var Sd = Qd && Qd.forma, Td = function (Yd) { return c(Qd[Yd], NaN); }, Ud = Rd ? f(Rd) : "$", Vd = k(Na);
function Wd() { for (var Yd = 0; Yd < arguments.length; Yd++) if (!(arguments[Yd] > 0)) return false; return true; }
if (Sd === "ret" && Wd(Td("b"), Td("h"))) return xa("IFCRECTANGLEPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("b")), g(Td("h"))]);
if (Sd === "circ" && Wd(Td("d"))) return xa("IFCCIRCLEPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("d") / 2)]);
var Xd = function (Yd) { var Zd = c(Qd[Yd], 0); return Zd > 0 ? g(Zd) : "$"; };
if (Sd === "I" && Wd(Td("d"), Td("bf"), Td("tw"), Td("tf"))) return xa("IFCISHAPEPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("bf")), g(Td("d")), g(Td("tw")), g(Td("tf")), Xd("r"), "$", "$"]);
if (Sd === "U" && Wd(Td("d"), Td("bf"), Td("tw"), Td("tf"))) return xa("IFCUSHAPEPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("d")), g(Td("bf")), g(Td("tw")), g(Td("tf")), Xd("r"), "$", "$"]);
if (Sd === "L" && Wd(Td("a"), Td("b"), Td("t"))) return xa("IFCLSHAPEPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("a")), g(Td("b")), g(Td("t")), Xd("r"), "$", "$"]);
if (Sd === "tubo-ret" && Wd(Td("b"), Td("h"), Td("t"))) return xa("IFCRECTANGLEHOLLOWPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("b")), g(Td("h")), g(Td("t")), Xd("ri"), Xd("ro")]);
if (Sd === "tubo-circ" && Wd(Td("D"), Td("t"))) return xa("IFCCIRCLEHOLLOWPROFILEDEF", [i("AREA"), Ud, Vd, g(Td("D") / 2), g(Td("t"))]);
return null;
}
function tc(Qd) {
var Rd = la && la.MATERIAIS && la.MATERIAIS[Qd.material];
return Rd ? Rd.rotulo : ({ aco: "Aço", madeira: "Madeira serrada" }[Qd.material] || "Concreto armado");
}
function uc(Qd, Rd, Sd, Td) {
wb(Qd, Sd, [["CrossSectionArea", "A", Rd.secaoArea], ["OuterSurfaceArea", "A", c(Rd.perimetroSecao, NaN) * Td], ["GrossVolume", "V", Rd.volume]]);
ub(Qd, "OrcaPRO_Perfil", [["Forma", "IFCLABEL", Rd.perfil.forma], ["Perfil", "IFCLABEL", Rd.perfilRotulo], ["Material", "IFCLABEL", Rd.material], ["Massa", "IFCMASSMEASURE", Rd.massa],
["AreaForma", "IFCAREAMEASURE", Rd.areaForma]]);
}
function vc(Qd, Rd) {
var Sd = b("BimMetalAcab", "./metalacab.js"), Td = Qd.acab && Sd && Sd.ehAcoArq(Qd) ? Sd.normalizar(Qd.acab, Sd.acoDe(Qd)) : null;
if (!Td) return { nome: Rd, cor: null, ps: [] };
var Ud = [["Acabamento", "IFCLABEL", Sd.tipoNome(Td.tipo)], ["CorAcabamento", "IFCLABEL", Sd.corRotulo(Td)]];
if (Td.ral) Ud.push(["CorRAL", "IFCLABEL", "RAL " + Td.ral]);
return { nome: Rd + " — " + Sd.rotulo(Td), cor: parseInt(String(Td.cor).slice(1), 16), ps: Ud };
}
function wc(Qd) {
var Rd = c(Qd.altura, 0), Sd = Qd.cy - Rd / 2, Td = c(Qd.rotY, 0), Ud = [Math.cos(Td), Math.sin(Td), 0];
var Vd = _a(Qd, Sd), Wd = $a([Qd.cx, Sd, Qd.cz], Vd);
var Xd = eb(Vd.pl, Wd, [0, 0, 1], Ud);
var Yd = b("BimEstrut", "./bimestrut.js");
if (Yd && Yd.inclinado(Qd) && la) { var Zd = Yd.geomPilar(Qd, la.secao(Qd.perfil)); Rd = Zd.Lax; Xd = eb(Vd.pl, $a(Zd.B, Vd), r(Zd.T), r(Zd.U)); }
var _d = qb(sc(Qd.perfil, Qd.perfilRotulo), Ob([0, 0, Rd], [0, 0, -1], [1, 0, 0]), Rd);
var $d = vc(Qd, tc(Qd)), ae = $d.nome; if ($d.cor != null) kb(_d, ae, $d.cor); else kb(_d, ae);
var be = "Pilar " + (Qd.perfilRotulo || Qd.perfil.forma);
var ce = zb(Qd.id, "IFCCOLUMN", "Pilar " + Qd.id, be, Xd, rb([_d], "SweptSolid"), [i("COLUMN")], Sd, Vd);
Ab(ce, ae);
ub(ce, "Pset_ColumnCommon", [["Reference", "IFCIDENTIFIER", be]]);
if ($d.ps.length) ub(ce, "OrcaPRO_Fabricacao", $d.ps);
uc(ce, Qd, "Qto_ColumnBaseQuantities", c(Qd.comprimentoPilar, Rd));
Bb(ce, d(Qd.servicos).map(function (de) { return de.codigo; })); Cb(ce, [["Modelador", "IFCLABEL", "B2"]]);
ce.volume = e(Qd.volume);
}
function xc(Qd) {
if (Qd.arco && na) return oc(Qd);
var Rd = c(Qd.recuoIni, 0), Sd = c(Qd.recuoFim, 0), Td = c(Qd.comprimento, 0) - Rd - Sd, Ud = Qd.cy + Qd.altura / 2, Vd = c(Qd.rotY, 0), Wd = [Math.cos(Vd), Math.sin(Vd), 0];
var Xd = _a(Qd, Ud), Yd = s($a([Qd.cx, Qd.cy, Qd.cz], Xd), u(Wd, c(Qd.comprimento, 0) / 2 - Rd));
var Zd = eb(Xd.pl, Yd, [0, 0, 1], Wd);
var _d = b("BimEstrut", "./bimestrut.js");
if (_d && _d.temViga(Qd) && la) {
var $d = _d.geomViga(Qd, la.secao(Qd.perfil)), ae = [$d.C[0] + $d.T[0] * $d.s0, $d.C[1] + $d.T[1] * $d.s0, $d.C[2] + $d.T[2] * $d.s0];
Td = $d.s1 - $d.s0; Zd = eb(Xd.pl, $a(ae, Xd), r($d.N), r($d.T));
}
var be = qb(sc(Qd.perfil, Qd.perfilRotulo), Ob([Td, 0, 0], [-1, 0, 0], [0, -1, 0]), Td);
var ce = vc(Qd, tc(Qd)), de = ce.nome; if (ce.cor != null) kb(be, de, ce.cor); else kb(be, de);
var ee = "Viga " + (Qd.perfilRotulo || Qd.perfil.forma);
var fe = zb(Qd.id, "IFCBEAM", "Viga " + Qd.id, ee, Zd, rb([be], "SweptSolid"), [i("BEAM")], Ud, Xd);
Ab(fe, de);
ub(fe, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", ee]]);
if (ce.ps.length) ub(fe, "OrcaPRO_Fabricacao", ce.ps);
uc(fe, Qd, "Qto_BeamBaseQuantities", c(Qd.comprimentoViga, Td));
Bb(fe, d(Qd.servicos).map(function (ge) { return ge.codigo; })); Cb(fe, [["Modelador", "IFCLABEL", "B2"]]);
fe.volume = e(Qd.volume);
}
function yc(Qd) {
var Rd = Qd.escada, Sd = Rd.par || {}, Td = Rd.calc || {}, Ud = Qd.medidas || {};
var Vd = _a(Qd, c(Sd.base, Qd.cy - Qd.altura / 2)), Wd = eb(Vd.pl, [0, 0, 0]);
var Xd = Sd.forma === "L", Yd = Sd.forma === "U", Zd = { retaP: ["reta com patamar", "TWO_STRAIGHT_RUN_STAIR"], tres: ["em três lances", "TWO_QUARTER_TURN_STAIR"], leque: ["em leque", "QUARTER_WINDING_STAIR"], caracol: ["caracol", "SPIRAL_STAIR"], helicoidal: ["helicoidal", "CURVED_RUN_STAIR"] }[Sd.forma];
if (Sd.forma === "retaP" && d(Rd.lances).length > 2) Zd = [Zd[0], "USERDEFINED"];
var _d = "Escada " + (Zd ? Zd[0] : (Xd ? "em L" : (Yd ? "em U" : "reta"))) + " " + Ud.espelhos + " espelhos";
var $d = zb(Qd.id, "IFCSTAIR", "Escada " + Qd.id, _d, Wd, null, [i(Xd ? "QUARTER_TURN_STAIR" : (Yd ? "HALF_TURN_STAIR" : (Zd ? Zd[1] : "STRAIGHT_RUN_STAIR")))], 0, Vd, { mapa: "escada" });
var ae = [], be = 0, ce = Sd.material === "aco" ? "Aço" : (Sd.material === "madeira" ? "Madeira serrada" : G.escada);
function de(qe, re) { var se = B(d(qe.pts).map(function (ue) { return [ue.x, -ue.z]; })), te = qb(Mb(se, null, null, "escada " + Qd.id + ", " + re), Ob([0, 0, c(qe.y0, 0) - Vd.elevacao]), c(qe.y1, 0) - c(qe.y0, 0)); kb(te, ce); return te; }
function ee(qe, re) { var se = [Math.cos(qe.ang), 0, Math.sin(qe.ang)], te = [-Math.sin(qe.ang), 0, Math.cos(qe.ang)], ue = c(qe.largura, 0), ve = qb(Mb(U(d(qe.perfil).map(function (we) { return [we.u, we.y]; })), null, null, "escada " + Qd.id + ", " + re), Ob($a([qe.x - ue / 2 * te[0], qe.y, qe.z - ue / 2 * te[2]], Vd), r(te), r(se)), ue); kb(ve, ce); return ve; }
Rd.lances.forEach(function (qe, re) {
var se = [Math.cos(qe.ang), 0, Math.sin(qe.ang)], te = [-Math.sin(qe.ang), 0, Math.cos(qe.ang)], ue = c(qe.largura, 0);
var ve = $a([qe.x - ue / 2 * te[0], qe.y, qe.z - ue / 2 * te[2]], Vd);
var we = U(d(qe.perfil).map(function (Ce) { return [Ce.u, Ce.y]; }));
var xe = Math.abs(A(we));
var ye = Rd.pecas ? Rd.pecas.filter(function (Ce) { return Ce.lance === re; }).map(function (Ce) { return ee(Ce, Ce.papel); }) : [qb(Mb(we, null, null, "escada " + Qd.id + ", lance " + (re + 1)), Ob(ve, r(te), r(se)), ue)];
if (Rd.pecas) xe = Rd.pecas.filter(function (Ce) { return Ce.lance === re; }).reduce(function (Ce, De) { return Ce + Math.abs(A(d(De.perfil).map(function (Ee) { return [Ee.u, Ee.y]; }))) * De.largura; }, 0) / (ue || 1);
else kb(ye[0], ce);
var ze = Math.round(c(qe.k, 0)), Ae = Qd.id + ":lance" + (re + 1);
var Be = zb(Ae, "IFCSTAIRFLIGHT", "Lance " + (re + 1) + " da escada " + Qd.id, ze + " espelhos", eb(Wd, [0, 0, 0]), rb(ye, "SweptSolid"),
[String(ze), String(Math.max(0, ze - 1)), g(Td.e), g(Td.p), i("STRAIGHT")], 0, Vd, { parte: Qd.id, mapa: "lance" });
Ab(Be, ce);
wb(Be, "Qto_StairFlightBaseQuantities", [["Length", "L", Math.max(0, ze - 1) * c(Td.p, 0)], ["GrossVolume", "V", xe * ue]]);
Cb(Be, [["Escada", "IFCIDENTIFIER", Qd.id]]);
Be.volume = e(xe * ue); be += xe * ue; ae.push(Be.ent);
});
var fe = d(Rd.prismas), ge = fe.filter(function (qe) { return qe.papel !== "patamar" && qe.papel !== "viga" || !Rd.lances.length; });
fe.filter(function (qe) { return qe.papel === "patamar"; }).forEach(function (qe, re) {
var se = [de(qe, "patamar " + (re + 1))].concat(re ? [] : fe.filter(function (ve) { return Rd.lances.length && ve.papel === "viga"; }).map(function (ve) { return de(ve, "viga do patamar"); }));
var te = zb(Qd.id + ":patamar" + (re + 1), "IFCSLAB", "Patamar " + (re + 1) + " da escada " + Qd.id, "Patamar", eb(Wd, [0, 0, 0]), rb(se, "SweptSolid"), [i("LANDING")], 0, Vd, { parte: Qd.id, mapa: "patamar" });
Ab(te, ce); Cb(te, [["Escada", "IFCIDENTIFIER", Qd.id]]);
var ue = Math.abs(A(qe.pts.map(function (ve) { return [ve.x, ve.z]; }))) * (qe.y1 - qe.y0); te.volume = e(ue); be += ue; ae.push(te.ent);
});
if (ge.length) {
var he = ge.filter(function (qe) { return qe.papel === "degrau"; }).length, ie = 0; ge.forEach(function (qe) { ie += Math.abs(A(qe.pts.map(function (re) { return [re.x, re.z]; }))) * (qe.y1 - qe.y0); });
var je = zb(Qd.id + ":curvo", "IFCSTAIRFLIGHT", (Sd.forma === "leque" ? "Degraus em leque" : "Lance curvo") + " da escada " + Qd.id, he + " degraus", eb(Wd, [0, 0, 0]), rb(ge.map(function (qe) { return de(qe, qe.papel); }), "SweptSolid"),
[String(he + (Rd.lances.length ? 0 : 1)), String(he), g(Td.e), g(Td.p), i(Sd.forma === "caracol" ? "SPIRAL" : (Sd.forma === "leque" ? "WINDER" : "CURVED"))], 0, Vd, { parte: Qd.id, mapa: "lance" });
Ab(je, ce); Cb(je, [["Escada", "IFCIDENTIFIER", Qd.id]]); je.volume = e(ie); be += ie; ae.push(je.ent);
}
if (Rd.patamar) {
var ke = Rd.patamar, le = B(d(ke.pts).map(function (qe) { return [qe.x, -qe.z]; })), me = c(ke.y1, 0) - c(ke.y0, 0);
var ne = qb(Mb(le, null, null, "escada " + Qd.id + ", patamar"), Ob([0, 0, c(ke.y0, 0) - Vd.elevacao]), me);
kb(ne, ce);
var oe = zb(Qd.id + ":patamar", "IFCSLAB", "Patamar da escada " + Qd.id, "Patamar", eb(Wd, [0, 0, 0]), rb([ne], "SweptSolid"), [i("LANDING")], 0, Vd, { parte: Qd.id, mapa: "patamar" });
Ab(oe, ce);
var pe = Math.abs(A(le));
Cb(oe, [["Escada", "IFCIDENTIFIER", Qd.id]]);
oe.volume = e(pe * me); be += pe * me; ae.push(oe.ent);
}
xa("IFCRELAGGREGATES", [za("rel:escada:" + Qd.id), Ha, "$", "$", k($d.ent), j(ae.map(k))]);
Ab($d, ce);
ub($d, "Pset_StairCommon", [["Reference", "IFCIDENTIFIER", _d]]);
ub($d, "OrcaPRO_Escada", [["Forma", "IFCLABEL", Zd ? Zd[0] : (Xd ? "L" : (Yd ? "U" : "reta"))], ["Blondel", "IFCLENGTHMEASURE", Td.blondel], ["RegraCalculo", "IFCLABEL", Td.regra === "blondel" ? "Blondel RA" : "Regras do tipo"]]);
Bb($d, d(Qd.servicos).map(function (qe) { return qe.codigo; })); Cb($d, [["Modelador", "IFCLABEL", "B2"]]);
$d.volume = e(be); $d.partes = ae.length; $d.semGeometriaPropria = true;
}
function zc(Qd) {
var Rd = Qd.rampa, Sd = Rd.par || {}, Td = Rd.calc || {};
var Ud = _a(Qd, c(Sd.base, Qd.cy - Qd.altura / 2)), Vd = eb(Ud.pl, [0, 0, 0]), Wd = Sd.forma === "U";
var Xd = "Rampa " + String(c(Td.inclinacao, 0)).replace(".", ",") + " % " + (Wd ? "em U" : (Sd.forma === "L" ? "em L" : (Sd.forma === "curva" ? "em curva" : "reta")));
var Yd = zb(Qd.id, "IFCRAMP", "Rampa " + Qd.id, Xd, Vd, null, [i(Sd.forma === "curva" ? "SPIRAL_RAMP" : Sd.forma === "L" ? (Rd.lances.length === 2 ? "QUARTER_TURN_RAMP" : "TWO_QUARTER_TURN_RAMP") : Wd ? "HALF_TURN_RAMP" : (Rd.lances.length === 2 ? "TWO_STRAIGHT_RUN_RAMP" : "STRAIGHT_RUN_RAMP"))], 0, Ud, { mapa: "rampa" });
var Zd = [], _d = 0, $d = Sd.material === "aco" ? "Aço" : "Concreto armado";
Rd.lances.forEach(function (ae, be) {
var ce = [Math.cos(ae.ang), 0, Math.sin(ae.ang)], de = [-Math.sin(ae.ang), 0, Math.cos(ae.ang)], ee = c(ae.largura, 0);
var fe = $a([ae.x - ee / 2 * de[0], ae.y, ae.z - ee / 2 * de[2]], Ud);
if (ae.malha) {
var ge = Pb(ae.malha.map(function (me) { return me.map(function (ne) { return $a(ne, Ud); }); })); kb(ge, $d);
var he = zb(Qd.id + ":seg" + (be + 1), "IFCRAMPFLIGHT", "Segmento " + (be + 1) + " da rampa " + Qd.id, "Segmento " + (be + 1), eb(Vd, [0, 0, 0]), rb([ge], "Brep"), [i("SPIRAL")], 0, Ud, { parte: Qd.id, mapa: "lanceRampa" });
Ab(he, $d); wb(he, "Qto_RampFlightBaseQuantities", [["Length", "L", c(Td.comprimentoSegmento, 0)], ["Width", "L", ee], ["GrossVolume", "V", ae.volume], ["NetVolume", "V", ae.volume]]); Cb(he, [["Rampa", "IFCIDENTIFIER", Qd.id]]);
he.volume = ae.volume; _d += ae.volume; Zd.push(he.ent); return;
}
var ie = U(d(ae.perfil).map(function (me) { return [me.u, me.y]; })), je = Math.abs(A(ie));
var ke = qb(Mb(ie, null, null, "rampa " + Qd.id + ", segmento " + (be + 1)), Ob(fe, r(de), r(ce)), ee);
kb(ke, $d);
var le = zb(Qd.id + ":seg" + (be + 1), "IFCRAMPFLIGHT", "Segmento " + (be + 1) + " da rampa " + Qd.id, "Segmento " + (be + 1), eb(Vd, [0, 0, 0]), rb([ke], "SweptSolid"), [i("STRAIGHT")], 0, Ud, { parte: Qd.id, mapa: "lanceRampa" });
Ab(le, $d);
wb(le, "Qto_RampFlightBaseQuantities", [["Length", "L", c(Td.comprimentoSegmento, 0)], ["Width", "L", ee], ["GrossVolume", "V", je * ee], ["NetVolume", "V", je * ee]]);
Cb(le, [["Rampa", "IFCIDENTIFIER", Qd.id]]);
le.volume = e(je * ee); _d += je * ee; Zd.push(le.ent);
});
d(Rd.patamares).forEach(function (ae, be) {
var ce = B(d(ae.pts).map(function (he) { return [he.x, -he.z]; })), de = c(ae.y1, 0) - c(ae.y0, 0);
var ee = qb(Mb(ce, null, null, "rampa " + Qd.id + ", patamar " + (be + 1)), Ob([0, 0, c(ae.y0, 0) - Ud.elevacao]), de);
kb(ee, $d);
var fe = zb(Qd.id + ":patamar" + (be + 1), "IFCSLAB", "Patamar " + (be + 1) + " da rampa " + Qd.id, "Patamar", eb(Vd, [0, 0, 0]), rb([ee], "SweptSolid"), [i("LANDING")], 0, Ud, { parte: Qd.id, mapa: "patamarRampa" });
Ab(fe, $d);
var ge = Math.abs(A(ce));
wb(fe, "Qto_SlabBaseQuantities", [["Width", "L", de], ["NetArea", "A", ge], ["NetVolume", "V", ge * de]]);
Cb(fe, [["Rampa", "IFCIDENTIFIER", Qd.id]]);
fe.volume = e(ge * de); _d += ge * de; Zd.push(fe.ent);
});
xa("IFCRELAGGREGATES", [za("rel:rampa:" + Qd.id), Ha, "$", "$", k(Yd.ent), j(Zd.map(k))]);
Ab(Yd, $d);
ub(Yd, "Pset_RampCommon", [["Reference", "IFCIDENTIFIER", Xd]]);
ub(Yd, "OrcaPRO_Rampa", [["Forma", "IFCLABEL", Wd ? "U" : (Sd.forma === "L" || Sd.forma === "curva" ? Sd.forma : "reta")], ["Inclinacao", "IFCPOSITIVERATIOMEASURE", c(Td.inclinacao, 0) / 100], ["DesnivelPorSegmento", "IFCLENGTHMEASURE", Td.h], ["Norma", "IFCLABEL", "NBR 9050:2020 (limites a conferir)"]]);
Bb(Yd, d(Qd.servicos).map(function (ae) { return ae.codigo; })); Cb(Yd, [["Modelador", "IFCLABEL", "P9"]]);
Yd.volume = e(_d); Yd.partes = Zd.length; Yd.semGeometriaPropria = true;
}
function Ac(Qd) {
var Rd = Qd.guarda, Sd = Rd.par || {}, Td = c(Sd.altura, 1.1), Ud = c(Sd.secMontante, 0.04), Vd = c(Sd.secCorrimao, 0.05), Wd = Qd.medidas || {};
var Xd = Math.min.apply(null, d(Rd.pts).map(function (de) { return c(de.y, 0); }).concat([Qd.cy - Qd.altura / 2]));
var Yd = _a(Qd, Xd), Zd = eb(Yd.pl, [0, 0, 0]), _d = [], $d = 0, ae = G.guarda;
Rd.montantes.forEach(function (de) {
var ee = qb(ob(Ud, Ud), Ob($a([de.x, de.y, de.z], Yd)), Td);
kb(ee, ae); _d.push(ee); $d += Ud * Ud * Td;
});
d(Rd.corrimao).concat(d(Rd.corrimaos)).forEach(function (de) {
var ee = [de.a.x, de.a.y, de.a.z], fe = [de.b.x, de.b.y, de.b.z], ge = z(s(fe, ee));
if (!(ge > 1e-6)) return;
var he = x(s(fe, ee)), ie = D([1, 0, 0], he, [0, 1, 0]);
var je = qb(ob(Vd, Vd), Ob($a(ee, Yd), r(he), r(ie)), ge);
kb(je, ae); _d.push(je); $d += Vd * Vd * ge;
});
d(Rd.balaustres).forEach(function (de) { var ee = qb(Nb(0.00635), Ob($a([de.x, de.y, de.z], Yd)), Td - 0.10); kb(ee, ae); _d.push(ee); $d += Math.PI * 0.00635 * 0.00635 * (Td - 0.10); });
d(Rd.travessas).map(function (de) { return [de, 0.015]; }).concat(d(Rd.guias).map(function (de) { return [de, 0.025, 1]; }), d(Rd.suportes).map(function (de) { return [de, 0.007]; })).forEach(function (de) {
var ee = [de[0].a.x, de[0].a.y, de[0].a.z], fe = [de[0].b.x, de[0].b.y, de[0].b.z], ge = z(s(fe, ee)); if (!(ge > 1e-6)) return; var he = x(s(fe, ee)), ie = D([1, 0, 0], he, [0, 1, 0]);
var je = qb(Nb(de[1]), Ob($a(ee, Yd), r(he), r(ie)), ge); kb(je, ae); _d.push(je); if (!de[2]) $d += Math.PI * de[1] * de[1] * ge;
});
var be = "Guarda-corpo h = " + String(Math.round(Td * 100)) + " cm";
var ce = zb(Qd.id, "IFCRAILING", "Guarda-corpo " + Qd.id, be, Zd, rb(_d, "SweptSolid"), [i("GUARDRAIL")], Xd, Yd, { mapa: "guarda" });
Ab(ce, ae);
ub(ce, "Pset_RailingCommon", [["Reference", "IFCIDENTIFIER", be], ["Height", "IFCPOSITIVELENGTHMEASURE", Td]]);
ub(ce, "OrcaPRO_GuardaCorpo", [["SecaoMontante", "IFCPOSITIVELENGTHMEASURE", Ud], ["SecaoCorrimao", "IFCPOSITIVELENGTHMEASURE", Vd]]);
Bb(ce, d(Qd.servicos).map(function (de) { return de.codigo; })); Cb(ce, [["Modelador", "IFCLABEL", "B2"]]);
ce.volumeGeometria = e($d);
}
d(Db.caixas).forEach(ib(function (Qd) {
if (Qd.b2 || Qd.contorno || Qd.perfil || Qd.tipo === "escada" || Qd.tipo === "guarda") { if (fc(Qd)) return; }
var Rd = Qd.cy - Qd.altura / 2, Sd = Qd.cy + Qd.altura / 2, Td = Za(Qd.tipo === "laje" || Qd.tipo === "viga" ? Sd : Rd), Ud = c(Qd.rotY, 0), Vd = [Math.cos(Ud), Math.sin(Ud), 0];
var Wd = r([Qd.cx, Rd, Qd.cz]); Wd[2] -= Td.elevacao;
var Xd = (F[Qd.tipo] || "Elemento") + " " + Qd.id, Yd, Zd, _d, $d, ae;
var be = d(Qd.servicos).map(function (ue) { return ue.codigo; });
if (Qd.tipo === "viga") {
var ce = t(Wd, u(Vd, -Qd.comprimento / 2)); ce[2] += Qd.altura / 2;
_d = eb(Td.pl, ce, [0, 0, 1], Vd);
var de = xa("IFCAXIS2PLACEMENT3D", [k(Ia), k(bb([1, 0, 0])), k(bb([0, 1, 0]))]);
var ee = qb(ob(Qd.espessura, Qd.altura), de, Qd.comprimento);
kb(ee, G.viga); Zd = rb([ee], "SweptSolid");
ae = "Viga " + Math.round(Qd.espessura * 100) + " × " + Math.round(Qd.altura * 100);
var fe = zb(Qd.id, "IFCBEAM", Xd, ae, _d, Zd, [i("BEAM")], Rd, Td);
Ab(fe, G.viga);
ub(fe, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", ae]]);
var ge = c(Qd.comprimentoViga, Qd.comprimento);
wb(fe, "Qto_BeamBaseQuantities", [["CrossSectionArea", "A", Qd.espessura * Qd.altura], ["OuterSurfaceArea", "A", 2 * (Qd.espessura + Qd.altura) * ge], ["GrossVolume", "V", Qd.volume]]);
Bb(fe, be); Cb(fe);
fe.volume = e(Qd.volume);
return;
}
_d = eb(Td.pl, Wd, [0, 0, 1], Vd);
var he = qb(ob(Qd.comprimento, Qd.espessura), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), Qd.altura);
var ie = G[Qd.tipo] || "Concreto"; kb(he, ie);
if (Qd.tipo === "parede") {
var je = xa("IFCCARTESIANPOINT", [m([-Qd.comprimento / 2, 0])]), ke = xa("IFCCARTESIANPOINT", [m([Qd.comprimento / 2, 0])]);
var le = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(je), k(ke)])]))])]);
Zd = rb([he], "SweptSolid", [le]);
ae = "Parede " + String(Math.round(Qd.espessura * 1000) / 10).replace(".", ",") + " cm";
var me = zb(Qd.id, "IFCWALL", Xd, ae, _d, Zd, [i("NOTDEFINED")], Rd, Td);
Ab(me, ie);
ub(me, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", ae]]);
var ne = Fb[Qd.id], oe = ne ? ne.areaVaos : 0, pe = Qd.comprimento * Qd.altura;
wb(me, "Qto_WallBaseQuantities", [["GrossVolume", "V", pe * Qd.espessura]]);
Bb(me, be); Cb(me);
me.volume = e((pe - oe) * Qd.espessura); me.volumeBruto = e(pe * Qd.espessura);
Jb[Qd.id] = { el: me, pl: _d, c: Qd, nivel: Td, conflitos: ne ? ne.conflitos : [] };
return;
}
Zd = rb([he], "SweptSolid");
if (Qd.tipo === "pilar") {
ae = "Pilar " + Math.round(Qd.comprimento * 100) + " × " + Math.round(Qd.espessura * 100);
var qe = zb(Qd.id, "IFCCOLUMN", Xd, ae, _d, Zd, [i("COLUMN")], Rd, Td);
Ab(qe, ie);
ub(qe, "Pset_ColumnCommon", [["Reference", "IFCIDENTIFIER", ae]]);
var re = c(Qd.comprimentoPilar, Qd.altura);
wb(qe, "Qto_ColumnBaseQuantities", [["CrossSectionArea", "A", Qd.comprimento * Qd.espessura], ["OuterSurfaceArea", "A", 2 * (Qd.comprimento + Qd.espessura) * re], ["GrossVolume", "V", Qd.volume]]);
Bb(qe, be); Cb(qe);
qe.volume = e(Qd.volume);
} else if (Qd.tipo === "laje") {
ae = "Laje " + String(Math.round(Qd.altura * 1000) / 10).replace(".", ",") + " cm";
var se = zb(Qd.id, "IFCSLAB", Xd, ae, _d, Zd, [i("FLOOR")], Rd, Td);
Ab(se, ie);
ub(se, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", ae]]);
wb(se, "Qto_SlabBaseQuantities", [["GrossArea", "A", Qd.area], ["GrossVolume", "V", Qd.volume]]);
Bb(se, be); Cb(se);
se.volume = e(Qd.volume);
} else {
qa.push("peça " + Qd.id + " (" + (Qd.tipo || "sem tipo") + ") não tem entidade IFC própria no escritor: foi como IfcBuildingElementProxy com a caixa dela");
var te = zb(Qd.id, "IFCBUILDINGELEMENTPROXY", Xd, Qd.tipo || "Elemento", _d, Zd, [i("ELEMENT")], Rd, Td);
Ab(te, ie);
wb(te, "Qto_BuildingElementProxyQuantities", [["NetVolume", "V", Qd.comprimento * Qd.altura * Qd.espessura]]);
Bb(te, be); Cb(te);
te.volume = e(Qd.comprimento * Qd.altura * Qd.espessura);
}
}));
var Bc = b("BimUniao", "./bimuniao.js"), Cc = 0;
if (Bc && Bc.conexoes) {
Bc.conexoes(d(Db.caixas).filter(function (Qd) { return Qd && Qd.tipo === "parede" && Jb[Qd.id]; })).forEach(function (Qd) {
var Rd = Jb[Qd.a], Sd = Jb[Qd.b]; if (!Rd || !Sd) return;
var Td = { L: "Canto em L", T: "Encontro em T", X: "Cruzamento em X", I: "Emenda" }[Qd.tipo] || "Junta";
xa("IFCRELCONNECTSPATHELEMENTS", [za("uniao:" + Qd.a + "|" + Qd.b), Ha, f(Td + (Qd.modo ? " (" + Qd.modo + ")" : "")), f("Parede " + Qd.a + " × parede " + Qd.b), "$",
k(Rd.el.ent), k(Sd.el.ent), "()", "()", i(Qd.ondeB), i(Qd.ondeA)]);
Cc++;
});
}
void Cc;
d(Db.coberturas).forEach(ib(function (Qd) {
var Rd = Za(c(Qd.base, 0)), Sd = [];
d(Qd.planos).forEach(function (Wd) {
var Xd = y([1, 0, 0], Wd.rotY, Wd.rotX), Yd = y([0, 1, 0], Wd.rotY, Wd.rotX);
var Zd = r(s([Wd.cx, Wd.cy, Wd.cz], u(Yd, Wd.espessura / 2))); Zd[2] -= Rd.elevacao;
var _d = xa("IFCAXIS2PLACEMENT3D", [k(cb(Zd)), k(bb(r(Yd))), k(bb(r(Xd)))]);
var $d = qb(ob(Wd.comprimento, Wd.largura), _d, Wd.espessura);
kb($d, G.cobertura); Sd.push($d);
});
if (!Sd.length) return;
var Td = eb(Rd.pl, [0, 0, 0]);
var Ud = "Cobertura " + (Qd.aguas === 1 ? "1 água" : "2 águas") + " " + String(Qd.inclinacao).replace(".", ",") + "%";
var Vd = zb(Qd.id, "IFCROOF", "Cobertura " + Qd.id, Ud, Td, rb(Sd, "SweptSolid"), [i(Qd.aguas === 1 ? "SHED_ROOF" : "GABLE_ROOF")], c(Qd.base, 0), Rd, { mapa: "cobertura" });
Ab(Vd, G.cobertura);
ub(Vd, "Pset_RoofCommon", [["Reference", "IFCIDENTIFIER", Ud]]);
wb(Vd, "Qto_RoofBaseQuantities", [["GrossArea", "A", Qd.area]]);
Bb(Vd, d(Qd.servicos).map(function (Wd) { return Wd.codigo; })); Cb(Vd);
Vd.volume = e(Qd.volume);
}));
d(Db.familias).forEach(ib(function (Qd) {
var Rd = Eb(Qd.famId, Qd.tipoId, Qd.inst);
if (!Rd || !d(Rd.solidos).length) { qa.push("família " + Qd.id + " (" + Qd.famId + ") não está na biblioteca deste aparelho — ficou de fora do IFC"); return; }
var Sd = (ga.categoriaFam && ga.categoriaFam(Qd.famId)) || "generico";
var Td = E[Sd] || "IFCBUILDINGELEMENTPROXY";
var Ud = Rd.mep && ma && ma.DISPOSITIVOS ? ma.DISPOSITIVOS[Rd.mep.peca] : null;
if (Ud) Td = Ud.ifc;
var Vd = Rd.importada || null, Wd = Vd && R[Vd.mapaIfc] ? Vd.mapaIfc : null;
if (Wd) Td = R[Wd].ifc;
var Xd = !Ud && !Vd ? K(Qd.famId, Rd.valores, ha) : null;
if (Xd) Td = Xd[0];
var Yd = Za(c(Qd.y, 0)), Zd = c(Qd.rotY, 0);
var _d = r([Qd.x, Qd.y, Qd.z]); _d[2] -= Yd.elevacao;
var $d = eb(Yd.pl, _d, [0, 0, 1], [Math.cos(Zd), Math.sin(Zd), 0]);
var ae = [], be = 0, ce = {}, de = false, ee = false;
d(Rd.solidos).forEach(function (We) {
if (We.marca) return;
var Xe = c(We.rot, 0) * Math.PI / 180, Ye = [We.x, -We.z, We.y], Ze = null;
if (We.forma === "malha") {
var _e = [], $e = We.v, af = We.f;
for (var bf = 0; bf + 2 < af.length; bf += 3) _e.push([0, 1, 2].map(function (uf) { var vf = af[bf + uf] * 3; return [c(We.x, 0) + $e[vf], -(c(We.z, 0) + $e[vf + 2]), c(We.y, 0) + $e[vf + 1]]; }));
Ze = Pb(_e);
if (!Ze) { qa.push("família " + Qd.id + ": a parte \"" + (We.material || We.id) + "\" tem menos de 4 faces — ficou de fora do IFC"); return; }
de = true; if (We.volume == null) ee = true; else be += c(We.volume, 0);
var cf = /^#([0-9a-f]{6})$/i.exec(String(We.cor || "")), df = We.material || "Indefinido";
kb(Ze, df, cf ? parseInt(cf[1], 16) : undefined); ce[df] = (ce[df] || 0) + af.length / 3;
ae.push(Ze); return;
}
if (We.forma === "caixa") {
Ze = qb(ob(We.dx, We.dz), xa("IFCAXIS2PLACEMENT3D", [k(cb(Ye)), k(bb([0, 0, 1])), k(bb([Math.cos(Xe), Math.sin(Xe), 0]))]), We.dy);
be += We.dx * We.dy * We.dz;
} else if (We.forma === "cilindro") {
var ef = xa("IFCCIRCLEPROFILEDEF", [i("AREA"), "$", k(Na), g(We.raio)]);
var ff = We.eixo === "x" ? [[1, 0, 0], [0, 1, 0]] : (We.eixo === "z" ? [[0, -1, 0], [1, 0, 0]] : [[0, 0, 1], [1, 0, 0]]);
Ze = qb(ef, xa("IFCAXIS2PLACEMENT3D", [k(cb(Ye)), k(bb(ff[0])), k(bb(ff[1]))]), We.altura);
be += Math.PI * We.raio * We.raio * We.altura;
} else {
var gf = We.plano === "frente";
var hf = d(We.contorno).map(function (uf) { return gf ? [uf[0], uf[1]] : [uf[0], -uf[1]]; });
if (hf.length < 3) return;
var jf = xa("IFCPOLYLINE", [j(hf.concat([hf[0]]).map(function (uf) { return k(xa("IFCCARTESIANPOINT", [m(uf)])); }))]);
var kf = xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), "$", k(jf)]);
var lf = gf ? [Math.sin(Xe), -Math.cos(Xe), 0] : [0, 0, 1], mf = [Math.cos(Xe), Math.sin(Xe), 0];
Ze = qb(kf, xa("IFCAXIS2PLACEMENT3D", [k(cb(Ye)), k(bb(lf)), k(bb(mf))]), We.altura);
var nf = 0; for (var pf = 0; pf < hf.length; pf++) { var qf = hf[pf], rf = hf[(pf + 1) % hf.length]; nf += qf[0] * rf[1] - rf[0] * qf[1]; }
be += Math.abs(nf) / 2 * We.altura;
}
var sf = We.material || "Indefinido", tf = /^#([0-9a-f]{6})$/i.exec(String(We.cor || ""));
kb(Ze, sf, tf ? parseInt(tf[1], 16) : undefined); ce[sf] = (ce[sf] || 0) + 1;
ae.push(Ze);
});
if (!ae.length) { qa.push("família " + Qd.id + " sem sólido exportável"); return; }
if (ee) be = NaN;
if (Rd.marcenaria && d(Rd.solidos).length === ae.length) {
var fe = !!Rd.marcenaria.carpintaria, ge = Rd.marcenaria.modulo ? Rd.marcenaria.modulo.tipo : "";
var he = Rd.tipo ? Rd.tipo.nome : "", ie = (ga.nomeFam && ga.nomeFam(Qd.famId)) || Qd.famId;
var je = fe ? [i("NOTDEFINED"), i(Rd.marcenaria.carpintaria === "tesoura" ? "TRUSS" : "NOTDEFINED")] : [i(ge === "prateleira" || ge === "nicho" ? "SHELF" : "NOTDEFINED")];
var ke = zb(Qd.id, fe ? "IFCELEMENTASSEMBLY" : "IFCFURNITURE", ie + (he ? " : " + he : ""), he || ie, $d, null, je, c(Qd.y, 0), Yd, { mapa: "generico" });
var le = [], me = 0, ne = {}, oe = { COLUMN: "POST", BEAM: "MEMBER", RAFTER: "RAFTER", CHORD: "CHORD", POST: "POST", STRUT: "STRUT", PLATE: "PLATE" };
Rd.solidos.forEach(function (We, Xe) {
var Ye = We.peca || {}, Ze = 0;
if (We.forma === "caixa") Ze = We.dx * We.dy * We.dz;
else { var _e = 0, $e = d(We.contorno); for (var af = 0; af < $e.length; af++) { var bf = $e[af], cf = $e[(af + 1) % $e.length]; _e += bf[0] * cf[1] - cf[0] * bf[1]; } Ze = Math.abs(_e) / 2 * c(We.altura, 0); }
var df = zb(Qd.id + ":pc" + (Xe + 1), fe ? "IFCMEMBER" : "IFCBUILDINGELEMENTPART", We.nome || ("Peça " + (Xe + 1)), Ye.funcao || We.nome || "peça", eb($d, [0, 0, 0]),
rb([ae[Xe]], "SweptSolid"), [i(fe ? (oe[Ye.ifc] || "MEMBER") : "USERDEFINED")], c(Qd.y, 0), Yd, { parte: Qd.id });
Ab(df, We.material || "Indefinido"); ne[We.material || "Indefinido"] = (ne[We.material || "Indefinido"] || 0) + 1;
ub(df, "OrcaPRO_Marcenaria", [["Funcao", "IFCLABEL", Ye.funcao], ["Medidas", "IFCLABEL", Ye.medidas], ["Veio", "IFCBOOLEAN", Ye.veio == null ? null : !!Ye.veio],
["Fitas", "IFCLABEL", Ye.fitas], ["Secao", "IFCLABEL", Ye.secao], ["Corte1", "IFCLABEL", Ye.corte1], ["Corte2", "IFCLABEL", Ye.corte2], ["Especie", "IFCLABEL", Ye.especie]]);
Cb(df, [["Movel", "IFCIDENTIFIER", Qd.id]]);
df.volume = e(Ze); me += Ze; le.push(df.ent);
});
xa("IFCRELAGGREGATES", [za("rel:marcenaria:" + Qd.id), Ha, "$", "$", k(ke.ent), j(le.map(k))]);
Ab(ke, Object.keys(ne).sort(function (We, Xe) { return ne[Xe] - ne[We]; })[0]);
var pe = Rd.quantitativo || {};
ub(ke, "OrcaPRO_Quantitativo", [["Descricao", "IFCTEXT", pe.descricao], ["CodigoOrcamento", "IFCIDENTIFIER", pe.codigo]]);
ub(ke, "OrcaPRO_Marcenaria", [["Pecas", "IFCINTEGER", le.length], ["Tipo", "IFCLABEL", fe ? Rd.marcenaria.carpintaria : ge]]);
Bb(ke, [pe.codigo].concat(d(Qd.servicos).map(function (We) { return We.codigo; })), pe.fonte);
Cb(ke, [["Familia", "IFCLABEL", ie], ["Tipo", "IFCLABEL", he]]);
ke.volume = e(me); ke.partes = le.length; ke.semGeometriaPropria = true;
va[Qd.id] = { el: ke, pl: $d, av: Rd };
return;
}
var qe = Rd.tipo ? Rd.tipo.nome : "";
var re = (ga.nomeFam && ga.nomeFam(Qd.famId)) || Qd.famId;
var se = [i(Td === "IFCDOOR" ? "DOOR" : Td === "IFCWINDOW" ? "WINDOW" : Td === "IFCCOLUMN" ? "COLUMN" : Td === "IFCBEAM" ? "BEAM" : Td === "IFCSLAB" ? "FLOOR" : Td === "IFCWALL" ? "NOTDEFINED" : "ELEMENT")];
if (Td === "IFCDOOR" || Td === "IFCWINDOW") {
var te = Rd.abertura || {};
se = [te.altura ? g(te.altura) : "$", te.largura ? g(te.largura) : "$", i(Td === "IFCDOOR" ? "DOOR" : "WINDOW"), i("NOTDEFINED"), "$"];
}
if (Ud) se = [i(Ud.pre)];
var ue = Wd && !/^(IFCDOOR|IFCWINDOW|IFCCOLUMN|IFCBEAM|IFCBUILDINGELEMENTPROXY)$/.test(Td) ? (R[Wd].tipo || "NOTDEFINED") : null;
if (ue) se = [i(ue)];
if (Xd) se = [i(Xd[1])];
var ve = zb(Qd.id, Td, re + (qe ? " : " + qe : ""), qe || re, $d, rb(ae, de ? "Brep" : "SweptSolid"), se, c(Qd.y, 0), Yd, Ud ? { mapa: Rd.mep.peca } : (Wd ? { mapa: Wd } : null));
va[Qd.id] = { el: ve, pl: $d, av: Rd };
if (Ud && !ve.reg) Tb(Td, qe || re, Ud.pre, ve);
if (ue && R[Wd].comTipo && !ve.reg) Tb(Td, qe || re, ue, ve);
if (Xd && !ve.reg) Tb(Td, qe || re, Xd[1], ve);
if (Vd && d(Vd.pset).length) ub(ve, String(re).slice(0, 120), Vd.pset);
var we = Object.keys(ce).sort(function (We, Xe) { return ce[Xe] - ce[We]; })[0];
Ab(ve, we);
var xe = Rd.quantitativo || {};
if (Td === "IFCDOOR" || Td === "IFCWINDOW") {
ub(ve, Td === "IFCDOOR" ? "Pset_DoorCommon" : "Pset_WindowCommon", [["Reference", "IFCIDENTIFIER", qe]]);
} else {
var ye = { IFCCOLUMN: "Pset_ColumnCommon", IFCBEAM: "Pset_BeamCommon", IFCWALL: "Pset_WallCommon", IFCSLAB: "Pset_SlabCommon", IFCBUILDINGELEMENTPROXY: "Pset_BuildingElementProxyCommon" }[Td];
if (ye || !(Vd || Xd)) ub(ve, ye, [["Reference", "IFCIDENTIFIER", qe]]);
var ze = { IFCCOLUMN: "Qto_ColumnBaseQuantities", IFCBEAM: "Qto_BeamBaseQuantities", IFCWALL: "Qto_WallBaseQuantities", IFCSLAB: "Qto_SlabBaseQuantities", IFCBUILDINGELEMENTPROXY: "Qto_BuildingElementProxyQuantities" }[Td];
if (ze || !(Vd || Xd)) wb(ve, ze, [["GrossVolume", "V", Td === "IFCBUILDINGELEMENTPROXY" ? NaN : be], ["NetVolume", "V", be]]);
}
ub(ve, "OrcaPRO_Quantitativo", [["Descricao", "IFCTEXT", xe.descricao], ["CodigoOrcamento", "IFCIDENTIFIER", xe.codigo]]);
Bb(ve, [xe.codigo].concat(d(Rd.servicos).map(function (We) { return We.codigo; })).concat(d(Qd.servicos).map(function (We) { return We.codigo; })), xe.fonte);
Cb(ve, [["Familia", "IFCLABEL", re], ["Tipo", "IFCLABEL", qe]]);
ve.volume = e(be);
if (Qd.host && Jb[Qd.host.id] && Rd.abertura) {
var Ae = Jb[Qd.host.id], Be = Ae.c;
if (Ae.conflitos.indexOf(Qd.id) >= 0) { qa.push(Qd.id + " encavala outro vão na parede " + Be.id + " — vai sem abertura"); return; }
var Ce = Qd.host.t + (c(Rd.abertura.deslocX, 0) || 0);
var De = Be.comprimento / 2, Ee = Math.max(-De, Ce - Rd.abertura.largura / 2), Fe = Math.min(De, Ce + Rd.abertura.largura / 2);
var Ge = Math.max(0, c(Rd.abertura.peitoril, 0)), He = Math.min(Be.altura, c(Rd.abertura.peitoril, 0) + Rd.abertura.altura);
if (Fe - Ee <= 0.01 || He - Ge <= 0.01) return;
var Ie = eb(Ae.pl, [(Ee + Fe) / 2, 0, Ge]);
var Je = Be.espessura, Ke;
var Le = null; d(Fb[Be.id] && Fb[Be.id].aceitos).forEach(function (We) { if (String(We.id) === String(Qd.id) && We.nicho) Le = We.nicho; });
if (Le && !(Ae.W && Ae.W.arco)) {
Je = Le.prof;
Ke = qb(ob(Fe - Ee, Le.prof + 0.02), xa("IFCAXIS2PLACEMENT3D", [k(cb([0, -(Be.espessura / 2 - Le.prof / 2 + 0.01), 0])), "$", "$"]), He - Ge);
} else Ke = qb(ob(Fe - Ee, Be.espessura + 0.04), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), He - Ge);
if (Ae.W && Ae.W.arco) {
var Me = Ae.W, Ne = Rd.abertura.largura, Oe = Me.pt(c(Qd.host.t, 0), 0), Pe = Me.tan(c(Qd.host.t, 0)), Qe = la.frameDe(Be).y0;
var Re = Ae.loc($a([Oe[0], Qe, Oe[1]], Ae.nivel)), Se = Ae.loc($a([Oe[0] + Pe[0], Qe, Oe[1] + Pe[1]], Ae.nivel));
var Te = Math.min(Me.rho(-Be.espessura / 2), Me.rho(Be.espessura / 2)), Ue = Te - Math.sqrt(Math.max(0, Te * Te - Ne * Ne / 4));
Ee = -Ne / 2; Fe = Ne / 2;
Ie = eb(Ae.pl, [Re[0], Re[1], Ge], [0, 0, 1], [Se[0] - Re[0], Se[1] - Re[1], 0]);
Ke = qb(ob(Ne, Be.espessura + 2 * Ue + 0.04), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), He - Ge);
}
var Ve = zb(Qd.id + "-vao", "IFCOPENINGELEMENT", "Vão de " + ve.nome, "Vão", Ie, rb([Ke], "SweptSolid"), [i(Le && !(Ae.W && Ae.W.arco) ? "RECESS" : "OPENING")], 0, Ae.nivel);
wb(Ve, "Qto_OpeningElementBaseQuantities", [["Width", "L", Fe - Ee], ["Height", "L", He - Ge], ["Depth", "L", Je]]);
xa("IFCRELVOIDSELEMENT", [za("void:" + Qd.id), Ha, "$", "$", k(Ae.el.ent), k(Ve.ent)]);
xa("IFCRELFILLSELEMENT", [za("fill:" + Qd.id), Ha, "$", "$", k(Ve.ent), k(ve.ent)]);
ve.hospedeiro = Be.id;
}
}));
d(Db.volumes).forEach(ib(function (Qd) {
var Rd = Qd.malha, Sd = Qd.medidas;
if (!Rd && ka) {
var Td = ka.avaliar(Qd.receita, ga.csg || null, ga.cacheVolume || {});
if (Td.ok) { Rd = Td.malha; Sd = ka.medir(Td.malha, Qd.receita, Td.meta); }
else { qa.push("volume " + Qd.id + " ficou de fora: " + Td.erro); return; }
}
if (!Rd || !Rd.f || !Rd.f.length) { qa.push("volume " + Qd.id + " sem geometria — ficou de fora"); return; }
var Ud = ka ? ka.caixa(Rd) : null, Vd = Ud ? Ud.min[1] : 0, Wd = Za(Vd);
var Xd = eb(Wd.pl, [0, 0, 0]), Yd, Zd, _d = ka ? ka.prismaDe(Qd.receita) : null;
if (_d) {
var $d = r(_d.plano.o); $d[2] -= Wd.elevacao;
var ae = xa("IFCPOLYLINE", [j(_d.contorno.concat([_d.contorno[0]]).map(function (ke) { return k(xa("IFCCARTESIANPOINT", [m(ke)])); }))]);
var be = xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), "$", k(ae)]);
var ce = xa("IFCAXIS2PLACEMENT3D", [k(cb($d)), k(bb(r(_d.plano.n))), k(bb(r(_d.plano.u)))]);
Yd = qb(be, ce, _d.altura); Zd = "SweptSolid";
} else {
Yd = Ec(Rd, Wd.elevacao); Zd = "Brep";
if (!Yd) { qa.push("volume " + Qd.id + ": malha sem face — ficou de fora"); return; }
}
kb(Yd, Qd.material);
var de = Qd.ifc || "IFCBUILDINGELEMENTPROXY";
var ee = { IFCWALL: "NOTDEFINED", IFCSLAB: "FLOOR", IFCCOLUMN: "COLUMN", IFCBEAM: "BEAM", IFCROOF: "NOTDEFINED", IFCBUILDINGELEMENTPROXY: "ELEMENT" }[de] || "NOTDEFINED";
var fe = Qd.nome || ("Volume " + Qd.id);
var ge = zb(Qd.id, de, fe, "Volume livre (" + (Qd.categoria || "genérico") + ")", Xd, rb([Yd], Zd), [i(ee)], Vd, Wd);
Ab(ge, Qd.material);
var he = Sd ? Sd.volume : (ka ? Math.abs(ka.volume(Rd)) : NaN), ie = Sd ? Sd.area : (ka ? ka.area(Rd) : NaN);
var je = { IFCWALL: "Qto_WallBaseQuantities", IFCSLAB: "Qto_SlabBaseQuantities", IFCCOLUMN: "Qto_ColumnBaseQuantities", IFCBEAM: "Qto_BeamBaseQuantities", IFCROOF: "Qto_RoofBaseQuantities", IFCBUILDINGELEMENTPROXY: "Qto_BuildingElementProxyQuantities" }[de];
if (de === "IFCROOF") wb(ge, je, [["ProjectedArea", "A", Sd && Sd.areaProjecao != null ? Sd.areaProjecao : NaN]]);
else if (de === "IFCBUILDINGELEMENTPROXY") wb(ge, je, [["NetSurfaceArea", "A", ie], ["NetVolume", "V", he]]);
else wb(ge, je, [["GrossVolume", "V", he], ["NetVolume", "V", he]]);
ub(ge, "OrcaPRO_Volume", [["Forma", "IFCLABEL", Dc(Qd.receita)], ["Volume", "IFCVOLUMEMEASURE", he], ["AreaSuperficie", "IFCAREAMEASURE", ie],
["Comprimento", "IFCLENGTHMEASURE", Sd && Sd.comprimento != null ? Sd.comprimento : null], ["Altura", "IFCLENGTHMEASURE", Sd && Sd.altura != null ? Sd.altura : null]]);
Bb(ge, d(Qd.servicos).map(function (ke) { return ke.codigo; })); Cb(ge, [["Categoria", "IFCLABEL", Qd.categoria]]);
if (Qd.psets && typeof Qd.psets === "object") Object.keys(Qd.psets).forEach(function (ke) { ub(ge, ke, d(Qd.psets[ke])); });
ge.volume = e(he);
}));
function Dc(Qd) { var Rd = Qd; while (Rd && Rd.forma === "mover") Rd = Rd.base; return Rd ? { extrusao: "Extrusão", revolucao: "Revolução", varredura: "Varredura", bool: Rd.tipo === "subtracao" ? "Subtração" : (Rd.tipo === "uniao" ? "União" : "Interseção"), empurrar: "Empurrar/puxar" }[Rd.forma] || Rd.forma : ""; }
function Ec(Qd, Rd) {
var Sd = ka.regioesPlanas(Qd), Td = {}, Ud = [];
function Vd(Wd) { if (!Td[Wd]) { var Xd = r([Qd.v[3 * Wd], Qd.v[3 * Wd + 1], Qd.v[3 * Wd + 2]]); Xd[2] -= Rd; Td[Wd] = xa("IFCCARTESIANPOINT", [l(Xd)]); } return Td[Wd]; }
Sd.forEach(function (Wd) {
var Xd = ka.lacos(Qd, Wd);
if (Xd && Xd.length) {
var Yd = x(Math.abs(Wd.n[0]) < 0.9 ? w(Wd.n, [1, 0, 0]) : w(Wd.n, [0, 1, 0])), Zd = w(Wd.n, Yd);
var _d = Xd.map(function (be) { var ce = 0; for (var de = 0; de < be.length; de++) { var ee = be[de], fe = be[(de + 1) % be.length]; var ge = [Qd.v[3 * ee], Qd.v[3 * ee + 1], Qd.v[3 * ee + 2]], he = [Qd.v[3 * fe], Qd.v[3 * fe + 1], Qd.v[3 * fe + 2]]; ce += v(ge, Yd) * v(he, Zd) - v(he, Yd) * v(ge, Zd); } return Math.abs(ce); });
var $d = _d.indexOf(Math.max.apply(null, _d));
var ae = Xd.map(function (be, ce) {
var de = xa("IFCPOLYLOOP", [j(be.map(function (ee) { return k(Vd(ee)); }))]);
return xa(ce === $d ? "IFCFACEOUTERBOUND" : "IFCFACEBOUND", [k(de), ".T."]);
});
Ud.push(xa("IFCFACE", [j(ae.map(k))]));
} else {
Wd.tris.forEach(function (be) {
var ce = xa("IFCPOLYLOOP", [j([0, 1, 2].map(function (de) { return k(Vd(Qd.f[3 * be + de])); }))]);
Ud.push(xa("IFCFACE", [j([k(xa("IFCFACEOUTERBOUND", [k(ce), ".T."]))])]));
});
}
});
if (!Ud.length) return null;
return xa("IFCFACETEDBREP", [k(xa("IFCCLOSEDSHELL", [j(Ud.map(k))]))]);
}
var Fc = b("BimAmbiente", "./bimambiente.js"), Gc = b("BimAcabamento", "./bimacabamento.js");
var Hc = {}, Ic = {};
d(Db.forros).forEach(function (Qd) { if (Qd && Qd.ok !== false && Qd.ambienteId != null) (Ic[String(Qd.ambienteId)] = Ic[String(Qd.ambienteId)] || []).push(Qd); });
var Jc = d(Db.ambientes).filter(function (Qd) { return Qd && Qd.id != null; });
if (Jc.length) {
var Kc = null, Lc = null;
try { Lc = Gc ? Gc.quantidades(Db, { avaliarFam: Eb, vaos: Fb }) : null; }
catch (Qd) { qa.push("ambientes: as quantidades do acabamento (js/bimacabamento.js) falharam (" + (Qd && Qd.message) + ") — o OrcaPRO_Acabamento ficou de fora"); }
Jc.forEach(function (Qd) {
var Rd = Qd.calc || {}, Sd = String(Qd.nome || "Ambiente");
if (Rd.estado !== "delimitado") { qa.push("ambiente " + Qd.id + " (" + Sd + "): " + (Rd.estado === "redundante" ? "redundante" : "não delimitado") + " — sem região fechada, ficou de fora do IFC (ambiente sem área não vira IfcSpace)"); return; }
var Td = Rd;
if (Rd.regra && Rd.regra !== "face") {
if (!Kc) Kc = Fc && Fc.calcular ? Fc.calcular(Db, { regra: "face", niveis: ga.niveis }).porId : {};
Td = Kc[Qd.id] || null;
}
var Ud = c(Rd.altura, 0);
var Vd = isFinite(Number(Rd.alturaVolume)) && Number(Rd.alturaVolume) > 0 && Number(Rd.alturaVolume) < Ud ? Number(Rd.alturaVolume) : Ud;
if (!Td || d(Td.contorno).length < 3 || !(Ud > 0)) { qa.push("ambiente " + Qd.id + " (" + Sd + "): sem contorno na face ou sem altura — ficou de fora do IFC"); return; }
var Wd = _a(Qd, c(Rd.base, 0)), Xd = eb(Wd.pl, [0, 0, c(Rd.base, 0) - Wd.elevacao]);
var Yd = Td.contorno.map(function (fe) { return [fe.x, -fe.z]; }), Zd = d(Td.furos).map(function (fe) { return d(fe).map(function (ge) { return [ge.x, -ge.z]; }); });
var _d = qb(Mb(Yd, Zd, null, "ambiente " + Qd.id), Ob([0, 0, 0]), Vd);
var $d = Fc && Fc.numero ? Fc.numero(Qd) : (Qd.numero || Rd.numeroAuto || null);
var ae = zb(Qd.id, "IFCSPACE", $d || Sd, "Ambiente", Xd, rb([_d], "SweptSolid"), [f(Sd), i("ELEMENT"), i("INTERNAL"), "$"], c(Rd.base, 0), Wd, { mapa: "ambiente", espacial: true });
var be = ua[Qd.id], ce = be && be.porId && be.porId.ROOM_NUMBER && be.porId.ROOM_NUMBER.valor != null ? String(be.porId.ROOM_NUMBER.valor) : $d;
ub(ae, "Pset_SpaceCommon", [["Reference", "IFCIDENTIFIER", ce], ["IsExternal", "IFCBOOLEAN", false]]);
var de = d(Ic[String(Qd.id)]).filter(function (fe) { return !(c(fe.inclinacao, 0) > 0) && isFinite(Number(fe.cota)); });
if (de.length) wb(ae, "Qto_SpaceBaseQuantities", [["FinishCeilingHeight", "L", Math.min.apply(null, de.map(function (fe) { return Number(fe.cota); })) - c(Rd.base, 0)]]);
ub(ae, "OrcaPRO_Ambiente", [["Situacao", "IFCLABEL", "Delimitado"], ["RegraArea", "IFCLABEL", Rd.regraNome || null], ["AreaNaFace", "IFCAREAMEASURE", Rd.areaFace], ["PerimetroNaFace", "IFCLENGTHMEASURE", Rd.perimetroFace]]);
var ee = Lc && Lc.porId ? Lc.porId[String(Qd.id)] : null;
if (ee && ee.estado === "delimitado") ub(ae, "OrcaPRO_Acabamento", [["AreaPiso", "IFCAREAMEASURE", ee.areaPiso], ["Rodape", "IFCLENGTHMEASURE", ee.rodape], ["AreaParede", "IFCAREAMEASURE", ee.areaParede],
["AreaTeto", "IFCAREAMEASURE", ee.areaTeto], ["TetoFonte", "IFCLABEL", ee.tetoFonte === "forro" ? "Forro" : "Ambiente"]]);
Bb(ae, d(Qd.servicos).map(function (fe) { return fe.codigo; })); Cb(ae, [["Modelador", "IFCLABEL", "P2"]]);
ae.volume = e(c(Td.areaFace, 0) * Vd); ae.alturaSolido = e(Vd); ae.volumeApp = Rd.volume; ae.numero = $d; ae.nomeLongo = Sd;
Hc[String(Qd.id)] = ae;
});
}
d(Db.forros).forEach(ib(function (Qd) {
if (!Qd || Qd.id == null) return;
if (!Qd.ok) { qa.push("forro " + Qd.id + ": " + (d(Qd.avisos)[0] || "sem contorno") + " — ficou de fora do IFC"); return; }
var Rd = Qd.tipoForro || {}, Sd = c(Qd.espessura, 0);
if (!(Sd > 0) || d(Qd.contorno).length < 3) { qa.push("forro " + Qd.id + ": sem espessura ou sem contorno — ficou de fora do IFC"); return; }
var Td = _a(Qd, c(Qd.elevNivel, c(Qd.cota, 0)));
var Ud = c(Qd.inclinacao, 0) * Math.PI / 180, Vd = c(Qd.dirInclinacao, 0) * Math.PI / 180;
var Wd = Math.cos(Vd), Xd = -Math.sin(Vd), Yd = Math.cos(Ud), Zd = Math.sin(Ud), _d = Ud > 1e-12;
var $d = c(Qd.cota, 0) - (_d ? c(Qd.projMin, 0) * Math.tan(Ud) : 0) - Td.elevacao;
var ae = _d ? [Wd * Yd, Xd * Yd, Zd] : [1, 0, 0], be = _d ? [-Wd * Zd, -Xd * Zd, Yd] : [0, 0, 1];
function ce(ne) { var oe = ne.x, pe = -ne.z; if (!_d) return [oe, pe]; return [(oe * Wd + pe * Xd) / Yd, -oe * Xd + pe * Wd]; }
var de = eb(Td.pl, [0, 0, $d], be, ae);
var ee = String(Rd.rotulo || "Forro");
var fe = qb(Mb(Qd.contorno.map(ce), d(Qd.furos).map(function (ne) { return d(ne && ne.pts).map(ce); }), ee, "forro " + Qd.id), Ob([0, 0, 0]), Sd);
var ge = d(Rd.camadas), he = String((ge[0] && (ge[0].material || ge[0].rotulo)) || "Forro");
kb(fe, he);
var ie = zb(Qd.id, "IFCCOVERING", "Forro " + Qd.id, Q.objectType || ee, de, rb([fe], "SweptSolid"), [i(Q.pre)], c(Qd.cota, 0), Td, { mapa: "forro" });
ie.forroIfc = Q.chave;
var je = ge.reduce(function (ne, oe) { return ne + c(oe.e, 0); }, 0);
if (ge.length && Math.abs(je - Sd) <= 5e-4) {
var ke = "forro|" + String(Rd.id || ee) + "|" + g(je);
if (!gc[ke]) gc[ke] = xa("IFCMATERIALLAYERSET", [j(ge.map(function (ne) {
return k(xa("IFCMATERIALLAYER", [k(jb(String(ne.material || ne.rotulo || "Camada")).m), g(c(ne.e, 0)), "$", f(String(ne.rotulo || ne.material || "Camada")), "$", "$", "$"]));
})), f(ee), "$"]);
var le = ke + "|AXIS3";
if (!hc[le]) hc[le] = { u: xa("IFCMATERIALLAYERSETUSAGE", [k(gc[ke]), i("AXIS3"), i("POSITIVE"), g(0), "$"]), elementos: [] };
hc[le].elementos.push(ie.ent); ie.material = he; ie.camadas = ge.map(function (ne) { return String(ne.material || ne.rotulo); });
} else { if (ge.length) qa.push("forro " + Qd.id + ": as camadas do tipo somam " + g(je) + " m e o forro tem " + g(Sd) + " m — foi com o material único"); Ab(ie, he); }
ub(ie, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", ee]]);
ub(ie, "OrcaPRO_Forro", [["Modo", "IFCLABEL", Qd.modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"], ["Ambiente", "IFCIDENTIFIER", Qd.ambienteId != null ? String(Qd.ambienteId) : null]]);
Bb(ie, d(Qd.servicos).map(function (ne) { return ne.codigo; })); Cb(ie, [["Modelador", "IFCLABEL", "P2"]]);
ie.volume = e(c(Qd.volume, 0)); ie.area = Qd.area;
var me = Qd.ambienteId != null ? Hc[String(Qd.ambienteId)] : null;
if (me) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Qd.id), Ha, "$", "$", k(me.ent), j([k(ie.ent)])]); ie.ambiente = String(Qd.ambienteId); }
}));
var Mc = b("BimRodape", "./bimrodape.js");
if (Mc && Db.rodapeSpecs && !Db.rodapes) { try { Mc.derivar(Db, Fb); } catch (Qd) { qa.push("rodapé: não foi possível derivar os trechos (" + Qd.message + ") — ficou de fora do IFC"); } }
d(Db.rodapes).forEach(ib(function (Qd) {
if (!Qd || Qd.id == null || d(Qd.cantos).length < 3 || !(c(Qd.altura, 0) > 0)) return;
var Rd = Za(c(Qd.y0, 0)), Sd = eb(Rd.pl, [0, 0, c(Qd.y0, 0) - Rd.elevacao], [0, 0, 1], [1, 0, 0]);
var Td = Qd.cantos.map(function ($d) { return [$d.x, -$d.z]; }), Ud = 0;
for (var Vd = 0; Vd < Td.length; Vd++) { var Wd = (Vd + 1) % Td.length; Ud += Td[Vd][0] * Td[Wd][1] - Td[Wd][0] * Td[Vd][1]; }
if (Ud < 0) Td.reverse();
var Xd = qb(Mb(Td, [], "Rodapé", "rodapé " + Qd.id), Ob([0, 0, 0]), c(Qd.altura, 0));
var Yd = String(Qd.material || "Rodapé");
kb(Xd, Yd);
var Zd = zb(Qd.id, "IFCCOVERING", "Rodapé " + Qd.id, "Rodapé " + (Qd.embutido ? "embutido" : "sobreposto"), Sd, rb([Xd], "SweptSolid"), [i("SKIRTINGBOARD")], c(Qd.y0, 0), Rd, { mapa: "generico" });
Ab(Zd, Yd);
ub(Zd, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", "Rodapé"]]);
ub(Zd, "OrcaPRO_Rodape", [["Altura", "IFCLENGTHMEASURE", Qd.altura], ["Espessura", "IFCLENGTHMEASURE", Qd.espessura], ["Comprimento", "IFCLENGTHMEASURE", Qd.comprimento], ["Volume", "IFCVOLUMEMEASURE", Qd.volume],
["Embutido", "IFCBOOLEAN", !!Qd.embutido], ["Parede", "IFCIDENTIFIER", String(Qd.paredeId)], ["Face", "IFCLABEL", Qd.face === "fora" ? "Fora" : "Dentro"], ["Ambiente", "IFCIDENTIFIER", Qd.ambienteId != null ? String(Qd.ambienteId) : null],
["MaterialIgualAoPiso", "IFCBOOLEAN", Qd.materialModo === "piso"]]);
wb(Zd, "Qto_CoveringBaseQuantities", [["Length", "L", Qd.comprimento], ["Width", "L", Qd.espessura], ["NetArea", "A", Qd.area]]);
Cb(Zd, [["Modelador", "IFCLABEL", "Rodapé"]]);
Zd.volume = e(c(Qd.volume, 0)); Zd.area = Qd.area; Zd.comprimento = Qd.comprimento;
var _d = Qd.ambienteId != null ? Hc[String(Qd.ambienteId)] : null;
if (_d) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Qd.id), Ha, "$", "$", k(_d.ent), j([k(Zd.ent)])]); Zd.ambiente = String(Qd.ambienteId); }
}));
var Nc = b("BimRevestCena", "./bimrevestcena.js"), Oc = b("BimRevest", "./bimrevest.js"), Pc = [], Qc = {}, Rc = {};
if (Nc && Oc && Nc.formasDe) {
try { Pc = Nc.trechos(Db, Fb, { ralos: ja && ja.furosDosRalos ? ja.furosDosRalos(Db, Eb) : [] }); } catch (Qd) { qa.push("revestimentos: não foi possível montar as áreas (" + Qd.message + ") — ficaram de fora do IFC"); }
d(Db.caixas).forEach(function (Qd) { if (Qd && Qd.id != null) Rc[Qd.id] = c(Qd.cy, 0) - c(Qd.altura, 0) / 2; });
}
Pc.forEach(function (Qd) {
if (Qd.liso || !Qd.M) return; if (Qd.arco) { Qc[Qd.id] = 1; return; }
var Rd = c(Oc.receita(Qd.rev).esp, 0), Sd = Nc.formasDe(Qd); if (!(Rd > 0) || !Sd.length) return;
var Td = c(Qd.M.ry, 0), Ud = c(Qd.M.rx, 0), Vd = Qd.ambiente ? Qd.M.y : c(Rc[Qd.id], Qd.M.y), Wd = Za(Vd), Xd = "rev:" + Qd.id + ":" + Qd.face + ":" + (Qd.camada || "0") + (Qd.n ? ":" + Qd.n : "");
var Yd = [Math.cos(Ud) * Math.sin(Td), -Math.cos(Ud) * Math.cos(Td), -Math.sin(Ud)], Zd = [Math.cos(Td), Math.sin(Td), 0], _d = eb(Wd.pl, [Qd.M.x, -Qd.M.z, Qd.M.y - Wd.elevacao], Yd, Zd), $d = String(Qd.material || "Revestimento"), ae = 0;
var be = Sd.map(function (ee) { var fe = qb(Mb(ee.p, ee.furos, "Revestimento", "revestimento " + $d + " em " + Qd.id), Ob([0, 0, 0]), Rd); kb(fe, $d); [ee.p].concat(ee.furos).forEach(function (ge, he) { var ie = 0; ge.forEach(function (je, ke) { var le = ge[(ke + 1) % ge.length]; ie += je[0] * le[1] - le[0] * je[1]; }); ae += (he ? -1 : 1) * Math.abs(ie) / 2; }); return fe; });
var ce = zb(Xd, "IFCCOVERING", $d + " em " + Qd.id, $d, _d, rb(be, "SweptSolid"), [i(Qd.ambiente ? (Qd.face === "topo" ? "FLOORING" : "CEILING") : "CLADDING")], Vd, Wd, { mapa: "generico" });
Ab(ce, $d); ub(ce, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", $d]]);
ub(ce, "OrcaPRO_Revestimento", [["Material", "IFCLABEL", $d], ["Espessura", "IFCLENGTHMEASURE", Rd], ["Peca", "IFCIDENTIFIER", Qd.ambiente ? null : String(Qd.id)], ["Face", "IFCLABEL", Qd.ambiente ? null : (Qd.face === "fora" ? "Fora" : Qd.face === "dentro" ? "Dentro" : String(Qd.face))], ["Ambiente", "IFCIDENTIFIER", Qd.ambiente ? String(Qd.ambiente) : null]]);
wb(ce, "Qto_CoveringBaseQuantities", [["Width", "L", Rd], ["NetArea", "A", ae]]); Cb(ce, [["Modelador", "IFCLABEL", "Revestimento"]]); ce.area = e(ae); ce.volume = e(ae * Rd);
var de = Qd.ambiente ? Hc[String(Qd.ambiente)] : null; if (de) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Xd), Ha, "$", "$", k(de.ent), j([k(ce.ent)])]); ce.ambiente = String(Qd.ambiente); }
});
Object.keys(Qc).forEach(function (Qd) { qa.push("revestimento da parede curva " + Qd + ": ficou de fora do IFC (a parede vai sem ele)"); });
var Sc = Db.terreno, Tc = [];
var Uc = function (Qd) { Ya.forEach(function (Rd) { var Sd = Rd.contidos.indexOf(Qd.ent); if (Sd >= 0) Rd.contidos.splice(Sd, 1); }); Tc.push(Qd.ent); };
if (Sc) {
var Vc = b("BimTerreno", "./bimterreno.js");
var Wc = function (Qd) { Ya.forEach(function (Rd) { var Sd = Rd.contidos.indexOf(Qd.ent); if (Sd >= 0) Rd.contidos.splice(Sd, 1); }); Tc.push(Qd.ent); };
var Xc = {};
d(Sc.subregioes).forEach(function (Qd) { if (Qd && Qd.ok && Qd.topoHost != null) (Xc[Qd.topoHost] = Xc[Qd.topoHost] || []).push(Qd); });
d(Sc.topos).forEach(function (Qd) {
if (!Qd || Qd.id == null) return;
var Rd = Qd.ok && Vc && Vc.superficieDe ? Vc.superficieDe(Db, Qd.id) : null;
if (!Rd || !Rd.ok || d(Rd.borda).length < 3) { qa.push("sólido topográfico " + Qd.id + ": " + ((Qd.avisos || [])[0] || "sem superfície") + " — ficou de fora do IFC"); return; }
var Sd = Rd.P.map(function (fe) { return [fe[0], -fe[1], fe[2]]; }), Td = Number(Qd.cotaFundo), Ud = [];
Rd.T.forEach(function (fe) {
var ge = Sd[fe[0]], he = Sd[fe[1]], ie = Sd[fe[2]], je = (he[0] - ge[0]) * (ie[1] - ge[1]) - (he[1] - ge[1]) * (ie[0] - ge[0]);
Ud.push(je > 0 ? [ge, he, ie] : [ge, ie, he]);
});
var Vd = Rd.borda.map(function (fe) { return Sd[fe]; }), Wd = 0;
for (var Xd = 0; Xd < Vd.length; Xd++) { var Yd = Vd[Xd], Zd = Vd[(Xd + 1) % Vd.length]; Wd += Yd[0] * Zd[1] - Zd[0] * Yd[1]; }
if (Wd < 0) Vd.reverse();
var _d = Vd.map(function (fe) { return [fe[0], fe[1], Td]; });
for (var $d = 0; $d < Vd.length; $d++) { var ae = ($d + 1) % Vd.length; Ud.push([Vd[$d], _d[$d], _d[ae], Vd[ae]]); }
Ud.push(_d.slice().reverse());
var be = Pb(Ud);
if (!be) { qa.push("sólido topográfico " + Qd.id + ": o sólido não fechou — ficou de fora do IFC"); return; }
var ce = String(Qd.material || "Terra");
kb(be, ce, 0x8a6d46);
var de = zb(Qd.id, "IFCGEOGRAPHICELEMENT", String(Qd.nome || "Sólido topográfico " + Qd.id), "Sólido topográfico", eb(Ua, [0, 0, 0]), rb([be], "Brep"), [i("TERRAIN")], 0, Ya[0], { mapa: "topossolido" });
Wc(de); Ab(de, ce);
ub(de, "OrcaPRO_Terreno", [["Origem", "IFCLABEL", Qd.origem === "dxf" ? "Curvas de nível (DXF)" : (Qd.origem === "csv" ? "Pontos (CSV)" : "Pontos")], ["Pontos", "IFCINTEGER", Qd.nPontos], ["Triangulos", "IFCINTEGER", Qd.nTriangulos], ["CotaFundo", "IFCLENGTHMEASURE", Td]]);
var ee = Xc[String(Qd.id)];
if (ee) ub(de, "OrcaPRO_Subregioes", ee.map(function (fe) { return [String(fe.material || "Sub-região") + " (" + fe.id + ")", "IFCAREAMEASURE", fe.areaSuperficie]; }));
Bb(de, d(Qd.servicos).map(function (fe) { return fe.codigo; })); Cb(de, [["Modelador", "IFCLABEL", "P11"]]);
de.volume = Qd.volume; de.areaProjetada = Qd.areaProjetada;
});
d(Sc.plataformas).forEach(function (Qd) {
if (!Qd || Qd.id == null) return;
if (!Qd.ok || d(Qd.contorno).length < 3) { qa.push("plataforma " + Qd.id + ": " + ((Qd.avisos || [])[0] || "sem contorno") + " — ficou de fora do IFC"); return; }
var Rd = Qd.contorno.map(function (Vd) { return [Vd.x, -Vd.z]; }), Sd = 0.05;
var Td = qb(Mb(Rd, [], "Plataforma", "plataforma " + Qd.id), Ob([0, 0, Number(Qd.cota) - Sd]), Sd);
kb(Td, "Plataforma (terraplenagem)", 0xb59a6a);
var Ud = zb(Qd.id, "IFCGEOGRAPHICELEMENT", String(Qd.nome || "Plataforma " + Qd.id), "Plataforma", eb(Ua, [0, 0, 0]), rb([Td], "SweptSolid"), [i("USERDEFINED")], 0, Ya[0], { mapa: "plataforma" });
Wc(Ud); Ab(Ud, "Plataforma (terraplenagem)");
if (Qd.solo && Qd.solo.furo) ub(Ud, "OrcaPRO_Terraplenagem", [["FuroSondagem", "IFCIDENTIFIER", String(Qd.solo.furo.id)]]);
Bb(Ud, d(Qd.servicos).map(function (Vd) { return Vd.codigo; })); Cb(Ud, [["Modelador", "IFCLABEL", "P11"]]);
Ud.corte = Qd.corte; Ud.aterro = Qd.aterro;
});
d(Sc.componentes).forEach(function (Qd) {
if (!Qd || Qd.id == null) return;
var Rd = (Vc && Vc.TIPOS_COMP && Vc.TIPOS_COMP[Qd.tipoComp]) || { raio: 0.5 }, Sd = Number(Qd.alturaEf) || 1, Td = Math.max(0.05, Math.min(Number(Rd.raio) || 0.5, 3));
var Ud = qb(Nb(Td), Ob([0, 0, 0]), Sd);
var Vd = zb(Qd.id, "IFCBUILDINGELEMENTPROXY", String(Qd.rotulo || "Componente de terreno"), String(Qd.rotulo || "Componente de terreno"), eb(Ua, r([Number(Qd.x) || 0, Number(Qd.y) || 0, Number(Qd.z) || 0])), rb([Ud], "SweptSolid"), [i("NOTDEFINED")], 0, Ya[0], { mapa: "generico" });
Wc(Vd); Ab(Vd, Qd.tipoComp === "arvore" || Qd.tipoComp === "arbusto" ? "Vegetação" : "Componente de terreno");
Bb(Vd, d(Qd.servicos).map(function (Wd) { return Wd.codigo; })); Cb(Vd, [["Modelador", "IFCLABEL", "P11"]]);
});
var Yc = d(Sc.divisas).filter(function (Qd) { return Qd && Qd.ok; }), Zc = Sc.implantacao;
if (Yc.length) {
var _c = { ent: Va, chave: "site", entidade: "IFCSITE" };
var $c = Yc.reduce(function (Qd, Rd) { return Qd + Number(Rd.area || 0); }, 0), ad = Yc.reduce(function (Qd, Rd) { return Qd + Number(Rd.perimetro || 0); }, 0);
wb(_c, "Qto_SiteBaseQuantities", [["GrossArea", "A", $c], ["GrossPerimeter", "L", ad]]);
ub(_c, "Pset_SiteCommon", [["TotalArea", "IFCAREAMEASURE", $c]]);
ub(_c, "OrcaPRO_Divisa", Yc.map(function (Qd) { return ["Divisa " + Qd.id, "IFCLABEL", d(Qd.segmentos).map(function (Rd) { return Rd.de + "-" + Rd.para + " " + Rd.rumo + " " + g(Rd.distancia) + " m"; }).join("; ")]; }));
yb(_c, "site", true);
}
if (Zc) {
var bd = function (Qd) {
var Rd = Qd < 0 ? -1 : 1, Sd = Math.abs(Qd), Td = Math.floor(Sd), Ud = (Sd - Td) * 60, Vd = Math.floor(Ud), Wd = (Ud - Vd) * 60, Xd = Math.floor(Wd), Yd = Math.round((Wd - Xd) * 1e6);
if (Yd >= 1e6) { Yd -= 1e6; Xd++; } if (Xd >= 60) { Xd -= 60; Vd++; } if (Vd >= 60) { Vd -= 60; Td++; }
return "(" + [Td, Vd, Xd, Yd].map(function (Zd) { return String(Rd * Zd); }).join(",") + ")";
};
var cd = isFinite(Number(Zc.lat)) && Zc.lat != null, dd = isFinite(Number(Zc.lon)) && Zc.lon != null;
oa[Va - 1] = "#" + Va + "=IFCSITE(" + [za("site"), Ha, f(ga.terreno || "Terreno"), "$", "$", k(Ua), "$", Zc.local ? f(String(Zc.local)) : "$", i("ELEMENT"),
cd ? bd(Number(Zc.lat)) : "$", dd ? bd(Number(Zc.lon)) : "$", isFinite(Number(Zc.elevacao)) && Zc.elevacao != null ? g(Number(Zc.elevacao)) : "$", "$", "$"].join(",") + ");";
var ed = Number(Zc.anguloNorte) || 0;
if (ha && cd && dd) gd(Number(Zc.lat), Number(Zc.lon), Number(Zc.elevacao) || 0, ed);
if (ed) {
var fd = xa("IFCDIRECTION", [j([g(-Math.sin(ed * Math.PI / 180)), g(Math.cos(ed * Math.PI / 180))])]);
oa[Oa - 1] = "#" + Oa + "=IFCGEOMETRICREPRESENTATIONCONTEXT(" + ["$", f("Model"), "3", "1.E-05", k(Ma), k(fd)].join(",") + ");";
}
}
}
function gd(Qd, Rd, Sd, Td) {
var Ud = b("IcarGeo", "./icargeo.js");
if (!Ud || !Ud.utm || Math.abs(Qd) > 84 || Math.abs(Rd) > 180) { qa.push("georreferenciamento: a implantação está fora da faixa do UTM (ou o conversor não carregou) — o IFC saiu só com latitude e longitude no terreno"); return; }
var Vd = Ud.utm(Qd, Rd), Wd = Ud.utm(Qd + 0.0005, Rd, Vd.fuso), Xd = Wd.e - Vd.e, Yd = Wd.n - Vd.n, Zd = Math.sqrt(Xd * Xd + Yd * Yd);
Xd /= Zd; Yd /= Zd;
var _d = Qd > -34.5 && Qd < 6 && Rd > -74.5 && Rd < -28, $d = _d && (Vd.sul ? Vd.fuso >= 18 && Vd.fuso <= 25 : Vd.fuso >= 17 && Vd.fuso <= 22);
var ae = $d ? (Vd.sul ? 31960 : 31954) + Vd.fuso : (Vd.sul ? 32700 : 32600) + Vd.fuso, be = $d ? "SIRGAS 2000" : "WGS 84", ce = Vd.fuso + (Vd.sul ? "S" : "N");
var de = xa("IFCPROJECTEDCRS", [f("EPSG:" + ae), f(be + " / UTM " + ce), f(be), "$", f("UTM"), f(ce), k(Ra[0])]);
var ee = Td * Math.PI / 180, fe = Math.cos(ee) * Yd - Math.sin(ee) * Xd, ge = -Math.cos(ee) * Xd - Math.sin(ee) * Yd;
xa("IFCMAPCONVERSION", [k(Oa), k(de), g(Vd.e), g(Vd.n), g(Sd), g(fe), g(ge), "$"]);
ia = { epsg: ae, datum: be, fuso: ce, leste: Vd.e, norte: Vd.n, cota: Sd };
}
var hd = d(Db.cercas).some(function (Qd) { return Qd && Qd.ok; }) ? b("InfCerca", "./infcerca.js") : null;
[["contencoes", "seção(ões) de contenção ou talude"], ["pontes", "ponte(s)"], ["bueiros", "bueiro(s)"]].forEach(function (Qd) {
var Rd = d(Db[Qd[0]]).length; if (Rd) qa.push(Rd + " " + Qd[1] + " do desenho ficaram de fora do IFC (ainda sem exportação)");
});
if (d(Db.cercas).length && !hd) qa.push("cerca: o motor js/infcerca.js não carregou — " + d(Db.cercas).length + " cerca(s) ficaram de fora do IFC");
if (hd) d(Db.cercas).forEach(function (Qd) {
if (!Qd || !Qd.ok || !Qd._g || !d(Qd._g.postes).length) { if (Qd && !Qd.ok) qa.push("cerca " + Qd.id + ": não pôde ser calculada — ficou de fora do IFC"); return; }
var Rd = Qd.params || {}, Sd = hd.instancias(Qd), Td = eb(Ua, [0, 0, 0]), Ud = [], Vd = [], Wd, Xd;
d(Qd._g.arame).forEach(function (ae) {
var be = ae.seg || [], ce = [];
for (Xd = 0; Xd + 5 < be.length; Xd += 6) { if (!ce.length) ce.push(r([be[Xd], be[Xd + 1], be[Xd + 2]])); ce.push(r([be[Xd + 3], be[Xd + 4], be[Xd + 5]])); }
var de = [ce[0]];
for (Xd = 1; Xd + 1 < ce.length; Xd++) {
var ee = de[de.length - 1], fe = ce[Xd], ge = ce[Xd + 1], he = ge[0] - ee[0], ie = ge[1] - ee[1], je = ge[2] - ee[2], ke = fe[0] - ee[0], le = fe[1] - ee[1], me = fe[2] - ee[2];
var ne = he * he + ie * ie + je * je, oe = ne > 0 ? Math.max(0, Math.min(1, (ke * he + le * ie + me * je) / ne)) : 0, pe = ke - oe * he, qe = le - oe * ie, re = me - oe * je;
if (Math.sqrt(pe * pe + qe * qe + re * re) >= 0.0005) de.push(fe);
}
if (ce.length > 1) de.push(ce[ce.length - 1]);
ce = de;
if (ce.length < 2) return;
var se = xa("IFCPOLYLINE", [j(ce.map(function (ue) { return k(cb(ue)); }))]), te = xa("IFCSWEPTDISKSOLID", [k(se), g(0.00125), "$", "$", "$"]);
kb(te, "Arame farpado", 0x8c9399); Vd.push(te);
});
var Yd = String(Qd.nome || "Cerca"), Zd = zb(Qd.id, "IFCBUILDINGELEMENTPROXY", Yd, Qd.rotuloPlanta || "Cerca de arame farpado", Td, Vd.length ? rb(Vd, "AdvancedSweptSolid") : null, [i("NOTDEFINED")], 0, Ya[0], { mapa: "generico" });
Uc(Zd); Ab(Zd, "Arame farpado");
var _d = hd.medidas(Qd);
ub(Zd, "OrcaPRO_Cerca", [["Tipo", "IFCLABEL", "Cerca rural de arame farpado e mourão de eucalipto roliço"], ["ValoresIniciais", "IFCLABEL", Qd.padrao || null],
["EspacamentoM", "IFCLENGTHMEASURE", Rd.espacamento], ["ComprimentoMouraoM", "IFCLENGTHMEASURE", Rd.comprimento], ["EnterradoM", "IFCLENGTHMEASURE", Rd.enterrado], ["DiametroMouraoM", "IFCLENGTHMEASURE", Rd.diametro],
["DiametroEsticadorM", "IFCLENGTHMEASURE", Rd.esticDiametro], ["EsticadorACadaM", "IFCLENGTHMEASURE", Rd.esticCadaM], ["Escora", "IFCBOOLEAN", !!Rd.escora],
["Fiadas", "IFCINTEGER", Rd.fiadas], ["FiadaBaixoM", "IFCLENGTHMEASURE", Rd.fiadaBaixo], ["FiadaTopoM", "IFCLENGTHMEASURE", Rd.fiadaTopo], ["AlturaLivreM", "IFCLENGTHMEASURE", Qd.alturaLivre],
["AlturasDasFiadasM", "IFCLABEL", d(Qd.alturas).join("; ")], ["PerdaArame", "IFCRATIOMEASURE", Rd.perdaArame], ["GrampoPorMouraoEFiada", "IFCINTEGER", Rd.grampos],
["FechadaSobreDivisa", "IFCBOOLEAN", !!Qd.fechada], ["Terreno", "IFCLABEL", Qd.fonteTerreno || null], ["MouroesForaDoTerreno", "IFCINTEGER", Qd.mouroesForaDoTerreno || 0],
["Mouroes", "IFCINTEGER", Qd.nMouroes], ["Esticadores", "IFCINTEGER", Qd.nEsticadores], ["Escoras", "IFCINTEGER", Qd.nEscoras || 0], ["ComprimentoPlantaM", "IFCLENGTHMEASURE", Qd.comprimentoPlanta],
["ComprimentoRealM", "IFCLENGTHMEASURE", Qd.comprimentoReal], ["ArameBaseM", "IFCLENGTHMEASURE", Qd.arameBase], ["ArameComPerdaM", "IFCLENGTHMEASURE", Qd.arame], ["GramposEstimados", "IFCINTEGER", Qd.grampos],
["VolumeMadeiraM3", "IFCVOLUMEMEASURE", Qd.volumeMadeira], ["Observacao", "IFCTEXT", "Os valores iniciais são o padrão do projetista (RA), editáveis; nada aqui cita norma. O fio é desenhado com Ø 2,5 mm só para a visualização; o volume de madeira está nas peças (IfcMember), não neste conjunto."]]
.concat(d(Qd.avisos).map(function (ae, be) { return ["Aviso" + (be + 1), "IFCTEXT", ae]; })));
wb(Zd, "Qto_BuildingElementProxyQuantities", [["Length", "L", Qd.comprimentoReal]]);
Cb(Zd, [["Modelador", "IFCLABEL", "Infra"]]);
Zd.comprimento = _d.comprimento;
function $d(ae, be, ce, de, ee, fe, ge, he, ie, je) {
var ke = qb(Nb(he / 2), je || Ob([0, 0, 0]), ge);
kb(ke, "Eucalipto roliço", 0xa28060);
var le = zb(Qd.id + ":" + ae, "IFCMEMBER", be, ce, je ? Td : eb(Td, ie), rb([ke], "SweptSolid"), [i(ee)], 0, Ya[0], { parte: Qd.id, mapa: "membroCerca" });
Ab(le, "Eucalipto roliço");
var me = Math.PI * he * he / 4;
wb(le, "Qto_MemberBaseQuantities", [["Length", "L", ge], ["CrossSectionArea", "A", me], ["NetVolume", "V", me * ge]]);
ub(le, "OrcaPRO_PecaCerca", [["Papel", "IFCLABEL", fe], ["DiametroM", "IFCLENGTHMEASURE", he], ["ComprimentoM", "IFCLENGTHMEASURE", ge], ["EnterradoM", "IFCLENGTHMEASURE", fe === "Escora" ? null : Rd.enterrado],
["Cerca", "IFCIDENTIFIER", String(Qd.id)], ["Observacao", "IFCTEXT", "Peça da cerca, parte do conjunto: o volume NÃO se soma ao do conjunto"]]);
le.volume = e(me * ge); le.comprimento = e(ge); Ud.push(le.ent);
return le;
}
Sd.comuns.concat(Sd.esticadores).forEach(function (ae) {
var be = Sd.esticadores.indexOf(ae) >= 0;
$d("m" + ae.i, (be ? "Mourão esticador " : "Mourão ") + (ae.i + 1) + " da cerca " + Yd, be ? "Mourão esticador de eucalipto" : "Mourão de eucalipto", ae, "POST", be ? "Mourão esticador" : "Mourão comum", ae.h, ae.d, r([ae.x, ae.yc - ae.h / 2, ae.z]));
});
d(Sd.escoras).forEach(function (ae, be) {
var ce = [ae.x + ae.dx * ae.comp / 2, ae.y + ae.dy * ae.comp / 2, ae.z + ae.dz * ae.comp / 2];
$d("e" + be, "Escora " + (be + 1) + " da cerca " + Yd, "Escora de eucalipto", ae, "BRACE", "Escora", ae.comp, ae.d, null, Ob(r(ce), r([-ae.dx, -ae.dy, -ae.dz])));
});
if (Ud.length) xa("IFCRELAGGREGATES", [za("rel:cerca:" + Qd.id), Ha, "$", "$", k(Zd.ent), j(Ud.map(k))]);
Zd.partesCerca = Ud.length;
});
var id = d(Db.telhados).length + d(Db.bordas).length + d(Db.fundacoes).length + d(Db.platibandas).filter(function (Qd) { return Qd && Qd.ok; }).length, jd = id ? b("IfcP3", "./ifcp3.js") : null;
if (id && jd && jd.escrever) jd.escrever({ w: xa, ref: k, S: f, E: i, L: j, R: g, G: za, OH: Ha, dep: b, peca: zb, placement: eb, pos3: Ob, extrudado: qb, perfilPoli: Mb,
circulo: Nb, retangulo: ob, forma: rb, brepFaces: Pb, pintar: kb, ligarMaterial: Ab, ligarCodigos: Bb, origemPset: Cb,
pset: ub, qto: wb, nivelDaPeca: _a, avisos: qa }, Db);
else if (id) qa.push("telhado/borda/fundação: o escritor js/ifcp3.js não carregou — " + id + " peça(s) ficaram de fora do IFC");
var kd = null;
var ld = d(Db.eixos).filter(function (Qd) { return Qd && [Qd.x0, Qd.z0, Qd.x1, Qd.z1].every(function (Rd) { return isFinite(Number(Rd)); }); });
if (ld.length) {
var md = Za(0), nd = eb(md.pl, [0, 0, 0]), od = [], pd = [], qd = [], rd = true, sd = [], td = [];
ld.forEach(function (Qd) {
var Rd = [Number(Qd.x0), -Number(Qd.z0)], Sd = [Number(Qd.x1), -Number(Qd.z1)];
var Td = xa("IFCPOLYLINE", [j([k(Kb(Rd)), k(Kb(Sd))])]); qd.push(Td);
var Ud = xa("IFCGRIDAXIS", [f(Qd.nome || "?"), k(Td), ".T."]);
if (Math.abs(Sd[0] - Rd[0]) >= Math.abs(Sd[1] - Rd[1])) { od.push(Ud); sd.push(String(Qd.nome)); } else { pd.push(Ud); td.push(String(Qd.nome)); }
if (Math.abs(Sd[0] - Rd[0]) > 1e-6 && Math.abs(Sd[1] - Rd[1]) > 1e-6) rd = false;
});
if (!od.length || !pd.length) {
qa.push("eixos: só há eixos numa direção (" + (od.length ? "letras" : "números") + ") — o IFC4 pede eixos U e V; a outra lista repete o 1º eixo (o Revit cria um eixo só)");
if (ha) (od.length ? pd : od).push(xa("IFCGRIDAXIS", [f(od.length ? sd[0] : td[0]), k(qd[0]), ".T."]));
else { if (!od.length) od.push(pd[0]); else pd.push(od[0]); }
}
var ud = xa("IFCGEOMETRICREPRESENTATIONSUBCONTEXT", [f("FootPrint"), f("Model"), "*", "*", "*", "*", k(Oa), "$", i("PLAN_VIEW"), "$"]);
var vd = xa("IFCSHAPEREPRESENTATION", [k(ud), f("FootPrint"), f("GeometricCurveSet"), j([k(xa("IFCGEOMETRICCURVESET", [j(qd.map(k))]))])]);
var wd = xa("IFCGRID", [za("el:eixos"), Ha, f("Eixos"), "$", f("Grade de eixos do OrçaPRO"), k(nd), k(xa("IFCPRODUCTDEFINITIONSHAPE", ["$", "$", j([k(vd)])])),
j(od.map(k)), j(pd.map(k)), "$", i(rd && od.length && pd.length ? "RECTANGULAR" : "IRREGULAR")]);
md.contidos.push(wd);
ra.IFCGRID = (ra.IFCGRID || 0) + 1;
kd = { guid: p(ya + "|el:eixos"), nivel: md.nome, u: sd, v: td, mapa: "eixos", revit: R.eixos.revit };
}
var xd = [], yd = Db.instalacoes || {}, zd = null;
if (d(yd.trechos).length || d(yd.pecas).length || d(yd.acessorios).length) {
if (!ma || !ma.rede) qa.push("instalações: o motor js/biminst.js não carregou — " + d(yd.trechos).length + " trecho(s) e " + d(yd.pecas).length + " peça(s) ficaram de fora");
else Ad();
}
function Ad() {
var Qd = ma.rede(Db, Eb), Rd = {}, Sd = {}, Td = [];
try { ma.servicosOrc(Db, Eb).forEach(function (we) { if (we && we.codigo && Rd[we.id] == null) Rd[we.id] = String(we.codigo); }); }
catch (we) { qa.push("instalações: a tabela SINAPI não respondeu (" + (we && we.message) + ") — tubos e peças foram sem código"); }
function Ud(we, xe) { if (!Sd[we]) { Sd[we] = []; Td.push(we); } Sd[we].push(xe.ent); xe.sistema = we; }
function Vd(we, xe, ye, ze) {
var Ae = ma.SISTEMAS[xe] || {}, Be = ma.MATERIAIS[ye];
ub(we, "OrcaPRO_Instalacao", [["Sistema", "IFCLABEL", Ae.nome], ["SistemaCodigo", "IFCIDENTIFIER", xe], ["Material", "IFCLABEL", Be ? Be.nome : ye], ["Norma", "IFCLABEL", Be ? Be.norma : null]].concat(ze || []));
}
var Wd = {}; Qd.trechos.forEach(function (we) { Wd[we.id] = we; });
var Xd = {}, Yd = {}, Zd = {}, _d = {};
var $d = ga.semFormaConexao ? null : b("HidGeo", "./biminstgeo.js"), ae = {}, be = {}, ce = {};
var de = ga.lodConexao || ((Qd.trechos.length + Qd.conexoes.length) > 700 ? "longe" : "perto");
if ($d && $d.no) {
var ee = {}, fe = [];
Qd.conexoes.forEach(function (we) { var xe = we.x + "," + we.y + "," + we.z + "|" + we.sistema; if (!ee[xe]) { ee[xe] = []; fe.push(xe); } ee[xe].push(we); });
fe.forEach(function (we) {
var xe = ee[we], ye = ma.MATERIAIS[xe[0].material] || {}, ze = null;
if (ye.secao) return;
try { ze = $d.no(xe, Wd, { lod: de, tol: ma.TOL }); } catch (Ce) { ze = null; }
if (!ze) return;
ze.pecas.forEach(function (Ce) { ae[Ce.id] = Ce; });
var Ae = {}, Be = true;
try {
xe.forEach(function (Ce) {
var De = ma.SISTEMAS[Ce.sistema] || {}, Ee = ma.MATERIAIS[Ce.material] || {};
var Fe = ae[Ce.id] ? ge(ae[Ce.id], [c(Ce.x, 0), c(Ce.y, 0), c(Ce.z, 0)], Ee.nome || Ce.material, parseInt(String(De.cor).slice(1), 16)) : [];
if (Fe.length) Ae[Ce.id] = Fe; else Be = false;
});
} catch (Ce) { Be = false; qa.push("conexão " + xe.map(function (De) { return De.id; }).join("+") + ": a forma de catálogo não pôde ser montada (" + (Ce && Ce.message) + ") — foi no formato simplificado"); }
if (Be) Object.keys(Ae).forEach(function (Ce) { ce[Ce] = Ae[Ce]; });
if (Be) Object.keys(ze.recuos || {}).forEach(function (Ce) { be[Ce] = Math.max(be[Ce] || 0, ze.recuos[Ce]); });
});
}
Qd.trechos.forEach(function (we) {
var xe = ma.SISTEMAS[we.sistema], ye = ma.MATERIAIS[we.material] || {}, ze = xe.grupo, Ae = ye.secao === "retangular";
var Be = ze === "eletrica" ? "eletroduto" : (ze === "bandeja" ? "bandeja" : (ze === "ar" ? (ye.flexivel ? "dutoFlexivel" : "duto") : (ye.flexivel ? "tuboFlexivel" : "tubo")));
var Ce = R[Be].ifc, De = R[Be].tipo || "RIGIDSEGMENT";
var Ee = [we.p1.x, we.p1.y, we.p1.z], Fe = [we.p2.x, we.p2.y, we.p2.z], Ge = Za(Math.min(Ee[1], Fe[1]));
var He = x(s(Fe, Ee)), Ie = Math.abs(He[1]) > 0.99 ? [1, 0, 0] : x(w([0, 1, 0], He)), Je = z(s(Fe, Ee));
var Ke = eb(Ge.pl, $a(Ee, Ge), r(He), r(Ie));
var Le = Math.max(c(we.dn, 0) / 2000, 0.008);
var Me = Ae ? 0 : Math.max(0, be[we.id + ":0"] || 0), Ne = Ae ? 0 : Math.max(0, be[we.id + ":1"] || 0);
if (Me + Ne > Je - 0.002) { var Oe = Math.max(0, (Je - 0.002) / Math.max(1e-9, Me + Ne)); Me *= Oe; Ne *= Oe; }
var Pe = Je - Me - Ne;
var Qe = qb(Ae ? ob(we.larg, we.alt) : Nb(Le), Ob([0, 0, Me]), Pe);
var Re = ye.nome || we.material; kb(Qe, Re, parseInt(String(xe.cor).slice(1), 16));
var Se = Ae ? Math.round(we.larg * 100) + "×" + Math.round(we.alt * 100) + " cm" : "DN " + we.dn;
var Te = zb(we.id, Ce, xe.nome + " · " + Se + " (" + we.id + ")", Re + " " + Se, Ke, rb([Qe], "SweptSolid"), [i(De)], Math.min(Ee[1], Fe[1]), Ge, { mapa: Be });
Ab(Te, Re);
if (Be === "eletroduto") Tb(Ce, Re + " " + Se, De, Te);
if (Be === "bandeja") Tb(Ce, Re + " " + Se, De, Te);
Xd[we.id] = { el: Te, pl: Ke, L: Je, t: we };
var Ue = ma.quantidadeTrecho(we), Ve = Ae ? we.larg * we.alt : Math.PI * Le * Le, We = Ae ? 2 * (we.larg + we.alt) : 2 * Math.PI * Le;
var Xe = Ce === "IFCPIPESEGMENT" ? "Qto_PipeSegmentBaseQuantities" : (Ce === "IFCDUCTSEGMENT" ? "Qto_DuctSegmentBaseQuantities" : "Qto_CableCarrierSegmentBaseQuantities");
wb(Te, Xe, [["Length", "L", we.comprimento], ["GrossCrossSectionArea", "A", Ve], ["OuterSurfaceArea", "A", Ae ? Ue.quantidade : We * we.comprimento]]);
Vd(Te, we.sistema, we.material, [["DN", "IFCLABEL", Ae ? null : String(we.dn)], ["Largura", "IFCPOSITIVELENGTHMEASURE", Ae ? we.larg : null], ["Altura", "IFCPOSITIVELENGTHMEASURE", Ae ? we.alt : null],
["Aplicacao", "IFCLABEL", we.aplicacao], ["Inclinacao", "IFCREAL", we.inclinacao], ["Desnivel", "IFCLENGTHMEASURE", we.desnivel], ["ComprimentoPlanta", "IFCLENGTHMEASURE", we.comprimentoH],
["PN", "IFCLABEL", we.pn], ["Classe", "IFCLABEL", we.classe], ["Isolamento", "IFCLABEL", we.iso], ["Bitola", "IFCLABEL", we.bitola]]);
if (!Ae) ub(Te, Ce === "IFCPIPESEGMENT" ? "Pset_PipeSegmentTypeCommon" : (Ce === "IFCDUCTSEGMENT" ? "Pset_DuctSegmentTypeCommon" : "Pset_CableCarrierSegmentTypeConduitSegment"), [["NominalDiameter", "IFCPOSITIVELENGTHMEASURE", we.dn / 1000]]);
if (Ce === "IFCPIPESEGMENT" && we.inclinacao > 0) ub(Te, "Pset_PipeSegmentOccurrence", [["Gradient", "IFCPOSITIVERATIOMEASURE", we.inclinacao / 100]]);
ub(Te, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", Ue.unidade], ["Quantidade", "IFCREAL", Ue.quantidade], ["CodigoOrcamento", "IFCIDENTIFIER", Rd[we.id] || null]]);
if (Rd[we.id]) Bb(Te, [Rd[we.id]], "SINAPI");
Cb(Te, [["Modelador", "IFCLABEL", "B5"]]);
Te.comprimento = we.comprimento; Te.inclinacao = we.inclinacao; Te.volumeGeometria = e(Ve * Pe);
Ud(we.sistema, Te);
});
function ge(we, xe, ye, ze) {
var Ae = [];
d(we.partes).forEach(function (Be) {
var Ce = Be && Be.malha; if (!Ce || !Ce.pos || !Ce.idx) return;
if (Be.decal || Be.papel === "marca") return;
var De = d(Ce.cascas).length ? Ce.cascas : [[0, Ce.idx.length]];
var Ee = $d.aparencia ? $d.aparencia(null, null, Be.papel) : null, Fe = Be.papel && Be.papel !== "corpo" && Ee && Ee.chave === Be.papel;
De.forEach(function (Ge) {
var He = [], Ie = [], Je = {}, Ke;
for (Ke = Ge[0]; Ke < Ge[1]; Ke++) {
var Le = Ce.idx[Ke], Me = Ce.pos[3 * Le] - xe[0], Ne = Ce.pos[3 * Le + 1] - xe[1], Oe = Ce.pos[3 * Le + 2] - xe[2];
var Pe = Math.round(Me * 1e7) + "," + Math.round(Ne * 1e7) + "," + Math.round(Oe * 1e7);
if (Je[Pe] == null) { Je[Pe] = He.length / 3; He.push(Me * 1000, Ne * 1000, Oe * 1000); }
Ie.push(Je[Pe]);
}
var Qe = [];
for (Ke = 0; Ke < Ie.length; Ke += 3) if (Ie[Ke] !== Ie[Ke + 1] && Ie[Ke + 1] !== Ie[Ke + 2] && Ie[Ke] !== Ie[Ke + 2]) Qe.push(Ie[Ke], Ie[Ke + 1], Ie[Ke + 2]);
if (Qe.length < 12) return;
var Re = Ec({ v: He, f: Qe }, 0); if (!Re) return;
if (Fe) kb(Re, Ee.nome.charAt(0).toUpperCase() + Ee.nome.slice(1), parseInt(String(Ee.cor).slice(1), 16));
else kb(Re, ye, ze);
Ae.push(Re);
});
});
return Ae;
}
var he = null;
function ie(we) {
var xe = xa("IFCREPRESENTATIONMAP", [k(Ma), k(xa("IFCSHAPEREPRESENTATION", [k(Pa), f("Body"), f("Brep"), j(we.map(k))]))]);
if (!he) he = xa("IFCCARTESIANTRANSFORMATIONOPERATOR3D", ["$", "$", k(Ia), g(0.001), "$"]);
return [xa("IFCMAPPEDITEM", [k(xe), k(he)])];
}
Qd.conexoes.forEach(function (we) {
var xe = ma.SISTEMAS[we.sistema] || {}, ye = xe.grupo, ze = ma.MATERIAIS[we.material] || {};
var Ae = ye === "eletrica" ? "conexaoEletroduto" : (ye === "bandeja" ? "conexaoBandeja" : (ye === "ar" ? "conexaoDuto" : "conexaoTubo")), Be = R[Ae].ifc;
var Ce = ye === "eletrica" || ye === "bandeja";
var De = (Ce ? M : L)[we.tipo];
if (!De) { De = "USERDEFINED"; if (we.tipo !== "luva") qa.push("conexão " + we.id + " (" + we.tipo + "): sem PredefinedType IFC — foi como USERDEFINED"); }
var Ee = Za(we.y), Fe = $a([we.x, we.y, we.z], Ee), Ge = X(we);
var He = ze.nome || we.material, Ie = parseInt(String(xe.cor).slice(1), 16);
var Je = ce[we.id] ? ce[we.id].slice() : [], Ke = Je.length ? "MappedRepresentation" : "SweptSolid";
if (Je.length) Je = ie(Je);
if (!Je.length) Je = Y(we, Wd).map(function (Pe) {
var Qe = r(Pe), Re = Math.abs(Qe[2]) < 0.9 ? x(w([0, 0, 1], Qe)) : [1, 0, 0];
var Se = qb(Nb(Ge), Ob(u(Qe, -Ge), Qe, Re), Ge + W * Ge);
kb(Se, He, Ie); return Se;
});
var Le = (we.nome || we.tipo) + " DN " + we.dn + (we.dn2 ? " × " + we.dn2 : "");
var Me = "cx:" + we.sistema + "@" + g(we.x) + "," + g(we.y) + "," + g(we.z) + ":" + we.tipo + ":" + we.dn + ":" + (we.dn2 || 0);
var Ne = eb(Ee.pl, Fe);
var Oe = zb(we.id, Be, Le + " (conexão automática)", Le, Ne, rb(Je, Ke), [i(De)], we.y, Ee, { semente: Me, mapa: Ae });
Oe._pl = Ne;
Ab(Oe, He);
Tb(Be, Le, De, Oe);
Vd(Oe, we.sistema, we.material, [["Conexao", "IFCLABEL", we.nome], ["Tipo", "IFCIDENTIFIER", we.tipo], ["DN", "IFCLABEL", String(we.dn)], ["DN2", "IFCLABEL", we.dn2 ? String(we.dn2) : null],
["Aplicacao", "IFCLABEL", we.aplicacao], ["Trechos", "IFCLABEL", d(we.ramos).join(", ")], ["Deduzida", "IFCBOOLEAN", true]]);
ub(Oe, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Rd[we.id] || null]]);
if (Rd[we.id]) Bb(Oe, [Rd[we.id]], "SINAPI");
Cb(Oe, [["Modelador", "IFCLABEL", "B5"]]);
Oe.tipoConexao = we.tipo;
Yd[we.id] = { el: Oe, pl: Oe._pl };
Ud(we.sistema, Oe);
});
Qd.pecas.forEach(function (we) {
var xe = ma.PECAS[we.peca], ye = ma.SISTEMAS[we.sistema] || {};
if (!xe) { qa.push("peça " + we.id + " (" + we.peca + ") sem mapeamento IFC — ficou de fora"); return; }
var ze = T[we.peca] || (xe.sistemas[0] === "eletrica" ? "caixaEletrica" : "pecaHidro"), Ae = R[ze].ifc;
var Be = (ze === "pecaHidro" && R[ze].tipo) || J[we.peca] || "NOTDEFINED", Ce = xe.sistemas[0] === "eletrica";
var De = Ae === "IFCFLOWTERMINAL" ? [] : [i(Be)];
var Ee = Za(we.y), Fe = c(we.rotY, 0), Ge, He;
if (xe.forma === "caixa") { He = $a([we.x, we.y - xe.hh / 2, we.z], Ee); Ge = qb(ob(xe.w, xe.d), Ob([0, 0, 0]), xe.hh); }
else { He = $a([we.x, we.y - xe.h, we.z], Ee); Ge = qb(Nb(xe.r), Ob([0, 0, 0]), xe.h); }
var Ie = Ce ? (we.material === "metalica" ? "Aço galvanizado (caixa elétrica)" : "PVC (caixa elétrica)") : "PVC";
kb(Ge, Ie, parseInt(String(Ce ? ma.COR_CAIXA_ELETRICA : ye.cor).slice(1), 16));
var Je = xe.nome + (we.dn && we.dn !== "-" ? " " + String(we.dn).replace(/x/g, "×") : "");
var Ke = eb(Ee.pl, He, [0, 0, 1], [Math.cos(Fe), Math.sin(Fe), 0]);
var Le = zb(we.id, Ae, Je + " (" + we.id + ")", Je, Ke, rb([Ge], "SweptSolid"), De, we.y, Ee, { mapa: ze });
Zd[we.id] = { el: Le, pl: Ke };
Ab(Le, Ie);
if (ze === "pecaHidro" && Ae !== "IFCFLOWTERMINAL") Tb(Ae, Je, Be, Le);
var Me = xe.ifc ? ({ IFCWASTETERMINAL: "IfcWasteTerminal", IFCJUNCTIONBOX: "IfcJunctionBox", IFCSANITARYTERMINAL: "IfcSanitaryTerminal" }[xe.ifc] || String(xe.ifc)) : null;
Vd(Le, we.sistema, we.material, [["Peca", "IFCLABEL", xe.nome], ["ClasseIFC4", "IFCLABEL", Me ? Me + (J[we.peca] ? "." + J[we.peca] : "") : null],
["DN", "IFCLABEL", we.dn && we.dn !== "-" ? String(we.dn) : null], ["Aplicacao", "IFCLABEL", we.aplicacao],
["AlturaDoPiso", "IFCLENGTHMEASURE", we.alturaPiso], ["TubosLigados", "IFCINTEGER", (Qd.ligacoesPeca || {})[we.id] || 0]]);
ub(Le, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Rd[we.id] || null]]);
if (Rd[we.id]) Bb(Le, [Rd[we.id]], "SINAPI");
Cb(Le, [["Modelador", "IFCLABEL", "B5"]]);
Ud(we.sistema, Le);
});
d(Qd.acessorios).forEach(function (we) {
var xe = ma.ACESSORIOS[we.acessorio], ye = ma.SISTEMAS[we.sistema] || {}, ze = xe.variantes[we.variante] || {};
var Ae = [we.a.x, we.a.y, we.a.z], Be = x([we.dir.x, we.dir.y, we.dir.z]), Ce = Math.abs(Be[1]) > 0.99 ? [1, 0, 0] : x(w([0, 1, 0], Be)), De = Za(we.centro.y);
var Ee = eb(De.pl, $a(Ae, De), r(Be), r(Ce));
var Fe = Math.max(c(we.dn, 25) / 2000 * 1.7, 0.012), Ge = qb(Nb(Fe), Ob([0, 0, 0]), we.comprimento);
var He = ze.material === "latao" ? "Latão" : (ze.material === "bronze" ? "Bronze" : "PVC"); kb(Ge, He, parseInt(String(ye.cor).slice(1), 16));
var Ie = xe.nome + " DN " + we.dn;
var Je = zb(we.id, R.acessorioTubo.ifc, Ie + " (" + we.id + ")", Ie + " — " + ze.rot, Ee, rb([Ge], "SweptSolid"), [i(xe.pre)], we.centro.y, De, { mapa: "acessorioTubo" });
Ab(Je, He);
Tb("IFCVALVE", xe.nome + " — " + ze.rot, xe.pre, Je);
Vd(Je, we.sistema, we.material, [["Acessorio", "IFCLABEL", xe.nome], ["Variante", "IFCLABEL", ze.rot], ["DN", "IFCLABEL", String(we.dn)], ["FaceAFace", "IFCPOSITIVELENGTHMEASURE", we.comprimento],
["Trechos", "IFCLABEL", [we.trecho, we.novoId].filter(function (Ke) { return Ke != null; }).join(", ")]]);
ub(Je, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Rd[we.id] || null]]);
if (Rd[we.id]) Bb(Je, [Rd[we.id]], "SINAPI");
Cb(Je, [["Modelador", "IFCLABEL", "P12"]]);
_d[we.id] = { el: Je, pl: Ee, L: we.comprimento };
Ud(we.sistema, Je);
});
var je = {}, ke = {}, le = {}, me = 0, ne = 0;
function oe(we) { var xe = (ma.SISTEMAS[we] || {}).grupo; return xe === "eletrica" || xe === "bandeja" ? "CABLECARRIER" : (xe === "ar" ? "DUCT" : "PIPE"); }
function pe(we, xe, ye, ze) {
if (!we || !we.pl) return null;
var Ae = je[we.el.chave] || (je[we.el.chave] = { el: we.el, lista: [] }), Be = Ae.lista.length;
var Ce = p(ya + "|porta:" + we.el.chave + ":" + (ze || Be));
var De = xa("IFCDISTRIBUTIONPORT", [f(Ce), Ha, f("Port_" + we.el.chave + "_" + Be), f("Flow"), "$", k(eb(we.pl, xe)), "$", i("SOURCEANDSINK"), i(oe(ye)), i(I[ye] || "NOTDEFINED")]);
var Ee = { ent: De, guid: Ce }; Ae.lista.push(Ee); me++;
return Ee;
}
function qe(we, xe) {
if (!we || !xe) return;
var ye = we.guid < xe.guid ? we.guid + "|" + xe.guid : xe.guid + "|" + we.guid; if (ke[ye]) return;
if (le[we.guid] || le[xe.guid]) return; ke[ye] = 1; le[we.guid] = le[xe.guid] = 1;
xa("IFCRELCONNECTSPORTS", [za("ligaporta:" + ye), Ha, f(ye), f("Flow"), k(we.ent), k(xe.ent), "$"]); ne++;
}
var re = {};
function se(we, xe) {
var ye = we + ":" + xe; if (re[ye]) return re[ye];
var ze = Xd[we]; if (!ze) return null;
return (re[ye] = pe(ze, xe ? [0, 0, ze.L] : [0, 0, 0], ze.t.sistema, xe ? "fim" : "inicio"));
}
function te(we, xe) {
var ye = Xd[we]; if (!ye) return null;
var ze = Math.hypot(ye.t.p1.x - xe.x, ye.t.p1.y - xe.y, ye.t.p1.z - xe.z), Ae = Math.hypot(ye.t.p2.x - xe.x, ye.t.p2.y - xe.y, ye.t.p2.z - xe.z);
if (Math.min(ze, Ae) > 0.035) return null;
return ze <= Ae ? 0 : 1;
}
var ue = {};
Qd.conexoes.forEach(function (we) {
var xe = Yd[we.id]; if (!xe) return;
d(we.ramos).forEach(function (ye) { var ze = te(ye, we); if (ze == null) return; ue[ye + ":" + ze] = 1; qe(se(ye, ze), pe(xe, [0, 0, 0], we.sistema, ye)); });
});
Qd.ligacoes.forEach(function (we) {
var xe = te(we.trecho, we); if (xe == null) return;
var ye = null, ze = (Xd[we.trecho] || {}).t ? Xd[we.trecho].t.sistema : null;
if (we.tipo === "peca") ye = Zd[we.alvo] ? pe(Zd[we.alvo], [0, 0, 0], ze, we.trecho) : null;
else if (we.tipo === "acessorio") { var Ae = _d[we.famInst]; if (Ae) ye = pe(Ae, /:s$/.test(we.alvo) ? [0, 0, Ae.L] : [0, 0, 0], ze, we.alvo); }
else if (we.tipo === "aparelho") {
var Be = va[we.famInst], Ce = String(we.alvo).split(":").slice(1).join(":");
var De = Be && d(Be.av.conectores).filter(function (Ee) { return Ee.id === Ce; })[0];
if (Be && De) ye = pe(Be, [De.x, -De.z, De.y], ze, we.alvo);
}
if (ye) { ue[we.trecho + ":" + xe] = 1; qe(se(we.trecho, xe), ye); }
});
var ve = [];
Qd.trechos.forEach(function (we) { [0, 1].forEach(function (xe) { if (!ue[we.id + ":" + xe]) ve.push({ t: we, lado: xe, p: xe ? we.p2 : we.p1 }); }); });
ve.forEach(function (we, xe) {
for (var ye = xe + 1; ye < ve.length; ye++) {
var ze = ve[ye]; if (ze.t.id === we.t.id || ze.t.sistema !== we.t.sistema) continue;
if (Math.hypot(we.p.x - ze.p.x, we.p.y - ze.p.y, we.p.z - ze.p.z) <= 0.02) qe(se(we.t.id, we.lado), se(ze.t.id, ze.lado));
}
});
Qd.pontasLivres.forEach(function (we) { var xe = te(we.trecho, we); if (xe != null) se(we.trecho, xe); });
Object.keys(je).forEach(function (we) {
var xe = je[we];
xa("IFCRELNESTS", [za("ninhoportas:" + we), Ha, f("NestedPorts"), f("Flow"), k(xe.el.ent), j(xe.lista.map(function (ye) { return k(ye.ent); }))]);
});
zd = { portas: me, ligacoes: ne, pecas: Object.keys(je).length };
Td.forEach(function (we) {
var xe = ma.SISTEMAS[we] || { nome: we, abrev: we };
var ye = xa("IFCDISTRIBUTIONSYSTEM", [za("sistema:" + we), Ha, f(xe.nome), "$", f("Sistema " + xe.abrev + " do OrçaPRO"), f(xe.abrev), i(I[we] || "NOTDEFINED")]);
xa("IFCRELASSIGNSTOGROUP", [za("grupo:" + we), Ha, "$", "$", j(Sd[we].map(k)), "$", k(ye)]);
xa("IFCRELSERVICESBUILDINGS", [za("serve:" + we), Ha, "$", "$", k(ye), j([k(Xa)])]);
xd.push({ sistema: we, nome: xe.nome, n: Sd[we].length, guid: p(ya + "|sistema:" + we) });
});
}
if (d(Db.anotacoes).length) qa.push(d(Db.anotacoes).length + " anotação(ões) do editor não vão no IFC (são notas da tela, não peças)");
if (d(Db.cotas).length) qa.push(d(Db.cotas).length + " cota(s) do modelador não vão no IFC (são desenho da tela; refaça as cotas no programa que abrir o IFC)");
var Bd = { "Pset_WallCommon.IsExternal": "IFCBOOLEAN", "OrcaPRO_Quantitativo.CodigoOrcamento": "IFCIDENTIFIER", "Pset_RailingCommon.Height": "IFCPOSITIVELENGTHMEASURE",
"Pset_StairCommon.NumberOfRiser": "IFCCOUNTMEASURE", "Pset_StairCommon.NumberOfTreads": "IFCCOUNTMEASURE", "Pset_StairCommon.RiserHeight": "IFCPOSITIVELENGTHMEASURE", "Pset_StairCommon.TreadLength": "IFCPOSITIVELENGTHMEASURE",
"Pset_StairFlightCommon.NumberOfRiser": "IFCCOUNTMEASURE", "Pset_StairFlightCommon.NumberOfTreads": "IFCCOUNTMEASURE", "Pset_StairFlightCommon.RiserHeight": "IFCPOSITIVELENGTHMEASURE", "Pset_StairFlightCommon.TreadLength": "IFCPOSITIVELENGTHMEASURE" };
var Cd = { comprimento: "IFCLENGTHMEASURE", area: "IFCAREAMEASURE", volume: "IFCVOLUMEMEASURE", massa: "IFCMASSMEASURE", inteiro: "IFCINTEGER", numero: "IFCREAL",
angulo: "IFCPLANEANGLEMEASURE", inclinacao: "IFCREAL", secao: "IFCREAL", simnao: "IFCBOOLEAN" };
var Dd = { comprimento: "L", area: "A", volume: "V", massa: "W", inteiro: "C", secao: "A" };
var Ed = { "cm²": 1e-4, "cm³": 1e-6, "cm⁴": 1e-8, "cm⁶": 1e-12 };
function Fd(Qd, Rd) {
if (typeof Rd === "boolean" || Rd == null || Rd === "") return null;
var Sd = Number(Rd); if (!isFinite(Sd)) return null;
if (Ed[Qd.un]) Sd *= Ed[Qd.un];
if (Qd.dado === "angulo") Sd *= Math.PI / 180;
return Sd;
}
function Gd(Qd, Rd, Sd, Td, Ud) {
var Vd = Bd[Sd + "." + Td] || Ud || Cd[Qd.dado] || "IFCLABEL";
if (Vd === "IFCBOOLEAN") return { tipo: Vd, valor: typeof Rd === "string" ? (Rd === "Exterior" || Rd === "Sim") : !!Rd };
if (/MEASURE|IFCREAL|IFCINTEGER/.test(Vd)) { var Wd = Fd(Qd, Rd); return Wd == null ? null : { tipo: Vd, valor: Wd }; }
return { tipo: Vd, valor: String(Rd) };
}
var Hd = { IFCWALLTYPE: "STANDARD", IFCCOLUMNTYPE: "COLUMN", IFCBEAMTYPE: "BEAM", IFCRAILINGTYPE: "GUARDRAIL", IFCDOORTYPE: "DOOR", IFCWINDOWTYPE: "WINDOW", IFCSTAIRFLIGHTTYPE: "STRAIGHT" };
function Id(Qd) { if (Qd.classe === "IFCCOVERINGTYPE" && Q.tipo) return Q.tipo; if (Hd[Qd.classe]) return Hd[Qd.classe]; var Rd = Object.keys(Qd.pres); return Rd.length === 1 ? Rd[0] : "NOTDEFINED"; }
var Jd = {}, Kd = [], Ld = [];
ta.forEach(function (Qd) {
var Rd = Qd.reg; if (!Rd) return;
var Sd = null;
if (Rd.tipoId != null && Rd.tipoId !== "" && !(Qd.entidade === "IFCCOVERING" && !Q.tipo)) {
var Td = Rd.categoria + ":" + Rd.tipoId;
Sd = Jd[Td];
if (!Sd) {
var Ud = Rd.porId.ELEM_FAMILY_PARAM ? Rd.porId.ELEM_FAMILY_PARAM.valor : null;
Sd = Jd[Td] = { chave: Td, classe: Qd.entidade + "TYPE", categoria: Rd.categoria, tipoId: String(Rd.tipoId), nome: (Ud ? Ud + ":" : "") + (Rd.tipoNome || Rd.tipoId), els: [], pres: {}, primeiro: Qd };
Kd.push(Td);
}
if (Sd.classe !== Qd.entidade + "TYPE") { qa.push(Qd.chave + ": o tipo " + Sd.nome + " já é " + Sd.classe + " e a peça é " + Qd.entidade + " — foi sem tipo"); Sd = null; }
else { Sd.els.push(Qd.ent); Sd.pres[Qd.pre || "NOTDEFINED"] = 1; Qd.tipoIfc = Sd.classe; Qd.tipoGuid = p(ya + "|tipo:" + Td); Qd.tipoNome = Sd.nome; }
}
Rd.params.forEach(function (Vd) {
var Wd = Vd.def, Xd = Vd.valor;
if (Xd == null || Xd === "" || (Wd.ifc && Wd.ifc.atributo)) return;
if (Wd.ifc && Wd.ifc.omitir != null && Xd === Wd.ifc.omitir) return;
var Yd = Wd.ifc && Wd.ifc.pset ? Wd.ifc.pset : (Vd.usuario ? (Wd.fonte === "projeto" ? "Pset_OrcaPRO_Projeto" : "Pset_OrcaPRO") : null);
if (!Yd) return;
var Zd = Wd.ifc && Wd.ifc.prop ? Wd.ifc.prop : Wd.nome;
if (/^Qto_/.test(Yd)) {
var _d = Fd(Wd, Xd), $d = Dd[Wd.dado];
if (_d != null && $d) tb(sb(Qd, Yd, true), Zd, $d, _d, Wd.id);
return;
}
var ae = Qd.conj && Qd.conj.por[Yd], be = ae ? ae.props[Zd] : null;
var ce = Gd(Wd, Xd, Yd, Zd, be ? be.tipo : null); if (!ce) return;
if (Wd.lado === "tipo" && Sd) {
if (Sd.primeiro === Qd) tb(sb(Sd, Yd, false), Zd, ce.tipo, ce.valor, Wd.id);
if (be) tb(ae, Zd, ce.tipo, ce.valor, Wd.id);
} else tb(sb(Qd, Yd, false), Zd, ce.tipo, ce.valor, Wd.id);
});
});
ec();
Kd.forEach(function (Qd) {
var Rd = Jd[Qd], Sd = yb(Rd, "tipo:" + Qd, false);
var Td = Id(Rd);
var Ud = [za("tipo:" + Qd), Ha, f(Rd.nome), "$", "$", Sd.length ? j(Sd.map(k)) : "$", "$", f(Rd.tipoId), Td === "USERDEFINED" ? f(Rd.nome) : "$", i(Td)];
if (Rd.classe === "IFCDOORTYPE" || Rd.classe === "IFCWINDOWTYPE") Ud.push(i("NOTDEFINED"), "$", "$");
if (Rd.classe === "IFCFURNITURETYPE") Ud.splice(9, 0, i("NOTDEFINED"));
Rd.ent = xa(Rd.classe, Ud);
xa("IFCRELDEFINESBYTYPE", [za("rdtipo:" + Qd), Ha, "$", "$", j(Rd.els.map(k)), k(Rd.ent)]);
Ld.push({ chave: Qd, classe: Rd.classe, nome: Rd.nome, categoria: Rd.categoria, tipoId: Rd.tipoId, guid: p(ya + "|tipo:" + Qd), n: Rd.els.length, predefinido: Id(Rd),
propriedades: d(Rd.conj && Rd.conj.ordem).map(function (Vd) { return Vd + ":" + Rd.conj.por[Vd].ordem.join(","); }) });
});
ta.forEach(function (Qd) { yb(Qd, Qd.chave, true); });
Sb.forEach(function (Qd) {
var Rd = Rb[Qd]; xa("IFCRELDEFINESBYTYPE", [za("rdt:" + Qd), Ha, "$", "$", j(Rd.els.map(k)), k(Rd.t)]);
});
Ya.forEach(function (Qd) {
if (Qd.contidos.length) xa("IFCRELCONTAINEDINSPATIALSTRUCTURE", [za("cont:" + Qd.ent), Ha, "$", "$", j(Qd.contidos.map(k)), k(Qd.ent)]);
if (d(Qd.espacos).length) xa("IFCRELAGGREGATES", [za("espacos:" + (Qd.id != null ? Qd.id : Qd.nome + "@" + Qd.elevacao)), Ha, "$", "$", k(Qd.ent), j(Qd.espacos.map(k))]);
});
if (Tc.length) xa("IFCRELCONTAINEDINSPATIALSTRUCTURE", [za("cont:site"), Ha, "$", "$", j(Tc.map(k)), k(Va)]);
Object.keys(fb).forEach(function (Qd) {
var Rd = fb[Qd]; if (Rd.elementos.length) xa("IFCRELASSOCIATESMATERIAL", [za("mat:" + Qd), Ha, "$", "$", j(Rd.elementos.map(k)), k(Rd.m)]);
});
Object.keys(hc).forEach(function (Qd) {
var Rd = hc[Qd]; if (Rd.elementos.length) xa("IFCRELASSOCIATESMATERIAL", [za("camadas:" + Qd), Ha, "$", "$", j(Rd.elementos.map(k)), k(Rd.u)]);
});
Object.keys(mb).forEach(function (Qd) {
var Rd = mb[Qd]; if (Rd.elementos.length) xa("IFCRELASSOCIATESCLASSIFICATION", [za("cls:" + Qd), Ha, "$", "$", j(Rd.elementos.map(k)), k(Rd.r)]);
});
var Md = String(ga.arquivo || "modelo-orcapro.ifc");
var Nd = Aa.toISOString().slice(0, 19);
var Od = [
"ISO-10303-21;", "HEADER;",
"FILE_DESCRIPTION(('ViewDefinition [DesignTransferView]'),'2;1');",
"FILE_NAME(" + f(Md) + "," + f(Nd) + ",(" + f(ga.autor || "Usuário OrçaPRO") + "),(" + f(ga.empresa || "OrçaPRO") + ")," + f("OrçaPRO IfcSaida 1.0") + "," + f("OrçaPRO " + (ga.versaoApp || "")) + ",'');",
"FILE_SCHEMA(('" + (ha ? "IFC4X3_ADD2" : "IFC4") + "'));", "ENDSEC;", "DATA;"
];
var Pd = Od.concat(oa).concat(["ENDSEC;", "END-ISO-10303-21;", ""]).join("\n");
return { texto: Pd, resumo: { porEntidade: ra, elementos: sa, niveis: Ya.map(function (Qd) { return { nome: Qd.nome, elevacao: Qd.elevacao, n: Qd.contidos.length }; }), avisos: qa, linhas: pa,
eixos: kd, sistemas: xd, tipos: Ld, portas: zd, geo: ia } };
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
