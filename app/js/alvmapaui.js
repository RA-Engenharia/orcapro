/* alvmapaui.js — as abas em cores da janela "Alvenaria estrutural" (27/12/2026): desenha o js/alvmapa.js num quadro que gira.
 * Arrastar gira, roda do mouse aproxima, passar o mouse diz o valor, clicar escolhe a parede. Só fiação: número nenhum nasce aqui.
 *   AlvMapaUI.montar(caixa, { E, r, modo, verParede(id) }) */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return Number(v).toFixed(c).replace(".", ","); }
  var CAM0 = { giro: -35, incl: 28, zoom: 1, dx: 0, dy: 0 };
  var UIM = {
    _op: {}, _pav: "", _cam: null, _m: null, _c: null, _sel: null,
    montar: function (z, o) {
      var M = global.AlvMapa, self = this; if (!z || !M || !o.r) return false; if (!this._cam) this._cam = { giro: CAM0.giro, incl: CAM0.incl, zoom: 1, dx: 0, dy: 0 };
      var md = M.modo(o.modo), ops = M.opcoes(o.r, md.id), op = ops.some(function (q) { return q.id === self._op[md.id]; }) ? this._op[md.id] : (ops[0] || {}).id || "", pv = o.r.pavimentos; if (this._pav !== "" && !pv[+this._pav]) this._pav = "";
      if (md.id === "deslocamento" && !this._op[md.id]) { var pd = M.piorDesloc(o.E, o.r); if (pd) op = "c" + pd.caso; }   /* abre no vento que mais desloca */
      function sel(c, rot, l, v) { return '<label class="mp-s"><span>' + rot + '</span><select class="inp" data-mapa="' + c + '">' + l.map(function (q) { return '<option value="' + esc(q.id) + '"' + (String(q.id) === String(v) ? " selected" : "") + ">" + esc(q.nome) + "</option>"; }).join("") + "</select></label>"; }
      var m = this._m = M.mapa(o.E, o.r, { modo: md.id, op: op, pav: this._pav }); this._o = o; this._sel = null;
      z.innerHTML = '<div class="mp-t"><b>' + esc(m.titulo) + '</b><span class="mp-ss">' + (ops.length > 1 ? sel("op", md.id === "sobrecarga" ? "Mostrar" : "Vento", ops, op) : "") + (pv.length > 1 ? sel("pav", "Pavimento", [{ id: "", nome: "Todos" }].concat(pv.map(function (p, i) { return { id: i, nome: p.nome }; })), this._pav) : "") + "</span></div>" +
        (m.ok ? '<div class="mp-q"><canvas data-mapa="tela" tabindex="0" role="img" aria-label="' + esc(m.titulo + ". " + m.notas.join(" ")) + '"></canvas><div class="mp-l" data-mapa="escala"></div><div class="mp-v" data-mapa="valor" hidden></div></div><div class="mp-p"><span data-mapa="peca" aria-live="polite">Arraste para girar. Clique numa parede para ver o valor dela.</span><button type="button" class="btn sm" data-mapa-bt="ver" hidden>Ver no 3D</button><button type="button" class="btn sm" data-mapa-bt="volta">Vista inicial</button></div><ul class="mp-n">' + m.notas.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>"
          : '<div class="st av" data-mapa="motivo">' + esc(m.motivo) + "</div>");
      [].forEach.call(z.querySelectorAll("select[data-mapa]"), function (s) { s.addEventListener("change", function () { if (s.getAttribute("data-mapa") === "op") self._op[md.id] = s.value; else self._pav = s.value; self.montar(z, o); }); });
      if (!m.ok) return true;
      var esq = "", i; for (i = 0; i < 20; i++) esq += '<i style="background:' + M.cor(m.max - (m.max - m.min) * (i + 0.5) / 20, m) + '"></i>';
      z.querySelector('[data-mapa="escala"]').innerHTML = '<em>' + esc(m.un) + '</em><div class="mp-b">' + esq + '</div><div class="mp-m">' + M.marcas(m, 5).reverse().map(function (v) { return "<span>" + br(v, m.casas) + "</span>"; }).join("") + "</div>";
      this._ligar(z); this.pintar(); if (global.ResizeObserver) { if (this._ro) this._ro.disconnect(); this._ro = new global.ResizeObserver(function () { self.pintar(); }); this._ro.observe(z.querySelector(".mp-q")); }
      return true;
    },
    pintar: function () {
      var cv = document.querySelector('canvas[data-mapa="tela"]'), M = global.AlvMapa, m = this._m, self = this; if (!cv || !m || !m.ok) return; var w = cv.clientWidth, h = cv.clientHeight, dp = global.devicePixelRatio || 1; if (w < 10 || h < 10) return;
      if (cv.width !== Math.round(w * dp) || cv.height !== Math.round(h * dp)) { cv.width = Math.round(w * dp); cv.height = Math.round(h * dp); }
      var g = cv.getContext("2d"), K = this._cam, c = this._c = M.cena(m, { w: w, h: h, giro: K.giro, incl: K.incl, zoom: K.zoom, dx: K.dx, dy: K.dy }), txt = global.getComputedStyle(cv).color; g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = "round";
      function linha(l, fecha) { g.beginPath(); l.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); if (fecha) g.closePath(); }
      g.strokeStyle = "#8b95a5"; g.lineWidth = 0.8; c.linhas.forEach(function (l) { linha(l, true); g.stroke(); });
      c.polis.forEach(function (p) { linha(p.pts, true); g.fillStyle = p.cor; g.fill(); g.strokeStyle = p.q.laje ? "#4b5563" : p.cor; g.lineWidth = p.q.laje ? 0.9 : 0.6; g.stroke(); });
      if (this._sel) { g.strokeStyle = txt; g.lineWidth = 1.6; c.polis.forEach(function (p) { if (p.q.nome === self._sel.nome && p.q.pav === self._sel.pav && p.q.v != null) { linha(p.pts, true); g.stroke(); } }); }
      g.strokeStyle = txt; g.fillStyle = txt; g.font = "600 12px system-ui,Arial,sans-serif"; g.textAlign = "center"; g.lineWidth = 2;
      c.setas.forEach(function (s) { var dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], n = Math.sqrt(dx * dx + dy * dy) || 1; dx /= n; dy /= n; linha([s.a, s.b]); g.stroke(); linha([s.b, [s.b[0] - 9 * dx - 4 * dy, s.b[1] - 9 * dy + 4 * dx], [s.b[0] - 9 * dx + 4 * dy, s.b[1] - 9 * dy - 4 * dx]], true); g.fill(); var ta = g.textAlign; g.textAlign = dx > 0.3 ? "right" : dx < -0.3 ? "left" : "center"; g.fillText(s.texto, s.a[0] - 7 * dx, s.a[1] - 10 * dy + 4); g.textAlign = ta; });
    },
    _texto: function (q) { var m = this._m, p = this._o.r.pavimentos[q.pav]; return (q.laje ? "Laje " : "Parede ") + q.nome + (p ? ", " + p.nome : "") + (q.v == null ? "" : ": " + br(q.v, m.casas) + " " + m.un); },
    _ligar: function (z) {
      var self = this, cv = z.querySelector("canvas"), va = z.querySelector('[data-mapa="valor"]'), pe = z.querySelector('[data-mapa="peca"]'), bv = z.querySelector('[data-mapa-bt="ver"]'), ini = null, K = this._cam, pend = 0;
      function redes() { if (pend) return; pend = 1; (global.requestAnimationFrame || setTimeout)(function () { pend = 0; self.pintar(); }); }
      function pos(ev) { var r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
      cv.addEventListener("pointerdown", function (ev) { ini = { x: ev.clientX, y: ev.clientY, giro: K.giro, incl: K.incl, dx: K.dx, dy: K.dy, pan: ev.button === 1 || ev.shiftKey, foi: false }; try { cv.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); cv.focus({ preventScroll: true }); });
      cv.addEventListener("pointermove", function (ev) {
        if (ini) { var dx = ev.clientX - ini.x, dy = ev.clientY - ini.y; if (Math.abs(dx) + Math.abs(dy) > 3) ini.foi = true; if (!ini.foi) return; if (ini.pan) { K.dx = ini.dx + dx; K.dy = ini.dy + dy; } else { K.giro = ini.giro - dx * 0.5; K.incl = Math.max(4, Math.min(86, ini.incl + dy * 0.4)); } va.hidden = true; redes(); return; }
        var p = pos(ev), q = self._c && global.AlvMapa.noPonto(self._c, p[0], p[1]); va.hidden = !q; if (q) { va.textContent = self._texto(q); va.style.left = Math.min(p[0] + 14, cv.clientWidth - va.offsetWidth - 4) + "px"; va.style.top = Math.max(4, p[1] - 30) + "px"; }
      });
      cv.addEventListener("pointerup", function (ev) { var i = ini; ini = null; if (!i || i.foi) return; var p = pos(ev), q = self._c && global.AlvMapa.noPonto(self._c, p[0], p[1]); self._sel = q; pe.textContent = q ? self._texto(q) : "Arraste para girar. Clique numa parede para ver o valor dela."; bv.hidden = !(q && q.parede && self._o.verParede); self.pintar(); });
      cv.addEventListener("pointercancel", function () { ini = null; }); cv.addEventListener("pointerleave", function () { if (!ini) va.hidden = true; });
      cv.addEventListener("wheel", function (ev) { ev.preventDefault(); K.zoom = Math.max(0.4, Math.min(8, K.zoom * Math.pow(1.0015, -ev.deltaY))); redes(); }, { passive: false });
      cv.addEventListener("keydown", function (ev) { var k = ev.key; if (k === "ArrowLeft") K.giro += 5; else if (k === "ArrowRight") K.giro -= 5; else if (k === "ArrowUp") K.incl = Math.min(86, K.incl + 4); else if (k === "ArrowDown") K.incl = Math.max(4, K.incl - 4); else if (k === "+" || k === "=") K.zoom = Math.min(8, K.zoom * 1.15); else if (k === "-") K.zoom = Math.max(0.4, K.zoom / 1.15); else return; ev.preventDefault(); ev.stopPropagation(); redes(); });
      z.querySelector('[data-mapa-bt="volta"]').addEventListener("click", function () { Object.keys(CAM0).forEach(function (k) { K[k] = CAM0[k]; }); self.pintar(); });
      bv.addEventListener("click", function () { if (self._sel && self._sel.parede) self._o.verParede(self._sel.parede, self._texto(self._sel)); });
    },
    CSS: ".mp-abas{display:flex;flex-wrap:wrap;gap:2px;border-bottom:1px solid var(--borda,#ccd);margin:12px 0 10px}.mp-abas button{font:inherit;font-weight:600;padding:7px 11px;border:0;border-bottom:3px solid transparent;background:none;color:inherit;opacity:.72;cursor:pointer}.mp-abas button:hover{opacity:1}.mp-abas button[aria-selected=true]{opacity:1;border-bottom-color:currentColor}.mp-abas button:disabled{opacity:.35;cursor:default}.mp-t{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;margin-bottom:8px}.mp-ss{display:flex;flex-wrap:wrap;gap:8px 14px}.mp-s{display:flex;gap:6px;align-items:center;font-size:12.5px}.mp-s select{width:auto;max-width:250px}.mp-q{position:relative;border:1px solid var(--borda,#ccd);border-radius:8px;height:clamp(280px,calc(100vh - 540px),640px);overflow:hidden}.mp-q canvas{position:absolute;left:0;top:0;width:calc(100% - 84px);height:100%;touch-action:none;cursor:grab;color:inherit}.mp-q canvas:active{cursor:grabbing}.mp-q canvas:focus-visible{outline:2px solid currentColor;outline-offset:-3px}.mp-l{position:absolute;right:8px;top:10px;bottom:12px;width:72px;font-size:12px;font-variant-numeric:tabular-nums}.mp-l em{font-style:normal;font-weight:600;display:block;height:20px}.mp-b{position:absolute;left:0;top:24px;bottom:0;width:14px;display:flex;flex-direction:column;border-radius:3px;overflow:hidden}.mp-b i{flex:1}.mp-m{position:absolute;left:20px;top:17px;bottom:-7px;display:flex;flex-direction:column;justify-content:space-between}.mp-v{position:absolute;padding:4px 8px;border-radius:5px;background:#0d1420;color:#fff;font-size:12.5px;font-weight:600;pointer-events:none;white-space:nowrap}.mp-p{display:flex;gap:8px;align-items:center;margin:8px 0}.mp-p span{flex:1;font-weight:600}.mp-n{margin:0;padding-left:18px}.mp-n li{margin:3px 0}"
  };
  global.AlvMapaUI = UIM;
  if (typeof module !== "undefined" && module.exports) module.exports = UIM;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
