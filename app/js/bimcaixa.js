/*RA:d538820b6ef263fb05d2ae86a51787aa:3e2cd59ad78d4f4e1a576d58bfc98702*/
(function (a) {
"use strict";
function b(j) { return Object.prototype.toString.call(j) === "[object Array]" ? j : []; }
function c(j) { return j == null ? "" : String(j); }
var d = "orcapro:bim:caixa:v1";
var e = [
{ id: "modelar", nome: "Modelar", ids: ["parede", "piso", "pilar", "viga", "porta", "janela", "escada", "cobertura", "componente"] },
{ id: "vista", nome: "Vista", ids: ["fx-modificar", "planta-2d", "corte-2d", "elevacao-vista", "fx-vista-3d"] },
{ id: "documentar", nome: "Documentar", ids: ["p7-cota-alinhada", "p7-nivel-cota", "p7-texto", "identificar-categoria", "p7-linha-detalhe"] }
];
var f = {
civil: ["revestimentos", "ambiente", "forro", "guarda-corpo", "paginar-alvenaria", "demolir"],
estrutura: ["fundacao", "trelica", "conc-prelancar", "conc-calcular", "estrutural"],
hidraulica: ["tubo", "conexao", "aparelho", "acessorio-tubo", "tracar-ambiente", "verificar-sistemas"],
eletrica: ["eletroduto", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "ele-circ"],
metalica: ["met-pilar", "met-viga", "met-diagonal", "met-terca", "met-calc-calcular"],
marcenaria: ["marc-inserir", "marc-pergolado", "marc-deck", "mad-calc-calcular"],
marmoraria: ["marm-ambiente", "marm-banho", "marm-cozinha"],
infra: ["p11-topo", "p11-plataforma", "inf-via-corredor", "inf-rede-abrir"]
};
function g(j, k) {
var l = b(j.ids);
for (var m = 0; m < l.length; m++) {
var n = l[m];
if (n === k) return true;
if (n && typeof n === "object" && (n.grupo === k || b(n.itens).indexOf(k) >= 0)) return true;
}
return false;
}
function h(j, k) {
var l = b(j.comandos);
for (var m = 0; m < l.length; m++) {
var n = l[m]; if (!n) continue;
if (n.id === k) return true;
var o = b(n.itens);
for (var p = 0; p < o.length; p++) if (o[p] && o[p].id === k) return true;
}
return false;
}
var i = {
CHAVE: d, GRUPOS: e, DISC: f,
grupos: function (j, k) {
var l = e.map(function (n) { return { id: n.id, nome: n.nome, ids: n.ids.slice() }; });
var m = f[c(j)];
if (m && m.length) l.splice(1, 0, { id: "disc", disc: c(j), nome: c(k) || c(j), ids: m.slice() });
return l;
},
ids: function () {
var j = {}, k = [];
function l(m) { m.forEach(function (n) { if (!j[n]) { j[n] = 1; k.push(n); } }); }
e.forEach(function (m) { l(m.ids); });
Object.keys(f).forEach(function (m) { l(f[m]); });
return k;
},
caminhoOrg: function (j, k, l) {
var m = b(k);
for (var n = 0; n < m.length; n++) {
var o = m[n], p = b(o && o.paineis);
for (var q = 0; q < p.length; q++) {
if (g(p[q], j)) {
var r = c(o.rotulo) || (typeof l === "function" ? c(l(o.id)) : "") || c(o.id);
return r + " › " + c(p[q].nome);
}
}
}
return "";
},
caminhoVivo: function (j, k, l) {
var m = b(k);
for (var n = 0; n < m.length; n++) {
var o = m[n], p = b(o && o.paineis);
if (o && o.tipo === "backstage") continue;
for (var q = 0; q < p.length; q++) {
if (h(p[q], j)) {
var r = (typeof l === "function" ? c(l(o.id, o.rotulo)) : "") || c(o.rotulo) || c(o.id);
return { aba: c(o.id), texto: r + " › " + c(p[q].nome).replace(/^Elétrica · /, "") };
}
}
}
return null;
},
orfaos: function (j) {
var k = this;
return this.ids().filter(function (l) { return !k.caminhoOrg(l, j); });
},
dica: function (j, k, l, m) {
var n = c(j).replace(/\n/g, " ");
var o = c(k);
var p = n + (o ? " — " + o : "");
if (l) p += "\nTambém em " + l + ".";
if (m) p += "\nDuplo clique: escolher o tipo (Propriedades) e as opções da ferramenta.";
return p;
},
lerEstado: function (j) {
var k = { recolhida: true };
try { var l = j && j.getItem(d); if (l) { var m = JSON.parse(l); if (m && typeof m === "object") k.recolhida = m.recolhida === true; } } catch (n) {}
return k;
},
gravarEstado: function (j, k) {
var l = { recolhida: !!(k && k.recolhida) };
try { if (j) j.setItem(d, JSON.stringify(l)); } catch (m) { return false; }
return true;
}
};
a.BimCaixa = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
