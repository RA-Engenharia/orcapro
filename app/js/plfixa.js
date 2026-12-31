/*RA:e125a4a3ff43f77c100db3503dfa4a0b:5a27645feeac49dc75ad57b85c084494*/
(function (a) {
"use strict";
var b = 8;
var c = 350;
var d = 300;
var e = 0.35;
var f = {
nMax: function (g) { return Math.max(0, Math.min(g.altCab, g.folga)); },
distribuir: function (g) {
var h = Number(g.delta) || 0, i = g.n, j = g.top;
if (h > 0) {
var k = Math.min(h, Math.max(0, g.nMax - i));
i += k;
j = Math.min(j + (h - k), Math.max(0, g.folga - i));
} else if (h < 0) {
if (j > 0) j = Math.max(0, j + h);
else i = Math.max(0, i + h);
}
return { n: i, top: j };
},
segurarNoTopo: function (g) {
return g.delta < 0 && g.top <= 1 && g.n > 0 && !!g.vinhaDaTabela && (g.agora - g.ultima) < c;
},
deltaPx: function (g, h, i) {
var j = Number(g) || 0;
if (h === 1) return j * 40;
if (h === 2) return j * (Number(i) || 600);
return j;
},
_estado: null,
_orcId: null,
_esquecerPos: false,
_n: 0,
_med: null,
_resto: 0,
_raf: 0,
_ultima: 0,
_vinha: false,
esquecerPosicao: function () { this._esquecerPos = true; },
_caixa: function (g) { return g && g.querySelector ? g.querySelector("#aba-conteudo .pl-tabela") : null; },
_ativo: function (g) {
return g.classList.contains("pl-fixa") && a.getComputedStyle(g).display === "flex";
},
antes: function (g) {
if (!g || !g.classList) return;
var h = this._caixa(g);
if (this._esquecerPos) { this._esquecerPos = false; this._estado = null; }
else if (h && g.classList.contains("pl-fixa")) {
this._estado = { orcId: this._orcId, top: h.scrollTop, left: h.scrollLeft, n: this._n };
}
this._n = 0; this._resto = 0; this._vinha = false; this._med = null; this._med1Aplicado = 0;
g.classList.remove("pl-fixa");
g.classList.remove("pl-cab-rec");
},
depois: function (g, h) {
var i = this._caixa(g);
if (!i) return;
this._ligar(g);
g.classList.add("pl-fixa");
this._orcId = h;
this._porBotao(g);
this._restaurar(g, i, h);
},
reavaliar: function (g) {
var h = this._caixa(g);
if (h) this._ajustar(g, h, this._n);
},
_restaurar: function (g, h, i) {
var j = this._estado;
if (!j || j.orcId !== i) j = null;
this._estado = null;
this._ajustar(g, h, j ? j.n : 0);
if (j) {
this._ultima = Date.now();
h.scrollLeft = j.left;
h.scrollTop = j.top;
}
},
_ajustar: function (g, h, i) {
if (!this._ativo(g)) { this._aplicarN(g, 0); return; }
this._medirBarra(g);
this._medir(g);
this._aplicarN(g, Math.min(i, this.nMax({ altCab: this._altCab(), folga: this._folga(h) })));
this._medirFolgas(h);
},
_altCab: function () { var g = this._med; return g ? g.n1Max + g.n2Max : 0; },
_folga: function (g) {
var h = g.querySelector("table");
var i = g.scrollHeight > g.clientHeight || !h ? g.scrollHeight : h.offsetHeight;
return i - g.clientHeight + this._n;
},
_medirFolgas: function (g) {
var h = g.querySelector("thead"), i = g.querySelector("tfoot");
if (!h || !i) return;
g.style.scrollPaddingTop = (h.offsetHeight + 6) + "px";
g.style.scrollPaddingBottom = (i.offsetHeight + 6) + "px";
},
_medirBarra: function (g) {
var h = a.document && a.document.getElementById("topbar");
var i = 0;
if (h) {
var j = h.getBoundingClientRect().bottom;
for (var k = 0; k < h.children.length; k++) {
i = Math.max(i, Math.round(h.children[k].getBoundingClientRect().bottom - j));
}
}
this._invade = i;
g.style.setProperty("--pl-invade", i + "px");
},
_medir: function (g) {
this._med = null;
var h = g.querySelector(":scope > .tabs");
if (!h) return;
var i = [], j = g.firstElementChild;
for (; j && j !== h; j = j.nextElementSibling) { if (j.offsetHeight > 0) i.push(j); }
var k = parseFloat(a.getComputedStyle(g).paddingTop) || 0;
var l = g.getBoundingClientRect().top + g.clientTop + k;
var m = this._med1Aplicado || 0;
var n = h.getBoundingClientRect().top - l + m;
var o = Math.max(0, k - 10 - (this._invade || 0));
var p = g.querySelector("#aba-conteudo > .faixa-ajustes");
var q = p && p.nextElementSibling;
this._med = {
grupo: i,
n1Max: i.length ? Math.max(0, n + o) : 0,
faixa: p,
n2Max: p && q ? Math.max(0, q.getBoundingClientRect().top - p.getBoundingClientRect().top) : 0
};
},
_empurra: function (g, h) {
if (!g) return;
if (h > 0) {
if (g._plBase === undefined) g._plBase = parseFloat(a.getComputedStyle(g).marginTop) || 0;
g.style.setProperty("--pl-m", (g._plBase - h) + "px");
g.classList.add("pl-mv");
} else {
g.classList.remove("pl-mv");
}
},
_aplicarN: function (g, h) {
var i = this._med;
this._n = h > 0 ? h : 0;
g.classList.toggle("pl-cab-rec", this._n > 0);
if (!i) { this._med1Aplicado = 0; return; }
var j = Math.min(this._n, i.n1Max), k = Math.max(0, this._n - j);
this._med1Aplicado = j;
this._empurra(i.grupo[0], j);
this._empurra(i.faixa, k);
var l = i.n1Max > 0 && j >= i.n1Max;
for (var m = 0; m < i.grupo.length; m++) i.grupo[m].classList.toggle("pl-some", l);
if (i.faixa) i.faixa.classList.toggle("pl-some", i.n2Max > 0 && k >= i.n2Max);
},
_porBotao: function (g) {
var h = g.querySelector("#aba-conteudo .col-menu");
var i = h && h.parentNode;
if (!i || i.querySelector(".pl-resumo-btn")) return;
var j = this;
var k = a.document.createElement("button");
k.type = "button";
k.className = "btn sm ghost pl-resumo-btn";
k.textContent = "Mostrar resumo";
k.title = "Mostra de novo o título, os indicadores e os botões do orçamento";
k.addEventListener("click", function () { j._resto = 0; j._aplicarN(g, 0); });
i.insertBefore(k, i.firstChild);
},
_tique: function (g) {
var h = this;
if (h._raf) return;
var i = function () {
h._raf = 0;
var j = h._caixa(g);
if (!j || !h._resto || !h._ativo(g)) { h._resto = 0; return; }
var k = h._resto, l = Math.abs(k) < 4 ? k : k * e;
h._resto = k - l;
var m = j.scrollTop, n = h._folga(j);
var o = h.distribuir({ delta: l, n: h._n, nMax: h.nMax({ altCab: h._altCab(), folga: n }), top: m, folga: n });
if (o.n !== h._n) h._aplicarN(g, o.n);
if (o.top !== m) j.scrollTop = o.top;
if (l < 0 && m > 0 && o.top <= 0) { h._resto = 0; h._vinha = true; h._ultima = Date.now(); }
if (h._resto) h._raf = a.requestAnimationFrame(i);
};
h._raf = a.requestAnimationFrame(i);
},
_ligar: function (g) {
if (g._plFixaLigado) return;
g._plFixaLigado = true;
var h = this;
var i = false;
a.addEventListener("resize", function () {
if (i) return;
i = true;
a.requestAnimationFrame(function () { i = false; h.reavaliar(g); });
});
g.addEventListener("scroll", function (j) {
var k = j.target;
if (!k || !k.classList || !k.classList.contains("pl-tabela") || !h._ativo(g)) return;
if (h._raf || k.scrollTop <= b || Date.now() - h._ultima < d) return;
var l = h.nMax({ altCab: h._altCab(), folga: h._folga(k) }) - h._n;
if (l > 0) { h._resto = l; h._tique(g); }
}, true);
g.addEventListener("focusin", function (j) {
var k = h._med;
if (!k || !h._n) return;
var l = k.faixa && k.faixa.contains(j.target);
for (var m = 0; !l && m < k.grupo.length; m++) l = k.grupo[m].contains(j.target);
if (l) { h._resto = 0; h._aplicarN(g, 0); }
});
g.addEventListener("wheel", function (j) {
if (j.ctrlKey || !h._ativo(g)) return;
var k = h._caixa(g);
if (!k) return;
var l = k.contains(j.target);
if (!l) {
for (var m = j.target; m && m !== g; m = m.parentNode) {
if (m.nodeType === 1 && m.scrollHeight > m.clientHeight + 1 && /auto|scroll/.test(a.getComputedStyle(m).overflowY)) return;
}
}
var n = h.deltaPx(j.deltaY, j.deltaMode, k.clientHeight);
var o = h.deltaPx(j.deltaX, j.deltaMode, k.clientWidth);
var p = Date.now(), q = h._ultima;
h._ultima = p;
if (l && Math.abs(o) > Math.abs(n)) return;
if (!l && o) { k.scrollLeft += o; j.preventDefault(); }
if (!n) return;
var r = k.scrollTop, s = h._n, t = n < 0;
var u = h.nMax({ altCab: h._altCab(), folga: h._folga(k) });
if (t ? r > 1 : true) h._vinha = t;
var v = t ? (r <= 1 && s > 0) : (s < u);
if (l && !v && !h._resto) return;
j.preventDefault();
if (t && v) {
if (h.segurarNoTopo({ delta: n, top: r, n: s, vinhaDaTabela: h._vinha, agora: p, ultima: q })) return;
h._vinha = false;
}
if (h._resto && (h._resto < 0) !== t) h._resto = 0;
h._resto += n;
h._tique(g);
}, { passive: false });
}
};
a.PlFixa = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : this);
