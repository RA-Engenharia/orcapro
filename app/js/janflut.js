/*RA:66a34698b11c84c4a0a19f705dbde6ab:6582a7b505f8140acfd23afb8fe32a7c*/
(function (a) {
"use strict";
var b = "raerp:janelas:";
var c = 34;
var d = 100000;
function e(ja, ka) { ja = +ja; return isFinite(ja) ? ja : ka; }
function f(ja, ka, la) {
ka = Math.max(200, e(ka, 1200)); la = Math.max(160, e(la, 800));
var ma = Math.max(220, Math.min(e(ja && ja.w, 560), ka - 8));
var na = ja && ja.h != null ? Math.max(120, Math.min(e(ja.h, 400), la - 8)) : null;
var oa = Math.max(0, Math.min(e(ja && ja.x, ka - ma - 16), ka - ma));
var pa = Math.max(0, Math.min(e(ja && ja.y, 64), la - c));
return { x: Math.round(oa), y: Math.round(pa), w: Math.round(ma), h: na == null ? null : Math.round(na) };
}
function g(ja, ka, la, ma) {
var na = Math.min(e(ja, 560), Math.max(220, ka - 8)), oa = (e(ma, 0) % 6) * 24;
return f({ x: ka - na - 16 - oa, y: 96 + oa, w: na, h: null }, ka, la);
}
function h(ja) { ja = e(ja, -1); for (var ka = 0; ka < 6; ka++) if (Math.abs(ja - (96 + ka * 24)) < 0.5) return true; return false; }
function i(ja, ka, la) {
if (!ka) return null;
var ma = e(ka.right, 0) - e(ka.left, 0), na = e(ka.bottom, 0) - e(ka.top, 0);
if (!(ma >= 320 && na >= 200)) return null;
var oa = (e(la, 0) % 6) * 24, pa = Math.max(220, Math.min(e(ja, 560), ma - 24));
var qa = Math.max(e(ka.left, 0) + 8, ka.right - pa - 12 - oa), ra = ka.top + 12 + oa;
return { x: Math.round(qa), y: Math.round(ra), w: Math.round(pa), h: null, hMax: Math.round(Math.max(160, ka.bottom - ra - 12)) };
}
function j(ja, ka) { return Math.round(Math.max(160, e(ka, 800) - e(ja, 0) - 12)); }
function k(ja, ka) { return !!(ja && ka && ja.width > 0 && (ja.left < ka.left - 1 || ja.right > ka.right + 1 || ja.top < ka.top - 1)); }
function l(ja) { return b + String(ja || "geral").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase(); }
function m(ja, ka) {
try { var la = (ka || a.localStorage).getItem(l(ja)); if (!la) return null; var ma = JSON.parse(la); return ma && typeof ma === "object" ? ma : null; } catch (na) { return null; }
}
function n(ja, ka, la) {
try { (la || a.localStorage).setItem(l(ja), JSON.stringify(ka.arrastada ? { x: ka.x, y: ka.y, w: ka.w, h: ka.h, estado: ka.estado === "max" ? "max" : "normal", arrastada: 1 } : { x: ka.x, y: ka.y, w: ka.w, h: ka.h, estado: ka.estado === "max" ? "max" : "normal" })); return true; } catch (ma) { return false; }
}
function o(ja) { return ja && ja.estado === "max" ? "max" : "normal"; }
var p = a.document || null;
var q = [];
var r = d, s = null, t = false;
function u(ja) { return String(ja == null ? "" : ja).replace(/[&<>"]/g, function (ka) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ka]; }); }
function v() { return a.innerWidth || (p && p.documentElement && p.documentElement.clientWidth) || 1200; }
function w() { return a.innerHeight || (p && p.documentElement && p.documentElement.clientHeight) || 800; }
function x(ja) { for (var ka = 0; ka < q.length; ka++) if (q[ka].el === ja) return q[ka]; return null; }
function y(ja) { return ja && ja.el && ja.el.parentNode; }
function z() { q = q.filter(function (ja) { if (y(ja)) return true; if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); _(ja); return false; }); }
function A() {
if (!p || !p.head || p.getElementById("jn-estilo")) return;
var ja = p.createElement("style"); ja.id = "jn-estilo";
ja.textContent =
".jn-janela{position:fixed;display:flex;flex-direction:column;box-sizing:border-box;min-width:220px;min-height:120px;max-height:calc(100vh - 8px);background:var(--surface,var(--card,#fff));color:var(--text,var(--texto,#16202a));border:1px solid var(--rv-linha-forte,var(--linha,rgba(0,0,0,.25)));border-radius:8px;box-shadow:0 10px 32px rgba(0,0,0,.32);font:13px/1.45 system-ui,sans-serif;overflow:hidden;resize:both}" +
".jn-janela.jn-max{left:4px!important;top:4px!important;width:calc(100vw - 8px)!important;height:calc(100vh - 8px)!important;max-height:none!important;resize:none}" +
".jn-janela.jn-min,.jn-janela.jn-fora,.modal-bg.jn-min,.modal-bg-min.jn-min,.modal-bg-min.jn-fora{display:none!important}" +
".jn-barra{display:flex;align-items:center;gap:8px;flex:0 0 auto;padding:4px 4px 4px 12px;background:var(--rv-painel-cab,rgba(127,127,127,.12));border-bottom:1px solid rgba(127,127,127,.25);cursor:move;user-select:none;touch-action:none}" +
".jn-titulo{flex:1;min-width:0;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".jn-botoes{display:flex;gap:2px;flex:0 0 auto}" +
".jn-bt{width:32px;height:26px;border:0;border-radius:4px;background:transparent;color:inherit;font:15px/1 system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}" +
".jn-bt:hover{background:rgba(127,127,127,.22)} .jn-bt[data-jn-acao=fechar]:hover{background:#c42b1c;color:#fff}" +
".jn-bt:focus-visible,.jn-pilula:focus-visible{outline:2px solid var(--accent,#1a73e8);outline-offset:1px}" +
".jn-corpo{flex:1 1 auto;overflow:auto;padding:12px 16px}" +
"#jn-doca{position:fixed;left:8px;right:8px;bottom:6px;z-index:" + (d + 5000) + ";display:flex;flex-wrap:wrap;gap:6px;pointer-events:none}" +
".jn-pilula{pointer-events:auto;max-width:260px;display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.4);background:var(--surface,var(--card,#fff));color:var(--text,var(--texto,#16202a));box-shadow:0 4px 14px rgba(0,0,0,.25);font:12.5px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".modal .jn-mbar{cursor:move;touch-action:none}" +
".jn-janela.jn-adotada{display:block;overflow:auto} .jn-adotada>.jn-barra{position:sticky;top:0;z-index:1;margin:-8px -8px 6px;border-radius:8px 8px 0 0}";
p.head.appendChild(ja);
}
function B() {
var ja = p.getElementById("jn-doca");
if (!ja) { ja = p.createElement("div"); ja.id = "jn-doca"; ja.setAttribute("aria-label", "JanelasFlut minimizadas"); p.body.appendChild(ja); }
return ja;
}
function C() {
try {
var ja = p && p.querySelector ? p.querySelector(".bim-revit .rv-palco") : null; if (!ja || !ja.getClientRects().length) return null;
var ka = ja.getBoundingClientRect(); return ka.width > 0 && ka.height > 0 ? { left: ka.left, top: ka.top, right: ka.right, bottom: ka.bottom } : null;
} catch (la) { return null; }
}
function D(ja) { if (!ja || !ja.el) return; r += 1; ja.el.style.zIndex = String(r); s = ja; }
function E(ja) {
var ka = ja.el.getBoundingClientRect ? ja.el.getBoundingClientRect() : { left: 0, top: 0, width: 560, height: 400 };
return { x: ka.left, y: ka.top, w: ka.width, h: ja.temAltura ? ka.height : null };
}
function F(ja, ka) {
var la = f(ka, v(), w());
ja.el.style.left = la.x + "px"; ja.el.style.top = la.y + "px"; ja.el.style.width = la.w + "px";
if (la.h != null) { ja.el.style.height = la.h + "px"; ja.temAltura = true; }
return la;
}
function G(ja) {
if (!ja || ja.modal || ja.adotada || ja.estado !== "normal") return;
var ka = e(parseFloat(ja.el.style.top), 0), la = C(), ma = la && ka >= la.top - 1 && ka < la.bottom - 172 ? la.bottom : w();
ja.el.style.maxHeight = j(ka, ma) + "px";
}
function H(ja) {
if (!ja || !ja.tipo || ja.estado === "min" || ja.estado === "fora") return;
var ka = ja.estado === "max" && ja.normal ? ja.normal : E(ja);
if (!(ka && ka.w > 0)) return;
n(ja.tipo, { x: ka.x, y: ka.y, w: ka.w, h: ka.h, estado: ja.estado, arrastada: ja.arrastada });
}
function I(ja) {
ja = ja && ja.el ? ja : x(ja); if (!y(ja) || ja.estado === "min" || ja.estado === "fora") return false;
ja.antesMin = ja.estado; ja.estado = "min"; ja.el.classList.add("jn-min");
var ka = p.createElement("button"); ka.type = "button"; ka.className = "jn-pilula"; ka.setAttribute("data-jn-pilula", ja.tipo || "");
ka.title = "Reabrir: " + ja.titulo; ka.textContent = "▢ " + ja.titulo;
ka.addEventListener("click", function () { J(ja); });
B().appendChild(ka); ja.pilula = ka;
return true;
}
function J(ja) {
ja = ja && ja.el ? ja : x(ja); if (!y(ja)) return false;
if (ja.estado === "min") { ja.el.classList.remove("jn-min"); ja.estado = ja.antesMin === "max" ? "max" : "normal"; }
else if (ja.estado === "max") { ja.el.classList.remove("jn-max"); ja.estado = "normal"; if (ja.normal) F(ja, ja.normal); }
if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); ja.pilula = null;
if (ja.estado === "normal" && !ja.modal) F(ja, E(ja));
D(ja); H(ja); L(ja);
return true;
}
function K(ja) {
ja = ja && ja.el ? ja : x(ja); if (!y(ja)) return false;
if (ja.estado === "max") return J(ja);
if (ja.estado === "min") J(ja);
ja.normal = E(ja); ja.estado = "max"; ja.el.classList.add("jn-max"); D(ja); H(ja); L(ja);
return true;
}
function L(ja) {
var ka = ja.el.querySelector('[data-jn-acao="maximizar"]'); if (!ka) return;
var la = ja.estado === "max"; ka.textContent = la ? "❐" : "□"; ka.title = la ? "Restaurar" : "Maximizar"; ka.setAttribute("aria-label", ka.title);
}
function M(ja) {
ja = ja && ja.el ? ja : x(ja); if (!ja) return false;
if (ja.adotada) {
H(ja); if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); ja.pilula = null;
ja.el.classList.remove("jn-min"); ja.el.classList.remove("jn-max"); ja.estado = "normal";
if (typeof ja.aoFechar === "function") { try { ja.aoFechar(); } catch (ka) {} }
return true;
}
H(ja);
if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula);
_(ja);
q = q.filter(function (ka) { return ka !== ja; });
if (ja.modal && ja.el.id === "modal-bg") { try { if (a.UI && UI.fecharModal) UI.fecharModal(); } catch (ka) {} }
else if (ja.modal) { if (ja.el.parentNode) ja.el.parentNode.removeChild(ja.el); }
else if (ja.el.parentNode) ja.el.parentNode.removeChild(ja.el);
if (typeof ja.aoFechar === "function") { try { ja.aoFechar(); } catch (ka) {} }
if (s === ja) s = null;
return true;
}
function N(ja, ka, la) {
function ma(na) { return !!(na.target && na.target.closest && na.target.closest(".jn-bt,button,a,input,select,textarea,label,[role=button],[role=tab]")); }
ka.addEventListener("pointerdown", function (na) {
if (na.button !== 0 || ma(na)) return;
if (ja.estado === "max") return;
var oa = la.getBoundingClientRect(), pa = na.clientX - oa.left, qa = na.clientY - oa.top, ra = false;
D(ja);
try { ka.setPointerCapture(na.pointerId); } catch (ua) {}
function sa(ua) {
ra = true;
var va = f({ x: ua.clientX - pa, y: ua.clientY - qa, w: oa.width, h: null }, v(), w());
if (ja.modal) { la.style.position = "fixed"; la.style.margin = "0"; la.style.width = oa.width + "px"; }
la.style.left = va.x + "px"; la.style.top = va.y + "px"; G(ja);
}
function ta() { ka.removeEventListener("pointermove", sa); ka.removeEventListener("pointerup", ta); ka.removeEventListener("pointercancel", ta); if (!ja.modal) { if (ra) ja.arrastada = true; H(ja); } }
ka.addEventListener("pointermove", sa); ka.addEventListener("pointerup", ta); ka.addEventListener("pointercancel", ta);
na.preventDefault();
});
ka.addEventListener("dblclick", function (na) { if (ma(na)) return; K(ja); });
}
function O(ja) {
return '<span class="jn-botoes">' +
(ja ? '<button type="button" class="jn-bt" data-jn-acao="destacar" title="Abrir em janela separada" aria-label="Abrir em janela separada">⧉</button>' : "") +
'<button type="button" class="jn-bt" data-jn-acao="minimizar" title="Minimizar" aria-label="Minimizar">–</button>' +
'<button type="button" class="jn-bt" data-jn-acao="maximizar" title="Maximizar" aria-label="Maximizar">□</button>' +
'<button type="button" class="jn-bt" data-jn-acao="fechar" data-jn-fechar title="Fechar (Esc)" aria-label="Fechar">✕</button></span>';
}
function P(ja, ka) {
ka.addEventListener("click", function (la) {
var ma = la.target && la.target.closest ? la.target.closest("[data-jn-acao]") : null; if (!ma) return;
var na = ma.getAttribute("data-jn-acao");
if (na === "fechar") M(ja); else if (na === "minimizar") I(ja); else if (na === "maximizar") K(ja); else if (na === "destacar") aa(ja);
});
}
function Q(ja) {
if (!p || !p.body) return null;
ja = ja || {}; da(); A(); z();
var ka = ja.id ? p.getElementById(ja.id) : null; if (ka) { var la = x(ka); if (la) M(la); else if (ka.parentNode) ka.parentNode.removeChild(ka); }
var ma = String(ja.tipo || ja.id || "geral"), na = String(ja.titulo || "");
var oa = p.createElement("div"); if (ja.id) oa.id = ja.id;
oa.className = "jn-janela"; oa.setAttribute("data-jn-tipo", ma); oa.setAttribute("role", "dialog"); oa.setAttribute("aria-label", na);
var pa = ja.attrFechar ? " " + ja.attrFechar : "";
oa.innerHTML = '<div class="jn-barra" data-jn-barra><span class="jn-titulo">' + u(na) + "</span>" + O(ja.destacavel !== false).replace(" data-jn-fechar", " data-jn-fechar" + pa) + "</div>" +
'<div class="jn-corpo"' + (ja.attrCorpo ? " " + ja.attrCorpo : "") + "></div>";
var qa = oa.querySelector(".jn-corpo");
if (ja.elemento) qa.appendChild(ja.elemento); else qa.innerHTML = ja.html == null ? "" : String(ja.html);
p.body.appendChild(oa);
var ra = { el: oa, corpo: qa, tipo: ma, titulo: na, estado: "normal", aoFechar: ja.aoFechar, modal: false };
q.push(ra);
var sa = m(ma);
var ta = C(), ua = ta ? i(ja.largura || 560, ta, q.length - 1) : null;
if (sa) {
var va = ua && e(sa.y, 0) < ta.top && h(sa.y) ? ta.top + 12 : sa.y;
F(ra, { x: sa.x, y: va, w: sa.w, h: sa.h });
} else F(ra, ua || g(ja.largura || 560, v(), w(), q.length - 1));
G(ra);
if (o(sa) === "max") { ra.normal = E(ra); ra.estado = "max"; oa.classList.add("jn-max"); }
N(ra, oa.querySelector(".jn-barra"), oa); P(ra, oa.querySelector(".jn-barra"));
oa.addEventListener("pointerdown", function () { D(ra); }, true);
if (ja.attrFechar && /^[a-z][a-z0-9-]*$/i.test(ja.attrFechar)) qa.addEventListener("click", function (xa) { var ya = xa.target && xa.target.closest ? xa.target.closest("[" + ja.attrFechar + "]") : null; if (ya) M(ra); });
if (a.ResizeObserver) { try { var wa = null; new a.ResizeObserver(function () { if (ra.estado !== "normal") return; ra.temAltura = !!oa.style.height; clearTimeout(wa); wa = setTimeout(function () { H(ra); }, 250); }).observe(oa); } catch (xa) {} }
D(ra); L(ra);
return oa;
}
function R(ja) {
var ka = ja.el; ja.focoAntes = p.activeElement && ka.contains(p.activeElement) ? p.activeElement : null;
try { if (ja.focoAntes && ja.focoAntes.blur) ja.focoAntes.blur(); } catch (la) {}
ka.id = "modal-bg-min"; ka.classList.remove("modal-bg"); ka.classList.add("modal-bg-min"); ka.classList.add("jn-min");
}
function S(ja) {
var ka = ja.el; if (p.getElementById("modal-bg") && p.getElementById("modal-bg") !== ka) return false;
var la = p.querySelector(".modal-bg-min");
if (la && la !== ka && la.parentNode === ka.parentNode) { var ma = ka.querySelector(".body"), na = ma ? ma.scrollTop : 0; ka.parentNode.insertBefore(ka, la); if (ma) ma.scrollTop = na; }
ka.id = "modal-bg"; ka.classList.remove("modal-bg-min"); ka.classList.remove("jn-min"); ka.classList.add("modal-bg");
var oa = ja.focoAntes && ka.contains(ja.focoAntes) ? ja.focoAntes : ka.querySelector(".body input,.body select,.body textarea,footer button,[data-fechar]");
try { if (oa && oa.focus) oa.focus(); } catch (pa) {}
return true;
}
function T(ja) {
if (!y(ja) || ja.estado === "min" || ja.estado === "fora") return false;
R(ja); ja.estado = "min";
var ka = p.createElement("button"); ka.type = "button"; ka.className = "jn-pilula"; ka.setAttribute("data-jn-pilula", "modal"); ka.textContent = "▢ " + ja.titulo; ka.title = "Reabrir: " + ja.titulo;
ka.addEventListener("click", function () { U(ja); });
B().appendChild(ka); ja.pilula = ka; return true;
}
function U(ja) {
if (!y(ja)) { z(); return false; }
if (!S(ja)) return false;
ja.estado = "normal"; if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); ja.pilula = null; return true;
}
function V(ja, ka, la) {
la = la || {};
if (!p || !ja || !ja.querySelector) return null;
da(); A(); z();
var ma = ja.querySelector(".modal"), na = ma && ma.querySelector("header"); if (!na) return null;
var oa = { el: ja, caixa: ma, corpo: ma, tipo: "modal", destacavel: la.destacavel === true, titulo: String(ka || "").replace(/<[^>]*>/g, "").trim() || "Janela", estado: "normal", modal: true };
var pa = na.querySelector("h2"); if (pa && pa.textContent) oa.titulo = pa.textContent.trim() || oa.titulo;
na.classList.add("jn-mbar");
var qa = na.querySelector("[data-fechar]");
var ra = p.createElement("button"); ra.type = "button"; ra.className = "btn ghost sm jn-bt"; ra.setAttribute("data-jn-acao", "maximizar"); ra.title = "Maximizar"; ra.setAttribute("aria-label", "Maximizar"); ra.textContent = "□";
if (qa) na.insertBefore(ra, qa); else na.appendChild(ra);
var sa = p.createElement("button"); sa.type = "button"; sa.className = "btn ghost sm jn-bt"; sa.setAttribute("data-jn-acao", "minimizar"); sa.title = "Minimizar"; sa.setAttribute("aria-label", "Minimizar"); sa.textContent = "–";
na.insertBefore(sa, ra);
sa.addEventListener("click", function () { T(oa); });
if (la.destacavel === true) {
var ta = p.createElement("button"); ta.type = "button"; ta.className = "btn ghost sm jn-bt"; ta.setAttribute("data-jn-acao", "destacar"); ta.title = "Abrir em janela separada"; ta.setAttribute("aria-label", "Abrir em janela separada"); ta.textContent = "⧉";
na.insertBefore(ta, sa); ta.addEventListener("click", function () { aa(oa); });
}
if (qa) { qa.title = qa.title || "Fechar (Esc)"; if (!qa.getAttribute("aria-label")) qa.setAttribute("aria-label", "Fechar"); }
ra.addEventListener("click", function () {
var ua = ma.classList.toggle("jn-max"); oa.estado = ua ? "max" : "normal";
if (ua) { ma.style.cssText += ";position:fixed;left:4px;top:4px;width:calc(100vw - 8px);max-width:none;height:calc(100vh - 8px);max-height:none;margin:0"; }
else { ma.style.position = ""; ma.style.left = ""; ma.style.top = ""; ma.style.width = ""; ma.style.maxWidth = ""; ma.style.height = ""; ma.style.maxHeight = ""; ma.style.margin = ""; }
ra.textContent = ua ? "❐" : "□"; ra.title = ua ? "Restaurar" : "Maximizar";
});
N(oa, na, ma);
q.push(oa);
return oa;
}
function W(ja, ka) { var la = []; while (ka && ka !== ja) { var ma = ka.parentNode; if (!ma) return null; la.unshift(Array.prototype.indexOf.call(ma.childNodes, ka)); ka = ma; } return ka === ja ? la : null; }
function X(ja, ka) { var la = ja; for (var ma = 0; ka && ma < ka.length && la; ma++) la = la.childNodes[ka[ma]]; return la; }
function Y(ja) { return ja.querySelectorAll("input,select,textarea"); }
function Z(ja, ka) {
var la = Y(ja), ma = Y(ka);
for (var na = 0; na < la.length && na < ma.length; na++) { if (la[na].type === "checkbox" || la[na].type === "radio") ma[na].checked = la[na].checked; else if (ma[na].value !== la[na].value) ma[na].value = la[na].value; }
}
function _(ja) {
if (!ja || !ja.ext) return;
var ka = ja.ext; ja.ext = null;
try { if (ja.obs) ja.obs.disconnect(); } catch (la) {} ja.obs = null;
try { clearInterval(ja.vigia); } catch (la) {}
try { if (!ka.closed) ka.close(); } catch (la) {}
}
function $(ja) {
if (!ja || !ja.ext) return;
_(ja);
if (y(ja) && ja.modal) { ja.el.classList.remove("jn-fora"); ja.estado = "normal"; S(ja); return; }
if (y(ja)) { ja.estado = "normal"; ja.el.classList.remove("jn-fora"); F(ja, E(ja)); D(ja); }
}
function aa(ja) {
ja = ja && ja.el ? ja : x(ja); if (!y(ja) || (ja.modal && !ja.destacavel)) return null;
if (ja.ext && !ja.ext.closed) { try { ja.ext.focus(); } catch (za) {} return ja.ext; }
var ka = E(ja), la = (a.screenX || 0) + Math.round(ka.x) + 40, ma = (a.screenY || 0) + Math.round(ka.y) + 40;
var na = null;
try { na = a.open("", "jn-" + ja.tipo + "-" + Date.now().toString(36), "popup=yes,width=" + Math.round(Math.max(420, ka.w)) + ",height=" + Math.round(Math.max(360, ka.h || ja.el.offsetHeight || 520)) + ",left=" + la + ",top=" + ma); } catch (za) { na = null; }
if (!na || !na.document) { try { if (a.UI && UI.toast) UI.toast("O navegador bloqueou a janela separada. Libere pop-ups para este endereço.", "warn"); } catch (za) {} return null; }
var oa = na.document, pa = "";
var qa = p.querySelectorAll('link[rel="stylesheet"],style'), ra = p.baseURI || (a.location && a.location.href) || "";
oa.open();
oa.write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><base href="' + u(ra) + '"><title>' + u(ja.titulo) + " — OrçaPRO</title></head><body class=\"jn-destacada-body\" style=\"margin:0\"></body></html>");
oa.close();
for (var sa = 0; sa < qa.length; sa++) { try { oa.head.appendChild(oa.importNode(qa[sa], true)); } catch (za) {} }
try { if (p.documentElement.getAttribute("data-theme")) oa.documentElement.setAttribute("data-theme", p.documentElement.getAttribute("data-theme")); oa.body.className += " " + (p.body.className || ""); } catch (za) {}
var ta = oa.createElement("div"); ta.className = "jn-corpo"; ta.setAttribute("data-jn-espelho", ja.tipo); ta.style.cssText = "padding:12px 16px;font:13px/1.45 system-ui,sans-serif";
oa.body.appendChild(ta);
function ua() { var za = ta.scrollTop; ta.innerHTML = ja.corpo.innerHTML; Z(ja.corpo, ta); ta.scrollTop = za; }
ua();
var va = false;
function wa(za) {
if (va) return;
var Aa = W(ta, za.target), Ba = Aa ? X(ja.corpo, Aa) : null;
if (!Ba) return;
Z(ta, ja.corpo);
if (za.type === "click") {
var Ca = za.target.closest ? za.target.closest("a[href]") : null;
if (Ca && !/^#|^javascript:/i.test(Ca.getAttribute("href") || "")) return;
za.preventDefault();
s = ja;
va = true; try { if (Ba.click) Ba.click(); else Ba.dispatchEvent(new a.MouseEvent("click", { bubbles: true })); } finally { va = false; }
} else {
try { Ba.dispatchEvent(new a.Event(za.type, { bubbles: true })); } catch (Da) {}
}
}
ta.addEventListener("click", wa, true);
ta.addEventListener("change", wa, true);
ta.addEventListener("input", function (za) { var Aa = W(ta, za.target), Ba = Aa ? X(ja.corpo, Aa) : null; if (Ba && "value" in Ba) { Ba.value = za.target.value; try { Ba.dispatchEvent(new a.Event("input", { bubbles: true })); } catch (Ca) {} } }, true);
oa.addEventListener("keydown", function (za) { if (za.key === "Escape") { try { na.close(); } catch (Aa) {} } });
if (a.MutationObserver) {
var xa = null; ja.obs = new a.MutationObserver(function () { if (va) return; clearTimeout(xa); xa = setTimeout(ua, 30); });
ja.obs.observe(ja.corpo, { childList: true, subtree: true, characterData: true, attributes: true });
}
try { var ya = oa.createElement("style"); ya.textContent = "[data-jn-espelho] .jn-bt{display:none!important}"; oa.head.appendChild(ya); } catch (za) {}
if (ja.modal) { if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); ja.pilula = null; if (ja.estado !== "min") R(ja); }
ja.ext = na; ja.estado = "fora"; ja.el.classList.add("jn-fora");
if (ja.pilula && ja.pilula.parentNode) ja.pilula.parentNode.removeChild(ja.pilula); ja.pilula = null;
try { na.addEventListener("beforeunload", function () { setTimeout(function () { $(ja); }, 0); }); } catch (za) {}
ja.vigia = setInterval(function () { if (!y(ja)) { clearInterval(ja.vigia); _(ja); return; } if (!ja.ext || ja.ext.closed) { clearInterval(ja.vigia); if (ja.ext) $(ja); } }, 500);
return na;
}
function ba(ja) {
z();
var ka = null;
if (ja && ja.closest) { var la = ja.closest(".jn-janela,.modal-bg"); if (la) ka = x(la); }
if (!ka) { var ma = p.getElementById("modal-bg"); if (ma) ka = x(ma); }
if (!ka) ka = s && y(s) ? s : null;
if (!ka || ka.estado === "fora" || ka.estado === "min") return false;
if (ka.modal) return T(ka);
return I(ka);
}
function ca() {
z(); var ja = null;
q.forEach(function (ka) { if (ka.modal || ka.semEsc || ka.estado === "min" || ka.estado === "fora" || (ka.el.style && ka.el.style.display === "none")) return; if (!ja || (+ka.el.style.zIndex || 0) > (+ja.el.style.zIndex || 0)) ja = ka; });
return ja;
}
function da() {
if (t || !p) return; t = true;
p.addEventListener("keydown", function (ja) {
if (!(ja.key === "Escape" || ja.keyCode === 27)) return;
var ka = p.getElementById("modal-bg"); if (ka && !ka.classList.contains("jn-min")) return;
var la = ca(); if (la) M(la);
}, true);
p.addEventListener("click", function (ja) {
var ka = ja.target && ja.target.closest ? ja.target.closest("button,a,[role=button]") : null; if (!ka) return;
var la = ka.closest("#modal-bg"); if (!la || ka.closest("header")) return;
var ma = (ka.getAttribute("data-pc-acao") === "mostrar") ? "mostrar" : String(ka.textContent || "") + " " + String(ka.title || "");
if (ma !== "mostrar" && !/mostrar no 3d|ver no 3d|localizar|selecionar no 3d|enquadrar/i.test(ma)) return;
setTimeout(function () { var na = x(la); if (na && na.estado === "normal" && la.id === "modal-bg") T(na); }, 0);
}, false);
a.addEventListener &&
a.addEventListener("resize", function () { z(); q.forEach(function (ja) { if (!ja.modal && ja.estado === "normal") { var ka = E(ja); if (ka.w > 0) { F(ja, ka); G(ja); } } }); });
a.addEventListener && a.addEventListener("beforeunload", function () { q.forEach(function (ja) { if (!ja.modal) H(ja); _(ja); }); });
}
function ea(ja, ka) {
if (!p || !ja) return null;
ka = ka || {}; da(); A(); z();
var la = x(ja);
if (!la) {
la = { el: ja, corpo: ja, tipo: String(ka.tipo || ja.id || "adotada"), titulo: String(ka.titulo || ""), estado: "normal", aoFechar: ka.aoFechar, adotada: true, semEsc: ka.semEsc !== false, modal: false };
ja.classList.add("jn-janela"); ja.classList.add("jn-adotada"); ja.setAttribute("data-jn-tipo", la.tipo);
var ma = m(la.tipo), na = ja.getBoundingClientRect ? ja.getBoundingClientRect() : null, oa = ka.palco ? i(na && na.width ? na.width : 360, C(), 0) : null;
if (ma && ma.x === 0 && na && Math.abs(ma.y - na.top) < 1) ma = null;
if (ma && ma.arrastada) la.arrastada = true;
else if (ma && oa && k({ left: ma.x, top: ma.y, right: ma.x + e(ma.w, 0), width: e(ma.w, 0) }, C())) ma = null;
ja.style.right = "auto"; ja.style.resize = "both";
F(la, ma ? { x: ma.x, y: ma.y, w: ma.w, h: ma.h } : oa || { x: na ? na.left : v() - 380, y: na ? na.top : 120, w: na && na.width ? na.width : 360, h: null });
if (oa && !ma) ja.style.maxHeight = oa.hMax + "px";
ja.addEventListener("pointerdown", function () { D(la); }, true);
if (ka.localizar) ja.addEventListener("click", function (ua) { var va = ua.target && ua.target.closest ? ua.target.closest(ka.localizar) : null; if (va) setTimeout(function () { if (la.estado === "normal" || la.estado === "max") I(la); }, 0); });
if (a.MutationObserver) { try { new a.MutationObserver(function () { if (ja.style.display === "none" && la.pilula) { if (la.pilula.parentNode) la.pilula.parentNode.removeChild(la.pilula); la.pilula = null; ja.classList.remove("jn-min"); la.estado = "normal"; } }).observe(ja, { attributes: true, attributeFilter: ["style"] }); } catch (ua) {} }
q.push(la);
} else if (ka.palco && la.estado === "normal" && !la.arrastada) {
var pa = C(), qa = ja.getBoundingClientRect ? ja.getBoundingClientRect() : null;
if (k(qa, pa)) { var ra = i(qa.width, pa, 0); if (ra) { F(la, ra); ja.style.maxHeight = ra.hMax + "px"; } }
}
if (ka.titulo) la.titulo = String(ka.titulo);
var sa = ja.firstElementChild && ja.firstElementChild.classList && ja.firstElementChild.classList.contains("jn-barra") ? ja.firstElementChild : null;
if (!sa) {
var ta = p.createElement("div");
ta.innerHTML = '<div class="jn-barra" data-jn-barra><span class="jn-titulo">' + u(la.titulo) + "</span>" + O(false) + "</div>";
sa = ta.firstChild; ja.insertBefore(sa, ja.firstChild);
N(la, sa, ja); P(la, sa); L(la);
}
if (la.estado !== "min") D(la);
return ja;
}
function fa() { z(); return q.map(function (ja) { return { tipo: ja.tipo, titulo: ja.titulo, estado: ja.estado, modal: !!ja.modal, id: ja.el.id || "" }; }); }
function ga(ja) { z(); for (var ka = 0; ka < q.length; ka++) { var la = q[ka]; if (la.el === ja || la.tipo === ja || (ja && la.el.id === ja)) return la; } return null; }
function ha(ja) { return function (ka) { var la = ka && ka.el ? ka : ga(ka); return la ? ja(la) : false; }; }
var ia = {
abrir: Q, adotar: ea, decorarModal: V, aoLocalizar: ba, abertas: fa,
minimizar: ha(function (ja) { return ja.modal ? T(ja) : I(ja); }), restaurar: ha(function (ja) { return ja.modal ? U(ja) : J(ja); }),
modal: function () { z(); for (var ja = q.length - 1; ja >= 0; ja--) if (q[ja].modal) return q[ja]; return null; },
modalVisivel: function () { return !!(p && p.getElementById("modal-bg")); }, maximizar: ha(K), fechar: ha(M), destacar: ha(aa),
_limitar: f, _posInicial: g, _posNoPalco: i, _foraDoPalco: k, _alturaAte: j, _yDoPadrao: h, _chave: l, _lerEstado: m, _gravarEstado: n, _estadoAoAbrir: o
};
a.JanelasFlut = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
