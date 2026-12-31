/*RA:cec32514135ae934cb8046e7cd48937c:1abd85a0e7ddcb6427a35d324e6aff92*/
(function (a) {
"use strict";
var b = {
fina: { corte: 0.35, vista: 0.13, cota: 0.13, marca: 0.13 },
media: { corte: 0.50, vista: 0.18, cota: 0.18, marca: 0.18 },
grossa: { corte: 0.70, vista: 0.25, cota: 0.25, marca: 0.25 }
};
function c() { return (a.Prancha && a.Prancha.PENAS_PAPEL) || b; }
var d = { 9: 8, 13: 8, 18: 9, 25: 4, 35: 3, 50: 2, 70: 1 };
var e = [0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70, 80, 90, 100, 106, 120, 140, 158, 200, 211];
function f(da) {
var ea = Math.round(da * 100), fa = e[0];
e.forEach(function (ga) { if (Math.abs(ga - ea) < Math.abs(fa - ea)) fa = ga; });
return fa;
}
var g = {
IFCWALL: ["ARQ-PAREDE", "forte"], IFCWALLSTANDARDCASE: ["ARQ-PAREDE", "forte"], IFCCURTAINWALL: ["ARQ-PAREDE", "medio"],
IFCSLAB: ["ARQ-PISO", "forte"], IFCCOVERING: ["ARQ-FORRO", "medio"], "IFCCOVERING.REVEST": ["ARQ-REVESTIMENTO", "medio"], IFCROOF: ["ARQ-COBERTURA", "forte"],
IFCDOOR: ["ARQ-PORTA", "medio"], IFCWINDOW: ["ARQ-JANELA", "medio"],
IFCSTAIR: ["ARQ-ESCADA", "forte"], IFCSTAIRFLIGHT: ["ARQ-ESCADA", "forte"], IFCRAMP: ["ARQ-RAMPA", "forte"], IFCRAMPFLIGHT: ["ARQ-RAMPA", "forte"],
IFCRAILING: ["ARQ-GUARDA-CORPO", "medio"], IFCFURNISHINGELEMENT: ["ARQ-MOBILIARIO", "leve"], IFCFURNITURE: ["ARQ-MOBILIARIO", "leve"],
IFCSPACE: ["ARQ-AMBIENTE", "leve"],
IFCCOLUMN: ["EST-PILAR", "forte"], IFCBEAM: ["EST-VIGA", "forte"], IFCMEMBER: ["EST-PERFIL", "forte"], IFCPLATE: ["EST-CHAPA", "medio"],
IFCMECHANICALFASTENER: ["EST-PARAFUSO", "leve"], IFCDISCRETEACCESSORY: ["EST-ACESSORIO", "leve"],
IFCFOOTING: ["EST-FUNDACAO", "forte"], IFCPILE: ["EST-FUNDACAO", "forte"], IFCREINFORCINGBAR: ["EST-ARMADURA", "medio"],
IFCPIPESEGMENT: ["HID-TUBULACAO", "medio"], IFCFLOWSEGMENT: ["HID-TUBULACAO", "medio"], IFCPIPEFITTING: ["HID-TUBULACAO", "medio"],
IFCFLOWFITTING: ["HID-TUBULACAO", "medio"], IFCSANITARYTERMINAL: ["HID-APARELHO", "leve"], IFCFLOWTERMINAL: ["HID-APARELHO", "leve"],
IFCCABLECARRIERSEGMENT: ["ELE-ELETRODUTO", "medio"], IFCSITE: ["TER-TERRENO", "medio"], IFCGEOGRAPHICELEMENT: ["TER-TERRENO", "medio"],
IFCVALVE: ["HID-REGISTRO", "medio"], IFCFLOWCONTROLLER: ["HID-REGISTRO", "medio"], IFCWASTETERMINAL: ["HID-APARELHO", "leve"], IFCDISTRIBUTIONCHAMBERELEMENT: ["HID-CAIXA", "medio"],
IFCFLOWSTORAGEDEVICE: ["HID-RESERVATORIO", "medio"], IFCTANK: ["HID-RESERVATORIO", "medio"], IFCPUMP: ["HID-EQUIPAMENTO", "medio"], IFCFLOWMETER: ["HID-EQUIPAMENTO", "medio"], IFCFIRESUPPRESSIONTERMINAL: ["INC-APARELHO", "leve"],
IFCCABLECARRIERFITTING: ["ELE-ELETRODUTO", "medio"], IFCCABLESEGMENT: ["ELE-CABO", "leve"], IFCCABLEFITTING: ["ELE-CABO", "leve"], IFCJUNCTIONBOX: ["ELE-CAIXA", "leve"], IFCOUTLET: ["ELE-TOMADA", "leve"], IFCSWITCHINGDEVICE: ["ELE-INTERRUPTOR", "leve"],
IFCLIGHTFIXTURE: ["ELE-LUMINARIA", "leve"], IFCELECTRICDISTRIBUTIONBOARD: ["ELE-QUADRO", "medio"], IFCDISTRIBUTIONBOARD: ["ELE-QUADRO", "medio"], IFCELECTRICAPPLIANCE: ["ELE-EQUIPAMENTO", "leve"],
IFCDUCTSEGMENT: ["CLI-DUTO", "medio"], IFCDUCTFITTING: ["CLI-DUTO", "medio"], IFCSYSTEMFURNITURE: ["ARQ-MOBILIARIO", "leve"],
IFCBUILDINGELEMENTPROXY: ["ARQ-GENERICO", "medio"]
};
function h(da) { return g[String(da || "").toUpperCase()] || ["ARQ-GENERICO", "medio"]; }
var i = { demolido: ["DEMOLIDO", "DEMOLIDO"], temporario: ["TEMPORARIO", "TRACO-PONTO"] };
var j = [
["d2-eixo-g", "ANOT-EIXO"], ["d2-marca", "ANOT-MARCA-CORTE"], ["d2-nivel", "ANOT-NIVEL"], ["d2-titulo", "ANOT-TITULO"],
["d2-amb-legenda", "ANOT-LEGENDA"], ["d2-ambientes", "ARQ-AMBIENTE-IDENT"], ["d2-inst", "INST-REDE"], ["d2-cad", "CAD-VINCULO"], ["d2-norte", "ANOT-NORTE"], ["d2-chao", "TER-TERRENO"],
["d2-cota", "ANOT-COTA"], ["d2-acima", "ANOT-ACIMA"], ["d2-bloco-planta", "ARQ-BLOCOS"], ["d2-esquadrias", "ANOT-ESQUADRIA"],
["d2-det-camada", "ARQ-PAREDE-DIVISA"], ["d2-det-nucleo", "ARQ-PAREDE-DIVISA"], ["d2-det-piso", "ARQ-PISO-CORTE"], ["d2-det-lobo", "HID-TUBULACAO-CORTE"], ["d2-det-boca", "HID-TUBULACAO-CORTE"], ["d2-det-s", "HID-TUBULACAO-CORTE"], ["d2-det-quebra", "ANOT-QUEBRA"]
];
function k(da) { var ea = Math.round((+da || 0) * 1e6) / 1e6; if (Math.abs(ea) < 1e-9) ea = 0; return String(ea); }
function l(da) {
var ea = "", fa = String(da == null ? "" : da).replace(/[\r\n]+/g, " ");
for (var ga = 0; ga < fa.length; ga++) {
var ha = fa.charCodeAt(ga);
if (ha < 32) continue;
if (ha < 128) { ea += fa.charAt(ga); continue; }
var ia = ha.toString(16).toUpperCase(); while (ia.length < 4) ia = "0" + ia;
ea += "\\U+" + ia;
}
return ea;
}
function m(da) { return String(da || "0").toUpperCase().replace(/[<>\/\\":;?*|=,`]/g, "-").slice(0, 120) || "0"; }
function n(da) {
da = da || {};
var ea = {
unidade: da.unidade === "mm" ? "mm" : "m",
camadas: {}, ordem: [], entidades: [], blocos: [], estilosCota: {}, avisos: [],
specs: {},
especificar: function (fa, ga, ha, ia) { fa = m(fa); this.specs[fa] = [ga, ha, ia]; return fa; },
camada: function (fa, ga, ha, ia) {
fa = m(fa);
if (!this.camadas[fa] && this.specs[fa] && ga == null) { var ja = this.specs[fa]; ga = ja[0]; ha = ja[1]; ia = ja[2]; }
if (!this.camadas[fa]) {
var ka = f(ga || 0.18);
this.camadas[fa] = { nome: fa, lw: ka, cor: ia || d[ka] || 7, ltype: ha || "CONTINUOUS" };
this.ordem.push(fa);
}
return fa;
},
add: function (fa) { if (!this.camadas[fa.camada]) this.camada(fa.camada); this.entidades.push(fa); if (this._usadas) this._usadas[fa.camada] = 1; return fa; },
linha: function (fa, ga, ha, ia, ja) { if (Math.abs(ga - ia) < 1e-9 && Math.abs(ha - ja) < 1e-9) return null; return this.add({ t: "LINE", camada: fa, p: [ga, ha, ia, ja] }); },
poli: function (fa, ga, ha) { if (!ga || ga.length < 2) return null; return this.add({ t: "LWPOLYLINE", camada: fa, pts: ga, fechado: !!ha }); },
circulo: function (fa, ga, ha, ia) { return this.add({ t: "CIRCLE", camada: fa, x: ga, y: ha, r: ia }); },
arco: function (fa, ga, ha, ia, ja, ka) { if (!(ia > 0)) return null; return this.add({ t: "ARC", camada: fa, x: ga, y: ha, r: ia, a0: ja, a1: ka }); },
texto: function (fa, ga, ha, ia, ja, ka, la) { if (!String(ja || "").trim()) return null; return this.add({ t: "TEXT", camada: fa, x: ga, y: ha, h: ia, s: ja, ang: ka || 0, centro: !!la }); },
hachura: function (fa, ga, ha, ia, ja) { if (!ga || !ga.length) return null; var ka = { t: "HATCH", camada: fa, lacos: ga, espaco: ha }; if (ia) ka.solido = true; if (ja) { if (ja.padrao) ka.padrao = ja.padrao; if (ja.cor) ka.cor = ja.cor; if (ja.aci != null) ka.aci = ja.aci; } return this.add(ka); },
estiloCota: function (fa, ga) { this.estilosCota[fa] = ga; return fa; },
layouts: [], ltypes: {},
ltype: function (fa, ga) { if (!this.ltypes[fa]) this.ltypes[fa] = ga; return fa; },
layout: function (fa, ga, ha, ia) { var ja = { nome: fa, w: ga, h: ha, ents: [], opts: ia || {} }; if (!ja.opts.camadaVp && !this.camadas["ARQ-VIEWPORT"]) { this.camada("ARQ-VIEWPORT", 0.13, null, 7); this.camadas["ARQ-VIEWPORT"].noplot = true; this.camadas["ARQ-VIEWPORT"].lw = 0; } this.layouts.push(ja); return ja; },
paper: function (fa, ga) { var ha = this.entidades.length; ga(); this.entidades.splice(ha).forEach(function (ia) { fa.ents.push(ia); }); return fa; },
viewport: function (fa, ga, ha, ia, ja, ka, la, ma, na) { var oa = { t: "VIEWPORT", camada: (na && na.camada) || (fa.opts && fa.opts.camadaVp) || "ARQ-VIEWPORT", cx: ga, cy: ha, w: ia, h: ja, mx: ka, my: la, altura: ma, travada: !na || na.travada !== false }; if (na) { ["flags90", "st68", "circ", "alvo"].forEach(function (pa) { if (na[pa] != null) oa[pa] = na[pa]; }); } if (!this.camadas[oa.camada]) { this.camada(oa.camada, 0.13, null, 7); this.camadas[oa.camada].noplot = true; this.camadas[oa.camada].lw = 0; } fa.ents.push(oa); return oa; },
cota: function (fa, ga, ha, ia, ja, ka, la, ma, na) {
var oa = "*D" + (this.blocos.length + 1);
this.blocos.push({ nome: oa, ents: na || [] });
return this.add({ t: "DIMENSION", camada: fa, estilo: ga, bloco: oa, p1: ha, p2: ia, pl: ja, ang: ka || 0, valor: la, texto: ma });
}
};
ea.camada("0", 0.25, "CONTINUOUS", 7);
return ea;
}
var o = {
cruzada: { nome: "RA-CRUZADA", fam: [{ a: 45, dxl: 0, dyl: 0.75 }, { a: 135, dxl: 0, dyl: 0.75 }] },
tijolo: { nome: "RA-TIJOLO", fam: [{ a: 0, dxl: 0, dyl: 0.4 }, { a: 90, dxl: 0.4, dyl: 0.67, dash: [0.4, -0.4] }] },
concreto: { nome: "RA-CONCRETO", fam: [{ a: 0, dxl: 0.45, dyl: 0.45, dash: [0, -0.9] }, { a: 63, dxl: 0.9, dyl: 1.7, dash: [0, -1.8] }] },
areia: { nome: "RA-AREIA", fam: [{ a: 0, dxl: 0.47, dyl: 0.47, dash: [0, -0.94] }] },
gesso: { nome: "RA-GESSO", fam: [{ a: 0, dxl: 0.19, dyl: 0.19, dash: [0, -0.38] }] },
brita: { nome: "RA-BRITA", fam: [{ a: 0, dxl: 0.8, dyl: 0.8, dash: [0.5, -1.1] }, { a: 60, dxl: 0.8, dyl: 0.8, dash: [0.5, -1.1] }, { a: 120, dxl: 0.8, dyl: 0.8, dash: [0.5, -1.1] }] },
terra: { nome: "RA-TERRA", fam: [{ a: 45, dxl: 0, dyl: 1.2, dash: [1, -0.8] }, { a: 45, dxl: 0, dyl: 1.45, dash: [1, -0.8] }, { a: 0, dxl: 0.6, dyl: 1.3, dash: [0, -1.2] }] },
madeira: { nome: "RA-MADEIRA", fam: [{ a: 0, dxl: 0.9, dyl: 0.32, dash: [1.7, -0.2] }] },
isolamento: { nome: "RA-ISOLAMENTO", fam: [{ a: 65, dxl: 0, dyl: 1.1 }, { a: 115, dxl: 0, dyl: 1.1 }] },
telha: { nome: "RA-TELHA", fam: [{ a: 45, dxl: 0, dyl: 0.95 }] },
"wf-osb": { nome: "RA-WF-OSB", fam: [{ a: 45, dxl: 0, dyl: 0.5, dash: [1.4, -0.5] }, { a: 135, dxl: 0, dyl: 0.5, dash: [1.4, -0.5] }] },
"wf-gesso": { nome: "RA-WF-GESSO", fam: [{ a: 0, dxl: 0.35, dyl: 0.35, dash: [0, -0.7] }] },
"wf-cimenticia": { nome: "RA-WF-CIMENT", fam: [{ a: 45, dxl: 0, dyl: 0.35 }] },
"wf-la": { nome: "RA-WF-LA", fam: [{ a: 0, dxl: 0, dyl: 0.8, dash: [1.2, -0.6] }, { a: 90, dxl: 0.6, dyl: 1.2, dash: [0.6, -1.8] }] },
"wf-ripa": { nome: "RA-WF-RIPA", fam: [{ a: 90, dxl: 0, dyl: 0.8 }] }
};
var p = { solido: "solido", cinza: "cinza", aco: "aco", alvenaria: "hachura", bloco: "cruzada", concreto: "concreto", areia: "areia", gesso: "gesso", brita: "brita", terra: "terra", madeira: "madeira", isolamento: "isolamento", telha: "telha" };
var q = { oculta: "TRACEJADO", projecao: "PROJECAO", centro: "TRACO-PONTO", eixo: "TRACO-PONTO", corte: "TRACO-PONTO", limite: "TRACO-PONTO", demolido: "DEMOLIDO" };
var r = { osb: ["WF-OSB", "wf-osb"], gesso: ["WF-GESSO", "wf-gesso"], cimenticia: ["WF-CIMENTICIA", "wf-cimenticia"], la: ["WF-LA", "wf-la"], ripa: ["WF-RIPA", "wf-ripa"], imper: ["WF-IMPERMEABILIZACAO", null], solido: ["WF-CAMADA", null] };
var s = { membrana: "WF-MEMBRANA", vapor: "WF-BARREIRA-VAPOR" };
function t(da) { return /^guia/.test(da) ? "WF-GUIA" : (/^(verga|peitoril|espacador)/.test(da) ? "WF-VERGA" : "WF-MONTANTE"); }
function u(da) {
var ea = !!(da.layouts && da.layouts.length);
var fa = false;
var ga = [], ha = 0x20;
function ia() { return (ha++).toString(16).toUpperCase(); }
function ja(Wa, Xa) { ga.push(String(Wa)); ga.push(String(Xa)); }
var ka = "1F", la = "1E";
var ma = v(da);
var na = {}, oa = {};
["VPORT", "LTYPE", "LAYER", "STYLE", "VIEW", "UCS", "APPID", "DIMSTYLE", "BLOCK_RECORD"].forEach(function (Wa) { na[Wa] = ia(); });
oa["*Model_Space"] = ka; oa["*Paper_Space"] = la;
da.blocos.forEach(function (Wa) { oa[Wa.nome] = ia(); });
var pa = ia(), qa = ia(), ra = ia(), sa = ia();
var ta = []; da.entidades.forEach(function () { ta.push(ia()); });
var ua = da.blocos.map(function (Wa) { return { b: ia(), e: ia(), ents: Wa.ents.map(function () { return ia(); }) }; });
var va = { BYBLOCK: ia(), BYLAYER: ia(), CONTINUOUS: ia(), TRACEJADO: ia(), "TRACO-PONTO": ia(), PROJECAO: ia(), DEMOLIDO: ia() };
var wa = { STANDARD: ia(), "RA-ARIAL": ia() };
if (ea) wa["RA-VERDANA"] = ia();
var xa = [], ya = null, za = null, Aa = {};
if (ea) {
ya = ia(); za = ia();
var Ba = {};
da.layouts.forEach(function (Wa, Xa) {
var Ya = l(Wa.nome).replace(/[<>\/\\":;?*|=,`]/g, "-").slice(0, 120) || ("Layout" + (Xa + 1)), Za = Ya, _a = 1;
while (Ba[Za.toUpperCase()]) { _a++; Za = Ya + "-" + _a; }
Ba[Za.toUpperCase()] = 1; Wa.nomeDxf = Za;
xa.push({ lay: ia(), br: Xa === 0 ? la : ia(), b: ia(), e: ia(), vp: ia() });
Wa.brNome = Xa === 0 ? "*Paper_Space" : "*Paper_Space" + (Xa - 1);
});
Object.keys(da.ltypes || {}).forEach(function (Wa) { Aa[Wa] = ia(); });
}
var Ca = { STANDARD: ia() }; Object.keys(da.estilosCota).forEach(function (Wa) { Ca[Wa] = ia(); });
var Da = {}; da.ordem.forEach(function (Wa) { Da[Wa] = ia(); });
var Ea = ia(), Fa = ia();
ja(0, "SECTION"); ja(2, "HEADER");
ja(9, "$ACADVER"); ja(1, ea ? "AC1024" : "AC1015");
if (ea) { ja(9, "$ACADMAINTVER"); ja(70, 6); }
ja(9, "$DWGCODEPAGE"); ja(3, "ANSI_1252");
ja(9, "$INSBASE"); ja(10, 0); ja(20, 0); ja(30, 0);
ja(9, "$EXTMIN"); ja(10, k(ma.x0)); ja(20, k(ma.y0)); ja(30, 0);
ja(9, "$EXTMAX"); ja(10, k(ma.x1)); ja(20, k(ma.y1)); ja(30, 0);
ja(9, "$LIMMIN"); ja(10, k(ma.x0)); ja(20, k(ma.y0));
ja(9, "$LIMMAX"); ja(10, k(ma.x1)); ja(20, k(ma.y1));
ja(9, "$LTSCALE"); ja(40, ea ? 1 : (da.unidade === "m" ? k((da.escala || 50) / 1000) : 1));
ja(9, "$PSLTSCALE"); ja(70, ea ? 0 : 1);
ja(9, "$LUNITS"); ja(70, 2);
ja(9, "$LUPREC"); ja(70, da.unidade === "m" ? 3 : 1);
ja(9, "$INSUNITS"); ja(70, da.unidade === "m" ? 6 : 4);
ja(9, "$MEASUREMENT"); ja(70, 1);
ja(9, "$LWDISPLAY"); ja(290, ea ? 0 : 1);
ja(9, "$DIMSTYLE"); ja(2, Object.keys(da.estilosCota)[0] || "Standard");
if (ea) { ja(9, "$PSTYLEMODE"); ja(290, 1);
ja(9, "$FILLMODE"); ja(70, 1);
ja(9, "$TILEMODE"); ja(70, 1); ja(9, "$MAXACTVP"); ja(70, 64); ja(9, "$PSVPSCALE"); ja(40, 0); }
ja(9, "$HANDSEED"); ja(5, "FFFFF");
ja(0, "ENDSEC");
ja(0, "SECTION"); ja(2, "CLASSES");
[["ACDBDICTIONARYWDFLT", "AcDbDictionaryWithDefault"], ["ACDBPLACEHOLDER", "AcDbPlaceHolder"]].concat(ea ? [["LAYOUT", "AcDbLayout"]] : []).forEach(function (Wa) {
ja(0, "CLASS"); ja(1, Wa[0]); ja(2, Wa[1]); ja(3, "ObjectDBX Classes"); ja(90, 0); if (ea) ja(91, 0); ja(280, 0); ja(281, 0);
});
ja(0, "ENDSEC");
ja(0, "SECTION"); ja(2, "TABLES");
function Ga(Wa, Xa, Ya, Za) {
ja(0, "TABLE"); ja(2, Wa); ja(5, na[Wa]); ja(330, 0); ja(100, "AcDbSymbolTable"); ja(70, Xa);
if (Za) Za();
Ya(); ja(0, "ENDTAB");
}
function Ha(Wa, Xa, Ya, Za) {
ja(0, Wa); ja(Wa === "DIMSTYLE" ? 105 : 5, Xa); ja(330, Za); ja(100, "AcDbSymbolTableRecord"); ja(100, Ya);
}
Ga("VPORT", 1, function () {
Ha("VPORT", Ea, "AcDbViewportTableRecord", na.VPORT);
ja(2, "*Active"); ja(70, 0); ja(10, 0); ja(20, 0); ja(11, 1); ja(21, 1);
ja(12, k((ma.x0 + ma.x1) / 2)); ja(22, k((ma.y0 + ma.y1) / 2)); ja(13, 0); ja(23, 0); ja(14, 1); ja(24, 1); ja(15, 0); ja(25, 0);
ja(16, 0); ja(26, 0); ja(36, 1); ja(17, 0); ja(27, 0); ja(37, 0);
ja(40, k(Math.max(ma.y1 - ma.y0, 1) * 1.1)); ja(41, k(Math.max((ma.x1 - ma.x0) / Math.max(ma.y1 - ma.y0, 1e-6), 0.5)));
ja(42, 50); ja(43, 0); ja(44, 0); ja(50, 0); ja(51, 0); ja(71, 0); ja(72, 100); ja(73, 1); ja(74, 3); ja(75, 0); ja(76, 0); ja(77, 0); ja(78, 0);
ja(281, 0); ja(65, 1); ja(110, 0); ja(120, 0); ja(130, 0); ja(111, 1); ja(121, 0); ja(131, 0); ja(112, 0); ja(122, 1); ja(132, 0); ja(79, 0); ja(146, 0);
});
var Ia = [["ByBlock", va.BYBLOCK, []], ["ByLayer", va.BYLAYER, []], ["Continuous", va.CONTINUOUS, []],
["TRACEJADO", va.TRACEJADO, [4, -1.5]], ["TRACO-PONTO", va["TRACO-PONTO"], [8, -1.5, 1, -1.5]],
["PROJECAO", va.PROJECAO, [2.38125, -1.5875]],
["DEMOLIDO", va.DEMOLIDO, [3.2, -1.6]]];
if (ea) Object.keys(da.ltypes || {}).forEach(function (Wa) { Ia.push([Wa, Aa[Wa], da.ltypes[Wa], "Tracejado RA (mm de papel)"]); });
Ga("LTYPE", Ia.length, function () {
Ia.forEach(function (Wa) {
Ha("LTYPE", Wa[1], "AcDbLinetypeTableRecord", na.LTYPE);
ja(2, Wa[0]); ja(70, 0);
ja(3, Wa[3] ? Wa[3] : Wa[2].length ? (Wa[0] === "TRACEJADO" ? "Tracejado RA __ __ __" : Wa[0] === "PROJECAO" ? "Projecao RA (acima do corte) ______ ______" : Wa[0] === "DEMOLIDO" ? "Demolido RA _ _ _ _" : "Traco-ponto RA ____ . ____") : (Wa[0] === "Continuous" ? "Solid line" : ""));
ja(72, 65); ja(73, Wa[2].length);
var Xa = 0; Wa[2].forEach(function (Ya) { Xa += Math.abs(Ya); }); ja(40, k(Xa));
Wa[2].forEach(function (Ya) { ja(49, k(Ya)); ja(74, 0); });
});
});
Ga("LAYER", da.ordem.length, function () {
da.ordem.forEach(function (Wa) {
var Xa = da.camadas[Wa];
Ha("LAYER", Da[Wa], "AcDbLayerTableRecord", na.LAYER);
ja(2, l(Wa)); ja(70, 0); ja(62, Xa.cor); ja(6, Xa.ltype === "CONTINUOUS" ? "Continuous" : Xa.ltype); if (Wa === "DEFPOINTS" || Xa.noplot) ja(290, 0); ja(370, Xa.lw); ja(390, sa);
});
});
var Ja = [["Standard", wa.STANDARD, "txt"], ["RA-ARIAL", wa["RA-ARIAL"], "arial.ttf"]];
if (ea) Ja.push(["RA-VERDANA", wa["RA-VERDANA"], "verdana.ttf"]);
Ga("STYLE", Ja.length, function () {
Ja.forEach(function (Wa) {
Ha("STYLE", Wa[1], "AcDbTextStyleTableRecord", na.STYLE);
ja(2, Wa[0]); ja(70, 0); ja(40, 0); ja(41, 1); ja(50, 0); ja(71, 0); ja(42, 2.5); ja(3, Wa[2]); ja(4, "");
});
});
Ga("VIEW", 0, function () {});
Ga("UCS", 0, function () {});
Ga("APPID", 1, function () { Ha("APPID", Fa, "AcDbRegAppTableRecord", na.APPID); ja(2, "ACAD"); ja(70, 0); });
var Ka = [["Standard", Ca.STANDARD, { escala: 1, fator: 1 }]].concat(Object.keys(da.estilosCota).map(function (Wa) { return [Wa, Ca[Wa], da.estilosCota[Wa]]; }));
Ga("DIMSTYLE", Ka.length, function () {
Ka.forEach(function (Wa) {
var Xa = Wa[2] || {};
Ha("DIMSTYLE", Wa[1], "AcDbDimStyleTableRecord", na.DIMSTYLE);
ja(2, l(Wa[0])); ja(70, 0);
ja(40, k(Xa.escala || 1));
ja(41, 2.5);
ja(42, 1.5);
ja(44, 2);
ja(140, k(Xa.texto || 2.5));
ja(141, 0);
ja(142, k(Xa.traco != null ? Xa.traco : 1.6));
ja(143, 25.4);
ja(144, k(Xa.fator || 1));
ja(147, 0.8);
ja(77, 1);
ja(78, 8);
ja(271, Xa.casas != null ? Xa.casas : 2);
ja(277, 2);
ja(278, 44);
ja(340, wa["RA-ARIAL"]);
});
}, function () { ja(100, "AcDbDimStyleTable"); ja(71, 0); });
var La = [["*Model_Space", ka, ea ? za : null], ["*Paper_Space", la, ea ? xa[0].lay : null]];
if (ea) da.layouts.forEach(function (Wa, Xa) { if (Xa > 0) La.push([Wa.brNome, xa[Xa].br, xa[Xa].lay]); });
La = La.concat(da.blocos.map(function (Wa) { return [Wa.nome, oa[Wa.nome]]; }));
Ga("BLOCK_RECORD", La.length, function () {
La.forEach(function (Wa) { Ha("BLOCK_RECORD", Wa[1], "AcDbBlockTableRecord", na.BLOCK_RECORD); ja(2, Wa[0]); if (Wa[2]) { ja(340, Wa[2]); ja(70, 0); ja(280, 1); ja(281, 0); } });
});
ja(0, "ENDSEC");
ja(0, "SECTION"); ja(2, "BLOCKS");
function Ma(Wa, Xa, Ya, Za, _a, $a, ab) {
ja(0, "BLOCK"); ja(5, Xa); ja(330, Za); ja(100, "AcDbEntity"); ja(8, "0"); ja(100, "AcDbBlockBegin");
ja(2, Wa); ja(70, ab ? 1 : 0); ja(10, 0); ja(20, 0); ja(30, 0); ja(3, Wa); ja(1, "");
(_a || []).forEach(function (bb, cb) { Va(bb, $a[cb], Za); });
ja(0, "ENDBLK"); ja(5, Ya); ja(330, Za); ja(100, "AcDbEntity"); ja(8, "0"); ja(100, "AcDbBlockEnd");
}
Ma("*Model_Space", ia(), ia(), ka, [], [], false);
var Na = null;
if (!ea) Ma("*Paper_Space", ia(), ia(), la, [], [], false);
else da.layouts.forEach(function (Wa, Xa) {
var Ya = xa[Xa], Za = { t: "VIEWPORT", camada: "0", principal: true, cx: Wa.w / 2, cy: Wa.h / 2, w: Wa.w, h: Wa.h, mx: Wa.w / 2, my: Wa.h / 2, altura: Wa.h }, _a = [Za].concat(Wa.ents.filter(function (ab) { return ab.t === "VIEWPORT"; }), Wa.ents.filter(function (ab) { return ab.t !== "VIEWPORT"; }));
var $a = _a.map(function (ab, bb) { return bb === 0 ? Ya.vp : ia(); }); fa = true;
if (Xa === 0) { Na = { ents: _a, hs: $a, owner: Ya.br }; Ma(Wa.brNome, Ya.b, Ya.e, Ya.br, [], [], false); }
else Ma(Wa.brNome, Ya.b, Ya.e, Ya.br, _a, $a, false);
fa = false;
});
da.blocos.forEach(function (Wa, Xa) { var Ya = ua[Xa]; Ma(Wa.nome, Ya.b, Ya.e, oa[Wa.nome], Wa.ents, Ya.ents, !Wa.nomeado); });
ja(0, "ENDSEC");
ja(0, "SECTION"); ja(2, "ENTITIES");
da.entidades.forEach(function (Wa, Xa) { Va(Wa, ta[Xa], ka); });
if (Na) { fa = true; Na.ents.forEach(function (Wa, Xa) { Va(Wa, Na.hs[Xa], Na.owner); }); fa = false; }
ja(0, "ENDSEC");
ja(0, "SECTION"); ja(2, "OBJECTS");
ja(0, "DICTIONARY"); ja(5, pa); ja(330, 0); ja(100, "AcDbDictionary"); ja(281, 1);
ja(3, "ACAD_GROUP"); ja(350, qa); if (ea) { ja(3, "ACAD_LAYOUT"); ja(350, ya); } ja(3, "ACAD_PLOTSTYLENAME"); ja(350, ra);
ja(0, "DICTIONARY"); ja(5, qa); ja(330, pa); ja(100, "AcDbDictionary"); ja(281, 1);
ja(0, "ACDBDICTIONARYWDFLT"); ja(5, ra); ja(330, pa); ja(100, "AcDbDictionary"); ja(281, 1); ja(3, "Normal"); ja(350, sa);
ja(100, "AcDbDictionaryWithDefault"); ja(340, sa);
ja(0, "ACDBPLACEHOLDER"); ja(5, sa); ja(330, ra);
if (ea) {
ja(0, "DICTIONARY"); ja(5, ya); ja(330, pa); ja(100, "AcDbDictionary"); ja(281, 1);
ja(3, "Model"); ja(350, za);
da.layouts.forEach(function (Wa, Xa) { ja(3, Wa.nomeDxf); ja(350, xa[Xa].lay); });
var Oa = function (Wa, Xa, Ya, Za, _a, $a, ab, bb, cb, db) {
ja(0, "LAYOUT"); ja(5, Wa); ja(330, ya); ja(100, "AcDbPlotSettings");
ja(1, ""); ja(2, bb ? "None" : "DWG To PDF.pc3"); ja(4, $a || ""); ja(6, "");
ja(40, 0); ja(41, 0); ja(42, 0); ja(43, 0); ja(44, k(Za)); ja(45, k(_a)); ja(46, 0); ja(47, 0); ja(48, 0); ja(49, 0);
ja(140, 0); ja(141, 0); ja(142, 1); ja(143, 1);
ja(70, bb ? 1024 : 176);
ja(72, 1); ja(73, 0); ja(74, bb ? 0 : 5); ja(7, ab || ""); ja(75, 16); ja(76, 0); ja(77, 2); ja(78, 300); ja(147, 1); ja(148, 0); ja(149, 0);
ja(100, "AcDbLayout"); ja(1, Xa); ja(70, 1); ja(71, Ya);
ja(10, 0); ja(20, 0); ja(11, k(Za)); ja(21, k(_a)); ja(12, 0); ja(22, 0); ja(32, 0);
ja(14, "1e+20"); ja(24, "1e+20"); ja(34, "1e+20"); ja(15, "-1e+20"); ja(25, "-1e+20"); ja(35, "-1e+20");
ja(146, 0); ja(13, 0); ja(23, 0); ja(33, 0); ja(16, 1); ja(26, 0); ja(36, 0); ja(17, 0); ja(27, 1); ja(37, 0); ja(76, 1);
ja(330, cb); if (db) ja(331, db);
};
Oa(za, "Model", 0, 420, 297, "", "", true, ka, null);
da.layouts.forEach(function (Wa, Xa) { var Ya = Wa.opts || {}; Oa(xa[Xa].lay, Wa.nomeDxf, Xa + 1, Wa.w, Wa.h, Ya.papel, Ya.ctb, false, xa[Xa].br, xa[Xa].vp); });
}
ja(0, "ENDSEC");
ja(0, "EOF");
var Pa = ga.indexOf("$HANDSEED"); if (Pa >= 0) ga[Pa + 2] = ia();
return ga.join("\r\n") + "\r\n";
var Qa = null, Ra = null, Sa = null;
function Ta(Wa, Xa, Ya) {
if (Wa === Xa && Xa === Ya) return Wa < 40 ? 7 : (Wa > 215 ? 7 : 8);
var Za = Math.max(Wa, Xa, Ya), _a = [[255, 0, 0, 1], [255, 255, 0, 2], [0, 255, 0, 3], [0, 255, 255, 4], [0, 0, 255, 5], [255, 0, 255, 6]], $a = 7, ab = 1e9;
_a.forEach(function (bb) { var cb = Math.pow(Wa / Za * 255 - bb[0], 2) + Math.pow(Xa / Za * 255 - bb[1], 2) + Math.pow(Ya / Za * 255 - bb[2], 2); if (cb < ab) { ab = cb; $a = bb[3]; } });
return $a;
}
function Ua(Wa, Xa, Ya, Za, _a) {
ja(0, Wa); ja(5, Xa); ja(330, Ya); ja(100, "AcDbEntity"); if (fa) ja(67, 1); ja(8, l(Za));
if (Sa) {
if (Sa.aci != null) ja(62, Sa.aci);
else { ja(62, Sa.res != null ? Sa.res : Ta(Sa.r, Sa.g, Sa.b)); ja(420, (Sa.r << 16) + (Sa.g << 8) + Sa.b); }
}
if (Qa) ja(6, Qa);
if (Ra) ja(48, k(Ra));
ja(100, _a);
}
function Va(Wa, Xa, Ya) {
Qa = Wa.lt || null; Ra = Wa.lts || null;
Sa = null;
if (Wa.aci != null) Sa = { aci: Wa.aci };
else { var Za = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(String(Wa.cor || "")); if (Za) Sa = { r: parseInt(Za[1], 16), g: parseInt(Za[2], 16), b: parseInt(Za[3], 16), res: Wa.reserva }; }
if (Wa.t === "LINE") {
Ua("LINE", Xa, Ya, Wa.camada, "AcDbLine");
ja(10, k(Wa.p[0])); ja(20, k(Wa.p[1])); ja(30, 0); ja(11, k(Wa.p[2])); ja(21, k(Wa.p[3])); ja(31, 0);
} else if (Wa.t === "INSERT") {
Ua("INSERT", Xa, Ya, Wa.camada, "AcDbBlockReference");
ja(2, Wa.bloco); ja(10, k(Wa.x)); ja(20, k(Wa.y)); ja(30, 0); ja(41, k(Wa.s)); ja(42, k(Wa.s)); ja(43, k(Wa.s));
} else if (Wa.t === "SOLID") {
Ua("SOLID", Xa, Ya, Wa.camada, "AcDbTrace");
Wa.q.forEach(function (ib, jb) { ja(10 + jb, k(ib[0])); ja(20 + jb, k(ib[1])); ja(30 + jb, 0); });
} else if (Wa.t === "LWPOLYLINE") {
Ua("LWPOLYLINE", Xa, Ya, Wa.camada, "AcDbPolyline");
ja(90, Wa.pts.length); ja(70, Wa.fechado ? 1 : 0); ja(43, 0);
Wa.pts.forEach(function (ib) { ja(10, k(ib[0])); ja(20, k(ib[1])); });
} else if (Wa.t === "CIRCLE") {
Ua("CIRCLE", Xa, Ya, Wa.camada, "AcDbCircle");
ja(10, k(Wa.x)); ja(20, k(Wa.y)); ja(30, 0); ja(40, k(Wa.r));
} else if (Wa.t === "ARC") {
Ua("ARC", Xa, Ya, Wa.camada, "AcDbCircle");
ja(10, k(Wa.x)); ja(20, k(Wa.y)); ja(30, 0); ja(40, k(Wa.r));
ja(100, "AcDbArc"); ja(50, k(Wa.a0)); ja(51, k(Wa.a1));
} else if (Wa.t === "TEXT") {
Ua("TEXT", Xa, Ya, Wa.camada, "AcDbText");
ja(10, k(Wa.x)); ja(20, k(Wa.y)); ja(30, 0); ja(40, k(Wa.h)); ja(1, l(Wa.s));
if (Wa.ang) ja(50, k(Wa.ang));
ja(7, Wa.est || "RA-ARIAL");
if (Wa.centro || Wa.direita) { ja(72, Wa.direita ? 2 : 1); ja(11, k(Wa.x)); ja(21, k(Wa.y)); ja(31, 0); }
ja(100, "AcDbText");
} else if (Wa.t === "VIEWPORT") {
var _a = Wa.principal ? 1 : (Wa.id || 2);
Ua("VIEWPORT", Xa, Ya, Wa.camada, "AcDbViewport");
ja(10, k(Wa.cx)); ja(20, k(Wa.cy)); ja(30, 0); ja(40, k(Wa.w)); ja(41, k(Wa.h));
ja(68, Wa.st68 != null ? Wa.st68 : (Wa.principal ? 1 : _a)); ja(69, _a);
var $a = Wa.alvo ? Wa.alvo[0] : 0, ab = Wa.alvo ? Wa.alvo[1] : 0;
ja(12, k(Wa.mx - $a)); ja(22, k(Wa.my - ab)); ja(13, 0); ja(23, 0); ja(14, 10); ja(24, 10); ja(15, 10); ja(25, 10);
ja(16, 0); ja(26, 0); ja(36, 1); ja(17, k($a)); ja(27, k(ab)); ja(37, 0);
ja(42, 50); ja(43, 0); ja(44, 0); ja(45, k(Wa.altura)); ja(50, 0); ja(51, 0); ja(72, Wa.circ || 100);
ja(90, Wa.flags90 != null ? Wa.flags90 : (Wa.principal ? 557088 : (Wa.travada ? 49184 : 32800)));
ja(1, ""); ja(281, 0); ja(71, 0); ja(74, 0);
ja(110, 0); ja(120, 0); ja(130, 0); ja(111, 1); ja(121, 0); ja(131, 0); ja(112, 0); ja(122, 1); ja(132, 0); ja(79, 0); ja(146, 0); ja(282, 0);
} else if (Wa.t === "HATCH") {
Ua("HATCH", Xa, Ya, Wa.camada, "AcDbHatch");
ja(10, 0); ja(20, 0); ja(30, 0); ja(210, 0); ja(220, 0); ja(230, 1);
var bb = !Wa.solido && Wa.padrao && o[Wa.padrao] ? o[Wa.padrao] : null;
ja(2, Wa.solido ? "SOLID" : (bb ? bb.nome : "ANSI31")); ja(70, Wa.solido ? 1 : 0); ja(71, 0); ja(91, Wa.lacos.length);
Wa.lacos.forEach(function (ib) {
ja(92, 2); ja(72, 0); ja(73, 1); ja(93, ib.length);
ib.forEach(function (jb) { ja(10, k(jb[0])); ja(20, k(jb[1])); });
ja(97, 0);
});
if (Wa.solido) { ja(75, 0); ja(76, 1); ja(98, 0); return; }
if (bb) {
var cb = (+Wa.espaco || 3.175) / 3.175, db = 3.175 * cb;
ja(75, 0); ja(76, 1); ja(52, 0); ja(41, 1); ja(77, 0); ja(78, bb.fam.length);
bb.fam.forEach(function (ib) {
var jb = ib.a * Math.PI / 180, kb = Math.cos(jb), lb = Math.sin(jb), mb = ib.dxl * db, nb = ib.dyl * db;
ja(53, ib.a); ja(43, 0); ja(44, 0); ja(45, k(kb * mb - lb * nb)); ja(46, k(lb * mb + kb * nb));
ja(79, (ib.dash || []).length); (ib.dash || []).forEach(function (ob) { ja(49, k(ob * db)); });
});
ja(98, 0);
return;
}
var eb = (+Wa.espaco || 3.175) / 3.175, fb = 2.2450640303 * eb;
ja(75, 0); ja(76, 1); ja(52, 0); ja(41, k(eb)); ja(77, 0); ja(78, 1);
ja(53, 45); ja(43, 0); ja(44, 0); ja(45, k(-fb)); ja(46, k(fb)); ja(79, 0);
ja(98, 0);
} else if (Wa.t === "DIMENSION") {
Ua("DIMENSION", Xa, Ya, Wa.camada, "AcDbDimension");
ja(2, Wa.bloco); ja(10, k(Wa.pl[0])); ja(20, k(Wa.pl[1])); ja(30, 0);
var gb = (Wa.p1[0] + Wa.p2[0]) / 2, hb = (Wa.p1[1] + Wa.p2[1]) / 2;
ja(11, k(gb)); ja(21, k(hb)); ja(31, 0);
ja(70, 32); ja(71, 5);
if (Wa.texto) ja(1, l(Wa.texto));
if (Wa.valor != null) ja(42, k(Wa.valor));
ja(3, l(Wa.estilo || "Standard"));
ja(100, "AcDbAlignedDimension");
ja(13, k(Wa.p1[0])); ja(23, k(Wa.p1[1])); ja(33, 0);
ja(14, k(Wa.p2[0])); ja(24, k(Wa.p2[1])); ja(34, 0);
ja(50, k(Wa.ang || 0));
ja(100, "AcDbRotatedDimension");
}
}
}
function v(da) {
var ea = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function fa(ga, ha) { if (!isFinite(ga) || !isFinite(ha)) return; if (ga < ea.x0) ea.x0 = ga; if (ga > ea.x1) ea.x1 = ga; if (ha < ea.y0) ea.y0 = ha; if (ha > ea.y1) ea.y1 = ha; }
da.entidades.forEach(function (ga) {
if (ga.t === "LINE") { fa(ga.p[0], ga.p[1]); fa(ga.p[2], ga.p[3]); }
else if (ga.t === "LWPOLYLINE") ga.pts.forEach(function (ha) { fa(ha[0], ha[1]); });
else if (ga.t === "CIRCLE" || ga.t === "ARC") { fa(ga.x - ga.r, ga.y - ga.r); fa(ga.x + ga.r, ga.y + ga.r); }
else if (ga.t === "TEXT") fa(ga.x, ga.y);
else if (ga.t === "DIMENSION") { fa(ga.p1[0], ga.p1[1]); fa(ga.p2[0], ga.p2[1]); fa(ga.pl[0], ga.pl[1]); }
else if (ga.t === "HATCH") ga.lacos.forEach(function (ha) { ha.forEach(function (ia) { fa(ia[0], ia[1]); }); });
else if (ga.t === "SOLID") ga.q.forEach(function (ha) { fa(ha[0], ha[1]); });
else if (ga.t === "INSERT") fa(ga.x, ga.y);
});
if (ea.x0 === Infinity) ea = { x0: 0, y0: 0, x1: 1, y1: 1 };
return ea;
}
function w(da, ea, fa, ga, ha) {
if (!ha) return [da, ea, fa, ga];
var ia = 0, ja = 1, ka = fa - da, la = ga - ea;
var ma = [[-ka, da - ha.x0], [ka, ha.x1 - da], [-la, ea - ha.y0], [la, ha.y1 - ea]];
for (var na = 0; na < 4; na++) {
var oa = ma[na][0], pa = ma[na][1];
if (Math.abs(oa) < 1e-12) { if (pa < 0) return null; continue; }
var qa = pa / oa;
if (oa < 0) { if (qa > ja) return null; if (qa > ia) ia = qa; } else { if (qa < ia) return null; if (qa < ja) ja = qa; }
}
return [da + ia * ka, ea + ia * la, da + ja * ka, ea + ja * la];
}
function x(da, ea) {
if (!ea) return da;
[[0, ea.x0, 1], [0, ea.x1, -1], [1, ea.y0, 1], [1, ea.y1, -1]].forEach(function (fa) {
var ga = fa[0], ha = fa[1], ia = fa[2], ja = [];
da.forEach(function (ka, la) {
var ma = da[(la + 1) % da.length], na = (ka[ga] - ha) * ia, oa = (ma[ga] - ha) * ia; if (na >= 0) ja.push(ka);
if ((na >= 0) !== (oa >= 0)) { var pa = na / (na - oa); ja.push([ka[0] + (ma[0] - ka[0]) * pa, ka[1] + (ma[1] - ka[1]) * pa]); }
});
da = ja;
});
return da.length >= 3 ? da : null;
}
function y(da, ea, fa) {
var ga = [];
da.forEach(function (ha) {
var ia = ha[2] - ha[0], ja = ha[3] - ha[1], ka = Math.sqrt(ia * ia + ja * ja); if (ka < 1e-6) return; ia /= ka; ja /= ka;
var la = []; ea.forEach(function (na) {
if (Math.abs((na[0] - ha[0]) * ja - (na[1] - ha[1]) * ia) > fa || Math.abs((na[2] - ha[0]) * ja - (na[3] - ha[1]) * ia) > fa) return;
var oa = (na[0] - ha[0]) * ia + (na[1] - ha[1]) * ja, pa = (na[2] - ha[0]) * ia + (na[3] - ha[1]) * ja; if (Math.abs(pa - oa) > fa) la.push([Math.min(oa, pa), Math.max(oa, pa)]);
});
var ma = 0; la.sort(function (na, oa) { return na[0] - oa[0]; }).concat([[ka, ka]]).forEach(function (na) { var oa = Math.min(na[0], ka); if (oa - ma > fa) ga.push([ha[0] + ia * ma, ha[1] + ja * ma, ha[0] + ia * oa, ha[1] + ja * oa]); ma = Math.max(ma, na[1]); });
});
return ga;
}
function z(da) {
var ea = [];
da.forEach(function (fa) {
var ga = [Infinity, Infinity, -Infinity, -Infinity]; fa.forEach(function (ja) { ga[0] = Math.min(ga[0], ja[0]); ga[1] = Math.min(ga[1], ja[1]); ga[2] = Math.max(ga[2], ja[0]); ga[3] = Math.max(ga[3], ja[1]); });
var ha = null, ia; for (ia = 0; ia < ea.length && !ha; ia++) if (!ea[ia].b.some(function (ja) { return ga[0] < ja[2] && ja[0] < ga[2] && ga[1] < ja[3] && ja[1] < ga[3]; })) ha = ea[ia];
if (!ha) ea.push(ha = { b: [], L: [] }); ha.b.push(ga); ha.L.push(fa);
});
return ea.map(function (fa) { return fa.L; });
}
function A(da, ea, fa) { return !fa || (da >= fa.x0 - 1e-9 && da <= fa.x1 + 1e-9 && ea >= fa.y0 - 1e-9 && ea <= fa.y1 + 1e-9); }
function B(da) {
var ea = {}, fa = /([\w:-]+)="([^"]*)"/g, ga;
while ((ga = fa.exec(da))) ea[ga[1]] = ga[2];
return ea;
}
function C(da) { var ea = /(?:^|;)\s*(?:stroke|fill)\s*:\s*(#[0-9a-fA-F]{6})\s*(?:;|$)/.exec(String(da || "")); return ea ? ea[1].toLowerCase() : ""; }
function D(da) { return String(da).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&"); }
function E(da) {
var ea = [], fa = null, ga = /([MLZ])\s*([-\d.eE]+)?[\s,]*([-\d.eE]+)?/gi, ha;
while ((ha = ga.exec(da))) {
var ia = ha[1].toUpperCase();
if (ia === "M") { fa = { pts: [[+ha[2], +ha[3]]], fechado: false }; ea.push(fa); }
else if (ia === "L" && fa) fa.pts.push([+ha[2], +ha[3]]);
else if (ia === "Z" && fa) { fa.fechado = true; fa = null; }
}
return ea;
}
function F(da, ea, fa, ga) {
var ha = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>|([^<]+)/g, ia, ja = null, ka = 0, la = ga.recorte || null, ma = ga.alturaTexto || 0.7;
function na(Xa, Ya) { return fa.pt(+Xa, +Ya); }
function oa(Xa) { var Ya = String(Xa.fill == null ? "" : Xa.fill).toLowerCase(); return Ya && Ya !== "none" && Ya !== "#fff" && Ya !== "#ffffff" && Ya !== "white"; }
function pa(Xa) { var Ya = String(Xa.stroke == null ? "" : Xa.stroke).toLowerCase(); return Ya && Ya !== "none"; }
function qa(Xa, Ya) { var Za = String(Ya["stroke-dasharray"] || "").trim().split(/[\s,]+/).filter(Boolean).length, _a = Za >= 4 ? "TRACO-PONTO" : Za >= 2 ? "TRACEJADO" : null; if (_a) for (var $a = Xa; $a < ea.entidades.length; $a++) ea.entidades[$a].lt = _a; }
function ra(Xa, Ya, Za, _a) {
var $a = ea.entidades.length, ab = Ya.map(function (db) { return na(db[0], db[1]); });
if (!la || ab.every(function (db) { return A(db[0], db[1], la); })) ea.poli(Xa, ab, Za);
else for (var bb = 0; bb + 1 < ab.length + (Za ? 1 : 0); bb++) { var cb = w(ab[bb][0], ab[bb][1], ab[(bb + 1) % ab.length][0], ab[(bb + 1) % ab.length][1], la); if (cb) ea.linha(Xa, cb[0], cb[1], cb[2], cb[3]); }
qa($a, _a);
}
function sa(Xa, Ya) { var Za = Ya.map(function (_a) { return na(_a[0], _a[1]); }); if (Za.length >= 3) ea.hachura(Xa, [Za], null, true); }
while ((ia = ha.exec(da))) {
if (ia[5] != null) { if (ja) ja.s += ia[5]; continue; }
var ta = ia[1] === "/", ua = ia[2].toLowerCase(), va = B(ia[3] || ""), wa = ia[4] === "/";
if (ua === "defs" || ua === "pattern" || ua === "style") { if (!ta && !wa) ka++; else if (ta) ka = Math.max(0, ka - 1); continue; }
if (ka) continue;
if (ua === "g" || ua === "svg" || ua === "title") continue;
if (ua === "text") {
if (!ta) { ja = wa ? null : { a: va, s: "" }; continue; }
var xa = ja; ja = null; if (!xa) continue;
var ya = D(xa.s); if (!ya.trim()) continue;
if (typeof ga.paraTexto === "function") ya = ga.paraTexto(ya);
var za = ga.camadaPor("text", xa.a); if (!za) continue;
var Aa = xa.a.transform || "", Ba = /rotate\(([-\d.eE]+)/.exec(Aa), Ca = +(xa.a["font-size"] || 100), Da = na(xa.a.x || 0, xa.a.y || 0);
if (!A(Da[0], Da[1], la)) continue;
var Ea = ea.texto(za, Da[0], Da[1], Ca * ma * fa.s, ya, -(Ba ? +Ba[1] : 0), xa.a["text-anchor"] === "middle");
if (Ea && xa.a["text-anchor"] === "end") Ea.direita = true;
continue;
}
if (ta) continue;
var Fa = ga.camadaPor(ua, va), Ga = ea.entidades.length;
if (ua === "line") {
if (!Fa || !pa(va)) continue;
var Ha = na(va.x1, va.y1), Ia = na(va.x2, va.y2), Ja = w(Ha[0], Ha[1], Ia[0], Ia[1], la);
if (Ja) { ea.linha(Fa, Ja[0], Ja[1], Ja[2], Ja[3]); qa(Ga, va); }
} else if (ua === "polyline" || ua === "polygon") {
var Ka = String(va.points || "").trim().split(/\s+/).filter(Boolean).map(function (Xa) { var Ya = Xa.split(","); return [+Ya[0], +Ya[1]]; });
if (Ka.length < 2) continue;
if (oa(va)) { var La = ga.camadaPor("fill", va); if (La && ua === "polygon") sa(La, Ka); }
if (Fa && pa(va)) ra(Fa, Ka, ua === "polygon", va);
} else if (ua === "rect") {
var Ma = +va.x, Na = +va.y, Oa = +va.width, Pa = +va.height, Qa = [[Ma, Na], [Ma + Oa, Na], [Ma + Oa, Na + Pa], [Ma, Na + Pa]];
if (oa(va)) { var Ra = ga.camadaPor("fill", va); if (Ra) sa(Ra, Qa); }
if (Fa && pa(va)) ra(Fa, Qa, true, va);
} else if (ua === "circle") {
var Sa = na(va.cx, va.cy), Ta = +va.r * fa.s;
if (oa(va)) {
var Ua = ga.camadaPor("fill", va);
if (Ua) { var Va = []; for (var Wa = 0; Wa < 16; Wa++) Va.push([Sa[0] + Ta * Math.cos(Wa * Math.PI / 8), Sa[1] + Ta * Math.sin(Wa * Math.PI / 8)]); ea.hachura(Ua, [Va], null, true); }
}
if (Fa && pa(va) && A(Sa[0], Sa[1], la)) { ea.circulo(Fa, Sa[0], Sa[1], Ta); qa(Ga, va); }
} else if (ua === "path") {
if (!Fa || !pa(va)) continue;
E(va.d || "").forEach(function (Xa) { ra(Fa, Xa.pts, Xa.fechado, va); });
}
}
}
function G(da, ea, fa, ga) {
ga = ga || {};
if (typeof ga.camadaPor === "function") return F(da, ea, fa, ga);
var ha = ga.pular || {}, ia = [], ja = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>|([^<]+)/g, ka, la = null;
var ma = ga.camadas || {};
function na(Va) {
var Wa = [Va || ""].concat(ia.map(function (Ya) { return Ya.cls; })).join(" ");
for (var Xa = 0; Xa < j.length; Xa++) if ((" " + Wa + " ").indexOf(" " + j[Xa][0] + " ") >= 0) return ma[j[Xa][1]] || j[Xa][1];
return ma.ANOT || "ANOT";
}
function oa(Va) {
var Wa = (" " + [Va || ""].concat(ia.map(function (Ya) { return Ya.cls; })).join(" ") + " ");
for (var Xa in ha) if (ha[Xa] && Wa.indexOf(" " + Xa + " ") >= 0) return true;
return false;
}
while ((ka = ja.exec(da))) {
if (ka[5] != null) { if (la) la.s += ka[5]; continue; }
var pa = ka[1] === "/", qa = ka[2].toLowerCase(), ra = B(ka[3] || ""), sa = ka[4] === "/";
if (qa === "defs" || qa === "pattern") { if (!pa && !sa) ia.push({ tag: qa, cls: "__defs" }); else if (pa) ia.pop(); continue; }
if (ia.some(function (Va) { return Va.cls === "__defs"; })) { continue; }
if (qa === "g" || qa === "svg") { if (pa) ia.pop(); else if (!sa) ia.push({ tag: qa, cls: ra["class"] || "" }); continue; }
if (qa === "text") {
if (!pa) { la = { a: ra, s: "" }; if (sa) la = null; continue; }
var ta = la; la = null; if (!ta || oa(ta.a["class"])) continue;
var ua = ta.a.transform || "", va = /translate\(([-\d.eE]+)[ ,]+([-\d.eE]+)\)/.exec(ua), wa = /rotate\(([-\d.eE]+)\)/.exec(ua), xa = /scale\((?:[-\d.eE]+[ ,]+)?([-\d.eE]+)\)/.exec(ua);
var ya = +(ta.a["font-size"] || 100), za = xa ? +xa[1] : 1, Aa = va ? +va[1] : +(ta.a.x || 0), Ba = va ? +va[2] : +(ta.a.y || 0);
var Ca = fa.pt(Aa, Ba);
if (!A(Ca[0], Ca[1], ga.recorte)) continue;
var Da = ea.texto(na(ta.a["class"]), Ca[0], Ca[1], ya * za * fa.s * 0.7, D(ta.s), -(wa ? +wa[1] : 0), ta.a["text-anchor"] === "middle");
if (Da && ta.a["text-anchor"] === "end") Da.direita = true;
var Ea = C(ta.a.style); if (Da && Ea) Da.cor = Ea;
continue;
}
if (pa) continue;
var Fa = ra["class"] || "";
if (oa(Fa)) continue;
var Ga = na(Fa);
var Ha = String(ra["stroke-dasharray"] || "").trim().split(/[\s,]+/).filter(Boolean).length;
var Ia = Ha >= 4 ? "TRACO-PONTO" : Ha >= 2 ? "TRACEJADO" : null, Ja = ea.entidades.length;
if (qa === "line") Ta(Ga, +ra.x1, +ra.y1, +ra.x2, +ra.y2);
else if (qa === "path") E(ra.d || "").forEach(function (Va) { Ua(Ga, Va.pts, Va.fechado); });
else if (qa === "circle") { var Ka = fa.pt(+ra.cx, +ra.cy); if (A(Ka[0], Ka[1], ga.recorte)) ea.circulo(Ga, Ka[0], Ka[1], +ra.r * fa.s); }
else if (qa === "rect") { var La = +ra.x, Ma = +ra.y, Na = +ra.width, Oa = +ra.height; Ua(Ga, +ra.rx >= Oa / 2 - 1e-6 && Na > Oa ? Sa(La, Ma, Na, Oa) : [[La, Ma], [La + Na, Ma], [La + Na, Ma + Oa], [La, Ma + Oa]], true); }
if (Ia) for (var Pa = Ja; Pa < ea.entidades.length; Pa++) ea.entidades[Pa].lt = Ia;
var Qa = C(ra.style); if (Qa) for (var Ra = Ja; Ra < ea.entidades.length; Ra++) ea.entidades[Ra].cor = Qa;
}
function Sa(Va, Wa, Xa, Ya) {
var Za = Ya / 2, _a = [], $a;
for ($a = 0; $a <= 12; $a++) _a.push([Va + Xa - Za + Za * Math.sin($a * Math.PI / 12), Wa + Za - Za * Math.cos($a * Math.PI / 12)]);
for ($a = 0; $a <= 12; $a++) _a.push([Va + Za - Za * Math.sin($a * Math.PI / 12), Wa + Za + Za * Math.cos($a * Math.PI / 12)]);
return _a;
}
function Ta(Va, Wa, Xa, Ya, Za) {
var _a = fa.pt(Wa, Xa), $a = fa.pt(Ya, Za), ab = w(_a[0], _a[1], $a[0], $a[1], ga.recorte);
if (ab) ea.linha(Va, ab[0], ab[1], ab[2], ab[3]);
}
function Ua(Va, Wa, Xa) {
var Ya = Wa.map(function (bb) { return fa.pt(bb[0], bb[1]); });
if (!ga.recorte || Ya.every(function (bb) { return A(bb[0], bb[1], ga.recorte); })) { ea.poli(Va, Ya, Xa); return; }
for (var Za = 0; Za + 1 < Ya.length + (Xa ? 1 : 0); Za++) { var _a = Ya[Za], $a = Ya[(Za + 1) % Ya.length], ab = w(_a[0], _a[1], $a[0], $a[1], ga.recorte); if (ab) ea.linha(Va, ab[0], ab[1], ab[2], ab[3]); }
}
}
function H(da, ea, fa) {
fa = fa || {};
var ga = a.Desenho2D; if (!ga) throw new Error("Desenho2D não carregou");
var ha = ga.normEstilo(ea), ia = c()[ha.pena] || c().media, ja = ha.escala / 1000;
var ka = fa.doc || n({ unidade: "m" });
if (!fa.doc) ka.escala = ha.escala;
var la = fa.xf || { pt: function (Ra, Sa) { return [Ra, -Sa]; }, s: 1 };
var ma = fa.prefixo || "";
var na = fa.recorte || null;
var oa = fa.estiloCota || ka.estiloCota("RA 1-" + ha.escala, { escala: ja, fator: 1, texto: ha.textoCota, casas: ha.unidade === "m" ? ha.casas : 0, traco: 1.6 });
var pa = ka._usadas = ka._usadas || {};
function qa(Ra, Sa, Ta) { return ka.camada(ma + Ra, Sa, Ta); }
var ra = da.p6Estilos || null;
function sa(Ra) { return ra ? (ra[Ra] || ra._ || null) : null; }
function ta(Ra, Sa, Ta) {
if (!Ra || !Sa) return Ra;
var Ua = Sa.meioTom ? "#9aa0a6" : String((Ta && ga.P6 && ga.P6.corDeCorte ? ga.P6.corDeCorte(Sa) : Sa.cor) || "").toLowerCase();
if (/^#[0-9a-f]{6}$/.test(Ua) && Ua !== "#000000") Ra.cor = Ua;
if (q[Sa.padrao]) Ra.lt = q[Sa.padrao];
return Ra;
}
function ua(Ra, Sa) {
var Ta = !ha.parede || da.detalhe ? null : (Ra ? ga.paredeDaChave(da, ha, Ra, Sa) : (ha.corteForcado ? null : ga.paredeFolha(ha, "alvenaria")));
if (Ta) return { pre: "solido", cor: Ta.cor, risco: Ta.risco };
if (!Ra) return ha.preenchimento === "vazio" ? null : { pre: ha.preenchimento };
if (ha.corteForcado && /wall|parede/i.test(Sa)) return ha.preenchimento === "vazio" ? null : { pre: ha.preenchimento };
var Ua = p[Ra.preench]; if (!Ua) return null;
if (Ua === "solido" || Ua === "cinza" || Ua === "aco") return { pre: "solido", cor: Ra.meioTom ? "#cfd3d8" : (Ra.corPreench || { solido: "#3a3a3a", cinza: "#cfd3d8", aco: "#1f1f1f" }[Ua]) };
return { pre: Ua, cor: Ra.meioTom ? "#9aa0a6" : (Ra.corPreench || null) };
}
var va = da.linhas || [], wa = da.linhasIfc || [], xa = da.linhasK || [], ya = da.linhasCor || [];
va.forEach(function (Ra, Sa) {
var Ta = sa(xa[Sa] || "_"); if (Ta && Ta.visivel === false) return;
var Ua = h(wa[Sa]), Va = qa(Ua[0] + "-VISTA", ia.vista);
var Wa = la.pt(Ra[0], Ra[1]), Xa = la.pt(Ra[2], Ra[3]), Ya = w(Wa[0], Wa[1], Xa[0], Xa[1], na);
if (Ya) { var Za = ta(ka.linha(Va, Ya[0], Ya[1], Ya[2], Ya[3]), Ta); if (Za && ya[Sa]) Za.cor = ya[Sa]; }
});
var za = ra && ga.P6 && ga.P6.paredes ? ga.P6.paredes({ cortes: (da.cortes || []).filter(function (Ra) { return !i[Ra.fase]; }), p6Recorte: da.p6Recorte }, ha) : {};
var Aa = [];
function Ba(Ra) { if (ha.parede) Aa.push(Ra); else Ra(); }
Object.keys(za).forEach(function (Ra) { Ba(function () {
var Sa = sa(Ra); if (Sa && (Sa.visivel === false || Sa.oculto)) return;
[[za[Ra].segs.ext, qa("ARQ-PAREDE-CORTE", ia.corte)], [ha.parede && ha.escala > 25 ? [] : za[Ra].segs.int, qa("ARQ-PAREDE-DIVISA", ia.vista)]].forEach(function (Ta) {
Ta[0].forEach(function (Ua) { var Va = la.pt(Ua[0], Ua[1]), Wa = la.pt(Ua[2], Ua[3]), Xa = w(Va[0], Va[1], Wa[0], Wa[1], na); if (Xa) ta(ka.linha(Ta[1], Xa[0], Xa[1], Xa[2], Xa[3]), Sa, true); });
});
}); });
function Ca(Ra) {
var Sa = da.detalhe, Ta = Infinity, Ua = -Infinity, Va = Infinity, Wa = -Infinity; if (!Sa || !/wall|parede/i.test(Ra.k || "")) return [];
(Ra.pts || []).forEach(function (Xa) { Ta = Math.min(Ta, Xa[0]); Ua = Math.max(Ua, Xa[0]); Va = Math.min(Va, Xa[1]); Wa = Math.max(Wa, Xa[1]); });
return (Sa.camadas || []).filter(function (Xa) { var Ya = (Xa.x0 + Xa.x1) / 2, Za = (Xa.y0 + Xa.y1) / 2; return Xa.nucleo && Ya > Ta && Ya < Ua && Za > Va && Za < Wa; })
.map(function (Xa) { return [[Xa.x0, Xa.y0], [Xa.x1, Xa.y0], [Xa.x1, Xa.y1], [Xa.x0, Xa.y1]].map(function (Ya) { return la.pt(Ya[0], Ya[1]); }); });
}
var Da = {};
(da.cortes || []).forEach(function (Ra) {
var Sa = sa(Ra.k || "_"), Ta = !!za[Ra.k || "_"] && !Ra.arcos && (Ra.fechado || Ra.doRecorte), Ua = Ra.semContorno || Ta; if (Sa && (Sa.visivel === false || Sa.oculto)) return;
var Va = h(Ra.rev ? "IFCCOVERING.REVEST" : Ra.ifc), Wa = Va[1] === "forte" ? ia.corte : Va[1] === "medio" ? ia.marca : ia.vista;
var Xa = i[Ra.fase];
if (Xa) { if (Ra.semContorno) return;
var Ya = qa(Va[0] + "-" + Xa[0], Wa, Xa[1]), Za = (Ra.pts || []).map(function (kb) { return la.pt(kb[0], kb[1]); });
if (Za.length < 2) return;
if (!na || Za.every(function (kb) { return A(kb[0], kb[1], na); })) { ka.poli(Ya, Za, !!Ra.fechado); return; }
for (var _a = 0; _a + 1 < Za.length + (Ra.fechado ? 1 : 0); _a++) { var $a = Za[_a], ab = Za[(_a + 1) % Za.length], bb = w($a[0], $a[1], ab[0], ab[1], na); if (bb) ka.linha(Ya, bb[0], bb[1], bb[2], bb[3]); }
return;
}
var cb = qa(Va[0] + "-CORTE", Wa);
var db = (Ra.pts || []).map(function (kb) { return la.pt(kb[0], kb[1]); });
if (db.length < 2) return;
var eb = !na || db.every(function (kb) { return A(kb[0], kb[1], na); });
if (eb) {
if (!Ua) Ba(function () { ta(ka.poli(cb, db, !!Ra.fechado), Sa, true); });
var fb = Ra.fechado && db.length >= 3 ? ua(Sa, Ra.k || "_") : null, gb = fb ? (Sa ? Va[0] + "|" + fb.pre + "|" + (fb.cor || "") : Va[0]) : "";
if (fb) (Da[gb] = Da[gb] || { cat: Va[0], pre: fb.pre, risco: fb.risco || null, cor: fb.cor || null, doEstilo: !!Sa, lacos: [] }).lacos.push.apply(Da[gb].lacos, Ca(Ra).length ? Ca(Ra) : [db]);
} else {
if (!Ua) Ba(function () { for (var kb = 0; kb + 1 < db.length + (Ra.fechado ? 1 : 0); kb++) {
var lb = db[kb], mb = db[(kb + 1) % db.length], nb = w(lb[0], lb[1], mb[0], mb[1], na);
if (nb) ta(ka.linha(cb, nb[0], nb[1], nb[2], nb[3]), Sa, true);
} });
var hb = ha.parede && Ra.fechado && db.length >= 3 ? ua(Sa, Ra.k || "_") : null, ib = hb && hb.pre === "solido" ? x(db, na) : null;
if (ib) { var jb = Sa ? Va[0] + "|" + hb.pre + "|" + (hb.cor || "") : Va[0]; (Da[jb] = Da[jb] || { cat: Va[0], pre: hb.pre, risco: hb.risco || null, cor: hb.cor || null, doEstilo: !!Sa, lacos: [] }).lacos.push(ib); }
}
});
var Ea = fa.nivelDetalhe || ha.nivelDetalhe || "alto", Fa = ha.parede && da.tipo === "planta" && Ea !== "baixo" ? ga.camadasFolha(da.wf || [], ha) : null;
if (Fa) {
var Ga = {}; Fa.corpos.forEach(function (Ra) {
var Sa = Ra.pts.map(function (Ta) { return la.pt(Ta[0], Ta[1]); }); if (na && !Sa.every(function (Ta) { return A(Ta[0], Ta[1], na); })) Sa = x(Sa, na); if (Sa) (Ga[Ra.mat] = Ga[Ra.mat] || []).push(Sa);
});
Object.keys(Ga).sort().forEach(function (Ra) {
var Sa = ga.paredeFolha(ha, Ra), Ta = z(Ga[Ra]), Ua = qa("HACHURA-ARQ-PAREDE", ia.cota);
Ta.forEach(function (Va) { ka.hachura(Ua, Va, null, true, { cor: Sa.cor }); });
if (Sa.risco) Ta.forEach(function (Va) { ka.hachura(Ua, Va, ga.PASSO_RISCO * ja * la.s, false, { cor: Sa.risco }); });
});
}
var Ha = { cinza: { cor: "#cfd3d8" }, solido: { cor: "#3a3a3a" }, preto: { aci: 7 } };
var Ia = Object.keys(Da); if (ha.parede) Ia = Ia.filter(function (Ra) { return !/PILAR/.test(Ra); }).concat(Ia.filter(function (Ra) { return /PILAR/.test(Ra); }));
Ia.forEach(function (Ra) {
var Sa = Da[Ra], Ta = Sa.cat, Ua = Sa.pre === "solido" && Sa.cor ? { cor: Sa.cor } : Ha[Sa.pre], Va = o[Sa.pre] ? { padrao: Sa.pre } : null;
if (Sa.doEstilo && !Ua && Sa.cor) { Va = Va || {}; Va.cor = Sa.cor; }
if (Ua) { ka.hachura(qa("HACHURA-" + Ta, ia.cota), Sa.lacos, null, true, Ua); if (Sa.risco) ka.hachura(qa("HACHURA-" + Ta, ia.cota), Sa.lacos, ga.PASSO_RISCO * ja * la.s, false, { cor: Sa.risco }); }
else ka.hachura(qa("HACHURA-" + Ta, ia.cota), Sa.lacos, 1.6 * ja * la.s, false, Va);
});
Aa.forEach(function (Ra) { Ra(); });
if (Fa) {
var Ja = []; Object.keys(za).forEach(function (Ra) { var Sa = sa(Ra); if (!(Sa && (Sa.visivel === false || Sa.oculto))) Ja = Ja.concat(za[Ra].segs.ext); });
var Ka = []; Fa.uniao.forEach(function (Ra) { Ra.itens.forEach(function (Sa) { if (Sa.k === "camada" && Sa.hach !== "fino") Ka.push(Sa); }); });
y(ga.fechaFrestas(ga.bordasCamadas(Ka).ext), Ja, 0.004).forEach(function (Ra) {
var Sa = la.pt(Ra[0], Ra[1]), Ta = la.pt(Ra[2], Ra[3]), Ua = w(Sa[0], Sa[1], Ta[0], Ta[1], na); if (Ua) ka.linha(qa("ARQ-PAREDE-CORTE", ia.corte), Ua[0], Ua[1], Ua[2], Ua[3]);
});
}
Object.keys(da.linhasFase || {}).forEach(function (Ra) {
var Sa = i[Ra]; if (!Sa) return;
var Ta = qa("FASE-" + Sa[0] + "-VISTA", ia.vista, Sa[1]);
(da.linhasFase[Ra] || []).forEach(function (Ua) { var Va = la.pt(Ua[0], Ua[1]), Wa = la.pt(Ua[2], Ua[3]), Xa = w(Va[0], Va[1], Wa[0], Wa[1], na); if (Xa) ka.linha(Ta, Xa[0], Xa[1], Xa[2], Xa[3]); });
});
if (da.tipo === "planta") (da.acima || []).forEach(function (Ra) {
if (!Ra) return;
var Sa = qa(h(Ra.t)[0] + "-ACIMA", ia.vista, Ra.cat === "cobertura" ? "TRACO-PONTO" : "PROJECAO");
if (Ra.segs) { Ra.segs.forEach(function (Ya) { var Za = la.pt(Ya[0], Ya[1]), _a = la.pt(Ya[2], Ya[3]), $a = w(Za[0], Za[1], _a[0], _a[1], na); if ($a) ka.linha(Sa, $a[0], $a[1], $a[2], $a[3]); }); return; }
var Ta = (Ra.pts || []).map(function (Ya) { return la.pt(Ya[0], Ya[1]); }); if (Ta.length < 2) return;
if (!na || Ta.every(function (Ya) { return A(Ya[0], Ya[1], na); })) { ka.poli(Sa, Ta, Ta.length > 2); return; }
for (var Ua = 0; Ua < Ta.length; Ua++) { var Va = Ta[Ua], Wa = Ta[(Ua + 1) % Ta.length], Xa = w(Va[0], Va[1], Wa[0], Wa[1], na); if (Xa) ka.linha(Sa, Xa[0], Xa[1], Xa[2], Xa[3]); }
});
(da.portas || []).forEach(function (Ra) {
if (!Ra) return;
var Sa = qa("ARQ-PORTA-FOLHA", ia.marca), Ta = qa("ARQ-PORTA-GIRO", ia.vista);
(Ra.folhas || []).forEach(function (Ua) {
var Va = (Ua || []).map(function (_a) { return la.pt(_a[0], _a[1]); }); if (Va.length < 2) return;
if (!na || Va.every(function (_a) { return A(_a[0], _a[1], na); })) { ka.poli(Sa, Va, true); return; }
for (var Wa = 0; Wa < Va.length; Wa++) { var Xa = Va[Wa], Ya = Va[(Wa + 1) % Va.length], Za = w(Xa[0], Xa[1], Ya[0], Ya[1], na); if (Za) ka.linha(Sa, Za[0], Za[1], Za[2], Za[3]); }
});
(Ra.arcos || []).forEach(function (Ua) {
if (!Ua || !(Ua.r > 0) || !Ua.c || !Ua.de || !Ua.ate) return;
var Va = la.pt(Ua.c[0], Ua.c[1]), Wa = la.pt(Ua.de[0], Ua.de[1]), Xa = la.pt(Ua.ate[0], Ua.ate[1]), Ya = Ua.r * la.s;
var Za = Math.atan2(Wa[1] - Va[1], Wa[0] - Va[0]) * 180 / Math.PI, _a = Math.atan2(Xa[1] - Va[1], Xa[0] - Va[0]) * 180 / Math.PI;
var $a = ((Wa[0] - Va[0]) * (Xa[1] - Va[1]) - (Wa[1] - Va[1]) * (Xa[0] - Va[0])) > 0, ab = $a ? Za : _a, bb = $a ? _a : Za;
if (!na || (A(Va[0] - Ya, Va[1] - Ya, na) && A(Va[0] + Ya, Va[1] + Ya, na))) { ka.arco(Ta, Va[0], Va[1], Ya, (ab + 360) % 360, (bb + 360) % 360); return; }
var cb = ab * Math.PI / 180, db = ((bb - ab) % 360 + 360) % 360 * Math.PI / 180, eb = 24;
for (var fb = 0; fb < eb; fb++) {
var gb = cb + db * fb / eb, hb = cb + db * (fb + 1) / eb;
var ib = w(Va[0] + Ya * Math.cos(gb), Va[1] + Ya * Math.sin(gb), Va[0] + Ya * Math.cos(hb), Va[1] + Ya * Math.sin(hb), na);
if (ib) ka.linha(Ta, ib[0], ib[1], ib[2], ib[3]);
}
});
(Ra.linhas || []).forEach(function (Ua) {
var Va = la.pt(Ua[0], Ua[1]), Wa = la.pt(Ua[2], Ua[3]), Xa = w(Va[0], Va[1], Wa[0], Wa[1], na);
if (Xa) ka.linha(Ta, Xa[0], Xa[1], Xa[2], Xa[3]);
});
(Ra.detalhes || []).forEach(function (Ua) {
var Va = (Ua || []).map(function (Wa) { return la.pt(Wa[0], Wa[1]); }); if (Va.length < 2) return;
if (!na || Va.every(function (Wa) { return A(Wa[0], Wa[1], na); })) ka.poli(Ta, Va, true);
});
});
var La = fa.nivelDetalhe || ha.nivelDetalhe || "alto";
if (da.tipo === "planta" && (da.wf || []).length && La !== "baixo") {
var Ma = {}, Na = [];
function seguirWf(Ra, Sa, Ta) { return qa(Ra, Sa, Ta); }
function poliWf(Ra, Sa, Ta) {
if (!na || Sa.every(function (Ya) { return A(Ya[0], Ya[1], na); })) { ka.poli(Ra, Sa, Ta); return true; }
for (var Ua = 0; Ua < Sa.length; Ua++) { var Va = Sa[Ua], Wa = Sa[(Ua + 1) % Sa.length], Xa = w(Va[0], Va[1], Wa[0], Wa[1], na); if (Xa) ka.linha(Ra, Xa[0], Xa[1], Xa[2], Xa[3]); }
return false;
}
(Fa ? Fa.resto : da.wf).forEach(function (Ra) {
(Ra.itens || []).forEach(function (Sa) {
if (Sa.k === "camada") {
var Ta = r[Sa.hach] || r.solido, Ua = seguirWf(Ta[0], ia.vista), Va = (Sa.pts || []).map(function (cb) { return la.pt(cb[0], cb[1]); });
if (Va.length < 3) return;
if (poliWf(Ua, Va, true) && Ta[1]) { var Wa = Ma[Ua] || (Ma[Ua] = { pad: Ta[1], lacos: [], e: Sa.e }); Wa.lacos.push(Va); }
} else if (Sa.k === "linha") {
var Xa = seguirWf(s[Sa.hach] || "WF-MEMBRANA", ia.corte, Sa.hach === "vapor" ? "TRACO-PONTO" : "TRACEJADO"), Ya = la.pt(Sa.a[0], Sa.a[1]), Za = la.pt(Sa.b[0], Sa.b[1]), _a = w(Ya[0], Ya[1], Za[0], Za[1], na);
if (_a) { var $a = ka.linha(Xa, _a[0], _a[1], _a[2], _a[3]); if ($a) $a.lt = Sa.hach === "vapor" ? "TRACO-PONTO" : "TRACEJADO"; }
} else if (Sa.k === "montante" && La !== "medio") {
var ab = seguirWf(t(Sa.tipo), ia.corte), bb = (Sa.pts || []).map(function (cb) { return la.pt(cb[0], cb[1]); });
if (bb.length < 3) return;
if (poliWf(ab, bb, true)) { (Na[ab] = Na[ab] || []).push(bb); if (Na.indexOf(ab) < 0) Na.push(ab); }
}
});
if (La !== "medio") (Ra.cotas || []).forEach(function (Sa) {
var Ta = seguirWf("WF-COTA", ia.cota), Ua = la.pt(Sa.a[0], Sa.a[1]), Va = la.pt(Sa.b[0], Sa.b[1]);
if (na && !(A(Ua[0], Ua[1], na) && A(Va[0], Va[1], na))) return;
var Wa = Math.atan2(Va[1] - Ua[1], Va[0] - Ua[0]) * 180 / Math.PI; if (Wa > 90 || Wa <= -90) Wa += 180;
ka.linha(Ta, Ua[0], Ua[1], Va[0], Va[1]); ka.texto(Ta, (Ua[0] + Va[0]) / 2, (Ua[1] + Va[1]) / 2, ha.textoCota * ja * la.s * 0.7, String(Sa.texto), Wa, true);
});
});
Object.keys(Ma).forEach(function (Ra) { var Sa = Ma[Ra]; ka.hachura(Ra, Sa.lacos, 0.6 * ja * la.s, false, { padrao: Sa.pad }); });
Na.forEach(function (Ra) { ka.hachura(Ra, Na[Ra], 1.6 * ja * la.s, false, null); });
}
var Oa = qa("ANOT-COTA", ia.cota);
ga.cotas(da, ha).forEach(function (Ra) {
var Sa, Ta, Ua, Va, Wa;
if (Ra.eixo === "h") { Sa = la.pt(Ra.a, Ra.base); Ta = la.pt(Ra.b, Ra.base); Ua = la.pt(Ra.a, Ra.linha); }
else { Sa = la.pt(Ra.base, Ra.a); Ta = la.pt(Ra.base, Ra.b); Ua = la.pt(Ra.linha, Ra.a); }
var Xa = Ta[0] - Sa[0], Ya = Ta[1] - Sa[1];
Va = Math.abs(Xa) >= Math.abs(Ya) ? 0 : 90;
if (na && !(A(Sa[0], Sa[1], na) && A(Ta[0], Ta[1], na))) return;
Wa = I(Sa, Ta, Ua, Va, Ra.valor, ha, ja * la.s, Oa);
if (ha.corCotas) Wa.forEach(function (_a) { _a.cor = ha.corCotas; });
var Za = ka.cota(Oa, oa, Sa, Ta, Ua, Va, Ra.valor * la.s, ga.fmtMedida(Ra.valor, ha), Wa); if (Za && ha.corCotas) Za.cor = ha.corCotas;
});
if (da.tipo === "planta" && ha.cotas) (da.cotasModelo || []).forEach(function (Ra) {
var Sa = la.pt(Ra.a[0], Ra.a[1]), Ta = la.pt(Ra.b[0], Ra.b[1]);
var Ua = Ra.b[0] - Ra.a[0], Va = Ra.b[1] - Ra.a[1], Wa = Math.sqrt(Ua * Ua + Va * Va); if (!(Wa > 1e-6)) return;
var Xa = +Ra.off || 0, Ya = Va / Wa, Za = -Ua / Wa, _a = la.pt(Ra.a[0] + Ya * Xa, Ra.a[1] + Za * Xa);
var $a = Math.atan2(Ta[1] - Sa[1], Ta[0] - Sa[0]) * 180 / Math.PI;
if (na && !(A(Sa[0], Sa[1], na) && A(Ta[0], Ta[1], na))) return;
var ab = Ra.valor != null ? Ra.valor : Wa;
var bb = I(Sa, Ta, _a, $a, ab, ha, ja * la.s, Oa); if (ha.corCotas) bb.forEach(function (db) { db.cor = ha.corCotas; });
var cb = ka.cota(Oa, oa, Sa, Ta, _a, $a, ab * la.s, ga.fmtMedida(ab, ha), bb); if (cb && ha.corCotas) cb.cor = ha.corCotas;
});
var Pa = fa.svg || ga.svg(da, ha, { titulo: fa.titulo || "" }).svg;
var Qa = {}; j.forEach(function (Ra) { Qa[Ra[1]] = ka.especificar(ma + Ra[1], Ra[1] === "ANOT-TITULO" || Ra[1] === "ANOT-EIXO" || Ra[1] === "ANOT-MARCA-CORTE" || Ra[1] === "ANOT-ESQUADRIA" ? ia.marca : Ra[1] === "CAD-VINCULO" ? ia.vista : ia.cota); });
Qa.ANOT = ka.especificar(ma + "ANOT", ia.cota);
G(Pa, ka, la, { recorte: na, camadas: Qa, pular: { "d2-papel": 1, "d2-vista": 1, "d2-corte": 1, "d2-porta": 1, "d2-cota": 1, "d2-amb-alvo": 1, "d2-amb-cores": 1, "d2-amb-sel-l": 1, "d2-acima-l": 1, "d2-wf": 1, "d2-fase-demolido": 1, "d2-fase-temporario": 1, "d2-bloco-fundo": 1, "d2-p6-cima": 1, "d2-p6-alvo": 1, "d2-p6-contorno": 1, "d2-p6-divisa": 1, "d2-p6-sobre-louca": 1, "d2-det-recuo": 1 } });
ka.camadasUsadas = Object.keys(pa);
return ka;
}
function I(da, ea, fa, ga, ha, ia, ja, ka) {
var la = ga * Math.PI / 180, ma = Math.cos(la), na = Math.sin(la), oa = -na, pa = ma;
function qa(Ba) { var Ca = (Ba[0] - fa[0]) * ma + (Ba[1] - fa[1]) * na; return [fa[0] + ma * Ca, fa[1] + na * Ca]; }
var ra = qa(da), sa = qa(ea), ta = [], ua = 2 * ja, va = 1.5 * ja, wa = 1.6 * ja;
[[da, ra], [ea, sa]].forEach(function (Ba) {
var Ca = Ba[1][0] - Ba[0][0], Da = Ba[1][1] - Ba[0][1], Ea = Math.sqrt(Ca * Ca + Da * Da) || 1;
ta.push({ t: "LINE", camada: ka, p: [Ba[0][0] + Ca / Ea * va, Ba[0][1] + Da / Ea * va, Ba[1][0] + Ca / Ea * ua, Ba[1][1] + Da / Ea * ua] });
});
ta.push({ t: "LINE", camada: ka, p: [ra[0] - ma * ua, ra[1] - na * ua, sa[0] + ma * ua, sa[1] + na * ua] });
[ra, sa].forEach(function (Ba) { ta.push({ t: "LINE", camada: ka, p: [Ba[0] - (ma + oa) * wa * 0.5, Ba[1] - (na + pa) * wa * 0.5, Ba[0] + (ma + oa) * wa * 0.5, Ba[1] + (na + pa) * wa * 0.5] }); });
var xa = (ra[0] + sa[0]) / 2 + oa * 0.8 * ja, ya = (ra[1] + sa[1]) / 2 + pa * 0.8 * ja, za = ga; if (za > 90 || za <= -90) za += 180;
var Aa = a.Desenho2D;
ta.push({ t: "TEXT", camada: ka, x: xa, y: ya, h: ia.textoCota * ja * 0.7, s: Aa ? Aa.fmtMedida(ha, ia) : String(ha), ang: za, centro: true });
return ta;
}
function J(da, ea) {
var fa = [], ga = [];
da.forEach(function (wa) { for (var xa = 0; xa < wa.length; xa++) { var ya = wa[xa], za = wa[(xa + 1) % wa.length]; if (Math.abs(ya[1] - za[1]) < 1e-12) continue; fa.push(ya[1] < za[1] ? [ya[0], ya[1], za[0], za[1]] : [za[0], za[1], ya[0], ya[1]]); } wa.forEach(function (Aa) { ga.push(Aa[1]); }); });
ga.sort(function (wa, xa) { return wa - xa; });
var ha = []; ga.forEach(function (wa) { if (!ha.length || wa - ha[ha.length - 1] > 1e-9) ha.push(wa); });
var ia = [];
function ja(wa, xa) { return wa[0] + (wa[2] - wa[0]) * (xa - wa[1]) / (wa[3] - wa[1]); }
for (var ka = 0; ka + 1 < ha.length; ka++) {
var la = ha[ka], ma = ha[ka + 1], na = (la + ma) / 2, oa = [];
fa.forEach(function (wa) { if (wa[1] <= na && wa[3] > na) oa.push({ a: wa, xm: ja(wa, na) }); });
oa.sort(function (wa, xa) { return wa.xm - xa.xm; });
for (var pa = 0; pa + 1 < oa.length; pa += 2) {
var qa = oa[pa].a, ra = oa[pa + 1].a, sa = ja(qa, la), ta = ja(qa, ma), ua = ja(ra, la), va = ja(ra, ma);
ia.push({ t: "SOLID", camada: ea, q: [[sa, la], [ua, la], [ta, ma], [va, ma]] });
}
}
return ia;
}
function K(da, ea, fa) {
var ga = Infinity, ha = -Infinity, ia = Infinity, ja = -Infinity, ka = [];
da.forEach(function (ua) { for (var va = 0; va < ua.length; va++) { var wa = ua[va], xa = ua[(va + 1) % ua.length]; ka.push([wa[0], wa[1], xa[0], xa[1]]); if (wa[0] < ga) ga = wa[0]; if (wa[0] > ha) ha = wa[0]; if (wa[1] < ia) ia = wa[1]; if (wa[1] > ja) ja = wa[1]; } });
if (!isFinite(ga)) return [];
var la = (+fa || 3.175) / Math.SQRT2, ma = 2 * la, na = Math.ceil((ia - ha) / ma), oa = Math.floor((ja - ga) / ma);
if (oa - na > 4000) { ma = (ja - ga - (ia - ha)) / 4000; na = Math.ceil((ia - ha) / ma); oa = Math.floor((ja - ga) / ma); }
var pa = [];
for (var qa = na; qa <= oa; qa++) {
var ra = ma * qa, sa = [];
ka.forEach(function (ua) { var va = ua[1] - ua[0] - ra, wa = ua[3] - ua[2] - ra; if ((va < 0 && wa >= 0) || (va >= 0 && wa < 0)) { var xa = va / (va - wa); sa.push(ua[0] + xa * (ua[2] - ua[0])); } });
sa.sort(function (ua, va) { return ua - va; });
for (var ta = 0; ta + 1 < sa.length; ta += 2) if (sa[ta + 1] - sa[ta] > 1e-9) pa.push({ t: "LINE", camada: ea, p: [sa[ta], sa[ta] + ra, sa[ta + 1], sa[ta + 1] + ra] });
}
return pa;
}
function L(da, ea, fa, ga) {
var ha = fa.a * Math.PI / 180, ia = Math.cos(ha), ja = Math.sin(ha), ka = -ja, la = ia, ma = [], na = Infinity, oa = -Infinity, pa = [];
da.forEach(function (Na) { for (var Oa = 0; Oa < Na.length; Oa++) { var Pa = Na[Oa], Qa = Na[(Oa + 1) % Na.length]; ma.push([Pa[0], Pa[1], Qa[0], Qa[1]]); var Ra = ka * Pa[0] + la * Pa[1]; if (Ra < na) na = Ra; if (Ra > oa) oa = Ra; } });
var qa = fa.dyl * ga, ra = fa.dxl * ga; if (!isFinite(na) || !(Math.abs(qa) > 1e-12)) return [];
var sa = Math.ceil(na / qa), ta = Math.floor(oa / qa); if (qa < 0) { var ua = sa; sa = Math.ceil(oa / qa); ta = Math.floor(na / qa); void ua; }
if (ta - sa > 4000) return [];
var va = (fa.dash || []).map(function (Na) { return Na * ga; }), wa = 0; va.forEach(function (Na) { wa += Math.abs(Na); });
for (var xa = sa; xa <= ta; xa++) {
var ya = qa * xa, za = ra * xa, Aa = [];
ma.forEach(function (Na) { var Oa = ka * Na[0] + la * Na[1] - ya, Pa = ka * Na[2] + la * Na[3] - ya; if ((Oa < 0 && Pa >= 0) || (Oa >= 0 && Pa < 0)) { var Qa = Oa / (Oa - Pa); Aa.push(ia * (Na[0] + Qa * (Na[2] - Na[0])) + ja * (Na[1] + Qa * (Na[3] - Na[1]))); } });
Aa.sort(function (Na, Oa) { return Na - Oa; });
for (var Ba = 0; Ba + 1 < Aa.length; Ba += 2) {
var Ca = Aa[Ba], Da = Aa[Ba + 1];
function seg(Na, Oa) { if (Oa - Na < 1e-9 && !(fa.dash && Oa === Na)) return; pa.push({ t: "LINE", camada: ea, p: [ka * ya + ia * Na, la * ya + ja * Na, ka * ya + ia * Oa, la * ya + ja * Oa] }); }
if (!(wa > 1e-9)) { seg(Ca, Da); continue; }
var Ea = Math.floor((Ca - za) / wa) - 1, Fa = 0;
for (var Ga = Ea; Fa < 100000; Ga++, Fa++) {
var Ha = za + Ga * wa; if (Ha > Da) break;
var Ia = Ha;
for (var Ja = 0; Ja < va.length; Ja++) {
var Ka = Math.abs(va[Ja]);
if (va[Ja] >= 0) { var La = Math.max(Ia, Ca), Ma = Math.min(Ia + Ka, Da); if (Ka === 0) { if (Ia >= Ca && Ia <= Da) seg(Ia, Ia + 0.05 * ga); } else if (Ma > La) seg(La, Ma); }
Ia += Ka;
}
}
}
}
return pa;
}
function M(da) {
if (da.t !== "TEXT" || (!da.centro && !da.direita)) return da;
var ea = a.SvgPdf; if (!ea && typeof require === "function") { try { ea = require("./svgpdf.js"); } catch (ja) { ea = null; } }
var fa = ea && ea.largura ? ea.largura(String(da.s == null ? "" : da.s), da.h / 0.716, false) : String(da.s == null ? "" : da.s).length * da.h * 0.85;
if (da.est === "RA-VERDANA") fa *= 1.14;
var ga = da.direita ? 1 : 0.5, ha = (+da.ang || 0) * Math.PI / 180, ia = {};
Object.keys(da).forEach(function (ja) { ia[ja] = da[ja]; });
ia.x = da.x - ga * fa * Math.cos(ha); ia.y = da.y - ga * fa * Math.sin(ha); ia.centro = false; ia.direita = false;
return ia;
}
function N(da, ea) {
var fa = !!(ea && ea.hachuraGeometria);
function ga(ia) {
var ja = [];
(ia || []).forEach(function (ka) {
if (ka.t === "TEXT") { ja.push(M(ka)); return; }
if (ka.t === "SOLID" && ka.cor && ka.reserva === 255) return;
if (ka.t === "SOLID" && ka.cor && ka.reserva != null && ka.aci == null) { var la = {}; Object.keys(ka).forEach(function (oa) { la[oa] = ka[oa]; }); la.aci = ka.reserva; delete la.cor; ja.push(la); return; }
if (ka.t !== "HATCH" || !fa) { ja.push(ka); return; }
var ma;
if (!ka.solido && ka.padrao && o[ka.padrao]) {
ma = []; o[ka.padrao].fam.forEach(function (oa) { L(ka.lacos, ka.camada, oa, +ka.espaco || 3.175).forEach(function (pa) { ma.push(pa); }); });
} else ma = ka.solido ? J(ka.lacos, ka.camada) : K(ka.lacos, ka.camada, ka.espaco);
ma.forEach(function (oa) { if (ka.cor) oa.cor = ka.cor; if (ka.aci != null) oa.aci = ka.aci; });
for (var na = 0; na < ma.length; na++) ja.push(ma[na]);
});
return ja;
}
var ha = {}; Object.keys(da).forEach(function (ia) { ha[ia] = da[ia]; });
ha.entidades = ga(da.entidades);
ha.blocos = (da.blocos || []).map(function (ia) { var ja = {}; Object.keys(ia).forEach(function (ka) { ja[ka] = ia[ka]; }); ja.ents = ga(ia.ents); return ja; });
ha.layouts = (da.layouts || []).map(function (ia) { var ja = {}; Object.keys(ia).forEach(function (ka) { ja[ka] = ia[ka]; }); ja.ents = ga(ia.ents); return ja; });
return ha;
}
function O(da) { return N(da, { hachuraGeometria: true }); }
function P(da, ea, fa, ga, ha, ia) {
var ja = -ia * Math.PI / 180, ka = Math.cos(ja), la = Math.sin(ja);
function ma(qa, ra) { var sa = qa - ga, ta = ra - ha; return [ga + sa * ka - ta * la, ha + sa * la + ta * ka]; }
function na(qa) {
if (qa.t === "LINE") { var ra = ma(qa.p[0], qa.p[1]), sa = ma(qa.p[2], qa.p[3]); qa.p = [ra[0], ra[1], sa[0], sa[1]]; }
else if (qa.t === "LWPOLYLINE") qa.pts = qa.pts.map(function (wa) { return ma(wa[0], wa[1]); });
else if (qa.t === "CIRCLE") { var ta = ma(qa.x, qa.y); qa.x = ta[0]; qa.y = ta[1]; }
else if (qa.t === "ARC") { var ua = ma(qa.x, qa.y); qa.x = ua[0]; qa.y = ua[1]; qa.a0 = (qa.a0 - ia + 720) % 360; qa.a1 = (qa.a1 - ia + 720) % 360; }
else if (qa.t === "TEXT") { var va = ma(qa.x, qa.y); qa.x = va[0]; qa.y = va[1]; qa.ang = (((+qa.ang || 0) - ia) % 360 + 360) % 360; }
else if (qa.t === "DIMENSION") { qa.p1 = ma(qa.p1[0], qa.p1[1]); qa.p2 = ma(qa.p2[0], qa.p2[1]); qa.pl = ma(qa.pl[0], qa.pl[1]); qa.ang = (((+qa.ang || 0) - ia) % 360 + 360) % 360; }
else if (qa.t === "HATCH") qa.lacos = (qa.lacos || []).map(function (wa) { return (wa || []).map(function (xa) { return ma(xa[0], xa[1]); }); });
}
for (var oa = ea; oa < da.entidades.length; oa++) na(da.entidades[oa]);
for (var pa = fa; pa < da.blocos.length; pa++) (da.blocos[pa].ents || []).forEach(na);
}
function Q(da, ea, fa, ga, ha) {
ha = ha || {};
var ia = fa.papel, ja = n({ unidade: "mm" }), ka = a.Prancha, la = c().media;
ja.escala = 1;
function ma(ua) { return ia.h - ua; }
var na = S(ja, fa), oa = ja.camada("FOLHA-CARIMBO", 0.25), pa = ja.camada("FOLHA-CARIMBO-TEXTO", 0.18), qa = ja.camada("FOLHA-PAPEL", 0.13);
function ra(ua, va, wa, xa, ya) { ja.poli(ua, [[va, ma(wa)], [va + xa, ma(wa)], [va + xa, ma(wa + ya)], [va, ma(wa + ya)]], true); }
ra(qa, 0, 0, ia.w, ia.h);
ra(na, fa.moldura.x, fa.moldura.y, fa.moldura.w, fa.moldura.h);
var sa = ja.camada("FOLHA-TITULO-VISTA", la.marca), ta = ja.camada("FOLHA-TITULO-VISTA-TEXTO", la.cota);
(ea.blocos || []).forEach(function (ua) {
if (ua.tipo !== "viewport") return;
var va = ga && ((ua.escalaPropria && ga[ua.vistaId + "@" + ua.escala]) || ga[ua.vistaId]);
if (!va || !va.dados) { ja.avisos.push("vista " + (ua.tituloVista || ua.vistaId) + " sem desenho"); return; }
var wa = +ua.escala || 50, xa = 1000 / wa, ya = ua.recorte ? { x: ua.recorte.x0, y: ua.recorte.y0, w: ua.recorte.x1 - ua.recorte.x0, h: ua.recorte.y1 - ua.recorte.y0 } : va.vb;
var za = ua.rot === 90 || ua.rot === 180 || ua.rot === 270 ? ua.rot : 0, Aa = za === 90 || za === 270, Ba = Aa ? ua.h : ua.w, Ca = Aa ? ua.w : ua.h, Da = ua.x + ua.w / 2 - Ba / 2, Ea = ua.y + ua.h / 2 - Ca / 2, Fa = ja.entidades.length, Ga = ja.blocos.length;
var Ha = Math.min(Ba / (ya.w * xa), Ca / (ya.h * xa)), Ia = xa * Ha, Ja = Da + (Ba - ya.w * Ia) / 2, Ka = Ea + (Ca - ya.h * Ia) / 2;
var La = { pt: function (Ya, Za) { return [Ja + (Ya - ya.x) * Ia, ma(Ka + (Za - ya.y) * Ia)]; }, s: Ia };
var Ma = {}; Object.keys(va.estilo || {}).forEach(function (Ya) { Ma[Ya] = va.estilo[Ya]; }); Ma.escala = wa; Ma.titulo = false;
var Na = a.Desenho2D.normEstilo(Ma);
var Oa = ja.estiloCota("RA folha 1-" + wa, { escala: 1, fator: 1 / Ia, texto: Na.textoCota, casas: Na.unidade === "m" ? Na.casas : 0, traco: 1.6 });
var Pa = fa.moldura, Qa = za ? Da : Math.max(ua.x, Pa.x), Ra = za ? Da + Ba : Math.min(ua.x + ua.w, Pa.x + Pa.w), Sa = za ? Ea : Math.max(ua.y, Pa.y), Ta = za ? Ea + Ca : Math.min(ua.y + ua.h, Pa.y + Pa.h);
if (Ra - Qa < 1 || Ta - Sa < 1) { ja.avisos.push("vista " + (ua.tituloVista || ua.vistaId) + " fora da folha"); return; }
H(va.dados, Na, { doc: ja, xf: La, recorte: { x0: Qa, x1: Ra, y0: ma(Ta), y1: ma(Sa) }, estiloCota: Oa, svg: va.svgSemTitulo });
if (za) P(ja, Fa, Ga, ua.x + ua.w / 2, ma(ua.y + ua.h / 2), za);
if (ua.mostrarTitulo !== false && ua.y + ua.h + 10 <= fa.moldura.y + fa.moldura.h) {
var Ua = ua.y + ua.h + 6, Va = 4;
ja.circulo(sa, ua.x + Va, ma(Ua), Va);
var Wa = fa.norma ? 2.5 : 0;
ja.texto(ta, ua.x + Va, ma(Ua) - 1.2, Math.max(Wa, 2.2), ua.numeroDetalhe || "", 0, true);
var Xa = String(ua.tituloVista || "").toUpperCase();
ja.texto(ta, ua.x + 2 * Va + 2, ma(Ua) + 0.6, Math.max(Wa, 3.5 * 0.7), Xa, 0, false);
ja.linha(sa, ua.x + 2 * Va, ma(Ua), ua.x + Math.max(2 * Va + 40, Math.min(ua.w, 2 * Va + 4 + Xa.length * 2.1)), ma(Ua));
ja.texto(ta, ua.x + 2 * Va + 2, ma(Ua) - 3.6, Math.max(Wa, 2.5 * 0.7), "ESC 1:" + wa, 0, false);
}
});
U(ja, da, ea, fa, ha, ma, oa, pa, na);
return ja;
}
function R(da, ea, fa, ga, ha, ia) {
ia = ia || {};
var ja = ga.papel, ka = c().media, la = ga.moldura, ma = ia.modelo || (ia.modelo = { x: 0, topo: 0, altLinha: 0 });
function na(Ba) { return ja.h - Ba; }
var oa = String(ia.nome || fa.numero || ("F" + fa.n));
var pa = da.layout(oa, ja.w, ja.h, { papel: ia.papelNome ? ia.papelNome(ja.w, ja.h) : "", ctb: ia.ctbNome, camadaVp: "DEFPOINTS" });
var qa = { nome: oa, w: ja.w, h: ja.h, papel: pa.opts.papel, viewports: [], formato: fa.formato || "", titulo: fa.conteudo || "" };
var ra = S(da, ga), sa = da.camada("FOLHA-CARIMBO", 0.25), ta = da.camada("FOLHA-CARIMBO-TEXTO", 0.18);
var ua = da.camada("FOLHA-TITULO-VISTA", ka.marca), va = da.camada("FOLHA-TITULO-VISTA-TEXTO", ka.cota);
var wa = [];
(fa.blocos || []).forEach(function (Ba) {
if (Ba.tipo !== "viewport") return;
var Ca = ha && ((Ba.escalaPropria && ha[Ba.vistaId + "@" + Ba.escala]) || ha[Ba.vistaId]);
if (!Ca || !Ca.dados) { da.avisos.push("vista " + (Ba.tituloVista || Ba.vistaId) + " sem desenho"); return; }
if (Ba.rot) da.avisos.push(oa + ": a vista \"" + (Ba.tituloVista || Ba.vistaId) + "\" está girada " + Ba.rot + "° na folha; no arquivo CAD único a viewport sai SEM o giro (pendência: o DXF da folha e o PDF saem girados).");
var Da = +Ba.escala || 50, Ea = 1000 / Da, Fa = Ba.recorte ? { x: Ba.recorte.x0, y: Ba.recorte.y0, w: Ba.recorte.x1 - Ba.recorte.x0, h: Ba.recorte.y1 - Ba.recorte.y0 } : Ca.vb;
var Ga = Math.max(Ba.x, la.x), Ha = Math.min(Ba.x + Ba.w, la.x + la.w), Ia = Math.max(Ba.y, la.y), Ja = Math.min(Ba.y + Ba.h, la.y + la.h);
if (Ha - Ga < 1 || Ja - Ia < 1) { da.avisos.push("vista " + (Ba.tituloVista || Ba.vistaId) + " fora da folha"); return; }
wa.push({ b: Ba, v: Ca, esc: Da, f: Ea, vb: Fa, caixa: [Ga, Ia, Ha, Ja] });
});
var xa = ma.x = 0, ya = ma.topo, za = 0, Aa = 5;
wa.forEach(function (Ba) {
Ba.mx0 = xa; Ba.my0 = ya - Ba.vb.h; xa += Ba.vb.w + Aa; if (Ba.vb.h > za) za = Ba.vb.h;
var Ca = {}; Object.keys(Ba.v.estilo || {}).forEach(function (Ha) { Ca[Ha] = Ba.v.estilo[Ha]; }); Ca.escala = Ba.esc; Ca.titulo = false;
var Da = a.Desenho2D.normEstilo(Ca);
var Ea = { pt: function (Ha, Ia) { return [Ba.mx0 + (Ha - Ba.vb.x), Ba.my0 + (Ba.vb.y + Ba.vb.h - Ia)]; }, s: 1 };
var Fa = { x0: Ba.mx0, x1: Ba.mx0 + Ba.vb.w, y0: Ba.my0, y1: Ba.my0 + Ba.vb.h };
var Ga = da.entidades.length;
H(Ba.v.dados, Da, { doc: da, xf: Ea, recorte: Fa, svg: Ba.v.svgSemTitulo });
da.texto(da.camada("DEFPOINTS"), Ba.mx0, Ba.my0 + Ba.vb.h + 0.6, Math.max(0.3, 4 * Ba.esc / 1000), oa + " | " + (Ba.b.tituloVista || Ba.b.vistaId) + " | 1:" + Ba.esc, 0, false);
da.poli("DEFPOINTS", [[Fa.x0 - 0.3, Fa.y0 - 0.3], [Fa.x1 + 0.3, Fa.y0 - 0.3], [Fa.x1 + 0.3, Fa.y1 + 0.3], [Fa.x0 - 0.3, Fa.y1 + 0.3]], true);
Ba.nEnts = da.entidades.length - Ga;
});
ma.topo = ya - (za || 0) - (wa.length ? 14 : 0);
da.paper(pa, function () {
da.poli(ra, [[la.x, na(la.y)], [la.x + la.w, na(la.y)], [la.x + la.w, na(la.y + la.h)], [la.x, na(la.y + la.h)]], true);
wa.forEach(function (Ba) {
var Ca = Ba.b;
if (Ca.mostrarTitulo !== false && Ca.y + Ca.h + 10 <= la.y + la.h) {
var Da = Ca.y + Ca.h + 6, Ea = 4;
da.circulo(ua, Ca.x + Ea, na(Da), Ea);
var Fa = ga.norma ? 2.5 : 0;
da.texto(va, Ca.x + Ea, na(Da) - 1.2, Math.max(Fa, 2.2), Ca.numeroDetalhe || "", 0, true);
var Ga = String(Ca.tituloVista || "").toUpperCase();
da.texto(va, Ca.x + 2 * Ea + 2, na(Da) + 0.6, Math.max(Fa, 3.5 * 0.7), Ga, 0, false);
da.linha(ua, Ca.x + 2 * Ea, na(Da), Ca.x + Math.max(2 * Ea + 40, Math.min(Ca.w, 2 * Ea + 4 + Ga.length * 2.1)), na(Da));
da.texto(va, Ca.x + 2 * Ea + 2, na(Da) - 3.6, Math.max(Fa, 2.5 * 0.7), "ESC 1:" + Ba.esc, 0, false);
}
});
U(da, ea, fa, ga, ia, na, sa, ta, ra);
});
wa.forEach(function (Ba) {
var Ca = Ba.b, Da = Ba.f, Ea = Ca.x + (Ca.w - Ba.vb.w * Da) / 2, Fa = Ca.y + (Ca.h - Ba.vb.h * Da) / 2;
var Ga = Math.max(Ba.caixa[0], Ea), Ha = Math.min(Ba.caixa[2], Ea + Ba.vb.w * Da), Ia = Math.max(Ba.caixa[1], Fa), Ja = Math.min(Ba.caixa[3], Fa + Ba.vb.h * Da);
if (Ha - Ga < 1 || Ja - Ia < 1) { da.avisos.push("vista " + (Ca.tituloVista || Ca.vistaId) + " sem área visível na folha"); return; }
if (Ca.w < Ba.vb.w * Da - 0.5 || Ca.h < Ba.vb.h * Da - 0.5) da.avisos.push(oa + ": a vista \"" + (Ca.tituloVista || Ca.vistaId) + "\" não cabe no quadro em 1:" + Ba.esc + " (a viewport recorta o excedente)");
var Ka = (Ga + Ha) / 2, La = (Ia + Ja) / 2, Ma = Ja - Ia;
var Na = Ba.mx0 + (Ka - Ea) / Da, Oa = Ba.my0 + Ba.vb.h - (La - Fa) / Da;
var Pa = da.viewport(pa, Ka, na(La), Ha - Ga, Ma, Na, Oa, Ma * Ba.esc / 1000, { travada: true });
Pa.id = qa.viewports.length + 2;
qa.viewports.push({ vista: Ca.tituloVista || Ca.vistaId, escala: Ba.esc, w: Ha - Ga, h: Ma, altura: Ma * Ba.esc / 1000, mx: Na, my: Oa, entidades: Ba.nEnts });
});
return qa;
}
function S(da, ea) { return ea.norma && ea.linhaQuadro > 0.7 ? da.camada("FOLHA-MOLDURA-1", ea.linhaQuadro) : da.camada("FOLHA-MOLDURA", 0.70); }
function T(da, ea, fa, ga, ha, ia) {
var ja = a.FolhaNorma; if (!ja || !ga.norma) return;
var ka = ja.elementos(ea, fa, ga, { empresa: ha.empresa });
ka.linhas.forEach(function (la) {
var ma = da.camada(la.c + (la.e === 0.35 && la.c === "FOLHA-QR" ? "-LINHA" : ""), la.e, la.tr ? "TRACEJADO" : null, la.tr ? 8 : 7);
da.linha(ma, la.x1, ia(la.y1), la.x2, ia(la.y2));
});
ka.textos.forEach(function (la) { da.texto(da.camada(la.c + "-TEXTO", 0.25, null, la.cor === "#111" ? 7 : 8), la.x, ia(la.y), la.h, la.s, 0, la.al === "C"); });
if (ka.qr) Z(da, "FOLHA-QR", ja.rasterQr(ka.qr), ka.qr.x, ka.qr.y, ka.qr.tam, ka.qr.tam, ia);
ka.avisos.forEach(function (la) { if (da.avisos.indexOf(la) < 0) da.avisos.push(la); });
}
function U(da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = a.Prancha;
function na(ra, sa, ta, ua, va) { da.poli(ra, [[sa, ia(ta)], [sa + ua, ia(ta)], [sa + ua, ia(ta + va)], [sa, ia(ta + va)]], true); }
(fa.blocos || []).forEach(function (ra) {
if (ra.tipo === "viewport") return;
if (ra.tipo === "texto") {
var sa = ma && ma.camposDoTexto ? ma.camposDoTexto(ea, fa, ha.projeto, ha.empresa) : null, ta = ga.norma ? Math.max(2.5, +ra.alt || 0) : ra.alt, ua = ta > 0 ? ta : 2.0, va = ta > 0 ? ta / 0.716 * 1.3 : 3.6;
var wa = ra.cor ? da.camada("FOLHA-TEXTO-C" + W(ra.cor), 0.18, null, W(ra.cor)) : ka;
(ra.linhas || []).forEach(function (xa, ya) {
if (sa && ma.autotexto) xa = ma.autotexto(xa, sa);
var za = ra.x; if (ra.alinh === "centro") za = ra.x + ra.w / 2; else if (ra.alinh === "direita") za = ra.x + ra.w - String(xa).length * ua * 0.85;
da.texto(wa, za, ia(ra.y + (ta > 0 ? ta / 0.716 + ya * va : 3 + ya * va)), ua, xa, 0, ra.alinh === "centro");
});
return;
}
if (ra.tipo === "tabela") { _(da, ja, ka, ra, ia, ga.norma); return; }
if (ra.tipo === "desenho") { X(da, ra, ia, ka, ha, ga.norma); return; }
na(ja, ra.x, ra.y, ra.w, ra.h);
da.texto(ka, ra.x + ra.w / 2, ia(ra.y + ra.h / 2), ga.norma ? 2.5 : 2.2, (ra.tipo === "vista" ? "Vista 3D: " : "Imagem: ") + (ra.titulo || "") + " (no PDF)", 0, true);
if (ra.titulo) da.texto(ka, ra.x, ia(ra.y + ra.h + 5), 3.0, ra.titulo, 0, false);
});
var oa = ga.coluna, pa = ga.carimbo;
if (ga.norma && ga.qr && ga.qr.faixaY !== undefined) pa = { y: ga.qr.faixaY };
if (ga.semColuna && ga.notas) { oa = ga.notas; pa = { y: oa.y + oa.h }; }
if (!ga.semColuna) da.linha(la, oa.x, ia(oa.y), oa.x, ia(oa.y + oa.h));
var qa = oa.y + 6;
(ea.coluna || []).forEach(function (ra) {
da.texto(ka, oa.x + 3, ia(qa), ga.norma ? 2.5 : 2.2, ra.titulo, 0, false); qa += ga.norma ? 4.8 : 4.2;
(ra.itens || []).forEach(function (sa) { if (qa < pa.y - 4) { da.texto(ka, oa.x + 5, ia(qa), ga.norma ? 2.5 : 1.8, "- " + sa, 0, false); qa += ga.norma ? 4.4 : 3.4; } });
qa += 2;
});
T(da, ea, fa, ga, ha, ia);
if (ma && ma.modeloCarimbo && ma.modeloCarimbo(ea) === "RA" && ma.carimboRA) $(da, ea, fa, ga, ha, ia);
else aa(da, la, ja, ka, ea, fa, ga, ha.projeto, ia);
}
var V = [["#000000", 7], ["#ff0000", 1], ["#ffff00", 2], ["#00ff00", 3], ["#00ffff", 4], ["#0000ff", 5], ["#ff00ff", 6], ["#808080", 8]];
function W(da) {
var ea = String(da || "#000000"), fa = parseInt(ea.slice(1, 3), 16), ga = parseInt(ea.slice(3, 5), 16), ha = parseInt(ea.slice(5, 7), 16), ia = 7, ja = 1e9;
V.forEach(function (ka) { var la = ka[0], ma = Math.pow(fa - parseInt(la.slice(1, 3), 16), 2) + Math.pow(ga - parseInt(la.slice(3, 5), 16), 2) + Math.pow(ha - parseInt(la.slice(5, 7), 16), 2); if (ma < ja) { ja = ma; ia = ka[1]; } });
return ia;
}
function X(da, ea, fa, ga, ha, ia) {
var ja = a.FolhaDesenho; if (!ja) return;
var ka = ea.esp || 0.25, la = W(ea.cor), ma = "FOLHA-DESENHO-" + String(ka).replace(".", "_") + "-C" + la, na = da.camada(ma, ka, null, la);
ja.primitivas(ea).forEach(function (pa) {
var qa = null, ra = na, sa = la;
if (pa.so === "encaixe") return;
var ta = pa.cor && pa.t !== "texto" ? W(pa.cor) : la;
if ((pa.esp && pa.esp !== ka) || ta !== la) ra = da.camada("FOLHA-DESENHO-" + String(pa.esp || ka).replace(".", "_") + "-C" + ta, pa.esp || ka, null, ta);
if (pa.preench && pa.pts && !pa.semDxf) da.hachura(ra, [pa.pts.map(function (Ba) { return [Ba[0], fa(Ba[1])]; })], null, true, { cor: pa.preench, aci: W(pa.preench) });
if (pa.t === "linha") qa = da.linha(ra, pa.p[0], fa(pa.p[1]), pa.p[2], fa(pa.p[3]));
else if (pa.t === "poli") { if (!pa.semTraco) qa = da.poli(ra, pa.pts.map(function (Ba) { return [Ba[0], fa(Ba[1])]; }), pa.fechada); }
else if (pa.t === "circulo") { qa = da.circulo(ra, pa.x, fa(pa.y), pa.r); if (pa.cheio && pa.r > 0) { var ua = []; for (var va = 0; va < 8; va++) ua.push([pa.x + pa.r * Math.cos(va * Math.PI / 4), fa(pa.y) + pa.r * Math.sin(va * Math.PI / 4)]); da.hachura(ra, [ua], null, true); } }
else if (pa.t === "arco") qa = da.arco(ra, pa.x, fa(pa.y), pa.r, pa.a0, pa.a1);
else if (pa.t === "texto") {
var wa = ia ? Math.max(2.5, pa.h * 0.7) : pa.h * 0.7, xa = pa.ang || 0, ya = pa.x, za = fa(pa.y), Aa = pa.ancora !== "end" ? 0 : a.SvgPdf && a.SvgPdf.largura ? a.SvgPdf.largura(String(pa.s), pa.h, !!pa.negrito) : String(pa.s).length * wa * 0.85;
if (Aa) { ya -= Aa * Math.cos(xa * Math.PI / 180); za -= Aa * Math.sin(xa * Math.PI / 180); }
da.texto(pa.cor ? da.camada("FOLHA-TEXTO-C" + W(pa.cor), 0.18, null, W(pa.cor)) : ga, ya, za, wa, pa.s, xa, pa.ancora ? pa.ancora === "middle" : pa.centro);
}
if (qa && ((ea.trac && pa.trac !== false && !pa.motivo) || pa.dash)) qa.lt = "TRACEJADO";
});
if (ea.forma === "imagem") {
var oa = ea._raster || (ha && ha.rasters && ha.rasters[ea.chave]);
if (!Z(da, "RA-FOLHA-IMAGEM", oa, ea.x, ea.y, ea.w, ea.h, fa)) {
da.texto(ga, ea.x + ea.w / 2, fa(ea.y + ea.h / 2), 2.2, "Imagem/logo (no PDF)", 0, true);
if (da.avisos.indexOf("Imagem/logo da folha nao vai para o DXF (so no PDF).") < 0) da.avisos.push("Imagem/logo da folha nao vai para o DXF (so no PDF).");
}
}
}
function Y(da, ea, fa) {
var ga = a.DxfRaster, ha = 2166136261 >>> 0, ia;
var ja = fa.retangulos, ka;
for (ka = 0; ka < ja.length; ka++) { var la = ja[ka], ma = [la.x, la.y, la.w, la.h, la.rgb]; for (ia = 0; ia < 5; ia++) { ha = (ha ^ (ma[ia] & 0xFFFF)) >>> 0; ha = Math.imul ? (Math.imul(ha, 16777619) >>> 0) : (((ha * 16777619) % 4294967296) >>> 0); } }
var na = ea === "RA-CARIMBO-LOGO" ? "RA_LOGO_" : "RA_IMAGEM_", oa = ha.toString(16).toUpperCase(); while (oa.length < 8) oa = "0" + oa;
var pa = na + oa + "_" + fa.w + "X" + fa.h + "_" + ja.length;
da._blocosRaster = da._blocosRaster || {};
if (!da._blocosRaster[pa]) {
da._blocosRaster[pa] = 1;
da.camada(ea);
var qa = ga.solidos(fa, 0, 0, fa.w, fa.h, function (ra) { return fa.h - ra; }).map(function (ra) {
var sa = ra.rgb.toString(16); while (sa.length < 6) sa = "0" + sa;
return { t: "SOLID", camada: ea, q: ra.q, cor: "#" + sa, reserva: ga.aci256(ra.rgb) };
});
da.blocos.push({ nome: pa, ents: qa, nomeado: true });
}
return pa;
}
function Z(da, ea, fa, ga, ha, ia, ja, ka) {
var la = a.DxfRaster;
if (!la || !fa || fa.ok === false || !fa.retangulos || !fa.retangulos.length || !(ia > 0) || !(ja > 0)) return false;
if (!da.specs[m(ea)]) da.especificar(ea, 0.18, null, 7);
var ma = la.encaixar(fa, ga, ha, ia, ja), na = Y(da, ea, fa);
da.add({ t: "INSERT", camada: ea, bloco: na, x: ma.ox, y: ka(ma.oy + fa.h * ma.s), s: ma.s });
return true;
}
function _(da, ea, fa, ga, ha, ia) {
var ja = ia ? a.FolhaLetra || (typeof require === "function" ? require("./folhaletra.js") : null) : null, ka = a.Prancha;
if (ja && ka && ka.colunasTabela) {
var la = ja.tabela(ga, ga.w, ka.colunasTabela), ma = ga.y;
la.linhas.forEach(function (ta) {
var ua = ga.x;
ta.cels.forEach(function (va, wa) {
var xa = la.cws[wa]; da.poli(ea, [[ua, ha(ma)], [ua + xa, ha(ma)], [ua + xa, ha(ma + ta.h)], [ua, ha(ma + ta.h)]], true);
va.forEach(function (ya, za) { if (ya) da.texto(fa, ua + xa / 2, ha(ma + (ta.h - (va.length - 1) * la.passo) / 2 + 1.25 + za * la.passo), 2.5, ya, 0, true); }); ua += xa;
});
ma += ta.h;
});
if (ga.titulo) da.texto(fa, ga.x, ha(ga.y - 2), 2.5, ga.titulo, 0, false);
return;
}
var na = ga.cabecalho || [], oa = ga.linhas || [], pa = Math.max(1, na.length || (oa[0] || []).length), qa = 5, ra = ga.w / pa;
var sa = [na].concat(oa);
sa.forEach(function (ta, ua) {
var va = ga.y + ua * qa;
da.poli(ea, [[ga.x, ha(va)], [ga.x + ga.w, ha(va)], [ga.x + ga.w, ha(va + qa)], [ga.x, ha(va + qa)]], true);
(ta || []).forEach(function (wa, xa) { if (xa) da.linha(ea, ga.x + xa * ra, ha(va), ga.x + xa * ra, ha(va + qa)); da.texto(fa, ga.x + xa * ra + ra / 2, ha(va + qa - 1.5), 1.8, wa, 0, true); });
});
if (ga.titulo) da.texto(fa, ga.x, ha(ga.y - 2), 2.5, ga.titulo, 0, false);
}
function $(da, ea, fa, ga, ha, ia) {
var ja = a.Prancha, ka = ea.carimbo || {};
var la = (ka.logos || []).length || (ha.logo ? 1 : 0);
var ma = ha.logoRasters || (ha.logoRaster ? [ha.logoRaster] : []);
if (!la && ma.length) la = ma.length;
var na = ja.carimboRA(ea, fa, ha.projeto, ha.empresa, ga, { logos: la }), oa = ja.CAMADAS_CARIMBO_RA;
Object.keys(oa).forEach(function (ra) { da.especificar(ra, oa[ra][1], null, oa[ra][0]); });
function pa(ra) { return na.x + ra; }
function qa(ra) { return ia(na.y + ra); }
na.retangulos.forEach(function (ra) { da.poli(ra.camada, [[pa(ra.x), qa(ra.y)], [pa(ra.x + ra.w), qa(ra.y)], [pa(ra.x + ra.w), qa(ra.y + ra.h)], [pa(ra.x), qa(ra.y + ra.h)]], true); });
na.linhas.forEach(function (ra) { da.linha(ra.camada, pa(ra.x1), qa(ra.y1), pa(ra.x2), qa(ra.y2)); });
na.logos.forEach(function (ra, sa) {
if (Z(da, "RA-CARIMBO-LOGO", ma[sa], na.x + ra.x, na.y + ra.y, ra.w, ra.h, ia)) return;
da.texto("RA-CARIMBO-LOGO", pa(ra.x + ra.w / 2), qa(ra.y + ra.h / 2) - 1.25 * na.k, 2.5 * na.k, "[LOGO]", 0, true);
});
na.textos.forEach(function (ra) { da.texto(ra.camada, pa(ra.x), qa(ra.y), ra.h, ra.s, 0, ra.al === "C"); });
return na;
}
function aa(da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = ja.carimbo, na = a.Prancha, oa = (na && na.carimboResolvido ? na.carimboResolvido(ha) : ha.carimbo) || {};
var pa = na && na.parametrosFolha ? na.mapaParametros(ha, ia, ka) : {};
function qa(Na, Oa) { return pa[Na] != null && pa[Na] !== "" ? pa[Na] : (Oa || ""); }
da.poli(ea, [[ma.x, la(ma.y)], [ma.x + ma.w, la(ma.y)], [ma.x + ma.w, la(ma.y + ma.h)], [ma.x, la(ma.y + ma.h)]], true);
var ra = na && na.revisoesNaFolha ? na.revisoesNaFolha(ia, ka).slice(-3).map(function (Na) { return [Na.numero, Na.descricao, Na.data]; }) : [];
if (!ra.length) ra = (oa.revisoes || []).slice(-3);
var sa = ma.y, ta = ma.h, ua = Math.max(3.5, ta * 0.045);
function va(Na) { var Oa = sa; sa += Na; da.linha(fa, ma.x, la(sa), ma.x + ma.w, la(sa)); return Oa; }
function wa(Na, Oa, Pa) { da.texto(ga, Na, la(Oa + 2.2), 1.4, Pa, 0, false); }
function xa(Na, Oa, Pa, Qa, Ra) { da.texto(ga, Na, la(Oa + 2.2 + (Qa || 2.2) + 0.8), Qa || 2.2, Pa, 0, !!Ra); }
if (ra.length) {
var ya = va(ua); da.texto(ga, ma.x + 2, la(ya + ua - 1), 1.6, "REV", 0, false); da.texto(ga, ma.x + ma.w * 0.12, la(ya + ua - 1), 1.6, "DESCRIÇÃO", 0, false); da.texto(ga, ma.x + ma.w * 0.82, la(ya + ua - 1), 1.6, "DATA", 0, false);
ra.forEach(function (Na) { var Oa = va(ua); da.texto(ga, ma.x + 2, la(Oa + ua - 1), 1.6, Na[0], 0, false); da.texto(ga, ma.x + ma.w * 0.12, la(Oa + ua - 1), 1.6, Na[1], 0, false); da.texto(ga, ma.x + ma.w * 0.82, la(Oa + ua - 1), 1.6, Na[2], 0, false); });
}
var za = va(ta * 0.16); da.texto(ga, ma.x + ma.w / 2, la(za + ta * 0.1), 3.2, oa.empresa || "", 0, true);
var Aa = va(7); da.texto(ga, ma.x + ma.w / 2, la(Aa + 5), 2.6, oa.obra || ha.nome, 0, true);
var Ba = va(9); wa(ma.x + 2, Ba, "CONTEÚDO DA PRANCHA"); da.texto(ga, ma.x + ma.w / 2, la(Ba + 7.5), 2.6, qa("SHEET_NAME", ia.conteudo || ha.nome), 0, true);
var Ca = !!(ia.projetadoPor || ia.desenhadoPor || ia.verificadoPor || ia.aprovadoPor), Da = 12;
var Ea = Math.max(10, ma.y + ma.h - sa - Da - (Ca ? 7 : 0));
var Fa = va(Ea); wa(ma.x + 2, Fa, "RESPONS\u00C1VEL T\u00C9CNICO"); xa(ma.x + 2, Fa, (oa.responsavel || "") + (oa.registro ? " - " + oa.registro : ""));
if (oa.contratante) da.texto(ga, ma.x + 2, la(Fa + 9.2), 1.8, "CONTRATANTE: " + oa.contratante, 0, false);
if (oa.proprietario) da.texto(ga, ma.x + 2, la(Fa + 12.4), 1.8, "PROPRIET\u00C1RIO: " + oa.proprietario, 0, false);
if (oa.local) da.texto(ga, ma.x + 2, la(Fa + 15.6), 1.8, "LOCAL: " + oa.local, 0, false);
if (Ca) {
var Ga = [["PROJETO", qa("SHEET_DESIGNED_BY")], ["DESENHO", qa("SHEET_DRAWN_BY")], ["VERIFICA\u00C7\u00C3O", qa("SHEET_CHECKED_BY")], ["APROVA\u00C7\u00C3O", qa("SHEET_APPROVED_BY")]];
var Ha = va(7), Ia = ma.w / 4;
Ga.forEach(function (Na, Oa) { if (Oa) da.linha(fa, ma.x + Oa * Ia, la(Ha), ma.x + Oa * Ia, la(Ha + 7)); wa(ma.x + Oa * Ia + 1, Ha, Na[0]); da.texto(ga, ma.x + Oa * Ia + 1, la(Ha + 5.8), 1.8, Na[1], 0, false); });
}
var Ja = sa;
var Ka = [["DATA", qa("SHEET_ISSUE_DATE", oa.data), 1], ["ESCALA", qa("SHEET_SCALE", ia.escala), 1], ["COD.", qa("SHEET_NUMBER"), 2], ["FOLHA", ("0" + ia.n).slice(-2) + "/" + ("0" + ((ha.folhas || []).length || 1)).slice(-2), 1.2]];
var La = 0; Ka.forEach(function (Na) { La += Na[2]; });
var Ma = ma.x;
Ka.forEach(function (Na, Oa) {
var Pa = ma.w * Na[2] / La;
if (Oa) da.linha(fa, Ma, la(Ja), Ma, la(Ja + Da));
wa(Ma + 1, Ja, Na[0]); da.texto(ga, Ma + Pa / 2, la(Ja + Da * 0.75), Math.min(3.5, Da * 0.32), Na[1], 0, true);
Ma += Pa;
});
}
var ba = { disponivel: false, motivo: "O DWG pelo servidor depende da licença comercial do conversor (ODA File Converter só é grátis para uso não comercial). Use o DXF: o AutoCAD abre direto e salva em DWG (Salvar como → DWG)." };
var ca = {
PENAS_PADRAO: b, CATEGORIAS: g, COR_LW: d, DWG: ba,
categoria: h, lwDe: f, txtDxf: l, novoDoc: n, escrever: u, hachurasEmGeometria: O, paraDwg: N,
daVista: H, daFolha: Q, daFolhaCad: R, recortarSeg: w, svgParaDxf: G, extensao: v
};
a.BimDxf = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
