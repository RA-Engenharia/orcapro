/*RA:960fc41899e44939594a36785e165cfe:158a74669c8291044154127d5f324338*/
(function (a) {
"use strict";
var b = {
validar: function (f) {
var g = [];
if (!f.cliente || !Util.naoVazio(f.cliente.nome)) g.push("Requerente/Cliente");
if (Orcamento.totais(f).qtdItens < 1) g.push("Ao menos 1 item");
if (!Util.naoVazio(f.art)) g.push("ART/RRT (preencha em ⚙ Dados)");
var h = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : null;
if (!h || !Util.naoVazio(h.crea)) g.push("Registro CREA/CAU (preencha em ⚙ Empresa)");
if (!Util.naoVazio(f.dataVistoria)) g.push("Data da vistoria (preencha em ⚙ Dados)");
var i = Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(f) : [];
if (i.length) g.push("Quantidade em " + i.length + " item(ns) — use o botao Calcular na linha");
return { ok: g.length === 0, faltando: g };
},
_momateq: function (f) {
if (typeof Analitico === "undefined" || !Analitico.carregado) return null;
var g = 0, h = 0, i = 0;
var j = null;
try { j = (typeof Colunas !== "undefined" && typeof App !== "undefined" && App._colunasCtx) ? Colunas.categorias(f, null, App._colunasCtx(f)) : null; } catch (k) { j = null; }
Util.arr(f.etapas).forEach(function (k) {
Util.arr(k.itens).forEach(function (l) {
var m = j && j.porLinha ? j.porLinha[l.id] : null;
if (m && m.tem) { g += m.mo; h += m.mat; i += m.eq; return; }
var n = Util.num(l.quantidade) * Util.num(l.custoUnitario);
var o = Orcamento.ehSinapi(l.origem) ? Analitico.obter(l.codigo) : null;
var p = (typeof Orcamento !== "undefined" && Orcamento.repartirCusto)
? Orcamento.repartirCusto(l, n) : null;
if (p) {
g += p.mo; h += p.mat; i += p.eq;
} else if (o && o.custoUnitario > 0) {
g += n * ((o.custoMO || 0) / o.custoUnitario);
h += n * ((o.custoMAT || 0) / o.custoUnitario);
i += n * ((o.custoEQ || 0) / o.custoUnitario);
} else { h += n; }
});
});
return { mo: g, mat: h, eq: i, total: (g + h + i) || 1 };
},
gerarHTML: function (f, g) {
var h = Orcamento.totais(f);
var i = Orcamento.sintetico(f);
var j = CONFIG.marca;
var k = (typeof Empresa !== "undefined") ? Empresa.dados() : null;
var l = (k && k.nome) || (g && g.empresa) || "Sua Empresa";
var m = (typeof Empresa !== "undefined") ? Empresa.logoHTML(90) : '<div class="logo-ph">[LOGO ' + Util.esc(l) + ']</div>';
var n = new Date().toLocaleDateString("pt-BR");
var o = (f.obra && f.obra.local) ? f.obra.local : ((f.obra && f.obra.nome) || "—");
var p = f.bdi ? f.bdi.percentual : 0;
var q = this._momateq(f);
var r = [];
r.push('<section class="pg capa">' +
'<div class="capa-top">' + m + '</div>' +
'<div class="capa-mid"><div class="kicker">ANEXO TÉCNICO — ORÇAMENTO DE REPAROS</div>' +
'<h1>' + Util.esc(f.nome) + '</h1>' +
'<div class="capa-obra">' + Util.esc(f.obra && f.obra.nome ? f.obra.nome : "Imóvel periciado") + '</div></div>' +
'<div class="capa-info">' +
c("Requerente / Cliente", f.cliente.nome) +
c("Imóvel / Local", o) +
c("Orçamento nº", f.numero) +
c("Data da vistoria", Util.naoVazio(f.dataVistoria) ? f.dataVistoria : "[____]") +
c("Data de referência", n) +
c((Orcamento.basesUsadas(f).length > 1 ? "Bases de preços" : "Base de preços"), Orcamento.basesUsadasTexto(f)) +
((Orcamento.ressalvaBasesTexto && Orcamento.ressalvaBasesTexto(f))
? d("Ressalva", '<span style="color:#b45309">' + Util.esc(Orcamento.ressalvaBasesTexto(f)) + "</span>") : "") +
d("Valor total estimado", '<b style="color:var(--p-verde,#16a34a)">' + Util.fmtMoeda(h.precoVenda) + '</b>') +
'</div>' +
'<div class="capa-rod">' + Util.esc(l) + ' · Documento técnico de subsídio ao laudo pericial</div></section>');
r.push(e("1. Identificação",
'<div class="cols"><div><h3>Responsável Técnico</h3><p><b>' + Util.esc(l) + '</b>' +
(k && k.cnpj ? '<br>CNPJ: ' + Util.esc(k.cnpj) : '') + '<br>' +
Util.esc((k && k.responsavel) || '[Eng./Arq. Responsável]') + (k && k.titulo ? ' — ' + Util.esc(k.titulo) : '') + '<br>' +
'Registro ' + Util.esc((k && k.crea) || 'CREA/CAU nº [____]') +
(k && k.registroNacional ? '<br>Reg. Nacional: ' + Util.esc(k.registroNacional) : '') +
'<br>ART/RRT nº ' + (Util.naoVazio(f.art) ? '<b>' + Util.esc(f.art) + '</b>' : '[&nbsp;&nbsp;&nbsp;&nbsp;]') + '</p></div>' +
'<div><h3>Objeto Periciado</h3><p>Requerente: <b>' + Util.esc(f.cliente.nome) + '</b>' +
(f.cliente.doc ? '<br>' + Util.esc(f.cliente.doc) : '') +
'<br>Imóvel: ' + Util.esc(o) + '</p></div></div>'));
r.push(e("2. Objeto",
'<p>O presente documento constitui <b>anexo técnico</b> ao laudo de constatação de vícios e não conformidades construtivas, e tem por objeto apresentar o <b>orçamento detalhado dos serviços necessários à correção</b> dos vícios identificados no imóvel objeto da perícia.</p>' +
'<p>Os custos aqui apresentados destinam-se à quantificação do valor de reparo, servindo de subsídio técnico-financeiro à instrução do laudo, sem caráter de proposta comercial.</p>'));
r.push(e("3. Metodologia e Critérios de Orçamentação",
'<p>' + ((function () {
var H = Orcamento.basesUsadas(f);
if (H.length === 1 && H[0].fonte === "SINAPI") {
return 'Os preços foram compostos a partir do <b>Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil — SINAPI</b>, mantido pela Caixa Econômica Federal e pelo IBGE, na competência <b>' + Util.esc(f.competenciaSinapi || "—") + ' (' + Util.esc(f.uf || "—") + ')</b>, adotando-se:';
}
return 'Os preços foram compostos a partir das seguintes bases oficiais de referência de custos: <b>' + Util.esc(Orcamento.basesUsadasTexto(f)) + '</b>' + (H.some(function (I) { return I.fonte === "SINAPI"; }) ? ' (a SINAPI é mantida pela Caixa Econômica Federal e pelo IBGE)' : '') + ', adotando-se:';
})()) + '</p>' +
'<ul>' +
'<li>composições oficiais de custo unitário, com quebra de mão de obra, material e equipamento, em regime <b>' + Util.esc(Orcamento.regimeDe ? Orcamento.regimeDe(f) : (f.desonerado ? "desonerado" : "onerado")) + '</b>;</li>' +
'<li>itens sem correspondência direta nas bases adotadas, orçados por <b>cotação de mercado</b> ou composição própria, identificados na planilha;</li>' +
'<li><b>BDI</b> (Benefícios e Despesas Indiretas) de <b>' + Util.fmtPct(p) + '</b>, em conformidade com a metodologia do Acórdão <b>TCU nº 2.622/2013</b>;</li>' +
'<li>quantitativos apurados a partir do levantamento técnico realizado em vistoria <i>in loco</i>' + (Util.naoVazio(f.dataVistoria) ? ' em <b>' + Util.esc(f.dataVistoria) + '</b>' : '') + '.</li>' +
'</ul>' +
'<p>Aplicam-se, no que couber, as normas <b>ABNT NBR 13.752</b> (perícias de engenharia na construção civil) e demais normas técnicas vigentes.</p>'));
var s = i.map(function (H) {
return '<tr><td>' + Util.esc(H.codigo) + '</td><td>' + Util.esc(H.nome) + '</td>' +
'<td class="r">' + Util.fmtMoeda(H.custoDireto) + '</td>' +
'<td class="r">' + Util.fmtMoeda(H.precoVenda) + '</td>' +
'<td class="r">' + Util.fmtPct(H.peso, 1) + '</td></tr>';
}).join("");
r.push(e("4. Planilha Orçamentária Sintética",
'<table class="prop-tbl"><thead><tr><th>Etapa</th><th>Descrição</th><th class="r">Custo direto</th><th class="r">Com BDI</th><th class="r">Peso</th></tr></thead>' +
'<tbody>' + (s || '<tr><td colspan="5">—</td></tr>') + '</tbody>' +
'<tfoot><tr><td colspan="2">TOTAL</td><td class="r">' + Util.fmtMoeda(h.custoDireto) + '</td><td class="r">' + Util.fmtMoeda(h.precoVenda) + '</td><td class="r">100%</td></tr></tfoot></table>'));
var t = '', u = Orcamento.calcular(f), v = {}, w = {};
u.linhas.forEach(function (H) { v[H.etapaIdx + "|" + H.itemIdx] = H; });
Util.arr(u.grupos).forEach(function (H) { w[H.subEtapaId] = H; });
var x = typeof Colunas !== "undefined" && typeof UI !== "undefined" && UI._celulasRefLinha && UI._celulasCatLinha;
var y = x ? Colunas.layout(f) : { pubdi: false, cat: false, ref: false, nPre: 0, nPos: 0 };
var z = y.cat ? Colunas.categorias(f, u, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(f) : null) : null;
var A = y.ref ? Colunas.mapaReferencias(f, u) : {};
var B = function (H) { return String(H || "").replace(/class="num/g, 'class="r'); };
var C = 7 + y.nPre + y.nPos;
Util.arr(f.etapas).forEach(function (H, I) {
t += '<tr class="grp-lau"><td><b>' + (I + 1) + '</b></td><td colspan="' + (C - 1) + '"><b>' + Util.esc(H.nome) + '</b></td></tr>';
var J = null;
Util.arr(H.itens).forEach(function (K, L) {
var M = v[I + "|" + L] || { custoUnitario: 0, custoTotal: 0, numero: "" };
if ((M.subEtapaId || "") !== J) {
J = M.subEtapaId || "";
if (J) {
var N = w[J] || { numero: "", nome: "" };
t += '<tr class="grp-lau subetapa"><td style="padding-left:12px"><b>' + Util.esc(N.numero) + '</b></td><td colspan="' + (C - 1) + '" style="padding-left:12px">' + Util.esc(N.nome) + '</td></tr>';
}
}
t += '<tr><td><b>' + (M.numero || Orcamento.itemNumero(I, L)) + '</b></td><td>' + Util.esc(K.codigo) + '</td><td>' + Util.esc(K.descricao) + '</td>' +
'<td>' + Util.esc(Util.unidadeDe(K.unidade, f)) + '</td>' +
'<td class="r">' + Util.fmtNum(K.quantidade, 2) + '</td>' +
'<td class="r">' + Util.fmtMoeda(M.custoUnitario) + '</td>' +
(x ? B(UI._celulasRefLinha(f, M, y, A)) : '') +
'<td class="r">' + Util.fmtMoeda(M.custoTotal) + '</td>' +
(x ? B(UI._celulasCatLinha(y, z && z.porLinha[K.id])) : '') + '</tr>';
});
});
r.push(e("5. Planilha Orçamentária Analítica",
'<table class="prop-tbl" style="font-size:11px"><thead><tr><th>Item</th><th>Código</th><th>Descrição do serviço</th><th>Un</th><th class="r">Qtd</th><th class="r">Custo unit.</th>' +
(y.pubdi ? '<th class="r">Preço unit. c/ BDI</th>' : '') +
(y.ref ? '<th class="r">Preço ref.</th><th class="r">Dif. %</th>' : '') +
'<th class="r">Custo total</th>' +
(y.cat ? '<th class="r">Custo MO</th><th class="r">Custo MAT</th><th class="r">Custo EQ</th>' : '') + '</tr></thead>' +
'<tbody>' + t + '</tbody>' +
'<tfoot><tr><td colspan="' + (6 + y.nPre) + '">CUSTO DIRETO (sem BDI)</td><td class="r">' + Util.fmtMoeda(h.custoDireto) + '</td>' +
(x ? B(UI._celulasCatSub(y, z && z.total)) : '') + '</tr></tfoot></table>' +
(y.cat && z && z.total.sem ? '<p style="font-size:10.5px"><sup>*</sup> ' + z.total.sem + ' item(ns) sem discriminação MO/MAT/EQ fora dos subtotais; nada é rateado. ' + Util.esc(Colunas.textoCobertura(z.cobertura)) + ' (' + Util.esc(Colunas.textoMotivos(z.cobertura)) + ').</p>' : '')));
var D = (f.config && f.config.memorial) || null;
var E = !D || D.laudo !== false;
var F = '';
Util.arr(E ? f.etapas : []).forEach(function (H) {
Util.arr(H.itens).forEach(function (I) {
if (!Util.naoVazio(I.memoriaCalculo)) return;
F += '<tr><td>' + Util.esc(I.codigo) + '</td><td>' + Util.esc(I.descricao) + '</td>' +
'<td class="r">' + Util.fmtNum(I.quantidade, 2) + ' ' + Util.esc(Util.unidadeDe(I.unidade, f)) + '</td>' +
'<td>' + Util.esc(I.memoriaCalculo) + '</td></tr>';
});
});
if (F) {
r.push(e("5.1 Memória de Cálculo dos Quantitativos",
'<p>Justificativa dos quantitativos adotados, conforme levantamento técnico (art. 23 da Lei nº 14.133/2021):</p>' +
'<table class="prop-tbl" style="font-size:11px"><thead><tr><th>Código</th><th>Serviço</th><th class="r">Qtd</th><th>Memória de cálculo</th></tr></thead>' +
'<tbody>' + F + '</tbody></table>'));
}
var G = q ? ('<h3 style="margin-top:18px">Composição do custo</h3><table class="prop-tbl"><tbody>' +
'<tr><td>Mão de obra</td><td class="r">' + Util.fmtMoeda(q.mo) + '</td><td class="r">' + Util.fmtPct(q.mo / q.total * 100, 1) + '</td></tr>' +
'<tr><td>Material</td><td class="r">' + Util.fmtMoeda(q.mat) + '</td><td class="r">' + Util.fmtPct(q.mat / q.total * 100, 1) + '</td></tr>' +
'<tr><td>Equipamento</td><td class="r">' + Util.fmtMoeda(q.eq) + '</td><td class="r">' + Util.fmtPct(q.eq / q.total * 100, 1) + '</td></tr>' +
'</tbody></table>') : '';
r.push(e("6. Resumo Financeiro",
'<table class="prop-tbl"><tbody>' +
'<tr><td>Custo direto (sem BDI)</td><td class="r">' + Util.fmtMoeda(h.custoDireto) + '</td></tr>' +
'<tr><td>BDI (' + Util.fmtPct(p) + ')</td><td class="r">' + Util.fmtMoeda(h.bdiValor) + '</td></tr>' +
'</tbody><tfoot><tr><td>VALOR TOTAL ESTIMADO PARA REPAROS</td><td class="r">' + Util.fmtMoeda(h.precoVenda) + '</td></tr></tfoot></table>' + G));
r.push(e("7. Premissas e Considerações Técnicas",
'<ul>' +
'<li>Os preços referem-se às bases de referência adotadas (<b>' + Util.esc(Orcamento.basesUsadasTexto(f)) + '</b>) e estão sujeitos a reajuste conforme a data efetiva de execução;</li>' +
'<li>Os quantitativos decorrem do levantamento em vistoria e poderão ser confirmados em projeto executivo;</li>' +
'<li>O valor não inclui projetos complementares, taxas, licenças e serviços não identificáveis na vistoria;</li>' +
'<li>O BDI adotado reflete despesas indiretas, tributos e remuneração, conforme metodologia consagrada;</li>' +
'<li>Este orçamento tem finalidade técnico-pericial, não constituindo proposta comercial.</li>' +
'</ul>'));
r.push(e("8. Encerramento",
'<p>O presente orçamento foi elaborado segundo critérios técnicos e preços oficiais de referência, constituindo subsídio à quantificação dos custos necessários à correção dos vícios construtivos constatados na perícia.</p>' +
'<div class="assinaturas" style="margin-top:54px"><div class="assin"><div class="linha-assin"></div>' +
Util.esc((k && k.responsavel) || l) + '<br><span>' + Util.esc(l) + ' — ' +
Util.esc((k && k.crea) || 'CREA/CAU') + ' · ART/RRT nº ' + (Util.naoVazio(f.art) ? Util.esc(f.art) : '[&nbsp;&nbsp;&nbsp;]') + '</span></div></div>' +
'<p class="nota mt">' + Util.esc(o) + ', ' + n + '.</p>'));
return r.join("");
}
};
function c(f, g) { return '<div class="ci-row"><span>' + Util.esc(f) + '</span><b>' + Util.esc(g) + '</b></div>'; }
function d(f, g) { return '<div class="ci-row"><span>' + Util.esc(f) + '</span><b>' + g + '</b></div>'; }
function e(f, g) {
var h = typeof Empresa !== "undefined";
var i = h && Empresa.marcaDaguaTexto ? Empresa.marcaDaguaTexto() : "";
var j = ((h && Empresa.nomeDoc && Empresa.nomeDoc()) || "") + " · Anexo técnico de orçamento";
var k = h && Empresa.creditoTexto ? Empresa.creditoTexto() : "";
if (k) j += " · " + k;
return '<section class="pg interna">' + (i ? '<div class="wm">' + Util.esc(i) + '</div>' : '') +
'<h2 class="pg-tit">' + Util.esc(f) + '</h2>' + g +
'<div class="pg-rod">' + Util.esc(j.replace(/^ · /, "")) + '</div></section>';
}
a.Laudo = b;
})(window);
