/*RA:ca510a0f90138e6a25e5bcc45c6d7272:a148b105565a68f292ec937ad6f5b1dc*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined" || typeof a.Bonificacao === "undefined") return;
var b = a.Gestao, c = b.ui, d = a.Bonificacao, e = a.Modulo, f = a.ProdPremio;
var g = "pp_config";
var h = "pp_fech";
var i = "pp-config";
var j = "prodpremio";
function k() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function l(na) { return Util.esc(na == null ? "" : String(na)); }
function m(na) { return Array.isArray(na) ? na : []; }
function n() { var na = new Date(); return na.getFullYear() + "-" + ("0" + (na.getMonth() + 1)).slice(-2) + "-" + ("0" + na.getDate()).slice(-2); }
function o() { return n().slice(0, 7); }
function p(na) { return na == null ? "" : Util.fmtMoeda(na / 100); }
function q(na) { return na == null ? "" : Util.fmtNum(na, na % 1 ? 1 : 0) + " %"; }
function r(na) { return na ? Util.fmtDia(na) : ""; }
var s = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function t(na) { var oa = /^(\d{4})-(\d{2})$/.exec(String(na || "")); return oa ? s[+oa[2] - 1] + " de " + oa[1] : String(na || ""); }
function u(na) { return na == null ? "" : String(Math.round(na * 100) / 100).replace(".", ","); }
function v() { var na = c.lista(g); return na.length ? na[0] : null; }
function w() { var na = v(); return na && na.bonificacao && typeof na.bonificacao === "object" ? na.bonificacao : null; }
function x() { return typeof Auth !== "undefined" && Auth.podeGestaoPremio ? !!Auth.podeGestaoPremio() : false; }
function y(na, oa) { if (!na) { UI.toast(oa, "erro"); return false; } return true; }
function z(na) { return y(x(), na || "Só quem tem a permissão de ver valores e fechar a bonificação faz isto."); }
function A() {
var na = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
return (typeof Auth !== "undefined" && Auth.nome && Auth.nome()) || na.email || na.usuarioId || "";
}
function B(na) {
var oa = v() || { id: i };
oa.id = oa.id || i;
oa.bonificacao = na;
return Store.salvar(k(), g, oa);
}
function C() { return c.lista(h); }
function D(na) { return d.mesHomologado(C(), na); }
function E(na) {
if (D(na)) { UI.toast(d.MSG_MES_TRAVADO, "erro"); return false; }
return true;
}
b._bnAba = b._bnAba || "resumo";
b._bnComp = b._bnComp || "";
b._bnObra = b._bnObra || "";
b._bnVer = b._bnVer || "";
b._bnDraft = null;
b._bnCal = {};
function F(na) {
na = na || {};
var oa = parseInt(na.diasUteisSemana, 10), pa = [];
oa = oa === 6 || oa === 7 ? oa : 5;
if (na.descontarFeriados !== false && typeof Feriados !== "undefined" && Feriados.entre) {
var qa = new Date().getFullYear();
try { pa = Feriados.entre(qa - 2, qa + 3, na.feriadosExtras, na.feriadosFacultativos !== false).lista.map(function (ra) { return ra.data; }); } catch (ra) { pa = []; }
}
return { diasSemana: oa, feriados: pa };
}
function G(na) {
var oa = b._bnCal[na];
if (oa && Date.now() - oa.em < 30000) return oa.cal;
var pa = {};
try {
if (na && typeof App !== "undefined" && App._cronoOrcDaObra && typeof Cronograma !== "undefined" && Cronograma._params) {
var qa = App._cronoOrcDaObra(na);
if (qa) pa = Cronograma._params(qa);
}
} catch (sa) { pa = {}; }
var ra = F(pa);
b._bnCal[na] = { em: Date.now(), cal: ra };
return ra;
}
function H(na) {
if (na && typeof na.getFullYear === "function") return na.getFullYear() + "-" + ("0" + (na.getMonth() + 1)).slice(-2) + "-" + ("0" + na.getDate()).slice(-2);
return String(na == null ? "" : na).slice(0, 10);
}
function I(na, oa, pa) {
var qa = Date.parse(na + "T12:00:00Z"), ra = Date.parse(oa + "T12:00:00Z"), sa = 0;
if (isNaN(qa) || isNaN(ra)) return na;
qa -= 86400000;
while (qa > ra && !d.ehDiaUtil(new Date(qa).toISOString().slice(0, 10), pa) && sa++ < 400) qa -= 86400000;
return new Date(Math.max(qa, ra)).toISOString().slice(0, 10);
}
function J(na) { return (na.numero && !/^\d/.test(String(na.nome || "")) ? na.numero + " " : "") + na.nome; }
function K(na) {
var oa = { ok: false, erro: "", itens: [], cal: G(na) };
try {
if (typeof App === "undefined" || !App._cronoOrcDaObra || typeof Cronograma === "undefined") { oa.erro = "O Cronograma não carregou neste aparelho."; return oa; }
var pa = App._cronoOrcDaObra(na);
if (!pa) { oa.erro = "Esta obra ainda não tem plano de execução no Cronograma."; return oa; }
var qa = Cronograma.estimar(pa, null, { eap: true });
var ra = m(qa && qa.atividades).filter(function (sa) { return sa && (sa.tipo === "etapa" || sa.tipo === "subetapa"); });
if (!ra.length) ra = m(qa && qa.etapas);
ra.forEach(function (sa) {
if (!sa || sa.id == null) return;
var ta = H(sa.dataInicio), ua = H(sa.dataFim);
var va = d.dataOk(ta) && d.dataOk(ua) ? I(ua, ta, oa.cal) : ua;
oa.itens.push({ noId: String(sa.id), paiId: sa.tipo === "subetapa" ? String(sa.paiId || sa.etapaId || "") : "", numero: sa.numero || "", nome: sa.nome || String(sa.id), tipo: sa.tipo === "subetapa" ? "Subetapa" : "Etapa",
inicio: ta, fim: va, dias: Math.max(1, d.diasUteis(ta, va, oa.cal)), terceiro: false });
});
m(qa && qa.extras).forEach(function (sa) {
if (!sa || sa.id == null) return;
var ta = H(sa.dataInicio), ua = H(sa.dataFim);
var va = !!sa.resp && /terceir|client/i.test(String(sa.resp));
var wa = d.dataOk(ta) && d.dataOk(ua) ? I(ua, ta, oa.cal) : ua;
oa.itens.push({ noId: String(sa.id), numero: sa.numero || "", nome: sa.nome || String(sa.id), tipo: "Tarefa", inicio: ta, fim: wa,
dias: Math.max(1, d.diasUteis(ta, wa, oa.cal)), terceiro: va, resp: sa.resp || "" });
});
oa.itens = oa.itens.filter(function (sa) { return d.dataOk(sa.inicio) && d.dataOk(sa.fim); });
oa.ok = true;
} catch (sa) { oa.erro = "Não consegui ler o plano da obra: " + String((sa && sa.message) || sa); }
return oa;
}
function L(na) {
var oa = b._bnFolhas && b._bnFolhas[na];
if (oa && Date.now() - oa.em < 30000) return oa.mapa;
var pa = {};
try {
K(na).itens.forEach(function (qa) { if (qa.tipo === "Subetapa" && qa.paiId) (pa[na + "|" + qa.paiId] = pa[na + "|" + qa.paiId] || []).push(qa.noId); });
} catch (qa) { pa = {}; }
b._bnFolhas = b._bnFolhas || {}; b._bnFolhas[na] = { em: Date.now(), mapa: pa };
return pa;
}
function M(na) {
var oa = w();
if (!oa) return null;
var pa = {};
m(oa.obras).forEach(function (ua) {
try {
if (typeof CronoBase !== "undefined" && typeof App !== "undefined" && App._cronoListaCrono) pa[ua] = CronoBase.avanco(App._cronoListaCrono(ua), ua);
} catch (va) { pa[ua] = null; }
});
var qa = c.lista("colaboradores");
var ra = G(m(oa.obras)[0]);
var sa = {};
m(oa.obras).forEach(function (ua) { if (m(oa.metas).some(function (xa) { return xa && xa.obraId === ua; })) { var va = L(ua); for (var wa in va) sa[wa] = va[wa]; } });
var ta = d.apurar({ config: oa, rdos: c.lista("rdo"), avancos: pa, folhas: sa, comp: na, hoje: n(), cal: ra,
colaboradores: qa.map(function (ua) { return { id: ua.id, nome: ua.nome, admissao: ua.admissao }; }) });
return { b: oa, ap: ta, cal: ra, colabs: qa, comp: na, fech: D(na) };
}
function N(na) { var oa = Store.obter(k(), "obras", na); return (oa && oa.nome) || na; }
function O(na) {
var oa = { fora: "neutro", antecipada: "ok", no_prazo: "ok", atrasada: "erro", vencida: "erro", em_andamento: "info", sem_prazo: "alerta" }[na.estado] || "neutro";
var pa = d.ROTULO_SITUACAO[na.estado] || na.estado;
return e.pilula(pa, oa) + (na.aguardando ? " " + e.pilula("diário aguardando aprovação", "alerta") : "");
}
var P = b.renderProdPremio;
b._renderProdPremioAntigo = P;
b.renderProdPremio = function () {
var na = x(), oa = w(), pa = v();
if (!b._bnComp) b._bnComp = o();
var qa = !!(pa && m(pa.servicos).length);
if (b._bnVer === "antigo" && na && typeof P === "function") {
return e.aviso({ tom: "info", titulo: "Medição diária por serviço.", texto: "Este é o modelo anterior, que continua funcionando.",
acaoHtml: '<button class="btn sm" data-gacao="bn-voltar">Voltar para a bonificação</button>' }) + P.call(b);
}
b._bnVer = "";
var ra = oa ? m(oa.obras) : [];
if (ra.length && ra.indexOf(b._bnObra) < 0) b._bnObra = ra[0];
var sa = [["resumo", "Resumo do mês"], ["metas", "Metas da obra"]];
if (na) { sa.push(["salario", "Salário e fatores"]); sa.push(["fechamento", "Fechamento"]); }
if (!sa.some(function (wa) { return wa[0] === b._bnAba; })) b._bnAba = "resumo";
var ta = [];
if (na && oa) ta.push('<button class="btn" data-gacao="bn-obras">Obras da bonificação</button>');
if (na && qa) ta.push('<button class="btn" data-gacao="bn-antigo">Medição diária por serviço</button>');
var ua = e.cab({ iconeHtml: c.svg("prodpremio", 22), titulo: "Produtividade e bonificação",
sub: oa ? "Metas por etapa, presença e bonificação do mês" : "Bonificação por função e por metas de etapa",
obraHtml: ra.length ? '<select id="bn-obra" data-gacao="bn-obra" aria-label="Obra">' + c.optsRec(ra.map(function (wa) { return { id: wa, nome: N(wa) }; }), "nome", b._bnObra, "Obra") + "</select>" : "",
acoes: ta, primariaHtml: oa ? '<button class="btn primary" data-gacao="bn-abrir-diario">Abrir o diário de hoje</button>' : "" });
if (!oa) {
return ua + e.secao({ corpoHtml: na
? e.vazio({ icone: "grafico", titulo: "A bonificação ainda não foi configurada",
texto: "Escolha a obra, defina os tipos de bonificação e o salário de cada pessoa, e traga as etapas do cronograma como metas.",
acaoHtml: '<button class="btn primary" data-gacao="bn-comecar">Começar a configurar</button>' })
: e.vazio({ icone: "grafico", titulo: "A bonificação ainda não foi configurada", texto: "Peça a quem cuida da gestão para configurar." }) });
}
ua += e.abas(sa.map(function (wa) { return { id: wa[0], rotulo: wa[1], ativa: wa[0] === b._bnAba, attrs: 'data-gacao="bn-aba"' }; }));
var va = M(b._bnComp);
if (b._bnAba === "metas") return ua + U(va);
if (b._bnAba === "salario") return ua + $(va);
if (b._bnAba === "fechamento") return ua + ca(va);
return ua + R(va);
};
function Q() {
return e.filtros([c.campo("Mês", '<input id="bn-comp" type="month" value="' + l(b._bnComp) + '">')]);
}
function R(na) {
var oa = na.ap, pa = oa.nota, qa = x(), ra = [];
var sa = na.fech && na.fech.estado === "homologado" ? na.fech : null;
if (sa) {
var ta = m(sa.metas).filter(function (ya) { return !ya.fora; });
pa = { total: ta.length, atingidas: ta.filter(function (ya) { return ya.atingida; }).length, abertas: 0, fora: m(sa.metas).length - ta.length, notaPct: sa.notaPct };
oa = { nota: pa, totalCent: sa.totalCent, pessoasPendentes: 0, linhas: m(sa.linhas), semDiario: na.ap.semDiario, presenca: { aguardando: 0 }, conclusoes: { aguardando: {} }, semMeta: false };
}
function ua(ya, za, Aa, Ba) { ra.push({ texto: ya, gacao: za, rotulo: Aa, attrs: Ba || "" }); }
if (qa) {
oa.linhas.filter(function (ya) { return ya.pendencias.length; }).slice(0, 4).forEach(function (ya) {
ua(ya.nome + ": " + ya.pendencia + ".", "bn-aba", "Corrigir", 'data-aba="salario"');
});
if (oa.pessoasPendentes > 4) ua("Mais " + (oa.pessoasPendentes - 4) + " pessoa(s) com pendência.", "bn-aba", "Ver todas", 'data-aba="salario"');
if (!m(na.b.pessoas).filter(function (ya) { return ya && ya.ativo !== false; }).length) ua("Nenhuma pessoa participa da bonificação ainda.", "bn-aba", "Escolher pessoas", 'data-aba="salario"');
}
if (oa.semMeta) ua("Este mês não tem nenhuma meta com prazo nele. A bonificação de metas fica em zero.", "bn-aba", "Ver as metas", 'data-aba="metas"');
if (oa.presenca.aguardando) ua(oa.presenca.aguardando + " diário(s) com presença esperando aprovação. Só entram na conta depois de aprovados.", "bn-ir-diarios", "Abrir os diários");
var va = Object.keys(oa.conclusoes.aguardando).length;
if (va) ua(va + " etapa(s) dada(s) como concluída(s) em diário que ainda não foi aprovado.", "bn-ir-diarios", "Abrir os diários");
if (oa.semDiario.lista.length) ua(oa.semDiario.lista.length + " dia(s) útil(eis) do mês sem diário.", "bn-abrir-diario", "Abrir o diário de hoje");
var wa = Q();
if (sa) {
wa = e.aviso({ tom: "ok", titulo: "Mês homologado.", texto: "Os valores abaixo são os congelados no fechamento de " + (Util.fmtData(sa.homologadoEm) || "") + ". Mudanças feitas depois não aparecem aqui até reabrir o mês." }) + wa;
} else if (ra.length) {
wa = e.aviso({ tom: "alerta", titulo: "O que falta para fechar o mês",
textoHtml: '<ul class="bn-falta" style="margin:6px 0 0 0;padding:0;list-style:none">' + ra.map(function (ya) {
return '<li style="display:flex;gap:12px;align-items:center;justify-content:space-between;padding:4px 0"><span>' + l(ya.texto) + "</span>" +
'<button class="btn sm" data-gacao="' + ya.gacao + '" ' + ya.attrs + ">" + l(ya.rotulo) + "</button></li>";
}).join("") + "</ul>" }) + wa;
}
var xa = [
{ rotulo: "Metas atingidas", valor: pa.total ? pa.atingidas + " de " + pa.total : "Sem metas", sub: pa.abertas ? pa.abertas + " ainda dentro do prazo" : (pa.fora ? pa.fora + " fora da conta" : ""), tom: pa.total && pa.atingidas === pa.total ? "pos" : "info", id: "bn-k-metas" },
{ rotulo: "Nota do mês", valor: pa.notaPct == null ? "Sem nota" : q(pa.notaPct), sub: pa.abertas ? "ainda pode subir" : (pa.notaPct == null ? "mês sem meta" : "fechada"), tom: pa.notaPct != null && pa.notaPct >= 100 ? "pos" : "info", id: "bn-k-nota" }
];
if (qa) xa.push({ rotulo: "Total a pagar", valor: oa.totalCent == null ? "Pendente" : p(oa.totalCent), sub: oa.pessoasPendentes ? oa.pessoasPendentes + " pessoa(s) com pendência" : "soma de quem está completo", tom: oa.pessoasPendentes ? "alerta" : "info", id: "bn-k-total" });
xa.push({ rotulo: "Dias sem diário", valor: String(oa.semDiario.lista.length), sub: oa.semDiario.semAprovado.length ? oa.semDiario.semAprovado.length + " com diário não aprovado" : "dias úteis até ontem", tom: oa.semDiario.lista.length ? "alerta" : "info", id: "bn-k-dias" });
wa += e.kpis(xa);
wa += e.secao({ titulo: "Metas de " + t(na.comp), sub: pa.total ? pa.atingidas + " de " + pa.total + " metas atingidas. Meta aberta conta na divisão e a nota sobe quando ela for entregue." : "",
corpoHtml: sa ? S(sa) : T(na) });
if (qa) {
wa += e.secao({ titulo: "Por pessoa", sub: "Valores do mês pelo que está aprovado até agora.", id: "bn-resumo-pessoas",
corpoHtml: oa.linhas.length ? aa(d.linhasRelatorio(oa), oa.totalCent, true) : '<p class="muted" style="margin:0">Nenhuma pessoa participa ainda.</p>' });
}
return wa;
}
function S(na) {
var oa = m(na.metas);
if (!oa.length) return '<p class="muted" style="margin:0">Nenhuma meta com prazo neste mês.</p>';
return '<table class="tbl" id="bn-tab-metas-mes"><thead><tr><th>ETAPA</th><th>ENTREGAR ATÉ</th><th>ENTREGUE EM</th><th>SITUAÇÃO</th></tr></thead><tbody>' + oa.map(function (pa) {
return "<tr><td>" + l(pa.nome) + "</td><td>" + l(r(pa.limite)) + "</td><td>" + l(r(pa.entregueEm)) + "</td><td>" + O({ estado: pa.estado }) + "</td></tr>";
}).join("") + "</tbody></table>";
}
function T(na) {
var oa = na.ap.nota.itens;
if (!oa.length) return '<p class="muted" style="margin:0">Nenhuma meta com prazo neste mês.</p>';
return '<table class="tbl" id="bn-tab-metas-mes"><thead><tr><th>ETAPA</th><th>ENTREGAR ATÉ</th><th>ENTREGUE EM</th><th>SITUAÇÃO</th></tr></thead><tbody>' + oa.map(function (pa) {
return "<tr><td>" + l(pa.meta.nome) + "</td><td>" + l(r(pa.sit.limite)) + "</td><td>" + l(r(pa.sit.entregueEm)) + "</td><td>" + O(pa.sit) + "</td></tr>";
}).join("") + "</tbody></table>";
}
function U(na) {
var oa = x(), pa = b._bnObra, qa = na.ap;
var ra = m(na.b.metas).filter(function (wa) { return wa && wa.obraId === pa; }).sort(function (wa, xa) { return wa.limite < xa.limite ? -1 : (wa.limite > xa.limite ? 1 : 0); });
var sa = qa.conclusoes, ta = qa.nota;
var ua;
if (!ra.length) {
ua = e.vazio({ icone: "obra", titulo: "Esta obra ainda não tem metas", texto: oa ? "Traga as etapas do cronograma e defina o prazo de cada uma." : "A gestão define as metas a partir do cronograma.",
acaoHtml: oa ? '<button class="btn primary" data-gacao="bn-trazer">Trazer etapas do cronograma</button>' : "" });
} else {
ua = '<table class="tbl" id="bn-tab-metas"><thead><tr><th>ETAPA</th><th>INÍCIO</th><th class="num">PRAZO (DIAS)</th><th>ENTREGAR ATÉ</th><th>ENTREGUE EM</th><th>SITUAÇÃO</th>' + (oa ? "<th></th>" : "") + "</tr></thead><tbody>" + ra.map(function (wa) {
var xa = wa.obraId + "|" + wa.noId, ya = d.situacaoMeta(wa, sa.porNo[xa] || null, n(), na.cal);
if (!sa.porNo[xa] && sa.aguardando[xa]) ya.aguardando = true;
var za = oa ? '<td style="white-space:nowrap"><button class="btn sm" data-gacao="bn-meta-prazo" data-id="' + l(wa.id) + '">Mudar prazo</button> ' +
'<button class="btn sm ghost" data-gacao="bn-meta-fora" data-id="' + l(wa.id) + '">' + (wa.fora ? "Voltar para a conta" : "Tirar da conta") + "</button></td>" : "";
return "<tr><td><b>" + l(wa.nome) + "</b>" + (wa.ajustes && wa.ajustes.length ? ' <span class="muted" title="' + l(wa.ajustes.map(function (Aa) { return r(Aa.de) + " para " + r(Aa.para) + ": " + Aa.motivo; }).join(" | ")) + '">(prazo mudado)</span>' : "") + "</td><td>" + l(r(wa.inicio)) + '</td><td class="num">' + l(wa.dias) + "</td><td>" + l(r(wa.limite)) +
"</td><td>" + l(r(ya.entregueEm)) + (ya.diasUsados != null ? ' <span class="muted">em ' + ya.diasUsados + (ya.diasUsados === 1 ? " dia" : " dias") + "</span>" : "") + "</td><td>" + O(ya) + "</td>" + za + "</tr>";
}).join("") + "</tbody></table>";
}
var va = '<p id="bn-rodape-metas" style="margin:12px 0 0"><b>' + (ta.total ? ta.atingidas + " de " + ta.total + " metas = " + q(ta.notaPct) : "Sem metas em " + t(na.comp)) + "</b>" +
' <span class="muted">em ' + l(t(na.comp)) + (ta.abertas ? ". Metas abertas contam na divisão: a nota ainda pode subir." : ".") + "</span></p>";
return Q() + e.secao({ titulo: "Metas de " + l(N(pa)), sub: "A data limite fica gravada na meta. Mudar o cronograma não muda o prazo combinado.",
acoesHtml: oa && ra.length ? '<button class="btn sm" data-gacao="bn-trazer">Trazer etapas do cronograma</button>' : "", corpoHtml: ua + (ra.length ? va : "") });
}
function V(na) { return na + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }
function W(na) { return na == null || na === "" ? "" : String(na).replace(".", ","); }
function X(na) {
var oa = na.b, pa = {};
m(oa.pessoas).forEach(function (sa) { if (sa && sa.colaboradorId != null) pa[String(sa.colaboradorId)] = sa; });
var qa = {};
Object.keys(na.ap.presenca.porPessoa).forEach(function (sa) { var ta = na.ap.presenca.porPessoa[sa]; if (ta.presentes || ta.faltas || ta.justificadas) qa[sa] = 1; });
var ra = [];
na.colabs.filter(function (sa) { return !sa.status || sa.status === "ativo"; }).forEach(function (sa) {
var ta = pa[String(sa.id)];
var ua = !!(qa[String(sa.id)] || (sa.obraId && m(oa.obras).indexOf(sa.obraId) > -1));
ra.push({ colaboradorId: String(sa.id), nome: sa.nome || String(sa.id), carteira: ta ? W(ta.carteira) : "", funcaoTipoId: ta ? (ta.funcaoTipoId || "") : "",
adicionais: ta ? m(ta.adicionais).slice() : [], metaCheia: ta ? W(ta.metaCheia) : "", participa: ta ? ta.ativo !== false : ua });
});
m(oa.pessoas).forEach(function (sa) {
if (!sa || sa.colaboradorId == null) return;
if (ra.some(function (ta) { return ta.colaboradorId === String(sa.colaboradorId); })) return;
ra.push({ colaboradorId: String(sa.colaboradorId), nome: (sa.nome || sa.colaboradorId) + " (fora do cadastro ativo)", carteira: W(sa.carteira), funcaoTipoId: sa.funcaoTipoId || "",
adicionais: m(sa.adicionais).slice(), metaCheia: W(sa.metaCheia), participa: sa.ativo !== false });
});
return { tipos: m(oa.tipos).map(function (sa) { return { id: sa.id, nome: sa.nome || "", grupo: sa.grupo === "adicional" ? "adicional" : "funcao", fator: W(sa.fator), fixo: W(sa.fixo) }; }), pessoas: ra };
}
function Y(na) {
return na.tipos.map(function (oa) { return { id: oa.id, nome: oa.nome, grupo: oa.grupo, fator: oa.fator === "" ? null : d.num(oa.fator), fixo: oa.fixo === "" ? null : d.num(oa.fixo) }; });
}
function Z(na, oa) {
var pa = d.bonusFuncao({ carteira: na.carteira === "" ? null : d.num(na.carteira), funcaoTipoId: na.funcaoTipoId, adicionais: na.adicionais }, oa);
var qa = pa.funcaoCent == null ? e.pilula("pendente", "alerta") : l(u(pa.fator)) + (pa.fixoCent ? ' <span class="muted">+ fixo</span>' : "");
var ra = pa.funcaoCent == null ? e.pilula("pendente", "alerta") : l(Util.fmtMoeda((Math.round((d.num(na.carteira) || 0) * 100) + pa.funcaoCent) / 100));
return { fator: qa, salario: ra, pend: pa.pendencias.join("; ") };
}
var _ = "border:1px solid var(--linha-forte);border-radius:var(--raio-sm);padding:6px 8px;background:var(--surface);color:var(--texto);";
function $(na) {
if (!b._bnDraft) b._bnDraft = X(na);
var oa = b._bnDraft, pa = Y(oa);
var qa = '<table class="tbl" id="bn-tab-tipos"><thead><tr><th>NOME</th><th>TIPO</th><th class="num">FATOR (1,20 = 20 % a mais)</th><th class="num">VALOR FIXO (R$)</th><th></th></tr></thead><tbody>' +
oa.tipos.map(function (wa, xa) {
return "<tr><td><input data-bnt-nome=\"" + xa + "\" value=\"" + l(wa.nome) + "\" style=\"width:100%;" + _ + "\"></td>" +
"<td><select data-bnt-grupo=\"" + xa + "\"><option value=\"funcao\"" + (wa.grupo === "funcao" ? " selected" : "") + ">Função</option><option value=\"adicional\"" + (wa.grupo === "adicional" ? " selected" : "") + ">Adicional</option></select></td>" +
"<td class=\"num\"><input data-bnt-fator=\"" + xa + "\" inputmode=\"decimal\" value=\"" + l(wa.fator) + "\" placeholder=\"sem fator\" style=\"width:110px;text-align:right;" + _ + "\"></td>" +
"<td class=\"num\"><input data-bnt-fixo=\"" + xa + "\" inputmode=\"decimal\" value=\"" + l(wa.fixo) + "\" placeholder=\"sem valor\" style=\"width:110px;text-align:right;" + _ + "\"></td>" +
"<td><button class=\"btn sm ghost\" data-gacao=\"bn-tipo-remover\" data-i=\"" + xa + "\">Remover</button></td></tr>";
}).join("") + "</tbody></table>";
var ra = oa.tipos.filter(function (wa) { return wa.grupo === "funcao"; }), sa = oa.tipos.filter(function (wa) { return wa.grupo === "adicional"; });
var ta = '<table class="tbl" id="bn-tab-pessoas"><thead><tr><th>PARTICIPA</th><th>COLABORADOR</th><th class="num">CARTEIRA (R$)</th><th>FUNÇÃO</th><th>ADICIONAIS</th><th class="num">FATOR FINAL</th><th class="num">COM FUNÇÃO</th><th class="num">METAS, VALOR CHEIO (R$)</th></tr></thead><tbody>' +
oa.pessoas.map(function (wa, xa) {
var ya = Z(wa, pa);
return "<tr" + (wa.participa ? "" : " style=\"opacity:.6\"") + "><td><input type=\"checkbox\" data-bnp-part=\"" + xa + "\"" + (wa.participa ? " checked" : "") + "></td>" +
"<td style=\"white-space:nowrap\">" + l(wa.nome) + "</td>" +
"<td class=\"num\"><input data-bnp-cart=\"" + xa + "\" inputmode=\"decimal\" value=\"" + l(wa.carteira) + "\" placeholder=\"vazio\" style=\"width:96px;text-align:right;" + _ + "\"></td>" +
"<td><select data-bnp-func=\"" + xa + "\"><option value=\"\">Escolher</option>" + ra.map(function (za) { return "<option value=\"" + l(za.id) + "\"" + (za.id === wa.funcaoTipoId ? " selected" : "") + ">" + l(za.nome || "(sem nome)") + "</option>"; }).join("") + "</select></td>" +
"<td>" + (sa.length ? sa.map(function (za) { return "<label style=\"white-space:nowrap;margin-right:10px\"><input type=\"checkbox\" data-bnp-adic=\"" + xa + "\" data-tipo=\"" + l(za.id) + "\"" + (wa.adicionais.indexOf(za.id) > -1 ? " checked" : "") + "> <span data-bn-tn=\"" + l(za.id) + "\">" + l(za.nome || "(sem nome)") + "</span></label>"; }).join("") : "<span class=\"muted\">nenhum</span>") + "</td>" +
"<td class=\"num\" id=\"bn-ff-" + xa + "\" title=\"" + l(ya.pend) + "\">" + ya.fator + "</td><td class=\"num\" id=\"bn-sf-" + xa + "\" title=\"" + l(ya.pend) + "\">" + ya.salario + "</td>" +
"<td class=\"num\"><input data-bnp-cheia=\"" + xa + "\" inputmode=\"decimal\" value=\"" + l(wa.metaCheia) + "\" placeholder=\"vazio\" style=\"width:96px;text-align:right;" + _ + "\"></td></tr>";
}).join("") + "</tbody></table>";
var ua = '<div class="flex" style="gap:12px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px">' +
c.campo("Carteira de todos (R$)", '<input id="bn-todos-cart" inputmode="decimal" style="width:140px">') +
'<button class="btn sm" data-gacao="bn-todos" data-campo="carteira">Aplicar a quem participa</button>' +
c.campo("Metas, valor cheio de todos (R$)", '<input id="bn-todos-cheia" inputmode="decimal" style="width:140px">') +
'<button class="btn sm" data-gacao="bn-todos" data-campo="cheia">Aplicar a quem participa</button></div>';
var va = d.regras(na.b).reduzPorFalta;
return e.secao({ titulo: "Tipos de bonificação", sub: "Cada tipo tem um fator ou um valor fixo, ou os dois. Fatores somam o que passa de 1: 1,20 e 1,10 viram 1,30. Fator abaixo de 1 não é aceito.",
acoesHtml: '<button class="btn sm" data-gacao="bn-tipo-novo">Adicionar tipo</button>', corpoHtml: qa }) +
e.secao({ titulo: "Pessoas", sub: "Os números mudam na hora. Vazio fica como pendência, nunca como zero.",
corpoHtml: ua + ta + '<label style="display:block;margin-top:12px"><input type="checkbox" id="bn-reduz"' + (va ? " checked" : "") + '> Falta sem justificativa reduz a bonificação de metas na proporção dos dias</label>' +
'<p class="muted" style="margin:6px 0 0">Falta justificada nunca reduz. Desligada, quem tem ao menos um dia presente recebe a bonificação de metas sem desconto.</p>' }) +
'<div style="margin-top:16px"><button class="btn primary" id="bn-salvar" data-gacao="bn-salvar">Salvar</button></div>';
}
function aa(na, oa, pa) {
na = m(na);
if (!na.length) return e.vazio({ icone: "grafico", titulo: "Nada a fechar neste mês", texto: "Só entram pessoas marcadas como participantes, com diário aprovado." });
return '<table class="tbl" id="bn-tab-fech"><thead><tr><th>COLABORADOR</th><th class="num">CARTEIRA</th><th>FUNÇÃO</th><th>METAS</th><th>PRESENÇA</th><th class="num">BONIFICAÇÃO DE METAS</th><th class="num">TOTAL</th>' + (pa ? "" : "<th>PENDÊNCIA</th>") + "</tr></thead><tbody>" + na.map(function (qa) {
var ra = function (sa) { return sa == null ? e.pilula("pendente", "alerta") : p(sa); };
return "<tr><td><b>" + l(qa.nome) + '</b></td><td class="num">' + ra(qa.carteiraCent) + "</td><td>" + l(qa.funcao || "") + (qa.funcaoCent != null ? '<br><span class="muted">mais ' + l(p(qa.funcaoCent)) + "</span>" : "") + "</td><td>" + l(qa.metasTexto) + "</td><td>" + l(qa.presencaTexto) + " dias</td>" +
'<td class="num">' + ra(qa.metasCent) + '</td><td class="num"><b>' + ra(qa.totalCent) + "</b></td>" + (pa ? "" : "<td>" + l(qa.pendencia || qa.aviso || "") + "</td>") + "</tr>";
}).join("") + '<tr><td colspan="6"><b>Total</b></td><td class="num"><b>' + (oa == null ? e.pilula("pendente", "alerta") : p(oa)) + "</b></td>" + (pa ? "" : "<td></td>") + "</tr></tbody></table>";
}
function ba(na) {
var oa = m(na && na.historico);
if (!oa.length) return "";
var pa = { homologar: "Homologado", reabrir: "Reaberto" };
return e.secao({ titulo: "Histórico do fechamento", sub: "Nada é apagado: cada homologação e cada reabertura fica registrada.",
corpoHtml: '<table class="tbl" id="bn-historico"><thead><tr><th>AÇÃO</th><th>POR</th><th>QUANDO</th><th class="num">PESSOAS</th><th class="num">TOTAL</th></tr></thead><tbody>' +
oa.slice().reverse().map(function (qa) { return "<tr><td>" + l(pa[qa.acao] || qa.acao) + "</td><td>" + l(qa.por || "") + "</td><td>" + l(Util.fmtData(qa.em) || "") + '</td><td class="num">' + l(qa.pessoas == null ? "" : qa.pessoas) + '</td><td class="num">' + p(qa.totalCent || 0) + "</td></tr>"; }).join("") + "</tbody></table>" });
}
function ca(na) {
var oa = Q();
if (!x()) return oa + e.aviso({ tom: "alerta", titulo: "O fechamento é da gestão.", texto: "Quem lança o diário vê as metas e a nota do mês." });
var pa = Store.obter(k(), h, d.idFechamento(na.comp)), qa = na.ap;
var ra = '<p class="muted" id="bn-nota-bruto" style="margin:10px 0 0">' + l(da) + "</p>";
var sa = '<button class="btn sm" data-gacao="bn-xlsx">Relatório para pagamento (Excel)</button> <button class="btn sm" data-gacao="bn-imprimir">Imprimir</button>';
if (pa && pa.estado === "homologado") {
oa += e.aviso({ tom: "ok", titulo: "Mês homologado.", texto: "Por " + (pa.homologadoPor || "") + " em " + (Util.fmtData(pa.homologadoEm) || "") + ". Os valores abaixo estão congelados: mudar carteira, fator ou meta agora não altera este mês. Para alterar, reabra." });
oa += e.kpis([{ rotulo: "Nota do mês", valor: pa.notaPct == null ? "Sem nota" : q(pa.notaPct) }, { rotulo: "Pessoas", valor: String(m(pa.linhas).length) }, { rotulo: "Total do mês", valor: p(pa.totalCent), tom: "info", id: "bn-k-total-fech" }]);
oa += e.secao({ titulo: "Pagamento de " + t(na.comp) + " (congelado)", acoesHtml: sa + ' <button class="btn sm ghost" data-gacao="bn-reabrir">Reabrir</button>', corpoHtml: aa(pa.linhas, pa.totalCent) + ra });
return oa + ba(pa);
}
if (pa && pa.estado === "reaberto") oa += e.aviso({ tom: "info", titulo: "Mês reaberto.", texto: "Reaberto por " + (pa.reabertoPor || "") + " em " + (Util.fmtData(pa.reabertoEm) || "") + ". Ajuste o que for preciso e homologue de novo; o histórico guarda as duas homologações." });
if (qa.pessoasPendentes) oa += e.aviso({ tom: "alerta", titulo: "Faltam dados para fechar.", texto: qa.pessoasPendentes + " pessoa(s) com pendência. Complete em Salário e fatores." });
if (qa.semMeta) oa += e.aviso({ tom: "alerta", titulo: "Mês sem meta.", texto: "A bonificação de metas está em zero. Para homologar, a gestão precisa confirmar." });
oa += e.kpis([{ rotulo: "Nota do mês", valor: qa.nota.notaPct == null ? "Sem nota" : q(qa.nota.notaPct), sub: qa.nota.abertas ? "ainda pode subir" : "" }, { rotulo: "Metas atingidas", valor: qa.nota.total ? qa.nota.atingidas + " de " + qa.nota.total : "Sem metas" },
{ rotulo: "Pessoas", valor: String(qa.linhas.length) }, { rotulo: "Total a pagar", valor: qa.totalCent == null ? "Pendente" : p(qa.totalCent), tom: "info", id: "bn-k-total-fech" }]);
oa += e.secao({ titulo: "Pagamento de " + t(na.comp) + " (ainda não homologado)", sub: "Nada é lançado no Financeiro: a saída é o relatório para o pagamento.",
acoesHtml: sa + ' <button class="btn sm primary" data-gacao="bn-homologar">Homologar mês</button>', corpoHtml: aa(d.linhasRelatorio(qa), qa.totalCent) + ra });
return oa + ba(pa);
}
var da = "Valores brutos do combinado. Faltas na carteira, encargos e descontos ficam com a contabilidade.";
function ea(na, oa) {
var pa = new na.Workbook(), qa = "FF0F2740", ra = "FFFFFFFF", sa = "R$ #,##0.00";
var ta = pa.addWorksheet("Pagamento do mês");
ta.addRow(["Bonificação: " + t(oa.comp) + (oa.homologado ? "" : " (não homologado)")]).font = { bold: true, size: 13 };
ta.addRow(["Rubrica: " + (oa.rubrica || d.RUBRICA) + ". Nota do mês: " + (oa.notaPct == null ? "sem metas" : q(oa.notaPct))]);
ta.addRow([da]).font = { italic: true };
ta.addRow([]);
var ua = ta.addRow(["Colaborador", "Função", "Salário em carteira", "Bonificação de função", "Metas", "Presença (dias)", "Bonificação de metas", "Total", "Pendência"]);
ua.eachCell(function (za) { za.font = { bold: true, color: { argb: ra } }; za.fill = { type: "pattern", pattern: "solid", fgColor: { argb: qa } }; });
var va = function (za) { return za == null ? null : za / 100; };
m(oa.linhas).forEach(function (za) {
var Aa = ta.addRow([za.nome, za.funcao || "", va(za.carteiraCent), va(za.funcaoCent), za.metasTexto, za.presencaTexto, va(za.metasCent), va(za.totalCent), za.pendencia || ""]);
[3, 4, 7, 8].forEach(function (Ba) { Aa.getCell(Ba).numFmt = sa; });
});
var wa = ta.addRow(["Total", "", "", "", "", "", "", va(oa.totalCent), ""]);
wa.font = { bold: true }; wa.getCell(8).numFmt = sa;
[30, 18, 20, 22, 12, 16, 22, 16, 40].forEach(function (za, Aa) { ta.getColumn(Aa + 1).width = za; });
var xa = pa.addWorksheet("Metas do mês");
var ya = xa.addRow(["Etapa", "Início", "Prazo (dias)", "Entregar até", "Entregue em", "Situação", "Na conta"]);
ya.eachCell(function (za) { za.font = { bold: true, color: { argb: ra } }; za.fill = { type: "pattern", pattern: "solid", fgColor: { argb: qa } }; });
m(oa.metas).forEach(function (za) { xa.addRow([za.nome, r(za.inicio), za.dias, r(za.limite), r(za.entregueEm), d.ROTULO_SITUACAO[za.estado] || za.estado, za.fora ? "Não: " + (za.foraMotivo || "") : "Sim"]); });
[34, 14, 12, 14, 14, 22, 30].forEach(function (za, Aa) { xa.getColumn(Aa + 1).width = za; });
return pa;
}
b._bnXlsxConstruir = ea;
function fa(na) {
var oa = Store.obter(k(), h, d.idFechamento(na));
if (oa && oa.estado === "homologado") {
return { comp: na, homologado: true, linhas: m(oa.linhas), totalCent: oa.totalCent, notaPct: oa.notaPct,
metas: m(oa.metas), rubrica: (w() || {}).rubrica };
}
var pa = M(na), qa = pa.ap;
return { comp: na, homologado: false, linhas: d.linhasRelatorio(qa), totalCent: qa.totalCent, notaPct: qa.nota.notaPct,
metas: ga(qa), rubrica: pa.b.rubrica };
}
function ga(na) {
return na.nota.itens.map(function (oa) {
var pa = oa.meta;
return { id: pa.id, obraId: pa.obraId, noId: pa.noId, nome: pa.nome, inicio: pa.inicio, dias: pa.dias, limite: pa.limite, fora: !!pa.fora, foraMotivo: pa.foraMotivo || "",
ajustes: m(pa.ajustes).map(function (qa) { return { de: qa.de, para: qa.para, motivo: qa.motivo, por: qa.por, em: qa.em }; }),
estado: oa.sit.estado, atingida: !!oa.sit.atingida, entregueEm: oa.sit.entregueEm || "" };
});
}
function ha(na) { var oa = c.v(na); return oa === "" ? null : d.num(oa); }
function ia() {
return b._bnDraft;
}
b.registrarAcoes(j, {
"bn-aba": function (na) { b._bnAba = na.aba || "resumo"; if (b._bnAba !== "salario") b._bnDraft = null; App.render(); },
"bn-obra": function (na) { b._bnObra = na && na.value != null ? String(na.value) : ""; App.render(); },
"bn-voltar": function () { b._bnVer = ""; App.render(); },
"bn-antigo": function () {
if (!z("Só quem vê valores da bonificação abre a medição por serviço.")) return;
b._bnVer = "antigo"; App.render();
},
"bn-ir-diarios": function () { if (typeof App !== "undefined" && App.irPara) App.irPara("rdo"); },
"bn-abrir-diario": function () { b._bonifAbrirDiario(); },
"bn-comecar": function () {
if (!z()) return;
var na = c.lista("obras");
if (!y(na.length > 0, "Cadastre a obra primeiro, em Obras.")) return;
UI.modal("Começar a configurar a bonificação",
"<p>Escolha a obra em que a bonificação vale. Dá para acrescentar outras depois.</p>" + c.campo("Obra", '<select id="bn-nova-obra">' + c.optsRec(na, "nome", "", "Escolher") + "</select>"),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Começar", classe: "primary", onClick: function () {
if (!z()) return;
var oa = c.v("bn-nova-obra");
if (!y(!!oa, "Escolha a obra.")) return;
if (w()) { UI.fecharModal(); App.render(); return; }
if (!B(d.novaConfig([oa]))) { UI.toast("Não consegui gravar a configuração.", "erro"); return; }
UI.fecharModal(); b._bnObra = oa; b._bnAba = "salario"; b._bnDraft = null;
UI.toast("Bonificação criada. Defina os fatores e o salário de cada pessoa.", "ok"); App.render();
} }]);
},
"bn-obras": function () {
if (!z()) return;
var na = w(); if (!na) return;
var oa = c.lista("obras");
UI.modal("Obras da bonificação",
"<p>O fechamento é por mês e por pessoa, juntando as obras marcadas. A presença e as etapas do diário só aparecem nelas.</p>" +
oa.map(function (pa) { return '<label style="display:block;margin:6px 0"><input type="checkbox" data-bn-obra-ck="' + l(pa.id) + '"' + (m(na.obras).indexOf(pa.id) > -1 ? " checked" : "") + "> " + l(pa.nome || pa.id) + "</label>"; }).join(""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
if (!z()) return;
var pa = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-bn-obra-ck]"), function (ra) { if (ra.checked) pa.push(ra.getAttribute("data-bn-obra-ck")); });
if (!y(pa.length > 0, "Deixe ao menos uma obra marcada.")) return;
var qa = w(); if (!qa) return;
qa.obras = pa;
if (!B(qa)) { UI.toast("Não consegui gravar.", "erro"); return; }
UI.fecharModal(); UI.toast("Obras da bonificação salvas.", "ok"); App.render();
} }]);
},
"bn-trazer": function () {
if (!z("Só a gestão traz etapas do cronograma como meta.")) return;
var na = w(); if (!na) return;
var oa = b._bnObra; if (!y(!!oa, "Escolha a obra.")) return;
var pa = K(oa);
if (!pa.ok) { UI.toast(pa.erro, "erro"); return; }
if (!pa.itens.length) { UI.toast("O plano desta obra ainda não tem etapas com data.", "aviso"); return; }
var qa = {}; m(na.metas).forEach(function (ua) { qa[d.idMeta(ua.obraId, ua.noId)] = 1; });
b._bnEtapas = pa.itens;
var ra = {}; try { ra[oa] = CronoBase.avanco(App._cronoListaCrono(oa), oa); } catch (ua) {}
var sa = d.conclusoes(c.lista("rdo").filter(function (ua) { return ua && ua.obraId === oa; }), ra).porNo;
var ta = pa.itens.map(function (ua, va) {
var wa = !!qa[d.idMeta(oa, ua.noId)], xa = !!sa[oa + "|" + ua.noId];
return "<tr><td><input type=\"checkbox\" data-bn-et=\"" + va + "\"" + (wa || ua.terceiro ? " disabled" : (xa || ua.tipo === "Subetapa" ? "" : " checked")) + "></td><td>" + l(J(ua)) + "</td><td>" + l(ua.tipo) + "</td><td>" + l(r(ua.inicio)) + "</td><td>" + l(r(ua.fim)) + "</td><td class=\"num\">" + ua.dias + "</td><td>" +
(wa ? e.pilula("já é meta", "neutro") : (ua.terceiro ? e.pilula("de terceiro ou do cliente", "alerta") : (xa ? e.pilula("já entregue", "ok") : ""))) + "</td></tr>";
}).join("");
UI.modal("Trazer etapas do cronograma",
"<p>Marque o que vira meta. O prazo sai das datas do plano agora e fica gravado na meta: se o cronograma mudar depois, o prazo combinado não muda.</p>" +
'<div style="max-height:50vh;overflow:auto"><table class="tbl"><thead><tr><th></th><th>ETAPA</th><th>TIPO</th><th>INÍCIO</th><th>FIM</th><th class="num">DIAS</th><th></th></tr></thead><tbody>' + ta + "</tbody></table></div>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Trazer as marcadas", classe: "primary", onClick: function () {
if (!z()) return;
var ua = w(); if (!ua) return;
var va = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-bn-et]"), function (xa) {
if (!xa.checked || xa.disabled) return;
var ya = (b._bnEtapas || [])[+xa.getAttribute("data-bn-et")];
if (ya) va.push({ obraId: oa, noId: ya.noId, nome: J(ya), inicio: ya.inicio, dias: ya.dias });
});
if (!y(va.length > 0, "Marque ao menos uma etapa.")) return;
var wa = d.trazerEtapas(ua.metas, va, { cal: G(oa), por: A(), em: Util.agoraISO() });
ua.metas = wa.metas;
if (!B(ua)) { UI.toast("Não consegui gravar as metas.", "erro"); return; }
UI.fecharModal();
UI.toast(wa.criadas.length + " meta(s) criada(s)." + (wa.jaExistiam.length ? " " + wa.jaExistiam.length + " já existia(m) e não foi(ram) mexida(s)." : "") + (wa.recusadas.length ? " " + wa.recusadas.length + " recusada(s) por falta de prazo." : ""), wa.recusadas.length ? "aviso" : "ok");
App.render();
} }]);
},
"bn-meta-prazo": function (na) {
if (!z("Só a gestão muda o prazo de uma meta.")) return;
var oa = w(); if (!oa) return;
var pa = m(oa.metas).filter(function (qa) { return qa.id === na.id; })[0]; if (!pa) return;
if (!E(d.mesDe(pa.limite))) return;
UI.modal("Mudar o prazo de " + pa.nome,
"<p>O prazo combinado fica no histórico da meta, com o motivo e quem mudou. O \"entregar até\" é recalculado pelo calendário da obra.</p>" +
'<div class="flex" style="gap:12px;flex-wrap:wrap">' + c.campo("Início", '<input id="bn-mp-ini" type="date" value="' + l(pa.inicio) + '">') + c.campo("Prazo (dias úteis)", '<input id="bn-mp-dias" inputmode="numeric" value="' + l(pa.dias) + '" style="width:100px">') + "</div>" +
c.campo("Motivo *", '<textarea id="bn-mp-motivo" rows="2" placeholder="Por que o prazo mudou"></textarea>'),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Mudar o prazo", classe: "primary", onClick: function () {
if (!z()) return;
var qa = w(); if (!qa) return;
var ra = -1; m(qa.metas).forEach(function (ta, ua) { if (ta.id === na.id) ra = ua; });
if (ra < 0) return;
if (!E(d.mesDe(qa.metas[ra].limite))) return;
var sa = d.ajustarMeta(qa.metas[ra], { inicio: c.v("bn-mp-ini"), dias: c.v("bn-mp-dias"), motivo: c.v("bn-mp-motivo"), por: A(), em: Util.agoraISO() }, G(qa.metas[ra].obraId));
if (!sa.ok) { UI.toast(sa.erro, "erro"); return; }
if (!E(d.mesDe(sa.meta.limite))) return;
qa.metas[ra] = sa.meta;
if (!B(qa)) { UI.toast("Não consegui gravar.", "erro"); return; }
UI.fecharModal(); UI.toast("Prazo mudado: entregar até " + r(sa.meta.limite) + ".", "ok"); App.render();
} }]);
},
"bn-meta-fora": function (na) {
if (!z("Só a gestão tira uma meta da conta.")) return;
var oa = w(); if (!oa) return;
var pa = m(oa.metas).filter(function (ra) { return ra.id === na.id; })[0]; if (!pa) return;
if (!E(d.mesDe(pa.limite))) return;
var qa = !pa.fora;
UI.modal(qa ? "Tirar da conta: " + pa.nome : "Voltar para a conta: " + pa.nome,
"<p>" + (qa ? "A meta deixa de contar na nota do mês (por exemplo, atraso do contratante). " : "A meta volta a contar na nota do mês. ") + "O motivo fica no histórico.</p>" + c.campo("Motivo *", '<textarea id="bn-mf-motivo" rows="2"></textarea>'),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Confirmar", classe: "primary", onClick: function () {
if (!z()) return;
var ra = w(); if (!ra) return;
var sa = -1; m(ra.metas).forEach(function (ua, va) { if (ua.id === na.id) sa = va; });
if (sa < 0) return;
if (!E(d.mesDe(ra.metas[sa].limite))) return;
var ta = d.foraDaConta(ra.metas[sa], qa, c.v("bn-mf-motivo"), A(), Util.agoraISO());
if (!ta.ok) { UI.toast(ta.erro, "erro"); return; }
ra.metas[sa] = ta.meta;
if (!B(ra)) { UI.toast("Não consegui gravar.", "erro"); return; }
UI.fecharModal(); UI.toast(qa ? "Meta fora da conta." : "Meta de volta na conta.", "ok"); App.render();
} }]);
},
"bn-tipo-novo": function () {
if (!z()) return;
var na = ia(); if (!na) return;
na.tipos.push({ id: V("tp_"), nome: "", grupo: "adicional", fator: "", fixo: "" });
App.render();
},
"bn-tipo-remover": function (na) {
if (!z()) return;
var oa = ia(); if (!oa) return;
var pa = +na.i, qa = oa.tipos[pa]; if (!qa) return;
var ra = oa.pessoas.filter(function (sa) { return sa.funcaoTipoId === qa.id || sa.adicionais.indexOf(qa.id) > -1; });
if (!y(!ra.length, "Este tipo está em uso por " + ra.slice(0, 3).map(function (sa) { return sa.nome; }).join(", ") + (ra.length > 3 ? " e mais " + (ra.length - 3) : "") + ". Troque a função ou o adicional dessas pessoas antes de remover.")) return;
oa.tipos.splice(pa, 1); App.render();
},
"bn-todos": function (na) {
if (!z()) return;
var oa = ia(); if (!oa) return;
var pa = na.campo === "cheia" ? "cheia" : "carteira", qa = c.v(pa === "cheia" ? "bn-todos-cheia" : "bn-todos-cart");
var ra = qa === "" ? null : d.num(qa);
if (!y(ra != null && ra >= 0, "Digite um valor válido (zero ou mais).")) return;
var sa = 0;
oa.pessoas.forEach(function (ta) { if (ta.participa) { ta[pa === "cheia" ? "metaCheia" : "carteira"] = W(ra); sa++; } });
UI.toast("Valor aplicado a " + sa + " pessoa(s) que participam.", "ok"); App.render();
},
"bn-salvar": function () {
if (!z()) return;
var na = ia(), oa = w(); if (!na || !oa) return;
var pa = [], qa = [], ra = {};
na.tipos.forEach(function (va) {
var wa = String(va.nome || "").trim();
if (!wa) { pa.push("Todo tipo precisa de nome."); return; }
if (ra[wa.toLowerCase()]) { pa.push("Tipo repetido: " + wa + "."); return; }
ra[wa.toLowerCase()] = 1;
var xa = va.fator === "" ? null : d.num(va.fator), ya = va.fixo === "" ? null : d.num(va.fixo);
if (va.fator !== "" && xa == null) pa.push("Fator inválido em " + wa + ".");
else if (xa != null && xa < 1) pa.push("O fator de " + wa + " é menor que 1: isso reduziria o salário. Use 1 ou mais.");
else if (xa != null && xa > d.FATOR_MAX) pa.push("Fator " + va.fator + " parece digitado errado. 1,20 significa 20 % a mais; para valor em reais use a coluna Valor fixo.");
if (va.fixo !== "" && ya == null) pa.push("Valor fixo inválido em " + wa + ".");
else if (ya != null && ya < 0) pa.push("O valor fixo de " + wa + " não pode ser negativo.");
qa.push({ id: va.id, nome: wa, grupo: va.grupo === "adicional" ? "adicional" : "funcao", fator: xa, fixo: ya });
});
var sa = [];
na.pessoas.forEach(function (va) {
var wa = va.carteira === "" ? null : d.num(va.carteira), xa = va.metaCheia === "" ? null : d.num(va.metaCheia);
if ((va.carteira !== "" && wa == null) || (wa != null && wa < 0)) { pa.push("Salário inválido para " + va.nome + "."); return; }
if ((va.metaCheia !== "" && xa == null) || (xa != null && xa < 0)) { pa.push("Valor cheio inválido para " + va.nome + "."); return; }
var ya = wa != null || xa != null || va.funcaoTipoId || va.adicionais.length;
if (!va.participa && !ya) return;
sa.push({ colaboradorId: va.colaboradorId, nome: va.nome.replace(/ \(fora do cadastro ativo\)$/, ""), carteira: wa, funcaoTipoId: va.funcaoTipoId || "", adicionais: va.adicionais.slice(),
metaCheia: xa, ativo: !!va.participa });
});
if (pa.length) { UI.toast(pa[0] + (pa.length > 1 ? " (mais " + (pa.length - 1) + " problema(s))" : ""), "erro"); return; }
var ta = document.getElementById("bn-reduz");
var ua = w(); if (!ua) return;
ua.tipos = qa; ua.pessoas = sa;
ua.regras = { reduzPorFalta: ta ? !!ta.checked : d.regras(ua).reduzPorFalta };
if (!B(ua)) { UI.toast("Não consegui gravar.", "erro"); return; }
b._bnDraft = null;
UI.toast("Salário e fatores salvos.", "ok"); App.render();
},
"bn-homologar": function () {
if (!z("Só a gestão homologa o mês.")) return;
var na = b._bnComp, oa = w(); if (!oa) return;
if (!E(na)) return;
var pa = M(na), qa = pa.ap;
if (!y(qa.linhas.length > 0, "Não há ninguém participando para fechar neste mês.")) return;
if (!y(!qa.pessoasPendentes, qa.pessoasPendentes + " pessoa(s) com pendência: " + qa.linhas.filter(function (ra) { return ra.pendencias.length; }).slice(0, 3).map(function (ra) { return ra.nome; }).join(", ") + ". Complete em Salário e fatores antes de homologar.")) return;
UI.modal("Homologar " + t(na) + "?",
"<p>Isto congela os valores do mês: <b>" + qa.linhas.length + " pessoa(s)</b>, total de <b>" + l(p(qa.totalCent)) + "</b>, nota " + l(qa.nota.notaPct == null ? "sem metas" : q(qa.nota.notaPct)) + ". Depois, mudar prazo ou tirar meta da conta neste mês só depois de reabrir.</p>" +
(function () {
var ra = Store.obter(k(), h, d.idFechamento(na));
if (!ra || ra.estado !== "reaberto" || ra.totalCent == null || qa.totalCent == null) return "";
var sa = qa.totalCent - ra.totalCent;
return "<p><b>Mês reaberto.</b> Total homologado antes: <b>" + l(p(ra.totalCent)) + "</b>. Novo total: <b>" + l(p(qa.totalCent)) + "</b>. Diferença: <b>" + (sa > 0 ? "mais " : (sa < 0 ? "menos " : "")) + l(p(Math.abs(sa))) + "</b>. Se o valor antigo já foi pago, o acerto é com a contabilidade.</p>";
})() +
(function () {
var ra = qa.nota.itens.filter(function (sa) { return sa.sit.aguardando; }).length;
return ra ? "<p><b>" + ra + " meta(s) do mês estão com a conclusão em diário que ainda não foi aprovado.</b> Elas ficam como não atingidas neste fechamento.</p>" : "";
})() +
(qa.nota.abertas ? "<p><b>" + qa.nota.abertas + " meta(s) ainda dentro do prazo</b> contam como não atingidas neste fechamento.</p>" : "") +
(qa.presenca.aguardando ? "<p><b>" + qa.presenca.aguardando + " diário(s) com presença ainda não aprovado(s)</b> ficam de fora.</p>" : "") +
(qa.semMeta ? '<p><b>Este mês não tem nenhuma meta.</b> A bonificação de metas de todos fica em R$ 0,00.</p><label><input type="checkbox" id="bn-conf-semmeta"> Confirmo que o mês fecha sem meta</label>' : "") +
"<p>Nada é lançado no Financeiro: a saída é o relatório para o pagamento.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Homologar", classe: "primary", onClick: function () {
if (!z("Só a gestão homologa o mês.")) return;
if (qa.semMeta && !y(!!(document.getElementById("bn-conf-semmeta") || {}).checked, "Marque a confirmação de que o mês fecha sem meta.")) return;
var ra = Store.obter(k(), h, d.idFechamento(na));
var sa = M(na), ta = sa.ap;
if (ta.pessoasPendentes) { UI.fecharModal(); UI.toast("Apareceu pendência enquanto o aviso estava aberto. Confira e tente de novo.", "erro"); App.render(); return; }
var ua = d.homologar(ra, { obraId: m(oa.obras)[0], competencia: na, linhas: d.linhasRelatorio(ta), metas: ga(ta), notaPct: ta.nota.notaPct,
totalCent: ta.totalCent, por: A(), em: Util.agoraISO() });
UI.fecharModal();
if (!ua.ok) { UI.toast(ua.erro, "erro"); App.render(); return; }
if (!Store.salvar(k(), h, ua.f)) { UI.toast("Não consegui gravar o fechamento: nada foi homologado.", "erro"); App.render(); return; }
UI.toast("Mês homologado.", "ok"); App.render();
} }]);
},
"bn-reabrir": function () {
if (!z("Só a gestão reabre o mês.")) return;
var na = b._bnComp, oa = d.idFechamento(na), pa = Store.obter(k(), h, oa);
if (!pa) return;
if (!y(pa.estado === "homologado", "Este mês não está homologado.")) return;
UI.modal("Reabrir " + t(na) + "?",
"<p>O fechamento homologado soma <b>" + l(p(pa.totalCent)) + "</b> (em " + l(Util.fmtData(pa.homologadoEm) || "") + "). Se esse valor já foi pago, reabrir não desfaz o pagamento. Nada é apagado: o fechamento e o histórico ficam guardados.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Reabrir", classe: "primary", onClick: function () {
if (!z("Só a gestão reabre o mês.")) return;
var qa = d.reabrir(Store.obter(k(), h, oa), A(), Util.agoraISO());
UI.fecharModal();
if (!qa.ok) { UI.toast(qa.erro, "erro"); App.render(); return; }
if (!Store.salvar(k(), h, qa.f)) { UI.toast("Não consegui gravar: o mês continua homologado.", "erro"); App.render(); return; }
UI.toast("Mês reaberto.", "ok"); App.render();
} }]);
},
"bn-xlsx": function () {
if (!z("Só a gestão gera o relatório de pagamento.")) return;
var na = fa(b._bnComp);
var oa = a.ExcelOrc || a.Excel;
if (!oa || !oa.ensureExcelJS) { UI.toast("O gerador de Excel não carregou neste aparelho.", "erro"); return; }
oa.ensureExcelJS(function () {
try {
Promise.resolve(ea(a.ExcelJS, na)).then(function (pa) { return pa.xlsx.writeBuffer(); }).then(function (pa) {
var qa = new Blob([pa], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
var ra = URL.createObjectURL(qa), sa = document.createElement("a");
sa.href = ra; sa.download = "bonificacao-" + na.comp + ".xlsx"; sa.click();
setTimeout(function () { URL.revokeObjectURL(ra); }, 4000);
UI.toast("Relatório gerado.", "ok");
}).catch(function (pa) { UI.toast("Não consegui gerar o Excel: " + String((pa && pa.message) || pa), "erro"); });
} catch (pa) { UI.toast("Não consegui gerar o Excel: " + String((pa && pa.message) || pa), "erro"); }
});
},
"bn-imprimir": function () {
if (!z("Só a gestão imprime o fechamento.")) return;
var na = fa(b._bnComp), oa = null;
try { oa = window.open("", "_blank"); } catch (ra) { oa = null; }
if (!oa) { UI.toast("O navegador bloqueou a janela de impressão. Libere pop-ups para este endereço.", "erro"); return; }
var pa = aa(na.linhas, na.totalCent, true);
var qa = '<!DOCTYPE html><html lang="pt-BR" data-tema="light"><head><meta charset="utf-8"><title>Bonificação ' + l(na.comp) + '</title><link rel="stylesheet" href="css/fontes.css"><link rel="stylesheet" href="css/app.css"></head><body><div class="main">' +
"<h1>Bonificação: " + l(t(na.comp)) + "</h1><p>" + (na.homologado ? "Mês homologado." : "Mês ainda não homologado.") + " Nota do mês: " + l(na.notaPct == null ? "sem metas" : q(na.notaPct)) + ".</p>" + pa + "<p>" + l(da) + "</p>" +
'</div><script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body></html>';
oa.document.write(qa); oa.document.close();
}
});
var ja = b._wiresExtras ? b._wiresExtras[j] : null;
b.registrarWire(j, function () {
if (typeof ja === "function") ja.call(b);
var na = document.getElementById("bn-comp");
if (na) na.onchange = function () { if (!this.value) return; b._bnComp = this.value; b._bnDraft = null; App.render(); };
var oa = b._bnDraft;
if (!oa) return;
function pa(sa) {
var ta = Z(oa.pessoas[sa], Y(oa));
var ua = document.getElementById("bn-ff-" + sa), va = document.getElementById("bn-sf-" + sa);
if (ua) { ua.innerHTML = ta.fator; ua.title = ta.pend; }
if (va) { va.innerHTML = ta.salario; va.title = ta.pend; }
}
function qa() { for (var sa = 0; sa < oa.pessoas.length; sa++) pa(sa); }
function ra(sa, ta, ua) {
Array.prototype.forEach.call(document.querySelectorAll(sa), function (va) { va[ua || "oninput"] = function () { ta(va); }; });
}
ra("[data-bnt-nome]", function (sa) {
var ta = oa.tipos[+sa.getAttribute("data-bnt-nome")]; ta.nome = sa.value;
Array.prototype.forEach.call(document.querySelectorAll("#bn-tab-pessoas option"), function (ua) { if (ua.value === ta.id) ua.text = ta.nome || "(sem nome)"; });
Array.prototype.forEach.call(document.querySelectorAll("#bn-tab-pessoas [data-bn-tn]"), function (ua) { if (ua.getAttribute("data-bn-tn") === ta.id) ua.textContent = ta.nome || "(sem nome)"; });
}, "oninput");
ra("[data-bnt-grupo]", function (sa) { oa.tipos[+sa.getAttribute("data-bnt-grupo")].grupo = sa.value; App.render(); }, "onchange");
ra("[data-bnt-fator]", function (sa) { oa.tipos[+sa.getAttribute("data-bnt-fator")].fator = sa.value; qa(); });
ra("[data-bnt-fixo]", function (sa) { oa.tipos[+sa.getAttribute("data-bnt-fixo")].fixo = sa.value; qa(); });
ra("[data-bnp-cart]", function (sa) { var ta = +sa.getAttribute("data-bnp-cart"); oa.pessoas[ta].carteira = sa.value; pa(ta); });
ra("[data-bnp-cheia]", function (sa) { oa.pessoas[+sa.getAttribute("data-bnp-cheia")].metaCheia = sa.value; });
ra("[data-bnp-func]", function (sa) { var ta = +sa.getAttribute("data-bnp-func"); oa.pessoas[ta].funcaoTipoId = sa.value; pa(ta); }, "onchange");
ra("[data-bnp-part]", function (sa) {
oa.pessoas[+sa.getAttribute("data-bnp-part")].participa = !!sa.checked;
var ta = sa.parentNode && sa.parentNode.parentNode; if (ta && ta.style) ta.style.opacity = sa.checked ? "" : ".6";
}, "onchange");
ra("[data-bnp-adic]", function (sa) {
var ta = +sa.getAttribute("data-bnp-adic"), ua = sa.getAttribute("data-tipo"), va = oa.pessoas[ta].adicionais, wa = va.indexOf(ua);
if (sa.checked && wa < 0) va.push(ua);
if (!sa.checked && wa > -1) va.splice(wa, 1);
pa(ta);
}, "onchange");
});
b._bonifAbrirDiario = function () {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("rdo")) { UI.toast("Seu usuário não tem permissão no módulo Diário (RDO).", "erro"); return; }
var na = w(), oa = b._bnObra || (na && m(na.obras)[0]) || "";
if (typeof App !== "undefined" && App.irPara) App.irPara("rdo");
setTimeout(function () { try { b.formRdo(oa ? { obraId: oa } : null); } catch (pa) { UI.toast("Não consegui abrir o diário.", "erro"); } }, 200);
};
function ka(na) { var oa = w(); return !!(oa && na && m(oa.obras).indexOf(na) > -1); }
function la(na) {
return m(na.pessoas).filter(function (oa) {
if (!oa || oa.ativo === false || oa.colaboradorId == null) return false;
var pa = Store.obter(k(), "colaboradores", oa.colaboradorId);
return !pa || !pa.status || pa.status === "ativo";
});
}
b._bonifExigePresenca = function (na) {
if (!na || !ka(na.obraId)) return "";
if (d.presencaPreenchida(na)) return "";
return "Marque quem trabalhou hoje antes de enviar para aprovação. Nesta obra a presença do diário conta para a bonificação da equipe.";
};
b._bonifPosSalvarDiario = function (na) {
if (!na || !na.id || !ka(na.obraId)) return;
var oa = na.estado || "rascunho";
if (oa !== "rascunho" && oa !== "em_revisao") return;
UI.modal("Diário salvo",
"<p>Mandar agora para aprovação? Enquanto for rascunho, ele não conta para o cronograma nem para a bonificação da equipe.</p>",
[{ texto: "Depois", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Enviar para aprovação", classe: "primary", onClick: function () { UI.fecharModal(); b.acao("rdo-enviar", { id: na.id }, typeof App !== "undefined" ? App : null); } }]);
};
b._bonifBlocoRdoHtml = function (na) {
var oa = w();
if (!oa || !m(oa.obras).length) { b._bnRdo = null; return ""; }
var pa = {};
m(na && na.presenca).forEach(function (qa) { if (qa && qa.colaboradorId != null) pa[String(qa.colaboradorId)] = qa.estado; });
b._bnRdo = { est: pa, tocado: false, etapas: m(na && na.etapasDia).map(function (qa) { return { noId: qa.noId, nome: qa.nome || "", pct: qa.pct == null ? "" : qa.pct, concluiu: !!qa.concluiu }; }) };
return '<div id="g-bn-bloco" style="display:none">' +
c.campo('Quem trabalhou hoje<span class="muted" style="font-weight:400;font-size:11px"> (conta para a bonificação da equipe)</span>', '<div id="g-bn-pres"></div>') +
c.campo('Etapas trabalhadas hoje<span class="muted" style="font-weight:400;font-size:11px"> (o diário aprovado atualiza o Cronograma)</span>', '<div id="g-bn-etp"></div>') + "</div>";
};
b._bonifBlocoRdoLigar = function () {
var na = b._bnRdo, oa = document.getElementById("g-bn-bloco");
if (!na || !oa) return;
var pa = {};
function qa() { var ya = document.getElementById("g-obra"); return ya ? ya.value : ""; }
function ra(ya) {
var za = w(); if (!za) return [];
var Aa = [], Ba = {};
m(za.metas).filter(function (Ca) { return Ca && Ca.obraId === ya && !Ca.fora; }).sort(function (Ca, Da) { return Ca.limite < Da.limite ? -1 : 1; }).forEach(function (Ca) {
Aa.push({ noId: Ca.noId, nome: Ca.nome, grupo: "Metas da obra" }); Ba[Ca.noId] = 1;
});
if (!pa[ya]) pa[ya] = K(ya);
m(pa[ya].itens).forEach(function (Ca) { if (!Ba[Ca.noId]) Aa.push({ noId: Ca.noId, nome: J(Ca), grupo: "Etapas e tarefas do plano" }); });
return Aa;
}
function sa() {
na.tocado = true;
var ya = w(); if (!ya) return;
la(ya).forEach(function (za) { if (!na.est[String(za.colaboradorId)]) na.est[String(za.colaboradorId)] = "falta"; });
}
function ta(ya) { return ya.nome || (Store.obter(k(), "colaboradores", ya.colaboradorId) || {}).nome || String(ya.colaboradorId); }
function ua() {
var ya = document.getElementById("g-bn-pres"), za = w(); if (!ya || !za) return;
var Aa = la(za);
if (!Aa.length) { ya.innerHTML = '<span class="muted" style="font-size:12px">Nenhuma pessoa participa da bonificação. A gestão escolhe em Produtividade e bonificação, Salário e fatores.</span>'; return; }
ya.innerHTML = '<button type="button" class="btn sm" id="g-bn-todos" style="margin-bottom:8px">Todos presentes</button>' +
'<table style="width:100%;font-size:13px;border-collapse:collapse">' + Aa.map(function (Ca) {
var Da = String(Ca.colaboradorId), Ea = na.est[Da], Fa = Ea === "presente";
return '<tr style="border-top:1px solid var(--linha,#e2e8f0)"><td style="padding:4px 2px"><label><input type="checkbox" data-bnp="' + l(Da) + '"' + (Fa ? " checked" : "") + "> " + l(ta(Ca)) + "</label></td>" +
'<td style="text-align:right">' + (Fa ? "" : '<select data-bna="' + l(Da) + '"><option value="falta"' + (Ea !== "justificada" ? " selected" : "") + '>Falta</option><option value="justificada"' + (Ea === "justificada" ? " selected" : "") + ">Falta justificada</option></select>") + "</td></tr>";
}).join("") + "</table>";
var Ba = document.getElementById("g-bn-todos");
if (Ba) Ba.onclick = function () { sa(); la(za).forEach(function (Ca) { na.est[String(Ca.colaboradorId)] = "presente"; }); ua(); };
Array.prototype.forEach.call(ya.querySelectorAll("[data-bnp]"), function (Ca) {
Ca.onchange = function () { sa(); na.est[Ca.getAttribute("data-bnp")] = Ca.checked ? "presente" : "falta"; ua(); };
});
Array.prototype.forEach.call(ya.querySelectorAll("[data-bna]"), function (Ca) {
Ca.onchange = function () { sa(); na.est[Ca.getAttribute("data-bna")] = Ca.value === "justificada" ? "justificada" : "falta"; };
});
}
function va() {
var ya = document.getElementById("g-bn-etp"); if (!ya) return;
var za = ra(qa());
var Aa = {};
za.forEach(function (Da) { (Aa[Da.grupo] = Aa[Da.grupo] || []).push(Da); });
var Ba = function (Da) {
var Ea = '<option value="">Escolher a etapa</option>';
Object.keys(Aa).forEach(function (Fa) {
Ea += '<optgroup label="' + l(Fa) + '">' + Aa[Fa].map(function (Ga) { return '<option value="' + l(Ga.noId) + '"' + (Ga.noId === Da ? " selected" : "") + ">" + l(Ga.nome) + "</option>"; }).join("") + "</optgroup>";
});
if (Da && !za.some(function (Fa) { return Fa.noId === Da; })) Ea += '<option value="' + l(Da) + '" selected>' + l(Da) + "</option>";
return Ea;
};
ya.innerHTML = '<button type="button" class="btn sm" id="g-bn-et-add" style="margin-bottom:8px">+ Etapa</button>' + (na.etapas.length ? '<table style="width:100%;font-size:12px;border-collapse:collapse"><tr style="color:var(--texto-fraco);font-size:var(--t-micro)"><th style="text-align:left">Etapa</th><th>% acumulado</th><th>Concluiu hoje</th><th></th></tr>' +
na.etapas.map(function (Da, Ea) {
return '<tr style="border-top:1px solid var(--linha,#e2e8f0)"><td style="padding:3px 2px"><select data-bne-no="' + Ea + '" style="width:100%">' + Ba(Da.noId) + "</select></td>" +
'<td style="text-align:center"><input inputmode="decimal" data-bne-pct="' + Ea + '" value="' + l(Da.concluiu ? 100 : Da.pct) + '"' + (Da.concluiu ? " disabled" : "") + ' style="width:60px;text-align:center"></td>' +
'<td style="text-align:center"><input type="checkbox" data-bne-c="' + Ea + '"' + (Da.concluiu ? " checked" : "") + "></td>" +
'<td><button type="button" data-bne-r="' + Ea + '" class="btn sm ghost" style="padding:1px 6px">x</button></td></tr>';
}).join("") + "</table>" : '<span class="muted" style="font-size:12px">Nenhuma etapa lançada. Lance as etapas em que a equipe trabalhou hoje.</span>');
var Ca = document.getElementById("g-bn-et-add");
if (Ca) Ca.onclick = function () { na.etapas.push({ noId: "", nome: "", pct: "", concluiu: false }); va(); };
Array.prototype.forEach.call(ya.querySelectorAll("[data-bne-no]"), function (Da) {
Da.onchange = function () {
var Ea = na.etapas[+Da.getAttribute("data-bne-no")]; Ea.noId = Da.value;
Ea.nome = Da.value ? (Da.options[Da.selectedIndex].text || "") : "";
};
});
Array.prototype.forEach.call(ya.querySelectorAll("[data-bne-pct]"), function (Da) { Da.oninput = function () { na.etapas[+Da.getAttribute("data-bne-pct")].pct = Da.value; }; });
Array.prototype.forEach.call(ya.querySelectorAll("[data-bne-c]"), function (Da) {
Da.onchange = function () { var Ea = na.etapas[+Da.getAttribute("data-bne-c")]; Ea.concluiu = !!Da.checked; if (Ea.concluiu) Ea.pct = 100; va(); };
});
Array.prototype.forEach.call(ya.querySelectorAll("[data-bne-r]"), function (Da) { Da.onclick = function () { na.etapas.splice(+Da.getAttribute("data-bne-r"), 1); va(); }; });
}
function wa() {
var ya = ka(qa());
oa.style.display = ya ? "" : "none";
if (ya) { ua(); va(); }
}
var xa = document.getElementById("g-obra");
if (xa) xa.addEventListener("change", wa);
wa();
};
b._bonifBlocoRdoColetar = function (na, oa) {
var pa = b._bnRdo, qa = w();
if (!pa || !qa || !ka(na.obraId)) return "";
if (!na.estado && !na.id) na.estado = "rascunho";
var ra = la(qa);
if (pa.tocado) {
na.presenca = ra.map(function (xa) {
var ya = String(xa.colaboradorId), za = pa.est[ya];
return { colaboradorId: ya, nome: xa.nome || (Store.obter(k(), "colaboradores", ya) || {}).nome || ya, estado: d.ESTADOS_PRESENCA[za] ? za : "falta" };
});
}
var sa = {}, ta = [], ua = "";
pa.etapas.forEach(function (xa) {
if (ua || !xa.noId) return;
if (sa[xa.noId]) { ua = "A etapa \"" + (xa.nome || xa.noId) + "\" está duas vezes no diário. Junte numa linha só."; return; }
sa[xa.noId] = 1;
var ya = xa.concluiu ? 100 : (xa.pct === "" || xa.pct == null ? null : d.num(xa.pct));
if (ya == null || ya < 0 || ya > 100) { ua = "Informe o percentual acumulado (de 0 a 100) da etapa \"" + (xa.nome || xa.noId) + "\"."; return; }
ta.push({ noId: String(xa.noId), nome: xa.nome || "", pct: ya, concluiu: !!xa.concluiu });
});
if (ua) return ua;
na.etapasDia = ta;
if (oa && Array.isArray(oa.efe) && !oa.efe.length) {
var va = {}, wa = [];
m(na.presenca).forEach(function (xa) {
if (xa.estado !== "presente") return;
var ya = Store.obter(k(), "colaboradores", xa.colaboradorId) || {}, za = String(ya.funcao || "").trim();
if (!(za in va)) { va[za] = 0; wa.push(za); }
va[za]++;
});
wa.forEach(function (xa) { oa.efe.push({ funcao: xa, qtd: va[xa], horas: 8, horasExtras: 0, terceiro: false }); });
}
return "";
};
function ma(na, oa, pa, qa) {
return App._cronoGravarAvanco(na, oa, { baseEm: pa, origem: "diario", carimboFraco: true, agora: qa, por: App._cronoPor ? App._cronoPor() : A(), semToast: true });
}
b._bonifDiarioRevisado = function (na) {
var oa = w();
if (!oa || !na || !ka(na.obraId)) return { feito: false, motivo: "obra fora da bonificação" };
if (!m(na.etapasDia).some(function (Ca) { return Ca && Ca.concluiu; })) return { feito: false, motivo: "o diário não concluía etapa" };
var pa = "A revisão foi pedida, mas o fim que este diário lançou no Cronograma continua lá e precisa ser corrigido no Cronograma";
function qa(Ca) { UI.toast(pa + ". " + Ca, "aviso", 9000); return { feito: false, motivo: Ca }; }
try {
if (typeof App === "undefined" || !App._cronoAlvoSemTela || !App._cronoGravarAvanco || typeof GanttUI === "undefined" || !GanttUI.aplicarAvanco)
return qa("O módulo do Cronograma não carregou neste aparelho.");
var ra = String(na.obraId), sa = App._cronoSemPermissao ? App._cronoSemPermissao(ra) : null;
if (sa) return qa(sa);
var ta = App._cronoAlvoSemTela(ra);
if (!ta || !ta.avancoRec) return { feito: true, mudou: false, motivo: "a obra não tem avanço lançado" };
var ua = ta.avancoRec, va = String(ua.corte || n()).slice(0, 10);
var wa = c.lista("rdo").filter(function (Ca) { return Ca && Ca.obraId === na.obraId && Ca.id !== na.id; });
var xa = d.opsRevisaoDiario(ua.nos, na, wa);
if (!xa.ops.length) return { feito: true, mudou: false, motivo: "nada a limpar" };
xa.ops.forEach(function (Ca) { Ca.em = va; });
var ya = GanttUI.aplicarAvanco(ua, xa.ops);
if (ya.erros.length) return qa(ya.erros[0] + ".");
if (!ya.mudou) return { feito: true, mudou: false };
var za = new Date().toISOString();
var Aa = ma(ta, ya.rec, ua.atualizadoEm, za);
if (!Aa || !Aa.ok) return qa(String((Aa && Aa.erro) || "o Cronograma recusou a gravação") + (/nada foi gravado/i.test(String((Aa && Aa.erro) || "")) ? "" : " Nada foi gravado."));
var Ba = {}; xa.ops.forEach(function (Ca) { Ba[Ca.id] = 1; });
UI.toast("Revisão pedida. O fim lançado por este diário saiu do Cronograma (" + Object.keys(Ba).length + " etapa(s)).", "ok", 7000);
return { feito: true, mudou: true, etapas: Object.keys(Ba) };
} catch (Ca) { return qa("Erro inesperado: " + String((Ca && Ca.message) || Ca) + "."); }
};
b._bonifDiarioAprovado = function (na) {
var oa = w();
if (!oa || !na || !ka(na.obraId)) return { feito: false, motivo: "obra fora da bonificação" };
var pa = m(na.etapasDia).filter(function (La) { return La && La.noId != null; });
if (!pa.length) return { feito: false, motivo: "sem etapas no diário" };
var qa = "O diário foi aprovado, mas o avanço precisa ser lançado no Cronograma";
function ra(La) { UI.toast(qa + ". " + La, "aviso", 9000); return { feito: false, motivo: La }; }
try {
if (typeof App === "undefined" || !App._cronoAlvoSemTela || !App._cronoGravarAvanco || typeof GanttUI === "undefined" || !GanttUI.aplicarAvanco || typeof CronoBase === "undefined")
return ra("O módulo do Cronograma não carregou neste aparelho.");
var sa = String(na.obraId);
var ta = App._cronoSemPermissao ? App._cronoSemPermissao(sa) : null;
if (ta) return ra(ta);
var ua = App._cronoAlvoSemTela(sa);
if (!ua) return ra("Esta obra ainda não tem plano de execução no Cronograma.");
var va = ua.avancoRec, wa = va ? va.atualizadoEm : null;
var xa = new Date().toISOString();
if (!va) {
va = { id: "avanco_" + sa, tipo: "avanco", fmt: 1, obraId: sa, orcamentoId: String((ua.plano && ua.plano.orcamentoId) || (ua.orc && ua.orc.id) || ""),
corte: App._cronoCorteDaTela ? App._cronoCorteDaTela(sa) : n(), nos: [], por: App._cronoQuem ? App._cronoQuem() : A(), criadoEm: xa, atualizadoEm: xa };
}
var ya = String(va.corte || n()).slice(0, 10);
var za = String(na.data).slice(0, 10);
if (za > n()) za = n();
if (za > ya) { var Aa = {}; for (var Ba in va) if (Object.prototype.hasOwnProperty.call(va, Ba)) Aa[Ba] = va[Ba]; Aa.corte = za; va = Aa; ya = za; }
var Ca = {}, Da = c.lista("rdo");
Da.forEach(function (La) {
if (!La || La.obraId !== na.obraId || !d.aprovado(La) || !d.dataOk(La.data)) return;
m(La.etapasDia).forEach(function (Ma) { if (Ma && Ma.noId != null) { var Na = String(Ma.noId), Oa = String(La.data).slice(0, 10); if (!Ca[Na] || Oa < Ca[Na]) Ca[Na] = Oa; } });
});
m(na.etapasDia).forEach(function (La) { if (La && La.noId != null && d.dataOk(na.data)) { var Ma = String(La.noId), Na = String(na.data).slice(0, 10); if (!Ca[Ma] || Na < Ca[Ma]) Ca[Ma] = Na; } });
var Ea = String(na.data).slice(0, 10), Fa = [], Ga = [];
pa.forEach(function (La) {
var Ma = String(La.noId), Na = Ca[Ma] || Ea;
if (Na > ya || (La.concluiu && Ea > ya)) { Ga.push(La.nome || Ma); return; }
Fa.push({ noId: Ma, pct: La.pct, concluiu: !!La.concluiu, data: Ea, menorData: Na });
});
if (!Fa.length) return ra("As datas do diário passam do corte do avanço (" + r(ya) + "). Lance o avanço no Cronograma.");
var Ha = d.opsDoDiario(va.nos, Fa);
if (!Ha.ops.length) return { feito: true, mudou: false, motivo: "o avanço já estava igual ou maior" };
Ha.ops.forEach(function (La) { La.em = ya; });
var Ia = GanttUI.aplicarAvanco(va, Ha.ops);
if (Ia.erros.length) return ra(Ia.erros[0] + ".");
if (!Ia.mudou) return { feito: true, mudou: false };
var Ja = {}; Ha.ops.forEach(function (La) { Ja[La.id] = 1; });
Ia.rec.nos.forEach(function (La) { if (La && Ja[La.id]) La.o = "diario"; });
var Ka = ma(ua, Ia.rec, wa, xa);
if (!Ka || !Ka.ok) return ra(String((Ka && Ka.erro) || "o Cronograma recusou a gravação") + (/nada foi gravado/i.test(String((Ka && Ka.erro) || "")) ? "" : " Nada foi gravado."));
UI.toast("Diário aprovado e avanço lançado no Cronograma (" + Object.keys(Ja).length + " etapa(s))." + (Ga.length ? " " + Ga.length + " ficou(aram) de fora por passar do corte." : ""), Ga.length ? "aviso" : "ok", 7000);
return { feito: true, mudou: true, etapas: Object.keys(Ja), depoisDoCorte: Ga };
} catch (La) {
return ra("Erro inesperado: " + String((La && La.message) || La) + ".");
}
};
})(typeof window !== "undefined" ? window : this);
