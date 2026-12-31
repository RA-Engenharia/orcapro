/*RA:bea50691d9d9976306d176aef8ae0cac:5fd70e78d36374ac84df1644a9cc64d3*/
(function (a) {
"use strict";
var b = { bim: "bim" };
var c = { bim: "o BIM" };
var d = {};
var e = {};
var f = {};
function g() { return a.document; }
function h(p) {
var q = g(), r = [];
var s = n.pacotes && n.pacotes[p];
if (s && s.length) return s.map(function (y) { return { src: String(y.src), modulo: !!y.modulo }; });
if (!q || !q.querySelectorAll) return r;
var t = q.querySelectorAll('template[data-grupo="' + p + '"]');
for (var u = 0; u < t.length; u++) {
var v = t[u].content || t[u];
var w = v.querySelectorAll ? v.querySelectorAll("script[src]") : [];
for (var x = 0; x < w.length; x++) {
r.push({ src: w[x].getAttribute("src"), modulo: String(w[x].getAttribute("type") || "").toLowerCase() === "module" });
}
}
return r;
}
function i(p) {
return new Promise(function (q, r) {
var s = g(), t = s.createElement("script");
if (p.modulo) t.type = "module";
else t.async = false;
t.onload = function () { e[p.src] = true; q(p.src); };
t.onerror = function () { if (p.modulo) f[p.src] = (f[p.src] || 0) + 1; r(new Error(p.src)); };
var u = p.modulo ? (f[p.src] || 0) : 0;
t.src = u ? p.src + (p.src.indexOf("?") > -1 ? "&" : "?") + "tentativa=" + u : p.src;
(s.head || s.body || s.documentElement).appendChild(t);
});
}
function j(p) {
try {
var q = g(), r = q.createElement("link");
r.rel = "modulepreload"; r.href = p;
(q.head || q.documentElement).appendChild(r);
} catch (s) {}
}
var k = { bim: ["css/fontes-bim.css"] };
function l(p) {
var q = k[p]; if (!q) return;
try {
var r = g();
q.forEach(function (s) {
if (r.querySelector('link[data-folha-grupo="' + s + '"]')) return;
var t = r.createElement("link");
t.rel = "stylesheet"; t.href = s; t.setAttribute("data-folha-grupo", s);
(r.head || r.documentElement).appendChild(t);
});
} catch (s) {}
}
function m(p) {
var q = d[p], r = g();
if (!q || !r || !r.getElementById) return;
var s = r.getElementById("carregar-prog-" + p);
if (s) { s.max = q.total || 1; s.value = q.feitos || 0; }
}
var n = {
TELAS: b,
pacotes: null,
temGrupo: function (p) { return h(p).length > 0; },
pronto: function (p) {
if (d[p] && d[p].pronto) return true;
return !this.temGrupo(p);
},
faltaPara: function (p) {
var q = b[String(p || "")];
return !!q && !this.pronto(q);
},
grupo: function (p) {
var q = d[p];
if (q && q.promessa && !q.erro) return q.promessa;
var r = h(p);
q = d[p] = { promessa: null, pronto: false, erro: null, total: r.length, feitos: 0, ms: 0 };
l(p);
if (!r.length) { q.pronto = true; q.promessa = Promise.resolve({ ms: 0, arquivos: 0 }); return q.promessa; }
var s = a.AutoUpdate;
var t = false, u = null, v = null, w = null;
try { if (s && s.aoCancelarAplicacao) v = s.aoCancelarAplicacao(function (E) { u = String(E || ""); if (w) w(); }); } catch (E) {}
try { t = !!(s && s.antesDoGrupo && s.antesDoGrupo(p)); } catch (E) {}
if (t) {
q.promessa = new Promise(function (E, F) {
var G = false;
w = function () {
if (G) return; G = true;
q.erro = ["(não troquei de versão agora: " + u + ")"]; F(new Error("troca de versão cancelada"));
};
if (u !== null) { w(); return; }
setTimeout(function () { if (G) return; G = true; try { if (s && s.cancelarAviso) s.cancelarAviso(v); } catch (H) {} q.erro = ["(a troca para a versão nova não terminou)"]; F(new Error("recarga para a versão nova")); }, 20000);
});
return q.promessa;
}
try { if (s && s.cancelarAviso) s.cancelarAviso(v); } catch (E) {}
var x = Date.now();
var y = r.filter(function (E) { return !E.modulo; });
var z = r.filter(function (E) { return E.modulo; });
q.feitos = r.filter(function (E) { return e[E.src]; }).length;
z.forEach(function (E) { if (!e[E.src]) j(E.src); });
var A = [];
var B = g();
var C = (B && B.readyState === "loading" && B.addEventListener)
? new Promise(function (E) { B.addEventListener("DOMContentLoaded", function () { E(); }); })
: Promise.resolve();
function D(E) {
if (e[E.src]) return Promise.resolve();
return i(E).then(function () { q.feitos++; m(p); },
function (F) { A.push(F.message); });
}
q.promessa = C
.then(function () { return Promise.all(y.map(D)); })
.then(function () { return Promise.all(z.map(D)); })
.then(function () {
q.ms = Date.now() - x;
if (A.length) {
q.erro = A;
throw new Error("Não carregou: " + A.join(", "));
}
q.pronto = true;
return { ms: q.ms, arquivos: r.length };
});
return q.promessa;
},
info: function (p) {
var q = d[p] || {};
return { pronto: this.pronto(p), total: q.total || h(p).length, feitos: q.feitos || 0, ms: q.ms || 0, erro: q.erro ? q.erro.slice() : null };
},
telaEsperando: function (p) {
var q = b[p], r = this, s = d[q];
var t = s && s.erro;
if (!t && !(s && s.agendado)) {
if (!s) { this.grupo(q); s = d[q]; }
s.agendado = true;
s.promessa.then(function () {
s.agendado = false;
r._redesenhar(p);
}, function () {
s.agendado = false;
r._redesenhar(p);
});
}
var u = c[q] || q;
if (t) {
return '<div class="card carregar-grupo" data-carregar-view="' + o(p) + '" role="alert" style="max-width:560px;margin:40px auto;text-align:center;padding:28px">'
+ '<p style="font-size:15px;margin:0 0 6px"><b>Não foi possível abrir ' + o(u) + '.</b></p>'
+ '<p class="muted" style="margin:0 0 4px">Faltou baixar: <code>' + o(s.erro.join(", ")) + '</code>.</p>'
+ '<p class="muted" style="margin:0 0 16px">Confira a conexão (ou se o OrçaPRO está aberto no computador) e tente de novo.</p>'
+ '<button class="btn primary" type="button" data-carregar-repetir="' + o(p) + '">Tentar de novo</button> '
+ '<button class="btn ghost" type="button" data-view="dashboard">Ir para o Painel</button></div>';
}
var v = (s && s.feitos) || 0, w = (s && s.total) || 1;
return '<div class="card carregar-grupo" data-carregar-view="' + o(p) + '" role="status" aria-live="polite" style="max-width:420px;margin:40px auto;text-align:center;padding:28px">'
+ '<p style="font-size:15px;margin:0 0 10px"><b>Abrindo ' + o(u) + '…</b></p>'
+ '<progress id="carregar-prog-' + o(q) + '" max="' + w + '" value="' + v + '" style="width:100%"></progress>'
+ '<p class="muted" style="margin:10px 0 0;font-size:12.5px">Na primeira vez da sessão o módulo é baixado; depois abre na hora.</p></div>';
},
_redesenhar: function (p) {
var q = a.App, r = g();
try {
var s = r && r.querySelector && r.querySelector('[data-carregar-view="' + p + '"]');
if (q && s && q.tela !== "login" && q.render) q.render();
} catch (t) { try { console.error("[carregar] redesenho de " + p + ":", t); } catch (u) {} }
},
repetir: function (p) {
var q = b[p];
if (d[q]) { d[q].erro = null; d[q].promessa = null; d[q].agendado = false; }
this.grupo(q);
this._redesenhar(p);
},
comEspera: function (p, q) {
var r = g(), s = null;
if (!this.pronto(p) && r && r.body) {
s = r.createElement("div");
s.id = "carregar-espera";
s.setAttribute("role", "status");
s.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;"
+ "background:#0b1a2b;color:#dbe8f5;font-family:Inter,system-ui,sans-serif;font-size:15px;padding:24px;text-align:center";
s.textContent = q || "Carregando…";
r.body.appendChild(s);
}
return this.grupo(p).then(function (t) {
if (s && s.parentNode) s.parentNode.removeChild(s);
return t;
}, function (t) {
if (s && s.parentNode) s.parentNode.removeChild(s);
throw t;
});
},
_ligarCliques: function () {
var p = g(), q = this;
if (!p || !p.addEventListener || this._ligado) return;
this._ligado = true;
p.addEventListener("click", function (r) {
var s = r.target && r.target.closest ? r.target.closest("[data-carregar-repetir]") : null;
if (s) { r.preventDefault(); q.repetir(s.getAttribute("data-carregar-repetir")); }
});
},
quantos: function () { return Object.keys(e).length; },
_zerar: function () { d = {}; e = {}; f = {}; }
};
function o(p) {
return String(p == null ? "" : p).replace(/[&<>"']/g, function (q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[q]; });
}
n._ligarCliques();
a.Carregar = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
