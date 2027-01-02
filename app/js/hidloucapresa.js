/*RA:a6977d88bda4b1f1de1d84427052ed9c:6cc83641eed531099d486373ed422089*/
(function (a) {
"use strict";
var b = "orcapro_bim_loucas_presas", c = {}, d = [], e = [], f = "loucas-presas", g = /^bancada_/, h = { "hid-ducha-eletrica": 1 };
function i(s) { return Array.isArray(s) ? s : []; }
function j(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { return null; } } return null; }
function k(s) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(s); } catch (t) {} }
function l(s) { return String(s).replace(/^edit:/, ""); }
function m() { try { return a.localStorage ? a.localStorage.getItem(b) !== "0" : true; } catch (s) { return true; } }
function n(s) { if (!/^edit:/.test(String(s))) return null; try { return a.BIM && a.BIM.famDaPeca ? a.BIM.famDaPeca(l(s)) : null; } catch (t) { return null; } }
function o(s, t) {
if (!s || !s.famId) return false;
if (h[s.famId]) return true;
var u = j("HidKit", "./hidkit.js"), v = j("HidFamilias", "./hidfamilias.js"), w = u ? u.tipoDaFamilia(s.famId, s.tipoId) : null, x = null;
if (w && g.test(w)) { try { return i((t(s.famId, s.tipoId, s.inst) || {}).conectores).length > 0; } catch (y) { return false; } }
if (w) return true;
try { x = v && v.porId ? v.porId(s.famId) : null; } catch (y) { x = null; }
return !!(x && x.categoria === "loucas");
}
function p() { return function (s, t, u) { return a.BIM.familiaAvaliar(s, t, u); }; }
function q(s) { if (!m() || !s || c[l(s)]) return false; var t = n(s); return !!t && o(t, p()); }
var r = {
ID: f, ehLouca: o, ligada: m, presa: q,
solta: function (s) { return !!c[l(s)]; },
clique: function (s, t, u) {
u = u || {}; if (!s || u.ctrl || !q(s) || i(u.sel).indexOf(s) >= 0) return { u: s, presa: null };
var v = i(t).filter(function (w) { return w && w !== s && !q(w) && (typeof u.ehInst === "function" ? u.ehInst(w) : false); })[0] || null;
return { u: v, presa: v ? null : s };
},
janela: function (s) { var t = []; d = []; i(s).forEach(function (u) { if (q(u)) d.push(u); else t.push(u); }); return t; },
_selecaoMudou: function () { e = d; d = []; },
presas: function () { return e.slice(); },
mostrar: function (s) {
e = [s];
try { if (a.BimInstCon) a.BimInstCon.aoSelecionar([s]); } catch (t) {}
try { if (a.BIM && a.BIM.mostrarFicha) a.BIM.mostrarFicha(s); } catch (t) {}
try { if (a.BimPecaPresa && !(a.BimInstCon && a.BimInstCon._marcas && a.BimInstCon._marcas.length)) a.BimPecaPresa.avisar(s, null); } catch (t) {}
k("Peça presa: clique num ponto (+) para puxar o tubo dali. Para mover ou apagar a peça, clique em Peça presa: clique aqui para liberar.");
return true;
},
textoJanela: function () { return d.length || e.length ? " " + (d.length || e.length) + " louça(s) e metal(is) presos ficaram de fora." : ""; },
ligar: function (s) {
s = !!s; try { a.localStorage.setItem(b, s ? "1" : "0"); } catch (v) {}
if (s) c = {};
try { if (a.BimRibbon && a.BimRibbon.setAtivo) a.BimRibbon.setAtivo(f, s); } catch (v) {}
if (s && a.BIM && a.BIM.selecao && a.BIM.selecionar) { var t = i(a.BIM.selecao().uids), u = t.filter(function (v) { return !q(v); }); if (u.length !== t.length) a.BIM.selecionar(u, "trocar"); }
k(s ? "Louças e metais presos: o clique pega só os pontos de ligação." : "Louças e metais soltos: o clique volta a pegar a peça inteira.");
return s;
},
soltar: function (s) { c[l(s)] = 1; if (a.BIM && a.BIM.selecionar) a.BIM.selecionar(["edit:" + l(s)], "trocar"); k("Peça solta: dá para mover, girar e apagar. Prenda de novo em Propriedades."); return true; },
prender: function (s) { delete c[l(s)]; if (!m()) r.ligar(true); if (a.BIM && a.BIM.selecionar) a.BIM.selecionar([], "trocar"); k("Peça presa de novo."); return true; },
itensMenu: function (s) {
var t = s && s.uid ? "edit:" + l(s.uid) : null, u = t && /^edit:/.test(String(s.uid)) ? n(t) : null; if (!u || !o(u, p())) return [];
return q(t) ? [{ id: "louca-soltar", rotulo: "Soltar esta peça (louças presas)", fn: function () { r.soltar(t); } }] : [{ id: "louca-prender", rotulo: "Prender esta peça", fn: function () { r.prender(t); } }];
},
secao: function (s) {
if (!s || !/^edit:/.test(String(s))) return null; var t = n(s); if (!t || !o(t, p())) return null;
var u = q(s);
return { nome: u ? "Peça presa" : "Peça solta", topo: true, params: [
{ id: "louca-est", rotulo: "Situação", leitura: true, valor: u ? "Presa: o clique pega só os pontos" : "Solta: o clique pega a peça" },
{ id: "louca-uma", rotulo: "Esta peça", tipo: "botao", rotuloBotao: u ? "Soltar esta peça" : "Prender esta peça", fn: function () { if (u) r.soltar(s); else r.prender(s); } },
{ id: "louca-todas", rotulo: "Louças e metais", tipo: "botao", rotuloBotao: m() ? "Soltar todas" : "Prender todas", fn: function () { r.ligar(!m()); } }] };
},
registrar: function (s, t, u) {
t = t || a.BimRibbon; if (!t || !s) return false;
try {
t.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: f, rotulo: "Louças\npresas", icone: "cadeado", tipo: "alterna", persistente: true,
dica: "Ligado: louças e metais não são pegos pelo clique, pela janela nem pelo arrasto. O clique mostra só os pontos de água, esgoto e elétrica. Desligado: a peça inteira volta a ser selecionada. Ctrl+clique pega a peça nos dois casos." }]);
if (a.BimDisciplinas && a.BimDisciplinas.declarar) a.BimDisciplinas.declarar([f], "hidraulica");
if (t.setAtivo) t.setAtivo(f, m());
} catch (w) {}
s[f] = function (w) { r.ligar(w && w.ligado != null ? w.ligado : !m()); return true; };
if (u && u._bimPropsPeca && !u._loucaPresaProps) {
var v = u._bimPropsPeca; u._loucaPresaProps = true;
u._bimPropsPeca = function (w) { var x = v.apply(this, arguments); try { var y = x && x.secoes && w ? r.secao(w.uid) : null; if (y) x.secoes = x.secoes.concat([y]); } catch (z) {} return x; };
}
return true;
},
_zerar: function () { c = {}; d = []; e = []; }
};
if (typeof module !== "undefined" && module.exports) module.exports = r;
a.HidLoucaPresa = r;
})(typeof window !== "undefined" ? window : globalThis);
