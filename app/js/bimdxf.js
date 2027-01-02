/*RA:51bcc16197eaca5c6a981a5db6b6e426:7090f486251211f5c3f9f4f01b6c4f9c*/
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
function f(ea) {
var fa = Math.round(ea * 100), ga = e[0];
e.forEach(function (ha) { if (Math.abs(ha - fa) < Math.abs(ga - fa)) ga = ha; });
return ga;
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
function h(ea) { return g[String(ea || "").toUpperCase()] || ["ARQ-GENERICO", "medio"]; }
var i = { demolido: ["DEMOLIDO", "DEMOLIDO"], temporario: ["TEMPORARIO", "TRACO-PONTO"] };
var j = [
["d2-eixo-g", "ANOT-EIXO"], ["d2-marca", "ANOT-MARCA-CORTE"], ["d2-nivel", "ANOT-NIVEL"], ["d2-titulo", "ANOT-TITULO"],
["d2-amb-legenda", "ANOT-LEGENDA"], ["d2-ambientes", "ARQ-AMBIENTE-IDENT"], ["d2-inst", "INST-REDE"], ["d2-cad", "CAD-VINCULO"], ["d2-norte", "ANOT-NORTE"], ["d2-chao", "TER-TERRENO"],
["d2-cota", "ANOT-COTA"], ["d2-acima", "ANOT-ACIMA"], ["d2-escadas", "ANOT-ESCADA"], ["d2-bloco-planta", "ARQ-BLOCOS"], ["d2-esquadrias", "ANOT-ESQUADRIA"],
["d2-det-camada", "ARQ-PAREDE-DIVISA"], ["d2-det-nucleo", "ARQ-PAREDE-DIVISA"], ["d2-det-piso", "ARQ-PISO-CORTE"], ["d2-det-lobo", "HID-TUBULACAO-CORTE"], ["d2-det-boca", "HID-TUBULACAO-CORTE"], ["d2-det-s", "HID-TUBULACAO-CORTE"], ["d2-det-quebra", "ANOT-QUEBRA"]
];
var k = /(^| )(d2-esc-seta|d2-amb-cheio)( |$)/;
function l(ea) { var fa = Math.round((+ea || 0) * 1e6) / 1e6; if (Math.abs(fa) < 1e-9) fa = 0; return String(fa); }
function m(ea) {
var fa = "", ga = String(ea == null ? "" : ea).replace(/[\r\n]+/g, " ");
for (var ha = 0; ha < ga.length; ha++) {
var ia = ga.charCodeAt(ha);
if (ia < 32) continue;
if (ia < 128) { fa += ga.charAt(ha); continue; }
var ja = ia.toString(16).toUpperCase(); while (ja.length < 4) ja = "0" + ja;
fa += "\\U+" + ja;
}
return fa;
}
function n(ea) { return String(ea || "0").toUpperCase().replace(/[<>\/\\":;?*|=,`]/g, "-").slice(0, 120) || "0"; }
function o(ea) {
ea = ea || {};
var fa = {
unidade: ea.unidade === "mm" ? "mm" : "m",
camadas: {}, ordem: [], entidades: [], blocos: [], estilosCota: {}, avisos: [],
specs: {},
especificar: function (ga, ha, ia, ja) { ga = n(ga); this.specs[ga] = [ha, ia, ja]; return ga; },
camada: function (ga, ha, ia, ja) {
ga = n(ga);
if (!this.camadas[ga] && this.specs[ga] && ha == null) { var ka = this.specs[ga]; ha = ka[0]; ia = ka[1]; ja = ka[2]; }
if (!this.camadas[ga]) {
var la = f(ha || 0.18);
this.camadas[ga] = { nome: ga, lw: la, cor: ja || d[la] || 7, ltype: ia || "CONTINUOUS" };
this.ordem.push(ga);
}
return ga;
},
add: function (ga) { if (!this.camadas[ga.camada]) this.camada(ga.camada); this.entidades.push(ga); if (this._usadas) this._usadas[ga.camada] = 1; return ga; },
linha: function (ga, ha, ia, ja, ka) { if (Math.abs(ha - ja) < 1e-9 && Math.abs(ia - ka) < 1e-9) return null; return this.add({ t: "LINE", camada: ga, p: [ha, ia, ja, ka] }); },
poli: function (ga, ha, ia) { if (!ha || ha.length < 2) return null; return this.add({ t: "LWPOLYLINE", camada: ga, pts: ha, fechado: !!ia }); },
circulo: function (ga, ha, ia, ja) { return this.add({ t: "CIRCLE", camada: ga, x: ha, y: ia, r: ja }); },
arco: function (ga, ha, ia, ja, ka, la) { if (!(ja > 0)) return null; return this.add({ t: "ARC", camada: ga, x: ha, y: ia, r: ja, a0: ka, a1: la }); },
texto: function (ga, ha, ia, ja, ka, la, ma) { if (!String(ka || "").trim()) return null; return this.add({ t: "TEXT", camada: ga, x: ha, y: ia, h: ja, s: ka, ang: la || 0, centro: !!ma }); },
hachura: function (ga, ha, ia, ja, ka) { if (!ha || !ha.length) return null; var la = { t: "HATCH", camada: ga, lacos: ha, espaco: ia }; if (ja) la.solido = true; if (ka) { if (ka.padrao) la.padrao = ka.padrao; if (ka.cor) la.cor = ka.cor; if (ka.aci != null) la.aci = ka.aci; } return this.add(la); },
estiloCota: function (ga, ha) { this.estilosCota[ga] = ha; return ga; },
layouts: [], ltypes: {},
ltype: function (ga, ha) { if (!this.ltypes[ga]) this.ltypes[ga] = ha; return ga; },
layout: function (ga, ha, ia, ja) { var ka = { nome: ga, w: ha, h: ia, ents: [], opts: ja || {} }; if (!ka.opts.camadaVp && !this.camadas["ARQ-VIEWPORT"]) { this.camada("ARQ-VIEWPORT", 0.13, null, 7); this.camadas["ARQ-VIEWPORT"].noplot = true; this.camadas["ARQ-VIEWPORT"].lw = 0; } this.layouts.push(ka); return ka; },
paper: function (ga, ha) { var ia = this.entidades.length; ha(); this.entidades.splice(ia).forEach(function (ja) { ga.ents.push(ja); }); return ga; },
viewport: function (ga, ha, ia, ja, ka, la, ma, na, oa) { var pa = { t: "VIEWPORT", camada: (oa && oa.camada) || (ga.opts && ga.opts.camadaVp) || "ARQ-VIEWPORT", cx: ha, cy: ia, w: ja, h: ka, mx: la, my: ma, altura: na, travada: !oa || oa.travada !== false }; if (oa) { ["flags90", "st68", "circ", "alvo"].forEach(function (qa) { if (oa[qa] != null) pa[qa] = oa[qa]; }); } if (!this.camadas[pa.camada]) { this.camada(pa.camada, 0.13, null, 7); this.camadas[pa.camada].noplot = true; this.camadas[pa.camada].lw = 0; } ga.ents.push(pa); return pa; },
cota: function (ga, ha, ia, ja, ka, la, ma, na, oa) {
var pa = "*D" + (this.blocos.length + 1);
this.blocos.push({ nome: pa, ents: oa || [] });
return this.add({ t: "DIMENSION", camada: ga, estilo: ha, bloco: pa, p1: ia, p2: ja, pl: ka, ang: la || 0, valor: ma, texto: na });
}
};
fa.camada("0", 0.25, "CONTINUOUS", 7);
return fa;
}
var p = {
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
var q = { solido: "solido", cinza: "cinza", aco: "aco", alvenaria: "hachura", bloco: "cruzada", concreto: "concreto", areia: "areia", gesso: "gesso", brita: "brita", terra: "terra", madeira: "madeira", isolamento: "isolamento", telha: "telha" };
var r = { oculta: "TRACEJADO", projecao: "PROJECAO", centro: "TRACO-PONTO", eixo: "TRACO-PONTO", corte: "TRACO-PONTO", limite: "TRACO-PONTO", demolido: "DEMOLIDO" };
var s = { osb: ["WF-OSB", "wf-osb"], gesso: ["WF-GESSO", "wf-gesso"], cimenticia: ["WF-CIMENTICIA", "wf-cimenticia"], la: ["WF-LA", "wf-la"], ripa: ["WF-RIPA", "wf-ripa"], imper: ["WF-IMPERMEABILIZACAO", null], solido: ["WF-CAMADA", null] };
var t = { membrana: "WF-MEMBRANA", vapor: "WF-BARREIRA-VAPOR" };
function u(ea) { return /^guia/.test(ea) ? "WF-GUIA" : (/^(verga|peitoril|espacador)/.test(ea) ? "WF-VERGA" : "WF-MONTANTE"); }
function v(ea) {
var fa = !!(ea.layouts && ea.layouts.length);
var ga = false;
var ha = [], ia = 0x20;
function ja() { return (ia++).toString(16).toUpperCase(); }
function ka(Xa, Ya) { ha.push(String(Xa)); ha.push(String(Ya)); }
var la = "1F", ma = "1E";
var na = w(ea);
var oa = {}, pa = {};
["VPORT", "LTYPE", "LAYER", "STYLE", "VIEW", "UCS", "APPID", "DIMSTYLE", "BLOCK_RECORD"].forEach(function (Xa) { oa[Xa] = ja(); });
pa["*Model_Space"] = la; pa["*Paper_Space"] = ma;
ea.blocos.forEach(function (Xa) { pa[Xa.nome] = ja(); });
var qa = ja(), ra = ja(), sa = ja(), ta = ja();
var ua = []; ea.entidades.forEach(function () { ua.push(ja()); });
var va = ea.blocos.map(function (Xa) { return { b: ja(), e: ja(), ents: Xa.ents.map(function () { return ja(); }) }; });
var wa = { BYBLOCK: ja(), BYLAYER: ja(), CONTINUOUS: ja(), TRACEJADO: ja(), "TRACO-PONTO": ja(), PROJECAO: ja(), DEMOLIDO: ja() };
var xa = { STANDARD: ja(), "RA-ARIAL": ja() };
if (fa) xa["RA-VERDANA"] = ja();
var ya = [], za = null, Aa = null, Ba = {};
if (fa) {
za = ja(); Aa = ja();
var Ca = {};
ea.layouts.forEach(function (Xa, Ya) {
var Za = m(Xa.nome).replace(/[<>\/\\":;?*|=,`]/g, "-").slice(0, 120) || ("Layout" + (Ya + 1)), _a = Za, $a = 1;
while (Ca[_a.toUpperCase()]) { $a++; _a = Za + "-" + $a; }
Ca[_a.toUpperCase()] = 1; Xa.nomeDxf = _a;
ya.push({ lay: ja(), br: Ya === 0 ? ma : ja(), b: ja(), e: ja(), vp: ja() });
Xa.brNome = Ya === 0 ? "*Paper_Space" : "*Paper_Space" + (Ya - 1);
});
Object.keys(ea.ltypes || {}).forEach(function (Xa) { Ba[Xa] = ja(); });
}
var Da = { STANDARD: ja() }; Object.keys(ea.estilosCota).forEach(function (Xa) { Da[Xa] = ja(); });
var Ea = {}; ea.ordem.forEach(function (Xa) { Ea[Xa] = ja(); });
var Fa = ja(), Ga = ja();
ka(0, "SECTION"); ka(2, "HEADER");
ka(9, "$ACADVER"); ka(1, fa ? "AC1024" : "AC1015");
if (fa) { ka(9, "$ACADMAINTVER"); ka(70, 6); }
ka(9, "$DWGCODEPAGE"); ka(3, "ANSI_1252");
ka(9, "$INSBASE"); ka(10, 0); ka(20, 0); ka(30, 0);
ka(9, "$EXTMIN"); ka(10, l(na.x0)); ka(20, l(na.y0)); ka(30, 0);
ka(9, "$EXTMAX"); ka(10, l(na.x1)); ka(20, l(na.y1)); ka(30, 0);
ka(9, "$LIMMIN"); ka(10, l(na.x0)); ka(20, l(na.y0));
ka(9, "$LIMMAX"); ka(10, l(na.x1)); ka(20, l(na.y1));
ka(9, "$LTSCALE"); ka(40, fa ? 1 : (ea.unidade === "m" ? l((ea.escala || 50) / 1000) : 1));
ka(9, "$PSLTSCALE"); ka(70, fa ? 0 : 1);
ka(9, "$LUNITS"); ka(70, 2);
ka(9, "$LUPREC"); ka(70, ea.unidade === "m" ? 3 : 1);
ka(9, "$INSUNITS"); ka(70, ea.unidade === "m" ? 6 : 4);
ka(9, "$MEASUREMENT"); ka(70, 1);
ka(9, "$LWDISPLAY"); ka(290, fa ? 0 : 1);
ka(9, "$DIMSTYLE"); ka(2, Object.keys(ea.estilosCota)[0] || "Standard");
if (fa) { ka(9, "$PSTYLEMODE"); ka(290, 1);
ka(9, "$FILLMODE"); ka(70, 1);
ka(9, "$TILEMODE"); ka(70, 1); ka(9, "$MAXACTVP"); ka(70, 64); ka(9, "$PSVPSCALE"); ka(40, 0); }
ka(9, "$HANDSEED"); ka(5, "FFFFF");
ka(0, "ENDSEC");
ka(0, "SECTION"); ka(2, "CLASSES");
[["ACDBDICTIONARYWDFLT", "AcDbDictionaryWithDefault"], ["ACDBPLACEHOLDER", "AcDbPlaceHolder"]].concat(fa ? [["LAYOUT", "AcDbLayout"]] : []).forEach(function (Xa) {
ka(0, "CLASS"); ka(1, Xa[0]); ka(2, Xa[1]); ka(3, "ObjectDBX Classes"); ka(90, 0); if (fa) ka(91, 0); ka(280, 0); ka(281, 0);
});
ka(0, "ENDSEC");
ka(0, "SECTION"); ka(2, "TABLES");
function Ha(Xa, Ya, Za, _a) {
ka(0, "TABLE"); ka(2, Xa); ka(5, oa[Xa]); ka(330, 0); ka(100, "AcDbSymbolTable"); ka(70, Ya);
if (_a) _a();
Za(); ka(0, "ENDTAB");
}
function Ia(Xa, Ya, Za, _a) {
ka(0, Xa); ka(Xa === "DIMSTYLE" ? 105 : 5, Ya); ka(330, _a); ka(100, "AcDbSymbolTableRecord"); ka(100, Za);
}
Ha("VPORT", 1, function () {
Ia("VPORT", Fa, "AcDbViewportTableRecord", oa.VPORT);
ka(2, "*Active"); ka(70, 0); ka(10, 0); ka(20, 0); ka(11, 1); ka(21, 1);
ka(12, l((na.x0 + na.x1) / 2)); ka(22, l((na.y0 + na.y1) / 2)); ka(13, 0); ka(23, 0); ka(14, 1); ka(24, 1); ka(15, 0); ka(25, 0);
ka(16, 0); ka(26, 0); ka(36, 1); ka(17, 0); ka(27, 0); ka(37, 0);
ka(40, l(Math.max(na.y1 - na.y0, 1) * 1.1)); ka(41, l(Math.max((na.x1 - na.x0) / Math.max(na.y1 - na.y0, 1e-6), 0.5)));
ka(42, 50); ka(43, 0); ka(44, 0); ka(50, 0); ka(51, 0); ka(71, 0); ka(72, 100); ka(73, 1); ka(74, 3); ka(75, 0); ka(76, 0); ka(77, 0); ka(78, 0);
ka(281, 0); ka(65, 1); ka(110, 0); ka(120, 0); ka(130, 0); ka(111, 1); ka(121, 0); ka(131, 0); ka(112, 0); ka(122, 1); ka(132, 0); ka(79, 0); ka(146, 0);
});
var Ja = [["ByBlock", wa.BYBLOCK, []], ["ByLayer", wa.BYLAYER, []], ["Continuous", wa.CONTINUOUS, []],
["TRACEJADO", wa.TRACEJADO, [4, -1.5]], ["TRACO-PONTO", wa["TRACO-PONTO"], [8, -1.5, 1, -1.5]],
["PROJECAO", wa.PROJECAO, [2.38125, -1.5875]],
["DEMOLIDO", wa.DEMOLIDO, [3.2, -1.6]]];
if (fa) Object.keys(ea.ltypes || {}).forEach(function (Xa) { Ja.push([Xa, Ba[Xa], ea.ltypes[Xa], "Tracejado RA (mm de papel)"]); });
Ha("LTYPE", Ja.length, function () {
Ja.forEach(function (Xa) {
Ia("LTYPE", Xa[1], "AcDbLinetypeTableRecord", oa.LTYPE);
ka(2, Xa[0]); ka(70, 0);
ka(3, Xa[3] ? Xa[3] : Xa[2].length ? (Xa[0] === "TRACEJADO" ? "Tracejado RA __ __ __" : Xa[0] === "PROJECAO" ? "Projecao RA (acima do corte) ______ ______" : Xa[0] === "DEMOLIDO" ? "Demolido RA _ _ _ _" : "Traco-ponto RA ____ . ____") : (Xa[0] === "Continuous" ? "Solid line" : ""));
ka(72, 65); ka(73, Xa[2].length);
var Ya = 0; Xa[2].forEach(function (Za) { Ya += Math.abs(Za); }); ka(40, l(Ya));
Xa[2].forEach(function (Za) { ka(49, l(Za)); ka(74, 0); });
});
});
Ha("LAYER", ea.ordem.length, function () {
ea.ordem.forEach(function (Xa) {
var Ya = ea.camadas[Xa];
Ia("LAYER", Ea[Xa], "AcDbLayerTableRecord", oa.LAYER);
ka(2, m(Xa)); ka(70, 0); ka(62, Ya.cor); ka(6, Ya.ltype === "CONTINUOUS" ? "Continuous" : Ya.ltype); if (Xa === "DEFPOINTS" || Ya.noplot) ka(290, 0); ka(370, Ya.lw); ka(390, ta);
});
});
var Ka = [["Standard", xa.STANDARD, "txt"], ["RA-ARIAL", xa["RA-ARIAL"], "arial.ttf"]];
if (fa) Ka.push(["RA-VERDANA", xa["RA-VERDANA"], "verdana.ttf"]);
Ha("STYLE", Ka.length, function () {
Ka.forEach(function (Xa) {
Ia("STYLE", Xa[1], "AcDbTextStyleTableRecord", oa.STYLE);
ka(2, Xa[0]); ka(70, 0); ka(40, 0); ka(41, 1); ka(50, 0); ka(71, 0); ka(42, 2.5); ka(3, Xa[2]); ka(4, "");
});
});
Ha("VIEW", 0, function () {});
Ha("UCS", 0, function () {});
Ha("APPID", 1, function () { Ia("APPID", Ga, "AcDbRegAppTableRecord", oa.APPID); ka(2, "ACAD"); ka(70, 0); });
var La = [["Standard", Da.STANDARD, { escala: 1, fator: 1 }]].concat(Object.keys(ea.estilosCota).map(function (Xa) { return [Xa, Da[Xa], ea.estilosCota[Xa]]; }));
Ha("DIMSTYLE", La.length, function () {
La.forEach(function (Xa) {
var Ya = Xa[2] || {};
Ia("DIMSTYLE", Xa[1], "AcDbDimStyleTableRecord", oa.DIMSTYLE);
ka(2, m(Xa[0])); ka(70, 0);
ka(40, l(Ya.escala || 1));
ka(41, 2.5);
ka(42, 1.5);
ka(44, 2);
ka(140, l(Ya.texto || 2.5));
ka(141, 0);
ka(142, l(Ya.traco != null ? Ya.traco : 1.6));
ka(143, 25.4);
ka(144, l(Ya.fator || 1));
ka(147, 0.8);
ka(77, 1);
ka(78, 8);
ka(271, Ya.casas != null ? Ya.casas : 2);
ka(277, 2);
ka(278, 44);
ka(340, xa["RA-ARIAL"]);
});
}, function () { ka(100, "AcDbDimStyleTable"); ka(71, 0); });
var Ma = [["*Model_Space", la, fa ? Aa : null], ["*Paper_Space", ma, fa ? ya[0].lay : null]];
if (fa) ea.layouts.forEach(function (Xa, Ya) { if (Ya > 0) Ma.push([Xa.brNome, ya[Ya].br, ya[Ya].lay]); });
Ma = Ma.concat(ea.blocos.map(function (Xa) { return [Xa.nome, pa[Xa.nome]]; }));
Ha("BLOCK_RECORD", Ma.length, function () {
Ma.forEach(function (Xa) { Ia("BLOCK_RECORD", Xa[1], "AcDbBlockTableRecord", oa.BLOCK_RECORD); ka(2, Xa[0]); if (Xa[2]) { ka(340, Xa[2]); ka(70, 0); ka(280, 1); ka(281, 0); } });
});
ka(0, "ENDSEC");
ka(0, "SECTION"); ka(2, "BLOCKS");
function Na(Xa, Ya, Za, _a, $a, ab, bb) {
ka(0, "BLOCK"); ka(5, Ya); ka(330, _a); ka(100, "AcDbEntity"); ka(8, "0"); ka(100, "AcDbBlockBegin");
ka(2, Xa); ka(70, bb ? 1 : 0); ka(10, 0); ka(20, 0); ka(30, 0); ka(3, Xa); ka(1, "");
($a || []).forEach(function (cb, db) { Wa(cb, ab[db], _a); });
ka(0, "ENDBLK"); ka(5, Za); ka(330, _a); ka(100, "AcDbEntity"); ka(8, "0"); ka(100, "AcDbBlockEnd");
}
Na("*Model_Space", ja(), ja(), la, [], [], false);
var Oa = null;
if (!fa) Na("*Paper_Space", ja(), ja(), ma, [], [], false);
else ea.layouts.forEach(function (Xa, Ya) {
var Za = ya[Ya], _a = { t: "VIEWPORT", camada: "0", principal: true, cx: Xa.w / 2, cy: Xa.h / 2, w: Xa.w, h: Xa.h, mx: Xa.w / 2, my: Xa.h / 2, altura: Xa.h }, $a = [_a].concat(Xa.ents.filter(function (bb) { return bb.t === "VIEWPORT"; }), Xa.ents.filter(function (bb) { return bb.t !== "VIEWPORT"; }));
var ab = $a.map(function (bb, cb) { return cb === 0 ? Za.vp : ja(); }); ga = true;
if (Ya === 0) { Oa = { ents: $a, hs: ab, owner: Za.br }; Na(Xa.brNome, Za.b, Za.e, Za.br, [], [], false); }
else Na(Xa.brNome, Za.b, Za.e, Za.br, $a, ab, false);
ga = false;
});
ea.blocos.forEach(function (Xa, Ya) { var Za = va[Ya]; Na(Xa.nome, Za.b, Za.e, pa[Xa.nome], Xa.ents, Za.ents, !Xa.nomeado); });
ka(0, "ENDSEC");
ka(0, "SECTION"); ka(2, "ENTITIES");
ea.entidades.forEach(function (Xa, Ya) { Wa(Xa, ua[Ya], la); });
if (Oa) { ga = true; Oa.ents.forEach(function (Xa, Ya) { Wa(Xa, Oa.hs[Ya], Oa.owner); }); ga = false; }
ka(0, "ENDSEC");
ka(0, "SECTION"); ka(2, "OBJECTS");
ka(0, "DICTIONARY"); ka(5, qa); ka(330, 0); ka(100, "AcDbDictionary"); ka(281, 1);
ka(3, "ACAD_GROUP"); ka(350, ra); if (fa) { ka(3, "ACAD_LAYOUT"); ka(350, za); } ka(3, "ACAD_PLOTSTYLENAME"); ka(350, sa);
ka(0, "DICTIONARY"); ka(5, ra); ka(330, qa); ka(100, "AcDbDictionary"); ka(281, 1);
ka(0, "ACDBDICTIONARYWDFLT"); ka(5, sa); ka(330, qa); ka(100, "AcDbDictionary"); ka(281, 1); ka(3, "Normal"); ka(350, ta);
ka(100, "AcDbDictionaryWithDefault"); ka(340, ta);
ka(0, "ACDBPLACEHOLDER"); ka(5, ta); ka(330, sa);
if (fa) {
ka(0, "DICTIONARY"); ka(5, za); ka(330, qa); ka(100, "AcDbDictionary"); ka(281, 1);
ka(3, "Model"); ka(350, Aa);
ea.layouts.forEach(function (Xa, Ya) { ka(3, Xa.nomeDxf); ka(350, ya[Ya].lay); });
var Pa = function (Xa, Ya, Za, _a, $a, ab, bb, cb, db, eb) {
ka(0, "LAYOUT"); ka(5, Xa); ka(330, za); ka(100, "AcDbPlotSettings");
ka(1, ""); ka(2, cb ? "None" : "DWG To PDF.pc3"); ka(4, ab || ""); ka(6, "");
ka(40, 0); ka(41, 0); ka(42, 0); ka(43, 0); ka(44, l(_a)); ka(45, l($a)); ka(46, 0); ka(47, 0); ka(48, 0); ka(49, 0);
ka(140, 0); ka(141, 0); ka(142, 1); ka(143, 1);
ka(70, cb ? 1024 : 176);
ka(72, 1); ka(73, 0); ka(74, cb ? 0 : 5); ka(7, bb || ""); ka(75, 16); ka(76, 0); ka(77, 2); ka(78, 300); ka(147, 1); ka(148, 0); ka(149, 0);
ka(100, "AcDbLayout"); ka(1, Ya); ka(70, 1); ka(71, Za);
ka(10, 0); ka(20, 0); ka(11, l(_a)); ka(21, l($a)); ka(12, 0); ka(22, 0); ka(32, 0);
ka(14, "1e+20"); ka(24, "1e+20"); ka(34, "1e+20"); ka(15, "-1e+20"); ka(25, "-1e+20"); ka(35, "-1e+20");
ka(146, 0); ka(13, 0); ka(23, 0); ka(33, 0); ka(16, 1); ka(26, 0); ka(36, 0); ka(17, 0); ka(27, 1); ka(37, 0); ka(76, 1);
ka(330, db); if (eb) ka(331, eb);
};
Pa(Aa, "Model", 0, 420, 297, "", "", true, la, null);
ea.layouts.forEach(function (Xa, Ya) { var Za = Xa.opts || {}; Pa(ya[Ya].lay, Xa.nomeDxf, Ya + 1, Xa.w, Xa.h, Za.papel, Za.ctb, false, ya[Ya].br, ya[Ya].vp); });
}
ka(0, "ENDSEC");
ka(0, "EOF");
var Qa = ha.indexOf("$HANDSEED"); if (Qa >= 0) ha[Qa + 2] = ja();
return ha.join("\r\n") + "\r\n";
var Ra = null, Sa = null, Ta = null;
function Ua(Xa, Ya, Za) {
if (Xa === Ya && Ya === Za) return Xa < 40 ? 7 : (Xa > 215 ? 7 : 8);
var _a = Math.max(Xa, Ya, Za), $a = [[255, 0, 0, 1], [255, 255, 0, 2], [0, 255, 0, 3], [0, 255, 255, 4], [0, 0, 255, 5], [255, 0, 255, 6]], ab = 7, bb = 1e9;
$a.forEach(function (cb) { var db = Math.pow(Xa / _a * 255 - cb[0], 2) + Math.pow(Ya / _a * 255 - cb[1], 2) + Math.pow(Za / _a * 255 - cb[2], 2); if (db < bb) { bb = db; ab = cb[3]; } });
return ab;
}
function Va(Xa, Ya, Za, _a, $a) {
ka(0, Xa); ka(5, Ya); ka(330, Za); ka(100, "AcDbEntity"); if (ga) ka(67, 1); ka(8, m(_a));
if (Ta) {
if (Ta.aci != null) ka(62, Ta.aci);
else { ka(62, Ta.res != null ? Ta.res : Ua(Ta.r, Ta.g, Ta.b)); ka(420, (Ta.r << 16) + (Ta.g << 8) + Ta.b); }
}
if (Ra) ka(6, Ra);
if (Sa) ka(48, l(Sa));
ka(100, $a);
}
function Wa(Xa, Ya, Za) {
Ra = Xa.lt || null; Sa = Xa.lts || null;
Ta = null;
if (Xa.aci != null) Ta = { aci: Xa.aci };
else { var _a = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(String(Xa.cor || "")); if (_a) Ta = { r: parseInt(_a[1], 16), g: parseInt(_a[2], 16), b: parseInt(_a[3], 16), res: Xa.reserva }; }
if (Xa.t === "LINE") {
Va("LINE", Ya, Za, Xa.camada, "AcDbLine");
ka(10, l(Xa.p[0])); ka(20, l(Xa.p[1])); ka(30, 0); ka(11, l(Xa.p[2])); ka(21, l(Xa.p[3])); ka(31, 0);
} else if (Xa.t === "INSERT") {
Va("INSERT", Ya, Za, Xa.camada, "AcDbBlockReference");
ka(2, Xa.bloco); ka(10, l(Xa.x)); ka(20, l(Xa.y)); ka(30, 0); ka(41, l(Xa.s)); ka(42, l(Xa.s)); ka(43, l(Xa.s));
} else if (Xa.t === "SOLID") {
Va("SOLID", Ya, Za, Xa.camada, "AcDbTrace");
Xa.q.forEach(function (jb, kb) { ka(10 + kb, l(jb[0])); ka(20 + kb, l(jb[1])); ka(30 + kb, 0); });
} else if (Xa.t === "LWPOLYLINE") {
Va("LWPOLYLINE", Ya, Za, Xa.camada, "AcDbPolyline");
ka(90, Xa.pts.length); ka(70, Xa.fechado ? 1 : 0); ka(43, 0);
Xa.pts.forEach(function (jb) { ka(10, l(jb[0])); ka(20, l(jb[1])); });
} else if (Xa.t === "CIRCLE") {
Va("CIRCLE", Ya, Za, Xa.camada, "AcDbCircle");
ka(10, l(Xa.x)); ka(20, l(Xa.y)); ka(30, 0); ka(40, l(Xa.r));
} else if (Xa.t === "ARC") {
Va("ARC", Ya, Za, Xa.camada, "AcDbCircle");
ka(10, l(Xa.x)); ka(20, l(Xa.y)); ka(30, 0); ka(40, l(Xa.r));
ka(100, "AcDbArc"); ka(50, l(Xa.a0)); ka(51, l(Xa.a1));
} else if (Xa.t === "TEXT") {
Va("TEXT", Ya, Za, Xa.camada, "AcDbText");
ka(10, l(Xa.x)); ka(20, l(Xa.y)); ka(30, 0); ka(40, l(Xa.h)); ka(1, m(Xa.s));
if (Xa.ang) ka(50, l(Xa.ang));
ka(7, Xa.est || "RA-ARIAL");
if (Xa.centro || Xa.direita) { ka(72, Xa.direita ? 2 : 1); ka(11, l(Xa.x)); ka(21, l(Xa.y)); ka(31, 0); }
ka(100, "AcDbText");
} else if (Xa.t === "VIEWPORT") {
var $a = Xa.principal ? 1 : (Xa.id || 2);
Va("VIEWPORT", Ya, Za, Xa.camada, "AcDbViewport");
ka(10, l(Xa.cx)); ka(20, l(Xa.cy)); ka(30, 0); ka(40, l(Xa.w)); ka(41, l(Xa.h));
ka(68, Xa.st68 != null ? Xa.st68 : (Xa.principal ? 1 : $a)); ka(69, $a);
var ab = Xa.alvo ? Xa.alvo[0] : 0, bb = Xa.alvo ? Xa.alvo[1] : 0;
ka(12, l(Xa.mx - ab)); ka(22, l(Xa.my - bb)); ka(13, 0); ka(23, 0); ka(14, 10); ka(24, 10); ka(15, 10); ka(25, 10);
ka(16, 0); ka(26, 0); ka(36, 1); ka(17, l(ab)); ka(27, l(bb)); ka(37, 0);
ka(42, 50); ka(43, 0); ka(44, 0); ka(45, l(Xa.altura)); ka(50, 0); ka(51, 0); ka(72, Xa.circ || 100);
ka(90, Xa.flags90 != null ? Xa.flags90 : (Xa.principal ? 557088 : (Xa.travada ? 49184 : 32800)));
ka(1, ""); ka(281, 0); ka(71, 0); ka(74, 0);
ka(110, 0); ka(120, 0); ka(130, 0); ka(111, 1); ka(121, 0); ka(131, 0); ka(112, 0); ka(122, 1); ka(132, 0); ka(79, 0); ka(146, 0); ka(282, 0);
} else if (Xa.t === "HATCH") {
Va("HATCH", Ya, Za, Xa.camada, "AcDbHatch");
ka(10, 0); ka(20, 0); ka(30, 0); ka(210, 0); ka(220, 0); ka(230, 1);
var cb = !Xa.solido && Xa.padrao && p[Xa.padrao] ? p[Xa.padrao] : null;
ka(2, Xa.solido ? "SOLID" : (cb ? cb.nome : "ANSI31")); ka(70, Xa.solido ? 1 : 0); ka(71, 0); ka(91, Xa.lacos.length);
Xa.lacos.forEach(function (jb) {
ka(92, 2); ka(72, 0); ka(73, 1); ka(93, jb.length);
jb.forEach(function (kb) { ka(10, l(kb[0])); ka(20, l(kb[1])); });
ka(97, 0);
});
if (Xa.solido) { ka(75, 0); ka(76, 1); ka(98, 0); return; }
if (cb) {
var db = (+Xa.espaco || 3.175) / 3.175, eb = 3.175 * db;
ka(75, 0); ka(76, 1); ka(52, 0); ka(41, 1); ka(77, 0); ka(78, cb.fam.length);
cb.fam.forEach(function (jb) {
var kb = jb.a * Math.PI / 180, lb = Math.cos(kb), mb = Math.sin(kb), nb = jb.dxl * eb, ob = jb.dyl * eb;
ka(53, jb.a); ka(43, 0); ka(44, 0); ka(45, l(lb * nb - mb * ob)); ka(46, l(mb * nb + lb * ob));
ka(79, (jb.dash || []).length); (jb.dash || []).forEach(function (pb) { ka(49, l(pb * eb)); });
});
ka(98, 0);
return;
}
var fb = (+Xa.espaco || 3.175) / 3.175, gb = 2.2450640303 * fb;
ka(75, 0); ka(76, 1); ka(52, 0); ka(41, l(fb)); ka(77, 0); ka(78, 1);
ka(53, 45); ka(43, 0); ka(44, 0); ka(45, l(-gb)); ka(46, l(gb)); ka(79, 0);
ka(98, 0);
} else if (Xa.t === "DIMENSION") {
Va("DIMENSION", Ya, Za, Xa.camada, "AcDbDimension");
ka(2, Xa.bloco); ka(10, l(Xa.pl[0])); ka(20, l(Xa.pl[1])); ka(30, 0);
var hb = (Xa.p1[0] + Xa.p2[0]) / 2, ib = (Xa.p1[1] + Xa.p2[1]) / 2;
ka(11, l(hb)); ka(21, l(ib)); ka(31, 0);
ka(70, 32); ka(71, 5);
if (Xa.texto) ka(1, m(Xa.texto));
if (Xa.valor != null) ka(42, l(Xa.valor));
ka(3, m(Xa.estilo || "Standard"));
ka(100, "AcDbAlignedDimension");
ka(13, l(Xa.p1[0])); ka(23, l(Xa.p1[1])); ka(33, 0);
ka(14, l(Xa.p2[0])); ka(24, l(Xa.p2[1])); ka(34, 0);
ka(50, l(Xa.ang || 0));
ka(100, "AcDbRotatedDimension");
}
}
}
function w(ea) {
var fa = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
function ga(ha, ia) { if (!isFinite(ha) || !isFinite(ia)) return; if (ha < fa.x0) fa.x0 = ha; if (ha > fa.x1) fa.x1 = ha; if (ia < fa.y0) fa.y0 = ia; if (ia > fa.y1) fa.y1 = ia; }
ea.entidades.forEach(function (ha) {
if (ha.t === "LINE") { ga(ha.p[0], ha.p[1]); ga(ha.p[2], ha.p[3]); }
else if (ha.t === "LWPOLYLINE") ha.pts.forEach(function (ia) { ga(ia[0], ia[1]); });
else if (ha.t === "CIRCLE" || ha.t === "ARC") { ga(ha.x - ha.r, ha.y - ha.r); ga(ha.x + ha.r, ha.y + ha.r); }
else if (ha.t === "TEXT") ga(ha.x, ha.y);
else if (ha.t === "DIMENSION") { ga(ha.p1[0], ha.p1[1]); ga(ha.p2[0], ha.p2[1]); ga(ha.pl[0], ha.pl[1]); }
else if (ha.t === "HATCH") ha.lacos.forEach(function (ia) { ia.forEach(function (ja) { ga(ja[0], ja[1]); }); });
else if (ha.t === "SOLID") ha.q.forEach(function (ia) { ga(ia[0], ia[1]); });
else if (ha.t === "INSERT") ga(ha.x, ha.y);
});
if (fa.x0 === Infinity) fa = { x0: 0, y0: 0, x1: 1, y1: 1 };
return fa;
}
function x(ea, fa, ga, ha, ia) {
if (!ia) return [ea, fa, ga, ha];
var ja = 0, ka = 1, la = ga - ea, ma = ha - fa;
var na = [[-la, ea - ia.x0], [la, ia.x1 - ea], [-ma, fa - ia.y0], [ma, ia.y1 - fa]];
for (var oa = 0; oa < 4; oa++) {
var pa = na[oa][0], qa = na[oa][1];
if (Math.abs(pa) < 1e-12) { if (qa < 0) return null; continue; }
var ra = qa / pa;
if (pa < 0) { if (ra > ka) return null; if (ra > ja) ja = ra; } else { if (ra < ja) return null; if (ra < ka) ka = ra; }
}
return [ea + ja * la, fa + ja * ma, ea + ka * la, fa + ka * ma];
}
function y(ea, fa) {
if (!fa) return ea;
[[0, fa.x0, 1], [0, fa.x1, -1], [1, fa.y0, 1], [1, fa.y1, -1]].forEach(function (ga) {
var ha = ga[0], ia = ga[1], ja = ga[2], ka = [];
ea.forEach(function (la, ma) {
var na = ea[(ma + 1) % ea.length], oa = (la[ha] - ia) * ja, pa = (na[ha] - ia) * ja; if (oa >= 0) ka.push(la);
if ((oa >= 0) !== (pa >= 0)) { var qa = oa / (oa - pa); ka.push([la[0] + (na[0] - la[0]) * qa, la[1] + (na[1] - la[1]) * qa]); }
});
ea = ka;
});
return ea.length >= 3 ? ea : null;
}
function z(ea, fa, ga) {
var ha = [];
ea.forEach(function (ia) {
var ja = ia[2] - ia[0], ka = ia[3] - ia[1], la = Math.sqrt(ja * ja + ka * ka); if (la < 1e-6) return; ja /= la; ka /= la;
var ma = []; fa.forEach(function (oa) {
if (Math.abs((oa[0] - ia[0]) * ka - (oa[1] - ia[1]) * ja) > ga || Math.abs((oa[2] - ia[0]) * ka - (oa[3] - ia[1]) * ja) > ga) return;
var pa = (oa[0] - ia[0]) * ja + (oa[1] - ia[1]) * ka, qa = (oa[2] - ia[0]) * ja + (oa[3] - ia[1]) * ka; if (Math.abs(qa - pa) > ga) ma.push([Math.min(pa, qa), Math.max(pa, qa)]);
});
var na = 0; ma.sort(function (oa, pa) { return oa[0] - pa[0]; }).concat([[la, la]]).forEach(function (oa) { var pa = Math.min(oa[0], la); if (pa - na > ga) ha.push([ia[0] + ja * na, ia[1] + ka * na, ia[0] + ja * pa, ia[1] + ka * pa]); na = Math.max(na, oa[1]); });
});
return ha;
}
function A(ea) {
var fa = [];
ea.forEach(function (ga) {
var ha = [Infinity, Infinity, -Infinity, -Infinity]; ga.forEach(function (ka) { ha[0] = Math.min(ha[0], ka[0]); ha[1] = Math.min(ha[1], ka[1]); ha[2] = Math.max(ha[2], ka[0]); ha[3] = Math.max(ha[3], ka[1]); });
var ia = null, ja; for (ja = 0; ja < fa.length && !ia; ja++) if (!fa[ja].b.some(function (ka) { return ha[0] < ka[2] && ka[0] < ha[2] && ha[1] < ka[3] && ka[1] < ha[3]; })) ia = fa[ja];
if (!ia) fa.push(ia = { b: [], L: [] }); ia.b.push(ha); ia.L.push(ga);
});
return fa.map(function (ga) { return ga.L; });
}
function B(ea, fa, ga) { return !ga || (ea >= ga.x0 - 1e-9 && ea <= ga.x1 + 1e-9 && fa >= ga.y0 - 1e-9 && fa <= ga.y1 + 1e-9); }
function C(ea) {
var fa = {}, ga = /([\w:-]+)="([^"]*)"/g, ha;
while ((ha = ga.exec(ea))) fa[ha[1]] = ha[2];
return fa;
}
function D(ea) { var fa = /(?:^|;)\s*(?:stroke|fill)\s*:\s*(#[0-9a-fA-F]{6})\s*(?:;|$)/.exec(String(ea || "")); fa = fa ? fa[1].toLowerCase() : ""; return /^#([01][0-9a-f]|2[0-2]){3}$/.test(fa) ? "" : fa; }
function E(ea) { return String(ea).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&"); }
function F(ea) {
var fa = [], ga = null, ha = /([MLZ])\s*([-\d.eE]+)?[\s,]*([-\d.eE]+)?/gi, ia;
while ((ia = ha.exec(ea))) {
var ja = ia[1].toUpperCase();
if (ja === "M") { ga = { pts: [[+ia[2], +ia[3]]], fechado: false }; fa.push(ga); }
else if (ja === "L" && ga) ga.pts.push([+ia[2], +ia[3]]);
else if (ja === "Z" && ga) { ga.fechado = true; ga = null; }
}
return fa;
}
function G(ea, fa, ga, ha) {
var ia = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>|([^<]+)/g, ja, ka = null, la = 0, ma = ha.recorte || null, na = ha.alturaTexto || 0.7;
function oa(Ya, Za) { return ga.pt(+Ya, +Za); }
function pa(Ya) { var Za = String(Ya.fill == null ? "" : Ya.fill).toLowerCase(); return Za && Za !== "none" && Za !== "#fff" && Za !== "#ffffff" && Za !== "white"; }
function qa(Ya) { var Za = String(Ya.stroke == null ? "" : Ya.stroke).toLowerCase(); return Za && Za !== "none"; }
function ra(Ya, Za) { var _a = String(Za["stroke-dasharray"] || "").trim().split(/[\s,]+/).filter(Boolean).length, $a = _a >= 4 ? "TRACO-PONTO" : _a >= 2 ? "TRACEJADO" : null; if ($a) for (var ab = Ya; ab < fa.entidades.length; ab++) fa.entidades[ab].lt = $a; }
function sa(Ya, Za, _a, $a) {
var ab = fa.entidades.length, bb = Za.map(function (eb) { return oa(eb[0], eb[1]); });
if (!ma || bb.every(function (eb) { return B(eb[0], eb[1], ma); })) fa.poli(Ya, bb, _a);
else for (var cb = 0; cb + 1 < bb.length + (_a ? 1 : 0); cb++) { var db = x(bb[cb][0], bb[cb][1], bb[(cb + 1) % bb.length][0], bb[(cb + 1) % bb.length][1], ma); if (db) fa.linha(Ya, db[0], db[1], db[2], db[3]); }
ra(ab, $a);
}
function ta(Ya, Za) { var _a = Za.map(function ($a) { return oa($a[0], $a[1]); }); if (_a.length >= 3) fa.hachura(Ya, [_a], null, true); }
while ((ja = ia.exec(ea))) {
if (ja[5] != null) { if (ka) ka.s += ja[5]; continue; }
var ua = ja[1] === "/", va = ja[2].toLowerCase(), wa = C(ja[3] || ""), xa = ja[4] === "/";
if (va === "defs" || va === "pattern" || va === "style") { if (!ua && !xa) la++; else if (ua) la = Math.max(0, la - 1); continue; }
if (la) continue;
if (va === "g" || va === "svg" || va === "title") continue;
if (va === "text") {
if (!ua) { ka = xa ? null : { a: wa, s: "" }; continue; }
var ya = ka; ka = null; if (!ya) continue;
var za = E(ya.s); if (!za.trim()) continue;
if (typeof ha.paraTexto === "function") za = ha.paraTexto(za);
var Aa = ha.camadaPor("text", ya.a); if (!Aa) continue;
var Ba = ya.a.transform || "", Ca = /rotate\(([-\d.eE]+)/.exec(Ba), Da = +(ya.a["font-size"] || 100), Ea = oa(ya.a.x || 0, ya.a.y || 0);
if (!B(Ea[0], Ea[1], ma)) continue;
var Fa = fa.texto(Aa, Ea[0], Ea[1], Da * na * ga.s, za, -(Ca ? +Ca[1] : 0), ya.a["text-anchor"] === "middle");
if (Fa && ya.a["text-anchor"] === "end") Fa.direita = true;
continue;
}
if (ua) continue;
var Ga = ha.camadaPor(va, wa), Ha = fa.entidades.length;
if (va === "line") {
if (!Ga || !qa(wa)) continue;
var Ia = oa(wa.x1, wa.y1), Ja = oa(wa.x2, wa.y2), Ka = x(Ia[0], Ia[1], Ja[0], Ja[1], ma);
if (Ka) { fa.linha(Ga, Ka[0], Ka[1], Ka[2], Ka[3]); ra(Ha, wa); }
} else if (va === "polyline" || va === "polygon") {
var La = String(wa.points || "").trim().split(/\s+/).filter(Boolean).map(function (Ya) { var Za = Ya.split(","); return [+Za[0], +Za[1]]; });
if (La.length < 2) continue;
if (pa(wa)) { var Ma = ha.camadaPor("fill", wa); if (Ma && va === "polygon") ta(Ma, La); }
if (Ga && qa(wa)) sa(Ga, La, va === "polygon", wa);
} else if (va === "rect") {
var Na = +wa.x, Oa = +wa.y, Pa = +wa.width, Qa = +wa.height, Ra = [[Na, Oa], [Na + Pa, Oa], [Na + Pa, Oa + Qa], [Na, Oa + Qa]];
if (pa(wa)) { var Sa = ha.camadaPor("fill", wa); if (Sa) ta(Sa, Ra); }
if (Ga && qa(wa)) sa(Ga, Ra, true, wa);
} else if (va === "circle") {
var Ta = oa(wa.cx, wa.cy), Ua = +wa.r * ga.s;
if (pa(wa)) {
var Va = ha.camadaPor("fill", wa);
if (Va) { var Wa = []; for (var Xa = 0; Xa < 16; Xa++) Wa.push([Ta[0] + Ua * Math.cos(Xa * Math.PI / 8), Ta[1] + Ua * Math.sin(Xa * Math.PI / 8)]); fa.hachura(Va, [Wa], null, true); }
}
if (Ga && qa(wa) && B(Ta[0], Ta[1], ma)) { fa.circulo(Ga, Ta[0], Ta[1], Ua); ra(Ha, wa); }
} else if (va === "path") {
if (!Ga || !qa(wa)) continue;
F(wa.d || "").forEach(function (Ya) { sa(Ga, Ya.pts, Ya.fechado, wa); });
}
}
}
function H(ea, fa, ga, ha) {
ha = ha || {};
if (typeof ha.camadaPor === "function") return G(ea, fa, ga, ha);
var ia = ha.pular || {}, ja = [], ka = /<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>|([^<]+)/g, la, ma = null;
var na = ha.camadas || {};
function oa(Xa) {
var Ya = [Xa || ""].concat(ja.map(function (_a) { return _a.cls; })).join(" ");
for (var Za = 0; Za < j.length; Za++) if ((" " + Ya + " ").indexOf(" " + j[Za][0] + " ") >= 0) return na[j[Za][1]] || j[Za][1];
return na.ANOT || "ANOT";
}
function pa(Xa) {
var Ya = (" " + [Xa || ""].concat(ja.map(function (_a) { return _a.cls; })).join(" ") + " ");
if (Ya.indexOf(" d2-escadas ") >= 0) return Ya.indexOf(" d2-esc-fundo ") >= 0;
for (var Za in ia) if (ia[Za] && Ya.indexOf(" " + Za + " ") >= 0) return true;
return false;
}
while ((la = ka.exec(ea))) {
if (la[5] != null) { if (ma) ma.s += la[5]; continue; }
var qa = la[1] === "/", ra = la[2].toLowerCase(), sa = C(la[3] || ""), ta = la[4] === "/";
if (ra === "defs" || ra === "pattern") { if (!qa && !ta) ja.push({ tag: ra, cls: "__defs" }); else if (qa) ja.pop(); continue; }
if (ja.some(function (Xa) { return Xa.cls === "__defs"; })) { continue; }
if (ra === "g" || ra === "svg") { if (qa) ja.pop(); else if (!ta) ja.push({ tag: ra, cls: sa["class"] || "" }); continue; }
if (ra === "text") {
if (!qa) { ma = { a: sa, s: "" }; if (ta) ma = null; continue; }
var ua = ma; ma = null; if (!ua || pa(ua.a["class"])) continue;
var va = ua.a.transform || "", wa = /translate\(([-\d.eE]+)[ ,]+([-\d.eE]+)\)/.exec(va), xa = /rotate\(([-\d.eE]+)\)/.exec(va), ya = /scale\((?:[-\d.eE]+[ ,]+)?([-\d.eE]+)\)/.exec(va);
var za = +(ua.a["font-size"] || 100), Aa = ya ? +ya[1] : 1, Ba = wa ? +wa[1] : +(ua.a.x || 0), Ca = wa ? +wa[2] : +(ua.a.y || 0);
var Da = ga.pt(Ba, Ca);
if (!B(Da[0], Da[1], ha.recorte)) continue;
var Ea = fa.texto(oa(ua.a["class"]), Da[0], Da[1], za * Aa * ga.s * 0.7, E(ua.s), -(xa ? +xa[1] : 0), ua.a["text-anchor"] === "middle");
if (Ea && ua.a["text-anchor"] === "end") Ea.direita = true;
var Fa = D(ua.a.style); if (Ea && Fa) Ea.cor = Fa;
continue;
}
if (qa) continue;
var Ga = sa["class"] || "";
if (pa(Ga)) continue;
var Ha = oa(Ga);
var Ia = String(sa["stroke-dasharray"] || "").trim().split(/[\s,]+/).filter(Boolean).length;
var Ja = Ia >= 4 ? "TRACO-PONTO" : Ia >= 2 ? "TRACEJADO" : null, Ka = fa.entidades.length;
if (ra === "line") Ua(Ha, +sa.x1, +sa.y1, +sa.x2, +sa.y2);
else if (ra === "path") F(sa.d || "").forEach(function (Xa) { Wa(Ha, Xa.pts, Xa.fechado); if (k.test(Ga) || /(^| )d2-acab-tri( |$)/.test((ja[ja.length - 1] || {}).cls || "")) Va(Ha, Xa.pts); });
else if (ra === "circle") { var La = ga.pt(+sa.cx, +sa.cy); if (B(La[0], La[1], ha.recorte)) fa.circulo(Ha, La[0], La[1], +sa.r * ga.s); }
else if (ra === "rect") { var Ma = +sa.x, Na = +sa.y, Oa = +sa.width, Pa = +sa.height; Wa(Ha, +sa.rx >= Pa / 2 - 1e-6 && Oa > Pa ? Ta(Ma, Na, Oa, Pa) : [[Ma, Na], [Ma + Oa, Na], [Ma + Oa, Na + Pa], [Ma, Na + Pa]], true); }
if (Ja) for (var Qa = Ka; Qa < fa.entidades.length; Qa++) fa.entidades[Qa].lt = Ja;
var Ra = D(sa.style); if (Ra) for (var Sa = Ka; Sa < fa.entidades.length; Sa++) fa.entidades[Sa].cor = Ra;
}
function Ta(Xa, Ya, Za, _a) {
var $a = _a / 2, ab = [], bb;
for (bb = 0; bb <= 12; bb++) ab.push([Xa + Za - $a + $a * Math.sin(bb * Math.PI / 12), Ya + $a - $a * Math.cos(bb * Math.PI / 12)]);
for (bb = 0; bb <= 12; bb++) ab.push([Xa + $a - $a * Math.sin(bb * Math.PI / 12), Ya + $a + $a * Math.cos(bb * Math.PI / 12)]);
return ab;
}
function Ua(Xa, Ya, Za, _a, $a) {
var ab = ga.pt(Ya, Za), bb = ga.pt(_a, $a), cb = x(ab[0], ab[1], bb[0], bb[1], ha.recorte);
if (cb) fa.linha(Xa, cb[0], cb[1], cb[2], cb[3]);
}
function Va(Xa, Ya) {
var Za = Ya.map(function (_a) { return ga.pt(_a[0], _a[1]); });
if (Za.length >= 3 && (!ha.recorte || Za.every(function (_a) { return B(_a[0], _a[1], ha.recorte); }))) fa.hachura(Xa, [Za], null, true);
}
function Wa(Xa, Ya, Za) {
var _a = Ya.map(function (db) { return ga.pt(db[0], db[1]); });
if (!ha.recorte || _a.every(function (db) { return B(db[0], db[1], ha.recorte); })) { fa.poli(Xa, _a, Za); return; }
for (var $a = 0; $a + 1 < _a.length + (Za ? 1 : 0); $a++) { var ab = _a[$a], bb = _a[($a + 1) % _a.length], cb = x(ab[0], ab[1], bb[0], bb[1], ha.recorte); if (cb) fa.linha(Xa, cb[0], cb[1], cb[2], cb[3]); }
}
}
function I(ea, fa, ga) {
ga = ga || {};
var ha = a.Desenho2D; if (!ha) throw new Error("Desenho2D não carregou");
var ia = ha.normEstilo(fa), ja = c()[ia.pena] || c().media, ka = ia.escala / 1000;
var la = ga.doc || o({ unidade: "m" });
if (!ga.doc) la.escala = ia.escala;
var ma = ga.xf || { pt: function (Sa, Ta) { return [Sa, -Ta]; }, s: 1 };
var na = ga.prefixo || "";
var oa = ga.recorte || null;
var pa = ga.estiloCota || la.estiloCota("RA 1-" + ia.escala, { escala: ka, fator: 1, texto: ia.textoCota, casas: ia.unidade === "m" ? ia.casas : 0, traco: 1.6 });
var qa = la._usadas = la._usadas || {};
function ra(Sa, Ta, Ua) { return la.camada(na + Sa, Ta, Ua); }
var sa = ea.p6Estilos || null;
function ta(Sa) { return sa ? (sa[Sa] || sa._ || null) : null; }
function ua(Sa, Ta, Ua) {
if (!Sa || !Ta) return Sa;
var Va = Ta.meioTom ? "#9aa0a6" : String((Ua && ha.P6 && ha.P6.corDeCorte ? ha.P6.corDeCorte(Ta) : Ta.cor) || "").toLowerCase();
if (/^#[0-9a-f]{6}$/.test(Va) && Va !== "#000000") Sa.cor = Va;
if (r[Ta.padrao]) Sa.lt = r[Ta.padrao];
return Sa;
}
function va(Sa, Ta) {
var Ua = !ia.parede || ea.detalhe ? null : (Sa ? ha.paredeDaChave(ea, ia, Sa, Ta) : (ia.corteForcado ? null : ha.paredeFolha(ia, "alvenaria")));
if (Ua) return { pre: "solido", cor: Ua.cor, risco: Ua.risco };
if (!Sa) return ia.preenchimento === "vazio" ? null : { pre: ia.preenchimento };
if (ia.corteForcado && /wall|parede/i.test(Ta)) return ia.preenchimento === "vazio" ? null : { pre: ia.preenchimento };
var Va = q[Sa.preench]; if (!Va) return null;
if (Va === "solido" || Va === "cinza" || Va === "aco") return { pre: "solido", cor: Sa.meioTom ? "#cfd3d8" : (Sa.corPreench || { solido: "#3a3a3a", cinza: "#cfd3d8", aco: "#1f1f1f" }[Va]) };
return { pre: Va, cor: Sa.meioTom ? "#9aa0a6" : (Sa.corPreench || null) };
}
var wa = ea.linhas || [], xa = ea.linhasIfc || [], ya = ea.linhasK || [], za = ea.linhasCor || [];
wa.forEach(function (Sa, Ta) {
var Ua = ta(ya[Ta] || "_"); if (Ua && Ua.visivel === false) return;
var Va = h(xa[Ta]), Wa = ra(Va[0] + "-VISTA", ja.vista);
var Xa = ma.pt(Sa[0], Sa[1]), Ya = ma.pt(Sa[2], Sa[3]), Za = x(Xa[0], Xa[1], Ya[0], Ya[1], oa);
if (Za) { var _a = ua(la.linha(Wa, Za[0], Za[1], Za[2], Za[3]), Ua); if (_a && za[Ta]) _a.cor = za[Ta]; }
});
var Aa = sa && ha.P6 && ha.P6.paredes ? ha.P6.paredes({ cortes: (ea.cortes || []).filter(function (Sa) { return !i[Sa.fase]; }), p6Recorte: ea.p6Recorte }, ia) : {};
var Ba = [];
function Ca(Sa) { if (ia.parede) Ba.push(Sa); else Sa(); }
Object.keys(Aa).forEach(function (Sa) { Ca(function () {
var Ta = ta(Sa); if (Ta && (Ta.visivel === false || Ta.oculto)) return;
[[Aa[Sa].segs.ext, ra("ARQ-PAREDE-CORTE", ja.corte)], [ia.parede && ia.escala > 25 ? [] : Aa[Sa].segs.int, ra("ARQ-PAREDE-DIVISA", ja.vista)]].forEach(function (Ua) {
Ua[0].forEach(function (Va) { var Wa = ma.pt(Va[0], Va[1]), Xa = ma.pt(Va[2], Va[3]), Ya = x(Wa[0], Wa[1], Xa[0], Xa[1], oa); if (Ya) ua(la.linha(Ua[1], Ya[0], Ya[1], Ya[2], Ya[3]), Ta, true); });
});
}); });
function Da(Sa) {
var Ta = ea.detalhe, Ua = Infinity, Va = -Infinity, Wa = Infinity, Xa = -Infinity; if (!Ta || !/wall|parede/i.test(Sa.k || "")) return [];
(Sa.pts || []).forEach(function (Ya) { Ua = Math.min(Ua, Ya[0]); Va = Math.max(Va, Ya[0]); Wa = Math.min(Wa, Ya[1]); Xa = Math.max(Xa, Ya[1]); });
return (Ta.camadas || []).filter(function (Ya) { var Za = (Ya.x0 + Ya.x1) / 2, _a = (Ya.y0 + Ya.y1) / 2; return Ya.nucleo && Za > Ua && Za < Va && _a > Wa && _a < Xa; })
.map(function (Ya) { return [[Ya.x0, Ya.y0], [Ya.x1, Ya.y0], [Ya.x1, Ya.y1], [Ya.x0, Ya.y1]].map(function (Za) { return ma.pt(Za[0], Za[1]); }); });
}
var Ea = {};
(ea.cortes || []).forEach(function (Sa) {
var Ta = ta(Sa.k || "_"), Ua = !!Aa[Sa.k || "_"] && !Sa.arcos && (Sa.fechado || Sa.doRecorte), Va = Sa.semContorno || Ua; if (Ta && (Ta.visivel === false || Ta.oculto)) return;
var Wa = h(Sa.rev ? "IFCCOVERING.REVEST" : Sa.ifc), Xa = Wa[1] === "forte" ? ja.corte : Wa[1] === "medio" ? ja.marca : ja.vista;
var Ya = i[Sa.fase];
if (Ya) { if (Sa.semContorno) return;
var Za = ra(Wa[0] + "-" + Ya[0], Xa, Ya[1]), _a = (Sa.pts || []).map(function (lb) { return ma.pt(lb[0], lb[1]); });
if (_a.length < 2) return;
if (!oa || _a.every(function (lb) { return B(lb[0], lb[1], oa); })) { la.poli(Za, _a, !!Sa.fechado); return; }
for (var $a = 0; $a + 1 < _a.length + (Sa.fechado ? 1 : 0); $a++) { var ab = _a[$a], bb = _a[($a + 1) % _a.length], cb = x(ab[0], ab[1], bb[0], bb[1], oa); if (cb) la.linha(Za, cb[0], cb[1], cb[2], cb[3]); }
return;
}
var db = ra(Wa[0] + "-CORTE", Xa);
var eb = (Sa.pts || []).map(function (lb) { return ma.pt(lb[0], lb[1]); });
if (eb.length < 2) return;
var fb = !oa || eb.every(function (lb) { return B(lb[0], lb[1], oa); });
if (fb) {
if (!Va) Ca(function () { ua(la.poli(db, eb, !!Sa.fechado), Ta, true); });
var gb = Sa.fechado && eb.length >= 3 ? va(Ta, Sa.k || "_") : null, hb = gb ? (Ta ? Wa[0] + "|" + gb.pre + "|" + (gb.cor || "") : Wa[0]) : "";
if (gb) (Ea[hb] = Ea[hb] || { cat: Wa[0], pre: gb.pre, risco: gb.risco || null, cor: gb.cor || null, doEstilo: !!Ta, lacos: [] }).lacos.push.apply(Ea[hb].lacos, Da(Sa).length ? Da(Sa) : [eb]);
} else {
if (!Va) Ca(function () { for (var lb = 0; lb + 1 < eb.length + (Sa.fechado ? 1 : 0); lb++) {
var mb = eb[lb], nb = eb[(lb + 1) % eb.length], ob = x(mb[0], mb[1], nb[0], nb[1], oa);
if (ob) ua(la.linha(db, ob[0], ob[1], ob[2], ob[3]), Ta, true);
} });
var ib = ia.parede && Sa.fechado && eb.length >= 3 ? va(Ta, Sa.k || "_") : null, jb = ib && ib.pre === "solido" ? y(eb, oa) : null;
if (jb) { var kb = Ta ? Wa[0] + "|" + ib.pre + "|" + (ib.cor || "") : Wa[0]; (Ea[kb] = Ea[kb] || { cat: Wa[0], pre: ib.pre, risco: ib.risco || null, cor: ib.cor || null, doEstilo: !!Ta, lacos: [] }).lacos.push(jb); }
}
});
var Fa = ga.nivelDetalhe || ia.nivelDetalhe || "alto", Ga = ia.parede && ea.tipo === "planta" && Fa !== "baixo" ? ha.camadasFolha(ea.wf || [], ia) : null;
if (Ga) {
var Ha = {}; Ga.corpos.forEach(function (Sa) {
var Ta = Sa.pts.map(function (Ua) { return ma.pt(Ua[0], Ua[1]); }); if (oa && !Ta.every(function (Ua) { return B(Ua[0], Ua[1], oa); })) Ta = y(Ta, oa); if (Ta) (Ha[Sa.mat] = Ha[Sa.mat] || []).push(Ta);
});
Object.keys(Ha).sort().forEach(function (Sa) {
var Ta = ha.paredeFolha(ia, Sa), Ua = A(Ha[Sa]), Va = ra("HACHURA-ARQ-PAREDE", ja.cota);
Ua.forEach(function (Wa) { la.hachura(Va, Wa, null, true, { cor: Ta.cor }); });
if (Ta.risco) Ua.forEach(function (Wa) { la.hachura(Va, Wa, ha.PASSO_RISCO * ka * ma.s, false, { cor: Ta.risco }); });
});
}
var Ia = { cinza: { cor: "#cfd3d8" }, solido: { cor: "#3a3a3a" }, preto: { aci: 7 } };
var Ja = Object.keys(Ea); if (ia.parede) Ja = Ja.filter(function (Sa) { return !/PILAR/.test(Sa); }).concat(Ja.filter(function (Sa) { return /PILAR/.test(Sa); }));
Ja.forEach(function (Sa) {
var Ta = Ea[Sa], Ua = Ta.cat, Va = Ta.pre === "solido" && Ta.cor ? { cor: Ta.cor } : Ia[Ta.pre], Wa = p[Ta.pre] ? { padrao: Ta.pre } : null;
if (Ta.doEstilo && !Va && Ta.cor) { Wa = Wa || {}; Wa.cor = Ta.cor; }
if (Va) { la.hachura(ra("HACHURA-" + Ua, ja.cota), Ta.lacos, null, true, Va); if (Ta.risco) la.hachura(ra("HACHURA-" + Ua, ja.cota), Ta.lacos, ha.PASSO_RISCO * ka * ma.s, false, { cor: Ta.risco }); }
else la.hachura(ra("HACHURA-" + Ua, ja.cota), Ta.lacos, 1.6 * ka * ma.s, false, Wa);
});
Ba.forEach(function (Sa) { Sa(); });
if (Ga) {
var Ka = []; Object.keys(Aa).forEach(function (Sa) { var Ta = ta(Sa); if (!(Ta && (Ta.visivel === false || Ta.oculto))) Ka = Ka.concat(Aa[Sa].segs.ext); });
var La = []; Ga.uniao.forEach(function (Sa) { Sa.itens.forEach(function (Ta) { if (Ta.k === "camada" && Ta.hach !== "fino") La.push(Ta); }); });
z(ha.semDentes(ha.fechaFrestas(ha.bordasCamadas(La).ext), ha.dentesDe(ea.cortes)), Ka, 0.004).forEach(function (Sa) {
var Ta = ma.pt(Sa[0], Sa[1]), Ua = ma.pt(Sa[2], Sa[3]), Va = x(Ta[0], Ta[1], Ua[0], Ua[1], oa); if (Va) la.linha(ra("ARQ-PAREDE-CORTE", ja.corte), Va[0], Va[1], Va[2], Va[3]);
});
}
Object.keys(ea.linhasFase || {}).forEach(function (Sa) {
var Ta = i[Sa]; if (!Ta) return;
var Ua = ra("FASE-" + Ta[0] + "-VISTA", ja.vista, Ta[1]);
(ea.linhasFase[Sa] || []).forEach(function (Va) { var Wa = ma.pt(Va[0], Va[1]), Xa = ma.pt(Va[2], Va[3]), Ya = x(Wa[0], Wa[1], Xa[0], Xa[1], oa); if (Ya) la.linha(Ua, Ya[0], Ya[1], Ya[2], Ya[3]); });
});
if (ea.tipo === "planta") (ea.acima || []).forEach(function (Sa) {
if (!Sa) return;
var Ta = ra(h(Sa.t)[0] + "-ACIMA", ja.vista, Sa.cat === "cobertura" ? "TRACO-PONTO" : "PROJECAO");
if (Sa.segs) { Sa.segs.forEach(function (Za) { var _a = ma.pt(Za[0], Za[1]), $a = ma.pt(Za[2], Za[3]), ab = x(_a[0], _a[1], $a[0], $a[1], oa); if (ab) la.linha(Ta, ab[0], ab[1], ab[2], ab[3]); }); return; }
var Ua = (Sa.pts || []).map(function (Za) { return ma.pt(Za[0], Za[1]); }); if (Ua.length < 2) return;
if (!oa || Ua.every(function (Za) { return B(Za[0], Za[1], oa); })) { la.poli(Ta, Ua, Ua.length > 2); return; }
for (var Va = 0; Va < Ua.length; Va++) { var Wa = Ua[Va], Xa = Ua[(Va + 1) % Ua.length], Ya = x(Wa[0], Wa[1], Xa[0], Xa[1], oa); if (Ya) la.linha(Ta, Ya[0], Ya[1], Ya[2], Ya[3]); }
});
(ea.portas || []).forEach(function (Sa) {
if (!Sa) return;
var Ta = ra("ARQ-PORTA-FOLHA", ja.marca), Ua = ra("ARQ-PORTA-GIRO", ja.vista);
(Sa.folhas || []).forEach(function (Va) {
var Wa = (Va || []).map(function ($a) { return ma.pt($a[0], $a[1]); }); if (Wa.length < 2) return;
if (!oa || Wa.every(function ($a) { return B($a[0], $a[1], oa); })) { la.poli(Ta, Wa, true); return; }
for (var Xa = 0; Xa < Wa.length; Xa++) { var Ya = Wa[Xa], Za = Wa[(Xa + 1) % Wa.length], _a = x(Ya[0], Ya[1], Za[0], Za[1], oa); if (_a) la.linha(Ta, _a[0], _a[1], _a[2], _a[3]); }
});
(Sa.arcos || []).forEach(function (Va) {
if (!Va || !(Va.r > 0) || !Va.c || !Va.de || !Va.ate) return;
var Wa = ma.pt(Va.c[0], Va.c[1]), Xa = ma.pt(Va.de[0], Va.de[1]), Ya = ma.pt(Va.ate[0], Va.ate[1]), Za = Va.r * ma.s;
var _a = Math.atan2(Xa[1] - Wa[1], Xa[0] - Wa[0]) * 180 / Math.PI, $a = Math.atan2(Ya[1] - Wa[1], Ya[0] - Wa[0]) * 180 / Math.PI;
var ab = ((Xa[0] - Wa[0]) * (Ya[1] - Wa[1]) - (Xa[1] - Wa[1]) * (Ya[0] - Wa[0])) > 0, bb = ab ? _a : $a, cb = ab ? $a : _a;
if (!oa || (B(Wa[0] - Za, Wa[1] - Za, oa) && B(Wa[0] + Za, Wa[1] + Za, oa))) { la.arco(Ua, Wa[0], Wa[1], Za, (bb + 360) % 360, (cb + 360) % 360); return; }
var db = bb * Math.PI / 180, eb = ((cb - bb) % 360 + 360) % 360 * Math.PI / 180, fb = 24;
for (var gb = 0; gb < fb; gb++) {
var hb = db + eb * gb / fb, ib = db + eb * (gb + 1) / fb;
var jb = x(Wa[0] + Za * Math.cos(hb), Wa[1] + Za * Math.sin(hb), Wa[0] + Za * Math.cos(ib), Wa[1] + Za * Math.sin(ib), oa);
if (jb) la.linha(Ua, jb[0], jb[1], jb[2], jb[3]);
}
});
(Sa.linhas || []).forEach(function (Va) {
var Wa = ma.pt(Va[0], Va[1]), Xa = ma.pt(Va[2], Va[3]), Ya = x(Wa[0], Wa[1], Xa[0], Xa[1], oa);
if (Ya) la.linha(Ua, Ya[0], Ya[1], Ya[2], Ya[3]);
});
(Sa.detalhes || []).forEach(function (Va) {
var Wa = (Va || []).map(function (Xa) { return ma.pt(Xa[0], Xa[1]); }); if (Wa.length < 2) return;
if (!oa || Wa.every(function (Xa) { return B(Xa[0], Xa[1], oa); })) la.poli(Ua, Wa, true);
});
});
var Ma = ga.nivelDetalhe || ia.nivelDetalhe || "alto";
if (ea.tipo === "planta" && (ea.wf || []).length && Ma !== "baixo") {
var Na = {}, Oa = [];
function seguirWf(Sa, Ta, Ua) { return ra(Sa, Ta, Ua); }
function poliWf(Sa, Ta, Ua) {
if (!oa || Ta.every(function (Za) { return B(Za[0], Za[1], oa); })) { la.poli(Sa, Ta, Ua); return true; }
for (var Va = 0; Va < Ta.length; Va++) { var Wa = Ta[Va], Xa = Ta[(Va + 1) % Ta.length], Ya = x(Wa[0], Wa[1], Xa[0], Xa[1], oa); if (Ya) la.linha(Sa, Ya[0], Ya[1], Ya[2], Ya[3]); }
return false;
}
(Ga ? Ga.resto : ea.wf).forEach(function (Sa) {
(Sa.itens || []).forEach(function (Ta) {
if (Ta.k === "camada") {
var Ua = s[Ta.hach] || s.solido, Va = seguirWf(Ua[0], ja.vista), Wa = (Ta.pts || []).map(function (db) { return ma.pt(db[0], db[1]); });
if (Wa.length < 3) return;
if (poliWf(Va, Wa, true) && Ua[1]) { var Xa = Na[Va] || (Na[Va] = { pad: Ua[1], lacos: [], e: Ta.e }); Xa.lacos.push(Wa); }
} else if (Ta.k === "linha") {
var Ya = seguirWf(t[Ta.hach] || "WF-MEMBRANA", ja.corte, Ta.hach === "vapor" ? "TRACO-PONTO" : "TRACEJADO"), Za = ma.pt(Ta.a[0], Ta.a[1]), _a = ma.pt(Ta.b[0], Ta.b[1]), $a = x(Za[0], Za[1], _a[0], _a[1], oa);
if ($a) { var ab = la.linha(Ya, $a[0], $a[1], $a[2], $a[3]); if (ab) ab.lt = Ta.hach === "vapor" ? "TRACO-PONTO" : "TRACEJADO"; }
} else if (Ta.k === "montante" && Ma !== "medio") {
var bb = seguirWf(u(Ta.tipo), ja.corte), cb = (Ta.pts || []).map(function (db) { return ma.pt(db[0], db[1]); });
if (cb.length < 3) return;
if (poliWf(bb, cb, true)) { (Oa[bb] = Oa[bb] || []).push(cb); if (Oa.indexOf(bb) < 0) Oa.push(bb); }
}
});
if (Ma !== "medio") (Sa.cotas || []).forEach(function (Ta) {
var Ua = seguirWf("WF-COTA", ja.cota), Va = ma.pt(Ta.a[0], Ta.a[1]), Wa = ma.pt(Ta.b[0], Ta.b[1]);
if (oa && !(B(Va[0], Va[1], oa) && B(Wa[0], Wa[1], oa))) return;
var Xa = Math.atan2(Wa[1] - Va[1], Wa[0] - Va[0]) * 180 / Math.PI; if (Xa > 90 || Xa <= -90) Xa += 180;
la.linha(Ua, Va[0], Va[1], Wa[0], Wa[1]); la.texto(Ua, (Va[0] + Wa[0]) / 2, (Va[1] + Wa[1]) / 2, ia.textoCota * ka * ma.s * 0.7, String(Ta.texto), Xa, true);
});
});
Object.keys(Na).forEach(function (Sa) { var Ta = Na[Sa]; la.hachura(Sa, Ta.lacos, 0.6 * ka * ma.s, false, { padrao: Ta.pad }); });
Oa.forEach(function (Sa) { la.hachura(Sa, Oa[Sa], 1.6 * ka * ma.s, false, null); });
}
var Pa = ra("ANOT-COTA", ja.cota);
ha.cotas(ea, ia).forEach(function (Sa) {
var Ta, Ua, Va, Wa, Xa;
if (Sa.eixo === "h") { Ta = ma.pt(Sa.a, Sa.base); Ua = ma.pt(Sa.b, Sa.base); Va = ma.pt(Sa.a, Sa.linha); }
else { Ta = ma.pt(Sa.base, Sa.a); Ua = ma.pt(Sa.base, Sa.b); Va = ma.pt(Sa.linha, Sa.a); }
var Ya = Ua[0] - Ta[0], Za = Ua[1] - Ta[1];
Wa = Math.abs(Ya) >= Math.abs(Za) ? 0 : 90;
if (oa && !(B(Ta[0], Ta[1], oa) && B(Ua[0], Ua[1], oa))) return;
Xa = J(Ta, Ua, Va, Wa, Sa.valor, ia, ka * ma.s, Pa);
if (ia.corCotas) Xa.forEach(function ($a) { $a.cor = ia.corCotas; });
var _a = la.cota(Pa, pa, Ta, Ua, Va, Wa, Sa.valor * ma.s, ha.fmtMedida(Sa.valor, ia), Xa); if (_a && ia.corCotas) _a.cor = ia.corCotas;
});
if (ea.tipo === "planta" && ia.cotas) (ea.cotasModelo || []).forEach(function (Sa) {
var Ta = ma.pt(Sa.a[0], Sa.a[1]), Ua = ma.pt(Sa.b[0], Sa.b[1]);
var Va = Sa.b[0] - Sa.a[0], Wa = Sa.b[1] - Sa.a[1], Xa = Math.sqrt(Va * Va + Wa * Wa); if (!(Xa > 1e-6)) return;
var Ya = +Sa.off || 0, Za = Wa / Xa, _a = -Va / Xa, $a = ma.pt(Sa.a[0] + Za * Ya, Sa.a[1] + _a * Ya);
var ab = Math.atan2(Ua[1] - Ta[1], Ua[0] - Ta[0]) * 180 / Math.PI;
if (oa && !(B(Ta[0], Ta[1], oa) && B(Ua[0], Ua[1], oa))) return;
var bb = Sa.valor != null ? Sa.valor : Xa;
var cb = J(Ta, Ua, $a, ab, bb, ia, ka * ma.s, Pa); if (ia.corCotas) cb.forEach(function (eb) { eb.cor = ia.corCotas; });
var db = la.cota(Pa, pa, Ta, Ua, $a, ab, bb * ma.s, ha.fmtMedida(bb, ia), cb); if (db && ia.corCotas) db.cor = ia.corCotas;
});
var Qa = ga.svg || ha.svg(ea, ia, { titulo: ga.titulo || "" }).svg;
var Ra = {}; j.forEach(function (Sa) { Ra[Sa[1]] = la.especificar(na + Sa[1], Sa[1] === "ANOT-TITULO" || Sa[1] === "ANOT-EIXO" || Sa[1] === "ANOT-MARCA-CORTE" || Sa[1] === "ANOT-ESQUADRIA" ? ja.marca : Sa[1] === "CAD-VINCULO" ? ja.vista : ja.cota); });
Ra.ANOT = la.especificar(na + "ANOT", ja.cota);
H(Qa, la, ma, { recorte: oa, camadas: Ra, pular: { "d2-papel": 1, "d2-vista": 1, "d2-corte": 1, "d2-porta": 1, "d2-cota": 1, "d2-amb-alvo": 1, "d2-amb-cores": 1, "d2-amb-sel-l": 1, "d2-acima-l": 1, "d2-wf": 1, "d2-fase-demolido": 1, "d2-fase-temporario": 1, "d2-bloco-fundo": 1, "d2-p6-cima": 1, "d2-p6-alvo": 1, "d2-p6-contorno": 1, "d2-p6-divisa": 1, "d2-p6-sobre-louca": 1, "d2-det-recuo": 1 } });
la.camadasUsadas = Object.keys(qa);
return la;
}
function J(ea, fa, ga, ha, ia, ja, ka, la) {
var ma = ha * Math.PI / 180, na = Math.cos(ma), oa = Math.sin(ma), pa = -oa, qa = na;
function ra(Ca) { var Da = (Ca[0] - ga[0]) * na + (Ca[1] - ga[1]) * oa; return [ga[0] + na * Da, ga[1] + oa * Da]; }
var sa = ra(ea), ta = ra(fa), ua = [], va = 2 * ka, wa = 1.5 * ka, xa = 1.6 * ka;
[[ea, sa], [fa, ta]].forEach(function (Ca) {
var Da = Ca[1][0] - Ca[0][0], Ea = Ca[1][1] - Ca[0][1], Fa = Math.sqrt(Da * Da + Ea * Ea) || 1;
ua.push({ t: "LINE", camada: la, p: [Ca[0][0] + Da / Fa * wa, Ca[0][1] + Ea / Fa * wa, Ca[1][0] + Da / Fa * va, Ca[1][1] + Ea / Fa * va] });
});
ua.push({ t: "LINE", camada: la, p: [sa[0] - na * va, sa[1] - oa * va, ta[0] + na * va, ta[1] + oa * va] });
[sa, ta].forEach(function (Ca) { ua.push({ t: "LINE", camada: la, p: [Ca[0] - (na + pa) * xa * 0.5, Ca[1] - (oa + qa) * xa * 0.5, Ca[0] + (na + pa) * xa * 0.5, Ca[1] + (oa + qa) * xa * 0.5] }); });
var ya = (sa[0] + ta[0]) / 2 + pa * 0.8 * ka, za = (sa[1] + ta[1]) / 2 + qa * 0.8 * ka, Aa = ha; if (Aa > 90 || Aa <= -90) Aa += 180;
var Ba = a.Desenho2D;
ua.push({ t: "TEXT", camada: la, x: ya, y: za, h: ja.textoCota * ka * 0.7, s: Ba ? Ba.fmtMedida(ia, ja) : String(ia), ang: Aa, centro: true });
return ua;
}
function K(ea, fa) {
var ga = [], ha = [];
ea.forEach(function (xa) { for (var ya = 0; ya < xa.length; ya++) { var za = xa[ya], Aa = xa[(ya + 1) % xa.length]; if (Math.abs(za[1] - Aa[1]) < 1e-12) continue; ga.push(za[1] < Aa[1] ? [za[0], za[1], Aa[0], Aa[1]] : [Aa[0], Aa[1], za[0], za[1]]); } xa.forEach(function (Ba) { ha.push(Ba[1]); }); });
ha.sort(function (xa, ya) { return xa - ya; });
var ia = []; ha.forEach(function (xa) { if (!ia.length || xa - ia[ia.length - 1] > 1e-9) ia.push(xa); });
var ja = [];
function ka(xa, ya) { return xa[0] + (xa[2] - xa[0]) * (ya - xa[1]) / (xa[3] - xa[1]); }
for (var la = 0; la + 1 < ia.length; la++) {
var ma = ia[la], na = ia[la + 1], oa = (ma + na) / 2, pa = [];
ga.forEach(function (xa) { if (xa[1] <= oa && xa[3] > oa) pa.push({ a: xa, xm: ka(xa, oa) }); });
pa.sort(function (xa, ya) { return xa.xm - ya.xm; });
for (var qa = 0; qa + 1 < pa.length; qa += 2) {
var ra = pa[qa].a, sa = pa[qa + 1].a, ta = ka(ra, ma), ua = ka(ra, na), va = ka(sa, ma), wa = ka(sa, na);
ja.push({ t: "SOLID", camada: fa, q: [[ta, ma], [va, ma], [ua, na], [wa, na]] });
}
}
return ja;
}
function L(ea, fa, ga) {
var ha = Infinity, ia = -Infinity, ja = Infinity, ka = -Infinity, la = [];
ea.forEach(function (va) { for (var wa = 0; wa < va.length; wa++) { var xa = va[wa], ya = va[(wa + 1) % va.length]; la.push([xa[0], xa[1], ya[0], ya[1]]); if (xa[0] < ha) ha = xa[0]; if (xa[0] > ia) ia = xa[0]; if (xa[1] < ja) ja = xa[1]; if (xa[1] > ka) ka = xa[1]; } });
if (!isFinite(ha)) return [];
var ma = (+ga || 3.175) / Math.SQRT2, na = 2 * ma, oa = Math.ceil((ja - ia) / na), pa = Math.floor((ka - ha) / na);
if (pa - oa > 4000) { na = (ka - ha - (ja - ia)) / 4000; oa = Math.ceil((ja - ia) / na); pa = Math.floor((ka - ha) / na); }
var qa = [];
for (var ra = oa; ra <= pa; ra++) {
var sa = na * ra, ta = [];
la.forEach(function (va) { var wa = va[1] - va[0] - sa, xa = va[3] - va[2] - sa; if ((wa < 0 && xa >= 0) || (wa >= 0 && xa < 0)) { var ya = wa / (wa - xa); ta.push(va[0] + ya * (va[2] - va[0])); } });
ta.sort(function (va, wa) { return va - wa; });
for (var ua = 0; ua + 1 < ta.length; ua += 2) if (ta[ua + 1] - ta[ua] > 1e-9) qa.push({ t: "LINE", camada: fa, p: [ta[ua], ta[ua] + sa, ta[ua + 1], ta[ua + 1] + sa] });
}
return qa;
}
function M(ea, fa, ga, ha) {
var ia = ga.a * Math.PI / 180, ja = Math.cos(ia), ka = Math.sin(ia), la = -ka, ma = ja, na = [], oa = Infinity, pa = -Infinity, qa = [];
ea.forEach(function (Oa) { for (var Pa = 0; Pa < Oa.length; Pa++) { var Qa = Oa[Pa], Ra = Oa[(Pa + 1) % Oa.length]; na.push([Qa[0], Qa[1], Ra[0], Ra[1]]); var Sa = la * Qa[0] + ma * Qa[1]; if (Sa < oa) oa = Sa; if (Sa > pa) pa = Sa; } });
var ra = ga.dyl * ha, sa = ga.dxl * ha; if (!isFinite(oa) || !(Math.abs(ra) > 1e-12)) return [];
var ta = Math.ceil(oa / ra), ua = Math.floor(pa / ra); if (ra < 0) { var va = ta; ta = Math.ceil(pa / ra); ua = Math.floor(oa / ra); void va; }
if (ua - ta > 4000) return [];
var wa = (ga.dash || []).map(function (Oa) { return Oa * ha; }), xa = 0; wa.forEach(function (Oa) { xa += Math.abs(Oa); });
for (var ya = ta; ya <= ua; ya++) {
var za = ra * ya, Aa = sa * ya, Ba = [];
na.forEach(function (Oa) { var Pa = la * Oa[0] + ma * Oa[1] - za, Qa = la * Oa[2] + ma * Oa[3] - za; if ((Pa < 0 && Qa >= 0) || (Pa >= 0 && Qa < 0)) { var Ra = Pa / (Pa - Qa); Ba.push(ja * (Oa[0] + Ra * (Oa[2] - Oa[0])) + ka * (Oa[1] + Ra * (Oa[3] - Oa[1]))); } });
Ba.sort(function (Oa, Pa) { return Oa - Pa; });
for (var Ca = 0; Ca + 1 < Ba.length; Ca += 2) {
var Da = Ba[Ca], Ea = Ba[Ca + 1];
function seg(Oa, Pa) { if (Pa - Oa < 1e-9 && !(ga.dash && Pa === Oa)) return; qa.push({ t: "LINE", camada: fa, p: [la * za + ja * Oa, ma * za + ka * Oa, la * za + ja * Pa, ma * za + ka * Pa] }); }
if (!(xa > 1e-9)) { seg(Da, Ea); continue; }
var Fa = Math.floor((Da - Aa) / xa) - 1, Ga = 0;
for (var Ha = Fa; Ga < 100000; Ha++, Ga++) {
var Ia = Aa + Ha * xa; if (Ia > Ea) break;
var Ja = Ia;
for (var Ka = 0; Ka < wa.length; Ka++) {
var La = Math.abs(wa[Ka]);
if (wa[Ka] >= 0) { var Ma = Math.max(Ja, Da), Na = Math.min(Ja + La, Ea); if (La === 0) { if (Ja >= Da && Ja <= Ea) seg(Ja, Ja + 0.05 * ha); } else if (Na > Ma) seg(Ma, Na); }
Ja += La;
}
}
}
}
return qa;
}
function N(ea) {
if (ea.t !== "TEXT" || (!ea.centro && !ea.direita)) return ea;
var fa = a.SvgPdf; if (!fa && typeof require === "function") { try { fa = require("./svgpdf.js"); } catch (ka) { fa = null; } }
var ga = fa && fa.largura ? fa.largura(String(ea.s == null ? "" : ea.s), ea.h / 0.716, false) : String(ea.s == null ? "" : ea.s).length * ea.h * 0.85;
if (ea.est === "RA-VERDANA") ga *= 1.14;
var ha = ea.direita ? 1 : 0.5, ia = (+ea.ang || 0) * Math.PI / 180, ja = {};
Object.keys(ea).forEach(function (ka) { ja[ka] = ea[ka]; });
ja.x = ea.x - ha * ga * Math.cos(ia); ja.y = ea.y - ha * ga * Math.sin(ia); ja.centro = false; ja.direita = false;
return ja;
}
function O(ea, fa) {
var ga = !!(fa && fa.hachuraGeometria);
function ha(ja) {
var ka = [];
(ja || []).forEach(function (la) {
if (la.t === "TEXT") { ka.push(N(la)); return; }
if (la.t === "SOLID" && la.cor && la.reserva === 255) return;
if (la.t === "SOLID" && la.cor && la.reserva != null && la.aci == null) { var ma = {}; Object.keys(la).forEach(function (pa) { ma[pa] = la[pa]; }); ma.aci = la.reserva; delete ma.cor; ka.push(ma); return; }
if (la.t !== "HATCH" || !ga) { ka.push(la); return; }
var na;
if (!la.solido && la.padrao && p[la.padrao]) {
na = []; p[la.padrao].fam.forEach(function (pa) { M(la.lacos, la.camada, pa, +la.espaco || 3.175).forEach(function (qa) { na.push(qa); }); });
} else na = la.solido ? K(la.lacos, la.camada) : L(la.lacos, la.camada, la.espaco);
na.forEach(function (pa) { if (la.cor) pa.cor = la.cor; if (la.aci != null) pa.aci = la.aci; });
for (var oa = 0; oa < na.length; oa++) ka.push(na[oa]);
});
return ka;
}
var ia = {}; Object.keys(ea).forEach(function (ja) { ia[ja] = ea[ja]; });
ia.entidades = ha(ea.entidades);
ia.blocos = (ea.blocos || []).map(function (ja) { var ka = {}; Object.keys(ja).forEach(function (la) { ka[la] = ja[la]; }); ka.ents = ha(ja.ents); return ka; });
ia.layouts = (ea.layouts || []).map(function (ja) { var ka = {}; Object.keys(ja).forEach(function (la) { ka[la] = ja[la]; }); ka.ents = ha(ja.ents); return ka; });
return ia;
}
function P(ea) { return O(ea, { hachuraGeometria: true }); }
function Q(ea, fa, ga, ha, ia, ja) {
var ka = -ja * Math.PI / 180, la = Math.cos(ka), ma = Math.sin(ka);
function na(ra, sa) { var ta = ra - ha, ua = sa - ia; return [ha + ta * la - ua * ma, ia + ta * ma + ua * la]; }
function oa(ra) {
if (ra.t === "LINE") { var sa = na(ra.p[0], ra.p[1]), ta = na(ra.p[2], ra.p[3]); ra.p = [sa[0], sa[1], ta[0], ta[1]]; }
else if (ra.t === "LWPOLYLINE") ra.pts = ra.pts.map(function (xa) { return na(xa[0], xa[1]); });
else if (ra.t === "CIRCLE") { var ua = na(ra.x, ra.y); ra.x = ua[0]; ra.y = ua[1]; }
else if (ra.t === "ARC") { var va = na(ra.x, ra.y); ra.x = va[0]; ra.y = va[1]; ra.a0 = (ra.a0 - ja + 720) % 360; ra.a1 = (ra.a1 - ja + 720) % 360; }
else if (ra.t === "TEXT") { var wa = na(ra.x, ra.y); ra.x = wa[0]; ra.y = wa[1]; ra.ang = (((+ra.ang || 0) - ja) % 360 + 360) % 360; }
else if (ra.t === "DIMENSION") { ra.p1 = na(ra.p1[0], ra.p1[1]); ra.p2 = na(ra.p2[0], ra.p2[1]); ra.pl = na(ra.pl[0], ra.pl[1]); ra.ang = (((+ra.ang || 0) - ja) % 360 + 360) % 360; }
else if (ra.t === "HATCH") ra.lacos = (ra.lacos || []).map(function (xa) { return (xa || []).map(function (ya) { return na(ya[0], ya[1]); }); });
}
for (var pa = fa; pa < ea.entidades.length; pa++) oa(ea.entidades[pa]);
for (var qa = ga; qa < ea.blocos.length; qa++) (ea.blocos[qa].ents || []).forEach(oa);
}
function R(ea, fa, ga, ha, ia) {
ia = ia || {};
var ja = ga.papel, ka = o({ unidade: "mm" }), la = a.Prancha, ma = c().media;
ka.escala = 1;
function na(va) { return ja.h - va; }
var oa = T(ka, ga), pa = ka.camada("FOLHA-CARIMBO", 0.25), qa = ka.camada("FOLHA-CARIMBO-TEXTO", 0.18), ra = ka.camada("FOLHA-PAPEL", 0.13);
function sa(va, wa, xa, ya, za) { ka.poli(va, [[wa, na(xa)], [wa + ya, na(xa)], [wa + ya, na(xa + za)], [wa, na(xa + za)]], true); }
sa(ra, 0, 0, ja.w, ja.h);
sa(oa, ga.moldura.x, ga.moldura.y, ga.moldura.w, ga.moldura.h);
var ta = ka.camada("FOLHA-TITULO-VISTA", ma.marca), ua = ka.camada("FOLHA-TITULO-VISTA-TEXTO", ma.cota);
(fa.blocos || []).forEach(function (va) {
if (va.tipo !== "viewport") return;
var wa = ha && ((va.escalaPropria && ha[va.vistaId + "@" + va.escala]) || ha[va.vistaId]);
if (!wa || !wa.dados) { ka.avisos.push("vista " + (va.tituloVista || va.vistaId) + " sem desenho"); return; }
var xa = +va.escala || 50, ya = 1000 / xa, za = va.recorte ? { x: va.recorte.x0, y: va.recorte.y0, w: va.recorte.x1 - va.recorte.x0, h: va.recorte.y1 - va.recorte.y0 } : wa.vb;
var Aa = va.rot === 90 || va.rot === 180 || va.rot === 270 ? va.rot : 0, Ba = Aa === 90 || Aa === 270, Ca = Ba ? va.h : va.w, Da = Ba ? va.w : va.h, Ea = va.x + va.w / 2 - Ca / 2, Fa = va.y + va.h / 2 - Da / 2, Ga = ka.entidades.length, Ha = ka.blocos.length;
var Ia = Math.min(Ca / (za.w * ya), Da / (za.h * ya)), Ja = ya * Ia, Ka = Ea + (Ca - za.w * Ja) / 2, La = Fa + (Da - za.h * Ja) / 2;
var Ma = { pt: function (Za, _a) { return [Ka + (Za - za.x) * Ja, na(La + (_a - za.y) * Ja)]; }, s: Ja };
var Na = {}; Object.keys(wa.estilo || {}).forEach(function (Za) { Na[Za] = wa.estilo[Za]; }); Na.escala = xa; Na.titulo = false;
var Oa = a.Desenho2D.normEstilo(Na);
var Pa = ka.estiloCota("RA folha 1-" + xa, { escala: 1, fator: 1 / Ja, texto: Oa.textoCota, casas: Oa.unidade === "m" ? Oa.casas : 0, traco: 1.6 });
var Qa = ga.moldura, Ra = Aa ? Ea : Math.max(va.x, Qa.x), Sa = Aa ? Ea + Ca : Math.min(va.x + va.w, Qa.x + Qa.w), Ta = Aa ? Fa : Math.max(va.y, Qa.y), Ua = Aa ? Fa + Da : Math.min(va.y + va.h, Qa.y + Qa.h);
if (Sa - Ra < 1 || Ua - Ta < 1) { ka.avisos.push("vista " + (va.tituloVista || va.vistaId) + " fora da folha"); return; }
I(wa.dados, Oa, { doc: ka, xf: Ma, recorte: { x0: Ra, x1: Sa, y0: na(Ua), y1: na(Ta) }, estiloCota: Pa, svg: wa.svgSemTitulo });
if (Aa) Q(ka, Ga, Ha, va.x + va.w / 2, na(va.y + va.h / 2), Aa);
if (va.mostrarTitulo !== false && va.y + va.h + 10 <= ga.moldura.y + ga.moldura.h) {
var Va = va.y + va.h + 6, Wa = 4;
ka.circulo(ta, va.x + Wa, na(Va), Wa);
var Xa = ga.norma ? 2.5 : 0;
ka.texto(ua, va.x + Wa, na(Va) - 1.2, Math.max(Xa, 2.2), va.numeroDetalhe || "", 0, true);
var Ya = String(va.tituloVista || "").toUpperCase();
ka.texto(ua, va.x + 2 * Wa + 2, na(Va) + 0.6, Math.max(Xa, 3.5 * 0.7), Ya, 0, false);
ka.linha(ta, va.x + 2 * Wa, na(Va), va.x + Math.max(2 * Wa + 40, Math.min(va.w, 2 * Wa + 4 + Ya.length * 2.1)), na(Va));
ka.texto(ua, va.x + 2 * Wa + 2, na(Va) - 3.6, Math.max(Xa, 2.5 * 0.7), "ESC 1:" + xa, 0, false);
}
});
V(ka, ea, fa, ga, ia, na, pa, qa, oa);
return ka;
}
function S(ea, fa, ga, ha, ia, ja) {
ja = ja || {};
var ka = ha.papel, la = c().media, ma = ha.moldura, na = ja.modelo || (ja.modelo = { x: 0, topo: 0, altLinha: 0 });
function oa(Ca) { return ka.h - Ca; }
var pa = String(ja.nome || ga.numero || ("F" + ga.n));
var qa = ea.layout(pa, ka.w, ka.h, { papel: ja.papelNome ? ja.papelNome(ka.w, ka.h) : "", ctb: ja.ctbNome, camadaVp: "DEFPOINTS" });
var ra = { nome: pa, w: ka.w, h: ka.h, papel: qa.opts.papel, viewports: [], formato: ga.formato || "", titulo: ga.conteudo || "" };
var sa = T(ea, ha), ta = ea.camada("FOLHA-CARIMBO", 0.25), ua = ea.camada("FOLHA-CARIMBO-TEXTO", 0.18);
var va = ea.camada("FOLHA-TITULO-VISTA", la.marca), wa = ea.camada("FOLHA-TITULO-VISTA-TEXTO", la.cota);
var xa = [];
(ga.blocos || []).forEach(function (Ca) {
if (Ca.tipo !== "viewport") return;
var Da = ia && ((Ca.escalaPropria && ia[Ca.vistaId + "@" + Ca.escala]) || ia[Ca.vistaId]);
if (!Da || !Da.dados) { ea.avisos.push("vista " + (Ca.tituloVista || Ca.vistaId) + " sem desenho"); return; }
if (Ca.rot) ea.avisos.push(pa + ": a vista \"" + (Ca.tituloVista || Ca.vistaId) + "\" está girada " + Ca.rot + "° na folha; no arquivo CAD único a viewport sai SEM o giro (pendência: o DXF da folha e o PDF saem girados).");
var Ea = +Ca.escala || 50, Fa = 1000 / Ea, Ga = Ca.recorte ? { x: Ca.recorte.x0, y: Ca.recorte.y0, w: Ca.recorte.x1 - Ca.recorte.x0, h: Ca.recorte.y1 - Ca.recorte.y0 } : Da.vb;
var Ha = Math.max(Ca.x, ma.x), Ia = Math.min(Ca.x + Ca.w, ma.x + ma.w), Ja = Math.max(Ca.y, ma.y), Ka = Math.min(Ca.y + Ca.h, ma.y + ma.h);
if (Ia - Ha < 1 || Ka - Ja < 1) { ea.avisos.push("vista " + (Ca.tituloVista || Ca.vistaId) + " fora da folha"); return; }
xa.push({ b: Ca, v: Da, esc: Ea, f: Fa, vb: Ga, caixa: [Ha, Ja, Ia, Ka] });
});
var ya = na.x = 0, za = na.topo, Aa = 0, Ba = 5;
xa.forEach(function (Ca) {
Ca.mx0 = ya; Ca.my0 = za - Ca.vb.h; ya += Ca.vb.w + Ba; if (Ca.vb.h > Aa) Aa = Ca.vb.h;
var Da = {}; Object.keys(Ca.v.estilo || {}).forEach(function (Ia) { Da[Ia] = Ca.v.estilo[Ia]; }); Da.escala = Ca.esc; Da.titulo = false;
var Ea = a.Desenho2D.normEstilo(Da);
var Fa = { pt: function (Ia, Ja) { return [Ca.mx0 + (Ia - Ca.vb.x), Ca.my0 + (Ca.vb.y + Ca.vb.h - Ja)]; }, s: 1 };
var Ga = { x0: Ca.mx0, x1: Ca.mx0 + Ca.vb.w, y0: Ca.my0, y1: Ca.my0 + Ca.vb.h };
var Ha = ea.entidades.length;
I(Ca.v.dados, Ea, { doc: ea, xf: Fa, recorte: Ga, svg: Ca.v.svgSemTitulo });
ea.texto(ea.camada("DEFPOINTS"), Ca.mx0, Ca.my0 + Ca.vb.h + 0.6, Math.max(0.3, 4 * Ca.esc / 1000), pa + " | " + (Ca.b.tituloVista || Ca.b.vistaId) + " | 1:" + Ca.esc, 0, false);
ea.poli("DEFPOINTS", [[Ga.x0 - 0.3, Ga.y0 - 0.3], [Ga.x1 + 0.3, Ga.y0 - 0.3], [Ga.x1 + 0.3, Ga.y1 + 0.3], [Ga.x0 - 0.3, Ga.y1 + 0.3]], true);
Ca.nEnts = ea.entidades.length - Ha;
});
na.topo = za - (Aa || 0) - (xa.length ? 14 : 0);
ea.paper(qa, function () {
ea.poli(sa, [[ma.x, oa(ma.y)], [ma.x + ma.w, oa(ma.y)], [ma.x + ma.w, oa(ma.y + ma.h)], [ma.x, oa(ma.y + ma.h)]], true);
xa.forEach(function (Ca) {
var Da = Ca.b;
if (Da.mostrarTitulo !== false && Da.y + Da.h + 10 <= ma.y + ma.h) {
var Ea = Da.y + Da.h + 6, Fa = 4;
ea.circulo(va, Da.x + Fa, oa(Ea), Fa);
var Ga = ha.norma ? 2.5 : 0;
ea.texto(wa, Da.x + Fa, oa(Ea) - 1.2, Math.max(Ga, 2.2), Da.numeroDetalhe || "", 0, true);
var Ha = String(Da.tituloVista || "").toUpperCase();
ea.texto(wa, Da.x + 2 * Fa + 2, oa(Ea) + 0.6, Math.max(Ga, 3.5 * 0.7), Ha, 0, false);
ea.linha(va, Da.x + 2 * Fa, oa(Ea), Da.x + Math.max(2 * Fa + 40, Math.min(Da.w, 2 * Fa + 4 + Ha.length * 2.1)), oa(Ea));
ea.texto(wa, Da.x + 2 * Fa + 2, oa(Ea) - 3.6, Math.max(Ga, 2.5 * 0.7), "ESC 1:" + Ca.esc, 0, false);
}
});
V(ea, fa, ga, ha, ja, oa, ta, ua, sa);
});
xa.forEach(function (Ca) {
var Da = Ca.b, Ea = Ca.f, Fa = Da.x + (Da.w - Ca.vb.w * Ea) / 2, Ga = Da.y + (Da.h - Ca.vb.h * Ea) / 2;
var Ha = Math.max(Ca.caixa[0], Fa), Ia = Math.min(Ca.caixa[2], Fa + Ca.vb.w * Ea), Ja = Math.max(Ca.caixa[1], Ga), Ka = Math.min(Ca.caixa[3], Ga + Ca.vb.h * Ea);
if (Ia - Ha < 1 || Ka - Ja < 1) { ea.avisos.push("vista " + (Da.tituloVista || Da.vistaId) + " sem área visível na folha"); return; }
if (Da.w < Ca.vb.w * Ea - 0.5 || Da.h < Ca.vb.h * Ea - 0.5) ea.avisos.push(pa + ": a vista \"" + (Da.tituloVista || Da.vistaId) + "\" não cabe no quadro em 1:" + Ca.esc + " (a viewport recorta o excedente)");
var La = (Ha + Ia) / 2, Ma = (Ja + Ka) / 2, Na = Ka - Ja;
var Oa = Ca.mx0 + (La - Fa) / Ea, Pa = Ca.my0 + Ca.vb.h - (Ma - Ga) / Ea;
var Qa = ea.viewport(qa, La, oa(Ma), Ia - Ha, Na, Oa, Pa, Na * Ca.esc / 1000, { travada: true });
Qa.id = ra.viewports.length + 2;
ra.viewports.push({ vista: Da.tituloVista || Da.vistaId, escala: Ca.esc, w: Ia - Ha, h: Na, altura: Na * Ca.esc / 1000, mx: Oa, my: Pa, entidades: Ca.nEnts });
});
return ra;
}
function T(ea, fa) { return fa.norma && fa.linhaQuadro > 0.7 ? ea.camada("FOLHA-MOLDURA-1", fa.linhaQuadro) : ea.camada("FOLHA-MOLDURA", 0.70); }
function U(ea, fa, ga, ha, ia, ja) {
var ka = a.FolhaNorma; if (!ka || !ha.norma) return;
var la = ka.elementos(fa, ga, ha, { empresa: ia.empresa });
la.linhas.forEach(function (ma) {
var na = ea.camada(ma.c + (ma.e === 0.35 && ma.c === "FOLHA-QR" ? "-LINHA" : ""), ma.e, ma.tr ? "TRACEJADO" : null, ma.tr ? 8 : 7);
ea.linha(na, ma.x1, ja(ma.y1), ma.x2, ja(ma.y2));
});
la.textos.forEach(function (ma) { ea.texto(ea.camada(ma.c + "-TEXTO", 0.25, null, ma.cor === "#111" ? 7 : 8), ma.x, ja(ma.y), ma.h, ma.s, 0, ma.al === "C"); });
if (la.qr) _(ea, "FOLHA-QR", ka.rasterQr(la.qr), la.qr.x, la.qr.y, la.qr.tam, la.qr.tam, ja);
la.avisos.forEach(function (ma) { if (ea.avisos.indexOf(ma) < 0) ea.avisos.push(ma); });
}
function V(ea, fa, ga, ha, ia, ja, ka, la, ma) {
var na = a.Prancha;
function oa(sa, ta, ua, va, wa) { ea.poli(sa, [[ta, ja(ua)], [ta + va, ja(ua)], [ta + va, ja(ua + wa)], [ta, ja(ua + wa)]], true); }
(ga.blocos || []).forEach(function (sa) {
if (sa.tipo === "viewport") return;
if (sa.tipo === "texto") {
var ta = na && na.camposDoTexto ? na.camposDoTexto(fa, ga, ia.projeto, ia.empresa) : null, ua = ha.norma ? Math.max(2.5, +sa.alt || 0) : sa.alt, va = ua > 0 ? ua : 2.0, wa = ua > 0 ? ua / 0.716 * 1.3 : 3.6;
var xa = sa.cor ? ea.camada("FOLHA-TEXTO-C" + X(sa.cor), 0.18, null, X(sa.cor)) : la;
(sa.linhas || []).forEach(function (ya, za) {
if (ta && na.autotexto) ya = na.autotexto(ya, ta);
var Aa = sa.x; if (sa.alinh === "centro") Aa = sa.x + sa.w / 2; else if (sa.alinh === "direita") Aa = sa.x + sa.w - String(ya).length * va * 0.85;
ea.texto(xa, Aa, ja(sa.y + (ua > 0 ? ua / 0.716 + za * wa : 3 + za * wa)), va, ya, 0, sa.alinh === "centro");
});
return;
}
if (sa.tipo === "tabela") { $(ea, ka, la, sa, ja, ha.norma); return; }
if (sa.tipo === "desenho") { Y(ea, sa, ja, la, ia, ha.norma); return; }
oa(ka, sa.x, sa.y, sa.w, sa.h);
ea.texto(la, sa.x + sa.w / 2, ja(sa.y + sa.h / 2), ha.norma ? 2.5 : 2.2, (sa.tipo === "vista" ? "Vista 3D: " : "Imagem: ") + (sa.titulo || "") + " (no PDF)", 0, true);
if (sa.titulo) ea.texto(la, sa.x, ja(sa.y + sa.h + 5), 3.0, sa.titulo, 0, false);
});
var pa = ha.coluna, qa = ha.carimbo;
if (ha.norma && ha.qr && ha.qr.faixaY !== undefined) qa = { y: ha.qr.faixaY };
if (ha.semColuna && ha.notas) { pa = ha.notas; qa = { y: pa.y + pa.h }; }
if (!ha.semColuna) ea.linha(ma, pa.x, ja(pa.y), pa.x, ja(pa.y + pa.h));
var ra = pa.y + 6;
(fa.coluna || []).forEach(function (sa) {
ea.texto(la, pa.x + 3, ja(ra), ha.norma ? 2.5 : 2.2, sa.titulo, 0, false); ra += ha.norma ? 4.8 : 4.2;
(sa.itens || []).forEach(function (ta) { if (ra < qa.y - 4) { ea.texto(la, pa.x + 5, ja(ra), ha.norma ? 2.5 : 1.8, "- " + ta, 0, false); ra += ha.norma ? 4.4 : 3.4; } });
ra += 2;
});
U(ea, fa, ga, ha, ia, ja);
if (na && na.modeloCarimbo && na.modeloCarimbo(fa) === "RA" && na.carimboRA) aa(ea, fa, ga, ha, ia, ja);
else ba(ea, ma, ka, la, fa, ga, ha, ia.projeto, ja);
}
var W = [["#000000", 7], ["#ff0000", 1], ["#ffff00", 2], ["#00ff00", 3], ["#00ffff", 4], ["#0000ff", 5], ["#ff00ff", 6], ["#808080", 8]];
function X(ea) {
var fa = String(ea || "#000000"), ga = parseInt(fa.slice(1, 3), 16), ha = parseInt(fa.slice(3, 5), 16), ia = parseInt(fa.slice(5, 7), 16), ja = 7, ka = 1e9;
W.forEach(function (la) { var ma = la[0], na = Math.pow(ga - parseInt(ma.slice(1, 3), 16), 2) + Math.pow(ha - parseInt(ma.slice(3, 5), 16), 2) + Math.pow(ia - parseInt(ma.slice(5, 7), 16), 2); if (na < ka) { ka = na; ja = la[1]; } });
return ja;
}
function Y(ea, fa, ga, ha, ia, ja) {
var ka = a.FolhaDesenho; if (!ka) return;
var la = fa.esp || 0.25, ma = X(fa.cor), na = "FOLHA-DESENHO-" + String(la).replace(".", "_") + "-C" + ma, oa = ea.camada(na, la, null, ma);
ka.primitivas(fa).forEach(function (qa) {
var ra = null, sa = oa, ta = ma;
if (qa.so === "encaixe") return;
var ua = qa.cor && qa.t !== "texto" ? X(qa.cor) : ma;
if ((qa.esp && qa.esp !== la) || ua !== ma) sa = ea.camada("FOLHA-DESENHO-" + String(qa.esp || la).replace(".", "_") + "-C" + ua, qa.esp || la, null, ua);
if (qa.preench && qa.pts && !qa.semDxf) ea.hachura(sa, [qa.pts.map(function (Ca) { return [Ca[0], ga(Ca[1])]; })], null, true, { cor: qa.preench, aci: X(qa.preench) });
if (qa.t === "linha") ra = ea.linha(sa, qa.p[0], ga(qa.p[1]), qa.p[2], ga(qa.p[3]));
else if (qa.t === "poli") { if (!qa.semTraco) ra = ea.poli(sa, qa.pts.map(function (Ca) { return [Ca[0], ga(Ca[1])]; }), qa.fechada); }
else if (qa.t === "circulo") { ra = ea.circulo(sa, qa.x, ga(qa.y), qa.r); if (qa.cheio && qa.r > 0) { var va = []; for (var wa = 0; wa < 8; wa++) va.push([qa.x + qa.r * Math.cos(wa * Math.PI / 4), ga(qa.y) + qa.r * Math.sin(wa * Math.PI / 4)]); ea.hachura(sa, [va], null, true); } }
else if (qa.t === "arco") ra = ea.arco(sa, qa.x, ga(qa.y), qa.r, qa.a0, qa.a1);
else if (qa.t === "texto") {
var xa = ja ? Math.max(2.5, qa.h * 0.7) : qa.h * 0.7, ya = qa.ang || 0, za = qa.x, Aa = ga(qa.y), Ba = qa.ancora !== "end" ? 0 : a.SvgPdf && a.SvgPdf.largura ? a.SvgPdf.largura(String(qa.s), qa.h, !!qa.negrito) : String(qa.s).length * xa * 0.85;
if (Ba) { za -= Ba * Math.cos(ya * Math.PI / 180); Aa -= Ba * Math.sin(ya * Math.PI / 180); }
ea.texto(qa.cor ? ea.camada("FOLHA-TEXTO-C" + X(qa.cor), 0.18, null, X(qa.cor)) : ha, za, Aa, xa, qa.s, ya, qa.ancora ? qa.ancora === "middle" : qa.centro);
}
if (ra && ((fa.trac && qa.trac !== false && !qa.motivo) || qa.dash)) ra.lt = "TRACEJADO";
});
if (fa.forma === "imagem") {
var pa = fa._raster || (ia && ia.rasters && ia.rasters[fa.chave]);
if (!_(ea, "RA-FOLHA-IMAGEM", pa, fa.x, fa.y, fa.w, fa.h, ga)) {
ea.texto(ha, fa.x + fa.w / 2, ga(fa.y + fa.h / 2), 2.2, "Imagem/logo (no PDF)", 0, true);
if (ea.avisos.indexOf("Imagem/logo da folha nao vai para o DXF (so no PDF).") < 0) ea.avisos.push("Imagem/logo da folha nao vai para o DXF (so no PDF).");
}
}
}
function Z(ea, fa, ga) {
var ha = a.DxfRaster, ia = 2166136261 >>> 0, ja;
var ka = ga.retangulos, la;
for (la = 0; la < ka.length; la++) { var ma = ka[la], na = [ma.x, ma.y, ma.w, ma.h, ma.rgb]; for (ja = 0; ja < 5; ja++) { ia = (ia ^ (na[ja] & 0xFFFF)) >>> 0; ia = Math.imul ? (Math.imul(ia, 16777619) >>> 0) : (((ia * 16777619) % 4294967296) >>> 0); } }
var oa = fa === "RA-CARIMBO-LOGO" ? "RA_LOGO_" : "RA_IMAGEM_", pa = ia.toString(16).toUpperCase(); while (pa.length < 8) pa = "0" + pa;
var qa = oa + pa + "_" + ga.w + "X" + ga.h + "_" + ka.length;
ea._blocosRaster = ea._blocosRaster || {};
if (!ea._blocosRaster[qa]) {
ea._blocosRaster[qa] = 1;
ea.camada(fa);
var ra = ha.solidos(ga, 0, 0, ga.w, ga.h, function (sa) { return ga.h - sa; }).map(function (sa) {
var ta = sa.rgb.toString(16); while (ta.length < 6) ta = "0" + ta;
return { t: "SOLID", camada: fa, q: sa.q, cor: "#" + ta, reserva: ha.aci256(sa.rgb) };
});
ea.blocos.push({ nome: qa, ents: ra, nomeado: true });
}
return qa;
}
function _(ea, fa, ga, ha, ia, ja, ka, la) {
var ma = a.DxfRaster;
if (!ma || !ga || ga.ok === false || !ga.retangulos || !ga.retangulos.length || !(ja > 0) || !(ka > 0)) return false;
if (!ea.specs[n(fa)]) ea.especificar(fa, 0.18, null, 7);
var na = ma.encaixar(ga, ha, ia, ja, ka), oa = Z(ea, fa, ga);
ea.add({ t: "INSERT", camada: fa, bloco: oa, x: na.ox, y: la(na.oy + ga.h * na.s), s: na.s });
return true;
}
function $(ea, fa, ga, ha, ia, ja) {
var ka = ja ? a.FolhaLetra || (typeof require === "function" ? require("./folhaletra.js") : null) : null, la = a.Prancha;
if (ka && la && la.colunasTabela) {
var ma = ka.tabela(ha, ha.w, la.colunasTabela), na = ha.y;
ma.linhas.forEach(function (ua) {
var va = ha.x;
ua.cels.forEach(function (wa, xa) {
var ya = ma.cws[xa]; ea.poli(fa, [[va, ia(na)], [va + ya, ia(na)], [va + ya, ia(na + ua.h)], [va, ia(na + ua.h)]], true);
wa.forEach(function (za, Aa) { if (za) ea.texto(ga, va + ya / 2, ia(na + (ua.h - (wa.length - 1) * ma.passo) / 2 + 1.25 + Aa * ma.passo), 2.5, za, 0, true); }); va += ya;
});
na += ua.h;
});
if (ha.titulo) ea.texto(ga, ha.x, ia(ha.y - 2), 2.5, ha.titulo, 0, false);
return;
}
var oa = ha.cabecalho || [], pa = ha.linhas || [], qa = Math.max(1, oa.length || (pa[0] || []).length), ra = 5, sa = ha.w / qa;
var ta = [oa].concat(pa);
ta.forEach(function (ua, va) {
var wa = ha.y + va * ra;
ea.poli(fa, [[ha.x, ia(wa)], [ha.x + ha.w, ia(wa)], [ha.x + ha.w, ia(wa + ra)], [ha.x, ia(wa + ra)]], true);
(ua || []).forEach(function (xa, ya) { if (ya) ea.linha(fa, ha.x + ya * sa, ia(wa), ha.x + ya * sa, ia(wa + ra)); ea.texto(ga, ha.x + ya * sa + sa / 2, ia(wa + ra - 1.5), 1.8, xa, 0, true); });
});
if (ha.titulo) ea.texto(ga, ha.x, ia(ha.y - 2), 2.5, ha.titulo, 0, false);
}
function aa(ea, fa, ga, ha, ia, ja) {
var ka = a.Prancha, la = fa.carimbo || {};
var ma = (la.logos || []).length || (ia.logo ? 1 : 0);
var na = ia.logoRasters || (ia.logoRaster ? [ia.logoRaster] : []);
if (!ma && na.length) ma = na.length;
var oa = ka.carimboRA(fa, ga, ia.projeto, ia.empresa, ha, { logos: ma }), pa = ka.CAMADAS_CARIMBO_RA;
Object.keys(pa).forEach(function (sa) { ea.especificar(sa, pa[sa][1], null, pa[sa][0]); });
function qa(sa) { return oa.x + sa; }
function ra(sa) { return ja(oa.y + sa); }
oa.retangulos.forEach(function (sa) { ea.poli(sa.camada, [[qa(sa.x), ra(sa.y)], [qa(sa.x + sa.w), ra(sa.y)], [qa(sa.x + sa.w), ra(sa.y + sa.h)], [qa(sa.x), ra(sa.y + sa.h)]], true); });
oa.linhas.forEach(function (sa) { ea.linha(sa.camada, qa(sa.x1), ra(sa.y1), qa(sa.x2), ra(sa.y2)); });
oa.logos.forEach(function (sa, ta) {
if (_(ea, "RA-CARIMBO-LOGO", na[ta], oa.x + sa.x, oa.y + sa.y, sa.w, sa.h, ja)) return;
ea.texto("RA-CARIMBO-LOGO", qa(sa.x + sa.w / 2), ra(sa.y + sa.h / 2) - 1.25 * oa.k, 2.5 * oa.k, "[LOGO]", 0, true);
});
oa.textos.forEach(function (sa) { ea.texto(sa.camada, qa(sa.x), ra(sa.y), sa.h, sa.s, 0, sa.al === "C"); });
return oa;
}
function ba(ea, fa, ga, ha, ia, ja, ka, la, ma) {
var na = ka.carimbo, oa = a.Prancha, pa = (oa && oa.carimboResolvido ? oa.carimboResolvido(ia) : ia.carimbo) || {};
var qa = oa && oa.parametrosFolha ? oa.mapaParametros(ia, ja, la) : {};
function ra(Oa, Pa) { return qa[Oa] != null && qa[Oa] !== "" ? qa[Oa] : (Pa || ""); }
ea.poli(fa, [[na.x, ma(na.y)], [na.x + na.w, ma(na.y)], [na.x + na.w, ma(na.y + na.h)], [na.x, ma(na.y + na.h)]], true);
var sa = oa && oa.revisoesNaFolha ? oa.revisoesNaFolha(ja, la).slice(-3).map(function (Oa) { return [Oa.numero, Oa.descricao, Oa.data]; }) : [];
if (!sa.length) sa = (pa.revisoes || []).slice(-3);
var ta = na.y, ua = na.h, va = Math.max(3.5, ua * 0.045);
function wa(Oa) { var Pa = ta; ta += Oa; ea.linha(ga, na.x, ma(ta), na.x + na.w, ma(ta)); return Pa; }
function xa(Oa, Pa, Qa) { ea.texto(ha, Oa, ma(Pa + 2.2), 1.4, Qa, 0, false); }
function ya(Oa, Pa, Qa, Ra, Sa) { ea.texto(ha, Oa, ma(Pa + 2.2 + (Ra || 2.2) + 0.8), Ra || 2.2, Qa, 0, !!Sa); }
if (sa.length) {
var za = wa(va); ea.texto(ha, na.x + 2, ma(za + va - 1), 1.6, "REV", 0, false); ea.texto(ha, na.x + na.w * 0.12, ma(za + va - 1), 1.6, "DESCRIÇÃO", 0, false); ea.texto(ha, na.x + na.w * 0.82, ma(za + va - 1), 1.6, "DATA", 0, false);
sa.forEach(function (Oa) { var Pa = wa(va); ea.texto(ha, na.x + 2, ma(Pa + va - 1), 1.6, Oa[0], 0, false); ea.texto(ha, na.x + na.w * 0.12, ma(Pa + va - 1), 1.6, Oa[1], 0, false); ea.texto(ha, na.x + na.w * 0.82, ma(Pa + va - 1), 1.6, Oa[2], 0, false); });
}
var Aa = wa(ua * 0.16); ea.texto(ha, na.x + na.w / 2, ma(Aa + ua * 0.1), 3.2, pa.empresa || "", 0, true);
var Ba = wa(7); ea.texto(ha, na.x + na.w / 2, ma(Ba + 5), 2.6, pa.obra || ia.nome, 0, true);
var Ca = wa(9); xa(na.x + 2, Ca, "CONTEÚDO DA PRANCHA"); ea.texto(ha, na.x + na.w / 2, ma(Ca + 7.5), 2.6, ra("SHEET_NAME", ja.conteudo || ia.nome), 0, true);
var Da = !!(ja.projetadoPor || ja.desenhadoPor || ja.verificadoPor || ja.aprovadoPor), Ea = 12;
var Fa = Math.max(10, na.y + na.h - ta - Ea - (Da ? 7 : 0));
var Ga = wa(Fa); xa(na.x + 2, Ga, "RESPONS\u00C1VEL T\u00C9CNICO"); ya(na.x + 2, Ga, (pa.responsavel || "") + (pa.registro ? " - " + pa.registro : ""));
if (pa.contratante) ea.texto(ha, na.x + 2, ma(Ga + 9.2), 1.8, "CONTRATANTE: " + pa.contratante, 0, false);
if (pa.proprietario) ea.texto(ha, na.x + 2, ma(Ga + 12.4), 1.8, "PROPRIET\u00C1RIO: " + pa.proprietario, 0, false);
if (pa.local) ea.texto(ha, na.x + 2, ma(Ga + 15.6), 1.8, "LOCAL: " + pa.local, 0, false);
if (Da) {
var Ha = [["PROJETO", ra("SHEET_DESIGNED_BY")], ["DESENHO", ra("SHEET_DRAWN_BY")], ["VERIFICA\u00C7\u00C3O", ra("SHEET_CHECKED_BY")], ["APROVA\u00C7\u00C3O", ra("SHEET_APPROVED_BY")]];
var Ia = wa(7), Ja = na.w / 4;
Ha.forEach(function (Oa, Pa) { if (Pa) ea.linha(ga, na.x + Pa * Ja, ma(Ia), na.x + Pa * Ja, ma(Ia + 7)); xa(na.x + Pa * Ja + 1, Ia, Oa[0]); ea.texto(ha, na.x + Pa * Ja + 1, ma(Ia + 5.8), 1.8, Oa[1], 0, false); });
}
var Ka = ta;
var La = [["DATA", ra("SHEET_ISSUE_DATE", pa.data), 1], ["ESCALA", ra("SHEET_SCALE", ja.escala), 1], ["COD.", ra("SHEET_NUMBER"), 2], ["FOLHA", ("0" + ja.n).slice(-2) + "/" + ("0" + ((ia.folhas || []).length || 1)).slice(-2), 1.2]];
var Ma = 0; La.forEach(function (Oa) { Ma += Oa[2]; });
var Na = na.x;
La.forEach(function (Oa, Pa) {
var Qa = na.w * Oa[2] / Ma;
if (Pa) ea.linha(ga, Na, ma(Ka), Na, ma(Ka + Ea));
xa(Na + 1, Ka, Oa[0]); ea.texto(ha, Na + Qa / 2, ma(Ka + Ea * 0.75), Math.min(3.5, Ea * 0.32), Oa[1], 0, true);
Na += Qa;
});
}
var ca = { disponivel: false, motivo: "O DWG pelo servidor depende da licença comercial do conversor (ODA File Converter só é grátis para uso não comercial). Use o DXF: o AutoCAD abre direto e salva em DWG (Salvar como → DWG)." };
var da = {
PENAS_PADRAO: b, CATEGORIAS: g, COR_LW: d, DWG: ca,
categoria: h, lwDe: f, txtDxf: m, novoDoc: o, escrever: v, hachurasEmGeometria: P, paraDwg: O,
daVista: I, daFolha: R, daFolhaCad: S, recortarSeg: x, svgParaDxf: H, extensao: w
};
a.BimDxf = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
