/*RA:ca69852726030bf02b69ad9cf2c976ad:4a8ca3d56c29a8671806f4f1e6832b53*/
(function (a) {
"use strict";
function b(s) { return s == null ? "" : String(s); }
function c(s) { return Object.prototype.toString.call(s) === "[object Array]" ? s : []; }
function d(s) { s = Number(s); return isFinite(s) ? s : 0; }
function e(s) { return Math.round(d(s) * 100) / 100; }
function f(s) {
if (a.Util && Util.normalizar) return Util.normalizar(s);
return b(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
}
function g(s) {
if (a.Util && Util.unidadeChave) return Util.unidadeChave(s);
return f(s).replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
}
function h(s) {
s = b(s).toUpperCase();
if (a.OrcBases && OrcBases.familia) return OrcBases.familia(s);
return s === "SINAPI_DES" ? "SINAPI" : s;
}
var i = {};
("a o as os e ou de da do das dos em na no nas nos com sem para por pelo pela ate sob sobre " +
"inclusive incluso inclui exclusive tipo conforme projeto fornecimento execucao servico servicos " +
"composicao representativa utilizado utilizada utilizando ref referencia unid un und").split(" ").forEach(function (s) { i[s] = 1; });
var j = {};
("aplicacao execucao instalacao assentamento fornecimento demolicao remocao retirada montagem desmontagem " +
"fabricacao preparo lancamento colocacao limpeza recuperacao reparo substituicao transporte carga " +
"acrescimo regularizacao marcacao locacao escavacao reaterro").split(" ").forEach(function (s) { j[s] = 1; });
var k = {};
("pvc cpvc ppr pead concreto ferro aco cobre aluminio madeira ceramico ceramica poliester polietileno vidro inox " +
"latao bronze galvanizado fibrocimento gesso granito marmore porcelanato borracha emborrachado").split(" ").forEach(function (s) { k[s] = 1; });
function l(s) {
var t = parseFloat(String(s).replace(",", "."));
return isFinite(t) ? String(Math.round(t * 10000) / 10000) : "";
}
function m(s) {
if (s.length > 5 && /oes$/.test(s)) return s.slice(0, -3) + "ao";
if (s.length > 5 && /aes$/.test(s)) return s.slice(0, -3) + "ao";
if (s.length > 4 && /s$/.test(s) && !/ss$/.test(s)) return s.slice(0, -1);
return s;
}
function n(s) {
var t = f(s);
t = t.replace(/\baf[_\s]*\d{1,2}\/\d{2,4}(_p)?\b/g, " ");
t = t.replace(/(\d+)\s+(\d+)\/(\d+)/g, function (B, C, D, E) { return " " + (Number(C) + Number(D) / Number(E)) + " "; });
t = t.replace(/(\d+)\/(\d+)/g, function (B, C, D) { return Number(D) ? " " + (Number(C) / Number(D)) + " " : " "; });
var u = {}, v = [];
(t.match(/\d+(?:[.,]\d+)?/g) || []).forEach(function (B) {
var C = l(B);
if (C && !u[C]) { u[C] = 1; v.push(C); }
});
var w = {}, x = [];
t.replace(/\d+(?:[.,]\d+)?/g, " ").split(/[^a-z]+/).forEach(function (B) {
if (B.length < 3 || i[B]) return;
B = m(B);
if (w[B]) return;
w[B] = 1; x.push(B);
});
var y = x[0] || "", z = (j[y] && x[1]) ? x[1] : "";
var A = x.filter(function (B) { return k[B]; });
return { palavras: x, numeros: v, nucleo: y, objeto: z, materiais: A };
}
function o(s, t) {
if (!s.palavras.length || !t.palavras.length) return -1;
var u = {}, v = {}, w = 0, x;
for (x = 0; x < s.palavras.length; x++) u[s.palavras[x]] = 1;
for (x = 0; x < t.palavras.length; x++) v[t.palavras[x]] = 1;
if (s.nucleo !== t.nucleo) return -1;
if (s.objeto && !v[s.objeto]) return -1;
if (t.objeto && !u[t.objeto]) return -1;
if (s.materiais.length && t.materiais.length && !s.materiais.some(function (D) { return v[D]; })) return -1;
for (x = 0; x < s.palavras.length; x++) if (v[s.palavras[x]]) w++;
var y = (2 * w) / (s.palavras.length + t.palavras.length);
y = 0.5 * y + 0.5 * (w / Math.min(s.palavras.length, t.palavras.length));
var z = {}, A = 0;
for (x = 0; x < t.numeros.length; x++) z[t.numeros[x]] = 1;
for (x = 0; x < s.numeros.length; x++) { if (z[s.numeros[x]]) A++; else return -1; }
var B = Math.max(s.numeros.length, t.numeros.length);
var C = B ? A / B : 1;
return 0.75 * y + 0.25 * C;
}
function p(s) {
var t = f(s && (s.tipoItem || s.tipo || s.categoria));
if (t.indexOf("insumo") !== -1) return "insumo";
if (t.indexOf("compos") !== -1) return "composicao";
return "";
}
var q = { MIN_NOTA: 0.6, NOTA_ALTA: 0.8, RAZAO_MAX: 5, decompor: n, nota: o, tipoDe: p };
q.indexar = function (s) {
return c(s).filter(function (t) { return t && c(t.itens).length; }).map(function (t) {
var u = {}, v = new Array(t.itens.length), w = new Array(t.itens.length);
t.itens.forEach(function (x, y) {
var z = n(x.descricao);
v[y] = z; w[y] = g(x.unidade);
z.palavras.forEach(function (A) { (u[A] = u[A] || []).push(y); });
});
return { fonte: b(t.fonte).toUpperCase(), label: b(t.label || t.fonte), competencia: b(t.competencia), uf: b(t.uf),
itens: t.itens, dec: v, uks: w, inv: u };
});
};
function r(s, t) {
if (a.OrcBases && OrcBases.precoNaBase) { var u = OrcBases.precoNaBase(s, t); return u ? d(u.unit) : 0; }
return d(t && t.custoUnitario);
}
q.equivalentes = function (s, t, u) {
u = u || {};
var v = u.minNota != null ? u.minNota : q.MIN_NOTA;
var w = g(s && s.unidade);
var x = h(b(s && (s.baseFonte || s.origem)));
var y = n(s && s.descricao), z = p(s);
if (!w || !y.palavras.length) return [];
var A = [];
c(t).forEach(function (B) {
if (x && h(B.fonte) === x) return;
var C = {}, D = Math.max(50, B.itens.length * 0.15), E = [];
y.palavras.forEach(function (O) {
var P = B.inv[O]; if (!P || P.length > D) return;
for (var Q = 0; Q < P.length; Q++) { var R = P[Q]; if (C[R] === undefined) { C[R] = 0; E.push(R); } C[R]++; }
});
E.sort(function (O, P) { return C[P] - C[O]; });
var F = null;
for (var G = 0; G < E.length && G < 400; G++) {
var H = E[G], I = B.itens[H];
if (B.uks[H] !== w) continue;
var J = p(I);
if (z && J && z !== J) continue;
var K = b(I.fonteRef).toUpperCase();
if (x && K && h(K) === x) continue;
var L = o(y, B.dec[H]);
if (L < v) continue;
var M = r(s, I);
if (!(M > 0)) continue;
var N = d(s.custoUnitario);
if (N > 0 && (M > N * q.RAZAO_MAX || M < N / q.RAZAO_MAX)) continue;
if (!F || L > F.nota || (L === F.nota && b(I.descricao).length < b(F.descricao).length)) {
F = { fonte: B.fonte, label: B.label, competencia: B.competencia, uf: B.uf, codigo: b(I.codigo), descricao: b(I.descricao),
unidade: b(I.unidade), preco: e(M), nota: Math.round(L * 100) / 100 };
}
}
if (F) { F.confianca = F.nota >= q.NOTA_ALTA ? "alta" : "media"; A.push(F); }
});
A.sort(function (B, C) { return B.preco - C.preco; });
return A;
};
q.faixa = function (s) {
var t = c(s).map(d).filter(function (v) { return v > 0; }).sort(function (v, w) { return v - w; });
if (!t.length) return null;
var u = t.length % 2 ? t[(t.length - 1) / 2] : (t[t.length / 2 - 1] + t[t.length / 2]) / 2;
return { n: t.length, min: e(t[0]), mediana: e(u), max: e(t[t.length - 1]) };
};
q.mapa = function (s, t, u) {
u = u || {};
var v = [], w = 0, x = 0, y = 0, z = 0;
var A = u.tolerancia != null ? u.tolerancia : 0.15;
c(s).forEach(function (B) {
var C = B.item || B;
var D = g(C.unidade) ? q.equivalentes(C, t, u) : [];
if (!g(C.unidade)) z++;
var E = q.faixa(D.map(function (I) { return I.preco; }));
var F = d(B.custoUnitario != null ? B.custoUnitario : C.custoUnitario);
var G = "", H = null;
if (E && F > 0) {
H = (F / E.mediana - 1) * 100;
if (F > E.max * (1 + A)) { G = "acima"; y++; }
else if (F < E.min * (1 - A)) { G = "abaixo"; x++; }
else G = "dentro";
}
if (D.length) w++;
v.push({ etapaId: B.etapaId || "", itemId: B.itemId || C.id || "", numero: b(B.numero), codigo: b(C.codigo), descricao: b(C.descricao),
unidade: b(C.unidade), quantidade: d(B.quantidade != null ? B.quantidade : C.quantidade), fonte: b(C.baseFonte || C.origem).toUpperCase(),
atual: e(F), equivalentes: D, faixa: E, posicao: G, pctMediana: H });
});
return { linhas: v, total: v.length, comReferencia: w, semReferencia: v.length - w, acima: y, abaixo: x, semUnidade: z,
bases: c(t).map(function (B) { return { fonte: B.fonte, label: B.label, itens: B.itens.length }; }), tolerancia: A };
};
a.OrcEquiv = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
