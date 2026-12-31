/*RA:9d6deafa7661a1b0fab83dd991b92bbf:f33a4d3a3879067de58574db56d0cbc4*/
(function (a) {
"use strict";
var b = 0.5;
var c = 1.5;
var d = 60;
var e = 12;
var f = 2.5;
var g = 0.05;
function h(E, F) { E = +E; return isFinite(E) ? E : F; }
function i(E) { return Math.round(E * 1000) / 1000; }
function j(E) {
E = String(E == null ? "" : E).toUpperCase();
var F = "ÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑº°ª", G = "AAAAAEEEEIIIIOOOOOUUUUCNOOA", H = "", I, J;
for (I = 0; I < E.length; I++) { J = F.indexOf(E.charAt(I)); H += J >= 0 ? G.charAt(J) : E.charAt(I); }
return H.replace(/[^A-Z0-9]+/g, " ").replace(/^ +| +$/g, "");
}
function k(E) {
var F = a.TextDecoder || (typeof TextDecoder !== "undefined" ? TextDecoder : null);
if (!F) return "";
var G = E instanceof Uint8Array ? E : new Uint8Array(E);
try { return new F("utf-8", { fatal: true }).decode(G); } catch (H) {}
return new F("latin1").decode(G);
}
function l(E) {
var F = Infinity, G = Infinity, H = -Infinity, I = -Infinity, J, K;
for (J = 0; J < E.length; J++) {
K = E[J];
if (K.x1 < F) F = K.x1; if (K.x2 < F) F = K.x2; if (K.y1 < G) G = K.y1; if (K.y2 < G) G = K.y2;
if (K.x1 > H) H = K.x1; if (K.x2 > H) H = K.x2; if (K.y1 > I) I = K.y1; if (K.y2 > I) I = K.y2;
}
return E.length ? { x0: F, y0: G, x1: H, y1: I } : null;
}
function m(E, F) {
F = F || {};
var G = (E && E.segmentos) || [], H = h(F.celula, b), I = h(F.vao, c), J = h(F.longa, d);
var K = [], L, M, N;
for (L = 0; L < G.length; L++) {
M = G[L];
if (!isFinite(M.x1) || !isFinite(M.y1) || !isFinite(M.x2) || !isFinite(M.y2)) continue;
N = Math.sqrt((M.x2 - M.x1) * (M.x2 - M.x1) + (M.y2 - M.y1) * (M.y2 - M.y1));
if (N > J) continue;
K.push(M);
}
var O = l(K); if (!O) return [];
var P = Math.ceil((O.x1 - O.x0) / H) + 1, Q = Math.ceil((O.y1 - O.y0) / H) + 1;
while (P * Q > 4e6) { H *= 2; P = Math.ceil((O.x1 - O.x0) / H) + 1; Q = Math.ceil((O.y1 - O.y0) / H) + 1; }
var R = {}, S = [];
function T(ka, la) {
var ma = Math.floor((ka - O.x0) / H) + P * Math.floor((la - O.y0) / H);
if (R[ma] === undefined) { R[ma] = -1; S.push(ma); }
}
for (L = 0; L < K.length; L++) {
M = K[L];
N = Math.sqrt((M.x2 - M.x1) * (M.x2 - M.x1) + (M.y2 - M.y1) * (M.y2 - M.y1));
var U = Math.max(1, Math.ceil(N / (H * 0.5))), V, W;
for (V = 0; V <= U; V++) { W = V / U; T(M.x1 + (M.x2 - M.x1) * W, M.y1 + (M.y2 - M.y1) * W); }
}
var X = Math.max(1, Math.round(I / H)), Y = 0, Z = [];
for (L = 0; L < S.length; L++) {
if (R[S[L]] !== -1) continue;
var _ = [S[L]], $ = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
R[S[L]] = Y;
while (_.length) {
var aa = _.pop(), ba = aa % P, ca = (aa - ba) / P, da, ea, fa;
if (ba < $.x0) $.x0 = ba; if (ba > $.x1) $.x1 = ba; if (ca < $.y0) $.y0 = ca; if (ca > $.y1) $.y1 = ca;
for (ea = -X; ea <= X; ea++) for (da = -X; da <= X; da++) {
if (ba + da < 0 || ba + da >= P || ca + ea < 0) continue;
fa = (ba + da) + P * (ca + ea);
if (R[fa] === -1) { R[fa] = Y; _.push(fa); }
}
}
Z.push($); Y++;
}
var ga = Z.map(function () { return { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, n: 0 }; });
for (L = 0; L < K.length; L++) {
M = K[L];
var ha = Math.floor(((M.x1 + M.x2) / 2 - O.x0) / H) + P * Math.floor(((M.y1 + M.y2) / 2 - O.y0) / H), ia = R[ha], ja;
if (ia === undefined) continue;
ja = ga[ia]; ja.n++;
if (M.x1 < ja.x0) ja.x0 = M.x1; if (M.x2 < ja.x0) ja.x0 = M.x2; if (M.y1 < ja.y0) ja.y0 = M.y1; if (M.y2 < ja.y0) ja.y0 = M.y2;
if (M.x1 > ja.x1) ja.x1 = M.x1; if (M.x2 > ja.x1) ja.x1 = M.x2; if (M.y1 > ja.y1) ja.y1 = M.y1; if (M.y2 > ja.y1) ja.y1 = M.y2;
}
return ga.filter(function (ka) { return ka.n > 0; }).sort(function (ka, la) { return la.n - ka.n; });
}
function n(E) {
var F = j(E), G = "", H = "";
if (!F || F.length > 70) return null;
if (/^(CORTE|SECAO|SECCAO)\b/.test(F)) G = "corte";
else if (/\b(FACHADA|ELEVACAO|VISTA (FRONTAL|LATERAL|POSTERIOR))\b/.test(F)) G = "fachada";
else if (/\bSITUACAO\b/.test(F)) G = "situacao";
else if (/\b(LOCACAO|IMPLANTACAO)\b/.test(F)) G = "locacao";
else if (/\b(DETALHE|DET|AMPLIACAO)\b/.test(F) && !/PLANTA/.test(F)) G = "detalhe";
else if (/\b(RESERVATORIO|BARRILETE|CAIXA D ?AGUA)\b/.test(F) && /\b(PLANTA|COBERTURA|PAV|NIVEL)\b/.test(F)) G = "reservatorio";
else if (/\bCOBERTURA\b/.test(F) && /\bPLANTA\b/.test(F)) G = "cobertura";
else if (/\bLAY ?OUT\b/.test(F)) G = "layout";
else if (/\bPLANTA\b/.test(F) || /^(PAV|PAVTO|PAVIMENTO|TERREO|SUBSOLO|ANDAR|MEZANINO|COBERTURA)\b/.test(F)) G = "planta";
if (!G) return null;
if (/\b(PLANTA BAIXA|PLANTAS) .*\b(LAYOUT|COBERTURA|CORTES?)\b/.test(F) && !/TERREO|SUPERIOR|PAV/.test(F)) return null;
if (/\b(COBERTURA|CORTES|FACHADAS) E \b/.test(F)) return null;
if (/^PROJ\b|\bPROJECAO\b/.test(F)) return null;
if (G === "reservatorio") H = "reservatorio";
else if (G === "cobertura") H = "cobertura";
else if (G === "planta" || G === "layout") {
var I;
if (/\bSUBSOLO\b/.test(F)) H = "subsolo";
else if (/\b(TERREO|TERREA)\b/.test(F)) H = "terreo";
else if (/\bMEZANINO\b/.test(F)) H = "mezanino";
else if (/\b(PAV(TO|IMENTO)?|ANDAR|PISO) TIPO\b|\bTIPO\b/.test(F)) H = "tipo";
else if ((I = /\b(\d{1,2}) ?O? ?(PAV|PAVTO|PAVIMENTO|ANDAR|PISO)\b/.exec(F)) || (I = /\b(PAV|PAVTO|PAVIMENTO|ANDAR|PISO) (\d{1,2})\b/.exec(F))) H = "n" + parseInt(/\d+/.exec(I[0])[0], 10);
else if (/\b(PRIMEIRO)\b/.test(F)) H = "n1";
else if (/\b(SEGUNDO)\b/.test(F)) H = "n2";
else if (/\b(TERCEIRO)\b/.test(F)) H = "n3";
else if (/\b(SUPERIOR|SUP)\b/.test(F)) H = "superior";
else if (/\b(INFERIOR|INF)\b/.test(F)) H = "inferior";
else if (/\bCOBERTURA\b/.test(F)) H = "cobertura";
}
return { tipo: G, pav: H };
}
function o(E) {
var F = [];
((E && E.textos) || []).forEach(function (G) {
if (!G || !G.txt || !isFinite(G.x) || !isFinite(G.y) || G.bloco) return;
var H = n(G.txt); if (!H) return;
F.push({ txt: String(G.txt).replace(/\s+/g, " ").replace(/^ | $/g, "").slice(0, 70), x: G.x, y: G.y, tipo: H.tipo, pav: H.pav });
});
return F;
}
function p(E, F) {
if (!E || !F || !F.length) return null;
var G = F.map(function (M) { return { n: M, t: j(M.nome), y: h(M.y != null ? M.y : M.elevacao, 0) }; });
function H(M) { var N = G.filter(function (O) { return M.test(O.t); })[0]; return N ? N.n : null; }
var I = G.filter(function (M) { return !/TERRENO|FUNDA|SONDAG|SUBSOLO|COBERT|RESERVAT|BARRILETE|CAIXA|TELHAD|PLATIBANDA|BALDRAME|RESPALDO|VIGA|LAJE|FORRO|CUMEEIRA|BEIRAL|CINTA|OSSO|TOPO/.test(M.t); }).sort(function (M, N) { return M.y - N.y; });
var J, K;
if (E === "terreo") return H(/\bTERREO\b/) || (I[0] ? I[0].n : null);
if (E === "subsolo") return H(/\bSUBSOLO\b/);
if (E === "mezanino") return H(/\bMEZANINO\b/);
if (E === "reservatorio") return H(/RESERVAT|BARRILETE|CAIXA D/) || H(/\bCOBERT/);
if (E === "cobertura") return H(/\bCOBERT|TELHAD/);
if (E === "tipo") return H(/\bTIPO\b/);
if (E === "inferior") return H(/\bINFERIOR\b/) || (I[0] ? I[0].n : null);
if (E === "superior") {
K = H(/\bSUPERIOR\b|\bSUP\b/); if (K) return K;
return I.length >= 2 ? I[1].n : null;
}
if ((J = /^n(\d+)$/.exec(E))) {
var L = parseInt(J[1], 10);
K = G.filter(function (M) { var N = /\b(\d{1,2}) ?O? ?(PAV|PAVTO|PAVIMENTO|ANDAR|PISO)\b/.exec(M.t) || /\b(PAV|PAVTO|PAVIMENTO|ANDAR|PISO) (\d{1,2})\b/.exec(M.t); return N && parseInt(/\d+/.exec(N[0])[0], 10) === L; })[0];
if (K) return K.n;
return I.length > L ? I[L].n : null;
}
return null;
}
var q = { planta: "Planta baixa", cobertura: "Planta de cobertura", reservatorio: "Planta do reservatório", layout: "Planta de layout", corte: "Corte", fachada: "Fachada", situacao: "Situação", locacao: "Locação", detalhe: "Detalhe", "": "Desenho" };
function r(E, F, G) {
G = G || {};
var H = o(E), I = {};
var J = { planta: 1, cobertura: 1, reservatorio: 1, layout: 1 };
function K(V) {
return m(E, V).filter(function (W) { return W.n >= h(G.minLinhas, e) && Math.min(W.x1 - W.x0, W.y1 - W.y0) >= h(G.minLado, f); });
}
function L(V, W) {
var X = -1, Y = 4;
W.forEach(function (Z, _) {
var $ = V.x < Z.x0 ? Z.x0 - V.x : V.x > Z.x1 ? V.x - Z.x1 : 0, aa = V.y < Z.y0 ? Z.y0 - V.y : V.y > Z.y1 ? V.y - Z.y1 : 0, ba = Math.sqrt($ * $ + aa * aa);
if (ba < Y) { Y = ba; X = _; }
});
return X;
}
var M = G.vao != null || G.longa != null ? [{ vao: h(G.vao, c), longa: h(G.longa, d), celula: G.celula }]
: [{ vao: c, longa: d }, { vao: c, longa: 20 }, { vao: 1.0, longa: 20, celula: 0.25 }, { vao: 0.75, longa: 20, celula: 0.25 }];
var N = null, O = -1, P = [];
M.forEach(function (V) {
var W = K(V), X = {}, Y = 0, Z = 0, _ = 0;
H.forEach(function ($) { if (!J[$.tipo]) return; var aa = L($, W); if (aa >= 0) X[aa] = (X[aa] || 0) + 1; });
Object.keys(X).forEach(function ($) { if (X[$] !== 1) return; Y++; Z += W[$].n; _ += (W[$].x1 - W[$].x0) * (W[$].y1 - W[$].y0); });
P.push({ L: W, n: Y, linhas: Z, area: _ });
if (Y > O) O = Y;
});
var Q = P.filter(function (V) { return V.n === O; }), R = 0;
Q.forEach(function (V) { if (V.linhas > R) R = V.linhas; });
Q.forEach(function (V) { if (V.linhas >= R * 0.97 && (!N || V.area < N.area - 1e-6)) N = V; });
N = N ? N.L : [];
var S = 0.3;
var T = N.map(function (V, W) {
return { id: "r" + (W + 1), x0: i(V.x0 - S), y0: i(V.y0 - S), x1: i(V.x1 + S), y1: i(V.y1 + S), n: V.n, titulo: "", tipo: "", pav: "", nivelId: null, importar: false };
});
H.forEach(function (V, W) {
var X = L(V, T), Y = X >= 0 ? T[X] : null;
if (!Y) return;
var Z = { planta: 5, cobertura: 5, reservatorio: 5, layout: 4, corte: 2, fachada: 2, situacao: 3, locacao: 3, detalhe: 1 };
if (!Y.titulo || (Z[V.tipo] || 0) > (Z[Y.tipo] || 0)) { Y.titulo = V.txt; Y.tipo = V.tipo; Y.pav = V.pav; I[W] = 1; }
});
var U = {};
T.forEach(function (V) {
var W = (V.tipo === "planta" || V.tipo === "cobertura" || V.tipo === "reservatorio" || V.tipo === "layout") ? p(V.pav, F) : null;
V.nivelId = W ? W.id : null;
V.rotulo = V.titulo || q[V.tipo || ""];
});
["planta", "cobertura", "reservatorio", "layout"].forEach(function (V) {
T.forEach(function (W) {
if (W.tipo !== V || W.nivelId == null || U[W.nivelId]) return;
U[W.nivelId] = 1; W.importar = true;
});
});
return T;
}
function s(E, F) {
var G = Math.min(F.x0, F.x1), H = Math.max(F.x0, F.x1), I = Math.min(F.y0, F.y1), J = Math.max(F.y0, F.y1);
var K = [], L, M;
var N = (E && E.segmentos) || [];
for (L = 0; L < N.length; L++) {
M = N[L];
var O = M.x2 - M.x1, P = M.y2 - M.y1, Q = 0, R = 1, S = [-O, O, -P, P], T = [M.x1 - G, H - M.x1, M.y1 - I, J - M.y1], U, V, W = false;
for (U = 0; U < 4; U++) {
if (S[U] === 0) { if (T[U] < 0) { W = true; break; } }
else { V = T[U] / S[U]; if (S[U] < 0) { if (V > R) { W = true; break; } if (V > Q) Q = V; } else { if (V < Q) { W = true; break; } if (V < R) R = V; } }
}
if (W || !(R >= Q)) continue;
var X = { x1: M.x1 + Q * O, y1: M.y1 + Q * P, x2: M.x1 + R * O, y2: M.y1 + R * P, layer: M.layer };
if (M.curva) X.curva = true; if (M.bloco) X.bloco = M.bloco;
K.push(X);
}
var Y = ((E && E.textos) || []).filter(function (_) { return _ && _.x >= G && _.x <= H && _.y >= I && _.y <= J; });
var Z = ((E && E.inserts) || []).filter(function (_) { if (!_ || _.nivel) return false; var $ = _.cx != null ? _.cx : _.x, aa = _.cy != null ? _.cy : _.y; return $ >= G && $ <= H && aa >= I && aa <= J; });
return { segmentos: K, textos: Y, inserts: Z, extents: K.length ? { x0: G, y0: I, x1: H, y1: J } : null, unidade: E && E.unidade, layers: {} };
}
function t(E, F) {
var G = [], H = {}, I, J, K, L;
for (I = 0; I < E.length; I++) {
J = E[I]; if (J.curva || J.bloco) continue;
K = Math.abs(J.x2 - J.x1) + Math.abs(J.y2 - J.y1); if (K < 0.4) continue;
var M = Math.abs(J.x2 - J.x1), N = Math.abs(J.y2 - J.y1);
if (!(M < 0.01 || N < 0.01)) continue;
L = Math.round(J.x1 / g) + "," + Math.round(J.y1 / g); if (!H[L]) { H[L] = 1; G.push([J.x1, J.y1]); }
L = Math.round(J.x2 / g) + "," + Math.round(J.y2 / g); if (!H[L]) { H[L] = 1; G.push([J.x2, J.y2]); }
}
if (G.length > F) { var O = G.length / F, P = []; for (I = 0; I < F; I++) P.push(G[Math.floor(I * O)]); G = P; }
return G;
}
function u(E, F, G) {
G = G || {};
var H = t((E && E.segmentos) || [], h(G.max, 1000)), I = t((F && F.segmentos) || [], h(G.max, 1000));
if (H.length < 8 || I.length < 8) return { dx: 0, dy: 0, votos: 0, segundo: 0, confianca: 0, ok: false };
var J = {}, K, L, M, N = null, O = 0, P = 2097152, Q = 1048576, R, S;
for (K = 0; K < H.length; K++) for (L = 0; L < I.length; L++) {
R = Math.round((H[K][0] - I[L][0]) / g) + Q; S = Math.round((H[K][1] - I[L][1]) / g) + Q;
if (R < 0 || R >= P || S < 0 || S >= P) continue;
M = R * P + S;
J[M] = (J[M] || 0) + 1;
}
for (M in J) if (J[M] > O) { O = J[M]; N = +M; }
if (N == null) return { dx: 0, dy: 0, votos: 0, segundo: 0, confianca: 0, ok: false };
var T = (N % P) - Q, U = Math.round((N - (N % P)) / P) - Q, V = 0, W, X;
for (M in J) { X = (+M % P) - Q; W = Math.round((+M - (+M % P)) / P) - Q; if (Math.abs(W - U) <= 2 && Math.abs(X - T) <= 2) continue; if (J[M] > V) V = J[M]; }
var Y = Math.min(H.length, I.length), Z = Math.max(0, Math.min(1, (O - V) / Math.max(1, O))) * Math.min(1, O / (Y * 0.12));
return { dx: i(U * g), dy: i(T * g), votos: O, segundo: V, confianca: Math.round(Z * 100) / 100, ok: O >= 12 && O >= V * 1.5 && O >= Y * 0.06 };
}
var v = /^\s*(?:N\.?\s?A\.?|N\.?\s?O\.?|N[IÍ]VEL|NV\.?|EL\.?)?\s*[:=]?\s*([+\-−±])\s*(\d{1,3})[.,](\d{2,3})\s*m?\s*$/i;
function w(E) {
var F = v.exec(String(E == null ? "" : E)); if (!F) return null;
var G = parseFloat(F[2] + "." + F[3]); if (!isFinite(G)) return null;
return F[1] === "-" || F[1] === "−" ? -G : G;
}
function x(E, F) {
var G = {}, H = [];
((E && E.textos) || []).forEach(function (I) {
if (!I || !(I.x >= F.x0 && I.x <= F.x1 && I.y >= F.y0 && I.y <= F.y1)) return;
var J = w(I.txt); if (J === null) return;
var K = J.toFixed(2); G[K] = (G[K] || 0) + 1;
});
Object.keys(G).forEach(function (I) { H.push({ v: parseFloat(I), n: G[I] }); });
return H.sort(function (I, J) { return J.n - I.n || J.v - I.v; });
}
var y = { subsolo: "Subsolo", inferior: "Pav. Inferior", terreo: "Térreo", mezanino: "Mezanino", superior: "Pav. Superior", tipo: "Pavimento tipo", cobertura: "Cobertura" };
function z(E) {
var F = /^n(\d+)$/.exec(E || "");
if (F) return parseInt(F[1], 10);
return { subsolo: -1, inferior: -0.5, terreo: 0, mezanino: 0.5, superior: 1, tipo: 1.5, cobertura: 99 }[E];
}
function A(E, F, G, H) {
H = H || {};
var I = h(H.peDireito, 2.8), J = {}, K = { planta: 3, cobertura: 3, layout: 1 };
(F || []).forEach(function (O) {
if (!K[O.tipo] || !O.pav || z(O.pav) === undefined) return;
if (!J[O.pav] || K[O.tipo] > K[J[O.pav].tipo]) J[O.pav] = O;
});
var L = {};
(F || []).forEach(function (O) { if (O.tipo !== "corte" && O.tipo !== "fachada") return; x(E, O).forEach(function (P) { var Q = P.v.toFixed(2); L[Q] = (L[Q] || 0) + P.n; }); });
var M = Object.keys(J).sort(function (O, P) { return z(O) - z(P); }).map(function (O) {
var P = J[O], Q = x(E, P), R = /^n(\d+)$/.exec(O);
var S = Q.slice().sort(function (U, V) { return V.n - U.n || (L[V.v.toFixed(2)] || 0) - (L[U.v.toFixed(2)] || 0) || V.v - U.v; })[0];
var T = p(O, G);
return { pav: O, nome: R ? R[1] + "º pavimento" : y[O], elevacao: S ? S.v : null, origem: S ? "desenho" : "estimada", candidatos: Q.slice(0, 6), regId: P.id,
existente: T ? { id: T.id, nome: T.nome, y: h(T.y != null ? T.y : T.elevacao, 0) } : null, difere: null };
});
var N = null;
M.forEach(function (O, P) {
if (O.elevacao !== null && N !== null && O.elevacao <= N + 0.5) { O.elevacao = null; O.origem = "estimada"; }
if (O.elevacao === null) O.elevacao = i(N === null ? 0 : N + I);
N = O.elevacao;
if (O.existente) O.difere = i(O.elevacao - O.existente.y);
});
return M;
}
function B(E, F, G, H) {
return { dx: i(E.dx + H.dx - F.x0 + G.x0), dy: i(E.dy - H.dy + F.y0 - G.y0) };
}
function C(E, F) { return { dx: i(E.x0 - F.x0), dy: i(E.y0 - F.y0), votos: 0, segundo: 0, confianca: 0, ok: false, canto: true }; }
var D = {
posicao: B, alinharPeloCanto: C,
cotaDoTexto: w, cotasNivel: x, niveisDoDesenho: A, NOME_PAV: y,
CEL: b, VAO: c, LONGA: d, MIN_LINHAS: e, MIN_LADO: f, PASSO_VOTO: g, ROTULO_TIPO: q,
norm: j, decodificar: k, caixaDe: l, ilhas: m, classificar: n, titulos: o,
nivelDoPav: p, regioes: r, recortar: s, alinhar: u
};
a.CadSepara = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
