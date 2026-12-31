/*RA:e6eee579606831238db193e8c20f00e0:25745409490f3fe8c22e695528823fd4*/
(function (a) {
"use strict";
function b(n, o) {
var p = a[n];
if (!p && typeof require !== "undefined") { try { p = require(o); } catch (q) { p = null; } }
return p || null;
}
function c(n, o) { return !!n && typeof n === "object" && Object.prototype.hasOwnProperty.call(n, o); }
function d(n) { return Object.prototype.toString.call(n) === "[object Array]"; }
function e(n) { return !!n && typeof n === "object" && !d(n); }
function f(n) { return d(n) ? n : []; }
function g(n) {
var o = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(n == null ? "" : n).slice(0, 10));
if (!o) return null;
var p = new Date(+o[1], +o[2] - 1, +o[3]);
if (p.getFullYear() !== +o[1] || p.getMonth() !== +o[2] - 1 || p.getDate() !== +o[3]) return null;
return p.getTime();
}
function h(n) {
var o = new Date(n);
return o.getFullYear() + "-" + ("0" + (o.getMonth() + 1)).slice(-2) + "-" + ("0" + o.getDate()).slice(-2);
}
function i(n, o) { var p = new Date(n); return new Date(p.getFullYear(), p.getMonth(), p.getDate() + o).getTime(); }
function j(n) { return typeof n === "number" && isFinite(n); }
var k = ["diario", "medicao"];
var l = 50 * 1024;
var m = {
pronto: true,
_dep: b,
TETO: l,
ORIGENS: k,
B_MAX: 64,
estadoDe: function (n) {
if (!e(n)) return null;
if (g(n.f) != null) return "concluida";
if (g(n.i) != null) return "iniciada";
return "nao-iniciada";
},
validarEntrada: function (n, o) {
o = o || {};
var p = [];
if (!e(n)) return { ok: false, motivo: "forma", avisos: p };
var q = typeof n.id === "string" ? n.id : "";
if (!q) return { ok: false, motivo: "id", avisos: p };
if (typeof o.noExiste === "function" && !o.noExiste(q)) return { ok: false, motivo: "no-sumiu", id: q, avisos: p };
var r = g(n.i), s = g(n.f);
if (n.i != null && n.i !== "" && r == null) return { ok: false, motivo: "data-i", id: q, avisos: p };
if (n.f != null && n.f !== "" && s == null) return { ok: false, motivo: "data-f", id: q, avisos: p };
if (r != null && s != null && s < r) return { ok: false, motivo: "fim-antes", id: q, avisos: p };
if (r == null && s != null) return { ok: false, motivo: "fim-sem-inicio", id: q, avisos: p };
var t = null;
if (n.p != null) {
if (!j(n.p) || n.p < 0 || n.p > 100) return { ok: false, motivo: "pct", id: q, avisos: p };
t = Math.round(n.p * 10) / 10;
}
if (r == null && t > 0) return { ok: false, motivo: "pct-sem-inicio", id: q, avisos: p };
if (o.corteMs != null && r != null && r > o.corteMs) return { ok: false, motivo: "inicio-depois-do-corte", id: q, avisos: p };
var u = null;
if (n.r != null) {
if (!j(n.r) || n.r < 0 || n.r > 9999) return { ok: false, motivo: "restante", id: q, avisos: p };
u = n.r;
}
var v = { id: q };
if (r != null) v.i = h(r);
v.f = s != null ? h(s) : null;
if (t != null) v.p = t;
if (u != null) v.r = u;
if (g(n.em) != null) v.em = h(g(n.em));
if (n.rs === 1) {
v.rs = 1;
if (Array.isArray(n.fo)) v.fo = n.fo.filter(function (z) { return typeof z === "string"; });
}
var w = null;
if (c(n, "b")) {
if (typeof n.b === "string" && n.b.length >= 1 && n.b.length <= this.B_MAX) w = n.b;
else p.push({ tipo: "avanco-lastro-invalido", id: q });
}
var x = null;
if (c(n, "o") && n.o != null && n.o !== "") {
if (v.rs === 1) {
p.push({ tipo: "avanco-resumo-com-origem", id: q });
} else if (k.indexOf(String(n.o)) < 0) {
p.push({ tipo: "avanco-origem-desconhecida", id: q, o: String(n.o).slice(0, 20) });
} else if (String(n.o) === "medicao" && !w) {
p.push({ tipo: "avanco-medicao-sem-lastro", id: q });
} else x = String(n.o);
}
if (x) v.o = x;
if (w) v.b = w;
var y = this.estadoDe(v);
if (y === "concluida" && t != null && t < 100) p.push({ tipo: "avanco-fim-sem-100", id: q, p: t, f: v.f });
if (y === "iniciada" && t === 100) p.push({ tipo: "avanco-100-sem-fim", id: q });
return { ok: true, entrada: v, estado: y, avisos: p };
},
ler: function (n, o) {
o = o || {};
var p = this, q = { corte: null, corteMs: null, porId: {}, lista: [], avisos: [], descartadas: [] };
if (!e(n)) return q;
var r = g(o.corte != null ? o.corte : n.corte);
if (r == null) { q.avisos.push({ tipo: "avanco-corte", corte: n.corte == null ? null : String(n.corte).slice(0, 20) }); return q; }
q.corte = h(r); q.corteMs = r;
if (!d(n.nos)) {
if (n.nos != null) q.avisos.push({ tipo: "avanco-forma" });
return q;
}
var s = { corteMs: r, noExiste: o.noExiste };
n.nos.forEach(function (t, u) {
var v = p.validarEntrada(t, s);
v.avisos.forEach(function (w) { q.avisos.push(w); });
if (!v.ok) { q.descartadas.push({ indice: u, id: v.id || null, motivo: v.motivo }); return; }
if (c(q.porId, v.entrada.id)) { q.descartadas.push({ indice: u, id: v.entrada.id, motivo: "repetida" }); return; }
if (typeof o.mandaNaData === "function" && !o.mandaNaData(v.entrada.id, v.entrada)) {
q.avisos.push({ tipo: "avanco-nivel-errado", id: v.entrada.id });
q.descartadas.push({ indice: u, id: v.entrada.id, motivo: "nivel" });
return;
}
q.porId[v.entrada.id] = v.entrada;
q.lista.push(v.entrada);
});
return q;
},
cortePadrao: function (n, o, p) {
var q = g(o) != null ? g(o) : (o && o.getTime ? new Date(o.getFullYear(), o.getMonth(), o.getDate()).getTime() : null);
if (q == null) q = (function () { var v = new Date(); return new Date(v.getFullYear(), v.getMonth(), v.getDate()).getTime(); })();
var r = g(p);
var s = i(q, -7), t = null;
f(n).forEach(function (v) {
if (!e(v)) return;
if (v.publicavel === false || v.rascunho === true) return;
var w = g(v.data);
if (w == null || w > q || w < s) return;
if (t == null || w > t) t = w;
});
var u = t != null ? t : q;
if (u > q) u = q;
if (r != null && u < r) u = r;
return h(u);
},
sugestoesDoDiario: function (n, o, p) {
p = p || {};
var q = this, r = q.ler(o, { corte: p.corte }), s = [];
var t = e(p.numeroB) ? p.numeroB : {};
Object.keys(e(n) ? n : {}).forEach(function (u) {
var v = n[u];
if (!e(v)) return;
var w = r.porId[u] || null, x = { id: u, p: v.p, i: v.i, f: v.f, marcada: !w, rotulo: null, substitui: null };
if (w) {
if (w.o === "diario") x.marcada = true;
else if (w.o === "medicao") {
x.marcada = true;
x.substitui = w.b || null;
x.rotulo = "substitui a medição " + (w.b && c(t, w.b) ? t[w.b] : (w.b || "sem número"));
} else x.marcada = false;
}
s.push(x);
});
s.sort(function (u, v) { return u.id < v.id ? -1 : (u.id > v.id ? 1 : 0); });
return s;
},
resumirConcluidas: function (n, o) {
o = o || {};
var p = this, q = { rec: null, trocadas: [], recados: [] };
if (!e(n) || !d(n.nos)) return q;
var r = p.ler(n, {}), s = r.porId;
var t = e(o.numeroB) ? o.numeroB : {}, u = e(o.ordemB) ? o.ordemB : null;
var v = [], w = {};
f(o.etapas).forEach(function (z) {
var A = typeof o.folhasDe === "function" ? f(o.folhasDe(z)) : [];
if (A.length < 2) return;
var B = true, C = null, D = null, E = true, F = [];
A.forEach(function (J) {
var K = s[J];
if (!K || p.estadoDe(K) !== "concluida") { B = false; return; }
var L = g(K.i), M = g(K.f);
if (L != null && (C == null || L < C)) C = L;
if (M != null && (D == null || M > D)) D = M;
if (K.o === "medicao" && K.b) F.push({ b: K.b, f: M });
else E = false;
});
if (!B || C == null || D == null) return;
var G = { id: z, i: h(C), f: h(D), p: 100, rs: 1, fo: A.map(String) };
var H = null;
A.forEach(function (J) { var K = s[J]; if (K && K.em && (H == null || K.em > H)) H = K.em; });
if (H) G.em = H;
if (E && F.length) {
var I = null;
F.forEach(function (J) {
if (I == null) { I = J; return; }
if (u && c(u, J.b) && c(u, I.b)) { if (u[J.b] > u[I.b]) I = J; return; }
if (u && c(u, J.b) && !c(u, I.b)) { I = J; return; }
if (u && !c(u, J.b) && c(u, I.b)) return;
if (J.f > I.f) { I = J; return; }
if (J.f === I.f && J.b < I.b) I = J;
});
if (I) {
G.b = I.b;
q.recados.push({ tipo: "avanco-resumo-lastro", id: z, b: I.b,
msg: "o lastro por subetapa (" + F.map(function (J) { return "medição " + (c(t, J.b) ? t[J.b] : J.b); }).join(", ") +
") deixa de existir para a etapa " + z + "; fica o da medição " + (c(t, I.b) ? t[I.b] : I.b) });
}
}
A.forEach(function (J) { w[J] = true; });
q.trocadas.push({ etapa: z, folhas: A.slice(), entrada: G });
});
if (!q.trocadas.length) return q;
f(n.nos).forEach(function (z) { if (!(e(z) && c(w, z.id))) v.push(z); });
q.trocadas.forEach(function (z) { v.push(z.entrada); });
var x = {}, y;
for (y in n) if (c(n, y)) x[y] = n[y];
x.nos = v;
q.rec = x;
return q;
},
bytes: function (n) {
var o = JSON.stringify(n == null ? null : n);
if (typeof Buffer !== "undefined" && Buffer.byteLength) return Buffer.byteLength(o, "utf8");
return unescape(encodeURIComponent(o)).length;
}
};
a.CronoAvanco = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
