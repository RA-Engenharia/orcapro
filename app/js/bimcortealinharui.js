/*RA:d02475834a38dbd0842bfcca20dc4ed6:dddfc668c4095f6da3cc1874c292efe4*/
(function (a) {
"use strict";
var b = "http://www.w3.org/2000/svg";
function c() { return a.BimCorteAlinhar || null; }
function d() { return a.Bim2D || null; }
function e() { return a.BIM || null; }
function f() { return a.BimElevar || null; }
function g() { return a.BimSelecao || null; }
function h(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function i(m) { return typeof m === "number" && isFinite(m); }
var j = { hover: null, hoverId: null, vis: null, ult: null, seq: 0 };
var k = 10;
var l = {
_def: function (m) { var n = d(), o = n && n.def ? n.def(m) : null; return o && o.tipo === "corte" && o.corte ? o : null; },
ehCorte: function (m) { return !!this._def(m); },
_estado: function () { var m = e(); try { var n = m && m.editarEstado ? m.editarEstado() : null; return n ? n.estado : null; } catch (o) { return null; } },
_niveis: function () { var m = d(); try { return (m && m.niveis ? m.niveis() : []).map(function (n) { return { id: n.id, nome: n.nome, y: +n.y }; }); } catch (n) { return []; } },
_escala: function (m) { var n = g(); return n && n._escala ? n._escala(m) : 100; },
_prec: function () { var m = e(); try { return m && m.precisao ? m.precisao() : null; } catch (n) { return null; } },
_visiveis: function (m) {
var n = d(), o = n && n._cache ? n._cache[m] : null, p = o && o.dados, q = g();
if (!p || !q || !q.pecasDoDesenho) return null;
if (j.vis && j.vis.dados === p) return j.vis.m;
var r = {}; q.pecasDoDesenho(p, function (s) { return /^edit:/.test(s); }).forEach(function (s) { r[String(s.id).slice(5)] = 1; });
j.vis = { dados: p, m: r };
return r;
},
_linhas: function (m) {
var n = c(), o = this._def(m), p = this._estado(); if (!n || !o || !p) return [];
return n.linhas(p, o, { niveis: this._niveis(), visiveis: this._visiveis(m) });
},
_passo: function () {
try { var m = a.BimBarraOpcoes, n = m && m.precisao ? m.precisao() : null; if (n && n.grade && +n.passo > 0) return +n.passo; } catch (o) {}
return 0.01;
},
_al: function () { var m = this._prec(); if (!m || !m.corteAlinhar) return null; var n = m.corteAlinhar(); return n ? { pz: m, passo: n.passo, ref: n.ref, outraRef: n.outraRef } : null; },
_peca: function (m, n) { var o = g(); try { var p = o && o.pecaEm ? o.pecaEm(m, n) : null; return p && /^edit:/.test(p) ? p.slice(5) : null; } catch (q) { return null; } },
_novoId: function (m) { j.seq++; return (m || "l") + "cal" + Date.now().toString(36) + j.seq; },
_gravar: function (m, n, o) {
var p = f(), q = e(), r = this._estado();
if (!m || !m.ok) return { ok: false, erro: m && m.erro };
if (!p || !p.opFinal || !q || !q.editarLote || !r) return { ok: false, erro: "Abra o editor do modelo (modelador) para mudar a parede." };
var s = a.BimVinculosUI, t = !s || !s.ligado || !s.ligado() || (s.sozinho && s.sozinho(o));
var u = p.opFinal(r, m, { solto: t, novoId: this._novoId, pedido: n });
if (!u.op || !q.editarLote(u.op)) return { ok: false, erro: "O editor recusou a mudança (nada foi gravado)." };
var v = (m.avisos || []).join(" "), w = u.res && u.res.acompanharam ? u.res.acompanharam.length : 0;
j.ult = { op: u.op, resumo: m.resumo, plano: { id: m.id, face: m.face, dy: m.dy, depois: m.depois } };
return { ok: true, texto: m.resumo + (w ? " · " + w + " peça(s) amarrada(s) acompanharam" : "") + (v ? " · " + v : "") + " (Ctrl+Z desfaz)." };
},
clique: function (m, n, o) {
var p = this._al(), q = c(); if (!p || !q || !o || !this.ehCorte(m)) return false;
var r = k / this._escala(m), s = o[0], t = -o[1], u = this._linhas(m);
if (p.passo === "linhaAlvo" && p.ref) {
var v = q.pegar(u, s, t, r, { soParede: true, excluir: p.ref.tipo === "nivel" ? null : p.ref.id, preferir: this._peca(m, o) });
if (!v) { h("Alinhar: clique o TOPO ou a BASE de uma parede criada no OrçaPRO (a referência é o " + p.ref.rotulo + "). Esc recomeça."); return true; }
var w = q.plano(this._estado(), v.id, v.face, p.ref.y);
if (!w.ok) { h("Alinhar: " + w.erro); return true; }
var x = this._gravar(w, "Alinhar " + v.face + " no corte", n);
j.hover = null;
if (!x.ok) { h("Alinhar: " + x.erro); return true; }
p.pz.corteFeito("Alinhado: " + x.texto + " Clique outra referência, ou Esc.");
return true;
}
var y = q.pegar(u, s, t, r, { preferir: this._peca(m, o) });
if (!y) { h("Alinhar no corte: não achei linha horizontal perto do clique — clique o topo ou a base de uma parede, pilar, laje, viga, ou a linha de um nível."); return true; }
p.pz.corteRef({ corte: true, vista: m, id: y.id, tipo: y.tipo, face: y.face, y: y.y, rotulo: q.rotulo(y) });
j.hover = null;
this._redesenhar(m);
return true;
},
mover: function (m, n, o) {
var p = this._al(), q = c(); if (!p || !q || !this.ehCorte(m)) return false;
if (!o) return true;
var r = k / this._escala(m), s = this._linhas(m), t = p.passo === "linhaAlvo" && p.ref;
var u = q.pegar(s, o[0], -o[1], r, t ? { soParede: true, excluir: p.ref.tipo === "nivel" ? null : p.ref.id, preferir: this._peca(m, o) } : { preferir: this._peca(m, o) });
var v = u ? u.id + "|" + u.face : null, w = j.hover ? j.hover.id + "|" + j.hover.face : null;
if (v !== w || j.hoverId !== m) { j.hover = u; j.hoverId = m; this._redesenhar(m); }
return true;
},
_redesenhar: function (m) { var n = g(); try { if (n && n.desenhar) n.desenhar(m); } catch (o) {} },
alcas: function (m, n) {
var o = c(), p = this._def(m), q = this._estado();
if (!o || !p || !q || !n || n.length !== 1 || !/^edit:/.test(n[0])) return [];
var r = n[0].slice(5), s = this._visiveis(m);
if (s && !s[r]) return [];
return o.alcas(q, p, r).map(function (t) { return { k: t.k, u: t.u, y: t.y, u0: t.u0, u1: t.u1, id: r }; });
},
iniciar: function (m) {
var n = c(), o = this._estado(); if (!n || !o || !m || !m.alca) return false;
var p = m.alca.k === "ctopo" ? "topo" : m.alca.k === "cbase" ? "base" : null; if (!p) return false;
var q = this.alcas(m.id, ["edit:" + m.alca.id]).filter(function (t) { return t.k === p; })[0]; if (!q) return false;
var r = (o.caixas || []).filter(function (t) { return String(t.id) === String(m.alca.id); })[0], s = n.faixaV(r); if (!r || !s) return false;
if (r.fixo) { h("Parede fixada: use Desafixar antes (a peça fixada não muda)."); return false; }
if (p === "topo" && (r.anexarTopo || r.anexarTelhado === "sim")) { h(n.plano(o, r.id, "topo", s.topo + 1).erro); return false; }
m.cv = { face: p, wid: String(m.alca.id), y0: q.y, y: q.y, u: q.u, u0: q.u0, u1: q.u1, linha: null, L: this._linhas(m.id), outra: p === "topo" ? s.base : s.topo,
off: m.p0 && i(m.p0[1]) ? q.y + m.p0[1] : 0 };
return true;
},
arrastar: function (m, n, o) {
var p = c(), q = m && m.cv, r = this._estado(); if (!p || !q || !n || !r) return;
var s = p.arraste(r, q.wid, q.face, -n[1] + q.off, q.L, { tol: k / this._escala(m.id), passo: this._passo() });
if (!s) return;
q.y = s.y; q.linha = s.linha; q.limitado = s.limitado;
var t = q.face === "topo" ? q.y - q.outra : q.outra - q.y, u = q.y - q.y0;
h((q.face === "topo" ? "Topo" : "Base") + ": " + p.br(q.y) + " m (" + p.sinal(u) + ") · altura " + p.br(t) + " m" +
(s.linha ? " · agarrou no " + p.rotulo(s.linha) : "") + (s.limitado ? " · mínimo de " + p.br(p.MIN_ALTURA) + " m de altura" : "") + " (Esc cancela).");
},
soltar: function (m, n) {
var o = c(), p = m && m.cv; if (!o || !p) return false;
if (Math.abs(p.y - p.y0) < 1e-4) { h("A parede ficou como estava."); return false; }
var q = o.plano(this._estado(), p.wid, p.face, p.y);
if (!q.ok) { h(q.erro); return false; }
var r = this._gravar(q, (p.face === "topo" ? "Topo" : "Base") + " da parede pela alça", n);
h(r.ok ? r.texto : r.erro);
return r.ok;
},
cancelar: function () { h("Cancelado."); return true; },
desenhar: function (m, n, o, p) {
var q = c(); if (!q || !this.ehCorte(m)) return;
p = p || {};
var r = d(), s = r && r._cache ? r._cache[m] : null, t = s && s.vb ? s.vb : null;
var u = t ? t.x - t.w : -1e3, v = t ? t.x + 2 * t.w : 1e3, w = 7 * o;
var x = this._al();
if (x) {
if (x.ref && x.passo === "linhaAlvo") n("line", { x1: u, y1: -x.ref.y, x2: v, y2: -x.ref.y, "class": "cal-ref", "data-cal-ref": x.ref.id + "|" + x.ref.face, style: "stroke:#1e88e5;stroke-width:1.5px;stroke-dasharray:8 4", "vector-effect": "non-scaling-stroke" });
var y = j.hover && j.hoverId === m ? j.hover : null;
if (y) n("line", { x1: i(y.u0) ? y.u0 : u, y1: -y.y, x2: i(y.u1) ? y.u1 : v, y2: -y.y, "class": "cal-hover", "data-cal-hover": y.id + "|" + y.face, style: "stroke:#1e88e5;stroke-width:4px;stroke-opacity:.55", "vector-effect": "non-scaling-stroke" });
return;
}
if (p.ferr || !p.mod) return;
var z = p.d && p.d.id === m ? p.d : null, A = z && z.modo === "alcaV" ? z.cv : null;
this.alcas(m, p.sel).forEach(function (F) {
var G = A && A.face === F.k ? A.y : F.y, H = F.k === "topo" ? -1 : 1, I = -G;
var J = [[F.u, I + H * 1.7 * w], [F.u - w, I + H * 0.35 * w], [F.u + w, I + H * 0.35 * w]];
n("path", { d: "M" + J[0][0] + " " + J[0][1] + "L" + J[1][0] + " " + J[1][1] + "L" + J[2][0] + " " + J[2][1] + "Z", "class": "sl-alca sl-alca-v",
"data-sl-alca": "c" + F.k, "data-sl-id": F.id, style: "fill:#1e88e5;stroke:#fff;stroke-width:1px;cursor:ns-resize", "vector-effect": "non-scaling-stroke" });
});
if (A) {
var B = -A.y, C = A.u1 + 3 * w;
n("line", { x1: A.u0, y1: B, x2: A.u1, y2: B, "class": "sl-fantasma", "data-cal-fantasma": "1", "vector-effect": "non-scaling-stroke" });
if (A.linha) n("line", { x1: u, y1: -A.linha.y, x2: v, y2: -A.linha.y, "class": "cal-ref", style: "stroke:#1e88e5;stroke-width:1.2px;stroke-dasharray:8 4", "vector-effect": "non-scaling-stroke" });
n("line", { x1: C, y1: -A.outra, x2: C, y2: B, "class": "cal-cota", style: "stroke:#1e88e5;stroke-width:1px", "vector-effect": "non-scaling-stroke" });
[-A.outra, B].forEach(function (F) { n("line", { x1: C - w, y1: F, x2: C + w, y2: F, style: "stroke:#1e88e5;stroke-width:1px", "vector-effect": "non-scaling-stroke" }); });
var D = Math.abs(A.y - A.outra), E = n("text", { x: C + 1.5 * w, y: (B - A.outra) / 2, "class": "cal-cota-tx", "data-cal-cota": q.br(D), style: "font:600 " + (12 * o) + "px system-ui,sans-serif;fill:#1e88e5;paint-order:stroke;stroke:#fff;stroke-width:" + (3 * o) + "px" });
E.textContent = q.br(D) + " m (" + q.sinal(A.y - A.y0) + ")";
}
},
estado: function () { return { hover: j.hover ? { id: j.hover.id, face: j.hover.face, y: j.hover.y } : null, ultimo: j.ult ? JSON.parse(JSON.stringify(j.ult)) : null }; }
};
a.BimCorteAlinharUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
