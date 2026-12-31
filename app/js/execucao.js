/*RA:87e5b16b66ee869c0f9fa9aa3a2bd954:18183fa52e1a6ba86e07301cb1651423*/
(function (a) {
"use strict";
function b(x) {
if (typeof Util !== "undefined" && Util.unidadeChave) return Util.unidadeChave(x);
var y = String(x == null ? "" : x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
.replace(/[^a-z0-9]/g, "");
return (y === "hora" || y === "hr") ? "h" : y;
}
function c(x) {
if (typeof x === "number") return isFinite(x) ? x : 0;
if (x == null) return 0;
var y = String(x).trim();
if (!y) return 0;
y = y.replace(/[^0-9.,\-]/g, "");
if (!y) return 0;
var z = y.indexOf(",") > -1, A = y.indexOf(".") > -1;
if (z && A) {
if (y.lastIndexOf(",") > y.lastIndexOf(".")) y = y.replace(/\./g, "").replace(",", ".");
else y = y.replace(/,/g, "");
} else if (z) {
y = (y.match(/,/g) || []).length > 1 ? y.replace(/,/g, "") : y.replace(",", ".");
} else if (A && (y.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(y)) y = y.replace(/\./g, "");
else { var B = y.lastIndexOf("."); y = y.slice(0, B).replace(/\./g, "") + "." + y.slice(B + 1); }
} else if (A && /^-?\d{1,3}(\.\d{3})+$/.test(y) && !/^-?0\./.test(y)) {
y = y.replace(/\./g, "");
}
var C = parseFloat(y);
return isFinite(C) ? C : 0;
}
function d(x) { return (typeof Util !== "undefined" && Util.fixEnc) ? Util.fixEnc(String(x == null ? "" : x)) : String(x == null ? "" : x); }
function e(x) { return d(x).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
var f = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function g(x) { return f.test(e(x)); }
function h(x) {
var y = e(x);
y = y.replace(/ COM ENCARGOS.*$/, "").replace(/\(HORISTA\)|\(MENSALISTA\)/g, "").replace(/\s+/g, " ").trim();
return y || "MAO DE OBRA";
}
var i = [
["SERVENTE", ["SERVENTE", "AJUDANTE", "AUXILIAR", "PEAO", "PEÃO", "MEIO OFICIAL", "MEIO-OFICIAL"]],
["PEDREIRO", ["PEDREIRO"]],
["ELETRICISTA", ["ELETRICISTA", "ELETROTECNICO"]],
["ENCANADOR OU BOMBEIRO HIDRAULICO", ["ENCANADOR", "BOMBEIRO", "HIDRAULICO", "HIDRAULICA"]],
["PINTOR", ["PINTOR"]],
["CARPINTEIRO DE FORMAS", ["CARPINTEIRO", "CARPINTARIA"]],
["ARMADOR", ["ARMADOR", "FERREIRO", "FERRAGEM"]],
["MONTADOR DE ESTRUTURAS METALICAS", ["MONTADOR", "SERRALHEIRO"]],
["SOLDADOR", ["SOLDADOR"]],
["OPERADOR DE BETONEIRA", ["BETONEIRA"]],
["ENCARREGADO GERAL", ["ENCARREGADO", "MESTRE", "MESTRE DE OBRAS"]],
["ENGENHEIRO CIVIL", ["ENGENHEIRO", "ENGENHEIRA"]],
["VIDRACEIRO", ["VIDRACEIRO", "VIDRO"]],
["GESSEIRO", ["GESSEIRO", "GESSO"]],
["AZULEJISTA", ["AZULEJISTA", "LADRILHISTA", "LADRILHEIRO", "ASSENTADOR DE CERAMICA", "ASSENTADOR DE PISO", "ASSENTADOR DE PORCELANATO", "ASSENTADOR DE REVESTIMENTO", "ASSENTADOR DE AZULEJO"]],
["TELHADISTA", ["TELHADISTA", "TELHADO", "COBERTURA"]],
["JARDINEIRO", ["JARDINEIRO", "JARDIM", "PAISAG"]]
];
var j = /ADMINISTRAT|FINANCEIR|ESCRITORI|COMPRAS|RECURSOS HUMAN|\bRH\b|CONTABIL|CONTADOR|COMERCIAL|VENDAS|SECRETARI|ESTAGIARI|RECEPC|ALMOXARIF|GERENTE|DIRETOR|ANALISTA|TECNICO DE SEGURANC|ADVOGAD|ASSISTENTE SOCIAL|MOTORISTA|VIGIA|PORTEIR|COZINHEIR/;
var k = /^(OPERADOR|AUXILIAR|AJUDANTE|MONTADOR|OFICIAL|ASSENTADOR)$/;
function l(x) {
x = x.replace(/^((MEI[OA]|1\/2|½)[\s-]*OFICIAL|AJUDANTE|AJUD|AUXILIAR|AUX|SERVENTE|SERV|PEAO)\b.*/, "SERVENTE");
x = x.replace(/^(ENCARREGADO|MESTRE|CONTRA[\s-]*MESTRE|CHEFE|SUPERVISOR|LIDER|ENCARR)\b.*/, "ENCARREGADO GERAL");
if (x === "OFICIAL") x = "PEDREIRO";
return x;
}
function m(x, y) {
var z = e(x), A = e(y);
if (!z) return 0;
if (j.test(z)) return 0;
z = l(z); A = l(A);
if (z === A) return 100;
var B = A.split(" ")[0], C = new RegExp("(^| )" + B.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "( |$)");
if (A.indexOf(z) >= 0 || (B.length >= 4 && C.test(z))) {
if (k.test(B)) {
var D = A.split(" ").slice(1).filter(function (L) { return L.length >= 4 && L !== "COM"; });
var E = D.some(function (L) { return z.indexOf(L) >= 0; });
return E ? 60 : 0;
}
return 60;
}
for (var F = 0; F < i.length; F++) {
var G = e(i[F][0]), H = i[F][1];
var I = (A.indexOf(G.split(" ")[0]) >= 0);
var J = H.some(function (L) { return z.indexOf(e(L)) >= 0; });
var K = H.some(function (L) { return A.indexOf(e(L)) >= 0; });
if (J && (I || K)) return 40;
}
return 0;
}
function n(x) {
var y = Array.isArray(x && x.subetapas) ? x.subetapas : [], z = {}, A = {}, B = 0;
y.forEach(function (G) { if (G && G.id) { z[G.id] = true; A[G.id] = 0; } });
(x.itens || []).forEach(function (G) {
var H = G && G.subEtapaId;
if (H && z[H]) A[H]++; else B++;
});
var C = [], D = {}, E = null;
function F(G, H, I) {
return { id: G, nome: H, tipo: I, prof: {}, homensDiaEstim: 0, nComQtd: 0, nExatos: 0, nSemBaseMO: 0 };
}
y.forEach(function (G) {
if (!G || !G.id || !A[G.id] || D[G.id]) return;
D[G.id] = F(G.id, G.nome || "Sub etapa", "subetapa");
C.push(D[G.id]);
});
if (!C.length) return null;
if (B > 0) { E = F(x.id + "~g", "Serviços gerais da etapa", "soltos"); C.unshift(E); }
return { lista: C, de: function (G) { var H = G && G.subEtapaId; return (H && z[H]) ? D[H] : E; } };
}
function o(x, y, z, A, B) {
if (!x) return;
if (z > 0) { x.nComQtd++; if (A.exato) x.nExatos++; }
if (A.exato) {
for (var C in A.prof) { var D = x.prof[C] || (x.prof[C] = { hh: 0, custoHora: 0 }); D.hh += A.prof[C].hh; if (!D.custoHora) D.custoHora = A.prof[C].custoHora; }
} else if (z > 0) {
var E = c(y.custoMO) * z;
if (E > 0) x.homensDiaEstim += E / B; else x.nSemBaseMO++;
}
}
function p(x, y, z) {
var A = 0;
for (var B in x.prof) { var C = x.prof[B].hh / y; x.prof[B].homensDia = C; if (C > A) A = C; }
if (x.homensDiaEstim > A) A = x.homensDiaEstim;
x.homensDia = A;
x.temBaseMO = A > 0;
x.duracaoNatural = x.temBaseMO ? Math.max(1, Math.ceil(A)) : 0;
x.duracao = x.temBaseMO ? Math.max(1, Math.round(x.duracaoNatural * z)) : 0;
x.exato = x.nComQtd > 0 && x.nExatos === x.nComQtd;
}
function q(x) {
if (x && typeof x === "object" && !Array.isArray(x)) return x;
var y = {};
if (Array.isArray(x)) for (var z in x) if (Object.prototype.hasOwnProperty.call(x, z)) y[z] = x[z];
return y;
}
var r = "duração vem das subetapas";
var s = "não estimável (sem base de mão de obra)";
function t() {
var x = w._deps;
if (x && x.Propria) return x.Propria;
if (typeof Bases !== "undefined" && Bases && typeof Bases.obter === "function") {
var y = (typeof Bases.extras === "function")
? Bases.extras().some(function (z) { return z && String(z.fonte).toUpperCase() === "PROPRIA"; })
: true;
if (!y) return null;
return { obter: function (z) { return Bases.obter("PROPRIA", String(z)); } };
}
return null;
}
function u(x) { return /COMPOSI/.test(e(x && x.tipo)) || /COMPOSI/.test(e(x && x.categoria)); }
function v(x) {
if (!x) return 0;
var y = c(x.custoMO), z = y + c(x.custoMAT) + c(x.custoEQ);
return (z > 0 && y > 0) ? y / z : 0;
}
var w = {
DEFAULTS: {
jornadaH: 8,
diasUteisSemana: 5,
diasUteisMes: 22,
paralelismo: 0.15,
toleranciaPct: 5,
dataInicio: null,
dataEntrega: null,
encargosPct: 68,
diariaMin: 150,
coberturaMin: 55,
colaboradores: []
},
_deps: { Analitico: null, Cronograma: null, Propria: null },
_A: function () { return this._deps.Analitico || a.Analitico || null; },
_C: function () { return this._deps.Cronograma || a.Cronograma || null; },
profDe: h, ehMoPura: g, _score: m,
MOTIVO_SUBETAPAS: r, MOTIVO_SEM_BASE: s,
hhDoItem: function (x, y) {
y = y || this._A();
var z = c(x.quantidade), A = {}, B = false, C = null;
var D = t();
var E = e(x && (x.baseFonte || x.origem));
if (E && !/^PROPRI/.test(E)) D = null;
function F(K, L) {
var M = h(K.descricao), N = A[M] || (A[M] = { hh: 0, custoHora: 0 });
N.hh += c(K.coeficiente) * L;
if (!N.custoHora) N.custoHora = c(K.custoUnitario);
B = true;
}
function G(K, L, M) {
var N = y.obter(String(K)); if (!N || !N.insumos) return;
N.insumos.forEach(function (O) {
var P = c(O.coeficiente);
if (b(O.unidade) === "h" && g(O.descricao)) {
F(O, L);
} else if (O.tipo === "COMPOSICAO" && !g(O.descricao) && y.tem(O.codigo) && !M[O.codigo]) {
M[O.codigo] = 1; G(O.codigo, L * P, M); delete M[O.codigo];
}
});
}
function H(K, L, M) {
(Array.isArray(K.insumos) ? K.insumos : []).forEach(function (N) {
if (!N) return;
var O = c(N.coeficiente);
if (b(N.unidade) === "h" && g(N.descricao)) { F(N, L); return; }
if (!u(N) || g(N.descricao) || !(O > 0) || N.codigo == null) return;
var P = String(N.codigo), Q = e(N.fonte);
if (Q === "PROPRIA") {
var R = D && D.obter(P);
if (R && Array.isArray(R.insumos) && !M["P:" + P]) { M["P:" + P] = 1; H(R, L * O, M); delete M["P:" + P]; }
} else if ((!Q || Q.indexOf("SINAPI") === 0) && y && y.tem && y.tem(P) && !M[P]) {
M[P] = 1; G(P, L * O, M); delete M[P];
}
});
}
if (y && x.codigo != null && y.tem && y.tem(x.codigo)) {
C = "analitico";
G(x.codigo, z, {});
} else if (D && x.codigo != null && String(x.codigo) !== "") {
var I = null;
try { I = D.obter(String(x.codigo)); } catch (K) { I = null; }
if (I && Array.isArray(I.insumos)) {
C = "propria";
var J = {}; J["P:" + String(x.codigo)] = 1;
H(I, z, J);
}
}
return { prof: A, exato: B, origem: C, propriaConsultada: !!D };
},
_moUnit: function (x, y, z) {
var A = c(x.custoMO);
if (A + c(x.custoMAT) + c(x.custoEQ) > 0) return { valor: A, derivado: false };
var B = null;
try {
if (y && y.origem === "analitico" && z && z.obter) B = z.obter(String(x.codigo));
else if (y && y.origem === "propria") { var C = t(); B = C ? C.obter(String(x.codigo)) : null; }
} catch (E) { B = null; }
var D = v(B);
return D > 0 ? { valor: c(x.custoUnitario) * D, derivado: true } : { valor: 0, derivado: false };
},
custoDiaProf: function (x, y, z) {
var A = z.colaboradores || [], B = c(z.jornadaH) || 8, C = c(z.diasUteisMes) || 22;
var D = 1 + (c(z.encargosPct) || 0) / 100, E = [], F = false;
A.forEach(function (I) {
if (I.status && I.status !== "ativo") return;
var J = m(I.funcao, x); if (J < 40) return;
var K = c(I.remuneracao) || c(I.salario), L = String(I.unidadeRem || "mensal").toLowerCase(), M;
if (L === "diaria" || L === "diária") M = K;
else if (L === "hora") M = K * B;
else M = K / C;
if (M <= 0) return;
var N = String(I.tipoContrato || "").toLowerCase(), O;
if (/clt|mensal|efetiv|registrad/.test(N)) O = true;
else if (/diarist|autonom|\bpj\b|empreit|terceir|avuls|hora/.test(N)) O = false;
else O = (L !== "diaria" && L !== "diária" && L !== "hora");
if (D > 1 && O) { M *= D; F = true; }
E.push(M);
});
if (E.length) {
var G = E.reduce(function (I, J) { return I + J; }, 0) / E.length;
return { valor: G, fonte: "real", n: E.length, comEncargo: F };
}
var H = (c(y) || 0) * B;
if (H <= 0) H = c(z.diariaMin) || 150;
return { valor: H, fonte: "sinapi", n: 0 };
},
simular: function (x, y) {
var z = this, A = this._C(), B = this._A();
var C = {}; for (var D in this.DEFAULTS) C[D] = this.DEFAULTS[D];
if (x && x.execucao && x.execucao.params) for (D in x.execucao.params) if (x.execucao.params[D] != null) C[D] = x.execucao.params[D];
if (y) for (D in y) if (y[D] != null) C[D] = y[D];
if (A && A.diasSemanaEfetivo) C.diasUteisSemana = A.diasSemanaEfetivo(C.diasUteisSemana);
var E = c(C.jornadaH) || 8;
var F = z.custoDiaProf("SERVENTE", 0, C).valor || 220;
var G = (x && x.cronograma && x.cronograma.params) || {};
var H = G.opcionaisNoPrazo === false;
var I = 0, J = 0;
var K = (x.etapas || []).map(function (ya) {
var za = {}, Aa = 0, Ba = 0, Ca = 0, Da = 0, Ea = 0, Fa = 0, Ga = 0, Ha = 0;
var Ia = n(ya);
(ya.itens || []).forEach(function (Ka) {
var La = c(Ka.quantidade);
Ca += La * c(Ka.custoUnitario);
var Ma = z.hhDoItem(Ka, B);
var Na = (La > 0) ? z._moUnit(Ka, Ma, B) : { valor: 0, derivado: false };
if (La > 0 && Na.derivado && !Ka.qtdPendente) { I += La * Na.valor; J++; }
if (La > 0) { Da++; if (Ma.exato) { Ea++; Fa += La * Na.valor; } }
if (Ma.exato) {
for (var Oa in Ma.prof) { var Pa = za[Oa] || (za[Oa] = { hh: 0, custoHora: 0 }); Pa.hh += Ma.prof[Oa].hh; if (!Pa.custoHora) Pa.custoHora = Ma.prof[Oa].custoHora; }
} else if (La > 0) {
var Qa = c(Ka.custoMO) * La;
if (Qa > 0) { Aa += Qa; Ba += Qa / F; }
else { Ga += La * c(Ka.custoUnitario); Ha++; }
}
if (Ia) o(Ia.de(Ka), Ka, La, Ma, F);
});
var Ja = (A && A.classificar) ? A.classificar((ya.itens && ya.itens[0] && ya.itens[0].descricao) || ya.nome) : null;
return {
id: ya.id, codigo: ya.codigo, nome: ya.nome,
categoria: Ja ? Ja.id : "outros", cor: Ja ? Ja.cor : "#94a3b8",
prof: za, moEstimR: Aa, homensDiaEstim: Ba, custoDireto: Ca,
nComQtd: Da, nExatos: Ea, orcadoMOExato: Fa,
custoSemBaseMO: Ga, nSemBaseMO: Ha,
folhas: Ia ? Ia.lista : [],
opcional: !!ya.opcional, foraDoPrazo: H && !!ya.opcional
};
});
K.forEach(function (ya) {
var za = 0;
for (var Aa in ya.prof) { var Ba = ya.prof[Aa].hh / E; ya.prof[Aa].homensDia = Ba; if (Ba > za) za = Ba; }
if (ya.homensDiaEstim > za) za = ya.homensDiaEstim;
ya.temBaseMO = za > 0;
ya.duracaoNatural = ya.temBaseMO ? Math.max(1, Math.ceil(za)) : 0;
});
function L(ya) {
var za = 0, Aa = null;
K.forEach(function (Ba) {
if (Ba.foraDoPrazo) { Ba._ini = null; Ba._fim = null; return; }
var Ca = Ba[ya];
if (!Aa) Ba._ini = 0; else { var Da = Math.floor((c(C.paralelismo) || 0) * Aa[ya]); Ba._ini = Math.max(0, Aa._ini + Aa[ya] - Da); }
Ba._fim = Ba._ini + Ca; if (Ba._fim > za) za = Ba._fim;
Aa = Ba;
});
return za;
}
var M = L("duracaoNatural");
var N = null;
if (C.dataInicio && C.dataEntrega && A && A.addDiasUteis) {
N = z._diasUteisEntre(C.dataInicio, C.dataEntrega, C.diasUteisSemana, A);
}
var O = N && N > 0 ? "prazo" : "equipe";
var P = (O === "prazo" && M > 0) ? Math.min(1, N / M) : 1;
K.forEach(function (ya) { ya.folhas.forEach(function (za) { p(za, E, P); }); });
K.forEach(function (ya) {
var za = ya.temBaseMO ? Math.max(1, Math.round(ya.duracaoNatural * P)) : 0;
ya.duracao = za;
ya.equipe = {}; ya.custoMO = 0; ya.custoMOReal = 0; ya.orcadoMOReal = 0; ya.custoMORealSemBase = 0;
var Aa = za || 1;
for (var Ba in ya.prof) {
var Ca = ya.prof[Ba];
var Da = Math.max(1, Math.ceil(Ca.homensDia / Aa));
var Ea = z.custoDiaProf(Ba, Ca.custoHora, C);
Ca.equipe = Da; Ca.custoDia = Ea.valor; Ca.fonteCusto = Ea.fonte; Ca.comEncargo = !!Ea.comEncargo;
Ca.custo = Ca.homensDia * Ea.valor;
Ca.orcadoProf = Ca.hh * (c(Ca.custoHora) || 0);
ya.equipe[Ba] = Da; ya.custoMO += Ca.custo;
if (Ea.fonte === "real") {
if (Ca.orcadoProf > 0) { ya.custoMOReal += Ca.custo; ya.orcadoMOReal += Ca.orcadoProf; }
else { ya.custoMORealSemBase += Ca.custo; }
}
}
if (ya.moEstimR > 0) {
ya.equipeEstim = Math.max(1, Math.ceil(ya.homensDiaEstim / Aa));
ya.custoMOEstim = ya.moEstimR;
ya.custoMO += ya.custoMOEstim;
}
});
var Q = L("duracao");
var R = C.dataInicio ? new Date(C.dataInicio + "T00:00:00") : new Date();
var S = (A && A._feriadosDe) ? A._feriadosDe(z._paramsFeriado(x), R, Q) : { mapa: {} };
if (A && A.addDiasUteis) {
var T = 0;
while (A.diaUtil && !A.diaUtil(R, C.diasUteisSemana, S.mapa) && T++ < 40) R.setDate(R.getDate() + 1);
K.forEach(function (ya) {
if (ya.foraDoPrazo) { ya.dataInicio = null; ya.dataFim = null; return; }
ya.dataInicio = A.addDiasUteis(R, ya._ini, C.diasUteisSemana, S.mapa); ya.dataFim = A.addDiasUteis(R, ya._fim, C.diasUteisSemana, S.mapa);
});
}
var U = {}, V = 0, W = 0, X = 0, Y = 0, Z = 0, _ = 0;
var $ = 0, aa = 0, ba = false, ca = 0, da = 0, ea = 0;
K.forEach(function (ya) {
V += ya.custoMO; $ += ya.nExatos; aa += ya.nComQtd; X += ya.orcadoMOExato;
Y += ya.custoMOReal || 0; Z += ya.orcadoMOReal || 0; ea += ya.custoSemBaseMO || 0; _ += ya.custoMORealSemBase || 0;
if (ya.temBaseMO) ca++; else da++;
for (var za in ya.prof) { W += ya.prof[za].custo || 0; if (ya.prof[za].comEncargo) ba = true; }
for (var Aa in ya.equipe) U[Aa] = Math.max(U[Aa] || 0, ya.equipe[Aa]);
if (ya.equipeEstim) U["equipe geral (estimada)"] = Math.max(U["equipe geral (estimada)"] || 0, ya.equipeEstim);
});
var fa = null;
K.forEach(function (ya) {
if (ya.foraDoPrazo || !(ya.duracao > 0) || ya._ini == null) return;
var za = ya._ini, Aa = 0, Ba = {}, Ca = [];
K.forEach(function (Da) {
if (Da.foraDoPrazo || !(Da.duracao > 0) || Da._ini == null || !(Da._ini <= za && za < Da._fim)) return;
Ca.push(Da.nome);
for (var Ea in Da.equipe) { Aa += Da.equipe[Ea]; Ba[Ea] = (Ba[Ea] || 0) + Da.equipe[Ea]; }
if (Da.equipeEstim) { Aa += Da.equipeEstim; Ba["equipe geral (estimada)"] = (Ba["equipe geral (estimada)"] || 0) + Da.equipeEstim; }
});
if (!fa || Aa > fa.pessoas) {
fa = { pessoas: Aa, dia: za, etapas: Ca, equipe: Ba,
data: (A && A.addDiasUteis) ? A.addDiasUteis(R, za, C.diasUteisSemana, S.mapa) : null };
}
});
var ga = Z > 0;
var ha = ga;
var ia = c(C.toleranciaPct) || 5;
var ja = ha ? (Y - Z) : 0;
var ka = ha ? (ja / Z) * 100 : 0;
var la = !ha ? "sem-base" : (Math.abs(ka) <= ia ? "dentro" : (ka > 0 ? "acima" : "abaixo"));
var ma = X > 0 ? (Z / X) * 100 : 0;
var na = ha && ma < (c(C.coberturaMin) || 55);
var oa = ca === 0;
var pa = aa > 0 ? Math.round($ / aa * 100) : 0;
var qa = 0;
if (typeof Orcamento !== "undefined" && Orcamento.totais) { try { qa = c(Orcamento.totais(x).mo); } catch (ya) {} }
if (!qa) { (x.etapas || []).forEach(function (ya) { (ya.itens || []).forEach(function (za) { qa += c(za.custoMO) * c(za.quantidade); }); }); }
qa += I;
var ra = !!(C.dataEntrega && (!N || N <= 0));
var sa = (O !== "prazo" || oa) ? null : (Q <= N + 0.5);
var ta = K.slice().sort(function (ya, za) { return za.custoMO - ya.custoMO; }).slice(0, 5)
.map(function (ya) { return { nome: ya.nome, custoMO: Math.round(ya.custoMO), duracao: ya.duracao }; });
var ua = [];
if (oa) {
ua.push("Este orçamento não tem coeficientes de mão-de-obra (base estadual GOINFRA/SEINFRA/própria, ou itens sem custo de MO). O agente não consegue dimensionar equipe nem prazo por aqui — use itens com composição SINAPI, ou informe a produtividade manualmente. Os valores abaixo NÃO são uma estimativa de obra.");
} else if (!ha) {
if (X > 0) ua.push("Há itens SINAPI, mas nenhuma DIÁRIA REAL cadastrada no RH que case as profissões — o custo simulado usou a própria referência SINAPI (comparar SINAPI × SINAPI daria sempre 0%). Cadastre sua equipe em RH para checar custo real × orçado.");
else ua.push("Nenhum item com composição SINAPI para reconciliar o custo de MO — a base é própria/estadual. O prazo/equipe abaixo saem das quantidades e da MO-R$ do orçamento; para checar custo × orçado, use itens SINAPI + equipe no RH.");
} else if (la === "acima") {
ua.push("A mão-de-obra com diária real está " + ka.toFixed(1) + "% ACIMA do orçado (na porção reconciliável). Foque nas etapas de maior custo (abaixo).");
ua.push("Opções: renegociar a diária das profissões mais caras, aumentar produtividade, ou repassar o excedente ao BDI/contrato.");
} else if (la === "abaixo") {
ua.push("A MO com diária real está " + Math.abs(ka).toFixed(1) + "% ABAIXO do orçado" + (ba ? " (já com os encargos patronais de " + (c(C.encargosPct) || 0) + "% aplicados às suas diárias CLT)." : ". ⚠ Confira se as diárias no RH já incluem os encargos — senão a folga pode ser só o encargo a pagar."));
ua.push("Se a folga for real, dá pra adiantar o prazo (mais frentes) ou guardar como contingência.");
} else {
ua.push("A MO com diária real fecha DENTRO do orçado (desvio " + ka.toFixed(1) + "%, na porção reconciliável). Coerente com o previsto.");
}
if (na) ua.push("⚠ Reconciliação PARCIAL: só " + Math.round(ma) + "% do custo de MO-SINAPI tem diária real cadastrada. O veredito vale só p/ essa parte — cadastre as demais profissões no RH.");
if (_ > 0) ua.push("⚠ Algumas profissões têm diária real cadastrada mas a linha de MO do SINAPI vem sem preço (custo-hora 0) — R$ " + Math.round(_) + " de custo real ficaram FORA do veredito por não haver orçado-SINAPI p/ comparar.");
if (da > 0 && !oa) ua.push("⚠ " + da + " etapa(s) de base estadual sem coeficiente de MO NÃO entram no prazo nem na equipe (aparecem como “não estimável”). O prazo/equipe cobrem só o restante.");
if (ra) ua.push("⚠ Data de entrega inválida (anterior ao início) — ignorada; mostrando o prazo natural da obra.");
else if (O === "prazo" && !oa) {
if (sa) { if (M > N) ua.push("Para bater a entrega, a equipe foi reforçada (veja a equipe de pico). Sem reforço, a obra levaria ~" + M + " dias úteis."); }
else ua.push("⚠ A data de entrega NÃO é alcançável com este dimensionamento: o mínimo é ~" + Q + " dias úteis (você pediu " + N + "). Reveja o escopo, o paralelismo, ou a data.");
}
var va = [], wa = 0, xa = 0;
K.forEach(function (ya) { if (ya.foraDoPrazo) { wa++; xa += c(ya.duracao); } });
if (O === "equipe" && !oa) {
va.push("Este prazo usa a equipe MÍNIMA: 1 pessoa de cada profissão em cada etapa, e as etapas uma depois da outra (sobreposição de " + Math.round((c(C.paralelismo) || 0) * 100) + "%). Não é o prazo do Cronograma. Para o agente dizer quantas pessoas de cada profissão cabem numa data, preencha “Entrega desejada” e clique em Recalcular.");
}
if (wa > 0) {
va.push(wa + " etapa(s) opcional(is) ficaram FORA do prazo, como no Cronograma (lá, “contar opcionais no prazo” está desligado). Se forem contratadas, pedem mais ~" + xa + " dia(s) útil(eis) de trabalho com a equipe mínima.");
}
if (J > 0) {
va.push("A MO orçada de " + J + " item(ns) saiu da PROPORÇÃO de mão de obra da composição (R$ " + Math.round(I) + "): a base de preços desses itens não separa mão de obra de material, e a proporção vem da composição analítica ou própria que foi lida.");
}
return {
picoSimultaneo: fa, recados: va,
orcadoMODerivado: I, nItensMODerivado: J,
etapas: K, params: C, modo: O, metaAtingida: sa, entregaInvalida: ra,
prazoNatural: M, prazoAlvo: N, prazoDias: Q,
prazoSemanas: Math.max(1, Math.ceil(Q / (c(C.diasUteisSemana) || 5))),
dataInicio: R, dataFim: (A && A.addDiasUteis) ? A.addDiasUteis(R, Q, C.diasUteisSemana, S.mapa) : null,
equipePico: U,
custoMOSimulado: V, orcadoMO: qa,
custoMOExato: W, orcadoMOExato: X,
custoMOReal: Y, orcadoMOReal: Z, temDiariaReal: ga,
reconConfiavel: ha, coberturaBaixa: na, reconCobPct: ma,
semBaseMO: oa, nEtapasSemBase: da, custoSemBaseMO: ea, custoMORealSemBase: _,
desvio: ja, desvioPct: ka, status: la, tolerancia: ia,
rankingCusto: ta, sugestoes: ua,
cobertura: { exatos: $, total: aa, pct: pa }
};
},
aplicarNoCronograma: function (x, y, z) {
var A = (typeof a !== "undefined" && a.Cronograma) ? a.Cronograma : null, B = [];
if (A && typeof A.travaGravador === "function" && x && typeof x === "object") {
var C = [];
(y || []).forEach(function (G) {
var H = G ? A.travaGravador(x, G.id, "etapa", (z && z.orc) || null) : null;
if (H) B.push({ etapaId: G.id, motivo: H }); else C.push(G);
});
if (B.length) {
var D = this.aplicarNoCronograma(x, C, z);
D.puladas += B.length;
D.travadas = B;
return D;
}
}
if (z && z.rede === true) return this._aplicarRede(x, y);
x.duracoes = x.duracoes || {};
x.duracoesAgente = x.duracoesAgente || {};
x.iaMotivos = x.iaMotivos || {};
var E = 0, F = y || [];
F.forEach(function (G) {
if (G.temBaseMO && c(G.duracao) > 0) {
x.duracoes[G.id] = G.duracao; x.duracoesAgente[G.id] = "exec";
if (x.iaMotivos[G.id]) delete x.iaMotivos[G.id];
E++;
} else if (x.duracoesAgente[G.id] === "exec") {
delete x.duracoes[G.id]; delete x.duracoesAgente[G.id];
if (x.iaMotivos[G.id]) delete x.iaMotivos[G.id];
}
});
return { enviadas: E, puladas: F.length - E };
},
_aplicarRede: function (x, y) {
x.duracoes = q(x.duracoes);
x.duracoesAgente = q(x.duracoesAgente);
x.iaMotivos = q(x.iaMotivos);
var z = x.sub = q(x.sub);
z.duracoes = q(z.duracoes);
z.agente = q(z.agente);
if (z.iaMotivos != null) z.iaMotivos = q(z.iaMotivos);
var A = { enviadas: 0, puladas: 0, folhasEnviadas: 0, folhasPuladas: 0, folhasPreservadas: 0, detalhe: [] };
(y || []).forEach(function (B) {
var C = (Array.isArray(B.folhas) ? B.folhas : []).filter(function (D) { return D && D.id && D.id !== B.id; });
if (C.length) {
A.puladas++;
A.detalhe.push({ id: B.id, tipo: "etapa", etapaId: B.id, motivo: r });
C.forEach(function (D) {
var E = c(D.duracao != null ? D.duracao : D.duracaoNatural);
var F = z.agente[D.id], G = c(z.duracoes[D.id]) > 0;
if (D.temBaseMO && E > 0) {
if (G && F !== "exec") {
A.folhasPreservadas++;
A.detalhe.push({ id: D.id, tipo: "folha", etapaId: B.id, dias: c(z.duracoes[D.id]),
motivo: F === "ia" ? "definida pela IA" : (F ? "definida por outra fonte (" + F + ")" : "definida por você") });
return;
}
z.duracoes[D.id] = E; z.agente[D.id] = "exec";
if (z.iaMotivos && z.iaMotivos[D.id]) delete z.iaMotivos[D.id];
A.folhasEnviadas++;
} else {
if (F === "exec") {
delete z.duracoes[D.id]; delete z.agente[D.id];
if (z.iaMotivos && z.iaMotivos[D.id]) delete z.iaMotivos[D.id];
}
A.folhasPuladas++;
A.detalhe.push({ id: D.id, tipo: "folha", etapaId: B.id, motivo: s });
}
});
return;
}
if (B.temBaseMO && c(B.duracao) > 0) {
x.duracoes[B.id] = B.duracao; x.duracoesAgente[B.id] = "exec";
if (x.iaMotivos[B.id]) delete x.iaMotivos[B.id];
A.enviadas++;
} else {
if (x.duracoesAgente[B.id] === "exec") {
delete x.duracoes[B.id]; delete x.duracoesAgente[B.id];
if (x.iaMotivos[B.id]) delete x.iaMotivos[B.id];
}
A.puladas++;
A.detalhe.push({ id: B.id, tipo: "etapa", etapaId: B.id, motivo: s });
}
});
return A;
},
_paramsFeriado: function (x) {
var y = (x && x.cronograma && x.cronograma.params) || {};
return {
diasUteisSemana: y.diasUteisSemana || 5,
descontarFeriados: y.descontarFeriados !== false,
feriadosFacultativos: y.feriadosFacultativos !== false,
feriadosExtras: y.feriadosExtras || null
};
},
_diasUteisEntre: function (x, y, z, A) {
var B = new Date(x + "T00:00:00"), C = new Date(y + "T00:00:00"); if (C <= B) return 0;
var D = 0, E = new Date(B.getTime());
while (E < C) { E.setDate(E.getDate() + 1); var F = E.getDay(); if (z >= 7) D++; else if (z === 6) { if (F !== 0) D++; } else { if (F !== 0 && F !== 6) D++; } }
return D;
}
};
a.Execucao = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
