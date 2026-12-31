/*RA:bc8e0dbeb3156d29394e6c380017315f:cb74f097b101b590f1f5e22de9f9aa7b*/
(function (a) {
"use strict";
function b(n) { return Array.isArray(n) ? n : []; }
function c(n, o) { var p = Number(n); return isFinite(p) ? p : o; }
function d(n) { return Math.round(n * 10000) / 10000; }
function e(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function f() { return e("BimInst", "./biminst.js"); }
function g() { return a.BIM || null; }
var h = {
folga: 0.30,
iso: [0.62, 0.48, 0.62],
oferta: 12000
};
function i(n, o, p) {
var q = (n && n.instalacoes) || {}, r = {};
b(q.trechos).forEach(function (u) { r["edit:" + u.id] = { tipo: "trecho", el: u }; });
b(q.pecas).forEach(function (u) { r["edit:" + u.id] = { tipo: "peca", el: u }; });
b(q.acessorios).forEach(function (u) { r["edit:" + u.id] = { tipo: "acessorio", el: u }; });
b(p && p.conexoes).forEach(function (u) { r["edit:" + u.id] = { tipo: "conexao", el: u }; });
var s = [], t = {};
b(o).forEach(function (u) { var v = String(u); if (r[v] && !t[v]) { t[v] = 1; s.push({ uid: v, tipo: r[v].tipo, el: r[v].el }); } });
return s;
}
function j(n, o, p) {
var q = f(), r = i(n, o, p); if (!r.length) return null;
var s = [Infinity, Infinity, Infinity], t = [-Infinity, -Infinity, -Infinity];
function u(v, w, x, y, z) { y = y || 0; var A = [v, w, x]; for (var B = 0; B < 3; B++) { if (!isFinite(A[B])) return; var C = B === 1 && z != null ? z : y; s[B] = Math.min(s[B], A[B] - C); t[B] = Math.max(t[B], A[B] + C); } }
r.forEach(function (v) {
var w = v.el;
if (v.tipo === "trecho") { var x = c(w.dn, 0) / 2000 || Math.max(c(w.larg, 0), c(w.alt, 0)) / 2; u(w.p1.x, w.p1.y, w.p1.z, x); u(w.p2.x, w.p2.y, w.p2.z, x); }
else if (v.tipo === "peca") {
var y = (q && q.PECAS && q.PECAS[w.peca]) || {}, z = y.forma === "caixa", A = z ? Math.max(c(y.w, 0.1), c(y.d, 0.1)) / 2 : c(y.r, 0.05);
var B = z ? w.y - c(y.hh, 0.1) / 2 : w.y - (y.profVariavel && c(w.prof, 0) > 0 ? c(w.prof, 0) : c(y.h, 0.1)), C = z ? w.y + c(y.hh, 0.1) / 2 : w.y;
u(w.x, C, w.z, A, 0); u(w.x, B, w.z, A, 0);
} else if (v.tipo === "acessorio") { var D = c(w.dn, 25) / 1000; if (w.a) u(w.a.x, w.a.y, w.a.z, D); if (w.b) u(w.b.x, w.b.y, w.b.z, D); if (!w.a && w.centro) u(w.centro.x, w.centro.y, w.centro.z, D); }
else u(w.x, w.y, w.z, c(w.dn, 40) / 2000);
});
if (!isFinite(s[0]) || !isFinite(t[0])) return null;
return { min: s.map(d), max: t.map(d), n: r.length, uids: r.map(function (v) { return v.uid; }) };
}
function k(n, o) {
var p = o == null ? h.folga : c(o, h.folga), q = [Infinity, Infinity, Infinity], r = [-Infinity, -Infinity, -Infinity], s = false;
b(n).forEach(function (t) {
if (!t || !t.min || !t.max) return;
for (var u = 0; u < 3; u++) { if (!isFinite(t.min[u]) || !isFinite(t.max[u])) return; }
s = true; for (var v = 0; v < 3; v++) { q[v] = Math.min(q[v], t.min[v]); r[v] = Math.max(r[v], t.max[v]); }
});
if (!s) return null;
return { min: q.map(function (t) { return d(t - p); }), max: r.map(function (t) { return d(t + p); }) };
}
var l = {
_of: null, _tmr: null, ultima: null,
ativo: function () { var n = a.BimInstUI; return !!(n && n._previaHidro && n._previaHidro()); },
_estado: function () { var n = g(); try { var o = n && n.editarEstado ? n.editarEstado() : null; return o ? o.estado : null; } catch (p) { return null; } },
_rede: function () { var n = a.BimInstUI; return n ? n._ultimaRede : null; },
aposJanela: function (n, o) {
l.fecharOferta();
if (!l.ativo()) return null;
var p = j(l._estado(), n, l._rede()); if (!p) return null;
l.ultima = { uids: p.uids, origem: o || "3d", t: Date.now() };
l._mostrarOferta(p.n);
return l.ultima;
},
_mostrarOferta: function (n) {
if (typeof document === "undefined" || !document.body) return;
var o = document.createElement("div");
o.className = "inst-amb3d-oferta"; o.setAttribute("role", "status"); o.setAttribute("data-inst-amb3d", "oferta");
o.style.cssText = "position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:10040;display:flex;gap:8px;align-items:center;background:var(--fundo-card,#fff);color:var(--texto,#1b1d20);border:1px solid var(--borda,#c9d1da);border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:6px 8px 6px 12px;font-size:12.5px";
var p = document.createElement("span"); p.textContent = n + (n === 1 ? " peça" : " peças") + " das instalações na janela.";
var q = document.createElement("button"); q.type = "button"; q.className = "btn sm primary"; q.setAttribute("data-inst-amb3d", "abrir"); q.textContent = "Abrir 3D do ambiente";
q.title = "Abre a vista 3D recortada só no que foi selecionado (caixa de corte justa, arquitetura translúcida)";
q.onclick = function () { var s = l.ultima ? l.ultima.uids : []; l.fecharOferta(); l.abrir(s); };
var r = document.createElement("button"); r.type = "button"; r.className = "btn sm ghost"; r.setAttribute("aria-label", "Fechar"); r.setAttribute("data-inst-amb3d", "fechar"); r.textContent = "×";
r.onclick = function () { l.fecharOferta(); };
o.appendChild(p); o.appendChild(q); o.appendChild(r);
document.body.appendChild(o); l._of = o;
l._tmr = setTimeout(function () { l.fecharOferta(); }, h.oferta);
},
fecharOferta: function () { if (l._tmr) { clearTimeout(l._tmr); l._tmr = null; } if (l._of && l._of.parentNode) l._of.parentNode.removeChild(l._of); l._of = null; },
abrir: function (n) {
var o = g(); if (!o || !o.caixaCorteEm) return { ok: false, motivo: "sem o visualizador 3D" };
var p = j(l._estado(), n, l._rede());
if (!p) return { ok: false, motivo: "nenhuma peça das instalações na seleção" };
var q = null; try { q = o.caixaUids ? o.caixaUids(p.uids) : null; } catch (w) { q = null; }
var r = k([p, q]);
var s = a.Gestao;
try { if (s && s._bimVxAtivar && s._bimVxEst && s._bimVxEst().ativa !== "3d") s._bimVxAtivar("3d"); } catch (w) {}
try { if (o.vistaInstalacoes) o.vistaInstalacoes(true); } catch (w) {}
var t = false; try { t = !!o.caixaCorteEm(r.min, r.max, h.iso); } catch (w) { t = false; }
try { var u = a.BimRibbon; if (u && t && u.setAtivo) u.setAtivo("caixa-corte", true); } catch (w) {}
var v = t ? "3D do ambiente: " + p.n + (p.n === 1 ? " peça" : " peças") + " das instalações na caixa de corte (arquitetura translúcida). Desligue a Caixa de corte (tecla C) para ver tudo." : "Não consegui abrir o 3D do ambiente (a vista 3D ainda não abriu).";
try { if (a.BimShell && BimShell.status) BimShell.status(v); } catch (w) {}
l.ultimaVista = { ok: t, min: r.min, max: r.max, n: p.n };
return l.ultimaVista;
}
};
var m = { VERSAO: 1, GEO: h, idsInst: i, caixaInst: j, caixaCorte: k,
aposJanela: l.aposJanela, abrir: l.abrir, fecharOferta: l.fecharOferta, tela: l };
a.BimInstJanela = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
