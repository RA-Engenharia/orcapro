/*RA:c5b41075f054c771e804af87922e020c:4c4ba2ceca24de7fef77c61a908c1614*/
(function (a) {
"use strict";
function b(o) { return Array.isArray(o) ? o : []; }
function c(o) { return (typeof o === "number" && isFinite(o)) ? o : null; }
function d(o) { return Math.round(o * 10) / 10; }
function e(o) { return /^\d{4}-\d{2}-\d{2}/.test(String(o || "")) ? String(o).slice(0, 10) : ""; }
function f(o) { var p = o.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
function g(o) { var p = o.split("-"); return Date.UTC(+p[0], +p[1], 0); }
var h = 86400000;
function i(o) {
var p = o.base || {};
var q = o.real || {};
var r = c(o.realPct);
if (r === null && o.avanco) r = c(o.avanco.pct);
if (r === 0 && !o.avanco) r = null;
return { id: o.id == null ? "" : String(o.id), etapa: String(o.nome || ""),
inicio: e(p.ini), fim: e(p.fim), realInicio: e(q.ini), realFim: e(q.fim), pct: r,
previstoPct: c(o.previstoPct) };
}
function j(o, p, q, r) {
var s = -1, t;
var u = e(q).slice(0, 7);
if (!u || !p.length) return [];
for (t = 0; t < p.length; t++) if (p[t] <= u) s = t;
if (s < 0) return [];
var v = b(o).filter(function (E) {
return E && E.folha && !E.opcionalFora && !E.foraDaBase && !E.sumiuDoAtual && c(E.valor) > 0;
});
var w = 0;
v.forEach(function (E) { w += E.valor; });
if (!(w > 0)) return [];
var x = f(e(q));
var y = [];
for (t = 0; t <= s; t++) {
var z = Math.min(g(p[t]), x), A = 0;
v.forEach(function (E) {
var F = c(E.realPct);
if (!(F > 0)) return;
var G = E.real || {};
var H = e(G.ini), I = e(G.fim) || e(q);
if (!H) { if (t === s) A += E.valor * F / 100; return; }
var J = f(H), K = f(I);
if (z < J) return;
var L = (K <= J) ? 1 : Math.min(1, (z - J + h) / (K - J + h));
A += E.valor * (F / 100) * L;
});
y.push((A / w) * 100);
}
var B = y.length ? y[y.length - 1] : 0, C = c(r);
var D = (C !== null && B > 0) ? C / B : 1;
y = y.map(function (E) { return d(E * D); });
if (y.length && C !== null) y[y.length - 1] = C;
return y;
}
function k(o, p) {
var q = {}, r = "";
b(p).forEach(function (u) {
var v = u && String(u.mes || "").slice(0, 7), w = u ? c(u.pct) : null;
if (!/^\d{4}-\d{2}$/.test(v) || w === null) return;
q[v] = w;
if (v > r) r = v;
});
if (!r) return [];
var s = [], t = 0;
b(o).forEach(function (u) {
if (u > r) return;
if (Object.prototype.hasOwnProperty.call(q, u)) t = q[u];
s.push(t);
});
return s;
}
function l(o, p, q) {
var r = e(p) ? f(e(p)) : null, s = c(q);
if (r === null) return [];
var t = b(o).filter(function (D) {
return D && D.folha && !D.opcionalFora && !D.foraDaBase && !D.sumiuDoAtual && c(D.valor) > 0;
});
var u = 0, v = r;
t.forEach(function (D) {
u += D.valor;
var E = e((D.real || {}).ini);
if (c(D.realPct) > 0 && E && f(E) < v) v = f(E);
});
if (!(u > 0)) return [];
var w = function (D) {
var E = 0;
t.forEach(function (F) {
var G = c(F.realPct);
if (!(G > 0)) return;
var H = F.real || {}, I = e(H.ini), J = e(H.fim) || e(p);
if (!I) { if (D >= r) E += F.valor * G / 100; return; }
var K = f(I), L = f(J);
if (D < K) return;
E += F.valor * (G / 100) * ((L <= K) ? 1 : Math.min(1, (D - K + h) / (L - K + h)));
});
return (E / u) * 100;
};
var x = w(r), y = (s !== null && x > 0) ? s / x : 1;
var z = [], A = -1;
for (var B = v; B <= r; B += h) {
var C = Math.round(w(B) * y * 100) / 100;
if (B === r && s !== null) C = s;
if (C !== A) z.push({ d: new Date(B).toISOString().slice(0, 10), acum: C });
A = C;
}
return z;
}
var m = /\bBDI\b|R\$|ARREDONDAMENTO|DESCONTO|MARGEM|LUCRO|AJUSTE DE PRE/i;
var n = {
realizadoDoAvanco: j,
evolucaoDoAvanco: l,
atividades: function (o, p) {
if (!o || !p || !p.temAvanco) return [];
var q = {}, r = [];
b(o.etapas).forEach(function (t) { if (t && t.id != null) q[String(t.id)] = t; });
var s = p.pctNos || {};
b(p.etapas).forEach(function (t) {
var u = q[t.id];
if (!u) return;
if (u.opcional && !(c(t.pct) > 0)) return;
var v = b(u.itens).filter(function (y) {
return y && Number(y.quantidade) > 0 && !m.test(String(y.descricao || ""));
});
if (!v.length) {
r.push({ chave: "plano|" + t.id, etapaId: t.id, etapa: t.etapa, descricao: "Etapa inteira (sem item de quantidade no orçamento)", unidade: "",
qtdPrevista: null, qtdAcumulada: null, qtdSaldo: null, pctAcumulado: t.pct, previstoPct: t.previstoPct, realInicio: t.realInicio, realFim: t.realFim });
return;
}
var w = {}, x = !!s[String(u.id) + "~g"];
b(u.subetapas).forEach(function (y) {
if (y && y.id != null) { w[String(y.id)] = true; if (s[String(y.id)]) x = true; }
});
v.forEach(function (y) {
var z = y.subEtapaId || y.subetapaId, A = (z != null && w[String(z)]) ? String(z) : "";
var B = (A ? s[A] : s[String(u.id) + "~g"]) || null;
var C = B ? B.pct : (x ? null : t.pct);
var D = Number(y.quantidade);
var E = C === null ? null : Math.round(D * Math.max(0, Math.min(100, C))) / 100;
r.push({ chave: "plano|" + String(y.id), etapaId: t.id, etapa: t.etapa, descricao: String(y.descricao || "").slice(0, 240), unidade: String(y.unidade || ""),
qtdPrevista: D, qtdAcumulada: E, qtdSaldo: E === null ? null : Math.max(0, Math.round((D - E) * 100) / 100) + 0, pctAcumulado: C,
previstoPct: B ? B.previstoPct : (x ? null : t.previstoPct),
previstoPct: B ? B.previstoPct : (x ? null : t.previstoPct),
realInicio: (B && B.realInicio) || t.realInicio, realFim: (B && B.realFim) || t.realFim });
});
});
return r;
},
serieNoEixo: k,
painelNaoServe: function (o) {
var p = o;
if (!p) return true;
if (p.estado === "sem-inicio" || p.estado === "sem-obra" || p.estado === "sem-orcamento" || p.estado === "sem-etapas") return false;
if (p.estado !== "ok" && p.estado !== "sem-diarios") return true;
var q = p.kpis || {};
return !q.evm || q.portalRetido === true;
},
doPainel: function (o) {
var p = o;
if (!p || (p.estado !== "ok" && p.estado !== "sem-diarios")) return null;
var q = p.kpis || {};
var r = !!p.base;
var s = q.portal || {};
var t = s.fonte === "cronograma" && c(s.pct) !== null;
if (!r && !t) return null;
var u = b(p.nos);
var v = u.filter(function (C) { return C && C.tipo === "etapa" && !C.opcionalFora && !C.sumiuDoAtual; }).map(i);
var w = p.curva || {}, x = b(w.eixo), y = b(w.rotulos);
var z = b(w.base);
var A = r && x.length > 0 && y.length === x.length && z.length === x.length;
var B = {};
u.forEach(function (C) {
if (C && C.tipo !== "etapa" && C.id != null && !C.opcionalFora && !C.sumiuDoAtual) {
var D = i(C);
B[D.id] = { pct: D.pct, realInicio: D.realInicio, realFim: D.realFim, previstoPct: D.previstoPct };
}
});
return { temPlano: r, temAvanco: t, pct: t ? s.pct : null,
corte: e(p.dataCorte), etapas: v, pctNos: B,
diario: t ? l(u, p.dataCorte, s.pct) : [],
previstoNaData: (q.previstoNaData && c(q.previstoNaData.pct) !== null) ? q.previstoNaData.pct : null,
curva: A ? { eixo: x.slice(), rotulos: y.slice(), planejado: z.slice() } : null,
realizado: (t && A) ? j(u, x, p.dataCorte, s.pct) : [] };
},
aplicar: function (o, p) {
p = p || {};
var q = { cronograma: b(p.cronograma), curvaS: p.curvaS || null };
if (!o) return q;
var r = b(p.idsCronograma), s = {};
b(p.cronograma).forEach(function (A, B) { if (A && r[B]) s[String(r[B])] = A; });
if (o.temAvanco && p.fonte === "cronograma") {
q.cronograma = o.etapas.map(function (A) {
var B = A.pct === null, C = s[A.id] || {};
var D = { etapaId: A.id, etapa: A.etapa, inicio: A.inicio || C.inicio || "", fim: A.fim || C.fim || "",
pct: B ? 0 : Math.round(Math.max(0, Math.min(100, A.pct))), fonte: "cronograma" };
if (A.realInicio) D.realInicio = A.realInicio;
if (A.realFim) D.realFim = A.realFim;
if (B) { D.semApontamento = true; D.rotuloSem = "sem avanço lançado"; }
return D;
});
} else if (o.temPlano) {
var t = {};
o.etapas.forEach(function (A) { t[A.id] = A; });
var u = b(p.idsCronograma);
q.cronograma = q.cronograma.map(function (A, B) {
var C = (A && u[B]) ? t[String(u[B])] : null;
if (!C) return A;
var D = {}, E;
for (E in A) if (Object.prototype.hasOwnProperty.call(A, E)) D[E] = A[E];
if (C.inicio) D.inicio = C.inicio;
if (C.fim) D.fim = C.fim;
return D;
});
}
if (o.curva) {
var v, w = (p.curvaS && p.curvaS.fonte) || "";
var x = "";
if (o.temAvanco && p.fonte === "cronograma") { v = o.realizado; w = "cronograma"; x = o.corte; }
else if (w === "diario") {
v = k(o.curva.eixo, b(p.seriePeriodos).map(function (A) {
return { mes: A && A.chave, pct: A && A.pctAcumulado };
}));
} else {
v = k(o.curva.eixo, b(p.medicoes).slice().sort(function (A, B) {
return String(A.data || "").localeCompare(String(B.data || ""));
}).map(function (A) { return { mes: A && A.data, pct: A && A.acumuladoPct }; }));
w = w || "medicao";
}
q.curvaS = { labels: o.curva.rotulos, planejado: o.curva.planejado, realizado: v,
fonte: w, eixo: "mes-calendario", situacao: null, desvio: null };
if (x) { q.curvaS.ate = x; if (o.previstoNaData !== null) q.curvaS.previstoNaData = o.previstoNaData; }
} else if (o.temAvanco && p.fonte === "cronograma" && q.curvaS) {
var y = {}, z;
for (z in q.curvaS) if (Object.prototype.hasOwnProperty.call(q.curvaS, z)) y[z] = q.curvaS[z];
y.realizado = []; y.fonte = "cronograma"; y.situacao = null; y.desvio = null;
q.curvaS = y;
}
return q;
},
previsaoSemRitmo: function () {
return { ok: false, motivo: "avanco-pelo-cronograma",
explicacao: "A projeção automática de término usa o ritmo medido nos diários com quantidade, que esta obra ainda não tem. O andamento acima vem do avanço lançado no cronograma pela equipe. O prazo que vale é o do contrato." };
}
};
a.PortalAvanco = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
