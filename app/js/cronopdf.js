/*RA:86528b5a180ef433043b85d202ac9fdd:c7f77497fe9c8f027e80aebbb6a9cebf*/
(function (a) {
"use strict";
function b(r) { return (typeof Util !== "undefined" && Util.esc) ? Util.esc(r) : String(r == null ? "" : r); }
function c(r) { try { return r.toLocaleDateString("pt-BR"); } catch (s) { return "—"; } }
function d(r) { return (typeof Util !== "undefined" && Util.fmtMoeda) ? Util.fmtMoeda(r) : String(r); }
function e(r) { return (Math.round((r || 0) * 10) / 10).toFixed(1).replace(".", ",") + "%"; }
function f(r) { var s = /^0*(\d+)(?:\.0+)?$/.exec(String(r == null ? "" : r).trim()); return s ? String(parseInt(s[1], 10)) : null; }
var g =
'<style>' +
'.cron-doc{width:297mm;max-width:297mm}' +
'.cron-doc .cron-legenda{display:flex;flex-wrap:wrap;gap:8px 16px;margin:10px 0 4px;font-size:9pt;color:#5a6b7b}' +
'.cron-doc .cron-legenda i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}' +
'.cron-doc .cron-nota{font-size:8.8pt;color:#5a6b7b;line-height:1.5;margin-top:6px}' +
'.cron-doc .cron-nota b{color:#0f2740}' +
'.cron-doc .cron-crit{color:#b91c1c;font-weight:700}' +
'.cron-doc .cron-marco{color:#0f172a;font-weight:700}' +
'.cron-doc .cron-barra{display:block;height:5px;border-radius:3px;background:#dbe4ee;margin-top:3px}' +
'.cron-doc .cron-barra span{display:block;height:5px;border-radius:3px;background:#2e6f9e}' +
'.cron-doc .cron-bfr span{background:#b45309}' +
'.cron-doc .cron-aviso{border-left:4px solid #b45309;background:#fdf6ec;padding:8px 12px;margin:10px 0;font-size:9.5pt;color:#7c4a06}' +
'.cron-doc .cron-assin{margin-top:26px;display:flex;justify-content:flex-end}' +
'.cron-doc .cron-assin div{width:80mm;text-align:center;font-size:9.5pt}' +
'.cron-doc .cron-assin .l{border-top:1.5px solid #1a2632;margin-bottom:6px}' +
'@media print{@page{size:A4 landscape;margin:10mm}' +
'.cron-doc{width:auto;max-width:none;padding:0;box-shadow:none;margin:0}' +
'.cron-doc .gantt{page-break-inside:avoid;break-inside:avoid}' +
'.cron-doc table.prop-tbl thead{display:table-header-group}' +
'.cron-doc table.prop-tbl tr{page-break-inside:avoid}}' +
'</style>';
var h =
'<style>' +
'.cron-doc .cron-gpag{margin:0 auto 10px}' +
'.cron-doc .cron-gpag-tit{font-size:8.8pt;color:#5a6b7b;margin:8px 0 3px}' +
'.cron-doc table.cron-eap td.n{white-space:nowrap;color:#5a6b7b}' +
'.cron-doc table.cron-eap tr.h0 td{font-weight:700;background:#f3f6fa}' +
'.cron-doc table.cron-eap tr.h2 td{font-size:8.6pt;color:#334155}' +
'.cron-doc .cron-tag{font-size:8pt;font-weight:400;color:#5a6b7b;border:1px solid #cbd5e1;border-radius:3px;padding:0 4px;margin-left:4px}' +
'@media print{.cron-doc .cron-gpag{page-break-inside:avoid;break-inside:avoid}' +
'.cron-doc .cron-gpag+.cron-gpag{page-break-before:always;break-before:page}}' +
'</style>';
var i =
'<style>' +
'.cron-doc table.cron-eap tr.cron-tx td{background:#faf7ff;border-top:1px dashed #7c3aed;border-bottom:1px dashed #7c3aed}' +
'.cron-doc table.cron-eap tr.cron-tx td.n{color:#6d28d9;font-weight:700}' +
'</style>';
var j =
'<style>' +
'.cron-doc .cdoc-gpag{margin:0 auto 10px}' +
'.cron-doc .cdoc-gpag+.cdoc-gpag{margin-top:14px}' +
'@media print{.cron-doc .cdoc-gpag{page-break-inside:avoid;break-inside:avoid}' +
'.cron-doc .cdoc-gpag+.cdoc-gpag{page-break-before:always;break-before:page}}' +
'</style>';
var k = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var l = { cliente: "Contratante", construtora: "Construtora", terceiro: "Terceiro" };
function m(r) { return !!r && typeof r.getTime === "function" && !isNaN(r.getTime()); }
function n(r, s) { return Object.prototype.hasOwnProperty.call(r, s); }
function o(r) { return typeof r === "number" && isFinite(r); }
function p(r) {
if (!r || r === "0") return "";
return r.split(",").filter(function (s) { return s !== "0"; }).map(function (s) { return "#" + s; }).join(", ");
}
var q = {
_curvaS: function (r, s, t) {
var u = r.lista, v = u.length;
if (!v) return "";
var w = 900, x = 190, y = 46, z = 40, A = 30, B = 14;
var C = w - y - z, D = x - B - A;
var E = 0; u.forEach(function (K) { if (K.pct > E) E = K.pct; });
if (E <= 0) E = 1;
var F = Math.max(4, (C / v) * 0.62);
var G = Math.max(1, Math.ceil(v / 18));
var H = '<svg viewBox="0 0 ' + w + ' ' + x + '" style="width:100%;background:#fff;border:1px solid #d8e0ea;border-radius:8px;font-family:inherit">';
[0, 25, 50, 75, 100].forEach(function (K) {
var L = B + D - (K / 100) * D;
H += '<line x1="' + y + '" y1="' + L.toFixed(1) + '" x2="' + (w - z) + '" y2="' + L.toFixed(1) + '" stroke="#eef2f7" stroke-width="1"/>';
H += '<text x="' + (w - z + 4) + '" y="' + (L + 3).toFixed(1) + '" font-size="8" fill="#94a3b8">' + K + '%</text>';
});
var I = [];
u.forEach(function (K, L) {
var M = y + (L + 0.5) * (C / v);
var N = (K.pct / E) * D * 0.90;
H += '<rect x="' + (M - F / 2).toFixed(1) + '" y="' + (B + D - N).toFixed(1) + '" width="' + F.toFixed(1) +
'" height="' + Math.max(1, N).toFixed(1) + '" rx="2" fill="#2e6f9e" opacity="0.85"><title>' +
b(K.rotulo) + ': ' + e(K.pct) + (s === "valor" ? ' · ' + d(K.valor) : '') + '</title></rect>';
if (L % G === 0) H += '<text x="' + M.toFixed(1) + '" y="' + (x - A + 12) + '" font-size="8" fill="#64748b" text-anchor="middle">' + b(K.rotulo) + '</text>';
I.push(M.toFixed(1) + "," + (B + D - (K.acumPct / 100) * D).toFixed(1));
});
H += '<polyline points="' + I.join(" ") + '" fill="none" stroke="#15803d" stroke-width="1.8"/>';
I.forEach(function (K) { var L = K.split(","); H += '<circle cx="' + L[0] + '" cy="' + L[1] + '" r="2.4" fill="#15803d"/>'; });
if (t && t.temReal) {
var J = [];
t.linhas.forEach(function (K, L) {
if (K.realizado == null) return;
J.push((y + (L + 0.5) * (C / v)).toFixed(1) + "," + (B + D - (K.realizado / 100) * D).toFixed(1));
});
if (J.length) {
H += '<polyline points="' + J.join(" ") + '" fill="none" stroke="#b45309" stroke-width="1.8" stroke-dasharray="5,3"/>';
J.forEach(function (K) { var L = K.split(","); H += '<circle cx="' + L[0] + '" cy="' + L[1] + '" r="2.4" fill="#b45309"/>'; });
}
}
H += '</svg>';
return H + '<div class="cron-legenda" style="margin-top:4px">' +
'<span><i style="background:#2e6f9e"></i>' + (s === "valor" ? "desembolso do mês" : "avanço do mês") + '</span>' +
'<span><i style="background:#15803d"></i>previsto (acumulado)</span>' +
((t && t.temReal) ? '<span><i style="background:#b45309"></i>realizado (avanço medido)</span>' : '') +
'</div>';
},
POR_PAGINA: 22,
_detalhe: function (r) {
var s = r && r.detalhe;
return (s === "subetapa" || s === "servico") ? s : null;
},
_estimarEAP: function (r) {
if (typeof Cronograma === "undefined" || !Cronograma.estimar) return null;
var s = { eap: true };
if (typeof Orcamento !== "undefined") {
try { if (Orcamento.calcular) s.calc = Orcamento.calcular(r); } catch (t) { s.calc = null; }
try { if (Orcamento.valoresEAP) s.valores = Orcamento.valoresEAP(r); } catch (t) { s.valores = null; }
}
return Cronograma.estimar(r, null, s);
},
_hier: function (r, s, t, u) {
if (!s || !Array.isArray(s.atividades)) {
return { ok: false, motivo: (s && s.exec && s.exec.erro) || "o cronograma veio sem a árvore EAP (a tela precisa passar o resultado de Cronograma.estimar com {eap: true})" };
}
var v = [], w = [], x = 0, y = 0, z = 0, A = 0, B;
s.atividades.forEach(function (K) {
if (K.tipo === "servico") {
if (u !== "servico") return;
v.push(K); z++; if (K.semBase) A++;
return;
}
if (K.tipo === "subetapa") x++;
if (K.tipo === "soltos") y++;
v.push(K); w.push(K);
});
for (B = 0; B < w.length; B++) {
if (!m(w[B].dataInicio) || !m(w[B].dataFim)) return { ok: false, motivo: "a linha " + w[B].numero + " ficou sem data no cronograma" };
}
var C = null, D = null, E = null;
function F(K) { return v.every(function (L) { return o(K(L)); }); }
if (F(function (K) { return K.valor; })) {
C = {}; v.forEach(function (K) { C[K.id] = K.valor; });
} else {
E = t.valores || null;
if (!E && typeof Orcamento !== "undefined" && Orcamento.valoresEAP) {
try { E = Orcamento.valoresEAP(r); } catch (K) { E = { ok: false, motivo: "não consegui repartir o preço de venda (" + ((K && K.message) || K) + ")" }; }
}
if (!E) D = "o módulo de orçamento não está carregado";
else if (E.ok === false) D = E.motivo || "os valores de venda por subetapa não fecharam";
else {
var G = E.porId || E;
if (F(function (K) { return n(G, K.id) ? G[K.id] : null; })) { C = {}; v.forEach(function (K) { C[K.id] = G[K.id]; }); }
else D = "os valores de venda recebidos não são deste orçamento (faltam linhas)";
}
}
var H = 0;
if (C) v.forEach(function (K) { if (K.tipo === "etapa") H += C[K.id]; });
var I = this._comExtras(s, v), J = this._comExtras(s, w);
return { ok: true, detalhe: u, linhas: I, gantt: J, paginas: this.paginasGantt(J, this.POR_PAGINA),
valor: C, total: H, motivoValor: D, nSub: x, nSoltos: y, nServ: z, nSemBase: A,
nExtras: (s.extras || []).length,
avisos: (s.exec && s.exec.avisos) || [], rede: !!(s.exec && s.exec.rede) };
},
paginasGantt: function (r, s) {
var t = s > 0 ? s : this.POR_PAGINA, u = [], v = [];
(r || []).forEach(function (w, x) {
var y = r[x + 1];
if (w.tipo === "etapa" && y && y.tipo !== "etapa" && v.length === t - 1 && v.length > 0) { u.push(v); v = []; }
v.push(w);
if (v.length === t) { u.push(v); v = []; }
});
if (v.length) u.push(v);
return u;
},
_temNovo: function (r) {
if (!r) return false;
return !!((r.extras && r.extras.length) || r.avanco || (r.calendarios && (r.calendarios.usados || []).length));
},
_comExtras: function (r, s) {
if (!r || !r.extras || !r.extras.length) return s;
var t = null;
if (typeof CronoExecUI !== "undefined" && CronoExecUI && typeof CronoExecUI.intercalarExtras === "function") {
try { t = CronoExecUI.intercalarExtras(r); } catch (x) { t = null; }
}
if (typeof t !== "function") {
var u = s.slice();
r.extras.forEach(function (x) {
var y = {}, z;
for (z in x) if (n(x, z)) y[z] = x[z];
y.tipo = "extra";
u.push(y);
});
return u;
}
var v = s.map(function (x) {
return { tipo: x.tipo === "etapa" ? "etapa" : (x.tipo === "servico" ? "servico" : "folha"), i: -1, et: x.tipo === "etapa" ? x : null, no: x };
});
var w = null;
try { w = t(v); } catch (x) { w = null; }
if (!w || !w.length) return s;
return w.map(function (x) { return x.no; });
},
_tomadas: function (r) {
var s = {};
if (typeof CronoExecUI === "undefined" || !CronoExecUI) return s;
try { if (CronoExecUI.intercalarExtras) s.intercalar = CronoExecUI.intercalarExtras(r); } catch (u) {}
try { if (CronoExecUI.barraDoPlanejador) s.barraDe = CronoExecUI.barraDoPlanejador(r, null); } catch (u) {}
try {
if (CronoExecUI.camadaDoPlanejador) {
var t = CronoExecUI.camadaDoPlanejador(r, null, {});
if (typeof t === "function") s.camadas = { depois: t };
}
} catch (u) {}
return s;
},
_dependeDe: function (r, s, t, u) {
var v = (typeof Cronograma !== "undefined") ? Cronograma : null;
if (!v || !v._textoRede) return "";
var w = r.predTipoRede || null, x = r.predLagTipo || null;
var y = !!(w || x);
function z(F) {
if (y) return (x && x[F] != null) ? x[F] : null;
return (r.predLag && r.predLag[F] != null) ? r.predLag[F] : null;
}
var A = {};
var B = (r.preds || []).map(function (F) {
A[F] = 1;
var G = (w && w[F]) || (r.predTipo && r.predTipo[F] === "II" ? "II" : "TI");
return { i: F, t: G, l: z(F) };
});
[w, x].forEach(function (F) {
if (!F) return;
for (var G in F) {
if (!n(F, G) || n(A, G)) continue;
A[G] = 1;
B.push({ i: G, t: (w && w[G]) || "TI", l: z(G) });
}
});
var C = (u || []).map(function (F) {
return { i: F.id != null ? F.id : F.i, t: F.tipo || F.t || "TI", l: F.lag != null ? F.lag : (F.l || 0), x: true };
});
var D = B.length ? v._textoRede(B, s, { etapasNum: t || null, vazioExplicito: false })
: (r.predsExplicito && !C.length ? "0" : "");
if (!C.length) return D;
if (!D && r.predsExplicito) D = "0";
var E = v._textoRede(C, s, { vazioExplicito: false });
return D ? D + "," + E : E;
},
_rodapeCal: function (r) {
var s = r && r.calendarios;
if (!s || !(s.usados || []).length) return "";
var t = {}, u = {};
(s.lista || []).forEach(function (x) { if (x && x.id != null) u[String(x.id)] = String(x.nome || x.id); });
function v(x, y) {
if (!x || !x.calendarioId) return;
var z = String(x.calendarioId);
if (!t[z]) t[z] = [];
t[z].push({ rotulo: y, dias: x.duracaoFrente, de: x.dataInicioFrente, ate: x.dataUltimoDia });
}
(r.etapas || []).forEach(function (x, y) { v(x, "etapa " + (y + 1)); });
(r.extras || []).forEach(function (x) { v(x, String(x.numero || "T")); });
var w = [];
(s.usados || []).forEach(function (x) {
var y = String(x), z = t[y] || [];
if (!z.length) return;
var A = null;
(s.lista || []).forEach(function (C) { if (C && String(C.id) === y) A = C; });
var B = 0;
if (A && A.h && A.h.length) A.h.forEach(function (C) { if (C > 0) B++; });
w.push('<b>‡ ' + b(u[y] || y) + '</b>' + (B ? ' — ' + B + ' dia' + (B === 1 ? '' : 's') + ' por semana' : '') + ': ' +
z.map(function (C) {
return b(C.rotulo) + (C.dias != null ? ' (' + C.dias + ' dia' + (C.dias === 1 ? '' : 's') + ' de trabalho' : ' (') +
(m(C.de) && m(C.ate) ? ', de ' + c(C.de) + ' a ' + c(C.ate) : '') + ')';
}).join(' · ') + '.');
});
if (!w.length) return "";
return '<b>Frentes em regime próprio:</b> o prazo acima está em <b>dias úteis da obra</b> — é a régua em que as etapas se somam. ' +
'Onde há <b>‡</b>, a frente trabalha no calendário dela:<br>' + w.join('<br>') + '<br>';
},
_rPagina: function (r, s, t, u) {
var v = s.map(function (w) {
var x = w.tipo !== "etapa";
return { id: w.id, codigo: (x ? "   " : "") + w.numero, nome: w.nome || "", categoria: w.categoria,
categoriaNome: w.categoriaNome, cor: w.cor, inicio: w.inicio, fim: w.fim, duracao: w.duracao, folga: w.folga || 0,
critico: !!w.critico, marco: !!w.marco, editado: !!w.editado, preds: (w.preds || []).slice(), predsExplicito: !!w.predsExplicito,
predLag: w.predLag || {}, predDesloc: w.predDesloc || {}, dataInicio: w.dataInicio, dataFim: w.dataFim,
predTipo: w.predTipo || null, predTipoRede: w.predTipoRede || null, predLagTipo: w.predLagTipo || null,
tipo: w.tipo, avanco: w.avanco || null, calendarioId: w.calendarioId || null,
dataLimite: m(w.dataLimite) ? w.dataLimite : w.dataFim };
});
return { etapas: v, atividades: s, totalDias: r.totalDias, totalSemanas: r.totalSemanas, dataInicio: r.dataInicio,
dataFim: r.dataFim, params: r.params, feriados: r.feriados, caminhoCritico: [], temCiclo: false, pagina: t + 1, paginas: u };
},
_pintor: function (r, s, t) {
if (typeof t.desenharGantt === "function") return "opts";
if (typeof CronoExecUI !== "undefined" && CronoExecUI && typeof CronoExecUI.gantt === "function" && typeof CronoExecUI.linhas === "function") {
try {
var u = CronoExecUI.linhas(r, { detalhe: "subetapa", abertas: {}, intercalar: this._tomadas(r).intercalar || null }) || [];
if (u.length === s.gantt.length && u.every(function (v, w) { var x = v && (v.no || v.et); return !!x && x.id === s.gantt[w].id; })) return "tela";
} catch (v) { }
}
return (typeof UI !== "undefined" && UI._gantt) ? "ui" : "";
},
_ganttPaginado: function (r, s, t) {
var u = this, v = s.paginas, w = v.length, x = [], y = 0, z = 0;
var A = s.pintor = this._pintor(r, s, t);
var B = this._tomadas(r);
v.forEach(function (D, E) {
var F = u._rPagina(r, D, E, w), G = "";
if (A === "opts") G = String(t.desenharGantt(F, { pagina: E + 1, paginas: w, detalhe: s.detalhe, de: z, ate: z + D.length }) || "");
else if (A === "tela") G = String(CronoExecUI.gantt(r, { detalhe: "subetapa", abertas: {}, papel: true, semLegenda: true, de: z, ate: z + D.length,
intercalar: B.intercalar || null, barraDe: B.barraDe || null, camadas: B.camadas || null }) || "");
else if (A === "ui") G = UI._gantt(F, { semLegenda: true }).replace(/ · depende de: [^<]*/g, "");
z += D.length;
var H = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(G);
if (H && +H[1] > 0) y = Math.max(y, +H[2] / +H[1]);
x.push(G);
});
var C = y > 0 ? Math.min(277, Math.floor(170 / y)) : 0;
return x.map(function (D, E) {
var F = v[E];
return '<div class="cron-gpag"' + (C ? ' style="max-width:' + C + 'mm"' : '') + '>' +
(w > 1 ? '<div class="cron-gpag-tit">Parte ' + (E + 1) + ' de ' + w + ' — linhas ' + b(F[0].numero) + ' a ' + b(F[F.length - 1].numero) + ' (mesma escala de tempo em todas as partes)</div>' : '') +
D + '</div>';
}).join("");
},
_ganttEtapas: function (r, s) {
if (s && typeof CronoExecUI !== "undefined" && CronoExecUI && typeof CronoExecUI.gantt === "function") {
var t = this._tomadas(r), u = "";
try {
u = String(CronoExecUI.gantt(r, { detalhe: "etapa", abertas: {}, papel: true, semLegenda: true,
intercalar: t.intercalar || null, barraDe: t.barraDe || null, camadas: t.camadas || null }) || "");
} catch (v) { u = ""; }
if (u) return u;
}
return (typeof UI !== "undefined" && UI._gantt) ? UI._gantt(r) : "";
},
_notasHier: function (r) {
var s = r.paginas.length;
return '<b>Nº:</b> o número da planilha orçamentária (1, 1.2, 1.2.3). <b>N.g</b> = serviços gerais da etapa (itens fora das subetapas).<br>' +
'<b>Subetapas:</b> ' + (r.rede
? 'o prazo de cada etapa com subetapas é o encadeamento delas (cronograma executivo).'
: 'estão distribuídas dentro do prazo de cada etapa — a duração e o “Depende de” da subetapa são a regra; as datas são o que coube no prazo da etapa.') + '<br>' +
'<b>#2.3II+5</b> = começa 5 dias úteis depois do <b>início</b> da 2.3 (início-início); sem “II”, depois do fim. Dependência entre subetapas vale só dentro da mesma etapa.<br>' +
(r.detalhe === "servico" ? '<b>Serviços:</b> a barra de cada serviço é a divisão do prazo da subetapa pelo esforço — o serviço não tem dependência própria; “sem quantidade” não entra no prazo.<br>' : '') +
'<b>Gantt:</b> vai até a subetapa' + (r.detalhe === "servico" ? ' (os serviços estão só na tabela)' : '') +
(s > 1 ? ', em ' + s + ' partes com a mesma escala de tempo; dependência com linha de outra parte aparece só na coluna “Depende de”' : '') + '.<br>' +
(r.valor ? '<b>Valor:</b> preço de venda (o que o cliente paga) da etapa, repartido entre subetapas e serviços; a soma das partes fecha com a etapa.<br>' : '');
},
_avisosPapel: function (r, s) {
var t = {}, u = [];
((s && s.etapas) || []).forEach(function (v, w) { t[v.id] = w + 1; });
(r || []).forEach(function (v) {
var w = "Etapa " + (t[v.etapaId] || "") + ": ";
if (v.tipo === "comprimida") u.push(w + "as subetapas estão desenhadas dentro do prazo da etapa e se sobrepõem mais do que o encadeamento previsto entre elas.");
else if (v.tipo === "ciclo") u.push(w + "há dependência circular entre subetapas — o elo que fecha o laço foi ignorado no cálculo das datas.");
});
return u;
},
_vaoEt: function (r) {
var s = r && r.cronograma;
if (!s || !s.exec || s.exec.rede !== true || typeof Cronograma === "undefined" || !Cronograma._vaosExec) return {};
try { var t = Cronograma._vaosExec(r); return (t && t.porId) || {}; } catch (u) { return {}; }
},
_tabelaHier: function (r, s) {
var t = this, u = {}, v = {}, w = !!s.valor, x = s.total;
r.atividades.forEach(function (A) { u[A.id] = A.numero; if (A.tipo === "etapa") v[A.id] = A.numero; });
(r.extras || []).forEach(function (A) { u[A.id] = A.numero; });
var y = '<table class="prop-tbl cron-eap"><thead><tr>' +
'<th>Nº</th><th>Atividade</th><th class="r">Duração</th><th class="r">Depende de</th>' +
'<th>Início</th><th>Fim</th><th class="r">Folga</th>' +
(w ? '<th class="r">Valor (R$)</th><th class="r">Peso</th>' : '') + '</tr></thead><tbody>';
s.linhas.forEach(function (A) {
if (A.tipo === "extra") {
var B = t._dependeDe(A, u, null, null);
y += '<tr class="h1 cron-tx">' +
'<td class="n">' + b(A.numero) + '</td>' +
'<td style="padding-left:20px">' + b(String(A.nome || "")) +
(A.marco ? ' <span class="cron-marco">◆ marco</span>' : '') +
'<span class="cron-tag">sem preço' + (A.resp ? ' · ' + b(l[A.resp] || String(A.resp)) : '') + '</span></td>' +
'<td class="r">' + (A.marco ? '—' : A.duracao + ' d') + '</td>' +
'<td class="r">' + b(p(B) || "início da obra") + '</td>' +
'<td>' + (m(A.dataInicio) ? c(A.dataInicio) : '—') + '</td>' +
'<td>' + (m(A.dataFim) ? c(A.dataFim) : '—') + '</td>' +
'<td class="r">' + (A.critico ? '<span class="cron-crit">crítica</span>' : '+' + (A.folga || 0) + ' d') + '</td>' +
(w ? '<td class="r">—</td><td class="r">—</td>' : '') +
'</tr>';
return;
}
var C = A.tipo === "servico", D = A.tipo === "etapa", E = D ? 0 : (C ? A.prof : 1);
var F = D ? ((A.codigo && f(A.codigo) !== String(A.numero) ? A.codigo + " " : "") + (A.nome || "")) : (C ? ((A.codigo ? A.codigo + " " : "") + (A.nome || "")) : (A.nome || ""));
var G;
if (C) G = "—";
else if (D) G = p(t._dependeDe(A, u, null, A.porExtras)) || "início da obra";
else G = p(t._dependeDe(A, u, v, null)) || "início da etapa";
var H = C && A.semBase;
var I = w && x ? (s.valor[A.id] / x) * 100 : 0;
y += '<tr class="h' + (D ? 0 : (C ? 2 : 1)) + '">' +
'<td class="n">' + b(A.numero) + '</td>' +
'<td style="padding-left:' + (6 + E * 14) + 'px">' + b(F.replace(/^\s+/, "")) +
(A.marco ? ' <span class="cron-marco">◆ marco</span>' : '') +
(A.fonte === "subetapas" ? ' <span title="duração = encadeamento das subetapas (cronograma executivo)">∑</span>'
: (A.editado ? ' <span title="duração informada manualmente">✎</span>' : '')) +
(D && A.opcional ? '<span class="cron-tag">opcional</span>' : '') + '</td>' +
'<td class="r">' + (H ? 'sem quantidade' : (A.marco || (C && !A.duracao) ? '—' : A.duracao + ' d')) + '</td>' +
'<td class="r">' + b(G) + '</td>' +
'<td>' + (H ? '—' : c(A.dataInicio)) + '</td>' +
'<td>' + (H ? '—' : c(A.dataFim)) + '</td>' +
'<td class="r">' + (C ? '—' : (A.critico ? '<span class="cron-crit">crítica</span>' : '+' + (A.folga || 0) + ' d')) + '</td>' +
(w ? '<td class="r">' + d(s.valor[A.id]) + '</td><td class="r">' + e(I) +
(C ? '' : '<b class="cron-barra"><span style="width:' + Math.max(1, Math.min(100, I)).toFixed(1) + '%"></span></b>') + '</td>' : '') +
'</tr>';
});
var z = r.etapas.length;
y += '</tbody><tfoot><tr><td></td><td>TOTAL — ' + z + ' etapa' + (z === 1 ? '' : 's') +
' · ' + s.nSub + ' subetapa' + (s.nSub === 1 ? '' : 's') +
(s.nSoltos ? ' + ' + s.nSoltos + ' grupo' + (s.nSoltos === 1 ? '' : 's') + ' de serviços gerais' : '') +
(s.detalhe === "servico" ? ' · ' + s.nServ + ' serviço' + (s.nServ === 1 ? '' : 's') + (s.nSemBase ? ' (' + s.nSemBase + ' sem quantidade)' : '') : '') +
'</td><td class="r">' + r.totalDias + ' d</td><td></td>' +
'<td>' + c(r.dataInicio) + '</td><td>' + c(r.dataFim) + '</td><td></td>' +
(w ? '<td class="r">' + d(x) + '</td><td class="r">100,0%</td>' : '') + '</tr></tfoot></table>';
return y;
},
gerarHTML: function (r, s, t) {
t = t || {};
var u = this;
var v = this._detalhe(t);
if (!s && v) s = this._estimarEAP(r);
if (!s && typeof Cronograma !== "undefined" && Cronograma.estimar) s = Cronograma.estimar(r);
if (!s || !s.etapas || !s.etapas.length) return '<div class="rel-doc">Sem etapas para montar o cronograma.</div>';
var w = s.params || {};
var x = v ? this._hier(r, s, t, v) : null;
if (x && x.ok && v === "subetapa" && !x.nSub && !x.nSoltos) x = null;
var y = !!(x && x.ok);
var z = this._vaoEt(r);
var A = (t.mesesPorFolha > 0) ? this._ganttTempoHTML(s, y ? x.gantt : null, t) : null;
var B = this._temNovo(s);
var C = t.ganttSVG != null && !B && !Array.isArray(t.ganttSVG) && !(y && x.gantt.length > this.POR_PAGINA);
var D = A ? A.html
: (!B && Array.isArray(t.ganttSVG) ? t.ganttSVG.map(function (qa) { return '<div class="cron-gpag">' + qa + '</div>'; }).join("")
: (C ? t.ganttSVG
: (y ? this._ganttPaginado(s, x, t)
: this._ganttEtapas(s, B))));
var E = ((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") ||
(t.usuario && t.usuario.empresa) || "Sua Empresa";
var F = new Date().toLocaleDateString("pt-BR");
var G = null, H = 0;
try {
if (typeof Orcamento !== "undefined" && Orcamento.sintetico) {
var I = Orcamento.sintetico(r);
if (I && I.length === s.etapas.length) {
G = I.map(function (qa) { return qa.precoVenda || 0; });
G.forEach(function (qa) { H += qa; });
}
}
} catch (qa) { G = null; }
var J = 0;
s.etapas.forEach(function (qa) { J += (qa.custo || 0); });
var K = G ? (H || 1) : (J || 1);
function L(qa) { return ((G ? G[qa] : (s.etapas[qa].custo || 0)) / K) * 100; }
var M = (s.caminhoCritico || []).length;
var N = s.etapas.filter(function (qa) { return qa.marco; }).length;
var O = {}; s.etapas.forEach(function (qa, ra) { O[qa.id] = ra + 1; });
(s.extras || []).forEach(function (qa) { O[qa.id] = qa.numero; });
(s.atividades || []).forEach(function (qa) { if (qa && qa.numero != null && O[qa.id] == null) O[qa.id] = qa.numero; });
var P = g + (y ? h : '') + (A ? j : '') +
((y && s.extras && s.extras.length) ? i : '') + '<div class="rel-doc cron-doc">';
var Q = (typeof Empresa !== "undefined" && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : E;
if (Q) P += '<div class="wm">' + b(Q) + '</div>';
P += '<div class="rel-head">' +
'<div><div class="rel-emp">' + b(E) + '</div><h1>Cronograma da Obra</h1>' +
'<div class="rel-sub">' + b(r.nome || "") + '</div></div>' +
'<div class="rel-meta">' +
'<div><span>Nº</span> ' + b(r.numero || "—") + '</div>' +
'<div><span>Cliente</span> ' + b((r.cliente && r.cliente.nome) || "—") + '</div>' +
'<div><span>Obra</span> ' + b((r.obra && r.obra.nome) || "—") + '</div>' +
'<div><span>Emissão</span> ' + F + '</div>' +
'<div><span>Regime</span> ' + (w.diasUteisSemana || 5) + ' dias úteis/semana · ' +
(w.equipes || 1) + ' frente' + ((w.equipes || 1) === 1 ? '' : 's') +
' · paralelismo ' + Math.round((w.paralelismo || 0) * 100) + '%</div>' +
(y ? '<div><span>Detalhe</span> ' + (x.detalhe === "servico" ? 'por serviço' : 'por subetapa') + ' · ' +
(x.rede ? 'prazo das etapas pelas subetapas (cronograma executivo)' : 'subetapas dentro do prazo de cada etapa') + '</div>' : '') +
'</div></div>';
var R = (s.totalDiasComExtras != null && m(s.dataFimComExtras));
P += '<div class="rel-kpis">' +
'<div><span>Prazo total</span><b>' + s.totalDias + ' dias úteis</b></div>' +
'<div><span>Início</span><b>' + c(s.dataInicio) + '</b></div>' +
'<div class="dest"><span>Entrega prevista</span><b>' + c(s.dataFim) + '</b></div>' +
(R ? '<div><span>Com as tarefas sem preço</span><b>' + s.totalDiasComExtras + ' dias úteis · ' + c(s.dataFimComExtras) + '</b></div>' : '') +
'<div><span>Caminho crítico</span><b>' + M + ' de ' + s.etapas.length + ' etapas</b></div>' +
'</div>';
if (R) {
P += '<div class="cron-nota"><b>Dois prazos, de propósito.</b> O prazo de <b>' + s.totalDias +
' dias úteis</b> (entrega em ' + c(s.dataFim) + ') é o das etapas contratadas — é ele que vale para o contrato, ' +
'para o desembolso e para a medição. O de <b>' + s.totalDiasComExtras + ' dias úteis</b> (' + c(s.dataFimComExtras) +
') inclui as tarefas sem preço que acontecem depois da entrega.</div>';
}
if (s.avanco && s.avanco.corte) {
var S = s.avanco.contagem || {}, T = String(s.avanco.corte);
var U = (S.concluidas || 0) + (S.andamento || 0);
P += '<div class="cron-nota"><b>Avanço lançado até ' + b(T.slice(8, 10) + "/" + T.slice(5, 7) + "/" + T.slice(0, 4)) + '.</b> ' +
'As barras mostram o que já foi feito e o que falta. No gráfico, a linha tracejada com a <b>data escrita ao lado</b> é a data de corte; a outra linha tracejada é <b>hoje</b>. ' +
'As datas do que ainda não terminou foram reprogramadas a partir dela' +
(U ? ' — ' + U + ' tarefa(s) com lançamento (' + (S.concluidas || 0) + ' concluída(s), ' + (S.andamento || 0) + ' em andamento)' : '') + '.</div>';
}
if (s.temCiclo) {
P += '<div class="cron-aviso"><b>Dependência circular no cronograma.</b> Uma etapa depende de outra que, por sua vez, depende dela. ' +
'O elo que fecha o laço foi ignorado no cálculo — revise a coluna “Depende de” antes de usar estas datas.</div>';
}
if (x && !x.ok) {
P += '<div class="cron-aviso"><b>Detalhamento por subetapa indisponível</b> — ' + b(x.motivo) + '. Este documento saiu por etapa.</div>';
}
var V = y ? this._avisosPapel(x.avisos, s) : [];
if (V.length) P += '<div class="cron-aviso">' + V.map(b).join("<br>") + '</div>';
P += '<h2 class="rel-tit">1. Gráfico de Gantt</h2>' + D;
var W = y ? x.gantt : s.etapas;
var X = false;
W.forEach(function (qa) { if (qa.folga > 0) X = true; });
var Y = y ? W.filter(function (qa) { return qa.marco; }).length : N;
P += '<div class="cron-legenda">' +
(M ? '<span><i style="background:#b91c1c"></i>caminho crítico (sem folga)</span>' : '') +
'<span><i style="background:#94a3b8"></i>' + (y ? 'dependência (entre etapas, e entre subetapas da mesma etapa)' : 'dependência entre etapas') + '</span>' +
(X ? '<span><i style="background:#dbe4ee;border:1px dashed #94a3b8"></i>folga</span>' : '') +
(Y ? '<span><b style="color:#0f172a">◆</b> marco (evento sem duração)</span>' : '') +
(y && x.pintor === "tela" ? '<span><i style="background:#334155;height:5px;vertical-align:2px"></i>resumo da etapa (as subetapas vêm logo abaixo)</span>' : '');
var Z = !!(s.extras && s.extras.length), _ = false, $ = false;
W.forEach(function (qa) {
if (qa.avanco && qa.avanco.estado && qa.avanco.estado !== "nao-iniciada") _ = true;
if (qa.calendarioId) $ = true;
});
var aa = false;
(s.etapas || []).concat(s.atividades || []).forEach(function (qa) {
if (!aa && qa && qa.predTipoRede) { for (var ra in qa.predTipoRede) { if (n(qa.predTipoRede, ra)) { aa = true; break; } } }
});
if (Z) P += '<span><i style="background:#faf7ff;border:1.5px dashed #7c3aed"></i>tarefa sem preço (T) — prazo sem custo no orçamento</span>';
if (aa) P += '<span><i style="background:#94a3b8"></i>ligação com tipo: <b>TI</b> término→início (o padrão) · <b>II</b> início→início · <b>TT</b> término→término · <b>IT</b> início→término</span>';
if (_) P += '<span><i style="background:#64748b"></i>o que já foi feito</span><span><i style="background:#cbd5e1"></i>o que falta</span>' +
'<span><i style="background:#fff;border-left:2px dashed #b45309;border-radius:0"></i>duas linhas tracejadas laranja: a que tem a <b>data escrita ao lado</b> é a data de corte do avanço; a outra é <b>hoje</b></span>';
if ($) P += '<span><i style="background:rgba(15,23,42,.10)"></i>dia em que a frente daquela linha não trabalha</span>';
var ba = {};
W.forEach(function (qa) {
if (qa.tipo === "extra" || !qa.categoria) return;
if (ba[qa.categoria]) return; ba[qa.categoria] = 1;
P += '<span><i style="background:' + b(qa.cor || "#94a3b8") + '"></i>' + b(qa.categoriaNome || qa.categoria) + '</span>';
});
P += '</div>';
if (A) {
var ca = A.dados.faixas;
P += '<div class="cron-nota"><b>Folhas do gráfico:</b> o Gantt está recortado por <b>faixa de tempo</b>' +
(ca ? ' (' + ca.porFolha + ' mês(es) por folha, ' + ca.meses + ' no total)' : '') +
', com a mesma coluna de nomes e a régua de mês-calendário repetidas em todas. ' +
'O triângulo preto na borda da barra diz que a etapa <b>começou antes</b> ou <b>continua depois</b> desta folha.' +
(A.elosFora ? ' ' + A.elosFora + ' de ' + A.elosTotal +
' elo(s) de precedência têm as pontas em folhas diferentes e não foram desenhados — eles estão na coluna “Depende de”.' : '') +
(A.dados.vazias ? ' ' + A.dados.vazias + ' folha(s) do recorte não foram impressas por não ter nenhuma etapa no período.' : '') +
'</div>';
}
if (y) {
P += '<h2 class="rel-tit">2. Etapas' + (x.detalhe === "servico" ? ', subetapas e serviços' : ' e subetapas') + ', prazos e precedências</h2>';
if (!x.valor) P += '<div class="cron-aviso"><b>Valor de venda por subetapa indisponível para este orçamento.</b> As colunas de valor e peso ficam fora deste documento.</div>';
P += this._tabelaHier(s, x);
} else {
P += '<h2 class="rel-tit">2. Etapas, prazos e precedências</h2>';
P += '<table class="prop-tbl"><thead><tr>' +
'<th class="r">#</th><th>Etapa</th><th>Categoria</th>' +
'<th class="r">Duração</th><th class="r">Depende de</th>' +
'<th>Início</th><th>Fim</th><th class="r">Folga</th><th>Data limite</th>' +
(G ? '<th class="r">Valor (R$)</th>' : '') + '<th class="r">Peso</th>' +
'</tr></thead><tbody>';
s.etapas.forEach(function (qa, ra) {
var sa = u._dependeDe(qa, O, null, qa.porExtras);
sa = p(sa);
var ta = L(ra);
P += '<tr>' +
'<td class="r">' + (ra + 1) + '</td>' +
'<td>' + b(((qa.codigo ? qa.codigo + " " : "") + (qa.nome || "")).replace(/^\s+/, "")) +
(qa.marco ? ' <span class="cron-marco">◆ marco</span>' : '') +
(qa.editado ? (n(z, qa.id) ? ' <span title="duração = encadeamento das subetapas (cronograma executivo)">∑</span>' : ' <span title="duração informada manualmente">✎</span>') : '') + '</td>' +
'<td>' + b(qa.categoriaNome || qa.categoria || "—") + '</td>' +
'<td class="r">' + (qa.marco ? '—' : qa.duracao + ' d') + '</td>' +
'<td class="r">' + b(sa || "início da obra") + '</td>' +
'<td>' + c(qa.dataInicio) + '</td>' +
'<td>' + c(qa.dataFim) + '</td>' +
'<td class="r">' + (qa.critico ? '<span class="cron-crit">crítica</span>' : '+' + qa.folga + ' d') + '</td>' +
'<td>' + c(qa.dataLimite) + '</td>' +
(G ? '<td class="r">' + d(G[ra]) + '</td>' : '') +
'<td class="r">' + e(ta) + '<b class="cron-barra"><span style="width:' + Math.max(1, Math.min(100, ta)).toFixed(1) + '%"></span></b></td>' +
'</tr>';
});
P += '</tbody><tfoot><tr>' +
'<td></td><td>TOTAL — ' + s.etapas.length + ' etapa' + (s.etapas.length === 1 ? '' : 's') +
(N ? ' (' + N + ' marco' + (N === 1 ? '' : 's') + ')' : '') + '</td><td></td>' +
'<td class="r">' + s.totalDias + ' d</td><td></td>' +
'<td>' + c(s.dataInicio) + '</td><td>' + c(s.dataFim) + '</td>' +
'<td class="r"></td><td></td>' +
(G ? '<td class="r">' + d(H) + '</td>' : '') +
'<td class="r">100,0%</td></tr></tfoot></table>';
}
if (s.extras && s.extras.length) {
var da = {}; s.etapas.forEach(function (qa, ra) { da[qa.id] = ra + 1; });
s.extras.forEach(function (qa) { da[qa.id] = qa.numero; });
P += '<h2 class="rel-tit">2.1 Tarefas sem preço (prazo sem custo no orçamento)</h2>';
P += '<div class="cron-nota" style="margin:0 0 8px">Estas linhas ocupam prazo e <b>não têm valor no orçamento</b>: liberação de área, aprovação em órgão, vistoria, comissionamento. ' +
'Elas não entram no preço, no desembolso nem na medição — mas seguram as etapas ligadas a elas.</div>';
P += '<table class="prop-tbl"><thead><tr><th class="r">Nº</th><th>Tarefa</th><th>Responsável</th>' +
'<th class="r">Duração</th><th class="r">Depende de</th><th>Início</th><th>Fim</th><th class="r">Folga</th></tr></thead><tbody>';
s.extras.forEach(function (qa) {
var ra = p(u._dependeDe(qa, da, null, null));
P += '<tr>' +
'<td class="r">' + b(qa.numero) + '</td>' +
'<td>' + b(String(qa.nome || "")) + (qa.marco ? ' <span class="cron-marco">◆ marco</span>' : '') +
(qa.depoisDaEntrega ? ' <span class="cron-tag">depois da entrega</span>' : '') + '</td>' +
'<td>' + b(l[qa.resp] || String(qa.resp || "—")) + '</td>' +
'<td class="r">' + (qa.marco ? '—' : qa.duracao + ' d') + '</td>' +
'<td class="r">' + b(ra || "início da obra") + '</td>' +
'<td>' + (m(qa.dataInicio) ? c(qa.dataInicio) : '—') + '</td>' +
'<td>' + (m(qa.dataFim) ? c(qa.dataFim) : '—') + '</td>' +
'<td class="r">' + (qa.critico ? '<span class="cron-crit">crítica</span>' : '+' + (qa.folga || 0) + ' d') + '</td>' +
'</tr>';
});
P += '</tbody></table>';
}
var ea = {}, fa = [];
s.etapas.forEach(function (qa, ra) {
var sa = qa.categoria || "outros";
if (!ea[sa]) { ea[sa] = { nome: qa.categoriaNome || sa, cor: qa.cor || "#94a3b8", n: 0, dias: 0, valor: 0, peso: 0 }; fa.push(sa); }
ea[sa].n++; ea[sa].dias += (qa.duracao || 0);
ea[sa].valor += G ? G[ra] : (qa.custo || 0);
ea[sa].peso += L(ra);
});
P += '<h2 class="rel-tit">3. Resumo por frente de serviço</h2>';
P += '<table class="prop-tbl"><thead><tr><th>Frente</th><th class="r">Etapas</th>' +
'<th class="r" title="Soma das durações; com frentes em paralelo, é maior que o prazo da obra.">Dias de serviço</th>' +
(G ? '<th class="r">Valor (R$)</th>' : '') + '<th class="r">Peso</th></tr></thead><tbody>';
fa.forEach(function (qa) {
var ra = ea[qa];
P += '<tr><td><i style="display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:' + b(ra.cor) + '"></i>' + b(ra.nome) + '</td>' +
'<td class="r">' + ra.n + '</td><td class="r">' + ra.dias + ' d</td>' +
(G ? '<td class="r">' + d(ra.valor) + '</td>' : '') +
'<td class="r">' + e(ra.peso) + '</td></tr>';
});
P += '</tbody></table>';
var ga = null;
try {
if (typeof Cronograma !== "undefined" && Cronograma.periodos) {
var ha = {};
s.etapas.forEach(function (qa, ra) { ha[qa.id] = G ? G[ra] : (qa.custo || 0); });
ga = Cronograma.periodos(s, { valores: ha });
}
} catch (qa) { ga = null; }
var ia = null;
try {
if (ga && t.realizado && typeof Cronograma !== "undefined" && Cronograma.confronto) {
ia = Cronograma.confronto(ga, t.realizado);
if (ia && !ia.temReal) ia = null;
}
} catch (qa) { ia = null; }
if (ga && ga.lista.length) {
P += '<h2 class="rel-tit">4. Desembolso e frentes por mês</h2>';
if (ia) {
var ja = ia.situacao, ka = ja === "atrasada" ? "#b91c1c" : (ja === "adiantada" ? "#15803d" : "#2e6f9e");
P += '<div class="cron-nota" style="margin:0 0 8px"><b style="color:' + ka + '">Obra ' + b(ja) + '</b> — ' +
'em ' + b(ia.mesAtual.rotulo) + ' o previsto era <b>' + e(ia.mesAtual.previsto) + '</b> e o medido foi <b>' +
e(ia.mesAtual.realizado) + '</b> (' + (ia.desvio > 0 ? "+" : "") + e(ia.desvio).replace("%", "") +
' pontos). Avanço apurado pelos diários de obra.</div>';
}
P += this._curvaS(ga, G ? "valor" : "peso", ia);
P += '<table class="prop-tbl"><thead><tr><th>Mês</th>' +
'<th class="r">Dias de trabalho</th>' +
(G ? '<th class="r">Desembolso (R$)</th>' : '') +
'<th class="r">% do mês</th><th class="r">% acumulado</th>' +
(ia ? '<th class="r" title="Avanço físico apurado pelos diários de obra.">Realizado</th><th class="r">Desvio</th>' : '') +
'<th class="r" title="Quantas frentes de serviço precisam estar abertas ao mesmo tempo, em média, no mês.">Frentes (média)</th>' +
'<th>Etapas no mês</th></tr></thead><tbody>';
var la = {}; s.etapas.forEach(function (qa, ra) { la[qa.id] = ra + 1; });
ga.lista.forEach(function (qa) {
P += '<tr><td>' + b(qa.rotulo) + '</td>' +
'<td class="r">' + qa.diasUteis + '</td>' +
(G ? '<td class="r">' + d(qa.valor) + '</td>' : '') +
'<td class="r">' + e(qa.pct) + '</td>' +
'<td class="r">' + e(qa.acumPct) + '</td>' +
(ia ? (function () {
var ra = ia.linhas[qa.i] || {};
if (ra.realizado == null) return '<td class="r">—</td><td class="r">—</td>';
return '<td class="r">' + e(ra.realizado) + '</td><td class="r" style="color:' +
(ra.desvio < -1 ? '#b91c1c' : (ra.desvio > 1 ? '#15803d' : '#5a6b7b')) + '">' +
(ra.desvio > 0 ? '+' : '') + e(ra.desvio).replace('%', '') + ' p.p.</td>';
})() : '') +
'<td class="r">' + (qa.frentes ? qa.frentes + '<b class="cron-barra cron-bfr"><span style="width:' +
Math.max(2, Math.min(100, (qa.frentes / (ga.picoFrentes || 1)) * 100)).toFixed(0) + '%"></span></b>' : "—") + '</td>' +
'<td>' + b(qa.etapas.map(function (ra) { return "#" + la[ra]; }).join(", ")) + '</td></tr>';
});
P += '</tbody><tfoot><tr><td>TOTAL — ' + ga.lista.length + ' ' + (ga.lista.length === 1 ? 'mês' : 'meses') + '</td>' +
'<td class="r">' + s.totalDias + '</td>' +
(G ? '<td class="r">' + d(ga.total) + '</td>' : '') +
'<td class="r">100,0%</td><td class="r"></td>' +
(ia ? '<td class="r">' + e(ia.mesAtual.realizado) + '</td><td class="r">' +
(ia.desvio > 0 ? '+' : '') + e(ia.desvio).replace('%', '') + ' p.p.</td>' : '') +
'<td class="r" title="Mês de maior exigência de frentes simultâneas.">pico ' + ga.picoFrentes + '</td>' +
'<td>' + (ga.mesPico ? 'em ' + b(ga.mesPico.rotulo) : '') + '</td></tr></tfoot></table>';
}
var ma = s.feriados || {}, na = (ma.noPeriodo || []).length;
P += '<h2 class="rel-tit">5. Notas e critérios</h2><div class="cron-nota">' +
'<b>Dias úteis:</b> o prazo é contado em <b>' + (w.diasUteisSemana || 5) + ' dias úteis por semana</b>. ' +
(w.descontarFeriados === false
? '<b>Feriados não estão descontados</b> — havendo feriado no período, as datas se deslocam na mesma medida.'
: (na
? 'Estão descontados <b>' + na + ' feriado' + (na === 1 ? '' : 's') + '</b> no período: ' +
b(ma.noPeriodo.map(function (qa) { return qa.data.slice(8, 10) + "/" + qa.data.slice(5, 7) + " " + qa.nome; }).join(" · ")) + '.'
: 'Feriados nacionais estão descontados; nenhum cai em dia de trabalho neste período.')) +
(ma.ajusteInicio ? ' O início foi ajustado de ' + b(ma.ajusteInicio.de.split("-").reverse().join("/")) +
' para o primeiro dia de trabalho (' + b(ma.ajusteInicio.motivo) + ').' : '') + '<br>' +
'<b>Caminho crítico:</b> etapas sem folga. Atrasar qualquer uma delas atrasa a entrega da obra na mesma proporção.<br>' +
'<b>Folga:</b> quanto a etapa pode atrasar sem mudar a entrega; a <b>data limite</b> é o fim já usando toda a folga.<br>' +
'<b>Depende de:</b> número das etapas que precisam terminar antes (ex.: <b>1,3</b>). ' +
'<b>1+7</b> = começa 7 dias úteis depois da 1ª (cura, secagem); <b>1-3</b> = começa 3 dias antes de a 1ª acabar.<br>' +
'<b>Durações:</b> estimadas pela produtividade das composições de preço; onde há ✎, a duração foi informada pela equipe e prevalece.' +
((y ? x.linhas.some(function (qa) { return qa.fonte === "subetapas"; }) : s.etapas.some(function (qa) { return qa.editado && n(z, qa.id); }))
? ' Onde há ∑, a duração da etapa é o encadeamento das subetapas dela (cronograma executivo).' : '') + '<br>' +
(N ? '<b>Marcos (◆):</b> eventos sem duração (entrega, vistoria, liberação) — aparecem como losango no gráfico.<br>' : '') +
(aa ? '<b>Tipos de ligação:</b> <b>TI</b> (padrão) a seguinte começa depois que a anterior termina · ' +
'<b>II</b> as duas começam juntas · <b>TT</b> as duas terminam juntas · <b>IT</b> a seguinte termina depois que a anterior começa. ' +
'O número depois do tipo é a espera em dias úteis: <b>11TT+2</b> = termina 2 dias úteis depois de a 11 terminar.<br>' : '') +
(s.extras && s.extras.length ? '<b>Tarefas sem preço (T):</b> ocupam prazo e não têm valor no orçamento. ' +
'Elas não entram no preço, no desembolso nem na medição' +
(R ? ', e por isso o prazo contratual continua sendo o das etapas' : '') + '.<br>' : '') +
((t.filtroAtivo === true || B)
? '<b>Este documento sai sempre completo:</b> a busca, o filtro e as camadas da aba do cronograma valem só na tela. ' +
'O papel leva todas as linhas, porque é ele que se entrega e se arquiva.<br>'
: '') +
this._rodapeCal(s) +
(y ? this._notasHier(x) : '') +
'Cronograma sujeito a condições de clima, liberação de frentes de serviço e fornecimento de materiais.' +
'</div>';
P += '<div class="cron-assin"><div><div class="l"></div>' + b(E) + '<br><span style="color:#6b7b8a">Responsável Técnico</span></div></div>';
var oa = E + " · Cronograma da obra · emitido em " + F;
var pa = (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "";
if (pa) oa += " · " + pa;
P += '<div class="rel-rod">' + b(oa) + '</div>';
return P + '</div>';
},
PAPEIS: {
"a4-paisagem": { nome: "A4 paisagem", larg: 297, alt: 210, size: "A4 landscape" },
"a4-retrato": { nome: "A4 retrato", larg: 210, alt: 297, size: "A4 portrait" },
"a3-paisagem": { nome: "A3 paisagem", larg: 420, alt: 297, size: "A3 landscape" },
"a3-retrato": { nome: "A3 retrato", larg: 297, alt: 420, size: "A3 portrait" }
},
MARGEM_MM: 12,
htmlEstilo: function (r, s, t) {
var u = typeof CronoEstilo !== "undefined" ? CronoEstilo : (typeof require === "function" ? require("./cronoestilo.js") : null);
if (!u || !u.estiloValido(s)) return { ok: false, erro: "Estilo de cronograma desconhecido." };
var v = t || {}, w = u.modelo(r, { atividades: s === "gantt", hoje: v.hoje, avanco: v.avanco, valores: v.valores });
if (!w.ok) return { ok: false, erro: w.erro };
return { ok: true, html: u.html(w, s, v), documento: u.documento(w, s, v), modelo: w };
},
papel: function (r) {
var s = String(r == null ? "" : r).toLowerCase().replace(/\s+/g, "-");
if (s === "a4") s = "a4-paisagem";
if (s === "a3") s = "a3-paisagem";
if (!this.PAPEIS[s]) s = "a4-paisagem";
var t = this.PAPEIS[s], u = this.MARGEM_MM;
return { id: s, nome: t.nome, larg: t.larg, alt: t.alt, size: t.size, margem: u,
utilL: t.larg - 2 * u, utilA: t.alt - 2 * u - 8 };
},
_cssDoc: function (r) {
var s = r.margem;
return '<style>' +
'.cdoc-pg{position:relative;box-sizing:border-box;width:' + r.larg + 'mm;min-height:' + r.alt + 'mm;' +
'padding:' + s + 'mm ' + s + 'mm ' + (s + 6) + 'mm;background:#fff;color:#16232f;margin:0 auto 14px;' +
'box-shadow:0 6px 24px rgba(0,0,0,.3);font-size:9.5pt;line-height:1.4;' +
'-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
'.cdoc-pg>*{position:relative;z-index:1}' +
'.cdoc-wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:56pt;' +
'font-weight:700;color:rgba(15,39,64,.05);transform:rotate(-30deg);letter-spacing:4px;z-index:0;pointer-events:none}' +
'.cdoc-cab{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;' +
'border-bottom:2px solid #2e6f9e;padding-bottom:5px;margin-bottom:9px}' +
'.cdoc-cab .e{font-weight:700;color:#2e6f9e;letter-spacing:.4px;font-size:8.6pt}' +
'.cdoc-cab h1{font-size:13.5pt;color:#0f2740;margin:1px 0 0;line-height:1.15}' +
'.cdoc-cab .s{color:#5a6b7b;font-size:8.6pt}' +
'.cdoc-cab .m{text-align:right;font-size:8pt;color:#334155;white-space:nowrap}' +
'.cdoc-cab .m span{color:#7a8a99}' +
'.cdoc-cab img{max-height:13mm;max-width:48mm;object-fit:contain;display:block;margin-bottom:3px}' +
'.cdoc-cab .logo-ph{display:inline-block;border:1px dashed #b6c6d6;border-radius:4px;padding:2px 6px;' +
'color:#7a8a99;font-size:7.6pt;margin-bottom:3px}' +
'.cdoc-tit{font-size:11pt;color:#0f2740;border-left:4px solid #2e6f9e;padding-left:8px;margin:0 0 7px}' +
'.cdoc-rod{position:absolute;left:' + s + 'mm;right:' + s + 'mm;bottom:' + (s - 5) + 'mm;' +
'border-top:1px solid #d8e0ea;padding-top:3px;font-size:7.4pt;color:#7a8a99;display:flex;' +
'justify-content:space-between;gap:10px}' +
'.cdoc-rod b{color:#0f2740}' +
'.cdoc-capa{background:#0f2740;color:#fff;display:flex;flex-direction:column}' +
'.cdoc-capa .logo-ph{border:2px dashed rgba(255,255,255,.4);padding:10px 16px;display:inline-block;' +
'border-radius:8px;color:rgba(255,255,255,.85);font-weight:600;font-size:11pt}' +
'.cdoc-capa h1{font-size:25pt;margin:12px 0 6px;color:#fff;line-height:1.12}' +
'.cdoc-capa .kick{letter-spacing:5px;font-size:9.5pt;color:#9be7af;font-weight:700}' +
'.cdoc-capa .sub{font-size:12pt;color:#cfe0ef}' +
'.cdoc-capa .info{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);' +
'border-radius:8px;padding:10px 16px;margin:16px 0}' +
'.cdoc-capa .info div{display:flex;justify-content:space-between;gap:14px;padding:5px 0;' +
'border-bottom:1px solid rgba(255,255,255,.1);font-size:10pt}' +
'.cdoc-capa .info div:last-child{border-bottom:none}' +
'.cdoc-capa .info span{color:#a9c4dc}' +
'.cdoc-capa .rod{margin-top:auto;font-size:8.5pt;color:rgba(255,255,255,.65);' +
'border-top:1px solid rgba(255,255,255,.12);padding-top:10px}' +
'.cdoc-tarja{display:inline-block;border:1px solid #b45309;color:#7c4a06;background:#fdf6ec;' +
'border-radius:4px;padding:1px 8px;font-size:8pt;font-weight:700;letter-spacing:.5px}' +
'.cdoc-capa .cdoc-tarja{border-color:rgba(255,255,255,.5);color:#fff;background:rgba(255,255,255,.10)}' +
'table.cdoc-tbl{width:100%;border-collapse:collapse;font-size:8pt;margin:0 0 6px}' +
'table.cdoc-tbl th,table.cdoc-tbl td{border:1px solid #d8e0ea;padding:2px 4px;text-align:left;vertical-align:top}' +
'table.cdoc-tbl thead th{background:#0f2740;color:#fff;font-weight:700;font-size:7.4pt;line-height:1.2}' +
'table.cdoc-tbl tbody tr:nth-child(even) td{background:#f7fafd}' +
'table.cdoc-tbl td.r,table.cdoc-tbl th.r{text-align:right;font-variant-numeric:tabular-nums}' +
'table.cdoc-tbl td.c,table.cdoc-tbl th.c{text-align:center}' +
'table.cdoc-tbl tfoot td{background:#eef4fa;font-weight:700;border-top:2px solid #0f2740}' +
'table.cdoc-tbl td i{display:block;font-style:normal;font-size:6.8pt;color:#5a6b7b}' +
'table.cdoc-tbl th.dest,table.cdoc-tbl td.dest{background:#fff7e6}' +
'table.cdoc-tbl thead th.dest{background:#b45309;color:#fff}' +
'table.cdoc-tbl tr.fora td{color:#7a8a99;font-style:italic}' +
'table.cdoc-mtz{table-layout:fixed}' +
'.cdoc-mtz td.nm{word-wrap:break-word;overflow-wrap:break-word}' +
'.cdoc-mtz td.v{font-size:7.6pt}' +
'.cdoc-vazio{color:#c3cfdb}' +
'.cdoc-tag{font-size:6.8pt;font-weight:600;color:#7c4a06;background:#fdf6ec;border:1px solid #e6c99a;' +
'border-radius:3px;padding:0 3px}' +
'.cdoc-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:0 0 9px}' +
'.cdoc-kpis.k2{grid-template-columns:repeat(2,1fr)}' +
'.cdoc-kpi{border:1px solid #d8e0ea;border-radius:6px;padding:5px 9px}' +
'.cdoc-kpi>span{display:block;font-size:7.2pt;text-transform:uppercase;color:#7a8a99;letter-spacing:.3px}' +
'.cdoc-kpi b span{display:inline;font-size:9pt;color:#5a6b7b;text-transform:none;letter-spacing:0}' +
'.cdoc-kpi b{font-size:15pt;color:#0f2740;font-variant-numeric:tabular-nums;line-height:1.2}' +
'.cdoc-kpi i{display:block;font-style:normal;font-size:7pt;color:#5a6b7b;margin-top:2px;line-height:1.3}' +
'.cdoc-nota{font-size:7.8pt;color:#5a6b7b;line-height:1.45;margin-top:5px}' +
'.cdoc-nota b{color:#0f2740}' +
'.cdoc-aviso{border-left:4px solid #b45309;background:#fdf6ec;padding:6px 10px;margin:6px 0;' +
'font-size:8.2pt;color:#7c4a06}' +
'.cdoc-texto{border:1px solid #d8e0ea;border-radius:6px;padding:8px 11px;font-size:9pt;' +
'line-height:1.5;white-space:pre-wrap;min-height:18mm}' +
'.cdoc-vago{color:#9aa8b6;font-style:italic}' +
'.cdoc-ok{color:#15803d;font-weight:700}.cdoc-nao{color:#b91c1c;font-weight:700}' +
'.cdoc-assin{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:16mm;text-align:center;font-size:9pt}' +
'.cdoc-assin .l{border-top:1.4px solid #16232f;margin-bottom:5px}' +
'.cdoc-legenda{display:flex;flex-wrap:wrap;gap:6px 15px;font-size:7.6pt;color:#5a6b7b;margin:4px 0}' +
'.cdoc-legenda i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px;font-style:normal}' +
'.cdoc-fotos{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}' +
'.cdoc-foto{border:1px solid #d8e0ea;border-radius:6px;overflow:hidden}' +
'.cdoc-foto .q{height:38mm;background:#eef2f7;display:flex;align-items:center;justify-content:center;' +
'color:#9aa8b6;font-size:8pt;text-align:center;padding:4px}' +
'.cdoc-foto img{width:100%;height:38mm;object-fit:cover;display:block}' +
'.cdoc-foto .c{padding:4px 6px;font-size:7.6pt;color:#334155}' +
'.cdoc-pg .rel-doc{width:auto;max-width:none;padding:0;margin:0;box-shadow:none;background:transparent}' +
'@media print{@page{size:' + r.size + ';margin:0}' +
'.cdoc-pg{margin:0;box-shadow:none;page-break-after:always;break-after:page}' +
'.cdoc-pg:last-child{page-break-after:auto;break-after:auto}' +
'table.cdoc-tbl tr{page-break-inside:avoid;break-inside:avoid}}' +
'</style>';
},
documento: function (r) {
r = r || {};
var s = this, t = this.papel(r.papel);
var u = (r.empresa != null && r.empresa !== "") ? String(r.empresa)
: (((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") || "Sua Empresa");
var v = (r.marcaDagua != null) ? String(r.marcaDagua)
: ((typeof Empresa !== "undefined" && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : u);
var w = (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "";
var x = r.nivel ? String(r.nivel) : "";
var y = r.emissao ? String(r.emissao) : new Date().toLocaleDateString("pt-BR");
var z = [], A = [];
var B = (r.logoHTML != null) ? String(r.logoHTML)
: ((typeof Empresa !== "undefined" && Empresa.logoHTML) ? Empresa.logoHTML(70) : "");
var C = /<img[^>]+src="([^"]+)"/.exec(B);
var D = C ? ('<style>.cdoc-logo{background:url("' + C[1] + '") no-repeat left center;' +
'background-size:contain;display:block}' +
'.cdoc-cab .cdoc-logo{width:48mm;height:13mm;margin-bottom:3px}' +
'.cdoc-capa .cdoc-logo{width:62mm;height:22mm}</style>') : "";
function E(G) {
if (C) return '<div class="cdoc-logo"></div>';
return B;
}
var F = {
papel: t, empresa: u, secoes: A, paginas: z,
secao: function (G, H) {
A.push({ titulo: String(G == null ? "" : G), i: z.length });
z.push({ titulo: G, corpo: H || "" });
return F;
},
continua: function (G, H) {
z.push({ titulo: G, corpo: H || "" });
return F;
},
tabela: function (G, H, I, J) {
J = J || {};
var K = J.antes ? (I - s._alturaBlocosMM([J.antes], t.utilL)) : I;
var L = s._fatiar(H, I, J.custos, K), M;
for (M = 0; M < L.length; M++) {
var N = ((J.antes && M === 0) ? J.antes : "") + L[M] +
((J.depois && M === L.length - 1) ? J.depois : "");
if (M === 0) F.secao(G, N);
else F.continua(G + " (continuação " + (M + 1) + " de " + L.length + ")", N);
}
return F;
},
html: function () {
var G = r.capa !== false;
var H = (r.indice == null) ? (G && A.length > 4) : !!r.indice;
var I = (G ? 1 : 0) + (H ? 1 : 0);
var J = I + z.length, K = 0;
var L = (r.meta || []).slice(0, 4);
var M = v ? '<div class="cdoc-wm">' + b(v) + '</div>' : '';
function N(Q) {
return '<div class="cdoc-cab"><div>' + E(36) +
'<div class="e">' + b(u) + '</div>' +
'<h1>' + b(r.titulo || "") + '</h1>' +
(r.subtitulo ? '<div class="s">' + b(r.subtitulo) + '</div>' : '') + '</div>' +
'<div class="m">' + L.map(function (R) {
return '<div><span>' + b(R[0]) + '</span> ' + b(R[1]) + '</div>';
}).join("") + '</div></div>' +
(Q ? '<h2 class="cdoc-tit">' + b(Q) + '</h2>' : '');
}
function O(Q) {
return '<div class="cdoc-rod"><span>' + b(u) + (x ? ' · ' + b(x) : '') + '</span>' +
'<span>' + b(r.titulo || "") + (r.obra ? ' · ' + b(r.obra) : '') + '</span>' +
'<span>emitido em ' + b(y) + '</span>' +
'<span><b>Página ' + Q + ' de ' + J + '</b></span></div>';
}
var P = s._cssDoc(t) + D + '<div class="cdoc">';
if (G) {
K++;
P += '<section class="cdoc-pg cdoc-capa"><div>' + E(70) + '</div>' +
'<div style="margin:auto 0">' +
(r.kicker ? '<div class="kick">' + b(r.kicker) + '</div>' : '') +
'<h1>' + b(r.titulo || "") + '</h1>' +
(r.subtitulo ? '<div class="sub">' + b(r.subtitulo) + '</div>' : '') +
((r.meta || []).length ? '<div class="info">' + (r.meta || []).map(function (Q) {
return '<div><span>' + b(Q[0]) + '</span><b>' + b(Q[1]) + '</b></div>';
}).join("") + '</div>' : '') +
(x ? '<div><span class="cdoc-tarja">' + b(x) + '</span></div>' : '') +
'</div>' +
'<div class="rod">' + b(u) + ' · ' + b(r.titulo || "") + ' · emitido em ' + b(y) +
(w ? ' · ' + b(w) : '') + '</div></section>';
}
if (H) {
K++;
P += '<section class="cdoc-pg">' + M + N("Índice") +
'<table class="cdoc-tbl"><thead><tr><th class="r" style="width:12mm">#</th><th>Seção</th>' +
'<th class="r" style="width:24mm">Página</th></tr></thead><tbody>' +
A.map(function (Q, R) {
return '<tr><td class="r">' + (R + 1) + '</td><td>' + b(Q.titulo) + '</td><td class="r">' +
(I + Q.i + 1) + '</td></tr>';
}).join("") + '</tbody></table>' +
'<div class="cdoc-nota">Documento com <b>' + J + '</b> folha' + (J === 1 ? '' : 's') +
', numeradas no rodapé. Confira a última folha antes de rubricar: o modelo oficial pede a rubrica em todas.</div>' +
O(K) + '</section>';
}
z.forEach(function (Q) {
K++;
P += '<section class="cdoc-pg">' + M + N(Q.titulo) + Q.corpo + O(K) + '</section>';
});
return P + '</div>';
}
};
return F;
},
_fatiar: function (r, s, t, u) {
var v = String(r == null ? "" : r);
var w = (s > 0) ? s : 0;
var x = v.indexOf("<table"), y = v.lastIndexOf("</table>");
if (!w || x < 0 || y < 0) return [v];
var z = v.slice(0, v.indexOf(">", x) + 1), A = v.slice(y);
var B = v.slice(z.length, y);
var C = /<thead[\s\S]*?<\/thead>/.exec(B), D = /<tfoot[\s\S]*?<\/tfoot>/.exec(B);
var E = C ? C[0] : "", F = D ? D[0] : "";
var G = B.replace(E, "").replace(F, "");
var H = [], I = /<tr[\s\S]*?<\/tr>/g, J;
while ((J = I.exec(G))) H.push(J[0]);
if (!H.length) return [v];
var K = [], L;
for (L = 0; L < H.length; L++) K.push((t && t[L] > 0) ? t[L] : 1);
var M = this._paginar(K, w, u);
if (M.length <= 1) return [v];
var N = [];
M.forEach(function (O, P) {
var Q = O.map(function (R) { return H[R]; });
N.push(z + E + "<tbody>" + Q.join("") + "</tbody>" +
(P === M.length - 1 ? F : "") + A);
});
return N;
},
_paginar: function (r, s, t) {
var u = s > 0 ? s : 1, v, w = 0;
var x = t > 0 ? t : u;
for (v = 0; v < r.length; v++) w += r[v];
function y(L, M) { return (L === 0 ? x : u) * M; }
function z(L) {
var M = [], N = [], O = 0, P;
for (P = 0; P < r.length; P++) {
if (N.length && (O + r[P] > y(M.length, L))) { M.push(N); N = []; O = 0; }
N.push(P); O += r[P];
}
if (N.length) M.push(N);
return M;
}
var A = z(1), B = A.length;
var C = 0, D = 1, E;
for (E = 0; E < 14; E++) {
var F = (C + D) / 2, G = z(F);
if (G.length <= B && G.length === B) { A = G; D = F; } else { C = F; }
}
if (A.length > 1) {
var H = 0, I = A[A.length - 1], J;
for (J = 0; J < I.length; J++) H += r[I[J]];
if (H < (w / A.length) * 0.4) {
var K = this._porContagem(r, A.length, u, x);
if (K) A = K;
}
}
return A;
},
_porContagem: function (r, s, t, u) {
var v = r.length;
if (!(s > 1) || v < s) return null;
var w = Math.floor(v / s), x = v % s, y = [], z = 0, A, B, C;
for (A = 0; A < s; A++) {
var D = w + (A < x ? 1 : 0), E = [];
C = 0;
for (B = 0; B < D; B++) { E.push(z); C += r[z]; z++; }
if (C > (A === 0 ? u : t)) return null;
y.push(E);
}
return y;
},
_custoTRs: function (r, s, t, u) {
var v = s > 0 ? s : 40, w = t > 0 ? t : 3.2, x = u > 0 ? u : 0;
var y = [], z = /<tr[\s\S]*?<\/tr>/g, A, B = String(r == null ? "" : r);
var C = B.replace(/<thead[\s\S]*?<\/thead>/, "").replace(/<tfoot[\s\S]*?<\/tfoot>/, "");
while ((A = z.exec(C))) y.push(A[0]);
return y.map(function (D) {
var E = 0, F = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g, G;
while ((G = F.exec(D))) {
var H = G[1].replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, "x").replace(/\s+/g, " ").replace(/^ | $/g, "");
if (H.length > E) E = H.length;
}
return w * Math.max(1, Math.ceil(E / v)) + x;
});
},
_alturaBlocosMM: function (r, s) {
var t = s > 0 ? s : 180, u = 0;
(r || []).forEach(function (v) {
var w = String(v == null ? "" : v);
var x = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(w);
if (x && +x[1] > 0) {
var y = /max-width:(\d+)mm/.exec(w);
var z = y ? Math.min(t, +y[1]) : t;
u += (+x[2] / +x[1]) * z + 4;
return;
}
var A = w.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").replace(/^ | $/g, "");
if (!A) { u += 2; return; }
var B = Math.max(20, Math.floor(t / 1.7));
u += Math.ceil(A.length / B) * 4.2 + 3;
});
return u;
},
_blocosTopo: function (r) {
var s = String(r == null ? "" : r), t = [], u = 0, v = -1, w = 0;
var x = { br: 1, img: 1, hr: 1, input: 1, meta: 1, link: 1, col: 1, source: 1, wbr: 1 };
while (u < s.length) {
var y = s.indexOf("<", u);
if (y < 0) break;
var z = s.indexOf(">", y);
if (z < 0) break;
var A = s.slice(y + 1, z);
if (A.charAt(0) === "!") { u = z + 1; continue; }
var B = A.charAt(0) === "/";
var C = (B ? A.slice(1) : A).split(/[\s/>]/)[0].toLowerCase();
var D = A.charAt(A.length - 1) === "/";
if (w === 0 && v < 0) v = y;
if (B) w--;
else if (!D && !x[C]) w++;
if (w <= 0) { t.push(s.slice(v, z + 1)); v = -1; w = 0; }
u = z + 1;
}
if (v >= 0 && v < s.length) t.push(s.slice(v));
return t;
},
_geoGantt: function (r) {
var s = { W: 880, labelW: 184, plotW: 682, rowH: 30, top: 22, barH: 18, medida: false };
if (typeof r !== "function") return s;
function t(B) {
var C = new Date(2026, 0, 5), D = new Date(2026, 0, 16);
return { id: "sonda" + B, codigo: "", nome: "sonda", categoria: "outros", categoriaNome: "Outros",
cor: "#94a3b8", inicio: 0, fim: 10, duracao: 10, folga: 0, critico: false, marco: false, editado: false,
preds: [], predsExplicito: false, predLag: {}, predDesloc: {},
dataInicio: C, dataFim: D, dataLimite: D };
}
var u = { etapas: [t(0), t(1)], totalDias: 10, totalSemanas: 2,
dataInicio: new Date(2026, 0, 5), dataFim: new Date(2026, 0, 16),
params: { diasUteisSemana: 5, paralelismo: 0 }, feriados: {}, caminhoCritico: [], temCiclo: false };
var v = "";
try { v = String(r(u) || ""); } catch (B) { return s; }
var w = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(v);
var x = /<rect class="gantt-barra[^"]*" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g;
var y = x.exec(v), z = x.exec(v);
if (!w || !y || !z) return s;
var A = { W: +w[1], labelW: +y[1], plotW: +y[3], rowH: +z[2] - +y[2], top: +y[2] - 5, barH: +y[4], medida: true };
if (!(A.W > 0 && A.plotW > 0 && A.rowH > 0 && A.barH > 0)) return s;
return A;
},
faixasTempo: function (r, s) {
if (!r || !r.dataInicio || typeof Cronograma === "undefined" || !Cronograma.calendario) return null;
var t = null;
try { t = Cronograma.calendario(r); } catch (F) { t = null; }
if (!t) return null;
var u = Math.max(1, Math.ceil(r.totalDias || 0)), v = [], w = null, x, y;
for (x = 0; x < u; x++) {
y = t.dia(x);
if (!y || isNaN(y.getTime())) break;
var z = y.getFullYear() + "-" + ("0" + (y.getMonth() + 1)).slice(-2);
if (!w || w.chave !== z) {
w = { chave: z, rotulo: k[y.getMonth()] + "/" + String(y.getFullYear()).slice(2),
de: x, ate: x + 1, dataDe: y };
v.push(w);
} else { w.ate = x + 1; }
}
if (!v.length) return null;
var A = (s > 0) ? Math.floor(s) : v.length;
var B = [], C;
for (C = 0; C < v.length; C += A) {
var D = v.slice(C, C + A), E = D[D.length - 1];
B.push({ i: B.length, mesDe: C + 1, mesAte: C + D.length, nMeses: D.length, meses: D,
diaDe: D[0].de, diaAte: E.ate,
rotulo: D[0].rotulo + (D.length > 1 ? " a " + E.rotulo : ""),
dataDe: D[0].dataDe, dataAte: t.dia(Math.max(0, E.ate - 1)) });
}
return { meses: v.length, porFolha: A, faixas: B, dias: u };
},
_ganttFaixaSVG: function (r, s, t, u, v) {
v = v || {};
var w = u, x = Math.max(1, t.diaAte - t.diaDe);
var y = w.labelW + w.plotW;
function z(K) { return w.labelW + Math.min(1, Math.max(0, (K - t.diaDe) / x)) * w.plotW; }
function A(K) { return w.top + K * w.rowH + 5; }
var B = w.top + s.length * w.rowH + 12;
var C = Math.max(12, Math.floor((w.labelW - 10) / 5.6));
function D(K, L) {
if (K.length <= L) return [K];
var M = K.lastIndexOf(" ", L);
if (M < Math.floor(L * 0.45)) M = L;
var N = K.slice(0, M).replace(/\s+$/, "");
var O = K.slice(M).replace(/^\s+/, "");
if (O.length > L) O = O.slice(0, L - 1) + "…";
return [N, O];
}
var E = '<svg class="gantt cdoc-gantt" viewBox="0 0 ' + w.W + ' ' + B + '" style="width:100%;background:#fff;' +
'border:1px solid #e2e8f0;border-radius:8px;font-family:inherit">';
t.meses.forEach(function (K) {
var L = z(K.de);
E += '<line x1="' + L.toFixed(1) + '" y1="' + w.top + '" x2="' + L.toFixed(1) + '" y2="' + (B - 8) +
'" stroke="#dbe4ee" stroke-width="1"/>';
var M = L > y - 34;
E += '<text x="' + (M ? (y - 2).toFixed(1) : (L + 3).toFixed(1)) + '" y="' + (w.top - 7) +
'" font-size="9" fill="#64748b"' + (M ? ' text-anchor="end"' : '') + '>' + b(K.rotulo) + '</text>';
});
E += '<line x1="' + y.toFixed(1) + '" y1="' + w.top + '" x2="' + y.toFixed(1) + '" y2="' + (B - 8) + '" stroke="#dbe4ee" stroke-width="1"/>';
var F = null;
try { F = Cronograma.diaUtilDoCorte(r, v.hoje); } catch (K) { F = null; }
if (F != null && F >= t.diaDe && F <= t.diaAte) {
E += '<line x1="' + z(F).toFixed(1) + '" y1="' + (w.top - 2) + '" x2="' + z(F).toFixed(1) + '" y2="' + (B - 8) +
'" stroke="#b45309" stroke-width="1.2" stroke-dasharray="4,3"><title>hoje</title></line>';
}
var G = {};
s.forEach(function (K, L) { G[K.id] = L; });
var H = 0;
s.forEach(function (K, L) {
var M = A(L), N = (K.fim <= t.diaDe) || (K.inicio >= t.diaAte);
if (K.marco) N = (K.inicio < t.diaDe) || (K.inicio > t.diaAte);
var O = ((K.codigo ? K.codigo + " " : "") + (K.nome || "")).replace(/^\s+/, "");
var P = D(O, C);
var Q = N ? "#a9b6c4" : "#475569", R = (K.critico && !N) ? ' font-weight="600"' : '';
E += '<text x="6" y="' + (P.length > 1 ? M + 8 : M + 13) + '" font-size="10" fill="' + Q + '"' +
R + '>' + b(P[0]) + '<title>' + b(O) + '</title></text>';
if (P.length > 1) {
E += '<text x="6" y="' + (M + 19) + '" font-size="9" fill="' + Q + '"' + R + '>' +
b(P[1]) + '<title>' + b(O) + '</title></text>';
}
if (N) return;
var S = (typeof Cronograma !== "undefined" && Cronograma.cat) ? Cronograma.cat(K.categoria).cor : (K.cor || "#94a3b8");
var T = b(K.nome || "") + (K.marco ? " — MARCO" : " — " + K.duracao + " dia(s)") +
(K.dataInicio && K.dataInicio.toLocaleDateString ? " · " + c(K.dataInicio) + " → " + c(K.dataFim) : "");
var U = "#b91c1c";
if (K.marco) {
var V = z(K.inicio), W = M + 9;
E += '<polygon class="gantt-marco' + (K.critico ? ' gantt-critica' : '') + '" points="' + V.toFixed(1) + ',' + (W - 9) + ' ' + (V + 9).toFixed(1) + ',' + W +
' ' + V.toFixed(1) + ',' + (W + 9) + ' ' + (V - 9).toFixed(1) + ',' + W + '" fill="' + (K.critico ? U : "#0f172a") +
'"><title>' + T + '</title></polygon>';
return;
}
var X = z(K.inicio), Y = z(K.fim);
var Z = Math.max(3, Y - X);
E += '<rect class="gantt-barra' + (K.critico ? ' gantt-critica' : '') + '" x="' + X.toFixed(1) + '" y="' + M +
'" width="' + Z.toFixed(1) + '" height="' + w.barH + '" rx="3" fill="' + b(S) + '" opacity="0.92"' +
(K.critico ? ' stroke="' + U + '" stroke-width="1.6"' : '') + '><title>' + T + '</title></rect>';
var _ = K.fim > t.diaAte;
if (Z >= (_ ? 40 : 30)) {
E += '<text x="' + (X + Z - (_ ? 12 : 4)).toFixed(1) + '" y="' + (M + 13) + '" font-size="9" font-weight="600" ' +
'fill="#fff" text-anchor="end" pointer-events="none">' + K.duracao + 'd</text>';
}
if (K.inicio < t.diaDe) {
E += '<polygon class="cdoc-cont" points="' + (X - 1).toFixed(1) + ',' + (M + w.barH / 2) + ' ' +
(X + 6).toFixed(1) + ',' + (M + 1) + ' ' + (X + 6).toFixed(1) + ',' + (M + w.barH - 1) +
'" fill="#16232f"><title>começou antes desta folha</title></polygon>';
}
if (K.fim > t.diaAte) {
E += '<polygon class="cdoc-cont" points="' + (X + Z + 1).toFixed(1) + ',' + (M + w.barH / 2) + ' ' +
(X + Z - 6).toFixed(1) + ',' + (M + 1) + ' ' + (X + Z - 6).toFixed(1) + ',' + (M + w.barH - 1) +
'" fill="#16232f"><title>continua na folha seguinte</title></polygon>';
}
});
var I = {}, J = {};
s.forEach(function (K, L) {
(K.preds || []).forEach(function (M) {
var N = String(M) + ">" + String(K.id);
I[N] = 1;
var O = G[M];
if (O == null) { H++; return; }
var P = s[O];
if (P.fim < t.diaDe || P.fim > t.diaAte || K.inicio < t.diaDe || K.inicio > t.diaAte) { H++; return; }
J[N] = 1;
var Q = z(P.fim), R = A(O) + 9, S = z(K.inicio), T = A(L) + 9, U;
if (S >= Q + 12) U = "M" + Q.toFixed(1) + "," + R + " H" + (S - 5).toFixed(1) + " V" + T + " H" + (S - 1).toFixed(1);
else {
var V = R + (T > R ? 15 : -15), W = Math.max(w.labelW + 2, S - 6);
U = "M" + Q.toFixed(1) + "," + R + " H" + (Q + 5).toFixed(1) + " V" + V + " H" + W.toFixed(1) + " V" + T + " H" + (S - 1).toFixed(1);
}
E += '<path class="gantt-dep" d="' + U + '" fill="none" stroke="#94a3b8" stroke-width="1.1" opacity="0.9"/>' +
'<polygon points="' + S.toFixed(1) + ',' + T + ' ' + (S - 5).toFixed(1) + ',' + (T - 3) + ' ' +
(S - 5).toFixed(1) + ',' + (T + 3) + '" fill="#94a3b8"/>';
});
});
E += '</svg>';
return { svg: E, elosFora: H, elosVistos: I, elosDesenhados: J };
},
ganttFolhas: function (r, s, t) {
t = t || {};
var u = this;
var v = (s && s.length) ? s : (r.etapas || []);
var w = this.faixasTempo(r, t.mesesPorFolha);
var x = (typeof t.desenharGantt === "function") ? t.desenharGantt
: ((typeof UI !== "undefined" && UI._gantt) ? function (G) { return UI._gantt(G, { semLegenda: true }); } : null);
var y = this._geoGantt(x);
var z = t.porPagina > 0 ? t.porPagina : this.POR_PAGINA;
if (!(t.porPagina > 0) && t.alturaMM > 0 && t.larguraMM > 0) {
var A = y.W * (t.alturaMM / t.larguraMM);
z = Math.max(6, Math.min(this.POR_PAGINA, Math.floor((A - y.top - 12) / y.rowH)));
}
var B = this.paginasGantt(v, z);
var C = w ? w.faixas : [{ i: 0, mesDe: 1, mesAte: 1, nMeses: 1, meses: [],
diaDe: 0, diaAte: Math.max(1, Math.ceil(r.totalDias || 1)), rotulo: "" }];
var D = [], E = 0, F = 0;
B.forEach(function (G, H) {
C.forEach(function (I) {
var J = G.filter(function (L) {
return L.marco ? (L.inicio >= I.diaDe && L.inicio <= I.diaAte)
: (L.fim > I.diaDe && L.inicio < I.diaAte);
}).length;
if (!J && (B.length * C.length) > 1) { F++; return; }
var K = u._ganttFaixaSVG(r, G, I, y, t);
D.push({
svg: K.svg, elosFora: K.elosFora, elosVistos: K.elosVistos, elosDesenhados: K.elosDesenhados,
faixa: I, parte: H + 1, partes: B.length,
de: E, ate: E + G.length, linhas: G.length,
titulo: (B.length > 1 ? "linhas " + b(G[0].numero != null ? G[0].numero : (E + 1)) + " a " +
b(G[G.length - 1].numero != null ? G[G.length - 1].numero : (E + G.length)) +
" (parte " + (H + 1) + " de " + B.length + ")" : "") +
(w && w.faixas.length > 1
? (B.length > 1 ? " · " : "") + "meses " + I.mesDe + " a " + I.mesAte + " de " + w.meses + " (" + I.rotulo + ")"
: (I.rotulo ? (B.length > 1 ? " · " : "") + I.rotulo : ""))
});
});
E += G.length;
});
D.forEach(function (G, H) { G.folha = H + 1; G.folhas = D.length; });
return { folhas: D, faixas: w, geo: y, partes: B.length, vazias: F, porPagina: z };
},
_ganttTempoHTML: function (r, s, t) {
t = t || {};
var u = this.ganttFolhas(r, s, t), v = 0, w = 0;
u.folhas.forEach(function (F) {
var G = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(F.svg);
if (G && +G[1] > 0) w = Math.max(w, +G[2] / +G[1]);
});
var x = t.larguraMM > 0 ? t.larguraMM : 277;
var y = t.alturaMM > 0 ? t.alturaMM : 170;
var z = w > 0 ? Math.min(x, Math.floor(y / w)) : 0;
var A = {}, B = {}, C;
u.folhas.forEach(function (F) {
for (C in (F.elosVistos || {})) { if (n(F.elosVistos, C)) A[C] = 1; }
for (C in (F.elosDesenhados || {})) { if (n(F.elosDesenhados, C)) B[C] = 1; }
});
var D = 0;
for (C in A) { if (n(A, C)) { D++; if (!B[C]) v++; } }
var E = u.folhas.map(function (F) {
return '<div class="cron-gpag cdoc-gpag"' + (z ? ' style="max-width:' + z + 'mm"' : '') + '>' +
(F.titulo ? '<div class="cron-gpag-tit">' + F.titulo + ' — a escala de tempo é a mesma em todas as folhas</div>' : '') +
F.svg + '</div>';
}).join("");
return { html: E, elosFora: v, elosTotal: D, dados: u, larguraMM: z };
},
_dISO: function (r) {
var s = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(r == null ? "" : r));
return s ? (s[3] + "/" + s[2] + "/" + s[1]) : "—";
},
_n1: function (r) { return (r == null || r === "") ? "—" : (Math.round(r * 10) / 10).toFixed(1).replace(".", ","); },
_n2: function (r) { return (r == null || r === "") ? "—" : (Math.round(r * 100) / 100).toFixed(2).replace(".", ","); },
_pp: function (r) { return (r == null || r === "") ? "—" : ((r > 0 ? "+" : "") + this._n1(r) + " p.p."); },
_pctOuTraco: function (r) { return (r == null || r === "") ? '<span class="cdoc-vazio">—</span>' : e(r); },
_pode: function (r, s) { return !!(r && r[s] === true); },
CORTE_ROTULO: { informada: "data escolhida pelo responsável", ultimoDiario: "último diário publicado", hoje: "data de hoje" },
_corte: function (r, s) {
var t = (s != null && s !== "") ? String(s) : this.CORTE_ROTULO[String(r == null ? "" : r)];
return t ? ' (' + b(t) + ')' : '';
},
_txt: function (r, s) {
var t = String(r == null ? "" : r).replace(/^\s+|\s+$/g, "");
return t ? b(t).replace(/\n/g, "<br>") : '<span class="cdoc-vago">' + b(s || "não preenchido") + '</span>';
},
_kpi: function (r) {
if (!r) return "";
var s = (r.casas === 2) ? this._n2(r.valor) : this._n1(r.valor);
var t = (r.valor == null || r.valor === "") ? '<span class="cdoc-vazio">—</span>'
: (b(s) + (r.unidade ? '<span style="font-size:9pt"> ' + b(r.unidade) + '</span>' : ''));
var u = (r.valor != null && r.valor !== "" && r.leitura) ? String(r.leitura) : "";
var v = u ? (u + (r.fonte ? " · " + r.fonte : "")) : (r.fonte || "");
return '<div class="cdoc-kpi"><span>' + b(r.rotulo || "") + '</span><b>' + t + '</b>' +
(v ? '<i>' + (u ? '<b style="font-size:7pt;color:#0f2740">' + b(u) + '</b>' +
(r.fonte ? ' · ' + b(r.fonte) : '') : b(v)) + '</i>' : '') + '</div>';
},
_avisos: function (r, s, t) {
var u = (r || []).filter(function (x) { return x && x.msg; });
var v = (t === undefined) ? true : this._pode(t, "avisosInternos");
var w = 0;
if (!v) {
u = u.filter(function (x) { if (x.interno) { w++; return false; } return true; });
}
if (!u.length && !w) return "";
return '<div class="cdoc-aviso"><b>' + b(s || "Avisos") + '</b><br>' +
u.map(function (x) { return b(x.msg); }).join("<br>") +
(w ? (u.length ? "<br>" : "") + b(w + " recado(s) de operação interna deste documento não entram neste nível " +
"de papel — eles são instrução à equipe da obra, não informação do documento.") : '') + '</div>';
},
FORA_VEDADO: { "restricao-sem-dono": "restricoes", "restricao-sem-prazo": "restricoes",
"restricao": "restricoes", "causa": "causasPPC", "ppc": null },
_doutrinaVedada: function (r, s) {
var t = (typeof CronoDocs !== "undefined") ? CronoDocs
: ((typeof a !== "undefined" && a.CronoDocs) ? a.CronoDocs : null);
var u = t && t.RESTRITOS;
if (!u || !u.length) return false;
var v = String(r == null ? "" : r), w;
for (w = 0; w < u.length; w++) {
if (!u[w] || !u[w].motivo) continue;
if (v.indexOf(u[w].motivo) > -1 && !this._pode(s, u[w].perm)) return true;
}
return false;
},
_foraDaConta: function (r, s, t) {
var u = this;
var v = (r || []).filter(function (C) {
if (!C || !C.msg) return false;
if (u._doutrinaVedada(C.msg, t)) return false;
var D = u.FORA_VEDADO[String(C.tipo || "")];
if (D === undefined && C.perm) D = null;
return !D || u._pode(t, D);
});
if (!v.length) return "";
var w = {}, x = [], y = [];
function z(C) { var D = String(C).indexOf(": "); return D > -1 ? String(C).slice(D + 2) : String(C); }
v.forEach(function (C) {
if (C.tipo === "publico" && C.perm && C.rotulo) {
var D = z(C.msg);
if (!w[D]) { w[D] = { rotulos: [], base: C }; x.push(D); }
if (w[D].rotulos.indexOf(C.rotulo) < 0) w[D].rotulos.push(C.rotulo);
return;
}
y.push(C);
});
var A = x.map(function (C) {
var D = w[C];
if (D.rotulos.length === 1) return b(D.base.msg);
return b("“" + D.rotulos.join("”, “") + "” ficaram fora do documento de nível " +
(t && t.rotulo ? t.rotulo : "") + ": " + C);
}).concat(y.map(function (C) { return b(C.msg); }));
var B = s > 0 ? s : 8;
return '<div class="cdoc-nota"><b>Fora deste documento (' + v.length + '):</b> ' +
A.slice(0, B).join(" · ") +
(A.length > B ? ' <i>(e mais ' + (A.length - B) + ')</i>' : '') + '</div>';
},
_docErro: function (r, s, t) {
t = t || {};
var u = this.documento({ papel: t.papel || "a4-retrato", titulo: r, subtitulo: t.subtitulo,
capa: false, indice: false, meta: t.meta || [], obra: t.obra, empresa: t.empresa,
nivel: t.nivel, emissao: t.emissao });
u.secao("Documento não emitido",
'<div class="cdoc-aviso"><b>Este documento não foi emitido.</b><br>' + b(s) + '</div>' +
'<div class="cdoc-nota">Nada foi estimado no lugar do que falta. Um documento que preenche o buraco com zero ' +
'é pior que a folha que diz o que falta: o zero é lido como medição.</div>');
return u.html();
},
_matrizPaginas: function (r, s, t) {
t = t || {};
var u = this, v = (t.modo === "pct") ? "pct" : "valor";
var w = (v === "pct") ? 12 : 21;
var x = 9 + 56 + 23 + 12 + 16;
var y = Math.max(2, Math.floor((s.utilL - x) / w));
var z = s.utilA - 32;
var A = (t.colunaDoMes == null) ? -1 : t.colunaDoMes;
var B = [], C;
for (C = 0; C < r.meses; C += y) B.push({ de: C, ate: Math.min(r.meses, C + y) });
var D = [];
B.forEach(function (E) {
var F = '<table class="cdoc-tbl cdoc-mtz"><thead><tr>' +
'<th class="r" style="width:9mm">Nº</th><th style="width:56mm">Etapa</th>' +
'<th class="r" style="width:23mm">Valor (R$)</th><th class="r" style="width:12mm">% obra</th>';
for (C = E.de; C < E.ate; C++) {
F += '<th class="r' + (C === A ? ' dest' : '') + '">' + b(r.rotulos[C]) + '</th>';
}
F += '<th class="r" style="width:16mm">Σ etapa</th></tr></thead>';
var G = '<tbody>';
r.linhas.forEach(function (M) {
G += '<tr' + (M.foraDoTotal ? ' class="fora"' : '') + '>' +
'<td class="r">' + b(M.numero) + '</td>' +
'<td class="nm">' + b(((M.codigo ? M.codigo + " " : "") + (M.nome || "")).replace(/^\s+/, "")) +
(M.marco ? ' ◆' : '') + (M.opcional ? ' <b class="cdoc-tag">opcional</b>' : '') + '</td>' +
'<td class="r">' + d(M.total) + '</td>' +
'<td class="r">' + u._pctOuTraco(M.pctObra) + '</td>';
for (C = E.de; C < E.ate; C++) {
var N = M.meses[C] || {}, O = (C === A ? ' dest' : '');
if (!(N.valor > 0)) { G += '<td class="r' + O + '"><span class="cdoc-vazio">—</span></td>'; continue; }
G += '<td class="r v' + O + '">' +
(v === "pct" ? e(N.pctEtapa == null ? 0 : N.pctEtapa)
: d(N.valor) + '<i>' + (N.pctEtapa == null ? '—' : e(N.pctEtapa)) + '</i>') + '</td>';
}
G += '<td class="r">' + (M.somaPctEtapa == null ? '<span class="cdoc-vazio">—</span>'
: (e(M.somaPctEtapa) + '<i>' + (M.fecha ? '<span class="cdoc-ok">fecha</span>'
: '<span class="cdoc-nao">NÃO FECHA</span>') + '</i>')) + '</td></tr>';
});
G += '</tbody>';
var H = '<tfoot><tr><td></td><td>TOTAL<i>nas colunas de mês: total DO MÊS</i></td>' +
'<td class="r">' + d(r.total) + '<i>total da obra</i></td><td class="r">100,0%<i>da obra</i></td>';
for (C = E.de; C < E.ate; C++) {
H += '<td class="r v' + (C === A ? ' dest' : '') + '">' + d(r.totaisMes[C]) + '<i>' + e(r.pctMes[C]) + '</i></td>';
}
H += '<td></td></tr><tr><td></td><td>ACUMULADO</td>' +
'<td class="r"><span class="cdoc-vazio">—</span><i>o acumulado só existe por mês</i></td>' +
'<td class="r"><span class="cdoc-vazio">—</span></td>';
for (C = E.de; C < E.ate; C++) {
H += '<td class="r v' + (C === A ? ' dest' : '') + '">' + d(r.acumValor[C]) + '<i>' + e(r.acumPct[C]) + '</i></td>';
}
H += '<td></td></tr></tfoot>';
var I = F + G + H + '</table>';
var J = (v === "pct")
? u._custoTRs(I, 38, 3.1, 3)
: u._custoTRs(I, 38, 1.2, 8.4);
var K = u._fatiar(I, z, J);
var L = "Cronograma físico-financeiro" +
(B.length > 1 ? " — meses " + (E.de + 1) + " a " + E.ate + " de " + r.meses : "");
K.forEach(function (M, N) {
D.push({ titulo: L + (N ? " (continuação " + (N + 1) + " de " + K.length + ")" : ""),
nova: N === 0,
corpo: M + (N === K.length - 1
? '<div class="cdoc-nota"><b>Leitura:</b> em cada mês, a linha de cima é o <b>valor previsto</b> ' +
'e a de baixo, o <b>percentual da própria etapa</b> naquele mês. <b>Σ etapa</b> é a soma dos ' +
'percentuais de TODOS os ' + r.meses + ' meses da etapa — tem de fechar 100%.' +
(B.length > 1 ? ' Esta folha mostra os meses ' + (E.de + 1) + ' a ' + E.ate + '; as colunas Nº, Etapa, Valor e % da obra se repetem em todas.' : '') +
'</div>'
: '') });
});
});
return { paginas: D, mesesPorFolha: y, espacoMM: z, blocos: B.length };
},
_matrizNotas: function (r) {
var s = this._pode(r.publico, "avisosInternos");
var t = (r.base === "gantt")
? 'Distribuição pela <b>duração real de cada etapa no Gantt</b>, com feriados descontados.'
: 'Distribuição <b>estimada</b> — não há rede de precedências datada para este orçamento.';
var u = "";
if (r.picoFrentes) {
u = '<b>Mês de maior carga de equipes:</b> ' + b(this._n1(r.picoFrentes.valor)) + ' ' +
b(r.picoFrentes.unidade || "equipes/dia (média do mês)") +
(r.picoFrentes.mes ? ' em ' + b(r.picoFrentes.mes) : '') +
(r.picoFrentes.etapasNoMes ? ', com <b>' + r.picoFrentes.etapasNoMes + '</b> etapa(s) aberta(s) nesse mês' : '') +
'. <b>A conta é</b> ' + b(r.picoFrentes.conta || "dias-equipe do mês ÷ dias de trabalho do mês") +
' — não é contagem de frentes abertas, e não é pessoa: o motor sabe quantos dias-equipe a etapa consome, ' +
'não de quantas pessoas a equipe é feita.<br>';
}
return '<div class="cdoc-nota">' +
'<b>Origem dos valores:</b> ' + b(r.fonteValor || "preço de venda por etapa") +
(s && r.fonteValorTecnica ? ' (' + b(r.fonteValorTecnica) + ')' : '') + '. ' +
'⚠ A coluna de dinheiro é o <b>preço de venda</b> (o que o contratante paga); custo direto não entra neste documento.<br>' +
'<b>Base da distribuição:</b> ' + t +
(s && r.fonteTecnica ? ' <i style="display:inline">(' + b(r.fonteTecnica) + ')</i>' : '') + '<br>' +
'<b>Conferência:</b> soma da matriz ' + d(r.conferencia.totalMatriz) + ' × esperado ' + d(r.conferencia.esperado) +
' — diferença de ' + d(r.conferencia.diferenca) + ' (' +
(r.conferencia.confere ? '<span class="cdoc-ok">confere</span>' : '<span class="cdoc-nao">NÃO confere</span>') + ').<br>' +
u +
'<b>Medição:</b> Lei 14.133/2021 e Decreto 7.983/2013 vinculam medição e pagamento às etapas deste cronograma.' +
'</div>';
},
gerarFisicoFinanceiro: function (r, s) {
s = s || {};
if (!r || r.ok !== true) {
return this._docErro("Cronograma físico-financeiro",
(r && r.erro) || "a matriz físico-financeira não foi calculada (o motor não devolveu resultado).",
{ papel: s.papel || "a4-paisagem", obra: s.obra, empresa: s.empresa, meta: s.meta, emissao: s.emissao });
}
var t = this.papel(s.papel || "a4-paisagem");
var u = s.meta || [];
if (!u.length) {
u = [["Obra", s.obra || "—"], ["Cliente", s.cliente || "—"], ["Nº", s.numero || "—"],
["Prazo", r.meses + (r.meses === 1 ? " mês" : " meses")], ["Total", d(r.total)]];
}
var v = this.documento({ papel: t.id, titulo: s.titulo || "Cronograma Físico-Financeiro",
subtitulo: s.subtitulo || s.obra || "", kicker: "CRONOGRAMA", meta: u, obra: s.obra,
empresa: s.empresa, nivel: r.publico ? r.publico.rotulo : "", capa: s.capa, indice: s.indice,
emissao: s.emissao });
var w = this._matrizPaginas(r, t, s);
w.paginas.forEach(function (x) { if (x.nova) v.secao(x.titulo, x.corpo); else v.continua(x.titulo, x.corpo); });
v.secao("Notas, conferência e avisos",
this._avisos(r.avisos, "Avisos desta matriz", r.publico) +
this._matrizNotas(r) +
this._foraDaConta(r.foraDaConta, 10, r.publico));
return v.html();
},
_curvaSVG: function (r, s) {
s = s || {};
var t = r.rotulos || [], u = t.length;
if (!u) return '<div class="cdoc-aviso">Não há curva para desenhar: a obra não tem eixo de meses.</div>';
var v = 1000, w = 330, x = 44, y = 16, z = 34, A = 16;
var B = v - x - y, C = w - A - z;
var D = function (K) { return x + (u === 1 ? B / 2 : (K / (u - 1)) * B); };
var E = function (K) { return A + C - (Math.max(0, Math.min(100, K)) / 100) * C; };
var F = '<svg viewBox="0 0 ' + v + ' ' + w + '" style="width:100%;background:#fff;border:1px solid #d8e0ea;' +
'border-radius:8px;font-family:inherit">';
[0, 25, 50, 75, 100].forEach(function (K) {
F += '<line x1="' + x + '" y1="' + E(K).toFixed(1) + '" x2="' + (v - y) + '" y2="' + E(K).toFixed(1) +
'" stroke="#eef2f7" stroke-width="1"/><text x="' + (x - 6) + '" y="' + (E(K) + 3).toFixed(1) +
'" font-size="9" fill="#94a3b8" text-anchor="end">' + K + '%</text>';
});
var G = Math.max(1, Math.ceil(u / 20));
t.forEach(function (K, L) {
if (L % G) return;
F += '<text x="' + D(L).toFixed(1) + '" y="' + (w - z + 13) + '" font-size="9" fill="#64748b" text-anchor="middle">' + b(K) + '</text>';
});
function H(K, L, M, N) {
var O = [], P;
for (P = 0; P < K.length && P < u; P++) {
if (K[P] == null || K[P] === "") continue;
O.push(D(P).toFixed(1) + "," + E(K[P]).toFixed(1));
}
if (!O.length) return "";
var Q = '<polyline points="' + O.join(" ") + '" fill="none" stroke="' + L + '" stroke-width="2"' +
(M ? ' stroke-dasharray="6,4"' : '') + '><title>' + b(N) + '</title></polyline>';
O.forEach(function (R) { var S = R.split(","); Q += '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="2.6" fill="' + L + '"/>'; });
return Q;
}
if (r.mesDeCorte && r.mesDeCorte.i != null) {
var I = D(r.mesDeCorte.i);
F += '<line x1="' + I.toFixed(1) + '" y1="' + A + '" x2="' + I.toFixed(1) + '" y2="' + (A + C) +
'" stroke="#b45309" stroke-width="1.3" stroke-dasharray="5,3"/>' +
'<text x="' + (I + 4).toFixed(1) + '" y="' + (A + 10) + '" font-size="9" fill="#b45309">' +
b(r.mesDeCorte.rotulo || "competência") + '</text>';
}
F += H(r.base || [], "#111827", true, "linha de base");
F += H(r.atual || [], "#1d4ed8", false, "plano atual");
F += H(r.executado || [], "#b91c1c", false, "executado (medido)");
F += '</svg>';
var J = (r.executado && r.executado.length) ? t[r.executado.length - 1] : null;
return F + '<div class="cdoc-legenda">' +
((r.base && r.base.length) ? '<span><i style="background:#111827"></i>linha de base (contrato de prazo)</span>' : '') +
'<span><i style="background:#1d4ed8"></i>previsto — plano atual</span>' +
'<span><i style="background:#b91c1c"></i>executado (medido)</span>' +
(r.mesDeCorte ? '<span><i style="background:#b45309"></i>competência do relatório</span>' : '') +
'</div>' +
'<div class="cdoc-nota"><b>Até onde a linha vermelha vai:</b> ' +
(J ? 'o executado está medido até <b>' + b(J) + '</b> (' + r.executado.length + ' de ' + u + ' meses do eixo). '
: 'não há mês medido nesta obra. ') +
'Depois disso <b>não houve medição</b> — a linha PARA ali, e não cai a zero: mês sem medição é ausência de medição, nunca 0%.' +
((r.base && r.base.length) ? '' : ' <b>Esta obra não tem linha de base congelada</b>, então o gráfico não afirma atraso nem adiantamento.') +
'</div>';
},
gerarRelatorioMensal: function (r, s) {
s = s || {};
var t = this;
if (!r || r.ok !== true) {
return this._docErro("Relatório Mensal de Acompanhamento",
(r && r.erro) || "o relatório não foi montado pelo motor.",
{ papel: s.papel || "a4-paisagem", obra: s.obra, empresa: s.empresa, emissao: s.emissao });
}
var u = this.papel(s.papel || "a4-paisagem");
var v = null, w = {};
(r.secoes || []).forEach(function (da) { w[da.id] = da; });
v = w.capa || {};
var x = (v.obra && v.obra.nome) || s.obra || "";
var y = [["Obra", x || "—"], ["Competência", r.rotuloMes || r.mes],
["Relatório nº", r.numero == null ? "sem número" : r.numero],
["Período", this._dISO(r.periodo.de) + " a " + this._dISO(r.periodo.ate)]];
if (v.contrato && v.contrato.numero) y.push(["Contrato", v.contrato.numero]);
var z = this.documento({ papel: u.id, titulo: s.titulo || "Relatório Mensal de Acompanhamento de Obra",
subtitulo: x, kicker: "ACOMPANHAMENTO DE OBRA", meta: y, obra: x,
empresa: s.empresa || (v.empresa && v.empresa.nome), nivel: r.publico ? r.publico.rotulo : "",
capa: s.capa, indice: s.indice, emissao: s.emissao || this._dISO(v.emitidoEm) });
var A = w.contratuais;
if (A) {
var B = [];
function par(da, ea) { B.push('<tr><td style="width:52mm">' + b(da) + '</td><td>' + ea + '</td></tr>'); }
par("Obra", b(A.obra.nome || "—") + (A.obra.inicio ? " · início " + this._dISO(A.obra.inicio) : ""));
if (A.contrato) {
par("Contrato", b(A.contrato.numero || "—") + (A.contrato.assinatura ? " · assinado em " + this._dISO(A.contrato.assinatura) : ""));
par("Objeto", this._txt(A.contrato.objeto, "objeto não informado"));
par("Valor contratado", A.contrato.valor == null ? '<span class="cdoc-vazio">não informado</span>' : d(A.contrato.valor));
par("Valor com aditivos", A.contrato.valorComAditivos == null ? '<span class="cdoc-vazio">—</span>' : d(A.contrato.valorComAditivos));
par("Prazo contratual", A.contrato.prazoDias ? (A.contrato.prazoDias + " dias") : '<span class="cdoc-vazio">—</span>');
} else par("Contrato", '<span class="cdoc-vago">não informado — a capa e este capítulo saem sem número de contrato</span>');
par("Construtora", this._txt(A.equipe.construtora));
par("Supervisora", this._txt(A.equipe.supervisora));
par("Fiscalização", this._txt(A.equipe.fiscalizacao));
par("Responsável técnico", this._txt(A.equipe.responsavelTecnico) + (A.equipe.crea ? " · CREA " + b(A.equipe.crea) : ""));
if (A.linhaDeBase) {
par("Linha de base", "v" + b(A.linhaDeBase.versao) + " · congelada em " + this._dISO(A.linhaDeBase.criadaEm) +
(A.linhaDeBase.dataFim ? " · término previsto " + this._dISO(A.linhaDeBase.dataFim) : ""));
} else par("Linha de base", '<span class="cdoc-vago">a obra não tem linha de base congelada — sem ela não há “previsto” contra o qual comparar</span>');
var C = (A.aditivos || []).length
? '<table class="cdoc-tbl"><thead><tr><th>Aditivo</th><th>Data</th><th class="r">Valor (R$)</th>' +
'<th class="r">Prazo (dias)</th><th>Objeto</th></tr></thead><tbody>' +
A.aditivos.map(function (da) {
return '<tr><td>' + b(da.numero || "—") + '</td><td>' + t._dISO(da.data) + '</td><td class="r">' + d(da.valor) +
'</td><td class="r">' + (da.prazoDias || 0) + '</td><td>' + b(da.objeto || "—") + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">Sem aditivos registrados até esta competência.</div>';
z.secao(A.titulo, '<table class="cdoc-tbl"><tbody>' + B.join("") + '</tbody></table>' +
'<h3 style="font-size:9.5pt;color:#0f2740;margin:9px 0 4px">Aditivos</h3>' + C +
'<div class="cdoc-nota"><b>Fonte:</b> ' + b(A.fonte || "") + '</div>');
}
if (w.resumoExecutivo) {
z.secao(w.resumoExecutivo.titulo,
'<div class="cdoc-texto">' + this._txt(w.resumoExecutivo.texto,
"campo vazio — o modelo oficial exige as considerações do responsável em todo capítulo com dado físico ou financeiro") + '</div>' +
'<div class="cdoc-nota"><b>Fonte:</b> ' + b(w.resumoExecutivo.fonte || "") + '</div>');
}
var D = w.avancoFisico;
if (D) {
var E = "";
if (!D.reguas.length) {
E += '<div class="cdoc-aviso">O painel da obra não veio (ou não fechou): este capítulo sai <b>sem número</b>. ' +
'Nenhum percentual foi estimado aqui.</div>';
} else {
E += '<div class="cdoc-kpis">' + D.reguas.map(function (da) { return t._kpi(da); }).join("") + '</div>' +
'<div class="cdoc-nota">⚠ <b>São três perguntas diferentes</b>, e por isso os três números aparecem juntos: ' +
'o executado sobre o orçamento, o número que o cliente vê no Portal e o medido em boletins aprovados. ' +
'Um relatório que mostra um sem os outros faz o engenheiro discutir com o contratante usando números diferentes.</div>';
var F = [];
if (D.previstoNaData) F.push(D.previstoNaData);
if (D.desvioTerminoDias) F.push(D.desvioTerminoDias);
if (D.idp) F.push(D.idp);
if (F.length) E += '<div class="cdoc-kpis" style="margin-top:8px">' + F.map(function (da) { return t._kpi(da); }).join("") + '</div>';
if (D.vaLancado) {
var G = (D.vaLancado.porOrigem || []).map(function (da) { return b(da.nos + " " + da.rotulo); }).join(" · ");
E += '<div class="cdoc-nota"><b>' + b(D.vaLancado.texto) + '.</b> ' +
b(D.vaLancado.nos) + ' tarefa(s) com avanço lançado no planejamento entraram no valor agregado e no IDP' +
(G ? ' (' + G + ')' : '') + '; ' +
'o percentual executado das três réguas acima continua saindo dos diários publicados.</div>';
}
if (D.previstoNaData && D.previstoNaData.desvioPP != null) {
E += '<div class="cdoc-nota"><b>Desvio na data de corte:</b> ' + b(this._pp(D.previstoNaData.desvioPP)) +
' (realizado ' + b(this._n1(D.previstoNaData.realNaMesmaRegua)) + '% contra previsto ' +
b(this._n1(D.previstoNaData.valor)) + '%).</div>';
}
if (D.terminoPrevisto && D.terminoPrevisto.data) {
var H = D.terminoPrevisto;
E += '<div class="cdoc-nota"><b>Término previsto:</b> <b>' + this._dISO(H.data) + '</b>' +
(H.diasUteis != null ? ' (' + b(String(H.diasUteis)) + ' dias úteis de obra)' : '') + ' — ' + b(H.fonte) + '.' +
(H.base && H.base.data ? ' Linha de base v' + b(String(H.base.versao)) + ': ' + this._dISO(H.base.data) +
(H.desvioDU != null ? ' (' + (H.desvioDU > 0 ? '+' : '') + b(String(H.desvioDU)) + ' dias úteis)' : '') + '.' : '') +
' ⚠ ' + b(H.regua) + '</div>';
}
if (D.situacao) E += '<div class="cdoc-nota"><b>Situação:</b> obra <b>' + b(D.situacao.texto) + '</b>' +
(D.situacao.contra ? ' (contra ' + b(D.situacao.contra) + ')' : '') + ' — ' + b(D.situacao.fonte) + '.</div>';
E += '<div class="cdoc-nota"><b>Data de corte:</b> ' + this._dISO(D.dataCorte) +
this._corte(D.fonteCorte, D.fonteCorteRotulo) + '. <b>Fonte:</b> ' + b(D.fonte || "") +
(D.fonteTecnica && this._pode(r.publico, "avisosInternos") ? ' (' + b(D.fonteTecnica) + ')' : '') + '.</div>';
}
if (D.texto) E += '<div class="cdoc-texto" style="margin-top:8px">' + this._txt(D.texto) + '</div>';
z.secao(D.titulo, E);
}
if (w.curvaS) z.secao(w.curvaS.titulo, this._curvaSVG(w.curvaS, s));
var I = w.fisicoFinanceiro;
if (I && I.matriz) {
var J = this._matrizPaginas(I.matriz, u, { modo: s.modo, colunaDoMes: I.colunaDoMes });
J.paginas.forEach(function (da) { if (da.nova) z.secao(da.titulo, da.corpo); else z.continua(da.titulo, da.corpo); });
z.continua("Cronograma físico-financeiro — notas e conferência", this._matrizNotas(I.matriz));
} else {
z.secao("Cronograma físico-financeiro",
'<div class="cdoc-aviso"><b>A matriz físico-financeira não entrou neste relatório.</b><br>' +
b((r.foraDaConta || []).filter(function (da) { return da.tipo === "matriz"; }).map(function (da) { return da.msg; })[0] ||
"o orçamento da obra não foi informado ao gerador.") + '</div>');
}
if (w.marcos) {
var K = w.marcos;
var L = K.linhas.length
? '<table class="cdoc-tbl"><thead><tr><th class="r" style="width:12mm">Nº</th><th>Marco</th>' +
'<th style="width:26mm">Previsto</th><th style="width:26mm">Realizado</th><th style="width:30mm">Situação</th>' +
'<th style="width:52mm">Fonte</th></tr></thead><tbody>' +
K.linhas.map(function (da) {
return '<tr><td class="r">' + b(da.numero) + '</td><td>' + b(da.nome) + '</td>' +
'<td>' + t._dISO(da.previsto) + '</td>' +
'<td>' + (da.realizado ? t._dISO(da.realizado) : '<span class="cdoc-vazio">não apurado</span>') + '</td>' +
'<td>' + (da.situacao ? b(da.situacao) : '<span class="cdoc-vazio">—</span>') + '</td>' +
'<td>' + b(da.fonte || "") + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">O cronograma desta obra não tem marco marcado (◆).</div>';
z.secao(K.titulo, L + (K.fonte ? '<div class="cdoc-nota"><b>Fonte:</b> ' + b(K.fonte) + '</div>' : ''));
}
var M = w.ocorrencias;
if (M) {
var N = M.clima || {};
var O = '<div class="cdoc-kpis"><div class="cdoc-kpi"><span>Dias com diário</span><b>' + M.diasComDiario +
'<span style="font-size:9pt"> de ' + M.diasDoMes + '</span></b><i>dias corridos da competência</i></div>' +
'<div class="cdoc-kpi"><span>Chuva ou parada</span><b>' + N.diasComChuvaOuParada +
'</b><i>' + N.comFonteExterna + ' com fonte externa verificável · ' + N.semFonteExterna + ' só anotados</i></div>' +
'<div class="cdoc-kpi"><span>Dias impraticáveis</span><b>' + N.impraticaveis +
'</b><i>condição registrada no diário</i></div></div>';
var P = M.diarios.length
? '<table class="cdoc-tbl"><thead><tr><th style="width:22mm">Data</th><th style="width:18mm">Nº</th>' +
'<th style="width:26mm">Condição</th><th style="width:20mm">Efetivo</th><th style="width:44mm">Clima</th>' +
'<th>Ocorrências</th></tr></thead><tbody>' +
M.diarios.map(function (da) {
var ea = da.efetivo ? (da.efetivo.pessoas + " pessoa(s)") : "—";
var fa = da.efetivo && da.efetivo.porFuncao ? Object.keys(da.efetivo.porFuncao).map(function (ha) {
var ia = da.efetivo.porFuncao[ha];
return b(ha) + " " + b(String(ia && ia.pessoas != null ? ia.pessoas : ia));
}).join(" · ") : "";
var ga = da.clima ? (b(da.clima.descricao || "—") +
(da.clima.chuvaMm ? " · " + t._n1(da.clima.chuvaMm) + " mm" : "") +
(da.clima.verificavel ? ' <span class="cdoc-ok">fonte externa</span>' : ' <span class="cdoc-vago">sem fonte externa</span>')) : "—";
return '<tr><td>' + t._dISO(da.data) + '</td><td>' + b(da.numero || "—") + '</td>' +
'<td>' + b(da.condicao || "—") + '</td>' +
'<td>' + b(ea) + (fa ? '<i>' + fa + '</i>' : '') + '</td>' +
'<td>' + ga + '</td>' +
'<td>' + b(da.ocorrencias || "") +
((da.ocorrenciasItens || []).length ? '<i>' + da.ocorrenciasItens.map(function (ha) {
return b(ha.tipo) + (ha.horasParadas ? " (" + t._n1(ha.horasParadas) + " h paradas)" : "");
}).join(" · ") + '</i>' : '') + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-aviso">Nenhum diário publicável nesta competência. O controle das condições do tempo do mês ' +
'está vazio — e isso pesa numa solicitação de prorrogação de prazo.</div>';
z.tabela(M.titulo, P, u.utilA - 66, {
custos: this._custoTRs(P, 60, 3.1, 1.6),
antes: O,
depois: '<div class="cdoc-nota"><b>Fonte:</b> ' + b(M.fonte || "") + '. ' +
'⚠ O efetivo entra como <b>contagem por função</b>: nome de trabalhador não sai em documento nenhum.<br>' +
'<b>Chuva com fonte externa</b> (' + t._n1(N.chuvaMmComFonte) + ' mm no mês) é a que se sustenta se a fiscalização contestar; ' +
'os ' + N.semFonteExterna + ' dia(s) apenas anotados contam separado.' +
(M.texto ? '</div><div class="cdoc-texto" style="margin-top:6px">' + this._txt(M.texto) : '') + '</div>'
});
}
var Q = w.fotos, R = false;
if (Q) {
var S = (Q.fotos || []).length > 0;
var T = S || (typeof Q.apurado === "boolean" ? Q.apurado : Q.foraPorAutorizacao > 0);
R = !T;
var U = '<b>Só foto autorizada entra.</b> ' + Q.foraPorAutorizacao +
' foto(s) ficaram de fora por falta de autorização — referência não autorizada devolve 403 no Portal e o leitor veria ' +
'um buraco calado. <b>Fonte:</b> ' + b(Q.fonte || "");
var V;
if (S) {
V = '<div class="cdoc-fotos">' + Q.fotos.map(function (da) {
var ea = (typeof s.fotoSrc === "function") ? s.fotoSrc(da) : null;
return '<div class="cdoc-foto">' +
(ea ? '<img src="' + b(ea) + '" alt="' + b(da.legenda || "foto da obra") + '">'
: '<div class="q">imagem não anexada a este arquivo<br>(referência ' + b(da.id || "—") + ')</div>') +
'<div class="c"><b>' + b(da.legenda || "sem legenda") + '</b><br>' + t._dISO(da.data) + '</div></div>';
}).join("") + '</div>';
} else if (T) {
V = '<div class="cdoc-aviso">Nenhuma foto <b>autorizada</b> para este relatório.</div>';
} else {
V = '<div class="cdoc-aviso"><b>Registro fotográfico não apurado nesta versão do relatório.</b> ' +
'Este documento ainda não anexa fotos: ele <b>não procurou</b> o registro fotográfico do mês. ' +
'Por isso ele <b>não afirma</b> que houve fotos no período nem que alguma ficou de fora por falta de autorização.<br>' +
'As fotos do mês continuam nos <b>diários de obra</b> da competência (e no Portal, para quem tem acesso a ele).</div>';
U = '<b>Quando o anexo existir, só foto autorizada entra.</b> ' +
'Referência que não está autorizada devolve 403 no Portal e o leitor veria um buraco calado — por isso a lista de ' +
'autorização é conferida antes de montar a folha, e o que ficar de fora sai declarado. ' +
'<b>Fonte:</b> nenhuma — o registro fotográfico não entrou neste relatório.';
}
z.secao(Q.titulo, V + '<div class="cdoc-nota">' + U + '</div>');
}
var W = w.medicao;
if (W) {
var X = W.linhas.length
? '<table class="cdoc-tbl"><thead><tr><th style="width:26mm">Boletim</th><th style="width:24mm">Data</th>' +
'<th style="width:26mm">Situação</th><th class="r" style="width:24mm">% da obra</th>' +
'<th class="r" style="width:30mm">Valor (R$)</th><th>Conta neste mês</th></tr></thead><tbody>' +
W.linhas.map(function (da) {
return '<tr><td>' + b(da.numero || da.id) + '</td><td>' + t._dISO(da.data) + '</td>' +
'<td>' + b(da.status || "—") + '</td>' +
'<td class="r">' + t._pctOuTraco(da.percentual) + '</td>' +
'<td class="r">' + d(da.valor) + '</td>' +
'<td>' + (da.contaNoMes ? '<span class="cdoc-ok">sim</span>' : '<span class="cdoc-vago">não — boletim não aprovado</span>') + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-aviso"><b>Nenhum boletim de medição com data nesta competência.</b> O modelo oficial exige que os ' +
'dados do relatório correspondam à medição do mesmo mês.</div>';
z.secao(W.titulo, X +
'<div class="cdoc-nota"><b>No mês:</b> ' + W.aprovadasNoMes + ' boletim(ns) aprovado(s) · ' +
(W.percentualNoMes == null ? 'percentual não informado' : e(W.percentualNoMes) + ' da obra') +
' · ' + d(W.valorNoMes) + '.<br><b>Fonte:</b> ' + b(W.fonte || "") + '</div>' +
(W.texto ? '<div class="cdoc-texto" style="margin-top:6px">' + this._txt(W.texto) + '</div>' : ''));
}
var Y = w.pendencias;
if (Y) {
var Z = (Y.atrasadas || []).length
? '<table class="cdoc-tbl"><thead><tr><th class="r" style="width:14mm">Nº</th><th>Frente</th>' +
'<th class="r" style="width:22mm">Previsto</th><th class="r" style="width:22mm">Realizado</th>' +
'<th class="r" style="width:22mm">Desvio</th><th class="r" style="width:28mm">Valor (R$)</th>' +
'<th style="width:26mm">Situação</th></tr></thead><tbody>' +
Y.atrasadas.map(function (da) {
return '<tr><td class="r">' + b(da.numero) + '</td><td>' + b(da.nome) + '</td>' +
'<td class="r">' + t._pctOuTraco(da.previstoPct) + '</td>' +
'<td class="r">' + t._pctOuTraco(da.realPct) + '</td>' +
'<td class="r">' + b(t._pp(da.desvioPP)) + '</td>' +
'<td class="r">' + d(da.valor) + '</td><td>' + b(da.situacao || "—") + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">O painel da obra não apontou frente atrasada nesta competência.</div>';
var _ = "";
if ((Y.restricoes || []).length && this._pode(r.publico, "restricoes")) {
_ = '<h3 style="font-size:9.5pt;color:#0f2740;margin:9px 0 4px">Restrições em aberto (Last Planner)</h3>' +
'<table class="cdoc-tbl"><thead><tr><th>Tarefa</th><th style="width:26mm">Tipo</th><th>Descrição</th>' +
'<th style="width:34mm">Responsável</th><th style="width:24mm">Prazo</th></tr></thead><tbody>' +
Y.restricoes.map(function (da) {
return '<tr><td>' + b(da.tarefa) + '</td><td>' + b(da.tipo) + '</td><td>' + b(da.descricao) + '</td>' +
'<td>' + b(da.responsavel || "—") + '</td><td>' + (da.prazo ? t._dISO(da.prazo) : '<span class="cdoc-vazio">sem prazo</span>') + '</td></tr>';
}).join("") + '</tbody></table>';
}
z.secao(Y.titulo, Z + _ +
(Y.texto ? '<div class="cdoc-texto" style="margin-top:6px">' + this._txt(Y.texto) + '</div>' : '') +
(Y.fonte ? '<div class="cdoc-nota"><b>Fonte:</b> ' + b(Y.fonte) + '</div>' : ''));
}
var $ = w.conclusao;
if ($) {
z.secao($.titulo, '<div class="cdoc-texto">' + this._txt($.texto, "campo vazio") + '</div>' +
'<div class="cdoc-assin">' + ($.assinaturas || []).map(function (da) {
return '<div><div class="l"></div>' + b(da.nome || "—") + '<br><span style="color:#6b7b8a">' +
b(da.papel) + (da.registro ? " · " + b(da.registro) : "") + '</span></div>';
}).join("") + '</div>');
}
var aa = r.verificacao || [];
var ba = 0;
var ca = aa.map(function (da) {
var ea = (da.ok == null) || (R && /foto/i.test(String(da.item || "")));
if (ea) ba++;
return '<tr><td class="c">' +
(ea ? '<span class="cdoc-vago">—</span>'
: (da.ok ? '<span class="cdoc-ok">☑</span>' : '<span class="cdoc-nao">☐</span>')) + '</td>' +
'<td>' + b(da.item) + '</td>' +
'<td>' + b(ea ? "não apurado" : da.apurado) + '</td>' +
'<td>' + b(ea ? "não avaliada — esta versão do relatório não apura o registro fotográfico, então não há o que aprovar nem reprovar" : da.motivo) + '</td></tr>';
}).join("");
z.secao("Ficha de verificação do relatório",
'<table class="cdoc-tbl"><thead><tr><th style="width:16mm">Consta</th><th>Peça exigida</th>' +
'<th style="width:60mm">Apurado</th><th>Motivo, quando falta</th></tr></thead><tbody>' +
ca + '</tbody></table>' +
'<div class="cdoc-nota">⚠ <b>Contar não é conferir:</b> a coluna <b>Apurado</b> traz o <b>número</b> ' +
'(“N de M dias com diário”), nunca um “ok” genérico — quem lê decide se o buraco importa.</div>' +
(ba ? '<div class="cdoc-nota"><b>—</b> na coluna <b>Consta</b> é <b>não avaliada</b>: ' +
ba + ' item(ns) desta ficha não foram apurados por este relatório. Não avaliada não é reprovada — ' +
'o documento não afirma o que não verificou.</div>' : '') +
this._avisos(r.avisos, "Avisos deste relatório", r.publico) +
this._foraDaConta(r.foraDaConta, 12, r.publico));
return z.html();
},
gerarLookahead: function (r, s) {
s = s || {};
var t = this;
if (!r || r.ok !== true) {
return this._docErro("Lookahead — plano de médio prazo",
(r && r.erro) || "o lookahead não foi montado pelo motor.",
{ papel: s.papel || "a4-paisagem", obra: s.obra, empresa: s.empresa, emissao: s.emissao });
}
var u = this.papel(s.papel || "a4-paisagem");
var v = (r.obra && r.obra.nome) || s.obra || "";
var w = r.referencia || null;
var x = [["Obra", v || "—"],
["Referência", this._dISO((w && w.data) || r.hoje) +
(w && w.fonte === "corte do avanço" ? " (corte do avanço lançado)" : "")],
["Horizonte", r.semanas.length + " semana(s)"],
["Tarefas", String(r.totais ? r.totais.tarefasNoHorizonte : 0)]];
var y = this.documento({ papel: u.id, titulo: s.titulo || "Lookahead — plano de médio prazo",
subtitulo: v, kicker: "QUADRO DO CANTEIRO", meta: x, obra: v, empresa: s.empresa,
nivel: r.publico ? r.publico.rotulo : "",
capa: s.capa === true, indice: s.indice === true, emissao: s.emissao });
var z = this._pode(r.publico, "restricoes");
r.semanas.forEach(function (D) {
var E = '<div class="cdoc-kpis"><div class="cdoc-kpi"><span>Tarefas na semana</span><b>' + D.nTarefas +
'</b><i>' + b(D.periodo || "") + '</i></div>' +
'<div class="cdoc-kpi"><span>Comprometidas</span><b>' + D.nComprometidas +
'</b><i>' + (z ? 'só tarefa sem restrição aberta pode ser comprometida'
: 'tarefas assumidas para a semana') + '</i></div>' +
(z
? '<div class="cdoc-kpi"><span>Travadas</span><b>' + D.nTravadas +
'</b><i>têm restrição em aberto — precisam ser liberadas antes</i></div>'
: '<div class="cdoc-kpi"><span>Em preparação</span><b>' + D.nTravadas +
'</b><i>ainda não assumidas para esta semana</i></div>') + '</div>';
var F = D.tarefas.length
? '<table class="cdoc-tbl"><thead><tr><th style="width:16mm">Comprom.</th><th>Tarefa</th>' +
'<th style="width:34mm">Frente</th><th style="width:34mm">Responsável</th>' +
'<th style="width:20mm">Situação</th>' +
(z ? '<th>Restrições em aberto (o que liberar antes)</th>' : '<th style="width:26mm">Liberada</th>') +
'</tr></thead><tbody>' +
D.tarefas.map(function (H) {
var I = H.comprometida ? '<span class="cdoc-ok">☑</span>' : '☐';
var J = "";
if (z) {
J = H.restricoes.length
? H.restricoes.map(function (K) {
return '☐ ' + b(K.tipo) + (K.descricao ? " — " + b(K.descricao) : "") +
(K.responsavel ? " · " + b(K.responsavel) : ' · <span class="cdoc-vago">sem responsável</span>') +
(K.prazo ? " · até " + t._dISO(K.prazo) + (K.vencida ? ' <span class="cdoc-nao">VENCIDA</span>' : "")
: ' · <span class="cdoc-vago">sem prazo</span>');
}).join("<br>")
: '<span class="cdoc-vazio">sem restrição</span>';
} else {
J = H.podeComprometer ? '<span class="cdoc-ok">sim</span>' : '<span class="cdoc-nao">não</span>';
}
return '<tr><td class="c">' + I +
(H.conflito && z ? '<i><span class="cdoc-nao">conflito</span></i>' : '') + '</td>' +
'<td>' + b(H.titulo) + (H.etapa ? '<i>' + b(H.etapa) + '</i>' : '') + '</td>' +
'<td>' + b(H.frente || "—") + '</td><td>' + b(H.responsavel || "—") + '</td>' +
'<td>' + b(H.status) + '</td><td>' + J + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">Nenhuma tarefa planejada para esta semana.</div>';
var G = D.tarefasSemPreco || [];
if (G.length) {
F += '<div class="cdoc-nota" style="margin-top:6px"><b>Tarefas sem preço nesta semana (T)</b> — ' +
'prazo sem serviço no orçamento: é por elas que o canteiro para, e elas não se comprometem aqui.</div>' +
'<table class="cdoc-tbl"><thead><tr><th style="width:14mm">Nº</th><th>Tarefa</th>' +
'<th style="width:34mm">Responsável</th><th style="width:24mm">Início</th><th style="width:24mm">Fim</th>' +
'<th style="width:26mm">Na semana</th></tr></thead><tbody>' +
G.map(function (H) {
return '<tr><td class="r">' + b(H.numero) + '</td>' +
'<td>' + b(H.nome) + (H.marco ? ' ◆' : '') + '</td>' +
'<td>' + b(H.responsavel || "—") + '</td>' +
'<td>' + t._dISO(H.inicio) + '</td><td>' + t._dISO(H.fim) + '</td>' +
'<td>' + (H.atrasada ? '<span class="cdoc-nao">venceu e não terminou</span>'
: (H.venceNaSemana ? '<span class="cdoc-ok">vence nesta semana</span>' : 'em andamento')) + '</td></tr>';
}).join("") + '</tbody></table>';
}
y.tabela(D.rotulo + " — " + (D.periodo || D.chave), F, u.utilA - 62,
{ antes: E, custos: t._custoTRs(F, 52, 3.1, 1.6) });
});
if (z) {
var A = r.aLiberar || [];
var B = A.length
? '<table class="cdoc-tbl"><thead><tr><th style="width:28mm">Liberar até</th><th style="width:30mm">Semana</th>' +
'<th>Tarefa</th><th style="width:26mm">Tipo</th><th>Restrição</th><th style="width:34mm">Responsável</th>' +
'<th style="width:24mm">Prazo</th></tr></thead><tbody>' +
A.map(function (D) {
return '<tr><td>' + t._dISO(D.liberarAte) + '</td><td>' + b(D.rotuloSemana) + '</td>' +
'<td>' + b(D.tarefa) + '</td><td>' + b(D.tipo) + '</td><td>' + b(D.descricao) + '</td>' +
'<td>' + (D.responsavel ? b(D.responsavel) : '<span class="cdoc-vago">sem dono</span>') + '</td>' +
'<td>' + (D.prazo ? (t._dISO(D.prazo) + (D.atrasadaParaASemana ? ' <span class="cdoc-nao">depois da semana</span>' : ''))
: '<span class="cdoc-vago">sem prazo</span>') + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">Nenhuma restrição em aberto no horizonte impresso.</div>';
y.tabela("O que precisa ser liberado antes", B, u.utilA - 36, {
custos: this._custoTRs(B, 48, 3.1, 1.6),
depois: '<div class="cdoc-nota">O método chama isto de <b>limpar o terreno</b>: a tarefa só é comprometida ' +
'quando a restrição dela foi removida. Restrição <b>sem dono</b> ou <b>sem prazo</b> não se remove sozinha.</div>'
});
}
var C = "";
if (r.ppc) {
C += '<div class="cdoc-kpis"><div class="cdoc-kpi"><span>PPC da semana anterior</span><b>' +
(r.ppc.valor == null ? '<span class="cdoc-vazio">—</span>' : b(this._n1(r.ppc.valor)) + '<span style="font-size:9pt">%</span>') +
'</b><i>' + r.ppc.feitas + ' de ' + r.ppc.comprometidas + ' comprometidas · semana ' + b(r.ppc.semana) + '</i></div>' +
'<div class="cdoc-kpi"><span>Não cumpridas</span><b>' + r.ppc.naofeitas + '</b><i>' + r.ppc.pendentes + ' ainda pendentes</i></div>' +
(z ? '<div class="cdoc-kpi"><span>Conflitos no plano</span><b>' + (r.totais ? r.totais.conflitos : 0) +
'</b><i>comprometidas com restrição aberta — saem NÃO comprometidas no papel</i></div>' : '') + '</div>';
if (r.ppc.valor == null) C += '<div class="cdoc-nota">A semana anterior não teve tarefa comprometida: o PPC fica <b>em branco</b>, nunca em 0%.</div>';
}
if (r.causas && this._pode(r.publico, "causasPPC")) {
C += '<h3 style="font-size:9.5pt;color:#0f2740;margin:9px 0 4px">Causas de não cumprimento (Pareto)</h3>' +
'<table class="cdoc-tbl"><thead><tr><th>Causa</th><th class="r" style="width:20mm">Ocorrências</th>' +
'<th class="r" style="width:20mm">%</th></tr></thead><tbody>' +
r.causas.linhas.map(function (D) {
return '<tr><td>' + b(D.causa) + '</td><td class="r">' + D.n + '</td><td class="r">' + b(t._n1(D.pct)) + '%</td></tr>';
}).join("") + '</tbody></table>';
}
C += this._avisos(r.avisos, "Avisos deste quadro", r.publico) + this._foraDaConta(r.foraDaConta, 8, r.publico);
y.secao("PPC, causas e avisos", C);
return y.html();
},
gerarResumoExecutivo: function (r, s) {
s = s || {};
var t = this;
if (!r || r.ok !== true) {
return this._docErro("Resumo executivo da obra",
(r && r.erro) || "o resumo executivo não foi montado pelo motor.",
{ papel: s.papel || "a4-retrato", obra: s.obra, empresa: s.empresa, emissao: s.emissao });
}
var u = this.papel(s.papel || "a4-retrato");
var v = (r.obra && r.obra.nome) || s.obra || "";
var w = this.documento({ papel: u.id, titulo: s.titulo || "Resumo executivo da obra", subtitulo: v,
meta: [["Obra", v || "—"], ["Data de corte", this._dISO(r.dataCorte)],
["Situação", r.situacao ? r.situacao.texto : "não apurada"]],
obra: v, empresa: s.empresa, nivel: r.publico ? r.publico.rotulo : "",
capa: s.capa === true, indice: s.indice === true, emissao: s.emissao });
var x = '<div class="cdoc-kpis">' + (r.kpis || []).map(function (z) { return t._kpi(z); }).join("") + '</div>';
var y = r.prazo || {};
x += '<h3 style="font-size:9.5pt;color:#0f2740;margin:8px 0 4px">Prazo</h3>' +
'<table class="cdoc-tbl"><tbody>' +
'<tr><td style="width:46mm">Início</td><td>' + this._dISO(y.inicio) +
(y.fonteInicio ? ' <i style="display:inline">(' + b(y.fonteInicio) + ')</i>' : '') + '</td></tr>' +
'<tr><td>Término previsto (plano atual)</td><td>' + this._dISO(y.terminoPrevisto) + '</td></tr>' +
'<tr><td>Término da linha de base</td><td>' + (y.terminoBase ? this._dISO(y.terminoBase)
: '<span class="cdoc-vago">a obra não tem linha de base congelada</span>') + '</td></tr>' +
'<tr><td>Desvio de término</td><td>' + (y.desvioDias == null ? '<span class="cdoc-vazio">—</span>'
: (b(String(y.desvioDias)) + " " + b(y.unidadeDesvio || "dias"))) + '</td></tr>' +
(y.caminhoCritico && this._pode(r.publico, "caminhoCritico")
? '<tr><td>Caminho crítico</td><td>' + y.caminhoCritico.etapas + ' de ' + y.caminhoCritico.de + ' etapas sem folga</td></tr>' : '') +
(y.folgaMinimaDias != null && this._pode(r.publico, "folga")
? '<tr><td>Menor folga fora do caminho crítico</td><td>' + b(String(y.folgaMinimaDias)) + ' dias úteis</td></tr>' : '') +
'</tbody></table>';
if (r.tendencia) {
x += '<div class="cdoc-nota"><b>Tendência (projeção, não medição):</b> ritmo de ' +
b(this._n2(r.tendencia.ritmoPPmes)) + ' p.p./mês nos últimos ' + r.tendencia.mesesDaBase +
' mês(es) medido(s) — último medido ' + b(this._n1(r.tendencia.ultimoMedido)) + '% em ' +
b(r.tendencia.ultimoMesMedido || "—") +
(r.tendencia.faltaPP == null ? '. ' : ', faltando ' + b(this._n1(r.tendencia.faltaPP)) + ' p.p. ') +
(r.tendencia.mesesParaConcluir == null
? (r.tendencia.foraDoHorizonte
? 'Nesse ritmo o término <b>não cai dentro de um horizonte útil</b> (o plano ainda tem ' +
(r.tendencia.mesesRestantesDoPlano == null ? '—' : r.tendencia.mesesRestantesDoPlano) +
' mês(es)): a folha não projeta data.'
: 'Com esse ritmo não se projeta término.')
: 'Nesse ritmo faltariam <b>' + r.tendencia.mesesParaConcluir + ' mês(es)</b>.') +
' ⚠ é projeção rotulada: nunca entra somada ao acumulado real.</div>';
}
if ((r.marcos || []).length) {
x += '<h3 style="font-size:9.5pt;color:#0f2740;margin:8px 0 4px">Marcos</h3>' +
'<table class="cdoc-tbl"><thead><tr><th class="r" style="width:12mm">Nº</th><th>Marco</th>' +
'<th style="width:26mm">Previsto</th></tr></thead><tbody>' +
r.marcos.slice(0, 6).map(function (z) {
return '<tr><td class="r">' + b(z.numero) + '</td><td>' + b(z.nome) + '</td><td>' + t._dISO(z.previsto) + '</td></tr>';
}).join("") + '</tbody></table>';
}
x += '<h3 style="font-size:9.5pt;color:#0f2740;margin:8px 0 4px">Pontos de atenção</h3>';
x += (r.atencao || []).length
? '<table class="cdoc-tbl"><thead><tr><th style="width:34mm">Origem</th><th>O quê</th><th>Leitura</th>' +
'</tr></thead><tbody>' + r.atencao.map(function (z) {
return '<tr><td>' + b(z.origem) + '</td><td>' + (z.numero ? b(z.numero) + " " : "") + b(z.titulo) + '</td>' +
'<td>' + b(z.detalhe) + (z.responsavel ? ' · ' + b(z.responsavel) : '') + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">O painel e o Last Planner não apontaram ponto de atenção. ' +
'Pontos não se inventam para fechar uma lista.</div>';
x += '<h3 style="font-size:9.5pt;color:#0f2740;margin:8px 0 4px">Decisões pedidas</h3>' +
'<div class="cdoc-texto">' + this._txt(s.decisoes, "a preencher pelo responsável antes da reunião") + '</div>' +
'<div class="cdoc-nota"><b>Data de corte:</b> ' + this._dISO(r.dataCorte) +
this._corte(r.fonteCorte, r.fonteCorteRotulo) + '. ' +
'⚠ Cada percentual acima traz a <b>régua</b> que o respondeu — são três perguntas diferentes.' +
(r.vaLancado ? ' <b>' + b(r.vaLancado.texto) + '</b> — ' + b(r.vaLancado.nos) +
' tarefa(s) com avanço lançado no planejamento entraram no valor agregado e no IDP.' : '') + '</div>' +
this._avisos(r.avisos, "Avisos do painel", r.publico) + this._foraDaConta(r.foraDaConta, 6, r.publico);
w.secao("Situação da obra", x);
return w.html();
},
LARG_MIN_CRONOGRAMA_MM: 260,
NIVEL_VEDADO_NO_CRONOGRAMA: { "FISCALIZAÇÃO": "fiscalizacao", "CLIENTE / CONTRATANTE": "cliente" },
gerarPaginado: function (r, s, t) {
t = t || {};
var u = this;
var v = this.papel(t.papel || "a4-paisagem");
if (v.utilL < this.LARG_MIN_CRONOGRAMA_MM) {
return this._docErro("Cronograma da Obra",
"este cronograma não cabe em " + v.nome + ": a tabela de etapas precisa de pelo menos " +
this.LARG_MIN_CRONOGRAMA_MM + " mm de largura útil e esta folha tem " + v.utilL +
" mm. As colunas Data limite, Valor e Peso sairiam decepadas pela borda, sem aviso. " +
"Use A4 paisagem, A3 paisagem ou A3 retrato.",
{ papel: "a4-paisagem", obra: (r && r.obra && r.obra.nome) || "", empresa: t.empresa, emissao: t.emissao });
}
var w = this.NIVEL_VEDADO_NO_CRONOGRAMA[String(t.nivel == null ? "" : t.nivel)];
if (w) {
return this._docErro("Cronograma da Obra",
"este documento imprime caminho crítico, folga e data limite, e o nível “" + String(t.nivel) +
"” não admite esses campos nos documentos desta frente — carimbá-lo aqui seria o mesmo pacote " +
"dizendo duas coisas contrárias ao contratante. Emita-o sem esse carimbo (ou como USO INTERNO / " +
"QUADRO DO CANTEIRO), ou emita o Cronograma Físico-Financeiro, que é o documento feito para este público.",
{ papel: v.id, obra: (r && r.obra && r.obra.nome) || "", empresa: t.empresa, emissao: t.emissao });
}
var x = {}, y;
for (y in t) { if (Object.prototype.hasOwnProperty.call(t, y)) x[y] = t[y]; }
if (x.larguraMM == null) x.larguraMM = v.utilL;
if (x.alturaMM == null) x.alturaMM = v.utilA - 46;
var z = this.gerarHTML(r, s, x);
var A = z.indexOf('<div class="rel-doc cron-doc">');
if (A < 0) return z;
var B = z.slice(0, A);
var C = z.slice(A + '<div class="rel-doc cron-doc">'.length, z.lastIndexOf("</div>"));
var D = this.papel(t.papel || "a4-paisagem");
var E = this._blocosTopo(C);
var F = [], G = { titulo: "Resumo do cronograma", blocos: [] };
E.forEach(function (K) {
if (K.indexOf('<h2 class="rel-tit">') === 0) {
if (G.blocos.length) F.push(G);
G = { titulo: K.replace(/<[^>]+>/g, ""), blocos: [] };
return;
}
if (K.indexOf('<div class="wm">') === 0) return;
G.blocos.push(K);
});
if (G.blocos.length) F.push(G);
var H = this.documento({ papel: D.id,
titulo: t.titulo || (r && r._planoDaObra ? "Plano de execução da obra" : "Cronograma da Obra"),
subtitulo: (r && r.nome) || "", kicker: "CRONOGRAMA",
meta: [["Nº", (r && r.numero) || "—"], ["Cliente", (r && r.cliente && r.cliente.nome) || "—"],
["Obra", (r && r.obra && r.obra.nome) || "—"],
["Prazo", (s && s.totalDias ? s.totalDias + " dias úteis" : "—")]],
obra: (r && r.obra && r.obra.nome) || "", empresa: t.empresa, nivel: t.nivel,
capa: t.capa, indice: t.indice, emissao: t.emissao });
function I(K) { return '<div class="rel-doc cron-doc">' + K + '</div>'; }
function J(K) {
if (K.indexOf('<svg class="gantt') !== 0) return K;
var L = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(K);
if (!L || !(+L[1] > 0)) return K;
var M = Math.min(D.utilL, Math.floor((D.utilA - 46) / (+L[2] / +L[1])));
return '<div class="cron-gpag" style="max-width:' + M + 'mm;margin:0 auto">' + K + '</div>';
}
F.forEach(function (K) {
K.blocos = K.blocos.map(J);
var L = [], M = [];
K.blocos.forEach(function (U) {
if (U.indexOf('class="cron-gpag') > -1 && U.indexOf("<div") === 0) L.push(U); else M.push(U);
});
if (L.length) {
L.forEach(function (U, V) {
var W = K.titulo + (L.length > 1 ? " (folha " + (V + 1) + " de " + L.length + ")" : "");
var X = I(U + (V === L.length - 1 ? M.join("") : ""));
if (V === 0) H.secao(W, X); else H.continua(W, X);
});
return;
}
var N = null, O = [], P = [];
M.forEach(function (U) {
if (N === null && U.indexOf("<table") === 0) { N = U; return; }
(N === null ? O : P).push(U);
});
if (N) {
var Q = u._custoTRs(N, 15, 5.3, 4.2);
var R = D.utilA - 56 - u._alturaBlocosMM(P, D.utilL);
var S = R - u._alturaBlocosMM(O, D.utilL);
var T = u._fatiar(N, R, Q, S);
T.forEach(function (U, V) {
var W = I((V === 0 ? O.join("") : "") + U + (V === T.length - 1 ? P.join("") : ""));
if (V === 0) H.secao(K.titulo, W);
else H.continua(K.titulo + " (continuação " + (V + 1) + " de " + T.length + ")", W);
});
return;
}
H.secao(K.titulo, I(K.blocos.join("")));
});
return B + H.html();
},
gerarComparativoBases: function (r, s) {
s = s || {};
var t = this;
if (!r || r.ok !== true) {
return this._docErro("Comparativo de linhas de base",
(r && r.erro) || "o comparativo não foi montado pelo motor.",
{ papel: s.papel || "a3-paisagem", obra: s.obra, empresa: s.empresa, emissao: s.emissao });
}
var u = this.papel(s.papel || "a3-paisagem");
var v = (r.obra && r.obra.nome) || s.obra || "";
var w = r.totais || {};
var x = this.documento({ papel: u.id, titulo: s.titulo || "Comparativo de linhas de base",
subtitulo: v, kicker: "PLEITO DE PRAZO",
meta: [["Obra", v || "—"], ["Referência", w.referencia || "—"],
["Comparada com", w.ultima || "—"],
["Δ prazo", (w.difPrazoDU == null ? "—" : (w.difPrazoDU > 0 ? "+" : "") + w.difPrazoDU + " dias úteis")]],
obra: v, empresa: s.empresa, nivel: r.publico ? r.publico.rotulo : "",
capa: s.capa === true, indice: s.indice === true, emissao: s.emissao });
var y = r.colunas || [];
var z = '<table class="cdoc-tbl"><thead><tr><th style="width:34mm">Versão</th>' +
'<th style="width:26mm">Início</th><th class="r" style="width:24mm">Prazo</th>' +
'<th style="width:28mm">Término</th><th style="width:30mm">Congelada em</th><th>Motivo</th>' +
'</tr></thead><tbody>' +
y.map(function (F) {
return '<tr><td><b>' + b(F.rotulo) + '</b></td>' +
'<td>' + t._dISO(F.inicio) + '</td>' +
'<td class="r">' + b(String(F.prazoDU)) + ' d.ú.</td>' +
'<td>' + t._dISO(F.termino) + '</td>' +
'<td>' + (F.criadaEm ? t._dISO(F.criadaEm) + (F.por ? ' · ' + b(F.por) : '') : '<span class="cdoc-vazio">—</span>') + '</td>' +
'<td>' + b(F.motivo || "") + '</td></tr>';
}).join("") + '</tbody></table>';
var A = '<div class="cdoc-kpis">' +
'<div class="cdoc-kpi"><span>Prazo</span><b>' + b(String(w.prazoDU ? w.prazoDU[0] : "—")) + ' → ' +
b(String(w.prazoDU ? w.prazoDU[1] : "—")) + '</b><i>dias úteis de obra · ' +
(w.difPrazoDU == null ? "—" : (w.difPrazoDU > 0 ? "+" : "") + w.difPrazoDU) + '</i></div>' +
'<div class="cdoc-kpi"><span>Término</span><b>' + this._dISO(w.termino ? w.termino[0] : null) + ' → ' +
this._dISO(w.termino ? w.termino[1] : null) + '</b><i>' +
(w.difTerminoDiasCorridos == null ? "sem comparação" : (w.difTerminoDiasCorridos > 0 ? "+" : "") + w.difTerminoDiasCorridos + " dia(s) corrido(s)") +
'</i></div>' +
'<div class="cdoc-kpi"><span>Linhas que mudaram</span><b>' + b(String(w.movidas == null ? "—" : w.movidas)) +
'</b><i>de ' + b(String(w.linhas == null ? "—" : w.linhas)) + ' · ' + b(String(w.entraram || 0)) + ' entraram, ' +
b(String(w.sairam || 0)) + ' saíram</i></div></div>';
x.secao("Versões comparadas", A + z +
'<div class="cdoc-nota"><b>Término = último dia trabalhado</b>, como no MS Project. ' +
'<b>Fonte:</b> ' + b(w.fonte || "") + '.</div>');
var B = r.linhas || [];
var C = B.length
? '<table class="cdoc-tbl"><thead><tr><th class="r" style="width:16mm">Nº</th><th>Etapa / subetapa</th>' +
y.map(function (F) { return '<th style="width:36mm">' + b(F.rotulo) + '</th>'; }).join("") +
'<th class="r" style="width:22mm">Δ fim</th></tr></thead><tbody>' +
B.map(function (F) {
return '<tr' + (F.moveu ? ' class="cdoc-mov"' : '') + '><td class="r">' + b(F.numero) + '</td>' +
'<td>' + b(F.nome) + (F.naReferencia ? '' : ' <span class="cdoc-ok">nova</span>') +
(F.naUltima ? '' : ' <span class="cdoc-nao">saiu</span>') + '</td>' +
y.map(function (G) {
var H = F.janelas ? F.janelas[G.id] : null;
return '<td>' + (H ? t._dISO(H.inicio) + ' – ' + t._dISO(H.fim) : '<span class="cdoc-vazio">—</span>') + '</td>';
}).join("") +
'<td class="r">' + (F.difFimDias == null ? '<span class="cdoc-vazio">—</span>'
: (F.difFimDias > 0 ? '+' : '') + b(String(F.difFimDias)) + ' d') + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">Nenhuma etapa guardada nas versões comparadas.</div>';
x.tabela("Janela de cada etapa em cada versão", C, u.utilA - 70,
{ custos: this._custoTRs(C, 40, 3.4, 1.8),
depois: '<div class="cdoc-nota">A coluna <b>Δ fim</b> compara o término da linha na <b>' +
b(w.referencia || "referência") + '</b> com o da <b>' + b(w.ultima || "última") + '</b>, em dias corridos. ' +
'Linha destacada é a que mudou de janela.</div>' });
var D = r.prazoContratual;
if (D) {
var E = (D.aditivos || []).length
? '<table class="cdoc-tbl"><thead><tr><th style="width:26mm">Aditivo</th><th style="width:26mm">Data</th>' +
'<th class="r" style="width:26mm">Prazo</th><th>Objeto</th></tr></thead><tbody>' +
D.aditivos.map(function (F) {
return '<tr><td>' + b(F.numero || "—") + '</td><td>' + t._dISO(F.data) + '</td>' +
'<td class="r">' + b(String(F.prazoDias || 0)) + ' dias</td><td>' + b(F.objeto || "") + '</td></tr>';
}).join("") + '</tbody></table>'
: '<div class="cdoc-nota">Nenhum termo aditivo de prazo cadastrado nesta obra.</div>';
x.secao("Prazo contratual e aditivos",
'<div class="cdoc-kpis"><div class="cdoc-kpi"><span>Contrato</span><b>' + b(D.numero || "—") +
'</b><i>' + b(String(D.prazoDias || 0)) + ' dias de prazo</i></div>' +
'<div class="cdoc-kpi"><span>Aditivos de prazo</span><b>' + b(String(D.somaAditivosDias || 0)) +
'</b><i>' + (D.aditivos || []).length + ' termo(s)</i></div>' +
'<div class="cdoc-kpi"><span>Prazo com aditivos</span><b>' + b(String(D.prazoComAditivos || 0)) +
'</b><i>unidade ' + b(D.unidade || "não declarada") + '</i></div></div>' + E +
'<div class="cdoc-aviso">⚠ ' + b(D.avisoUnidade) + '</div>' +
'<div class="cdoc-nota"><b>Fonte:</b> ' + b(D.fonte || "") + '.</div>');
}
x.secao("Avisos", this._avisos(r.avisos, "Avisos do comparativo", r.publico) +
this._foraDaConta(r.foraDaConta, 8, r.publico));
return '<style>.cdoc-doc tr.cdoc-mov td{background:#fdf6ec}</style>' + x.html();
},
gerarDocumento: function (r, s, t) {
var u = String(r == null ? "" : r);
if (u === "fisico-financeiro") return this.gerarFisicoFinanceiro(s, t);
if (u === "relatorio-mensal") return this.gerarRelatorioMensal(s, t);
if (u === "lookahead") return this.gerarLookahead(s, t);
if (u === "resumo-executivo") return this.gerarResumoExecutivo(s, t);
if (u === "comparativo-bases") return this.gerarComparativoBases(s, t);
return this._docErro("Documento do cronograma",
'tipo de documento desconhecido: “' + u + '”. Os tipos são: fisico-financeiro, relatorio-mensal, lookahead, resumo-executivo e comparativo-bases.', t);
}
};
a.CronoPDF = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : this);
