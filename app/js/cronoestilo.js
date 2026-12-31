/*RA:c9fad6fb4db3b34d2c59d2e2c6834e02:1b5b114be1b9329a00df11e0645079b9*/
(function (a) {
"use strict";
var b = [
{ id: "oficial", nome: "Oficial (físico-financeiro tabular)", desc: "Etapas × meses, com % e R$ por período, total, acumulado e assinatura do responsável técnico. Sem barras." },
{ id: "simples", nome: "Simples (barras por mês e parcela)", desc: "Uma barra por mês em que a etapa trabalha, com o valor da parcela." },
{ id: "gantt", nome: "Gantt (estilo MS Project)", desc: "Tarefas, predecessoras, caminho crítico, % concluído, físico-financeiro e curva S." }
];
var c = { prefeitura: "oficial", edital: "oficial", industrial: "gantt", comercial: "gantt", residencial: "simples", reforma: "simples", condominio: "simples" };
var d = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var e = { barra: "#4f81bd", feito: "#1f3864", critica: "#e06666", criticaFeito: "#c00000", resumo: "#111827", linha: "#cbd5e1", hoje: "#dc2626", marco: "#111827", seta: "#475569", faixa: "#f1f5f9" };
function f(P) { return String(P == null ? "" : P); }
function g(P) { return f(P).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h(P) { return Math.round((Number(P) || 0) * 100 + (P < 0 ? -1e-9 : 1e-9)) / 100; }
function i(P) { var Q = Number(P); return isFinite(Q) ? Q : 0; }
function j(P) {
if (a[P]) return a[P];
var Q = { Cronograma: "cronograma", Orcamento: "orcamento" }[P];
try { if (typeof require === "function" && Q) return require("./" + Q + ".js"); } catch (R) { }
return null;
}
function k(P) { return (Math.round(i(P) * 100) / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function l(P) { return (Math.round(i(P) * 100) / 100).toFixed(2).replace(".", ",") + "%"; }
function m(P) { return P ? ("0" + P.getDate()).slice(-2) + "/" + ("0" + (P.getMonth() + 1)).slice(-2) + "/" + String(P.getFullYear()).slice(2) : ""; }
function n(P) {
var Q = P instanceof Date ? P : new Date(P);
if (isNaN(Q.getTime())) return null;
return new Date(Q.getFullYear(), Q.getMonth(), Q.getDate());
}
function o(P, Q) { return new Date(P.getFullYear(), P.getMonth(), P.getDate() + Q); }
function p(P) { return o(P, -((P.getDay() + 6) % 7)); }
function q(P, Q, R) { return Math.max(Q, Math.min(R, P)); }
function r(P, Q) {
Q = Q || {};
var R = j("Cronograma"), S = j("Orcamento");
if (!R || !R.estimar || !S || !S.cronograma) return { ok: false, erro: "O motor de cronograma não está disponível." };
if (!P || !P.etapas || !P.etapas.length) return { ok: false, erro: "O orçamento não tem etapas." };
var T;
try { T = R.estimar(P); } catch (ua) { T = null; }
if (!T || !T.etapas || T.etapas.length !== P.etapas.length) return { ok: false, erro: "O orçamento não tem cronograma elaborado (durações e dependências das etapas)." };
if (T.temCiclo) return { ok: false, erro: "As dependências das etapas formam um ciclo." };
var U = S.cronograma(P, Q.meses);
if (!U || U.etapas.length !== T.etapas.length) return { ok: false, erro: "O desembolso por mês não fechou com as etapas." };
var V = U.meses;
var W = Q.avanco || {};
var X = n(Q.hoje || new Date());
var Y = [];
T.etapas.forEach(function (ua, va) { Y.push(Q.valores && Q.valores[va] != null ? h(Q.valores[va]) : h(U.etapas[va].total)); });
var Z = [];
T.etapas.forEach(function (ua, va) {
var wa = U.etapas[va].meses.slice(0, V), xa = wa.reduce(function (Ea, Fa) { return Ea + i(Fa); }, 0), ya = Y[va], za = [], Aa = [], Ba = 0, Ca;
for (Ca = 0; Ca < V; Ca++) za.push(xa > 0 ? i(wa[Ca]) / xa : (Ca === 0 ? 1 : 0));
for (Ca = 0; Ca < V; Ca++) { var Da = Ca === V - 1 ? h(ya - Ba) : h(ya * za[Ca]); Aa.push(Da); Ba = h(Ba + Da); }
Z.push({ numero: String(va + 1), nome: f(ua.nome), total: ya, pcts: za, valores: Aa });
});
var _ = 0, $ = [], aa = 0, ba;
Y.forEach(function (ua) { _ = h(_ + ua); });
for (ba = 0; ba < V; ba++) {
var ca = 0; Z.forEach(function (ua) { ca += ua.valores[ba]; }); ca = h(ca); aa = h(aa + ca);
$.push({ valor: ca, pct: _ > 0 ? ca / _ * 100 : 0, acumValor: aa, acumPct: _ > 0 ? aa / _ * 100 : 0 });
}
var da = {}, ea = [], fa = [], ga = {}, ha = {};
T.etapas.forEach(function (ua, va) { da[ua.id] = String(va + 1); });
T.etapas.forEach(function (ua, va) {
var wa = n(ua.dataInicio), xa = n(ua.dataFim), ya = q(i(W[ua.id]), 0, 100);
if (!wa || !xa) return;
if (xa < wa) xa = wa;
var za = !!ua.marco || i(ua.duracao) === 0;
var Aa = (ua.preds || []).map(function (Ta) { return da[Ta]; }).filter(Boolean);
var Ba = { id: ua.id, numero: String(va + 1), nome: f(ua.nome), nivel: 0, tipo: za ? "marco" : "etapa", duracao: i(ua.duracao), inicio: wa, fim: xa, preds: Aa.join(";"), predIds: (ua.preds || []).slice(),
pct: ya, critico: !!ua.critico, folga: i(ua.folga), valor: Y[va], etapaIdx: va };
ea.push(Ba);
ga[ua.id] = ea.length - 1; ha[ua.id] = ea.length - 1;
if (Q.atividades && !za) {
var Ca = (P.etapas[va].itens || []).filter(function (Ta) { return Ta; }), Da = [], Ea = 0, Fa = 10, Ga = [];
Ca.forEach(function (Ta) { var Ua = 1; try { Ua = Math.max(0.01, i(R.estimarItem(Ta, T.params).equipeDias)); } catch (Va) { Ua = 1; } Da.push(Ua); Ga.push(f(Ta.descricao)); });
if (Ca.length > Fa) {
var Ha = Da.slice(Fa - 1).reduce(function (Ta, Ua) { return Ta + Ua; }, 0);
Da = Da.slice(0, Fa - 1).concat([Ha]); Ga = Ga.slice(0, Fa - 1).concat(["Demais serviços (" + (Ca.length - Fa + 1) + ")"]);
}
Ea = Da.reduce(function (Ta, Ua) { return Ta + Ua; }, 0);
var Ia = xa - wa, Ja = 0, Ka = Da.length, La;
for (La = 0; La < Ka; La++) {
var Ma = Ja / Ea, Na = (Ja + Da[La]) / Ea; Ja += Da[La];
var Oa = new Date(wa.getTime() + Ia * Ma), Pa = new Date(wa.getTime() + Ia * Na);
Oa = n(Oa); Pa = n(Pa); if (Pa < Oa) Pa = Oa;
var Qa = ya / 100 * Ea, Ra = Ja - Da[La];
var Sa = q((Qa - Ra) / Da[La], 0, 1) * 100;
ea.push({ id: ua.id + "~a" + La, numero: (va + 1) + "." + (La + 1), nome: Ga[La], nivel: 1, tipo: "atividade", duracao: Math.max(1, Math.round(i(ua.duracao) * Da[La] / Ea)), inicio: Oa, fim: Pa,
preds: La === 0 ? "" : (va + 1) + "." + La, predIds: [], pct: Sa, critico: !!ua.critico, folga: i(ua.folga), valor: null, etapaIdx: va, paiId: ua.id });
if (La === 0) ga[ua.id] = ea.length - 1;
ha[ua.id] = ea.length - 1;
if (La > 0) fa.push({ de: ea.length - 2, para: ea.length - 1, critico: !!ua.critico });
}
}
});
ea.slice().forEach(function (ua) {
if (ua.nivel !== 0) return;
(ua.predIds || []).forEach(function (va) {
if (ha[va] == null) return;
var wa = ea.indexOf(ua), xa = ha[va], ya = (ea[wa + 1] && ea[wa + 1].paiId === ua.id) ? wa + 1 : wa;
var za = !!(ua.critico && ea[xa].critico);
fa.push({ de: xa, para: ya, critico: za });
});
});
var ia = n(T.dataInicio), ja = n(T.dataFim);
var ka = ea.reduce(function (ua, va) { return va.fim > ua ? va.fim : ua; }, ia);
if (ka > ja) ja = ka;
if (Q.marcoFinal !== false && Q.atividades) {
var la = ea.filter(function (ua) { return ua.nivel === 0 && ua.critico; }), ma = la.length ? la[la.length - 1] : ea[ea.length - 1];
ea.push({ id: "~fim", numero: String(T.etapas.length + 1), nome: "Entrega da obra", nivel: 0, tipo: "marco", duracao: 0, inicio: ja, fim: ja, preds: ma ? ma.numero : "", predIds: [], pct: 0, critico: true, folga: 0, valor: null, etapaIdx: -1 });
if (ma) fa.push({ de: ha[ma.id], para: ea.length - 1, critico: true });
}
var na = [], oa = [], pa = new Date(ia.getFullYear(), ia.getMonth(), 1), qa = new Date(ja.getFullYear(), ja.getMonth() + 1, 1);
for (var ra = pa; ra < qa; ra = new Date(ra.getFullYear(), ra.getMonth() + 1, 1)) {
na.push({ rotulo: d[ra.getMonth()] + "/" + String(ra.getFullYear()).slice(2), ini: ra, fim: new Date(ra.getFullYear(), ra.getMonth() + 1, 1) });
}
for (var sa = p(ia); sa <= ja || oa.length < 1; sa = o(sa, 7)) { var ta = o(sa, 3); oa.push({ ini: sa, fim: o(sa, 7), mes: ta.getFullYear() * 12 + ta.getMonth() }); }
return { ok: true, linhas: ea, deps: fa, meses: na, semanas: oa, dataInicio: ia, dataFim: ja, hoje: X, total: _,
fin: { rotulos: U.rotulos || [], linhas: Z, totais: $, nMeses: V, total: _ }, critico: T.caminhoCritico.slice(), totalDias: T.totalDias,
origem: U.base === "gantt" ? "Gantt do orçamento (js/cronograma.js)" : "distribuição proporcional (o orçamento não tem Gantt elaborado)", base: U.base };
}
function s(P) { return P === "oficial" || P === "simples" || P === "gantt"; }
function t(P) { return c[P] || "oficial"; }
function u(P) { return (P === "relatorioExecutivo" || P === "planejamento" || P === "tecnico") ? "gantt" : null; }
var v = ".ce{font-family:Arial,Helvetica,sans-serif;color:#111827;font-size:9pt}.ce h2{font-size:12pt;margin:0 0 6px}" +
".ce table{border-collapse:collapse;width:100%}.ce th,.ce td{border:1px solid #94a3b8;padding:2px 4px}.ce th{background:#e5e7eb;font-weight:700;text-align:center}" +
".ce td.n{text-align:right;white-space:nowrap}.ce tr.tt td{font-weight:700;background:#f3f4f6}.ce .nota{font-size:8pt;color:#475569;margin:6px 0}" +
".ce td.bar{background:#4f81bd;color:#fff;text-align:center}.ce .ass{margin-top:22px;display:flex;gap:40px}.ce .ass div{border-top:1px solid #111827;padding-top:3px;min-width:220px;font-size:8.5pt}";
function w(P, Q) { return P.fin.rotulos && P.fin.rotulos[Q] ? P.fin.rotulos[Q] : (Q + 1) + "º mês"; }
function x(P, Q) {
Q = Q || {};
var R = P.fin, S = '<div class="ce ce-oficial"><style>' + v + '</style><h2>Cronograma físico-financeiro</h2><table><thead><tr><th>ITEM</th><th>ETAPA</th><th>VALOR (R$)</th>', T;
for (T = 0; T < R.nMeses; T++) S += '<th>' + g(w(P, T)) + '</th>';
S += '<th>TOTAL (R$)</th></tr></thead><tbody>';
R.linhas.forEach(function (V) {
S += '<tr><td style="text-align:center">' + g(V.numero) + '</td><td>' + g(V.nome) + '</td><td class="n">' + k(V.total) + '</td>';
for (T = 0; T < R.nMeses; T++) S += '<td class="n" style="font-size:7.5pt">' + l(V.pcts[T] * 100) + '<br>' + k(V.valores[T]) + '</td>';
S += '<td class="n">' + k(V.total) + '</td></tr>';
});
S += '<tr class="tt"><td></td><td>TOTAL</td><td class="n">' + k(R.total) + '</td>';
for (T = 0; T < R.nMeses; T++) S += '<td class="n" style="font-size:7.5pt">' + l(R.totais[T].pct) + '<br>' + k(R.totais[T].valor) + '</td>';
S += '<td class="n">' + k(R.total) + '</td></tr><tr><td></td><td>Acumulado</td><td></td>';
for (T = 0; T < R.nMeses; T++) S += '<td class="n" style="font-size:7.5pt">' + l(R.totais[T].acumPct) + '<br>' + k(R.totais[T].acumValor) + '</td>';
S += '<td></td></tr></tbody></table><p class="nota">Origem: ' + g(P.origem) + '. Em cada mês, o percentual físico da etapa e o valor financeiro; o último mês fecha o total da etapa.</p>';
var U = Q.rt || {};
S += '<div class="ass"><div>' + g(U.nome || "{rt.nome}") + '<br>Responsável técnico<br>CREA/CAU: ' + g(U.registro || "{rt.crea}") + ' · ' + g(U.tipoArt || "ART/RRT") + ': ' + g(U.art || "{rt.art}") + '</div></div></div>';
return S;
}
function y(P, Q) {
var R = P.fin, S = '<div class="ce ce-simples"><style>' + v + '</style><h2>Cronograma de execução e desembolso</h2><table><thead><tr><th>ETAPA</th><th>VALOR (R$)</th>', T;
for (T = 0; T < R.nMeses; T++) S += '<th>' + g(w(P, T)) + '</th>';
S += '</tr></thead><tbody>';
R.linhas.forEach(function (U) {
S += '<tr><td>' + g(U.numero + " " + U.nome) + '</td><td class="n">' + k(U.total) + '</td>';
for (T = 0; T < R.nMeses; T++) S += U.valores[T] > 0 ? '<td class="bar n" style="font-size:7.5pt">' + k(U.valores[T]) + '</td>' : '<td></td>';
S += '</tr>';
});
S += '<tr class="tt"><td>Parcela do mês</td><td class="n">' + k(R.total) + '</td>';
for (T = 0; T < R.nMeses; T++) S += '<td class="n" style="font-size:7.5pt">' + k(R.totais[T].valor) + '</td>';
S += '</tr><tr><td>Acumulado</td><td></td>';
for (T = 0; T < R.nMeses; T++) S += '<td class="n" style="font-size:7.5pt">' + l(R.totais[T].acumPct) + '</td>';
S += '</tr></tbody></table>' + (Q && Q.desembolso === false ? '' : '<p class="nota">A barra marca os meses em que a etapa trabalha, com a parcela a pagar. Origem: ' + g(P.origem) + '.</p>') + '</div>';
return S;
}
function z(P, Q) {
Q = Q || {};
var R = P.linhas, S = P.semanas.length, T = 22, U = 18;
var V = [["Nº", 34], ["Tarefa", 250], ["Duração", 52], ["Início", 62], ["Término", 62], ["Predec.", 62], ["% concl.", 50]], W = V.reduce(function (ja, ka) { return ja + ka[1]; }, 0);
var X = q(Math.floor(900 / Math.max(1, S)), 8, 26), Y = W + S * X + 12, Z = U * 2 + R.length * T, _ = P.semanas[0].ini.getTime(), $ = 86400000 * 7;
function aa(ja) { return W + (ja.getTime() - _) / $ * X; }
var ba = '', ca, da = 0;
var ea = Q.hoje === false ? null : (Q.hoje ? n(Q.hoje) : P.hoje);
ba += '<defs><marker id="ceseta" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="' + e.seta + '"/></marker>' +
'<marker id="cesetaC" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="' + e.criticaFeito + '"/></marker></defs>';
V.forEach(function (ja) {
ba += '<rect x="' + da + '" y="0" width="' + ja[1] + '" height="' + (U * 2) + '" fill="#e5e7eb" stroke="#94a3b8"/><text x="' + (da + ja[1] / 2) + '" y="' + (U + 4) + '" text-anchor="middle" font-size="10" font-weight="700">' + g(ja[0]) + '</text>';
da += ja[1];
});
var fa = 0;
while (fa < S) {
var ga = fa; while (ga + 1 < S && P.semanas[ga + 1].mes === P.semanas[fa].mes) ga++;
var ha = new Date(Math.floor(P.semanas[fa].mes / 12), P.semanas[fa].mes % 12, 1);
ba += '<rect x="' + (W + fa * X) + '" y="0" width="' + ((ga - fa + 1) * X) + '" height="' + U + '" fill="#e5e7eb" stroke="#94a3b8"/><text x="' + (W + (fa + (ga - fa + 1) / 2) * X) + '" y="13" text-anchor="middle" font-size="10" font-weight="700">' + d[ha.getMonth()] + '/' + String(ha.getFullYear()).slice(2) + '</text>';
fa = ga + 1;
}
for (ca = 0; ca < S; ca++) {
ba += '<rect x="' + (W + ca * X) + '" y="' + U + '" width="' + X + '" height="' + U + '" fill="#f3f4f6" stroke="#cbd5e1"/>';
if (X >= 14) ba += '<text x="' + (W + ca * X + X / 2) + '" y="' + (U * 2 - 6) + '" text-anchor="middle" font-size="8">' + P.semanas[ca].ini.getDate() + '</text>';
}
R.forEach(function (ja, ka) {
var la = U * 2 + ka * T, ma = ja.nivel === 0 && ja.tipo === "etapa" && P.linhas.some(function (va) { return va.paiId === ja.id; }), na = ja.nivel === 0 ? '#f8fafc' : '#ffffff';
ba += '<rect x="0" y="' + la + '" width="' + Y + '" height="' + T + '" fill="' + na + '" stroke="' + e.linha + '" stroke-width="0.5"/>';
var oa = 0, pa = [ja.numero, ja.nome, ja.tipo === "marco" ? "0 d" : ja.duracao + " d", m(ja.inicio), m(ja.fim), ja.preds, ja.tipo === "marco" ? "" : Math.round(ja.pct) + "%"];
V.forEach(function (va, wa) {
var xa = wa === 1 ? "start" : "middle", ya = wa === 1 ? oa + 4 + ja.nivel * 14 : oa + va[1] / 2, za = pa[wa];
if (wa === 1 && za.length > 40 - ja.nivel * 3) za = za.slice(0, 38 - ja.nivel * 3) + "…";
ba += '<text x="' + ya + '" y="' + (la + 15) + '" text-anchor="' + xa + '" font-size="9"' + (ja.nivel === 0 ? ' font-weight="700"' : '') + (ja.critico && wa === 1 ? ' fill="' + e.criticaFeito + '"' : '') + '>' + g(za) + '</text>';
oa += va[1];
});
var qa = aa(ja.inicio), ra = Math.max(aa(ja.fim), qa + 3), sa = la + T / 2;
if (ja.tipo === "marco") {
ba += '<polygon points="' + qa + ',' + (sa - 7) + ' ' + (qa + 7) + ',' + sa + ' ' + qa + ',' + (sa + 7) + ' ' + (qa - 7) + ',' + sa + '" fill="' + (ja.critico ? e.criticaFeito : e.marco) + '"/>';
} else if (ma) {
ba += '<rect x="' + qa + '" y="' + (sa - 3) + '" width="' + (ra - qa) + '" height="6" fill="' + e.resumo + '"/>' +
'<polygon points="' + qa + ',' + (sa + 3) + ' ' + (qa + 7) + ',' + (sa + 3) + ' ' + qa + ',' + (sa + 9) + '" fill="' + e.resumo + '"/>' +
'<polygon points="' + ra + ',' + (sa + 3) + ' ' + (ra - 7) + ',' + (sa + 3) + ' ' + ra + ',' + (sa + 9) + '" fill="' + e.resumo + '"/>';
if (ja.pct > 0) ba += '<rect x="' + qa + '" y="' + (sa - 1) + '" width="' + ((ra - qa) * ja.pct / 100) + '" height="2" fill="#fbbf24"/>';
} else {
var ta = ja.critico ? e.critica : e.barra, ua = ja.critico ? e.criticaFeito : e.feito;
ba += '<rect x="' + qa + '" y="' + (sa - 6) + '" width="' + (ra - qa) + '" height="12" fill="' + ta + '" stroke="' + ua + '" stroke-width="0.7"/>';
if (ja.pct > 0) ba += '<rect x="' + qa + '" y="' + (sa - 6) + '" width="' + ((ra - qa) * ja.pct / 100) + '" height="12" fill="' + ua + '"/>';
}
});
P.deps.forEach(function (ja) {
var ka = R[ja.de], la = R[ja.para]; if (!ka || !la) return;
var ma = U * 2 + ja.de * T + T / 2, na = U * 2 + ja.para * T + T / 2, oa = aa(ka.fim), pa = aa(la.inicio), qa;
if (pa >= oa + 12) qa = 'M' + oa + ',' + ma + ' H' + (oa + 6) + ' V' + na + ' H' + pa;
else { var ra = na > ma ? ma + T / 2 : ma - T / 2; qa = 'M' + oa + ',' + ma + ' H' + (oa + 6) + ' V' + ra + ' H' + (pa - 6) + ' V' + na + ' H' + pa; }
ba += '<path d="' + qa + '" fill="none" stroke="' + (ja.critico ? e.criticaFeito : e.seta) + '" stroke-width="0.9" marker-end="url(#' + (ja.critico ? 'cesetaC' : 'ceseta') + ')"/>';
});
if (ea && ea >= P.semanas[0].ini && ea <= P.semanas[S - 1].fim) {
var ia = aa(ea);
ba += '<line x1="' + ia + '" y1="' + U + '" x2="' + ia + '" y2="' + Z + '" stroke="' + e.hoje + '" stroke-width="1.2" stroke-dasharray="4 3"/><text x="' + (ia + 3) + '" y="' + (U * 2 + 9) + '" font-size="8" fill="' + e.hoje + '">Hoje</text>';
}
return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Y + ' ' + Z + '" width="100%" font-family="Arial,Helvetica,sans-serif" class="ce-gantt-svg">' + ba + '</svg>', largura: Y, altura: Z };
}
function A(P, Q) {
var R = P.fin, S = (Q && Q.largura) || 520, T = 170, U = 38, V = 10, W = 22, X = 10, Y = R.nMeses, Z, _ = '';
function $(ca) { return U + (Y === 1 ? 0 : ca / (Y - 1)) * (S - U - X); }
function aa(ca) { return V + (1 - ca / 100) * (T - V - W); }
for (Z = 0; Z <= 4; Z++) _ += '<line x1="' + U + '" y1="' + aa(Z * 25) + '" x2="' + (S - X) + '" y2="' + aa(Z * 25) + '" stroke="#e2e8f0"/><text x="' + (U - 4) + '" y="' + (aa(Z * 25) + 3) + '" text-anchor="end" font-size="8">' + (Z * 25) + '%</text>';
var ba = ['' + $(0) + ',' + aa(0)];
for (Z = 0; Z < Y; Z++) ba.push($(Z + (Y === 1 ? 0 : 0)) + ',' + aa(R.totais[Z].acumPct));
_ += '<polyline points="' + ba.join(" ") + '" fill="none" stroke="' + e.feito + '" stroke-width="2"/>';
for (Z = 0; Z < Y; Z++) _ += '<circle cx="' + $(Z) + '" cy="' + aa(R.totais[Z].acumPct) + '" r="2.5" fill="' + e.feito + '"/><text x="' + $(Z) + '" y="' + (T - 8) + '" text-anchor="middle" font-size="8">' + g(w(P, Z)) + '</text>';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + S + ' ' + T + '" width="100%" style="max-width:' + S + 'px" font-family="Arial,Helvetica,sans-serif" class="ce-curvas">' + _ + '</svg>';
}
function B(P, Q) {
Q = Q || {};
var R = z(P, Q), S = P.fin, T;
var U = '<div class="ce ce-gantt"><style>' + v + '.ce-gantt .fin td,.ce-gantt .fin th{font-size:7.5pt}</style><h2>Cronograma — ' + g(Q.titulo || "Gantt do orçamento") + '</h2>' + R.svg +
'<p class="nota">Barra azul: atividade; preenchida, o % concluído. Barra preta com pontas: resumo da etapa. Losango: marco. <span style="color:' + e.criticaFeito + '">Vermelho: caminho crítico</span> (dependências em seta). Linha tracejada: hoje. Origem do prazo: ' + g(P.origem) + '.</p>' +
'<div style="display:flex;gap:18px;align-items:flex-start"><table class="fin" style="width:auto;flex:1"><thead><tr><th></th>';
for (T = 0; T < S.nMeses; T++) U += '<th>' + g(w(P, T)) + '</th>';
U += '<th>TOTAL</th></tr></thead><tbody><tr><td>Desembolso do mês (R$)</td>';
for (T = 0; T < S.nMeses; T++) U += '<td class="n">' + k(S.totais[T].valor) + '</td>';
U += '<td class="n">' + k(S.total) + '</td></tr><tr><td>% do mês</td>';
for (T = 0; T < S.nMeses; T++) U += '<td class="n">' + l(S.totais[T].pct) + '</td>';
U += '<td class="n">100,00%</td></tr><tr class="tt"><td>Acumulado (R$)</td>';
for (T = 0; T < S.nMeses; T++) U += '<td class="n">' + k(S.totais[T].acumValor) + '</td>';
U += '<td></td></tr><tr class="tt"><td>% acumulado</td>';
for (T = 0; T < S.nMeses; T++) U += '<td class="n">' + l(S.totais[T].acumPct) + '</td>';
U += '<td></td></tr></tbody></table><div style="flex:0 0 420px"><b style="font-size:8.5pt">Curva S (acumulado planejado)</b><br>' + A(P, { largura: 420 }) + '</div></div></div>';
return U;
}
function C(P, Q, R) {
if (!P || !P.ok) return "";
if (Q === "oficial") return x(P, R);
if (Q === "simples") return y(P, R);
if (Q === "gantt") return B(P, R);
return null;
}
function D(P, Q, R) {
var S = C(P, Q, R); if (S == null) return "";
var T = Q === "gantt" ? "A3 landscape" : "A4 landscape";
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Cronograma</title><style>@page{size:' + T + ';margin:10mm}body{margin:0;background:#fff}</style></head><body>' + S + '</body></html>';
}
function E(P) { var Q = ""; while (P > 0) { var R = (P - 1) % 26; Q = String.fromCharCode(65 + R) + Q; P = Math.floor((P - 1) / 26); } return Q; }
function F(P) { return { type: "pattern", pattern: "solid", fgColor: { argb: P } }; }
function G() { var P = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: P, left: P, bottom: P, right: P }; }
function H(P) { return "FF" + f(P).replace("#", "").toUpperCase(); }
var I = '"R$" #,##0.00', J = '0.00"%"';
function K(P, Q, R) {
R = R || {};
var S = Q.fin, T = S.nMeses, U = R.fonte || "Arial", V = R.cabCor || "FF111827", W = R.linha || 1, X = 4, Y, Z;
function _(la, ma, na, oa, pa) { var qa = P.getCell(la, ma); qa.value = na; if (oa) qa.numFmt = oa; qa.font = { name: U, size: 9, bold: !!pa }; qa.border = G(); return qa; }
function $(la, ma, na) { var oa = P.getCell(la, ma); oa.value = na; oa.font = { name: U, size: 9, bold: true, color: { argb: "FFFFFFFF" } }; oa.fill = F(V); oa.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; oa.border = G(); }
var aa = W;
P.mergeCells(aa, 1, aa, 3 + T * 2 + 1); P.getCell(aa, 1).value = R.titulo || "Cronograma físico-financeiro"; P.getCell(aa, 1).font = { name: U, size: 12, bold: true }; aa += 2;
$(aa, 1, "ITEM"); $(aa, 2, "ETAPA"); $(aa, 3, "VALOR (R$)");
for (Y = 0; Y < T; Y++) { P.mergeCells(aa, X + Y * 2, aa, X + Y * 2 + 1); $(aa, X + Y * 2, S.rotulos[Y] || (Y + 1) + "º mês"); $(aa, X + Y * 2 + 1, ""); }
var ba = X + T * 2; $(aa, ba, "TOTAL (R$)");
aa++;
$(aa - 0, 1, ""); $(aa, 2, ""); $(aa, 3, "");
for (Y = 0; Y < T; Y++) { $(aa, X + Y * 2, "%"); $(aa, X + Y * 2 + 1, "R$"); }
$(aa, ba, ""); var ca = aa; aa++;
var da = aa;
S.linhas.forEach(function (la) {
_(aa, 1, la.numero); _(aa, 2, la.nome); _(aa, 3, la.total, I);
for (Z = 0; Z < T; Z++) {
var ma = E(X + Z * 2), na = X + Z * 2 + 1;
_(aa, X + Z * 2, la.pcts[Z], "0.00%").protection = { locked: false };
var oa = Z === T - 1 ? { formula: "$C" + aa + "-SUM(" + E(X + 1) + aa + (Z > 0 ? ":" + E(X + (Z - 1) * 2 + 1) + aa : "") + ")", result: la.valores[Z] } : { formula: "ROUND($C" + aa + "*" + ma + aa + ",2)", result: la.valores[Z] };
if (Z === T - 1 && T === 1) oa = { formula: "$C" + aa, result: la.valores[Z] };
else if (Z === T - 1) {
var pa = []; for (var qa = 0; qa < Z; qa++) pa.push(E(X + qa * 2 + 1) + aa);
oa = { formula: "$C" + aa + "-(" + pa.join("+") + ")", result: la.valores[Z] };
}
_(aa, na, oa, I);
}
_(aa, ba, { formula: "SUM(" + (function () { var ra = []; for (var sa = 0; sa < T; sa++) ra.push(E(X + sa * 2 + 1) + aa); return ra.join(","); })() + ")", result: la.total }, I);
aa++;
});
var ea = aa;
_(ea, 1, "", null, true); _(ea, 2, "TOTAL", null, true); _(ea, 3, { formula: "SUM(C" + da + ":C" + (ea - 1) + ")", result: S.total }, I, true);
for (Z = 0; Z < T; Z++) {
var fa = E(X + Z * 2 + 1);
_(ea, X + Z * 2, { formula: "IFERROR(" + fa + ea + "/$C" + ea + ",0)", result: S.totais[Z].valor / (S.total || 1) }, "0.00%", true);
_(ea, X + Z * 2 + 1, { formula: "SUM(" + fa + da + ":" + fa + (ea - 1) + ")", result: S.totais[Z].valor }, I, true);
}
_(ea, ba, { formula: "SUM(" + E(ba) + da + ":" + E(ba) + (ea - 1) + ")", result: S.total }, I, true);
var ga = ea + 1;
_(ga, 1, ""); _(ga, 2, "Acumulado", null, true); _(ga, 3, "");
for (Z = 0; Z < T; Z++) {
var ha = []; for (var ia = 0; ia <= Z; ia++) ha.push(E(X + ia * 2 + 1) + ea);
_(ga, X + Z * 2, { formula: "IFERROR(" + E(X + Z * 2 + 1) + ga + "/$C" + ea + ",0)", result: S.totais[Z].acumPct / 100 }, "0.00%");
_(ga, X + Z * 2 + 1, { formula: "SUM(" + ha.join(",") + ")", result: S.totais[Z].acumValor }, I);
}
_(ga, ba, "");
P.getColumn(1).width = 7; P.getColumn(2).width = 40; P.getColumn(3).width = 17;
for (Z = 0; Z < T; Z++) { P.getColumn(X + Z * 2).width = 8; P.getColumn(X + Z * 2 + 1).width = 15; }
P.getColumn(ba).width = 17;
var ja = ga + 3, ka = R.rt || {};
P.mergeCells(ja, 2, ja, 3); P.getCell(ja, 2).value = "_____________________________________"; P.getCell(ja + 1, 2).value = ka.nome || "{rt.nome}";
P.getCell(ja + 2, 2).value = "Responsável técnico — CREA/CAU: " + (ka.registro || "{rt.crea}");
P.getCell(ja + 3, 2).value = (ka.tipoArt || "ART/RRT") + ": " + (ka.art || "{rt.art}");
[ja, ja + 1, ja + 2, ja + 3].forEach(function (la) { P.getCell(la, 2).font = { name: U, size: 9 }; });
P.getCell(ja + 5, 2).value = "Origem: " + Q.origem + ". O último mês de cada etapa fecha o total dela; edite os percentuais e os valores recalculam.";
P.getCell(ja + 5, 2).font = { name: U, size: 8, italic: true };
P.views = [{ state: "frozen", ySplit: ca, xSplit: 3 }];
return { ultimaLinha: ja + 5, linhaTotal: ea, linhaAcumulado: ga, colTotal: ba, primeiraLinha: da, colunaValor: function (la) { return X + la * 2 + 1; } };
}
function L(P, Q, R) {
R = R || {};
var S = Q.fin, T = S.nMeses, U = R.fonte || "Arial", V = R.cabCor || "FF111827", W = H(R.corBarra || "#4f81bd"), X = R.linha || 1, Y;
function Z(ca, da, ea, fa, ga) { var ha = P.getCell(ca, da); ha.value = ea; if (fa) ha.numFmt = fa; ha.font = { name: U, size: 9, bold: !!ga }; ha.border = G(); return ha; }
P.mergeCells(X, 1, X, 2 + T); P.getCell(X, 1).value = R.titulo || "Cronograma de execução e desembolso"; P.getCell(X, 1).font = { name: U, size: 12, bold: true }; X += 2;
var _ = X;
["ETAPA", "VALOR (R$)"].forEach(function (ca, da) { var ea = Z(X, da + 1, ca); ea.fill = F(V); ea.font = { name: U, size: 9, bold: true, color: { argb: "FFFFFFFF" } }; ea.alignment = { horizontal: "center" }; });
for (Y = 0; Y < T; Y++) { var $ = Z(X, 3 + Y, S.rotulos[Y] || (Y + 1) + "º mês"); $.fill = F(V); $.font = { name: U, size: 9, bold: true, color: { argb: "FFFFFFFF" } }; $.alignment = { horizontal: "center" }; }
X++;
var aa = X;
S.linhas.forEach(function (ca) {
Z(X, 1, ca.numero + " " + ca.nome); Z(X, 2, ca.total, I);
for (Y = 0; Y < T; Y++) {
var da = Z(X, 3 + Y, ca.valores[Y] > 0 ? ca.valores[Y] : null, I);
if (ca.valores[Y] > 0) { da.fill = F(W); da.font = { name: U, size: 8, color: { argb: "FFFFFFFF" } }; }
}
X++;
});
var ba = X;
Z(ba, 1, "Parcela do mês", null, true); Z(ba, 2, { formula: "SUM(B" + aa + ":B" + (ba - 1) + ")", result: S.total }, I, true);
for (Y = 0; Y < T; Y++) Z(ba, 3 + Y, { formula: "SUM(" + E(3 + Y) + aa + ":" + E(3 + Y) + (ba - 1) + ")", result: S.totais[Y].valor }, I, true);
Z(ba + 1, 1, "Acumulado (%)"); Z(ba + 1, 2, "");
for (Y = 0; Y < T; Y++) Z(ba + 1, 3 + Y, { formula: "IFERROR(SUM($C" + ba + ":" + E(3 + Y) + ba + ")/$B" + ba + ",0)", result: S.totais[Y].acumPct / 100 }, "0.00%");
P.getColumn(1).width = 40; P.getColumn(2).width = 17; for (Y = 0; Y < T; Y++) P.getColumn(3 + Y).width = 14;
P.getCell(ba + 3, 1).value = "A barra marca os meses em que a etapa trabalha, com a parcela a pagar. Origem: " + Q.origem + ".";
P.getCell(ba + 3, 1).font = { name: U, size: 8, italic: true };
P.views = [{ state: "frozen", ySplit: _, xSplit: 2 }];
return { ultimaLinha: ba + 3, linhaTotal: ba, primeiraLinha: aa, colunaValor: function (ca) { return 3 + ca; } };
}
function M(P, Q, R) {
R = R || {};
var S = Q.linhas, T = Q.semanas.length, U = R.fonte || "Arial", V = R.cabCor || "FF111827", W = R.linha || 1, X, Y;
var Z = 7, _ = R.hoje === false ? null : (R.hoje ? n(R.hoje) : Q.hoje);
function $(ua, va, wa, xa) {
var ya = P.getCell(ua, va); if (wa != null) ya.value = wa; xa = xa || {};
ya.font = { name: U, size: xa.size || 9, bold: !!xa.bold, color: xa.cor ? { argb: xa.cor } : undefined };
if (xa.fmt) ya.numFmt = xa.fmt; if (xa.fill) ya.fill = F(xa.fill); if (xa.borda !== false) ya.border = G();
if (xa.al) ya.alignment = { horizontal: xa.al, vertical: "middle" };
return ya;
}
P.mergeCells(W, 1, W, Z); P.getCell(W, 1).value = R.titulo || "Cronograma — Gantt do orçamento"; P.getCell(W, 1).font = { name: U, size: 12, bold: true }; W += 2;
var aa = W, ba = W + 1, ca = Z + 1;
["Nº", "Tarefa", "Duração", "Início", "Término", "Predec.", "% concl."].forEach(function (ua, va) {
P.mergeCells(aa, va + 1, ba, va + 1); $(aa, va + 1, ua, { bold: true, fill: V, cor: "FFFFFFFF", al: "center" }); $(ba, va + 1, null, { fill: V });
});
var da = 0;
while (da < T) {
var ea = da; while (ea + 1 < T && Q.semanas[ea + 1].mes === Q.semanas[da].mes) ea++;
var fa = new Date(Math.floor(Q.semanas[da].mes / 12), Q.semanas[da].mes % 12, 1);
if (ea > da) P.mergeCells(aa, ca + da, aa, ca + ea);
$(aa, ca + da, d[fa.getMonth()] + "/" + String(fa.getFullYear()).slice(2), { bold: true, fill: "FFE5E7EB", al: "center", size: 8 });
for (Y = da + 1; Y <= ea; Y++) $(aa, ca + Y, null, { fill: "FFE5E7EB" });
da = ea + 1;
}
for (X = 0; X < T; X++) { $(ba, ca + X, Q.semanas[X].ini.getDate(), { size: 7, fill: "FFF3F4F6", al: "center" }); P.getColumn(ca + X).width = 2.6; }
var ga = ba + 1, ha = false;
S.forEach(function (ua, va) {
var wa = ga + va, xa = ua.nivel === 0 && ua.tipo === "etapa" && S.some(function (Ha) { return Ha.paiId === ua.id; });
var ya = (ua.nivel ? "      " : "") + ua.nome, za = ua.critico ? "FFC00000" : undefined;
$(wa, 1, ua.numero, { al: "center", bold: ua.nivel === 0 }); $(wa, 2, ya, { bold: ua.nivel === 0, cor: za });
$(wa, 3, ua.tipo === "marco" ? "0 d" : ua.duracao + " d", { al: "center" }); $(wa, 4, ua.inicio, { fmt: "dd/mm/yy", al: "center" }); $(wa, 5, ua.fim, { fmt: "dd/mm/yy", al: "center" });
$(wa, 6, ua.preds, { al: "center" }); $(wa, 7, ua.tipo === "marco" ? null : ua.pct / 100, { fmt: "0%", al: "center" });
var Aa = ua.inicio.getTime(), Ba = Math.max(ua.fim.getTime(), Aa + 86400000), Ca = Aa + (Ba - Aa) * ua.pct / 100;
for (X = 0; X < T; X++) {
var Da = Q.semanas[X].ini.getTime(), Ea = Q.semanas[X].fim.getTime(), Fa = $(wa, ca + X, null, { borda: false });
Fa.border = { left: { style: "hair", color: { argb: "FFE2E8F0" } }, right: { style: "hair", color: { argb: "FFE2E8F0" } }, bottom: { style: "hair", color: { argb: "FFE2E8F0" } } };
if (ua.tipo === "marco") { if (Aa >= Da && Aa < Ea) { Fa.value = "◆"; Fa.font = { name: U, size: 10, bold: true, color: { argb: ua.critico ? "FFC00000" : "FF111827" } }; Fa.alignment = { horizontal: "center" }; } }
else if (Ba > Da && Aa < Ea) {
var Ga = (Math.max(Da, Aa) + Math.min(Ea, Ba)) / 2;
if (xa) Fa.fill = F("FF111827");
else if (Ga <= Ca) Fa.fill = F(ua.critico ? "FFC00000" : "FF1F3864");
else Fa.fill = F(ua.critico ? "FFE06666" : "FF4F81BD");
}
if (_ && _.getTime() >= Da && _.getTime() < Ea) { Fa.border = { left: { style: "medium", color: { argb: "FFDC2626" } }, right: Fa.border.right, bottom: Fa.border.bottom }; ha = true; }
}
});
var ia = ga + S.length + 1, ja = Q.fin;
P.getColumn(1).width = 6; P.getColumn(2).width = 40; P.getColumn(3).width = 8; P.getColumn(4).width = 10; P.getColumn(5).width = 10; P.getColumn(6).width = 9; P.getColumn(7).width = 8;
var ka = [], la = 0;
while (la < T) { var ma = la; while (ma + 1 < T && Q.semanas[ma + 1].mes === Q.semanas[la].mes) ma++; ka.push([la, ma]); la = ma + 1; }
P.mergeCells(ia, 1, ia, Z); $(ia, 1, "FÍSICO-FINANCEIRO", { bold: true, fill: V, cor: "FFFFFFFF" });
var na = ["Desembolso do mês (R$)", "% do mês", "Acumulado (R$)", "% acumulado"];
na.forEach(function (ua, va) { P.mergeCells(ia + 1 + va, 1, ia + 1 + va, Z); $(ia + 1 + va, 1, ua, { bold: va > 1 }); });
var oa = {}; Q.meses.forEach(function (ua, va) { oa[ua.rotulo] = va; });
var pa = [], qa = 0;
ka.forEach(function (ua, va) {
var wa = new Date(Math.floor(Q.semanas[ua[0]].mes / 12), Q.semanas[ua[0]].mes % 12, 1), xa = d[wa.getMonth()] + "/" + String(wa.getFullYear()).slice(2);
var ya = ja.rotulos.indexOf(xa); if (ya < 0) ya = qa;
pa.push({ sp: ua, idx: ya }); qa++;
});
pa.forEach(function (ua) {
var va = ua.sp, wa = ja.totais[ua.idx]; if (!wa) return;
[[0, wa.valor, I], [1, wa.pct / 100, "0.00%"], [2, wa.acumValor, I], [3, wa.acumPct / 100, "0.00%"]].forEach(function (xa) {
var ya = ia + 1 + xa[0], za = xa[1];
if (va[1] > va[0]) P.mergeCells(ya, ca + va[0], ya, ca + va[1]);
$(ya, ca + va[0], za, { fmt: xa[2], size: 7, al: "center", bold: xa[0] > 1 });
for (var Aa = va[0] + 1; Aa <= va[1]; Aa++) $(ya, ca + Aa, null, {});
});
});
var ra = ia + 6;
P.mergeCells(ra, 1, ra, Z); $(ra, 1, "CURVA S (acumulado planejado)", { bold: true, fill: V, cor: "FFFFFFFF" });
for (X = 10; X >= 1; X--) {
var sa = ra + (11 - X); P.mergeCells(sa, 1, sa, Z); $(sa, 1, X * 10 + "%", { al: "right", size: 7 });
pa.forEach(function (ua) {
var va = ja.totais[ua.idx]; if (!va) return;
for (var wa = ua.sp[0]; wa <= ua.sp[1]; wa++) { var xa = $(sa, ca + wa, null, { borda: false }); if (va.acumPct >= X * 10 - 5) xa.fill = F("FF1F3864"); }
});
}
var ta = ra + 12;
P.getCell(ta, 1).value = "Azul: atividade (escuro = % concluído) · preto: resumo da etapa · ◆ marco · vermelho: caminho crítico" + (ha ? " · borda vermelha: hoje" : "") + ". Origem do prazo: " + Q.origem + ".";
P.getCell(ta, 1).font = { name: U, size: 8, italic: true };
P.views = [{ state: "frozen", ySplit: ba, xSplit: Z }];
P.pageSetup = { paperSize: 8, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 };
return { ultimaLinha: ta, primeiraLinha: ga, linhaFin: ia };
}
function N(P, Q, R, S) {
if (!Q || !Q.ok) return null;
if (R === "oficial") return K(P, Q, S);
if (R === "simples") return L(P, Q, S);
if (R === "gantt") return M(P, Q, S);
return null;
}
var O = { ESTILOS: b, PADRAO_PERFIL: c, estiloValido: s, padraoDoPerfil: t, estiloDoDocumento: u, modelo: r, html: C, documento: D, svgGantt: z, svgCurvaS: A, xlsx: N, _fmt: { moeda: k, pc: l, dia: m } };
a.CronoEstilo = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
