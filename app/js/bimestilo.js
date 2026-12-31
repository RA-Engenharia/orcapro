/*RA:f600fbd0af83b34aeb59fe4462c4500e:2b3235ade0992f4a01b2f1d6068ba08b*/
(function (a) {
"use strict";
var b = "orcapro:bim:materiais-obra:";
var c = [
{ id: "linha", nome: "Linha oculta", dica: "Preto e branco: faces brancas e as arestas — para ler a forma." },
{ id: "sombreado", nome: "Sombreado", dica: "A cor de cada material, com luz." },
{ id: "textura", nome: "Textura", dica: "A textura do material (tijolo, madeira, telha…) com luz simples." },
{ id: "realista", nome: "Realista", dica: "Textura com relevo, brilho e sombra. Usa mais a placa de vídeo." }
];
function d() { try { return document.documentElement.getAttribute("data-visual") === "nova"; } catch (k) { return false; } }
function e() { return a.BimTextura || null; }
function f() { return a.BIM || null; }
function g(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function h(k) { try { if (a.BimShell && BimShell.status) BimShell.status(k); } catch (l) {} }
function i(k) { for (var l = 0; l < c.length; l++) if (c[l].id === k) return c[l].nome; return "Sombreado"; }
var j = {
MODOS: c,
_cache: { chave: null, trocas: {} },
previa: d,
obraKey: function () { try { return String((a.Gestao && a.Gestao._bimSel) || "geral"); } catch (k) { return "geral"; } },
chave: function () { return b + this.obraKey(); },
trocasAtuais: function () {
if (this._fixas) return this._fixas;
var k = this.chave();
if (this._cache.chave !== k) {
var l = {};
try { l = JSON.parse(localStorage.getItem(k) || "{}"); } catch (m) { l = {}; }
this._cache = { chave: k, trocas: e() ? e().limparTrocas(l) : {} };
}
return this._cache.trocas;
},
fixarTrocas: function (k) {
if (k == null) { this._fixas = null; return 0; }
this._fixas = e() ? e().limparTrocas(k) : {};
var l = 0; try { l = (f() && f().estiloRedecidir) ? f().estiloRedecidir() : 0; } catch (m) { l = 0; }
return Object.keys(this._fixas).length;
},
trocar: function (k, l) {
var m = e();
if (!m) return { ok: false, motivo: "O motor de texturas não carregou." };
var n = m.chaveMaterial(k);
if (!n) return { ok: false, motivo: "O material não tem nome." };
if (l && l !== "#cor" && l !== "#vidro" && !m.existe(l)) return { ok: false, motivo: "Essa textura não está na biblioteca." };
var o = this.trocasAtuais(), p = {};
Object.keys(o).forEach(function (r) { p[r] = o[r]; });
if (l) p[n] = l; else delete p[n];
try { localStorage.setItem(this.chave(), JSON.stringify(p)); }
catch (r) { return { ok: false, motivo: "Não consegui gravar neste aparelho (armazenamento cheio)." }; }
this._cache = { chave: this.chave(), trocas: p };
var q = 0;
try { q = (f() && f().estiloRedecidir) ? f().estiloRedecidir() : 0; } catch (r) { q = 0; }
return { ok: true, pecas: q };
},
estado: function () { try { return (f() && f().estiloVisualEstado) ? f().estiloVisualEstado() : null; } catch (k) { return null; } },
rotulo: function () { var k = this.estado(); return i(k ? k.modo : "sombreado"); },
escolher: function (k) {
var l = f();
if (!l || !l.estiloVisual) return Promise.resolve(null);
var m = i(k);
h(k === "realista" || k === "textura" ? "Estilo " + m + ": carregando as texturas…" : "Estilo " + m + ".");
return l.estiloVisual(k).then(function (n) {
if (!n) return n;
var o = n.texturas || {};
if (n.modo === "linha") h("Linha oculta — " + Math.round(n.arestas.segmentos).toLocaleString("pt-BR") + " arestas" + (n.arestas.pulados ? " (" + n.arestas.pulados + " peça(s) densa(s) sem contorno)" : "") + ".");
else if (n.modo === "textura" || n.modo === "realista") {
h(m + " — " + (o.vestidos || 0) + " material(is) com textura" + (o.erros && o.erros.length ? "; não carregou: " + o.erros.join(", ") : "") +
(n.modo === "realista" && !n.sombras ? " (sem sombra: modelo pesado demais)" : "") + ".");
} else h("Sombreado — a cor de cada material.");
return n;
});
},
_fecharMenu: function () {
var k = document.querySelector(".rv-menu-estilo");
if (k && k.parentNode) k.parentNode.removeChild(k);
},
menu: function (k) {
if (!d()) return false;
var l = this;
this._fecharMenu();
var m = (this.estado() || {}).modo || "sombreado";
var n = false;
try { n = !!(f() && f().estiloDesenhoAtivo && f().estiloDesenhoAtivo()); } catch (w) {}
var o = document.createElement("div");
o.className = "rv-menu-doc rv-menu-estilo";
o.setAttribute("role", "menu");
o.setAttribute("aria-label", "Estilo visual");
var p = '<div class="rv-me-tit">Estilo visual</div>';
c.forEach(function (w) {
var x = w.id === m && !n;
p += '<button type="button" role="menuitemradio" aria-checked="' + (x ? "true" : "false") + '" data-estilo="' + w.id + '">' +
'<span class="rv-me-amostra" data-amostra="' + w.id + '"></span><span class="rv-me-txt"><b>' + g(w.nome) + "</b><small>" + g(w.dica) + "</small></span></button>";
});
p += '<div class="rv-me-sep"></div><button type="button" role="menuitemcheckbox" aria-checked="' + (n ? "true" : "false") + '" data-estilo="desenho">' +
'<span class="rv-me-amostra" data-amostra="desenho"></span><span class="rv-me-txt"><b>Desenho (massa cinza)</b><small>O da planta: tudo cinza com arestas, sem as cores.</small></span></button>';
o.innerHTML = p;
document.body.appendChild(o);
var q = k && k.getBoundingClientRect ? k.getBoundingClientRect() : { left: 80, bottom: 80, top: 80 };
var r = o.getBoundingClientRect(), s = a.innerWidth || 1200, t = a.innerHeight || 800;
var u = q.bottom + 4; if (u + r.height > t - 6) u = Math.max(6, q.top - r.height - 4);
o.style.left = Math.max(6, Math.min(q.left, s - r.width - 6)) + "px";
o.style.top = u + "px";
Array.prototype.forEach.call(o.querySelectorAll("button[data-estilo]"), function (w) {
w.onclick = function () {
var x = w.getAttribute("data-estilo");
l._fecharMenu();
if (x === "desenho") { try { f().estiloDesenho(!n); } catch (y) {} h(n ? "Desenho (massa cinza) desligado." : "Desenho: massa cinza com arestas, como na planta."); return; }
l.escolher(x);
};
});
var v = o.querySelector('button[aria-checked="true"]') || o.querySelector("button");
try { if (v) v.focus(); } catch (w) {}
o.addEventListener("keydown", function (w) {
if (w.key === "Escape") { w.preventDefault(); l._fecharMenu(); try { if (k) k.focus(); } catch (z) {} return; }
if (w.key === "ArrowDown" || w.key === "ArrowUp") {
w.preventDefault();
var x = Array.prototype.slice.call(o.querySelectorAll("button")), y = x.indexOf(document.activeElement);
y = (y + (w.key === "ArrowDown" ? 1 : -1) + x.length) % x.length; x[y].focus();
}
});
setTimeout(function () {
document.addEventListener("pointerdown", function w(x) {
if (!o.contains(x.target)) { l._fecharMenu(); document.removeEventListener("pointerdown", w, true); }
}, true);
}, 0);
return true;
},
secaoProps: function (k) {
if (!d() || !k || !k.uid) return [];
var l = f(), m = e();
if (!l || !l.materialDaPeca || !m) return [];
var n = null;
try { n = l.materialDaPeca(k.uid); } catch (t) { n = null; }
if (!n) return [];
var o = this;
var p = n.fonte === "troca" ? " (trocada nesta obra)" : (n.fonte === "propriedade" ? " (do IFC)" : (n.termo ? ' (pelo nome: "' + n.termo + '")' : ""));
var q = [{ id: "mat-tex", rotulo: "Textura", leitura: true, valor: n.nomeTextura ? n.nomeTextura + p : "só a cor do material" }];
if (!n.materiais.length) q.push({ id: "mat-sem", rotulo: "Material", leitura: true, valor: "a peça não traz material" });
var r = [{ id: "", rotulo: "Automático (pelo nome)" }];
m.catalogo().forEach(function (t) { t.itens.forEach(function (u) { r.push({ id: u.slug, rotulo: u.nome, grupo: t.nome }); }); });
n.materiais.slice(0, 6).forEach(function (t, u) {
q.push({ id: "mat-troca-" + u, rotulo: t.nome, tipo: "lista", opcoes: r, valor: t.troca || "",
aoMudar: function (v) {
var w = o.trocar(t.nome, v);
if (!w.ok) { try { if (a.UI && UI.toast) UI.toast(w.motivo, "erro"); } catch (x) {} return; }
h(v ? "Textura de \"" + t.nome + "\" nesta obra: " + m.nomeDe(v) + " (" + w.pecas + " peça(s) refeita(s))." : "\"" + t.nome + "\" volta ao automático (" + w.pecas + " peça(s)).");
} });
});
var s = this.estado();
if (s && s.modo !== "textura" && s.modo !== "realista") {
q.push({ id: "mat-ver", rotulo: "Ver no 3D", tipo: "botao", rotuloBotao: "Estilo Textura", fn: function () { o.escolher("textura"); } });
}
return [{ nome: "Material e textura", params: q }];
}
};
try {
a.addEventListener("bim:estilo", function () {
var k = j.rotulo();
Array.prototype.forEach.call(document.querySelectorAll("[data-rv-estilo] span"), function (l) { l.textContent = k; });
});
} catch (k) {}
a.BimEstilo = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
