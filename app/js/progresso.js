/*RA:88adc3e15a31754b1a6d7276bd502064:cfd35ca15d903f987ce919e6c8487a07*/
(function (a) {
"use strict";
function b(m, n) { var o = Number(m); return isFinite(o) ? o : n; }
function c(m) { return String(m == null ? "" : m).replace(/[&<>"]/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n]; }); }
function d() { return (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now(); }
function e(m, n) {
n = n || {};
var o = (m || []).map(function (x) { return { id: x.id, peso: Math.max(0, b(x.peso, 1)), rotulo: x.rotulo || x.id }; });
var p = 0; o.forEach(function (x) { p += x.peso; }); if (!(p > 0)) p = 1;
var q = {}, r = 0; o.forEach(function (x) { q[x.id] = r / p; r += x.peso; });
var s = b(n.t0, d()), t = 0, u = null, v = "";
var w = {
etapa: function (x, y, z) {
var A = o.filter(function (D) { return D.id === x; })[0];
if (A) {
var B = Math.max(0, Math.min(1, b(y, 0))), C = 100 * (q[x] + B * A.peso / p);
if (C > t) t = C;
u = A;
}
if (z != null) v = String(z); else if (A) v = A.rotulo;
return w;
},
concluir: function () { t = 100; return w; },
estado: function (x) {
var y = b(x, d()) - s, z = Math.min(100, t);
return { pct: z, etapa: u ? u.id : null, texto: v, decorridoMs: y, restanteMs: z > 2 && z < 100 ? y * (100 - z) / z : (z >= 100 ? 0 : null) };
}
};
return w;
}
function f(m) {
if (m == null || !isFinite(m)) return "—";
var n = Math.round(m / 1000); if (n < 60) return n + " s";
var o = Math.floor(n / 60); return o + " min " + (n % 60 < 10 ? "0" : "") + (n % 60) + " s";
}
function g(m, n) {
n = n || {};
var o = !!n.indeterminado, p = Math.round(b(m.pct, 0));
return '<div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="100"' + (o ? "" : ' aria-valuenow="' + p + '"') + ' aria-label="' + c(n.titulo || "Progresso") + '" data-prog="' + (o ? "ind" : p) + '">' +
(n.titulo ? '<div class="prog-tit">' + c(n.titulo) + "</div>" : "") +
'<div class="prog-trilho"><div class="prog-barra' + (o ? " ind" : "") + '" style="width:' + (o ? 35 : p) + '%"></div></div>' +
'<div class="prog-lin"><span class="prog-etapa">' + c(m.texto || "") + "</span><span class=\"prog-num\">" + (o ? "" : p + " % · ") + f(m.decorridoMs) + (o || m.restanteMs == null ? "" : " · falta ~" + f(m.restanteMs)) + "</span></div>" +
(n.cancelar ? '<button type="button" class="prog-cancelar" data-prog-cancelar>Cancelar</button>' : "") + "</div>";
}
var h = ".prog{font:13px system-ui,sans-serif;padding:10px 0}.prog-tit{font-weight:600;margin-bottom:6px}.prog-trilho{height:8px;border-radius:4px;background:var(--borda,#dde5ee);overflow:hidden;position:relative}" +
".prog-barra{height:100%;background:var(--pri,#0d6ebd);border-radius:4px;transition:width .2s linear}.prog-barra.ind{position:absolute;left:-35%;animation:prog-ind 1.2s ease-in-out infinite}" +
"@keyframes prog-ind{0%{left:-35%}100%{left:100%}}@media (prefers-reduced-motion:reduce){.prog-barra.ind{animation:none;left:0;width:100%!important;opacity:.45}}" +
".prog-lin{display:flex;justify-content:space-between;gap:12px;margin-top:6px;color:var(--muted,#55677a)}.prog-num{font-variant-numeric:tabular-nums;white-space:nowrap}.prog-cancelar{margin-top:8px}";
function i(m) { try { if (!m || m.getElementById("prog-css")) return; var n = m.createElement("style"); n.id = "prog-css"; n.textContent = h; m.head.appendChild(n); } catch (o) {} }
function j(m, n) {
n = n || {};
var o = typeof document !== "undefined" ? document : null, p = typeof m === "string" && o ? o.querySelector(m) : m;
i(o);
var q = null;
if (n.fundo && p && a.FundoMetal && o) { try { var r = n.fundo === true ? (p.closest && (p.closest(".ml-palco") || p.closest("[data-fundo-metal-host]"))) || p.parentNode : (typeof n.fundo === "string" ? o.querySelector(n.fundo) : n.fundo); if (r) q = a.FundoMetal.montar(r, {}); } catch (C) { q = null; } }
var s = !!n.indeterminado || !(n.etapas && n.etapas.length), t = e(s ? [{ id: "_", peso: 1 }] : n.etapas, {}), u = 0, v = null, w = true, x = b(n.intervaloMs, 250);
if (n.texto) t.etapa(s ? "_" : n.etapas[0].id, 0, n.texto);
function y() {
v = null; u = d(); if (!p) return;
p.innerHTML = g(t.estado(), { titulo: n.titulo, indeterminado: s, cancelar: w && n.cancelar });
var C = p.querySelector && p.querySelector("[data-prog-cancelar]");
if (C) C.onclick = function () { if (!w) return; w = false; C.disabled = true; C.textContent = "Cancelando…"; try { n.cancelar(); } catch (D) {} };
}
function z() { if (v) return; var C = x - (d() - u); if (C <= 0) y(); else v = setTimeout(y, C); }
y();
var A = setInterval(function () { if (w) z(); }, 1000);
var B = {
elemento: p,
etapa: function (C, D, E) { t.etapa(s ? "_" : C, D, E); z(); return B; },
texto: function (C) { t.etapa(s ? "_" : (t.estado().etapa || n.etapas[0].id), 0, C); z(); return B; },
estado: function () { return t.estado(); },
fim: function () { if (q) { q.remover(); q = null; } w = false; clearInterval(A); t.concluir(); if (v) clearTimeout(v); y(); return B; },
erro: function (C) { if (q) { q.remover(); q = null; } w = false; clearInterval(A); if (v) clearTimeout(v); if (p) p.innerHTML = '<div class="prog prog-erro" role="alert">' + c(C) + "</div>"; return B; }
};
return B;
}
var k = [
{ id: "modelo", peso: 4, rotulo: "Montando o modelo" },
{ id: "analise", peso: 50, rotulo: "Análise (combinações, 2ª ordem)" },
{ id: "analise80", peso: 28, rotulo: "Análise com rigidez reduzida (0,8)" },
{ id: "flambagem", peso: 7, rotulo: "Flambagem global" },
{ id: "verificacao", peso: 8, rotulo: "Verificando as barras" },
{ id: "fim", peso: 3, rotulo: "Resultados" }
];
var l = { estimador: e, html: g, criar: j, tempo: f, ETAPAS_CALCULO: k, CSS: h };
a.Progresso = l;
if (a.UI && !a.UI.progresso) a.UI.progresso = j;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
