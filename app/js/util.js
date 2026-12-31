/*RA:126462b8bce2aef37b9e318835b6d860:6d4b7ae476304cbe4615cfb184eb8ada*/
(function (a) {
"use strict";
var b = {};
b.parseNum = function (k) {
if (typeof k === "number") return isFinite(k) ? k : 0;
if (k == null) return 0;
var l = String(k).trim();
if (!l) return 0;
l = l.replace(/[^0-9.,\-]/g, "");
if (!l) return 0;
var m = l.indexOf(",") > -1, n = l.indexOf(".") > -1;
if (m && n) {
if (l.lastIndexOf(",") > l.lastIndexOf(".")) l = l.replace(/\./g, "").replace(",", ".");
else l = l.replace(/,/g, "");
} else if (m) {
l = (l.match(/,/g) || []).length > 1 ? l.replace(/,/g, "") : l.replace(",", ".");
} else if (n && (l.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(l)) l = l.replace(/\./g, "");
else {
var o = l.lastIndexOf(".");
l = l.slice(0, o).replace(/\./g, "") + "." + l.slice(o + 1);
}
} else if (n && /^-?\d{1,3}(\.\d{3})+$/.test(l) && !/^-?0\./.test(l)) {
l = l.replace(/\./g, "");
}
var p = parseFloat(l);
return isFinite(p) ? p : 0;
};
b.sha256hex = function (k) {
function l(N, O) { return (N >>> O) | (N << (32 - O)); }
var m = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
var n = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
var o, p, q = [];
k = unescape(encodeURIComponent(String(k)));
for (o = 0; o < k.length; o++) q.push(k.charCodeAt(o) & 0xff);
var r = q.length * 8;
q.push(0x80);
while (q.length % 64 !== 56) q.push(0);
var s = Math.floor(r / 0x100000000), t = r >>> 0;
q.push((s >>> 24) & 255, (s >>> 16) & 255, (s >>> 8) & 255, s & 255, (t >>> 24) & 255, (t >>> 16) & 255, (t >>> 8) & 255, t & 255);
var u = new Array(64);
for (var v = 0; v < q.length; v += 64) {
for (p = 0; p < 16; p++) u[p] = (q[v + 4 * p] << 24) | (q[v + 4 * p + 1] << 16) | (q[v + 4 * p + 2] << 8) | (q[v + 4 * p + 3]);
for (p = 16; p < 64; p++) {
var w = l(u[p - 15], 7) ^ l(u[p - 15], 18) ^ (u[p - 15] >>> 3);
var x = l(u[p - 2], 17) ^ l(u[p - 2], 19) ^ (u[p - 2] >>> 10);
u[p] = (u[p - 16] + w + u[p - 7] + x) | 0;
}
var y = n[0], z = n[1], A = n[2], B = n[3], C = n[4], D = n[5], E = n[6], F = n[7];
for (p = 0; p < 64; p++) {
var G = l(C, 6) ^ l(C, 11) ^ l(C, 25);
var H = (C & D) ^ (~C & E);
var I = (F + G + H + m[p] + u[p]) | 0;
var J = l(y, 2) ^ l(y, 13) ^ l(y, 22);
var K = (y & z) ^ (y & A) ^ (z & A);
var L = (J + K) | 0;
F = E; E = D; D = C; C = (B + I) | 0; B = A; A = z; z = y; y = (I + L) | 0;
}
n[0] = (n[0] + y) | 0; n[1] = (n[1] + z) | 0; n[2] = (n[2] + A) | 0; n[3] = (n[3] + B) | 0;
n[4] = (n[4] + C) | 0; n[5] = (n[5] + D) | 0; n[6] = (n[6] + E) | 0; n[7] = (n[7] + F) | 0;
}
var M = "";
for (o = 0; o < 8; o++) M += ("00000000" + (n[o] >>> 0).toString(16)).slice(-8);
return M;
};
b.fmtNum = function (k, l) {
l = (l == null) ? 2 : l;
k = b.parseNum(k);
return k.toLocaleString("pt-BR", { minimumFractionDigits: l, maximumFractionDigits: l });
};
b.fmtMoeda = function (k) {
k = b.parseNum(k);
return k.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};
var c = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze",
"treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
var d = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
var e = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];
var f = [["", ""], ["mil", "mil"], ["milhão", "milhões"], ["bilhão", "bilhões"], ["trilhão", "trilhões"]];
function g(k) {
if (k === 100) return "cem";
var l = [], m = Math.floor(k / 100), n = k % 100;
if (m) l.push(e[m]);
if (n) {
if (n < 20) l.push(c[n]);
else { var o = Math.floor(n / 10), p = n % 10; l.push(d[o] + (p ? " e " + c[p] : "")); }
}
return l.join(" e ");
}
function h(k) {
if (k === 0) return "zero";
var l = [];
while (k > 0) { l.push(k % 1000); k = Math.floor(k / 1000); }
if (l.length > f.length) return "";
var m = [];
for (var n = l.length - 1; n >= 0; n--) {
var o = l[n];
if (!o) continue;
var p;
if (n === 1 && o === 1) p = "mil";
else if (n === 0) p = g(o);
else p = g(o) + " " + (o === 1 ? f[n][0] : f[n][1]);
m.push({ t: p, g: o });
}
var q = m[0].t;
for (var r = 1; r < m.length; r++) {
var s = (r === m.length - 1), t = m[r].g;
q += ((s && (t < 100 || t % 100 === 0)) ? " e " : " ") + m[r].t;
}
return q;
}
b.valorExtenso = function (k) {
k = b.parseNum(k);
if (!isFinite(k) || k < 0) return "";
var l = Math.round(k * 100 + 1e-7);
var m = Math.floor(l / 100), n = l % 100, o = [];
if (m) {
var p = h(m);
if (!p) return "";
var q = m >= 1000000 && m % 1000000 === 0;
o.push(p + " " + (q ? "de " : "") + (m === 1 ? "real" : "reais"));
}
if (n) o.push(h(n) + " " + (n === 1 ? "centavo" : "centavos"));
return o.length ? o.join(" e ") : "zero real";
};
b.fmtPct = function (k, l) {
l = (l == null) ? 2 : l;
return b.fmtNum(k, l) + "%";
};
b.agoraISO = function () { return new Date().toISOString(); };
b.fmtData = function (k) {
if (!k) return "—";
try {
var l = new Date(k);
return l.toLocaleDateString("pt-BR") + " " + l.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
} catch (m) { return "—"; }
};
b.fmtDia = function (k) {
var l = String(k == null ? "" : k).trim();
if (!l) return "—";
var m = l.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
if (m) return m[3] + "/" + m[2] + "/" + m[1];
return l;
};
b.uid = function (k) {
var l = Math.random().toString(36).slice(2, 8);
var m = Date.now().toString(36);
return (k || "id") + "_" + m + l;
};
b.clone = function (k) {
try { return JSON.parse(JSON.stringify(k)); }
catch (l) { return k; }
};
b.naoVazio = function (k) { return k != null && String(k).trim() !== ""; };
b.arr = function (k) { return Array.isArray(k) ? k : []; };
b.num = b.parseNum;
b.numMaquina = function (k) {
if (typeof k === "string" && /^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(k)) return Number(k);
return b.parseNum(k);
};
b.normalizar = function (k) {
return String(k || "")
.toLowerCase()
.normalize("NFD").replace(/[̀-ͯ]/g, "")
.replace(/\s+/g, " ")
.trim();
};
b.itemChave = function (k) {
return b.normalizar(k).replace(/[^a-z0-9]/g, "");
};
b.unidadeChave = function (k) {
var l = /[\/]/.test(String(k == null ? "" : k));
var m = b.normalizar(k).replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
var n;
do { n = m; m = m.replace(/([a-z0-9])x([a-z0-9])/g, "$1$2"); } while (m !== n);
if (m === "und" || m === "unid" || m === "uni" || m === "unidade") return "un";
if (m === "ms" || m === "mes") return "mes";
if (m === "hora" || m === "hr") return "h";
return l ? m + "/" : m;
};
var i = {
"m": "m", "m2": "m²", "m3": "m³", "cm": "cm", "cm2": "cm²", "cm3": "cm³",
"dm2": "dm²", "dm3": "dm³", "km": "km", "ha": "ha", "kg": "kg", "g": "g",
"t": "t", "l": "L", "h": "h", "kwh": "kWh", "mes": "mês", "dia": "dia", "ano": "ano",
"un": "un", "cj": "cj", "par": "par", "jg": "jg", "pt": "pt", "pc": "pc",
"pca": "pç", "pç": "pç", "vb": "vb", "gl": "gl", "rl": "rl", "sc": "sc",
"cento": "cento", "mil": "mil",
"tkm": "t·km", "txkm": "t·km",
"m3km": "m³·km", "m3xkm": "m³·km",
"m2km": "m²·km", "m2xkm": "m²·km",
"mkm": "m·km", "mxkm": "m·km",
"kgkm": "kg·km", "kgxkm": "kg·km",
"lkm": "L·km", "lxkm": "L·km",
"unkm": "un·km", "unxkm": "un·km",
"unmes": "un·mês", "unxmes": "un·mês",
"m2mes": "m²·mês", "m2xmes": "m²·mês",
"m3mes": "m³·mês", "m3xmes": "m³·mês",
"mmes": "m·mês", "mxmes": "m·mês",
"hmes": "h·mês", "hxmes": "h·mês",
"undia": "un·dia", "mdia": "m·dia", "m2dia": "m²·dia", "m3dia": "m³·dia",
"ptdia": "pt·dia",
"mmes/": "m/mês", "m2mes/": "m²/mês", "m3mes/": "m³/mês",
"mdia/": "m/dia", "m2dia/": "m²/dia", "m3dia/": "m³/dia",
"undia/": "un/dia", "ptdia/": "pt/dia", "pcadia/": "pç/dia", "hdia/": "h/dia"
};
b.unidadeExibir = function (k, l) {
var m = String(k == null ? "" : k).trim();
if (!m || l) return m;
var n = b.unidadeChave(m);
return i[n] || m;
};
b.unidadeDe = function (k, l) {
var m = !!(l && l.config && l.config.licitacao && l.config.licitacao.ativo);
return b.unidadeExibir(k, m);
};
var j = { 0x20AC:0x80,0x201A:0x82,0x0192:0x83,0x201E:0x84,0x2026:0x85,0x2020:0x86,
0x2021:0x87,0x02C6:0x88,0x2030:0x89,0x0160:0x8A,0x2039:0x8B,0x0152:0x8C,0x017D:0x8E,
0x2018:0x91,0x2019:0x92,0x201C:0x93,0x201D:0x94,0x2022:0x95,0x2013:0x96,0x2014:0x97,
0x02DC:0x98,0x2122:0x99,0x0161:0x9A,0x203A:0x9B,0x0153:0x9C,0x017E:0x9E,0x0178:0x9F };
b._cp1252Byte = function (k) {
if (k == null || isNaN(k)) return null;
if (k <= 0xFF) return k;
return (j[k] != null) ? j[k] : null;
};
b.fixEnc = function (k) {
if (typeof k !== "string" || !k) return k;
if (k.indexOf("Ã") < 0 && k.indexOf("Â") < 0 && k.indexOf("â") < 0) return k;
var l = "", m = 0, n = k.length;
while (m < n) {
var o = b._cp1252Byte(k.charCodeAt(m));
if (o != null && o >= 0xC2 && o <= 0xDF) {
var p = b._cp1252Byte(k.charCodeAt(m + 1));
if (p != null && p >= 0x80 && p <= 0xBF) {
l += String.fromCharCode(((o & 0x1F) << 6) | (p & 0x3F)); m += 2; continue;
}
} else if (o != null && o >= 0xE0 && o <= 0xEF) {
var q = b._cp1252Byte(k.charCodeAt(m + 1)), r = b._cp1252Byte(k.charCodeAt(m + 2));
if (q != null && q >= 0x80 && q <= 0xBF && r != null && r >= 0x80 && r <= 0xBF) {
l += String.fromCharCode(((o & 0x0F) << 12) | ((q & 0x3F) << 6) | (r & 0x3F)); m += 3; continue;
}
}
l += k.charAt(m); m++;
}
return l;
};
b.debounce = function (k, l) {
var m;
return function () {
var n = this, o = arguments;
clearTimeout(m);
m = setTimeout(function () { k.apply(n, o); }, l || 250);
};
};
b.esc = function (k) {
return String(k == null ? "" : k)
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
};
b.baixar = function (k, l, m) {
var n = new Blob([l], { type: m || "text/plain;charset=utf-8" });
var o = URL.createObjectURL(n);
var p = document.createElement("a");
p.href = o; p.download = k;
document.body.appendChild(p); p.click();
document.body.removeChild(p);
setTimeout(function () { URL.revokeObjectURL(o); }, 1500);
};
b.semListaAninhada = function (k) {
function l(r) { return Object.prototype.toString.call(r) === "[object Array]"; }
var m = [k], n = 0, o, p, q;
while (m.length) {
q = m.pop();
if (!q || typeof q !== "object") continue;
if (++n > 2000000) return false;
if (l(q)) {
for (o = 0; o < q.length; o++) {
if (l(q[o])) return false;
if (q[o] && typeof q[o] === "object") m.push(q[o]);
}
} else {
for (p in q) if (Object.prototype.hasOwnProperty.call(q, p) && q[p] && typeof q[p] === "object") m.push(q[p]);
}
}
return true;
};
a.Util = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
