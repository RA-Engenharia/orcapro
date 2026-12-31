/*RA:f892c73a9c5460f9b4fefce244e155ea:81643dd0009dd87263e5d4b16794a9a5*/
(function (a) {
"use strict";
var b = "orcapro:tela:retomar:v1", c = "orcapro:tela:retomar-fim:v1", d = "orcapro:tela:retomar-bim:v1";
function e() { try { return a.sessionStorage || null; } catch (k) { return null; } }
function f(k) { try { var l = e(); return l ? JSON.parse(l.getItem(k) || "null") : null; } catch (m) { return null; } }
function g(k, l) { try { var m = e(); if (m) m.setItem(k, JSON.stringify(l)); } catch (n) {} }
function h(k) { try { var l = e(); if (l) l.removeItem(k); } catch (m) {} }
function i(k, l, m) { try { if (a.UI && a.UI.toast) a.UI.toast(k, l, m); } catch (n) {} }
var j = {
VALIDADE_MS: 12 * 3600 * 1000,
LACO_BIM_MS: 3 * 60 * 1000,
INTERVALO_MS: 2000,
ESPERA_BIM_MS: 60000,
SAIR_MS: 2500,
_ligado: false, _t: null, _aplicado: false, _motivo: "", _abertura: null,
agora: function () { return Date.now(); },
quem: function () {
try {
var k = a.Auth && a.Auth.usuario && a.Auth.usuario();
if (!k) return "";
return [k.empresaId, k.usuarioId, k.email, k.papel, k.nome].map(function (l) { return String(l || ""); }).join("|");
} catch (l) { return ""; }
},
_fora: function (k) {
try {
if (!k || k._demo || k._janela) return true;
var l = a.location || {}, m = String(l.search || ""), n = String(l.hash || "");
if (/[?&](demo|importar|view|aba|lic|previa|perfil)=/.test(m)) return true;
if (/^#(rv|placa|janela|bim3d|parear)/i.test(n) || /[?&]t=[a-f0-9]{12,40}/.test(m + n)) return true;
} catch (o) { return true; }
return false;
},
_rolagem: function () {
try { var k = a.document, l = k.getElementById("main"), m = k.scrollingElement || k.documentElement; return { w: Math.round((m && m.scrollTop) || 0), m: Math.round((l && l.scrollTop) || 0) }; }
catch (n) { return { w: 0, m: 0 }; }
},
foto: function () {
var k = a.App;
if (this._fora(k) || k.tela === "login") return null;
var l = this.quem(); if (!l) return null;
var m = { em: this.agora(), quem: l, view: String(k.view || ""), tela: String(k.tela || ""), rol: this._rolagem() };
if (k.tela === "editor" && k.orcAtual && k.orcAtual.id) {
m.orcId = String(k.orcAtual.id); m.aba = String(k.aba || "");
try { var n = k._cronoSub && k._cronoSub[m.orcId]; if (n) m.sub = String(n); } catch (p) {}
}
if (k.view === "bim") { var o = this._fotoBim(); if (o) m.bim = o; }
return m;
},
_fotoBim: function () {
var k = a.Gestao, l = a.BimProjetosUI;
if (this._bimPend) return this._bimPend;
if (!k || !l) return null;
var m = l._proj || null, n = { cena: k._bimCenaObra == null ? null : String(k._bimCenaObra) };
if (m) {
n.proj = { id: String(m.id || ""), nome: String(m.nome || ""), obraId: String(m.obraId || ""), obraNome: String(m.obraNome || ""), criadoEm: String(m.criadoEm || ""), salvoEm: String(m.salvoEm || "") };
if (m.pasta != null) n.proj.pasta = String(m.pasta);
if (typeof m.base === "string" && m.base.length <= 4096) n.proj.base = m.base;
} else if (n.cena == null) return null;
try {
var o = k._bimVx, p = null;
if (o && o.ativa) (o.lista || []).forEach(function (q) { if (q && q.id === o.ativa) p = q; });
n.vista = p ? { id: String(p.id), nome: String(p.nome || ""), tipo: String(p.tipo || "3d") } : { id: "3d", nome: "", tipo: "3d" };
} catch (q) {}
return n;
},
guardar: function () {
if (!this._ligado || this._repondo) return false;
var k = null; try { k = this.foto(); } catch (l) { k = null; }
if (k) { g(b, k); return true; }
try { if (a.App && a.App.tela === "login") h(b); } catch (l) {}
return false;
},
guardada: function () {
var k = f(b);
if (!k || typeof k !== "object" || !k.view && !k.orcId && !k.tela) return null;
var l = this.agora() - (+k.em || 0);
if (!(l >= 0 && l <= this.VALIDADE_MS) || k.quem !== this.quem()) return null;
return k;
},
antesDoRender: function (k) {
if (this._aplicado) return null;
this._aplicado = true;
this.ligar();
if (this._fora(k) || !this.quem()) return null;
var l = this.guardada();
if (!l) return null;
this._repondo = true;
try {
if (l.orcId) { k.view = "orcamentos"; k.tela = "lista"; }
else if (l.view && k.viewValida && k.viewValida(l.view)) { k.view = l.view; k.tela = l.view === "orcamentos" ? "lista" : "gestao"; }
else { this._repondo = false; return null; }
if (l.view === "bim" && l.bim) this._bimPend = l.bim;
} catch (m) { this._repondo = false; return null; }
return l;
},
depoisDoRender: function (k, l) {
this.ligar();
if (!l) return false;
var m = this;
try {
if (l.orcId && k.view === "orcamentos") {
var n = null; try { n = a.Store.obterOrcamento(a.Auth.empresaId(), l.orcId); } catch (o) {}
if (n) {
k.abrirOrcamento(l.orcId);
if (k.tela === "editor" && k.orcAtual && String(k.orcAtual.id) === l.orcId && l.aba && l.aba !== k.aba) {
k.aba = l.aba;
if (l.sub) { k._cronoSub = (k._cronoSub && typeof k._cronoSub === "object") ? k._cronoSub : {}; k._cronoSub[l.orcId] = l.sub; }
k.render();
}
}
}
} catch (o) {}
this._repondo = false;
if (l.rol && (l.rol.w || l.rol.m)) (a.setTimeout || setTimeout)(function () { m._rolar(l); }, 350);
if (l.view === "bim" && l.bim) {
if (k.view === "bim") this._bim(l.bim); else this._bimPend = null;
}
return true;
},
_rolar: function (k) {
try {
if (this._tocou) return;
var l = a.document, m = l.getElementById("main"), n = l.scrollingElement || l.documentElement;
if (m && k.rol.m) m.scrollTop = k.rol.m;
if (n && k.rol.w) n.scrollTop = k.rol.w;
} catch (o) {}
},
_bim: function (k) {
var l = this, m = this.agora(), n = f(d), o = this._abertura && this._abertura.fim;
var p = k.proj && k.proj.nome ? "“" + k.proj.nome + "”" : "a modelagem em que você estava";
if (n && m - (+n.em || 0) < this.LACO_BIM_MS && (o === "queda" || o === "memoria")) {
this._bimPend = null;
i("O BIM fechou duas vezes seguidas com " + p + " aberto. Não reabri sozinho para não repetir; nada foi perdido. Abra pelos Projetos recentes.", "aviso", 12000);
return;
}
var q = function () {
var r = a.App, s = a.BimProjetosUI, t = a.Gestao;
if (!r || r.view !== "bim" || l.agora() - m > l.ESPERA_BIM_MS) { l._bimPend = null; return; }
var u = !!(s && s._G && t && a.BIM && a.BIM.editarAplicar);
if (u && s._proj) { l._bimPend = null; return; }
if (!u || !s.inicioVisivel()) { (a.setTimeout || setTimeout)(q, 300); return; }
g(d, { em: l.agora() });
var v = null;
try { v = s.retomar ? s.retomar(k) : null; } catch (w) { v = null; }
Promise.resolve(v).then(function (w) {
l._bimPend = null;
if (w) i("Voltei ao BIM com " + p + ", do ponto em que estava.", "ok", 6000);
}, function () { l._bimPend = null; });
};
q();
},
marcarSaida: function (k) { this._motivo = String(k || ""); },
_despedir: function () {
try { this.guardar(); } catch (k) {}
g(c, { em: this.agora(), motivo: this._motivo || "saiu" });
},
lerAbertura: function () {
if (this._abertura) return this._abertura;
var k = f(b), l = f(c), m = { nav: "", descartada: false, fim: "", desdeFimS: null };
h(c);
try { var n = a.performance && a.performance.getEntriesByType && a.performance.getEntriesByType("navigation")[0]; if (n) m.nav = String(n.type || ""); } catch (o) {}
try { m.descartada = !!(a.document && a.document.wasDiscarded); } catch (o) {}
if (l) { m.fim = String(l.motivo || "saiu"); m.desdeFimS = Math.round((this.agora() - (+l.em || 0)) / 1000); }
else if (k) { m.fim = m.descartada ? "descartada" : "queda"; m.desdeFimS = Math.round((this.agora() - (+k.em || 0)) / 1000); }
else m.fim = "nova";
this._abertura = m;
return m;
},
_mandarAbertura: function () {
var k = this.lerAbertura(), l = a.MemVigia;
if (!l || !l.enviar) return;
var m = null; try { m = l.medir(); } catch (n) {}
try { l.enviar({ tipo: "abertura", em: new Date(this.agora()).toISOString(), nav: k.nav, descartada: k.descartada, fim: k.fim, desdeFimS: k.desdeFimS, m: m || { usadoMB: 0, totalMB: 0, limiteMB: 0 }, c: { tela: String((a.App && a.App.view) || "") }, versao: a.CONFIG && a.CONFIG.versao }); } catch (n) {}
},
ligar: function () {
if (this._ligado) return;
this._ligado = true;
var k = this;
this.lerAbertura();
this._t = (a.setInterval || setInterval)(function () { try { k.guardar(); } catch (l) {} }, this.INTERVALO_MS);
if (a.addEventListener) a.addEventListener("pagehide", function () { k._despedir(); });
if (a.addEventListener) a.addEventListener("pageshow", function (l) { if (l && l.persisted) { h(c); k._motivo = ""; } });
(a.setTimeout || setTimeout)(function () { try { k._mandarAbertura(); } catch (l) {} }, 4000);
this._portas();
},
_portas: function () {
var k = this, l = a.document;
if (!a.addEventListener || !l) return;
var m = function (o) { try { var p = o.dataTransfer && o.dataTransfer.types; return !!p && Array.prototype.indexOf.call(p, "Files") >= 0; } catch (q) { return false; } };
var n = function (o) { var p = o.target; return !!(p && p.tagName === "INPUT" && String(p.type).toLowerCase() === "file"); };
a.addEventListener("dragover", function (o) { if (o.defaultPrevented || !m(o) || n(o)) return; o.preventDefault(); try { o.dataTransfer.dropEffect = "none"; } catch (p) {} });
a.addEventListener("drop", function (o) { if (o.defaultPrevented || !m(o) || n(o)) return; o.preventDefault(); i("Solte o arquivo dentro da área indicada na tela (ou use o botão de importar). Nada foi aberto.", "aviso", 5000); });
["pointerdown", "keydown", "wheel"].forEach(function (o) { try { l.addEventListener(o, function () { k._tocou = true; k._armarVoltar(); }, { capture: true, passive: true }); } catch (p) {} });
a.addEventListener("popstate", function (o) { k._aoVoltar(o); });
},
_armarVoltar: function () {
if (this._armado) return;
try { var k = a.history; if (!k || !k.pushState) return; k.pushState({ orcaproGuarda: 1 }, ""); this._armado = true; this._armEnd = String((a.location || {}).href || ""); } catch (l) {}
},
_aoVoltar: function (k) {
if (!this._armado || (k && k.state && k.state.orcaproGuarda)) return;
this._armado = false;
if (String((a.location || {}).href || "") !== this._armEnd) return;
var l = this.agora();
if (this._voltouEm && l - this._voltouEm < this.SAIR_MS) { this._voltouEm = 0; try { a.history.back(); } catch (m) {} return; }
this._voltouEm = l;
this._armarVoltar();
i("Você continua no OrçaPRO. Para sair mesmo, volte de novo em seguida.", "aviso", this.SAIR_MS);
}
};
a.Retomar = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : this);
