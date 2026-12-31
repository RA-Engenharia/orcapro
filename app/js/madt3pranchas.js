/*RA:3fe4e6fa56ce6ec449e48eb0035925ec:d28362c86cb832767519e5d0b8cce9b2*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I, f = function () { return b("MadT3Saidas", "./madt3saidas.js"); };
var g = "#c00000";
var h = { P: "PL", PO: "PL", FR: "FR", BS: "BS", BI: "BI", PD: "PD", DG: "DG", MS: "MS", MI: "MI", MP: "MP", MG: "MG", E: "EP", T: "TL", CM: "CM", LB: "LB", DX: "DX", DV: "CV", DP: "CP" };
function i(C) { return Array.isArray(C) ? C : []; }
function j(C, D) { return e.br(C, D); }
function k(C, D) { var E = Math.pow(10, D == null ? 3 : D); return Math.round(C * E) / E; }
function l(C) {
var D = f().pecasMembros(C), E = d.desenhaveis(D), F = {}, G = { res: C, pecasM: D };
D.forEach(function (H) { F[H.id] = H; });
E.forEach(function (H) { var I = F[H.id]; H.g = I.g; H.tes = I.tes; H.agua = I.agua; H.prefixo = h[I.g]; });
G.pcs = E; G.marcas = d.marcar(E);
G.grupo = function () { var H = Array.prototype.slice.call(arguments); return E.filter(function (I) { return H.indexOf(I.g) >= 0; }); };
G.pilares = G.grupo("P", "PO"); G.fonteTodos = i(C.fonte && C.fonte.pecas);
G.pend = {}; i(C.auditoria && C.auditoria.achados).forEach(function (H) { if (H.peca) G.pend[H.peca] = H.mensagem; });
E.forEach(function (H) { if (!H.marca) H.marca = G.marcas.porId[H.id]; });
return G;
}
function m(C, D) {
var E = []; C.forEach(function (F) { var G = k(F.p0[D], 3); if (E.indexOf(G) < 0) E.push(G); });
E.sort(function (F, G) { return F - G; });
return E.map(function (F, G) { return { v: F, nome: D === 0 ? String(G + 1) : String.fromCharCode(65 + G) }; });
}
function n(C) { return /^(E|CM|BI|MI|T)$/.test(C.g) ? "MAD-PRINCIPAL" : "MAD-PECA"; }
function o(C) {
var D = C.D, E = C.d, F = D.E.T, G = C.geo.area, H = C.res, I = H.t3.info;
var J = E.pcs.filter(function (U) { return !/^(PD|DG|MP|MG|DX|DV|DP|LB)$/.test(U.g); });
var K = d.plantaPecas(C, J, { tit: "PLANTA DE COBERTURA - ESPIGÕES, CUMEEIRA, TERÇAS, TESOURAS E MEIAS-TESOURAS", fw: 0.64 }), L = K.f3;
var M = { P: 0, PO: 0, FR: 1, T: 2, BS: 2, MS: 2, CM: 3, BI: 3, MI: 3, E: 4 };
var N = d.desenharLista(D, C, J.slice().sort(function (U, V) { return (M[U.g] || 0) - (M[V.g] || 0); }), L, n);
d.eixosEmPlanta(C, L, m(E.pilares, 0), m(E.pilares, 1).slice(0, 0), K.caixa, 12);
d.rotular(C, N.filter(function (U) { return /^(E|CM|BI|MI|FR)$/.test(U.pc.g); }), F.marca, { umaPorMarca: true, raio: 30 });
d.rotular(C, N.filter(function (U) { return /^(BS|MS|T)$/.test(U.pc.g); }), F.marcaDensa, { umaPorMarca: true, raio: 34 });
d.rotular(C, N.filter(function (U) { return U.pc.prefixo === "PL"; }), F.marcaDensa, { umaPorMarca: true, raio: 30 });
var O = G.x + G.w * 0.66, P = G.y + 18;
var Q = d.legenda(D, O, P, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "espigão EP, cumeeira CM, banzos inferiores BI e MI, terças TL" }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL, frechal FR (em anel), banzos superiores BS e MS" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], F.nota * 0.9);
var R = P + Q + 6, S = [];
S.push("Telhado de 4 águas, i = " + d.pct(I.incl) + ", beiral " + j(I.beiral, 2) + " m nos 4 lados; planta " + j(I.a, 2) + " x " + j(I.b, 2) + " m" + (I.pir ? " (quadrada: pirâmide, sem cumeeira)" : "; cumeeira de " + j(I.La, 2) + " m") + ".");
S.push("Espigões EP1 a EP4 a 45° em planta, do canto à ponta da cumeeira; terças das 4 águas nas mesmas linhas, com ponta em bisel de 45° assentada no espigão (estribo, folga >= 10 mm).");
S.push("Frechal FR em anel: para a >= 10 mm do espigão em cada canto; a tração do anel passa pela CINTA de aço (detalhe na folha E04).");
var T = R + 4 + D.textos(O, R + 4, S, F.nota * 0.9, { wmax: G.x + G.w - O - 3 }) + 2;
d.tabMarcas(C, O, T + 4, ["PL", "FR", "EP", "CM", "BS", "BI", "MS", "MI", "TL"].filter(function (U) { return J.some(function (V) { return h[V.g] === U; }); }), "QUADRO DE MARCAS DA COBERTURA", 150);
return { escala: "1:" + K.esc0 };
}
function p(C, D, E, F, G, H, I, J) {
var K = C.D, L = K.E.T, M = [], N = [], O = E === "xz" ? function (Y) { return [Y[0], Y[2]]; } : (E === "yz" ? function (Y) { return [Y[1], Y[2]]; } : function (Y) { return [Y[0], Y[1]]; });
D.forEach(function (Y) { [Y.p0, Y.p1].forEach(function (Z) { var _ = O(Z); M.push(_[0]); N.push(_[1]); }); });
var P = Math.min.apply(null, M) - 0.4, Q = Math.max.apply(null, M) + 0.4, R = Math.min.apply(null, N) - 0.3, S = Math.max.apply(null, N) + 0.4;
var T = [20, 25, 30, 40, 50, 75, 100, 150, 200].filter(function (Y) { return (Q - P) * 1000 / Y <= H - 4 && (S - R) * 1000 / Y <= I - 12; })[0] || 200, U = 1000 / T;
var V = function (Y) { var Z = O(Y); return [F + 2 + (Z[0] - P) * U, G + 8 + (S - Z[1]) * U]; };
var W = e.tituloVista(K, F, G, J, "ESC. 1:" + T);
var X = d.desenharLista(K, C, D, V, n);
return { f3: V, itens: X, esc: T, x0: P, x1: Q, y0: R, y1: S, s: U };
}
function q(C) {
var D = C.D, E = C.d, F = C.geo.area, G = D.E.T, H = E.pcs.filter(function (P) { return !/^(DX|DV|DP|LB)$/.test(P.g); });
var I = (F.h - 10) / 2, J = F.w * 0.68;
var K = p(C, H, "xz", F.x + 4, F.y + 2, J, I, "ELEVAÇÃO FRONTAL (EIXO X) - PROJEÇÃO DE TODAS AS PEÇAS");
var L = p(C, H, "yz", F.x + 4, F.y + 2 + I + 6, J, I, "ELEVAÇÃO LATERAL (EIXO Z) - PROJEÇÃO DE TODAS AS PEÇAS");
d.rotular(C, K.itens.filter(function (P) { return /^(E|CM|T|FR)$/.test(P.pc.g); }), G.marcaDensa, { umaPorMarca: true, raio: 30 });
var M = C.res.t3.info, N = F.x + J + 12, O = ["Cumeeira a " + j(M.yD ? 0 : M.Hp + M.incl * M.b / 2, 2) + " m do piso (pé-direito " + j(M.Hp - 0, 2) + " m no respaldo).", "Os 4 espigões aparecem em escorço nas duas elevações; as terças são projetadas sobre o plano.", "Elevações cotadas dos planos das tesouras e das meias-tesouras: folha E03."];
D.textos(N, F.y + 8, O, G.nota * 0.9, { wmax: F.x + F.w - N - 3 });
return { escala: "1:" + K.esc };
}
function r(C) {
var D = C.D, E = C.d, F = C.geo.area, G = D.E.T, H = C.res, I = (F.h - 12) / 2, J = F.w * 0.72, K = E.pcs.filter(function (Q) { return Q.tes === 0 || Q.tes == null ? (Q.tes === 0) : false; });
var L = E.pcs.filter(function (Q) { return Q.agua === "W" && /^(MS|MI|MP|MG)$/.test(Q.g); }).concat(E.pcs.filter(function (Q) { return Q.g === "P" || Q.g === "PO" ? (Math.abs(Q.p0[0]) < 1e-6 && Math.abs(Q.p0[1] - H.t3.info.b / 2) < 1e-3) : false; }));
var M = p(C, K.concat(E.pcs.filter(function (Q) { return /^(P|PO)$/.test(Q.g) && Math.abs(Q.p0[0] - H.t3.info.xs[0]) < 1e-3; })), "yz", F.x + 4, F.y + 2, J, I, "TESOURA PRINCIPAL " + (H.t3.info.tesouraTipo === "howe" ? "HOWE" : "PRATT") + " (EIXO X = " + j(H.t3.info.xs[0], 2) + " m) - ELEVAÇÃO");
var N = p(C, L, "xz", F.x + 4, F.y + 2 + I + 8, J, I, "MEIA-TESOURA DA CABECEIRA (EIXO Z = " + j(H.t3.info.b / 2, 2) + " m) - ELEVAÇÃO");
d.rotular(C, M.itens, G.marcaDensa, { umaPorMarca: true, raio: 26 }); d.rotular(C, N.itens, G.marcaDensa, { umaPorMarca: true, raio: 26 });
var O = F.x + J + 12, P = ["A diagonal " + (H.t3.info.tesouraTipo === "howe" ? "Howe é comprimida: a ponta é cortada em bisel com folga >= 10 mm das faces do banzo e do montante; a carga passa só pela chapa interna e pelos pinos." : "Pratt é tracionada; o montante é comprimido sob gravidade.") + "", "A meia-tesoura apoia no pilar da parede (heel) e, no cume, na tesoura de extremidade (ponta do banzo superior com folga >= 10 mm, ligação por chapa + pinos).", "Os grupos de pinos de cada nó estão no quadro de ligações (folha E04) e no memorial."];
D.textos(O, F.y + 8, P, G.nota * 0.9, { wmax: F.x + F.w - O - 3 });
return { escala: "1:" + M.esc };
}
function s(C, D, E) {
var F = D.centroGrupo || {}, G = D.nc > 1 ? 2 * (F.a || 0) * 1000 : null, H = E.h * 1000, I = G == null ? H / 2 : (H - G) / 2;
return { nome: C, d: D.d * 1000, a1: D.nr > 1 ? D.a1 * 1000 : null, a2: G, a3: D.a3 * 1000, a3c: D.a3 * 1000, a4t: I, a4c: I, alfa: D.alfa == null ? Math.PI / 2 : D.alfa, n: D.n, nc: D.nc, nr: D.nr, eta: D.eta, ok: D.ok !== false };
}
function t(C) { var D = Math.round(C.a1 * 1000), E = Math.round(C.a3 * 1000), F = C.nc > 1 ? Math.round(2 * C.centroGrupo.a * 1000) : 0, G = [], H = [], I, J; for (J = 0; J < C.nr; J++) G.push(E + J * D); for (I = 0; I < C.nc; I++) H.push((I - (C.nc - 1) / 2) * F); return { xr: G, zc: H, a1: D, a3: E, a2: F, L: Math.round(C.comprimento * 1000), d: Math.round(C.d * 1000) }; }
function u(C) {
return function (D, E) {
var F = C.A, G = C.B, H = t(F.pn), I = t(G.pn), J = C.gap, K = Math.round(F.S.h * 1000), L = Math.round(G.S.h * 1000), M = Math.max(K, L), N = C.chW, O = 36;
(D.cels.pinosDes = D.cels.pinosDes || []).push({ cod: C.cod, grupo: F.rot, n: H.xr.length * H.zc.length, d: H.d }, { cod: C.cod, grupo: G.rot, n: I.xr.length * I.zc.length, d: I.d });
var P = d.vista(D, E, { x0: -H.L - O, x1: J + I.L + O, z0: -M / 2, z1: M / 2 }, [14, 14, 14, 24], [5, 10, 20, 25, 50]), Q = function (S) { return -H.L + S; }, R = function (S) { return J + I.L - S; };
P.fundo(-H.L - O, -K / 2, H.L + O, K); P.mad(-H.L - O, -K / 2, H.L + O, K, { horiz: true }); P.vis(-H.L - O, -K / 2, H.L + O, K, "MAD-PECA");
P.fundo(J, -L / 2, I.L + O, L); P.mad(J, -L / 2, I.L + O, L, { horiz: true }); P.vis(J, -L / 2, I.L + O, L, "MAD-PECA");
P.oc(-H.L, -N / 2, H.L, N); P.oc(J, -N / 2, I.L, N); P.aco(0, -N / 2, J, N);
H.xr.forEach(function (S) { H.zc.forEach(function (T) { P.pino(Q(S), T, H.d, true); }); }); I.xr.forEach(function (S) { I.zc.forEach(function (T) { P.pino(R(S), T, I.d, true); }); });
P.cadH([-H.L].concat(H.xr.map(Q)).concat([0]), -M / 2, -6, [String(H.a3)].concat(H.xr.slice(1).map(function () { return String(H.a1); })).concat([String(H.L - H.xr[H.xr.length - 1])]), { semExt: true });
P.cadH([J].concat(I.xr.map(R).reverse()).concat([J + I.L]), -M / 2, -6, [String(I.L - I.xr[I.xr.length - 1])].concat(I.xr.slice(1).map(function () { return String(I.a1); })).concat([String(I.a3)]), { semExt: true });
P.ch(0, J, M / 2, 9, String(J), { semExt: false });
P.tx(-H.L - O + 4, M / 2 + 5, F.rot + " (" + H.xr.length * H.zc.length + " pinos Ø" + H.d + ")", null, { al: "L" }); P.tx(J + 6, M / 2 + 5, G.rot + " (" + I.xr.length * I.zc.length + " pinos Ø" + I.d + ")", null, { al: "L" });
P.bal(J / 2, N / 2, 0, -12, 1); P.bal(Q(H.xr[0]), H.zc[0], -12, -14, 2);
return P;
};
}
function v(C) {
return function (D, E) {
var F = C.A, G = t(F.pn), H = Math.round(F.S.b * 1000), I = Math.round(F.S.h * 1000), J = C.tch, K = C.chW, L = d.vista(D, E, { x0: -20, x1: H + 20, z0: -I / 2, z1: I / 2 }, [18, 18, 8, 14], [5, 10, 20]);
L.fundo(0, -I / 2, H, I); L.mad(0, -I / 2, H, I, { horiz: true }); L.aco(H / 2 - J / 2, -K / 2, J, K);
G.zc.forEach(function (M) { L.fundo(-12, M - G.d / 2, H + 24, G.d); L.vis(-12, M - G.d / 2, H + 24, G.d, "MAD-LIG"); L.ret(-12, M - 15, 12, 30, "MAD-LIG"); L.ret(H, M - 15, 12, 30, "MAD-LIG"); L.eixoH(-18, H + 18, M); });
L.ch(0, H, I / 2, 5, String(H), { semExt: true }); L.cv(I / 2, -I / 2, 0, -6, String(I), { semExt: true }); L.ch(H / 2 - J / 2, H / 2 + J / 2, -I / 2, -5, String(J), { semExt: true });
if (G.zc.length > 1) L.cv(G.zc[1], G.zc[0], H, 6, String(G.a2), { semExt: true });
return L;
};
}
function w(C) {
return function (D, E) {
var F = t(C.A.pn), G = t(C.B.pn), H = C.gap, I = F.L + H + G.L, J = C.chW, K = d.vista(D, E, { x0: 0, x1: I, z0: -J / 2, z1: J / 2 }, [14, 14, 10, 18], [5, 10, 20, 25, 50]);
K.acoV(0, -J / 2, I, J);
F.xr.forEach(function (L) { F.zc.forEach(function (M) { K.furo(L, M, F.d + 1, true); }); }); G.xr.forEach(function (L) { G.zc.forEach(function (M) { K.furo(I - L, M, G.d + 1, true); }); });
K.ch(0, I, -J / 2, -6, String(I), { semExt: true }); K.cv(J / 2, -J / 2, 0, -6, String(J), { semExt: true }); K.ch(F.L, F.L + H, J / 2, 5, String(H), { semExt: false });
return K;
};
}
function x(C, D, E, F, G, H) {
var I = C.D, J = I.E.T, K = e.tituloVista(I, D + 1, E + 1, H.cod + " - " + H.titulo, null), L = E + K, M = G - K - 2, N = Math.round(M * 0.36), O = Math.round(M * 0.26), P = 6, Q = [], R = { cod: H.cod, vistas: [] };
[["ELEVAÇÃO DO NÓ (corte na fenda; folga " + H.gap + " mm cotada)", u(H), { x: D + 1, y: L, w: F - 2, h: N }], ["CORTE (peça " + H.A.rot + ")", v(H), { x: D + 1, y: L + N + 2, w: F / 2 - 2, h: O }], ["CHAPA DE AÇO (peça isolada)", w(H), { x: D + F / 2 + 1, y: L + N + 2, w: F / 2 - 2, h: O }]].forEach(function (U) {
var V = U[2], W = U[1](C, { x: V.x, y: V.y + P, w: V.w, h: V.h - P });
I.texto(V.x + 0.5, V.y + 3.4, U[0] + " - ESC 1:" + W.esc, J.nota, { peso: 0.12, attr: ' data-vista="1"' }); R.vistas.push({ t: U[0], esc: W.esc }); if (Q.indexOf(W.esc) < 0) Q.push(W.esc);
});
var S = L + N + O + 5, T = I.textos(D + 1, S, H.notas, J.nota * 0.92, { wmax: F - 3 });
if (S + T > E + G + 0.5) C.avisos.push("Folha " + C.rotulo + ": a nota de " + H.cod + " passa do painel (" + Math.round(S + T - E) + " > " + Math.round(G) + " mm).");
C.cels.push(R); return Q;
}
function y(C) {
var D = C.D, E = C.d, F = C.geo.area, G = D.E.T, H = C.res, I = H.t3.info, J = (H.ligacoesT3 && H.ligacoesT3.ligacoes) || {}, K = E.pcs, L = H.secoes, M = H.aparo && H.aparo.resumo ? H.aparo.resumo : { n: 0, minimo_mm: 0 }, N = [];
function O(ma, na) { return K.filter(function (oa) { var pa = oa.p0, qa = oa.p1, ra = qa[0] - pa[0], sa = qa[1] - pa[1], ta = qa[2] - pa[2], ua = ra * ra + sa * sa + ta * ta, va = Math.max(0, Math.min(1, ((ma[0] - pa[0]) * ra + (ma[1] - pa[1]) * sa + (ma[2] - pa[2]) * ta) / ua)), wa = [pa[0] + ra * va, pa[1] + sa * va, pa[2] + ta * va]; return Math.hypot(wa[0] - ma[0], wa[1] - ma[1], wa[2] - ma[2]) < na; }); }
var P = 128, Q = Math.round(F.h * 0.27);
var R = O([0, 0, I.Hp], 1.1).filter(function (ma) { return !/^(DX|DV|DP|LB|BS|BI|PD|DG)$/.test(ma.g); }), S = O([I.xs[0], I.b / 2, I.Hp + I.incl * I.b / 2], 1.0).filter(function (ma) { return !/^(DX|DV|DP|LB|MI|MP|MG|PD|DG)$/.test(ma.g); }), T = O([I.dz, I.dz, I.Hp + I.incl * I.dz], 0.9).filter(function (ma) { return /^(E|T)$/.test(ma.g); });
var U = [[R, "A - ESPIGÃO NO CANTO (PLANTA)"], [S, "B - ESPIGÃO NA CUMEEIRA (PLANTA)"], [T, "C - TERÇA EM BISEL NO ESPIGÃO (PLANTA)"]], V = [[0, 0, I.Hp], [I.xs[0], I.b / 2, I.Hp + I.incl * I.b / 2], [I.dz, I.dz, I.Hp + I.incl * I.dz]], W;
for (W = 0; W < 3; W++) {
var X = F.x + 2 + W * (P + 3), Y = p(C, U[W][0], "xy", X, F.y + 2, P, Q, U[W][1]); d.rotular(C, Y.itens, G.marcaDensa, { umaPorMarca: true, raio: 20 });
var Z = Y.f3(V[W]); D.circ(Z[0], Z[1], 4, "MAD-FINA"); D.linha(Z[0] + 3, Z[1] - 3, Z[0] + 14, Z[1] - 16, "MAD-FINA"); N.push(Y.esc);
}
var _ = F.x + 2 + 3 * (P + 3) + 3, $ = F.x + F.w - _ - 2, aa = [], ba = { espigaoCumeeira: "Espigão x cumeeira", espigaoCanto: "Sela do espigão (canto)", cintaCanto: "Cinta do canto", torcaoFrechal: "Torção do frechal (canto)", meiaTesoura: "Meia-tesoura x tesoura", pontaMI: "Ponta da MI x BI", tercaEspigao: "Terça x espigão (rosca 45°)", tercaEspigaoAxial: "Terça x espigão (estribo)" };
Object.keys(ba).forEach(function (ma) { var na = J[ma]; if (!na) return; aa.push([ba[ma], na.pinos && na.pinos.n ? na.pinos.n + " pinos Ø" + Math.round((na.pinos.d || 0) * 1000) + (na.banzo && na.banzo.BI ? " + " + na.banzo.BI.pinos.n + " no BI" : "") : (na.porApoio ? na.porApoio + " parafusos WT-T" : "-"), e.br(na.eta, 3), na.ok === false ? "NÃO ATENDE" : "ok"]); });
D.tabela(_, F.y + 2, [{ t: "LIGAÇÃO" }, { t: "FIXADORES" }, { t: "η" }, { t: "SITUAÇÃO" }], aa, { fs: G.tabela * 0.85 });
D.textos(_, F.y + 2 + 6 * (aa.length + 2), ["FOLGA CONSTRUTIVA >= 10 mm: " + M.n + " pontas aparadas (espigão na cumeeira, frechal nos 2 lados do canto, terças em bisel de 45°" + (I.tesouraTipo === "howe" ? ", diagonais Howe" : "") + "); mínima medida " + j(M.minimo_mm, 1) + " mm. A carga passa SÓ pelas chapas de aço internas (t = 8 mm), selas/estribos e pinos inox.", "Empuxo horizontal do espigão no canto: " + j(H.espigao && H.espigao.heel ? H.espigao.heel.H : 0, 1) + " kN, resolvido pela tração do anel; a cinta transmite a força de extremidade do frechal (" + j(H.cinta && H.cinta.fim ? H.cinta.fim.N : 0, 1) + " kN)."], G.nota * 0.9, { wmax: $ - 1 });
var ca = F.y + Q + 6, da = (F.w - 4 - 2 * 3) / 3, ea = (F.h - Q - 6 - 2 - 3) / 2, fa = 8;
function ga(ma, na, oa, pa, qa, ra) {
var sa = J[oa]; if (!sa || !sa.pinos || !sa.pinos.n) return null;
var ta = qa.pn || (sa.banzo && sa.banzo.BI ? sa.banzo.BI.pinos : sa.pinos), ua = Math.max(sa.chapa ? sa.chapa.largura_mm : 0, sa.banzo && sa.banzo.BI && sa.banzo.BI.chapa ? sa.banzo.BI.chapa.largura_mm : 0, 30), va = s(ma + " " + pa.rot, sa.pinos, pa.S), wa = s(ma + " " + qa.rot, ta, qa.S);
var xa = [{ t: ma + " - " + na + ": " + (sa.descricao || "") }, "1 - chapa interna de aço t = " + fa + " mm, " + ua + " mm de largura, em fenda nas duas peças; 2 - " + sa.pinos.n + " pinos inox A4 Ø" + Math.round(sa.pinos.d * 1000) + " em " + pa.rot + " e " + ta.n + " pinos Ø" + Math.round(ta.d * 1000) + " em " + qa.rot + " (esquema em linha; posição e ângulo do encontro: folhas E01 e E03); 3 - FOLGA CONSTRUTIVA de 10 mm entre as peças (cotada): nada encosta, a carga passa só por chapa + pinos; furo da chapa Ø(d + 1).",
"Espaçamentos real | mínimo (mm) - " + pa.rot + ": " + d.esp2(va) + (ta !== sa.pinos ? "; " + qa.rot + ": " + d.esp2(wa) : "; a peça hospedeira " + qa.rot + " leva o MESMO NÚMERO de pinos (grupo espelhado): o arranjo (a2, a4) se ajusta à seção da hospedeira respeitando os mínimos — a confirmar pelo RT/fabricante") + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.", d.etaLinha(sa.pinos, ma + "-pinos", "Pinos em " + pa.rot + " (Johansen):")];
if (ta !== sa.pinos) xa.push(d.etaLinha(ta, ma + "-pinos-b", "Pinos em " + qa.rot + (sa.banzo && sa.banzo.BI ? " (força ⊥ às fibras)" : "") + " (Johansen):"));
var ya = sa.banzo && sa.banzo.BI && sa.banzo.BI.chapa && sa.banzo.BI.chapa.eta > (sa.chapa ? sa.chapa.eta : 0) ? sa.banzo.BI.chapa : sa.chapa; if (ya) xa.push(d.etaLinha(ya, ma + "-chapa", "Chapa (NBR 8800: bruta, líquida fu/1,35 e esmagamento):"));
(ra || []).forEach(function (za) { xa.push(za); });
return { cod: ma, titulo: na, A: { pn: sa.pinos, S: pa.S, rot: pa.rot }, B: { pn: ta, S: qa.S, rot: qa.rot }, gap: 10, chW: ua, tch: fa, notas: xa };
}
var ha = function (ma) { var na = Infinity; (H.aparo ? H.aparo.folgas : []).forEach(function (oa) { if (ma.test(oa.peca) && oa.folga_mm < na) na = oa.folga_mm; }); return isFinite(na) ? "Folga mínima medida no modelo aparado: " + j(na, 1) + " mm (>= 10 mm)." : "Folga de projeto: 10 mm (peça aparada na obra)."; };
var ia = L.CM ? { rot: "CM", S: L.CM } : { rot: "BS", S: L.BS }, ja = J.espigaoCanto && J.espigaoCanto.momentoSela;
var ka = [
ga("N1", "SELA DO ESPIGÃO NO CANTO", "espigaoCanto", { rot: "EP", S: L.E }, { rot: "FR", S: L.FR }, [{ t: (ja ? "Momento da sela M = N·δ = " + j(ja.M_d_kNm, 2) + " kN·m (δ = h_FR/2 = " + j(ja.delta_m * 100, 0) + " cm) no grupo de pinos; " : "") + "arrancamento " + j(J.espigaoCanto ? J.espigaoCanto.arrancamento_kN : 0, 2) + " kN (inclui a faixa de aresta, cpe local -1,2, a confirmar pelo RT). " + ha(/^FR\d\/(ini|fim)/) }]),
ga("N2", "CINTA DO CANTO (FRECHAL X FRECHAL)", "cintaCanto", { rot: "FR", S: L.FR }, { rot: "FR", S: L.FR }, [{ t: "Força de EXTREMIDADE do frechal no canto: " + j(J.cintaCanto ? J.cintaCanto.N_fim_kN : 0, 1) + " kN. Os dois frechais param a >= 10 mm do espigão. " + ha(/^FR\d\/(ini|fim)/) }]),
ga("N3", "ESPIGÃO NA CUMEEIRA", "espigaoCumeeira", { rot: "EP", S: L.E }, ia, [{ t: "Ponta do espigão aparada a >= 10 mm das faces de cumeeira, banzos, meia-tesoura e dos outros espigões; envolvente dos modelos (a) e (b). " + ha(/^E\d$/) }]),
ga("N4", "MEIA-TESOURA X TESOURA DE EXTREMIDADE", "meiaTesoura", { rot: "MS", S: L.MS }, { rot: "BS", S: L.BS }, [{ t: "Ponta do banzo superior da meia-tesoura a >= 10 mm das faces dos banzos da tesoura. Folga de projeto: 10 mm." }]),
ga("N5", "PONTA DA MI NO BI (NÓ CENTRAL)", "pontaMI", { rot: "MI", S: L.MI }, { rot: "BI", S: L.BI }, [{ t: "Ligação própria: N da MI = " + j(J.pontaMI ? J.pontaMI.F_d : 0, 1) + " kN + montante do mesmo nó = " + j(J.pontaMI ? J.pontaMI.montante_kN : 0, 1) + " kN; resultante ⊥ às fibras do BI = " + j(J.pontaMI ? J.pontaMI.resultante_perp_kN : 0, 1) + " kN. Folga de projeto: 10 mm." }]),
ga("N6", "TERÇA NO ESPIGÃO (ESTRIBO)", "tercaEspigaoAxial", { rot: "TL", S: L.T }, { rot: "EP", S: L.E }, [{ t: "Terça em bisel de 45° em planta, a >= 10 mm do espigão, em estribo de aço; rosca total a 45°: " + (J.tercaEspigao ? J.tercaEspigao.porApoio + " parafusos WT-T por apoio (eta " + j(J.tercaEspigao.eta, 3) + ")" : "") + ". " + ha(/^T[FBWE]\d\/(ini|fim)/) }])
].filter(function (ma) { return !!ma; });
ka.forEach(function (ma, na) { N = N.concat(x(C, F.x + 2 + (na % 3) * (da + 3), ca + Math.floor(na / 3) * (ea + 3), da, ea, ma)); });
var la = []; N.sort(function (ma, na) { return ma - na; }).forEach(function (ma) { if (la.indexOf(ma) < 0) la.push(ma); });
return { escala: la.length ? la.map(function (ma) { return "1:" + ma; }).join(" e ") : "INDICADA" };
}
function z(C) { return d.folhaE10(C); }
function A(C, D) {
D = D || {}; var E = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
var F = d.PR(); if (!F || !F.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!C || C.tipologia !== "T3" || !C.t3 || !C.fonte || !i(C.fonte.pecas).length || !C.ligacoes || !C.secoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo da T3 sem fonte/ligações: não há pranchas."] };
var G = e.estilo(D.padrao);
Object.keys(d.PADRAO_ENG.base).forEach(function (Z) { var _ = G.camadas[d.PADRAO_ENG.base[Z]]; G.camadas[Z] = { mm: _.mm, dash: _.dash, cor: _.cor }; });
var H = F.FORMATOS[D.formato] ? D.formato : "A1", I = F.geometria(H, "paisagem", "RA"), J = d.txt(D.codigo).trim() || "EST-MAD-T3", K = (d.txt(D.revisao).trim() || "R00").toUpperCase(), L = d.txt(D.data).trim() || d.hoje();
var M = d.txt(D.classe) || d.classeDe((i(C.fonte.pecas).filter(function (Z) { return /MLC/.test(Z.material || ""); })[0] || {}).material || "MLC GL24h");
var N = { res: C, E: G, geo: I, op: D, rev: K, avisos: E, classe: M, pc: [], cels: [] }; N.d = l(C); N.pend = N.d.pend;
var O = [["E01", "cobertura", o, null, "PLANTA DE COBERTURA - ESPIGÕES, CUMEEIRA, TERÇAS, TESOURAS E MEIAS-TESOURAS"], ["E02", "elevacoes", q, null, "ELEVAÇÕES FRONTAL E LATERAL"], ["E03", "tesouras", r, null, "TESOURA PRINCIPAL E MEIA-TESOURA - ELEVAÇÕES"], ["E04", "nos", y, null, "DETALHES DOS NÓS - ESPIGÃO NO CANTO E NA CUMEEIRA, TERÇA EM BISEL, CINTA"], ["E10", "pecas", z, null, "LISTA DE PEÇAS POR POSIÇÃO"]];
var P = b("MadEncaixePranchas", "./madencaixepranchas.js"); if (P && D.fichasCorte !== false) { try { O = O.concat(P.defs(C, O.length + 1)); } catch (Z) { E.push("Fichas de corte: " + Z.message); } }
var Q = [];
O.forEach(function (Z, _) {
var $ = new e.Desenho(G, D.depurar ? [] : null), aa = {}, ba = {}; Object.keys(N).forEach(function (ca) { aa[ca] = N[ca]; }); aa.D = $; aa.rotulo = "0" + (_ + 1);
try { ba = Z[2](aa) || {}; } catch (ca) { E.push("Folha " + Z[0] + ": " + (ca && ca.message ? ca.message : String(ca)) + (ca && ca.stack ? " @ " + String(ca.stack).split("\n")[1] : "")); $.texto(I.area.x + 10, I.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", G.T.titulo, { cor: g }); }
Q.push({ def: Z, D: $, escala: ba.escala || "INDICADA", rotulo: aa.rotulo, titulo: Z[4] });
});
var R = D.empresa, S = R && typeof R === "object" ? R : null, T = K.replace(/^R/i, "") || "00";
var U = F.normalizar({ id: "madt3pranchas", nome: "Estrutura de madeira engenharada (T3, 4 águas) - projeto executivo", formato: H, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: S ? "" : d.txt(R), responsavel: d.txt(D.responsavel), registro: d.txt(D.registro), titulo: d.txt(D.tituloProfissional), obra: d.txt((D.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (D.obra || "")), proprietario: d.txt(D.proprietario),
contratante: d.txt(D.contratante), local: d.txt(D.local), codigo: J, data: L, revisoes: [[T, d.txt(D.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", L]] },
folhas: Q.map(function (Z, _) { return { id: Z.def[1], n: _ + 1, conteudo: Z.titulo, escala: Z.escala, numero: J + " " + K }; }) });
var V = [{ t: "Telhado de 4 águas (T3). Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho." }, { t: "Marca da peça: {marca} - MLC " + M + " - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC." }, { t: "Pontas aparadas com folga >= 10 mm: a carga passa só por chapa de aço interna (t = 8 mm), sela/estribo e pinos inox. Tratamento NBR 16143 conforme a tabela E10." }, { t: "Vento em 4 águas: premissa da Tabela 5 da NBR 6123 (duas águas), a confirmar pelo RT." }, { t: f().EXIGENCIA }, { t: "VERMELHO = o que impede emitir: não fabricar nem comprar o item antes de resolver." }];
var W = [{ titulo: "NOTAS GERAIS", itens: V }];
var X = {}; Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (Z) { X[Z] = d.MP.PADRAO_MAD.camadas[Z]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (Z) { X[Z] = d.PADRAO_ENG.layers[Z]; });
var Y = Q.map(function (Z, _) {
var $ = Z.D, aa = U.folhas[_], ba = I.papel.w, ca = I.papel.h, da = I.moldura, ea = new e.Desenho(G, null);
ea.ret(da.x, da.y, da.w, da.h, "MAD-MOLDURA");
try { e.colunaNotas(ea, I, W); } catch (ja) { E.push("Notas: " + ja.message); }
var fa = Z.rotulo + "/" + (Q.length < 10 ? "0" : "") + Q.length; e.carimbo(ea, U, aa, I, S, D.logo || null, fa);
var ga = J + "-E" + Z.rotulo;
var ha = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(ba) + 'mm" height="' + e.n(ca) + 'mm" viewBox="0 0 ' + e.n(ba) + " " + e.n(ca) + '" font-family="' + e.FONTE + '" data-folha="' + Z.def[1] + '" data-numero="' + e.esc(ga) + '">' +
"<title>" + e.esc(ga + " - " + Z.titulo + " - " + K) + "</title>" + '<rect x="0" y="0" width="' + e.n(ba) + '" height="' + e.n(ca) + '" fill="#fff"/>' + '<g data-corpo="1">' + $.svg() + "</g>" + ea.svg() + '<text x="' + e.n(ba / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc(((D.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + f().FAIXA)) + "</text></svg>";
var ia = { id: Z.def[1], rotulo: Z.rotulo, numero: ga, titulo: Z.titulo, formato: H, escala: Z.escala, svg: ha, rotuloCarimbo: fa };
ia.dxf = { familia: "madeira", pr: U, folha: aa, geo: I, empresa: S, rotulo: fa, logo: !!D.logo, padrao: D.padrao || null, camadas: X, tituloH: G.T.titulo, codigo: J };
return ia;
});
Y.forEach(function (Z) { if (/NaN|undefined/.test(Z.svg)) E.push("Folha " + Z.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Y, avisos: E, celulas: N.cels, tabela: N.d.marcas.tab, marcas: N.d.marcas.porId, desenhaveis: N.d.pcs };
}
var B = { gerar: A, contexto: l, _i: { elevNo: u, corteNo: v, chapaNo: w, vistaPecas: p, celulaNo: x, gPinos: s, posGrupo: t, camadaDe: n, eixos: m } };
a.MadEngT3 = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : this);
