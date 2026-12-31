/*RA:2d7c3baa56f7d45fcb3687990782d190:d10c25f7d00183d3b7f1e2e23f298449*/
(function (a) {
"use strict";
function b() { return a.BimForro || null; }
function c() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (i) { return false; } }
function d(i, j) { var k = Number(i); return isFinite(k) ? k.toFixed(j == null ? 2 : j).replace(".", ",") : "—"; }
function e(i, j, k) { return { id: i, rotulo: j, leitura: true, valor: k == null || k === "" ? "—" : k }; }
function f(i, j) { var k = parseFloat(String(i).replace(",", ".")); return isFinite(k) ? k : j; }
var g = { modo: "automatico", tipoId: "gesso-12_5", deslocNivel: 2.6, inclinacao: 0, dirInclinacao: 0 };
var h = {
ativo: c,
cfg: function () { return JSON.parse(JSON.stringify(g)); },
registrar: function (i, j, k) {
var l = k && k.previa != null ? !!k.previa : c();
var m = a.BimRibbon;
if (!l || !m || !b() || !i) return false;
m.acrescentar("arquitetura", "Arquitetura", "Modelador", [
{ id: "forro", rotulo: "Forro", icone: "camadas", grande: true, tipo: "alterna",
dica: "Forro: AUTOMÁTICO (um clique dentro da sala fechada por paredes — o contorno sai das faces e acompanha se a parede andar) ou pelo CONTORNO (clique os cantos). Gesso 12,5 mm ou PVC 8 mm, a 2,60 m do nível; área, perímetro (tabica) e volume no quantitativo." }
]);
if (m._EXCLUSIVOS && m._EXCLUSIVOS.indexOf("forro") < 0) m._EXCLUSIVOS.push("forro");
i.forro = function (n) {
if (n && n.ligado === false) { var o = a.BIM; if (o && o.editarArmar) o.editarArmar(null); return true; }
return j && j.armar ? j.armar("forro") : false;
};
return true;
},
criar: function (i, j, k, l, m, n) {
var o = b(); if (!o) return { ok: false, motivo: "O motor do forro (js/bimforro.js) não carregou." };
var p = { tipoId: g.tipoId, deslocNivel: g.deslocNivel };
if (g.inclinacao > 0) { p.inclinacao = g.inclinacao; p.dirInclinacao = g.dirInclinacao; }
if (j && j.contorno) p.contorno = j.contorno; else if (j && j.ponto) p.ponto = j.ponto;
else return { ok: false, motivo: "Clique dentro da sala ou os cantos do forro." };
if (k && k.id != null) { p.nivelId = String(k.id); p.base = +k.elevacao || 0; }
else p.base = +l || 0;
var q = o.op(m, p);
if (!q) return { ok: false, motivo: "Forro inválido: confira o contorno e as Propriedades." };
var r = o.calcular(q, i || { caixas: [] }, n || (k ? [{ id: k.id, elevacao: +k.elevacao || 0 }] : []));
if (!r.ok) return { ok: false, motivo: (r.avisos || []).join(" ") || "Não deu para montar o forro." };
return { ok: true, op: q, forro: r,
resumo: "Forro (" + r.tipoForro.rotulo + "): " + d(r.area) + " m², perímetro " + d(r.perimetro) + " m, face de baixo a " + d(r.cota) + " m" +
(r.furos.length ? ", " + r.furos.length + " furo" + (r.furos.length > 1 ? "s" : "") : "") + (r.avisos ? ". " + r.avisos.join(" ") : "") + "." };
},
esquema: function (i) {
var j = b(); if (!j) return null;
var k = this, l = j.tipo(g.tipoId), m = [];
if (i && i._secNivel) m.push(i._secNivel());
m.push({ nome: "Forro", params: [
{ id: "b2f:fo:tipoId", rotulo: "Tipo", tipo: "lista", valor: l.id, opcoes: j.TIPOS.map(function (n) { return { id: n.id, rotulo: n.rotulo }; }) },
{ id: "b2f:fo:modo", rotulo: "Desenho", tipo: "lista", valor: g.modo, opcoes: [{ id: "automatico", rotulo: "Automático — clique dentro da sala" }, { id: "contorno", rotulo: "Contorno — clique os cantos" }].concat(a.BimContornoUI ? a.BimContornoUI.OPC_MODO : []) },
].concat(a.BimContornoUI ? a.BimContornoUI.paramsAlinhar("forro", g.modo) : []).concat([
{ id: "b2f:fo:deslocNivel", rotulo: "Altura do deslocamento do nível", unidade: "m", tipo: "numero", passo: "0.01", valor: g.deslocNivel },
{ id: "b2f:fo:inclinacao", rotulo: "Inclinação (0 = plano)", unidade: "graus", tipo: "numero", passo: "1", valor: g.inclinacao },
{ id: "b2f:fo:dirInclinacao", rotulo: "Direção da subida (0 = +X, 90 = +Z)", unidade: "graus", tipo: "numero", passo: "15", valor: g.dirInclinacao },
e("b2f:fo:esp", "Espessura (soma das camadas)", d(l.espessura * 1000, 1) + " mm")
]) });
m.push({ nome: "Camadas", params: l.camadas.map(function (n, o) { return e("b2f:fo:cam" + o, n.rotulo + (n.material ? " · " + n.material : ""), d(n.e * 1000, 1) + " mm"); }) });
return { titulo: "Ferramenta: Forro", icone: "camadas", semEditarTipo: true, secoes: m,
onMudar: function (n, o) { return k.mudar(n, o, i); } };
},
mudar: function (i, j, k) {
var l = String(i).replace(/^b2f:/, ""), m = b();
if (l === "nivel" && k && k.mudarFerramenta) return k.mudarFerramenta("forro", i, j);
if (a.BimContornoUI && a.BimContornoUI.mudar("forro", l, j)) return this.esquema(k);
if (l === "fo:tipoId" && m && m.tipo(j).id === String(j)) g.tipoId = String(j);
else if (l === "fo:modo") g.modo = j === "contorno" || j === "paredes" || j === "edificacao" ? j : "automatico";
else if (l === "fo:deslocNivel") { var n = f(j, g.deslocNivel); if (Math.abs(n) <= 200) g.deslocNivel = n; }
else if (l === "fo:inclinacao") { var o = f(j, 0); g.inclinacao = Math.max(0, Math.min(60, o)); }
else if (l === "fo:dirInclinacao") g.dirInclinacao = f(j, 0);
return this.esquema(k);
}
};
a.BimForroUI = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
