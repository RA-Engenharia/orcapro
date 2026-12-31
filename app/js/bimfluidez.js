/*RA:2c754b80c9478cbb01389a7b5a97d466:05469e13786c70e82f52cdbd254c2fa1*/
(function (a) {
"use strict";
function b() { this.a = 0x811c9dc5; this.b = 0x9e3779b9; this.n = 0; }
var c = new Float64Array(1), d = new Uint32Array(c.buffer);
b.prototype.num = function (q) {
var r = +q;
if (r !== r) r = -1.2345e-300;
c[0] = r;
this._u(d[0]); this._u(d[1]);
return this;
};
b.prototype._u = function (q) {
this.a = Math.imul(this.a ^ q, 0x01000193) >>> 0;
this.b = (Math.imul(this.b + q, 0x85ebca6b) ^ (this.b >>> 13)) >>> 0;
this.n++;
};
b.prototype.txt = function (q) { q = String(q == null ? "" : q); this.num(q.length); for (var r = 0; r < q.length; r++) this._u(q.charCodeAt(r)); return this; };
b.prototype.valor = function () { return this.n + ":" + this.a.toString(36) + ":" + this.b.toString(36); };
function e(q) {
var r = q.userData || {}, s = r.famLod && r.famLod.length ? r.famLod[0] : q.geometry;
return s ? (s.id != null ? s.id : -2) : -1;
}
function f(q, r) {
var s = r.material;
if (!s) { q.num(-1); return; }
if (s.length != null && typeof s !== "string") { q.num(s.length); for (var t = 0; t < s.length; t++) q.num(s[t] && s[t].id != null ? s[t].id : -1); }
else q.num(s.id != null ? s.id : -1);
}
function g(q, r) {
var s = r && r.matrixWorld && r.matrixWorld.elements;
if (s) { for (var t = 0; t < 16; t++) q.num(s[t]); return; }
var u = r && r.position, v = r && r.quaternion, w = r && r.scale;
q.num(u ? u.x : 0).num(u ? u.y : 0).num(u ? u.z : 0).num(v ? v.x : 0).num(v ? v.y : 0).num(v ? v.z : 0).num(v ? v.w : 1).num(w ? w.x : 1).num(w ? w.y : 1).num(w ? w.z : 1);
}
function h(q, r) {
r = r || {};
var s = new b(), t = !!r.vis;
if (!q) return "vazio";
s.num(q.id != null ? q.id : -1); g(s, q); if (t) s.num(q.visible === false ? 0 : 1);
var u = q.children || [];
s.num(u.length);
for (var v = 0; v < u.length; v++) {
var w = u[v]; if (!w) { s.num(-3); continue; }
s.num(w.id != null ? w.id : -1); g(s, w);
if (t) s.num(w.visible === false ? 0 : 1);
var x = w.children || [];
s.num(x.length);
for (var y = 0; y < x.length; y++) {
var z = x[y]; if (!z) { s.num(-3); continue; }
s.num(z.id != null ? z.id : -1).num(e(z)).num(z.layers && z.layers.mask != null ? z.layers.mask : 1);
var A = z.matrixWorld && z.matrixWorld.elements;
if (A) s.num(A[0]).num(A[2]).num(A[5]).num(A[8]).num(A[10]).num(A[12]).num(A[13]).num(A[14]); else g(s, z);
if (t) { s.num(z.visible === false ? 0 : 1); f(s, z); }
}
}
var B = r.extra || [];
for (var C = 0; C < B.length; C++) { var D = B[C]; if (typeof D === "number") s.num(D); else s.txt(D == null ? "" : (typeof D === "string" ? D : JSON.stringify(D))); }
return s.valor();
}
function i() { this.sig = null; this.val = undefined; this.acertos = 0; this.calculos = 0; }
i.prototype.obter = function (q, r) {
if (q != null && q === this.sig) { this.acertos++; return this.val; }
var s = r(); this.calculos++;
if (q != null) { this.sig = q; this.val = s; } else { this.sig = null; this.val = undefined; }
return s;
};
i.prototype.esquecer = function () { this.sig = null; this.val = undefined; };
function j(q) {
q = q || {};
this.o = q;
this.QUIETO_MS = q.quietoMs > 0 ? q.quietoMs : 2500;
this.PAUSA_MS = q.pausaMs > 0 ? q.pausaMs : 150;
this.tarefas = [];
this.ultEntrada = -1e15;
this._alca = null; this._seq = 0;
this.feitas = 0; this.falhas = 0; this.ultMs = 0;
}
j.prototype.agora = function () { return this.o.agora ? this.o.agora() : Date.now(); };
j.prototype.pedir = function (q, r, s, t) {
q = String(q); s = +s || 0; t = +t > 0 ? +t : 0;
for (var u = 0; u < this.tarefas.length; u++) {
if (this.tarefas[u].id === q) { this.tarefas[u].fn = r; this.tarefas[u].q = t; if (s > this.tarefas[u].prio) this.tarefas[u].prio = s; this._agendar(this._espera()); return false; }
}
this.tarefas.push({ id: q, fn: r, prio: s, ordem: ++this._seq, q: t });
this._agendar(this._espera());
return true;
};
j.prototype.tirar = function (q) { q = String(q); var r = this.tarefas.length; this.tarefas = this.tarefas.filter(function (s) { return s.id !== q; }); return r !== this.tarefas.length; };
j.prototype.limpar = function () { this.tarefas = []; this._cancelar(); };
j.prototype.tem = function (q) { q = String(q); return this.tarefas.some(function (r) { return r.id === q; }); };
j.prototype.entrada = function () { this.ultEntrada = this.agora(); };
j.prototype._espera = function () { var q = this.agora() - this.ultEntrada; return q >= this.QUIETO_MS ? this.PAUSA_MS : (this.QUIETO_MS - q); };
j.prototype._cancelar = function () { if (this._alca != null && this.o.cancelar) { try { this.o.cancelar(this._alca); } catch (q) {} } this._alca = null; };
j.prototype._agendar = function (q) {
if (this._alca != null || !this.tarefas.length || !this.o.agendar) return;
var r = this;
this._alca = this.o.agendar(function () { r._alca = null; r.passo(); }, Math.max(0, q));
};
j.prototype.passo = function () {
if (!this.tarefas.length) return null;
var q = this.agora() - this.ultEntrada;
var r = false; try { r = !!(this.o.ocupado && this.o.ocupado()); } catch (y) { r = false; }
if (q < this.QUIETO_MS || r) { this._agendar(r ? this.QUIETO_MS : this.QUIETO_MS - q); return null; }
this.tarefas.sort(function (y, z) { return (z.prio - y.prio) || (y.ordem - z.ordem); });
var s = -1, t = Infinity;
for (var u = 0; u < this.tarefas.length; u++) { var v = this.tarefas[u].q || 0; if (q >= v) { s = u; break; } if (v - q < t) t = v - q; }
if (s < 0) { this._agendar(t); return null; }
var w = this.tarefas.splice(s, 1)[0], x = this.agora();
try { w.fn(); this.feitas++; } catch (y) { this.falhas++; try { if (this.o.log) this.o.log("tarefa de segundo plano falhou: " + w.id, y); } catch (z) {} }
this.ultMs = this.agora() - x;
this._agendar(this.PAUSA_MS);
return w.id;
};
function k(q) { this.n = q > 0 ? q : 40; this.l = []; }
k.prototype.anotar = function (q, r, s, t) {
if (!(s >= 0)) return;
var u = { de: String(q || ""), para: String(r || ""), ms: Math.round(s) };
if (t && t.montar >= 0) u.montar = Math.round(t.montar);
if (t && t.tipo) u.tipo = String(t.tipo);
if (t && t.trab >= 0) u.trab = Math.round(t.trab);
this.l.push(u); if (this.l.length > this.n) this.l.shift();
};
k.prototype.medir = function (q, r, s) {
var t = this, u = s.doc || null, v = s.agora(), w = !!(u && u.hidden), x;
if (s.passo) s.passo(function () { x = s.agora() - v; });
var y = function () { if (u.hidden) w = true; };
if (u && u.addEventListener) u.addEventListener("visibilitychange", y);
s.raf(function () { s.raf(function () {
var z = s.agora() - v, A = "";
if (u && u.removeEventListener) u.removeEventListener("visibilitychange", y);
if (w) { t.fora = (t.fora || 0) + 1; return; }
try { A = s.tipo ? s.tipo() : l(r); } catch (B) { A = l(r); }
t.anotar(q, r, z, { montar: s.montar, tipo: A, trab: x });
}); });
};
function l(q) {
var r = String(q || ""), s = /^(d2[a-z])-/.exec(r);
return r === "3d" ? "3d" : s ? s[1] : /^fl-/.test(r) ? "folha" : "outra";
}
function m(q) { if (!q.length) return null; q = q.slice().sort(function (r, s) { return r - s; }); return q[Math.floor(q.length / 2)]; }
k.prototype.resumo = function () {
if (!this.l.length) return this.fora ? { n: 0, fora: this.fora } : null;
var q = this.l.map(function (x) { return x.ms; }).sort(function (x, y) { return x - y; });
var r = this.l[this.l.length - 1], s = [], t = [], u = [], v = {}, w = {};
this.l.forEach(function (x) {
if (x.montar >= 0) { t.push(x.ms + x.montar); return; }
var y = x.tipo || l(x.para);
if (x.trab >= 0) u.push(x.trab);
s.push(x.ms); (v[y] = v[y] || []).push(x.ms);
});
Object.keys(v).forEach(function (x) { w[x] = [v[x].length, m(v[x])]; });
return { n: q.length, mediana: q[Math.floor(q.length / 2)], maior: q[q.length - 1], ultimo: r.ms, ultimoPara: r.para,
nVolta: s.length, medVolta: m(s), medTrab: m(u), nAbre: t.length, medAbre: m(t), tipos: w, fora: this.fora || 0 };
};
function n(q, r) {
r = r || 0;
if (q == null || typeof q !== "object" || r > 40) return q;
if (Array.isArray(q)) { var s = new Array(q.length); for (var t = 0; t < q.length; t++) s[t] = n(q[t], r + 1); return s; }
if (q.buffer && q.BYTES_PER_ELEMENT) return q.slice();
var u = {}; for (var v in q) if (Object.prototype.hasOwnProperty.call(q, v)) u[v] = n(q[v], r + 1);
return u;
}
function o(q, r) {
r = r > 0 ? r : 0.003;
var s = q ? q.length : 0, t = [], u = [];
if (!s) return { linhas: t, origem: u };
var v = r / 4, w = [], x = {}, y = [], z = {}, A = [];
function B(U, V) {
var W = Math.round(U / v) + "," + Math.round(V / v), X = x[W];
if (X == null) { X = x[W] = w.length; w.push([U, V]); y.push([]); }
return X;
}
for (var C = 0; C < s; C++) {
var D = q[C]; if (!D || !(isFinite(D[0]) && isFinite(D[1]) && isFinite(D[2]) && isFinite(D[3]))) continue;
var E = B(D[0], D[1]), F = B(D[2], D[3]); if (E === F) continue;
var G = E < F ? E + "|" + F : F + "|" + E; if (z[G]) continue; z[G] = 1;
var H = A.length; A.push({ a: E, b: F, src: C, usado: false });
y[E].push(H); y[F].push(H);
}
var I = [];
function J(U, V) {
var W = [U], X = [], Y = U, Z = V;
while (Z != null && !A[Z].usado) {
A[Z].usado = true; X.push(A[Z].src);
Y = A[Z].a === Y ? A[Z].b : A[Z].a; W.push(Y);
if (y[Y].length !== 2) break;
var _ = null; for (var $ = 0; $ < 2; $++) if (!A[y[Y][$]].usado) _ = y[Y][$];
Z = _;
}
I.push({ p: W, f: X });
}
for (var K = 0; K < w.length; K++) if (y[K].length !== 2) for (var L = 0; L < y[K].length; L++) if (!A[y[K][L]].usado) J(K, y[K][L]);
for (var M = 0; M < A.length; M++) if (!A[M].usado) J(A[M].a, M);
function N(U, V, W) {
var X = W[0] - V[0], Y = W[1] - V[1], Z = X * X + Y * Y, _ = Z > 0 ? ((U[0] - V[0]) * X + (U[1] - V[1]) * Y) / Z : 0;
_ = _ < 0 ? 0 : (_ > 1 ? 1 : _); var $ = V[0] + _ * X - U[0], aa = V[1] + _ * Y - U[1];
return Math.sqrt($ * $ + aa * aa);
}
var O = [];
I.forEach(function (U) {
var V = U.p, W = V.length, X = new Array(W), Y = [[0, W - 1]];
X[0] = X[W - 1] = true;
if (V[0] === V[W - 1] && W > 3) { X[Math.floor(W / 2)] = true; Y = [[0, Math.floor(W / 2)], [Math.floor(W / 2), W - 1]]; }
while (Y.length) {
var Z = Y.pop(), _ = Z[0], $ = Z[1], aa = -1, ba = -1;
for (var ca = _ + 1; ca < $; ca++) { var da = N(w[V[ca]], w[V[_]], w[V[$]]); if (da > aa) { aa = da; ba = ca; } }
if (aa > r) { X[ba] = true; Y.push([_, ba], [ba, $]); }
}
var ea = 0;
for (var fa = 1; fa < W; fa++) if (X[fa]) {
var ga = w[V[ea]], ha = w[V[fa]];
O.push({ l: [ga[0], ga[1], ha[0], ha[1]], src: U.f[ea] != null ? U.f[ea] : U.f[0], len: Math.sqrt((ha[0] - ga[0]) * (ha[0] - ga[0]) + (ha[1] - ga[1]) * (ha[1] - ga[1])) });
ea = fa;
}
});
O.sort(function (U, V) { return V.len - U.len; });
var P = r * 2, Q = {};
function R(U, V) {
var W = Math.floor(U / P), X = Math.floor(V / P);
for (var Y = W - 1; Y <= W + 1; Y++) for (var Z = X - 1; Z <= X + 1; Z++) {
var _ = Q[Y + "," + Z]; if (!_) continue;
for (var $ = 0; $ < _.length; $++) { var aa = _[$]; if (N([U, V], [aa[0], aa[1]], [aa[2], aa[3]]) <= r) return true; }
}
return false;
}
function S(U) {
var V = Math.sqrt((U[2] - U[0]) * (U[2] - U[0]) + (U[3] - U[1]) * (U[3] - U[1])), W = Math.max(1, Math.ceil(V / P)), X = {};
for (var Y = 0; Y <= W; Y++) {
var Z = U[0] + (U[2] - U[0]) * Y / W, _ = U[1] + (U[3] - U[1]) * Y / W, $ = Math.floor(Z / P) + "," + Math.floor(_ / P);
if (X[$]) continue; X[$] = 1; (Q[$] = Q[$] || []).push(U);
}
}
var T = 0.05;
O.forEach(function (U) {
var V = U.l;
if (U.len > T) { t.push(V); u.push(U.src); return; }
var W = Math.max(2, Math.ceil(U.len / r)), X = true;
for (var Y = 0; Y <= W && X; Y++) X = R(V[0] + (V[2] - V[0]) * Y / W, V[1] + (V[3] - V[1]) * Y / W);
if (X) return;
S(V); t.push(V); u.push(U.src);
});
if (t.length > s) return { linhas: q.slice(), origem: q.map(function (U, V) { return V; }) };
return { linhas: t, origem: u };
}
var p = { Hash: b, assinaturaCena: h, Memo: i, Fila: j, Tempos: k, tipoVista: l, copia: n, simplificarTracos: o };
a.BimFluidez = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
