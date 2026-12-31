/*RA:95c5539636268903174bd64874c7f3ec:86e482d634cdb4df5bff3af0f8d9f08d*/
(function (a) {
"use strict";
function b(F) { return Array.isArray(F) ? F : []; }
function c(F) { return F == null ? "" : String(F); }
function d(F) { return F && typeof F === "object" && !Array.isArray(F) ? F : {}; }
function e(F) { return F == null ? F : JSON.parse(JSON.stringify(F)); }
function f(F, G) {
if (a[F]) return a[F];
if (typeof require === "function") { try { return require(G); } catch (H) {} }
return null;
}
function g() { return f("BimVistasDisc", "./bimvistasdisc.js"); }
function h() { return f("Desenho2D", "./desenho2d.js"); }
var i = "OST_PisoPaginacao";
var j = { visivel: false }, k = { meioTom: true };
function l(F) {
var G = {};
F.forEach(function (H) { b(H[0]).forEach(function (I) { G[I] = e(H[1]); }); });
return G;
}
var m = ["OST_PipeCurves", "OST_PipeFitting", "OST_PipeAccessory"];
var n = ["OST_Conduit", "OST_CableTray", "OST_CableTrayFitting", "OST_ConduitFitting", "OST_ElectricalFixtures", "OST_ElectricalEquipment"];
var o = ["OST_DuctCurves", "OST_DuctFitting", "OST_DuctTerminal"];
var p = ["OST_Furniture", "OST_FurnitureSystems", "OST_Casework", "OST_Entourage"];
var q = ["OST_GenericModel", "OST_PlumbingFixtures", "OST_PlumbingEquipment", "OST_MechanicalEquipment"];
var r = ["OST_Walls", "OST_Doors", "OST_Windows"];
var s = l([[m, j], [n, j], [o, j]]);
var t = [
{ id: "arq", rotulo: "Arquitetônica", kit: "arquitetura", pag: false },
{ id: "piso", rotulo: "Paginação de piso", kit: "piso", pag: true },
{ id: "caderno", rotulo: "Caderno executivo", tipo: "planta", modelo: "ra-planta-caderno", nome: "Planta do caderno executivo RA", disc: "arquitetura", vg: s, pag: true },
{ id: "exec", rotulo: "Projeto executivo", tipo: "planta", modelo: "ra-planta-executivo", nome: "Planta do projeto executivo RA", disc: "arquitetura", vg: s, pag: false },
{ id: "cd", rotulo: "Construir e demolir", kit: "cd", pag: false },
{ id: "forro", rotulo: "Forro", kit: "forro", pag: false },
{ id: "estrutural", rotulo: "Estrutural", kit: "estrutural", pag: false },
{ id: "hidro", rotulo: "Hidrossanitário", kit: "hidro", pag: false },
{ id: "eletrica", rotulo: "Elétrica", kit: "eletrica", pag: false },
{ id: "clima", rotulo: "Climatização", kit: "clima", pag: false }
];
var u = [
{ id: "corte-exec", rotulo: "Corte executivo", tipo: "corte", modelo: "ra-corte-exec", nome: "Corte executivo RA", disc: "arquitetura", vg: s },
{ id: "corte-arq", rotulo: "Corte arquitetônico", tipo: "corte", modelo: "ra-corte", disc: "arquitetura", vg: {} },
{ id: "corte-hidro", rotulo: "Hidrossanitário", tipo: "corte", modelo: "ra-corte-hidro", nome: "Corte hidrossanitário RA", disc: "hidraulica", vg: l([[n, j], [o, j], [p, j], [r, k]]) },
{ id: "corte-eletrica", rotulo: "Elétrica", tipo: "corte", modelo: "ra-corte-eletrica", nome: "Corte elétrico RA", disc: "eletrica", vg: l([[m, j], [o, j], [p, k]]) },
{ id: "corte-estrutural", rotulo: "Estrutural", tipo: "corte", modelo: "ra-corte-estrutural", nome: "Corte estrutural RA", disc: "estrutural", vg: l([[m, j], [n, j], [o, j], [p, j], [["OST_Doors", "OST_Windows"], j], [["OST_Walls"], k]]) }
];
var v = { arq: 1, piso: 1, caderno: 1, cd: 1, exec: 1 };
var w = l([[m.concat(n, o, ["OST_LightingFixtures", "OST_LightingDevices"]), j]]);
var x = t.concat(u), y = {};
x.forEach(function (F) { y[F.id] = F; });
var z = { planta: 1, forro: 1, estrutural: 1 }, A = { corte: 1, elevacao: 1 };
function B(F, G) { return F === G || !!(A[F] && A[G]); }
function C(F) {
if (!F) return null;
var G = { id: F.id, rotulo: F.rotulo, kit: F.kit || null, pag: !!F.pag, tipo: F.tipo, modelo: F.modelo, nome: F.nome, disc: F.disc, vg: e(F.vg || {}) };
if (F.kit) {
var H = g(), I = H && H.kit ? H.kit(F.kit) : null;
if (!I) return null;
G.tipo = I.tipo; G.modelo = I.modelo; G.nome = I.nome; G.disc = I.discVista; G.vg = e(I.vg || {});
}
return G;
}
function D() {
var F = {};
x.forEach(function (G) {
if (G.kit || !G.modelo || G.modelo === "ra-corte") return;
F[G.modelo] = { id: G.modelo, nome: G.nome, tipoVista: G.tipo, ra: true, campos: { disciplina: true, estiloVisual: true },
valores: { disciplina: G.disc, estiloVisual: "linhasOcultas" } };
});
return F;
}
var E = {
PLANTA: t, CORTE: u, CHAVE_PAG: i, modelos: D,
estilo: function (F) { return C(y[F]); },
opcoes: function (F) {
var G = d(F).tipo, H = z[G] ? t : A[G] ? u : [];
return H.map(function (I) { return { id: I.id, rotulo: I.rotulo }; });
},
estiloDe: function (F) {
F = d(F); var G = F.tipo, H = z[G] ? t : A[G] ? u : null; if (!H) return null;
var I = y[F.estilo], J = I ? C(I) : null;
if (J && (!F.modeloId || F.modeloId === J.modelo) && B(J.tipo, G)) return J.id;
if (F.modeloId) for (var K = 0; K < H.length; K++) { var L = C(H[K]); if (L && L.modelo === F.modeloId && B(L.tipo, G)) return L.id; }
if (G === "planta") return F.modeloId ? null : "arq";
if (G === "forro") return "forro";
if (G === "estrutural") return F.modeloId && F.modeloId !== "ra-planta-estrutural" ? null : "estrutural";
return F.modeloId ? null : "corte-arq";
},
paginacaoVisivel: function (F) {
F = d(F); var G = d(d(F.vg)[i]);
if (G.visivel === true || G.visivel === false) return G.visivel;
var H = this.estiloDe(F), I = H ? y[H] : null;
return !!(I && I.pag);
},
aplicar: function (F, G, H) {
var I = C(y[G]); if (!F || !I) return false;
var J = F.tipo, K = (z[J] && z[I.tipo]) || B(I.tipo, J);
if (!K) return false;
var L = JSON.stringify([F.estilo, F.modeloId, F.disciplina, F.vg, F.tipo, F.convencao, F.faixa]);
if (z[J] && I.tipo !== J) {
F.tipo = I.tipo;
var M = H && H.faixaPadrao && H.faixaPadrao[I.tipo]; if (M) F.faixa = e(M);
}
F.estilo = I.id; F.modeloId = I.modelo; F.disciplina = I.disc; F.discExp = true;
F.vg = e(I.vg || {});
delete F.convencao;
return JSON.stringify([F.estilo, F.modeloId, F.disciplina, F.vg, F.tipo, F.convencao, F.faixa]) !== L;
},
soArquitetura: function (F) { F = d(F); if (!c(F.estilo)) return false; var G = this.estiloDe(F); return !!(G && v[G]); },
vgSoArquitetura: function (F) { return this.soArquitetura(F) ? e(w) : null; },
paraDesenho: function (F) {
var G = this.estiloDe(F), H = h();
return G && H && H.ESTILOS_VISTA && H.ESTILOS_VISTA[G] ? G : "";
}
};
a.BimEstiloVista = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
