/*RA:120aef6ee3f416f822aeac5678c8eaed:4fcad0f913dc959a737ad22af5e9dc56*/
(function (a) {
"use strict";
var b = function () { return a.Orcamentista || (typeof require === "function" ? require("../orcamentista.js") : null); };
function c(g, h) {
var i = [];
(h.numerosDe(g) || []).forEach(function (j) {
var k = parseFloat(String(j).replace(",", "."));
if (k === k && i.indexOf(k) < 0) i.push(k);
});
return i;
}
function d(g) { return String(g || "").replace(/\bAF_\S*/gi, " "); }
function e(g, h) { return /(^| )(nao|sem)( |$)/.test(" " + h(g) + " "); }
var f = {
medidasEUnidade: function (g, h, i) {
var j = b(), k = i.unidadeChave || function (q) { return String(q || "").toLowerCase(); };
var l = String(g.descricao || g.desc || ""), m = g.unidade || g.un || "";
if (!m || !h.unidade) return { ok: false, regra: "unidade", motivo: "sem unidade para conferir (" + (m || "?") + " × " + (h.unidade || "?") + ")" };
if (k(m) !== k(h.unidade)) return { ok: false, regra: "unidade", motivo: "unidade " + h.unidade + " ≠ " + m };
var n = c(d(l), j), o = c(d(h.descricao), j);
var p = n.filter(function (q) { return o.indexOf(q) < 0; });
if (p.length) return { ok: false, regra: "medida", motivo: "a medida " + p.join(", ") + " não aparece na descrição do código (" + String(h.descricao).slice(0, 50) + ")" };
return { ok: true };
},
regras: function (g, h, i) {
var j = b(), k = i.normalizar || function (B) { return String(B || "").toLowerCase(); }, l = i.unidadeChave || function (B) { return String(B || "").toLowerCase(); };
var m = String(g.descricao || g.desc || ""), n = g.unidade || g.un || "";
if (n && h.unidade && l(n) !== l(h.unidade)) return { ok: false, regra: "unidade", motivo: "unidade " + h.unidade + " ≠ " + n };
if (k(m).replace(/\s+/g, " ") === k(h.descricao).replace(/\s+/g, " ")) return { ok: true, identica: true };
var o = c(d(m), j), p = c(d(h.descricao), j);
var q = o.filter(function (B) { return p.indexOf(B) < 0; });
if (q.length) return { ok: false, regra: "medida", motivo: "a medida " + q.join(", ") + " não aparece na descrição do candidato" };
if (e(m, k) !== e(h.descricao, k)) return { ok: false, regra: "negacao", motivo: "negação diverge (não/sem × com)" };
var r = j.tokens(m, k).filter(function (B) { return B.length >= 4 && !/\d/.test(B); }), s = r[0];
if (s) {
var t = j.tokens(h.descricao, k), u = s.slice(0, Math.min(5, s.length));
var v = t.some(function (B) { return B === s || B.indexOf(u) === 0 || (B.length >= 4 && s.indexOf(B.slice(0, Math.min(5, B.length))) === 0); });
if (!v) return { ok: false, regra: "objeto", motivo: "o objeto «" + s + "» não aparece no candidato" };
}
var w = function (B, C) { var D = C.slice(0, Math.min(5, C.length)); return B.some(function (E) { return E === C || E.indexOf(D) === 0 || (E.length >= 4 && C.indexOf(E.slice(0, Math.min(5, E.length))) === 0); }); };
var x = j.tokens(h.descricao, k);
if (g.intencao) {
var y = j.tokens(g.intencao, k).filter(function (B) { return B.length >= 4 && !/\d/.test(B) && !w(x, B); });
if (y.length) return { ok: false, regra: "intencao", motivo: "a intenção pede «" + y.join(", ") + "» e o candidato não tem" };
}
var z = j.tokens(m, k).filter(function (B) { return B.length >= 5 && !/\d/.test(B); });
if (z.length >= 3) {
var A = z.filter(function (B) { return w(x, B); }).length / z.length;
if (A < 0.7) return { ok: false, regra: "cobertura", motivo: "o candidato cobre só " + Math.round(A * 100) + "% das palavras da descrição" };
}
return { ok: true };
},
_candidatos: function (g, h) {
var i = b(), j = h.normalizar || function (s) { return String(s || "").toLowerCase(); };
var k = String(g.descricao || g.desc || ""), l = String(g.intencao || ""), m = g.unidade || g.un || "";
var n = {}, o = [];
var p = function (s, t, u) {
var v = s + ":" + t.codigo; if (n[v]) return; n[v] = 1;
var w = i.similaridade(k, t.descricao, m, t.unidade, h), x = l ? i.similaridade(l, t.descricao, m, t.unidade, h) : 0;
o.push({ fonte: s, item: t, sim: Math.max(w, x), via: u });
};
var q = {}, r;
for (r in h) if (Object.prototype.hasOwnProperty.call(h, r)) q[r] = h[r];
q.semPendente = true; q.elaborar = null; q._idxDesc = h._idxDesc; q._compCache = null;
[k, l].forEach(function (s, t) {
if (!s) return;
var u = i.decidir({ descricao: s, unidade: m, quantidade: 1, codigo: "" }, 0, t, q);
(u.candidatos || []).forEach(function (v) { if (v.item && v.item.codigo) p(v.fonte, v.item, v.via || "descricao"); });
});
h._idxDesc = q._idxDesc;
if (typeof h.buscar === "function") {
[k, l].forEach(function (s) {
if (!s) return;
var t = i.termosDeBusca(s, j), u = t.filter(function (y) { return !/\d/.test(y); }), v = t.filter(function (y) { return /\d/.test(y); });
var w = [];
if (u.length >= 3) w.push(u.slice(0, 3).join(" "));
if (u.length >= 2) { w.push(u.slice(0, 2).join(" ")); w.push(u[0] + " " + u[u.length - 1]); }
if (u.length >= 3) w.push(u[1] + " " + u[2]);
if (u.length && v.length) w.push(u[0] + " " + v[0]);
if (u.length) w.push(u[0]);
var x = {};
w.forEach(function (y) {
if (!y || x[y]) return; x[y] = 1;
(h.buscar(y, { fontes: h.fontes, max: y.indexOf(" ") < 0 ? 200 : 120 }) || []).forEach(function (z) { p(z.fonte, z.item, "busca"); });
});
});
}
return o;
},
casar: function (g, h, i) {
i = i || {};
var j = b(), k = (h && h.limiares) || j.LIMIARES, l = i.limiar != null ? i.limiar : k.auto, m = i.folga != null ? i.folga : 0.02;
var n = String(g.descricao || g.desc || "").trim();
if (!n) return { ok: false, motivo: "item sem descrição", sugestoes: [], rejeitados: [] };
if (!h || typeof h.buscar !== "function") return { ok: false, motivo: "sem base de busca no contexto", sugestoes: [], rejeitados: [] };
var o = this._candidatos(g, h), p = this, q = [], r = [], s = [];
o.forEach(function (x) {
if (!(Number(x.item.custoUnitario) > 0)) { r.push({ codigo: x.item.codigo, fonte: x.fonte, regra: "preco", motivo: "sem preço na base" }); return; }
var y = p.regras(g, x.item, h);
if (!y.ok) {
r.push({ codigo: x.item.codigo, fonte: x.fonte, regra: y.regra, motivo: y.motivo, sim: x.sim });
if ((y.regra === "intencao" || y.regra === "cobertura") && x.sim >= 0.5) s.push(x);
return;
}
q.push(x);
});
q.sort(function (x, y) { return (y.sim - x.sim) || (String(x.item.codigo) < String(y.item.codigo) ? -1 : 1); });
var t = q.slice(0, 3).map(function (x) { return { codigo: String(x.item.codigo), fonte: x.fonte, descricao: x.item.descricao, unidade: x.item.unidade, custoUnitario: x.item.custoUnitario, confianca: Math.round(x.sim * 100) / 100 }; });
var u = s.sort(function (x, y) { return y.sim - x.sim; }).slice(0, 3).map(function (x) { return { codigo: String(x.item.codigo), fonte: x.fonte, descricao: x.item.descricao, unidade: x.item.unidade, custoUnitario: x.item.custoUnitario, confianca: Math.round(x.sim * 100) / 100, aviso: "reprovado nas regras de palavras — confira" }; });
if (!q.length) return { ok: false, motivo: o.length ? "nenhum candidato passou nas regras (unidade, medidas, negação, objeto, intenção)" : "a busca não achou nada nas bases", sugestoes: u, rejeitados: r.slice(0, 8) };
var v = q[0];
if (v.sim < l) return { ok: false, motivo: "melhor candidato fraco (" + Math.round(v.sim * 100) + "% < " + Math.round(l * 100) + "%): " + v.item.codigo, sugestoes: t, rejeitados: r.slice(0, 8) };
var w = q.filter(function (x) { return x !== v && v.sim - x.sim <= m && String(x.item.codigo) !== String(v.item.codigo); });
if (w.length) return { ok: false, motivo: "empate entre " + (w.length + 1) + " candidatos (" + [v].concat(w).slice(0, 3).map(function (x) { return x.item.codigo; }).join(", ") + ") — decisão do orçamentista", sugestoes: t, rejeitados: r.slice(0, 8) };
return {
ok: true, codigo: String(v.item.codigo), fonte: v.fonte, confianca: Math.round(v.sim * 100) / 100, via: v.via,
descricaoBase: v.item.descricao, unidadeBase: v.item.unidade, custoUnitario: Number(v.item.custoUnitario),
motivo: "casou com " + v.fonte + " " + v.item.codigo + " (semelhança " + Math.round(v.sim * 100) + "%, mesma unidade, medidas e objeto conferidos)",
sugestoes: t.slice(1), rejeitados: r.slice(0, 8)
};
}
};
if (typeof module !== "undefined" && module.exports) module.exports = f;
a.MorCasador = f;
})(typeof window !== "undefined" ? window : globalThis);
