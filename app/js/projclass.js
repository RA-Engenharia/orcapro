/*RA:5cb41fe0a853d2857f4d34073636fcc0:354e5f3f2ee9b69b3e6d195895df5f84*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { return null; } } return null; }
var c = b("ProjClassDados", "./projclass-dados.js");
function d(r) { var s = String(r == null ? "" : r); try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (t) { } return s.toLowerCase().replace(/[_]+/g, " ").trim(); }
function e(r, s) { return Object.prototype.hasOwnProperty.call(r, s); }
function f(r, s) { return r + "|" + d(s); }
function g(r, s, t) {
var u = r && r.camadas; if (!u) return null;
var v = u[f(s, t)];
return v && v.classe ? v : null;
}
function h(r, s, t, u, v, w) {
if (!r || (s !== "camada" && s !== "bloco") || !d(t) || !u) return { ok: false, motivo: "tipo, nome ou classe ausente" };
r.camadas = r.camadas || {};
var x = f(s, t), y = r.camadas[x], z = (w && w.agora) || new Date().toISOString();
if (y && y.classe === u && (y.sub || "") === (v || "")) { y.usos = (y.usos || 1) + 1; y.ultima = z; return { ok: true, acao: "reforcado" }; }
r.camadas[x] = { tipo: s, nome: String(t), classe: String(u), sub: String(v || ""), usos: 1, corrigido: true, ultima: z };
return { ok: true, acao: y ? "trocado" : "novo" };
}
function i(r, s) {
var t = d(r); if (!t || !c) return null;
for (var u = 0; u < c.regras.length; u++) {
var v = c.regras[u];
if (v.alvo !== s && v.alvo !== "ambos") continue;
if (v.re.test(t)) return { classe: v.classe, sub: v.sub || "", fonte: "nome", regra: v.regra + " («" + r + "»)", confianca: "alta" };
}
return null;
}
function j(r) {
if (!r || !c) return null;
var s = Object.keys(r);
for (var t = 0; t < c.atributos.length; t++) {
var u = c.atributos[t];
for (var v = 0; v < s.length; v++) if (u.re.test(d(s[v]))) return { classe: u.classe, sub: u.sub || "", fonte: "atributo", regra: u.regra + " (atributo «" + s[v] + "»)", confianca: "alta" };
}
return null;
}
function k(r, s) {
if (!(r > 0 && s > 0) || !c) return "";
var t = Math.min(r, s), u = Math.max(r, s);
for (var v = 0; v < c.tamanhoLouca.length; v++) {
var w = c.tamanhoLouca[v];
if (t >= w.min[0] && u >= w.min[1] && t <= w.max[0] && u <= w.max[1]) return w.sub;
}
return "";
}
function l(r, s) {
var t = g(s, "camada", r);
if (t) return { classe: t.classe, sub: t.sub || "", fonte: "memoria", regra: "você ensinou: a camada «" + r + "» é " + t.classe + (t.sub ? " (" + t.sub + ")" : ""), confianca: "alta" };
var u = i(r, "camada");
return u && u.classe ? u : { classe: "", sub: "", fonte: "", regra: u ? u.regra : "", confianca: "" };
}
function m(r, s, t) {
var u = r.nome || "", v = /^\*/.test(u);
var w = g(t, "bloco", u);
if (w && !v) return { classe: w.classe, sub: w.sub || "", fonte: "memoria", regra: "você ensinou: o bloco «" + u + "» é " + w.classe + (w.sub ? " (" + w.sub + ")" : ""), confianca: "alta" };
var x = v ? null : i(u, "bloco");
if (x && x.classe === "porta" && r.atribs && Object.keys(r.atribs).some(function (B) { return /textidnt|^tag$|^id$|^codigo$/.test(d(B)); })) {
x.sub = "etiqueta"; x.regra += "; é a ETIQUETA da porta (atributo de identificação), conta 1 porta";
}
var y = j(r.atribs);
if (x && y && (x.classe === "anotacao" || x.classe === "titulo") && y.classe !== "anotacao") return y;
if (x) return x;
x = y;
if (x) return x;
var z = s[r.layer] || l(r.layer, t);
if (z && z.classe) {
if (z.classe === "louca") {
var A = k(r.w, r.h);
return { classe: "louca", sub: A, fonte: A ? "camada+tamanho" : "camada", regra: "bloco «" + u + "» na camada de louças «" + r.layer + "»" + (A ? "; tamanho " + (r.w || 0).toFixed(2) + "×" + (r.h || 0).toFixed(2) + " m de " + A : "; o TIPO não sai do nome nem do tamanho"), confianca: A ? "media" : "baixa" };
}
return { classe: z.classe, sub: z.sub || "", fonte: "camada", regra: "bloco «" + u + "» herda a camada «" + r.layer + "» (" + z.classe + ")", confianca: "media" };
}
return { classe: "", sub: "", fonte: "", regra: "", confianca: "" };
}
function n(r, s) {
if (!s || !s.detectarParedes) return null;
var t = r.filter(function (y) { if (y.curva) return false; var z = y.x2 - y.x1, A = y.y2 - y.y1; return z * z + A * A >= 0.09; });
if (t.length < 10) return null;
var u = t.length > 1500 ? t.slice(0, 1500) : t;
var v = s.detectarParedes(u, { espMin: 0.09, espMax: 0.40 });
var w = v.stats.segmentosAnalisados ? v.stats.segmentosUsados / v.stats.segmentosAnalisados : 0;
var x = v.paredes.filter(function (y) { return y.ligada !== false; }).length;
if (x >= 3 && w >= 0.35) return { frac: w, n: x };
return null;
}
function o(r, s) {
s = s || {};
var t = s.mem || null, u = s.planta3d || b("Planta3D", "./planta3d.js");
var v = {}, w = {}, x = [], y = {};
var z = {};
(r.segmentos || []).forEach(function (C) { (z[C.layer] = z[C.layer] || []).push(C); });
var A = {}; Object.keys(r.layers || {}).forEach(function (C) { A[C] = 1; });
(r.textos || []).forEach(function (C) { A[C.layer] = 1; });
(r.inserts || []).forEach(function (C) { A[C.layer] = 1; });
Object.keys(A).sort().forEach(function (C) {
var D = l(C, t);
D.n = (r.layers && r.layers[C]) || 0;
if (!D.classe && s.geometria !== false && z[C]) {
var E = n(z[C], u);
if (E) { D.classe = "parede"; D.fonte = "geometria"; D.confianca = "media"; D.regra = "a camada «" + C + "» não diz o que é pelo nome, mas " + Math.round(E.frac * 100) + "% dos traços retos formam pares paralelos na espessura de parede (9–40 cm): parede DEDUZIDA"; }
}
v[C] = D;
if (!D.classe && D.n > 0) x.push({ nome: C, n: D.n });
});
(r.inserts || []).forEach(function (C, D) {
var E = m(C, v, t);
var F = C.nome + "@" + C.layer;
if (!w[F]) w[F] = { nome: C.nome, layer: C.layer, classe: E.classe, sub: E.sub, fonte: E.fonte, regra: E.regra, confianca: E.confianca, n: 0, idx: [] };
w[F].n++; w[F].idx.push(D);
if (!E.classe || (E.classe === "louca" && !E.sub)) y[F] = w[F];
});
var B = { camadas: Object.keys(v).length, camadasNao: x.length, blocosTipos: Object.keys(w).length, insercoesNao: 0, porClasse: {} };
Object.keys(w).forEach(function (C) { var D = w[C]; B.porClasse[D.classe || "nao-reconhecido"] = (B.porClasse[D.classe || "nao-reconhecido"] || 0) + D.n; });
Object.keys(y).forEach(function (C) { B.insercoesNao += y[C].n; });
return {
camadas: v, blocos: w,
naoReconhecidos: { camadas: x.sort(function (C, D) { return D.n - C.n; }), blocos: Object.keys(y).map(function (C) { var D = y[C]; return { nome: D.nome, layer: D.layer, n: D.n, classe: D.classe, motivo: D.classe === "louca" ? "louça sem tipo (nome e tamanho não dizem)" : "nenhuma regra de nome, atributo ou camada" }; }).sort(function (C, D) { return D.n - C.n; }) },
resumo: B
};
}
function p(r, s) { var t = r.blocos[s.nome + "@" + s.layer]; return t || { classe: "", sub: "" }; }
var q = { classificar: o, classificarCamada: l, classificarBloco: m, aprender: h, deInsert: p, chaveMem: f, _sa: d };
a.ProjClass = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : globalThis);
