/*RA:7f0cd31d194df9406b23d6df94e84d4f:fd25de5bd40274017a9fc9faaeac3d28*/
(function (a) {
"use strict";
function b(za) { return za == null ? "" : String(za); }
function c(za) { return Array.isArray(za) ? za : []; }
function d(za, Aa) { var Ba = typeof za === "number" ? za : parseFloat(b(za).replace(",", ".")); return isFinite(Ba) ? Ba : Aa; }
function e(za) { return typeof za === "number" && isFinite(za); }
function f(za) { return Math.round(za * 10000) / 10000; }
function g(za) { return Math.round(za * 1e6) / 1e6; }
function h(za, Aa) {
if (a[za]) return a[za];
if (typeof require === "function") { try { return require(Aa); } catch (Ba) {} }
return null;
}
var i = {
OST_Doors: { cat: "porta", mapa: "porta", nome: "Portas" },
OST_Windows: { cat: "janela", mapa: "janela", nome: "Janelas" },
OST_StructuralColumns: { cat: "pilar", mapa: "pilar", nome: "Pilares estruturais", estrutural: true },
OST_Columns: { cat: "pilar", mapa: "pilar", nome: "Pilares" },
OST_StructuralFraming: { cat: "viga", mapa: "viga", nome: "Quadro estrutural", estrutural: true },
OST_PlumbingFixtures: { cat: "loucas", mapa: "pecaHidro", nome: "Peças hidrossanitárias", conectores: true },
OST_PlumbingEquipment: { cat: "equipamento", mapa: "generico", nome: "Equipamento hidráulico", conectores: true },
OST_MechanicalEquipment: { cat: "equipamento", mapa: "generico", nome: "Equipamento mecânico", conectores: true },
OST_PipeFitting: { cat: "conexao_tubo", mapa: "conexaoTubo", nome: "Conexões de tubo", conectores: true },
OST_PipeAccessory: { cat: "acessorio_tubo", mapa: "acessorioTubo", nome: "Acessórios do tubo", conectores: true },
OST_DuctFitting: { cat: "conexao_duto", mapa: "conexaoDuto", nome: "Conexões de duto", conectores: true },
OST_DuctAccessory: { cat: "equipamento", mapa: "generico", nome: "Acessórios de duto", conectores: true },
OST_DuctTerminal: { cat: "equipamento", mapa: "generico", nome: "Terminais de ar", conectores: true },
OST_ConduitFitting: { cat: "conexao_eletroduto", mapa: "conexaoEletroduto", nome: "Conexões do conduite", conectores: true },
OST_LightingFixtures: { cat: "luminaria", mapa: "luminaria", nome: "Luminárias", conectores: true, luz: true },
OST_LightingDevices: { cat: "dispositivo_eletrico", mapa: "interruptor", nome: "Dispositivos de iluminação", conectores: true },
OST_ElectricalFixtures: { cat: "dispositivo_eletrico", mapa: "tomada", nome: "Dispositivos elétricos", conectores: true },
OST_ElectricalEquipment: { cat: "equipamento_eletrico", mapa: "quadro", nome: "Equipamento elétrico", conectores: true },
OST_Furniture: { cat: "mobiliario", mapa: "generico", nome: "Mobiliário" },
OST_FurnitureSystems: { cat: "mobiliario", mapa: "generico", nome: "Sistemas de mobiliário" },
OST_Casework: { cat: "mobiliario", mapa: "generico", nome: "Marcenaria" },
OST_SpecialityEquipment: { cat: "equipamento", mapa: "generico", nome: "Equipamento especializado" },
OST_GenericModel: { cat: "generico", mapa: "generico", nome: "Modelos genéricos" },
OST_StructuralFoundation: { cat: "estrutural", mapa: "generico", nome: "Fundações estruturais", estrutural: true },
OST_Planting: { cat: "generico", mapa: "generico", nome: "Vegetação" },
OST_Entourage: { cat: "generico", mapa: "generico", nome: "Entourage" },
OST_Site: { cat: "generico", mapa: "generico", nome: "Terreno" }
};
var j = {
"doors": "OST_Doors", "portas": "OST_Doors", "windows": "OST_Windows", "janelas": "OST_Windows",
"structural columns": "OST_StructuralColumns", "pilares estruturais": "OST_StructuralColumns", "columns": "OST_Columns", "pilares": "OST_Columns",
"structural framing": "OST_StructuralFraming", "quadro estrutural": "OST_StructuralFraming", "framing estrutural": "OST_StructuralFraming",
"plumbing fixtures": "OST_PlumbingFixtures", "peças hidrossanitárias": "OST_PlumbingFixtures", "aparelhos hidrossanitários": "OST_PlumbingFixtures",
"plumbing equipment": "OST_PlumbingEquipment", "equipamento hidráulico": "OST_PlumbingEquipment",
"mechanical equipment": "OST_MechanicalEquipment", "equipamento mecânico": "OST_MechanicalEquipment",
"pipe fittings": "OST_PipeFitting", "conexões de tubo": "OST_PipeFitting", "conexões do tubo": "OST_PipeFitting",
"pipe accessories": "OST_PipeAccessory", "acessórios do tubo": "OST_PipeAccessory", "acessórios de tubo": "OST_PipeAccessory",
"duct fittings": "OST_DuctFitting", "conexões de duto": "OST_DuctFitting", "duct accessories": "OST_DuctAccessory", "acessórios de duto": "OST_DuctAccessory",
"air terminals": "OST_DuctTerminal", "terminais de ar": "OST_DuctTerminal",
"conduit fittings": "OST_ConduitFitting", "conexões do conduite": "OST_ConduitFitting",
"lighting fixtures": "OST_LightingFixtures", "luminárias": "OST_LightingFixtures", "lighting devices": "OST_LightingDevices", "dispositivos de iluminação": "OST_LightingDevices",
"electrical fixtures": "OST_ElectricalFixtures", "dispositivos elétricos": "OST_ElectricalFixtures",
"electrical equipment": "OST_ElectricalEquipment", "equipamento elétrico": "OST_ElectricalEquipment",
"furniture": "OST_Furniture", "mobiliário": "OST_Furniture", "furniture systems": "OST_FurnitureSystems", "casework": "OST_Casework", "marcenaria": "OST_Casework",
"specialty equipment": "OST_SpecialityEquipment", "equipamento especializado": "OST_SpecialityEquipment",
"generic models": "OST_GenericModel", "modelos genéricos": "OST_GenericModel",
"structural foundations": "OST_StructuralFoundation", "fundações estruturais": "OST_StructuralFoundation",
"planting": "OST_Planting", "vegetação": "OST_Planting", "entourage": "OST_Entourage", "site": "OST_Site", "terreno": "OST_Site"
};
function k(za) { return i[za] || i.OST_GenericModel; }
var l = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", ventilacao: "Ventilação", pluvial: "Pluvial" };
var m = "*tubo";
function n(za, Aa) {
var Ba = b(za).toLowerCase(), Ca = b(Aa).toLowerCase().replace(/[\s_-]+/g, "");
if (Ba === "eletrico" || Ba === "eletroduto" || Ba === "electrical" || Ba === "conduit") return "eletrica";
if (Ba === "duto" || Ba === "duct") return "ar";
if (Ba && Ba !== "tubo" && Ba !== "pipe") return null;
if (/coldwater|aguafria|domesticcold|^af$/.test(Ca)) return "agua_fria";
if (/hotwater|aguaquente|domestichot|^aq$/.test(Ca)) return "agua_quente";
if (/sanit|esgoto|sewage|waste/.test(Ca)) return "esgoto";
if (/vent/.test(Ca)) return "ventilacao";
if (/storm|pluvial|rain/.test(Ca)) return "pluvial";
return m;
}
function o(za) {
var Aa = b(za).toLowerCase();
if (/pluvial|calha|condutor vertical|\bap\b/.test(Aa)) return "pluvial";
if (/ventila/.test(Aa)) return "ventilacao";
if (/esg|esgoto|sanit|s[eé]rie normal|s[eé]rie r\b|reforçad|sif[aã]o|sifonad|gordura|inspe[cç]|bacia|mict|ralo|jun[cç][aã]o|prolongador/.test(Aa)) return "esgoto";
if (/[aá]gua quente|\baq\b|cpvc|ppr/.test(Aa)) return "agua_quente";
return null;
}
function p(za) {
var Aa = b(za).trim().toLowerCase();
for (var Ba in l) if (l.hasOwnProperty(Ba) && (Ba === Aa || l[Ba].toLowerCase() === Aa)) return Ba;
return null;
}
var q = { e: 1, ou: 1, nao: 1, sim: 1, verdadeiro: 1, falso: 1, se: 1, min: 1, max: 1, arred: 1, raiz: 1, abs: 1, teto: 1, piso: 1, sen: 1, cos: 1, tan: 1, pi: 1 };
function r(za, Aa) {
var Ba = b(za).trim().replace(/[^A-Za-zÀ-ÿ0-9_]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
if (!Ba) Ba = "Parametro";
if (/^[0-9]/.test(Ba)) Ba = "p_" + Ba;
if (q[Ba.toLowerCase()]) Ba += "_";
var Ca = Ba, Da = 2;
while (Aa && Aa[Ba.toLowerCase()]) Ba = Ca + "_" + (Da++);
if (Aa) Aa[Ba.toLowerCase()] = 1;
return Ba;
}
function s(za, Aa, Ba) {
var Ca = b(za).toLowerCase(), Da = b(Aa).toLowerCase();
if (/yes\/?no|yesno|sim\/?n[aã]o|simnao|bool/.test(Ca)) return "simnao";
if (/^(opcao|op[cç][aã]o|enum|choice)$/.test(Ca)) return "texto";
if (/^(medida|measure|moeda|currency)$/.test(Ca)) return "numero";
if (/^(massa|densidade|forca|pressao|vazao|velocidade|potencia|potenciaaparente|tensao|corrente|fluxoluminoso|iluminancia|intensidadeluminosa|luminancia|temperatura|temperaturacor|frequencia|tempo)$/.test(Ca)) return "numero";
if (/^(referencia|tipofamilia|imagem|url|classificacaocarga|outro)$/.test(Ca)) return "texto";
if (/material/.test(Ca)) return "material";
if (/integer|inteiro|^int$/.test(Ca)) return "inteiro";
if (/text|texto|string|url|familytype|tipo de fam/.test(Ca)) return "texto";
if (/area|área/.test(Ca) && !/sectionarea/.test(Ca)) return "area";
if (/volume/.test(Ca)) return "volume";
if (/angle|[aâ]ngulo|slope/.test(Ca)) return "angulo";
if (/length|comprimento|diameter|di[aâ]metro|radius|raio|thickness|espessura|distance|dist[aâ]ncia|pipesize|ductsize|barsize/.test(Ca)) return "comprimento";
if (/number|n[uú]mero|real|double|power|pot[eê]ncia|flux|fluxo|temperature|temperatura|flow|vaz[aã]o|current|corrente|voltage|tens[aã]o|illuminance|efficacy|wattage|luminous/.test(Ca)) return "numero";
if (Da === "m" || Da === "mm" || Da === "cm") return "comprimento";
if (Da === "m2" || Da === "m²") return "area";
if (Da === "m3" || Da === "m³") return "volume";
if (typeof Ba === "boolean") return "simnao";
if (typeof Ba === "number") return "numero";
return "texto";
}
var t = { geometry: "Cotas", dimensions: "Cotas", constraints: "Restrições", materials: "Materiais e acabamentos", identitydata: "Dados de identidade",
construction: "Construção", mechanical: "Mecânico", plumbing: "Hidráulica", electrical: "Elétrico", electricallighting: "Elétrico - iluminação", lighting: "Elétrico - iluminação",
electricalloads: "Elétrico - cargas", structural: "Estrutural", structuralanalysis: "Análise estrutural", analysisresults: "Resultados da análise", graphics: "Gráficos",
phasing: "Fases", text: "Texto", data: "Dados", ifcparameters: "Parâmetros IFC", general: "Outros", other: "Outros", invalid: "Outros", energyanalysis: "Análise de energia",
mechanicalairflow: "Mecânico - fluxo", fireprotection: "Proteção contra incêndio", visibility: "Visibilidade" };
function u(za) {
var Aa = b(za).trim(); if (!Aa) return "Outros";
var Ba = Aa.replace(/^PG_/i, "").replace(/^autodesk\.parameter\.group:/i, "").replace(/-[\d.]+$/, "").replace(/[\s_]+/g, "").toLowerCase();
return t[Ba] || Aa;
}
function v(za, Aa, Ba) {
if (za === "simnao") return Aa === true || Aa === 1 || /^(1|sim|yes|true|verdadeiro)$/i.test(b(Aa).trim());
if (za === "texto" || za === "material") return Aa == null ? "" : String(Aa);
var Ca = d(Aa, NaN);
if (!isFinite(Ca)) return za === "inteiro" ? 0 : 0;
if (za === "angulo" && !/grau|deg|°/i.test(b(Ba))) Ca = Ca * 180 / Math.PI;
return za === "inteiro" ? Math.round(Ca) : g(Ca);
}
function w(za, Aa, Ba) { return [za, Ba, -Aa]; }
function x(za) {
if (!za || !Array.isArray(za.min) || !Array.isArray(za.max)) return null;
var Aa = w(d(za.min[0], 0), d(za.min[1], 0), d(za.min[2], 0)), Ba = w(d(za.max[0], 0), d(za.max[1], 0), d(za.max[2], 0));
return { min: [f(Math.min(Aa[0], Ba[0])), f(Math.min(Aa[1], Ba[1])), f(Math.min(Aa[2], Ba[2]))], max: [f(Math.max(Aa[0], Ba[0])), f(Math.max(Aa[1], Ba[1])), f(Math.max(Aa[2], Ba[2]))] };
}
function y(za) {
if (!za || za.length < 3) return null;
var Aa = [Infinity, Infinity, Infinity], Ba = [-Infinity, -Infinity, -Infinity];
for (var Ca = 0; Ca + 2 < za.length; Ca += 3) for (var Da = 0; Da < 3; Da++) { if (za[Ca + Da] < Aa[Da]) Aa[Da] = za[Ca + Da]; if (za[Ca + Da] > Ba[Da]) Ba[Da] = za[Ca + Da]; }
return { min: Aa.map(f), max: Ba.map(f) };
}
function z(za, Aa, Ba, Ca) {
var Da = 0, Ea = Ba || 0, Fa = Ca == null ? Aa.length : Ea + Ca;
for (var Ga = Ea; Ga + 2 < Fa; Ga += 3) {
var Ha = Aa[Ga] * 3, Ia = Aa[Ga + 1] * 3, Ja = Aa[Ga + 2] * 3;
Da += (za[Ha] * (za[Ia + 1] * za[Ja + 2] - za[Ia + 2] * za[Ja + 1]) - za[Ha + 1] * (za[Ia] * za[Ja + 2] - za[Ia + 2] * za[Ja]) + za[Ha + 2] * (za[Ia] * za[Ja + 1] - za[Ia + 1] * za[Ja])) / 6;
}
return Da;
}
function A(za, Aa) {
var Ba = {}, Ca = 0, Da, Ea = {}, Fa = [];
for (var Ga = 0; Aa && Ga + 2 < Aa.length; Ga += 3) { var Ha = Math.round(Aa[Ga] * 1e5) + "," + Math.round(Aa[Ga + 1] * 1e5) + "," + Math.round(Aa[Ga + 2] * 1e5); if (Ea[Ha] == null) Ea[Ha] = Ga / 3; Fa.push(Ea[Ha]); }
for (var Ia = 0; Ia + 2 < za.length; Ia += 3) for (var Ja = 0; Ja < 3; Ja++) {
var Ka = Aa ? Fa[za[Ia + Ja]] : za[Ia + Ja], La = Aa ? Fa[za[Ia + (Ja + 1) % 3]] : za[Ia + (Ja + 1) % 3]; if (Ka === La) continue;
Da = Ka < La ? Ka + "," + La : La + "," + Ka; Ba[Da] = (Ba[Da] || 0) + 1; Ca++;
}
if (!Ca) return false;
var Ma = true;
for (Da in Ba) if (Ba.hasOwnProperty(Da) && Ba[Da] % 2) { Ma = false; break; }
if (Ma || !Aa) return Ma;
var Na = z(Aa, za), Oa = 0;
for (var Pa = 0; Pa + 2 < za.length; Pa += 3) {
var Qa = [za[Pa], za[Pa + 1], za[Pa + 2]].map(function (Ra) { return [Aa[Ra * 3] + 1, Aa[Ra * 3 + 1] + 2, Aa[Ra * 3 + 2] + 3]; });
Oa += (Qa[0][0] * (Qa[1][1] * Qa[2][2] - Qa[1][2] * Qa[2][1]) - Qa[0][1] * (Qa[1][0] * Qa[2][2] - Qa[1][2] * Qa[2][0]) + Qa[0][2] * (Qa[1][0] * Qa[2][1] - Qa[1][1] * Qa[2][0])) / 6;
}
return Math.abs(Oa - Na) <= Math.max(1e-9, Math.abs(Na) * 0.01);
}
var B = {};
function C(za, Aa) { if (za && Aa && Aa.tipos) B[za] = Aa; return !!B[za]; }
function D(za) { return za && B.hasOwnProperty(za) ? B[za] : null; }
function E(za) { delete B[za]; }
var F = "OrcaPRO-FamiliaGeometria";
function G(za, Aa) {
var Ba = { formato: F, versao: 1, famId: b(Aa), miniatura: za.miniatura || null, tipos: {} };
Object.keys(za.tipos || {}).forEach(function (Ca) {
var Da = za.tipos[Ca];
Ba.tipos[Ca] = { v: c(Da.v).map(f), f: c(Da.f).slice(), faixas: c(Da.faixas), planta: c(Da.planta).map(f), elevacao: c(Da.elevacao).map(f) };
if (Da.suave) Ba.tipos[Ca].suave = true;
if (Da.niveis) Ba.tipos[Ca].niveis = I(Da.niveis);
if (Da.unifilar) Ba.tipos[Ca].unifilar = I(Da.unifilar);
if (Da.tamanhos) Ba.tipos[Ca].tamanhos = Da.tamanhos.map(function (Ea) { var Fa = H(Ea); Fa.dn = Ea.dn; if (Ea.baixo) Fa.baixo = H(Ea.baixo); return Fa; });
});
return JSON.stringify(Ba);
}
function H(za) { return za && za.igual ? { igual: za.igual } : { v: c(za && za.v).map(f), f: c(za && za.f).slice(), faixas: c(za && za.faixas), planta: c(za && za.planta).map(f) }; }
function I(za) { var Aa = {}; Object.keys(za || {}).forEach(function (Ba) { var Ca = za[Ba]; Aa[Ba] = Ca && typeof Ca === "object" ? H(Ca) : Ca; }); return Aa; }
function J(za) {
var Aa; try { Aa = JSON.parse(b(za)); } catch (Ba) { return { ok: false, erro: "a geometria da família está ilegível" }; }
if (!Aa || Aa.formato !== F) return { ok: false, erro: "o arquivo não é a geometria de uma família importada" };
if (Aa.versao > 1) return { ok: false, erro: "geometria de família de versão mais nova — atualize o OrçaPRO" };
return { ok: true, geometria: { tipos: Aa.tipos || {}, miniatura: Aa.miniatura || null }, famId: Aa.famId };
}
function K(za) { var Aa = h("OpFormato", "./opformato.js"); return Aa ? Aa.sha256(za).slice(0, 12) : String(za.length); }
var L = 30;
function M(za, Aa, Ba) {
var Ca = Math.cos((Ba == null ? L : Ba) * Math.PI / 180), Da = za.length / 3, Ea = Aa.length / 3, Fa, Ga, Ha;
var Ia = new Array(Da), Ja = {}, Ka = [];
for (Fa = 0; Fa < Da; Fa++) {
var La = Math.round(za[3 * Fa] * 1e5) + "," + Math.round(za[3 * Fa + 1] * 1e5) + "," + Math.round(za[3 * Fa + 2] * 1e5);
if (Ja[La] == null) { Ja[La] = Ka.length / 3; Ka.push(za[3 * Fa], za[3 * Fa + 1], za[3 * Fa + 2]); }
Ia[Fa] = Ja[La];
}
var Ma = new Array(Ea), Na = [];
for (Ga = 0; Ga < Ea; Ga++) {
var Oa = Ia[Aa[3 * Ga]], Pa = Ia[Aa[3 * Ga + 1]], Qa = Ia[Aa[3 * Ga + 2]];
var Ra = Ka[3 * Pa] - Ka[3 * Oa], Sa = Ka[3 * Pa + 1] - Ka[3 * Oa + 1], Ta = Ka[3 * Pa + 2] - Ka[3 * Oa + 2];
var Ua = Ka[3 * Qa] - Ka[3 * Oa], Va = Ka[3 * Qa + 1] - Ka[3 * Oa + 1], Wa = Ka[3 * Qa + 2] - Ka[3 * Oa + 2];
var Xa = Sa * Wa - Ta * Va, Ya = Ta * Ua - Ra * Wa, Za = Ra * Va - Sa * Ua, _a = Math.sqrt(Xa * Xa + Ya * Ya + Za * Za) || 1;
Ma[Ga] = [Xa / _a, Ya / _a, Za / _a];
for (Ha = 0; Ha < 3; Ha++) { var $a = Ia[Aa[3 * Ga + Ha]]; (Na[$a] = Na[$a] || []).push(Ga); }
}
var ab = [], bb = new Array(Aa.length), cb = {};
for (var db = 0; db < Na.length; db++) {
var eb = Na[db]; if (!eb) continue;
var fb = [];
eb.forEach(function (gb) {
var hb = Ma[gb], ib = null;
for (var jb = 0; jb < fb.length; jb++) { var kb = fb[jb].n; if (kb[0] * hb[0] + kb[1] * hb[1] + kb[2] * hb[2] >= Ca) { ib = fb[jb]; break; } }
if (!ib) { ib = { n: hb, id: ab.length / 3 }; fb.push(ib); ab.push(Ka[3 * db], Ka[3 * db + 1], Ka[3 * db + 2]); }
cb[gb + ":" + db] = ib.id;
});
}
for (Ga = 0; Ga < Ea; Ga++) for (Ha = 0; Ha < 3; Ha++) bb[3 * Ga + Ha] = cb[Ga + ":" + Ia[Aa[3 * Ga + Ha]]];
return { v: ab, f: bb };
}
function N(za, Aa, Ba) {
if (!za || typeof za !== "object") return null;
var Ca = c(za.vertices), Da = c(za.indices);
if (!Ca.length || !Da.length) return null;
if (Ca.length % 3) { Aa.push(Ba + ": a lista de vértices não é múltipla de 3 — geometria ignorada"); return null; }
if (Da.length % 3) { Aa.push(Ba + ": a lista de índices não é múltipla de 3 — geometria ignorada"); return null; }
var Ea = Ca.length / 3, Fa = new Array(Ca.length), Ga = new Array(Da.length), Ha;
for (Ha = 0; Ha < Ea; Ha++) {
var Ia = d(Ca[3 * Ha], NaN), Ja = d(Ca[3 * Ha + 1], NaN), Ka = d(Ca[3 * Ha + 2], NaN);
if (!e(Ia) || !e(Ja) || !e(Ka)) { Aa.push(Ba + ": vértice " + Ha + " não é número — geometria ignorada"); return null; }
var La = w(Ia, Ja, Ka); Fa[3 * Ha] = La[0]; Fa[3 * Ha + 1] = La[1]; Fa[3 * Ha + 2] = La[2];
}
for (Ha = 0; Ha < Da.length; Ha++) {
var Ma = Da[Ha];
if (typeof Ma !== "number" || Ma < 0 || Ma >= Ea || Math.floor(Ma) !== Ma) { Aa.push(Ba + ": índice " + Ma + " fora da malha — geometria ignorada"); return null; }
Ga[Ha] = Ma;
}
var Na = c(za.faixas).filter(function (Ra) { return Ra && e(Ra.inicio) && e(Ra.contagem) && Ra.contagem > 0 && Ra.inicio >= 0 && Ra.inicio % 3 === 0 && Ra.contagem % 3 === 0 && Ra.inicio + Ra.contagem <= Ga.length; })
.map(function (Ra) { return { material: b(Ra.material) || "Padrão", inicio: Ra.inicio, contagem: Ra.contagem }; })
.sort(function (Ra, Sa) { return Ra.inicio - Sa.inicio; });
var Oa = 0, Pa = true;
Na.forEach(function (Ra) { if (Ra.inicio !== Oa) Pa = false; Oa = Ra.inicio + Ra.contagem; });
if (!Na.length || !Pa || Oa !== Ga.length) {
if (Na.length) Aa.push(Ba + ": as faixas de material não cobrem a malha inteira — a peça vai num material só");
Na = [{ material: Na.length ? Na[0].material : "Padrão", inicio: 0, contagem: Ga.length }];
}
var Qa = M(Fa, Ga);
return { v: Qa.v, f: Qa.f, faixas: Na, suave: true };
}
function O(za, Aa) {
var Ba = c(za), Ca = [], Da = Aa || 0;
for (var Ea = 0; Ea + 3 < Ba.length; Ea += 4) {
var Fa = d(Ba[Ea], NaN), Ga = d(Ba[Ea + 1], NaN), Ha = d(Ba[Ea + 2], NaN), Ia = d(Ba[Ea + 3], NaN);
if (e(Fa) && e(Ga) && e(Ha) && e(Ia)) Ca.push(g(Fa), g(-(Ga - Da)), g(Ha), g(-(Ia - Da)));
}
return Ca;
}
function P(za, Aa, Ba, Ca, Da) {
var Ea = [];
c(za).forEach(function (Fa, Ga) {
if (!Fa) return;
var Ha = n(Fa.dominio, Fa.sistema), Ia = d(Fa.diametro, 0), Ja = 0;
if (Ia > 0) { Ja = Ia > 2 ? Math.round(Ia) : Math.round(Ia * 1000); if (Ia > 2) Ca.push(Ba + ", conector " + (Ga + 1) + ": diâmetro " + Ia + " lido como milímetro (o contrato é em metro)"); }
if (!Ha) { Ca.push(Ba + ", conector " + (Ga + 1) + ": domínio \"" + b(Fa.dominio) + "\" não é ligação de tubo, duto ou eletroduto aqui — fica de fora"); return; }
if (Ha === m && Da) Da.n++;
var Ka = w(d(Fa.x, 0), d(Fa.y, 0) - (Aa || 0), d(Fa.z, 0)), La = w(d(Fa.dx, 0), d(Fa.dy, 0), d(Fa.dz, 0));
var Ma = { id: "c" + (Ga + 1), nome: ((Ha !== m && b(Fa.sistemaRotulo)) || l[Ha] || (Ha === "eletrica" ? "Elétrica" : (Ha === "ar" ? "Ar" : "Tubo"))) + " " + (Ga + 1), sistema: Ha, sistemaRevit: b(Fa.sistema), dominio: b(Fa.dominio),
dn: Ja, x: g(Ka[0]), y: g(Ka[1]), z: g(Ka[2]), dx: g(La[0]), dy: g(La[1]), dz: g(La[2]) };
if (d(Fa.largura, 0) > 0) Ma.largura = g(d(Fa.largura, 0));
if (d(Fa.altura, 0) > 0) Ma.altura = g(d(Fa.altura, 0));
if (Fa.fluxo != null && Fa.fluxo !== "") Ma.fluxo = Fa.fluxo;
if (b(Fa.forma)) Ma.forma = b(Fa.forma);
if (b(Fa.descricao)) Ma.descricao = b(Fa.descricao);
Ea.push(Ma);
});
return Ea;
}
var Q = ["baixo", "medio", "alto"];
function R(za, Aa, Ba, Ca) {
if (!za || typeof za !== "object") return null;
if (za.igual) return Q.indexOf(b(za.igual)) >= 0 ? { igual: b(za.igual) } : null;
var Da = N(za.malha, Ba, Aa), Ea = O(za.linhas2d && za.linhas2d.planta, Ca);
if (Da && Ca) for (var Fa = 2; Fa < Da.v.length; Fa += 3) Da.v[Fa] = Da.v[Fa] + Ca;
if (!Da && !Ea.length) return { v: [], f: [], faixas: [], planta: [] };
return { v: Da ? Da.v : [], f: Da ? Da.f : [], faixas: Da ? Da.faixas : [], planta: Ea };
}
function S(za, Aa, Ba, Ca, Da) {
var Ea = { tem: false };
if (!za) return Ea;
if (za.niveis && typeof za.niveis === "object") {
var Fa = {};
["baixo", "medio"].forEach(function (Ja) { var Ka = R(za.niveis[Ja], Aa + " (nível " + Ja + ")", Ba, Ca); if (Ka) Fa[Ja] = Ka; });
if (Object.keys(Fa).length) { Ea.niveis = Fa; Ea.tem = true; }
}
if (za.unifilar && typeof za.unifilar === "object") {
var Ga = { valorExportado: za.unifilar.valorExportado === 0 ? 0 : 1, parametro: b(za.unifilar.parametro) };
Q.forEach(function (Ja) { var Ka = R(za.unifilar[Ja], Aa + " (unifilar " + Ja + ")", Ba, Ca); if (Ka) Ga[Ja] = Ka; });
Ea.unifilar = Ga; Ea.tem = true;
}
var Ha = [], Ia = [];
c(za.tamanhos).forEach(function (Ja, Ka) {
if (!Ja || !e(d(Ja.dn, NaN)) || Ja.erro) { if (Ja && Ja.erro) Ba.push(Aa + ": tamanho " + b(Ja.dn) + " não exportado (" + b(Ja.erro) + ")"); return; }
var La = Aa + " DN " + Ja.dn, Ma = R({ malha: Ja.malha, linhas2d: Ja.linhas2d }, La, Ba, Ca) || { v: [], f: [], faixas: [], planta: [] };
Ma.dn = d(Ja.dn, 0);
var Na = R(Ja.baixo, La + " (baixo)", Ba, Ca); if (Na) Ma.baixo = Na;
Ha.push(Ma);
var Oa = {}; Object.keys(Ja.valores || {}).forEach(function (Qa) { if (e(Ja.valores[Qa])) Oa[Qa] = g(Ja.valores[Qa]); });
var Pa = {}; Object.keys(Ja.textos || {}).forEach(function (Qa) { if (b(Ja.textos[Qa]).trim()) Pa[Qa] = b(Ja.textos[Qa]).trim().slice(0, 200); });
Ia.push({ dn: Ma.dn, conectores: P(Ja.conectores, Da, La, Ba, null), caixa: Ma.v.length ? y(Ma.v) : null, valores: Oa, textos: Pa });
});
if (Ha.length) { Ea.tamanhosGeo = Ha; Ea.tamanhos = Ia; Ea.tem = true; }
return Ea;
}
function T(za) { return !!za && typeof za === "object" && za.formato === "opfam"; }
function U(za, Aa) {
Aa = Aa || {};
var Ba = za;
if (typeof za === "string") { var Ca = za.charCodeAt(0) === 0xfeff ? za.slice(1) : za; try { Ba = JSON.parse(Ca); } catch (lb) { return { ok: false, erros: ["o arquivo não é JSON (" + lb.message + ")"] }; } }
if (!Ba || typeof Ba !== "object") return { ok: false, erros: ["o arquivo está vazio"] };
if (Ba.formato !== "opfam") return { ok: false, erros: ["o arquivo não é uma família convertida pelo plugin (formato \"" + b(Ba.formato) + "\")"] };
if (!(Ba.versao >= 2)) return { ok: false, erros: ["versão " + b(Ba.versao) + " do .opfam do plugin — esperada a 2"] };
if (Ba.versao > 2) return { ok: false, erros: ["o .opfam é da versão " + Ba.versao + "; este OrçaPRO lê até a 2. Atualize o OrçaPRO."] };
var Da = Ba.familia || {}, Ea = [], Fa = c(Ba.avisos).map(function (lb) { return "plugin: " + b(lb); });
if (!b(Da.nome).trim()) Ea.push("a família não tem nome");
if (b(Da.unidades) && b(Da.unidades) !== "m") Ea.push("unidades \"" + Da.unidades + "\" — o contrato é em metros");
if (b(Da.eixoVertical) && b(Da.eixoVertical).toUpperCase() !== "Z") Ea.push("eixo vertical \"" + Da.eixoVertical + "\" — o contrato é Z para cima");
if (!c(Ba.tipos).length) Ea.push("a família não tem tipo");
if (Ea.length) return { ok: false, erros: Ea };
var Ga = c(Ba.tipos).every(function (lb) { return !(lb && lb.malha && c(lb.malha.indices).length); });
if (Ga && (/^ViewBased/i.test(b(Da.hospedagemRevit)) || /Tags$/.test(b(Da.categoria))))
return { ok: false, erros: ["\"" + b(Da.nome) + "\" é família 2D/anotação (" + (b(Da.categoriaNome) || b(Da.categoria)) + "): não é peça do modelo 3D"] };
var Ha = b(Da.categoria) || "OST_GenericModel", Ia = i[Ha];
if (!Ia) Fa.push("categoria " + Ha + " (" + b(Da.categoriaNome) + ") sem comportamento próprio aqui — entra como componente genérico");
Ia = Ia || i.OST_GenericModel;
var Ja = b(Da.hospedagem) || "livre", Ka = Ja === "parede" ? "parede" : "livre";
if (Ja !== "parede" && Ja !== "livre" && Ja !== "face") Fa.push("no Revit a família é hospedada em " + Ja + "; aqui ela entra LIVRE, no plano do nível");
var La = Da.corteVao !== false;
var Ma = {}, Na = {}, Oa = [];
c(Ba.parametros).forEach(function (lb, mb) {
if (!lb || !b(lb.nome).trim()) { Fa.push("parâmetro " + (mb + 1) + " sem nome — ignorado"); return; }
if (Na.hasOwnProperty(b(lb.nome))) { Fa.push("parâmetro \"" + lb.nome + "\" repetido — fica o primeiro"); return; }
var nb = r(lb.nome, Ma), ob = s(lb.dado, lb.unidade, null);
Na[b(lb.nome)] = nb;
var pb = { nome: nb, rotulo: b(lb.nome), tipoDado: ob, escopo: lb.lado === "instancia" ? "instancia" : "tipo", valor: null, grupo: u(lb.grupo), importado: true };
if (b(lb.unidade)) pb.unidade = b(lb.unidade);
if (b(lb.formula).trim()) pb.formulaRevit = b(lb.formula);
if (lb.somenteLeitura || pb.formulaRevit) pb.somenteLeitura = true;
if (lb.compartilhado) pb.compartilhado = true;
if (b(lb.guid)) pb.guid = b(lb.guid);
if (b(lb.dado)) pb.dadoRevit = b(lb.dado);
if (b(lb.nomeIngles)) pb.nomeIngles = b(lb.nomeIngles);
Oa.push(pb);
});
var Pa = {}; Oa.forEach(function (lb) { Pa[lb.nome] = lb; });
var Qa = {}; c(Ba.materiais).forEach(function (lb) { if (lb && b(lb.nome)) Qa[b(lb.nome)] = { nome: b(lb.nome), cor: /^#[0-9a-f]{6}$/i.test(b(lb.cor)) ? b(lb.cor).toLowerCase() : "", transparencia: d(lb.transparencia, 0), brilho: d(lb.brilho, 0), classe: b(lb.classe) }; });
var Ra = [], Sa = { tipos: {}, miniatura: null }, Ta = {}, Ua = 0, Va = 0, Wa = 0, Xa = 0;
var Ya = {};
c(Ba.tipos).forEach(function (lb) { Object.keys((lb && lb.valoresTexto) || {}).forEach(function (mb) { var nb = lb.valores ? lb.valores[mb] : null; if (nb != null && lb.valoresTexto[mb] != null) (Ya[mb] = Ya[mb] || {})[String(nb)] = lb.valoresTexto[mb]; }); });
c(Ba.tipos).forEach(function (lb, mb) {
var nb = b(lb && lb.nome).trim() || ("Tipo " + (mb + 1)), ob = "tipo \"" + nb + "\"";
var pb = (Aa.idsTipo && Aa.idsTipo[nb.toLowerCase()]) || ("t" + (mb + 1)); while (Ta[pb]) pb += "_"; Ta[pb] = 1;
var qb = {};
Object.keys((lb && lb.valores) || {}).forEach(function (Hb) {
var Ib = Na[Hb];
if (!Ib) {
var Jb = lb.valores[Hb], Kb = s("", "", Jb);
Ib = r(Hb, Ma); Na[Hb] = Ib;
var Lb = { nome: Ib, rotulo: Hb, tipoDado: Kb, escopo: "tipo", valor: null, grupo: "Outros", importado: true, somenteLeitura: false };
Oa.push(Lb); Pa[Ib] = Lb;
Fa.push(ob + ": o valor de \"" + Hb + "\" veio sem o parâmetro declarado — entrou como parâmetro do tipo");
}
var Mb = /^(opcao|op[cç][aã]o|enum|choice)$/i.test(b(Pa[Ib].dadoRevit)), Nb = lb.valores[Hb];
if (Mb && lb.valoresTexto && lb.valoresTexto[Hb] != null) Nb = lb.valoresTexto[Hb];
else if (Mb && Ya[Hb] && Ya[Hb][String(lb.valores[Hb])] != null) Nb = Ya[Hb][String(lb.valores[Hb])];
qb[Ib] = v(Pa[Ib].tipoDado, Nb, Pa[Ib].unidade);
});
var rb = N(lb && lb.malha, Fa, ob);
var sb = Ka === "parede" && lb && lb.vao && e(d(lb.vao.eixoParedeY, NaN)) ? d(lb.vao.eixoParedeY, 0) : 0;
if (rb && sb) for (var tb = 2; tb < rb.v.length; tb += 3) rb.v[tb] = rb.v[tb] + sb;
var ub = rb ? y(rb.v) : x(lb && lb.caixa);
if (!rb && ub && sb) { ub.min[2] += sb; ub.max[2] += sb; }
if (!rb && !ub) Fa.push(ob + ": sem malha e sem caixa — vai uma caixa de 0,5 m marcando o lugar");
var vb = null;
if (Ka === "parede" && La && lb && lb.vao && d(lb.vao.largura, 0) > 0 && d(lb.vao.altura, 0) > 0)
vb = { largura: g(d(lb.vao.largura, 0)), altura: g(d(lb.vao.altura, 0)), peitoril: g(d(lb.vao.peitoril, 0)) };
var wb = Ka === "parede" && lb && lb.vao && e(d(lb.vao.eixoParedeY, NaN)) ? d(lb.vao.eixoParedeY, 0) : 0;
if (vb && lb.vao && e(d(lb.vao.xMin, NaN)) && e(d(lb.vao.xMax, NaN))) { var xb = (d(lb.vao.xMin, 0) + d(lb.vao.xMax, 0)) / 2; if (Math.abs(xb) > 1e-6) vb.deslocX = g(xb); }
else if (Ka === "parede" && La && (Ia.cat === "porta" || Ia.cat === "janela")) Fa.push(ob + ": porta/janela sem o vão no arquivo — não abre a parede");
var yb = { n: 0 }, zb = P(lb && lb.conectores, wb, ob, Fa, yb);
Va += yb.n;
var Ab = S(lb, ob, Fa, sb, wb);
var Bb = rb ? A(rb.f, rb.v) : false, Cb = rb && Bb ? z(rb.v, rb.f) : null, Db = rb ? rb.f.length / 3 : 0;
if (rb && Bb && Cb < -1e-12) { for (var Eb = 0; Eb + 2 < rb.f.length; Eb += 3) { var Fb = rb.f[Eb + 1]; rb.f[Eb + 1] = rb.f[Eb + 2]; rb.f[Eb + 2] = Fb; } Cb = -Cb; Xa++; }
if (rb && !Bb) Wa++;
Ua += Db;
var Gb = { id: pb, nome: nb, valores: qb, vao: vb, conectores: zb, caixa: ub || { min: [-0.25, 0, -0.25], max: [0.25, 0.5, 0.25] },
volume: Cb == null ? null : g(Math.abs(Cb)), triangulos: Db, fechada: !!Bb };
Ra.push(Gb);
if (rb || (lb && lb.linhas2d) || Ab.tem) Sa.tipos[pb] = { suave: !!(rb && rb.suave), v: rb ? rb.v : [], f: rb ? rb.f : [], faixas: rb ? rb.faixas : [],
planta: O(lb && lb.linhas2d && lb.linhas2d.planta, sb), elevacao: c(lb && lb.linhas2d && lb.linhas2d.elevacao).filter(e) };
if (Ab.niveis) Sa.tipos[pb].niveis = Ab.niveis;
if (Ab.unifilar) Sa.tipos[pb].unifilar = Ab.unifilar;
if (Ab.tamanhosGeo) { Sa.tipos[pb].tamanhos = Ab.tamanhosGeo; Gb.tamanhos = Ab.tamanhos; }
if (Ab.unifilar) Gb.unifilar = true;
});
if (Wa) Fa.push(Wa + " tipo(s) com malha ABERTA (superfície, não sólido): o volume não é medido — a quantidade da peça vai em unidade");
if (Xa) Fa.push(Xa + " tipo(s) com a malha virada para dentro: as faces foram desviradas (o volume e o IFC saem certos)");
Oa.forEach(function (lb) {
if (!/^(numero|inteiro)$/.test(lb.tipoDado)) return;
var mb = false;
c(Ba.tipos).forEach(function (nb, ob) { var pb = lb.rotulo, qb = nb && nb.valores ? nb.valores[pb] : null; if (typeof qb === "string" && qb.trim() && !isFinite(Number(qb.replace(",", ".")))) mb = true; });
if (!mb) return;
lb.tipoDado = "texto";
c(Ba.tipos).forEach(function (nb, ob) { var pb = nb && nb.valores ? nb.valores[lb.rotulo] : undefined; if (Ra[ob] && pb !== undefined) Ra[ob].valores[lb.nome] = pb == null ? "" : String(pb); });
});
if (Ka === "parede" && Ia.cat === "janela" && Ra.some(function (lb) { return lb.vao; }) && !Pa.Peitoril) {
var Za = { nome: "Peitoril", rotulo: "Peitoril", tipoDado: "comprimento", escopo: "instancia", valor: (Ra[0].vao || {}).peitoril || 0, grupo: "Restrições", importado: true, sintetico: true };
Oa.push(Za); Pa.Peitoril = Za;
Ra.forEach(function (lb) { if (lb.vao) lb.valores.Peitoril = lb.vao.peitoril; });
}
var _a = null;
if (Ja === "face") {
var $a = b(Da.nome), ab = /OST_Lighting(Fixtures|Devices)/.test(Ha) || /teto|ceiling|forro/i.test($a) ? "Teto" : (/wall|parede|suspens|mounted/i.test($a) ? "Parede" : "Piso");
var bb = ab === "Teto" ? 2.5 : 0;
Oa.push({ nome: "Face_hospedeira", rotulo: "Face hospedeira", tipoDado: "texto", escopo: "instancia", valor: ab, grupo: "Restrições", opcoes: ["Piso", "Parede", "Teto"], importado: true, sintetico: true });
Oa.push({ nome: "Elevacao_instalacao", rotulo: "Elevação de instalação", tipoDado: "comprimento", escopo: "instancia", valor: bb, grupo: "Restrições", importado: true, sintetico: true });
Pa.Face_hospedeira = Oa[Oa.length - 2]; Pa.Elevacao_instalacao = Oa[Oa.length - 1];
_a = ab;
Fa.push("família baseada em face: entra na face \"" + ab + "\"" + (ab === "Teto" ? " a 2,50 m do nível" : (ab === "Parede" ? " na altura do nível" : "")) + " — troque em Propriedades › Face hospedeira e Elevação de instalação");
}
if (Va && !Pa.Sistema_da_tubulacao) {
var cb = o(Da.nome) || "agua_fria";
var db = { nome: "Sistema_da_tubulacao", rotulo: "Sistema da tubulação", tipoDado: "texto", escopo: "instancia", valor: l[cb], grupo: "Hidráulica",
opcoes: Object.keys(l).map(function (lb) { return l[lb]; }), importado: true, sintetico: true };
Oa.push(db); Pa[db.nome] = db;
Fa.push(Va + " conector(es) de tubo sem sistema definido no Revit (conexão genérica): assumem " + l[cb] +
(cb === "agua_fria" ? "" : " (pelo nome da família)") + " — troque em Propriedades › Sistema da tubulação");
}
var eb = null;
if (Ba.tamanho && b(Ba.tamanho.parametro) && Na[b(Ba.tamanho.parametro)] && Ra.some(function (lb) { return c(lb.tamanhos).length; })) {
var fb = Pa[Na[b(Ba.tamanho.parametro)]];
eb = { parametro: fb.nome, rotulo: fb.rotulo, unidade: b(Ba.tamanho.unidade) || "mm", unidadeParametro: b(fb.unidade) || "m",
valores: c(Ba.tamanho.valores).filter(e), tabela: b(Ba.tamanho.tabela) };
fb.opcoesDn = eb.valores.slice();
}
if (Ra.some(function (lb) { return lb.unifilar; }) && !Pa.Representacao_unifilar) {
var gb = { nome: "Representacao_unifilar", rotulo: "Representação unifilar", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Gráficos", importado: true, sintetico: true };
Oa.push(gb); Pa[gb.nome] = gb;
}
Oa.forEach(function (lb) {
if (lb.valor != null) return;
var mb = Ra.filter(function (nb) { return nb.valores.hasOwnProperty(lb.nome); })[0];
lb.valor = mb ? mb.valores[lb.nome] : (lb.tipoDado === "simnao" ? false : (lb.tipoDado === "texto" || lb.tipoDado === "material" ? "" : 0));
});
var hb = typeof Ba.miniatura === "string" && /^data:image\/(png|jpeg|webp);base64,/.test(Ba.miniatura) ? Ba.miniatura : null;
var ib = {}; Object.keys(Ba).forEach(function (lb) { if (["formato", "versao", "origem", "familia", "parametros", "tipos", "materiais", "miniatura", "avisos"].indexOf(lb) < 0) ib[lb] = Ba[lb]; });
var jb = {}; Object.keys(Da).forEach(function (lb) { if (["nome", "categoria", "categoriaNome", "hospedagem", "corteVao", "unidades", "eixoVertical"].indexOf(lb) < 0) jb[lb] = Da[lb]; });
var kb = V({ nome: b(Da.nome).trim(), ost: Ha, ic: Ia, categoriaNome: b(Da.categoriaNome), hosp: Ka, hospOrig: Ja, corteVao: La,
parametros: Oa, tipos: Ra, materiais: Qa, origem: Ba.origem || {}, formato: "opfam", versao: 2, avisos: Fa, extras: ib, extrasFamilia: jb, geometriaPendente: false,
triangulos: Ua, id: Aa.id, face: _a });
if (eb) kb.importada.tamanho = eb;
Sa.miniatura = hb;
X(kb, Sa, hb);
return { ok: true, erros: [], avisos: Fa, familia: kb, geometria: Sa, meta: { origem: Ba.origem || {} } };
}
function V(za) {
var Aa = za.id || ("fimp-" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36));
var Ba = {
id: Aa, nome: za.nome, categoria: za.ic.cat, descricao: (za.categoriaNome || za.ic.nome) + " — família importada" + (za.formato === "rfa" ? " do .rfa" : " (plugin OrçaPRO for Revit)"),
hospedagem: za.hosp, geometria: "malha",
importada: { formato: za.formato, versao: za.versao, origem: za.origem, categoriaRevit: za.ost, categoriaNome: za.categoriaNome || za.ic.nome, mapaIfc: za.ic.mapa,
hospedagemRevit: za.hospOrig, face: za.face || null, corteVao: za.corteVao, materiais: za.materiais, avisos: za.avisos.slice(0, 40), geometriaPendente: !!za.geometriaPendente,
triangulos: za.triangulos || 0, estrutural: !!za.ic.estrutural, conectores: !!za.ic.conectores, luz: !!za.ic.luz, ref: "", bytes: 0 },
parametros: za.parametros, tipos: za.tipos, solidos: [],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: za.nome }
};
if (za.extras && Object.keys(za.extras).length) Ba.importada.extras = za.extras;
if (za.extrasFamilia && Object.keys(za.extrasFamilia).length) Ba.importada.extrasFamilia = za.extrasFamilia;
if (za.ic.estrutural && (za.ic.cat === "pilar" || za.ic.cat === "viga") && za.tipos.some(function (Ca) { return Ca.volume > 0; })) Ba.quantitativo.unidade = "m3";
return Ba;
}
var W = 16 * 1024;
function X(za, Aa, Ba) {
var Ca = G(Aa, za.id);
za.importada.ref = "famgeo:" + za.id + ":" + K(Ca);
za.importada.bytes = Ca.length;
if (Ba && Ba.length <= W) za.miniatura = Ba;
else za.miniatura = null;
C(za.importada.ref, Aa);
return Ca;
}
function Y(za, Aa, Ba, Ca) {
var Da = za.importada || {}, Ea = k(Da.categoriaRevit), Fa = Ba || {};
if (Da.escritorio) { var Ga = h("HidBiblioteca", "./biminstbiblioteca.js"); if (Ga) Ga.lembrar(za); }
var Ha = Aa && Aa.vao !== undefined ? Aa : (c(za.tipos).filter(function (tb) { return tb.id === (Aa && Aa.id); })[0] || c(za.tipos)[0] || {});
var Ia = D(Da.ref), Ja = Ia && Ia.tipos ? Ia.tipos[Ha.id] : null, Ka = [];
var La = aa(za, Ha, Ja, Ca.valores || {}, Fa);
var Ma = La.tamanho;
if (La.aviso) Ka.push(La.aviso);
Ja = La.gt;
var Na = 0, Oa = null;
if (za.hospedagem === "parede" && Ha.vao) {
var Pa = Ha.vao.peitoril;
if (Ea.cat === "janela") { var Qa = Ca.valores && Ca.valores.Peitoril; if (e(Qa)) Pa = Qa; Na = Pa - Ha.vao.peitoril; }
Oa = { largura: Ha.vao.largura, altura: Ha.vao.altura, peitoril: g(Pa) };
if (Ha.vao.deslocX) Oa.deslocX = Ha.vao.deslocX;
}
var Ra = [], Sa = 0, Ta = null, Ua = Da.materiais || {};
var Va = Ha.fechada !== false;
var Wa = 0, Xa = Ha.caixa, Ya = d(Fa.Espessura_parede, NaN);
if (za.hospedagem === "parede" && !Ha.vao && Xa && e(Ya) && Ya > 0) {
if (Xa.max[2] <= 1e-6) Wa = -Ya / 2 - Xa.max[2];
else if (Xa.min[2] >= -1e-6) Wa = Ya / 2 - Xa.min[2];
}
var Za = Da.face ? b(Ca.valores && Ca.valores.Face_hospedeira) || Da.face : null;
if (Za && Za !== "Parede" && Za !== "Teto") Za = "Piso";
if (Da.face) Na += d(Ca.valores && Ca.valores.Elevacao_instalacao, 0);
var _a = Za === "Parede" ? function (tb, ub, vb) { return [tb, -vb, ub]; } : (Za === "Teto" ? function (tb, ub, vb) { return [tb, -ub, -vb]; } : null);
var $a = Ja ? (_a ? ba(Ja, Za, _a) : Ja.v) : null;
var ab = D(Da.ref), bb = !!(ab && ab.tipos && ab.tipos[Ha.id] && ab.tipos[Ha.id].suave);
if (Ja && c(Ja.f).length) {
Ja.faixas.forEach(function (tb, ub) {
var vb = Ja.f.slice(tb.inicio, tb.inicio + tb.contagem), wb = Ua[tb.material] || {};
Ra.push({ id: "m" + (ub + 1), nome: tb.material, forma: "malha", v: $a, f: vb, x: 0, y: g(Na), z: g(Wa), rot: 0, material: tb.material, cor: wb.cor || "", transparencia: wb.transparencia || 0,
suave: bb,
volume: Va ? z($a, vb) : null });
});
Sa = Va ? Math.abs(z($a, Ja.f)) : null;
var cb = y($a); Ta = { x0: cb.min[0], y0: cb.min[1] + Na, z0: cb.min[2] + Wa, x1: cb.max[0], y1: cb.max[1] + Na, z1: cb.max[2] + Wa };
} else {
var db = Ha.caixa || { min: [-0.25, 0, -0.25], max: [0.25, 0.5, 0.25] };
if (_a) { var eb = _a(db.min[0], db.min[1], db.min[2]), fb = _a(db.max[0], db.max[1], db.max[2]); db = { min: [Math.min(eb[0], fb[0]), Math.min(eb[1], fb[1]), Math.min(eb[2], fb[2])], max: [Math.max(eb[0], fb[0]), Math.max(eb[1], fb[1]), Math.max(eb[2], fb[2])] }; }
var gb = Math.max(0.01, db.max[0] - db.min[0]), hb = Math.max(0.01, db.max[1] - db.min[1]), ib = Math.max(0.01, db.max[2] - db.min[2]);
Ra.push({ id: "caixa", nome: "Caixa (geometria pendente)", forma: "caixa", x: g((db.min[0] + db.max[0]) / 2), y: g(db.min[1] + Na), z: g((db.min[2] + db.max[2]) / 2), rot: 0,
dx: g(gb), dy: g(hb), dz: g(ib), material: "Geometria pendente", cor: "#f59e0b" });
Ta = { x0: db.min[0], y0: db.min[1] + Na, z0: db.min[2], x1: db.max[0], y1: db.max[1] + Na, z1: db.max[2] };
Ka.push(Da.geometriaPendente ? "geometria pendente — a família veio do .rfa sem a forma 3D; converta pelo plugin OrçaPRO for Revit" :
(Da.ref && !Ia ? "a geometria desta família ainda não carregou neste aparelho — aparece uma caixa no lugar" : "este tipo veio sem malha — aparece uma caixa no lugar"));
}
var jb = p(Ca.valores && Ca.valores.Sistema_da_tubulacao) || "agua_fria";
var kb = Ea.conectores ? c(Ma ? Ma.conectores : Ha.conectores).map(function (tb) {
var ub = _a ? _a(tb.x, tb.y, tb.z) : [tb.x, tb.y, tb.z], vb = _a ? _a(tb.dx, tb.dy, tb.dz) : [tb.dx, tb.dy, tb.dz];
return { id: tb.id, nome: tb.nome, sistema: tb.sistema === m ? jb : tb.sistema, dn: tb.dn, x: g(ub[0]), y: g(ub[1] + Na), z: g(ub[2] + Wa), dx: g(vb[0]), dy: g(vb[1]), dz: g(vb[2]), largura: tb.largura, altura: tb.altura };
}) : [];
var lb = [];
c(za.parametros).forEach(function (tb) {
if (tb.sintetico || tb.escopo !== "instancia" || !/^(comprimento|area|volume|angulo)$/.test(tb.tipoDado)) return;
var ub = Ha.valores && Ha.valores.hasOwnProperty(tb.nome) ? Ha.valores[tb.nome] : tb.valor, vb = Ca.valores ? Ca.valores[tb.nome] : ub;
if (e(vb) && e(ub) && Math.abs(vb - ub) > 1e-9) lb.push(tb.rotulo || tb.nome);
});
if (lb.length) Ka.push(lb.join(", ") + ": mudou o valor e a quantidade; a forma 3D continua a do tipo importado");
var mb = null;
if (Ea.luz) {
var nb = Ca.valores || {}, ob = {};
c(za.parametros).forEach(function (tb) { ob[tb.nome] = (tb.rotulo || tb.nome) + (tb.nomeIngles ? " " + tb.nomeIngles : "") + (tb.dadoRevit ? " " + tb.dadoRevit : ""); });
var pb = function (tb) { var ub = Object.keys(nb).filter(function (vb) { return tb.test(ob[vb] || vb) && e(nb[vb]); })[0]; return ub ? nb[ub] : null; };
var qb = function (tb) { var ub = Object.keys(nb).filter(function (vb) { return tb.test(ob[vb] || vb) && typeof nb[vb] === "string" && nb[vb].trim(); })[0]; return ub ? nb[ub] : null; };
mb = { potencia: pb(/pot[eê]ncia|wattage|watts?\b|power|carga aparente|apparent load/i), fluxo: pb(/fluxo|luminous flux|l[uú]mens?|intensity|intensidade/i),
temperatura: pb(/temperatura|temperature|kelvin|\bcct\b/i), ies: qb(/fotom[eé]tric|photometric|\.ies\b/i),
posicao: Ta ? [g((Ta.x0 + Ta.x1) / 2), g(Ta.y0), g((Ta.z0 + Ta.z1) / 2)] : [0, 0, 0] };
}
if (za.quantitativo && za.quantitativo.unidade === "m3" && Ca.quantitativo) {
if (Ja && c(Ja.f).length && Sa != null) Ca.quantitativo.quantidade = g(Sa);
else if (e(Ha.volume)) Ca.quantitativo.quantidade = Ha.volume;
else { Ca.quantitativo.unidade = "un"; Ca.quantitativo.quantidade = 1; Ka.push("sem volume medido (malha aberta ou geometria pendente): a peça vai em unidade, não em m³"); }
}
Ca.solidos = Ra;
Ca.abertura = Oa;
Ca.conectores = kb;
Ca.caixa = Ta;
Ca.linhasPlanta = Ja && c(Ja.planta).length && Za !== "Parede" ? (Wa || Za === "Teto" ? Ja.planta.map(function (tb, ub) { return ub % 2 ? g((Za === "Teto" ? -tb : tb) + Wa) : tb; }) : Ja.planta) : null;
Ca.luz = mb;
if (Ma) Ca.tamanho = { dn: Ma.dn, valores: Ma.valores || {} };
Ca.nivelDetalhe = La.nivel;
if (Ha.descricaoQto && Ca.quantitativo) Ca.quantitativo.descricao = Ha.descricaoQto + (Ma ? " DN " + Ma.dn : "");
if (Ma && Ma.textos && Da.escritorio && Ca.quantitativo) {
var rb = h("HidBiblioteca", "./biminstbiblioteca.js"), sb = rb && rb.textosTamanho ? rb.textosTamanho(za, Ma.textos) : null;
if (sb) {
if (sb.descricao) Ca.quantitativo.descricao = sb.descricao + (sb.codigo ? " — " + [Da.escritorio.fabricante, "cód. " + sb.codigo].filter(Boolean).join(" ") : "");
Ca.quantitativo.codigo = sb.sinapi || ""; Ca.quantitativo.codigoOrigem = sb.sinapi ? "tipo" : "";
Ca.quantitativo.fonte = sb.sinapi ? "SINAPI (parâmetro da família do escritório, DN " + Ma.dn + ")" : "";
}
}
Ca.avisos = (Ca.avisos || []).concat(Ka);
Ca.importada = { categoriaRevit: Da.categoriaRevit, mapaIfc: Da.mapaIfc || Ea.mapa, geometriaPendente: !!Da.geometriaPendente || !(Ja && c(Ja.f).length),
volume: Sa == null ? null : g(Sa), formato: Da.formato, estrutural: !!Da.estrutural, pset: ca(za, Ca.valores) };
return Ca;
}
var Z = { atual: "alto" };
function _(za) { var Aa = b(za).toLowerCase(); Aa = { fino: "alto", fine: "alto", medio: "medio", "médio": "medio", medium: "medio", baixo: "baixo", coarse: "baixo", grosso: "baixo" }[Aa] || (Q.indexOf(Aa) >= 0 ? Aa : "alto"); Z.atual = Aa; return Aa; }
function $(za, Aa) {
var Ba = za && za.niveis ? za.niveis[Aa] : null, Ca = 0;
while (Ba && Ba.igual && Ca++ < 3) Ba = Ba.igual === "alto" ? null : (za.niveis[Ba.igual] || null);
return Ba;
}
function aa(za, Aa, Ba, Ca, Da) {
var Ea = za.importada || {}, Fa = { gt: Ba, tamanho: null, nivel: "alto", aviso: null };
var Ga = b((Da && Da.Nivel_detalhe) || Ca.Nivel_detalhe || Z.atual).toLowerCase();
Fa.nivel = Q.indexOf(Ga) >= 0 ? Ga : "alto";
if (!Ba) return Fa;
var Ha = Ba, Ia = null;
if (Ea.tamanho && c(Ba.tamanhos).length) {
var Ja = d(Ca[Ea.tamanho.parametro], NaN), Ka = /^m$/i.test(Ea.tamanho.unidadeParametro || "m") && /^mm|mil[ií]metro/i.test(Ea.tamanho.unidade || "mm") ? 1000 : 1;
if (e(Ja)) {
var La = Ja * Ka, Ma = null;
Ba.tamanhos.forEach(function (Ra, Sa) { if (Math.abs(Ra.dn - La) <= 0.5 && (!Ma || Math.abs(Ra.dn - La) < Math.abs(Ma.q.dn - La))) Ma = { q: Ra, i: Sa }; });
if (Ma) { Ha = Ma.q; Ia = c(Aa.tamanhos)[Ma.i] || null; }
else Fa.aviso = "DN " + Math.round(La * 10) / 10 + " fora da tabela da família (" + Ba.tamanhos.map(function (Ra) { return Ra.dn; }).join(", ") + "): a forma e os conectores ficam os do tipo";
}
}
Fa.tamanho = Ia;
var Na = null;
var Oa = Ca.Representacao_unifilar === true;
if (Oa && Ba.unifilar) { Na = Ba.unifilar[Fa.nivel] || null; var Pa = 0; while (Na && Na.igual && Pa++ < 3) Na = Ba.unifilar[Na.igual] || null; }
if (!Na && Fa.nivel !== "alto") Na = Ha === Ba ? $(Ba, Fa.nivel) : (Fa.nivel === "baixo" && Ha.baixo && !Ha.baixo.igual ? Ha.baixo : null);
var Qa = { v: Ha.v, f: Ha.f, faixas: Ha.faixas, planta: Ha.planta, elevacao: Ba.elevacao };
if (Na) {
if (c(Na.f).length) { Qa.v = Na.v; Qa.f = Na.f; Qa.faixas = Na.faixas; }
if (c(Na.planta).length) Qa.planta = Na.planta;
}
Fa.gt = Qa.v === Ba.v && Qa.planta === Ba.planta ? Ba : Qa;
return Fa;
}
function ba(za, Aa, Ba) {
var Ca = "_v" + Aa; if (za[Ca]) return za[Ca];
var Da = za.v, Ea = new Array(Da.length);
for (var Fa = 0; Fa + 2 < Da.length; Fa += 3) { var Ga = Ba(Da[Fa], Da[Fa + 1], Da[Fa + 2]); Ea[Fa] = Ga[0]; Ea[Fa + 1] = Ga[1]; Ea[Fa + 2] = Ga[2]; }
try { Object.defineProperty(za, Ca, { value: Ea, enumerable: false, configurable: true }); } catch (Ha) { za[Ca] = Ea; }
return Ea;
}
function ca(za, Aa) {
var Ba = { comprimento: "IFCLENGTHMEASURE", area: "IFCAREAMEASURE", volume: "IFCVOLUMEMEASURE", angulo: "IFCREAL", numero: "IFCREAL", inteiro: "IFCINTEGER", simnao: "IFCBOOLEAN", texto: "IFCLABEL", material: "IFCLABEL" };
var Ca = [];
c(za && za.parametros).forEach(function (Da) {
var Ea = Aa ? Aa[Da.nome] : Da.valor;
if (Ea == null || Ea === "") return;
if ((Da.tipoDado === "texto" || Da.tipoDado === "material") && String(Ea).length > 250) Ea = String(Ea).slice(0, 250);
Ca.push([(Da.rotulo || Da.nome) + (Da.tipoDado === "angulo" ? " (graus)" : ""), Ba[Da.tipoDado] || "IFCLABEL", Da.tipoDado === "simnao" ? !!Ea : Ea]);
});
return Ca;
}
function da(za) { return b(za).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&#(\d+);/g, function (Aa, Ba) { return String.fromCharCode(+Ba); }).replace(/&#x([0-9a-f]+);/gi, function (Aa, Ba) { return String.fromCharCode(parseInt(Ba, 16)); }).replace(/&amp;/g, "&"); }
function ea(za) {
var Aa = { tag: "#raiz", attrs: {}, filhos: [], texto: "" }, Ba = [Aa], Ca = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<(\/?)([A-Za-z_][\w:.\-]*)((?:\s+[\w:.\-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g, Da;
while ((Da = Ca.exec(za))) {
var Ea = Ba[Ba.length - 1];
if (Da[1] != null) { Ea.texto += Da[1]; continue; }
if (Da[6] != null) { Ea.texto += da(Da[6]); continue; }
if (!Da[3]) continue;
if (Da[2] === "/") { if (Ba.length > 1) Ba.pop(); continue; }
var Fa = {}, Ga = /([\w:.\-]+)\s*=\s*("([^"]*)"|'([^']*)')/g, Ha;
while ((Ha = Ga.exec(Da[4] || ""))) Fa[Ha[1]] = da(Ha[3] != null ? Ha[3] : Ha[4]);
var Ia = { tag: Da[3], attrs: Fa, filhos: [], texto: "" };
Ea.filhos.push(Ia);
if (Da[5] !== "/") Ba.push(Ia);
}
return Aa;
}
function fa(za, Aa) { return c(za && za.filhos).filter(function (Ba) { return Ba.tag === Aa; }); }
function ga(za, Aa) {
if (!za) return null; if (za.tag === Aa) return za;
for (var Ba = 0; Ba < c(za.filhos).length; Ba++) { var Ca = ga(za.filhos[Ba], Aa); if (Ca) return Ca; }
return null;
}
var ha = { mm: 0.001, millimeters: 0.001, cm: 0.01, centimeters: 0.01, m: 1, meters: 1, ft: 0.3048, feet: 0.3048, "in": 0.0254, inches: 0.0254,
"m²": 1, m2: 1, "m³": 1, m3: 1, "mm²": 1e-6, "cm²": 1e-4, "ft²": 0.09290304, sf: 0.09290304, "ft³": 0.028316846592, cf: 0.028316846592 };
function ia(za, Aa, Ba) {
var Ca = b(za).trim(), Da = s(Aa, "", null);
if (Da === "simnao") return { td: Da, v: /^(yes|sim|1|true)$/i.test(Ca) };
if (Da === "texto" || Da === "material") return { td: Da, v: Ca };
var Ea = /^(-?\d+(?:\.\d+)?)'\s*(?:-?\s*(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?")?$/.exec(Ca);
if (Ea && (Da === "comprimento")) { var Fa = d(Ea[2], 0) + (Ea[3] ? d(Ea[3], 0) / d(Ea[4], 1) : 0); return { td: Da, v: g(d(Ea[1], 0) * 0.3048 + Fa * 0.0254) }; }
var Ga = /^(-?\d+(?:[.,]\d+)?(?:e[-+]?\d+)?)/i.exec(Ca);
if (!Ga) return { td: "texto", v: Ca };
var Ha = d(Ga[1], 0), Ia = b(Ba).toLowerCase();
if ((Da === "comprimento" || Da === "area" || Da === "volume") && ha[Ia] != null) Ha = Ha * ha[Ia];
return { td: Da, v: Da === "inteiro" ? Math.round(Ha) : g(Ha), unidade: Da === "numero" ? b(Ba) : "" };
}
var ja = [
[/^(width|height|thickness|depth|rough width|rough height|length|b|h|d|largura|altura|espessura|profundidade|comprimento|diameter|di[aâ]metro|radius|raio|default sill height|sill height)$/i, "Cotas"],
[/material/i, "Materiais e acabamentos"],
[/^(function|wall closure|construction type|fun[cç][aã]o|fechamento)/i, "Construção"],
[/thermal|solar|visual light|heat transfer|analytic|t[eé]rmic|transmit/i, "Propriedades analíticas"],
[/manufacturer|model|cost|description|keynote|url|assembly|type comments|fabricante|modelo|descri[cç][aã]o|coment/i, "Dados de identidade"],
[/wattage|apparent load|luminous|lamp|light|watts|pot[eê]ncia|fluxo|l[aâ]mpada|temperatura de cor|voltage|tens[aã]o/i, "Elétrico - iluminação"],
[/flow|fixture units|loss|k coefficient|vaz[aã]o|perda/i, "Mecânico"]
];
function ka(za) { for (var Aa = 0; Aa < ja.length; Aa++) if (ja[Aa][0].test(za)) return ja[Aa][1]; return "Outros"; }
function la(za) {
var Aa = b(za).replace(/^﻿/, "").split(/\r?\n/).filter(function (Fa) { return Fa.trim(); });
if (Aa.length < 2) return null;
function Ba(Fa) { var Ga = [], Ha = "", Ia = false; for (var Ja = 0; Ja < Fa.length; Ja++) { var Ka = Fa.charAt(Ja); if (Ka === '"') { Ia = !Ia; continue; } if (Ka === "," && !Ia) { Ga.push(Ha); Ha = ""; } else Ha += Ka; } Ga.push(Ha); return Ga; }
var Ca = Ba(Aa[0]).slice(1).map(function (Fa) { var Ga = Fa.split("##"); return { nome: Ga[0].trim(), tipo: (Ga[1] || "").trim(), un: (Ga[2] || "").trim() }; });
var Da = { millimeters: "mm", centimeters: "cm", meters: "m", feet: "ft", inches: "in", square_meters: "m²", cubic_meters: "m³", degrees: "°" };
var Ea = Aa.slice(1).map(function (Fa) {
var Ga = Ba(Fa), Ha = { nome: b(Ga[0]).trim(), params: [] };
Ca.forEach(function (Ia, Ja) { if (Ga[Ja + 1] == null || Ga[Ja + 1] === "") return; var Ka = Ia.tipo.toLowerCase() === "other" ? "Text" : Ia.tipo; Ha.params.push({ nome: Ia.nome, tipo: Ka, units: Da[Ia.un.toLowerCase()] || Ia.un, texto: Ga[Ja + 1] }); });
return Ha;
}).filter(function (Fa) { return Fa.nome; });
return Ea.length ? Ea : null;
}
function ma(za, Aa) { for (var Ba = 0; Ba < Aa.length; Ba++) if (e(za[Aa[Ba]])) return za[Aa[Ba]]; return null; }
function na(za, Aa, Ba) {
Ba = Ba || {};
var Ca = ea(b(za)), Da = ga(Ca, "entry");
if (!Da) return { ok: false, erros: ["o PartAtom do .rfa está ilegível (sem <entry>)"] };
var Ea = ga(Da, "category"), Fa = Ea ? b((fa(Ea, "term")[0] || {}).texto).trim() : "";
var Ga = j[Fa.toLowerCase()] || (/^OST_/.test(Fa) ? Fa : null), Ha = [];
if (/tags?$|etiqueta|anota|annotation|title ?blocks|carimbo|detail items|itens de detalhe|profiles?$|perfis?$/i.test(Fa))
return { ok: false, erros: ["\"" + Fa + "\" é família de anotação/2D — não é peça do modelo 3D"] };
if (!Ga) { Ha.push("categoria \"" + Fa + "\" do .rfa sem comportamento próprio aqui — entra como componente genérico"); Ga = "OST_GenericModel"; }
var Ia = i[Ga] || i.OST_GenericModel;
var Ja = ga(Da, "A:family"), Ka = b((fa(Ja, "Host")[0] || {}).texto).trim();
if (!Ka) { var La = ga(Da, "Host"); Ka = La ? b(La.texto).trim() : ""; }
var Ma = /^(wall|parede)$/i.test(Ka) || ((Ia.cat === "porta" || Ia.cat === "janela") && !Ka) ? "parede" : "livre";
if (Ka && Ma === "livre" && !/^(none|nenhum|level|nível)?$/i.test(Ka)) Ha.push("no Revit a família é hospedada em " + Ka + "; aqui ela entra LIVRE, no plano do nível");
var Na = fa(Ja, "A:part").map(function (Wa) {
var Xa = { nome: b((fa(Wa, "title")[0] || {}).texto).trim(), params: [] };
Wa.filhos.forEach(function (Ya) { if (Ya.tag === "title") return; Xa.params.push({ nome: Ya.attrs.displayName || Ya.tag.replace(/_/g, " ").trim(), tipo: Ya.attrs.typeOfParameter || "", units: Ya.attrs.units || "", texto: Ya.texto }); });
return Xa;
});
var Oa = Ba.catalogo ? la(Ba.catalogo) : null;
if (Oa) { Na = Oa; Ha.push("tipos do catálogo de tipos (.txt): " + Oa.length); }
if (!Na.length) Na = [{ nome: "Padrão", params: [] }];
var Pa = b(Aa).replace(/^.*[\\/]/, "").replace(/\.rfa$/i, "").trim() || b((fa(Da, "title")[0] || {}).texto);
var Qa = {}, Ra = {}, Sa = [];
Na.forEach(function (Wa) { Wa.params.forEach(function (Xa) {
if (Ra[Xa.nome]) return;
var Ya = ia(Xa.texto, Xa.tipo, Xa.units), Za = { nome: r(Xa.nome, Qa), rotulo: Xa.nome, tipoDado: Ya.td, escopo: "tipo", valor: null, grupo: ka(Xa.nome), importado: true };
if (Ya.unidade) Za.unidade = Ya.unidade;
if (Xa.tipo) Za.dadoRevit = Xa.tipo;
Ra[Xa.nome] = Za; Sa.push(Za);
}); });
var Ta = Na.map(function (Wa, Xa) {
var Ya = {}, Za = {};
Wa.params.forEach(function (hb) { var ib = Ra[hb.nome]; var jb = ia(hb.texto, hb.tipo, hb.units); Ya[ib.nome] = jb.td === ib.tipoDado ? jb.v : (ib.tipoDado === "texto" ? b(hb.texto) : jb.v); Za[hb.nome.toLowerCase()] = Ya[ib.nome]; });
var _a = ma(Za, ["rough width", "largura bruta", "width", "largura", "b", "diameter", "diâmetro"]);
var $a = ma(Za, ["rough height", "altura bruta", "height", "altura", "h"]);
var ab = ma(Za, ["thickness", "espessura", "depth", "profundidade", "frame depth"]);
var bb = null;
if (Ma === "parede" && (Ia.cat === "porta" || Ia.cat === "janela") && _a > 0 && $a > 0) {
var cb = Ia.cat === "janela" ? ma(Za, ["default sill height", "sill height", "altura do peitoril", "peitoril"]) : 0;
if (Ia.cat === "janela" && cb == null) { cb = 1; if (Xa === 0) Ha.push("o .rfa não diz o peitoril da janela: entra 1,00 m — ajuste em Propriedades › Altura do peitoril"); }
bb = { largura: g(_a), altura: g($a), peitoril: g(cb || 0) };
}
var db = _a > 0 ? _a : 0.5, eb = Ia.cat === "pilar" ? 3 : ($a > 0 ? $a : 0.5), fb = ab > 0 ? ab : (Ia.cat === "pilar" && $a > 0 ? $a : (Ia.cat === "porta" || Ia.cat === "janela" ? 0.1 : 0.5));
if (Ia.cat === "pilar") db = ma(Za, ["b", "width", "largura", "diameter", "diâmetro"]) || 0.3;
var gb = bb ? bb.peitoril : 0;
return { id: "t" + (Xa + 1), nome: Wa.nome || ("Tipo " + (Xa + 1)), valores: Ya, vao: bb, conectores: [],
caixa: { min: [g(-db / 2), g(gb), g(-fb / 2)], max: [g(db / 2), g(gb + (bb ? bb.altura : eb)), g(fb / 2)] }, volume: null, triangulos: 0 };
});
if (Ma === "parede" && Ia.cat === "janela" && Ta.some(function (Wa) { return Wa.vao; })) {
Sa.push({ nome: "Peitoril", rotulo: "Peitoril", tipoDado: "comprimento", escopo: "instancia", valor: (Ta[0].vao || {}).peitoril || 0, grupo: "Restrições", importado: true, sintetico: true });
Ta.forEach(function (Wa) { if (Wa.vao) Wa.valores.Peitoril = Wa.vao.peitoril; });
}
Sa.forEach(function (Wa) { if (Wa.valor != null) return; var Xa = Ta.filter(function (Ya) { return Ya.valores.hasOwnProperty(Wa.nome); })[0]; Wa.valor = Xa ? Xa.valores[Wa.nome] : (Wa.tipoDado === "simnao" ? false : (Wa.tipoDado === "texto" || Wa.tipoDado === "material" ? "" : 0)); });
Ha.unshift("geometria pendente: o .rfa traz tipos e parâmetros, não a forma 3D — converta pelo plugin OrçaPRO for Revit");
if (Ia.conectores) Ha.push("os conectores (pontos de ligação) só vêm pela conversão no plugin");
var Ua = V({ nome: Pa, ost: Ga, ic: Ia, categoriaNome: Fa, hosp: Ma, hospOrig: Ka || (Ma === "parede" ? "parede" : "livre"), corteVao: true,
parametros: Sa, tipos: Ta, materiais: {}, origem: { arquivo: b(Aa).replace(/^.*[\\/]/, ""), revit: b((ga(Da, "A:product-version") || {}).texto), plugin: "" }, formato: "rfa", versao: 0,
avisos: Ha, geometriaPendente: true, triangulos: 0, id: Ba.id });
var Va = { tipos: {}, miniatura: Ba.miniatura || null };
X(Ua, Va, Ba.miniatura || null);
return { ok: true, erros: [], avisos: Ha, familia: Ua, geometria: Va };
}
function oa(za) {
if (!za) return null;
for (var Aa = 0; Aa + 8 < za.length; Aa++) {
if (za[Aa] === 0x89 && za[Aa + 1] === 0x50 && za[Aa + 2] === 0x4e && za[Aa + 3] === 0x47) {
for (var Ba = Aa + 8; Ba + 8 <= za.length; Ba++) if (za[Ba] === 0x49 && za[Ba + 1] === 0x45 && za[Ba + 2] === 0x4e && za[Ba + 3] === 0x44) return za.subarray(Aa, Math.min(za.length, Ba + 8));
return null;
}
}
return null;
}
function pa(za) {
if (typeof Buffer !== "undefined") return Buffer.from(za).toString("base64");
var Aa = "", Ba = 0x8000; for (var Ca = 0; Ca < za.length; Ca += Ba) Aa += String.fromCharCode.apply(null, Array.prototype.slice.call(za.subarray(Ca, Ca + Ba)));
return btoa(Aa);
}
function qa(za) {
if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(za);
return Buffer.from(za).toString("utf8");
}
function ra(za, Aa, Ba) {
var Ca = h("Cfb", "./cfb.js");
if (!Ca) return { ok: false, erros: ["o leitor de .rfa (js/cfb.js) não carregou"] };
var Da = Ca.ler(za);
if (!Da.ok) return { ok: false, erros: [b(Aa).replace(/^.*[\\/]/, "") + ": " + Da.erro] };
var Ea; try { Ea = Da.fluxo("PartAtom"); } catch (Ja) { return { ok: false, erros: ["PartAtom ilegível: " + Ja.message] }; }
if (!Ea) return { ok: false, erros: ["o arquivo é um documento composto, mas sem o fluxo PartAtom — não é uma família do Revit (.rfa)"] };
var Fa = null; try { var Ga = oa(Da.fluxo("RevitPreview4.0")); if (Ga) Fa = "data:image/png;base64," + pa(Ga); } catch (Ja) {}
var Ha = {}; Object.keys(Ba || {}).forEach(function (Ja) { Ha[Ja] = Ba[Ja]; }); Ha.miniatura = Fa;
var Ia = na(qa(Ea), Aa, Ha);
if (Ia.ok) Ia.partAtom = qa(Ea);
return Ia;
}
var sa = 2 * 1024 * 1024;
function ta(za, Aa) {
var Ba = za.v, Ca = za.f, Da = Ca.length / 3;
if (Da <= Aa) return { v: Ba.slice(), f: Ca.slice(), faixas: za.faixas.slice(), planta: za.planta, elevacao: za.elevacao };
var Ea = y(Ba), Fa = Math.sqrt(Math.pow(Ea.max[0] - Ea.min[0], 2) + Math.pow(Ea.max[1] - Ea.min[1], 2) + Math.pow(Ea.max[2] - Ea.min[2], 2)) || 1;
function Ga(Na) {
var Oa = {}, Pa = [], Qa = new Array(Ba.length / 3), Ra = [];
for (var Sa = 0; Sa < Ba.length / 3; Sa++) {
var Ta = Math.floor((Ba[3 * Sa] - Ea.min[0]) / Na) + "," + Math.floor((Ba[3 * Sa + 1] - Ea.min[1]) / Na) + "," + Math.floor((Ba[3 * Sa + 2] - Ea.min[2]) / Na);
if (Oa[Ta] == null) { Oa[Ta] = Ra.length; Ra.push([0, 0, 0, 0]); }
var Ua = Ra[Oa[Ta]]; Ua[0] += Ba[3 * Sa]; Ua[1] += Ba[3 * Sa + 1]; Ua[2] += Ba[3 * Sa + 2]; Ua[3]++; Qa[Sa] = Oa[Ta];
}
Ra.forEach(function (Xa) { Pa.push(f(Xa[0] / Xa[3]), f(Xa[1] / Xa[3]), f(Xa[2] / Xa[3])); });
var Va = [], Wa = [];
za.faixas.forEach(function (Xa) {
var Ya = Va.length;
for (var Za = Xa.inicio; Za < Xa.inicio + Xa.contagem; Za += 3) { var _a = Qa[Ca[Za]], $a = Qa[Ca[Za + 1]], ab = Qa[Ca[Za + 2]]; if (_a !== $a && $a !== ab && _a !== ab) Va.push(_a, $a, ab); }
if (Va.length > Ya) Wa.push({ material: Xa.material, inicio: Ya, contagem: Va.length - Ya });
});
return { v: Pa, f: Va, faixas: Wa, planta: za.planta, elevacao: za.elevacao };
}
var Ha = Fa / 4000, Ia = Fa / 4, Ja = Ga(Ia);
for (var Ka = 0; Ka < 18; Ka++) {
var La = Math.sqrt(Ha * Ia), Ma = Ga(La);
if (Ma.f.length / 3 <= Aa) { Ja = Ma; Ia = La; } else Ha = La;
}
return Ja;
}
function ua(za, Aa, Ba) {
Ba = Ba || sa;
var Ca = G(Aa, za.id).length;
if (Ca <= Ba) return { familia: za, geometria: Aa, antes: Ca, depois: Ca };
var Da = Ba / Ca * 0.85, Ea = { tipos: {}, miniatura: Aa.miniatura };
Object.keys(Aa.tipos).forEach(function (Ha) { var Ia = Aa.tipos[Ha]; Ea.tipos[Ha] = ta(Ia, Math.max(12, Math.floor(Ia.f.length / 3 * Da))); });
var Fa = JSON.parse(JSON.stringify(za)), Ga = 0;
Fa.tipos.forEach(function (Ha) { var Ia = Ea.tipos[Ha.id]; if (Ia) { Ha.triangulos = Ia.f.length / 3; Ha.volume = g(Math.abs(z(Ia.v, Ia.f))); Ga += Ha.triangulos; } });
Fa.importada.triangulos = Ga;
Fa.importada.avisos = (Fa.importada.avisos || []).concat(["malha simplificada na importação (" + Math.round(Ca / 1024) + " kB → ~" + Math.round(Ba / 1024) + " kB): detalhe pequeno pode ter sumido"]);
E(za.importada.ref);
X(Fa, Ea, Ea.miniatura);
return { familia: Fa, geometria: Ea, antes: Ca, depois: Fa.importada.bytes };
}
function va(za) {
if (!za || za.geometria !== "malha" || !za.importada) return za;
var Aa = D(za.importada.ref), Ba = JSON.parse(JSON.stringify(za));
if (Aa) Ba.malhaEmbutida = G(Aa, za.id);
return Ba;
}
function wa(za) {
if (!za || !za.malhaEmbutida) return za;
var Aa = J(za.malhaEmbutida), Ba = JSON.parse(JSON.stringify(za));
delete Ba.malhaEmbutida;
if (Aa.ok && Ba.importada && Ba.importada.ref) C(Ba.importada.ref, Aa.geometria);
return Ba;
}
function xa(za, Aa) {
if (Array.isArray(za)) { if (Aa) return true; for (var Ba = 0; Ba < za.length; Ba++) if (xa(za[Ba], true)) return true; return false; }
if (za && typeof za === "object") { for (var Ca in za) if (za.hasOwnProperty(Ca) && xa(za[Ca], Aa)) return true; }
return false;
}
var ya = {
CAT_OST: i, NOME_OST: j, SISTEMAS_NOME: l, SISTEMA_GENERICO: m, LIMITE_BYTES: sa, FORMATO_GEO: F,
ehOpfamV2: T, lerOpfamV2: U, lerRfa: ra, daPartAtom: na, lerCatalogo: la, xmlArvore: ea, pngDoPreview: oa,
completar: Y, psetDaFamilia: ca, infoCategoria: k, sistemaB5: n, sistemaPorNome: p,
nomeSeguro: r, tipoDado: s, grupoPt: u, ponto: w, volumeMalha: z, caixaDeVertices: y,
registrarGeometria: C, geometria: D, esquecerGeometria: E, geometriaParaTexto: G, geometriaDeTexto: J,
simplificar: ua, simplificarTipo: ta, embutir: va, desembutir: wa, temListaEmLista: xa,
suavizar: M, QUEBRA_GRAUS: L, definirNivel: _, nivelAtual: function () { return Z.atual; }, escolherGeometria: aa, sistemaPadraoDaFamilia: o
};
a.FamiliaMalha = ya;
if (typeof module !== "undefined" && module.exports) module.exports = ya;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
