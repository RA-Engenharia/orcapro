/*RA:1f03e02d71fd393b835ad51e29e1efc0:79785d0fbb05ccc7005a494e4ad6d232*/
(function (a) {
"use strict";
function b(p) { var q = String(p == null ? "" : p); try { q = q.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (r) { } return q; }
function c(p) { return parseFloat(String(p).replace(/\.(?=\d{3}\b)/g, "").replace(",", ".")); }
var d = /\b(QGBT|QGF|QDG|QDC\s*-?\s*\d*|QD\s*-?\s*\d+[A-Z]?|QF\s*-?\s*\d+|QL\s*-?\s*\d+)\b/i;
var e = /(\d{1,3}(?:\.\d{3})*(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(W|VA|kW|kVA)\b/i;
var f = /(\d+(?:[.,]\d+)?)\s*mm\s*[²2]/i;
var g = /\b(\d{1,3})\s*A\b(?!\s*mA)/;
var h = /\b([123])\s*P\b|\b(mono|bi|tri)\s*-?\s*polar/i;
var i = /\b(I?DR)\b[^\n]*?(\d{2,3})\s*A?[^\n]*?(\d{2,3})\s*mA|\b(\d{2,3})\s*mA\b/i;
var j = /legenda|ponto gen[eé]rico|simbologia|s[ií]mbolo|conven[cç]/i;
function k(p) { return Object.prototype.toString.call(p) === "[object Array]" ? p.map(String) : String(p || "").split(/\r?\n/); }
function l(p) {
var q = h.exec(p); if (!q) return 0;
if (q[1]) return +q[1];
return { mono: 1, bi: 2, tri: 3 }[q[2].toLowerCase()] || 0;
}
function m(p) { var q = c(p[1]), r = p[2].toLowerCase(); return r === "kw" || r === "kva" ? q * 1000 : q; }
function n(p, q) {
q = q || {};
var r = false, s = k(p), t = [], u = {}, v = null, w = { luz: {}, tomada2x: 0, tomada4x: 0, arc: {}, chuveiro: {} }, x = 0, y = [], z = 0;
s.forEach(function (J, K) {
var L = b(J).replace(/\s+/g, " ").trim(); if (!L) { r = false; return; }
if (/^(legenda|simbologia|convencoes)\b/i.test(L)) { r = true; z++; return; }
var M = d.exec(L);
var N = /^(?:C\s*-?\s*)?(\d{1,3})\b/i.exec(L);
var O = e.exec(L), P = f.exec(L), Q = g.exec(L.replace(f, " ").replace(e, " "));
if (M && !(N && O && P)) {
var R = M[1].toUpperCase().replace(/\s|-/g, "");
if (/quadro|carga|qgbt|^\s*q[dgfl]/i.test(L)) {
if (!u[R]) { u[R] = { nome: R, circuitos: [], totalW: null, linha: K + 1, dr: [], dps: 0 }; t.push(u[R]); }
else if (u[R].circuitos.length) y.push("quadro " + R + " aparece de novo na linha " + (K + 1) + ": circuitos repetidos não somam");
v = u[R]; r = false;
return;
}
}
if (/\bDPS\b/i.test(L)) { var S = /(\d+)\s*x\s*DPS|DPS[^0-9]*\b(\d)\s*(?:un|p[cç])/i.exec(L); var T = S ? +(S[1] || S[2]) : 1; if (v) v.dps += T; else x += T; return; }
if (v && /\b(I?DR)\b/.test(L) && /mA/i.test(L)) {
var U = /(\d{2,3})\s*A\b/.exec(L), V = /(\d{2,3})\s*mA/i.exec(L);
v.dr.push({ corrente: U ? +U[1] : null, mA: V ? +V[1] : null, polos: l(L) || (/(?:4|tetra)\s*P/i.test(L) ? 4 : 2), linha: K + 1 });
if (!(N && O && P)) return;
}
if (v && /^total/i.test(L) && O) { v.totalW = m(O); return; }
if (v && N && O && P && Q) {
var W = N[1];
if (v.circuitos.some(function (aa) { return aa.id === W; })) return;
var X = L.slice(N[0].length).replace(e, "|").split("|")[0].trim();
v.circuitos.push({ id: W, desc: X, potW: m(O), secao: c(P[1]), disjA: +Q[1], polos: l(L) || 1, dr: /\bDR\b|IDR/.test(L), linha: K + 1, texto: L });
return;
}
if (r || j.test(L)) { z++; return; }
var Y, Z;
Z = /\bARC\s*-?\s*(\d{4,5})\b/gi; while ((Y = Z.exec(L))) w.arc[Y[1]] = (w.arc[Y[1]] || 0) + 1;
Z = /\bCHU\s*-?\s*(\d{4})\s*W?\b/gi; while ((Y = Z.exec(L))) w.chuveiro[Y[1]] = (w.chuveiro[Y[1]] || 0) + 1;
Z = /\((2|4)\s*x\)/gi; while ((Y = Z.exec(L))) { if (Y[1] === "2") w.tomada2x++; else w.tomada4x++; }
var _ = L.replace(/\bCHU\s*-?\s*\d{4}\s*W?\b/gi, " ");
if (!/mm|\bA\b|disj|circ/i.test(_)) { Z = /(?:^|\s)(\d{1,3})\s*W\b/g; while ((Y = Z.exec(_))) { var $ = +Y[1]; if ($ >= 5 && $ <= 400) w.luz[$] = (w.luz[$] || 0) + 1; } }
});
t.forEach(function (J) {
J.somaW = J.circuitos.reduce(function (K, L) { return K + L.potW; }, 0);
if (J.totalW != null && Math.abs(J.totalW - J.somaW) > Math.max(1, 0.01 * J.totalW)) y.push("quadro " + J.nome + ": TOTAL escrito " + J.totalW + " W ≠ soma dos circuitos " + J.somaW + " W (confira a tabela)");
if (!J.circuitos.length) y.push("quadro " + J.nome + " sem circuitos legíveis no texto");
});
var A = {}, B = {}, C = {};
t.forEach(function (J) {
J.circuitos.forEach(function (K) {
var L = K.disjA + "A " + K.polos + "P"; A[L] = A[L] || { corrente: K.disjA, polos: K.polos, n: 0, quadros: [] }; A[L].n++; if (A[L].quadros.indexOf(J.nome) < 0) A[L].quadros.push(J.nome);
var M = String(K.secao); B[M] = B[M] || { secao: K.secao, circuitos: 0, comprimento: null, pendente: "o PDF não traz o comprimento dos condutores: medir na planta ou informar" }; B[M].circuitos++;
});
J.dr.forEach(function (K) { var L = (K.corrente || "?") + "A " + (K.mA || "?") + "mA " + K.polos + "P"; C[L] = C[L] || { corrente: K.corrente, mA: K.mA, polos: K.polos, n: 0 }; C[L].n++; });
x += J.dps;
});
var D = Object.keys(w.luz).reduce(function (J, K) { return J + w.luz[K]; }, 0);
var E = [], F = 0;
function G(J, K, L, M, N, O) { var P = { id: "ele" + (++F), classe: "PDF-ELETRICO", nome: L, tipoNome: "", papel: J, disciplina: "eletrica", sub: K || "", qto: M || {}, qtoFonte: {}, ambientes: [], ambientesCat: [], externo: null, camadas: [], materiais: [], psets: {}, porque: N }; if (O) for (var Q in O) P[Q] = O[Q]; E.push(P); }
t.forEach(function (J) { G("quadro-eletrico", "", "Quadro " + J.nome, {}, "quadro de cargas «" + J.nome + "» (linha " + J.linha + " do texto do PDF), " + J.circuitos.length + " circuito(s)"); });
t.forEach(function (J) { J.circuitos.forEach(function (K) { G("disjuntor", K.disjA + "A-" + K.polos + "P", "Disjuntor " + K.polos + "P " + K.disjA + " A — " + J.nome + " circ. " + K.id, {}, "quadro " + J.nome + ", circuito " + K.id + ": disjuntor " + K.disjA + " A, " + K.polos + " polo(s) (linha " + K.linha + ")"); }); });
Object.keys(B).forEach(function (J) { G("cabo", "", "Cabo " + J + " mm²", {}, B[J].circuitos + " circuito(s) com seção " + J + " mm²; comprimento PENDENTE (o PDF não diz)", { psets: { Projeto: { secao: B[J].secao } } }); });
Object.keys(w.luz).forEach(function (J) { for (var K = 0; K < w.luz[J]; K++) G("luminaria", J + "W", "Ponto de luz " + J + " W", {}, "rótulo «" + J + "W» na planta"); });
for (var H = 0; H < w.tomada2x; H++) G("tomada", "10A", "Tomada dupla (2x)", {}, "rótulo «(2x)» na planta", { modulos: 2 });
for (var I = 0; I < w.tomada4x; I++) G("tomada", "10A", "Tomada quádrupla (4x)", {}, "rótulo «(4x)» na planta", { modulos: 4 });
return {
ok: true, fonte: "pdf-eletrico", quadros: t, pontos: w, avisos: y, linhasLegenda: z,
quantidades: {
quadros: t.length, disjuntores: Object.keys(A).map(function (J) { return A[J]; }).sort(function (J, K) { return J.corrente - K.corrente || J.polos - K.polos; }),
dr: Object.keys(C).map(function (J) { return C[J]; }), dps: x, cabos: Object.keys(B).map(function (J) { return B[J]; }).sort(function (J, K) { return J.secao - K.secao; }),
pontosLuz: D, tomadas2x: w.tomada2x, tomadas4x: w.tomada4x,
arCondicionado: w.arc, chuveiros: w.chuveiro
},
elementos: E, espacos: [], modelo: { pavimentos: [] }, cobertura: { fonte: "pdf-eletrico", elementos: E.length }
};
}
var o = { ler: n };
a.ProjEletr = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : globalThis);
