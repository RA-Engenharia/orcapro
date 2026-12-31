/*RA:cb48d944675e4b6f15bf495fd9c6ad94:727bd500e84cdc42fe7ee8415b014ccc*/
(function (a) {
"use strict";
var b = "marmoraria";
var c = "orcapro:marmoraria:owner";
var d = {
titulo: "Módulo Marmoraria",
subtitulo: "Da parede à proposta: a bancada certa, o executivo pronto e o orçamento com os seus preços.",
itens: [
"Parede desenhada ou ambiente pelas medidas: a bancada encosta nela.",
"Bancada de banheiro e de cozinha: pedra, espessura, saia, rodabanca, borda, cuba e torneira — o tampo já sai com o furo ou o recorte pelo gabarito da cuba.",
"Executivo de marmoraria: planta da peça cotada a partir das bordas, vista frontal, detalhe da borda, plano de chapa e lista de peças, em PDF e DXF.",
"A sua tabela de preços: R$/m² por pedra, R$/m de cada acabamento, furo, recorte, cuba, mão-francesa, instalação, frete, perda de chapa, margem e desconto — importa e exporta planilha.",
"Orçamento na hora de modelar e a proposta em PDF com a sua marca, o executivo anexo, validade, prazo e condições de pagamento."
],
semOrcapro: "Não precisa do OrçaPRO: a licença do módulo abre só a área da marmoraria.",
vendaFechada: "A venda do módulo abre em breve. Para usar agora, fale com a RA Engenharia."
};
function e() { return a.Modela && typeof a.Modela.tem === "function" ? a.Modela : null; }
function f() { return a.Licenca || null; }
function g() { try { return !!(a.localStorage && a.localStorage.getItem(c) === "1"); } catch (i) { return false; } }
var h = {
ID: b, OWNER: c, OFERTA: d,
estado: function () {
if (g()) return { liberado: true, motivo: "dono", teste: null };
var i = e(), j = null;
try { j = i && i.status ? i.status() : null; } catch (o) { j = null; }
var k = false; try { k = !!(i && i.tem(b)); } catch (o) { k = false; }
if (!k) return { liberado: false, motivo: "", teste: j ? j.teste : null, play: !!(j && j.play), teste1h: (j && j.vencidos1h && j.vencidos1h[b]) || "" };
var l = "compra", m = false;
try { var n = i._ler && i._ler().srv; m = !!(n && n.disciplinas && Number(n.disciplinas[b]) > Date.now()); } catch (o) {}
if (j && j.demo) l = "demo";
else if (j && j.vitalicia) l = "vitalicia";
else if (j && j.tudo) l = "interno";
else if (!m && j && j.porTier && j.porTier[b]) l = "bim";
else if (!m && j && j.teste && j.teste.ativo) l = "teste";
else if (!m && j && j.teste1h && j.teste1h[b]) l = "teste-1h";
return { liberado: true, motivo: l, teste: j ? j.teste : null };
},
liberado: function () { return this.estado().liberado; },
guarda: function (i) {
var j = this.estado();
if (j.liberado) return { ok: true, motivo: j.motivo };
var k = j.teste || {};
return { ok: false, acao: i || "", motivo: "O " + d.titulo + " não está liberado nesta licença.", oferta: d, podeTestar: !!k.disponivel && !j.play, testeEncerrado: !!k.encerrado, teste1h: j.teste1h || "" };
},
soMarmoraria: function () {
var i = f(), j = e();
try { if (!i || !i.soModela || !i.soModela()) return false; } catch (l) { return false; }
if (!this.liberado()) return false;
try {
var k = j ? j.status() : null;
if (!k || k.demo || k.vitalicia) return false;
return !Object.keys(k.compradas || {}).length;
} catch (l) { return false; }
},
iniciarTeste: function (i) { var j = e(); if (!j || !j.iniciarTeste) { if (i) i({ ok: false }); return false; } return j.iniciarTeste(i); },
planosAVenda: function (i) {
var j = (i && i.planos) || {};
return Object.keys(j).filter(function (k) { return /^modela_marmoraria_/.test(k); }).map(function (k) { var l = j[k]; return { id: k, nome: l.nome, valor: l.valor, periodo: l.periodo, unico: !!l.unico, parcelasMax: l.parcelasMax, valorAVista: l.valorAVista, descontoAVista: l.descontoAVista }; });
}
};
a.MarmModulo = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
