/*RA:fb72801f7a5092717571cd4df40eb530:e589b4460b6a78cd2eb855875ac0fda0*/
(function (a) {
"use strict";
var b = {
hhmmParaMin: function (c) {
var d = /^(\d{1,2}):(\d{2})$/.exec(String(c || "").trim());
if (!d) return null;
var e = Number(d[1]), f = Number(d[2]);
if (e < 0 || e > 23 || f < 0 || f > 59) return null;
return e * 60 + f;
},
minParaHhmm: function (c) {
var d = Math.round(Number(c) || 0);
while (d < 0) d += 1440;
d = d % 1440;
var e = Math.floor(d / 60), f = d % 60;
return (e < 10 ? "0" : "") + e + ":" + (f < 10 ? "0" : "") + f;
},
minParaHhmmExtenso: function (c) {
var d = Math.round(Number(c) || 0);
if (d < 0) d = 0;
var e = Math.floor(d / 60), f = d % 60;
return (e < 10 ? "0" : "") + e + ":" + (f < 10 ? "0" : "") + f;
},
horasParaMin: function (c) {
if (c == null || c === "") return 0;
if (typeof c === "number") return isFinite(c) ? Math.round(c * 60) : 0;
var d = String(c).trim().replace(",", ".");
var e = /^(\d{1,2}):([0-5]\d)$/.exec(d);
if (e) return Number(e[1]) * 60 + Number(e[2]);
var f = parseFloat(d);
return isFinite(f) && f > 0 ? Math.round(f * 60) : 0;
},
semente: function (c) {
var d = String(c == null ? "" : c), e = 5381;
for (var f = 0; f < d.length; f++) {
e = ((e * 33) ^ d.charCodeAt(f)) >>> 0;
}
return e >>> 0;
},
_desvio: function (c, d, e, f) {
var g = (c + d * 2654435761) >>> 0;
g = (g ^ (g >>> 13)) >>> 0;
g = (g * 1274126177) >>> 0;
g = (g ^ (g >>> 16)) >>> 0;
var h = (f - e + 1);
return e + (g % h);
},
batidas: function (c, d, e, f) {
var g = c || {}, h = f || {};
var i = this.hhmmParaMin(g.entrada), j = this.hhmmParaMin(g.almoco);
var k = this.hhmmParaMin(g.retorno), l = this.hhmmParaMin(g.saida);
if (i == null || j == null || k == null || l == null) return {
entrada: g.entrada || "", almoco: g.almoco || "", retorno: g.retorno || "", saida: g.saida || ""
};
var m = Math.max(0, Math.round(Number(h.extraMin) || 0));
if (h.variar !== true) {
return {
entrada: g.entrada, almoco: g.almoco, retorno: g.retorno,
saida: m ? this.minParaHhmmExtenso(l + m) : g.saida,
extraMin: m
};
}
var n = Math.max(1, Math.min(15, Math.round(Number(h.amplitude) || 7)));
var o = this.semente(String(d || "") + "|" + String(e || ""));
var p = this._desvio(o, 1, -n, Math.ceil(n / 2));
var q = i + p;
var r = this._desvio(o, 2, -n, n);
var s = j + r;
var t = k - j;
var u = Math.max(60, t);
var v = this._desvio(o, 3, 0, n);
var w = s + Math.max(u, t + v);
var x = (j - i) + (l - k);
var y = this._desvio(o, 4, -Math.ceil(n / 2), Math.ceil(n / 2));
var z = (s - q);
var A = w + (x - z) + y;
if (s <= q) s = q + 1;
if (w < s + u) w = s + u;
if (A <= w) A = w + 1;
A += m;
return {
entrada: this.minParaHhmm(q),
almoco: this.minParaHhmm(s),
retorno: this.minParaHhmm(w),
saida: this.minParaHhmmExtenso(A),
extraMin: m
};
},
batidasExtraAvulsa: function (c, d, e, f, g) {
var h = c || {}, i = g || {};
var j = Math.max(0, Math.round(Number(f) || 0));
if (!j) return null;
var k = this.hhmmParaMin(h.entrada);
if (k == null) k = 7 * 60;
var l = k;
if (i.variar === true) {
var m = this.semente(String(d || "") + "|" + String(e || "") + "|extra");
var n = Math.max(1, Math.min(15, Math.round(Number(i.amplitude) || 7)));
l = k + this._desvio(m, 1, -n, Math.ceil(n / 2));
}
if (j <= 360) {
return {
entrada: this.minParaHhmm(l), almoco: "", retorno: "",
saida: this.minParaHhmmExtenso(l + j), extraMin: j, avulsa: true
};
}
var o = Math.round(j / 2);
var p = l + o;
var q = p + 60;
return {
entrada: this.minParaHhmm(l),
almoco: this.minParaHhmm(p),
retorno: this.minParaHhmm(q),
saida: this.minParaHhmmExtenso(q + (j - o)),
extraMin: j, avulsa: true
};
},
minutosTrabalhados: function (c) {
var d = this.hhmmParaMin(c.entrada), e = this.hhmmParaMin(c.almoco);
var f = this.hhmmParaMin(c.retorno), g = this.hhmmParaMin(c.saida);
if (d == null || e == null || f == null || g == null) return 0;
return (e - d) + (g - f);
},
idBatida: function (c, d) {
var e = String(c == null ? "" : c);
var f = String(d == null ? "" : d).split("-").join("");
if (!e || f.length !== 8) return "";
return "bat_" + e + "_" + f;
},
indexarBatidas: function (c, d, e) {
var f = Object.create(null);
var g = (c && c.length) ? c : [];
var h = String(d == null ? "" : d);
var i = String(e == null ? "" : e);
for (var j = 0; j < g.length; j++) {
var k = g[j];
if (!k || String(k.colaboradorId) !== h) continue;
var l = String(k.data || "");
if (l.slice(0, 7) !== i) continue;
f[l] = k;
}
return f;
},
conferirBatida: function (c) {
var d = c || {}, e = [], f = [];
var g = [d.entrada, d.almoco, d.retorno, d.saida];
var h = 0, i = false, j, k;
for (j = 0; j < 4; j++) {
k = String(g[j] == null ? "" : g[j]).trim();
if (!k) continue;
h++;
if (this.hhmmParaMin(k) === null) i = true;
}
if (!h) return { vazia: true, completa: false, bloqueia: false, codigos: [], avisos: [] };
if (i) {
return {
vazia: false, completa: false, bloqueia: true, codigos: ["ILEGIVEL"],
avisos: ["Há horário que não está em HH:MM."]
};
}
var l = this.hhmmParaMin(d.entrada), m = this.hhmmParaMin(d.almoco);
var n = this.hhmmParaMin(d.retorno), o = this.hhmmParaMin(d.saida);
var p = (m !== null && n !== null);
var q = ((m === null) !== (n === null));
var r = (l !== null && o !== null && !q);
if (q) {
e.push("INCOMPLETA");
f.push("Saída e retorno do almoço andam juntos: informe os dois ou nenhum.");
} else if (!r) {
e.push("INCOMPLETA");
f.push("Falta entrada ou saída — o dia não fecha.");
}
if (r) {
var s = p ? [l, m, n, o] : [l, o];
for (j = 1; j < s.length; j++) {
if (s[j] <= s[j - 1]) {
e.push("FORA_DE_ORDEM");
f.push("Os horários não estão em ordem crescente.");
break;
}
}
if (p && e.indexOf("FORA_DE_ORDEM") < 0 && (n - m) < 60) {
e.push("INTERVALO_CURTO");
f.push("Intervalo de " + (n - m) + " min — abaixo da 1 hora do art. 71 da CLT.");
}
}
return {
vazia: false, completa: r, bloqueia: false,
codigos: e, avisos: f
};
},
minutosDaBatida: function (c) {
var d = c || {}, e = this.conferirBatida(d);
if (e.vazia || !e.completa || e.bloqueia) return null;
if (e.codigos.indexOf("FORA_DE_ORDEM") >= 0) return null;
var f = this.hhmmParaMin(d.entrada), g = this.hhmmParaMin(d.saida);
var h = this.hhmmParaMin(d.almoco), i = this.hhmmParaMin(d.retorno);
if (h === null || i === null) return g - f;
return (h - f) + (g - i);
},
extraDaBatida: function (c, d) {
var e = this.minutosDaBatida(c);
if (e === null) return null;
var f = this.minutosTrabalhados(d || {});
if (!f) return null;
return e - f;
},
batidaParaLinha: function (c) {
var d = c || {};
var e = String(d.entrada || "").trim(), f = String(d.almoco || "").trim();
var g = String(d.retorno || "").trim(), h = String(d.saida || "").trim();
if (!e && !h) return null;
return { entrada: e, almoco: f, retorno: g, saida: h, obs: String(d.obs || ""), real: true };
}
};
if (a) a.Ponto = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
