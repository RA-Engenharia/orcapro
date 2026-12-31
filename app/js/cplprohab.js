/*RA:d2225fa70e81f994554d44679c8836f4:768564e0c2411994ed3aec9b2210bd97*/
(function (a) {
"use strict";
var b = a.Cplpro, c = a.CplproRegras, d = a.CplproFluxo;
if (typeof require === "function" && typeof module !== "undefined") {
if (!c) c = require("./cplproregras.js");
if (!b) b = require("./cplpro.js");
if (!d) d = require("./cplprofluxo.js");
}
function e(ja) { return ja === undefined ? undefined : JSON.parse(JSON.stringify(ja)); }
function f(ja) { return Object.prototype.toString.call(ja) === "[object Array]" ? ja : []; }
function g(ja) { return ja === null || ja === undefined || (typeof ja === "string" && ja.replace(/\s/g, "") === ""); }
function h(ja) { return typeof ja === "number" && isFinite(ja); }
function i(ja, ka) { var la = String(ja === null || ja === undefined ? "" : ja).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, " ").replace(/^\s+|\s+$/g, ""); return ka ? la.substring(0, ka) : la; }
function j() {
function ja(la) { return (la < 10 ? "0" : "") + la; }
var ka = new Date();
return ka.getFullYear() + "-" + ja(ka.getMonth() + 1) + "-" + ja(ka.getDate()) + "T" + ja(ka.getHours()) + ":" + ja(ka.getMinutes()) + ":" + ja(ka.getSeconds());
}
var k = "https://app.certamepro.com.br";
var l = 1;
var m = 200;
var n = [
{ id: "juridica", nome: "Habilitação jurídica" },
{ id: "fiscal", nome: "Regularidade fiscal" },
{ id: "trabalhista", nome: "Regularidade trabalhista" },
{ id: "economica", nome: "Qualificação econômico-financeira" },
{ id: "tecnica", nome: "Qualificação técnica" },
{ id: "declaracao", nome: "Declarações" }
];
function o(ja) { var ka = ja; n.forEach(function (la) { if (la.id === ja) ka = la.nome; }); return ka; }
var p = {
atende: { nome: "Atende", tom: "ok" },
nao_atende: { nome: "Não atende", tom: "erro" },
diligencia: { nome: "Diligência", tom: "alerta" },
conferir: { nome: "Conferir", tom: "alerta" },
nao_localizado: { nome: "Não localizado", tom: "alerta" }
};
var q = {
atende: { nome: "Atende", curto: "atende" },
nao_atende: { nome: "Não atende (inabilita)", curto: "não atende" },
diligencia: { nome: "Pedir diligência (art. 64)", curto: "diligência" },
nao_apresentou: { nome: "Não apresentou (inabilita)", curto: "não apresentou" }
};
var r = ["atende", "diligencia", "nao_atende", "nao_apresentou"];
var s = { nao_atende: true, nao_apresentou: true };
function t(ja) { return String(ja === null || ja === undefined ? "" : ja).toUpperCase().replace(/[^0-9A-Z]/g, ""); }
function u(ja) {
var ka = 0, la = 2, ma;
for (ma = ja.length - 1; ma >= 0; ma--) { ka += (ja.charCodeAt(ma) - 48) * la; la = la === 9 ? 2 : la + 1; }
var na = ka % 11;
return na < 2 ? 0 : 11 - na;
}
function v(ja) {
var ka = t(ja);
if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(ka) || /^(.)\1{13}$/.test(ka)) return false;
var la = u(ka.substring(0, 12)), ma = u(ka.substring(0, 12) + la);
return ka.charAt(12) === String(la) && ka.charAt(13) === String(ma);
}
function w(ja) {
ja = t(ja);
return ja.length === 14 ? ja.substring(0, 2) + "." + ja.substring(2, 5) + "." + ja.substring(5, 8) + "/" + ja.substring(8, 12) + "-" + ja.substring(12) : ja;
}
function x(ja) {
var ka = String(ja === null || ja === undefined ? "" : ja);
ka = ka.replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, function (la) { return /^\d{2}\.?\d{3}\.?\d{3}$/.test(la) ? la : "***.***.***-**"; });
ka = ka.replace(/\b\d{1,2}\.?\d{3}\.?\d{3}-?[0-9Xx]\b/g, "**.***.***-*");
ka = ka.replace(/\b\d{5}-?\d{3}\b/g, "*****-***");
ka = ka.replace(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g, "***@***");
ka = ka.replace(/\(?\b\d{2}\)?[ .-]?9?\d{4}[ .-]?\d{4}\b/g, "(**) *****-****");
return ka;
}
function y(ja) {
var ka = String(ja === null || ja === undefined ? "" : ja).replace(/\/+$/, "");
var la = /^(https?):\/\/([^\/@?#:]+)(?::(\d{1,5}))?$/i.exec(ka);
if (!la) return { ok: false, motivo: "Endereço inválido." };
var ma = la[1].toLowerCase(), na = la[2].toLowerCase(), oa = la[3] || "";
if (ma === "https" && na === "app.certamepro.com.br" && !oa) return { ok: true, url: k, local: false };
if ((na === "localhost" || na === "127.0.0.1") && ma === "http") return { ok: true, url: ma + "://" + na + (oa ? ":" + oa : ""), local: true };
return { ok: false, motivo: "O CPLPRO só conversa com o CertamePRO oficial (" + k + ")." };
}
function z(ja) { return "orcapro:cplpro:certamepro:" + String(ja || "default"); }
function A(ja, ka) {
try {
var la = JSON.parse(ja.getItem(z(ka)) || "null");
if (!la || typeof la.token !== "string" || la.token.length < 16) return null;
return la;
} catch (ma) { return null; }
}
function B(ja, ka, la) {
try { ja.setItem(z(ka), JSON.stringify(la)); return true; } catch (ma) { return false; }
}
function C(ja, ka) { try { ja.removeItem(z(ka)); return true; } catch (la) { return false; } }
function D(ja, ka) {
var la = A(ja, ka);
if (!la) return { pareado: false };
return { pareado: true, usuario: la.usuario || "", pareadoEm: la.pareadoEm || "", servico: la.servico || k, escopo: la.escopo || "" };
}
function E(ja, ka, la) {
var ma = ka && (ka.erro || ka.detail) ? i(typeof (ka.erro || ka.detail) === "string" ? (ka.erro || ka.detail) : JSON.stringify(ka.erro || ka.detail), 400) : "";
var na = la && /^\d+$/.test(String(la)) ? " Tente de novo em " + la + " s." : "";
var oa = {
401: { msg: "Este OrçaPRO não está conectado ao CertamePRO (a conexão foi revogada, venceu ou é de outro tipo). Desligue e peça um novo código de pareamento ao administrador.", reparear: true },
400: { msg: "O CertamePRO recusou o pedido.", usaDetalhe: true },
404: { msg: "O serviço de análise de habilitação não está ligado neste servidor do CertamePRO. Fale com a RA Engenharia." },
409: { msg: "O CertamePRO não conectou este aparelho.", usaDetalhe: true },
413: { msg: "Os arquivos passam do limite do serviço (200 MB ou 300 arquivos no total). Envie em duas análises, separando por pasta." },
422: { msg: "O serviço não aceitou o pedido." + (ma ? "" : " Confira o CNPJ, a data da sessão e os arquivos."), usaDetalhe: true },
429: { msg: "Já há uma análise em andamento com esta conexão, ou foram mais de 3 pedidos por minuto." + (na || " Aguarde um minuto e tente de novo.") },
503: { msg: "O serviço está ocupado agora." + (na || " Tente de novo em alguns minutos.") }
}[ja];
if (!oa) return { status: ja, mensagem: "O CertamePRO respondeu com erro " + ja + "." + (ma ? " " + ma : "") + " Nada foi gravado no processo.", reparear: false };
return { status: ja, mensagem: oa.msg + (oa.usaDetalhe && ma ? " " + ma : ""), reparear: !!oa.reparear };
}
function F() {
return { status: 0, mensagem: "Não consegui falar com o CertamePRO (sem internet ou bloqueio na rede). Confira a conexão e tente de novo. Nada foi gravado no processo.", reparear: false };
}
function G(ja) {
return ja.text().then(function (ka) { try { return JSON.parse(ka); } catch (la) { return null; } }, function () { return null; });
}
function H(ja, ka, la, ma) {
var na = y(ja.servico || k);
if (!na.ok) return Promise.reject({ status: 0, mensagem: na.motivo, reparear: false });
var oa = { "Content-Type": "application/json" };
if (ma) { oa.Authorization = "Bearer " + ja.token; oa["X-Licitacoes"] = "1"; }
return ja.fetch(na.url + ka, { method: "POST", headers: oa, body: JSON.stringify(la) }).then(function (pa) {
return G(pa).then(function (qa) {
if (pa.ok) return qa || {};
throw E(pa.status, qa, pa.headers && pa.headers.get ? pa.headers.get("Retry-After") : null);
});
}, function () { throw F(); });
}
function I(ja, ka) {
var la = String(ka || "").replace(/\s/g, "").toUpperCase();
if (!la) return Promise.reject({ status: 0, mensagem: "Digite o código de pareamento do CertamePRO.", reparear: false });
return H(ja, "/api/integracao/orcapro/parear/previa", { codigo: la }, false).then(function (ma) {
if (ma.escopo !== "orgao") throw { status: 0, mensagem: "Este código é de um OrçaPRO de empresa, não de órgão público. Peça ao administrador um código do tipo «órgão».", reparear: false };
return { conta: i(ma.conta, 120), papel: i(ma.papel, 40), empresas: f(ma.empresas).map(function (na) { return { id: na.id, nome: i(na.nome, 160) }; }), escopo: ma.escopo };
});
}
function J(ja, ka, la) {
var ma = String(ka || "").replace(/\s/g, "").toUpperCase();
return H(ja, "/api/integracao/orcapro/parear", { codigo: ma, aparelho: i(la || "CPLPRO", 60) }, false).then(function (na) {
if (na.escopo !== "orgao" || typeof na.token !== "string" || na.token.length < 16) throw { status: 0, mensagem: "O CertamePRO devolveu uma conexão que não serve para o CPLPRO (escopo «" + i(na.escopo, 20) + "»). Nada foi guardado.", reparear: false };
return { token: na.token, usuario: i(na.usuario, 120), aparelhoId: na.aparelho_id, escopo: na.escopo, pareadoEm: j() };
});
}
function K(ja, ka) {
if (!ka || ka.versao !== l || !f(ka.resultados).length) throw { status: 0, mensagem: "A resposta do CertamePRO veio incompleta (versão ou resultados ausentes). Tente de novo; nada foi gravado.", reparear: false };
var la = {}, ma = [];
f(ka.resultados).forEach(function (pa) { if (pa && typeof pa.id === "string" && !la[pa.id]) la[pa.id] = pa; });
var na = [];
f(ja.exigencias).forEach(function (pa) {
var qa = la[pa.id];
if (!qa) throw { status: 0, mensagem: "A resposta do CertamePRO não trouxe a exigência «" + pa.id + "». Tente de novo; nada foi gravado.", reparear: false };
var ra = p[qa.situacao] ? qa.situacao : "conferir";
var sa = f(qa.provas).map(function (ua) {
return { arquivo: i(ua && ua.arquivo, 200), pagina: (ua && h(ua.pagina) && ua.pagina >= 1) ? Math.floor(ua.pagina) : null, trecho: x(i(ua && ua.trecho, m)).substring(0, m) };
});
var ta = i(qa.motivo, 1200);
if (ra === "nao_atende" && !sa.some(function (ua) { return ua.arquivo && ua.pagina !== null; })) {
ra = "conferir";
ta = "O serviço apontou «não atende» sem indicar arquivo e página; por regra, sem prova é «conferir». " + ta;
ma.push("Exigência " + pa.id + ": «não atende» sem prova foi tratada como «conferir».");
}
na.push({ id: pa.id, situacao: ra, motivo: ta, regra: i(qa.regra, 1200), provas: sa, validade: i(qa.validade, 10) || null, cnpjDoc: t(qa.cnpjDoc) || null });
});
var oa = ka.licitante || {};
return {
analisadoEm: i(ka.analisadoEm, 40) || j(),
licitante: { cnpjLido: t(oa.cnpjLido) || null, confere: oa.confere === true ? true : (oa.confere === false ? false : null),
sancoes: oa.sancoes ? { situacao: i(oa.sancoes.situacao, 40), texto: i(oa.sancoes.texto, 400), baseAtualizadaEm: i(oa.sancoes.baseAtualizadaEm, 10) } : null },
resultados: na,
arquivos: f(ka.arquivos).map(function (pa) { return { nome: i(pa && pa.nome, 200), tipoDetectado: pa && pa.tipoDetectado, paginas: pa && h(pa.paginas) ? pa.paginas : null, sha256: i(pa && pa.sha256, 64) }; }),
avisos: f(ka.avisos).map(function (pa) { return i(pa, 400); }).concat(ma)
};
}
function L(ja, ka, la) {
var ma = y(ja.servico || k);
if (!ma.ok) return Promise.reject({ status: 0, mensagem: ma.motivo, reparear: false });
if (!f(la).length) return Promise.reject({ status: 0, mensagem: "Escolha os arquivos (ou a pasta) do licitante antes de analisar.", reparear: false });
var na = new ja.FormData();
na.append("ficha", JSON.stringify(ka));
f(la).forEach(function (oa) { na.append("arquivos", oa, oa.name); });
return ja.fetch(ma.url + "/api/orgao/analisar", { method: "POST", headers: { Authorization: "Bearer " + ja.token, "X-Licitacoes": "1" }, body: na }).then(function (oa) {
return G(oa).then(function (pa) {
if (!oa.ok) throw E(oa.status, pa, oa.headers && oa.headers.get ? oa.headers.get("Retry-After") : null);
return K(ka, pa);
});
}, function () { throw F(); });
}
function M(ja, ka) { return d ? d.valorParametro(ja, ka) : null; }
function N(ja) { return String(ja).replace(/[^A-Za-z0-9._-]/g, "_").substring(0, 40); }
function O(ja) {
var ka = (ja && ja.publicacao && ja.publicacao.dataAbertura) || (ja && ja.cronograma && ja.cronograma.dataAbertura) || null;
return /^\d{4}-\d{2}-\d{2}$/.test(String(ka || "")) ? String(ka) : null;
}
var P = [
{ sigla: "LG", nome: "Liquidez Geral", minimo: 1 },
{ sigla: "LC", nome: "Liquidez Corrente", minimo: 1 },
{ sigla: "SG", nome: "Solvência Geral", minimo: 1 }
];
function Q(ja) {
var ka = [], la = [];
function ma(qa, ra, sa, ta, ua, va, wa) {
var xa = { id: qa, grupo: ra, tipo: sa, descricao: ta, fonte: ua };
if (va) xa.regra = va;
if (wa) xa.semRegra = wa;
ka.push(xa);
}
var na = "Lei 14.133/2021";
ma("J1", "juridica", "J1", "Ato constitutivo, contrato social ou CCMEI, com as alterações ou a consolidação", na + ", art. 66");
ma("C2", "juridica", "C2", "Consulta de sanções (CEIS/CNEP) do licitante", na + ", art. 14 e 156");
ma("F-CNPJ", "fiscal", "J2", "Prova de inscrição no CNPJ", na + ", art. 68, I");
ma("F2", "fiscal", "F2", "Regularidade federal (certidão conjunta Receita/PGFN, inclusive Seguridade Social)", na + ", art. 68, III");
ma("F-INSCMUN", "fiscal", "inscricao_municipal", "Inscrição no cadastro de contribuintes municipal, pertinente ao ramo", na + ", art. 68, II");
ma("F4", "fiscal", "F4", "Regularidade com a Fazenda Municipal da sede", na + ", art. 68, III");
ma("F5", "trabalhista", "F5", "Regularidade com o FGTS (CRF)", na + ", art. 68, IV");
ma("F6", "trabalhista", "F6", "Inexistência de débitos perante a Justiça do Trabalho (CNDT)", na + ", art. 68, V");
ma("E2", "economica", "E2", "Certidão negativa de falência e recuperação judicial", na + ", art. 69, II");
ma("E1", "economica", "E1", "Balanço patrimonial, DRE e demonstrações dos 2 últimos exercícios", na + ", art. 69, I");
P.forEach(function (qa) {
ma("E3-" + qa.sigla, "economica", "balanco", qa.nome + " (" + qa.sigla + ") não inferior a " + String(qa.minimo).replace(".", ","), "edital padrão (índices superiores a 1)", { indice: qa.sigla, minimo: qa.minimo });
});
var oa = ja && ja.tr && !g(ja.tr.qualificacaoEconomica) ? i(ja.tr.qualificacaoEconomica, 120) : null;
ma("E3-CAP", "economica", "E3", "Capital mínimo ou patrimônio líquido mínimo" + (oa ? ": " + oa : " (valor não informado no edital)") + ", exigido de quem não atinge os índices", na + ", art. 69, §§4º e 5º", null,
"O serviço não confere capital mínimo: ele só localiza o balanço. A conclusão é do servidor.");
ma("T1", "tecnica", "T1", "Registro da empresa no CREA/CAU (certidão de registro e quitação)", na + ", art. 67, I");
ma("T2", "tecnica", "T2", "Registro do responsável técnico no conselho profissional", na + ", art. 67, I");
ma("T3", "tecnica", "T3", "Acervo técnico-profissional (CAT do responsável técnico)", na + ", art. 67, I");
ma("T5", "tecnica", "T5", "Vínculo do responsável técnico com a empresa", na + ", art. 67, §6º");
var pa = f(M(ja, "parcelas_relevancia"));
if (!pa.length) {
ma("T4", "tecnica", "T4", "Atestado de capacidade técnico-operacional (o edital não fixou parcelas de maior relevância)", na + ", art. 67, II", null,
"Sem parcela e quantidade fixadas no edital, o serviço só confere presença e legibilidade.");
la.push("O processo não tem parcelas de maior relevância fixadas (passo 8): os atestados serão conferidos sem quantidade mínima.");
} else {
pa.forEach(function (qa, ra) {
var sa = h(qa.qtd) ? qa.qtd : null, ta = h(qa.qtdMaxExigivel) ? qa.qtdMaxExigivel : null;
var ua = "T4-" + N(g(qa.item) ? ra + 1 : qa.item), va = "Atestado: " + i(qa.descricao, 160) + (g(qa.un) ? "" : " (" + i(qa.un, 20) + ")");
var wa = ta !== null && ta > 0 && sa !== null && ta <= sa / 2 + 1e-9 && !g(qa.un) && !g(qa.descricao);
if (wa) ma(ua, "tecnica", "atestado", va, na + ", art. 67, §§1º e 2º (até 50% da parcela)", { parcela: i(qa.descricao, 200), unidade: i(qa.un, 20), quantidadeMinima: ta });
else {
ma(ua, "tecnica", "atestado", va, na + ", art. 67, §§1º e 2º", null, "Parcela sem quantidade mínima conferível (acima de 50% da parcela, sem unidade ou sem descrição): o serviço só confere presença.");
la.push("Parcela «" + i(qa.descricao, 80) + "»: quantidade mínima fora do limite de 50% (ou sem unidade); ficou sem regra de quantidade.");
}
});
}
ma("D1", "declaracao", "D1", "Declaração de que atende aos requisitos de habilitação", na + ", art. 63, I");
ma("D2", "declaracao", "D2", "Declaração de reserva de cargos para pessoa com deficiência e reabilitado", na + ", art. 63, IV");
ma("D3", "declaracao", "D3", "Declaração de que a proposta cobre os custos dos direitos trabalhistas", na + ", art. 63");
if (M(ja, "visita_tecnica") === true) ma("D8", "declaracao", "D8", "Declaração de vistoria ou de conhecimento do local", na + ", art. 63, §2º");
if (M(ja, "me_epp") === true) ma("D5", "declaracao", "D5", "Declaração de enquadramento como ME/EPP", "LC 123/2006");
if (ja && ja.edital && !g(ja.edital.habilitacao)) la.push("O edital tem exigências específicas em texto livre («Exigências específicas…»): elas NÃO entram na ficha automática. Confira à mão.");
return { exigencias: ka, avisos: la };
}
function R(ja, ka, la, ma) {
var na = t(ka && ka.cnpj);
if (!v(na)) throw new Error("O CNPJ do licitante não confere (confira os dígitos).");
var oa = g(la) ? O(ja) : String(la);
if (!/^\d{4}-\d{2}-\d{2}$/.test(String(oa || ""))) throw new Error("Informe a data da sessão: é nela que a validade das certidões é conferida.");
var pa = Q(ja).exigencias;
if (f(ma).length) pa = pa.filter(function (ra) { return ma.indexOf(ra.id) > -1; });
if (!pa.length) throw new Error("Não há exigência para analisar.");
var qa = { versao: l, cnpjLicitante: na, dataSessao: oa, exigencias: pa.map(function (ra) {
var sa = { id: ra.id, grupo: ra.grupo, tipo: ra.tipo, descricao: ra.descricao };
if (ra.regra) sa.regra = e(ra.regra);
return sa;
}) };
if (!g(ka && ka.razaoSocial)) qa.razaoSocial = i(ka.razaoSocial, 200);
return qa;
}
function S(ja) { if (!ja.habilitacao || typeof ja.habilitacao !== "object") ja.habilitacao = { licitantes: [], adjudicatarioId: null }; ja.habilitacao.licitantes = f(ja.habilitacao.licitantes); return ja.habilitacao; }
function T(ja, ka) { return f(ja && ja.habilitacao && ja.habilitacao.licitantes).filter(function (la) { return la.id === ka; })[0] || null; }
function U(ja, ka) { var la = f(ja && ja.habilitacao && ja.habilitacao.licitantes); for (var ma = 0; ma < la.length; ma++) if (la[ma].id === ka) return ma + 1; return 0; }
function V(ja, ka) { var la = U(ja, ka); return la ? "Licitante " + la : "Licitante"; }
function W(ja, ka) { return { nome: ja && ja.nome !== undefined ? ja.nome : ja, papel: ka }; }
function X(ja) { return "hab-" + d.hash(t(ja)).substring(0, 8); }
function Y(ja, ka, la, ma, na) {
var oa = d.exigir(ka, "analisar_propostas");
var pa = t(la.cnpj);
if (!v(pa)) throw new Error("O CNPJ do licitante não confere (confira os dígitos).");
var qa = e(ja), ra = S(qa), sa = X(pa);
var ta = ra.licitantes.filter(function (ya) { return ya.id === sa; })[0];
var ua = !ta;
if (!ta) { ta = { id: sa, cnpj: pa, razaoSocial: i(la.razaoSocial, 200), dataSessao: la.dataSessao, exigencias: [], resultados: [], decisoes: {}, diligencia: null, recurso: null, analises: [] }; ra.licitantes.push(ta); }
if (!g(la.razaoSocial)) ta.razaoSocial = i(la.razaoSocial, 200);
ta.dataSessao = la.dataSessao;
var va = la.resposta, wa = {};
f(la.ficha.exigencias).forEach(function (ya) { wa[ya.id] = ya; });
var xa = {};
ta.resultados = f(ta.resultados).map(function (ya) {
var za = f(va.resultados).filter(function (Aa) { return Aa.id === ya.id; })[0];
if (za) { xa[ya.id] = true; delete ta.decisoes[ya.id]; return za; }
return ya;
});
ta.exigencias = f(ta.exigencias).map(function (ya) { return wa[ya.id] ? e(wa[ya.id]) : ya; });
f(va.resultados).forEach(function (ya) {
if (xa[ya.id]) return;
ta.resultados.push(ya); ta.exigencias.push(e(wa[ya.id]));
});
ta.licitanteLido = va.licitante;
ta.arquivos = va.arquivos;
ta.avisos = va.avisos;
ta.analises = f(ta.analises).concat([{ em: va.analisadoEm, itens: f(va.resultados).length, por: W(ma, oa).nome }]);
d.registrar(qa, "habilitacao:analisar:" + sa, ua ? null : "reanálise", f(va.resultados).length + " exigência(s)", W(ma, oa), na);
return qa;
}
function Z(ja) { return { atende: "atende", nao_atende: "nao_atende", diligencia: "diligencia" }[ja] || null; }
function _(ja) { return f(ja && ja.provas).some(function (ka) { return !g(ka.arquivo) && ka.pagina !== null && ka.pagina !== undefined; }); }
function $(ja, ka, la, ma, na, oa, pa) {
var qa = d.exigir(ka, "analisar_propostas");
if (!na || !q[na.situacao]) throw new Error("Escolha a decisão: atende, diligência, não atende ou não apresentou.");
var ra = e(ja), sa = T(ra, la);
if (!sa) throw new Error("Licitante não encontrado.");
var ta = f(sa.resultados).filter(function (xa) { return xa.id === ma; })[0];
if (!ta) throw new Error("Exigência não encontrada.");
var ua = i(na.motivo, 1500);
var va = Z(ta.situacao) === na.situacao;
if (na.situacao === "nao_apresentou" && !ua) throw new Error("«Não apresentou» é decisão sua: escreva o motivo (onde procurou e por que não há o documento).");
if (na.situacao === "nao_atende" && !_(ta) && !ua) throw new Error("«Não atende» precisa de prova (arquivo e página) ou do motivo escrito por você. Sem nenhum dos dois, o licitante não pode ser inabilitado.");
if (!va && !ua) throw new Error("Você está alterando o resultado do serviço («" + (p[ta.situacao] ? p[ta.situacao].nome : ta.situacao) + "»): escreva o motivo.");
if (na.situacao === "diligencia" && !va && !ua) throw new Error("Escreva o motivo da diligência: ele vai no termo enviado ao licitante.");
var wa = sa.decisoes[ma] ? sa.decisoes[ma].situacao : null;
sa.decisoes[ma] = { situacao: na.situacao, origem: va ? "confirmado" : "alterado", situacaoServidor: ta.situacao, motivo: ua || null, por: W(oa, qa).nome, papel: qa, em: g(pa) ? j() : pa };
d.registrar(ra, "habilitacao:" + (va ? "confirmar" : "alterar") + ":" + la + ":" + ma, wa, na.situacao, W(oa, qa), pa);
return ra;
}
function aa(ja, ka, la, ma, na, oa) {
var pa = d.exigir(ka, "analisar_propostas");
if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ma || ""))) throw new Error("Escolha a data-limite da resposta do licitante.");
var qa = e(ja), ra = T(qa, la);
if (!ra) throw new Error("Licitante não encontrado.");
var sa = ra.diligencia ? ra.diligencia.prazo : null;
ra.diligencia = { prazo: ma, por: W(na, pa).nome, em: g(oa) ? j() : oa };
d.registrar(qa, "habilitacao:prazo_diligencia:" + la, sa, ma, W(na, pa), oa);
return qa;
}
function ba(ja) {
var ka = [], la = [], ma = [], na = [];
f(ja && ja.resultados).forEach(function (pa) {
var qa = ja.decisoes && ja.decisoes[pa.id];
if (!qa) ka.push(pa.id);
else if (qa.situacao === "diligencia") la.push(pa.id);
else if (s[qa.situacao]) ma.push(pa.id);
else na.push(pa.id);
});
var oa = !f(ja && ja.resultados).length ? "sem_analise" : (ka.length ? "pendente" : (la.length ? "em_diligencia" : (ma.length ? "inabilitado" : "habilitado")));
return { status: oa, pendentes: ka, diligencia: la, inabilita: ma, atendidas: na };
}
var ca = { sem_analise: "sem análise", pendente: "pendente de decisão", em_diligencia: "em diligência", inabilitado: "inabilitado", habilitado: "habilitado" };
function da(ja, ka) {
var la = [];
f(ja && ja.habilitacao && ja.habilitacao.licitantes).forEach(function (ma, na) {
if (ka && ma.id !== ka) return;
var oa = ba(ma);
if (oa.pendentes.length) la.push({ licitanteId: ma.id, ordem: na + 1, tipo: "pendente", itens: oa.pendentes });
if (oa.diligencia.length) la.push({ licitanteId: ma.id, ordem: na + 1, tipo: "diligencia", itens: oa.diligencia });
});
return la;
}
function ea(ja, ka, la, ma, na) {
var oa = d.exigir(ka, "adjudicar");
var pa = e(ja), qa = T(pa, la);
if (!qa) throw new Error("Licitante não encontrado.");
if (ba(qa).status !== "habilitado") throw new Error("Só se adjudica a licitante HABILITADO, com todas as exigências decididas.");
var ra = S(pa).adjudicatarioId;
S(pa).adjudicatarioId = la;
d.registrar(pa, "habilitacao:adjudicatario", ra, la, W(ma, oa), na);
return pa;
}
function fa(ja, ka, la, ma, na, oa) {
var pa = d.exigir(ka, "analisar_propostas");
var qa = e(ja), ra = T(qa, la);
if (!ra) throw new Error("Licitante não encontrado.");
var sa = ra.recurso || { itens: [], conclusao: null, intencaoEm: null };
if (ma.alegacao !== undefined) {
var ta = i(ma.alegacao, 1500);
if (!ta) throw new Error("Escreva a alegação do recorrente.");
sa.itens = f(sa.itens).concat([{ id: "alg-" + d.hash(ta + "|" + (f(sa.itens).length + 1)).substring(0, 8), alegacao: ta, exigenciaId: i(ma.exigenciaId, 64) || null, documento: i(ma.documento, 300) || null, resposta: i(ma.resposta, 1500) || null }]);
}
if (ma.conclusao !== undefined) sa.conclusao = i(ma.conclusao, 3000) || null;
if (ma.intencaoEm !== undefined) sa.intencaoEm = /^\d{4}-\d{2}-\d{2}$/.test(String(ma.intencaoEm)) ? ma.intencaoEm : null;
ra.recurso = sa;
d.registrar(qa, "habilitacao:recurso:" + la, null, ma.alegacao !== undefined ? "alegação registrada" : "atualizado", W(na, pa), oa);
return qa;
}
function ga(ja) {
if (!ja || g(ja.resultadoEm)) return null;
var ka = d.valorParametro(ja, "recurso_prazo");
var la = ka && typeof ka === "object" && h(ka.diasUteis) ? ka.diasUteis : 3;
var ma = b.diasUteisDepois(ja.resultadoEm, la, ja.feriadosLocais);
var na = ma ? b.diasUteisDepois(ma, la, ja.feriadosLocais) : null;
return { dias: la, resultadoEm: ja.resultadoEm, razoesAte: ma, contrarrazoesAte: na, fonte: "Lei 14.133/2021, art. 165" };
}
function ha(ja, ka, la, ma) {
var na = la ? T(ka, la) : null, oa = na ? ba(na) : null;
function pa(ta) { return { ok: false, motivo: ta }; }
function qa(ta) { return d.pode(ma, ta) || d.pode(ma, "ler_tudo"); }
if (ja === "adjudicacao" || ja === "homologacao") {
if (!d.pode(ma, ja === "adjudicacao" ? "adjudicar" : "homologar")) return pa(d.motivoSemPermissao(ma, ja === "adjudicacao" ? "adjudicar" : "homologar"));
var ra = T(ka, ka.habilitacao && ka.habilitacao.adjudicatarioId);
if (!ra) return pa("Escolha o licitante a adjudicar (só habilitado, sem item pendente).");
var sa = da(ka, ra.id);
if (sa.length) return pa("O licitante a adjudicar (Licitante " + sa[0].ordem + ") tem item pendente de decisão ou em diligência. Decida cada exigência antes das minutas.");
if (ba(ra).status !== "habilitado") return pa("O licitante escolhido não está habilitado.");
return { ok: true };
}
if (ja === "ata") {
if (!qa("analisar_propostas")) return pa(d.motivoSemPermissao(ma, "analisar_propostas"));
return f(ka && ka.habilitacao && ka.habilitacao.licitantes).length ? { ok: true } : pa("Analise ao menos um licitante.");
}
if (!na) return pa("Escolha o licitante.");
if (!qa("analisar_propostas")) return pa(d.motivoSemPermissao(ma, "analisar_propostas"));
if (ja === "relatorio") return oa.status === "sem_analise" ? pa("Analise o licitante antes.") : { ok: true };
if (ja === "diligencia") return oa.diligencia.length ? { ok: true } : pa("Nenhuma exigência está em diligência: o termo só sai depois da sua decisão.");
if (ja === "inabilitacao") return oa.inabilita.length ? { ok: true } : pa("Nenhuma exigência foi decidida como «não atende» ou «não apresentou».");
if (ja === "recurso") return oa.status === "sem_analise" ? pa("Analise o licitante antes.") : { ok: true };
return pa("Documento desconhecido.");
}
var ia = {
SERVICO_OFICIAL: k, VERSAO_FICHA: l, GRUPOS: n, SITUACOES: p, DECISOES: q, DECISAO_ORDEM: r,
STATUS_ROTULO: ca, INDICES_DO_EDITAL: P, MAX_TRECHO: m,
nomeGrupo: o, limparCnpj: t, cnpjValido: v, mascaraCnpj: w, mascarar: x,
destino: y, chavePareamento: z, lerPareamento: A, gravarPareamento: B, desligar: C, estadoPareamento: D,
mensagemErro: E, previaPareamento: I, parear: J, analisar: L, validarResposta: K,
exigenciasDoProcesso: Q, montarFicha: R, dataSessaoDoProcesso: O,
licPorId: T, ordem: U, nomeLicitante: V, idLicitante: X,
registrarAnalise: Y, decidir: $, definirPrazoDiligencia: aa, consolidar: ba, pendenciasGerais: da,
escolherAdjudicatario: ea, registrarRecurso: fa, prazosRecurso: ga, podeGerar: ha, temProvaCompleta: _
};
a.CplproHab = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
