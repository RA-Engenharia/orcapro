/*RA:d1394965d2d1b8848f21b5421e5f6bd5:3f9530fff8e80905ca50cb56a408ab69*/
(function (a) {
"use strict";
function b(i) { return String(i == null ? "" : i).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(i) { return Array.isArray(i) ? i : []; }
function d(i, j) { return Number(i).toFixed(j == null ? 2 : j).replace(".", ","); }
var e = [20, 25, 30, 35, 40], f = [[1, "I, fraca (rural)"], [2, "II, moderada (urbana)"], [3, "III, forte (marinha ou industrial)"], [4, "IV, muito forte (respingo de maré)"]];
function g(i) { i = i || {}; var j = Number(i.fck), k = Number(i.caa); return { fck: e.indexOf(j) >= 0 ? j : 25, caa: k >= 1 && k <= 4 ? k : 2 }; }
var h = {
CSS: ".alj-d{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:auto;background:#fff;max-height:62vh}.alj-d svg{display:block}.alj-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;margin:0 0 12px}.alj-f label{display:grid;gap:3px;font-size:12.5px}",
opcoes: g,
resultado: function (i, j) { return a.AlvLaje && i && c(i.lajes).length ? a.AlvLaje.calcular(i, g(j)) : null; },
_i: 0, _amp: false,
svg: function (i, j, k) { var l = a.Prancha.geometria(j, "paisagem", "RA"), m = l.area, n = i.novoD(); i.fn({ D: n, geo: l }); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [m.x, m.y, m.w, m.h].join(" ") + '" style="width:' + (k ? "260%" : "100%") + '" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="' + b(i.titulo) + '"><rect x="' + m.x + '" y="' + m.y + '" width="' + m.w + '" height="' + m.h + '" fill="#fff"/>' + n.svg() + "</svg>"; },
montar: function (i, j) {
var k = this, l = j.f || {}, m = /^A[012]$/.test(j.folha) ? j.folha : "A1"; if (!i || !a.AlvLaje || !a.AlvLajeMem) return;
function n(o) {
var p = g(l), q = k.resultado(j.E, l), r, s; k._R = q; if (!q || !q.ok) { i.innerHTML = '<div class="st av"><b>' + b((q && q.avisos[0]) || "Não há laje no modelo.") + "</b> Desenhe a laje sobre as paredes e calcule de novo.</div>"; return; }
function t(A, B, C, D) { return "<label><span>" + B + '</span><select class="inp" data-alj-c="' + A + '">' + C.map(function (E) { return '<option value="' + E[0] + '"' + (String(E[0]) === String(D) ? " selected" : "") + ">" + b(E[1]) + "</option>"; }).join("") + "</select></label>"; }
var u = a.AlvLajeMem.linhas(q), v = u.filter(function (A) { return !A.ok; }), w = a.AlvLajeDes ? a.AlvLajeDes.folhas(q, m) : [], x = a.AlvLajeDes ? a.AlvLajeDes.peso(q) : null; if (k._i >= w.length) k._i = 0;
r = '<div class="alj-f">' + t("fck", "Concreto da laje", e.map(function (A) { return [A, "fck " + A + " MPa"]; }), p.fck) + t("caa", "Agressividade do ambiente", f, p.caa) + "</div>";
r += '<div class="st' + (v.length ? " ruim" : "") + '" data-alj="situacao"><b>' + (v.length ? v.length + (v.length > 1 ? " lajes não passam." : " laje não passa.") : u.length > 1 ? "As " + u.length + " lajes passam." : "A laje passa.") + "</b>" + (v.length ? "<ul>" + v.map(function (A) { return "<li>" + b(A.pav + ", " + A.nome + ": " + A.motivo + "." + (A.sugere ? " Passa com " + A.sugere + " cm: mude a espessura da laje no modelo." : "")) + "</li>"; }).join("") + "</ul>" : "") + (x && x.kg ? "<div>" + d(x.m3, 1) + " m³ de concreto e " + d(x.kg, 0) + " kg de aço.</div>" : "") + "</div>";
if (w.length) { var y; try { y = k.svg(w[k._i], m, k._amp); } catch (A) { y = '<p style="color:#c0392b;padding:12px">O desenho não saiu: ' + b(A && A.message) + "</p>"; } r += '<div class="mp-t"><b>Como sai no caderno, folha ' + m + '</b><span class="mp-ss">' + (w.length > 1 ? '<label class="mp-s"><span>Folha</span><select class="inp" data-alj-v="folha">' + w.map(function (A, B) { return '<option value="' + B + '"' + (B === k._i ? " selected" : "") + ">" + b(A.titulo.charAt(0) + A.titulo.slice(1).toLowerCase()) + "</option>"; }).join("") + "</select></label>" : "") + '<button type="button" class="btn sm" data-alj-ac="ampliar" aria-pressed="' + k._amp + '">' + (k._amp ? "Ver a folha inteira" : "Ampliar") + '</button></span></div><div class="alj-d" data-alj="desenho" tabindex="0" aria-label="Desenho da armação da laje">' + y + "</div>"; }
r += '<h4>Lajes</h4><div class="rol"><table class="tbl" data-alj="lajes"><thead><tr><th>Laje</th><th>Pavimento</th><th>Tipo</th><th>Vãos (m)</th><th class="n">Altura (cm)</th><th>Armação principal</th><th class="n">Uso</th><th>O que manda</th><th>Resultado</th></tr></thead><tbody>' + u.map(function (A) { return "<tr" + (A.ok ? "" : ' class="x"') + "><td>" + b(A.nome) + "</td><td>" + b(A.pav) + "</td><td>" + b(A.tipo) + "</td><td>" + b(A.vao) + '</td><td class="n">' + d(A.h, 0) + "</td><td>" + b(A.armacao || "-") + '</td><td class="n">' + (A.uso == null ? "-" : d(A.uso * 100, 0) + "%") + "</td><td>" + b(A.governa || "-") + "</td><td>" + (A.ok ? "Passa" : "Não passa") + "</td></tr>"; }).join("") + "</tbody></table></div>";
s = c(q.avisos).filter(function (A) { return !v.some(function (B) { return A.indexOf(B.pav + ", laje " + B.nome) === 0; }); }).concat(["Armadura de canto, carga concentrada, vibração e escoramento não entram nesta conta."]);
r += '<h4>Conferir</h4><div class="st av"><ul>' + s.map(function (A) { return "<li>" + b(A) + "</li>"; }).join("") + "</ul></div>"; i.innerHTML = r; if (o) { var z = i.querySelector(o); if (z) z.focus({ preventScroll: true }); }
}
i.onchange = function (o) { var p = o.target, q; if (!p || !p.getAttribute) return; if (p.hasAttribute("data-alj-v")) { k._i = +p.value || 0; n('[data-alj-v="folha"]'); return; } if ((q = p.getAttribute("data-alj-c"))) { l[q] = Number(p.value); j.gravar(l); n('[data-alj-c="' + q + '"]'); } };
i.onclick = function (o) { var p = o.target && o.target.closest ? o.target.closest("[data-alj-ac]") : null; if (p) { k._amp = !k._amp; n('[data-alj-ac="ampliar"]'); } };
n();
}
};
a.AlvLajeUI = h; if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : globalThis);
