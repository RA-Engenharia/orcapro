/*RA:bcccdb385f4e927885b77d4702a7df70:cb7b8596f4d372265dba42ed43c9326b*/
(function (a) {
"use strict";
function b(H) { return Array.isArray(H) ? H : []; }
function c(H) { return H == null ? "" : String(H); }
function d(H) { return H && typeof H === "object" && !Array.isArray(H) ? H : {}; }
function e(H) { return H == null ? H : JSON.parse(JSON.stringify(H)); }
function f(H, I) {
if (a[H]) return a[H];
if (typeof require === "function") { try { return require(I); } catch (J) {} }
return null;
}
function g() { return f("BimVistasDisc", "./bimvistasdisc.js"); }
function h() { return f("Desenho2D", "./desenho2d.js"); }
var i = "OST_PisoPaginacao";
var j = { visivel: false }, k = { meioTom: true };
function l(H) {
var I = {};
H.forEach(function (J) { b(J[0]).forEach(function (K) { I[K] = e(J[1]); }); });
return I;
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
var x = "OST_StructuralColumns", y = { exec: 1, caderno: 1, cd: 1 };
var z = t.concat(u), A = {};
z.forEach(function (H) { A[H.id] = H; });
var B = { planta: 1, forro: 1, estrutural: 1 }, C = { corte: 1, elevacao: 1 };
function D(H, I) { return H === I || !!(C[H] && C[I]); }
function E(H) {
if (!H) return null;
var I = { id: H.id, rotulo: H.rotulo, kit: H.kit || null, pag: !!H.pag, tipo: H.tipo, modelo: H.modelo, nome: H.nome, disc: H.disc, vg: e(H.vg || {}) };
if (H.kit) {
var J = g(), K = J && J.kit ? J.kit(H.kit) : null;
if (!K) return null;
I.tipo = K.tipo; I.modelo = K.modelo; I.nome = K.nome; I.disc = K.discVista; I.vg = e(K.vg || {});
}
return I;
}
function F() {
var H = {};
z.forEach(function (I) {
if (I.kit || !I.modelo || I.modelo === "ra-corte") return;
H[I.modelo] = { id: I.modelo, nome: I.nome, tipoVista: I.tipo, ra: true, campos: { disciplina: true, estiloVisual: true },
valores: { disciplina: I.disc, estiloVisual: "linhasOcultas" } };
});
return H;
}
var G = {
PLANTA: t, CORTE: u, CHAVE_PAG: i, modelos: F,
estilo: function (H) { return E(A[H]); },
opcoes: function (H) {
var I = d(H).tipo, J = B[I] ? t : C[I] ? u : [];
return J.map(function (K) { return { id: K.id, rotulo: K.rotulo }; });
},
estiloDe: function (H) {
H = d(H); var I = H.tipo, J = B[I] ? t : C[I] ? u : null; if (!J) return null;
var K = A[H.estilo], L = K ? E(K) : null;
if (L && (!H.modeloId || H.modeloId === L.modelo) && D(L.tipo, I)) return L.id;
if (H.modeloId) for (var M = 0; M < J.length; M++) { var N = E(J[M]); if (N && N.modelo === H.modeloId && D(N.tipo, I)) return N.id; }
if (I === "planta") return H.modeloId ? null : "arq";
if (I === "forro") return "forro";
if (I === "estrutural") return H.modeloId && H.modeloId !== "ra-planta-estrutural" ? null : "estrutural";
return H.modeloId ? null : "corte-arq";
},
paginacaoVisivel: function (H) {
H = d(H); var I = d(d(H.vg)[i]);
if (I.visivel === true || I.visivel === false) return I.visivel;
var J = this.estiloDe(H), K = J ? A[J] : null;
return !!(K && K.pag);
},
aplicar: function (H, I, J) {
var K = E(A[I]); if (!H || !K) return false;
var L = H.tipo, M = (B[L] && B[K.tipo]) || D(K.tipo, L);
if (!M) return false;
var N = JSON.stringify([H.estilo, H.modeloId, H.disciplina, H.vg, H.tipo, H.convencao, H.faixa]);
if (B[L] && K.tipo !== L) {
H.tipo = K.tipo;
var O = J && J.faixaPadrao && J.faixaPadrao[K.tipo]; if (O) H.faixa = e(O);
}
H.estilo = K.id; H.modeloId = K.modelo; H.disciplina = K.disc; H.discExp = true;
H.vg = e(K.vg || {});
delete H.convencao;
return JSON.stringify([H.estilo, H.modeloId, H.disciplina, H.vg, H.tipo, H.convencao, H.faixa]) !== N;
},
soArquitetura: function (H) { H = d(H); if (!c(H.estilo)) return false; var I = this.estiloDe(H); return !!(I && v[I]); },
vgSoArquitetura: function (H) { return this.soArquitetura(H) ? e(w) : null; },
PILAR: x,
semPilar: function (H) {
H = d(H); if (H.detalhe || (H.tipo !== "planta" && H.tipo !== "forro")) return false;
var I = c(H.estilo) ? this.estiloDe(H) : null; if (I && y[I]) return false;
return !!(I && v[I]) || H.disciplina === "arquitetura";
},
semVigaDoPiso: function (H) {
H = d(H); if (H.detalhe || H.tipo !== "planta") return false;
var I = c(H.estilo) ? this.estiloDe(H) : null; return !!(I && v[I]) || H.disciplina === "arquitetura";
},
visivelLido: function (H, I) {
H = d(H); if (I === false) return H.regra ? undefined : false;
return I === true && (H.regra || H.visivel === true) ? true : undefined;
},
paraDesenho: function (H) {
var I = this.estiloDe(H), J = h();
return I && J && J.ESTILOS_VISTA && J.ESTILOS_VISTA[I] ? I : "";
}
};
a.BimEstiloVista = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
