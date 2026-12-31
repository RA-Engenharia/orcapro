/*RA:6dac0b289b90c891307186124e345fd1:a323ac610c133bb247eed7678593ef2a*/
(function (a) {
"use strict";
function b(m) {
m = String(m == null ? "" : m).toLowerCase();
try { m = m.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (n) {}
return m.replace(/[.\-_/:()]+/g, " ").replace(/\s+/g, " ").trim();
}
function c(m) {
if (m == null) return "";
if (typeof m === "object") {
if (m.result != null && typeof m.result !== "object") return String(m.result);
if (m.text != null) return String(m.text);
if (m.richText) return m.richText.map(function (n) { return n.text; }).join("");
return "";
}
return String(m);
}
var d = {
codigo: ["codigo", "cod", "cod servico", "codigo do servico", "codigo da composicao", "codigo do item", "item codigo", "referencia", "ref"],
descricao: ["descricao", "descricao do servico", "descricao dos servicos", "descricao do item", "servico", "discriminacao", "especificacao", "insumo", "composicao"],
unidade: ["un", "und", "unid", "unidade", "unid medida", "unidade de medida", "um"],
custo: ["preco", "preco unitario", "preco unit", "preco r$", "preco em r$", "preco (r$)", "custo", "custo unitario", "custo unit", "valor", "valor unitario", "valor unit", "unitario", "preco total"],
competencia: ["competencia", "data base", "mes referencia", "mes de referencia", "referencia mes"],
regime: ["regime", "desoneracao", "encargos", "tipo de encargo"]
};
var e = {};
Object.keys(d).forEach(function (m) { e[m] = d[m].map(b); });
var f = ["codigo", "descricao", "unidade", "custo"];
var g = ["codigo", "descricao", "unidade", "custo", "competencia", "regime"];
var h = { codigo: "Código", descricao: "Descrição", unidade: "Unidade", custo: "Preço", competencia: "Competência", regime: "Regime" };
function i(m) {
var n = b(m);
if (!n) return null;
for (var o = 0; o < g.length; o++) {
if (e[g[o]].indexOf(n) >= 0) return g[o];
}
return null;
}
function j(m, n) {
if (typeof m === "number") return isFinite(m) ? m : NaN;
if (m == null) return NaN;
var o = String(m);
if (/^\s*$/.test(o)) return NaN;
if (!/^\s*(r\$)?\s*[-(]?\s*\d[\d.,\s]*\)?\s*$/i.test(o)) return NaN;
var p = /^\s*(r\$)?\s*-/i.test(o) || /\(\s*[\d.,]+\s*\)/.test(o);
o = o.replace(/[^\d.,]/g, "");
if (!o || !/\d/.test(o)) return NaN;
var q = o.indexOf(",") >= 0, r = o.indexOf(".") >= 0;
if (q && r) { o = o.lastIndexOf(",") > o.lastIndexOf(".") ? o.replace(/\./g, "").replace(",", ".") : o.replace(/,/g, ""); }
else if (q) { var s = o.split(","); o = s.slice(0, -1).join("") + "." + s[s.length - 1]; }
else if (r) {
var t = o.split(".");
if (t.length > 2) o = t.join("");
else if (n && t[1].length === 3) o = t.join("");
}
var u = parseFloat(o);
if (isNaN(u)) return NaN;
return p ? -Math.abs(u) : u;
}
function k(m) { return Math.round(m * 100) / 100; }
var l = {
PAPEIS: g, OBRIGATORIOS: f, ROTULO: h,
_num: j, _norm: b,
metaCabecalho: function (m) {
var n = { competencia: null, bdiIncluso: null, desonerado: null };
var o = { jan: "01", fev: "02", mar: "03", abr: "04", mai: "05", jun: "06", jul: "07", ago: "08", set: "09", out: "10", nov: "11", dez: "12" };
var p = Math.min((m || []).length, 15), q = false, r = false;
for (var s = 0; s < p; s++) {
var t = m[s] || [];
for (var u = 0; u < t.length; u++) {
var v = c(t[u]).trim(); if (!v) continue;
var w = b(v);
var x = w.match(/(?:data ?base|competencia|referencia|mes)(?: de| da| do)? ([a-z]{3})[a-z]* ?(\d{2,4})\b/);
if (x && o[x[1]] && !n.competencia) n.competencia = (x[2].length === 2 ? "20" + x[2] : x[2]) + "-" + o[x[1]];
var y = w.match(/(?:data ?base|competencia|referencia)\D{0,12}(\d{2}) ?[\/ ] ?(\d{4})/);
if (y && !n.competencia) n.competencia = y[2] + "-" + y[1];
var z = v.match(/com\s+bdi\s*(?:de)?\s*(\d{1,2}(?:[.,]\d{1,2})?)\s*%/i);
if (z && n.bdiIncluso == null) n.bdiIncluso = parseFloat(z[1].replace(",", "."));
if (/sem\s+bdi/i.test(v) && n.bdiIncluso == null) n.bdiIncluso = 0;
if (/(sem|nao|não)\s+desonera|\bonerad/i.test(w)) r = true;
else if (/desonera/i.test(w)) q = true;
}
}
if (q && !r) n.desonerado = true;
else if (r && !q) n.desonerado = false;
return n;
},
detectar: function (m) {
var n = { cab: -1, mapa: {}, n: 0 };
var o = Math.min((m || []).length, 60);
for (var p = 0; p < o; p++) {
var q = m[p] || [], r = {}, s = 0;
for (var t = 0; t < q.length; t++) {
var u = i(c(q[t]));
if (u && r[u] == null) { r[u] = t; s++; }
}
if (s > n.n) n = { cab: p, mapa: r, n: s };
}
if (n.n < 3) return { cab: -1, mapa: {}, falta: f.slice(), confianca: "nenhuma" };
var v = f.filter(function (w) { return n.mapa[w] == null; });
return { cab: n.cab, mapa: n.mapa, falta: v, confianca: v.length ? "parcial" : "alta" };
},
impressao: function (m, n, o) {
var p = (m && m[n]) || [];
return g.filter(function (q) { return o[q] != null; }).map(function (q) {
return q + "=" + o[q] + ":" + b(c(p[o[q]]));
}).join("|");
},
reconhecerPreset: function (m, n) {
if (!n || !n.mapa || n.cab == null) return null;
var o = this.impressao(m, n.cab, n.mapa);
return o && o === n.impressao ? { cab: n.cab, mapa: n.mapa, origem: "preset da empresa" } : null;
},
previa: function (m, n, o, p) {
p = p || 10;
var q = [], r = n >= 0 ? n + 1 : 0;
for (var s = r; s < (m || []).length && q.length < p; s++) {
var t = m[s] || [];
var u = t.every(function (w) { return !c(w).trim(); });
if (u) continue;
var v = { linha: s + 1 };
g.forEach(function (w) { v[w] = o[w] != null ? c(t[o[w]]).trim() : ""; });
q.push(v);
}
return q;
},
validarMapa: function (m, n) {
m = m || {};
for (var o = 0; o < f.length; o++) {
if (m[f[o]] == null || m[f[o]] === "") return "Falta dizer qual coluna é " + h[f[o]].toLowerCase() + ".";
}
var p = {};
for (var q = 0; q < g.length; q++) {
var r = m[g[q]];
if (r == null || r === "") continue;
if (!(r >= 0) || (n != null && r >= n)) return "A coluna de " + h[g[q]].toLowerCase() + " não existe na planilha.";
if (p[r]) return "A mesma coluna foi escolhida para duas coisas (" + h[p[r]].toLowerCase() + " e " + h[g[q]].toLowerCase() + ").";
p[r] = g[q];
}
return "";
},
ler: function (m, n, o, p) {
p = p || {};
var q = 0; (m || []).forEach(function (W) { if (W && W.length > q) q = W.length; });
var r = this.validarMapa(o, q);
if (r) return { ok: false, erro: r };
var s = this.metaCabecalho(m);
var t = p.bdiIncluso != null && p.bdiIncluso !== "" ? Number(p.bdiIncluso) : (s.bdiIncluso || 0);
if (!(t >= 0) || t > 200) return { ok: false, erro: "BDI embutido inválido (" + p.bdiIncluso + "%)." };
var u = t > 0 ? 1 + t / 100 : 1;
var v = String(p.fonte || "PROPRIA").toUpperCase();
var w = n >= 0 ? n + 1 : 0;
var x = false;
for (var y = w; y < m.length && !x; y++) {
var z = (m[y] || [])[o.custo];
if (typeof z === "string" && z.indexOf(",") >= 0) x = true;
}
var A = [], B = {}, C = [], D = 0, E = 0, F = 0;
var G = { d: 0, o: 0 }, H = {};
for (var I = w; I < m.length; I++) {
var J = m[I] || [];
var K = c(J[o.codigo]).trim().replace(/\s+/g, " ");
var L = c(J[o.descricao]).trim();
if (!K && !L) continue;
if (!K) { E++; C.push({ linha: I + 1, motivo: "sem código" }); continue; }
var M = j(J[o.custo], x);
if (!(M > 0)) { D++; C.push({ linha: I + 1, codigo: K, motivo: "sem preço numérico" }); continue; }
if (B[K]) { F++; C.push({ linha: I + 1, codigo: K, motivo: "código repetido (ficou o primeiro)" }); continue; }
B[K] = 1;
var N = { codigo: K, descricao: L, unidade: c(J[o.unidade]).trim() || "un", custoUnitario: k(M / u), origem: v, tipoItem: "composicao" };
if (u > 1) { N.precoComBDI = k(M); N.bdiIncluso = t; }
if (o.regime != null) {
var O = b(c(J[o.regime]));
if (/^(sem|nao) desonera|^onerad/.test(O)) { N.desonerado = false; G.o++; }
else if (/desonera|^des\b/.test(O)) { N.desonerado = true; G.d++; }
}
if (o.competencia != null) {
var P = c(J[o.competencia]).trim();
var Q = P.match(/^(\d{4})-(\d{2})/), R = P.match(/^(\d{2})\/(\d{4})$/);
if (Q) H[Q[1] + "-" + Q[2]] = 1;
else if (R) H[R[2] + "-" + R[1]] = 1;
}
A.push(N);
}
if (!A.length) {
return { ok: false, erro: "Nenhuma linha com código e preço numérico. Confira se a coluna de preço escolhida é a certa — " + D + " linha(s) sem preço, " + E + " sem código.", ignoradas: C };
}
var S = Object.keys(H);
var T = p.competencia || (S.length === 1 ? S[0] : null) || s.competencia || null;
var U = p.desonerado === true || p.desonerado === false ? p.desonerado
: (G.d && !G.o ? true : (G.o && !G.d ? false : s.desonerado));
var V = { fonte: v, dados: A, mes: T || undefined, uf: p.uf || undefined };
if (U === true || U === false) V.desonerado = U;
return {
ok: true, pacote: V, ignoradas: C,
resumo: { itens: A.length, semPreco: D, semCodigo: E, repetidos: F, bdiIncluso: t, competencia: T, desonerado: (U === true || U === false) ? U : null }
};
},
origem: function (m) {
m = m || {};
return {
id: String(m.id || "").toUpperCase(), importadaEm: String(m.importadaEm || ""), arquivo: String(m.arquivo || ""),
sha256: String(m.sha256 || ""), cab: m.cab, mapa: m.mapa, impressao: m.impressao || "", bdiIncluso: m.bdiIncluso || 0
};
},
textoOrigem: function (m) {
if (!m || !m.importadaEm) return "";
var n = String(m.importadaEm).match(/^(\d{4})-(\d{2})-(\d{2})/);
var o = n ? n[3] + "/" + n[2] + "/" + n[1] : m.importadaEm;
return "importada pela empresa em " + o + ", arquivo " + (m.arquivo || "—") + (m.sha256 ? ", sha256 " + String(m.sha256).slice(0, 12) + "…" : "");
},
sha256: function (m) {
try {
if (a.crypto && a.crypto.subtle) {
return a.crypto.subtle.digest("SHA-256", m).then(function (o) {
return Array.prototype.map.call(new Uint8Array(o), function (p) { return ("0" + p.toString(16)).slice(-2); }).join("");
});
}
if (typeof require === "function") {
var n = require("crypto").createHash("sha256"); n.update(Buffer.from(m)); return Promise.resolve(n.digest("hex"));
}
} catch (o) {}
return Promise.resolve("");
}
};
a.BasesAssinatura = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
