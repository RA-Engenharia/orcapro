/*RA:298e457a12117f6b3bb4ef1ea483ed04:21495c46325850773afe292f4c8a6869*/
(function (a) {
"use strict";
function b(s) { return s == null ? "" : String(s); }
function c(s) { return b(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(s) { return Array.isArray(s) ? s : []; }
function e(s, t) { try { if (a.UI && a.UI.toast) a.UI.toast(s, t || "info"); } catch (u) {} }
var f = null;
var g = { min: 0.05, max: 1.5, passo: 1.15, folga: 6 };
function h(s) {
s = b(s).replace(/^edit:/, ""); var t = null; try { t = a.BIM && a.BIM.editarEstado ? a.BIM.editarEstado() : null; } catch (v) { t = null; }
var u = t && t.estado && t.estado.instalacoes; return d(u && u.referencias).filter(function (v) { return b(v.id) === s && v.perfil; })[0] || null;
}
function i() {
if (!f) return false;
a.removeEventListener("keydown", f.tecla, true); if (f.raiz.parentNode) f.raiz.parentNode.removeChild(f.raiz); f = null; return true;
}
function j() { if (f && f.svg) f.svg.setAttribute("viewBox", [f.vb.x, f.vb.y, f.vb.w, f.vb.h].join(" ")); }
function k() { if (!f) return; f.vb = { x: f.base.x, y: f.base.y, w: f.base.w, h: f.base.h }; j(); }
function l(s) { var t = f.svg.getScreenCTM(); if (!t) return { x: f.vb.x + f.vb.w / 2, y: f.vb.y + f.vb.h / 2 }; var u = f.svg.createSVGPoint(); u.x = s.clientX; u.y = s.clientY; u = u.matrixTransform(t.inverse()); return { x: u.x, y: u.y }; }
function m(s) {
if (!f || !f.svg) return; s.preventDefault();
var t = s.deltaY > 0 ? g.passo : 1 / g.passo, u = Math.max(f.base.w * g.min, Math.min(f.base.w * g.max, f.vb.w * t)); t = u / f.vb.w;
var v = l(s); f.vb = { x: v.x - (v.x - f.vb.x) * t, y: v.y - (v.y - f.vb.y) * t, w: f.vb.w * t, h: f.vb.h * t }; j();
}
function n(s) {
var t = null;
s.addEventListener("pointerdown", function (v) { if (!f || !f.svg || (v.button !== 0 && v.button !== 1)) return; v.preventDefault(); t = { x: v.clientX, y: v.clientY, vb: { x: f.vb.x, y: f.vb.y } }; s.setPointerCapture(v.pointerId); s.style.cursor = "grabbing"; });
s.addEventListener("pointermove", function (v) { if (!t || !f) return; var w = f.svg.getScreenCTM(), x = w && w.a ? 1 / w.a : 1; f.vb.x = t.vb.x - (v.clientX - t.x) * x; f.vb.y = t.vb.y - (v.clientY - t.y) * x; j(); });
function u() { t = null; s.style.cursor = "grab"; } s.addEventListener("pointerup", u); s.addEventListener("pointercancel", u);
s.addEventListener("dblclick", k);
s.addEventListener("wheel", m, { passive: false });
}
function o(s) {
var t = f.folhas[s], u = f.raiz.querySelector('[data-hpf="desenho"]'), v = t.areaDes; f.k = s;
u.innerHTML = b(t.svg).replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' width="100%" height="100%" style="display:block"');
f.svg = u.querySelector("svg"); if (!f.svg) return;
if (!v) { var w = f.svg.viewBox.baseVal; v = { x: w.x, y: w.y, w: w.width, h: w.height }; }
f.svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
f.base = { x: v.x - g.folga, y: v.y - g.folga, w: v.w + 2 * g.folga, h: v.h + 2 * g.folga }; k();
if (t.areaDes) {
var x = "http://www.w3.org/2000/svg", y = a.document, z = y.createElementNS(x, "clipPath"), A = y.createElementNS(x, "rect"), B = y.createElementNS(x, "g"); z.id = "hpf-recorte";
A.setAttribute("x", v.x); A.setAttribute("y", v.y); A.setAttribute("width", v.w); A.setAttribute("height", v.h); z.appendChild(A);
while (f.svg.firstChild) B.appendChild(f.svg.firstChild);
B.setAttribute("clip-path", "url(#hpf-recorte)"); f.svg.appendChild(z); f.svg.appendChild(B);
}
var C = f.raiz.querySelector('[data-hpf="pag"]'); if (C) C.textContent = f.folhas.length > 1 ? (s + 1) + " de " + f.folhas.length : "";
}
function p(s) {
var t = a.document, u = h(s), v = a.HidPranchasUI, w = !!(u && u.perfil.ele), x = a.ElePranchasDet; if (!t || !t.body || !u || (w ? !x : !v || !v.perfilDesenho)) return false;
i();
var y = null; try { y = w ? x.perfilDesenho(a.BIM.editarEstado().estado, b(u.id), q()) : v.perfilDesenho(b(u.id)); } catch (E) { e("O perfil não abriu: " + (E && E.message || E), "erro"); return false; }
if (!y || !d(y.folhas).length) { e("O perfil não abriu: " + (d(y && y.avisos).join(" ") || "sem desenho para mostrar."), "aviso"); return false; }
var z = t.createElement("div"), A = a.HidPerfil, B = ""; z.id = "hpf-tela"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Perfil longitudinal");
try { if (w) B = y.resumo; else { var C = { id: u.id, nome: u.nome, pontos: u.pts }, D; for (D in u.perfil) C[D] = u.perfil[D]; B = A ? A.resumo(A.montar(a.BIM.editarEstado().estado, null, C)) : ""; } } catch (E) { B = ""; }
z.setAttribute("style", "position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;background:var(--bg,#eef1f5);color:var(--text,#1b1f24);font:13px system-ui,Segoe UI,Arial,sans-serif");
z.innerHTML = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:var(--surface,#fff);border-bottom:1px solid var(--border,#d0d5dc)">' +
'<b style="font-size:14px;margin-right:4px">Perfil longitudinal: ' + c(u.nome || u.id) + '</b><span class="muted" style="flex:1 1 200px">' + c(B) + "</span>" +
(y.folhas.length > 1 ? '<button type="button" class="btn sm" data-hpf="ant">Anterior</button><span data-hpf="pag"></span><button type="button" class="btn sm" data-hpf="prox">Próxima</button>' : "") +
'<button type="button" class="btn sm" data-hpf="enq" title="Duplo clique no desenho faz o mesmo">Enquadrar</button>' + (w ? "" : '<button type="button" class="btn sm" data-hpf="folha" title="Abre a folha com o carimbo, pronta para imprimir ou exportar">Abrir a folha</button>') +
'<button type="button" class="btn sm primary" data-hpf="fechar">Fechar (Esc)</button></div>' +
'<div data-hpf="desenho" style="flex:1;min-height:0;margin:10px;background:#fff;border:1px solid var(--border,#d0d5dc);overflow:hidden;cursor:grab;touch-action:none"></div>';
t.body.appendChild(z);
f = { raiz: z, folhas: y.folhas, k: 0, id: b(u.id), tecla: function (E) { if (E.key !== "Escape") return; E.preventDefault(); E.stopPropagation(); if (E.stopImmediatePropagation) E.stopImmediatePropagation(); i(); } };
a.addEventListener("keydown", f.tecla, true);
z.addEventListener("click", function (E) {
var F = E.target.closest ? E.target.closest("button[data-hpf]") : null, G = F && F.getAttribute("data-hpf"); if (!G || !f) return;
if (G === "fechar") i(); else if (G === "enq") k();
else if (G === "ant" || G === "prox") o((f.k + (G === "ant" ? f.folhas.length - 1 : 1)) % f.folhas.length);
else if (G === "folha") { var H = f.id; i(); v.perfilNaFolha(H); }
});
n(z.querySelector('[data-hpf="desenho"]')); o(0);
return true;
}
function q() { try { var s = a.EleCircuitos, t = a.BIM; return s ? s.analisar({ estado: t.editarEstado().estado, avaliarFam: t.familiaAvaliar ? function (u, v, w) { return t.familiaAvaliar(u, v, w); } : null }) : null; } catch (u) { return null; } }
function r(s) { return !!(s && h(s)) && p(s); }
a.HidPerfilUI = { abrir: p, duplo: r, fechar: i, aberta: function () { return f ? { id: f.id, folhas: f.folhas.length, k: f.k, vb: f.vb, base: f.base } : null; } };
})(typeof window !== "undefined" ? window : globalThis);
