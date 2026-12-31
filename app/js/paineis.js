/*RA:9c7899f627323ee63732eed5ac5cd27e:a0560aef9d51932f022a36de593dc477*/
(function (a) {
"use strict";
var b = "orcapro:tela:paineis:v1";
var c = { gxAltura: 1, gxNomes: 1, hxAltura: 1, fxAltura: 1, idxLargura: 1 };
function d(l, m) { return !!l && Object.prototype.hasOwnProperty.call(l, m); }
function e(l) { return !!l && typeof l === "object" && Object.prototype.toString.call(l) !== "[object Array]"; }
function f(l) {
var m;
if (typeof l === "number") m = l;
else if (typeof l === "string" && /^\s*\d+(\.\d+)?\s*$/.test(l)) m = Number(l);
else return null;
return (isFinite(m) && m > 0) ? m : null;
}
function g(l) { var m = Number(l); return (l !== null && l !== "" && isFinite(m) && m > 0) ? m : null; }
function h(l, m) { var n = Number(l); return (l !== null && l !== "" && l !== undefined && isFinite(n) && n >= 0) ? n : m; }
function i(l, m, n) { return Math.max(m, Math.min(n, l)); }
function j(l) {
return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/\x22/g, "&quot;").replace(/\x27/g, "&#39;");
}
var k = {
CHAVE: b,
ROWH: 24,
BARRA: 14,
CABECALHO: 38,
GX_MIN: 120,
GX_TETO: 4000,
NOMES_MIN: 96,
NOMES_TETO: 600,
NOMES_FRACAO: 0.55,
NOMES_LARGURA_MIN: 560,
HX: [100, 420],
FX: [160, 4000],
IDX: [180, 420],
PASSO_PX: 4,
hashUsuario: function (l, m) {
var n = String(l == null ? "" : l) + "|" + String(m == null ? "" : m).replace(/^\s+|\s+$/g, "").toLowerCase();
var o = 5381, p;
for (p = 0; p < n.length; p++) o = ((o << 5) + o + n.charCodeAt(p)) | 0;
return "u" + (o >>> 0).toString(16);
},
_lerTudo: function (l) {
var m = null, n = null;
try { m = l && typeof l.getItem === "function" ? l.getItem(b) : null; } catch (o) { return { erro: true }; }
if (m == null || m === "") return null;
try { n = JSON.parse(m); } catch (o) { return { corrompido: true }; }
if (!e(n)) return { corrompido: true };
if (n.v !== 1) return { outraVersao: true };
if (!e(n.u)) return { corrompido: true };
return { dado: n };
},
ler: function (l, m) {
var n = {};
if (typeof m !== "string" || !/^u[0-9a-f]{1,8}$/.test(m)) return n;
var o = this._lerTudo(l);
if (!o || !o.dado || !d(o.dado.u, m) || !e(o.dado.u[m])) return n;
var p = o.dado.u[m], q;
for (q in c) {
if (d(c, q) && d(p, q)) { var r = f(p[q]); if (r !== null) n[q] = r; }
}
if (d(p, "gxColunas") && typeof p.gxColunas === "boolean") n.gxColunas = p.gxColunas;
return n;
},
gravar: function (l, m, n, o) {
if (typeof m !== "string" || !/^u[0-9a-f]{1,8}$/.test(m)) return false;
var p = n === "gxColunas";
if (!p && !d(c, n)) return false;
var q = null;
if (o !== null) {
if (p) { if (typeof o !== "boolean") return false; q = o; }
else { q = f(o); if (q === null) return false; }
}
var r = this._lerTudo(l);
if (r && (r.erro || r.outraVersao)) return false;
var s = (r && r.dado) ? r.dado : { v: 1, u: {} };
var t = (d(s.u, m) && e(s.u[m])) ? s.u[m] : {};
if (q === null) delete t[n]; else t[n] = q;
var u = true, v;
for (v in t) { if (d(t, v)) { u = false; break; } }
if (u) delete s.u[m]; else s.u[m] = t;
var w = true;
for (v in s.u) { if (d(s.u, v)) { w = false; break; } }
try {
if (w) l.removeItem(b);
else l.setItem(b, JSON.stringify(s));
return true;
} catch (x) { return false; }
},
faixa: function (l, m) {
m = m || {};
if (l === "gxAltura") {
var n = g(m.rowH) || this.ROWH, o = h(m.barra, this.BARRA), p = h(m.cabecalho, this.CABECALHO);
var q = o + Math.ceil((this.GX_MIN - o) / n) * n;
var r = o + Math.floor((this.GX_TETO - o) / n) * n;
var s = g(m.linhas);
if (s !== null) {
var t = Math.round(s) * n + o;
if (t < q) return null;
r = Math.min(r, t);
}
var u = g(m.janelaAltura);
if (u !== null) {
var v = o + Math.floor((u - p - o) / n) * n;
r = Math.min(r, v);
}
return { min: q, max: Math.max(q, r) };
}
if (l === "gxNomes") {
var w = g(m.larguraWidget);
if (w === null || w < this.NOMES_LARGURA_MIN) return null;
var x = Math.min(this.NOMES_TETO, Math.round(this.NOMES_FRACAO * w) - h(m.gradeW, 0));
return { min: this.NOMES_MIN, max: Math.max(this.NOMES_MIN, x) };
}
if (l === "hxAltura") return { min: this.HX[0], max: this.HX[1] };
if (l === "fxAltura") {
var y = g(m.natural);
return { min: this.FX[0], max: y === null ? this.FX[1] : Math.max(this.FX[0], Math.min(this.FX[1], Math.round(y))) };
}
if (l === "idxLargura") return { min: this.IDX[0], max: this.IDX[1] };
return null;
},
limitar: function (l, m, n) {
var o = f(m);
if (o === null) return null;
var p = this.faixa(l, n);
if (!p) return null;
if (l === "gxAltura") {
var q = g(n && n.rowH) || this.ROWH, r = h(n && n.barra, this.BARRA);
o = r + Math.round((o - r) / q) * q;
} else {
o = Math.round(o);
}
return i(o, p.min, p.max);
},
passoTeclado: function (l, m, n, o) {
if (m === "Enter") return null;
var p = this.faixa(l, o);
var q = f(n);
if (!p) return q;
var r = l === "gxAltura" ? (g(o && o.rowH) || this.ROWH) : this.PASSO_PX;
var s = q !== null ? q : p.min, t = s;
if (m === "ArrowDown" || m === "ArrowRight") t = s + r;
else if (m === "ArrowUp" || m === "ArrowLeft") t = s - r;
else if (m === "Home") t = p.min;
else if (m === "End") t = p.max;
var u = this.limitar(l, Math.max(1, t), o);
return u === null ? q : u;
},
alcaHtml: function (l, m, n, o, p, q) {
if (!d(c, l)) return "";
var r = (m === "vertical" || m === "v") ? "vertical" : "horizontal";
function s(t, u) { var v = Number(u); return (u !== null && u !== "" && u !== undefined && isFinite(v)) ? ' ' + t + '="' + Math.round(v) + '"' : ""; }
return '<div class="pn-alca pn-alca-' + (r === "vertical" ? "v" : "h") + '" role="separator" tabindex="0" aria-orientation="' + r + '"' +
s("aria-valuenow", o) + s("aria-valuemin", p) + s("aria-valuemax", q) +
' aria-label="' + j(n) + '" data-pn-alca="' + j(l) + '" title="' +
j("Arraste para mudar: " + String(n == null ? "" : n) + " · duplo clique volta ao padrão") + '"></div>';
},
alturaPreencher: function (l) {
l = l || {};
var m = g(l.janelaAltura);
if (m === null) return null;
var n = g(l.rowH) || this.ROWH, o = h(l.barra, this.BARRA);
var p = m - h(l.topoCorpo, 0) - h(l.legenda, 0);
var q = o + Math.ceil((this.GX_MIN - o) / n) * n;
var r = o + Math.floor((p - o) / n) * n;
var s = g(l.linhas);
if (s !== null) {
var t = Math.round(s) * n + o;
if (t < q) return null;
r = Math.min(r, t);
}
return Math.max(q, r);
},
opcoesGantt: function (l, m) {
l = e(l) ? l : {};
m = m || {};
var n = m.alcas === true, o = e(m.janela) ? m.janela : null;
var p = g(m.janelaLargura);
return {
alcas: n,
alcaNomes: n && (p === null || p >= 820),
colunas: m.grade === true && l.gxColunas !== false,
modo: o ? "preencher" : (m.tela === true ? "tela" : "px"),
painel: (o && typeof o.painel === "string") ? o.painel : "",
janelaAltura: g(m.janelaAltura),
labelPref: n ? f(l.gxNomes) : null,
alturaPref: n ? f(l.gxAltura) : null,
hxAltura: n ? f(l.hxAltura) : null,
fxAltura: n ? f(l.fxAltura) : null
};
}
};
a.Paineis = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
