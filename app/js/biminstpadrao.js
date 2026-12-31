/*RA:a1011bd027ea1c228376b658ba83ddfc:2e069d548f02ae923be71f4469808139*/
(function (a) {
"use strict";
function b(k) { return Array.isArray(k) ? k : []; }
function c(k) { return k && typeof k === "object" && !Array.isArray(k) ? k : {}; }
function d(k) { return k == null ? "" : String(k); }
function e(k) { return k == null ? k : JSON.parse(JSON.stringify(k)); }
function f(k, l) {
if (a[k]) return a[k];
if (typeof require === "function") { try { return require(l); } catch (m) { } }
return null;
}
function g() { return f("BimInstPadraoDados", "./biminstpadraodados.js"); }
function h(k, l) {
var m = Number(k); if (!isFinite(m)) return "";
return m.toFixed(l || 0).replace(".", ",");
}
var i = {
dados: function () { return g(); },
pronto: function () { var k = g(); return !!(k && k.sistemas); },
origem: function () { var k = g(); return k ? k.origem : ""; },
sistema: function (k) {
var l = g(), m = l && c(l.sistemas)[k];
return m ? e(m) : null;
},
chaves: function () { var k = g(); return k ? Object.keys(c(k.sistemas)) : []; },
mm: function (k, l) {
var m = g(); if (!m || !m.penas) return null;
var n = m.penas.tabela[String(l)] || m.penas.tabela[String(m.penas.escalaBase)];
return n ? n[k - 1] : null;
},
traco: function (k) {
var l = g(), m = l && c(l.padroesLinha)[k];
return m ? e(m.mm) : null;
},
aplicar: function (k) {
k = k || {};
var l = g(), m = { sistemas: [], linhaUnica: [], modelos: [] };
if (!l || !l.sistemas) return m;
var n = k.BimInst || f("BimInst", "./biminst.js");
var o = k.BimInstNivel || f("BimInstNivel", "./biminstnivel.js");
var p = k.BimModeloVista || a.BimModeloVista || null;
var q = a.HidCores || (typeof require === "function" ? require("./bimcoreshid.js") : null);
Object.keys(l.sistemas).forEach(function (r) {
var s = l.sistemas[r];
if (n && n.SISTEMAS && n.SISTEMAS[r]) {
n.SISTEMAS[r].cor = (q && q.doSistema(r)) || s.cor;
n.SISTEMAS[r].linha = { pena: s.pena, mm: s.mm, padrao: s.padrao };
m.sistemas.push(r);
}
if (o && o.ESTILO_SIS) {
var t = q && q.doSistema(r);
o.ESTILO_SIS[r] = { cor: t || s.cor, mm: s.mm, pena: s.pena, padrao: s.padrao, contorno: t || s.corContorno || null };
m.linhaUnica.push(r);
}
});
if (p && p.MODELOS_RA) {
this.modelosVista2d().forEach(function (r) { p.MODELOS_RA[r.id] = r; m.modelos.push(r.id); });
}
return m;
},
modelosVista2d: function () {
var k = g(); if (!k) return [];
return Object.keys(c(k.modelos)).map(function (l) { return k.modelos[l]; })
.filter(function (l) { return l.tipoVista !== "3d" && l.tipoVista !== "isometrico"; })
.map(function (l) {
var m = { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, vg: true, filtros: true };
if (l.valores && l.valores.faixa) m.faixa = true;
return { id: l.id, nome: l.nome, tipoVista: l.tipoVista, ra: true, inst: true, origem: k.origem, campos: m, valores: e(l.valores) };
});
},
modelosVista: function () { var k = g(); return k ? Object.keys(c(k.modelos)).map(function (l) { return e(k.modelos[l]); }) : []; },
modelo: function (k) { var l = g(), m = l && c(l.modelos)[k]; return m ? e(m) : null; },
conjuntos: function () {
var k = g(); if (!k) return [];
return Object.keys(c(k.filtros)).filter(function (l) { return k.filtros[l].tipo === "sistema"; }).map(function (l) {
var m = k.filtros[l], n = b(m.nomes).map(function (o) { return { campo: "sistemaNome", oper: "contem", valor: o }; });
return { id: l, nome: m.nome, tipo: "busca", padrao: true, regra: { op: "ou", cond: n }, cor: m.ov && m.ov.cor ? String(m.ov.cor).toLowerCase() : "" };
});
},
filtro: function (k) { var l = g(), m = l && c(l.filtros)[k]; return m ? e(m) : null; },
filtroDoSistema: function (k) {
var l = g(); if (!l) return null;
var m = Object.keys(c(l.filtros)).filter(function (n) { return l.filtros[n].tipo === "sistema" && b(l.filtros[n].sistemas).indexOf(k) >= 0; });
return m[0] || null;
},
sobreposicao: function (k, l) {
var m = this.modelo(k), n = this.filtroDoSistema(l);
if (!m || !n) return null;
var o = c(c(m.valores).filtros)[n];
return Object.keys(o).length ? e(o) : null;
},
mapaAvisos: function (k, l) {
var m = g(), n = { mapa: {}, porFiltro: {} }; if (!m) return n;
var o = {}, p = {}, q = 0, r = {};
Object.keys(c(m.filtros)).forEach(function (v) { var w = m.filtros[v]; if (w.tipo === "aviso") { p[v] = q++; b(w.verificacao).forEach(function (x) { o[x] = v; }); } });
function s(v, w) { if (r[v] == null || p[w] < r[v]) { n.mapa[v] = m.filtros[w].ov.cor; r[v] = p[w]; } }
b(k).forEach(function (v) {
var w = o[v.tipo]; if (!w) return;
n.porFiltro[w] = (n.porFiltro[w] || 0) + 1;
b(v.ids).forEach(function (x) { s(x, w); });
});
var t = o.tuboLongo, u = t ? m.filtros[t].limite_m : null;
if (t && u > 0) b(l).forEach(function (v) {
if (!(v && v.comprimento > u)) return;
s(v.id, t); n.porFiltro[t] = (n.porFiltro[t] || 0) + 1;
});
return n;
},
rotuloTrecho: function (k) {
var l = g(); if (!l || !l.rotulos) return null;
var m = c(l.sistemas)[k.sistema], n = l.rotulos.tubo, o = n.porSistema[k.sistema] || n.porGrupo[m ? m.grupo : ""] || n.padrao;
if (k.vertical && n.vertical) o = n.vertical;
var p = o.formato;
var q = { abrev: m ? m.abrev : "", dn: d(k.dn), i: k.inclinacao != null && isFinite(+k.inclinacao) ? h(k.inclinacao, n.casasInclinacao) : "",
comp: k.comprimento != null ? h(k.comprimento, n.casasComprimento) : "", codigo: d(k.codigo) };
p = p.replace(/\[([^\]]*)\]/g, function (r, s) {
var t = false; s.replace(/\{(\w+)\}/g, function (u, v) { if (!q[v]) t = true; return u; });
return t ? "" : s;
});
return p.replace(/\{(\w+)\}/g, function (r, s) { return q[s] != null ? q[s] : ""; }).replace(/\s+/g, " ").trim();
},
rotuloPeca: function (k) {
var l = g(); if (!l || !l.rotulos) return null;
var m = c(l.rotulos.pecas);
if (typeof k === "string") {
var n = m[k]; if (!n) return null;
var o = []; String(n.formato).replace(/\{(\w+)\}/g, function (t, u) { if (o.indexOf(u) < 0) o.push(u); return t; });
return { formato: n.formato, cor: n.cor || null, altura_mm: n.altura_mm || null, campos: o };
}
k = c(k);
var p = (k.tipo && m[k.tipo]) || l.rotulos.peca, q = p.formato, r = {};
Object.keys(k).forEach(function (t) { if (k[t] != null && k[t] !== "") r[t] = d(k[t]); });
var s = q.replace(/\[([^\]]*)\]/g, function (t, u) { var v = false; u.replace(/\{(\w+)\}/g, function (w, x) { if (!r[x]) v = true; return w; }); return v ? "" : u; });
return s.replace(/\{(\w+)\}/g, function (t, u) { return r[u] || ""; }).replace(/\s+/g, " ").trim();
},
corSistema: function (k) { var l = this.sistema(k); return l ? l.cor : null; },
corPreenchimentoPlanta: function (k) { var l = this.sistema(k); return l && l.corPreenchimento ? l.corPreenchimento : null; },
estiloConexaoPlanta: function () { var k = g(); return k && k.planta && k.planta.conexao ? e(k.planta.conexao) : null; },
estiloCaixaPlanta: function () { var k = g(); return k && k.planta && k.planta.caixa ? e(k.planta.caixa) : null; },
temSeta: function (k) { var l = g(); return !!(l && l.rotulos && b(l.rotulos.setaFluxo.sistemas).indexOf(k) >= 0); },
texto: function () { var k = g(); return k && k.rotulos ? e(k.rotulos.texto) : null; },
legenda: function (k) {
var l = g(); if (!l) return [];
var m = {}; b(k).forEach(function (o) { m[o] = 1; });
var n = this;
return b(l.ordemLegenda).filter(function (o) { return m[o] && l.sistemas[o]; }).map(function (o) {
var p = l.sistemas[o];
return { sistema: o, nome: p.nome, abrev: p.abrev, cor: p.cor, pena: p.pena, mm: p.mm, padrao: p.padrao, traco: n.traco(p.padrao) || [], seta: n.temSeta(o),
texto: p.nome + " (" + p.abrev + ")" + (n.temSeta(o) ? " - seta = sentido do escoamento" : "") };
});
},
modoCorPadrao: function () { var k = g(); return k && k.aplicacao ? k.aplicacao.modoCorPadrao : null; }
};
if (typeof module !== "undefined" && module.exports) module.exports = i;
a.BimInstPadrao = i;
if (typeof window !== "undefined") {
try { i.aplicar(); } catch (k) { }
var j = 0;
(function k() {
if (a.BimModeloVista && a.BimModeloVista.MODELOS_RA) { try { i.aplicar(); } catch (l) {} return; }
if (++j < 240) setTimeout(k, 500);
})();
}
})(typeof window !== "undefined" ? window : globalThis);
