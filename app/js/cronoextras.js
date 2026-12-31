/*RA:6f51f01423de60d8a43a0655b87ed0f0:ebaa493ca8b28640d6ecfb21179b0ce6*/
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
function f(n, o, p) { return typeof n === "number" && isFinite(n) && Math.floor(n) === n && n >= o && n <= p; }
function g(n) {
var o = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(n == null ? "" : n));
if (!o) return false;
var p = new Date(+o[1], +o[2] - 1, +o[3]);
return p.getFullYear() === +o[1] && p.getMonth() === +o[2] - 1 && p.getDate() === +o[3];
}
var h = ["TI", "II", "TT", "IT"];
var i = ["cliente", "construtora", "terceiro"];
var j = 30;
function k(n) {
if (!e(n) || typeof n.i !== "string" || !n.i) return { erro: "forma" };
var o = c(n, "t") ? String(n.t).toUpperCase() : "TI";
if (h.indexOf(o) < 0) return { erro: "tipo", i: n.i };
if (c(n, "l") && n.l !== null && !f(n.l, -999, 999)) return { erro: "espera", i: n.i };
return { i: n.i, t: o, l: (c(n, "l") && n.l !== null) ? n.l : 0 };
}
function l(n) {
var o = { i: n.i };
if (n.t && n.t !== "TI") o.t = n.t;
if (n.l != null && n.l !== 0) o.l = n.l;
return o;
}
var m = {
pronto: true,
_dep: b,
TETO: j,
TIPOS: h,
RESP: i,
lerElo: k,
eloDisco: l,
novoId: function (n, o) {
var p = typeof o === "function" ? o : Math.random, q = {}, r, s, t = 0;
if (d(n)) n.forEach(function (u) { q[u] = true; }); else if (e(n)) q = n;
do {
s = "x_";
for (r = 0; r < 8; r++) s += "abcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(p() * 36));
} while (c(q, s) && t++ < 1000);
return s;
},
validarItem: function (n, o) {
o = o || {};
if (!e(n)) return { ok: false, motivo: "forma" };
var p = typeof n.id === "string" ? n.id : "";
if (!/^x_[a-z0-9]{1,40}$/.test(p)) return { ok: false, motivo: "id", id: p || null };
if (c(o.etapas, p) || c(o.outrosIds, p)) return { ok: false, motivo: "id-colide", id: p };
var q = typeof n.nome === "string" ? n.nome.replace(/\s+/g, " ").trim().slice(0, 80) : "";
if (!q) return { ok: false, motivo: "nome", id: p };
var r = n.dur;
if (!f(r, 0, 999)) return { ok: false, motivo: "duracao", id: p };
var s = i.indexOf(n.resp) >= 0 ? n.resp : "construtora";
var t = { id: p, nome: q, dur: r, resp: s, proposta: s === "cliente" && n.proposta === true,
apos: typeof n.apos === "string" && n.apos ? n.apos : null, preds: [], sucs: [],
nia: g(n.nia) ? String(n.nia) : null, nota: typeof n.nota === "string" ? n.nota.slice(0, 120) : "" };
var u = [];
["preds", "sucs"].forEach(function (v) {
if (!c(n, v)) return;
if (!d(n[v])) { u.push({ lado: v, motivo: "forma" }); return; }
var w = {};
n[v].forEach(function (x) {
var y = k(x);
if (y.erro) { u.push({ lado: v, motivo: y.erro, elo: y.i || null }); return; }
if (y.i === p) { u.push({ lado: v, motivo: "proprio", elo: y.i }); return; }
if (c(w, y.i)) { u.push({ lado: v, motivo: "repetido", elo: y.i }); return; }
w[y.i] = true;
t[v].push(y);
});
});
return { ok: true, item: t, elosInvalidos: u };
},
normalizar: function (n, o, p) {
var q = { lista: [], porId: {}, numero: {}, invalidos: [], avisos: [] };
if (n == null) return q;
if (!d(n)) { q.avisos.push({ tipo: "extras-forma" }); return q; }
var r = {};
(d(o) ? o : []).forEach(function (u) { var v = e(u) ? u.id : u; if (v != null) r[v] = true; });
var s = { etapas: r, outrosIds: e(p) ? p : {} };
var t = [];
n.forEach(function (u, v) {
var w = m.validarItem(u, s);
if (!w.ok) { q.invalidos.push({ indice: v, id: w.id || null, motivo: w.motivo }); return; }
if (c(q.porId, w.item.id)) { q.invalidos.push({ indice: v, id: w.item.id, motivo: "repetido" }); return; }
if (t.length >= j) { q.invalidos.push({ indice: v, id: w.item.id, motivo: "teto" }); return; }
q.porId[w.item.id] = w.item;
t.push({ it: w.item, ruins: w.elosInvalidos });
});
if (q.invalidos.some(function (u) { return u.motivo === "teto"; })) q.avisos.push({ tipo: "extras-teto", teto: j });
t.forEach(function (u, v) {
var w = u.it;
q.numero[w.id] = "T" + (v + 1);
u.ruins.forEach(function (x) { q.avisos.push({ tipo: "extra-elo-invalido", id: w.id, lado: x.lado, elo: x.elo, motivo: x.motivo }); });
w.preds = w.preds.filter(function (x) {
if (c(r, x.i) || c(q.porId, x.i)) return true;
q.avisos.push({ tipo: "extra-elo-invalido", id: w.id, lado: "preds", elo: x.i, motivo: "inexistente" });
return false;
});
w.sucs = w.sucs.filter(function (x) {
if (c(r, x.i)) return true;
q.avisos.push({ tipo: "extra-elo-invalido", id: w.id, lado: "sucs", elo: x.i, motivo: c(q.porId, x.i) ? "sucs-so-etapa" : "inexistente" });
return false;
});
if (w.apos != null && !c(r, w.apos)) { q.avisos.push({ tipo: "extra-apos-invalido", id: w.id, apos: w.apos }); w.apos = null; w.aposInvalido = true; }
q.lista.push(w);
});
return q;
},
itemDisco: function (n) {
var o = { id: n.id, nome: n.nome, dur: n.dur, resp: i.indexOf(n.resp) >= 0 ? n.resp : "construtora" };
if (n.proposta === true && n.resp === "cliente") o.proposta = true;
if (n.apos != null) o.apos = n.apos;
if (n.preds && n.preds.length) o.preds = n.preds.map(l);
if (n.sucs && n.sucs.length) o.sucs = n.sucs.map(l);
if (n.nia) o.nia = n.nia;
if (n.nota) o.nota = n.nota;
return o;
}
};
a.CronoExtras = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
