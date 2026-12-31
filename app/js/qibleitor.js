/*RA:9e7e204ae7653afb5384126a0ff2844a:568e1f0f33631a8ceee11ebf92e370ae*/
(function (a) {
"use strict";
var b = 0xCA, c = 0xAB;
var d = { 128: 8364, 130: 8218, 131: 402, 132: 8222, 133: 8230, 134: 8224, 135: 8225, 136: 710, 137: 8240, 138: 352, 139: 8249, 140: 338, 142: 381, 145: 8216, 146: 8217, 147: 8220, 148: 8221, 149: 8226, 150: 8211, 151: 8212, 152: 732, 153: 8482, 154: 353, 155: 8250, 156: 339, 158: 382, 159: 376 };
function e(v, w, x) {
var y = "", z, A;
for (z = w; z < x; z++) {
A = v[z];
y += String.fromCharCode(A >= 128 && A < 160 && d[A] ? d[A] : A);
}
return y;
}
var f = "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ";
function g(v, w, x, y) {
var z, A = "";
if (y) {
try { return decodeURIComponent(escape(e(v, w, x))); } catch (B) { }
}
for (z = w; z < x; z++) A += v[z] < 128 ? String.fromCharCode(v[z]) : f.charAt(v[z] - 128);
return A;
}
function h(v, w) { return v[w] | (v[w + 1] << 8); }
function i(v, w) { return (v[w] | (v[w + 1] << 8) | (v[w + 2] << 16) | (v[w + 3] << 24)) >>> 0; }
function j(v, w) { return v[w] | (v[w + 1] << 8) | (v[w + 2] << 16) | (v[w + 3] << 24); }
function k(v) {
var w = v instanceof Uint8Array ? v : new Uint8Array(v);
var x = -1, y;
for (y = w.length - 22; y >= 0 && y > w.length - 66000; y--) {
if (i(w, y) === 0x06054b50) { x = y; break; }
}
if (x < 0) throw new Error("O arquivo não é um .qibzip válido (não achei o índice do ZIP). Confira se é a cópia de segurança gerada pelo QiBuilder.");
var z = h(w, x + 10), A = i(w, x + 16), B = [], C;
for (C = 0; C < z; C++) {
if (i(w, A) !== 0x02014b50) throw new Error("Índice do ZIP corrompido na entrada " + (C + 1) + ".");
var D = h(w, A + 8), E = h(w, A + 10), F = i(w, A + 20), G = i(w, A + 24);
var H = h(w, A + 28), I = h(w, A + 30), J = h(w, A + 32), K = i(w, A + 42);
B.push({ nome: g(w, A + 46, A + 46 + H, (D & 0x800) !== 0), metodo: E, csize: F, usize: G, off: K });
A += 46 + H + I + J;
}
return B;
}
function l(v, w, x) {
var y = v instanceof Uint8Array ? v : new Uint8Array(v);
if (i(y, w.off) !== 0x04034b50) return Promise.reject(new Error("Entrada corrompida no ZIP: " + w.nome));
var z = w.off + 30 + h(y, w.off + 26) + h(y, w.off + 28);
var A = y.subarray(z, z + w.csize);
if (w.metodo === 0) return Promise.resolve(A.slice(0));
if (w.metodo !== 8) return Promise.reject(new Error("Compressão não suportada (" + w.metodo + ") em " + w.nome));
if (typeof x !== "function") return Promise.reject(new Error("Faltou a função de descompressão."));
return Promise.resolve(x(A.slice(0))).then(function (B) { return B instanceof Uint8Array ? B : new Uint8Array(B); });
}
function m(v) {
return String(v || "").normalize ? String(v).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() : String(v).toLowerCase();
}
function n(v, w) {
var x = m(w), y;
for (y = 0; y < v.length; y++) {
var z = m(v[y].nome);
if (z.slice(-x.length) === x && (z.length === x.length || z.charAt(z.length - x.length - 1) === "/")) return v[y];
}
return null;
}
function o(v, w) {
var x;
for (x = w || 0; x < v.length - 3; x++) {
if (v[x] === b && v[x + 1] === c && v[x + 2] === b && v[x + 3] === c) return x;
}
return -1;
}
function p(v) {
var w = o(v, 0);
if (w < 0) throw new Error("Arquivo sem a marca de registro do QiBuilder — não é um .QIB/.cad.");
var x = i(v, w + 4), y = w + 24 + x;
var z = i(v, w + 24), A = w + 28, B = z + 1;
var C = {}, D = {};
while (A < y) {
var E = i(v, A), F = i(v, A + 4);
if (E !== B || F === 0 || F > 200) break;
var G = e(v, A + 8, A + 8 + F), H = A + 8 + F;
H += 5;
var I = i(v, H), J = [], K, L, M;
H += 4;
for (K = 0; K < I; K++) { J.push(i(v, H)); H += 4; }
var N = [];
for (L = 0; L < 5; L++) {
M = i(v, H); H += 4;
if (M > 2000) throw new Error("Esquema ilegível na classe " + G + ".");
var O = [];
for (K = 0; K < M; K++) {
var P = j(v, H), Q = j(v, H + 4), R = i(v, H + 8);
O.push({ nome: e(v, H + 12, H + 12 + R), tipo: Q, ref: P });
H += 12 + R;
}
N.push(O);
}
C[E] = { id: E, nome: G, bases: J, grupos: N };
D[G] = E;
A = H; B++;
}
if (A !== y) throw new Error("O esquema do arquivo não fechou (" + (y - A) + " bytes sobrando). Versão do QiBuilder não reconhecida.");
return { classes: C, porNome: D, fim: y };
}
function q(v, w, x) {
if (x[w]) return x[w];
var y = v[w], z = [], A, B;
if (!y) return null;
for (A = 0; A < y.bases.length; A++) {
var C = q(v, y.bases[A], x);
if (!C) return null;
z = z.concat(C);
}
for (B = 0; B < 5; B++) z = z.concat(y.grupos[B]);
x[w] = z;
return z;
}
function r(v, w, x) {
var y = w.p, z, A, B, C;
switch (x) {
case -1: case -17: case -6: case -8: case -15: case -18:
w.p += 4; return j(v, y);
case -2:
w.dv.setUint32(0, i(v, y), true); w.p += 4; return w.dv.getFloat32(0, true);
case -3:
w.dv.setUint32(0, i(v, y), true); w.dv.setUint32(4, i(v, y + 4), true); w.p += 8; return w.dv.getFloat64(0, true);
case -4:
z = i(v, y); w.p += 4 + z; return e(v, y + 4, y + 4 + z);
case -5:
z = i(v, y); w.p += 4 + z; return v.subarray(y + 4, y + 4 + z);
case -10:
w.p += 1; return v[y] !== 0;
case -7: case -9: case -16: case -11: case -20: case -21:
z = i(v, y); C = []; y += 4;
for (A = 0; A < z; A++) { C.push(j(v, y)); y += 4; }
w.p = y; return C;
case -13:
z = i(v, y); C = []; y += 4;
for (A = 0; A < z; A++) {
w.dv.setUint32(0, i(v, y), true); w.dv.setUint32(4, i(v, y + 4), true);
C.push(w.dv.getFloat64(0, true)); y += 8;
}
w.p = y; return C;
case -14:
z = i(v, y); C = []; y += 4;
for (A = 0; A < z; A++) { B = i(v, y); C.push(e(v, y + 4, y + 4 + B)); y += 4 + B; }
w.p = y; return C;
}
throw new Error("tipo " + x);
}
function s(v, w) {
w = w || {};
var x = v instanceof Uint8Array ? v : new Uint8Array(v);
var y = p(x), z = y.classes;
var A = null, B;
if (w.so) { A = {}; for (B = 0; B < w.so.length; B++) A[w.so[B]] = 1; }
var C = {}, D = {}, E = {}, F = {}, G = 0;
var H = { p: 0, dv: new DataView(new ArrayBuffer(8)) };
var I = y.fim;
while (I + 24 <= x.length) {
if (x[I] !== b || x[I + 1] !== c || x[I + 2] !== b || x[I + 3] !== c) {
throw new Error("Registro fora do lugar na posição " + I + " — arquivo truncado ou de versão não reconhecida.");
}
var J = i(x, I + 4), K = i(x, I + 12), L = i(x, I + 16);
var M = I + 24, N = z[K], O = N ? N.nome : ("#" + K);
G++;
E[O] = (E[O] || 0) + 1;
if (!A || A[O]) {
var P = q(z, K, C), Q = { _c: O, _id: L }, R = !!P;
if (R) {
H.p = M;
try {
for (B = 0; B < P.length; B++) Q[P[B].nome] = r(x, H, P[B].tipo);
R = H.p === M + J;
} catch (S) { R = false; }
}
if (R) D[L] = Q;
else F[O] = (F[O] || 0) + 1;
}
I = M + J;
}
if (I !== x.length) throw new Error("O arquivo terminou no meio de um registro (" + (x.length - I) + " bytes).");
return { classes: z, porNome: y.porNome, objs: D, contagem: E, naoLidos: F, total: G };
}
var t = {
eletrica: "_DADOS_/Fiação.QIB",
arquitetura: "_DADOS_/Arquitetônico.QIB",
hidraulica: "_DADOS_/Hidráulica.QIB",
projeto: "_DADOS_/project.ini"
};
var u = {
zipIndice: k, zipExtrair: l, zipAchar: n,
lerEsquema: p, ler: s, cp1252: e, ARQUIVOS: t
};
a.QibLeitor = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : this);
