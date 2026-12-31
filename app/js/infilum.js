/*RA:5fb329245147fc7336fee397c8c5dd5d:6ff3c938830dd02f9e5b4beb5ebf2433*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("InfIlumCalc", "./infilumcalc.js"); }
function e(B) { return Array.isArray(B) ? B : []; }
function f(B) { return B == null ? "" : String(B); }
function g(B) { return typeof B === "number" && isFinite(B); }
function h(B, C) { if (B == null || B === "") return C; var D = Number(String(B).replace(",", ".")); return isFinite(D) ? D : C; }
function i(B) { return Math.round(B * 1e4) / 1e4; }
var j = 256 * 1024;
var k = ["infIluminacao", "infIluminacaoApagar"];
function l(B) { return !!B && typeof B.op === "string" && k.indexOf(B.op) >= 0; }
var m = { espacamento: [1, 200], recuo: [-5, 20], altura: [2, 40], braco: [0, 8], inclinacao: [-15, 45], primeiro: [0, 200], maxDesloc: [0, 50], larguraPistaE: [0, 30], larguraPistaD: [0, 30], larguraCalcE: [0, 15], larguraCalcD: [0, 15], passoGrade: [0.1, 5], fm: [0.01, 1], lmReal: [1, 1e6] };
var n = { espacamento: "Espaçamento entre postes (m)", recuo: "Recuo da borda da pista ao poste (m)", altura: "Altura de montagem (m)", braco: "Projeção do braço (m)", inclinacao: "Inclinação da luminária (°)", primeiro: "1º poste a partir do início (m)", maxDesloc: "Deslocamento máximo para fugir de acesso/árvore (m)",
larguraPistaE: "Pista à esquerda (m)", larguraPistaD: "Pista à direita (m)", larguraCalcE: "Calçada à esquerda (m)", larguraCalcD: "Calçada à direita (m)", passoGrade: "Passo da grade (m)", fm: "Fator de manutenção (0 a 1)", lmReal: "Fluxo real da luminária (lm)" };
function o(B) {
if (!B || typeof B !== "object") return false;
if (!Array.isArray(B.angV) || !Array.isArray(B.angH) || !Array.isArray(B.cd)) return false;
if (B.angV.length < 2 || B.angH.length < 1 || B.cd.length !== B.angV.length * B.angH.length || B.cd.length > 40000) return false;
return B.cd.every(function (C) { return g(C) && C >= 0; }) && B.angV.every(g) && B.angH.every(g);
}
function p(B) {
B = B || {}; if (B.id == null || B.eixoId == null || B.eixoId === "") return null;
var C = { op: "infIluminacao", id: String(B.id), eixoId: String(B.eixoId), disposicao: B.disposicao === "bilateral" || B.disposicao === "alternada" ? B.disposicao : "unilateral", lado: B.lado === "D" ? "D" : "E" };
if (f(B.nome)) C.nome = f(B.nome).slice(0, 80);
Object.keys(m).forEach(function (J) { var K = h(B[J], NaN); if (g(K)) C[J] = i(Math.min(m[J][1], Math.max(m[J][0], K))); });
["s0", "s1"].forEach(function (J) { var K = h(B[J], NaN); if (g(K)) C[J] = i(K); });
var D = e(B.evitar), E = [], F;
if (D.length && Array.isArray(D[0])) D.forEach(function (J) { E.push(i(h(J[0], 0)), i(h(J[1], 0)), i(h(J[2], 1))); }); else D.forEach(function (J) { E.push(i(h(J, 0))); });
if (E.length && E.length % 3 === 0 && E.length <= 3000 && E.every(g)) C.evitar = E;
if (B.fot && o(B.fot)) {
var G = B.fot; C.fot = { formato: f(G.formato).slice(0, 8), nome: f(G.nome).slice(0, 120), tipo: "C", angV: G.angV.slice(), angH: G.angH.slice(), cd: G.cd.map(function (J) { return i(J); }), lm: g(h(G.lm, NaN)) ? h(G.lm, 0) : null, pot: g(h(G.pot, NaN)) ? h(G.pot, 0) : null, mult: g(h(G.mult, NaN)) ? h(G.mult, 1) : 1, simetria: f(G.simetria).slice(0, 20), absoluta: !!G.absoluta };
}
["requisito", "reqCalcada"].forEach(function (J) {
var K = B[J]; if (K && typeof K === "object") { var L = { classe: f(K.classe).slice(0, 40), fonte: f(K.fonte).slice(0, 200) }; ["EmedMin", "U0Min"].forEach(function (M) { var N = h(K[M], NaN); if (g(N)) L[M] = N; }); C[J] = L; }
});
if (B.rede && typeof B.rede === "object") {
var H = B.rede, I = { fases: H.fases === "3" || H.fases === 3 ? "3" : "1", tipo: H.tipo === "aerea" ? "aerea" : "subterranea" };
["V", "fp", "secao", "rho", "potencia", "maxPostes", "quedaMax"].forEach(function (J) { var K = h(H[J], NaN); if (g(K)) I[J] = K; });
C.rede = I;
}
return C;
}
function q(B) { return { op: "infIluminacaoApagar", id: "ap" + String(B) + "-" + Date.now().toString(36), alvo: String(B) }; }
function r(B) {
if (!l(B)) return undefined;
var C; try { C = JSON.stringify(B).length; } catch (E) { return false; }
if (C > j || B.id == null) return false;
if (B.op === "infIluminacaoApagar") return B.alvo != null;
if (B.eixoId == null || B.eixoId === "") return false;
if (B.disposicao !== "unilateral" && B.disposicao !== "bilateral" && B.disposicao !== "alternada") return false;
if (B.lado !== "E" && B.lado !== "D") return false;
var D; for (D in m) { if (B[D] != null && !(g(B[D]) && B[D] >= m[D][0] && B[D] <= m[D][1])) return false; }
if (B.fot != null && !o(B.fot)) return false;
if (B.evitar != null && !(Array.isArray(B.evitar) && B.evitar.length % 3 === 0 && B.evitar.every(g))) return false;
if (B.nome != null && (typeof B.nome !== "string" || B.nome.length > 80)) return false;
return true;
}
function s(B) {
var C = {}, D = [];
e(B).forEach(function (F) {
if (!F || typeof F.op !== "string") return;
if (F.op === "infIluminacao" && F.id != null) { if (!C[F.id]) D.push(String(F.id)); C[F.id] = F; }
else if (F.op === "infIluminacaoApagar" && F.alvo != null) { delete C[F.alvo]; D = D.filter(function (G) { return G !== String(F.alvo); }); }
});
var E = {}; return D.filter(function (F) { if (E[F] || !C[F]) return false; E[F] = 1; return true; }).map(function (F) { return C[F]; });
}
function t(B, C) { var D = {}, E; for (E in B) D[E] = B[E]; for (E in C) D[E] = C[E]; return p(D); }
function u(B, C) {
var D = c(), E = null;
e(B).forEach(function (G) {
if (!G || typeof G.op !== "string") return;
if (G.op === "infEixo" && String(G.id) === String(C)) E = G;
else if (G.op === "infEixoApagar" && String(G.alvo) === String(C)) E = null;
});
if (!E || !D) return null;
var F = D.calcular(E); return F && F.ok ? F : null;
}
function v(B, C) {
var D = d(), E = { tipo: "iluminacao", id: String(B.id), nome: f(B.nome) || "Iluminação viária", op: B, ok: false, avisos: [], pendencias: [] }, F = u(C, B.eixoId);
if (!F) { E.pendencias.push("pendente: eixo " + f(B.eixoId) + " não existe ou não calcula (INF-3)."); return E; }
E.A = F;
var G = D.postes(F, B); E.postes = G; E.avisos = E.avisos.concat(G.avisos); E.pendencias = E.pendencias.concat(G.pendencias);
if (!G.ok) return E;
var H = D.calcular(F, B, G); E.fotometria = H; E.avisos = E.avisos.concat(e(H.avisos)); E.pendencias = E.pendencias.concat(e(H.pendencias));
var I = D.rede(G, B, B.fot); E.rede = I; E.avisos = E.avisos.concat(e(I.avisos)); E.pendencias = E.pendencias.concat(e(I.pendencias));
E.pendencias.push("NBR 5101: não verificado contra a norma — o exemplar não está na biblioteca; classe de via e valores mínimos são premissa do projetista, fonte não conferida.");
E.pendencias.push("SINAPI: composições pendentes (nenhum código é escolhido pelo programa).");
E.ok = true; return E;
}
function w(B) { return s(B).map(function (C) { try { return v(C, B); } catch (D) { return { tipo: "iluminacao", id: String(C.id), nome: f(C.nome) || "Iluminação viária", op: C, ok: false, avisos: ["Falha ao calcular: " + (D && D.message ? D.message : D)], pendencias: [] }; } }); }
var x = {
nome: "infIlum",
valida: r,
aplicar: function (B, C) {
if (!l(B)) { if (B && C && (B.op === "infEixo" || B.op === "infEixoApagar") && B.id != null) (C.__ilumEixos = C.__ilumEixos || []).push(B); return false; }
if (B.id == null || r(B) !== true) return false;
if (C) (C.__ilumOps = C.__ilumOps || []).push(B); return true;
},
fim: function (B, C) {
if (!B || !C || !B.__ilumOps || !B.__ilumOps.length) return;
try { Object.defineProperty(C, "infIlum", { value: { ops: B.__ilumOps.concat(e(B.__ilumEixos)) }, enumerable: false, configurable: true, writable: true }); } catch (D) {}
}
};
function y() {
var B = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (D) { return null; } })() : null);
if (!B || !B.estender) return false;
B.estender(x);
var C = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (D) { return null; } })() : null);
if (C && C.registrar) C.registrar();
return true;
}
y();
function z(B, C) {
var D = B && B.infIlum && B.infIlum.ops; if (!D || !D.length) return [];
var E = d(); return E ? E.linhasOrc(w(D), C) : [];
}
var A = { VERSAO: 1, OPS: k, FAIXA: m, ROTULO: n, ehIlum: l, opIlum: p, opApagar: q, valida: r, ultimas: s, ajustar: t, eixoDe: u, resolver: v, resolverTodas: w, linhasOrcDe: z, registrar: y, LIMITE: j };
a.InfIlum = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
