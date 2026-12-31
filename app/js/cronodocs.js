/*RA:3254d69ff70933777ac6695254c9049e:b06cf4baac6db9c9999efe3b6bd0caa0*/
(function (a) {
"use strict";
function b(G, H) {
var I = a[G];
if (!I && typeof require !== "undefined") { try { I = require(H); } catch (J) { I = null; } }
return I || null;
}
function c(G) { return Array.isArray(G) ? G : (G == null || G === "" ? [] : [G]); }
function d(G, H) { return !!G && typeof G === "object" && Object.prototype.hasOwnProperty.call(G, H); }
function e(G) {
var H = b("Util", "./util.js");
if (H && typeof H.num === "function") return H.num(G);
return (typeof G === "number" && isFinite(G)) ? G : 0;
}
function f(G) { return typeof G === "number" && isFinite(G); }
function g(G, H) {
if (!f(G)) return "—";
var I = (H === 0 || H > 0) ? H : 2;
return G.toFixed(I).replace(".", ",");
}
function h(G) {
var H = b("Util", "./util.js");
if (H && typeof H.fmtMoeda === "function") { try { return H.fmtMoeda(G); } catch (I) { } }
return "R$ " + g(G, 2);
}
function i(G) { return Math.round(e(G) * 100) / 100; }
function j(G) { return Math.round(e(G) * 10) / 10; }
function k(G) { return G == null ? "" : String(G); }
var l = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function m(G) {
if (G && typeof G.getTime === "function" && !isNaN(G.getTime())) {
return G.getFullYear() + "-" + ("0" + (G.getMonth() + 1)).slice(-2) + "-" + ("0" + G.getDate()).slice(-2);
}
var H = k(G).slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(H) ? H : "";
}
function n(G) {
if (G && typeof G.getTime === "function" && !isNaN(G.getTime())) return G.getFullYear() + "-" + ("0" + (G.getMonth() + 1)).slice(-2);
var H = k(G).slice(0, 7);
return /^\d{4}-\d{2}$/.test(H) ? H : "";
}
function o(G) {
if (!/^\d{4}-\d{2}$/.test(k(G))) return "";
var H = parseInt(G.slice(5, 7), 10);
if (!(H >= 1 && H <= 12)) return "";
return l[H - 1] + "/" + G.slice(2, 4);
}
function p(G) {
var H = parseInt(G.slice(0, 4), 10), I = parseInt(G.slice(5, 7), 10);
var J = new Date(H, I, 0);
return m(J);
}
function q(G) {
var H = parseInt(G.slice(0, 4), 10), I = parseInt(G.slice(5, 7), 10);
return new Date(H, I, 0).getDate();
}
function r(G) {
var H = m(G);
if (!H) return null;
var I = new Date(+H.slice(0, 4), (+H.slice(5, 7)) - 1, +H.slice(8, 10));
return isNaN(I.getTime()) ? null : I;
}
var s = 14;
var t = ["interno", "canteiro", "fiscalizacao", "cliente"];
var u = {
interno: { custoDireto: true, margem: true, folga: true, caminhoCritico: true, restricoes: true, causasPPC: true, avisosInternos: true },
canteiro: { custoDireto: false, margem: false, folga: true, caminhoCritico: true, restricoes: true, causasPPC: true, avisosInternos: false },
fiscalizacao: { custoDireto: false, margem: false, folga: false, caminhoCritico: false, restricoes: false, causasPPC: false, avisosInternos: false },
cliente: { custoDireto: false, margem: false, folga: false, caminhoCritico: false, restricoes: false, causasPPC: false, avisosInternos: false }
};
var v = { cliente: "Contratante", construtora: "Construtora", terceiro: "Terceiro" };
var w = {
interno: "USO INTERNO",
canteiro: "QUADRO DO CANTEIRO",
fiscalizacao: "FISCALIZAÇÃO",
cliente: "CLIENTE / CONTRATANTE"
};
var x = {
informada: "data escolhida pelo responsável",
ultimoDiario: "último diário publicado",
hoje: "data de hoje"
};
function y(G) {
if (!G || !Array.isArray(G.nos)) return null;
var H = 0, I = {}, J = 0, K = {};
G.nos.forEach(function (R) {
if (!R || !R.avanco) return;
H++;
var S = k(R.avanco.origem) || "digitado";
I[S] = (I[S] || 0) + 1;
if (S !== "medicao") return;
var T = k(R.avanco.lastro);
if (!T) { J++; return; }
var U = k(R.avanco.rotulo).replace(/^medição\s+/, "") || T;
K[U] = (K[U] || 0) + 1;
});
if (!H) return null;
var L = m(G.dataCorte);
var M = L ? L.slice(8, 10) + "/" + L.slice(5, 7) : "";
var N = { digitado: "digitado no planejamento", diario: "puxado dos diários", medicao: "de medição aprovada" };
var O = [];
Object.keys(I).sort().forEach(function (R) {
O.push({ origem: R, rotulo: N[R] || R, nos: I[R] });
});
var P = [];
Object.keys(K).sort().forEach(function (R) { P.push({ numero: R, nos: K[R] }); });
var Q = "";
if (P.length) {
Q = " · dos pontos de medição aprovada: " + P.map(function (R) { return "medição " + R.numero + " (" + R.nos + ")"; }).join(", ");
}
if (J) Q += (Q ? " · " : " · ") + J + " sem o boletim de origem identificado";
return { corte: L || null, nos: H, origens: I, porOrigem: O,
porBoletim: P, semLastro: J,
texto: "VA pelo % lançado no planejamento" + (M ? " em " + M : "") + " (não pelos diários)" + Q,
fonte: "avanço lançado no planejamento da obra, mesclado por nó no previsto × realizado" };
}
var z = [
{ campo: "custoDireto", perm: "custoDireto", rotulo: "custo direto",
motivo: "custo direto não sai em documento fora da empresa — ao lado do preço de venda ele entrega a margem",
publico: "valor de custo não faz parte deste documento; a coluna de dinheiro é o preço de venda" },
{ campo: "custo", perm: "custoDireto", rotulo: "custo",
motivo: "custo direto não sai em documento fora da empresa — ao lado do preço de venda ele entrega a margem",
publico: "valor de custo não faz parte deste documento; a coluna de dinheiro é o preço de venda" },
{ campo: "margem", perm: "margem", rotulo: "margem",
motivo: "a margem do escritório não sai em documento fora da empresa",
publico: "informação comercial interna, fora do escopo deste documento" },
{ campo: "folga", perm: "folga", rotulo: "folga",
motivo: "folga não entra neste nível de documento (decisão da frente 11/09/2026)",
publico: "campo de planejamento interno, fora do escopo deste documento" },
{ campo: "folgaDias", perm: "folga", rotulo: "folga (dias)",
motivo: "folga não entra neste nível de documento (decisão da frente 11/09/2026)",
publico: "campo de planejamento interno, fora do escopo deste documento" },
{ campo: "folgaMinimaDias", perm: "folga", rotulo: "menor folga",
motivo: "folga não entra neste nível de documento (decisão da frente 11/09/2026)",
publico: "campo de planejamento interno, fora do escopo deste documento" },
{ campo: "critico", perm: "caminhoCritico", rotulo: "etapa crítica",
motivo: "caminho crítico não entra neste nível de documento (decisão da frente 11/09/2026)",
publico: "campo de planejamento interno, fora do escopo deste documento" },
{ campo: "caminhoCritico", perm: "caminhoCritico", rotulo: "caminho crítico",
motivo: "caminho crítico não entra neste nível de documento (decisão da frente 11/09/2026)",
publico: "campo de planejamento interno, fora do escopo deste documento" },
{ campo: "restricoes", perm: "restricoes", rotulo: "restrições",
motivo: "restrição aberta diz onde a NOSSA gestão falhou — no documento do contratante vira prova contra",
publico: "controle interno de execução, fora do escopo deste documento" },
{ campo: "restricoesPendentes", perm: "restricoes", rotulo: "restrições pendentes",
motivo: "restrição aberta diz onde a NOSSA gestão falhou — no documento do contratante vira prova contra",
publico: "controle interno de execução, fora do escopo deste documento" },
{ campo: "aLiberar", perm: "restricoes", rotulo: "restrições a liberar",
motivo: "restrição aberta diz onde a NOSSA gestão falhou — no documento do contratante vira prova contra",
publico: "controle interno de execução, fora do escopo deste documento" },
{ campo: "causa", perm: "causasPPC", rotulo: "causa de não cumprimento",
motivo: "causa de não cumprimento é melhoria contínua interna, não peça de documento externo",
publico: "controle interno de execução, fora do escopo deste documento" },
{ campo: "causas", perm: "causasPPC", rotulo: "causas de não cumprimento",
motivo: "causa de não cumprimento é melhoria contínua interna, não peça de documento externo",
publico: "controle interno de execução, fora do escopo deste documento" },
{ campo: "avisosInternos", perm: "avisosInternos", rotulo: "avisos internos",
motivo: "recado interno do motor não vai ao papel de fora (mesma regra de CronoPDF._avisosPapel)",
publico: "recado de operação do sistema, fora do escopo deste documento" }
];
var A = { avisos: 1, foraDaConta: 1, publico: 1 };
function B(G, H, I) {
var J = {}, K = false;
function L(M, N) {
if (!M || typeof M !== "object" || N > 14) return;
if (Array.isArray(M)) {
for (var O = 0; O < M.length; O++) L(M[O], N + 1);
return;
}
var P;
for (P = 0; P < z.length; P++) {
var Q = z[P];
if (d(M, Q.campo) && H[Q.perm] !== true) { delete M[Q.campo]; J[Q.campo] = Q; K = true; }
}
var R = Object.keys(M);
for (P = 0; P < R.length; P++) { if (!A[R[P]]) L(M[R[P]], N + 1); }
}
L(G, 0);
if (K) {
Object.keys(J).forEach(function (M) {
var N = J[M];
I.push({ tipo: "publico", campo: M, perm: N.perm, rotulo: N.rotulo,
msg: "“" + N.rotulo + "” ficou fora do documento de nível " + H.rotulo + ": " + N.publico + ".",
motivoTecnico: N.motivo });
});
}
return G;
}
function C(G, H, I, J, K, L) {
var M = { id: G, rotulo: H, valor: (I == null ? null : I), unidade: J || "", fonte: K || "" };
if (L) { Object.keys(L).forEach(function (N) { M[N] = L[N]; }); }
return M;
}
function D(G, H) {
if (!G) return null;
var I = null;
if (H && typeof H.totaisEfetivo === "function") {
try { I = H.totaisEfetivo(G.efetivo); } catch (K) { I = null; }
}
var J = G.clima || null;
return {
id: k(G.id), numero: k(G.numero), data: m(G.data),
condicao: k(G.condicao),
ocorrencias: k(G.ocorrencias),
ocorrenciasItens: c(G.ocorrenciasItens).map(function (K) {
return { tipo: k(K && K.tipo), descricao: k(K && K.descricao), horasParadas: e(K && K.horasParadas) };
}),
paralisacao: (G.paralisacao && G.paralisacao.houve)
? { inicio: m(G.paralisacao.inicio), fim: m(G.paralisacao.fim), motivo: k(G.paralisacao.motivo) } : null,
clima: J ? { descricao: k(J.descricao), chuvaMm: e(J.chuvaMm), chuvaHoras: e(J.chuvaHoras),
fonte: k(J.fonte), verificavel: !!k(J.fonte) } : null,
efetivo: I ? { pessoas: e(I.pessoas), horas: e(I.horas), porFuncao: I.porFuncao || {},
fonte: "contagem por função do diário — sem nome de pessoa" } : null
};
}
function E(G) {
var H = 0, I = 0, J = 0, K = 0, L = [];
G.forEach(function (M) {
if (!M) return;
var N = !!(M.clima && M.clima.chuvaMm > 0);
var O = M.condicao === "impraticavel";
if (O) K++;
if (!N && !O) return;
if (M.clima && M.clima.verificavel) { H++; J += M.clima.chuvaMm; }
else I++;
L.push({ data: M.data, condicao: M.condicao, chuvaMm: M.clima ? M.clima.chuvaMm : 0,
fonte: M.clima ? M.clima.fonte : "", verificavel: !!(M.clima && M.clima.verificavel) });
});
return { diasComChuvaOuParada: L.length, comFonteExterna: H, semFonteExterna: I,
impraticaveis: K, chuvaMmComFonte: j(J), dias: L,
fonte: "diários do mês (clima do RDO; campo “fonte” preenchido = medição externa verificável)" };
}
var F = {
NIVEIS: t,
publico: function (G) {
var H = k(G).toLowerCase();
if (!u[H]) H = "cliente";
var I = u[H], J = { nivel: H, rotulo: w[H], nomeTrabalhador: false };
Object.keys(I).forEach(function (K) { J[K] = I[K]; });
return J;
},
fisicoFinanceiro: function (G, H, I) {
I = I || {};
var J = this.publico(I.publico);
var K = { ok: false, publico: J, base: null, fonte: "", fonteValor: null,
meses: 0, rotulos: [], linhas: [], totaisMes: [], pctMes: [], acumValor: [], acumPct: [],
total: 0, estouro: 0, conferencia: null, avisos: [], foraDaConta: [] };
function L(na, oa, pa) { K.avisos.push({ tipo: na, msg: oa, interno: !!pa }); }
function M(na, oa, pa) {
var qa = { tipo: na, msg: oa };
if (pa) Object.keys(pa).forEach(function (ra) { qa[ra] = pa[ra]; });
K.foraDaConta.push(qa);
}
function N(na) { K.erro = na; return K; }
var O = I.Cronograma || b("Cronograma", "./cronograma.js");
if (!O || typeof O.periodos !== "function") return N("motor do cronograma não carregado (js/cronograma.js) — sem ele não há distribuição por mês.");
if (!G || typeof G !== "object") return N("sem orçamento — a matriz físico-financeira é de um orçamento.");
if (!H && typeof O.estimar === "function") { try { H = O.estimar(G); } catch (na) { H = null; } }
if (!H || !c(H.etapas).length) return N("o orçamento não tem etapas datadas — lance as etapas e as durações antes de emitir a matriz físico-financeira.");
if (!H.dataInicio || typeof H.dataInicio.getTime !== "function" || isNaN(H.dataInicio.getTime())) return N("o cronograma não tem data de início calculada.");
if (c(G.etapas).length !== H.etapas.length) {
return N("o cronograma calculado tem " + H.etapas.length + " etapa(s) e o orçamento tem " + c(G.etapas).length +
" — ele não é deste orçamento. Recalcule Cronograma.estimar(orc) antes de emitir a matriz.");
}
var P = {}, Q;
if (I.valores && typeof I.valores === "object") {
if (I.valores.ok === false) return N(k(I.valores.motivo) || "valores de venda indisponíveis para este orçamento — a matriz físico-financeira não sai pelo custo direto.");
var R = I.valores.porId || I.valores, S = [];
H.etapas.forEach(function (na) { if (!d(R, na.id) || !f(R[na.id])) S.push(k(na.nome) || k(na.id)); });
if (S.length) return N("os valores de venda recebidos não cobrem " + S.length + " etapa(s) deste orçamento (" + S.slice(0, 3).join(", ") + ") — a matriz não sai pelo custo direto.");
H.etapas.forEach(function (na) { P[na.id] = R[na.id]; });
K.fonteValor = "preço de venda por etapa do orçamento";
K.fonteValorTecnica = "valores recebidos do chamador (Orcamento.valoresEAP)";
} else {
var T = I.Orcamento || b("Orcamento", "./orcamento.js");
if (!T || typeof T.sintetico !== "function") return N("módulo do orçamento não carregado (js/orcamento.js) — sem ele não há preço de venda por etapa, e a matriz nunca sai pelo custo direto.");
var U = null;
try { U = T.sintetico(G); } catch (na) { U = null; }
if (!U || U.length !== H.etapas.length) {
return N("o resumo por etapa do orçamento não casa com o cronograma (" + ((U && U.length) || 0) + " × " + H.etapas.length + " etapas) — a matriz não sai pelo custo direto.");
}
H.etapas.forEach(function (na, oa) { P[na.id] = e(U[oa].precoVenda); });
K.fonteValor = "preço de venda por etapa do orçamento, com BDI";
K.fonteValorTecnica = "Orcamento.sintetico";
}
var V = null;
try { V = O.periodos(H, { valores: P }); } catch (na) { V = null; }
if (!V || !c(V.lista).length) return N("não consegui distribuir o valor das etapas nos meses do cronograma.");
K.base = "gantt";
K.fonte = "distribuição pelo cronograma da obra — cada etapa repartida pela DURAÇÃO real dela, com feriados descontados";
K.fonteTecnica = "Cronograma.periodos(r, {valores})";
if (H.temCiclo) {
L("ciclo", "há dependência circular entre etapas: o elo que fecha o laço foi ignorado no cálculo das datas, e a distribuição por mês herda isso. Revise as precedências antes de usar esta matriz para medição.");
}
var W = null;
if (I.opcionaisIncluidos != null) { W = {}; c(I.opcionaisIncluidos).forEach(function (na) { W[k(na)] = 1; }); }
var X = c(G.etapas);
var Y = V.lista.length;
var Z = (I.meses != null && I.meses !== "") ? Math.max(1, Math.floor(e(I.meses))) : Y;
var _ = Z;
K.estouro = Math.max(0, Y - _);
K.meses = _;
var $ = V.lista[0];
for (Q = 0; Q < _; Q++) {
var aa = V.lista[Q], ba;
if (aa) ba = aa.rotulo;
else { var ca = new Date($.ano, $.mes + Q, 1); ba = l[ca.getMonth()] + "/" + String(ca.getFullYear()).slice(2); }
K.rotulos.push((Q === _ - 1 && K.estouro) ? ba + "+" : ba);
}
if (K.estouro) {
L("estouro-prazo", "o prazo pedido é de " + _ + " mês(es) e o cronograma ocupa " + Y + ": os últimos " + K.estouro +
" mês(es) foram somados na coluna " + K.rotulos[_ - 1] + ". A matriz mostra o desembolso inteiro, mas não na data real dele.");
}
var da = [];
for (Q = 0; Q < _; Q++) da.push(0);
var ea = 0, fa = [];
H.etapas.forEach(function (na, oa) {
var pa = X[oa] || {};
var qa = !!pa.opcional;
var ra = !qa || !!(W && W[k(na.id)] === 1);
var sa = c(V.porEtapa && V.porEtapa[na.id]).slice();
while (sa.length < _) sa.push(0);
if (sa.length > _) {
var ta = 0;
for (var ua = _; ua < sa.length; ua++) ta += sa[ua];
sa = sa.slice(0, _);
sa[_ - 1] += ta;
}
var va = i(P[na.id]);
var wa = { numero: oa + 1, id: na.id, codigo: k(pa.codigo || na.codigo), nome: k(na.nome),
opcional: qa, foraDoTotal: !ra, total: va, pctObra: null,
meses: [], somaPctEtapa: null, fecha: null,
categoria: k(na.categoria), categoriaNome: k(na.categoriaNome),
inicio: m(na.dataInicio), fim: m(na.dataFim),
marco: !!na.marco, folgaDias: e(na.folga), critico: !!na.critico };
var xa = 0, ya = va > 0;
for (Q = 0; Q < _; Q++) {
var za = i(sa[Q]);
var Aa = ya ? i((sa[Q] / va) * 100) : null;
if (ya) xa += Aa;
wa.meses.push({ i: Q, rotulo: K.rotulos[Q], valor: za, pctEtapa: Aa, pctObra: null });
if (ra) da[Q] += sa[Q];
}
if (ya) {
wa.somaPctEtapa = i(xa);
wa.fecha = Math.abs(xa - 100) <= 0.1;
if (!wa.fecha) fa.push(wa.numero + " " + wa.nome + " (" + j(xa) + "%)");
} else {
M("etapa-sem-valor", "a etapa " + (oa + 1) + " “" + k(na.nome) + "” está com preço de venda zero — a linha sai sem percentual (0 ÷ 0 não é 0%).", { id: na.id, numero: oa + 1 });
}
if (ra) ea += va; else M("etapa-opcional", "a etapa " + (oa + 1) + " “" + k(na.nome) + "” é OPCIONAL e ficou fora do total e do acumulado — é o que a proposta imprime. Para incluí-la, marque-a como inclusa ao emitir o documento.", { id: na.id, numero: oa + 1, valor: va });
K.linhas.push(wa);
});
if (!(ea > 0)) return N("a soma do preço de venda das etapas incluídas é zero — não há matriz físico-financeira para emitir.");
var ga = 0;
for (Q = 0; Q < _; Q++) {
var ha = i(da[Q]);
ga += da[Q];
K.totaisMes.push(ha);
K.pctMes.push(i((da[Q] / ea) * 100));
K.acumValor.push(i(ga));
K.acumPct.push(i((ga / ea) * 100));
}
K.total = i(ea);
K.linhas.forEach(function (na) {
if (na.foraDoTotal) return;
na.pctObra = i((na.total / ea) * 100);
na.meses.forEach(function (oa) { oa.pctObra = i((oa.valor / ea) * 100); });
});
if (fa.length) {
L("linha-nao-fecha", fa.length + " linha(s) não somam 100% da própria etapa: " + fa.slice(0, 3).join(" · ") +
(fa.length > 3 ? " e mais " + (fa.length - 3) : "") + ". Confira antes de vincular medição a esta matriz.");
}
var ia = 0;
K.linhas.forEach(function (na) { if (na.foraDoTotal) ia += na.total; });
var ja = i(i(V.total) - ia);
var ka = i(K.total - ja);
K.conferencia = { totalMatriz: K.total, totalPeriodos: i(V.total), valorForaDoTotal: i(ia),
esperado: ja, diferenca: ka, confere: Math.abs(ka) <= 0.01,
fonte: "soma das linhas incluídas × (total distribuído pelo cronograma − etapas opcionais fora do total)" };
if (!K.conferencia.confere) {
L("conferencia", "a soma da matriz (" + h(K.total) + ") não bate com o que o cronograma distribuiu (" + h(ja) +
", já descontadas as opcionais fora do total) — diferença de " + h(ka) + ". Não use esta matriz para medição antes de achar a diferença.");
}
var la = (V.mesPico && c(V.mesPico.etapas).length) || 0;
var ma = 0;
V.lista.forEach(function (na) { var oa = c(na.etapas).length; if (oa > ma) ma = oa; });
K.picoFrentes = { valor: e(V.picoFrentes), unidade: "equipes/dia (média do mês)",
mes: V.mesPico ? V.mesPico.rotulo : null,
etapasNoMes: la, maxEtapasAbertasNoMes: ma,
conta: "dias-equipe do mês ÷ dias de trabalho do mês",
fonte: "exigência MÉDIA de equipes por dia de trabalho no mês de maior carga. ⚠ não é contagem de frentes abertas, e não é pessoa: o motor sabe quantos dias-equipe a etapa consome, não de quantas pessoas a equipe é feita" };
K.ok = true;
return B(K, J, K.foraDaConta);
},
relatorioMensal: function (G) {
G = G || {};
var H = this;
var I = this.publico(G.publico || "fiscalizacao");
var J = { ok: false, publico: I, mes: "", rotuloMes: "", periodo: null, numero: null,
secoes: [], verificacao: [], avisos: [], foraDaConta: [] };
function K(Da, Ea, Fa) { J.avisos.push({ tipo: Da, msg: Ea, interno: !!Fa }); }
function L(Da, Ea, Fa) {
var Ga = { tipo: Da, msg: Ea };
if (Fa) Object.keys(Fa).forEach(function (Ha) { Ga[Ha] = Fa[Ha]; });
J.foraDaConta.push(Ga);
}
function M(Da) { J.erro = Da; return J; }
function N(Da, Ea, Fa, Ga) { J.verificacao.push({ item: Da, ok: !!Ea, apurado: Fa == null ? "" : String(Fa), motivo: Ga || "" }); }
var O = n(G.mes);
if (!O) return M("informe a competência do relatório no formato AAAA-MM — o relatório mensal é de um mês, e os dados dele têm de ser os da medição do mesmo mês.");
var P = G.obra;
if (!P || typeof P !== "object" || P.id == null || P.id === "") return M("sem obra — o relatório mensal de acompanhamento é de uma obra.");
J.mes = O;
J.rotuloMes = o(O);
J.periodo = { de: O + "-01", ate: p(O), dias: q(O) };
J.numero = G.numero == null || G.numero === "" ? null : k(G.numero);
if (J.numero == null) L("numero-relatorio", "o relatório saiu SEM número de ordem — o modelo oficial numera os relatórios desde o início da obra; informe “numero” para o histórico fechar.");
var Q = G.painel || null;
if (Q && Q.estado && Q.estado !== "ok") {
K("painel", "o painel da obra não fechou (" + k(Q.estado) + "): " + (k(Q.erro) || "sem motivo informado") + " — os capítulos de avanço saem sem número, não com zero.", true);
Q = null;
}
if (Q && Q.obra && k(Q.obra.id) !== k(P.id)) {
return M("o painel recebido é da obra " + k(Q.obra.id) + " e este relatório é da obra " + k(P.id) + " — nada foi montado.");
}
var R = G.RDO || b("RDO", "./rdo.js");
var S = G.empresa || {};
var T = G.contrato || null;
J.secoes.push({ id: "capa", titulo: "Capa", tipo: "capa",
obra: { id: P.id, nome: k(P.nome), endereco: k(P.endereco), cidade: k(P.cidade) },
competencia: O, rotuloCompetencia: J.rotuloMes, periodo: J.periodo,
numeroRelatorio: J.numero,
contrato: T ? { numero: k(T.numero), objeto: k(T.objeto) } : null,
empresa: { nome: k(S.nome), responsavel: k(S.responsavel), crea: k(S.crea) },
emitidoEm: m(G.hoje) || null,
marcaNivel: I.rotulo });
if (!T) L("contrato", "não veio o contrato da obra — a capa e o capítulo de informações contratuais saem sem número de contrato e sem valor contratado.");
var U = G.equipe || {};
var V = { id: "contratuais", titulo: "Informações contratuais e equipe técnica", tipo: "ficha",
obra: { nome: k(P.nome), inicio: m(P.inicio), termino: m(P.termino) },
orcamento: Q && Q.orcamento ? { numero: k(Q.orcamento.numero), revisao: Q.orcamento.revisao } : null,
contrato: null, aditivos: [], equipe: {
construtora: k(U.construtora) || k(S.nome),
supervisora: k(U.supervisora), fiscalizacao: k(U.fiscalizacao),
responsavelTecnico: k(U.responsavelTecnico) || k(S.responsavel), crea: k(U.crea) || k(S.crea)
},
linhaDeBase: Q && Q.base ? { versao: Q.base.versao, criadaEm: m(Q.base.criadaEm),
motivo: k(Q.base.motivo), dataInicio: m(Q.base.dataInicio), dataFim: m(Q.base.dataFim),
fonte: "linha de base congelada da obra" } : null,
fonte: "cadastro da obra e dados informados pelo chamador" };
if (T) {
var W = 0;
V.aditivos = c(T.aditivos).map(function (Da) {
W += e(Da && Da.valor);
return { numero: k(Da && Da.numero), data: m(Da && Da.data), valor: i(Da && Da.valor), prazoDias: e(Da && Da.prazoDias), objeto: k(Da && Da.objeto) };
});
V.contrato = { numero: k(T.numero), objeto: k(T.objeto),
valor: f(T.valor) ? i(T.valor) : null,
valorComAditivos: f(T.valor) ? i(e(T.valor) + W) : null,
assinatura: m(T.assinatura), prazoDias: e(T.prazoDias),
fonte: "contrato informado pelo chamador" };
if (!f(T.valor)) L("contrato-valor", "o contrato veio sem valor — o cronograma financeiro global sai sem a linha do contrato (preta), que é a referência do modelo oficial.");
}
if (!V.linhaDeBase) L("linha-de-base", "a obra não tem linha de base congelada — sem ela não há “previsto” contra o qual comparar, e o relatório não pode afirmar atraso nem adiantamento.");
J.secoes.push(V);
N("Informações contratuais preenchidas", !!(V.contrato && V.contrato.numero), V.contrato ? k(V.contrato.numero) : "sem contrato", V.contrato ? "" : "contrato não informado");
var X = G.consideracoes || {};
var Y = k(X.resumoExecutivo).replace(/^\s+|\s+$/g, "");
J.secoes.push({ id: "resumoExecutivo", titulo: "Resumo executivo e considerações do responsável", tipo: "texto",
texto: Y, preenchido: !!Y,
exigido: true,
fonte: "campo de texto do responsável técnico (o modelo oficial exige considerações em todo capítulo com dado físico ou financeiro)" });
N("Considerações do responsável preenchidas", !!Y, Y ? Y.length + " caracteres" : "0 caractere", Y ? "" : "campo vazio — o modelo oficial exige comentário do responsável");
var Z = { id: "avancoFisico", titulo: "Avanço físico — previsto × realizado", tipo: "kpis",
dataCorte: null, fonteCorte: null, reguas: [], previstoNaData: null, situacao: null, idp: null,
texto: k(X.avancoFisico), fonte: null };
if (!Q) {
L("avanco", "o painel da obra não veio (ou não fechou) — o capítulo de avanço físico sai SEM número. Nenhum percentual é estimado aqui.");
} else {
var _ = Q.kpis || {};
Z.dataCorte = m(Q.dataCorte);
Z.fonteCorte = k(Q.fonteCorte);
Z.fonteCorteRotulo = x[Z.fonteCorte] || null;
Z.fonte = "painel de acompanhamento da obra (diários publicáveis, boletins aprovados e a linha de base)";
Z.fonteTecnica = "CronoPlan.montarPainel";
Z.reguas = [
C("executadoOrcamento", k(_.executadoOrcamento && _.executadoOrcamento.rotulo) || "Executado sobre o orçamento",
_.executadoOrcamento ? _.executadoOrcamento.pct : null, "%",
"cada serviço pelo valor de venda de hoje, sobre o orçamento INTEIRO",
{ regua: "executado sobre o orçamento", baseDoCalculo: _.executadoOrcamento ? k(_.executadoOrcamento.base) : null }),
C("portal", k(_.portal && _.portal.rotulo) || "No Portal do cliente",
_.portal ? _.portal.pct : null, "%",
"o MESMO número que o Portal do cliente mostra",
{ regua: "Portal do cliente", origem: _.portal ? k(_.portal.fonte) : null }),
C("medido", k(_.medido && _.medido.rotulo) || "Medido em boletins aprovados",
_.medido ? _.medido.pct : null, "%",
"acumulado dos boletins de medição aprovados da obra",
{ regua: "medido por boletins", boletins: _.medido ? _.medido.boletins : null })
];
Z.reguas.forEach(function (Da) {
if (Da.valor == null) L("regua-sem-numero", "“" + Da.rotulo + "” ficou sem número neste corte — sai em branco, nunca como 0%.", { id: Da.id });
});
if (_.previstoNaData) {
Z.previstoNaData = C("previstoNaData", k(_.previstoNaData.rotulo), _.previstoNaData.pct, "%",
"previsto na data de corte, pela " + (k(_.previstoNaData.fonte) === "base" ? "linha de base" : "régua do plano atual"),
{ realNaMesmaRegua: _.previstoNaData.realPct,
desvioPP: (f(_.previstoNaData.pct) && f(_.previstoNaData.realPct)) ? j(_.previstoNaData.realPct - _.previstoNaData.pct) : null });
} else L("previsto", "não há previsto na data (a obra não tem linha de base válida, ou o confronto não fechou) — o relatório não afirma atraso nem adiantamento.");
if (_.situacao) Z.situacao = { texto: k(_.situacao), contra: k(_.situacaoContra), fonte: "executado × previsto, os dois pesados pelo valor de cada subetapa na mesma régua" };
Z.vaLancado = y(Q);
if (_.idp) Z.idp = C("idp", k(_.idp.rotulo) || "IDP (índice de desempenho de prazo)", i(_.idp.valor), "",
"EVM: VA ÷ VP, os dois da linha de base",
{ vp: i(_.idp.vp), va: i(_.idp.va), casas: 2,
legendaVA: Z.vaLancado ? Z.vaLancado.texto : null,
leitura: _.idp.valor >= 1 ? "no ritmo ou à frente do previsto" : "abaixo do ritmo previsto" });
if (Z.vaLancado) {
Z.reguas.forEach(function (Da) { if (Da.id === "executadoOrcamento") Da.nota = "este número continua saindo dos diários — o lançado entra no VA e no IDP."; });
N("Origem do valor agregado declarada na folha", true, Z.vaLancado.nos + " tarefa(s) com lançamento até " + (Z.vaLancado.corte || "—"), "");
}
else L("idp", "sem IDP: ele só existe com linha de base congelada (sem base, o índice compara o plano com ele mesmo e fica perto de 1 sozinho).");
if (f(_.desvioTerminoDias)) Z.desvioTerminoDias = C("desvioTerminoDias", "Desvio de término", _.desvioTerminoDias, "dias úteis", "fim do plano atual × fim da linha de base, no calendário da base");
if (_.previsaoTermino) {
var $ = _.previsaoTermino;
Z.terminoPrevisto = { data: m($.data), diasUteis: $.diasUteis,
comAvanco: !!$.comAvanco, corte: m($.corte) || null,
base: $.base ? { data: m($.base.data), versao: $.base.versao, diasUteis: $.base.diasUteis } : null,
desvioDU: f($.desvioDU) ? $.desvioDU : null,
fonte: $.comAvanco
? "a rede do plano, com o avanço lançado até " + (m($.corte) || "a data de corte") + " dentro"
: "a rede do plano atual (nenhum avanço lançado entrou nesta conta)",
regua: "é a data que as dependências do plano dão — não a projeção do ritmo medido nos diários, que fica na curva S, rotulada." };
N("Término previsto apurado pela rede do plano", !!Z.terminoPrevisto.data,
Z.terminoPrevisto.data || "—", Z.terminoPrevisto.data ? "" : "o plano não fechou uma data de fim");
} else L("termino-previsto", "o painel não trouxe o término previsto pela rede — o capítulo de avanço sai sem a data de entrega, e nenhuma é estimada aqui.");
}
N("Avanço físico apurado com a régua declarada", !!(Q && Z.reguas.length), Q ? Z.reguas.length + " régua(s)" : "0", Q ? "" : "painel da obra indisponível");
J.secoes.push(Z);
var aa = { id: "curvaS", titulo: "Curva S — linha de base, plano atual e executado", tipo: "grafico",
rotulos: [], base: [], atual: [], executado: [], mesesMedidos: 0, mesDeCorte: null,
fonteBase: null, fonteAtual: null, cores: { previsto: "azul", executado: "vermelho", contrato: "preto" },
regraDoNulo: "mês sem medição é ausência de medição, nunca zero: a série do executado termina no último mês medido.",
fonte: null };
if (Q && Q.curva && c(Q.curva.rotulos).length) {
aa.rotulos = c(Q.curva.rotulos).slice();
aa.base = c(Q.curva.base).slice();
aa.atual = c(Q.curva.atual).slice();
aa.executado = c(Q.curva.executado).slice();
aa.mesesMedidos = aa.executado.length;
aa.fonteBase = k(Q.curva.fonteBase) || null;
aa.fonteAtual = k(Q.curva.fonteAtual) || null;
aa.fonte = "curva da obra no eixo do mês-calendário (painel de acompanhamento)";
var ba = -1;
for (var ca = 0; ca < c(Q.curva.eixo).length; ca++) { if (Q.curva.eixo[ca] === O) { ba = ca; break; } }
aa.mesDeCorte = ba >= 0 ? { i: ba, rotulo: aa.rotulos[ba] } : null;
if (ba < 0) L("curva-mes", "a competência " + J.rotuloMes + " não está no eixo da curva da obra — a coluna do mês não pode ser destacada.");
if (!aa.base.length) L("curva-base", "a curva não tem linha de base (a obra não congelou nenhuma) — o gráfico sai com o plano atual e o executado, e o papel diz isso.");
if (aa.executado.length < aa.rotulos.length) {
K("curva-executado", "o executado vai até " + (aa.executado.length ? aa.rotulos[aa.executado.length - 1] : "nenhum mês") + " (" + aa.executado.length + " de " + aa.rotulos.length +
" meses do eixo): depois disso não houve medição, e a linha PARA ali — não cai a zero.");
}
} else L("curva", "não há curva da obra para desenhar (o painel não veio ou não tem eixo de meses).");
J.secoes.push(aa);
N("Curva S com linha de base", !!(aa.base && aa.base.length), (aa.base && aa.base.length ? aa.base.length + " pontos" : "sem base"), (aa.base && aa.base.length) ? "" : "obra sem linha de base congelada");
var da = G.fisicoFinanceiro || null;
if (!da && G.orc) {
da = H.fisicoFinanceiro(G.orc, G.r, { publico: I.nivel, valores: G.valores,
meses: G.mesesCronograma, opcionaisIncluidos: G.opcionaisIncluidos,
Cronograma: G.Cronograma, Orcamento: G.Orcamento });
}
var ea = { id: "fisicoFinanceiro", titulo: "Cronograma físico-financeiro", tipo: "matriz",
matriz: null, colunaDoMes: null, fonte: null };
if (da && da.ok) {
ea.matriz = da;
ea.fonte = da.fonte;
var fa = -1;
for (var ga = 0; ga < da.rotulos.length; ga++) { if (da.rotulos[ga] === J.rotuloMes || da.rotulos[ga] === J.rotuloMes + "+") { fa = ga; break; } }
ea.colunaDoMes = fa >= 0 ? fa : null;
if (fa < 0) L("matriz-mes", "a competência " + J.rotuloMes + " não é uma das colunas da matriz físico-financeira — a coluna do mês não pode ser destacada.");
da.avisos.forEach(function (Da) { J.avisos.push({ tipo: "matriz:" + Da.tipo, msg: Da.msg, interno: !!Da.interno }); });
da.foraDaConta.forEach(function (Da) {
var Ea = { origem: "matriz" };
Object.keys(Da).forEach(function (Fa) { Ea[Fa] = Da[Fa]; });
J.foraDaConta.push(Ea);
});
} else {
L("matriz", "a matriz físico-financeira não pôde ser montada" + (da && da.erro ? ": " + da.erro : " (orçamento não informado)") + ".");
}
J.secoes.push(ea);
N("Cronograma físico-financeiro no relatório", !!ea.matriz, ea.matriz ? ea.matriz.meses + " mês(es) × " + ea.matriz.linhas.length + " etapa(s)" : "não montado", ea.matriz ? "" : (da && da.erro ? da.erro : "orçamento não informado"));
var ha = { id: "marcos", titulo: "Marcos contratuais", tipo: "tabela", linhas: [], fonte: null };
if (G.r && c(G.r.etapas).length) {
var ia = {};
if (Q) c(Q.nos).forEach(function (Da) { if (Da && Da.id != null) ia[k(Da.id)] = Da; });
ha.fonte = "etapas marcadas como marco no cronograma (◆), com o realizado do painel da obra quando existe";
c(G.r.etapas).forEach(function (Da, Ea) {
if (!Da || !Da.marco) return;
var Fa = ia[k(Da.id)] || null;
ha.linhas.push({ numero: Ea + 1, id: Da.id, nome: k(Da.nome), previsto: m(Da.dataFim),
realizado: Fa && Fa.real ? m(Fa.real.fim) : null,
situacao: Fa ? (k(Fa.situacao) || null) : null,
fonte: Fa ? "painel da obra" : "cronograma (sem apropriação no painel)" });
if (!Fa) L("marco-sem-real", "o marco “" + k(Da.nome) + "” não tem realizado apurado — sai só com a data prevista.", { id: Da.id });
});
} else L("marcos", "o cronograma calculado (r) não veio — o capítulo de marcos sai vazio.");
J.secoes.push(ha);
var ja = c(G.rdos).filter(function (Da) { return Da && n(Da.data) === O; });
var ka = ja.filter(function (Da) { return Da.obraId == null || Da.obraId === ""; }).length;
if (ka) {
L("diario-sem-obra", ka + " diário(s) com data no mês estão SEM obra carimbada — ficaram fora do relatório (diário sem carimbo não se atribui a uma obra por semelhança).");
}
var la = ja.filter(function (Da) { return k(Da.obraId) === k(P.id); });
var ma = la;
if (R && typeof R.podeIrAoPortal === "function") {
ma = la.filter(function (Da) { try { return R.podeIrAoPortal(Da); } catch (Ea) { return false; } });
} else {
K("rdo-modulo", "o módulo do diário não está carregado: não dá para saber quais diários foram publicados, e o capítulo de ocorrências usou TODOS os diários do mês.", true);
}
var na = ma.map(function (Da) { return D(Da, R); });
var oa = E(na);
var pa = J.periodo.dias;
var qa = { id: "ocorrencias", titulo: "Ocorrências do diário e condições do tempo", tipo: "diario",
diasDoMes: pa, diasComDiario: na.length,
diarios: na,
clima: oa, texto: k(X.clima),
fonte: "diários publicáveis da obra no mês (allowlist de campos — nenhum nome de pessoa atravessa)" };
J.secoes.push(qa);
if (na.length < pa) {
L("diarios-faltando", (pa - na.length) + " dia(s) do mês sem diário publicável (" + na.length + " de " + pa + ") — o controle do tempo do mês está incompleto, e isso pesa numa solicitação de prorrogação.");
}
if (oa.semFonteExterna) {
K("clima-sem-fonte", oa.semFonteExterna + " dia(s) de chuva ou parada foram registrados SEM fonte externa verificável — eles contam separado dos " +
oa.comFonteExterna + " com medição de fonte externa. Se a fiscalização contestar, só o segundo grupo se sustenta.");
}
N("Diário de obra em todos os dias do mês (dias corridos)", na.length >= pa,
na.length + " de " + pa + " dias com diário publicável",
na.length >= pa ? "" : (pa - na.length) + " dia(s) sem diário publicável");
var ra = null;
if (G.fotoIds != null) { ra = {}; c(G.fotoIds).forEach(function (Da) { ra[k(Da)] = 1; }); }
var sa = [], ta = 0;
c(G.fotos).forEach(function (Da) {
if (!Da) return;
var Ea = k(Da.id);
var Fa = ra ? ra[Ea] === 1 : Da.autorizada === true;
if (!Fa) {
ta++;
L("foto-sem-autorizacao", "a foto " + (Ea || "(sem id)") + (Da.legenda ? " “" + k(Da.legenda) + "”" : "") + " não está autorizada a sair — ficou fora do relatório (referência sem autorização devolve 403 e o leitor veria um buraco calado).", { id: Ea });
return;
}
sa.push({ id: Ea, legenda: k(Da.legenda), data: m(Da.data), tenant: k(Da.tenant), remoto: k(Da.remoto) });
});
J.secoes.push({ id: "fotos", titulo: "Registro fotográfico", tipo: "fotos",
fotos: sa, foraPorAutorizacao: ta,
fonte: "fotos autorizadas dos diários do mês (só as que entram em “fotoIds”)" });
N("Fotos autorizadas no relatório", sa.length > 0, sa.length + " autorizada(s), " + ta + " fora", sa.length ? "" : "nenhuma foto autorizada para este relatório");
var ua = c(G.medicoes).filter(function (Da) { return Da && k(Da.obraId) === k(P.id) && n(Da.data) === O; });
var va = 0, wa = 0, xa = 0, ya = 0;
var za = ua.map(function (Da) {
var Ea = Da.status === "aprovada" || Da.status === "paga";
if (Ea) {
ya++;
if (Da.percentual != null && Da.percentual !== "") va += e(Da.percentual); else xa++;
wa += e(Da.valor);
}
return { id: k(Da.id), numero: k(Da.numero), data: m(Da.data), status: k(Da.status),
percentual: (Da.percentual == null || Da.percentual === "") ? null : i(Da.percentual),
valor: f(Da.valor) ? i(Da.valor) : e(Da.valor), contaNoMes: Ea };
});
J.secoes.push({ id: "medicao", titulo: "Medição do mês", tipo: "tabela",
linhas: za, aprovadasNoMes: ya,
percentualNoMes: xa === ya && ya > 0 ? null : i(va),
valorNoMes: i(wa), texto: k(X.medicao),
fonte: "boletins de medição da obra com data no mês (ligados por obraId + data, nunca por semelhança)" });
if (xa) L("medicao-sem-pct", xa + " boletim(ns) aprovado(s) do mês foi(ram) medido(s) só em R$, sem percentual — não dá para dizer quanto da obra isso é.");
N("Medição do mês emitida", ya > 0, ya + " boletim(ns) aprovado(s) em " + J.rotuloMes, ya ? "" : "nenhum boletim aprovado com data no mês — o modelo exige que o relatório corresponda à medição do mesmo mês");
var Aa = { id: "pendencias", titulo: "Pendências, entraves e providências", tipo: "listas",
atrasadas: [], restricoes: [], texto: k(X.pendencias), fonte: null };
if (Q) {
Aa.atrasadas = c(Q.atencao).map(function (Da) {
return { numero: k(Da.numero), nome: k(Da.nome), previstoPct: Da.previstoPct, realPct: Da.realPct,
desvioPP: Da.desvioPP, situacao: k(Da.situacao), valor: i(Da.valor) };
});
Aa.fonte = "frentes atrasadas do painel da obra, ordenadas por desvio";
c(Q.foraDaConta && Q.foraDaConta.opcionaisFora).forEach(function (Da) {
L("painel-opcional", k(Da.msg), { id: Da.id });
});
}
var Ba = G.LastPlanner || b("LastPlanner", "./lastplanner.js");
if (Ba && typeof Ba.restricoesPendentes === "function" && G.lastplanner) {
Aa.restricoes = Ba.restricoesPendentes(c(G.lastplanner.tarefas)).map(function (Da) {
return { tarefa: k(Da.tarefa), tipo: k(Da.tipo), descricao: k(Da.descricao),
responsavel: k(Da.responsavel), prazo: m(Da.prazo), semana: k(Da.semana) };
});
}
J.secoes.push(Aa);
var Ca = k(X.conclusao).replace(/^\s+|\s+$/g, "");
J.secoes.push({ id: "conclusao", titulo: "Conclusão e assinaturas", tipo: "texto",
texto: Ca, preenchido: !!Ca,
assinaturas: [
{ papel: "Responsável Técnico", nome: k(U.responsavelTecnico) || k(S.responsavel), registro: k(U.crea) || k(S.crea) },
{ papel: "Fiscalização", nome: k(U.fiscalizacao), registro: "" }
],
fonte: "campo de texto do responsável técnico" });
N("Conclusão preenchida", !!Ca, Ca ? Ca.length + " caracteres" : "0 caractere", Ca ? "" : "campo vazio");
J.ok = true;
return B(J, I, J.foraDaConta);
},
lookahead: function (G, H) {
G = G || {};
var I = this.publico(G.publico || "canteiro");
var J = { ok: false, publico: I, obra: null, hoje: null, semanas: [],
restricoesPendentes: [], aLiberar: [], ppc: null, causas: null, totais: null,
avisos: [], foraDaConta: [] };
function K(ia, ja, ka) { J.avisos.push({ tipo: ia, msg: ja, interno: !!ka }); }
function L(ia, ja, ka) {
var la = { tipo: ia, msg: ja };
if (ka) Object.keys(ka).forEach(function (ma) { la[ma] = ka[ma]; });
J.foraDaConta.push(la);
}
function M(ia) { J.erro = ia; return J; }
var N = G.LastPlanner || b("LastPlanner", "./lastplanner.js");
if (!N || typeof N.semanas !== "function" || typeof N.restricoesPendentes !== "function") {
return M("motor do Last Planner não carregado (js/lastplanner.js) — sem ele não há semanas nem restrições.");
}
var O = G.obra;
if (!O || typeof O !== "object" || O.id == null || O.id === "") return M("sem obra — o lookahead é o plano de médio prazo de uma obra.");
J.obra = { id: O.id, nome: k(O.nome) };
var P = G.plano || null;
if (P && P.obraId != null && P.obraId !== "" && k(P.obraId) !== k(O.id)) {
return M("o plano do Last Planner recebido é da obra " + k(P.obraId) + " e este lookahead é da obra " + k(O.id) + " — nada foi montado.");
}
var Q = (H == null || H === "") ? 3 : Math.floor(e(H));
if (!(Q >= 1)) Q = 3;
if (Q > 6) { K("horizonte", "o horizonte pedido (" + Q + " semanas) passa das 6 usuais do lookahead; foi limitado a 6."); Q = 6; }
var R = r(G.hoje) || (G.hoje && typeof G.hoje.getTime === "function" && !isNaN(G.hoje.getTime()) ? G.hoje : null);
if (!R) return M("informe a data de referência (“hoje”) — sem relógio o lookahead não sabe qual é “esta semana”.");
var S = m(R);
J.hoje = S;
var T = m(G.corte) || (G.painel ? m(G.painel.dataCorte) : "");
var U = R, V = S;
J.referencia = { data: S, fonte: "hoje", corte: T || null, motivo: "" };
if (T && T <= S) {
var W = r(T);
var X = W ? Math.round((R.getTime() - W.getTime()) / 86400000) : null;
J.referencia.diasDesdeOCorte = X;
if (X != null && X <= s) {
U = W; V = T;
J.referencia.data = T; J.referencia.fonte = "corte do avanço";
J.referencia.motivo = "a janela começa na data de corte do avanço lançado (" +
T.slice(8, 10) + "/" + T.slice(5, 7) + "), que é o dia descrito pelo plano — as datas reprogramadas saem dela.";
} else {
J.referencia.motivo = "o avanço lançado é de " + T.slice(8, 10) + "/" + T.slice(5, 7) +
" (" + X + " dias atrás): velho demais para reger a janela, que fica em hoje.";
K("corte-velho", J.referencia.motivo + " Atualize o avanço para o quadro voltar a sair pela data do plano.", true);
}
} else if (T) {
J.referencia.motivo = "a data de corte recebida (" + T + ") é posterior a hoje — a janela fica em hoje.";
K("corte-futuro", J.referencia.motivo, true);
}
var Y = c(G.plano && G.plano.tarefas);
var Z = N.semanas(U, Q);
var _ = Z.length ? Z[0].chave : "";
var $ = 0, aa = 0, ba = 0, ca = 0;
J.semanas = Z.map(function (ia) {
var ja = Y.filter(function (oa) { return oa && k(oa.semana) === ia.chave; });
var ka = ja.map(function (oa) {
var pa = c(oa.restricoes).filter(function (ta) { return ta && !ta.removida; });
var qa = pa.length === 0;
var ra = !!oa.comprometida && !qa;
if (ra) $++;
if (qa) ba++; else ca++;
var sa = {
id: k(oa.id), titulo: k(oa.titulo), frente: k(oa.frente),
responsavel: k(oa.responsavel), etapa: k(oa.etapaNome),
semana: ia.chave,
comprometida: !!oa.comprometida && qa,
comprometidaNoRegistro: !!oa.comprometida,
conflito: ra,
podeComprometer: qa,
status: k(oa.status) || "afazer",
causa: k(oa.causa),
nRestricoesAbertas: pa.length,
restricoes: pa.map(function (ta) {
var ua = m(ta.prazo);
return { id: k(ta.id), tipo: k(ta.tipo), descricao: k(ta.descricao),
responsavel: k(ta.responsavel), prazo: ua || null,
vencida: !!ua && ua < S,
semPrazo: !ua };
})
};
if (sa.comprometida) aa++;
return sa;
});
var la = m(ia.ini), ma = m(ia.fim);
var na = c(G.r && G.r.extras).map(function (oa) {
var pa = m(oa && oa.dataInicio), qa = m(oa && oa.dataFim);
if (!pa || !qa || qa < la || pa > ma) return null;
return { id: k(oa.id), numero: k(oa.numero), nome: k(oa.nome),
inicio: pa, fim: qa, marco: !!oa.marco,
responsavel: v[k(oa.resp)] || k(oa.resp) || null,
venceNaSemana: qa >= la && qa <= ma,
atrasada: !!(qa < V),
fonte: "tarefa sem preço do cronograma (T) — não tem serviço no orçamento" };
}).filter(function (oa) { return !!oa; });
return { idx: ia.idx, chave: ia.chave, rotulo: ia.rotulo, periodo: ia.periodo,
inicio: m(ia.ini), fim: m(ia.fim),
tarefas: ka,
tarefasSemPreco: na,
nTarefas: ka.length,
nTarefasSemPreco: na.length,
nComprometidas: ka.filter(function (oa) { return oa.comprometida; }).length,
nTravadas: ka.filter(function (oa) { return !oa.podeComprometer; }).length };
});
if ($) {
K("comprometida-com-restricao", $ + " tarefa(s) estão gravadas como comprometidas E têm restrição aberta. No papel elas saem NÃO comprometidas, com a restrição à vista: comprometer tarefa travada é exatamente o que o Last Planner proíbe. O registro no sistema não foi alterado — resolva a restrição ou tire a tarefa do plano da semana.", true);
}
J.restricoesPendentes = N.restricoesPendentes(Y).map(function (ia) {
var ja = m(ia.prazo);
return { tarefaId: k(ia.tarefaId), tarefa: k(ia.tarefa), semana: k(ia.semana),
tipo: k(ia.tipo), descricao: k(ia.descricao), responsavel: k(ia.responsavel),
prazo: ja || null, vencida: !!ja && ja < S, semPrazo: !ja };
});
var da = {};
J.semanas.forEach(function (ia) { da[ia.chave] = ia; });
J.aLiberar = [];
J.restricoesPendentes.forEach(function (ia) {
var ja = da[ia.semana];
if (!ja) return;
J.aLiberar.push({ semana: ia.semana, rotuloSemana: ja.rotulo, inicioDaSemana: ja.inicio,
tarefa: ia.tarefa, tipo: ia.tipo, descricao: ia.descricao, responsavel: ia.responsavel,
prazo: ia.prazo, vencida: ia.vencida, semPrazo: ia.semPrazo,
liberarAte: ja.inicio,
atrasadaParaASemana: !!ia.prazo && ia.prazo > ja.inicio });
if (!ia.responsavel) L("restricao-sem-dono", "a restrição “" + (ia.descricao || ia.tipo) + "” da tarefa “" + ia.tarefa + "” está SEM responsável — restrição sem dono não se remove sozinha.", { tarefa: ia.tarefa });
if (ia.semPrazo) L("restricao-sem-prazo", "a restrição “" + (ia.descricao || ia.tipo) + "” da tarefa “" + ia.tarefa + "” está SEM prazo — não dá para dizer se ela chega a tempo da semana.", { tarefa: ia.tarefa });
});
J.aLiberar.sort(function (ia, ja) {
return String(ia.inicioDaSemana).localeCompare(String(ja.inicioDaSemana)) ||
String(ia.prazo || "9999-99-99").localeCompare(String(ja.prazo || "9999-99-99"));
});
var ea = new Date(R.getTime()); ea.setDate(ea.getDate() - 7);
var fa = N.chaveSemana(ea);
var ga = typeof N.ppcSemana === "function" ? N.ppcSemana(Y, fa) : null;
if (ga) {
J.ppc = { semana: fa, comprometidas: ga.comprometidas, feitas: ga.feitas,
naofeitas: ga.naofeitas, pendentes: ga.pendentes,
valor: ga.ppc == null ? null : j(ga.ppc * 100), unidade: "%",
fonte: "PPC da semana anterior (" + fa + ") — só tarefas comprometidas entram na conta" };
if (ga.ppc == null) L("ppc", "a semana anterior (" + fa + ") não teve tarefa comprometida — o PPC fica em branco, não em 0%.");
}
if (typeof N.causasAgregadas === "function" && I.causasPPC) {
var ha = N.causasAgregadas(Y, [fa]);
J.causas = { linhas: ha.linhas.map(function (ia) { return { causa: k(ia.causa), n: ia.n, pct: j(ia.pct * 100) }; }),
total: ha.total, fonte: "causas de não cumprimento registradas na semana " + fa + " (Pareto)" };
}
J.totais = { tarefasNoHorizonte: ba + ca, comprometidas: aa,
livres: ba, travadas: ca, conflitos: $,
restricoesAbertas: J.restricoesPendentes.length,
semanaAtual: _,
fonte: "contagem sobre as tarefas do plano do Last Planner dentro do horizonte impresso" };
if (!Y.length) L("plano-vazio", "o plano do Last Planner desta obra não tem tarefa nenhuma — o lookahead sai em branco. Puxe as tarefas do cronograma antes de imprimir.");
J.ok = true;
return B(J, I, J.foraDaConta);
},
resumoExecutivo: function (G) {
G = G || {};
var H = this.publico(G.publico || "interno");
var I = { ok: false, publico: H, obra: null, dataCorte: null, fonteCorte: null,
kpis: [], prazo: null, situacao: null, idp: null, tendencia: null,
marcos: [], atencao: [], avisos: [], foraDaConta: [] };
function J(da, ea, fa) { I.avisos.push({ tipo: da, msg: ea, interno: !!fa }); }
function K(da, ea, fa) {
var ga = { tipo: da, msg: ea };
if (fa) Object.keys(fa).forEach(function (ha) { ga[ha] = fa[ha]; });
I.foraDaConta.push(ga);
}
function L(da) { I.erro = da; return I; }
var M = G.obra;
if (!M || typeof M !== "object" || M.id == null || M.id === "") return L("sem obra — o resumo executivo é de uma obra.");
I.obra = { id: M.id, nome: k(M.nome), inicio: m(M.inicio), termino: m(M.termino) };
var N = G.painel || null;
if (N && N.estado && N.estado !== "ok") {
return L("o painel da obra não fechou (" + k(N.estado) + "): " + (k(N.erro) || "sem motivo informado") + " — sem ele esta folha não tem número nenhum, e não se inventa um.");
}
if (!N) return L("passe o painel de acompanhamento da obra — esta folha é a leitura dele, não um cálculo novo.");
if (N.obra && k(N.obra.id) !== k(M.id)) {
return L("o painel recebido é da obra " + k(N.obra.id) + " e esta folha é da obra " + k(M.id) + " — nada foi montado.");
}
var O = N.kpis || {};
I.dataCorte = m(N.dataCorte);
I.fonteCorte = k(N.fonteCorte);
I.fonteCorteRotulo = x[I.fonteCorte] || null;
I.kpis.push(C("executadoOrcamento", k(O.executadoOrcamento && O.executadoOrcamento.rotulo) || "Executado sobre o orçamento",
O.executadoOrcamento ? O.executadoOrcamento.pct : null, "%",
"cada serviço pelo valor de venda de hoje, sobre o orçamento INTEIRO",
{ regua: "executado sobre o orçamento" }));
I.kpis.push(C("portal", k(O.portal && O.portal.rotulo) || "No Portal do cliente",
O.portal ? O.portal.pct : null, "%",
"o MESMO número que o cliente vê no Portal", { regua: "Portal do cliente" }));
I.kpis.push(C("medido", k(O.medido && O.medido.rotulo) || "Medido em boletins aprovados",
O.medido ? O.medido.pct : null, "%",
"acumulado dos boletins aprovados", { regua: "medido por boletins", boletins: O.medido ? O.medido.boletins : null }));
I.kpis.push(C("previstoNaData", O.previstoNaData ? k(O.previstoNaData.rotulo) : "Previsto na data",
O.previstoNaData ? O.previstoNaData.pct : null, "%",
O.previstoNaData ? ("previsto na data de corte pela " + (k(O.previstoNaData.fonte) === "base" ? "linha de base" : "régua do plano atual")) : "sem linha de base válida",
{ regua: O.previstoNaData ? k(O.previstoNaData.fonte) : null }));
var P = (O.previstoNaData && f(O.previstoNaData.pct) && f(O.previstoNaData.realPct))
? j(O.previstoNaData.realPct - O.previstoNaData.pct) : null;
I.kpis.push(C("desvioPP", "Desvio", P, "p.p.",
"executado × previsto, os dois pesados pelo valor de cada subetapa na MESMA régua"));
I.kpis.push(C("idp", O.idp ? k(O.idp.rotulo) : "IDP (VA ÷ VP)", O.idp ? i(O.idp.valor) : null, "",
O.idp ? "EVM sobre a linha de base" : "sem linha de base congelada não há IDP",
O.idp ? { vp: i(O.idp.vp), va: i(O.idp.va), casas: 2,
leitura: O.idp.valor >= 1 ? "no ritmo ou à frente do previsto" : "abaixo do ritmo previsto" } : null));
I.kpis.forEach(function (da) {
if (da.valor == null) K("kpi-sem-numero", "“" + da.rotulo + "” ficou sem número neste corte — a folha imprime em branco, nunca 0.", { id: da.id });
});
var Q = G.r || null;
I.prazo = {
inicio: I.obra.inicio || (N.ancora ? m(N.ancora.data) : null),
fonteInicio: N.ancora ? k(N.ancora.fonte) : null,
terminoPrevisto: Q && Q.dataFim ? m(Q.dataFim) : (N.termino ? m(N.termino.ref) : null),
terminoBase: N.base ? m(N.base.dataFim) : null,
terminoCadastro: I.obra.termino || null,
desvioDias: f(O.desvioTerminoDias) ? O.desvioTerminoDias : null,
unidadeDesvio: "dias úteis",
fonte: "linha de base × plano atual, no calendário da base"
};
if (I.prazo.desvioDias == null) K("desvio-termino", "não há desvio de término: ele só se calcula contra uma linha de base congelada.");
if (Q && c(Q.etapas).length) {
I.prazo.totalDias = Q.totalDias;
var R = c(Q.caminhoCritico).length;
I.prazo.caminhoCritico = { etapas: R, de: Q.etapas.length, fonte: "CPM do cronograma (etapas sem folga)" };
var S = null;
Q.etapas.forEach(function (da) { if (!da.critico && f(da.folga) && (S == null || da.folga < S)) S = da.folga; });
I.prazo.folgaMinimaDias = S;
}
if (O.situacao) {
I.situacao = { texto: k(O.situacao), contra: k(O.situacaoContra),
fonte: "executado × previsto na mesma régua" };
} else K("situacao", "a obra não tem situação apurada (falta linha de base ou realizado) — a folha não diz “no prazo” nem “atrasada”.");
I.vaLancado = y(N);
if (O.idp) I.idp = { valor: i(O.idp.valor), vp: i(O.idp.vp), va: i(O.idp.va), rotulo: k(O.idp.rotulo),
leitura: O.idp.valor >= 1 ? "no ritmo ou à frente do previsto" : "abaixo do ritmo previsto",
legendaVA: I.vaLancado ? I.vaLancado.texto : null,
fonte: "EVM: IDP = VA ÷ VP, os dois na régua da linha de base" };
var T = c(N.curva && N.curva.executado);
var U = c(N.curva && N.curva.rotulos);
if (T.length < 2) {
K("tendencia", "há " + T.length + " mês(es) medido(s) — com menos de dois pontos não existe ritmo, e esta folha não projeta término.");
} else {
var V = Math.min(3, T.length - 1);
var W = T[T.length - 1], X = T[T.length - 1 - V];
if (!f(W) || !f(X)) {
K("tendencia", "a série do executado tem buraco nos últimos " + V + " mês(es) — sem os dois extremos não há ritmo para projetar.");
} else {
var Y = i((W - X) / V);
var Z = i(100 - W);
var _ = Math.max(0, U.length - T.length);
var $ = Math.max(60, _ * 3);
var aa = (Y > 0 && Z > 0) ? Math.ceil(Z / Y) : null;
var ba = (aa != null && aa > $);
I.tendencia = {
ritmoPPmes: Y, mesesDaBase: V, ultimoMedido: i(W),
ultimoMesMedido: U[T.length - 1] || null, faltaPP: Z,
mesesParaConcluir: ba ? null : aa,
tetoMeses: $, mesesRestantesDoPlano: _,
foraDoHorizonte: ba,
projetada: true,
rotulo: "tendência (ritmo dos últimos " + V + " mês(es) medido(s)) — projeção, não medição",
fonte: "curva do painel da obra, série do executado"
};
if (ba) {
K("tendencia-horizonte", "o ritmo medido dos últimos " + V + " mês(es) (" + g(Y) +
" p.p./mês) não projeta término dentro de um horizonte útil: nesse passo faltariam " + aa +
" meses, contra o teto de " + $ + " deste plano. A folha não imprime o número — projeção de décadas é ruído, não informação.");
} else if (I.tendencia.mesesParaConcluir == null) {
K("tendencia-ritmo", "o ritmo dos últimos " + V + " mês(es) é " + g(Y) + " p.p./mês" +
(Z <= 0 ? " e a obra já está em 100% na régua medida" : " — com ritmo zero ou negativo não se projeta término") + ".");
}
}
}
if (Q && c(Q.etapas).length) {
c(Q.etapas).forEach(function (da, ea) {
if (!da || !da.marco) return;
I.marcos.push({ numero: ea + 1, nome: k(da.nome), previsto: m(da.dataFim),
fonte: "cronograma do plano atual" });
});
}
if (!I.marcos.length) K("marcos", "o cronograma não tem marco marcado (◆) — a folha sai sem a linha de marcos.");
c(N.atencao).forEach(function (da) {
if (I.atencao.length >= 5) return;
I.atencao.push({ origem: "frente atrasada", numero: k(da.numero), titulo: k(da.nome),
detalhe: "previsto " + (da.previstoPct == null ? "—" : j(da.previstoPct) + "%") +
" × realizado " + (da.realPct == null ? "—" : j(da.realPct) + "%") +
(da.desvioPP == null ? "" : " (" + (da.desvioPP > 0 ? "+" : "") + j(da.desvioPP) + " p.p.)"),
valor: i(da.valor), fonte: "painel de acompanhamento da obra — frentes atrasadas" });
});
var ca = G.LastPlanner || b("LastPlanner", "./lastplanner.js");
if (I.atencao.length < 5 && ca && typeof ca.restricoesPendentes === "function" && G.lastplanner) {
ca.restricoesPendentes(c(G.lastplanner.tarefas)).forEach(function (da) {
if (I.atencao.length >= 5) return;
I.atencao.push({ origem: "restrição aberta", numero: "", titulo: k(da.tarefa),
detalhe: k(da.tipo) + (da.descricao ? " — " + k(da.descricao) : "") + (da.prazo ? " (prazo " + m(da.prazo) + ")" : " (sem prazo)"),
responsavel: k(da.responsavel),
fonte: "Last Planner — restrições em aberto, por prazo" });
});
}
if (I.atencao.length < 3) {
K("atencao", "o painel e o Last Planner só apontaram " + I.atencao.length + " ponto(s) de atenção — a folha imprime os que existem; pontos não se inventam para fechar três.");
}
c(N.avisos).forEach(function (da) {
if (!da) return;
if (H.avisosInternos) I.avisos.push({ tipo: "painel:" + k(da.tipo), msg: k(da.msg) });
});
if (!H.avisosInternos && c(N.avisos).length) {
K("avisos-internos", c(N.avisos).length + " recado(s) do painel são instrução ao engenheiro e ficaram fora deste nível de documento.");
}
I.ok = true;
return B(I, H, I.foraDaConta);
},
comparativoBases: function (G) {
G = G || {};
var H = this.publico(G.publico || "fiscalizacao");
var I = { ok: false, publico: H, obra: null, hoje: null, colunas: [], linhas: [],
totais: null, prazoContratual: null, avisos: [], foraDaConta: [] };
function J(ta, ua, va) { I.avisos.push({ tipo: ta, msg: ua, interno: !!va }); }
function K(ta, ua, va) {
var wa = { tipo: ta, msg: ua };
if (va) Object.keys(va).forEach(function (xa) { wa[xa] = va[xa]; });
I.foraDaConta.push(wa);
}
function L(ta) { I.erro = ta; return I; }
var M = G.obra;
if (!M || typeof M !== "object" || M.id == null || M.id === "") return L("sem obra — o comparativo de linhas de base é de uma obra.");
I.obra = { id: M.id, nome: k(M.nome) };
I.hoje = m(G.hoje) || null;
var N = G.CronoPlan || b("CronoPlan", "./cronoplan.js");
if (!N || typeof N.dataDaBase !== "function") {
return L("motor do planejamento não carregado (js/cronoplan.js) — sem ele as datas de cada versão não saem do calendário congelado dela, e refazer a conta aqui daria outro dia em obra com feriado.");
}
var O = c(G.bases).filter(function (ta) {
return ta && typeof ta === "object" && k(ta.obraId) === k(M.id) && c(ta.nos).length > 0;
});
if (!O.length) return L("esta obra não tem linha de base congelada com detalhe — o comparativo compara versões, e não há nenhuma para comparar.");
O.sort(function (ta, ua) { return (e(ta.versao) - e(ua.versao)) || (k(ta.id) < k(ua.id) ? -1 : 1); });
function P(ta, ua) { return (ua == null) ? null : N.dataDaBase(ta, ua); }
function Q(ta, ua) { return (ua == null) ? null : (ua > 0 ? P(ta, ua - 1) : P(ta, ua)); }
function R(ta, ua) {
var va = r(ta), wa = r(ua);
return (va && wa) ? Math.round((wa.getTime() - va.getTime()) / 86400000) : null;
}
var S = k(G.contratualId), T = k(G.ativaId);
var U = [], V = {}, W;
function X(ta, ua) {
var va = { id: k(ta.id), versao: e(ta.versao), papel: ua,
rotulo: "v" + e(ta.versao) + (ua ? " (" + ua + ")" : ""),
inicio: ta.cal ? m(ta.cal.dataInicio) : null,
prazoDU: e(ta.totalDias),
termino: Q(ta, e(ta.totalDias)),
valor: f(ta.valor) ? i(ta.valor) : null,
criadaEm: m(ta.criadaEm) || null, por: k(ta.por), motivo: k(ta.motivo),
fonte: "linha de base congelada v" + e(ta.versao) };
U.push(va); V[va.id] = ta;
return va;
}
var Y = null, Z = null, _ = null;
for (W = 0; W < O.length; W++) {
if (S && k(O[W].id) === S) Y = O[W];
if (T && k(O[W].id) === T) Z = O[W];
}
if (!Y) {
Y = O[0];
K("sem-contratual", "nenhuma versão está marcada como contratual — a coluna de referência é a v" + e(Y.versao) +
" (a mais antiga guardada). Num pleito a referência tem de ser a versão do contrato assinado: marque-a antes de enviar esta folha.");
}
if (!Z) Z = O[O.length - 1];
for (W = 0; W < O.length; W++) {
if (k(O[W].id) !== k(Z.id) && k(O[W].id) !== k(Y.id)) _ = O[W];
}
X(Y, "contratual");
if (_) X(_, "anterior");
if (k(Z.id) !== k(Y.id)) X(Z, "ativa");
if (U.length < 2) J("uma-versao", "esta obra tem uma versão só de linha de base: a folha compara a contratual com o plano atual.", false);
var $ = G.r || null, aa = null;
if ($ && $.dataFim && c($.etapas).length) {
var ba = m($.dataUltimoDia);
if (!ba) {
var ca = G.Cronograma || b("Cronograma", "./cronograma.js");
if (ca && typeof ca.calendario === "function" && e($.totalDias) > 0) {
try { ba = m(ca.calendario($).dia(e($.totalDias) - 1)); } catch (ta) { ba = ""; }
}
}
if (!ba) {
ba = m($.dataFim);
K("termino-plano", "não consegui apurar o último dia trabalhado do plano atual: a coluna dele mostra o dia seguinte ao fim, e a diferença com as outras colunas pode sair um dia útil maior.");
}
aa = { id: "__plano", versao: null, papel: "plano atual", rotulo: "Plano atual",
inicio: m($.dataInicio), prazoDU: e($.totalDias),
termino: ba, valor: null,
criadaEm: null, por: "", motivo: "",
fonte: "cronograma do plano da obra, como está hoje" };
U.push(aa);
} else K("plano-atual", "o cronograma do plano atual não veio — a folha compara só as versões congeladas.");
var da = null;
if ($) {
var ea = G.Cronograma || b("Cronograma", "./cronograma.js");
if (ea && typeof ea.calendario === "function") { try { da = ea.calendario($); } catch (ta) { da = null; } }
}
function fa(ta) {
if (da && typeof ta.fim === "number" && ta.fim > ta.inicio) { try { return m(da.dia(ta.fim - 1)); } catch (ua) { return m(ta.dataFim); } }
return m(ta.dataFim);
}
var ga = {}, ha = [];
U.forEach(function (ta) {
var ua = V[ta.id];
if (!ua) return;
c(ua.nos).forEach(function (va) {
if (!va || va.id == null) return;
var wa = k(va.id);
if (!ga[wa]) { ga[wa] = { id: wa, numero: k(va.n), nome: k(va.nm), tipo: va.t === "e" ? "etapa" : "folha", janelas: {} }; ha.push(wa); }
ga[wa].janelas[ta.id] = { inicio: P(ua, va.i), fim: Q(ua, va.f) };
});
});
if (aa) {
c($.atividades).forEach(function (ta) {
if (!ta || ta.id == null || (ta.tipo !== "etapa" && ta.tipo !== "subetapa" && ta.tipo !== "soltos")) return;
var ua = k(ta.id);
if (!ga[ua]) { ga[ua] = { id: ua, numero: k(ta.numero), nome: k(ta.nome), tipo: ta.tipo === "etapa" ? "etapa" : "folha", janelas: {} }; ha.push(ua); }
ga[ua].janelas.__plano = { inicio: m(ta.dataInicio), fim: m(ta.dataUltimoDia) || fa(ta) };
});
}
var ia = U[0].id, ja = U[U.length - 1].id;
function ka(ta) {
var ua = k(ta).split("."), va = 0, wa;
for (wa = 0; wa < 3; wa++) va = va * 1000 + (parseInt(ua[wa], 10) || 0);
return va;
}
I.linhas = ha.map(function (ta) { return ga[ta]; }).sort(function (ta, ua) {
return (ka(ta.numero) - ka(ua.numero)) || (ta.numero < ua.numero ? -1 : (ta.numero > ua.numero ? 1 : 0));
});
var la = 0, ma = 0, na = 0;
I.linhas.forEach(function (ta) {
var ua = ta.janelas[ia] || null, va = ta.janelas[ja] || null;
ta.naReferencia = !!ua;
ta.naUltima = !!va;
ta.moveu = !!(ua && va && (ua.inicio !== va.inicio || ua.fim !== va.fim));
ta.difFimDias = (ua && va) ? R(ua.fim, va.fim) : null;
if (ta.moveu) la++;
if (!ta.naReferencia && ta.naUltima) ma++;
if (ta.naReferencia && !ta.naUltima) na++;
});
var oa = U[0], pa = U[U.length - 1];
I.totais = { referencia: oa.rotulo, ultima: pa.rotulo,
prazoDU: [oa.prazoDU, pa.prazoDU], difPrazoDU: pa.prazoDU - oa.prazoDU,
termino: [oa.termino, pa.termino],
difTerminoDiasCorridos: R(oa.termino, pa.termino),
movidas: la, entraram: ma, sairam: na, linhas: I.linhas.length,
fonte: "janelas congeladas em cada versão, cada uma no calendário dela" };
I.colunas = U;
var qa = G.contrato || null;
if (qa && typeof qa === "object") {
var ra = 0;
var sa = c(qa.aditivos).map(function (ta) {
ra += e(ta && ta.prazoDias);
return { numero: k(ta && ta.numero), data: m(ta && ta.data), prazoDias: e(ta && ta.prazoDias), objeto: k(ta && ta.objeto) };
});
I.prazoContratual = { numero: k(qa.numero), prazoDias: e(qa.prazoDias), aditivos: sa,
somaAditivosDias: ra, prazoComAditivos: e(qa.prazoDias) + ra,
unidade: "não declarada no cadastro",
avisoUnidade: "confira a unidade do prazo no contrato (dias corridos ou dias úteis): o comparativo acima está em dias úteis de obra, e esta folha não afirma se o atraso está coberto pelos aditivos.",
fonte: "contrato e termos aditivos cadastrados na obra" };
} else K("contrato", "o contrato da obra não veio — a folha compara as versões, mas não diz contra qual prazo assinado.");
I.ok = true;
return B(I, H, I.foraDaConta);
},
_guardar: B,
_doDiario: D,
_clima: E,
_chaveMes: n,
_rotuloMes: o,
RESTRITOS: z
};
a.CronoDocs = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
