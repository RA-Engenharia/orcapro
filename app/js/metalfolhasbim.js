/*RA:6eca8e53f5782bab27957d0f8aaf738f:1d30bf2d38d1adcaecb184d566701b3e*/
(function (a) {
"use strict";
var b = "metalica-calc", c = "metsvg:";
function d(k) { return Array.isArray(k) ? k : []; }
function e(k) { return k == null ? "" : String(k); }
function f(k) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(k); }
function g(k, l, m, n) { return h(k, l, m, n).reg; }
function h(k, l, m, n) {
n = n || {};
var o = d(k && k.folhas).map(function (q, r) {
return { id: "met-" + q.id, n: r + 1, conteudo: e(q.numero) + " - " + e(q.titulo), escala: e(q.escala), blocos: [], imagemInteira: c + q.id };
});
var p = { nome: n.nome || "Pranchas da estrutura metálica", origem: n.origem || b, formato: (k && k.folhas && k.folhas[0] && k.folhas[0].formato) || "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, folhas: o };
if (l && l.id) { p.id = l.id; p.criadoEm = l.criadoEm; }
p.obraId = e(m);
return (a.Prancha || require("./prancha.js")).manterDesenho(p, l);
}
function i(k, l) {
l = l || {};
var m = a.BimFolhaUI; if (!m || !m.salvarRegistro || !a.Store || !k || !d(k.folhas).length) return null;
var n = []; try { n = d(m.registros()); } catch (w) { n = []; }
var o = l.origem || b, p = n.filter(function (w) { return w && w.origem === o; })[0] || null, q = l.obraId;
if (q == null) { try { var r = m.G ? m.G() : null; q = r && r._bimSel; } catch (w) { q = ""; } }
var s = h(k, p, q, l), t = (a.Prancha || require("./prancha.js")).textoAvisosDesenho(s.avisos);
if (t && typeof a.confirm === "function" && !a.confirm(t)) return { cancelado: true };
var u = m.salvarRegistro(s.reg); if (!u) return null;
m._imagensExternas = m._imagensExternas || {};
k.folhas.forEach(function (w) { m._imagensExternas[c + w.id] = f(w.svg); });
var v = m.idFolha ? m.idFolha(u.id, "met-" + k.folhas[0].id) : null;
if (l.abrir && v) { try { if (m.ativo && m.ativo()) m.abrir(v); } catch (w) { } }
return { registro: u.id, primeira: v, folhas: k.folhas.length, atualizou: !!p };
}
var j = { ORIGEM: b, PREFIXO: c, registro: g, enviar: i, dataUrlSvg: f };
a.MetalFolhasBim = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
