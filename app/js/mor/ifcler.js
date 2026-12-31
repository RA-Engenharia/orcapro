/*RA:e98aff8439f833eab0a4d1ce2a5ca9d4:05af08adb4698d564c3090ff3155be00*/
(function (a) {
"use strict";
function b(C) { return Object.prototype.toString.call(C) === "[object Array]" ? C : []; }
function c(C, D) { return Object.prototype.hasOwnProperty.call(C, D); }
function d(C) { return Math.round(C * 10000) / 10000; }
function e(C) {
var D = String(C == null ? "" : C);
try { D = D.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (E) { }
return D.toLowerCase();
}
function f(C) {
if (C.indexOf("\\") < 0) return C;
C = C.replace(/\\X2\\([0-9A-Fa-f]+)\\X0\\/g, function (D, E) {
var F = ""; for (var G = 0; G + 3 < E.length + 1; G += 4) F += String.fromCharCode(parseInt(E.substr(G, 4), 16)); return F;
});
C = C.replace(/\\X\\([0-9A-Fa-f]{2})/g, function (D, E) { return String.fromCharCode(parseInt(E, 16)); });
C = C.replace(/\\S\\(.)/g, function (D, E) { return String.fromCharCode(E.charCodeAt(0) + 128); });
return C.replace(/\\\\/g, "\\");
}
function g(C) {
var D = 0, E = C.length;
function F() { while (D < E && C.charCodeAt(D) <= 32) D++; }
function G() {
F();
var I = C.charAt(D), J, K;
if (I === "$") { D++; return null; }
if (I === "*") { D++; return "*"; }
if (I === "'") {
K = D + 1; var L = "";
while (K < E) {
if (C.charAt(K) === "'") { if (C.charAt(K + 1) === "'") { L += "'"; K += 2; continue; } break; }
L += C.charAt(K); K++;
}
D = K + 1; return f(L);
}
if (I === "#") { J = /^#(\d+)/.exec(C.substr(D, 14)); D += J[0].length; return { r: parseInt(J[1], 10) }; }
if (I === ".") { J = /^\.([A-Za-z0-9_]*)\./.exec(C.substr(D, 80)); if (J) { D += J[0].length; return { e: J[1].toUpperCase() }; } }
if (I === "(") { D++; var M = []; F(); if (C.charAt(D) === ")") { D++; return M; } while (D < E) { M.push(G()); F(); if (C.charAt(D) === ",") { D++; continue; } if (C.charAt(D) === ")") { D++; break; } D++; } return M; }
J = /^[-+]?[0-9]*\.?[0-9]*(?:[eE][-+]?[0-9]+)?/.exec(C.substr(D, 40));
if (J && J[0] !== "" && J[0] !== "-" && J[0] !== "+") { D += J[0].length; return parseFloat(J[0]); }
J = /^([A-Za-z_][A-Za-z0-9_]*)\s*\(/.exec(C.substr(D, 60));
if (J) { D += J[0].length; var N = []; F(); if (C.charAt(D) === ")") { D++; } else { while (D < E) { N.push(G()); F(); if (C.charAt(D) === ",") { D++; continue; } if (C.charAt(D) === ")") { D++; break; } D++; } } return { t: J[1].toUpperCase(), v: N.length === 1 ? N[0] : N }; }
D++; return null;
}
F();
var H = [];
while (D < E) { H.push(G()); F(); if (C.charAt(D) === ",") D++; else break; }
return H;
}
function h(C) {
var D = {}, E = 0, F = 0, G = "", H = C.indexOf("FILE_SCHEMA");
if (H >= 0) { var I = /FILE_SCHEMA\s*\(\s*\(\s*'([^']*)'/.exec(C.substr(H, 200)); if (I) G = I[1]; }
var J = C.indexOf("DATA;");
if (J < 0) { var K = { ents: D, total: 0, complexas: 0, esquema: G, erro: "O arquivo não tem a seção DATA; — não parece um IFC." }; return { passo: function () { return true; }, frac: function () { return 1; }, resultado: function () { return K; } }; }
J += 5;
var L = C.indexOf("ENDSEC;", J); if (L < 0) L = C.length;
var M = J, N = false, O = J, P;
function Q(R) {
var S = M + R; if (!(S < L)) S = L;
while (M < S) {
P = C.charCodeAt(M);
if (P === 39) { if (N && C.charCodeAt(M + 1) === 39) { M += 2; continue; } N = !N; }
else if (!N) {
if (P === 47 && C.charCodeAt(M + 1) === 42) { var T = C.indexOf("*/", M + 2); M = T < 0 ? L : T + 2; continue; }
if (P === 59) {
var U = C.substring(O, M), V = /^\s*#(\d+)\s*=\s*([A-Za-z0-9_]+)\s*\(([\s\S]*)\)\s*$/.exec(U);
if (V) { D[V[1]] = { t: V[2].toUpperCase(), raw: V[3] }; E++; }
else if (/^\s*#\d+\s*=\s*\(/.test(U)) F++;
O = M + 1;
}
}
M++;
}
return M >= L;
}
return {
passo: Q,
frac: function () { return L > J ? Math.min(1, (M - J) / (L - J)) : 1; },
resultado: function () { return { ents: D, total: E, complexas: F, esquema: G, erro: "" }; }
};
}
function i(C) { var D = h(C); while (!D.passo(1e9)) { } return D.resultado(); }
var j = { IFCPROJECT: 1, IFCSITE: 1, IFCBUILDING: 1, IFCBUILDINGSTOREY: 1 };
function k(C) {
if (C.indexOf("IFCREL") === 0) return "relação";
if (/TYPE$/.test(C)) return "tipo";
if (/^IFC(PROPERTY|QUANTITY|ELEMENTQUANTITY|COMPLEXPROPERTY|PHYSICALCOMPLEXQUANTITY|PROPERTYSET)/.test(C)) return "propriedade/quantidade";
if (/^IFC(MATERIAL|CLASSIFICATION)/.test(C)) return "material/classificação";
if (/^IFC(CARTESIAN|DIRECTION|AXIS|LOCALPLACEMENT|POLYLINE|POLYLOOP|FACE|EXTRUDED|SHAPE|PRODUCTDEFINITION|REPRESENTATION|MAPPED|ARBITRARY|RECTANGLE|CIRCLE|ISHAPE|BOUNDINGBOX|TRIMMED|COMPOSITECURVE|GEOMETRIC|STYLED|SURFACESTYLE|PRESENTATION|COLOUR|INDEXED|POLYGONAL|TRIANGULATED|FACETED|CLOSEDSHELL|OPENSHELL|BSPLINE|LINE|VECTOR|CURVE|PLANE|HALFSPACE|BOOLEAN|REVOLVED|SWEPT|SURFACE|CONNECTED|ADVANCED|SWEPTDISKSOLID|GRID|CARTESIANPOINTLIST|CARTESIANTRANSFORMATION|ELLIPSE|PCURVE|DERIVEDPROFILE|COMPOSITEPROFILE|TSHAPE|LSHAPE|USHAPE|CSHAPE|ZSHAPE|CENTERLINE|ASYMMETRIC|PARAMETERIZED|TRAPEZIUM|OFFSETCURVE)/.test(C)) return "geometria";
if (/^IFC(SIUNIT|UNITASSIGNMENT|DERIVEDUNIT|CONVERSIONBASEDUNIT|MEASUREWITHUNIT|NAMEDUNIT|DIMENSIONALEXPONENTS|MONETARYUNIT)/.test(C)) return "unidade";
if (/^IFC(OWNERHISTORY|PERSON|ORGANIZATION|APPLICATION|ACTOR|PERSONANDORGANIZATION|TELECOMADDRESS|POSTALADDRESS|CALENDAR|DOCUMENT|LIBRARY|TIME|DATE|LOCALTIME|COORDINATEDUNIVERSALTIME|APPROVAL|COST|PROJECTLIBRARY|SPATIALZONE|ANNOTATION)/.test(C)) return "metadado";
if (/^IFC(PRESENTATIONLAYER|ANNOTATION|DRAUGHTING|TEXT|FILLAREA|SYMBOL)/.test(C)) return "apresentação";
if (/^IFC(GROUP|SYSTEM|DISTRIBUTIONSYSTEM|ZONE|BUILDINGSYSTEM|DISTRIBUTIONCIRCUIT|PERMIT|WORKPLAN|TASK|PROCEDURE|STRUCTURALANALYSIS)/.test(C)) return "grupo/sistema";
if (/^IFC(DISTRIBUTIONPORT|PORT)/.test(C)) return "porta de conexão";
return null;
}
function l(C) {
var D = e(C); if (!D) return "";
if (/drywall|gesso acartonado|placa de gesso|steel ?frame/.test(D)) return "drywall";
if (/concreto celular|siporex|autoclavad|celular/.test(D)) return "celular";
if (/bloco.*(de )?concreto|bloco estrutural|bloco vazado/.test(D)) return "bloco-concreto";
if (/bloco|tijolo/.test(D) && /ceram|furado|baiano|vazado|furo/.test(D)) return "bloco-ceramico";
if (/bloco|tijolo/.test(D)) return "bloco-ceramico";
if (/chapisco/.test(D)) return "chapisco";
if (/reboco|emboco|massa unica|argamassa|massa corrida/.test(D)) return "argamassa";
if (/pintura|tinta|latex|acrilic|esmalte|verniz/.test(D)) return "pintura";
if (/porcelanato/.test(D)) return "porcelanato";
if (/vinilic/.test(D)) return "vinilico";
if (/ceram|azulejo|pastilha|revestimento ceram/.test(D)) return "ceramica";
if (/granito|marmore|pedra|quartzo/.test(D)) return "pedra";
if (/concreto|fck|c\d{2}\b|cimento armado|armado/.test(D)) return "concreto";
if (/madeira|pinus|eucalipto|cedrinho|angelim|cumaru|ipe|peroba|compensado|osb|mdf/.test(D)) return "madeira";
if (/aluminio|alumínio/.test(D)) return "aluminio";
if (/inox|aco|steel|metal|galvaniz|ferro|chapa/.test(D)) return "aco";
if (/vidro|glass/.test(D)) return "vidro";
if (/cpvc|ppr|pex|cobre|ferro fundido|pead|polietileno/.test(D)) return D.match(/cpvc|ppr|pex|cobre|ferro fundido|pead|polietileno/)[0].replace(/\s/g, "-");
if (/pvc|plastic/.test(D)) return "pvc";
if (/telha/.test(D)) return "telha";
if (/manta|asfalt|impermeabil/.test(D)) return "imperm";
if (/gesso/.test(D)) return "gesso";
if (/alvenaria/.test(D)) return "alvenaria";
if (/isolante|la de|poliestireno|eps|xps/.test(D)) return "isolante";
return "";
}
function m(C) {
var D = e(C); if (!D) return "";
if (/varanda|sacada|terraco|quintal|jardim|garagem|area externa|externo|externa|calcada|pergola|deck|piscina/.test(D)) return "externo";
if (/banheiro|wc|lavabo|sanitari|bwc|chuveiro|cozinha|copa\b|lavanderia|area de servico|a\. ?serv|servico|suite/.test(D) && !/^suite$/.test(D)) {
if (/suite/.test(D) && !/banheiro|wc|bwc/.test(D)) return "seco";
return "molhado";
}
return "seco";
}
var n = { EXA: 1e18, PETA: 1e15, TERA: 1e12, GIGA: 1e9, MEGA: 1e6, KILO: 1e3, HECTO: 1e2, DECA: 10, DECI: 0.1, CENTI: 0.01, MILLI: 0.001, MICRO: 1e-6, NANO: 1e-9 };
function o(C) {
var D = { comprimento: 1, area: null, volume: null, massa: 1, avisos: [] }, E, F;
var G = [];
Object.keys(C.ents).forEach(function (I) { if (C.ents[I].t === "IFCUNITASSIGNMENT") { var J = C.args(+I); b(J[0]).forEach(function (K) { if (K && K.r) G.push(K.r); }); } });
function H(I) {
var J = C.ents[I]; if (!J) return null;
var K = C.args(I);
if (J.t === "IFCSIUNIT") { var L = K[2] && K[2].e ? n[K[2].e] || 1 : 1; return { tipo: K[1] && K[1].e, f: L, nome: K[3] && K[3].e }; }
if (J.t === "IFCCONVERSIONBASEDUNIT") {
var M = K[3] && K[3].r ? C.args(K[3].r) : null, N = M ? (M[0] && M[0].v !== undefined ? M[0].v : M[0]) : 1, O = M && M[1] && M[1].r ? H(M[1].r) : { f: 1 };
return { tipo: K[1] && K[1].e, f: (typeof N === "number" ? N : 1) * (O ? O.f : 1), nome: String(K[2] || "") };
}
return null;
}
G.forEach(function (I) {
var J = H(I); if (!J) return;
if (J.tipo === "LENGTHUNIT") D.comprimento = J.f;
else if (J.tipo === "AREAUNIT") D.area = J.f;
else if (J.tipo === "VOLUMEUNIT") D.volume = J.f;
else if (J.tipo === "MASSUNIT") D.massa = J.nome === "GRAM" ? J.f / 1000 : J.f;
});
if (D.area === null) D.area = D.comprimento * D.comprimento;
if (D.volume === null) D.volume = D.comprimento * D.comprimento * D.comprimento;
if (D.comprimento !== 1) D.avisos.push("unidade de comprimento do arquivo: fator " + D.comprimento + " para metro (convertido).");
return D;
}
var p = [
["comprimento", /^(length|comprimento|netlength|grosslength)$/], ["largura", /^(width|largura|espessura|thickness)$/], ["altura", /^(height|altura|overallheight|nominalheight)$/],
["profundidade", /^(depth|profundidade)$/],
["areaLateral", /^(netsidearea|area lateral)$/], ["areaLateralBruta", /^(grosssidearea|area lateral bruta)$/], ["areaBruta", /^(grossarea|grossfootprintarea|grossfloorarea|area bruta)$/],
["area", /^(netarea|area|netfootprintarea|netfloorarea|projectedarea|area liquida)$/],
["volume", /^(netvolume|volume)$/], ["volumeBruto", /^(grossvolume)$/], ["perimetro", /^(perimeter|perimetro|netperimeter|grossperimeter|crosssectionperimeter)$/],
["areaSecao", /^(crosssectionarea)$/], ["peso", /^(netweight|grossweight|weight|peso)$/], ["altura", /^(nominalheight)$/]
];
function q(C) { var D = e(C).replace(/\s+/g, " ").trim(); for (var E = 0; E < p.length; E++) if (p[E][1].test(D)) return p[E][0]; return ""; }
function r(C, D) {
D = D || {};
var E = D.varrido || i(String(C || ""));
var F = { ok: false, erro: E.erro || "", esquema: E.esquema, elementos: [], espacos: [], avisos: [], cobertura: null, unidades: null, modelo: { projeto: "", pavimentos: [] } };
if (E.erro) return F;
var G = E.ents, H = {};
function I(wa) { var xa = H[wa]; if (xa) return xa; var ya = G[wa]; if (!ya) return []; xa = H[wa] = g(ya.raw); return xa; }
function J(wa) { return G[wa] ? G[wa].t : ""; }
var K = { ents: G, args: I };
var L = o(K); F.unidades = L; L.avisos.forEach(function (wa) { F.avisos.push(wa); });
var M = Object.keys(G).map(Number);
var N = {}, O = {}, P = {}, Q = {}, R = {}, S = {}, T = {}, U = {}, V = {}, W = {}, X = {};
function Y(wa) { return b(wa).map(function (xa) { return xa && xa.r; }).filter(Boolean); }
function Z(wa, xa, ya) { (wa[xa] = wa[xa] || []).push(ya); }
M.forEach(function (wa) {
var xa = G[wa].t; if (xa.indexOf("IFCREL") !== 0) return;
var ya = I(wa), za;
if (xa === "IFCRELDEFINESBYPROPERTIES") { Y(ya[4]).forEach(function (Aa) { if (ya[5] && ya[5].r) Z(N, Aa, ya[5].r); }); }
else if (xa === "IFCRELDEFINESBYTYPE") { Y(ya[4]).forEach(function (Aa) { if (ya[5] && ya[5].r) O[Aa] = ya[5].r; }); }
else if (xa === "IFCRELASSOCIATESMATERIAL") { Y(ya[4]).forEach(function (Aa) { if (ya[5] && ya[5].r) P[Aa] = ya[5].r; }); }
else if (xa === "IFCRELASSOCIATESCLASSIFICATION") { Y(ya[4]).forEach(function (Aa) { if (ya[5] && ya[5].r) Z(Q, Aa, ya[5].r); }); }
else if (xa === "IFCRELCONTAINEDINSPATIALSTRUCTURE") { Y(ya[4]).forEach(function (Aa) { if (ya[5] && ya[5].r) R[Aa] = ya[5].r; }); }
else if (xa === "IFCRELAGGREGATES") { Y(ya[5]).forEach(function (Aa) { if (ya[4] && ya[4].r) S[Aa] = ya[4].r; }); }
else if (xa.indexOf("IFCRELSPACEBOUNDARY") === 0) { if (ya[4] && ya[4].r && ya[5] && ya[5].r) { Z(T, ya[5].r, ya[4].r); } }
else if (xa === "IFCRELVOIDSELEMENT") { if (ya[4] && ya[4].r && ya[5] && ya[5].r) { Z(U, ya[4].r, ya[5].r); } }
else if (xa === "IFCRELFILLSELEMENT") { if (ya[4] && ya[4].r && ya[5] && ya[5].r) V[ya[4].r] = ya[5].r; }
else if (xa === "IFCRELASSIGNSTOGROUP") { Y(ya[4]).forEach(function (Aa) { if (ya[6] && ya[6].r) Z(W, Aa, ya[6].r); }); }
else if (xa === "IFCRELSPACEBOUNDARY") { }
za = 0;
});
function _(wa) {
if (wa === null || wa === undefined) return null;
if (typeof wa === "object" && wa.t !== undefined) return _(wa.v);
if (typeof wa === "object" && wa.e !== undefined) return wa.e === "T" ? true : (wa.e === "F" ? false : wa.e);
if (b(wa).length) return _(wa[0]);
return wa;
}
function $(wa, xa, ya, za) {
var Aa = J(wa), Ba = I(wa);
if (Aa === "IFCPROPERTYSET") {
var Ca = String(Ba[2] || "Pset"), Da = xa[Ca] = xa[Ca] || {};
Y(Ba[4]).forEach(function (Ga) {
var Ha = J(Ga), Ia = I(Ga);
if (Ha === "IFCPROPERTYSINGLEVALUE") Da[String(Ia[0])] = _(Ia[2]);
else if (Ha === "IFCPROPERTYENUMERATEDVALUE") Da[String(Ia[0])] = _(Ia[2]);
else if (Ha === "IFCPROPERTYLISTVALUE") Da[String(Ia[0])] = _(Ia[2]);
else if (Ha === "IFCCOMPLEXPROPERTY") { Y(Ia[3]).forEach(function (Ja) { var Ka = I(Ja); Da[String(Ia[0]) + "." + String(Ka[0])] = _(Ka[2]); }); }
});
} else if (Aa === "IFCELEMENTQUANTITY") {
var Ea = String(Ba[2] || "Qto"), Fa = xa[Ea] = xa[Ea] || {};
Y(Ba[5]).forEach(function (Ga) {
var Ha = J(Ga), Ia = I(Ga), Ja = String(Ia[0] || ""), Ka = Ia[3], La = q(Ja), Ma;
if (typeof Ka !== "number") return;
if (Ha === "IFCQUANTITYLENGTH") Ma = L.comprimento; else if (Ha === "IFCQUANTITYAREA") Ma = L.area; else if (Ha === "IFCQUANTITYVOLUME") Ma = L.volume; else if (Ha === "IFCQUANTITYWEIGHT") Ma = L.massa; else { Fa[Ja] = Ka; if (Ha === "IFCQUANTITYCOUNT" && /count|quantidade/i.test(Ja)) ya._contagem = Ka; return; }
Fa[Ja] = Ka * Ma;
if (La && !(La in ya)) ya[La] = Ka * Ma;
});
}
}
function aa(wa) {
var xa = J(wa), ya = I(wa), za = { nomes: [], camadas: [], conj: false };
function Aa(Ga) { var Ha = Ga && Ga.r ? I(Ga.r) : []; return Ga && Ga.r && J(Ga.r) === "IFCMATERIAL" ? String(Ha[0] || "") : ""; }
if (xa === "IFCMATERIAL") za.nomes.push(String(ya[0] || ""));
else if (xa === "IFCMATERIALLAYERSETUSAGE") { var Ba = ya[0] && ya[0].r; if (Ba) { var Ca = aa(Ba); za.camadas = Ca.camadas; za.nomes = Ca.nomes; za.conjuntoNome = Ca.conjuntoNome; } }
else if (xa === "IFCMATERIALLAYERSET") {
za.conjuntoNome = String(ya[1] || "");
Y(ya[0]).forEach(function (Ga) { var Ha = I(Ga), Ia = Aa(Ha[0]), Ja = typeof Ha[1] === "number" ? Ha[1] * L.comprimento : null; za.camadas.push({ material: Ia, espessura: Ja, nome: String(Ha[3] || "") }); if (Ia) za.nomes.push(Ia); });
if (za.conjuntoNome) za.nomes.push(za.conjuntoNome);
} else if (xa === "IFCMATERIALLAYER") { var Da = Aa(ya[0]); za.camadas.push({ material: Da, espessura: typeof ya[1] === "number" ? ya[1] * L.comprimento : null, nome: String(ya[3] || "") }); if (Da) za.nomes.push(Da); }
else if (xa === "IFCMATERIALCONSTITUENTSET") { za.conj = true; Y(ya[2]).forEach(function (Ga) { var Ha = I(Ga), Ia = Aa(Ha[2]); if (Ia) za.nomes.push(Ia); if (Ha[0]) za.nomes.push(String(Ha[0])); }); }
else if (xa === "IFCMATERIALCONSTITUENT") { var Ea = Aa(ya[2]); if (Ea) za.nomes.push(Ea); }
else if (xa === "IFCMATERIALLIST") { Y(ya[0]).forEach(function (Ga) { var Ha = I(Ga); if (Ha[0]) za.nomes.push(String(Ha[0])); }); }
else if (xa === "IFCMATERIALPROFILESETUSAGE" || xa === "IFCMATERIALPROFILESET") { var Fa = xa === "IFCMATERIALPROFILESETUSAGE" ? (ya[0] && ya[0].r) : wa; if (Fa) { Y(I(Fa)[2]).forEach(function (Ga) { var Ha = I(Ga), Ia = Aa(Ha[1]); if (Ia) za.nomes.push(Ia); if (Ha[0]) za.nomes.push(String(Ha[0])); }); } }
return za;
}
function ba(wa) { var xa = I(wa); return b(xa[0]).map(function (ya) { return typeof ya === "number" ? ya * L.comprimento : 0; }); }
function ca(wa) {
var xa = J(wa), ya = I(wa);
if (xa === "IFCRECTANGLEPROFILEDEF") { var za = ya[3] * L.comprimento, Aa = ya[4] * L.comprimento; if (!(za > 0 && Aa > 0)) return null; return { forma: "ret", x: za, y: Aa, area: za * Aa, perimetro: 2 * (za + Aa) }; }
if (xa === "IFCCIRCLEPROFILEDEF") { var Ba = ya[3] * L.comprimento; if (!(Ba > 0)) return null; return { forma: "circ", r: Ba, x: 2 * Ba, y: 2 * Ba, area: Math.PI * Ba * Ba, perimetro: 2 * Math.PI * Ba }; }
if (xa === "IFCARBITRARYCLOSEDPROFILEDEF" || xa === "IFCARBITRARYPROFILEDEFWITHVOIDS") {
var Ca = ya[2] && ya[2].r, Da = [];
if (Ca && J(Ca) === "IFCPOLYLINE") Da = Y(I(Ca)[0]).map(ba);
if (Da.length < 3) return null;
var Ea = 0, Fa = 0, Ga, Ha = [], Ia = [];
for (Ga = 0; Ga < Da.length; Ga++) { var Ja = Da[Ga], Ka = Da[(Ga + 1) % Da.length]; Ea += Ja[0] * Ka[1] - Ka[0] * Ja[1]; Fa += Math.sqrt(Math.pow(Ka[0] - Ja[0], 2) + Math.pow(Ka[1] - Ja[1], 2)); Ha.push(Ja[0]); Ia.push(Ja[1]); }
var La = Math.max.apply(null, Ha) - Math.min.apply(null, Ha), Ma = Math.max.apply(null, Ia) - Math.min.apply(null, Ia);
return { forma: "poli", x: La, y: Ma, area: Math.abs(Ea / 2), perimetro: Fa };
}
return null;
}
function da(wa, xa) {
var ya = [];
if (xa > 4) return ya;
var za = I(wa), Aa = J(wa) === "IFCPRODUCTDEFINITIONSHAPE" ? Y(za[2]) : [wa];
var Ba = null;
Aa.forEach(function (Ca) { var Da = I(Ca); if (!Ba && /body|corpo/i.test(String(Da[1] || ""))) Ba = Ca; });
if (!Ba) Ba = Aa[0];
if (!Ba) return ya;
Y(I(Ba)[3]).forEach(function (Ca) {
var Da = J(Ca), Ea = I(Ca);
if (Da === "IFCEXTRUDEDAREASOLID") { var Fa = Ea[0] && Ea[0].r ? ca(Ea[0].r) : null; if (Fa && typeof Ea[3] === "number") ya.push({ perfil: Fa, profundidade: Ea[3] * L.comprimento }); }
else if (Da === "IFCMAPPEDITEM") { var Ga = Ea[0] && Ea[0].r, Ha = Ga ? I(Ga) : []; if (Ha[1] && Ha[1].r) { var Ia = [{ r: 0 }]; var Ja = Ha[1].r; var Ka = I(Ja); Y(Ka[3]).forEach(function (La) { var Ma = I(La); if (J(La) === "IFCEXTRUDEDAREASOLID") { var Na = Ma[0] && Ma[0].r ? ca(Ma[0].r) : null; if (Na && typeof Ma[3] === "number") ya.push({ perfil: Na, profundidade: Ma[3] * L.comprimento }); } }); Ia = null; } }
});
return ya;
}
function ea(wa) {
var xa = I(wa), ya = xa[6] && xa[6].r; if (!ya) return null;
var za = da(ya, 0); if (!za.length) return null;
var Aa = za[0];
return { perfil: Aa.perfil, profundidade: Aa.profundidade, nSolidos: za.length };
}
function fa(wa, xa) {
if (j[wa] || k(wa)) return false;
if (typeof xa[0] === "string" && xa[0].length === 22) return true;
return false;
}
var ga = { entidades: E.total, complexas: E.complexas, naoElemento: {}, espacial: 0, tiposVistos: 0, produtos: 0, desconhecidas: {} };
var ha = [], ia = [], ja = {};
M.forEach(function (wa) {
var xa = G[wa].t;
if (j[xa]) { ga.espacial++; if (xa === "IFCPROJECT") F.modelo.projeto = String(I(wa)[2] || ""); if (xa === "IFCBUILDINGSTOREY") F.modelo.pavimentos.push({ id: wa, nome: String(I(wa)[2] || ""), cota: typeof I(wa)[9] === "number" ? I(wa)[9] * L.comprimento : null }); return; }
var ya = k(xa);
if (ya) { ga.naoElemento[ya] = (ga.naoElemento[ya] || 0) + 1; if (ya === "tipo") ga.tiposVistos++; return; }
var za = I(wa);
if (!fa(xa, za)) { ga.desconhecidas[xa] = (ga.desconhecidas[xa] || 0) + 1; return; }
if (xa === "IFCSPACE") ia.push(wa); else if (xa === "IFCOPENINGELEMENT" || xa === "IFCOPENINGSTANDARDCASE") ja[wa] = 1; else ha.push(wa);
});
ga.produtos = ha.length;
function ka(wa, xa) {
var ya = {}, za = {};
if (xa && G[xa]) { var Aa = I(xa); Y(Aa[5]).forEach(function (Ba) { $(Ba, ya, {}, false); }); }
(N[wa] || []).forEach(function (Ba) { $(Ba, ya, za, true); });
return { psets: ya, qto: za };
}
function la(wa) {
var xa = R[wa], ya = 0;
while (xa && ya++ < 8) { if (J(xa) === "IFCBUILDINGSTOREY") return String(I(xa)[2] || ""); var za = S[xa] || R[xa]; if (J(xa) === "IFCSPACE" && R[xa]) { xa = R[xa]; continue; } xa = za; }
var Aa = S[wa]; ya = 0; while (Aa && ya++ < 8) { if (J(Aa) === "IFCBUILDINGSTOREY") return String(I(Aa)[2] || ""); Aa = S[Aa]; }
return "";
}
function ma(wa, xa) {
var ya, za = null;
for (ya = 8; ya < wa.length; ya++) { if (wa[ya] && typeof wa[ya] === "object" && wa[ya].e) { za = wa[ya].e; break; } }
if ((!za || za === "NOTDEFINED" || za === "USERDEFINED") && xa) { var Aa = I(xa); for (ya = 9; ya < Aa.length; ya++) { if (Aa[ya] && typeof Aa[ya] === "object" && Aa[ya].e && Aa[ya].e !== "NOTDEFINED") { za = Aa[ya].e; break; } } }
return za || "";
}
function na(wa, xa) {
var ya = G[wa].t, za = I(wa), Aa = O[wa] || null;
var Ba = ka(wa, Aa), Ca = Ba.qto, Da = Ba.psets;
var Ea = P[wa] ? aa(P[wa]) : (Aa && P[Aa] ? aa(P[Aa]) : { nomes: [], camadas: [] });
var Fa = Aa ? String(I(Aa)[2] || "") : "";
var Ga = {
id: wa, globalId: String(za[0] || ""), classe: ya, predef: ma(za, Aa), nome: String(za[2] || ""), objetoTipo: typeof za[4] === "string" ? za[4] : "", tipoNome: Fa,
tag: typeof za[7] === "string" ? za[7] : "", pavimento: la(wa), psets: Da, qto: {}, qtoFonte: {}, materiais: Ea.nomes.filter(function (Ja, Ka, La) { return Ja && La.indexOf(Ja) === Ka; }),
camadas: Ea.camadas, conjuntoNome: Ea.conjuntoNome || "", ambientes: [], ambienteCat: "", externo: null, classificacao: [], vaos: [], sistema: "", chave: String(za[0] || "") ? "ifc::" + za[0] : ""
};
var Ha; for (Ha in Ca) if (c(Ca, Ha) && Ha !== "_contagem") { Ga.qto[Ha] = Ca[Ha]; Ga.qtoFonte[Ha] = "ifc"; }
if ((ya === "IFCDOOR" || ya === "IFCWINDOW") && typeof za[8] === "number" && typeof za[9] === "number") {
if (!Ga.qto.altura) { Ga.qto.altura = za[8] * L.comprimento; Ga.qtoFonte.altura = "ifc"; }
if (!Ga.qto.largura) { Ga.qto.largura = za[9] * L.comprimento; Ga.qtoFonte.largura = "ifc"; }
}
Object.keys(Da).forEach(function (Ja) { var Ka = Da[Ja]; if (Ka && Ka.IsExternal !== undefined && Ka.IsExternal !== null) Ga.externo = (Ka.IsExternal === true || Ka.IsExternal === "T"); });
(Q[wa] || (Aa && Q[Aa]) || []).forEach(function (Ja) {
var Ka = I(Ja), La = Ka[3] && Ka[3].r ? I(Ka[3].r) : [];
Ga.classificacao.push({ sistema: String(La[3] || La[0] || ""), codigo: String(Ka[1] || ""), nome: String(Ka[2] || "") });
});
Object.keys(Da).forEach(function (Ja) { var Ka = Da[Ja]; Object.keys(Ka).forEach(function (La) { if (/sinapi|omniclass|uniformat|classifica|codigo de servi|c[oó]digo sinapi/i.test(e(La)) && Ka[La] !== null && String(Ka[La]) !== "") Ga.classificacao.push({ sistema: La, codigo: String(Ka[La]), nome: Ja }); }); });
(W[wa] || []).forEach(function (Ja) { var Ka = I(Ja); if (Ka[2] || (Ka[5] && Ka[5].e)) Ga.sistema += (Ga.sistema ? " | " : "") + String(Ka[2] || "") + (Ka[5] && Ka[5].e ? " [" + Ka[5].e + "]" : ""); });
var Ia = ea(wa);
if (Ia) {
Ga._geo = { forma: Ia.perfil.forma, x: d(Ia.perfil.x), y: d(Ia.perfil.y), areaSecao: d(Ia.perfil.area), perimetroSecao: d(Ia.perfil.perimetro), profundidade: d(Ia.profundidade), n: Ia.nSolidos };
}
return Ga;
}
ha.forEach(function (wa) { F.elementos.push(na(wa, false)); });
var oa = {}; F.elementos.forEach(function (wa) { oa[wa.id] = wa; });
ia.forEach(function (wa) {
var xa = na(wa, true), ya = I(wa); s(xa);
var za = xa.nome || String(ya[7] || ""), Aa = typeof ya[7] === "string" ? ya[7] : "";
xa.longNome = Aa; xa.nomeCompleto = (za + " " + Aa).trim();
var Ba = m(xa.nomeCompleto);
Object.keys(xa.psets).forEach(function (Ca) { var Da = xa.psets[Ca]; if (Da && Da.IsExternal === true) Ba = "externo"; });
xa.categoria = Ba;
xa.areaPiso = xa.qto.area || xa.qto.areaBruta || 0; xa.perimetroPiso = xa.qto.perimetro || 0; xa.altura = xa.qto.altura || 0;
F.espacos.push(xa);
});
var pa = {}; F.espacos.forEach(function (wa) { pa[wa.id] = wa; });
var qa = {}; Object.keys(R).forEach(function (wa) { if (pa[R[wa]]) Z(qa, wa, R[wa]); });
F.elementos.forEach(function (wa) {
var xa = (T[wa.id] || []).concat(qa[wa.id] || []);
xa.forEach(function (ya) { if (pa[ya] && wa.ambientes.indexOf(ya) < 0) wa.ambientes.push(ya); });
wa.ambientesNome = wa.ambientes.map(function (ya) { return pa[ya].nomeCompleto; });
wa.ambientesCat = wa.ambientes.map(function (ya) { return pa[ya].categoria; });
wa.ambienteCat = wa.ambientesCat.indexOf("molhado") >= 0 ? "molhado" : (wa.ambientesCat.indexOf("externo") >= 0 ? "externo" : (wa.ambientesCat.length ? "seco" : ""));
});
Object.keys(U).forEach(function (wa) {
var xa = oa[wa]; if (!xa) return;
U[wa].forEach(function (ya) {
var za = V[ya], Aa = za ? oa[za] : null;
var Ba = Aa ? Aa.qto.largura : 0, Ca = Aa ? Aa.qto.altura : 0, Da = 0, Ea = Aa ? "ifc" : "";
if (!(Ba > 0 && Ca > 0)) { var Fa = na(ya, false); Ba = Fa.qto.largura || (Fa._geo ? Math.max(Fa._geo.x, Fa._geo.y) : 0); Ca = Fa.qto.altura || Fa.qto.profundidade || 0; if (Fa._geo && !(Ca > 0)) Ca = Fa._geo.profundidade; Ea = (Fa.qto.largura && Fa.qto.altura) ? "ifc" : "estimado"; }
Da = Ba * Ca;
xa.vaos.push({ abertura: ya, esquadria: za || null, classe: Aa ? Aa.classe : "IFCOPENINGELEMENT", largura: Ba, altura: Ca, area: Da, fonte: Ea });
X[za || ya] = wa;
});
});
var ra = [], sa = {}, ta = 0, ua = 0, va = {};
F.elementos.forEach(function (wa) {
s(wa);
var xa = x(wa);
wa.papel = xa.papel; wa.disciplina = xa.disciplina; wa.regra = xa.regra; wa.sub = xa.sub || ""; wa.semRegra = !xa.papel; wa.motivo = xa.motivo || "";
if (xa.dn !== undefined) wa.dn = xa.dn; if (xa.mat) wa.matTubo = xa.mat; if (xa.tipoConexao !== undefined) { wa.tipoConexao = xa.tipoConexao; wa.angulo = xa.angulo; }
if (xa.papel) { ta++; sa[xa.papel] = (sa[xa.papel] || 0) + 1; } else ra.push({ id: wa.id, globalId: wa.globalId, classe: wa.classe, predef: wa.predef, nome: wa.nome, tipo: wa.tipoNome, material: wa.materiais.join(" / "), psets: Object.keys(wa.psets), motivo: xa.motivo });
va[wa.disciplina || "indefinida"] = (va[wa.disciplina || "indefinida"] || 0) + 1;
if (!(wa.qto.comprimento > 0 || wa.qto.area > 0 || wa.qto.volume > 0 || wa.qto.volumeBruto > 0 || wa.qto.areaLateral > 0 || wa.qto.peso > 0) && /^(parede|laje|piso|pilar|viga|sapata|baldrame|bloco|estaca|radier|tubo|cobertura|forro)/.test(wa.papel || "")) ua++;
});
F.cobertura = {
entidades: ga.entidades, estruturaEspacial: ga.espacial, ambientes: F.espacos.length, tipos: ga.tiposVistos,
lidos: F.elementos.length, classificados: ta, semRegra: ra, porPapel: sa, porDisciplina: va,
naoElemento: ga.naoElemento, naoReconhecidas: ga.desconhecidas, complexas: ga.complexas, semQuantidade: ua,
completa: ra.length + ta === F.elementos.length
};
F.ok = true;
return F;
}
function s(C) {
var D = C._geo; if (!D) return;
function E(I, J) { if (I === "volume" && C.qto.volumeBruto > 0) return; if (!(C.qto[I] > 0) && J > 0) { C.qto[I] = d(J); C.qtoFonte[I] = "estimado"; } }
var F = C.classe;
if (/^IFC(COLUMN|PILE)/.test(F)) { E("comprimento", D.profundidade); E("areaSecao", D.areaSecao); E("perimetro", D.perimetroSecao); E("volume", D.areaSecao * D.profundidade); if (D.forma === "ret") { E("largura", Math.min(D.x, D.y)); E("altura", Math.max(D.x, D.y)); } }
else if (/^IFC(BEAM|MEMBER)/.test(F)) { E("comprimento", D.profundidade); E("areaSecao", D.areaSecao); E("perimetro", D.perimetroSecao); E("volume", D.areaSecao * D.profundidade); if (D.forma === "ret") { E("largura", Math.min(D.x, D.y)); E("altura", Math.max(D.x, D.y)); } }
else if (/^IFC(FOOTING)/.test(F)) { E("volume", D.areaSecao * D.profundidade); E("area", D.areaSecao); E("perimetro", D.perimetroSecao); E("altura", D.profundidade); if (D.forma === "ret") { E("comprimento", Math.max(D.x, D.y)); E("largura", Math.min(D.x, D.y)); } }
else if (/^IFC(SLAB|COVERING|ROOF|PLATE)/.test(F)) { E("area", D.areaSecao); E("volume", D.areaSecao * D.profundidade); E("perimetro", D.perimetroSecao); E("largura", D.profundidade); }
else if (/^IFC(WALL)/.test(F) && D.forma === "ret") { var G = Math.max(D.x, D.y), H = Math.min(D.x, D.y); E("comprimento", G); E("largura", H); E("altura", D.profundidade); E("areaLateral", G * D.profundidade); E("volume", G * H * D.profundidade); }
else if (/^IFC(PIPESEGMENT|CABLE|DUCT|FLOWSEGMENT)/.test(F)) { E("comprimento", D.profundidade); if (D.forma === "circ") E("diametro", D.x); }
else if (/^IFC(DOOR|WINDOW)/.test(F)) { }
else if (F === "IFCSPACE") { E("area", D.areaSecao); E("perimetro", D.perimetroSecao); E("altura", D.profundidade); }
else if (/^IFC(STAIR|RAMP)/.test(F)) { }
}
function t(C) { return e([C.nome, C.tipoNome, C.objetoTipo, C.conjuntoNome, C.materiais.join(" "), C.sistema].join(" ")); }
function u(C) {
var D = C.camadas || [], E = null, F;
for (F = 0; F < D.length; F++) { if (D[F].material && (!E || (D[F].espessura || 0) > (E.espessura || 0))) E = D[F]; }
var G = E ? l(E.material) : "";
if (!G) { for (F = 0; F < C.materiais.length && !G; F++) G = l(C.materiais[F]); }
if (!G) G = l(C.nome + " " + C.tipoNome);
return G;
}
function v(C) {
var D = t(C), E = C.psets, F, G = "";
Object.keys(E).forEach(function (H) { Object.keys(E[H]).forEach(function (I) { if (/system|sistema|classification/i.test(e(I)) && typeof E[H][I] === "string") G += " " + e(E[H][I]); }); });
D += " " + G;
if (/esgoto|sanitari|sewage|waste|vent(ilacao)?\b|residual|cloaca/.test(D)) return "esgoto";
if (/pluvial|stormwater|drenag|chuva|calha|gutter|rainwater/.test(D) || C.predef === "GUTTER") return "pluvial";
if (/incendio|fire|hidrante|sprinkler/.test(D)) return "incendio";
if (/gas|glp/.test(D) && !/agua/.test(D)) return "gas";
if (/quente|hotwater|domestichotwater|aquecid/.test(D)) return "agua-quente";
if (/fria|coldwater|domesticcoldwater|agua|potavel|abastec|hidraul/.test(D)) return "agua-fria";
if (/ar condicionado|refriger|climatiz|condensad|dreno/.test(D)) return "climatizacao";
return "";
}
function w(C) {
var D = C.psets, E = 0;
Object.keys(D).forEach(function (G) { Object.keys(D[G]).forEach(function (H) { var I = e(H); if (/nominaldiameter|diametro nominal|diameter|diametro|dn$|^dn/.test(I) && typeof D[G][H] === "number" && !(E > 0)) E = D[G][H]; }); });
if (!(E > 0)) { var F = /(?:dn|d|ø|diam(?:etro)?)\s*[=:]?\s*(\d{2,3})(?!\d)/i.exec(C.nome + " " + C.tipoNome); if (F) E = +F[1]; }
if (!(E > 0) && C.qto.diametro > 0) E = C.qto.diametro;
if (E > 0 && E < 1) E = E * 1000;
else if (E > 0 && E < 3 && /pol|inch|"/.test(e(JSON.stringify(D)))) E = E * 25.4;
return E > 0 ? Math.round(E) : 0;
}
function x(C) {
var D = C.classe, E = C.predef, F = t(C), G = u(C), H;
function I(aa, ba, ca, da) { return { papel: aa, disciplina: ba, regra: ca, sub: da || "" }; }
function J(aa, ba) { return { papel: null, disciplina: ba || "", regra: "", motivo: aa }; }
if (/^IFCWALL/.test(D) || D === "IFCCURTAINWALL") {
if (D === "IFCCURTAINWALL") return J("pele de vidro/fachada cortina: sem composição de catálogo na F13 (sob cotação)", "arquitetura");
if (E === "PARAPET" || /platibanda|parapeito/.test(F)) return I("parede-alvenaria", "arquitetura", "classe IFCWALL + PARAPET/nome «platibanda»", "platibanda");
if (/arrimo|contencao|retaining/.test(F) || E === "RETAININGWALL") return I("muro-arrimo", "estrutura", "IFCWALL arrimo/contenção");
if (G === "drywall" || E === "PARTITIONING" && G === "gesso") return I("parede-drywall", "arquitetura", "IFCWALL + material de gesso acartonado");
if (G === "concreto") return I("parede-concreto", "estrutura", "IFCWALL + material concreto");
if (G === "bloco-ceramico" || G === "alvenaria" || G === "bloco-concreto" || G === "celular" || G === "") return I("parede-alvenaria", "arquitetura", "IFCWALL" + (G ? " + material " + G : " (material não informado: assumida alvenaria de vedação)"), G === "" ? "material-assumido" : "");
if (G === "madeira") return I("parede-madeira", "arquitetura", "IFCWALL + madeira");
return I("parede-alvenaria", "arquitetura", "IFCWALL + material «" + G + "» tratado como vedação (confirmar)", "material-assumido");
}
if (D === "IFCSLAB" || D === "IFCSLABSTANDARDCASE" || D === "IFCSLABELEMENTEDCASE") {
if (E === "BASESLAB" || /radier/.test(F)) return I("radier", "estrutura", "IFCSLAB BASESLAB/«radier»");
if (E === "ROOF") return I(G === "concreto" || G === "" ? "laje-cobertura" : "cobertura-telhado", "arquitetura", "IFCSLAB ROOF");
if (E === "LANDING") return I("laje", "estrutura", "IFCSLAB LANDING (patamar)");
if (/piso|contrapiso|acabamento/.test(e(C.nome + C.tipoNome)) && G !== "concreto") return I("piso-laje", "arquitetura", "IFCSLAB modelado como piso (nome/camadas)");
return I("laje", "estrutura", "IFCSLAB " + (E || "FLOOR"));
}
if (D === "IFCCOVERING") {
if (E === "FLOORING") return I("piso-acabamento", "arquitetura", "IFCCOVERING FLOORING");
if (E === "CEILING") return I("forro", "arquitetura", "IFCCOVERING CEILING");
if (E === "CLADDING") return I("revestimento-parede", "arquitetura", "IFCCOVERING CLADDING");
if (E === "ROOFING") return I("cobertura-telhado", "arquitetura", "IFCCOVERING ROOFING");
if (E === "MOLDING" || E === "SKIRTINGBOARD" || /rodape/.test(F)) return I("rodape", "arquitetura", "IFCCOVERING MOLDING/SKIRTINGBOARD");
if (/forro/.test(F)) return I("forro", "arquitetura", "IFCCOVERING «forro»");
if (/piso/.test(F)) return I("piso-acabamento", "arquitetura", "IFCCOVERING «piso»");
if (/revest|ceramic|azulejo/.test(F)) return I("revestimento-parede", "arquitetura", "IFCCOVERING «revestimento»");
return J("IFCCOVERING sem PredefinedType nem nome que diga o que é (piso, forro, revestimento…): informe o tipo no modelo", "arquitetura");
}
if (D === "IFCROOF") return I("cobertura-telhado", "arquitetura", "IFCROOF");
if (D === "IFCBEAM" || D === "IFCBEAMSTANDARDCASE") {
if (E === "LINTEL") return I("verga-modelada", "estrutura", "IFCBEAM LINTEL (verga já modelada)");
if (G === "aco") return J("viga de aço: o orçamento da estrutura metálica é do módulo Metálica (peso e perfil), fora das regras da F13", "estrutura");
if (G === "madeira") return J("viga de madeira: sem composição de catálogo na F13 (módulo Madeira)", "estrutura");
return I("viga-concreto", "estrutura", "IFCBEAM" + (G ? " + " + G : " (material não informado: assumido concreto)"), G ? "" : "material-assumido");
}
if (D === "IFCCOLUMN" || D === "IFCCOLUMNSTANDARDCASE") {
if (G === "aco") return J("pilar de aço: o orçamento da estrutura metálica é do módulo Metálica, fora das regras da F13", "estrutura");
if (G === "madeira") return J("pilar de madeira: sem composição de catálogo na F13 (módulo Madeira)", "estrutura");
return I("pilar-concreto", "estrutura", "IFCCOLUMN" + (G ? " + " + G : " (material não informado: assumido concreto)"), G ? "" : "material-assumido");
}
if (D === "IFCFOOTING") {
if (E === "PILE_CAP" || /bloco/.test(F)) return I("bloco", "estrutura", "IFCFOOTING PILE_CAP");
if (E === "FOOTING_BEAM" || /baldrame/.test(F)) return I("baldrame", "estrutura", "IFCFOOTING FOOTING_BEAM/«baldrame»");
if (E === "STRIP_FOOTING" || /corrida/.test(F)) return I("sapata-corrida", "estrutura", "IFCFOOTING STRIP_FOOTING");
return I("sapata", "estrutura", "IFCFOOTING " + (E || "PAD_FOOTING"));
}
if (D === "IFCPILE") return I("estaca", "estrutura", "IFCPILE");
if (D === "IFCREINFORCINGBAR" || D === "IFCREINFORCINGMESH") return I("armadura-modelada", "estrutura", D + " (armação modelada: a taxa sugerida deixa de valer)");
if (D === "IFCDOOR") return I("porta", "arquitetura", "IFCDOOR" + (G ? " + " + G : ""));
if (D === "IFCWINDOW") return I("janela", "arquitetura", "IFCWINDOW" + (G ? " + " + G : ""));
if (D === "IFCSTAIR" || D === "IFCSTAIRFLIGHT") return J("escada: sem composição de catálogo na F13 (a medida do modelo não define o tipo: concreto, metálica ou madeira)", "arquitetura");
if (D === "IFCRAMP" || D === "IFCRAMPFLIGHT") return J("rampa: sem composição de catálogo na F13", "arquitetura");
if (D === "IFCRAILING") return I("guarda-corpo", "arquitetura", "IFCRAILING");
if (D === "IFCPLATE") return J("chapa/placa (IfcPlate): sem regra — informe o uso (forro, tampo, chapa de aço…)", "arquitetura");
if (D === "IFCMEMBER") { if (/terca|caibro|ripa|tesoura|trama|rafter|purlin/.test(F) || E === "RAFTER" || E === "PURLIN" || E === "CHORD" || E === "BRACE" || E === "POST" || E === "STRUT") return I("estrutura-telhado", "arquitetura", "IFCMEMBER de telhado (" + (E || "nome") + ")"); return J("IfcMember sem papel claro (estrutura de telhado, perfil metálico…): sem regra", "estrutura"); }
if (D === "IFCFURNISHINGELEMENT" || D === "IFCFURNITURE" || D === "IFCSYSTEMFURNITUREELEMENT") return J("mobiliário: fora do escopo do orçamento de obra (sem regra; entra só por decisão do engenheiro)", "arquitetura");
if (D === "IFCBUILDINGELEMENTPROXY") return J("elemento genérico (IfcBuildingElementProxy): sem classe — o conversor do BIM (bimifcconv) pode reclassificar; aqui fica «sem regra»", "indefinida");
if (D === "IFCCHIMNEY" || D === "IFCSHADINGDEVICE" || D === "IFCBUILDINGELEMENTPART") return J(D + ": sem regra", "arquitetura");
if (D === "IFCPIPESEGMENT" || D === "IFCFLOWSEGMENT") {
var K = v(C); var L = w(C);
var M = G === "cpvc" || G === "ppr" || G === "pex" || G === "cobre" || G === "aco" || G === "pead" || G === "ferro-fundido" ? G : (G === "pvc" || G === "" ? "pvc" : G);
var N = K === "esgoto" ? "esgoto" : (K === "pluvial" ? "pluvial" : (K === "incendio" ? "incendio" : (K === "climatizacao" ? "climatizacao" : "hidraulica")));
var O = I("tubo", N, "IFCPIPESEGMENT" + (K ? " + sistema " + K : " (sistema não informado)") + (L ? " DN " + L : ""), K);
O.mat = M; O.dn = L; return O;
}
if (D === "IFCPIPEFITTING" || D === "IFCFLOWFITTING") {
var P = v(C), Q = w(C), R = P === "esgoto" ? "esgoto" : (P === "pluvial" ? "pluvial" : (P === "incendio" ? "incendio" : "hidraulica"));
var S = /joelho|elbow|bend|curva/.test(F) || E === "BEND" ? "joelho" : (/\bte\b|tee|\bt\b/.test(F) || E === "JUNCTION" ? "te" : (/luva|coupling|connector/.test(F) || E === "CONNECTOR" ? "luva" : (/juncao|y\b/.test(F) ? "juncao" : (E === "TRANSITION" || /reducao|redutor/.test(F) ? "reducao" : ""))));
var T = /45/.test(F) ? 45 : 90;
var U = I("conexao", R, "IFCPIPEFITTING" + (S ? " " + S : " (tipo não identificado)"), P); U.dn = Q; U.tipoConexao = S; U.angulo = T; return U;
}
if (D === "IFCSANITARYTERMINAL") {
var V = E === "WC" || E === "TOILETPAN" || /bacia|vaso|wc\b|sanitaria|toilet/.test(F) ? "bacia" : (E === "WASHHANDBASIN" || /lavatorio|lavabo|washbasin|handbasin/.test(F) ? "lavatorio" : (E === "SHOWER" || /chuveiro|ducha|shower|box/.test(F) ? "chuveiro" : (E === "SINK" || /pia|cuba|sink/.test(F) ? "pia" : (/tanque|laundry/.test(F) ? "tanque" : (E === "URINAL" || /mictorio/.test(F) ? "mictorio" : (E === "BATH" || /banheira/.test(F) ? "banheira" : (E === "BIDET" || /bide/.test(F) ? "bide" : "")))))));
if (!V) return J("IfcSanitaryTerminal sem tipo identificável (bacia, lavatório, chuveiro, pia…): informe o PredefinedType", "hidraulica");
var W = I("louca", "hidraulica", "IFCSANITARYTERMINAL " + V); W.sub = V; return W;
}
if (D === "IFCWASTETERMINAL") return I("ralo", "esgoto", "IFCWASTETERMINAL " + (E || ""));
if (D === "IFCVALVE") return I("registro", "hidraulica", "IFCVALVE" + (E ? " " + E : ""));
if (D === "IFCTANK") return I("reservatorio", "hidraulica", "IFCTANK");
if (D === "IFCPUMP") return J("bomba: equipamento sob cotação (sem composição no catálogo da F13)", "hidraulica");
if (D === "IFCBOILER" || D === "IFCWATERHEATER") return J("aquecedor: equipamento sob cotação/projeto (sem composição fechada no catálogo da F13)", "hidraulica");
if (D === "IFCFIRESUPPRESSIONTERMINAL") { var X = /co2/.test(F) ? "co2" : (/pqs|po quimico|\bbc\b|abc/.test(F) ? "pqs" : ""); var Y = I("incendio-terminal", "incendio", "IFCFIRESUPPRESSIONTERMINAL " + (E || "")); Y.sub = X || (E === "FIREEXTINGUISHER" || /extintor/.test(F) ? "extintor" : (E === "HOSEREEL" || /hidrante|mangueira/.test(F) ? "hidrante" : "outro")); return Y; }
if (D === "IFCOUTLET" || D === "IFCELECTRICAPPLIANCE" && /tomada/.test(F)) { var Z = I("tomada", "eletrica", "IFCOUTLET " + (E || "")); Z.sub = /20 ?a|uso especifico|tue/.test(F) ? "20A" : "10A"; return Z; }
if (D === "IFCSWITCHINGDEVICE") return I("interruptor", "eletrica", "IFCSWITCHINGDEVICE " + (E || ""));
if (D === "IFCLIGHTFIXTURE") return I("luminaria", "eletrica", "IFCLIGHTFIXTURE");
if (D === "IFCLAMP") return J("lâmpada avulsa: sem regra (a luminária já inclui a lâmpada nas composições LED)", "eletrica");
if (D === "IFCELECTRICDISTRIBUTIONBOARD" || D === "IFCELECTRICDISTRIBUTIONPOINT") return I("quadro-eletrico", "eletrica", D);
if (D === "IFCJUNCTIONBOX") return I("caixa-passagem", "eletrica", "IFCJUNCTIONBOX");
if (D === "IFCCABLESEGMENT") return I("cabo", "eletrica", "IFCCABLESEGMENT");
if (D === "IFCCABLECARRIERSEGMENT" || D === "IFCCABLECARRIERFITTING") { var _ = w(C), $ = I(D === "IFCCABLECARRIERFITTING" ? "eletroduto-conexao" : "eletroduto", "eletrica", D + (E ? " " + E : "")); $.dn = _; return $; }
if (D === "IFCPROTECTIVEDEVICE") return I("disjuntor", "eletrica", "IFCPROTECTIVEDEVICE");
if (D === "IFCLIGHTNINGPROTECTION" || /spda|para-?raio|captor/.test(F)) return J("SPDA modelado: o catálogo trata SPDA por quantidade de captores/hastes do projeto — sem regra automática da F13", "spda");
if (/^IFC(AIRTERMINAL|DUCT|UNITARYEQUIPMENT|FAN|CHILLER|COIL|COMPRESSOR|CONDENSER|EVAPORATOR|COOLED|HEATEXCHANGER|AIRTOAIR|DAMPER|FILTER)/.test(D)) return J("climatização/ventilação (" + D + "): equipamento e rede sob projeto/cotação — sem composição no catálogo da F13", "climatizacao");
if (/^IFC(COMMUNICATIONSAPPLIANCE|AUDIOVISUAL|SENSOR|ACTUATOR|ALARM|CONTROLLER|FLOWMETER|FLOWINSTRUMENT|TRANSFORMER|MOTORCONNECTION|GENERATOR|ELECTRICFLOWSTORAGE|SOLARDEVICE|ELECTRICGENERATOR|ELECTRICMOTOR|ELECTRICTIMECONTROL|TELECOM)/.test(D)) return J("elétrica/telecom/automação (" + D + "): sem regra na F13 (SPDA, CFTV, alarme etc. entram por projeto)", "eletrica");
if (D === "IFCGEOGRAPHICELEMENT" || D === "IFCCIVILELEMENT" || D === "IFCTRANSPORTELEMENT" || D === "IFCSOLARDEVICE") return J(D + ": terreno/obra civil/transporte vertical — sem regra na F13 (movimento de terra e elevador entram por projeto)", "terreno");
if (D === "IFCDISTRIBUTIONCHAMBERELEMENT") return J("caixa/câmara de inspeção: sem composição fechada no catálogo da F13", "esgoto");
if (D === "IFCPLATE" || D === "IFCOPENINGELEMENT") return J(D + ": sem regra", "");
return J("classe " + D + " sem regra na F13 (não reconhecida): listada para decisão do engenheiro", "indefinida");
}
function y(C) {
var D = { ok: true, erro: "", esquema: "viewer", elementos: [], espacos: [], avisos: ["Leitura pelas peças já abertas no BIM: o viewer não traz Psets, camadas nem ambientes — o que depende disso fica «sem regra» ou sugerido. Para a leitura completa, escolha o arquivo .ifc."], cobertura: null, unidades: { comprimento: 1 }, modelo: { projeto: "", pavimentos: [] } };
var E = [], F = {}, G = 0, H = {}, I = {};
b(C).forEach(function (J, K) {
if (!J || !J.tipo) return;
var L = J.qto || {};
var M = {
id: J.uid || J.id || K, globalId: J.globalId || "", classe: String(J.tipo).toUpperCase().replace(/[^A-Z0-9]/g, ""), predef: "", nome: J.nomeIfc || J.nome || "", objetoTipo: "", tipoNome: J.familia || "", tag: J.tag || "", pavimento: J.pavimento || "",
psets: {}, qto: {}, qtoFonte: {}, materiais: b(J.materiais).map(function (R) { return typeof R === "string" ? R : (R && (R.nome || R.material)) || ""; }).filter(Boolean), camadas: [], conjuntoNome: "", ambientes: [], ambienteCat: "", externo: null,
classificacao: [], vaos: [], sistema: J.sistemaIfc || "", chave: J.chave || ""
};
var N = { comprimento: "comprimento", area: "area", volume: "volume", peso: "peso", largura: "largura", altura: "altura" }, O;
for (O in N) if (L[O] > 0) { M.qto[N[O]] = L[O]; M.qtoFonte[N[O]] = "ifc"; }
if (J.aabb && J.aabb.min && J.aabb.max) {
var P = [Math.abs(J.aabb.max[0] - J.aabb.min[0]), Math.abs(J.aabb.max[1] - J.aabb.min[1]), Math.abs(J.aabb.max[2] - J.aabb.min[2])].sort(function (R, S) { return S - R; });
if (!(M.qto.comprimento > 0)) { M.qto.comprimento = P[0]; M.qtoFonte.comprimento = "estimado"; }
if (!(M.qto.area > 0)) { M.qto.area = P[0] * P[1]; M.qtoFonte.area = "estimado"; }
if (!(M.qto.volume > 0)) { M.qto.volume = P[0] * P[1] * P[2]; M.qtoFonte.volume = "estimado"; }
}
if (/^IFC(SPACE|SITE|BUILDING|BUILDINGSTOREY|PROJECT|GRID|ANNOTATION)$|^IFC(OPENING|VIRTUAL)/.test(M.classe)) { I.espacialOuVazio = (I.espacialOuVazio || 0) + 1; return; }
var Q = x(M);
M.papel = Q.papel; M.disciplina = Q.disciplina; M.regra = Q.regra; M.sub = Q.sub || ""; M.semRegra = !Q.papel; M.motivo = Q.motivo || "";
if (Q.dn !== undefined) M.dn = Q.dn; if (Q.mat) M.matTubo = Q.mat; if (Q.tipoConexao !== undefined) { M.tipoConexao = Q.tipoConexao; M.angulo = Q.angulo; }
if (Q.papel) { G++; F[Q.papel] = (F[Q.papel] || 0) + 1; } else E.push({ id: M.id, classe: M.classe, nome: M.nome, tipo: M.tipoNome, material: M.materiais.join(" / "), motivo: Q.motivo });
H[M.disciplina || "indefinida"] = (H[M.disciplina || "indefinida"] || 0) + 1;
D.elementos.push(M);
});
D.cobertura = { entidades: D.elementos.length, estruturaEspacial: 0, ambientes: 0, tipos: 0, lidos: D.elementos.length, classificados: G, semRegra: E, porPapel: F, porDisciplina: H, naoElemento: I, naoReconhecidas: {}, complexas: 0, semQuantidade: 0, completa: E.length + G === D.elementos.length };
return D;
}
function z(C) {
var D = C && C.cobertura; if (!D) return "";
var E = [D.lidos + " elemento(s) lido(s) → " + D.classificados + " classificado(s), " + D.semRegra.length + " sem regra" + (D.completa ? " (cobertura 100 %: nada descartado)" : " — ATENÇÃO: contagem não fecha")];
D.semRegra.forEach(function (F) { E.push("  sem regra: " + F.classe + (F.predef ? " " + F.predef : "") + " «" + F.nome + "»" + (F.material ? " [" + F.material + "]" : "") + " — " + F.motivo); });
return E.join("\n");
}
function A(C, D, E, F, G) {
var H = String(C || ""), I, J = -1;
try { I = h(H); } catch (L) { F(null, "Não consegui ler o IFC: " + (L && L.message || L)); return; }
function K() {
try {
if (G && G()) { F(null, "cancelado"); return; }
var L = I.passo(3000000);
if (E) E("entidades", I.frac());
if (!L) { setTimeout(K, 0); return; }
if (E) E("medir", null);
setTimeout(function () {
try {
if (G && G()) { F(null, "cancelado"); return; }
var M = {}; for (var N in (D || {})) M[N] = D[N]; M.varrido = I.resultado();
var O = r(H, M);
if (!O.ok) { F(null, O.erro); return; }
F(O, null);
} catch (P) { F(null, "Não consegui ler o IFC: " + (P && P.message || P)); }
}, 20);
} catch (M) { F(null, "Não consegui ler o IFC: " + (M && M.message || M)); }
}
K();
}
var B = {
ler: r, lerAsync: A, deElementosViewer: y, textoCobertura: z,
classificar: x, materialClasse: l, ambienteCat: m, sistemaTubo: v,
_parseArgs: g, _varrer: i, _decodificar: f, _diametroMm: w, _matEl: u, _txtEl: t
};
if (typeof module !== "undefined" && module.exports) module.exports = B;
a.MorIfcLer = B;
})(typeof window !== "undefined" ? window : globalThis);
