/*RA:2a458ccfaab26f4fb662be814b20a742:4b564f318b74bcd316f0f5966a37a2de*/
(function (a) {
"use strict";
var b = a.CplproRegras;
var c = a.Arred;
var d = a.Feriados;
if (typeof require === "function" && typeof module !== "undefined") {
if (!b) b = require("./cplproregras.js");
if (!c) c = require("./arredondamento.js");
if (!d) d = require("./feriados.js");
}
function e(xa) { return xa === undefined ? undefined : JSON.parse(JSON.stringify(xa)); }
function f(xa) { return typeof xa === "number" && isFinite(xa); }
function g(xa) {
if (f(xa)) return xa;
if (typeof xa === "string" && xa.replace(/\s/g, "") !== "") {
var ya = xa.replace(/\s/g, ""), za = /^-?R\$/i.test(ya);
var Aa = ya.replace(/^(-?)R\$/i, "$1");
if (!/^[-+]?(\d+([.,]\d*)?|[.,]\d+)([eE][-+]?\d+)?$/.test(Aa) && !/^[-+]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(Aa)) return null;
if (/^[-+]?\d{1,3}(\.\d{3})+,\d+$/.test(Aa) || /^[-+]?\d{1,3}(\.\d{3}){2,}$/.test(Aa) ||
(za && /^[-+]?\d{1,3}(\.\d{3})+$/.test(Aa))) Aa = Aa.replace(/\./g, "");
var Ba = Number(Aa.replace(",", "."));
return isFinite(Ba) ? Ba : null;
}
return null;
}
function h(xa) { return xa === null || xa === undefined || (typeof xa === "string" && xa.replace(/\s/g, "") === ""); }
function i(xa) { return Object.prototype.toString.call(xa) === "[object Array]" ? xa : []; }
function j(xa) {
return String(xa === null || xa === undefined ? "" : xa).toLowerCase()
.replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i")
.replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c").replace(/ñ/g, "n");
}
function k(xa) { return j(xa).replace(/[_\-.\/\\]+/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
function l(xa) { return String(xa).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function m(xa) { var ya = g(xa); return ya === null ? null : Math.round(Number(ya.toPrecision(15)) * 100); }
function n(xa) { return xa / 100; }
function o(xa) { return c.normalizar(xa && xa.modoArredondamento); }
function p(xa, ya) { return c.valor(xa, o(ya)); }
function q(xa) { var ya = 0; i(xa).forEach(function (za) { ya += za; }); return ya; }
function r(xa) { return (xa < 10 ? "0" : "") + xa; }
function s(xa) { return xa.getFullYear() + "-" + r(xa.getMonth() + 1) + "-" + r(xa.getDate()); }
function t(xa) {
var ya = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(xa === null || xa === undefined ? "" : xa));
if (!ya) return null;
var za = new Date(Number(ya[1]), Number(ya[2]) - 1, Number(ya[3]), 12, 0, 0);
return s(za) === ya[1] + "-" + ya[2] + "-" + ya[3] ? za : null;
}
function u(xa, ya) {
var za = xa.getFullYear(), Aa = xa.getMonth() + ya, Ba = xa.getDate();
var Ca = new Date(za, Aa, 1, 12, 0, 0);
var Da = new Date(Ca.getFullYear(), Ca.getMonth() + 1, 0, 12, 0, 0).getDate();
return new Date(Ca.getFullYear(), Ca.getMonth(), Ba > Da ? Da : Ba, 12, 0, 0);
}
function v() {
var xa = new Date();
return s(xa) + "T" + r(xa.getHours()) + ":" + r(xa.getMinutes()) + ":" + r(xa.getSeconds());
}
function w(xa) { return xa && typeof xa === "object" ? (xa.nome !== undefined ? xa.nome : null) : (xa === undefined ? null : xa); }
function x(xa) { return xa && typeof xa === "object" && xa.papel ? xa.papel : null; }
function y(xa, ya) {
var za = b.PAPEIS[xa];
if (!za || b.ACOES.indexOf(ya) < 0) return false;
return za.acoes.indexOf(ya) >= 0;
}
function z(xa, ya) {
if (!b.PAPEIS[xa]) throw new Error("Perfil «" + xa + "» não existe. Peça ao administrador do órgão para conferir o seu login.");
if (b.ACOES.indexOf(ya) < 0) throw new Error("Ação «" + ya + "» não existe no CPLPRO.");
if (!y(xa, ya)) {
throw new Error("O perfil «" + b.PAPEIS[xa].nome + "» não pode " + (b.ACOES_ROTULO[ya] || ya) + ". Peça a quem tem esse perfil ou ao administrador do órgão.");
}
return true;
}
function A(xa, ya) { var za = x(xa); if (za) z(za, ya); }
var B = [
{ id: "demanda", ordem: 1, nome: "Demanda (DFD)" },
{ id: "acervo", ordem: 2, nome: "Acervo do processo" },
{ id: "quantitativos", ordem: 3, nome: "Quantitativos" },
{ id: "etp", ordem: 4, nome: "ETP" },
{ id: "riscos", ordem: 5, nome: "Riscos" },
{ id: "orcamento", ordem: 6, nome: "Orçamento de referência" },
{ id: "tr", ordem: 7, nome: "TR / Projeto básico" },
{ id: "parametros", ordem: 8, nome: "Parâmetros do edital" },
{ id: "minuta", ordem: 9, nome: "Minuta e anexos" },
{ id: "conformidade", ordem: 10, nome: "Conformidade e publicação" }
];
function C(xa) {
var ya = 5381, za, Aa = String(xa);
for (za = 0; za < Aa.length; za++) { ya = ((ya << 5) + ya + Aa.charCodeAt(za)) >>> 0; }
var Ba = ya.toString(16);
while (Ba.length < 8) Ba = "0" + Ba;
return Ba;
}
function D(xa, ya, za) {
var Aa = xa && typeof xa === "object" ? xa : {};
var Ba = {};
B.forEach(function (Ea) { Ba[Ea.id] = { conferido: false }; });
var Ca = !h(Aa.id) ? String(Aa.id) : "prc-" + C(String(za) + "|" + String(Aa.objeto) + "|" + String(Aa.secretaria));
var Da = {
id: Ca, versao: 1,
obraId: h(Aa.obraId) ? null : Aa.obraId,
orcamentoId: h(Aa.orcamentoId) ? null : Aa.orcamentoId,
criadoEm: h(za) ? null : za, atualizadoEm: h(za) ? null : za,
autor: w(ya),
tipoObjeto: h(Aa.tipoObjeto) ? null : Aa.tipoObjeto,
secretaria: h(Aa.secretaria) ? null : Aa.secretaria,
objeto: h(Aa.objeto) ? null : Aa.objeto,
justificativa: h(Aa.justificativa) ? null : Aa.justificativa,
pca: h(Aa.pca) ? null : Aa.pca,
regulamentoId: h(Aa.regulamentoId) ? null : Aa.regulamentoId,
recursoFederal: Aa.recursoFederal === true ? true : (Aa.recursoFederal === false ? false : null),
feriadosLocais: i(Aa.feriadosLocais).slice(),
dataPrevistaEdital: h(Aa.dataPrevistaEdital) ? null : Aa.dataPrevistaEdital,
passos: Ba,
documentos: [], quantitativos: [],
etp: { campos: {}, justificativas: {}, lacunas: [] },
riscos: [],
orcamentoRef: { base: null, competencia: null },
tr: { objeto: null, medicao: null, recebimento: null },
parametros: {},
sigiloso: Aa.sigiloso === true ? true : (Aa.sigiloso === false ? false : null),
pacote: null, parecer: null, pareceresAnteriores: [], status: "rascunho",
historico: []
};
b.PARAMETROS_ORDEM.forEach(function (Ea) { Da.parametros[Ea] = { valor: null, sugerido: null, regra: null, fonte: null, conferido: false }; });
if (Da.sigiloso !== null) Da.parametros.sigiloso.valor = Da.sigiloso;
return Da;
}
function E(xa, ya, za) { return { passo: xa, campo: ya, msg: za, corrigir: { passo: xa, campo: ya } }; }
function F(xa, ya) {
var za = [], Aa = 0, Ba = 0;
function Ca(La, Ma, Na) { Aa++; if (h(Ma)) za.push(E(ya, La, Na)); else Ba++; }
var Da = xa.tipoObjeto && b.TIPOS_OBJETO[xa.tipoObjeto] ? b.TIPOS_OBJETO[xa.tipoObjeto] : null;
if (ya === "demanda") {
Ca("objeto", xa.objeto, "Descreva o objeto por inteiro.");
Ca("secretaria", xa.secretaria, "Informe a secretaria requisitante.");
Ca("tipoObjeto", Da ? xa.tipoObjeto : null, "Escolha o tipo de objeto.");
Ca("justificativa", xa.justificativa, "Escreva a justificativa da necessidade (interesse público).");
Ca("pca", xa.pca, "Informe a previsão no plano de contratações anual (ou justifique a ausência).");
} else if (ya === "acervo") {
if (!Da) { Aa = 1; za.push(E(ya, "tipoObjeto", "Sem o tipo de objeto não há checklist do acervo.")); }
else {
T(xa).forEach(function (La) {
Aa++;
if (La.situacao === "ok") Ba++; else za.push(E(ya, La.exigencia, "Falta: " + La.nome + " (" + La.porque + ")."));
});
}
} else if (ya === "quantitativos") {
var Ea = i(xa.quantitativos);
if (!Ea.length) { Aa = 1; za.push(E(ya, "quantitativos", "Nenhum quantitativo lançado.")); }
else {
Aa = Ea.length;
V(xa).forEach(function (La) { za.push(La); });
Ba = Aa - za.length;
}
} else if (ya === "etp") {
var Fa = (xa.etp && xa.etp.campos) ? xa.etp.campos : {}, Ga = (xa.etp && xa.etp.justificativas) ? xa.etp.justificativas : {};
b.ETP_ELEMENTOS.forEach(function (La) {
Aa++;
if (!h(Fa[La.id]) || (!La.obrigatorio && !h(Ga[La.id]))) Ba++;
else za.push(E(ya, La.id, La.obrigatorio ? "ETP, elemento " + La.id + " é obrigatório (art. 18, §2º): " + La.nome + "." : "ETP, elemento " + La.id + ": preencha ou justifique por que não se aplica."));
});
} else if (ya === "riscos") {
var Ha = i(xa.riscos);
if (!Ha.length) { Aa = 1; za.push(E(ya, "riscos", "Nenhum risco avaliado; use a biblioteca do tipo de objeto.")); }
else {
Ha.forEach(function (La, Ma) {
Aa++;
if (h(La.alocacao) || !f(La.prob) || !f(La.impacto)) za.push(E(ya, "riscos." + Ma, "Risco «" + La.descricao + "»: falta alocação, probabilidade ou impacto."));
else Ba++;
});
}
} else if (ya === "orcamento") {
Ca("orcamentoId", xa.orcamentoId, "Vincule o orçamento de referência.");
Ca("base", xa.orcamentoRef ? xa.orcamentoRef.base : null, "Declare a base de preços do orçamento.");
Ca("competencia", xa.orcamentoRef ? xa.orcamentoRef.competencia : null, "Declare a competência (data-base) do orçamento.");
var Ia = xa.preparo && xa.preparo.orcamento ? xa.preparo.orcamento : null;
if (Ia && Ia.leituraPdf && Ia.leituraPdf.ok !== true && Ia.leituraPdf.conferida !== true) {
Aa++; za.push(E(ya, "leituraPdf", "Conferir a leitura do PDF da planilha (nota " + Ia.leituraPdf.nota + "): " + (Ia.leituraPdf.motivos && Ia.leituraPdf.motivos.length ? Ia.leituraPdf.motivos.join("; ") : "a leitura automática não passou na conferência") + "."));
}
if (xa.preparo && xa.preparo.oferta && xa.preparo.oferta.escopo && h(xa.orcamentoId)) {
Aa++; za.push(E(ya, "orcamentoPeloEscopo", "A pasta não tem planilha orçamentária: use «Orçar pelo escopo (IA)» (a cobrança por uso é confirmada antes de qualquer IA) ou salve a planilha em .xlsx e monte de novo."));
}
} else if (ya === "tr") {
Ca("objeto", xa.tr ? xa.tr.objeto : null, "TR/PB: falta a descrição do objeto.");
Ca("medicao", xa.tr ? xa.tr.medicao : null, "TR/PB: falta o critério de medição.");
Ca("recebimento", xa.tr ? xa.tr.recebimento : null, "TR/PB: falta o critério de recebimento.");
} else if (ya === "parametros") {
b.PARAMETROS_ORDEM.forEach(function (La) {
var Ma = xa.parametros && xa.parametros[La] ? xa.parametros[La].valor : null;
if (La === "sigiloso" && h(Ma)) Ma = xa.sigiloso;
Aa++;
if (h(Ma)) za.push(E(ya, La, "Parâmetro «" + b.PARAMETROS[La].nome + "» sem valor: " + b.PARAMETROS[La].fonte + "."));
else Ba++;
});
} else if (ya === "minuta") {
Aa = 1;
if (xa.pacote && xa.pacote.geradoEm) Ba = 1; else za.push(E(ya, "pacote", "A minuta e os anexos ainda não foram gerados."));
} else if (ya === "conformidade") {
Aa = 2;
if (xa.parecer) Ba++; else za.push(E(ya, "parecer", "Falta o parecer jurídico (art. 53)."));
if (ra.podePublicar(xa)) Ba++; else za.push(E(ya, "publicacao", "Publicação trancada: parecer ausente, desfavorável ou com ressalva sem resposta/ciência."));
}
var Ja = Aa ? Math.floor(Ba * 100 / Aa) : 0;
var Ka = xa.passos && xa.passos[ya] ? xa.passos[ya].conferido === true : false;
return { id: ya, pct: Ja, pendencias: za, conferido: Ka };
}
function G(xa) {
var ya = {}, za = 0, Aa = [], Ba = true;
B.forEach(function (Ca) {
var Da = F(xa, Ca.id);
ya[Ca.id] = Da; za += Da.pct;
Da.pendencias.forEach(function (Ea) { Aa.push(Ea); });
if (Da.pct < 100 || !Da.conferido) Ba = false;
});
return { passos: ya, geral: Math.floor(za / B.length), pendencias: Aa, pronto: Ba };
}
function H(xa) {
var ya = k(xa), za = [], Aa = 0;
if (!ya) return za;
Object.keys(b.TIPOS_OBJETO).forEach(function (Ba) {
var Ca = [], Da = 0;
b.TIPOS_OBJETO[Ba].palavras.forEach(function (Ea) {
var Fa = new RegExp("(^| )" + l(k(Ea)) + "(s|es)?( |$)");
if (Fa.test(ya)) { Ca.push(Ea); Da += (Ea.indexOf(" ") >= 0 ? 2 : 1); }
});
if (Da) za.push({ tipo: Ba, pontos: Da, termos: Ca, _o: Aa });
Aa++;
});
za.sort(function (Ba, Ca) { return Ca.pontos - Ba.pontos || Ba._o - Ca._o; });
za.forEach(function (Ba) { delete Ba._o; });
return za;
}
var I = /(?:^| )(?:rev(?:isao)?|r) ?(\d{1,2})(?= |$)/;
function J(xa) {
var ya = I.exec(xa);
if (!ya) return { revisao: null, revisaoNum: null, trecho: null };
var za = parseInt(ya[1], 10);
return { revisao: "R" + (za < 10 ? "0" : "") + za, revisaoNum: za, trecho: ya[0] };
}
var K = {};
function L(xa) {
if (!K[xa]) K[xa] = b.ACERVO_TIPOS[xa].regex ? new RegExp(b.ACERVO_TIPOS[xa].regex, "i") : null;
return K[xa];
}
var M = {};
function N(xa) {
if (!M[xa]) M[xa] = new RegExp("(^| )" + l(xa).replace(/ /g, " ") + "( |$)");
return M[xa];
}
function O(xa) {
var ya = k(String(xa === undefined || xa === null ? "" : xa).substring(0, 60000)), za = null;
if (!ya) return null;
Object.keys(b.ACERVO_TEXTO).forEach(function (Aa) {
var Ba = 0, Ca = [];
b.ACERVO_TEXTO[Aa].forEach(function (Da) {
if (N(Da[0]).test(ya)) { Ba += Da[1]; Ca.push(Da[0]); }
});
if (Ba < b.LIMITE_TEXTO) return;
if (!za || Ba > za.soma || (Ba === za.soma && b.ACERVO_TIPOS[Aa].prioridade > b.ACERVO_TIPOS[za.tipo].prioridade)) za = { tipo: Aa, soma: Ba, frases: Ca };
});
return za;
}
function P(xa) {
var ya = xa || {};
var za = String(ya.nome === undefined || ya.nome === null ? "" : ya.nome);
var Aa = !h(ya.ext) ? String(ya.ext).replace(/^\./, "").toLowerCase() : (/\.([A-Za-z0-9]+)$/.exec(za) ? /\.([A-Za-z0-9]+)$/.exec(za)[1].toLowerCase() : "");
var Ba = za.replace(/\.[A-Za-z0-9]{1,5}$/, "");
var Ca = k(Ba), Da = null;
var Ea = J(Ca);
var Fa = Ea.trecho ? Ca.replace(Ea.trecho, " ") : Ca;
var Ga = null;
Object.keys(b.ACERVO_TIPOS).forEach(function (Ja) {
var Ka = L(Ja);
if (!Ka) return;
var La = b.ACERVO_TIPOS[Ja], Ma = 0, Na = null, Oa = Ka.exec(Ca);
if (Oa) { Ma = 10 + Oa[0].length / 100; Na = "nome contém «" + Oa[0] + "»"; }
if (!Ma) return;
if (La.extensoes.indexOf(Aa) >= 0) Ma += 0.5;
if (!Ga || Ma > Ga.score || (Ma === Ga.score && La.prioridade > b.ACERVO_TIPOS[Ga.tipo].prioridade)) {
Ga = { tipo: Ja, score: Ma, motivo: Na, doNome: !!Oa };
}
});
if (!Ga && !h(ya.texto)) {
Da = O(ya.texto);
if (Da) Ga = { tipo: Da.tipo, score: 4, motivo: "classificado pelo conteúdo do PDF (páginas 1 e 2): " + Da.frases.map(function (Ja) { return "«" + Ja + "»"; }).join(", "), doNome: false, doConteudo: true };
}
if (!Ga && b.ACERVO_TIPOS.fotos.extensoes.indexOf(Aa) >= 0) Ga = { tipo: "fotos", score: 1, motivo: "extensão de imagem", doNome: false };
var Ha = Ga ? Ga.tipo : "outros";
var Ia = !Ga ? "baixa" : (Ga.doNome && b.ACERVO_TIPOS[Ha].extensoes.indexOf(Aa) >= 0 ? "alta" : (Ga.doNome ? "media" : "baixa"));
return {
tipo: Ha, disciplina: b.ACERVO_TIPOS[Ha].disciplina,
revisao: Ea.revisao, revisaoNum: Ea.revisaoNum, confianca: Ia,
motivo: Ga ? Ga.motivo : "nenhuma regra do acervo reconheceu o nome",
porConteudo: !!(Ga && Ga.doConteudo),
nomeBase: Fa.replace(/\s+/g, " ").replace(/^ | $/g, ""), ext: Aa
};
}
function Q(xa) { return h(xa.superadoPor); }
function R(xa) {
xa.forEach(function (za) { if (za.superadoMotivo === "revisao") { za.superadoPor = null; za.superadoMotivo = null; } });
var ya = {};
xa.forEach(function (za) {
if (!Q(za)) return;
var Aa = za.tipo + "|" + za.nomeBase;
(ya[Aa] = ya[Aa] || []).push(za);
});
Object.keys(ya).forEach(function (za) {
var Aa = ya[za];
if (Aa.length < 2) return;
var Ba = null;
Aa.forEach(function (Ea) { var Fa = Ea.revisaoNum === null ? -1 : Ea.revisaoNum; if (Ba === null || Fa > Ba) Ba = Fa; });
var Ca = Aa.filter(function (Ea) { return (Ea.revisaoNum === null ? -1 : Ea.revisaoNum) === Ba; });
var Da = Ca[0];
Aa.forEach(function (Ea) {
var Fa = Ea.revisaoNum === null ? -1 : Ea.revisaoNum;
if (Fa < Ba) { Ea.superadoPor = Da.id; Ea.superadoMotivo = "revisao"; }
});
});
}
function S(xa, ya) {
var za = e(xa);
za.documentos = i(za.documentos);
i(ya).forEach(function (Aa) {
var Ba = Aa && Aa.nome !== undefined ? String(Aa.nome) : "";
var Ca = h(Aa && Aa.sha) ? null : String(Aa.sha);
var Da = za.documentos.filter(function (Ia) { return Ia.nome === Ba && Ia.sha === Ca; })[0];
if (Da) return;
var Ea = P(Aa);
var Fa = "doc-" + (Ca ? Ca.substring(0, 12) : C(Ba));
var Ga = Ca ? za.documentos.filter(function (Ia) { return Ia.sha === Ca && Ia.superadoMotivo !== "repetido"; })[0] : null;
var Ha = {
id: Fa, nome: Ba, sha: Ca, tipo: Ea.tipo, disciplina: Ea.disciplina, revisao: Ea.revisao, revisaoNum: Ea.revisaoNum,
nomeBase: Ea.nomeBase, confianca: Ea.confianca, motivo: Ea.motivo, porConteudo: Ea.porConteudo,
rt: Aa && !h(Aa.rt) ? Aa.rt : null, origem: Aa && !h(Aa.origem) ? Aa.origem : null, data: Aa && !h(Aa.data) ? Aa.data : null,
superadoPor: null, superadoMotivo: null
};
if (Ga) {
Ha.id = Fa + "-" + (za.documentos.filter(function (Ia) { return Ia.sha === Ca; }).length + 1);
Ha.superadoPor = Ga.id; Ha.superadoMotivo = "repetido";
}
za.documentos.push(Ha);
});
R(za.documentos);
return za;
}
function T(xa) {
var ya = xa && b.TIPOS_OBJETO[xa.tipoObjeto];
if (!ya) return [];
var za = i(xa.documentos).filter(Q);
return ya.documentosExigidos.map(function (Aa) {
var Ba = za.filter(function (Ca) { return Ca.tipo === Aa; }).map(function (Ca) { return Ca.id; });
return { exigencia: Aa, nome: b.ACERVO_TIPOS[Aa].nome, porque: ya.porque[Aa], tem: Ba, situacao: Ba.length ? "ok" : "falta" };
});
}
function U(xa) {
var ya = xa && xa.origem;
return !!(ya && !h(ya.arquivo) && (!h(ya.pagina) || !h(ya.linha)));
}
function V(xa, ya) {
var za = ya !== undefined ? i(ya) : i(xa && xa.quantitativos);
var Aa = [];
za.forEach(function (Ba, Ca) {
if (!U(Ba)) {
var Da = !h(Ba.item) ? Ba.item : (!h(Ba.itemRef) ? Ba.itemRef : Ca + 1);
Aa.push({ passo: "quantitativos", campo: "origem", item: Da,
msg: "Item " + Da + ": quantidade sem origem (arquivo e página). Sem origem não entra no ETP nem no TR.",
corrigir: { passo: "quantitativos", campo: "origem", item: Da } });
}
});
return Aa;
}
function W(xa) { return i(xa && xa.quantitativos).filter(U); }
function X(xa, ya) {
var za = ya || {}, Aa = (xa.etp && xa.etp.campos) ? xa.etp.campos : {}, Ba = (xa.etp && xa.etp.justificativas) ? xa.etp.justificativas : {};
var Ca = {}, Da = [];
b.ETP_ELEMENTOS.forEach(function (Ia) { Ca[Ia.id] = h(Aa[Ia.id]) ? null : Aa[Ia.id]; });
if (Ca.I === null && !h(xa.justificativa)) Ca.I = xa.justificativa;
if (Ca.VII === null && !h(xa.objeto)) Ca.VII = xa.objeto;
var Ea = i(xa.quantitativos), Fa = Ea.filter(U);
var Ga = Ea.length - Fa.length;
if (Ca.IV === null && Fa.length) {
Ca.IV = { itens: Fa.length, comOrigem: Fa.length, semOrigem: Ga, memoria: Fa.map(function (Ia) { return { item: Ia.itemRef !== undefined ? Ia.itemRef : Ia.item, qtd: Ia.qtd, un: Ia.un, origem: Ia.origem }; }) };
}
var Ha = za.orcamento || {};
if (Ca.VI === null && f(Ha.total)) Ca.VI = { total: Ha.total, base: h(Ha.base) ? null : Ha.base, competencia: h(Ha.competencia) ? null : Ha.competencia };
b.ETP_ELEMENTOS.forEach(function (Ia) {
if (Ca[Ia.id] === null) {
if (Ia.obrigatorio) Da.push({ elemento: Ia.id, nivel: "vermelho", msg: "Obrigatório (art. 18, §2º): " + Ia.nome + "." });
else if (h(Ba[Ia.id])) Da.push({ elemento: Ia.id, nivel: "justificar", msg: "Preencha ou justifique por que não se aplica: " + Ia.nome + "." });
}
});
if (Ga > 0) Da.push({ elemento: "IV", nivel: "vermelho", msg: Ga + " quantitativo(s) sem origem ficam de fora da estimativa (art. 18, §1º, IV)." });
return { campos: Ca, lacunas: Da, fonte: b.ETP_FONTE };
}
function Y(xa) {
var ya = b.TIPOS_OBJETO[xa];
if (!ya) return [];
return ya.riscos.map(function (za) {
var Aa = e(b.BIBLIOTECA_RISCOS[za]);
Aa.fonte = "Biblioteca RA de riscos (texto sugerido — conferir); matriz de riscos: Lei 14.133/2021, art. 22";
Aa.sugerido = true;
return Aa;
});
}
function Z(xa, ya) {
var za = g(xa), Aa = g(ya);
if (za === null || Aa === null || za < 1 || za > 5 || Aa < 1 || Aa > 5 || Math.floor(za) !== za || Math.floor(Aa) !== Aa) return null;
var Ba = za * Aa;
return { valor: Ba, nivel: Ba >= 15 ? "critico" : (Ba >= 10 ? "alto" : (Ba >= 5 ? "medio" : "baixo")) };
}
function _(xa) {
if (xa && xa.recursoFederal === true) return b.REGULAMENTOS["federal-14133"];
return xa && xa.regulamentoId && b.REGULAMENTOS[xa.regulamentoId] ? b.REGULAMENTOS[xa.regulamentoId] : null;
}
function $(xa) {
var ya = xa.slice().sort(function (Aa, Ba) { return Aa - Ba; }), za = ya.length;
if (!za) return null;
return za % 2 ? ya[(za - 1) / 2] : (ya[za / 2 - 1] + ya[za / 2]) / 2;
}
function aa(xa, ya, za) {
var Aa = g(xa.valor);
if (Aa === null || Aa <= 0) return { ok: false, motivo: "valor ausente ou inválido", vermelho: false };
var Ba = Aa;
if (ya.tipo === "sistema_oficial" && ya.bases && ya.bases.indexOf(String(xa.base).toUpperCase()) < 0) {
return { ok: false, motivo: "base «" + xa.base + "» não é a base oficial do regulamento (" + ya.bases.join("/") + ")", vermelho: false };
}
if (ya.exigeDataHora) {
var Ca = t(xa.dataAcesso);
if (!Ca || !/^([01]\d|2[0-3]):[0-5]\d/.test(String(xa.horaAcesso === undefined || xa.horaAcesso === null ? "" : xa.horaAcesso))) {
return { ok: false, motivo: "sem data e hora de acesso (exigido por " + ya.fonte + ")", vermelho: true };
}
}
if (ya.validade && ya.validade.ref === "dataPrevistaEdital") {
var Da = t(za.dataPrevistaEdital), Ea = t(xa.dataColeta);
if (!Da) return { ok: false, motivo: "sem data prevista do edital para conferir a validade da cotação", vermelho: true, pendencia: "Informe a data prevista do edital." };
if (!Ea) return { ok: false, motivo: "cotação sem data de coleta", vermelho: true };
var Fa = u(Ea, ya.validade.meses);
if (Fa.getTime() < Da.getTime()) return { ok: false, motivo: "cotação de " + s(Ea) + " vencida: passa de " + ya.validade.meses + " meses até a data prevista do edital (" + s(Da) + ")", vermelho: true };
}
if (ya.validade && ya.validade.ref === "dataPesquisa") {
var Ga = t(za.dataPesquisa);
if (!Ga) return { ok: false, motivo: "sem data da pesquisa para conferir a validade da contratação similar", vermelho: true, pendencia: "Informe a data da pesquisa de preços." };
if (xa.emExecucao !== true) {
var Ha = t(xa.dataConclusao);
if (!Ha) return { ok: false, motivo: "contratação similar sem data de conclusão (e não marcada em execução)", vermelho: true };
if (u(Ha, 12).getTime() < Ga.getTime()) return { ok: false, motivo: "contratação concluída em " + s(Ha) + ": passa de 1 ano antes da data da pesquisa (" + s(Ga) + ")", vermelho: true };
}
if (ya.exigeIndice) {
var Ia = g(xa.fatorAtualizacao);
if (Ia === null || Ia <= 0) return { ok: false, motivo: "contratação similar sem índice de atualização de preços", vermelho: true };
Ba = n(m(Ba * Ia));
}
}
return { ok: true, motivo: null, vermelho: false, valor: Ba };
}
function ba(xa, ya, za, Aa) {
var Ba = Aa || {}, Ca = za, Da = i(ya);
var Ea = {
item: xa && xa.item !== undefined ? xa.item : null, regulamentoId: Ca ? Ca.id : null,
valor: null, metodo: null, fontesUsadas: [], descartadas: [], vermelhas: [], pendencias: [],
justificativaObrigatoria: false, regraDescarte: null, avisoDescarte: null, situacao: "pendente", fonte: Ca ? Ca.fonte : null
};
if (!Ca) { Ea.pendencias.push("Regulamento de pesquisa de preços não definido para o processo."); return Ea; }
var Fa = Ca.calculo.minimoPrecos;
var Ga = Ca.ordem[0];
if (Ga.umaFonteBasta && xa && !h(xa.codigo)) {
var Ha = Da.map(function (Qa, Ra) { return { f: Qa, i: Ra }; }).filter(function (Qa) {
return Qa.f.tipo === "sistema_oficial" && Ga.bases.indexOf(String(Qa.f.base).toUpperCase()) >= 0 && g(Qa.f.valor) !== null && g(Qa.f.valor) > 0;
});
if (Ha.length) {
Ea.valor = g(Ha[0].f.valor); Ea.metodo = "base_oficial";
Ea.fontesUsadas.push({ indice: Ha[0].i, tipo: "sistema_oficial", base: Ha[0].f.base, valor: Ea.valor, regra: Ga.fonte });
Ea.situacao = "ok";
return Ea;
}
}
var Ia = [], Ja = false;
Ea.naoUsadas = [];
Ca.ordem.forEach(function (Qa) {
if (Ja) {
Da.forEach(function (Ra, Sa) { if (Ra.tipo === Qa.tipo) Ea.naoUsadas.push({ indice: Sa, tipo: Ra.tipo, motivo: "o conjunto já estava completo em nível anterior da ordem do regulamento" }); });
return;
}
Da.forEach(function (Ra, Sa) {
if (Ra.tipo !== Qa.tipo) return;
var Ta = aa(Ra, Qa, Ba);
if (Ta.ok) {
Ia.push({ indice: Sa, tipo: Ra.tipo, valor: Ta.valor, nivel: Qa.ordem, regra: Qa.fonte, fornecedor: h(Ra.fornecedor) ? null : Ra.fornecedor, link: h(Ra.link) ? null : Ra.link });
} else {
Ea.descartadas.push({ indice: Sa, tipo: Ra.tipo, motivo: Ta.motivo, vermelho: Ta.vermelho, regra: Qa.fonte });
if (Ta.vermelho) Ea.vermelhas.push({ indice: Sa, tipo: Ra.tipo, motivo: Ta.motivo });
if (Ta.pendencia && Ea.pendencias.indexOf(Ta.pendencia) < 0) Ea.pendencias.push(Ta.pendencia);
}
});
if (Ia.length >= Fa) Ja = true;
});
Da.forEach(function (Qa, Ra) {
var Sa = Ca.ordem.some(function (Ta) { return Ta.tipo === Qa.tipo; });
if (!Sa) Ea.descartadas.push({ indice: Ra, tipo: Qa.tipo, motivo: "fonte do tipo «" + Qa.tipo + "» não é prevista no regulamento " + Ca.id, vermelho: false, regra: Ca.fonte });
});
var Ka = Ba.regraDescarte;
if (Ka && (f(Ka.abaixoPct) || f(Ka.acimaPct)) && Ia.length) {
var La = $(Ia.map(function (Qa) { return Qa.valor; }));
Ea.regraDescarte = { abaixoPct: f(Ka.abaixoPct) ? Ka.abaixoPct : null, acimaPct: f(Ka.acimaPct) ? Ka.acimaPct : null, mediana: La };
var Ma = [];
Ia.forEach(function (Qa) {
var Ra = f(Ka.abaixoPct) && Qa.valor < La * (1 - Ka.abaixoPct / 100) - 1e-9;
var Sa = f(Ka.acimaPct) && Qa.valor > La * (1 + Ka.acimaPct / 100) + 1e-9;
if (Ra || Sa) {
Ea.descartadas.push({ indice: Qa.indice, tipo: Qa.tipo, motivo: (Ra ? "abaixo de " + Ka.abaixoPct + "% da mediana (" : "acima de " + Ka.acimaPct + "% da mediana (") + La + ")", vermelho: false, regra: "regra de descarte configurada pelo órgão" });
} else Ma.push(Qa);
});
Ia = Ma;
} else {
Ea.avisoDescarte = "Nenhuma regra de descarte configurada: nenhum preço foi descartado por discrepância.";
}
Ea.fontesUsadas = Ia;
if (Ia.length < Fa) {
Ea.justificativaObrigatoria = true;
Ea.pendencias.push("Menos de " + Fa + " preços válidos (" + Ia.length + "): justificativa obrigatória aprovada pela autoridade (" + Ca.calculo.fonte + ").");
}
if (!Ia.length) { Ea.situacao = "sem_fonte"; Ea.pendencias.push("Nenhuma fonte válida para o item."); return Ea; }
var Na = Ba.metodo, Oa = Ia.map(function (Qa) { return Qa.valor; });
if (Ca.calculo.metodos.indexOf(Na) < 0) {
Ea.pendencias.push("Escolha o método de cálculo do preço de referência (média, mediana ou menor valor).");
Ea.situacao = "pendente";
return Ea;
}
var Pa = Na === "media" ? q(Oa.map(m)) / Oa.length / 100 : (Na === "mediana" ? $(Oa) : Math.min.apply(null, Oa));
Ea.valor = p(Pa, Ba); Ea.metodo = Na;
Ea.situacao = Ea.justificativaObrigatoria || Ea.pendencias.length ? "justificativa" : "ok";
return Ea;
}
function ca(xa, ya, za) {
var Aa = [], Ba = [];
i(xa).forEach(function (Ca, Da) {
var Ea = i(ya)[Da];
var Fa = Ea && f(Ea.valor) ? Ea.valor : null, Ga = g(Ca.qtd), Ha = null;
if (Fa !== null && Ga !== null) { Ha = p(Ga * Fa, za); Ba.push(m(Ha)); }
Aa.push({ item: Ca.item, descricao: Ca.descricao, un: Ca.un, qtd: Ga, unitario: Fa, total: Ha, situacao: Ea ? Ea.situacao : "sem_avaliacao", metodo: Ea ? Ea.metodo : null });
});
return { linhas: Aa, total: n(q(Ba)), semPreco: Aa.filter(function (Ca) { return Ca.total === null; }).length };
}
var da = { avaliarItem: ba, regulamentoEfetivo: _, mapa: ca };
function ea(xa, ya) {
var za = m(ya), Aa = [];
if (za === null || za <= 0) return Aa;
i(xa).forEach(function (Ba) {
var Ca = m(Ba.total !== undefined ? Ba.total : Ba.valor);
if (Ca === null) return;
if (Ca * 100 >= 4 * za) {
var Da = g(Ba.qtd);
Aa.push({ item: Ba.item, descricao: Ba.descricao, valor: n(Ca), pct: c.valor(Ca * 100 / za, "truncar2"), qtd: Da, un: Ba.un,
qtdMaxExigivel: Da === null ? null : Da / 2, fonte: "Lei 14.133/2021, art. 67, §§1º e 2º" });
}
});
return Aa;
}
function fa(xa, ya, za, Aa) {
var Ba = xa && xa.parametros && xa.parametros[ya] ? xa.parametros[ya].valor : null;
var Ca = b.PARAMETROS[ya];
return { id: ya, valor: h(Ba) ? null : Ba, sugerido: za, regra: Aa, fonte: Ca.fonte, conferir: Ca.conferir === true, pendencias: [] };
}
function ga(xa) {
var ya = b.TIPOS_OBJETO[xa];
if (!ya || h(ya.indiceReajuste)) return null;
var za = /DNIT/.test(ya.indiceReajuste), Aa = /^IPCA/.test(ya.indiceReajuste);
return { indice: ya.indiceReajuste, sugerido: true, fonte: b.PARAMETROS.reajuste.fonte,
regra: Aa ? "Serviço especial de engenharia (projeto, fiscalização, consultoria): IPCA (IBGE), índice geral de preços. Sugestão da casa; o órgão confirma." : za ? "Pavimentação e drenagem (obra de infraestrutura viária): índices setoriais do DNIT (SICRO). Sugestão da casa; o órgão confirma." : "Edificação, obra, reforma, ampliação, manutenção e serviço comum de engenharia: INCC-DI (FGV), índice setorial da construção civil. Sugestão da casa; o órgão confirma." };
}
var ha = {
sugerir: function (xa, ya) {
var za = ya || {}, Aa = za.tipoObjeto !== undefined ? za.tipoObjeto : (xa ? xa.tipoObjeto : null);
var Ba = b.TIPOS_OBJETO[Aa] || null, Ca = {}, Da = "Informe o tipo de objeto para o sistema sugerir.";
var Ea;
Ea = fa(xa, "modalidade", Ba ? (Ba.servicoComumEngenharia ? "pregão ou concorrência" : "concorrência") : null,
Ba ? (Ba.servicoComumEngenharia ? "Serviço comum de engenharia admite pregão ou concorrência." : "Obra e serviço especial de engenharia: concorrência; pregão não se aplica.") : Da);
if (!Ba) Ea.pendencias.push(Da);
Ca.modalidade = Ea;
Ea = fa(xa, "criterio_julgamento", Ba && Aa !== "servico_engenharia_especial" ? "menor preço" : null,
Ba ? (Aa === "servico_engenharia_especial" ? "Serviço especial: menor preço, maior desconto ou técnica e preço; decisão do órgão (art. 36 exige justificativa para técnica)." : "Obra e serviço comum: menor preço é o critério usual; alternativas: maior desconto, técnica e preço (justificar).") : Da);
Ea.opcoes = b.PARAMETROS.criterio_julgamento.opcoes; Ca.criterio_julgamento = Ea;
Ea = fa(xa, "regime_execucao", null, "Sem padrão: decisão do órgão. Contratação integrada parte de anteprojeto.");
Ea.opcoes = b.PARAMETROS.regime_execucao.opcoes; Ca.regime_execucao = Ea;
Ea = fa(xa, "sigiloso", null, "Escolha explícita, sem padrão. Sim liga a trava de vazamento do valor estimado.");
if (h(Ea.valor) && xa && (xa.sigiloso === true || xa.sigiloso === false)) Ea.valor = xa.sigiloso;
Ea.opcoes = [true, false]; Ca.sigiloso = Ea;
var Fa = f(za.totalEstimado) && i(za.linhas).length ? ea(za.linhas, za.totalEstimado) : null;
Ea = fa(xa, "parcelas_relevancia", Fa, "Itens com valor igual ou maior que 4% do total estimado; quantidade mínima exigível até 50% da parcela.");
if (Fa === null) Ea.pendencias.push("Informe o total estimado e as linhas do orçamento para calcular as parcelas de maior relevância.");
Ca.parcelas_relevancia = Ea;
var Ga = f(za.valorGrandeVulto) && f(za.totalEstimado) ? za.totalEstimado >= za.valorGrandeVulto : null;
Ea = fa(xa, "garantia_contrato", { pctMax: 5, pctMaxComJustificativa: 10, grandeVulto: Ga, seguroGarantiaRetomadaPctMax: 30 },
"Garantia até 5%; até 10% com justificativa de complexidade e risco; obra de grande vulto: seguro-garantia com cláusula de retomada até 30%.");
if (Ga === null) { Ea.conferir = true; Ea.pendencias.push("Valor de obra de grande vulto não informado: é atualizado por decreto (conferir); sem ele não se sabe se vale o seguro-garantia com retomada."); }
Ca.garantia_contrato = Ea;
Ca.exequibilidade = fa(xa, "exequibilidade", { inexequivelAbaixoPct: 75, garantiaAdicionalAbaixoPct: 85 }, "Abaixo de 75% do orçado: inexequível; abaixo de 85%: garantia adicional igual à diferença.");
var Ha = ga(Aa);
Ea = fa(xa, "reajuste", { indice: Ha ? Ha.indice : null, dataBase: h(za.dataBaseOrcamento) ? null : za.dataBaseOrcamento }, Ha ? Ha.regra + " Data-base igual à data do orçamento estimado." : "Índice sem padrão para este tipo (decisão do órgão); data-base igual à data do orçamento estimado.");
if (!Ha) Ea.pendencias.push("Escolha o índice de reajuste.");
if (Ea.sugerido.dataBase === null) Ea.pendencias.push("Informe a data do orçamento estimado (data-base do reajuste).");
Ca.reajuste = Ea;
Ea = fa(xa, "aditivo_teto", Ba ? { acrescimoPct: Ba.reforma ? 50 : 25, supressaoPct: 25 } : null, Ba ? (Ba.reforma ? "Reforma de edifício ou equipamento: acréscimo até 50%; supressão até 25%." : "Acréscimos e supressões até 25%.") : Da);
if (!Ba) Ea.pendencias.push(Da);
Ca.aditivo_teto = Ea;
Ca.recurso_prazo = fa(xa, "recurso_prazo", { diasUteis: 3 }, "Prazo de recurso: 3 dias úteis.");
["visita_tecnica", "consorcio", "subcontratacao", "amostra", "me_epp"].forEach(function (Ia) {
var Ja = fa(xa, Ia, null, b.PARAMETROS[Ia].como);
Ja.opcoes = [true, false]; Ja.pendencias.push("Responda sim ou não: o sistema não tem valor padrão."); Ca[Ia] = Ja;
});
return Ca;
},
parcelasRelevancia: ea
};
function ia(xa, ya) {
var za = xa.getFullYear();
if (!ya[za]) {
ya[za] = {};
d.doAno(za).forEach(function (Aa) { if (Aa.tipo === "nacional") ya[za][Aa.data] = Aa.nome; });
}
return !!ya[za][s(xa)];
}
function ja(xa, ya, za, Aa) {
var Ba = t(xa);
if (!Ba || !f(ya)) return null;
var Ca = {}, Da = {}, Ea = Aa && Aa.pularFacultativos === true, Fa = 0;
i(za).forEach(function (Ka) { if (t(Ka)) Da[String(Ka).substring(0, 10)] = true; });
var Ga = 0;
while (Fa < ya && Ga < 4000) {
Ba = new Date(Ba.getFullYear(), Ba.getMonth(), Ba.getDate() + 1, 12, 0, 0);
Ga++;
var Ha = Ba.getDay();
if (Ha === 0 || Ha === 6) continue;
if (Da[s(Ba)]) continue;
if (ia(Ba, Ca)) continue;
if (Ea) {
var Ia = Ba.getFullYear(), Ja = d.doAno(Ia).some(function (Ka) { return Ka.tipo === "facultativo" && Ka.data === s(Ba); });
if (Ja) continue;
}
Fa++;
}
return s(Ba);
}
function ka(xa, ya, za, Aa, Ba, Ca) {
var Da = {}, Ea = null, Fa = null;
b.PRAZO_PUBLICACAO.regras.forEach(function (Ka) { Da[Ka.id] = Ka; });
var Ga = j(ya).replace(/[ -]+/g, "_"), Ha = j(za).replace(/[ -]+/g, "_"), Ia = j(Aa).replace(/[ -]+/g, "_");
if (/integrada/.test(Ha) && !/semi/.test(Ha)) Fa = "contratacao_integrada";
else if (/semi/.test(Ha)) Fa = "semi_integrada";
else if (Ga === "maior_lance") Fa = "maior_lance";
else if (Ga === "tecnica_e_preco" || Ga === "melhor_tecnica" || Ga === "tecnica_preco") Fa = "tecnica_preco";
else if (Ga === "menor_preco" || Ga === "maior_desconto") {
if (/comum/.test(Ia)) Fa = "menor_preco_comum";
else if (/especial/.test(Ia)) Fa = "menor_preco_especial";
}
var Ja = { diasUteis: null, dataMinimaAbertura: null, regra: null, fonte: b.PRAZO_PUBLICACAO.fonte, conferir: true,
contagem: b.PRAZO_PUBLICACAO.contagem, pendencias: [] };
if (!Fa) { Ja.pendencias.push("Critério, regime ou natureza (comum/especial) insuficientes para definir o prazo mínimo do art. 55: informe-os."); return Ja; }
Ea = Da[Fa].dias; Ja.regra = Da[Fa];
Ja.diasUteis = Ea; Ja.fonte = Da[Fa].fonte; Ja.conferir = true;
if (!t(xa)) { Ja.pendencias.push("Informe a data de publicação do edital."); return Ja; }
Ja.dataMinimaAbertura = ja(xa, Ea, Ba, Ca);
return Ja;
}
function la(xa, ya) {
var za = m(xa), Aa = m(ya);
var Ba = { inexequivel: null, garantiaAdicional: null, pct: null, fonte: "Lei 14.133/2021, art. 59, §§4º e 5º", conferir: true };
if (za === null || Aa === null || Aa <= 0 || za < 0) { Ba.erro = "Valor da proposta ou orçado ausente/inválido."; return Ba; }
Ba.pct = c.valor(za * 100 / Aa, "truncar2");
Ba.inexequivel = za * 100 < 75 * Aa;
Ba.garantiaAdicional = za * 100 < 85 * Aa ? n(Aa - za) : 0;
return Ba;
}
var ma = 1;
var na = "Lei 14.133/2021";
function oa(xa, ya, za) {
var Aa = za || {}, Ba = [], Ca = {}, Da = {}, Ea = {};
function Fa(Na, Oa, Pa, Qa, Ra, Sa, Ta) {
Ba.push({ item: Na, tipo: Oa, gravidade: Pa, esperado: Qa, encontrado: Ra, fonte: Sa, sugestao: Ta });
}
i(xa).forEach(function (Na) { Ca[String(Na.item).replace(/^\s+|\s+$/g, "")] = Na; });
i(ya).forEach(function (Na) {
var Oa = String(Na.item).replace(/^\s+|\s+$/g, "");
if (Ea[Oa]) Fa(Oa, "item_duplicado", "alta", "uma linha por item", "item repetido na proposta", "Edital/TR (planilha da proposta)", "diligencia");
Ea[Oa] = true; Da[Oa] = Na;
});
Object.keys(Ca).forEach(function (Na) {
if (!Da[Na]) Fa(Na, "item_faltando", "alta", Ca[Na].descricao, "item ausente na proposta", "Edital/TR (planilha de referência é item travado)", "diligencia");
});
Object.keys(Da).forEach(function (Na) {
var Oa = Da[Na], Pa = Ca[Na];
if (!Pa) { Fa(Na, "item_a_mais", "alta", "item não consta da referência", Oa.descricao, "Edital/TR (planilha de referência é item travado)", "diligencia"); return; }
if (k(Oa.descricao) !== k(Pa.descricao)) Fa(Na, "descricao_alterada", "alta", Pa.descricao, Oa.descricao, "Edital/TR (descrição do item é travada)", "diligencia");
if (k(Oa.un) !== k(Pa.un)) Fa(Na, "unidade_alterada", "alta", Pa.un, Oa.un, "Edital/TR (unidade do item é travada)", "diligencia");
var Qa = g(Pa.qtd), Ra = g(Oa.qtd);
if (Qa !== null && (Ra === null || Math.abs(Ra - Qa) > 1e-9)) Fa(Na, "quantidade_alterada", "alta", Qa, Oa.qtd, "Edital/TR (quantidade do item é travada)", "diligencia");
var Sa = m(Pa.unitario), Ta = m(Oa.unitario);
if (Sa !== null && Ta !== null && Ta > Sa) Fa(Na, "sobrepreco_unitario", "media", n(Sa), n(Ta), "Edital/TR (preço unitário máximo) — conferir a cláusula do edital", "diligencia");
var Ua = m(Oa.total);
if (Ra !== null && Ta !== null && Ua !== null) {
var Va = m(p(Ra * n(Ta), Aa));
if (Math.abs(Ua - Va) > ma) Fa(Na, "erro_aritmetico", "media", n(Va), n(Ua), "Planilha da proposta: quantidade × unitário ≠ total", "diligencia");
}
});
var Ga = q(i(ya).map(function (Na) { return m(Na.total) === null ? 0 : m(Na.total); }));
var Ha = q(i(xa).map(function (Na) { return m(Na.total) === null ? 0 : m(Na.total); }));
var Ia = m(Aa.totalProposta);
if (Ia !== null && Ia !== Ga) Fa("TOTAL", "total_difere_da_soma", "media", n(Ga), n(Ia), "Planilha da proposta: total declarado ≠ soma das linhas", "diligencia");
var Ja = Ia !== null ? Ia : Ga;
var Ka = m(Aa.totalReferencia) !== null ? m(Aa.totalReferencia) : Ha;
var La = null;
if (Ka > 0 && i(ya).length) {
if (Ja > Ka) Fa("TOTAL", "total_acima_da_referencia", "alta", n(Ka), n(Ja), na + ", art. 59, III (acima do orçamento estimado)", "desclassificar");
La = la(n(Ja), n(Ka));
if (La.inexequivel) Fa("TOTAL", "inexequivel", "alta", ">= 75% de " + n(Ka), n(Ja) + " (" + La.pct + "%)", na + ", art. 59, III e §4º", "desclassificar");
else if (La.garantiaAdicional > 0) Fa("TOTAL", "garantia_adicional", "baixa", "garantia adicional de " + La.garantiaAdicional, n(Ja) + " (" + La.pct + "%)", na + ", art. 59, §5º", "ok");
}
var Ma = Ba.some(function (Na) { return Na.sugestao === "desclassificar"; }) ? "desclassificar" : (Ba.some(function (Na) { return Na.sugestao === "diligencia"; }) ? "diligencia" : "ok");
return { achados: Ba, sugestao: Ma, decisao: "do agente de contratação / comissão (o motor só sugere)",
resumo: { totalReferencia: n(Ka), totalProposta: n(Ja), somaProposta: n(Ga) }, exequibilidade: La };
}
function pa(xa, ya, za, Aa, Ba, Ca) {
xa.historico = i(xa.historico).concat([{ em: h(Ca) ? v() : Ca, quem: w(Ba), acao: ya, antes: za, depois: Aa }]);
if (!h(Ca)) xa.atualizadoEm = Ca;
}
var qa = ["favoravel", "com_ressalvas", "desfavoravel"];
var ra = {
enviar: function (xa, ya, za) {
A(ya, "enviar_juridico");
if (xa.status === "em_analise_juridica") return e(xa);
if (xa.status !== "rascunho" && xa.status !== "devolvido") throw new Error("O processo está «" + xa.status + "» e não pode ser enviado ao jurídico agora.");
var Aa = e(xa), Ba = Aa.status;
if (Aa.parecer) { Aa.pareceresAnteriores = i(Aa.pareceresAnteriores).concat([Aa.parecer]); Aa.parecer = null; }
Aa.status = "em_analise_juridica";
pa(Aa, "enviar_juridico", Ba, Aa.status, ya, za);
return Aa;
},
emitirParecer: function (xa, ya, za, Aa) {
A(za, "emitir_parecer");
var Ba = ya || {};
if (qa.indexOf(Ba.resultado) < 0) throw new Error("Resultado do parecer inválido: use favoravel, com_ressalvas ou desfavoravel.");
if (h(Ba.texto)) throw new Error("O parecer precisa de texto (art. 53).");
var Ca = i(Ba.ressalvas);
if (Ba.resultado === "com_ressalvas" && !Ca.length) throw new Error("Parecer com ressalvas precisa listar ao menos uma ressalva.");
if (Ba.resultado !== "com_ressalvas" && Ca.length) throw new Error("Só o parecer «com ressalvas» pode listar ressalvas.");
if (xa.parecer && xa.parecer.resultado === Ba.resultado && xa.parecer.texto === Ba.texto && xa.status !== "em_analise_juridica") return e(xa);
if (xa.status !== "em_analise_juridica") throw new Error("O parecer só pode ser emitido com o processo «em análise jurídica» (hoje: «" + xa.status + "»).");
var Da = e(xa), Ea = Da.status;
Da.parecer = { resultado: Ba.resultado, texto: Ba.texto, emitidoPor: w(za), emitidoEm: h(Aa) ? v() : Aa,
ressalvas: Ca.map(function (Fa, Ga) { return { idx: Ga, texto: typeof Fa === "string" ? Fa : Fa.texto, respondida: false, resposta: null, respondidoPor: null }; }),
ciencia: null };
Da.status = Ba.resultado === "favoravel" ? "parecer_favoravel" : (Ba.resultado === "desfavoravel" ? "devolvido" : "com_ressalvas");
pa(Da, "emitir_parecer:" + Ba.resultado, Ea, Da.status, za, Aa);
return Da;
},
responderRessalva: function (xa, ya, za, Aa, Ba) {
A(Aa, "responder_ressalva");
if (!xa.parecer || xa.parecer.resultado !== "com_ressalvas") throw new Error("Não há parecer com ressalvas para responder.");
var Ca = xa.parecer.ressalvas[ya];
if (!Ca) throw new Error("Ressalva " + ya + " não existe.");
if (h(za)) throw new Error("A resposta à ressalva não pode ficar em branco.");
if (Ca.respondida && Ca.resposta === za) return e(xa);
var Da = e(xa), Ea = Da.parecer.ressalvas[ya].respondida;
Da.parecer.ressalvas[ya].respondida = true; Da.parecer.ressalvas[ya].resposta = za; Da.parecer.ressalvas[ya].respondidoPor = w(Aa);
Da.parecer.ciencia = null;
pa(Da, "responder_ressalva:" + ya, Ea, true, Aa, Ba);
return Da;
},
darCiencia: function (xa, ya, za) {
A(ya, "emitir_parecer");
if (!xa.parecer || xa.parecer.resultado !== "com_ressalvas") throw new Error("Só há ciência a dar quando o parecer tem ressalvas.");
if (xa.parecer.ressalvas.some(function (Ca) { return !Ca.respondida; })) throw new Error("Ainda há ressalva sem resposta: a ciência só vem depois de todas respondidas.");
if (xa.parecer.ciencia) return e(xa);
var Aa = e(xa), Ba = Aa.status;
Aa.parecer.ciencia = { por: w(ya), em: h(za) ? v() : za };
Aa.status = "parecer_favoravel";
pa(Aa, "dar_ciencia", Ba, Aa.status, ya, za);
return Aa;
},
podePublicar: function (xa) {
var ya = xa && xa.parecer;
if (!ya) return false;
if (ya.resultado === "desfavoravel") return false;
if (ya.resultado === "favoravel") return true;
if (ya.resultado !== "com_ressalvas") return false;
if (i(ya.ressalvas).some(function (za) { return !za.respondida; })) return false;
return !!ya.ciencia;
}
};
function sa(xa) { return !(xa && xa.status === "em_analise_juridica"); }
var ta = ["valorEstimado", "totalEstimado", "orcamentoSintetico", "orcamentoAnalitico", "planilhaOrcamentaria", "mapaPesquisaPrecos", "curvaAbc", "composicoes"];
var ua = ["historico", "auditoria", "parecer.rascunho", "cpfSocio", "rgSocio", "enderecoResidencial", "cotacoesFornecedores.contato"];
var va = {
CAMPOS_SIGILOSOS: ta, NUNCA_PUBLICO: ua, fonte: "Lei 14.133/2021, art. 24; LGPD (Lei 13.709/2018)",
campoPublico: function (xa, ya) {
if (ua.indexOf(ya) >= 0) return false;
if (ta.indexOf(ya) >= 0) {
if (xa && xa.julgamentoConcluido === true) return true;
return !!xa && xa.sigiloso === false;
}
return true;
}
};
var wa = {
PASSOS: B,
novoProcesso: D, progresso: G,
sugerirTipoObjeto: H, classificarArquivo: P, classificarTexto: O,
adicionarDocumentos: S, checklistAcervo: T,
pendenciasQuantitativos: V, quantitativosValidos: W,
etpCampos: X, riscosSugeridos: Y, nivelRisco: Z,
pesquisaPrecos: da, parametros: ha,
indiceReajusteSugerido: ga,
prazoPublicacao: ka, exequibilidade: la, analisarProposta: oa,
pode: y, exigir: z, fluxoJuridico: ra, editavel: sa, sigilo: va,
diasUteisDepois: ja,
TOLERANCIA_CENTAVOS: ma
};
a.Cplpro = wa;
if (typeof module !== "undefined" && module.exports) module.exports = wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
