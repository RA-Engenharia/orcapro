/*RA:385021793121faf7df672c677a7223f4:0d811694d0f05e340b16ea136da124a8*/
(function (a) {
"use strict";
function b(n) {
if (typeof n === "number") return isFinite(n) ? n : 0;
if (n == null) return 0;
var o = String(n).trim();
if (!o) return 0;
o = o.replace(/[^0-9.,\-]/g, "");
if (!o) return 0;
var p = o.indexOf(",") > -1, q = o.indexOf(".") > -1;
if (p && q) {
if (o.lastIndexOf(",") > o.lastIndexOf(".")) o = o.replace(/\./g, "").replace(",", ".");
else o = o.replace(/,/g, "");
} else if (p) {
o = (o.match(/,/g) || []).length > 1 ? o.replace(/,/g, "") : o.replace(",", ".");
} else if (q && (o.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(o)) o = o.replace(/\./g, "");
else { var r = o.lastIndexOf("."); o = o.slice(0, r).replace(/\./g, "") + "." + o.slice(r + 1); }
} else if (q && /^-?\d{1,3}(\.\d{3})+$/.test(o) && !/^-?0\./.test(o)) {
o = o.replace(/\./g, "");
}
var s = parseFloat(o);
return isFinite(s) ? s : 0;
}
function c(n) { return String(n == null ? "" : n).replace(/\s+/g, " ").trim(); }
function d(n) { return Math.round((b(n) + Number.EPSILON) * 100) / 100; }
function e(n) {
if (!n) return 0;
return d(b(n.qtd) * b(n.valorUnitario));
}
function f(n) {
var o = 0;
(n || []).forEach(function (p) { o = d(o + e(p)); });
return o;
}
function g(n, o, p) {
n = n || {};
var q = (p === undefined || p === null || p === "")
? b(n.valorUnitario) : b(p);
var r = {
atividadeId: n.id || "",
codigo: c(n.codigo),
descricao: c(n.descricao),
unidade: c(n.unidade),
valorUnitario: q,
qtd: b(o)
};
r.valor = e(r);
return r;
}
function h(n) {
n = n || {};
return String(n.periodoFim || n.periodoInicio || "") + "|" + String(n.numero || "");
}
function i(n, o, p) {
var q = {};
var r = p && typeof p === "object";
var s = r ? p.id : p;
var t = r ? h(p) : "|";
var u = t !== "|";
(n || []).forEach(function (v) {
if (!v || v.obraId !== o) return;
if (v.status === "rejeitada") return;
if (s != null && String(v.id) === String(s)) return;
if (u && h(v) >= t) return;
(v.itens || []).forEach(function (w) {
if (!w || !w.atividadeId) return;
q[w.atividadeId] = b(q[w.atividadeId]) + b(w.qtd);
});
});
return q;
}
function j(n, o) {
var p = n || {};
var q = i(o || [], p.obraId, p);
var r = (p.itens || []).map(function (s) {
var t = b(q[s.atividadeId]), u = b(s.qtd);
return {
atividadeId: s.atividadeId, codigo: s.codigo, descricao: s.descricao,
unidade: s.unidade, valorUnitario: b(s.valorUnitario),
qtdAnterior: t, qtd: u, qtdAcumulada: t + u, valor: e(s)
};
});
return { linhas: r, total: f(p.itens) };
}
function k(n) {
var o = c(n && n.codigo).toUpperCase();
if (o) return "C|" + o;
return "D|" + c(n && n.descricao).toUpperCase() + "|" + c(n && n.unidade).toUpperCase();
}
function l(n, o, p, q) {
var r = {};
(o || []).forEach(function (u) { r[k(u)] = true; });
var s = [], t = 0;
(n || []).forEach(function (u, v) {
if (r[k(u)]) { t++; return; }
r[k(u)] = true;
s.push({
id: typeof q === "function" ? q(u, v) : undefined,
obraId: p,
codigo: c(u.codigo), descricao: c(u.descricao),
etapa: c(u.etapa),
unidade: c(u.unidade), valorUnitario: b(u.valorUnitario),
ativo: u.ativo !== false
});
});
return { novas: s, puladas: t };
}
var m = {
num: b, cent: d,
valorLinha: e, totalMedicao: f,
linhaDaAtividade: g,
qtdAnteriorPorAtividade: i,
resumo: j, chaveAtv: k, chaveOrdem: h, copiarParaObra: l
};
a.Atividades = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
