/*RA:ec1fe768fafd1489273f51723f5c8faf:73d695cecfc82aa1343c9196b1f9db1d*/
(function (a) {
"use strict";
var b = "orcapro:bim:desempenho";
var c = ["auto", "qualidade", "economia"];
function d(o) {
var p = String(o || "").toLowerCase();
if (!p) return "media";
if (/swiftshader|llvmpipe|softpipe|software|microsoft basic render/.test(p)) return "software";
if (/rtx|gtx\s*1[0-9]{3}|gtx\s*9[0-9]{2}|quadro|radeon\s*(rx|pro)|arc\s*a[0-9]|apple m[1-9]\s*(pro|max|ultra)|tesla|titan/.test(p)) return "forte";
if (/apple m[1-9]|apple gpu|iris(\(r\))?\s*xe|radeon\s*(\(tm\)\s*)?(graphics|vega)|mx\s*[1-9][0-9]{2}|gtx/.test(p)) return "media";
if (/intel.*(hd|uhd)|mali|adreno|powervr|apple a[0-9]|videocore|intel/.test(p)) return "fraca";
return "media";
}
function e(o) {
o = o || {};
var p = d(o.gpu), q = +o.nucleos || 4, r = +o.memoriaGB || 0, s = +o.dpr || 1;
var t;
if (p === "software") t = "leve";
else if (p === "forte" && q >= 6 && (!r || r >= 8)) t = "forte";
else if (p === "fraca" || o.movel || q <= 2 || (r && r <= 4)) t = "leve";
else t = "media";
var u = c.indexOf(o.pref) >= 0 ? o.pref : "auto";
if (u === "qualidade") t = "forte";
if (u === "economia") t = "leve";
var v = {
forte: { prMax: 2, prMin: 1, sombra: "suave", mapaSombra: 2048, antialias: true },
media: { prMax: 1.5, prMin: 1, sombra: "suave", mapaSombra: 2048, antialias: true },
leve: { prMax: 1, prMin: 0.75, sombra: "simples", mapaSombra: 1024, antialias: false }
}[t];
return {
classe: t, gpuClasse: p, pref: u,
pixelRatio: Math.max(v.prMin, Math.min(s, v.prMax)),
prMax: Math.min(Math.max(s, 1), v.prMax), prMin: v.prMin,
sombra: v.sombra, mapaSombra: v.mapaSombra, antialias: v.antialias,
regular: u !== "qualidade"
};
}
function f(o) {
o = o || {};
this.pr = +o.prIni || 1; this.prMin = +o.prMin || 0.75; this.prMax = +o.prMax || 2;
this.passo = +o.passo || 0.25; this.janela = +o.janela || 45;
this.lento = +o.lento || (1 / 40); this.folga = +o.folga || (1 / 57);
this.amostras = []; this.bons = 0;
}
f.prototype.anotar = function (o) {
o = +o;
if (!(o > 0) || o > 0.5) return null;
this.amostras.push(o);
if (this.amostras.length < this.janela) return null;
var p = this.amostras.slice().sort(function (r, s) { return r - s; }), q = p[p.length >> 1];
this.amostras.length = 0;
if (q > this.lento && this.pr > this.prMin) {
this.bons = 0;
this.pr = Math.max(this.prMin, Math.round((this.pr - this.passo) * 100) / 100);
return this.pr;
}
if (q < this.folga && this.pr < this.prMax) {
if (++this.bons >= 3) { this.bons = 0; this.pr = Math.min(this.prMax, Math.round((this.pr + this.passo) * 100) / 100); return this.pr; }
} else this.bons = 0;
return null;
};
var g = 2000, h = 200;
function i(o) {
if (!o || o.sempre) return true;
var p = +o.agora || 0;
if (p - (+o.atividade || 0) < g) return true;
if (p - (+o.mudou || 0) < g) return true;
return p - (+o.ultimoDesenho || 0) >= h;
}
function j() {
try { var o = a.localStorage && a.localStorage.getItem(b); return c.indexOf(o) >= 0 ? o : "auto"; } catch (p) { return "auto"; }
}
function k(o) {
if (c.indexOf(o) < 0) return false;
try { a.localStorage.setItem(b, o); return true; } catch (p) { return false; }
}
function l(o) {
try {
var p = (o || a.document).createElement("canvas");
var q = p.getContext("webgl2") || p.getContext("webgl");
if (!q) return "";
var r = q.getExtension("WEBGL_debug_renderer_info");
var s = r ? q.getParameter(r.UNMASKED_RENDERER_WEBGL) : q.getParameter(q.RENDERER);
try { var t = q.getExtension("WEBGL_lose_context"); if (t) t.loseContext(); } catch (u) {}
return String(s || "");
} catch (u) { return ""; }
}
function m() {
var o = a.navigator || {};
return e({
gpu: l(), nucleos: o.hardwareConcurrency, memoriaGB: o.deviceMemory,
dpr: a.devicePixelRatio || 1,
movel: /Android|iPhone|iPad|Mobile/i.test(o.userAgent || ""),
pref: j()
});
}
var n = {
CHAVE_PREF: b, PREFS: c, OCIOSO_APOS_MS: g, OCIOSO_INTERVALO_MS: h,
classificarGpu: d, perfil: e, Regulador: f, deveDesenhar: i,
lerPref: j, gravarPref: k, lerGpu: l, perfilDaMaquina: m
};
a.BimDesempenho = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : this);
