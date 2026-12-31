/*RA:20e6e63f55d2a54648d28d03959da24e:a7e5d290a0bd04d1558d74ec6ca86909*/
(function (a) {
"use strict";
function b(Q, R) {
if (a[Q]) return a[Q];
if (typeof require === "function") { try { return require(R); } catch (S) {} }
return null;
}
function c(Q) { return Q == null ? "" : String(Q); }
function d(Q) {
return Q.replace(/&#x([0-9a-fA-F]+);/g, function (R, S) { return String.fromCodePoint(parseInt(S, 16)); })
.replace(/&#(\d+);/g, function (R, S) { return String.fromCodePoint(+S); })
.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function e(Q) {
var R = null, S = [], T = 0, U;
var V = /<!--[\s\S]*?-->|<!\[CDATA\[([\s\S]*?)\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<\/\s*([\w:.\-]+)\s*>|<([\w:.\-]+)((?:\s+[\w:.\-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)|(<)/g;
while ((U = V.exec(Q))) {
var W = S[S.length - 1];
if (U[1] !== undefined) { if (W) W.texto += U[1]; }
else if (U[2]) { if (!W || W.completo !== U[2]) return null; S.pop(); }
else if (U[3]) {
var X = { nome: U[3].replace(/^.*:/, ""), completo: U[3], attrs: {}, filhos: [], texto: "" }, Y = /([\w:.\-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, Z;
while ((Z = Y.exec(U[4]))) X.attrs[Z[1].replace(/^.*:/, "")] = d(Z[2] !== undefined ? Z[2] : Z[3]);
if (W) W.filhos.push(X); else if (R) return null; else R = X;
if (!U[5]) S.push(X);
}
else if (U[6] !== undefined) { if (W) W.texto += d(U[6]); }
else if (U[7]) return null;
}
return S.length ? null : R;
}
function f(Q, R) { if (!Q) return null; for (var S = 0; S < Q.filhos.length; S++) if (Q.filhos[S].nome === R) return Q.filhos[S]; return null; }
function g(Q, R) { return Q ? Q.filhos.filter(function (S) { return S.nome === R; }) : []; }
var h = /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;
function i(Q) {
if (!Q) return null;
var R = f(Q, "simpleValue");
if (R) return { simples: R.texto.trim() };
var S = f(Q, "restriction");
if (!S) return { erro: "valor sem simpleValue nem restriction" };
var T = { enumeracao: [], padroes: [], limites: {}, base: c(S.attrs.base).replace(/^.*:/, "") };
S.filhos.forEach(function (U) {
var V = U.attrs.value;
if (U.nome === "enumeration") T.enumeracao.push(c(V));
else if (U.nome === "pattern") T.padroes.push(c(V));
else if (/^(minInclusive|maxInclusive|minExclusive|maxExclusive|length|minLength|maxLength)$/.test(U.nome)) {
T.limites[U.nome] = /^(date|dateTime|time)$/.test(T.base) ? c(V) : (h.test(c(V)) ? Number(V) : NaN);
if (T.limites[U.nome] !== T.limites[U.nome]) T.erro = "limite não numérico: " + c(V);
}
else if (U.nome !== "annotation") T.erro = "restrição não suportada: " + U.nome;
});
if (!T.enumeracao.length) delete T.enumeracao;
if (!T.padroes.length) delete T.padroes;
T.padroes && T.padroes.forEach(function (U) {
try { new RegExp("^(?:" + j(U) + ")$", "u"); } catch (V) { T.erro = "padrão não suportado: " + U; }
});
return T;
}
function j(Q) { return Q.replace(/\\i/g, "[A-Za-z_:]").replace(/\\c/g, "[-.0-9A-Za-z_:]").replace(/(^|[^\\[])\^/g, "$1\\^").replace(/\$/g, "\\$"); }
function k(Q) {
if (!Q) return "";
if (Q.simples !== undefined) return '"' + Q.simples + '"';
var R = [];
if (Q.enumeracao) R.push("um de: " + Q.enumeracao.join(", "));
if (Q.padroes) R.push("no padrão " + Q.padroes.join(" ou "));
var S = { minInclusive: "no mínimo ", maxInclusive: "no máximo ", minExclusive: "maior que ", maxExclusive: "menor que ", length: "com o tamanho ", minLength: "com pelo menos ", maxLength: "com no máximo " };
Object.keys(Q.limites || {}).forEach(function (T) { R.push(S[T] + Q.limites[T] + (/Length$/.test(T) ? " caracteres" : "")); });
return R.join(" e ");
}
function l(Q, R) { return Math.abs(Q - R) <= (Math.abs(R) * 1e-6 + 1e-6) * (1 + 1e-9); }
function m(Q, R) {
if (!Q) return true;
if (R === null || R === undefined) return false;
function S(Z) {
if (typeof R === "boolean") return Z === String(R) || Z === (R ? "1" : "0");
if (typeof R === "number") return h.test(Z) && l(R, Number(Z));
return R === Z;
}
if (Q.simples !== undefined) return S(Q.simples);
if (Q.enumeracao && !Q.enumeracao.some(S)) return false;
if (Q.padroes) {
if (typeof R !== "string") return false;
if (!Q.padroes.some(function (Z) { return new RegExp("^(?:" + j(Z) + ")$", "u").test(R); })) return false;
}
var T = Q.limites || {}, U = Object.keys(T);
for (var V = 0; V < U.length; V++) {
var W = T[U[V]], X = String(R).length, Y = R;
if (U[V] === "length") { if (X !== W) return false; continue; }
if (U[V] === "minLength") { if (X < W) return false; continue; }
if (U[V] === "maxLength") { if (X > W) return false; continue; }
if (typeof Y !== typeof W) return false;
if (U[V] === "minInclusive" && !(Y >= W)) return false;
if (U[V] === "maxInclusive" && !(Y <= W)) return false;
if (U[V] === "minExclusive" && !(Y > W)) return false;
if (U[V] === "maxExclusive" && !(Y < W)) return false;
}
return true;
}
function n(Q) { return !!Q && /(min|max)(Inclusive|Exclusive)/.test(Object.keys(Q.limites || {}).join()); }
var o = { entity: 1, partOf: 1, classification: 1, attribute: 1, property: 1, material: 1 };
function p(Q) {
var R = Q.attrs.maxOccurs === "0" ? "prohibited" : (Q.attrs.minOccurs === "0" ? "optional" : "required");
var S = { tipo: Q.nome, cardinalidade: Q.attrs.cardinality || R, instrucoes: Q.attrs.instructions || "" }, T = [];
function U(W) { var X = i(f(Q, W)); if (X && X.erro) T.push(X.erro); return X; }
if (!o[Q.nome]) T.push("faceta desconhecida: " + Q.nome);
else if (Q.nome === "entity") { S.nome = U("name"); S.predefinido = U("predefinedType"); }
else if (Q.nome === "attribute") { S.nome = U("name"); S.valor = U("value"); }
else if (Q.nome === "property") { S.conjunto = U("propertySet"); S.nome = U("baseName"); S.valor = U("value"); S.dado = c(Q.attrs.dataType).toUpperCase(); }
else if (Q.nome === "classification") { S.sistema = U("system"); S.valor = U("value"); }
else if (Q.nome === "material") { S.valor = U("value"); }
else if (Q.nome === "partOf") { S.relacao = c(Q.attrs.relation).toUpperCase(); var V = f(Q, "entity"); S.entidade = V ? p(V) : null; if (S.entidade && S.entidade.erro) T.push(S.entidade.erro); }
if (/^(entity|attribute|property)$/.test(Q.nome) && !S.nome) T.push("faceta " + Q.nome + " sem o nome");
if (Q.nome === "property" && !S.conjunto) T.push("propriedade sem o conjunto (propertySet)");
if (T.length) S.erro = T.join("; ");
return S;
}
function q(Q) {
var R = e(c(Q).replace(/^\uFEFF/, ""));
if (!R || R.nome !== "ids") return { ok: false, erro: "o arquivo não é um IDS (XML com a raiz <ids>)" };
var S = g(f(R, "specifications"), "specification");
if (!S.length) return { ok: false, erro: "o IDS não tem nenhuma especificação" };
var T = f(R, "info");
return {
ok: true,
titulo: T && f(T, "title") ? f(T, "title").texto.trim() : "",
specs: S.map(function (U) {
return v(r(U));
})
};
}
function r(Q) {
var R = f(Q, "applicability"), S = f(Q, "requirements");
var T = R && (R.attrs.minOccurs !== undefined || R.attrs.maxOccurs !== undefined) ? R.attrs : Q.attrs;
var U = T.minOccurs !== undefined ? +T.minOccurs : 1;
var V = T.maxOccurs !== undefined ? T.maxOccurs : "unbounded";
return {
nome: Q.attrs.name || "(sem nome)", descricao: Q.attrs.description || "", instrucoes: Q.attrs.instructions || "",
versoes: c(Q.attrs.ifcVersion).split(/\s+/).filter(Boolean),
uso: String(V) === "0" ? "proibida" : (U > 0 ? "obrigatoria" : "opcional"),
aplicabilidade: R ? R.filhos.map(p) : [],
requisitos: S ? S.filhos.map(p) : []
};
}
function s(Q) { Q = c(Q).toUpperCase(); return /^IFC4X3/.test(Q) ? "IFC4X3" : Q; }
function t(Q) { return !Q ? [] : (Q.simples !== undefined ? [Q.simples] : (Q.enumeracao || [])); }
function u(Q, R) {
if (!R || !Q) return "";
var S = Q === "b" ? /^(true|false|0|1)$/ : (Q === "i" ? /^[-+]?\d+$/ : (Q === "d" ? h : null));
var T = { b: "verdadeiro ou falso (true/false)", i: "número inteiro", d: "número, com ponto decimal" }[Q];
if (S) {
var U = t(R).filter(function (V) { return !S.test(V); })[0];
if (U !== undefined) return "o valor \"" + U + "\" não é " + T;
if (R.padroes) return "padrão de texto num campo que é " + T;
} else if ((Q === "s" || Q === "e") && n(R) && !/^(date|dateTime|time)$/.test(R.base)) return "faixa numérica num campo de texto";
return "";
}
function v(Q) {
var R = b("IdsEsquema", "./idsesquema.js"); if (!R) return Q;
var S = Q.versoes.map(s).filter(function (X) { return R[X]; });
if (!S.length) S = ["IFC2X3", "IFC4", "IFC4X3"];
function T(X, Y) { X.erro = X.erro ? X.erro + "; " + Y : Y; }
function U(X) { return S.some(function (Y) { return R[Y][X] || (Y === "IFC2X3" && x(R)[X]); }); }
function V(X) {
t(X.nome).forEach(function (Y) {
if (!U(Y)) T(X, "a classe \"" + Y + "\" não existe no " + (Q.versoes.join(", ") || "IFC") + (Y !== Y.toUpperCase() ? " (o nome vai em maiúsculas)" : ""));
});
}
var W = Q.aplicabilidade.filter(function (X) { return X.tipo === "entity"; }).map(function (X) { return t(X.nome); })[0] || [];
Q.aplicabilidade.concat(Q.requisitos).forEach(function (X) {
if (X.erro) return;
if (X.tipo === "entity") V(X);
else if (X.tipo === "partOf") { if (X.entidade) { V(X.entidade); if (X.entidade.erro) T(X, X.entidade.erro); } }
else if (X.tipo === "property" && X.dado) {
var Y = R.DADOS[X.dado] || (R.TEXTOS && (" " + R.TEXTOS + " ").indexOf(" " + X.dado.replace(/^IFC/, "") + " ") >= 0 ? "s" : "");
if (!Y) return T(X, "o tipo de dado \"" + X.dado + "\" não existe");
if (X.dado === "IFCCOUNTMEASURE") Y = "d";
var Z = u(Y, X.valor); if (Z) T(X, "propriedade " + k(X.nome) + ": " + Z);
}
else if (X.tipo === "attribute") {
t(X.nome).forEach(function (_) {
var $ = {}, aa = false;
S.forEach(function (da) {
(W.length ? W.map(function (ea) { return R[da][ea] ? ea : x(R)[ea]; }) : Object.keys(R[da])).forEach(function (ea) {
if (ea) w(R[da], ea).forEach(function (fa) { if (fa.n === _) { aa = true; $[fa.l] = 1; } });
});
});
if (!aa) return T(X, "o atributo \"" + _ + "\" não existe " + (W.length ? "em " + W.slice(0, 3).join(", ") : "no IFC") + " (atributo derivado ou inverso não se confere)");
var ba = Object.keys($);
if (X.valor && ba.length === 1) {
var ca = ba[0] === "x" ? "é lista ou objeto e não aceita valor" : u(ba[0], X.valor);
if (ca) T(X, "atributo " + _ + ": " + ca);
}
});
}
});
return Q;
}
function w(Q, R) {
var S = Q[R]; if (!S) return [];
if (S.lidos) return S.lidos;
var T = (S[1] ? S[1].split(" ") : []).map(function (U) {
var V = U.indexOf(":"); if (V < 0) return { n: U, l: "s" };
var W = U.slice(V + 1), X = U.slice(0, V);
if (W.charAt(0) === "=") return { n: X, l: "?", t: W.slice(1) };
return W.length === 1 ? { n: X, l: W } : { n: X, l: "d", u: W + "UNIT" };
});
S.lidos = S[0] ? w(Q, S[0]).concat(T) : T;
return S.lidos;
}
function x(Q) {
var R = Q.IFC2X3; if (Q.mapa2x3) return Q.mapa2x3;
var S = Q.mapa2x3 = {};
Object.keys(R).forEach(function (T) {
if (!/TYPE$/.test(T) || R[T][2]) return;
var U = T.replace(/TYPE$/, ""), V = c(R[T][0]).replace(/TYPE$/, "");
if (!R[U] && R[V] && V !== "IFCELEMENT") S[U] = V;
});
S.IFCVIBRATIONISOLATOR = "IFCEQUIPMENTELEMENT";
return S;
}
function y(Q) {
if (Q.indexOf("\\") < 0) { if (/[\x80-\xff]/.test(Q)) { try { return decodeURIComponent(escape(Q)); } catch (R) {} } return Q; }
return Q.replace(/\\X2\\((?:[0-9A-F]{4})*)\\X0\\/g, function (R, S) { return S.replace(/.{4}/g, function (T) { return String.fromCharCode(parseInt(T, 16)); }); })
.replace(/\\X4\\((?:[0-9A-F]{8})*)\\X0\\/g, function (R, S) { return S.replace(/.{8}/g, function (T) { return String.fromCodePoint(parseInt(T, 16)); }); })
.replace(/\\X\\([0-9A-F]{2})/g, function (R, S) { return String.fromCharCode(parseInt(S, 16)); })
.replace(/\\S\\(.)/g, function (R, S) { return String.fromCharCode(S.charCodeAt(0) + 128); })
.replace(/\\\\/g, "\\");
}
var z = { EXA: 1e18, PETA: 1e15, TERA: 1e12, GIGA: 1e9, MEGA: 1e6, KILO: 1e3, HECTO: 1e2, DECA: 10, DECI: 0.1, CENTI: 0.01, MILLI: 0.001, MICRO: 1e-6, NANO: 1e-9, PICO: 1e-12 };
function A(Q) {
var R = /^IFC(?:POSITIVE|NONNEGATIVE)?(\w+)MEASURE$/.exec(Q || "");
return !R ? "" : (R[1] === "THERMALCONDUCTIVITY" ? "THERMALCONDUCTANCEUNIT" : R[1] + "UNIT");
}
var B = { IFCQUANTITYLENGTH: "IFCLENGTHMEASURE", IFCQUANTITYAREA: "IFCAREAMEASURE", IFCQUANTITYVOLUME: "IFCVOLUMEMEASURE", IFCQUANTITYCOUNT: "IFCCOUNTMEASURE", IFCQUANTITYWEIGHT: "IFCMASSMEASURE", IFCQUANTITYTIME: "IFCTIMEMEASURE" };
function C(Q) {
var R = b("IfcLinear", "./ifclinear.js"), S = b("IdsEsquema", "./idsesquema.js");
if (!R || !S) return { ok: false, erro: "falta js/ifclinear.js ou js/idsesquema.js" };
var T = Q instanceof Uint8Array ? Q : new Uint8Array(Q);
var U = R.indexar(T), V = R.leitor(T, U);
var W = "", X; for (X = 0; X < Math.min(T.length, 4000); X++) W += String.fromCharCode(T[X]);
var Y = /FILE_SCHEMA\s*\(\s*\(\s*'([^']+)'/.exec(W), Z = Y ? Y[1].toUpperCase() : "";
var _ = /^IFC4X3/.test(Z) ? "IFC4X3" : (/^IFC4/.test(Z) ? "IFC4" : (/^IFC2X3/.test(Z) ? "IFC2X3" : ""));
if (!_) return { ok: false, erro: "esquema IFC não reconhecido (" + (Z || "sem FILE_SCHEMA") + ")" };
var $ = S[_];
var aa = {};
U.mapa.forEach(function (Ia, Ja) {
var Ka = "", La, Ma = Math.min(Ia.z, Ia.a + 90);
for (La = Ia.a; La < Ma; La++) Ka += String.fromCharCode(T[La]);
var Na = /=\s*([A-Za-z0-9_]+)\s*\(/.exec(Ka);
if (Na) { var Oa = Na[1].toUpperCase(); (aa[Oa] || (aa[Oa] = [])).push(Ja); }
});
function ba(Ia) { return (aa[Ia] || []).map(function (Ja) { return V(Ja); }).filter(Boolean); }
function ca(Ia) { return w($, Ia); }
function da(Ia, Ja) { while (Ia) { if (Ia === Ja) return true; Ia = $[Ia] && $[Ia][0]; } return false; }
function ea(Ia) { return Ia && typeof Ia === "object" && Ia.r ? Ia.r : 0; }
function fa(Ia) {
if (Ia && typeof Ia === "object" && Ia.t) Ia = Ia.v;
return (Array.isArray(Ia) ? Ia : [Ia]).map(ea).filter(Boolean);
}
function ga(Ia) { if (Ia && typeof Ia === "object" && Ia.t) Ia = Ia.v; return typeof Ia === "string" ? y(Ia) : ""; }
var ha = [], ia = {};
Object.keys(aa).forEach(function (Ia) {
if (!$[Ia] || !da(Ia, "IFCOBJECTDEFINITION")) return;
ba(Ia).forEach(function (Ja) {
var Ka = { id: Ja.id, classe: Ia, a: Ja.a, guid: ga(Ja.a[0]), nome: ga(Ja.a[2]) };
ha.push(Ka); ia[Ja.id] = Ka;
});
});
var ja = {};
function ka(Ia, Ja) {
if (ia[Ja.id]) return ia[Ja.id];
if (ja[Ja.id]) return ja[Ja.id];
var Ka = { id: Ja.id, classe: Ia, a: Ja.a, guid: "", nome: "" };
if (da(Ia, "IFCROOT")) Ka.guid = ga(Ja.a[0]);
Ka.nome = ga(oa(Ka, "Name"));
return (ja[Ja.id] = Ka);
}
var la = _ === "IFC2X3" ? x(S) : {};
function ma(Ia) {
var Ja = _ === "IFC2X3" && Da(Ia), Ka = Ja && Ja.classe.replace(/TYPE$/, "");
return Ka && la[Ka] === Ia.classe ? [Ia.classe, Ka] : [Ia.classe];
}
function na(Ia) {
var Ja = Ia.filter(function (Ma) { return Ma.tipo === "entity"; })[0], Ka = Ia.filter(function (Ma) { return Ma.tipo === "attribute"; })[0];
if (!Ja && !Ka) return ha;
var La = [];
Object.keys(aa).forEach(function (Ma) {
if (!$[Ma]) return;
var Na = Ja ? (m(Ja.nome, Ma) || Object.keys(la).some(function (Oa) { return la[Oa] === Ma && m(Ja.nome, Oa); }))
: ca(Ma).some(function (Oa) { return m(Ka.nome, Oa.n); });
if (Na) ba(Ma).forEach(function (Oa) { La.push(ka(Ma, Oa)); });
});
return La.sort(function (Ma, Na) { return Ma.id - Na.id; });
}
ha.sort(function (Ia, Ja) { return Ia.id - Ja.id; });
function oa(Ia, Ja) {
var Ka = ca(Ia.classe);
for (var La = 0; La < Ka.length; La++) if (Ka[La].n === Ja) return Ia.a[La];
return undefined;
}
var pa = {}, qa = {}, ra = {}, sa = {}, ta = {};
function ua(Ia, Ja, Ka) { (Ia[Ja] || (Ia[Ja] = [])).push(Ka); }
ba("IFCRELDEFINESBYPROPERTIES").forEach(function (Ia) { var Ja = fa(Ia.a[5]); fa(Ia.a[4]).forEach(function (Ka) { Ja.forEach(function (La) { ua(pa, Ka, La); }); }); });
ba("IFCRELDEFINESBYTYPE").forEach(function (Ia) { var Ja = ea(Ia.a[5]); fa(Ia.a[4]).forEach(function (Ka) { qa[Ka] = Ja; }); });
ba("IFCRELASSOCIATESCLASSIFICATION").forEach(function (Ia) { var Ja = ea(Ia.a[5]); fa(Ia.a[4]).forEach(function (Ka) { ua(ra, Ka, Ja); }); });
ba("IFCEXTERNALREFERENCERELATIONSHIP").forEach(function (Ia) { var Ja = ea(Ia.a[2]); fa(Ia.a[3]).forEach(function (Ka) { ua(ra, Ka, Ja); }); });
ba("IFCMATERIALCLASSIFICATIONRELATIONSHIP").forEach(function (Ia) { fa(Ia.a[0]).forEach(function (Ja) { ua(ra, ea(Ia.a[1]), Ja); }); });
ba("IFCRELASSOCIATESMATERIAL").forEach(function (Ia) { var Ja = ea(Ia.a[5]); fa(Ia.a[4]).forEach(function (Ka) { ua(sa, Ka, Ja); }); });
ba("IFCMATERIALPROPERTIES").concat(ba("IFCPROFILEPROPERTIES")).forEach(function (Ia) { if (_ !== "IFC2X3") ua(pa, ea(Ia.a[3]), Ia.id); });
ba("IFCEXTENDEDMATERIALPROPERTIES").forEach(function (Ia) { ua(pa, ea(Ia.a[0]), Ia.id); });
function va(Ia, Ja, Ka) { if (Ia && Ja) ua(ta, Ia, { id: Ja, rel: Ka }); }
["IFCRELAGGREGATES", "IFCRELNESTS"].forEach(function (Ia) { ba(Ia).forEach(function (Ja) { var Ka = ea(Ja.a[4]); fa(Ja.a[5]).forEach(function (La) { va(La, Ka, Ia); }); }); });
ba("IFCRELCONTAINEDINSPATIALSTRUCTURE").forEach(function (Ia) { var Ja = ea(Ia.a[5]); fa(Ia.a[4]).forEach(function (Ka) { va(Ka, Ja, "IFCRELCONTAINEDINSPATIALSTRUCTURE"); }); });
["IFCRELASSIGNSTOGROUP", "IFCRELASSIGNSTOGROUPBYFACTOR"].forEach(function (Ia) { ba(Ia).forEach(function (Ja) { var Ka = ea(Ja.a[6]); fa(Ja.a[4]).forEach(function (La) { va(La, Ka, "IFCRELASSIGNSTOGROUP"); }); }); });
ba("IFCRELVOIDSELEMENT").forEach(function (Ia) { va(ea(Ia.a[5]), ea(Ia.a[4]), "IFCRELVOIDSELEMENT"); });
ba("IFCRELFILLSELEMENT").forEach(function (Ia) { va(ea(Ia.a[5]), ea(Ia.a[4]), "IFCRELFILLSELEMENT"); });
function wa(Ia) {
var Ja = V(Ia); if (!Ja) return null;
if (Ja.tipo === "IFCSIUNIT") {
var Ka = c(Ja.a[1]).replace(/\./g, ""), La = Ja.a[2] ? c(Ja.a[2]).replace(/\./g, "") : "", Ma = La ? z[La] : 1;
if (Ka === "AREAUNIT") Ma = Ma * Ma; else if (Ka === "VOLUMEUNIT") Ma = Ma * Ma * Ma; else if (Ka === "MASSUNIT") Ma = Ma / 1000;
return { tipo: Ka, fator: Ma, soma: /DEGREE_CELSIUS/.test(c(Ja.a[3])) ? 273.15 : 0, prefixo: La, nome: c(Ja.a[3]).replace(/\./g, ""), si: true };
}
if (Ja.tipo === "IFCCONVERSIONBASEDUNIT" || Ja.tipo === "IFCCONVERSIONBASEDUNITWITHOFFSET") {
var Na = V(Ja.a[3]), Oa = Na && wa(ea(Na.a[1])), Pa = Na && Na.a[0];
if (Pa && typeof Pa === "object") Pa = Pa.v;
return Oa ? { tipo: c(Ja.a[1]).replace(/\./g, ""), fator: Pa * Oa.fator, nome: ga(Ja.a[2]), si: false } : null;
}
if (Ja.tipo === "IFCDERIVEDUNIT") {
var Qa = 1, Ra = fa(Ja.a[0]).every(function (Sa) {
var Ta = V(Sa), Ua = Ta && wa(ea(Ta.a[0]));
if (Ua) Qa *= Math.pow(Ua.fator, Ta.a[1]);
return !!Ua;
});
return Ra ? { tipo: c(Ja.a[1]).replace(/\./g, ""), fator: Qa, soma: 0, nome: "", si: false } : null;
}
return null;
}
var xa = {};
ba("IFCPROJECT").forEach(function (Ia) {
var Ja = V(Ia.a[8]);
if (Ja) fa(Ja.a[0]).forEach(function (Ka) { var La = wa(Ka); if (La && La.tipo) xa[La.tipo] = La; });
});
function ya(Ia, Ja, Ka) {
if (typeof Ia !== "number") return Ia;
return za(Ia, A(Ja), Ka);
}
function za(Ia, Ja, Ka) {
if (!Ja || typeof Ia !== "number") return Ia;
var La = Ka ? wa(Ka) : xa[Ja];
if (!La || (La.fator === 1 && !La.soma)) return Ia;
return +(Ia * La.fator + (La.soma || 0)).toPrecision(12);
}
function Aa(Ia, Ja) {
var Ka = "";
if (Ia && typeof Ia === "object" && Ia.t) { Ka = Ia.t; Ia = Ia.v; }
if (/BOOLEAN|LOGICAL|^$/.test(Ka) && /^\.[TFU]\.$/.test(Ia)) return { v: Ia === ".U." ? null : Ia === ".T.", tipo: Ka };
if (typeof Ia === "string") Ia = y(Ia);
return { v: ya(Ia, Ka, Ja), tipo: Ka };
}
function Ba(Ia) {
var Ja = V(Ia); if (!Ja) return null;
var Ka = ga(Ja.a[0]), La = [], Ma = null, Na = null;
if (Ja.tipo === "IFCPROPERTYSINGLEVALUE") Ma = [[Ja.a[2], ea(Ja.a[3])]];
else if (Ja.tipo === "IFCPROPERTYENUMERATEDVALUE") Ma = (Ja.a[2] || []).map(function (Oa) { return [Oa, 0]; });
else if (Ja.tipo === "IFCPROPERTYLISTVALUE") Ma = (Ja.a[2] || []).map(function (Oa) { return [Oa, ea(Ja.a[3])]; });
else if (Ja.tipo === "IFCPROPERTYBOUNDEDVALUE") {
Ma = [Ja.a[2], Ja.a[3], Ja.a[5]].map(function (Oa) { return [Oa, ea(Ja.a[4])]; });
Na = Ma.map(function (Oa) { return Oa[0] === null || Oa[0] === undefined ? null : Aa(Oa[0], Oa[1]).v; });
}
else if (Ja.tipo === "IFCPROPERTYTABLEVALUE") Ma = (Ja.a[2] || []).map(function (Oa) { return [Oa, ea(Ja.a[5])]; }).concat((Ja.a[3] || []).map(function (Oa) { return [Oa, ea(Ja.a[6])]; }));
else if (B[Ja.tipo]) Ma = [[{ t: B[Ja.tipo], v: Ja.a[3] }, ea(Ja.a[2])]];
else return null;
Ma.forEach(function (Oa) { if (Oa[0] === null || Oa[0] === undefined) return; var Pa = Aa(Oa[0], Oa[1]); if (Pa.v !== null && Pa.v !== "") La.push(Pa); });
return { nome: Ka, valores: La, faixa: Na, quantidade: !!B[Ja.tipo] };
}
function Ca(Ia) {
var Ja = V(Ia); if (!Ja) return null;
var Ka = {}, La = Ja.tipo, Ma;
if (La === "IFCPROPERTYSET") Ma = Ja.a[4];
else if (La === "IFCELEMENTQUANTITY") Ma = Ja.a[5];
else if (La === "IFCMATERIALPROPERTIES" || La === "IFCPROFILEPROPERTIES") Ma = Ja.a[2];
else if (La === "IFCEXTENDEDMATERIALPROPERTIES") Ma = Ja.a[1];
else if (da(La, "IFCPROPERTYSETDEFINITION")) {
ca(La).forEach(function (Na, Oa) {
var Pa = Ja.a[Oa]; if (Oa < 4 || Pa === null || Pa === undefined || typeof Pa === "object" && !Pa.t) return;
var Qa = Na.l === "?" && !/BOOLEAN|LOGICAL/.test(Na.t) && /^\..+\.$/.test(Pa) ? { v: Pa.slice(1, -1), tipo: Na.t } : Aa({ t: Na.t || "", v: Pa });
if (Qa.v !== null && Qa.v !== "") Ka[Na.n] = { nome: Na.n, valores: [Qa], faixa: null, quantidade: false };
});
} else return null;
fa(Ma).forEach(function (Na) { var Oa = Ba(Na); if (Oa) Ka[Oa.nome] = Oa; });
return { nome: ga(La === "IFCMATERIALPROPERTIES" || La === "IFCPROFILEPROPERTIES" ? Ja.a[0] : (La === "IFCEXTENDEDMATERIALPROPERTIES" ? Ja.a[3] : Ja.a[2])), props: Ka };
}
function Da(Ia) { return qa[Ia.id] ? ia[qa[Ia.id]] : null; }
function Ea(Ia) {
if (Ia.psets) return Ia.psets;
var Ja = {};
function Ka(Ma) {
var Na = Ca(Ma); if (!Na) return;
var Oa = Ja[Na.nome] || (Ja[Na.nome] = {});
Object.keys(Na.props).forEach(function (Pa) { Oa[Pa] = Na.props[Pa]; });
}
var La = Da(Ia);
if (La) fa(oa(La, "HasPropertySets")).forEach(Ka);
if (da(Ia.classe, "IFCTYPEOBJECT")) fa(oa(Ia, "HasPropertySets")).forEach(Ka);
(pa[Ia.id] || []).forEach(Ka);
Ia.psets = Ja;
return Ja;
}
function Fa(Ia) {
function Ja(Ma) {
if (!Ma) return [];
var Na = oa(Ma, "PredefinedType"), Oa = Na ? c(Na).replace(/^\.|\.$/g, "") : "";
if (Oa !== "USERDEFINED") return Oa ? [Oa] : [];
var Pa = ["ElementType", "ProcessType", "ResourceType", "ObjectType"].map(function (Qa) { return ga(oa(Ma, Qa)); }).filter(Boolean)[0];
return Pa ? [Pa, Oa] : [Oa];
}
var Ka = Ja(Da(Ia));
if (Ka.length && Ka[0] !== "NOTDEFINED") return Ka;
var La = Ja(Ia);
return La.length ? La : Ka;
}
function Ga(Ia) {
var Ja = Da(Ia), Ka = (ra[Ia.id] || []).map(La);
if (!Ja) return Ka;
return Ka.concat((ra[Ja.id] || []).map(La).filter(function (Ma) { return !Ka.some(function (Na) { return Na.sistema === Ma.sistema; }); }));
function La(Ma) {
var Na = V(Ma), Oa = [], Pa = "", Qa = 0;
while (Na && Na.tipo === "IFCCLASSIFICATIONREFERENCE" && Qa++ < 20) {
var Ra = ga(Na.a[1]); if (Ra) Oa.push(Ra);
Na = V(Na.a[3]);
}
if (Na && Na.tipo === "IFCCLASSIFICATION") Pa = ga(Na.a[3]);
return { sistema: Pa, codigos: Oa };
}
}
function Ha(Ia) {
var Ja = Da(Ia), Ka = sa[Ia.id] || (Ja && sa[Ja.id]);
if (!Ka) return null;
var La = [], Ma = {};
function Na(Oa) { var Pa = ga(Oa); if (Pa) La.push(Pa); }
Ka.forEach(function Oa(Pa) {
var Qa = V(Pa); if (!Qa || Ma[Pa]) return; Ma[Pa] = true;
if (Qa.tipo === "IFCMATERIAL") { Na(Qa.a[0]); Na(Qa.a[2]); }
else if (Qa.tipo === "IFCMATERIALLIST") fa(Qa.a[0]).forEach(Oa);
else if (Qa.tipo === "IFCMATERIALLAYERSETUSAGE" || Qa.tipo === "IFCMATERIALPROFILESETUSAGE" || Qa.tipo === "IFCMATERIALPROFILESETUSAGETAPERING") Oa(ea(Qa.a[0]));
else if (Qa.tipo === "IFCMATERIALLAYERSET") { Na(Qa.a[1]); fa(Qa.a[0]).forEach(Oa); }
else if (Qa.tipo === "IFCMATERIALPROFILESET") { Na(Qa.a[0]); fa(Qa.a[2]).forEach(Oa); }
else if (Qa.tipo === "IFCMATERIALCONSTITUENTSET") { Na(Qa.a[0]); fa(Qa.a[2]).forEach(Oa); }
else if (Qa.tipo === "IFCMATERIALLAYER") { Na(Qa.a[3]); Na(Qa.a[5]); Oa(ea(Qa.a[0])); }
else if (Qa.tipo === "IFCMATERIALPROFILE") { Na(Qa.a[0]); Na(Qa.a[5]); Oa(ea(Qa.a[2])); }
else if (Qa.tipo === "IFCMATERIALCONSTITUENT") { Na(Qa.a[0]); Na(Qa.a[4]); Oa(ea(Qa.a[2])); }
});
return La;
}
return {
ok: true, esquema: _, esquemaArquivo: Z, objetos: ha, porId: ia, ent: V, todos: ba, porTipo: aa,
atributo: oa, atributos: ca, ehUm: da, str: ga, ref: ea, refs: fa, valorIfc: Aa, noSI: za, unidades: xa, nomesClasse: ma, candidatos: na,
propriedades: Ea, predefinido: Fa, classificacoes: Ga, materiais: Ha, pais: ta, tipoObjeto: Da
};
}
function D(Q, R) { return R.filter(function (S) { return m(Q, S); }); }
function E(Q, R, S) {
if (n(Q)) {
if (S && ((/max/.test(Object.keys(Q.limites).join()) && S[0] === null) || (/min/.test(Object.keys(Q.limites).join()) && S[1] === null))) return false;
return R.every(function (T) { return m(Q, T.v); });
}
return R.some(function (T) { return m(Q, T.v); });
}
function F(Q, R, S) {
var T = S.cardinalidade === "optional";
if (S.tipo === "entity") {
if (!Q.nomesClasse(R).some(function (ma) { return m(S.nome, ma); })) return { ok: false, motivo: "a classe é " + R.classe + ", não " + k(S.nome) };
if (S.predefinido && !Q.predefinido(R).some(function (ma) { return m(S.predefinido, ma); })) return { ok: false, motivo: "o PredefinedType é \"" + (Q.predefinido(R)[0] || "vazio") + "\", pede-se " + k(S.predefinido) };
return { ok: true };
}
if (S.tipo === "attribute") {
var U = [], V = 0;
Q.atributos(R.classe).forEach(function (ma, na) {
if (!m(S.nome, ma.n)) return;
var oa = R.a[na];
if (oa === null || oa === undefined) return;
if (oa === "" || (Array.isArray(oa) && !oa.length) || (ma.l === "l" && oa === ".U.")) { V++; return; }
if (typeof oa === "object" && !oa.t) { U.push({ nome: ma.n, v: null, ref: true }); return; }
if (ma.l === "e") oa = c(oa).replace(/^\.|\.$/g, "");
else if (ma.l === "s") oa = Q.str(oa);
else { oa = Q.valorIfc(oa).v; if (ma.u) oa = Q.noSI(oa, ma.u); }
if (oa === null || oa === "") { V++; return; }
U.push({ nome: ma.n, v: oa });
});
var W = "o atributo " + (S.nome && S.nome.simples !== undefined ? S.nome.simples : k(S.nome));
if (!U.length) return { ok: T && !V, ausente: true, existe: V > 0, motivo: W + (V ? " está vazio" : " não está preenchido") };
if (S.valor) {
var X = U.filter(function (ma) { return ma.ref || !m(S.valor, ma.v); });
if (X.length) return { ok: false, motivo: W + " é \"" + c(X[0].v) + "\", pede-se " + k(S.valor) };
}
return { ok: true, valor: c(U[0].v) };
}
if (S.tipo === "property") {
var Y = Q.propriedades(R), Z = D(S.conjunto, Object.keys(Y)), _ = false;
var $ = "a propriedade " + (S.nome && S.nome.simples !== undefined ? S.nome.simples : k(S.nome)) + " do conjunto " + (S.conjunto && S.conjunto.simples !== undefined ? S.conjunto.simples : k(S.conjunto));
if (!Z.length) return { ok: T, ausente: true, motivo: "falta o conjunto " + (S.conjunto && S.conjunto.simples !== undefined ? S.conjunto.simples : k(S.conjunto)) };
Z.forEach(function (ma) { if (D(S.nome, Object.keys(Y[ma])).length) _ = true; });
for (var aa = 0; aa < Z.length; aa++) {
var ba = Y[Z[aa]], ca = D(S.nome, Object.keys(ba)).map(function (ma) { return ba[ma]; }).filter(function (ma) { return ma.valores.length; });
if (!ca.length) { if (T) continue; return { ok: false, ausente: true, existe: _, motivo: "falta " + $ }; }
for (var da = 0; da < ca.length; da++) {
var ea = ca[da], fa = S.dado ? ea.valores.filter(function (ma) { return !ma.tipo || ma.tipo === S.dado; }) : ea.valores;
if (!fa.length) return { ok: false, existe: _, motivo: $ + " está como " + ea.valores[0].tipo + ", pede-se " + S.dado };
if (S.valor && !E(S.valor, fa, ea.faixa)) return { ok: false, existe: _, motivo: $ + " vale \"" + fa.map(function (ma) { return ma.v; }).join(", ") + "\", pede-se " + k(S.valor) };
}
}
return { ok: true, valor: "" };
}
if (S.tipo === "classification") {
var ga = Q.classificacoes(R);
if (!ga.length) return { ok: T, ausente: true, motivo: "sem classificação" + (S.sistema ? " do sistema " + k(S.sistema) : "") };
var ha = S.sistema ? ga.filter(function (ma) { return m(S.sistema, ma.sistema); }) : ga;
if (!ha.length) return { ok: T && ga.every(function (ma) { return ma.sistema; }), motivo: "classificado em \"" + ga.map(function (ma) { return ma.sistema; }).join(", ") + "\", pede-se o sistema " + k(S.sistema) };
if (S.valor && !ha.some(function (ma) { return ma.codigos.some(function (na) { return m(S.valor, na); }); })) return { ok: false, motivo: "o código de classificação não é " + k(S.valor) };
return { ok: true };
}
if (S.tipo === "material") {
var ia = Q.materiais(R);
if (ia === null) return { ok: T, ausente: true, motivo: "sem material" };
if (S.valor && !ia.some(function (ma) { return m(S.valor, ma); })) return { ok: false, motivo: "o material é \"" + (ia.join(", ") || "sem nome") + "\", pede-se " + k(S.valor) };
return { ok: true };
}
if (S.tipo === "partOf") {
var ja = S.relacao ? S.relacao.split(/\s+/) : null;
function ancestrais(ma, na, oa) {
(Q.pais[ma] || []).forEach(function (pa) {
if (ja && ja.indexOf(pa.rel) < 0) {
if (!(ja.indexOf("IFCRELCONTAINEDINSPATIALSTRUCTURE") >= 0 && pa.rel === "IFCRELAGGREGATES")) return;
(Q.pais[pa.id] || []).forEach(function (qa) { if (qa.rel === "IFCRELCONTAINEDINSPATIALSTRUCTURE" && Q.porId[qa.id]) oa.push(Q.porId[qa.id]); });
return;
}
if (na[pa.id]) return; na[pa.id] = true;
if (Q.porId[pa.id]) oa.push(Q.porId[pa.id]);
if (!ja || /AGGREGATES|NESTS|GROUP|VOIDS|FILLS/.test(pa.rel)) ancestrais(pa.id, na, oa);
});
return oa;
}
var ka = ancestrais(R.id, {}, []);
var la = S.entidade ? "um " + k(S.entidade.nome) : "um conjunto";
if (!ka.length) return { ok: T, ausente: true, motivo: "não faz parte de " + la };
if (S.entidade && !ka.some(function (ma) { return F(Q, ma, S.entidade).ok; })) return { ok: false, motivo: "não faz parte de " + la };
return { ok: true };
}
return { ok: false, motivo: "faceta não suportada: " + S.tipo };
}
function G(Q, R, S) {
if (S.cardinalidade === "prohibited") {
var T = F(Q, R, { tipo: S.tipo, nome: S.nome, valor: S.valor, conjunto: S.conjunto, dado: S.dado, sistema: S.sistema, relacao: S.relacao, entidade: S.entidade, predefinido: S.predefinido, cardinalidade: "required" });
return T.ok || (!S.valor && T.existe) ? { ok: false, motivo: "tem " + H(S) + ", que é proibido" } : { ok: true };
}
return F(Q, R, S);
}
function H(Q) {
var R = function (S) { return S ? (S.simples !== undefined ? S.simples : k(S)) : ""; };
if (Q.tipo === "entity") return "classe " + R(Q.nome) + (Q.predefinido ? " (" + R(Q.predefinido) + ")" : "");
if (Q.tipo === "attribute") return "atributo " + R(Q.nome) + (Q.valor ? " = " + R(Q.valor) : "");
if (Q.tipo === "property") return "propriedade " + R(Q.conjunto) + "." + R(Q.nome) + (Q.valor ? " = " + R(Q.valor) : "");
if (Q.tipo === "classification") return "classificação" + (Q.sistema ? " " + R(Q.sistema) : "") + (Q.valor ? " = " + R(Q.valor) : "");
if (Q.tipo === "material") return "material" + (Q.valor ? " " + R(Q.valor) : "");
if (Q.tipo === "partOf") return "parte de " + (Q.entidade ? R(Q.entidade.nome) : "um conjunto");
return Q.tipo;
}
function I(Q, R) { return { id: Q.id, guid: Q.guid, classe: Q.classe, nome: Q.nome, motivos: R }; }
function J(Q, R) {
var S = R.specs.map(function (T) {
var U = { nome: T.nome, descricao: T.descricao, instrucoes: T.instrucoes, aplicaveis: 0, falhas: [], status: "ok", motivo: "" };
var V = T.versoes.length && T.versoes.map(s).indexOf(Q.esquema) < 0 ? "escrita para " + T.versoes.join(", ") + ", conferida neste arquivo " + Q.esquemaArquivo : "";
var W = T.aplicabilidade.concat(T.requisitos).map(function (Y) { return Y.erro; }).filter(Boolean);
if (!T.aplicabilidade.length) W.push("sem aplicabilidade");
if (W.length) { U.status = "nao-conferida"; U.motivo = W.join("; "); return U; }
var X = Q.candidatos(T.aplicabilidade).filter(function (Y) { return T.aplicabilidade.every(function (Z) { return F(Q, Y, Z).ok; }); });
U.aplicaveis = X.length;
X.forEach(function (Y) {
var Z = T.uso === "proibida" ? ["esta peça não pode existir no modelo"] : T.requisitos.map(function (_) { return G(Q, Y, _); }).filter(function (_) { return !_.ok; }).map(function (_) { return _.motivo; });
if (Z.length) U.falhas.push(I(Y, Z));
});
if (T.uso === "obrigatoria" && !X.length) { U.status = "falhou"; U.motivo = "o modelo não tem nenhuma peça desta especificação, e ela é obrigatória"; }
else if (!X.length && T.uso !== "proibida") { U.vazia = true; U.motivo = "nenhuma peça deste modelo entra nesta especificação"; }
if (U.falhas.length) U.status = "falhou";
if (V) U.motivo = U.motivo ? V + "; " + U.motivo : V;
return U;
});
return { titulo: R.titulo, specs: S, resumo: K(S) };
}
function K(Q) {
var R = { total: Q.length, ok: 0, vazias: 0, falhou: 0, naoConferida: 0, atencao: 0, pecas: 0 }, S = {};
Q.forEach(function (T) {
if (T.vazia) R.vazias++; else if (T.status === "ok") R.ok++; else if (T.status === "falhou") R.falhou++; else if (T.status === "atencao") R.atencao++; else R.naoConferida++;
T.falhas.forEach(function (U) { S[U.guid || U.id] = true; });
});
R.pecas = Object.keys(S).length;
return R;
}
var L = "Anexo Nacional BIM — requisitos de modelo (consulta pública, nov/2026, sem valor normativo)";
var M = ["RQ-6.02 (validade contra o esquema: use o validador da buildingSMART)", "RQ-6.03 (um arquivo por disciplina)",
"RQ-6.05, 6.07, 6.08 (entrega, identificação igual entre arquivos, nome do arquivo)", "RQ-6.10 e 6.11 na parte de nomes e do catálogo do programa",
"RQ-6.13, 6.14, 6.16 (tabela de classificação, GlobalId entre revisões, matriz de propriedades)", "RQ-6.18 e 6.20 (origem comum e conteúdo duplicado: coordenação geométrica)"];
function N(Q, R) {
R = R || {};
var S = [];
function T(na, oa) { var pa = { nome: na + " · " + oa, descricao: "", instrucoes: "", aplicaveis: 0, falhas: [], status: "ok", motivo: "" }; S.push(pa); return pa; }
function U(na, oa, pa) {
na.aplicaveis += oa.length;
oa.forEach(function (qa) { var ra = pa(qa).filter(Boolean); if (ra.length) na.falhas.push(I(qa, ra)); });
if (na.falhas.length) na.status = "falhou";
}
function V(na, oa) { na.status = "falhou"; na.motivo = na.motivo ? na.motivo + "; " + oa : oa; }
function W(na) { return Q.objetos.filter(function (oa) { return Q.ehUm(oa.classe, na); }); }
function X(na, oa) { var pa = Q.atributo(na, oa); return !(pa === null || pa === undefined || pa === ""); }
var Y = W("IFCELEMENT").filter(function (na) { return !Q.ehUm(na.classe, "IFCFEATUREELEMENT") && na.classe !== "IFCVIRTUALELEMENT"; });
var Z = W("IFCPROJECT"), _ = W("IFCSITE"), $ = W("IFCBUILDING"), aa = W("IFCBUILDINGSTOREY"), ba = W("IFCSPACE");
var ca = !$.length && Q.objetos.some(function (na) { return Q.ehUm(na.classe, "IFCFACILITY"); });
var da;
da = T("RQ-6.01", "IFC no esquema IFC4 ou IFC4X3_ADD2");
da.aplicaveis = 1;
if (!/^(IFC4|IFC4X3|IFC4X3_ADD2)$/.test(Q.esquemaArquivo)) V(da, "o arquivo é " + Q.esquemaArquivo);
da = T("RQ-6.06", "Identificação no projeto, no terreno e na edificação");
U(da, Z, function (na) { return [!X(na, "Name") && "IfcProject sem nome", !X(na, "LongName") && "IfcProject sem nome longo (LongName)", !X(na, "Phase") && "IfcProject sem fase (Phase)"]; });
U(da, _, function (na) { return [!Q.ref(Q.atributo(na, "SiteAddress")) && "IfcSite sem endereço (SiteAddress)"]; });
U(da, $, function (na) { return [!X(na, "Name") && "IfcBuilding sem nome"]; });
if (!_.length) V(da, "o modelo não tem IfcSite");
da.descricao = "O uso da edificação, os atores e os documentos contratuais não são conferidos.";
da = T("RQ-6.09", "Estrutura espacial e peça contida em um pavimento");
if (ca) { da.status = "nao-conferida"; da.motivo = "o requisito descreve edificação (Project, Site, Building, Storey); este modelo é de infraestrutura"; }
else {
da.aplicaveis = 0;
if (!_.length) V(da, "falta IfcSite");
if (!$.length) V(da, "falta IfcBuilding");
if (!aa.length) V(da, "falta IfcBuildingStorey");
var ea = function (na, oa) {
if (oa[na]) return false; oa[na] = true;
return (Q.pais[na] || []).some(function (pa) {
var qa = Q.porId[pa.id];
if (qa && qa.classe === "IFCBUILDINGSTOREY" && pa.rel !== "IFCRELASSIGNSTOGROUP") return true;
return pa.rel !== "IFCRELASSIGNSTOGROUP" && ea(pa.id, oa);
});
};
U(da, Y, function (na) { return [!ea(na.id, {}) && "não está contida em um pavimento"]; });
}
da = T("RQ-6.10", "Pavimentos com nome e cota (Elevation)");
if (ca) { da.status = "nao-conferida"; da.motivo = "modelo de infraestrutura"; }
else U(da, aa, function (na) { return [!X(na, "Name") && "pavimento sem nome", !X(na, "Elevation") && "pavimento sem cota (Elevation)"]; });
da = T("RQ-6.11", "Ambientes (IfcSpace) com identificador e denominação");
U(da, ba, function (na) { return [!X(na, "Name") && "ambiente sem identificador (Name)", !X(na, "LongName") && "ambiente sem denominação (LongName)"]; });
if (!ba.length) { da.status = "atencao"; da.motivo = "o modelo não tem ambientes (IfcSpace)"; }
da = T("RQ-6.12", "Classificação em elementos, ambientes e edificações");
U(da, Y.concat(ba, $), function (na) { return [!Q.classificacoes(na).length && "sem classificação"]; });
if (R.eap) {
da = T("RQ-6.15", "Propriedade CodigoEAP em cada elemento físico");
U(da, Y, function (na) {
var oa = Q.propriedades(na);
return [!Object.keys(oa).some(function (pa) { return oa[pa].CodigoEAP && oa[pa].CodigoEAP.valores.length; }) && "sem a propriedade CodigoEAP"];
});
}
da = T("RQ-6.17", "Unidades do SI declaradas (metro ou milímetro, m², m³)");
da.aplicaveis = 1;
var fa = Q.unidades, ga = fa.LENGTHUNIT, ha = fa.AREAUNIT, ia = fa.VOLUMEUNIT;
if (!ga || !ga.si || (ga.prefixo && ga.prefixo !== "MILLI")) V(da, "comprimento deve ser metro ou milímetro");
if (!ha || !ha.si || ha.prefixo) V(da, "área deve ser declarada em m²");
if (!ia || !ia.si || ia.prefixo) V(da, "volume deve ser declarado em m³");
da = T("RQ-6.19", "Coordenadas: latitude, longitude, cota e projeção em SIRGAS 2000");
U(da, _, function (na) { return [!X(na, "RefLatitude") && "IfcSite sem latitude", !X(na, "RefLongitude") && "IfcSite sem longitude", !X(na, "RefElevation") && "IfcSite sem cota de referência"]; });
if (!_.length) V(da, "o modelo não tem IfcSite");
if (Q.esquema !== "IFC2X3") {
var ja = Q.todos("IFCPROJECTEDCRS")[0], ka = Q.todos("IFCMAPCONVERSION")[0];
if (!ja || !ka) V(da, "falta IfcMapConversion com IfcProjectedCRS");
else {
var la = +((/(\d{4,5})\s*$/.exec(Q.str(ja.a[0])) || [])[1] || 0);
if (!(la >= 31965 && la <= 31985) && la !== 6210 && la !== 6211) V(da, "a projeção \"" + Q.str(ja.a[0]) + "\" não é uma zona UTM do SIRGAS 2000");
}
}
da = T("RQ-6.21", "Elemento genérico só quando justificado");
var ma = Q.objetos.filter(function (na) { return na.classe === "IFCBUILDINGELEMENTPROXY" || na.classe === "IFCBUILTELEMENT"; });
U(da, ma, function () { return ["elemento genérico: justificar e listar no Plano de Execução BIM"]; });
if (da.falhas.length) da.status = "atencao";
return { titulo: L, specs: S, resumo: K(S), naoConferidos: M };
}
function O(Q) {
function R(U) { U = c(U); if (/^[=+\-@\t]/.test(U)) U = "'" + U; return '"' + U.replace(/"/g, '""') + '"'; }
var S = [["Especificação", "Situação", "Classe", "Peça", "GlobalId", "O que falta"].map(R).join(";")];
var T = { ok: "atendida", falhou: "não atendida", atencao: "atenção", "nao-conferida": "não conferida" };
Q.specs.forEach(function (U) {
if (!U.falhas.length) { S.push([U.nome, U.vazia ? "nada a conferir" : T[U.status], "", "", "", U.motivo].map(R).join(";")); return; }
U.falhas.forEach(function (V) { S.push([U.nome, T[U.status], V.classe, V.nome, V.guid, V.motivos.join(" | ")].map(R).join(";")); });
});
return "\uFEFF" + S.join("\r\n") + "\r\n";
}
var P = { lerIds: q, lerXml: e, modelo: C, conferir: J, anexo: N, csv: O, bate: m, lerValor: i, ANEXO_TITULO: L };
a.Ids = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
