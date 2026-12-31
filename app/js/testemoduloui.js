/*RA:99f363f9cc2add736e14ff9439ecab14:c844f10511337a515563534d10004154*/
(function (a) {
"use strict";
var b = 60000;
function c() { return a.TesteModulo || null; }
function d(l) { return String(l == null ? "" : l).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
function e(l) { return Math.ceil(Math.max(0, l) / b) + " min"; }
function f(l, m, n) { try { if (a.UI && UI.toast) UI.toast(l, m || "info", n); } catch (o) {} }
function g() {
try { if (a.document.documentElement.getAttribute("data-origem") === "play") return true; } catch (l) {}
try { return a.localStorage.getItem("orcapro:origem") === "play"; } catch (l) { return false; }
}
var h = {
_usuario: function () {
var l = a.Auth, m = null;
try { m = l && l.usuario ? l.usuario() : null; } catch (n) { m = null; }
return String((m && (m.usuarioId || m.email)) || "dono").toLowerCase();
},
_eid: function () { try { return a.Auth && Auth.empresaId ? Auth.empresaId() : "default"; } catch (l) { return "default"; } },
ler: function () {
var l = a.Store; if (!l || !l.lerPrefs) return false;
try { var m = l.lerPrefs(this._eid()) || {}, n = m.testeModulos || {}, o = n.soComprados ? n.soComprados[this._usuario()] : null; return o === true || !!(o && o.v === true); } catch (p) { return false; }
},
gravar: function (l) {
var m = a.Store; if (!m || !m.lerPrefs || !m.salvarPrefs) return false;
var n = this._eid(), o = this._usuario();
try {
var p = m.lerPrefs(n) || {};
p.testeModulos = p.testeModulos || {}; p.testeModulos.soComprados = p.testeModulos.soComprados || {};
p.testeModulos.soComprados[o] = { v: !!l, em: Date.now() };
m.salvarPrefs(n, p);
} catch (r) { return false; }
var q = c();
try { if (q) { q._registrar("preferencia", "", { soComprados: !!l }); q.redesenhar(); } } catch (r) {}
return true;
}
};
a.TesteModuloPref = h;
var i = {
Pref: h,
rotulo: function (l, m) {
if (!l || !m) return "";
if (m.estado === "teste") return "Teste: " + e(m.restanteMs);
if (m.estado === "vencido") return "Teste encerrado · comprar";
if (m.estado === "pausado") return "Teste pausado · sem internet";
return "";
},
_doSelo: function () {
var l = c(); if (!l) return "";
var m = l.status(); if (!m.regime) return "";
var n = l.ativos();
for (var o = 0; o < n.length; o++) {
var p = m.mods[n[o]];
if (p && (p.estado === "teste" || p.estado === "vencido" || p.estado === "pausado")) return n[o];
}
return "";
},
_css: function () {
var l = a.document; if (!l || l.getElementById("teste-modulo-css")) return;
var m = l.createElement("style"); m.id = "teste-modulo-css";
m.textContent = "#teste-modulo-selo{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:9500;padding:3px 10px;border-radius:99px;border:1px solid #d97706;background:rgba(255,251,235,.96);color:#92400e;font:600 11.5px/1.4 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12);white-space:nowrap}"
+ "#teste-modulo-selo[data-estado=vencido]{border-color:#b91c1c;background:#fef2f2;color:#991b1b}"
+ "#teste-modulo-selo[data-estado=pausado]{border-color:#64748b;background:#f8fafc;color:#334155}"
+ "#teste-modulo-selo:focus-visible{outline:2px solid #2563eb;outline-offset:2px}"
+ "body.bim-app #teste-modulo-selo{bottom:36px}"
+ ".teste-faixa{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 12px;padding:10px 14px;border:1px solid #fca5a5;background:#fef2f2;color:#7f1d1d;border-radius:10px;font-size:13.5px}"
+ ".teste-faixa .btn{margin-left:auto}"
+ "@media print{"
+ "html[data-teste-marca] body::before{content:'VERSÃO DE TESTE — OrçaPRO (teste de 1 hora do módulo)';position:fixed;top:0;left:0;right:0;z-index:2147483647;text-align:center;font:700 9pt Arial,sans-serif;color:#b91c1c;background:#fff;border-bottom:1px solid #b91c1c;padding:2px 0}"
+ "html[data-teste-marca] body::after{content:'VERSÃO DE TESTE';position:fixed;top:42%;left:0;right:0;z-index:2147483647;text-align:center;font:700 64pt Arial,sans-serif;color:rgba(185,28,28,.14);transform:rotate(-28deg);pointer-events:none}"
+ "html[data-teste-bloqueio] body>*{display:none!important}"
+ "html[data-teste-bloqueio] body::before{content:'Teste encerrado: este entregável sai depois da compra do módulo. O seu trabalho continua salvo no OrçaPRO.';display:block;padding:40px;font:600 14pt Arial,sans-serif;color:#7f1d1d}"
+ "#teste-modulo-selo{display:none!important}}";
(l.head || l.documentElement).appendChild(m);
},
pintar: function () {
var l = a.document, m = c(); if (!l || !l.body || !m) return null;
this._css();
var n = this._doSelo(), o = n ? m.info(n) : null, p = this.rotulo(n, o);
var q = l.getElementById("teste-modulo-selo");
try {
if (m.marcaAtiva()) l.documentElement.setAttribute("data-teste-marca", "1"); else l.documentElement.removeAttribute("data-teste-marca");
if (m.guardaGravacao()) l.documentElement.setAttribute("data-teste-bloqueio", "1"); else l.documentElement.removeAttribute("data-teste-bloqueio");
} catch (r) {}
if (!p) { if (q) q.remove(); return null; }
if (!q) {
q = l.createElement("button"); q.type = "button"; q.id = "teste-modulo-selo";
q.onclick = function () { i.oferta(q.getAttribute("data-teste-selo") || "", null, { forcar: true }); };
l.body.appendChild(q);
}
q.textContent = p;
q.setAttribute("data-teste-selo", n);
q.setAttribute("data-estado", o.estado);
q.title = m.nome(n) + " — teste de " + (o.limiteMs / b) + " minutos de uso (conta só enquanto você usa). Clique para ver a oferta.";
return q;
},
aoEvento: function (l) {
var m = c(); if (!m || !l) return;
var n = m.nome(l.modulo);
if (l.tipo === "inicio") f("Começou o teste de 1 hora de " + n + ". O relógio só anda enquanto você usa o módulo.", "info", 7000);
else if (l.tipo === "aviso") f("Teste de " + n + ": falta" + (l.min === 1 ? " 1 minuto" : "m " + l.min + " minutos") + ". O que você fizer continua salvo.", "aviso", 9000);
else if (l.tipo === "fim") {
try { m.redesenhar(); } catch (o) {}
this.oferta(l.modulo, "O teste de 1 hora de " + n + " terminou. O que você fez continua salvo e visível; para editar e exportar, compre o módulo.");
}
},
faixa: function (l) {
var m = c(); if (!m) return "";
var n = m.moduloDaView(l), o = n ? m.estado(n) : "";
if (o !== "vencido" && o !== "pausado") return "";
var p = o === "pausado" ? "O teste de <b>" + d(m.nome(n)) + "</b> está pausado: o OrçaPRO não conseguiu confirmar o tempo de uso com o servidor. Conecte à internet e ele continua de onde parou."
: "O teste de 1 hora de <b>" + d(m.nome(n)) + "</b> terminou. O que você fez continua aqui, só para consulta: editar e exportar voltam com a compra.";
return '<div class="teste-faixa" data-teste-faixa="' + d(n) + '" role="status"><span>' + p + "</span>"
+ (o === "vencido" ? '<button class="btn primary sm" data-teste-acao="oferta" data-mod="' + d(n) + '">Ver a oferta</button>'
+ '<button class="btn ghost sm" data-teste-acao="so-comprados">Não mostrar mais os módulos que não comprei</button>' : "")
+ "</div>";
},
conteudo: function (l, m, n) {
var o = c(); n = n || {};
var p = o ? o.modulo(l) : null, q = o ? o.info(l) : null;
var r = p ? p.nome : String(l || ""), s = [];
var t = q ? q.estado : "";
var u = m || (t === "teste" ? "Você está testando <b>" + d(r) + "</b>: restam <b>" + e(q.restanteMs) + "</b> de uso (o relógio só anda enquanto você usa o módulo). Durante o teste tudo funciona; o que você exportar sai com a marca \"Versão de teste\"."
: t === "pausado" ? "O teste de <b>" + d(r) + "</b> está pausado: o OrçaPRO não fala com o servidor há algumas horas. Conecte à internet e ele continua de onde parou."
: "O teste de 1 hora de <b>" + d(r) + "</b> terminou. O que você fez continua salvo e visível; para editar e exportar, compre o módulo.");
s.push("<p data-teste-oferta=\"" + d(l) + "\">" + (m ? d(m) : u) + "</p>");
if (p && p.oque) s.push("<p class=\"muted\" style=\"margin-top:8px\">" + d(p.oque) + "</p>");
if (j(n.planos).length && !g()) {
s.push("<ul style=\"margin:8px 0 0 18px\">" + n.planos.map(function (v) {
if (v.parcelasMax > 1 && a.Modela && Modela.textoPlano) return "<li>" + d(Modela.textoPlano(v)) + "</li>";
return "<li><b>" + d(v.nome) + "</b> — R$ " + d(k(v.valor)) + " " + d(v.periodo || "") + "</li>";
}).join("") + "</ul>");
}
if (n.semVenda) s.push("<p class=\"muted\" style=\"margin-top:8px\">A venda deste módulo abre em breve. Para usar agora, fale com a RA Engenharia.</p>");
if (g()) s.push("<p class=\"muted\" style=\"margin-top:10px\">Este aplicativo não faz contratações. O que for liberado para a sua conta aparece aqui sozinho.</p>");
s.push("<p style=\"margin-top:12px;font-size:12.5px\"><a href=\"#\" data-teste-acao=\"so-comprados\">Não mostrar mais os módulos que não comprei</a> <span class=\"muted\">(volta em Configurações › Licença)</span></p>");
return { titulo: r, html: s.join(""), url: g() ? "" : (n.url || ""), zap: g() ? "" : (n.zap || "") };
},
_srv: function () { return (a.CONFIG && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : ""; },
_chave: function () { try { return a.Licenca && Licenca.chave ? Licenca.chave() : ""; } catch (l) { return ""; } },
_compra: function (l, m) {
var n = c(), o = n ? n.modulo(l) : null, p = this._srv(), q = this, r = n ? n._estado() : {};
var s = (r && r.cfg) || {}, t = String(s.whatsapp || "").replace(/\D/g, "");
var u = t ? "https://wa.me/" + t + "?text=" + encodeURIComponent("Olá! Testei o módulo " + (o ? o.nome : l) + " no OrçaPRO e quero liberar na minha licença.") : "";
if (!o) { m({ zap: u }); return; }
if (o.tipo === "plano") {
var v = s.compra && s.compra[l] ? String(s.compra[l]) : "";
m({ url: v && /^\/[A-Za-z0-9_\-\/?=&.#]*$/.test(v) && p ? p + v : "", zap: u });
return;
}
if (!p || typeof a.fetch === "undefined") { m({ zap: u }); return; }
var w = o.tipo === "disciplina" ? o.disciplina : o.extra, x = q._chave();
try {
a.fetch(p + "/api/modela/oferta", { cache: "no-store" }).then(function (y) { return y.json(); }).then(function (y) {
var z = (y && y.planos) || {}, A = new RegExp("^modela_" + w + "_");
var B = Object.keys(z).filter(function (C) { return A.test(C); }).map(function (C) { var D = z[C]; return { id: C, nome: D.nome, valor: D.valor, periodo: D.periodo, parcelasMax: D.parcelasMax, valorAVista: D.valorAVista }; });
if (!B.length) { m({ semVenda: true, zap: u }); return; }
m({ planos: B, url: p + "/modelagem?plano=" + encodeURIComponent(B[0].id) + (x ? "#lic=" + encodeURIComponent(x) : ""), zap: u });
}, function () { m({ zap: u }); });
} catch (y) { m({ zap: u }); }
},
oferta: function (l, m, n) {
var o = this;
if (!l) return false;
var p = false; try { p = !!(a.document && a.document.getElementById("modal-bg")); } catch (r) {}
if (p && !(n && n.forcar)) {
var q = c();
f((m || ("O teste de 1 hora de " + (q ? q.nome(l) : l) + " terminou.")) + " Nada foi gravado. A oferta está no selo do canto da tela.", "erro", 10000);
try { this.pintar(); } catch (r) {}
return false;
}
this._compra(l, function (r) {
var s = o.conteudo(l, m, r);
var t = [{ texto: "Agora não", classe: "ghost", onClick: function () { try { UI.fecharModal(); } catch (u) {} } }];
if (s.zap) t.push({ texto: "Falar com a RA", classe: "ghost", onClick: function () { try { a.open(s.zap, "_blank", "noopener"); } catch (u) {} } });
if (s.url) t.push({ texto: "Comprar", classe: "primary", onClick: function () {
try { a.open(s.url, "_blank", "noopener"); } catch (v) {}
try { var u = c(); if (u) u._registrar("oferta-comprar", l, null); } catch (v) {}
try { UI.fecharModal(); } catch (v) {}
} });
try { if (a.UI && UI.modal) UI.modal(s.titulo, s.html, t); } catch (u) {}
});
return true;
},
cartaoLicenca: function () {
var l = c(); if (!l) return "";
var m = l.status(), n = h.ler();
if (!m.regime && !n) return "";
var o = l.MODULOS.filter(function (p) { var q = m.mods[p.id]; return q && (q.estado === "teste" || q.estado === "vencido" || q.estado === "pausado"); })
.map(function (p) {
var q = m.mods[p.id];
return "<li>" + d(p.nome) + " — " + (q.estado === "teste" ? (q.usadoMs > 0 ? "em teste: restam " + e(q.restanteMs) : "teste de " + (q.limiteMs / b) + " min disponível") : q.estado === "pausado" ? "teste pausado (sem internet)" : "teste encerrado") + "</li>";
}).join("");
return '<div class="card" style="margin-top:8px" data-teste-cartao="1"><b>Módulos para testar</b>'
+ '<p class="muted" style="margin:4px 0 6px;font-size:13px">Cada módulo que não está na sua licença pode ser usado por 1 hora de uso ativo. Vencida a hora, o que você fez continua salvo e o módulo pede a compra.</p>'
+ (o ? '<ul style="margin:0 0 8px 18px;font-size:13px">' + o + "</ul>" : "")
+ '<label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-teste-acao="pref"' + (n ? " checked" : "") + "> Mostrar só o que comprei (esconde os módulos que não estão na licença)</label></div>";
},
_ligado: false,
ligar: function () {
if (this._ligado || !a.document) return;
this._ligado = true;
var l = this;
a.document.addEventListener("click", function (m) {
var n = m.target && m.target.closest ? m.target.closest("[data-teste-acao]") : null;
if (!n || n.tagName === "INPUT") return;
var o = n.getAttribute("data-teste-acao");
if (o === "oferta") { m.preventDefault(); l.oferta(n.getAttribute("data-mod") || "", null, { forcar: true }); }
else if (o === "so-comprados") {
m.preventDefault();
try { UI.fecharModal(); } catch (p) {}
h.gravar(true);
f("Pronto: aparece só o que você comprou. Para mostrar de novo, Configurações › Licença › \"Mostrar só o que comprei\".", "ok", 9000);
}
}, true);
a.document.addEventListener("change", function (m) {
var n = m.target; if (!n || !n.getAttribute || n.getAttribute("data-teste-acao") !== "pref") return;
h.gravar(!!n.checked);
f(n.checked ? "Só o que você comprou fica à vista." : "Os módulos para testar voltaram ao menu.", "ok");
}, true);
try { a.addEventListener("beforeprint", function () { l.pintar(); }); } catch (m) {}
try { a.addEventListener("orcapro:teste-modulo", function () { l.pintar(); }); } catch (m) {}
}
};
function j(l) { return Object.prototype.toString.call(l) === "[object Array]" ? l : []; }
function k(l) { var m = Number(l) || 0; try { return m.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); } catch (n) { return m.toFixed(2); } }
a.TesteModuloUI = i;
try { if (typeof window !== "undefined" && a.document) { if (a.document.readyState === "loading") a.document.addEventListener("DOMContentLoaded", function () { i.ligar(); }); else i.ligar(); } } catch (l) {}
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
