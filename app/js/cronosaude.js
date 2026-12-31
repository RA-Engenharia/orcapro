/*RA:8c795ecbf7f3bae2c3e3a8a46ca647b8:de5f3b22a87c3236aed050ba0d6acb26*/
(function (a) {
"use strict";
function b(A, B) { return !!A && typeof A === "object" && Object.prototype.hasOwnProperty.call(A, B); }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A) { var B = typeof A === "number" ? A : parseFloat(A); return isFinite(B) ? B : 0; }
function e() { return a.Cronograma; }
function f(A) {
return A.getFullYear() + "-" + ("0" + (A.getMonth() + 1)).slice(-2) + "-" + ("0" + A.getDate()).slice(-2);
}
function g(A) { var B = String(A).split("-"); return B[2] + "/" + B[1] + "/" + B[0]; }
function h(A) {
return A && A.getFullYear ? ("0" + A.getDate()).slice(-2) + "/" + ("0" + (A.getMonth() + 1)).slice(-2) + "/" + A.getFullYear() : "";
}
function i(A, B) {
A = String(A == null ? "" : A).replace(/\s+/g, " ").trim();
return A.length > B ? A.slice(0, B - 1) + "…" : A;
}
function j(A) { return Math.round(A * 10) / 10; }
function k(A) { return new Date(A.getFullYear(), A.getMonth(), A.getDate()).getTime(); }
var l = {
semLigacaoPct: { valor: 5, unidade: "% das tarefas", fonte: "DCMA-14 (Logic)",
porque: "tarefa sem predecessora nem sucessora não é empurrada por nada — ela mente na data e some do caminho crítico" },
duracaoDias: { valor: 44, unidade: "dias úteis", fonte: "DCMA-14 (High Duration)",
porque: "acima de ~2 meses a tarefa não se acompanha: ela fica 80% feita por semanas e ninguém sabe se atrasou" },
duracaoAltaPct: { valor: 5, unidade: "% das tarefas", fonte: "DCMA-14 (High Duration)", porque: "a régua aceita exceção; o que ela não aceita é regra" },
folgaDias: { valor: 44, unidade: "dias úteis", fonte: "DCMA-14 (High Float)",
porque: "folga grande demais quase sempre é elo que FALTA, não sobra de prazo: a tarefa não está presa a nada depois dela" },
folgaAltaPct: { valor: 5, unidade: "% das tarefas", fonte: "DCMA-14 (High Float)", porque: "idem" },
lagNegativoPct: { valor: 0, unidade: "% dos elos", fonte: "DCMA-14 (Leads)",
porque: "avanço explícito (começar antes de o predecessor terminar) esconde a decisão real, que é quebrar a tarefa em duas" },
lagDias: { valor: 20, unidade: "dias úteis", heuristica: true,
porque: "cura de concreto (7 a 14 dias) e secagem de reboco são esperas legítimas e comuns nesta base; acima de 20 dias úteis (um mês de calendário) a espera costuma estar no lugar de uma tarefa que ninguém escreveu" },
lagAltoPct: { valor: 5, unidade: "% dos elos", heuristica: true, porque: "mesma régua de exceção da DCMA-14" },
sequenciaAchados: { valor: 0, unidade: "elos contra a ordem da obra (graves + altos)", heuristica: true,
porque: "quantos elos a matriz de sequência de obra (CronoSeq) acusa como invertidos ou fora de ordem, contando só os de gravidade grave e alta. Limite zero: nenhum. O pior caso é 6 — medido nos orçamentos reais, onde a mediana dos que têm achado é 3 e o máximo num só orçamento é 22; com 6 a nota do item já está em zero e não há o que separar acima disso" },
piorSequencia: { valor: 6, unidade: "elos", heuristica: true,
porque: "onde a nota de \"rede contra a ordem da obra\" chega a zero (ver sequenciaAchados)" },
naoTIPct: { valor: 10, unidade: "% dos elos", fonte: "DCMA-14 (Relationship Types)",
porque: "II, TT e IT escondem o que a obra faz: a sucessora anda junto, ou termina junto, e quem lê o Gantt não vê onde está a corrente. A régua pública aceita até 10% deles" },
piorNaoTI: { valor: 50, unidade: "% dos elos", heuristica: true, porque: "metade da rede fora do T→I é rede que não se lê" },
piorDatasInvalidas: { valor: 25, unidade: "% das tarefas com avanço", heuristica: true,
porque: "um quarto das tarefas com data impossível é registro que não se aproveita" },
restricaoPct: { valor: 5, unidade: "% das tarefas", fonte: "DCMA-14 (Hard Constraints)",
porque: "data fixada substitui a rede: com muitas, o cronograma para de reagir ao atraso e vira um desenho" },
criticoPct: { valor: 50, unidade: "% das tarefas", heuristica: true,
porque: "com metade da obra crítica não há o que priorizar — mas numa rede em CASCATA isso é 100% por construção, então esta linha é informação e NÃO pontua (ver CHECAGENS)" },
fatorPior: { valor: 4, unidade: "× o limite", heuristica: true,
porque: "onde a nota do item chega a ZERO. Medido nos 55 orçamentos reais dos 34 backups desta base: com o pior caso em 100% um cronograma com 37,5% das tarefas acima de 44 dias tirava 66 de 100 no item — nota que diz \"quase bom\" para um plano que não se acompanha. Com 4× o limite (5% → 0 em 20%) o número volta a separar os cronogramas" },
tetoComFalhaGrave: { valor: 60, unidade: "pontos", heuristica: true,
porque: "teto da nota quando uma checagem GRAVE zera. Grave = o plano NÃO FECHA (laço de dependência, caminho crítico quebrado, prazo contratual estourado, teste do crítico reprovado) — não é sujeira que a média dilui. ⚠ E só essas quatro: \"ligações faltando\" a 25% é desleixo, e desleixo a média já pune. Medido nos reais: as quatro graves passam em 55 de 55, então o teto nunca é acionado por dado real — ele é provado por fixture em tools/test-cronosaude.js" },
piorDuracaoSemBase: { valor: 25, unidade: "% das tarefas", heuristica: true,
porque: "onde a nota de \"duração sem base de cálculo\" chega a zero. Um quarto das tarefas com duração de placeholder (1 dia de piso, por falta de quantidade lançada) não é um cronograma com furos: é um cronograma que ninguém quantificou" },
piorLagNegativo: { valor: 10, unidade: "% dos elos", heuristica: true,
porque: "onde a nota de \"avanço (lag negativo)\" chega a zero. É mais apertado que os outros (10% e não 20%) porque avanço é decisão elo a elo escondida no \"Depende de\": um em cada dez elos já é regra, não exceção" },
piorComecouNoPassado: { valor: 50, unidade: "% das tarefas vencidas", heuristica: true,
porque: "onde a nota de \"já devia ter começado\" chega a zero. Metade das tarefas vencidas sem nenhum realizado quer dizer que o plano não descreve mais a obra — daí em diante a nota não tem como piorar, é refazer" },
piorMarcoSemData: { valor: 100, unidade: "% dos marcos", heuristica: true,
porque: "onde a nota de \"marco sem data fixada\" chega a zero: TODOS os marcos sem data. A reta aqui é a proporção simples, porque o item é de peso 1 e a régua é binária por marco" },
empurrarDias: { valor: 5, unidade: "dias úteis", heuristica: true,
porque: "empurrão do teste do caminho crítico: grande o bastante para atravessar arredondamento de escala, pequeno o bastante para não estourar o calendário de feriados" },
maxEmpurroes: { valor: 14, unidade: "tarefas", heuristica: true,
porque: "cada empurrão roda o motor inteiro; 14 cobre o caminho crítico das obras desta base sem travar a aba" }
};
var m = [
{ id: "ligacoes", nome: "Ligações faltando", peso: 3, pontua: true, limite: "semLigacaoPct",
porque: "é a checagem que mais estraga previsão: a tarefa solta não anda quando a obra atrasa" },
{ id: "ciclo", nome: "Dependência circular", peso: 3, pontua: true, grave: true, limite: null,
porque: "A depende de B que depende de A: o motor desempata ignorando um elo, e a data que sai não é a de ninguém" },
{ id: "semDuracao", nome: "Tarefa sem duração", peso: 2, pontua: true, limite: null,
porque: "barra de duração zero que não é marco não se mede, não se realiza e some do Gantt" },
{ id: "duracaoSemBase", nome: "Duração sem base de cálculo", peso: 2, pontua: true, limite: null, heuristica: true,
porque: "serviço sem quantidade recebe 1 dia de piso para não sumir do desenho — esse 1 não é estimativa, é placeholder" },
{ id: "duracaoAlta", nome: "Duração longa demais", peso: 2, pontua: true, limite: "duracaoAltaPct",
porque: "num orçamento SEM subetapas a etapa é a folha, e ela nasce grossa: a porta é detalhar pelo cronograma executivo. Medido: 16 dos 55 orçamentos reais reprovam, um deles com 100% das etapas acima de 44 dias úteis (o mesmo que a auditoria achou — 5 obras passam de 500 dias úteis)" },
{ id: "lagNegativo", nome: "Avanço (lag negativo)", peso: 1, pontua: true, limite: "lagNegativoPct",
porque: "o avanço (\"1-5\" no Depende de) é recurso do produto e às vezes é o que a obra faz mesmo — por isso peso 1 e severidade baixa. A régua marca porque ele esconde a decisão real (quebrar a tarefa em duas) e porque, quando a obra atrasa, ninguém lembra que aquele elo tinha 5 dias de avanço embutidos. Medido: 17 dos 44 orçamentos reais com elo têm avanço explícito" },
{ id: "lagAlto", nome: "Espera longa demais", peso: 1, pontua: true, limite: "lagAltoPct", heuristica: true },
{ id: "tiposDeElo", nome: "Tipos de ligação fora do T→I", peso: 1, pontua: true, limite: "naoTIPct",
porque: "a régua pública pede 90% dos elos em T→I. II/TT/IT existem no produto e às vezes são o que a obra faz — por isso peso 1 —, mas rede cheia deles não se lê no Gantt e ninguém sabe o que segura a entrega" },
{ id: "datasInvalidas", nome: "Datas do avanço impossíveis", peso: 2, pontua: true, limite: null,
porque: "data REAL depois da data de corte é alguém relatando o futuro, e o plano estica a barra até lá sem uma linha de aviso (medido em 21/09/2026: fim real 10/09 com corte em 01/09 esticou a etapa de 5 para 29 dias úteis, com `r.avanco.avisos` vazio). Trabalho PREVISTO antes do corte é o contrário: o plano promete para um dia que já passou" },
{ id: "restricoes", nome: "Datas fixadas demais", peso: 2, pontua: true, limite: "restricaoPct" },
{ id: "folgaNegativa", nome: "Folga negativa (prazo estourado)", peso: 3, pontua: true, grave: true, limite: null,
porque: "neste motor a folga é presa em zero (Math.max(0, …)) — o equivalente honesto é a restrição “terminar até” que o plano não cumpre" },
{ id: "folgaAlta", nome: "Folga alta demais", peso: 2, pontua: true, limite: "folgaAltaPct" },
{ id: "criticoQuebrado", nome: "Caminho crítico quebrado", peso: 3, pontua: true, grave: true, limite: null,
porque: "buraco no caminho crítico = dia em que nada crítico corre e ninguém sabe o que segura a entrega" },
{ id: "criticoTeste", nome: "Teste do caminho crítico", peso: 3, pontua: true, grave: true, limite: null,
porque: "empurrar a tarefa crítica N dias tem de empurrar a entrega N dias; se não empurra, o vermelho do Gantt está apontando para a tarefa errada" },
{ id: "marcoSemData", nome: "Marco sem data fixada", peso: 1, pontua: true, limite: null, heuristica: true,
porque: "marco é promessa contratual; sem data fixada ele anda sozinho quando qualquer coisa antes dele muda" },
{ id: "comecouNoPassado", nome: "Tarefa que já devia ter começado", peso: 2, pontua: true, limite: null,
porque: "início previsto vencido e zero realizado é atraso que o cronograma ainda não sabe que tem" },
{ id: "sequenciaConstrutiva", nome: "Rede contra a ordem da obra", peso: 2, pontua: true, limite: "sequenciaAchados", heuristica: true,
porque: "elo escrito ao contrário da sequência de obra (pintura antes do reboco, revestimento antes da instalação embutida). Vem da matriz do CronoSeq, que é heurística rotulada — por isso pontua com peso 2 e NÃO entra nas checagens graves" },
{ id: "criticoPct", nome: "Percentual de tarefas críticas", peso: 0, pontua: false, limite: "criticoPct", heuristica: true },
{ id: "redeImplicita", nome: "Rede herdada da ordem da planilha", peso: 0, pontua: false, limite: null,
porque: "elo que ninguém decidiu: a etapa depende da ANTERIOR DA LISTA só porque está embaixo dela. É o retrato mais honesto destes cronogramas — e por isso é informação, não nota: pontuar faria todo orçamento nascer reprovado no mesmo item, o que não ajuda a escolher o que consertar" },
{ id: "sobreposicaoAuto", nome: "Sobreposição automática", peso: 0, pontua: false, limite: null,
porque: "o parâmetro `paralelismo` antecipa cada etapa em floor(p × duração da anterior). Pela DCMA isso seria um LEAD em 100% dos elos; aqui é um parâmetro declarado da obra, não uma decisão elo a elo — conta como informação, com o número à vista" }
];
function n(A) { for (var B = 0; B < m.length; B++) if (m[B].id === A) return m[B]; return null; }
var o = { nia: "não iniciar antes de", tae: "terminar até", dia: "deve iniciar em",
dta: "deve terminar em", nid: "não iniciar depois de", mtp: "o mais tarde possível" };
var p =
"nota do item = 100 enquanto o medido cabe no limite; acima dele cai em linha reta até 0 num PIOR CASO declarado por checagem — 4× o limite onde o limite é percentual, e um valor próprio nas quatro de limite zero (duração sem base 25%, avanço 10%, já devia ter começado 50%, marco sem data 100%). O pior caso de cada uma sai na coluna \"pior\" de nota.itens e em `limites`. " +
"Nota geral = média das notas PONDERADA pelos pesos das checagens, contando só as que deu para avaliar. " +
"Uma checagem GRAVE zerada (laço de dependência, caminho crítico quebrado, prazo contratual estourado, teste do crítico reprovado — as que dizem que o plano não fecha) limita a nota geral a 60. " +
"Checagem de informação (percentual de críticas, rede herdada, sobreposição automática) é medida e mostrada, mas NÃO entra na nota.";
function q(A, B, C) {
if (!(C > B)) return A <= B ? 100 : 0;
if (A <= B) return 100;
if (A >= C) return 0;
return Math.round(100 * (1 - (A - B) / (C - B)));
}
function r(A) { return A * l.fatorPior.valor; }
function s(A) {
var B = [], C = Array.isArray(A.atividades) ? "executivo" : "etapa";
if (C === "etapa") {
A.etapas.forEach(function (D, E) {
B.push({ id: D.id, tipo: "etapa", papel: "folha", numero: String(E + 1), nome: D.nome || "", etapaId: D.id,
escopo: "@obra", duracao: d(D.duracao), inicio: d(D.inicio), fim: d(D.fim), folga: d(D.folga),
critico: !!D.critico, marco: !!D.marco, fonte: null, preds: c(D.preds), predLag: D.predLag || {},
predTipo: {}, predsExplicito: !!D.predsExplicito, restricao: D.restricao || null, cicloDep: !!D.cicloDep,
dataInicio: D.dataInicio, rede: true, folha: true,
folgaReal: D.folgaReal == null ? null : d(D.folgaReal),
predTipoRede: D.predTipoRede || {}, predLagTipo: D.predLagTipo || {}, avanco: D.avanco || null });
});
return { camada: C, nos: B };
}
A.atividades.forEach(function (D) {
if (D.tipo === "servico") return;
var E = D.papel === "folha";
B.push({ id: D.id, tipo: D.tipo, papel: D.papel, numero: String(D.numero == null ? "" : D.numero), nome: D.nome || "",
etapaId: D.etapaId, escopo: D.tipo === "etapa" ? "@obra" : D.etapaId,
duracao: d(D.duracao), inicio: d(D.inicio), fim: d(D.fim), folga: d(D.folga),
critico: !!D.critico, marco: !!D.marco, fonte: D.fonte || null, preds: c(D.preds), predLag: D.predLag || {},
predTipo: D.predTipo || {}, predsExplicito: !!D.predsExplicito, restricao: D.restricao || null,
cicloDep: !!D.cicloDep, dataInicio: D.dataInicio, rede: true, folha: E,
folgaReal: D.folgaReal == null ? null : d(D.folgaReal),
predTipoRede: D.predTipoRede || {}, predLagTipo: D.predLagTipo || {}, avanco: D.avanco || null });
});
return { camada: C, nos: B };
}
function t(A) {
var B = {}, C = {};
A.forEach(function (D) { B[D.id] = D; C[D.id] = []; });
A.forEach(function (D) {
D.preds.forEach(function (E) {
if (b(B, E) && B[E].escopo === D.escopo) C[E].push(D.id);
});
});
return { porId: B, succ: C };
}
function u(A) {
var B = {}, C = {};
A.forEach(function (D) {
if (!b(B, D.escopo) || D.inicio < B[D.escopo]) B[D.escopo] = D.inicio;
if (!b(C, D.escopo) || D.fim > C[D.escopo]) C[D.escopo] = D.fim;
});
return { ini: B, fim: C };
}
var v = 0;
function w(A, B, C, D, E, F) {
var G = n(A) || {};
var H = { id: A + ":" + (B ? B.id : "@geral") + ":" + (++v), check: A, checkNome: G.nome || A,
severidade: C, texto: D, acao: E || "",
heuristica: !!(G.heuristica || (F && F.heuristica)), porque: (F && F.porque) || G.porque || "",
diasCriticos: 0, no: null };
if (B) H.no = { id: B.id, tipo: B.tipo, numero: B.numero, nome: i(B.nome, 60), etapaId: B.etapaId };
if (F) for (var I in F) if (b(F, I) && I !== "porque" && I !== "heuristica") H[I] = F[I];
return H;
}
function x(A, B, C) {
C = C || {};
var D = e();
var E = { ok: false, motivo: "", empurrao: 0, testadas: [], criticasTotais: 0, testadasCriticas: 0,
falhas: [], controles: [], controlesFalhos: [], camadaTestada: "etapa", criticasNaoTestadas: [] };
if (C.criticoTeste === false || (C.maxEmpurroes != null && d(C.maxEmpurroes) < 1)) {
E.motivo = "o teste do caminho crítico não foi pedido nesta chamada (cada empurrão é um recálculo inteiro do cronograma) — a nota saiu SEM ele";
E.naoPedido = true;
return E;
}
if (!D || !D.estimar || !D.calendario) { E.motivo = "o motor Cronograma não está carregado"; return E; }
if (!B || !c(B.etapas).length || !B.dataInicio || isNaN(B.dataInicio.getTime())) { E.motivo = "cronograma sem etapas ou sem data de início"; return E; }
var F = d(C.empurrar) >= 1 ? Math.round(d(C.empurrar)) : l.empurrarDias.valor;
var G = d(C.maxEmpurroes) >= 1 ? Math.round(d(C.maxEmpurroes)) : l.maxEmpurroes.valor;
var H = D.calendario(B);
if (!H) { E.motivo = "calendário do cronograma indisponível (data de início inválida)"; return E; }
var I = { dataInicio: f(B.dataInicio) };
function J(W) {
var X;
try { X = JSON.parse(JSON.stringify(A)); } catch (Y) { return null; }
X.cronograma = X.cronograma && typeof X.cronograma === "object" && !Array.isArray(X.cronograma) ? X.cronograma : {};
if (W) W(X);
try { return D.estimar(X, I); } catch (Y) { return null; }
}
var K = J(null);
if (!K) { E.motivo = "não consegui recalcular o cronograma para o teste"; return E; }
if (d(K.totalDias) !== d(B.totalDias)) {
E.motivo = "a rodada de referência deu " + K.totalDias + " dias úteis e o cronograma da tela diz " +
B.totalDias + " — sem as duas baterem, o teste não prova nada (não comparado)";
E.referencia = { base: d(K.totalDias), tela: d(B.totalDias) };
return E;
}
E.empurrao = F;
E.baseDias = d(K.totalDias);
function L(W, X) {
return J(function (Y) {
var Z = Y.cronograma.restricoes;
if (!Z || typeof Z !== "object" || Array.isArray(Z)) Z = Y.cronograma.restricoes = {};
Z[W] = { tipo: "nia", data: f(H.dia(X)) };
});
}
var M = B.etapas.filter(function (W) { return W.critico && !W.marco; });
var N = B.etapas.filter(function (W) { return !W.critico && d(W.folga) > 0 && !W.marco; });
E.criticasTotais = M.length;
if (Array.isArray(B.atividades)) {
c(B.atividades).forEach(function (W) {
if (!W || W.tipo === "servico" || W.tipo === "etapa" || !W.critico || W.marco) return;
E.criticasNaoTestadas.push({ id: W.id, tipo: W.tipo, numero: String(W.numero == null ? "" : W.numero), nome: i(W.nome, 50) });
});
}
var O, P, Q;
for (O = 0; O < M.length && E.testadas.length < G; O++) {
P = M[O];
Q = L(P.id, d(P.inicio) + F);
var R = Q ? d(Q.totalDias) - E.baseDias : null;
var S = { etapaId: P.id, nome: i(P.nome, 50), inicio: d(P.inicio), folga: d(P.folga),
empurrao: F, esperado: F, medido: R, ok: R === F };
E.testadas.push(S);
if (!S.ok) E.falhas.push(S);
}
E.testadasCriticas = E.testadas.length;
for (O = 0; O < N.length && E.controles.length < Math.max(2, Math.floor(G / 2)); O++) {
P = N[O];
var T = Math.min(d(P.folga), F);
if (T < 1) continue;
Q = L(P.id, d(P.inicio) + T);
var U = Q ? d(Q.totalDias) - E.baseDias : null;
var V = { etapaId: P.id, nome: i(P.nome, 50), folga: d(P.folga), empurrao: T, esperado: 0, medido: U, ok: U === 0 };
E.controles.push(V);
if (!V.ok) E.controlesFalhos.push(V);
}
E.ok = true;
E.passou = E.falhas.length === 0 && E.controlesFalhos.length === 0;
if (E.criticasNaoTestadas.length) {
E.motivoCamada = "o empurrão foi aplicado só nas " + E.testadasCriticas + " de " + E.criticasTotais +
" ETAPAS críticas; as " + E.criticasNaoTestadas.length +
" subetapas críticas não têm como receber data fixada neste motor (o mapa `restricoes` só existe por etapa) e NÃO foram testadas";
}
return E;
}
function y(A, B, C) {
C = C || {};
var D = e();
if (!D || !D.estimar) return { ok: false, motivo: "o motor Cronograma não está carregado — a saúde do cronograma não roda sem ele." };
if (!B) {
try { B = D.estimar(A, C.override || null, { eap: true }); }
catch (ka) { return { ok: false, motivo: "não consegui calcular o cronograma deste orçamento (" + ((ka && ka.message) || ka) + ")." }; }
}
if (!B || !c(B.etapas).length) return { ok: false, motivo: "este orçamento não tem etapas — não há cronograma para conferir." };
var E = s(B), F = E.nos, G = t(F), H = u(F), I = H.ini, J = H.fim;
var K = [], L = {}, M = [];
var N = F.filter(function (ka) { return ka.folha; });
var O = d(B.totalDias);
var P = (B.avanco && typeof B.avanco.C === "number" && isFinite(B.avanco.C)) ? B.avanco : null;
var Q = (P && /^\d{4}-\d{2}-\d{2}$/.test(String(P.corte || ""))) ? String(P.corte).slice(0, 10) : "";
var R = Q ? g(Q) : "a data de corte";
var S = {};
(function () {
var ka = A && A.cronograma && A.cronograma.restricoes;
if (!ka || typeof ka !== "object" || Array.isArray(ka)) return;
Object.keys(ka).forEach(function (la) { if (ka[la] && ka[la].origem === "mat") S[la] = true; });
})();
function T(ka, la) {
var ma = n(ka) || {};
la.check = ka; la.nome = ma.nome || ka; la.peso = ma.peso || 0; la.pontua = !!ma.pontua;
if (ma.heuristica) la.heuristica = true;
if (!la.porque && ma.porque) la.porque = ma.porque;
if (ma.limite && b(l, ma.limite)) { la.limiteFonte = l[ma.limite].fonte || (l[ma.limite].heuristica ? "heurística da casa" : ""); }
if (la.pior === undefined) la.pior = (typeof la.limite === "number" && la.limite > 0) ? r(la.limite) : null;
L[ka] = la;
if (la.avaliado === false) M.push({ check: ka, nome: la.nome, motivo: la.motivo || "" });
return la;
}
(function () {
var ka = [], la = [], ma = [];
F.forEach(function (qa) {
var ra = qa.preds.length > 0, sa = G.succ[qa.id].length > 0;
var ta = qa.inicio === I[qa.escopo], ua = qa.fim === J[qa.escopo];
if (!ra && !sa) { if (!(ta && ua)) ka.push(qa); return; }
if (!ra && !ta) la.push(qa);
if (!sa && !ua) ma.push(qa);
});
var na = ka.length + la.length + ma.length;
var oa = F.length ? (na / F.length) * 100 : 0;
var pa = T("ligacoes", { medido: j(oa), unidade: "% das tarefas", quantos: na, de: F.length,
limite: l.semLigacaoPct.valor, avaliado: true, nota: q(oa, l.semLigacaoPct.valor, r(l.semLigacaoPct.valor)),
soltas: ka.length, semPred: la.length, semSucc: ma.length });
ka.forEach(function (qa) {
K.push(w("ligacoes", qa, "alta",
qa.tipo + " " + qa.numero + " não depende de nada e nada depende dela — ela flutua no desenho e não anda quando a obra atrasa.",
"Ligue-a: escreva o \"Depende de\" dela, ou ponha alguém dependendo dela.",
{ diasCriticos: qa.critico ? qa.duracao : 0, tipoFalha: "solta" }));
});
la.forEach(function (qa) {
K.push(w("ligacoes", qa, "media",
qa.tipo + " " + qa.numero + " começa no dia " + qa.inicio + " sem depender de nada (e a obra/etapa começa no dia " + I[qa.escopo] + ").",
"Diga de quem ela depende no \"Depende de\" — ou fixe a data, se for entrega de terceiro.",
{ diasCriticos: qa.critico ? qa.duracao : 0, tipoFalha: "semPred" }));
});
ma.forEach(function (qa) {
K.push(w("ligacoes", qa, "media",
qa.tipo + " " + qa.numero + " termina no dia " + qa.fim + " e nada depende dela (o fim é o dia " + J[qa.escopo] + ") — atrasá-la não atrasa nada no papel.",
"Ponha o que vem depois dela dependendo dela.",
{ diasCriticos: 0, tipoFalha: "semSucc" }));
});
pa.nota = q(oa, l.semLigacaoPct.valor, r(l.semLigacaoPct.valor));
})();
(function () {
var ka = F.filter(function (ma) { return ma.cicloDep; });
var la = T("ciclo", { medido: ka.length, unidade: "tarefas", limite: 0, avaliado: true,
nota: ka.length ? 0 : 100, temCicloEtapa: !!B.temCiclo });
ka.forEach(function (ma) {
K.push(w("ciclo", ma, "alta",
ma.tipo + " " + ma.numero + " está num laço de dependência (A depende de B que depende de A). O motor desenhou ignorando um dos elos — a data dela não é a de ninguém.",
"Abra o \"Depende de\" dessa tarefa e das vizinhas e quebre o laço.",
{ diasCriticos: ma.critico ? ma.duracao : 0 }));
});
la.nota = ka.length ? 0 : 100;
})();
(function () {
var ka = N.filter(function (pa) { return !pa.marco && !(pa.duracao > 0); });
var la = N.length ? (ka.length / N.length) * 100 : 0;
T("semDuracao", { medido: ka.length, unidade: "tarefas", de: N.length, pct: j(la), limite: 0,
avaliado: true, nota: ka.length ? 0 : 100 });
ka.forEach(function (pa) {
K.push(w("semDuracao", pa, "alta",
pa.tipo + " " + pa.numero + " tem duração zero e não está marcada como marco — ela não desenha barra, não se mede e não se realiza.",
"Dê uma duração a ela, ou marque-a como marco (entrega/vistoria) de propósito.",
{ diasCriticos: 0 }));
});
var ma = N.filter(function (pa) { return pa.fonte === "semBase"; });
var na = N.length ? (ma.length / N.length) * 100 : 0;
var oa = T("duracaoSemBase", { medido: ma.length, unidade: "tarefas", de: N.length, pct: j(na),
limite: 0, pior: l.piorDuracaoSemBase.valor, avaliado: true, nota: q(na, 0, l.piorDuracaoSemBase.valor) });
ma.forEach(function (pa) {
K.push(w("duracaoSemBase", pa, "media",
pa.tipo + " " + pa.numero + " não tem quantidade lançada: o " + pa.duracao + " dia(s) do desenho é piso para a barra não sumir, não estimativa.",
"Lance a quantidade do serviço, ou digite a duração desta tarefa à mão.",
{ diasCriticos: pa.critico ? pa.duracao : 0 }));
});
oa.nota = q(na, 0, l.piorDuracaoSemBase.valor);
})();
(function () {
var ka = l.duracaoDias.valor;
var la = N.filter(function (oa) { return !oa.marco && oa.duracao > ka; });
var ma = N.length ? (la.length / N.length) * 100 : 0;
var na = T("duracaoAlta", { medido: j(ma), unidade: "% das tarefas", quantos: la.length, de: N.length,
limite: l.duracaoAltaPct.valor, limiteDias: ka, avaliado: true,
maior: la.reduce(function (oa, pa) { return Math.max(oa, pa.duracao); }, 0) });
la.forEach(function (oa) {
K.push(w("duracaoAlta", oa, oa.critico ? "alta" : "media",
oa.tipo + " " + oa.numero + " dura " + oa.duracao + " dias úteis — o limite da régua é " + ka + " (≈2 meses). " +
"Uma barra dessas fica \"80% feita\" por semanas e ninguém sabe se atrasou.",
"Quebre em subetapas (ou em tarefas menores) para conseguir medir o andamento.",
{ diasCriticos: oa.critico ? oa.duracao : 0, dias: oa.duracao }));
});
na.nota = q(ma, l.duracaoAltaPct.valor, r(l.duracaoAltaPct.valor));
})();
(function () {
var ka = 0, la = [], ma = [], na = l.lagDias.valor, oa = 0, pa = 0;
function qa(wa, xa) {
if (b(wa.predLagTipo, xa)) return { l: d(wa.predLagTipo[xa]), regua: "tipo" };
if (b(wa.predTipoRede, xa)) return { l: 0, regua: "tipo" };
if (b(wa.predLag, xa)) return { l: d(wa.predLag[xa]), regua: "legado" };
return null;
}
F.forEach(function (wa) {
var xa = !!(wa.avanco && wa.avanco.foraSeq);
wa.preds.forEach(function (ya) {
ka++;
var za = qa(wa, ya);
var Aa = b(wa.predLag, ya) ? d(wa.predLag[ya]) : null;
if (Aa != null && Aa < (za ? za.l : 0)) {
if (xa) oa++;
else if (za && za.regua === "tipo") pa++;
}
if (!za) return;
if (za.l < 0) la.push({ no: wa, pid: ya, lag: za.l, regua: za.regua });
else if (za.l > na) ma.push({ no: wa, pid: ya, lag: za.l, regua: za.regua });
});
});
var ra = ka ? (la.length / ka) * 100 : 0, sa = ka ? (ma.length / ka) * 100 : 0;
var ta = T("lagNegativo", { medido: j(ra), unidade: "% dos elos", quantos: la.length, de: ka,
limite: l.lagNegativoPct.valor, pior: l.piorLagNegativo.valor, avaliado: ka > 0, nota: q(ra, 0, l.piorLagNegativo.valor),
ancoradas: oa, negativosPorTipo: pa,
criterio: "a espera medida é a DIGITADA, na régua do tipo do elo (`predLagTipo`), nunca o deslocamento equivalente de T→I que a sombra grava",
motivo: ka ? "" : "este cronograma não tem nenhum elo de dependência" });
la.forEach(function (wa) {
var xa = G.porId[wa.pid];
var ya = (b(wa.no.predTipoRede, wa.pid) ? String(wa.no.predTipoRede[wa.pid]) : (b(wa.no.predTipo, wa.pid) ? String(wa.no.predTipo[wa.pid]) : "TI"));
var za = (ya === "TT" || ya === "IT") ? "termina" : "começa";
var Aa = (ya === "II" || ya === "IT") ? "começar" : "terminar";
K.push(w("lagNegativo", wa.no, "baixa",
wa.no.tipo + " " + wa.no.numero + " " + za + " " + (-wa.lag) + " dia(s) ANTES de " + (xa ? xa.numero + " (" + i(xa.nome, 30) + ")" : "a predecessora") + " " + Aa + " (elo " + ya + ").",
"Se as duas correm juntas de verdade, quebre a predecessora em duas e ligue a parte certa — avanço escondido no elo ninguém enxerga no Gantt.",
{ diasCriticos: wa.no.critico ? Math.abs(wa.lag) : 0, lag: wa.lag, predId: wa.pid }));
});
ta.nota = q(ra, 0, l.piorLagNegativo.valor);
if (oa > 0) {
ta.motivo = oa + " elo(s) têm a espera rebaixada pela âncora do início real (tarefa que começou fora de sequência): esse número é do app, não da pessoa, e fica FORA desta conta.";
}
var ua = T("lagAlto", { medido: j(sa), unidade: "% dos elos", quantos: ma.length, de: ka,
limite: l.lagAltoPct.valor, limiteDias: na, avaliado: ka > 0,
motivo: ka ? "" : "este cronograma não tem nenhum elo de dependência" });
ma.forEach(function (wa) {
var xa = G.porId[wa.pid];
K.push(w("lagAlto", wa.no, "baixa",
wa.no.tipo + " " + wa.no.numero + " espera " + wa.lag + " dias úteis depois de " + (xa ? xa.numero : "a predecessora") + " — o limite da régua é " + na + ".",
"Espera desse tamanho costuma ser uma tarefa que ninguém escreveu (aprovação, entrega de material, cura longa). Escreva-a.",
{ diasCriticos: wa.no.critico ? wa.lag : 0, lag: wa.lag, predId: wa.pid }));
});
ua.nota = q(sa, l.lagAltoPct.valor, r(l.lagAltoPct.valor));
var va = d(B.params && B.params.paralelismo) * 100;
T("sobreposicaoAuto", { medido: j(va), unidade: "% da duração da anterior", elos: ka, avaliado: true,
parSub: B.exec ? j(d(B.exec.paralelismoSub) * 100) : null,
texto: "Cada etapa começa " + j(va) + "% da duração da anterior antes de ela terminar" +
(B.exec ? " (entre subetapas: " + j(d(B.exec.paralelismoSub) * 100) + "%)" : "") +
". É parâmetro da obra, igual para todos os " + ka + " elos — não é uma decisão tomada elo a elo." });
})();
(function () {
var ka = { nia: 1, tae: 1, dia: 1, dta: 1, nid: 1 };
var la = F.filter(function (sa) { return sa.restricao && b(ka, String(sa.restricao.tipo)); });
var ma = la.filter(function (sa) { return !b(S, sa.id); });
var na = la.length - ma.length;
var oa = F.filter(function (sa) { return sa.restricao && sa.restricao.tipo === "mtp"; }).length;
var pa = F.length ? (ma.length / F.length) * 100 : 0;
var qa = {};
ma.forEach(function (sa) { var ta = String(sa.restricao.tipo); qa[ta] = (qa[ta] || 0) + 1; });
var ra = T("restricoes", { medido: j(pa), unidade: "% das tarefas", quantos: ma.length, de: F.length,
limite: l.restricaoPct.valor, avaliado: true, porTipo: qa, daSombra: na, maisTardePossivel: oa,
criterio: "contam as datas que a PESSOA fixou (não iniciar antes / deve iniciar em / não iniciar depois de / deve terminar em / terminar até). A data que o próprio app gravou para aparelhos de versão anterior (`origem:\"mat\"`) fica fora" });
if (na > 0) {
ra.motivo = na + " data(s) deste cronograma foram gravadas pelo próprio app (compatibilidade com versões anteriores) e NÃO contam como data fixada por ninguém.";
}
if (pa > l.restricaoPct.valor) {
ma.forEach(function (sa) {
K.push(w("restricoes", sa, "media",
sa.tipo + " " + sa.numero + " tem data fixada (" + o[String(sa.restricao.tipo)] + " " + g(sa.restricao.data) + ") — com " + ma.length +
" de " + F.length + " tarefas fixadas (" + j(pa) + "%), o cronograma para de reagir ao atraso.",
"Tire a data e deixe a rede mandar, onde a data não for contratual.",
{ diasCriticos: 0, data: sa.restricao.data, restricao: String(sa.restricao.tipo) }));
});
}
ra.nota = q(pa, l.restricaoPct.valor, r(l.restricaoPct.valor));
})();
(function () {
var ka = 0, la = { TI: 0, II: 0, TT: 0, IT: 0 }, ma = [];
F.forEach(function (pa) {
pa.preds.forEach(function (qa) {
var ra = b(pa.predTipoRede, qa) ? String(pa.predTipoRede[qa])
: (b(pa.predTipo, qa) ? String(pa.predTipo[qa]) : "TI");
if (!b(la, ra)) la[ra] = 0;
la[ra]++; ka++;
if (ra !== "TI") ma.push({ no: pa, pid: qa, tipo: ra });
});
});
var na = ka ? (ma.length / ka) * 100 : 0;
var oa = T("tiposDeElo", { medido: j(na), unidade: "% dos elos", quantos: ma.length, de: ka,
limite: l.naoTIPct.valor, pior: l.piorNaoTI.valor, avaliado: ka > 0,
pctTI: ka ? j((la.TI / ka) * 100) : null, porTipo: la,
criterio: "a régua pública pede pelo menos " + (100 - l.naoTIPct.valor) + "% dos elos em T→I; o medido aqui é quanto está FORA disso",
motivo: ka ? "" : "este cronograma não tem nenhum elo de dependência" });
if (na > l.naoTIPct.valor) {
ma.slice(0, 12).forEach(function (pa) {
var qa = G.porId[pa.pid];
K.push(w("tiposDeElo", pa.no, "baixa",
pa.no.tipo + " " + pa.no.numero + " depende de " + (qa ? qa.numero + " (" + i(qa.nome, 30) + ")" : "a predecessora") + " por " + pa.tipo +
" — com " + ma.length + " de " + ka + " elos fora do T→I (" + j(na) + "%), o Gantt deixa de mostrar onde está a corrente que segura a entrega.",
"Onde a sucessora só pode começar depois que a predecessora terminar, use T→I. Guarde II/TT/IT para o que a obra faz mesmo em paralelo.",
{ diasCriticos: 0, eloTipo: pa.tipo, predId: pa.pid }));
});
}
oa.nota = q(na, l.naoTIPct.valor, l.piorNaoTI.valor);
})();
(function () {
var ka = [], la = {}, ma = 0;
function na(ra) { if (b(la, ra.no.id)) return; la[ra.no.id] = 1; ka.push(ra); }
F.forEach(function (ra) {
if (ra.folgaReal != null && d(ra.folgaReal) < 0) { ma++; na({ no: ra, dias: -d(ra.folgaReal), fonte: "folgaReal" }); }
else if (d(ra.folga) < 0) na({ no: ra, dias: -d(ra.folga), fonte: "folga" });
});
var oa = (B.restricoes && c(B.restricoes.avisos)) || [];
var pa = oa.filter(function (ra) { return ra && ra.tipo === "tae"; });
pa.forEach(function (ra) {
var sa = G.porId[ra.etapaId];
if (sa) na({ no: sa, dias: d(ra.fim) - d(ra.indice), data: ra.data, fonte: "tae" });
});
c(B.rede && B.rede.avisos).forEach(function (ra) {
if (!ra || ra.tipo !== "restricao-nao-cumprida") return;
var sa = G.porId[ra.etapaId];
if (sa) na({ no: sa, dias: d(ra.dias), data: null, fonte: "restricao", restricao: ra.restricao });
});
var qa = T("folgaNegativa", { medido: ka.length, unidade: "tarefas", limite: 0, avaliado: true,
clampado: true, restricoesTae: pa.length, porFolgaReal: ma,
porque: "a folga de SEMPRE é presa em zero (Math.max(0, …)) para a versão anterior ler igual; o que se mede aqui é a `folgaReal` do motor e a restrição “terminar até” não cumprida" });
ka.forEach(function (ra) {
K.push(w("folgaNegativa", ra.no, "alta",
ra.no.tipo + " " + ra.no.numero + (ra.data ? " tem \"terminar até " + g(ra.data) + "\" e o plano de hoje termina " + ra.dias + " dia(s) útil(eis) depois."
: " está com folga negativa de " + ra.dias + " dia(s) úteis da obra" + (ra.restricao ? " (a restrição “" + (o[ra.restricao] || ra.restricao) + "” não é cumprida)" : "") + "."),
"Ou a data muda, ou a tarefa encolhe (mais equipe, menos escopo), ou o compromisso é renegociado — a restrição avisa, ela não encurta nada sozinha.",
{ diasCriticos: ra.dias, dias: ra.dias }));
});
qa.nota = ka.length ? 0 : 100;
})();
(function () {
var ka = l.folgaDias.valor;
var la = N.filter(function (oa) { return d(oa.folga) > ka; });
var ma = N.length ? (la.length / N.length) * 100 : 0;
var na = T("folgaAlta", { medido: j(ma), unidade: "% das tarefas", quantos: la.length, de: N.length,
limite: l.folgaAltaPct.valor, limiteDias: ka, avaliado: true,
maior: la.reduce(function (oa, pa) { return Math.max(oa, d(pa.folga)); }, 0) });
la.forEach(function (oa) {
K.push(w("folgaAlta", oa, "media",
oa.tipo + " " + oa.numero + " tem " + d(oa.folga) + " dias úteis DA OBRA de folga (limite da régua: " + ka + "). " +
"Folga desse tamanho quase sempre é elo que FALTA depois dela, não sobra de prazo.",
"Confira quem deveria depender dessa tarefa — se ninguém depende, ela pode escorregar dois meses sem ninguém notar.",
{ diasCriticos: 0, folga: d(oa.folga) }));
});
na.nota = q(ma, l.folgaAltaPct.valor, r(l.folgaAltaPct.valor));
})();
(function () {
var ka = F.filter(function (qa) { return qa.escopo === "@obra" && qa.critico; })
.sort(function (qa, ra) { return qa.inicio - ra.inicio || qa.fim - ra.fim; });
var la = T("criticoQuebrado", { medido: 0, unidade: "buracos", limite: 0, avaliado: ka.length > 0,
motivo: ka.length ? "" : "nenhuma tarefa crítica — o motor não achou caminho crítico neste cronograma",
criticas: ka.length, esperas: [] });
if (!ka.length) { la.nota = 0; return; }
var ma = 0, na = [], oa = [], pa = null;
ka.forEach(function (qa) {
if (qa.inicio > ma) {
var ra = { de: ma, ate: qa.inicio, dias: qa.inicio - ma, no: qa, antes: pa, explicacao: "" };
qa.preds.forEach(function (sa) {
if (b(qa.predLag, sa) && d(qa.predLag[sa]) > 0 && G.porId[sa] && G.porId[sa].critico) {
var ta = G.porId[sa];
if (ta.fim + d(qa.predLag[sa]) === qa.inicio) ra.explicacao = "espera de " + d(qa.predLag[sa]) + " dia(s) declarada no elo com " + ta.numero;
}
});
if (!ra.explicacao && qa.restricao && qa.restricao.tipo === "nia" && d(qa.restricao.indice) === qa.inicio)
ra.explicacao = "data fixada em " + g(qa.restricao.data);
if (ra.explicacao) oa.push(ra); else na.push(ra);
}
if (qa.fim > ma) ma = qa.fim;
pa = qa;
});
if (ma < O) na.push({ de: ma, ate: O, dias: O - ma, no: pa, explicacao: "", fim: true });
la.medido = na.length;
la.esperas = oa.map(function (qa) { return { de: qa.de, ate: qa.ate, dias: qa.dias, noId: qa.no.id, explicacao: qa.explicacao }; });
na.forEach(function (qa) {
K.push(w("criticoQuebrado", qa.no, "alta",
"O caminho crítico tem um buraco de " + qa.dias + " dia(s) útil(eis) — entre o dia " + qa.de + " e o dia " + qa.ate +
" nenhuma tarefa crítica está correndo" + (qa.fim ? ", e é justamente o trecho que chega na entrega" : "") + ".",
"Ligue as tarefas desse trecho: sem corrente contínua do começo ao fim, ninguém sabe o que segura a data da obra.",
{ diasCriticos: qa.dias, de: qa.de, ate: qa.ate }));
});
la.nota = na.length ? 0 : 100;
})();
(function () {
var ka = F.filter(function (oa) { return oa.marco && oa.tipo === "etapa"; });
var la = ka.filter(function (oa) { return !oa.restricao; });
var ma = F.filter(function (oa) { return oa.marco && oa.tipo !== "etapa"; });
var na = T("marcoSemData", { medido: la.length, unidade: "marcos", de: ka.length,
limite: 0, pior: l.piorMarcoSemData.valor, avaliado: ka.length > 0, marcosSubetapa: ma.length,
motivo: ka.length ? "" : "este cronograma não tem nenhum marco de etapa" });
la.forEach(function (oa) {
K.push(w("marcoSemData", oa, "baixa",
"O marco " + oa.numero + " (" + i(oa.nome, 40) + ") cai em " + h(oa.dataInicio) +
" por causa da rede — não há data fixada nele. Qualquer coisa que mude antes dele muda a data do marco, calada.",
"Se é entrega contratual, fixe a data (arraste a barra no Gantt) para o cronograma avisar quando ela deixar de caber.",
{ diasCriticos: 0 }));
});
na.nota = ka.length ? q((la.length / ka.length) * 100, 0, l.piorMarcoSemData.valor) : 100;
})();
(function () {
var ka = C.hoje ? (typeof C.hoje === "string" ? new Date(C.hoje.slice(0, 10) + "T00:00:00") : new Date(C.hoje.getTime ? C.hoje.getTime() : C.hoje)) : null;
if (!ka || isNaN(ka.getTime())) {
T("comecouNoPassado", { avaliado: false, motivo: "sem a data de hoje (opts.hoje) não dá para dizer o que já devia ter começado" });
return;
}
var la = k(ka);
var ma = null;
if (Q) { var na = new Date(Q + "T00:00:00"); if (!isNaN(na.getTime())) ma = k(na); }
var oa = N.filter(function (va) {
if (!va.dataInicio || !va.dataInicio.getTime) return false;
var wa = k(va.dataInicio);
return wa < la && (ma == null || wa >= ma);
});
if (P) {
var pa = oa.filter(function (va) {
var wa = va.avanco;
if (wa && wa.estado !== "nao-iniciada" && wa.estado !== "empurrada") return false;
if (wa && (wa.iniReal || d(wa.feito) > 0)) return false;
return !(C.realizado && typeof C.realizado === "object" && d(C.realizado[va.id]) > 0);
});
var qa = oa.length ? (pa.length / oa.length) * 100 : 0;
var ra = T("comecouNoPassado", { medido: pa.length, unidade: "tarefas", de: oa.length, pct: j(qa),
limite: 0, pior: l.piorComecouNoPassado.valor, avaliado: true, hoje: f(ka),
corte: Q, fonte: "avanço lançado",
criterio: "só entram as tarefas com início previsto ENTRE a data de corte do avanço e hoje: antes do corte, o que não começou já foi empurrado pela projeção",
motivo: oa.length ? "" : "nenhuma tarefa tinha início previsto entre o corte (" + R + ") e " + h(ka) + " — o avanço deste plano está em dia" });
pa.forEach(function (va) {
K.push(w("comecouNoPassado", va, va.critico ? "alta" : "media",
va.tipo + " " + va.numero + " devia ter começado em " + h(va.dataInicio) + ", depois da data de corte do avanço (" + R + "), e nada foi lançado nela" +
(va.critico ? " — e ela está no caminho crítico." : "."),
"Lance o avanço até hoje (o corte deste plano é " + R + "): ou ela começou e ninguém registrou, ou o plano precisa ser refeito a partir de hoje.",
{ diasCriticos: va.critico ? va.duracao : 0, corte: Q }));
});
ra.nota = q(qa, 0, l.piorComecouNoPassado.valor);
return;
}
if (!C.realizado || typeof C.realizado !== "object") {
T("comecouNoPassado", { avaliado: false, vencidas: oa.length,
motivo: oa.length + " tarefa(s) têm início previsto antes de " + h(ka) +
", mas sem o realizado da obra (CronoPlan.realizadoPorNo) não dá para saber se começaram — não comparado." });
return;
}
var sa = oa.filter(function (va) { return !(d(C.realizado[va.id]) > 0); });
var ta = oa.length ? (sa.length / oa.length) * 100 : 0;
var ua = T("comecouNoPassado", { medido: sa.length, unidade: "tarefas", de: oa.length, pct: j(ta),
limite: 0, pior: l.piorComecouNoPassado.valor, avaliado: true, hoje: f(ka) });
sa.forEach(function (va) {
K.push(w("comecouNoPassado", va, va.critico ? "alta" : "media",
va.tipo + " " + va.numero + " devia ter começado em " + h(va.dataInicio) + " e o realizado dela é zero" +
(va.critico ? " — e ela está no caminho crítico." : "."),
"Ou ela começou e ninguém lançou no diário, ou o plano precisa ser refeito a partir de hoje.",
{ diasCriticos: va.critico ? va.duracao : 0 }));
});
ua.nota = q(ta, 0, l.piorComecouNoPassado.valor);
})();
(function () {
if (!P) {
T("datasInvalidas", { avaliado: false,
motivo: "este cronograma não tem avanço lançado — não há data real para conferir contra a data de corte" });
return;
}
var ka = F.filter(function (qa) { return !!qa.avanco; });
var la = [], ma = [];
ka.forEach(function (qa) {
var ra = qa.avanco;
if (Q) {
if (ra.iniReal && String(ra.iniReal).slice(0, 10) > Q) la.push({ no: qa, campo: "início real", data: String(ra.iniReal).slice(0, 10) });
if (ra.fimReal && String(ra.fimReal).slice(0, 10) > Q) la.push({ no: qa, campo: "fim real", data: String(ra.fimReal).slice(0, 10) });
}
if (d(ra.rest) > 0 && ra.ini != null && d(ra.ini) < d(P.C) && !ra.iniReal && !(d(ra.feito) > 0)) {
ma.push({ no: qa, ini: d(ra.ini) });
}
});
var na = la.length + ma.length;
var oa = ka.length ? (na / ka.length) * 100 : 0;
var pa = T("datasInvalidas", { medido: na, unidade: "tarefas", de: ka.length, pct: j(oa),
limite: 0, pior: l.piorDatasInvalidas.valor, avaliado: ka.length > 0,
reais: la.length, previstas: ma.length, corte: Q,
criterio: "data real posterior à data de corte, e trabalho que falta marcado para antes dela",
motivo: ka.length ? "" : "nenhuma tarefa deste plano tem avanço lançado" });
la.forEach(function (qa) {
K.push(w("datasInvalidas", qa.no, "alta",
qa.no.tipo + " " + qa.no.numero + " tem " + qa.campo + " em " + g(qa.data) + ", DEPOIS da data de corte do avanço (" + R + ") — o corte diz até quando se sabe o que aconteceu, e o plano esticou a barra até essa data.",
"Corrija a data lançada, ou mova a data de corte para " + g(qa.data) + " se o que foi relatado realmente aconteceu até lá.",
{ diasCriticos: qa.no.critico ? qa.no.duracao : 0, campo: qa.campo, data: qa.data, corte: Q }));
});
ma.forEach(function (qa) {
K.push(w("datasInvalidas", qa.no, "alta",
qa.no.tipo + " " + qa.no.numero + " ainda tem trabalho por fazer marcado para ANTES da data de corte (" + R + ") — o plano está prometendo para um dia que já passou.",
"Lance o avanço desta tarefa ou reprograme o plano a partir do corte: o que falta só pode começar depois dele.",
{ diasCriticos: qa.no.critico ? qa.no.duracao : 0, inicio: qa.ini, corte: Q }));
});
pa.nota = q(oa, 0, l.piorDatasInvalidas.valor);
})();
(function () {
var ka = a.CronoSeq;
if (!ka || typeof ka.conferir !== "function") {
T("sequenciaConstrutiva", { avaliado: false,
motivo: "o módulo de sequência de obra (CronoSeq) não está carregado — esta nota NÃO diz que a rede respeita a ordem da obra" });
return;
}
var la;
try { la = ka.conferir(A, B); } catch (oa) { la = null; }
if (!la || !la.ok) {
T("sequenciaConstrutiva", { avaliado: false,
motivo: "o CronoSeq não conseguiu conferir este cronograma" + (la && la.erro ? " (" + i(la.erro, 80) + ")" : "") });
return;
}
var ma = c(la.achados).filter(function (oa) { return oa.gravidade === "grave" || oa.gravidade === "alta"; });
var na = T("sequenciaConstrutiva", { medido: ma.length, unidade: l.sequenciaAchados.unidade,
limite: l.sequenciaAchados.valor, pior: l.piorSequencia.valor, avaliado: true,
graves: c(la.achados).filter(function (oa) { return oa.gravidade === "grave"; }).length,
total: la.resumo.total, naoAvaliadosPelaMatriz: c(la.naoAvaliados).length,
nota: q(ma.length, l.sequenciaAchados.valor, l.piorSequencia.valor) });
ma.slice(0, 12).forEach(function (oa) {
var pa = G.porId[(oa.para && oa.para.id) || ""] || G.porId[(oa.de && oa.de.id) || ""] || null;
K.push(w("sequenciaConstrutiva", pa, oa.gravidade === "grave" ? "alta" : "media",
i(oa.msg, 260),
"Confira o \"Depende de\" das duas: " + (oa.de ? oa.de.num + " (" + oa.de.catNome + ")" : "?") +
" vem antes de " + (oa.para ? oa.para.num + " (" + oa.para.catNome + ")" : "?") + " na obra.",
{ diasCriticos: (pa && pa.critico) ? d(oa.dias) : 0, heuristica: true,
porque: oa.porque || "", seqTipo: oa.tipo, seqGravidade: oa.gravidade, conf: oa.conf, direto: oa.direto }));
});
na.nota = q(ma.length, l.sequenciaAchados.valor, l.piorSequencia.valor);
})();
(function () {
var ka = N.filter(function (pa) { return pa.critico; }).length;
var la = N.length ? (ka / N.length) * 100 : 0;
T("criticoPct", { medido: j(la), unidade: "% das tarefas", quantos: ka, de: N.length,
limite: l.criticoPct.valor, avaliado: true,
texto: j(la) + "% das tarefas estão no caminho crítico." +
(la >= 99 ? " Numa rede em cascata (cada tarefa depois da anterior) isso é 100% por construção — o número só vira sinal depois que a rede tiver elos decididos." : "") });
var ma = F.filter(function (pa) { return pa.preds.length > 0; });
var na = ma.filter(function (pa) { return !pa.predsExplicito; }).length;
var oa = ma.length ? (na / ma.length) * 100 : 0;
T("redeImplicita", { medido: ma.length ? j(oa) : null, unidade: "% das tarefas com predecessora",
quantos: na, de: ma.length, avaliado: ma.length > 0,
motivo: ma.length ? "" : "nenhuma tarefa deste cronograma tem predecessora — não há elo para classificar",
texto: na + " de " + ma.length + " tarefas dependem da ANTERIOR DA LISTA só porque estão embaixo dela — ninguém decidiu esse elo. " +
"Ele é o padrão do motor, não um erro; mas um cronograma cuja rede inteira é herdada da ordem da planilha não sabe o que corre em paralelo na obra." });
})();
var U = x(A, B, C);
(function () {
var ka = T("criticoTeste", { avaliado: U.ok, motivo: U.motivo || "", detalhe: U });
if (!U.ok) { ka.nota = null; return; }
ka.medido = U.falhas.length + U.controlesFalhos.length;
ka.unidade = "tarefas que não responderam ao empurrão";
ka.limite = 0;
ka.testadas = U.testadasCriticas; ka.de = U.criticasTotais; ka.controles = U.controles.length;
ka.camadaTestada = U.camadaTestada;
ka.criticasNaoTestadas = c(U.criticasNaoTestadas).length;
if (U.motivoCamada) ka.camadaMotivo = U.motivoCamada;
ka.nota = ka.medido ? 0 : 100;
if (!U.controles.length) ka.controleMotivo = "nenhuma etapa com folga: numa rede em cascata tudo é crítico e o outro lado do teste (empurrar dentro da folga não pode mexer na entrega) não teve onde rodar";
U.falhas.forEach(function (la) {
var ma = G.porId[la.etapaId];
K.push(w("criticoTeste", ma || { id: la.etapaId, tipo: "etapa", numero: "?", nome: la.nome, etapaId: la.etapaId }, "alta",
"Empurrei a etapa " + (ma ? ma.numero : "") + " (" + i(la.nome, 40) + "), que o motor marca como CRÍTICA, em " + la.empurrao +
" dias úteis e a entrega andou " + (la.medido == null ? "não deu para medir" : la.medido + " dia(s)") + " — devia andar " + la.esperado + ".",
"O vermelho do Gantt está apontando para a tarefa errada nessa etapa: apertá-la não recupera prazo. Confira o \"Depende de\" dela e das seguintes.",
{ diasCriticos: ma ? ma.duracao : 0, medido: la.medido, esperado: la.esperado }));
});
U.controlesFalhos.forEach(function (la) {
var ma = G.porId[la.etapaId];
K.push(w("criticoTeste", ma || { id: la.etapaId, tipo: "etapa", numero: "?", nome: la.nome, etapaId: la.etapaId }, "alta",
"Empurrei a etapa " + (ma ? ma.numero : "") + " (" + i(la.nome, 40) + ") em " + la.empurrao + " dia(s), DENTRO da folga de " +
la.folga + " que o motor dá a ela, e a entrega andou " + (la.medido == null ? "não deu para medir" : la.medido + " dia(s)") + " — devia ficar parada.",
"A folga dessa etapa não é real: o prazo depende dela mais do que o Gantt mostra.",
{ diasCriticos: 0, medido: la.medido, esperado: 0, controle: true }));
});
})();
var V = 0, W = 0, X = [], Y = 0, Z = 0, _ = [], $ = 0;
m.forEach(function (ka) {
var la = L[ka.id];
if (!la) return;
if (ka.pontua) Z++;
var ma = { check: ka.id, nome: ka.nome, peso: ka.peso, pontua: !!ka.pontua, nota: la.nota == null ? null : la.nota,
medido: la.medido == null ? null : la.medido, unidade: la.unidade || "", limite: la.limite == null ? null : la.limite,
pior: la.pior == null ? null : la.pior,
escala: la.pior == null ? "binária: 100 dentro do limite, 0 fora" : "reta: 100 no limite, 0 no pior caso",
avaliado: la.avaliado !== false, motivo: la.motivo || "", heuristica: !!ka.heuristica };
X.push(ma);
if (!ka.pontua || la.avaliado === false || la.nota == null) return;
Y++; V += la.nota * ka.peso; W += ka.peso;
if (la.nota < 100) $++;
if (ka.grave && la.nota === 0) _.push(ka.nome);
});
var aa = W ? Math.round(V / W) : null;
var ba = aa, ca = null;
if (aa != null && _.length && aa > l.tetoComFalhaGrave.valor) {
ba = l.tetoComFalhaGrave.valor; ca = _;
}
var da = [];
var ea = L.redeImplicita, fa = L.criticoPct, ga = L.criticoTeste;
if (ea && ea.avaliado !== false && d(ea.medido) >= 90)
da.push("esta nota não diz que a rede foi DECIDIDA: " + ea.medido + "% dos elos são a ordem da planilha (a tarefa depende da anterior porque está embaixo dela).");
if (fa && d(fa.medido) >= 99)
da.push("todas as tarefas estão no caminho crítico — numa rede em cascata isso é automático, e não há o que priorizar.");
if (ga && ga.controleMotivo)
da.push("o teste do caminho crítico rodou só de um lado: " + ga.controleMotivo + ".");
if (ga && ga.camadaMotivo)
da.push("o teste do caminho crítico não alcançou a camada folha: " + ga.camadaMotivo + ".");
if (ga && ga.avaliado === false && U && U.naoPedido)
da.push("a nota saiu SEM o teste do caminho crítico (não pedido nesta chamada) — ela não diz que empurrar a tarefa crítica empurra a entrega.");
var ha = L.sequenciaConstrutiva;
if (!ha || ha.avaliado === false)
da.push("esta nota NÃO diz que a rede respeita a ordem da obra: a checagem de sequência construtiva não foi avaliada" +
(ha && ha.motivo ? " (" + ha.motivo + ")" : "") + ".");
if (M.length)
da.push(M.length + " checagem(ns) não deu(deram) para avaliar: " + M.map(function (ka) { return ka.nome; }).join(", ") + ".");
var ia = { alta: 0, media: 1, baixa: 2 };
var ja = K.slice().sort(function (ka, la) {
return (la.diasCriticos - ka.diasCriticos) || (ia[ka.severidade] - ia[la.severidade]) ||
((n(la.check) || {}).peso || 0) - ((n(ka.check) || {}).peso || 0);
}).slice(0, 3).map(function (ka) {
return { achadoId: ka.id, check: ka.check, no: ka.no, diasCriticos: ka.diasCriticos, severidade: ka.severidade, texto: ka.texto };
});
K.sort(function (ka, la) {
return (ia[ka.severidade] - ia[la.severidade]) || (la.diasCriticos - ka.diasCriticos) ||
(((n(la.check) || {}).peso || 0) - ((n(ka.check) || {}).peso || 0));
});
return {
ok: true,
camada: E.camada,
resumo: {
nos: F.length, folhas: N.length, etapas: F.filter(function (ka) { return ka.tipo === "etapa"; }).length,
servicosForaDaRegua: E.camada === "executivo" ? c(B.atividades).filter(function (ka) { return ka.tipo === "servico"; }).length : 0,
criticas: N.filter(function (ka) { return ka.critico; }).length,
totalDias: O, dataInicio: B.dataInicio, dataFim: B.dataFim,
modoExecutivo: !!(B.exec && B.exec.rede)
},
nota: { valor: ba, media: aa, formula: p, itens: X, avaliadas: Y, pontuaveis: Z, reprovadas: $,
ressalvas: da, teto: ca ? { valor: l.tetoComFalhaGrave.valor, por: ca.join(", "), porLista: ca.slice() } : null },
achados: K,
piores: { criterio: "dias úteis de caminho crítico tocados pelo achado (medidos pelo motor) — NÃO é previsão de atraso", lista: ja },
checagens: L,
naoAvaliado: M,
criticoTeste: U,
limites: l
};
}
var z = {
LIMITES: l,
CHECAGENS: m,
FORMULA_NOTA: p,
checar: y,
testeCritico: x,
_notaDe: q,
_escopo: s
};
a.CronoSaude = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
