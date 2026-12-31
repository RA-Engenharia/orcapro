/*RA:6f7f6dbd7facad0cfa05fa9c3e57ae00:5590ddb7b5abac69beacaafe3ef1a5b8*/
(function (a) {
"use strict";
function b(o, p) {
var q = a[o];
if (!q && typeof require !== "undefined") { try { q = require(p); } catch (r) { q = null; } }
return q || null;
}
function c(o, p) { return !!o && typeof o === "object" && Object.prototype.hasOwnProperty.call(o, p); }
function d(o) { return Object.prototype.toString.call(o) === "[object Array]"; }
function e(o) { return !!o && typeof o === "object" && !d(o); }
function f(o, p, q) { return typeof o === "number" && isFinite(o) && o >= p && o <= q; }
function g(o) {
var p = new Date(o);
return p.getFullYear() + "-" + ("0" + (p.getMonth() + 1)).slice(-2) + "-" + ("0" + p.getDate()).slice(-2);
}
function h(o) {
var p = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(o == null ? "" : o));
if (!p) return null;
var q = new Date(+p[1], +p[2] - 1, +p[3]);
if (q.getFullYear() !== +p[1] || q.getMonth() !== +p[2] - 1 || q.getDate() !== +p[3]) return null;
return q.getTime();
}
function i(o) { var p = new Date(o); return new Date(p.getFullYear(), p.getMonth(), p.getDate()).getTime(); }
function j(o, p) { var q = new Date(o); q.setDate(q.getDate() + p); return i(q.getTime()); }
var k = 3660;
var l = [
{ id: "m_7x7", nome: "Montagem 7x7", h: [8, 8, 8, 8, 8, 8, 8], turnos: 1, fer: "obra" },
{ id: "m_sab", nome: "Sábado até 12h", h: [0, 8, 8, 8, 8, 8, 4], turnos: 1, fer: "obra" },
{ id: "m_5x8", nome: "Seg a sex, 8h", h: [0, 8, 8, 8, 8, 8, 0], turnos: 1, fer: "obra" },
{ id: "m_2t", nome: "Dois turnos (seg a sex)", h: [0, 8, 8, 8, 8, 8, 0], turnos: 2, fer: "obra" },
{ id: "m_par", nome: "Parada de planta (24h, feriado trabalha)", h: [12, 12, 12, 12, 12, 12, 12], turnos: 2, fer: "trabalha" }
];
var m = {
pronto: true,
_dep: b,
MODELOS: l,
GIRO_MAX: k,
validar: function (o) {
var p = [], q;
if (!e(o)) return { ok: false, valor: null, erros: [{ campo: "forma", msg: "Calendário em formato inválido." }] };
var r = typeof o.id === "string" ? o.id : "";
if (!/^[A-Za-z0-9_-]{1,40}$/.test(r)) p.push({ campo: "id", msg: "Identificador do calendário inválido." });
var s = typeof o.nome === "string" ? o.nome.replace(/\s+/g, " ").trim().slice(0, 60) : "";
if (!s) p.push({ campo: "nome", msg: "O calendário precisa de nome." });
var t = [], u = 0;
if (!d(o.h) || o.h.length !== 7) p.push({ campo: "h", msg: "As horas por dia da semana precisam ser sete números (domingo a sábado)." });
else {
for (q = 0; q < 7; q++) {
if (!f(o.h[q], 0, 24)) { p.push({ campo: "h", msg: "Horas do dia " + q + " fora de 0 a 24." }); t.push(0); continue; }
t.push(o.h[q]); u += o.h[q];
}
if (u <= 0) p.push({ campo: "h", msg: "Este calendário não trabalha nenhum dia da semana — a frente nunca terminaria." });
}
var v = f(o.turnos, 1, 3) && Math.floor(o.turnos) === o.turnos ? o.turnos : 1;
if (c(o, "turnos") && v !== o.turnos) p.push({ campo: "turnos", msg: "Turnos precisa ser 1, 2 ou 3." });
var w = o.fer === "trabalha" ? "trabalha" : "obra";
var x = [];
if (c(o, "exc")) {
if (!d(o.exc)) p.push({ campo: "exc", msg: "As exceções precisam ser uma lista." });
else o.exc.forEach(function (z, A) {
if (!e(z)) { p.push({ campo: "exc", msg: "Exceção " + (A + 1) + " em formato inválido." }); return; }
var B = h(z.de), C = c(z, "ate") && z.ate ? h(z.ate) : B;
if (B == null || C == null) { p.push({ campo: "exc", msg: "Exceção " + (A + 1) + " com data inválida." }); return; }
if (C < B) { p.push({ campo: "exc", msg: "Exceção " + (A + 1) + ": o fim é antes do começo." }); return; }
if (!f(z.h, 0, 24)) { p.push({ campo: "exc", msg: "Exceção " + (A + 1) + ": horas fora de 0 a 24." }); return; }
x.push({ de: g(B), ate: g(C), h: z.h, m: typeof z.m === "string" ? z.m.slice(0, 60) : "" });
});
}
if (p.length) return { ok: false, valor: null, erros: p };
var y = { id: r, nome: s, h: t, turnos: v, fer: w };
if (x.length) y.exc = x;
return { ok: true, valor: y, erros: [] };
},
diaCheio: function (o) {
var p = 0, q;
for (q = 0; q < 7; q++) if (o.h[q] > p) p = o.h[q];
return p > 0 ? p : 1;
},
capacidade: function (o, p) {
var q = o.cal, r = new Date(p), s, t, u = g(p);
if (q.exc) for (s = 0; s < q.exc.length; s++) {
t = q.exc[s];
if (u >= t.de && u <= t.ate) return Math.min(1, t.h / o.cheio);
}
if (q.fer === "obra" && o.feriado(p)) return 0;
return Math.min(1, q.h[r.getDay()] / o.cheio);
},
trabalha: function (o, p) { return this.capacidade(o, i(p)) > 0; },
primeiroDia: function (o, p) {
var q = i(p), r = 0;
while (this.capacidade(o, q) <= 0) {
if (r++ >= k) return null;
q = j(q, 1);
}
return q;
},
consumir: function (o, p, q) {
var r = this.primeiroDia(o, p);
if (r == null) return null;
if (!(q > 0)) return r;
var s = 0, t = r, u = r, v = 0, w;
while (s < q - 1e-9) {
w = this.capacidade(o, t);
if (w > 0) { s += w; u = t; }
if (s >= q - 1e-9) break;
if (v++ >= k + Math.ceil(q) * 3) return null;
t = j(t, 1);
}
return u;
},
avancar: function (o, p, q) {
if (!(q > 0)) return i(p);
var r = this.consumir(o, p, q);
return r == null ? null : j(r, 1);
},
recuar: function (o, p, q) {
var r = i(p), s = 0;
while (this.capacidade(o, r) <= 0) {
if (s++ >= k) return null;
r = j(r, -1);
}
if (!(q > 0)) return r;
var t = 0, u = r, v;
s = 0;
while (t < q - 1e-9) {
v = this.capacidade(o, r);
if (v > 0) { t += v; u = r; }
if (t >= q - 1e-9) break;
if (s++ >= k + Math.ceil(q) * 3) return null;
r = j(r, -1);
}
return u;
},
diasDaFrente: function (o, p, q) {
var r = i(p), s = i(q), t = 0, u = 0;
while (r <= s) {
t += this.capacidade(o, r);
if (u++ >= k) break;
r = j(r, 1);
}
return t;
},
contexto: function (o, p, q) {
if (!e(o)) return null;
var r = this, s = { lista: [], porId: {}, de: {}, dur: {}, agente: {}, padrao: null, usados: [], avisos: [], ctxDe: {} };
var t = typeof p === "function" ? p : function () { return false; };
var u = e(q);
n(o.lista).forEach(function (z, A) {
var B = r.validar(z);
if (!B.ok) {
s.avisos.push({ tipo: "calendario-invalido", indice: A, id: (e(z) && typeof z.id === "string") ? z.id : null,
nome: (e(z) && typeof z.nome === "string") ? z.nome : null, erros: B.erros.map(function (C) { return C.msg; }) });
return;
}
if (c(s.porId, B.valor.id)) { s.avisos.push({ tipo: "calendario-repetido", id: B.valor.id }); return; }
s.porId[B.valor.id] = B.valor;
s.lista.push(B.valor);
});
if (!s.lista.length) return s.avisos.length ? s : null;
s.lista.forEach(function (z) {
s.ctxDe[z.id] = { cal: z, cheio: r.diaCheio(z), feriado: t };
});
if (typeof o.padrao === "string" && c(s.porId, o.padrao)) s.padrao = o.padrao;
else if (o.padrao != null && o.padrao !== "") s.avisos.push({ tipo: "calendario-padrao-invalido", id: o.padrao });
var v = e(o.de) ? o.de : {}, w = {};
Object.keys(v).forEach(function (z) {
var A = v[z];
if (typeof A !== "string" || !c(s.porId, A)) { s.avisos.push({ tipo: "calendario-atribuicao-invalida", id: z, cal: A == null ? null : String(A) }); return; }
if (u && !c(q, z)) { s.avisos.push({ tipo: "calendario-no-sumiu", id: z, cal: A }); return; }
s.de[z] = A; w[A] = true;
});
if (s.padrao) w[s.padrao] = true;
s.usados = Object.keys(w);
var x = e(o.dur) ? o.dur : {}, y = e(o.agente) ? o.agente : {};
Object.keys(x).forEach(function (z) {
var A = x[z];
if (f(A, 0.01, 9999)) s.dur[z] = Math.round(A * 100) / 100;
else s.avisos.push({ tipo: "calendario-duracao-invalida", id: z });
});
Object.keys(y).forEach(function (z) { if (typeof y[z] === "string") s.agente[z] = y[z]; });
if (!s.usados.length) return s.avisos.length ? s : null;
return s;
},
calDe: function (o, p, q) {
if (!o) return null;
if (c(o.de, p)) return o.de[p];
if (q != null && c(o.de, q)) return o.de[q];
return o.padrao || null;
},
eixo: function (o, p, q, r) {
if (!o || !o.usados.length) return null;
var s = this, t = [], u = {}, v = [], w = i(q), x = i(r), y = 0;
while (w <= x) {
var z = typeof p === "function" ? !!p(w) : false, A = false, B;
for (B = 0; B < o.usados.length && !A; B++) if (s.capacidade(o.ctxDe[o.usados[B]], w) > 0) A = true;
if (z || A) { u[g(w)] = t.length; t.push(w); v.push(z ? (A ? 3 : 1) : 2); }
if (y++ >= k * 2) break;
w = j(w, 1);
}
return { total: t.length, dias: t, indiceDe: u, mascara: v,
porSemana: t.length ? Math.round((t.length / Math.max(1, (x - i(q)) / 86400000 + 1)) * 7 * 10) / 10 : 0 };
},
itemDisco: function (o) {
var p = { id: o.id, nome: o.nome, h: o.h.slice(), turnos: o.turnos, fer: o.fer };
if (o.exc && o.exc.length) p.exc = o.exc.map(function (q) {
var r = { de: q.de };
if (q.ate && q.ate !== q.de) r.ate = q.ate;
r.h = q.h;
if (q.m) r.m = q.m;
return r;
});
return p;
}
};
function n(o) { return d(o) ? o : []; }
a.CronoCal = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
