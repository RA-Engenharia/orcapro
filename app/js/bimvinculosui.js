/*RA:950b89574db95fef71db5a99c27438d1:b4f1dfc4cf78214e2bc3e3fb0add67e0*/
(function (a) {
"use strict";
function b() { return a.BimVinculos || null; }
function c() { var f = a.BimBarraOpcoes; return f && typeof f.precisao === "function" ? f : null; }
function d(f) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(f); } catch (g) {} }
var e = {
levaInst: function () { var f = c(); try { return !f || f.precisao().vincInst !== false; } catch (g) { return true; } },
_aval: function (f, g, h) { return a.BIM.familiaAvaliar(f, g, h); },
_paredes: function (f, g, h) {
var i = a.HidSeguirParede, j = a.BIM; if (!i || !j || !j.familiaAvaliar || !this.levaInst()) return null;
var k = {}, l = {}, m = null;
(f.caixas || []).forEach(function (p) { if (p && p.tipo === "parede" && p.id != null) k[String(p.id)] = p; });
if (g.op === "transformar" && !g.copia && g.T && g.T.tipo === "mover") { m = { x: Number(g.T.dx) || 0, z: Number(g.T.dz) || 0 }; (g.ids || []).forEach(function (p) { l[String(p)] = 1; }); }
else if (g.op === "mover" && k[String(g.id)]) { var n = k[String(g.id)]; m = { x: Number(g.cx) - n.cx, z: Number(g.cz) - n.cz }; l[String(g.id)] = 1; }
if (!m || !isFinite(m.x) || !isFinite(m.z) || Math.abs(m.x) + Math.abs(m.z) < 1e-4) return null;
if (!Object.keys(l).some(function (p) { return k[p] && !k[p].fixo; })) return null;
((h && h.empilhadas) || []).forEach(function (p) { l[String(p)] = 1; });
Object.keys((h && h.caixas) || {}).forEach(function (p) {
var q = k[p], r = h.caixas[p]; if (!q || !r) return;
if (Math.abs(r.comprimento - q.comprimento) < 1e-3 && Math.abs(r.cx - q.cx - m.x) < 1e-3 && Math.abs(r.cz - q.cz - m.z) < 1e-3) l[p] = 1;
});
var o = Object.keys(l).filter(function (p) { return k[p] && !k[p].fixo; }).sort();
return o.length ? { paredes: o.map(function (p) { return k[p]; }), d: m, chave: o.join("|") } : null;
},
_presosDe: function (f, g) {
var h = this._instMemo; if (h && h.estado === f && h.chave === g.chave) return h;
var i = a.HidSeguirParede.presos(f, this._aval, g.paredes);
return (this._instMemo = { estado: f, chave: g.chave, P: i, linhas: null });
},
_alt: false, _altUsado: false, _ouvindo: false, _prep: null, _ultimo: null,
ligado: function () { var f = c(); try { return !f || f.precisao().vinculos !== false; } catch (g) { return true; } },
alternar: function () {
var f = c(); if (!f || !f.alternar) return null;
var g = f.alternar("vinculos");
d(g ? "Vínculos ligados: ao mover ou esticar, o que está amarrado acompanha (segure Alt para mover só a peça)." : "Vínculos desligados: só a peça que você mexe anda (as amarradas ficam).");
return g;
},
sozinho: function (f) { if (f && typeof f.altKey === "boolean") return f.altKey; return !!this._alt; },
_ouvir: function () {
if (this._ouvindo || typeof document === "undefined") return;
this._ouvindo = true;
var f = this;
function g(h) { if (h && typeof h.altKey === "boolean") { if (h.altKey && h.buttons) f._altUsado = true; f._alt = h.altKey; } }
document.addEventListener("keydown", function (h) { if (h.key === "Alt") { f._alt = true; if (!h.repeat) f._altUsado = false; } }, true);
document.addEventListener("keyup", function (h) {
if (h.key !== "Alt") return;
f._alt = false;
if (f._altUsado) { h.preventDefault(); f._altUsado = false; }
}, true);
["pointerdown", "pointermove", "pointerup"].forEach(function (h) { document.addEventListener(h, g, true); });
a.addEventListener && a.addEventListener("blur", function () { f._alt = false; f._altUsado = false; });
},
preparar: function (f) {
var g = b(); if (!g || !f) { this._prep = null; return null; }
this._ouvir();
try { this._prep = g.preparar(f); } catch (h) { this._prep = null; }
return this._prep;
},
soltar: function () { this._prep = null; },
previa: function (f, g, h) {
var i = b(); if (!i || !f || !g || !this.ligado() || this.sozinho(h)) return null;
var j = this._prep && this._prep.estado === f ? this._prep : this.preparar(f);
var k = null; try { k = i.propagar(f, g, { prep: j, previa: true }); } catch (n) { k = null; }
if (k) try {
var l = this._paredes(f, g, k), m = l ? this._presosDe(f, l) : null;
if (m && !m.P.vazio) {
if (!m.linhas) m.linhas = a.HidSeguirParede.desenho(f, this._aval, m.P);
k.inst = { pecas: m.P.familias.length + m.P.pecas.length, tubos: m.P.trechos.length, d: l.d, linhas: m.linhas };
}
} catch (n) { k.inst = null; }
return k && (k.acompanharam.length || k.avisos.length || k.fundacoes.length || k.presas || k.inst) ? k : null;
},
gravar: function (f, g, h) {
h = h || {};
var i = b(); this._ouvir();
if (!i || !f || !g || !this.ligado() || this.sozinho(h.evento)) { this._prep = null; this._ultimo = null; return { op: g, res: null, sozinho: !!(i && this.sozinho(h.evento)) }; }
var j = this._prep && this._prep.estado === f ? this._prep : null, k = null;
try { k = i.propagar(f, g, { prep: j, novoId: h.novoId, nome: h.nome }); } catch (l) { k = null; }
this._prep = null; this._ultimo = k;
if (!k) return { op: g, res: null };
if (!h.semInst) this._levar(f, g, k);
this._instMemo = null;
return { op: k.op || g, res: k };
},
_levar: function (f, g, h) {
var i = a.BimPrecisao, j = null;
try {
var k = this._paredes(f, g, h); if (!k || !i || !i.juntarOps) return;
j = a.HidSeguirParede.seguir(f, this._aval, k.paredes, k.d, { presos: this._presosDe(f, k).P });
} catch (l) { j = { ok: false, erro: "erro ao calcular (" + (l && l.message || l) + ")", presos: null }; }
if (j.vazio) return;
if (!j.ok) { h.avisos.unshift("As peças e os tubos da parede ficaram onde estavam: " + j.erro + ". Mova menos, ou desfaça com Ctrl+Z"); h.resumo += (h.resumo ? " · " : "") + "peças e tubos NÃO vieram"; h.instFicou = true; return; }
h.op = i.juntarOps(h.op || g, j.ops, "Mover a parede com as peças e os tubos");
h.inst = { pecas: j.presos.familias.length + j.presos.pecas.length, tubos: j.presos.trechos.length, ajustados: j.ajustados };
h.resumo += (h.resumo ? " · " : "") + j.texto + (j.ajustados ? " (" + j.ajustados + (j.ajustados === 1 ? " tubo ajustado" : " tubos ajustados") + ")" : "");
j.avisos.forEach(function (l) { h.avisos.push(l.charAt(0).toUpperCase() + l.slice(1)); });
},
falar: function (f, g, h) {
var i = g || "";
if (f && f.resumo) i += (i ? " · " : "") + f.resumo;
if (f && (f.acompanharam.length || f.fundacoes.length || f.ligacoes.length || f.inst)) i += " — Ctrl+Z desfaz tudo";
else if (g && !/Ctrl\+Z/.test(g)) i += " (Ctrl+Z desfaz)";
if (i) d(i);
if (f && f.avisos.length && typeof h === "function") h(i + ". " + f.avisos[0] + (f.avisos.length > 1 ? " (+" + (f.avisos.length - 1) + ")" : ""));
else if (typeof h === "function" && i) h(i + ".");
return i;
},
textoPrevia: function (f, g) {
if (!this.ligado()) return "vínculos desligados";
if (this.sozinho(g)) return "Alt: só esta peça";
if (!f) return "";
var h = f.acompanharam.length + f.fundacoes.length;
var i = f.inst, j = i ? [i.pecas ? i.pecas + (i.pecas === 1 ? " peça" : " peças") : "", i.tubos ? i.tubos + (i.tubos === 1 ? " tubo" : " tubos") : ""].filter(Boolean).join(" e ") : "";
if (j && !h) return "leva " + j + (f.pendentes.length ? " · " + f.pendentes.length + " não acompanha(m)" : "") + " (Alt: só esta)";
return (h ? h + (h === 1 ? " peça acompanha" : " peças acompanham") + (j ? " · leva " + j : "") : "nada acompanha") + (f.pendentes.length ? " · " + f.pendentes.length + " não acompanha(m)" : "") + " (Alt: só esta)";
},
linhas: function (f, g) {
var h = {}; (g || []).forEach(function (k) { h[String(k)] = 1; });
if (!f || !f.linhas) return [];
var i = Object.keys(f.linhas).filter(function (k) { return !h[k]; }).map(function (k) { var l = f.linhas[k]; return { id: k, a: l.a, b: l.b, k: l.k, h: l.h }; }), j = f.inst;
if (j && j.linhas) j.linhas.forEach(function (k, l) { i.push({ id: "inst" + l, a: [k.a[0] + j.d.x, k.a[1], k.a[2] + j.d.z], b: [k.b[0] + j.d.x, k.b[1], k.b[2] + j.d.z], k: "inst", h: 0 }); });
return i;
},
contorno: function (f) {
var g = f.b[0] - f.a[0], h = f.b[2] - f.a[2], i = Math.sqrt(g * g + h * h) || 1, j = -h / i * (f.h || 0) / 2, k = g / i * (f.h || 0) / 2;
var l = [{ x: f.a[0] + j, z: f.a[2] + k }, { x: f.b[0] + j, z: f.b[2] + k }, { x: f.b[0] - j, z: f.b[2] - k }, { x: f.a[0] - j, z: f.a[2] - k }];
return [[l[0], l[1]], [l[1], l[2]], [l[2], l[3]], [l[3], l[0]]];
}
};
try { if (typeof document !== "undefined") e._ouvir(); } catch (f) {}
a.BimVinculosUI = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
