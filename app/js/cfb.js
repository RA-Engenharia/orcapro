/*RA:85d12048aaf70db715be7af284cd8c2a:294cf6d50f9982106a7ff2ecb59a83c9*/
(function (a) {
"use strict";
var b = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
var c = 0xffffffff, d = 0xfffffffe, e = 0xfffffffd, f = 0xfffffffc;
function g(m) { return m instanceof Uint8Array ? m : new Uint8Array(m || []); }
function h(m) {
var n = g(m); if (n.length < 512) return false;
for (var o = 0; o < 8; o++) if (n[o] !== b[o]) return false;
return true;
}
function i(m, n) { return m[n] | (m[n + 1] << 8); }
function j(m, n) { return (m[n] | (m[n + 1] << 8) | (m[n + 2] << 16) | (m[n + 3] << 24)) >>> 0; }
function k(m) {
var n = g(m);
function o(ga) { return { ok: false, erro: ga, entradas: [], fluxo: function () { return null; } }; }
if (!h(n)) return o("o arquivo não é um documento composto (CFB/OLE) — assinatura ausente");
if (i(n, 0x1c) !== 0xfffe) return o("ordem de bytes inválida no cabeçalho CFB");
var p = i(n, 0x1a), q = i(n, 0x1e), r = i(n, 0x20);
if (!((p === 3 && q === 9) || (p === 4 && q === 12))) return o("versão do CFB não suportada (versão " + p + ", setor 2^" + q + ")");
if (r !== 6) return o("tamanho de mini-setor inválido (2^" + r + ")");
var s = 1 << q, t = 1 << r;
var u = Math.floor((n.length - s) / s);
if (u < 1) return o("o arquivo CFB está truncado");
var v = j(n, 0x2c), w = j(n, 0x30), x = j(n, 0x38), y = j(n, 0x3c), z = j(n, 0x40), A = j(n, 0x44), B = j(n, 0x48);
if (x !== 4096) return o("corte do mini-fluxo inválido (" + x + ")");
function C(ga) { return (ga + 1) * s; }
function D(ga) { return ga < u && C(ga) + s <= n.length; }
var E = [], F, G;
for (F = 0; F < 109 && E.length < v; F++) { G = j(n, 0x4c + F * 4); if (G !== c) E.push(G); }
G = A; var H = {}, I = s / 4 - 1;
for (var J = 0; J < B && G !== d && G !== c; J++) {
if (!D(G) || H[G]) return o("cadeia DIFAT inválida");
H[G] = 1;
var K = C(G);
for (F = 0; F < I && E.length < v; F++) { var L = j(n, K + F * 4); if (L !== c) E.push(L); }
G = j(n, K + I * 4);
}
if (E.length < v) return o("a FAT declarada (" + v + " setores) não está toda no arquivo");
var M = s / 4, N = new Uint32Array(E.length * M);
for (F = 0; F < E.length; F++) {
if (!D(E[F])) return o("setor da FAT fora do arquivo");
var O = C(E[F]);
for (var P = 0; P < M; P++) N[F * M + P] = j(n, O + P * 4);
}
function Q(ga, ha, ia) {
var ja = [], ka = {}, la = ga;
while (la !== d) {
if (la === c || la === e || la === f || la >= ha.length || la >= ia) throw new Error("cadeia de setores quebrada (setor " + la + ")");
if (ka[la]) throw new Error("cadeia de setores em ciclo (setor " + la + ")");
ka[la] = 1; ja.push(la); la = ha[la];
}
return ja;
}
function R(ga, ha) {
var ia = Q(ga, N, u), ja = new Uint8Array(ha == null ? ia.length * s : ha), ka = 0;
for (var la = 0; la < ia.length && ka < ja.length; la++) {
if (!D(ia[la])) throw new Error("setor " + ia[la] + " fora do arquivo");
var ma = Math.min(s, ja.length - ka), na = C(ia[la]);
ja.set(n.subarray(na, na + ma), ka); ka += ma;
}
if (ka < ja.length) throw new Error("fluxo mais curto que o tamanho declarado");
return ja;
}
try {
var S = R(w, null), T = [];
for (var U = 0; U + 128 <= S.length; U += 128) {
var V = i(S, U + 0x40), W = S[U + 0x42], X = "";
for (var Y = 0; Y + 1 < Math.min(V, 64) - 1; Y += 2) X += String.fromCharCode(i(S, U + Y));
var Z = j(S, U + 0x78) + (p === 4 ? j(S, U + 0x7c) * 4294967296 : 0);
T.push({ nome: X, tipo: W, esq: j(S, U + 0x44), dir: j(S, U + 0x48), filho: j(S, U + 0x4c), inicio: j(S, U + 0x74), tamanho: Z });
}
if (!T.length || T[0].tipo !== 5) return o("o diretório do CFB não começa pela raiz");
var _ = T[0];
var $ = new Uint32Array(0), aa = new Uint8Array(0);
if (z && y !== d) {
var ba = R(y, null); $ = new Uint32Array(ba.length / 4);
for (F = 0; F < $.length; F++) $[F] = j(ba, F * 4);
}
if (_.inicio !== d && _.tamanho > 0) aa = R(_.inicio, _.tamanho);
var ca = Math.floor(aa.length / t);
function lerMini(ga, ha) {
var ia = Q(ga, $, ca), ja = new Uint8Array(ha), ka = 0;
for (var la = 0; la < ia.length && ka < ha; la++) { var ma = Math.min(t, ha - ka), na = ia[la] * t; ja.set(aa.subarray(na, na + ma), ka); ka += ma; }
if (ka < ha) throw new Error("mini-fluxo mais curto que o tamanho declarado");
return ja;
}
var da = [], ea = {}, fa = {};
function andar(ga, ha, ia) {
if (ga === c || ga >= T.length) return;
if (fa[ga] || ia > 64) throw new Error("diretório do CFB em ciclo");
fa[ga] = 1;
var ja = T[ga];
andar(ja.esq, ha, ia + 1);
var ka = ha ? ha + "/" + ja.nome : ja.nome;
if (ja.tipo === 2 || ja.tipo === 1) {
var la = { caminho: ka, nome: ja.nome, tipo: ja.tipo === 1 ? "armazenamento" : "fluxo", tamanho: ja.tamanho, _e: ja };
da.push(la); ea[ka.toLowerCase()] = la;
if (ja.tipo === 1) andar(ja.filho, ka, ia + 1);
}
andar(ja.dir, ha, ia + 1);
}
andar(_.filho, "", 0);
return {
ok: true, versao: p, tamanhoSetor: s,
entradas: da.map(function (ga) { return { caminho: ga.caminho, nome: ga.nome, tipo: ga.tipo, tamanho: ga.tamanho }; }),
fluxo: function (ga) {
var ha = ea[String(ga || "").toLowerCase()];
if (!ha || ha.tipo !== "fluxo") return null;
var ia = ha._e;
if (ia.tamanho === 0) return new Uint8Array(0);
if (ia.tamanho > n.length * 2 + 1e6) throw new Error("fluxo \"" + ha.caminho + "\" declara " + ia.tamanho + " bytes — maior que o arquivo");
return ia.tamanho < x ? lerMini(ia.inicio, ia.tamanho) : R(ia.inicio, ia.tamanho);
}
};
} catch (ga) { return o("CFB inválido: " + ga.message); }
}
var l = { ler: k, ehCfb: h };
a.Cfb = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
