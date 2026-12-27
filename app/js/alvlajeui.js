/* alvlajeui.js — a aba "Laje" da janela Alvenaria estrutural (27/12/2026, pedido do Rogério: a laje "tudo detalhado na prancha certinho").
 * Só fiação: a conta está no js/alvlaje.js, o desenho no js/alvlajedes.js e o texto no js/alvlajemem.js.
 *   AlvLajeUI.montar(z, { E, f, folha, gravar(f) })      f = { fck, caa } guardados na obra
 *   AlvLajeUI.opcoes(f) → { fck, caa }                   AlvLajeUI.resultado(E, f) → AlvLaje.calcular, ou null sem laje */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  var FCK = [20, 25, 30, 35, 40], CAA = [[1, "I, fraca (rural)"], [2, "II, moderada (urbana)"], [3, "III, forte (marinha ou industrial)"], [4, "IV, muito forte (respingo de maré)"]];
  function opcoes(f) { f = f || {}; var a = Number(f.fck), c = Number(f.caa); return { fck: FCK.indexOf(a) >= 0 ? a : 25, caa: c >= 1 && c <= 4 ? c : 2 }; }
  var X = {
    CSS: ".alj-d{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:auto;background:#fff;max-height:62vh}.alj-d svg{display:block}.alj-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;margin:0 0 12px}.alj-f label{display:grid;gap:3px;font-size:12.5px}",
    opcoes: opcoes,
    resultado: function (E, f) { return global.AlvLaje && E && arr(E.lajes).length ? global.AlvLaje.calcular(E, opcoes(f)) : null; },
    _i: 0, _amp: false,
    /* a folha de verdade, recortada na área do desenho: o que se vê aqui é o que sai no caderno */
    svg: function (fl, fmt, amp) { var g = global.Prancha.geometria(fmt, "paisagem", "RA"), a = g.area, D = fl.novoD(); fl.fn({ D: D, geo: g }); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [a.x, a.y, a.w, a.h].join(" ") + '" style="width:' + (amp ? "260%" : "100%") + '" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="' + esc(fl.titulo) + '"><rect x="' + a.x + '" y="' + a.y + '" width="' + a.w + '" height="' + a.h + '" fill="#fff"/>' + D.svg() + "</svg>"; },
    montar: function (z, o) {
      var self = this, f = o.f || {}, fmt = /^A[012]$/.test(o.folha) ? o.folha : "A1"; if (!z || !global.AlvLaje || !global.AlvLajeMem) return;
      function pinta(foco) {
        var c = opcoes(f), R = self.resultado(o.E, f), h, av; self._R = R; if (!R || !R.ok) { z.innerHTML = '<div class="st av"><b>' + esc((R && R.avisos[0]) || "Não há laje no modelo.") + "</b> Desenhe a laje sobre as paredes e calcule de novo.</div>"; return; }
        function sel(k, rot, l, v) { return "<label><span>" + rot + '</span><select class="inp" data-alj-c="' + k + '">' + l.map(function (q) { return '<option value="' + q[0] + '"' + (String(q[0]) === String(v) ? " selected" : "") + ">" + esc(q[1]) + "</option>"; }).join("") + "</select></label>"; }
        var L = global.AlvLajeMem.linhas(R), ruim = L.filter(function (l) { return !l.ok; }), F = global.AlvLajeDes ? global.AlvLajeDes.folhas(R, fmt) : [], P = global.AlvLajeDes ? global.AlvLajeDes.peso(R) : null; if (self._i >= F.length) self._i = 0;
        h = '<div class="alj-f">' + sel("fck", "Concreto da laje", FCK.map(function (x) { return [x, "fck " + x + " MPa"]; }), c.fck) + sel("caa", "Agressividade do ambiente", CAA, c.caa) + "</div>";
        h += '<div class="st' + (ruim.length ? " ruim" : "") + '" data-alj="situacao"><b>' + (ruim.length ? ruim.length + (ruim.length > 1 ? " lajes não passam." : " laje não passa.") : L.length > 1 ? "As " + L.length + " lajes passam." : "A laje passa.") + "</b>" + (ruim.length ? "<ul>" + ruim.map(function (l) { return "<li>" + esc(l.pav + ", " + l.nome + ": " + l.motivo + "." + (l.sugere ? " Passa com " + l.sugere + " cm: mude a espessura da laje no modelo." : "")) + "</li>"; }).join("") + "</ul>" : "") + (P && P.kg ? "<div>" + br(P.m3, 1) + " m³ de concreto e " + br(P.kg, 0) + " kg de aço.</div>" : "") + "</div>";
        if (F.length) { var s; try { s = self.svg(F[self._i], fmt, self._amp); } catch (e) { s = '<p style="color:#c0392b;padding:12px">O desenho não saiu: ' + esc(e && e.message) + "</p>"; } h += '<div class="mp-t"><b>Como sai no caderno, folha ' + fmt + '</b><span class="mp-ss">' + (F.length > 1 ? '<label class="mp-s"><span>Folha</span><select class="inp" data-alj-v="folha">' + F.map(function (q, i) { return '<option value="' + i + '"' + (i === self._i ? " selected" : "") + ">" + esc(q.titulo.charAt(0) + q.titulo.slice(1).toLowerCase()) + "</option>"; }).join("") + "</select></label>" : "") + '<button type="button" class="btn sm" data-alj-ac="ampliar" aria-pressed="' + self._amp + '">' + (self._amp ? "Ver a folha inteira" : "Ampliar") + '</button></span></div><div class="alj-d" data-alj="desenho" tabindex="0" aria-label="Desenho da armação da laje">' + s + "</div>"; }
        h += '<h4>Lajes</h4><div class="rol"><table class="tbl" data-alj="lajes"><thead><tr><th>Laje</th><th>Pavimento</th><th>Tipo</th><th>Vãos (m)</th><th class="n">Altura (cm)</th><th>Armação principal</th><th class="n">Uso</th><th>O que manda</th><th>Resultado</th></tr></thead><tbody>' + L.map(function (l) { return "<tr" + (l.ok ? "" : ' class="x"') + "><td>" + esc(l.nome) + "</td><td>" + esc(l.pav) + "</td><td>" + esc(l.tipo) + "</td><td>" + esc(l.vao) + '</td><td class="n">' + br(l.h, 0) + "</td><td>" + esc(l.armacao || "-") + '</td><td class="n">' + (l.uso == null ? "-" : br(l.uso * 100, 0) + "%") + "</td><td>" + esc(l.governa || "-") + "</td><td>" + (l.ok ? "Passa" : "Não passa") + "</td></tr>"; }).join("") + "</tbody></table></div>";
        av = arr(R.avisos).filter(function (t) { return !ruim.some(function (l) { return t.indexOf(l.pav + ", laje " + l.nome) === 0; }); }).concat(["Armadura de canto, carga concentrada, vibração e escoramento não entram nesta conta."]);
        h += '<h4>Conferir</h4><div class="st av"><ul>' + av.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>"; z.innerHTML = h; if (foco) { var e2 = z.querySelector(foco); if (e2) e2.focus({ preventScroll: true }); }
      }
      z.onchange = function (ev) { var e = ev.target, k; if (!e || !e.getAttribute) return; if (e.hasAttribute("data-alj-v")) { self._i = +e.value || 0; pinta('[data-alj-v="folha"]'); return; } if ((k = e.getAttribute("data-alj-c"))) { f[k] = Number(e.value); o.gravar(f); pinta('[data-alj-c="' + k + '"]'); } };
      z.onclick = function (ev) { var e = ev.target && ev.target.closest ? ev.target.closest("[data-alj-ac]") : null; if (e) { self._amp = !self._amp; pinta('[data-alj-ac="ampliar"]'); } };
      pinta();
    }
  };
  global.AlvLajeUI = X; if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : globalThis);
