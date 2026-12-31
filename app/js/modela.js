/*RA:a9a7208e8a58285c0213eb2e075dce90:2181ea9eee029127491d096319a08c16*/
(function (a) {
"use strict";
var b = 86400000;
var c = 7 * b;
var d = 7 * b;
var e = "orcapro:modela:v1";
var f = [
{ id: "civil", nome: "Civil" },
{ id: "estrutura", nome: "Estrutura" },
{ id: "hidraulica", nome: "Hidráulica" },
{ id: "eletrica", nome: "Elétrica" },
{ id: "metalica", nome: "Metálica" },
{ id: "marcenaria", nome: "Marcenaria" }
];
var g = f.map(function (p) { return p.id; });
var h = [{ id: "blocok", nome: "Blocok — paredes prontas" }, { id: "marmoraria", nome: "Marmoraria — bancadas, executivo e orçamento" }, { id: "pranchaviva", nome: "Prancha Viva — a prancha que abre o 3D no ponto tocado" }];
var i = h.map(function (p) { return p.id; });
var j = { bim: "*" };
var k = false;
try { k = /[?&]demo=1\b/.test((a.location && a.location.search) || ""); } catch (p) {}
function l(p) { p = Number(p); return isFinite(p) ? p : 0; }
function m(p) { for (var q = 0; q < f.length; q++) if (f[q].id === p) return f[q].nome; return p; }
var n = {
DISCIPLINAS: f,
IDS: g,
EXTRAS: h,
POR_TIER: j,
IDS_EXTRAS: i,
TESTE_MS: c,
GRACE_MS: d,
KEY: e,
nome: m,
calcular: function (p) {
p = p || {};
var q = l(p.agora) || Date.now();
var r = p.cache || null;
var s = String(p.chaveRef || "");
var t = r ? l(r.em) : 0;
var u = !!(r && t > 0 && t <= q + 60000 && q < t + d &&
String(r.chaveRef || "") === s);
var v = {}, w = [];
if (u && r.disciplinas) {
g.forEach(function (R) {
var S = l(r.disciplinas[R]);
if (S > q) { v[R] = S; w.push(R); }
});
}
var x = {};
i.forEach(function (R) { x[R] = !!(u && r.disciplinas && l(r.disciplinas[R]) > q); });
var y = !!p.vitaliciaLocal || !!(u && r.vitalicia === true);
var z = !!p.equipeLocal || !!(u && r.filha === true);
var A = (y && !z) || !!(u && r.tudo === true);
if (A) i.forEach(function (R) { x[R] = true; });
var B = {}, C = false;
if (!p.suspensa) {
var D = g.concat(i);
if (u && r.porTier) D.forEach(function (R) { if (l(r.porTier[R]) > q) B[R] = true; });
if (u && l(r.tierTudo) > q) C = true;
if (p.bimLocal && j.bim === "*") { C = true; D.forEach(function (R) { B[R] = true; }); }
i.forEach(function (R) { if (B[R]) x[R] = true; });
g.forEach(function (R) { if (B[R] && !v[R]) { v[R] = (u && r.porTier && l(r.porTier[R])) || Date.UTC(2999, 11, 31); w.push(R); } });
}
var E = 0;
[l(p.testeLocal), r && r.teste ? l(r.teste.inicio) : 0].forEach(function (R) { if (R > 0 && (!E || R < E)) E = R; });
var F = E ? E + c : 0;
var G = E ? Math.max(0, F - q) : c;
var H = p.teste1h && p.teste1h.regime ? p.teste1h : null;
var I = {
inicio: E, fim: F,
disponivel: !E && !(H && H.substitui),
ativo: !!E && q < F,
encerrado: !!E && q >= F,
restanteMs: G,
dias: Math.ceil(G / b)
};
var J = !!p.demo, K = !!p.play;
i.forEach(function (R) { if (J || I.ativo) x[R] = true; });
var L = H ? (H.estados || {}) : {}, M = {}, N = {};
if (H) i.forEach(function (R) {
if (x[R]) return;
if (L[R] === "teste") { x[R] = true; M[R] = 1; }
else if (L[R] === "vencido" || L[R] === "pausado") N[R] = L[R];
});
var O = {
liberado: false, completo: false, disciplinas: [], motivo: "encerrado", extras: x, porTier: B, tierTudo: C,
teste: I, vitalicia: y, tudo: A, equipe: z, demo: J, play: K,
podeComprar: !K && !J && !A, compradas: v, teste1h: M, vencidos1h: N, visivel1h: false,
revalidar: !!(r && !u && String(r.chaveRef || "") === s && r.disciplinas &&
Object.keys(r.disciplinas).some(function (R) { return l(r.disciplinas[R]) > q; }))
};
function P(R) { O.liberado = true; O.completo = true; O.disciplinas = g.slice(); O.motivo = R; return O; }
if (J) return P("demo");
if (y) return P("vitalicia");
if (A) return P("interno");
if (C) return P("bim");
if (w.length === g.length) return P("compra");
if (I.ativo) return P("teste");
if (I.disponivel) return P("teste-disponivel");
if (H) {
g.forEach(function (R) {
if (v[R]) return;
if (L[R] === "teste") M[R] = 1;
else if (L[R] === "vencido" || L[R] === "pausado") N[R] = L[R];
});
var Q = g.filter(function (R) { return !!v[R] || !!M[R]; });
O.visivel1h = Object.keys(N).length > 0;
if (Q.length) {
O.liberado = true; O.disciplinas = Q; O.completo = Q.length === g.length;
O.motivo = g.some(function (R) { return !!M[R]; }) ? "teste-1h" : "compra";
return O;
}
if (O.visivel1h) { O.motivo = "teste-1h-encerrado"; return O; }
}
if (w.length) {
O.liberado = true; O.disciplinas = w; O.motivo = "compra";
return O;
}
if (O.revalidar) O.motivo = "revalidar";
return O;
},
_ler: function () { try { return JSON.parse(a.localStorage.getItem(e) || "null") || {}; } catch (p) { return {}; } },
_gravar: function (p) { this._memo = null; this._memoBase = null; try { a.localStorage.setItem(e, JSON.stringify(p)); } catch (q) {} },
_lic: function () { return (typeof a.Licenca !== "undefined" && a.Licenca) ? a.Licenca : null; },
_chave: function () { var p = this._lic(); try { return (p && p.chave && p.chave()) || ""; } catch (q) { return ""; } },
_chaveRef: function () { var p = this._chave(); return p ? p.slice(-16) : ""; },
_vitaliciaLocal: function () {
var p = this._lic(); if (!p) return false;
try {
var q = p.status(), r = p._lerExpDe(p.chave());
return !!(q && q.ativo && !q.trial && r && Number(r.exp) === 0);
} catch (s) { return false; }
},
_equipeLocal: function () {
var p = this._lic(); if (!p) return false;
try { var q = p.status(); return !!(q && q.tipoLicenca === "equipe"); } catch (r) { return false; }
},
_bimLocal: function () {
var p = this._lic(); if (!p) return false;
try {
var q = p.status();
return !!(q && q.ativo && !q.trial && !q.expirada && String(q.tier || "").toLowerCase() === "bim");
} catch (r) { return false; }
},
_suspensaLocal: function () {
var p = this._lic(); if (!p) return false;
try { var q = p.status(); return !!(q && q.suspensa); } catch (r) { return false; }
},
_demo: function () { try { return k || !!(a.App && a.App._demo); } catch (p) { return k; } },
_play: function () {
try { if (a.localStorage.getItem("orcapro:origem") === "play") return true; } catch (p) {}
try { return a.document.documentElement.getAttribute("data-origem") === "play"; } catch (p) { return false; }
},
_entrada: function (p) {
var q = this._ler();
var r = { agora: Date.now(), demo: this._demo(), play: this._play(), vitaliciaLocal: this._vitaliciaLocal(), equipeLocal: this._equipeLocal(),
bimLocal: this._bimLocal(), suspensa: this._suspensaLocal(),
chaveRef: this._chaveRef(), testeLocal: l(q.testeLocal), cache: q.srv || null };
var s = a.TesteModulo;
try {
if (s && s.regimeInfo) {
var t = s.regimeInfo();
if (t && t.regime) r.teste1h = { regime: true, substitui: t.substitui !== false, estados: p ? {} : s.estadosModela() };
}
} catch (u) {}
return r;
},
_memoBase: null,
statusBase: function () {
var p = Date.now(), q = this._memoBase;
if (q && p - q.t < 1000 && p >= q.t) return q.s;
var r = this.calcular(this._entrada(true));
this._memoBase = { t: p, s: r };
return r;
},
oferta: function (p) {
var q = String(p || "").toLowerCase(), r = a.TesteModulo, s = r && r.idDisciplina ? r.idDisciplina(q) : "";
try { if (s && r.status().regime && a.TesteModuloUI) return TesteModuloUI.oferta(s); } catch (t) {}
try { if (a.ModelaUI && ModelaUI.abrirAviso) return ModelaUI.abrirAviso(q); } catch (t) {}
return false;
},
_memo: null,
status: function () {
var p = Date.now(), q = this._memo;
if (q && p - q.t < 1000 && p >= q.t) return q.s;
var r = this.calcular(this._entrada());
this._memo = { t: p, s: r };
return r;
},
tem: function (p) {
var q = this.status(), r = String(p || "").toLowerCase();
if (q.tudo || q.tierTudo) return true;
if (i.indexOf(r) >= 0) return !!(q.extras && q.extras[r]);
if (!q.liberado) return false;
if (r === "completo") return g.every(function (s) { return q.disciplinas.indexOf(s) >= 0; });
return q.disciplinas.indexOf(r) >= 0;
},
_servidor: function () { return (typeof a.CONFIG !== "undefined" && a.CONFIG && a.CONFIG.licencaServer) ? String(a.CONFIG.licencaServer).replace(/\/$/, "") : ""; },
_device: function () { var p = this._lic(); try { return (p && p.deviceId && p.deviceId()) || ""; } catch (q) { return ""; } },
_cab: function (p) {
var q = {}; if (p) q["Content-Type"] = "application/json";
var r = this._chave(); if (r) q["x-licenca"] = r;
return q;
},
_aplicar: function (p) {
if (!p || p.ok !== true) return false;
this._memo = null; this._memoBase = null;
var q = this._ler(), r = JSON.stringify(this.status());
var s = {}, t = {};
g.concat(i).forEach(function (v) { var w = p.disciplinas && l(p.disciplinas[v]); if (w > 0) s[v] = w; });
g.concat(i).forEach(function (v) { var w = p.porTier && l(p.porTier[v]); if (w > 0) t[v] = w; });
q.srv = { em: Date.now(), chaveRef: this._chaveRef(), vitalicia: p.vitalicia === true, tudo: p.tudo === true, filha: p.filha === true, disciplinas: s, porTier: t, tierTudo: l(p.tierTudo),
teste: { inicio: p.teste ? l(p.teste.inicio) : 0 } };
this._gravar(q);
var u = JSON.stringify(this.status()) !== r;
if (u) this._avisar();
return u;
},
_avisar: function () {
try {
if (typeof a.CustomEvent === "function" && a.dispatchEvent) a.dispatchEvent(new a.CustomEvent("orcapro:modela", { detail: this.status() }));
} catch (p) {}
},
atualizar: function (p) {
p = p || function () {};
var q = this, r = this._servidor();
if (!r || typeof a.fetch === "undefined") { p({ ok: false, offline: true }); return; }
try {
a.fetch(r + "/api/modela/status?deviceId=" + encodeURIComponent(this._device()), { headers: this._cab(false), cache: "no-store" })
.then(function (s) { return s.json(); })
.then(function (s) {
var t = q._aplicar(s);
var u = q._ler();
if (s && s.ok && !(s.teste && l(s.teste.inicio)) && l(u.testeLocal) > 0) q._ancorar();
p({ ok: !!(s && s.ok), mudou: t });
}, function () { p({ ok: false, offline: true }); });
} catch (s) { p({ ok: false, offline: true }); }
},
_ancorar: function (p) {
p = p || function () {};
var q = this, r = this._servidor();
if (!r || typeof a.fetch === "undefined") { p({ ok: false, offline: true }); return; }
try {
a.fetch(r + "/api/modela/teste", { method: "POST", headers: this._cab(true), body: JSON.stringify({ deviceId: this._device() }) })
.then(function (s) { return s.json(); })
.then(function (s) { q._aplicar(s); p({ ok: !!(s && s.ok) }); }, function () { p({ ok: false, offline: true }); });
} catch (s) { p({ ok: false, offline: true }); }
},
iniciarTeste: function (p) {
var q = this.status();
if (!q.teste.disponivel || q.demo || q.vitalicia || q.tudo || q.tierTudo || q.disciplinas.length === g.length && q.motivo === "compra") { if (p) p({ ok: true, ja: true }); return false; }
var r = this._ler();
if (!l(r.testeLocal)) { r.testeLocal = Date.now(); this._gravar(r); this._avisar(); }
this._ancorar(p);
return true;
},
brl: function (p) { p = Math.round((Number(p) || 0) * 100) / 100; return "R$ " + p.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); },
textoPlano: function (p) {
if (!p) return "";
var q = (p.nome || "") + " — " + this.brl(p.valor) + (p.periodo ? " · " + p.periodo : "");
var r = Number(p.parcelasMax) || 0;
if (r > 1) q += " · até " + r + "× de " + this.brl(Number(p.valor) / r) + " no cartão";
if (Number(p.valorAVista) > 0 && Number(p.valorAVista) < Number(p.valor)) q += (r > 1 ? " ou " : " · ") + this.brl(p.valorAVista) + " à vista";
return q;
},
urlCompra: function (p) {
var q = this._servidor(); if (!q) return "";
var r = String(p || "modela_completo_mensal");
if (!/^modela_[a-z]+_(mensal|anual|vitalicio)$/.test(r)) r = "modela_completo_mensal";
var s = this._chave();
return q + "/modelagem?plano=" + encodeURIComponent(r) + (s ? "#lic=" + encodeURIComponent(s) : "");
}
};
a.Modela = n;
function o() {
try {
var p = a.Janelas, q = (a.location && a.location.hash) || "";
return !!(p && ((p.lerRota && p.lerRota(q)) || (p.lerRotaBim && p.lerRotaBim(q))));
} catch (r) { return false; }
}
try {
if (typeof window !== "undefined" && a.setTimeout) a.setTimeout(function () { try { if (o()) return; n.atualizar(); } catch (p) {} }, 2500);
} catch (p) {}
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
