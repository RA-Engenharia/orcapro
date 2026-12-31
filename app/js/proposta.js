/*RA:f30e6c19dcb21e187e047dc2018913af:6d78c8ca528288e5681e080163cf6a99*/
(function (a) {
"use strict";
var b = {
validar: function (m) {
var n = [], o = [];
var p = function (w, x) { n.push(w); o.push({ texto: w, alvo: x }); };
if (m.preliminar === true) p("Orçamento PRELIMINAR — NÃO ATENDE (a estrutura de madeira não fecha): recalcule até atender e lance um orçamento novo; o marcador vale mesmo que o orçamento seja renomeado", "itens");
if (!m.cliente || !Util.naoVazio(m.cliente.nome)) p("Cliente vinculado", "cliente");
var q = Orcamento.totais(m);
if (q.qtdItens < 1) p("Ao menos 1 item no escopo", "itens");
var r = Orcamento.itensSemPreco ? Orcamento.itensSemPreco(m) : [];
if (r.length) {
p("Preço em " + r.length + " item(ns): " +
r.slice(0, 3).map(function (w) { return w.numero + (w.codigo ? " (" + w.codigo + ")" : ""); }).join(", ") +
(r.length > 3 ? "…" : ""), "preco");
}
var s = Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(m) : [];
if (s.length) {
p("Quantidade em " + s.length + " item(ns): " +
s.slice(0, 3).map(function (w) { return (w.item.codigo || w.item.descricao.slice(0, 18)); }).join(", ") +
(s.length > 3 ? "…" : "") + " — use o botao Calcular na linha", "quantidade");
}
var t = Util.arr(m.etapas).some(function (w) { return w && w.opcional; });
var u = t && q.qtdItens >= 1 && !(Util.num(q.precoObrigatorio) > 0) && Util.num(q.precoOpcional) > 0;
if (u) {
p("Escopo contratado: todas as etapas com valor estão marcadas como adicional opcional, e a proposta sairia com valor total R$ 0,00 — desmarque “opcional” nas etapas que fazem parte do serviço contratado", "escopo");
}
Orcamento.garantirComercial(m);
if (!Util.naoVazio(m.comercial.condicoesPagamento)) p("Condições de pagamento", "condicoes");
var v = { ok: n.length === 0, faltando: n, itens: o };
if (u) v.escopoTodoOpcional = true;
return v;
},
_lista: function (m) {
return String(m || "").split(/\r?\n/).filter(function (n) { return n.trim(); })
.map(function (n) { return "<li>" + Util.esc(n.trim().replace(/;$/, "")) + "</li>"; }).join("");
},
_paragrafoOuLista: function (m, n) {
var o = String(n || "").split(/\r?\n/).filter(function (p) { return p.trim(); });
if (o.length <= 1) return '<p><b>' + Util.esc(m) + '</b> ' + Util.esc(String(o[0] || "").trim()) + '</p>';
return '<p><b>' + Util.esc(m) + '</b></p><ul>' + this._lista(n) + '</ul>';
},
premissasDoContratante: function (m) {
var n = [];
if (!m || !m.extras || !m.extras.length) return n;
m.extras.forEach(function (o) {
if (!o || o.resp !== "cliente" || o.proposta !== true) return;
n.push({ numero: String(o.numero == null ? "" : o.numero), nome: String(o.nome == null ? "" : o.nome),
prazoDias: o.marco ? 0 : Util.num(o.duracao), marco: !!o.marco,
inicio: (o.dataInicio && o.dataInicio.toLocaleDateString) ? o.dataInicio.toLocaleDateString("pt-BR") : "",
fim: (o.dataFim && o.dataFim.toLocaleDateString) ? o.dataFim.toLocaleDateString("pt-BR") : "" });
});
return n;
},
FRASE_PREMISSAS: "Atraso nestas premissas desloca o cronograma na mesma medida.",
rodapeCalendarios: function (m) {
var n = m && m.calendarios, o = [];
if (!n || !(n.usados || []).length) return o;
var p = {}, q = {}, r = {};
(n.lista || []).forEach(function (t) {
if (!t || t.id == null) return;
var u = String(t.id), v = 0;
q[u] = String(t.nome || u);
(t.h || []).forEach(function (w) { if (w > 0) v++; });
r[u] = v;
});
function s(t, u) {
if (!t || !t.calendarioId) return;
var v = String(t.calendarioId);
if (!p[v]) p[v] = [];
p[v].push({ rotulo: u, dias: t.duracaoFrente,
de: (t.dataInicioFrente && t.dataInicioFrente.toLocaleDateString) ? t.dataInicioFrente.toLocaleDateString("pt-BR") : "",
ate: (t.dataUltimoDia && t.dataUltimoDia.toLocaleDateString) ? t.dataUltimoDia.toLocaleDateString("pt-BR") : "" });
}
(m.etapas || []).forEach(function (t, u) { s(t, "etapa " + (u + 1)); });
(n.usados || []).forEach(function (t) {
var u = String(t), v = p[u] || [];
if (!v.length) return;
o.push({ id: u, nome: q[u] || u, diasPorSemana: r[u] || 0, frentes: v });
});
return o;
},
_rodapeCalHTML: function (m) {
var n = this.rodapeCalendarios(m);
if (!n.length) return "";
var o = n.map(function (p) {
return '<b>‡ ' + Util.esc(p.nome) + '</b>' + (p.diasPorSemana ? ' — ' + p.diasPorSemana + ' dia' + (p.diasPorSemana === 1 ? '' : 's') + ' por semana' : '') + ': ' +
p.frentes.map(function (q) {
return Util.esc(q.rotulo) + ' (' + (q.dias != null ? q.dias + ' dia' + (q.dias === 1 ? '' : 's') + ' de trabalho' : '') +
(q.de && q.ate ? ', de ' + Util.esc(q.de) + ' a ' + Util.esc(q.ate) : '') + ')';
}).join(' · ') + '.';
}).join('<br>');
return '<p class="nota"><b>Frentes em regime próprio:</b> os prazos acima estão em <b>dias úteis da obra</b> — ' +
'é a régua do contrato e da medição. Onde há <b>‡</b>, a frente trabalha no calendário dela:<br>' + o + '</p>';
},
_premissasHTML: function (m) {
var n = this.premissasDoContratante(m);
if (!n.length) return "";
var o = n.map(function (p) {
return '<tr><td>' + Util.esc(p.numero) + '</td><td>' + Util.esc(p.nome) + '</td>' +
'<td class="r">' + (p.marco ? 'na data' : p.prazoDias + ' d') + '</td>' +
'<td class="r">' + Util.esc(p.fim) + '</td></tr>';
}).join("");
return '<h3 style="margin:14px 0 6px">Premissas de prazo a cargo do contratante</h3>' +
'<table class="prop-tbl"><thead><tr><th>Nº</th><th>Premissa</th><th class="r">Prazo</th><th class="r">Até</th></tr></thead>' +
'<tbody>' + o + '</tbody></table>' +
'<p class="nota"><b>' + Util.esc(this.FRASE_PREMISSAS) + '</b> ' +
'Estas linhas não têm preço nesta proposta: elas ocupam prazo e dependem do contratante.</p>';
},
_cronograma: function (m) {
if (typeof Cronograma === "undefined" || !Cronograma.estimar) return "";
if (typeof UI === "undefined" || !UI._gantt) return "";
if (!(m.etapas || []).length) return "";
var n;
try { n = Cronograma.estimar(m); } catch (t) { return ""; }
if (!n || !n.etapas.length || !n.totalDias) return "";
var o = m.etapas || [];
var p = n.etapas.map(function (t, u) {
return '<tr><td>' + Util.esc(((t.codigo ? t.codigo + " " : "") + (t.nome || "")).trim()) +
(o[u] && o[u].opcional ? ' <i>(adicional opcional)</i>' : '') + '</td>' +
'<td>' + Util.esc(t.categoriaNome || "") + '</td>' +
'<td class="r">' + (t.marco ? "marco" : t.duracao + " d") + '</td>' +
'<td class="r">' + t.dataInicio.toLocaleDateString("pt-BR") + '</td>' +
'<td class="r">' + t.dataFim.toLocaleDateString("pt-BR") + '</td></tr>';
}).join("");
var q = ((n.feriados || {}).noPeriodo || []).length;
var r = {}, s = "";
n.etapas.forEach(function (t) {
if (r[t.categoria]) return; r[t.categoria] = 1;
s += '<span style="margin-right:14px;white-space:nowrap"><i style="display:inline-block;width:11px;height:11px;border-radius:3px;background:' +
Util.esc(t.cor || "#94a3b8") + ';margin-right:5px;vertical-align:-1px"></i>' + Util.esc(t.categoriaNome || t.categoria) + '</span>';
});
return '<p>A execução está prevista em <b>' + n.totalDias + ' dias úteis</b> (aproximadamente <b>' +
n.totalSemanas + ' semanas</b>), com início em <b>' + n.dataInicio.toLocaleDateString("pt-BR") +
'</b> e conclusão prevista para <b>' + n.dataFim.toLocaleDateString("pt-BR") + '</b>.</p>' +
UI._gantt(n, { limpo: true }) +
'<div class="nota" style="margin:6px 0 10px">' + s + '</div>' +
'<table class="prop-tbl"><thead><tr><th>Etapa</th><th>Frente</th><th class="r">Prazo</th>' +
'<th class="r">Início</th><th class="r">Término</th></tr></thead><tbody>' + p + '</tbody></table>' +
this._premissasHTML(n) +
this._desembolso(m, n) +
'<p class="nota">Prazos em dias úteis (' + (n.params.diasUteisSemana || 5) + ' dias por semana), contados a partir da ' +
'liberação da obra' +
(n.params.descontarFeriados === false
? ' e <b>sem desconto de feriados</b>'
: (q ? ', já descontados <b>' + q + ' feriado' + (q === 1 ? '' : 's') + '</b> do período' : ', com os feriados nacionais descontados')) +
'. O cronograma pode ser reajustado em função de ' +
'condições climáticas, liberação de frentes de serviço e fornecimento de materiais.</p>' +
this._rodapeCalHTML(n);
},
_desembolso: function (m, n) {
if (typeof Cronograma === "undefined" || !Cronograma.periodos) return "";
var o, p;
try {
o = Orcamento.sintetico(m);
if (!o || o.length !== n.etapas.length) return "";
var q = {};
n.etapas.forEach(function (u, v) { q[u.id] = o[v].precoVenda || 0; });
p = Cronograma.periodos(n, { valores: q });
} catch (u) { return ""; }
if (!p || !p.lista.length || !p.total) return "";
var r = p.lista.map(function (u) {
return '<tr><td>' + Util.esc(u.rotulo) + '</td>' +
'<td class="r">' + Util.fmtMoeda(u.valor) + '</td>' +
'<td class="r">' + Util.fmtPct(u.pct, 1) + '</td>' +
'<td class="r">' + Util.fmtPct(u.acumPct, 1) + '</td></tr>';
}).join("");
var s = "";
try {
var t = f(m, Orcamento.totais(m));
if (t.adicionais > 0) {
s = '<p class="nota">Este cronograma de desembolso inclui os <b>adicionais opcionais</b> (' +
Util.fmtMoeda(t.adicionais) + '). Sem eles, o valor total da proposta é <b>' + Util.fmtMoeda(t.total) + '</b>.</p>';
}
} catch (u) { s = ""; }
return '<h3 style="margin-top:16px">Cronograma físico-financeiro</h3>' +
'<table class="prop-tbl"><thead><tr><th>Mês</th><th class="r">Previsão de desembolso</th>' +
'<th class="r">% do mês</th><th class="r">% acumulado</th></tr></thead><tbody>' + r + '</tbody>' +
'<tfoot><tr><td>TOTAL</td><td class="r">' + Util.fmtMoeda(p.total) + '</td>' +
'<td class="r">100,0%</td><td class="r"></td></tr></tfoot></table>' +
'<p class="nota">Distribuição estimada a partir da duração de cada etapa no cronograma acima. ' +
'A medição e o faturamento seguem as condições comerciais desta proposta.</p>' + s;
},
gerarHTML: function (m, n) {
if (!b.mostrarBdi(m)) m = b._orcSemBdi(m);
var o = Orcamento.garantirComercial(m);
var p = Orcamento.totais(m);
var q = Orcamento.sintetico(m);
var r = CONFIG.marca;
var s = (typeof Empresa !== "undefined") ? Empresa.dados() : null;
var t = (s && s.nome) || (n && n.empresa) || "Sua Empresa";
var u = (typeof Empresa !== "undefined") ? Empresa.logoHTML(80) : '<div class="logo-ph">[LOGO ' + Util.esc(t) + ']</div>';
var v = new Date().toLocaleDateString("pt-BR");
function w() { return Util.agoraISO(); }
var x = f(m, p);
var y = x.temOpc ? q.filter(function (M) { return !M.opcional; }) : q;
var z = x.temOpc ? q.filter(function (M) { return M.opcional; }) : [];
var A = y.map(function (M) {
var N = x.temOpc ? (x.total > 0 ? (Util.num(M.precoVenda) / x.total) * 100 : 0) : M.peso;
return '<tr><td>' + Util.esc(M.codigo) + '</td><td>' + Util.esc(M.nome) + '</td>' +
'<td class="r">' + Util.fmtMoeda(M.precoVenda) + '</td>' +
'<td class="r">' + Util.fmtPct(N, 1) + '</td></tr>';
}).join("");
var B = Util.naoVazio(o.apresentacao) ? Util.esc(o.apresentacao) :
'A <b>' + Util.esc(t) + '</b> atua em projetos e execução de obras de engenharia e ' +
'arquitetura, comprometida com qualidade técnica, transparência e cumprimento de prazos. ' +
'Apresentamos a seguir nossa proposta para o empreendimento em referência.';
var C = [];
var D = 0;
function E(M) { D++; return D + ". " + M; }
C.push(
'<section class="pg capa">' +
'<div class="capa-top">' + u + '</div>' +
'<div class="capa-mid">' +
'<div class="kicker">PROPOSTA COMERCIAL</div>' +
'<h1>' + Util.esc(m.nome) + '</h1>' +
'<div class="capa-obra">' + Util.esc(m.obra && m.obra.nome ? m.obra.nome : "Obra a definir") + '</div>' +
'</div>' +
'<div class="capa-info">' +
c("Cliente", m.cliente.nome) +
c("Proposta nº", m.numero) +
c("Data", v) +
c("Validade", (function () { var M = b.validade(m, w()); return M.temData ? M.texto.replace(/^Válida até /, "") : M.frase; })()) +
(x.adicionais > 0 ? d("Adicionais opcionais", Util.fmtMoeda(x.adicionais) +
' <span style="font-weight:400;font-size:9pt">(não incluídos no valor total)</span>') : '') +
d("Valor total", '<b style="color:var(--p-verde)">' + Util.fmtMoeda(x.total) + '</b>') +
'</div>' +
'<div class="capa-rod">' + Util.esc(t) +
(s && Util.naoVazio(s.cnpj) ? ' · CNPJ ' + Util.esc(s.cnpj) : '') +
(s && Util.naoVazio(s.endereco) ? ' · ' + Util.esc(s.endereco) : (s && Util.naoVazio(s.cidade) ? ' · ' + Util.esc(s.cidade) : '')) +
((typeof Empresa !== "undefined" && Empresa.creditoTexto && Empresa.creditoTexto()) ? ' · ' + Util.esc(Empresa.creditoTexto()) : '') + '</div>' +
'</section>');
var F = b.citarBasePrecos();
C.push(g(E("Apresentação"), '<p>' + B + '</p>' +
(F ? '<p>Esta proposta foi elaborada com base nas informações disponibilizadas e em composições de ' +
'custos referenciadas ' + (Orcamento.basesUsadas(m).length > 1 ? 'nas bases de preços' : 'na base de preços') + ' <b>' + Util.esc(Orcamento.basesUsadasTexto(m)) + '</b>' +
(b.mostrarBdi(m) ? ', acrescidas de BDI de <b>' + Util.fmtPct(p.bdiPercentual) + '</b>' : '') + '.</p>' : '')));
function G(M) { return '<li><b>' + Util.esc(M.codigo) + '</b> — ' + Util.esc(M.nome) + ' (' + M.qtdItens + ' itens)</li>'; }
var H = y.map(G).join("");
var I = z.map(G).join("");
C.push(g(E("Entendimento do Escopo"),
'<p>O escopo dos serviços contempla as seguintes etapas:</p><ul>' + (H || '<li>—</li>') + '</ul>' +
(I ? '<p>Orçadas à parte, como <b>adicionais opcionais</b> (não incluídas no valor total):</p><ul>' + I + '</ul>' : '')));
C.push(g(E("Está Incluso / Não Está Incluso"),
'<div class="cols"><div><h3>' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Incluso</h3><ul>' + this._lista(o.incluso) + '</ul></div>' +
'<div><h3>' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + ' Não incluso</h3><ul>' + this._lista(o.excluso) + '</ul></div></div>'));
C.push(g(E("Premissas e Metodologia"),
(Util.naoVazio(o.premissas) ? this._paragrafoOuLista("Premissas:", o.premissas) :
'<p><b>Premissas:</b> condições normais de trabalho e acesso à obra; fornecimento de água e energia ' +
'pelo contratante durante a execução; quantitativos sujeitos a confirmação em projeto executivo.</p>') +
(Util.naoVazio(o.metodologia) ? this._paragrafoOuLista("Metodologia:", o.metodologia) :
'<p><b>Metodologia:</b> execução por etapas com medição mensal, controle de qualidade e ' +
'acompanhamento técnico responsável, seguindo normas técnicas vigentes (ABNT).</p>') +
(F ? '<p><b>' + (Orcamento.basesUsadas(m).length > 1 ? 'Bases de preços:' : 'Base de preços:') + '</b> ' + Util.esc(Orcamento.basesUsadasTexto(m)) +
', regime <b>' + Util.esc(Orcamento.regimeDe ? Orcamento.regimeDe(m) : (m.desonerado ? 'desonerado' : 'onerado')) + '</b>' +
(b.mostrarBdi(m) ? ', BDI conforme metodologia do Acórdão TCU nº 2.622/2013' : '') + '.</p>' : '')));
var J = this._cronograma(m);
if (J) C.push(g(E("Cronograma de Execução"), J));
var K = p.custoDireto;
if (x.temOpc) {
try { K = Math.round((Util.num(p.custoDireto) - Util.num(Orcamento.calcular(m).custoOpcional)) * 100) / 100; }
catch (M) { K = p.custoDireto; }
}
var L = "";
if (z.length) {
L = '<h3 style="margin-top:16px">Adicionais opcionais</h3>' +
'<p class="nota">Etapas orçadas à parte, <b>não incluídas no valor total acima</b>.</p>' +
'<table class="prop-tbl"><thead><tr><th>Etapa</th><th>Descrição</th><th class="r">Valor</th></tr></thead><tbody>' +
z.map(function (M) {
return '<tr><td>' + Util.esc(M.codigo) + '</td><td>' + Util.esc(M.nome) + '</td>' +
'<td class="r">' + Util.fmtMoeda(M.precoVenda) + '</td></tr>';
}).join("") + '</tbody>' +
'<tfoot><tr><td colspan="2">TOTAL DOS ADICIONAIS OPCIONAIS</td><td class="r">' + Util.fmtMoeda(x.adicionais) + '</td></tr></tfoot></table>';
}
C.push(g(E("Resumo Financeiro"),
'<table class="prop-tbl"><thead><tr><th>Etapa</th><th>Descrição</th><th class="r">Valor</th><th class="r">Peso</th></tr></thead>' +
'<tbody>' + (A || '<tr><td colspan="4">—</td></tr>') + '</tbody>' +
'<tfoot><tr><td colspan="2">VALOR TOTAL DA PROPOSTA</td><td class="r">' + Util.fmtMoeda(x.total) + '</td><td class="r">100%</td></tr></tfoot></table>' +
L +
(b.mostrarBdi(m) ? '<p class="nota">Valores com BDI de ' + Util.fmtPct(p.bdiPercentual) + ' incluso. Custo direto de referência: ' + Util.fmtMoeda(K) + '.</p>' : '')));
C.push(g(E("Condições Comerciais"),
e("Forma de pagamento", o.condicoesPagamento) +
e("Prazo de execução", o.prazoExecucao) +
e("Validade da proposta", (function () {
if (!Orcamento.ehCertame(m) || Util.naoVazio(o.validadeProposta)) return o.validadeProposta;
return b.validade(m, w()).texto || "[PREENCHER: validade da proposta]";
})())));
C.push(g(E("Responsabilidades"),
'<div class="cols"><div><h3>Contratada</h3><ul>' +
(Util.naoVazio(o.respContratada) ? this._lista(o.respContratada) :
'<li>Execução dos serviços conforme escopo e normas técnicas;</li>' +
'<li>Fornecimento de mão de obra e EPIs da equipe;</li>' +
'<li>Responsável técnico com ART/RRT.</li>') + '</ul></div>' +
'<div><h3>Contratante</h3><ul>' +
(Util.naoVazio(o.respContratante) ? this._lista(o.respContratante) :
'<li>Liberação da obra e acessos;</li>' +
'<li>Fornecimento de água e energia;</li>' +
'<li>Aprovação de projetos e licenças.</li>') + '</ul></div></div>'));
C.push(g(E("Garantias"), '<p>' + Util.esc(o.garantia) + '</p>'));
C.push(g(E("Aceite e Assinatura"),
'<p>Declaramos estar de acordo com os termos, valores e condições desta proposta comercial.</p>' +
'<div class="assinaturas">' +
'<div class="assin"><div class="linha-assin"></div>' + Util.esc(t) + '<br><span>Contratada</span></div>' +
'<div class="assin"><div class="linha-assin"></div>' + Util.esc(m.cliente.nome) + '<br><span>Contratante</span></div>' +
'</div>' +
'<p class="nota mt">' + Util.esc(m.obra && m.obra.local ? m.obra.local : "Local") + ', ' + v + '.</p>'));
return C.join("");
}
};
function c(m, n) { return '<div class="ci-row"><span>' + Util.esc(m) + '</span><b>' + Util.esc(n) + '</b></div>'; }
function d(m, n) { return '<div class="ci-row"><span>' + Util.esc(m) + '</span><b>' + n + '</b></div>'; }
function e(m, n) { return '<div class="bloco"><h3>' + Util.esc(m) + '</h3><p>' + Util.esc(n) + '</p></div>'; }
function f(m, n) {
n = n || {};
var o = (m && Array.isArray(m.etapas)) ? m.etapas : [];
var p = o.filter(function (q) { return q && q.opcional; }).length > 0;
if (!p) return { temOpc: false, total: n.precoVenda, adicionais: 0 };
return {
temOpc: true,
total: Util.num(n.precoObrigatorio != null ? n.precoObrigatorio : n.precoVenda),
adicionais: Util.num(n.precoOpcional)
};
}
function g(m, n) {
var o = typeof Empresa !== "undefined";
var p = o && Empresa.marcaDaguaTexto ? Empresa.marcaDaguaTexto() : "";
var q = (o && Empresa.nomeDoc && Empresa.nomeDoc()) || "";
var r = o && Empresa.creditoTexto ? Empresa.creditoTexto() : "";
if (r) q = q ? q + " · " + r : r;
return '<section class="pg interna">' + (p ? '<div class="wm">' + Util.esc(p) + '</div>' : '') +
'<h2 class="pg-tit">' + Util.esc(m) + '</h2>' + n +
(q ? '<div class="pg-rod">' + Util.esc(q) + '</div>' : '') + '</section>';
}
b.CANAIS = [
{ id: "whatsapp", nome: "WhatsApp" },
{ id: "email", nome: "E-mail" },
{ id: "impresso", nome: "Impressa / em mãos" },
{ id: "reuniao", nome: "Apresentada em reunião" },
{ id: "outro", nome: "Outro" }
];
b.RESPOSTAS = [
{ id: "aceita", nome: "Aceita — fechamos", cor: "#16a34a" },
{ id: "recusada", nome: "Recusada", cor: "#dc2626" },
{ id: "sem_resposta", nome: "Ainda sem resposta", cor: "#ea580c" }
];
b.enviada = function (m) { return Util.naoVazio(m && m.propostaEm); };
b.estadoComercial = function (m) {
if (!b.enviada(m)) return "rascunho";
var n = String(((m && m.propostaResposta) || {}).estado || "");
return (n === "aceita" || n === "recusada") ? n : "enviada";
};
b.registrarEnvio = function (m, n) {
if (!m) return null;
var o = n || {};
var p = String(o.quando || Util.agoraISO());
m.propostaEm = p;
m.propostaCanal = String(o.canal || "outro");
m.propostaPor = String(o.por || "");
if (m.propostaResposta) delete m.propostaResposta;
m.propostaHistorico = Util.arr(m.propostaHistorico);
m.propostaHistorico.push({ acao: "enviada", em: p, canal: m.propostaCanal, por: m.propostaPor });
return m;
};
b.registrarResposta = function (m, n) {
if (!m) return null;
var o = n || {};
var p = String(o.estado || "");
if (!b.RESPOSTAS.filter(function (r) { return r.id === p; }).length) return null;
if (!b.enviada(m)) return null;
var q = String(o.quando || Util.agoraISO());
if (p === "sem_resposta") delete m.propostaResposta;
else m.propostaResposta = { estado: p, em: q, motivo: String(o.motivo || ""), por: String(o.por || "") };
m.propostaHistorico = Util.arr(m.propostaHistorico);
m.propostaHistorico.push({ acao: p, em: q, motivo: String(o.motivo || ""), por: String(o.por || "") });
return m;
};
function h(m) { return String(m == null ? "" : m).replace(/\D/g, ""); }
b.telefoneCliente = function (m, n) {
var o = h((n && (n.telefone || n.celular)) || "");
if (!o) o = h((m && m.cliente && m.cliente.contato) || "");
if (o.length < 10) return "";
return o.length <= 11 ? "55" + o : o;
};
b.textoWhatsApp = function (m, n, o) {
var p = {};
try { p = Orcamento.totais(m); } catch (v) {}
var q = b.validade(m, o);
var r = Util.naoVazio(m && m.cliente && m.cliente.nome) ? String(m.cliente.nome).split(/\s+/)[0] : "";
var s = [];
s.push((r ? "Olá, " + r + "! " : "Olá! ") + "Segue a nossa proposta"
+ (Util.naoVazio(m && m.nome) ? " para " + m.nome : "") + ".");
if (Util.naoVazio(m && m.numero)) s.push("Proposta " + m.numero + ".");
var t = f(m, p);
if (t.total) s.push("Valor: " + Util.fmtMoeda(t.total) + ".");
if (t.adicionais > 0) s.push((t.total ? "Adicionais opcionais, fora desse valor: " : "Adicionais opcionais, orçados à parte: ") + Util.fmtMoeda(t.adicionais) + ".");
if (q.temData) s.push(q.texto.replace(/ —.*$/, "") + ".");
var u = (m && m.comercial) || {};
if (Util.naoVazio(u.prazoExecucao)) s.push("Prazo: " + String(u.prazoExecucao).trim().replace(/\.$/, "") + ".");
s.push("O PDF vai anexado aqui. Qualquer dúvida é só chamar.");
if (n && Util.naoVazio(n.nome)) s.push(String(n.nome));
return s.join("\n");
};
b.linkWhatsApp = function (m, n) {
var o = h(m);
if (!o) return "";
return "https://wa.me/" + o + (n ? "?text=" + encodeURIComponent(n) : "");
};
b.textoFollowUp = function (m, n) {
var o = b.validade(m, n);
var p = Util.naoVazio(m && m.cliente && m.cliente.nome) ? String(m.cliente.nome).split(/\s+/)[0] : "";
var q = [(p ? "Olá, " + p + "! " : "Olá! ") + "Passando para saber se conseguiu ver a proposta"
+ (Util.naoVazio(m && m.numero) ? " " + m.numero : "") + "."];
if (o.temData && !o.vencida) q.push("Ela vale até " + o.ateBR + ".");
else if (o.temData && o.vencida) q.push("A validade dela venceu em " + o.ateBR + ", mas consigo revalidar os preços se ainda tiver interesse.");
q.push("Posso ajustar alguma coisa para facilitar?");
return q.join("\n");
};
b.diasDesdeEnvio = function (m, n) {
if (!b.enviada(m)) return null;
var o = new Date(String(m.propostaEm).slice(0, 10) + "T12:00:00");
var p = new Date(String(n || Util.agoraISO()).slice(0, 10) + "T12:00:00");
if (isNaN(o.getTime()) || isNaN(p.getTime())) return null;
return Math.round((p - o) / 86400000);
};
function i(m, n) {
var o = new Date(String(m).slice(0, 10) + "T12:00:00");
if (isNaN(o.getTime())) return "";
o.setDate(o.getDate() + n);
return o.toISOString().slice(0, 10);
}
function j(m, n) {
var o = new Date(String(m).slice(0, 10) + "T12:00:00");
var p = new Date(String(n).slice(0, 10) + "T12:00:00");
if (isNaN(o.getTime()) || isNaN(p.getTime())) return null;
return Math.round((p - o) / 86400000);
}
function k(m) {
var n = String(m || "").slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(n) ? n.slice(8, 10) + "/" + n.slice(5, 7) + "/" + n.slice(0, 4) : "";
}
b.dataBR = k;
b.validade = function (m, n) {
var o = (m && m.comercial) || {};
var p = String(n || Util.agoraISO()).slice(0, 10);
var q = Util.num(o.validadeDias);
var r = Util.naoVazio(o.validadeProposta) ? String(o.validadeProposta).trim().replace(/\.$/, "") : "";
if (!(q > 0)) {
return { temData: false, dias: 0, frase: r, vencida: false,
texto: r ? "Validade desta proposta: " + r + "." : "" };
}
var s = b.enviada(m) ? String(m.propostaEm).slice(0, 10) : p;
var t = i(s, q);
var u = j(p, t);
var v = u !== null && u < 0;
var w = "Válida até " + k(t)
+ (v ? " — VENCIDA"
: (u === 0 ? " — vence hoje"
: (u !== null && u <= 3 ? " (vence em " + u + " dia" + (u === 1 ? "" : "s") + ")" : "")));
return { temData: true, dias: q, baseISO: s, ateISO: t, ateBR: k(t),
faltam: u, vencida: v, frase: r, texto: w };
};
b.cronogramaParaModelo = function (m, n, o) {
var p;
o = o || {};
try { p = Orcamento.cronograma(m, n || undefined); }
catch (z) { return null; }
if (!p || !Util.arr(p.etapas).length) return null;
var q = Util.arr(m && m.etapas);
var r = 0, s = 0;
try { var t = Orcamento.totais(m); r = Util.num(t.precoOpcional); s = Util.num(t.precoObrigatorio != null ? t.precoObrigatorio : t.precoVenda); }
catch (z) { r = 0; s = Util.num(p.total); }
var u = [], v = [], w = null;
try {
if (typeof Cronograma !== "undefined" && Cronograma.estimar) {
w = Cronograma.estimar(m);
u = b.premissasDoContratante(w);
v = b.rodapeCalendarios(w);
}
} catch (z) { u = []; v = []; w = null; }
var x = {
meses: p.meses,
total: Util.num(p.total),
totalOpcional: r,
totalObrigatorio: s,
totaisMes: Util.arr(p.totaisMes).map(function (z) { return Util.num(z); }),
acumPct: Util.arr(p.acumPct).map(function (z) { return Util.num(z); }),
etapas: Util.arr(p.etapas).map(function (z, A) {
var B = Util.num(z.total);
return {
codigo: z.codigo || "", nome: z.nome || "", total: B,
opcional: !!(q[A] && q[A].opcional),
meses: Util.arr(z.meses).map(function (C) { return Util.num(C); }),
pcts: Util.arr(z.meses).map(function (C) { return B ? (Util.num(C) / B) * 100 : 0; })
};
})
};
if (u.length) { x.premissas = u; x.fraseDasPremissas = b.FRASE_PREMISSAS; }
if (v.length) x.rodapeCalendarios = v;
if ((o.completo || o.gantt) && w && Util.arr(w.etapas).length && w.totalDias && w.dataInicio && w.dataFim) {
try { x.execucao = b._execucaoParaModelo(m, w, u); } catch (z) {}
}
if (o.gantt && typeof o.desenharGantt === "function") {
var y = "";
try { y = String(o.desenharGantt(m, o.gantt) || ""); } catch (z) { y = ""; }
if (/^\s*<svg[\s>]/i.test(y) && !/<script/i.test(y)) x.ganttHtml = y;
}
return x;
};
b._execucaoParaModelo = function (m, n, o) {
function p(A) { return (A && A.toLocaleDateString) ? A.toLocaleDateString("pt-BR") : ""; }
var q = n.dataInicio.getTime(), r = n.dataFim.getTime();
Util.arr(n.etapas).forEach(function (A) { if (A.dataFim && A.dataFim.getTime && A.dataFim.getTime() > r) r = A.dataFim.getTime(); });
var s = Math.max(1, r - q);
var t = Util.arr(m && m.etapas);
var u = Util.arr(n.etapas).map(function (A, B) {
var C = (A.dataInicio && A.dataInicio.getTime) ? A.dataInicio.getTime() : q;
var D = (A.dataFim && A.dataFim.getTime) ? A.dataFim.getTime() : C;
var E = ((C - q) / s) * 100, F = A.marco ? 0 : Math.max(0, ((D - C) / s) * 100);
return {
codigo: String(A.codigo || ""), nome: String(A.nome || ""), frente: String(A.categoriaNome || ""),
duracao: Util.num(A.duracao), marco: !!A.marco,
inicio: p(A.dataInicio), fim: p(A.dataFim),
posPct: Math.round(E * 10) / 10, largPct: Math.round(F * 10) / 10,
opcional: !!(t[B] && t[B].opcional)
};
});
var v = {
totalDias: Util.num(n.totalDias), totalSemanas: Util.num(n.totalSemanas),
inicio: p(n.dataInicio), fim: p(n.dataFim),
diasUteisSemana: Util.num((n.params && n.params.diasUteisSemana) || 5),
etapas: u
};
if (o && o.length) { v.premissas = o; v.fraseDasPremissas = b.FRASE_PREMISSAS; }
try {
if (typeof Cronograma !== "undefined" && Cronograma.periodos) {
var w = Orcamento.sintetico(m);
if (w && w.length === n.etapas.length) {
var x = {};
n.etapas.forEach(function (A, B) { x[A.id] = w[B].precoVenda || 0; });
var y = Cronograma.periodos(n, { valores: x });
if (y && y.lista && y.lista.length && y.total) {
v.desembolso = {
lista: y.lista.map(function (A) { return { rotulo: String(A.rotulo || ""), valor: Util.num(A.valor), pct: Util.num(A.pct), acumPct: Util.num(A.acumPct) }; }),
total: Util.num(y.total)
};
}
}
}
} catch (A) {}
var z = ((n.feriados || {}).noPeriodo || []).length;
v.notaPrazos = "Prazos em dias úteis (" + v.diasUteisSemana + " dias por semana), contados a partir da liberação da obra"
+ (n.params && n.params.descontarFeriados === false
? " e sem desconto de feriados"
: (z ? ", já descontados " + z + " feriado" + (z === 1 ? "" : "s") + " do período" : ", com os feriados nacionais descontados"))
+ ". O cronograma pode ser reajustado em função de condições climáticas, liberação de frentes de serviço e fornecimento de materiais.";
return v;
};
b.blocosParaModelo = function (m, n) {
n = n || {};
var o = !!n.composicoes, p = false;
var q = Orcamento.linhas(m) || [];
var r = Orcamento.totais(m);
var s = [], t = {};
q.forEach(function (z) {
var A = String(z.etapaNome || "").trim();
var B = String(z.etapaId || A || "");
if (!t[B]) { t[B] = { nome: A, linhas: [], opcional: !!z.opcional }; s.push(B); }
var C = {
descricao: z.descricao || z.codigo || "",
unidade: z.unidade || "",
qtd: Util.num(z.quantidade),
unitario: Util.num(z.precoUnit),
total: Util.num(z.precoTotal)
};
if (o) {
C.codigo = String(z.codigo || "");
var D = b._insumosDaLinha(z, n);
if (D) { C.insumos = D; p = true; }
}
t[B].linhas.push(C);
});
var u = s.map(function (z) { return t[z]; });
var v = Util.num(r.precoObrigatorio != null ? r.precoObrigatorio : r.precoVenda);
try {
var w = Orcamento.sintetico(m) || [];
var x = {};
Util.arr(m && m.etapas).forEach(function (z, A) { if (z && z.id && w[A]) x[String(z.id)] = w[A]; });
s.forEach(function (z) {
var A = x[z], B = t[z];
if (!A || !B) return;
B.codigo = String(A.codigo == null ? "" : A.codigo);
B.total = Util.num(A.precoVenda);
B.qtdItens = Util.num(A.qtdItens);
B.peso = B.opcional ? 0 : (v > 0 ? (B.total / v) * 100 : 0);
});
} catch (z) {}
var y = {
grupos: u.filter(function (z) { return !z.opcional; }),
opcionais: u.filter(function (z) { return z.opcional; }),
total: v,
totalOpcional: Util.num(r.precoOpcional),
totalComOpcionais: Util.num(r.precoVenda)
};
if (o) y.temComposicoes = p;
return y;
};
b._insumosDaLinha = function (m, n) {
var o = (m && m.item) || {}, p = null;
if (Array.isArray(o.insumos) && o.insumos.length) p = o.insumos;
else if (n && n.analitico && typeof n.analitico.obter === "function" && m && /[A-Za-z0-9]/.test(String(m.codigo || ""))) {
var q = null;
try { q = n.analitico.obter(m.codigo); } catch (y) { q = null; }
if (q && Array.isArray(q.insumos) && q.insumos.length) p = q.insumos;
}
if (!p) return null;
var r = 0;
p.forEach(function (y) { if (y && typeof y === "object") r += Util.num(y.coeficiente) * Util.num(y.custoUnitario); });
var s = Util.num(m.custoUnitario), t = Util.num(m.precoUnit), u = Util.num(m.quantidade);
var v = (r > 0 && s > 0) ? s / r : 1;
var w = (s > 0 && t > 0) ? t / s : 1;
var x = [];
p.forEach(function (y) {
if (!y || typeof y !== "object") return;
var z = Util.num(y.coeficiente), A = Util.num(y.custoUnitario) * v * w;
var B = String(y.categoria || "").toUpperCase();
x.push({
codigo: String(y.codigo == null ? "" : y.codigo),
descricao: String(y.descricao || ""),
unidade: String(y.unidade || ""),
categoria: (B === "MO" || B === "MAT" || B === "EQ") ? B : "",
sub: String(y.tipo || "").toUpperCase() === "COMPOSICAO",
coef: z,
qtd: z * u,
unitario: A,
total: A * z * u
});
});
return x.length ? x : null;
};
b.semBdiTexto = function (m) {
if (typeof m !== "string" || !/\bBDI\b/i.test(m)) return m;
function n(o) { var p = [], q = /([\s\S]*?[.!?]+(?=\s|$))\s*|([\s\S]+$)/g, r; while ((r = q.exec(o)) && r[0] !== "") p.push((r[1] || r[2] || "").replace(/\s+$/, "")); return p; }
return m.split("\n").map(function (o) {
if (!/\bBDI\b/i.test(o)) return o;
var p = "", q = o, r = o.indexOf(" | ");
if (r > -1) { p = o.slice(0, r); q = o.slice(r + 3); }
var s = n(q).filter(function (t) { return !/\bBDI\b/i.test(t); }).join(" ");
return r > -1 ? (s ? p + " | " + s : p) : s;
}).join("\n").replace(/\n{3,}/g, "\n\n").replace(/^\s+|\s+$/g, "");
};
b.semBdiDeep = function (m) {
if (typeof m === "string") return b.semBdiTexto(m);
if (Object.prototype.toString.call(m) === "[object Array]") return m.map(b.semBdiDeep);
if (m && typeof m === "object") { var n = {}, o; for (o in m) if (Object.prototype.hasOwnProperty.call(m, o)) n[o] = b.semBdiDeep(m[o]); return n; }
return m;
};
b._orcSemBdi = function (m) {
var n = {}, o; for (o in m) if (Object.prototype.hasOwnProperty.call(m, o)) n[o] = m[o];
n.comercial = b.semBdiDeep(m.comercial || {});
return n;
};
b.mostrarBdi = function (m) {
return !(m && m.mor && m.mor.proposta && m.mor.proposta.mostrarBdi === false);
};
b.citarBasePrecos = function () {
try { return !(typeof Empresa !== "undefined" && Empresa && typeof Empresa.citarBasePrecos === "function" && Empresa.citarBasePrecos() === false); }
catch (m) { return true; }
};
b.referenciaParaModelo = function (m) {
var n = { bases: "", nBases: 0, regime: "", bdiPct: 0 };
if (!b.citarBasePrecos()) n.citar = false;
try { n.bases = Orcamento.basesUsadasTexto(m); n.nBases = (Orcamento.basesUsadas(m) || []).length || 1; } catch (o) {}
try { n.regime = Orcamento.regimeDe ? Orcamento.regimeDe(m) : ((m && m.desonerado) ? "desonerado" : "onerado"); } catch (o) {}
try { n.bdiPct = Util.num(Orcamento.totais(m).bdiPercentual); } catch (o) {}
return n;
};
b.bdiParaModelo = function (m) {
var n = Bdi.composicaoDoOrcamento(m);
n.formula = Bdi.FORMULA_TCU;
return n;
};
b.comercialParaModelo = function (m) {
var n = (m && m.comercial) || {};
function o(p) {
try { return (Orcamento.textoComercial ? Orcamento.textoComercial(m, p) : (n[p] || "")) || ""; } catch (q) { return n[p] || ""; }
}
return {
condicoesPagamento: n.condicoesPagamento || "",
prazoExecucao: n.prazoExecucao || "",
garantia: n.garantia || "",
incluso: n.incluso || "",
excluso: n.excluso || "",
apresentacao: n.apresentacao || "",
validadeProposta: n.validadeProposta || "",
premissas: o("premissas"),
metodologia: o("metodologia"),
respContratada: o("respContratada"),
respContratante: o("respContratante")
};
};
b.PALAVRAS_PROIBIDAS = [
"custo direto", "custo unit", "margem de", "lucro", "bdi de", "preço de compra"
];
function l(m) {
return String(m == null ? "" : m).replace(/\u00a0/g, " ").replace(/\s+/g, " ");
}
b.auditar = function (m, n) {
var o = [];
var p = l(m), q = p.toLowerCase();
var r = l(String(m == null ? "" : m).replace(/<section[^>]*data-tp-bdi="1"[^>]*>[\s\S]*?<\/section>/g, "")).toLowerCase();
b.PALAVRAS_PROIBIDAS.forEach(function (w) {
if (r.indexOf(w) > -1) o.push({ tipo: "palavra", achado: w });
});
var s = Orcamento.totais(n);
var t = b.blocosParaModelo(n);
var u = {};
u[l(Util.fmtMoeda(t.total))] = 1;
t.grupos.concat(t.opcionais || []).forEach(function (w) {
if (w.total !== undefined) u[l(Util.fmtMoeda(w.total))] = 1;
w.linhas.forEach(function (x) {
u[l(Util.fmtMoeda(x.total))] = 1;
u[l(Util.fmtMoeda(x.unitario))] = 1;
});
});
if (Util.num(t.totalOpcional) > 0) u[l(Util.fmtMoeda(t.totalOpcional))] = 1;
var v = [];
if (s.custoDireto > 0) v.push({ v: s.custoDireto, o: "o custo direto da obra" });
if (s.bdiValor > 0) v.push({ v: s.bdiValor, o: "o valor do BDI" });
(Orcamento.linhas(n) || []).forEach(function (w) {
if (Util.num(w.custoTotal) > 0) v.push({ v: Util.num(w.custoTotal), o: "o custo de " + (w.descricao || "um item") });
});
v.forEach(function (w) {
var x = l(Util.fmtMoeda(w.v));
if (p.indexOf(x) < 0) return;
if (u[x]) return;
o.push({ tipo: "numero", achado: Util.fmtMoeda(w.v), motivo: w.o });
});
return o;
};
b.clienteIdDoOrcamento = function (m) {
var n = String(((m && m.cliente) || {}).nome || "").trim().toLowerCase();
if (!n) return "";
var o = [];
try {
var p = Auth.empresaId();
(Store.listar(p, "clientes") || []).forEach(function (q) {
var r = String((q && (q.nome || q.razaoSocial)) || "").trim().toLowerCase();
if (r && r === n) o.push(q.id);
});
} catch (q) { return ""; }
return o.length === 1 ? o[0] : "";
};
a.Proposta = b;
})(window);
