/*RA:268d21523fdec5f5fa80f46e2944b4ed:de0dd66b825671fbd4f494e746561693*/
(function (a) {
"use strict";
var b = "data/acervo-indice.json", c = "text/x-nativbim-acervo", d = 60;
var e = { RA: "Modelo RA — desenhado pela RA Engenharia com as medidas da ficha pública do fabricante; uso livre no NativBIM." };
var f = { indice: null, carregando: null, busca: "", cat: "", mostrar: d, aberta: null, el: null, obs: null };
function g(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[u]; }); }
function h(t) { return String(t || "").toLowerCase().normalize ? String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : String(t || "").toLowerCase(); }
function i(t) { return String(Math.round(t * 100)); }
function j(t, u) { try { if (a.UI && a.UI.toast) a.UI.toast(t, u || "info"); } catch (v) {} }
var k = {
filtrar: function (t, u, v) {
var w = h(u).split(/\s+/).filter(Boolean);
return (t || []).filter(function (x) {
if (v && x.c !== v) return false;
if (!w.length) return true;
var y = h([x.n, x.s, x.f, x.e].join(" "));
return w.every(function (z) { return y.indexOf(z) >= 0; });
});
},
dadoArrasto: function (t) { return JSON.stringify({ id: t.id, famId: t.p && t.p.famId, tipoId: t.p && t.p.tipoId, tipo: t.p && t.p.tipo }); },
linkOk: function (t) { return typeof t === "string" && /^https?:\/\/[^\s"'<>]+$/i.test(t); },
doIndice: function (t, u) {
if (!t) return null;
for (var v = 0; v < (u || []).length; v++) { var w = u[v]; if (w.id === t.id && w.p && w.p.famId === t.famId && String(w.p.tipoId) === t.tipoId) return t; }
return null;
},
lerArrasto: function (t) {
var u; try { u = JSON.parse(t); } catch (v) { return null; }
if (!u || u.tipo !== "familia" || !u.famId) return null;
return { id: String(u.id || ""), famId: String(u.famId), tipoId: u.tipoId == null ? "" : String(u.tipoId) };
},
medidas: function (t) { return t.d ? i(t.d[0]) + " × " + i(t.d[1]) + " × " + i(t.d[2]) + " cm" : ""; },
licenca: function (t) { return e[t.l] || ("Licença: " + (t.l || "não informada")); },
TIPO_ARRASTO: c
};
function l() {
if (f.indice) return Promise.resolve(f.indice);
if (f.carregando) return f.carregando;
f.carregando = fetch(b, { cache: "no-cache" }).then(function (t) {
if (!t.ok) throw new Error("HTTP " + t.status);
return t.json();
}).then(function (t) {
if (!t || t.formato !== 1 || !Array.isArray(t.pecas)) throw new Error("índice em formato desconhecido");
f.indice = t; return t;
}).catch(function (t) { f.carregando = null; throw t; });
return f.carregando;
}
function m() {
var t = a.BIM;
try { if (t && t.familiasDefinir && a.FamiliaUI) t.familiasDefinir(a.FamiliaUI.biblioteca({ registro: true }), { seMudou: true }); } catch (u) {}
}
function n(t) {
var u = a.BIM; if (!u || !u.editarArmar) { j("Abra o BIM para colocar a peça.", "aviso"); return; }
if (!t.p || t.p.tipo !== "familia") { j("Esta peça ainda não pode ser colocada nesta versão.", "aviso"); return; }
m();
if (u.editarArmarFamilia) u.editarArmarFamilia(t.p.famId, t.p.tipoId); else u.editarArmar("familia", { famId: t.p.famId, tipoId: t.p.tipoId });
try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Colocar \"" + t.n + "\" — " + (t.h === "parede" ? "clique numa parede criada aqui (o vão abre sozinho)." : "clique no modelo; barra de espaço gira 90°.") + " Esc encerra."); } catch (v) {}
}
function o(t) {
var u = a.FamiliasMob; if (!u || !u.miniatura || !t.p) return "";
try { return u.miniatura(t.p.famId, t.p.tipoId) || ""; } catch (v) { return ""; }
}
var p = ".acv{position:fixed;top:150px;right:8px;bottom:36px;width:360px;max-width:calc(100vw - 16px);z-index:60;display:flex;flex-direction:column;" +
"background:var(--rv-painel-bg,#fff);color:var(--rv-painel-tx,#1d2330);border:1px solid var(--rv-linha-forte,#c9ced6);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.18);font-size:13px}" +
".acv-top{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--rv-linha,#e3e6ea)}.acv-top b{flex:1;font-size:14px}" +
".acv-x{border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer;color:inherit;min-width:32px;min-height:32px;border-radius:6px}.acv-x:hover{background:var(--rv-hover,#eef1f5)}" +
".acv-busca{margin:10px 12px 6px;padding:8px 10px;border:1px solid var(--rv-linha-forte,#c9ced6);border-radius:8px;background:transparent;color:inherit;font-size:13px}" +
".acv.acv .acv-busca.acv-busca.acv-busca{height:36px;min-height:0;padding:0 10px;border-radius:8px;font-size:13px;flex:none}" +
".acv-chips{display:flex;flex-wrap:wrap;gap:4px;padding:0 12px 8px}.acv-chip{border:1px solid var(--rv-linha,#e3e6ea);background:transparent;color:inherit;border-radius:14px;padding:4px 9px;font-size:12px;cursor:pointer}" +
".acv-chip.on{border-color:var(--rv-ativo-borda,#2c6bd6);background:var(--rv-hover,#eef1f5);font-weight:600}" +
".acv-nota{padding:0 12px 6px;font-size:12px;opacity:.75}.acv-lista{flex:1;overflow:auto;padding:4px 8px 10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}" +
".acv-card{border:1px solid var(--rv-linha,#e3e6ea);border-radius:8px;padding:6px;cursor:grab;display:flex;flex-direction:column;gap:4px;background:transparent;color:inherit;text-align:left;font:inherit}" +
".acv-card:hover,.acv-card:focus-visible{border-color:var(--rv-ativo-borda,#2c6bd6);outline:none}.acv-card.on{grid-column:1 / -1;cursor:default}" +
".acv-mini{height:112px;display:flex;align-items:center;justify-content:center;background:var(--rv-hover,#f3f5f8);border-radius:6px;overflow:hidden}.acv-mini img{width:100%;height:100%;object-fit:cover}" +
".acv-mini span{font-size:11px;opacity:.6;padding:4px;text-align:center}.acv-n{font-size:12px;line-height:1.25;max-height:3.75em;overflow:hidden}.acv-d{font-size:11px;opacity:.7}" +
".acv-ficha{font-size:12px;line-height:1.45;display:flex;flex-direction:column;gap:3px}.acv-ficha a{color:var(--rv-ativo-borda,#2c6bd6)}" +
".acv-bt{margin-top:4px;padding:7px 10px;border-radius:7px;border:1px solid var(--rv-arquivo-bg,#1463c6);background:var(--rv-arquivo-bg,#1463c6);color:#fff;cursor:pointer;font-weight:600;min-height:32px}" +
".acv-mais{grid-column:1 / -1;padding:8px;border:1px dashed var(--rv-linha-forte,#c9ced6);border-radius:8px;background:transparent;color:inherit;cursor:pointer}" +
"@media (max-width:600px){.acv{top:auto;height:62vh;left:8px;right:8px;width:auto}}";
function q() {
if (f.el && document.body.contains(f.el)) return f.el;
if (!document.getElementById("acv-css")) { var t = document.createElement("style"); t.id = "acv-css"; t.textContent = p; document.head.appendChild(t); }
var u = document.createElement("section"); u.className = "acv"; u.setAttribute("role", "dialog"); u.setAttribute("aria-label", "NativBIM Acervo");
u.innerHTML = '<div class="acv-top"><b>NativBIM Acervo</b><button type="button" class="acv-x" data-acv="fechar" aria-label="Fechar o Acervo" title="Fechar (Esc)">×</button></div>' +
'<input type="search" class="acv-busca" data-acv="busca" placeholder="Buscar: poltrona, mesa redonda, Tok&amp;Stok, escandinavo…" aria-label="Buscar no Acervo">' +
'<div class="acv-chips" data-acv="chips"></div><div class="acv-nota" data-acv="nota">Carregando o índice…</div><div class="acv-lista" data-acv="lista"></div>';
(document.querySelector(".bim-revit") || document.body).appendChild(u); f.el = u;
u.querySelector('[data-acv="fechar"]').onclick = function () { s.fechar(); };
u.addEventListener("keydown", function (x) { if (x.key === "Escape") { x.stopPropagation(); s.fechar(); } });
var v = u.querySelector('[data-acv="busca"]'), w = null;
v.oninput = function () { clearTimeout(w); w = setTimeout(function () { f.busca = v.value; f.mostrar = d; f.aberta = null; r(); }, 150); };
return u;
}
function r() {
var t = f.el, u = f.indice; if (!t || !u) return;
var v = t.querySelector('[data-acv="chips"]'), w = t.querySelector('[data-acv="lista"]'), x = t.querySelector('[data-acv="nota"]');
v.innerHTML = '<button type="button" class="acv-chip' + (f.cat ? "" : " on") + '" data-acv-cat="">Tudo (' + u.pecas.length + ")</button>" +
u.categorias.map(function (F) { return '<button type="button" class="acv-chip' + (f.cat === F.id ? " on" : "") + '" data-acv-cat="' + g(F.id) + '">' + g(F.nome) + " (" + F.n + ")</button>"; }).join("");
[].forEach.call(v.querySelectorAll("[data-acv-cat]"), function (F) { F.onclick = function () { f.cat = F.getAttribute("data-acv-cat"); f.mostrar = d; f.aberta = null; r(); }; });
var y = k.filtrar(u.pecas, f.busca, f.cat), z = y.slice(0, f.mostrar);
x.textContent = y.length ? y.length + " peça(s) · arraste para o modelo, ou clique para ver a ficha e colocar" : "Nenhuma peça com essa busca.";
w.innerHTML = z.map(function (F, G) {
var H = f.aberta === F.id;
return '<div class="acv-card' + (H ? " on" : "") + '" draggable="true" tabindex="0" role="button" aria-expanded="' + H + '" data-acv-i="' + G + '" title="' + g(F.n) + '">' +
'<div class="acv-mini" data-acv-mini="' + G + '"><span>' + g(F.s) + "</span></div>" +
'<div class="acv-n">' + g(F.n) + "</div>" + (F.d && !/\d\s*cm\s*$/.test(F.n) ? '<div class="acv-d">' + g(k.medidas(F)) + "</div>" : "") +
(H ? '<div class="acv-ficha">' + (F.f ? "<div>Referência: <b>" + g(F.f) + "</b>" + (k.linkOk(F.u) ? ' — <a href="' + g(F.u) + '" target="_blank" rel="noopener noreferrer">ficha do fabricante</a>' : "") + "</div>" : "") +
(F.e ? "<div>Estilo: " + g(F.e) + "</div>" : "") + (F.h === "parede" ? "<div>Vai numa parede criada no NativBIM (o vão abre sozinho).</div>" : "") +
"<div>" + g(k.licenca(F)) + '</div><button type="button" class="acv-bt" data-acv-colocar="' + G + '">Colocar no modelo</button></div>' : "") + "</div>";
}).join("") + (y.length > z.length ? '<button type="button" class="acv-mais" data-acv="mais">Mostrar mais (' + (y.length - z.length) + ")</button>" : "");
var A = w.querySelector('[data-acv="mais"]'); if (A) A.onclick = function () { f.mostrar += d * 2; r(); };
[].forEach.call(w.querySelectorAll("[data-acv-i]"), function (F) {
var G = z[+F.getAttribute("data-acv-i")];
F.ondragstart = function (H) {
m();
try { H.dataTransfer.setData(c, k.dadoArrasto(G)); H.dataTransfer.setData("text/plain", G.n); H.dataTransfer.effectAllowed = "copy"; } catch (I) {}
};
F.onclick = function (H) { if (H.target.closest && H.target.closest("a,[data-acv-colocar]")) return; f.aberta = f.aberta === G.id ? null : G.id; r(); };
F.onkeydown = function (H) { if (H.key === "Enter" || H.key === " ") { H.preventDefault(); F.onclick(H); } };
});
[].forEach.call(w.querySelectorAll("[data-acv-colocar]"), function (F) { F.onclick = function (G) { G.stopPropagation(); n(z[+F.getAttribute("data-acv-colocar")]); }; });
if (f.obs) f.obs.disconnect();
var B = function (F, G) { if (!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(G)) return false; var H = document.createElement("img"); H.alt = ""; H.src = G; if (/^data:image\/png/.test(G)) H.style.objectFit = "contain"; F.textContent = ""; F.appendChild(H); return true; };
var C = function (F) { var G = z[+F.getAttribute("data-acv-mini")]; B(F, G ? o(G) : ""); };
var D = w.querySelectorAll("[data-acv-mini]"), E = a.RetratoPeca;
if (f.vit) { f.vit.parar(); f.vit = null; }
if (E && E.vitrine && E.disponivel()) {
m();
f.vit = E.vitrine(w, { itens: D, foto: function (F, G) { var H = z[+F.getAttribute("data-acv-mini")], I = H && H.p || {}; return E.pedir(I.famId, I.tipoId, E.medida("cartao", ""), G); },
por: function (F, G) { if (!B(F, G)) C(F); } });
return;
}
if (a.IntersectionObserver) {
f.obs = new IntersectionObserver(function (F) { F.forEach(function (G) { if (G.isIntersecting) { f.obs.unobserve(G.target); C(G.target); } }); }, { root: w, rootMargin: "120px" });
[].forEach.call(D, function (F) { f.obs.observe(F); });
} else [].forEach.call(D, C);
}
var s = {
abrir: function () {
q(); f.el.style.display = "";
l().then(function () { r(); var t = f.el.querySelector('[data-acv="busca"]'); if (t) t.focus(); })
.catch(function (t) { var u = f.el.querySelector('[data-acv="nota"]'); if (u) u.textContent = "Não consegui baixar o índice do Acervo (" + (t && t.message || t) + "). Confira a conexão e abra de novo."; });
return true;
},
fechar: function () { if (f.el) f.el.style.display = "none"; if (f.obs) f.obs.disconnect(); if (f.vit) { f.vit.parar(); f.vit = null; } },
aberto: function () { return !!(f.el && f.el.style.display !== "none" && document.body.contains(f.el)); },
alternar: function () { return this.aberto() ? (this.fechar(), false) : this.abrir(); },
pecaDoArrasto: function (t) { return k.doIndice(k.lerArrasto(t), f.indice && f.indice.pecas); },
_A: k, _estado: function () { return f; }
};
a.AcervoUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : globalThis);
