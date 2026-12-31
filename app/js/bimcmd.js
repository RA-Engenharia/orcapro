/*RA:4629cfc73fbc1371af67b6edda042e23:4d8926bd047249132650fe8822a74c2b*/
(function (a) {
"use strict";
function b(d) { return d == null ? "" : String(d); }
var c = {
_acoes: {},
_rotulos: {},
_ultimo: null,
_historico: [],
_MAX_HIST: 30,
_R: function () {
return (typeof BimRibbon !== "undefined" && BimRibbon) || a.BimRibbon || null;
},
registrar: function (d, e) {
var f = this;
if (d && typeof d === "object") {
var g = 0;
Object.keys(d).forEach(function (j) { if (f.registrar(j, d[j])) g++; });
return g;
}
if (typeof e !== "function") return false;
var h = this._R();
if (h && !h.comando(d) && h.substituto && h.substituto(d)) return false;
if (h && !h.comando(d)) {
try { console.warn('[BimCmd] ação registrada para "' + d + '", que não existe na fita.'); } catch (j) {}
return false;
}
this._acoes[d] = e;
if (h) { var i = h.comando(d); if (i) this._rotulos[d] = b(i.rotulo).replace(/\n/g, " "); }
return true;
},
tem: function (d) { return typeof this._acoes[d] === "function"; },
orfaos: function () {
var d = this._R(); if (!d) return [];
var e = this;
return d.ids().filter(function (f) { return !e.tem(f); });
},
soltas: function () {
var d = this._R(); if (!d) return [];
return Object.keys(this._acoes).filter(function (e) { return !d.comando(e) && e.indexOf("__") !== 0 && e.indexOf("ctx-") !== 0; });
},
cobertura: function () {
var d = this._R(); if (!d) return { total: 0, comAcao: 0, pct: 0 };
var e = d.ids(), f = this;
var g = e.filter(function (h) { return f.tem(h); }).length;
return { total: e.length, comAcao: g, pct: e.length ? Math.round(g / e.length * 100) : 0 };
},
executar: function (d, e) {
var f = this._R();
var g = f ? f.comando(d) : null;
if (!g && f && f.substituto) {
var h = f.substituto(d);
if (h) { var i = this.executar(h, e); i.substituiu = d; return i; }
}
if (!g && d.indexOf("ctx-") === 0 && typeof this._acoes[d] === "function") {
try { var j = this._acoes[d]({ id: d, ligado: null, comando: null, ctx: e || {} }); return { ok: j !== false, id: d, foraDoContexto: true }; }
catch (w) { return { ok: false, id: d, motivo: "Falhou: " + (w && w.message || w) }; }
}
if (!g) return { ok: false, motivo: "Comando desconhecido.", id: d };
var k = f.disponibilidade(d);
if (!k.ok) return { ok: false, motivo: k.motivo, id: d, bloqueado: true };
var l = a.TesteModulo;
if (l && typeof l.guardaComando === "function") {
var m = null;
try { m = l.guardaComando(d, e && e.semOferta ? { mostrar: false } : null); } catch (w) { m = null; }
if (m && m.ok === false) return { ok: false, id: d, bloqueado: true, teste: true, modulo: m.modulo, motivo: m.motivo };
}
var n = a.LicencaFuncao;
if (n && typeof n.guardaComando === "function") {
var o = !!(e && e.semOferta), p = true;
try { p = n.guardaComando(d, { rotulo: g.rotulo, mostrar: !o }); } catch (w) { p = true; }
if (p === false) {
var q = n.ultima || {}, r = "";
try { r = n.mensagem ? n.mensagem(q, q.disc, "") : ""; } catch (w) { r = ""; }
return { ok: false, id: d, bloqueado: true, licenca: true, disciplina: q.disc || "", motivo: o ? r : "", recado: r };
}
}
var s = this._acoes[d];
if (!s) {
return { ok: false, id: d, semAcao: true,
motivo: "\"" + b(g.rotulo).replace(/\n/g, " ") + "\" ainda não está disponível nesta versão." };
}
var t = (g.tipo || "botao") === "alterna";
var u = null;
if (t) {
u = !f.ativo(d);
if (u) f.ligarExclusivo(d); else f.setAtivo(d, false);
}
var v;
try {
v = s({ id: d, ligado: u, comando: g, ctx: e || {} });
} catch (w) {
if (t) { if (u) f.setAtivo(d, false); else f.setAtivo(d, true); }
try { console.error("[BimCmd] falha em " + d, w); } catch (x) {}
return { ok: false, id: d, erro: true, motivo: "Não consegui executar: " + (w && w.message ? w.message : "erro inesperado.") };
}
if (v === false) {
if (t) { if (u) f.setAtivo(d, false); else f.setAtivo(d, true); }
return { ok: false, id: d, motivo: "A ação não pôde ser concluída." };
}
this._ultimo = d;
this._historico.push({ id: d, em: Date.now() });
if (this._historico.length > this._MAX_HIST) this._historico.shift();
return { ok: true, id: d, ligado: u, alterna: t, retorno: (v === true ? null : v) };
},
repetir: function (d) {
if (!this._ultimo) return { ok: false, motivo: "Nenhum comando para repetir." };
return this.executar(this._ultimo, d);
},
ultimo: function () { return this._ultimo; },
historico: function () { return this._historico.slice(); },
cancelar: function () {
var d = this._R(); if (!d) return 0;
var e = d.desligarTodas();
var f = this._acoes["__cancelar"];
if (typeof f === "function") { try { f({ id: "__cancelar" }); } catch (g) {} }
return e;
},
aoCancelar: function (d) { if (typeof d === "function") this._acoes["__cancelar"] = d; },
limpar: function () {
this._acoes = {}; this._rotulos = {};
this._ultimo = null; this._historico = [];
}
};
a.BimCmd = c;
if (typeof module !== "undefined" && module.exports) module.exports = c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
