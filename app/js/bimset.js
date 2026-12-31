/*RA:6c722fff65b91f918e6306cbcd06c738:f09b8530b06b81304a0e3aa3fa411998*/
(function (a) {
"use strict";
var b = typeof Map !== "undefined" ? new Map() : null;
function c(z) {
if (b && typeof z === "string") {
var A = b.get(z); if (A !== undefined) return A;
if (b.size >= 4000) b.clear();
var B = d(z); b.set(z, B); return B;
}
return d(z);
}
function d(z) {
var A = a.Util;
if (A && typeof A.normalizar === "function") return A.normalizar(z);
return String(z || "")
.toLowerCase()
.normalize("NFD").replace(/[̀-ͯ]/g, "")
.replace(/\s+/g, " ")
.trim();
}
function e(z) { return String(z == null ? "" : z); }
function f(z) { var A = +z; return isFinite(A) ? A : null; }
var g = [
{ chave: "tipo", rotulo: "Tipo IFC", tipo: "texto" },
{ chave: "nome", rotulo: "Nome", tipo: "texto" },
{ chave: "nomeIfc", rotulo: "Nome no modelo (IFC)", tipo: "texto" },
{ chave: "familia", rotulo: "Família/tipo", tipo: "texto" },
{ chave: "sistemaNome", rotulo: "Sistema", tipo: "texto" },
{ chave: "sistemaIfc", rotulo: "Sistema (IFC)", tipo: "texto" },
{ chave: "pavimento", rotulo: "Pavimento", tipo: "texto" },
{ chave: "disciplina", rotulo: "Disciplina", tipo: "texto" },
{ chave: "etapa", rotulo: "Etapa", tipo: "texto" },
{ chave: "codOrc", rotulo: "Código do orçamento", tipo: "texto" },
{ chave: "fase", rotulo: "Fase", tipo: "texto" },
{ chave: "tag", rotulo: "Tag", tipo: "texto" },
{ chave: "arquivo", rotulo: "Arquivo", tipo: "texto" },
{ chave: "globalId", rotulo: "GlobalId", tipo: "texto" },
{ chave: "qto.area", rotulo: "Área (m²)", tipo: "numero" },
{ chave: "qto.volume", rotulo: "Volume (m³)", tipo: "numero" },
{ chave: "qto.comprimento", rotulo: "Comprimento (m)", tipo: "numero" },
{ chave: "qto.contagem", rotulo: "Contagem", tipo: "numero" }
];
var h = {};
for (var i = 0; i < g.length; i++) h[g[i].chave] = g[i];
var j = [
{ chave: "e", rotulo: "é", valor: true, tipos: ["texto", "numero"] },
{ chave: "diferente", rotulo: "não é", valor: true, tipos: ["texto", "numero"] },
{ chave: "contem", rotulo: "contém", valor: true, tipos: ["texto"] },
{ chave: "comeca", rotulo: "começa com", valor: true, tipos: ["texto"] },
{ chave: "regex", rotulo: "casa com", valor: true, tipos: ["texto"] },
{ chave: ">=", rotulo: "maior ou igual", valor: true, tipos: ["numero"] },
{ chave: "<=", rotulo: "menor ou igual", valor: true, tipos: ["numero"] },
{ chave: "entre", rotulo: "entre", valor: true, tipos: ["numero"] },
{ chave: "definido", rotulo: "está preenchido", valor: false, tipos: ["texto", "numero"] },
{ chave: "indefinido", rotulo: "está vazio", valor: false, tipos: ["texto", "numero"] }
];
var k = {};
for (var l = 0; l < j.length; l++) k[j[l].chave] = j[l];
var m = 200;
function n(z, A) {
if (!z) return null;
var B = A.indexOf(".");
var C;
if (B < 0) C = z[A];
else {
var D = z[A.slice(0, B)];
C = D ? D[A.slice(B + 1)] : undefined;
}
if (C === undefined || C === null) return null;
if (typeof C === "string" && C.trim() === "") return null;
return C;
}
function o(z, A, B) {
var C = c(z), D = c(A);
if (B === "e") return C === D;
if (B === "contem") return D === "" ? true : C.indexOf(D) >= 0;
if (B === "comeca") return D === "" ? true : C.indexOf(D) === 0;
return false;
}
function p(z, A) {
var B = e(A && A.campo), C = e(A && A.oper);
var D = n(z, B);
if (C === "definido") return D !== null;
if (C === "indefinido") return D === null;
if (D === null) return false;
switch (C) {
case "e": return o(D, A.valor, "e") || (f(D) !== null && f(D) === f(A.valor));
case "diferente": return !(o(D, A.valor, "e") || (f(D) !== null && f(D) === f(A.valor)));
case "contem": return o(D, A.valor, "contem");
case "comeca": return o(D, A.valor, "comeca");
case "regex":
try { return new RegExp(e(A.valor), "i").test(c(D)); }
catch (M) { return false; }
case ">=": { var E = f(D), F = f(A.valor); return E !== null && F !== null && E >= F; }
case "<=": { var G = f(D), H = f(A.valor); return G !== null && H !== null && G <= H; }
case "entre": {
var I = f(D);
var J = f(Array.isArray(A.valor) ? A.valor[0] : null);
var K = f(Array.isArray(A.valor) ? A.valor[1] : null);
if (I === null || J === null || K === null) return false;
if (J > K) { var L = J; J = K; K = L; }
return I >= J && I <= K;
}
default: return false;
}
}
function q(z) {
var A = [];
if (!z || typeof z !== "object") return { ok: false, erros: ["A regra está vazia."] };
var B = e(z.op || "e");
if (B !== "e" && B !== "ou") A.push('A junção deve ser "e" ou "ou" — recebi "' + B + '".');
var C = (z.cond || []).concat(z.naoDe || []);
if (!C.length) A.push("A regra não tem nenhuma condição.");
for (var D = 0; D < C.length; D++) {
var E = C[D] || {}, F = e(E.campo), G = e(E.oper);
var H = "condição " + (D + 1);
if (F.indexOf("pset:") === 0) {
A.push(H + ': propriedade de pset ("' + F + '") ainda não pode ser usada em regra — ela não fica guardada no elemento, é lida do arquivo a cada clique.');
continue;
}
if (!F) { A.push(H + ": falta o campo."); continue; }
var I = h[F];
if (!I) { A.push(H + ': não conheço o campo "' + F + '".'); continue; }
var J = k[G];
if (!G) { A.push(H + ": falta o operador."); continue; }
if (!J) { A.push(H + ': não conheço a comparação "' + G + '".'); continue; }
if (J.tipos.indexOf(I.tipo) < 0) {
A.push(H + ': "' + J.rotulo + '" não vale para ' + (I.tipo === "numero" ? "número" : "texto") + ' (campo "' + I.rotulo + '").');
continue;
}
if (J.valor) {
if (G === "entre") {
if (!Array.isArray(E.valor) || f(E.valor[0]) === null || f(E.valor[1]) === null) {
A.push(H + ': "entre" precisa de dois números.');
}
} else if (E.valor === undefined || E.valor === null || e(E.valor).trim() === "") {
A.push(H + ": falta o valor da comparação.");
} else if (I.tipo === "numero" && f(E.valor) === null) {
A.push(H + ': "' + e(E.valor) + '" não é um número.');
} else if (G === "regex") {
var K = e(E.valor);
if (K.length > m) A.push(H + ": a expressão é longa demais (limite de " + m + " caracteres).");
else { try { new RegExp(K, "i"); } catch (L) { A.push(H + ": a expressão não é válida — " + L.message); } }
}
}
}
return { ok: A.length === 0, erros: A };
}
function r(z, A) {
var B = q(A);
if (!B.ok) return { ok: false, erros: B.erros, chaves: [], instaveis: 0, casaram: 0 };
var C = e(A.op || "e");
var D = A.cond || [], E = A.naoDe || [];
var F = [], G = {}, H = 0, I = 0;
for (var J = 0; J < (z || []).length; J++) {
var K = z[J];
if (!K) continue;
var L;
if (!D.length) L = true;
else if (C === "ou") {
L = false;
for (var M = 0; M < D.length; M++) if (p(K, D[M])) { L = true; break; }
} else {
L = true;
for (var N = 0; N < D.length; N++) if (!p(K, D[N])) { L = false; break; }
}
if (L) for (var O = 0; O < E.length; O++) if (p(K, E[O])) { L = false; break; }
if (!L) continue;
I++;
var P = e(K.chave);
if (!P || K.chaveInstavel) { H++; continue; }
if (G[P]) continue;
G[P] = 1; F.push(P);
}
return { ok: true, erros: [], chaves: F, casaram: I, instaveis: H };
}
function s(z) {
if (z.oper === "entre" && Array.isArray(z.valor)) return z.valor[0] + " e " + z.valor[1];
return e(z.valor);
}
function t(z) {
var A = h[e(z.campo)], B = k[e(z.oper)];
var C = A ? A.rotulo : e(z.campo);
var D = B ? B.rotulo : e(z.oper);
if (!B || !B.valor) return C + " " + D;
return C + " " + D + " “" + s(z) + "”";
}
function u(z) {
if (!z || typeof z !== "object") return "(regra vazia)";
var A = z.cond || [], B = z.naoDe || [];
if (!A.length && !B.length) return "(regra sem condição)";
var C = e(z.op || "e") === "ou" ? " ou " : " e ";
var D = [];
for (var E = 0; E < A.length; E++) D.push(t(A[E]));
var F = D.join(C);
if (B.length) {
var G = [];
for (var H = 0; H < B.length; H++) G.push(t(B[H]));
F = (F ? F + ", " : "") + "menos " + G.join(" e ");
}
return F;
}
function v(z) {
z = z || {};
var A = e(z.tipo) === "estatico" ? "estatico" : "busca";
var B = e(z.nome).trim();
if (!B) return null;
var C = [];
if (A === "estatico") {
var D = {};
var E = Array.isArray(z.chaves) ? z.chaves : [];
for (var F = 0; F < E.length; F++) {
var G = e(E[F]).trim();
if (G && !D[G]) { D[G] = 1; C.push(G); }
}
}
return {
id: e(z.id) || "",
obraId: e(z.obraId),
nome: B,
tipo: A,
regra: A === "busca" ? (z.regra || null) : null,
chaves: C,
cor: /^#[0-9a-fA-F]{6}$/.test(e(z.cor)) ? e(z.cor).toLowerCase() : "",
criadoEm: e(z.criadoEm),
atualizadoEmRegra: e(z.em)
};
}
function w(z, A) {
if (!z) return { ok: false, erros: ["conjunto inexistente"], chaves: [], faltando: 0, casaram: 0 };
if (z.tipo === "busca") {
var B = r(A, z.regra);
B.faltando = 0;
return B;
}
var C = {};
for (var D = 0; D < (A || []).length; D++) {
var E = A[D];
if (E && E.chave) C[E.chave] = 1;
}
var F = [], G = 0;
for (var H = 0; H < (z.chaves || []).length; H++) {
if (C[z.chaves[H]]) F.push(z.chaves[H]); else G++;
}
return { ok: true, erros: [], chaves: F, casaram: F.length, instaveis: 0, faltando: G };
}
function x(z, A) {
var B = {}, C = [];
var D = z || [];
for (var E = 0; E < D.length; E++) C.push(0);
for (var F = 0; F < (A || []).length; F++) {
var G = A[F];
if (!G || !G.chave) continue;
for (var H = 0; H < D.length; H++) {
var I = D[H];
if (!I || !I.cor) continue;
var J = q(I.regra);
if (!J.ok) continue;
var K = false;
var L = r([G], I.regra);
K = L.ok && L.casaram > 0;
if (K) { B[G.chave] = I.cor; C[H]++; break; }
}
}
return { cores: B, usos: C };
}
var y = {
CAMPOS: g,
OPERADORES: j,
MAX_REGEX: m,
normalizar: c,
ler: n,
validar: q,
avaliar: r,
descrever: u,
conjunto: v,
resolver: w,
perfil: x
};
a.BimSet = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
