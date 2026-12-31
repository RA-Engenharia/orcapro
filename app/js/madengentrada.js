/*RA:9b06e8d2aa38d0c87f6cbea9c46bd11e:5ccfa403e85e3ad7e0ffca07911e4c0d*/
(function (a) {
"use strict";
var b = 1;
function c(N, O) { if (N == null || N === "") return O; var P = Number(String(N).replace(/\s/g, "").replace(",", ".")); return isFinite(P) ? P : O; }
function d(N, O) { var P = Math.pow(10, O == null ? 4 : O); return Math.round(N * P) / P; }
function e(N) { return JSON.parse(JSON.stringify(N)); }
function f(N, O) { var P = e(N), Q; for (Q in (O || {})) P[Q] = (P[Q] && typeof P[Q] === "object" && !Array.isArray(P[Q]) && O[Q] && typeof O[Q] === "object") ? f(P[Q], O[Q]) : O[Q]; return P; }
function g(N, O) {
var P = [];
String(N == null ? "" : N).split(/\n+/).forEach(function (Q) {
Q = Q.replace(/#.*$/, "").trim(); if (!Q) return;
var R = Q.replace(/,/g, ".").split(/[\s;]+/).map(Number);
if (R.some(function (S) { return !isFinite(S); })) return;
if (O && R.length < O) return;
P.push(R);
});
return P;
}
function h(N) {
if (!N || N.length < 4) return { ok: false, erro: "O contorno precisa de ao menos 4 pontos." };
var O = N.length, P;
for (P = 0; P < O; P++) {
var Q = N[P], R = N[(P + 1) % O];
if (Math.abs(Q[0] - R[0]) > 1e-6 && Math.abs(Q[1] - R[1]) > 1e-6) return { ok: false, erro: "O lado " + (P + 1) + " é inclinado. O deck aceita contorno com lados a 0° e 90° (retângulo ou em L/T/U); divida o deck em retângulos para um contorno inclinado." };
}
var S = N.map(function (_) { return d(_[1], 4); }).filter(function (_, $, aa) { return aa.indexOf(_) === $; }).sort(function (_, $) { return _ - $; }), T = [];
for (P = 0; P + 1 < S.length; P++) {
var U = (S[P] + S[P + 1]) / 2, V = [];
for (var W = 0; W < O; W++) { var X = N[W], Y = N[(W + 1) % O]; if (Math.abs(X[0] - Y[0]) < 1e-6 && U > Math.min(X[1], Y[1]) && U < Math.max(X[1], Y[1])) V.push(X[0]); }
V.sort(function (_, $) { return _ - $; });
for (W = 0; W + 1 < V.length; W += 2) T.push([d(V[W], 4), d(V[W + 1], 4), S[P], S[P + 1]]);
}
var Z = [];
T.forEach(function (_) { var $ = Z.filter(function (aa) { return Math.abs(aa[0] - _[0]) < 1e-6 && Math.abs(aa[1] - _[1]) < 1e-6 && Math.abs(aa[3] - _[2]) < 1e-6; })[0]; if ($) $[3] = _[3]; else Z.push(_.slice()); });
return { ok: true, rects: Z };
}
function i(N) {
var O = g(N.t7 && N.t7.terrenoPts, 3), P = c(N.t7 && N.t7.terrenoConst, 0);
if (!O.length) return function () { return P; };
return function (Q, R) { var S = P, T = 1e9; O.forEach(function (U) { var V = Math.sqrt(Math.pow(U[0] - Q, 2) + Math.pow(U[1] - R, 2)); if (V < T) { T = V; S = U[2]; } }); return S; };
}
var j = function (N, O, P) {
return { id: N, nome: O, classe: "mlc:GL24h", pilar: P === "circular" ? { forma: "circular", d: 0.32 } : P === "duplo" ? { forma: "duplo", b: 0.14, h: 0.44 } : { forma: "quadrado", b: 0.28, h: 0.28 },
T: { b: 0.12, h: 0.36 }, V: { b: 0.26 }, VG: { b: 0.16, h: 0.36 }, limites: { T: { hMax: 0.36, bMax: 0.24 }, V: { bMax: 0.28 }, VG: { hMax: 0.48 } },
t2: { sistema: "", pilarB: 0.28 },
base: P === "duplo" ? "garfo" : "oculta", krBaseManual: "", deckVigaB: "", deckPilarete: P === "circular" ? { forma: "circ", d: 0.16 } : { forma: "ret", b: 0.14 },
materiais: { casa: "MLC GL24h aplainada", deck: "MLC GL24h tratada (autoclave)", pilaresDeck: "Eucalipto roliço autoclavado", telha: "Telha termoacústica PIR 30 mm", forro: "Lambri de pinus tratado 25 mm" } };
};
function k() {
var N = [j("A", "Pilar quadrado, base em cruz oculta", "quadrado"), j("B", "Pilar duplo, base em garfo aparente", "duplo"), j("C", "Pilar circular, base em cruz", "circular")];
N[1].t2.pilarB = 0.32; N[2].t2.sistema = "outro";
return {
v: b,
obra: { nome: "", local: "", lat: null, lon: null, v0: null, s1tipo: "plano", s1: 1.0, categoria: "II", grupoS3: 20233, umidade: 3, usoCat: 4,
faces: { frente: { fechada: true, vedacao: "misto" }, fundo: { fechada: true, vedacao: "misto" }, esquerda: { fechada: true, vedacao: "misto" }, direita: { fechada: true, vedacao: "misto" } }, ventoH: null, ventoHCumeeira: null },
tip: "T1",
t1: { p1x: 0, p1y: 0, vao: 6, comp: 6, cotaPiso: 0, peDireito: 2.4, altDisp: 0.7, incl: 4.8, beiral: { esq: 1.0, dir: 1.0, frente: 1.0, fundo: 1.0 }, afast: { esq: 0.18, dir: 0.18, frente: 0.2, fundo: 0.2 },
vAltVar: true, hPonta: 0.30, hPontaMax: null, lambri: 0.025, sTerca: 0.95, hParedeTopo: null, telhaPeso: 0.12, lambriPeso: 6.0 },
t2: { vao: 8, comp: 12, peDireito: 3.0, incl: 30, cotaPiso: 0, beiral: { esq: 0.8, dir: 0.8, frente: 0.8, fundo: 0.8 }, sistema: "tesoura", sTes: 4.0, sCaibro: 1.0, vMaxCumeeira: 4.0, sTercaMax: 1.4,
telhaPeso: 0.55, telhaDescricao: "telha cerâmica com ripas", assento: "deslizante", vergasVidro: false },
t3: { planta: "retangular", l1x0: 4, l1w: 4, l1c: 11, l2x0: 0, l2w: 0, l2c: 11, vaoB: 5, compB: 11, vao: 8, comp: 12, peDireito: 3.0, incl: 30, cotaPiso: 0, beiral: 0.8, sTes: 4.0, sTercaMax: 1.4, vMaxPilar: 4.0, telhaPeso: 0.55, telhaDescricao: "telha cerâmica com ripas", tesoura: "pratt" },
t5: { vao: 3.6, comp: 6.0, peDireito: 2.8, balCaibro: 0.5, balViga: 0.5, sPilarMax: 3.0, sCaibro: 0.6, mfD: 0.7, plantas: 0, ripado: { ativo: false, s: 0.12, b: 0.03, h: 0.05 }, cobertura: { tipo: "nenhuma", peso: "", incl: 10 }, encostado: { ativo: false, lado: "alto" }, obstrucao: "", presaEm: "caibros", diafragma: "nao" },
t4: { fechamento: "", n: "6", R: 4, peDireito: 3.0, incl: 30, cotaPiso: 0, beiral: 0.8, vMaxPilar: 4.0, sTercaMax: 1.4, telhaPeso: 0.55, telhaDescricao: "telha cerâmica com ripas", pilarCentral: "nao", caibroMeio: "auto" },
t7: { ativo: false, terrenoConst: 0, terrenoPts: "", decks: [], escada: null, escadaMat: "", guardaCorpo: "" },
deck: { guardaCorpo: { regiao: "", h: "1.10" }, cargas: { sobrecarga: "2.5" }, lateral: { vento: "", topoTravado: false }, estab: "" },
opcoes: N,
ativa: "A",
extras: { porta138: 0, porta108: 0, portao: 0, ripado: 0, condutoresM: 8, diariasMunck: 4, prazoSemanas: 8 },
precos: {}, bdi: 0.2624, passo: { largura: 0.02, altura: 0.04 }, limVao: 300, limBalanco: 150
};
}
function l() { return { id: "DS", nome: "Deck superior", modo: "mascara", contorno: "", rects: "", recortes: "", linhasExtras: "", cota: 3.0, tabua: 0.021, barrote: { b: 0.06, h: 0.16, passo: 0.50 }, viga: { b: 0.12, h: 0.24, espacamento: 2.0 } }; }
function m(N) {
var O = c(N.cota, 0) - c(N.tabua, 0.021) - c(N.barrote && N.barrote.h, 0.2) - c(N.vigaH, 0.48) - c(N.zBase, 0), P = N.contrav || "auto";
if (P === "auto") P = O > 3.0 ? "madeira" : "nenhum";
if (P === "nenhum") return {};
return P === "tirante" ? { contraventamento: { tipo: "tirante" }, cv: { d: 0.016 } } : { contraventamento: { tipo: "madeira" }, cv: { b: 0.12, h: 0.20 } };
}
function n(N, O) { Object.keys(O || {}).forEach(function (P) { N[P] = O[P]; }); return N; }
function o() { return { id: "DI", nome: "Deck inferior", modo: "retangulo", x0: 0, x1: 4, y0: 0, y1: 3, cota: 1.5, tabua: 0.021, vigasYs: "0.15 2.85", vigaB: 0.20, vigaH: 0.48, barrote: { b: 0.06, h: 0.20, passo: 0.50, inicio: 0.15 }, pilares: "", pilarD: 0.30, zBase: 0 }; }
function p(N) {
var O = k();
if (!N || typeof N !== "object") return O;
var P = f(O, N);
if (!N.obra || N.obra.grupoS3 == null) P.obra.grupoS3 = 2;
if (!Array.isArray(N.opcoes) || !N.opcoes.length) P.opcoes = O.opcoes;
else P.opcoes = N.opcoes.map(function (Q, R) { return f(O.opcoes[R] || O.opcoes[0], Q); });
if (!P.opcoes.some(function (Q) { return Q.id === P.ativa; })) P.ativa = P.opcoes[0].id;
P.v = b; return P;
}
function q(N, O) { var P = N.opcoes.filter(function (Q) { return Q.id === (O || N.ativa); })[0]; return P || N.opcoes[0]; }
function r(N) {
var O = N.t1, P = c(O.p1x, 0), Q = c(O.p1y, 0), R = c(O.vao, 0), S = c(O.comp, 0), T = O.beiral, U = O.afast;
var V = [d(P, 4), d(P + R, 4)], W = [d(Q, 4), d(Q + S, 4)], X = c(O.cotaPiso, 0), Y = d(X + c(O.peDireito, 2.4), 4);
return {
nome: N.obra.nome || "Estrutura de madeira", origem: { x: V[0], y: W[0] }, pilares: { x: V, y: W },
teto: { x0: d(V[0] - c(T.esq, 0), 3), x1: d(V[1] + c(T.dir, 0), 3), y0: d(W[0] - c(T.frente, 0), 3), y1: d(W[1] + c(T.fundo, 0), 3) },
parede: { x0: d(V[0] - c(U.esq, 0), 3), x1: d(V[1] + c(U.dir, 0), 3), y0: d(W[0] - c(U.frente, 0), 3), y1: d(W[1] + c(U.fundo, 0), 3) },
baseZ: X, vidroTopo: Y, zTelhaRef: d(Y + c(O.altDisp, 0.7), 4), yRef: W[1],
cobertura: { incl: d(c(O.incl, 4.8) / 100, 5), lambri: c(O.lambri, 0.025), sTercaMax: c(O.sTerca, 0.95), hMinV: 0.30, hPonta: O.vAltVar === false ? 99 : c(O.hPonta, 0.30), hPontaMax: O.vAltVar === false ? 99 : (O.hPontaMax != null && O.hPontaMax !== "" ? Math.max(c(O.hPontaMax, 0.30), c(O.hPonta, 0.30)) : c(O.hPonta, 0.30)), escOff: 0.55, nEsc: 2 },
hParedeTopo: O.hParedeTopo != null && O.hParedeTopo !== "" ? c(O.hParedeTopo, 1.9) : d(Math.round((c(O.peDireito, 2.4) / 2 + 0.74) * 10) / 10, 1)
};
}
function s(N, O) {
var P = N.obra, Q = O.parede, R = O.cobertura.incl, S = function (V) { return O.zTelhaRef + R * (O.yRef - V) - O.baseZ; };
var T = P.ventoH != null && P.ventoH !== "" ? c(P.ventoH, 3) : d(Math.max(S(O.pilares.y[1]), 2.4), 1);
var U = P.ventoHCumeeira != null && P.ventoHCumeeira !== "" ? c(P.ventoHCumeeira, T + 0.4) : d(T + 0.4, 1);
return { local: { lat: c(P.lat, null), lon: c(P.lon, null), descricao: P.local || "" }, s1: { tipo: P.s1tipo === "plano" ? "plano" : P.s1tipo, valor: c(P.s1, 1) }, categoria: P.categoria, grupoS3: c(P.grupoS3, 2),
geometria: { a: d(Q.x1 - Q.x0, 3), b: d(Q.y1 - Q.y0, 3), h: T, hCumeeira: U, inclinacaoGraus: Math.atan(R) * 180 / Math.PI, cobertura: "uma-agua", ladoAlto: "esquerda", nervuras: "retangulares" },
faces: e(P.faces) };
}
function t(N) {
var O = N.pilar.forma === "circular" ? { forma: "circular", d: c(N.pilar.d, 0.3) } : N.pilar.forma === "duplo" ? { forma: "duplo", b: c(N.pilar.b, 0.14), h: c(N.pilar.h, 0.44) }
: { forma: "quadrado", b: c(N.pilar.b, 0.28), h: c(N.pilar.b, 0.28) };
if (N.pilar.forma === "retangular") O = { forma: "retangular", b: c(N.pilar.b, 0.2), h: c(N.pilar.h, 0.3) };
return { T: { b: c(N.T.b, 0.12), h: c(N.T.h, 0.36) }, V: { b: c(N.V.b, 0.26) }, VG: { b: c(N.VG.b, 0.16), h: c(N.VG.h, 0.36) }, P: O };
}
function u(N, O) {
var P = N.t7; if (!P || !P.ativo) return null;
var Q = i(N), R = [], S = [];
(P.decks || []).forEach(function (Y) {
if (Y.modo === "retangulo") {
var Z = g(Y.pilares, 2);
if (!Z.length) R.push(Y.nome + ": informe os pilares (um por linha: x y).");
S.push({ id: Y.id, nome: Y.nome, modo: "retangulo", x0: c(Y.x0, 0), x1: c(Y.x1, 0), y0: c(Y.y0, 0), y1: c(Y.y1, 0), cota: c(Y.cota, 0), tabua: c(Y.tabua, 0.021),
vigas: { ys: g(Y.vigasYs, 1).reduce(function (ba, ca) { return ba.concat(ca); }, []), b: c(Y.vigaB, 0.2), h: c(Y.vigaH, 0.48) }, barrote: { b: c(Y.barrote.b, 0.06), h: c(Y.barrote.h, 0.2), passo: c(Y.barrote.passo, 0.5), inicio: c(Y.barrote.inicio, 0.15) },
pilares: Z.map(function (ba) { return [ba[0], ba[1]]; }), pilar: n({ d: c(Y.pilarD, 0.3), zBase: c(Y.zBase, 0), engastado: true,
material: "Eucalipto roliço autoclavado CCA, categoria de uso 5 (água salgada — NBR 16143)", especificacao: "eucalipto roliço autoclavado Ø" + Math.round(c(Y.pilarD, 0.3) * 100) + " cm, categoria 5 (água salgada), topo com chapéu de proteção" }, m(Y)) });
} else {
var _ = g(Y.rects, 4).map(function (ba) { return [ba[0], ba[1], ba[2], ba[3]]; });
if (!_.length && String(Y.contorno || "").trim()) {
var $ = h(g(Y.contorno, 2)); if (!$.ok) R.push(Y.nome + ": " + $.erro); else _ = $.rects;
}
if (!_.length) R.push(Y.nome + ": informe o contorno (pontos x y) ou os retângulos (x0 x1 y0 y1).");
var aa = g(Y.recortes, 4).map(function (ba) { return [ba[0], ba[1], ba[2], ba[3]]; });
S.push({ id: Y.id, nome: Y.nome, modo: "mascara", rects: _, recortes: aa, linhasExtras: g(Y.linhasExtras, 1).reduce(function (ba, ca) { return ba.concat(ca); }, []),
areaRecortes: aa.reduce(function (ba, ca) { return ba + (ca[1] - ca[0]) * (ca[3] - ca[2]); }, 0), cota: c(Y.cota, 0), tabua: c(Y.tabua, 0.021), terreno: Q, muretaSeAbaixoDoTerreno: !!Q && !Y.semMureta,
barrote: { b: c(Y.barrote.b, 0.06), h: c(Y.barrote.h, 0.16), passo: c(Y.barrote.passo, 0.5) }, viga: { b: c(O.deckVigaB, 0) > 0 ? c(O.deckVigaB, 0) : c(Y.viga.b, 0.12), h: c(Y.viga.h, 0.24), espacamento: c(Y.viga.espacamento, 2) },
pilarete: O.deckPilarete.forma === "circ" ? { forma: "circ", d: c(O.deckPilarete.d, 0.16) } : { forma: "ret", b: c(O.deckPilarete.b, 0.14) }, baseTipo: O.base === "garfo" ? "garfo" : "oculta", deckBaixo: O.deckBaixo === "pilareteX" ? "pilareteX" : "pedestal" });
}
});
var T = { decks: S, guardaCorpo: [], erros: R };
var U = P.escadaMat || (P.escada ? (g(P.escada.xs, 1).length ? "madeira" : "outro") : "nenhuma");
if (P.escada && U !== "nenhuma") {
var V = P.escada, W = g(V.xs, 1).reduce(function (Y, Z) { return Y.concat(Z); }, []);
if (U === "madeira" && !W.length) R.push("Escada de madeira: informe o X das longarinas (ou escolha \"outro material\" / \"nenhuma\").");
T.escada = { longarinas: U !== "madeira" || !W.length ? null : { xs: W, y0: c(V.y0, 0), y1: c(V.y1, 0), z0: c(V.z0, 0), z1: c(V.z1, 0), b: c(V.b, 0.06), h: c(V.h, 0.28) }, degraus: Math.round(c(V.degraus, 0)), material: U, vao: { y0: c(V.y0, 0), y1: c(V.y1, 0), z0: c(V.z0, 0), z1: c(V.z1, 0) } };
}
function X(Y) { return String(Y || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(); }
String(P.guardaCorpo || "").split(/\n+/).forEach(function (Y) {
var Z = /^(.*?)[;|]\s*([\d.,]+)\s*$/.exec(Y.trim()); if (!Z) return;
var _ = Z[1].trim(), $ = { onde: _, L: c(Z[2], 0) }, aa = X(_), ba = S.filter(function (ca) { var da = X(ca.nome); return da && aa.indexOf(da) === 0; });
if (ba.length === 1) $.deck = ba[0].id;
T.guardaCorpo.push($);
});
return T;
}
function v(N, O) {
var P = N.t2.sistema === "cumeeira" ? "cumeeira" : "tesoura", Q = O && O.t2 && O.t2.sistema;
if (Q === "outro") return P === "tesoura" ? "cumeeira" : "tesoura";
return Q === "tesoura" || Q === "cumeeira" ? Q : P;
}
function w(N, O) {
var P = N.t2, Q = P.beiral || {}, R = v(N, O);
var S = { nome: N.obra.nome || "Casa de duas águas", a: c(P.comp, 12), b: c(P.vao, 8), peDireito: c(P.peDireito, 3), baseZ: c(P.cotaPiso, 0), incl: d(c(P.incl, 30) / 100, 5),
beiral: { frente: c(Q.frente, 0.8), fundo: c(Q.fundo, 0.8), esq: c(Q.esq, 0.8), dir: c(Q.dir, 0.8) }, sistema: R, vMaxPilar: c(P.vMaxCumeeira, 4),
telha: { peso: c(P.telhaPeso, 0.55), descricao: P.telhaDescricao || "telha com ripas" }, cobertura: { sTercaMax: c(P.sTercaMax, 1.4) }, tesoura: { sTes: c(P.sTes, 4), tipo: R === "tesoura" && P.sistema === "tesoura-howe" ? "howe" : (R === "tesoura" && P.sistema === "tesoura-fink" ? "fink" : "pratt") },
cumeeira: { sCaibro: c(P.sCaibro, 1), pilaresIntermediarios: null, assento: P.assento === "fixo" ? "fixo" : "deslizante", tirante: false }, vergas: null };
if (Array.isArray(P.pilaresX) && P.pilaresX.length) S.pilaresX = P.pilaresX.map(function (T) { return c(T, 0); });
if (P.semPilarOitao) S.semPilarOitao = true;
return S;
}
function x(N, O, P) {
var Q = Math.max(0.16, c(O.t2 && O.t2.pilarB, 0.2)), R = { forma: "quadrado", b: Q, h: Q };
function S(T) { return JSON.parse(JSON.stringify(T)); }
if (P === "tesoura") return { P: S(R), PO: S(R), PC: S(R), FR: { b: 0.12, h: 0.24 }, BS: { b: N.t2.sistema === "tesoura-fink" ? 0.08 : 0.10, h: 0.20 }, BI: { b: 0.10, h: 0.20 }, PD: { b: 0.08, h: 0.12 }, DG: { b: 0.08, h: 0.12 }, T: { b: 0.08, h: 0.20 }, CM: { b: 0.10, h: 0.24 } };
return { P: S(R), PO: S(R), PC: S(R), FR: { b: 0.12, h: 0.24 }, CM: { b: 0.12, h: 0.30 }, CB: { b: 0.06, h: 0.20 }, TI: { d: 0.016 } };
}
function y(N, O) {
var P = q(N, O), Q = N.obra, R = v(N, P), S = w(N, P);
var T = { params: S, vento: { local: { lat: c(Q.lat, null), lon: c(Q.lon, null), descricao: Q.local || "" }, s1: { tipo: Q.s1tipo === "plano" ? "plano" : Q.s1tipo, valor: c(Q.s1, 1) }, categoria: Q.categoria, grupoS3: c(Q.grupoS3, 2), faces: e(Q.faces) },
classe: P.classe, umidade: c(Q.umidade, 3), limVao: N.limVao, limBalanco: N.limBalanco, krBase: c(P.krBaseManual, 0) > 0 ? c(P.krBaseManual, 0) : undefined, opcao: P.id, pesoMLC: 5.0 };
var U = e(P); U.nome = "Pilar " + Math.round(c(P.t2 && P.t2.pilarB, 0.28) * 100) + " cm, " + (R === "tesoura" ? "tesouras" : "cumeeira portante") + ", " + String(P.classe || "").replace("mlc:", "");
return { proj: T, partida: x(N, P, R), t7: null, opcao: U, extras: e(N.extras), nome: Q.nome, t2: true, sistema: R };
}
function z(N) {
var O = N.t3 || {}, P = O.planta === "TU", Q = O.planta === "L" ? { planta: "L", c: c(O.compB, 11), bb: c(O.vaoB, 5) } : (P ? { planta: "TU" } : {});
var R = P ? (Array.isArray(O.legs) ? O.legs : [{ x0: O.l1x0, w: O.l1w, c: O.l1c }].concat(c(O.l2w, 0) > 0 ? [{ x0: O.l2x0, w: O.l2w, c: O.l2c }] : [])).map(function (T) { return { x0: c(T.x0, 0), w: c(T.w, 0), c: c(T.c, 0) }; }) : undefined;
var S = { nome: N.obra.nome || "Telhado de 4 águas", planta: Q.planta, c: Q.c, bb: Q.bb, a: c(O.comp, 12), b: c(O.vao, 8), peDireito: c(O.peDireito, 3), baseZ: c(O.cotaPiso, 0), incl: d(c(O.incl, 30) / 100, 5), beiral: c(O.beiral, 0.8), vMaxPilar: c(O.vMaxPilar, 4),
telha: { peso: c(O.telhaPeso, 0.55), descricao: O.telhaDescricao || "telha com ripas" }, cobertura: { sTercaMax: c(O.sTercaMax, 1.4) }, tesoura: { sTes: c(O.sTes, 4), tipo: O.tesoura === "howe" ? "howe" : "pratt" } };
if (P) S.legs = R;
if (P && O.anel) { S.anel = true; S.c = c(O.compC, 0); S.wV = c(O.wV, 0); if (O.avisoFaixas) S.avisoFaixas = String(O.avisoFaixas); }
return S;
}
function A(N, O) {
var P = Math.max(0.16, c(N.t2 && N.t2.pilarB, 0.28)), Q = { forma: "quadrado", b: P, h: P };
function R(T) { return JSON.parse(JSON.stringify(T)); }
function S(T, U) { Object.keys(U || {}).forEach(function (V) { T[V] = U[V]; }); return T; }
return S({ P: R(Q), PO: R(Q), FR: { b: 0.12, h: 0.24 }, BS: { b: 0.10, h: 0.20 }, BI: { b: 0.10, h: 0.20 }, PD: { b: 0.08, h: 0.12 }, DG: { b: 0.08, h: 0.12 }, MS: { b: 0.10, h: 0.20 }, MI: { b: 0.10, h: 0.20 }, MP: { b: 0.08, h: 0.12 }, MG: { b: 0.08, h: 0.12 }, T: { b: 0.08, h: 0.20 }, CM: { b: 0.10, h: 0.24 }, E: { b: 0.12, h: 0.30 }, LB: { b: 0.10, h: 0.10 }, DX: { b: 0.12, h: 0.12 }, DP: { b: 0.12, h: 0.12 } }, O ? { RC: { b: 0.12, h: 0.30 }, CB: { b: 0.10, h: 0.24 } } : null);
}
function B(N) {
var O = N.t4 || {};
return { nome: N.obra.nome || "Telhado poligonal", fechamento: O.fechamento === "aberto" || O.fechamento === "fechado" ? O.fechamento : "", n: c(O.n, 6) === 8 ? 8 : 6, R: c(O.R, 4), peDireito: c(O.peDireito, 3), baseZ: c(O.cotaPiso, 0), incl: d(c(O.incl, 30) / 100, 5), beiral: c(O.beiral, 0.8), vMaxPilar: c(O.vMaxPilar, 4),
telha: { peso: c(O.telhaPeso, 0.55), descricao: O.telhaDescricao || "telha com ripas" }, cobertura: { sTercaMax: c(O.sTercaMax, 1.4) }, pilarCentral: O.pilarCentral === "sim", caibroMeio: O.caibroMeio === "sim" ? true : (O.caibroMeio === "nao" ? false : "auto") };
}
function C(N) {
var O = Math.max(0.16, c(N.t2 && N.t2.pilarB, 0.28)), P = { forma: "quadrado", b: O, h: O };
function Q(R) { return JSON.parse(JSON.stringify(R)); }
return { P: Q(P), FR: { b: 0.12, h: 0.24 }, T: { b: 0.08, h: 0.20 }, CB: { b: 0.10, h: 0.24 }, PC: Q(P), E: { b: 0.12, h: 0.30 }, DX: { b: 0.12, h: 0.12 }, DP: { b: 0.12, h: 0.12 } };
}
function D(N, O) {
var P = q(N, O), Q = N.obra, R = B(N);
var S = { params: R, vento: { local: { lat: c(Q.lat, null), lon: c(Q.lon, null), descricao: Q.local || "" }, s1: { tipo: Q.s1tipo === "plano" ? "plano" : Q.s1tipo, valor: c(Q.s1, 1) }, categoria: Q.categoria, grupoS3: c(Q.grupoS3, 2), faces: e(Q.faces) },
classe: P.classe, umidade: c(Q.umidade, 3), limVao: N.limVao, limBalanco: N.limBalanco, krBase: c(P.krBaseManual, 0) > 0 ? c(P.krBaseManual, 0) : undefined, opcao: P.id, pesoMLC: 5.0 };
var T = e(P); T.nome = "Pilar " + Math.round(c(P.t2 && P.t2.pilarB, 0.28) * 100) + " cm, " + (R.n === 8 ? "octógono" : "hexágono") + (R.pilarCentral ? " com pilar central" : "") + ", " + String(P.classe || "").replace("mlc:", "");
return { proj: S, partida: C(P), t7: null, opcao: T, extras: e(N.extras), nome: Q.nome, t4: true, sistema: "poligonal" };
}
function E(N, O) {
var P = q(N, O), Q = N.obra, R = z(N);
var S = { params: R, vento: { local: { lat: c(Q.lat, null), lon: c(Q.lon, null), descricao: Q.local || "" }, s1: { tipo: Q.s1tipo === "plano" ? "plano" : Q.s1tipo, valor: c(Q.s1, 1) }, categoria: Q.categoria, grupoS3: c(Q.grupoS3, 2), faces: e(Q.faces) },
classe: P.classe, umidade: c(Q.umidade, 3), limVao: N.limVao, limBalanco: N.limBalanco, krBase: c(P.krBaseManual, 0) > 0 ? c(P.krBaseManual, 0) : undefined, opcao: P.id, pesoMLC: 5.0 };
var T = e(P); T.nome = (R.planta === "L" ? "Planta em L, " : (R.planta === "TU" ? "Planta em T/U, " : "")) + "Pilar " + Math.round(c(P.t2 && P.t2.pilarB, 0.28) * 100) + " cm, tesouras " + (R.tesoura.tipo === "howe" ? "Howe" : "Pratt") + ", " + String(P.classe || "").replace("mlc:", "");
return { proj: S, partida: A(P, R.planta === "L" || R.planta === "TU"), t7: null, opcao: T, extras: e(N.extras), nome: Q.nome, t3: true, sistema: "tesoura" };
}
function F(N) {
var O = N.t5 || {}, P = O.ripado || {}, Q = O.cobertura || {}, R = O.encostado || {};
return { nome: N.obra.nome || "Pergolado", vao: c(O.vao, 3.6), comp: c(O.comp, 6), peDireito: c(O.peDireito, 2.8), baseZ: 0, balCaibro: c(O.balCaibro, 0.5), balViga: c(O.balViga, 0.5), sPilarMax: c(O.sPilarMax, 3), sCaibro: c(O.sCaibro, 0.6), mfD: c(O.mfD, 0.7), estab: "mf", plantas: c(O.plantas, 0),
ripado: { ativo: P.ativo === true || P.ativo === "true", s: c(P.s, 0.12), b: c(P.b, 0.03), h: c(P.h, 0.05) },
cobertura: { tipo: Q.tipo || "nenhuma", peso: c(Q.peso, null), incl: d(c(Q.incl, 10) / 100, 5) },
encostado: { ativo: R.ativo === true || R.ativo === "true", lado: R.lado === "baixo" ? "baixo" : "alto" },
obstrucao: O.obstrucao === "sim" || O.obstrucao === "nao" ? O.obstrucao : null, coberturaPresaEm: O.presaEm === "ripas" ? "ripas" : "caibros", diafragma: O.diafragma === "sim" || O.diafragma === true };
}
function G(N) {
function O(P) { return JSON.parse(JSON.stringify(P)); }
return { P: O({ b: 0.14, h: 0.14 }), VP: { b: 0.08, h: 0.20 }, VS: { b: 0.06, h: 0.14 }, MF: { b: 0.08, h: 0.10 }, RP: { b: 0.03, h: 0.05 } };
}
function H(N, O) {
var P = q(N, O), Q = N.obra, R = F(N);
var S = { params: R, vento: { local: { lat: c(Q.lat, null), lon: c(Q.lon, null), descricao: Q.local || "" }, s1: { tipo: Q.s1tipo === "plano" ? "plano" : Q.s1tipo, valor: c(Q.s1, 1) }, categoria: Q.categoria, grupoS3: c(Q.grupoS3, 2) },
classe: P.classe, umidade: c(Q.umidade, 3), limVao: N.limVao, limBalanco: N.limBalanco, krBase: c(P.krBaseManual, 0) > 0 ? c(P.krBaseManual, 0) : undefined, opcao: P.id, pesoMLC: 5.0 };
var T = e(P); T.nome = "Pergolado " + (R.encostado.ativo ? "encostado" : "livre") + ", " + String(P.classe || "").replace("mlc:", "");
return { proj: S, partida: G(P), t7: null, opcao: T, extras: e(N.extras), nome: Q.nome, t5: true, sistema: "pergolado" };
}
function I(N, O) {
if (N.tip === "T2") return y(N, O);
if (N.tip === "T3") return E(N, O);
if (N.tip === "T5") return H(N, O);
if (N.tip === "T4") return D(N, O);
var P = q(N, O), Q = r(N);
var R = { params: Q, vento: s(N, Q), classe: P.classe, umidade: c(N.obra.umidade, 3), limVao: N.limVao, limBalanco: N.limBalanco, krBase: c(P.krBaseManual, 0) > 0 ? c(P.krBaseManual, 0) : undefined,
limites: e(P.limites), passo: e(N.passo), cargas: { telha: c(N.t1.telhaPeso, 0.12), lambriPeso: c(N.t1.lambriPeso, 6), outros: 0.03 }, opcao: P.id, pesoMLC: 5.0 };
return { proj: R, partida: t(P), t7: u(N, P), opcao: P, extras: e(N.extras), nome: N.obra.nome };
}
function J(N) {
var O = [], P = N.t1, Q = N.obra;
var R = N.tip === "T7";
if (N.tip === "T4") {
var S = N.t4;
if (Q.lat == null || Q.lon == null) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas) para achar o V0." });
if (S.fechamento !== "aberto" && S.fechamento !== "fechado") O.push({ passo: 2, texto: "Informe o fechamento das faces (aberto = cobertura isolada, NBR 6123 item 8.2; fechado = edificação fechada): o vento depende disso e não há padrão." });
if (!(c(S.R, 0) >= 1.8) || c(S.R, 0) > 12) O.push({ passo: 2, texto: "Informe o raio da planta (entre 1,8 e 12 m)." });
if (!(c(S.incl, 0) >= 5)) O.push({ passo: 2, texto: "Inclinação mínima de 5 % para telha." });
if (!(c(S.peDireito, 0) > 1)) O.push({ passo: 2, texto: "Informe o pé-direito." });
if (!(c(S.telhaPeso, 0) > 0)) O.push({ passo: 2, texto: "Informe o peso da telha (kN/m²)." });
if (!N.opcoes.some(function (aa) { return aa.id === N.ativa; })) O.push({ passo: 3, texto: "Escolha a opção." });
return { ok: O.length === 0, falta: O };
}
if (N.tip === "T3") {
var T = N.t3;
if (Q.lat == null || Q.lon == null) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas) para achar o V0." });
if (T.planta === "L") { try { var U = a.MadT3L || (typeof require === "function" ? require("./madt3l.js") : null); if (U) U.parametros(z(N)); } catch (aa) { O.push({ passo: 2, texto: "Planta em L: " + String(aa.message || aa).replace(/^madt3l:\s*/, "") }); } }
else if (T.planta === "TU") { try { var V = a.MadT3TUMembros || (typeof require === "function" ? require("./madt3tumembros.js") : null); if (V) V.parametros(z(N)); } catch (aa) { O.push({ passo: 2, texto: "Planta em T/U: " + String(aa.message || aa).replace(/^madt3tu:\s*/, "") }); } }
else if (!(c(T.vao, 0) >= 3) || !(c(T.comp, 0) > 1)) O.push({ passo: 2, texto: "Informe o vão (mínimo 3 m) e o comprimento da casa." });
else if (c(T.comp, 0) < c(T.vao, 0)) O.push({ passo: 2, texto: "O comprimento deve ser maior ou igual ao vão (gire a planta). Para planta quadrada use comprimento = vão." });
else if (T.planta !== "L" && c(T.comp, 0) - c(T.vao, 0) > 1e-6 && c(T.comp, 0) - c(T.vao, 0) < 0.5) O.push({ passo: 2, texto: "A diferença entre comprimento e vão está entre 0 e 0,5 m: use planta quadrada (comprimento = vão) ou afaste os lados em pelo menos 0,5 m." });
if (!(c(T.incl, 0) >= 5)) O.push({ passo: 2, texto: "Inclinação mínima de 5 % para telha." });
if (!(c(T.peDireito, 0) > 1)) O.push({ passo: 2, texto: "Informe o pé-direito." });
if (!(c(T.telhaPeso, 0) > 0)) O.push({ passo: 2, texto: "Informe o peso da telha (kN/m²)." });
if (!N.opcoes.some(function (aa) { return aa.id === N.ativa; })) O.push({ passo: 3, texto: "Escolha a opção." });
return { ok: O.length === 0, falta: O };
}
if (N.tip === "T5") {
var W = N.t5 || {}, X = W.cobertura || {};
if (Q.lat == null || Q.lon == null) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas) para achar o V0." });
if (!(c(W.vao, 0) >= 1.5 && c(W.vao, 0) <= 6.5)) O.push({ passo: 2, texto: "Informe o vão entre alinhamentos de pilares (1,5 a 6,5 m)." });
if (!(c(W.comp, 0) >= 1.5)) O.push({ passo: 2, texto: "Informe o comprimento do pergolado (mínimo 1,5 m)." });
if (!(c(W.peDireito, 0) >= 2.2)) O.push({ passo: 2, texto: "Informe o pé-direito (lado alto), mínimo 2,2 m." });
if ((X.tipo || "nenhuma") !== "nenhuma" && !(c(X.incl, 0) >= 5)) O.push({ passo: 2, texto: "A cobertura (policarbonato, vidro ou telha leve) exige inclinação mínima de 5 %." });
if (!N.opcoes.some(function (aa) { return aa.id === N.ativa; })) O.push({ passo: 3, texto: "Escolha a opção." });
if (!O.length) { try { var Y = a.MadT5 || (typeof require === "function" ? require("./madt5.js") : null); if (Y) Y.parametros(H(N, N.ativa).proj.params); } catch (aa) { O.push({ passo: 2, texto: "Parâmetros do pergolado: " + String(aa.message || aa).replace(/^madt5:\s*/, "") }); } }
return { ok: O.length === 0, falta: O };
}
if (N.tip === "T2") {
var Z = N.t2;
if (Q.lat == null || Q.lon == null) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas) para achar o V0." });
if (!(c(Z.vao, 0) > 1) || !(c(Z.comp, 0) > 1)) O.push({ passo: 2, texto: "Informe o vão (largura) e o comprimento da casa." });
else if (c(Z.comp, 0) < c(Z.vao, 0)) O.push({ passo: 2, texto: "A cumeeira corre pela maior dimensão: o comprimento deve ser maior ou igual ao vão (gire a planta)." });
if (!(c(Z.incl, 0) >= 5)) O.push({ passo: 2, texto: "Inclinação mínima de 5 % para telha." });
if (!(c(Z.peDireito, 0) > 1)) O.push({ passo: 2, texto: "Informe o pé-direito." });
if (!(c(Z.telhaPeso, 0) > 0)) O.push({ passo: 2, texto: "Informe o peso da telha (kN/m²)." });
if (!N.opcoes.some(function (aa) { return aa.id === N.ativa; })) O.push({ passo: 3, texto: "Escolha a opção." });
return { ok: O.length === 0, falta: O };
}
if (!R && (Q.lat == null || Q.lon == null)) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas) para achar o V0." });
if (R && (Q.lat == null || Q.lon == null) && !(c(N.deck && N.deck.lateral && N.deck.lateral.vento, 0) > 0)) O.push({ passo: 1, texto: "Informe a cidade da obra (ou as coordenadas): o vento do deck (NBR 6123) sai do V0 do local." });
if (!R && (!(c(P.vao, 0) > 1) || !(c(P.comp, 0) > 1))) O.push({ passo: 2, texto: "Informe o vão e o comprimento da cobertura." });
if (!R && !(c(P.incl, 0) >= 0)) O.push({ passo: 2, texto: "A inclinação não pode ser negativa." });
if (!R && !(c(P.peDireito, 0) > 1)) O.push({ passo: 2, texto: "Informe o pé-direito." });
if (N.tip === "T7" && !(N.t7 && N.t7.decks && N.t7.decks.length)) O.push({ passo: 2, texto: "Acrescente ao menos um deck." });
var _ = N.opcoes.filter(function (aa) { return aa.id === N.ativa; })[0];
if (!_) O.push({ passo: 3, texto: "Escolha a opção." });
try { var $ = I(N, N.ativa); ($.t7 && $.t7.erros || []).forEach(function (aa) { O.push({ passo: 2, texto: aa }); }); } catch (aa) { O.push({ passo: 2, texto: "Parâmetros da cobertura: " + aa.message }); }
return { ok: O.length === 0, falta: O };
}
var K = "117.0 92.0 5.495234000000001\n117.0 93.0 5.495234000000001\n117.0 94.0 5.495234000000001\n117.0 95.0 5.495234000000001\n117.0 96.0 5.495234000000001\n117.0 97.0 5.495234000000001\n117.0 98.0 5.59103110428218\n117.0 99.0 5.669624854369466\n117.0 100.0 5.748218604456751\n117.0 101.0 5.895051463490136\n117.0 102.0 6.147968348130082\n117.0 103.0 6.50370752561731\n117.0 104.0 7.020382383594717\n117.0 105.0 7.555002033992034\n117.0 106.0 8.12328498464894\n117.0 107.0 8.505780134260066\n117.0 108.0 8.630186213120135\n117.0 109.0 8.719907371775099\n117.0 110.0 8.855843774438245\n117.0 111.0 8.999280251358467\n117.0 112.0 9.160981029829449\n118.0 92.0 5.495234000000001\n118.0 93.0 5.495234000000001\n118.0 94.0 5.495234000000001\n118.0 95.0 5.495234000000001\n118.0 96.0 5.495234000000001\n118.0 97.0 5.558426156324078\n118.0 98.0 5.712757750873379\n118.0 99.0 5.8365027862856715\n118.0 100.0 5.915096536372957\n118.0 101.0 6.060570224150058\n118.0 102.0 6.313487108790005\n118.0 103.0 6.495234000000001\n118.0 104.0 6.781750139065652\n118.0 105.0 7.324238894776245\n118.0 106.0 7.8392135547094215\n118.0 107.0 8.241092744999948\n118.0 108.0 8.160147820643248\n118.0 109.0 8.647560380418327\n118.0 110.0 8.721593668756928\n118.0 111.0 8.836603619230837\n118.0 112.0 8.952433845964434\n119.0 92.0 5.495234000000001\n119.0 93.0 5.495234000000001\n119.0 94.0 5.495234000000001\n119.0 95.0 5.495234000000001\n119.0 96.0 5.601009123039098\n119.0 97.0 5.779707687815723\n119.0 98.0 5.872452300705881\n119.0 99.0 5.985607471157828\n119.0 100.0 6.081974468289163\n119.0 101.0 6.226088984809981\n119.0 102.0 6.479005869449928\n119.0 103.0 6.495234000000001\n119.0 104.0 6.542172862309344\n119.0 105.0 7.088193776465098\n119.0 106.0 7.423647108780038\n119.0 107.0 7.710927520116412\n119.0 108.0 7.673035428218864\n119.0 109.0 7.462620904874504\n119.0 110.0 8.502336257645966\n119.0 111.0 8.651254766051776\n119.0 112.0 8.82914321764087\n120.0 92.0 5.443591205560949\n120.0 93.0 5.495234000000001\n120.0 94.0 5.495234000000001\n120.0 95.0 5.619563657933861\n120.0 96.0 5.824554416523425\n120.0 97.0 6.01659144161513\n120.0 98.0 6.0864102772690485\n120.0 99.0 6.149382264116662\n120.0 100.0 6.248852400205369\n120.0 101.0 6.391607745469904\n120.0 102.0 6.495234000000001\n120.0 103.0 6.495234000000001\n120.0 104.0 6.495234000000001\n120.0 105.0 6.767032656159177\n120.0 106.0 7.027228248445783\n120.0 107.0 7.287033995808028\n120.0 108.0 7.610434904273617\n120.0 109.0 7.99147324647026\n120.0 110.0 8.263399476517664\n120.0 111.0 8.509902854625928\n120.0 112.0 8.676620615089968\n121.0 92.0 5.348514510766438\n121.0 93.0 5.47328409644182\n121.0 94.0 5.521310300533808\n121.0 95.0 5.843108951418186\n121.0 96.0 6.04809971000775\n121.0 97.0 6.2512706127180815\n121.0 98.0 6.323622549392081\n121.0 99.0 6.366620149206331\n121.0 100.0 6.4219837921910905\n121.0 101.0 6.495234000000001\n121.0 102.0 6.517797425754452\n121.0 103.0 6.552761567822424\n121.0 104.0 6.605942283194491\n121.0 105.0 6.743537347361215\n121.0 106.0 6.988549324186319\n121.0 107.0 7.233561301011421\n121.0 108.0 7.375234000000001\n121.0 109.0 7.604959845111511\n121.0 110.0 7.874527283604571\n121.0 111.0 8.182475890826288\n121.0 112.0 8.523975862365031\n122.0 92.0 5.3413991046541645\n122.0 93.0 5.408584983775856\n122.0 94.0 5.495234000000001\n122.0 95.0 5.8179628406135135\n122.0 96.0 6.167056279649516\n122.0 97.0 6.474827313060365\n122.0 98.0 6.495234000000001\n122.0 99.0 6.495234000000001\n122.0 100.0 6.558014837417883\n122.0 101.0 6.6068654916962375\n122.0 102.0 6.637561851290631\n122.0 103.0 6.670304174774208\n122.0 104.0 6.739375328285646\n122.0 105.0 6.790783293223506\n122.0 106.0 7.006236458972259\n122.0 107.0 7.251248435797361\n122.0 108.0 7.375234000000001\n122.0 109.0 7.375234000000001\n122.0 110.0 7.457257046467734\n122.0 111.0 7.864945827519082\n122.0 112.0 8.331657373048202\n123.0 92.0 5.346717742093755\n123.0 93.0 5.413903621215446\n123.0 94.0 5.481089500337137\n123.0 95.0 5.608072385329032\n123.0 96.0 5.9873504436395235\n123.0 97.0 6.433894418125217\n123.0 98.0 6.495234000000001\n123.0 99.0 6.554153070984177\n123.0 100.0 6.652663814332692\n123.0 101.0 6.726202149929082\n123.0 102.0 6.758662155023026\n123.0 103.0 6.790051138793525\n123.0 104.0 6.850642360203864\n123.0 105.0 6.925989088748866\n123.0 106.0 7.0239235937582\n123.0 107.0 7.268935570583302\n123.0 108.0 7.375234000000001\n123.0 109.0 7.395374982218022\n123.0 110.0 7.505463786112311\n123.0 111.0 7.831341595527992\n123.0 112.0 8.259757860872012\n124.0 92.0 5.352036379533345\n124.0 93.0 5.4192222586550365\n124.0 94.0 5.486408137776727\n124.0 95.0 5.495234000000001\n124.0 96.0 5.806077147959515\n124.0 97.0 6.332998331228542\n124.0 98.0 6.5150810847068295\n124.0 99.0 6.637498203019221\n124.0 100.0 6.747312791247502\n124.0 101.0 6.827179205784756\n124.0 102.0 6.880153639254628\n124.0 103.0 6.909326442546531\n124.0 104.0 6.961909392122083\n124.0 105.0 7.037256120667085\n124.0 106.0 7.110180069658167\n124.0 107.0 7.2866227053692425\n124.0 108.0 7.375234000000001\n124.0 109.0 7.456461350207546\n124.0 110.0 7.562436744680571\n124.0 111.0 7.827051232236715\n124.0 112.0 8.202876071477021\n125.0 92.0 5.357355016972936\n125.0 93.0 5.424540896094627\n125.0 94.0 5.491726775216318\n125.0 95.0 5.495234000000001\n125.0 96.0 5.7117373410024355\n125.0 97.0 6.258046945101241\n125.0 98.0 6.598426216741874\n125.0 99.0 6.720843335054266\n125.0 100.0 6.841961768162312\n125.0 101.0 6.928156261640429\n125.0 102.0 7.00162952534433\n125.0 103.0 7.028519493148107\n125.0 104.0 7.073176424040303\n125.0 105.0 7.148523152585304\n125.0 106.0 7.223869881130307\n125.0 107.0 7.304309840155184\n125.0 108.0 7.4115723237240445\n125.0 109.0 7.499688041053027\n125.0 110.0 7.546112535233883\n125.0 111.0 7.7842920492854395\n125.0 112.0 8.097305539976842\n126.0 92.0 5.362673654412527\n126.0 93.0 5.429859533534217\n126.0 94.0 5.495234000000001\n126.0 95.0 5.495234000000001\n126.0 96.0 5.713525610688012\n126.0 97.0 6.2538739026071175\n126.0 98.0 6.623525805841176\n126.0 99.0 6.80418846708931\n126.0 100.0 6.926605585401702\n126.0 101.0 7.029133317496103\n126.0 102.0 7.123105411434032\n126.0 103.0 7.147712543749683\n126.0 104.0 7.1844434559585215\n126.0 105.0 7.259790184503524\n126.0 106.0 7.335136913048527\n126.0 107.0 7.375234000000001\n126.0 108.0 7.375234000000001\n126.0 109.0 7.397765106179178\n126.0 110.0 7.454592906916109\n126.0 111.0 7.786961745759557\n126.0 112.0 8.070300876520943\n127.0 92.0 5.367992291852117\n127.0 93.0 5.435178170973808\n127.0 94.0 5.495234000000001\n127.0 95.0 5.495234000000001\n127.0 96.0 5.763170632724864\n127.0 97.0 6.316423171825971\n127.0 98.0 6.666508178825071\n127.0 99.0 6.883321612569678\n127.0 100.0 7.0099507174367455\n127.0 101.0 7.130110373351776\n127.0 102.0 7.244581297523733\n127.0 103.0 7.268071383750842\n127.0 104.0 7.2957104878767405\n127.0 105.0 7.357130467415246\n127.0 106.0 7.375234000000001\n127.0 107.0 7.375234000000001\n127.0 108.0 7.375234000000001\n127.0 109.0 7.400397123588198\n127.0 110.0 7.44905766370726\n127.0 111.0 7.721696282672115\n127.0 112.0 8.019172942694464\n128.0 92.0 5.396564981963428\n128.0 93.0 5.440496808413398\n128.0 94.0 5.495234000000001\n128.0 95.0 5.495234000000001\n128.0 96.0 5.863404450705954\n128.0 97.0 6.320800656012485\n128.0 98.0 6.668622286120838\n128.0 99.0 6.973356830461259\n128.0 100.0 7.011077043403997\n128.0 101.0 7.0600062201182\n128.0 102.0 7.361018996863037\n128.0 103.0 7.389997693294939\n128.0 104.0 7.410895578799643\n128.0 105.0 7.446695610598162\n128.0 106.0 7.448248613618208\n128.0 107.0 7.444307959646237\n128.0 108.0 7.433462124038283\n128.0 109.0 7.4619925224956924\n128.0 110.0 7.495234000000001\n128.0 111.0 7.522625993559924\n128.0 112.0 7.817101579661636\n129.0 92.0 5.428682883184617\n129.0 93.0 5.447380607453653\n129.0 94.0 5.495234000000001\n129.0 95.0 5.602959119990983\n129.0 96.0 6.021677236587551\n129.0 97.0 6.4260017427299765\n129.0 98.0 6.567054959151076\n129.0 99.0 6.784138570698222\n129.0 100.0 6.91179445692496\n129.0 101.0 6.968260210193483\n129.0 102.0 7.257449683529874\n129.0 103.0 7.4587511657913454\n129.0 104.0 7.49464743505389\n129.0 105.0 7.757271013641855\n129.0 106.0 7.853024017916419\n129.0 107.0 7.9009464004290395\n129.0 108.0 7.674398782855786\n129.0 109.0 7.700472034230093\n129.0 110.0 7.506277961942872\n129.0 111.0 7.495234000000001\n129.0 112.0 7.537242175351193\n130.0 92.0 5.460800784405807\n130.0 93.0 5.479498508674842\n130.0 94.0 5.5383987808984765\n130.0 95.0 5.863237370447535\n130.0 96.0 6.238872561951207\n130.0 97.0 6.695035019267076\n130.0 98.0 6.944818226762186\n130.0 99.0 6.888197650737254\n130.0 100.0 6.831577074712323\n130.0 101.0 6.9422579264150395\n130.0 102.0 7.123155727126064\n130.0 103.0 7.550529071913296\n130.0 104.0 7.75766122114977\n130.0 105.0 8.326014138445514\n130.0 106.0 8.370299084783111\n130.0 107.0 8.518811632728287\n130.0 108.0 8.520305000893094\n130.0 109.0 8.330712720253512\n130.0 110.0 8.087853575358013\n130.0 111.0 7.944253327583965\n130.0 112.0 7.703320410079165\n131.0 92.0 5.4929186856269965\n131.0 93.0 5.495234000000001\n131.0 94.0 5.6073720614809845\n131.0 95.0 5.97065573993325\n131.0 96.0 6.323015730506565\n131.0 97.0 6.842189211107301\n131.0 98.0 7.322581494373296\n131.0 99.0 7.369363184037547\n131.0 100.0 7.584862768693923\n131.0 101.0 8.016498083360473\n131.0 102.0 8.113220276829688\n131.0 103.0 8.60939666766281\n131.0 104.0 8.823581032793184\n131.0 105.0 8.848809206371254\n131.0 106.0 8.865244567532036\n131.0 107.0 9.041826774112877\n131.0 108.0 9.048967216548093\n131.0 109.0 8.797992068948941\n131.0 110.0 8.655827626193208\n131.0 111.0 8.464017828883321\n131.0 112.0 8.212203219317754\n132.0 92.0 5.495234000000001\n132.0 93.0 5.495234000000001\n132.0 94.0 5.536036480883836\n132.0 95.0 5.913655232322759\n132.0 96.0 6.31935517801043\n132.0 97.0 6.931628390026493\n132.0 98.0 7.7328283721490525\n132.0 99.0 8.055743967986913\n132.0 100.0 8.349935985255412\n132.0 101.0 8.615285889951513\n132.0 102.0 8.79342939790807\n132.0 103.0 9.030456250953959\n132.0 104.0 9.280983456218985\n132.0 105.0 9.360945391362005\n132.0 106.0 9.502015561204626\n132.0 107.0 9.583749436444549\n132.0 108.0 9.57450509117074\n132.0 109.0 9.349066606631272\n132.0 110.0 9.20412588897525\n132.0 111.0 8.985221294320949\n132.0 112.0 8.69034108434174\n133.0 92.0 5.495234000000001\n133.0 93.0 5.495234000000001\n133.0 94.0 5.674703374499776\n133.0 95.0 6.055502138677843\n133.0 96.0 6.462371663416358\n133.0 97.0 7.341535843947137\n133.0 98.0 8.305237181425273\n133.0 99.0 8.495234000000002\n133.0 100.0 8.515701885873932\n133.0 101.0 9.003283106694099\n133.0 102.0 9.250512918716407\n133.0 103.0 9.450004697229677\n133.0 104.0 9.716672540212546\n133.0 105.0 9.90068985954051\n133.0 106.0 10.040542238446688\n133.0 107.0 10.190108821850421\n133.0 108.0 10.107457682617978\n133.0 109.0 9.896884772863846\n133.0 110.0 9.72082464049213\n133.0 111.0 9.447353287014883\n133.0 112.0 9.11713369273734\n134.0 92.0 5.543565942734216\n134.0 93.0 5.751790297418783\n134.0 94.0 5.947708447275829\n134.0 95.0 6.262996194539656\n134.0 96.0 6.89682777746239\n134.0 97.0 7.8711439796200455\n134.0 98.0 8.495234000000002\n134.0 99.0 8.577312357607122\n134.0 100.0 8.814080620930968\n134.0 101.0 9.392917087550899\n134.0 102.0 9.661207151764879\n134.0 103.0 9.868772201019278\n134.0 104.0 10.144411150408725\n134.0 105.0 10.37125239715566\n134.0 106.0 10.574358936770807\n134.0 107.0 10.726788243672962\n134.0 108.0 10.65296295462787\n134.0 109.0 10.403079005068433\n134.0 110.0 10.159366619026956\n134.0 111.0 9.971391253206841\n134.0 112.0 9.612419422198451";
function L() {
var N = k();
N.obra = f(N.obra, { nome: "Casa Mar", local: "Balneário Camboriú/SC", lat: -26.99, lon: -48.635, s1tipo: "talude", s1: 1.15, categoria: "I", grupoS3: 20233, umidade: 3, usoCat: 4, ventoH: 3.3, ventoHCumeeira: 3.7 });
N.t1 = f(N.t1, { p1x: 118.947, p1y: 99.443, vao: 7.826, comp: 7.797, cotaPiso: 8.70, peDireito: 2.35, altDisp: 0.80, hPontaMax: 0.60, incl: 4.8, beiral: { esq: 1.36, dir: 2.344, frente: 1.363, fundo: 1.222 },
afast: { esq: 0.18, dir: 0.269, frente: 0.238, fundo: 0.202 }, hParedeTopo: 1.9 });
var O = l();
O.rects = "123.03 124.03 97.639 112.042\n122.03 123.03 97.639 112.042\n120.03 121.03 95.789 111.909\n124.03 125.03 97.639 112.042\n125.03 126.03 97.639 112.042\n127.03 128.03 97.639 112.042\n128.03 129.03 97.639 112.042\n129.03 130.03 97.639 105.042\n130.03 131.03 97.639 105.042\n131.03 132.03 97.639 104.042\n132.03 133.03 97.639 104.042\n133.03 134.03 97.639 104.042\n126.03 127.03 97.639 112.042\n118.03 119.03 95.789 108.909\n121.03 122.03 95.789 111.909\n119.03 120.03 95.789 111.909";
O.recortes = "118.767 127.042 99.205 107.442\n122.0 124.6 107.442 109.30"; O.linhasExtras = "118.687 127.122"; O.cota = 8.481;
var P = o(); P.x0 = 117.084; P.x1 = 123.622; P.y0 = 92.139; P.y1 = 95.794; P.cota = 6.602; P.vigasYs = "92.29 95.29";
P.pilares = "117.245 92.286\n123.316 92.286\n117.245 95.286\n123.316 95.286";
var Q = 5.40; P.zBase = Q;
P.vigaH = 0.52; P.pilarD = 0.26; O.viga.b = 0.16;
N.t7 = { ativo: true, terrenoConst: 5.5, terrenoPts: K, decks: [O, P],
escadaMat: "outro", escada: { xs: "", y0: 94.30, y1: 97.35, z0: 6.502, z1: 8.381, b: 0.06, h: 0.28, degraus: 9 },
guardaCorpo: "deck inferior frente; 6.54\ndeck inferior lado esquerdo; 3.66\ndeck inferior lado direito; 2.60\ndeck superior frente (x 118–122); 4.0\ndeck superior frente (x 122–134); 10.97\ndeck superior lado esquerdo; 13.12" };
N.deck = { guardaCorpo: { regiao: "", h: "1.10" }, cargas: { sobrecarga: "2.5" }, lateral: { vento: "", topoTravado: false }, estab: "" };
N.extras = { porta138: 1, porta108: 2, portao: 1, ripado: 10.92, condutoresM: 8, diariasMunck: 4, prazoSemanas: 8, areaAndaime: 160, horasEngenheiro: 70 };
N.opcoes[1].deckPilarete = { forma: "ret", b: 0.14 }; N.opcoes[2].deckVigaB = 0.14;
return N;
}
var M = { VERSAO: b, estadoPadrao: k, migrar: p, toProj: I, validar: J, lerLista: g, contornoParaRetangulos: h, terrenoFn: i,
exemploCasaMar: L, deckSuperiorPadrao: l, deckRetanguloPadrao: o, opcaoPadrao: j, opcaoDe: q, t1Params: r, t2Params: w, sistemaT2: v, copia: e, num: c, r: d };
if (typeof module !== "undefined" && module.exports) module.exports = M;
else a.MadEngEntrada = M;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : this));
