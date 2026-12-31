/*RA:0ca9e43ad9a714c6982a2feaeb17b64d:3cc88391fd0c21974f8b719857fba6d3*/
(function (a) {
"use strict";
var b = "pranchaviva";
var c = "orcapro:pranchaviva:owner";
var d = {
titulo: "Prancha Viva",
subtitulo: "A prancha do projeto que abre o prédio no ponto tocado.",
itens: [
"Toque num ponto da planta, do corte ou da fachada: o modelo sai da folha e o 3D abre exatamente ali.",
"No 3D: o corte na cota da prancha com a alça para arrastar, as disciplinas liga/desliga e a trena.",
"Toque numa peça: nome, tipo, GUID — e o item do orçamento e a etapa do cronograma ligados a ela.",
"Volte para a prancha no mesmo ponto em que estava no 3D.",
"Mande para o celular do cliente pelo link e QR da obra, com as pranchas e a maquete em realidade aumentada."
],
incluidoNoBim: "Já inclusa no plano NativBIM do OrçaPRO, enquanto a licença estiver em dia.",
vendaFechada: "A venda do módulo abre em breve. Para usar agora, fale com a RA Engenharia."
};
function e(i) { i = Math.round((Number(i) || 0) * 100) / 100; return "R$ " + i.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function f() { return a.Modela && typeof a.Modela.tem === "function" ? a.Modela : null; }
function g() { try { return !!(a.localStorage && a.localStorage.getItem(c) === "1"); } catch (i) { return false; } }
var h = {
ID: b, OWNER: c, OFERTA: d,
estado: function () {
if (g()) return { liberado: true, motivo: "dono", teste: null };
var i = f(), j = null;
try { j = i && i.status ? i.status() : null; } catch (o) { j = null; }
var k = false; try { k = !!(i && i.tem(b)); } catch (o) { k = false; }
if (!k) return { liberado: false, motivo: "", teste: j ? j.teste : null, play: !!(j && j.play), teste1h: (j && j.vencidos1h && j.vencidos1h[b]) || "" };
var l = "compra", m = false;
try { var n = i._ler && i._ler().srv; m = !!(n && n.disciplinas && Number(n.disciplinas[b]) > Date.now()); } catch (o) {}
if (j && j.demo) l = "demo";
else if (!m && j && j.tudo) l = j.vitalicia ? "vitalicia" : "interno";
else if (!m && j && j.porTier && j.porTier[b]) l = "bim";
else if (!m && j && j.teste && j.teste.ativo) l = "teste";
else if (!m && j && j.teste1h && j.teste1h[b]) l = "teste-1h";
return { liberado: true, motivo: l, teste: j ? j.teste : null };
},
liberado: function () { return this.estado().liberado; },
guarda: function (i) {
var j = this.estado();
if (j.liberado) return { ok: true, motivo: j.motivo, acao: i || "" };
var k = j.teste || {};
return { ok: false, acao: i || "", motivo: "A " + d.titulo + " não está liberada nesta licença.", oferta: d, podeTestar: !!k.disponivel && !j.play, testeEncerrado: !!k.encerrado, teste1h: j.teste1h || "" };
},
iniciarTeste: function (i) { var j = f(); if (!j || !j.iniciarTeste) { if (i) i({ ok: false }); return false; } return j.iniciarTeste(i); },
planosAVenda: function (i) {
var j = (i && i.planos) || {};
return Object.keys(j).filter(function (k) { return /^modela_pranchaviva_/.test(k); }).map(function (k) { var l = j[k]; return { id: k, nome: l.nome, valor: l.valor, periodo: l.periodo, unico: !!l.unico, parcelasMax: l.parcelasMax, valorAVista: l.valorAVista, descontoAVista: l.descontoAVista }; });
},
textoPlano: function (i) {
if (!i) return "";
var j = (i.nome || "Prancha Viva") + " — " + e(i.valor) + (i.periodo ? " · " + i.periodo : "");
var k = Number(i.parcelasMax) || 0;
if (k > 1) j += " · até " + k + "× de " + e(Number(i.valor) / k) + " no cartão";
if (Number(i.valorAVista) > 0 && Number(i.valorAVista) < Number(i.valor)) j += (k > 1 ? " ou " : " · ") + e(i.valorAVista) + " à vista";
return j;
}
};
a.PranchaVivaModulo = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
