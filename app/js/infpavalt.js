/*RA:fdab19e81083f86e7fae4d5de654a390:064b74411056f8f87e6de9b479c0c003*/
(function (a) {
"use strict";
function b(l) { return typeof l === "number" && isFinite(l); }
function c(l) { return Array.isArray(l) ? l : []; }
function d(l) { return l == null ? "" : String(l); }
function e(l, m) { if (l == null || l === "") return m; var n = Number(String(l).replace(",", ".")); return isFinite(n) ? n : m; }
var f = "valor inicial de catálogo comum — confirmar com o projeto do pavimento";
var g = "ABNT NBR 15953:2011 (intertravado, execução), ABNT NBR 16416:2015 (permeável de concreto) e ABCP ET-27 (dimensionamento do intertravado): fora da biblioteca de normas da RA — pedir pelo portal Confea/ABNT";
var h = {
intertravado: {
rotulo: "Intertravado (blocos de concreto)", premissa: true,
camadas: [{ id: "rev", nome: "Bloco intertravado de concreto", material: "bloco intertravado de concreto", cm: 8, ini: true }, { id: "col", nome: "Colchão de areia de assentamento", material: "areia (colchão de assentamento)", cm: 5, ini: true },
{ id: "base", nome: "Base", material: "base granular", cm: 15, ini: true }, { id: "sub", nome: "Sub-base", material: "sub-base granular", cm: 15, ini: true }],
pendencias: ["Espessuras iniciais são PREMISSA (" + f + "): o dimensionamento do intertravado (ABCP ET-27) e as exigências de execução (NBR 15953) não estão na biblioteca da RA.", "Confinamento (meio-fio) e junta/rejunte: dados do projeto, não calculados."]
},
permeavel: {
rotulo: "Permeável (concreto permeável)", premissa: true,
camadas: [{ id: "rev", nome: "Revestimento permeável", material: "revestimento permeável", cm: null }, { id: "col", nome: "Camada de assentamento", material: "camada de assentamento", cm: null },
{ id: "base", nome: "Base reservatório", material: "base reservatório (brita)", cm: null }, { id: "sub", nome: "Sub-base reservatório", material: "sub-base reservatório (brita)", cm: null }],
pendencias: ["Espessuras NÃO informadas: o dimensionamento hidráulico e estrutural do permeável depende da NBR 16416 (fora da biblioteca)."]
}
};
function i(l, m, n) {
var o = h[l]; if (!o) return { ok: false, motivo: "Tipo de pavimento desconhecido: " + d(l) };
m = m || {}; var p = { ok: false, tipo: l, rotulo: o.rotulo, premissa: true, camadas: [], pendencias: o.pendencias.slice(), fontes: [g], faltam: [] }, q = false;
o.camadas.forEach(function (r) {
var s = m[r.id] !== undefined ? e(m[r.id], null) : r.cm;
if (s == null || !(s > 0)) { p.faltam.push(r.nome); return; }
if (s > 100) { p.faltam.push(r.nome + " (espessura acima de 100 cm?)"); return; }
if (r.ini && m[r.id] === undefined) q = true;
p.camadas.push({ id: r.id, nome: r.nome, material: r.material, espessura: Math.round(s * 10) / 1000, excesso: 0 });
});
if (p.faltam.length) { p.motivo = "Informe a espessura de: " + p.faltam.join(", ") + ". " + (l === "permeavel" ? "O permeável só aplica com as espessuras do projeto (NBR 16416 pendente)." : ""); return p; }
if (q && !(n && n.confirmaPremissa === true)) { p.precisaConfirmar = true; p.motivo = "Confirme a premissa: as espessuras iniciais (" + f + ") não vêm de norma; marque a caixa de confirmação ou digite as espessuras do seu projeto."; return p; }
p.ok = true;
p.fonteCamadas = o.rotulo + ": estrutura-tipo como PREMISSA" + (q ? " (" + f + ")" : " (espessuras informadas pelo projetista)") + "; sem dimensionamento por norma (" + g + ")";
return p;
}
function j() { return Object.keys(h).map(function (l) { return { id: l, rotulo: h[l].rotulo, camadas: h[l].camadas.map(function (m) { return { id: m.id, nome: m.nome, cm: m.cm }; }) }; }); }
var k = { VERSAO: 1, ESTRUTURAS: h, PEDIDO: g, INICIAL: f, estruturaTipo: i, tipos: j };
a.InfPavAlt = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
