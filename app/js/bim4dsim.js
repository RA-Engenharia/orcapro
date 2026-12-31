/*RA:376d8262247f2c34c8d738dbffc1aad5:299352c5c44f5578d0593b2ec6c2d9fd*/
(function (a) {
"use strict";
var b = ["futuro", "execucao", "atrasado", "concluido"];
var c = { futuro: "Não iniciada", execucao: "Em execução", atrasado: "Atrasada", concluido: "Concluída",
demolindo: "Em demolição", removido: "Demolido", existente: "Existente" };
var d = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
var e = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
var f = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var g = {
execucao: "#f59e0b",
critico: "#7c3aed",
atrasado: "#dc2626",
fantasma: "#94a3b8",
demolicao: "#ea580c"
};
var h = { execucao: 0.85, atrasado: 0.92, fantasma: 0.12, demolicao: 0.85, etapaExec: 0.72 };
var i = ["#2563eb", "#16a34a", "#9333ea", "#0891b2", "#ca8a04", "#db2777", "#4f46e5", "#059669",
"#c2410c", "#0d9488", "#7c3aed", "#65a30d", "#be185d", "#1d4ed8", "#b45309"];
function j(ma, na) { return !!ma && Object.prototype.hasOwnProperty.call(ma, na); }
function k(ma) { return (ma && ma.length) ? ma : []; }
function l(ma, na) { var oa = +ma; return isFinite(oa) ? oa : (na || 0); }
function m(ma) { return (ma < 10 ? "0" : "") + ma; }
function n(ma) { return ma < 0 ? 0 : (ma > 1 ? 1 : ma); }
function o(ma) {
if (ma == null || ma === "") return "";
if (typeof ma === "string") {
var na = /^(\d{4})-(\d{2})-(\d{2})/.exec(ma);
if (na) return na[1] + "-" + na[2] + "-" + na[3];
na = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(ma);
if (na) return na[3] + "-" + na[2] + "-" + na[1];
return "";
}
if (typeof ma === "number") ma = new Date(ma);
if (ma && typeof ma.getTime === "function" && isFinite(ma.getTime())) {
return ma.getFullYear() + "-" + m(ma.getMonth() + 1) + "-" + m(ma.getDate());
}
return "";
}
function p(ma) {
var na = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o(ma));
return na ? new Date(+na[1], +na[2] - 1, +na[3], 12, 0, 0) : null;
}
function q(ma, na) { var oa = p(ma); if (!oa) return ""; oa.setDate(oa.getDate() + na); return o(oa); }
function r(ma, na) {
var oa = p(ma), pa = p(na);
if (!oa || !pa) return 0;
return Math.round((pa.getTime() - oa.getTime()) / 864e5);
}
function s(ma, na) {
var oa = p(ma); if (!oa) return "";
var pa = oa.getDate(), qa = new Date(oa.getFullYear(), oa.getMonth() + na, 1, 12);
var ra = new Date(qa.getFullYear(), qa.getMonth() + 1, 0, 12).getDate();
qa.setDate(Math.min(pa, ra));
return o(qa);
}
function t(ma) { var na = o(ma); return na ? na.slice(8, 10) + "/" + na.slice(5, 7) + "/" + na.slice(0, 4) : ""; }
function u(ma) { var na = o(ma); return na ? na.slice(8, 10) + "/" + na.slice(5, 7) : ""; }
function v(ma) { var na = p(ma); return na ? d[na.getDay()] : ""; }
function w(ma) { var na = p(ma); return na ? e[na.getDay()] : ""; }
function x(ma) { var na = p(ma); return na ? f[na.getMonth()] + "/" + String(na.getFullYear()).slice(2) : ""; }
function y(ma, na) { return !ma ? na : (!na ? ma : (ma < na ? ma : na)); }
function z(ma, na) { return !ma ? na : (!na ? ma : (ma > na ? ma : na)); }
function A(ma) {
if (ma && ma.Cronograma) return ma.Cronograma;
if (a.Cronograma) return a.Cronograma;
if (typeof require !== "undefined") { try { return require("./cronograma.js"); } catch (na) {} }
return null;
}
function B(ma, na, oa, pa) {
var qa = (na && na.params && na.params.diasUteisSemana) || 5;
var ra = (na && na.feriados && na.feriados.mapa) || {};
var sa = [], ta = {}, ua = 0, va = oa, wa = 0;
while (va && va <= pa && wa++ < 20000) {
var xa = p(va);
var ya = ma && typeof ma.diaUtil === "function" ? !!ma.diaUtil(xa, qa, ra) : (xa.getDay() !== 0 && xa.getDay() !== 6);
var za = j(ra, va) ? String(ra[va]) : null;
ta[va] = sa.length;
sa.push({ data: va, util: ya, feriado: za, c: ua, dow: xa.getDay() });
if (ya) ua++;
va = q(va, 1);
}
return { dias: sa, idx: ta, dpw: qa, feriados: ra, totalUteis: ua };
}
function C(ma, na) {
if (!na) return 0;
if (j(ma.idx, na)) return ma.dias[ma.idx[na]].c;
if (!ma.dias.length) return 0;
if (na < ma.dias[0].data) return 0;
return ma.totalUteis;
}
function D(ma, na, oa) {
if (!na || !oa || oa < na) return 0;
var pa = q(oa, 1);
return C(ma, pa) - C(ma, na);
}
function E(ma, na, oa, pa) {
var qa = (oa && oa.params && oa.params.diasUteisSemana) || 5;
var ra = (oa && oa.feriados && oa.feriados.mapa) || {};
var sa = q(pa, -1), ta = 0;
while (sa && ta++ < 60) {
var ua = j(ma.idx, sa) ? ma.dias[ma.idx[sa]].util : (na && na.diaUtil ? !!na.diaUtil(p(sa), qa, ra) : true);
if (ua) return sa;
sa = q(sa, -1);
}
return q(pa, -1);
}
function F(ma) {
if (!ma) return 0;
if (ma.lista && typeof ma.lista.length === "number") return ma.lista.length;
return ma.porId && typeof ma.porId === "object" ? Object.keys(ma.porId).length : 0;
}
function G(ma, na) {
var oa = na && na.porId && j(na.porId, ma.id) ? na.porId[ma.id] : null;
if (oa) {
var pa = o(oa.i), qa = o(oa.f);
return { ini: pa || null, fim: qa || null, pct: qa ? 100 : Math.max(0, Math.min(100, l(oa.p, 0))), fonte: "lancado" };
}
var ra = ma.avanco;
if (ra && (ra.estado === "andamento" || ra.estado === "concluida")) {
var sa = ra.estado === "concluida";
return { ini: o(ra.iniReal) || null, fim: sa ? (o(ra.fimReal) || null) : null,
pct: sa ? 100 : Math.max(0, Math.min(100, l(ra.pct, 0))), fonte: "motor" };
}
return { ini: null, fim: null, pct: 0, fonte: null };
}
function H(ma) {
ma = ma || {};
var na = A(ma);
var oa = o(ma.hoje) || o(new Date());
var pa = ma.r || null;
var qa = ma.base || pa;
var ra = [];
var sa = pa;
var ta = pa ? "" : String(ma.erroCronograma || "").slice(0, 200);
if (!sa && na && typeof na.estimar === "function") {
try { sa = na.estimar({ id: "__bim4d", nome: "", etapas: [], cronograma: { params: { dataInicio: oa } } }); } catch (bb) { sa = null; }
}
if (!pa && ta) {
ra.push({ tipo: "cronograma-falhou", msg: "Não consegui calcular o cronograma desta obra (" + ta + "). O 3D está na sequência padrão por tipo de peça, com datas ilustrativas a partir de hoje — não é o cronograma desta obra. Abra a aba Cronograma da obra para ver o problema." });
} else if (!pa) {
ra.push({ tipo: "sem-cronograma", msg: "Sem cronograma ligado: a sequência é a padrão por tipo de peça, com datas ilustrativas a partir de hoje." });
}
var ua = null;
try { ua = (na && sa && typeof na.calendario === "function") ? na.calendario(sa) : null; } catch (bb) { ua = null; }
function va(bb) {
if (ua) { try { return o(ua.dia(Math.max(0, Math.round(bb)))); } catch (cb) {} }
return q(o(sa && sa.dataInicio) || oa, Math.round(bb));
}
var wa = ma.unidade === "semana" ? ((sa && sa.params && sa.params.diasUteisSemana) || 5) : 1;
var xa = (ma.avanco && ma.avanco.corte && F(ma.avanco) > 0) ? ma.avanco : null;
var ya = (pa && pa.avanco && pa.avanco.corte) ? pa.avanco : null;
var za = xa ? o(xa.corte) : "";
var Aa = !!(pa && (xa || ya));
if (!za && ya) za = o(ya.corte);
if (Aa && !za) Aa = false;
var Ba = k(pa && pa.etapas), Ca = {};
k(qa && qa.etapas).forEach(function (bb) { if (bb && bb.id != null) Ca[String(bb.id)] = bb; });
var Da = "", Ea = "";
var Fa = Ba.map(function (bb, cb) {
var db = o(bb.dataInicio), eb = o(bb.dataFim);
var fb = Ca[String(bb.id)] || bb;
var gb = o(fb.dataInicio) || db, hb = o(fb.dataFim) || eb;
var ib = Aa ? G(bb, xa) : null;
Da = y(Da, y(db, gb)); Ea = z(Ea, z(eb, hb));
if (ib) { Da = y(Da, ib.ini); Ea = z(Ea, ib.fim ? q(ib.fim, 1) : ""); }
return { e: bb, eb: fb, A: db, Bx: eb, Ab: gb, Bbx: hb, real: ib, i: cb };
});
var Ga = ma.plano || { elementos: [] };
var Ha = {}, Ia = {}, Ja = {};
var Ka = 0, La = 0, Ma = 0;
Ba.forEach(function (bb) { Ja[String(bb.id)] = true; });
var Na = {}, Oa = [], Pa = {};
k(pa && pa.atividades).forEach(function (bb) {
if (bb && bb.papel === "folha" && bb.tipo !== "etapa" && bb.id != null && bb.etapaId != null && j(Ja, String(bb.etapaId))) {
Na[String(bb.id)] = bb; Oa.push(String(bb.id));
Da = y(Da, o(bb.dataInicio)); Ea = z(Ea, o(bb.dataFim));
if (bb.avanco && (bb.avanco.estado === "andamento" || bb.avanco.estado === "concluida")) {
Da = y(Da, o(bb.avanco.iniReal));
if (bb.avanco.fimReal) Ea = z(Ea, q(o(bb.avanco.fimReal), 1));
}
}
});
k(qa && qa.atividades).forEach(function (bb) {
if (!bb || bb.id == null) return;
Pa[String(bb.id)] = bb;
if (j(Na, String(bb.id))) { Da = y(Da, o(bb.dataInicio)); Ea = z(Ea, o(bb.dataFim)); }
});
var Qa = (ma.elo && ma.elo.porEl) ? ma.elo.porEl : null;
var Ra = k(Ga.elementos).map(function (bb) {
var cb = null, db = Qa ? Qa[String(bb.id)] : null;
if (db && db.noId != null && bb.fase !== "demolir") {
var eb = String(db.noId);
if (j(Ja, eb)) cb = eb;
else if (j(Na, eb)) { cb = eb; Ma++; }
else if (db.etapaId != null && j(Ja, String(db.etapaId))) cb = String(db.etapaId);
}
if (!cb) cb = (bb.etapaId != null && j(Ja, String(bb.etapaId))) ? String(bb.etapaId) : null;
if (cb) Ka++; else if (bb.exato === true) La++;
var fb = bb.fase === "existente" || bb.fase === "demolir" ? bb.fase : null;
if (!cb && fb !== "existente") {
var gb = l(bb.semInicio, 0) * wa, hb = l(bb.semFim, 0) * wa;
var ib = "cat:" + (bb.cat || "outros") + ":" + gb + ":" + hb + (fb === "demolir" ? ":dem" : "");
if (!j(Ia, ib)) {
var jb = va(gb), kb = va(hb);
Ia[ib] = { id: ib, cat: bb.cat || "outros", A: jb, Bx: hb > gb ? kb : jb, demolicao: fb === "demolir" };
Da = y(Da, jb); Ea = z(Ea, hb > gb ? kb : jb);
}
cb = ib;
}
if (cb) Ha[cb] = (Ha[cb] || 0) + 1;
return { id: bb.id, atv: cb, fase: fb };
});
if (!Da) Da = o(sa && sa.dataInicio) || oa;
if (!Ea) Ea = o(sa && sa.dataFim) || Da;
if (za) { Da = y(Da, za); Ea = z(Ea, za); }
var Sa = B(na, sa, Da, z(Ea, q(Da, 1)));
function Ta(bb, cb, db) {
if (!bb) return "";
if (db || !cb || cb <= bb) return bb;
return E(Sa, na, sa, cb);
}
var Ua = Fa.map(function (bb) {
var cb = bb.e, db = !!cb.marco || l(cb.duracao, 0) === 0;
var eb = Ta(bb.A, bb.Bx, db);
var fb = !!bb.eb.marco || l(bb.eb.duracao, 0) === 0;
var gb = Ta(bb.Ab, bb.Bbx, fb);
return {
id: String(cb.id), codigo: cb.codigo == null ? "" : String(cb.codigo), nome: String(cb.nome || "Etapa"),
n: bb.i + 1, categoria: cb.categoria || "outros", corCat: cb.cor || "#94a3b8", corEtapa: i[bb.i % i.length],
inicio: bb.A, termino: eb, fimExcl: bb.Bx, duracao: l(cb.duracao, 0), marco: db,
folga: cb.folga == null ? null : l(cb.folga, 0), critico: !!cb.critico, custo: l(cb.custo, 0),
base: { inicio: bb.Ab, termino: gb, marco: fb },
real: bb.real, reprogramada: !!(bb.real && (bb.A !== bb.Ab || eb !== gb)),
nEl: Ha[String(cb.id)] || 0, estimado: false
};
});
var Va = (a.BIM4D && a.BIM4D.nomeCat) ? a.BIM4D.nomeCat : function (bb) { return bb; };
var Wa = (a.BIM4D && a.BIM4D.corCat) ? a.BIM4D.corCat : function () { return "#94a3b8"; };
Object.keys(Ia).sort(function (bb, cb) { return Ia[bb].A < Ia[cb].A ? -1 : (Ia[bb].A > Ia[cb].A ? 1 : (bb < cb ? -1 : 1)); }).forEach(function (bb, cb) {
var db = Ia[bb], eb = Ta(db.A, db.Bx, db.Bx <= db.A);
Ua.push({
id: bb, codigo: "", nome: (db.demolicao ? "Demolição" : Va(db.cat)) + " (estimado pelo tipo de peça)", n: Ua.length + 1,
categoria: db.cat, corCat: Wa(db.cat), corEtapa: i[(Ba.length + cb) % i.length],
inicio: db.A, termino: eb, fimExcl: db.Bx, duracao: D(Sa, db.A, eb), marco: db.Bx <= db.A,
folga: null, critico: false, custo: 0, base: { inicio: db.A, termino: eb, marco: db.Bx <= db.A },
real: null, reprogramada: false, nEl: Ha[bb] || 0, estimado: true, demolicao: !!db.demolicao
});
});
var Xa = {};
Ua.forEach(function (bb, cb) { if (!bb.estimado) Xa[bb.id] = cb; });
Oa.forEach(function (bb) {
var cb = Na[bb], db = Ua[Xa[String(cb.etapaId)]];
if (!db) return;
var eb = o(cb.dataInicio), fb = o(cb.dataFim);
var gb = Pa[bb] || cb, hb = o(gb.dataInicio) || eb, ib = o(gb.dataFim) || fb;
var jb = !!cb.marco || (!!eb && !(fb > eb));
var kb = !!gb.marco || (!!hb && !(ib > hb));
var lb = Ta(eb, fb, jb), mb = Ta(hb, ib, kb);
var nb = Aa ? G(cb, xa) : null;
Ua.push({
id: bb, codigo: cb.numero == null ? "" : String(cb.numero), nome: String(cb.nome || "Tarefa"),
n: cb.numero == null ? "" : String(cb.numero), pai: db.id, sub: true, tipoNo: cb.tipo,
categoria: cb.categoria || db.categoria, corCat: cb.cor || db.corCat, corEtapa: db.corEtapa,
inicio: eb, termino: lb, fimExcl: fb, duracao: jb ? 0 : D(Sa, eb, lb), marco: jb,
folga: cb.folga == null ? null : l(cb.folga, 0), critico: !!cb.critico, custo: 0, peso: 0,
valor: cb.valor == null ? null : l(cb.valor, 0),
base: { inicio: hb, termino: mb, marco: kb },
real: nb, reprogramada: !!(nb && (eb !== hb || lb !== mb)),
nEl: Ha[bb] || 0, estimado: false
});
db.nFilhas = (db.nFilhas || 0) + 1;
db.nEl += Ha[bb] || 0;
});
var Ya = {};
Ua.forEach(function (bb, cb) { Ya[bb.id] = cb; });
var Za = 0;
Ua.forEach(function (bb) { if (!bb.estimado) Za += bb.custo; });
var _a = Za > 0 ? "custo" : "duracao";
Ua.forEach(function (bb) {
if (bb.estimado || bb.sub) { bb.peso = 0; return; }
bb.peso = _a === "custo" ? bb.custo : (bb.base.marco ? 0 : D(Sa, bb.base.inicio, bb.base.termino));
});
var $a = 0;
Ua.forEach(function (bb) { $a += bb.peso; });
var ab = {
versao: 1, hoje: oa, inicio: Sa.dias.length ? Sa.dias[0].data : Da, fim: Sa.dias.length ? Sa.dias[Sa.dias.length - 1].data : Ea,
eixo: Sa, atividades: Ua, porId: Ya, elementos: Ra,
temReal: Aa, corte: za || null, temCronograma: !!pa, erroCronograma: ta || null,
peso: _a, pesoTotal: $a, avisos: ra,
custoTotal: Za, carimbo: { etapa: Ka, categoria: La, total: Ra.length, tarefa: Ma },
temTarefas: Oa.length > 0,
dataInicioObra: o(pa && pa.dataInicio) || o(sa && sa.dataInicio) || Da,
dataFimObra: pa ? Ta(o(pa.dataInicio), o(pa.dataFim), false) : "",
feriadosNoPeriodo: Sa.dias.filter(function (bb) { return bb.feriado; }).map(function (bb) { return { data: bb.data, nome: bb.feriado, util: bb.util }; }),
diasUteis: Sa.totalUteis
};
return ab;
}
function I(ma, na, oa, pa, qa) {
if (!na) return 0;
if (pa) return qa >= na ? 1 : 0;
if (qa <= na) return 0;
if (qa > oa) return 1;
var ra = D(ma, na, oa);
if (ra <= 0) return qa > oa ? 1 : 0;
return n((C(ma, qa) - C(ma, na)) / ra);
}
function J(ma, na, oa, pa) {
if (!ma || pa < ma) return "futuro";
if (oa) return "concluido";
return pa > na ? "concluido" : "execucao";
}
function K(ma, na, oa, pa) {
var qa = na.real;
if (!qa || !qa.ini || oa <= qa.ini) return 0;
if (qa.fim) {
if (oa > qa.fim) return 1;
var ra = D(ma, qa.ini, qa.fim);
return ra > 0 ? n((C(ma, oa) - C(ma, qa.ini)) / ra) : 1;
}
var sa = D(ma, qa.ini, pa);
var ta = qa.pct / 100;
if (sa <= 0) return ta;
return n(ta * (C(ma, oa) - C(ma, qa.ini)) / sa);
}
function L(ma, na, oa) {
var pa = ma.eixo;
var qa = I(pa, na.base.inicio, na.base.termino, na.base.marco, oa);
var ra = I(pa, na.inicio, na.termino, na.marco, oa);
var sa = ma.temReal && na.real && oa <= ma.corte;
if (sa) {
var ta = K(pa, na, oa, ma.corte), ua;
if (ta >= 1) ua = "concluido";
else if (!na.base.marco && na.base.termino && oa > na.base.termino) ua = "atrasado";
else if (na.base.marco && na.base.inicio && oa > na.base.inicio) ua = "atrasado";
else if (na.real.ini && oa >= na.real.ini) ua = "execucao";
else ua = "futuro";
return { estado: ua, pctPlan: qa, pctReal: ta, pctVig: ra, fonte: "real" };
}
return { estado: J(na.inicio, na.termino, na.marco, oa), pctPlan: qa, pctReal: null, pctVig: ra, fonte: ma.temReal ? "projetado" : "plano" };
}
function M(ma, na) {
var oa = ma.eixo, pa = j(oa.idx, na) ? oa.dias[oa.idx[na]] : null;
var qa = pa ? pa.util : null, ra = pa ? pa.feriado : null;
var sa = null;
if (pa && !qa) sa = ra ? "feriado · " + ra : (pa.dow === 0 ? "domingo" : (pa.dow === 6 ? "sábado" : "sem expediente"));
return { util: qa, feriado: ra, motivo: sa };
}
function N(ma, na) {
var oa = T(ma, na);
var pa = {}, qa = [], ra = [], sa = { futuro: 0, execucao: 0, atrasado: 0, concluido: 0 };
var ta = { futuro: 0, execucao: 0, atrasado: 0, concluido: 0, demolindo: 0, removido: 0, existente: 0 };
var ua = 0, va = 0, wa = 0, xa = 0, ya = 0;
ma.atividades.forEach(function (Ca) {
var Da = L(ma, Ca, oa);
Da.id = Ca.id;
pa[Ca.id] = Da; qa.push(Da);
if (!Ca.estimado && !Ca.sub) sa[Da.estado]++;
if (!Ca.sub && (Da.estado === "execucao" || (Da.estado === "atrasado" && (Da.pctReal || 0) < 1))) ra.push(Ca.id);
ua += Ca.peso * Da.pctPlan;
wa += Ca.peso * Da.pctVig;
va += Ca.peso * (Da.pctReal == null ? Da.pctVig : Da.pctReal);
if (!Ca.estimado && Ca.custo) {
xa += Ca.custo * Da.pctPlan;
ya += Ca.custo * (Da.pctReal == null ? Da.pctVig : Da.pctReal);
}
});
ma.elementos.forEach(function (Ca) {
var Da = O(Ca, pa);
ta[Da] = (ta[Da] || 0) + 1;
});
var za = M(ma, oa);
var Aa = ma.temReal && oa <= ma.corte;
var Ba = ma.atividades.filter(function (Ca) { return Ca.marco && !Ca.estimado && !Ca.sub; }).map(function (Ca) {
return { id: Ca.id, nome: Ca.nome, data: Ca.inicio, atingido: pa[Ca.id].estado === "concluido", estado: pa[Ca.id].estado };
});
return {
data: oa, br: t(oa), diaSemana: v(oa), util: za.util, feriado: za.feriado, motivoNaoUtil: za.motivo,
diaUtilN: za.util ? C(ma.eixo, oa) - C(ma.eixo, ma.dataInicioObra) + 1 : null,
fase: oa < ma.dataInicioObra ? "antes" : (ma.dataFimObra && oa > ma.dataFimObra ? "depois" : "durante"),
real: Aa, atividades: qa, porAtv: pa, ativas: ra, contagem: sa, contagemEl: ta, marcos: Ba,
pctPlan: ma.pesoTotal > 0 ? ua / ma.pesoTotal : null,
pctReal: Aa && ma.pesoTotal > 0 ? va / ma.pesoTotal : null,
pctVig: ma.pesoTotal > 0 ? wa / ma.pesoTotal : null,
custoTotal: ma.custoTotal > 0 ? ma.custoTotal : null,
custoPlan: ma.custoTotal > 0 ? xa : null,
custoReal: Aa && ma.custoTotal > 0 ? ya : null
};
}
function O(ma, na) {
if (ma.fase === "existente") return "existente";
var oa = ma.atv && na[ma.atv] ? na[ma.atv].estado : "futuro";
if (ma.fase === "demolir") {
if (oa === "concluido") return "removido";
if (oa === "execucao" || oa === "atrasado") return "demolindo";
return "existente";
}
return oa;
}
function P(ma, na, oa) {
oa = oa || {};
var pa = oa.cor === "etapa", qa = oa.futuro === "fantasma", ra = oa.criticas !== false;
var sa = oa.etapas || null;
var ta = [], ua = {}, va = 0;
var wa = {}, xa = [];
function ya(za, Aa, Ba) {
if (!j(wa, za)) { wa[za] = { chave: za, cor: Aa, rotulo: Ba, n: 0 }; xa.push(za); }
wa[za].n++;
}
ma.elementos.forEach(function (za) {
var Aa = za.atv != null && j(ma.porId, za.atv) ? ma.atividades[ma.porId[za.atv]] : null;
var Ba = O(za, na.porAtv);
if (Aa && sa && !sa[Aa.id] && !(Aa.pai && sa[Aa.pai])) { ta.push(za.id); return; }
if (oa.soCriticas && !(Aa && Aa.critico)) { ta.push(za.id); return; }
if (oa.soExecucao && !(Ba === "execucao" || Ba === "atrasado" || Ba === "demolindo")) { ta.push(za.id); return; }
if (Ba === "removido") { ta.push(za.id); return; }
if (Ba === "futuro") {
if (!qa) { ta.push(za.id); return; }
ua[za.id] = { cor: g.fantasma, opacidade: h.fantasma };
ya("futuro", g.fantasma, "Não iniciado (fantasma)");
va++; return;
}
va++;
if (Ba === "existente") { ya("existente", null, "Existente (reforma)"); return; }
if (Ba === "demolindo") { ua[za.id] = { cor: g.demolicao, opacidade: h.demolicao }; ya("demolindo", g.demolicao, "Em demolição"); return; }
if (Ba === "atrasado") { ua[za.id] = { cor: g.atrasado, opacidade: h.atrasado }; ya("atrasado", g.atrasado, "Atrasado"); return; }
if (Ba === "execucao") {
if (Aa && Aa.critico && ra) { ua[za.id] = { cor: g.critico, opacidade: h.execucao }; ya("critico", g.critico, "Em execução · crítica"); return; }
if (pa && Aa) { ua[za.id] = { cor: Aa.corEtapa, opacidade: h.etapaExec }; ya("e:" + Aa.id, Aa.corEtapa, Aa.nome + " (em execução)"); return; }
ua[za.id] = { cor: g.execucao, opacidade: h.execucao }; ya("execucao", g.execucao, "Em execução"); return;
}
if (pa && Aa) { ua[za.id] = { cor: Aa.corEtapa, opacidade: 1 }; ya("e:" + Aa.id, Aa.corEtapa, Aa.nome); return; }
ya("concluido", null, "Concluído (material)");
});
return { ocultos: ta, pinturas: ua, visiveis: va, total: ma.elementos.length,
legenda: xa.map(function (za) { return wa[za]; }) };
}
function Q(ma) {
var na = [], oa = [], pa = [], qa = [];
var ra = ma.temReal && ma.corte;
ma.eixo.dias.forEach(function (sa) {
var ta = sa.data, ua = 0, va = 0, wa = 0;
ma.atividades.forEach(function (ya) {
if (!ya.peso) return;
var za = L(ma, ya, ta);
ua += ya.peso * za.pctPlan;
wa += ya.peso * za.pctVig;
va += ya.peso * (za.pctReal == null ? 0 : za.pctReal);
});
var xa = ma.pesoTotal || 0;
na.push(ta);
oa.push(xa > 0 ? Math.round(ua / xa * 1000) / 10 : null);
pa.push(ra && ta <= ma.corte && xa > 0 ? Math.round(va / xa * 1000) / 10 : null);
qa.push(ra && ta >= ma.corte && xa > 0 ? Math.round(wa / xa * 1000) / 10 : null);
});
return { datas: na, plan: oa, real: pa, proj: qa, temReal: !!ra, corte: ma.corte, peso: ma.peso, vazia: !(ma.pesoTotal > 0) };
}
function R(ma, na) {
var oa = 0, pa = 0;
ma.atividades.forEach(function (qa) {
if (qa.estimado || qa.sub || !qa.custo) return;
var ra = L(ma, qa, na);
oa += qa.custo * ra.pctPlan;
pa += qa.custo * (ra.pctReal == null ? ra.pctVig : ra.pctReal);
});
return { plan: oa, real: pa };
}
function S(ma) {
if (!(ma && ma.custoTotal > 0)) return { meses: [], total: 0, temReal: false, vazio: true, motivo: "o orçamento desta obra não tem custo lançado — sem ele não há desembolso (nenhum valor é inventado)." };
var na = ma.inicio, oa = ma.fim, pa = [];
var qa = na.slice(0, 7) + "-01", ra = 0;
var sa = R(ma, na), ta = 0, ua = 0, va = sa.real;
var wa = !!(ma.temReal && ma.corte);
while (qa <= oa && ra++ < 600) {
var xa = s(qa, 1);
var ya = xa > oa ? oa : xa;
var za = R(ma, ya);
var Aa = Math.max(0, za.plan - sa.plan);
ta += Aa;
var Ba = null, Ca = null;
if (wa && qa <= ma.corte) {
var Da = R(ma, ya > ma.corte ? ma.corte : ya).real;
Ba = Math.max(0, Da - va); va = Da;
ua += Ba; Ca = ua;
}
pa.push({ mes: qa.slice(0, 7), rotulo: x(qa), plan: Math.round(Aa * 100) / 100, real: Ba == null ? null : Math.round(Ba * 100) / 100,
acumPlan: Math.round(ta * 100) / 100, acumReal: Ca == null ? null : Math.round(Ca * 100) / 100 });
sa = za;
qa = xa;
}
return { meses: pa, total: Math.round(ma.custoTotal * 100) / 100, temReal: wa, vazio: false, motivo: "" };
}
function T(ma, na) {
var oa = o(na) || ma.inicio;
if (oa < ma.inicio) return ma.inicio;
if (oa > ma.fim) return ma.fim;
return oa;
}
function U(ma, na, oa, pa) {
var qa = T(ma, na), ra = pa < 0 ? -1 : 1, sa;
if (oa === "semana") sa = q(qa, 7 * ra);
else if (oa === "mes") sa = s(qa, ra);
else if (oa === "diaUtil") {
sa = q(qa, ra);
var ta = 0;
while (sa >= ma.inicio && sa <= ma.fim && j(ma.eixo.idx, sa) && !ma.eixo.dias[ma.eixo.idx[sa]].util && ta++ < 40) sa = q(sa, ra);
} else sa = q(qa, ra);
return T(ma, sa);
}
function V(ma, na) { var oa = T(ma, na); return j(ma.eixo.idx, oa) ? ma.eixo.idx[oa] : 0; }
function W(ma, na) {
var oa = ma.eixo.dias.length; if (!oa) return ma.inicio;
var pa = Math.max(0, Math.min(oa - 1, Math.round(+na || 0)));
return ma.eixo.dias[pa].data;
}
function X(ma, na) {
var oa = ma.eixo.dias.length; if (oa <= 1) return 0;
var pa = o(na); if (!pa) return 0;
if (pa <= ma.inicio) return 0;
if (pa > ma.fim) return 1;
return V(ma, pa) / (oa - 1);
}
function Y(ma, na) {
var oa = [];
ma.elementos.forEach(function (pa) {
if (pa.atv === na) { oa.push(pa.id); return; }
var qa = pa.atv != null && j(ma.porId, pa.atv) ? ma.atividades[ma.porId[pa.atv]] : null;
if (qa && qa.pai === na) oa.push(pa.id);
});
return oa;
}
function Z(ma, na) {
for (var oa = 0; oa < ma.elementos.length; oa++) if (ma.elementos[oa].id === na) return ma.elementos[oa].atv;
return null;
}
function _(ma) {
ma = ma || {};
var na = {
fonte: ma.fonte === "plano" ? "plano" : "orcamento",
data: o(ma.data) || "",
cor: ma.cor === "etapa" ? "etapa" : "status",
futuro: ma.futuro === "fantasma" ? "fantasma" : "oculto",
criticas: ma.criticas !== false,
soCriticas: ma.soCriticas === true,
soExecucao: ma.soExecucao === true,
etapas: null,
focar: (typeof ma.focar === "string" && ma.focar.length <= 120) ? ma.focar : ""
};
if (ma.etapas && typeof ma.etapas === "object") {
var oa = {}, pa = 0;
Object.keys(ma.etapas).forEach(function (qa) { if (ma.etapas[qa] === true && qa.length <= 120 && pa < 2000) { oa[qa] = true; pa++; } });
na.etapas = oa;
}
return na;
}
var $ = { isolar: 1, pintar: 1, focar: 1, selecao: 1, limpar: 1 };
var aa = { conjunto: 1, divergencia: 1, avanco: 1, versao: 1 };
var ba = /^#[0-9a-f]{3,8}$/i, ca = 20000;
function da(ma) {
ma = ma || {};
if (typeof ma.modo !== "string" || !j($, ma.modo)) return null;
var na = { modo: ma.modo, chaves: [], mapa: null, dono: "", rotulo: "" };
k(ma.chaves).forEach(function (ra) { if (typeof ra === "string" && ra.length && ra.length <= 200 && na.chaves.length < ca) na.chaves.push(ra); });
if (ma.modo === "pintar") {
var oa = {}, pa = 0, qa = (ma.mapa && typeof ma.mapa === "object") ? ma.mapa : {};
Object.keys(qa).forEach(function (ra) {
if (pa >= ca || !ra || ra.length > 200) return;
var sa = qa[ra];
if (typeof sa === "string" && ba.test(sa)) { oa[ra] = sa; pa++; }
else if (sa && typeof sa === "object" && typeof sa.cor === "string" && ba.test(sa.cor)) {
var ta = +sa.opacidade;
oa[ra] = { cor: sa.cor, opacidade: isFinite(ta) ? Math.max(0, Math.min(1, ta)) : 1 }; pa++;
}
});
if (!pa) return null;
na.mapa = oa;
na.dono = (typeof ma.dono === "string" && j(aa, ma.dono)) ? ma.dono : "espelho";
}
if (typeof ma.rotulo === "string") na.rotulo = ma.rotulo.slice(0, 200);
if ((ma.modo === "isolar" || ma.modo === "focar" || ma.modo === "selecao") && !na.chaves.length) return null;
return na;
}
var ea = { SELECT: 1, TEXTAREA: 1, BUTTON: 1, SUMMARY: 1, A: 1, OPTION: 1, LABEL: 1, DETAILS: 1 };
function fa(ma) {
ma = ma || {};
var na = String(ma.tag || "").toUpperCase(), oa = String(ma.type || "").toLowerCase();
if (ma.editavel) return null;
if (ma.key === "ArrowRight" || ma.key === "ArrowLeft") {
if (na === "SELECT" || na === "TEXTAREA") return null;
if (na === "INPUT" && oa !== "checkbox" && oa !== "radio") return null;
return ma.key === "ArrowRight" ? "prox" : "ant";
}
if (ma.key === " " || ma.key === "Spacebar") {
if (na === "INPUT") return oa === "range" ? "play" : null;
if (j(ea, na)) return null;
return "play";
}
return null;
}
var ga = 30000, ha = 5000;
function ia(ma) {
ma = ma || {};
if (!ma.destacado) return null;
var na = l(ma.agora, 0), oa = l(ma.ultimoEco, 0), pa = l(ma.pendenteDesde, 0);
if (!oa || na - oa >= ga || (pa && na - pa >= ha)) {
return { texto: "3D na outra janela · aguardando a outra janela", classe: "espera",
dica: "A janela do 3D ainda não confirmou o que este painel mandou. Se ela foi fechada ou travou, use “Trazer o 3D de volta”." };
}
if (ma.janelaTemModelo === false && ma.janelaAbrindo) {
return { texto: "3D na outra janela · abrindo o modelo…", classe: "espera", dica: "A janela do 3D respondeu e está reabrindo o modelo guardado nesta obra." };
}
if (ma.janelaTemModelo === false) {
return { texto: "3D na outra janela · aberta, sem modelo", classe: "aviso",
dica: "A janela do 3D respondeu, mas não tem o modelo desta obra: o recado dela diz o que falta (arrastar o arquivo .IFC para lá resolve)." };
}
return { texto: "3D na outra janela · sincronizado", classe: "vivo", dica: "A janela do 3D confirmou a data e as escolhas deste painel." };
}
function ja(ma) {
var na = k(ma), oa = na.slice(0, 3).map(function (pa) { return "“" + String(pa && pa.nome != null ? pa.nome : pa) + "”"; }).join(", ");
return oa + (na.length > 3 ? " e mais " + (na.length - 3) : "");
}
function ka(ma) {
ma = ma || {};
var na = ma.restauro || null;
if (ma.temModelo) {
var oa = ma.simulando === false;
var pa = ma.vivo ? (oa ? "3D da obra · segue a janela principal" : "Simulação 4D · segue o painel da janela principal")
: (oa ? "Esperando a janela principal…" : "Esperando o painel da Simulação 4D na janela principal…");
if (na && k(na.faltando).length) pa += " · Falta o arquivo de " + ja(na.faltando) + " neste aparelho: arraste o .IFC para esta janela.";
return { texto: pa, classe: ma.vivo ? "vivo" : "espera" };
}
if (ma.restaurando || !na) return { texto: "Abrindo o modelo guardado nesta obra…", classe: "espera" };
if (na.semIdb) return { texto: "Este navegador não deixou ler o modelo guardado (armazenamento indisponível). Arraste o arquivo .IFC para esta janela.", classe: "aviso" };
if (k(na.naoDeu).length) {
return { texto: "Não consegui remontar " + k(na.naoDeu).slice(0, 3).map(function (qa) { return "“" + String(qa.nome) + "”" + (qa.motivo ? " (" + qa.motivo + ")" : ""); }).join("; ") +
". Arraste o arquivo .IFC para esta janela, ou use o 3D da janela principal.", classe: "aviso" };
}
if (k(na.faltando).length) {
return { texto: "O arquivo de " + ja(na.faltando) + " não está guardado neste aparelho, e esta janela não consegue reabri-lo sozinha (o modelo pode ser grande demais para guardar, ou ter sido aberto em outro aparelho). Arraste o arquivo .IFC para esta janela." +
(ma.procurando ? " Se ele acabou de ser aberto na janela principal, espere: confiro de novo a cada 3 s." : ""), classe: "aviso" };
}
if (k(na.semRegistro).length) {
return { texto: "O modelo " + ja(na.semRegistro) + " está registrado nesta obra sem o arquivo. Arraste o arquivo .IFC para esta janela.", classe: "aviso" };
}
return { texto: "Nenhum modelo guardado nesta obra. Abra o arquivo .IFC na janela principal com esta obra escolhida, ou arraste o arquivo para esta janela." +
(ma.procurando ? " Esta janela confere de novo a cada 3 s, por até 3 minutos." : " Parei de procurar: feche esta janela e abra o 3D de novo pelo painel da Simulação 4D."), classe: "aviso" };
}
var la = {
ESTADOS: b, ROTULO: c, COR: g, OPAC: h, PALETA: i, SYNC_MS: ga,
acaoDaTecla: fa, seloPainel: ia, seloJanela: ka,
ymd: o, br: t, brCurto: u, diaSemana: v, diaSemanaCurto: w, mesCurto: x,
somaDias: q, somaMeses: s, diasEntre: r,
montar: H, estadoEm: N, estadoAtividade: L, estadoElemento: O,
cena: P, curvaS: Q, desembolso: S,
clampData: T, passo: U, indiceDe: V, dataDoIndice: W, fracao: X,
elementosDe: Y, atividadeDoElemento: Z, opcoes: _, foco: da,
uteisEntre: function (ma, na, oa) { return D(ma.eixo, o(na), o(oa)); }
};
a.BIM4DSim = la;
if (typeof module !== "undefined" && module.exports) module.exports = la;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
