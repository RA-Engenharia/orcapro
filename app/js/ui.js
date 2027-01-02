/*RA:6e80986ae2c93907ad45d74d81c93ddc:d608e3fbb03b980471f57e9bacf9a9f6*/
(function (a) {
"use strict";
function b() {
if (typeof Modulo !== "undefined") return Modulo;
if (a && a.Modulo) return a.Modulo;
if (typeof require === "function") { try { return require("./modulo.js"); } catch (e) {} }
throw new Error("js/modulo.js (kit do padrão de tela) não carregou");
}
var c = {
el: function (e) { return document.getElementById(e); },
_rotuloHtml: function (e) {
var f = String(e == null ? "" : e);
if (typeof Icones === "undefined" || f.indexOf('class="ic-svg"') < 0) return Util.esc(f);
var g = /<svg class="ic-svg" data-ic="([A-Za-z0-9_-]+)"[^>]*width="(\d+)"[^>]*>[\s\S]*?<\/svg>/g;
var h = "", i = 0, j;
while ((j = g.exec(f)) !== null) {
h += Util.esc(f.slice(i, j.index));
h += (Icones.tem(j[1]) ? Icones.get(j[1], Number(j[2]) || 15) : "");
i = j.index + j[0].length;
}
return h + Util.esc(f.slice(i));
},
_rotulo: function (e, f) {
var g = String(f == null ? "" : f);
if (typeof Icones === "undefined" || g.indexOf('class="ic-svg"') < 0) { e.textContent = g; return; }
e.innerHTML = this._rotuloHtml(g);
},
_docAlvo: function () {
try {
var e = window.__bimPop;
if (e && !e.closed && e.document && e.document.hasFocus && e.document.hasFocus() && e.document.body) return e.document;
} catch (f) {}
return document;
},
toast: function (e, f, g) {
var h = this._docAlvo();
var i = h === document ? this.el("toasts") : h.getElementById("toasts");
if (!i) i = this.el("toasts");
try { if (i && i.classList) i.classList.toggle("sobre-modal", !!h.getElementById("modal-bg")); } catch (l) {}
var j = document.createElement("div");
j.className = "toast " + (f || "");
this._rotulo(j, e);
i.appendChild(j);
try { this._silenciar(i); this._registrarMensagem(j, f); } catch (l) {}
try { this._avisoNoLogin(j.textContent, f); } catch (l) {}
var k = (typeof g === "number" && g > 0) ? g : 2600;
try {
if (this._bimNaTela() && !this.mensagensNaTela()) {
if (this._recadoForte(f, j.textContent, h)) {
j.classList.add("toast-forte");
if (i && i.classList) i.classList.add("tem-forte");
setTimeout(function () { try { if (i && !i.querySelector(".toast-forte")) i.classList.remove("tem-forte"); } catch (l) {} }, k + 400);
if (/(^|\s)(erro|aviso|warn)(\s|$)/.test(String(f || ""))) a.BimShell.aviso(String(j.textContent || ""), f, g);
} else {
if (i && i.classList) i.classList.add("silencioso");
a.BimShell.aviso(String(j.textContent || ""), f, g);
}
}
} catch (l) {}
setTimeout(function () { j.style.opacity = "0"; setTimeout(function () { j.remove(); }, 250); }, k);
},
_avisoNoLogin: function (e, f) {
var g = document.getElementById("lg-form"), h = g && g.querySelector('[data-acao="entrar"]');
if (!h) return false;
var i = /(^|\s)(erro|aviso)(\s|$)/.test(String(f || ""));
if (!i && !/(senha|licen[cç]a)/i.test(String(e || ""))) return false;
var j = document.getElementById("lg-aviso");
if (!j) {
j = document.createElement("div"); j.id = "lg-aviso"; j.setAttribute("role", "alert");
h.parentNode.insertBefore(j, h);
g.addEventListener("input", function () { var k = document.getElementById("lg-aviso"); if (k && k.parentNode) k.parentNode.removeChild(k); });
}
j.className = i ? "lg-aviso erro" : "lg-aviso ok";
j.textContent = String(e || "");
return true;
},
_recadoForte: function (e, f, g) {
try { if (g && g.getElementById("modal-bg")) return true; } catch (h) {}
if (/(^|\s)erro(\s|$)/.test(String(e || ""))) return true;
return /(licen[cç]a|teste (gr[aá]tis )?(encerrado|terminou)|n[aã]o (foi |foram )?(salv|grav)|sem salvar|perd(eu|ido|a de)|falha ao salvar|n[aã]o salvou|n[aã]o ficou guardad|ficar guardad|fica guardad)/i.test(String(f || ""));
},
_bimNaTela: function () {
var e = a.BimShell, f = e && e._raiz;
return !!(f && f.isConnected && f.getClientRects().length > 0 && typeof e.aviso === "function" && !this._docAlvoEhPopup());
},
_docAlvoEhPopup: function () { return this._docAlvo() !== document; },
mensagens: [],
_erroNaoVisto: false,
_chaveMsgTela: "orcapro:tela:mensagens:v1",
mensagensNaTela: function (e) {
if (arguments.length) {
try { if (e) window.localStorage.setItem(this._chaveMsgTela, "tela"); else window.localStorage.removeItem(this._chaveMsgTela); } catch (f) {}
try { this._silenciar(document.getElementById("toasts")); } catch (f) {}
return !!e;
}
try { return window.localStorage.getItem(this._chaveMsgTela) === "tela"; } catch (f) { return false; }
},
_silenciar: function (e) {
if (e && e.classList) e.classList.toggle("silencioso", !this.mensagensNaTela());
},
_registrarMensagem: function (e, f) {
var g = /(^|\s)erro(\s|$)/.test(String(f || "")) ? "erro" : (/(^|\s)ok(\s|$)/.test(String(f || "")) ? "ok" : "info");
var h = new Date(), i = function (j) { return (j < 10 ? "0" : "") + j; };
this.mensagens.unshift({ texto: String(e.textContent || ""), tipo: g, hora: i(h.getHours()) + ":" + i(h.getMinutes()) });
if (this.mensagens.length > 50) this.mensagens.length = 50;
if (g === "erro") { this._erroNaoVisto = true; this._pintarPontoErro(); }
try { if (typeof AvisosUI !== "undefined" && AvisosUI.mensagensMudaram) AvisosUI.mensagensMudaram(); } catch (j) {}
},
_pintarPontoErro: function () {
var e = document.querySelector("[data-avisos-abrir]");
if (!e) return;
e.classList.toggle("tem-erro", !!this._erroNaoVisto);
e.setAttribute("aria-label", this._erroNaoVisto ? "Central de avisos — há mensagem de erro não vista" : "Central de avisos");
},
verMensagens: function () { this._erroNaoVisto = false; this._pintarPontoErro(); },
limparMensagens: function () { this.mensagens.length = 0; this._erroNaoVisto = false; this._pintarPontoErro(); },
toastMarca: function () {
var e = this.el("toasts");
return (e && e.children) ? [].slice.call(e.children) : [];
},
toastJuntar: function (e, f, g) {
var h = this.el("toasts");
if (!h || !h.children) return null;
e = e || [];
this._toastChave = this._toastChave || {};
var i = [].slice.call(h.children), j = [], k;
for (k = 0; k < i.length; k++) if (e.indexOf(i[k]) < 0) j.push(i[k]);
var l = this._toastChave[f];
if (l && l.parentNode && j.indexOf(l) < 0) { try { l.parentNode.removeChild(l); } catch (o) {} }
this._toastChave[f] = null;
if (!j.length) return null;
var m = null;
for (k = 0; k < j.length && !m; k++) if (/(^|\s)erro(\s|$)/.test(j[k].className)) m = j[k];
for (k = 0; k < j.length && !m; k++) if (/(^|\s)ok(\s|$)/.test(j[k].className)) m = j[k];
m = m || j[0];
if (j.length > 1) {
var n = [m.textContent];
for (k = 0; k < j.length; k++) {
if (j[k] === m) continue;
n.push(j[k].textContent);
try { j[k].parentNode.removeChild(j[k]); } catch (o) {}
}
m.textContent = n.join(" · ");
}
m.setAttribute("data-toast-chave", String(f));
if (Number(g) > 0) m.style.maxWidth = Number(g) + "px";
this._toastChave[f] = m;
return m;
},
toastSoltar: function (e) {
if (this._toastChave) this._toastChave[e] = null;
},
modal: function (e, f, g, h) {
this.fecharModal();
var i = document.createElement("div");
i.className = "modal-bg"; i.id = "modal-bg";
var j = String(f == null ? "" : f);
var k = j.indexOf("<table") > -1 || j.indexOf("data-modal-largo") > -1;
i.innerHTML =
'<div class="modal' + (k ? " largo" : "") + '"><header><h2>' + this._rotuloHtml(e) + '</h2>' +
'<span style="flex:1"></span><button class="btn ghost sm" data-fechar>' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></header>' +
'<div class="body">' + f + '</div>' +
'<footer id="modal-footer"></footer></div>';
var l = this._docAlvo().body, m = l.querySelector ? l.querySelector(".modal-bg-min") : null;
if (m && m.parentNode === l) l.insertBefore(i, m); else l.appendChild(i);
try { var n = this._docAlvo().getElementById("toasts"); if (n && n.classList) n.classList.add("sobre-modal"); } catch (p) {}
var o = i.querySelector("#modal-footer");
(g || []).forEach(function (p) {
var q = document.createElement("button");
q.className = "btn " + (p.classe || "");
c._rotulo(q, p.texto);
q.onclick = p.onClick;
o.appendChild(q);
});
i._downNoBg = false;
i.addEventListener("mousedown", function (p) { i._downNoBg = (p.target === i); });
i.addEventListener("input", function () { i._tocado = true; });
i.addEventListener("change", function () { i._tocado = true; });
i.addEventListener("click", function (p) {
var q = null;
try { q = p.target.closest ? p.target.closest("[data-fechar]") : null; } catch (t) {}
if (!q) {
var r = p.target;
while (r && r !== i) { if (r.hasAttribute && r.hasAttribute("data-fechar")) { q = r; break; } r = r.parentNode; }
}
var s = !!q || (p.target === i && i._downNoBg);
if (!s) return;
if (i.dataset && i.dataset.semFecharFora === "1") return;
if (c.temTrabalhoNaoSalvo() &&
!window.confirm("Há informações não salvas neste formulário. Fechar e perder o que foi preenchido?")) return;
c.fecharModal();
});
try { if (typeof JanelasFlut !== "undefined" && JanelasFlut.decorarModal) JanelasFlut.decorarModal(i, e, h); } catch (p) {}
return i;
},
_modalDirty: null,
_modalConsulta: false,
modalSujo: function (e) { this._modalDirty = e || null; this._modalConsulta = false; },
modalConsulta: function () { this._modalDirty = null; this._modalConsulta = true; },
modalAnalitico: function (e) {
this.modalConsulta();
var f = e && e.querySelector ? e.querySelector(".modal") : null;
if (f) f.className += " an-modal";
return e;
},
temTrabalhoNaoSalvo: function () {
var e = this.el("modal-bg"); if (!e) return false;
if (this._modalConsulta) return false;
var f = false;
try { f = !!(this._modalDirty && this._modalDirty()); } catch (g) {}
return f || !!e._tocado;
},
fecharModal: function () { this._modalDirty = null; this._modalConsulta = false; var e = this.el("modal-bg"); if (e) e.remove();
try { var f = this._docAlvo().getElementById("toasts"); if (f && f.classList && !this._docAlvo().getElementById("modal-bg")) f.classList.remove("sobre-modal"); } catch (g) {} },
loading: function (e, f) {
this.loadingFim();
if (!document.getElementById("ui-loading-css")) {
var g = document.createElement("style"); g.id = "ui-loading-css";
g.textContent = "@keyframes uiSpin{to{transform:rotate(360deg)}}";
document.head.appendChild(g);
}
var h = document.createElement("div");
h.id = "ui-loading";
h.style.cssText = "position:fixed;inset:0;background:rgba(10,29,57,.5);z-index:9999;display:flex;align-items:center;justify-content:center";
h.innerHTML = '<div style="background:#fff;border-radius:12px;padding:18px 26px;font-weight:600;color:#1e293b;box-shadow:0 18px 50px rgba(0,0,0,.3);display:flex;gap:12px;align-items:center">' +
'<span style="width:18px;height:18px;border:3px solid #cbd5e1;border-top-color:var(--aco,#1463c6);border-radius:50%;display:inline-block;animation:uiSpin .8s linear infinite"></span>' +
Util.esc(e || "Carregando…") + "</div>";
if (f && f.botao) {
h.style.flexDirection = "column"; h.style.gap = "12px";
var i = document.createElement("button");
i.type = "button"; i.id = "ui-loading-botao";
i.style.cssText = "background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 16px;font-weight:600;color:#1e293b;cursor:pointer";
i.textContent = f.botao.rotulo || "Parar";
i.onclick = function () {
i.disabled = true; i.textContent = "Parando…";
try { if (f.botao.aoClicar) f.botao.aoClicar(); } catch (j) { try { console.error("[loading] botão:", j); } catch (k) {} }
};
h.appendChild(i);
} else {
setTimeout(function () {
try {
if (!h.parentNode || h.querySelector("#ui-loading-sair")) return;
var j = document.createElement("button");
j.type = "button"; j.id = "ui-loading-sair";
j.style.cssText = "background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 16px;font-weight:600;color:#1e293b;cursor:pointer";
j.textContent = "Está demorando — fechar este aviso";
j.onclick = function () { if (h.parentNode) h.parentNode.removeChild(h); };
h.style.flexDirection = "column"; h.style.gap = "12px";
h.appendChild(j);
} catch (k) {}
}, this.LOADING_SAIDA_MS || 120000);
}
document.body.appendChild(h);
},
loadingFim: function () { var e = document.getElementById("ui-loading"); if (e) e.remove(); },
_marcaSeq: 0,
marcaOrca: function (e) {
var f = "opm" + (++c._marcaSeq) + "-";
return '<svg class="op-marca" width="' + (e || 34) + '" height="' + (e || 34) + '" viewBox="0 0 512 512" style="flex:none" aria-hidden="true" focusable="false">' +
('<defs><linearGradient id="@x0" gradientUnits="userSpaceOnUse" x1="337.4" y1="116.7" x2="337.4" y2="370.7"><stop offset="0" stop-color="#1d4480"/><stop offset="1" stop-color="#132c52"/></linearGradient><linearGradient id="@x1" gradientUnits="userSpaceOnUse" x1="280.6" y1="88.3" x2="398.0" y2="86.4"><stop offset="0" stop-color="#b4d2ff"/><stop offset="1" stop-color="#95bfff"/></linearGradient><linearGradient id="@x2" gradientUnits="userSpaceOnUse" x1="337.4" y1="116.7" x2="337.4" y2="370.7"><stop offset="0" stop-color="#5699ff"/><stop offset="1" stop-color="#3780f0"/></linearGradient><linearGradient id="@x3" gradientUnits="userSpaceOnUse" x1="254.1" y1="238.8" x2="254.1" y2="412.3"><stop offset="0" stop-color="#0b1e3a"/><stop offset="1" stop-color="#040c1a"/></linearGradient><linearGradient id="@x4" gradientUnits="userSpaceOnUse" x1="197.3" y1="210.4" x2="314.7" y2="208.5"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#d3e1f2"/></linearGradient><linearGradient id="@x5" gradientUnits="userSpaceOnUse" x1="254.1" y1="238.8" x2="254.1" y2="412.3"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6eef8"/></linearGradient><linearGradient id="@x6" gradientUnits="userSpaceOnUse" x1="170.8" y1="356.6" x2="170.8" y2="454.0"><stop offset="0" stop-color="#0b1e3a"/><stop offset="1" stop-color="#040c1a"/></linearGradient><linearGradient id="@x7" gradientUnits="userSpaceOnUse" x1="114.0" y1="328.2" x2="231.4" y2="326.3"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#d3e1f2"/></linearGradient><linearGradient id="@x8" gradientUnits="userSpaceOnUse" x1="170.8" y1="356.6" x2="170.8" y2="454.0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6eef8"/></linearGradient><linearGradient id="@xb" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#1c4c80"/><stop offset="1" stop-color="#0a1d39"/></linearGradient></defs><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@xb)"/><rect x="6" y="6" width="500" height="500" rx="112" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="10"/><polygon points="337.4,370.7 337.4,116.7 280.6,88.3 280.6,342.3" fill="url(#@x0)" stroke="url(#@x0)" stroke-width=".6" stroke-linejoin="round"/><polygon points="337.4,116.7 398.0,86.4 341.2,58.0 280.6,88.3" fill="url(#@x1)" stroke="url(#@x1)" stroke-width=".6" stroke-linejoin="round"/><polygon points="337.4,370.7 398.0,340.4 398.0,86.4 337.4,116.7" fill="url(#@x2)" stroke="url(#@x2)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,412.3 254.1,238.8 197.3,210.4 197.3,384.0" fill="url(#@x3)" stroke="url(#@x3)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,238.8 314.7,208.5 257.9,180.1 197.3,210.4" fill="url(#@x4)" stroke="url(#@x4)" stroke-width=".6" stroke-linejoin="round"/><polygon points="254.1,412.3 314.7,382.1 314.7,208.5 254.1,238.8" fill="url(#@x5)" stroke="url(#@x5)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,454.0 170.8,356.6 114.0,328.2 114.0,425.6" fill="url(#@x6)" stroke="url(#@x6)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,356.6 231.4,326.3 174.6,297.9 114.0,328.2" fill="url(#@x7)" stroke="url(#@x7)" stroke-width=".6" stroke-linejoin="round"/><polygon points="170.8,454.0 231.4,423.7 231.4,326.3 170.8,356.6" fill="url(#@x8)" stroke="url(#@x8)" stroke-width=".6" stroke-linejoin="round"/>').replace(/@/g, f) + "</svg>";
},
_temaEscuro: function () { try { return document.documentElement.getAttribute("data-tema") === "dark"; } catch (e) { return false; } },
botaoTemaHtml: function () {
var e = this._temaEscuro();
return '<button class="topo-ic-btn topo-tema" type="button" data-acao="tema-alternar" aria-pressed="' + (e ? "true" : "false") + '" aria-label="Tema escuro" title="' + (e ? "Voltar ao tema claro" : "Usar o tema escuro") + '">' +
(typeof Icones !== "undefined" ? Icones.solo(e ? "lua" : "sol", 18) : (e ? "☾" : "☀")) + "</button>";
},
sincronizarTema: function () {
if (typeof document === "undefined" || !document.querySelectorAll) return;
var e = this._temaEscuro(), f = document.querySelectorAll(".topo-tema");
for (var g = 0; g < f.length; g++) {
f[g].setAttribute("aria-pressed", e ? "true" : "false");
f[g].setAttribute("title", e ? "Voltar ao tema claro" : "Usar o tema escuro");
if (typeof Icones !== "undefined") f[g].innerHTML = Icones.solo(e ? "lua" : "sol", 18);
}
},
renderTopbar: function (e) {
function f() { try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (k) { return false; } }
var g = e.plano || "FREE";
var h = g === "FREE" ? "free" : "";
var i = e.papel !== "usuario";
var j = (e.departamento && typeof Gestao !== "undefined" && Gestao.rot) ? Gestao.rot(Gestao.P.departamento, e.departamento) : (e.departamento || "usuário");
return '' +
'<button class="topbar-burger" data-acao="menu" aria-label="Menu de módulos" title="Módulos">☰</button>' +
'<div class="logo" style="display:flex;align-items:center;gap:10px">' +
((typeof Produto !== "undefined" && Produto.ehCplpro()) ? Produto.seloHtml(34) : c.marcaOrca(34)) +
'<div style="display:flex;flex-direction:column;line-height:1.05">' + CONFIG.marca.logoTexto + '<small>' + CONFIG.marca.slogan + '</small></div>' +
'</div>' +
'<span class="spacer"></span>' +
'<span class="badge-plano ' + h + '">' + ((typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela()) ? "NativBIM" : (CONFIG.planos[g] ? CONFIG.planos[g].nome : g)) + '</span>' +
(function () {
if (f()) return "";
return '<button class="topo-ic-btn topo-instalar" data-acao="instalar-app" aria-label="Instalar o OrçaPRO como aplicativo" title="Instalar o OrçaPRO IA como aplicativo — ícone na tela inicial, tela cheia e abre offline">' +
(typeof Icones !== "undefined" ? Icones.get("baixar", 15) : "") + '<span class="topo-instalar-txt">Instalar app</span></button>';
})() +
'<button class="topo-ic-btn topo-busca" data-busca-abrir aria-haspopup="dialog" aria-label="Buscar obras, orçamentos e documentos (Ctrl+K)" title="Busca universal — pule pra qualquer obra, orçamento ou ação (Ctrl+K)">' + (typeof Icones !== 'undefined' ? Icones.solo('buscar', 17) : '') + '<span class="topo-busca-txt">Buscar obras, orçamentos e documentos</span><span class="topo-kbd">Ctrl+K</span></button>' +
((typeof AutoUpdate !== "undefined" && AutoUpdate.seloHtml) ? AutoUpdate.seloHtml("topo-selo") : "") +
c.botaoTemaHtml() +
(function () {
var k = (typeof AvisosUI !== "undefined") ? AvisosUI.contar() : 0;
return '<button class="topo-ic-btn' + (c._erroNaoVisto ? ' tem-erro' : '') + '" data-avisos-abrir aria-label="' + (c._erroNaoVisto ? 'Central de avisos — há mensagem de erro não vista' : 'Central de avisos') + '" title="Central de avisos — medições a aprovar, tarefas atrasadas, restrições e atrasos do cronograma das obras">' + (typeof Icones !== "undefined" ? Icones.solo("sino", 17) : "") +
(k ? '<span class="aviso-badge">' + (k > 99 ? "99+" : k) + "</span>" : "") + "</button>";
})() +
'<div class="topbar-conta">' +
'<button class="conta-btn" data-acao="conta" aria-label="Conta e configurações" title="Conta e configurações">' +
(function () {
var k = (typeof Empresa !== "undefined" && Empresa.logo) ? Empresa.logo() : "";
if (k) return '<img class="conta-logo" src="' + k + '" alt="">';
return '<span class="conta-ic">' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>';
})() +
'<span class="conta-nome">' + Util.esc(
(typeof Empresa !== "undefined" && Empresa.nomeDoc && Empresa.nomeDoc()) || e.empresa
) + '</span>' +
(function () {
var k = (typeof Empresa !== "undefined" && Empresa.fotoUsuario) ? Empresa.fotoUsuario() : "";
var l = (typeof Auth !== "undefined" && Auth.nome && Auth.nome()) || e.empresa || e.email || "";
if (k) return '<img class="conta-foto" src="' + k + '" alt="" title="' + Util.esc(l) + '">';
var m = (typeof Empresa !== "undefined" && Empresa.iniciais) ? Empresa.iniciais(l) : "?";
return '<span class="conta-foto ini" title="' + Util.esc(l) + '">' + Util.esc(m) + '</span>';
})() +
'<span class="conta-ca">▾</span>' +
'</button>' +
'<div class="conta-drop">' +
'<div class="conta-cab"><b>' + Util.esc(e.empresa) + '</b><span>' + (function () {
var k = (typeof Auth !== "undefined" && Auth.nomePessoal) ? Auth.nomePessoal() : "";
if (i) return Util.esc([k, e.email].filter(Boolean).join(' · '));
return Util.esc(k || e.nome || e.email) + ' · ' + Util.esc(j);
})() + '</span></div>' +
(function () {
if (!i) return "";
var k = (typeof Licenca !== "undefined") ? Licenca.status() : null;
if (!k) return "";
var l, m = false;
if (k.trial && k.ativo) { l = "Teste grátis: " + (k.rotulo || "") + " restantes"; m = (k.restanteMs || 0) < 2 * 86400000; }
else if (k.trial && k.pendente) { l = "Confirme telefone e e-mail para testar"; m = true; }
else if (k.trial) { l = "Teste encerrado (ativar licença)"; m = true; }
else if (k.expirada) { l = "Licença vencida"; m = true; }
else if (k.suspensa) { l = "Licença suspensa (pagamento)"; m = true; }
else if (k.outroDispositivo) { l = "Ativada em outra máquina"; m = true; }
else if (k.revalidar) { l = "Reconecte para validar"; m = true; }
else if (k.diasRestantes != null) { l = "Licença: " + k.diasRestantes + " dias"; m = k.diasRestantes <= 7; }
else l = "Licenciado";
return '<button class="conta-item' + (m ? " alerta" : "") + '" data-acao="licenca"><span>' + (typeof Icones !== 'undefined' ? Icones.get('chave', 15) : '') + '</span>' + Util.esc(l) + '</button>';
})() +
(i ? '<button class="conta-item" data-acao="empresa"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>Dados da empresa</button>' : '') +
(!i && e.editaGestao === true ? '<button class="conta-item" data-acao="gestao-empresa"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ajustes', 15) : '') + '</span>Planejamento e gestão</button>' : '') +
'<button class="conta-item" data-acao="tabelas"><span>' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + '</span>Tabelas de preço</button>' +
(i ? '<button class="conta-item" data-acao="nuvem"><span>' + (typeof Icones !== 'undefined' ? Icones.get('nuvem', 15) : '') + '</span>Nuvem — sincronizar aparelhos</button>' : '') +
(i && typeof LicitacaoFilaUi !== 'undefined' ? '<button class="conta-item" data-acao="fila-certamepro"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + '</span>Fila do CertamePRO</button>' : '') +
(i ? '<button class="conta-item" data-acao="celular"><span>' + (typeof Icones !== 'undefined' ? Icones.get('celular', 15) : '') + '</span>Usar no celular ou tablet</button>' : '') +
(i ? '<button class="conta-item" data-acao="backup"><span>' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + '</span>Backup dos dados</button>' : '') +
(f() ? '' : '<button class="conta-item conta-instalar" data-acao="instalar-app"><span>' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + '</span>Instalar app neste aparelho</button>') +
'<button class="conta-item" data-acao="minha-foto"><span>' + (typeof Icones !== 'undefined' ? Icones.get('pessoa', 15) : '') + '</span>Meu perfil — nome e foto</button>' +
'<button class="conta-item" data-acao="tema"><span>' + (typeof Icones !== 'undefined' ? Icones.get('paleta', 15) : '') + '</span>Tema do aplicativo</button>' +
'<button class="conta-item" data-acao="atualizar"><span>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + '</span>Buscar atualização</button>' +
((typeof PreviewCli !== "undefined" && PreviewCli.disponiveis().length && !PreviewCli.ativo())
? '<div class="conta-sep"></div><button class="conta-item" data-acao="previa-abrir"><span>'
+ (typeof Icones !== 'undefined' ? Icones.get('olho', 15) : '') + '</span>Ver a versão de um cliente</button>'
: '') +
'<div class="conta-sep"></div>' +
'<button class="conta-item sair" data-acao="logout"><span>' + (typeof Icones !== 'undefined' ? Icones.get('porta', 15) : '') + '</span>Sair</button>' +
'<div class="conta-sep"></div>' +
'<div style="padding:4px 12px 6px;font-size:11.5px;color:var(--texto-fraco);text-align:center">' + Util.esc(CONFIG.marca.nomeProduto || "OrçaPRO IA") + ' · <b>v' + Util.esc(CONFIG.versao) + '</b></div>' +
'</div>' +
'</div>';
},
renderAtualizar: function (e) {
if (!e.online) {
return '<div class="vazio card">⚠️ <b>Backend offline.</b><br>O atualizador automático usa o servidor <b>sinapi-fetcher</b> do ERP (porta 3040). ' +
'Ligue o ERP/servidor e tente de novo — ou use <b>' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + ' Tabelas</b> / <b>' + (typeof Icones !== 'undefined' ? Icones.get('importar', 15) : '') + ' Importar base SINAPI</b> para subir o arquivo manualmente.</div>';
}
var f = '<p>Backend <b style="color:var(--verde,#16a34a)">conectado</b> · base atual no app: <b>' + Util.esc(e.atual || "—") + ' / ' + Util.esc(e.uf) + '</b></p>';
if (e.desatualizado) {
f += '<div class="card" style="border-color:var(--amarelo,#f59e0b)">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Competência mais nova disponível na Caixa: <b>' + Util.esc(e.ultimaOficial || e.ultimaCache) + '</b></div>';
} else {
f += '<div class="muted mb">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Sua base está na competência mais recente.</div>';
}
f += '<h3 style="margin:12px 0 6px">Competências prontas no cache</h3>';
if (e.cacheMeses.length) {
f += '<div class="flex" style="flex-wrap:wrap;gap:8px">' + e.cacheMeses.map(function (g) {
return '<button class="btn sm ' + (g === e.atual ? "" : "primary") + '" data-atz-carregar="' + Util.esc(g) + '">' + (g === e.atual ? "✔ " : "⬇ ") + Util.esc(g) + '</button>';
}).join("") + '</div>';
} else { f += '<p class="muted">Nenhuma no cache.</p>'; }
if (e.ultimaOficial && e.cacheMeses.indexOf(e.ultimaOficial) === -1) {
f += '<h3 style="margin:14px 0 6px">Baixar da Caixa</h3>' +
'<button class="btn sm success" data-atz-baixar="' + Util.esc(e.ultimaOficial) + '">' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + ' Baixar ' + Util.esc(e.ultimaOficial) + ' (30–60s)</button>';
}
return f;
},
_basesProntas: function (e, f) {
if (typeof BasesCat === "undefined") return '<p class="muted">Catálogo de bancos indisponível.</p>';
var g = {};
(e || []).forEach(function (m) { g[m.fonte] = m; });
f = f || {};
var h = {
instaladas: g,
sicroUfs: (f.sicroUfs || []).map(function (m) { return { v: m, r: m }; }),
sinapiDesUfs: (f.sinapiDesoneradaUfs || []).map(function (m) { return { v: m, r: m }; })
};
if (typeof BasesCat !== "undefined" && BasesCat.competenciasConhecidas) {
var i = { instaladas: e || [], servidor: f,
disco: (typeof App !== "undefined" && App._basesDisco) || null, espelho: (typeof App !== "undefined" && App._espelhoStatus) || null };
var j = function (m) {
var n = BasesCat.competenciasConhecidas(m, "", i);
return n.length ? [{ v: "", r: "Mais recente" }].concat(n.map(function (o) { return { v: o, r: BasesCat.fmtVersao(o) + " (fixa)" }; })) : [];
};
h.sinapiDesComps = j("SINAPI_DES");
h.sicroComps = j("SICRO");
}
var k = (typeof Icones !== "undefined") ? Icones.get("estoque", 15) : "";
var l = BasesCat.CATALOGO.filter(function (m) {
return !m.principal && !(m.entrega && m.entrega.autoral);
}).map(function (m) {
var n = g[m.id];
var o = BasesCat.avaliar(m, h);
var p = (m.eixos || []).filter(function (s) { return BasesCat.opcoesDoEixo(m, s, h).length > 1; });
var q = p.map(function (s) {
var t = (n && n.sel && n.sel[s.id]) || s.padrao;
return '<select id="tabi-' + Util.esc(m.id) + "-" + Util.esc(s.id) + '" class="btn sm" style="padding:5px;max-width:150px" ' +
'aria-label="' + Util.esc(s.rotulo + " de " + m.nome) + '">' +
BasesCat.opcoesDoEixo(m, s, h).map(function (u) {
return '<option value="' + Util.esc(u.v) + '"' + (String(u.v) === String(t) ? " selected" : "") + ">" + Util.esc(u.r || u.v) + "</option>";
}).join("") + "</select>";
}).join("");
var r = n && n.sel && n.sel.competencia;
return '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 0;border-bottom:1px dashed var(--linha)">' +
'<b style="font-size:12.5px;min-width:92px">' + Util.esc(m.nome) + "</b>" +
'<span class="muted" style="font-size:11.5px;flex:1;min-width:150px">' + Util.esc(m.localRotulo || (n && n.uf) || m.uf) +
" · " + Util.esc(BasesCat.fmtVersao(o.versao) || "—") +
(r ? ' <b data-fixada="' + Util.esc(m.id) + '" title="Competência fixada (licitação): a atualização automática não troca o mês. Para voltar a atualizar, reinstale com Mais recente.">· fixada</b>' : "") +
(m.pesoMb ? " · " + String(m.pesoMb).replace(".", ",") + " MB" : "") + "</span>" +
q +
'<button class="btn sm ' + (n ? "" : "primary") + '" data-instalar="' + Util.esc(m.id) + '">' + k + " " +
(n ? "Reinstalar" : "Instalar") + "</button></div>";
}).join("");
return '<p class="muted" style="font-size:12px;margin:-2px 0 8px">O app tenta primeiro a versão mais nova no servidor da RA e cai no arquivo que veio no pacote se estiver sem internet.</p>' +
'<div style="margin-bottom:6px">' + l + "</div>";
},
_assinaturas: function (e) {
if (typeof BasesCat === "undefined" || !BasesCat.ASSINATURAS || !BasesCat.ASSINATURAS.length) return "";
var f = {};
(e || []).forEach(function (h) { f[String(h.fonte).toUpperCase()] = h; });
var g = BasesCat.ASSINATURAS.map(function (h) {
var i = h.assinatura || {}, j = f[h.id], k = j && j.assinatura;
var l = (i.precos && i.precos.length)
? '<ul class="assin-precos">' + i.precos.map(function (o) { return "<li><b>" + Util.esc(o.produto) + ":</b> " + Util.esc(o.valores) + "</li>"; }).join("") + "</ul>"
: "";
var m = (i.precos && i.precos.length ? "Preço informado, visto em " + Util.esc(i.precoVistoEm) + " (confira no site: pode ter mudado). " : "") + Util.esc(i.precoNota || "");
var n;
if (j) {
n = '<span class="assin-ok">Importada: <b>' + (j.total || 0).toLocaleString("pt-BR") + "</b> itens"
+ (j.competencia ? " · " + Util.esc((BasesCat.fmtVersao(j.competencia)) || j.competencia) : "") + "</span>"
+ ((typeof BasesAssinatura !== "undefined" && k) ? '<small class="assin-origem">' + Util.esc(BasesAssinatura.textoOrigem(k)) + ". Fica só nesta conta.</small>" : "");
} else {
n = '<span class="muted">Ainda não importada nesta conta.</span>';
}
return '<div class="assin-lin" data-assin="' + Util.esc(h.id) + '">' +
'<div class="assin-topo"><span class="pill ' + Util.esc(h.id.toLowerCase()) + '">' + Util.esc(h.nome) + '</span>' +
'<span class="selo-assin">Assinatura do órgão</span>' +
'<small class="muted">' + Util.esc(h.orgao) + "</small></div>" +
'<p class="assin-pede"><b>O que o órgão pede:</b> ' + Util.esc(i.pede || "") + "</p>" +
l + (m ? '<p class="assin-nota">' + m + "</p>" : "") +
'<div class="assin-acoes">' +
'<button class="btn sm ' + (j ? "" : "primary") + '" data-acao="assin-contratar" data-id="' + Util.esc(h.id) + '">Contratar no site</button>' +
'<button class="btn sm ' + (j ? "primary" : "") + '" data-acao="assin-importar" data-id="' + Util.esc(h.id) + '">Importar meu arquivo</button>' +
'<input type="file" id="assin-file-' + Util.esc(h.id) + '" accept=".xlsx,.xls,.csv" style="display:none" aria-label="Arquivo da ' + Util.esc(h.nome) + '">' +
"</div>" + '<div class="assin-status">' + n + "</div></div>";
}).join("");
return '<h3 style="margin:18px 0 6px">Fontes por assinatura do órgão</h3>' +
'<p class="muted" style="font-size:12px;margin:-2px 0 8px">Estas tabelas o órgão só entrega a quem assina. Cada empresa usa a <b>sua</b> assinatura: contrate no site, baixe o arquivo da sua área e importe aqui. O arquivo <b>fica só nesta conta</b> — o OrçaPRO não o envia a servidor nenhum e não o repassa a outra empresa.</p>' +
g;
},
_linhaVarredura: function () {
if (typeof Atualizacao === "undefined" || !Atualizacao.ultimaVarredura) return "";
var e = Atualizacao.ultimaVarredura();
var f = function (l, m) {
return '<div style="font-size:11.5px;padding:7px 10px;border-radius:8px;margin:0 0 10px;' +
'background:var(--surface-2);border-left:3px solid ' + (m || "var(--linha-forte)") + '">' + l + '</div>';
};
if (!e) {
return f('<b>Varredura automática:</b> ainda não rodou nesta máquina. Ela dispara sozinha ' +
'9 segundos depois de abrir o app, <b>uma vez por dia</b> — reabrir no mesmo dia não repete.');
}
var g = Atualizacao.fmtData(e.dia);
try {
var h = new Date().toISOString().slice(0, 10);
if (e.dia === h) g = "hoje";
} catch (l) {}
var i = ['<b>Última varredura:</b> ' + Util.esc(g) +
' · base instalada ' + Util.esc(Atualizacao.fmtComp(e.instalada)) +
(e.uf ? " / " + Util.esc(e.uf) : "")];
if (e.servidor && e.servidor.competencia) {
i.push('servidor OrçaPRO: <b>' + Util.esc(Atualizacao.fmtComp(e.servidor.competencia)) + '</b>' +
(e.servidor.publicadoEm ? " (no ar desde " + Util.esc(Atualizacao.fmtData(e.servidor.publicadoEm)) + ")" : ""));
} else {
i.push('servidor OrçaPRO: <span style="color:#b45309">não respondeu</span>');
}
if (e.espelho && e.espelho.competencia) {
i.push('espelho do app: <b>' + Util.esc(Atualizacao.fmtComp(e.espelho.competencia)) + '</b>' +
(e.espelho.temUf === false ? ' <span style="color:#b45309">(sem esta UF)</span>' : ""));
} else if (e.espelho) {
i.push('espelho do app: <span style="color:#b45309">não respondeu</span>');
}
if (e.fetcher && e.fetcher.online) {
var j = e.fetcher.ultimaOficial || e.fetcher.ultimaCache;
i.push('fetcher local: <b>' + Util.esc(j ? Atualizacao.fmtComp(j) : "—") + '</b>');
} else if (e.fetcher) {
i.push('fetcher local: fora do ar');
}
var k = "var(--linha-forte)";
if (e.basePropria) {
i.push('<span style="color:#b45309">você usa uma base PRÓPRIA importada — a atualização oficial não mexe nela</span>');
k = "#b45309";
} else if (e.aplicou) {
i.push('<b style="color:var(--verde)">aplicou ' + Util.esc(Atualizacao.fmtComp(e.aplicou.de)) + ' → ' +
Util.esc(Atualizacao.fmtComp(e.aplicou.para)) + '</b> (' + (e.aplicou.itens || 0).toLocaleString("pt-BR") + ' itens, via ' +
({ fetcher: "fetcher local", espelho: "espelho do app", servidor: "servidor OrçaPRO" }[e.aplicou.fonte] || e.aplicou.fonte) + ')');
k = "var(--verde)";
if (e.aplicou.insumosEm) {
i.push('<span style="color:#b45309">atenção: o detalhamento de insumos continua na ' +
Util.esc(Atualizacao.fmtComp(e.aplicou.insumosEm)) + ' — o unitário da linha e a soma dos insumos não vão fechar até o analítico alcançar</span>');
k = "#b45309";
}
} else if (e.erro) {
i.push('<span style="color:#b45309">' + Util.esc(e.erro) + '</span>');
k = "#b45309";
} else {
i.push("nada novo — você já está na mais recente que as três fontes conhecem");
}
return f(i.join(" · "), k) + this._avisoAtraso();
},
_avisoAtraso: function () {
if (typeof Atualizacao === "undefined" || !Atualizacao.mesesAtras) return "";
var e = (typeof Sinapi !== "undefined") ? Sinapi.competencia : "";
var f = Atualizacao.mesesAtras(e);
if (f == null) return "";
var g = Atualizacao._normComp(e);
var h = "";
var i = Atualizacao.ultimaVarredura ? Atualizacao.ultimaVarredura() : null;
if (i) {
[i.servidor && i.servidor.competencia,
i.espelho && i.espelho.competencia,
i.fetcher && (i.fetcher.ultimaOficial || i.fetcher.ultimaCache)]
.forEach(function (k) {
k = Atualizacao._normComp(k || "");
if (k && k > h) h = k;
});
}
var j = function (k, l, m) {
return '<div style="font-size:11.5px;padding:8px 10px;border-radius:8px;margin:0 0 10px;' +
'background:' + m + ';border-left:3px solid ' + l + '">' + k + '</div>';
};
if (h && h > g) {
if (i && i.basePropria) {
return j('<b>Você usa uma base SINAPI própria</b> (competência <b>' + Util.esc(Atualizacao.fmtComp(g)) +
'</b>). A oficial já está na <b>' + Util.esc(Atualizacao.fmtComp(h)) + '</b>, mas nunca passa por cima de uma base que você importou. ' +
'Para voltar à oficial: <b>Importar base própria</b> → <b>Voltar para a oficial</b>.',
"#b45309", "rgba(234,88,12,.09)");
}
return j('<b>Existe competência mais nova.</b> Você está na <b>' +
Util.esc(Atualizacao.fmtComp(g)) + '</b> e já saiu a <b>' + Util.esc(Atualizacao.fmtComp(h)) +
'</b>. O app aplica sozinho na próxima abertura' +
(i && i.erro ? ' — a última tentativa falhou: ' + Util.esc(i.erro) : '') + '.',
"#b45309", "rgba(234,88,12,.09)");
}
if (h && h === g) {
if (f < 3) return "";
return j('<b>A coleta da SINAPI parou em algum lugar.</b> A competência instalada é a <b>' +
Util.esc(Atualizacao.fmtComp(g)) + '</b>, e <b>nenhuma das fontes conhece nada mais novo</b> — ' +
'mas ela é de ' + f + ' meses atrás e a SINAPI é publicada mensalmente. ' +
'Isso não significa que você está em dia: significa que ninguém está buscando na CAIXA. ' +
'Orçamento fechado com preço desta idade fica defasado.',
"#dc2626", "rgba(220,38,38,.09)");
}
if (f < 3) return "";
return j('<b>Base possivelmente atrasada.</b> A competência instalada é a <b>' +
Util.esc(Atualizacao.fmtComp(g)) + '</b> — ' + f + ' meses atrás do mês corrente, e a SINAPI é ' +
'publicada mensalmente. A varredura ainda não rodou nesta máquina para dizer se existe algo mais novo; ' +
'ela roda sozinha alguns segundos depois de abrir o app (é preciso estar conectado à internet).',
"#b45309", "rgba(234,88,12,.09)");
},
renderTabelas: function (e) {
var f = (e || []).map(function (p) {
var q = "";
try {
if (p.sel && typeof BasesCat !== "undefined") {
var r = BasesCat.get(p.catId || p.fonte), s = [];
Object.keys(p.sel).forEach(function (v) {
var w = p.sel[v];
if (r) (r.eixos || []).forEach(function (x) {
if (x.id !== v) return;
(x.opcoes || []).forEach(function (y) { if (String(y.v) === String(w)) w = y.r; });
});
if (w) s.push(w);
});
if (s.length) q = '<small style="display:block;opacity:.7">' + Util.esc(s.join(" · ")) + "</small>";
}
} catch (v) {}
var t = (typeof BasesCat !== "undefined" && BasesCat.fmtVersao) ? (BasesCat.fmtVersao(p.competencia) || "—") : (p.competencia || "—");
var u = p.inativaPorUf ? '<small style="display:block;color:#b45309">silenciada: base de ' + Util.esc(p.uf || "?") + ', a atual é outra UF</small>' : "";
return '<tr><td><span class="pill ' + (p.cor || "proprio") + '">' + Util.esc(p.label) + '</span>' + q + '</td>' +
'<td>' + Util.esc(t + " / " + (p.uf || "—")) + '</td>' +
'<td class="num">' + (p.total || 0).toLocaleString("pt-BR") + '</td>' +
'<td><label style="cursor:pointer"><input type="checkbox" data-base-toggle="' + Util.esc(p.fonte) + '"' + (p.ativaUsuario !== false ? " checked" : "") + '> ativa</label>' + u + '</td>' +
'<td class="right">' + (p.fonte === "PROPRIA" ? '<button class="btn sm" data-acao="minhas-composicoes">' + (typeof Icones !== 'undefined' ? Icones.get('checklist', 15) : '') + ' ver itens</button> ' : '') +
(p.fonte !== "SINAPI" ? '<button class="btn sm danger" data-base-remover="' + Util.esc(p.fonte) + '">remover</button>' : '') + '</td></tr>';
}).join("");
var g = (typeof Bases !== "undefined" && Bases.META) ? Object.keys(Bases.META).filter(function (p) { return p !== "SINAPI"; }) : ["SICRO", "SEINFRA", "SETOP", "ORSE", "SUDECAP", "SBC", "PROPRIA"];
var h = g.map(function (p) { var q = (typeof Bases !== "undefined" && Bases.META && Bases.META[p]) || {}; return '<option value="' + p + '">' + Util.esc(q.label || p) + '</option>'; }).join("");
var i = function (p) { return (typeof Icones !== "undefined") ? Icones.get(p, 14) : ""; };
var j = (typeof Atualizacao !== "undefined" && Atualizacao.fmtComp) ? Atualizacao.fmtComp(Sinapi.competencia) : (Sinapi.competencia || "—");
var k = (typeof BasesCat !== "undefined")
? BasesCat.CATALOGO.filter(function (p) { return p.chaveStatus && !p.principal; })
: [];
var l = (typeof Atualizacao !== "undefined" && Atualizacao.ultimaVarreduraExtras) ? Atualizacao.ultimaVarreduraExtras() : null;
var m = function (p) {
var q = l && (l.itens || []).filter(function (t) { return t.id === p; })[0];
if (!q) return "";
var r = (typeof Atualizacao !== "undefined" && Atualizacao.fmtData) ? Atualizacao.fmtData(l.dia) : l.dia;
var s = function (t) { return (typeof Atualizacao !== "undefined" && Atualizacao.fmtComp) ? Atualizacao.fmtComp(t) : t; };
return q.ok
? '<span style="flex-basis:100%;font-size:11.5px;color:var(--verde)">Atualizada sozinha em ' + Util.esc(r) + ': ' + Util.esc(s(q.de)) + ' → ' + Util.esc(s(q.para)) + '.</span>'
: '<span style="flex-basis:100%;font-size:11.5px;color:#b45309">A atualização automática de ' + Util.esc(r) + ' (' + Util.esc(s(q.de)) + ' → ' + Util.esc(s(q.para)) + ') falhou: ' + Util.esc(q.erro || "erro") + '. A base atual foi mantida; o app tenta de novo amanhã.</span>';
};
var n = '<span class="muted" style="margin-left:auto;font-size:11.5px">' + i("ciclo") + 'atualiza sozinha</span>';
var o = '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--linha)">' +
'<span class="pill sinapi">SINAPI</span><span style="font-size:12.5px">competência ativa: <b>' + Util.esc(j) + '</b> · ' + Util.esc(String(Sinapi.uf || "")) + '</span>' +
n +
'<button class="btn sm ghost" data-acao="importar-sinapi" title="Usar uma tabela SINAPI sua (preços negociados). Base própria não é atualizada sozinha.">' + i("importar") + 'Importar base própria</button></div>';
k.forEach(function (p) {
var q = (e || []).filter(function (t) { return String(t.fonte).toUpperCase() === p.id; })[0];
var r = q ? (BasesCat.fmtVersao(q.competencia) || "—") : "";
var s = q && q.sel && q.sel.competencia;
o += '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--linha)">' +
'<span class="pill ' + Util.esc((q && q.cor) || "proprio") + '">' + Util.esc(p.nome) + '</span>' +
'<span style="font-size:12.5px">' + (q ? "competência ativa: <b>" + Util.esc(r) + "</b> · " + Util.esc(q.uf || "") : '<span class="muted">não instalada — instale nos botões ' + (typeof Icones !== 'undefined' ? Icones.get('estoque', 15) : '') + ' abaixo</span>') + '</span>' +
(q ? (s ? '<span class="muted" style="margin-left:auto;font-size:11.5px">competência fixada — não atualiza sozinha</span>' : n) : '') +
(q && !s ? m(p.id) : '') + '</div>';
});
return '<h3 style="margin:0 0 6px;display:flex;align-items:center">' + i("reimportar") + 'Atualização dos bancos de preço</h3>' +
'<p class="muted" style="font-size:12px;margin:0 0 8px">As tabelas se atualizam <b>sozinhas</b>, <b>1× por dia</b>, ao abrir o app: quando sai competência nova da SINAPI (onerada e desonerada), do SICRO, ORSE, DER-ES Edificações (antigo IOPES) ou GOINFRA, o app baixa e aplica sem você clicar em nada. Uma base <b>própria</b> que você importou nunca é substituída.</p>' +
this._linhaVarredura() +
'<div style="margin-bottom:16px">' + o + '</div>' +
'<p class="muted mb">Habilite/priorize bancos de preço. A busca de itens varre todas as bases <b>ativas</b> (badge mostra a origem). A SINAPI continua padrão.</p>' +
'<table class="tbl"><thead><tr><th>Base</th><th>Competência/UF</th><th class="num">Itens</th><th>Status</th><th></th></tr></thead><tbody>' +
(f || '<tr><td colspan="5">—</td></tr>') + '</tbody></table>' +
'<h3 style="margin:18px 0 8px;display:flex;align-items:center">' + i("mais") + 'Criar composição própria</h3>' +
'<p class="muted" style="font-size:12px;margin:-2px 0 8px">Monte a SUA composição (código PROP-XXXX): informações gerais + estrutura de insumos pescada das bases reais, com custo no seu método de cálculo. O <b>agente especialista</b> propõe a estrutura pela referência oficial mais parecida — nada é inventado e tudo passa por um checklist duro antes de gravar.</p>' +
'<button class="btn primary" data-acao="criar-composicao" style="margin-bottom:10px">' + i("escopo") + 'Criar composição própria</button>' +
this._assinaturas(e) +
'<h3 style="margin:18px 0 8px">Importar base extra</h3>' +
'<p class="muted" style="font-size:12px;margin:-2px 0 8px">Carregue a <b>planilha oficial da base do seu estado</b> (EMOP-RJ, CPOS/FDE-SP, ORSE-SE, AGETOP-GO…). O detector reconhece as colunas (código, descrição, unidade, custo) sozinho — nada é inventado.</p>' +
'<div class="row"><div class="field"><label>Fonte</label><select id="tab-fonte">' + h + '</select></div>' +
'<div class="field"><label>UF (opcional)</label><input id="tab-uf" placeholder="MG"></div></div>' +
'<div class="field"><label>Arquivo (planilha oficial: Excel .xlsx/.xls, CSV, ou JSON do fetcher)</label><input type="file" id="tab-file" accept=".xlsx,.xls,.json,.csv,.txt"></div>' +
'<div class="field"><label>ou cole o conteúdo (JSON, ou CSV: Código;Descrição;Custo)</label><textarea id="tab-text" rows="3"></textarea></div>' +
'<h3 style="margin:18px 0 6px">' + (typeof Icones !== 'undefined' ? Icones.get('estoque', 15) : '') + ' Bases prontas (1 clique)</h3>' +
this._basesProntas(e, (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) || null) +
'<h3 style="margin:18px 0 6px">' + (typeof Icones !== 'undefined' ? Icones.get('pasta', 15) : '') + ' Escanear pasta inteira (de uma vez)</h3>' +
'<p class="muted" style="font-size:12px">Pasta DENTRO do projeto do ERP (ex.: <b>mg-01-2026</b> = SICRO-MG). O fetcher parseia TUDO (composições com MO/MAT/EQ + materiais + equipamentos + mão de obra) e organiza no multi-base sozinho.</p>' +
'<div class="row"><div class="field"><label>Pasta</label><input id="scan-pasta" value="mg-01-2026"></div>' +
'<div class="field"><label>UF</label><input id="scan-uf" placeholder="MG (auto)"></div>' +
'<div class="field"><label>Competência</label><input id="scan-mes" placeholder="2026-01 (auto)"></div></div>' +
'<div class="flex" style="align-items:center;gap:12px"><label style="cursor:pointer"><input type="checkbox" id="scan-deson"> com desoneração</label>' +
'<button class="btn sm primary" data-acao="escanear-pasta">' + (typeof Icones !== 'undefined' ? Icones.get('pasta', 15) : '') + ' Escanear e organizar</button></div>' +
'<h3 id="tab-saude-h" style="margin:18px 0 6px">Saúde do armazenamento</h3>' +
'<div id="tab-saude"><p class="muted" style="font-size:12px">Medindo…</p></div>';
},
renderSaudeArmazenamento: function (e, f) {
e = e || {}; var g = e.idb || {};
var h = function (l) { return (typeof Store !== "undefined" && Store.nomeEntidade) ? Store.nomeEntidade(l) : l; };
var i = function (l) {
return (l || []).map(function (m) { return '<li>' + Util.esc(h(m.chave)) + ' — ' + Number(m.kb || 0).toLocaleString("pt-BR") + ' KB</li>'; }).join("");
};
var j = function (l) { return (Math.round(l / 104857.6) / 10).toLocaleString("pt-BR"); };
var k = '<div style="font-size:12.5px;line-height:1.5">';
k += '<p style="margin:0 0 6px"><b>Banco de dados do aparelho</b> (onde ficam orçamentos, obras, diário, BIM…): ' +
(g.ativo ? 'ativo — ' + Number(g.tamanhoKB || 0).toLocaleString("pt-BR") + ' KB em ' + (g.entidades || 0) + ' lista(s).'
: '<b style="color:#b45309">indisponível nesta sessão</b> — os dados continuam no armazenamento local do navegador, que tem limite de cerca de 5 MB.') + '</p>';
if (g.ativo && g.maiores && g.maiores.length) k += '<ul style="margin:0 0 8px 18px;padding:0">' + i(g.maiores) + '</ul>';
if (g.ativo && g.persistente !== null && g.persistente !== undefined) k += '<p style="margin:0 0 6px" class="muted">Proteção contra a limpeza automática do navegador: ' + (g.persistente ? 'ativa.' : 'não concedida pelo navegador — mantenha o 💾 Backup em dia.') + '</p>';
k += '<p style="margin:0 0 6px"><b>Armazenamento local</b> (preferências; limite de cerca de 5 MB): ' + Number(e.usoPct || 0) + '% — ' + Number(e.tamanhoKB || 0).toLocaleString("pt-BR") + ' KB.</p>';
if ((e.usoPct || 0) >= 50 && e.maiores && e.maiores.length) k += '<ul style="margin:0 0 8px 18px;padding:0">' + i(e.maiores) + '</ul>';
k += '<p style="margin:0 0 6px"><b>Espaço que o navegador reserva para o OrçaPRO</b>: ' +
(f ? f.pct + '% usado (' + j(f.usado) + ' de ' + j(f.cota) + ' MB — inclui as bases de preço, as fotos e o cache do 3D).' : 'o navegador não informa.') + '</p>';
if (g.trancadas && g.trancadas.length) k += '<p style="margin:0 0 6px;color:#b45309"><b>Não carregadas</b> (nada foi apagado; feche e abra o OrçaPRO): ' + Util.esc(g.trancadas.map(h).join(", ")) + '</p>';
if (g.pendentes && g.pendentes.length) k += '<p style="margin:0 0 6px;color:#b45309"><b>Ainda não gravadas no banco</b> (valem até fechar o app — faça 💾 Backup): ' + Util.esc(g.pendentes.map(h).join(", ")) + '</p>';
if (g.falhas && g.falhas.length) k += '<p style="margin:0 0 6px" class="muted">Ficaram no armazenamento local nesta abertura: ' + Util.esc(g.falhas.map(function (l) { return h(l.entidade) + " (" + l.motivo + ")"; }).join("; ")) + '</p>';
if (g.sobras && g.sobras.length) k += '<p style="margin:0 0 6px" class="muted">' + g.sobras.length + ' cópia(s) guardada(s) à parte (de uma janela de versão antiga) — o suporte consegue recuperá-las.</p>';
return k + '</div>';
},
renderCenarios: function (e, f) {
var g = Util.fmtNum;
var h = f.map(function (i) {
var j = e * i.bdi / 100, k = e + j;
var l = i.dest ? "2px solid #16a34a" : "1px solid var(--linha,#e2e8f0)";
return '<div style="flex:1;min-width:150px;border:' + l + ';border-radius:12px;padding:14px;text-align:center;background:' + (i.dest ? "#f0fdf4" : "#fff") + '">' +
'<div style="font-weight:800;font-size:15px;color:' + i.cor + '">' + i.nome + (i.dest ? " ★" : "") + '</div>' +
'<div style="font-size:11px;color:var(--mut,#64748b);min-height:30px">' + i.desc + '</div>' +
'<div style="font-size:12px;color:var(--mut,#64748b);margin-top:6px">BDI ' + g(i.bdi, 2) + '%</div>' +
'<div style="font-size:22px;font-weight:900;color:#0f2740;line-height:1.25">R$ ' + g(k, 2) + '</div>' +
'<div style="font-size:11px;color:#16a34a;margin-bottom:10px">margem R$ ' + g(j, 2) + '</div>' +
'<button class="btn sm primary" data-acao="aplicar-cenario" data-bdi="' + i.bdi + '">Aplicar</button>' +
'</div>';
}).join("");
return '<p class="muted mb">Custo direto: <b>R$ ' + g(e, 2) + '</b> (igual nos três). O que muda é o <b>BDI</b> (sua margem) e o preço final:</p>' +
'<div style="display:flex;gap:10px;flex-wrap:wrap">' + h + '</div>' +
'<p class="muted" style="font-size:12px;margin-top:12px"><b>Agressivo</b> = preço menor pra ganhar a obra · <b>Conservador</b> = margem maior pra risco maior. Clique <b>Aplicar</b> pra usar o cenário no orçamento.</p>';
},
renderLicenca: function (e) {
var f = false;
try { f = typeof Produto !== "undefined" && Produto.semTesteGratis(); } catch (i) {}
var g = '<p class="muted mb">Status da sua licença do ' + (f ? 'CPLPRO' : 'OrçaPRO') + '.</p>';
if (f && e.trial) {
g += '<div class="card"><b>Acesso do órgão não liberado neste aparelho</b><br>Cole abaixo a chave de acesso que a RA Engenharia entregou ao órgão. Até lá o app fica só para consulta.</div>';
} else if (e.trial && e.ativo) {
g += '<div class="card"><b>' + (typeof Icones !== 'undefined' ? Icones.get('destravado', 15) : '') + ' Teste grátis — ' + Util.esc(e.rotulo || "") + ' restantes</b><br>Durante o teste você usa <b>TUDO</b>: monta orçamento, salva e exporta (PDF, Excel, proposta, laudo). Ao final dos 7 dias, ative uma licença para continuar — seus orçamentos ficam preservados.</div>';
} else if (e.trial && e.pendente) {
g += '<div class="card"><b>Falta confirmar o seu telefone e o seu e-mail</b><br>O teste de 7 dias começa quando os dois forem confirmados por código. Até lá o app fica só para consulta. Se você já comprou, cole a chave da licença abaixo.</div>';
} else if (e.trial) {
g += '<div class="card"><b>⏰ Seu período de teste terminou</b><br>Seus orçamentos continuam aqui para consulta. ' + ('Ative sua licença') + ' com a chave da compra para voltar a editar e exportar.</div>';
} else if (e.expirada) {
g += '<div class="card"><b style="color:#b91c1c">Licença vencida</b>' + (e.expira ? ' em ' + new Date(e.expira).toLocaleDateString("pt-BR") : '') + '<br>' + Util.esc(e.email || "") + '. Para voltar a salvar e exportar, renove sua licença. A renovação vale nesta mesma chave: depois do pagamento, basta abrir o OrçaPRO com internet. Seus dados continuam onde estão.</div>';
} else if (e.revalidar) {
g += '<div class="card"><b style="color:#b45309">Reconecte à internet</b><br>A licença precisa ser confirmada com o servidor. Abra o OrçaPRO com internet e ela volta sozinha.</div>';
} else if (e.outroDispositivo) {
g += '<div class="card"><b style="color:#b91c1c">Licença de outro computador</b><br>Esta licença foi ativada em outro aparelho. Fale com a RA Engenharia para liberar este.</div>';
} else {
g += '<div class="card"><b style="color:var(--verde,#16a34a)">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Licenciado</b><br>' + Util.esc(e.email || "") + (e.expira && e.expira < Date.UTC(2999, 0, 1) ? ' · válida até ' + new Date(e.expira).toLocaleDateString("pt-BR") : ' · permanente') + '</div>';
if (String(e.tier || "").toLowerCase() === "modela") g += '<div class="card" style="margin-top:8px" data-licenca-modela="1"><b>NativBIM</b>: esta licença abre o <b>BIM com o modelador</b>, nas disciplinas contratadas. Orçamento, cronograma, compras e gestão fazem parte dos planos do OrçaPRO.</div>';
try { if (typeof TesteModuloUI !== "undefined" && TesteModuloUI.cartaoLicenca) g += TesteModuloUI.cartaoLicenca(); } catch (i) {}
var h = Number(e.usuariosMax) || 0;
if (e.tipoLicenca === "equipe") g += '<div class="card" style="margin-top:8px">Licença <b>independente</b>: ' + (h > 0
? 'você e até ' + h + (h === 1 ? ' usuário' : ' usuários') + ' da sua empresa, em até ' + (e.dispositivosMax || 3) + ' aparelhos no total.'
: 'uso individual, em até ' + (e.dispositivosMax || 3) + ' aparelhos, sem criar usuários.') + '</div>';
else if (e.tipoLicenca === "titular" && e.equipe) g += '<div class="card" style="margin-top:8px">Titular com <b>' + e.equipe.max + '</b> vagas de equipe, entre usuários da empresa e licenças independentes (' + (e.equipe.independentes || 0) + ' independente(s) emitida(s)' +
(e.equipe.indepMax != null && e.equipe.indepMax < e.equipe.max ? ', até ' + e.equipe.indepMax + ' pelo contrato' : '') + ')' +
(e.equipe.usuariosPorIndependente ? '. Cada licença independente cadastra ' + e.equipe.usuariosPorIndependente + (e.equipe.usuariosPorIndependente === 1 ? ' usuário' : ' usuários') + ' da própria empresa' : '') + '.</div>';
}
g += '<div id="assin-box"></div>';
g += '<div id="iacart-box"></div>';
g += '<div class="field" style="margin-top:12px"><label>Chave de licença</label><input id="lic-chave" placeholder="cole aqui a chave que você recebeu"></div>';
return g;
},
renderEmpresa: function (e, f) {
function g(h, i, j) { return '<div class="field"><label>' + i + '</label><input id="emp-' + h + '" value="' + Util.esc(j || "") + '"></div>'; }
return '<p class="muted mb">Estes dados aparecem nos documentos (Anexo de Laudo, Proposta).</p>' +
'<div class="row">' + g("nome", "Razão social / Empresa", e.nome) + g("cnpj", "CNPJ", e.cnpj) + '</div>' +
'<div class="row">' + g("responsavel", "Responsável técnico", e.responsavel) + g("titulo", "Título profissional", e.titulo) + '</div>' +
'<div class="row">' + g("crea", "Registro CREA/CAU", e.crea) + g("registroNacional", "Reg. Nacional", e.registroNacional) + '</div>' +
'<div class="row">' + g("cidade", "Cidade / UF", e.cidade) + g("contato", "Contato (tel/e-mail)", e.contato) + '</div>' +
'<div class="field"><label>Endereço (rua, nº, bairro — usado nos documentos)</label><input id="emp-endereco" value="' + Util.esc(e.endereco || "") + '"></div>' +
'<div class="field"><label>Regime tributário</label><select id="emp-regimeTributario">' +
'<option value=""' + (!e.regimeTributario ? " selected" : "") + '>Não informado</option>' +
[["simples", "Simples Nacional"], ["presumido", "Lucro Presumido"], ["real", "Lucro Real"]].map(function (h) {
return '<option value="' + h[0] + '"' + (e.regimeTributario === h[0] ? " selected" : "") + '>' + h[1] + '</option>';
}).join("") + '</select>' +
'<div class="muted" style="font-size:11.5px;margin-top:3px">Não muda nenhum cálculo. Aparece como dica na aba BDI e segue no Excel exportado.</div></div>' +
'<div class="field"><label>Responsável pelo planejamento e gestão</label><input id="emp-gestao" value="' + Util.esc(e.gestao || "") + '" placeholder="Nome de quem responde pelo planejamento e gestão das obras">' +
'<div class="muted" style="font-size:11.5px;margin-top:3px">Aparece nas composições próprias (criadas ou editadas daqui em diante) e nas requisições geradas do orçamento.</div></div>' +
'<h3 style="margin:10px 0 4px;border-top:1px solid var(--linha);padding-top:12px;font-size:13px">Canais de contato (viram links clicáveis na proposta em PDF)</h3>' +
'<div class="row">' + g("telefone", "Telefone (com DDD)", e.telefone) + g("whatsapp", "WhatsApp (só números, com DDD)", e.whatsapp) + '</div>' +
'<div class="row">' + g("email", "E-mail", e.email) + g("site", "Site (https://…)", e.site) + '</div>' +
g("instagram", "Instagram (@usuario)", e.instagram) +
'<div class="field"><label>Logo (PNG/JPG — aparece na capa dos documentos)</label>' +
'<input type="file" id="emp-logo" accept="image/png,image/jpeg,image/jpg,image/webp">' +
'<div id="emp-logo-prev" class="mt">' + (f ? '<img src="' + f + '" style="max-height:72px;border:1px solid var(--linha);border-radius:6px;padding:4px;background:#fff">' : '<span class="muted">Nenhum logo carregado.</span>') + '</div></div>' +
'<h3 style="margin:10px 0 4px;border-top:1px solid var(--linha);padding-top:12px;font-size:13px">Proposta de licitação (opcional)</h3>' +
'<div class="muted" style="font-size:11.5px;margin:0 0 6px">Usados na carta, no rodapé e nas assinaturas do pacote da proposta. O que ficar em branco sai marcado em vermelho no PDF.</div>' +
'<div class="row">' + g("inscricaoMunicipal", "Inscrição municipal", e.inscricaoMunicipal) + g("banco", "Banco (código e nome)", e.banco) + '</div>' +
'<div class="row">' + g("agencia", "Agência", e.agencia) + g("conta", "Conta corrente", e.conta) + '</div>' +
'<div class="row">' + g("socioNome", "Sócio administrador (nome)", e.socioNome) + g("socioCargo", "Cargo do sócio", e.socioCargo) + '</div>' +
'<div class="row">' + g("socioRg", "Identidade do sócio (RG e órgão expedidor)", e.socioRg) + g("socioCpf", "CPF do sócio", e.socioCpf) + '</div>' +
'<div class="row">' + g("rtNome", "Responsável técnico (nome na proposta)", e.rtNome) + g("rtCrea", "CREA do responsável técnico", e.rtCrea) + '</div>' +
'<div class="row">' +
'<div class="field"><label>Timbrado: imagem do topo (logo)</label><input type="file" id="emp-timbradoTopo-arq" accept="image/png,image/jpeg,image/webp">' +
'<div id="emp-timbradoTopo-prev" class="mt">' + (e.timbradoTopo ? '<img src="' + e.timbradoTopo + '" style="max-height:56px;border:1px solid var(--linha);border-radius:6px;padding:3px;background:#fff">' : '<span class="muted">Nenhuma.</span>') + '</div></div>' +
'<div class="field"><label>Timbrado: marca d&#39;água (fundo)</label><input type="file" id="emp-timbradoFundo-arq" accept="image/png,image/jpeg,image/webp">' +
'<div id="emp-timbradoFundo-prev" class="mt">' + (e.timbradoFundo ? '<img src="' + e.timbradoFundo + '" style="max-height:56px;border:1px solid var(--linha);border-radius:6px;padding:3px;background:#fff">' : '<span class="muted">Nenhuma.</span>') + '</div></div>' +
'</div>' +
this._renderEmpresaDocs() + this._renderEmpresaPerfil();
},
_renderEmpresaPerfil: function () {
if (typeof Perfis === "undefined") return "";
if (typeof App !== "undefined" && App._demo) return "";
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) return "";
var e = Perfis.listar();
if (e.length < 2) return "";
var f = Perfis.idAtual();
return '' +
'<div class="card mt" style="padding:12px 14px">' +
'<b>Perfil de implantação</b>' +
'<p class="muted" style="font-size:12px;margin:4px 0 8px">Enxuga o sistema para a operação da sua empresa. ' +
'<b>Nada é apagado</b>: o módulo oculto continua com os dados dele, e voltar para “Completo” devolve tudo.</p>' +
'<div style="display:grid;grid-template-columns:1fr;gap:5px">' +
e.map(function (g) {
return '<label class="opt-linha" style="font-size:12.5px">' +
'<input type="radio" name="emp-perfil" value="' + Util.esc(g.id) + '"' + (g.id === f ? " checked" : "") + ">" +
"<span><b>" + Util.esc(g.nome) + "</b>" +
(g.qtd ? ' <span class="muted">— ' + g.qtd + " módulos</span>" : "") +
'<br><span class="muted" style="font-size:11px">' + Util.esc(g.desc) + "</span></span></label>";
}).join("") + "</div>" +
'<label class="flex" style="gap:8px;align-items:center;margin:8px 0 0"><input type="checkbox" id="emp-perfil-semear"> ' +
'Preencher os parâmetros de fábrica deste perfil <span class="muted" style="font-size:11px">(só o que ainda estiver em branco — nada que você já ajustou é sobrescrito)</span></label>' +
"</div>";
},
_renderEmpresaDocs: function () {
var e = (typeof Empresa !== "undefined" && Empresa.docsCfg) ? Empresa.docsCfg() : { creditos: true, marcaDagua: "empresa", qr: true };
return '' +
'<div class="card mt" style="padding:12px 14px">' +
'<b>Documentos &amp; entregáveis (sua marca)</b>' +
'<p class="muted" style="font-size:12px;margin:4px 0 8px">Todos os documentos saem com a SUA logo e os SEUS dados. Aqui você escolhe o que mais aparece neles.</p>' +
'<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-creditos"' + (e.creditos ? " checked" : "") + '> Mencionar “Gerado pelo OrçaPRO IA” no rodapé dos documentos</label>' +
'<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-qr"' + (e.qr ? " checked" : "") + '> Incluir QR de verificação (Portal do Cliente) nos impressos</label>' +
'<label class="flex" style="gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="emp-doc-base"' + (e.citarBase !== false ? " checked" : "") + '> Citar na proposta a base de preços (SINAPI, SICRO…) e o regime (onerado / desonerado)</label>' +
'<div class="field" style="margin:6px 0 0"><label>Marca d’água das páginas internas (Proposta / Laudo / Relatório)</label>' +
'<select id="emp-doc-wm">' +
'<option value="empresa"' + (e.marcaDagua !== "nenhuma" ? " selected" : "") + '>Nome da minha empresa</option>' +
'<option value="nenhuma"' + (e.marcaDagua === "nenhuma" ? " selected" : "") + '>Nenhuma</option>' +
'</select></div>' +
'</div>';
},
_caixaRecadoLicenca: function () {
var e = (typeof Auth !== "undefined" && Auth._recadoLicenca) ? Auth._recadoLicenca : "";
if (!e) return "";
return '<div class="card" id="lg-recado-lic" role="alert" style="background:#fffbeb;border-color:#fde68a;color:#92400e;margin:0 0 14px">' + Util.esc(e) +
'</div>';
},
mostrarRecadoLicenca: function () {
var e = document.getElementById("login-form"); if (!e) return;
var f = document.getElementById("lg-recado-lic"); if (f && f.parentNode) f.parentNode.removeChild(f);
var g = this._caixaRecadoLicenca(); if (!g) return;
var h = document.createElement("div"); h.innerHTML = g;
e.insertBefore(h.firstChild, e.firstChild);
},
renderLogin: function () {
var e = (typeof Auth !== "undefined" && Auth.listarContas) ? Auth.listarContas() : [];
var f = ""; try { f = localStorage.getItem("orcapro:login-sugerido") || ""; } catch (m) {}
var g = e.length
? '<div class="field"><label>Suas contas neste navegador (clique p/ preencher o e-mail)</label><div class="flex" style="flex-wrap:wrap;gap:6px">' +
e.map(function (m) { return '<button type="button" class="btn sm" data-conta="' + Util.esc(m.email) + '">👤 ' + Util.esc(m.email) + '</button>'; }).join("") +
'</div></div>'
: '';
var h = (typeof Auth !== "undefined" && Auth.recadoSaida) ? Auth.recadoSaida() : "";
var i = h
? '<div class="card" id="lg-recado" role="alert" style="background:#fffbeb;border-color:#fde68a;color:#92400e;margin:0 0 14px">' + Util.esc(h) + '</div>'
: '';
var j = this._caixaRecadoLicenca();
var k = c.marcaOrca(46);
var l = (typeof Produto !== "undefined" && Produto.login) ? Produto.login() : null;
if (l) k = Produto.seloHtml(46);
return '' +
'<div class="login-wrap">' +
'<div class="login-hero' + (l ? ' lh-cplpro' : '') + '"><div class="lh-arte" aria-hidden="true"></div><div class="lh-content">' +
(l
? '<h2 class="lh-h">' + Util.esc(l.chamada) + ' ' + Util.esc(l.destaque) + '</h2>' +
'<ul class="lh-feats">' + l.linhas.map(function (m) { return '<li>' + Util.esc(m) + '</li>'; }).join("") + '</ul>'
: '<h2 class="lh-h">Do modelo 3D ao fim da obra, tudo integrado.</h2>' +
'<ul class="lh-feats">' +
'<li>Você descreve a obra e a IA monta o orçamento</li>' +
'<li>SINAPI, SICRO, SUDECAP e mais, já com BDI (TCU/DNIT)</li>' +
'<li>Cronograma de Gantt e Excel profissional</li>' +
'<li>Proposta comercial e anexo para laudo pericial</li>' +
'</ul>') +
'<div class="lh-trust">' + (typeof Icones !== 'undefined' ? Icones.get('cadeado', 15) : '') + ' ' + (l && l.rodape ? Util.esc(l.rodape.charAt(0).toUpperCase() + l.rodape.slice(1)) : 'Roda no seu PC. Seus orçamentos ficam salvos no dispositivo.') + '</div>' +
'</div></div>' +
'<div class="login-formside"><div class="login-card">' +
'<div class="brand"><div class="lc-logo">' + k + (l ? '<span class="nome">' + Util.esc(l.nome) + '</span>' : '<span class="nome">OrçaPRO<span class="ia">IA</span></span>') + '</div>' +
'<div class="slogan">' + (l ? Util.esc(l.titulo) + '<br><small>' + Util.esc(l.assinatura) + '</small>' : 'Entre ou crie sua conta para começar.') + '</div></div>' +
'<div id="login-form">' +
i +
j +
g +
'<form id="lg-form" onsubmit="return false" autocomplete="on">' +
'<div class="field"><label>E-mail ou usuário</label><input id="lg-email" type="text" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="' + String(f).replace(/"/g, "&quot;") + '" placeholder="voce@empresa.com (ou seu login de usuário)"></div>' +
'<div class="field"><label>Senha</label><div class="lg-senha-wrap">' +
'<input id="lg-senha" type="password" name="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="••••••">' +
'<button type="button" class="lg-olho" data-acao="ver-senha" aria-label="Mostrar a senha" title="Mostrar a senha">' + (typeof Icones !== 'undefined' ? Icones.get('olho', 17) : 'ver') + '</button>' +
'</div></div>' +
'<button class="btn primary" style="width:100%" data-acao="entrar">Entrar / Criar conta</button>' +
'<details class="lg-nova"><summary>Primeira vez aqui? Criar ' + (l && l.contaNova ? Util.esc(l.contaNova) : 'conta da empresa') + '</summary>' +
'<div class="field" style="margin-top:8px"><label>' + (l && l.contaNova ? 'Órgão / Prefeitura' : 'Empresa / Escritório') + '</label><input id="lg-empresa" autocomplete="organization" placeholder="Ex.: Studio Arq + Eng"></div>' +
'<p class="muted" style="font-size:12px;margin:0">Preencha só se esta for a primeira conta ' + (l && l.contaNova ? 'do seu órgão' : 'da sua empresa') + '. Para entrar numa conta que já existe, use o e-mail ou o usuário acima.</p>' +
'</details>' +
'</form>' +
((e.length || (typeof Auth !== "undefined" && Auth.contasAdminNoAparelho && Auth.contasAdminNoAparelho().length) || (typeof Auth !== "undefined" && Auth.resgateAdminPossivel && Auth.resgateAdminPossivel()))
? '<p class="muted mt" style="font-size:12px;text-align:center"><a href="#" data-acao="esqueci-senha" style="color:var(--aco)">Esqueci a senha</a> · ' + (l && l.rodape ? Util.esc(l.rodape) : 'seus orçamentos ficam salvos neste navegador') + '</p>'
: '<p class="muted mt" style="font-size:12px;text-align:center">' + (l ? 'Já usa o ' + Util.esc(l.nome) + ' em outro aparelho?' : 'Já usa o OrçaPRO no computador?') + ' Entre com o <b>mesmo e-mail (ou usuário) e senha</b> — não precisa criar outra conta.</p>') +
'</div>' +
'</div></div>' +
'</div>';
},
renderAvisoIlegivel: function (e, f) {
e = e || [];
if (!e.length) return "";
var g = null, h = [];
e.forEach(function (m) { if (m.entidade === "orcamentos" && !g) g = m; else h.push(m); });
var i = g || e[0];
if (!g) h = e.slice(1);
var j = typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "⚠";
var k = g ? "A lista de orçamentos deste aparelho não pôde ser lida" : "Há dados deste aparelho que não puderam ser lidos";
var l = '<div class="card mb" id="aviso-ilegivel" role="alert" style="padding:14px 16px;border:1px solid rgba(220,38,38,.45);background:rgba(220,38,38,.07)">' +
'<div style="font-weight:600;margin-bottom:6px">' + j + ' ' + Util.esc(k) + '</div>' +
'<p style="margin:0 0 6px;line-height:1.45">' + Util.esc(Store.recadoIlegivel(i, { admin: f !== false })) + '</p>';
if (h.length) {
l += '<p class="muted" style="margin:0 0 6px;font-size:12.5px">Também ilegíveis: ' + Util.esc(h.map(function (m) {
return (Store.nomeEntidade ? Store.nomeEntidade(m.entidade) : m.entidade) + " (" + Math.max(1, Math.round((m.bytes || 0) / 1024)) + " KB)";
}).join(", ")) + '.</p>';
}
if (f !== false) {
l += '<div class="flex" style="gap:8px;flex-wrap:wrap;margin-top:8px">' +
'<button class="btn primary sm" data-acao="backup">' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + ' Restaurar um backup</button>' +
'<button class="btn sm" data-acao="liberar-ilegivel" title="Guarda o conteúdo ilegível à parte (nada é apagado) e deixa esta parte recomeçar vazia. Use quando não houver backup — com a nuvem ligada, ela traz de volta o que tem.">Guardar à parte e recomeçar</button>' +
'</div>';
}
return l + '</div>';
},
renderAvisoPausa: function (e, f, g) {
if (!e) return "";
var h = typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "⚠";
var i = Util.arr(e.entidades).map(function (k) { return Store.nomeEntidade ? Store.nomeEntidade(k) : k; }).join(", ");
var j = '<div class="card mb" id="aviso-bkp-pausa" role="status" style="padding:12px 16px;border:1px solid rgba(217,119,6,.5);background:rgba(217,119,6,.08)">' +
'<div style="font-weight:600;margin-bottom:6px">' + h + ' Backup automático parado: falta restaurar o arquivo ' + Util.esc(g || "de antes do problema") + '</div>' +
'<p style="margin:0 0 6px;line-height:1.45">' + Util.esc(
(i ? "Recomeçou sem o conteúdo ilegível: " + i + ". " : "") +
"O que só existia nele volta restaurando, em 💾 Backup, o arquivo " + (g || "de antes do problema") +
" (o nome do arquivo traz a data). Até lá o backup automático não grava, para esse arquivo não sair da rotação da pasta.") + '</p>';
if (f !== false) {
j += '<div class="flex" style="gap:8px;flex-wrap:wrap;margin-top:8px">' +
'<button class="btn primary sm" data-acao="backup">' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + ' Restaurar um backup</button>' +
'<button class="btn sm" data-acao="backup-pausa-fim" title="Use se não houver backup de antes do problema: o backup automático volta a gravar, e com o tempo os arquivos antigos saem da pasta.">Não tenho backup: voltar a fazer backup automático</button>' +
'</div>';
} else {
j += '<p class="muted" style="margin:0;font-size:12.5px">Avise o administrador da conta — só ele restaura o backup.</p>';
}
return j + '</div>';
},
renderLista: function (e, f) {
var g = b(), h = "";
var i = (f && f.ilegiveis) || [];
var j = i.some(function (E) { return E && E.entidade === "orcamentos"; });
var k = function (E) { return typeof Icones !== "undefined" ? Icones.get(E) : ""; };
var l = !!(f && f.escopoObras);
var m = (e || []).length;
var n = m ? (m + (m === 1 ? " orçamento" : " orçamentos")) : (j ? "a lista deste aparelho não pôde ser lida — veja o aviso" : "a carteira de orçamentos da empresa");
var o = { icone: "calculadora", titulo: "Orçamentos" };
if (l) {
o.subHtml = Util.esc(n) + ' · <span id="orc-escopo-aviso" title="Para criar orçamento novo ou ver o de outra obra, fale com o administrador da conta.">só os das obras liberadas para o seu usuário</span>';
} else {
o.sub = n;
o.acoes = [
'<button class="btn" data-acao="recuperar-planilha" title="Perdeu um orçamento e tem o Excel que o sistema gerou? Ele volta inteiro — etapas, sub etapas, BDI, cronograma e memórias de cálculo">' + k("reimportar") + 'Recuperar de uma planilha</button>',
'<button class="btn" data-acao="importar-planilha" title="Importe uma planilha de orçamento (Excel/CSV) de QUALQUER formato — o agente detecta as etapas e itens e casa o código SINAPI">' + k("importar") + 'Importar planilha</button>',
'<button class="btn" data-acao="copiar-orc" title="Criar um orçamento a partir de outro que já existe">' + k("copiar") + 'Copiar de outro</button>'
];
o.primariaHtml = '<button class="btn primary" data-acao="novo">+ Novo Orçamento</button>';
}
h += g.cab(o);
var p = this.renderAvisoIlegivel(i, !(f && f.admin === false));
if (!i.length && f && f.pausa) p = this.renderAvisoPausa(f.pausa, f.admin, f.pausaAntes);
h += p;
if (!m && j) return h;
if (!m) {
if (l) {
return h + g.vazio({ icone: "calculadora", titulo: "Nenhum orçamento ligado às suas obras",
texto: "Quando o administrador ligar o orçamento à obra (ficha da obra → Vincular a um orçamento), ele aparece aqui." });
}
return h + g.vazio({ icone: "calculadora", titulo: "Nenhum orçamento ainda",
texto: "Crie o primeiro e comece a buscar composições SINAPI. Já tinha um orçamento aqui e ele sumiu? Se você exportou o Excel dele, o orçamento inteiro está dentro daquele arquivo — use Recuperar de uma planilha, aqui em cima.",
acaoHtml: '<button class="btn primary" data-acao="novo">+ Criar primeiro orçamento</button>' });
}
var q = (typeof App !== "undefined" && App._filtroOrc) || {};
var r = Orcamento.filtrarLista(e, q, Util.agoraISO());
var s = r.kpis, t = !!(q.busca || q.cliente || q.tipo || q.faixa || q.prazo || q.estado);
var u = Orcamento.indicadoresCarteira(e, Util.agoraISO());
var v = u.semResposta || [];
if (!p && (v.length || u.parados.length)) {
var w = [], x = "";
if (v.length) {
x = v.length + " proposta(s) enviada(s) sem resposta há mais de " + u.limiteParado + " dias";
w.push(v.slice(0, 4).map(function (E) {
return '<a href="#" data-abrir="' + Util.esc(E.orc.id) + '">' + Util.esc(E.orc.nome || E.orc.numero) + "</a> (" + E.dias + "d)";
}).join(" · ") + (v.length > 4 ? " e mais " + (v.length - 4) : "") +
" — um telefonema resolve mais que uma proposta nova.");
}
if (u.parados.length) {
var y = u.parados.length + " orçamento(s) parado(s) há mais de " + u.limiteParado + " dias sem edição e ainda não enviados: " +
u.parados.slice(0, 3).map(function (E) { return Util.esc(E.orc.nome || E.orc.numero) + " (" + E.dias + "d)"; }).join(" · ") +
(u.parados.length > 3 ? " …" : "");
if (!x) x = u.parados.length + " orçamento(s) parado(s)";
w.push(y);
}
h += g.aviso({ tom: v.length ? "info" : "alerta", titulo: x,
textoHtml: w.map(function (E) { return "<span>" + E + "</span>"; }).join("") });
}
var z = function (E, F, G) { return '<option value="' + Util.esc(E) + '"' + (G === E ? " selected" : "") + '>' + Util.esc(F) + '</option>'; };
var A = function (E, F) { return '<div class="field"><label>' + E + '</label>' + F + '</div>'; };
h += g.filtros([
A("Buscar", '<input id="fo-busca" placeholder="nome, número, cliente…" value="' + Util.esc(q.busca || "") + '" autocomplete="off">'),
A("Cliente", '<select id="fo-cliente">' + z("", "Todos", q.cliente || "") + r.clientes.map(function (E) { return z(E, E, q.cliente || ""); }).join("") + '</select>'),
(s.porEstado && Object.keys(s.porEstado).length > 1 ? A("Estado", '<select id="fo-estado">' +
z("", "Todos", q.estado || "") + Orcamento.ORDEM_ESTADO.filter(function (E) { return s.porEstado[E]; }).map(function (E) {
return z(E, ((typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[E]) ? Aprovacao.ESTADOS[E].rotulo : E) + " (" + s.porEstado[E].qtd + ")", q.estado || ""); }).join("") + '</select>') : ""),
(r.tipos.length ? A("Tipo", '<select id="fo-tipo">' + z("", "Todos", q.tipo || "") + r.tipos.map(function (E) { return z(E, E, q.tipo || ""); }).join("") + '</select>') : ""),
A("Valor", '<select id="fo-faixa">' + z("", "Qualquer", q.faixa || "") + Orcamento.FAIXAS.map(function (E) { return z(E.id, E.rotulo, q.faixa || ""); }).join("") + '</select>'),
(s.comControle ? A("Prazo", '<select id="fo-prazo">' + z("", "Todos", q.prazo || "") + z("avencer", "A vencer", q.prazo || "") + z("vencidos", "Vencidos", q.prazo || "") + '</select>') : ""),
A("Ordenar por", '<select id="fo-ordem">' +
z("atualizado", "Atualização", q.ordem || "atualizado") + z("valor", "Maior valor", q.ordem || "atualizado") +
z("prazo", "Prazo mais próximo", q.ordem || "atualizado") + z("estado", "Estado da aprovação", q.ordem || "atualizado") + z("nome", "Nome", q.ordem || "atualizado") + '</select>')
], { direitaHtml:
(t ? '<button class="btn sm ghost" data-acao="fo-limpar">Limpar filtros</button>' : "") +
'<button class="btn sm" data-acao="fo-exportar" title="Exporta a lista como está na tela — o arquivo registra o filtro aplicado">' +
(typeof Icones !== "undefined" ? Icones.get("excel", 15) : "") + 'Exportar</button>' });
h += g.kpis([
{ rotulo: t ? "no filtro" : "orçamentos", valor: String(s.qtd), sub: t ? "de " + r.total + " na carteira" : "" },
{ rotulo: "carteira" + (t ? " (filtrada)" : ""), valor: Util.fmtMoeda(s.carteira) },
{ rotulo: "valor médio", valor: Util.fmtMoeda(s.medio) },
(s.comControle
? { rotulo: "prazos", tom: s.vencidos ? "alerta" : "pos", valor: s.aVencer + (s.vencidos ? " + " + s.vencidos : ""), sub: s.vencidos ? "a vencer · vencidos" : "a vencer" }
: { rotulo: "prazos", valor: "—", sub: "ligue em Parâmetros" }),
(u.enviadas
? { rotulo: "conversão", tom: u.conversao >= 50 ? "pos" : "", valor: Util.fmtNum(u.conversao, 1) + "%", sub: u.aceitas + " de " + u.enviadas + " enviadas ao cliente" }
: { rotulo: "conversão", valor: "—", sub: "registre o envio no orçamento" })
]);
if (!r.lista.length) {
return h + g.vazio({ icone: "buscar", titulo: "Nenhum orçamento neste filtro",
texto: "São " + r.total + " no total — ajuste ou limpe o filtro para vê-los.",
acaoHtml: '<button class="btn" data-acao="fo-limpar">Limpar filtros</button>' });
}
var B = (typeof App !== "undefined" && App._loteOrc) || {}, C = 0, D = 0;
r.lista.forEach(function (E) { if (B[E.orc.id]) C++; if (E.orc.copiaMotivo === "reimportacao-pacote") D++; });
h += '<div class="orc-lote">' +
'<button class="btn sm" data-acao="orc-lote-todos">' + (C === r.lista.length ? "Desmarcar todos" : "Selecionar todos") + '</button>' +
(C ? '<button class="btn sm danger" data-acao="orc-lote-excluir">Excluir selecionados (' + C + ')</button>' : "") +
(D ? '<button class="btn sm" data-acao="orc-lote-copias" title="Apaga só as cópias que o sistema guardou antes de cada reimportação do pacote; o orçamento atual de cada edital fica">Limpar cópias de reimportação (' + D + ')</button>' : "") +
'</div>';
h += '<div class="grid-cards">';
r.lista.forEach(function (E) {
var F = E.orc, G = E.tot, H = E.prazo;
var I = "";
if (H.controla) {
var J = H.estado === "vencido" ? "#dc2626" : (H.estado === "ok" ? "#16a34a" : "#ea580c");
var K = H.estado === "vencido" ? "vencido há " + Math.abs(H.dias) + "d"
: (H.estado === "hoje" ? "vence hoje" : "vence em " + H.dias + "d");
I = '<span class="g-pill" style="background:' + J + '22;color:' + J + '">' + K + '</span> ';
}
var L = E.estado, M = (typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[L]) ? Aprovacao.ESTADOS[L] : null;
var N = { cinza: "#64748b", ambar: "#ea580c", verde: "#16a34a", vermelho: "#dc2626" };
var O = (M && L !== "rascunho")
? '<span class="g-pill" style="background:' + N[M.cor] + '22;color:' + N[M.cor] + '">' + Util.esc(M.rotulo) + '</span> ' : "";
var P = Orcamento.tempoElaboracao(F);
h += '<div class="card orc-card" data-abrir="' + F.id + '">' +
'<button class="btn sm ico danger orc-del" data-del-orc="' + F.id + '" title="Excluir este orçamento (pede confirmação)" aria-label="Excluir este orçamento">' + (typeof Icones !== 'undefined' ? Icones.get('lixeira', 15) : '') + '</button>' +
'<label class="orc-sel" title="Selecionar para excluir em lote"><input type="checkbox" data-lote-orc="' + F.id + '"' + (B[F.id] ? " checked" : "") + ' aria-label="Selecionar este orçamento"></label>' +
'<h3>' + Util.esc(F.nome) + '</h3>' +
'<div class="meta">' + Util.esc(F.numero) + ' · ' + Util.esc(F.cliente.nome || "Sem cliente") + '</div>' +
'<div class="meta">' + G.qtdEtapas + ' etapas · ' + G.qtdItens + ' itens · BDI ' + Util.fmtPct(G.bdiPercentual) + '</div>' +
'<div class="valor">' + Util.fmtMoeda(G.precoVenda) + '</div>' +
'<div class="meta mt">' + O + I + 'Atualizado ' + Util.fmtData(F.atualizadoEm) +
(P.diasTrabalhados
? ' · <span title="Dias em que este orçamento foi editado (esforço, não calendário)">elaboração: ' +
P.diasTrabalhados + (P.diasTrabalhados === 1 ? " dia" : " dias") + ' de trabalho</span>'
: (P.dias != null ? ' · <span title="Do primeiro salvamento até a última edição (tempo de calendário)">elaboração: ' +
(P.dias >= 1 ? P.dias + (P.dias === 1 ? " dia" : " dias") : (P.horas || 0) + "h") + '</span>' : "")) +
'</div>' +
'</div>';
});
h += '</div>';
return h;
},
_seloPrecisao: function (e) {
return e === "nenhum"
? ' · valores exibidos ao centavo (arredondamento: "não arredondar")'
: "";
},
renderEditor: function (e, f) {
var g = Orcamento.totais(e), h = b();
var i = (typeof App !== "undefined") ? App : null;
var j = !g.qtdItens;
var k = function (K, L) { return typeof Icones !== "undefined" ? Icones.get(K, L) : ""; };
var l = function (K, L, M, N, O) {
return '<button class="btn' + (O ? " " + O : "") + '" data-acao="' + K + '"' + (N || "") + '>' + k(L) + M + '</button>';
};
var m = l("escopo", "escopo", "Escopo Inteligente", ' aria-label="Escopo Inteligente" title="Escopo Inteligente — descreva a obra em texto livre e o agente monta etapas e itens"', j ? "primary" : "");
var n = j ? "" : l("orcamentista-orcamento", "ia", "Orçamentista", ' title="Casa os itens desta planilha nas bases escolhidas (código, depois descrição), precifica e elabora composição própria com insumos e coeficientes para o que não existir"');
var o = '<button class="btn" data-acao="ia-editar" aria-label="Editar com IA" title="Editar com IA — escreva o que mudar: a IA propõe mudanças na planilha, no cronograma ou nos textos da proposta, e você confere cada uma antes de aplicar">' + k("ia") + 'Editar com IA</button>';
var p = '<button class="btn" data-acao="exportar-excel" title="Workbook vivo com fórmulas: Resumo, Sintética, Analítica, Insumos, Curva ABC, Cronograma, Gantt e mais">' + k("excel") + 'Excel (13 abas)</button>';
var q = l("proposta", "proposta", "Gerar Proposta", ' title="Gerar a proposta comercial deste orçamento"', "primary");
var r = { planilha: 1, sintetico: 1, insumos: 1, cronograma: 1, execucao: 1, graficos: 1, relatorios: 1 };
var s = (typeof Janelas !== "undefined" && Janelas.suportado() && Janelas.podeEditar(typeof Store !== "undefined" ? Store : null) && i && !i._janela && !i._demo && r[f])
? '<button type="button" class="btn jan-abrir" data-acao="janela-abrir" title="Abrir esta aba numa janela separada, para levar ao outro monitor. O que gravar numa aparece na outra." aria-label="Abrir em outra janela">⧉ Abrir em outra janela</button>'
: '';
var t = (i && i._aprovBotoesOrc) ? i._aprovBotoesOrc(e, true) : null;
var u = (i && i._propComercialBotoes) ? i._propComercialBotoes(e, true) : null;
t = t || { selo: "", botoes: [] };
u = u || { selo: "", botoes: [] };
var v = (typeof Saidas !== "undefined" && Saidas.previaLigada && Saidas.previaLigada() && !j)
? l("saidas-doc", "proposta", "O que sai", ' title="Escolha as seções do documento por tipo de obra (prefeitura, edital, residencial…) e salve como modelo seu"') : "";
var w = [o, p].concat(v ? [v] : [])
.concat(j ? [] : [m, n])
.concat([
l("config-orc", "dados", "Dados", ' title="Cliente, obra, endereço, validade e os textos da proposta"'),
l("parametros-orc", "parametros", "Parâmetros", ' title="Arredondamento, encargos, incidência do BDI, categoria e licitação"'),
l("reimportar-excel", "reimportar", "Reimportar", ' title="Traz de volta as edições de Qtd/Custo feitas no Excel exportado"'),
l("cenarios", "cenarios", "Comparar cenários"),
l("orcprec-hub", "ciclo", "Revisões e preços", ' title="Guardar revisões (R00, R01…) e compará-las, atualizar os preços para outra base, comparar bases lado a lado e achar o mesmo serviço em outras bases"'),
l("orcprec-conf", "relatorio", "Conferir antes de enviar", ' title="Raio-x do orçamento: sem preço, sem quantidade, BDI fora da faixa do TCU, itens repetidos, parcelas que não fecham, unidade diferente da base e avisos da licitação"'),
l("relatorio", "relatorio", "Relatório completo", ' aria-label="Relatório completo" title="Relatório completo"'),
l("orc-ref", "relatorio", "Pacote da prefeitura", ' title="Orçamento de referência no padrão do órgão público: sintética, analítica, BDI, encargos, curva ABC, cronograma, memória, cotação e declarações (PDF + Excel)"'),
l("orc-precospub", "relatorio", "Comparar com preços públicos", ' title="Compara o preço de cada item com atas e contratos públicos (faixa praticada), com fonte e link; alerta se estiver fora da faixa"'),
l("orc-reajuste", "ciclo", "Reajustar por índice", ' title="Reajusta os custos pelo IPCA, INCC-M ou IGP-M oficiais (Banco Central), com a conta mês a mês e a fonte; dá para desfazer"')
])
.concat(t.botoes || [])
.concat(j ? [q.replace(' primary"', '"')] : [])
.concat(u.botoes || [])
.concat([
l("apresentar", "apresentar", "Apresentar", ' title="Modo apresentação: tela cheia pra reunião com o cliente (setas navegam, Esc sai)"'),
l("laudo", "laudo", "Anexo p/ Laudo"),
s
]);
var x = h.cab({
id: "orc-ed-cab", icone: "calculadora", titulo: e.nome,
subHtml: '<button class="btn ghost sm n3" data-acao="voltar" title="Voltar à lista de orçamentos">' + k("voltar", 15) + 'Orçamentos</button> ' +
Util.esc(e.numero || "") + (e.cliente && e.cliente.nome ? " · " + Util.esc(e.cliente.nome) : "") +
(t.selo ? " " + t.selo : "") + (u.selo ? " " + u.selo : ""),
acoes: w,
primariaHtml: j ? m : q
});
var y = "";
var z = Orcamento.itensSemPreco ? Orcamento.itensSemPreco(e) : [];
var A = Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(e) : [];
var B = (i && i._iaDesfazerBotao) ? i._iaDesfazerBotao(e) : '';
var C = [];
var D = (typeof OrcGuia !== "undefined" && typeof OrcGuiaUI !== "undefined" && OrcGuia.previa());
if (z.length && !D) {
C.push('<span><b>' + z.length + ' item(ns) sem preço:</b> ' +
z.slice(0, 5).map(function (K) { return '<b>' + Util.esc(K.numero) + '</b>' + (K.codigo ? ' (' + Util.esc(K.codigo) + ')' : ''); }).join(', ') +
(z.length > 5 ? '…' : '') +
' — informe o custo unitário nos campos em vermelho. <b>Proposta e apresentação ficam bloqueadas</b> enquanto houver item zerado.</span>');
}
if (A.length && !D) {
C.push('<span><b>' + A.length + ' item(ns) sem quantidade:</b> ' +
A.slice(0, 5).map(function (K) { return '<b>' + Util.esc(K.item.codigo || String(K.item.descricao || '').slice(0, 18)) + '</b>'; }).join(', ') +
(A.length > 5 ? '…' : '') +
' — eles não somam no total. Clique em <b>Calcular</b> na linha para levantar a metragem. <b>Proposta e laudo ficam bloqueados</b> enquanto houver item pendente.</span>');
}
var E = Orcamento.itensPrecoProvisorio ? Orcamento.itensPrecoProvisorio(e) : [];
if (E.length) {
C.push('<span data-orc-preco-provisorio="' + E.length + '"><b>' + E.length + ' item(ns) com preço provisório — cotar com o fornecedor:</b> ' +
E.slice(0, 5).map(function (K) { return '<b>' + Util.esc(K.numero) + '</b>' + (K.codigo ? ' (' + Util.esc(K.codigo) + ')' : ''); }).join(', ') +
(E.length > 5 ? '…' : '') + ' — ' + Util.esc(E[0].motivo) + '. Entram no total com o maior preço da categoria; ao digitar o preço cotado a pendência sai.</span>');
}
if (D) y += OrcGuiaUI.roteiroHtml(e, { totais: g, semPreco: z, semQtd: A, provisorio: E.length });
y += this._licitacaoPainel(e);
if (B && !C.length) C.push('<span>A última edição da IA ainda pode ser desfeita — o que você mexeu depois dela fica.</span>');
if (C.length || B) {
y += h.aviso({ tom: D ? (E.length ? "alerta" : "info") : (z.length ? "erro" : (A.length || E.length ? "alerta" : "info")),
textoHtml: C.join(""), acaoHtml: B });
}
var F = "";
if (typeof Fechamento !== "undefined") {
if (e.fechamento) {
var G = e.fechamento, H = Util.num(G.delta);
var I = "Este orçamento foi fechado em " + Util.fmtMoeda(G.alvo) +
(G.base === "semOpcionais" ? " (valor da proposta, sem os adicionais opcionais)" : "") + " — " +
(H >= 0 ? "acréscimo" : "desconto") + " de " + Util.fmtMoeda(Math.abs(H)) + " sobre os " +
Util.fmtMoeda(G.valorAnterior) + " originais, " +
(G.modo === "combinado" && G.criterios
? G.criterios.map(function (K) {
return String(((Fechamento.MODOS[K.modo] || {}).rotulo) || K.modo).toLowerCase() + " " + Util.fmtNum(K.pct, 1) + "%";
}).join(" + ")
: String(((Fechamento.MODOS[G.modo] || {}).rotulo) || G.modo).toLowerCase()) + ".";
F = '<span title="' + Util.esc(I) + '">fechado em ' + Util.fmtMoeda(G.alvo) + '</span> ' +
'<button class="btn ghost sm n3" data-acao="fechar-desfazer" title="Volta os preços ao que eram antes do fechamento">Desfazer fechamento</button>';
}
F += '<button class="btn ghost sm n3" data-acao="fechar-valor" title="Chegar a um valor final definido, distribuindo a diferença no BDI, nos itens ou numa parcela">' +
k("dinheiro", 14) + 'Fechar em um valor…</button>';
}
if (typeof Margem !== "undefined" && Margem.previa()) {
F += '<button class="btn ghost sm n3" data-acao="margem-abrir" title="Quanto sobra de lucro neste preço (em R$ e em %) e o BDI que leva ao lucro que você quer">' +
k("dinheiro", 14) + 'Margem de lucro</button>';
}
var J = Orcamento.avisoTotalParcial ? Orcamento.avisoTotalParcial(e) : "";
if (J) F = '<b data-orc-total-parcial="1" style="color:var(--perigo,#b42318)">' + Util.esc(J) + '</b> ' + (F || "");
y += h.kpis([
{ rotulo: "custo direto", valor: Util.fmtMoeda(g.custoDireto) },
{ rotulo: "BDI", valor: Util.fmtPct(g.bdiPercentual), sub: Util.fmtMoeda(g.bdiValor) },
{ rotulo: "preço de venda", tom: "pos", valor: Util.fmtMoeda(g.precoVenda), subHtml: F },
{ rotulo: "itens / etapas", valor: g.qtdItens + " / " + g.qtdEtapas }
]);
x += '<div class="orc-cab">' + y + '</div>';
x += h.abas([
["planilha", "Planilha", "planilha"],
["sintetico", "Sintético", "sintetico"],
["insumos", "Insumos & ABC", "insumo"],
["cronograma", "Cronograma", "cronograma"],
["execucao", "Execução", "execucao"],
["paredecebola", "Parede-Cebola", "paredecebola"],
["graficos", "Gráficos", "graficos"],
["relatorios", "Relatórios", "relatorios"],
["bdi", "BDI & Parâmetros", "bdi"]
].map(function (K) { return { id: K[0], rotulo: K[1], icone: K[2], ativa: f === K[0] }; }));
x += '<div id="aba-conteudo">';
if (f === "sintetico") x += this.renderSintetico(e);
else if (f === "insumos") x += this.renderInsumosOrc(e);
else if (f === "cronograma") x += this.renderCronograma(e);
else if (f === "execucao") x += this.renderExecucao(e);
else if (f === "paredecebola") x += this.renderParedeCebola(e);
else if (f === "graficos") x += this.renderGraficos(e);
else if (f === "relatorios") x += this.renderRelatorios(e);
else if (f === "bdi") x += this.renderBdi(e);
else x += this.renderPlanilha(e);
x += '</div>';
return x;
},
_indiceEtapas: function (e, f) {
var g = e.etapas || [];
if (g.length < 5) return "";
var h = (typeof App !== "undefined") ? App._etapaFoco : "";
var i = [];
Util.arr(f.linhas).forEach(function (l) {
var m = i[l.etapaIdx] || (i[l.etapaIdx] = { custo: 0 });
m.custo += l.custoTotal;
});
var j = 0;
g.forEach(function (l, m) { j += (i[m] || { custo: 0 }).custo; });
var k = '<aside class="idx-etapas" aria-label="Etapas do orçamento">'
+ '<button class="idx-item' + (!h ? " on" : "") + '" data-etapa-foco="">'
+ '<span class="idx-nome">Todas as etapas</span>'
+ '<span class="idx-val">' + Util.fmtMoeda(j) + '</span></button>';
g.forEach(function (l, m) {
var n = (i[m] || { custo: 0 }).custo;
var o = j > 0 ? Math.round(n / j * 100) : 0;
k += '<button class="idx-item' + (h === l.id ? " on" : "") + '" data-etapa-foco="' + Util.esc(l.id) + '"'
+ ' title="' + Util.esc(l.nome) + ' — ' + o + '% do custo direto">'
+ '<span class="idx-num">' + (m + 1) + '</span>'
+ '<span class="idx-nome">' + Util.esc(l.nome) + '</span>'
+ '<span class="idx-val">' + Util.fmtMoeda(n) + '</span>'
+ '<span class="idx-barra"><i style="width:' + o + '%"></i></span>'
+ '</button>';
});
return k + '</aside>';
},
_indiceAlca: function () {
var e = { estilo: "", alca: "" };
if (typeof PaineisUI === "undefined" || typeof Paineis === "undefined" || !Paineis || typeof Paineis.alcaHtml !== "function") return e;
var f = {};
try { f = (typeof App !== "undefined" && typeof App._gxPaineis === "function") ? (App._gxPaineis() || {}) : {}; } catch (h) { f = {}; }
var g = Paineis.limitar("idxLargura", f.idxLargura, {});
if (g != null) e.estilo = ' style="--idx-w:' + g + 'px"';
e.alca = Paineis.alcaHtml("idxLargura", "vertical", "Largura do índice de etapas", g, Paineis.IDX[0], Paineis.IDX[1]);
return e;
},
renderSelBar: function (e, f) {
var g = 0; for (var h in f) { if (f[h]) g++; }
if (!g) return "";
var i = '<option value="">escolher…</option>' + Util.arr(e.etapas).map(function (j, k) {
return '<option value="' + Util.esc(j.id) + '">' + Util.esc((k + 1) + ". " + (j.nome || "Etapa")) + '</option>';
}).join("");
return '<div class="pl-sel" id="pl-sel-bar" role="region" aria-label="Itens selecionados">' +
'<span class="pl-sel-n"><b>' + g + '</b> ' + (g === 1 ? "item selecionado" : "itens selecionados") + '</span>' +
'<span class="pl-sel-fim"><button type="button" class="btn sm danger" data-acao="pl-sel-excluir">Excluir</button>' +
'<button type="button" class="btn sm ghost" data-acao="pl-sel-limpar" title="Tira a seleção (Esc)">Limpar</button></span>' +
'<span class="pl-sel-g"><label class="pl-sel-c"><span class="pl-sel-t">Quantidade</span><input id="pl-sel-qtd" inputmode="decimal" placeholder="ex.: 12,5" aria-label="Quantidade para as linhas selecionadas" autocomplete="off"></label>' +
'<button type="button" class="btn sm" data-acao="pl-sel-qtd" title="Define esta quantidade em todas as linhas selecionadas">Aplicar</button></span>' +
'<span class="pl-sel-g"><label class="pl-sel-c"><span class="pl-sel-t">Etapa</span><select id="pl-sel-etapa" aria-label="Etapa de destino">' + i + '</select></label>' +
'<button type="button" class="btn sm" data-acao="pl-sel-mover" title="Leva as linhas selecionadas para o fim da etapa escolhida">Mover</button></span></div>';
},
renderPlanilha: function (e) {
var f = (typeof Licitacao !== "undefined" && Licitacao.ativo(e)) ? Licitacao.avisos(e) : null;
var g = (typeof App !== "undefined" && App._etapasRecolhidas && e.etapas.length)
? !e.etapas.some(function (N) { return !App.etapaRecolhida(e.id, N.id); }) : false;
var h = (typeof App !== "undefined") ? !!App._idxAberto : false;
var i = e.etapas.length >= 5;
var j = (typeof App !== "undefined") ? !!App._plCompacta : false;
var k = (typeof App !== "undefined") && !!App._plLeitura && typeof PlanilhaNT !== "undefined";
var l = 0;
var m = function (N) {
if (N.baseFonte !== "PROPRIA" || !N.codigo || typeof Bases === "undefined" || !Bases.obter) return false;
var O = Bases.obter("PROPRIA", N.codigo);
return !!(O && (O.insumos || []).some(function (P) { return !(Number(P.custoUnitario) > 0); }));
};
e.etapas.forEach(function (N) { (N.itens || []).forEach(function (O) { if (!(Util.num(O.custoUnitario) > 0) || m(O)) l++; }); });
c._insSemPreco = m;
var n = (typeof App !== "undefined") ? String(App._plAbc || "") : "";
var o = '<button class="btn sm ghost' + (n ? ' primary' : '') + '" data-acao="pl-abc" aria-pressed="' + (n ? 'true' : 'false') + '" title="' +
(n ? 'Esconder a marca A, B ou C dos itens' : 'Marcar cada item com a classe da curva ABC: A = os itens que somam 80% do custo, B = os 15% seguintes, C = os 5% finais') + '">Curva ABC</button>' +
(n ? '<button class="btn sm ghost' + (n === "A" ? ' primary' : '') + '" data-acao="pl-abc-a" aria-pressed="' + (n === "A" ? 'true' : 'false') + '" title="Mostrar só os itens da classe A (os poucos que decidem o preço)">Só A</button>' : '');
var p = (e.config && e.config.analiticosPlanilha) || {}, q = !!p.ativo, r = p.abertos || {};
var s = '<button class="btn sm ghost' + (q ? ' primary' : '') + '" data-acao="pl-an-toggle" aria-pressed="' + (q ? 'true' : 'false') + '" title="' +
(q ? 'Esconder os analíticos (a composição de cada item) da planilha' : 'Mostrar o analítico (insumos, coeficientes e custos) embaixo de cada item') + '">' + (q ? 'Ocultar analíticos' : 'Mostrar analíticos') + '</button>' +
(q ? '<button class="btn sm ghost" data-acao="pl-an-abrir" title="Abrir o analítico de todos os itens">Abrir todos</button><button class="btn sm ghost" data-acao="pl-an-fechar" title="Fechar o analítico de todos os itens">Fechar todos</button>' : '');
var t = '<div class="flex between mb"><div>' +
(l ? '<button class="btn sm success" data-acao="pendentes-ia" title="A IA cria a composição (insumos, coeficientes e o preço das bases) de cada item sem preço deste orçamento">' +
(typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' ' + l + (l === 1 ? ' item sem preço' : ' itens sem preço') + ' — Precificar com IA</button>' : '') +
'</div><div style="display:flex;gap:6px;align-items:flex-start">' +
'<!--colmenu-->' +
s +
o +
'<button class="btn sm ghost' + (k ? ' primary' : '') + '" data-acao="pl-leitura" aria-pressed="' + (k ? 'true' : 'false') + '" title="' +
(k ? 'Voltar à planilha clássica' : 'Modo leitura: uma coluna para cada coisa, peso de cada item e os botões aparecendo só no item apontado') + '">' +
(k ? 'Planilha clássica' : 'Modo leitura') + '</button>' +
'<button class="btn sm ghost pl-ajuda" data-acao="pl-atalhos" aria-label="Atalhos da planilha" title="Atalhos de teclado e seleção de várias linhas">?</button>' +
'<button class="btn sm ghost' + (j ? ' primary' : '') + '" data-acao="pl-compacta" title="' +
(j ? 'Voltar ao tamanho normal das linhas' : 'Modo compacto: linhas mais baixas, cabe mais item na tela') + '">' +
(typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + (j ? ' Normal' : ' Compacto') + '</button>' +
(i ? '<button class="btn sm ghost' + (h ? ' primary' : '') + '" data-acao="idx-toggle" title="Mostrar/ocultar o índice de etapas na lateral (some para dar mais largura à planilha)">' +
(typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + ' Etapas</button>' : "") +
(e.etapas.length > 1 ? '<button class="btn sm ghost" data-acao="etapas-recolher-todas" title="Orçamento grande: recolha as etapas para enxergar o todo">' +
(g ? "\u25BE Expandir todas" : "\u25B8 Recolher todas") + '</button>' : "") +
'<button class="btn sm" data-acao="add-etapa">+ Etapa</button></div></div>';
if (!e.etapas.length) {
t = t.replace("<!--colmenu-->", "");
t += b().vazio({ icone: "planilha", titulo: "Planilha vazia", texto: "Adicione uma etapa (ex.: Serviços Preliminares) em + Etapa e depois os itens da SINAPI — ou descreva a obra no Escopo Inteligente." });
return t;
}
t += this._faixaAjustes(e);
var u = Orcamento.calcular(e);
var v = (typeof Colunas !== "undefined") ? Colunas.layout(e) : { pubdi: false, cat: false, ref: false, nPre: 0, nPos: 0, total: 9, algumaNova: false };
t = t.replace("<!--colmenu-->", (typeof Colunas !== "undefined") ? c._menuColunas(e, u) : "");
var w = h ? this._indiceEtapas(e, u) : "";
var x = w ? this._indiceAlca() : null;
if (w) t += '<div class="pl-com-indice"' + x.estilo + '>' + w + x.alca + '<div class="pl-col">';
else t += '<div class="pl-col">';
var y = (typeof App !== "undefined") ? App._etapaFoco : "";
if (y) {
var z = "";
(e.etapas || []).forEach(function (N) { if (N.id === y) z = N.nome; });
t += '<div class="pl-foco">Mostrando só <b>' + Util.esc(z) + '</b>'
+ ' <span class="muted">— os totais acima continuam sendo do orçamento inteiro</span>'
+ ' <button class="btn sm ghost" data-etapa-foco="">Ver todas</button></div>';
}
var A = Orcamento.calcular(e);
var B = (typeof App !== "undefined" && App._selOrc === e.id && App._sel) ? App._sel : {};
var C = null;
if (n) {
C = {};
var D = Orcamento.curvaABC(e, A);
D.linhas.forEach(function (N) { C[N.itemId] = N.classe; });
if (n === "A") {
t += '<div class="pl-foco">Mostrando só os <b>' + D.resumo.A.qtd + '</b> itens da classe A, que somam <b>' + Util.fmtNum(D.resumo.A.pct, 1) + '%</b> do custo direto' +
' <span class="muted">— os subtotais das etapas e os totais do topo continuam sendo do orçamento inteiro</span>' +
' <button class="btn sm ghost" data-acao="pl-abc-a">Ver todos</button></div>';
}
}
var E = A.bdiNoPU ? "Preço Venda" : "Preço de custo";
if (v.cat && typeof App !== "undefined" && App._colunasAnaGarantir) { try { App._colunasAnaGarantir(e); } catch (N) {} }
var F = v.cat ? Colunas.categorias(e, A, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(e) : null) : null;
var G = v.ref ? Colunas.mapaReferencias(e, A) : {};
if (F) t += c._faixaCobCat(F.cobertura);
t += c.renderSelBar(e, B);
if (k) {
t += '<div class="pl-tabela pl-tabela-nt">' + PlanilhaNT.tabela(e, A, {
sel: B, foco: y, abcDe: C, abcModo: n, licAv: f, anAtivo: q, anAbertos: r,
recolhida: function (N) { return (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(e.id, N) : false; },
travado: function (N) { return !!(f && Licitacao.itemTravado(e, N)); },
insSemPreco: m,
lanc: (typeof App !== "undefined" && App._lancRap && App._lancRap.orc === e.id) ? App._lancRap : null,
lancChips: (typeof App !== "undefined" && App._lancRapChips) ? App._lancRapChips(e) : []
}) + '</div>';
t += w ? '</div></div>' : '</div>';
return t;
}
t += '<div class="pl-tabela"><table class="tbl tbl-plan' + (j ? ' tbl-compacta' : '') + (v.algumaNova ? ' tbl-plan-larga' : '') + '"><thead><tr>' +
'<th>Item</th><th>Código</th><th>Descrição</th><th>Unid</th>' +
'<th class="num">Qtd</th><th class="num">Custo Unit</th>' +
(v.pubdi ? '<th class="num pl-w1 col-nosso" title="Preço unitário COM BDI (' + Util.esc(Util.fmtPct(A.pct)) + '), no mesmo arredondamento do orçamento. Ao lado, o Custo Unit é sem BDI.">Preço unit. c/ BDI</th>' : '') +
(v.ref ? '<th class="num pl-w1 col-ref" title="Preço unitário de referência do órgão (com BDI quando o edital traz).">Preço ref.</th>' +
'<th class="num pl-w1" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA) + '. Vermelho: nosso preço ABAIXO da referência. Verde: igual ou até ' + Util.esc(Util.fmtNum(Colunas.limite(e), 1)) + '% acima. Laranja: mais de ' + Util.esc(Util.fmtNum(Colunas.limite(e), 1)) + '% acima.">Dif. %</th>' : '') +
'<th class="num">Custo Total</th>' +
(v.cat ? '<th class="num pl-w1" title="Parte de mão de obra do Custo Total da linha, na proporção do analítico do item (MO + MAT + EQ fecha com o Custo Total).">Custo MO</th><th class="num pl-w1" title="Parte de material do Custo Total da linha, na proporção do analítico do item.">Custo MAT</th><th class="num pl-w1" title="Parte de equipamento do Custo Total da linha, na proporção do analítico do item.">Custo EQ</th>' : '') +
'<th class="num"' + (A.bdiNoPU ? '' : ' title="Neste orçamento o BDI incide sobre o preço final: as linhas saem a custo e o BDI é uma parcela única. O preço de venda por etapa está no Resumo Sintético."') + '>' + E + '</th><th></th></tr></thead><tbody>';
var H = [], I = {}, J = {};
A.linhas.forEach(function (N) {
var O = H[N.etapaIdx] || (H[N.etapaIdx] = { custo: 0, venda: 0 });
O.custo += N.custoTotal; O.venda += N.precoTotal;
I[N.etapaIdx + "|" + N.itemIdx] = N;
});
Util.arr(A.grupos).forEach(function (N) { J[N.subEtapaId] = N; });
var K = e.etapas.length;
e.etapas.forEach(function (N, O) {
if (y && N.id !== y) return;
var P = H[O] || { custo: 0, venda: 0 };
var Q = { custoDireto: Arred.valor(P.custo, A.modo), precoVenda: Arred.valor(P.venda, A.modo) };
var R = String(O + 1);
var S = (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(e.id, N.id) : false;
var T = N.itens.length;
var U = (typeof Licitacao !== "undefined" && Licitacao.ehEtapaIdentificados && Licitacao.ehEtapaIdentificados(N));
t += '<tr class="etapa-row' + (U ? ' etapa-ident' : '') + '"><td data-toggle-etapa="' + N.id + '" style="cursor:pointer" title="' + (S ? "Expandir" : "Recolher") + ' esta etapa"><span data-chevron-etapa="' + N.id + '">' + (S ? "▸" : "▾") + '</span> <b>' + R + '</b></td>' +
'<td colspan="' + (5 + v.nPre) + '" data-toggle-etapa="' + N.id + '" style="cursor:pointer" title="' + (S ? "Expandir" : "Recolher") + ' esta etapa">' + Util.esc(N.nome) +
' <span class="muted" style="font-weight:400;font-size:11px">(' + T + (T === 1 ? " item" : " itens") + ')</span>' +
(U ? ' <span class="pill ident-edital" title="Itens que o edital, o memorial ou os projetos pedem e a planilha do órgão não tem (ou tem com outra quantidade). Ficam FORA do valor da proposta: servem para justificar preço/risco e para o pedido de esclarecimento. A origem de cada um está na memória de cálculo.">fora da planilha do órgão</span>' : '') +
(N.opcional ? ' <span class="g-pill" style="background:#7a6b4e22;color:#7a6b4e;font-weight:700;font-size:10.5px" title="Na proposta esta etapa sai como adicional, fora do valor total">adicional</span>' : "") + '</td>' +
'<td class="num">' + Util.fmtMoeda(Q.custoDireto) + '</td>' +
c._celulasCatSub(v, F && F.porEtapa[O]) +
'<td class="num">' + Util.fmtMoeda(Q.precoVenda) + '</td>' +
'<td class="right"><div class="acoes">' +
'<button class="btn sm ico" data-mover-etapa="' + N.id + '|-1"' + (O === 0 ? ' disabled title="Já é a primeira etapa."' : ' title="Subir etapa"') + '>▲</button>' +
'<button class="btn sm ico" data-mover-etapa="' + N.id + '|1"' + (O === K - 1 ? ' disabled title="Já é a última etapa."' : ' title="Descer etapa"') + '>▼</button>' +
'<button class="btn sm" data-add-item="' + N.id + '">+ Item</button>' +
(typeof MorUI !== 'undefined' ? MorUI.botaoEtapa(N) : '') +
'<button class="btn sm" data-add-sub="' + N.id + '" title="Dividir esta etapa em sub etapas (ex.: 1.1 Canteiro de Obras)">+ Sub etapa</button>' +
'<button class="btn sm ico" data-edit-etapa="' + N.id + '" title="Renomear etapa">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button>' +
'<button class="btn sm ico' + (N.opcional ? ' primary' : '') + '" data-opc-etapa="' + N.id + '" title="' + (N.opcional
? "Voltar a ser parte do valor fechado da proposta"
: "Marcar como ADICIONAL: na proposta esta etapa sai fora do total, como um opcional que o cliente pode incluir") + '">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '+') + '</button>' +
'<button class="btn sm ico danger" data-del-etapa="' + N.id + '" title="Remover etapa">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></div></td></tr>';
var V = Orcamento.subEtapas(N), W = {}, X = {}, Y = [], Z = {};
N.itens.forEach(function (ba, ca) { W[ba.id] = ca; });
V.forEach(function (ba) { X[ba.id] = true; Z[ba.id] = []; });
N.itens.forEach(function (ba) {
var ca = (ba.subEtapaId && X[ba.subEtapaId]) ? ba.subEtapaId : "";
if (ca) Z[ca].push(ba); else Y.push(ba);
});
var _ = "";
if (V.length) {
_ = '<option value="">— solto na etapa —</option>' + V.map(function (ba) {
var ca = J[ba.id];
return '<option value="' + ba.id + '">' + Util.esc((ca ? ca.numero + " " : "") + ba.nome) + '</option>';
}).join("");
}
function $(ba) { return !!(ba && ba.codigo && ba.codigo !== "—"); }
function aa(ba, ca, da, ea) {
var fa = W[ba.id];
var ga = I[O + "|" + fa] || { custoTotal: 0, precoTotal: 0, numero: "" };
var ha = c._fonteItem(ba), ia = ha.fonte, ja = ha.ehSinapi, ka = ha.ehPropriaDet,
la = ha.ehBaseAna, ma = ha.attrBase, na = ha.pillCls, oa = ha.rotuloFonte;
var pa = ga.numero || Orcamento.itemNumero(O, fa);
var qa = ba.vaga === true;
var ra = (qa && typeof Licitacao !== "undefined") ? Licitacao.linkVagaPdf(e, ba) : "";
var sa = ba.codigo && ba.codigo !== "—";
var ta = ea ? (ea + " " + N.id) : N.id;
var ua = ea && typeof App !== "undefined" && App.etapaRecolhida ? App.etapaRecolhida(e.id, ea) : false;
var va = S || ua;
var wa = C ? C[ba.id] : "";
var xa = n === "A" && wa !== "A";
var ya = !!(ba.identificadoEdital && ba.aCompor);
var za = !!(ba.autoOrc && ba.autoOrc.baixa === true && typeof App !== "undefined" && App._licAutoVer === true);
var Aa = '<tr class="lin' + (va ? ' oculta' : '') + (xa ? ' abc-fora' : '') + (B[N.id + "|" + ba.id] ? ' lin-sel' : '') + (ya ? ' lin-ident' : '') + (za ? ' lin-auto-baixa' : '') + (qa ? ' lin-vaga' : '') + '" data-etapa-linhas="' + ta + '" data-sel="' + N.id + '|' + ba.id + '"' +
(za ? ' title="' + Util.esc("Preço do órgão mantido pelo orçamento automático: " + (LicitacaoAuto.motivoDoItem(e, ba) || "")) + '"' : '') + '>' +
'<td class="num-item" title="Clique para selecionar a linha. Ctrl ou Shift + clique seleciona várias."><b>' + pa + '</b>' +
(wa ? '<span class="abc-marca abc-' + wa.toLowerCase() + '" title="' + (wa === "A" ? "Classe A: entre os itens que somam 80% do custo direto" : wa === "B" ? "Classe B: os 15% seguintes do custo direto" : "Classe C: os 5% finais do custo direto") + '">' + wa + '</span>' : '') + '</td>' +
'<td>' + (sa
? '<span class="pill ' + na + (ja || ka || la ? ' cod-click" data-ver-insumos="' + Util.esc(ba.codigo) + '" data-vi-item="' + N.id + '|' + ba.id + '"' + ma + ' title="Clique para abrir o analítico do item (insumos e coeficientes)"' : '"') + '>' + Util.esc(ba.codigo) + '</span>'
+ (ba.desonerado === true ? '<br><span class="pill regime-des" title="SINAPI — encargos COM desoneração">desonerado</span>'
: (ia !== "SINAPI" && ia !== "SINAPI_DES" ? '<br><span class="pill ' + na + '" style="font-size:9px;padding:1px 6px"' + (ia === "PROPRIO" ? ' title="Item sem base oficial: preço e composição são da empresa (ou do órgão, sem base informada)"' : '') + '>' + Util.esc(ia === "PROPRIO" ? "próprio" : oa) + '</span>' : ''))
: '<span class="muted" style="font-size:11px">—</span>') + '</td>' +
'<td title="' + Util.esc(ba.descricao) + '">' + Util.esc(ba.descricao) +
(typeof MorUI !== 'undefined' ? MorUI.marcaItem(N, ba) : '') +
(ya ? ' <span class="pill ident-edital" title="Item identificado no edital, fora da planilha do órgão. Sem código e sem preço: escolha a composição. Motivo e origem (documento, página, trecho) estão na memória de cálculo.">a compor · edital</span>' : '') +
(qa ? '<div class="vaga-aviso"><span class="pill vaga-pill">vaga do órgão</span> ' + Util.esc(ba.vagaMotivo || "item não lido") +
' <span class="vaga-acoes">' + (ra ? '<button class="btn sm" data-acao="vaga-pdf" data-item="' + N.id + '|' + ba.id + '" title="Abre o PDF do edital na página onde este item está">Abrir no PDF' + (ba.vagaPdf && ba.vagaPdf.pagina ? ' (p. ' + Util.esc(String(ba.vagaPdf.pagina)) + ')' : '') + '</button> ' : '') +
'<button class="btn sm primary" data-acao="vaga-preencher" data-item="' + N.id + '|' + ba.id + '" title="Busca o item na base e ocupa esta vaga, no mesmo lugar e com o mesmo número">Preencher</button></span></div>' : '') +
(ba.modoCusto && ba.modoCusto !== "total" && Orcamento.MODOS_CUSTO[ba.modoCusto]
? ' <span class="g-pill" style="background:#2e6f9e22;--gp-t:#29648e;--gp-td:#71abd6;font-weight:700;font-size:10px" title="' +
Util.esc(Orcamento.MODOS_CUSTO[ba.modoCusto].ajuda) + '">' +
Util.esc(Orcamento.MODOS_CUSTO[ba.modoCusto].curto) + '</span>' : "") +
(ga.bdiDiferenciado ? ' <span class="g-pill" style="background:#0f766e22;--gp-t:#0d6a63;--gp-td:#5eead4;font-weight:700;font-size:10px" title="Este item usa o BDI diferenciado de fornecimento (' + Util.esc(Util.fmtNum(ga.bdiPct, 2)) + '%), não o BDI geral.">BDI dif.</span>'
: (ba.bdiDiferenciado === true ? ' <span class="g-pill" style="background:#b4530922;color:#b45309;font-weight:700;font-size:10px" title="Item marcado com BDI diferenciado, mas o BDI incide sobre o preço final (ou o percentual diferenciado está vazio): o diferenciado NÃO está sendo aplicado.">BDI dif. inativo</span>' : "")) + '</td>' +
'<td>' + Util.esc(Util.unidadeDe(ba.unidade, e)) + '</td>' +
'<td class="num"><input class="cell' + (ba.qtdPendente ? ' cell-erro' : '') + '" data-edit="quantidade" data-eta="' + N.id + '" data-itm="' + ba.id + '" value="' + (ba.qtdPendente ? '' : Util.fmtNum(ba.quantidade, 2)) + '"' +
(f && Licitacao.itemTravado(e, ba) ? ' readonly title="Item do órgão: quantidade travada no modo licitação (o preço é editável)."' : '') +
(ba.qtdPendente ? ' placeholder="pendente" title="QUANTIDADE PENDENTE — este item não está somando no total. Abra a memória de cálculo para calcular e lançar."' : '') + '></td>' +
'<td class="num"><input class="cell' + (Util.num(ba.custoUnitario) > 0 ? '' : ' cell-erro') + '" data-edit="custoUnitario" data-eta="' + N.id + '" data-itm="' + ba.id + '" value="' + Util.fmtNum(ba.custoUnitario, 2) + '"' +
(Util.num(ba.custoUnitario) > 0 ? '' : ' title="SEM PREÇO — informe o custo unitário. Orçamento com item zerado não gera proposta nem apresentação."') + '>' +
c._seloAjuste(N.id, ba) +
(typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.seloHtml(N.id, ba) : "") +
(f && f.porItem[ba.id]
? '<br><span class="pill lic-alerta" title="Preço unitário COM BDI de ' + Util.esc(Util.fmtMoeda(f.porItem[ba.id].precoUnit)) + ' acima da referência do órgão (' + Util.esc(Util.fmtMoeda(f.porItem[ba.id].refComBdi)) + ' com BDI). Não bloqueia; confira.">acima do órgão</span>' : '') + '</td>' +
c._celulasRefLinha(e, ga, v, G) +
'<td class="num">' + Util.fmtMoeda(ga.custoTotal) + '</td>' +
c._celulasCatLinha(v, F && F.porLinha[ba.id]) +
'<td class="num">' + Util.fmtMoeda(ga.precoTotal) + '</td>' +
'<td class="right pl-w1"><div class="acoes">' +
'<button class="btn sm ico" data-mover-item="' + N.id + '|' + ba.id + '|-1"' + (ca === 0 ? ' disabled title="Já é o primeiro item do grupo."' : ' title="Subir item"') + '>▲</button>' +
'<button class="btn sm ico" data-mover-item="' + N.id + '|' + ba.id + '|1"' + (ca === da - 1 ? ' disabled title="Já é o último item do grupo."' : ' title="Descer item"') + '>▼</button>' +
((e.bdiDiferenciado && Util.num(e.bdiDiferenciado.percentual) > 0) || ba.bdiDiferenciado === true
? '<button class="btn sm ico" data-bdi-dif="' + N.id + '|' + ba.id + '" aria-pressed="' + (ba.bdiDiferenciado === true ? 'true' : 'false') + '" title="' + (ba.bdiDiferenciado === true ? 'Usa o BDI diferenciado (fornecimento). Clique para voltar ao BDI geral.' : 'Usar o BDI diferenciado (fornecimento de materiais e equipamentos) neste item.') + '"' + (ba.bdiDiferenciado === true ? ' style="font-weight:700;color:#0f766e"' : '') + '>BDI</button>' : '') +
(V.length ? '<select class="cell sel-sub" data-item-sub="' + N.id + '|' + ba.id + '" title="Mover este item para outro grupo da etapa">' +
_.replace('value="' + (ea || "") + '"', 'value="' + (ea || "") + '" selected') + '</select>' : '') +
(q ? '<button class="btn sm ico" data-acao="pl-an-item" data-item="' + N.id + '|' + ba.id + '" aria-pressed="' + (r[ba.id] ? 'true' : 'false') + '" title="' + (r[ba.id] ? 'Fechar' : 'Abrir') + ' o analítico deste item">' + (r[ba.id] ? '\u25BE' : '\u25B8') + '</button>' : '') +
(typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.botaoHtml(N.id, ba) : "") +
(Util.num(ba.custoUnitario) > 0 && !(c._insSemPreco && c._insSemPreco(ba)) ? '' : '<button class="btn sm success" data-acao="item-compor-ia" data-item="' + N.id + '|' + ba.id + '" title="Gera a composição deste item com a IA: insumos, coeficientes e o preço das bases">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Compor com IA</button>') +
(ja || ka || la ? '<button class="btn sm" data-ver-insumos="' + Util.esc(ba.codigo) + '" data-vi-item="' + N.id + '|' + ba.id + '"' + ma + ' title="Analítico do item: os insumos e coeficientes desta composição — ver e ajustar">' + (typeof Icones !== 'undefined' ? Icones.get('buscar', 15) : '') + ' Analítico do item</button>' : '') +
'<button class="btn sm' + (ba.qtdPendente ? ' primary' : ' ico') + (!ba.qtdPendente && ba.memoriaCalculo ? ' primary' : '') + '" data-memoria="' + N.id + '|' + ba.id + '" title="' + (ba.qtdPendente ? 'CALCULAR A QUANTIDADE — descreva o serviço e o agente monta a conta' : 'Memória de cálculo do quantitativo (Lei 14.133) — sai na aba Memória do Excel') + '">' + (typeof Icones !== 'undefined' ? Icones.get('nota', 15) : '') + (ba.qtdPendente ? ' Calcular' : '') + '</button>' +
(f && Licitacao.itemTravado(e, ba)
? '<span class="pill" title="Item da planilha do órgão: não pode ser removido no modo licitação.">órgão</span>'
: '<button class="btn sm ico danger" data-del-item="' + N.id + '|' + ba.id + '" title="Remover item">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button>') + '</div></td></tr>';
if (ja) {
var Ba = c._insumosSemPrecoDe(ba.codigo);
if (Ba > 0) {
Aa += '<tr class="tr-aviso-insumo' + (va ? " oculta" : "") + (xa ? " abc-fora" : "") + '" data-etapa-linhas="' + ta + '"><td colspan="' + v.total + '">' + c._avisoInsumoHtml(ba.codigo, Ba) + '</td></tr>';
}
}
if (q && r[ba.id]) {
Aa += '<tr class="tr-analitico-inline' + (va ? " oculta" : "") + (xa ? " abc-fora" : "") + '" data-etapa-linhas="' + ta + '"><td colspan="' + v.total + '">' + c.renderAnaliticoItem(ba) + '</td></tr>';
}
return Aa;
}
Y.forEach(function (ba, ca) { t += aa(ba, ca, Y.length, ""); });
V.forEach(function (ba, ca) {
var da = J[ba.id] || { numero: "", custoTotal: 0, precoTotal: 0, qtdItens: 0 };
var ea = (typeof App !== "undefined" && App.etapaRecolhida) ? App.etapaRecolhida(e.id, ba.id) : false;
var fa = Z[ba.id] || [];
var ga = da.numero ? '<b>' + da.numero + '</b>'
: '<span class="muted" title="Recebe o número assim que tiver o primeiro item">—</span>';
t += '<tr class="etapa-row subetapa' + (S ? " oculta" : "") + '" data-etapa-linhas="' + N.id + '">' +
'<td data-toggle-etapa="' + ba.id + '" style="cursor:pointer" title="' + (ea ? "Expandir" : "Recolher") + ' esta sub etapa"><span data-chevron-etapa="' + ba.id + '">' + (ea ? "▸" : "▾") + '</span> ' + ga + '</td>' +
'<td colspan="' + (5 + v.nPre) + '" data-toggle-etapa="' + ba.id + '" style="cursor:pointer" title="' + (ea ? "Expandir" : "Recolher") + ' esta sub etapa">' + Util.esc(ba.nome) +
' <span class="muted" style="font-weight:400;font-size:11px">(' + da.qtdItens + (da.qtdItens === 1 ? " item" : " itens") + ')</span></td>' +
'<td class="num">' + Util.fmtMoeda(da.custoTotal) + '</td>' +
c._celulasCatSub(v, F && F.porSub[ba.id]) +
'<td class="num">' + Util.fmtMoeda(da.precoTotal) + '</td>' +
'<td class="right"><div class="acoes">' +
'<button class="btn sm ico" data-mover-sub="' + N.id + '|' + ba.id + '|-1"' + (ca === 0 ? ' disabled title="Já é a primeira sub etapa."' : ' title="Subir sub etapa"') + '>▲</button>' +
'<button class="btn sm ico" data-mover-sub="' + N.id + '|' + ba.id + '|1"' + (ca === V.length - 1 ? ' disabled title="Já é a última sub etapa."' : ' title="Descer sub etapa"') + '>▼</button>' +
'<button class="btn sm" data-add-item="' + N.id + '|' + ba.id + '">+ Item</button>' +
'<button class="btn sm ico" data-edit-sub="' + N.id + '|' + ba.id + '" title="Renomear sub etapa">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button>' +
'<button class="btn sm ico danger" data-del-sub="' + N.id + '|' + ba.id + '" title="Remover sub etapa (os itens voltam para a etapa)">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></div></td></tr>';
if (!fa.length) {
t += '<tr data-etapa-linhas="' + ba.id + ' ' + N.id + '"' + ((S || ea) ? ' class="oculta"' : "") + '><td></td><td colspan="' + (v.total - 1) + '" class="muted" style="font-size:12px">Sub etapa ainda sem itens — use <b>+ Item</b> na linha acima.</td></tr>';
}
fa.forEach(function (ha, ia) { t += aa(ha, ia, fa.length, ba.id); });
});
});
var L = A;
t += '</tbody><tfoot>';
if (!A.bdiNoPU) {
var M = v.cat ? '<td></td><td></td><td></td>' : '';
t += '<tr class="tot-linha"><td colspan="' + (6 + v.nPre) + '">Custo direto</td>' +
'<td class="num">' + Util.fmtMoeda(L.custoDireto) + '</td>' + M + '<td class="num">—</td><td></td></tr>' +
'<tr class="tot-linha"><td colspan="' + (6 + v.nPre) + '">BDI ' + Util.fmtPct(A.pct) + ' (sobre o preço final)</td>' +
'<td class="num">—</td>' + M + '<td class="num">' + Util.fmtMoeda(L.bdiValor) + '</td><td></td></tr>';
}
t += '<tr class="tot-geral"><td colspan="' + (6 + v.nPre) + '">TOTAL GERAL' +
'<span class="muted" style="font-weight:400;font-size:11px">' +
' — ' + A.qtdItens + (A.qtdItens === 1 ? " item" : " itens") +
" em " + A.qtdEtapas + (A.qtdEtapas === 1 ? " etapa" : " etapas") +
(A.qtdSubEtapas ? " e " + A.qtdSubEtapas + (A.qtdSubEtapas === 1 ? " sub etapa" : " sub etapas") : "") +
(A.bdiNoPU ? " · BDI " + Util.fmtPct(A.pct) + " embutido no preço unitário" : "") +
this._seloPrecisao(A.modo) +
'</span>' + (Orcamento.avisoTotalParcial && Orcamento.avisoTotalParcial(e) ? ' <b style="color:var(--perigo,#b42318);font-size:11px">' + Util.esc(Orcamento.avisoTotalParcial(e)) + '</b>' : '') + '</td>' +
'<td class="num">' + Util.fmtMoeda(L.custoDireto) + '</td>' +
c._celulasCatSub(v, F && F.total) +
'<td class="num">' + Util.fmtMoeda(L.precoVenda) + '</td><td></td></tr>' +
'</tfoot></table>';
t += w ? '</div></div></div>' : '</div></div>';
return t;
},
_fonteItem: function (e) {
var f = !!(e && e.codigo && e.codigo !== "—");
var g = String(e.origem || "").toUpperCase().trim();
var h = !e.baseFonte && g && g !== "PROPRIA" && !Orcamento.ehSinapi(g) &&
typeof Bases !== "undefined" && Bases.META && Bases.META[g] ? g : "";
var i = e.baseFonte || (Orcamento.ehSinapi(e.origem) ? "SINAPI" : (h || "PROPRIO"));
var j = Orcamento.ehSinapi(e.origem) && (!e.baseFonte || Orcamento.ehSinapi(e.baseFonte));
var k = i === "PROPRIA" && (typeof Bases !== "undefined") && (function () {
var m = Bases.obter("PROPRIA", e.codigo);
return !!(m && m.insumos && m.insumos.length);
})();
var l = !j && !k && f && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(i);
if (!j && !k && !l && f && Array.isArray(e.insumos) && e.insumos.length) k = true;
return {
fonte: i, ehSinapi: j, ehPropriaDet: k, ehBaseAna: l,
attrBase: l ? ' data-vi-base="' + Util.esc(String(i).toUpperCase()) + '"' : '',
pillCls: Orcamento.ehSinapi(i) ? "sinapi" : (i === "PROPRIO" ? "proprio" : String(i).toLowerCase()),
rotuloFonte: i === "SINAPI_DES" ? "desonerado" : ((typeof Bases !== "undefined" && Bases.rotuloCurto) ? Bases.rotuloCurto(i) : i)
};
},
_insumosSemPrecoDe: function (e) {
try {
if (typeof Analitico === "undefined" || !Analitico.carregado) return 0;
var f = Analitico.obter(e);
if (!f || !f.insumos || !f.insumos.length) return 0;
var g = (typeof Store !== "undefined" && Store.precosInsumos) ? Store.precosInsumos(Auth.empresaId()) : {};
var h = 0;
f.insumos.forEach(function (i) {
var j = g[String(i.codigo)] && Number(g[String(i.codigo)].preco) > 0;
if (!(Number(i.custoUnitario) > 0) && !j) h++;
});
return h;
} catch (i) { return 0; }
},
_avisoInsumoHtml: function (e, f) {
return '⚠ ' + f + ' insumo(s) desta composição sem preço coletado na sua região — ' +
'<b data-ver-insumos="' + Util.esc(e) + '">clique aqui para informar os valores manualmente</b>. A cotação fica salva para a sua empresa.';
},
_refreshAvisosInsumo: function () {
try {
var e = document.querySelectorAll("tr.tr-aviso-insumo");
for (var f = 0; f < e.length; f++) {
var g = e[f].querySelector("[data-ver-insumos]");
var h = g ? g.getAttribute("data-ver-insumos") : null;
if (!h) continue;
var i = c._insumosSemPrecoDe(h);
var j = e[f].querySelector("td");
if (i > 0) { if (j) j.innerHTML = c._avisoInsumoHtml(h, i); }
else if (e[f].parentNode) e[f].parentNode.removeChild(e[f]);
}
} catch (k) {}
},
datalistUnidades: function () {
var e = (typeof ComposicaoPropria !== "undefined" && ComposicaoPropria.unidadesSugeridas)
? ComposicaoPropria.unidadesSugeridas() : [];
if (!e.length) return "";
return '<datalist id="lista-unidades">' +
e.map(function (f) { return '<option value="' + Util.esc(f) + '">'; }).join("") +
'</datalist>';
},
renderCriadorComposicao: function (e) {
var f = function (l, m) { return (typeof Icones !== "undefined") ? Icones.get(l, m || 14) : ""; };
var g = e.comp;
var h = '<div class="tabs" style="margin-bottom:14px">' +
'<div class="tab ' + (e.passo === 1 ? "ativa" : "") + '">Passo 1 — Informações gerais</div>' +
'<div class="tab ' + (e.passo === 2 ? "ativa" : "") + '">Passo 2 — Estrutura e bases de referência</div></div>';
if (e.passo === 1) {
var i = ComposicaoPropria.GRUPOS.map(function (l) { return '<option value="' + Util.esc(l) + '"' + (g.grupo === l ? " selected" : "") + '>' + Util.esc(l) + '</option>'; }).join("");
h += '<div class="row">' +
'<div class="field"><label>Código *</label><input id="cp-codigo" value="' + Util.esc(g.codigo) + '"></div>' +
'<div class="field"><label>Código secundário (opcional)</label><input id="cp-codigosec" value="' + Util.esc(g.codigoSec || "") + '" placeholder="Seu código interno"></div></div>' +
'<div class="field"><label>Descrição do serviço *</label><input id="cp-descricao" value="' + Util.esc(g.descricao || "") + '" placeholder="Ex.: Assentamento de tubo PVC DN 100 com anel elástico, inclusive escavação"></div>' +
'<div class="row"><div class="field"><label>Tipo de composição (grupo) *</label><select id="cp-grupo"><option value="">— escolha —</option>' + i + '</select></div>' +
'<div class="field" style="max-width:140px"><label>Unidade *</label><input id="cp-unidade" list="lista-unidades" autocomplete="off" value="' + Util.esc(g.unidade || "") + '" placeholder="m², un, cx…">' + c.datalistUnidades() + '</div></div>' +
'<div class="row"><div class="field"><label>Estado (base de preços ativa)</label><input value="' + Util.esc(g.uf || "") + '" disabled title="A composição usa os preços da base ativa — troque o estado na tela Tabelas"></div>' +
'<div class="field"><label>Modelo de referência</label><div class="flex" style="gap:12px;padding-top:8px">' +
'<label style="cursor:pointer"><input type="radio" name="cp-modelo" value="SINAPI"' + (g.modeloRef !== "SICRO" ? " checked" : "") + '> SINAPI</label>' +
'<label style="cursor:pointer"><input type="radio" name="cp-modelo" value="SICRO"' + (g.modeloRef === "SICRO" ? " checked" : "") + '> SICRO3</label></div></div></div>' +
'<div class="field"><label>Método de cálculo</label>' +
'<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="truncar2"' + (g.metodo !== "arred2" && g.metodo !== "nenhum" ? " checked" : "") + '> Truncar em 2 casas decimais <span class="ow-selo" style="background:#16a34a;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;margin-left:6px">Padrão TCU</span></label>' +
'<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="arred2"' + (g.metodo === "arred2" ? " checked" : "") + '> Arredondar em 2 casas decimais</label>' +
'<label style="display:block;cursor:pointer;padding:3px 0"><input type="radio" name="cp-metodo" value="nenhum"' + (g.metodo === "nenhum" ? " checked" : "") + '> Não arredondar</label></div>' +
'<label style="cursor:pointer;display:inline-flex;align-items:center;gap:8px;margin:6px 0"><input type="checkbox" id="cp-mo"' + (g.maoDeObra ? " checked" : "") + '> Composição com mão de obra</label>' +
'<div class="field"><label>Observação</label><textarea id="cp-obs" rows="2">' + Util.esc(g.observacao || "") + '</textarea></div>' +
'<div class="field"><label>Planejamento e gestão</label><input id="cp-gestao" value="' + Util.esc(g.gestao || "") + '" placeholder="Responsável pelo planejamento e gestão (padrão: ⚙ Empresa)"></div>' +
'<div class="flex" style="gap:8px;margin-top:6px;flex-wrap:wrap">' +
'<button class="btn primary longo" data-acao="cp-agente">' + f("escopo") + 'Agente especialista — montar pela referência oficial</button>' +
'<button class="btn success" data-acao="cp-passo2" style="margin-left:auto">Próximo →</button></div>' +
'<p class="muted" style="font-size:11px;margin-top:8px">O agente lê a sua descrição, encontra a composição oficial mais parecida no detalhamento da sua UF e propõe a estrutura com <b>coeficientes reais</b> — nunca inventa código nem preço; você revisa tudo no passo 2.</p>';
} else {
var j = ComposicaoPropria.custo(g.insumos, g.metodo);
var k = (g.insumos || []).map(function (l, m) {
var n = (Number(l.coeficiente) || 0) * (Number(l.custoUnitario) || 0);
var o = !(Number(l.custoUnitario) > 0);
return '<tr>' +
'<td><span class="pill sinapi">' + Util.esc(l.codigo) + '</span></td>' +
'<td style="max-width:320px">' + Util.esc(l.descricao) + '</td>' +
'<td>' + Util.esc(Util.unidadeExibir(l.unidade)) + '</td>' +
'<td class="num"><input class="cell" data-cp-coef="' + m + '" value="' + Util.fmtNum(l.coeficiente, 4) + '" style="width:86px">' +
'<button class="btn sm ' + (l.memoria ? "success" : "ghost") + '" data-acao="cp-memoria" data-i="' + m + '" ' +
'style="font-size:10px;padding:1px 5px;margin-top:2px" title="' +
(l.memoria ? Util.esc(String(l.memoria).replace(/\n/g, " · ")) : "Justificar este coeficiente (calculadora ou texto)") + '">' +
(l.memoria ? "✓ justificado" : "por quê?") + '</button></td>' +
'<td class="num">' + (o
? '<input class="cell cell-erro" data-cp-preco="' + m + '" value="" placeholder="informe R$" title="Insumo sem preço coletado na sua região — informe a cotação (fica salva para a sua empresa)" style="width:96px">'
: Util.fmtMoeda(l.custoUnitario)) + '</td>' +
'<td>' + Util.esc(l.categoria || "") + '</td>' +
'<td class="num" data-cp-tot="' + m + '">' + Util.fmtMoeda(n) + '</td>' +
'<td><button class="btn sm ico danger" data-cp-del="' + m + '">' + (typeof Icones !== 'undefined' ? Icones.get('fechar', 15) : '') + '</button></td></tr>';
}).join("");
h += '<div class="muted" style="font-size:12px;margin-bottom:8px"><b>' + Util.esc(g.codigo) + '</b> — ' + Util.esc(g.descricao || "(sem descrição)") + ' · ' + Util.esc(Util.unidadeExibir(g.unidade) || "?") + (e.referencia ? ' · <span class="pill sinapi">ref. ' + Util.esc(e.referencia.codigo) + '</span>' : '') +
(g.gestao ? ' · Planejamento e gestão: <b>' + Util.esc(g.gestao) + '</b>' : '') + '</div>' +
'<div class="field"><label>Adicionar insumo/composição das bases reais (busque por código ou descrição)</label>' +
'<input id="cp-busca" placeholder="Ex.: 88316, servente, tubo pvc 100…"></div>' +
'<div id="cp-busca-res" style="max-height:180px;overflow-y:auto;margin-bottom:10px"></div>' +
'<table class="tbl"><thead><tr><th>Código</th><th>Insumo</th><th>Und</th><th class="num">Coef.</th><th class="num">Preço</th><th>Categoria</th><th class="num">Total</th><th></th></tr></thead>' +
'<tbody>' + (k || '<tr><td colspan="8" class="muted">Nenhum insumo ainda — busque acima ou use o Agente no passo 1.</td></tr>') + '</tbody></table>' +
'<div class="kpis" style="margin-top:12px">' +
'<div class="kpi"><div class="rotulo">Mão de obra</div><div class="num" id="cp-kpi-mo">' + Util.fmtMoeda(j.mo) + '</div></div>' +
'<div class="kpi"><div class="rotulo">Material</div><div class="num" id="cp-kpi-mat">' + Util.fmtMoeda(j.mat) + '</div></div>' +
'<div class="kpi"><div class="rotulo">Equipamento</div><div class="num" id="cp-kpi-eq">' + Util.fmtMoeda(j.eq) + '</div></div>' +
'<div class="kpi destaque"><div class="rotulo">Custo unitário (' + (g.metodo === "nenhum" ? "sem arredondar" : g.metodo === "arred2" ? "arredondado" : "truncado · TCU") + ')</div><div class="num destaque" id="cp-kpi-total">' + Util.fmtMoeda(j.total) + '</div></div></div>' +
'<div id="cp-valida" style="margin-top:10px"></div>' +
'<div class="flex" style="gap:8px;margin-top:10px">' +
'<button class="btn ghost" data-acao="cp-passo1">' + (typeof Icones !== 'undefined' ? Icones.get('voltar', 15) : '') + ' Voltar</button>' +
'<button class="btn success" data-acao="cp-salvar" style="margin-left:auto">' + f("check") + 'Validar e gravar na base própria</button></div>';
}
return h;
},
renderInsumos: function (e, f, g) {
g = g || null;
var h = !!(g && g.fonte);
var i = { MO: "Mão de obra", MAT: "Material", EQ: "Equipamento" };
var j = { MO: "MO", MAT: "MAT", EQ: "EQ" };
var k = { MO: "mo", MAT: "mat", EQ: "eq" };
function l(I) { return (typeof Icones !== 'undefined') ? Icones.get(I, 15) : ''; }
var m = h ? (g.uf || null) : ((typeof Analitico !== "undefined") ? Analitico.uf : null);
var n = h ? (g.avisos || []).join("") : (f && m && f !== m)
? '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + l('alerta') + '</span><div>Analítico de referência da UF <b>' + Util.esc(m) + '</b> (a base ativa é <b>' + Util.esc(f) + '</b>). Coeficientes são nacionais; os preços exibidos aqui são da UF de referência.</div></div>'
: '';
var o = (g && g.trilha) || [];
var p = '';
if (o.length) {
p = '<nav class="an-trilha" aria-label="Caminho das composições"><button type="button" class="btn ghost" data-an-voltar>' + l('voltar') + ' Voltar</button><ol>' +
o.map(function (I) { return '<li>' + Util.esc(I) + '</li>'; }).join("") +
'<li aria-current="page">' + Util.esc(e.codigo) + '</li></ol></nav>';
}
var q = '<div class="an-res"><div class="an-id"><span class="an-cod">' + Util.esc(e.codigo) + '</span>' +
(e.unidade ? '<span class="an-meta">Unidade ' + Util.esc(Util.unidadeExibir(e.unidade)) + '</span>' : '') +
(e.grupo ? '<span class="an-meta">' + Util.esc(e.grupo) + '</span>' : '') + '</div>' +
'<p class="an-desc-comp">' + Util.esc(e.descricao) + '</p>' +
(e.gestao ? '<p class="an-meta" data-cp-gestao-ver>Planejamento e gestão: <b>' + Util.esc(e.gestao) + '</b></p>' : '') + '</div>';
var r = Util.num(e.custoMO), s = Util.num(e.custoMAT), t = Util.num(e.custoEQ);
var u = r + s + t;
function v(I) { return u > 0 ? Util.fmtNum(I / u * 100, 0) + "%" : ""; }
function w(I, J, K) {
return '<div class="an-t"><span class="an-t-r"><i class="an-pt ' + I + '" aria-hidden="true"></i>' + J + '</span>' +
'<span class="an-t-v">' + Util.fmtMoeda(K) + '</span><span class="an-t-p">' + v(K) + '</span></div>';
}
var x = '<div class="an-tot" role="group" aria-label="Custo unitário por categoria">' +
w("mo", "Mão de obra", r) + w("mat", "Material", s) + w("eq", "Equipamento", t) +
'<div class="an-t an-t-final"><span class="an-t-r">Custo unitário</span><span class="an-t-v">' + Util.fmtMoeda(e.custoUnitario) + '</span></div></div>';
if (u > 0) {
x += '<div class="an-barra" role="img" aria-label="Proporção do custo: mão de obra ' + v(r) + ', material ' + v(s) + ', equipamento ' + v(t) + '">' +
(r > 0 ? '<i class="mo" style="flex-grow:' + r + '"></i>' : '') +
(s > 0 ? '<i class="mat" style="flex-grow:' + s + '"></i>' : '') +
(t > 0 ? '<i class="eq" style="flex-grow:' + t + '"></i>' : '') + '</div>';
}
var y = {};
try { if (typeof Store !== "undefined" && Store.precosInsumos) y = Store.precosInsumos(Auth.empresaId()); } catch (I) {}
var z = 0, A = false, B = 0;
var C = "";
Util.arr(e.insumos).forEach(function (I) {
var J = (I.tipo === "COMPOSICAO");
var K = !Util.num(I.custoUnitario);
var L = K ? y[String(I.codigo)] : null;
var M, N, O = "";
if (!K) {
z += Util.num(I.custoTotal);
M = Util.fmtNum(I.custoUnitario, 2);
N = Util.fmtNum(I.custoTotal, 2);
} else if (L && Util.num(L.preco) > 0) {
A = true;
var P = Util.num(I.coeficiente) * Util.num(L.preco);
z += P;
M = '<input class="preco-user" data-preco-insumo="' + Util.esc(I.codigo) + '" value="' + Util.fmtNum(L.preco, 2) + '" aria-label="Preço informado por você para ' + Util.esc(I.codigo) + '" title="Preço informado por você — edite ou apague para voltar a pendente">';
N = Util.fmtNum(P, 2) + ' <span class="selo-user" title="Calculado com o preço que você informou">' + l('pessoa') + '</span>';
} else {
A = true; B++;
O = " lin-pendente";
M = '<input class="preco-user pendente" data-preco-insumo="' + Util.esc(I.codigo) + '" placeholder="informe R$" aria-label="Informe o preço de ' + Util.esc(I.codigo) + '" title="Preço não coletado pelo SINAPI nesta UF — informe a sua cotação">';
N = '<span class="txt-pendente">' + l('alerta') + ' sem preço</span>';
}
var Q = J
? '<a href="javascript:void 0" class="cod-link" data-ver-insumos="' + Util.esc(I.codigo) + '" data-vi-nav="1"' + (h ? ' data-vi-base="' + Util.esc(g.fonte) + '"' : '') + ' title="Abrir o analítico da composição ' + Util.esc(I.codigo) + '">' + Util.esc(I.codigo) + '</a><span class="an-tag">Comp.</span>'
: '<span class="an-cod-ins">' + Util.esc(I.codigo) + '</span>';
var R = Util.unidadeExibir(I.unidade);
var S = Util.esc(I.descricao);
var T = I.memoria ? String(I.memoria).replace(/\n/g, " · ") : "";
var U = String(I.categoria || "");
var V = (g && g.embutido) ? c._coefTexto(I.coeficiente) : c._celCoeficiente(I);
C += '<tr class="' + (J ? "lin-sub" : "lin-ins") + O + '">' +
'<td class="an-c-cod">' + Q + '</td>' +
'<td class="an-c-desc"><button type="button" class="an-desc" data-an-desc aria-expanded="false" title="' + S + '">' + S + '</button>' +
(T ? '<span class="an-memo" title="' + Util.esc(T) + '">' + Util.esc(T.slice(0, 140)) + '</span>' : '') + '</td>' +
'<td class="an-c-und">' + Util.esc(R) + '</td>' +
'<td class="num an-c-coef' + (V.indexOf("<input") > -1 ? " an-ed" : "") + '" data-rot="Coeficiente' + (V.indexOf("<input") > -1 && R ? " (" + Util.esc(R) + ")" : "") + '" data-und="' + Util.esc(R) + '">' + V + '</td>' +
'<td class="num an-c-unit" data-rot="Unitário (R$)">' + M + '</td>' +
'<td class="num an-c-tot" data-rot="Total (R$)">' + N + '</td>' +
'<td class="an-c-cat"><span class="an-cat ' + (k[U] || "") + '" title="' + Util.esc(i[U] || U) + '">' + Util.esc(j[U] || U) + '</span></td></tr>';
});
if (!C) C = '<tr class="an-vazio"><td colspan="7">Esta composição não traz insumos no detalhamento.</td></tr>';
var D = '<div class="an-rolagem"><table class="tbl-analitico an-tab"><thead><tr>' +
'<th scope="col" class="an-c-cod">Código</th><th scope="col" class="an-c-desc">Insumo</th><th scope="col" class="an-c-und">Und</th>' +
'<th scope="col" class="num">Coef.</th><th scope="col" class="num">Custo unit. (R$)</th><th scope="col" class="num">Custo total (R$)</th><th scope="col" class="an-c-cat">Categoria</th></tr></thead>' +
'<tbody>' + C + '</tbody></table></div>';
var E = '';
if (B > 0) {
E += '<div class="an-aviso an-erro" role="alert"><span class="an-aviso-ic">' + l('alerta') + '</span><div><b>' + B + ' insumo(s) sem preço coletado' + (m ? ' em ' + Util.esc(m) : '') + '.</b> ' +
'Informe a sua cotação nos campos <b>“informe R$”</b> — o valor fica salvo para a sua empresa e vale em toda composição que usa o insumo. ' +
'Orçamento com item zerado <b>não pode ser finalizado</b>.</div></div>';
}
var F = Util.num(e.custoUnitario);
var G = '';
if (h) {
if (e.confere === false && F > 0) {
E += '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + l('alerta') + '</span><div><b>A soma dos insumos publicada pelo órgão (' + Util.fmtMoeda(e.somaInsumos) + ') difere do preço oficial da composição (' +
Util.fmtMoeda(F) + ') em ' + Util.fmtMoeda(e.diferenca) + '.</b> Seu orçamento usa o preço oficial. ' +
'A diferença vem da própria publicação (arredondamento ou item que o órgão não detalha).</div></div>';
}
if (e.obs) E += '<p class="an-nota">' + Util.esc(e.obs) + '</p>';
G = 'Base analítica ' + Util.esc(g.rotulo || g.fonte || "") +
(g.competencia ? ' ' + Util.esc(g.competencia) : '') + (g.uf ? ' / ' + Util.esc(g.uf) : '') +
'. Coeficientes como o órgão publica. Clique no código de uma composição para abrir o detalhamento dela. O orçamento usa o preço oficial da composição.';
} else {
if (!F && typeof Sinapi !== "undefined" && Sinapi.obter) {
var H = Sinapi.obter(e.codigo);
if (H) F = Util.num(H.custoUnitario);
}
if (A && F > 0 && z < F * 0.98) {
E += '<div class="an-aviso" role="note"><span class="an-aviso-ic">' + l('alerta') + '</span><div><b>Detalhamento parcial nesta UF:</b> o SINAPI não coletou o preço de parte dos insumos ' +
(m ? 'em <b>' + Util.esc(m) + '</b>' : 'nesta região') +
'. A soma exibida (' + Util.fmtMoeda(z) + ') fica abaixo do preço oficial da composição (<b>' + Util.fmtMoeda(F) + '</b>), que é o valor usado no seu orçamento.</div></div>';
}
G = 'Base analítica SINAPI ' +
(typeof Analitico !== "undefined" ? (Analitico.competencia || "") + " / " + (Analitico.uf || "") : "") +
'. Clique no código de uma composição para abrir o detalhamento dela. O orçamento usa o preço da sua competência.';
}
return '<div class="an">' + p + q + x + n + E + D + '<p class="an-fonte">' + G + '</p></div>';
},
renderQuadroAjustes: function (e, f) {
var g = (typeof Licitacao !== "undefined" && Licitacao.justificativaBases) ? Licitacao.justificativaBases(e) : [];
var h = "";
if (g.length) {
h = '<h3 style="font-size:13px;margin:12px 0 6px">Base de preço diferente da exigida pelo edital</h3>' +
'<table class="prop-tbl"><thead><tr><th>Exigida pelo edital</th><th>Usada nos preços</th><th>Motivo e registro</th></tr></thead><tbody>' +
g.map(function (m) {
return "<tr><td>" + Util.esc(m.exigida) + "</td><td><b>" + Util.esc(m.usada) + "</b></td><td>" +
Util.esc((m.motivo ? m.motivo + ". " : "") + "Escolha registrada" + (m.por ? " por " + m.por : "") + (m.em ? " em " + m.em : "") + ".") + "</td></tr>";
}).join("") + "</tbody></table>";
}
if (typeof Ajustes === "undefined" || !Ajustes.resumo) {
return h ? '<h2 class="rel-tit">' + (f ? f + ". " : "") + 'Quadro de Justificativa de Preços</h2>' + h : "";
}
var i = Ajustes.resumo(e);
if (!i.n) {
return h ? '<h2 class="rel-tit">' + (f ? f + ". " : "") + 'Quadro de Justificativa de Preços</h2>' +
'<p class="muted" style="margin:-6px 0 10px;font-size:12px">Nenhum item com preço diferente do da base de referência ' + Util.esc(Orcamento.basesUsadasTexto(e)) + '.</p>' + h : "";
}
var j = i.itens.filter(function (m) { return m.preco && m.preco.dif > 0 && !m.preco.motivo; }).length;
var k = {};
try {
Util.arr(Orcamento.calcular(e).linhas).forEach(function (m) {
if (m && m.itemId) k[m.itemId] = m.numero || "";
});
} catch (m) {}
var l = '<h2 class="rel-tit">' + (f ? f + ". " : "") +
'Quadro de Justificativa de Preços</h2>';
l += '<p class="muted" style="margin:-6px 0 10px;font-size:12px">' +
'<b>' + i.n + '</b> item(ns) com preço diferente do da base de referência' +
(i.nCoeficientes ? ', e <b>' + i.nCoeficientes + '</b> coeficiente(s) de composição ajustado(s)' : '') +
'. Os demais itens do orçamento seguem integralmente o preço da base ' +
Util.esc(Orcamento.basesUsadasTexto(e)) + '. Ordenado pelo impacto em reais.</p>';
l += '<table class="prop-tbl"><thead><tr>' +
'<th>Item</th><th>Código</th><th>Descrição</th><th class="r">Qtd</th>' +
'<th class="r">Preço da base</th><th class="r">Preço adotado</th>' +
'<th class="r">Var.</th><th class="r">Impacto</th><th>Justificativa</th>' +
'</tr></thead><tbody>';
i.itens.forEach(function (m) {
var n = m.preco;
var o = m.deltas.filter(function (q) { return q.coeficiente; });
var p = (n && n.motivo) || (m.deltas[0] && m.deltas[0].motivo) || "";
l += '<tr>' +
'<td>' + Util.esc(k[m.itemId] || "") + '</td>' +
'<td>' + Util.esc(m.codigo) + '</td>' +
'<td>' + Util.esc(Util.fixEnc(m.descricao)) +
(o.length ? '<br><span class="muted" style="font-size:10.5px">' + o.length +
' coeficiente(s) ajustado(s): ' +
Util.esc(o.map(function (q) {
return String(q.campo).slice(5) + " " + Ajustes.fmtN(q.base, 4) + "→" + Ajustes.fmtN(q.atual, 4);
}).join(" · ")) + '</span>' : '') + '</td>' +
'<td class="r">' + Util.fmtNum(m.quantidade, 2) + ' ' + Util.esc(Util.unidadeExibir(m.unidade)) + '</td>' +
(n
? '<td class="r">' + (n.semBase ? "—" : Util.fmtMoeda(n.base)) + '</td>' +
'<td class="r"><b>' + Util.fmtMoeda(n.atual) + '</b></td>' +
'<td class="r">' + (n.semBase ? "sem preço na base" : Ajustes.fmtPct(n.pct)) + '</td>' +
'<td class="r">' + (m.impacto > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(m.impacto)) + '</td>'
: '<td class="r">—</td><td class="r">—</td><td class="r">—</td><td class="r">—</td>') +
'<td>' + (p ? Util.esc(p)
: '<span style="font-style:italic">' + (n && n.dif > 0 ? "a justificar" : "—") + '</span>') + '</td>' +
'</tr>';
});
l += '<tr class="sub"><td colspan="7">Efeito líquido das alterações sobre o custo direto</td>' +
'<td class="r"><b>' + (i.impacto > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(i.impacto)) + '</b>' +
(i.pct == null ? "" : '<br><span class="muted" style="font-size:10.5px">' + Ajustes.fmtPct(i.pct) +
' sobre estes itens</span>') + '</td><td></td></tr>';
l += '</tbody></table>';
if (j) {
l += '<p class="muted" style="font-size:11.5px;margin-top:6px">' +
'<b>' + j + '</b> item(ns) acima do preço de referência ainda sem justificativa registrada.</p>';
}
return l + h;
},
_coefTexto: function (e) {
var f = Util.num(e);
return Util.fmtNum(f, Math.abs(Math.round(f * 1e4) / 1e4 - f) < 1e-9 ? 4 : 8);
},
_analiticoDoItem: function (e) {
var f = null, g = String(e.codigo || ""), h = null;
if (Array.isArray(e.insumos) && e.insumos.length) f = e.insumos;
else if (g && g !== "—") {
try {
var i = e.baseFonte || (Orcamento.ehSinapi(e.origem) ? "SINAPI" : "PROPRIO");
var j = String(e.baseFonte || (Orcamento.ehSinapi(e.origem) ? "" : (e.origem || ""))).toUpperCase().trim();
if (i === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) h = Bases.obter("PROPRIA", g);
else if (j && j !== "PROPRIA" && j !== "PROPRIO" && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(j)) {
var k = AnaliticoBases.meta(j);
var l = AnaliticoBases.baseInstalada(j);
if (k && l && !AnaliticoBases.regimeDiverge(k, l) && AnaliticoBases.conferirCompetencia(k, l).mesmo) h = AnaliticoBases.obter(j, g);
}
else if (Orcamento.ehSinapi(i) && typeof Analitico !== "undefined" && Analitico.carregado && Analitico.obter) {
var m = !(typeof e.desonerado === "boolean" && Analitico.desonerado !== null && Analitico.desonerado !== undefined && Analitico.desonerado !== e.desonerado);
if (m) h = Analitico.obter(g);
}
} catch (r) { h = null; }
if (h && Array.isArray(h.insumos) && h.insumos.length) f = h.insumos;
}
if (!f) return null;
var n = e.coeficientes || {};
var o = { MO: 0, MAT: 1, EQ: 2 }, p = { MO: 0, MAT: 0, EQ: 0 };
var q = f.filter(function (r) { return r && typeof r === "object"; }).map(function (r, s) {
var t = {}, u;
for (u in r) t[u] = r[u];
if (!(Array.isArray(e.insumos) && e.insumos.length) && String(t.codigo) in n) t.coeficiente = Util.num(n[String(t.codigo)]);
t.custoTotal = Util.num(t.coeficiente) * Util.num(t.custoUnitario);
var v = String(t.categoria || "").toUpperCase();
if (p[v] !== undefined && String(t.tipo || "").toUpperCase() !== "COMPOSICAO") p[v] += t.custoTotal;
t._k = s;
return t;
});
q.sort(function (r, s) {
var t = o[String(r.categoria || "").toUpperCase()], u = o[String(s.categoria || "").toUpperCase()];
t = t === undefined ? 3 : t; u = u === undefined ? 3 : u;
return t !== u ? t - u : r._k - s._k;
});
return { codigo: e.codigo, descricao: e.descricao, unidade: e.unidade, custoUnitario: Util.num(e.custoUnitario),
custoMO: p.MO, custoMAT: p.MAT, custoEQ: p.EQ, insumos: q };
},
renderAnaliticoItem: function (e) {
var f = c._analiticoDoItem(e);
if (!f) {
var g = String(e.baseFonte || (Orcamento.ehSinapi(e.origem) ? "" : (e.origem || ""))).toUpperCase().trim();
if (g && e.codigo && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(g) && !AnaliticoBases.semPublicacao(g) && !AnaliticoBases.meta(g) && AnaliticoBases.baseInstalada(g)) {
var h = (c._anaEmbSt = c._anaEmbSt || {})[g];
if (!h || (h.falhou && Date.now() - h.quando > 60000)) {
c._anaEmbSt[g] = { quando: Date.now() };
AnaliticoBases.carregar(g).then(function () {
delete c._anaEmbSt[g];
try { if (typeof App !== "undefined" && App.render) (App.renderFundo || App.render).call(App); } catch (l) {}
}, function () { c._anaEmbSt[g] = { falhou: true, quando: Date.now() }; });
}
if (!c._anaEmbSt[g] || !c._anaEmbSt[g].falhou) return '<p class="muted" style="margin:6px 4px;font-size:12px">Abrindo a composição na base ' + Util.esc(g) + '…</p>';
}
if (g && e.codigo && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(g) && AnaliticoBases.meta(g)) {
return '<p class="muted" style="margin:6px 4px;font-size:12px">O código ' + Util.esc(String(e.codigo)) + ' não tem composição detalhada na base ' + Util.esc(g) + ' (ou ela é de outro regime). O preço do item é o da planilha.</p>';
}
return '<p class="muted" style="margin:6px 4px;font-size:12px">Composição não carregada neste item (preço lançado à mão ou base ainda não aberta). Use o botão "Analítico do item" para carregá-la.</p>';
}
var i = (typeof App !== "undefined" && App.orcAtual && App.orcAtual.uf) ? String(App.orcAtual.uf).toUpperCase() : null;
var j = String(e.baseFonte || e.origem || "").toUpperCase();
if (Array.isArray(e.insumos) && e.insumos.length && j && !/SINAPI/.test(j)) {
return '<div class="an-embutido">' + c.renderInsumos(f, i, { embutido: true, fonte: j, uf: i,
rotulo: j + " (composição publicada pelo órgão)", avisos: [] }) + '</div>';
}
if (j && !/SINAPI|PROPRI/.test(j) && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(j)) {
return '<div class="an-embutido">' + c.renderInsumos(f, i, { embutido: true, fonte: j, uf: i,
rotulo: j + " (tabela de referência, pelo código)", avisos: [] }) + '</div>';
}
var k = i || (typeof App !== "undefined" && App._baseUf) || (typeof Sinapi !== "undefined" ? Sinapi.uf : null) || null;
return '<div class="an-embutido">' + c.renderInsumos(f, k, { embutido: true }) + '</div>';
},
_celCoeficiente: function (e) {
var f = c._ajusteCtx;
var g = String(e.codigo || "");
if (!f || !f.item || typeof Ajustes === "undefined") return Util.fmtNum(e.coeficiente, 4);
var h = f.item.coeficientes || {};
var i = (g in h) ? Util.num(h[g]) : Util.num(e.coeficiente);
var j = Ajustes.delta(f.item, "coef:" + g, i);
var k = '<input class="cell coef-edit' + (j ? " mexido" : "") + '" data-coef-aj="' + Util.esc(g) +
'" value="' + Util.fmtNum(i, 4) + '" style="width:82px"' +
' title="Coeficiente da composição. Altere para a produtividade da sua equipe — a referência da base fica guardada.">';
if (j) {
k += '<button class="selo-ajuste ' + (j.dif > 0 ? "sobe" : "desce") + '" data-coef-restaurar="' + Util.esc(g) + '"' +
' title="Era ' + Ajustes.fmtN(j.base, 4) + ' na base. Clique para restaurar.">' + Util.esc(Ajustes.selo(j)) + '</button>';
}
return k;
},
_menuColunas: function (e, f) {
var g = (typeof App !== "undefined") ? !!App._colMenuAberto : false;
var h = Colunas.layout(e), i = Colunas.cfg(e);
var j = false;
if (g) { try { j = Colunas.temReferencia(e, f); } catch (n) { j = false; } }
var k = (h.pubdi ? 1 : 0) + (h.cat ? 1 : 0) + (h.ref ? 1 : 0);
var l = function (n, o, p, q, r) {
return '<label class="col-op" title="' + Util.esc(q) + '"><input type="checkbox" data-acao="col-grupo" data-col="' + n + '"' + (o ? ' checked' : '') + (r ? ' disabled' : '') + '> ' + Util.esc(p) + '</label>';
};
var m = '<div class="col-menu"><button class="btn sm ' + (g || k ? 'primary' : 'ghost') + '" data-acao="col-menu" aria-expanded="' + (g ? 'true' : 'false') + '" title="Mostrar ou ocultar as colunas extras da planilha: preço c/ BDI, custo MO/MAT/EQ e preço de referência. A escolha fica salva neste orçamento e vale também no relatório e no laudo.">' +
(typeof Icones !== 'undefined' ? Icones.get('lista', 15) : '') + ' Colunas' + (k ? ' (' + k + ')' : '') + '</button>';
if (g) {
m += '<div class="col-pop" role="dialog" aria-label="Colunas da planilha">' +
'<div class="col-pop-tit">Colunas extras <span class="muted">— planilha, relatório e laudo</span></div>' +
l("pubdi", h.pubdi, Colunas.GRUPOS[0].rotulo, Colunas.GRUPOS[0].ajuda, false) +
l("cat", h.cat, Colunas.GRUPOS[1].rotulo, Colunas.GRUPOS[1].ajuda, false) +
l("ref", h.ref, Colunas.GRUPOS[2].rotulo, j ? Colunas.GRUPOS[2].ajuda : "Este orçamento não tem preço de referência de órgão (ele vem no pacote do CertamePRO).", !j && i.ref !== true && !h.ref) +
'<div class="col-lim"><label>Verde até <input class="cell" data-col-limite="1" value="' + Util.esc(Util.fmtNum(Colunas.limite(e), 1)) + '" inputmode="decimal" size="4"> % acima da referência</label></div>' +
'<div class="col-pop-rod"><button class="btn sm ghost" data-acao="col-padrao" title="Volta ao padrão: colunas ocultas (em licitação, aparecem o preço c/ BDI e o de referência)">Voltar ao padrão</button> <button class="btn sm" data-acao="col-menu">Fechar</button></div>' +
'</div>';
}
return m + '</div>';
},
_fmtCelulaCat: function (e) { return Util.fmtMoeda(e); },
_celulasCatSub: function (e, f) {
if (!e.cat) return '';
if (!f) return '<td></td><td></td><td></td>';
var g = f.sem ? ' title="' + f.sem + (f.sem === 1 ? ' item sem' : ' itens sem') + ' analítico (sem discriminação MO/MAT/EQ) ficou' + (f.sem === 1 ? '' : 'ram') + ' fora deste subtotal — nada é rateado."' : '';
var h = f.sem ? '<sup class="muted">*</sup>' : '';
var i = function (j) { return '<td class="num"' + g + '>' + Util.fmtMoeda(j) + h + '</td>'; };
return i(f.mo) + i(f.mat) + i(f.eq);
},
_celulasCatLinha: function (e, f) {
if (!e.cat) return '';
if (!f || !f.tem) {
var g = (f && f.motivo ? f.motivo + ' ' : 'Item sem analítico. ') + 'Sem discriminação MO/MAT/EQ, o sistema não faz rateio.';
var h = '<td class="num muted" title="' + Util.esc(g) + '">—</td>';
return h + h + h;
}
var i = (typeof Colunas !== "undefined" && Colunas.textoOrigem) ? Colunas.textoOrigem(f) : '';
var j = i ? ' title="' + Util.esc(i) + '"' : '';
return '<td class="num"' + j + '>' + Util.fmtMoeda(f.mo) + '</td><td class="num"' + j + '>' + Util.fmtMoeda(f.mat) + '</td><td class="num"' + j + '>' + Util.fmtMoeda(f.eq) + '</td>';
},
_faixaCobCat: function (e) {
if (!e || !e.n || typeof Colunas === "undefined") return '';
var f = (e.carregando || []).length ? ' · <span class="col-cob-car">carregando analítico ' + Util.esc(e.carregando.join(", ")) + '…</span>' : '';
var g = e.sem ? ' <button class="btn sm ghost" data-acao="col-cat-sem" title="' + Util.esc(Colunas.textoMotivos(e)) + '">ver quais</button>' : '';
return '<div class="col-cob muted" style="font-size:12.5px;margin:4px 0 6px">Custo MO/MAT/EQ: <b>' + Util.esc(Colunas.textoCobertura(e)) + '</b>' + f + g + '</div>';
},
_celulasRefLinha: function (e, f, g, h) {
if (typeof Colunas === "undefined") return '';
var i = '';
if (g.pubdi) i += '<td class="num col-nosso">' + Util.fmtMoeda(Colunas.precoUnitComBdi(e, f)) + '</td>';
if (g.ref) {
var j = h[f.itemId];
if (!j) {
i += '<td class="num muted" title="Item sem preço de referência do órgão.">—</td><td class="num muted">—</td>';
} else {
var k = j.tipo === "semBdi";
var l = 'Referência do órgão: ' + Util.fmtMoeda(j.ref) + (k ? ' (sem BDI)' : ' (com BDI)') + (j.origem ? ' · ' + j.origem : '') +
' · nosso: ' + Util.fmtMoeda(j.nosso) + (k ? ' (custo sem BDI)' : ' (com BDI)') + (j.bdiAssumido ? ' · BDI da referência estimado pelo BDI deste orçamento' : '');
i += '<td class="num col-ref" title="' + Util.esc(l) + '">' + Util.fmtMoeda(j.ref) + (k ? ' <span class="muted ref-sbdi">s/ BDI</span>' : '') + '</td>' +
'<td class="num"><span class="dif dif-' + j.faixa + '" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA + '. ' + l) + '">' + Util.esc(j.texto) + '</span></td>';
}
}
return i;
},
_seloAjuste: function (e, f) {
if (typeof Ajustes === "undefined" || !Ajustes.delta) return "";
var g = Ajustes.delta(f, "custoUnitario", f.custoUnitario);
var h = Ajustes.campos(f).filter(function (k) { return k.indexOf("coef:") === 0; }).length;
if (!g && !h) return "";
var i = "";
if (g) {
var j = g.semBase ? "novo" : (g.dif > 0 ? "sobe" : "desce");
i += '<button class="selo-ajuste ' + j + '" data-ajuste="' + e + '|' + f.id + '"' +
' title="' + Util.esc(Ajustes.frase(g)) + ' Clique para ver e restaurar.">' +
Util.esc(Ajustes.selo(g)) + '</button>';
}
if (h) {
i += '<button class="selo-ajuste coef" data-ajuste="' + e + '|' + f.id + '"' +
' title="' + h + ' coeficiente(s) desta composição alterado(s) por você. Clique para ver e restaurar.">' +
h + ' coef.</button>';
}
return i;
},
_faixaAjustes: function (e) {
if (typeof Ajustes === "undefined" || !Ajustes.resumo) return "";
var f = Ajustes.resumo(e);
if (!f.n) return "";
var g = f.impacto > 0 ? "acima" : (f.impacto < 0 ? "abaixo" : "no mesmo valor");
var h = f.pct == null ? "" : " (" + Ajustes.fmtPct(f.pct) + ")";
return '<div class="faixa-ajustes">' +
'<span class="fa-ico">' + (typeof Icones !== "undefined" ? Icones.get("editar", 16) : "") + '</span>' +
'<span class="fa-txt"><b>' + f.n + ' item(ns) com valor alterado por você</b> — ' +
(f.impacto === 0 ? 'as alterações se anulam, o total fica ' + g :
'somam <b>' + Util.fmtMoeda(Math.abs(f.impacto)) + '</b> ' + g + ' do preço da base' + h) +
(f.nCoeficientes ? ' · ' + f.nCoeficientes + ' coeficiente(s) ajustado(s)' : '') +
'</span>' +
'<button class="btn sm" data-ajustes-lista="1">Ver todos</button></div>';
},
renderInsumosOrc: function (e) {
var f = b();
if (typeof InsumosOrc === "undefined") return f.vazio({ icone: "insumo", titulo: "Módulo de insumos indisponível" });
if (!(e.etapas || []).length) return f.vazio({ icone: "insumo", titulo: "Sem itens para abrir em insumos",
texto: "Monte a planilha primeiro: cada serviço lançado vira material, mão de obra e equipamento aqui." });
var g = (typeof Orcamento !== "undefined") ? Orcamento.linhas(e) : [];
var h = App._insumosOrcResolver();
var i = (typeof Analitico !== "undefined" && Analitico.carregado);
if (!i && h.precisaAnalitico(g)) {
return f.vazio({ icone: "insumo", titulo: "Abrir o orçamento em insumos",
texto: "Para listar o material da obra e montar a curva ABC, é preciso carregar a base analítica do estado — são cerca de 17 MB, e só na primeira vez.",
acaoHtml: '<button class="btn primary" data-acao="insumos-carregar-base">Carregar a base e abrir</button>' });
}
var j = h.basesEstaduaisPendentes ? h.basesEstaduaisPendentes(g) : [];
if (j.length) {
var k = e.id;
App._anaBasesGarantir(j, function () {
if (App.orcAtual && App.orcAtual.id === k && document.getElementById("ins-busca")) (App.renderFundo || App.render).call(App);
});
h = App._insumosOrcResolver();
}
var l = InsumosOrc.consolidar(g, h.obter, { motivoSem: h.motivoSem });
var m = InsumosOrc.resumoABC(l);
var n = App._insumosOrcFiltro || { busca: "", cat: "TODAS" };
var o = InsumosOrc.filtrar(l.insumos, n.busca, n.cat);
var p = this;
var q = f.filtros([
'<div class="field"><label>Buscar</label><input type="search" id="ins-busca" placeholder="Buscar insumo ou código…" value="' + Util.esc(n.busca) + '"></div>',
'<div class="field"><label>Categoria</label><select id="ins-cat"><option value="TODAS">Todas as categorias</option>'
+ '<option value="MAT"' + (n.cat === "MAT" ? " selected" : "") + '>Só material</option>'
+ '<option value="MO"' + (n.cat === "MO" ? " selected" : "") + '>Só mão de obra</option>'
+ '<option value="EQ"' + (n.cat === "EQ" ? " selected" : "") + '>Só equipamento</option></select></div>'
], { direitaHtml: '<button class="btn sm" data-acao="insumos-csv">Exportar CSV</button>' });
var r = "Cobertura " + Util.fmtNum(l.cobertura, 1) + "%" +
(l.naoDetalhado.length ? " (" + l.naoDetalhado.length + " item(ns) fora da lista — ver abaixo)" : " (todo o orçamento abriu em insumo)") +
" · " + l.nInsumos + " insumos diferentes de " + l.nLinhas + " serviço(s) · custo direto aberto " + Util.fmtMoeda(l.somaInsumos) +
" · classe A: " + m.A.n + " insumo(s), " + Util.fmtMoeda(m.A.valor) + " — os que levam 80% do dinheiro";
var s;
if (!o.length) {
s = f.vazio({ icone: "buscar", titulo: "Nenhum insumo neste recorte", texto: "Tire o filtro para ver a lista inteira." });
} else {
s = '<table class="tbl"><thead><tr>'
+ '<th style="width:44px">ABC</th><th>Insumo</th><th>Un</th>'
+ '<th class="num">Quantidade</th><th class="num">Custo unit.</th><th class="num">Custo total</th>'
+ '<th class="num">% do custo</th></tr></thead><tbody>';
o.forEach(function (x) {
s += '<tr><td><span class="ins-abc ins-' + x.classe + '">' + x.classe + '</span></td>'
+ '<td><b>' + Util.esc(x.descricao || "(sem descrição)") + '</b>'
+ '<div class="muted" style="font-size:var(--t-micro)">' + (x.codigo ? Util.esc(x.codigo) + " · " : "")
+ p._catRotulo(x.categoria) + (x.emServicos > 1 ? " · em " + x.emServicos + " serviços" : "")
+ (x.subcomposicao ? ' · <span title="Composição usada dentro de outra. Entra aqui como uma linha só: a mão de obra e o material dela não foram separados.">subcomposição, não aberta</span>' : '') + '</div></td>'
+ '<td>' + Util.esc(x.unidade || "") + '</td>'
+ '<td class="num">' + Util.fmtNum(x.quantidade, 2) + '</td>'
+ '<td class="num">' + Util.fmtMoeda(x.custoUnitario) + '</td>'
+ '<td class="num"><b>' + Util.fmtMoeda(x.custoTotal) + '</b></td>'
+ '<td class="num">' + Util.fmtNum(x.pct, 1) + '%</td></tr>';
});
s += '</tbody></table>';
}
q += f.secao({ id: "ins-lista", titulo: "Insumos da obra · custo direto, sem BDI", sub: r, corpoHtml: s });
if (l.naoDetalhado.length) {
var t = '<table class="tbl"><thead><tr><th>Código</th><th>Serviço</th><th class="num">Custo</th><th>Por quê</th></tr></thead><tbody>';
l.naoDetalhado.slice(0, 40).forEach(function (x) {
t += '<tr><td>' + Util.esc(x.codigo || "—") + '</td><td>' + Util.esc(x.descricao || "—") + '</td>'
+ '<td class="num">' + Util.fmtMoeda(x.custoTotal) + '</td>'
+ '<td class="muted">' + Util.esc(x.motivo) + '</td></tr>';
});
t += '</tbody></table>';
q += f.secao({ titulo: l.naoDetalhado.length + " item(ns) fora da lista de compras",
sub: "Somam " + Util.fmtMoeda(l.custoFechado) + " do custo direto e não viraram material porque não abriram em insumos — o motivo de cada um está na última coluna. O valor está no orçamento; o que falta é o detalhamento." +
(l.naoDetalhado.length > 40 ? " Mostrando os 40 maiores de " + l.naoDetalhado.length + "." : ""),
corpoHtml: t });
}
var u = l.divergentes || [];
if (u.length) {
var v = 0;
u.forEach(function (x) { v += x.diferencaTotal; });
var w = '<table class="tbl"><thead><tr><th>Código</th><th>Serviço</th><th class="num">Preço do item</th><th class="num">Soma da composição</th><th class="num">Diferença no total</th></tr></thead><tbody>';
u.slice(0, 40).forEach(function (x) {
w += '<tr><td>' + Util.esc(x.codigo || "—") + '</td><td>' + Util.esc(x.descricao || "—") + '</td>'
+ '<td class="num">' + Util.fmtMoeda(x.custoItem) + '</td>'
+ '<td class="num">' + Util.fmtMoeda(x.custoComposicao) + '</td>'
+ '<td class="num"><b>' + Util.fmtMoeda(x.diferencaTotal) + '</b></td></tr>';
});
w += '</tbody></table>';
q += f.secao({ titulo: u.length + " item(ns) com preço diferente da composição",
sub: "A lista acima soma o custo dos insumos da composição própria; o orçamento usa o preço do item. Nestes itens os dois não batem e a diferença soma " +
Util.fmtMoeda(v) + ". Nada foi alterado: confira qual está certo e ajuste o item ou a composição.",
corpoHtml: w });
}
return q;
},
_catRotulo: function (e) {
var f = { MAT: "Material", MO: "Mão de obra", EQ: "Equipamento" };
return f[String(e || "").toUpperCase()] || "Material";
},
renderSintetico: function (e) {
var f = b();
var g = Orcamento.sintetico(e);
if (!g.length) return f.vazio({ icone: "sintetico", titulo: "Sem etapas para resumir", texto: "Adicione etapas e itens na aba Planilha." });
var h = '<table class="tbl"><thead><tr><th>Cód</th><th>Etapa</th>' +
'<th class="num">Itens</th><th class="num">Custo Direto</th><th class="num">Preço Venda</th><th class="num">Peso %</th></tr></thead><tbody>';
g.forEach(function (j) {
h += '<tr><td>' + Util.esc(j.codigo) + '</td><td>' + Util.esc(j.nome) + '</td>' +
'<td class="num">' + j.qtdItens + '</td>' +
'<td class="num">' + Util.fmtMoeda(j.custoDireto) + '</td>' +
'<td class="num">' + Util.fmtMoeda(j.precoVenda) + '</td>' +
'<td class="num">' + Util.fmtPct(j.peso, 1) + '</td></tr>';
});
var i = Orcamento.totais(e);
h += '</tbody><tfoot><tr class="etapa-row"><td colspan="3">TOTAL GERAL</td>' +
'<td class="num">' + Util.fmtMoeda(i.custoDireto) + '</td>' +
'<td class="num">' + Util.fmtMoeda(i.precoVenda) + '</td><td class="num">100%</td></tr></tfoot></table>';
return f.secao({ titulo: "Resumo por etapa", sub: g.length + " etapa(s) · o peso de cada uma no preço de venda", corpoHtml: h });
},
_pillFeriados: function (e) {
var f = e.feriados || {};
var g = "";
if (f.ajusteInicio) {
g += '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:600" title="A obra não começa em dia parado: o início foi empurrado para o primeiro dia útil.">' +
'início ajustado: ' + Util.esc(f.ajusteInicio.motivo) + '</span>';
}
if ((f.invalidos || []).length) {
g += '<span class="pill" style="background:#dc262622;color:#b91c1c;font-weight:700" title="Data fora do formato AAAA-MM-DD — ignorada no cálculo, para um erro de digitação não deslocar a entrega da obra.">' +
(f.invalidos.length === 1 ? 'feriado local não entendido' : f.invalidos.length + ' feriados locais não entendidos') + ': ' + Util.esc(f.invalidos.slice(0, 3).join(", ")) + '</span>';
}
var h = (f.noPeriodo || []).length;
if (!h) return g;
var i = f.noPeriodo.map(function (j) {
return j.data.slice(8, 10) + "/" + j.data.slice(5, 7) + " " + j.nome + (j.tipo === "facultativo" ? " (ponto facultativo)" : "");
}).join(" · ");
return g + '<span class="pill" style="background:#0d6ebd14;color:var(--aco,#0d6ebd);font-weight:600" title="' + Util.esc(i) + '">' +
h + ' feriado' + (h === 1 ? '' : 's') + ' descontado' + (h === 1 ? '' : 's') + ' do prazo</span>';
},
renderCronograma: function (e) {
if (typeof Cronograma === "undefined") return b().vazio({ icone: "cronograma", titulo: "Módulo de cronograma indisponível" });
if (!(e.etapas || []).length) return b().vazio({ icone: "cronograma", titulo: "Sem etapas para o cronograma", texto: "Adicione etapas e itens para o agente montar o cronograma." });
var f = this._cronoExecUI();
if (!f) return this._renderCronogramaEtapa(e);
var g = this, h = (typeof App !== "undefined") ? App : null;
var i = null;
if (h && h.orcAtual === e && typeof h._cronoAlvo === "function") { try { i = h._cronoAlvo(); } catch (A) { i = null; } }
var j = !!(i && i.tipo === "plano" && i.orc);
var k = j ? i.orc : e;
var l = f.preparar(k, { tok: h ? h._rtok : null });
var m = l.r, n = (k.cronograma && typeof k.cronograma === "object") ? k.cronograma : {};
l.orc = k;
l.exec = (n.exec && typeof n.exec === "object") ? n.exec : {};
l.iaMotivos = n.iaMotivos || {};
l.cron = n;
l.plano = j ? (i.plano || true) : null;
try { l.cronOrc = (j && k._iaOrc) ? k._iaOrc : null; } catch (A) { l.cronOrc = null; }
l.orcOrigemNumero = (j && e && e.numero) ? String(e.numero) : "";
l.avancoEm = (j && i.avancoRec && i.avancoRec.atualizadoEm) ? String(i.avancoRec.atualizadoEm) : null;
if (h) {
try { l.camadas = (typeof h._cronoCamadasLer === "function") ? h._cronoCamadasLer() : null; } catch (A) { l.camadas = null; }
var o = (i && i.chave) ? i.chave : ("orc:" + e.id);
try { l.compatAberto = !!(h._cronoCompat && h._cronoCompat[o]); } catch (A) { l.compatAberto = false; }
if (j) {
var p = String((i.plano && i.plano.obraId) || (i.obra && i.obra.id) || "");
var q = (h._cronoAvancoTela && h._cronoAvancoTela[p]) || null;
l.modoAv = (q && q.modo === "avancar") ? "avancar" : "planejar";
if (p) {
l.portaAtualizarDatas = '<p class="cx-compat-porta"><button type="button" class="btn sm primary" data-acao="crono-avanco-frota" data-obra="' +
Util.esc(p) + '">' + Util.esc("Atualizar as datas para aparelhos de versão anterior") + '</button></p>';
}
}
if (m && m.compat && m.compat.pendente === "sem-inicio" && typeof h._cronoPortaInicioHtml === "function") {
try {
l.portaInicio = h._cronoPortaInicioHtml(i, null,
"Sem data de início fixa, as tarefas sem preço, os calendários das frentes e o avanço lançado NÃO ficam gravados para aparelhos com uma versão anterior do app — eles mostram outras datas desta obra.");
} catch (A) { l.portaInicio = ""; }
}
}
l.cartao = this._cronCartao(m, true, {
inicioObra: (j && i.inicioObra) ? i.inicioObra : "",
temOpcional: this._temEtapaOpcional(k)
});
if (i) l.travado = !!i.travado;
else { try { l.travado = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(e)); } catch (A) { l.travado = false; } }
l.pillFeriados = this._pillFeriados(m);
l.ganttEtapa = function (A) { return g._gantt(A); };
l.fisicoEtapa = function (A) {
if (typeof Orcamento === "undefined" || !Orcamento.cronograma) return '<div class="vazio card">Físico-financeiro por etapa indisponível.</div>';
return g._fisicoFinanceiroEtapa(k, Orcamento.cronograma(k), { modo: A, pico: true });
};
var r = e.execucao && e.execucao.params;
l.jornada = (r && r.jornadaH) ? r.jornadaH : ((typeof Execucao !== "undefined" && Execucao.DEFAULTS && Execucao.DEFAULTS.jornadaH) || null);
var s = i && i.decisao ? i.decisao : null;
l.obra = (s && s.info) ? s.info : this._cronoObraInfo(e);
l.obra.alvo = s || (f.decidirAlvo ? f.decidirAlvo({ info: l.obra, travado: !!l.travado }) : null);
var t = f.estado(h, e, i && i.chave ? i.chave : null), u = l.obra.alvo;
if (u && u.obra && u.nivel === 0 && h && typeof h._cronoPainelDados === "function") {
var v = null;
try { v = h._cronoPainelDados(u.obra, e, { comGantt: t.sub === "real", comCusto: t.sub === "real" }); } catch (A) { v = null; }
if (v && v.painel) {
var w = f.chipPartes ? f.chipPartes(v.painel) : null;
l.obra.chip = w ? w.txt : (f.chipNumeros ? f.chipNumeros(v.painel) : "");
l.obra.chipPorta = w ? w.porta : ""; l.obra.chipTitulo = w ? w.titulo : "";
l.pr = v;
}
}
var x = (typeof Paineis !== "undefined") ? Paineis : null;
if (!x && typeof require === "function" && typeof module !== "undefined") { try { x = require("./paineis.js"); } catch (A) { x = null; } }
var y = (h && h._janela && typeof h._janela === "object") ? h._janela : null;
var z = {};
if (x) {
try {
z = (h && typeof h._gxPaineis === "function") ? h._gxPaineis()
: x.ler(typeof localStorage !== "undefined" ? localStorage : null,
x.hashUsuario(typeof Auth !== "undefined" && Auth.empresaId ? Auth.empresaId() : "", typeof Auth !== "undefined" && Auth.usuario && Auth.usuario() ? Auth.usuario().email : ""));
} catch (A) { z = {}; }
}
l.paineis = z || {};
l.gx = x ? x.opcoesGantt(l.paineis, {
alcas: typeof PaineisUI !== "undefined", grade: typeof GanttGradeUI !== "undefined", janela: y, tela: !y,
janelaAltura: typeof window !== "undefined" ? window.innerHeight : null, janelaLargura: typeof window !== "undefined" ? window.innerWidth : null
}) : null;
l.alcas = !!(l.gx && l.gx.alcas);
l.colunas = !!(l.gx && l.gx.colunas);
l.janelaAltura = l.gx ? l.gx.janelaAltura : null;
l.painel = (y && typeof y.painel === "string") ? y.painel : "";
l.modo = y ? "preencher" : "px";
if (t.uso && h && f.filtroDoRender) {
try { t.uso.atual = (i && typeof i.foto === "function") ? i.foto() : null; } catch (A) { t.uso.atual = null; }
t.uso.restricoes = (n.restricoes && typeof n.restricoes === "object") ? n.restricoes : null;
try { l.filtroUso = f.filtroDoRender(h, m, t, typeof v !== "undefined" ? v : null); } catch (A) { l.filtroUso = null; }
}
return f.render(l, t);
},
_cronoExecUI: function () {
if (typeof CronoExecUI !== "undefined") return CronoExecUI;
if (typeof require === "function" && typeof module !== "undefined") { try { return require("./cronoexecui.js"); } catch (e) { return null; } }
return null;
},
_cronoObraInfo: function (e) {
var f = typeof Gestao !== "undefined" && ((typeof App !== "undefined" && App._demo) || (Gestao.podeGestao && Gestao.podeGestao()));
if (!f || typeof CronoExecUI === "undefined") return { podeGestao: !!f, obras: [], ocultas: 0 };
var g = (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : null, h = [], i = [];
try { h = Store.listar(g, "obras") || []; } catch (m) { h = []; }
var j = h.some(function (m) { return !!m && !!m.orcamentoId && String(m.orcamentoId) !== String(e.id); });
if (e.revisaoDe || j) { try { i = (Store.listarOrcamentos && Store.listarOrcamentos(g)) || []; } catch (m) { i = []; } }
var k = function (m) {
if (typeof Auth === "undefined") return true;
if (Auth.podeModulo && !Auth.podeModulo("obras")) return false;
return !(Auth.podeObra && !Auth.podeObra(m.id));
};
var l = CronoExecUI.obraDaCadeia(e, i, h, k);
l.podeGestao = true;
l.podeCriar = l.podeEditarObra = !(typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("obras")) &&
!(typeof Gestao !== "undefined" && Gestao.podeGestaoLiberada && !(typeof App !== "undefined" && App._demo) && !Gestao.podeGestaoLiberada());
return l;
},
_temEtapaOpcional: function (e) {
var f = (e && e.etapas) || [];
for (var g = 0; g < f.length; g++) if (f[g] && f[g].opcional) return true;
return false;
},
_cronCartao: function (e, f, g) {
var h = e.params, i = !!f, j = g && g.inicioObra ? String(g.inicioObra) : "";
var k = !!(g && g.temOpcional);
function l(p) { return i ? '<label class="cx-lb">' + p + '</label>' : '<label>' + p + '</label>'; }
function m(p, q) { return i ? ' class="' + p + '"' : ' style="width:' + q + 'px"'; }
function n() { try { return Cronograma._ch(e.dataInicio); } catch (p) { return ""; } }
function o(p, q, r) { return '<option value="' + p + '"' + (String(r) === String(p) ? " selected" : "") + '>' + q + '</option>'; }
return '<div class="card' + (i ? ' cx-cartao' : '') + '" style="margin-bottom:' + (i ? '4px;padding:5px 12px' : '12px') + '"><div class="flex" style="flex-wrap:wrap;gap:' + (i ? 6 : 12) + 'px;align-items:flex-end">' +
'<div class="field" style="margin:0">' + l(j ? 'Início (obra)' : 'Início') + '<input id="cron-inicio" type="date" value="' + (j ? Util.esc(j) : n()) + '"' + (i ? ' class="cx-c-ini"' : '') +
(j ? ' readonly aria-readonly="true" title="É o início da obra (cadastro da obra): o plano de execução, a linha de base e o previsto × realizado contam dele. Para mudar, edite a obra."' : '') + '></div>' +
'<div class="field" style="margin:0">' + l(i ? 'Equipes' : 'Equipes/frentes') + '<input id="cron-equipes" type="number" min="1" value="' + h.equipes + '"' + m("cx-c-eq", 80) + (i ? ' title="Equipes/frentes trabalhando ao mesmo tempo"' : '') + '></div>' +
'<div class="field" style="margin:0">' + l(i ? 'Dias/sem.' : 'Dias úteis/sem.') + '<input id="cron-dias" type="number" min="5" max="7" step="1" value="' + h.diasUteisSemana + '"' + m("cx-c-dias", 80) +
' title="Dias úteis por semana: 5 (folga sábado e domingo), 6 (folga só domingo) ou 7 (sem folga). Se a obra para mais dias, use 5 e lance os dias parados em Feriados locais."></div>' +
'<div class="field" style="margin:0">' + l('Paralelismo') + '<select id="cron-paral"' + (i ? ' class="cx-c-paral"' : '') + '>' + o(0, "Nenhum", h.paralelismo) + o(0.15, "Leve 15%", h.paralelismo) + o(0.3, "Médio 30%", h.paralelismo) + o(0.5, "Alto 50%", h.paralelismo) + '</select></div>' +
'<div class="field" style="margin:0">' + l('R$/dia-equipe') + '<input id="cron-custodia" type="number" value="' + h.custoDiaEquipe + '"' + m("cx-c-custo", 100) + '></div>' +
'<div class="field" style="margin:0">' + l('Feriados') +
'<label style="display:flex;align-items:center;gap:6px;font-weight:400;cursor:pointer" title="Desconta feriados nacionais do prazo. Inclui Carnaval e Corpus Christi, que são ponto facultativo mas param a obra.">' +
'<input id="cron-feriados" type="checkbox"' + (h.descontarFeriados !== false ? " checked" : "") + '> descontar</label></div>' +
(k ? ('<div class="field" style="margin:0">' + l('Escopo') +
'<label style="display:flex;align-items:center;gap:6px;font-weight:400;cursor:pointer" title="A etapa marcada como opcional fica fora do “Valor total” que a proposta cobra. Desmarque para que ela fique fora do PRAZO também — assim a data de entrega passa a ser a do escopo contratado.">' +
'<input id="cron-opcionais" type="checkbox"' + (h.opcionaisNoPrazo !== false ? " checked" : "") + '> contar opcionais no prazo</label></div>') : '') +
(i ? '<div class="cx-fer-grupo">' + this._cronFeriadosLocais(h) :
'<div class="field" style="margin:0">' + l('Feriados locais') +
'<input id="cron-feriados-extras" type="text" placeholder="2026-06-24; 2026-08-15" value="' +
Util.esc(((h.feriadosExtras || []).map(function (p) { return (p && p.data) ? p.data : p; })).join("; ")) +
'" title="Feriados municipais/estaduais e paradas da empresa, em AAAA-MM-DD, separados por ; — o app não adivinha o feriado da sua cidade." style="width:170px"></div>') +
'<button class="btn sm primary" data-acao="cron-recalc">' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Recalcular</button>' +
'<button class="btn sm" data-acao="cron-reset"' + (i ? ' title="Limpar edições: durações, dependências e marcos voltam à estimativa do agente"' : '') + '>' + (i ? 'Limpar' : 'Limpar edições') + '</button>' +
'<button class="btn sm" data-acao="cron-ia" title="Refinar com IA: abre o Editar com IA no cronograma com o pedido de refinar as durações pronto — você confere cada mudança antes de aplicar">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + (i ? ' IA' : ' Refinar com IA') + '</button>' +
(i ? '</div>' : '') +
'</div></div>';
},
_cronFeriadosLocais: function (e) {
var f = ((e.feriadosExtras || []).map(function (i) { return (i && i.data) ? i.data : i; })).filter(function (i) { return i; });
var g = f.length;
var h = g ? g + (g === 1 ? ' data' : ' datas') : 'Incluir';
return '<div class="field" style="margin:0"><label class="cx-lb">Feriados locais</label>' +
'<details class="cx-fer"><summary class="btn sm" title="' + (g ? Util.esc(f.join(" · ")) + ' — clique para conferir ou editar' : 'Incluir feriados municipais/estaduais e paradas da empresa') + '">' + h + '</summary>' +
'<div class="cx-fer-quadro">' +
'<textarea id="cron-feriados-extras" rows="6" spellcheck="false" placeholder="2026-06-24' + String.fromCharCode(10) + '2026-08-15">' + Util.esc(f.join(String.fromCharCode(10))) + '</textarea>' +
'<p class="cx-fer-dica">Uma data por linha, em AAAA-MM-DD: feriado municipal, estadual ou parada da empresa — o app não adivinha o feriado da sua cidade. Vale depois de <b>Recalcular</b>.</p>' +
'</div></details></div>';
},
_renderCronogramaEtapa: function (e) {
var f = Cronograma.estimar(e);
var g = (e.cronograma && e.cronograma.iaMotivos) || {};
var h = (typeof CronoPlan !== "undefined") ? CronoPlan : (typeof window !== "undefined" ? window.CronoPlan : null);
function i(m) {
if (h && typeof h.textoIA === "function" && e.cronograma) {
var n = null;
try { n = h.textoIA(e.cronograma, e.cronograma, "etapa", m); } catch (o) { n = null; }
return (n && n.texto) ? n.texto : "";
}
return g[m] ? String(g[m]) : "";
}
var j = this._cronCartao(f, false, { temOpcional: this._temEtapaOpcional(e) });
var k = (f.caminhoCritico || []).length;
j += '<div class="flex" style="gap:18px;margin-bottom:8px;align-items:baseline;flex-wrap:wrap"><b style="font-size:16px">⏱ ' + f.totalDias + ' dias úteis (~' + f.totalSemanas + ' semanas)</b>' +
'<span class="muted">' + f.dataInicio.toLocaleDateString("pt-BR") + ' → ' + f.dataFim.toLocaleDateString("pt-BR") + '</span>' +
'<span class="pill" style="background:#b91c1c14;color:var(--graf-alerta,#b91c1c);font-weight:600" title="Etapas sem folga: atrasar qualquer uma delas atrasa a entrega da obra.">caminho crítico: ' + k + ' de ' + f.etapas.length + ' etapa' + (f.etapas.length === 1 ? '' : 's') + '</span>' +
(f.temCiclo ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700" title="Uma etapa depende de outra que, por sua vez, depende dela. O elo que fecha o laço foi ignorado no cálculo.">dependência circular — elo ignorado; revise a coluna “Depende de”</span>' : '') +
this._pillFeriados(f) +
'<span class="muted" style="font-size:12px">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' estimado pelo agente · edite duração e dependências na tabela</span></div>';
j += this._gantt(f);
var l = {}; f.etapas.forEach(function (m, n) { l[m.id] = n + 1; });
j += '<table class="tbl" style="margin-top:12px"><thead><tr><th>Etapa</th><th>Categoria (agente)</th><th class="num">Eq-dias</th><th class="num" title="Dias úteis. 0 = marco (entrega, vistoria, liberação): sem barra, um losango no Gantt.">Duração (d)</th>' +
'<th class="num" title="Nº das etapas que precisam terminar antes desta (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = 7 dias úteis depois da 1ª; 1-3 = começa 3 dias antes de a 1ª acabar.">Depende de</th>' +
'<th class="num" title="Quanto a etapa pode atrasar sem mudar a entrega. Folga zero = caminho crítico.">Folga</th><th>Início</th><th>Fim</th></tr></thead><tbody>';
f.etapas.forEach(function (m, n) {
var o = Cronograma.cat(m.categoria);
var p = (typeof Cronograma.textoDependeDe === "function") ? Cronograma.textoDependeDe(m, l) : (m.predsExplicito ? Cronograma.predsTexto(m, l) : "");
j += '<tr><td>' + Util.esc(m.codigo) + ' ' + Util.esc(m.nome) + (m.marco ? ' <span class="pill" style="background:#0f172a14;color:#0f172a;font-weight:700;font-size:11px" title="Marco: evento sem duração (entrega, vistoria, liberação).">◆ marco</span>' : '') + '</td>' +
'<td><span class="pill" style="background:' + o.cor + '22;color:' + o.cor + '">' + Util.esc(o.nome) + '</span></td>' +
'<td class="num">' + m.equipeDias + '</td>' +
'<td class="num"><input class="cell" type="number" min="0" data-cron-dur="' + Util.esc(m.id) + '" value="' + m.duracao + '" title="Dias úteis · 0 = marco" style="width:60px;text-align:right' + (m.editado || m.marco ? ';border-color:var(--azul,#2563eb)' : '') + '">' + (i(m.id) ? ' <span title="🤖 IA: ' + Util.esc(i(m.id)) + '" style="cursor:help">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + '</span>' : '') + '</td>' +
'<td class="num"><input class="cell" type="text" data-cron-pred="' + Util.esc(m.id) + '" value="' + Util.esc(p) + '" placeholder="' + (n > 0 ? n : '—') + '" title="Nº das etapas que precisam terminar antes (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = espera 7 dias úteis; 1-3 = começa 3 dias antes." style="width:72px;text-align:right' + (m.predsExplicito ? ';border-color:var(--aco,#0d6ebd)' : '') + '"></td>' +
'<td class="num">' + (m.critico ? '<span class="pill" style="background:#b91c1c14;color:var(--graf-alerta,#b91c1c);font-weight:700" title="Sem folga: atrasar esta etapa atrasa a obra inteira.">crítica</span>' : '+' + m.folga + ' d') + '</td>' +
'<td>' + m.dataInicio.toLocaleDateString("pt-BR") + '</td><td>' + m.dataFim.toLocaleDateString("pt-BR") + '</td></tr>';
});
j += '</tbody></table>';
j += '<div class="muted" style="font-size:11px;margin-top:6px"><b>Depende de:</b> nº das etapas que precisam terminar antes (ex.: <code>1,3</code>). Vazio = a etapa anterior · <code>0</code> = começa no início da obra · <code>1+7</code> = espera 7 dias úteis depois da 1ª (cura, secagem) · <code>1-3</code> = começa 3 dias antes de a 1ª acabar · sem lag, vale a sobreposição do paralelismo. <b>Duração 0</b> = marco (◆). <b>Folga:</b> quanto a etapa pode atrasar sem mudar a entrega — folga zero é o caminho crítico.</div>';
j += '<div class="flex" style="gap:8px;margin-top:10px;flex-wrap:wrap">' +
'<button class="btn sm" data-acao="cron-pdf" title="Abre o cronograma pronto para imprimir ou salvar em PDF (A4 paisagem)">' + (typeof Icones !== 'undefined' ? Icones.get('imprimir', 15) : '') + ' Imprimir / PDF</button>' +
'<button class="btn sm" data-acao="cron-msproject" title="Exporta as etapas, durações e dependências para o MS Project (XML). Abre também no Project Libre e no GanttProject.">' + (typeof Icones !== 'undefined' ? Icones.get('exportar', 15) : '') + ' MS Project (XML)</button>' +
'<span class="muted" style="font-size:11.5px;align-self:center">A planilha Excel do orçamento leva este cronograma com fórmulas vivas (aba Gantt).</span></div>';
return j;
},
renderExecucao: function (e) {
if (typeof Execucao === "undefined") return b().vazio({ icone: "execucao", titulo: "Agente de execução indisponível" });
if (!(e.etapas || []).length) return b().vazio({ icone: "execucao", titulo: "Sem itens para o agente", texto: "Adicione etapas e itens para o agente dimensionar equipe, prazo e custo." });
var f = (typeof Auth === "undefined" || !Auth.podeModulo) ? true : Auth.podeModulo("colaboradores");
var g = [];
if (f) { try { g = Store.listar(Auth.empresaId(), "colaboradores") || []; } catch (C) {} }
var h = Execucao.simular(e, { colaboradores: g });
var i = h.params;
function j(C) { try { var D = new Date(C); return D.getFullYear() + "-" + ("0" + (D.getMonth() + 1)).slice(-2) + "-" + ("0" + D.getDate()).slice(-2); } catch (E) { return ""; } }
function k(C) { return Util.fmtMoeda(Math.round(C || 0)); }
var l = {};
(function () {
var C = {};
function D(F) { if (C[F]) return; C[F] = 1; var G = String(F).split(" ")[0]; l[G] = (l[G] || 0) + 1; }
for (var E in h.equipePico) D(E);
h.etapas.forEach(function (F) { for (var G in F.prof) D(G); });
})();
function m(C) {
var D = String(C), E = D.split(" ")[0];
var F = (l[E] > 1 ? D : E).toLowerCase();
return F.charAt(0).toUpperCase() + F.slice(1);
}
var n = { dentro: "#16a34a", acima: "#dc2626", abaixo: "#2563eb", "sem-base": "#64748b" };
var o = { dentro: "DENTRO DO ORÇADO", acima: "ACIMA DO ORÇADO", abaixo: "ABAIXO DO ORÇADO", "sem-base": "SEM BASE P/ RECONCILIAR" };
var p = n[h.status] || "#64748b";
var q = b(), r = "", s = "";
var t = '<div class="flex" style="flex-wrap:wrap;gap:12px;align-items:flex-end">' +
'<div class="field" style="margin:0"><label>Início da obra</label><input id="exec-inicio" type="date" value="' + j(h.dataInicio) + '"></div>' +
'<div class="field" style="margin:0"><label>Entrega desejada</label><input id="exec-entrega" type="date" value="' + (i.dataEntrega || "") + '"></div>' +
'<div class="field" style="margin:0"><label>Jornada (h/dia)</label><input id="exec-jornada" type="number" min="1" max="12" value="' + i.jornadaH + '" style="width:80px"></div>' +
'<div class="field" style="margin:0"><label>Dias úteis/sem.</label><input id="exec-dias" type="number" min="5" max="7" step="1" value="' + i.diasUteisSemana + '" style="width:80px" title="Dias úteis por semana: 5 (folga sábado e domingo), 6 (folga só domingo) ou 7 (sem folga). Se a obra para mais dias, use 5 e lance os dias parados em Feriados locais, na aba Cronograma."></div>' +
'<div class="field" style="margin:0"><label title="Onera a diária de colaboradores CLT p/ comparar com o SINAPI (que já vem onerado). Diarista/autônomo/PJ entram cheios.">Encargos CLT (%)</label><input id="exec-encargos" type="number" min="0" max="150" value="' + (i.encargosPct || 0) + '" style="width:90px"></div>' +
'<button class="btn sm primary" data-acao="exec-recalc">' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Recalcular</button>' +
'<button class="btn sm" data-acao="exec-cronograma" title="Usar estas durações no Cronograma">' + Icones.get("cronograma") + 'Enviar ao cronograma</button>' +
'</div>' +
'<div class="muted" style="font-size:var(--t-micro);margin-top:8px">Produtividade = coeficientes de mão-de-obra do SINAPI (horas-homem). Custo/dia = diária dos seus colaboradores (RH); onde não há colaborador da profissão, usa a <b>referência SINAPI</b>.' +
(g.length ? '' : ' <b>Cadastre colaboradores em RH</b> para usar suas diárias reais — por ora tudo está na referência SINAPI.') + '</div>';
r += q.secao({ titulo: "Parâmetros da execução", corpoHtml: t });
var u = h.semBaseMO;
s += '<div class="flex" style="gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:10px">';
if (u) {
s += '<b style="font-size:var(--t-med);color:var(--amarelo)">prazo/equipe não estimáveis</b>';
} else {
var v = h.nEtapasSemBase > 0;
s += '<b style="font-size:var(--t-med)">' + h.prazoDias + ' dias úteis (~' + h.prazoSemanas + ' semanas)' + (v ? ' <span style="color:var(--amarelo)">*parcial</span>' : '') + '</b>' +
(h.dataFim ? '<span class="muted">' + h.dataInicio.toLocaleDateString("pt-BR") + ' → ' + h.dataFim.toLocaleDateString("pt-BR") + (v ? ' (só etapas estimáveis)' : '') + '</span>' : '') +
(h.modo === "equipe" ? '<span class="pill" style="background:#64748b18;color:var(--texto-fraco,#475569);font-weight:600" title="Sem “Entrega desejada”, o agente põe 1 pessoa de cada profissão em cada etapa, com as etapas em fila. Preencha a entrega para ele dimensionar a equipe.">com a equipe mínima (1 por profissão)</span>' : '') +
(h.metaAtingida === false ? '<span class="pill" style="background:#dc262622;color:#dc2626;font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' não bate a entrega pedida</span>' : '') +
(v ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' prazo parcial — ' + h.nEtapasSemBase + ' etapa(s) sem base de MO fora da conta</span>' : '');
}
s += '<span class="pill" style="background:' + p + '22;color:' + p + ';font-weight:700">' + (o[h.status] || h.status) + (h.reconConfiavel ? ' · ' + (h.desvioPct >= 0 ? "+" : "") + h.desvioPct.toFixed(1) + '%' : '') + '</span>';
if (!u) s += '<span class="muted" style="font-size:var(--t-micro)' + (h.coberturaBaixa ? ';color:var(--amarelo);font-weight:600' : '') + '">' + h.cobertura.pct + '% dos itens (com qtd) têm produtividade SINAPI' + (h.coberturaBaixa ? ' — reconciliação parcial' : '') + '</span>';
s += '</div>';
if (u) {
s += '<div style="margin:0 0 12px;padding:10px 14px;border-left:4px solid var(--amarelo);background:var(--surface-2);border-radius:var(--raio)"><b style="color:var(--amarelo)">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Orçamento de base estadual/própria sem custo de mão-de-obra.</b><div class="muted" style="font-size:12px;margin-top:4px">O agente precisa de composições SINAPI (horas-homem) — ou da produtividade informada — para dimensionar equipe, prazo e custo. Os números abaixo NÃO são uma estimativa de obra.</div></div>';
} else {
s += '<div style="margin:0 0 12px;padding:12px 14px;border-left:4px solid ' + p + ';background:var(--surface-2);border-radius:var(--raio)">';
if (h.reconConfiavel) {
s += '<div class="flex" style="gap:24px;flex-wrap:wrap;align-items:baseline">' +
'<div><div class="muted" style="font-size:12px" title="MO orçada (SINAPI) das profissões que têm diária cadastrada no RH">MO orçada (porção reconciliável)</div><b style="font-size:18px">' + k(h.orcadoMOReal) + '</b></div>' +
'<div style="font-size:20px;color:var(--aco,#64748b)">→</div>' +
'<div><div class="muted" style="font-size:12px">MO simulada (diárias reais do RH)</div><b style="font-size:18px;color:' + p + '">' + k(h.custoMOReal) + '</b></div>' +
'<div><div class="muted" style="font-size:12px">Diferença</div><b style="font-size:16px;color:' + p + '">' + (h.desvio >= 0 ? "+" : "") + k(h.desvio) + ' (' + (h.desvioPct >= 0 ? "+" : "") + h.desvioPct.toFixed(1) + '%)</b></div>' +
'</div>' +
(h.coberturaBaixa ? '<div class="pill" style="display:inline-block;margin-top:8px;background:#f59e0b22;color:#b45309;font-weight:600;font-size:11px">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Cobre só ' + Math.round(h.reconCobPct) + '% do custo de MO-SINAPI — só as profissões com diária real cadastrada</div>' : '');
} else {
s += '<div style="font-size:13px">' + (h.orcadoMOExato > 0 ? 'Há itens SINAPI, mas nenhuma <b>diária real</b> no RH que case as profissões — comparar SINAPI × SINAPI daria sempre 0%. Cadastre sua equipe em RH para reconciliar custo real × orçado.' : 'Nenhum item com composição SINAPI para reconciliar o custo de MO — a base é própria/estadual.') + '</div>';
}
s += '<div class="muted" style="font-size:11px;margin-top:8px">Custo total de MO simulado (obra inteira): <b>' + k(h.custoMOSimulado) + '</b> · MO total orçada: ' + k(h.orcadoMO) +
(h.orcadoMODerivado > 0 ? ' (' + k(h.orcadoMODerivado) + ' pela proporção de mão de obra da composição, em ' + h.nItensMODerivado + ' item(ns) cuja base não separa MO)' : '') +
(h.orcadoMOExato ? ' · com produtividade SINAPI: ' + k(h.orcadoMOExato) : '') + '.</div>';
s += '</div>';
}
s += '<ul style="margin:0;padding-left:18px;font-size:var(--t-peq);line-height:1.6">';
(Array.isArray(h.recados) ? h.recados : []).forEach(function (C) { s += '<li>' + Util.esc(C) + '</li>'; });
h.sugestoes.forEach(function (C) { s += '<li>' + Util.esc(C) + '</li>'; });
s += '</ul>';
r += q.secao({ titulo: "Prazo, equipe e custo de mão de obra", corpoHtml: s });
var w = Object.keys(h.equipePico);
if (w.length) {
var x = h.picoSimultaneo;
var y = "", z = "Equipe ao longo da obra", A = "";
if (x && x.pessoas > 0) {
z = 'Pico simultâneo no canteiro: ' + x.pessoas + ' pessoa(s)' + (x.data ? ' a partir de ' + x.data.toLocaleDateString("pt-BR") : '');
A = 'Etapas ao mesmo tempo nesse dia: ' + x.etapas.join(" + ") + '. ' + (h.modo === "prazo" ? 'Com a equipe dimensionada para a entrega pedida.' : 'Com a equipe mínima deste prazo (1 pessoa por profissão).');
}
y += '<h3 style="margin:0 0 8px;font-size:var(--t-peq)">Maior equipe de cada profissão ao longo da obra <span class="muted" style="font-weight:400">(não ficam todas ao mesmo tempo)</span></h3><div class="flex" style="gap:8px;flex-wrap:wrap">';
w.sort(function (C, D) { return h.equipePico[D] - h.equipePico[C]; }).forEach(function (C) {
var D = C.indexOf("estimada") >= 0;
var E = D ? (h.equipePico[C] + '× equipe geral (est.)') : (h.equipePico[C] + '× ' + m(C));
var F = D ? '#f59e0b18' : '#0f274012', G = D ? '#f59e0b55' : 'var(--linha,#e2e8f0)';
y += '<span class="pill" title="' + (D ? 'itens sem código SINAPI — equipe geral estimada pela MO do orçamento' : Util.esc(C)) + '" style="background:' + F + ';border:1px solid ' + G + ';font-weight:600">' + Util.esc(E) + '</span>';
});
y += '</div>';
r += q.secao({ titulo: z, sub: A, corpoHtml: y });
}
var B = '<table class="tbl"><thead><tr><th>Etapa</th><th class="num">Duração</th><th>Equipe por profissão</th><th class="num">Custo MO</th></tr></thead><tbody>';
h.etapas.forEach(function (C) {
if (!C.temBaseMO) {
B += '<tr><td><b>' + Util.esc(C.nome) + '</b></td><td class="num muted">—</td>' +
'<td><span class="pill" style="background:#f59e0b22;color:#b45309;font-size:11px" title="base estadual/própria sem custo de MO — sem coeficiente p/ dimensionar equipe/prazo">não estimável (base sem MO)</span></td>' +
'<td class="num muted">—</td></tr>';
return;
}
var D = Object.keys(C.prof).map(function (E) {
var F = C.prof[E], G = F.fonteCusto !== "real";
return '<span class="pill" title="' + Util.esc(E) + ' · R$' + Math.round(F.custoDia) + '/dia ' + (G ? '(ref. SINAPI)' : '(diária real)') + '" style="background:' + (G ? '#94a3b822' : '#16a34a1a') + ';color:' + (G ? '#64748b' : '#16a34a') + ';font-size:11px">' + F.equipe + '× ' + Util.esc(m(E)) + '</span>';
}).join(" ");
if (C.homensDiaEstim > 0) D += ' <span class="pill" style="background:#f59e0b22;color:#b45309;font-size:11px" title="itens sem código SINAPI mas com custoMO — equipe/produtividade estimada pela MO do orçamento">~' + (C.equipeEstim || 1) + '× equipe geral (est.)</span>';
B += '<tr><td><b>' + Util.esc(C.nome) + '</b>' + (C.dataInicio ? '<br><span class="muted" style="font-size:11px">' + C.dataInicio.toLocaleDateString("pt-BR") + ' → ' + C.dataFim.toLocaleDateString("pt-BR") + '</span>' : '') +
(C.foraDoPrazo ? '<br><span class="pill" style="background:#64748b18;color:#475569;font-size:11px" title="Etapa opcional: o Cronograma está com “contar opcionais no prazo” desligado, então ela não entra na data de entrega. A duração e a equipe ao lado são o que ela pede se for contratada.">opcional · fora do prazo</span>' : '') + '</td>' +
'<td class="num">' + C.duracao + ' d</td>' +
'<td>' + (D || '<span class="muted">—</span>') + '</td>' +
'<td class="num">' + k(C.custoMO) + '</td></tr>';
});
B += '<tr style="font-weight:700;border-top:2px solid var(--linha,#e2e8f0)"><td>Total</td><td class="num">' + (u ? '—' : h.prazoDias + ' d') + '</td><td></td><td class="num">' + k(h.custoMOSimulado) + '</td></tr>';
B += '</tbody></table>';
r += q.secao({ titulo: "Por etapa", corpoHtml: B,
sub: 'O custo de MO é pelo conteúdo de trabalho (equipe eficientemente dimensionada). A hora do SINAPI já vem com encargos sociais/complementares; por isso, ao comparar, as diárias de CLT são oneradas em ' + (i.encargosPct || 0) + '% (campo acima — mesmo % da Folha de pagamento) e as de diarista/autônomo/PJ entram cheias. A reconciliação vale só sobre as profissões com diária real cadastrada no RH — se a cobertura for baixa, o veredito é parcial. Itens de base estadual sem custo de MO aparecem como “não estimável”.' });
return r;
},
renderParedeCebola: function (e) {
var f = b();
if (typeof ParedeCebola === "undefined") return f.vazio({ icone: "paredecebola", titulo: "Parede-Cebola indisponível" });
var g = (typeof App !== "undefined" && App._pcPreview && App._pcPreview.orcId === e.id) ? App._pcPreview : {};
var h = Util.esc, i = g.inputs || {};
var j = ParedeCebola.receitas();
function k() {
return j.map(function (t) { return '<option value="' + t.id + '"' + (i.receita === t.id ? " selected" : "") + '>' + h(t.rotulo) + '</option>'; }).join("");
}
var l = '<div class="flex" style="flex-wrap:wrap;gap:10px;align-items:flex-end">' +
'<div class="field" style="margin:0"><label>Nome</label><input id="pc-nome" value="' + h(i.nome || "") + '" placeholder="Parede sala" style="width:150px"></div>' +
'<div class="field" style="margin:0"><label>Área (m²)</label><input id="pc-area" type="number" min="0" step="0.01" value="' + (i.area != null ? i.area : "") + '" placeholder="ou C×A →" style="width:100px"></div>' +
'<div class="field" style="margin:0"><label>Comprim. (m)</label><input id="pc-comp" type="number" min="0" step="0.01" value="' + (i.comprimento != null ? i.comprimento : "") + '" style="width:90px"></div>' +
'<div class="field" style="margin:0"><label>Altura (m)</label><input id="pc-alt" type="number" min="0" step="0.01" value="' + (i.altura != null ? i.altura : "") + '" style="width:80px"></div>' +
'<div class="field" style="margin:0"><label title="Portas/janelas em m² a abater">Vãos (m²)</label><input id="pc-vaos" type="number" min="0" step="0.01" value="' + (i.descontos != null ? i.descontos : "") + '" style="width:80px"></div>' +
'<div class="field" style="margin:0"><label>Faces</label><select id="pc-faces"><option value="2"' + (i.faces == 1 ? "" : " selected") + '>2 faces</option><option value="1"' + (i.faces == 1 ? " selected" : "") + '>1 face</option></select></div>' +
'<div class="field" style="margin:0"><label>Receita (tipo de parede)</label><select id="pc-receita">' + k() + '</select></div>' +
'<div class="field" style="margin:0"><label style="white-space:nowrap"><input id="pc-alv" type="checkbox"' + (i.incluiAlvenaria === false ? "" : " checked") + '> incluir alvenaria</label></div>' +
'<button class="btn sm acao-forte" data-acao="parede-explodir">Explodir em camadas</button>' +
'</div>';
var m = f.secao({ titulo: "Parede-Cebola — do 2D à obra real",
sub: "Uma parede é UMA linha, mas na obra ela é um empilhamento: bloco → chapisco → reboco → massa → pintura. Informe a parede e o sistema explode nas camadas de serviço, casando cada uma num código SINAPI real (nunca inventa — sem match vira “pendente”). Você revisa e joga no orçamento.",
corpoHtml: l });
if (g.resultado) {
var n = g.resultado, o = { ok: ["#16a34a", "casou"], revisar: ["#b45309", "revisar unidade"], pendente: ["#dc2626", "sem código"] };
var p = '<div class="flex" style="gap:18px;flex-wrap:wrap;align-items:baseline">' +
'<span class="muted" style="font-size:12px">' + n.parede.areaLiquida + ' m² líquidos' + (n.parede.descontos ? ' (' + n.parede.areaBruta + ' − ' + n.parede.descontos + ' de vãos)' : '') + ' · ' + n.parede.faces + ' face(s) · ' + h(n.receita.rotulo) + '</span>' +
'<span class="pill" style="background:#16a34a22;color:#16a34a;font-weight:700">' + n.nOk + ' casaram</span>' +
(n.nRevisar ? '<span class="pill" style="background:#f59e0b22;color:#b45309;font-weight:700">' + n.nRevisar + ' p/ revisar</span>' : '') +
(n.nPendentes ? '<span class="pill" style="background:#dc262622;color:#dc2626;font-weight:700">' + n.nPendentes + ' sem código</span>' : '') +
'</div>';
p += '<table class="tbl" style="margin-top:10px;font-size:13px"><thead><tr><th>#</th><th>Camada</th><th style="text-align:right">Qtd</th><th>Un</th><th>Código casado (base)</th><th>Confiança</th><th></th></tr></thead><tbody>';
n.camadas.forEach(function (t) {
var u = (t.escolhido >= 0 && t.candidatos[t.escolhido]) ? t.candidatos[t.escolhido] : null;
var v = o[t.status] || o.pendente;
var w;
if (t.candidatos && t.candidatos.length) {
w = '<select data-pc-cand="' + t.seq + '" style="max-width:340px">' + t.candidatos.map(function (x, y) {
return '<option value="' + y + '"' + (y === t.escolhido ? " selected" : "") + '>' + h("[" + (x.fonte || "SINAPI") + "] " + (x.item.codigo || "—") + " · " + (x.item.descricao || "").slice(0, 60)) + " [" + (x.item.unidade || "?") + "]</option>";
}).join("") + '</select>' + (t.unidadeDivergente ? ' <span class="muted" style="color:#b45309;font-size:11px">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' unidade ' + h(u ? u.item.unidade : "") + ' ≠ ' + t.unidade + '</span>' : "");
} else {
w = '<span class="muted" style="color:#dc2626">nenhum código casou — ajuste o termo ou lance manualmente</span>';
}
p += '<tr><td>' + t.seq + '</td><td>' + h(t.camada) + (t.base ? ' <span class="muted" style="font-size:10px">(núcleo)</span>' : '') + '</td>' +
'<td style="text-align:right">' + t.quantidade + '</td><td>' + t.unidade + '</td>' +
'<td>' + w + '</td>' +
'<td>' + (u ? Math.round(t.confianca) + '%' : '—') + '</td>' +
'<td><span class="pill" style="background:' + v[0] + '22;color:' + v[0] + ';font-size:11px;font-weight:700">' + v[1] + '</span></td></tr>';
});
p += '</tbody></table>';
var q = (e.etapas || []);
var r = '<select id="pc-etapa"><option value="__nova__">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Nova etapa: Parede — ' + h(n.parede.nome) + '</option>' +
q.map(function (t) { return '<option value="' + t.id + '">' + h((t.codigo ? t.codigo + " " : "") + t.nome) + '</option>'; }).join("") + '</select>';
var s = n.nOk + (n.nRevisar ? 0 : 0);
p += '<div class="flex" style="gap:10px;align-items:flex-end;margin-top:12px;flex-wrap:wrap">' +
'<div class="field" style="margin:0"><label>Adicionar em</label>' + r + '</div>' +
'<button class="btn sm acao-forte" data-acao="parede-aplicar" title="Só as camadas com código casado (OK) entram. Pendentes e as de unidade divergente ficam de fora.">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Adicionar ' + n.nOk + ' camada(s) ao orçamento</button>' +
(n.nRevisar || n.nPendentes ? '<span class="muted" style="font-size:11px">' + (n.nRevisar ? n.nRevisar + ' de unidade divergente' : "") + (n.nRevisar && n.nPendentes ? " e " : "") + (n.nPendentes ? n.nPendentes + ' sem código' : "") + ' NÃO entram — resolva antes.</span>' : "") +
'</div>';
p += '<div class="muted" style="font-size:var(--t-micro);margin-top:8px">Cada camada vira um <b>item normal do orçamento</b> (código SINAPI + qtd) — então o Agente de Execução (aba Execução) dimensiona equipe, prazo e custo dessas camadas automaticamente.</div>';
m += f.secao({ titulo: n.parede.nome || "Parede", corpoHtml: p });
}
return m;
},
_gantt: function (e, f) {
var g = !!(f && f.limpo);
var h = e.totalDias || 1, i = 880, j = 184, k = 30, l = 22;
var m = i - j - 14, n = l + e.etapas.length * k + 12, o = e.params.diasUteisSemana || 5;
var p = "#b91c1c", q = "#94a3b8", r = "#b45309";
var s = function (F) { return j + Math.min(1, F / h) * m; };
var t = function (F) { return l + F * k + 5; };
var u = function (F) { return t(F) + 9; };
var v = {}, w = {}; e.etapas.forEach(function (F, G) { v[F.id] = G; w[F.id] = G + 1; });
var x = '<svg class="gantt" viewBox="0 0 ' + i + ' ' + n + '" style="width:100%;max-width:100%;background:#fff;border:1px solid var(--linha,#e2e8f0);border-radius:8px;font-family:inherit">';
var y = Math.max(1, Math.ceil((e.totalSemanas || 1) / 26));
for (var z = 0; z <= e.totalSemanas; z += y) {
var A = s(z * o);
x += '<line x1="' + A.toFixed(1) + '" y1="' + l + '" x2="' + A.toFixed(1) + '" y2="' + (n - 8) + '" stroke="#e2e8f0" stroke-width="1"/>';
if (z < e.totalSemanas) x += '<text x="' + (A + 3).toFixed(1) + '" y="' + (l - 7) + '" font-size="9" fill="#94a3b8">S' + (z + 1) + '</text>';
}
var B = null;
(function () {
if (g) return;
var F = null;
try { F = Cronograma.diaUtilDoCorte(e, f && f.hoje); } catch (G) { F = null; }
if (F == null || F > h) return;
B = s(F);
})();
if (B != null) x += '<line x1="' + B.toFixed(1) + '" y1="' + (l - 2) + '" x2="' + B.toFixed(1) + '" y2="' + (n - 8) + '" stroke="' + r + '" stroke-width="1.2" stroke-dasharray="4,3"><title>hoje</title></line>';
e.etapas.forEach(function (F, G) {
var H = t(G), I = s(F.inicio), J = Math.max(4, ((F.fim - F.inicio) / h) * m);
var K = Cronograma.cat(F.categoria).cor, L = F.folga || 0;
var M = (F.preds && F.preds.length) ? Cronograma.predsTexto(F, w) : "início da obra";
var N = Util.esc(F.nome) + (F.marco ? ' — MARCO (sem duração) · ' + F.dataInicio.toLocaleDateString("pt-BR") : ' — ' + F.duracao + ' dia(s) · ' + F.dataInicio.toLocaleDateString("pt-BR") + ' → ' + F.dataFim.toLocaleDateString("pt-BR")) +
(F.critico ? ' · CRÍTICA (sem folga)' : ' · folga de ' + L + ' dia(s), até ' + F.dataLimite.toLocaleDateString("pt-BR")) +
' · depende de: ' + M;
x += '<text x="6" y="' + (H + 13) + '" font-size="10" fill="#475569"' + (F.critico ? ' font-weight="600"' : '') + '>' + Util.esc(((F.codigo ? F.codigo + " " : "") + (F.nome || "")).slice(0, 30)) + '</text>';
if (F.marco) {
var O = I, P = H + 9;
x += '<polygon class="gantt-marco' + (F.critico && !g ? ' gantt-critica' : '') + '" points="' + O.toFixed(1) + ',' + (P - 9) + ' ' + (O + 9).toFixed(1) + ',' + P + ' ' + O.toFixed(1) + ',' + (P + 9) + ' ' + (O - 9).toFixed(1) + ',' + P + '" fill="' + (F.critico && !g ? p : '#0f172a') + '"><title>' + N + '</title></polygon>';
x += '<text x="' + Math.min(i - 24, O + 12).toFixed(1) + '" y="' + (H + 13) + '" font-size="9" fill="#64748b" pointer-events="none">' + F.dataInicio.toLocaleDateString("pt-BR").slice(0, 5) + '</text>';
return;
}
if (L > 0 && !g) {
var Q = Math.max(2, (L / h) * m);
x += '<rect class="gantt-folga" x="' + (I + J).toFixed(1) + '" y="' + H + '" width="' + Q.toFixed(1) + '" height="18" rx="3" fill="' + K + '" fill-opacity="0.13" stroke="' + K + '" stroke-opacity="0.55" stroke-dasharray="3,3"><title>folga: pode ir até ' + F.dataLimite.toLocaleDateString("pt-BR") + ' sem atrasar a obra</title></rect>';
}
x += '<rect class="gantt-barra' + (F.critico && !g ? ' gantt-critica' : '') + '" x="' + I.toFixed(1) + '" y="' + H + '" width="' + J.toFixed(1) + '" height="18" rx="3" fill="' + K + '" opacity="0.92"' + (F.critico && !g ? ' stroke="' + p + '" stroke-width="1.6"' : '') + '><title>' + N + '</title></rect>';
if (J >= 30) x += '<text x="' + (I + J - 4).toFixed(1) + '" y="' + (H + 13) + '" font-size="9" font-weight="600" fill="#fff" text-anchor="end" pointer-events="none">' + F.duracao + 'd</text>';
else x += '<text x="' + Math.min(i - 24, I + J + 3).toFixed(1) + '" y="' + (H + 13) + '" font-size="9" fill="#64748b" pointer-events="none">' + F.duracao + 'd</text>';
if (L > 0 && !g) x += '<text x="' + Math.min(i - 24, s(F.fim + L) + 3).toFixed(1) + '" y="' + (H + 13) + '" font-size="9" fill="#64748b" pointer-events="none">+' + L + '</text>';
});
var C = (typeof CronoExecUI !== "undefined") ? CronoExecUI : (typeof window !== "undefined" ? window.CronoExecUI : null);
var D = (typeof GanttUI !== "undefined") ? GanttUI : (typeof window !== "undefined" ? window.GanttUI : null);
if (!g && C && D) e.etapas.forEach(function (F, G) {
(F.preds || []).forEach(function (H) {
var I = v[H]; if (I == null) return;
var J = e.etapas[I];
var K = D.eloAperta(F, J, H, e.params) && F.critico && J.critico;
var L = s(J.fim), M = u(I), N = s(F.inicio), O = u(G);
var P = K ? p : q;
x += C.caminhoElo("TI", L, M, N, O, { cor: P, cls: "gantt-dep" + (K ? " gantt-dep-critica" : ""),
larg: K ? 1.8 : 1.1, tracejada: false, labelW: j, corredor: 15 });
var Q = F.predLag && F.predLag[H];
if (Q != null && N >= L + 12) x += '<text class="gantt-lag" x="' + ((L + N) / 2).toFixed(1) + '" y="' + (M - 4) + '" font-size="8.5" fill="' + P + '" text-anchor="middle" pointer-events="none">' + (Q >= 0 ? '+' : '') + Q + 'd</text>';
});
});
x += '</svg>';
if (g || (f && f.semLegenda)) return x;
var E = function (F) { return '<span style="display:inline-block;width:16px;' + F + ';vertical-align:middle;margin-right:5px"></span>'; };
return x + '<div class="muted" style="font-size:11px;margin-top:4px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">' +
'<span>' + E('height:0;border-top:2px solid ' + p) + 'caminho crítico (sem folga)</span>' +
'<span>' + E('height:0;border-top:2px solid ' + q) + 'dependência</span>' +
'<span>' + E('width:12px;height:10px;border:1px dashed ' + q + ';border-radius:2px') + 'folga</span>' +
(B != null ? '<span>' + E('height:0;border-top:2px dashed ' + r) + 'hoje</span>' : '') +
'</div>';
},
renderGraficos: function (e) {
var f = b();
if (!(e.etapas || []).length) return f.vazio({ icone: "graficos", titulo: "Sem dados para os gráficos", texto: "Adicione etapas e itens para ver os gráficos." });
var g = Orcamento.sintetico(e);
var h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));column-gap:18px">';
h += f.secao({ titulo: "Custo por etapa", corpoHtml: this._barH(g.map(function (m) { return { rotulo: m.codigo + " " + m.nome, valor: m.custoDireto }; }), function (m) { return Util.fmtMoeda(m); }) });
h += f.secao({ titulo: "Curva ABC das etapas (Pareto)", corpoHtml: this._pareto(g) });
var i = this._mmeOrc(e);
if (i.total > 0) h += f.secao({ titulo: "Composição (MO/MAT/EQ)", corpoHtml: this._donut([{ rotulo: "Mão de obra", valor: i.mo, cor: "#2563eb" }, { rotulo: "Material", valor: i.mat, cor: "#16a34a" }, { rotulo: "Equipamento", valor: i.eq, cor: "#f59e0b" }]) +
(i.cobertura ? '<p class="muted" style="font-size:12px;margin:6px 0 0">' + Util.esc(i.cobertura) + ". O gráfico conta só os separados.</p>" : "") });
if (typeof Cronograma !== "undefined") {
var j = Cronograma.estimar(e), k = {};
j.etapas.forEach(function (m) { k[m.categoria] = (k[m.categoria] || 0) + m.duracao; });
var l = Object.keys(k).map(function (m) { return { rotulo: Cronograma.cat(m).nome, valor: k[m], cor: Cronograma.cat(m).cor }; });
h += f.secao({ titulo: "Prazo por categoria (dias)", corpoHtml: this._barH(l, function (m) { return Util.fmtNum(m, 0) + ' dia(s)'; }) });
}
h += '</div>';
h += f.secao({ titulo: "Curva S — avanço físico-financeiro acumulado", corpoHtml: this._curvaS(e) });
return h;
},
_curvaS: function (e) {
if (typeof Cronograma === "undefined") return '<div class="muted">—</div>';
var f = Cronograma.estimar(e), g = f.totalSemanas, h = f.params.diasUteisSemana || 5;
var i = [], j = 0, k;
for (k = 0; k < g; k++) i[k] = 0;
f.etapas.forEach(function (F) {
j += F.custo;
var G = F.inicio / h, H = F.fim / h, I = Math.max(0.01, H - G);
for (var J = 0; J < g; J++) { var K = Math.max(0, Math.min(J + 1, H) - Math.max(J, G)); if (K > 0) i[J] += F.custo * (K / I); }
});
var l = 0, m = [], n = j || 1;
for (k = 0; k < g; k++) { l += i[k]; m.push(l / n * 100); }
var o = 640, p = 200, q = 34, r = 22, s = 10, t = 12, u = o - q - t, v = p - r - s;
var w = function (F) { return q + (g <= 1 ? u : (F / (g - 1)) * u); };
var x = function (F) { return s + (1 - F / 100) * v; };
var y = "";
[0, 25, 50, 75, 100].forEach(function (F) { var G = x(F); y += '<line x1="' + q + '" y1="' + G.toFixed(1) + '" x2="' + (o - t) + '" y2="' + G.toFixed(1) + '" stroke="#e2e8f0"/><text x="2" y="' + (G + 3).toFixed(1) + '" font-size="9" fill="#94a3b8">' + F + '%</text>'; });
var z = "M" + w(0).toFixed(1) + "," + x(0).toFixed(1) + " " + m.map(function (F, G) { return "L" + w(G).toFixed(1) + "," + x(F).toFixed(1); }).join(" ") + " L" + w(g - 1).toFixed(1) + "," + x(0).toFixed(1) + " Z";
var A = m.map(function (F, G) { return (G ? "L" : "M") + w(G).toFixed(1) + "," + x(F).toFixed(1); }).join(" ");
var B = m.map(function (F, G) { return '<circle cx="' + w(G).toFixed(1) + '" cy="' + x(F).toFixed(1) + '" r="2.5" fill="#2563eb"><title>Semana ' + (G + 1) + ': ' + F.toFixed(1) + '% acumulado</title></circle>'; }).join("");
var C = "", D = Math.max(1, Math.ceil(g / 10));
for (var E = 0; E < g; E += D) C += '<text x="' + w(E).toFixed(1) + '" y="' + (p - 6) + '" font-size="8" fill="#94a3b8">S' + (E + 1) + '</text>';
return '<svg viewBox="0 0 ' + o + ' ' + p + '" style="width:100%">' + y + '<path d="' + z + '" fill="#2563eb" opacity="0.08"/><path d="' + A + '" fill="none" stroke="#2563eb" stroke-width="2"/>' + B + C + '</svg>' +
'<div class="muted" style="font-size:11px">Custo distribuído ao longo das ' + g + ' semanas do cronograma (etapas em paralelo somam na semana). Total: ' + Util.fmtMoeda(j) + '.</div>';
},
_mmeOrc: function (e) {
var f = 0, g = 0, h = 0;
var i = (e.etapas || []).some(function (l) { return (l.itens || []).some(function (m) {
return Util.num(m.custoUnitario) > 0 && !(Util.num(m.custoMO) + Util.num(m.custoMAT) + Util.num(m.custoEQ) > 0); }); });
if (i && typeof Colunas !== "undefined" && Colunas.categorias) {
try {
var j = Colunas.categorias(e, null, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(e) : null), k = j.total;
return { mo: k.mo, mat: k.mat, eq: k.eq, total: k.mo + k.mat + k.eq, cobertura: j.cobertura.sem ? Colunas.textoCobertura(j.cobertura) : "" };
} catch (l) { }
}
(e.etapas || []).forEach(function (l) { (l.itens || []).forEach(function (m) {
var n = Util.num(m.quantidade);
var o = m.modoCusto;
if (o !== "matEq") f += Util.num(m.custoMO) * n;
if (o !== "mo") { g += Util.num(m.custoMAT) * n; h += Util.num(m.custoEQ) * n; }
}); });
return { mo: f, mat: g, eq: h, total: f + g + h };
},
_barH: function (e, f) {
var g = e.reduce(function (i, j) { return Math.max(i, j.valor); }, 0) || 1;
var h = f || function (i) { return i >= 1000 ? Util.fmtMoeda(i) : Util.fmtNum(i, 0); };
return '<div>' + e.map(function (i) {
var j = (i.valor / g) * 100, k = i.cor || "#2563eb";
return '<div style="margin:5px 0"><div style="font-size:11px;color:var(--texto-fraco);display:flex;justify-content:space-between"><span>' + Util.esc(String(i.rotulo).slice(0, 34)) + '</span><span>' + h(i.valor) + '</span></div>' +
'<div style="background:var(--linha);border-radius:4px;height:14px"><div style="width:' + j.toFixed(1) + '%;background:' + k + ';height:14px;border-radius:4px"></div></div></div>';
}).join("") + '</div>';
},
_pareto: function (e) {
var f = e.slice().sort(function (i, j) { return j.custoDireto - i.custoDireto; });
var g = f.reduce(function (i, j) { return i + j.custoDireto; }, 0) || 1, h = 0;
return '<table class="tbl" style="font-size:12px"><thead><tr><th>Etapa</th><th class="num">Custo</th><th class="num">%</th><th class="num">acum.</th><th>Cl.</th></tr></thead><tbody>' +
f.map(function (i) {
var j = i.custoDireto / g * 100; h += j; var k = h <= 80 ? "A" : (h <= 95 ? "B" : "C"), l = k === "A" ? "#dc2626" : (k === "B" ? "#f59e0b" : "#16a34a");
return '<tr><td>' + Util.esc((i.codigo + " " + i.nome).slice(0, 26)) + '</td><td class="num">' + Util.fmtMoeda(i.custoDireto) + '</td><td class="num">' + Util.fmtPct(j, 1) + '</td><td class="num">' + Util.fmtPct(h, 1) + '</td><td><b style="color:' + l + '">' + k + '</b></td></tr>';
}).join("") + '</tbody></table>';
},
_donut: function (e) {
var f = e.reduce(function (m, n) { return m + n.valor; }, 0) || 1, g = -Math.PI / 2, h = 60, i = 80, j = 80, k = "";
e.forEach(function (m) {
var n = m.valor / f, o = g, p = g + n * 2 * Math.PI; g = p;
if (n >= 0.999) {
k += '<circle cx="' + i + '" cy="' + j + '" r="' + h + '" fill="' + m.cor + '"><title>' + Util.esc(m.rotulo) + ': ' + Util.fmtPct(n * 100, 1) + '</title></circle>';
return;
}
var q = i + h * Math.cos(o), r = j + h * Math.sin(o), s = i + h * Math.cos(p), t = j + h * Math.sin(p), u = n > 0.5 ? 1 : 0;
k += '<path d="M' + i + ',' + j + ' L' + q.toFixed(1) + ',' + r.toFixed(1) + ' A' + h + ',' + h + ' 0 ' + u + ',1 ' + s.toFixed(1) + ',' + t.toFixed(1) + ' Z" fill="' + m.cor + '"><title>' + Util.esc(m.rotulo) + ': ' + Util.fmtPct(n * 100, 1) + '</title></path>';
});
var l = e.map(function (m) { return '<div style="font-size:12px;display:flex;align-items:center;gap:6px"><span style="width:11px;height:11px;background:' + m.cor + ';border-radius:2px;display:inline-block"></span>' + Util.esc(m.rotulo) + ' — <b>' + Util.fmtPct(m.valor / f * 100, 1) + '</b></div>'; }).join("");
return '<div style="display:flex;gap:14px;align-items:center"><svg viewBox="0 0 160 160" style="width:140px;flex:none">' + k + '<circle cx="' + i + '" cy="' + j + '" r="32" fill="var(--card,#fff)"/></svg><div>' + l + '</div></div>';
},
renderRelatorios: function (e) {
var f = b();
var g = Orcamento.curvaABC(e);
var h = Orcamento.cronograma(e);
if (!g.linhas.length) return f.vazio({ icone: "relatorios", titulo: "Sem itens para a Curva ABC", texto: "Adicione itens para ver Curva ABC e Cronograma." });
var i = { A: "verde", B: "amarelo", C: "vermelho" };
var j = ["A", "B", "C"].map(function (m) {
var n = g.resumo[m];
return "Classe " + m + ": " + n.qtd + " itens, " + Util.fmtMoeda(n.valor) + " (" + Util.fmtPct(n.pct, 1) + " do custo)";
}).join(" · ");
var k = '<table class="tbl"><thead><tr><th>Classe</th><th>Código</th><th>Descrição</th>' +
'<th class="num">Custo</th><th class="num">% Indiv.</th><th class="num">% Acum.</th><th style="width:120px">Participação</th></tr></thead><tbody>';
g.linhas.forEach(function (m) {
k += '<tr><td><span class="pill" style="background:var(--' + i[m.classe] + ');color:var(--sobre-aco,#fff)">' + m.classe + '</span></td>' +
'<td>' + Util.esc(m.codigo) + '</td><td>' + Util.esc(m.descricao.slice(0, 50)) + '</td>' +
'<td class="num">' + Util.fmtMoeda(m.custoTotal) + '</td>' +
'<td class="num">' + Util.fmtPct(m.pct, 1) + '</td>' +
'<td class="num">' + Util.fmtPct(m.acumPct, 1) + '</td>' +
'<td><div style="background:var(--surface-2);border-radius:4px;height:10px;overflow:hidden">' +
'<div style="background:var(--' + i[m.classe] + ');height:100%;width:' + Math.max(2, m.pct) + '%"></div></div></td></tr>';
});
k += '</tbody></table>';
var l = f.secao({ titulo: "Curva ABC de Itens", sub: j, corpoHtml: k });
if (typeof OrcPrecosUI !== "undefined") l += OrcPrecosUI.secaoRelatorio(e);
l += this._fisicoFinanceiroEtapa(e, h, { link: true });
return l;
},
_fisicoFinanceiroEtapa: function (e, f, g) {
g = g || {};
var h = g.modo === "pct", i = "";
function j(o) { return h ? (f.total ? Util.fmtPct((o / f.total) * 100, 1) : "—") : (o > 0.005 ? Util.fmtMoeda(o) : "—"); }
function k(o) { return h ? (f.total ? Util.fmtPct((o / f.total) * 100, 1) : "—") : Util.fmtMoeda(o); }
var l = '<label class="muted" for="cron-meses" style="font-size:var(--t-micro);align-self:center">Prazo (meses)</label>' +
'<input id="cron-meses" class="cell" style="width:70px;border:1px solid var(--linha)" value="' + f.meses + '">';
if (g.link) i += '<div style="font-size:var(--t-micro);margin:0 0 10px"><a role="button" tabindex="0" style="cursor:pointer;text-decoration:underline" data-acao="crono-ir-ff">ver em Cronograma → Físico-financeiro</a> <span class="muted">(também por subetapa e por serviço, em R$ ou %)</span></div>';
if (f.base === "gantt" && f.estouro) {
i += '<div class="muted" style="font-size:var(--t-micro);margin:0 0 10px">' +
'<b style="color:var(--amarelo)">A obra dura ' + (f.meses + f.estouro) + ' meses:</b> os ' + f.estouro +
' mês(es) que passam do prazo digitado estão somados na última coluna (' + Util.esc(f.rotulos[f.meses - 1]) + ').' +
'</div>';
}
i += '<div style="overflow:auto"><table class="tbl"><thead><tr><th>Etapa</th>';
for (var m = 0; m < f.meses; m++) i += '<th class="num">' + Util.esc((f.rotulos && f.rotulos[m]) || ('Mês ' + (m + 1))) + '</th>';
i += '<th class="num">Total</th></tr></thead><tbody>';
f.etapas.forEach(function (o) {
i += '<tr><td>' + Util.esc(o.codigo + " " + o.nome) + '</td>';
o.meses.forEach(function (p) { i += '<td class="num">' + j(p) + '</td>'; });
i += '<td class="num"><b>' + k(o.total) + '</b></td></tr>';
});
i += '</tbody><tfoot>';
i += '<tr class="etapa-row"><td>Total mensal</td>';
f.totaisMes.forEach(function (o) { i += '<td class="num">' + k(o) + '</td>'; });
i += '<td class="num">' + k(f.total) + '</td></tr>';
i += '<tr><td class="muted">Acumulado %</td>';
f.acumPct.forEach(function (o) { i += '<td class="num muted">' + Util.fmtPct(o, 1) + '</td>'; });
i += '<td class="num muted">100%</td></tr>';
i += '</tfoot></table></div>';
if (g.pico && f.totaisMes.length) {
var n = 0;
f.totaisMes.forEach(function (o, p) { if (o > f.totaisMes[n]) n = p; });
i += '<div class="muted" style="font-size:var(--t-micro);margin-top:6px">Mês de maior desembolso: <b>' + Util.esc((f.rotulos && f.rotulos[n]) || ('Mês ' + (n + 1))) + '</b> (' + k(f.totaisMes[n]) + ')' +
(f.estouro && n === f.meses - 1 ? ' — é a coluna que soma os meses além do prazo digitado' : '') + '.</div>';
}
i += f.base === "gantt"
? '<p class="watermark-hint mt">Valores com BDI distribuídos pela duração de cada etapa no cronograma (aba Cronograma). O prazo em meses define as colunas — para mudar a distribuição, ajuste as durações no cronograma.</p>'
: '<p class="watermark-hint mt">Distribuição sequencial proporcional ao peso de cada etapa (valores com BDI). Ajuste o prazo para recalcular.</p>';
return b().secao({ titulo: "Cronograma Físico-Financeiro", acoesHtml: l, corpoHtml: i });
},
_dicaRegimeBdi: function () {
var e = (typeof Empresa !== "undefined" && Empresa.regime) ? Empresa.regime() : "";
var f;
if (e === "simples") f = "Simples Nacional: os tributos saem em guia única (DAS), pela alíquota efetiva da empresa. Confira se o item Impostos do BDI reflete isso em vez de somar PIS, COFINS e ISS por fora.";
else if (e === "presumido") f = "Lucro Presumido: PIS e COFINS são cumulativos. Confira se o item Impostos do BDI usa as alíquotas desse regime; o ISS depende do município da obra.";
else if (e === "real") f = "Lucro Real: PIS e COFINS são não cumulativos (com créditos). Confira se o item Impostos do BDI reflete o regime e os créditos que a empresa realmente aproveita.";
else f = "Regime tributário não informado. Cadastre em Empresa para ver aqui uma orientação sobre o item Impostos do BDI.";
return '<div class="muted" style="font-size:var(--t-micro);margin-top:8px" data-regime="' + Util.esc(e) + '"><b>Regime da empresa' + (e ? ": " + Util.esc(Empresa.regimeRotulo()) : "") + '.</b> ' + Util.esc(f) + '</div>';
},
_licitacaoPainel: function (e) {
if (typeof Licitacao === "undefined" || !Licitacao.ativo(e)) return "";
var f = b(), g = Licitacao.cfg(e), h = Licitacao.identificacao(e) || {}, i = Licitacao.avisos(e);
var j = [h.orgao, h.processo ? "processo " + h.processo : "", h.sessao ? "sessão " + h.sessao : "", h.criterio,
h.valorEstimado > 0 ? "estimado " + Util.fmtMoeda(h.valorEstimado) : "", h.dataBase ? "data-base " + h.dataBase : ""].filter(function (s) { return !!s; });
var k = function (s, t, u) { return '<button class="btn ghost sm n3" data-acao="' + s + '" title="' + Util.esc(u) + '">' + t + '</button>'; };
var l = "", m = [];
if (g.certamepro) {
m.push(k("lic-desconto", "Desconto linear…", "Um percentual único sobre os preços de referência do órgão"));
if (g.descontoLinear) m.push(k("lic-desconto-desfazer", "Desfazer desconto (" + Util.fmtNum(g.descontoLinear.pct, 2) + "%)", "Volta os preços ao que eram antes do desconto linear"));
m.push(k("lic-desconto-itens", "Desconto por item…", "Um percentual por item (e um padrão) sobre os preços de referência do órgão"));
if (g.descontoItens) m.push(k("lic-desconto-itens-desfazer", "Desfazer desconto por item", "Volta os preços ao que eram antes do desconto por item"));
m.push(k("lic-readequar", "Readequar ao lance…", "Cria uma cópia do orçamento no preço do último lance (mesmo fator em todos os itens, centavos acertados item a item) e gera a proposta completa nela. O orçamento do certame não muda."));
if (typeof LicitacaoDocs !== "undefined") l += k("lic-pacote", "Gerar pacote da proposta", "Carta, resumo, planilha, analítico, composições, curva ABC, cronograma, BDI e encargos no timbrado da empresa (PDF). Confere antes se falta algum dado.");
m.push(k("lic-cenarios", "Comparar cenários…", "Total, % do estimado, margem e exequibilidade para vários descontos, sem alterar nada"));
if (typeof LicitacaoAuto !== "undefined") l += k("lic-orcar-auto", "Orçar sozinho", "Aplica o preset, refaz o preço pelas bases que o edital exige, calcula o BDI e devolve ao CertamePRO, sem clique. Pede confirmação.");
l += k("lic-trava", g.travaLiberada ? "Travar itens do órgão" : "Liberar edição", g.travaLiberada
? "Trava de novo quantidade, descrição e remoção dos itens do órgão"
: "Permite alterar quantidade, descrição e remover itens do órgão (só quando o edital permitir)");
}
if (g.devolverPara) l += k("lic-devolver", "Devolver ao CertamePRO", "Gera o Excel _PRO.xlsx e envia ao certame de origem");
l = l.replace('class="btn ghost sm n3" data-acao="lic-pacote"', 'class="btn primary sm n3" data-acao="lic-pacote"');
if (m.length) l += b().mais(m, "Mais ações");
var n = f.aviso({ tom: "info", titulo: "Licitação" + (g.certamepro ? " (CertamePRO)" : ""),
textoHtml: "<span> " + Util.esc(j.join(" · ") || "dados do edital não informados") + "</span>" +
(g.certamepro && !g.travaLiberada ? " <span class=\"muted\">· itens do órgão travados (só o preço muda)</span>" : "") +
(g.travaLiberada ? " <span class=\"muted\">· trava liberada</span>" : "") + this._licFaixa(e),
acaoHtml: l });
var o = i.resumo || [], p = o.filter(function (s) { return s.tom === "erro"; }), q = o.filter(function (s) { return s.tom !== "erro"; });
if (q.length >= 2) {
var r = q.some(function (s) { return s.tom === "alerta"; }) ? "alerta" : "info";
n += f.aviso({ tom: r, textoHtml: '<details class="lic-avisos"><summary><b>Avisos do CertamePRO (' + q.length + ')</b> <span class="muted">— ver</span></summary><ul style="margin:6px 0 0 18px">' +
q.map(function (s) {
return "<li>" + Util.esc(s.texto) + (s.detalhes && s.detalhes.length ? '<ul style="margin:4px 0 0 16px">' + s.detalhes.map(function (t) { return "<li>" + Util.esc(t) + "</li>"; }).join("") + "</ul>" : "") + "</li>";
}).join("") + "</ul></details>" });
o = p;
}
o.forEach(function (s) {
if (s.detalhes && s.detalhes.length) {
n += f.aviso({ tom: s.tom, textoHtml: "<details><summary>" + Util.esc(s.texto) + " <span class=\"muted\">(ver)</span></summary><ul style=\"margin:6px 0 0 18px\">" +
s.detalhes.map(function (t) { return "<li>" + Util.esc(t) + "</li>"; }).join("") + "</ul></details>" });
return;
}
n += f.aviso({ tom: s.tom, texto: s.texto });
});
n += this._licAutoAviso(e);
n += this._licBasesPainel(e);
return n;
},
_licItensSemDetalhe: function (e) {
var f = [];
(e && e.etapas || []).forEach(function (g) {
var h = function (i) {
if (!i || !i.codigo || i.codigo === "—") return;
var j = String(i.origem || "").toUpperCase().trim();
var k = String(i.baseFonte || (Orcamento.ehSinapi(i.origem) ? "SINAPI" : ((j && j !== "PROPRIA" && typeof Bases !== "undefined" && Bases.META && Bases.META[j]) ? j : "PROPRIO"))).toUpperCase();
if (Orcamento.ehSinapi(k)) return;
if (Array.isArray(i.insumos) && i.insumos.length) return;
var l = "";
if (k === "PROPRIO" || k === "PROPRIA") {
var m = (typeof Bases !== "undefined" && Bases.obter) ? Bases.obter("PROPRIA", i.codigo) : null;
if (!(m && m.insumos && m.insumos.length)) l = "item sem base oficial e sem composição própria";
} else if (typeof AnaliticoBases !== "undefined") {
if (!AnaliticoBases.suporta(k)) l = k + ": o OrçaPRO não tem o detalhamento desta base";
else if (AnaliticoBases.semPublicacao(k)) l = AnaliticoBases.semPublicacao(k);
}
if (l) f.push({ codigo: String(i.codigo), descricao: String(i.descricao || ""), fonte: k, motivo: l });
};
(g.itens || []).forEach(h);
(g.subetapas || g.subs || []).forEach(function (i) { (i && i.itens || []).forEach(h); });
});
return f;
},
_licFaixa: function (e) {
if (typeof Licitacao === "undefined" || !Licitacao.ativo(e)) return "";
var f = [];
var g = function (n, o, p, q) {
return '<button type="button" class="lic-faixa-chip lic-faixa-' + n + '" ' + p + (q ? ' title="' + Util.esc(q) + '"' : '') + '>' +
'<span class="lic-faixa-ic" aria-hidden="true">' + (n === "ok" ? "✓" : (n === "info" ? "i" : "!")) + '</span>' + o + '</button>';
};
if (Licitacao.temBasesExigidas && Licitacao.temBasesExigidas(e)) {
var h = (typeof App !== "undefined" && App._licCtxBases) ? App._licCtxBases() : {};
var i = [];
try { i = Licitacao.situacaoBases(e, h); } catch (n) { i = []; }
var j = i.filter(function (n) { return n.estado !== "instalada" && n.estado !== "outra"; });
f.push(j.length
? g("alerta", "Faltam " + j.length + " base(s) do edital", 'data-acao="lic-bases-auto"', "Instalar agora: " + j.map(function (n) { return Licitacao.fmtBase(n.exigida); }).join(", "))
: g("ok", "Bases do edital em uso", 'data-acao="lic-bases-auto"', i.map(function (n) { return Licitacao.fmtBase(n.exigida); }).join(", ")));
}
var k = this._licItensSemDetalhe(e);
if (k.length) {
var l = {}; k.forEach(function (n) { l[n.fonte] = (l[n.fonte] || 0) + 1; });
f.push(g("info", k.length + " item(ns) sem detalhamento publicado", 'data-acao="lic-faixa-semdet"',
Object.keys(l).map(function (n) { return n + ": " + l[n]; }).join(" · ") + " — clique para ver quais e o que fazer"));
} else f.push(g("ok", "Todos os itens com detalhamento", 'data-acao="lic-faixa-semdet"', ""));
var m = null;
try { m = Orcamento.calcular(e); } catch (n) { m = null; }
if (m) f.push(m.pct > 0 ? g("ok", "BDI " + Util.fmtPct(m.pct), 'data-aba="bdi"', "Abrir BDI & Parâmetros")
: g("alerta", "BDI 0%: informe o BDI", 'data-aba="bdi"', "Sem BDI todos os preços ficam abaixo da referência do órgão"));
return '<div class="lic-faixa" role="group" aria-label="O que falta para entregar a proposta"><span class="lic-faixa-tit">Para entregar:</span>' +
f.join('<span class="lic-faixa-sep" aria-hidden="true">›</span>') + '</div>';
},
_licAutoAviso: function (e) {
if (typeof LicitacaoAuto === "undefined" || !LicitacaoAuto.naoConferido(e)) return "";
var f = LicitacaoAuto.automatico(e), g = (f.baixa_confianca || []).length;
var h = (typeof App !== "undefined" && App._licAutoVer === true);
var i = '<button class="btn ghost sm n3" data-acao="lic-auto-ver" title="Destaca na planilha as linhas que ficaram com o preço do órgão">' + (h ? "Esconder destaque" : "Ver itens") + '</button>' +
'<button class="btn sm n3" data-acao="lic-auto-conferido" title="Confirma que você conferiu o orçamento. Ao devolver depois, o CertamePRO recebe a marca de conferido.">Marcar como conferido</button>';
var j = (f.resumo ? f.resumo.pela_base + " de " + f.resumo.itens + " itens pelo preço da base exigida; " : "") +
'<b>' + g + ' item(ns) de baixa confiança</b> ficaram com o preço do órgão.' +
(g ? '' : ' Nenhum item ficou de fora.') + ' Preset: ' + Util.esc(f.preset || "") + (f.preset_deduzido ? " (deduzido)" : "") + '.';
return b().aviso({ tom: "alerta", titulo: "Orçamento montado sozinho — não conferido por você", textoHtml: j, acaoHtml: i });
},
_licBasesPainel: function (e) {
if (typeof Licitacao === "undefined" || !Licitacao.temBasesExigidas || !Licitacao.temBasesExigidas(e)) return "";
var f = (typeof App !== "undefined" && App._licCtxBases) ? App._licCtxBases() : {};
if (typeof App !== "undefined" && App._licBasesFatos) App._licBasesFatos();
var g = Licitacao.situacaoBases(e, f);
var h = g.filter(function (n) { return n.estado !== "instalada" && n.estado !== "outra"; }).length;
var i = g.filter(function (n) { return n.estado === "outra"; });
var j = Licitacao.cfg(e) || {};
var k = b();
var l = this._licBasesLinhas(g) +
(j.basesExigidasIgnoradas ? '<div class="muted" style="font-size:11.5px;margin-top:4px">' + j.basesExigidasIgnoradas +
" entrada(s) do pacote sem fonte ou competência válida foram ignoradas — confira no edital.</div>" : "") +
(h ? '<div style="font-size:12px;margin-top:6px"><b>O Orçamentista fica bloqueado</b> até cada base estar em uso ou com a escolha registrada — nunca precifica com outra tabela em silêncio.</div>' : "");
var m = k.aviso({ tom: h ? "alerta" : (i.length ? "alerta" : "ok"), titulo: "Bases exigidas pelo edital", textoHtml: l });
i.forEach(function (n) {
m += k.aviso({ tom: "alerta", texto: "Usando " + Licitacao.fmtBase(n.emUso) + " — o edital pede " + Licitacao.fmtBase(n.exigida) + ". A escolha está registrada no Quadro de Justificativa de Preços." });
});
return m;
},
_licBasesLinhas: function (e) {
var f = { instalada: "var(--verde)", outra: "#b45309", disponivel: "#1d4ed8", indisponivel: "#b91c1c" };
var g = { instalada: "em uso", outra: "outra em uso (registrada)", disponivel: "disponível para baixar", indisponivel: "indisponível" };
return '<div class="lic-bases" style="margin-top:4px">' + e.map(function (h) {
var i = Util.esc(Licitacao.chaveBase(h.exigida));
var j = "";
if (h.estado === "disponivel" || h.estado === "indisponivel" || h.estado === "outra") {
if (!h.semFonte) j += '<button class="btn ghost sm n3" data-acao="lic-base-instalar" data-lic-base="' + i + '" title="Procura o mês exato no disco, no servidor da RA e no espelho, e confere UF, mês e regime pelo conteúdo">' +
(h.estado === "disponivel" ? "Instalar" : "Procurar e instalar") + "</button>";
if (h.estado !== "outra") j += '<button class="btn ghost sm n3" data-acao="lic-base-outra" data-lic-base="' + i + '" title="Usar a base em uso (ou a atual) no lugar da exigida — fica registrado na justificativa de preços">Usar outra e registrar</button>';
}
return '<div class="lic-base" data-lic-base-linha="' + i + '" data-estado="' + Util.esc(h.estado) + '" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:3px 0">' +
"<b>" + Util.esc(Licitacao.fmtBase(h.exigida)) + "</b>" +
'<span style="font-size:12px;color:' + (f[h.estado] || "inherit") + '">' + Util.esc(g[h.estado] || h.estado) + "</span>" +
'<span class="muted" style="font-size:11.5px">' + Util.esc(h.texto) + "</span>" + j + "</div>";
}).join("") + "</div>";
},
_dataBr: function (e) {
var f = String(e || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
return f ? (f[3] + "/" + f[2] + "/" + f[1] + (f[4] ? " " + f[4] + ":" + f[5] : "")) : "";
},
_metaParametros: function (e) {
var f;
try { f = Orcamento.garantirConfig(e); } catch (k) { return ""; }
var g = "";
var h = (typeof Arred !== "undefined")
? Arred.rotulo(f.arredondamento) + (Arred.ehPadraoTcu(f.arredondamento) ? " (padrão do TCU)" : "") +
" · BDI " + (f.bdiIncidencia === "final" ? "no preço final" : "no preço unitário")
: "";
if (h) g += '<div><span>Critério</span> ' + Util.esc(h) + "</div>";
var i = f.licitacao || {};
if (i.ativo) {
var j = [i.tipo || "", i.processo ? "Processo " + i.processo : "",
this._dataBr(i.abertura) ? "Abertura " + this._dataBr(i.abertura) : ""].filter(function (k) { return !!k; });
g += '<div><span>Licitação</span> ' + Util.esc(j.join(" · ") || "sim") + "</div>";
}
if (f.categoria) g += '<div><span>Categoria</span> ' + Util.esc(f.categoria) + "</div>";
return g;
},
renderRelatorioCompleto: function (e, f) {
var g = Orcamento.totais(e);
var h = Orcamento.sintetico(e);
var i = e.bdi ? e.bdi.percentual : 0;
var j = ((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") || (f && f.empresa) || "Sua Empresa";
var k = new Date().toLocaleDateString("pt-BR");
var l = '<div class="rel-doc">';
var m = (typeof Empresa !== "undefined" && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : j;
if (m) l += '<div class="wm">' + Util.esc(m) + '</div>';
l += '<div class="rel-head">' +
'<div><div class="rel-emp">' + Util.esc(j) + '</div><h1>Relatório de Orçamento</h1>' +
'<div class="rel-sub">' + Util.esc(e.nome) + '</div></div>' +
'<div class="rel-meta">' +
'<div><span>Nº</span> ' + Util.esc(e.numero) + '</div>' +
'<div><span>Cliente</span> ' + Util.esc(e.cliente.nome || "—") + '</div>' +
'<div><span>Obra</span> ' + Util.esc((e.obra && e.obra.nome) || "—") + '</div>' +
'<div><span>' + (Orcamento.basesUsadas(e).length > 1 ? "Bases" : "Base") + '</span> ' + Util.esc(Orcamento.basesUsadasTexto(e)) + '</div>' +
'<div><span>Data</span> ' + k + '</div>' +
this._metaParametros(e) +
'</div></div>';
l += '<div class="rel-kpis">' +
'<div><span>Custo Direto</span><b>' + Util.fmtMoeda(g.custoDireto) + '</b></div>' +
'<div><span>BDI</span><b>' + Util.fmtPct(g.bdiPercentual) + '</b></div>' +
'<div><span>Valor BDI</span><b>' + Util.fmtMoeda(g.bdiValor) + '</b></div>' +
'<div class="dest"><span>Preço de Venda</span><b>' + Util.fmtMoeda(g.precoVenda) + '</b></div></div>';
var n = Orcamento.avisoTotalParcial ? Orcamento.avisoTotalParcial(e) : "";
if (n) l += '<p style="color:#b42318;font-weight:700;margin:4px 0">' + Util.esc(n) + '</p>';
var o = Util.arr(e.etapas).some(function (H) { return H && H.opcional; });
var p = ' <i data-opcional="1" style="font-weight:400;color:#b45309">(adicional opcional)</i>';
if (o) l += '<p class="muted" data-nota="rel-opcional" style="font-size:11.5px;margin:-4px 0 8px">O preço de venda inclui <b>' + Util.fmtMoeda(g.precoOpcional) +
'</b> de etapas marcadas como <b>adicional opcional</b>, que a proposta imprime fora do valor total. Valor total da proposta, sem elas: <b>' + Util.fmtMoeda(g.precoObrigatorio) + '</b>.</p>';
l += '<h2 class="rel-tit">1. Planilha Sintética (por etapa)</h2>';
l += '<table class="prop-tbl"><thead><tr><th>Cód</th><th>Etapa</th>' +
'<th class="r">Itens</th><th class="r">Custo Direto</th><th class="r">Preço Venda</th><th class="r">Peso</th></tr></thead><tbody>';
h.forEach(function (H) {
l += '<tr><td>' + Util.esc(H.codigo) + '</td><td>' + Util.esc(H.nome) + (H.opcional ? p : '') + '</td>' +
'<td class="r">' + H.qtdItens + '</td><td class="r">' + Util.fmtMoeda(H.custoDireto) + '</td>' +
'<td class="r">' + Util.fmtMoeda(H.precoVenda) + '</td><td class="r">' + Util.fmtPct(H.peso, 1) + '</td></tr>';
});
l += '</tbody><tfoot><tr><td colspan="3">TOTAL</td><td class="r">' + Util.fmtMoeda(g.custoDireto) +
'</td><td class="r">' + Util.fmtMoeda(g.precoVenda) + '</td><td class="r">100%</td></tr>' +
(o ? '<tr><td colspan="4">Adicionais opcionais (incluídos no total acima)</td><td class="r">' + Util.fmtMoeda(g.precoOpcional) + '</td><td></td></tr>' +
'<tr><td colspan="4">Valor total da proposta (sem os adicionais opcionais)</td><td class="r">' + Util.fmtMoeda(g.precoObrigatorio) + '</td><td></td></tr>' : '') +
'</tfoot></table>';
var q = 2;
var r = Orcamento.calcular(e), s = {}, t = [];
var u = r.bdiNoPU ? "Preço Venda" : "Preço de custo";
l += '<h2 class="rel-tit">2. Planilha Analítica (detalhada)</h2>';
if (!r.bdiNoPU) l += '<p class="muted" style="font-size:11.5px;margin:-4px 0 6px">Neste orçamento o BDI incide sobre o preço final: as linhas abaixo saem a <b>custo</b> e o BDI é uma parcela única. O preço de venda por etapa está no <b>Resumo Sintético</b> (seção 1).</p>';
var v = (typeof Colunas !== "undefined") ? Colunas.layout(e) : { pubdi: false, cat: false, ref: false, nPre: 0, nPos: 0, total: 8 };
var w = v.cat ? Colunas.categorias(e, r, (typeof App !== "undefined" && App._colunasCtx) ? App._colunasCtx(e) : null) : null;
if (w && w.cobertura.sem) l += '<p class="muted" style="font-size:11.5px;margin:-2px 0 6px">Custo MO/MAT/EQ: ' + Util.esc(Colunas.textoCobertura(w.cobertura)) + ' (' + Util.esc(Colunas.textoMotivos(w.cobertura)) + '). Itens sem separação ficam com “—” e fora dos subtotais: nada é rateado.</p>';
var x = v.ref ? Colunas.mapaReferencias(e, r) : {};
var y = function (H) { return String(H || "").replace(/class="num/g, 'class="r'); };
var z = 8 + v.nPre + v.nPos;
l += '<table class="prop-tbl"><thead><tr><th>Item</th><th>Código</th><th>Descrição</th><th>Un</th>' +
'<th class="r">Qtd</th><th class="r">Custo Unit.</th>' +
(v.pubdi ? '<th class="r">Preço unit. c/ BDI</th>' : '') +
(v.ref ? '<th class="r">Preço ref.</th><th class="r" title="' + Util.esc(Colunas.DICA_DESCLASSIFICA) + '">Dif. %</th>' : '') +
'<th class="r">Custo Total</th>' +
(v.cat ? '<th class="r">Custo MO</th><th class="r">Custo MAT</th><th class="r">Custo EQ</th>' : '') +
'<th class="r">' + u + '</th></tr></thead><tbody>';
r.linhas.forEach(function (H) {
s[H.etapaIdx + "|" + H.itemIdx] = H;
var I = t[H.etapaIdx] || (t[H.etapaIdx] = { custo: 0, venda: 0 });
I.custo += H.custoTotal; I.venda += H.precoTotal;
});
var A = {};
Util.arr(r.grupos).forEach(function (H) { A[H.subEtapaId] = H; });
Util.arr(e.etapas).forEach(function (H, I) {
var J = t[I] || { custo: 0, venda: 0 };
var K = { custoDireto: Arred.valor(J.custo, r.modo), precoVenda: Arred.valor(J.venda, r.modo) };
l += '<tr class="grp"><td><b>' + (I + 1) + '</b></td><td colspan="' + (z - 1) + '">' + Util.esc(H.nome) + (H.opcional ? p : '') + '</td></tr>';
if (!H.itens.length) l += '<tr><td colspan="' + z + '" class="muted">(sem itens)</td></tr>';
var L = null;
H.itens.forEach(function (M, N) {
var O = s[I + "|" + N] || { custoTotal: 0, precoTotal: 0, custoUnitario: 0, numero: "" };
if ((O.subEtapaId || "") !== L) {
L = O.subEtapaId || "";
if (L) {
var P = A[L] || { numero: "", nome: "", custoTotal: 0, precoTotal: 0 };
l += '<tr class="grp subetapa"><td style="padding-left:14px"><b>' + Util.esc(P.numero) + '</b></td>' +
'<td colspan="' + (5 + v.nPre) + '" style="padding-left:14px">' + Util.esc(P.nome) + '</td>' +
'<td class="r">' + Util.fmtMoeda(P.custoTotal) + '</td>' + y(c._celulasCatSub(v, w && w.porSub[L])) + '<td class="r">' + Util.fmtMoeda(P.precoTotal) + '</td></tr>';
}
}
l += '<tr><td><b>' + (O.numero || Orcamento.itemNumero(I, N)) + '</b></td><td>' + Util.esc(M.codigo) + '</td><td>' + Util.esc(M.descricao) + '</td>' +
'<td>' + Util.esc(Util.unidadeDe(M.unidade, e)) + '</td>' +
'<td class="r">' + Util.fmtNum(M.quantidade, 2) + '</td>' +
'<td class="r">' + Util.fmtMoeda(O.custoUnitario) + '</td>' +
y(c._celulasRefLinha(e, O, v, x)) +
'<td class="r">' + Util.fmtMoeda(O.custoTotal) + '</td>' +
y(c._celulasCatLinha(v, w && w.porLinha[M.id])) +
'<td class="r">' + Util.fmtMoeda(O.precoTotal) + '</td></tr>';
});
l += '<tr class="sub"><td colspan="' + (6 + v.nPre) + '">Subtotal ' + (I + 1) + " · " + Util.esc(H.nome) + '</td>' +
'<td class="r">' + Util.fmtMoeda(K.custoDireto) + '</td>' + y(c._celulasCatSub(v, w && w.porEtapa[I])) + '<td class="r">' + Util.fmtMoeda(K.precoVenda) + '</td></tr>';
});
l += '</tbody><tfoot>';
if (!r.bdiNoPU) {
l += '<tr><td colspan="' + (6 + v.nPre) + '">Custo direto</td><td class="r">' + Util.fmtMoeda(g.custoDireto) + '</td>' + (v.cat ? '<td></td><td></td><td></td>' : '') + '<td class="r">' + Util.fmtMoeda(g.custoDireto) + '</td></tr>' +
'<tr><td colspan="' + (7 + v.nPre + v.nPos) + '">BDI ' + Util.fmtPct(g.bdiPercentual) + ' (sobre o preço final)</td><td class="r">' + Util.fmtMoeda(g.bdiValor) + '</td></tr>';
}
l += '<tr><td colspan="' + (6 + v.nPre) + '">TOTAL GERAL' + this._seloPrecisao(r.modo) + '</td><td class="r">' + Util.fmtMoeda(g.custoDireto) +
'</td>' + y(c._celulasCatSub(v, w && w.total)) + '<td class="r">' + Util.fmtMoeda(g.precoVenda) + '</td></tr></tfoot></table>';
if (v.cat && w && w.total.sem) l += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px"><sup>*</sup> ' + w.total.sem + (w.total.sem === 1 ? ' item não tem' : ' itens não têm') + ' analítico (sem discriminação de mão de obra, material e equipamento): fica(m) fora dos subtotais de Custo MO/MAT/EQ — nada é rateado.</p>';
if (typeof Analitico !== "undefined" && Analitico.carregado) {
var B = {}, C = [];
Util.arr(e.etapas).forEach(function (H) {
Util.arr(H.itens).forEach(function (I) {
if (Orcamento.ehSinapi(I.origem) && I.codigo && I.codigo !== "—" && !B[I.codigo]) {
var J = Analitico.obter(I.codigo);
if (J && Util.arr(J.insumos).length) { B[I.codigo] = 1; C.push({ it: I, a: J }); }
}
});
});
if (C.length) {
q++;
l += '<h2 class="rel-tit">' + q + '. Composições e Insumos (analítico SINAPI)</h2>';
l += '<p class="muted" style="margin:-6px 0 10px;font-size:12px">' + C.length +
' composição(ões) do orçamento, detalhada(s) em insumos, mão de obra e equipamentos — coeficientes da base SINAPI ' +
Util.esc((Analitico.competencia || "") + (Analitico.uf ? " / " + Analitico.uf : "")) + '.</p>';
C.forEach(function (H) {
var I = H.a;
l += '<table class="prop-tbl" style="margin-bottom:12px"><thead>' +
'<tr class="grp"><td colspan="6">' + Util.esc(H.it.codigo) + ' · ' +
Util.esc(Util.fixEnc(I.descricao || H.it.descricao)) + ' — un. ' + Util.esc(I.unidade || H.it.unidade) + '</td></tr>' +
'<tr><th>Tipo</th><th>Código</th><th>Insumo</th><th>Un</th><th class="r">Coef.</th><th class="r">Custo Unit.</th></tr></thead><tbody>';
Util.arr(I.insumos).forEach(function (J) {
l += '<tr><td>' + (J.tipo === "COMPOSICAO" ? "Sub-comp." : "Insumo") + '</td>' +
'<td>' + Util.esc(J.codigo) + '</td>' +
'<td>' + Util.esc(Util.fixEnc(J.descricao)) + '</td>' +
'<td>' + Util.esc(J.unidade) + '</td>' +
'<td class="r">' + Util.fmtNum(J.coeficiente, 4) + '</td>' +
'<td class="r">' + Util.fmtMoeda(J.custoUnitario) + '</td></tr>';
});
l += '<tr class="sub"><td colspan="4">Composição — MO ' + Util.fmtMoeda(I.custoMO) +
' · MAT ' + Util.fmtMoeda(I.custoMAT) + ' · EQ ' + Util.fmtMoeda(I.custoEQ) + '</td>' +
'<td class="r">Custo unit.</td><td class="r">' + Util.fmtMoeda(I.custoUnitario) + '</td></tr>';
l += '</tbody></table>';
});
}
}
var D = this.renderQuadroAjustes(e, q + 1);
if (D) { q++; l += D; }
var E = (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "";
var F = (typeof Ajustes !== "undefined" && Ajustes.resumo) ? Ajustes.resumo(e) : { n: 0 };
var G = Orcamento.totais(e).qtdItens;
l += '<div class="rel-rod">' + (E ? Util.esc(E) + " · " : "") + k +
' · Custos ref. ' + Util.esc(Orcamento.basesUsadasTexto(e)) +
' com BDI ' + Util.fmtPct(i) + ' incluso no preço de venda.' +
(F.n
? ' Preços: ' + (G - F.n) + ' de ' + G + ' itens conforme a base; <b>' + F.n +
'</b> com preço próprio, detalhado(s) no quadro de justificativa.'
: ' Todos os ' + G + ' itens seguem o preço da base, sem alteração.') +
'</div>';
l += '</div>';
return l;
},
renderBdi: function (e) {
var f = e.bdi.params;
if (!f && e.bdi.percentual != null && isFinite(Util.num(e.bdi.percentual))) {
f = Bdi.paramsParaPercentual(e.bdi.percentual);
}
f = f || Bdi.paramsDoModelo("padrao");
var g = e.bdi.modeloId;
if (!CONFIG.bdiPresets[g] && g !== "dnit") g = "custom";
var h = Bdi.PARCELAS;
var i = '<label for="bdi-modelo" class="muted" style="font-size:var(--t-micro);align-self:center">Modelo</label>' +
'<select id="bdi-modelo" class="btn sm">' +
Object.keys(CONFIG.bdiPresets).map(function (m) {
return '<option value="' + m + '"' + (g === m ? " selected" : "") + '>' + CONFIG.bdiPresets[m].nome + '</option>';
}).join("") +
'<option value="dnit"' + (g === "dnit" ? " selected" : "") + '>DNIT (Acórdão TCU 2.622/2013)</option>' +
'<option value="custom"' + (g === "custom" ? " selected" : "") + '>Personalizado</option>' +
'</select>';
var j = "";
if (typeof DnitBdi !== "undefined") {
j += '<div class="muted mb" style="font-size:var(--t-micro)"><b>DNIT · Acórdão 2.622/2013</b> — CPRB atualiza por ano (Lei 14.973/2024): ' +
DnitBdi.cprbDoAno() + '% em ' + (new Date().getFullYear()) + ' · Selic ref. ' + Util.fmtNum(DnitBdi.selic, 2) + '% · ISS ' + Util.fmtNum(DnitBdi.tributos.iss, 2) + '%</div>';
}
j += '<div class="row">';
h.forEach(function (m) {
j += '<div class="field"><label>' + m[1] + ' (%)</label>' +
'<input id="bdi-' + m[0] + '" type="text" value="' + Util.fmtNum(f[m[0]], m[0] === "L" ? 4 : 2) + '"></div>';
});
j += '</div>';
j += this._dicaRegimeBdi();
j += '<div class="flex between mt" style="align-items:flex-end">' +
'<div><div class="muted" style="font-size:var(--t-micro)">BDI resultante</div>' +
'<div style="font-size:var(--t-tit);font-weight:var(--p-forte);color:var(--verde);font-variant-numeric:tabular-nums" id="bdi-resultado">' + Util.fmtPct(e.bdi.percentual) + '</div></div>' +
'<button class="btn acao-forte" data-acao="salvar-bdi">Aplicar BDI</button></div>';
var k = e.bdiDiferenciado || null, l = (k && Util.num(k.percentual) > 0) ? Orcamento.calcular(e) : null;
j += '<div class="row mt"><div class="field"><label for="bdi-dif">BDI diferenciado (fornecimento de materiais e equipamentos) %</label>' +
'<input id="bdi-dif" type="text" inputmode="decimal" placeholder="vazio = BDI único" value="' + (k && Util.num(k.percentual) > 0 ? Util.fmtNum(k.percentual, 2) : "") +
'" data-exibido="' + (k && Util.num(k.percentual) > 0 ? Util.fmtNum(k.percentual, 2) : "") + '"></div>' +
'<div class="field muted" style="font-size:var(--t-micro);align-self:flex-end">Depois de aplicar, marque os itens de fornecimento com o botão <b>BDI</b> na planilha.</div></div>';
if (l && l.bdiDiferenciadoIgnorado) {
j += '<div class="alerta" style="margin:6px 0;padding:8px 10px;border-radius:6px;background:rgba(180,83,9,.10);border:1px solid rgba(180,83,9,.45);font-size:12.5px">' +
'<b>BDI diferenciado não aplicado.</b> Há item marcado, mas o BDI deste orçamento incide sobre o preço final (parcela única). O diferenciado só vale com o BDI no preço unitário: mude a incidência em Parâmetros ou desmarque os itens.</div>';
}
if (typeof OrcGuia !== "undefined" && typeof OrcGuiaUI !== "undefined" && OrcGuia.previa()) {
return b().secao({ id: "og-bdi", titulo: "BDI do orçamento", sub: "Fórmula do Acórdão TCU 2.622/2013", acoesHtml: i, corpoHtml: j }) +
OrcGuiaUI.secaoCondicoes(e) + OrcGuiaUI.secaoParametros(e);
}
return b().secao({ titulo: "BDI do orçamento", sub: "Fórmula do Acórdão TCU 2.622/2013 · arredondamento, encargos e licitação ficam em Parâmetros (menu Mais)",
acoesHtml: i, corpoHtml: j });
},
renderImportSinapi: function (e, f) {
return '' +
'<p class="muted">Use a base SINAPI da sua região/competência. Aceita <b>JSON</b> (export do ' +
'sinapi-fetcher) ou <b>CSV</b> com colunas Código, Descrição, Unidade e Custo.</p>' +
'<div class="row"><div class="field"><label>Competência</label><input id="imp-comp" value="' + Util.esc(e.competencia || "") + '" placeholder="2026-05"></div>' +
'<div class="field"><label>UF</label><input id="imp-uf" value="' + Util.esc(e.uf || "") + '" placeholder="MG"></div></div>' +
'<div class="field"><label>Arquivo (.json / .csv)</label><input id="imp-file" type="file" accept=".json,.csv,.txt"></div>' +
'<div class="field"><label>…ou cole o conteúdo aqui</label><textarea id="imp-text" rows="5" placeholder=\'{"mes":"2026-05","uf":"MG","dados":[...]}  ou  Codigo;Descricao;Unidade;Custo\'></textarea></div>' +
'<div class="watermark-hint">A base fica salva por empresa e passa a ser usada na busca e no Escopo. Bases muito grandes podem ficar só na sessão atual (aviso na hora).</div>' +
(f
? '<div class="card" style="margin-top:12px;padding:10px 12px;border-left:3px solid #c90">'
+ '<div style="font-size:13px;margin-bottom:8px">Você usa uma <b>base própria importada</b>. '
+ 'Enquanto ela estiver aqui, a atualização oficial da SINAPI não roda.</div>'
+ '<button class="btn sm" data-acao="base-oficial">' + (typeof Icones !== 'undefined' ? Icones.get('voltar', 15) : '') + ' Voltar para a SINAPI oficial</button>'
+ '<div class="muted" style="font-size:11px;margin-top:6px">Apaga só a tabela de preços importada. '
+ 'Suas <b>composições próprias</b>, orçamentos e obras não são tocados.</div></div>'
: "");
},
renderImportPreview: function (e, f) {
var g = e.res, h = e.matriz || [];
var i = h.filter(function (w) { return w && w.some(function (x) { return String(Importador._txt(x)).trim() !== ""; }); });
var j = 0; i.forEach(function (w) { if (w.length > j) j = w.length; });
var k = (g.headerRow >= 0) ? (i[g.headerRow] || []) : [];
function l(w) { var x = ""; w++; while (w > 0) { var y = (w - 1) % 26; x = String.fromCharCode(65 + y) + x; w = Math.floor((w - 1) / 26); } return x; }
function m(w) { var x = k[w] != null ? String(Importador._txt(k[w])).trim() : ""; return l(w) + (x ? ": " + x : ""); }
var n = [["item", "Nº do item"], ["fonte", "Fonte / banco"], ["codigo", "Código"], ["descricao", "Descrição"], ["unidade", "Unidade"], ["quantidade", "Quantidade"], ["custoUnit", "Custo unit."], ["custoTotal", "Custo total"]];
function o(w) {
var x = g.colunas ? g.colunas[w[0]] : null, y = '<option value="">— nenhuma —</option>';
for (var z = 0; z < j; z++) y += '<option value="' + z + '"' + (x === z ? " selected" : "") + ">" + Util.esc(m(z)) + "</option>";
return '<div class="field" style="margin:0"><label style="font-size:11px">' + w[1] + '</label><select id="imp-col-' + w[0] + '">' + y + "</select></div>";
}
var p = Math.round((g.confianca || 0) * 100), q = p >= 80 ? "#16a34a" : p >= 50 ? "#f59e0b" : "#dc2626";
var r = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px">' +
'<span class="g-pill" style="background:' + q + '22;color:' + q + ';font-weight:700">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Confiança ' + p + "%</span>" +
'<span class="muted" style="font-size:13px">' + g.resumo.etapas + " etapas · " + g.resumo.itens + " itens" + (g.resumo.ignoradas ? " · " + g.resumo.ignoradas + " linhas ignoradas (totais/vazias)" : "") + "</span></div>";
r += '<p class="muted" style="font-size:12.5px;margin:0 0 6px">O agente detectou o mapeamento abaixo. Se alguma coluna estiver errada, corrija e clique <b>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Reanalisar</b>.</p>';
r += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px">' + n.map(o).join("") + "</div>";
r += '<input id="imp-header" type="hidden" value="' + (g.headerRow != null ? g.headerRow : -1) + '">';
if (g.avisos && g.avisos.length) r += '<div class="card" style="background:#fffbeb;border-color:#fde68a;padding:8px 12px;margin-bottom:12px;font-size:12.5px;color:#92400e">⚠️ ' + g.avisos.map(function (w) { return Util.esc(w); }).join("<br>⚠️ ") + "</div>";
var s = [], t = 0, u = 40, v = false;
Util.arr(g.etapas).forEach(function (w) {
if (t >= u) { v = true; return; }
s.push('<tr class="etapa-row"><td colspan="6"><b>' + Util.esc((w.codigo ? w.codigo + " · " : "") + w.nome) + "</b></td></tr>");
Util.arr(w.itens).forEach(function (x) { if (t >= u) { v = true; return; } s.push("<tr><td>" + Util.esc(x.fonte || "—") + "</td><td>" + Util.esc(x.codigo || "—") + "</td><td>" + Util.esc(x.descricao) + "</td><td>" + Util.esc(Util.unidadeExibir(x.unidade)) + '</td><td class="num">' + Util.fmtNum(x.quantidade, 2) + '</td><td class="num">' + Util.fmtMoeda(x.custoUnitario) + "</td></tr>"); t++; });
});
if (v) s.push('<tr><td colspan="6" class="muted" style="text-align:center">… e mais ' + Math.max(0, g.resumo.itens - t) + ' item(ns) — mostrando os ' + t + ' primeiros</td></tr>');
r += '<div style="max-height:300px;overflow:auto;border:1px solid var(--linha);border-radius:8px"><table class="tbl"><thead><tr><th>Fonte</th><th>Código</th><th>Descrição</th><th>Un</th><th class="num">Qtd</th><th class="num">Custo unit.</th></tr></thead><tbody>' + (s.join("") || '<tr><td colspan="6" class="muted">Nada detectado — ajuste o mapeamento.</td></tr>') + "</tbody></table></div>";
r += '<p class="muted" style="font-size:11px;margin:8px 0 0"><b>Importar como orçamento</b>: itens com código SINAPI são casados na base; os demais entram com os valores da planilha. ' +
'<b>Orçamentista</b>: casa cada item pelo código na base que a planilha indica (SINAPI, CPOS, tabela importada…), depois pela descrição, precifica na competência ativa e, sem correspondência, elabora a <b>composição própria com insumos e coeficientes</b> a partir da base analítica. Nenhum código é inventado.</p>';
return f ? r : '<div id="imp-body">' + r + "</div>";
},
renderEscopoEntrada: function () {
return '' +
'<p class="muted">Cole a <b>descrição da obra</b> (texto livre / trecho do laudo) ou itens linha a linha. ' +
'O <b>' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Estruturar com IA</b> quebra a obra em serviços, casa com as bases (SINAPI/SICRO/SUDECAP/SEINFRA/SETOP) e estima as quantidades. Nunca inventa código.</p>' +
'<div class="field"><textarea id="esc-txt" rows="8" placeholder="Ex. (prosa livre): Reforma de banheiro 6m²: demolir revestimento antigo, novo contrapiso, assentar porcelanato no piso e paredes, instalar bacia e lavatório, impermeabilizar o box e pintar o forro...&#10;&#10;ou linha a linha:&#10;240 m2 alvenaria de bloco ceramico&#10;12 m3 concreto fck 25"></textarea></div>' +
'<div class="row" style="gap:8px;align-items:flex-end;margin-bottom:8px">' +
'<div class="field" style="flex:1;min-width:0;margin:0"><label style="font-size:11px">Nível de detalhe</label>' +
'<select id="esc-nivel" style="width:100%;box-sizing:border-box">' +
Object.keys(Escopo.NIVEIS).map(function (e) {
var f = Escopo.NIVEIS[e];
return '<option value="' + e + '"' + (e === "padrao" ? " selected" : "") + ' title="' + Util.esc(f.ajuda) + '">' + Util.esc(f.rotulo) + '</option>';
}).join("") + '</select></div>' +
'<button class="btn" data-acao="escopo-planilha" title="Traz a planilha de quantitativos do arquiteto para cá — descrição, quantidade e unidade viram linhas do escopo">' +
(typeof Icones !== 'undefined' ? Icones.get('excel', 15) : '') + ' Anexar planilha</button>' +
'<button class="btn" data-acao="escopo-documento" title="Planta em DXF ou memorial em PDF: o sistema le as etiquetas de ambiente com area (SALA 12,50 m2) e traz para o escopo">' +
(typeof Icones !== 'undefined' ? Icones.get('laudo', 15) : '') + ' Anexar planta/PDF</button>' +
'<button class="btn" data-acao="escopo-memorial" title="Memorial descritivo em .docx ou .pdf: o texto inteiro vai para o campo do escopo, lido aqui no seu navegador (sem enviar nada)">' +
(typeof Icones !== 'undefined' ? Icones.get('laudo', 15) : '') + ' Anexar memorial (.docx ou .pdf)</button>' +
'</div>' +
'<div id="esc-aux"></div>' +
(c.renderEscopoParametros ? c.renderEscopoParametros() : '') +
'<div class="flex" style="gap:8px;margin-bottom:6px;flex-wrap:wrap"><button class="btn success" data-acao="escopo-completo" title="Estrutura o texto com a IA (em partes, se for grande), soma os parâmetros da obra, casa com as bases, cria composição própria para o que não existir e grava o orçamento">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Gerar orçamento completo</button>' +
'<button class="btn primary" data-acao="escopo-ia">' + (typeof Icones !== 'undefined' ? Icones.get('ia', 15) : '') + ' Estruturar com IA e revisar</button>' +
'<button class="btn" data-acao="escopo-analisar">Analisar linha a linha (sem IA)</button>' +
'<button class="btn ghost" data-acao="escopo-sugerir" title="Mostra os serviços auxiliares que a boa técnica exige para o que você escreveu">Sugerir complementos</button></div>' +
'<div class="watermark-hint"><b>Gerar orçamento completo</b> não deixa pendência: o que não existe nas bases vira <b>composição própria</b> (insumos e coeficientes da base analítica) e a dúvida vai para o relatório de conferência, pelo preço mais alto. Nunca inventamos código. (A IA roda no servidor do OrçaPRO — precisa de internet e da licença ativa; sem ela, o texto é analisado linha a linha.)</div>';
},
renderEscopoResultado: function (e, f) {
var g = e.filter(function (j) { return j.status === "ok"; }).length;
var h = e.some(function (j) { return j.etapaSugerida; });
var i = '<div class="flex between mb"><div><b>' + e.length + '</b> serviços · ' +
'<span style="color:var(--verde)">' + g + ' com sugestão</span> · ' +
'<span style="color:var(--vermelho)">' + (e.length - g) + ' pendentes</span>' +
(h ? ' <button class="btn sm primary" data-acao="escopo-casar" title="A IA escolhe o código exato entre os candidatos (em lotes)" style="margin-left:8px">' + (typeof Icones !== 'undefined' ? Icones.get('alvo', 15) : '') + ' Refinar com IA</button>' : '') +
' <button class="btn sm success" data-acao="escopo-completo-rev" title="Gera TODOS os serviços desta lista — os pendentes viram composição própria — e grava o orçamento" style="margin-left:8px">' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Gerar tudo sem pendência</button></div>' +
'<div class="flex"><label class="muted" style="font-size:12px">Adicionar à etapa:</label>' +
'<select id="esc-etapa" class="btn sm">' +
(h ? '<option value="__por_ia__" selected>★ Criar etapas conforme a IA</option>' : '') +
'<option value="__por_categoria__"' + (h ? '' : ' selected') + '>★ Criar etapas por tipo de serviço (auto)</option>' +
f.map(function (j) { return '<option value="' + j.id + '">' + Util.esc(j.codigo + " " + j.nome) + '</option>'; }).join("") +
'<option value="__nova__">+ Nova etapa "Escopo"</option>' +
'</select></div></div>';
i += '<table class="tbl"><thead><tr><th>Serviço detectado</th><th class="num">Qtd</th><th>Unid</th>' +
'<th>Composição sugerida (base)</th><th>Confiança</th></tr></thead><tbody>';
e.forEach(function (j, k) {
var l = '<input class="cell" style="max-width:80px" data-esc-qtd="' + k + '" value="' + Util.fmtNum(j.quantidade, 2) + '">' +
(j.qtdInferida ? '<div class="watermark-hint">inferida</div>' : '');
var m = Util.esc(j.unidade || "—");
var n = '<select class="btn sm" style="max-width:340px" data-esc-pick="' + k + '">';
if (j.candidatos.length) {
j.candidatos.forEach(function (s, t) {
n += '<option value="' + t + '"' + (j.escolhido === t ? " selected" : "") + '>' +
'[' + Util.esc(s.fonte || "SINAPI") + '] ' + Util.esc(s.item.codigo + " · " + String(s.item.descricao || "").slice(0, 54)) + ' (' + s.confianca + '%)</option>';
});
}
n += '<option value="-1"' + (j.escolhido === -1 ? " selected" : "") + '>— Ignorar / pendente —</option></select>';
var o = "—";
var p = j.refinadoIA ? ' <span title="Código escolhido pela IA do ERP">' + (typeof Icones !== 'undefined' ? Icones.get('alvo', 15) : '') + '</span>' : '';
if (j.escolhido > -1 && j.candidatos[j.escolhido]) {
var q = j.candidatos[j.escolhido];
var r = Escopo.nivel(q.confianca);
o = '<span class="pill" style="background:var(--' + r.cor + ');color:#fff">' + r.rotulo + ' ' + q.confianca + '%</span>' + p;
} else {
o = '<span class="pill proprio">Pendente</span>' + p +
'<br><button class="btn sm success" data-acao="esc-elaborar" data-i="' + k + '" ' +
'style="margin-top:4px;font-size:11px" title="O agente monta uma composição própria a partir da composição oficial mais parecida — insumos e coeficientes reais, nunca inventados">' +
(typeof Icones !== 'undefined' ? Icones.get('escopo', 14) : '') + ' Elaborar composição</button>';
}
i += '<tr><td>' + Util.esc(j.textoOriginal) + '</td>' +
'<td class="num">' + l + '</td><td>' + m + '</td>' +
'<td data-esc-conf-cell="' + k + '">' + n + '</td>' +
'<td data-esc-conf="' + k + '">' + o + '</td></tr>';
});
i += '</tbody></table>';
return i;
}
};
function d(e, f, g, h) {
return '<div class="kpi ' + (g || "") + '"><div class="rotulo">' + e + '</div><div class="num">' + f + '</div>' +
(h ? '<div style="margin-top:7px">' + h + "</div>" : "") + "</div>";
}
c.chaoDeEstilo = function () {
try {
var e = a.document;
if (!e || !e.head || e.getElementById("ui-chao-imagens")) return false;
var f = e.createElement("style");
f.id = "ui-chao-imagens";
f.textContent = [
".conta-logo{height:22px;max-width:84px;width:auto;object-fit:contain;border-radius:4px;background:rgba(255,255,255,.92);padding:1px 3px;flex:none}",
".conta-foto{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none}",
".orc-card .obra-capa{margin:-24px -24px 14px;height:132px;overflow:hidden;background:var(--surface-2,#eef1f5)}",
".orc-card .obra-capa img{width:100%;height:100%;object-fit:cover;display:block}",
"@media screen and (max-width:820px){.orc-card .obra-capa{height:152px}}",
"@media screen and (max-width:620px){.conta-logo{display:none}}",
"@media print{.orc-card .obra-capa,.conta-logo,.conta-foto{display:none!important}}"
].join("\n");
e.head.appendChild(f);
return true;
} catch (g) { return false; }
};
c.chaoDeEstilo();
a.UI = c;
})(window);
