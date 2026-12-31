/*RA:d9310ac9f538754f0d292ac6647cd797:b145f7901202afef03a5d6ca2a3ca4a6*/
(function (a) {
"use strict";
function b() { return a.MetalComponente || null; }
function c() { return a.MetalProntasUI || null; }
function d() { return a.MetalProntas || null; }
function e() { return a.BIM || null; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (t) { return false; } }
function g(t, u) { if (t == null || t === "") return u; var v = Number(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function h(t, u) { u = u == null ? 2 : u; return (Math.round(g(t, 0) * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ","); }
function i(t) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(t); } catch (u) {} }
function j(t, u, v) { try { if (a.UI && a.UI.toast) a.UI.toast(t, u || "info", v || 6000); } catch (w) {} }
function k(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[u]; }); }
var l = null;
var m = { lista: [], camada: null, pronta: null, arrasto: null, raf: 0, ultimo: null };
function n() {
if (typeof document === "undefined" || document.getElementById("mcomp-css")) return;
var t = document.createElement("style"); t.id = "mcomp-css";
t.textContent = ".mcomp-camada{position:absolute;inset:0;pointer-events:none;z-index:6}" +
".mcomp-alca{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid var(--surface,#fff);background:var(--amarelo,#d99a1e);box-shadow:0 0 0 1px var(--texto,#1d2733);pointer-events:auto;cursor:grab;padding:0}" +
".mcomp-alca[data-k=y]{border-radius:3px;cursor:ns-resize}.mcomp-alca:focus-visible{outline:2px solid var(--verde,#15803d);outline-offset:2px}.mcomp-alca.arrastando{cursor:grabbing;background:var(--verde,#15803d)}" +
".mcomp-rot{position:absolute;transform:translate(14px,-50%);white-space:nowrap;font-size:11.5px;padding:3px 7px;border-radius:6px;background:var(--surface,#fff);color:var(--texto,#1d2733);border:1px solid var(--linha,#9aa5b1);pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.18)}" +
".mcomp-rot.falha{border-color:var(--vermelho,#b91c1c);color:var(--vermelho,#b91c1c)}";
document.head.appendChild(t);
}
function o() { var t = c(); return t ? t.caixas() : []; }
function p(t) {
var u = a.BimMetal, v = [Infinity, Infinity, Infinity], w = [-Infinity, -Infinity, -Infinity], x = {};
o().forEach(function (y) { x[String(y.id)] = y; });
(t || []).forEach(function (y) {
var z = x[String(y)]; if (!z) return;
var A = [];
try { if (u && u.solidos && z.metal) u.solidos(z).forEach(function (B) { B.poli.forEach(function (C) { A.push(B.ponto(C[0], C[1], B.z0)); A.push(B.ponto(C[0], C[1], B.z1)); }); }); } catch (B) { A = []; }
if (!A.length && isFinite(+z.cx)) A.push([+z.cx, +z.cy + g(z.altura, 0) / 2, +z.cz], [+z.cx, +z.cy - g(z.altura, 0) / 2, +z.cz]);
A.forEach(function (B) { for (var C = 0; C < 3; C++) { v[C] = Math.min(v[C], B[C]); w[C] = Math.max(w[C], B[C]); } });
});
return isFinite(v[0]) ? { mn: v, mx: w } : null;
}
function q() { try { return !!(a.document && a.document.getElementById("modal-bg")); } catch (t) { return false; } }
function r() { var t = e(), u = t && t.host ? t.host() : null; return !!(u && u.isConnected && u.getClientRects().length); }
var s = {
ativo: function () { return f() && !!b() && !!c() && !!d(); },
estado: function () { return { st: l ? JSON.parse(JSON.stringify(l)) : null, alcas: m.lista.map(function (t) { return { k: t.k, campo: t.campo, valor: t.valor, p: t.p, dir: t.dir }; }), pronta: m.pronta, arrastando: !!m.arrasto, ultimo: m.ultimo }; },
expandir: function (t, u) {
if (!this.ativo() || !t) return t ? [t] : [];
var v = b().expandir(o(), t, l);
l = v.st;
if (l && !l.dentro) { var w = d().TIPOS[l.tipo] || {}; i("Componente: " + (w.rotulo || l.tipo) + " (" + v.uids.length + " peças). Tab entra na peça; duplo clique edita; as alças esticam e tudo se refaz."); }
return v.uids;
},
tecla: function (t) {
if (t.key !== "Tab" || t.ctrlKey || t.metaKey || t.altKey || !l || !this.ativo() || q() || m.arrasto) return false;
var u = t.target || {}; if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(u.tagName || "") && !(u.classList && u.classList.contains("mcomp-alca"))) return false;
if (u.isContentEditable || !r()) return false;
var v = e(), w = v && v.selecao ? v.selecao().uids || [] : [], x = d().prontas(o()).filter(function (z) { return z.id === l.pronta; })[0];
if (!x || !w.length || !w.every(function (z) { return x.pecas.indexOf(b().idDe(z)) >= 0; })) return false;
var y = b().tab(o(), l, !!t.shiftKey); if (!y) return false;
t.preventDefault(); t.stopPropagation();
l = y.st;
try { v.selecionar(y.uids, "trocar"); } catch (z) {}
i(y.texto);
return true;
},
duplo: function (t) {
if (!this.ativo() || !t) return false;
var u = b().idDe(t); if (!u) return false;
var v = b().grupo(o(), u); if (!v || !v.info || !v.info.par) return false;
var w = c(), x = w.pronta(v.id); if (!x) return false;
try { e().selecionar(v.pecas.map(function (y) { return "edit:" + y; }), "trocar"); } catch (y) {}
l = { pronta: v.id, tipo: v.tipo, peca: t, dentro: false };
this.ultimoDuplo = { pronta: v.id, tipo: x.tipo, n: v.n };
w.dialogo(x.tipo, { alvo: x });
return true;
},
aoSelecionar: function (t) {
if (!this.ativo() || m.arrasto) return;
var u = b().inteiro(o(), t);
if (!u) { this.limparAlcas(); return; }
if (m.pronta === u && m.lista.length) return;
this.montarAlcas(u);
},
limparAlcas: function () { m.lista = []; m.pronta = null; if (m.camada) m.camada.innerHTML = ""; if (m.raf && a.cancelAnimationFrame) a.cancelAnimationFrame(m.raf); m.raf = 0; },
montarAlcas: function (t) {
var u = c(), v = d(), w = e(); if (!u || !v || !w || !w.host || !w.telaDe) return false;
var x = u.pronta(t); if (!x || !x.info || !x.info.par) { this.limparAlcas(); return false; }
var y = v.parParaRefazer(x), z = b().alcas(x.tipo, y, p(x.pecas));
this.limparAlcas(); if (!z.length) return false;
n();
var A = w.host(); if (!A) return false;
if (!m.camada || m.camada.parentNode !== A) { m.camada = a.document.createElement("div"); m.camada.className = "mcomp-camada"; m.camada.setAttribute("data-mcomp", "alcas"); A.appendChild(m.camada); this._ligar(m.camada); }
m.pronta = t; m.lista = z; m.tipo = x.tipo;
z.forEach(function (D, E) {
var F = a.document.createElement("button"); F.type = "button"; F.className = "mcomp-alca"; F.setAttribute("data-mcomp-alca", String(E)); F.setAttribute("data-k", D.k);
F.title = D.rotulo + " (" + h(D.valor) + " m) — arraste para esticar; setas: 1 cm (Shift: 5 cm). Tudo se refaz; Ctrl+Z volta.";
F.setAttribute("aria-label", D.rotulo + " — alça para esticar"); m.camada.appendChild(F); D.dom = F;
});
var B = this, C = function () { if (!m.lista.length) { m.raf = 0; return; } B.posicionar(); m.raf = a.requestAnimationFrame ? a.requestAnimationFrame(C) : 0; };
C();
return true;
},
_tela: function (t) { var u = e(), v = u.host(), w = u.telaDe(t[0], t[1], t[2]), x = v.getBoundingClientRect(); return w ? { x: w.x - x.left, y: w.y - x.top, cx: w.x, cy: w.y, fora: !!w.atras } : null; },
posicionar: function () {
var t = this;
m.lista.forEach(function (u) {
if (!u.dom) return;
var v = m.arrasto && m.arrasto.a === u ? m.arrasto.P : u.p, w = t._tela(v); if (!w) return;
u.dom.style.display = w.fora ? "none" : ""; u.dom.style.left = w.x + "px"; u.dom.style.top = w.y + "px";
if (m.arrasto && m.arrasto.a === u && m.arrasto.rot) { m.arrasto.rot.style.left = w.x + "px"; m.arrasto.rot.style.top = w.y + "px"; }
});
},
_previa: function (t, u) {
var v = c(), w = d(), x = v.pronta(m.pronta); if (!x) return { ok: false, texto: "" };
var y = b().esticar(x.tipo, w.parParaRefazer(x), t.k, u); if (!y.ok) return { ok: false, texto: y.motivo || "não cabe", valor: y.valor };
var z = t.rotulo + ": " + h(y.valor) + " m";
if (x.tipo === "guardacorpo" && a.MetalAcessos && MetalAcessos.postsGuarda) { var A = MetalAcessos.postsGuarda(y.par), B = g(y.par.comprimento, 0), C = g(y.par.espac, 1); z += " · " + A.length + " montantes a ≤ " + h(C) + " m"; }
return { ok: true, texto: z, valor: y.valor, par: y.par };
},
_ligar: function (t) {
var u = this;
t.addEventListener("pointerdown", function (w) {
var x = w.target.closest ? w.target.closest("[data-mcomp-alca]") : null; if (!x) return;
var y = m.lista[+x.getAttribute("data-mcomp-alca")]; if (!y) return;
w.preventDefault(); w.stopPropagation();
try { x.setPointerCapture(w.pointerId); } catch (G) {}
var z = u._tela(y.p), A = [y.p[0] + y.dir[0], y.p[1] + y.dir[1], y.p[2] + y.dir[2]], B = u._tela(A);
var C = z && B ? [B.x - z.x, B.y - z.y] : [1, 0], D = C[0] * C[0] + C[1] * C[1];
if (D < 4) { C = y.k === "y" ? [0, -40] : [40, 0]; D = 1600; }
var E = a.document.createElement("div"); E.className = "mcomp-rot"; E.setAttribute("data-mcomp", "rotulo"); t.appendChild(E);
m.arrasto = { a: y, x0: w.clientX, y0: w.clientY, v: C, v2: D, valor: y.valor, P: y.p.slice(), rot: E, bt: x, id: w.pointerId };
x.classList.add("arrastando");
var F = u._previa(y, y.valor); E.textContent = F.texto; u.posicionar();
});
t.addEventListener("pointermove", function (w) {
var x = m.arrasto; if (!x || w.pointerId !== x.id) return;
var y = ((w.clientX - x.x0) * x.v[0] + (w.clientY - x.y0) * x.v[1]) / x.v2, z = w.shiftKey ? 0.05 : 0.01;
var A = Math.round((x.a.valor + y) / z) * z, B = u._previa(x.a, A);
x.valor = B.valor != null ? B.valor : A; var C = x.valor - x.a.valor;
x.P = [x.a.p[0] + x.a.dir[0] * C, x.a.p[1] + x.a.dir[1] * C, x.a.p[2] + x.a.dir[2] * C];
x.rot.textContent = B.texto; x.rot.classList.toggle("falha", !B.ok); x.okPrev = B.ok;
u.posicionar();
});
function v(w, x) {
var y = m.arrasto; if (!y) return;
m.arrasto = null;
try { y.bt.releasePointerCapture(y.id); } catch (z) {}
y.bt.classList.remove("arrastando"); if (y.rot && y.rot.parentNode) y.rot.parentNode.removeChild(y.rot);
if (x || Math.abs(y.valor - y.a.valor) < 0.005) { u.posicionar(); return; }
u.esticar(y.a.k, y.valor);
}
t.addEventListener("pointerup", function (w) { v(w, false); });
t.addEventListener("pointercancel", function (w) { v(w, true); });
t.addEventListener("keydown", function (w) {
var x = w.target.closest ? w.target.closest("[data-mcomp-alca]") : null; if (!x) return;
var y = m.lista[+x.getAttribute("data-mcomp-alca")]; if (!y) return;
var z = w.shiftKey ? 0.05 : 0.01, A = (w.key === "ArrowRight" || w.key === "ArrowUp") ? z : ((w.key === "ArrowLeft" || w.key === "ArrowDown") ? -z : 0);
if (w.key === "Escape" && m.arrasto) { w.preventDefault(); v(w, true); return; }
if (!A) return;
w.preventDefault(); w.stopPropagation();
u.esticar(y.k, y.valor + A);
});
},
esticar: function (t, u) {
var v = c(), w = d(), x = e(), y = v ? v.pronta(m.pronta || (l && l.pronta)) : null;
if (!y || !y.info || !y.info.par) return { ok: false, motivo: "Selecione o componente." };
var z = b().esticar(y.tipo, w.parParaRefazer(y), t, u);
if (!z.ok) { i("Esticar: " + z.motivo); j(z.motivo, "aviso", 7000); return z; }
var A = x && x.editarEstado ? (x.editarEstado() || {}).ops : null;
var B = v.colocar(y.tipo, z.par, {}, y, { semEnquadrar: true });
if (!B || !B.ok) return B || { ok: false };
m.ultimo = { tipo: y.tipo, prontaId: y.id, campo: z.campo, valor: z.valor, antes: A, depois: x && x.editarEstado ? (x.editarEstado() || {}).ops : null, montantes: B.medidas ? B.medidas.montantes : null, espac: z.par.espac, resumo: B.resumo };
if (y.tipo === "guardacorpo" && b().espacamentoGuarda) { var C = b().espacamentoGuarda(B); if (C) { m.ultimo.vaoMax = C.max; m.ultimo.espacOk = C.ok; } }
i(z.texto + " — refeito no lugar (" + Object.keys(B.finais || {}).length + " peças). Ctrl+Z volta.");
this.reselecionar(y.id);
return { ok: true, r: B, valor: z.valor };
},
reselecionar: function (t) {
var u = this, v = 0;
m.lista = []; m.pronta = null;
(function w() {
var x = c(), y = e(), z = x ? x.pronta(t) : null;
var A = z && y && y.selecionar ? y.selecionar(z.pecas.map(function (B) { return "edit:" + B; }), "trocar") : [];
if ((!A || !A.length) && ++v < 30) { setTimeout(w, 60); return; }
l = z ? { pronta: t, tipo: z.tipo, peca: "edit:" + z.pecas[0], dentro: false } : null;
if (z) u.montarAlcas(t);
})();
},
resolverPar: function (t, u) {
if (t !== "guardacorpo" || !u || u.fixacao !== "auto" || !a.MetalAcessos || !MetalAcessos.postsGuarda) return u;
var v = a.MetalEscadaLinha; if (!v || !v.elementos || !v.elementoEm) return u;
var w = u._prontaId ? String(u._prontaId) : null;
var x = v.elementos(o()).filter(function (B) { var C = B.caixa || {}; return !(C.metal && C.metal.acessorio) && !(w && String(C.pronta) === w); });
var y = MetalAcessos.postsGuarda(u), z = b().fixacaoPorMontante(y, x, v.elementoEm);
var A = JSON.parse(JSON.stringify(u));
A.fixacoes = z.codigos.join(";");
A.suporte = z.por.c && !z.por.s ? "concreto" : (z.por.s && !z.por.c ? "aco" : (z.por.c ? "misto" : ""));
if (z.concreto) { if (!(g(A.concEsp, 0) > 0) && z.concreto.esp) A.concEsp = z.concreto.esp; if (!(g(A.concFck, 0) > 0) && z.concreto.fck) A.concFck = z.concreto.fck; }
A.fixAuto = z.texto;
return A;
}
};
if (typeof a.addEventListener === "function") a.addEventListener("keydown", function (t) { try { s.tecla(t); } catch (u) {} }, true);
a.MetalComponenteUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
