/*RA:82e39d36e850523ff3244c2f71123e8b:4931ae7555fbeacb8560faaad8d63ff5*/
(function (a) {
"use strict";
var b = {};
function c(j) { return String(j == null ? "" : j).trim(); }
function d(j) { return Array.isArray(j) ? j : []; }
function e(j) {
if (typeof j === "number") return isFinite(j) ? j : 0;
if (a.Util && a.Util.parseNum) { var k = a.Util.parseNum(j); return isFinite(k) ? k : 0; }
var l = String(j == null ? "" : j).replace(/[^0-9,.\-]/g, "");
if (l.indexOf(",") > -1) l = l.replace(/\./g, "").replace(",", ".");
var m = parseFloat(l);
return isFinite(m) ? m : 0;
}
b.num = e;
function f(j) {
if (a.Dinheiro && a.Dinheiro.paraCentavos) return a.Dinheiro.paraCentavos(j);
return Math.round(e(j) * 100);
}
function g(j) {
if (a.Dinheiro && a.Dinheiro.paraReais) return a.Dinheiro.paraReais(j);
return Math.round(Number(j) || 0) / 100;
}
function h(j, k) {
if (a.Dinheiro && a.Dinheiro.dividir) return a.Dinheiro.dividir(j, k, "espalhar");
var l = Math.max(1, k), m = Math.floor(j / l), n = j - m * l, o = [], p;
for (p = 0; p < l; p++) o.push(m + (p < n ? 1 : 0));
return o;
}
function i(j, k) {
if (a.Dinheiro && a.Dinheiro.ratear) return a.Dinheiro.ratear(j, k);
var l = k.reduce(function (p, q) { return p + q; }, 0);
if (!(l > 0)) return k.map(function () { return 0; });
var m = k.map(function (p) { return Math.floor(j * p / l); });
var n = j - m.reduce(function (p, q) { return p + q; }, 0);
for (var o = 0; o < n; o++) m[o % m.length] += 1;
return m;
}
b.PADRAO = {
porM2: null,
rateioEquipePct: 50,
equipe: "obra",
periodicidade: "mensal",
exigeDoisNiveis: true,
unidade: "m2",
valeAlimentacao: null,
pisoCategoria: null
};
b.EQUIPES = {
obra: "todos os colaboradores daquela obra",
produtores: "somente quem produziu no período",
empresa: "todos os colaboradores da empresa"
};
b.PERIODOS = { mensal: "Mensal", quinzenal: "A cada quinze dias", semanal: "Semanal" };
b.parametros = function (j) {
var k = j && typeof j === "object" ? j : {};
return {
porM2: k.porM2 == null || c(k.porM2) === "" ? null : e(k.porM2),
rateioEquipePct: k.rateioEquipePct == null || c(k.rateioEquipePct) === "" ? 50 : e(k.rateioEquipePct),
equipe: b.EQUIPES[k.equipe] ? k.equipe : "obra",
periodicidade: b.PERIODOS[k.periodicidade] ? k.periodicidade : "mensal",
exigeDoisNiveis: k.exigeDoisNiveis !== false,
unidade: c(k.unidade) || "m2",
valeAlimentacao: k.valeAlimentacao == null || c(k.valeAlimentacao) === "" ? null : e(k.valeAlimentacao),
pisoCategoria: k.pisoCategoria == null || c(k.pisoCategoria) === "" ? null : e(k.pisoCategoria)
};
};
b.validarParametros = function (j) {
var k = b.parametros(j);
var l = [];
if (k.porM2 == null) l.push("Falta o valor por m² produzido — sem ele não há o que dividir.");
else if (k.porM2 <= 0) l.push("O valor por m² precisa ser maior que zero.");
if (k.rateioEquipePct < 0 || k.rateioEquipePct > 100) l.push("O rateio da equipe precisa ficar entre 0 e 100%.");
return l;
};
b.periodoDe = function (j, k) {
var l = c(j);
if (/^\d{4}-\d{2}$/.test(l)) {
var m = +l.slice(0, 4), n = +l.slice(5, 7);
var o = new Date(Date.UTC(m, n, 0)).getUTCDate();
return { de: l + "-01", ate: l + "-" + (o < 10 ? "0" : "") + o, rotulo: l };
}
if (/^\d{4}-\d{2}-\d{2}$/.test(l)) return { de: l, ate: l, rotulo: l };
return { de: "", ate: "", rotulo: l };
};
b.equipeDaObra = function (j, k, l, m) {
var n = b.parametros(m);
var o = c(l);
var p = {};
d(k).forEach(function (r) {
if (r && c(r.colaboradorId)) p[c(r.colaboradorId)] = 1;
});
var q = [];
d(j).forEach(function (r) {
if (!r || !c(r.id)) return;
if (r.ativo === false) return;
var s = c(r.id);
var t = n.equipe === "empresa" ? true : (o ? c(r.obraId) === o : false);
var u = !!p[s];
if (n.equipe === "produtores" && !u) return;
if (n.equipe === "obra" && !t && !u) return;
q.push({
id: s, nome: r.nome || r.apelido || s,
alocado: t, produziu: u,
origem: t && u ? "ambos" : (t ? "alocado" : "produziu")
});
});
Object.keys(p).forEach(function (r) {
for (var s = 0; s < q.length; s++) if (q[s].id === r) return;
q.push({ id: r, nome: "(colaborador não cadastrado)", alocado: false, produziu: true, origem: "produziu", semCadastro: true });
});
return q.sort(function (r, s) { return String(r.nome).localeCompare(String(s.nome), "pt-BR"); });
};
b.apurar = function (j) {
var k = j || {};
var l = b.parametros(k.parametros);
var m = b.validarParametros(k.parametros);
var n = String(l.unidade).toLowerCase().replace("²", "2");
var o = d(k.producao).filter(function (J) {
return J && String(c(J.unidade)).toLowerCase().replace("²", "2") === n;
});
var p = [];
var q = 0;
var r = d(k.producao).length - o.length;
if (r > 0) {
d(k.producao).forEach(function (J) {
if (J && String(c(J.unidade)).toLowerCase().replace("²", "2") !== n) q += e(J.qtd);
});
q = Math.round(q * 100) / 100;
p.push(r + " lançamento(s) não estão em " + n
+ " (" + q + " no total) e ficaram de fora desta conta — a remuneração é por "
+ n + ". Eles continuam no diário; se algum devia entrar, corrija a unidade lá.");
}
var s = {}, t = [], u = 0, v = [];
o.forEach(function (J) {
var K = c(J.colaboradorId);
if (!K) return;
var L = e(J.qtd);
if (L <= 0) return;
if (!s[K]) { s[K] = { colaboradorId: K, nome: J.nome || "", m2: 0, origens: [] }; t.push(K); }
s[K].m2 = Math.round((s[K].m2 + L) * 100) / 100;
u = Math.round((u + L) * 100) / 100;
d(J.origens).forEach(function (M) {
s[K].origens.push(M);
v.push(M);
});
if (!d(J.origens).length && J.origem) { s[K].origens.push(J.origem); v.push(J.origem); }
});
var w = l.porM2 == null ? null : f(u * l.porM2);
var x = w == null ? null : Math.round(w * l.rateioEquipePct / 100);
var y = w == null ? null : w - x;
var z = d(k.equipe).filter(function (J) { return J && c(J.id); });
if (w != null && x > 0 && !z.length) {
m.push("A parte da equipe tem valor mas ninguém para dividir — indique quem trabalha nesta obra.");
}
var A = (z.length && x != null) ? h(x, z.length) : [];
var B = t.map(function (J) { return s[J].m2; });
var C = (t.length && y != null) ? i(y, B) : [];
var D = {};
function E(J, K) {
if (!D[J]) D[J] = { colaboradorId: J, nome: K || "", m2: 0, equipeCent: 0, individualCent: 0, origens: [] };
if (K && !D[J].nome) D[J].nome = K;
return D[J];
}
t.forEach(function (J, K) {
var L = E(J, s[J].nome);
L.m2 = s[J].m2;
L.individualCent = C[K] || 0;
L.origens = s[J].origens.slice();
});
z.forEach(function (J, K) {
var L = E(c(J.id), J.nome);
L.equipeCent = A[K] || 0;
L.naEquipe = true;
if (J.origem) L.origemEquipe = J.origem;
if (J.semCadastro) L.semCadastro = true;
});
var F = Object.keys(D).map(function (J) {
var K = D[J];
K.totalCent = K.equipeCent + K.individualCent;
K.equipe = g(K.equipeCent);
K.individual = g(K.individualCent);
K.total = g(K.totalCent);
return K;
}).sort(function (J, K) { return K.totalCent - J.totalCent; });
var G = F.reduce(function (J, K) { return J + K.totalCent; }, 0);
var H = w == null ? 0
: (z.length ? x : 0) + (t.length ? y : 0);
var I = w == null || G === H;
if (u <= 0) m.push("Nenhuma metragem aprovada no período.");
if (!c(k.obraId) && l.equipe === "obra") {
m.push("Escolha a obra — o pote é por obra, e sem ela não dá para saber quem divide a parte da equipe.");
}
return {
obraId: c(k.obraId),
de: c(k.de), ate: c(k.ate), competencia: c(k.competencia),
unidade: n,
m2: u,
porM2: l.porM2,
poteCent: w, pote: w == null ? null : g(w),
equipeCent: x, equipeTotal: x == null ? null : g(x),
individualCent: y, individualTotal: y == null ? null : g(y),
rateioEquipePct: l.rateioEquipePct,
quantosDividem: z.length,
linhas: F,
origens: v,
somaCent: G, soma: g(G),
fecha: I,
exigeDoisNiveis: l.exigeDoisNiveis,
pendencias: m,
avisos: p,
m2Fora: q,
completa: m.length === 0 && w != null && u > 0
};
};
b.ESTADOS = {
rascunho: "Rascunho",
aprovada: "Aprovada pela gestão",
paga: "Paga"
};
b.podeAprovar = function (j, k) {
var l = [];
if (!j || j.estado === "paga") l.push("Apuração já paga.");
if (k && !k.completa) l.push("A apuração tem pendências.");
if (k && !k.fecha) l.push("O rateio não fechou com o pote — não aprove; isso é centavo criado ou perdido.");
return { ok: l.length === 0, motivos: l };
};
b.aprovar = function (j, k, l, m) {
var n = b.podeAprovar(j, k);
if (!n.ok) return { ok: false, motivos: n.motivos };
var o = j;
o.estado = "aprovada";
o.aprovadaPor = c(l);
o.aprovadaEm = c(m) || (a.Util && a.Util.agoraISO ? a.Util.agoraISO() : new Date().toISOString());
o.m2 = k.m2;
o.porM2 = k.porM2;
o.poteCent = k.poteCent;
o.rateioEquipePct = k.rateioEquipePct;
o.linhas = k.linhas.map(function (p) {
return {
colaboradorId: p.colaboradorId, nome: p.nome, m2: p.m2,
equipeCent: p.equipeCent, individualCent: p.individualCent, totalCent: p.totalCent
};
});
o.origens = (k.origens || []).slice();
return { ok: true, apuracao: o };
};
b.jaPago = function (j) {
var k = {};
d(j).forEach(function (l) {
if (!l || (l.estado !== "aprovada" && l.estado !== "paga")) return;
d(l.origens).forEach(function (m) {
if (!m) return;
if (typeof m === "string") { k[m] = Infinity; return; }
if (!m.o) return;
k[m.o] = (k[m.o] === Infinity ? Infinity : (k[m.o] || 0) + e(m.q));
});
});
return k;
};
b.paraFolha = function (j, k) {
var l = {};
d(k).forEach(function (m) { if (m && m.id) l[c(m.id)] = m; });
return d(j && j.linhas).filter(function (m) { return m.totalCent > 0; }).map(function (m) {
var n = l[c(m.colaboradorId)] || {};
return {
obraId: c(j.obraId),
colaboradorId: m.colaboradorId,
nome: m.nome || n.nome || "",
funcao: n.funcao || "",
favorecido: n.favorecido || n.nome || m.nome || "",
chavePix: n.chavePix || "",
tipo: "producao",
valor: g(m.totalCent),
dias: {}, he: 0,
obs: "Parte variável " + (j.competencia || "") + " · " + m.m2 + " m² · equipe "
+ g(m.equipeCent).toFixed(2) + " + individual " + g(m.individualCent).toFixed(2),
remunvarId: c(j.id)
};
});
};
a.RemunVar = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
