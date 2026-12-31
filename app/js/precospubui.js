/*RA:deb9ec708c87ca72858a72300f7b7bfd:e8fa981bf20ec55e55df90d8c14bd751*/
(function (a) {
"use strict";
var b = a.PrecosPub;
if (!b) return;
var c = "orcapro:precospub:regra";
function d(G) { return G == null ? "" : String(G); }
function e(G) { return d(G).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(G) { return a.document ? a.document.getElementById(G) : null; }
function g(G) { var H = f(G); return H ? d(H.value).replace(/^\s+|\s+$/g, "") : ""; }
function h(G) { return (G < 10 ? "0" : "") + G; }
function i(G) { return G.getFullYear() + "-" + h(G.getMonth() + 1) + "-" + h(G.getDate()); }
function j(G) { var H = d(G).replace(/[^0-9.,]/g, ""); if (H.indexOf(",") >= 0) H = H.replace(/\./g, "").replace(",", "."); var I = parseFloat(H); return isFinite(I) ? I : NaN; }
function k(G) { return Object.prototype.toString.call(G) === "[object Array]" ? G : []; }
function l(G, H) { try { if (a.UI && a.UI.toast) a.UI.toast(G, H || "info"); } catch (I) {} }
function m() {
var G = { baixo: b.REGRA_PADRAO.baixo, alto: b.REGRA_PADRAO.alto, metodo: b.REGRA_PADRAO.metodo };
try { var H = JSON.parse(a.localStorage.getItem(c) || "null"); if (H && H.baixo >= 0 && H.alto > 0) { G.baixo = H.baixo; G.alto = H.alto; G.metodo = H.metodo || G.metodo; } } catch (I) {}
return G;
}
function n(G) { try { a.localStorage.setItem(c, JSON.stringify(G)); } catch (H) {} }
function o() {
var G = new Date(), H = new Date(G.getFullYear() - 1, G.getMonth(), G.getDate());
return { params: { q: "", uf: "", desde: i(H), ate: i(G), limite: 50 }, regra: m(), proc: "", obj: "", consulta: null, falha: "", visao: "mapa", ocupado: false, desmarcadas: {}, alvo: null };
}
var p = o();
function q() {
if (!f("pp-q")) return;
p.params.q = g("pp-q"); p.params.uf = g("pp-uf"); p.params.desde = g("pp-desde"); p.params.ate = g("pp-ate"); p.params.limite = parseInt(g("pp-limite"), 10) || 50;
p.proc = g("pp-proc"); p.obj = g("pp-obj");
var G = j(g("pp-baixo")), H = j(g("pp-alto"));
if (isFinite(G) && G >= 0) p.regra.baixo = G;
if (isFinite(H) && H > 0) p.regra.alto = H;
p.regra.metodo = g("pp-metodo") || p.regra.metodo;
}
function r() { return p.consulta ? b.montarPesquisa(p.consulta, p.regra, undefined, Object.keys(p.desmarcadas)) : null; }
function s() { try { if (a.App && a.App.render) a.App.render(); } catch (G) {} }
var t = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
function u(G) { return typeof G === "number" ? G.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
function v(G) { return b.brDeIso(G); }
function w(G) { return G ? '<a href="' + e(G) + '" target="_blank" rel="noopener">abrir</a>' : "—"; }
function x(G, H) {
return '<button type="button" class="btn sm' + (H ? "" : " ghost") + '" data-gacao="pp-marcar" data-k="' + e(b.chaveFonte(G)) + '" aria-pressed="' + (H ? "true" : "false") + '" title="' + (H ? "Tirar esta amostra do cálculo" : "Voltar com esta amostra") + '">' + (H ? "Usada" : "Tirada") + "</button>";
}
function y(G, H) {
var I = '<div style="overflow:auto;max-height:46vh"><table class="tbl" style="font-size:12px"><thead><tr>' + (H ? "" : "<th>Amostra</th>") + '<th>Descrição</th><th>Un.</th><th class="num">Valor unit.</th><th>Data</th><th>Órgão</th><th>Local</th><th>Fornecedor</th><th>Tipo</th><th>Fonte</th>' + (H ? "<th>Motivo</th>" : "") + "</tr></thead><tbody>";
G.forEach(function (J) {
var K = H ? J.item : J;
I += "<tr>" + (H ? "" : "<td>" + x(K, true) + "</td>") + "<td>" + e(K.descricao) + "</td><td>" + e(K.unidade) + '</td><td class="num">' + u(K.valor) + "</td><td>" + v(K.data) + "</td><td>" + e(K.orgao) + "</td><td>" + e(K.municipio ? K.municipio + "/" + K.uf : K.uf) + "</td><td>" + e(K.fornecedor) + "</td><td>" + e(K.tipo) + "</td><td>" + w(K.link) + "</td>" + (H ? "<td>" + e(J.motivo) + (J.manual ? " " + x(K, false) : "") + "</td>" : "") + "</tr>";
});
return I + "</tbody></table></div>";
}
function z(G) {
var H = '<div style="overflow:auto;max-height:46vh"><table class="tbl" style="font-size:12px"><thead><tr><th>Órgão gerenciador</th><th>Local</th><th>Descrição</th><th>Un.</th><th class="num">Valor unit.</th><th class="num">Qtd. registrada</th><th>Vigência</th><th>Fornecedor</th><th>Ata</th></tr></thead><tbody>';
G.forEach(function (I) {
H += "<tr><td>" + e(I.orgao) + "</td><td>" + e(I.municipio ? I.municipio + "/" + I.uf : I.uf) + "</td><td>" + e(I.descricao) + "</td><td>" + e(I.unidade) + '</td><td class="num">' + u(I.valor) + '</td><td class="num">' + (I.quantidade == null ? "—" : u(I.quantidade)) + "</td><td>até " + v(I.vigenteAte) +
(I.vigenciaPresumida ? ' <span class="muted" title="O serviço não informou o fim da vigência: presumida em 12 meses a partir da data da ata. Confira no link.">(presumida)</span>' : "") + "</td><td>" + e(I.fornecedor) + "</td><td>" + w(I.link) + "</td></tr>";
});
return H + "</tbody></table></div>";
}
function A() {
var G = a.Modulo, H = p.params, I = p.regra, J = r(), K = "";
K += G.aviso({ tom: "info", titulo: "Pesquisa de preços em contratações públicas (Lei 14.133/2021, art. 23, § 1º, II).",
texto: "Consulta o serviço público do CertamePRO: preços de atas e contratos de órgãos públicos, cada um com órgão, data e link. Nada é consultado ao abrir esta tela — só quando você clicar em Consultar. Os preços descartados e a regra usada saem no relatório." });
var L = '<div class="cpl-form" id="pp-form">' +
'<div class="field"><label>O que pesquisar</label><input id="pp-q" value="' + e(H.q) + '" placeholder="ex.: cimento Portland CP II 50 kg" style="min-width:260px"></div>' +
'<div class="field"><label>UF</label><select id="pp-uf"><option value="">todas</option>' + t.map(function (P) { return "<option" + (P === H.uf ? " selected" : "") + ">" + P + "</option>"; }).join("") + "</select></div>" +
'<div class="field"><label>De (data do contrato/ata)</label><input id="pp-desde" type="date" value="' + e(H.desde) + '"></div>' +
'<div class="field"><label>Até</label><input id="pp-ate" type="date" value="' + e(H.ate) + '"></div>' +
'<div class="field"><label>Até quantos preços</label><select id="pp-limite">' + [20, 50, 100].map(function (P) { return "<option" + (P === H.limite ? " selected" : "") + ">" + P + "</option>"; }).join("") + "</select></div></div>" +
'<div class="cpl-form"><div class="field"><label>Processo (para o relatório)</label><input id="pp-proc" value="' + e(p.proc) + '" placeholder="ex.: Pregão 12/2026"></div>' +
'<div class="field"><label>Objeto</label><input id="pp-obj" value="' + e(p.obj) + '" style="min-width:260px"></div></div>' +
'<h4 style="margin:12px 0 4px">Regra de descarte (outliers)</h4>' +
'<div class="cpl-form"><div class="field"><label>Descartar abaixo de (× a mediana)</label><input id="pp-baixo" inputmode="decimal" style="width:90px" value="' + e(d(I.baixo).replace(".", ",")) + '"></div>' +
'<div class="field"><label>Descartar acima de (× a mediana)</label><input id="pp-alto" inputmode="decimal" style="width:90px" value="' + e(d(I.alto).replace(".", ",")) + '"></div>' +
'<div class="field"><label>Preço de referência pela</label><select id="pp-metodo">' + [["mediana", "Mediana"], ["media", "Média"], ["menor", "Menor valor"]].map(function (P) { return "<option value=\"" + P[0] + "\"" + (P[0] === I.metodo ? " selected" : "") + ">" + P[1] + "</option>"; }).join("") + "</select></div></div>" +
'<p class="muted" style="font-size:12px;margin:2px 0 8px">Padrão: fora de 0,5× a 2× a mediana de todos os preços coletados, em uma única passada. A mediana é a base do art. 23; ajuste a faixa se o objeto pedir.</p>' +
'<div class="cpl-acoes"><button type="button" class="btn primary" data-gacao="pp-consultar"' + (p.ocupado ? " disabled" : "") + ">" + (p.ocupado ? "Consultando…" : "Consultar preços públicos") + "</button> " +
'<button type="button" class="btn" data-gacao="pp-atas"' + (p.ocupado ? " disabled" : "") + ' title="Consulta atas de registro de preços do banco e mostra as vigentes, com órgão gerenciador, valor e link do PNCP. Só consulta: não cria processo.">Procurar ata para aderir</button> ' +
(p.consulta ? '<button type="button" class="btn" data-gacao="pp-recalcular">Aplicar a regra de novo (sem nova consulta)</button>' : "") +
(p.ocupado ? ' <span class="muted" role="status" aria-live="polite">Consultando o banco de preços públicos… aguarde (até 25 s).</span>' : "") + "</div>";
if (p.alvo) L = '<p class="muted" style="font-size:12.5px;margin:0 0 8px">Pesquisa do item <b>' + e(p.alvo.item) + "</b> do processo — o termo veio da descrição do item; edite se precisar. Marque abaixo quais amostras entram e use «Usar no processo».</p>" + L;
K += G.secao({ titulo: "Consulta", corpoHtml: L });
if (p.falha) K += G.aviso({ tom: "alerta", titulo: "Não foi possível consultar agora.", texto: p.falha });
if (!J) return K;
var M = J.referencia.stats;
K += G.kpis([
{ rotulo: "Preços coletados", valor: String(J.itens.length), sub: "consulta de " + v(d(J.consultadoEm).slice(0, 10)) },
{ rotulo: "Usados / descartados", valor: J.mantidos.length + " / " + J.descartados.length, sub: (J.desmarcadas ? J.desmarcadas + " tirado(s) à mão; " : "") + "regra " + d(J.regra.baixo).replace(".", ",") + "× a " + d(J.regra.alto).replace(".", ",") + "× a mediana" },
{ rotulo: "Preço de referência (" + (J.referencia.metodo || "") + ")", valor: J.referencia.valor == null ? "—" : "R$ " + u(J.referencia.valor), sub: M.n ? "faixa R$ " + u(M.minimo) + " a R$ " + u(M.maximo) : "sem preços usados", tom: M.n ? "pos" : "alerta" }
]);
if (J.estatisticaServico && J.estatisticaServico.mediana != null && Math.abs(J.estatisticaServico.mediana - (J.medianaBase || 0)) > 0.02) {
K += G.aviso({ tom: "info", titulo: "A mediana do serviço difere da calculada aqui.", texto: "Serviço: R$ " + u(J.estatisticaServico.mediana) + " (n=" + d(J.estatisticaServico.n) + "). Aqui: R$ " + u(J.medianaBase) + " sobre os " + J.itens.length + " preços válidos recebidos. A regra de descarte usa a calculada aqui." });
}
if (J.invalidos) K += '<p class="muted" style="font-size:12px">' + J.invalidos + " registro(s) do serviço sem valor unitário utilizável foram ignorados.</p>";
var N = a.Modulo.abas([{ id: "mapa", rotulo: "Mapa de preços", ativa: p.visao === "mapa", attrs: 'data-gacao="pp-visao" data-v="mapa"' }, { id: "atas", rotulo: "Atas vigentes para adesão (carona)", ativa: p.visao === "atas", attrs: 'data-gacao="pp-visao" data-v="atas"' }]);
K += N;
if (p.visao === "atas") {
var O = b.atasVigentes(J.itens, i(new Date()));
K += G.aviso({ tom: "alerta", titulo: "Isto é uma lista de candidatas, não autorização de adesão.", texto: "A adesão (carona) exige previsão no edital da ata, vantajosidade comprovada, anuência do órgão gerenciador e do fornecedor e respeito aos limites do art. 86 da Lei 14.133/2021 e do regulamento do seu órgão. A vigência marcada «presumida» não veio do serviço: confira no link da ata." });
K += O.length ? z(O) : '<p class="muted">Nenhuma ata vigente entre os preços coletados.</p>';
} else {
K += J.mantidos.length ? y(J.mantidos, false) : '<p class="muted">Nenhum preço restou depois da regra de descarte.</p>';
if (J.descartados.length) K += '<details style="margin-top:8px"><summary><b>' + J.descartados.length + " preço(s) descartado(s)</b> — " + e(J.regraTexto) + "</summary>" + y(J.descartados, true) + "</details>";
}
K += '<div class="cpl-acoes" style="margin-top:10px"><button type="button" class="btn" data-gacao="pp-relatorio">Relatório da pesquisa (.html, para o processo)</button> <button type="button" class="btn" data-gacao="pp-xlsx">Mapa de preços (.xlsx)</button></div>';
K += '<p class="muted" style="font-size:12px">Fonte: serviço público do CertamePRO — <a href="' + e(J.url) + '" target="_blank" rel="noopener">' + e(J.url) + "</a>. Consultado em " + v(d(J.consultadoEm).slice(0, 10)) + (p.consulta.deCache ? " (guardado neste computador por até 1 h)" : "") + ".</p>";
return K;
}
function B(G) {
q(); n(p.regra);
if (p.ocupado) return;
p.ocupado = true; p.falha = ""; s();
b.consultar(p.params).then(function (H) {
p.ocupado = false;
if (H.ok) { H.params = { q: p.params.q, uf: p.params.uf, desde: p.params.desde, ate: p.params.ate, limite: p.params.limite }; p.consulta = H; p.falha = ""; p.visao = G || "mapa"; p.desmarcadas = {}; }
else p.falha = H.motivo || H.erro || "Falha desconhecida.";
s();
}, function (H) { p.ocupado = false; p.falha = "Falha inesperada na consulta (" + (H && H.message ? H.message : H) + "). O resto do CPLPRO segue funcionando."; s(); });
}
function C(G) {
G = G || {};
p.params.q = d(G.q); if (G.uf != null) p.params.uf = d(G.uf).toUpperCase();
p.alvo = G.item ? { proc: d(G.proc), item: d(G.item), unidade: d(G.unidade) } : null;
if (G.objeto != null) p.obj = d(G.objeto); if (G.processo != null) p.proc = d(G.processo);
p.consulta = null; p.falha = ""; p.visao = "mapa"; p.desmarcadas = {};
}
var D = {
"pp-consultar": function () { B("mapa"); },
"pp-atas": function () { B("atas"); },
"pp-marcar": function (G) {
q(); var H = G && G.k; if (!H) return;
if (p.desmarcadas[H]) delete p.desmarcadas[H]; else p.desmarcadas[H] = 1;
s();
},
"pp-recalcular": function () { q(); n(p.regra); s(); },
"pp-visao": function (G) { q(); p.visao = G && G.v === "atas" ? "atas" : "mapa"; s(); },
"pp-relatorio": function () {
q(); var G = r(); if (!G) { l("Consulte antes de gerar o relatório.", "erro"); return; }
var H = { processo: p.proc, objeto: p.obj }, I = "pesquisa-de-precos-" + d(G.consultadoEm).slice(0, 10) + ".html";
a.Util.baixar(I, b.relatorioHtml(G, H), "text/html;charset=utf-8");
l("Relatório gerado (" + I + "), com a data da consulta, a regra e os links.", "ok");
},
"pp-xlsx": function () {
q(); var G = r(); if (!G) { l("Consulte antes de gerar a planilha.", "erro"); return; }
var H = a.ExcelOrc; if (!H || !H.ensureExcelJS) { l("O gerador de Excel não carregou.", "erro"); return; }
H.ensureExcelJS(function () {
try {
var I = b.construirXlsx(a.ExcelJS, G);
I.xlsx.writeBuffer().then(function (J) {
a.Util.baixar("mapa-de-precos-" + d(G.consultadoEm).slice(0, 10) + ".xlsx", new Blob([J], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
l("Mapa de preços gerado.", "ok");
});
} catch (J) { l("Não consegui gerar a planilha: " + (J && J.message ? J.message : J), "erro"); }
});
}
};
if (a.Gestao && a.Gestao.registrarAcoes) a.Gestao.registrarAcoes("cplpro", D);
function E(G) {
var H = d(G).replace(/^\s*[\d.]+\s*[-–.]?\s*/, "").replace(/\s+/g, " ");
return H.split(" ").slice(0, 8).join(" ");
}
function F(G) {
var H = G && G.orcAtual, I = a.UI, J = a.Modulo;
if (!H || !I || !a.Orcamento) return;
var K = a.Orcamento.calcular(H).linhas.filter(function (U) { return U.item && !U.item.qtdPendente && (Number(U.precoUnit) > 0 || Number(U.custoUnitario) > 0); });
var L = m(), M = new Date(), N = i(new Date(M.getFullYear() - 1, M.getMonth(), M.getDate())), O = i(M);
var P = d(H.uf).toUpperCase();
var Q = K.slice(0, 300).map(function (U) {
var V = Number(U.precoUnit) > 0 ? Number(U.precoUnit) : Number(U.custoUnitario);
return '<tr data-pp-lin="' + e(U.itemId) + '" data-pu="' + V + '" data-un="' + e(U.unidade) + '"><td>' + e(U.numero) + '</td><td title="' + e(U.descricao) + '">' + e(d(U.descricao).slice(0, 55)) + "</td><td>" + e(U.unidade) + '</td><td class="num">' + u(V) + '</td><td><input data-pp-q="' + e(U.itemId) + '" value="' + e(E(U.descricao)) + '" style="width:200px"></td><td><button type="button" class="btn sm" data-pp-cmp="' + e(U.itemId) + '">Comparar</button></td><td data-pp-res="' + e(U.itemId) + '" style="font-size:12px"></td></tr>';
}).join("");
var R = '<p style="font-size:13px;margin-top:0">Compara o preço unitário do item com a <b>faixa praticada</b> em atas e contratos públicos (serviço do CertamePRO, último ano' + (P ? ", UF " + e(P) : "") + "). <b>Uma consulta por clique</b>; só itens com a mesma unidade entram. Descarte de outliers: " + d(L.baixo).replace(".", ",") + "× a " + d(L.alto).replace(".", ",") + "× a mediana.</p>" +
'<input id="pp-filtro" placeholder="filtrar itens…" style="width:100%;margin-bottom:6px">' +
'<div style="overflow:auto;max-height:54vh"><table class="tbl" style="font-size:12px"><thead><tr><th>Nº</th><th>Item</th><th>Un.</th><th class="num">Preço unit.</th><th>Termo da busca</th><th></th><th>Resultado</th></tr></thead><tbody>' + Q + "</tbody></table></div>" +
(K.length > 300 ? '<p class="muted">Mostrando os 300 primeiros de ' + K.length + " itens — use o filtro do orçamento para os demais.</p>" : "");
I.modal("Comparar com preços públicos", R, [{ texto: "Fechar", classe: "ghost", onClick: function () { I.fecharModal(); } }]);
var S = f("modal-bg"); if (!S) return;
var T = f("pp-filtro");
if (T) T.addEventListener("input", function () {
var U = d(T.value).toLowerCase(), V = S.querySelectorAll("tr[data-pp-lin]"), W;
for (W = 0; W < V.length; W++) V[W].style.display = !U || V[W].textContent.toLowerCase().indexOf(U) >= 0 || d(V[W].querySelector("input").value).toLowerCase().indexOf(U) >= 0 ? "" : "none";
});
S.addEventListener("click", function (U) {
var V = U.target && U.target.closest ? U.target.closest("[data-pp-cmp]") : null; if (!V || V.disabled) return;
var W = V.getAttribute("data-pp-cmp"), X = V.closest("tr"), Y = X.querySelector("[data-pp-res]"), Z = d(X.querySelector("[data-pp-q]").value).replace(/^\s+|\s+$/g, "");
var _ = Number(X.getAttribute("data-pu")), $ = X.getAttribute("data-un");
V.disabled = true; Y.textContent = "Consultando…";
b.consultar({ q: Z, uf: P, desde: N, ate: O, limite: 50 }).then(function (aa) {
V.disabled = false;
if (!aa.ok) { Y.innerHTML = '<span style="color:#b45309">' + e(aa.motivo || aa.erro) + "</span>"; return; }
var ba = b.filtrar(aa.itens, { unidade: $ }), ca = b.montarPesquisa({ itens: ba, params: { q: Z, uf: P, desde: N, ate: O }, url: aa.url, consultadoEm: aa.consultadoEm, invalidos: aa.invalidos }, L);
var da = b.comparar(_, ca);
if (!da.ok) { Y.innerHTML = '<span style="color:#b45309">' + e(da.erro) + (aa.itens.length && !ba.length ? " Havia " + aa.itens.length + " preço(s), nenhum na unidade «" + e($) + "»." : "") + "</span>"; return; }
var ea = ca.mantidos.slice(0, 5).map(function (fa) { return e(fa.orgao) + " " + v(fa.data) + " R$ " + u(fa.valor) + " " + w(fa.link); }).join("<br>");
Y.innerHTML = '<span style="color:' + (da.alerta ? "#b91c1c" : "#166534") + '"><b>' + (da.alerta ? "⚠ " : "✔ ") + e(da.texto) + "</b></span> <span class=\"muted\">(" + da.n + " preços" + (ba.length < aa.itens.length ? ", só unidade " + e($) : "") + ")</span>" +
'<details><summary>fontes</summary>' + ea + '<br><span class="muted">consulta em ' + v(d(aa.consultadoEm).slice(0, 10)) + "</span></details>";
});
});
}
a.PrecosPubUI = { termoDoItem: function (G) { return E(G); }, prepararItem: C, consultarAgora: B, alvo: function () { return p.alvo; }, html: A, pesquisa: function () { q(); return r(); }, abrirOrcamento: F, _estado: function () { return p; }, _reset: function () { p = o(); } };
if (typeof module !== "undefined" && module.exports) module.exports = a.PrecosPubUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
