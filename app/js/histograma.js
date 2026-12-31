/*RA:c7f9b3e94f7f85875d27bb4ef4cec590:afc471785c0fa5ea6cbbf2b0e66f91fc*/
(function (a) {
"use strict";
function b(I) { return (typeof I === "number" && isFinite(I)) ? I : 0; }
function c(I) { return Math.round(b(I) * 100) / 100; }
function d(I, J) { return Object.prototype.hasOwnProperty.call(I, J); }
function e(I) {
return I.getFullYear() + "-" + ("0" + (I.getMonth() + 1)).slice(-2) + "-" + ("0" + I.getDate()).slice(-2);
}
function f(I) { return ("0" + I.getDate()).slice(-2) + "/" + ("0" + (I.getMonth() + 1)).slice(-2); }
function g(I, J) {
var K = b(I), L = J == null ? 1 : J;
var M = K < 0; K = Math.abs(K);
var N = K.toFixed(L), O = N.split("."), P = O[0], Q = O.length > 1 ? O[1] : "";
var R = "", S, T = 0;
for (S = P.length - 1; S >= 0; S--) { R = P.charAt(S) + R; if (++T % 3 === 0 && S > 0) R = "." + R; }
return (M ? "-" : "") + R + (Q ? "," + Q : "");
}
function h(I) {
var J = String(I == null ? "" : I).slice(0, 10).split("-");
return J.length === 3 ? J[2] + "/" + J[1] + "/" + J[0] : String(I == null ? "" : I);
}
function i(I) {
return String(I == null ? "" : I).toLowerCase().replace(/[^a-z0-9]/g, "");
}
var j = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function k(I) { return j.test(String(I == null ? "" : I).toUpperCase()); }
function l(I) {
var J = String(I == null ? "" : I).toUpperCase().replace(/\s+/g, " ").trim();
J = J.replace(/\s*-\s*CH[PI]\s*(DIURNO|NOTURNO)?\s*\.?\s*(AF_\d+\/\d+)?\s*$/, "");
J = J.replace(/\s*\.?\s*AF_\d+\/\d+\s*$/, "");
return J.replace(/[\s.\-]+$/, "").trim() || "EQUIPAMENTO";
}
function m(I) {
var J = (typeof I === "number") ? I : parseFloat(String(I == null ? "" : I).replace(",", "."));
return (isFinite(J) && J > 0 && J <= 24) ? J : 0;
}
function n(I) {
var J = new Date(I.getFullYear(), I.getMonth(), I.getDate());
J.setDate(J.getDate() - ((J.getDay() + 6) % 7));
return J;
}
var o = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var p = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function q(I) {
var J = (typeof I === "number") ? I : parseFloat(String(I == null ? "" : I).replace(",", "."));
return (isFinite(J) && J > 0) ? J : 0;
}
function r(I) { return !!(I && typeof I.tem === "function" && typeof I.obter === "function"); }
var s = "sem quantidade no orçamento";
var t = "quantidade ainda pendente de levantamento";
var u = "sem barra no cronograma";
var v = "a composição está na base e não tem linha de mão de obra";
var w = "o código não está na base analítica carregada";
var x = "o serviço não tem código de composição";
var y = "sem hora-homem, e não deu para conferir a composição (nenhuma base analítica chegou a este motor)";
var z = "a leitura da composição falhou";
var A = "a composição própria foi lida e não tem linha de mão de obra do SINAPI (em hora, com coeficiente)";
var B = "o código não está na base analítica carregada nem na base própria desta máquina";
var C = "sem hora de equipamento na composição";
var D = "não deu para separar equipamento: nenhum provedor de insumos foi informado (opc.analitico ou opc.eqDoItem). O histograma de pessoas acima continua valendo, e o operador de máquina aparece nele como profissão.";
var E = { usuario: 1 };
var F = { ia: 1, exec: 1 };
var G = "duração da etapa/subetapa do cronograma (Cronograma._itemEd), que é estimativa — NÃO é produtividade medida";
var H = {
PERIODOS: ["semana", "mes"],
ROTULO_CORTE: "só o que falta fazer: as horas anteriores à data de corte do avanço já foram trabalhadas",
JORNADA_PADRAO: 8,
CRITERIO_EQ: "horas CHP (produtiva) + CHI (improdutiva) do analítico",
FONTE_HH: "hora-homem do SINAPI — analítico, ou a mão de obra SINAPI dentro da composição própria (js/execucao.js)",
FONTE_PRAZO: G,
MOTIVO_SEM_QTD: s, MOTIVO_QTD_PENDENTE: t,
MOTIVO_SEM_BARRA: u,
MOTIVO_SEM_HH: v, MOTIVO_FORA_DA_BASE: w,
MOTIVO_SEM_CODIGO: x, MOTIVO_NAO_CONFERIDO: y,
MOTIVO_FALHA_PROVEDOR: z, MOTIVO_SEM_EQ: C,
MOTIVO_PROPRIA_SEM_HH: A, MOTIVO_FORA_DAS_BASES: B,
_deps: { Cronograma: null },
_C: function () { return this._deps.Cronograma || a.Cronograma || null; },
_unKey: i, _ehMoPura: k, _nomeEquip: l, _segundaDe: n,
_jornadaDe: m, _tetoDe: q, _baseUtil: r,
eqDoItem: function (I, J) {
var K = {}, L = false;
var M = (I && typeof I.quantidade === "number") ? I.quantidade : parseFloat(String((I && I.quantidade) || 0).replace(",", "."));
if (!isFinite(M)) M = 0;
if (!J || !J.tem || !J.obter || !I || I.codigo == null || !J.tem(I.codigo)) return { eq: K, exato: false };
(function N(O, P, Q) {
var R = J.obter(String(O));
if (!R || !R.insumos) return;
R.insumos.forEach(function (S) {
var T = b(typeof S.coeficiente === "number" ? S.coeficiente : parseFloat(String(S.coeficiente || 0).replace(",", ".")));
var U = i(S.unidade);
if ((U === "chp" || U === "chi") && !k(S.descricao)) {
var V = l(S.descricao), W = K[V] || (K[V] = { h: 0, chp: 0, chi: 0 });
W.h += T * P; W[U] += T * P;
L = true;
} else if (S.tipo === "COMPOSICAO" && !k(S.descricao) && J.tem(S.codigo) && !Q[S.codigo]) {
Q[S.codigo] = 1; N(S.codigo, P * T, Q); delete Q[S.codigo];
}
});
})(I.codigo, M, {});
return { eq: K, exato: L };
},
baldes: function (I, J, K) {
var L = Math.max(0, Math.ceil(b(I && I.totalDias)));
var M = [], N = {}, O = [], P, Q = 0;
for (P = 0; P < L; P++) {
var R = K.dia(P);
if (!R || typeof R.getTime !== "function" || isNaN(R.getTime())) { O.push(-1); Q++; continue; }
var S, T, U, V, W;
if (J === "mes") {
S = R.getFullYear() + "-" + ("0" + (R.getMonth() + 1)).slice(-2);
T = o[R.getMonth()] + "/" + String(R.getFullYear()).slice(2);
U = p[R.getMonth()] + "/" + R.getFullYear();
} else {
var X = n(R), Y = new Date(X.getFullYear(), X.getMonth(), X.getDate() + 6);
S = e(X); T = f(X); U = "semana de " + f(X) + " a " + f(Y);
}
var Z = N[S];
if (!Z) {
Z = N[S] = { chave: S, rotulo: T, rotuloLongo: U, i: M.length,
ini: new Date(R.getTime()), fim: new Date(R.getTime()), diasUteis: 0,
_hh: 0, _prof: {}, _h: 0, _eq: {} };
M.push(Z);
}
Z.diasUteis++; Z.fim = new Date(R.getTime());
O.push(Z.i);
}
return { lista: M, doDia: O, semData: Q, totalDias: L };
},
montar: function (I, J) {
J = J || {};
var K = this, L = this._C();
var M = { ok: false, erro: null, avisos: [] };
if (!I || !I.atividades || !I.atividades.length) {
M.erro = "O histograma precisa do cronograma executivo: chame Cronograma.estimar(orc, null, {eap:true}).";
return M;
}
if (typeof J.hhDoItem !== "function") {
M.erro = "Sem a fonte de hora-homem (opc.hhDoItem) não dá para dizer quantas pessoas — e este motor não inventa gente a partir de R$.";
return M;
}
var N = J.calendario || (L && L.calendario ? L.calendario(I) : null);
if (!N || typeof N.dia !== "function") {
M.erro = "Sem calendário do cronograma (data de início) não dá para distribuir as horas no tempo.";
return M;
}
var O = (this.PERIODOS.indexOf(J.periodo) > -1) ? J.periodo : "semana";
if (J.periodo != null && this.PERIODOS.indexOf(J.periodo) < 0) {
M.avisos.push("Período \"" + String(J.periodo) + "\" não existe — usei semana. Os períodos são: " + this.PERIODOS.join(", ") + ".");
}
var P = m(J.jornadaH), Q = "informada (" + P + " h/dia)";
if (!P) {
P = this.JORNADA_PADRAO;
Q = "padrão de " + P + " h/dia (a jornada é da aba Execução — informe opc.jornadaH para mudar)";
if (J.jornadaH != null) M.avisos.push("Jornada \"" + String(J.jornadaH) + "\" fora da faixa (0 a 24 h) — usei o padrão de " + P + " h/dia.");
}
var R = (typeof J.eqDoItem === "function") ? J.eqDoItem
: (J.analitico ? function (qb, rb) { return K.eqDoItem(qb, rb); } : null);
var S = (I.avanco && typeof I.avanco.C === "number" && isFinite(I.avanco.C)) ? I.avanco : null;
var T = S ? Math.max(0, Math.ceil(S.C)) : 0;
var U = 0, V = 0, W = 0, X = 0;
var Y = this.baldes(I, O, N), Z = Y.lista;
var _ = [], $ = {}, aa = {}, ba = 0, ca = 0;
var da = 0, ea = 0, fa = 0, ga = 0, ha = 0, ia = 0, ja = 0;
var ka = 0, la = 0, ma = false, na = 0, oa = 0;
var pa = J.analitico || null, qa = r(pa);
var ra = 0, sa = 0, ta = 0, ua = 0, va = 0, wa = 0;
var xa = 0, ya = 0;
var za = 0, Aa = "", Ba = 0, Ca = "", Da = 0;
var Ea = {}, Fa = {};
I.atividades.forEach(function (qb) {
if (!qb) return;
if (qb.tipo !== "servico") { Ea[qb.id] = qb.fonte || ""; return; }
if (qb.inicio != null && qb.fim != null) Fa[qb.paiId] = b(Fa[qb.paiId]) + 1;
});
var Ga = 0, Ha = 0, Ia = 0, Ja = 0, Ka = 0, La = 0;
var Ma = {};
var Na = {}, Oa = J.semOpcionais === true;
var Pa = 0, Qa = 0, Ra = 0, Sa = 0;
I.atividades.forEach(function (qb) {
if (qb && qb.tipo === "etapa" && qb.opcional) { Na[qb.id] = true; Sa++; }
});
I.atividades.forEach(function (qb) {
if (!qb || qb.tipo !== "servico") return;
var rb = !!Na[qb.etapaId];
if (rb && Oa) { Qa++; return; }
da++;
var sb = b(qb.equipeDias), tb = (qb.valor == null) ? null : b(qb.valor);
if (tb != null) ma = true;
function ub($b) {
ja += sb; if (tb != null) la += tb;
_.push({ id: qb.id, itemId: qb.itemId, etapaId: qb.etapaId, numero: qb.numero,
nome: String(qb.nome == null ? "" : qb.nome).slice(0, 80), codigo: qb.codigo,
unidade: qb.unidade, quantidade: qb.quantidade, equipeDias: sb, valor: tb,
opcional: rb, motivo: $b });
}
if (qb.semBase === true) { ub(b(qb.quantidade) > 0 ? t : s); return; }
if (qb.inicio == null || qb.fim == null) { ub(u); return; }
fa++;
var vb = { id: qb.itemId, codigo: qb.codigo, descricao: qb.nome, unidade: qb.unidade, quantidade: qb.quantidade };
var wb = qb.codigo != null && String(qb.codigo) !== "";
var xb = null;
if (qa && wb) { try { xb = !!pa.tem(qb.codigo); } catch ($b) { xb = null; } }
if (wb) { ra++; if (xb === true) sa++; }
var yb = Ea[qb.paiId] || "", zb = b(Fa[qb.paiId]);
var Ab = d(E, yb), Bb = d(F, yb);
var Cb = null, Db = false;
if (R) {
var Eb = null;
try { Eb = R(vb, pa); } catch ($b) { Eb = null; Db = true; Ba++; if (!Ca) Ca = String(($b && $b.message) || $b); }
if (!Db) Da++;
Cb = (Eb && Eb.eq) || {};
var Fb = false, Gb;
for (Gb in Cb) if (d(Cb, Gb) && b(Cb[Gb].h) > 0) Fb = true;
if (Fb) ga++; else { ha++; Cb = null; }
}
var Hb = null, Ib = false;
try { Hb = J.hhDoItem(vb, pa); } catch ($b) { Hb = null; Ib = true; za++; if (!Aa) Aa = String(($b && $b.message) || $b); }
var Jb = (Hb && Hb.prof) || {}, Kb = 0, Lb;
for (Lb in Jb) if (d(Jb, Lb)) Kb += b(Jb[Lb] && Jb[Lb].hh);
var Mb = !!(Hb && Hb.origem === "propria");
if (wb && Mb) xa++;
if (Kb > 0) {
ea++; ia += sb; if (tb != null) ka += tb;
if (rb) { Pa++; Ra += Kb; }
if (Ab) Ga++; else if (Bb) Ha++; else Ia++;
if (zb > 1) Ka++; else Ja++;
if (!Ab || zb > 1) La++;
Ma[qb.fonte || "?"] = b(Ma[qb.fonte || "?"]) + 1;
} else {
if (Ib) { wa++; ub(z + " (" + Aa + ")"); }
else if (Mb) { va++; ub(A); }
else if (!qa) { wa++; ub(y); }
else if (!wb) { ua++; ub(x); }
else if (xb === false) {
ta++;
if (Hb && Hb.propriaConsultada) { ya++; ub(B); } else ub(w);
}
else { va++; ub(v); }
Jb = {};
if (!Cb) return;
}
var Nb = b(qb.inicio), Ob = b(qb.fim);
var Pb = Math.floor(Nb), Qb = Math.ceil(Ob), Rb = Ob - Nb;
if (Qb <= Pb) Qb = Pb + 1;
if (S) {
if (Qb <= T) W++;
else if (Pb < T) X++;
}
for (var Sb = Pb; Sb < Qb; Sb++) {
var Tb = (Rb > 0) ? (Math.min(Sb + 1, Ob) - Math.max(Sb, Nb)) / Rb : (Sb === Pb ? 1 : 0);
if (!(Tb > 0)) continue;
if (S && Sb < T) {
U += Kb * Tb;
if (Cb) for (var Ub in Cb) if (d(Cb, Ub)) V += b(Cb[Ub].h) * Tb;
continue;
}
var Vb = (Sb >= 0 && Sb < Y.doDia.length) ? Y.doDia[Sb] : -1;
if (Vb < 0) {
na += Kb * Tb;
if (Cb) for (var Wb in Cb) if (d(Cb, Wb)) oa += b(Cb[Wb].h) * Tb;
continue;
}
var Xb = Z[Vb];
for (Lb in Jb) if (d(Jb, Lb)) {
var Yb = b(Jb[Lb] && Jb[Lb].hh) * Tb;
if (!(Yb > 0)) continue;
Xb._prof[Lb] = b(Xb._prof[Lb]) + Yb; Xb._hh += Yb;
$[Lb] = b($[Lb]) + Yb; ba += Yb;
}
if (Cb) for (var Zb in Cb) if (d(Cb, Zb)) {
var _b = b(Cb[Zb].h) * Tb;
if (!(_b > 0)) continue;
Xb._eq[Zb] = b(Xb._eq[Zb]) + _b; Xb._h += _b;
aa[Zb] = b(aa[Zb]) + _b; ca += _b;
}
}
});
var Ta = 0;
Z.forEach(function (qb) { Ta += qb.diasUteis; });
var Ua = q(J.tetoPessoas) || null;
if (J.tetoPessoas != null && J.tetoPessoas !== "" && Ua == null) {
M.avisos.push("Teto \"" + String(J.tetoPessoas) + "\" não é um número de pessoas — ignorei, e nenhum período foi conferido contra teto nenhum.");
}
var Va = [], Wa = [], Xa = [], Ya = null;
var Za = {};
Z.forEach(function (qb) {
var rb = qb.diasUteis ? c(qb._hh / P / qb.diasUteis) : 0;
var sb = {}, tb;
for (tb in qb._prof) if (d(qb._prof, tb)) {
var ub = qb.diasUteis ? c(qb._prof[tb] / P / qb.diasUteis) : 0;
sb[tb] = { hh: c(qb._prof[tb]), pessoas: ub };
if (!Za[tb] || ub > Za[tb].pessoas) Za[tb] = { chave: qb.chave, rotulo: qb.rotulo, pessoas: ub };
}
var vb = (Ua != null && rb > Ua);
var wb = { chave: qb.chave, rotulo: qb.rotulo, rotuloLongo: qb.rotuloLongo,
ini: new Date(qb.ini.getTime()), fim: new Date(qb.fim.getTime()), diasUteis: qb.diasUteis,
hh: c(qb._hh), pessoas: rb, porProfissao: sb, acimaDoTeto: vb };
Va.push(wb); Wa.push(rb);
if (!Ya || rb > Ya.pessoas) Ya = { chave: wb.chave, rotulo: wb.rotulo, rotuloLongo: wb.rotuloLongo, pessoas: rb, hh: wb.hh, diasUteis: wb.diasUteis, i: Va.length - 1 };
if (vb) Xa.push({ chave: wb.chave, rotulo: wb.rotulo, rotuloLongo: wb.rotuloLongo, pessoas: rb, teto: Ua, excesso: c(rb - Ua) });
});
var _a = [];
for (var $a in $) if (d($, $a)) {
_a.push({ nome: $a, hh: c($[$a]),
pessoasMedia: Ta ? c($[$a] / P / Ta) : 0,
pico: Za[$a] || null });
}
_a.sort(function (qb, rb) { return rb.hh - qb.hh || (qb.nome < rb.nome ? -1 : 1); });
var ab, bb = (qa && ra > 0 && sa === 0);
if (!R) {
ab = { ok: false, motivo: D, criterio: this.CRITERIO_EQ, baldes: [], curva: [], equipamentos: [], totalH: 0, pico: null };
} else if (Ba > 0 && Da === 0) {
ab = { ok: false, criterio: this.CRITERIO_EQ, baldes: [], curva: [], equipamentos: [], totalH: 0, pico: null,
motivo: "não deu para conferir equipamento: a leitura da composição falhou nos " + Ba + " serviço(s) conferido(s) (primeiro erro: " + Ca + "). Isto NÃO quer dizer que a obra não tem máquina." };
} else if (bb && ga === 0) {
ab = { ok: false, criterio: this.CRITERIO_EQ, baldes: [], curva: [], equipamentos: [], totalH: 0, pico: null,
motivo: "não deu para conferir equipamento: nenhum dos " + ra + " código(s) deste orçamento está na base analítica carregada — provavelmente a base da UF não foi baixada. Isto NÃO quer dizer que a obra não tem máquina." };
} else {
var cb = [], db = [], eb = null;
Z.forEach(function (qb, rb) {
var sb = {}, tb;
for (tb in qb._eq) if (d(qb._eq, tb)) sb[tb] = { h: c(qb._eq[tb]), maquinas: qb.diasUteis ? c(qb._eq[tb] / P / qb.diasUteis) : 0 };
var ub = qb.diasUteis ? c(qb._h / P / qb.diasUteis) : 0;
cb.push({ chave: qb.chave, rotulo: qb.rotulo, rotuloLongo: qb.rotuloLongo, diasUteis: qb.diasUteis, h: c(qb._h), maquinas: ub, porEquipamento: sb });
db.push(ub);
if (!eb || ub > eb.maquinas) eb = { chave: qb.chave, rotulo: qb.rotulo, maquinas: ub, h: c(qb._h), i: rb };
});
var fb = [];
for (var gb in aa) if (d(aa, gb)) fb.push({ nome: gb, h: c(aa[gb]), maquinasMedia: Ta ? c(aa[gb] / P / Ta) : 0 });
fb.sort(function (qb, rb) { return rb.h - qb.h || (qb.nome < rb.nome ? -1 : 1); });
ab = { ok: true, criterio: this.CRITERIO_EQ, baldes: cb, curva: db, equipamentos: fb,
totalH: c(ca), pico: eb,
cobertura: { servicos: fa, comEquipamento: ga, semEquipamento: ha,
lidos: Da, falhas: Ba },
observacao: "Horas de MÁQUINA (CHP + CHI). O OPERADOR não está aqui: ele é pessoa e entra no histograma de mão de obra, com o Hh que o SINAPI dá por recursão." };
if (ga === 0) {
ab.motivo = "Nenhum dos " + Da + " serviço(s) cuja composição foi LIDA tem hora de equipamento"
+ (Ba > 0 ? " — e em " + Ba + " outro(s) a leitura falhou (" + Ca + "), então esses não foram conferidos" : "") + ".";
}
}
if (Ba > 0) {
M.avisos.push("⚠ A leitura da composição falhou em " + Ba + " serviço(s) ao procurar equipamento (primeiro erro: " + Ca
+ ") — o gráfico de máquina está incompleto, e o que falta NÃO é ausência de máquina.");
}
var hb = da - ea;
var ib = da ? Math.round((ea / da) * 1000) / 10 : 0;
var jb = ia + ja, kb = jb > 0 ? Math.round((ia / jb) * 1000) / 10 : 0;
var lb = ka + la;
var mb = ea ? Math.round((La / ea) * 1000) / 10 : 0;
var nb = {
servicos: da, comHh: ea, semHh: hb, pctServicos: ib,
equipeDias: { com: c(ia), sem: c(ja), pct: kb },
valor: ma ? { com: c(ka), sem: c(la), pct: lb > 0 ? Math.round((ka / lb) * 1000) / 10 : 0 } : null,
hhHeuristicos: 0,
prazo: {
servicos: ea,
janelaDigitada: Ga, janelaAgente: Ha, janelaEstimada: Ia,
sozinhoNaJanela: Ja, dividindoJanela: Ka,
reparticao: Ma, heuristicos: La, pctHeuristica: mb,
criterio: "heurístico = a janela da etapa/subetapa não foi digitada, ou o serviço divide a janela com outro (a fatia sai das equipe-dias)",
fonte: G
},
falhasProvedor: za, erroProvedor: Aa,
naBase: { comCodigo: ra, naBaseCarregada: sa, naBasePropria: xa, foraDaBase: ta, foraDasBases: ya, semCodigo: ua, baseInformada: qa },
motivos: { semHhReal: va, foraDaBase: ta, semCodigo: ua, naoConferido: wa },
fonteHh: this.FONTE_HH,
fontePrazo: G,
fonte: "horas: " + this.FONTE_HH + " | prazo: " + G,
msg: da === 0 ? "O cronograma não tem serviço nenhum."
: (ea + " de " + da + " serviços (" + ib + "%) têm hora-homem " + (xa > 0 ? "de composição (analítico SINAPI ou composição própria)" : "no analítico") + " e formam o histograma"
+ (hb > 0 ? "; " + hb + " ficaram FORA (" + (jb > 0 ? (Math.round((ja / jb) * 1000) / 10) + "% das equipe-dias do cronograma" : "sem equipe-dias") + ")" : "")
+ (ta > 0 ? ", dos quais " + ta + " por o código não estar na base analítica carregada" + (ya > 0 ? " (" + ya + " também não estão na base própria desta máquina)" : "") : "")
+ (wa > 0 ? ", e " + wa + " que NÃO deu para conferir" : "") + ".")
};
if (hb > 0) {
M.avisos.push(hb + " serviço(s) ficaram fora do histograma — eles existem no cronograma"
+ (jb > 0 ? " e valem " + c(ja) + " equipe-dias (" + (Math.round((ja / jb) * 1000) / 10) + "% do total)" : "")
+ (va > 0 ? ". " + va + " sem hora-homem na composição (a composição foi lida)" : "")
+ (ta > 0 ? ". " + ta + " com código FORA da base analítica carregada — baixe a base da UF do orçamento"
+ (ya > 0 ? " (" + ya + " deles também não estão na base própria desta máquina: se forem composições próprias, traga-as — restaure o backup que tem a base própria ou entre na conta da nuvem — porque baixar a SINAPI não as traz)" : "") : "")
+ (ua > 0 ? ". " + ua + " sem código de composição" : "")
+ (wa > 0 ? ". ⚠ " + wa + " NÃO foram conferidos" : "")
+ ". Um serviço sem produtividade rastreável não vira pessoa aqui.");
}
if (za > 0) {
M.avisos.push("⚠ A leitura da composição falhou em " + za + " serviço(s) (primeiro erro: " + Aa
+ "). Esses serviços não foram conferidos — a ausência deles no gráfico NÃO quer dizer que não têm mão de obra.");
}
if (ea > 0 && La > 0) {
M.avisos.push("⚠ O TOTAL de horas vem do analítico SINAPI, mas a DISTRIBUIÇÃO delas no tempo — e portanto o pico — depende do PRAZO estimado: "
+ La + " de " + ea + " serviços (" + mb + "%) do gráfico têm a barra dimensionada por estimativa ("
+ Ia + " com a janela da etapa/subetapa estimada, " + Ka + " dividindo a janela com outro serviço). "
+ "Mudar a duração da etapa muda o pico sem mudar uma hora do orçamento — se o prazo é o que está em discussão, ajuste-o antes de dimensionar alojamento por este gráfico.");
}
if (na > 0) {
M.avisos.push("⚠ " + c(na) + " hora(s)-homem caíram em dias fora do calendário do cronograma e não aparecem no gráfico — isso não deveria acontecer; confira a data de início e a duração da obra.");
}
if (oa > 0) M.avisos.push("⚠ " + c(oa) + " hora(s) de equipamento caíram fora do calendário do cronograma.");
if (Y.semData > 0) M.avisos.push("⚠ " + Y.semData + " dia(s) úteis do cronograma ficaram sem data no calendário e não entraram na conta.");
if (Sa > 0) {
M.avisos.push(Oa
? Sa + " etapa(s) opcional(is) e " + Qa + " serviço(s) delas ficaram FORA deste histograma a seu pedido."
: "⚠ " + Sa + " etapa(s) opcional(is) ENTRAM neste histograma (" + Pa + " serviço(s), " + c(Ra) + " Hh). Se o cliente não contratar, o pico cai.");
}
if (Ua != null && Xa.length) {
M.avisos.push(Xa.length + " período(s) passam do teto de " + Ua + " pessoas — o maior pede " + Ya.pessoas + " pessoas (" + Ya.rotuloLongo + "). Sem nivelar, esse pico não acontece na obra.");
}
M.ok = true;
M.tudoFeito = !!(S && ea > 0 && !(ba > 0) && U > 0);
M.vazio = ea === 0 || M.tudoFeito;
if (M.vazio) {
var ob = " — e inventar pessoas a partir de R$ seria número que a medição derruba.";
if (M.tudoFeito) {
M.motivoVazio = "tudo-feito";
M.avisos.push("Não há mão de obra a dimensionar daqui para a frente: as " + g(U, 1) + " hora(s)-homem deste plano caem todas em dias anteriores à data de corte do avanço"
+ (S && S.corte ? " (" + h(S.corte) + ")" : "") + " — ou seja, o trabalho já foi feito. Isto NÃO quer dizer que o orçamento não tem hora-homem.");
} else if (za > 0 && za >= fa) {
M.motivoVazio = "provedor-falhou";
M.avisos.push("⚠ NÃO DEU PARA CONFERIR: a leitura da composição falhou nos " + za + " serviço(s) conferido(s) (primeiro erro: " + Aa
+ "). Não dá para dizer que este orçamento não tem hora-homem — recarregue o app e tente de novo" + ob);
} else if (!qa) {
M.motivoVazio = "sem-base";
M.avisos.push("⚠ NÃO DEU PARA CONFERIR: nenhuma base analítica chegou a este motor, então a composição dos " + fa
+ " serviço(s) não foi lida. Carregue a base da UF do orçamento (aba SINAPI) e abra o histograma de novo" + ob);
} else if (ra > 0 && sa === 0 && xa === 0) {
M.motivoVazio = "base-nao-carregada";
M.avisos.push("⚠ NÃO DEU PARA CONFERIR: nenhum dos " + ra + " código(s) deste orçamento está na base analítica carregada — provavelmente a base da UF não foi baixada"
+ (ya > 0 ? ", e " + ya + " também não estão na base própria desta máquina (composição própria não vem com a SINAPI: restaure o backup que a tem ou entre na conta da nuvem)" : "") + ". "
+ "Não dá para afirmar que os serviços não têm hora-homem" + ob);
} else {
M.motivoVazio = "sem-hora-homem";
M.avisos.push("Nenhum dos " + fa + " serviço(s) cuja composição foi LIDA tem hora-homem (base própria ou estadual, ou itens sem composição): não há histograma de mão de obra para mostrar" + ob);
}
}
M.avanco = null;
if (S) {
M.avanco = { corte: S.corte || null, C: T, criterio: this.ROTULO_CORTE,
hhFeito: c(U), hhRestante: c(ba), hFeito: c(V),
servicosFeitos: W, servicosParciais: X,
contagem: S.contagem || null };
if (W > 0 || X > 0) {
nb.msg += " Deste total, " + (W > 0 ? W + " serviço(s) já estão concluídos antes da data de corte e ficam FORA do gráfico" : "")
+ (W > 0 && X > 0 ? ", e " : "") + (X > 0 ? X + " serviço(s) entram só com a parte que falta" : "") + ".";
}
M.avisos.unshift("Este histograma mostra SÓ O QUE FALTA: " + g(ba, 1) + " hora(s)-homem depois da data de corte do avanço"
+ (S.corte ? " (" + h(S.corte) + ")" : "")
+ (U > 0 ? ". " + g(U, 1) + " hora(s)-homem ficaram de fora porque caem em dias já trabalhados"
+ (W > 0 ? " (" + W + " serviço(s) inteiros" + (X > 0 ? " e " + X + " pela metade" : "") + ")" : "")
+ ". Dimensionar equipe pelo que já aconteceu é contratar para a semana passada." : "."));
}
M.regua = "obra";
var pb = (I.calendarios && Array.isArray(I.calendarios.usados)) ? I.calendarios.usados.length : 0;
M.frentesProprias = pb;
if (pb > 0) {
M.avisos.push("Esta obra tem " + pb + " frente(s) em calendário próprio: as horas das frentes em regime próprio estão distribuídas pelos dias úteis da OBRA, não pelos dias em que elas trabalham. O total de horas é o mesmo; o dia em que cada uma cai é aproximado.");
}
M.periodo = O;
M.jornadaH = P; M.fonteJornada = Q;
M.dataInicio = I.dataInicio ? new Date(I.dataInicio.getTime()) : null;
M.dataFim = I.dataFim ? new Date(I.dataFim.getTime()) : null;
M.diasUteis = Ta;
M.baldes = Va; M.curva = Wa;
M.pico = Ya; M.media = Ta ? c(ba / P / Ta) : 0;
M.totalHh = c(ba);
M.profissoes = _a;
M.teto = Ua; M.acimaDoTeto = Xa;
M.cobertura = nb; M.semBase = _;
M.equipamento = ab;
return M;
}
};
a.Histograma = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
