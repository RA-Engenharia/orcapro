/*RA:7946b461a079ecdb0ea6e2e0d0d3292a:c6d14141cd5fcd3ec5d0989a038a6a0e*/
(function (a) {
"use strict";
function b(f) { return String(f == null ? "" : f).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(f, g) { return Number(f).toFixed(g).replace(".", ","); }
var d = { giro: -35, incl: 28, zoom: 1, dx: 0, dy: 0 };
var e = {
_op: {}, _pav: "", _cam: null, _m: null, _c: null, _sel: null,
montar: function (f, g) {
var h = a.AlvMapa, i = this; if (!f || !h || !g.r) return false; if (!this._cam) this._cam = { giro: d.giro, incl: d.incl, zoom: 1, dx: 0, dy: 0 };
var j = h.modo(g.modo), k = h.opcoes(g.r, j.id), l = k.some(function (s) { return s.id === i._op[j.id]; }) ? this._op[j.id] : (k[0] || {}).id || "", m = g.r.pavimentos; if (this._pav !== "" && !m[+this._pav]) this._pav = "";
if (j.id === "deslocamento" && !this._op[j.id]) { var n = h.piorDesloc(g.E, g.r); if (n) l = "c" + n.caso; }
function o(s, t, u, v) { return '<label class="mp-s"><span>' + t + '</span><select class="inp" data-mapa="' + s + '">' + u.map(function (w) { return '<option value="' + b(w.id) + '"' + (String(w.id) === String(v) ? " selected" : "") + ">" + b(w.nome) + "</option>"; }).join("") + "</select></label>"; }
var p = this._m = h.mapa(g.E, g.r, { modo: j.id, op: l, pav: this._pav }); this._o = g; this._sel = null;
f.innerHTML = '<div class="mp-t"><b>' + b(p.titulo) + '</b><span class="mp-ss">' + (k.length > 1 ? o("op", j.id === "sobrecarga" ? "Mostrar" : "Vento", k, l) : "") + (m.length > 1 ? o("pav", "Pavimento", [{ id: "", nome: "Todos" }].concat(m.map(function (s, t) { return { id: t, nome: s.nome }; })), this._pav) : "") + "</span></div>" +
(p.ok ? '<div class="mp-q"><canvas data-mapa="tela" tabindex="0" role="img" aria-label="' + b(p.titulo + ". " + p.notas.join(" ")) + '"></canvas><div class="mp-l" data-mapa="escala"></div><div class="mp-v" data-mapa="valor" hidden></div></div><div class="mp-p"><span data-mapa="peca" aria-live="polite">Arraste para girar. Clique numa parede para ver o valor dela.</span><button type="button" class="btn sm" data-mapa-bt="ver" hidden>Ver no 3D</button><button type="button" class="btn sm" data-mapa-bt="volta">Vista inicial</button></div><ul class="mp-n">' + p.notas.map(function (s) { return "<li>" + b(s) + "</li>"; }).join("") + "</ul>"
: '<div class="st av" data-mapa="motivo">' + b(p.motivo) + "</div>");
[].forEach.call(f.querySelectorAll("select[data-mapa]"), function (s) { s.addEventListener("change", function () { if (s.getAttribute("data-mapa") === "op") i._op[j.id] = s.value; else i._pav = s.value; i.montar(f, g); }); });
if (!p.ok) return true;
var q = "", r; for (r = 0; r < 20; r++) q += '<i style="background:' + h.cor(p.max - (p.max - p.min) * (r + 0.5) / 20, p) + '"></i>';
f.querySelector('[data-mapa="escala"]').innerHTML = '<em>' + b(p.un) + '</em><div class="mp-b">' + q + '</div><div class="mp-m">' + h.marcas(p, 5).reverse().map(function (s) { return "<span>" + c(s, p.casas) + "</span>"; }).join("") + "</div>";
this._ligar(f); this.pintar(); if (a.ResizeObserver) { if (this._ro) this._ro.disconnect(); this._ro = new a.ResizeObserver(function () { i.pintar(); }); this._ro.observe(f.querySelector(".mp-q")); }
return true;
},
pintar: function () {
var f = document.querySelector('canvas[data-mapa="tela"]'), g = a.AlvMapa, h = this._m, i = this; if (!f || !h || !h.ok) return; var j = f.clientWidth, k = f.clientHeight, l = a.devicePixelRatio || 1; if (j < 10 || k < 10) return;
if (f.width !== Math.round(j * l) || f.height !== Math.round(k * l)) { f.width = Math.round(j * l); f.height = Math.round(k * l); }
var m = f.getContext("2d"), n = this._cam, o = this._c = g.cena(h, { w: j, h: k, giro: n.giro, incl: n.incl, zoom: n.zoom, dx: n.dx, dy: n.dy }), p = a.getComputedStyle(f).color; m.setTransform(l, 0, 0, l, 0, 0); m.clearRect(0, 0, j, k); m.lineJoin = "round";
function q(r, s) { m.beginPath(); r.forEach(function (t, u) { if (u) m.lineTo(t[0], t[1]); else m.moveTo(t[0], t[1]); }); if (s) m.closePath(); }
m.strokeStyle = "#8b95a5"; m.lineWidth = 0.8; o.linhas.forEach(function (r) { q(r, true); m.stroke(); });
o.polis.forEach(function (r) { q(r.pts, true); m.fillStyle = r.cor; m.fill(); m.strokeStyle = r.q.laje ? "#4b5563" : r.cor; m.lineWidth = r.q.laje ? 0.9 : 0.6; m.stroke(); });
if (this._sel) { m.strokeStyle = p; m.lineWidth = 1.6; o.polis.forEach(function (r) { if (r.q.nome === i._sel.nome && r.q.pav === i._sel.pav && r.q.v != null) { q(r.pts, true); m.stroke(); } }); }
m.strokeStyle = p; m.fillStyle = p; m.font = "600 12px system-ui,Arial,sans-serif"; m.textAlign = "center"; m.lineWidth = 2;
o.setas.forEach(function (r) { var s = r.b[0] - r.a[0], t = r.b[1] - r.a[1], u = Math.sqrt(s * s + t * t) || 1; s /= u; t /= u; q([r.a, r.b]); m.stroke(); q([r.b, [r.b[0] - 9 * s - 4 * t, r.b[1] - 9 * t + 4 * s], [r.b[0] - 9 * s + 4 * t, r.b[1] - 9 * t - 4 * s]], true); m.fill(); var v = m.textAlign; m.textAlign = s > 0.3 ? "right" : s < -0.3 ? "left" : "center"; m.fillText(r.texto, r.a[0] - 7 * s, r.a[1] - 10 * t + 4); m.textAlign = v; });
},
_texto: function (f) { var g = this._m, h = this._o.r.pavimentos[f.pav]; return (f.laje ? "Laje " : "Parede ") + f.nome + (h ? ", " + h.nome : "") + (f.v == null ? "" : ": " + c(f.v, g.casas) + " " + g.un); },
_ligar: function (f) {
var g = this, h = f.querySelector("canvas"), i = f.querySelector('[data-mapa="valor"]'), j = f.querySelector('[data-mapa="peca"]'), k = f.querySelector('[data-mapa-bt="ver"]'), l = null, m = this._cam, n = 0;
function o() { if (n) return; n = 1; (a.requestAnimationFrame || setTimeout)(function () { n = 0; g.pintar(); }); }
function p(q) { var r = h.getBoundingClientRect(); return [q.clientX - r.left, q.clientY - r.top]; }
h.addEventListener("pointerdown", function (q) { l = { x: q.clientX, y: q.clientY, giro: m.giro, incl: m.incl, dx: m.dx, dy: m.dy, pan: q.button === 1 || q.shiftKey, foi: false }; try { h.setPointerCapture(q.pointerId); } catch (r) {} q.preventDefault(); h.focus({ preventScroll: true }); });
h.addEventListener("pointermove", function (q) {
if (l) { var r = q.clientX - l.x, s = q.clientY - l.y; if (Math.abs(r) + Math.abs(s) > 3) l.foi = true; if (!l.foi) return; if (l.pan) { m.dx = l.dx + r; m.dy = l.dy + s; } else { m.giro = l.giro - r * 0.5; m.incl = Math.max(4, Math.min(86, l.incl + s * 0.4)); } i.hidden = true; o(); return; }
var t = p(q), u = g._c && a.AlvMapa.noPonto(g._c, t[0], t[1]); i.hidden = !u; if (u) { i.textContent = g._texto(u); i.style.left = Math.min(t[0] + 14, h.clientWidth - i.offsetWidth - 4) + "px"; i.style.top = Math.max(4, t[1] - 30) + "px"; }
});
h.addEventListener("pointerup", function (q) { var r = l; l = null; if (!r || r.foi) return; var s = p(q), t = g._c && a.AlvMapa.noPonto(g._c, s[0], s[1]); g._sel = t; j.textContent = t ? g._texto(t) : "Arraste para girar. Clique numa parede para ver o valor dela."; k.hidden = !(t && t.parede && g._o.verParede); g.pintar(); });
h.addEventListener("pointercancel", function () { l = null; }); h.addEventListener("pointerleave", function () { if (!l) i.hidden = true; });
h.addEventListener("wheel", function (q) { q.preventDefault(); m.zoom = Math.max(0.4, Math.min(8, m.zoom * Math.pow(1.0015, -q.deltaY))); o(); }, { passive: false });
h.addEventListener("keydown", function (q) { var r = q.key; if (r === "ArrowLeft") m.giro += 5; else if (r === "ArrowRight") m.giro -= 5; else if (r === "ArrowUp") m.incl = Math.min(86, m.incl + 4); else if (r === "ArrowDown") m.incl = Math.max(4, m.incl - 4); else if (r === "+" || r === "=") m.zoom = Math.min(8, m.zoom * 1.15); else if (r === "-") m.zoom = Math.max(0.4, m.zoom / 1.15); else return; q.preventDefault(); q.stopPropagation(); o(); });
f.querySelector('[data-mapa-bt="volta"]').addEventListener("click", function () { Object.keys(d).forEach(function (q) { m[q] = d[q]; }); g.pintar(); });
k.addEventListener("click", function () { if (g._sel && g._sel.parede) g._o.verParede(g._sel.parede, g._texto(g._sel)); });
},
CSS: ".mp-abas{display:flex;flex-wrap:wrap;gap:2px;border-bottom:1px solid var(--borda,#ccd);margin:12px 0 10px}.mp-abas button{font:inherit;font-weight:600;padding:7px 11px;border:0;border-bottom:3px solid transparent;background:none;color:inherit;opacity:.72;cursor:pointer}.mp-abas button:hover{opacity:1}.mp-abas button[aria-selected=true]{opacity:1;border-bottom-color:currentColor}.mp-abas button:disabled{opacity:.35;cursor:default}.mp-t{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;margin-bottom:8px}.mp-ss{display:flex;flex-wrap:wrap;gap:8px 14px}.mp-s{display:flex;gap:6px;align-items:center;font-size:12.5px}.mp-s select{width:auto;max-width:250px}.mp-q{position:relative;border:1px solid var(--borda,#ccd);border-radius:8px;height:clamp(280px,calc(100vh - 540px),640px);overflow:hidden}.mp-q canvas{position:absolute;left:0;top:0;width:calc(100% - 84px);height:100%;touch-action:none;cursor:grab;color:inherit}.mp-q canvas:active{cursor:grabbing}.mp-q canvas:focus-visible{outline:2px solid currentColor;outline-offset:-3px}.mp-l{position:absolute;right:8px;top:10px;bottom:12px;width:72px;font-size:12px;font-variant-numeric:tabular-nums}.mp-l em{font-style:normal;font-weight:600;display:block;height:20px}.mp-b{position:absolute;left:0;top:24px;bottom:0;width:14px;display:flex;flex-direction:column;border-radius:3px;overflow:hidden}.mp-b i{flex:1}.mp-m{position:absolute;left:20px;top:17px;bottom:-7px;display:flex;flex-direction:column;justify-content:space-between}.mp-v{position:absolute;padding:4px 8px;border-radius:5px;background:#0d1420;color:#fff;font-size:12.5px;font-weight:600;pointer-events:none;white-space:nowrap}.mp-p{display:flex;gap:8px;align-items:center;margin:8px 0}.mp-p span{flex:1;font-weight:600}.mp-n{margin:0;padding-left:18px}.mp-n li{margin:3px 0}"
};
a.AlvMapaUI = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
