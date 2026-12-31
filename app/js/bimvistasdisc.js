/*RA:dd03c11de2f1259b353f0f7f5adb91ae:b8fffbfdca1ca980046328d57461eb48*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v) { return v == null ? "" : String(v); }
function d(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
function e(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
var f = { visivel: false }, g = { meioTom: true };
function h() {
var v = {};
for (var w = 0; w + 1 < arguments.length; w += 2) { var x = arguments[w + 1]; b(arguments[w]).forEach(function (y) { v[y] = e(x); }); }
return v;
}
var i = ["OST_PipeCurves", "OST_PipeFitting", "OST_PipeAccessory"];
var j = ["OST_Conduit", "OST_CableTray", "OST_CableTrayFitting", "OST_ConduitFitting", "OST_ElectricalFixtures", "OST_ElectricalEquipment"];
var k = ["OST_DuctCurves", "OST_DuctFitting", "OST_DuctTerminal"];
var l = ["OST_Furniture", "OST_FurnitureSystems", "OST_Casework", "OST_Entourage"];
var m = ["OST_GenericModel", "OST_PlumbingFixtures", "OST_PlumbingEquipment", "OST_MechanicalEquipment"];
var n = ["OST_Walls", "OST_Doors", "OST_Windows"];
var o = [
{ id: "arquitetura", grupo: "Plantas de arquitetura", nome: "Planta de arquitetura", tipo: "planta", modelo: "ra-planta-arquitetura", disc: "civil", discVista: "arquitetura", icone: "planta", raiz: true,
vg: h(i, f, j, f, k, f) },
{ id: "piso", grupo: "Plantas de paginação de piso", nome: "Planta de paginação de piso", tipo: "planta", modelo: "ra-planta-piso", disc: "civil", discVista: "arquitetura", icone: "planta", raiz: true,
vg: h(i, f, j, f, k, f, l, f, m, f) },
{ id: "cd", grupo: "Plantas de construir e demolir", nome: "Planta de construir e demolir", tipo: "planta", modelo: "ra-planta-construir-demolir", disc: "civil", discVista: "arquitetura", icone: "construirDemolir", raiz: true,
vg: h(i, f, j, f, k, f, l, g, m, g) },
{ id: "forro", grupo: "Plantas de forro", nome: "Planta de forro", tipo: "forro", modelo: "ra-planta-forro", disc: "civil", discVista: "arquitetura", icone: "planta" },
{ id: "estrutural", grupo: "Plantas estruturais", nome: "Planta estrutural", tipo: "estrutural", modelo: "ra-planta-estrutural", disc: "estrutura", discVista: "estrutural", icone: "estrutura" },
{ id: "metalica", grupo: "Plantas de estrutura metálica", nome: "Planta de estrutura metálica", tipo: "planta", modelo: "ra-planta-metalica", disc: "metalica", discVista: "estrutural", icone: "guindaste",
vg: h(i, f, j, f, k, f, l, f, n, g) },
{ id: "madeira", grupo: "Plantas de estrutura de madeira", nome: "Planta de estrutura de madeira", tipo: "planta", modelo: "ra-planta-madeira", disc: "marcenaria", discVista: "estrutural", icone: "estrutura",
vg: h(i, f, j, f, k, f, l, f, n, g) },
{ id: "hidro", grupo: "Plantas hidrossanitárias", nome: "Planta hidrossanitária", tipo: "planta", modelo: "ra-planta-hidro", disc: "hidraulica", discVista: "hidraulica", icone: "link",
vg: h(j, f, k, f, l, f, n, g) },
{ id: "eletrica", grupo: "Plantas elétricas", nome: "Planta elétrica", tipo: "planta", modelo: "ra-planta-eletrica", disc: "eletrica", discVista: "eletrica", icone: "vento",
vg: h(i, f, k, f, l, g) },
{ id: "clima", grupo: "Plantas de climatização", nome: "Planta de climatização", tipo: "planta", modelo: "ra-planta-climatizacao", disc: "hidraulica", discVista: "mecanica", icone: "vento",
vg: h(i, f, j, f, l, g) }
];
var p = {}, q = {};
o.forEach(function (v) { p[v.id] = v; if (v.tipo === "planta") q[v.modelo] = v; });
function r() {
var v = {};
o.forEach(function (w) {
if (w.tipo !== "planta") return;
var x = { id: w.modelo, nome: w.nome + " RA", tipoVista: "planta", ra: true, campos: { disciplina: true, estiloVisual: true }, valores: { disciplina: w.discVista, estiloVisual: "linhasOcultas" } };
if (w.id === "cd") { x.campos.convencao = true; x.campos.filtroFase = true; x.valores.convencao = "reforma"; x.valores.filtroFase = "tudo"; }
v[w.modelo] = x;
});
return v;
}
var s = /^d2v-auto-([a-z]+)-(.+)$/;
function t(v) { return c(v).replace(/[^\w-]/g, "_"); }
var u = {
KITS: o,
modelos: r,
kit: function (v) { return p[v] || null; },
idAuto: function (v, w) { return "d2v-auto-" + v + "-" + t(w); },
ehAuto: function (v) { return s.test(c(v)); },
kitDoId: function (v) { var w = s.exec(c(v)); return w && p[w[1]] ? w[1] : null; },
kitDaVista: function (v, w) {
var x = w && q[w.modeloId]; if (x) return x.id;
var y = p[this.kitDoId(v)]; if (!y || (w && (w.tipo !== y.tipo || (w.modeloId && w.modeloId !== y.modelo)))) return null;
return y.id;
},
idNativa: function (v) { return "d2p-" + t(v); },
raizAnotacao: function (v, w) { var x = this.ehAuto(v) ? p[this.kitDaVista(v, w)] : null; return x && x.raiz && w && w.nivelId != null ? this.idNativa(w.nivelId) : null; },
normAuto: function (v) {
v = d(v); var w = { fora: {}, desl: {}, folhasCD: {} };
Object.keys(d(v.fora)).forEach(function (x) { if (s.test(x) && v.fora[x]) w.fora[x] = 1; });
Object.keys(d(v.desl)).forEach(function (x) { if (p[x] && v.desl[x]) w.desl[x] = 1; });
Object.keys(d(v.folhasCD)).forEach(function (x) { if (x && v.folhasCD[x]) w.folhasCD[c(x).slice(0, 40)] = 1; });
return w;
},
vazio: function (v) { return !Object.keys(d(v && v.fora)).length && !Object.keys(d(v && v.desl)).length && !Object.keys(d(v && v.folhasCD)).length; },
molde: function (v, w, x, y) {
y = y || {};
var z = { id: this.idAuto(v.id, w.id), tipo: v.tipo, nome: v.nome + " — " + c(w.nome), nivelId: c(w.id), disciplina: v.discVista, discExp: true, modeloId: v.modelo,
nivelDetalhe: "medio", estiloVisual: "linhasOcultas", vg: e(v.vg || {}), escala: y.escala > 0 ? y.escala : 50 };
return x(z);
},
CORTE: Date.UTC(2026, 11, 2, 22, 0, 0),
_jaTem: function (v, w, x) {
if (w.tipo === "planta") return false;
var y = this.CORTE;
return Object.keys(v).some(function (z) { var A = v[z], B = /^d2v-[0-9a-z]{8}/.test(z) ? parseInt(z.slice(4, 12), 36) : Infinity; return A && !s.test(z) && !(B >= y) && !A.depId && A.tipo === w.tipo && c(A.nivelId) === c(x) && A.modeloId !== "ra-planta-fundacao"; });
},
completar: function (v, w, x, y) {
var z = this, A = { n: 0, tirou: 0 };
if (!v || !v.vistas || !b(w).length) return A;
y = y || {};
var B = this._ger(v), C = v.auto || (v.auto = this.normAuto(null)), D = {}, E = {};
Object.keys(v.vistas).forEach(function (F) { if (!s.test(F) || !z.limpa(v, F)) E[c(v.vistas[F].nome).toLowerCase()] = 1; });
b(y.nomes).forEach(function (F) { E[c(F).toLowerCase()] = 1; });
o.forEach(function (F) {
b(w).forEach(function (G) {
if (!G || G.id == null) return;
var H = z.idAuto(F.id, G.id); if (C.fora[H]) return;
var I = v.vistas[H];
if (I && !z.limpa(v, H)) { D[H] = 1; return; }
if (z._jaTem(v.vistas, F, G.id)) return;
D[H] = 1;
var J = z.molde(F, G, x, { escala: y.escalaDe ? y.escalaDe(G.id) : 0 }), K = J.nome, L = 1;
while (E[J.nome.toLowerCase()]) J.nome = K + " (" + (++L) + ")";
E[J.nome.toLowerCase()] = 1;
var M = JSON.stringify(J);
if (!I) A.n++;
if (!I || B[H] !== M) { v.vistas[H] = J; B[H] = M; }
});
});
Object.keys(B).forEach(function (F) {
if (D[F]) return;
if (v.vistas[F] && z.limpa(v, F)) { delete v.vistas[F]; A.tirou++; }
delete B[F];
});
return A;
},
_ger: function (v) {
if (!v._autoGer) Object.defineProperty(v, "_autoGer", { value: {}, enumerable: false, configurable: true, writable: true });
return v._autoGer;
},
limpa: function (v, w) { var x = v && v._autoGer ? v._autoGer[w] : null; return !!x && !!v.vistas[w] && JSON.stringify(v.vistas[w]) === x; },
paraGravar: function (v) {
var w = this, x = {};
Object.keys(v).forEach(function (y) { x[y] = v[y]; });
x.vistas = {};
Object.keys(d(v.vistas)).forEach(function (y) { if (!(s.test(y) && w.limpa(v, y))) x.vistas[y] = v.vistas[y]; });
if (this.vazio(v.auto)) delete x.auto;
return x;
},
ligarGravar: function (v) {
var w = this;
Object.defineProperty(v, "toJSON", { value: function () { return w.paraGravar(this); }, enumerable: false, configurable: true, writable: true });
return v;
},
marcarFora: function (v, w, x) {
if (!s.test(c(w))) return false;
var y = v.auto || (v.auto = this.normAuto(null));
if (x) y.fora[w] = 1; else delete y.fora[w];
return true;
},
numeroCopia: function (v, w, x) {
var y = /^(\d+)\/(\d+)$/.exec(c(v).trim());
if (!y) return x ? x() : "";
var z = y[1].length, A = y[2].length, B = parseInt(y[2], 10), C = {};
b(w).forEach(function (F) { var G = /^(\d+)\/\d+$/.exec(c(F).trim()); if (G) C[parseInt(G[1], 10)] = 1; });
function D(F, G) { return ("000000" + F).slice(-Math.max(G, c(F).length)); }
for (var E = parseInt(y[1], 10) + 1; E < 1000; E++) if (!C[E]) return D(E, z) + "/" + D(Math.max(B, E), A);
return "";
},
folhaConstruirDemolir: function (v, w) {
w = w || {};
var x = e(v), y = 0;
b(x.blocos).forEach(function (z) { if (z && z.tipo === "viewport" && !/^d3:/.test(c(z.vistaId))) { z.convencao = "reforma"; y++; } });
x.conteudo = w.nome || ("Construir e Demolir" + (x.conteudo ? " - " + x.conteudo : ""));
x.auto = ""; x.cdDe = c(v.id);
return { folha: x, vistas: y };
},
blocoLegenda: function (v, w, x, y, z) {
w = w || {};
var A = [["novo", w.novo], ["demolido", w.demolido], ["existente", w.existente]].filter(function (B) { return B[1] > 0 && v && v[B[0]]; });
if (!A.length) return null;
return { tipo: "tabela", x: x, y: y, w: z, h: (A.length + 1) * 5, titulo: "LEGENDA", cabecalho: ["Construir e demolir"],
linhas: A.map(function (B) { return [v[B[0]].rotulo]; }),
amostras: A.map(function (B) { var C = v[B[0]]; return { cor: C.cor, fill: C.fill, hachura: null, tracejado: !!C.tracejado }; }) };
}
};
a.BimVistasDisc = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
