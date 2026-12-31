/*RA:d4219171bb3d981998f76eeb946af35c:2aafe23dcd5673cac5d04db1a4334ea3*/
(function (a) {
"use strict";
function b() { return a.BIM || null; }
function c() { return a.HidSelecao || null; }
function d() { return a.BimInstUI || null; }
function e(m) { return Array.isArray(m) ? m : []; }
function f(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function g() { var m = b(); try { var n = m && m.editarEstado ? m.editarEstado() : null; return n && n.estado ? n.estado : null; } catch (o) { return null; } }
function h() { var m = b(); return function (n, o, p) { return m && m.familiaAvaliar ? m.familiaAvaliar(n, o, p) : null; }; }
function i(m) { var n = b(); if (!n || !m) return false; return m.op === "lote" ? n.editarLote(m) : n.instOp(m); }
function j(m) { var n = d() && d()._ultimaRede; return n && n.conexoes ? n.conexoes.filter(function (o) { return o.id === m; })[0] || null : null; }
function k(m, n) {
var o = b(); if (!o || !o.selecionar) return;
setTimeout(function () {
try {
var p = m;
if (n && a.HidComponentes && d() && d()._ultimaRede) { var q = a.HidComponentes.noEm(d()._ultimaRede, n, 0.05); if (q) p = "edit:" + q.id; }
o.selecionar([p], "trocar");
} catch (r) {}
}, 30);
}
var l = {
reselecionar: k,
alcas: function (m, n) {
var o = String(n || "").replace(/^edit:/, ""), p = a.BimInst, q = [], r = m.instalacoes || {};
var s = e(r.pecas).filter(function (w) { return String(w.id) === o; })[0];
if (s && p && p.PECAS[s.peca] && /^(caixa_|ralo_)/.test(s.peca)) {
var t = c() ? c().passoGiro(s.peca) : 90;
q.push({ alca: "girar", icone: "↻", x: s.x + 0.22, y: s.y + 0.05, z: s.z, nome: "Girar " + t + "° (Shift: ao contrário; os tubos das bocas vão junto)", livre: false });
q.push({ alca: "inverter", icone: "⇄", x: s.x - 0.22, y: s.y + 0.05, z: s.z, nome: "Inverter (180°): a saída passa para o outro lado", livre: false });
return q;
}
var u = e(m.familias).filter(function (w) { return String(w.id) === o; })[0];
if (u && a.HidLoucaPresa && a.HidLoucaPresa.presa("edit:" + o)) return q;
if (u && !u.host && a.BimInstColocar) { q.push({ alca: "girar", icone: "↻", x: u.x + 0.3, y: u.y + 0.1, z: u.z, nome: "Girar 90° (os tubos dos pontos vão junto)", livre: false }); return q; }
var v = j(o);
if (v && /^(te|juncao)/.test(String(v.tipo))) q.push({ alca: "inverter-ramal", icone: "⇋", x: v.x, y: v.y + 0.15, z: v.z, nome: "Inverter o lado do ramal (" + v.nome + ")", livre: false });
if (v && a.HidSubstituirUI && a.HidSubstituirUI.serve("edit:" + o)) q.push({ alca: "substituir", icone: "⇆", x: v.x, y: v.y - 0.15, z: v.z, nome: "Substituir por outra conexão (com foto)", livre: false });
if (v && a.HidLados) try { q = q.concat(l._lados(m, v)); } catch (w) {}
return q;
},
_lados: function (m, n) {
var o = a.HidLados.lados(m, n, { rede: d() && d()._ultimaRede, avaliar: h() }), p = [];
if (!o.ok) return p;
o.saidas.forEach(function (q, r) { p.push({ alca: "lado:" + r, lado: "mais", icone: "+", boca: "lado", x: q.P.x, y: q.P.y, z: q.P.z, dir: q.dir, sistema: n.sistema, livre: false, nome: "Abrir saída: " + q.nome + (q.dns.length > 1 ? ". Depois dá para trocar a medida da saída (" + q.dns.join(", ") + ")" : "") }); });
o.recusas.forEach(function (q, r) { p.push({ alca: "semlado:" + r, lado: "nao", icone: "+", boca: "lado", x: q.P.x, y: q.P.y, z: q.P.z, dir: q.dir, sistema: n.sistema, livre: false, nome: q.motivo }); });
o.fechar.forEach(function (q) { p.push({ alca: "menos:" + q.trecho, lado: "menos", icone: "−", boca: "lado", x: q.P.x, y: q.P.y, z: q.P.z, dir: q.dir, sistema: n.sistema, livre: false, nome: q.nome, dn: q.dn, dns: q.dns }); });
return p;
},
_acaoLado: function (m, n, o) {
var p = g(), q = j(String(n || "").replace(/^edit:/, "")), r = a.HidLados, s = { rede: d() && d()._ultimaRede, avaliar: h() }, t = null, u = m.split(":"), v = u.slice(1).join(":"), w = "";
if (!p || !q || !r) return { ok: false, motivo: "Não achei o nó." };
if (u[0] === "lado") { t = r.abrir(p, q, +v, 0, s); if (t.ok) w = "Virou " + t.nome + ". Siga o tubo pelo \"+\" da ponta dele, ou abra outro lado. Ctrl+Z desfaz."; }
else if (u[0] === "menos") { t = r.fechar(p, q, v, s); if (t.ok) w = "Saída tirada; a conexão voltou a ser a dos tubos que ficaram. Ctrl+Z desfaz."; }
else if (u[0] === "dn") { t = r.mudarSaida(p, q, v, o, s); if (t.ok) w = "Saída agora em DN " + o + ". Ctrl+Z desfaz."; }
else { var x = r.lados(p, q, s), y = x.ok ? x.recusas[+v] : null; t = { ok: false, motivo: y ? y.motivo : "Este lado não tem peça de catálogo." }; }
if (!t.ok) { f(t.motivo); return t; }
i(t.op); f(w); k(n, { x: q.x, y: q.y, z: q.z });
return t;
},
acao: function (m, n, o) {
if (/^(lado|semlado|menos|dn):/.test(m)) return l._acaoLado(m, n, o && o.target ? o.target.value : null);
if (m === "substituir") { var p = a.HidSubstituirUI ? a.HidSubstituirUI.abrir(n) : null; return p || { ok: false }; }
var q = g(), r = c(), s = String(n || "").replace(/^edit:/, ""), t = null, u = o && o.shiftKey ? -1 : 1;
if (!q || !r) return { ok: false, motivo: "O 3D ainda não abriu." };
var v = e((q.instalacoes || {}).pecas).filter(function (y) { return String(y.id) === s; })[0];
if (m === "girar" && v) t = r.girarPeca(q, s, u * r.passoGiro(v.peca));
else if (m === "inverter" && v) t = r.inverterPeca(q, s);
else if (m === "girar" && a.BimInstColocar) { var w = b(); t = a.BimInstColocar.girar(q, h(), n, u, { ops: w && w.editarOps ? w.editarOps() : [] }); }
else if (m === "inverter-ramal") { var x = j(s); t = x ? r.inverterRamal(q, h(), x) : { ok: false, motivo: "Não achei o nó." }; if (t.ok) t.P = { x: x.x, y: x.y, z: x.z }; }
if (!t) return { ok: false };
if (!t.ok) { f(t.motivo); return t; }
i(t.op);
f(m === "inverter-ramal" ? "Ramal invertido. Ctrl+Z desfaz." : (m === "inverter" ? "Peça invertida (180°)" : "Peça girada") + (t.tipo === "familia" && a.BimInstColocar && a.BimInstColocar.textoGiro ? a.BimInstColocar.textoGiro(t) : (t.tubos ? "; " + t.tubos + " tubo(s) acompanharam" : "")) + ". Ctrl+Z desfaz.");
k(n, t.P);
return t;
},
trocar: function (m, n) {
var o = g(), p = c(), q = j(m);
if (!o || !p || !q) { f("Não achei o nó."); return { ok: false }; }
var r = p.trocar(o, h(), q, n);
if (!r.ok) { f(r.motivo); return r; }
i(r.op);
f("Conexão do nó trocada" + (n === "duplo45" ? " por 2 × 45° (um tubo a 45° no canto)" : "") + ". Os tubos seguem ligados; o orçamento conta a peça nova. Ctrl+Z desfaz.");
k("edit:" + m, r.P || { x: q.x, y: q.y, z: q.z });
return r;
},
_ult: null, _el: null, _t: 0, _lista: null, _listaSig: null, _cur: null,
_ativo: function () { var m = d(); try { return !!(m && m._previaHidro && m._previaHidro()); } catch (n) { return false; } },
_sistema: function () { var m = d(); return m && m.cfg && m.cfg.ferramenta === "tubo" ? (m.automatico && m.automatico() ? null : m.cfg.sistema) : null; },
_filtro: function (m) { var n = d(), o = a.HidMao, p = !m && n && n.automatico && n.automatico(); return { sistema: m, sistemas: p && o && o.sistemasTubo ? o.sistemasTubo() : null, prefere: p ? n.cfg.sistema : null }; },
_sobreVista: function (m) {
var n = m && m.target; if (!n || !n.closest) return false;
var o = n.closest('.bim-tela[data-ativa="1"]'); if (!o) return false;
return n.tagName === "CANVAS" || !!n.closest("svg");
},
mover: function (m) {
var n = l; n._cur = { x: m.clientX, y: m.clientY };
if (!n._ativo() || !n._sobreVista(m) || (m.buttons & 7)) { n.esconder(); return; }
var o = a.BimInstColocar && a.BimInstColocar.tela; if (o && o.engatado && o.engatado()) { n.esconder(); return; }
var p = Date.now(); if (p - n._t < 40) return; n._t = p;
var q = g(), r = c(), s = a.BimInstCon; if (!q || !r || !s || !s._projetor) { n.esconder(); return; }
var t = n._sistema(), u = n._filtro(t), v = t + "|" + !!u.sistemas + "|" + n._assinatura(q);
if (n._listaSt !== q || n._listaSig !== v) { n._lista = r.encaixes(q, h(), u); n._listaSt = q; n._listaSig = v; }
var w = r.encaixeTela(q, h(), s._projetor(), n._cur, { lista: n._lista, sistema: t, sistemas: u.sistemas, prefere: u.prefere, tol: 12 });
if (!w) { n.esconder(); return; }
if (u.sistemas && w.sistema && a.BimInst && BimInst.SISTEMAS[w.sistema]) w.nome = BimInst.SISTEMAS[w.sistema].nome + " · " + w.nome;
n._ult = { e: w, t: p, x: m.clientX, y: m.clientY, sis: t, assin: n._assinatura(q) };
n.desenhar(w, m.clientX, m.clientY);
},
desenhar: function (m, n, o) {
if (typeof document === "undefined") return;
if (!this._el) {
this._el = document.createElement("div"); this._el.className = "hid-snap-ponto"; this._el.setAttribute("data-hid-snap", "1");
this._el.style.cssText = "position:fixed;left:0;top:0;z-index:41;pointer-events:none;display:none";
this._el.innerHTML = '<span data-p style="position:absolute;width:7px;height:7px;margin:-4px 0 0 -4px;border-radius:50%;background:#2f6fd0;box-shadow:0 0 0 2px #fff"></span>' +
'<span data-n style="position:absolute;left:9px;top:-22px;white-space:nowrap;font:500 11px/14px system-ui,sans-serif;color:#1d3f73;background:rgba(255,255,255,.92);border:1px solid #9db8e3;border-radius:3px;padding:1px 5px"></span>';
document.body.appendChild(this._el);
}
var p = a.BimInstCon, q = p && p._projetor ? p._projetor() : null, r = q ? q(m.P) : null;
if (!r) { this.esconder(); return; }
this._el.style.display = ""; this._el.style.left = r.x + "px"; this._el.style.top = r.y + "px";
this._el.setAttribute("data-tipo", m.tipo);
this._el.querySelector("[data-n]").textContent = { boca: "Boca", conector: "Ponto", ponta: "Ponta", meio: "Meio", eixo: "Eixo" }[m.tipo] + " · " + m.nome;
},
esconder: function () { this._ult = null; if (this._el) this._el.style.display = "none"; },
_assinatura: function (m) {
try { return this._assinatura0(m); } catch (n) { return "x" + Date.now(); }
},
_assinatura0: function (m) {
var n = m.instalacoes || {}, o = 0, p = 0;
e(n.trechos).forEach(function (q) { p++; o += (q.p1.x * 3.1 + q.p1.y * 5.3 + q.p1.z * 7.7 + q.p2.x * 11.3 + q.p2.y * 13.1 + q.p2.z * 17.9 + (+q.dn || 0)) * (p % 97 + 1); });
e(n.pecas).forEach(function (q) { p++; o += (q.x * 19.1 + q.y * 23.3 + q.z * 29.7 + (+q.rotY || 0) * 31.1 + (+q.rebaixo || 0) * 37.3) * (p % 89 + 1); });
e(m.familias).forEach(function (q) { p++; o += ((+q.x || 0) * 41.3 + (+q.z || 0) * 43.7 + (+q.rotY || 0) * 47.1) * (p % 83 + 1); });
return p + ":" + Math.round(o * 1e4);
},
encaixeDoClique: function (m) {
var n = this._ult; if (!n || Date.now() - n.t > 1500 || !this._cur) return null;
if (Math.hypot(this._cur.x - n.x, this._cur.y - n.y) > 4) return null;
if (n.sis !== (m || null)) return null;
var o = a.BimInstCon, p = o && o._projetor ? o._projetor() : null, q = p ? p(n.e.P) : null;
if (!q || Math.hypot(q.x - this._cur.x, q.y - this._cur.y) > 12) { this.esconder(); return null; }
var r = g(); if (!r || this._assinatura(r) !== n.assin) { this.esconder(); return null; }
return JSON.parse(JSON.stringify(n.e));
},
instalar: function () {
if (this._instalado || typeof document === "undefined") return; this._instalado = true;
document.addEventListener("pointermove", function (m) { try { l.mover(m); } catch (n) {} }, true);
document.addEventListener("keydown", function (m) { if (m.key === "Escape" || /^(Arrow|Page|Home|End)/.test(m.key)) l.esconder(); }, true);
document.addEventListener("wheel", function () { l.esconder(); }, { capture: true, passive: true });
}
};
if (typeof document !== "undefined") l.instalar();
a.HidSelecaoUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
