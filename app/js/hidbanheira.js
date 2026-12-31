/*RA:ac00ae35743f6a7d47603f08f1f85b21:9300b4f4031315738ec5843ac74b222a*/
(function (a) {
"use strict";
function b(j, k) { if (a[j]) return a[j]; if (typeof require === "function") { try { return require(k); } catch (l) {} } return null; }
function c() { return b("HidFamilias", "./hidfamilias.js"); }
function d() { return b("BimInst", "./biminst.js"); }
function e(j) { return Array.isArray(j) ? j : []; }
var f = "ra-banho-hidromassagem";
function g(j) {
var k = c();
return e(j && j.familias).some(function (l) {
var m = k && k.porId ? k.porId(l.famId) : null;
return !!m && m.categoria === "equipamento" && e(m.sistemas).indexOf("agua_quente") >= 0;
});
}
function h(j) {
j = j || {};
var k = j.estado || {}, l = j.avaliarFam, m = d();
var n = { banheiras: [], avisos: [], pendencias: [], pontosForca: [] };
var o = g(k);
e(k.familias).filter(function (p) { return p.famId === f; }).forEach(function (p) {
var q = String(p.id), r = null; try { r = l ? l(p.famId, p.tipoId, p.inst || {}) : null; } catch (w) { r = null; }
var s = r && m && m.conectoresDe ? m.conectoresDe(r, { id: p.id, x: p.x, y: p.y, z: p.z, rotY: p.rotY }) : [];
function t(w) { return s.filter(function (x) { return m.cidDoPonto(x.id) === w; })[0] || null; }
var u = { af: !!t("af"), aq: !!t("aq"), esgoto: !!t("esgoto"), el: !!t("el") };
n.banheiras.push({ id: q, aquecedor: o, conectores: u });
if (!u.af || !u.esgoto) n.pendencias.push({ chave: "hidromassagem.conectores", texto: "Hidromassagem " + q + ": a família não tem os pontos de água fria e/ou esgoto — o Traçar não liga.", elementos: [q] });
if (u.aq && !o) n.avisos.push({ chave: "hidromassagem.aq", texto: "Hidromassagem " + q + ": sem aquecedor no projeto — a água quente fica em ESPERA TAMPONADA; prever aquecedor (a rede de AQ liga nele).", elementos: [q] });
n.pendencias.push({ chave: "hidromassagem.bomba", texto: "Hidromassagem " + q + ": potência, tensão e vazão da bomba integrada são da ficha do fabricante (não está no acervo) — informar para o circuito dedicado.", elementos: [q] });
n.pendencias.push({ chave: "hidromassagem.cotas", texto: "Hidromassagem " + q + ": altura dos pontos (BH da Tigre) e afastamento fria/quente (misturador de mesa, Deca) não são de ficha da banheira — conferir com o manual do modelo comprado.", elementos: [q] });
var v = t("el");
if (v) n.pontosForca.push({ famInst: q, conector: v.id, x: v.x, y: v.y, z: v.z, potW: null, dedicado: true, motivo: "bomba da hidromassagem (circuito próprio; potência = ficha do fabricante)" });
});
return n;
}
var i = { conferir: h, temFonteAQ: g, FAM: f };
a.HidBanheira = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
