/*RA:05c3c4e0fb56a94871d7bc1a7b2424b0:458568178b860d526833f8d4c9cff6da*/
(function (a) {
"use strict";
function b() { return a.BimCaixa || null; }
function c() { return a.BimRibbon || null; }
function d() { return a.BimDisciplinas || null; }
function e() { return a.BimShell || null; }
function f(k, l, m) { var n = document.createElement(k); if (l) n.className = l; if (m != null) n.textContent = m; return n; }
function g(k, l, m) {
if (a.IconesBim && a.IconesBim.get) { var n = a.IconesBim.get(k, l || 16, m); if (n) return n; }
try { if (a.Icones && a.Icones.get) { var o = a.Icones.get(k, l || 16); if (o) return o; } } catch (p) {}
return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
}
function h() { try { return a.localStorage || null; } catch (k) { return null; } }
function i(k) { return String((k && k.rotulo) || "").split("\n").join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
var j = {
_el: null, _sig: "", _disc: null,
montar: function () {
var k = this, l = f("div", "rv-caixa");
l.setAttribute("data-rv-caixa", "1");
l.setAttribute("role", "toolbar");
l.setAttribute("aria-orientation", "vertical");
l.setAttribute("aria-label", "Caixa de ferramentas");
var m = b() ? b().lerEstado(h()) : { recolhida: false };
l.setAttribute("data-recolhida", m.recolhida ? "1" : "0");
var n = f("button", "bcx-rec");
n.type = "button"; n.setAttribute("data-bcx", "recolher");
n.title = "Recolher a caixa de ferramentas (fica um filete na borda; clique nele para trazer de volta)";
n.setAttribute("aria-label", "Recolher a caixa de ferramentas");
n.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M9.5 4.5 6 8l3.5 3.5"/></svg>';
n.onclick = function () { k.recolher(true); };
l.appendChild(n);
var o = f("div", "bcx-corpo");
o.setAttribute("data-bcx", "corpo");
l.appendChild(o);
var p = f("button", "bcx-filete");
p.type = "button"; p.setAttribute("data-bcx", "abrir");
p.title = "Mostrar a caixa de ferramentas (também em Vista › Interface do usuário)";
p.setAttribute("aria-label", "Mostrar a caixa de ferramentas");
p.onclick = function () { k.recolher(false); };
l.appendChild(p);
o.addEventListener("click", function (q) {
var r = q.target && q.target.closest ? q.target.closest(".bcx-bt") : null; if (!r || r.disabled) return;
if (q.detail >= 2) return;
k.executar(r.getAttribute("data-bcx-cmd"));
});
o.addEventListener("dblclick", function (q) {
var r = q.target && q.target.closest ? q.target.closest(".bcx-bt") : null; if (!r || r.disabled) return;
k.tipoEOpcoes(r.getAttribute("data-bcx-cmd"));
});
o.addEventListener("keydown", function (q) {
var r = q.key; if (r !== "ArrowDown" && r !== "ArrowUp" && r !== "Home" && r !== "End") return;
var s = [].filter.call(o.querySelectorAll(".bcx-bt"), function (w) { return !w.disabled && w.getClientRects().length > 0; });
if (!s.length) return;
var t = s.indexOf(document.activeElement), u = s.length;
var v = r === "Home" ? 0 : r === "End" ? u - 1 : r === "ArrowDown" ? (t + 1) % u : (t <= 0 ? u - 1 : t - 1);
try { s[v].focus(); } catch (w) {}
q.preventDefault();
});
try { if (a.BimFavoritosUI && a.BimFavoritosUI.ligarCaixa) a.BimFavoritosUI.ligarCaixa(o); } catch (q) {}
this._el = l; this._sig = ""; this._disc = null;
this.sincronizar();
try {
if (a.ResizeObserver) { this._ro = new a.ResizeObserver(function () { k._ajustarAltura(); }); this._ro.observe(o); }
else a.addEventListener("resize", function () { k._ajustarAltura(); });
} catch (q) {}
return l;
},
_ajustarAltura: function () {
var k = this.elemento() || this._el; if (!k) return false;
var l = k.querySelector('[data-bcx="corpo"]'); if (!l) return false;
var m = k.getAttribute("data-compacta") === "1";
if (m) k.removeAttribute("data-compacta");
var n = l.clientHeight, o = n > 0 && l.scrollHeight > n + 1;
if (o) k.setAttribute("data-compacta", "1");
return o;
},
elemento: function () { return this._el && document.body.contains(this._el) ? this._el : null; },
recolhida: function () { var k = this.elemento(); return !!(k && k.getAttribute("data-recolhida") === "1"); },
recolher: function (k) {
var l = this.elemento(); if (!l) return false;
k = k == null ? !this.recolhida() : !!k;
l.setAttribute("data-recolhida", k ? "1" : "0");
if (b()) b().gravarEstado(h(), { recolhida: k });
try { a.requestAnimationFrame(function () { try { var o = a.BIM; if (o && o.redimensionar) o.redimensionar(); if (o && o.vistasRedimensionar) o.vistasRedimensionar(); } catch (p) {} }); } catch (o) {}
var m = l.querySelector(k ? ".bcx-filete" : ".bcx-rec"); if (m && l.contains(document.activeElement)) { try { m.focus(); } catch (o) {} }
var n = e(); if (n && n.status) n.status(k ? "Caixa de ferramentas recolhida: o filete na borda a traz de volta." : "Caixa de ferramentas à vista.");
return k;
},
_caminho: function (k) {
var l = b(), m = c(), n = d(); if (!l || !m || !m.ABAS) return null;
return l.caminhoVivo(k, m.ABAS, function (o, p) { try { return n && n.rotuloAba ? n.rotuloAba(o, p) : p; } catch (q) { return p; } });
},
_estado: function (k) {
var l = c(); if (!l || !l.comando) return null;
var m = l.comando(k); if (!m) return null;
if (l.visivel && !l.visivel(m)) return null;
var n = this._caminho(k);
if (n && l.naDisciplina && !l.naDisciplina(m, n.aba)) return null;
var o = l.disponibilidade ? l.disponibilidade(k) : { ok: true };
return { cm: m, cam: n, ok: !!o.ok, motivo: o.motivo || "", emBreve: !!o.emBreve, ativo: !!(l.ativo && l.ativo(k)), alterna: (m.tipo || "botao") === "alterna" };
},
sincronizar: function () {
var k = this.elemento() || this._el; if (!k) return false;
var l = b(), m = d(); if (!l) return false;
var n = "completo", o = "";
try { if (m) { n = m.atual(); var p = m.get(n); o = p ? (p.curto || p.nome) : ""; } } catch (x) {}
var q = this, r = l.grupos(n, o), s = [], t = {};
r.forEach(function (x) { x.ids.forEach(function (y) { var z = q._estado(y); t[y] = z; s.push(y + ":" + (z ? (z.ok ? 1 : 0) + (z.ativo ? "a" : "") + (z.emBreve ? "b" : "") : "-")); }); });
var u = n + "|" + s.join(",");
if (u === this._sig) return false;
var v = n + "|" + s.map(function (x) { return x.replace(/:.*$/, "") + (/:-$/.test(x) ? "-" : ""); }).join(",");
var w = k.querySelector('[data-bcx="corpo"]');
if (v !== this._forma || !w.firstChild) { this._desenhar(w, r, t); this._forma = v; }
else this._acender(w, t);
k.setAttribute("data-bcx-disc", n);
this._sig = u;
this._ajustarAltura();
return true;
},
_desenhar: function (k, l, m) {
var n = this;
k.innerHTML = "";
l.forEach(function (o) {
var p = o.ids.filter(function (r) { return !!m[r]; });
if (!p.length) return;
var q = f("div", "bcx-grupo" + (o.id === "disc" ? " bcx-grupo-disc" : ""));
q.setAttribute("role", "group"); q.setAttribute("aria-label", o.nome); q.setAttribute("data-bcx-grupo", o.id);
q.title = o.nome;
p.forEach(function (r) {
var s = m[r], t = s.cm;
var u = f("div", "bcx-item"); u.setAttribute("data-bcx-id", r);
var v = f("button", "bcx-bt"); v.type = "button"; v.setAttribute("data-bcx-cmd", r);
v.setAttribute("aria-label", i(t));
var w = s.alterna, x = a.BimFavoritosUI, y = !!(x && x.temGaleria && x.temGaleria(r, o.id));
v.title = b().dica(i(t), t.dica, s.cam ? s.cam.texto : "", w) +
(y ? (a.BimFavoritos && a.BimFavoritos.temGaleria(r) ? "\nSetinha ou botão direito: favoritos e recentes, com a miniatura do tipo." : "\nSetinha ou botão direito: mais ferramentas (Medir, Região preenchida).") : "");
var z = (a.Icones && a.Icones.deComando) ? a.Icones.deComando(r, t.icone) : t.icone;
v.innerHTML = g(z || "quadrado", 16, r);
u.appendChild(v);
var A = f("span", "bcx-seta"); A.setAttribute("data-bcx-seta", r); A.hidden = true; A.setAttribute("aria-hidden", "true"); u.appendChild(A);
if (x && x.prepararSeta) x.prepararSeta(A, r, o.id, v);
q.appendChild(u);
});
k.appendChild(q);
});
this._acender(k, m);
},
_acender: function (k, l) {
[].forEach.call(k.querySelectorAll(".bcx-bt"), function (m) {
var n = l[m.getAttribute("data-bcx-cmd")]; if (!n) return;
m.disabled = !n.ok && !n.emBreve;
if (n.emBreve) m.setAttribute("data-rv-embreve", "1"); else m.removeAttribute("data-rv-embreve");
if (n.alterna) m.setAttribute("aria-pressed", n.ativo ? "true" : "false"); else m.removeAttribute("aria-pressed");
if (!n.ok && n.motivo) m.setAttribute("data-bcx-motivo", n.motivo); else m.removeAttribute("data-bcx-motivo");
});
},
executar: function (k) {
var l = e(), m = c(); if (!l || !k) return null;
var n = m && m.comando ? m.comando(k) : null;
if (n && n.emBreve && l._emBreve) { l._emBreve(n); return { ok: false, emBreve: true }; }
return l.executar(k);
},
tipoEOpcoes: function (k, l) {
var m = c(), n = e(), o = this; if (!m || !n || !k) return false;
var p = m.comando(k);
if (!l && p && (p.tipo || "botao") === "alterna" && !m.ativo(k)) this.executar(k);
try { if (a.BimFita && a.BimFita._garantirProps) a.BimFita._garantirProps(); } catch (u) {}
var q = n.raiz ? n.raiz() : null;
var r = q ? q.querySelector(".rv-props [data-rv-tsel]") : null;
var s = r || (q ? q.querySelector(".rv-props .rv-tipo-sel select") : null);
if (!s && !l) { setTimeout(function () { o.tipoEOpcoes(k, true); }, 150); return false; }
var t = null; try { t = a.BimBarraOpcoes && a.BimBarraOpcoes.elemento ? a.BimBarraOpcoes.elemento() : null; } catch (u) {}
[s, t].forEach(function (u) {
if (!u) return;
u.classList.add("fx-realce");
setTimeout(function () { try { u.classList.remove("fx-realce"); } catch (v) {} }, 1600);
});
if (s) { try { s.focus(); } catch (u) {} }
if (r && r.getAttribute("aria-expanded") !== "true") { try { r.click(); } catch (u) {} }
n.status(s ? "Escolha o tipo em Propriedades; as opções da ferramenta (nível, peitoril, lado da folha) estão na barra de opções, sob a fita."
: "As opções da ferramenta estão na barra de opções, sob a fita.");
this._ultimoTipo = s ? (r ? "lista" : "select") : "";
return !!s;
},
slotSeta: function (k) { var l = this.elemento(); return l ? l.querySelector('[data-bcx-seta="' + String(k).replace(/"/g, "") + '"]') : null; }
};
a.BimCaixaUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
