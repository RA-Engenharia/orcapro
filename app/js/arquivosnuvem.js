/*RA:5cb61e14ab057110e9b4fd7340575d6f:c70c47b1fdda5915bfc2a97df0868236*/
(function (a) {
"use strict";
var b = "orcapro:arquivos:fila";
var c = "orcapro:arquivos:apagar";
var d = "orcapro:arquivos:desligado";
var e = 2000;
var f = 86400000;
function g() {
try { return (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : ""; }
catch (t) { return ""; }
}
function h() {
try { return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : ""; } catch (t) { return ""; }
}
function i() { try { return !!(typeof App !== "undefined" && App._demo); } catch (t) { return false; } }
function j() { try { return JSON.parse(localStorage.getItem(b) || "[]"); } catch (t) { return []; } }
function k(t) { try { localStorage.setItem(b, JSON.stringify(t.slice(-e))); } catch (u) {} }
function l() { try { return JSON.parse(localStorage.getItem(c) || "[]"); } catch (t) { return []; } }
function m(t) { try { localStorage.setItem(c, JSON.stringify(t.slice(-e))); } catch (u) {} }
function n() { return Util.sha256hex("lic:" + h()).slice(0, 16); }
function o() { try { return (typeof Auth !== "undefined" && Auth.empresaId) ? String(Auth.empresaId() || "") : ""; } catch (t) { return ""; } }
function p() {
try { return !!(typeof Nuvem !== "undefined" && Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()); } catch (t) { return false; }
}
function q(t, u, v) {
function w(B) { return B === null || B === undefined ? "" : String(B).trim(); }
var x = w(t) || "default", y = w(u), z = w(v);
if (!y || !z) return "";
var A = "bimifc:" + x + ":" + y + ":" + z;
return A.length <= 200 ? A : "bimifc:" + x + ":" + y + ":h" + Util.sha256hex(z).slice(0, 32);
}
var r = [
{ pre: "docobra:", ent: "obra_docs", usa: function (t, u) {
if (t.arquivo && t.arquivo.chave === u) return true;
return (t.versoes || []).some(function (v) { return v && v.chave === u; });
} },
{ pre: "famgeo:", ent: "bim_familias", usa: function (t, u) { return String(t.json || "").indexOf(u) >= 0; } },
{ pre: "bimifc:", ent: "bim_modelos", usa: function (t, u, v) { return q(v, t.obraId, t.modeloId) === u; } }
];
var s = {
ativo: function () { return !!(g() && h() && !i() && typeof fetch !== "undefined"); },
envioLigado: function () { return this.ativo() && !this.envioDesligado() && !p(); },
envioDesligado: function () { try { return localStorage.getItem(d) === "1"; } catch (t) { return false; } },
syncDesligada: p,
refBim: q,
esperando: function () { return j().length; },
esperandoApagar: function () { return l().length; },
desligarEnvio: function () {
try { localStorage.setItem(d, "1"); } catch (t) {}
this.pararEnvios();
return this.envioDesligado();
},
ligarEnvio: function (t) {
if (t === false) k([]);
try { localStorage.removeItem(d); } catch (u) {}
this.processarFila();
return !this.envioDesligado();
},
pararEnvios: function () {
var t = this._voando;
Object.keys(t).forEach(function (u) { try { if (t[u].corte) t[u].corte.abort(); } catch (v) {} });
},
emUso: function (t, u) {
t = String(t || "");
var v = null, w;
for (w = 0; w < r.length; w++) if (t.indexOf(r[w].pre) === 0) v = r[w];
if (!v) return null;
var x = String(u || "");
if (v.pre !== "famgeo:" && t.indexOf(v.pre + x + ":") !== 0) x = t.slice(v.pre.length).split(":")[0];
if (!x || x === "prev" || typeof Store === "undefined") return null;
try {
if (Store.naoCarregada && Store.naoCarregada(x, v.ent)) return null;
var y = Store.listar(x, v.ent) || [];
if (Store.ilegivel && Store.ilegivel(x, v.ent)) return null;
for (w = 0; w < y.length; w++) if (y[w] && v.usa(y[w], t, x)) return true;
return false;
} catch (z) { return null; }
},
idDe: function (t) { return Util.sha256hex(String(t || "")).slice(0, 24); },
subir: function (t, u, v) {
var w = this;
if (!this.ativo() || !t || !u || !u.obraId) return Promise.resolve({ ok: false, pulado: true });
this._tirarDoApagar(t);
if (!this.envioLigado()) { this._enfileirar(t, u); return Promise.resolve({ ok: false, desligado: true }); }
if (this._apagando[t]) {
var x = function () { return w.subir(t, u, v); };
return this._apagando[t].then(x, x);
}
var y = null; try { y = new AbortController(); } catch (C) {}
var z = { corte: y };
this._voando[t] = z;
var A = function (C) {
if (w._voando[t] === z) delete w._voando[t];
if (w._noApagar(t)) { w._tirarDaFila(t); w.processarApagar(); }
return C;
};
var B = g() + "/api/arquivos/enviar?obra=" + encodeURIComponent(u.obraId) +
"&pasta=" + encodeURIComponent(u.pasta || "documentos") +
"&nome=" + encodeURIComponent(u.nome || "arquivo") + "&ref=" + encodeURIComponent(t);
return fetch(B, { method: "POST", headers: { "x-licenca": h(), "Content-Type": u.tipo || "application/octet-stream" }, body: v, signal: y ? y.signal : undefined })
.then(function (C) { return C.json().then(function (D) { D.status = C.status; return D; }); })
.then(function (C) {
if (C && C.ok) { w._tirarDaFila(t); w._ultimoUso = { uso: C.uso, limite: C.limite }; return C; }
if (C && (C.status === 507 || C.status === 413)) {
w._tirarDaFila(t);
try { UI.toast("Guardado neste aparelho, mas não subiu para a nuvem: " + (C.erro || "sem espaço."), "erro"); } catch (D) {}
return C;
}
w._enfileirar(t, u); return C || { ok: false };
}, function () { w._enfileirar(t, u); return { ok: false, naFila: true }; })
.then(A);
},
apagar: function (t) {
var u = this;
if (!t || !this.ativo()) return Promise.resolve({ ok: false, pulado: true });
if (this.emUso(t, o()) === true) return Promise.resolve({ ok: false, espera: "uso" });
this._tirarDaFila(t);
var v = l().filter(function (w) { return w.ref !== t; });
v.push({ ref: t, lic: n(), emp: o(), em: Date.now() });
m(v);
return this.processarApagar().then(function () {
if (!u._noApagar(t)) return { ok: true };
return { ok: false, espera: p() ? "sync" : (u.emUso(t, o()) === false ? "rede" : "uso") };
});
},
apagarVarios: function (t) {
var u = this, v = {};
return Promise.all((t || []).filter(function (w) { if (!w || v[w]) return false; v[w] = 1; return true; })
.map(function (w) { return u.apagar(w); })).then(function (w) {
var x = ""; w.forEach(function (y) { if (y && y.espera) x = x || y.espera; });
return { ok: !x, espera: x, total: w.length };
});
},
_noApagar: function (t) { return l().some(function (u) { return u.ref === t; }); },
_tirarDoApagar: function (t) {
var u = l(), v = u.filter(function (w) { return w.ref !== t; });
if (v.length !== u.length) m(v);
},
processarApagar: function () {
var t = this, u = function () { return t._rodadaApagar(); };
this._cadeia = this._cadeia.then(u, u);
return this._cadeia;
},
_rodadaApagar: function () {
var t = this, u = 0;
if (!this.ativo() || p() || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve();
var v = n(), w = l().filter(function (y) { return y && y.lic === v; });
function x() {
if (u >= w.length) return Promise.resolve();
var y = w[u++];
if (t._voando[y.ref] || !t._noApagar(y.ref)) return x();
var z = t.emUso(y.ref, y.emp);
if (z === true) { t._tirarDoApagar(y.ref); return x(); }
if (z !== false) return x();
var A = fetch(g() + "/api/arquivos/apagar", { method: "POST",
headers: { "x-licenca": h(), "Content-Type": "application/json" }, body: JSON.stringify({ id: t.idDe(y.ref) }) })
.then(function (B) { return B.json().then(function (C) { return { status: B.status, j: C || {} }; }, function () { return { status: B.status, j: {} }; }); })
.then(function (B) {
if ((B.status === 200 && B.j.ok) || (B.status === 404 && /Arquivo não encontrado/.test(String(B.j.erro || "")))) t._tirarDoApagar(y.ref);
}, function () {});
t._apagando[y.ref] = A;
return A.then(function () { delete t._apagando[y.ref]; return x(); });
}
return x();
},
baixar: function (t) {
if (!this.ativo()) return Promise.reject(new Error("sem nuvem"));
return fetch(g() + "/api/arquivos/baixar/" + this.idDe(t), { headers: { "x-licenca": h() } })
.then(function (u) {
if (!u.ok) { var v = new Error(u.status === 404 ? "o arquivo ainda não subiu para a nuvem" : "não consegui baixar agora"); v.codigo = u.status; throw v; }
return u.arrayBuffer();
}).then(function (u) { return new Uint8Array(u); });
},
uso: function () {
if (!this.ativo()) return Promise.resolve(null);
return fetch(g() + "/api/arquivos/uso", { headers: { "x-licenca": h() } })
.then(function (t) { return t.ok ? t.json() : null; }, function () { return null; });
},
_enfileirar: function (t, u) {
var v = j().filter(function (w) { return w.ref !== t; });
v.push({ ref: t, meta: u, emp: o(), em: Date.now() }); k(v);
},
_tirarDaFila: function (t) { k(j().filter(function (u) { return u.ref !== t; })); },
processarFila: function () {
var t = this;
if (this._andando || !this.envioLigado() || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
var u = j(); if (!u.length || typeof Idb === "undefined") return;
this._andando = true;
var v = 0;
(function w() {
if (v >= u.length || !t.envioLigado()) { t._andando = false; return; }
var x = u[v++];
if (t.emUso(x.ref, x.emp) === false) {
if (Date.now() - (x.em || 0) > f) t._tirarDaFila(x.ref);
return w();
}
Idb.get(x.ref).then(function (y) {
if (!y || !y.dados) { t._tirarDaFila(x.ref); return w(); }
return t.subir(x.ref, x.meta, new Uint8Array(y.dados)).then(w, w);
}, w);
})();
},
iniciar: function () {
var t = this;
if (this._iniciado) return; this._iniciado = true;
var u = function () { t.processarFila(); }, v = function () { t.processarApagar(); }, w = Date.now();
try { a.addEventListener("online", function () { w = Date.now(); u(); setTimeout(v, 15000); }); } catch (x) {}
setInterval(function () { u(); if (Date.now() - w >= 15000) v(); }, 120000);
setTimeout(u, 15000);
setTimeout(v, 30000);
},
_voando: {}, _apagando: {}, _cadeia: Promise.resolve()
};
a.ArquivosNuvem = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
try { if (typeof window !== "undefined") s.iniciar(); } catch (t) {}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
