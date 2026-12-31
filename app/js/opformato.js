/*RA:4249ae4279b146345e4d282a84ec147c:38c083571a94bc032875d26ed46645b9*/
(function (a) {
"use strict";
var b = { projeto: ".opbim", template: ".optpl", familia: ".opfam" };
var c = { projeto: "OrcaPRO-Projeto", template: "OrcaPRO-Template", familia: "OrcaPRO-Familia" };
var d = { projeto: 1, template: 1, familia: 1 };
var e = { projeto: "Projeto OrçaPRO", template: "Template OrçaPRO", familia: "Família OrçaPRO" };
function f(z) { return z == null ? "" : String(z); }
function g(z) {
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(z);
var A = [], B = 0; z = f(z);
for (; B < z.length; B++) {
var C = z.charCodeAt(B);
if (C >= 0xd800 && C <= 0xdbff && B + 1 < z.length) { C = 0x10000 + ((C - 0xd800) << 10) + (z.charCodeAt(++B) - 0xdc00); }
if (C < 0x80) A.push(C); else if (C < 0x800) A.push(0xc0 | C >> 6, 0x80 | C & 63);
else if (C < 0x10000) A.push(0xe0 | C >> 12, 0x80 | C >> 6 & 63, 0x80 | C & 63);
else A.push(0xf0 | C >> 18, 0x80 | C >> 12 & 63, 0x80 | C >> 6 & 63, 0x80 | C & 63);
}
return new Uint8Array(A);
}
var h = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
function i(z) {
var A = typeof z === "string" ? g(z) : (z instanceof Uint8Array ? z : new Uint8Array(z || []));
var B = A.length, C = ((B + 9 + 63) >> 6) << 6, D = new Uint8Array(C);
D.set(A); D[B] = 0x80;
var E = B * 8; D[C - 4] = (E >>> 24) & 255; D[C - 3] = (E >>> 16) & 255; D[C - 2] = (E >>> 8) & 255; D[C - 1] = E & 255;
D[C - 8] = Math.floor(B / 0x20000000) & 255;
var F = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], G = new Array(64);
for (var H = 0; H < C; H += 64) {
for (var I = 0; I < 16; I++) G[I] = (D[H + I * 4] << 24) | (D[H + I * 4 + 1] << 16) | (D[H + I * 4 + 2] << 8) | D[H + I * 4 + 3];
for (I = 16; I < 64; I++) {
var J = ((G[I - 15] >>> 7) | (G[I - 15] << 25)) ^ ((G[I - 15] >>> 18) | (G[I - 15] << 14)) ^ (G[I - 15] >>> 3);
var K = ((G[I - 2] >>> 17) | (G[I - 2] << 15)) ^ ((G[I - 2] >>> 19) | (G[I - 2] << 13)) ^ (G[I - 2] >>> 10);
G[I] = (G[I - 16] + J + G[I - 7] + K) | 0;
}
var L = F[0], M = F[1], N = F[2], O = F[3], P = F[4], Q = F[5], R = F[6], S = F[7];
for (I = 0; I < 64; I++) {
var T = ((P >>> 6) | (P << 26)) ^ ((P >>> 11) | (P << 21)) ^ ((P >>> 25) | (P << 7));
var U = (S + T + ((P & Q) ^ (~P & R)) + h[I] + G[I]) | 0;
var V = ((L >>> 2) | (L << 30)) ^ ((L >>> 13) | (L << 19)) ^ ((L >>> 22) | (L << 10));
var W = (V + ((L & M) ^ (L & N) ^ (M & N))) | 0;
S = R; R = Q; Q = P; P = (O + U) | 0; O = N; N = M; M = L; L = (U + W) | 0;
}
F[0] = (F[0] + L) | 0; F[1] = (F[1] + M) | 0; F[2] = (F[2] + N) | 0; F[3] = (F[3] + O) | 0;
F[4] = (F[4] + P) | 0; F[5] = (F[5] + Q) | 0; F[6] = (F[6] + R) | 0; F[7] = (F[7] + S) | 0;
}
return F.map(function (X) { return ("00000000" + (X >>> 0).toString(16)).slice(-8); }).join("");
}
function j(z, A) {
A = A || {};
return { formato: c[z], versao: d[z], app: f(A.app) || "OrçaPRO",
criadoEm: A.criadoEm || new Date().toISOString(), autor: f(A.autor), descricao: f(A.descricao) };
}
function k(z, A, B) {
if (!A || typeof A !== "object") return "o arquivo não é um " + e[z] + " (conteúdo vazio ou ilegível)";
if (A.formato !== c[z]) {
var C = null; Object.keys(c).forEach(function (D) { if (c[D] === A.formato) C = D; });
return C ? "este arquivo é um " + e[C] + " (" + b[C] + "), não um " + e[z] + " (" + b[z] + ")"
: "o arquivo não é um " + e[z] + " (formato \"" + f(A.formato) + "\")";
}
if (!(A.versao >= 1)) return "versão do arquivo ausente";
if (A.versao > d[z]) return "o arquivo é da versão " + A.versao + " do formato; este OrçaPRO lê até a " + d[z] + ". Atualize o OrçaPRO para abrir.";
if (B !== undefined && A.hash && A.hash !== i(JSON.stringify(B))) return "o arquivo foi alterado fora do OrçaPRO ou está corrompido (a conferência de integridade não bate)";
return null;
}
var l = { projeto: {}, template: {}, familia: {} };
function m(z, A) {
var B = [];
while (A.versao < d[z]) {
var C = l[z][A.versao];
if (!C) throw new Error("não sei atualizar " + e[z] + " da versão " + A.versao);
A = C(A); B.push(e[z] + " atualizado da versão " + (A.versao - 1) + " para a " + A.versao);
}
return { obj: A, avisos: B };
}
function n(z) {
var A = f(z); if (A.charCodeAt(0) === 0xfeff) A = A.slice(1);
try { return JSON.parse(A); } catch (B) { return null; }
}
function o(z) {
var A = JSON.parse(JSON.stringify(z || {}));
if (A.quantitativo) { delete A.quantitativo.preco; delete A.quantitativo.custo; delete A.quantitativo.valor; }
var B = function (C) { if (C && typeof C === "object") ["preco", "custo", "valor", "custoUnitario", "custoMO", "custoMAT", "custoEQ"].forEach(function (D) { delete C[D]; }); };
(Array.isArray(A.tipos) ? A.tipos : []).forEach(B);
(Array.isArray(A.servicos) ? A.servicos : []).forEach(B);
return A;
}
function p(z, A) {
var B = o(z), C = j("familia", A);
C.hash = i(JSON.stringify(B)); C.familia = B;
return JSON.stringify(C, null, 1);
}
function q(z, A) {
var B = n(z);
var C = k("familia", B, B && B.familia);
if (C) return { ok: false, erros: [C] };
var D; try { D = m("familia", B); } catch (G) { return { ok: false, erros: [G.message] }; }
var E = D.obj.familia;
var F = typeof A === "function" ? A(E) : { ok: true, erros: [], avisos: [] };
if (!F.ok) return { ok: false, erros: ["a família tem problemas: " + F.erros.join("; ")] };
return { ok: true, familia: E, meta: { autor: B.autor, criadoEm: B.criadoEm, app: B.app }, avisos: D.avisos.concat(F.avisos || []) };
}
function r(z, A) {
var B = JSON.parse(JSON.stringify(z || {}));
B.familias = (B.familias || []).map(o);
var C = j("template", A); C.hash = i(JSON.stringify(B)); C.template = B;
return JSON.stringify(C, null, 1);
}
function s(z, A) {
var B = n(z);
var C = k("template", B, B && B.template);
if (C) return { ok: false, erros: [C] };
var D; try { D = m("template", B); } catch (H) { return { ok: false, erros: [H.message] }; }
var E = D.obj.template || {}, F = D.avisos.slice(), G = [];
(E.familias || []).forEach(function (H) {
var I = typeof A === "function" ? A(H) : { ok: true };
if (I.ok) G.push(H); else F.push("família \"" + f(H.nome) + "\" ficou de fora: " + I.erros.join("; "));
});
E.familias = G;
return { ok: true, template: E, meta: { autor: B.autor, criadoEm: B.criadoEm, app: B.app }, avisos: F };
}
function t(z) { return f(z).replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, " ").trim().slice(0, 120) || "arquivo"; }
function u(z, A, B) {
if (typeof B !== "function") throw new Error("sem o gravador de ZIP");
z = z || {};
var C = {}, D = [];
function E(G, H) { C[G] = H; D.push({ nome: G, bytes: H.length, sha256: i(H) }); }
E("modelo.json", g(JSON.stringify({ nome: f(z.nome), modelo: z.modelo || {} })));
(z.familias || []).forEach(function (G) { E("familias/" + t(G.id || G.nome) + b.familia, g(p(G, A))); });
(z.ifcs || []).forEach(function (G) { E("ifc/" + t(G.nome), G.bytes instanceof Uint8Array ? G.bytes : g(f(G.bytes))); });
(z.malhas || []).forEach(function (G) { E("malhas/" + t(G.nome), G.bytes instanceof Uint8Array ? G.bytes : g(f(G.bytes))); });
Object.keys(z.extras || {}).forEach(function (G) { E("extras/" + t(G), g(JSON.stringify(z.extras[G]))); });
var F = j("projeto", A); F.nome = f(z.nome); F.arquivos = D;
F.hash = i(JSON.stringify(D));
C["manifesto.json"] = g(JSON.stringify(F, null, 1));
return B(C);
}
function v(z) {
if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(z);
var A = ""; for (var B = 0; B < z.length; B++) A += String.fromCharCode(z[B]); try { return decodeURIComponent(escape(A)); } catch (C) { return A; }
}
function w(z, A, B) {
if (typeof A !== "function") return Promise.resolve({ ok: false, erros: ["sem o leitor de ZIP"] });
B = B || {};
return A(z, B).then(function (C) {
var D = C["manifesto.json"];
if (!D) return { ok: false, erros: ["o arquivo não é um Projeto OrçaPRO (.opbim): falta o manifesto"] };
var E = n(v(D));
var F = k("projeto", E, E && E.arquivos);
if (F) return { ok: false, erros: [F] };
var G = [], H = [];
(E.arquivos || []).forEach(function (P) {
var Q = C[P.nome];
if (!Q) G.push(P.nome);
else if (Q.length !== P.bytes || i(Q) !== P.sha256) H.push(P.nome);
});
if (G.length || H.length) return { ok: false, erros: ["o projeto está incompleto ou foi alterado: " + G.concat(H).join(", ")] };
var I; try { I = m("projeto", E); } catch (P) { return { ok: false, erros: [P.message] }; }
var J = n(v(C["modelo.json"] || new Uint8Array(0))) || {};
var K = I.avisos.slice(), L = [], M = [], N = [], O = {};
Object.keys(C).sort().forEach(function (P) {
if (/^familias\//.test(P)) {
var Q = q(v(C[P]), B.validarFamilia);
if (Q.ok) L.push(Q.familia); else K.push(P + ": " + Q.erros.join("; "));
} else if (/^ifc\//.test(P)) M.push({ nome: P.slice(4), bytes: C[P] });
else if (/^malhas\//.test(P)) N.push({ nome: P.slice(7), bytes: C[P] });
else if (/^extras\//.test(P)) O[P.slice(7)] = n(v(C[P]));
});
return { ok: true, nome: J.nome || E.nome || "", modelo: J.modelo || {}, familias: L, ifcs: M, malhas: N, extras: O,
meta: { autor: E.autor, criadoEm: E.criadoEm, app: E.app }, avisos: K };
}).catch(function (C) { return { ok: false, erros: ["não consegui ler o projeto: " + C.message] }; });
}
function x(z, A) {
var B = f(z).toLowerCase(), C = null;
Object.keys(b).forEach(function (D) { if (B.slice(-b[D].length) === b[D]) C = D; });
if (C) return C;
if (A && A[0] === 0x50 && A[1] === 0x4b) return "zip";
return null;
}
var y = {
EXT: b, FORMATO: c, VERSAO: d, NOMES: e, _MIGRAR: l,
sha256: i, utf8: g,
familiaParaArquivo: p, lerFamilia: q,
templateParaArquivo: r, lerTemplate: s,
projetoParaZip: u, lerProjeto: w, tipoDoArquivo: x, nomeSeguro: t
};
a.OpFormato = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
