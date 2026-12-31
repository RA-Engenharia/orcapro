/*RA:32c6255774bcd8f8bf76a4ca7850caec:1bfabb8d1cc4e46647636b8634dbd021*/
(function (a) {
"use strict";
var b = ["Material", "Mão de obra", "Projeto / detalhamento", "Equipamento", "Programação", "Retrabalho", "Clima", "Cliente / terceiros", "Frente anterior atrasada", "Outros"];
var c = ["Material", "Projeto", "Mão de obra", "Equipamento", "Área / frente", "Contrato / financeiro", "Aprovação / licença", "Outros"];
var d = { AFAZER: "afazer", FEITO: "feito", NAOFEITO: "naofeito" };
function e(T) { return (T < 10 ? "0" : "") + T; }
function f(T) { return T instanceof Date && !isNaN(T.getTime()); }
function g(T) {
var U = new Date(T.getTime());
var V = (U.getDay() + 6) % 7;
U.setDate(U.getDate() - V);
U.setHours(0, 0, 0, 0);
return U;
}
function h(T) { var U = g(T); return U.getFullYear() + "-" + e(U.getMonth() + 1) + "-" + e(U.getDate()); }
function i(T) { return e(T.getDate()) + "/" + e(T.getMonth() + 1); }
function j(T) {
var U = String(T == null ? "" : T).slice(0, 10).split("-");
return U.length === 3 ? U[2] + "/" + U[1] + "/" + U[0] : String(T == null ? "" : T);
}
function k(T, U) {
if (!f(T)) T = new Date();
U = U > 0 ? Math.floor(U) : 6;
var V = g(T), W = [];
for (var X = 0; X < U; X++) {
var Y = new Date(V.getTime()); Y.setDate(Y.getDate() + X * 7);
var Z = new Date(Y.getTime()); Z.setDate(Z.getDate() + 6);
W.push({
idx: X, chave: h(Y), ini: Y, fim: Z,
rotulo: X === 0 ? "Esta semana" : "Sem " + (X + 1),
periodo: i(Y) + "–" + i(Z)
});
}
return W;
}
function l(T) { return Array.isArray(T) ? T : (T ? [T] : []); }
function m(T) { return T && Array.isArray(T.tarefas) ? T.tarefas : []; }
function n(T) {
var U = 0, V = T && l(T.restricoes);
for (var W = 0; W < V.length; W++) { if (V[W] && !V[W].removida) U++; }
return U;
}
function o(T) { return n(T) === 0; }
function p(T, U) {
return l(T).filter(function (V) { return V && V.semana === U; });
}
function q(T, U) {
var V = p(T, U).filter(function (_) { return _.comprometida; });
var W = 0, X = 0, Y = 0;
V.forEach(function (_) {
if (_.status === d.FEITO) W++;
else if (_.status === d.NAOFEITO) X++;
else Y++;
});
var Z = V.length;
return {
chave: U, comprometidas: Z, feitas: W, naofeitas: X, pendentes: Y,
ppc: Z > 0 ? W / Z : null
};
}
function r(T, U) {
return l(U).map(function (V) {
var W = q(T, V.chave);
return { chave: V.chave, rotulo: V.rotulo, periodo: V.periodo, ppc: W.ppc, comprometidas: W.comprometidas, feitas: W.feitas };
});
}
function s(T) {
var U = 0, V = 0;
l(T).forEach(function (W) { if (W.ppc != null) { U += W.ppc; V++; } });
return V > 0 ? U / V : null;
}
function t(T, U) {
var V = U ? {} : null;
if (V) l(U).forEach(function (Z) { V[Z] = 1; });
var W = {}, X = 0;
l(T).forEach(function (Z) {
if (!Z || Z.status !== d.NAOFEITO) return;
if (V && !V[Z.semana]) return;
var _ = (Z.causa && String(Z.causa).trim()) || "Não informada";
W[_] = (W[_] || 0) + 1; X++;
});
var Y = Object.keys(W).map(function (Z) { return { causa: Z, n: W[Z], pct: X > 0 ? W[Z] / X : 0 }; });
Y.sort(function (Z, _) { return _.n - Z.n; });
return { linhas: Y, total: X };
}
function u(T) {
var U = [];
l(T).forEach(function (V) {
l(V && V.restricoes).forEach(function (W) {
if (W && !W.removida) U.push({ tarefaId: V.id, tarefa: V.titulo, semana: V.semana, tipo: W.tipo, descricao: W.descricao, responsavel: W.responsavel, prazo: W.prazo, id: W.id });
});
});
U.sort(function (V, W) { return String(V.prazo || "9999").localeCompare(String(W.prazo || "9999")); });
return U;
}
function v(T, U) {
var V = U && U.length ? U[0] : null;
var W = V ? q(T, V.chave) : { comprometidas: 0, feitas: 0, ppc: null };
var X = r(T, U || []);
var Y = u(T);
var Z = 0, _ = 0;
var $ = {}; l(U).forEach(function (aa) { $[aa.chave] = 1; });
l(T).forEach(function (aa) {
if (!aa || !$[aa.semana]) return;
if (!aa.comprometida) { Z++; if (o(aa)) _++; }
});
return {
ppcSemana: W.ppc, comprometidas: W.comprometidas, feitas: W.feitas,
ppcMedio: s(X),
restricoesAbertas: Y.length,
naLista: Z, comprometiveis: _
};
}
function w(T) { return String(T || "").toLowerCase().replace(/\s+/g, " ").trim(); }
function x(T, U, V, W) {
var X = [];
if (!V) return X;
var Y = new Date(String(V).slice(0, 10) + "T00:00:00");
if (isNaN(Y.getTime())) return X;
var Z = new Date(Y.getTime() + 6 * 86400000);
var _ = new Date(String(U || V).slice(0, 10) + "T00:00:00");
if (isNaN(_.getTime())) _ = Y;
var $ = {};
l(W).forEach(function (aa) { if (aa && aa.semana === V) $[w(aa.titulo)] = 1; });
l(T).forEach(function (aa) {
if (!aa || aa.inicio == null || aa.fim == null || !aa.nome) return;
var ba = new Date(_.getTime() + aa.inicio * 86400000);
var ca = new Date(_.getTime() + aa.fim * 86400000);
if (ca < Y || ba > Z) return;
if ($[w(aa.nome)]) return;
$[w(aa.nome)] = 1;
X.push({ titulo: aa.nome, frente: aa.categoriaNome || aa.categoria || "", semana: V, comprometida: false, status: "afazer", restricoes: [], origem: "cronograma" });
});
return X;
}
function y(T) { return Object.prototype.toString.call(T) === "[object Date]" && !isNaN(T.getTime()); }
function z(T) {
if (y(T)) return T.getFullYear() + "-" + e(T.getMonth() + 1) + "-" + e(T.getDate());
var U = String(T == null ? "" : T).slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(U) ? U : "";
}
function A(T, U) {
var V = T.split("-"), W = new Date(+V[0], (+V[1]) - 1, +V[2]);
W.setDate(W.getDate() + U);
return z(W);
}
function B(T, U) {
var V = [], W = [];
if (!T || !Array.isArray(T.etapas)) return { nos: V, detalhe: "etapa", avisos: W };
var X = U || (T.exec && T.exec.detalhe) || "etapa";
var Y = Array.isArray(T.atividades);
if (X !== "etapa" && !Y) {
W.push("as subetapas não puderam ser montadas" + (T.exec && T.exec.erro ? " (" + T.exec.erro + ")" : "") + " — as tarefas foram puxadas por etapa.");
X = "etapa";
}
var Z = {};
T.etapas.forEach(function (_) { if (_ && _.id != null) Z[_.id] = _.nome || ""; });
if (X !== "etapa") {
T.atividades.forEach(function (_) {
if (!_ || _.papel !== "folha") return;
if (_.tipo !== "etapa" && _.tipo !== "subetapa" && _.tipo !== "soltos") return;
var $ = Z[_.etapaId] || "";
var aa = _.tipo === "etapa" ? (_.nome || $) : (($ ? $ + " › " : "") + (_.nome || ""));
V.push({ cronoNoId: String(_.id), etapaId: _.etapaId != null ? String(_.etapaId) : "", etapaNome: $,
tipo: _.tipo, titulo: aa, categoria: _.categoria || "", categoriaNome: _.categoriaNome || "",
ini: z(_.dataInicio), fim: z(_.dataFim),
estado: (_.avanco && _.avanco.estado) ? String(_.avanco.estado) : "" });
});
} else {
T.etapas.forEach(function (_) {
if (!_) return;
V.push({ cronoNoId: _.id != null ? String(_.id) : "", etapaId: _.id != null ? String(_.id) : "", etapaNome: _.nome || "",
tipo: "etapa", titulo: _.nome || "", categoria: _.categoria || "", categoriaNome: _.categoriaNome || "",
ini: z(_.dataInicio), fim: z(_.dataFim),
estado: (_.avanco && _.avanco.estado) ? String(_.avanco.estado) : "" });
});
}
return { nos: V, detalhe: X, avisos: W };
}
function C(T, U, V) {
var W = { sugestoes: [], jaNoPlano: 0, cobertas: [], concluidas: 0 };
var X = z(U);
if (!X) return W;
var Y = A(X, 6);
var Z = {}, _ = {}, $ = {}, aa = [];
l(V).forEach(function (ba) {
if (!ba || ba.semana !== U) return;
if (ba.cronoNoId) Z[String(ba.cronoNoId)] = 1;
else _[w(ba.titulo)] = 1;
});
l(T).forEach(function (ba) {
if (!ba || !ba.titulo || !ba.ini || !ba.fim) return;
if (ba.fim < X || ba.ini > Y) return;
if (ba.estado === "concluida") { W.concluidas++; return; }
if ((ba.cronoNoId && Z[ba.cronoNoId]) || _[w(ba.titulo)]) { W.jaNoPlano++; return; }
if (ba.tipo !== "etapa" && ((ba.etapaId && Z[ba.etapaId]) || (ba.etapaNome && _[w(ba.etapaNome)]))) {
if (!$[ba.etapaNome]) { $[ba.etapaNome] = []; aa.push(ba.etapaNome); }
$[ba.etapaNome].push(ba.titulo);
return;
}
if (ba.cronoNoId) Z[ba.cronoNoId] = 1;
_[w(ba.titulo)] = 1;
var ca = { titulo: ba.titulo, frente: ba.categoriaNome || ba.categoria || "", semana: U,
comprometida: false, status: "afazer", restricoes: [], origem: "cronograma" };
if (ba.cronoNoId) ca.cronoNoId = ba.cronoNoId;
if (ba.etapaId) ca.etapaId = ba.etapaId;
if (ba.etapaNome) ca.etapaNome = ba.etapaNome;
W.sugestoes.push(ca);
});
W.cobertas = aa.map(function (ba) { return { etapa: ba, folhas: $[ba] }; });
return W;
}
function D(T, U, V, W, X) {
var Y = X && X.Cronograma;
if (!Y || typeof Y.estimar !== "function") return { ok: false, erro: "o motor do cronograma não está carregado.", sugestoes: [], jaNoPlano: 0, cobertas: [] };
var Z;
try { Z = Y.estimar(T, U && U.inicio ? { dataInicio: U.inicio } : null, { eap: true }); }
catch (aa) { return { ok: false, erro: "falha ao estimar o cronograma: " + (aa && aa.message), sugestoes: [], jaNoPlano: 0, cobertas: [] }; }
var _ = B(Z);
var $ = C(_.nos, V, W);
$.ok = true; $.detalhe = _.detalhe; $.avisos = _.avisos;
$.fonte = T && T._planoDaObra ? "plano" : "orcamento";
$.comAvanco = !!(Z && Z.avanco && Z.avanco.corte);
$.corte = $.comAvanco ? String(Z.avanco.corte).slice(0, 10) : null;
return $;
}
function E(T) {
if (!T || !T.ok) return { tipo: "erro", msg: "Não deu para puxar do cronograma: " + ((T && T.erro) || "motivo desconhecido") + "." };
var U = T.detalhe === "etapa" ? "etapa(s)" : "subetapa(s)";
var V = [];
if (T.sugestoes.length) V.push(T.sugestoes.length + " tarefa(s) do cronograma entraram no plano desta semana (por " + (T.detalhe === "etapa" ? "etapa" : "subetapa") + ") — gerencie as restrições e comprometa.");
else V.push("Nada novo para esta semana: nenhuma " + U.replace("(s)", "") + " do cronograma cai nela, ou já está no plano.");
if (T.jaNoPlano) V.push(T.jaNoPlano + " já estava(m) no plano.");
if (T.concluidas) V.push(T.concluidas + " " + U + " desta semana já estão CONCLUÍDAS no avanço e não entraram — o Plano da Semana compromete o que falta.");
if (T.fonte === "orcamento") V.push("⚠ Estas datas são as do ORÇAMENTO: esta obra ainda não tem plano de execução iniciado, então a rede, os calendários das frentes e o avanço lançado não entram nelas.");
else if (T.fonte === "plano") V.push(T.comAvanco ? "Datas do plano de execução, com o avanço lançado até " + j(T.corte) + "." : "Datas do plano de execução (sem avanço lançado).");
T.cobertas.forEach(function (W) {
V.push(W.folhas.length + " subetapa(s) de \"" + W.etapa + "\" não entraram porque a etapa inteira já está no plano desta semana — para planejar por subetapa, abra a tarefa \"" + W.etapa + "\", clique em Excluir e puxe de novo.");
});
(T.avisos || []).forEach(function (W) { V.push(W); });
return { tipo: "ok", msg: V.join(" ") };
}
var F = { rejeitada: 1, pendente: 1 };
var G = { aprovada: 1, paga: 1 };
function H(T, U, V) {
var W = 0, X = false, Y = false, Z = 0;
l(T).forEach(function (_) {
if (!_ || _.obraId !== U) return;
if (G[_.status] !== 1) return;
Z++;
if (_.percentual != null && _.percentual !== "") { W += V(_.percentual); X = true; }
else if (V(_.valor) > 0) Y = true;
});
if (!Z) return 0;
if (!X && Y) return null;
return Math.round(W);
}
function I(T, U) {
U = U || {};
var V = T && T.obra, W = T && T.orc;
var X = U.num;
if (!V || !W || !V.orcamentoId) return null;
if (typeof X !== "function") return { nome: V.nome || "", erro: "conversor de número (Util.num) não informado." };
var Y = y(T.hoje) ? T.hoje : new Date();
var Z = H(T.medicoes, V.id, X);
var _ = T.base || null;
if (_) {
var $ = U.CronoPlan, aa = U.Cronograma, ba = U.Orcamento, ca = U.Fisico;
var da = function (sa) { return { nome: V.nome || "", fonte: "base", baseVersao: _.versao, erro: sa, medido: Z }; };
if (!$ || !aa || !ba || !ca || typeof ba.valoresEAP !== "function" || typeof $.realizadoPorNo !== "function" ||
typeof $.confrontoPorNo !== "function" || typeof ca.porServico !== "function") return da("módulos do planejamento não carregados");
if (typeof $.baseVale === "function") {
var ea = $.baseVale(_, W, T.orcamentos);
if (!ea.ok) return da("a linha de base v" + _.versao + " é de outro orçamento (" + (ea.orcNumero || ea.orcamentoId) + ") — reprograme a partir do plano atual");
}
try {
var fa = ba.valoresEAP(W);
if (!fa || !fa.ok) return da((fa && fa.motivo) || "valores de venda indisponíveis");
var ga = l(T.rdosPublicaveis), ha = "";
ga.forEach(function (sa) { var ta = String((sa && sa.data) || "").slice(0, 10); if (ta > ha) ha = ta; });
var ia = ha || z(Y);
var ja = ca.porServico(ga, V.id, { ate: ia });
var ka = $.realizadoPorNo(W, ja, { valores: fa, dataCorte: ia, opcionaisIncluidos: l(_.opcionaisIncluidos) });
if (!ka || ka.ok === false) return da((ka && ka.erro) || "realizado indisponível");
var la = V.inicio || (_.cal && _.cal.dataInicio) || null;
var ma = aa.estimar(T.orcPlano || W, la ? { dataInicio: la } : null, { eap: true, valores: fa });
var na = $.confrontoPorNo(_, ma, ka, { dataCorte: ia, hoje: z(Y) });
if (!na || na.erro || !na.totais) return da((na && na.erro) || "confronto indisponível");
var oa = na.totais;
if (oa.previstoPct == null || oa.realPct == null) return da("a linha de base não tem valor para comparar");
return { nome: V.nome || "", fonte: "base", baseVersao: _.versao, dataCorte: na.dataCorte,
prevPct: oa.previstoPct, realPct: oa.realPct, prev: Math.round(oa.previstoPct), real: Math.round(oa.realPct),
desvio: Math.round((oa.realPct - oa.previstoPct) * 10) / 10, idp: oa.IDP, medido: Z };
} catch (sa) { return da("falha ao calcular: " + (sa && sa.message)); }
}
if (!V.inicio) return null;
var pa = parseInt(W.cronogramaMeses || 6, 10) || 6;
var qa = new Date(String(V.inicio).slice(0, 10) + "T00:00:00");
if (isNaN(qa.getTime())) return null;
var ra = Math.max(0, Math.min(100, ((Y - qa) / (30.44 * 86400000)) / pa * 100));
if (Z === null) return null;
if (ra <= 0 && Z <= 0) return null;
return { nome: V.nome || "", fonte: "linear", prevPct: ra, realPct: Z,
prev: Math.round(ra), real: Math.round(Math.max(0, Math.min(100, Z))), desvio: Math.round(Z) - Math.round(ra), medido: Z };
}
function J(T) { return (T > 0 ? "+" : "") + (Math.round(T * 10) / 10).toFixed(1).replace(".", ",") + " pts"; }
function K(T) {
var U = l(T);
var V = U.filter(function (ba) { return ba && !ba.erro && ba.prev != null && ba.real != null; });
var W = V.filter(function (ba) { return ba.fonte === "base"; });
var X = V.filter(function (ba) { return ba.fonte === "linear"; });
var Y = U.filter(function (ba) { return ba && ba.erro; });
function Z(ba) {
return ba.reduce(function (ca, da) { return ca + (da.fonte === "base" ? (da.realPct - da.prevPct) : (da.real - da.prev)); }, 0) / ba.length;
}
var _ = Y.length ? " · " + Y.length + " obra(s) com linha de base sem cálculo (" + Y[0].nome + ": " + Y[0].erro + ")" : "";
if (W.length) {
var $ = Z(W);
return { titulo: "Previsto × Real", valor: J($), positivo: $ >= 0,
sub: "linha de base · executado × previsto na data, os dois pelo valor de cada subetapa na base · média de " + W.length + " obra(s)" +
(X.length ? " · " + X.length + " sem linha de base fora da média" : "") + _ };
}
if (X.length) {
var aa = Z(X);
return { titulo: "Medido × prazo linear", valor: J(aa), positivo: aa >= 0,
sub: "boletins aprovados × prazo decorrido · média de " + X.length + " obra(s) · sem linha de base" + _ };
}
if (Y.length) return { titulo: "Previsto × Real", valor: "—", positivo: true, sub: _.slice(3) };
return null;
}
function L(T) { return String(Math.round(T * 10) / 10).replace(".", ",") + "%"; }
function M(T) {
if (!T) return { prev: "", real: "" };
if (T.fonte === "base") {
return { prev: "Previsto na linha de base" + (T.baseVersao ? " v" + T.baseVersao : "") + (T.dataCorte ? " em " + T.dataCorte.split("-").reverse().join("/") : "") + ": " + L(T.prevPct),
real: "Executado na régua da linha de base" + (T.baseVersao ? " v" + T.baseVersao : "") + " (diários publicáveis, cada subetapa pelo valor na base): " + L(T.realPct) +
(T.medido != null ? " · medido nos boletins aprovados: " + L(T.medido) : " · medido nos boletins: sem percentual") };
}
return { prev: "Prazo decorrido (linear, sem linha de base): " + L(T.prevPct), real: "Medido nos boletins aprovados: " + L(T.realPct) };
}
function N(T) {
var U = l(T).filter(function (X) { return X && !X.erro; });
var V = U.some(function (X) { return X.fonte === "base"; }), W = U.some(function (X) { return X.fonte === "linear"; });
if (V && W) return { titulo: "Previsto × Realizado", sub: "Com linha de base: previsto × executado, os dois pelo valor de cada subetapa na base (diários). Sem base: prazo decorrido × medido nos boletins aprovados." };
if (V) return { titulo: "Previsto × Realizado", sub: "Previsto da linha de base × executado na régua da base (diários publicáveis), por obra" };
if (W) return { titulo: "Medido × prazo linear", sub: "Prazo decorrido (linear) × medido nos boletins aprovados, por obra — sem linha de base" };
return { titulo: "Previsto × Realizado", sub: "Por obra" };
}
var O = [
{ id: "lookahead", nome: "Lookahead", desc: "Semanas futuras" },
{ id: "liberada", nome: "Liberada", desc: "Livre p/ comprometer" },
{ id: "execucao", nome: "Em Execução", desc: "Comprometidas (plano)" },
{ id: "impedida", nome: "Impedimento", desc: "Restrição aberta" },
{ id: "naofeito", nome: "Não cumprida", desc: "Com causa registrada" },
{ id: "feito", nome: "Concluída", desc: "Entregue" }
];
function P(T, U) {
if (!T) return "lookahead";
if (T.status === d.FEITO) return "feito";
if (T.status === d.NAOFEITO) return "naofeito";
if (n(T) > 0) return "impedida";
if (T.comprometida) return "execucao";
return String(T.semana || "") > String(U || "") ? "lookahead" : "liberada";
}
function Q(T, U, V) {
if (!T) return { ok: false, msg: "Tarefa não encontrada." };
V = V || {};
var W = P(T, V.chaveAtual);
if (W === U) return { ok: false, msg: "" };
var X = (W === "feito" || W === "naofeito") && !!T.semana && String(T.semana) < String(V.chaveAtual || "");
if (X && !V.confirmaHistorico) {
return { ok: false, precisa: "historico", msg: "Essa tarefa é de semana já medida no PPC — mover reescreve o histórico (gráfico e causas)." };
}
function Y() { delete T.concluidaEm; delete T.concluidaVia; }
switch (U) {
case "feito":
if (!o(T)) return { ok: false, precisa: "restricoes", msg: "Remova as restrições antes de concluir." };
var Z = !T.comprometida;
T.status = d.FEITO; T.causa = "";
T.concluidaEm = String(V.hojeISO || "").slice(0, 10);
return { ok: true, msg: Z ? "✓ Concluída (fora do PPC — não estava comprometida no plano)." : "✓ Concluída." };
case "naofeito":
if (!T.comprometida) return { ok: false, msg: "Só tarefa comprometida no plano pode ser marcada como não cumprida — comprometa primeiro (Em Execução)." };
if (!V.causa) return { ok: false, precisa: "causa", msg: "Informe a causa do não-cumprimento." };
T.status = d.NAOFEITO; T.causa = String(V.causa);
Y();
return { ok: true, msg: "Causa registrada: " + T.causa };
case "execucao":
if (!o(T)) return { ok: false, precisa: "restricoes", msg: "Remova as restrições antes de comprometer." };
T.comprometida = true; T.status = d.AFAZER; T.causa = "";
Y();
if (V.chaveAtual && T.semana !== V.chaveAtual) T.semana = V.chaveAtual;
return { ok: true, msg: "Comprometida no plano da semana." };
case "liberada":
if (n(T) > 0) return { ok: false, precisa: "restricoes", msg: "Esta tarefa tem restrição aberta — remova no cartão antes de liberar." };
T.comprometida = false; T.status = d.AFAZER; T.causa = "";
Y();
if (V.chaveAtual && String(T.semana || "") > String(V.chaveAtual)) T.semana = V.chaveAtual;
return { ok: true, msg: W === "execucao" ? "Tirada do plano da semana." : "Liberada p/ comprometer." };
case "lookahead":
if (!V.chaveProxima) return { ok: false, msg: "Semana de destino indisponível." };
T.comprometida = false; T.status = d.AFAZER; T.causa = "";
Y();
if (String(T.semana || "") <= String(V.chaveAtual || "")) T.semana = V.chaveProxima;
return { ok: true, msg: "Adiada p/ o lookahead (" + T.semana + ")." };
case "impedida":
T.restricoes = Array.isArray(T.restricoes) ? T.restricoes : [];
T.restricoes.push({ id: "r" + (V.agora || 0), tipo: "Outros", descricao: String(V.motivo || "A classificar (movida no quadro)"), prazo: "", removida: false });
if (T.status === d.FEITO || T.status === d.NAOFEITO) { T.status = d.AFAZER; T.causa = ""; Y(); }
return { ok: true, msg: "Restrição registrada — detalhe no cartão." };
default:
return { ok: false, msg: "Coluna desconhecida." };
}
}
function R(T, U) {
if (!T || T.status === "feito") return false;
T.status = "feito";
T.causa = "";
T.concluidaVia = "rdo";
T.concluidaEm = String(U || "").slice(0, 10);
return true;
}
var S = {
CAUSAS: b, RESTRICOES: c, STATUS: d,
segundaDe: g, chaveSemana: h, semanas: k,
tarefasDe: m, daSemana: p,
restricoesAbertas: n, podeComprometer: o,
ppcSemana: q, historicoPPC: r, ppcMedio: s,
causasAgregadas: t, restricoesPendentes: u,
resumo: v,
QUADRO_COLUNAS: O, classificarQuadro: P, moverQuadro: Q,
sugerirDoCronograma: x, concluirPorRdo: R,
nosDoCronograma: B, sugerirDoCronogramaNos: C,
puxarDoCronograma: D, textoPuxar: E,
NAO_CONTA: F, CONTA: G, medidoBoletins: H, prevRealObra: I, kpiPrevReal: K,
rotulosPrevReal: M, legendaPrevReal: N,
novo: function (T) { return { obraId: T || "", tarefas: [] }; }
};
a.LastPlanner = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : this);
