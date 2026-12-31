/*RA:8c27590e6e27f3bbbdc77c3a00fe87f8:8fee71b10e16c5b733b2188912b6aab2*/
(function (a) {
"use strict";
var b = {
IFCWALL: { cat: "Paredes / Alvenaria", un: "m²", medida: "area", tambem: ["volume"] },
IFCCURTAINWALL: { cat: "Fachada cortina", un: "m²", medida: "area" },
IFCSLAB: { cat: "Lajes / Pisos", un: "m²", medida: "area", tambem: ["volume"] },
IFCROOF: { cat: "Cobertura", un: "m²", medida: "area" },
IFCCOVERING: { cat: "Revestimentos / Forros", un: "m²", medida: "area" },
IFCPLATE: { cat: "Chapas / Placas", un: "m²", medida: "area" },
IFCBEAM: { cat: "Vigas", un: "m", medida: "comprimento", tambem: ["volume"] },
IFCCOLUMN: { cat: "Pilares", un: "m", medida: "comprimento", tambem: ["volume"] },
IFCMEMBER: { cat: "Perfis metálicos", un: "m", medida: "comprimento" },
IFCRAILING: { cat: "Guarda-corpos / Corrimãos", un: "m", medida: "comprimento" },
IFCPILE: { cat: "Estacas", un: "m", medida: "comprimento" },
IFCREINFORCINGBAR: { cat: "Armadura (barras)", un: "m", medida: "comprimento" },
IFCPIPESEGMENT: { cat: "Tubulação", un: "m", medida: "comprimento" },
IFCDUCTSEGMENT: { cat: "Dutos", un: "m", medida: "comprimento" },
IFCCABLECARRIERSEGMENT: { cat: "Eletrocalhas / Leitos", un: "m", medida: "comprimento" },
IFCCABLESEGMENT: { cat: "Cabos", un: "m", medida: "comprimento" },
IFCFLOWSEGMENT: { cat: "Instalações (trechos)", un: "m", medida: "comprimento" },
IFCFOOTING: { cat: "Fundações", un: "m³", medida: "volume" },
IFCDOOR: { cat: "Portas", un: "un", medida: "contagem" },
IFCWINDOW: { cat: "Janelas", un: "un", medida: "contagem" },
IFCSTAIR: { cat: "Escadas", un: "un", medida: "contagem" },
IFCRAMP: { cat: "Rampas", un: "un", medida: "contagem" },
IFCSANITARYTERMINAL: { cat: "Louças / Metais sanitários", un: "un", medida: "contagem" },
IFCLIGHTFIXTURE: { cat: "Luminárias", un: "un", medida: "contagem" },
IFCFURNISHING: { cat: "Mobiliário", un: "un", medida: "contagem" },
IFCFURNITURE: { cat: "Mobiliário", un: "un", medida: "contagem" },
IFCBUILDINGELEMENTPROXY: { cat: "Elementos genéricos", un: "un", medida: "contagem" }
};
var c = Object.keys(b).sort(function (r, s) { return s.length - r.length; });
function d(r) {
if (!r) return "";
if (r.chave) return String(r.chave);
if (a.BimId && a.BimId.doElemento) { try { return String(a.BimId.doElemento(r)); } catch (s) {} }
return "";
}
function e(r) {
var s = String(r || "").toUpperCase().replace(/[^A-Z]/g, "");
for (var t = 0; t < c.length; t++) { if (s.indexOf(c[t]) === 0) return b[c[t]]; }
return null;
}
var f = { IFCSPACE: 1, IFCSITE: 1, IFCBUILDING: 1, IFCBUILDINGSTOREY: 1, IFCPROJECT: 1, IFCGRID: 1, IFCANNOTATION: 1, IFCSPATIALZONE: 1, IFCZONE: 1 };
function g(r) {
var s = String(r || "").toUpperCase().replace(/[^A-Z]/g, "");
if (s.indexOf("IFCOPENING") === 0 || s.indexOf("IFCVIRTUAL") === 0) return true;
return f[s] === 1;
}
function h(r) {
if (!r || !r.min || !r.max) return null;
return [Math.abs(r.max[0] - r.min[0]), Math.abs(r.max[1] - r.min[1]), Math.abs(r.max[2] - r.min[2])];
}
function i(r, s) {
var t = h(s); if (!t) return 0;
t.sort(function (u, v) { return v - u; });
if (r === "comprimento") return t[0];
if (r === "area") return t[0] * t[1];
if (r === "volume") return t[0] * t[1] * t[2];
return 0;
}
function j(r, s) {
if (s === "contagem") return { valor: 1, fonte: "contagem" };
var t = r && r.qto && r.qto[s];
if (t > 0) return { valor: t, fonte: "ifc" };
var u = i(s, r && r.aabb);
if (u > 0) return { valor: u, fonte: "estimado" };
return { valor: 0, fonte: "sem-medida" };
}
function k(r) {
var s = (r && r.nome) ? String(r.nome).trim() : "";
if (s) return s;
var t = String(r && r.tipo || "").replace(/^IFC/i, "").trim();
return t || "Outros elementos";
}
var l = { comprimento: "m", area: "m²", volume: "m³", contagem: "un" };
function m(r) { return Math.round(r * 100) / 100; }
function n(r, s) {
if (s === "contagem") return "contagem";
var t = Object.keys(r).filter(function (u) { return u === "ifc" || u === "estimado"; });
return t.length === 0 ? "sem-medida" : (t.length > 1 ? "misto" : t[0]);
}
function o(r, s) {
s = s || {};
var t = (r || []).filter(function (C) { return C && (C.tipo || C.nome); });
var u = 0;
var v = t.filter(function (C) { if (g(C.tipo)) { u++; return false; } return true; });
var w = {};
var x = 0, y = 0, z = 0;
v.forEach(function (C) {
var D = e(C.tipo) || { cat: k(C), un: "un", medida: "contagem" };
var E = w[D.cat];
if (!E) { E = w[D.cat] = { categoria: D.cat, unidade: D.un, medida: D.medida, quantidade: 0, nElementos: 0, fontes: {}, tipos: {}, alt: {}, chaves: null }; }
if (s.comChaves) {
var F = d(C);
if (F) { if (!E.chaves) E.chaves = []; E.chaves.push(F); }
}
var G = j(C, D.medida);
E.quantidade += G.valor;
E.nElementos += 1;
E.fontes[G.fonte] = (E.fontes[G.fonte] || 0) + 1;
if (C.tipo) E.tipos[String(C.tipo).toUpperCase()] = 1;
if (G.fonte === "ifc") y++; else if (G.fonte === "estimado") x++; else if (G.fonte === "sem-medida") z++;
(D.tambem || []).forEach(function (H) {
var I = j(C, H), J = E.alt[H] || (E.alt[H] = { soma: 0, fontes: {} });
J.soma += I.valor; J.fontes[I.fonte] = (J.fontes[I.fonte] || 0) + 1;
});
});
var A = Object.keys(w).map(function (C) {
var D = w[C];
var E = Object.keys(D.alt).map(function (F) {
return { medida: F, unidade: l[F] || "", quantidade: m(D.alt[F].soma), fonte: n(D.alt[F].fontes, F) };
}).filter(function (F) { return F.quantidade > 0; });
return {
categoria: D.categoria, unidade: D.unidade, medida: D.medida,
quantidade: D.medida === "contagem" ? D.nElementos : m(D.quantidade),
nElementos: D.nElementos, fonte: n(D.fontes, D.medida), tiposIFC: Object.keys(D.tipos),
alternativas: E,
chaves: D.chaves || undefined
};
}).filter(function (C) { return C.quantidade >= (s.min || 0); });
A.sort(function (C, D) { return D.nElementos - C.nElementos; });
var B = [];
if (x > 0) B.push("Algumas quantidades foram ESTIMADAS pela caixa envolvente do elemento (o modelo não trazia quantitativos) — revise antes de fechar o preço.");
if (z > 0) B.push(z + " elemento(s) sem geometria/quantitativo entraram apenas como contagem.");
if (u > 0) B.push(u + " elemento(s) não-orçável(is) (vazios, ambientes, terreno, eixos) foram ignorados.");
if (!A.length) B.push("Nenhum elemento reconhecido para levantamento.");
return {
linhas: A,
resumo: { nElementos: v.length, nExcluidos: u, nCategorias: A.length, nMedidosIFC: y, nEstimados: x, nSemMedida: z },
avisos: B
};
}
function p(r, s) {
s = s || {};
var t = (r && r.linhas) || [];
return {
nome: s.nomeEtapa || "Levantamento BIM (modelo IFC)",
codigo: "",
itens: t.map(function (u) {
return { codigo: "", descricao: u.categoria, unidade: u.unidade, quantidade: u.quantidade, custoUnitario: 0, _bimFonte: u.fonte };
})
};
}
var q = {
levantar: o, paraOrcamento: p,
_classificarTipo: e, _chaveDe: d, _ehExcluivel: g, _medir: j, _bboxMedida: i, MAPA: b
};
a.BIMQto = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : this);
