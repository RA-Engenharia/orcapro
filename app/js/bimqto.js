/*RA:3a9b42697362aae9d56ba6115c221c57:3d5c82f0a804d4e3f3b253b21486be9e*/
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
var c = { cat: "Fechamento de fachada", un: "m²", medida: "area" };
var d = Object.keys(b).sort(function (s, t) { return t.length - s.length; });
function e(s) {
if (!s) return "";
if (s.chave) return String(s.chave);
if (a.BimId && a.BimId.doElemento) { try { return String(a.BimId.doElemento(s)); } catch (t) {} }
return "";
}
function f(s) {
var t = String(s || "").toUpperCase().replace(/[^A-Z]/g, "");
for (var u = 0; u < d.length; u++) { if (t.indexOf(d[u]) === 0) return b[d[u]]; }
return null;
}
var g = { IFCSPACE: 1, IFCSITE: 1, IFCBUILDING: 1, IFCBUILDINGSTOREY: 1, IFCPROJECT: 1, IFCGRID: 1, IFCANNOTATION: 1, IFCSPATIALZONE: 1, IFCZONE: 1 };
function h(s) {
var t = String(s || "").toUpperCase().replace(/[^A-Z]/g, "");
if (t.indexOf("IFCOPENING") === 0 || t.indexOf("IFCVIRTUAL") === 0) return true;
return g[t] === 1;
}
function i(s) {
if (!s || !s.min || !s.max) return null;
return [Math.abs(s.max[0] - s.min[0]), Math.abs(s.max[1] - s.min[1]), Math.abs(s.max[2] - s.min[2])];
}
function j(s, t) {
var u = i(t); if (!u) return 0;
u.sort(function (v, w) { return w - v; });
if (s === "comprimento") return u[0];
if (s === "area") return u[0] * u[1];
if (s === "volume") return u[0] * u[1] * u[2];
return 0;
}
function k(s, t) {
if (t === "contagem") return { valor: 1, fonte: "contagem" };
var u = s && s.qto && s.qto[t];
if (u > 0) return { valor: u, fonte: "ifc" };
var v = j(t, s && s.aabb);
if (v > 0) return { valor: v, fonte: "estimado" };
return { valor: 0, fonte: "sem-medida" };
}
function l(s) {
var t = (s && s.nome) ? String(s.nome).trim() : "";
if (t) return t;
var u = String(s && s.tipo || "").replace(/^IFC/i, "").trim();
return u || "Outros elementos";
}
var m = { comprimento: "m", area: "m²", volume: "m³", contagem: "un" };
function n(s) { return Math.round(s * 100) / 100; }
function o(s, t) {
if (t === "contagem") return "contagem";
var u = Object.keys(s).filter(function (v) { return v === "ifc" || v === "estimado"; });
return u.length === 0 ? "sem-medida" : (u.length > 1 ? "misto" : u[0]);
}
function p(s, t) {
t = t || {};
var u = (s || []).filter(function (D) { return D && (D.tipo || D.nome); });
var v = 0;
var w = u.filter(function (D) { if (h(D.tipo)) { v++; return false; } return true; });
var x = {};
var y = 0, z = 0, A = 0;
w.forEach(function (D) {
var E = D.qto && D.qto.fechamento ? c : f(D.tipo) || { cat: l(D), un: "un", medida: "contagem" };
var F = x[E.cat];
if (!F) { F = x[E.cat] = { categoria: E.cat, unidade: E.un, medida: E.medida, quantidade: 0, nElementos: 0, fontes: {}, tipos: {}, alt: {}, chaves: null }; }
if (t.comChaves) {
var G = e(D);
if (G) { if (!F.chaves) F.chaves = []; F.chaves.push(G); }
}
var H = k(D, E.medida);
F.quantidade += H.valor;
F.nElementos += 1;
F.fontes[H.fonte] = (F.fontes[H.fonte] || 0) + 1;
if (D.tipo) F.tipos[String(D.tipo).toUpperCase()] = 1;
if (H.fonte === "ifc") z++; else if (H.fonte === "estimado") y++; else if (H.fonte === "sem-medida") A++;
(E.tambem || []).forEach(function (I) {
var J = k(D, I), K = F.alt[I] || (F.alt[I] = { soma: 0, fontes: {} });
K.soma += J.valor; K.fontes[J.fonte] = (K.fontes[J.fonte] || 0) + 1;
});
});
var B = Object.keys(x).map(function (D) {
var E = x[D];
var F = Object.keys(E.alt).map(function (G) {
return { medida: G, unidade: m[G] || "", quantidade: n(E.alt[G].soma), fonte: o(E.alt[G].fontes, G) };
}).filter(function (G) { return G.quantidade > 0; });
return {
categoria: E.categoria, unidade: E.unidade, medida: E.medida,
quantidade: E.medida === "contagem" ? E.nElementos : n(E.quantidade),
nElementos: E.nElementos, fonte: o(E.fontes, E.medida), tiposIFC: Object.keys(E.tipos),
alternativas: F,
chaves: E.chaves || undefined
};
}).filter(function (D) { return D.quantidade >= (t.min || 0); });
B.sort(function (D, E) { return E.nElementos - D.nElementos; });
var C = [];
if (y > 0) C.push("Algumas quantidades foram ESTIMADAS pela caixa envolvente do elemento (o modelo não trazia quantitativos) — revise antes de fechar o preço.");
if (A > 0) C.push(A + " elemento(s) sem geometria/quantitativo entraram apenas como contagem.");
if (v > 0) C.push(v + " elemento(s) não-orçável(is) (vazios, ambientes, terreno, eixos) foram ignorados.");
if (!B.length) C.push("Nenhum elemento reconhecido para levantamento.");
return {
linhas: B,
resumo: { nElementos: w.length, nExcluidos: v, nCategorias: B.length, nMedidosIFC: z, nEstimados: y, nSemMedida: A },
avisos: C
};
}
function q(s, t) {
t = t || {};
var u = (s && s.linhas) || [];
return {
nome: t.nomeEtapa || "Levantamento BIM (modelo IFC)",
codigo: "",
itens: u.map(function (v) {
return { codigo: "", descricao: v.categoria, unidade: v.unidade, quantidade: v.quantidade, custoUnitario: 0, _bimFonte: v.fonte };
})
};
}
var r = {
levantar: p, paraOrcamento: q,
_classificarTipo: f, _chaveDe: e, _ehExcluivel: h, _medir: k, _bboxMedida: j, MAPA: b
};
a.BIMQto = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : this);
