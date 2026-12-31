/*RA:6832d407d09bd927ecef61f3065d2375:baea7c2f2a4008b1ae468ae81da85cf4*/
(function (a) {
"use strict";
function b(P) { return Array.isArray(P) ? P : []; }
function c(P, Q) { return !!P && typeof P === "object" && Object.prototype.hasOwnProperty.call(P, Q); }
function d(P) { var Q = typeof P === "number" ? P : parseFloat(P); return isFinite(Q) ? Q : 0; }
function e(P) { return P === undefined ? undefined : JSON.parse(JSON.stringify(P)); }
function f(P) { return (P && typeof P === "object") ? Object.keys(P) : []; }
function g() { return a.Cronograma; }
function h() { return a.CronoSeq; }
function i() { return a.CronoSaude; }
function j(P, Q) { if (!P[Q] || typeof P[Q] !== "object" || Array.isArray(P[Q])) P[Q] = {}; return P[Q]; }
function k(P, Q) {
P = String(P == null ? "" : P).replace(/\s+/g, " ").trim();
return P.length > Q ? P.slice(0, Q - 1) + "…" : P;
}
function l(P) {
try { return unescape(encodeURIComponent(String(P))).length; } catch (Q) { return String(P).length * 3; }
}
function m(P, Q) {
if (P == null || !isFinite(P)) return "";
Q = Q == null ? 1 : Q;
var R = Math.abs(d(P)).toFixed(Q).replace(".", ",");
if (Q > 0) R = R.replace(/,?0+$/, "");
return (d(P) < 0 ? "-" : "") + (R === "" ? "0" : R);
}
function n(P) {
P = String(P == null ? "" : P);
var Q = P.match(/^(\d{4})-(\d{2})-(\d{2})/);
return Q ? (Q[3] + "/" + Q[2] + "/" + Q[1]) : "";
}
function o(P) {
return (P && P.getFullYear) ? (("0" + P.getDate()).slice(-2) + "/" + ("0" + (P.getMonth() + 1)).slice(-2) + "/" + P.getFullYear()) : "";
}
function p(P, Q, R) { return Math.abs(P) === 1 ? Q : R; }
function q(P) { return new Date(P.getFullYear(), P.getMonth(), P.getDate()).getTime(); }
function r(P) {
var Q = String(P == null ? "" : P).match(/^(\d{4})-(\d{2})-(\d{2})/);
if (!Q) return null;
var R = new Date(Number(Q[1]), Number(Q[2]) - 1, Number(Q[3]));
return isNaN(R.getTime()) ? null : R.getTime();
}
var s = {
contextoBytes: 12000,
nome: 60,
nomeObra: 80,
maxMedicoes: 40,
maxOpcoes: 12,
combinarTop: 3,
compressaoMax: 0.5,
fatorEquipesMax: 3,
diasMin: 1, diasMax: 999,
equipesMin: 1, equipesMax: 50,
motivo: 200,
frasesMin: 4, frasesMax: 6
};
var t = "num|id|nome|categoria|dur|ini|fim|folga|C|preds|feito";
var u = ["excelente", "ótimo", "otimo", "péssimo", "pessimo", "satisfatório", "satisfatorio",
"preocupante", "confortável", "confortavel", "saudável", "saudavel", "robusto", "sólido", "solido",
"significativo", "expressivo", "considerável", "consideravel", "substancial", "promissor", "alarmante",
"animador", "tranquilo", "grave", "ruim", "excelentes", "delicado", "crítica", "critico da obra"];
var v = ["tendência", "tendencia", "no ritmo atual", "vai terminar", "deve terminar",
"projeção", "projecao", "previsão de término", "previsao de termino", "estimativa de término",
"caminha para", "deve fechar", "projetado"];
var w = [
{ op: "mover_tarefa", grupo: "cronograma", campos: ["alvoId", "diaUtil", "motivo"],
porque: "É o que a barra arrastada no Gantt grava (orc.cronograma.restricoes = {id:{tipo:'nia', data}}, js/cronograma.js `_restricoes`). Sem ela a IA só sabe mudar duração e elo — e 'esta frente só começa depois da liberação da concessionária' não tem como ser escrito.",
validacao: [
"⚠ `diaUtil` é ÍNDICE de dia útil (inteiro ≥ 0), NUNCA data: o modelo não sabe o dia de hoje, e data vinda dele é o vetor de escrever 'início em 30/02'. O app converte com o calendário do próprio resultado (Cronograma.calendario(r).dia(k)) antes de gravar em `restricoes`.",
"faixa: 0 ≤ diaUtil ≤ totalDias + 365 (empurrar um ano além do fim já é outro plano, não um ajuste)",
"alvoId ∈ ids do contexto (etapa; subetapa não tem como gravar data neste motor — ver CronoSaude, decisão 5)",
"recusa se o nó estiver 100% realizado (mover o que já foi feito reescreve fato)",
"recusa no orçamento aprovado (Cronograma.congeladoPorAprovacao) — a porta é a revisão"
] },
{ op: "limpar_dependencia", grupo: "cronograma", campos: ["alvoId", "motivo"],
porque: "Hoje `definir_dependencia` com preds:[] significa 'sem predecessora, começa no dia 0' (js/cronograma.js: `parsePreds`), que NÃO é o mesmo que voltar ao padrão 'depende da anterior'. Sem esta op, um replanejamento que erra a topologia só volta pelo Desfazer de 1 nível — e um replanejamento de 30 ops passa do teto de desfazer (js/iaedit.js TETOS.desfazerBytes).",
validacao: [
"apaga a chave em `predecessoras`/`sub.predecessoras` (e em `lags`/`tipos`), não grava []",
"alvoId ∈ ids do contexto",
"o diff tem de mostrar 'volta ao padrão: depende da anterior da lista' — não 'sem dependência'"
] },
{ op: "definir_equipes", grupo: "cronograma", campos: ["folhaId", "n", "motivo"], jaExiste: true,
porque: "JÁ EXISTE, mas só aceita `tipo === 'folha'` (server/ia-editar.js) e o contexto só marca como folha `subetapa` e `soltos` (js/iaedit.js). Uma etapa SEM subetapas — que é a folha real do trabalho na maioria dos orçamentos reais — nunca recebe equipes pela IA, e isso mata metade do crashing.",
validacao: [
"marcar como folha, no contexto, a etapa que não tem subetapa (ou aceitar tipo==='etapa' quando o nó não tiver filhos na rede enviada)",
"n inteiro de " + s.equipesMin + " a " + s.equipesMax + " (já é a régua de hoje)",
"⚠ a op é INERTE onde a duração está digitada: js/cronograma.js `_preparar` dá precedência a `sub.duracoes[id]` sobre equipes. O diff tem de dizer isso, senão a pessoa marca uma mudança que não muda nada"
] },
{ op: "criar_marco", grupo: "cronograma", campos: ["alvoId", "marco", "motivo"],
porque: "`marcar_marco` só LIGA. Não há como desmarcar: uma etapa que a IA transformou em marco por engano fica com duração zero até alguém achar o campo na tela.",
validacao: [
"marco booleano (true liga, false desliga) — sem terceiro estado",
"recusa marcar como marco um nó com realizado > 0 (zerar a duração de algo em andamento apaga a barra que o diário está medindo)",
"⚠ marco NÃO fixa data neste motor (js/cronograma.js: marco só zera a duração; a data continua derivada da rede). O diff não pode dizer 'entrega em 30/06' — quem fixa data é `mover_tarefa`"
] },
{ op: "definir_restricao_fim", grupo: "cronograma", campos: ["alvoId", "diaUtil", "motivo"],
porque: "O par do `mover_tarefa`: 'terminar até' (tipo 'tae' do mapa `restricoes`, que hoje só avisa). É como se escreve prazo contratual de fase sem mentir que a rede o garante.",
validacao: [
"mesma régua de `diaUtil` (índice, nunca data)",
"o motor só AVISA quando o 'tae' não é cumprido — o diff tem de dizer que isto não empurra nada, senão a pessoa acha que marcou e resolveu"
] }
];
function x(P) {
if (P && Array.isArray(P.atividades)) {
return { camada: "folha", lista: P.atividades.filter(function (R) { return R && R.tipo !== "servico"; }) };
}
var Q = b(P && P.etapas).map(function (R, S) {
return { id: R.id, tipo: "etapa", numero: String(S + 1), nome: R.nome, etapaId: R.id,
categoria: R.categoria, duracao: R.duracao, inicio: R.inicio, fim: R.fim, folga: R.folga,
critico: !!R.critico, marco: !!R.marco, preds: b(R.preds), equipeDias: R.equipeDias };
});
return { camada: "etapa", lista: Q };
}
function y(P, Q, R) {
var S = b(P.preds).map(function (U) { return Q[U] || "?"; }).join(",");
var T = [
P.numero,
String(P.id),
k(P.nome, s.nome),
P.marco ? "marco" : String(P.categoria || "outros"),
P.marco ? "0" : String(d(P.duracao)),
String(d(P.inicio)),
String(d(P.fim)),
String(d(P.folga)),
P.critico ? "C" : "",
S || "-"
];
if (R) T.push(c(R, P.id) ? (m(d(R[P.id]), 0) + "%") : "-");
return T.join("|");
}
function z(P, Q, R, S) {
var T = [];
T.push("CRONOGRAMA — " + Q.lista.length + " " + p(Q.lista.length, "nó", "nós") + ", " +
d(P.totalDias) + " " + p(d(P.totalDias), "dia útil", "dias úteis") + " no total.");
T.push("⚠ ini/fim/folga são ÍNDICES DE DIA ÚTIL a partir do dia 0 (0 = primeiro dia de obra). NÃO HÁ DATA NESTE TEXTO, e você não deve escrever nenhuma: quem converte índice em data é o aplicativo.");
T.push("⚠ dur/folga/C (caminho crítico) foram CALCULADOS pelo motor do produto. Não recalcule, não some, não proponha número de dia que você mesmo tenha estimado.");
T.push("camada: " + S + (S === "etapa" ? " (só etapas — ver AVISOS)" : " (etapas e subetapas)"));
T.push("colunas: " + t + (R && R.realizado ? "" : "  [a coluna 'feito' não veio — ver AVISOS]"));
return T;
}
function A(P, Q, R) {
R = R || {};
var S = { ok: false, heuristica: true, texto: "", bytes: 0, teto: 0, camada: "", camadaPedida: "",
resumido: false, porque: "", nos: 0, etapas: 0, folhas: 0, linhas: 0,
cabecalho: [], avisos: [], mapa: {}, fontes: [] };
var T = g();
if (!T || typeof T.estimar !== "function") {
S.erro = "o motor do cronograma (Cronograma.estimar) não está disponível — sem ele não há duração, folga nem caminho crítico, e este módulo não inventa nenhum dos três";
return S;
}
if (!P || !b(P.etapas).length) { S.erro = "orçamento sem etapas"; return S; }
var U = Q;
if (!U || !U.etapas) {
try { U = T.estimar(P, R.override || null, { eap: true }); }
catch (ja) { S.erro = "o motor não conseguiu calcular o cronograma (" + ja.message + ")"; return S; }
}
var V = d(R.teto) > 0 ? Math.floor(d(R.teto)) : s.contextoBytes;
S.teto = V;
var W = x(U);
S.camadaPedida = W.camada;
var X = (R.realizado && typeof R.realizado === "object" && !Array.isArray(R.realizado)) ? R.realizado : null;
var Y = {};
W.lista.forEach(function (ja) { Y[ja.id] = ja.numero; S.mapa[ja.numero] = ja.id; });
S.nos = W.lista.length;
W.lista.forEach(function (ja) { if (ja.tipo === "etapa") S.etapas++; else S.folhas++; });
if (W.camada === "etapa") {
S.avisos.push("o resultado do motor veio SEM a árvore EAP (Cronograma.estimar(orc, override, {eap:true})): só as etapas foram descritas. Nenhuma proposta pode mexer em subetapa, porque nenhuma foi enviada.");
}
if (!X) {
S.avisos.push("realizado NÃO informado: o modelo não sabe o que já foi executado (vem de CronoPlan.realizadoPorNo). Nada aqui pode ser lido como \"a obra ainda não começou\".");
}
if (R.peso !== true) {
S.avisos.push("participação de cada etapa no escopo (peso) NÃO foi enviada: a priorização sai por duração, folga e caminho crítico. Comprimir uma frente pequena pode não mudar nada além da data.");
}
var Z = R.saude, _ = false;
if (Z === undefined && i() && typeof i().checar === "function") {
var $ = R.criticoTeste === true;
_ = !$;
try { Z = i().checar(P, U, { realizado: X || undefined, criticoTeste: $ ? undefined : false }); }
catch (ja) { Z = null; }
}
var aa = [];
if (Z && Z.ok && Z.nota && Z.nota.valor != null) {
aa.push("SAÚDE DO PLANO (régua determinística CronoSaude, camada " + Z.camada + "): nota " +
m(Z.nota.valor, 0) + " de 100, com " + d(Z.nota.avaliadas) + " " +
p(d(Z.nota.avaliadas), "checagem avaliada", "checagens avaliadas") + " e " +
d(b(Z.naoAvaliado).length) + " não " + p(b(Z.naoAvaliado).length, "avaliada", "avaliadas") + ".");
if (Z.resumo) {
aa.push("achados: " + d(Z.resumo.grave) + " graves, " + d(Z.resumo.alta) +
" de severidade alta, " + d(Z.resumo.media) + " média — parte dos limites é HEURÍSTICA desta casa, não norma.");
}
if (_) {
aa.push("- esta nota saiu SEM o teste do caminho crítico (cada empurrão é um recálculo inteiro, e montar contexto é operação de tela): ela não diz que apertar a tarefa vermelha recupera prazo.");
}
b(Z.achados).slice(0, 6).forEach(function (ja) {
aa.push("- [" + ja.severidade + "] " + k(ja.texto, 150));
});
S.fontes.push("CronoSaude.checar");
} else if (Z === false) {
aa.push("SAÚDE DO PLANO: não pedida nesta chamada.");
} else {
aa.push("SAÚDE DO PLANO: não avaliada (CronoSaude não respondeu) — a ausência de achado aqui NÃO quer dizer que o plano esteja certo.");
}
var ba = R.seq;
if (ba === undefined && h() && typeof h().sugerir === "function") {
try { ba = h().sugerir(P, U, { medir: false }); } catch (ja) { ba = null; }
}
var ca = [];
if (ba && ba.ok) {
var da = b(ba.paralelismos);
ca.push("SEQUÊNCIA DE OBRA (matriz CronoSeq — ⚠ HEURÍSTICA, tabela de precedência escrita à mão): " +
b(ba.ligacoes).length + " " + p(b(ba.ligacoes).length, "ligação sugerida", "ligações sugeridas") + ", " +
da.length + " " + p(da.length, "frente que hoje espera sem precisar", "frentes que hoje esperam sem precisar") + ".");
if (!(ba.economia && ba.economia.medido)) {
ca.push("- economia em dias NÃO medida nesta chamada" +
((ba.economia && ba.economia.porque) ? " (" + k(ba.economia.porque, 120) + ")" : "") +
": nenhum número de prazo desta seção pode ser usado como ganho.");
}
da.slice(0, 8).forEach(function (ja) {
ca.push("- " + ja.bNum + " espera " + ja.aNum + ": " + k(ja.porque, 150) +
(ja.medido && ja.dias != null ? " (medido: " + ja.dias + " " + p(ja.dias, "dia", "dias") + ")" : " (economia NÃO medida nesta chamada)"));
});
if (b(ba.pendentes).length) {
ca.push("- " + b(ba.pendentes).length + " " + p(b(ba.pendentes).length, "nó", "nós") +
" sem categoria reconhecida: a matriz não fala deles e nada foi proposto.");
}
S.fontes.push("CronoSeq.sugerir");
} else {
ca.push("SEQUÊNCIA DE OBRA: não avaliada (CronoSeq não respondeu).");
}
S.fontes.push("Cronograma.estimar");
function ea(ja) {
var ka = ja === "etapa" ? W.lista.filter(function (pa) { return pa.tipo === "etapa"; }) : W.lista;
var la = z(U, W, { realizado: X }, ja);
var ma = ka.map(function (pa) { return y(pa, Y, X); });
var na = S.avisos.slice();
if (ja === "etapa" && W.camada === "folha") {
na.unshift("⚠ RESUMIDO: as " + S.folhas + " subetapas NÃO cabem no teto de " + V +
" bytes e ficaram de fora — abaixo estão só as " + S.etapas +
" etapas. Nenhuma proposta sua pode mexer em subetapa, porque você não as viu. Para trabalhar nelas, peça uma etapa por vez.");
}
var oa = la.join("\n") + "\n\n" + ma.join("\n") + "\n\n" + aa.join("\n") + "\n\n" + ca.join("\n") +
(na.length ? "\n\nAVISOS\n" + na.map(function (pa) { return "- " + pa; }).join("\n") : "");
return { texto: oa, cab: la, linhas: ma.length, avisos: na };
}
var fa = ea(W.camada), ga = l(fa.texto);
if (ga > V && W.camada === "folha") {
var ha = ea("etapa"), ia = l(ha.texto);
if (ia <= V) {
S.resumido = true;
S.porque = "o texto na camada folha tinha " + ga + " bytes, acima do teto de " + V +
" — resumido para a camada etapa (" + ia + " bytes). As subetapas não foram enviadas, e o texto diz isso.";
fa = ha; ga = ia;
S.camada = "etapa";
}
}
if (ga > V) {
S.erro = "cronograma grande demais para um pedido só: " + ga + " bytes contra o teto de " + V +
" (" + S.etapas + " " + p(S.etapas, "etapa", "etapas") + ", " + S.folhas + " " +
p(S.folhas, "subetapa", "subetapas") + "). Escolha as etapas e peça uma parte por vez — mandar metade da rede faria a IA propor um plano para uma obra que ela não viu inteira.";
S.bytes = ga;
S.camada = S.camada || W.camada;
return S;
}
if (!S.camada) S.camada = W.camada;
S.texto = fa.texto; S.bytes = ga; S.cabecalho = fa.cab; S.linhas = fa.linhas; S.avisos = fa.avisos;
S.ok = true;
return S;
}
function B(P, Q) {
var R = e(P) || {};
if (!R.cronograma || typeof R.cronograma !== "object" || Array.isArray(R.cronograma)) R.cronograma = {};
b(Q).forEach(function (S) {
var T = R.cronograma;
if (S.tipo === "duracao") {
var U = S.nivel === "folha" ? j(T, "sub") : T;
j(U, "duracoes")[S.id] = S.para;
} else if (S.tipo === "equipes") {
j(j(T, "sub"), "equipes")[S.id] = S.para;
} else if (S.tipo === "ligacao") {
var V = S.nivel === "folha" ? j(T, "sub") : T;
var W = j(V, "predecessoras"), X = j(V, "lags"), Y = j(V, "tipos");
W[S.id] = b(S.preds).slice();
if (f(S.lags).length) X[S.id] = e(S.lags); else delete X[S.id];
if (S.nivel === "folha") { if (f(S.tipos).length) Y[S.id] = e(S.tipos); else delete Y[S.id]; }
}
});
return R;
}
function C(P) {
var Q = g();
if (!Q || !Q.estimar) return null;
try {
var R = Q.estimar(P, null, { eap: true });
var S = !!R.temCiclo;
b(R.exec && R.exec.avisos).forEach(function (T) { if (T && T.tipo === "ciclo") S = true; });
return { dias: d(R.totalDias), fim: R.dataFim ? new Date(R.dataFim.getTime()) : null,
criticos: b(R.caminhoCritico).slice(), ciclo: S };
} catch (T) { return null; }
}
function D(P, Q, R) {
var S = {}, T = {}, U = [], V = [];
b(P).forEach(function (W) { S[W] = 1; });
b(Q).forEach(function (W) { T[W] = 1; });
b(Q).forEach(function (W) { if (!c(S, W)) U.push({ id: W, nome: R[W] || "" }); });
b(P).forEach(function (W) { if (!c(T, W)) V.push({ id: W, nome: R[W] || "" }); });
return { entraram: U, sairam: V };
}
function E(P, Q) {
var R = g();
if (P == null) {
return { dias: null, fonte: "", porque: "não foi dito quanto recuperar — as alternativas saem medidas do mesmo jeito, e nenhuma é marcada como suficiente" };
}
if (typeof P === "number") {
if (!(P > 0)) return { dias: null, fonte: "número", porque: "o atraso informado não é positivo — nada a recuperar" };
return { dias: Math.round(P), fonte: "número passado", porque: "" };
}
if (typeof P === "object") {
if (d(P.dias) > 0) return { dias: Math.round(d(P.dias)), fonte: "atraso.dias", porque: "" };
if (P.ate && R && typeof R.diaUtilDoCorte === "function" && Q) {
var S = r(P.ate);
var T = Q.dataInicio && Q.dataInicio.getTime ? q(Q.dataInicio) : null;
var U = Q.dataFim && Q.dataFim.getTime ? q(Q.dataFim) : null;
var V = "atraso.ate (" + n(P.ate) + ")";
if (S == null) return { dias: null, fonte: V, porque: "não entendi a data-alvo — use \"AAAA-MM-DD\"" };
if (T != null && S < T) {
return { dias: null, fonte: V, foraDaFaixa: "antes",
porque: "a data-alvo (" + n(P.ate) + ") é ANTERIOR ao começo da obra (" + o(Q.dataInicio) + ") — não é um prazo a recuperar, é outra obra" };
}
if (U != null && S >= U) {
return { dias: null, fonte: V, foraDaFaixa: "depois",
porque: "o plano já termina em " + o(Q.dataFim) + ", antes da data-alvo (" + n(P.ate) + ") — não há prazo a recuperar" };
}
var W = R.diaUtilDoCorte(Q, String(P.ate));
if (W != null && isFinite(W)) {
var X = d(Q.totalDias) - d(W);
if (X > 0) return { dias: Math.round(X), fonte: V, porque: "" };
return { dias: null, fonte: V, porque: "a data-alvo cai no último dia útil do plano — não há prazo a recuperar" };
}
return { dias: null, fonte: "atraso.ate", porque: "não consegui situar a data-alvo no calendário deste cronograma (Cronograma.diaUtilDoCorte não respondeu) — a data está dentro da faixa da obra, então isto é defeito: avise" };
}
}
return { dias: null, fonte: "", porque: "atraso em formato que não reconheço — use {dias: N} ou {ate: \"AAAA-MM-DD\"}" };
}
function F(P, Q) {
if (!(d(P) > 0) || !(d(Q) > 0)) return null;
return Math.max(1, Math.ceil(d(P) / d(Q)));
}
function G(P, Q, R) {
R = R || {};
var S = R.r || null;
if (Q && typeof Q === "object" && !Array.isArray(Q) &&
Q.params && c(Q, "totalDias") && Array.isArray(Q.etapas)) {
S = Q; Q = R.atraso;
}
var T = { ok: false, heuristica: true, alvo: null, base: null,
opcoes: [], inertes: [], combinado: null, naoMedidos: [], pendentes: [], avisos: [],
medicoes: 0, fontes: ["Cronograma.estimar"] };
var U = g();
if (!U || typeof U.estimar !== "function") {
T.erro = "o motor do cronograma (Cronograma.estimar) não está disponível — sem ele nada aqui pode ser MEDIDO, e este módulo não devolve recuperação de prazo que não mediu";
return T;
}
if (!P || !b(P.etapas).length) { T.erro = "orçamento sem etapas"; return T; }
if (typeof U.congeladoPorAprovacao === "function" && U.congeladoPorAprovacao(P)) {
T.erro = "este orçamento está APROVADO: a data dele é a que foi aprovada e não muda por replanejamento. Para replanejar, abra a revisão do orçamento — ou, se a obra já começou, o plano de execução dela.";
return T;
}
if (!S || !S.etapas) {
try { S = U.estimar(P, R.override || null, { eap: true }); }
catch (sa) { T.erro = "o motor não conseguiu calcular o cronograma (" + sa.message + ")"; return T; }
}
var V = C(P);
if (!V) { T.erro = "o motor não devolveu prazo para o orçamento como está — sem linha de partida não há efeito a medir"; return T; }
T.base = { dias: V.dias, fim: V.fim, criticos: V.criticos.length };
T.alvo = E(Q, S);
var W = x(S);
var X = {}, Y = {};
W.lista.forEach(function (sa) { X[sa.id] = sa.nome; Y[sa.id] = sa.numero; });
var Z = (P.cronograma && typeof P.cronograma === "object") ? P.cronograma : {};
var _ = !!(Z.exec && Z.exec.rede === true);
var $ = (R.realizado && typeof R.realizado === "object" && !Array.isArray(R.realizado)) ? R.realizado : null;
if (!$) {
T.avisos.push("realizado não informado: não dá para saber o que já foi executado, então NENHUMA alternativa foi descartada por estar em andamento. Passe CronoPlan.realizadoPorNo antes de aplicar qualquer coisa.");
}
var aa = W.lista.some(function (sa) { return sa.tipo !== "etapa"; });
if (aa && !_) {
T.avisos.push("o modo executivo (\"Detalhar o prazo pelas subetapas\") está DESLIGADO: a duração da subetapa é desenhada dentro da janela da etapa. Alternativas em subetapa aparecem medidas — e o que vier com zero está aí em \"inertes\", com o motivo.");
}
var ba = d(R.maxMedicoes) > 0 ? d(R.maxMedicoes) : s.maxMedicoes;
var ca = T.alvo.dias;
function da(sa) {
if (T.medicoes >= ba) {
T.naoMedidos.push({ tipo: sa.tipo, noId: sa.noId, num: sa.num, nome: sa.nome,
porqueNaoMedido: "acima do teto de " + ba + " medições nesta chamada (cada medição é um recálculo inteiro do cronograma)" });
return;
}
T.medicoes++;
var ta = C(B(P, sa.muds));
if (!ta) {
T.naoMedidos.push({ tipo: sa.tipo, noId: sa.noId, num: sa.num, nome: sa.nome,
porqueNaoMedido: "o motor não devolveu prazo com esta alternativa aplicada" });
return;
}
if (ta.ciclo) {
T.naoMedidos.push({ tipo: sa.tipo, noId: sa.noId, num: sa.num, nome: sa.nome, fechaLaco: true,
porqueNaoMedido: "aplicada sozinha, esta alternativa fecha um laço de dependência: o motor desenha ignorando um elo e o prazo que sai não é de ninguém. O produto também a recusaria (\"cria dependência circular\"). Só faz sentido junto com as companheiras — veja `CronoSeq.sugerir().ligacoes[].dependeDe`." });
return;
}
var ua = D(V.criticos, ta.criticos, X);
var va = {
id: sa.tipo + ":" + sa.noId,
tipo: sa.tipo, nivel: sa.nivel, noId: sa.noId, num: sa.num, nome: sa.nome, cat: sa.cat,
de: sa.de, para: sa.para,
medido: true, diasRecuperados: V.dias - ta.dias, diasDepois: ta.dias, fimDepois: ta.fim,
entraramNoCritico: ua.entraram, sairamDoCritico: ua.sairam,
custo: sa.custo, exigeContratar: !!sa.exigeContratar,
atendeSozinha: ca == null ? null : ((V.dias - ta.dias) >= ca),
porque: sa.porque, op: sa.op, muds: sa.muds, heuristica: false
};
if (va.diasRecuperados > 0) T.opcoes.push(va);
else {
va.porqueInerte = va.diasRecuperados === 0
? "medido: o término não mudou. " + sa.porqueInerte
: "medido: esta mudança ALONGA o prazo em " + Math.abs(va.diasRecuperados) + " " + p(Math.abs(va.diasRecuperados), "dia útil", "dias úteis") + ".";
T.inertes.push(va);
}
}
var ea = W.lista.filter(function (sa) {
if (!sa.critico) return false;
if (sa.marco) return false;
if (!(d(sa.duracao) > 0)) return false;
if (sa.tipo === "etapa" && _ && W.lista.some(function (ua) { return ua.tipo !== "etapa" && ua.etapaId === sa.id; })) {
T.pendentes.push({ noId: sa.id, num: sa.numero, nome: sa.nome,
porque: "etapa com subetapas no modo executivo: a duração dela é o vão das subetapas e o campo de duração da etapa é ignorado pelo motor — comprima as subetapas dela" });
return false;
}
if ($ && d($[sa.id]) >= 100) {
T.pendentes.push({ noId: sa.id, num: sa.numero, nome: sa.nome,
porque: "já concluída (100% no realizado) — comprimir o que já foi feito reescreve fato, não plano" });
return false;
}
var ta = (g() && typeof g().travaGravador === "function") ? g().travaGravador(P.cronograma, sa.id, sa.tipo === "etapa" ? "etapa" : "folha", P) : null;
if (ta) { T.pendentes.push({ noId: sa.id, num: sa.numero, nome: sa.nome, porque: ta }); return false; }
return true;
});
if (!ea.length && !T.pendentes.length) {
T.avisos.push("nenhuma tarefa crítica com duração para comprimir — o caminho crítico deste cronograma é só de marcos, ou a rede não tem nada preso a nada.");
}
ea.forEach(function (sa) {
var ta = sa.tipo !== "etapa";
var ua = Math.round(d(sa.duracao)), va = d(sa.equipeDias);
var wa = $ && d($[sa.id]) > 0;
var xa = sa.numero + " " + k(sa.nome, 40);
if (ta && va > 0) {
var ya = Math.max(1, Math.round(d(sa.equipes) || 1));
var za = sa.fonte === "usuario" || sa.fonte === "ia" || sa.fonte === "exec" || sa.duracaoDigitada != null;
if (za) {
T.pendentes.push({ noId: sa.id, num: sa.numero, nome: sa.nome,
porque: "a duração desta subetapa está DIGITADA (" + ua + " dias): o motor dá precedência a ela sobre o número de frentes, então aumentar frentes aqui não muda a data. O que muda é a duração." });
} else {
var Aa = ca != null ? Math.max(1, ua - ca) : Math.max(1, Math.ceil(ua / 2));
var Ba = F(va, Aa) || (ya + 1);
var Ca = Math.min(s.equipesMax, Math.max(ya + 1, Math.min(Ba, ya * s.fatorEquipesMax)));
if (Ca > ya) {
da({
tipo: "equipes", nivel: "folha", noId: sa.id, num: sa.numero, nome: sa.nome, cat: sa.categoria,
de: ya, para: Ca,
muds: [{ tipo: "equipes", nivel: "folha", id: sa.id, para: Ca }],
custo: { frentesAntes: ya, frentesDepois: Ca, frentesAMais: Ca - ya,
porque: "⚠ FRENTES, não pessoas: o motor conta equipe-dia e divide pelo número de frentes (js/cronograma.js). Quantas pessoas cada frente tem, o sistema não sabe." },
exigeContratar: true,
porque: "mais frentes na mesma tarefa (crashing): o motor recalcula a duração como equipe-dias ÷ frentes" +
(wa ? " — ⚠ esta subetapa já começou, e frente nova não rende desde o dia 0" : ""),
porqueInerte: "aumentar frentes não mexeu no término — ou a duração desta subetapa não vem da produtividade, ou o caminho crítico passa por outro lugar.",
op: { op: "definir_equipes", folhaId: sa.id, n: Ca,
motivo: k("mais frentes em " + xa + " para recuperar prazo no caminho crítico", s.motivo) }
});
}
}
}
var Da = Math.max(s.diasMin, Math.ceil(ua * (1 - s.compressaoMax)));
var Ea = ca != null ? Math.max(Da, ua - ca) : Da;
if (Ea < ua && Ea >= s.diasMin && Ea <= s.diasMax) {
var Fa = F(va, ua), Ga = F(va, Ea);
da({
tipo: "duracao", nivel: ta ? "folha" : "etapa", noId: sa.id, num: sa.numero, nome: sa.nome, cat: sa.categoria,
de: ua, para: Ea,
muds: [{ tipo: "duracao", nivel: ta ? "folha" : "etapa", id: sa.id, para: Ea }],
custo: { frentesAntes: Fa, frentesDepois: Ga, frentesAMais: (Fa != null && Ga != null) ? (Ga - Fa) : null,
porque: Fa == null
? "esta tarefa não tem equipe-dias calculado (serviço sem quantidade ou sem base) — o custo em frentes não pôde ser derivado, e não foi estimado"
: "frentes implícitas pela fórmula do próprio motor (equipe-dias ÷ duração, arredondando para cima). ⚠ FRENTES, não pessoas." },
exigeContratar: !!(Fa != null && Ga != null && Ga > Fa),
porque: "comprimir a duração de " + ua + " para " + Ea + " " + p(Ea, "dia útil", "dias úteis") +
" (teto de compressão: metade da duração — abaixo disso não é ajuste, é outro plano)" +
(wa ? " — ⚠ esta tarefa já começou; a compressão vale sobre o que falta, e isso o sistema não sabe calcular" : ""),
porqueInerte: "comprimir esta tarefa não mexeu no término — o caminho crítico passa por outro lugar, ou uma restrição de data segura a rede depois dela.",
op: { op: "definir_duracao", alvoId: sa.id, dias: Ea,
motivo: k("comprimir " + xa + " de " + ua + " para " + Ea + " dias (caminho crítico)", s.motivo) }
});
}
});
var fa = h();
if (fa && typeof fa.sugerir === "function") {
var ga = null;
try { ga = fa.sugerir(P, S, { medir: false }); } catch (sa) { ga = null; }
if (ga && ga.ok) {
T.fontes.push("CronoSeq.sugerir (matriz — heurística)");
var ha = {};
W.lista.forEach(function (sa) { ha[sa.id] = b(sa.preds).slice(); });
b(ga.ligacoes).forEach(function (sa) {
var ta = b(ha[sa.alvoId]), ua = b(sa.preds);
var va = ta.filter(function (za) { return ua.indexOf(za) < 0; });
var wa = false;
f(sa.lags).forEach(function (za) { if (d(sa.lags[za]) < 0) wa = true; });
if (f(sa.tipos).length) wa = true;
if (!va.length && !wa) return;
if ($ && d($[sa.alvoId]) >= 100) {
T.pendentes.push({ noId: sa.alvoId, num: sa.alvoNum, nome: sa.alvoNome,
porque: "já concluída (100% no realizado) — religar a dependência do que já foi feito reescreve fato, não plano" });
return;
}
var xa = $ && d($[sa.alvoId]) > 0;
var ya = b(sa.elos).map(function (za) { return za.porque; }).filter(function (za) { return !!za; });
da({
tipo: "paralelismo", nivel: sa.nivel, noId: sa.alvoId, num: sa.alvoNum, nome: sa.alvoNome, cat: sa.cat,
de: ta.map(function (za) { return Y[za] || "?"; }).join(",") || "-",
para: b(sa.predsNum).join(",") || "-",
muds: [{ tipo: "ligacao", nivel: sa.nivel, id: sa.alvoId, preds: ua.slice(), lags: sa.lags || {}, tipos: sa.tipos || {} }],
custo: { frentesAntes: null, frentesDepois: null, frentesAMais: 0,
porque: "não custa frente nova: é a mesma gente, com duas tarefas correndo juntas. O custo é de RISCO — retrabalho se a frente de trás mudar depois." },
exigeContratar: false,
porque: (va.length ? "deixa de esperar " + va.map(function (za) { return Y[za] || "?"; }).join(", ") : "") +
(va.length && wa ? " e " : "") +
(wa ? "passa a correr junto com a frente de trás (elo início-início, com a sobreposição que a matriz permite)" : "") +
(xa ? " — ⚠ esta frente já começou (" + m(d($[sa.alvoId]), 0) + "% no realizado); soltar a espera do que já está em andamento não recupera o passado" : "") +
". ⚠ HEURÍSTICA (matriz de sequência de obra, CronoSeq): " +
k(ya.length ? ya.join(" · ") : String(sa.motivo || "a matriz não exige a espera que a ordem da planilha impôs"), 300),
porqueInerte: "religar esta dependência não mexeu no término — a frente liberada não estava no caminho crítico.",
op: e(sa.op)
});
});
}
}
T.opcoes.sort(function (sa, ta) {
return (ta.diasRecuperados - sa.diasRecuperados) ||
(d(sa.custo && sa.custo.frentesAMais) - d(ta.custo && ta.custo.frentesAMais)) ||
String(sa.num).localeCompare(String(ta.num));
});
if (T.opcoes.length > s.maxOpcoes) {
T.avisos.push(T.opcoes.length + " alternativas com efeito medido — a tela deve mostrar as " +
s.maxOpcoes + " maiores e guardar o resto atrás de um \"ver todas\". Todas estão em `opcoes`, todas medidas.");
}
var ia = {}, ja = [];
var ka = d(R.combinarTop) > 0 ? d(R.combinarTop) : s.combinarTop;
T.opcoes.forEach(function (sa) {
if (ja.length >= ka || c(ia, sa.noId)) return;
ia[sa.noId] = 1; ja.push(sa);
});
if (ja.length > 1 && T.medicoes < ba) {
T.medicoes++;
var la = [];
ja.forEach(function (sa) { la = la.concat(sa.muds); });
var ma = C(B(P, la));
if (ma && ma.ciclo) {
T.combinado = { medido: false, fechaLaco: true,
porque: "as " + ja.length + " alternativas juntas fecham um laço de dependência — o motor desenharia ignorando um elo, e o prazo daí não é de ninguém" };
} else if (ma) {
var na = 0;
ja.forEach(function (sa) { na += sa.diasRecuperados; });
var oa = D(V.criticos, ma.criticos, X);
T.combinado = { medido: true, quantas: ja.length,
quais: ja.map(function (sa) { return { id: sa.id, num: sa.num, nome: sa.nome, tipo: sa.tipo }; }),
diasRecuperados: V.dias - ma.dias, diasDepois: ma.dias, fimDepois: ma.fim,
somaDosIndividuais: na,
entraramNoCritico: oa.entraram, sairamDoCritico: oa.sairam,
atende: ca == null ? null : ((V.dias - ma.dias) >= ca),
porque: (V.dias - ma.dias) === na
? "medido: juntas recuperam " + (V.dias - ma.dias) + " " + p(V.dias - ma.dias, "dia", "dias") +
", exatamente a soma dos ganhos individuais — neste cronograma elas não disputam a mesma folga"
: "⚠ juntas elas recuperam " + (V.dias - ma.dias) + " " + p(V.dias - ma.dias, "dia", "dias") +
", e não os " + na + " da soma: comprimir o caminho crítico faz outro caminho virar crítico, e é ele que passa a mandar." };
} else {
T.combinado = { medido: false, porque: "o motor não devolveu prazo com as alternativas aplicadas juntas" };
}
} else if (ja.length <= 1) {
T.combinado = { medido: false, porque: "menos de duas alternativas com efeito medido — não há o que combinar" };
} else {
T.combinado = { medido: false, porque: "acima do teto de " + ba + " medições nesta chamada" };
}
(function () {
var sa = {}, ta = [];
T.pendentes.forEach(function (ua) {
if (c(sa, ua.noId)) {
var va = sa[ua.noId];
if (va.porque.indexOf(ua.porque) < 0) va.porque += " · " + ua.porque;
return;
}
sa[ua.noId] = ua; ta.push(ua);
});
T.pendentes = ta;
})();
if (ca != null) {
var pa = T.opcoes.length ? T.opcoes[0].diasRecuperados : 0;
var qa = (T.combinado && T.combinado.medido) ? T.combinado.diasRecuperados : pa;
var ra = ca + " " + p(ca, "dia útil", "dias úteis") + " de atraso";
if (T.medicoes === 0) {
T.avisos.push("⚠ NENHUMA alternativa chegou a ser medida nesta chamada (nada foi rodado no motor): não há como dizer quanto dos " +
ra + " se recupera. Veja `pendentes` (" + T.pendentes.length + ") e `naoMedidos` (" + T.naoMedidos.length + ") para saber por quê.");
} else if (!T.opcoes.length) {
T.avisos.push("⚠ as " + T.medicoes + " " + p(T.medicoes, "alternativa medida", "alternativas medidas") +
" recuperaram ZERO dia (estão em `inertes`, cada uma com o número medido e o motivo) — nenhuma toca os " + ra + ".");
} else if (qa < ca) {
T.avisos.push("⚠ NENHUMA combinação medida aqui recupera os " + ra +
": o melhor que o motor mediu foi " + qa + ". Recuperar o resto é decisão de escopo, de contrato ou de turno — não de replanejamento, e este módulo não vai fingir que é.");
}
}
T.ok = true;
return T;
}
function H() {
this.partes = [];
this.origens = [];
}
var I = "«?»";
H.prototype.n = function (P, Q, R, S) {
var T = typeof P === "string" ? P : m(P, R == null ? 1 : R);
if (T === "" || T == null) {
this.vazios = this.vazios || [];
this.vazios.push({ campo: Q, valor: P === undefined ? "undefined" : String(P) });
this.origens.push({ campo: Q, valor: P, texto: I, vazio: true });
return I;
}
T = T + (S || "");
this.origens.push({ campo: Q, valor: P, texto: T });
return T;
};
function J(P) { return P != null && typeof P !== "boolean" && isFinite(typeof P === "number" ? P : parseFloat(P)); }
H.prototype.cita = function (P, Q) {
P = String(P == null ? "" : P);
this.origens.push({ campo: Q, valor: P, texto: P, citacao: true });
return P;
};
H.prototype.frase = function (P) { this.partes.push(String(P).replace(/\s+/g, " ").trim()); return this; };
function K(P, Q) {
Q = Q || {};
var R = { ok: false, frases: [], texto: "", origens: [], naoDaParaDizer: [], fontes: ["CronoPlan.painel"], heuristica: false };
if (!P || typeof P !== "object") {
R.erro = "sem painel — a narrativa é a leitura dos números do CronoPlan.painel, e não há de onde tirá-los";
return R;
}
var S = new H();
var T = P.kpis || {}, U = P.curva || {};
var V = k((P.obra && P.obra.nome) || "", s.nomeObra);
var W = V ? (/^obra\b/i.test(V) ? S.cita(V, "obra.nome") : "Obra " + S.cita(V, "obra.nome")) : "";
var X = Math.max(s.frasesMin,
Math.min(s.frasesMax, d(Q.maxFrases) > 0 ? d(Q.maxFrases) : s.frasesMax));
if (P.estado && P.estado !== "ok") {
S.frase((W ? W + ": o" : "O") + " acompanhamento não pôde ser montado.");
S.frase("Motivo: " + (P.erro ? S.cita(String(P.erro), "painel.erro") : "o painel não disse qual."));
S.frase("Enquanto isso não se resolve, nenhum número de avanço, prazo ou desempenho desta obra pode ser usado — nem para dentro, nem para o cliente.");
S.frase("Não dá para dizer se a obra está adiantada ou atrasada.");
R.naoDaParaDizer.push("tudo: o painel não foi montado (estado \"" + P.estado + "\")");
return L(R, S, null, X);
}
var Y = P.dataCorte ? n(P.dataCorte) : "";
var Z = T.executadoOrcamento || {};
var _ = T.previstoNaData || null;
var $ = T.idp || null;
var aa = U.projecao || null;
if (J(Z.pct)) {
S.frase((W ? W + ": " : "") + "executado " +
S.n(Z.pct, "kpis.executadoOrcamento.pct", 1, "%") + " do orçamento" +
(Y ? " até " + S.n(Y, "dataCorte") : "") + "." +
(Z.base === "simples" ? " Esse número é média simples: menos de três quintos dos serviços têm valor para pesar." : ""));
} else {
S.frase((W ? W + ": " : "") +
"nenhum serviço foi lançado em diário publicado, então não há executado para medir" + (Y ? " até " + S.n(Y, "dataCorte") : "") + ".");
R.naoDaParaDizer.push("executado: sem diário publicado");
}
if (_ && J(_.pct) && J(_.realPct)) {
var ba = d(_.realPct) - d(_.pct);
var ca = T.situacao ? S.cita(String(T.situacao), "kpis.situacao") : "";
S.frase("Contra " + (_.fonte === "base" ? "a linha de base" : "o plano atual") + ", o previsto para hoje era " +
S.n(_.pct, "kpis.previstoNaData.pct", 1, "%") + " e o feito é " + S.n(_.realPct, "kpis.previstoNaData.realPct", 1, "%") +
" — " + (Math.abs(ba) < 0.05 ? "em cima do plano" : (ba < 0 ? S.n(Math.abs(ba), "kpis.previstoNaData (diferença)", 1) + " pontos percentuais abaixo" : S.n(Math.abs(ba), "kpis.previstoNaData (diferença)", 1) + " pontos percentuais acima")) +
(ca ? " (" + ca + ")" : "") + ".");
if (_.fonte !== "base") {
R.naoDaParaDizer.push("comparação contra plano congelado: não há linha de base — o plano atual muda a cada edição");
}
} else {
S.frase("Não há previsto para a data" + (P.base ? "" : " porque a linha de base não foi congelada") +
", então não dá para dizer se a obra está adiantada ou atrasada.");
R.naoDaParaDizer.push("adiantada/atrasada: sem previsto na data");
}
if ($ && J($.valor)) {
S.frase("O índice de desempenho de prazo está em " + S.n($.valor, "kpis.idp.valor", 3) +
" " + (Number($.valor) < 1 ? "(abaixo de um: entregou-se menos do que o plano previa para a data)" : (Number($.valor) > 1 ? "(acima de um: entregou-se mais do que o plano previa para a data)" : "(em um: entregue exatamente o previsto para a data)")) +
($.rotulo ? ", " + S.cita(String($.rotulo), "kpis.idp.rotulo") : "") + ".");
} else {
var da = (T.evm && T.evm.idpMotivo) ? String(T.evm.idpMotivo) : "sem linha de base congelada, o índice de desempenho de prazo não se calcula.";
S.frase("Sem índice de desempenho de prazo: " + S.cita(da, "kpis.evm.idpMotivo"));
R.naoDaParaDizer.push("IDP: " + da);
}
var ea = T.previsaoTermino;
if (ea && ea.data) {
var fa = J(ea.desvioDU) ? Math.round(d(ea.desvioDU)) : null;
S.frase("O término previsto pela rede" +
(ea.comAvanco && ea.corte ? ", com o avanço lançado até " + S.n(n(ea.corte), "kpis.previsaoTermino.corte") : " (sem avanço lançado)") +
", é " + S.n(n(ea.data), "kpis.previsaoTermino.data") +
(fa == null ? "" : (fa === 0 ? ", em cima da linha de base"
: " — " + S.n(Math.abs(fa), "kpis.previsaoTermino.desvioDU", 0) + " " + p(Math.abs(fa), "dia útil", "dias úteis") +
" " + (fa > 0 ? "depois" : "antes") + " da linha de base" + (ea.base && ea.base.versao ? " v" + S.n(ea.base.versao, "kpis.previsaoTermino.base.versao", 0) : ""))) + ".");
if (!ea.comAvanco) R.naoDaParaDizer.push("término com o realizado dentro: não há avanço lançado neste plano — a data é a da rede sobre o plano como ele está");
} else if (J(T.desvioTerminoDias) && P.base) {
var ga = Math.round(d(T.desvioTerminoDias));
S.frase(ga === 0
? "O término do plano bate com o da linha de base."
: "O término do plano está " + S.n(Math.abs(ga), "kpis.desvioTerminoDias", 0) + " " + p(Math.abs(ga), "dia útil", "dias úteis") +
" " + (ga > 0 ? "depois" : "antes") + " do da linha de base.");
} else if (P.termino && P.termino.ref) {
S.frase("O cadastro da obra termina em " + S.n(n(P.termino.obra), "termino.obra") +
" e " + S.cita(String(P.termino.fonte || "o plano"), "termino.fonte") + " termina em " + S.n(n(P.termino.ref), "termino.ref") +
(P.termino.diasUteis ? " (" + S.n(Math.abs(d(P.termino.diasUteis)), "termino.diasUteis", 0) + " " + p(Math.abs(d(P.termino.diasUteis)), "dia útil", "dias úteis") + " de diferença)" : "") + ".");
} else {
S.frase("Não há linha de base para comparar o término, então o desvio de prazo em dias não existe nesta tela.");
R.naoDaParaDizer.push("desvio de término: sem linha de base");
}
var ha = (aa && typeof aa.ritmoTexto === "string" && aa.ritmoTexto) ? aa.ritmoTexto : "";
var ia = (T.previsaoTermino && T.previsaoTermino.data) ? "Por outra conta, a do ritmo medido nos diários" : "Pelo ritmo medido nos diários";
if (aa && (ha || J(aa.ritmoSemanal)) && J(aa.semanasHistorico) && aa.dataProvavel) {
S.frase(ia + ", " +
(ha ? S.n(ha, "curva.projecao.ritmoTexto", 0, "%") : S.n(aa.ritmoSemanal, "curva.projecao.ritmoSemanal", 2, "%")) +
" por semana em " + S.n(aa.semanasHistorico, "curva.projecao.semanasHistorico", 0) + " " +
p(d(aa.semanasHistorico), "semana", "semanas") + " de histórico, a conclusão cai em " +
S.n(n(aa.dataProvavel), "curva.projecao.dataProvavel") +
((T.previsaoTermino && T.previsaoTermino.data) ? " — essa é uma reta, e não sabe das dependências" : "") + ".");
} else {
var ja = U.projecaoMotivo ? String(U.projecaoMotivo) : "sem ritmo medido nos diários.";
S.frase("Ainda não dá para dizer para onde a obra caminha: " + S.cita(ja, "curva.projecaoMotivo"));
R.naoDaParaDizer.push("ritmo/conclusão: " + ja);
}
var ka = b(P.atencao);
if (ka.length && ka[0] && J(ka[0].desvioPP) && J(ka[0].realPct) && J(ka[0].previstoPct)) {
var la = ka[0];
var ma = null;
if (Array.isArray(P.nos)) {
ma = P.nos.filter(function (oa) {
return oa && oa.folha && oa.desvioPP != null && /^atrasada/.test(String(oa.situacao || ""));
}).length;
if (ma < ka.length) ma = ka.length;
}
var na = "";
if (ma != null && ma > 1) {
na = ", e há mais " + S.n(ma - 1, "nos (frentes atrasadas, lista inteira)", 0) + " " +
p(ma - 1, "frente na mesma situação", "frentes na mesma situação");
} else if (ma == null && ka.length > 1) {
na = ", e há mais " + S.n(ka.length - 1, "atencao (quantidade — lista curta do painel)", 0) + " " +
p(ka.length - 1, "frente", "frentes") + " nesta lista (o painel manda só as primeiras; o total da obra não veio)";
R.naoDaParaDizer.push("quantas frentes atrasadas ao todo: o painel não mandou `nos`, e `atencao` vem cortada em 5");
}
S.frase("O maior atraso está em " + S.n(String(la.numero || ""), "atencao[0].numero") + " " + S.cita(k(la.nome, 50), "atencao[0].nome") +
": " + S.n(la.realPct, "atencao[0].realPct", 1, "%") + " feito contra " + S.n(la.previstoPct, "atencao[0].previstoPct", 1, "%") +
" previstos" + na + ".");
} else if (J(Z.pct)) {
S.frase("Nenhuma frente aparece como atrasada na comparação por nó.");
}
return L(R, S, aa, X);
}
function L(P, Q, R, S) {
var T = Q.partes.slice(0, S);
while (T.length < s.frasesMin && T.length < Q.partes.length) T.push(Q.partes[T.length]);
P.frases = T;
P.origens = Q.origens;
P.texto = T.join(" ");
P.avisos = [];
var U = N(P.texto, Q.origens);
if (!U.ok) P.avisos.push("⚠ número sem origem no painel: " + U.estranhos.join(", ") + " — isto é defeito deste módulo, não do painel.");
var V = b(Q.vazios);
P.vazios = V;
if (V.length) {
var W = P.frases.filter(function (_) { return _.indexOf(I) > -1; });
P.frases = P.frases.filter(function (_) { return _.indexOf(I) < 0; });
P.texto = P.frases.join(" ");
P.naoDaParaDizer = b(P.naoDaParaDizer).concat(V.map(function (_) {
return "campo sem valor representável no painel (" + _.campo + " = " + _.valor + ") — a frase que dependia dele não foi escrita";
}));
P.avisos.push("⚠ " + V.length + " " + p(V.length, "campo do painel não tinha valor representável", "campos do painel não tinham valor representável") +
" (" + V.map(function (_) { return _.campo; }).join(", ") + "): " + W.length + " " +
p(W.length, "frase foi retirada", "frases foram retiradas") + " em vez de sair com buraco.");
}
if (/\s\s|\bem\s+semanas\b|está em \(|executado % |era % /.test(" " + P.texto + " ")) {
P.avisos.push("⚠ o texto tem buraco onde deveria haver número — isto é defeito deste módulo.");
}
var X = P.texto;
b(Q.origens).forEach(function (_) { if (_.citacao && _.texto) X = X.split(_.texto).join(" "); });
X = X.toLowerCase();
P.proprio = X;
var Y = [];
u.forEach(function (_) { if (X.indexOf(_) > -1) Y.push(_); });
if (Y.length) P.avisos.push("⚠ adjetivo sem conta no texto: " + Y.join(", "));
if (!R) {
var Z = [];
v.forEach(function (_) { if (X.indexOf(_) > -1) Z.push(_); });
if (Z.length) P.avisos.push("⚠ palavra de tendência sem projeção medida: " + Z.join(", "));
}
P.ok = true;
return P;
}
function M(P) {
return String(P == null ? "" : P).match(/\d+(?:[.,]\d+)*/g) || [];
}
function N(P, Q) {
var R = {};
b(Q).forEach(function (T) {
M(T.texto).forEach(function (U) { R[U] = (R[U] || 0) + 1; });
});
var S = [];
M(P).forEach(function (T) {
if (R[T] > 0) R[T]--;
else if (S.indexOf(T) < 0) S.push(T);
});
return { ok: S.length === 0, estranhos: S };
}
var O = {
VERSAO: "1.0",
TETOS: s,
LEGENDA: t,
ADJETIVOS_VETADOS: u,
TENDENCIA_VETADA: v,
OPS_PROPOSTAS: w,
contexto: A,
replanejar: G,
narrativa: K,
_numeros: M,
_conferirNumeros: N,
_copiaCom: B
};
a.CronoIA = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
