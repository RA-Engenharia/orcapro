/*RA:b095a18b049b73022c8514393727a294:66fb6500184af822a7a010f68cd55657*/
(function (a) {
"use strict";
function b(m) {
if (typeof m === "number") return isFinite(m) ? m : 0;
if (m == null) return 0;
var n = String(m).trim();
if (!n) return 0;
n = n.replace(/[^0-9.,\-]/g, "");
if (!n) return 0;
var o = n.indexOf(",") > -1, p = n.indexOf(".") > -1;
if (o && p) {
if (n.lastIndexOf(",") > n.lastIndexOf(".")) n = n.replace(/\./g, "").replace(",", ".");
else n = n.replace(/,/g, "");
} else if (o) {
n = (n.match(/,/g) || []).length > 1 ? n.replace(/,/g, "") : n.replace(",", ".");
} else if (p && (n.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(n)) n = n.replace(/\./g, "");
else { var q = n.lastIndexOf("."); n = n.slice(0, q).replace(/\./g, "") + "." + n.slice(q + 1); }
} else if (p && /^-?\d{1,3}(\.\d{3})+$/.test(n) && !/^-?0\./.test(n)) {
n = n.replace(/\./g, "");
}
var r = parseFloat(n);
return isFinite(r) ? r : 0;
}
function c(m) { return String(m == null ? "" : m).trim(); }
function d(m) {
var n = c(m).toLowerCase();
if (n.normalize) n = n.normalize("NFD").replace(/[̀-ͯ]/g, "");
return n.replace(/\s+/g, " ");
}
function e(m) { return Math.round(m * 100) / 100; }
function f(m) {
if (!m) return "";
var n = d(m.unidade);
var o = c(m.refId);
if (o) return "r|" + d(m.origem) + "|" + o + "|" + n;
var p = c(m.numero) || c(m.codigo);
if (p) return "c|" + d(p) + "|" + n;
var q = d(m.descricao);
if (q) return "d|" + q + "|" + n;
return "";
}
function g(m, n) {
m = m || {}; var o = n || {};
var p = f(m.item);
var q = { qtd: 0, diarios: 0, porDiario: [], semChave: !p,
refeito: 0, diariosRefeito: 0, porDiarioRefeito: [] };
if (!p) return q;
var r = c(m.data);
var s = c(m.rdoId);
var t = o.estados && o.estados.length ? o.estados : null;
var u = 0, v = [];
var w = 0, x = [];
(m.rdos || []).forEach(function (y) {
if (!y) return;
if (m.obraId && c(y.obraId) !== c(m.obraId)) return;
if (s && c(y.id) === s) return;
var z = c(y.data);
if (r && z && z > r) return;
if (t) {
var A = c(y.estado) || c(y.status);
if (t.indexOf(A) < 0) return;
}
(y.atividadesItens || y.ativ || []).forEach(function (B) {
if (f(B) !== p) return;
var C = b(B.qtdExecutada);
if (!C) return;
if (c(B.situacao) === "retrabalho") {
w += C;
x.push({ rdoId: y.id, data: z, numero: y.numero || "", qtd: C });
return;
}
u += C;
v.push({ rdoId: y.id, data: z, numero: y.numero || "", qtd: C, estado: c(y.estado) });
});
});
v.sort(function (y, z) { return String(y.data).localeCompare(String(z.data)); });
return { qtd: e(u), diarios: v.length, porDiario: v, semChave: false,
refeito: e(w), diariosRefeito: x.length, porDiarioRefeito: x };
}
function h(m, n) {
m = m || {};
var o = m.item || {};
var p = g(m, n);
var q = b(o.qtdPrevista);
var r = c(o.situacao) === "retrabalho";
var s = r ? 0 : b(o.qtdExecutada);
var t = r ? b(o.qtdExecutada) : 0;
var u = e(p.qtd + s);
var v = q > 0 ? e(q - u) : 0;
function w(x) { return q > 0 ? Math.round((x / q) * 1000) / 10 : 0; }
return {
unidade: c(o.unidade),
previsto: e(q),
anterior: p.qtd,
hoje: e(s),
total: u,
saldo: v,
pctAnterior: w(p.qtd),
pctHoje: w(s),
pctTotal: w(u),
pctSaldo: q > 0 ? Math.round((v / q) * 1000) / 10 : 0,
temPrevisto: q > 0,
excedeu: q > 0 && u > q,
excedente: q > 0 && u > q ? e(u - q) : 0,
concluido: q > 0 && u >= q,
diarios: p.diarios,
porDiario: p.porDiario,
refeito: e((p.refeito || 0) + t),
refeitoHoje: e(t),
temRetrabalho: ((p.refeito || 0) + t) > 0,
semChave: p.semChave
};
}
function i(m, n, o) {
var p = b(m);
var q = b(n && n.previsto);
var r = b(n && n.anterior);
if (q <= 0) return { ok: false, motivo: "sem-previsto", qtd: 0 };
var s = e(q * p / 100);
if (o === "acumulado") {
var t = e(s - r);
if (t < 0) {
return { ok: false, motivo: "impossivel", qtd: 0, jaEm: q > 0 ? Math.round((r / q) * 1000) / 10 : 0 };
}
return { ok: true, qtd: t, alvoTotal: s };
}
return { ok: true, qtd: s, alvoTotal: e(r + s) };
}
function j(m, n) {
var o = b(n);
if (o <= 0) return 0;
return Math.round((b(m) / o) * 1000) / 10;
}
function k(m, n, o) {
var p = {};
(m || []).forEach(function (r) {
if (!r) return;
if (n && c(r.obraId) !== c(n)) return;
if (o && o.ate && c(r.data) && c(r.data) > o.ate) return;
(r.atividadesItens || r.ativ || []).forEach(function (s) {
var t = f(s);
if (!t) return;
if (!p[t]) {
p[t] = { chave: t, descricao: c(s.descricao), numero: c(s.numero),
unidade: c(s.unidade), previsto: 0, executado: 0, refeito: 0, lancamentos: 0 };
}
var u = p[t];
var v = b(s.qtdPrevista);
if (v > u.previsto) u.previsto = v;
var w = b(s.qtdExecutada);
if (w && c(s.situacao) === "retrabalho") { u.refeito = e((u.refeito || 0) + w); return; }
if (w) { u.executado = e(u.executado + w); u.lancamentos++; }
});
});
var q = Object.keys(p).map(function (r) {
var s = p[r];
s.saldo = s.previsto > 0 ? e(s.previsto - s.executado) : 0;
s.pct = s.previsto > 0 ? Math.round((s.executado / s.previsto) * 1000) / 10 : 0;
s.excedeu = s.previsto > 0 && s.executado > s.previsto;
return s;
});
q.sort(function (r, s) { return (r.numero || r.descricao).localeCompare(s.numero || s.descricao); });
return { itens: q, total: q.length };
}
var l = {
chaveServico: f,
anterior: g,
calcular: h,
qtdDePct: i,
pctDeQtd: j,
resumoObra: k
};
a.Avanco = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
