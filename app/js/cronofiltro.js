/*RA:05fde7f7d82008530bb572bb092dd62e:a34a0d7b868ec94ebad38e6042726409*/
(function (a) {
"use strict";
function b(u, v) {
var w = a[u];
if (!w && typeof require !== "undefined") { try { w = require(v); } catch (x) { w = null; } }
return w || null;
}
function c(u, v) { return !!u && Object.prototype.hasOwnProperty.call(u, v); }
function d(u) { return Object.prototype.toString.call(u) === "[object Array]"; }
function e(u) { return d(u) ? u : []; }
function f(u) { return Object.prototype.toString.call(u) === "[object Date]" && !isNaN(u.getTime()); }
function g(u) { return (u < 10 ? "0" : "") + u; }
function h(u) { return f(u) ? u.getFullYear() + "-" + g(u.getMonth() + 1) + "-" + g(u.getDate()) : null; }
function i(u) { return u ? u.slice(8, 10) + "/" + u.slice(5, 7) : ""; }
var j = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "è": "e", "ê": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function k(u) {
u = String(u == null ? "" : u).toLowerCase();
if (typeof u.normalize === "function") {
try { return u.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (v) { }
}
return u.replace(/[áàâãäéèêëíìîïóòôõöúùûüçñ]/g, function (v) { return j[v] || v; });
}
function l(u) {
if (!u) return "";
if (u.tipo === "extra") {
var v = u.no || u.x;
return u.numero != null ? String(u.numero) : (v && v.numero != null ? String(v.numero) : "");
}
if (u.no && u.no.numero != null) return String(u.no.numero);
if (u.et && u.i != null) return String(u.i + 1);
return "";
}
function m(u) { return u ? (u.no || u.et || u.x || null) : null; }
function n(u) { var v = m(u); return v ? String(v.id) : ""; }
function o(u) {
var v = {};
e(u && u.extras).forEach(function (w, x) {
if (w && w.id != null) v[String(w.id)] = { x: w, numero: w.numero != null ? String(w.numero) : "T" + (x + 1) };
});
return v;
}
var p = /^\d+(\.\d+)*\.?$/, q = /^t\d+$/;
function r(u, v, w, x) {
if (p.test(u)) {
var y = u.replace(/\.$/, "");
if (v && (v === y || v.indexOf(y + ".") === 0)) return true;
return y.length >= 4 && x.indexOf(y) >= 0;
}
if (q.test(u) && v && k(v) === u) return true;
return w.indexOf(u) >= 0 || x.indexOf(u) >= 0;
}
function s(u, v, w) {
var x = k(w && w.nome), y = k(w && w.codigo);
for (var z = 0; z < u.length; z++) if (!r(u[z], v, x, y)) return false;
return true;
}
var t = {
pronto: true,
norm: k,
janela: function (u, v) {
var w = f(u) ? u : new Date();
var x = new Date(w.getFullYear(), w.getMonth(), w.getDate());
var y = x.getDay();
x.setDate(x.getDate() - (y === 0 ? 6 : y - 1));
var z = new Date(x.getFullYear(), x.getMonth(), x.getDate() + (v === "2semanas" ? 13 : 6));
var A = h(x), B = h(z);
return { ini: A, fim: B, rotulo: i(A) + " a " + i(B) };
},
buscar: function (u, v, w, x) {
x = x || {};
var y = k(v).split(/\s+/).filter(function (L) { return !!L; });
var z = { texto: String(v == null ? "" : v), ids: [], emServico: {}, numeros: {}, subiram: {}, servicos: 0, abaixo: { subetapa: 0, servico: 0 }, total: 0 };
if (!y.length) return z;
var A = x.detalhe === "servico" ? "servico" : (x.detalhe === "etapa" ? "etapa" : "subetapa");
var B = e(w), C = {}, D, E = {};
for (D = 0; D < B.length; D++) E[n(B[D])] = true;
for (D = 0; D < B.length; D++) {
var F = B[D], G = m(F);
if (!G) continue;
if (s(y, l(F), G)) { var H = n(F); if (!C[H]) { C[H] = true; z.ids.push(H); } }
}
if (A !== "servico") {
var I = {};
e(u && u.atividades).forEach(function (L) {
if (!L || L.tipo === "etapa") return;
var M = L.tipo === "servico";
if (A === "subetapa" && !M) return;
if (E[String(L.id)]) return;
if (!s(y, String(L.numero == null ? "" : L.numero), L)) return;
if (A === "etapa") { z.abaixo[M ? "servico" : "subetapa"]++; return; }
var N = String(L.paiId || "");
if (!N || !E[N]) return;
if (!c(I, N)) I[N] = [];
I[N].push(String(L.id));
});
var J = [];
for (D = 0; D < B.length; D++) {
var K = n(B[D]);
if (c(I, K)) {
z.emServico[K] = I[K];
z.numeros[K] = l(B[D]);
if (!C[K]) { C[K] = true; z.servicos += I[K].length; z.subiram[K] = true; }
}
if (C[K]) J.push(K);
}
z.ids = J;
}
z.total = z.ids.length;
return z;
},
recadoBusca: function (u, v) {
if (!u || !u.texto || !k(u.texto).replace(/\s+/g, "")) return { texto: "", porta: null };
if (!u.total) {
if (v === "etapa" && (u.abaixo.servico || u.abaixo.subetapa)) {
var w = [];
if (u.abaixo.subetapa) w.push(u.abaixo.subetapa + " subetapa" + (u.abaixo.subetapa === 1 ? "" : "s"));
if (u.abaixo.servico) w.push(u.abaixo.servico + " serviço" + (u.abaixo.servico === 1 ? "" : "s"));
var x = u.abaixo.subetapa ? "subetapa" : "servico";
return { texto: "Nada no detalhe Etapa; " + w.join(" e ") + (u.abaixo.subetapa + u.abaixo.servico === 1 ? " tem" : " têm") + " esse texto.", porta: x };
}
return { texto: "Nada encontrado no cronograma para “" + String(u.texto).trim() + "”.", porta: null };
}
if (u.servicos && v !== "servico") {
var y = [];
Object.keys(u.emServico).forEach(function (z) { if (u.subiram && u.subiram[z]) y.push(u.numeros && u.numeros[z] ? u.numeros[z] : z); });
return { texto: u.servicos + (u.servicos === 1 ? " achado é serviço" : " achados são serviços") + " dentro de " + y.join(" e ") +
" — no detalhe Subetapa " + (u.servicos === 1 ? "ele aparece" : "eles aparecem") + " na subetapa.", porta: "servico" };
}
return { texto: "", porta: null };
},
navegaveis: function (u, v) {
var w = e(u && u.ids);
if (!v || typeof v !== "object") return { ids: w.slice(), fora: 0 };
var x = w.filter(function (y) { return c(v, String(y)); });
return { ids: x, fora: w.length - x.length };
},
textoContador: function (u, v, w) {
if (!String(u == null ? "" : u).trim()) return "";
var x = w ? e(w.ids).length : 0, y = Math.max(0, Math.floor(Number(v) || 0));
var z = x ? (Math.min(y, x - 1) + 1) + " de " + x : "0 de 0";
if (w && w.fora > 0) z += " · " + w.fora + " fora do filtro";
return z;
},
resolver: function (u, v, w) {
v = v || {}; w = w || {};
var x = e(w.L), y = this, z;
var A = o(u);
var B = Object.keys(A).length > 0;
var C = {};
e(u && u.etapas).forEach(function (ja) { if (ja && ja.foraDoPrazo) C[String(ja.id)] = true; });
function D(ja) {
if (!ja) return false;
if (ja.foraDoPrazo === true || ja.foraDoTotal === true) return true;
var ka = ja.etapaId != null ? ja.etapaId : ja.id;
return c(C, String(ka));
}
function E(ja) { return !!ja && (ja.tipo === "extra" || c(A, n(ja))); }
var F = (v.periodo === "semana" || v.periodo === "2semanas") ? this.janela(w.hoje, v.periodo) : null;
var G = {};
if (w.busca) e(w.busca.ids).forEach(function (ja) { G[ja] = true; });
var H = {}, I = [], J = [];
var K = {
critico: { rot: "caminho crítico", f: function (ja, ka) { return ka.critico === true; } },
atrasadas: { rot: "atrasadas no previsto × realizado", precisa: "situacao",
motivo: "Precisa de obra ligada a este orçamento, com diários: sem realizado não há atraso para medir.",
f: function (ja, ka) { return /^atrasada/.test(String(w.situacao[String(ka.id)] || "")); } },
naoConcluidas: { rot: "não concluídas", precisa: "real",
motivo: "Precisa de obra ligada a este orçamento, com diários: sem realizado não dá para saber o que já foi concluído.",
f: function (ja, ka) { var la = String(ka.id); return c(w.real, la) && w.real[la] != null && Number(w.real[la]) < 100; } },
marcos: { rot: "marcos", f: function (ja, ka) { return ka.marco === true && !D(ka); } },
fixadas: { rot: "com data fixada no Gantt",
f: function (ja, ka) { return ja.tipo === "etapa" && !!w.restricoes && c(w.restricoes, String(ka.id)); } },
periodo: { rot: F ? (v.periodo === "semana" ? "esta semana (" + F.rotulo + ")" : "próximas 2 semanas (" + F.rotulo + ")") : "",
f: function (ja, ka) { var la = h(ka.dataInicio), ma = h(ka.dataFim); return !!la && !!ma && la <= F.fim && ma >= F.ini; } },
categorias: { rot: "categoria", f: function (ja, ka) { return e(v.categorias).indexOf(String(ka.categoria == null ? "" : ka.categoria)) >= 0; } },
extras: { rot: v.extras === "so" ? "só tarefas sem preço" : "sem as tarefas sem preço",
f: function (ja) { return v.extras === "so" ? E(ja) : !E(ja); } },
soAchados: { rot: "só os achados da busca", f: function (ja) { return c(G, n(ja)); } }
};
function L(ja) {
if (ja === "periodo") return !!F;
if (ja === "categorias") return e(v.categorias).length > 0;
if (ja === "extras") return (v.extras === "so" || v.extras === "esconder") && B;
if (ja === "soAchados") return !!v.soAchados && !!w.busca && !!String(w.busca.texto || "").trim();
return v[ja] === true;
}
var M = ["critico", "atrasadas", "naoConcluidas", "periodo", "marcos", "fixadas", "categorias", "extras", "soAchados"];
M.forEach(function (ja) {
var ka = K[ja];
if (ka.precisa && !w[ka.precisa]) { H[ja] = ka.motivo; if (L(ja)) I.push({ k: ja, rot: ka.rot, indisponivel: true }); return; }
if (!L(ja)) return;
J.push({ k: ja, f: ka.f });
I.push({ k: ja, rot: ka.rot });
});
var N = {};
["critico", "atrasadas", "naoConcluidas", "marcos", "fixadas"].forEach(function (ja) {
var ka = K[ja];
if (ka.precisa && !w[ka.precisa]) { N[ja] = null; return; }
var la = 0;
for (var ma = 0; ma < x.length; ma++) { var na = m(x[ma]); if (na && ka.f(x[ma], na)) la++; }
N[ja] = la;
});
["semana", "2semanas"].forEach(function (ja) {
var ka = y.janela(w.hoje, ja), la = 0;
for (var ma = 0; ma < x.length; ma++) {
var na = m(x[ma]); if (!na) continue;
var oa = h(na.dataInicio), pa = h(na.dataFim);
if (oa && pa && oa <= ka.fim && pa >= ka.ini) la++;
}
N["periodo:" + ja] = la;
});
N.extras = 0;
for (z = 0; z < x.length; z++) if (E(x[z])) N.extras++;
if (N.marcos === 0 && !H.marcos) H.marcos = "nenhum neste cronograma";
if (N.fixadas === 0 && !H.fixadas) H.fixadas = "nenhuma";
if (!B) H.extras = "nenhuma tarefa sem preço neste cronograma";
var O = { ativo: J.length > 0, manter: null, contexto: {}, fora: {}, visiveis: x.length, total: x.length,
contagem: N, indisponivel: H, rotulos: I, janela: F, passam: 0 };
if (!J.length) return O;
var P = (v.fixos && typeof v.fixos === "object") ? v.fixos : {};
var Q = {}, R = {}, S = {}, T = {};
for (z = 0; z < x.length; z++) {
var U = x[z], V = m(U); if (!V) continue;
var W = n(U), X = true;
for (var Y = 0; Y < J.length && X; Y++) X = !!J[Y].f(U, V);
Q[W] = X;
if (!X && c(P, W) && P[W]) T[W] = true;
}
var Z = {}, _ = {}, $ = null, aa = null;
for (z = 0; z < x.length; z++) {
var ba = x[z], ca = m(ba); if (!ca) continue;
var da = n(ba);
if (ba.tipo === "etapa") { $ = da; aa = null; }
else if (ba.tipo === "folha") { Z[da] = $; aa = da; }
else if (ba.tipo === "servico") { Z[da] = $; _[da] = aa; }
else if (ba.tipo === "extra") Z[da] = null;
}
for (z = 0; z < x.length; z++) {
var ea = x[z], fa = n(ea);
if (!fa || !(Q[fa] || T[fa])) continue;
R[fa] = true;
O.passam += Q[fa] ? 1 : 0;
var ga = Z[fa], ha = _[fa];
if (ea.tipo !== "etapa" && ga) { R[ga] = true; if (!Q[ga]) S[ga] = true; }
if (ea.tipo === "servico" && ha) { R[ha] = true; if (!Q[ha]) S[ha] = true; }
}
var ia = 0;
for (z = 0; z < x.length; z++) if (R[n(x[z])]) ia++;
O.manter = R; O.contexto = S; O.fora = T; O.visiveis = ia;
return O;
},
textoFaixa: function (u, v) {
if (!u || !u.ativo) return "";
var w = e(u.rotulos).filter(function (y) { return !y.indisponivel; }).map(function (y) { return y.rot; });
var x = "Filtro ligado: " + w.join(" · ") + " — mostrando " + u.visiveis + " de " + u.total + " linha" + (u.total === 1 ? "" : "s");
if (Object.keys(u.contexto || {}).length) x += " (as linhas em cinza aparecem só para situar)";
x += ".";
if (Object.keys(u.fora || {}).length) x += " " + Object.keys(u.fora).length + " linha(s) editada(s) saíram do filtro e continuam na tela até você reaplicar.";
if (v) x += " " + v;
return x;
},
chave: function (u, v) {
u = u || {};
return [u.critico ? 1 : 0, u.atrasadas ? 1 : 0, u.naoConcluidas ? 1 : 0, u.periodo || "tudo", u.marcos ? 1 : 0, u.fixadas ? 1 : 0,
e(u.categorias).join(","), u.extras || "", u.soAchados ? "a:" + (v && v.texto || "") : "", Object.keys(u.fixos || {}).sort().join(",")].join("|");
},
_dep: b
};
a.CronoFiltro = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
