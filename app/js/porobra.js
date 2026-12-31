/*RA:f0cb77f4fc22ccad8b015c5445a5402e:2db28bf317a295413120999a891ee6aa*/
(function (a) {
"use strict";
var b = "todas";
var c = "__sem__";
var d = "__orfao__";
function e(u) {
if (typeof u === "number") return isFinite(u) ? u : 0;
if (u == null) return 0;
var v = String(u).trim();
if (!v) return 0;
v = v.replace(/[^0-9.,\-]/g, "");
if (!v) return 0;
var w = v.indexOf(",") > -1, x = v.indexOf(".") > -1;
if (w && x) {
if (v.lastIndexOf(",") > v.lastIndexOf(".")) v = v.replace(/\./g, "").replace(",", ".");
else v = v.replace(/,/g, "");
} else if (w) {
v = (v.match(/,/g) || []).length > 1 ? v.replace(/,/g, "") : v.replace(",", ".");
} else if (x && (v.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");
else { var y = v.lastIndexOf("."); v = v.slice(0, y).replace(/\./g, "") + "." + v.slice(y + 1); }
} else if (x && /^-?\d{1,3}(\.\d{3})+$/.test(v) && !/^-?0\./.test(v)) {
v = v.replace(/\./g, "");
}
var z = parseFloat(v);
return isFinite(z) ? z : 0;
}
function f(u) { return u == null ? "" : String(u); }
function g(u) { return Array.isArray(u) ? u : []; }
function h(u) {
var v = {};
g(u).forEach(function (w) { if (w && w.id != null) v[f(w.id)] = w; });
return v;
}
function i(u, v) {
var w = f((u || {}).obraId).trim();
if (!w) return c;
if (v && !v[w]) return d;
return w;
}
function j(u, v, w) {
var x = g(u);
if (v == null || v === "" || v === b) return x.slice();
var y = h(w);
var z = Array.isArray(v) ? v.map(f) : [f(v)];
if (!z.length) return x.slice();
return x.filter(function (A) { return z.indexOf(i(A, y)) > -1; });
}
function k(u) {
var v = { receita: 0, despesa: 0, saldo: 0, n: 0,
recebido: 0, pago: 0, aReceber: 0, aPagar: 0, saldoRealizado: 0 };
g(u).forEach(function (w) {
if (!w) return;
var x = e(w.valor), y = f(w.tipo) === "receita";
var z = a.FinStatus;
var A = z ? z.realizado(w) : (f(w.status) === "pago");
var B = z ? z.emAberto(w) : !A;
v.n++;
if (y) { v.receita += x; if (A) v.recebido += x; else if (B) v.aReceber += x; }
else { v.despesa += x; if (A) v.pago += x; else if (B) v.aPagar += x; }
});
v.saldo = v.receita - v.despesa;
v.saldoRealizado = v.recebido - v.pago;
return v;
}
function l(u, v, w) {
var x = h(v), y = {}, z = [];
var A = w || k;
g(u).forEach(function (C) {
if (!C) return;
var D = i(C, x);
if (!y[D]) { y[D] = []; z.push(D); }
y[D].push(C);
});
var B = z.map(function (C) {
var D = A(y[C]);
var E = {
chave: C,
nome: C === c ? "Sem obra vinculada"
: C === d ? "Obra removida"
: ((x[C] || {}).nome || "Obra " + C),
semObra: C === c,
orfao: C === d,
obraId: (C === c || C === d) ? "" : C,
itens: y[C]
};
for (var F in D) { if (Object.prototype.hasOwnProperty.call(D, F)) E[F] = D[F]; }
if (E.movimento == null) E.movimento = e(D.total != null ? D.total : (e(D.receita) + e(D.despesa)));
return E;
});
B.sort(function (C, D) { return D.movimento - C.movimento; });
return B;
}
function m(u, v) {
var w = (v && typeof v === "object" && !Array.isArray(v)) ? v : null;
var x = { n: 0, total: 0, cotacao: 0, aprovado: 0, recebido: 0, descartado: 0,
nCotacao: 0, nAprovado: 0, nRecebido: 0, nDescartado: 0, comprometido: 0,
jaNoFinanceiro: 0, nComEntrega: 0, semDesconto: false, movimento: 0 };
g(u).forEach(function (y) {
if (!y) return;
var z = e(y.valor), A = f(y.status);
x.n++;
if (A === "rejeitado" || A === "cancelado") { x.descartado += z; x.nDescartado++; return; }
if (A === "recebido") { x.recebido += z; x.nRecebido++; }
else if ((typeof ComprasLinha !== "undefined" && ComprasLinha.ehCompromisso)
? ComprasLinha.ehCompromisso(A)
: (A === "aprovado" || A === "enviado" || A === "confirmado")) {
x.aprovado += z; x.nAprovado++;
var B = w ? e(w[f(y.id)]) : 0;
if (B > 0.005) { x.jaNoFinanceiro += B; x.nComEntrega++; }
if (!w && (Array.isArray(y.recebimentos) ? y.recebimentos.length : 0)) x.semDesconto = true;
x.comprometido += (typeof ComprasLinha !== "undefined" && ComprasLinha.valorComprometido)
? ComprasLinha.valorComprometido(y, B, z)
: Math.max(0, Math.round((z - B) * 100) / 100);
}
else { x.cotacao += z; x.nCotacao++; }
x.total += z;
});
x.movimento = x.total;
return x;
}
function n(u) {
var v = { n: 0, medido: 0, total: 0, pendente: 0, aprovada: 0, paga: 0, rejeitada: 0,
nPendente: 0, nAprovada: 0, nPaga: 0, nRejeitada: 0, aReceber: 0, movimento: 0 };
g(u).forEach(function (w) {
if (!w) return;
var x = e(w.valor), y = f(w.status);
v.n++;
if (y === "rejeitada") { v.rejeitada += x; v.nRejeitada++; return; }
if (y === "paga") { v.paga += x; v.nPaga++; }
else if (y === "aprovada") { v.aprovada += x; v.nAprovada++; }
else { v.pendente += x; v.nPendente++; }
v.medido += x;
});
v.total = v.medido;
v.aReceber = v.aprovada;
v.movimento = v.medido;
return v;
}
function o(u, v) {
var w = String(u || "").slice(0, 10), x = String(v || "").slice(0, 10);
if (w.length !== 10 || x.length !== 10) return null;
var y = Date.parse(w + "T00:00:00Z"), z = Date.parse(x + "T00:00:00Z");
if (isNaN(y) || isNaN(z)) return null;
return Math.round((z - y) / 86400000);
}
function p(u, v) {
var w = { n: 0, homensDia: 0, comFoto: 0, nFotos: 0,
rascunho: 0, emAprovacao: 0, emRevisao: 0, aprovado: 0, publicado: 0,
primeiraData: "", ultimaData: "", diasSemDiario: null, movimento: 0 };
g(u).forEach(function (x) {
if (!x) return;
w.n++;
w.homensDia += e(x.efetivoDireto) + e(x.efetivoIndireto);
var y = (x.fotos && x.fotos.length) ? x.fotos.length : 0;
if (y) { w.comFoto++; w.nFotos += y; }
var z = f(x.data).slice(0, 10);
if (z) {
if (!w.primeiraData || z < w.primeiraData) w.primeiraData = z;
if (!w.ultimaData || z > w.ultimaData) w.ultimaData = z;
}
var A = f(x.estado);
if (!A) A = f(x.status) === "finalizado" ? "publicado" : "rascunho";
if (A === "publicado" || A === "publicado_legado" || A === "publicado_sem_portal") w.publicado++;
else if (A === "aprovado") w.aprovado++;
else if (A === "em_revisao") w.emRevisao++;
else if (A === "em_aprovacao") w.emAprovacao++;
else w.rascunho++;
});
if (v && w.ultimaData) w.diasSemDiario = o(w.ultimaData, v);
if (v) w.movimento = (w.diasSemDiario == null) ? 1e9 : w.diasSemDiario;
else w.movimento = w.n;
return w;
}
function q(u, v) {
var w = l(u, v), x = {};
w.forEach(function (A) { x[A.chave] = A; });
var y = g(u);
var z = [{ valor: b, rotulo: "Todas as obras", n: y.length, especial: true }];
g(v).forEach(function (A) {
if (!A || A.id == null) return;
var B = f(A.id), C = x[B];
z.push({ valor: B, rotulo: f(A.nome) || ("Obra " + B), n: C ? C.n : 0, especial: false });
});
if (x[c]) z.push({ valor: c, rotulo: "Sem obra vinculada", n: x[c].n, especial: true });
if (x[d]) z.push({ valor: d, rotulo: "Obra removida", n: x[d].n, especial: true, alerta: true });
return z;
}
function r(u, v) {
if (u == null || u === "" || u === b) return "Todas as obras";
if (u === c) return "Sem obra vinculada";
if (u === d) return "Obra removida";
if (Array.isArray(u)) {
if (!u.length) return "Todas as obras";
if (u.length === 1) return r(u[0], v);
return u.length + " obras";
}
var w = h(v);
return (w[f(u)] || {}).nome || "Obra";
}
function s(u, v, w) {
var x = g(u).filter(function (C) { return !!C && typeof C === "object"; });
var y = h(v), z = w || i;
var A = {}, B = 0;
x.forEach(function (C) {
var D = z(C, y);
if (D == null || D === "") return;
if (!A[D]) A[D] = 0;
A[D]++; B++;
});
return { ok: B === x.length, nosBaldes: B, naLista: x.length, baldes: Object.keys(A).length };
}
var t = {
TODAS: b, SEM_OBRA: c, ORFAO: d,
baldeDe: i, filtrar: j, totais: k,
totaisCompras: m, totaisMedicoes: n, totaisRdo: p,
diasEntre: o,
porObra: l, opcoes: q, rotuloDe: r, confere: s,
_num: e
};
a.PorObra = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
