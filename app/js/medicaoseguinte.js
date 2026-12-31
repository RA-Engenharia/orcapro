/*RA:22a8d04890c1561913e5234609a5d797:396cdf3d71a5589ade447de5381946c5*/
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
function d(l) { return Math.round(l * 100) / 100; }
function e(l, m, n) {
var o = (l || []).filter(function (p) {
if (!p || c(p.obraId) !== c(m)) return false;
if (p.status === "rejeitada") return false;
if (n && c(p.periodoFim) && c(p.periodoFim) > n) return false;
return true;
});
if (!o.length) return null;
o.sort(function (p, q) {
var r = c(p.periodoFim), s = c(q.periodoFim);
if (r !== s) return r < s ? -1 : 1;
var t = f(p), u = f(q);
if (t !== u) return t - u;
return b(p.criadoEm) - b(q.criadoEm);
});
return o[o.length - 1];
}
function f(l) {
var m = String((l && l.numero) || "").replace(/\D+/g, "");
return m ? parseInt(m, 10) : 0;
}
function g(l) {
var m = c(l);
if (!/^\d{4}-\d{2}-\d{2}$/.test(m)) return { inicio: "", fim: "" };
var n = new Date(m + "T12:00:00Z");
if (isNaN(n.getTime())) return { inicio: "", fim: "" };
n.setUTCDate(n.getUTCDate() + 1);
var o = n.toISOString().slice(0, 10);
var p = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 0, 12));
return { inicio: o, fim: p.toISOString().slice(0, 10) };
}
function h(l, m) {
var n = 0;
(l || []).forEach(function (o) {
if (!o || (m && c(o.obraId) !== c(m))) return;
var p = f(o);
if (p > n) n = p;
});
return String(n + 1).padStart(2, "0") + "ª";
}
function i(l, m, n, o) {
var p = {}, q = {};
(l || []).forEach(function (r) {
if (!r || c(r.obraId) !== c(m)) return;
if (r.status === "rejeitada") return;
if (o && c(r.id) === c(o)) return;
var s = c(r.periodoFim);
if (n && s && s >= n) return;
(r.itens || []).forEach(function (t) {
if (!t) return;
if (t.itemId) p[t.itemId] = d((p[t.itemId] || 0) + b(t.pctPeriodo));
if (t.atividadeId) q[t.atividadeId] = d((q[t.atividadeId] || 0) + b(t.qtd));
});
});
return { porItem: p, porAtividade: q };
}
function j(l) {
l = l || {};
var m = c(l.obraId);
if (!m) return { ok: false, motivo: "sem-obra" };
var n = c(l.hoje);
var o = e(l.medicoes, m, n || null);
if (!o) {
var p = (l.medicoes || []).filter(function (y) {
return y && c(y.obraId) === m && c(y.periodoFim) > (n || "");
}).length;
if (p) return { ok: false, motivo: "so-futuras", futuras: p };
return { ok: false, motivo: "sem-anterior" };
}
var q = g(o.periodoFim);
var r = [];
if (!q.inicio) {
r.push("A medição anterior não tinha período preenchido — informe as datas do novo período.");
}
var s = i(l.medicoes, m, q.inicio || l.hoje, null);
if (Array.isArray(l.orcamentosValidos) && c(o.orcamentoId)) {
var t = l.orcamentosValidos.some(function (y) {
return c(y && (y.id || y)) === c(o.orcamentoId);
});
if (!t) {
r.push("O orçamento da medição anterior não existe mais — escolha o orçamento antes de salvar, ou a medição vira manual.");
}
}
var u = (l.medicoes || []).filter(function (y) {
return y && c(y.obraId) === m && n && c(y.periodoFim) > n;
}).length;
if (u) {
r.push(u + " boletim(ns) com período em data futura foram ignorados — confira se a data está certa.");
}
var v = (o.itens || []).map(function (y) {
if (!y) return null;
var z = {
itemId: y.itemId || "", atividadeId: y.atividadeId || "",
codigo: y.codigo || "", descricao: y.descricao || "", unidade: y.unidade || "",
etapa: y.etapa || ""
};
if (y.atividadeId) {
z.valorUnitario = b(y.valorUnitario);
z.qtd = 0;
z.qtdAnterior = s.porAtividade[y.atividadeId] || 0;
z.valor = 0;
} else {
z.qtdContratada = b(y.qtdContratada);
z.precoUnit = b(y.precoUnit);
z.pctAnterior = s.porItem[y.itemId] || 0;
z.pctPeriodo = 0;
z.qtdMedida = 0;
z.valor = 0;
}
return z;
}).filter(Boolean);
var w = v.filter(function (y) {
return y.pctAnterior != null && y.pctAnterior >= 100;
}).length;
if (w) {
r.push(w + " item(ns) já estão em 100% medidos — confira se ainda devem entrar neste boletim.");
}
var x = {
obraId: o.obraId || "",
contratoId: o.contratoId || "",
modo: o.modo || (o.orcamentoId ? "orcamento" : (v.some(function (y) { return y.atividadeId; }) ? "atividades" : "valor")),
orcamentoId: o.orcamentoId || null,
retencao: o.retencao == null ? 5 : b(o.retencao),
numero: h(l.medicoes, m),
periodoInicio: q.inicio,
periodoFim: q.fim,
status: "pendente",
valor: 0,
percentual: 0,
descricao: "",
itens: v.length ? v : null,
puxadaDe: o.id || "",
puxadaEm: l.hoje || ""
};
if (o.lancarAvanco === true || o.lancarAvanco === false) x.lancarAvanco = o.lancarAvanco;
return {
ok: true, medicao: x, avisos: r,
base: { id: o.id, numero: o.numero, periodoInicio: o.periodoInicio,
periodoFim: o.periodoFim, itens: (o.itens || []).length, valor: b(o.valor) }
};
}
var k = {
puxar: j, ultimaDaObra: e, periodoSeguinte: g,
proximoNumero: h, acumuladoAte: i
};
a.MedicaoSeguinte = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
