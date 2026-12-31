/*RA:4b3d2f0c99b09ea65144fddc1a66bd8c:ed0b6fb76947c979ffb4e02bb362378e*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c(r) { return Array.isArray(r) ? r : []; }
function d(r) { return String(r == null ? "" : r).replace(/[&<>"']/g, function (s) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]; }); }
function e(r, s) {
if (!s || s.id == null || s.id === "") return false;
var t = typeof r === "function" ? r(s) : (r && Object.prototype.hasOwnProperty.call(r, s.id) ? r[s.id] : false);
if (!t) return false;
var u = t === true ? (s.rotulo || s.texto || "") : String(t);
u = String(u).replace(/^\s*corrigir\s*:\s*/i, "");
return u ? u : false;
}
function f(r) {
var s = [];
function t(u) { if (u == null || u === "") return; u = String(u); if (s.indexOf(u) < 0) s.push(u); }
c(r && r.pecas).forEach(t);
c(r && r.solucoes).forEach(function (u) { c(u && u.pecas).forEach(t); });
return s;
}
function g(r) { return String(r == null ? "" : r).split(/\s*×\s*/).map(function (s) { return s.trim(); }).filter(Boolean); }
function h(r) {
var s = (r && (r.estilo || r.pre)) === "ml";
return {
cx: s ? "ml-prob" : "pc-prob",
bt: s ? "ml-bt mini" : "btn ghost sm",
pri: s ? "ml-bt mini pri" : "btn primary sm",
nota: s ? "ml-nota" : "pc-nota"
};
}
function i(r, s) {
s = s || {}; r = r || {};
var t = s.indice != null ? s.indice : 0, u = s.pre === "ml", v = h(s);
var w = r.titulo || r.texto || "", x = r.titulo && r.texto && r.texto !== r.titulo ? r.texto : "";
var y = '<p class="pc-tit"' + (u ? ' data-ml-prob="' + d(r.tipo || "") + '"' : "") + "><b>" + d(w) + "</b></p>";
if (x) y += '<p class="pc-txt">' + d(x) + "</p>";
var z = [], A = [], B = f(r);
if (B.length && s.mostrar !== false)
z.push('<button type="button" class="' + v.bt + '" data-pc-acao="mostrar" data-pc-p="' + t + '" data-pc-pecas="' + d(B.join(",")) + '"' +
(u ? ' data-ml-acao="mostrar3d" data-ml-p="' + t + '"' : "") + ' title="Seleciona e enquadra no 3D: ' + d(B.slice(0, 8).join(", ") + (B.length > 8 ? "…" : "")) + '">Mostrar no 3D</button>');
if (s.antes) { var C = s.antes(r, t); if (C) z.push(C); }
c(r.solucoes).forEach(function (E) {
var F = e(s.acoes, E);
if (!F) { if (E && E.texto) A.push(String(E.texto)); return; }
z.push('<button type="button" class="' + v.pri + '" data-pc-acao="corrigir" data-pc-sol="' + d(E.id) + '" data-pc-p="' + t + '"' +
(u ? ' data-ml-acao="solucao" data-ml-v="' + d(E.id) + '" data-ml-p="' + t + '"' : "") +
(E.muda ? ' title="' + d((E.texto || F) + " — " + E.muda) + '"' : "") + ">Corrigir: " + d(F) + "</button>");
});
if (z.length) y += '<div class="pc-acoes">' + z.join(" ") + "</div>";
if (A.length) y += '<p class="' + v.nota + ' pc-sem-acao">Sem correção automática — ' + A.map(d).join(" · ") + "</p>";
if (s.depois) { var D = s.depois(r, t); if (D) y += D; }
return y;
}
function j(r, s) {
s = s || {}; var t = h(s), u = r && r.gravidade === "aviso";
p();
return '<div class="' + t.cx + (u ? " pc-aviso" : "") + '" data-pc="problema" data-pc-tipo="' + d((r && r.tipo) || "") + '"' + (s.attrs ? " " + s.attrs : "") +
(u && t.cx === "ml-prob" ? ' style="border-color:var(--ml-aviso);background:var(--ml-avbg)"' : "") + ">" + i(r, s) + "</div>";
}
function k(r, s) {
s = s || {}; var t = h(s), u = c(r);
if (!u.length && !s.vazio) return "";
p();
var v = t.cx === "ml-prob" ? "<hr style='border:0;border-top:1px solid var(--ml-linha)'>" : '<hr class="pc-sep">';
var w = s.gravidade === "aviso";
return '<div class="' + t.cx + (w ? " pc-aviso" : "") + '" data-pc="lista"' + (s.attrs ? " " + s.attrs : "") +
(w && t.cx === "ml-prob" ? ' style="border-color:var(--ml-aviso);background:var(--ml-avbg)"' : "") + ">" +
(s.titulo ? "<h3 style=\"margin:0 0 6px\">" + d(s.titulo) + "</h3>" : "") +
(u.length ? u.map(function (x, y) { var z = {}; Object.keys(s).forEach(function (A) { z[A] = s[A]; }); z.indice = s.prefixoIndice ? s.prefixoIndice + y : y; return '<div class="pc-item" data-pc="problema" data-pc-tipo="' + d(x.tipo || "") + '">' + i(x, z) + "</div>"; }).join(v) : "<p>" + d(s.vazio) + "</p>") +
"</div>";
}
function l(r, s) {
if (!r || !r.addEventListener) return function () {};
s = s || {};
if (r._pcDesligar) r._pcDesligar();
function t(u) {
var v = u.target, w = v && v.closest ? v.closest("[data-pc-acao]") : null;
if (!w || !r.contains(w)) return;
var x = w.getAttribute("data-pc-acao"), y = w.getAttribute("data-pc-p"), z = /^-?\d+$/.test(String(y)) ? +y : y;
if (x === "corrigir" && typeof s.corrigir === "function") { u.preventDefault(); s.corrigir(w.getAttribute("data-pc-sol"), z, w); }
else if (x === "mostrar") { u.preventDefault(); var A = String(w.getAttribute("data-pc-pecas") || "").split(",").filter(Boolean); m = w; try { if (typeof s.mostrar === "function") s.mostrar(A, z, w); else n(A, w); } finally { m = null; } }
}
r.addEventListener("click", t);
r._pcDesligar = function () { r.removeEventListener("click", t); r._pcDesligar = null; };
return r._pcDesligar;
}
var m = null;
function n(r, s) {
s = s || m;
var t = c(r).map(String).filter(Boolean), u = a.BIM, v = { ids: t, selecionou: false, enquadrou: false };
if (!t.length || !u) return v;
var w = t.map(function (y) { return /^edit:/.test(y) ? y : "edit:" + y; });
try { if (u.selecionar) { u.selecionar(w, "trocar"); v.selecionou = true; } } catch (y) {}
try { var x = u.precisao ? u.precisao() : null; if (x && x.selecionar) { x.selecionar(t.map(function (y) { return String(y).replace(/^edit:/, ""); })); v.selecionou = true; } } catch (y) {}
try { if (u.enquadrarUids) v.enquadrou = !!u.enquadrarUids(w); } catch (y) {}
q.ultimoMostrar = v;
try { if (a.JanelasFlut && JanelasFlut.aoLocalizar) JanelasFlut.aoLocalizar(s); } catch (y) {}
return v;
}
function o(r, s) {
if (!b || !r) return false;
function t() { var u = (s || b).querySelector(r); if (!u) return false; try { u.scrollIntoView({ block: "center" }); } catch (v) {} try { if (u.focus) u.focus(); } catch (v) {} return true; }
if (t()) return true;
setTimeout(t, 80); setTimeout(t, 300);
return false;
}
function p() {
if (!b || !b.head || b.getElementById("pc-estilo")) return;
var r = b.createElement("style"); r.id = "pc-estilo";
r.textContent = ".pc-prob{border:1px solid #c0392b;background:rgba(192,57,43,.07);border-radius:12px;padding:10px 12px;margin:0 0 10px}" +
".pc-prob.pc-aviso{border-color:#b45309;background:rgba(180,83,9,.07)} .pc-prob p,.pc-item p{margin:0 0 6px}" +
".pc-acoes{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 6px} .pc-nota{font-size:12px;opacity:.8} .pc-sep{border:0;border-top:1px solid rgba(127,127,127,.3);margin:8px 0}";
b.head.appendChild(r);
}
var q = { html: j, lista: k, miolo: i, ligar: l, mostrarNo3D: n, irPara: o, pecasDe: f, pecasDoNo: g, rotulo: e, ultimoMostrar: null };
a.ProblemaCard = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
