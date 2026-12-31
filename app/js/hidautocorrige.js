/*RA:5d516e0c8e8bcbc0bb42a4cb7bf3119e:792a8be477e4e09f46f40e155057c56c*/
(function (a) {
"use strict";
function b(w) { return Array.isArray(w) ? w : []; }
function c(w, x) { if (w === null || w === undefined || w === "") return x; var y = Number(w); return isFinite(y) ? y : x; }
function d(w) { return w == null ? "" : String(w); }
function e(w) { return w == null ? w : JSON.parse(JSON.stringify(w)); }
var f = 1e-6;
var g = 3;
var h = 40;
var i = 0.20;
var j = 120;
var k = ["inclinacao", "bitola"];
var l = /acima da tabela|sem dn que atenda|nenhum dn|maior dn|n[aã]o h[aá] dn|capacidade.*(esgot|insuficiente)/i;
function m(w) { return JSON.stringify(b(w).map(function (x) { return [x.op, x.id, x.dn, x.diametro, x.peca]; })); }
function n(w) { return b(w).filter(function (x) { return x && x.id != null && (x.op === "instAlterar" || x.op === "peca"); }); }
function o(w) {
var x = {};
b(w && w.verificacoes).forEach(function (y) {
if (y.status !== "reprovado") return;
var z = (b(y.passos).join(" ") + " " + d(y.nome));
if (l.test(z)) x[d(y.alvo)] = z;
});
b(w && w.avisos).forEach(function (y) {
if (y.gravidade !== "erro" || !l.test(d(y.texto))) return;
b(y.elementos).forEach(function (z) { x[d(z)] = d(y.texto); });
});
return x;
}
function p(w, x, y) {
if (!w || !w.p1 || !w.p2) return null;
var z = w.p2.x - w.p1.x, A = w.p2.z - w.p1.z, B = Math.sqrt(z * z + A * A);
if (!(B > f)) return null;
var C = -A / B * y, D = z / B * y, E = q(w) + i;
var F = e(w); delete F.avisos; delete F.comprimento; delete F.comprimentoH; delete F.desnivel; delete F.inclinacao; delete F.vertical; delete F.diametro; delete F.aplicacaoAuto;
F.op = "trecho"; F.id = d(w.id) + "-b";
F.p1 = { x: Math.round((w.p1.x + C * E) * 10000) / 10000, y: w.p1.y, z: Math.round((w.p1.z + D * E) * 10000) / 10000 };
F.p2 = { x: Math.round((w.p2.x + C * E) * 10000) / 10000, y: w.p2.y, z: Math.round((w.p2.z + D * E) * 10000) / 10000 };
delete F.continua; delete F.tomada;
return F;
}
function q(w) { return c(w && w.dn, 100) / 1000; }
var r = /DN do modelo (\d+) < DN de confer[eê]ncia (\d+)/i;
function s(w) {
var x = [];
b(w && w.verificacoes).forEach(function (y) {
if (y.status !== "reprovado") return;
var z = r.exec(b(y.passos).join(" ")); if (!z) return;
var A = Number(z[1]), B = Number(z[2]);
if (B > A) x.push({ op: "instAlterar", id: d(y.alvo), dn: B });
});
return x;
}
function t(w, x) {
var y = {}, z = [];
w.concat(x).forEach(function (A) { var B = A.id; if (y[B] == null) { y[B] = A; z.push(B); } else if (c(A.dn, 0) > c(y[B].dn, 0)) y[B] = A; });
return z.map(function (A) { return y[A]; });
}
function u(w, x) {
x = x || {};
var y = Math.max(1, Math.round(c(x.voltas, g))), z = Math.max(1, Math.round(c(x.corrigirMax, h)));
var A = { ok: false, convergiu: false, voltas: 0, aplicadas: [], corrigidos: [], duplicados: [], pendencias: [], resultado: null, relatorio: [] };
if (!w || typeof w.calcular !== "function" || typeof w.aplicarOps !== "function") { A.pendencias.push({ chave: "autocorrecao.io", motivo: "sem calcular/aplicar: a autocorreção não rodou" }); return A; }
var B = {}, C = null, D, E = b(x.tipos).length ? x.tipos : k;
function F() { return b(w.achados()).filter(function (T) { return T && T.correcao && T.correcao.tipo !== "caixaReligar" && T.gravidade !== "info" && E.indexOf(T.tipo) >= 0; }).slice(0, z); }
for (D = 1; D <= y; D++) {
A.voltas = D;
C = w.calcular(); if (!C) { A.pendencias.push({ chave: "autocorrecao.calculo", motivo: "o cálculo falhou na volta " + D }); break; }
var G = false;
var H = t(n(C.ops), s(C));
if (H.length) {
var I = m(H);
if (B[I]) { A.relatorio.push("Volta " + D + ": as mesmas " + H.length + " alteração(ões) de DN voltaram — o modelo não aceita (peça travada?); parei para não girar em falso."); A.pendencias.push({ chave: "autocorrecao.dn", motivo: "as alterações de DN calculadas não ficam no modelo (peça travada, fixada ou id inexistente)", ids: H.map(function (T) { return T.id; }) }); break; }
B[I] = 1;
if (w.aplicarOps(H, "Autocorreção: DN")) { G = true; A.aplicadas.push({ volta: D, tipo: "dn", qtd: H.length, ids: H.map(function (T) { return T.id; }) }); A.relatorio.push("Volta " + D + ": " + H.length + " DN corrigido(s) pelo cálculo."); }
else A.pendencias.push({ chave: "autocorrecao.dn", motivo: "o editor recusou as alterações de DN da volta " + D });
}
var J = []; b(C.avisos).forEach(function (T) { if (T && T.gravidade === "erro" && /^ap-x/.test(d(T.id)) && T.corrigir) b(T.corrigir.ops).forEach(function (U) { if (U) J.push(U); }); });
if (J.length) {
var K = "ap:" + m(J);
if (!B[K]) {
B[K] = 1;
if (w.aplicarOps(J, "Autocorreção: inspeção do pluvial")) { G = true; A.aplicadas.push({ volta: D, tipo: "pluvial_inspecao", qtd: J.length, ids: J.map(function (T) { return T.id; }) }); A.relatorio.push("Volta " + D + ": " + J.length + " inspeção(ões) de pluvial lançada(s) nos nós que a NBR 10844 exige."); }
else A.pendencias.push({ chave: "autocorrecao.pluvial", motivo: "o editor recusou as inspeções do pluvial da volta " + D });
}
}
if (typeof w.achados === "function" && typeof w.propor === "function") {
var L = F(), M = 0;
for (var N = 0; N < L.length; N++) {
var O = w.propor(L[N]);
if (O && O.ok && b(O.ops).length) {
if (w.aplicarOps(O.ops, "Autocorreção: " + d(L[N].titulo))) { M++; G = true; A.corrigidos.push({ volta: D, chave: L[N].chave, titulo: L[N].titulo, texto: O.texto || L[N].correcao.texto }); }
L = F(); N = -1;
if (M >= z) break;
} else if (O && !O.ok) A.pendencias.push({ chave: "corrigir." + d(L[N].chave), motivo: d(O.motivo) || "correção recusada", ids: L[N].ids || [] });
}
if (M) A.relatorio.push("Volta " + D + ": " + M + " correção(ões) automática(s) (inclinação, bitola, ponta).");
}
if (!G) { A.convergiu = true; break; }
}
C = w.calcular() || C;
if (x.duplicar !== false && typeof w.trecho === "function") {
var P = o(C), Q = Object.keys(P), R = [];
Q.forEach(function (T) {
var U = w.trecho(T); if (!U) return;
var V = null;
[1, -1].forEach(function (W) {
if (V) return;
var X = p(U, q(U), W); if (!X) return;
if (typeof w.livre === "function" && !w.livre(X.p1, X.p2)) return;
V = X;
});
if (!V) { A.pendencias.push({ chave: "autocorrecao.duplicar." + T, motivo: "o maior DN não atende " + T + " e não há caminho livre para uma 2ª linha ao lado (" + P[T].slice(0, j) + ")", ids: [T] }); return; }
if (w.aplicarOps([V], "Autocorreção: 2ª linha")) { R.push(V); A.duplicados.push({ de: T, nova: V.id, dn: V.dn }); }
});
if (R.length) { A.relatorio.push(R.length + " 2ª linha(s) paralela(s) pelo limite de capacidade do maior DN: " + R.map(function (T) { return T.id; }).join(", ") + " — a contribuição deve ser DIVIDIDA entre as duas (conferir a ligação a montante)."); C = w.calcular() || C; }
}
A.resultado = C;
b(C && C.verificacoes).forEach(function (T) { if (T.status === "reprovado") A.pendencias.push({ chave: "reprovado." + d(T.alvo), motivo: d(T.nome) + ": " + b(T.passos).slice(0, 2).join(" — "), ids: [T.alvo] }); });
b(C && C.avisos).forEach(function (T) { if (T.gravidade === "erro") A.pendencias.push({ chave: "aviso." + d(T.id), motivo: d(T.texto), ids: T.elementos || [] }); });
b(C && C.pendencias).forEach(function (T) { A.pendencias.push({ chave: "pendencia." + d(T.chave), motivo: d(T.motivo || T.texto), ids: [] }); });
var S = {}; A.pendencias = A.pendencias.filter(function (T) { var U = T.chave + "|" + T.motivo; if (S[U]) return false; S[U] = 1; return true; });
A.ok = !!C && !b(C.verificacoes).some(function (T) { return T.status === "reprovado"; }) && !b(C.avisos).some(function (T) { return T.gravidade === "erro"; });
A.convergiu = A.convergiu || (n(C && C.ops).length === 0 && s(C).length === 0);
A.relatorio.push(A.ok ? "Dimensionamento sem reprovação depois de " + A.voltas + " volta(s)." : "Depois de " + A.voltas + " volta(s) ainda há " + A.pendencias.length + " ponto(s) para o projetista (ver pendências).");
return A;
}
var v = { VERSAO: 1, rodar: u, duplicarTrecho: p, semCapacidade: o, VOLTAS: g };
a.HidAutoCorrigir = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
