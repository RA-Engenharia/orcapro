/*RA:3009b089cbf494b4e698d849d700ee6e:e9818210e3a2ae0018a7b9aeb09a0e65*/
(function (a) {
"use strict";
function b(G, H) {
if (a[G]) return a[G];
if (typeof require === "function") { try { return require(H); } catch (I) {} }
return null;
}
function c(G) { return G == null ? "" : String(G); }
function d(G) { return Array.isArray(G) ? G : []; }
var e = [
{ id: "pintura", nome: "Pintura" },
{ id: "galvanizado", nome: "Galvanizado a fogo" },
{ id: "duplex", nome: "Galvanizado + pintura (duplex)" },
{ id: "bruto", nome: "Sem proteção (bruto)" },
{ id: "inox", nome: "Inox (escovado/polido)" }
];
var f = "#a3a7aa", g = "#6b7076", h = "#c6cacf", i = "7035";
var j = [{ id: "", nome: "Herdar do projeto" }, { id: "epoxi", nome: "Epóxi (fundo + acabamento)" }, { id: "alquidico", nome: "Alquídico (zarcão + esmalte)" }];
var k = [{ id: "fosco", nome: "Fosco" }, { id: "acetinado", nome: "Acetinado" }, { id: "semibrilho", nome: "Semibrilho" }, { id: "brilhante", nome: "Brilhante" }];
var l = [
{ ral: "7035", nome: "Cinza claro", hex: "#cbd0cc" }, { ral: "7040", nome: "Cinza janela", hex: "#9da3a6" }, { ral: "7037", nome: "Cinza poeira", hex: "#7d7f7d" },
{ ral: "7011", nome: "Cinza ferro", hex: "#434b4d" }, { ral: "7016", nome: "Cinza antracite", hex: "#293133" }, { ral: "7021", nome: "Cinza preto", hex: "#2f3234" },
{ ral: "7024", nome: "Cinza grafite", hex: "#474a51" }, { ral: "9005", nome: "Preto profundo", hex: "#0e0e10" }, { ral: "9006", nome: "Alumínio branco", hex: "#a5a5a5" },
{ ral: "9007", nome: "Alumínio cinza", hex: "#8f8f8f" }, { ral: "9010", nome: "Branco puro", hex: "#f1ece1" }, { ral: "9003", nome: "Branco sinal", hex: "#f4f4f4" },
{ ral: "9002", nome: "Branco acinzentado", hex: "#d7d5cb" }, { ral: "1015", nome: "Marfim claro", hex: "#e6d2b5" }, { ral: "1021", nome: "Amarelo colza", hex: "#f3da0b" },
{ ral: "2004", nome: "Laranja puro", hex: "#f44611" }, { ral: "3000", nome: "Vermelho fogo", hex: "#af2b1e" }, { ral: "3020", nome: "Vermelho tráfego", hex: "#cc0605" },
{ ral: "5010", nome: "Azul genciana", hex: "#0e294b" }, { ral: "5015", nome: "Azul celeste", hex: "#2271b3" }, { ral: "6005", nome: "Verde musgo", hex: "#2f4538" },
{ ral: "6018", nome: "Verde amarelado", hex: "#57a639" }, { ral: "8017", nome: "Marrom chocolate", hex: "#442f29" }
];
var m = {}; l.forEach(function (G) { m[G.ral] = G; });
function n(G) { return /^#[0-9a-fA-F]{6}$/.test(c(G).trim()); }
function o(G) { return /inox|aisi\s*3[0-9]{2}|s30[0-9]{3}/i.test(c(G)); }
function p(G) { for (var H = 0; H < e.length; H++) if (e[H].id === G) return true; return false; }
function q(G) { for (var H = 0; H < e.length; H++) if (e[H].id === G) return e[H].nome; return ""; }
function r(G, H) {
if (!G || typeof G !== "object" || !p(c(G.tipo))) return null;
var I = c(G.tipo);
if (I === "inox" && !o(H)) return null;
var J = { tipo: I, ral: "", cor: "", sistema: null, brilho: "fosco" };
if (I === "pintura" || I === "duplex") {
var K = c(G.ral).replace(/^RAL\s*/i, "").trim();
if (K && m[K]) { J.ral = K; J.cor = m[K].hex; }
else if (n(G.cor)) J.cor = c(G.cor).trim().toLowerCase();
else { J.ral = i; J.cor = m[i].hex; }
J.sistema = G.sistema === "epoxi" || G.sistema === "alquidico" ? G.sistema : null;
J.brilho = k.some(function (L) { return L.id === G.brilho; }) ? G.brilho : "fosco";
} else if (I === "galvanizado") J.cor = f;
else if (I === "inox") J.cor = h;
else J.cor = g;
return J;
}
function s(G) {
if (!G) return "";
if (G.tipo === "galvanizado") return "Cinza zincado";
if (G.tipo === "inox") return "Inox natural";
if (G.tipo === "bruto") return "Aço natural";
if (G.ral && m[G.ral]) return "RAL " + G.ral + " " + m[G.ral].nome;
return G.cor || "";
}
function t(G) {
if (!G) return "";
if (G.tipo === "pintura" || G.tipo === "duplex") return G.ral ? "RAL " + G.ral : c(G.cor);
return s(G);
}
function u(G) {
if (!G) return "";
return q(G.tipo) + (G.tipo === "pintura" || G.tipo === "duplex" ? " — " + s(G) : "");
}
function v(G) { return G ? [G.tipo, G.ral || G.cor, G.sistema || "", G.brilho].join("/") : ""; }
function w(G) {
if (!G) return null;
var H = parseInt(c(G.cor).slice(1), 16);
if (G.tipo === "galvanizado") return { cor: parseInt(f.slice(1), 16), rug: 0.58, met: 0.8 };
if (G.tipo === "inox") return { cor: parseInt(h.slice(1), 16), rug: 0.38, met: 1 };
if (G.tipo === "bruto") return { cor: parseInt(g.slice(1), 16), rug: 0.7, met: 0.5 };
return { cor: H, rug: { acetinado: 0.38, semibrilho: 0.26, brilhante: 0.14 }[G.brilho] || 0.7, met: 0.05 };
}
function x(G, H) {
H = H || {};
var I = G && G.acab ? r(G.acab, A(G)) : null;
if (I) {
var J = I.sistema || (H.sistema && H.sistema !== "nenhuma" ? H.sistema : "auto");
return { tipo: I.tipo, sistema: I.tipo === "pintura" || I.tipo === "duplex" ? J : "", proprio: true, acab: I };
}
var K = H.sistema || "auto";
if (H.galv) return { tipo: H.duplex ? "duplex" : "galvanizado", sistema: H.duplex ? K : "", proprio: false, acab: null };
return { tipo: K === "nenhuma" ? "bruto" : "pintura", sistema: K === "nenhuma" ? "" : K, proprio: false, acab: null };
}
function y(G) { return !!(G && (G.tipo === "viga" || G.tipo === "pilar") && G.perfil && (G.material === "aco" || /^(I|U|L|tubo-ret|tubo-circ)$/.test(G.perfil.forma))); }
function z(G) { return !!(G && ((G.tipo === "metal" && G.metal) || y(G))); }
function A(G) { return G && G.tipo === "metal" ? (G.metal && G.metal.aco) : (G && G.aco) || "ASTM A572 Gr.50"; }
function B(G) { return d(G && G.caixas).some(function (H) { return z(H) && !!H.acab && !!r(H.acab, A(H)); }); }
var C = {
nome: "metalAcab",
valida: function (G) {
if (!G || G.op !== "metalAcabamento") return undefined;
return Array.isArray(G.ids) && G.ids.length > 0 && (G.acab === null || (!!G.acab && typeof G.acab === "object" && p(c(G.acab.tipo))));
},
aplicar: function (G, H) {
if (!G || G.op !== "metalAcabamento" || !H) return false;
var I = 0;
G.ids.forEach(function (J) {
var K = H.caixas[J]; if (!z(K)) return;
if (G.acab === null) { if (K.acab) { delete K.acab; I++; } else I++; return; }
var L = r(G.acab, A(K)); if (!L) return;
K.acab = L; I++;
});
return I > 0;
}
};
var D = b("BimEdit", "./bimedit.js"); if (D && D.estender) D.estender(C);
function E(G, H) { return { op: "metalAcabamento", ids: d(G).map(String), acab: H === null ? null : H }; }
var F = {
ACABAMENTOS: e, RAL: l, SISTEMAS: j, BRILHOS: k, ZINCADO: f,
normalizar: r, corRotulo: s, corCodigo: t, rotulo: u, tipoNome: q, chave: v, pbr: w,
efetivo: x, temAcabProprio: B, ehInox: o, ehPecaMetal: z, ehAcoArq: y, acoDe: A, opAcabamento: E, extensao: C
};
a.BimMetalAcab = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
