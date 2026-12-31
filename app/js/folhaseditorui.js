/*RA:86997fc2a7e12b1e0e47f9073fdd2305:69a42835d0a85d181d6f3b875bbb868e*/
(function (a) {
"use strict";
function b(m, n) {
if (a[m]) return a[m];
if (typeof require === "function") { try { return require(n); } catch (o) { } }
return null;
}
function c() { return b("FolhasEditor", "./folhaseditor.js"); }
function d(m) { return Array.isArray(m) ? m : []; }
function e(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(m) { return String(Math.round(m * 100) / 100); }
function g(m, n, o) {
var p = o || {}, q = p.validacao || { porBloco: {}, porFolha: {} }, r = n.papel || { w: n.w + 40, h: n.h + 20, x: 20, y: 10 };
var s = -r.x, t = -r.y, u = r.w, v = r.h, w = [];
w.push('<svg xmlns="http://www.w3.org/2000/svg" data-fe="canvas" data-folha="' + e(m.id) + '" viewBox="' + f(s) + " " + f(t) + " " + f(u) + " " + f(v) + '" style="width:100%;height:100%;touch-action:none;user-select:none;background:#fff" font-family="Verdana,Arial,sans-serif">');
w.push('<rect x="' + f(s) + '" y="' + f(t) + '" width="' + f(u) + '" height="' + f(v) + '" fill="#fff" stroke="#999" stroke-width="0.6"/>');
if (n.papel) w.push('<rect x="' + f(-r.x + 20) + '" y="' + f(-r.y + 10) + '" width="' + f(r.w - 30) + '" height="' + f(r.h - 20) + '" fill="none" stroke="#bbb" stroke-width="0.5"/>');
w.push('<rect data-fe="area" x="0" y="0" width="' + f(n.w) + '" height="' + f(n.h) + '" fill="#fafafa" stroke="#9aa" stroke-width="0.6" stroke-dasharray="4 3"/>');
if (n.carimboPapel) { var x = n.carimboPapel; w.push('<rect data-fe="carimbo" x="' + f(x.x + s) + '" y="' + f(x.y + t) + '" width="' + f(x.w) + '" height="' + f(x.h) + '" fill="#e8e8e8" stroke="#888" stroke-width="0.5"/><text x="' + f(x.x + s + x.w / 2) + '" y="' + f(x.y + t + x.h / 2) + '" font-size="8" text-anchor="middle" fill="#666">CARIMBO RA</text>'); }
if (n.carimbo) w.push('<rect data-fe="carimbo-area" x="' + f(n.carimbo.x) + '" y="' + f(n.carimbo.y) + '" width="' + f(n.carimbo.w) + '" height="' + f(n.carimbo.h) + '" fill="#e8e8e8" stroke="#888" stroke-width="0.5"/>');
d(m.blocos).forEach(function (y, z) {
var A = d(q.porBloco[y.id]), B = A.length > 0, C = B ? "#d32f2f" : (y.fixo ? "#1565c0" : "#2e7d32"), D = B ? "#ffcdd2" : (y.fixo ? "#e3f0ff" : "#e8f5e9");
var E = Math.max(3.2, Math.min(9, y.h / 6, y.w / (String(y.desenho).length * 0.62 + 1)));
w.push('<g data-fe-bloco="' + e(y.id) + '" data-x="' + f(y.x) + '" data-y="' + f(y.y) + '" data-w="' + f(y.w) + '" data-h="' + f(y.h) + '"' + (B ? ' data-erro="1"' : "") + (y.fixo ? ' data-fixo="1"' : "") + ' style="cursor:grab">' +
'<rect x="' + f(y.x) + '" y="' + f(y.y) + '" width="' + f(y.w) + '" height="' + f(y.h) + '" fill="' + D + '" stroke="' + C + '" stroke-width="' + (B ? 1.4 : 0.9) + '"/>' +
'<text x="' + f(y.x + y.w / 2) + '" y="' + f(y.y + y.h / 2) + '" font-size="' + f(E) + '" text-anchor="middle" fill="#222" pointer-events="none">' + e(y.desenho) + "</text>" +
(y.escala ? '<text x="' + f(y.x + y.w / 2) + '" y="' + f(y.y + y.h / 2 + E * 1.3) + '" font-size="' + f(E * 0.8) + '" text-anchor="middle" fill="#555" pointer-events="none">' + e(y.escala) + "</text>" : "") +
(y.fixo ? '<text x="' + f(y.x + 3) + '" y="' + f(y.y + 8) + '" font-size="7" fill="#1565c0" pointer-events="none">&#128274;</text>' : "") + "</g>");
});
w.push("</svg>");
return w.join("");
}
function h(m, n, o) {
var p = o || {}, q = n.papel || { w: n.w + 40, h: n.h + 20, x: 20, y: 10 }, r = p.validacao || { porBloco: {} }, s = [];
s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + f(-q.x) + " " + f(-q.y) + " " + f(q.w) + " " + f(q.h) + '" style="width:100%;height:auto;background:#fff;display:block">');
s.push('<rect x="' + f(-q.x) + '" y="' + f(-q.y) + '" width="' + f(q.w) + '" height="' + f(q.h) + '" fill="#fff" stroke="#999" stroke-width="2"/>');
s.push('<rect x="0" y="0" width="' + f(n.w) + '" height="' + f(n.h) + '" fill="#fafafa" stroke="#bbb" stroke-width="1.2"/>');
d(m.blocos).forEach(function (t) { var u = d(r.porBloco[t.id]).length > 0; s.push('<rect x="' + f(t.x) + '" y="' + f(t.y) + '" width="' + f(t.w) + '" height="' + f(t.h) + '" fill="' + (u ? "#ffcdd2" : "#c8e6c9") + '" stroke="' + (u ? "#d32f2f" : "#2e7d32") + '" stroke-width="2"/>'); });
s.push("</svg>");
return s.join("");
}
var i = false;
function j() {
if (i || !a.document) return; i = true;
var m = a.document.createElement("style");
m.textContent = ".fe-raiz{display:grid;grid-template-columns:230px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:10px;height:calc(100vh - 300px);min-height:360px;font-size:13px}" +
".fe-lista{min-height:0;overflow:auto;border:1px solid var(--linha,#ccc);border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:8px}" +
".fe-item{border:2px solid var(--linha,#ccc);border-radius:6px;padding:4px;cursor:pointer;background:var(--bg,#fff)}" +
".fe-item.ativa{border-color:#1565c0}.fe-item.alvo{border-color:#ef6c00;background:#fff3e0}.fe-item.ruim{border-color:#d32f2f}" +
".fe-item .fe-linha{display:flex;gap:4px;align-items:center;margin-top:3px;flex-wrap:wrap}" +
".fe-centro{display:flex;flex-direction:column;min-width:0;min-height:0;gap:6px}.fe-barra{display:flex;gap:6px;flex-wrap:wrap;align-items:center}" +
".fe-tela{flex:1;min-height:260px;border:1px solid var(--linha,#ccc);border-radius:6px;overflow:hidden;background:#eee}" +
".fe-msgs{max-height:120px;overflow:auto;font-size:12.5px}.fe-msgs .e{color:#c62828}.fe-msgs .a{color:#b26a00}.fe-msgs .o{color:#2e7d32}" +
"@media (max-width:760px){.fe-raiz{grid-template-columns:1fr;height:auto}.fe-lista{flex-direction:row;overflow-x:auto}.fe-item{min-width:150px}}";
a.document.head.appendChild(m);
}
function k(m) {
var n = a.UI, o = a.document, p = c();
if (!n || !n.modal || !o || !p) return null;
j();
var q = p.criar(m.conjunto, { areaDe: m.areaDe, formatoBase: m.formatoBase, empacotar: m.empacotar }), r = m.areaDe || p.areaPadrao;
var s = (q.conjunto().folhas[0] || {}).id || null, t = "", u = { ed: q }, v = null, w = false;
var x = n.modal(m.titulo || "Editor de folhas", '<div class="fe-raiz" data-modal-largo="1" data-fe="raiz"></div><div class="fe-msgs" data-fe="msgs" style="margin-top:6px"></div>', [
{ texto: "Fechar", classe: "ghost", onClick: function () { if (q.alterado() && !w && !a.confirm("Há alterações não salvas no arranjo das folhas. Fechar e perder?")) return; B(); } },
{ texto: "Gerar PDF", classe: "ghost", onClick: function () { var L = C(); if (!L.validacao.ok && !a.confirm(L.validacao.erros.length + " erro(s) no arranjo (bloco fora da área ou sobreposto). Gerar o PDF assim mesmo?")) return; if (m.onPDF) m.onPDF(L); } },
{ texto: "Salvar", classe: "primary", onClick: function () { var L = C(); if (m.onSalvar) { var M = m.onSalvar(L); if (M === false) return; if (M && M.conjunto) { q = p.criar(M.conjunto, { areaDe: m.areaDe, formatoBase: m.formatoBase, empacotar: m.empacotar }); u.ed = q; if (M.miniaturas) m.miniaturas = M.miniaturas; } } w = true; D(L.validacao.ok ? "Arranjo salvo: vale na próxima geração." : "Arranjo salvo COM " + L.validacao.erros.length + " erro(s) (veja em vermelho).", L.validacao.ok); } }
]);
var y = x && x.querySelector ? x.querySelector(".modal") : null;
if (y) { y.style.maxWidth = "96vw"; y.style.width = "1280px"; }
if (n.modalSujo) n.modalSujo(function () { return q.alterado() && !w; });
var z = x.querySelector('[data-fe="raiz"]'), A = x.querySelector('[data-fe="msgs"]');
function B() { if (n.fecharModal) n.fecharModal(); if (m.onFechar) m.onFechar(); }
u.fechar = B;
function C() { return { conjunto: q.conjunto(), config: q.paraConfig(), validacao: q.validar() }; }
function D(L, M) { t = L; F(M ? "o" : "a"); }
function E(L) { return r(L.formato, L.orientacao) || p.areaPadrao(L.formato, L.orientacao); }
function F(L) {
var M = q.conjunto(), N = q.validar(), O = q.pode();
if (!s || M.folhas.filter(function (T) { return T.id === s; }).length === 0) s = M.folhas.length ? M.folhas[0].id : null;
var P = '<div class="fe-lista" data-fe="lista">';
M.folhas.forEach(function (T, U) {
var V = E(T), W = d(N.porFolha[T.id]).length > 0, X = m.miniaturas && m.miniaturas[T.id] && !q.alterado() ? '<img src="' + e(m.miniaturas[T.id]) + '" style="width:100%;display:block;background:#fff" alt="">' : h(T, V, { validacao: N });
P += '<div class="fe-item' + (T.id === s ? " ativa" : "") + (W ? " ruim" : "") + '" data-fe-folha="' + e(T.id) + '" data-fe-numero="' + (U + 1) + '">' + X +
'<div class="fe-linha"><b>' + (U + 1) + "</b> · " + T.blocos.length + " bloco(s)" + (W ? ' <span style="color:#c62828">&#9888;</span>' : "") + "</div>" +
'<div class="fe-linha"><select data-fe-formato="' + e(T.id) + '" title="Formato desta folha (o carimbo vai junto)">' + p.ORDEM_FORMATOS.map(function (Y) { return '<option value="' + Y + '"' + (T.formato === Y ? " selected" : "") + ">" + Y + "</option>"; }).join("") + "</select>" +
'<button class="btn ghost sm" data-fe-sobe="' + e(T.id) + '" title="Subir"' + (U === 0 ? " disabled" : "") + ">&#9650;</button>" +
'<button class="btn ghost sm" data-fe-desce="' + e(T.id) + '" title="Descer"' + (U === M.folhas.length - 1 ? " disabled" : "") + ">&#9660;</button>" +
'<button class="btn ghost sm" data-fe-apaga="' + e(T.id) + '" title="Apagar (só folha vazia)"' + (T.blocos.length ? " disabled" : "") + ">&#10005;</button></div></div>";
});
P += '<button class="btn ghost sm" data-fe-acao="nova">+ Folha</button></div>';
var Q = M.folhas.filter(function (T) { return T.id === s; })[0], R = a.__feSelBloco && Q ? Q.blocos.filter(function (T) { return T.id === a.__feSelBloco; })[0] : null;
P += '<div class="fe-centro"><div class="fe-barra"><button class="btn ghost sm" data-fe-acao="auto">Reorganizar automático</button>' +
'<button class="btn ghost sm" data-fe-acao="desfazer"' + (O.desfazer ? "" : " disabled") + '>Desfazer</button><button class="btn ghost sm" data-fe-acao="refazer"' + (O.refazer ? "" : " disabled") + ">Refazer</button>" +
'<span class="muted">' + (Q ? "Folha " + (M.folhas.indexOf(Q) + 1) + " · " + Q.formato + " · área útil " + Math.round(E(Q).w) + " x " + Math.round(E(Q).h) + " mm" : "") + "</span></div>" +
'<div class="fe-tela" data-fe="tela">' + (Q ? g(Q, E(Q), { validacao: N }) : "") + "</div>" +
'<div class="fe-barra" data-fe="props">' + (R ? '<b>' + e(R.desenho) + '</b> x <input data-fe-x type="number" step="1" value="' + f(R.x) + '" style="width:70px"> y <input data-fe-y type="number" step="1" value="' + f(R.y) + '" style="width:70px"> ' +
'<label><input type="checkbox" data-fe-fixo' + (R.fixo ? " checked" : "") + "> fixar (o gerador respeita)</label>" : '<span class="muted">Clique num bloco para ver e ajustar; arraste para mover; solte sobre a miniatura de outra folha para mandar para lá.</span>') + "</div></div>";
z.innerHTML = P;
var S = "";
N.erros.forEach(function (T) { S += '<div class="e">&#9888; ' + e(T.msg) + "</div>"; });
N.avisos.slice(0, 6).forEach(function (T) { S += '<div class="a">&#9888; ' + e(T.msg) + "</div>"; });
if (t) S += '<div class="' + (L || "a") + '">' + e(t) + "</div>";
if (!N.erros.length && !N.avisos.length && !t) S = '<div class="o">Arranjo sem erro: nenhum bloco fora da área, sobreposto ou sobre o carimbo.</div>';
A.innerHTML = S; t = "";
H();
}
function G(L) { if (L.ok) w = false; if (!L.ok) { t = L.erro; F("e"); return false; } if (L.aviso) t = L.aviso; F(L.semLugar && L.semLugar.length ? "e" : "a"); return true; }
function H() {
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-folha]"), function (Q) {
Q.addEventListener("click", function (R) { if (R.target.closest && R.target.closest("select,button")) return; s = Q.getAttribute("data-fe-folha"); a.__feSelBloco = null; F(); });
});
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-formato]"), function (Q) { Q.addEventListener("change", function () { s = Q.getAttribute("data-fe-formato"); G(q.trocarFormato(s, Q.value)); }); });
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-sobe]"), function (Q) { Q.addEventListener("click", function () { var R = Q.getAttribute("data-fe-sobe"), S = q.conjunto().folhas.map(function (T) { return T.id; }).indexOf(R); G(q.reordenar(R, S)); }); });
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-desce]"), function (Q) { Q.addEventListener("click", function () { var R = Q.getAttribute("data-fe-desce"), S = q.conjunto().folhas.map(function (T) { return T.id; }).indexOf(R); G(q.reordenar(R, S + 2)); }); });
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-apaga]"), function (Q) { Q.addEventListener("click", function () { G(q.apagarFolha(Q.getAttribute("data-fe-apaga"))); }); });
Array.prototype.forEach.call(z.querySelectorAll("[data-fe-acao]"), function (Q) {
Q.addEventListener("click", function () {
var R = Q.getAttribute("data-fe-acao");
if (R === "nova") { var S = q.criarFolha(); if (S.ok) s = S.id; G(S); }
else if (R === "desfazer") G(q.desfazer());
else if (R === "refazer") G(q.refazer());
else if (R === "auto") { if (m.onReorganizar) { var T = m.onReorganizar(); if (T && T.folhas) { q = p.criar(T, { areaDe: m.areaDe, formatoBase: m.formatoBase, empacotar: m.empacotar }); u.ed = q; t = "Arranjo automático do gerador aplicado."; F("o"); return; } } G(q.reorganizarAuto()); }
});
});
var L = z.querySelector("[data-fe-fixo]"), M = z.querySelector("[data-fe-x]"), N = z.querySelector("[data-fe-y]");
if (L) L.addEventListener("change", function () { G(L.checked ? q.fixar(a.__feSelBloco) : q.soltar(a.__feSelBloco)); });
function O() { G(q.moverBloco(a.__feSelBloco, s, +M.value, +N.value)); }
if (M) M.addEventListener("change", O); if (N) N.addEventListener("change", O);
var P = z.querySelector('svg[data-fe="canvas"]');
if (P) J(P);
}
function I(L, M) { var N = L.createSVGPoint(); N.x = M.clientX; N.y = M.clientY; var O = L.getScreenCTM(); return O ? N.matrixTransform(O.inverse()) : { x: 0, y: 0 }; }
function J(L) {
Array.prototype.forEach.call(L.querySelectorAll("[data-fe-bloco]"), function (M) {
M.addEventListener("pointerdown", function (P) {
P.preventDefault();
var Q = M.getAttribute("data-fe-bloco"), R = I(L, P), S = +M.getAttribute("data-x"), T = +M.getAttribute("data-y");
v = { id: Q, g: M, svg: L, dx: R.x - S, dy: R.y - T, x: S, y: T, moveu: false };
a.__feSelBloco = Q;
o.addEventListener("pointermove", N); o.addEventListener("pointerup", O); o.addEventListener("pointercancel", O);
try { M.setPointerCapture(P.pointerId); } catch (U) { }
});
function N(P) {
if (!v || v.g !== M) return;
var Q = I(L, P), R = Math.round(Q.x - v.dx), S = Math.round(Q.y - v.dy);
if (R !== v.x || S !== v.y) { v.moveu = true; v.x = R; v.y = S; M.setAttribute("transform", "translate(" + (R - (+M.getAttribute("data-x"))) + " " + (S - (+M.getAttribute("data-y"))) + ")"); }
var T = K(P.clientX, P.clientY);
Array.prototype.forEach.call(z.querySelectorAll(".fe-item"), function (U) { U.classList.toggle("alvo", U === T && U.getAttribute("data-fe-folha") !== s); });
}
function O(P) {
o.removeEventListener("pointermove", N); o.removeEventListener("pointerup", O); o.removeEventListener("pointercancel", O);
if (!v || v.g !== M) return;
var Q = v; v = null;
try { M.releasePointerCapture(P.pointerId); } catch (U) { }
var R = K(P.clientX, P.clientY), S = R ? R.getAttribute("data-fe-folha") : null;
if (!Q.moveu) { F(); return; }
if (S && S !== s) { var T = q.moverBloco(Q.id, S); if (T.ok) s = S; G(T); return; }
G(q.moverBloco(Q.id, s, Q.x, Q.y));
}
});
}
function K(L, M) {
var N = o.elementFromPoint ? o.elementFromPoint(L, M) : null;
while (N && N !== z) { if (N.classList && N.classList.contains("fe-item")) return N; N = N.parentNode; }
return null;
}
u.resultado = C; u.redesenhar = F;
a.FolhasEditorUI._ultimo = u;
F();
return u;
}
var l = { VERSAO: 1, abrir: k, svgFolha: g, svgMiniatura: h, _ultimo: null };
a.FolhasEditorUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
