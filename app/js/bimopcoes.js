/*RA:c4acbebdd55a52528c79191957c2b915:c2f836d92a73e077c6b9961405f2ee72*/
(function (a) {
"use strict";
function b(o, p) {
if (a[o]) return a[o];
if (typeof require === "function") { try { return require(p); } catch (q) {} }
return null;
}
function c(o) { return Array.isArray(o) ? o : []; }
function d(o) { return o == null ? "" : String(o); }
function e(o) { return Math.round((Number(o) + 1e-9) * 100) / 100; }
function f(o) { return Math.round(Number(o) * 10000) / 10000; }
var g = [["caixas", "ordem"], ["fams", "ordemF"], ["cobs", "ordemC"], ["vols", "ordemV"], ["forros", "ordemFo"]];
function h(o, p) {
g.forEach(function (q) { var r = o[q[0]] || {}; Object.keys(r).forEach(function (s) { if (r[s]) p(r[s], s, q); }); });
}
function i(o, p) {
var q = String(p);
for (var r = 0; r < g.length; r++) { var s = o[g[r][0]] || {}; if (s[q]) return s[q]; }
return null;
}
function j(o, p) {
for (var q = 0; q < g.length; q++) {
var r = o[g[q][0]] || {}; if (!r[p]) continue;
delete r[p];
if (g[q][1] && Array.isArray(o[g[q][1]])) { var s = o[g[q][1]].indexOf(p); if (s >= 0) o[g[q][1]].splice(s, 1); }
return true;
}
return false;
}
function k(o) { return o.ext.opcoes || (o.ext.opcoes = { conjuntos: {}, ordemC: [], opcoes: {} }); }
var l = ["caixas", "coberturas", "familias", "volumes", "forros"];
var m = {
escolhaPadrao: function (o) {
var p = {};
c(o && o.opcoes && o.opcoes.conjuntos).forEach(function (q) { if (q.principal) p[q.id] = q.principal; });
return p;
},
conjuntoDe: function (o, p) {
var q = c(o && o.opcoes && o.opcoes.conjuntos);
for (var r = 0; r < q.length; r++) if (c(q[r].opcoes).some(function (s) { return s.id === p; })) return q[r];
return null;
},
escolhaAtual: function (o) {
var p = o && o.opcoesEscolha;
if (!p) { try { p = typeof m.escolhaVista === "function" ? m.escolhaVista() : null; } catch (s) { p = null; } }
var q = {}, r = m.escolhaPadrao(o);
Object.keys(r).forEach(function (s) { q[s] = r[s]; });
c(o && o.opcoes && o.opcoes.conjuntos).forEach(function (s) {
var t = p && p[s.id];
if (t && c(s.opcoes).some(function (u) { return u.id === t; })) q[s.id] = t;
});
return q;
},
escolhaVista: null,
visivel: function (o, p, q) {
if (!o || !o.opcaoProjeto) return true;
var r = m.conjuntoDe(p, o.opcaoProjeto); if (!r) return true;
var s = q && q[r.id] ? q[r.id] : r.principal;
return s === o.opcaoProjeto;
},
filtrar: function (o, p) {
if (!o || !o.opcoes || !c(o.opcoes.conjuntos).length) return o;
var q = {}, r = m.escolhaPadrao(o);
Object.keys(r).forEach(function (u) { q[u] = r[u]; });
if (p) Object.keys(p).forEach(function (u) { q[u] = p[u]; });
var s = {}, t = {};
Object.keys(o).forEach(function (u) { s[u] = o[u]; });
l.forEach(function (u) {
if (!Array.isArray(o[u])) return;
s[u] = o[u].filter(function (v) { var w = m.visivel(v, o, q); if (!w && v && v.id != null) t[String(v.id)] = 1; return w; });
});
if (Array.isArray(s.familias)) s.familias = s.familias.filter(function (u) { return !(u && u.host && t[String(u.host.id)]); });
s.opcoesEscolha = q;
return s;
},
opConjunto: function (o, p) {
if (!d(p).trim()) return { ok: false, motivo: "O conjunto precisa de nome." };
var q = {}; c(o && o.opcoes && o.opcoes.conjuntos).forEach(function (t) { q[t.id] = 1; });
var r = 1; while (q["C" + r]) r++;
var s = "C" + r;
return { ok: true, id: s, op: { op: "lote", id: "opc-" + s, origem: "opcoes", ops: [
{ op: "opcoes", acao: "conjunto", id: s, nome: d(p).trim().slice(0, 80) },
{ op: "opcoes", acao: "opcao", id: s + ".1", conjunto: s, nome: "Opção 1", principal: true }] } };
},
opOpcao: function (o, p, q) {
var r = c(o && o.opcoes && o.opcoes.conjuntos).filter(function (u) { return u.id === p; })[0];
if (!r) return { ok: false, motivo: "Conjunto não encontrado: " + p + "." };
var s = {}; c(r.opcoes).forEach(function (u) { s[u.id] = 1; });
var t = c(r.opcoes).length + 1; while (s[r.id + "." + t]) t++;
return { ok: true, id: r.id + "." + t, op: { op: "opcoes", acao: "opcao", id: r.id + "." + t, conjunto: r.id, nome: d(q).trim().slice(0, 80) || ("Opção " + t) } };
},
opIncluir: function (o, p, q) {
if (!m.conjuntoDe(o, p)) return { ok: false, motivo: "Opção não encontrada: " + p + "." };
var r = c(q).map(String).filter(function (s, t, u) { return s && u.indexOf(s) === t; });
if (!r.length) return { ok: false, motivo: "Selecione as peças que vão para a opção." };
return { ok: true, op: { op: "opcoes", acao: "incluir", id: p, ids: r } };
},
orcamento: function (o, p, q, r, s) {
var t = b("OrcModelo", "./orcmodelo.js"); if (!t) return null;
var u = {}; Object.keys(s || {}).forEach(function (v) { u[v] = s[v]; });
u.escolhaOpcoes = p || {};
return t.doModelo(o, q, r, u);
},
comparar: function (o, p, q, r, s, t) {
var u = m.conjuntoDe(o, p), v = m.conjuntoDe(o, q);
if (!u || !v) return { ok: false, motivo: "Escolha duas opções do projeto." };
if (p === q) return { ok: false, motivo: "Escolha duas opções diferentes." };
var w = {}, x = {}; w[u.id] = p; x[v.id] = q;
var y = m.orcamento(o, w, r, s, t), z = m.orcamento(o, x, r, s, t);
if (!y || !z) return { ok: false, motivo: "O motor do orçamento (js/orcmodelo.js) não carregou." };
function A(I, J) { var K = c(I.opcoes).filter(function (L) { return L.id === J; })[0]; return I.nome + " : " + (K ? K.nome : J); }
function B(I, J, K) { var L = I.resumo; return { opcao: J, nome: A(K, J), total: L.custo.total, mo: L.custo.mo, mat: L.custo.mat, eq: L.custo.eq, horas: L.horasTotal, pendencias: I.pendencias.length }; }
var C = {}, D = [];
function E(I, J) {
I.porComposicao.forEach(function (K) {
if (K.status !== "ok") return;
var L = K.codigo + "|" + K.unidade, M = C[L];
if (!M) { M = C[L] = { codigo: K.codigo, descricao: K.descricao, unidade: K.unidade, qa: 0, qb: 0, ta: 0, tb: 0 }; D.push(L); }
M["q" + J] = f(M["q" + J] + K.quantidade); M["t" + J] = e(M["t" + J] + K.custo.total);
});
}
E(y, "a"); E(z, "b");
var F = D.map(function (I) { var J = C[I]; J.dif = e(J.tb - J.ta); return J; }).filter(function (I) { return Math.abs(I.dif) > 0.004 || Math.abs(I.qa - I.qb) > 1e-6; });
var G = B(y, p, u), H = B(z, q, v);
return { ok: true, a: G, b: H, diferenca: e(H.total - G.total), linhas: F };
},
_aplicar: function (o, p) {
if (!o || o.op !== "opcoes") return false;
var q = b("BimEdit", "./bimedit.js");
if (q && q.opP10Valida && !q.opP10Valida(o)) return false;
var r = k(p), s = o.id != null ? String(o.id) : null;
if (o.acao === "conjunto") {
if (!r.conjuntos[s]) { r.conjuntos[s] = { id: s, nome: d(o.nome).trim().slice(0, 80), opcoes: [], principal: null }; r.ordemC.push(s); }
else r.conjuntos[s].nome = d(o.nome).trim().slice(0, 80);
return true;
}
if (o.acao === "opcao") {
var t = r.conjuntos[String(o.conjunto)]; if (!t) return false;
if (r.opcoes[s] && r.opcoes[s].conjunto !== t.id) return false;
if (!r.opcoes[s]) { r.opcoes[s] = { id: s, conjunto: t.id, nome: "" }; t.opcoes.push(s); }
r.opcoes[s].nome = d(o.nome).trim().slice(0, 80);
if (o.principal === true || !t.principal) t.principal = s;
return true;
}
if (o.acao === "principal") { var u = r.opcoes[s]; if (!u) return false; r.conjuntos[u.conjunto].principal = s; return true; }
if (o.acao === "incluir") {
if (!r.opcoes[s]) return false;
var v = false;
c(o.ids).forEach(function (D) { var E = i(p, D); if (E) { E.opcaoProjeto = s; v = true; } });
return v;
}
if (o.acao === "retirar") {
c(o.ids).forEach(function (D) { var E = i(p, D); if (E) delete E.opcaoProjeto; });
return true;
}
if (o.acao === "apagar") {
if (r.opcoes[s]) {
var w = r.opcoes[s], x = r.conjuntos[w.conjunto], y = [];
h(p, function (D, E) { if (D.opcaoProjeto === s) y.push(E); });
y.forEach(function (D) { j(p, D); });
delete r.opcoes[s]; x.opcoes = x.opcoes.filter(function (D) { return D !== s; });
if (x.principal === s) x.principal = x.opcoes[0] || null;
return true;
}
if (r.conjuntos[s]) {
var z = r.conjuntos[s], A = [];
h(p, function (D, E) { if (z.opcoes.indexOf(D.opcaoProjeto) >= 0) A.push(E); });
A.forEach(function (D) { j(p, D); });
z.opcoes.forEach(function (D) { delete r.opcoes[D]; });
delete r.conjuntos[s]; r.ordemC = r.ordemC.filter(function (D) { return D !== s; });
return true;
}
return false;
}
if (o.acao === "aceitar") {
var B = r.conjuntos[s]; if (!B || !B.principal) return false;
var C = [];
h(p, function (D, E) {
if (D.opcaoProjeto === B.principal) delete D.opcaoProjeto;
else if (B.opcoes.indexOf(D.opcaoProjeto) >= 0) C.push(E);
});
C.forEach(function (D) { j(p, D); });
B.opcoes.forEach(function (D) { delete r.opcoes[D]; });
delete r.conjuntos[s]; r.ordemC = r.ordemC.filter(function (D) { return D !== s; });
return true;
}
return false;
},
_fim: function (o, p) {
var q = o.ext.opcoes; if (!q) return;
var r = {};
l.forEach(function (s) { c(p[s]).forEach(function (t) { if (t && t.opcaoProjeto) (r[t.opcaoProjeto] = r[t.opcaoProjeto] || []).push(String(t.id)); }); });
p.opcoes = { conjuntos: q.ordemC.map(function (s) {
var t = q.conjuntos[s];
return { id: s, nome: t.nome, principal: t.principal, opcoes: t.opcoes.map(function (u) { return { id: u, nome: q.opcoes[u].nome, principal: t.principal === u, ids: (r[u] || []).slice() }; }) };
}) };
l.forEach(function (s) {
c(p[s]).forEach(function (t) {
if (!t || !t.opcaoProjeto) return;
var u = q.opcoes[t.opcaoProjeto];
if (!u) { delete t.opcaoProjeto; return; }
var v = q.conjuntos[u.conjunto];
t._opcaoNome = v.nome + " : " + u.nome + (v.principal === u.id ? " (principal)" : "");
});
});
}
};
var n = b("BimEdit", "./bimedit.js");
if (n && n.estender) n.estender({
nome: "P10-opcoes",
aplicar: function (o, p) { return m._aplicar(o, p); },
fim: function (o, p) { m._fim(o, p); },
valida: function (o) { if (!o || o.op !== "opcoes") return undefined; var p = b("BimEdit", "./bimedit.js"); return p && p.opP10Valida ? p.opP10Valida(o) : true; }
});
a.BimOpcoes = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
