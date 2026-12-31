/*RA:a674dc144c5f0ebe3adc8fade38e95ee:303248419e8d7ca7f96097fa9b782317*/
(function (a) {
"use strict";
function b(k) { return Array.isArray(k) ? k : []; }
function c(k) { return k == null ? "" : String(k); }
function d(k) { return k && typeof k === "object" && !Array.isArray(k) ? k : {}; }
function e(k) { return k == null ? k : JSON.parse(JSON.stringify(k)); }
function f(k, l) {
if (a[k]) return a[k];
if (typeof require === "function") { try { return require(l); } catch (m) {} }
return null;
}
function g() { return f("BimModeloVista", "./bimmodelovista.js"); }
var h = { planta: 1, forro: 1, estrutural: 1 };
var i = { so: "Duplicar", detalhes: "Duplicar com detalhes", dependente: "Duplicar como dependente" };
var j = {
MODOS_DUP: i,
_nomeCopia: function (k, l, m, n) {
var o = {};
Object.keys(d(k && k.vistas)).forEach(function (r) { o[c(k.vistas[r].nome).toLowerCase()] = 1; });
b(n).forEach(function (r) { o[c(r).toLowerCase()] = 1; });
var p = 1, q = l + " " + m + " " + p;
while (o[q.toLowerCase()]) q = l + " " + m + " " + (++p);
return q;
},
duplicar: function (k, l, m, n, o) {
o = o || {};
var p = g();
if (!i[m]) return { ok: false, erro: "Modo de duplicação desconhecido." };
if (!l || !l.id) return { ok: false, erro: "Vista de origem não encontrada." };
var q = l;
if (m === "dependente") {
if (l.depId && d(k && k.vistas)[l.depId]) q = k.vistas[l.depId];
if (q.tipo === "desenho") return { ok: false, erro: "A vista de desenho não tem dependente: ela é um papel em branco." };
}
var r = p.normVista(e(l));
r.id = n;
var s = c(q.nome) || p.TIPOS[r.tipo];
r.nome = this._nomeCopia(k, s, m === "dependente" ? "Dependente" : "Cópia", o.extras);
if (r.tipo === "corte") r.marca = null;
var t = [];
if (m === "so") { delete r.depId; }
if (m === "detalhes") {
delete r.depId;
b(o.anotacoes).forEach(function (u, v) {
if (!u || !u.tipo) return;
var w = e(u); w.op = "anot2d"; w.id = o.novoIdAnot ? o.novoIdAnot(v, u) : (n + "-a" + v); w.vista = n;
delete w.calc; delete w.violada; delete w.orfa;
t.push(w);
});
}
if (m === "dependente") {
r.depId = q.id;
r.modeloId = null;
if (q.linha) r.linha = e(q.linha);
if (q.nivelId != null) r.nivelId = q.nivelId;
}
return { ok: true, vista: r, opsAnot: t, modo: m };
},
raizAnotacao: function (k, l) {
var m = d(k && k.vistas)[l];
return m && m.depId && d(k.vistas)[m.depId] ? m.depId : l;
},
dependentesDe: function (k, l) {
return Object.keys(d(k && k.vistas)).filter(function (m) { return k.vistas[m] && k.vistas[m].depId === l; });
},
podeExcluir: function (k, l, m) {
m = m || {};
var n = d(k && k.vistas)[l];
if (!n && !m.nativa) return { ok: false, codigo: "inexistente", motivo: "Vista não encontrada." };
if (m.nativa) return { ok: false, codigo: "nativa", motivo: "Esta vista é automática (a planta do nível ou o corte traçado): ela sai quando o nível ou o corte sai." };
var o = [l].concat(this.dependentesDe(k, l));
if (m.ativa && o.indexOf(m.ativa) >= 0) return { ok: false, codigo: "ativa", motivo: "Esta vista está aberta na tela. Troque para outra vista antes de excluir." };
if (n.tipo === "planta") {
var p = b(m.plantas).filter(function (q) { return q && q.tipo === "planta" && String(q.nivelId) === String(n.nivelId) && o.indexOf(q.id) < 0; });
if (!p.length) return { ok: false, codigo: "ultima", motivo: "Esta é a última planta de piso do nível: o nível não pode ficar sem planta. Crie outra antes de excluir esta." };
}
return { ok: true, ids: this.idsDaExclusao(k, l) };
},
idsDaExclusao: function (k, l) {
var m = d(k && k.vistas), n = [l];
Object.keys(m).forEach(function (o) { if (o !== l && (m[o].depId === l || m[o].paiId === l) && n.indexOf(o) < 0) n.push(o); });
return n;
},
linhaVG: function (k, l, m) {
var n = g(), o = d(d(m && m.categorias)[k]), p = d(d(l && l.objProj)[k]), q = d(d(l && l.vg)[k]);
var r = n.estiloCategoria(k, l, m, null);
var s = function (t, u) { return q[u] != null ? "vista" : p[t] != null ? "projeto" : "ra"; };
return {
id: k, nome: o.nome || k,
visivel: r.visivel, meioTom: r.meioTom, transp: r.transp || 0,
penaProj: r.proj, penaCorte: r.corte, cor: r.cor, padrao: r.padrao,
pcPad: r.preench, pcCor: r.corPreench || "", psPad: r.preenchSup || "", psCor: r.corPreenchSup || "",
origem: {
penaProj: s("penaProj", "penaProj"), penaCorte: s("penaCorte", "penaCorte"), cor: s("cor", "cor"),
padrao: s("padraoLinha", "padrao"), pcPad: s("preenchimento", "pcPad"), pcCor: q.pcCor ? "vista" : p.corPreench ? "projeto" : "ra"
},
mexida: Object.keys(q).length > 0
};
},
nomeModeloLivre: function (k, l, m) {
var n = c(l).trim().toLowerCase(); if (!n) return false;
var o = g();
if (Object.keys(o.MODELOS_RA).some(function (p) { return p !== m && c(o.MODELOS_RA[p].nome).toLowerCase() === n; })) return false;
return !Object.keys(d(k && k.modelos)).some(function (p) { return p !== m && c(k.modelos[p].nome).toLowerCase() === n; });
},
_nomeModeloUnico: function (k, l) {
var m = c(l).trim() || "Modelo de vista", n = 1, o = m;
while (!this.nomeModeloLivre(k, m)) m = o + " " + (++n);
return m;
},
criarModelo: function (k, l, m, n) {
var o = g(); if (!o.TIPOS[m]) return { ok: false, erro: "Tipo de vista desconhecido." };
var p = c(l).trim();
if (p && !this.nomeModeloLivre(k, p)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + p + "”." };
var q = p || this._nomeModeloUnico(k, "Modelo de vista");
var r = o.vistaPadrao(m);
var s = o.normModelo({ id: n, nome: q, tipoVista: m, campos: { escala: true, nivelDetalhe: true }, valores: { escala: r.escala, nivelDetalhe: r.nivelDetalhe } });
k.modelos = k.modelos || {}; k.modelos[n] = s;
return { ok: true, modelo: s };
},
duplicarModelo: function (k, l, m, n) {
var o = g(), p = o.modelo(k, l); if (!p) return { ok: false, erro: "Modelo de vista não encontrado." };
var q = c(n).trim();
if (q && !this.nomeModeloLivre(k, q)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + q + "”." };
var r = o.normModelo({ id: m, nome: q || this._nomeModeloUnico(k, c(p.nome) + " (cópia)"), tipoVista: p.tipoVista, campos: e(p.campos), valores: e(p.valores) });
r.ra = false;
k.modelos = k.modelos || {}; k.modelos[m] = r;
return { ok: true, modelo: r };
},
renomearModelo: function (k, l, m) {
var n = g(), o = n.modelo(k, l);
if (!o) return { ok: false, erro: "Modelo de vista não encontrado." };
if (o.ra) return { ok: false, erro: "Os modelos da RA não se renomeiam: duplique para editar." };
var p = c(m).trim().slice(0, 80);
if (!p) return { ok: false, erro: "O nome do modelo não pode ficar vazio." };
if (!this.nomeModeloLivre(k, p, l)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + p + "”." };
o.nome = p; return { ok: true, nome: p };
},
usoDoModelo: function (k, l) {
return Object.keys(d(k && k.vistas)).filter(function (m) { return k.vistas[m] && k.vistas[m].modeloId === l; });
},
excluirModelo: function (k, l, m) {
var n = g(), o = n.modelo(k, l);
if (!o) return { ok: false, erro: "Modelo de vista não encontrado." };
if (o.ra) return { ok: false, erro: "Os modelos da RA não se excluem." };
var p = this.usoDoModelo(k, l);
if (p.length && m === undefined) return { ok: false, codigo: "emUso", uso: p, erro: "O modelo está em uso por " + p.length + (p.length === 1 ? " vista" : " vistas") + ": escolha o modelo substituto." };
var q = null;
if (p.length && m) {
q = n.modelo(k, m);
if (!q || q.id === l) return { ok: false, erro: "Modelo substituto inválido." };
var r = p.every(function (s) { return n.modelos(k, k.vistas[s].tipo).some(function (t) { return t.id === q.id; }); });
if (!r) return { ok: false, erro: "O modelo substituto não serve para todos os tipos de vista que usam este." };
}
p.forEach(function (s) {
var t = k.vistas[s];
if (q) t.modeloId = q.id;
else {
var u = n.efetivo(t, k);
Object.keys(o.campos).forEach(function (v) {
if (o.campos[v] && u[v] !== undefined) {
t[v] = e(u[v]);
if (v === "disciplina") t.discExp = true;
}
});
t.modeloId = null;
}
});
delete k.modelos[l];
return { ok: true, uso: p, substituto: q ? q.id : null };
},
editarModelo: function (k, l, m) {
var n = g(), o = d(k && k.modelos)[l];
if (!o) return { ok: false, erro: n.modelo(k, l) ? "Os modelos da RA são só leitura: duplique para editar." : "Modelo de vista não encontrado." };
m = d(m);
if (m.nome != null) { var p = this.renomearModelo(k, l, m.nome); if (!p.ok) return p; }
var q = e(o.campos), r = e(o.valores);
Object.keys(d(m.campos)).forEach(function (t) {
if (!n.CAMPOS[t]) return;
if (n.CAMPOS[t].so && !n.CAMPOS[t].so[o.tipoVista]) return;
if (m.campos[t]) { q[t] = true; if (r[t] === undefined) { var u = n.vistaPadrao(o.tipoVista); r[t] = e(t === "fase" || t === "filtroFase" ? (t === "fase" ? "" : "tudo") : u[t]); } }
else { delete q[t]; delete r[t]; }
});
Object.keys(d(m.valores)).forEach(function (t) { if (q[t]) r[t] = e(m.valores[t]); });
var s = n.normModelo({ id: l, nome: o.nome, tipoVista: o.tipoVista, campos: q, valores: r });
k.modelos[l] = s;
return { ok: true, modelo: s };
},
aplicarModelo: function (k, l, m, n) {
var o = g(), p = o.modelo(k, l);
if (!p) return { ok: false, erro: "Modelo de vista não encontrado." };
var q = [], r = [];
b(m).forEach(function (s) {
var t = d(k.vistas)[s];
if (!t) { r.push({ id: s, motivo: "vista não encontrada" }); return; }
if (t.depId) { r.push({ id: s, motivo: "vista dependente: ela segue a mãe" }); return; }
if (!o.modelos(k, t.tipo).some(function (u) { return u.id === p.id; })) { r.push({ id: s, motivo: "o modelo é de outro tipo de vista" }); return; }
if (n === "ligar") o.vincularModelo(t, p.id); else o.aplicarModelo(t, p);
q.push(s);
});
return { ok: q.length > 0, aplicadas: q, ignoradas: r, erro: q.length ? "" : "Nenhuma vista recebeu o modelo." };
},
chaveEstiloObj: function (k, l) { return l ? k + "/" + l : k; },
estiloObjetoEfetivo: function (k, l, m, n) {
var o = d(d(k && k.categorias)[m]), p = n ? d(d(o.subcategorias)[n]) : {}, q = d(d(l)[m]), r = n ? d(d(l)[m + "/" + n]) : {};
function s(z) {
if (r[z] != null) return { v: r[z], de: "projeto" };
if (n && p[z] != null) return { v: p[z], de: "ra" };
if (q[z] != null) return { v: q[z], de: "projeto" };
return { v: o[z], de: "ra" };
}
var t = s("penaProj"), u = s("penaCorte"), v = s("padraoLinha"), w = s("cor"), x = s("preenchimento"), y = s("corPreench");
return { penaProj: t.v || 2, penaCorte: u.v || 3, padraoLinha: v.v || "continua", cor: w.v || "#000000", preenchimento: x.v || "vazio", corPreench: y.v || "",
origem: { penaProj: t.de, penaCorte: u.de, padraoLinha: v.de, cor: w.de, preenchimento: x.de, corPreench: y.de }, mexido: !!(Object.keys(r).length || (!n && Object.keys(q).length)) };
},
definirEstiloObj: function (k, l, m) {
var n = g(); k.estilosObj = k.estilosObj || {};
if (!/^[A-Za-z0-9_]+(\/[^\/]{1,60})?$/.test(c(l))) return { ok: false, erro: "Categoria inválida." };
var o = n.normEstiloObj(Object.assign({}, d(k.estilosObj[l]), d(m)));
if (o) k.estilosObj[l] = o; else delete k.estilosObj[l];
return { ok: true, estilo: o };
},
redefinirEstiloObj: function (k, l, m) {
var n = k.estilosObj = k.estilosObj || {}, o = 0;
Object.keys(n).forEach(function (p) { if (p === l || (m && p.indexOf(l + "/") === 0)) { delete n[p]; o++; } });
return { ok: true, n: o };
},
faseDaVista: function (k, l) {
var m = d(l);
return { fase: k && k.fase ? k.fase : (m.fase || null), filtro: k && k.filtroFase ? k.filtroFase : (m.filtro || "tudo"), propria: !!(k && k.fase) };
}
};
a.BimVistasMotor = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
