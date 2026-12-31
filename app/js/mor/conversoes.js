/*RA:98d5cb15ebadf8d422d1f71ec1dded40:1f14381791b245a80d4388657f5bcd4f*/
(function (a) {
"use strict";
var b = function (o) { return Math.round(o * 1e6) / 1e6; };
function c(o) {
var p = String(o == null ? "" : o);
try { p = p.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (q) {}
return p.toUpperCase().replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
function d(o) {
var p = String(o == null ? "" : o).replace(/\*/g, "").replace(/\s/g, "");
if (!p) return NaN;
if (p.indexOf(",") > -1) p = p.replace(/\./g, "").replace(",", ".");
return parseFloat(p);
}
var e = {
"M2": "m2", "M²": "m2", "M3": "m3", "M³": "m3", "UN": "un", "UND": "un", "UNID": "un", "UNIDADE": "un", "UNIDADES": "un", "PC": "un", "PECA": "un", "PECAS": "un", "PÇ": "un",
"KG": "kg", "G": "g", "GR": "g", "L": "l", "LT": "l", "LITRO": "l", "LITROS": "l", "ML": "ml", "M": "m", "MT": "m", "CM": "cm", "MM": "mm",
"CX": "cx", "CAIXA": "cx", "SC": "sc", "SACO": "sc", "LATA": "lata", "GALAO": "gl", "GL": "gl", "ROLO": "rolo", "T": "t", "CJ": "cj", "JG": "jg", "H": "h"
};
function f(o) {
var p = c(o).replace(/\s+/g, "");
return e[p] || p.toLowerCase();
}
var g = { "g>kg": 0.001, "kg>g": 1000, "ml>l": 0.001, "l>ml": 1000, "cm>m": 0.01, "m>cm": 100, "mm>m": 0.001, "m>mm": 1000, "t>kg": 1000, "kg>t": 0.001 };
var h = "(\\d+(?:[.,]\\d+)?)";
var i = "(KG|G|GR|L|LT|LITROS?|ML|M2|M3|M|UN|UND|UNIDADES?|PECAS?|PCS?)";
var j = [
{ id: "igualdade", re: new RegExp(h + "\\s*" + i + "\\s*=\\s*" + h + "\\s*" + i + "\\b", "g"),
f: function (o) { var p = d(o[1]), q = d(o[3]); if (!(p > 0 && q > 0)) return null; return { de: f(o[2]), para: f(o[4]), fator: b(q / p), regra: "igualdade escrita na descrição" }; } },
{ id: "rolo", re: new RegExp("\\bROLO(?:\\s+(?:DE|COM))?\\s+\\*?" + h + "\\*?\\s*M\\b", "g"),
f: function (o) { var p = d(o[1]); if (!(p > 0)) return null; return { de: "un", para: "m", fator: p, regra: "comprimento do rolo escrito na descrição", exige: ["un"] }; } },
{ id: "embalagem", re: new RegExp("\\bEMBALAGEM(?:\\s+(?:DE|COM))?\\s+\\*?" + h + "\\*?\\s*(KG|G|GR|LITROS?|L|ML)\\b", "g"),
f: function (o) { var p = d(o[1]); if (!(p > 0)) return null; return { de: "un", para: f(o[2]), fator: p, regra: "conteúdo da embalagem escrito na descrição", exige: ["un"] }; } },
{ id: "saco-lata", re: new RegExp("\\b(SACO|SACA|SC|LATA|GALAO|GL|BALDE)(?:\\s+(?:DE|COM))?\\s+\\*?" + h + "\\*?\\s*(KG|G|LITROS?|L|ML)\\b", "g"),
f: function (o) { var p = d(o[2]); if (!(p > 0)) return null; return { de: "un", para: f(o[3]), fator: p, regra: "conteúdo do " + o[1].toLowerCase() + " escrito na descrição", exige: ["un", "sc", "lata", "gl"] }; } },
{ id: "caixa-m2", re: new RegExp("\\b(?:CAIXA|CX)(?:\\s+(?:COM|DE))?\\s*[:=]?\\s*\\*?" + h + "\\*?\\s*M2\\b", "g"),
f: function (o) { var p = d(o[1]); if (!(p > 0)) return null; return { de: "cx", para: "m2", fator: p, regra: "rendimento da caixa escrito na descrição", exige: ["un", "cx"] }; } },
{ id: "m2-por-caixa", re: new RegExp("\\*?" + h + "\\*?\\s*M2\\s*/\\s*(?:CAIXA|CX)\\b", "g"),
f: function (o) { var p = d(o[1]); if (!(p > 0)) return null; return { de: "cx", para: "m2", fator: p, regra: "rendimento da caixa escrito na descrição", exige: ["un", "cx"] }; } }
];
function k() {
var o = [];
Object.keys(g).forEach(function (p) { var q = p.split(">"); o.push({ tipo: "escala", de: q[0], para: q[1], fator: g[p], fonte: "definição de unidade (mesma grandeza)" }); });
j.forEach(function (p) { o.push({ tipo: "descricao", padrao: p.id, fonte: "texto da descrição do item da base (o fator é o que está escrito)", exemplo: p.exemplo }); });
o.push({ tipo: "geometria", de: "m2", para: "m3", fonte: "geometria: m³ = m² × espessura (informada)" });
o.push({ tipo: "geometria", de: "un", para: "m2", fonte: "geometria: área da peça = A × B das dimensões da descrição" });
return o;
}
var l = { igualdade: "(1KG = 1025 UNIDADES)", rolo: "ROLO DE 30 M", embalagem: "EMBALAGEM DE *400* GR", "saco-lata": "SACO DE 50 KG · LATA DE 18 LITROS", "caixa-m2": "CAIXA COM 2,5 M2", "m2-por-caixa": "2,0 M2/CX" };
j.forEach(function (o) { o.exemplo = l[o.id] || ""; });
function m(o) {
var p = [], q = /\d+(?:[.,]\d+)?/g, r;
while ((r = q.exec(o))) {
var s = r.index > 0 ? o.charAt(r.index - 1) : " ";
if (/[A-Z]/.test(s)) continue;
var t = d(r[0]); if (t === t) p.push(t);
}
return p;
}
var n = {
tabela: k,
chaveUn: f, numBR: d, semAcento: c,
extrair: function (o) {
var p = c(o).replace(/²/g, "2").replace(/³/g, "3"), q = [], r = {};
j.forEach(function (s) {
s.re.lastIndex = 0;
var t;
while ((t = s.re.exec(p))) {
var u = s.f(t);
if (!u) continue;
var v = u.de + ">" + u.para + "=" + u.fator;
if (r[v]) continue; r[v] = 1;
u.fonte = "descricao"; u.padrao = s.id; u.trecho = t[0];
q.push(u);
}
});
return q;
},
porEspessura: function (o) {
var p = Number(o);
if (!(p > 0)) return { ok: false, motivo: "espessura não informada" };
return { ok: true, de: "m2", para: "m3", fator: b(p / 100), fonte: "geometria", regra: "m³ = m² × espessura (" + p + " cm informada)", trecho: "espessura " + p + " cm" };
},
areaDaPeca: function (o) {
var p = c(o).replace(/²/g, "2");
var q = new RegExp("\\*?" + h + "\\*?\\s*X\\s*\\*?" + h + "\\*?\\s*(CM|M)\\b", "g"), r, s = [];
while ((r = q.exec(p))) {
var t = d(r[1]), u = d(r[2]);
if (t > 0 && u > 0) s.push({ a: t, b: u, un: r[3], trecho: r[0], pos: r.index });
}
if (!s.length) return { ok: false, motivo: "sem dimensões da peça (A X B CM) na descrição" };
var v = s[0], w;
for (w = 0; w < s.length; w++) {
var x = p.slice(Math.max(0, s[w].pos - 14), s[w].pos);
if (/(PLACAS? DE|DIMENSOES( DE)?|FORMATO( DE)?) ?$/.test(x)) { v = s[w]; break; }
}
var y = v.un === "CM" ? 0.0001 : 1;
return { ok: true, de: "un", para: "m2", fator: b(v.a * v.b * y), fonte: "geometria", regra: "área da peça = A × B das dimensões da descrição", trecho: v.trecho };
},
conferir: function (o, p) {
if (!o || typeof o !== "object") return { ok: false, motivo: "fator ausente" };
if (!o.fonte) return { ok: false, motivo: "fator sem fonte" };
if (!(Number(o.fator) > 0)) return { ok: false, motivo: "fator não positivo" };
if (o.fonte === "geometria") {
if (o.para === "m3" && o.de === "m2") {
var q = /espessura (\d+(?:\.\d+)?) cm/.exec(String(o.trecho || ""));
return q && Math.abs(Number(q[1]) / 100 - o.fator) < 1e-6 ? { ok: true } : { ok: false, motivo: "fator geométrico não bate com a espessura informada" };
}
if (o.de === "un" && o.para === "m2") {
var r = n.areaDaPeca(p);
return r.ok && Math.abs(r.fator - o.fator) < 1e-6 ? { ok: true } : { ok: false, motivo: "área da peça não bate com as dimensões da descrição" };
}
return { ok: false, motivo: "fator geométrico desconhecido" };
}
if (o.fonte !== "descricao") return { ok: false, motivo: "fonte «" + o.fonte + "» não é aceita (só descricao ou geometria)" };
var s = c(p).replace(/²/g, "2").replace(/³/g, "3"), t = String(o.trecho || "");
if (!t || s.indexOf(t) < 0) return { ok: false, motivo: "o trecho «" + t + "» NÃO está na descrição — fator sem origem" };
var u = m(t), v = u.length >= 2 ? u[u.length - 1] / u[0] : (u.length === 1 ? u[0] : NaN);
if (!(Math.abs(v - o.fator) < 1e-6)) return { ok: false, motivo: "o fator " + o.fator + " não sai dos números do trecho «" + t + "» (daria " + b(v) + ") — inventado?" };
var w = n.extrair(p).some(function (x) { return x.de === o.de && x.para === o.para && Math.abs(x.fator - o.fator) < 1e-6; });
return w ? { ok: true } : { ok: false, motivo: "o fator " + o.fator + " (" + o.de + "→" + o.para + ") NÃO está escrito na descrição — inventado?" };
},
converter: function (o, p, q, r) {
var s = f(p), t = f(q), u = Number(o);
if (!(u === u)) return { ok: false, motivo: "quantidade inválida" };
if (s === t) return { ok: true, valor: u, fator: 1, fonte: "identidade", regra: "mesma unidade" };
var v = g[s + ">" + t];
if (v) return { ok: true, valor: b(u * v), fator: v, fonte: "escala", regra: "mesma grandeza (" + s + "→" + t + ")" };
var w, x;
r = r || [];
for (w = 0; w < r.length; w++) {
x = r[w];
if (x.de === s && x.para === t) return { ok: true, valor: b(u * x.fator), fator: x.fator, fonte: x.fonte, regra: x.regra, trecho: x.trecho };
if (x.de === t && x.para === s) return { ok: true, valor: b(u / x.fator), fator: b(1 / x.fator), fonte: x.fonte, regra: x.regra + " (inverso)", trecho: x.trecho };
}
for (w = 0; w < r.length; w++) {
x = r[w];
var y = g[s + ">" + x.de];
if (y && x.para === t) return { ok: true, valor: b(u * y * x.fator), fator: b(y * x.fator), fonte: x.fonte, regra: x.regra + " (com escala " + s + "→" + x.de + ")", trecho: x.trecho };
var z = g[x.para + ">" + t];
if (x.de === s && z) return { ok: true, valor: b(u * x.fator * z), fator: b(x.fator * z), fonte: x.fonte, regra: x.regra + " (com escala " + x.para + "→" + t + ")", trecho: x.trecho };
}
return { ok: false, motivo: "unidade incompatível: não há fator escrito na base nem geometria que leve " + s + " a " + t };
},
fatoresDe: function (o, p) {
p = p || {};
var q = p.unidade ? f(p.unidade) : null;
var r = n.extrair(o).filter(function (u) {
if (u.exige && q && u.exige.indexOf(q) < 0) return false;
return n.conferir(u, o).ok;
});
if (p.espessuraCm) { var s = n.porEspessura(p.espessuraCm); if (s.ok) r.push(s); }
if (p.peca) { var t = n.areaDaPeca(o); if (t.ok) r.push(t); }
return r;
}
};
if (typeof module !== "undefined" && module.exports) module.exports = n;
a.MorConversoes = n;
})(typeof window !== "undefined" ? window : globalThis);
