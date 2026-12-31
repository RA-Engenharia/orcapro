/*RA:cd3bd8132287d604877dedade1de9637:46d96db79cee394900acfa5c2f234ad9*/
(function (a) {
"use strict";
var b = a.Cplpro, c = a.CplproRegras;
if (typeof require === "function" && typeof module !== "undefined") {
if (!c) c = require("./cplproregras.js");
if (!b) b = require("./cplpro.js");
}
function d(na) { return Object.prototype.toString.call(na) === "[object Array]" ? na : []; }
function e(na) { return na === null || na === undefined || (typeof na === "string" && na.replace(/\s/g, "") === ""); }
function f(na) { return String(na === null || na === undefined ? "" : na).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(na) { return f(na).replace(/\r?\n/g, "<br>"); }
function h(na) { return '<span class="cpl-pre" style="color:#b91c1c;font-weight:bold">[PREENCHER: ' + f(na) + "]</span>"; }
function i(na, oa) { return e(na) ? h(oa) : g(na); }
function j(na, oa) { return e(na) ? h(oa) : f(na); }
function k(na) {
var oa = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(na === null || na === undefined ? "" : na));
return oa ? oa[3] + "/" + oa[2] + "/" + oa[1] : "";
}
function l(na, oa) {
if (typeof na !== "number" || !isFinite(na)) return "";
var pa = na < 0, qa = Math.abs(na).toFixed(oa === undefined ? 2 : oa), ra = qa.split("."), sa = ra[0], ta = "";
while (sa.length > 3) { ta = "." + sa.slice(-3) + ta; sa = sa.slice(0, -3); }
return (pa ? "-" : "") + sa + ta + (ra[1] ? "," + ra[1] : "");
}
function m(na) { return typeof na === "number" && isFinite(na) ? "R$ " + l(na, 2) : ""; }
function n(na) { return na === true ? "Sim" : (na === false ? "Não" : null); }
var o = { baixo: "Baixo", medio: "Médio", alto: "Alto", critico: "Crítico" };
var p = { contratante: "Contratante (órgão)", contratada: "Contratada", compartilhado: "Compartilhado" };
function q(na, oa, pa, qa) {
var ra = (oa && oa.orgao) || {}, sa = "";
sa += (ra.logoHtml ? "<p>" + ra.logoHtml + "</p>" : "");
sa += "<p><b>" + j(ra.nome, "nome do órgão") + "</b></p>";
if (na && na.secretaria) sa += "<p>" + f(na.secretaria) + "</p>";
sa += "<h1>" + f(pa) + "</h1>";
sa += "<p>Processo " + f(r(na)) + (oa && oa.hoje ? " — " + k(oa.hoje) : "") + "</p>";
if (!s(na)) sa += "<p><b>Minuta — sujeita a parecer jurídico (art. 53 da Lei 14.133/2021).</b></p>";
if (qa) sa += "<p><b>" + f(qa) + "</b></p>";
return sa;
}
function r(na) { return String((na && na.id) || "").replace(/^prc-/, "").substring(0, 6).toUpperCase(); }
function s(na) { return !!(na && na.parecer && b.fluxoJuridico.podePublicar(na)); }
function t(na, oa, pa) { return "<h2>" + (na ? na + ". " : "") + f(oa) + "</h2>" + pa; }
function u(na) { return "<p>" + na + "</p>"; }
function v(na) { return "<ul>" + na.map(function (oa) { return "<li>" + oa + "</li>"; }).join("") + "</ul>"; }
function w(na, oa) {
return "<table><thead><tr>" + na.map(function (pa) { return "<th>" + f(pa) + "</th>"; }).join("") + "</tr></thead><tbody>" +
oa.map(function (pa) { return "<tr>" + pa.map(function (qa) { return "<td>" + qa + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function x(na) { return '<p> </p><p class="linha-assin">' + f(na) + "</p>"; }
function y(na, oa) {
var pa = na && na.parametros ? na.parametros[oa] : null, qa = pa ? pa.valor : null;
if (oa === "sigiloso" && e(qa)) qa = na ? na.sigiloso : null;
return e(qa) ? null : qa;
}
function z(na, oa) {
var pa = y(na, oa);
if (pa === null) return null;
if (typeof pa === "boolean") return n(pa);
if (typeof pa === "string") return pa;
if (oa === "garantia_contrato") {
var qa = pa.pct === undefined || pa.pct === null ? "Sem garantia exigida" : "Garantia de " + l(Number(pa.pct), 2) + "% do valor do contrato";
return qa + (pa.seguroRetomada ? "; seguro-garantia com cláusula de retomada" : "") + (pa.justificativa ? ". Justificativa: " + pa.justificativa : "");
}
if (oa === "reajuste") {
var ra = e(pa.indice) ? b.indiceReajusteSugerido(na && na.tipoObjeto) : null;
return "Índice: " + (ra ? ra.indice + " (sugerido — confira)" : (pa.indice || "—")) + "; data-base: " + (k(pa.dataBase) || "—");
}
if (oa === "aditivo_teto") return "Acréscimos até " + l(pa.acrescimoPct, 0) + "% e supressões até " + l(pa.supressaoPct, 0) + "% do valor inicial";
if (oa === "recurso_prazo") return l(pa.diasUteis, 0) + " dias úteis";
if (oa === "exequibilidade") return "Inexequível abaixo de " + l(pa.inexequivelAbaixoPct, 0) + "% do valor orçado; garantia adicional abaixo de " + l(pa.garantiaAdicionalAbaixoPct, 0) + "%";
if (oa === "parcelas_relevancia") return d(pa).length ? d(pa).length + " parcela(s) de maior relevância" : "Nenhuma parcela atinge 4% do valor estimado";
return JSON.stringify(pa);
}
function A(na, oa, pa) { var qa = z(na, oa); return qa === null ? h(pa) : f(qa); }
function B(na, oa) { return b.sigilo.campoPublico(na, oa); }
var C = "O orçamento estimado desta contratação é sigiloso, nos termos do art. 24 da Lei 14.133/2021, e só será tornado público após o julgamento das propostas.";
function D(na) {
var oa = d(na.quantitativos);
if (!oa.length) return u(h("quantitativos do objeto"));
return w(["Item", "Descrição", "Un.", "Quantidade", "Origem (arquivo, página ou linha)"], oa.map(function (pa) {
var qa = pa.origem || {};
var ra = !e(pa.item) ? pa.item : (!e(pa.itemRef) ? pa.itemRef : "s/n");
return [f(ra), f(pa.descricao), f(pa.un), f(l(Number(pa.qtd), 2)),
(e(qa.arquivo) || (e(qa.pagina) && e(qa.linha))) ? h("origem do item " + ra) : f(qa.arquivo + (e(qa.pagina) ? ", linha " + qa.linha : ", p. " + qa.pagina))];
}));
}
function E(na, oa) {
var pa = q(na, oa, "Documento de formalização da demanda (DFD)", "Documento INTERNO do processo.");
var qa = c.TIPOS_OBJETO[na.tipoObjeto];
pa += t(1, "Unidade requisitante", u("Secretaria: " + j(na.secretaria, "secretaria requisitante") + ". Responsável pela demanda: " + j(na.requisitante, "nome do responsável pela demanda") + "."));
pa += t(2, "Objeto", u(i(na.objeto, "descrição completa do objeto")) + u("Tipo de objeto: " + (qa ? f(qa.nome) : h("tipo de objeto")) + "."));
pa += t(3, "Justificativa da necessidade", u(i(na.justificativa, "justificativa da necessidade (interesse público)")));
pa += t(4, "Previsão no plano de contratações anual", u(i(na.pca, "referência no plano de contratações anual, ou a justificativa da ausência") + " (Lei 14.133/2021, art. 18, caput)."));
pa += t(5, "Prazo desejado", u(j(na.prazoDesejado, "data ou prazo desejado para a contratação")));
pa += t(6, "Fonte dos recursos", u("Recurso federal: " + (n(na.recursoFederal) || h("informar se há recurso federal (muda o regulamento da pesquisa de preços)")) + "."));
return pa + x("Responsável pela demanda") + x("Autoridade competente");
}
function F(na, oa) {
var pa = q(na, oa, "Estudo técnico preliminar (ETP)", "Documento INTERNO do processo — contém o valor estimado.");
var qa = (na.etp && na.etp.campos) || {}, ra = (na.etp && na.etp.justificativas) || {};
pa += u("Elementos do art. 18, §1º, da Lei 14.133/2021. Obrigatórios (art. 18, §2º): I, IV, VI, VIII e XIII; os demais, se não contemplados, exigem justificativa.");
c.ETP_ELEMENTOS.forEach(function (sa) {
var ta = qa[sa.id], ua;
if (e(ta)) {
if (!sa.obrigatorio && !e(ra[sa.id])) ua = u("Não se aplica. Justificativa: " + g(ra[sa.id]));
else ua = u(h(sa.nome + (sa.obrigatorio ? " (obrigatório)" : "")));
} else ua = u(g(ta));
pa += "<h2>" + f(sa.id) + " — " + f(sa.nome) + "</h2>" + ua;
if (sa.id === "IV") pa += D(na);
});
return pa + x("Responsável pelo estudo");
}
function G(na, oa) {
var pa = q(na, oa, "Mapa e matriz de riscos", null);
var qa = d(na.riscos);
pa += u("Matriz de alocação de riscos — Lei 14.133/2021, art. 22. Escala 5×5 da casa: probabilidade × impacto (1–4 baixo, 5–9 médio, 10–14 alto, 15–25 crítico).");
if (!qa.length) return pa + u(h("riscos da contratação (use a biblioteca do tipo de objeto)"));
pa += t(1, "Mapa de riscos", w(["Risco", "Categoria", "Prob.", "Impacto", "Nível", "Mitigação"], qa.map(function (ta) {
var ua = b.nivelRisco(ta.prob, ta.impacto);
return [f(ta.descricao), f(ta.categoria || ""), f(ta.prob), f(ta.impacto), ua ? f(o[ua.nivel] + " (" + ua.valor + ")") : h("probabilidade e impacto"), i(ta.mitigacao, "mitigação do risco")];
})));
var ra = {};
qa.forEach(function (ta) { var ua = ta.alocacao || "sem"; (ra[ua] = ra[ua] || []).push(ta); });
var sa = "";
["contratante", "contratada", "compartilhado", "sem"].forEach(function (ta) {
if (!ra[ta]) return;
sa += "<h3>" + (ta === "sem" ? "Sem alocação definida" : f(p[ta] || ta)) + "</h3>" +
(ta === "sem" ? u(h("alocação de cada risco abaixo")) : "") + v(ra[ta].map(function (ua) { return f(ua.descricao); }));
});
pa += t(2, "Matriz de alocação", sa);
return pa + u("Sugestões da biblioteca da casa: texto a conferir pelo órgão antes da adoção.");
}
function H(na, oa) {
var pa = (na.pesquisa || {}).itens || {}, qa = "", ra = 0;
d(oa).forEach(function (sa) {
var ta = pa[sa.item] || {}, ua = ta.pesquisaPublica; if (!ua) return;
var va = {}; d(ua.fontesChaves).forEach(function (xa) { va[xa] = 1; });
var wa = d(ta.fontes).filter(function (xa) { return xa && xa.origem && va[xa.origem.chave]; });
ra++;
qa += "<h3>Item " + f(sa.item) + " — " + f(sa.descricao) + "</h3>";
qa += u("Fonte: banco de preços públicos do CertamePRO (atas de registro de preços e contratos publicados no PNCP). Consulta feita em <b>" + f(k(String(ua.consultadoEm || "").slice(0, 10))) + "</b>. Termo pesquisado: «" + f(ua.termo) + "»" +
(ua.uf ? "; UF " + f(ua.uf) : "; todas as UFs") + (ua.desde || ua.ate ? "; período " + f(k(ua.desde)) + " a " + f(k(ua.ate)) : "") + ".");
qa += u("Critério: preço de referência pela <b>" + f(ua.metodo) + "</b> das amostras escolhidas" + (ua.unidade ? " (somente na unidade " + f(ua.unidade) + ")" : "") + ". " + f(ua.regraDescarte) + " " +
(ua.desmarcadasManual ? ua.desmarcadasManual + " amostra(s) foram retiradas pelo responsável da pesquisa. " : "") + "Foram coletadas " + f(ua.coletadas) + ", utilizadas " + f(ua.usadas) + " e descartadas " + f(ua.descartadas) + ".");
qa += wa.length ? w(["Órgão / local / fornecedor", "Registro", "Valor unitário", "Fonte (link)"], wa.map(function (xa) {
var ya = xa.origem || {};
return [f(xa.fornecedor), f((ya.tipoRegistro || "") + (ya.dataRegistro ? " de " + k(ya.dataRegistro) : "")), f(l(xa.valor, 2)), xa.link ? f(xa.link) : "—"];
})) : u("As amostras escolhidas não estão mais entre as fontes do item (foram removidas depois da pesquisa).");
qa += u("<b>Preço de referência: " + (typeof ua.valorReferencia === "number" ? f(m(ua.valorReferencia)) : "—") + "</b>" + (typeof ua.minimo === "number" ? " (mínimo " + f(m(ua.minimo)) + "; mediana " + f(m(ua.mediana)) + "; média " + f(m(ua.media)) + "; máximo " + f(m(ua.maximo)) + ")" : "") + ".");
});
return ra ? qa : "";
}
function I(na, oa) {
var pa = q(na, oa, "Mapa da pesquisa de preços", "Documento INTERNO — preços e fontes; sigiloso até o julgamento quando o orçamento é sigiloso (art. 24).");
var qa = oa && oa.pesquisa;
if (!qa) return pa + u(h("orçamento de referência e pesquisa de preços (passo 6)"));
var ra = qa.regulamento;
pa += u("Regulamento aplicado: " + (ra ? f(ra.nome) + " — " + f(ra.fonte) : h("regulamento de pesquisa de preços")) + ".");
pa += u("Data da pesquisa: " + j(k((na.pesquisa || {}).dataPesquisa), "data da pesquisa de preços") + ". Método de cálculo: " + j(((na.pesquisa || {}).metodo || "") && ({ media: "média", mediana: "mediana", menor: "menor valor" }[(na.pesquisa || {}).metodo]), "método de cálculo (média, mediana ou menor valor)") + ".");
var sa = (na.pesquisa || {}).regraDescarte;
pa += u("Regra de descarte por discrepância: " + (sa && (typeof sa.abaixoPct === "number" || typeof sa.acimaPct === "number") ? "preços abaixo de " + l(sa.abaixoPct || 0, 0) + "% ou acima de " + l(sa.acimaPct || 0, 0) + "% da mediana são descartados" : "nenhuma configurada — nenhum preço foi descartado por discrepância") + ".");
var ta = qa.mapa.linhas;
pa += t(1, "Preço de referência por item", w(["Item", "Descrição", "Un.", "Qtd.", "Preço unitário", "Total", "Situação"], ta.map(function (wa, xa) {
var ya = qa.avaliacoes[xa] || {};
return [f(wa.item), f(wa.descricao), f(wa.un), f(l(wa.qtd, 2)), wa.unitario === null ? h("preço do item " + wa.item) : f(l(wa.unitario, 2)), wa.total === null ? "—" : f(l(wa.total, 2)),
f(ya.comBase ? "base oficial" : ({ ok: "ok", ok_justificado: "ok com justificativa", justificativa: "justificativa pendente", sem_fonte: "sem fonte", pendente: "pendente" }[ya.situacao] || ya.situacao || ""))];
})) + u("<b>Total do mapa (sem BDI): " + f(m(qa.mapa.total)) + "</b>" + (qa.mapa.semPreco ? " — " + qa.mapa.semPreco + " item(ns) sem preço fechado" : "") + "."));
var ua = "";
qa.avaliacoes.forEach(function (wa, xa) {
if (wa.comBase) return;
var ya = ta[xa];
ua += "<h3>Item " + f(ya.item) + " — " + f(ya.descricao) + "</h3>";
var za = ((na.pesquisa || {}).itens || {})[ya.item] || {};
var Aa = d(wa.fontesUsadas);
ua += Aa.length ? w(["Fonte", "Detalhe", "Valor", "Regra"], Aa.map(function (Ba) {
var Ca = d(za.fontes)[Ba.indice] || {};
return [f(Ba.tipo), f([Ca.base, Ca.fornecedor, Ca.link, Ca.dataAcesso ? "acesso " + k(Ca.dataAcesso) + " " + (Ca.horaAcesso || "") : "", Ca.dataColeta ? "coleta " + k(Ca.dataColeta) : ""].filter(Boolean).join(" · ")), f(l(Ba.valor, 2)), f(Ba.regra)];
})) : u("Nenhuma fonte válida.");
if (d(wa.descartadas).length) ua += u("<b>Descartadas:</b>") + v(wa.descartadas.map(function (Ba) { return f("Fonte " + (Ba.indice + 1) + " (" + Ba.tipo + "): " + Ba.motivo + " — " + Ba.regra); }));
if (wa.avisoDescarte) ua += u(f(wa.avisoDescarte));
if (wa.justificativaObrigatoria) ua += u("Menos preços do que o mínimo. Justificativa: " + (wa.justificativa ? g(wa.justificativa) : h("justificativa aprovada pela autoridade (item " + ya.item + ")")));
d(wa.pendencias).forEach(function (Ba) { ua += u(f(Ba)); });
});
if (ua) pa += t(2, "Fontes por item sem base oficial", ua);
var va = H(na, ta);
if (va) pa += t(3, "Pesquisa de preços (art. 23, Lei 14.133/2021)", va);
return pa + x("Responsável pela pesquisa");
}
function J(na) { var oa = y(na, "criterio_julgamento"); return oa === "menor preço" || oa === "maior desconto"; }
var K = [
{ id: "portal", onde: "edital", grupo: "Sessão pública e portal", rotulo: "portal ou plataforma eletrônica da licitação", dica: "Ex.: o portal que o órgão adota (Compras.gov.br ou outro)." },
{ id: "sessaoHora", onde: "edital", grupo: "Sessão pública e portal", rotulo: "hora da sessão pública (horário de Brasília)", dica: "Ex.: 09:00" },
{ id: "modoDisputa", onde: "edital", grupo: "Sessão pública e portal", rotulo: "modo de disputa", tipo: "select", opcoes: ["aberto", "aberto e fechado", "fechado e aberto"], quando: J },
{ id: "intervaloLances", onde: "edital", grupo: "Sessão pública e portal", rotulo: "intervalo mínimo de diferença entre lances (valor ou percentual)", dica: "Discricionário do órgão. Ex.: 0,15%", quando: J },
{ id: "cadastro", onde: "edital", grupo: "Sessão pública e portal", rotulo: "cadastro de fornecedores usado pelo órgão", tipo: "select", opcoes: [["sicaf", "SICAF (Compras.gov.br)"], ["proprio", "Cadastro próprio do órgão"]] },
{ id: "cadastroProprio", onde: "edital", grupo: "Sessão pública e portal", rotulo: "nome do cadastro próprio de fornecedores", quando: function (na) { return (na.edital || {}).cadastro === "proprio"; } },
{ id: "setorLicitacoes", onde: "edital", grupo: "Órgão", rotulo: "setor responsável pelas licitações", dica: "Ex.: Comissão Permanente de Licitação" },
{ id: "enderecoOrgao", onde: "edital", grupo: "Órgão", rotulo: "endereço do órgão (sede)" },
{ id: "emailImpugnacao", onde: "edital", grupo: "Órgão", rotulo: "e-mail institucional para impugnações e pedidos de esclarecimento" },
{ id: "representante", onde: "edital", grupo: "Órgão", rotulo: "nome, cargo e ato de nomeação do representante do contratante", dica: "Vai na qualificação das partes do contrato." },
{ id: "foro", onde: "edital", grupo: "Contrato", rotulo: "foro da sede da Administração (art. 92, §1º)", dica: "Ex.: Foro da Comarca de ..." },
{ id: "multaContrato", onde: "edital", grupo: "Contrato", rotulo: "percentuais da multa moratória e da multa compensatória do contrato" },
{ id: "prazoRepactuacao", onde: "edital", grupo: "Contrato", rotulo: "prazo de resposta ao pedido de repactuação (art. 92, X)", dica: "Ex.: 30 dias" },
{ id: "prazoReequilibrio", onde: "edital", grupo: "Contrato", rotulo: "prazo de resposta ao pedido de reequilíbrio econômico-financeiro (art. 92, XI)", dica: "Ex.: 30 dias" },
{ id: "visitaAgendamento", onde: "edital", grupo: "Condições do certame", rotulo: "forma de agendamento da vistoria", quando: function (na) { return y(na, "visita_tecnica") === true; } },
{ id: "consorcioAcrescimo", onde: "edital", grupo: "Condições do certame", rotulo: "acréscimo de habilitação econômico-financeira ao consórcio (10% a 30%) ou a justificativa para suprimi-lo", quando: function (na) { return y(na, "consorcio") === true; } },
{ id: "instrumentoRepasse", onde: "edital", grupo: "Condições do certame", rotulo: "instrumento da transferência de recursos federais (convênio, contrato de repasse...)", quando: function (na) { return na.recursoFederal === true; } },
{ id: "local", onde: "tr", grupo: "Execução", rotulo: "endereço do local da obra" },
{ id: "inicioExecucao", onde: "tr", grupo: "Execução", rotulo: "início da execução (em dias da assinatura do contrato ou da ordem de serviço)", dica: "Ex.: 10 dias da emissão da ordem de serviço" },
{ id: "garantiaServicoMeses", onde: "tr", grupo: "Execução", rotulo: "garantia complementar do serviço, em meses (0 = só a garantia legal)", dica: "Número inteiro. 0 = vale o Código de Defesa do Consumidor e o Código Civil." },
{ id: "prazoRecProvisorio", onde: "tr", grupo: "Recebimento e pagamento", rotulo: "prazo do recebimento provisório (dias)" },
{ id: "prazoRecDefinitivo", onde: "tr", grupo: "Recebimento e pagamento", rotulo: "prazo do recebimento definitivo (dias)" },
{ id: "prazoLiquidacao", onde: "tr", grupo: "Recebimento e pagamento", rotulo: "prazo de liquidação da despesa (dias úteis)" },
{ id: "indiceAtraso", onde: "tr", grupo: "Recebimento e pagamento", rotulo: "índice de correção monetária por atraso de pagamento", dica: "INCC, IPCA ou IGP-M — escolha do órgão." },
{ id: "qualificacaoEconomica", onde: "tr", grupo: "Habilitação", rotulo: "capital mínimo ou patrimônio líquido mínimo exigido (até 10% do valor estimado)", dica: "Exigido só de quem não atinge os índices; limite de 10% do modelo AGU." },
{ id: "subcontratacaoLimite", onde: "tr", grupo: "Habilitação", rotulo: "limite da subcontratação (percentual do valor do contrato)", quando: function (na) { return y(na, "subcontratacao") === true; } }
];
function L(na, oa) { return typeof na.quando !== "function" || na.quando(oa); }
function M(na, oa) {
var pa = null; K.forEach(function (sa) { if (sa.id === oa) pa = sa; });
var qa = pa && pa.onde === "tr" ? na.tr : na.edital;
var ra = qa ? qa[oa] : null;
if (pa && !L(pa, na)) return "";
return e(ra) ? h(pa ? pa.rotulo : oa) : f(ra);
}
function N(na, oa) {
var pa = oa; (na.opcoes || []).forEach(function (qa) { if (Array.isArray(qa) ? qa[0] === oa : qa === oa) pa = Array.isArray(qa) ? qa[1] : qa; });
return pa;
}
function O(na) {
var oa = {};
function pa(sa) {
var ta = { html: "", refs: {}, n: 0, s: 0, m: 0 };
ta.sec = function (ua) { ta.n++; ta.s = 0; ta.m = 0; ta.html += "<h2>" + ta.n + ". " + f(ua) + "</h2>"; };
ta.sub = function (ua) { ta.s++; ta.m = 0; ta.html += "<h3>" + ta.n + "." + ta.s + " " + f(ua) + "</h3>"; };
ta.it = function (ua, va) {
ta.m++;
var wa = ta.n + "." + (ta.s ? ta.s + "." : "") + ta.m;
if (va) ta.refs[va] = wa;
ta.html += "<p><b>" + wa + "</b> " + ua + "</p>";
return wa;
};
ta.al = function (ua) { ua.forEach(function (va, wa) { ta.html += "<p>  " + String.fromCharCode(97 + wa) + ") " + va + "</p>"; }); };
ta.raw = function (ua) { ta.html += ua; };
ta.r = function (ua) { return sa[ua] || "—"; };
na(ta);
return ta;
}
var qa = pa({}), ra = pa(qa.refs);
return ra.html;
}
function P(na) {
var oa = (na.edital || {}).cadastro;
if (oa === "sicaf") return "SICAF";
if (oa === "proprio") return e((na.edital || {}).cadastroProprio) ? h("nome do cadastro próprio de fornecedores") : f(na.edital.cadastroProprio);
return h("cadastro de fornecedores usado pelo órgão (SICAF ou cadastro próprio)");
}
function Q(na, oa) {
if (!B(na, "valorEstimado")) return f(C);
return oa && oa.orc ? f(m(oa.orc.total)) : h("valor estimado");
}
var R = /global|integral|integrada/;
function S(na) { var oa = y(na, "regime_execucao"); return oa === null ? null : R.test(oa); }
function T(na, oa) {
var pa = q(na, oa, "Termo de referência / projeto básico", null);
var qa = na.tr || {}, ra = c.TIPOS_OBJETO[na.tipoObjeto], sa = na.edital || {};
var ta = !B(na, "valorEstimado");
var ua = y(na, "subcontratacao"), va = y(na, "garantia_contrato"), wa = y(na, "visita_tecnica"), xa = y(na, "consorcio");
var ya = y(na, "regime_execucao"), za = y(na, "criterio_julgamento"), Aa = y(na, "me_epp");
var Ba = d(na.documentos).filter(function (Ia) { return !Ia.superadoPor; });
var Ca = d(y(na, "parcelas_relevancia"));
var Da = qa.garantiaServicoMeses;
var Ea = e(Da) ? null : Number(String(Da).replace(",", "."));
pa += u("Elementos do art. 6º, XXIII (termo de referência) e XXV (projeto básico) da Lei 14.133/2021. Estrutura do modelo de termo de referência de obras e serviços comuns de engenharia da AGU/SEGES, adaptada ao município.");
pa += O(function (Ia) {
Ia.sec("Condições gerais da contratação");
Ia.it("Contratação de empresa especializada para a execução de obra de engenharia: " + i(qa.objeto || na.objeto, "descrição do objeto") + ", nos termos da tabela abaixo, conforme condições e exigências estabelecidas neste instrumento.");
Ia.raw(w(["Item", "Especificação", "Unidade", "Quantidade", "Valor total"], [["1", i(qa.objeto || na.objeto, "descrição do objeto"), "Obra", "1", ta ? "sigiloso (art. 24)" : (oa && oa.orc ? f(m(oa.orc.total)) : h("valor estimado"))]]));
Ia.it(ra ? (ra.servicoComumEngenharia ? "O objeto é caracterizado como serviço comum de engenharia, conforme justificativa constante do Estudo Técnico Preliminar." : "O objeto é obra de engenharia, caracterizada no Estudo Técnico Preliminar.") : h("tipo de objeto"));
Ia.it("O prazo de vigência da contratação é de " + j(sa.vigencia, "prazo de vigência e prazo de execução, em meses ou dias") + ", contados da assinatura do contrato, na forma do art. 105 da Lei 14.133/2021.");
Ia.it("O contrato oferece maior detalhamento das regras que serão aplicadas em relação à vigência da contratação.");
Ia.sec("Fundamentação e descrição da necessidade da contratação");
Ia.it("A fundamentação da contratação e de seus quantitativos encontra-se pormenorizada no Estudo Técnico Preliminar, apêndice deste termo de referência.");
Ia.it(i(na.justificativa, "fundamentação (referência ao ETP)"));
Ia.it("O objeto da contratação " + (e(na.pca) ? h("referência no plano de contratações anual, ou a justificativa da ausência") : "está previsto no plano de contratações anual: " + f(na.pca)) + " (art. 18, caput).");
Ia.sec("Descrição da solução como um todo, considerado o ciclo de vida do objeto");
Ia.it("A descrição da solução como um todo encontra-se pormenorizada no Estudo Técnico Preliminar, apêndice deste termo de referência.");
Ia.it("Elementos de projeto que integram o objeto:");
Ia.raw(Ba.length ? v(Ba.map(function (Ja) { return f((c.ACERVO_TIPOS[Ja.tipo] ? c.ACERVO_TIPOS[Ja.tipo].nome : Ja.tipo) + " — " + Ja.nome + (Ja.revisao ? " (" + Ja.revisao + ")" : "")); })) : u(h("projetos e documentos técnicos do objeto")));
Ia.it("Quantitativos (sem preços):");
Ia.raw(D(na));
Ia.sec("Requisitos da contratação");
Ia.sub("Sustentabilidade");
Ia.it("Além dos critérios de sustentabilidade inseridos na descrição do objeto, devem ser atendidos os requisitos que se baseiam no Guia Nacional de Contratações Sustentáveis: alinhamento com o plano de gestão e logística sustentável do órgão; incorporação das dimensões ambientais, sociais, econômicas e culturais; e alinhamento com a Política Nacional de Meio Ambiente (Lei 6.938/1981), com a Política Nacional sobre Mudança do Clima (Lei 12.187/2009) e com a Política Nacional de Resíduos Sólidos (Lei 12.305/2010).");
Ia.it("A Contratada observará o plano de gerenciamento de resíduos da construção civil, nos termos da Resolução CONAMA 307/2002, a proteção da biodiversidade do local da obra e as práticas para minimizar a poluição durante a construção.");
Ia.sub("Indicação de marcas ou modelos (art. 41, I)");
Ia.it("Eventual indicação de marca, característica ou modelo observa o art. 41, I, da Lei 14.133/2021 e só é admitida quando formalmente justificada no Estudo Técnico Preliminar.");
Ia.sub("Subcontratação");
if (ua === null) Ia.it(h("subcontratação (sim/não)"));
else if (ua === false) Ia.it("Não é admitida a subcontratação do objeto contratual.");
else {
Ia.it("É admitida a subcontratação parcial do objeto, até o limite de " + M(na, "subcontratacaoLimite") + " do valor do contrato (art. 122).");
Ia.it("É vedada a subcontratação completa ou da parcela principal do objeto da contratação" + (Ca.length ? ", que consiste em: " + Ca.map(function (Ja) { return f(Ja.descricao); }).join("; ") : "") + ".");
}
Ia.it("O contrato oferece maior detalhamento das regras que serão aplicadas em relação à subcontratação, caso admitida.");
Ia.sub("Garantia da contratação");
if (va === null) Ia.it(h("garantia do contrato"));
else if (va.pct === undefined || va.pct === null) Ia.it("Não haverá exigência da garantia da contratação dos arts. 96 e seguintes da Lei 14.133/2021, pelas razões constantes do Estudo Técnico Preliminar.");
else {
Ia.it("Será exigida a garantia da contratação de que tratam os arts. 96 e seguintes da Lei 14.133/2021, no percentual de " + f(l(Number(va.pct), 2)) + "% e condições descritas nas cláusulas do contrato" + (va.seguroRetomada ? ", na modalidade seguro-garantia com cláusula de retomada (art. 102)" : "") + (va.justificativa ? ". Justificativa: " + f(va.justificativa) : "") + ".");
Ia.it("Em caso de opção pelo seguro-garantia, a parte adjudicatária deverá apresentá-lo, no máximo, até a data de assinatura do contrato.");
Ia.it("A garantia, nas modalidades caução e fiança bancária, deverá ser prestada em até 10 dias úteis após a assinatura do contrato.");
Ia.it("O contrato oferece maior detalhamento das regras que serão aplicadas em relação à garantia da contratação.");
}
Ia.sub("Vistoria");
if (wa === null) Ia.it(h("visita técnica (sim/não)"));
else if (wa === false) Ia.it("Não há necessidade de realização de avaliação prévia do local de execução dos serviços.");
else {
Ia.it("A avaliação prévia do local de execução dos serviços é imprescindível para o conhecimento pleno das condições e peculiaridades do objeto a ser contratado, sendo assegurado ao interessado o direito de realização de vistoria prévia, acompanhado por servidor designado para esse fim, nos dias e horários indicados no edital (art. 63, §2º).");
Ia.it("Serão disponibilizados data e horário diferentes aos interessados em realizar a vistoria prévia. Forma de agendamento: " + M(na, "visitaAgendamento") + ".");
Ia.it("Para a vistoria, o representante legal da empresa ou responsável técnico deverá estar devidamente identificado, apresentando documento de identidade civil e documento expedido pela empresa comprovando sua habilitação para a realização da vistoria.");
Ia.it("Caso o licitante opte por não realizar a vistoria, deverá prestar declaração formal assinada pelo responsável técnico do licitante acerca do conhecimento pleno das condições e peculiaridades da contratação.");
Ia.it("A não realização da vistoria não poderá embasar posteriores alegações de desconhecimento das instalações, dúvidas ou esquecimentos de quaisquer detalhes dos locais da prestação dos serviços, devendo o contratado assumir os ônus dos serviços decorrentes.");
}
Ia.sec("Modelo de execução do objeto");
Ia.sub("Condições de execução");
Ia.it("A execução do objeto seguirá a seguinte dinâmica: início da execução em " + M(na, "inicioExecucao") + "; etapas, frequência e periodicidade conforme o cronograma físico-financeiro, anexo a este termo de referência.");
Ia.sub("Local da prestação dos serviços");
Ia.it("Os serviços serão prestados no seguinte endereço: " + M(na, "local") + ".");
Ia.sub("Materiais a serem disponibilizados");
Ia.it("Para a perfeita execução dos serviços, a Contratada deverá disponibilizar os materiais, equipamentos, ferramentas e utensílios necessários, nas quantidades estimadas e qualidades estabelecidas, promovendo sua substituição quando necessário. Os materiais a serem utilizados devem seguir rigorosamente os memoriais descritivos e as especificações técnicas.");
Ia.sub("Informações relevantes para o dimensionamento da proposta");
Ia.it("A demanda do órgão tem como base os projetos, os quantitativos e as memórias de cálculo listados na seção 3 deste termo de referência e no Estudo Técnico Preliminar.");
Ia.sub("Garantia do serviço (art. 40, §1º, III)");
if (Ea === null || !isFinite(Ea)) Ia.it(h("garantia complementar do serviço, em meses (0 = só a garantia legal)"));
else if (Ea <= 0) Ia.it("O prazo de garantia contratual dos serviços é aquele estabelecido na Lei 8.078/1990 (Código de Defesa do Consumidor) e na Lei 10.406/2002 (Código Civil).");
else Ia.it("O prazo de garantia contratual dos serviços, complementar à garantia legal, será de, no mínimo, " + l(Ea, 0) + " meses, contado a partir do primeiro dia útil subsequente à data do recebimento definitivo do objeto.");
Ia.sub("Procedimentos de transição e finalização do contrato");
Ia.it("Não serão necessários procedimentos de transição e finalização do contrato devido às características do objeto (obra de entrega definitiva).");
Ia.sec("Modelo de gestão do contrato");
Ia.it("O contrato deverá ser executado fielmente pelas partes, de acordo com as cláusulas avençadas e as normas da Lei 14.133/2021, e cada parte responderá pelas consequências de sua inexecução total ou parcial.");
Ia.it("Em caso de impedimento, ordem de paralisação ou suspensão do contrato, o cronograma de execução será prorrogado automaticamente pelo tempo correspondente, anotadas tais circunstâncias mediante simples apostila.");
Ia.it("As comunicações entre o órgão e a contratada devem ser realizadas por escrito sempre que o ato exigir tal formalidade, admitindo-se o uso de mensagem eletrônica para esse fim. O órgão poderá convocar representante da empresa para adoção de providências que devam ser cumpridas de imediato.");
Ia.it("Após a assinatura do contrato, o órgão poderá convocar o representante da contratada para reunião inicial de apresentação do plano de fiscalização, com as obrigações contratuais, os mecanismos de fiscalização, as estratégias de execução, o método de aferição dos resultados e as sanções aplicáveis.");
Ia.it("Designação do fiscal e do gestor do contrato: " + i(qa.gestao, "modelo de gestão e fiscalização do contrato") + ".");
Ia.sub("Preposto");
Ia.it("A Contratada designará formalmente o preposto da empresa, antes do início da prestação dos serviços, indicando no instrumento os poderes e deveres em relação à execução do objeto contratado, e o manterá no local da execução do objeto. A Contratante poderá recusar, desde que justificadamente, a indicação ou a manutenção do preposto, hipótese em que a Contratada designará outro.");
Ia.sub("Fiscalização");
Ia.it("A execução do contrato deverá ser acompanhada e fiscalizada pelo(s) fiscal(is) do contrato, ou pelos respectivos substitutos (Lei 14.133/2021, art. 117, caput).");
Ia.it("Fiscalização técnica: o fiscal técnico acompanhará a execução para que sejam cumpridas todas as condições do contrato; anotará no histórico de gerenciamento do contrato todas as ocorrências, com a descrição do que for necessário para a regularização das faltas ou dos defeitos observados (art. 117, §1º); emitirá notificações para a correção de inexatidões ou irregularidades, determinando prazo; informará ao gestor, em tempo hábil, a situação que demandar decisão que ultrapasse sua competência, as ocorrências que possam inviabilizar a execução nas datas aprazadas e o término do contrato, para tempestiva renovação ou prorrogação.");
Ia.it("Fiscalização administrativa: o fiscal administrativo verificará a manutenção das condições de habilitação da contratada, acompanhará o empenho, o pagamento, as garantias, as glosas e a formalização de apostilamentos e termos aditivos, e atuará tempestivamente na solução de descumprimentos, reportando ao gestor o que ultrapassar a sua competência.");
Ia.it("As atribuições detalhadas de fiscais e gestor seguem o regulamento do órgão. A fiscalização observará ainda: Lei 14.133/2021; Lei 5.194/1966 (exercício da Engenharia); Lei 12.378/2010 (exercício da Arquitetura e Urbanismo); Lei 6.496/1977 (Anotação de Responsabilidade Técnica); Resolução CONAMA 307/2002 (resíduos da construção civil); ABNT NBR 9050 (acessibilidade); e as demais normas técnicas aplicáveis ao objeto.");
Ia.sub("Gestor do contrato");
Ia.it("O gestor do contrato coordenará a atualização do processo de acompanhamento e fiscalização, com todos os registros formais da execução (ordem de serviço, registro de ocorrências, alterações e prorrogações), elaborando relatório com vistas à verificação da necessidade de adequações do contrato; acompanhará os registros dos fiscais e a manutenção das condições de habilitação da contratada, para fins de empenho e pagamento; emitirá documento comprobatório da avaliação do desempenho da contratada na execução contratual; tomará as providências para a formalização de processo administrativo de responsabilização, para fins de aplicação de sanções; elaborará relatório final sobre a consecução dos objetivos que justificaram a contratação; e enviará a documentação pertinente ao setor de contratos para a liquidação e o pagamento, no valor dimensionado pela fiscalização.");
Ia.sec("Critérios de medição e de pagamento");
Ia.sub("Medição");
Ia.it("Critério de medição: " + i(qa.medicao, "critério de medição") + ".");
Ia.it("Ao final de cada etapa da execução contratual, conforme previsto no cronograma físico-financeiro, o Contratado apresentará a medição prévia dos serviços executados no período, por meio de planilha e memória de cálculo detalhada. Uma etapa será considerada efetivamente concluída quando os serviços previstos para aquela etapa estiverem executados em sua totalidade.");
Ia.it("Será indicada a retenção ou glosa no pagamento, proporcional à irregularidade verificada, sem prejuízo das sanções cabíveis, caso se constate que a Contratada não produziu os resultados acordados, deixou de executar ou não executou com a qualidade mínima exigida as atividades contratadas, ou deixou de utilizar os materiais e recursos humanos exigidos para a execução do serviço, ou os utilizou com qualidade ou quantidade inferior à demandada.");
Ia.sub("Do recebimento");
Ia.it("Critério de recebimento: " + i(qa.recebimento, "critério de recebimento provisório e definitivo") + ".");
Ia.it("Os serviços serão recebidos provisoriamente, no prazo de " + M(na, "prazoRecProvisorio") + " dias, pelos fiscais técnico e administrativo, mediante termos detalhados, quando verificado o cumprimento das exigências de caráter técnico e administrativo (art. 140, I, a), contados do recebimento da comunicação de cobrança do contratado com a comprovação da prestação dos serviços.");
Ia.it("O Contratado fica obrigado a reparar, corrigir, remover, reconstruir ou substituir, às suas expensas, no todo ou em parte, o objeto em que se verificarem vícios, defeitos ou incorreções resultantes da execução ou dos materiais empregados. A fiscalização não atestará a última ou única medição de serviços até que sejam sanadas todas as pendências apontadas no recebimento provisório (art. 119 c/c art. 140).");
Ia.it("O recebimento provisório fica sujeito, quando cabível, à conclusão dos testes de campo e à entrega dos manuais e instruções exigíveis. Os serviços poderão ser rejeitados, no todo ou em parte, quando em desacordo com as especificações deste termo de referência e da proposta, sem prejuízo das penalidades.");
Ia.it("Os serviços serão recebidos definitivamente no prazo de " + M(na, "prazoRecDefinitivo") + " dias, contados do recebimento provisório, por servidor ou comissão designada pela autoridade competente, após a verificação da qualidade e quantidade do serviço e consequente aceitação mediante termo detalhado, que servirá de base para a emissão da nota fiscal com o valor exato dimensionado pela fiscalização.");
Ia.it("No caso de controvérsia sobre a execução do objeto, quanto à dimensão, qualidade e quantidade, será observado o art. 143, comunicando-se à empresa para emissão de nota fiscal quanto à parcela incontroversa. Nenhum prazo de recebimento ocorrerá enquanto pendente a solução, pelo contratado, de inconsistências verificadas na execução do objeto ou no instrumento de cobrança.");
Ia.it("O recebimento provisório ou definitivo não excluirá a responsabilidade civil pela solidez e pela segurança do serviço nem a responsabilidade ético-profissional pela perfeita execução do contrato.");
Ia.sub("Liquidação");
Ia.it("Recebida a nota fiscal ou documento de cobrança equivalente, correrá o prazo de " + M(na, "prazoLiquidacao") + " dias úteis para fins de liquidação, prorrogáveis por igual período.");
Ia.it("Para fins de liquidação, o setor competente deve verificar se a nota fiscal ou fatura expressa os elementos necessários e essenciais do documento: prazo de validade; data da emissão; dados do contrato e do órgão contratante; período respectivo de execução do contrato; valor a pagar; e eventual destaque do valor de retenções tributárias cabíveis. Havendo erro ou circunstância que impeça a liquidação da despesa, esta ficará sobrestada até que o contratado providencie as medidas saneadoras, reiniciando-se o prazo, sem ônus à contratante.");
Ia.it("A nota fiscal deverá ser acompanhada da comprovação da regularidade fiscal, constatada por consulta ao " + P(na) + " ou, na impossibilidade, por consulta aos sítios eletrônicos oficiais ou à documentação mencionada no art. 68 da Lei 14.133/2021. Constatada irregularidade, o contratado será notificado, por escrito, para que, no prazo de 5 dias úteis, regularize sua situação ou apresente sua defesa, prorrogável uma vez por igual período; persistindo a irregularidade, o contratante adotará as medidas necessárias à rescisão contratual, assegurada a ampla defesa. Havendo a efetiva execução do objeto, os pagamentos serão realizados normalmente até que se decida pela rescisão.");
Ia.sub("Prazo e forma de pagamento");
Ia.it("Condições e prazo de pagamento: " + j(qa.pagamento, "condições e prazo de pagamento") + ", contados da finalização da liquidação da despesa.");
Ia.it("No caso de atraso pelo Contratante, os valores devidos ao contratado serão atualizados monetariamente entre o termo final do prazo de pagamento e a data de sua efetiva realização, mediante aplicação do índice " + M(na, "indiceAtraso") + ".");
Ia.it("O pagamento será realizado por ordem bancária, para crédito em banco, agência e conta corrente indicados pelo contratado, e a data do pagamento será o dia em que constar como emitida a ordem bancária.");
Ia.it("Quando do pagamento, será efetuada a retenção tributária prevista na legislação aplicável, independentemente do percentual de tributo inserido na planilha. O contratado optante pelo Simples Nacional (Lei Complementar 123/2006) não sofrerá a retenção quanto aos impostos e contribuições abrangidos por aquele regime, condicionado o pagamento à comprovação, por documento oficial, de que faz jus ao tratamento tributário favorecido.");
Ia.sec("Forma e critérios de seleção do fornecedor e regime de execução");
Ia.sub("Forma de seleção e critério de julgamento da proposta");
Ia.it("O fornecedor será selecionado por meio da realização de licitação, na modalidade " + A(na, "modalidade", "modalidade") + ", sob a forma eletrônica, com adoção do critério de julgamento " + A(na, "criterio_julgamento", "critério de julgamento") + " (art. 33).");
Ia.sub("Regime de execução");
Ia.it("O regime de execução do contrato será " + A(na, "regime_execucao", "regime de execução") + " (art. 46).");
Ia.sub("Critérios de aceitabilidade de preços");
if (ya !== null && !R.test(ya)) {
Ia.it("Por se tratar de empreitada por preço unitário, o critério de aceitabilidade de preços será o valor global estimado para a contratação e os custos unitários tidos como relevantes, conforme a planilha anexa ao edital.");
} else {
Ia.it("O critério de aceitabilidade de preços será o valor global estimado para a contratação.");
}
Ia.it("O licitante mais bem colocado na disputa deverá apresentar à Administração, por meio eletrônico, planilha que contenha o preço global, os quantitativos e os preços unitários tidos como relevantes, conforme o modelo de planilha elaborado pela Administração, para efeito de avaliação de exequibilidade (art. 59, §3º).");
Ia.sub("Exigências de habilitação");
Ia.it("Para fins de habilitação, deverá o licitante comprovar os seguintes requisitos (arts. 62 a 70):");
Ia.it("Habilitação jurídica: empresário individual, inscrição no Registro Público de Empresas Mercantis, a cargo da Junta Comercial da respectiva sede; microempreendedor individual, Certificado da Condição de Microempreendedor Individual (CCMEI); sociedade empresária, sociedade limitada unipessoal ou empresa individual de responsabilidade limitada, inscrição do ato constitutivo, estatuto ou contrato social no Registro Público de Empresas Mercantis, acompanhada de documento comprobatório de seus administradores; sociedade simples, inscrição do ato constitutivo no Registro Civil de Pessoas Jurídicas do local de sua sede, acompanhada de documento comprobatório de seus administradores; filial, sucursal ou agência, inscrição do ato constitutivo no registro onde opera, com averbação no registro onde tem sede a matriz. Os documentos devem estar acompanhados de todas as alterações ou da consolidação respectiva.");
Ia.it("Habilitação fiscal, social e trabalhista: prova de inscrição no Cadastro Nacional de Pessoas Jurídicas; prova de regularidade perante a Fazenda Nacional, mediante certidão conjunta expedida pela Secretaria da Receita Federal do Brasil e pela Procuradoria-Geral da Fazenda Nacional, referente a todos os créditos tributários federais e à Dívida Ativa da União, inclusive os relativos à Seguridade Social; prova de regularidade com o Fundo de Garantia do Tempo de Serviço (FGTS); prova de inexistência de débitos inadimplidos perante a Justiça do Trabalho (certidão negativa ou positiva com efeito de negativa); prova de inscrição no cadastro de contribuintes municipal relativo ao domicílio ou sede do fornecedor, pertinente ao seu ramo de atividade e compatível com o objeto contratual; prova de regularidade com a Fazenda Municipal do domicílio ou sede do fornecedor. Caso o fornecedor seja isento dos tributos relacionados ao objeto contratual, comprovará tal condição por declaração da Fazenda respectiva.");
Ia.it("Qualificação econômico-financeira: certidão negativa de falência expedida pelo distribuidor da sede do fornecedor (art. 69, II); balanço patrimonial, demonstração de resultado do exercício e demais demonstrações contábeis dos 2 últimos exercícios sociais, comprovando índices de Liquidez Geral (LG), Liquidez Corrente (LC) e Solvência Geral (SG) superiores a 1 (um), atestados por declaração assinada por profissional habilitado da área contábil. As empresas criadas no exercício financeiro da licitação poderão substituir os demonstrativos contábeis pelo balanço de abertura (art. 65, §1º); a pessoa jurídica constituída há menos de 2 anos apresentará apenas o último exercício. Caso o licitante apresente resultado igual ou inferior a 1 (um) em qualquer dos índices, será exigido, para fins de habilitação, capital mínimo ou patrimônio líquido mínimo de " + M(na, "qualificacaoEconomica") + ".");
Ia.it("Qualificação técnica: declaração de que o licitante tomou conhecimento de todas as informações e das condições locais para o cumprimento das obrigações do objeto da licitação, que poderá ser substituída por declaração formal assinada pelo responsável técnico; registro ou inscrição da empresa no CREA ou no CAU, em plena validade; apresentação do(s) profissional(is) registrado(s) no conselho profissional competente, detentor(es) de atestado de responsabilidade técnica por execução de obra ou serviço de características semelhantes às parcelas de maior relevância abaixo, que deverão participar da obra, admitida a substituição por profissionais de experiência equivalente ou superior, aprovada pela Administração; comprovação de aptidão para execução de serviço de complexidade tecnológica e operacional equivalente ou superior, por certidões ou atestados de pessoas jurídicas de direito público ou privado, ou emitidos pelo conselho profissional competente. Será admitido o somatório de atestados executados de forma concomitante, e os atestados poderão estar em nome da matriz ou da filial.");
if (Ca.length) {
Ia.it("Parcelas de maior relevância (qualificação técnica). Quantidade mínima exigível: até 50% da quantidade da parcela (art. 67, §§1º e 2º).");
Ia.raw(w(["Item", "Descrição", "Un.", "Quantidade mínima exigível"], Ca.map(function (Ja) { return [f(Ja.item), f(Ja.descricao), f(Ja.un), f(l(Ja.qtdMaxExigivel, 2))]; })));
}
Ia.it("Exigências específicas de qualificação técnica e demais exigências do órgão: " + i(sa.habilitacao, "documentos de habilitação jurídica, técnica, fiscal, social, trabalhista e econômico-financeira exigidos") + ".");
if (xa === true) Ia.it("Admitida a participação de consórcio, a habilitação técnica será feita pelo somatório dos quantitativos de cada consorciado e a econômico-financeira pelo somatório dos valores de cada consorciado (art. 15).");
else if (xa === null) Ia.it(h("participação de consórcio (sim/não)"));
if (Aa === true) Ia.it("O fornecedor enquadrado como microempreendedor individual que pretenda auferir os benefícios do tratamento diferenciado da Lei Complementar 123/2006 estará dispensado da prova de inscrição nos cadastros de contribuintes estadual e municipal.");
Ia.sec("Estimativa do valor da contratação");
Ia.it(ta ? C : (oa && oa.orc ? "O custo estimado total da contratação é de " + f(m(oa.orc.total)) + ", conforme custos unitários constantes do orçamento anexo." : h("valor estimado")));
Ia.it("A estimativa de custo levou em consideração o risco envolvido na contratação e sua alocação entre contratante e contratado, conforme especificado na matriz de riscos constante do contrato.");
Ia.sec("Adequação orçamentária");
Ia.it("As despesas decorrentes da presente contratação correrão à conta de recursos específicos consignados no orçamento do órgão. Dotação: " + j(qa.dotacao, "dotação orçamentária") + ".");
Ia.it("A dotação relativa aos exercícios financeiros subsequentes será indicada após aprovação da lei orçamentária respectiva e liberação dos créditos correspondentes, mediante apostilamento.");
Ia.sec("Aprovação motivada do termo de referência pela autoridade competente");
Ia.it("Aprovo este termo de referência, por entender atendidos os requisitos legais e motivada a contratação nos termos do Estudo Técnico Preliminar.");
});
if (na.cronogramaFisico && d(na.cronogramaFisico.etapas).length) {
var Fa = na.cronogramaFisico, Ga = ["Etapa"], Ha;
for (Ha = 1; Ha <= Fa.meses; Ha++) Ga.push("Mês " + Ha);
pa += "<h2>Anexo — Cronograma físico</h2>" + u("Percentual do valor de cada etapa a executar em cada mês, conforme o cronograma do projeto entregue com o processo. O cronograma físico-financeiro definitivo é o do contrato.");
pa += w(Ga, Fa.etapas.map(function (Ia) { return [f(Ia.nome)].concat(d(Ia.pct).map(function (Ja) { return Ja ? f(l(Ja, 0)) + "%" : "—"; })); }));
}
return pa + x("Servidor (ou equipe) responsável pelo termo de referência") + x("Autoridade competente");
}
function U(na, oa) {
var pa = na.edital || {}, qa = (oa && oa.prazo) || {}, ra = !B(na, "valorEstimado");
var sa = y(na, "modalidade"), ta = y(na, "criterio_julgamento"), ua = y(na, "regime_execucao");
var va = y(na, "me_epp"), wa = y(na, "consorcio"), xa = y(na, "visita_tecnica"), ya = y(na, "amostra");
var za = y(na, "garantia_contrato"), Aa = y(na, "exequibilidade"), Ba = y(na, "recurso_prazo");
var Ca = na.recursoFederal === true, Da = J(na), Ea = ta === "maior desconto";
var Fa = P(na), Ga = S(na);
var Ha = Ea ? "percentual de desconto" : "preço";
var Ia = q(na, oa, "Minuta de edital", null);
var Ja = sa ? sa.toUpperCase() : null;
Ia += "<p><b>" + (Ja ? f(Ja) : h("modalidade")) + " ELETRÔNICA Nº " + j(pa.numero, "número do edital") + "</b></p>";
Ia += u("<b>Processo administrativo nº:</b> " + f(r(na)));
Ia += u("<b>Contratante:</b> " + j(((oa && oa.orgao) || {}).nome, "nome do órgão") + (na.secretaria ? " — " + f(na.secretaria) : ""));
Ia += u("<b>Objeto:</b> " + i(na.objeto, "objeto da licitação"));
Ia += u("<b>Valor total da contratação:</b> " + Q(na, oa));
Ia += u("<b>Data da sessão pública:</b> " + j(k(qa.dataAbertura), "data de abertura das propostas") + " às " + (e(pa.sessaoHora) ? h("hora da sessão pública (horário de Brasília)") : f(pa.sessaoHora)) + " (horário de Brasília), no portal " + j(pa.portal, "portal ou plataforma eletrônica da licitação") + ".");
Ia += u("<b>Critério de julgamento:</b> " + A(na, "criterio_julgamento", "critério de julgamento") + ". <b>Regime de execução:</b> " + A(na, "regime_execucao", "regime de execução") + ".");
Ia += u("<b>Modo de disputa:</b> " + (Da ? (e(pa.modoDisputa) ? h("modo de disputa") : f(pa.modoDisputa)) : (ta ? "não se aplica (critério sem lances)" : h("critério de julgamento"))));
Ia += u("<b>Preferência ME/EPP/equiparadas:</b> " + (va === null ? h("tratamento de ME/EPP (sim/não)") : (va ? "SIM" : "NÃO")));
Ia += u("Torna-se público que o(a) " + j(((oa && oa.orgao) || {}).nome, "nome do órgão") + ", por meio do(a) " + j(pa.setorLicitacoes, "setor responsável pelas licitações") + ", sediado(a) em " + j(pa.enderecoOrgao, "endereço do órgão (sede)") + ", realizará licitação, na modalidade " + (Ja ? f(sa) : h("modalidade")) + ", na forma ELETRÔNICA, nos termos da Lei 14.133/2021 e demais legislação aplicável e, ainda, de acordo com as condições estabelecidas neste Edital.");
Ia += u("Publicação do edital: " + j(k(na.dataPrevistaEdital), "data de publicação") + " (art. 54: divulgação no Portal Nacional de Contratações Públicas — PNCP). Prazo mínimo entre a publicação e a abertura: " + (qa.diasUteis ? f(qa.diasUteis) + " dias úteis (art. 55), isto é, a partir de " + f(k(qa.dataMinimaAbertura)) : h("prazo mínimo do art. 55")) + ".");
Ia += O(function (Ka) {
Ka.sec("Do objeto");
Ka.it("O objeto da presente licitação é " + i(na.objeto, "objeto da licitação") + ", conforme condições, quantidades e exigências estabelecidas neste Edital e seus anexos.");
Ka.it("A licitação será realizada em único item (a obra é contratada como um todo).");
Ka.sec("Da participação na licitação");
Ka.it("Poderão participar desta licitação os interessados que estiverem previamente credenciados no " + Fa + " e no sistema eletrônico do portal " + j(pa.portal, "portal ou plataforma eletrônica da licitação") + ".");
Ka.it("Os interessados deverão atender às condições exigidas no cadastramento no " + Fa + " até o terceiro dia útil anterior à data prevista para recebimento das propostas.");
Ka.it("O licitante responsabiliza-se exclusiva e formalmente pelas transações efetuadas em seu nome, assume como firmes e verdadeiras suas propostas e seus lances, inclusive os atos praticados diretamente ou por seu representante, excluída a responsabilidade do provedor do sistema ou do órgão promotor da licitação por eventuais danos decorrentes de uso indevido das credenciais de acesso, ainda que por terceiros.");
Ka.it("É de responsabilidade do cadastrado conferir a exatidão dos seus dados cadastrais nos sistemas relacionados e mantê-los atualizados junto aos órgãos responsáveis pela informação, devendo proceder, imediatamente, à correção ou à alteração dos registros tão logo identifique incorreção ou aqueles se tornem desatualizados. A não observância poderá ensejar desclassificação no momento da habilitação.");
if (va === true) {
Ka.it("Será concedido tratamento favorecido para as microempresas e empresas de pequeno porte, para as sociedades cooperativas mencionadas no art. 16 da Lei 14.133/2021, para o agricultor familiar, o produtor rural pessoa física e para o microempreendedor individual (MEI), nos limites previstos da Lei Complementar 123/2006.", "tratamento");
} else if (va === false) {
Ka.it("Não será concedido, nesta licitação, o tratamento favorecido de que trata a Lei Complementar 123/2006 (decisão do órgão registrada nos parâmetros do processo).", "tratamento");
} else Ka.it(h("tratamento de ME/EPP (sim/não)"), "tratamento");
Ka.it("Não poderão disputar esta licitação:", "vedacoes");
var La = [
"aquele que não atenda às condições deste Edital e seu(s) anexo(s);",
"autor do anteprojeto, do projeto básico ou do projeto executivo, pessoa física ou jurídica, quando a licitação versar sobre serviços ou fornecimento de bens a ele relacionados;",
"empresa, isoladamente ou em consórcio, responsável pela elaboração do projeto básico ou do projeto executivo, ou empresa da qual o autor do projeto seja dirigente, gerente, controlador, acionista ou detentor de mais de 5% do capital com direito a voto, responsável técnico ou subcontratado, quando a licitação versar sobre serviços ou fornecimento de bens a ela necessários;",
"pessoa física ou jurídica que se encontre, ao tempo da licitação, impossibilitada de participar da licitação em decorrência de sanção que lhe foi imposta;",
"aquele que mantenha vínculo de natureza técnica, comercial, econômica, financeira, trabalhista ou civil com dirigente do órgão contratante ou com agente público que desempenhe função na licitação ou atue na fiscalização ou na gestão do contrato, ou que deles seja cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau;",
"empresas controladoras, controladas ou coligadas, nos termos da Lei 6.404/1976, concorrendo entre si;",
"pessoa física ou jurídica que, nos 5 anos anteriores à divulgação do edital, tenha sido condenada judicialmente, com trânsito em julgado, por exploração de trabalho infantil, por submissão de trabalhadores a condições análogas às de escravo ou por contratação de adolescentes nos casos vedados pela legislação trabalhista;",
"agente público do órgão licitante;"
];
if (wa !== true) La.push("pessoas jurídicas reunidas em consórcio;");
La.push("Organizações da Sociedade Civil de Interesse Público (OSCIP), atuando nessa condição.");
Ka.al(La);
if (wa === true) {
Ka.it("É permitida a participação de pessoas jurídicas reunidas em consórcio (art. 15). Para a habilitação técnica será feito o somatório dos quantitativos de cada consorciado e, para a econômico-financeira, o somatório dos valores de cada consorciado. Se o consórcio não for formado integralmente por microempresas ou empresas de pequeno porte, haverá acréscimo de habilitação econômico-financeira para o consórcio em relação ao exigido dos licitantes individuais: " + M(na, "consorcioAcrescimo") + ".");
} else if (wa === null) Ka.it(h("participação de consórcio (sim/não)"));
Ka.it("Não poderá participar, direta ou indiretamente, da licitação ou da execução do contrato agente público do órgão contratante, devendo ser observadas as situações que possam configurar conflito de interesses no exercício ou após o exercício do cargo ou emprego, nos termos do art. 9º, §1º, da Lei 14.133/2021.");
Ka.it("A critério da Administração e exclusivamente a seu serviço, o autor dos projetos e a empresa a que se referem as alíneas b e c do item " + Ka.r("vedacoes") + " poderão participar no apoio das atividades de planejamento da contratação, de execução da licitação ou de gestão do contrato, desde que sob supervisão exclusiva de agentes públicos do órgão. Equiparam-se aos autores do projeto as empresas integrantes do mesmo grupo econômico.");
Ka.it("O impedimento relativo ao projeto não impede a licitação ou a contratação de serviço que inclua como encargo do contratado a elaboração do projeto executivo (nos demais regimes de execução) ou do projeto básico e do projeto executivo (nas contratações integradas).");
Ka.it("Em licitações e contratações realizadas no âmbito de projetos e programas parcialmente financiados por agência oficial de cooperação estrangeira ou organismo financeiro internacional com recursos do financiamento ou da contrapartida nacional, não poderá participar pessoa física ou jurídica que integre o rol de pessoas sancionadas por essas entidades ou que seja declarada inidônea nos termos da Lei 14.133/2021, vedação que se estende a terceiro que auxilie a condução da contratação na qualidade de integrante de equipe de apoio, profissional especializado ou funcionário ou representante de empresa que preste assessoria técnica.");
Ka.sec("Da apresentação da proposta e dos documentos de habilitação");
Ka.it("Nesta licitação, a fase de habilitação sucederá as fases de apresentação de propostas e lances e de julgamento. (Adotando-se a modalidade concorrência, o critério de julgamento poderá ser o menor preço ou maior desconto, a melhor técnica, técnica e preço, ou o maior retorno econômico.)");
Ka.it("Os licitantes encaminharão, exclusivamente por meio do sistema eletrônico, a proposta com o " + Ha + ", conforme o critério de julgamento adotado neste Edital, até a data e o horário estabelecidos para abertura da sessão pública.");
Ka.it("Caso a fase de habilitação anteceda as fases de apresentação de propostas e lances, os licitantes encaminharão, na forma e no prazo acima, simultaneamente os documentos de habilitação e a proposta (art. 17, §1º).");
Ka.it("No cadastramento da proposta inicial, o licitante declarará, em campo próprio do sistema, que:", "declaracoes");
Ka.al([
"está ciente e concorda com as condições contidas no edital e seus anexos, bem como de que a proposta apresentada compreende a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de sua entrega em definitivo e que cumpre plenamente os requisitos de habilitação definidos no instrumento convocatório;",
"não emprega menor de 18 anos em trabalho noturno, perigoso ou insalubre e não emprega menor de 16 anos, salvo menor, a partir de 14 anos, na condição de aprendiz, nos termos do art. 7º, XXXIII, da Constituição;",
"não possui empregados executando trabalho degradante ou forçado, observando o disposto nos incisos III e IV do art. 1º e no inciso III do art. 5º da Constituição Federal;",
"cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, previstas em lei e em outras normas específicas."
]);
Ka.it("O licitante organizado em cooperativa deverá declarar, ainda, em campo próprio do sistema, que cumpre os requisitos estabelecidos no art. 16 da Lei 14.133/2021.");
if (va === true) {
Ka.it("O fornecedor enquadrado como microempresa, empresa de pequeno porte ou sociedade cooperativa deverá declarar, ainda, em campo próprio do sistema, que cumpre os requisitos estabelecidos no art. 3º da Lei Complementar 123/2006, estando apto a usufruir do tratamento favorecido estabelecido em seus arts. 42 a 49, observado o disposto nos §§1º a 3º do art. 4º da Lei 14.133/2021.", "declme");
Ka.al([
"no item exclusivo para participação de microempresas e empresas de pequeno porte, a assinalação do campo «não» impedirá o prosseguimento no certame, para aquele item;",
"nos itens em que a participação não for exclusiva, a assinalação do campo «não» apenas produzirá o efeito de o licitante não ter direito ao tratamento favorecido, mesmo que microempresa, empresa de pequeno porte ou sociedade cooperativa."
]);
}
Ka.it("A falsidade das declarações sujeitará o licitante às sanções previstas na Lei 14.133/2021 e neste Edital.");
Ka.it("Os licitantes poderão retirar ou substituir a proposta ou, na hipótese de a fase de habilitação anteceder as fases de apresentação de propostas e lances e de julgamento, os documentos de habilitação anteriormente inseridos no sistema, até a abertura da sessão pública.");
Ka.it("Não haverá ordem de classificação na etapa de apresentação da proposta e dos documentos de habilitação pelo licitante, o que ocorrerá somente após os procedimentos de abertura da sessão pública e da fase de envio de lances. Serão disponibilizados para acesso público os documentos que compõem a proposta dos licitantes convocados para apresentação de propostas, após a fase de envio de lances.");
if (Da) {
Ka.it("Desde que disponibilizada a funcionalidade no sistema, o licitante poderá parametrizar o seu valor final mínimo ou o seu percentual de desconto máximo quando do cadastramento da proposta, e obedecerá às seguintes regras: a aplicação do intervalo mínimo de diferença de valores ou de percentuais entre os lances, que incidirá tanto em relação aos lances intermediários quanto em relação ao lance que cobrir a melhor oferta; e lances de envio automático pelo sistema, respeitado o valor final mínimo, caso estabelecido, e o intervalo mínimo.");
Ka.it("O valor final mínimo ou o percentual de desconto final máximo parametrizado poderá ser alterado pelo fornecedor durante a fase de disputa, sendo vedado valor superior a lance já registrado pelo fornecedor (menor preço) ou percentual de desconto inferior a lance já registrado (maior desconto). Esse parâmetro possui caráter sigiloso para os demais fornecedores e para o órgão, podendo ser disponibilizado estrita e permanentemente aos órgãos de controle externo e interno.");
}
Ka.it("Caberá ao licitante acompanhar as operações no sistema eletrônico durante o processo licitatório e responsabilizar-se pelo ônus decorrente da perda de negócios diante da inobservância de mensagens emitidas pela Administração ou de sua desconexão, e comunicar imediatamente ao provedor do sistema qualquer acontecimento que possa comprometer o sigilo ou a segurança, para imediato bloqueio de acesso.");
Ka.sec("Do preenchimento da proposta");
Ka.it("O licitante deverá enviar sua proposta mediante o preenchimento, no sistema eletrônico, do campo do " + Ha + " global do item e, quando exigido, da planilha de preços do órgão, com a numeração, a descrição, a unidade e a quantidade de cada item do orçamento do órgão preservadas, sem alteração; só o preço unitário é do licitante.");
Ka.it("Todas as especificações do objeto contidas na proposta vinculam o licitante.");
Ka.it("Nos valores propostos estarão inclusos todos os custos operacionais, encargos previdenciários, trabalhistas, tributários, comerciais e quaisquer outros que incidam direta ou indiretamente na execução do objeto.");
Ka.it("Os preços ofertados, tanto na proposta inicial quanto na etapa de lances, serão de exclusiva responsabilidade do licitante, não lhe assistindo o direito de pleitear qualquer alteração, sob alegação de erro, omissão ou qualquer outro pretexto.");
Ka.it("Se o regime tributário da empresa implicar o recolhimento de tributos em percentuais variáveis, a cotação adequada será a que corresponde à média dos efetivos recolhimentos da empresa nos últimos doze meses. Independentemente do percentual de tributo inserido na planilha, no pagamento serão retidos na fonte os percentuais estabelecidos na legislação vigente.");
if (va === true) Ka.it("Na presente licitação, a microempresa e a empresa de pequeno porte poderão se beneficiar do regime de tributação pelo Simples Nacional.");
Ka.it("A apresentação das propostas implica obrigatoriedade do cumprimento das disposições nelas contidas, em conformidade com o que dispõe o projeto básico / termo de referência, assumindo o proponente o compromisso de executar o objeto licitado nos seus termos, bem como de fornecer os materiais, equipamentos, ferramentas e utensílios necessários, em quantidades e qualidades adequadas à perfeita execução contratual, promovendo, quando requerido, sua substituição.");
Ka.it("O prazo de validade da proposta não será inferior a 60 (sessenta) dias, a contar da data de sua apresentação.");
if (Ea) Ka.it("Como o critério de julgamento é o de maior desconto, o preço já decorrente da aplicação do desconto ofertado deverá respeitar os preços máximos previstos no projeto básico / termo de referência.");
if (Ca) Ka.it("Os licitantes devem respeitar os preços máximos estabelecidos nas normas de regência de contratações públicas federais, por se tratar de contratação com recursos da União. O descumprimento pode ensejar a responsabilização pelo Tribunal de Contas da União e, após o devido processo legal, a condenação dos agentes públicos responsáveis e da empresa contratada ao pagamento dos prejuízos ao erário, caso verificado superfaturamento por sobrepreço na execução do contrato.");
Ka.sec("Da abertura da sessão, classificação das propostas e formulação de lances");
Ka.it("A abertura da presente licitação dar-se-á automaticamente em sessão pública, por meio de sistema eletrônico, na data, horário e local indicados neste Edital.");
Ka.it("O sistema disponibilizará campo próprio para troca de mensagens entre o agente de contratação / comissão e os licitantes.");
if (!Da) {
Ka.it(ta === "técnica e preço" ? "O critério é o de técnica e preço (art. 33): a pontuação da proposta técnica e da proposta de preço segue os critérios e a ponderação do termo de referência, e a sessão pública observa a ordem de classificação assim obtida." : h("critério de julgamento"));
} else {
Ka.it("Iniciada a etapa competitiva, os licitantes deverão encaminhar lances exclusivamente por meio de sistema eletrônico, sendo imediatamente informados do seu recebimento e do valor consignado no registro. O lance deverá ser ofertado pelo valor global do item, e os licitantes poderão oferecer lances sucessivos, observando o horário fixado para abertura da sessão e as regras estabelecidas no Edital.");
Ka.it("O licitante somente poderá oferecer lance de valor inferior ou percentual de desconto superior ao último por ele ofertado e registrado pelo sistema.");
Ka.it("O intervalo mínimo de diferença de valores ou percentuais entre os lances, que incidirá tanto em relação aos lances intermediários quanto em relação à proposta que cobrir a melhor oferta, deverá ser de " + M(na, "intervaloLances") + ".");
Ka.it("O licitante poderá, uma única vez, excluir seu último lance ofertado, no intervalo de quinze segundos após o registro no sistema, na hipótese de lance inconsistente ou inexequível.");
Ka.it("O procedimento seguirá de acordo com o modo de disputa adotado: " + (e(pa.modoDisputa) ? h("modo de disputa") : f(pa.modoDisputa)) + ".", "modo");
if (pa.modoDisputa === "aberto") {
Ka.it("Modo de disputa aberto: os licitantes apresentarão lances públicos e sucessivos, com prorrogações. A etapa de lances terá duração de dez minutos e, após isso, será prorrogada automaticamente pelo sistema quando houver lance ofertado nos últimos dois minutos do período de duração da sessão pública. A prorrogação automática será de dois minutos e ocorrerá sucessivamente sempre que houver lances enviados nesse período, inclusive no caso de lances intermediários. Não havendo novos lances, a sessão pública encerrar-se-á automaticamente, e o sistema ordenará e divulgará os lances conforme a ordem final de classificação.");
Ka.it("Definida a melhor proposta, se a diferença em relação à classificada em segundo lugar for de pelo menos 5%, o agente de contratação / comissão, auxiliado pela equipe de apoio, poderá admitir o reinício da disputa aberta, para a definição das demais colocações, convocando os licitantes para apresentar lances intermediários.");
} else if (pa.modoDisputa === "aberto e fechado") {
Ka.it("Modo de disputa aberto e fechado: os licitantes apresentarão lances públicos e sucessivos, com lance final e fechado. A etapa de lances terá duração inicial de quinze minutos; após esse prazo, o sistema encaminhará aviso de fechamento iminente dos lances, após o que transcorrerá o período de até dez minutos, aleatoriamente determinado, findo o qual será automaticamente encerrada a recepção de lances.");
Ka.it("Encerrado esse prazo, o sistema abrirá oportunidade para que o autor da oferta de valor mais baixo e os das ofertas com preços até 10% superiores àquela possam ofertar um lance final e fechado em até cinco minutos, sigiloso até o encerramento do prazo, podendo o licitante manter o seu último lance da etapa aberta ou ofertar melhor lance. Não havendo pelo menos três ofertas nessas condições, poderão os autores dos melhores lances subsequentes, na ordem de classificação, até o máximo de três, oferecer um lance final e fechado em até cinco minutos. Após os prazos, o sistema ordenará e divulgará os lances segundo a ordem crescente de valores.");
} else if (pa.modoDisputa === "fechado e aberto") {
Ka.it("Modo de disputa fechado e aberto: poderão participar da etapa aberta somente os licitantes que apresentarem a proposta de menor preço / maior percentual de desconto e os das propostas até 10% superiores / inferiores àquela, que apresentarão lances públicos e sucessivos, até o encerramento da sessão e eventuais prorrogações. Não havendo pelo menos 3 propostas nessas condições, poderão os licitantes que apresentaram as três melhores propostas, consideradas as empatadas, oferecer novos lances sucessivos.");
Ka.it("A etapa de lances terá duração de dez minutos e será prorrogada automaticamente, por dois minutos e sucessivamente, quando houver lance ofertado nos últimos dois minutos do período. Definida a melhor proposta, se a diferença em relação à classificada em segundo lugar for de pelo menos 5%, o agente de contratação / comissão poderá admitir o reinício da disputa aberta, com lances intermediários. Ao término dos prazos, o sistema ordenará e divulgará os lances segundo a ordem crescente de valores.");
}
Ka.it("Não serão aceitos dois ou mais lances de mesmo valor, prevalecendo aquele que for recebido e registrado em primeiro lugar. Durante o transcurso da sessão pública, os licitantes serão informados, em tempo real, do valor do menor lance registrado, vedada a identificação do licitante.");
Ka.it("No caso de desconexão com o agente de contratação / comissão, no decorrer da etapa competitiva, o sistema eletrônico poderá permanecer acessível aos licitantes para a recepção dos lances. Quando a desconexão persistir por tempo superior a dez minutos, a sessão pública será suspensa e reiniciada somente após decorridas vinte e quatro horas da comunicação do fato aos participantes, no sítio eletrônico utilizado para divulgação. Caso o licitante não apresente lances, concorrerá com o valor de sua proposta.");
}
if (va === true) {
Ka.it("Em relação a itens não exclusivos para participação de microempresas e empresas de pequeno porte, uma vez encerrada a etapa de lances será verificado o porte da entidade empresarial. As propostas de microempresas e empresas de pequeno porte que se encontrarem na faixa de até 10% acima da melhor proposta ou melhor lance serão consideradas empatadas com a primeira colocada (arts. 44 e 45 da Lei Complementar 123/2006). A melhor classificada nessa faixa terá o direito de encaminhar uma última oferta para desempate, obrigatoriamente em valor inferior ao da primeira colocada, no prazo de 5 minutos controlados pelo sistema; se desistir ou não se manifestar, serão convocadas as demais microempresas e empresas de pequeno porte na faixa, na ordem de classificação; havendo equivalência de valores, será realizado sorteio entre elas.");
}
Ka.it("Só poderá haver empate entre propostas iguais (não seguidas de lances), ou entre lances finais da fase fechada do modo de disputa aberto e fechado. Havendo empate, o critério de desempate será o do art. 60 da Lei 14.133/2021, nesta ordem:");
Ka.al([
"disputa final, hipótese em que os licitantes empatados poderão apresentar nova proposta em ato contínuo à classificação;",
"avaliação do desempenho contratual prévio dos licitantes, para a qual deverão preferencialmente ser utilizados registros cadastrais para efeito de atesto de cumprimento de obrigações;",
"desenvolvimento pelo licitante de ações de equidade entre homens e mulheres no ambiente de trabalho, conforme regulamento;",
"desenvolvimento pelo licitante de programa de integridade, conforme orientações dos órgãos de controle."
]);
Ka.it("Persistindo o empate, será assegurada preferência, sucessivamente, aos bens e serviços produzidos ou prestados por: empresas estabelecidas no território do Estado do órgão licitante; empresas brasileiras; empresas que invistam em pesquisa e no desenvolvimento de tecnologia no País; e empresas que comprovem a prática de mitigação, nos termos da Lei 12.187/2009.");
Ka.it(ra ? "Encerrada a etapa de envio de lances, o agente de contratação / comissão poderá negociar condições mais vantajosas com o primeiro colocado se a proposta permanecer acima do preço máximo definido pela Administração. " + C : "Encerrada a etapa de envio de lances, na hipótese de a proposta do primeiro colocado permanecer acima do preço máximo ou inferior ao desconto definido para a contratação, o agente de contratação / comissão poderá negociar condições mais vantajosas, após definido o resultado do julgamento.");
Ka.it("A negociação poderá ser feita com os demais licitantes, segundo a ordem de classificação inicialmente estabelecida, quando o primeiro colocado, mesmo após a negociação, for desclassificado em razão de sua proposta permanecer acima do preço máximo definido pela Administração. A negociação será realizada por meio do sistema, podendo ser acompanhada pelos demais licitantes, e o resultado será divulgado a todos e anexado aos autos do processo licitatório.");
Ka.it("O agente de contratação / comissão solicitará ao licitante mais bem classificado que, no prazo de 2 (duas) horas, envie a proposta adequada ao último lance ofertado após a negociação, acompanhada, se for o caso, dos documentos complementares necessários à confirmação daqueles exigidos neste Edital e já apresentados. É facultado prorrogar o prazo, a partir de solicitação fundamentada feita no chat pelo licitante, antes de findo o prazo. Após a negociação do preço, iniciar-se-á a fase de aceitação e julgamento da proposta.");
Ka.sec("Da fase de julgamento");
Ka.it("Encerrada a etapa de negociação, o agente de contratação / comissão verificará se o licitante provisoriamente classificado em primeiro lugar atende às condições de participação no certame, conforme o art. 14 da Lei 14.133/2021, a legislação correlata e o item " + Ka.r("vedacoes") + " do edital, especialmente quanto à existência de sanção que impeça a participação ou a futura contratação, mediante consulta aos seguintes cadastros:");
Ka.al([Fa + ";", "Cadastro Nacional de Empresas Inidôneas e Suspensas (CEIS), mantido pela Controladoria-Geral da União (https://www.portaltransparencia.gov.br/sancoes/ceis); e", "Cadastro Nacional de Empresas Punidas (CNEP), mantido pela Controladoria-Geral da União (https://www.portaltransparencia.gov.br/sancoes/cnep)."]);
Ka.it("A consulta aos cadastros será realizada em nome da empresa licitante e também de seu sócio majoritário, por força da vedação do art. 12 da Lei 8.429/1992. Constatada a existência de sanção, o licitante será reputado inabilitado, por falta de condição de participação.");
Ka.it("Na hipótese de inversão das fases de habilitação e julgamento, caso atendidas as condições de participação, será iniciado o procedimento de habilitação.");
if (va === true) Ka.it("Caso o licitante provisoriamente classificado em primeiro lugar tenha se utilizado de tratamento favorecido às ME/EPP, o agente de contratação / comissão verificará se faz jus ao benefício, em conformidade com os itens " + Ka.r("tratamento") + " e " + Ka.r("declme") + " deste edital.");
Ka.it("Verificadas as condições de participação, o agente de contratação / comissão examinará a proposta classificada em primeiro lugar quanto à adequação ao objeto e à compatibilidade do preço em relação ao máximo estipulado para contratação neste Edital e em seus anexos. " + (ra ? C : ""), "aceitabilidade");
Ka.it("Será desclassificada a proposta vencedora que:");
Ka.al(["contiver vícios insanáveis;", "não obedecer às especificações técnicas contidas no projeto básico / termo de referência;", "apresentar preços inexequíveis ou permanecerem acima do preço máximo definido para a contratação;", "não tiverem sua exequibilidade demonstrada, quando exigido pela Administração;", "apresentar desconformidade com quaisquer outras exigências deste Edital ou seus anexos, desde que insanável."]);
Ka.it("No caso de bens e serviços em geral, é indício de inexequibilidade das propostas valores inferiores a 50% do valor orçado pela Administração, que só será considerada após diligência do agente de contratação / comissão, que comprove que o custo do licitante ultrapassa o valor da proposta e que inexistem custos de oportunidade capazes de justificar o vulto da oferta.");
Ka.it("Em contratação de serviços de engenharia, além do acima, a análise de exequibilidade e sobrepreço considerará o seguinte:");
if (Ga === null) Ka.al([h("regime de execução (define como se caracteriza o sobrepreço)")]);
else if (Ga) Ka.al(["no regime de execução " + f(ua) + ", a caracterização do sobrepreço se dará pela superação do valor global estimado;"]);
else Ka.al(["no regime de empreitada por preço unitário, a caracterização do sobrepreço se dará pela superação do valor global estimado e pela superação de custo unitário tido como relevante, conforme a planilha anexa ao edital;"]);
var Ma = Aa ? l(Aa.inexequivelAbaixoPct, 0) : null, Na = Aa ? l(Aa.garantiaAdicionalAbaixoPct, 0) : null;
Ka.al([Aa ? "serão consideradas inexequíveis as propostas cujos valores forem inferiores a " + Ma + "% do valor orçado pela Administração, independentemente do regime de execução (art. 59);" : h("exequibilidade (percentuais do art. 59)"),
Aa ? "será exigida garantia adicional do licitante vencedor cuja proposta for inferior a " + Na + "% do valor orçado pela Administração, equivalente à diferença entre este último e o valor da proposta, sem prejuízo das demais garantias exigíveis de acordo com a Lei." : h("garantia adicional (percentual do art. 59)")]);
Ka.it("Se houver indícios de inexequibilidade da proposta de preço, ou em caso da necessidade de esclarecimentos complementares, poderão ser efetuadas diligências, para que a empresa comprove a exequibilidade da proposta.");
Ka.it("O licitante classificado em primeiro lugar será convocado para apresentar, por meio eletrônico, a planilha com a indicação dos quantitativos e dos custos unitários, seguindo o modelo elaborado pela Administração, com detalhamento das Bonificações e Despesas Indiretas (BDI) e dos Encargos Sociais (ES), com os respectivos valores adequados ao valor final da sua proposta, sob pena de não aceitação da proposta. Nos regimes de preço global, empreitada integral, contratação semi-integrada e contratação integrada, a utilização dos preços unitários é admitida exclusivamente para eventuais adequações indispensáveis no cronograma físico-financeiro e para balizar excepcional aditamento posterior do contrato.");
Ka.it("Erros no preenchimento da planilha não constituem motivo para a desclassificação da proposta. A planilha poderá ser ajustada pelo fornecedor, no prazo indicado pelo sistema, desde que não haja majoração do preço e que se comprove que este é o bastante para arcar com todos os custos da contratação; o ajuste limita-se a sanar erros ou falhas que não alterem a substância das propostas. Considera-se erro passível de correção a indicação de recolhimento de impostos e contribuições na forma do Simples Nacional, quando não cabível esse regime.");
Ka.it("Para fins de análise da proposta quanto ao cumprimento das especificações do objeto, poderá ser colhida a manifestação escrita do setor requisitante ou da área especializada no objeto.");
if (ya === true) {
Ka.it("O projeto básico / termo de referência exige a apresentação de amostra: o licitante classificado em primeiro lugar deverá apresentá-la, sob pena de não aceitação da proposta. Por mensagem no sistema será divulgado o local e horário do procedimento de avaliação das amostras, cuja presença é facultada a todos os interessados, incluindo os demais licitantes, e os resultados também serão divulgados por mensagem no sistema.");
Ka.it("No caso de não haver entrega da amostra ou ocorrer atraso, sem justificativa aceita pelo agente de contratação / comissão, ou havendo entrega de amostra fora das especificações previstas neste Edital, a proposta do licitante será recusada. Se a amostra do primeiro classificado não for aceita, analisar-se-á a aceitabilidade da proposta do segundo classificado e, assim, sucessivamente, até a verificação de uma que atenda às especificações.");
} else if (ya === null) Ka.it(h("amostra ou prova de conceito (sim/não)"));
Ka.sec("Da fase de habilitação");
Ka.it("Os documentos previstos no projeto básico / termo de referência, necessários e suficientes para demonstrar a capacidade do licitante de realizar o objeto da licitação, serão exigidos para fins de habilitação, nos termos dos arts. 62 a 70 da Lei 14.133/2021.");
Ka.it("A documentação exigida para fins de habilitação jurídica, fiscal, social e trabalhista e econômico-financeira poderá ser substituída pelo registro cadastral no " + Fa + ", ou por registro cadastral emitido por órgão ou entidade pública, desde que o registro tenha sido feito em obediência ao disposto na Lei 14.133/2021.");
Ka.it("Quando permitida a participação de empresas estrangeiras que não funcionem no País, as exigências de habilitação serão atendidas mediante documentos equivalentes, inicialmente apresentados em tradução livre; sendo vencedora, para fins de assinatura do contrato, os documentos serão traduzidos por tradutor juramentado no País e apostilados, ou consularizados pelos respectivos consulados ou embaixadas.");
if (wa === true) Ka.it("Na participação de consórcio, a habilitação técnica será feita por meio do somatório dos quantitativos de cada consorciado e, para a econômico-financeira, o somatório dos valores de cada consorciado, com o acréscimo indicado no item " + Ka.r("vedacoes") + " quando aplicável.");
Ka.it("Os documentos exigidos para fins de habilitação poderão ser apresentados em original ou por cópia autenticada, ou por meio digital admitido pelo sistema. Somente haverá a necessidade de comprovação do preenchimento de requisitos mediante apresentação dos documentos originais não digitais quando houver dúvida em relação à integridade do documento digital ou quando a lei expressamente o exigir.");
Ka.it("Será verificado se o licitante apresentou declaração de que atende aos requisitos de habilitação, e o declarante responderá pela veracidade das informações prestadas, na forma da lei (art. 63, I). Será verificado também, sob pena de inabilitação, que apresentou no sistema a declaração de que cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, e, sob pena de desclassificação, a declaração de que suas propostas econômicas compreendem a integralidade dos custos para atendimento dos direitos trabalhistas.");
if (xa === true) {
Ka.it("Considerando que, nesta contratação, a avaliação prévia do local de execução é imprescindível para o conhecimento pleno das condições e peculiaridades do objeto, o licitante deve atestar, sob pena de inabilitação, que conhece o local e as condições de realização do serviço, assegurado a ele o direito de realização de vistoria prévia (art. 63, §2º).");
Ka.it("O licitante que optar por realizar vistoria prévia terá disponibilizado pela Administração data e horário exclusivos, a ser agendado por " + M(na, "visitaAgendamento") + ", de modo que seu agendamento não coincida com o de outros licitantes. Caso opte por não realizar vistoria, poderá substituir a declaração exigida por declaração formal assinada pelo seu responsável técnico acerca do conhecimento pleno das condições e peculiaridades da contratação.");
} else if (xa === null) Ka.it(h("visita técnica (sim/não)"));
Ka.it("A habilitação será verificada por meio do " + Fa + ", nos documentos por ele abrangidos. É de responsabilidade do licitante conferir a exatidão dos seus dados cadastrais e mantê-los atualizados, sob pena de desclassificação no momento da habilitação. A verificação, pelo agente de contratação / comissão, em sítios eletrônicos oficiais de órgãos e entidades emissores de certidões constitui meio legal de prova.");
Ka.it("Os documentos exigidos para habilitação que não estejam contemplados no " + Fa + " serão enviados por meio do sistema, em formato digital, no prazo de, no mínimo, duas horas, prorrogável por igual período, contado da solicitação do agente de contratação / comissão. A verificação ou a exigência dos documentos somente será feita em relação ao licitante vencedor. Os documentos de regularidade fiscal somente serão exigidos em momento posterior ao julgamento das propostas e apenas do licitante mais bem classificado. Quando a fase de habilitação anteceder as fases de apresentação de propostas e lances e de julgamento, a verificação ou exigência ocorrerá em relação a todos os licitantes.");
Ka.it("Após a entrega dos documentos para habilitação, não será permitida a substituição ou a apresentação de novos documentos, salvo em sede de diligência (art. 64), para complementação de informações acerca dos documentos já apresentados, desde que necessária para apurar fatos existentes à época da abertura do certame, e para atualização de documentos cuja validade tenha expirado após a data de recebimento das propostas.");
Ka.it("Na análise dos documentos de habilitação, a comissão poderá sanar erros ou falhas que não alterem a substância dos documentos e sua validade jurídica, mediante decisão fundamentada, registrada em ata e acessível a todos, atribuindo-lhes eficácia para fins de habilitação e classificação.");
Ka.it("Na hipótese de o licitante não atender às exigências para habilitação, o agente de contratação / comissão examinará a proposta subsequente e assim sucessivamente, na ordem de classificação, até a apuração de uma proposta que atenda ao presente edital. Somente serão disponibilizados para acesso público os documentos de habilitação do licitante cuja proposta atenda ao edital, após concluídos os procedimentos.");
if (va === true) Ka.it("A comprovação de regularidade fiscal e trabalhista das microempresas e empresas de pequeno porte somente será exigida para efeito de contratação, e não como condição para participação na licitação.");
Ka.it("Quando a fase de habilitação anteceder a de julgamento e já tiver sido encerrada, não caberá exclusão de licitante por motivo relacionado à habilitação, salvo em razão de fatos supervenientes ou só conhecidos após o julgamento.");
Ka.sec("Dos recursos");
Ka.it("A interposição de recurso referente ao julgamento das propostas, à habilitação ou inabilitação de licitantes, à anulação ou revogação da licitação, observará o disposto no art. 165 da Lei 14.133/2021.");
Ka.it("O prazo recursal é de " + (Ba ? l(Ba.diasUteis, 0) + " dias úteis" : h("prazo de recurso")) + ", contados da data de intimação ou de lavratura da ata.");
Ka.it("Quando o recurso impugnar o julgamento das propostas ou o ato de habilitação ou inabilitação do licitante: a intenção de recorrer deverá ser manifestada imediatamente, sob pena de preclusão, e o prazo para a manifestação da intenção de recorrer não será inferior a 10 minutos; o prazo para apresentação das razões recursais será iniciado na data de intimação ou de lavratura da ata de habilitação ou inabilitação; na hipótese de adoção da inversão de fases (art. 17, §1º), o prazo para apresentação das razões recursais será iniciado na data de intimação da ata de julgamento.");
Ka.it("Os recursos deverão ser encaminhados em campo próprio do sistema e dirigidos à autoridade que tiver editado o ato ou proferido a decisão recorrida, a qual poderá reconsiderar sua decisão no prazo de 3 dias úteis ou, nesse mesmo prazo, encaminhar o recurso à autoridade superior, que deverá proferir sua decisão no prazo de 10 dias úteis, contado do recebimento dos autos. Os recursos interpostos fora do prazo não serão conhecidos.");
Ka.it("O prazo para apresentação de contrarrazões pelos demais licitantes será de 3 dias úteis, contados da data da intimação pessoal ou da divulgação da interposição do recurso, assegurada a vista imediata dos elementos indispensáveis à defesa de seus interesses.");
Ka.it("O recurso e o pedido de reconsideração terão efeito suspensivo do ato ou da decisão recorrida até que sobrevenha decisão final da autoridade competente. O acolhimento do recurso invalida tão somente os atos insuscetíveis de aproveitamento.");
Ka.it("Os autos do processo permanecerão com vista franqueada aos interessados no sítio eletrônico " + j(pa.portal, "portal ou plataforma eletrônica da licitação") + ".");
Ka.sec("Das infrações administrativas e sanções");
Ka.it("Comete infração administrativa, nos termos da lei, o licitante que, com dolo ou culpa:", "infracoes");
Ka.al([
"deixar de entregar a documentação exigida para o certame ou não entregar qualquer documento que tenha sido solicitado pelo agente de contratação / comissão durante o certame;",
"salvo em decorrência de fato superveniente devidamente justificado, não mantiver a proposta, em especial quando não enviar a proposta adequada ao último lance ofertado ou após a negociação, recusar-se a enviar o detalhamento da proposta quando exigível, pedir para ser desclassificado quando encerrada a etapa competitiva, deixar de apresentar amostra ou apresentar proposta ou amostra em desacordo com as especificações do edital;",
"não celebrar o contrato ou não entregar a documentação exigida para a contratação, quando convocado dentro do prazo de validade de sua proposta;",
"recusar-se, sem justificativa, a assinar o contrato, ou a aceitar ou retirar o instrumento equivalente no prazo estabelecido pela Administração;",
"apresentar declaração ou documentação falsa exigida para o certame ou prestar declaração falsa durante a licitação;",
"fraudar a licitação;",
"comportar-se de modo inidôneo ou cometer fraude de qualquer natureza, em especial quando induzir deliberadamente a erro no julgamento, apresentar amostra falsificada ou deteriorada ou praticar atos ilícitos com vistas a frustrar os objetivos da licitação;",
"praticar ato lesivo previsto no art. 5º da Lei 12.846/2013."
]);
Ka.it("Com fulcro na Lei 14.133/2021, a Administração poderá, garantida a prévia defesa, aplicar aos licitantes e/ou adjudicatários as seguintes sanções, sem prejuízo das responsabilidades civil e criminal: advertência; multa; impedimento de licitar e contratar; e declaração de inidoneidade para licitar ou contratar, enquanto perdurarem os motivos determinantes da punição ou até que seja promovida sua reabilitação perante a própria autoridade que aplicou a penalidade.");
Ka.it("Na aplicação das sanções serão considerados a natureza e a gravidade da infração cometida, as peculiaridades do caso concreto, as circunstâncias agravantes ou atenuantes, os danos que dela provierem para a Administração Pública e a implantação ou o aperfeiçoamento de programa de integridade, conforme normas e orientações dos órgãos de controle.");
Ka.it("A multa será recolhida em percentual de 0,5% a 30% incidente sobre o valor do contrato licitado, no prazo fixado na comunicação oficial. Para as infrações das alíneas a, b e c do item " + Ka.r("infracoes") + ", a multa será de 0,5% a 15% do valor do contrato licitado; para as das alíneas d a h, de 15% a 30%.");
Ka.it("As sanções de advertência, impedimento de licitar e contratar e declaração de inidoneidade poderão ser aplicadas, cumulativamente ou não, à penalidade de multa. Na aplicação da multa será facultada a defesa do interessado no prazo de 15 dias úteis, contado da data de sua intimação.");
Ka.it("A sanção de impedimento de licitar e contratar será aplicada ao responsável em decorrência das infrações das alíneas a, b e c, quando não se justificar a imposição de penalidade mais grave, e impedirá o responsável de licitar e contratar no âmbito da Administração Pública direta e indireta do ente federativo a qual pertencer o órgão, pelo prazo máximo de 3 anos.");
Ka.it("Poderá ser aplicada a sanção de declaração de inidoneidade em decorrência das infrações das alíneas d a h, bem como das alíneas a, b e c que justifiquem a imposição de penalidade mais grave que o impedimento, cuja duração observará o prazo do art. 156, §5º, da Lei 14.133/2021.");
Ka.it("A recusa injustificada do adjudicatário em assinar o contrato, ou em aceitar ou retirar o instrumento equivalente no prazo estabelecido pela Administração, caracterizará o descumprimento total da obrigação assumida e o sujeitará às penalidades e à imediata perda da garantia de proposta em favor do órgão promotor da licitação.");
Ka.it("A apuração de responsabilidade relacionada às sanções de impedimento de licitar e contratar e de declaração de inidoneidade demandará a instauração de processo de responsabilização conduzido por comissão composta por 2 ou mais servidores estáveis, que avaliará fatos e circunstâncias conhecidos e intimará o licitante ou o adjudicatário para, no prazo de 15 dias úteis, contado da data de sua intimação, apresentar defesa escrita e especificar as provas que pretenda produzir.");
Ka.it("Caberá recurso no prazo de 15 dias úteis da aplicação das sanções de advertência, multa e impedimento de licitar e contratar, contado da data da intimação, dirigido à autoridade que tiver proferido a decisão recorrida, que, se não a reconsiderar no prazo de 5 dias úteis, encaminhará o recurso com sua motivação à autoridade superior, que deverá decidir no prazo máximo de 20 dias úteis, contado do recebimento dos autos. Caberá pedido de reconsideração da declaração de inidoneidade no prazo de 15 dias úteis, decidido no prazo máximo de 20 dias úteis. O recurso e o pedido de reconsideração terão efeito suspensivo.");
Ka.it("A aplicação das sanções previstas neste edital não exclui, em hipótese alguma, a obrigação de reparação integral dos danos causados." + (e(pa.sancoes) ? "" : " Regime complementar do órgão: " + g(pa.sancoes)));
Ka.sec("Da impugnação ao edital e do pedido de esclarecimento");
Ka.it("Qualquer pessoa é parte legítima para impugnar este Edital por irregularidade na aplicação da Lei 14.133/2021, devendo protocolar o pedido até 3 (três) dias úteis antes da data da abertura do certame.");
Ka.it("A resposta à impugnação ou ao pedido de esclarecimento será divulgada em sítio eletrônico oficial no prazo de até 3 (três) dias úteis, limitado ao último dia útil anterior à data da abertura do certame.");
Ka.it("A impugnação e o pedido de esclarecimento poderão ser realizados por forma eletrônica, pelo seguinte meio: " + j(pa.emailImpugnacao, "e-mail institucional para impugnações e pedidos de esclarecimento") + ".");
Ka.it("As impugnações e pedidos de esclarecimentos não suspendem os prazos previstos no certame. A concessão de efeito suspensivo à impugnação é medida excepcional e deverá ser motivada pelo agente de contratação, nos autos do processo de licitação. Acolhida a impugnação, será definida e publicada nova data para a realização do certame.");
Ka.sec("Das disposições gerais");
Ka.it("Será divulgada ata da sessão pública no sistema eletrônico.");
Ka.it("Não havendo expediente ou ocorrendo qualquer fato superveniente que impeça a realização do certame na data marcada, a sessão será automaticamente transferida para o primeiro dia útil subsequente, no mesmo horário anteriormente estabelecido, desde que não haja comunicação em contrário, pelo agente de contratação / comissão.");
Ka.it("Todas as referências de tempo no Edital, no aviso e durante a sessão pública observarão o horário de Brasília - DF.");
Ka.it("A homologação do resultado desta licitação não implicará direito à contratação.");
Ka.it("As normas disciplinadoras da licitação serão sempre interpretadas em favor da ampliação da disputa entre os interessados, desde que não comprometam o interesse da Administração, o princípio da isonomia, a finalidade e a segurança da contratação.");
Ka.it("Os licitantes assumem todos os custos de preparação e apresentação de suas propostas e a Administração não será, em nenhum caso, responsável por esses custos, independentemente da condução ou do resultado do processo licitatório.");
Ka.it("Na contagem dos prazos estabelecidos neste Edital e seus Anexos, excluir-se-á o dia do início e incluir-se-á o do vencimento. Só se iniciam e vencem os prazos em dias de expediente na Administração.");
Ka.it("O desatendimento de exigências formais não essenciais não importará o afastamento do licitante, desde que seja possível o aproveitamento do ato, observados os princípios da isonomia e do interesse público.");
Ka.it("Em caso de divergência entre disposições deste Edital e de seus anexos ou demais peças que compõem o processo, prevalecerão as deste Edital.");
if (Ca) Ka.it("A contratação é custeada com recursos da União, por meio de " + M(na, "instrumentoRepasse") + ", e se sujeita às normas do concedente, à fiscalização dos órgãos de controle federais e às demais condições do instrumento de transferência.");
Ka.it("O Edital e seus anexos estão disponíveis, na íntegra, no Portal Nacional de Contratações Públicas (PNCP) e no endereço eletrônico " + j(pa.portal, "portal ou plataforma eletrônica da licitação") + ".");
Ka.it("Integram este Edital, para todos os fins e efeitos, os seguintes anexos:");
Ka.raw(v(["Anexo I — Termo de referência / projeto básico (com o Estudo Técnico Preliminar, como apêndice)", "Anexo II — Planilha orçamentária" + (ra ? " (sem preços, enquanto o orçamento é sigiloso)" : "") + ", composições de custos, BDI e encargos sociais", "Anexo III — Cronograma físico-financeiro", "Anexo IV — Projetos e memoriais descritivos", "Anexo V — Matriz de riscos", "Anexo VI — Minuta do contrato", "Anexo VII — Modelos de declaração e de proposta"]));
});
return Ia + u(j(((oa && oa.orgao) || {}).nome, "nome do órgão") + ", " + (oa && oa.hoje ? k(oa.hoje) : h("data"))) + x("Agente de contratação / presidente da comissão") + x("Autoridade competente");
}
function V(na, oa) {
var pa = b.indiceReajusteSugerido(na && na.tipoObjeto), qa = ' <b>[sugerido — confira]</b>';
var ra = !!(na && na.passos && na.passos.parametros && na.passos.parametros.conferido);
if (e(oa && oa.indice)) return pa ? f(pa.indice) + qa : h("índice de reajuste");
return f(oa.indice) + (pa && pa.indice === oa.indice && !ra ? qa : "");
}
var W = ' <b>[conferir com o jurídico]</b>';
function X(na, oa) {
var pa = na.edital || {}, qa = na.tr || {}, ra = !B(na, "valorEstimado");
var sa = y(na, "subcontratacao"), ta = y(na, "garantia_contrato"), ua = y(na, "aditivo_teto"), va = y(na, "reajuste"), wa = y(na, "regime_execucao");
var xa = d(na.riscos), ya = P(na);
var za = q(na, oa, "Minuta de contrato", null);
za += u("Contrato administrativo nº ____/____ (numeração atribuída pelo órgão na assinatura). Cláusulas necessárias: Lei 14.133/2021, art. 92. Estrutura do modelo de termo de contrato de obras e serviços comuns de engenharia da AGU/SEGES, adaptada ao município. Marcação «[conferir com o jurídico]»: redação que não consta do modelo de referência.");
za += O(function (Aa) {
Aa.sec("Das partes");
Aa.it("Contratante: " + j(((oa && oa.orgao) || {}).nome, "nome do órgão") + (na.secretaria ? ", por intermédio de " + f(na.secretaria) : "") + ", com sede em " + j(pa.enderecoOrgao, "endereço do órgão (sede)") + ", neste ato representado por " + j(pa.representante, "nome, cargo e ato de nomeação do representante do contratante") + ".");
Aa.it("Contratada: a licitante vencedora, qualificada na ata de julgamento e na assinatura do contrato.");
Aa.sec("Do objeto (art. 92, I e II)");
Aa.it("O objeto do presente instrumento é a contratação de empresa especializada para a execução de " + i(na.objeto, "objeto do contrato") + ", nas condições estabelecidas no Termo de Referência.");
Aa.it("Vinculam esta contratação, independentemente de transcrição: o Termo de Referência; o Edital da licitação; a proposta do contratado; e eventuais anexos dos documentos supracitados.");
Aa.it("O regime de execução é o de " + A(na, "regime_execucao", "regime de execução") + " (art. 92, IV; art. 46).");
Aa.sec("Da vigência e da prorrogação (art. 92, VII)");
Aa.it("O prazo de vigência da contratação é de " + j(pa.vigencia, "prazo de vigência e prazo de execução, em meses ou dias") + ", contados da assinatura do contrato, na forma do art. 105 da Lei 14.133/2021.");
Aa.it("O prazo de vigência será automaticamente prorrogado, independentemente de termo aditivo, quando o objeto não for concluído no período firmado acima, ressalvadas as providências cabíveis no caso de culpa do contratado, previstas neste instrumento.");
Aa.sec("Dos modelos de execução e gestão contratuais (art. 92, IV, VII e XVIII)");
Aa.it("O regime de execução contratual, os modelos de gestão e de execução, assim como os prazos e condições de conclusão, entrega, observação e recebimento do objeto, constam no Termo de Referência, anexo a este contrato. A execução terá início em " + M(na, "inicioExecucao") + ", e o recebimento seguirá os prazos de " + M(na, "prazoRecProvisorio") + " dias (provisório) e " + M(na, "prazoRecDefinitivo") + " dias (definitivo) do Termo de Referência. Fiscalização e gestão: " + i(qa.gestao, "fiscal e gestor do contrato") + ".");
Aa.sec("Da matriz de riscos (art. 92, IX; art. 22)");
if (!xa.length) Aa.it(h("riscos da contratação (use a biblioteca do tipo de objeto)"));
else {
[["contratante", "Constituem riscos a serem suportados pelo contratante:"], ["contratada", "Constituem riscos a serem suportados pelo contratado:"], ["compartilhado", "Constituem riscos a serem compartilhados pelas partes:"]].forEach(function (Da) {
var Ea = xa.filter(function (Fa) { return Fa.alocacao === Da[0]; });
if (Ea.length) { Aa.it(Da[1]); Aa.al(Ea.map(function (Fa) { return f(Fa.descricao) + ";"; })); }
});
var Ba = xa.filter(function (Da) { return !Da.alocacao; });
if (Ba.length) Aa.it(h("alocação de cada risco: " + Ba.map(function (Da) { return Da.descricao; }).join("; ")));
Aa.it("O detalhamento (causa, impacto, ações preventivas e de contingência) consta do anexo «Mapa e matriz de riscos»." + W);
}
Aa.sec("Da subcontratação");
if (sa === null) Aa.it(h("subcontratação (sim/não)"));
else if (sa === false) Aa.it("Não será admitida a subcontratação do objeto contratual.");
else {
Aa.it("É permitida a subcontratação parcial do objeto, até o limite de " + M(na, "subcontratacaoLimite") + " do valor total do contrato, vedada a subcontratação completa ou da parcela principal da obrigação.");
Aa.it("Em qualquer hipótese de subcontratação, permanece a responsabilidade integral do contratado pela perfeita execução contratual, cabendo-lhe realizar a supervisão e coordenação das atividades do subcontratado, bem como responder perante o contratante pelo rigoroso cumprimento das obrigações correspondentes ao objeto da subcontratação.");
Aa.it("A subcontratação depende de autorização prévia do contratante, a quem incumbe avaliar se o subcontratado cumpre os requisitos de qualificação técnica necessários, mediante documentação apresentada pelo contratado e juntada aos autos.");
Aa.it("É vedada a subcontratação de pessoa física ou jurídica, se aquela ou os dirigentes desta mantiverem vínculo de natureza técnica, comercial, econômica, financeira, trabalhista ou civil com dirigente do órgão contratante ou com agente público que desempenhe função na contratação ou atue na fiscalização ou na gestão do contrato, ou se deles forem cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau.");
}
Aa.sec("Do preço (art. 92, V)");
Aa.it("O valor total da contratação é o da proposta vencedora, aceita pela Administração e registrada na ata de julgamento." + (ra ? " O orçamento estimado é sigiloso até o julgamento (art. 24)." : ""));
Aa.it("No valor estão incluídas todas as despesas ordinárias diretas e indiretas decorrentes da execução do objeto, inclusive tributos e/ou impostos, encargos sociais, trabalhistas, previdenciários, fiscais e comerciais incidentes, taxa de administração, frete, seguro e outros necessários ao cumprimento integral do objeto da contratação.");
Aa.it(wa !== null && !R.test(wa) ? "O valor é meramente estimativo, de forma que os pagamentos devidos ao contratado dependerão dos quantitativos efetivamente executados (empreitada por preço unitário)." : "Os pagamentos dependerão da medição dos serviços efetivamente executados, conforme o cronograma físico-financeiro." + W);
Aa.sec("Da medição, da liquidação e do pagamento (art. 92, V e VI)");
Aa.it("Medição: " + j(qa.medicao, "critério de medição") + ". O prazo de liquidação é de " + M(na, "prazoLiquidacao") + " dias úteis, contados do recebimento da nota fiscal ou documento de cobrança equivalente.");
Aa.it("Pagamento: " + j(qa.pagamento, "condições e prazo de pagamento") + ". No caso de atraso pelo Contratante, os valores devidos serão atualizados monetariamente pelo índice " + M(na, "indiceAtraso") + ". As demais condições constam do Termo de Referência, anexo a este contrato.");
Aa.sec("Do reajuste (art. 92, V)");
if (va === null) va = { indice: null, dataBase: null };
{
Aa.it("Os preços inicialmente contratados são fixos e irreajustáveis no prazo de um ano contado da data-base " + j(k(va.dataBase), "data-base do orçamento estimado") + " (art. 25, §7º).");
Aa.it("Após o interregno de um ano, e independentemente de pedido do contratado, os preços iniciais serão reajustados, mediante a aplicação, pelo contratante, do índice " + V(na, va) + ", exclusivamente para as obrigações iniciadas e concluídas após a ocorrência da anualidade. Nos reajustes subsequentes ao primeiro, o interregno mínimo de um ano será contado a partir dos efeitos financeiros do último reajuste.");
Aa.it("No caso de atraso ou não divulgação do índice, o contratante pagará a importância calculada pela última variação conhecida, liquidando a diferença tão logo seja divulgado o índice definitivo. O contratado apresentará memória de cálculo do reajustamento. Extinto o índice, será adotado o que vier a ser determinado pela legislação; na ausência de previsão legal, as partes elegerão novo índice oficial, por termo aditivo. O reajuste será realizado por apostilamento.");
}
Aa.sec("Das obrigações do contratante (art. 92, X, XI e XIV)");
Aa.it("São obrigações do Contratante: exigir o cumprimento de todas as obrigações assumidas pelo Contratado, de acordo com o contrato e seus anexos; receber o objeto no prazo e condições estabelecidos no Termo de Referência; notificar o Contratado, por escrito, de imperfeições, falhas, vícios, defeitos ou irregularidades constatadas, fixando prazo para a correção; acompanhar e fiscalizar a execução do contrato; comunicar a empresa para emissão de nota fiscal quanto à parcela incontroversa da execução, quando houver controvérsia sobre dimensão, qualidade e quantidade (art. 143); efetuar o pagamento no prazo, forma e condições estabelecidos; aplicar ao Contratado as sanções previstas na lei e neste contrato; fornecer por escrito as informações necessárias ao desenvolvimento dos serviços; realizar avaliações periódicas da qualidade dos serviços, após seu recebimento; comunicar o Contratado na hipótese de posterior alteração do projeto pelo Contratante (art. 93, §2º); e notificar os emitentes das garantias quanto ao início de processo administrativo para apuração de descumprimento de cláusulas contratuais (art. 137, §4º).");
Aa.it("O Contratante emitirá decisão explícita sobre todas as solicitações e reclamações relacionadas à execução do contrato, ressalvados os requerimentos manifestamente impertinentes, meramente protelatórios ou de nenhum interesse para a boa execução do ajuste, e responderá aos pedidos de repactuação no prazo de " + M(na, "prazoRepactuacao") + " e de reestabelecimento do equilíbrio econômico-financeiro no prazo de " + M(na, "prazoReequilibrio") + ".");
Aa.it("Previamente à expedição da ordem de serviço, o Contratante verificará pendências, liberará áreas e adotará as providências cabíveis para a regularidade do início da execução, e exigirá do Contratado, como condição para o recebimento definitivo, quando for o caso: o projeto «as built»; a comprovação das ligações definitivas de energia, água, telefone e gás; o laudo de vistoria do corpo de bombeiros; o alvará de funcionamento; a carta «habite-se»; a licença ambiental de operação, quando cabível; e a certidão negativa de débitos previdenciários específica para o registro da obra no Cartório de Registro de Imóveis.");
Aa.it("O Contratante não responderá por quaisquer compromissos assumidos pelo Contratado com terceiros, ainda que vinculados à execução do contrato, nem por dano causado a terceiros em decorrência de ato do Contratado, de seus empregados, prepostos ou subordinados.");
Aa.sec("Das obrigações do contratado (art. 92, XIV, XVI e XVII)");
Aa.it("O Contratado deve cumprir todas as obrigações constantes deste contrato e de seus anexos, assumindo como exclusivamente seus os riscos e as despesas decorrentes da boa e perfeita execução do objeto, observando ainda: manter preposto aceito pela Administração no local do serviço; atender às determinações regulares do fiscal do contrato ou autoridade superior (art. 137, II); alocar os empregados necessários, com habilitação adequada, fornecendo materiais, equipamentos, ferramentas e utensílios, cuja quantidade, qualidade e tecnologia atendam às recomendações de boa técnica e à legislação de regência; reparar, corrigir, remover, reconstruir ou substituir, às suas expensas, no prazo fixado pelo fiscal, os serviços com vícios, defeitos ou incorreções; e responsabilizar-se pelos vícios e danos decorrentes da execução do objeto, de acordo com o Código de Defesa do Consumidor (Lei 8.078/1990), sem que a fiscalização reduza essa responsabilidade, ficando o Contratante autorizado a descontar dos pagamentos devidos ou da garantia o valor correspondente aos danos sofridos.");
Aa.it("O Contratado deve ainda: comunicar ao Contratante, assim que tiver ciência, a impossibilidade de realização ou finalização do serviço no prazo; não contratar, durante a vigência do contrato, cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, de dirigente do contratante ou do fiscal ou gestor do contrato (art. 48, parágrafo único); responsabilizar-se pelas obrigações trabalhistas, sociais, previdenciárias, tributárias e as demais previstas em legislação específica, cuja inadimplência não transfere a responsabilidade ao Contratante; comunicar ao fiscal, em 24 horas, qualquer ocorrência anormal ou acidente no local dos serviços; garantir o acesso, a qualquer tempo, aos locais e documentos relativos à execução; paralisar, por determinação do Contratante, qualquer atividade que não esteja sendo executada de acordo com a boa técnica ou que ponha em risco pessoas ou bens de terceiros; promover a guarda e a vigilância de materiais e ferramentas durante a vigência do contrato; manter limpo o local dos serviços e nas melhores condições de segurança, higiene e disciplina; e submeter previamente ao Contratante, por escrito, mudanças nos métodos executivos que fujam às especificações do memorial descritivo.");
Aa.it("O Contratado manterá, durante toda a vigência do contrato, em compatibilidade com as obrigações assumidas, todas as condições exigidas para habilitação na licitação (art. 92, XVI); quando não for possível a verificação da regularidade no " + ya + ", entregará ao fiscal, até o dia trinta do mês seguinte ao da prestação dos serviços, a prova de regularidade relativa à Seguridade Social, a certidão conjunta relativa aos tributos federais e à Dívida Ativa da União, as certidões de regularidade perante a Fazenda Municipal, o Certificado de Regularidade do FGTS e a Certidão Negativa de Débitos Trabalhistas.");
Aa.it("O Contratado cumprirá, durante todo o período de execução do contrato, a reserva de cargos prevista em lei para pessoa com deficiência, para reabilitado da Previdência Social ou para aprendiz (art. 116; art. 92, XVII), e a comprovará no prazo fixado pelo fiscal do contrato, com a indicação dos empregados que preencheram as vagas (art. 116, parágrafo único).");
Aa.it("O Contratado deve, também: não permitir a utilização de trabalho do menor de dezesseis anos, exceto na condição de aprendiz para os maiores de quatorze, nem de menor de dezoito anos em trabalho noturno, perigoso ou insalubre; guardar sigilo sobre as informações obtidas em decorrência do contrato; arcar com o ônus de eventual equívoco no dimensionamento dos quantitativos de sua proposta, exceto nos eventos do art. 124, II, d; estar registrado no conselho profissional competente, em plena validade; obter as licenças e autorizações exigíveis, na forma da legislação aplicável; elaborar o Diário de Obra, com as informações diárias do andamento do empreendimento; observar a gestão dos resíduos da construção civil nos termos da Resolução CONAMA 307/2002, dando destinação ambientalmente adequada aos resíduos; providenciar, conforme o caso, as ligações definitivas das utilidades previstas no projeto; e responder por qualquer acidente de trabalho na execução dos serviços e por danos resultantes de defeitos ou incorreções dos serviços, ainda que ocorridos em via pública junto à obra.");
Aa.it("As partes cumprirão a Lei 13.709/2018 (LGPD) quanto aos dados pessoais a que tenham acesso em razão do certame ou do contrato, que somente poderão ser utilizados para as finalidades que justificaram o acesso, vedado o compartilhamento com terceiros fora das hipóteses legais; terminado o tratamento, o contratado os eliminará, ressalvadas as hipóteses do art. 16 da LGPD." + W);
Aa.sec("Da garantia de execução (art. 92, XII)");
if (ta === null) Aa.it(h("garantia do contrato"));
else if (ta.pct === undefined || ta.pct === null) Aa.it("Não haverá exigência de garantia contratual da execução.");
else {
Aa.it("A contratação conta com garantia de execução, nos moldes do art. 96 da Lei 14.133/2021, em valor correspondente a " + f(l(Number(ta.pct), 2)) + "% do valor total do contrato, à escolha do contratado: caução em dinheiro ou em títulos da dívida pública, seguro-garantia ou fiança bancária" + (ta.seguroRetomada ? "; a modalidade seguro-garantia terá cláusula de retomada, conforme o art. 102, devendo a seguradora, em caso de inadimplemento do contratado, assumir a execução e concluir o objeto do contrato" : "") + "." + (ta.justificativa ? " Justificativa: " + f(ta.justificativa) + "." : ""));
Aa.it("O contratado apresentará, no prazo máximo de 10 dias úteis, prorrogáveis por igual período, a critério do contratante, contado da assinatura do contrato, o comprovante de prestação de garantia; na modalidade seguro-garantia, a apólice será apresentada, no máximo, até a data de assinatura e terá validade durante a vigência do contrato e por mais 90 dias após o término desta, permanecendo em vigor mesmo que o contratado não pague o prêmio nas datas convencionadas, e acompanhará as modificações da vigência mediante endosso.");
Aa.it("A garantia assegurará, qualquer que seja a modalidade, o pagamento de prejuízos advindos do não cumprimento do objeto e do não adimplemento das demais obrigações; de multas moratórias e punitivas aplicadas pela Administração à contratada; e de obrigações trabalhistas e previdenciárias de qualquer natureza e para com o FGTS, não adimplidas pelo contratado, quando couber.");
Aa.it("Na fiança bancária, a instituição financeira será autorizada a operar no País pelo Banco Central do Brasil e renunciará expressamente aos benefícios do art. 827 do Código Civil. No caso de alteração do valor do contrato ou prorrogação de sua vigência, a garantia será ajustada ou renovada nos mesmos parâmetros. Se o valor da garantia for utilizado em pagamento de qualquer obrigação, o contratado a reporá no prazo fixado na notificação." + W);
Aa.it("A garantia somente será liberada ou restituída após a fiel execução do contrato ou após a sua extinção por culpa exclusiva da Administração e, quando em dinheiro, será atualizada monetariamente. A garantia de execução é independente de eventual garantia do produto ou serviço prevista no Termo de Referência.");
}
Aa.sec("Da garantia do objeto (art. 92, XIII)");
var Ca = Number(String(qa.garantiaServicoMeses === undefined ? "" : qa.garantiaServicoMeses).replace(",", "."));
if (e(qa.garantiaServicoMeses) || !isFinite(Ca)) Aa.it(h("garantia complementar do serviço, em meses (0 = só a garantia legal)"));
else if (Ca <= 0) Aa.it("O prazo de garantia do objeto é o estabelecido na Lei 8.078/1990 (Código de Defesa do Consumidor) e na Lei 10.406/2002 (Código Civil).");
else Aa.it("O prazo de garantia mínima do objeto, complementar à garantia legal, é de " + l(Ca, 0) + " meses, contados do primeiro dia útil subsequente ao recebimento definitivo.");
Aa.sec("Das infrações e sanções administrativas (art. 92, XIV)");
Aa.it("Comete infração administrativa, nos termos da Lei 14.133/2021, o contratado que: der causa à inexecução parcial do contrato; der causa à inexecução parcial que cause grave dano à Administração, ao funcionamento dos serviços públicos ou ao interesse coletivo; der causa à inexecução total; ensejar o retardamento da execução ou da entrega do objeto sem motivo justificado; apresentar documentação falsa ou prestar declaração falsa durante a execução; praticar ato fraudulento na execução; comportar-se de modo inidôneo ou cometer fraude de qualquer natureza; ou praticar ato lesivo previsto no art. 5º da Lei 12.846/2013.");
Aa.it("Serão aplicadas as seguintes sanções: advertência, quando o contratado der causa à inexecução parcial, sempre que não se justificar penalidade mais grave (art. 156, §2º); impedimento de licitar e contratar, nas condutas de inexecução parcial com grave dano, inexecução total e retardamento injustificado, quando não se justificar penalidade mais grave (art. 156, §4º); declaração de inidoneidade para licitar e contratar, nas condutas de documentação ou declaração falsa, fraude e comportamento inidôneo ou ato lesivo, bem como nas anteriores que justifiquem penalidade mais grave (art. 156, §5º); e multa.");
Aa.it("Multa moratória e compensatória: " + j(pa.multaContrato, "percentuais da multa moratória e da multa compensatória do contrato") + ".");
Aa.it("A aplicação das sanções não exclui a obrigação de reparação integral do dano causado ao Contratante (art. 156, §9º) e todas poderão ser aplicadas cumulativamente com a multa (art. 156, §7º). Antes da aplicação da multa será facultada a defesa do interessado no prazo de 15 dias úteis, contado da data de sua intimação (art. 157). Se a multa e as indenizações forem superiores ao pagamento eventualmente devido, a diferença será descontada da garantia prestada ou cobrada judicialmente (art. 156, §8º).");
Aa.it("A aplicação das sanções realizar-se-á em processo administrativo que assegure o contraditório e a ampla defesa, observado o procedimento do art. 158 para o impedimento de licitar e contratar e a declaração de inidoneidade. Na aplicação serão considerados a natureza e a gravidade da infração, as peculiaridades do caso concreto, as circunstâncias agravantes ou atenuantes, os danos para o Contratante e a implantação ou o aperfeiçoamento de programa de integridade (art. 156, §1º). Os atos que também sejam tipificados como atos lesivos na Lei 12.846/2013 serão apurados e julgados conjuntamente (art. 159). A personalidade jurídica do Contratado poderá ser desconsiderada quando utilizada com abuso do direito para facilitar, encobrir ou dissimular a prática dos atos ilícitos previstos neste contrato (art. 160).");
Aa.it("O Contratante informará e manterá atualizados os dados relativos às sanções aplicadas, para fins de publicidade nos cadastros de empresas inidôneas e punidas (art. 161), e as sanções de impedimento e de inidoneidade são passíveis de reabilitação na forma do art. 163." + (e(pa.rescisaoForo) ? "" : " Complemento do órgão: " + g(pa.rescisaoForo)));
Aa.sec("Da extinção contratual (art. 92, XIX)");
Aa.it("O contrato será extinto quando cumpridas as obrigações de ambas as partes, ainda que isso ocorra antes do prazo estipulado. Se as obrigações não forem cumpridas no prazo estipulado, a vigência ficará prorrogada até a conclusão do objeto, devendo a Administração providenciar a readequação do cronograma; quando a não conclusão decorrer de culpa do contratado, ficará ele constituído em mora, sendo-lhe aplicáveis as sanções administrativas, e poderá a Administração optar pela extinção do contrato e adotar as medidas admitidas em lei para a continuidade da execução.");
Aa.it("O contrato poderá ser extinto antes do prazo, sem ônus para o contratante, quando este não dispuser de créditos orçamentários para sua continuidade ou quando entender que o contrato não mais lhe oferece vantagem, na próxima data de aniversário do contrato, mediante notificação com pelo menos 2 meses de antecedência (ou 2 meses da comunicação, se esta ocorrer com menos de 2 meses da data de aniversário).");
Aa.it("O contrato poderá ser extinto por algum dos motivos previstos no art. 137 da Lei 14.133/2021, bem como amigavelmente, assegurados o contraditório e a ampla defesa, aplicando-se também os arts. 138 e 139. A extinção do contrato não configura óbice ao reconhecimento do desequilíbrio econômico-financeiro, hipótese em que será concedida indenização por meio de termo indenizatório (art. 131, caput). A alteração social ou a modificação da finalidade ou da estrutura da empresa não ensejará a extinção se não restringir sua capacidade de concluir o contrato; se implicar mudança da pessoa jurídica contratada, será formalizado termo aditivo para alteração subjetiva.");
Aa.sec("Da dotação orçamentária (art. 92, VIII)");
Aa.it("As despesas decorrentes desta contratação correrão à conta de recursos específicos consignados no orçamento do contratante, na dotação (funcional programática e categoria econômica): " + j(qa.dotacao, "dotação orçamentária") + ". A dotação relativa aos exercícios financeiros subsequentes será indicada após aprovação da lei orçamentária respectiva e liberação dos créditos correspondentes, mediante apostilamento.");
Aa.sec("Dos casos omissos (art. 92, III)");
Aa.it("Os casos omissos serão decididos pelo contratante, segundo as disposições contidas na Lei 14.133/2021 e demais normas aplicáveis e, subsidiariamente, segundo as disposições da Lei 8.078/1990 (Código de Defesa do Consumidor) e as normas e princípios gerais dos contratos.");
Aa.sec("Das alterações");
Aa.it("Eventuais alterações contratuais reger-se-ão pela disciplina dos arts. 124 e seguintes da Lei 14.133/2021. " + (ua ? "O contratado é obrigado a aceitar, nas mesmas condições contratuais, os acréscimos ou supressões que se fizerem necessários, até o limite de " + l(ua.acrescimoPct, 0) + "% de acréscimo e " + l(ua.supressaoPct, 0) + "% de supressão do valor inicial atualizado do contrato (art. 125)." : h("limites de acréscimos e supressões")));
Aa.it("As alterações contratuais deverão ser promovidas mediante termo aditivo, submetido à prévia aprovação da assessoria jurídica do contratante, salvo nos casos de justificada necessidade de antecipação de seus efeitos, hipótese em que a formalização do aditivo deverá ocorrer no prazo máximo de 1 (um) mês (art. 132). Registros que não caracterizam alteração do contrato podem ser realizados por simples apostila (art. 136).");
Aa.sec("Da publicação");
Aa.it("Incumbirá ao contratante divulgar o presente instrumento no Portal Nacional de Contratações Públicas (PNCP), na forma do art. 94 da Lei 14.133/2021, bem como em seu sítio oficial na internet (art. 91, caput).");
Aa.sec("Do foro (art. 92, §1º)");
Aa.it("Fica eleito o foro da sede da Administração, " + j(pa.foro, "foro da sede da Administração (art. 92, §1º)") + ", para dirimir os litígios que decorrerem da execução deste contrato que não puderem ser compostos pela conciliação (art. 92, §1º).");
});
return za + u(j(((oa && oa.orgao) || {}).nome, "nome do órgão") + ", " + (oa && oa.hoje ? k(oa.hoje) : h("data"))) + x("Contratante") + x("Contratada") + u("Testemunhas:") + x("1.") + x("2.");
}
var Y = [
{ id: "dfd", nome: "DFD — Documento de formalização da demanda", arquivo: "DFD", publico: false, fn: E },
{ id: "etp", nome: "ETP — Estudo técnico preliminar", arquivo: "ETP", publico: false, fn: F },
{ id: "riscos", nome: "Mapa e matriz de riscos", arquivo: "Mapa e matriz de riscos", publico: true, fn: G },
{ id: "pesquisa", nome: "Mapa da pesquisa de preços", arquivo: "Mapa da pesquisa de precos", publico: false, fn: I },
{ id: "tr", nome: "TR / Projeto básico", arquivo: "TR - Projeto basico", publico: true, fn: T },
{ id: "edital", nome: "Minuta do edital", arquivo: "Minuta do edital", publico: true, fn: U },
{ id: "contrato", nome: "Minuta do contrato", arquivo: "Minuta do contrato", publico: true, fn: X }
];
function Z(na) { return e(na) ? null : String(na); }
function _(na, oa) { return Z((na.edital || {})[oa]); }
function $(na, oa) { return Z((na.tr || {})[oa]); }
var aa = [
{ id: "orgao", rotulo: "nome do órgão", exemplo: "Prefeitura Municipal de Exemplo", v: function (na, oa) { return Z(((oa && oa.orgao) || {}).nome); } },
{ id: "secretaria", rotulo: "secretaria requisitante", exemplo: "Secretaria Municipal de Obras", v: function (na) { return Z(na.secretaria); } },
{ id: "processo", rotulo: "código do processo", exemplo: "A1B2C3", v: function (na) { return Z(r(na)); } },
{ id: "numero_edital", rotulo: "número do edital", exemplo: "001/2027", v: function (na) { return _(na, "numero"); } },
{ id: "modalidade", rotulo: "modalidade", exemplo: "concorrência", v: function (na) { return Z(y(na, "modalidade")); } },
{ id: "criterio_julgamento", rotulo: "critério de julgamento", exemplo: "menor preço", v: function (na) { return Z(y(na, "criterio_julgamento")); } },
{ id: "regime_execucao", rotulo: "regime de execução", exemplo: "empreitada por preço global", v: function (na) { return Z(y(na, "regime_execucao")); } },
{ id: "objeto", rotulo: "objeto", exemplo: "Construção de uma creche municipal com 6 salas", v: function (na) { return Z(na.objeto); } },
{ id: "data_publicacao", rotulo: "data de publicação do edital", exemplo: "01/12/2026", v: function (na) { return Z(k(na.dataPrevistaEdital)); } },
{ id: "data_abertura", rotulo: "data de abertura das propostas", exemplo: "20/01/2027", v: function (na, oa) { return Z(k(((oa && oa.prazo) || {}).dataAbertura)); } },
{ id: "hora_sessao", rotulo: "hora da sessão pública", exemplo: "09:00", v: function (na) { return _(na, "sessaoHora"); } },
{ id: "portal", rotulo: "portal da licitação", exemplo: "www.portal-exemplo.gov.br", v: function (na) { return _(na, "portal"); } },
{ id: "valor_estimado", rotulo: "valor estimado", exemplo: "R$ 1.234,56 (ou o texto do sigilo do art. 24)", v: function (na, oa) { return !B(na, "valorEstimado") ? C : (oa && oa.orc ? Z(m(oa.orc.total)) : null); } },
{ id: "vigencia", rotulo: "prazo de vigência e de execução", exemplo: "12 meses", v: function (na) { return _(na, "vigencia"); } },
{ id: "local_obra", rotulo: "endereço do local da obra", exemplo: "Rua Exemplo, 100", v: function (na) { return $(na, "local"); } },
{ id: "inicio_execucao", rotulo: "início da execução", exemplo: "10 dias da ordem de serviço", v: function (na) { return $(na, "inicioExecucao"); } },
{ id: "garantia_contrato", rotulo: "garantia do contrato", exemplo: "Garantia de 5% do valor do contrato", v: function (na) { return z(na, "garantia_contrato"); } },
{ id: "reajuste", rotulo: "reajuste", exemplo: "Índice: INCC-DI; data-base: 01/10/2026", v: function (na) { return z(na, "reajuste"); } },
{ id: "prazo_recurso", rotulo: "prazo de recurso", exemplo: "3 dias úteis", v: function (na) { return z(na, "recurso_prazo"); } },
{ id: "dotacao", rotulo: "dotação orçamentária", exemplo: "12.361.0001", v: function (na) { return $(na, "dotacao"); } },
{ id: "representante", rotulo: "representante do contratante", exemplo: "Maria Souza, Prefeita, Portaria 10/2026", v: function (na) { return _(na, "representante"); } },
{ id: "setor_licitacoes", rotulo: "setor responsável pelas licitações", exemplo: "Comissão Permanente de Licitação", v: function (na) { return _(na, "setorLicitacoes"); } },
{ id: "endereco_orgao", rotulo: "endereço do órgão", exemplo: "Praça da Matriz, 1", v: function (na) { return _(na, "enderecoOrgao"); } },
{ id: "email_impugnacao", rotulo: "e-mail para impugnações", exemplo: "licitacao@exemplo.com.br", v: function (na) { return _(na, "emailImpugnacao"); } },
{ id: "foro", rotulo: "foro da sede da Administração", exemplo: "Foro da Comarca de Exemplo", v: function (na) { return _(na, "foro"); } },
{ id: "data_hoje", rotulo: "data de hoje", exemplo: "10/11/2026", v: function (na, oa) { return Z(k(oa && oa.hoje)); } }
];
function ba(na, oa) {
var pa = {};
aa.forEach(function (qa) { var ra = null; try { ra = qa.v(na || {}, oa || {}); } catch (sa) { ra = null; } pa[qa.id] = e(ra) ? null : String(ra); });
return pa;
}
function ca(na) { var oa = String(na).match(/\[PREENCHER:/g); return oa ? oa.length : 0; }
var da = {
relatorio: { nome: "Relatório de habilitação do licitante", arquivo: "Relatorio de habilitacao" },
diligencia: { nome: "Termo de diligência (habilitação)", arquivo: "Termo de diligencia da habilitacao" },
inabilitacao: { nome: "Comunicado de inabilitação", arquivo: "Comunicado de inabilitacao" },
ata: { nome: "Ata de julgamento e habilitação", arquivo: "Ata de julgamento e habilitacao" },
recurso: { nome: "Quadro do recurso (alegação × documento × resposta)", arquivo: "Quadro do recurso" },
adjudicacao: { nome: "Minuta de adjudicação", arquivo: "Minuta de adjudicacao" },
homologacao: { nome: "Minuta de homologação", arquivo: "Minuta de homologacao" }
};
function ea() {
var na = a.CplproHab;
if (!na && typeof require === "function" && typeof module !== "undefined") { try { na = require("./cplprohab.js"); } catch (oa) { na = null; } }
return na;
}
function fa(na) {
var oa = d(na && na.provas);
if (!oa.length) return "—";
return oa.map(function (pa) { return f(pa.arquivo || "(sem nome)") + (pa.pagina ? ", p. " + f(pa.pagina) : "") + (pa.trecho ? ": «" + f(pa.trecho) + "»" : ""); }).join("<br>");
}
function ga(na) {
var oa = d(na && na.provas).filter(function (pa) { return pa.arquivo && pa.pagina; })[0];
return oa ? f(oa.arquivo) + ", p. " + f(oa.pagina) : null;
}
function ha(na) { return na ? f(na.por || "—") + " em " + f(k(na.em)) : ""; }
function ia(na, oa) {
if (!na) return h("decisão do agente de contratação");
return "<b>" + f(oa.DECISOES[na.situacao] ? oa.DECISOES[na.situacao].curto : na.situacao) + "</b> (" + (na.origem === "confirmado" ? "resultado do serviço confirmado" : "resultado do serviço ALTERADO") + " por " + ha(na) + ")" + (na.motivo ? "<br>Motivo: " + g(na.motivo) : "");
}
function ja(na, oa, pa, qa, ra) {
var sa = q(na, oa, qa, ra);
if (pa) sa += u("Licitante: <b>" + j(pa.razaoSocial, "razão social do licitante") + "</b> — CNPJ " + f(ea().mascaraCnpj(pa.cnpj)) + ".");
return sa;
}
function ka(na, oa) { return d(na.exigencias).filter(function (pa) { return pa.id === oa; })[0] || { id: oa, descricao: oa, grupo: "" }; }
function la(na, oa, pa, qa) {
var ra = ea(), sa = da[na];
if (!ra || !sa) throw new Error("Documento de habilitação desconhecido: " + na);
var ta = pa ? ra.licPorId(oa, pa) : null, ua = ta ? ra.consolidar(ta) : null, va;
if (!ta && na !== "ata" && na !== "adjudicacao" && na !== "homologacao") throw new Error("Escolha o licitante.");
if (na === "relatorio") {
va = ja(oa, qa, ta, sa.nome, "Documento do processo — serve de fundamento da decisão e de defesa em recurso.");
va += u("Data da sessão: " + j(k(ta.dataSessao), "data da sessão") + " (é nela que a validade das certidões é conferida). Análise do serviço em " + f(k(d(ta.analises).length ? ta.analises[ta.analises.length - 1].em : "")) + ".");
va += u("O sistema leu os documentos enviados e <b>apenas preparou a análise, com a prova</b> (arquivo, página e trecho). A decisão sobre cada exigência é do agente de contratação ou da comissão. A mesma regra foi aplicada a todos os licitantes (tratamento isonômico).");
var wa = ta.licitanteLido || {};
va += u("CNPJ lido nos documentos: " + f(wa.cnpjLido ? ra.mascaraCnpj(wa.cnpjLido) : "nenhum") + " — " + (wa.confere === true ? "confere com o do licitante" : (wa.confere === false ? "<b>NÃO confere</b> com o do licitante" : "não foi possível conferir")) + ".");
if (wa.sancoes) va += u("Sanções (CEIS/CNEP): " + f(wa.sancoes.situacao || "—") + (wa.sancoes.texto ? " — " + f(wa.sancoes.texto) : "") + (wa.sancoes.baseAtualizadaEm ? " (base de " + f(k(wa.sancoes.baseAtualizadaEm)) + ")" : "") + ".");
va += w(["Exigência", "Grupo", "Resultado do serviço", "Regra aplicada", "Prova (arquivo, página, trecho)", "Decisão do servidor"], d(ta.resultados).map(function (Ba) {
var Ca = ka(ta, Ba.id);
return [f(Ba.id) + " — " + f(Ca.descricao), f(ra.nomeGrupo(Ca.grupo)), "<b>" + f(ra.SITUACOES[Ba.situacao] ? ra.SITUACOES[Ba.situacao].nome : Ba.situacao) + "</b><br>" + g(Ba.motivo || ""), f(Ba.regra || "—"), fa(Ba), ia(ta.decisoes[Ba.id], ra)];
}));
va += u("Situação do licitante: <b>" + f(ra.STATUS_ROTULO[ua.status]) + "</b>" + (ua.pendentes.length ? " — " + h("decisão sobre " + ua.pendentes.length + " exigência(s) pendente(s)") : "") + ".");
if (d(ta.avisos).length) va += t(null, "Avisos do serviço", v(ta.avisos.map(f)));
return va + x("Agente de contratação / comissão");
}
if (na === "diligencia") {
if (!ua.diligencia.length) throw new Error("Nenhuma exigência está em diligência.");
va = ja(oa, qa, ta, sa.nome, null);
va += u("Ao licitante. A documentação de habilitação foi analisada e há pontos a esclarecer ou a atualizar, nos termos do art. 64 da Lei 14.133/2021 (diligência para complementar informações sobre documentos já apresentados ou atualizar documento cuja validade expirou).");
va += u("Prazo para resposta: " + j(k(ta.diligencia && ta.diligencia.prazo), "prazo para resposta do licitante") + ".");
va += w(["Exigência", "Motivo da diligência", "Regra aplicada", "Documento / página"], ua.diligencia.map(function (Ba) {
var Ca = d(ta.resultados).filter(function (Fa) { return Fa.id === Ba; })[0] || {}, Da = ka(ta, Ba), Ea = ta.decisoes[Ba];
return [f(Ba) + " — " + f(Da.descricao), g((Ea && Ea.motivo) || Ca.motivo || ""), f(Ca.regra || "—"), ga(Ca) || "—"];
}));
va += u("A resposta deve ser enviada pelo sistema no prazo acima. Não será aceita a substituição ou a apresentação de documento que deveria ter constado originariamente da proposta ou da habilitação.");
return va + x("Agente de contratação / comissão");
}
if (na === "inabilitacao") {
if (!ua.inabilita.length) throw new Error("Nenhuma exigência foi decidida como inabilitante.");
va = ja(oa, qa, ta, sa.nome, null);
va += u("Comunicamos a <b>inabilitação</b> do licitante, pelo(s) motivo(s) abaixo, com o respectivo fundamento. Cabe recurso no prazo de " + A(oa, "recurso_prazo", "prazo de recurso") + " (Lei 14.133/2021, art. 165).");
va += w(["Exigência", "Item do edital", "Fundamento", "Motivo", "Arquivo / página"], ua.inabilita.map(function (Ba) {
var Ca = d(ta.resultados).filter(function (Fa) { return Fa.id === Ba; })[0] || {}, Da = ka(ta, Ba), Ea = ta.decisoes[Ba];
return [f(Ba) + " — " + f(Da.descricao), h("número do item do edital"), f(Ca.regra || "—"), "<b>" + f(ra.DECISOES[Ea.situacao].curto) + "</b>: " + g(Ea.motivo || Ca.motivo || ""), ga(Ca) || "—"];
}));
va += u("Decisão tomada por " + f(ta.decisoes[ua.inabilita[0]].por || "—") + " (" + f(ta.decisoes[ua.inabilita[0]].papel || "") + ") em " + f(k(ta.decisoes[ua.inabilita[0]].em)) + ".");
return va + x("Agente de contratação / comissão");
}
if (na === "ata") {
var xa = d(oa.habilitacao && oa.habilitacao.licitantes);
va = q(oa, qa, sa.nome, null);
va += u("Objeto: " + i(oa.objeto, "objeto da licitação") + ".");
va += u("Sessão de " + j(k(ra.dataSessaoDoProcesso(oa) || (xa[0] && xa[0].dataSessao)), "data da sessão") + ", " + h("hora e local da sessão") + ". Presentes: " + h("agente de contratação e membros da comissão") + ".");
va += u("Examinados os documentos de habilitação dos licitantes abaixo, com apoio do relatório de cada um (arquivo, página e trecho de cada prova) e aplicando a mesma regra a todos:" + W);
va += w(["Nº", "Licitante", "CNPJ", "Resultado", "Exigências inabilitantes"], xa.map(function (Ba, Ca) {
var Da = ra.consolidar(Ba);
return [f(Ca + 1), j(Ba.razaoSocial, "razão social"), f(ra.mascaraCnpj(Ba.cnpj)), "<b>" + f(ra.STATUS_ROTULO[Da.status]) + "</b>" + (Da.pendentes.length ? "<br>" + h("decisão de " + Da.pendentes.length + " exigência(s)") : ""),
Da.inabilita.length ? Da.inabilita.map(function (Ea) { var Fa = Ba.decisoes[Ea]; return f(Ea) + ": " + f(Fa.motivo || (d(Ba.resultados).filter(function (Ga) { return Ga.id === Ea; })[0] || {}).motivo || ""); }).join("<br>") : "—"];
}));
xa.forEach(function (Ba, Ca) {
var Da = ra.consolidar(Ba);
if (Da.diligencia.length) va += u("Licitante " + (Ca + 1) + ": diligência aberta nos itens " + f(Da.diligencia.join(", ")) + (Ba.diligencia ? " com prazo até " + f(k(Ba.diligencia.prazo)) : " — " + h("prazo da diligência")) + ".");
});
va += u("Fica aberto o prazo de " + A(oa, "recurso_prazo", "prazo de recurso") + " para a intenção de recorrer, nos termos do art. 165 da Lei 14.133/2021.");
return va + x("Agente de contratação / comissão") + x("Demais membros da comissão");
}
if (na === "recurso") {
var ya = ta.recurso || { itens: [], conclusao: null, intencaoEm: null }, za = ra.prazosRecurso(oa);
va = ja(oa, qa, ta, sa.nome, "Documento INTERNO — organiza os fatos; a conclusão é do servidor.");
va += u("Resultado divulgado em: " + j(k(oa.resultadoEm), "data do resultado (aba Propostas)") + ". Intenção de recorrer manifestada em: " + j(k(ya.intencaoEm), "data da intenção de recurso") + ".");
va += u("Prazos do art. 165 (dias úteis, contados pelo sistema): razões até " + (za && za.razoesAte ? "<b>" + f(k(za.razoesAte)) + "</b>" : h("data do resultado")) + " · contrarrazões até " + (za && za.contrarrazoesAte ? "<b>" + f(k(za.contrarrazoesAte)) + "</b>" : h("data do resultado")) + ".");
va += d(ya.itens).length ? w(["Alegação", "Documento", "Resposta"], ya.itens.map(function (Ba) {
var Ca = Ba.exigenciaId ? d(ta.resultados).filter(function (Ea) { return Ea.id === Ba.exigenciaId; })[0] : null;
var Da = Ba.documento ? f(Ba.documento) : (Ca ? fa(Ca) : "—");
return [g(Ba.alegacao) + (Ba.exigenciaId ? "<br><i>Exigência " + f(Ba.exigenciaId) + "</i>" : ""), Da, Ba.resposta ? g(Ba.resposta) : h("resposta do servidor à alegação")];
})) : u(h("alegações do recurso"));
va += t(null, "Conclusão", u(ya.conclusao ? g(ya.conclusao) : h("conclusão do agente de contratação / autoridade (texto do servidor)")));
return va + x("Agente de contratação / comissão");
}
var Aa = ra.licPorId(oa, oa.habilitacao && oa.habilitacao.adjudicatarioId);
if (!Aa || ra.pendenciasGerais(oa, Aa.id).length) throw new Error("A minuta só sai com o licitante a adjudicar escolhido e sem nenhuma exigência pendente ou em diligência.");
va = q(oa, qa, sa.nome, null);
va += u("Objeto: " + i(oa.objeto, "objeto da licitação") + ".");
if (na === "adjudicacao") {
va += u("Encerradas as fases de julgamento e de habilitação e exauridos os recursos administrativos, <b>adjudico</b> o objeto da licitação ao licitante <b>" + j(Aa.razaoSocial, "razão social do adjudicatário") + "</b>, CNPJ " + f(ra.mascaraCnpj(Aa.cnpj)) + ", pelo valor de " + h("valor da proposta vencedora") + ", nos termos do art. 71, IV, da Lei 14.133/2021." + W);
} else {
va += u("Verificada a regularidade dos atos do processo licitatório, <b>homologo</b> a licitação, adjudicada ao licitante <b>" + j(Aa.razaoSocial, "razão social do adjudicatário") + "</b>, CNPJ " + f(ra.mascaraCnpj(Aa.cnpj)) + ", nos termos do art. 71, IV, da Lei 14.133/2021." + W);
va += u("Data da adjudicação: " + h("data da adjudicação") + ".");
}
return va + x("Autoridade competente");
}
var ma = {
DOCS: Y.map(function (na) { return { id: na.id, nome: na.nome, publico: na.publico }; }),
TEXTO_SIGILO: C,
CAMPOS: K.map(function (na) { return { id: na.id, onde: na.onde, grupo: na.grupo, rotulo: na.rotulo, dica: na.dica || "", tipo: na.tipo || "texto", opcoes: na.opcoes || null }; }),
campoAplica: function (na, oa) { var pa = true; K.forEach(function (qa) { if (qa.id === na) pa = L(qa, oa); }); return pa; },
CAMPOS_MODELO: aa.map(function (na) { return { id: na.id, rotulo: na.rotulo, exemplo: na.exemplo }; }),
valoresModelo: ba,
contarPre: ca,
nomeArquivo: function (na, oa) { return na.arquivo + " - " + r(oa); },
HAB_DOCS: da,
gerarHabilitacao: la,
nomeArquivoHab: function (na, oa, pa) { var qa = ea(), ra = da[na]; return ra.arquivo + (pa && qa ? " - " + qa.nomeLicitante(oa, pa) : "") + " - " + r(oa); },
gerar: function (na, oa) {
var pa = [], qa = 0;
Y.forEach(function (ra) {
var sa = ra.fn(na, oa || {}), ta = ca(sa);
qa += ta;
pa.push({ id: ra.id, nome: ra.nome, arquivo: ra.arquivo, publico: ra.publico, html: sa, pendentes: ta });
});
return { docs: pa, pendentes: qa };
},
gerarProposta: function (na, oa, pa, qa) {
var ra = pa.analise || { achados: [], sugestao: "ok" };
var sa = j(pa.licitante, "nome do licitante");
var ta = { ok: "sem achado que exija providência", diligencia: "diligência", desclassificar: "desclassificação" };
var ua, va = function (za) { return f(za.fonte); };
if (na === "parecer") {
ua = q(oa, qa, "Parecer de análise da proposta", "Documento INTERNO.");
ua += u("Licitante: " + sa + ". Proposta importada de «" + f(pa.arquivo || "") + "» em " + f(k(pa.importadoEm)) + ".");
ua += u("O sistema compara a proposta com a planilha de referência congelada na publicação e <b>apenas sugere</b>; a decisão é do agente de contratação ou da comissão. Sugestão do sistema: <b>" + f(ta[ra.sugestao] || ra.sugestao) + "</b>.");
if (ra.resumo) ua += u("Total da referência: " + f(m(ra.resumo.totalReferencia)) + " · total da proposta: " + f(m(ra.resumo.totalProposta)) + (ra.exequibilidade && ra.exequibilidade.pct !== null ? " (" + f(l(ra.exequibilidade.pct, 2)) + "% da referência)" : "") + ".");
ua += ra.achados.length ? w(["Item", "Achado", "Esperado", "Encontrado", "Fundamento", "Sugestão"], ra.achados.map(function (za) {
return [f(za.item), f(za.tipo.replace(/_/g, " ")), f(za.esperado), f(za.encontrado), va(za), f(ta[za.sugestao] || za.sugestao)];
})) : u("Nenhum achado.");
ua += u("Decisão do servidor: " + (pa.decisao ? f(pa.decisao.acao) + " por " + f(pa.decisao.por) + " em " + f(k(pa.decisao.em)) + (pa.decisao.motivo ? " — " + f(pa.decisao.motivo) : "") : h("decisão do agente de contratação")) + ".");
return ua + x("Agente de contratação / comissão");
}
if (na === "diligencia") {
ua = q(oa, qa, "Termo de diligência", null);
ua += u("Ao licitante: " + sa + ".");
ua += u("A proposta foi analisada e há pontos a esclarecer ou corrigir, sem alterar o preço global nem a substância da oferta. Prazo para resposta: " + j(k(pa.decisao && pa.decisao.prazo), "prazo para resposta") + ".");
var wa = ra.achados.filter(function (za) { return za.sugestao === "diligencia"; });
ua += wa.length ? w(["Item", "Ponto a esclarecer", "Esperado", "Encontrado", "Fundamento"], wa.map(function (za) { return [f(za.item), f(za.tipo.replace(/_/g, " ")), f(za.esperado), f(za.encontrado), va(za)]; })) : u(h("pontos a esclarecer"));
if (pa.decisao && pa.decisao.motivo) ua += u("Observação: " + g(pa.decisao.motivo));
return ua + x("Agente de contratação / comissão");
}
ua = q(oa, qa, "Comunicado de desclassificação", null);
ua += u("Ao licitante: " + sa + ".");
ua += u("Comunicamos a desclassificação da proposta, pelo(s) motivo(s) abaixo, com o respectivo fundamento. Cabe recurso no prazo de " + A(oa, "recurso_prazo", "prazo de recurso") + " (art. 165).");
var xa = ra.achados.filter(function (za) { return za.sugestao === "desclassificar"; });
var ya = pa.decisao && d(pa.decisao.itens).length ? ra.achados.filter(function (za) { return pa.decisao.itens.indexOf(za.item + ":" + za.tipo) >= 0; }) : xa;
ua += ya.length ? w(["Item", "Motivo", "Esperado", "Encontrado", "Fundamento"], ya.map(function (za) { return [f(za.item), f(za.tipo.replace(/_/g, " ")), f(za.esperado), f(za.encontrado), va(za)]; })) : u(h("item e motivo da desclassificação"));
ua += u("Motivação do servidor: " + (pa.decisao && pa.decisao.motivo ? g(pa.decisao.motivo) : h("motivação")));
return ua + x("Agente de contratação / comissão");
}
};
a.CplproDocs = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
