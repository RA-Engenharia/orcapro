/*RA:46c3090da79414d561063b6c00d1df09:e32b5839ae8c1ba54fae8feff3cdd27e*/
(function (a) {
"use strict";
var b = "orcapro:memvigia:recarga";
function c(e) {
return String(e || "").replace(/[^\s@]+@[^\s@]+/g, "<email>").replace(/[A-Za-z0-9_\-]{20,}/g, "<id>").slice(0, 80);
}
var d = {
INTERVALO_MS: 20000,
FRACAO_RECARREGAR: 0.45,
FRACAO_TETO: 0.8,
FRACAO_ULTIMA: 0.9,
FRACAO_RAPIDA: 0.7,
RAPIDO_MS: 5000,
FRACAO_PISO: 0.6,
AMOSTRAS_PISO: 3,
ALIVIO_INTERVALO_MS: 5 * 60 * 1000,
ESPERA_RECARREGAR_MS: 2500,
SALTO_PERFIL_MB: 400,
JANELA_ANTI_LACO_MS: 10 * 60 * 1000,
_t: null, _seq: 0, _recarregando: false, _hist: null, _avisouLaco: false, _tetoSeg: 0, _rapT: null, _faixaEm: 0, _inicio: 0, _perfil: null, _ultimoUsado: 0, _perfisEnviados: 0,
medir: function () {
var e = a.performance && a.performance.memory;
if (!e || !e.jsHeapSizeLimit) return null;
return { usadoMB: Math.round(e.usedJSHeapSize / 1048576), totalMB: Math.round(e.totalJSHeapSize / 1048576), limiteMB: Math.round(e.jsHeapSizeLimit / 1048576) };
},
contadores: function () {
var e = {}, f = a.document;
try { e.tela = a.App ? String(a.App.view || "") : ""; } catch (y) {}
try { if (f) { e.dom = f.getElementsByTagName("*").length; e.canvas = f.getElementsByTagName("canvas").length; e.iframes = f.getElementsByTagName("iframe").length; } } catch (y) {}
try { var g = a.BIM; if (g) { e.bimOps = g.editarOps ? g.editarOps().length : -1; e.bimModelos = (g.modelos || []).length; } } catch (y) {}
try { var h = a.Gestao; if (h) { e.bimSel = String(h._bimSel || ""); e.bimElementos = (h._bimElementos || []).length; } } catch (y) {}
try { var i = a.BIM; if (i && i.saude3d) { var j = i.saude3d(); if (j) { e.bim3dPerdas = j.perdas; e.bim3dErros = j.erros; e.bim3dAviso = j.aviso ? String(j.aviso.cod || j.aviso.tipo || "") : ""; } } } catch (y) {}
try {
var k = a.Store && a.Store._d && a.Store._d.esp;
if (k) { var l = 0, m = 0; for (var n in k) if (Object.prototype.hasOwnProperty.call(k, n)) { l++; m += (k[n] && k[n].raw) ? k[n].raw.length : 0; } e.storeChaves = l; e.storeMB = Math.round(m / 1048576); }
} catch (y) {}
try { var o = a.Nuvem; if (o) { e.nuvemLigada = !!o.ligado; e.nuvemFalhas = (o._falhas || []).length; e.nuvemOuvintes = (o._un || []).length; e.nuvemUltFalhas = (o._falhas || []).slice(-4).map(function (y) { return String(y.entidade || "") + ":" + String(y.codigo || "").slice(0, 40) + (typeof y.tam === "number" ? ":" + y.tam : ""); }); e.nuvemUltMsgs = (o._falhas || []).slice(-4).map(function (y) { return c(y.msg); }); var p = o._filaEsc || {}, q = 0; for (var r in p) if (Object.prototype.hasOwnProperty.call(p, r) && p[r]) q += p[r].ativos || 0; e.nuvemNoAr = q; } } catch (y) {}
try {
var s = a.Nuvem;
if (s && typeof s.diag === "function") {
var t = s.diag() || {};
e.nuvemPend = t.pendentes || 0;
e.nuvemPendIdadeS = t.idadeS || 0;
e.nuvemPendMaior = t.maior ? String(t.maior.ent || "") + ":" + (+t.maior.tam || 0) : "";
e.nuvemSdk = (t.sdk || []).map(function (y) { return String((y && y.cod) || "").slice(0, 30) + ":" + c(y && y.msg); });
}
} catch (y) {}
try {
var u = a.Gestao, v = u && u._bimTrocas && u._bimTrocas.resumo ? u._bimTrocas.resumo() : null;
if (v) { e.vistaTrocaN = v.n; e.vistaTrocaMed = v.mediana; e.vistaTrocaMax = v.maior; e.vistaTrocaUlt = v.ultimo; }
if (v) { e.vistaVoltaN = v.nVolta; e.vistaVoltaMed = v.medVolta; e.vistaTrabMed = v.medTrab; e.vistaAbreN = v.nAbre; e.vistaAbreMed = v.medAbre; e.vistaTipos = v.tipos; e.vistaTrocaFora = v.fora; }
if (u && typeof u._bimCacheTotalB === "number") e.bimcacheMB = Math.round(u._bimCacheTotalB / 1048576);
var w = a.Bim2D;
if (w && w._cache) { e.d2Abertas = Object.keys(w._cache).length; e.d2Antes = Object.keys(w._pre || {}).length; if (w._fila) { e.d2Fundo = w._fila.feitas; e.d2FundoUltMs = Math.round(w._fila.ultMs || 0); } }
} catch (y) {}
try { if (this._armaz) { e.armazMB = this._armaz.usoMB; if (this._armaz.idbMB != null) e.armazIdbMB = this._armaz.idbMB; } this._lerArmaz(); } catch (y) {}
try { var x = a.Analitico; if (x) { e.analitico = !!x.carregado; e.analiticoComp = String(x.competencia || ""); } } catch (y) {}
try { if (a.Carregar && a.Carregar._grupos) e.grupos = Object.keys(a.Carregar._grupos).join(","); } catch (y) {}
return e;
},
_armaz: null, _armazEm: 0,
_lerArmaz: function () {
var e = a.navigator, f = this, g = this.agora();
if (!e || !e.storage || typeof e.storage.estimate !== "function" || (this._armazEm && g - this._armazEm < 300000)) return;
this._armazEm = g;
try {
e.storage.estimate().then(function (h) {
var i = h && h.usageDetails;
f._armaz = { usoMB: Math.round(((h && h.usage) || 0) / 1048576), idbMB: i && i.indexedDB != null ? Math.round(i.indexedDB / 1048576) : null };
})["catch"](function () {});
} catch (h) {}
},
enviar: function (e) {
try {
var f = a.location;
if (!f || !/^(localhost|127\.0\.0\.1)$/.test(f.hostname) || typeof a.fetch !== "function") return;
a.fetch("/__diag/memoria", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e), keepalive: true })["catch"](function () {});
} catch (g) {}
},
_iniciarPerfil: function () {
var e = a.Profiler, f = this;
if (typeof e !== "function" || this._perfil) return false;
try {
this._perfil = new e({ sampleInterval: 50, maxBufferSize: 12000 });
if (this._perfil.addEventListener) this._perfil.addEventListener("samplebufferfull", function () { var g = f._perfil; f._perfil = null; try { g.stop()["catch"](function () {}); } catch (h) {} f._iniciarPerfil(); });
return true;
} catch (g) { this._perfil = null; return false; }
},
resumirRastro: function (e) {
var f = (e && e.frames) || [], g = (e && e.stacks) || [], h = (e && e.samples) || [], i = (e && e.resources) || [];
var j = {};
var k = function (p) { if (j[p] !== undefined) return j[p]; var q = f[p] || {}; var r = q.resourceId != null ? String(i[q.resourceId] || "").replace(/^.*\/\/[^/]+\//, "").replace(/\?.*$/, "") : ""; return (j[p] = (q.name || "(anônima)") + (r ? " " + r + ":" + (q.line || 0) : "")); };
var l = {}, m = {}, n = 0;
h.forEach(function (p) {
if (p.stackId == null) return; n++;
var q = g[p.stackId]; if (!q) return;
var r = k(q.frameId); l[r] = (l[r] || 0) + 1;
var s = {}, t = q, u = 0;
while (t && u++ < 200) { var v = k(t.frameId); if (!s[v]) { s[v] = 1; m[v] = (m[v] || 0) + 1; } t = t.parentId != null ? g[t.parentId] : null; }
});
var o = function (p) { return Object.keys(p).map(function (q) { return [q, p[q]]; }).sort(function (q, r) { return r[1] - q[1]; }).slice(0, 25); };
return { amostras: n, proprio: o(l), total: o(m) };
},
_mandarPerfil: function (e, f) {
var g = this, h = this._perfil;
if (!h || this._perfisEnviados >= 3) return;
this._perfil = null; this._perfisEnviados++;
try {
h.stop().then(function (i) {
g.enviar({ tipo: "perfil", em: new Date(g.agora()).toISOString(), motivo: e, m: f, c: g.contadores(), r: g.resumirRastro(i), versao: a.CONFIG && a.CONFIG.versao });
g._iniciarPerfil();
})["catch"](function () { g._iniciarPerfil(); });
} catch (i) { this._iniciarPerfil(); }
},
_lerRecarga: function () { try { return +(a.sessionStorage.getItem(b) || 0); } catch (e) { return 0; } },
_gravarRecarga: function (e) { try { a.sessionStorage.setItem(b, String(e)); } catch (f) {} },
agora: function () { return Date.now(); },
tick: function (e) {
var f = this.medir(); if (!f) return null;
var g = { em: new Date(this.agora()).toISOString(), seq: ++this._seq, segDesdeAbrir: Math.round((this.agora() - this._inicio) / 1000), m: f, c: this.contadores() };
try { g.versao = a.CONFIG && a.CONFIG.versao; } catch (m) {}
var h = f.limiteMB ? f.usadoMB / f.limiteMB : 0, i = this._ultimoUsado ? f.usadoMB - this._ultimoUsado : 0;
this._ultimoUsado = f.usadoMB;
if (i >= this.SALTO_PERFIL_MB || h >= this.FRACAO_RECARREGAR) this._mandarPerfil(i >= this.SALTO_PERFIL_MB ? "salto de " + i + " MB" : "memória alta", f);
var j = this._hist || (this._hist = []);
if (!e) { j.push(f.usadoMB); while (j.length > this.AMOSTRAS_PISO) j.shift(); }
var k = j.length >= this.AMOSTRAS_PISO ? Math.min.apply(Math, j) : 0;
g.pisoMB = k;
this._tetoSeg = h >= this.FRACAO_TETO ? this._tetoSeg + 1 : 0;
if (h >= this.FRACAO_RAPIDA && !this._recarregando) this._medirLogo();
if (h >= this.FRACAO_RECARREGAR) {
var l = !!(f.limiteMB && k / f.limiteMB >= this.FRACAO_PISO);
if (this._recarregando) g.alerta = "recarregando";
else if (this._tetoSeg >= 2 || h >= this.FRACAO_ULTIMA) {
this.aliviar(f, true);
g.alerta = this.proteger(f) || "alto";
} else {
g.alerta = this.aliviar(f);
if (l) { g.alerta = "piso"; this.sugerir(f); }
}
}
this.enviar(g);
return g;
},
_medirLogo: function () {
if (this._rapT) return;
var e = this;
this._rapT = (a.setTimeout || setTimeout)(function () { e._rapT = null; try { e.tick(true); } catch (f) {} }, this.RAPIDO_MS);
},
SUGERIR_MS: 30 * 60 * 1000,
sugerir: function (e) {
var f = this.agora(), g = a.document, h = this;
if (this._faixaEm && f - this._faixaEm < this.SUGERIR_MS) return false;
this._faixaEm = f;
if (!g || !g.createElement || !g.body) return false;
try {
var i = g.getElementById("orc-memoria"); if (i && i.parentNode) i.parentNode.removeChild(i);
i = g.createElement("div"); i.id = "orc-memoria"; i.setAttribute("role", "status");
i.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99998;display:flex;flex-wrap:wrap;gap:10px;align-items:center;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 14px;border-radius:12px;background:#0f2740;color:#fff;font:13px/1.35 'Segoe UI',system-ui,Arial,sans-serif;box-shadow:0 8px 26px rgba(0,0,0,.3)";
var j = g.createElement("span"); j.style.cssText = "flex:1 1 260px"; j.textContent = "O OrçaPRO está usando muita memória (" + e.usadoMB + " MB). Quando puder, recarregue: ele volta nesta mesma tela.";
var k = g.createElement("button"); k.type = "button"; k.textContent = "Recarregar e voltar aqui"; k.style.cssText = "background:#fff;color:#0f2740;border:0;border-radius:6px;padding:7px 12px;font-weight:700;cursor:pointer";
var l = g.createElement("button"); l.type = "button"; l.textContent = "Depois"; l.style.cssText = "background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:6px;padding:7px 12px;cursor:pointer";
l.onclick = function () { if (i.parentNode) i.parentNode.removeChild(i); };
k.onclick = function () { k.disabled = true; h._soltarPendente(); h._recarregarDepoisDoBanco(); };
i.appendChild(j); i.appendChild(k); i.appendChild(l); g.body.appendChild(i);
} catch (m) { return false; }
return true;
},
_soltarPendente: function () { try { if (a.Gestao && a.Gestao._bimEdFlush) a.Gestao._bimEdFlush(); } catch (e) {} },
aliviar: function (e, f) {
var g = this.agora();
if (f || !this._alivioEm || g - this._alivioEm >= this.ALIVIO_INTERVALO_MS) {
this._alivioEm = g;
try { var h = a.HidSombra; if (h && h.cache && h.cache.clear) { h.cache.clear(); h.cache.bytes = 0; } } catch (i) {}
try { if (typeof a.dispatchEvent === "function" && typeof a.CustomEvent === "function") a.dispatchEvent(new a.CustomEvent("orcapro:memoria-alta", { detail: { usadoMB: e.usadoMB } })); } catch (i) {}
}
return "aliviando";
},
proteger: function (e) {
if (this._recarregando) return "recarregando";
var f = this._lerRecarga(), g = this.agora();
var h = function (j) { try { if (a.UI && a.UI.toast) a.UI.toast(j, "aviso", 9000); } catch (k) {} };
if (f && g - f < this.JANELA_ANTI_LACO_MS) {
if (!this._avisouLaco) { this._avisouLaco = true; h("A memória desta página está alta de novo (" + e.usadoMB + " MB). Salve o que estiver fazendo e recarregue (F5) quando puder."); }
return "so-aviso";
}
this._recarregando = true;
this._gravarRecarga(g);
try { if (a.Gestao && a.Gestao._bimEdFlush) a.Gestao._bimEdFlush(); } catch (j) {}
h("A memória desta página chegou a " + e.usadoMB + " MB. O OrçaPRO vai salvar e recarregar em " + Math.round(this.ESPERA_RECARREGAR_MS / 1000) + " s para não cair e voltar nesta mesma tela. Seus dados ficam.");
var i = this;
(a.setTimeout || setTimeout)(function () { try { if (a.Gestao && a.Gestao._bimEdFlush) a.Gestao._bimEdFlush(); } catch (j) {} i._recarregarDepoisDoBanco(); }, this.ESPERA_RECARREGAR_MS);
return "recarregando";
},
_recarregarDepoisDoBanco: function () {
var e = this, f = null, g = true;
try { if (a.Gestao && a.Gestao._bimEdFlush) g = a.Gestao._bimEdFlush() !== false; } catch (i) { g = false; }
try { if (a.Store && a.Store.aguardarGravacoes) f = a.Store.aguardarGravacoes(4000); } catch (i) { f = null; }
var h = function () {
e._recarregando = false;
try { if (a.UI && a.UI.toast) a.UI.toast("Não recarreguei a página: há dados ainda não gravados no disco. Faça o Backup (ou salve o projeto em arquivo) e então recarregue com F5.", "erro", 15000); } catch (i) {}
};
if (!g) { h(); return; }
if (f && f.then) f.then(function (i) { if (i === false) h(); else e.recarregar(); }, h);
else this.recarregar();
},
recarregar: function () { try { if (a.Retomar) a.Retomar.marcarSaida("memoria"); } catch (e) {} try { a.location.reload(); } catch (e) {} },
iniciar: function () {
if (this._t || !this.medir()) return false;
var e = this; this._inicio = this.agora(); this._iniciarPerfil();
this._t = (a.setInterval || setInterval)(function () { try { e.tick(); } catch (f) {} }, this.INTERVALO_MS);
return true;
}
};
a.MemVigia = d;
if (a.document && a.setTimeout) a.setTimeout(function () { d.iniciar(); }, 5000);
})(typeof window !== "undefined" ? window : this);
