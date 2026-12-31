/*RA:556e4da6b819185c3095070f8b37e761:ef3c3c1c23d32ec2ce7860adae268a49*/
(function (a) {
"use strict";
function b(l) {
if (typeof l === "number") return isFinite(l) ? l : 0;
if (l == null) return 0;
var m = String(l).trim();
if (!m) return 0;
m = m.replace(/[^0-9.,\-]/g, "");
if (!m) return 0;
var n = m.indexOf(",") > -1, o = m.indexOf(".") > -1;
if (n && o) {
if (m.lastIndexOf(",") > m.lastIndexOf(".")) m = m.replace(/\./g, "").replace(",", ".");
else m = m.replace(/,/g, "");
} else if (n) {
m = (m.match(/,/g) || []).length > 1 ? m.replace(/,/g, "") : m.replace(",", ".");
} else if (o && (m.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(m)) m = m.replace(/\./g, "");
else { var p = m.lastIndexOf("."); m = m.slice(0, p).replace(/\./g, "") + "." + m.slice(p + 1); }
} else if (o && /^-?\d{1,3}(\.\d{3})+$/.test(m) && !/^-?0\./.test(m)) {
m = m.replace(/\./g, "");
}
var q = parseFloat(m);
return isFinite(q) ? q : 0;
}
function c(l) { return String(l == null ? "" : l).trim(); }
function d(l) {
var m = (Math.round(b(l) * 100) / 100).toFixed(2).split(".");
return "R$ " + m[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + m[1];
}
function e(l) {
var m = new Date(c(l) + "T12:00:00Z");
if (isNaN(m.getTime())) return "";
var n = m.getUTCDay();
var o = n === 0 ? 6 : n - 1;
m.setUTCDate(m.getUTCDate() - o);
return m.toISOString().slice(0, 10);
}
function f(l, m) {
var n = new Date(c(l) + "T12:00:00Z"), o = new Date(c(m) + "T12:00:00Z");
if (isNaN(n.getTime()) || isNaN(o.getTime())) return 0;
return Math.round((o - n) / 86400000);
}
function g(l) {
var m = l && l.status;
if (typeof FinStatus !== "undefined" && FinStatus && FinStatus.norm) return FinStatus.norm(m) === "cancelado";
return String(m == null ? "" : m).trim().toLowerCase() === "cancelado";
}
function h(l, m, n) {
var o = { verificado: typeof n === "function", total: 0, valor: 0, liquido: 0, itens: [] };
if (!o.verificado) return o;
var p = m || [];
var q = {};
p.forEach(function (v) { if (v && v.estornoDe) q[c(v.estornoDe)] = 1; });
var r = {}, s = {}, t = 0;
p.forEach(function (v) {
if (!v || c(v.tipo) !== "receita") return;
if (c(v.docTipo)) return;
if (v.estornoDe || v.retencaoDe) return;
if (v.id != null && q[c(v.id)]) return;
if (g(v)) return;
r[c(v.obraId)] = 1;
s[c(v.obraId)] = (s[c(v.obraId)] || 0) + 1;
t++;
});
function u(v) { return t - (s[c(v)] || 0); }
(l || []).forEach(function (v) {
if (!v || c(v.status) !== "paga") return;
if (n(v)) return;
if (r[c(v.obraId)]) return;
var w = b(v.valor);
if (!(w > 0)) return;
var x = w * (1 - b(v.retencao) / 100);
o.total++; o.valor += w; o.liquido += x;
o.itens.push({ id: v.id, numero: c(v.numero), obraId: c(v.obraId),
valor: w, liquido: x, dataPgto: c(v.dataPgto).slice(0, 10),
semCarimboForaDaObra: u(v.obraId) });
});
o.semCarimboForaDaObra = o.itens.reduce(function (v, w) { return Math.max(v, w.semCarimboForaDaObra); }, 0);
return o;
}
function i(l, m) {
l = l || {}; var n = m || {};
var o = c(l.hoje) || "";
var p = typeof n.diasMedicao === "number" ? n.diasMedicao : 15;
var q = l.financeiro || [];
var r = l.obras || [];
var s = {};
r.forEach(function (x) { if (x && x.id) s[x.id] = x.nome || ""; });
var t = [];
var u = o ? e(o) : "";
var v = {};
(l.fsLancamentos || []).forEach(function (x) {
if (!x) return;
var y = c(x.semana), z = c(x.obraId);
if (!y || !z) return;
if (u && y >= u) return;
var A = y + "|" + z;
if (!v[A]) v[A] = { semana: y, obraId: z, total: 0, n: 0 };
v[A].total += b(x.valor) + b(x.he) +
["seg", "ter", "qua", "qui", "sex", "sab", "dom"].reduce(function (B, C) {
return B + b(x.dias && x.dias[C]);
}, 0);
v[A].n++;
});
Object.keys(v).forEach(function (x) {
var y = v[x];
if (y.total <= 0) return;
var z = "[Folha semanal " + y.semana + "]";
var A = q.some(function (B) {
return B && c(B.obraId) === y.obraId && c(B.desc).indexOf(z) === 0;
});
if (A) return;
t.push({
tipo: "folha-nao-lancada", gravidade: 3,
titulo: "Semana de folha fechada e não lançada",
detalhe: "Semana de " + y.semana + " · " + y.n + " lançamento(s)"
+ (s[y.obraId] ? " · " + s[y.obraId] : ""),
porque: "Esse custo de mão de obra não está na obra — a margem dela aparece maior do que é.",
valor: y.total, obraId: y.obraId, view: "folhasemanal",
acao: "Abra a Folha Semanal nessa semana e use “Lançar no Financeiro”."
});
});
(l.producaoMed || []).forEach(function (x) {
if (!x || x.cancelada) return;
if (c(x.status) !== "aprovado" && c(x.status) !== "aprovada") return;
if (c(x.fsLancamentoId)) return;
var y = b(x.total);
if (y <= 0) return;
t.push({
tipo: "producao-sem-folha", gravidade: 3,
titulo: "Produção aprovada que não foi para a folha",
detalhe: "Boletim de " + c(x.de) + " a " + c(x.ate)
+ (s[x.obraId] ? " · " + s[x.obraId] : ""),
porque: "O serviço foi conferido e aprovado, mas ninguém mandou pagar — e o custo não entrou na obra.",
valor: y, obraId: x.obraId, view: "producao",
acao: "Abra Produção, no boletim aprovado, e use “Mandar para a folha”."
});
});
(l.medicoes || []).forEach(function (x) {
if (!x) return;
var y = c(x.status);
if (y !== "aprovado" && y !== "aprovada") return;
if (c(x.dataPgto)) return;
var z = b(x.valor);
if (z <= 0) return;
var A = c(x.aprovadoEm) || c(x.periodoFim) || c(x.criadoEm).slice(0, 10);
var B = o && A ? f(A, o) : 0;
if (B < p) return;
t.push({
tipo: "medicao-sem-recebimento", gravidade: 2,
titulo: "Medição aprovada há " + B + " dias e não recebida",
detalhe: "Medição " + (c(x.numero) || "—")
+ (s[x.obraId] ? " · " + s[x.obraId] : ""),
porque: "Você aprovou e o recebimento não foi registrado. Não entra no caixa nem alerta de atraso.",
valor: z, obraId: x.obraId, view: "medicoes", docId: x.id || "",
acao: "Se o cliente pagou, marque a data de pagamento. Se não pagou, é cobrança em aberto."
});
});
var w = h(l.medicoes, q, l.receitaDoBoletim);
w.itens.forEach(function (x) {
var y = x.valor, z = x.liquido;
t.push({
tipo: "medicao-paga-sem-receita", gravidade: 3,
titulo: "Boletim marcado como pago sem receita encontrada no Financeiro",
detalhe: "Medição " + (x.numero || "—")
+ (s[x.obraId] ? " · " + s[x.obraId] : "")
+ (x.dataPgto ? " · pago em " + x.dataPgto.split("-").reverse().join("/") : "")
+ (Math.abs(y - z) > 0.005 ? " · valor líquido de retenção (bruto " + d(y) + ")" : ""),
porque: "O boletim diz que foi pago, mas não encontrei a receita dele no Financeiro: nenhuma com o carimbo do boletim, e nenhuma receita sem carimbo nesta obra."
+ (x.semCarimboForaDaObra > 0
? " Há " + x.semCarimboForaDaObra + " receita(s) sem carimbo sem obra ou de outra obra — se uma delas é este recebimento, o dinheiro já está no Recebido do Painel."
: ""),
valor: z, obraId: x.obraId, view: "medicoes",
acao: (x.semCarimboForaDaObra > 0
? "ANTES de registrar: no Financeiro, confira as " + x.semCarimboForaDaObra + " receita(s) sem carimbo sem obra ou de outra obra. Se uma delas é o recebimento deste boletim, ponha nela a obra certa e NÃO registre de novo — o aviso some. "
: "")
+ "Se o cliente pagou e a receita não está lá: abra a medição, volte o Status para Aprovada e use “Registrar pgto” — a receita entra com o carimbo do boletim, mas com a data de HOJE"
+ (x.dataPgto ? "; depois, no Financeiro, troque a data dela para " + x.dataPgto.split("-").reverse().join("/") + ", a do pagamento que o boletim registrava" : "")
+ ". Se não pagou, volte o Status para Aprovada: é cobrança em aberto."
});
});
(l.remunApur || []).forEach(function (x) {
if (!x) return;
if (c(x.estado) !== "aprovada") return;
var y = (x.fsLancamentos || []).length;
if (y) return;
var z = b(x.poteCent) / 100;
if (z <= 0) return;
var A = c(x.aprovadaEm).slice(0, 10);
if (o && A && f(A, o) < 3) return;
t.push({
tipo: "apuracao-sem-folha", gravidade: 3,
titulo: "Apuração aprovada que não foi para a folha",
detalhe: "Competência " + (c(x.competencia) || "—")
+ (s[x.obraId] ? " · " + s[x.obraId] : ""),
porque: "A gestão homologou o mês e ninguém mandou pagar. A metragem já conta como paga, então ela não volta sozinha na apuração seguinte.",
valor: z, obraId: x.obraId, view: "remunvar",
acao: "Abra Remuneração variável, no histórico, e use “Mandar para a Folha Semanal”."
});
});
t.sort(function (x, y) {
if (y.gravidade !== x.gravidade) return y.gravidade - x.gravidade;
return y.valor - x.valor;
});
return {
total: t.length,
valor: t.reduce(function (x, y) { return x + y.valor; }, 0),
custoQueFalta: t.filter(function (x) { return !j[x.tipo]; })
.reduce(function (x, y) { return x + y.valor; }, 0),
receitaQueFalta: t.filter(function (x) { return x.tipo === "medicao-sem-recebimento"; })
.reduce(function (x, y) { return x + y.valor; }, 0),
pagoSemReceita: t.filter(function (x) { return x.tipo === "medicao-paga-sem-receita"; })
.reduce(function (x, y) { return x + y.valor; }, 0),
itens: t
};
}
var j = { "medicao-sem-recebimento": 1, "medicao-paga-sem-receita": 1 };
var k = { achar: i, semanaDe: e, diasEntre: f, pagasSemReceita: h };
a.Reconciliacao = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
