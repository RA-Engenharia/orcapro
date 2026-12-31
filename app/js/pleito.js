/*RA:5a54095910957de44528143fc9dc2c22:d3a6d07499c8467058ba78b83698ec15*/
(function (a) {
"use strict";
var b = a.RDO;
if (!b && typeof require !== "undefined") {
try { b = require("./rdo.js"); } catch (h) { }
}
var c = {};
c.VERSAO = 1;
c.MOTIVOS_DESCARTE = {
domingo: "Domingo — dia que não seria trabalhado; o DNIT exclui, e um domingo na lista derruba o pleito inteiro.",
feriado: "Feriado marcado no diário — dia que não seria trabalhado.",
so_previsao: "Chuva de PREVISÃO (registrada pelo servidor), não de reanálise ou observação — busque o clima deste dia de novo no diário depois que a NASA publicar (2 a 3 dias depois do dia).",
sem_fonte: "Chuva sem fonte externa no registro — valor digitado à mão não é prova contra a fiscalização.",
sem_medicao: "Dia apontado como parado no diário, mas sem medição de chuva — não há o que somar.",
abaixo_limiar: "Chuva abaixo do limiar do critério DNIT/SICRO — não gera parada pleiteável."
};
var d = ["domingo", "feriado", "so_previsao", "sem_fonte", "sem_medicao", "abaixo_limiar"];
c.numBR = function (h, i) {
var j = (i == null) ? 2 : Number(i);
var k = Number(h);
if (!isFinite(k)) k = 0;
var l = k.toFixed(j);
if (j > 0) l = l.replace(/0+$/, "").replace(/\.$/, "");
return l.replace(".", ",");
};
c.dataBR = function (h) {
var i = String(h || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(i)) return i;
return i.slice(8, 10) + "/" + i.slice(5, 7) + "/" + i.slice(0, 4);
};
function e(h, i) {
var j = String(h || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(j)) return "";
var k = Date.parse(j + "T12:00:00Z");
if (isNaN(k)) return "";
return new Date(k + Number(i || 0) * 86400000).toISOString().slice(0, 10);
}
c.somarDias = e;
function f(h) { return Math.round(Number(h || 0) * 100000) / 100000; }
function g(h) {
var i = "";
(b && b.IMPEDIMENTOS ? b.IMPEDIMENTOS : []).forEach(function (j) {
if (j.id === h) i = j.rotulo;
});
return i || String(h || "");
}
c.memoriaChuva = function (h) {
if (!h || !b) return "";
var i = Number(h.chuvaMm || 0);
var j = Number(h.chuvaHoras || 0);
var k = b.fracaoDiaPerdidoPorChuva(i);
return "Chuva de " + c.numBR(i, 1) + " mm em " + c.numBR(j, 1) + " h" +
" (fonte: " + (h.fonte || "não informada") + ")" +
" · intensidade em 8 h = " + c.numBR(i, 1) + " ÷ 3 = " + c.numBR(i / 3, 2) + " mm" +
" · (" + c.numBR(i / 3, 2) + " − 5) ÷ 15 = " + c.numBR(k, 5) +
" do dia · critério DNIT/SICRO";
};
c.consolidar = function (h) {
var i = h || {};
if (!b) {
return { erro: "O motor do diário (js/rdo.js) não está carregado — sem ele não há critério de chuva, e inventar um aqui seria o defeito que o RDO já pagou caro." };
}
var j = i.obra || null;
var k = String(i.obraId || (j && j.id) || "");
var l = [];
var m = (i.rdos || []).filter(function (W) { return W && W.data; });
var n = k
? m.filter(function (W) { return String(W.obraId || "") === k; })
: m;
if (!k) {
l.push("Nenhuma obra informada: o dossiê somou a lista recebida inteira. Pleito de prazo é sempre de UMA obra — confira o recorte antes de imprimir.");
}
var o = n.map(function (W) { return String(W.data); }).sort();
var p = String(i.de || o[0] || "");
var q = String(i.ate || o[o.length - 1] || "");
if (p && q && p > q) { var r = p; p = q; q = r; }
var s = n.filter(function (W) {
var X = String(W.data);
return (!p || X >= p) && (!q || X <= q);
}).sort(function (W, X) { return String(W.data) < String(X.data) ? -1 : 1; });
var t = [];
var u = [];
var v = [];
var w = [];
var x = 0;
var y = 0;
var z = 0;
var A = {};
var B = 0;
var C = 0;
var D = 0, E = 0, F = 0, G = 0;
var H = 0, I = 0;
var J = 0;
s.forEach(function (W) {
var X = W.clima || null;
var Y = b.diaNaoTrabalhavel(W);
var Z = b.ehDomingo(W.data);
var _ = X ? b.fracaoDiaPerdidoPorChuva(X.chuvaMm) : 0;
var $ = X ? b.condicaoPorClima(X, Y) : null;
var aa = $ ? Number($.fracaoPerdida || 0) : 0;
var ba = !!(X && /^(registro|parcial|previsao)$/.test(String(X.tipo || "")));
var ca = !!(X && String(X.fonte || "").trim()) && !ba;
var da = ca ? aa : 0;
var ea = (W.impedimentos || []).filter(Boolean);
var fa = !!(W.paralisacao && W.paralisacao.houve);
var ga = 0;
(W.ocorrenciasItens || []).forEach(function (pa) { ga += Number((pa && pa.horasParadas) || 0); });
var ha = ea.length > 0 && fa && !Y;
var ia = Math.min(1, f(da + (ha ? 1 : 0)));
x = f(x + da);
y = f(y + ia);
if (da > 0) {
t.push({
data: W.data,
dataBR: c.dataBR(W.data),
numero: W.numero || "",
rdoId: W.id || "",
chuvaMm: Number(X.chuvaMm || 0),
chuvaHoras: Number(X.chuvaHoras || 0),
fonte: X.fonte || "",
fracao: f(da),
pctDoDia: f(da * 100),
condicaoDNIT: $.condicao,
memoria: c.memoriaChuva(X),
evidencia: $.motivo || "",
mediaHistoricaMm: (W.chuvaMediaHistoricaMm == null) ? null : Number(W.chuvaMediaHistoricaMm),
extraordinaria: b.chuvaExtraordinaria(X.chuvaMm, W.chuvaMediaHistoricaMm),
impactoRegistrado: String(W.impactoChuva || "").trim()
});
var ja = b.pendenciasDoPleito(W);
if (ja.length) {
w.push({ data: W.data, dataBR: c.dataBR(W.data), numero: W.numero || "", itens: ja });
}
}
var ka = [];
if (_ > 0 || fa || /impratic|parcial/i.test(String(W.condicao || ""))) {
if (Z) ka.push("domingo");
else if (Y) ka.push("feriado");
if (_ > 0 && ba) ka.push("so_previsao");
else if (_ > 0 && !ca) ka.push("sem_fonte");
if (!X && (fa || /impratic|parcial/i.test(String(W.condicao || "")))) ka.push("sem_medicao");
if (X && ca && _ === 0 && !Y &&
/impratic|parcial/i.test(String(W.condicao || "")) && !ha) {
ka.push("abaixo_limiar");
}
}
if (ka.length && !ha) {
var la = "";
d.forEach(function (pa) { if (!la && ka.indexOf(pa) > -1) la = pa; });
A[la] = (A[la] || 0) + 1;
if (ka.indexOf("sem_fonte") > -1) B++;
if (ka.indexOf("so_previsao") > -1) C++;
z = f(z + _);
v.push({
data: W.data,
dataBR: c.dataBR(W.data),
numero: W.numero || "",
rdoId: W.id || "",
motivo: la,
motivoTexto: c.MOTIVOS_DESCARTE[la] || la,
motivos: ka,
motivosTexto: ka.map(function (pa) { return c.MOTIVOS_DESCARTE[pa] || pa; }),
chuvaMm: X ? Number(X.chuvaMm || 0) : null,
fonte: X ? (X.fonte || "") : "",
fracaoQueSeriaPerdida: f(_),
condicaoNoDiario: W.condicao || ""
});
}
if (ea.length) {
u.push({
data: W.data,
dataBR: c.dataBR(W.data),
numero: W.numero || "",
rdoId: W.id || "",
ids: ea,
rotulos: ea.map(g),
observacao: String(W.impedimentosObs || "").trim(),
paralisacaoRegistrada: fa,
motivoParalisacao: (W.paralisacao && W.paralisacao.motivo) || "",
horasParadas: f(ga),
contado: ha,
porQueNaoContado: ha ? "" :
(Y
? "Dia não trabalhável — não entra em pleito."
: "Impedimento registrado sem paralisação de dia inteiro no diário. Quantifique pelas horas paradas antes de somar.")
});
}
if (ia > 0) {
var ma = b.totaisEfetivo(W.efetivo);
if (ma.pessoas > 0) G++;
D += ma.pessoas;
E = f(E + ma.horas);
F = f(F + ma.horas * ia);
}
var na = String(W.condicao || ($ ? $.condicao : "") || "");
if (/impratic|parad/i.test(na)) H++;
else if (/parcial/i.test(na)) I++;
var oa = b.estadoDe(W, false);
if (oa === "rascunho" || oa === "em_aprovacao" || oa === "em_revisao") J++;
});
var K = b.buracosNaSequencia(n, k).filter(function (W) {
return (!p || W >= p) && (!q || W <= q);
});
var L = K.filter(function (W) { return b.ehDomingo(W); }).length;
var M = (p && q) ? (b.diasEntre(p, q) + 1) : s.length;
var N = j ? b.prazo(j, q) : null;
var O = Math.ceil(y - 0.0000001);
if (!(O > 0)) O = 0;
var P = {
temContrato: !!N,
inicio: (j && j.inicio) || "",
termino: (j && j.termino) || "",
totalDias: N ? N.totalDias : null,
decorridoDias: N ? N.decorridoDias : null,
aVencerDias: N ? N.aVencerDias : null,
pctDecorrido: N ? N.pctDecorrido : null,
estourado: N ? N.estourado : null,
diasPleiteaveis: y,
diasPleiteaveisArredondado: O,
arredondamento: "Pedido em dias inteiros (arredondado para cima). O valor exato apurado é " + c.numBR(y, 5) + " dia(s).",
novoTermino: (j && j.termino) ? e(j.termino, O) : "",
pctDoPrazo: (N && N.totalDias > 0) ? f((y / N.totalDias) * 100) : null
};
if (!N && j) {
l.push("A obra não tem início e término contratuais cadastrados — sem eles o dossiê não confronta o pleito com o prazo, e não vai inventar as datas.");
}
var Q = i.prazoContratual || null;
if (Q && typeof Q === "object") {
var R = Q.base || null, S = Q.contrato || null;
var T = 0, U = ((S && S.aditivos) || []).map(function (W) {
var X = Math.round(Number(W && W.prazoDias) || 0);
T += X;
return { numero: String((W && W.numero) || ""), data: String((W && W.data) || ""), prazoDias: X, objeto: String((W && W.objeto) || "") };
});
P.contratual = {
temBase: !!(R && R.dataFim),
versao: R ? R.versao : null,
inicio: R ? String(R.dataInicio || "") : "",
termino: R ? String(R.dataFim || "") : "",
totalDiasUteis: R && typeof R.totalDias === "number" ? R.totalDias : null,
novoTermino: (R && R.dataFim) ? e(String(R.dataFim), O) : "",
contrato: S ? { numero: String(S.numero || ""), prazoDias: Math.round(Number(S.prazoDias) || 0),
aditivos: U, somaAditivosDias: T,
prazoComAditivos: Math.round(Number(S.prazoDias) || 0) + T } : null,
terminoCadastro: (j && j.termino) || "",
divergeDoCadastro: !!(R && R.dataFim && j && j.termino && String(R.dataFim) !== String(j.termino)),
unidadeDoPrazo: "não declarada no cadastro",
cobertura: null,
motivoSemCobertura: "o cadastro não diz se o prazo do contrato e o dos aditivos estão em dias corridos ou em dias úteis, e a linha de base mede dias úteis de obra: confira a unidade no contrato antes de afirmar que o atraso está coberto.",
fonte: "linha de base marcada como contratual da obra, mais os termos aditivos cadastrados"
};
if (!P.contratual.temBase) {
l.push("A obra não tem linha de base marcada como CONTRATUAL — o confronto deste dossiê é com o término do cadastro, que qualquer pessoa edita na ficha. Marque a contratual antes de protocolar.");
} else if (P.contratual.divergeDoCadastro) {
l.push("O término da linha de base contratual (" + c.dataBR(P.contratual.termino) +
") é diferente do término cadastrado na ficha da obra (" + c.dataBR(P.contratual.terminoCadastro) +
"). O dossiê mostra os dois: num pleito vale o que foi assinado.");
}
if (U.length) {
l.push(U.length + " termo(s) aditivo(s) de prazo somam " + T +
" dia(s). ⚠ O dossiê NÃO afirma se o atraso está coberto por eles: " + P.contratual.motivoSemCobertura);
}
}
if (B > 0) {
l.push(B + " dia(s) com chuva registrada FICARAM DE FORA da soma por não terem clima de fonte externa. Busque o clima desses dias no diário antes de protocolar — hoje eles não são prova.");
}
if (C > 0) {
l.push(C + " dia(s) com chuva FICARAM DE FORA da soma porque o clima deles é PREVISÃO registrada, não reanálise. Abra o diário desses dias e busque o clima de novo — passados 2 a 3 dias a NASA já publicou e o número vira prova.");
}
if (K.length) {
l.push(K.length + " dia(s) do período não têm diário. Dia sem diário não conta como pleiteável, e buraco na sequência é a primeira coisa que a fiscalização procura.");
}
if (J > 0) {
l.push(J + " diário(s) do período ainda não passaram pela aprovação. Pleito construído sobre rascunho é contestável no primeiro pedido de vista.");
}
if (w.length) {
l.push(w.length + " dia(s) de chuva ainda têm pendência de instrução (impacto, efetivo ou média histórica). Chuva sozinha não ganha pleito.");
}
if (u.some(function (W) { return !W.contado; })) {
l.push("Há impedimento registrado sem paralisação de dia inteiro. O dossiê NÃO converte esses dias em parcela — quantifique pelas horas paradas e some à mão, com o contrato na frente.");
}
var V = [
"Jornada contratual não existe no cadastro da obra: por isso horas paradas por impedimento NÃO viram fração de dia aqui. Enquanto o campo não existir, essa conversão é do engenheiro.",
"Feriado municipal não é deduzido — só domingo (js/rdo.js:124). Feriado precisa estar marcado no diário, senão entra na soma como dia útil."
];
return {
versao: c.VERSAO,
obraId: k,
obra: (j && j.nome) || "",
periodo: {
de: p, ate: q,
deBR: c.dataBR(p), ateBR: c.dataBR(q),
diasCorridos: M,
diariosNoPeriodo: s.length
},
chuva: {
dias: x,
diasTexto: c.numBR(x, 5),
linhas: t,
criterio: "Fração de dia perdida pelo Fator de Influência de Chuvas do DNIT/SICRO, apurada dia a dia sobre a precipitação de fonte externa registrada no diário."
},
impedimentos: {
diasParados: u.filter(function (W) { return W.contado; }).length,
diasComRegistro: u.length,
horasParadasRegistradas: f(u.reduce(function (W, X) { return W + X.horasParadas; }, 0)),
linhas: u,
criterio: "Fatos impeditivos não imputáveis a quem executa (js/rdo.js:770). Vira dia inteiro só quando a paralisação está registrada no diário do dia."
},
efetivoOcioso: {
diasComEfetivo: G,
pessoasDia: D,
hhRegistrado: E,
hhOcioso: F,
criterio: "Homem-hora ocioso = horas do efetivo presente × fração do dia perdida naquele dia. É a segunda perna do pleito: sem efetivo ocioso, a chuva é boletim do tempo (js/rdo.js:163-171)."
},
descartes: {
total: v.length,
porMotivo: A,
semFonte: B,
soPrevisao: C,
diasPerdidosNoDescarte: z,
linhas: v,
criterio: "Dias que pareciam pleito e não entraram na soma. A lista é o que sustenta o documento quando a fiscalização contesta."
},
sequencia: {
diasCorridos: M,
diasComDiario: s.length,
buracos: K,
buracosQtd: K.length,
buracosEmDomingo: L,
criterio: "Dia sem diário não conta como pleiteável — não há prova. A numeração do RDO é sequencial contínua, inclusive domingo e dia parado."
},
qualidade: {
diariosNaoHomologados: J,
diasComPendencia: w.length,
pendenciasPorDia: w
},
prazo: P,
divergencia: {
portal: {
diasImpraticaveis: H,
diasParciais: I,
comoConta: "Relatório \"Clima e dias improdutivos\" do Portal do Cliente: conta DIA INTEIRO pela condição salva no registro (o campo que o usuário pode sobrescrever), sem aplicar fração, sem exigir fonte externa e sem excluir domingo."
},
dossie: {
diasPleiteaveis: y,
comoConta: "Este dossiê: soma a FRAÇÃO do dia pelo critério DNIT/SICRO, só de dias com clima de fonte externa e só de dias trabalháveis, com teto de um dia por data."
},
explicacao: "Os dois números são diferentes de propósito, porque respondem a perguntas diferentes: o Portal informa ao cliente quantos dias tiveram tempo ruim; o dossiê apura quanto prazo é tecnicamente pleiteável. Se a fiscalização confrontar os dois, esta é a resposta — e ela vem escrita no documento, não improvisada na reunião.",
divergem: (H + I) !== y
},
total: {
diasPleiteaveis: y,
diasPleiteaveisTexto: c.numBR(y, 5),
porChuva: x,
porImpedimento: u.filter(function (W) { return W.contado; }).length,
sobreposicaoRemovida: f(
x + u.filter(function (W) { return W.contado; }).length - y
),
pedidoEmDias: O
},
avisos: l,
pendenciasDoMotor: V,
usoRestrito: "Documento técnico interno do engenheiro. Não publicar no Portal do Cliente: prorrogação de prazo depende do que estiver previsto em contrato, e o número apurado aqui abre negociação de aditivo."
};
};
c.resumoTexto = function (h) {
var i = h || {};
if (i.erro) return i.erro;
if (!i.periodo) return "";
var j = [];
j.push("Período de " + i.periodo.deBR + " a " + i.periodo.ateBR +
" (" + i.periodo.diasCorridos + " dias corridos, " + i.periodo.diariosNoPeriodo + " diários).");
j.push("Pleiteável por chuva: " + c.numBR(i.chuva.dias, 5) +
" dia(s), pelo critério DNIT/SICRO e só com clima de fonte externa.");
if (i.impedimentos.diasParados) {
j.push("Dias parados por impedimento não imputável: " + i.impedimentos.diasParados + ".");
}
j.push("Total apurado: " + c.numBR(i.total.diasPleiteaveis, 5) +
" dia(s) — pedido de " + i.total.pedidoEmDias + " dia(s) inteiro(s).");
if (i.descartes.total) {
j.push("Ficaram de fora " + i.descartes.total + " dia(s)" +
(i.descartes.semFonte ? ", sendo " + i.descartes.semFonte + " por falta de fonte externa" : "") + ".");
}
if (i.sequencia.buracosQtd) {
j.push(i.sequencia.buracosQtd + " dia(s) do período não têm diário e por isso não entram.");
}
return j.join(" ");
};
if (typeof window !== "undefined") window.Pleito = c;
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : globalThis);
