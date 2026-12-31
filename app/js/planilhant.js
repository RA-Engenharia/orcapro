/*RA:1e1cbb6f5bf9eb0ce083b6686a7f35bc:8346aa702f515f8148afa9641751f828*/
(function (a) {
"use strict";
var b = 12;
function c(k) { return Util.esc(k); }
function d(k) { return (typeof Icones !== "undefined") ? Icones.get(k, 16, "margin-right:0") : ""; }
function e(k, l, m, n, o) {
return '<button type="button" class="nt-bt' + (o ? " " + o : "") + '" ' + m + ' title="' + c(n || l) + '">' +
d(k) + '<span>' + c(l) + '</span></button>';
}
function f(k, l) { var m = ""; for (var n = 0; n < k; n++) m += '<td' + (l ? ' class="' + l + '"' : '') + '></td>'; return m; }
function g(k) { return Util.fmtNum(k, 2) + "%"; }
function h(k, l, m) {
var n = c(k) + "|" + c(l || "") + "|" + c(m || "");
return e("mais", "Composição", 'data-acao="lr-abrir" data-lr="' + n + '|composicao"', "Lançar uma COMPOSIÇÃO " + (m ? "logo abaixo deste item" : "nesta " + (l ? "sub etapa" : "etapa")) + ": a busca abre aqui na planilha") +
e("estoque", "Insumo", 'data-acao="lr-abrir" data-lr="' + n + '|insumo"', "Lançar um INSUMO " + (m ? "logo abaixo deste item" : "nesta " + (l ? "sub etapa" : "etapa")) + ": a busca abre aqui na planilha");
}
var i = {
COLS: b,
peso: function (k, l) { return l > 0 ? Util.num(k) / l * 100 : 0; },
tabela: function (k, l, m) {
m = m || {};
var n = m.sel || {}, o = m.foco || "", p = m.abcDe || null, q = m.abcModo || "";
var r = m.licAv || null, s = !!m.anAtivo, t = m.anAbertos || {};
var u = m.recolhida || function () { return false; };
var v = m.travado || function () { return false; };
var w = m.insSemPreco || function () { return false; };
var x = (m.lanc && typeof LancRapido !== "undefined") ? m.lanc : null, y = m.lancChips || [];
function z(L, M) { return LancRapido.linhaHtml(x, y, b, L, M); }
var A = 0, B = {}, C = {}, D = {};
l.linhas.forEach(function (L) {
A += Util.num(L.precoTotal);
B[L.etapaIdx + "|" + L.itemIdx] = L;
C[L.etapaIdx] = (C[L.etapaIdx] || 0) + L.precoTotal;
});
Util.arr(l.grupos).forEach(function (L) { D[L.subEtapaId] = L; });
var E = l.linhas.length, F = 0;
for (var G in n) if (n[G]) F++;
var H = E > 0 && F >= E;
var I = '<table class="tbl tbl-nt"><thead><tr>' +
'<th class="nt-c-chk"><input type="checkbox" data-acao="pl-nt-todos"' + (H ? " checked" : "") + ' aria-label="Selecionar todos os itens" title="Selecionar todos os itens"></th>' +
'<th class="nt-c-grip">#</th><th class="nt-c-item">Item</th><th class="nt-c-banco">Banco</th><th class="nt-c-cod">Código</th>' +
'<th class="nt-c-desc">Descrição</th><th class="num nt-c-q">Quant.</th><th class="nt-c-und">Und</th><th class="num nt-c-vu">V. unit</th>' +
'<th class="num nt-c-vb" title="Preço unitário com o BDI do orçamento (' + c(Util.fmtPct(l.pct)) + ')' + (l.bdiNoPU ? '' : '. Neste orçamento o BDI incide sobre o preço final: o unitário sai a custo e o BDI entra no total global') + '">V. unit (BDI)</th>' +
'<th class="num nt-c-tot">Total</th><th class="num nt-c-peso">Peso</th></tr></thead><tbody>';
var J = k.etapas.length;
k.etapas.forEach(function (L, M) {
if (o && L.id !== o) return;
var N = u(L.id);
var O = Arred.valor(C[M] || 0, l.modo);
var P = (L.itens || []).length;
var Q = (typeof Licitacao !== "undefined" && Licitacao.ehEtapaIdentificados && Licitacao.ehEtapaIdentificados(L));
var R = h(L.id, "", "") +
e("camadas", "Sub-etapa", 'data-add-sub="' + L.id + '"', "Dividir esta etapa em sub etapas (ex.: 1.1 Canteiro de Obras)") +
e("editar", "Renomear", 'data-edit-etapa="' + L.id + '"', "Renomear etapa") +
e("estrela", L.opcional ? "Incluir" : "Adicional", 'data-opc-etapa="' + L.id + '"', L.opcional ? "Voltar a ser parte do valor fechado da proposta" : "Marcar como ADICIONAL: na proposta esta etapa sai fora do total, como um opcional", L.opcional ? "on" : "") +
e("elevar", "Subir", 'data-mover-etapa="' + L.id + '|-1"' + (M === 0 ? " disabled" : ""), "Subir etapa") +
e("baixar", "Descer", 'data-mover-etapa="' + L.id + '|1"' + (M === J - 1 ? " disabled" : ""), "Descer etapa") +
e("lixeira", "Excluir", 'data-del-etapa="' + L.id + '"', "Remover etapa", "perigo");
I += '<tr class="etapa-row nt-etapa' + (Q ? " etapa-ident" : "") + '">' +
'<td></td><td class="nt-c-grip"></td>' +
'<td class="nt-c-item" data-toggle-etapa="' + L.id + '">' + (M + 1) + '</td><td></td><td></td>' +
'<td class="nt-c-desc"><span class="nt-nome" data-toggle-etapa="' + L.id + '" title="' + (N ? "Expandir" : "Recolher") + ' esta etapa">' +
'<span class="nt-chev" data-chevron-etapa="' + L.id + '">' + (N ? "▸" : "▾") + '</span>' + c(L.nome) +
' <small>(' + P + (P === 1 ? " item" : " itens") + ')</small></span>' +
(Q ? ' <span class="pill ident-edital">fora da planilha do órgão</span>' : '') +
(L.opcional ? ' <span class="pill nt-adic" title="Na proposta esta etapa sai como adicional, fora do valor total">adicional</span>' : '') +
'<div class="nt-barra nt-barra-toque">' + R + '</div></td>' +
f(3) + '<td class="nt-c-vb nt-c-acoes"><div class="nt-barra nt-barra-mouse">' + R + '</div></td>' +
'<td class="num nt-c-tot">' + Util.fmtMoeda(O) + '</td><td class="num nt-c-peso">' + g(i.peso(O, A)) + '</td></tr>';
var S = Orcamento.subEtapas(L), T = {}, U = {}, V = [], W = {};
var X = 0;
(L.itens || []).forEach(function (Z, _) { T[Z.id] = _; });
S.forEach(function (Z) { U[Z.id] = true; W[Z.id] = []; });
(L.itens || []).forEach(function (Z) {
var _ = (Z.subEtapaId && U[Z.subEtapaId]) ? Z.subEtapaId : "";
if (_) W[_].push(Z); else V.push(Z);
});
function Y(Z, _) {
var $ = T[Z.id], aa = B[M + "|" + $] || { custoTotal: 0, precoTotal: 0, precoUnit: 0, numero: "" };
var ba = UI._fonteItem(Z), ca = !!(Z.codigo && Z.codigo !== "—");
var da = ca && (ba.ehSinapi || ba.ehPropriaDet || ba.ehBaseAna);
var ea = _ ? (_ + " " + L.id) : L.id;
var fa = N || (_ && u(_));
var ga = p ? p[Z.id] : "", ha = q === "A" && ga !== "A";
var ia = L.id + "|" + Z.id, ja = !!n[ia];
var ka = v(Z);
var la = !(Util.num(Z.custoUnitario) > 0) || w(Z);
var ma = ba.fonte === "PROPRIO" ? "Próprio" : (Orcamento.ehSinapi(ba.fonte) ? "SINAPI" : ba.rotuloFonte);
var na =
(la ? e("ia", "Compor IA", 'data-acao="item-compor-ia" data-item="' + ia + '"', "Gera a composição deste item com a IA: insumos, coeficientes e o preço das bases", "ok") : "") +
(Z.vaga === true
? e("mais", "Preencher", 'data-acao="vaga-preencher" data-item="' + ia + '"', "Busca o item na base e ocupa esta vaga, no mesmo lugar e com o mesmo número", "ok")
: h(L.id, _, Z.id)) +
(da ? e("camadas", "Analítico", 'data-ver-insumos="' + c(Z.codigo) + '" data-vi-item="' + ia + '"' + ba.attrBase, "Analítico do item: os insumos e coeficientes desta composição — ver e ajustar") : "") +
e("nota", Z.qtdPendente ? "Calcular" : "Memória", 'data-memoria="' + ia + '"', Z.qtdPendente ? "CALCULAR A QUANTIDADE — descreva o serviço e o agente monta a conta" : "Memória de cálculo do quantitativo (Lei 14.133)", (Z.memoriaCalculo || Z.qtdPendente) ? "on" : "") +
(typeof OrcPrecosUI !== "undefined" && OrcPrecosUI.botaoHtml(L.id, Z) ? e("dinheiro", "Cotação", 'data-acao="orcprec-cotar" data-item="' + ia + '"', "Há preço de fornecedor (cotação ou catálogo) para este item. Escolha qual usar no lugar do preço da base.") : "") +
(s ? e("tabela", t[Z.id] ? "Fechar" : "Abrir", 'data-acao="pl-an-item" data-item="' + ia + '" aria-pressed="' + (t[Z.id] ? "true" : "false") + '"', (t[Z.id] ? "Fechar" : "Abrir") + " o analítico deste item na planilha") : "") +
(ka ? '<span class="nt-trava" title="Item da planilha do órgão: não pode ser duplicado nem removido no modo licitação.">' + d("cadeado") + '<span>Do órgão</span></span>'
: e("copiar", "Duplicar", 'data-acao="pl-nt-dup" data-item="' + ia + '"', "Duplicar este item logo abaixo") +
e("lixeira", "Excluir", 'data-del-item="' + ia + '"', "Remover item", "perigo"));
var oa =
(typeof MorUI !== "undefined" ? MorUI.marcaItem(L, Z) : "") +
(Z.identificadoEdital && Z.aCompor ? ' <span class="pill ident-edital" title="Item identificado no edital, fora da planilha do órgão.">a compor · edital</span>' : "") +
(Z.vaga === true ? ' <span class="pill vaga-pill" title="' + c(Z.vagaMotivo || "item não lido") + '">vaga do órgão</span>' : "") +
(Z.modoCusto && Z.modoCusto !== "total" && Orcamento.MODOS_CUSTO[Z.modoCusto] ? ' <span class="pill nt-modo" title="' + c(Orcamento.MODOS_CUSTO[Z.modoCusto].ajuda) + '">' + c(Orcamento.MODOS_CUSTO[Z.modoCusto].curto) + '</span>' : "") +
(r && r.porItem && r.porItem[Z.id] ? ' <span class="pill lic-alerta" title="Preço unitário com BDI acima da referência do órgão. Não bloqueia; confira.">acima do órgão</span>' : "");
var pa = '<tr class="lin nt-lin' + (ha ? "" : (X++ % 2 ? " nt-par" : "")) + (fa ? " oculta" : "") + (ha ? " abc-fora" : "") + (ja ? " lin-sel" : "") + (Z.vaga === true ? " lin-vaga" : "") + '" data-etapa-linhas="' + ea + '" data-sel="' + ia + '">' +
'<td class="nt-c-chk"><input type="checkbox" data-acao="pl-nt-sel" data-item="' + ia + '"' + (ja ? " checked" : "") + ' aria-label="Selecionar o item ' + c(aa.numero) + '"></td>' +
'<td class="nt-c-grip">' + (ka ? '' : '<span class="nt-grip" draggable="true" data-nt-arrasta="' + ia + '" title="Arraste para mudar a ordem dentro da etapa">⠇⠇</span>') + '</td>' +
'<td class="nt-c-item num-item" title="Clique para selecionar a linha. Ctrl ou Shift + clique seleciona várias.">' + c(aa.numero || Orcamento.itemNumero(M, $)) +
(ga ? '<span class="abc-marca abc-' + ga.toLowerCase() + '">' + ga + '</span>' : "") + '</td>' +
'<td class="nt-c-banco"><span class="nt-banco ' + ba.pillCls + '"' + (ba.fonte === "PROPRIO" ? ' title="Item sem base oficial: preço e composição são da empresa (ou do órgão, sem base informada)"' : "") + '>' + c(ma) + '</span>' +
(Z.desonerado === true ? '<span class="nt-des" title="SINAPI — encargos COM desoneração">des.</span>' : "") + '</td>' +
'<td class="nt-c-cod">' + (ca
? '<span class="nt-cod' + (da ? ' cod-click" data-ver-insumos="' + c(Z.codigo) + '" data-vi-item="' + ia + '"' + ba.attrBase + ' title="Clique para abrir o analítico do item"' : '"') + '>' + c(Z.codigo) + '</span>'
: '<span class="nt-cod">—</span>') + '</td>' +
'<td class="nt-c-desc" title="' + c(Z.descricao) + '"><span class="nt-txt">' + c(Z.descricao) + '</span>' + oa + '<div class="nt-barra">' + na + '</div></td>' +
'<td class="num nt-c-q"><input class="cell nt-cell' + (Z.qtdPendente ? " cell-erro" : "") + '" data-edit="quantidade" data-eta="' + L.id + '" data-itm="' + Z.id + '" value="' + (Z.qtdPendente ? "" : Util.fmtNum(Z.quantidade, 2)) + '"' +
(ka ? ' readonly title="Item do órgão: quantidade travada no modo licitação (o preço é editável)."' : "") +
(Z.qtdPendente ? ' placeholder="pendente" title="QUANTIDADE PENDENTE — este item não está somando no total."' : "") + '></td>' +
'<td class="nt-c-und">' + c(Util.unidadeDe(Z.unidade, k)) + '</td>' +
'<td class="num nt-c-vu"><input class="cell nt-cell' + (Util.num(Z.custoUnitario) > 0 ? "" : " cell-erro") + '" data-edit="custoUnitario" data-eta="' + L.id + '" data-itm="' + Z.id + '" value="' + Util.fmtNum(Z.custoUnitario, 2) + '"' +
(Util.num(Z.custoUnitario) > 0 ? "" : ' title="SEM PREÇO — informe o custo unitário."') + '>' + UI._seloAjuste(L.id, Z) +
(typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.seloHtml(L.id, Z) : "") + '</td>' +
'<td class="num nt-c-vb">' + Util.fmtNum(aa.precoUnit, 2) + '</td>' +
'<td class="num nt-c-tot">' + Util.fmtMoeda(aa.precoTotal) + '</td>' +
'<td class="num nt-c-peso">' + g(i.peso(aa.precoTotal, A)) + '</td></tr>';
if (ba.ehSinapi && UI._insumosSemPrecoDe) {
var qa = UI._insumosSemPrecoDe(Z.codigo);
if (qa > 0) pa += '<tr class="tr-aviso-insumo' + (fa ? " oculta" : "") + (ha ? " abc-fora" : "") + '" data-etapa-linhas="' + ea + '"><td colspan="' + b + '">' + UI._avisoInsumoHtml(Z.codigo, qa) + '</td></tr>';
}
if (s && t[Z.id]) pa += '<tr class="tr-analitico-inline' + (fa ? " oculta" : "") + (ha ? " abc-fora" : "") + '" data-etapa-linhas="' + ea + '"><td colspan="' + b + '">' + UI.renderAnaliticoItem(Z) + '</td></tr>';
if (x && LancRapido.mostraApos(x, "item", Z.id, L.id)) pa += z(ea, fa);
return pa;
}
X = 0;
V.forEach(function (Z) { I += Y(Z, ""); });
if (x && LancRapido.mostraApos(x, "fim", L.id)) I += z(L.id, N);
S.forEach(function (Z, _) {
var $ = D[Z.id] || { numero: "", precoTotal: 0, qtdItens: 0 };
var aa = u(Z.id), ba = W[Z.id] || [];
var ca = h(L.id, Z.id, "") +
e("editar", "Renomear", 'data-edit-sub="' + L.id + '|' + Z.id + '"', "Renomear sub etapa") +
e("elevar", "Subir", 'data-mover-sub="' + L.id + '|' + Z.id + '|-1"' + (_ === 0 ? " disabled" : ""), "Subir sub etapa") +
e("baixar", "Descer", 'data-mover-sub="' + L.id + '|' + Z.id + '|1"' + (_ === S.length - 1 ? " disabled" : ""), "Descer sub etapa") +
e("lixeira", "Excluir", 'data-del-sub="' + L.id + '|' + Z.id + '"', "Remover sub etapa (os itens voltam para a etapa)", "perigo");
I += '<tr class="etapa-row subetapa nt-sub' + (N ? " oculta" : "") + '" data-etapa-linhas="' + L.id + '">' +
'<td></td><td class="nt-c-grip"></td><td class="nt-c-item" data-toggle-etapa="' + Z.id + '">' + ($.numero ? c($.numero) : '<span title="Recebe o número assim que tiver o primeiro item">—</span>') + '</td><td></td><td></td>' +
'<td class="nt-c-desc"><span class="nt-nome" data-toggle-etapa="' + Z.id + '" title="' + (aa ? "Expandir" : "Recolher") + ' esta sub etapa">' +
'<span class="nt-chev" data-chevron-etapa="' + Z.id + '">' + (aa ? "▸" : "▾") + '</span>' + c(Z.nome) +
' <small>(' + $.qtdItens + ($.qtdItens === 1 ? " item" : " itens") + ')</small></span><div class="nt-barra nt-barra-toque">' + ca + '</div></td>' +
f(3) + '<td class="nt-c-vb nt-c-acoes"><div class="nt-barra nt-barra-mouse">' + ca + '</div></td>' +
'<td class="num nt-c-tot">' + Util.fmtMoeda($.precoTotal) + '</td><td class="num nt-c-peso">' + g(i.peso($.precoTotal, A)) + '</td></tr>';
if (!ba.length) I += '<tr data-etapa-linhas="' + Z.id + ' ' + L.id + '"' + ((N || aa) ? ' class="oculta"' : "") + '><td colspan="' + b + '" class="nt-vazia">Sub etapa ainda sem itens — use <b>Composição</b> ou <b>Insumo</b> na barra da linha acima.</td></tr>';
X = 0;
ba.forEach(function (da) { I += Y(da, Z.id); });
if (x && LancRapido.mostraApos(x, "sub", Z.id, L.id)) I += z(Z.id + " " + L.id, N || aa);
});
});
var K = (typeof Orcamento !== "undefined" && Orcamento.avisoTotalParcial) ? Orcamento.avisoTotalParcial(k) : "";
I += '</tbody><tfoot><tr class="nt-total"><td colspan="' + b + '"><div class="nt-totais">' +
'<div class="nt-tq">' + l.qtdItens + (l.qtdItens === 1 ? " item" : " itens") + " em " + l.qtdEtapas + (l.qtdEtapas === 1 ? " etapa" : " etapas") + (K ? ' <b style="color:var(--perigo,#b42318)">' + c(K) + '</b>' : "") + '</div>' +
'<div class="nt-tl"><span>Custo total:</span><b>' + Util.fmtMoeda(l.custoDireto) + '</b></div>' +
'<div class="nt-tl nt-tl-bdi"><span>BDI (' + c(Util.fmtPct(l.pct)) + ')' + (l.bdiNoPU ? '' : ' no preço final') + ':</span><b>' + Util.fmtMoeda(l.bdiValor) + '</b></div>' +
'<div class="nt-tg"><span>' + (K ? "Total parcial:" : "Total global:") + '</span><b>' + Util.fmtMoeda(l.precoVenda) + '</b></div>' +
'</div></td></tr></tfoot></table>';
return I;
},
planoArraste: function (k, l, m) {
var n = String(k || "").split("|"), o = String(l || "").split("|");
if (n.length !== 2 || o.length !== 2 || !n[1] || !o[1]) return { ok: false, motivo: "linha inválida" };
if (n[0] !== o[0]) return { ok: false, motivo: "outra etapa" };
if (n[1] === o[1]) return { ok: false, motivo: "mesma linha" };
return { ok: true, etapaId: n[0], itemId: n[1], alvoId: o[1], antes: m === "cima" };
},
aplicarArraste: function (k, l) {
if (!l || !l.ok) return false;
Orcamento.inserirApos(k, l.etapaId, l.itemId, l.alvoId);
if (l.antes) Orcamento.inserirApos(k, l.etapaId, l.alvoId, l.itemId);
return true;
}
};
if (typeof document !== "undefined" && document.addEventListener) {
var j = "";
document.addEventListener("dragstart", function (k) {
var l = k.target && k.target.closest ? k.target.closest("[data-nt-arrasta]") : null;
if (!l) return;
j = l.getAttribute("data-nt-arrasta");
try { k.dataTransfer.effectAllowed = "move"; k.dataTransfer.setData("text/plain", j); } catch (n) {}
var m = l.closest("tr"); if (m) m.classList.add("nt-arrastando");
});
document.addEventListener("dragover", function (k) {
if (!j) return;
var l = k.target && k.target.closest ? k.target.closest("tr.nt-lin[data-sel]") : null;
if (!l) return;
k.preventDefault();
var m = l.getBoundingClientRect(), n = k.clientY < m.top + m.height / 2;
Array.prototype.forEach.call(document.querySelectorAll(".nt-alvo-cima,.nt-alvo-baixo"), function (o) { o.classList.remove("nt-alvo-cima", "nt-alvo-baixo"); });
l.classList.add(n ? "nt-alvo-cima" : "nt-alvo-baixo");
});
document.addEventListener("dragend", function () {
j = "";
Array.prototype.forEach.call(document.querySelectorAll(".nt-alvo-cima,.nt-alvo-baixo,.nt-arrastando"), function (k) { k.classList.remove("nt-alvo-cima", "nt-alvo-baixo", "nt-arrastando"); });
});
document.addEventListener("drop", function (k) {
if (!j) return;
var l = k.target && k.target.closest ? k.target.closest("tr.nt-lin[data-sel]") : null;
var m = j; j = "";
if (!l || typeof App === "undefined" || !App.orcAtual) return;
k.preventDefault();
var n = l.getBoundingClientRect();
var o = i.planoArraste(m, l.getAttribute("data-sel"), k.clientY < n.top + n.height / 2 ? "cima" : "baixo");
if (!o.ok) { if (o.motivo === "outra etapa" && typeof UI !== "undefined") UI.toast("Arraste dentro da mesma etapa. Para levar a outra etapa, selecione o item e use \"Mover\".", "erro"); return; }
i.aplicarArraste(App.orcAtual, o);
App.persistir(); App.render();
});
}
a.PlanilhaNT = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : this);
