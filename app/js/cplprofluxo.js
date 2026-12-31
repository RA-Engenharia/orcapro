/*RA:5b14ca222112f5a2a06a9eafbf61a125:4a9306f9254a4babd438971f3cb34f96*/
(function (a) {
"use strict";
var b = a.Cplpro, c = a.CplproRegras;
if (typeof require === "function" && typeof module !== "undefined") {
if (!c) c = require("./cplproregras.js");
if (!b) b = require("./cplpro.js");
}
function d(I) { return I === undefined ? undefined : JSON.parse(JSON.stringify(I)); }
function e(I) { return Object.prototype.toString.call(I) === "[object Array]" ? I : []; }
function f(I) { return I === null || I === undefined || (typeof I === "string" && I.replace(/\s/g, "") === ""); }
function g(I) { return (I < 10 ? "0" : "") + I; }
function h(I) { return I.getFullYear() + "-" + g(I.getMonth() + 1) + "-" + g(I.getDate()); }
function i() { return h(new Date()); }
function j() { var I = new Date(); return h(I) + "T" + g(I.getHours()) + ":" + g(I.getMinutes()) + ":" + g(I.getSeconds()); }
function k(I) {
var J = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(I === null || I === undefined ? "" : I));
if (!J) return null;
var K = new Date(Number(J[1]), Number(J[2]) - 1, Number(J[3]), 12, 0, 0);
return h(K) === J[1] + "-" + J[2] + "-" + J[3] ? K : null;
}
function l(I) {
return String(I === null || I === undefined ? "" : I).toLowerCase()
.replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i")
.replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c").replace(/ñ/g, "n");
}
function m(I) { var J = typeof I === "number" ? I : Number(I); return isFinite(J) ? Math.round(Number(J.toPrecision(15)) * 100) : null; }
function n(I) {
var J = 5381, K = 0, L, M = String(I);
for (L = 0; L < M.length; L++) {
var N = M.charCodeAt(L);
J = ((J << 5) + J + N) % 4294967296;
K = (N + (K << 6) + (K << 16) - K) % 4294967296;
if (K < 0) K += 4294967296;
}
function O(P) { var Q = (P >>> 0).toString(16); while (Q.length < 8) Q = "0" + Q; return Q; }
return O(J) + O(K);
}
var o = {
demanda: "editar_dfd", acervo: "editar_acervo", quantitativos: "editar_quantitativos", etp: "editar_etp",
riscos: "editar_riscos", orcamento: "editar_orcamento", tr: "editar_tr", parametros: "editar_parametros",
minuta: "gerar_minuta", conformidade: "enviar_juridico"
};
var p = {
demanda: "requisitante", acervo: "requisitante", quantitativos: "engenharia", etp: "engenharia", riscos: "engenharia",
orcamento: "engenharia", tr: "engenharia", parametros: "cpl", minuta: "cpl", conformidade: "cpl"
};
var q = { ACAO_DO_PASSO: o, PAPEL_DO_PASSO: p };
q.papeisDe = function (I, J) {
if (!I) return [];
var K = e(J).filter(function (M) { return M && (M.usuarioId === I.id || M.id === I.id); })[0];
var L = K ? e(K.papeis).filter(function (M) { return !!c.PAPEIS[M]; }) : [];
if (I.gestor && L.indexOf("admin_orgao") < 0) L.push("admin_orgao");
return L;
};
q.papelPara = function (I, J) {
var K = e(I);
for (var L = 0; L < K.length; L++) if (b.pode(K[L], J)) return K[L];
return null;
};
q.pode = function (I, J) { return q.papelPara(I, J) !== null; };
q.exigir = function (I, J) {
var K = q.papelPara(I, J);
if (K) { b.exigir(K, J); return K; }
var L = e(I);
if (!L.length) throw new Error("Você ainda não tem perfil no CPLPRO. Peça ao administrador do órgão para definir o seu em «Pessoas e papéis».");
b.exigir(L[0], J);
return L[0];
};
q.motivoSemPermissao = function (I, J) {
try { q.exigir(I, J); return ""; } catch (K) { return String(K.message || K); }
};
q.quem = function (I, J) { return { nome: I, papel: J }; };
q.editavel = function (I) {
if (!I) return false;
if (I.status === "publicado") return false;
return b.editavel(I);
};
q.motivoTravado = function (I) {
if (!I) return "Sem processo.";
if (I.status === "em_analise_juridica") return "Em análise jurídica (art. 53): as peças ficam trancadas até o parecer.";
if (I.status === "publicado") return "Edital publicado: as peças não mudam mais.";
return "";
};
q.assinaturaConteudo = function (I) {
if (!I) return "";
var J = {};
Object.keys(I.parametros || {}).forEach(function (M) { J[M] = I.parametros[M] ? I.parametros[M].valor : null; });
var K = e(I.documentos).map(function (M) { return [M.id, M.tipo, M.sha, M.superadoPor]; });
var L = [I.tipoObjeto, I.secretaria, I.objeto, I.justificativa, I.pca, I.recursoFederal, I.sigiloso, I.regulamentoId,
I.dataPrevistaEdital, I.cronograma, I.orcamentoId, I.orcamentoRef, I.tr, I.edital, I.requisitante, I.prazoDesejado, I.etp, I.riscos, I.quantitativos, I.pesquisa, J, K];
if (I.cronogramaFisico) L.push(I.cronogramaFisico);
if (I.naturezaEspecial && I.naturezaEspecial.ativo === true) L.push(I.naturezaEspecial);
return n(JSON.stringify(L));
};
q.pacoteValido = function (I) {
return !!(I && I.pacote && I.pacote.geradoEm && I.pacote.assinatura === q.assinaturaConteudo(I));
};
q.normalizar = function (I) {
if (I && I.pacote && I.pacote.geradoEm && I.pacote.assinatura !== q.assinaturaConteudo(I)) {
I.pacote = { geradoEm: null, invalidadoEm: j(), motivo: "o conteúdo mudou depois de a minuta ser gerada" };
}
return I;
};
function r(I) {
var J = typeof I === "string" ? I : JSON.stringify(I);
if (J === undefined) J = "";
return J.length > 300 ? J.substring(0, 300) + "…" : J;
}
q.registrar = function (I, J, K, L, M, N) {
I.historico = e(I.historico).concat([{ em: f(N) ? j() : N, quem: M && typeof M === "object" ? M.nome : M, acao: J, antes: r(K), depois: r(L) }]);
I.atualizadoEm = f(N) ? j() : N;
return I;
};
q.diferencas = function (I, J, K) {
var L = {}, M = {}, N = false;
e(K).forEach(function (O) {
var P = I ? I[O] : undefined, Q = J ? J[O] : undefined;
if (JSON.stringify(P) !== JSON.stringify(Q)) { L[O] = P === undefined ? null : P; M[O] = Q === undefined ? null : Q; N = true; }
});
return N ? { antes: L, depois: M } : null;
};
q.conferirPasso = function (I, J, K, L, M) {
var N = o[J];
if (!N) throw new Error("Passo «" + J + "» não existe.");
var O = q.exigir(K, N);
if (!q.editavel(I)) throw new Error(q.motivoTravado(I));
var P = b.progresso(I).passos[J];
if (P.pct < 100) throw new Error("O passo ainda tem " + P.pendencias.length + " pendência(s). Corrija-as antes de conferir.");
var Q = d(I), R = Q.passos[J].conferido === true;
if (R) return Q;
Q.passos[J].conferido = true;
Q.passos[J].conferidoPor = L && L.nome !== undefined ? L.nome : L;
Q.passos[J].conferidoEm = f(M) ? j() : M;
q.registrar(Q, "conferir:" + J, false, true, { nome: L && L.nome !== undefined ? L.nome : L, papel: O }, M);
return Q;
};
q.desconferirPasso = function (I, J, K, L, M) {
var N = o[J];
if (!N) throw new Error("Passo «" + J + "» não existe.");
q.exigir(K, N);
if (!q.editavel(I)) throw new Error(q.motivoTravado(I));
var O = d(I);
if (!O.passos[J].conferido) return O;
O.passos[J].conferido = false;
q.registrar(O, "desconferir:" + J, true, false, L, M);
return O;
};
q.soltarConferencia = function (I, J) {
if (I && I.passos && I.passos[J] && I.passos[J].conferido) { I.passos[J].conferido = false; return true; }
return false;
};
q.passoAtual = function (I) {
var J = b.progresso(I);
for (var K = 0; K < b.PASSOS.length; K++) {
var L = b.PASSOS[K].id, M = J.passos[L];
if (M.pct < 100 || !M.conferido) return { id: L, ordem: K + 1, nome: b.PASSOS[K].nome, pct: M.pct };
}
var N = b.PASSOS[b.PASSOS.length - 1];
return { id: N.id, ordem: b.PASSOS.length, nome: N.nome, pct: 100 };
};
q.naturezaInfo = function (I) {
var J = I && c.TIPOS_OBJETO[I.tipoObjeto];
if (!J) return { natureza: null, padrao: null, marcada: false, justificativa: null };
var K = J.naturezaPrazo || (J.servicoComumEngenharia ? "comum" : "especial");
var L = I.naturezaEspecial, M = !!(L && L.ativo === true && !f(L.justificativa));
return { natureza: M ? "especial" : K, padrao: K, marcada: M, justificativa: M ? L.justificativa : null };
};
q.natureza = function (I) { return q.naturezaInfo(I).natureza; };
q.valorParametro = function (I, J) {
var K = I && I.parametros ? I.parametros[J] : null;
var L = K ? K.valor : null;
if (J === "sigiloso" && f(L) && I) L = I.sigiloso;
return f(L) ? null : L;
};
q.prazo = function (I) {
var J = (I && I.cronograma) || {};
var K = b.prazoPublicacao(I ? I.dataPrevistaEdital : null, q.valorParametro(I, "criterio_julgamento"),
q.valorParametro(I, "regime_execucao"), q.natureza(I), I ? I.feriadosLocais : []);
var L = q.naturezaInfo(I);
K.natureza = L.natureza; K.naturezaPadrao = L.padrao; K.naturezaMarcadaEspecial = L.marcada;
K.dataAbertura = f(J.dataAbertura) ? null : J.dataAbertura;
K.aberturaOk = K.dataMinimaAbertura && K.dataAbertura ? K.dataAbertura >= K.dataMinimaAbertura : null;
return K;
};
q.autorizar = function (I, J, K, L) {
var M = q.exigir(J, "autorizar_abertura");
if (I.status === "publicado") return d(I);
if (!b.fluxoJuridico.podePublicar(I)) throw new Error("A autorização só vem depois do parecer jurídico favorável (ou das ressalvas respondidas e com ciência).");
if (I.autorizacao && I.autorizacao.assinatura === q.assinaturaConteudo(I)) return d(I);
var N = d(I);
N.autorizacao = { por: K && K.nome !== undefined ? K.nome : K, papel: M, em: f(L) ? j() : L, assinatura: q.assinaturaConteudo(N) };
q.registrar(N, "autorizar_abertura", null, "autorizada", { nome: N.autorizacao.por, papel: M }, L);
return N;
};
q.bloqueiosPublicacao = function (I) {
var J = [];
if (!I) return ["Sem processo."];
if (I.status === "publicado") return ["Já publicado."];
var K = I.parecer;
if (!K) J.push("Falta o parecer jurídico (art. 53).");
else if (K.resultado === "desfavoravel") J.push("O parecer jurídico foi desfavorável: ajuste o processo e envie de novo.");
else if (!b.fluxoJuridico.podePublicar(I)) {
var L = e(K.ressalvas).filter(function (N) { return !N.respondida; }).length;
J.push(L ? L + " ressalva(s) do jurídico sem resposta." : "Falta a ciência do jurídico sobre as respostas às ressalvas.");
}
if (q.mudouDepoisDoParecer(I)) J.push("O processo mudou depois do envio (ou da ciência) do jurídico: envie de novo para o parecer cobrir o texto atual (art. 53).");
if (!I.autorizacao) J.push("Falta a autorização da autoridade competente para a abertura.");
else if (I.autorizacao.assinatura !== q.assinaturaConteudo(I)) J.push("O processo mudou depois da autorização: a autoridade precisa autorizar de novo.");
if (!q.pacoteValido(I)) J.push("Gere a minuta e os anexos (sem nenhum campo [PREENCHER]) sobre o conteúdo atual.");
if (!k(I.dataPrevistaEdital)) J.push("Informe a data de publicação do edital (passo 8).");
var M = q.prazo(I);
if (M.aberturaOk === false) J.push("A data de abertura está antes do mínimo do art. 55 (" + M.dataMinimaAbertura + ").");
else if (k(I.dataPrevistaEdital) && !M.dataAbertura) J.push("Informe a data de abertura das propostas (passo 8).");
return J;
};
q.podePublicar = function (I) { return q.bloqueiosPublicacao(I).length === 0; };
q.publicar = function (I, J, K, L, M) {
var N = q.exigir(J, "publicar");
if (I.status === "publicado") return d(I);
var O = q.bloqueiosPublicacao(I);
if (O.length) throw new Error("Publicação trancada: " + O[0] + (O.length > 1 ? " (e mais " + (O.length - 1) + ")" : ""));
if (!M || typeof M.total !== "number" || !e(M.linhas).length) throw new Error("Sem o orçamento de referência não dá para congelar o valor da publicação.");
var P = d(I), Q = P.status;
P.status = "publicado";
P.publicacao = { dataPublicacao: P.dataPrevistaEdital, dataAbertura: (P.cronograma || {}).dataAbertura || null, publicadoPor: K && K.nome !== undefined ? K.nome : K,
publicadoEm: f(L) ? j() : L, autorizadoPor: P.autorizacao.por, sigiloso: P.sigiloso !== false };
P.referenciaPublicada = { total: M.total, linhas: d(M.linhas), congeladoEm: P.publicacao.publicadoEm };
q.registrar(P, "publicar", Q, P.status, { nome: P.publicacao.publicadoPor, papel: N }, L);
return P;
};
function s(I) {
if (typeof I === "number") return isFinite(I) ? I : null;
if (I === null || I === undefined) return null;
var J = String(I).replace(/R\$/gi, "").replace(/\s/g, "");
if (!J) return null;
if (J.indexOf(",") >= 0) J = J.replace(/\./g, "").replace(",", ".");
var K = Number(J);
return isFinite(K) ? K : null;
}
var t = [
{ chave: "item", nomes: ["item", "n item", "no item", "n", "numero", "num", "nº", "n°"] },
{ chave: "descricao", nomes: ["descricao", "discriminacao", "servico", "servicos", "especificacao", "descricao do servico", "descricao dos servicos"] },
{ chave: "un", nomes: ["un", "und", "unid", "unidade", "un."] },
{ chave: "qtd", nomes: ["qtd", "quant", "quantidade", "qtde", "quant."] },
{ chave: "unitario", nomes: ["preco unitario", "valor unitario", "p unitario", "pu", "unitario", "preco unit", "valor unit", "p. unit", "preco unitario com bdi", "unitario com bdi", "valor unitario com bdi", "pu com bdi"] },
{ chave: "total", nomes: ["total", "preco total", "valor total", "total item", "total do item", "total com bdi", "valor total com bdi"] }
];
function u(I) {
var J = {}, K = 0;
e(I).forEach(function (L, M) {
var N = l(L).replace(/[().:]/g, " ").replace(/\s+/g, " ").replace(/^ | $/g, "");
if (!N) return;
t.forEach(function (O) {
if (J[O.chave] !== undefined) return;
if (O.nomes.indexOf(N) >= 0 || (O.chave === "unitario" && /unit/.test(N) && !/total/.test(N)) || (O.chave === "total" && /^(valor |preco )?total/.test(N))) { J[O.chave] = M; K++; }
});
});
return K >= 4 && J.item !== undefined && J.qtd !== undefined && J.unitario !== undefined ? J : null;
}
var v = { item: "Item", descricao: "Descrição", un: "Unidade", qtd: "Quantidade", unitario: "Preço unitário", total: "Total" };
function w(I) { var J = "", K = I + 1; while (K > 0) { var L = (K - 1) % 26; J = String.fromCharCode(65 + L) + J; K = Math.floor((K - 1) / 26); } return J; }
q.proposta = {
ler: function (I) {
var J = e(I), K = -1, L = null, M;
for (M = 0; M < J.length && M < 60; M++) { L = u(J[M]); if (L) { K = M; break; } }
if (!L) return { erro: "Não achei o cabeçalho da planilha. Procurei as colunas Item, Descrição, Unidade, Quantidade, Preço unitário e Total na parte de cima da planilha." };
var N = [], O = null, P = 0;
for (M = K + 1; M < J.length; M++) {
var Q = e(J[M]);
var R = Q[L.item] === undefined || Q[L.item] === null ? "" : String(Q[L.item]).replace(/^\s+|\s+$/g, "");
var S = Q.map(function (W) { return l(W); }).join(" ");
if (!R) {
if (/\btotal\b|valor global|preco global/.test(S) && L.total !== undefined && s(Q[L.total]) !== null) O = s(Q[L.total]);
if (!Q.some(function (W) { return !f(W); })) P++;
continue;
}
if (/^total/.test(l(R))) { if (L.total !== undefined && s(Q[L.total]) !== null) O = s(Q[L.total]); continue; }
var T = s(Q[L.qtd]), U = s(Q[L.unitario]), V = L.total !== undefined ? s(Q[L.total]) : null;
if (T === null && U === null) continue;
N.push({ item: R, descricao: L.descricao !== undefined && Q[L.descricao] !== undefined ? String(Q[L.descricao]) : "",
un: L.un !== undefined && Q[L.un] !== undefined ? String(Q[L.un]) : "", qtd: T, unitario: U, total: V });
}
if (!N.length) return { erro: "O cabeçalho foi achado, mas não há linha de preço abaixo dele." };
return { linhas: N, totalDeclarado: O, colunas: "colunas lidas: " + t.filter(function (W) { return L[W.chave] !== undefined; }).map(function (W) { return v[W.chave] + " (" + w(L[W.chave]) + ")"; }).join(", ") };
}
};
q.analisarProposta = function (I, J, K) {
var L = I && I.referenciaPublicada;
if (!L) throw new Error("O edital ainda não foi publicado: não há referência congelada para comparar.");
var M = e(L.linhas).map(function (N) { return { item: N.item, descricao: N.descricao, un: N.un, qtd: N.qtd, unitario: N.unitario, total: N.total }; });
return b.analisarProposta(M, J.linhas, { totalProposta: J.totalDeclarado, totalReferencia: L.total, modoArredondamento: K });
};
q.decidirProposta = function (I, J, K, L, M, N) {
var O = q.exigir(L, "analisar_propostas");
var P = ["classificar", "diligencia", "desclassificar"];
if (P.indexOf(K.acao) < 0) throw new Error("Decisão inválida: use classificar, diligencia ou desclassificar.");
if (K.acao !== "classificar" && f(K.motivo)) throw new Error("Escreva o motivo da decisão: ele vai no documento enviado ao licitante.");
var Q = d(I), R = e(Q.propostas).filter(function (T) { return T.id === J; })[0];
if (!R) throw new Error("Proposta não encontrada.");
var S = R.decisao ? R.decisao.acao : null;
R.decisao = { acao: K.acao, motivo: f(K.motivo) ? null : K.motivo, itens: e(K.itens), por: M && M.nome !== undefined ? M.nome : M, papel: O, em: f(N) ? j() : N };
q.registrar(Q, "proposta:" + K.acao + ":" + R.id, S, K.acao, { nome: R.decisao.por, papel: O }, N);
return Q;
};
var x = /^(SINAPI|SICRO|SIURB)/i;
q.itemTemBase = function (I) {
var J = String((I && (I.baseFonte || (I.item && I.item.baseFonte))) || "");
return !!(I && !f(I.codigo) && x.test(J));
};
q.pesquisar = function (I, J, K) {
var L = b.pesquisaPrecos.regulamentoEfetivo(I), M = I.pesquisa || {}, N = M.itens || {};
var O = { dataPrevistaEdital: I.dataPrevistaEdital, dataPesquisa: M.dataPesquisa, metodo: M.metodo, regraDescarte: M.regraDescarte, modoArredondamento: K };
var P = [], Q = [];
e(J).forEach(function (S) {
Q.push({ item: S.numero, descricao: S.descricao, un: S.unidade, qtd: S.quantidade });
if (q.itemTemBase(S)) {
P.push({ item: S.numero, valor: S.custoUnitario, metodo: "base_oficial", situacao: "ok", comBase: true, regulamentoId: L ? L.id : null });
return;
}
var T = N[S.numero] || {};
var U = b.pesquisaPrecos.avaliarItem({ item: S.numero, codigo: S.codigo }, e(T.fontes), L, O);
U.justificativa = f(T.justificativa) ? null : T.justificativa;
if (U.justificativaObrigatoria && U.justificativa) U.situacao = U.valor !== null ? "ok_justificado" : U.situacao;
P.push(U);
});
var R = b.pesquisaPrecos.mapa(Q, P, { modoArredondamento: K });
return { avaliacoes: P, mapa: R, regulamento: L, semBase: P.filter(function (S) { return !S.comBase; }).length };
};
function y(I, J) {
var K = I && I.cronogramaFisico, L = e(K && K.etapas), M = e(J && J.etapas);
if (!L.length || L.length !== M.length) return null;
function N(S) { return String(S == null ? "" : S).replace(/\s+/g, " ").trim().toLowerCase(); }
var O, P = Number(K.meses) || 0, Q = [], R = [];
for (O = 0; O < L.length; O++) {
if (N(L[O].nome) !== N(M[O].nome)) return null;
if (e(L[O].pct).length < P || !P) return null;
Q.push({ meses: e(L[O].pct).slice(0, P).map(function (S) { return Number(S) || 0; }) });
}
for (O = 1; O <= P; O++) R.push(O + "º mês");
return { meses: P, etapas: Q, rotulos: R };
}
q.cronogramaParaPacote = y;
q.opcoesPacoteReferencia = function (I, J, K, L) {
L = L || {}; I = I || {};
var M = q.pesquisar(I, e(K && K.linhas), K && K.modo ? K.modo : undefined);
var N = (I.pesquisa || {}).itens || {}, O = {};
Object.keys(N).forEach(function (S) { O[S] = e(N[S] && N[S].fontes); });
var P = I.orcamentoRef || {}, Q = {
pesquisa: { avaliacoes: M.avaliacoes, fontes: O, regulamento: M.regulamento },
recursoFederal: I.recursoFederal === true,
totalEsperado: K ? K.precoVenda : undefined,
orgao: { nome: L.orgaoNome || "" },
objeto: I.objeto || "", processo: C(I), data: L.hoje || "",
empresa: L.empresa || {}, bases: e(L.bases)
};
if (!f(P.competencia)) Q.dataBase = (f(P.base) ? "" : P.base + " — ") + P.competencia;
var R = y(I, J);
if (R) Q.cronograma = R;
return Q;
};
var z = {
processo: ["codigo", "objeto", "secretaria", "passo", "passoNome", "pct", "status", "statusRotulo"],
prazo: ["codigo", "objeto", "tipo", "tipoRotulo", "data", "dias"],
pendenciaPapel: ["papel", "papelNome", "total"],
publicado: ["codigo", "objeto", "dataPublicacao"]
};
q.CAMPOS_PAINEL = z;
var A = { rascunho: "Em preparo", em_analise_juridica: "No jurídico", com_ressalvas: "Com ressalvas", parecer_favoravel: "Parecer favorável", devolvido: "Devolvido pelo jurídico", publicado: "Publicado" };
q.STATUS_ROTULO = A;
function B(I, J) {
var K = {};
J.forEach(function (L) { if (I[L] !== undefined) K[L] = I[L]; });
return K;
}
function C(I) { return String(I.id || "").replace(/^prc-/, "").substring(0, 6).toUpperCase(); }
function D(I) {
var J = String(I.objeto || "").replace(/\s+/g, " ");
return J.length > 90 ? J.substring(0, 87) + "…" : J;
}
function E(I, J) {
var K = k(I), L = k(J);
return K && L ? Math.round((L.getTime() - K.getTime()) / 86400000) : null;
}
function F(I, J) {
var K = k(I); if (!K) return null;
var L = new Date(K.getFullYear(), K.getMonth() + J, 1, 12, 0, 0), M = new Date(L.getFullYear(), L.getMonth() + 1, 0, 12, 0, 0).getDate();
return h(new Date(L.getFullYear(), L.getMonth(), Math.min(K.getDate(), M), 12, 0, 0));
}
q.fimPrazoRecurso = function (I) {
if (!I || f(I.resultadoEm)) return null;
var J = q.valorParametro(I, "recurso_prazo");
var K = J && typeof J === "object" && typeof J.diasUteis === "number" ? J.diasUteis : 3;
return b.diasUteisDepois(I.resultadoEm, K, I.feriadosLocais);
};
q.cotacaoVence = function (I) {
var J = b.pesquisaPrecos.regulamentoEfetivo(I), K = null;
if (!J) return null;
J.ordem.forEach(function (N) { if (N.tipo === "cotacao" && N.validade) K = N; });
if (!K) return null;
var L = null;
var M = (I.pesquisa && I.pesquisa.itens) || {};
Object.keys(M).forEach(function (N) {
e(M[N].fontes).forEach(function (O) {
if (O.tipo !== "cotacao" || !k(O.dataColeta)) return;
var P = F(O.dataColeta, K.validade.meses);
if (P && (!L || P < L)) L = P;
});
});
return L;
};
q.painel = function (I, J) {
var K = e(I), L = J || i();
var M = K.filter(function (V) { return V.status !== "publicado"; });
var N = {}, O = [], P = [], Q = {}, R = [];
b.PASSOS.forEach(function (V) { N[V.id] = { passo: V.id, ordem: V.ordem, passoNome: V.nome, total: 0, processos: [] }; });
M.forEach(function (V) {
var W = q.passoAtual(V), X = C(V);
N[W.id].total++;
var Y = B({ codigo: X, objeto: D(V), secretaria: V.secretaria || "", passo: W.ordem, passoNome: W.nome, pct: b.progresso(V).geral, status: V.status, statusRotulo: A[V.status] || V.status }, z.processo);
N[W.id].processos.push(Y); O.push(Y);
var Z = b.progresso(V);
Z.pendencias.forEach(function (aa) { var ba = p[aa.passo] || "cpl"; Q[ba] = (Q[ba] || 0) + 1; });
var _ = q.cotacaoVence(V);
if (_) P.push(B({ codigo: X, objeto: D(V), tipo: "cotacao", tipoRotulo: "Cotação vence", data: _, dias: E(L, _) }, z.prazo));
if (V.parecer && V.parecer.resultado === "com_ressalvas") {
var $ = e(V.parecer.ressalvas).filter(function (aa) { return !aa.respondida; }).length;
if ($) P.push(B({ codigo: X, objeto: D(V), tipo: "ressalva", tipoRotulo: $ + " ressalva(s) do jurídico em aberto", data: V.parecer.emitidoEm ? String(V.parecer.emitidoEm).substring(0, 10) : null, dias: null }, z.prazo));
}
});
K.forEach(function (V) {
var W = C(V);
if (V.status === "publicado" && V.publicacao) {
R.push({ p: V, d: V.publicacao.dataPublicacao || "" });
var X = (V.publicacao && V.publicacao.dataAbertura) || (V.cronograma && V.cronograma.dataAbertura);
if (X && X >= L) P.push(B({ codigo: W, objeto: D(V), tipo: "abertura", tipoRotulo: "Abertura das propostas", data: X, dias: E(L, X) }, z.prazo));
var Y = q.fimPrazoRecurso(V);
if (Y && Y >= L) P.push(B({ codigo: W, objeto: D(V), tipo: "recurso", tipoRotulo: "Fim do prazo de recurso", data: Y, dias: E(L, Y) }, z.prazo));
} else if (V.status !== "publicado" && V.cronograma && V.cronograma.dataAbertura && V.cronograma.dataAbertura >= L) {
P.push(B({ codigo: W, objeto: D(V), tipo: "abertura", tipoRotulo: "Abertura prevista", data: V.cronograma.dataAbertura, dias: E(L, V.cronograma.dataAbertura) }, z.prazo));
}
});
P = P.filter(function (V) { return V.dias === null || V.dias >= 0; }).sort(function (V, W) { return String(V.data || "9999") < String(W.data || "9999") ? -1 : 1; });
var S = L.substring(0, 7);
var T = R.filter(function (V) { return String(V.d).substring(0, 7) === S; }).map(function (V) {
return B({ codigo: C(V.p), objeto: D(V.p), dataPublicacao: V.d }, z.publicado);
});
var U = Object.keys(Q).map(function (V) { return B({ papel: V, papelNome: c.PAPEIS[V] ? c.PAPEIS[V].nome : V, total: Q[V] }, z.pendenciaPapel); })
.sort(function (V, W) { return W.total - V.total; });
return {
geradoEm: L,
quadros: [
{ id: "passos", titulo: "Processos por passo", itens: b.PASSOS.map(function (V) { return { passo: N[V.id].ordem, passoNome: V.nome, total: N[V.id].total }; }), processos: O },
{ id: "prazos", titulo: "Próximos prazos", itens: P },
{ id: "pendencias", titulo: "Pendências por responsável", itens: U },
{ id: "publicados", titulo: "Publicados no mês", itens: T, total: T.length }
]
};
};
q.conformidade = function (I, J) {
var K = J || {}, L = b.progresso(I), M = [];
function N(T, U, V, W, X, Y) { M.push({ id: T, texto: U, artigo: V, ok: !!W, detalhe: X || "", passo: Y || null }); }
var O = L.passos.etp.pct === 100;
N("demanda", "Demanda formalizada, com justificativa e previsão no plano de contratações", "Lei 14.133/2021, art. 18, caput", L.passos.demanda.pct === 100, L.passos.demanda.pendencias.length ? L.passos.demanda.pendencias[0].msg : "", "demanda");
N("etp", "Estudo técnico preliminar com os elementos obrigatórios", "Lei 14.133/2021, art. 18, §§1º e 2º", O, O ? "" : L.passos.etp.pendencias[0].msg, "etp");
N("riscos", "Riscos avaliados e alocados (matriz de riscos)", "Lei 14.133/2021, art. 22", L.passos.riscos.pct === 100, L.passos.riscos.pendencias.length ? L.passos.riscos.pendencias[0].msg : "", "riscos");
var P = K.pesquisa;
var Q = !!P && P.avaliacoes.every(function (T) { return T.comBase || T.situacao === "ok" || T.situacao === "ok_justificado"; });
N("pesquisa", "Pesquisa de preços pelas fontes do regulamento, com mínimo de preços ou justificativa", "Lei 14.133/2021, art. 23", Q, !P ? "Orçamento de referência não vinculado." : (Q ? "" : "Há item sem preço de referência fechado."), "orcamento");
N("orcamento", "Orçamento de referência vinculado, com base e competência declaradas", "Lei 14.133/2021, art. 23, §§1º e 2º", L.passos.orcamento.pct === 100, L.passos.orcamento.pendencias.length ? L.passos.orcamento.pendencias[0].msg : "", "orcamento");
N("tr", "Termo de referência / projeto básico com objeto, medição e recebimento", "Lei 14.133/2021, art. 6º, XXIII e XXV", L.passos.tr.pct === 100, L.passos.tr.pendencias.length ? L.passos.tr.pendencias[0].msg : "", "tr");
N("sigilo", "Sigilo do orçamento decidido de forma explícita", "Lei 14.133/2021, art. 24", I.sigiloso === true || I.sigiloso === false, I.sigiloso === null || I.sigiloso === undefined ? "Responda sim ou não no passo 8." : "", "parametros");
var R = q.prazo(I);
N("prazo", "Abertura respeita o prazo mínimo desde a publicação", "Lei 14.133/2021, art. 55", R.aberturaOk === true, R.aberturaOk === false ? "Mínimo: " + R.dataMinimaAbertura : (R.pendencias[0] || "Informe a data de abertura."), "parametros");
N("pacote", "Minuta do edital e anexos gerados sem campo [PREENCHER]", "Lei 14.133/2021, art. 25 e art. 18", q.pacoteValido(I), q.pacoteValido(I) ? "" : "Gere os documentos no passo 9.", "minuta");
var S = I.parecer;
N("parecer", "Parecer jurídico favorável (ou ressalvas respondidas e com ciência)", "Lei 14.133/2021, art. 53", b.fluxoJuridico.podePublicar(I), S ? "Resultado: " + ({ favoravel: "favorável", com_ressalvas: "favorável com ressalvas", desfavoravel: "desfavorável" }[S.resultado] || S.resultado) : "Ainda não enviado/emitido.", "conformidade");
return M;
};
q.bloqueiosEnvio = function (I) {
var J = b.progresso(I), K = [];
b.PASSOS.forEach(function (L) {
if (L.id === "conformidade") return;
var M = J.passos[L.id];
if (M.pct < 100) K.push("Passo " + L.ordem + " (" + L.nome + ") tem " + M.pendencias.length + " pendência(s).");
else if (!M.conferido) K.push("Passo " + L.ordem + " (" + L.nome + ") ainda não foi conferido.");
});
if (!q.pacoteValido(I)) K.unshift("A minuta e os anexos precisam estar gerados sobre o conteúdo atual (passo 9).");
return K;
};
q.mudouDepoisDoParecer = function (I) { return !!(I && I.assinaturaEnviada && I.assinaturaEnviada !== q.assinaturaConteudo(I)); };
q.podeReenviar = function (I) {
return !!I && (I.status === "rascunho" || I.status === "devolvido" || ((I.status === "parecer_favoravel" || I.status === "com_ressalvas") && q.mudouDepoisDoParecer(I)));
};
q.enviarJuridico = function (I, J, K, L) {
var M = q.exigir(J, "enviar_juridico");
if (I.status === "em_analise_juridica") return d(I);
if (!q.podeReenviar(I)) throw new Error("O processo está «" + (A[I.status] || I.status) + "» e não pode ser enviado ao jurídico agora.");
var N = q.bloqueiosEnvio(I);
if (N.length) throw new Error("Não dá para enviar ainda: " + N[0]);
var O = I;
if (I.status === "parecer_favoravel" || I.status === "com_ressalvas") {
O = d(I); O.status = "devolvido";
q.registrar(O, "reenvio_por_alteracao", I.status, "devolvido", { nome: K && K.nome !== undefined ? K.nome : K, papel: M }, L);
}
var P = b.fluxoJuridico.enviar(O, { nome: K && K.nome !== undefined ? K.nome : K, papel: M }, f(L) ? j() : L);
P.assinaturaEnviada = q.assinaturaConteudo(P);
P.autorizacao = null;
return P;
};
q.darCiencia = function (I, J, K, L) {
var M = q.exigir(J, "emitir_parecer");
var N = b.fluxoJuridico.darCiencia(I, { nome: K && K.nome !== undefined ? K.nome : K, papel: M }, f(L) ? j() : L);
if (N.parecer && N.parecer.ciencia && (!I.parecer || !I.parecer.ciencia)) { N.assinaturaEnviada = q.assinaturaConteudo(N); N.autorizacao = null; }
return N;
};
q.planoDemo = function (I) {
I = I || {};
var J = String(I.qs === undefined || I.qs === null ? "" : I.qs);
var K = /[?&]perfil=orgao_publico(&|$)/i.test(J) || /[?&]view=cplpro(&|$)/i.test(J);
var L = I.demo === true && I.empresaId === "demo";
return { pedido: K, vitrine: L, aplicar: K && L, semear: K && L, restaurar: !K && L && I.perfilAtual === "orgao_publico" };
};
var G = "prc-demo-creche";
q.DEMO_PROC_ID = G;
q.processoExemplo = function (I) {
var J = f(I) ? j() : I;
var K = b.novoProcesso({ id: G, objeto: "Construção de uma creche municipal com 6 salas de aula, refeitório e área de serviço (exemplo)", secretaria: "Secretaria Municipal de Educação (exemplo)", tipoObjeto: "obra_nova",
sigiloso: true, recursoFederal: false, dataPrevistaEdital: null }, "Demonstração", J);
K.justificativa = "Atender à demanda por vagas em educação infantil no bairro, hoje sem creche pública a menos de 3 km. (Texto de exemplo.)";
K.pca = "Item 12 do Plano de Contratações Anual (exemplo)";
K.requisitante = "Maria Souza (exemplo)";
K.prazoDesejado = "2027-03-01";
var L = ["Arquitetura planta baixa R01.pdf", "Projeto estrutural formas e armacao.pdf", "Projeto de fundacao estacas.pdf", "Projeto hidrossanitario.pdf", "Projeto eletrico.pdf", "Memorial descritivo.pdf", "Sondagem SPT.pdf", "Levantamento topografico.pdf", "ART projetos.pdf"];
K = b.adicionarDocumentos(K, L.map(function (M, N) { return { nome: M, sha: ("de" + N + "0000000000000000").substring(0, 16) + N }; }));
K.quantitativos = [
{ item: "1.1", itemRef: "1.1", descricao: "Escavação mecanizada de valas", un: "m3", qtd: 180, origem: { arquivo: "Projeto de fundacao estacas.pdf", pagina: "2" } },
{ item: "2.1", itemRef: "2.1", descricao: "Concreto estrutural fck 30 MPa", un: "m3", qtd: 95, origem: { arquivo: "Projeto estrutural formas e armacao.pdf", pagina: "4" } },
{ item: "3.1", itemRef: "3.1", descricao: "Alvenaria de vedação em bloco cerâmico", un: "m2", qtd: 640, origem: { arquivo: "Arquitetura planta baixa R01.pdf", pagina: "1" } }
];
return K;
};
q.papeisDemo = function (I) {
return { id: "pap-demo", usuarioId: I, nome: "Visitante da demonstração", papeis: Object.keys(c.PAPEIS) };
};
var H = /Cannot (read|set|create|convert|destructure)[^.]*(propert|undefined|null)|is not (a function|defined|iterable|a constructor)|of (undefined|null)\b|Unexpected (token|end of JSON|character)|JSON\.parse|Invalid (typed )?array length|Maximum call stack|Failed to fetch|NetworkError|Load failed|QuotaExceeded|\[object \w+\]|^undefined$|^null$/i;
q.msgUsuario = function (I, J) {
var K = (I === null || I === undefined) ? "" : String(I);
if (!K.replace(/\s/g, "")) return J || "Não consegui concluir. Nada foi gravado no processo.";
if (/Failed to fetch|NetworkError|Load failed/i.test(K)) return "Sem conexão com o serviço agora. Confira a internet e tente de novo; nada foi gravado.";
if (H.test(K)) return J || "Algo inesperado aconteceu e nada foi gravado. Atualize a tela e tente de novo; se repetir, avise o suporte.";
return K;
};
q.hash = n; q.num = s; q.codigoDe = C;
a.CplproFluxo = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
