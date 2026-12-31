/*RA:28e9e90b9cd33bb6a91a5c9703ddb794:091618fc80165c421766250cb511a5ff*/
(function (a) {
"use strict";
var b = 480;
var c = b * 10;
var d = b / 60;
var e = { TT: 0, TI: 1, IT: 2, II: 3 };
function f(_) {
var $ = String(_ == null ? "" : _).toUpperCase();
return Object.prototype.hasOwnProperty.call(e, $) ? e[$] : 1;
}
var g = 0, h = 1, i = 2, j = 3, k = 4, l = 5, m = 6, n = 7;
var o = { nia: k, dia: i, nid: l, nta: m, dta: j, tae: n, mtp: h };
var p = { nta: 1, dta: 1, tae: 1 };
var q = { nid: 1, nta: 1, tae: 1, dta: 1 };
function r(_, $) { return !!_ && typeof _ === "object" && Object.prototype.hasOwnProperty.call(_, $); }
function s(_, $) {
var aa = (_.predTipoRede && r(_.predTipoRede, $)) ? _.predTipoRede[$] : null;
var ba = (_.predLagTipo && _.predLagTipo[$] != null) ? Number(_.predLagTipo[$]) : null;
if (aa || ba != null) return { tipo: f(aa || "TI"), dias: ba == null ? 0 : ba, rede: true };
return { tipo: f((_.predTipo && _.predTipo[$]) || "TI"),
dias: (_.predDesloc && _.predDesloc[$] != null) ? _.predDesloc[$] : 0, rede: false };
}
function t(_, $) {
return { tipo: f((_.predTipo && _.predTipo[$]) || "TI"),
dias: (_.predLag && _.predLag[$] != null) ? Number(_.predLag[$]) : 0, rede: true };
}
function u(_) {
var $ = Math.max(0, Math.round((Number(_) || 0) * 3600));
return "PT" + Math.floor($ / 3600) + "H" + Math.floor(($ % 3600) / 60) + "M" + ($ % 60) + "S";
}
function v(_) { var $ = Number(_); return (isFinite($) ? $ : 0).toFixed(2); }
function w(_) { var $ = Number(_); return String(Math.round((isFinite($) ? $ : 0) * 1e6) / 1e6); }
function x(_) { var $ = Math.round(Number(_)); return Math.max(0, Math.min(100, isFinite($) ? $ : 0)); }
function y(_) {
return String(_ == null ? "" : _)
.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function z(_) { return (_ < 10 ? "0" : "") + _; }
function A(_, $) {
if (!_ || typeof _.getFullYear !== "function") return "";
return _.getFullYear() + "-" + z(_.getMonth() + 1) + "-" + z(_.getDate()) + "T" + $;
}
function B(_, $) { return $ >= 7 ? true : ($ === 6 ? _ !== 0 : (_ !== 0 && _ !== 6)); }
function C(_) { return _.getFullYear() + "-" + z(_.getMonth() + 1) + "-" + z(_.getDate()); }
function D(_, $, aa) { return !B(_.getDay(), $) || !!(aa && aa[C(_)]); }
function E(_, $, aa) {
var ba = new Date(_.getTime()), ca = 0;
do { ba.setDate(ba.getDate() - 1); ca++; } while (D(ba, $, aa) && ca < 40);
return ba;
}
function F(_, $, aa) {
var ba = new Date(_.getTime()), ca = 0;
while (D(ba, $, aa) && ca++ < 400) ba.setDate(ba.getDate() - 1);
return ba;
}
function G(_, $, aa) {
var ba = new Date(_.getTime()), ca = 0;
while (D(ba, $, aa) && ca++ < 400) ba.setDate(ba.getDate() + 1);
return ba;
}
function H(_, $, aa, ba) {
var ca = new Date(_.getTime()), da = $ < 0 ? -1 : 1, ea = Math.abs($), fa = 0;
while (ea > 0 && fa++ < 4000) { ca.setDate(ca.getDate() + da); if (!D(ca, aa, ba)) ea--; }
return ca;
}
var I = 250;
function J(_) {
_ = String(_ == null ? "" : _).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
return _.length > I ? _.slice(0, I - 1) + "…" : _;
}
function K(_) { return !!_ && typeof _.getTime === "function" && !isNaN(_.getTime()); }
function L(_, $) { return new Date(_.getFullYear(), _.getMonth(), _.getDate(), $).getTime(); }
function M(_) { var $ = new Date(_); return new Date($.getFullYear(), $.getMonth(), $.getDate()); }
function N(_) { return new Date(_).getHours() < 12; }
function O(_, $, aa) {
if (N(_)) return _;
var ba = M(_), ca = 0;
do { ba.setDate(ba.getDate() + 1); ca++; } while (D(ba, $, aa) && ca < 40);
return L(ba, 8);
}
function P(_, $, aa) {
var ba = !!_.marco || !_.duracao;
var ca = ba ? _.dataInicio : E(_.dataFim, $, aa);
return { a: L(_.dataInicio, 8), b: L(ca, ba ? 8 : 17), zero: ba };
}
function Q(_) { var $ = String(Math.round((Number(_) || 0) * 1000) / 1000); return $.replace(".", ","); }
function R(_) {
var $ = Number(_); if (!isFinite($)) $ = 0;
var aa = Math.abs($).toFixed(2).split("."), ba = aa[0], ca = "";
while (ba.length > 3) { ca = "." + ba.slice(-3) + ca; ba = ba.slice(0, -3); }
return ($ < 0 ? "-" : "") + ba + ca + "," + aa[1];
}
function S(_, $) {
var aa = String(_ == null ? "" : _).slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(aa) ? aa + "T" + $ : "";
}
function T(_) {
if (_ == null || _ === "") return null;
if (typeof _.getTime === "function") return isNaN(_.getTime()) ? null : _;
if (typeof _ === "number") { var $ = new Date(_); return isNaN($.getTime()) ? null : $; }
var aa = String(_).slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(aa)) return null;
var ba = new Date(aa + "T00:00:00");
return isNaN(ba.getTime()) ? null : ba;
}
function U(_) { var $ = Number(_); return isFinite($) ? $ : 0; }
function V(_) { return Array.isArray(_) ? _ : []; }
function W(_) {
var $ = {}, aa = [];
((_ && _.etapas) || []).forEach(function (ba, ca) {
if (!ba || ba.foraDoPrazo !== true) return;
$[ba.id] = 1;
aa.push({ id: ba.id, numero: String(ca + 1), nome: String(ba.nome || ("Etapa " + (ca + 1))), dias: U(ba.duracaoPlena) });
});
((_ && _.atividades) || []).forEach(function (ba) { if (ba && ba.foraDoPrazo === true) $[ba.id] = 1; });
return { tem: aa.length > 0, ids: $, etapas: aa };
}
var X = 250;
function Y(_, $) {
if (_.etapas.length && _.etapas.length === $) {
return "TODAS as " + $ + " etapas deste orcamento estao marcadas como opcionais e nenhuma entra no prazo contratado: " +
"este arquivo saiu SEM TAREFA NENHUMA, porque nao ha escopo contratado para programar.";
}
var aa = _.etapas.length + " etapa(s) opcional(is) NAO entra(m) neste cronograma: ";
var ba = ". O prazo e o valor deste arquivo sao os do escopo contratado - o mesmo da proposta.";
var ca = X - aa.length - ba.length, da = "", ea = 0;
for (var fa = 0; fa < _.etapas.length; fa++) {
var ga = _.etapas[fa], ha = ga.numero + " " + ga.nome + " (" + ga.dias + " dia(s) util(eis) se contratada)";
if (!ea) { da = ha.slice(0, Math.max(40, ca - 12)); ea++; continue; }
if (da.length + ha.length + 2 > ca - 12) break;
da += "; " + ha; ea++;
}
if (ea < _.etapas.length) da += " e mais " + (_.etapas.length - ea);
return aa + da + ba;
}
var Z = {
EXT: ".xml",
nomeArquivo: function (_) {
var $ = String((_ && (_.numero || _.nome)) || "cronograma").replace(/[^\wÀ-ÿ.-]+/g, "-").replace(/^-+|-+$/g, "");
return "Cronograma-" + ($ || "obra") + this.EXT;
},
_detalhe: function (_) {
var $ = _ && _.detalhe;
return ($ === "subetapa" || $ === "servico") ? $ : null;
},
_estimarEAP: function (_) {
if (typeof Cronograma === "undefined" || !Cronograma.estimar) return null;
var $ = { eap: true };
try { if (typeof Orcamento !== "undefined" && Orcamento.calcular) $.calc = Orcamento.calcular(_); } catch (aa) { $.calc = null; }
return Cronograma.estimar(_, null, $);
},
detalhar: function (_, $) {
if ($ !== "subetapa" && $ !== "servico") return { ok: false, motivo: "detalhe desconhecido: " + $ + " (use \"subetapa\" ou \"servico\")" };
if (!_ || !Array.isArray(_.atividades) || !_.etapas) {
return { ok: false, motivo: (_ && _.exec && _.exec.erro) || "o cronograma veio sem a árvore EAP — chame Cronograma.estimar(orc, override, {eap: true})" };
}
var aa = (_.params && _.params.diasUteisSemana) || 5, ba = (_.feriados && _.feriados.mapa) || {};
var ca = {}, da = { etapas: 0, resumos: 0, folhas: 0, servicos: 0, semBase: 0, elosInternos: 0, elosCruzados: 0, elosCortados: 0, foraDoPrazo: 0 };
var ea = [], fa = null, ga = W(_);
_.atividades.forEach(function (ra) { if (!Object.prototype.hasOwnProperty.call(ca, ra.id)) ca[ra.id] = ra; });
function ha(ra) { return (ra.filhos || []).map(function (sa) { return ca[sa]; }).filter(function (sa) { return !!sa; }); }
function ia(ra, sa) {
if (!K(ra.dataInicio) || !K(ra.dataFim)) { fa = fa || ("o nó " + ra.numero + " ficou sem data no cronograma"); return null; }
var ta = P(ra, aa, ba);
return { no: ra, nivel: sa, resumo: false, filhos: [], a: ta.a, b: ta.b, zero: ta.zero, semBase: 0, recolhida: null };
}
function ja(ra, sa) {
var ta = [], ua = 0;
ha(ra).forEach(function (va) {
if (va.tipo !== "servico") return;
if (ga.ids[va.id]) return;
if (va.semBase || !K(va.dataInicio) || !K(va.dataFim)) { ua++; return; }
var wa = ia(va, sa); if (wa) ta.push(wa);
});
return { lista: ta, semBase: ua };
}
function ka(ra, sa) {
if (!sa.length) return ra;
var ta = Infinity, ua = -Infinity, va = true;
sa.forEach(function (wa) { if (wa.a < ta) ta = wa.a; if (wa.b > ua) ua = wa.b; if (!wa.zero) va = false; });
if (ta !== ra.a || O(ua, aa, ba) !== O(ra.b, aa, ba)) {
ra.recolhida = va && !ra.zero ? "todas as subetapas sao marco (sem duracao) e a etapa dura " + ra.no.duracao + " dia(s)"
: "as partes nao cobrem o prazo desta tarefa no cronograma do OrcaPRO";
ea.push({ id: ra.no.id, numero: ra.no.numero, motivo: ra.recolhida });
return ra;
}
ra.resumo = true; ra.filhos = sa; ra.a = ta; ra.b = ua;
return ra;
}
var la = [];
_.atividades.forEach(function (ra) {
if (ra.tipo !== "etapa") return;
if (ga.ids[ra.id]) { da.foraDoPrazo++; return; }
var sa = ia(ra, 1); if (!sa) return;
da.etapas++;
var ta = [];
if (ra.papel === "resumo") {
ha(ra).forEach(function (va) {
if (va.tipo !== "subetapa" && va.tipo !== "soltos") return;
if (ga.ids[va.id]) return;
var wa = ia(va, 2); if (!wa) return;
if ($ === "servico") {
var xa = ja(va, 3);
wa.semBase = xa.semBase; da.semBase += xa.semBase;
wa = ka(wa, xa.lista);
} else wa.semBase = ha(va).filter(function (ya) { return ya.tipo === "servico" && ya.semBase; }).length;
ta.push(wa);
});
} else if ($ === "servico") {
var ua = ja(ra, 2);
sa.semBase = ua.semBase; da.semBase += ua.semBase;
ta = ua.lista;
}
la.push(ka(sa, ta));
});
if (fa) return { ok: false, motivo: fa };
var ma = [], na = _.etapas.length, oa = {};
function pa(ra, sa) {
ra.outline = sa; ra.id = ma.length + 1;
ra.uid = ra.nivel === 1 ? ra.no.etapaIdx + 1 : ++na;
oa[ra.no.id] = ra.uid; ma.push(ra);
if (ra.resumo) da.resumos++;
if (ra.no.tipo === "subetapa" || ra.no.tipo === "soltos") da.folhas++;
if (ra.no.tipo === "servico") da.servicos++;
ra.filhos.forEach(function (ta, ua) { pa(ta, sa + "." + (ua + 1)); });
}
la.forEach(function (ra, sa) { pa(ra, String(sa + 1)); });
var qa = {};
_.etapas.forEach(function (ra, sa) { qa[ra.id] = sa + 1; });
ma.forEach(function (ra) {
var sa = ra.no, ta = [];
function ua(ya) { if (!ga.ids[ya]) return false; ra.cortouFora = (ra.cortouFora || []).concat([ya]); return true; }
if (ra.nivel === 1) {
(sa.preds || []).forEach(function (ya) {
if (ua(ya)) return;
if (!qa[ya]) return;
var za = s(sa, ya);
ta.push({ uid: qa[ya], tipo: za.tipo, dias: za.dias });
});
} else if (sa.tipo === "subetapa" || sa.tipo === "soltos") {
var va = (ca[sa.paiId] && ca[sa.paiId].filhos) || [];
(sa.preds || []).forEach(function (ya) {
if (ua(ya)) return;
var za = ca[ya];
if (!za || !oa[ya]) return;
if (za.cicloDep && sa.cicloDep && va.indexOf(ya) > va.indexOf(sa.id)) { da.elosCortados++; return; }
var Aa = s(sa, ya);
ta.push({ uid: oa[ya], tipo: Aa.tipo, dias: Aa.dias });
da.elosInternos++;
});
var wa = {};
ta.forEach(function (ya) { wa[ya.uid] = 1; });
var xa = ca[sa.paiId];
[sa.predTipoRede, sa.predLagTipo].forEach(function (ya) {
if (!ya) return;
Object.keys(ya).forEach(function (za) {
if ((sa.preds || []).indexOf(za) >= 0) return;
if (ua(za) || !oa[za] || wa[oa[za]]) return;
wa[oa[za]] = 1;
var Aa = ca[za], Ba = Aa ? ca[Aa.paiId] : null;
if ((xa && xa.cicloDep) || (Ba && Ba.cicloDep) || (Aa && Aa.cicloDep)) { da.elosCortados++; return; }
var Ca = s(sa, za);
ta.push({ uid: oa[za], tipo: Ca.tipo, dias: Ca.dias });
da.elosCruzados++;
});
});
}
ra.links = ta;
});
return { ok: true, detalhe: $, linhas: ma, contagens: da, recolhidas: ea, fora: ga.etapas,
proxUid: Math.max(na, _.etapas.length) };
},
_opcs: function (_) {
var $ = _ || {};
var aa = { recursos: $.recursos || null, base: null, bases: null, avanco: $.avanco || null,
restricoes: $.restricoes === true, custos: null,
relato: ($.relato && typeof $.relato === "object") ? $.relato : null };
if (Array.isArray($.base)) aa.bases = $.base.filter(function (ba) { return ba && typeof ba === "object"; });
else if (Array.isArray($.bases)) aa.bases = $.bases.filter(function (ba) { return ba && typeof ba === "object"; });
else aa.base = $.base || null;
if (aa.bases && !aa.bases.length) aa.bases = null;
if ($.custos === true) aa.custos = { porId: null };
else if ($.custos && typeof $.custos === "object") aa.custos = { porId: $.custos.porId || $.custos };
aa.algum = !!(aa.recursos || aa.base || aa.bases || aa.avanco || aa.restricoes || aa.custos);
return aa;
},
_servicosDe: function (_, $) {
if (!_) return [];
if (_.tipo === "servico") return [_];
var aa = [], ba = (_.filhos || []).slice(), ca = 0;
while (ba.length && ca++ < 20000) {
var da = $[ba.pop()];
if (!da) continue;
if (da.tipo === "servico") { if (!da.semBase) aa.push(da); }
else (da.filhos || []).forEach(function (ea) { ba.push(ea); });
}
return aa;
},
_recursos: function (_, $, aa) {
var ba = this;
var ca = { ok: false, motivo: "", recursos: 0, alocacoes: 0, horas: 0,
servicosComHora: 0, servicosSemHora: 0, tarefasSemAlocacao: 0, marcos: 0 };
var da = { ok: false, recursos: [], porTarefa: {}, alocacoes: [], relato: ca };
if (!_ || !_.ok) {
ca.motivo = "recurso só sai no cronograma detalhado (opts.detalhe \"subetapa\" ou \"servico\"): o XML por etapa não tem serviço para perguntar ao provedor.";
return da;
}
var ea = null;
if (aa && typeof aa.porServico === "function") {
ea = function (ra) { return aa.porServico(ra) || {}; };
} else if (aa && typeof aa.hhDoItem === "function") {
ea = function (ra) {
var sa = { id: ra.itemId, codigo: ra.codigo, descricao: ra.nome, unidade: ra.unidade, quantidade: ra.quantidade };
var ta = null;
try { ta = aa.hhDoItem(sa, aa.analitico || null); } catch (xa) { ta = null; }
var ua = (ta && ta.prof) || {}, va = {}, wa;
for (wa in ua) if (r(ua, wa)) va[wa] = Number(ua[wa] && ua[wa].hh) || 0;
return va;
};
}
if (!ea) {
ca.motivo = "provedor de recursos sem hhDoItem nem porServico — nenhum recurso foi escrito. Este arquivo não inventa profissão nem equipe.";
return da;
}
var fa = {};
($.atividades || []).forEach(function (ra) { if (!r(fa, ra.id)) fa[ra.id] = ra; });
var ga = {}, ha = {}, ia = [];
_.linhas.forEach(function (ra) {
if (ra.resumo) return;
var sa = Math.round((ra.no.duracao || 0) * d);
if (!sa) { ca.marcos++; return; }
var ta = {}, ua = false;
ba._servicosDe(ra.no, fa).forEach(function (wa) {
var xa = ea(wa) || {}, ya, za = 0;
for (ya in xa) if (r(xa, ya)) {
var Aa = Number(xa[ya]) || 0;
if (!(Aa > 0)) continue;
var Ba = String(ya).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").slice(0, 60);
if (!Ba) continue;
ta[Ba] = (ta[Ba] || 0) + Aa; za += Aa; ua = true;
}
if (za > 0) ca.servicosComHora++; else ca.servicosSemHora++;
});
if (!ua) { ca.tarefasSemAlocacao++; return; }
ga[ra.uid] = { prof: ta, horas: 0, horasTarefa: sa, no: ra.no };
ia.push(ra);
for (var va in ta) if (r(ta, va)) ha[va] = (ha[va] || 0) + ta[va];
});
var ja = [];
for (var ka in ha) if (r(ha, ka)) ja.push(ka);
if (!ja.length) {
ca.motivo = "nenhum serviço deste cronograma tem hora-homem no provedor (" + ca.servicosSemHora + " conferido(s)) — o bloco de recursos não foi escrito, em vez de sair vazio.";
return da;
}
ja.sort(function (ra, sa) { return ha[sa] - ha[ra] || (ra < sa ? -1 : 1); });
var la = {}, ma = ja.map(function (ra, sa) {
la[ra] = sa + 1;
return { uid: sa + 1, nome: ra, horas: ha[ra], pico: 0 };
});
var na = 0;
ia.forEach(function (ra) { if ((ra.no.fim || 0) > na) na = ra.no.fim || 0; });
var oa = {};
ja.forEach(function (ra) { oa[ra] = []; for (var sa = 0; sa <= na + 1; sa++) oa[ra].push(0); });
var pa = [], qa = 0;
ia.forEach(function (ra) {
var sa = ga[ra.uid], ta = sa.prof, ua;
for (ua in ta) if (r(ta, ua)) {
var va = Math.round(ta[ua] * 3600) / 3600;
if (!(va > 0)) continue;
var wa = va / sa.horasTarefa;
sa.horas += va; ca.horas += va;
pa.push({ uid: ++qa, tarefaUID: ra.uid, recursoUID: la[ua], recurso: ua,
horas: va, units: wa, a: ra.a, b: ra.b });
var xa = Math.max(0, Math.floor(ra.no.inicio || 0)), ya = Math.max(xa + 1, Math.ceil(ra.no.fim || 0));
if (oa[ua][xa] != null) oa[ua][xa] += wa;
if (oa[ua][ya] != null) oa[ua][ya] -= wa;
}
});
ma.forEach(function (ra) {
var sa = 0, ta = 0, ua = oa[ra.nome];
for (var va = 0; va < ua.length; va++) { sa += ua[va]; if (sa > ta) ta = sa; }
ra.pico = Math.round(ta * 1e6) / 1e6;
});
ca.ok = true; ca.recursos = ma.length; ca.alocacoes = pa.length;
ca.horas = Math.round(ca.horas * 100) / 100;
ca.motivo = ma.length + " profissão(ões), " + pa.length + " alocação(ões), " +
ca.horas + " hora(s)-homem. Units = trabalho ÷ duração da tarefa (dia de " + d + " h).";
return { ok: true, recursos: ma, porTarefa: ga, alocacoes: pa, relato: ca };
},
_base: function (_) {
var $ = { ok: false, motivo: "", nos: 0, versao: null, custo: 0, ajusteInicio: null }, aa = {};
if (!_ || typeof _ !== "object") { $.motivo = "sem linha de base."; return { ok: false, porId: aa, relato: $ }; }
if (_.porId && typeof _.porId === "object") {
var ba, ca = 0;
for (ba in _.porId) if (r(_.porId, ba)) {
var da = _.porId[ba], ea = T(da && da.inicio), fa = T(da && da.fim);
if (!ea || !fa) continue;
aa[ba] = { a: ea, b: fa, dias: Number(da.duracao) || 0, custo: da.custo == null ? null : Number(da.custo) };
ca++; if (aa[ba].custo) $.custo += aa[ba].custo;
}
$.ok = ca > 0; $.nos = ca; $.versao = _.versao != null ? _.versao : null;
$.motivo = ca ? ca + " nó(s) com linha de base." : "o mapa porId da linha de base não trouxe nó nenhum com data.";
return { ok: $.ok, porId: aa, relato: $ };
}
var ga = _.cal, ha = _.nos;
if (!ga || !Array.isArray(ha) || !ha.length) {
$.motivo = "registro de linha de base sem cal/nos — nada foi escrito (o formato esperado é o de CronoPlan.congelarBase).";
return { ok: false, porId: aa, relato: $ };
}
var ia = T(ga.dataInicio);
if (!ia) { $.motivo = "a linha de base não tem data de início (cal.dataInicio)."; return { ok: false, porId: aa, relato: $ }; }
if (typeof Cronograma === "undefined" || !Cronograma.calendario) {
$.motivo = "motor do cronograma não carregado — não dá para converter os índices da linha de base em datas.";
return { ok: false, porId: aa, relato: $ };
}
var ja = Number(ga.diasUteisSemana) || 5, ka = {};
(ga.feriados || []).forEach(function (oa) { ka[String(oa).slice(0, 10)] = 1; });
var la = ia, ma = 0;
if (Cronograma.diaUtil) {
ia = new Date(ia.getTime());
while (!Cronograma.diaUtil(ia, ja, ka) && ma++ < 40) ia.setDate(ia.getDate() + 1);
}
if (ia.getTime() !== la.getTime()) {
$.ajusteInicio = { de: C(la), para: C(ia), motivo: ka[C(la)] ? "feriado" : "fim de semana" };
}
var na = Cronograma.calendario({ dataInicio: ia, params: { diasUteisSemana: ja }, feriados: { mapa: ka } });
if (!na) { $.motivo = "não consegui montar o calendário da linha de base."; return { ok: false, porId: aa, relato: $ }; }
ha.forEach(function (oa) {
if (!oa || oa.id == null) return;
var pa = Number(oa.i), qa = Number(oa.f);
if (!isFinite(pa) || !isFinite(qa) || pa < 0 || qa < pa) return;
var ra = na.dia(pa), sa = (qa === pa) ? ra : E(na.dia(qa), ja, ka);
aa[oa.id] = { a: ra, b: sa, dias: qa - pa, custo: oa.v == null ? null : Number(oa.v) };
$.nos++; if (oa.v) $.custo += Number(oa.v) || 0;
});
$.ok = $.nos > 0;
$.versao = _.versao != null ? _.versao : null;
$.motivo = $.nos ? $.nos + " nó(s) com linha de base" + ($.versao != null ? " (versão " + $.versao + ")" : "") +
", pelo calendário da própria base (início " + C(ia) + ", " + ja + " dias/semana, " +
Object.keys(ka).length + " feriado(s))" +
($.ajusteInicio ? " — ⚠ o registro pedia " + $.ajusteInicio.de + ", que e " + $.ajusteInicio.motivo +
" no calendario DA BASE; a base comeca no primeiro dia util, " + $.ajusteInicio.para : "") +
"." : "a linha de base não trouxe nó com índice válido.";
return { ok: $.ok, porId: aa, relato: $ };
},
_baseSemDobra: function (_, $, aa) {
var ba = {}, ca = {}, da = {};
($ && $.atividades || []).forEach(function (ha) { if (!r(ba, ha.id)) ba[ha.id] = ha; });
if (aa && aa.ok) aa.linhas.forEach(function (ha) { da[ha.no.id] = 1; });
else ($ && $.etapas || []).forEach(function (ha) { da[ha.id] = 1; });
Object.keys(_.porId).forEach(function (ha) {
var ia = ba[ha];
if (!ia) return;
var ja = (ia.filhos || []).slice(), ka = 0;
while (ja.length && ka++ < 20000) {
var la = ba[ja.pop()];
if (!la) continue;
if (r(_.porId, la.id) && da[la.id]) { ca[ha] = 1; break; }
(la.filhos || []).forEach(function (ma) { ja.push(ma); });
}
});
var ea = 0, fa = 0, ga = 0;
Object.keys(_.porId).forEach(function (ha) {
var ia = _.porId[ha];
ia.custoVai = ia.custo != null && !ca[ha];
if (!da[ha]) return;
if (ia.custoVai) { ea++; ga += Number(ia.custo) || 0; }
else if (ia.custo != null) fa++;
});
_.relato.custoEm = ea;
_.relato.custoOmitido = fa;
_.relato.custoSoma = Math.round(ga * 100) / 100;
},
_avanco: function (_) {
var $ = { ok: false, motivo: "", nos: 0, comInicio: 0, comFim: 0, partidas: 0, pinos: 0, dataStatus: null }, aa = {};
if (!_ || typeof _ !== "object") { $.motivo = "sem avanço apurado."; return { ok: false, porId: aa, dataStatus: null, relato: $ }; }
var ba = T(_.dataStatus);
var ca = _.porNo || _.porId || null;
if (!ca || typeof ca !== "object") { $.motivo = "avanço sem o mapa porNo — nada foi escrito."; return { ok: false, porId: aa, dataStatus: ba, relato: $ }; }
var da;
for (da in ca) if (r(ca, da)) {
var ea = ca[da]; if (!ea || typeof ea !== "object") continue;
var fa = Number(ea.pct);
if (!isFinite(fa)) continue;
var ga = { pct: x(fa), pctTrabalho: isFinite(Number(ea.pctTrabalho)) ? x(ea.pctTrabalho) : null,
a: T(ea.inicioReal), b: T(ea.fimReal),
parou: T(ea.parouEm), retoma: T(ea.retomaEm), piso: T(ea.pisoEm),
dias: (typeof ea.diasTrabalho === "number" && ea.diasTrabalho > 0) ? ea.diasTrabalho : null };
if (!ga.parou || !ga.retoma) { ga.parou = null; ga.retoma = null; ga.dias = null; }
aa[da] = ga; $.nos++;
if (ga.a) $.comInicio++;
if (ga.b) $.comFim++;
if (ga.retoma) $.partidas++;
if (ga.piso) $.pinos++;
}
$.ok = $.nos > 0; $.dataStatus = ba ? C(ba) : null;
$.motivo = !$.nos ? "o mapa de avanço não trouxe nó com percentual."
: $.nos + " nó(s) com avanço" + (ba ? ", data de status " + C(ba) : " — ⚠ SEM data de status: o Project não desenha a linha de andamento") +
" (" + $.comInicio + " com início real, " + $.comFim + " com término real" +
($.partidas ? ", " + $.partidas + " partida(s) Parar/Retomar" : "") +
($.pinos ? ", " + $.pinos + " empurrada(s) presa(s) na data de corte" : "") + ").";
return { ok: $.ok, porId: aa, dataStatus: ba, relato: $ };
},
_enriquecer: function (_, $, aa) {
var ba = this._opcs(aa);
if (!ba.algum) return null;
var ca = { custos: null, valores: null, rec: null, base: null, bases: null, avanco: null, restricoes: ba.restricoes,
dpw: (_ && _.params && _.params.diasUteisSemana) || 5,
fer: (_ && _.feriados && _.feriados.mapa) || {},
relato: { recursos: null, custo: null, base: null, avanco: null, restricoes: null, conferencia: null } };
if (ba.custos) {
ca.valores = ba.custos.porId || null;
ca.custos = true;
ca.relato.custo = { ok: false, motivo: "", tarefas: 0, total: 0, totalEtapas: 0, residuo: 0, semValor: 0 };
}
if (ba.recursos) {
var da = this._recursos($, _, ba.recursos);
ca.rec = da.ok ? da : null; ca.relato.recursos = da.relato;
}
if (ba.custos) ca.relato.custo.folhasSemValor = 0;
if (ba.bases) {
ca.bases = []; ca.relato.base = { ok: false, motivo: "", pedidas: ba.bases.length, escritas: 0, emResumo: 0, fora: 0, numeros: [] };
var ea = this;
ba.bases.forEach(function (ha) {
var ia = Math.round(Number(ha.numero));
if (!(ia >= 0 && ia <= 10) || ca.bases.length > 10) { ca.relato.base.fora++; return; }
var ja = ea._base(ha.reg || ha);
if (!ja.ok) { ca.relato.base.fora++; return; }
ja.numero = ia; ja.rotulo = String(ha.rotulo || "");
ea._baseSemDobra(ja, _, $);
ca.bases.push(ja); ca.relato.base.numeros.push(ia);
if (!ca.base) ca.base = ja;
});
ca.relato.base.ok = ca.bases.length > 0;
ca.relato.base.motivo = ca.bases.length
? ca.bases.length + " linha(s) de base no arquivo (Number " + ca.relato.base.numeros.join(", ") + ")"
: "nenhuma linha de base entrou.";
if (!ca.bases.length) ca.bases = null;
} else if (ba.base) {
var fa = this._base(ba.base); ca.base = fa.ok ? fa : null; ca.relato.base = fa.relato;
fa.relato.escritas = 0; fa.relato.emResumo = 0;
if (ca.base) { fa.numero = 0; fa.rotulo = ""; this._baseSemDobra(ca.base, _, $); ca.bases = [fa]; }
}
if (ba.avanco) {
var ga = this._avanco(ba.avanco === true ? this._avancoDoMotor(_, ca.dpw, ca.fer) : ba.avanco);
ca.avanco = ga.ok ? ga : null; ca.relato.avanco = ga.relato;
ga.relato.escritos = 0; ga.relato.emResumo = 0; ga.relato.partidas = 0; ga.relato.pinos = 0;
}
if (ba.restricoes) ca.relato.restricoes = { ok: false, nia: 0, tae: 0, dia: 0, nid: 0, nta: 0, dta: 0, mtp: 0, estouradas: 0, ancoras: 0, deadlines: 0 };
ca.relato.conferencia = {
ok: false,
motivo: "Nada deste arquivo foi aberto no MS Project real — o assistente de importação é modal e não se automatiza. " +
"O que está provado é a releitura por um leitor independente (tools/test-msproject-releitura.js) e, quando a ponte .mpp roda, " +
"a conferência das datas dentro do próprio .mpp.",
pendentes: ["linhas de base 1 a 10 (Baseline1Start e o Number)", "ConstraintType 1 (o mais tarde possível), que por isso NÃO é emitido",
"restrição em tarefa-resumo", "a opção \"as tarefas sempre respeitam as datas de restrição\""]
};
ca._destino = ba.relato;
return ca;
},
_avancoDoMotor: function (_, $, aa) {
var ba = _ && _.avanco;
if (!ba || !ba.corte) return null;
var ca = T(ba.corte);
if (!ca) return null;
var da = new Date(ca.getTime()); da.setDate(da.getDate() + 1);
var ea = G(da, $, aa), fa = C(ea), ga = {}, ha = 0;
function ia(ja) {
var ka = ja && ja.avanco;
if (!ka || !ja.dataInicio) return;
if (ka.estado === "nao-iniciada" && !ka.empurradoDias) return;
var la = { pct: x(ka.pct) };
if (ka.iniReal) la.inicioReal = ka.iniReal;
if (ka.estado === "concluida" && ka.fimReal) la.fimReal = ka.fimReal;
if (ka.estado === "andamento" && ka.feito > 0 && ka.rest > 0) {
var ma = T(ka.iniReal) || ja.dataInicio;
var na = H(G(ma, $, aa), ka.feito - 1, $, aa);
if (na < ea) {
la.parouEm = C(na); la.retomaEm = fa;
la.diasTrabalho = ka.feito + ka.rest;
}
}
if (ka.estado !== "concluida" && ka.empurradoDias > 0 && !la.parouEm) la.pisoEm = fa;
ga[ja.id] = la; ha++;
}
V(_.etapas).forEach(ia);
V(_.extras).forEach(ia);
V(_.atividades).forEach(ia);
return ha ? { dataStatus: ba.corte, porNo: ga, doMotor: true } : null;
},
_valor: function (_, $) {
if (!_ || !_.custos) return null;
var aa = _.valores ? (r(_.valores, $.id) ? _.valores[$.id] : null) : $.valor;
if (aa == null) return null;
var ba = Number(aa);
return isFinite(ba) ? ba : null;
},
_campos: function (_, $, aa, ba, ca, da, ea, fa) {
var ga = this;
var ha = ga._avancoReal($, aa, ca, da);
return {
trabalho: function () {
if (!$) return;
if ($.rec) {
var ia = $.rec.porTarefa[ba];
if (ia && ia.horas > 0 && !ca) _.push('<Work>' + u(ia.horas) + '</Work>');
}
var ja = ($.avanco && r($.avanco.porId, aa.id)) ? $.avanco.porId[aa.id] : null;
if (ja && ja.retoma && !ca) {
_.push('<Stop>' + A(ja.parou, "17:00:00") + '</Stop>');
_.push('<Resume>' + A(ja.retoma, "08:00:00") + '</Resume>');
$.relato.avanco.partidasEscritas = ($.relato.avanco.partidasEscritas || 0) + 1;
}
if ($.rec) _.push('<EffortDriven>0</EffortDriven>');
},
estado: function () {
var ia = ca ? null : ga._valor($, aa);
if (ia != null) {
_.push('<FixedCost>' + v(ia) + '</FixedCost>');
$.relato.custo.tarefas++; $.relato.custo.total += ia;
} else if ($.custos && !ca) $.relato.custo.folhasSemValor++;
var ja = ($ && $.avanco && r($.avanco.porId, aa.id)) ? $.avanco.porId[aa.id] : null;
if (ja) { if (ca) $.relato.avanco.emResumo++; else $.relato.avanco.escritos++; }
if (ja && !ca) {
_.push('<PercentComplete>' + ja.pct + '</PercentComplete>');
if (ja.pctTrabalho != null) _.push('<PercentWorkComplete>' + ja.pctTrabalho + '</PercentWorkComplete>');
}
if (ia != null) _.push('<Cost>' + v(ia) + '</Cost>');
if (ha) {
if (ha.a) _.push('<ActualStart>' + ha.a + '</ActualStart>');
if (ha.b) _.push('<ActualFinish>' + ha.b + '</ActualFinish>');
}
},
restricao: function () {
var ia = ga._restrDe($, aa, fa);
if (!ia) return false;
var ja = $.relato.restricoes;
if (r(ja, ia.tipo)) ja[ia.tipo]++;
if (aa.restricao.estourada) ja.estouradas++;
if (ia.ancora) ja.ancoras++;
_.push('<ConstraintType>' + ia.ct + '</ConstraintType><CalendarUID>1</CalendarUID>' +
(ia.data ? '<ConstraintDate>' + ia.data + '</ConstraintDate>' : ''));
if (ia.deadline) { _.push('<Deadline>' + ia.deadline + '</Deadline>'); ja.deadlines++; }
return true;
},
valorAgregado: function () {
var ia = ($ && $.avanco && r($.avanco.porId, aa.id)) ? $.avanco.porId[aa.id] : null;
if (!ia || ca) return;
_.push('<PhysicalPercentComplete>' + ia.pct + '</PhysicalPercentComplete>');
_.push('<EarnedValueMethod>1</EarnedValueMethod>');
},
linhaBase: function () {
if (!$ || !$.bases) return;
$.bases.forEach(function (ia) {
if (!r(ia.porId, aa.id)) return;
var ja = ia.porId[aa.id], ka = ja.dias <= 0;
if (ca) $.relato.base.emResumo++; else $.relato.base.escritas++;
_.push('<Baseline><Number>' + ia.numero + '</Number>');
_.push('<Start>' + A(ja.a, "08:00:00") + '</Start>');
_.push('<Finish>' + A(ja.b, ka ? "08:00:00" : "17:00:00") + '</Finish>');
_.push('<Duration>' + u(ja.dias * d) + '</Duration><DurationFormat>' + ea + '</DurationFormat>');
if (ja.custo != null && ja.custoVai) _.push('<Cost>' + v(ja.custo) + '</Cost>');
_.push('</Baseline>');
});
},
nota: function (ia) {
if (!$) return ia;
var ja = ca ? null : ga._valor($, aa), ka = "";
if (ja != null) ka += " | Valor de VENDA (preco ao cliente): R$ " + R(ja) + " — nao e custo direto";
var la = ($.rec && $.rec.porTarefa[ba]) || null;
if (la && la.horas > 0 && !ca) ka += " | " + (Math.round(la.horas * 10) / 10) + " Hh alocada(s)";
var ma = ($.avanco && r($.avanco.porId, aa.id)) ? $.avanco.porId[aa.id] : null;
if (ma && !ca) {
ka += " | avanco fisico apurado: " + ma.pct + "%";
if (ma.retoma) ka += " | tarefa PARTIDA: o feito vai ate " + C(ma.parou) +
" e o restante recomeca em " + C(ma.retoma) + " (o primeiro dia de trabalho depois da data de corte)";
else if (ma.piso) ka += " | nao comecou ate a data de corte: o inicio foi fixado em " + C(ma.piso) +
" (nao iniciar antes de), que e onde o OrcaPRO a reprogramou";
}
if (ha && (ha.fora || ha.foraFim)) {
ka += " | ⚠ o realizado apurado NAO entrou como data real neste arquivo (" +
(ha.fora ? "inicio real " + ha.fora : "") + (ha.fora && ha.foraFim ? ", " : "") +
(ha.foraFim ? "termino real " + ha.foraFim : "") +
"): ele nao bate com a data que este cronograma programa, e no Project a data real MANDA — a tarefa e tudo depois dela sairiam do lugar. " +
"Reprograme o plano no OrcaPRO e exporte de novo.";
}
var na = ga._restrDe($, aa, fa);
if (na && na.nota) ka += na.nota;
return ia + ka;
}
};
},
_restrDe: function (_, $, aa) {
if (!_ || !_.restricoes || !$.restricao) return null;
var ba = $.restricao, ca = String(ba.tipo || ""), da = _.dpw, ea = _.fer;
if (!r(o, ca)) return null;
var fa = $.dataInicio ? A($.dataInicio, "08:00:00") : "";
if (aa && (!fa || aa > fa)) fa = aa;
function ga(ra) {
if (!fa) return null;
return { tipo: ca, ct: k, data: fa, deadline: "", ancora: true, nota: ra };
}
var ha = T(ba.data), ia = null;
if (ha) ia = r(q, ca) ? F(ha, da, ea) : ha;
var ja = ha ? C(ha).split("-").reverse().join("/") : "";
if (ca === "mtp") {
return ga(" | esta tarefa esta marcada \"o mais tarde possivel\" no OrcaPRO: ela saiu com a data do plano fixada " +
"(nao iniciar antes de), e NAO como a restricao 1 do Project — a conta de \"mais tarde\" do Project e a do caminho de volta dele, " +
"que nao e a do OrcaPRO, e ninguem conferiu isso no Project real");
}
if (!ia) return null;
if (ca === "nia") {
var ka = A(ia, "08:00:00");
if (aa && aa > ka) ka = aa;
return { tipo: ca, ct: k, data: ka, deadline: "", ancora: false, nota: "" };
}
var la = r(p, ca);
var ma = A(ia, "17:00:00"), na = A(ia, "08:00:00");
if (ba.estourada) {
var oa = { dia: "deve iniciar em", nid: "nao iniciar depois de", nta: "nao terminar antes de",
dta: "deve terminar em", tae: "prazo-limite" };
var pa = ga(" | \"" + oa[ca] + " " + ja + "\" NAO e cumprida pelo plano: a tarefa saiu na data do OrcaPRO (ancora) e " +
(la ? "a data foi so como Deadline (aviso)" : "a data ficou so nesta nota") +
" — como restricao ela mudaria as datas dentro do Project");
if (pa && la) pa.deadline = ma;
return pa;
}
if (aa && la) return { tipo: ca, ct: k, data: aa, deadline: ma, ancora: true, nota: "" };
if (aa && !la) return ga("");
if (ca === "dia") {
return { tipo: ca, ct: i, data: $.dataInicio ? A($.dataInicio, "08:00:00") : na, deadline: "", ancora: false, nota: "" };
}
if (ca === "nid") return { tipo: ca, ct: l, data: na, deadline: "", ancora: false, nota: "" };
if (ca === "nta") return { tipo: ca, ct: m, data: ma, deadline: "", ancora: false, nota: "" };
if (ca === "dta") {
var qa = $.dataFim ? E($.dataFim, da, ea) : ia;
return { tipo: ca, ct: j, data: A(qa, "17:00:00"), deadline: "", ancora: false, nota: "" };
}
return { tipo: ca, ct: n, data: ma, deadline: ma, ancora: false, nota: "" };
},
_extrasDe: function (_, $) {
var aa = [], ba = {};
V(_ && _.extras).forEach(function (ca) {
if (!ca || !ca.id || !ca.dataInicio || !ca.dataFim) return;
aa.push(ca);
});
aa.forEach(function (ca, da) { ba[ca.id] = $ + 1 + da; });
return { lista: aa, uid: ba, tem: aa.length > 0,
conta: { escritas: 0, doContratante: 0, depoisDaEntrega: 0 } };
},
_linksExtras: function (_, $) {
var aa = [];
V(_ && _.porExtras).forEach(function (ba) {
if (!ba || !$.uid[ba.id]) return;
aa.push({ uid: $.uid[ba.id], tipo: f(ba.tipo || "TI"), dias: ba.lag != null ? Number(ba.lag) : 0 });
});
return aa;
},
RESP_T: { cliente: "a cargo do CONTRATANTE", construtora: "a cargo da construtora", terceiro: "a cargo de um terceiro" },
_tarefasExtras: function (_, $, aa, ba, ca, da, ea, fa, ga, ha, ia) {
var ja = this;
ia = ia || { ids: {}, etapas: [] };
$.lista.forEach(function (ka, la) {
var ma = !!ka.marco || !ka.duracao;
var na = ma ? ka.dataInicio : E(ka.dataFim, ca, da);
var oa = Math.round((ka.duracao || 0) * 8);
var pa = ka.numero || ("T" + (la + 1));
var qa = pa + " " + (ka.nome || "Tarefa sem preco");
var ra = "TAREFA SEM PRECO — " + (ja.RESP_T[ka.resp] || ja.RESP_T.construtora) +
" | ela NAO tem custo no orcamento e NAO entra no \"Valor total\": entra no PRAZO" +
(ka.critico ? " | CAMINHO CRITICO (sem folga)" : " | folga: " + (ka.folga || 0) + " dia(s)") +
(ka.depoisDaEntrega ? " | ATENCAO: termina DEPOIS da entrega das etapas contratadas" : "") +
(ka.cicloDep ? " | ATENCAO: dependencia circular — o OrcaPRO ignorou um elo de volta para conseguir programar" : "");
var sa = null;
if (ka.restricao && ka.restricao.tipo === "nia" && ka.dataInicio) {
sa = A(ka.dataInicio, "08:00:00");
ra += " | inicio fixado (nao iniciar antes de) em " + C(ka.dataInicio);
}
var ta = [];
V(ka.preds).forEach(function (va) { if (ia.ids[va]) ta.push(va); });
if (ta.length && ka.dataInicio) {
var ua = A(ka.dataInicio, "08:00:00");
if (!sa || ua > sa) sa = ua;
ra += ja._notaCortada(ta, ia);
}
_.push('<Task>');
_.push('<UID>' + $.uid[ka.id] + '</UID><ID>' + (fa + la) + '</ID>');
_.push('<Name>' + y(J(qa)) + '</Name>');
_.push('<Active>1</Active><Manual>0</Manual><Type>1</Type><IsNull>0</IsNull>');
_.push('<WBS>' + y(pa) + '</WBS>' +
(ha ? '<OutlineNumber>' + (ha + la) + '</OutlineNumber>' : '') + '<OutlineLevel>' + ga + '</OutlineLevel>');
_.push('<Start>' + A(ka.dataInicio, "08:00:00") + '</Start>');
_.push('<Finish>' + A(na, ma ? "08:00:00" : "17:00:00") + '</Finish>');
_.push('<Duration>PT' + oa + 'H0M0S</Duration><DurationFormat>7</DurationFormat>');
_.push('<Milestone>' + (ma ? 1 : 0) + '</Milestone><Summary>0</Summary><Critical>' + (ka.critico ? 1 : 0) + '</Critical>');
_.push('<ConstraintType>' + (sa ? k : g) + '</ConstraintType><CalendarUID>1</CalendarUID>' +
(sa ? '<ConstraintDate>' + sa + '</ConstraintDate>' : ''));
_.push('<Notes>' + y(ra) + '</Notes>');
V(ka.preds).forEach(function (va) {
var wa = ia.ids[va] ? null : (aa[va] || $.uid[va]);
if (!wa) return;
var xa = t(ka, va);
_.push('<PredecessorLink><PredecessorUID>' + wa + '</PredecessorUID>' +
'<Type>' + xa.tipo + '</Type><CrossProject>0</CrossProject>' +
'<LinkLag>' + Math.round(xa.dias * c) + '</LinkLag><LagFormat>7</LagFormat></PredecessorLink>');
});
_.push('</Task>');
$.conta.escritas++;
if (ka.resp === "cliente") $.conta.doContratante++;
if (ka.depoisDaEntrega) $.conta.depoisDaEntrega++;
});
},
_avancoReal: function (_, $, aa, ba) {
if (!_ || !_.avanco || aa || !r(_.avanco.porId, $.id)) return null;
var ca = _.avanco.porId[$.id], da = { a: null, b: null, fora: null, foraFim: null };
var ea = $.dataInicio ? A($.dataInicio, "08:00:00") : null;
var fa = $.dataFim ? A(ba ? $.dataInicio : E($.dataFim, _.dpw, _.fer), ba ? "08:00:00" : "17:00:00") : null;
if (ca.a) {
var ga = A(ca.a, "08:00:00");
if (!ea || ga === ea) da.a = ga;
else { da.fora = C(ca.a); _.relato.avanco.foraDoPlano = (_.relato.avanco.foraDoPlano || 0) + 1; }
}
if (ca.b) {
var ha = A(ca.b, ba ? "08:00:00" : "17:00:00");
if (!fa || ha === fa) da.b = ha;
else { da.foraFim = C(ca.b); _.relato.avanco.foraDoPlano = (_.relato.avanco.foraDoPlano || 0) + 1; }
}
return da;
},
_diasDaTarefa: function (_, $, aa) {
var ba = Number($.duracao) || 0;
if (!_ || !_.avanco || aa || !r(_.avanco.porId, $.id)) return ba;
var ca = _.avanco.porId[$.id];
return (ca.retoma && ca.dias != null) ? ca.dias : ba;
},
_pisoAvanco: function (_, $, aa) {
if (!_ || !_.avanco || aa || !r(_.avanco.porId, $.id)) return null;
var ba = _.avanco.porId[$.id];
if (!ba.piso) return null;
_.relato.avanco.pinosEscritos = (_.relato.avanco.pinosEscritos || 0) + 1;
return A(ba.piso, "08:00:00");
},
_notaCortada: function (_, $) {
var aa = [];
(_ || []).forEach(function (ba) {
$.etapas.forEach(function (ca) { if (ca.id === ba) aa.push(ca.numero + " " + ca.nome); });
});
if (!aa.length) aa.push("uma etapa opcional");
return " | a predecessora " + aa.join(" e ") + " e OPCIONAL e nao entra no prazo contratado: ela NAO esta neste arquivo, " +
"e o inicio desta tarefa ficou fixado na data do OrcaPRO (nao iniciar antes de) — sem isso o Project a puxaria para o comeco da obra";
},
_tarefasHier: function (_, $, aa, ba, ca, da, ea, fa) {
var ga = this, ha = !!(aa.exec && aa.exec.rede), ia = 0;
fa = fa || { tem: false, lista: [], uid: {} };
var ja = {};
aa.etapas.forEach(function (ka, la) { ja[ka.id] = la + 1; });
$.linhas.forEach(function (ka) {
if (ka.nivel === 1) ia++;
var la = ka.no, ma = la.tipo === "servico", na = la.tipo === "subetapa" || la.tipo === "soltos";
var oa = Math.round(ga._diasDaTarefa(da, la, !!ka.resumo) * 8), pa, qa;
if (ka.nivel === 1) pa = ((la.codigo ? la.codigo + " " : "") + (la.nome || "Etapa " + ka.outline));
else if (na) pa = la.numero + " " + (la.nome || "");
else pa = la.numero + " " + (la.codigo ? la.codigo + " " : "") + (la.nome || "");
var ra = la.critico ? " | CAMINHO CRITICO (sem folga)" : " | folga: " + (la.folga || 0) + " dia(s)";
if (ma) {
qa = "Servico | " + Q(la.quantidade) + " " + (la.unidade || "") +
" | inicio fixado pelo OrcaPRO (nao iniciar antes de): sem isso o Project junta os servicos no inicio da subetapa e encurta a obra";
} else {
qa = (na ? (la.tipo === "soltos" ? "Servicos gerais da etapa (itens fora das subetapas)" : "Subetapa") + " | " : "") +
"Frente: " + (la.categoriaNome || la.categoria || "—") + ra +
(la.editado ? " | duracao informada pela equipe" : "") +
(na && !ha ? " | datas ajustadas ao prazo da etapa (modo padrao)" : "") +
(ka.semBase ? " | " + ka.semBase + " servico(s) sem quantidade fora do cronograma" : "") +
(ka.recolhida ? " | partes nao exportadas: " + ka.recolhida : "");
}
var sa = !ka.resumo && ka.zero;
var ta = ka.cortouFora ? A(la.dataInicio, "08:00:00") : null;
if (ta) qa += ga._notaCortada(ka.cortouFora, ea);
var ua = ga._pisoAvanco(da, la, !!ka.resumo);
if (ua && (!ta || ua > ta)) ta = ua;
var va = da ? ga._campos(_, da, la, ka.uid, !!ka.resumo, sa, 7, ta) : null;
if (va) qa = va.nota(qa);
_.push('<Task>');
_.push('<UID>' + ka.uid + '</UID><ID>' + ka.id + '</ID>');
_.push('<Name>' + y(J(pa)) + '</Name>');
_.push('<Active>1</Active><Manual>0</Manual><Type>1</Type><IsNull>0</IsNull>');
_.push('<WBS>' + y(la.numero) + '</WBS><OutlineNumber>' + ka.outline + '</OutlineNumber><OutlineLevel>' + ka.nivel + '</OutlineLevel>');
_.push('<Start>' + A(M(ka.a), "08:00:00") + '</Start>');
_.push('<Finish>' + A(M(ka.b), N(ka.b) ? "08:00:00" : "17:00:00") + '</Finish>');
_.push('<Duration>PT' + oa + 'H0M0S</Duration><DurationFormat>7</DurationFormat>');
if (va) va.trabalho();
_.push('<Milestone>' + (sa ? 1 : 0) + '</Milestone><Summary>' + (ka.resumo ? 1 : 0) + '</Summary><Critical>' + (la.critico ? 1 : 0) + '</Critical>');
if (va) va.estado();
if (ma) _.push('<ConstraintType>4</ConstraintType><CalendarUID>1</CalendarUID><ConstraintDate>' + A(la.dataInicio, "08:00:00") + '</ConstraintDate>');
else if (va && va.restricao()) { }
else if (ta) _.push('<ConstraintType>' + k + '</ConstraintType><CalendarUID>1</CalendarUID><ConstraintDate>' + ta + '</ConstraintDate>');
else _.push('<ConstraintType>0</ConstraintType><CalendarUID>1</CalendarUID>');
_.push('<Notes>' + y(qa) + '</Notes>');
if (va) va.valorAgregado();
var wa = ka.nivel === 1 ? ka.links.concat(ga._linksExtras(la, fa)) : ka.links;
wa.forEach(function (xa) {
_.push('<PredecessorLink><PredecessorUID>' + xa.uid + '</PredecessorUID>' +
'<Type>' + xa.tipo + '</Type><CrossProject>0</CrossProject>' +
'<LinkLag>' + Math.round(xa.dias * c) + '</LinkLag><LagFormat>7</LagFormat></PredecessorLink>');
});
if (va) va.linhaBase();
_.push('</Task>');
});
if (fa.tem) this._tarefasExtras(_, fa, ja, aa, ba, ca, da, $.linhas.length + 1, 1, ia + 1, ea);
},
_blocosRecursos: function (_, $) {
if (!$ || !$.rec) return;
_.push('<Resources>');
$.rec.recursos.forEach(function (aa) {
_.push('<Resource>');
_.push('<UID>' + aa.uid + '</UID><ID>' + aa.uid + '</ID>');
_.push('<Name>' + y(aa.nome) + '</Name>');
_.push('<Type>1</Type><IsNull>0</IsNull>');
_.push('<Initials>' + y(aa.nome.slice(0, 3)) + '</Initials>');
_.push('<Group>Mao de obra</Group>');
_.push('<MaxUnits>' + w(aa.pico) + '</MaxUnits>');
_.push('<StandardRate>0</StandardRate><StandardRateFormat>2</StandardRateFormat>');
_.push('<CalendarUID>1</CalendarUID>');
_.push('<Notes>' + y("Profissao do histograma de mao de obra. Taxa zerada de proposito: o dinheiro deste arquivo e o preco de VENDA da tarefa (custo fixo); uma taxa aqui somaria um segundo valor ao mesmo servico.") + '</Notes>');
_.push('</Resource>');
});
_.push('</Resources>');
_.push('<Assignments>');
$.rec.alocacoes.forEach(function (aa) {
_.push('<Assignment>');
_.push('<UID>' + aa.uid + '</UID><TaskUID>' + aa.tarefaUID + '</TaskUID><ResourceUID>' + aa.recursoUID + '</ResourceUID>');
_.push('<Finish>' + A(M(aa.b), N(aa.b) ? "08:00:00" : "17:00:00") + '</Finish>');
_.push('<Start>' + A(M(aa.a), "08:00:00") + '</Start>');
_.push('<Units>' + w(aa.units) + '</Units>');
_.push('<Work>' + u(aa.horas) + '</Work>');
_.push('</Assignment>');
});
_.push('</Assignments>');
},
gerarXML: function (_, $, aa) {
var ba = Z._detalhe(aa);
if (!$ && ba) $ = Z._estimarEAP(_);
if (!$ && typeof Cronograma !== "undefined" && Cronograma.estimar) $ = Cronograma.estimar(_);
if (!$ || !$.etapas) return "";
var ca = ba ? Z.detalhar($, ba) : null;
if (ca && ca.ok && ba === "subetapa" && !ca.contagens.folhas) ca = null;
var da = ($.params && $.params.diasUteisSemana) || 5;
var ea = ($.feriados && $.feriados.mapa) || {};
var fa = {}; $.etapas.forEach(function (pa, qa) { fa[pa.id] = qa + 1; });
var ga = W($);
var ha = Z._extrasDe($, (ca && ca.ok && ca.proxUid) ? ca.proxUid : $.etapas.length);
var ia = Z._enriquecer($, ca && ca.ok ? ca : null, aa);
var ja = [];
ja.push('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>');
ja.push('<Project xmlns="http://schemas.microsoft.com/project">');
ja.push('<Name>' + y(Z.nomeArquivo(_)) + '</Name>');
ja.push('<Title>' + y((_ && _.nome) || "Cronograma da obra") + '</Title>');
if (ga.tem) ja.push('<Subject>' + y(Y(ga, $.etapas.length)) + '</Subject>');
ja.push('<Company>' + y((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") + '</Company>');
ja.push('<ScheduleFromStart>1</ScheduleFromStart>');
ja.push('<StartDate>' + A($.dataInicio, "08:00:00") + '</StartDate>');
if (ia && ia.custos) {
ja.push('<CurrencyDigits>2</CurrencyDigits>');
ja.push('<CurrencySymbol>R$</CurrencySymbol>');
ja.push('<CurrencyCode>BRL</CurrencyCode>');
ja.push('<CurrencySymbolPosition>0</CurrencySymbolPosition>');
}
ja.push('<CalendarUID>1</CalendarUID>');
ja.push('<DefaultStartTime>08:00:00</DefaultStartTime>');
ja.push('<DefaultFinishTime>17:00:00</DefaultFinishTime>');
ja.push('<MinutesPerDay>' + b + '</MinutesPerDay>');
ja.push('<MinutesPerWeek>' + (b * da) + '</MinutesPerWeek>');
ja.push('<DaysPerMonth>' + (da * 4) + '</DaysPerMonth>');
ja.push('<DurationFormat>7</DurationFormat>');
ja.push('<WorkFormat>2</WorkFormat>');
if (ia && ia.base) ja.push('<BaselineForEarnedValue>0</BaselineForEarnedValue>');
if (ia && ia.avanco && ia.avanco.dataStatus) {
ja.push('<StatusDate>' + A(ia.avanco.dataStatus, "17:00:00") + '</StatusDate>');
ja.push('<CurrentDate>' + A(ia.avanco.dataStatus, "17:00:00") + '</CurrentDate>');
}
if (ia && ia.avanco) ja.push('<DefaultTaskEVMethod>1</DefaultTaskEVMethod>');
ja.push('<Calendars><Calendar><UID>1</UID><Name>Semana da obra</Name><IsBaseCalendar>1</IsBaseCalendar><BaseCalendarUID>-1</BaseCalendarUID><WeekDays>');
for (var ka = 1; ka <= 7; ka++) {
var la = B(ka - 1, da);
ja.push('<WeekDay><DayType>' + ka + '</DayType><DayWorking>' + (la ? 1 : 0) + '</DayWorking>' +
(la ? '<WorkingTimes>' +
'<WorkingTime><FromTime>08:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime>' +
'<WorkingTime><FromTime>13:00:00</FromTime><ToTime>17:00:00</ToTime></WorkingTime>' +
'</WorkingTimes>' : '') + '</WeekDay>');
}
ja.push('</WeekDays>');
var ma = (($.feriados && $.feriados.lista) || []).filter(function (pa) {
var qa = new Date(pa.data + "T12:00:00");
return qa >= $.dataInicio && qa <= $.dataFim;
});
if (ma.length) {
ja.push('<Exceptions>');
ma.forEach(function (pa) {
ja.push('<Exception><EnteredByOccurrences>0</EnteredByOccurrences>' +
'<TimePeriod><FromDate>' + pa.data + 'T00:00:00</FromDate><ToDate>' + pa.data + 'T23:59:00</ToDate></TimePeriod>' +
'<Occurrences>1</Occurrences><Name>' + y(pa.nome) + '</Name><Type>1</Type><DayWorking>0</DayWorking></Exception>');
});
ja.push('</Exceptions>');
}
ja.push('</Calendar></Calendars>');
ja.push('<Tasks>');
if (ca && ca.ok) Z._tarefasHier(ja, ca, $, da, ea, ia, ga, ha);
else { var na = 0; $.etapas.forEach(function (pa, qa) {
if (ga.ids[pa.id]) return;
na++;
var ra = !!pa.marco || !pa.duracao;
var sa = Math.round(Z._diasDaTarefa(ia, pa, false) * 8);
var ta = ra ? pa.dataInicio : E(pa.dataFim, da, ea);
var ua = [];
(pa.preds || []).forEach(function (Aa) { if (ga.ids[Aa]) ua.push(Aa); });
var va = ua.length ? A(pa.dataInicio, "08:00:00") : null;
var wa = Z._pisoAvanco(ia, pa, false);
if (wa && (!va || wa > va)) va = wa;
var xa = "Frente: " + (pa.categoriaNome || pa.categoria || "—") +
(pa.critico ? " | CAMINHO CRITICO (sem folga)" : " | folga: " + (pa.folga || 0) + " dia(s)") +
(pa.editado ? " | duracao informada pela equipe" : "") +
(ua.length ? Z._notaCortada(ua, ga) : "");
var ya = ia ? Z._campos(ja, ia, pa, fa[pa.id], false, ra, 7, va) : null;
if (ya) xa = ya.nota(xa);
ja.push('<Task>');
ja.push('<UID>' + fa[pa.id] + '</UID><ID>' + na + '</ID>');
ja.push('<Name>' + y(((pa.codigo ? pa.codigo + " " : "") + (pa.nome || "Etapa " + (qa + 1))).trim()) + '</Name>');
ja.push('<Active>1</Active><Manual>0</Manual><Type>1</Type><IsNull>0</IsNull>');
ja.push('<OutlineLevel>1</OutlineLevel><WBS>' + (qa + 1) + '</WBS>');
ja.push('<Start>' + A(pa.dataInicio, "08:00:00") + '</Start>');
ja.push('<Finish>' + A(ta, ra ? "08:00:00" : "17:00:00") + '</Finish>');
ja.push('<Duration>PT' + sa + 'H0M0S</Duration><DurationFormat>7</DurationFormat>');
if (ya) ya.trabalho();
ja.push('<Milestone>' + (ra ? 1 : 0) + '</Milestone>');
if (ya) ya.estado();
if (ya && ya.restricao()) { }
else if (va) { ja.push('<ConstraintType>' + k + '</ConstraintType>'); ja.push('<CalendarUID>1</CalendarUID><ConstraintDate>' + va + '</ConstraintDate>'); }
else { ja.push('<ConstraintType>0</ConstraintType>'); ja.push('<CalendarUID>1</CalendarUID>'); }
ja.push('<Critical>' + (pa.critico ? 1 : 0) + '</Critical>');
ja.push('<Notes>' + y(xa) + '</Notes>');
if (ya) ya.valorAgregado();
var za = [];
(pa.preds || []).forEach(function (Aa) {
if (ga.ids[Aa] || !fa[Aa]) return;
var Ba = s(pa, Aa);
za.push({ uid: fa[Aa], tipo: Ba.tipo, dias: Ba.dias });
});
Z._linksExtras(pa, ha).forEach(function (Aa) { za.push(Aa); });
za.forEach(function (Aa) {
ja.push('<PredecessorLink><PredecessorUID>' + Aa.uid + '</PredecessorUID>' +
'<Type>' + Aa.tipo + '</Type><CrossProject>0</CrossProject>' +
'<LinkLag>' + Math.round(Aa.dias * c) + '</LinkLag><LagFormat>7</LagFormat></PredecessorLink>');
});
if (ya) ya.linhaBase();
ja.push('</Task>');
});
if (ha.tem) Z._tarefasExtras(ja, ha, fa, $, da, ea, ia, na + 1, 1, 0, ga);
}
ja.push('</Tasks>');
Z._blocosRecursos(ja, ia);
ja.push('</Project>');
if (ia) Z._fecharRelato(ia, $, ca, ga);
if (aa && aa.relato && typeof aa.relato === "object") {
var oa = ha.conta;
aa.relato.extras = { ok: oa.escritas > 0, escritas: oa.escritas, doContratante: oa.doContratante,
depoisDaEntrega: oa.depoisDaEntrega,
motivo: oa.escritas
? oa.escritas + " tarefa(s) sem preco no arquivo (" + oa.doContratante + " a cargo do contratante" +
(oa.depoisDaEntrega ? ", " + oa.depoisDaEntrega + " terminando depois da entrega das etapas" : "") +
"). Elas entram no PRAZO e nao no dinheiro: nenhuma leva custo."
: "nenhuma tarefa sem preco neste cronograma." };
aa.relato.opcionais = ga.tem
? { fora: ga.etapas.length, etapas: ga.etapas, texto: Y(ga, $.etapas.length),
motivo: ga.etapas.length + " etapa(s) opcional(is) NAO foi/foram para o arquivo, porque o prazo e o valor deste cronograma sao os do escopo contratado. " +
"O arquivo declara quais no campo Assunto (Subject) do projeto. Para ve-las no Project, ligue \"opcionais dentro do prazo\" no cronograma." }
: { fora: 0, etapas: [], texto: "", motivo: "nenhuma etapa opcional fora do prazo — o arquivo tem o cronograma inteiro." };
}
return ja.join("\n");
},
_fecharRelato: function (_, $, aa, ba) {
if (_.relato.custo) {
var ca = _.relato.custo, da = 0, ea;
($.atividades || []).forEach(function (ja) {
if (ja.tipo !== "etapa") return;
ea = Z._valor(_, ja);
if (ea == null) ca.semValor++; else da += ea;
});
if (!$.atividades) {
$.etapas.forEach(function (ja) { ea = Z._valor(_, ja); if (ea == null) ca.semValor++; else da += ea; });
}
ca.total = Math.round(ca.total * 100) / 100;
ca.totalEtapas = Math.round(da * 100) / 100;
ca.residuo = Math.round((ca.totalEtapas - ca.total) * 100) / 100;
ca.ok = ca.tarefas > 0;
ca.motivo = !ca.tarefas
? "nenhuma tarefa recebeu valor de venda (passe ctx.valores ao Cronograma.estimar, ou opts.custos.porId) — o arquivo saiu sem dinheiro, em vez de sair com custo direto."
: ca.tarefas + " tarefa(s) com preco de VENDA, total R$ " + R(ca.total) +
(ca.residuo ? " — ⚠ R$ " + R(ca.residuo) + " do total das etapas (R$ " + R(ca.totalEtapas) +
") NAO esta no arquivo: e o que ficou fora do cronograma (servico sem quantidade, parte recolhida" +
(ba && ba.tem ? ", e o preco de " + ba.etapas.length + " etapa(s) OPCIONAL(IS) fora do prazo contratado — esse nao e furo: e o que o \"Valor total\" nao cobra" : "") + ")."
: " — fecha com o total das etapas.") +
(ca.folhasSemValor ? " ⚠ " + ca.folhasSemValor + " tarefa(s) sem valor no mapa ficaram sem dinheiro nenhum." : "") +
" Custo direto nao sai daqui.";
}
if (_.relato.base && _.relato.base.ok) {
var fa = _.relato.base;
fa.motivo += " No arquivo: " + fa.escritas + " em tarefa-folha" +
(fa.emResumo ? " e " + fa.emResumo + " em tarefa-RESUMO (a barra cinza do resumo: o Project nao a calcula sozinho)" : "") +
(fa.custoEm != null ? ". Dinheiro da base em " + fa.custoEm + " tarefa(s), R$ " + R(fa.custoSoma || 0) +
(fa.custoOmitido ? " — em " + fa.custoOmitido + " no(s) de cima o valor NAO saiu de proposito: eles carregam o mesmo dinheiro dos de baixo e a coluna somaria duas vezes" : "") : "") + ".";
}
if (_.relato.avanco && _.relato.avanco.ok) {
var ga = _.relato.avanco;
ga.motivo += " No arquivo: " + ga.escritos + " tarefa(s) com percentual" +
(ga.emResumo ? " — ⚠ em " + ga.emResumo + " no(s) o percentual NAO foi escrito, porque eles sairam como tarefa-RESUMO e o Project calcula o resumo pelos filhos; num detalhe menos fundo esse mesmo no vira folha e a barra mostra o avanco" : "") + ".";
}
if (_.relato.restricoes) {
var ha = _.relato.restricoes;
ha.ok = (ha.nia + ha.tae + ha.dia + ha.nid + ha.nta + ha.dta + ha.mtp) > 0;
ha.motivo = (ha.ok ? "" : "nenhuma data fixada neste cronograma — ") +
ha.nia + " data(s) \"nao iniciar antes de\" (ConstraintType 4), " + ha.tae + " prazo(s) \"terminar ate\"" +
(ha.dia ? ", " + ha.dia + " \"deve iniciar em\"" : "") + (ha.nid ? ", " + ha.nid + " \"nao iniciar depois de\"" : "") +
(ha.nta ? ", " + ha.nta + " \"nao terminar antes de\"" : "") + (ha.dta ? ", " + ha.dta + " \"deve terminar em\"" : "") +
(ha.mtp ? ", " + ha.mtp + " \"o mais tarde possivel\"" : "") +
(ha.ancoras ? " — " + ha.ancoras + " sairam como ANCORA (nao iniciar antes de, na data do OrcaPRO)" +
(ha.estouradas ? ", sendo " + ha.estouradas + " ja estourada(s)" : "") +
", porque como restricao elas venceriam a rede dentro do Project e mudariam as datas do PDF" : "") +
(ha.deadlines ? ". " + ha.deadlines + " prazo(s) tambem como Deadline (a seta que alerta sem mexer na rede)" : "") + ".";
}
if (_._destino) {
var ia;
for (ia in _.relato) if (r(_.relato, ia)) _._destino[ia] = _.relato[ia];
}
}
};
a.MSProject = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : this);
