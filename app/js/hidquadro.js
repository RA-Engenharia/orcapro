/*RA:d74f82124fadc6e5cac97cdd171abfe2:ecb718c2a41a933c390b4a8d0f8e10f2*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { return B == null ? "" : String(B); }
function d(B) { return B < 10 ? "0" + B : String(B); }
function e(B, C) { if (typeof B !== "number" || !isFinite(B)) return "-"; var D = Math.pow(10, C); return (Math.round(B * D) / D).toFixed(C).replace(".", ","); }
var f = { foto: 20, pad: 2, vaoUn: 1, gap: 4, gapSis: 6, faixa: 7.5, cab: 4.4, linha: 4.7, nome: 1.22, largMax: 112, maxLinhas: 7, niveis: [1, 0.9, 0.8, 0.74], minNota: 5, corBorda: "#c5cad3", corSub: "#5b6472", corItem: "#6b7280", corTit: "#111827" };
var g = [[/\s*—?\s*PVC esgoto série normal/i, "PVC esgoto série normal"], [/\s*—?\s*PVC série reforçada/i, "PVC série reforçada"], [/\s*—?\s*PVC soldável marrom/i, "PVC soldável marrom"], [/\s*—?\s*PVC soldável/i, "PVC soldável"], [/\s*—?\s*PVC roscável/i, "PVC roscável"],
[/\s*—?\s*\bCPVC\b/i, "CPVC (água quente)"], [/\s*—?\s*\bPPR\b/i, "PPR (água quente)"], [/\s*—?\s*cobre rígido/i, "Cobre rígido"], [/,?\s*latão roscável,?/i, "Latão roscável"], [/\s*PVC ocre para coletor enterrado \(NBR 7362, junta elástica\)/i, "PVC ocre, junta elástica (NBR 7362)"]];
function h(B) { var C = /\d+(?:[.,]\d+)?/.exec(c(B)); return C ? Number(C[0].replace(",", ".")) : 0; }
function i(B) {
var C = B.indexOf(")"), D = B.indexOf("("); if (C < 0 || (D >= 0 && D < C)) return B;
var E = B.slice(C + 1).replace(/^\s*(?:—\s*)?/, "").replace(/^\(([^()]*)\)$/, "$1");
return B.slice(0, C) + (E ? ", " + E : "");
}
function j(B, C, D) {
var E = c(B).replace(/\s+/g, " ").trim();
if (/\s(com|de|da|do|e|para|em)$/i.test(E)) {
var F = a.HidCatalogo || (typeof require === "function" ? require("./hidcatalogo.js") : null), G = F && F.porCodigo ? F.porCodigo(C, D) : null;
var H = c(G && G.descricao).split("|").map(function (L) { return L.replace(/\s+/g, " ").trim(); });
if (H[0] === E && H[1] && H[1] === H[1].toUpperCase()) E += " " + H[1];
}
var I = c(D).split("/"), J = E.split(" "), K = -1; J.forEach(function (L, M) { if (K < 0 && I.indexOf(L) >= 0) K = M; });
if (K > 0) E = J.slice(0, K).join(" "); else if (K === 0) E = J.slice(1).join(" ");
if (E && E === E.toUpperCase()) E = E.split(" ").map(function (L) { return /\d|^(PVC|CPVC|PPR|ABS|DN|LED|PCD)\W?$/.test(L) || (L.length < 3 && !/^(DE|DA|DO|E|EM|OU)$/.test(L)) ? L : L.toLowerCase(); }).join(" ").replace(/^./, function (L) { return L.toUpperCase(); });
return E;
}
function k(B) { return c(B).split("/").filter(function (C, D, E) { return E.indexOf(C) === D; }).join("/"); }
function l(B) {
var C = c(B && B.descricao).replace(/\s+/g, " ").trim(), D = "", E, F = "";
if ((E = /\s*\((SINAPI [^)]*)\)\s*$/.exec(C))) { F = E[1].replace(/\s*-\s*junção.*$/i, ""); C = C.slice(0, E.index); }
if ((E = /,?\s*(DE \d+|[\d\/ ]+")\s*\(tubo DE (\d+)\)$/.exec(C))) { D = /^DE/.test(E[1]) ? E[1] : E[1].trim() + " (DE " + E[2] + ")"; C = C.slice(0, E.index); }
else if ((E = /\s(DE|DN)\s(\d+(?:\s?[x×]\s?[\d\/ ."¼½¾]+)*)(?:\s?mm)?(?=$|\s—|\s*\()/.exec(C))) { D = E[1] + " " + E[2].replace(/\s*[x×]\s*/g, " × ").trim(); C = C.slice(0, E.index) + C.slice(E.index + E[0].length); }
else if ((E = /\s(\d+(?:\s?[x×]\s?[\d\/ ."¼½¾]+)+)(?:\s?mm)?(?=$|\s—|\s*\()/.exec(C))) { D = E[1].replace(/\s*[x×]\s*/g, " × ").trim(); C = C.slice(0, E.index) + C.slice(E.index + E[0].length); }
var G = "";
for (var H = 0; H < g.length && !G; H++) { var I = g[H][0].exec(C); if (I && !/ de$/i.test(C.slice(0, I.index))) { G = g[H][1]; C = C.slice(0, I.index) + " " + C.slice(I.index + I[0].length); } }
C = C.replace(/\s+/g, " ").replace(/\s+,/g, ",").replace(/^[\s,—-]+|[\s,—-]+$/g, "");
if ((E = /^(.{12,}?)(?: — |, (?=[a-zà-ú])| \()(.+)$/.exec(C))) { C = E[1]; G = (G ? G + ", " : "") + i(E[2]); }
var J = c(B && B.material).replace(/ \(marrom\)/, " marrom"), K = c(B && B.produtoFabricante), L = j(B && B.produto, K, B && B.produtoCodigo);
if (!G && L) G = K && L.toLowerCase().indexOf(K.toLowerCase()) < 0 ? K + ", " + L : L;
if (!G && J && C.indexOf(J) < 0) G = J;
return { nome: C || c(B && B.descricao), sub: G, bitola: D, extra: F };
}
function m(B) { var C = c(B).replace(/^D[EN]\s/, "").split("×"); var D = /\(DE (\d+)\)/.exec(B); return [D ? Number(D[1]) : h(C[0]), C.length > 1 ? h(C[1]) : 0]; }
function n(B) { return /^tubo-/.test(B) ? 0 : /^cx-/.test(B) ? 1 : /^ac-/.test(B) ? 2 : /^pc-/.test(B) ? 3 : 4; }
function o(B) { var C = l(B); return C.nome + "|" + C.sub; }
function p(B, C) {
var D = b(B).map(function (E, F) { var G = l(E); return { l: E, i: F, s: C.indexOf(E.sistema), c: n(c(E.icone)), k: G.nome + "|" + G.sub, b: m(G.bitola) }; });
D.sort(function (E, F) { return (E.s < 0 ? C.length : E.s) - (F.s < 0 ? C.length : F.s) || E.c - F.c || (E.k < F.k ? -1 : E.k > F.k ? 1 : 0) || E.b[0] - F.b[0] || E.b[1] - F.b[1] || E.i - F.i; });
return D.map(function (E) { return E.l; });
}
function q(B) {
var C = [], D = null, E = null, F = null;
b(B).forEach(function (G, H) {
if (G.grupo) return;
if (!D || D.sis !== G.sistema) { D = { sis: G.sistema, cartoes: [] }; C.push(D); E = null; F = null; }
var I = l(G), J = o(G);
if (!E || J !== F || E.linhas.length >= f.maxLinhas) { E = { nome: I.nome, sub: I.sub, icone: c(G.icone), sis: G.sistema, cont: !!E && J === F, linhas: [] }; D.cartoes.push(E); F = J; }
E.linhas.push({ item: H + 1, bitola: I.bitola, extra: I.extra, codigo: k(G.produtoCodigo) || (G.catalogo && G.catalogo.codigo ? c(G.catalogo.codigo) : I.extra), qtd: e(G.quantidade, G.unidade === "m" ? 2 : 0), un: c(G.unidade) || "un", ln: G });
if (G.catalogo && G.catalogo.fabricante) E.fab = G.catalogo.fabricante;
});
C.forEach(function (G) { G.cartoes.forEach(function (H) { var I = {}, J = ""; H.linhas.forEach(function (K) { var L = c(K.ln.icone); I[L] = (I[L] || 0) + 1; if (!J || I[L] > I[J]) J = L; }); H.icone = J; }); });
return C;
}
function r(B, C, D) {
var E = C.letra, F = { h: E, hn: E * f.nome, foto: f.foto * D, lin: Math.max(f.linha * Math.max(D, f.niveis[1]), E * 1.6), e: D, item: 0, bit: C.larg("BITOLA", E), cod: C.larg("CÓDIGO", E), qtd: C.larg("QUANT.", E), num: 0, un: 0 };
B.forEach(function (H) { H.cartoes.forEach(function (I) { I.linhas.forEach(function (J) {
F.item = Math.max(F.item, C.larg(d(J.item), E)); F.bit = Math.max(F.bit, C.larg(J.bitola, E)); F.cod = Math.max(F.cod, C.larg(J.codigo, E)); F.un = Math.max(F.un, C.larg(J.un, E)); F.num = Math.max(F.num, C.larg(J.qtd, E));
}); }); });
F.qtd = Math.max(F.qtd, F.num + F.un + f.vaoUn); F.item = Math.max(F.item, C.larg("IT.", E)); var G = f.pad * 1.5 * D;
F.tab = F.item + F.bit + F.cod + F.qtd + 3 * G; F.folga = G; F.pad = f.pad * D; F.min = F.pad * 3 + F.foto + F.tab;
return F;
}
function s(B, C, D, E) {
var F = c(B).split(" "), G = [], H = "";
F.forEach(function (I) { var J = H ? H + " " + I : I; if (H && E.larg(J, C) > D) { G.push(H); H = I; } else H = J; });
if (H) G.push(H);
return G;
}
function t(B, C, D, E) {
var F = E - C.pad * 3 - C.foto;
B.tit = s(B.nome + (B.cont ? " (cont.)" : ""), C.hn, F, D).slice(0, 2); B.subL = B.sub ? s(B.sub, C.h, F, D).slice(0, 3 ) : [];
var G = B.tit.length * C.hn * 1.3 + B.subL.length * C.h * 1.35;
B.hTxt = G; return Math.max(C.foto + 2 * C.pad, f.pad * 1.6 + G + B.linhas.length * C.lin + f.pad * 0.8);
}
function u(B, C, D, E, F) {
var G = q(B), H = r(G, D, E), I = f.gap * E, J = Math.max(1, Math.floor((C.w + I) / (H.min + I)));
if (F) J = Math.min(F, J);
var K = Math.max(H.min, Math.min(f.largMax, (C.w - (J - 1) * I) / J)), L = J * K + (J - 1) * I, M = [], N = null, O = 0, P = f.minNota * 2;
function Q() { N = { cols: [[]], faixas: [], cartoes: [] }; M.push(N); O = 0; }
Q();
G.forEach(function (R) {
var S = []; for (var T = 0; T < R.cartoes.length; T += J) { var U = R.cartoes.slice(T, T + J), V = 0; U.forEach(function (Z) { V = Math.max(V, t(Z, H, D, K)); }); S.push({ f: U, h: V }); }
var W = 0, X = 0, Y = false; R.cartoes.forEach(function (Z) { Z.linhas.forEach(function (_) { if (_.un === "m") X += _.ln.quantidade; else W += _.ln.quantidade; }); });
S.forEach(function (Z, _) {
var $ = Z.h + (Y ? 0 : f.faixa + f.cab + (N.cartoes.length ? f.gapSis : 0));
if (O + $ > C.h - P && N.cartoes.length) { Q(); Y = false; }
if (!Y) { if (N.cartoes.length) O += f.gapSis; N.faixas.push({ y: O, sis: R.sis, cont: _ > 0, pecas: W, metros: X, n: Math.min(J, R.cartoes.length) }); O += f.faixa + f.cab; Y = true; }
Z.f.forEach(function (aa, ba) { N.cartoes.push({ x: ba * (K + I), y: O, w: K, h: Z.h, c: aa }); aa.linhas.forEach(function (ca) { N.cols[0].push(ca.ln); }); });
O += Z.h + I; N.fim = O - I;
});
});
return { paginas: M, nCol: J, wC: K, gap: I, larg: { total: L }, M: H, linha: H.lin, letra: H.h, cartoes: true };
}
function v(B, C, D, E) {
var F = null;
for (var G = 0; G < f.niveis.length; G++) { var H = u(B, C, D, f.niveis[G], E); if (!F || H.paginas.length < F.paginas.length) F = H; if (H.paginas.length <= 1) break; }
return F;
}
function w(B, C, D) {
var E = q(B);
for (var F = 0; F < f.niveis.length; F++) {
var G = f.niveis[F], H = r(E, D, G), I = f.gap * G;
for (var J = 1; J * (H.min + I) - I <= C.w; J++) { var K = u(B, { w: J * (H.min + I) - I + 0.01, h: C.h }, D, G, J); if (K.paginas.length === 1) return K; }
}
return null;
}
function x(B, C, D, E, F, G) {
function H(O, P, Q, R, S) { if (G.texto) G.texto(B, O, P, Q, R, S); else B.texto(O, P, Q, R, S); }
var I = C.M, J = I.h, K = {}, L = C.wC;
function M(O) { var P = O + I.pad * 2 + I.foto, Q = O + L - I.pad, R = L - I.min; return { it: P, bit: P + I.item + I.folga, cod: P + I.item + I.bit + 2 * I.folga + R * 0.5, qtd: Q, xt: P }; }
D.faixas.forEach(function (O) {
var P = F + O.y, Q = G.corSis(O.sis);
B.fundo(E, P, 2.4, f.faixa - 1.6, Q);
H(E + 5, P + (f.faixa - 1.6) / 2 + J * 0.5, (G.nomeSis[O.sis] || c(O.sis).toUpperCase()) + (O.cont ? " (continuação)" : ""), J * 1.35, { peso: 0.3, cor: f.corTit });
var R = [O.pecas ? e(O.pecas, 0) + (O.pecas === 1 ? " peça" : " peças") : "", O.metros ? e(O.metros, 2) + " m de tubo" : ""].filter(Boolean).join("  |  ");
H(E + C.larg.total, P + (f.faixa - 1.6) / 2 + J * 0.4, R, J, { al: "D", cor: f.corSub });
B.fundo(E, P + f.faixa - 1.4, C.larg.total, 0.5, Q);
for (var S = 0; S < O.n; S++) {
var T = M(E + S * (L + C.gap)), U = P + f.faixa + J * 0.95;
[["IT.", T.it, "E"], ["BITOLA", T.bit, "E"], ["CÓDIGO", T.cod, "E"], ["QUANT.", T.qtd, "D"]].forEach(function (V) { H(V[1], U, V[0], J, { al: V[2], cor: f.corItem }); });
}
});
D.cartoes.forEach(function (O) {
var P = E + O.x, Q = F + O.y, R = O.c, S = M(P), T;
z(B, P, Q, O.w, O.h, f.corBorda);
var U = P + I.pad, V = Q + (O.h - I.foto) / 2;
if (!G.imagem(B, R.icone, U, V, I.foto)) G.vetor(B, R.icone, R.sis, U, V + I.foto * 0.2, I.foto, I.foto * 0.6);
if (R.fab) K[R.fab] = 1;
T = Q + f.pad * 0.7; R.tit.forEach(function (W) { T += I.hn * 1.3; H(S.xt, T - I.hn * 0.2, W, I.hn, { peso: 0.26, cor: f.corTit }); });
R.subL.forEach(function (W) { T += J * 1.35; H(S.xt, T - J * 0.2, W, J, { cor: f.corSub }); });
T += f.pad * 0.7;
R.linhas.forEach(function (W) {
y(B, S.xt, T, P + O.w - I.pad, f.corBorda);
var X = T + I.lin / 2 + J * 0.36;
H(S.it, X, d(W.item), J, { cor: f.corItem }); H(S.bit, X, W.bitola, J, { cor: f.corTit });
H(S.cod, X, W.codigo, J, { cor: f.corSub }); H(S.qtd - I.un - f.vaoUn, X, W.qtd, J, { al: "D", peso: 0.26, cor: f.corTit }); H(S.qtd - I.un, X, W.un, J, { cor: f.corSub });
T += I.lin;
});
});
var N = Object.keys(K).sort();
if (N.length) s("Fotos e códigos de referência: fichas técnicas " + N.join(", ") + ". Aceito produto equivalente que atenda à mesma norma.", J, C.larg.total, G).forEach(function (O, P) { H(E, F + D.fim + f.minNota + P * J * 1.35, O, J, { cor: f.corSub }); });
return { fim: D.fim };
}
function y(B, C, D, E, F) { B.fundo(C, D, E - C, 0.12, F); }
function z(B, C, D, E, F, G) { var H = 0.18; B.fundo(C, D, E, H, G); B.fundo(C, D + F - H, E, H, G); B.fundo(C, D, H, F, G); B.fundo(C + E - H, D, H, F, G); }
var A = { K: f, partes: l, ordenar: p, agrupar: q, paginar: v, menorLargura: w, desenhar: x };
a.HidQuadro = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
