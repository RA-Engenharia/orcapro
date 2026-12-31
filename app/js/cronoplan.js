/*RA:42c87fa6755bad740f4cb84d7897510c:6cce6494aa71ed46c5b9d360516bfa00*/
(function (a) {
"use strict";
function b(ta, ua) {
var va = a[ta];
if (!va && typeof require !== "undefined") { try { va = require(ua); } catch (wa) { va = null; } }
return va || null;
}
var c = null;
function d() { return (c && c.Cronograma) || b("Cronograma", "./cronograma.js"); }
function e() { return b("Avanco", "./avancoservico.js"); }
function f() { return (c && c.Fisico) || b("Fisico", "./fisico.js"); }
function g(ta, ua) { return !!ta && typeof ta === "object" && Object.prototype.hasOwnProperty.call(ta, ua); }
function h(ta) { return Array.isArray(ta) ? ta : []; }
function i(ta) { return typeof ta === "number" && isFinite(ta) ? ta : 0; }
function j(ta) { return Math.round(ta * 100) / 100; }
function k(ta) { return Math.round(ta * 10) / 10; }
function l(ta) { return (ta < 10 ? "0" : "") + ta; }
function m(ta) { return ta.getFullYear() + "-" + l(ta.getMonth() + 1) + "-" + l(ta.getDate()); }
function n(ta) {
if (ta == null || ta === "") return "";
if (typeof ta === "string") { var ua = ta.slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(ua) && o(ua) ? ua : ""; }
var va = (typeof ta === "number") ? new Date(ta) : ta;
return (va && typeof va.getTime === "function" && !isNaN(va.getTime())) ? m(va) : "";
}
function o(ta) {
var ua = String(ta || "").slice(0, 10).split("-");
if (ua.length !== 3) return null;
var va = new Date(+ua[0], (+ua[1]) - 1, +ua[2]);
return (isFinite(va.getTime()) && m(va) === String(ta).slice(0, 10)) ? va : null;
}
function p(ta) { var ua = String(ta || "").split("-"); return ua.length === 3 ? ua[2] + "/" + ua[1] + "/" + ua[0] : String(ta || ""); }
function q(ta, ua) {
var va = o(ta), wa = o(ua);
return (va && wa) ? Math.round((wa.getTime() - va.getTime()) / 86400000) : null;
}
function r(ta) { return m(new Date(+String(ta).slice(0, 4), +String(ta).slice(5, 7), 0)); }
function s(ta) { return String(Math.round(ta * 100) / 100).replace(".", ","); }
function t(ta) {
ta = i(ta);
if (ta > 0 && Math.round(ta * 100) / 100 === 0) return "menos de 0,01";
return s(ta);
}
function u(ta) {
var ua = Math.abs(ta).toFixed(2).split("."), va = ua[0], wa = "";
while (va.length > 3) { wa = "." + va.slice(-3) + wa; va = va.slice(0, -3); }
return (ta < 0 ? "-" : "") + va + wa + "," + ua[1];
}
function v(ta) { return String(Math.round(ta / 102.4) / 10).replace(".", ","); }
function w(ta) {
var ua = 0, va, wa;
for (va = 0; va < ta.length; va++) {
wa = ta.charCodeAt(va);
if (wa < 0x80) ua += 1;
else if (wa < 0x800) ua += 2;
else if (wa >= 0xD800 && wa <= 0xDBFF) { ua += 4; va++; }
else ua += 3;
}
return ua;
}
function x(ta) {
if (!ta || typeof ta !== "object") return { erro: "valores de venda ausentes — o planejamento da obra só pesa por preço de venda (Orcamento.valoresEAP), nunca por custo direto." };
if (ta.ok === false) return { erro: ta.motivo || "valores de venda indisponíveis para este orçamento." };
var ua = (ta.porId && typeof ta.porId === "object") ? ta.porId : ta;
return { porId: ua };
}
function y(ta) {
var ua = d(), va = ta && ta.cal;
if (!ua || !va) return null;
var wa = o(va.dataInicio);
if (!wa) return null;
var xa = {};
h(va.feriados).forEach(function (ya) { xa[ya] = true; });
return ua.calendario({ dataInicio: wa, params: { diasUteisSemana: va.diasUteisSemana || 5 }, feriados: { mapa: xa } });
}
function z(ta, ua, va) {
var wa = o(ua);
if (!ta || !wa) return null;
return ta.indice(wa.getTime(), Math.max(0, va || 0) + 4000);
}
function A(ta, ua, va) {
if (va == null || va < 0) return 0;
if (!(ua > ta)) return va >= ta ? 100 : 0;
return Math.max(0, Math.min(1, (va + 1 - ta) / (ua - ta))) * 100;
}
var B = { cliente: "c", construtora: "e", terceiro: "t" };
function C(ta) {
var ua = [];
h(ta).forEach(function (va) {
if (!va || typeof va !== "object" || va.id == null || String(va.id) === "") return;
var wa = va.inicio, xa = va.fim;
if (!(typeof wa === "number" && isFinite(wa) && wa % 1 === 0 && typeof xa === "number" && isFinite(xa) && xa % 1 === 0)) return;
var ya = String(va.nome == null ? "" : va.nome).replace(/\s+/g, " ").trim();
if (ya.length > 60) ya = ya.slice(0, 59) + "…";
ua.push({ id: String(va.id), nm: ya, m: va.marco ? 1 : 0, r: g(B, va.resp) ? B[va.resp] : B.construtora, i: wa, f: xa });
});
return ua;
}
var D = ["concluida", "adiantada", "no prazo", "atrasada", "nao iniciada", "atrasada (não iniciada)"];
var E = 40000;
var F = 900 * 1024;
var G = 120;
var H = 60;
var I = "motivo não guardado (limite do plano)";
function J(ta, ua) {
var va = h(ua).filter(function (za) { return !za.semBase; });
var wa = { pct: null, base: "indisponivel", itens: 0, itensSemPeso: 0, inicioReal: null, fimReal: null };
if (!va.length) return wa;
var xa = ta.ponderar(va.map(function (za) {
return { temPrevisto: true, previsto: za.quantidade, executado: za.executado,
temPeso: za.valor > 0, peso: za.valor > 0 ? za.valor : 0, excedeu: za.executado > za.quantidade };
}));
wa.pct = xa.pct; wa.base = xa.base; wa.itens = va.length;
wa.itensSemPeso = va.filter(function (za) { return !(za.valor > 0); }).length;
var ya = true;
va.forEach(function (za) {
if (za.inicioReal && (!wa.inicioReal || za.inicioReal < wa.inicioReal)) wa.inicioReal = za.inicioReal;
if (!za.fimReal) ya = false;
else if (!wa.fimReal || za.fimReal > wa.fimReal) wa.fimReal = za.fimReal;
});
if (!ya) wa.fimReal = null;
return wa;
}
function K(ta, ua, va) {
if (ua >= 100) return "concluida";
if (ua <= 0) return ta >= va ? "atrasada (não iniciada)" : "nao iniciada";
var wa = ua - ta;
return wa >= va ? "adiantada" : (wa <= -va ? "atrasada" : "no prazo");
}
var L = "Executado sobre o orçamento (diários publicáveis)";
var M = "no Portal do cliente (serviços já lançados nos diários)";
var N = "Medido (boletins aprovados)";
var O = "módulo do planejamento da obra não carregado (cronobase.js) — sem ele não dá para aplicar o plano de execução nem achar a linha de base ativa; recarregue o app.";
var P = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function Q(ta) {
if (!ta) return "";
if (ta.chave) return String(ta.chave).slice(0, 7);
return ta.ano != null && ta.mes != null ? ta.ano + "-" + l(ta.mes + 1) : "";
}
function R(ta) { return P[(+ta.slice(5, 7)) - 1] + "/" + ta.slice(2, 4); }
function S(ta) { var ua = +ta.slice(0, 4), va = +ta.slice(5, 7) + 1; if (va > 12) { va = 1; ua++; } return ua + "-" + l(va); }
function T(ta, ua) { var va = [], wa = ta, xa = 0; while (wa <= ua && xa++ < 1200) { va.push(wa); wa = S(wa); } return va; }
function U(ta, ua) { return h(ta).slice().sort().join("|") === h(ua).slice().sort().join("|"); }
function V(ta, ua) {
var va = {}, wa = [];
h(ta).forEach(function (za) { var Aa = Q(za); if (/^\d{4}-\d{2}$/.test(Aa)) { va[Aa] = i(za.acumPct); wa.push(Aa); } });
if (!wa.length) return [];
wa.sort();
var xa = wa[0], ya = 0;
return ua.map(function (za) {
if (za < xa) return 0;
if (g(va, za)) ya = va[za];
return j(ya);
});
}
var W = "diarios";
function X(ta, ua, va) {
function wa(Ra) { return { projetado: null, projecao: null, motivo: Ra }; }
if (!ta || typeof ta !== "object") return wa("o motor do avanço físico não trouxe a projeção de término (Fisico.previsao) — recarregue o app.");
if (!h(ua).length || !h(va).length) return wa("nenhum serviço do orçamento foi lançado nos diários publicados até a data de corte — a projeção aparece assim que o executado começar.");
if (ta.ok === false) return wa(ta.explicacao || "sem ritmo medido nos diários para projetar.");
if (ta.concluida) return wa("os serviços acompanhados já chegaram a 100% — não há o que projetar.");
if (ta.foraDeEscala) return wa(ta.explicacao || "o ritmo medido não dá término previsível.");
var xa = n(ta.baseCalculo), ya = i(ta.pct);
var za = i(ta.ritmoSemanal), Aa = "medido";
if (!(za > 0) && i(ta.ritmoSemanalExato) > 0) { za = i(ta.ritmoSemanalExato); Aa = "exato"; }
if (!(za > 0) && xa && ya < 100) {
var Ba = q(xa, n(ta.dataProvavel));
if (Ba > 0) { za = (100 - ya) / (Ba / 7); Aa = "recuperado-da-data"; }
}
if (!(za > 0) || !xa) {
if (n(ta.dataProvavel)) {
return wa("o ritmo medido nos diários é baixo demais para desenhar a projeção no gráfico (menos de 0,01% por semana). "
+ "O término provável pelo mesmo ritmo continua sendo " + p(n(ta.dataProvavel)) + ".");
}
return wa("sem ritmo medido nos diários para projetar.");
}
var Ca = va.length - 1, Da = i(va[Ca]), Ea = ua[Ca];
if (!Ea) return wa("o executado tem mais meses que o eixo da curva — recarregue o painel.");
if (!(Da < 100)) return wa("o executado já está em 100% no último mês com lançamento — não há o que projetar.");
var Fa = ua[ua.length - 1], Ga = n(ta.dataProvavel);
var Ha = Ga ? Ga.slice(0, 7) : Fa;
if (Ha < Fa) Ha = Fa;
if (Ha < Ea) Ha = Ea;
var Ia = 0.5;
if (Math.abs(Da - ya) > Ia) {
return wa("o avanço do gráfico (" + s(Da) + "%) e o avanço que a projeção usa como partida (" + s(ya)
+ "%) não são a mesma régua — a diferença é de " + s(Math.abs(Da - ya))
+ " pontos. Projetar a partir de um ponto que não está no gráfico desenharia a obra andando para trás; confira qual régua de avanço o painel está usando.");
}
var Ja = T(Ea, Ha), Ka = [], La = -1, Ma, Na, Oa;
for (Ma = 0; Ma < Ja.length; Ma++) {
if (Ma === 0) { Ka.push(j(Da)); continue; }
Na = q(xa, r(Ja[Ma]));
Oa = Na == null ? null : Math.max(Da, Math.min(100, ya + za * (Na / 7)));
Ka.push(Oa == null ? null : j(Oa));
if (La < 0 && Oa != null && Oa >= 100) La = Ma;
}
if (La > -1) { Ja = Ja.slice(0, La + 1); Ka = Ka.slice(0, La + 1); }
var Pa = ua.map(function (Ra, Sa) {
if (Sa < Ca) return null;
var Ta = Sa - Ca;
return Ta < Ka.length ? Ka[Ta] : null;
});
var Qa = 0;
for (Ma = 0; Ma < Ja.length; Ma++) if (Ca + Ma >= ua.length) Qa++;
return {
projetado: Pa,
projecao: {
base: W,
rotulo: "Projeção pelo ritmo medido nos diários (" + t(za) + "% por semana"
+ (Aa === "medido" ? "" : ", ritmo abaixo do arredondamento de tela — "
+ (Aa === "exato" ? "a conta usou o ritmo sem arredondar" : "recuperado da data de término provável")) + ")",
ritmoSemanal: ta.ritmoSemanal, ritmoUsado: Math.round(za * 1e6) / 1e6, ritmoFonte: Aa,
ritmoTexto: t(za),
ritmoOtimista: ta.ritmoOtimista,
dataProvavel: ta.dataProvavel || "", dataOtimista: ta.dataOtimista || "", dataPessimista: ta.dataPessimista || "",
semanasRestantes: ta.semanasRestantes == null ? null : ta.semanasRestantes,
semanasHistorico: ta.semanasHistorico == null ? null : ta.semanasHistorico,
ancora: { mes: Ea, pct: j(Da), data: xa },
eixo: Ja, rotulos: Ja.map(R), valores: Ka, mesesAlemDoEixo: Qa,
terminoReferencia: ta.terminoContrato || "", desvioDias: ta.desvioDias == null ? null : ta.desvioDias,
situacao: ta.situacao || "", explicacao: ta.explicacao || ""
},
motivo: ""
};
}
var Y = 60;
var Z = {
vp: "Valor Previsto (VP) — quanto do contrato o plano dizia que já estaria entregue na data de corte, em preço de venda",
va: "Valor Agregado (VA) — quanto do contrato já está entregue, medido pelo mesmo preço de venda do plano",
ont: "Orçamento no Término, em venda (ONT) — o preço de venda do escopo que está sendo medido",
idp: "Índice de Desempenho de Prazo (IDP = VA ÷ VP) — abaixo de 1, a obra entregou menos do que o plano previa para a data",
vpr: "Variação de Prazo (VPR = VA − VP, em R$ de venda) — negativo é obra entregando menos do que o previsto para a data",
cr: "Custo Real (CR) — as despesas desta obra no Financeiro, em custo direto, apropriadas em etapa ou não",
ontCusto: "Orçamento no Término, em custo direto (ONT) — o custo direto orçado do escopo que está sendo medido",
vaCusto: "Valor Agregado em custo direto — o VA trazido para a régua do custo, que é a única em que ele pode ser comparado com o CR",
idc: "Índice de Desempenho de Custo (IDC = VA em custo ÷ CR) — abaixo de 1, cada real gasto rende menos obra do que o orçado",
vc: "Variação de Custo (VC = VA em custo − CR) — negativo é dinheiro já gasto além do orçado para o que está feito",
ent: "Estimativa no Término (ENT = ONT em custo ÷ IDC) — quanto a obra deve custar se o desempenho de custo continuar o mesmo",
vnt: "Variação no Término (VNT = ONT em custo − ENT) — negativo é o estouro projetado",
ept: "Estimativa para Terminar (EPT = ENT − CR) — quanto ainda falta gastar, no mesmo desempenho",
crCaixa: "Custo Real em caixa — a parte do gasto que JÁ SAIU DA CONTA e tem etapa carimbada (o CustoEtapa só acompanha caixa no que está apropriado; o resto aparece no Custo Real, não aqui)",
comprometido: "Comprometido — pedidos de compra aprovados e ainda não recebidos: não é despesa, e por isso não entra no IDC",
exposicao: "Exposição — Custo Real + Comprometido: o que já saiu somado ao que já está empenhado"
};
var _ = {
venda: "VP, VA, ONT (venda), IDP e VPR estão em PREÇO DE VENDA — a régua do cronograma e da proposta.",
custo: "CR, VC, IDC, ENT e EPT estão em CUSTO DIRETO, sem BDI — a régua do Financeiro. As duas metades nunca se somam; o VA é convertido para o custo pela razão custo ÷ venda de cada etapa."
};
function $(ta, ua, va) {
va = va || {};
var wa = !!va.comBase;
var xa = {
ok: false, motivo: "", comBase: wa, contra: "",
regua: _, rotulos: Z,
vp: null, va: null, ont: null, idp: null, vpr: null, idpMotivo: "",
ontCusto: null, vpCusto: null, vaCusto: null,
cr: null, crApropriado: null, crNaoApropriado: null, crCaixa: null,
comprometido: null, exposicao: null,
idc: null, vc: null, ent: null, vnt: null, ept: null, idcMotivo: "",
cobertura: null, avisosCusto: [],
ate: n(va.ate) || "", dataCorte: n(va.dataCorte) || ""
};
if (!ta || !ta.totais || ta.totais.camada !== "folha" || !Array.isArray(ta.nos)) {
xa.motivo = "sem o previsto × realizado por nó — o valor agregado sai do CronoPlan.confrontoPorNo, na camada folha.";
return xa;
}
xa.ok = true;
var ya = ta.totais;
xa.vp = ya.VP; xa.va = ya.VA; xa.ont = ya.valorBase; xa.contra = ya.idpRotulo || "";
if (wa) {
xa.idp = ya.IDP;
xa.vpr = (typeof ya.VA === "number" && typeof ya.VP === "number") ? j(ya.VA - ya.VP) : null;
} else {
xa.idpMotivo = "sem linha de base congelada — o IDP e o IDC só se comparam contra um plano congelado (o plano atual muda a cada edição, e aí o índice fica perto de 1 sozinho). Congele a linha de base da obra.";
xa.idcMotivo = xa.idpMotivo;
}
if (!ua || typeof ua !== "object" || !Array.isArray(ua.linhas) || !ua.totais || !ua.naoApropriado) {
xa.idcMotivo = "o custo real da obra não chegou ao painel — ele vem de CustoEtapa.consolidar({obraId, orcamento, financeiro, compras}). Sem ele não há CR, IDC nem ENT.";
return xa;
}
var za = j(i(ua.totais.realizadoCompetencia)), Aa = j(i(ua.naoApropriado.valor));
xa.crApropriado = za; xa.crNaoApropriado = Aa; xa.cr = j(za + Aa);
xa.crCaixa = j(i(ua.totais.realizadoCaixa));
xa.comprometido = j(i(ua.totais.comprometido) + i(ua.comprometidoSemEtapa && ua.comprometidoSemEtapa.valor));
xa.exposicao = j(xa.cr + xa.comprometido);
xa.avisosCusto = (ua.cobertura && Array.isArray(ua.cobertura.avisos)) ? ua.cobertura.avisos.slice() : [];
var Ba = {};
h(ua.linhas).forEach(function (Oa) { if (Oa && Oa.nivel === 1) Ba[String(Oa.etapaId)] = i(Oa.previsto); });
var Ca = {}, Da = {}, Ea = [];
ta.nos.forEach(function (Oa) {
if (!Oa || Oa.previstoPct == null) return;
if (Oa.tipo === "etapa" && Oa.valor > 0) Ca[String(Oa.id)] = i(Oa.valor);
if (!Oa.folha || Oa.realPct == null || !(Oa.valor > 0)) return;
Ea.push(Oa);
Da[String(Oa.etapaId)] = i(Da[String(Oa.etapaId)]) + i(Oa.valor);
});
var Fa = 0, Ga = 0, Ha = 0, Ia = {}, Ja = {}, Ka = 0;
Ea.forEach(function (Oa) {
var Pa = String(Oa.etapaId), Qa = g(Ba, Pa) ? Ba[Pa] : 0;
var Ra = i(Ca[Pa]) > 0 ? i(Ca[Pa]) : i(Da[Pa]);
if (!(Ra > 0) || !(Qa > 0)) { Ia[Pa] = true; Ka += i(Oa.valor); return; }
var Sa = i(Oa.valor) * (Qa / Ra);
Ja[Pa] = true;
Fa += Sa; Ga += Sa * i(Oa.realPct) / 100; Ha += Sa * i(Oa.previstoPct) / 100;
});
xa.ontCusto = j(Fa); xa.vaCusto = j(Ga); xa.vpCusto = j(Ha);
var La = (ua.cobertura && typeof ua.cobertura.pctApropriado === "number") ? Math.round(ua.cobertura.pctApropriado * 10) / 10 : null;
xa.cobertura = {
pctApropriado: La, minimo: Y,
suficiente: La != null && La >= Y,
etapasComCusto: Object.keys(Ja).length, etapasSemCusto: Object.keys(Ia).length,
valorVendaSemCusto: j(Ka),
rotulo: "Cobertura de apropriação: a fração do gasto da obra que tem etapa carimbada. O IDC acima é da OBRA INTEIRA (todo o gasto entra no CR); é o custo POR ETAPA que depende desta cobertura."
};
function Ma(Oa) { return Oa != null && Oa !== "" && !isFinite(Number(Oa)); }
if (Ma(ua.totais.realizadoCompetencia) || Ma(ua.naoApropriado.valor)) {
xa.crCorrompido = true;
xa.idcMotivo = "o custo real desta obra chegou ao painel em formato inválido (não é um número) — o IDC não sai enquanto isso não for corrigido. "
+ "Não é o mesmo que não haver despesa: confira os lançamentos do Financeiro desta obra.";
return xa;
}
if (xa.cr < 0) {
xa.idcMotivo = "o custo real desta obra está NEGATIVO (R$ " + u(xa.cr) + ") — há estorno maior que a despesa lançada. "
+ "HÁ lançamento nesta obra; o que não fecha é a soma. Confira os estornos antes de ler o IDC.";
return xa;
}
if (!(xa.cr > 0)) {
xa.idcMotivo = "nenhuma despesa desta obra lançada no Financeiro" + (xa.ate ? " até " + p(xa.ate) : "") +
" — o IDC e a ENT saem quando o custo estiver lançado. Lance as despesas da obra (ou vincule as compras e as notas a ela).";
return xa;
}
if (!(Fa > 0)) {
xa.idcMotivo = "o orçamento vinculado não tem custo direto nas etapas que estão sendo medidas — sem o orçado não dá para dizer se o gasto está alto ou baixo.";
return xa;
}
if (!wa) return xa;
var Na = Ga / xa.cr;
xa.idc = Math.round(Na * 1000) / 1000;
xa.vc = j(Ga - xa.cr);
if (!(Na > 0)) {
xa.idcMotivo = "nada do escopo medido foi executado ainda — a estimativa no término só sai depois do primeiro serviço lançado nos diários.";
return xa;
}
xa.ent = j(Fa / Na);
xa.vnt = j(Fa - xa.ent);
xa.ept = j(xa.ent - xa.cr);
return xa;
}
function aa(ta, ua, va) {
var wa = h(va).filter(function (za) { return !!za && za.obraId === ua && (za.status === "aprovada" || za.status === "paga"); });
var xa = j(wa.reduce(function (za, Aa) { return za + ta.num(Aa.valor); }, 0));
if (!wa.length) return { pct: 0, emValor: 0, boletins: 0 };
var ya = wa.some(function (za) { return za.percentual != null && za.percentual !== ""; });
if (!ya && wa.some(function (za) { return ta.num(za.valor) > 0; })) return { pct: null, emValor: xa, boletins: wa.length };
return { pct: Math.round(wa.reduce(function (za, Aa) { return za + ta.num(Aa.percentual); }, 0)), emValor: xa, boletins: wa.length };
}
function ba(ta, ua) {
var va = {}, wa = {}, xa = ta, ya = 0;
h(ua).forEach(function (Aa) { if (Aa && Aa.id != null) va[String(Aa.id)] = Aa; });
while (xa && xa.id != null && !g(wa, String(xa.id)) && ya++ < 60) {
wa[String(xa.id)] = true;
if (!xa.revisaoDe) break;
var za = String(xa.revisaoDe);
if (!g(va, za)) { wa[za] = true; break; }
xa = va[za];
}
return wa;
}
function ca(ta, ua, va) {
if (!ta || !ua) return { ok: true };
var wa = ta.orcamentoId == null ? "" : String(ta.orcamentoId);
if (!wa) return { ok: true };
return g(ba(ua, va), wa) ? { ok: true } : { ok: false, orcamentoId: wa, orcNumero: ta.orcNumero == null ? "" : String(ta.orcNumero) };
}
var da = { aprovada: 1, paga: 1 };
function ea(ta, ua, va, wa) {
var xa = [];
if (ta && ta.etapas) {
ta.etapas.forEach(function (ya) {
(ya.itens || []).forEach(function (za) {
xa.push({ origem: "orcamento", refId: za.id || "", codigo: za.codigo || "", descricao: za.descricao || "", unidade: za.unidade || "",
valorUnitario: va.num(za.valorUnitario != null ? za.valorUnitario : za.precoUnitario) });
});
});
}
h(ua).forEach(function (ya) {
if (!ya || String(ya.obraId) !== String(wa) || ya.ativo === false) return;
xa.push({ codigo: ya.codigo || "", descricao: ya.descricao || "", unidade: ya.unidade || "", valorUnitario: va.num(ya.valorUnitario) });
});
return xa;
}
function fa(ta, ua, va, wa) {
if (ua.pctExecutado != null) return { pct: ta.num(ua.pctExecutado), fonte: "manual" };
if (va && va.pct !== null) return { pct: va.pct, fonte: "diario" };
var xa = 0;
h(wa).forEach(function (ya) {
if (!ya || ya.obraId !== ua.id || ya.status === "rejeitada") return;
if (g(da, ya.status)) xa += ta.num(ya.percentual);
});
return { pct: Math.min(100, Math.round(xa * 10) / 10), fonte: "medicao" };
}
function ga(ta, ua, va) {
var wa = {}, xa = {}, ya = 0;
h(ta.etapas).forEach(function (Fa) {
wa[Fa.id] = true; wa[Fa.id + "~g"] = true;
h(Fa.subetapas).forEach(function (Ga) { if (Ga) wa[Ga.id] = true; });
});
function za(Fa) {
if (!Fa || typeof Fa !== "object" || Array.isArray(Fa)) return;
for (var Ga in Fa) if (g(Fa, Ga) && !g(wa, Ga) && !g(xa, Ga)) { xa[Ga] = true; ya++; }
}
var Aa = (ua && ua.sub) || {};
[ua.duracoes, ua.predecessoras, ua.marcos, ua.lags, ua.restricoes, Aa.duracoes, Aa.predecessoras, Aa.marcos, Aa.equipes].forEach(za);
var Ba = (ua && ua.rede && typeof ua.rede === "object" && !Array.isArray(ua.rede)) ? ua.rede : {};
var Ca = (ua && ua.mat && typeof ua.mat === "object" && !Array.isArray(ua.mat)) ? ua.mat : {};
[Ba.etapas, Ba.folhas, Ba.datas, Ca.etapas, Ca.folhas, Ca.restricoes, Ca.pend].forEach(za);
var Da = (ua && ua.cal && typeof ua.cal === "object" && !Array.isArray(ua.cal)) ? ua.cal : {};
[Da.de, Da.dur, Da.agente].forEach(za);
if (va && typeof va === "object" && Array.isArray(va.nos)) {
var Ea = {};
va.nos.forEach(function (Fa) { if (Fa && typeof Fa === "object" && Fa.id != null) Ea[Fa.id] = true; });
za(Ea);
}
return ya;
}
function ha(ta, ua) {
var va = {};
h(ta.etapas).forEach(function (wa, xa) { va[wa.id] = (xa + 1) + " " + String(wa.nome || ""); });
return h(ua).map(function (wa) { return g(va, wa) ? va[wa] : String(wa); }).join(", ");
}
function ia(ta) {
var ua = { id: ta.id, tipo: ta.tipo, etapaId: ta.etapaId, numero: ta.numero, nome: ta.nome, folha: !!ta.folha, valor: ta.valor,
base: ta.base, atual: ta.atual, real: ta.real, previstoPct: ta.previstoPct, realPct: ta.realPct, desvioPP: ta.desvioPP,
desvioTerminoDias: ta.desvioTerminoDias, situacao: ta.situacao,
foraDaBase: !!ta.foraDaBase, sumiuDoAtual: !!ta.sumiuDoAtual, reagrupada: !!ta.reagrupada, opcionalFora: !!ta.opcionalFora };
if (ta.realOrigem) ua.realOrigem = ta.realOrigem;
if (ta.avanco) ua.avanco = ta.avanco;
return ua;
}
function ja() {
return {
estado: "ok", obra: null, orcamento: null, plano: null, base: null, baseAlheia: null, termino: null, dataCorte: null, fonteCorte: null, ancora: null,
kpis: { executadoOrcamento: { pct: null, base: "indisponivel", rotulo: L },
portal: { pct: null, rotulo: M, fonte: null }, medido: { pct: null, rotulo: N },
previstoNaData: null, idp: null, evm: null, situacao: null, situacaoContra: null, desvioTerminoDias: null,
previsaoTermino: null },
curva: { rotulos: [], eixo: [], base: [], atual: [], executado: [], projetado: null, projecao: null, projecaoMotivo: "" },
nos: [], atencao: [], extras: [], extrasMsg: null, avancoCorteDiferente: null,
foraDaConta: { naoApropriadas: [], semQuantidade: [], opcionaisFora: [], escopoForaDaBase: [], valorForaDaBase: 0, msgForaDaBase: null,
sumiramDoAtual: [], reagrupadas: [] },
avisos: []
};
}
function ka(ta) {
var ua = d(), va = f();
var wa = ta.RDO || b("RDO", "./rdo.js"), xa = ta.Orcamento || b("Orcamento", "./orcamento.js");
var ya = ta.Util || b("Util", "./util.js");
var za = ta.CronoBase !== undefined ? ta.CronoBase : b("CronoBase", "./cronobase.js");
var Aa = n(ta.hoje) || m(new Date());
var Ba = ja();
function Ca(ic, jc) { Ba.avisos.push({ tipo: ic, msg: jc }); }
function Da(ic, jc) { Ba.estado = ic; Ba.erro = jc; return Ba; }
if (!ua || !va || typeof va.porServico !== "function" || typeof va.pctObra !== "function") return Da("modulos", "módulos do planejamento não carregados (cronograma.js, fisico.js) — recarregue o app.");
if (!wa || typeof wa.podeIrAoPortal !== "function") return Da("modulos", "módulo do diário não carregado (rdo.js) — sem ele não dá para saber quais diários foram ao Portal, e nenhum número sai daqui.");
if (!ya || typeof ya.num !== "function") return Da("modulos", "módulo util.js não carregado — recarregue o app.");
if (!xa || typeof xa.valoresEAP !== "function") return Da("modulos", "módulo do orçamento não carregado (orcamento.js) — sem os valores de venda o planejamento não pesa nada.");
var Ea = ta.obra;
if (!Ea || typeof Ea !== "object" || Ea.id == null || Ea.id === "") return Da("sem-obra", "sem obra — o previsto × realizado é de uma obra; abra-o pela ficha da obra.");
var Fa = String(Ea.nome == null ? "" : Ea.nome);
Ba.obra = { id: Ea.id, nome: Fa, inicio: n(Ea.inicio) };
var Ga = ta.orc;
if (!Ga || typeof Ga !== "object") return Da("sem-orcamento", "a obra " + (Fa || Ea.id) + " não tem orçamento vinculado — vincule o orçamento da obra para acompanhar o previsto × realizado.");
var Ha = String(Ga.numero || "").match(/-R(\d+)$/);
Ba.orcamento = { id: Ga.id, numero: Ga.numero == null ? "" : String(Ga.numero),
revisao: typeof Ga.revisaoNumero === "number" ? Ga.revisaoNumero : (Ha ? +Ha[1] : 0) };
var Ia = Ba.orcamento.numero || String(Ga.id);
if (!h(Ga.etapas).length) return Da("sem-etapas", "o orçamento " + Ia + " não tem etapas — lance as etapas e os serviços na planilha para planejar a obra.");
var Ja = xa.valoresEAP(Ga);
if (!Ja || Ja.ok === false || !Ja.porId) return Da("sem-valores", (Ja && Ja.motivo) || "valores de venda indisponíveis para este orçamento — o planejamento só pesa por preço de venda, nunca por custo.");
if (Ea.orcamentoId != null && Ea.orcamentoId !== "" && String(Ea.orcamentoId) !== String(Ga.id)) {
Ca("obra-outro-orcamento", "a obra está ligada a outro orçamento (" + Ea.orcamentoId + "); este painel mede sobre o " + Ia + " — o número do Portal usa os preços do orçamento ligado à obra.");
}
var Ka = Ga, La = ta.plano || null;
Ba.plano = { fonte: "orcamento", id: null, atualizadoEm: null, por: null };
if (La) {
if (typeof La !== "object") return Da("plano-invalido", "o plano de execução passado não é um registro — nada foi comparado.");
if (La.tipo != null && La.tipo !== "plano") return Da("plano-invalido", "o registro passado como plano de execução é do tipo \"" + La.tipo + "\" — passe o registro tipo \"plano\" da obra (ou nenhum).");
if (La.obraId != null && String(La.obraId) !== String(Ea.id)) return Da("plano-invalido", "o plano de execução passado é da obra " + La.obraId + ", não desta (" + Ea.id + ") — nada foi comparado.");
if (!La.cronograma || typeof La.cronograma !== "object") return Da("plano-invalido", "o plano de execução da obra está sem cronograma — inicie o plano de novo a partir do orçamento.");
if (!za || typeof za.orcDaObra !== "function") return Da("modulos", O);
try { Ka = za.orcDaObra(Ga, { plano: La, avanco: ta.avanco || null }, Ea.id); } catch (ic) { Ka = null; }
if (!Ka || Ka.erro || !Ka.cronograma || !h(Ka.etapas).length) {
return Da("plano-invalido", (Ka && Ka.erro) || "não consegui aplicar o plano de execução da obra ao orçamento — abra o cronograma da obra e salve o plano de novo.");
}
Ka.cronograma = JSON.parse(JSON.stringify(Ka.cronograma));
Ba.plano = { fonte: "plano", id: La.id == null ? "" : String(La.id), atualizadoEm: La.atualizadoEm || "", por: La.por || "" };
if (La.orcamentoId != null && La.orcamentoId !== "" && String(La.orcamentoId) !== String(Ga.id)) {
Ca("plano-outro-orcamento", "o plano de execução foi iniciado sobre outro orçamento (" + La.orcamentoId + "); este painel mede sobre o " + Ia + " — valem só as edições das etapas e subetapas que existem nos dois.");
}
var Ma = ga(Ga, La.cronograma, ta && ta.avancoRec);
if (Ma) Ca("plano-orfas", Ma + " edição(ões) do plano de execução apontam para etapas ou subetapas que não existem neste orçamento — não entram na conta.");
}
var Na = null;
if (h(ta.bases).length) {
if (!za || typeof za.ativa !== "function") return Da("modulos", O);
Na = za.ativa(h(ta.bases), Ea.id);
}
if (Na) {
var Oa = h(ta.bases).filter(function (ic) { return !!ic && ic.tipo === "base" && String(ic.obraId) === String(Ea.id) && ic.versao === Na.versao && ic.id !== Na.id; });
if (Oa.length) {
Ca("bases-gemeas", "outra linha de base v" + Na.versao + " foi congelada ao mesmo tempo em outro aparelho (" + p(n(Oa[0].criadaEm)) + (Oa[0].por ? ", por " + Oa[0].por : "") +
(Oa[0].motivo ? " — " + Oa[0].motivo : "") + "). Vale a de " + p(n(Na.criadaEm)) + (Na.por ? ", por " + Na.por : "") + (Na.motivo ? " — " + Na.motivo : "") +
", a mais recente; a outra fica no histórico. Para mudar, reprograme (nova base).");
}
var Pa = ca(Na, Ga, ta.orcamentos);
if (!Pa.ok) {
Ba.baseAlheia = { id: Na.id, versao: Na.versao, orcamentoId: Pa.orcamentoId, orcNumero: Pa.orcNumero };
Ca("base-outro-orcamento", "a linha de base v" + Na.versao + " foi congelada sobre o orçamento " + (Pa.orcNumero || Pa.orcamentoId) + ", e a obra agora mede pelo " + Ia +
", que não é revisão dele — as etapas não são as mesmas, então o previsto, a situação e o IDP contra essa base não valem e não aparecem. Reprograme (nova base) a partir do plano atual.");
Na = null;
}
}
if (Na) Ba.base = { id: Na.id, versao: Na.versao, criadaEm: Na.criadaEm || "", por: Na.por || "", motivo: Na.motivo || "",
dataInicio: Na.cal ? Na.cal.dataInicio : "", dataFim: Na.dataFim || "", totalDias: Na.totalDias };
var Qa = Ka.cronograma || {}, Ra = (Qa.params && typeof Qa.params === "object") ? Qa.params : {};
var Sa = n(Ea.inicio), Ta = n(Ra.dataInicio);
var Ua = Na && Na.cal ? n(Na.cal.pedido || Na.cal.dataInicio) : "";
var Va = Sa || Ua || Ta;
var Wa = Sa ? "obra" : (Ua ? "base" : (Ta ? Ba.plano.fonte : ""));
Ba.ancora = Va ? { data: Va, fonte: Wa } : null;
var Xa = Ba.plano.fonte === "plano" ? "o plano de execução" : "a proposta";
if (Ea.inicio != null && Ea.inicio !== "" && !Sa) Ca("inicio-invalido", "a data de início da obra (" + Ea.inicio + ") não é uma data válida — corrija o cadastro da obra.");
if (Sa && Ta && Sa !== Ta) Ca("inicio-diverge", "Início: obra " + p(Sa) + " (" + Xa + " dizia " + p(Ta) + ") — o planejamento conta a partir do início da obra.");
if (!Sa && Va) {
Ca("obra-sem-inicio", "a obra não tem data de início — o planejamento usou a data " + (Wa === "base" ? "da linha de base" : (Wa === "plano" ? "do plano de execução" : "do orçamento")) +
" (" + p(Va) + "). Informe o início da obra: é dele que a linha de base congela.");
}
if (!Va) Ca("sem-inicio", "sem data de início — não dá para dizer se está atrasada. Informe o início da obra (ou o início no cronograma do orçamento); os três percentuais abaixo não dependem dela.");
var Ya = null;
try { Ya = typeof xa.calcular === "function" ? xa.calcular(Ga) : null; } catch (ic) { Ya = null; }
var Za = null;
if (Va) {
Za = ua.estimar(Ka, { dataInicio: Va }, { eap: true, calc: Ya, valores: Ja });
if (Za && Za.exec && Za.exec.erro) Ca("arvore", Za.exec.erro);
}
var _a = h(ta.rdos).filter(function (ic) { return !!ic && String(ic.obraId) === String(Ea.id); });
var $a = _a.filter(function (ic) { return wa.podeIrAoPortal(ic); });
var ab = "";
$a.forEach(function (ic) { var jc = n(ic.data); if (jc > ab) ab = jc; });
var bb = _a.length - $a.length;
var cb = (ta.avanco && typeof ta.avanco === "object") ? n(ta.avanco.corte) : "";
var db = "", eb;
if (ta.dataCorte != null && ta.dataCorte !== "") {
db = n(ta.dataCorte);
if (!db) return Da("corte-invalido", "data de corte inválida (" + ta.dataCorte + ") — escolha uma data no calendário.");
eb = "informada";
if (db > Aa) Ca("corte-futuro", "a data de corte (" + p(db) + ") é depois de hoje (" + p(Aa) + ") — o executado só tem o que foi lançado até agora.");
} else if (cb) {
db = cb; eb = "avanco";
} else if (ab) { db = ab; eb = "ultimoDiario"; }
else { db = Aa; eb = "hoje"; }
Ba.dataCorte = db; Ba.fonteCorte = eb;
if (cb && db !== cb) {
Ba.avancoCorteDiferente = { avanco: cb, corte: db };
Ca("avanco-corte", "o avanço lançado vale até " + p(cb) + "; nesta data de corte (" + p(db) +
") o previsto × realizado usa só os diários. Volte para " + p(cb) + ", ou atualize o avanço para " + p(db) + ".");
}
if (!$a.length) {
Ca("sem-diarios", "nenhum diário desta obra foi ao Portal ainda" + (bb ? " (" + bb + " em rascunho ou aguardando aprovação não contam)" : "") +
" — o executado sai só dos diários publicados; sem eles, tudo aparece como não iniciado. Publique os diários da obra.");
} else if (bb) {
Ca("diarios-fora", bb + " diário(s) desta obra ainda não foram ao Portal (rascunho ou aguardando aprovação) — não contam em nenhum dos números.");
}
var fb;
if (Na) {
fb = h(Na.opcionaisIncluidos).slice();
if (ta.opcionaisIncluidos != null && !U(ta.opcionaisIncluidos, fb)) {
Ca("opcionais-base", "com linha de base, valem as etapas opcionais escolhidas ao congelá-la (" + (fb.length ? ha(Ga, fb) : "nenhuma") + ") — para mudar, reprograme (nova versão da linha de base).");
}
} else fb = h(ta.opcionaisIncluidos).slice();
var gb = va.porServico($a, Ea.id, { ate: db, precos: ea(Ga, ta.atividadesDaObra, ya, Ea.id) });
var hb = sa.realizadoPorNo(Ga, gb, { valores: Ja, dataCorte: db, opcionaisIncluidos: fb, calc: Ya });
if (!hb || hb.erro) return Da("sem-realizado", (hb && hb.erro) || "não consegui apurar o realizado da obra.");
var ib = Ba.kpis;
ib.executadoOrcamento = { pct: hb.obra.pct, base: hb.obra.base, rotulo: L, itens: hb.obra.itens, itensSemPeso: hb.obra.itensSemPeso };
var jb = va.pctObra(gb), kb = fa(ya, Ea, jb, ta.medicoes);
ib.portal = { pct: kb.pct, fonte: kb.fonte, base: jb.base, pctDiarios: jb.pct, ate: db,
servicos: typeof jb.itens === "number" ? jb.itens : null, doOrcamento: hb.obra.itens,
rotulo: kb.fonte === "diario" ? M : (kb.fonte === "manual" ? "no Portal do cliente (percentual gravado à mão no cadastro da obra)" :
"no Portal do cliente (acumulado das medições aprovadas — os diários não têm serviço com quantidade lançado)") };
if (kb.fonte === "manual") {
Ca("portal-manual", "o Portal do cliente mostra " + s(kb.pct) + "% porque o cadastro da obra tem um percentual gravado à mão — pelos diários publicados seriam " +
(jb.pct == null ? "—" : s(jb.pct) + "%") + ". Esse campo não tem tela de edição nesta versão; para o Portal voltar a seguir os diários, fale com o suporte.");
}
if (kb.fonte !== "diario" && eb === "informada") Ca("portal-corte", "o número do Portal vem " + (kb.fonte === "manual" ? "do percentual gravado à mão" : "das medições") + " e não tem data de corte — é o de hoje.");
var lb = aa(ya, Ea.id, ta.medicoes);
ib.medido = { pct: lb.pct, rotulo: N, emValor: lb.emValor, boletins: lb.boletins, depoisDoCorte: 0 };
if (lb.pct === null) Ca("medido-valor", "os boletins aprovados desta obra foram medidos em R$ (R$ " + u(lb.emValor) + "), sem percentual — não dá para dizer quanto da obra isso é.");
if (eb === "informada") {
ib.medido.depoisDoCorte = h(ta.medicoes).filter(function (ic) {
return !!ic && ic.obraId === Ea.id && (ic.status === "aprovada" || ic.status === "paga") && n(ic.data) > db;
}).length;
Ca("medido-corte", "o medido por boletins não foi cortado na data — é o acumulado aprovado até hoje" +
(ib.medido.depoisDoCorte ? " (inclui " + ib.medido.depoisDoCorte + " boletim(ns) com data depois de " + p(db) + ")." : "."));
}
var mb = null;
if (Za) {
mb = sa.confrontoPorNo(Na || null, Za, hb, { dataCorte: db, hoje: Aa, ultimoDiario: ab || null,
avanco: (cb && db === cb) ? ta.avanco : null, numeroB: ta.numeroB || null });
if (mb && mb.erro) { Ca("confronto", mb.erro); mb = null; }
}
if (mb && mb.totais) {
var nb = mb.totais;
ib.previstoNaData = nb.previstoPct == null ? null : { pct: nb.previstoPct, fonte: Na ? "base" : Ba.plano.fonte, realPct: nb.realPct,
rotulo: Na ? "Previsto na data (linha de base v" + Na.versao + ")" : "Previsto na data (plano atual — ainda sem linha de base)" };
if (mb.avanco && mb.avanco.nos > 0 && nb.realPct > 0 && ib.portal && ib.portal.fonte === "medicao" && !(ib.portal.pct > 0)) {
var ob = {};
h(ta.medicoes).forEach(function (ic) { if (ic && ic.obraId === Ea.id && g(da, ic.status)) ob[ic.id] = true; });
var pb = mb.avanco.porId || {}, qb = false, rb;
for (rb in pb) if (g(pb, rb) && pb[rb].origem === "medicao" && pb[rb].lastro && !g(ob, pb[rb].lastro)) qb = true;
if (qb || (ta.medcc && h(ta.medcc.semLastro).length)) {
ib.portalRetido = true;
Ca("portal-avanco-sem-lastro", "o Portal do cliente não recebeu este avanço porque há tarefa lançada por um boletim que deixou de contar. Ele segue com a última publicação: resolva em [Rever] no cronograma da obra.");
} else if (va.pctObra(va.porServico($a, Ea.id, { precos: ea(Ga, ta.atividadesDaObra, ya, Ea.id) })).pct === null) {
ib.portal = { pct: nb.realPct, fonte: "cronograma", base: "plano", pctDiarios: ib.portal.pctDiarios, ate: mb.avanco.corte || ib.portal.ate,
servicos: ib.portal.servicos, doOrcamento: ib.portal.doOrcamento,
rotulo: "no Portal do cliente (avanço lançado no cronograma, pesado pelo valor de cada etapa)" };
Ba.avisos = Ba.avisos.filter(function (ic) { return !ic || ic.tipo !== "portal-corte"; });
}
}
if (Na && nb.IDP != null) ib.idp = { valor: nb.IDP, vp: nb.VP, va: nb.VA, rotulo: nb.idpRotulo };
ib.situacao = (nb.realPct == null || nb.previstoPct == null) ? null : K(nb.previstoPct, nb.realPct, mb.toleranciaPP);
ib.situacaoContra = Na ? "linha de base v" + Na.versao : "plano atual (sem linha de base)";
if (nb.realPct != null && hb.obra.pct != null && Math.abs(nb.realPct - hb.obra.pct) >= 0.5) {
var sb = [], tb = { medicao: 0, diario: 0, digitado: 0 }, ub;
h(mb.nos).forEach(function (ic) {
if (!ic || !ic.avanco) return;
var jc = ic.avanco.origem === "medicao" ? "medicao" : (ic.avanco.origem === "diario" ? "diario" : "digitado");
tb[jc]++;
});
var vb = { medicao: "de medição aprovada", diario: "puxadas dos diários", digitado: "digitadas no planejamento" };
for (ub in tb) if (g(tb, ub) && tb[ub] > 0) sb.push(tb[ub] + " " + vb[ub]);
Ca("regua-da-comparacao", "o previsto e a situação comparam o executado pesado pelo valor de cada subetapa" + (Na ? " na linha de base v" + Na.versao : "") +
" (" + s(nb.realPct) + "%); o executado de cima pesa cada serviço pelo valor de hoje (" + s(hb.obra.pct) + "%" +
(hb.obra.base === "simples" ? ", em média simples — menos de 60% dos serviços têm valor" : "") + ")." +
(sb.length ? " Do lado do lançado entram " + sb.join(", ") + "." : ""));
}
if (Na) {
var wb = y(Na);
if (wb) {
if (hb.obra.fimReal) ib.desvioTerminoDias = z(wb, hb.obra.fimReal, Na.totalDias) - Math.max(0, Na.totalDias - 1);
else if (Za && Za.dataFim) ib.desvioTerminoDias = z(wb, m(Za.dataFim), Na.totalDias) - Na.totalDias;
}
}
}
if (Za && Za.dataFim) {
var xb = { data: m(Za.dataFim), diasUteis: Za.totalDias, fonte: "rede",
comAvanco: !!(cb && db === cb && mb && mb.avanco), corte: cb || null,
base: null, desvioDU: null };
if (Na && Na.dataFim) {
xb.base = { data: n(Na.dataFim), versao: Na.versao, diasUteis: Na.totalDias };
var yb = y(Na);
if (yb) {
var zb = z(yb, xb.data, Na.totalDias);
if (zb != null) xb.desvioDU = zb - (Na.totalDias - 1);
}
}
ib.previsaoTermino = xb;
}
var Ab = n(Ea.termino), Bb = "", Cb = "";
if (Na && Na.dataFim) { Bb = n(Na.dataFim); Cb = "a linha de base v" + Na.versao; }
else if (Za && Za.dataFim) { Bb = m(Za.dataFim); Cb = Ba.plano.fonte === "plano" ? "o plano de execução" : "o cronograma do orçamento"; }
if (Ab && Bb && Ab !== Bb) {
var Db = null, Eb = Na ? y(Na) : null;
if (Eb) {
var Fb = z(Eb, Bb, Na.totalDias), Gb = z(Eb, Ab, Na.totalDias);
if (Fb != null && Gb != null && Gb >= 0) Db = Fb - Gb;
} else if (Za && typeof ua.diaUtilDoCorte === "function") {
var Hb = ua.diaUtilDoCorte(Za, Bb), Ib = ua.diaUtilDoCorte(Za, Ab);
if (Hb != null && Ib != null) Db = Hb - Ib;
}
Ba.termino = { obra: Ab, ref: Bb, fonte: Cb, diasUteis: Db };
Ca("termino-diverge", "Término: cadastro da obra " + p(Ab) + "; " + Cb + " termina em " + p(Bb) +
(Db ? " (" + Math.abs(Db) + " dia(s) útil(eis) " + (Db > 0 ? "depois" : "antes") + ")" : "") +
" — a ficha da obra (Resumo) usa o do cadastro. Confira o prazo combinado; para o cadastro passar a ter o da linha de base, marque isso ao congelar ou reprogramar.");
}
if (ta.orcamentos && String(Ea.orcamentoId || "") === String(Ga.id)) {
var Jb = {}, Kb = [], Lb = [String(Ga.id)], Mb = 0;
h(ta.orcamentos).forEach(function (ic) { if (ic && ic.revisaoDe) (Jb[String(ic.revisaoDe)] = Jb[String(ic.revisaoDe)] || []).push(ic); });
while (Lb.length && Mb++ < 500) { h(Jb[Lb.shift()]).forEach(function (ic) { Kb.push(String(ic.numero || ic.id)); Lb.push(String(ic.id)); }); }
if (Kb.length) Ca("revisao-mais-nova", "o orçamento " + Ia + " tem revisão mais nova (" + Kb.slice(0, 3).join(", ") + (Kb.length > 3 ? " e mais " + (Kb.length - 3) : "") +
") — a obra planeja e mede pelo " + Ia + ", que é o ligado a ela. Para medir pela revisão, abra-a na aba Cronograma e use [Passar a obra para esta revisão] (a passagem é recusada enquanto houver boletim feito sobre o " + Ia + ").");
}
var Nb = (ta.medcc && typeof ta.medcc === "object" && !Array.isArray(ta.medcc)) ? ta.medcc : null;
if (Nb) {
var Ob = function (ic) { return String(ic.numero || ic.bNumero || ic.b || ic.id || ""); };
if (Nb.sugerir) {
Ca("medicao-sugere", Nb.sugerir + " tarefa(s) sem lançamento nos diários têm número nos boletins aprovados" +
(Nb.corte ? " até " + p(Nb.corte) : "") + " — o cronograma da obra oferece [Puxar das medições]. Nada é lançado sozinho aqui.");
}
if (h(Nb.aprovadaSemLancar).length) {
Ca("medicao-aprovada-sem-lancar", "a(s) medição(ões) " + h(Nb.aprovadaSemLancar).map(Ob).join(", ") +
" foram aprovadas com “usar no avanço” e o avanço da obra ainda não tem estes números — use [Puxar das medições] no cronograma da obra.");
}
if (h(Nb.semLastro).length) {
Ca("medicao-sem-lastro", h(Nb.semLastro).length + " tarefa(s) têm avanço lançado por um boletim que deixou de contar (reaberto, rejeitado ou excluído). " +
"Nada foi mudado no avanço: use [Rever] no cronograma da obra para decidir tarefa a tarefa.");
}
if (h(Nb.diarioChegou).length) {
Ca("medicao-diario-chegou", h(Nb.diarioChegou).length + " tarefa(s) lançadas pela medição passaram a ter lançamento nos diários — " +
"o diário mede o que foi feito, e o cronograma da obra oferece [Usar o diário] ou [Manter a medição].");
}
if (Nb.diarioIlegivel) {
Ca("medicao-diario-ilegivel", "não consegui ler os diários desta obra: " + Nb.diarioIlegivel +
" tarefa(s) da medição ficaram como estão. Nada foi lançado e nada foi apagado.");
}
if (h(Nb.pendenteCorte).length) {
Ca("medicao-pendente-corte", h(Nb.pendenteCorte).length + " boletim(ns) aprovado(s) são de depois da data de corte do avanço" +
(Nb.corte ? " (" + p(Nb.corte) + ")" : "") + " e não entram nesta conta — o canal da medição nunca move o corte. " +
"Para incluí-los, use [Atualizar avanço] e escolha a data.");
}
}
if (mb) Ba.nos = mb.nos.map(ia);
else {
Ba.nos = hb.ordem.filter(function (ic) { return hb.porNo[ic].tipo !== "servico"; }).map(function (ic) {
var jc = hb.porNo[ic];
return ia({ id: jc.id, tipo: jc.tipo === "etapa" ? "etapa" : "folha", etapaId: jc.etapaId, numero: jc.numero, nome: jc.nome,
folha: jc.tipo !== "etapa" || jc.papel === "folha", valor: jc.valor, base: null, atual: null, real: { ini: jc.inicioReal, fim: jc.fimReal },
previstoPct: null, realPct: jc.pct, desvioPP: null, desvioTerminoDias: null, situacao: null, opcionalFora: !!jc.foraDoTotal });
});
}
if (Za && Array.isArray(Za.atividades)) {
var Pb = {};
Za.atividades.forEach(function (ic) { if (ic && ic.id != null && ic.nome != null) Pb[ic.id] = String(ic.nome); });
Ba.nos.forEach(function (ic) { if (g(Pb, ic.id) && Pb[ic.id] !== ic.nome) { ic.nomeBase = ic.nome; ic.nome = Pb[ic.id]; } });
}
Ba.atencao = Ba.nos.map(function (ic, jc) { return { n: ic, i: jc }; }).filter(function (ic) {
return ic.n.folha && ic.n.desvioPP != null && (ic.n.situacao === "atrasada" || ic.n.situacao === "atrasada (não iniciada)");
}).sort(function (ic, jc) { return (ic.n.desvioPP - jc.n.desvioPP) || (i(jc.n.valor) - i(ic.n.valor)) || (ic.i - jc.i); }).slice(0, 5).map(function (ic) {
var jc = ic.n;
return { id: jc.id, numero: jc.numero, nome: jc.nome, previstoPct: jc.previstoPct, realPct: jc.realPct, desvioPP: jc.desvioPP,
situacao: jc.situacao, valor: jc.valor, desvioTerminoDias: jc.desvioTerminoDias };
});
var Qb = Ba.foraDaConta;
Qb.naoApropriadas = hb.naoApropriadas; Qb.semQuantidade = hb.semQuantidade;
Qb.opcionaisFora = hb.opcionaisFora.map(function (ic) {
var jc = hb.porNo[ic];
return { id: ic, numero: jc.numero, nome: jc.nome, valor: j(i(jc.valor)),
msg: Na ? "opcional não incluída na linha de base v" + Na.versao + " — fora do avanço, do previsto e do IDP." : "opcional não incluída — fora do avanço (a proposta imprime opcional fora do total)." };
});
if (mb && Na) {
var Rb = 0;
Qb.escopoForaDaBase = mb.foraDaBase.filter(function (ic) { return !/^opcional/.test(ic.motivo); });
Qb.escopoForaDaBase.forEach(function (ic) { Rb += i(ic.valor); });
Qb.valorForaDaBase = j(Rb);
Qb.msgForaDaBase = Qb.escopoForaDaBase.length ? "escopo fora da linha de base (R$ " + u(j(Rb)) + ") — não entra no IDP." : null;
Qb.sumiramDoAtual = mb.sumiramDoAtual; Qb.reagrupadas = mb.reagrupadas;
}
if (mb) mb.avisos.forEach(function (ic) { Ba.avisos.push(ic); });
var Sb = Na ? h(Na.curva) : [], Tb = [];
if (Za && Array.isArray(Za.atividades)) {
var Ub = {}, Vb = {}, Wb;
hb.opcionaisFora.forEach(function (ic) { Vb[ic] = true; });
for (Wb in Ja.porId) if (g(Ja.porId, Wb)) Ub[Wb] = Ja.porId[Wb];
Za.atividades.forEach(function (ic) { if (g(Vb, ic.etapaId)) Ub[ic.id] = 0; });
var Xb = ua.periodos(Za, { camada: "folha", valores: { ok: true, porId: Ub } });
if (Xb && Xb.erro) Ca("curva", "curva do plano atual indisponível: " + Xb.erro);
else if (Xb) Tb = Xb.lista;
}
var Yb = [];
[Sb, Tb, hb.serieMes].forEach(function (ic) {
h(ic).forEach(function (jc) { var kc = Q(jc); if (/^\d{4}-\d{2}$/.test(kc)) Yb.push(kc); });
});
if (Yb.length) {
Yb.sort();
var Zb = T(Yb[0], Yb[Yb.length - 1]), _b = Zb.map(R);
Ba.curva.eixo = Zb; Ba.curva.rotulos = _b;
Ba.curva.base = Na ? V(Sb, Zb) : [];
Ba.curva.atual = V(Tb, Zb);
var $b = ua.confronto({ lista: Zb.map(function (ic, jc) { return { ano: +ic.slice(0, 4), mes: +ic.slice(5, 7) - 1, rotulo: _b[jc], acumPct: 0 }; }) }, hb.serieMes);
var ac = $b ? $b.linhas.map(function (ic) { return ic.realizado; }) : [], bc = -1, cc;
for (cc = 0; cc < ac.length; cc++) if (ac[cc] != null) bc = cc;
Ba.curva.executado = ac.slice(0, bc + 1).map(function (ic) { return ic == null ? 0 : ic; });
}
Ba.curva.fonteBase = Na ? "linha de base v" + Na.versao : null;
Ba.curva.fonteAtual = Ba.plano.fonte === "plano" ? "plano de execução da obra" : "cronograma do orçamento";
var dc = null;
if (typeof va.previsao === "function") {
dc = va.previsao({ periodos: h(hb.serieSemana), base: hb.obra.base, pct: hb.obra.pct },
{ pct: hb.obra.pct, termino: Bb || "" });
}
var ec = X(dc, Ba.curva.eixo, Ba.curva.executado);
Ba.curva.projetado = ec.projetado;
Ba.curva.projecao = ec.projecao;
Ba.curva.projecaoMotivo = ec.motivo;
if (!ec.projetado) {
if ($a.length) {
Ca("sem-projecao", "Curva projetada indisponível: " + ec.motivo +
" A projeção sai do ritmo medido nos diários publicados — nunca de uma reta desenhada por cima do plano.");
}
} else {
var fc = ec.projecao;
if (fc.mesesAlemDoEixo) {
Ca("projecao-alem", "No ritmo medido (" + fc.ritmoTexto + "% por semana), a obra termina em " + p(fc.dataProvavel) +
" — " + fc.mesesAlemDoEixo + " mês(es) além do último mês do plano desenhado.");
}
if (fc.terminoReferencia && fc.desvioDias != null && Math.abs(fc.desvioDias) > 7) {
Ca("projecao-desvio", "Término provável pelo ritmo medido: " + p(fc.dataProvavel) + "; " + (Cb || "a referência") + " termina em " + p(fc.terminoReferencia) +
" (" + Math.abs(fc.desvioDias) + " dia(s) corridos " + (fc.desvioDias > 0 ? "depois" : "antes") + "). Faixa: " +
p(fc.dataOtimista) + " (otimista) a " + p(fc.dataPessimista) + " (pessimista).");
}
}
if (mb) {
var gc = ta.custoEtapa;
if (gc != null && (typeof gc !== "object" || !Array.isArray(gc.linhas))) {
Ca("custo-formato", "o custo real da obra veio num formato que não é o de CustoEtapa.consolidar — o CR, o IDC e a ENT não saíram.");
gc = null;
}
ib.evm = $(mb, gc || null, { comBase: !!Na, ate: ta.custoEtapaAte, dataCorte: db });
var hc = ib.evm;
if (Na && hc.idcMotivo) Ca("sem-idc", "IDC e ENT indisponíveis: " + hc.idcMotivo);
if (hc.cr > 0) {
if (!hc.ate) Ca("custo-corte", "o Custo Real não foi cortado na data: é o acumulado das despesas da obra até hoje, enquanto o previsto e o executado acima param em " + p(db) + ".");
else if (hc.ate !== db) Ca("custo-corte", "o Custo Real foi apurado até " + p(hc.ate) + " e o previsto × executado até " + p(db) + " — as duas metades não estão na mesma data.");
if (hc.cobertura && hc.cobertura.pctApropriado != null && !hc.cobertura.suficiente) {
Ca("custo-cobertura", "Só " + s(hc.cobertura.pctApropriado) + "% do gasto desta obra está apropriado em etapa (o mínimo para uma leitura por etapa é " + Y +
"%). O CR, o IDC e a ENT acima valem para a obra INTEIRA — todo o gasto entra no Custo Real —, mas o custo por etapa não: as etapas aparecem com mais saldo do que têm." +
(hc.avisosCusto.length ? " " + hc.avisosCusto.join(" ") : ""));
}
}
}
if (Za && Array.isArray(Za.extras) && Za.extras.length) {
Ba.extras = Za.extras.map(function (ic) {
return { id: ic.id, numero: ic.numero == null ? "" : String(ic.numero), nome: String(ic.nome == null ? "" : ic.nome),
inicio: ic.dataInicio ? m(ic.dataInicio) : null, fim: ic.dataFim ? m(ic.dataFim) : null,
marco: !!ic.marco, folga: ic.folga == null ? null : ic.folga, resp: ic.resp == null ? null : String(ic.resp) };
});
Ba.extrasMsg = Ba.extras.length + " marco(s) e tarefa(s) sem preço seguram datas do plano e ficam FORA do previsto × realizado e da curva S (não têm valor de venda).";
}
Ba.estado = !Va ? "sem-inicio" : (!$a.length ? "sem-diarios" : "ok");
return Ba;
}
function la(ta, ua) {
var va = ta && typeof ta === "object" && !Array.isArray(ta) ? ta[ua] : null;
return (va && typeof va === "object" && !Array.isArray(va)) ? va : null;
}
function ma(ta) { return String(ta == null ? "" : ta).replace(/\s+/g, " ").trim(); }
function na(ta) { return ta.length > G ? ta.slice(0, G - 1) + "…" : ta; }
function oa(ta, ua) {
var va = ma(ua), wa = ma(ta);
if (!va || !wa) return false;
return wa === va || wa === na(va);
}
function pa(ta, ua) {
ua = ua || {};
var va = ua.regua === "1281";
var wa = { mexeu: false, total: 0, guardados: 0, encurtados: 0, semTexto: 0, removidos: 0, msg: null };
if (!va) { wa.marcados = 0; wa.soNoPlano = 0; wa.perdidos = 0; wa.semOrigem = 0; wa.mRemovidos = 0; }
if (!ta || typeof ta !== "object" || Array.isArray(ta)) return wa;
var xa = (!va && ua.cronOrc && typeof ua.cronOrc === "object" && !Array.isArray(ua.cronOrc)) ? ua.cronOrc : null;
var ya = !va && !!ua.soMarca && !!xa;
function za(Ja, Ka) {
if (!xa) return null;
var La, Ma;
if (Ja === "etapa") { La = la(xa, "iaMotivos"); return La && typeof La[Ka] === "string" ? La[Ka] : null; }
if (Ja === "sub") { var Na = la(xa, "sub"); La = Na ? la(Na, "iaMotivos") : null; return La && typeof La[Ka] === "string" ? La[Ka] : null; }
var Oa = la(xa, "exec"), Pa = Oa ? la(Oa, "anterior") : null;
Ma = Pa && g(Pa, Ka) ? Pa[Ka] : null;
if (Ma && typeof Ma === "object" && typeof Ma.ia === "string") return Ma.ia;
La = la(xa, "iaMotivos");
return La && typeof La[Ka] === "string" ? La[Ka] : null;
}
var Aa = la(ta, "iaMotivos");
var Ba = la(ta, "sub"), Ca = Ba ? la(Ba, "iaMotivos") : null;
var Da = la(ta, "exec"), Ea = Da ? la(Da, "anterior") : null;
if (!va && ua.semOrigem) {
if (g(ta, "iaProv")) { delete ta.iaProv; wa.semOrigem++; wa.mexeu = true; }
if (Ba && g(Ba, "iaProv")) { delete Ba.iaProv; wa.semOrigem++; wa.mexeu = true; }
}
if (ya) {
if (Aa) Object.keys(Aa).forEach(function (Ja) {
var Ka = Aa[Ja];
if (typeof Ka !== "string" || !ma(Ka) || ma(Ka) === I) return;
if (oa(Ka, za("etapa", Ja))) { Aa[Ja] = I; wa.marcados++; wa.mexeu = true; }
});
if (Ca) Object.keys(Ca).forEach(function (Ja) {
var Ka = Ca[Ja];
if (typeof Ka !== "string" || !ma(Ka)) return;
if (oa(Ka, za("sub", Ja))) { delete Ca[Ja]; wa.marcados++; wa.mexeu = true; }
});
if (Ea) Object.keys(Ea).forEach(function (Ja) {
var Ka = Ea[Ja];
if (!Ka || typeof Ka !== "object" || Array.isArray(Ka) || typeof Ka.ia !== "string" || !ma(Ka.ia) || ma(Ka.ia) === I) return;
if (oa(Ka.ia, za("anterior", Ja))) { Ka.ia = I; wa.marcados++; wa.mexeu = true; }
});
}
function Fa(Ja, Ka, La, Ma) {
if (typeof Ja[Ka] !== "string") return;
var Na = ma(Ja[Ka]);
if (!Na) { delete Ja[Ka]; wa.mexeu = true; return; }
wa.total++;
var Oa = Na === I;
var Pa = !va && !!xa && !Oa && !oa(Na, za(Ma, Ka));
if (wa.guardados < H) {
wa.guardados++;
if (Na.length > G) { Na = na(Na); wa.encurtados++; }
if (Na !== Ja[Ka]) { Ja[Ka] = Na; wa.mexeu = true; }
if (Pa) wa.soNoPlano++;
return;
}
if (Pa) wa.perdidos++;
if (La) {
if (Ja[Ka] !== I) { Ja[Ka] = I; wa.semTexto++; wa.mexeu = true; }
} else { delete Ja[Ka]; wa.removidos++; wa.mexeu = true; }
}
if (Aa) Object.keys(Aa).forEach(function (Ja) { Fa(Aa, Ja, true, "etapa"); });
if (Ca) Object.keys(Ca).forEach(function (Ja) { Fa(Ca, Ja, false, "sub"); });
if (Ea) Object.keys(Ea).forEach(function (Ja) {
var Ka = Ea[Ja];
if (Ka && typeof Ka === "object" && !Array.isArray(Ka) && Ka.ia != null) Fa(Ka, "ia", true, "anterior");
});
if (!va) {
[la(ta, "iaProv"), Ba ? la(Ba, "iaProv") : null].forEach(function (Ja) {
if (!Ja) return;
Object.keys(Ja).forEach(function (Ka) {
var La = Ja[Ka];
if (La && typeof La === "object" && !Array.isArray(La) && g(La, "m")) { delete La.m; wa.mRemovidos++; wa.mexeu = true; }
});
});
}
if (va) {
if (wa.encurtados || wa.semTexto || wa.removidos) {
var Ga = [];
if (wa.encurtados) Ga.push(wa.encurtados + " motivo(s) encurtado(s) em " + G + " caracteres");
if (wa.semTexto) Ga.push(wa.semTexto + " etapa(s) ficaram com a marca da IA sem o texto");
if (wa.removidos) Ga.push(wa.removidos + " motivo(s) de subetapa saíram");
wa.msg = "O plano de execução guarda no máximo " + H + " motivos da IA (o planejamento de todas as obras da empresa sincroniza num documento só de 1 MiB, e sem espaço não dá para congelar linha de base): " +
Ga.join("; ") + ". As durações, as dependências e a marca de quem definiu cada prazo continuam inteiras, e o texto completo segue no orçamento.";
}
return wa;
}
var Ha = [];
if (wa.marcados) Ha.push(wa.marcados + " texto(s) da IA iguais aos do orçamento ficaram só lá (a tela continua mostrando cada um, com a origem)");
if (wa.encurtados) Ha.push(wa.encurtados + " motivo(s) encurtado(s) em " + G + " caracteres");
if (wa.semTexto) Ha.push(wa.semTexto + " etapa(s) além do " + H + "º texto ficaram com a marca da IA sem o texto");
if (wa.removidos) Ha.push(wa.removidos + " motivo(s) de subetapa além do " + H + "º saíram");
if (wa.semOrigem) Ha.push("a origem das ligações e equipes definidas pela IA não fica mais no plano (o orçamento guarda a dele)");
if (wa.mRemovidos) Ha.push(wa.mRemovidos + " justificativa(s) da IA para ligações e equipes não ficam no plano (nenhuma tela as mostra)");
if (Ha.length) {
var Ia = "";
if (wa.semTexto || wa.removidos) {
if (!xa) Ia = " O texto dos motivos que vieram do orçamento continua nele; o que a IA escreveu só neste plano, além do " + H + "º, não fica guardado.";
else if (wa.perdidos) Ia = " " + wa.perdidos + " desses texto(s) existiam só neste plano (não estão no orçamento) e saíram.";
else Ia = " O texto completo desses motivos segue no orçamento.";
}
wa.msg = "O plano de execução guarda no máximo " + H + " motivos da IA (o planejamento de todas as obras da empresa sincroniza num documento só de 1 MiB, e sem espaço não dá para congelar linha de base): " +
Ha.join("; ") + ". As durações, as dependências e a marca de quem definiu cada prazo continuam inteiras." + Ia;
}
return wa;
}
function qa(ta, ua, va) {
var wa = ua === "sub" ? la(ta, "sub") : ta;
var xa = wa ? la(wa, "duracoes") : null, ya = wa ? la(wa, ua === "sub" ? "agente" : "duracoesAgente") : null;
var za = xa && g(xa, va) ? xa[va] : null, Aa = ya && g(ya, va) ? ya[va] : null;
var Ba = la(ta, "mat"), Ca = Ba ? la(Ba, ua === "sub" ? "folhas" : "etapas") : null, Da = Ca && g(Ca, va) ? Ca[va] : null;
if (Da && typeof Da === "object" && !Array.isArray(Da) && g(Da, "s") && Da.s !== "m" && za === Da.s && Aa == null) {
return { d: g(Da, "d") ? Da.d : null, a: g(Da, "a") ? Da.a : (g(Da, "d") ? "usuario" : null) };
}
return { d: za, a: Aa == null && za != null ? "usuario" : Aa };
}
function ra(ta, ua, va, wa) {
var xa = (va === "sub" || va === "subetapa" || va === "folha") ? "sub" : (va === "anterior" ? "anterior" : "etapa");
function ya(Va) { return { texto: null, fonte: null, motivo: Va }; }
if (!ta || typeof ta !== "object" || wa == null) return ya("sem-texto");
var za = null, Aa = false, Ba = null;
if (xa === "etapa") {
var Ca = la(ta, "iaMotivos");
if (Ca && typeof Ca[wa] === "string") za = Ca[wa];
} else if (xa === "sub") {
var Da = la(ta, "sub"), Ea = Da ? la(Da, "iaMotivos") : null;
if (Ea && typeof Ea[wa] === "string") za = Ea[wa];
else if (qa(ta, "sub", wa).a === "ia") Aa = true;
} else {
var Fa = la(ta, "exec"), Ga = Fa ? la(Fa, "anterior") : null;
Ba = Ga && g(Ga, wa) && Ga[wa] && typeof Ga[wa] === "object" && !Array.isArray(Ga[wa]) ? Ga[wa] : null;
if (Ba && typeof Ba.ia === "string") za = Ba.ia;
}
var Ha = za == null ? "" : ma(za);
if (Ha && Ha !== I) return { texto: Ha, fonte: "plano" };
if (Ha === I) Aa = true;
if (!Aa) return ya("sem-texto");
if (!ua || typeof ua !== "object" || Array.isArray(ua)) return ya("orcamento-mudou");
var Ia = null, Ja = false, Ka = null, La = null;
if (xa === "etapa" || xa === "sub") {
var Ma = xa === "sub" ? la(ua, "sub") : ua, Na = Ma ? la(Ma, "iaMotivos") : null;
Ia = Na && typeof Na[wa] === "string" ? Na[wa] : null;
var Oa = qa(ua, xa, wa);
Ja = Oa.a === "ia"; Ka = Oa.d;
La = qa(ta, xa, wa).d;
} else {
var Pa = la(ua, "exec"), Qa = Pa ? la(Pa, "anterior") : null;
var Ra = Qa && g(Qa, wa) && Qa[wa] && typeof Qa[wa] === "object" && !Array.isArray(Qa[wa]) ? Qa[wa] : null;
if (Ra) { Ia = typeof Ra.ia === "string" ? Ra.ia : null; Ja = Ra.agente === "ia"; Ka = Ra.dur != null ? Ra.dur : null; }
else {
var Sa = la(ua, "iaMotivos");
Ia = Sa && typeof Sa[wa] === "string" ? Sa[wa] : null;
var Ta = qa(ua, "etapa", wa);
Ja = Ta.a === "ia"; Ka = Ta.d;
}
La = Ba && Ba.dur != null ? Ba.dur : null;
}
var Ua = Ia == null ? "" : ma(Ia);
if (!Ua || Ua === I || !Ja || Ka == null || La == null || Number(Ka) !== Number(La)) return ya("orcamento-mudou");
return { texto: na(Ua), fonte: "orcamento" };
}
var sa = {
SITUACOES: D,
TETO_BASE: E,
TETO_ENTIDADE: F,
COBERTURA_MIN: Y,
ROTULOS_EVM: Z,
projetarCurva: X,
valorAgregado: $,
MOTIVO_MAX: G,
MOTIVOS_MAX: H,
MOTIVO_SEM_TEXTO: I,
cortarMotivos: pa,
textoIA: ra,
mesmoTexto: oa,
bytes: function (ta) { return w(typeof ta === "string" ? ta : JSON.stringify(ta)); },
calendarioDaBase: y,
baseVale: ca,
cadeiaIds: function (ta, ua) { return Object.keys(ba(ta, ua)); },
familiaIds: function (ta, ua) {
var va = ba(ta, ua), wa = {}, xa = {}, ya = [], za, Aa = 0;
h(ua).forEach(function (Ca) {
if (Ca && Ca.id != null && Ca.revisaoDe) (wa[String(Ca.revisaoDe)] = wa[String(Ca.revisaoDe)] || []).push(String(Ca.id));
});
for (za in va) if (g(va, za)) { xa[za] = true; ya.push(za); }
while (ya.length && Aa++ < 5000) {
var Ba = ya.shift();
h(wa[Ba]).forEach(function (Ca) { if (!g(xa, Ca)) { xa[Ca] = true; ya.push(Ca); } });
}
return xa;
},
dataDaBase: function (ta, ua) { var va = y(ta); return va && ua != null ? m(va.dia(ua)) : null; },
previstoLinear: A,
congelarBase: function (ta, ua, va) {
ua = ua || {}; va = va || {};
var wa = d();
if (!wa) return { erro: "motor do cronograma não carregado (js/cronograma.js)." };
if (!ta || !h(ta.etapas).length) return { erro: "orçamento sem etapas — não há plano para congelar." };
if (ta.exec && ta.exec.erro) return { erro: ta.exec.erro };
if (!Array.isArray(ta.atividades)) return { erro: "o cronograma não tem a árvore EAP — calcule com Cronograma.estimar(orc, {dataInicio: início da obra}, {eap: true}) antes de congelar." };
var xa = x(va.valores);
if (xa.erro) return { erro: xa.erro };
var ya = n(va.dataInicio);
if (!ya) return { erro: "informe a data de início da obra — a linha de base congela as datas a partir dela." };
if (!ta.dataInicio || typeof ta.dataInicio.getTime !== "function" || isNaN(ta.dataInicio.getTime())) return { erro: "o cronograma não tem data de início calculada." };
var za = m(ta.dataInicio), Aa = ta.feriados && ta.feriados.ajusteInicio;
if (za !== ya && !(Aa && Aa.de === ya && Aa.para === za)) {
return { erro: "o cronograma foi calculado com início em " + p(za) + ", e a obra começa em " + p(ya) +
" — recalcule com a data da obra antes de congelar (senão a linha de base guardaria as datas da proposta)." };
}
var Ba = ua.obraId == null ? "" : String(ua.obraId);
if (!Ba) return { erro: "linha de base sem obra — ela pertence a uma obra (obraId)." };
var Ca = ua.versao;
if (!(typeof Ca === "number" && Ca >= 1 && Ca % 1 === 0)) return { erro: "versão da linha de base inválida (" + Ca + ") — use 1, 2, 3…" };
var Da = String(ua.motivo == null ? "" : ua.motivo).trim().slice(0, 200);
if (Ca > 1 && !Da) return { erro: "informe o motivo da reprogramação — a versão " + Ca + " substitui a " + (Ca - 1) + " na comparação da obra." };
var Ea = xa.porId, Fa = {}, Ga = [], Ha = [], Ia = {};
h(va.opcionaisIncluidos).forEach(function (Za) { Fa[Za] = true; });
ta.atividades.forEach(function (Za) {
if (Za.tipo !== "etapa" || !Za.opcional) return;
if (g(Fa, Za.id)) Ga.push(Za.id); else { Ha.push(Za.id); Ia[Za.id] = true; }
});
var Ja = [], Ka = {}, La = 0, Ma = 0;
ta.atividades.forEach(function (Za) {
if (Za.tipo !== "etapa" && Za.tipo !== "subetapa" && Za.tipo !== "soltos") return;
if (g(Ia, Za.etapaId)) return;
if (!g(Ea, Za.id)) { Ma++; return; }
var _a = j(i(Ea[Za.id]));
var $a = String(Za.nome == null ? "" : Za.nome).replace(/\s+/g, " ").trim();
if ($a.length > 60) $a = $a.slice(0, 59) + "…";
Ja.push({ id: Za.id, t: Za.tipo === "etapa" ? "e" : "f", e: Za.etapaId, n: String(Za.numero), nm: $a, i: Za.inicio, f: Za.fim, v: _a });
Ka[Za.id] = _a;
if (Za.tipo === "etapa") La += _a;
});
if (Ma) return { erro: Ma + " nó(s) da EAP sem valor de venda — os valores não são deste orçamento. Recalcule Orcamento.valoresEAP(orc) e congele de novo." };
var Na = wa.periodos(ta, { camada: "folha", valores: { ok: true, porId: Ka } });
if (Na.erro) return { erro: Na.erro };
var Oa = Na.lista.map(function (Za) {
return { ano: Za.ano, mes: Za.mes, rotulo: Za.rotulo, chave: Za.ano + "-" + l(Za.mes + 1), valor: j(Za.valor), acumPct: j(Za.acumPct) };
});
var Pa = (ta.params && ta.params.diasUteisSemana) || 5, Qa = new Date(ta.dataFim.getTime());
Qa.setDate(Qa.getDate() + 183);
var Ra = m(Qa), Sa = (ta.feriados && ta.feriados.mapa) || {};
var Ta = Object.keys(Sa).filter(function (Za) {
var _a = o(Za);
return _a && Za >= za && Za <= Ra && wa.diaUtil(_a, Pa, null);
}).sort();
var Ua = { dataInicio: za, diasUteisSemana: Pa, feriados: Ta };
if (ya !== za) Ua.pedido = ya;
var Va = va.agora == null ? new Date() : (typeof va.agora === "number" ? new Date(va.agora) : (typeof va.agora === "string" ? new Date(va.agora) : va.agora));
var Wa = {
id: ua.id ? String(ua.id) : "base_" + Ba + "_v" + Ca,
tipo: "base", obraId: Ba,
orcamentoId: ua.orcamentoId == null ? "" : String(ua.orcamentoId),
orcNumero: ua.orcNumero == null ? "" : String(ua.orcNumero).slice(0, 40),
versao: Ca, motivo: Da,
criadaEm: (Va && !isNaN(Va.getTime())) ? Va.toISOString() : "",
por: ua.por == null ? "" : String(ua.por).slice(0, 60),
cal: Ua, totalDias: ta.totalDias, dataFim: m(ta.dataFim), valor: j(La),
opcionaisIncluidos: Ga, opcionaisFora: Ha,
nos: Ja, curva: Oa
};
var Xa = C(ta.extras);
if (Xa.length) Wa.extras = Xa;
var Ya = w(JSON.stringify(Wa));
if (Ya > E) {
if (va.semTeto === true) { Wa.grande = true; return Wa; }
return { erro: "linha de base grande demais (" + v(Ya) + " KB; o limite é " + v(E) + " KB por versão, porque todas as linhas de base da empresa sincronizam juntas num documento de 1 MiB). Agrupe subetapas pequenas ou encurte os nomes das etapas e subetapas e congele de novo.", bytes: Ya };
}
return Wa;
},
RESP_BASE: B,
resumirBase: function (ta) {
if (!ta || typeof ta !== "object") return ta;
var ua = JSON.parse(JSON.stringify(ta)), va = 0;
ua.nos = h(ua.nos).filter(function (wa) { if (wa.t === "f") { va++; return false; } return true; })
.map(function (wa) { return { id: wa.id, t: wa.t, e: wa.e, n: wa.n, i: wa.i, f: wa.f, v: wa.v }; });
ua.resumida = true; ua.folhasResumidas = va; ua.mesesResumidos = h(ua.curva).length;
delete ua.curva;
delete ua.extras;
delete ua.grande;
return ua;
},
cabeNaEntidade: function (ta, ua) {
var va = w(JSON.stringify(h(ta))), wa = w(JSON.stringify(h(ta).concat(ua ? [ua] : [])));
var xa = wa <= F;
return { cabe: xa, bytesAntes: va, bytesDepois: wa, teto: F,
msg: xa ? null : "o planejamento das obras desta empresa passaria de " + v(wa) + " KB (limite " + v(F) + " KB, antes do teto de 1 MiB da nuvem). Resuma as versões antigas das linhas de base (Histórico de bases) ou encerre o planejamento de obras concluídas e tente de novo." };
},
realizadoPorNo: function (ta, ua, va) {
va = va || {};
function wa(nb) {
return { ok: false, erro: nb, obra: { pct: null, base: "indisponivel", itens: 0, itensSemPeso: 0, inicioReal: null, fimReal: null },
porNo: {}, ordem: [], naoApropriadas: [], semQuantidade: [], serieMes: [], serieSemana: [], opcionaisFora: [], dataCorte: null, ultimoLancamento: null };
}
var xa = d(), ya = e(), za = f();
if (!xa || !ya || !za || !za.ponderar || !ya.chaveServico) return wa("módulos do avanço não carregados (cronograma.js, avancoservico.js, fisico.js).");
if (!ta || !h(ta.etapas).length) return wa("orçamento sem etapas — não há o que medir.");
var Aa = x(va.valores);
if (Aa.erro) return wa(Aa.erro);
if (ua != null && !Array.isArray(ua)) return wa("as linhas do realizado precisam ser a lista de Fisico.porServico.");
ua = ua || [];
for (var Ba = 0; Ba < ua.length; Ba++) {
var Ca = ua[Ba];
if (!(Ca && typeof Ca === "object" && Ca.chave && Array.isArray(Ca.lancamentos))) {
return wa("passe as linhas consolidadas de Fisico.porServico(diários publicáveis, obraId, {ate: corte}) — diário cru não entra aqui, porque não dá para saber se ele foi ao Portal.");
}
}
var Da = "";
if (va.dataCorte != null && va.dataCorte !== "") {
Da = n(va.dataCorte);
if (!Da) return wa("data de corte inválida (" + va.dataCorte + ") — use AAAA-MM-DD.");
}
var Ea = Aa.porId, Fa = xa.eap(ta, va.calc || null);
var Ga = {}, Ha = [], Ia = {}, Ja = {};
function Ka(nb) { return ya.chaveServico({ origem: "orcamento", refId: String(nb.itemId), unidade: nb.unidade }); }
Fa.forEach(function (nb) {
var ob = { id: nb.id, tipo: nb.tipo, papel: nb.papel, paiId: nb.paiId, etapaId: nb.etapaId, numero: nb.numero, nome: nb.nome,
valor: g(Ea, nb.id) ? i(Ea[nb.id]) : 0, pct: null, base: "indisponivel", itens: 0, itensSemPeso: 0, inicioReal: null, fimReal: null };
if (nb.tipo === "etapa") ob.opcional = !!nb.opcional;
if (nb.tipo === "servico") {
ob.itemId = nb.itemId; ob.quantidade = nb.quantidade; ob.unidade = nb.unidade; ob.semBase = !!nb.semBase; ob.subEtapaGravada = nb.subEtapaGravada || "";
ob.executado = 0; ob.lancamentos = []; ob.ligado = false;
if (nb.itemId != null && nb.itemId !== "") { Ja[String(nb.itemId)] = ob; Ia[Ka(ob)] = ob; }
}
Ga[nb.id] = ob; Ha.push(nb.id);
});
var La = [], Ma = "", Na = 0;
ua.forEach(function (nb) {
var ob = nb.lancamentos.filter(function (vb) {
var wb = String((vb && vb.data) || "").slice(0, 10);
return !Da || !wb || wb <= Da;
});
var pb = 0;
ob.forEach(function (vb) {
pb += i(vb.qtd);
var wb = String(vb.data || "").slice(0, 10);
if (wb && wb > Ma) Ma = wb;
});
pb = j(pb);
var qb = g(Ia, nb.chave) ? Ia[nb.chave] : null;
if (!qb) {
var rb = String(nb.refId == null ? "" : nb.refId).trim(), sb = rb && g(Ja, rb) ? Ja[rb] : null, tb, ub;
if (!rb) { tb = "sem-vinculo"; ub = "serviço lançado sem vínculo com item do orçamento (lista livre ou cronograma) — não entra no executado sobre o orçamento."; }
else if (!sb) { tb = "fora-do-orcamento"; ub = "item fora do orçamento vinculado (removido numa revisão, ou de outro orçamento)."; }
else if (ya.chaveServico({ origem: nb.origem, refId: rb, unidade: sb.unidade }) === Ka(sb)) {
tb = "unidade"; ub = "unidade do diário (" + (nb.unidade || "sem unidade") + ") diferente da do item no orçamento (" + (sb.unidade || "sem unidade") + ") — quantidades de unidades diferentes não se somam.";
} else { tb = "origem"; ub = "origem \"" + (nb.origem || "(vazia)") + "\" não é o orçamento — o vínculo por item só vale para serviço puxado do orçamento."; }
La.push({ chave: nb.chave, refId: rb, origem: nb.origem || "", numero: nb.numero || "", descricao: nb.descricao || "",
unidade: nb.unidade || "", executado: pb, motivo: tb, msg: ub });
return;
}
qb.ligado = true;
qb.executado = j(qb.executado + pb);
qb.previstoDiario = Math.max(i(qb.previstoDiario), i(nb.previsto));
ob.forEach(function (vb) { qb.lancamentos.push({ data: String(vb.data || "").slice(0, 10), qtd: i(vb.qtd) }); });
});
var Oa = [];
Ha.forEach(function (nb) {
var ob = Ga[nb];
if (ob.tipo !== "servico") return;
ob.lancamentos.sort(function (rb, sb) { return rb.data < sb.data ? -1 : (rb.data > sb.data ? 1 : 0); });
ob.lancamentos.forEach(function (rb) { if (!rb.data) Na++; });
if (ob.semBase) {
if (ob.executado > 0) Oa.push({ id: ob.id, numero: ob.numero, nome: ob.nome, unidade: ob.unidade, executado: ob.executado,
msg: "serviço lançado nos diários, mas sem quantidade no orçamento — fica fora do avanço até ter quantidade." });
return;
}
var pb = ob.quantidade;
ob.pct = k(Math.min(100, (ob.executado / pb) * 100));
ob.base = "servico"; ob.itens = 1;
ob.excedeu = ob.executado > pb;
var qb = 0;
ob.lancamentos.forEach(function (rb) {
if (!rb.data || !(rb.qtd > 0)) return;
if (!ob.inicioReal) ob.inicioReal = rb.data;
qb += rb.qtd;
if (!ob.fimReal && qb >= pb - 1e-9) ob.fimReal = rb.data;
});
if (ob.ligado && Math.abs(i(ob.previstoDiario) - pb) > 0.005) {
ob.qtdDivergente = true;
ob.msgQtd = "o Portal do cliente usa " + s(i(ob.previstoDiario)) + " (quantidade do diário); o orçamento diz " + s(pb) + ".";
}
});
var Pa = {};
Ha.forEach(function (nb) {
var ob = Ga[nb];
if (ob.tipo !== "servico") return;
(Pa[ob.paiId] = Pa[ob.paiId] || []).push(ob);
if (ob.paiId !== ob.etapaId) (Pa[ob.etapaId] = Pa[ob.etapaId] || []).push(ob);
});
function Qa(nb) { return J(za, nb); }
Ha.forEach(function (nb) {
var ob = Ga[nb];
if (ob.tipo === "servico") return;
var pb = Qa(Pa[nb]);
ob.pct = pb.pct; ob.base = pb.base; ob.itens = pb.itens; ob.itensSemPeso = pb.itensSemPeso; ob.inicioReal = pb.inicioReal; ob.fimReal = pb.fimReal;
});
var Ra = {}, Sa = [], Ta = [];
h(va.opcionaisIncluidos).forEach(function (nb) { Ra[nb] = true; });
var Ua = [];
Ha.forEach(function (nb) {
var ob = Ga[nb];
if (ob.tipo === "etapa" && ob.opcional) {
if (g(Ra, nb)) Ta.push(nb); else { Sa.push(nb); ob.foraDoTotal = true; }
}
});
Ha.forEach(function (nb) {
var ob = Ga[nb];
if (ob.tipo === "servico" && !ob.semBase && !(Ga[ob.etapaId].foraDoTotal)) Ua.push(ob);
});
var Va = Qa(Ua);
var Wa = Va.base === "financeira", Xa = 0, Ya = [];
Ua.forEach(function (nb) {
var ob = Wa ? (nb.valor > 0 ? nb.valor : 0) : 1;
Xa += ob;
nb.lancamentos.forEach(function (pb) { if (pb.data) Ya.push({ s: nb, w: ob, data: pb.data, qtd: pb.qtd }); });
});
Ya.sort(function (nb, ob) { return nb.data < ob.data ? -1 : (nb.data > ob.data ? 1 : 0); });
var Za = {}, _a = {}, $a = {}, ab = [], bb = [];
Ya.forEach(function (nb) {
if (!(nb.w > 0)) return;
var ob = nb.s.quantidade, pb = Za[nb.s.id] || 0, qb = pb + nb.qtd;
Za[nb.s.id] = qb;
var rb = nb.w * (Math.min(1, qb / ob) - Math.min(1, pb / ob));
var sb = nb.data.slice(0, 7);
_a[sb] = (_a[sb] || 0) + rb;
var tb = typeof za.balde === "function" ? za.balde(nb.data, "semana") : "";
if (tb) { if (!g($a, tb)) ab.push(tb); $a[tb] = ($a[tb] || 0) + rb; }
});
var cb = Object.keys(_a).sort(), db = [];
if (cb.length && Xa > 0) {
var eb = +cb[0].slice(0, 4), fb = +cb[0].slice(5, 7) - 1, gb = cb[cb.length - 1], hb = 0, ib = 0;
while (ib++ < 1200) {
var jb = eb + "-" + l(fb + 1);
var kb = _a[jb] || 0;
hb += kb;
db.push({ chave: jb, rotulo: za.rotuloBalde ? za.rotuloBalde(jb, "mes") : jb,
pctPeriodo: k((kb / Xa) * 100), pctAcumulado: k((hb / Xa) * 100) });
if (jb >= gb) break;
fb++; if (fb > 11) { fb = 0; eb++; }
}
bb = db;
}
var lb = [];
if (ab.length && Xa > 0) {
ab.sort();
var mb = 0;
ab.forEach(function (nb) {
var ob = $a[nb] || 0;
mb += ob;
lb.push({ chave: nb, rotulo: typeof za.rotuloBalde === "function" ? za.rotuloBalde(nb, "semana") : nb,
pctPeriodo: k((ob / Xa) * 100), pctAcumulado: k((mb / Xa) * 100) });
});
}
return {
ok: true, regua: "orcamento",
rotulo: "Executado sobre o orçamento (diários publicáveis)",
dataCorte: Da || null, ultimoLancamento: Ma || null,
obra: Va, porNo: Ga, ordem: Ha,
naoApropriadas: La, semQuantidade: Oa, serieMes: bb, serieSemana: lb,
opcionaisFora: Sa, opcionaisIncluidos: Ta, lancamentosSemData: Na
};
},
confrontoPorNo: function (ta, ua, va, wa) {
wa = wa || {};
var xa = d();
var ya = wa.hoje != null ? n(wa.hoje) : m(new Date());
var za = n(wa.dataCorte), Aa = "informada";
if (!za && va && va.dataCorte) { za = va.dataCorte; Aa = "realizado"; }
if (!za && n(wa.ultimoDiario)) { za = n(wa.ultimoDiario); Aa = "ultimoDiario"; }
if (!za && va && va.ultimoLancamento) { za = va.ultimoLancamento; Aa = "ultimoLancamento"; }
if (!za) { za = ya; Aa = "hoje"; }
var Ba = !ta;
function Ca(sb) { return { erro: sb, dataCorte: za, fonteCorte: Aa, semBase: Ba, nos: [], totais: null, foraDaBase: [], sumiramDoAtual: [], reagrupadas: [], avisos: [] }; }
if (!xa) return Ca("motor do cronograma não carregado (js/cronograma.js).");
if (!va) return Ca("sem o realizado — apure com CronoPlan.realizadoPorNo(orc, linhas, {valores, dataCorte}).");
if (va.erro) return Ca(va.erro);
if (va.dataCorte && va.dataCorte !== za) {
return Ca("o realizado foi apurado até " + p(va.dataCorte) + " e o corte pedido é " + p(za) + " — apure o realizado com a mesma data de corte (senão o previsto sai numa data e o executado noutra).");
}
if (!va.dataCorte && va.ultimoLancamento && va.ultimoLancamento > za) {
return Ca("o realizado tem lançamento em " + p(va.ultimoLancamento) + ", depois do corte " + p(za) + " — apure o realizado com a data de corte " + p(za) + ".");
}
var Da = !!(ua && Array.isArray(ua.atividades));
var Ea = Da && !!(ua.params && ua.params.dataInicio) && !!ua.dataInicio;
var Fa, Ga, Ha, Ia = [], Ja = {}, Ka = [];
if (Ba) {
if (!ua || !h(ua.etapas).length) return Ca("orçamento sem etapas — não há plano para comparar.");
if (ua.exec && ua.exec.erro) return Ca(ua.exec.erro);
if (!Da) return Ca("o cronograma não tem a árvore EAP — calcule com Cronograma.estimar(orc, {dataInicio: início da obra}, {eap: true}).");
if (!Ea) return Ca("sem data de início — não dá para dizer se está atrasada. Informe o início da obra.");
Ga = xa.calendario(ua); Ha = ua.totalDias;
var La = wa.opcionaisIncluidos != null ? h(wa.opcionaisIncluidos) : null;
var Ma = Array.isArray(va.opcionaisIncluidos) ? va.opcionaisIncluidos : null;
if (La && Ma && La.slice().sort().join("|") !== Ma.slice().sort().join("|")) {
return Ca("o realizado foi apurado com as etapas opcionais [" + Ma.join(", ") + "] e o confronto pediu [" + La.join(", ") +
"] — apure o realizado com as mesmas opcionais (senão o executado e o previsto somam escopos diferentes).");
}
var Na = {};
(La || Ma || []).forEach(function (sb) { Na[sb] = true; });
ua.atividades.forEach(function (sb) { if (sb.tipo === "etapa" && sb.opcional && !g(Na, sb.id)) Ja[sb.id] = true; });
Fa = [];
ua.atividades.forEach(function (sb) {
if (sb.tipo !== "etapa" && sb.tipo !== "subetapa" && sb.tipo !== "soltos") return;
var tb = g(va.porNo, sb.id) ? va.porNo[sb.id] : null;
if (g(Ja, sb.etapaId)) { if (sb.tipo === "etapa") Ka.push({ n: sb, rn: tb }); return; }
Fa.push({ id: sb.id, t: sb.tipo === "etapa" ? "e" : "f", e: sb.etapaId, n: String(sb.numero), nm: sb.nome, i: sb.inicio, f: sb.fim, v: tb ? i(tb.valor) : 0 });
});
} else {
if (!ta.cal || !Array.isArray(ta.nos)) return Ca("linha de base ilegível (sem calendário ou sem nós) — congele de novo.");
if (ta.resumida) return Ca("a versão " + ta.versao + " da linha de base está resumida (sem subetapas) — o previsto × realizado usa a base ativa.");
Ga = y(ta); Ha = ta.totalDias;
if (!Ga) return Ca("linha de base com data de início inválida (" + (ta.cal && ta.cal.dataInicio) + ").");
Fa = ta.nos;
if (Da && !Ea) Ia.push({ tipo: "atual-sem-data", msg: "o plano atual não tem data de início — as datas \"atual\" ficam em branco. Informe o início da obra." });
}
var Oa = z(Ga, za, Ha);
var Pa = wa.toleranciaPP != null ? i(wa.toleranciaPP) : ((ua && ua.exec && ua.exec.toleranciaPP > 0) ? ua.exec.toleranciaPP : 1);
var Qa = {};
if (Da) ua.atividades.forEach(function (sb) { Qa[sb.id] = sb; });
function Ra(sb) { return sb == null ? null : m(Ga.dia(sb)); }
function Sa(sb) { return sb ? z(Ga, sb, Ha) : null; }
var Ta = {}, Ua = {}, Va = {};
Fa.forEach(function (sb) { Ua[sb.id] = sb; if (sb.t === "f") Ta[sb.e] = true; });
Fa.forEach(function (sb) { if (sb.t === "f" || !g(Ta, sb.id)) Va[sb.id] = true; });
var Wa = f(), Xa = null, Ya = {}, Za = {}, _a = [], $a = {};
if (!Ba && Wa && Wa.ponderar) {
Xa = {};
h(va.ordem).forEach(function (sb) {
var tb = va.porNo[sb];
if (!tb || tb.tipo !== "servico") return;
($a[tb.paiId] = $a[tb.paiId] || []).push(sb);
if (tb.paiId !== tb.etapaId) ($a[tb.etapaId] = $a[tb.etapaId] || []).push(sb);
});
var ab = {};
Fa.forEach(function (sb) { if (sb.t === "f") (ab[sb.e] = ab[sb.e] || {})[sb.id] = true; });
h(va.ordem).forEach(function (sb) {
var tb = va.porNo[sb];
if (!tb || tb.tipo !== "servico" || !g(Ua, tb.etapaId)) return;
var ub = tb.etapaId, vb = g(ab, ub) ? ab[ub] : null, wb = null;
if (!vb) wb = g(Va, ub) ? ub : null;
else if (tb.subEtapaGravada && g(vb, tb.subEtapaGravada)) wb = tb.subEtapaGravada;
else if (g(vb, tb.paiId)) wb = tb.paiId;
else if ((tb.paiId === ub || tb.paiId === ub + "~g") && g(vb, ub + "~g")) wb = ub + "~g";
if (wb) { (Xa[wb] = Xa[wb] || []).push(tb); Ya[tb.paiId] = (Ya[tb.paiId] || 0) + 1; }
else { Za[tb.paiId] = (Za[tb.paiId] || 0) + i(tb.valor); if (g(Ua, tb.paiId)) _a.push(tb); }
});
}
var bb = {}, cb = null, db = 0;
(function () {
var sb = wa.avanco;
if (!sb || typeof sb !== "object") return;
var tb = b("CronoAvanco", "./cronoavanco.js");
if (!tb || typeof tb.ler !== "function") { Ia.push({ tipo: "avanco-sem-modulo", msg: "o módulo do avanço lançado não carregou (cronoavanco.js) — o real por nó sai só dos diários." }); return; }
var ub = tb.ler(sb, {});
cb = ub.corte || null;
var vb = (wa.numeroB && typeof wa.numeroB === "object" && !Array.isArray(wa.numeroB)) ? wa.numeroB : {};
h(ub.lista).forEach(function (wb) {
var xb = tb.estadoDe(wb);
var yb;
if (wb.o === "diario") yb = "dos diários";
else if (wb.o === "medicao" || wb.b) yb = "medição " + (wb.b ? (g(vb, wb.b) ? vb[wb.b] : wb.b) : "sem número");
else yb = "digitado";
bb[wb.id] = { estado: xb, pct: xb === "concluida" ? 100 : (wb.p == null ? 0 : wb.p),
origem: wb.o || "digitado", lastro: wb.b || null, rotulo: yb, ini: wb.i || null, fim: wb.f || null, em: wb.em || null, rs: wb.rs === 1, fo: wb.fo || null };
db++;
});
h(ub.avisos).forEach(function (wb) { if (wb && wb.tipo) Ia.push({ tipo: wb.tipo, msg: "avanço lançado: " + wb.tipo + (wb.id ? " (" + wb.id + ")" : "") + "." }); });
})();
var eb = {};
var fb = [], gb = [], hb = [], ib = [], jb = 0, kb = 0, lb = 0, mb = 0;
Fa.forEach(function (sb) {
var tb = g(va.porNo, sb.id) ? va.porNo[sb.id] : null, ub = g(Qa, sb.id) ? Qa[sb.id] : null;
var vb = (Xa && g(Va, sb.id)) ? (Xa[sb.id] || []) : null;
var wb = !!(tb && vb && vb.map(function (Fb) { return Fb.id; }).sort().join("|") === ($a[sb.id] || []).slice().sort().join("|"));
var xb = (vb && vb.length && !wb) ? J(Wa, vb) : tb, yb = !!(vb && vb.length && !tb);
var zb = A(sb.i, sb.f, Oa), Ab, Bb, Cb = !(sb.f > sb.i);
if (!(sb.v > 0)) { Ab = null; Bb = "sem valor orçado"; }
else if (!xb) { Ab = 0; Bb = K(zb, 0, Pa); }
else if (xb.pct == null) { Ab = null; Bb = "sem serviço mensurável"; }
else { Ab = xb.pct; Bb = K(zb, Ab, Pa); }
var Db = g(bb, sb.id) ? bb[sb.id] : null;
if (!Db && sb.t === "f" && g(bb, sb.e) && bb[sb.e].rs && (!bb[sb.e].fo || bb[sb.e].fo.indexOf(sb.id) > -1)) Db = bb[sb.e];
if (Db && sb.v > 0) {
Ab = Db.pct; Bb = K(zb, Ab, Pa);
if (sb.t === "f") eb[sb.e] = true;
}
var Eb = {
id: sb.id, tipo: sb.t === "e" ? "etapa" : "folha", etapaId: sb.e, numero: sb.n, nome: sb.nm, folha: g(Va, sb.id),
valor: sb.v, previstoPct: k(zb), realPct: Ab, desvioPP: Ab == null ? null : k(Ab - zb),
base: Ba ? null : { ini: Ra(sb.i), fim: Ra(sb.f) },
atual: ub && Ea && ub.dataInicio ? { ini: m(ub.dataInicio), fim: m(ub.dataFim) } : null,
real: { ini: (Db && Db.ini) || (xb ? xb.inicioReal : null), fim: (Db && Db.fim) || (xb ? xb.fimReal : null) },
desvioTerminoDias: null, situacao: Bb
};
if (Db) { Eb.avanco = Db; Eb.realOrigem = Db.rotulo; }
if (Eb.real.fim) Eb.desvioTerminoDias = Sa(Eb.real.fim) - (Cb ? sb.f : sb.f - 1);
else if (!Ba && Eb.atual) Eb.desvioTerminoDias = Sa(Eb.atual.fim) - sb.f;
if (yb) {
Eb.reagrupada = true;
hb.push({ id: sb.id, numero: sb.n, nome: sb.nm, valor: sb.v, servicos: vb.length,
msg: "foi reagrupada depois da linha de base — o avanço dela entra pelos " + vb.length + " serviço(s) que eram dela (o item guarda a subetapa de origem)." });
} else if (!tb && !Ba) { Eb.sumiuDoAtual = true; gb.push({ id: sb.id, numero: sb.n, nome: sb.nm, valor: sb.v, msg: "está na linha de base e não existe mais no orçamento — o previsto conta, o executado vale 0." }); }
if (Ab == null) ib.push(sb.id);
if (g(Va, sb.id) && Ab != null) {
jb += sb.v * zb / 100; kb += sb.v * Ab / 100; lb += sb.v; mb++;
}
fb.push(Eb);
});
(function () {
if (!db) return;
var sb = {};
fb.forEach(function (tb) {
if (tb.tipo !== "folha" || !g(eb, tb.etapaId) || tb.realPct == null || !(tb.valor > 0)) return;
var ub = sb[tb.etapaId] || (sb[tb.etapaId] = { v: 0, r: 0 });
ub.v += tb.valor; ub.r += tb.valor * tb.realPct / 100;
});
fb.forEach(function (tb) {
if (tb.tipo !== "etapa" || g(bb, tb.id) || !g(sb, tb.id)) return;
var ub = sb[tb.id];
if (!(ub.v > 0)) return;
tb.realPct = k((ub.r / ub.v) * 100);
tb.realOrigem = "pelas subetapas";
if (tb.previstoPct != null) { tb.desvioPP = k(tb.realPct - tb.previstoPct); tb.situacao = K(tb.previstoPct, tb.realPct, Pa); }
});
})();
var nb = [], ob = 0, pb = {};
if (Ba) {
Ka.forEach(function (sb) {
var tb = sb.n, ub = g(Qa, tb.id) ? Qa[tb.id] : null, vb = sb.rn ? i(sb.rn.valor) : 0;
fb.push({ id: tb.id, tipo: "etapa", etapaId: tb.etapaId, numero: String(tb.numero), nome: tb.nome, folha: tb.papel === "folha",
valor: vb, previstoPct: null, realPct: sb.rn ? sb.rn.pct : null, desvioPP: null, base: null,
atual: ub && Ea && ub.dataInicio ? { ini: m(ub.dataInicio), fim: m(ub.dataFim) } : null,
real: { ini: sb.rn ? sb.rn.inicioReal : null, fim: sb.rn ? sb.rn.fimReal : null }, desvioTerminoDias: null,
situacao: "opcional fora do avanço", foraDaBase: true, opcionalFora: true });
nb.push({ id: tb.id, numero: String(tb.numero), nome: tb.nome, valor: j(vb), motivo: "opcional não incluída — não conta no avanço" });
ob += vb;
});
} else {
h(ta.opcionaisFora).forEach(function (sb) { pb[sb] = true; });
h(va.ordem).forEach(function (sb) {
var tb = va.porNo[sb];
if (!tb || tb.tipo === "servico" || g(Ua, sb)) return;
var ub = g(Qa, sb) ? Qa[sb] : null;
var vb = (Ya[sb] || 0) > 0 && !g(Za, sb);
fb.push({ id: sb, tipo: tb.tipo === "etapa" ? "etapa" : "folha", etapaId: tb.etapaId, numero: tb.numero, nome: tb.nome,
folha: tb.tipo !== "etapa" || tb.papel === "folha", valor: tb.valor, previstoPct: null, realPct: tb.pct, desvioPP: null,
base: null, atual: ub && Ea && ub.dataInicio ? { ini: m(ub.dataInicio), fim: m(ub.dataFim) } : null,
real: { ini: tb.inicioReal, fim: tb.fimReal }, desvioTerminoDias: null,
situacao: vb ? "serviços da linha de base reagrupados" : "fora da linha de base", foraDaBase: !vb });
var wb = tb.tipo === "subetapa" || tb.tipo === "soltos" || (tb.tipo === "etapa" && tb.papel === "folha");
if (!wb || g(Va, tb.etapaId) || vb) return;
var xb = g(pb, tb.etapaId) ? "opcional não incluída na linha de base" : "escopo fora da linha de base";
var yb = g(Za, sb) ? Za[sb] : i(tb.valor);
nb.push({ id: sb, numero: tb.numero, nome: tb.nome, valor: j(yb), motivo: xb });
ob += yb;
});
_a.forEach(function (sb) {
nb.push({ id: sb.id, numero: sb.numero, nome: sb.nome, valor: j(i(sb.valor)), motivo: "serviço fora da linha de base" });
ob += i(sb.valor);
});
}
var qb = jb > 0 ? Math.round((kb / jb) * 1000) / 1000 : null;
var rb = {
camada: "folha", folhas: mb, valorBase: j(lb), VP: j(jb), VA: j(kb), IDP: qb,
idpRotulo: Ba ? "contra o plano atual (sem linha de base)" : "contra a linha de base v" + ta.versao,
previstoPct: lb > 0 ? k((jb / lb) * 100) : null, realPct: lb > 0 ? k((kb / lb) * 100) : null
};
rb.desvioPP = rb.realPct == null ? null : k(rb.realPct - rb.previstoPct);
if (va.naoApropriadas && va.naoApropriadas.length) Ia.push({ tipo: "nao-apropriadas", msg: va.naoApropriadas.length + " linha(s) de diário fora do avanço sobre o orçamento (sem vínculo, fora do orçamento ou unidade diferente)." });
if (va.lancamentosSemData) Ia.push({ tipo: "sem-data", msg: va.lancamentosSemData + " lançamento(s) sem data: contam no percentual, mas não entram na curva mensal." });
if (hb.length) Ia.push({ tipo: "reagrupadas", msg: hb.length + " subetapa(s) da linha de base foram reagrupadas depois dela (" +
hb.slice(0, 3).map(function (sb) { return sb.numero; }).join(", ") + ") — o avanço delas entra pelos serviços que eram delas." });
return {
dataCorte: za, fonteCorte: Aa, semBase: Ba,
baseId: Ba ? null : ta.id, baseVersao: Ba ? null : ta.versao,
indiceCorte: Oa, toleranciaPP: Pa,
nos: fb, totais: rb,
foraDaBase: nb, valorForaDaBase: j(ob),
msgForaDaBase: !nb.length ? null : (Ba
? "etapa(s) opcional(is) não incluída(s) (R$ " + u(j(ob)) + ") — fora do avanço e do IDP; para contar, apure o realizado e o confronto com opcionaisIncluidos."
: "escopo fora da linha de base (R$ " + u(j(ob)) + ") — não entra no IDP."),
sumiramDoAtual: gb, reagrupadas: hb, semValor: ib, avisos: Ia,
avanco: db ? { corte: cb, nos: db, porId: bb } : null
};
},
montarPainel: function (ta) {
var ua = (ta && typeof ta === "object") ? ta : {}, va = c;
c = { Cronograma: ua.Cronograma || null, Fisico: ua.Fisico || null };
try { return ka(ua); }
catch (xa) {
var wa = ja();
wa.estado = "falha";
wa.erro = "não consegui montar o previsto × realizado da obra (" + String((xa && xa.message) || xa) + ").";
return wa;
}
finally { c = va; }
}
};
a.CronoPlan = sa;
if (typeof module !== "undefined" && module.exports) module.exports = sa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
