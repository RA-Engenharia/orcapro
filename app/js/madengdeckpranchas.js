/*RA:1efca01011ca40b5845e182bdf55e1fd:bf04c3f37bd754a04eefb70715d668fc*/
(function (a) {
"use strict";
function b(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I;
var f = "#c00000", g = "#000";
function h(K) { return Array.isArray(K) ? K : []; }
function i(K) { return Math.round(K * 1000) / 1000; }
function j(K) { return String(Math.round(K * 1000)); }
function k(K, L) { return e.br(K, L); }
var l = /^(DS-|DI-|ESC-|GC)/;
function m(K) {
var L = h(K.fonte && K.fonte.pecas).filter(function (P) { return l.test(P.id); }), M = d.desenhaveis(L), N = d.marcar(M), O = { res: K, pcs: M, marcas: N, fonteTodos: L, pend: {} };
O.por = function (P) { return M.filter(function (Q) { return P.test(Q.id); }); };
O.decks = M.filter(function (P) { return /^(DS-|DI-|ESC-)/.test(P.id); });
h(K.auditoria && K.auditoria.achados).forEach(function (P) { if (P.peca) O.pend[P.peca] = P.mensagem; });
M.forEach(function (P) { if (!P.marca) P.marca = N.porId[P.id]; });
return O;
}
function n(K) { return K.res.deck; }
function o(K, L) { return (n(K).secoes && n(K).secoes[L]) || {}; }
function p(K) { return Object.keys(n(K).decks || {}); }
function q(K, L) { var M = K.d.fonteTodos.filter(function (O) { return new RegExp("^" + L + "-B\\d+$").test(O.id) && O.p0; }); if (M.length < 2) return 0.5; var N = []; M.forEach(function (O) { N.push(Math.abs(O.p0[0] - M[0].p0[0]) + Math.abs(O.p0[1] - M[0].p0[1])); }); N.sort(function (O, P) { return O - P; }); return N[1] > 0.05 && N[1] < 1.5 ? i(N[1]) : 0.5; }
function r(K, L) { var M = n(K).ligacoes && n(K).ligacoes.ligacoes; return (M && M[L]) || null; }
function s(K) {
var L = K.D, M = K.d, N = L.E.T, O = K.geo.area, P = M.decks;
if (!P.length) { L.texto(O.x + 10, O.y + 20, "O projeto não tem decks.", N.titulo); return { escala: "INDICADA" }; }
var Q = d.plantaPecas(K, P, { tit: "PLANTA ESTRUTURAL DO DECK - TÁBUAS, BARROTES, VIGAS, PILARETES E MÃOS-FRANCESAS", fw: 0.73, mx: 30, my: 26 }), R = Q.f3;
var S = P.filter(function (ea) { return /^(DS-V|DI-V|ESC-L)/.test(ea.id); }), T = P.filter(function (ea) { return /^(DS-B|DI-B|ESC-D)/.test(ea.id); }), U = P.filter(function (ea) { return /^(DS-P|DI-P)/.test(ea.id); });
var V = d.desenharLista(L, K, T, R, function () { return "MAD-FINA"; }), W = d.desenharLista(L, K, S, R, function () { return "MAD-PRINCIPAL"; }), X = d.desenharLista(L, K, U, R, function () { return "MAD-CORTE"; });
X.forEach(function (ea) { L.cheio(ea.poly, g); });
var Y = [], Z = n(K);
p(K).forEach(function (ea) { var fa = Z.decks[ea], ga = P.filter(function (ia) { return new RegExp("^" + ea + "-V\\d+$").test(ia.id) && ia.secao && ia.p0; })[0]; if (!fa) return; if (!ga) { if ((fa.pedestais || []).length) K.avisos.push("Folha D01: o deck " + ea + " tem " + fa.pedestais.length + " pedestal(is) da fundação, mas nenhuma viga " + ea + "-V<n> com seção e posição na fonte: os pedestais NÃO foram desenhados na planta (item 12, E4b final)."); return; } var ha = ga.p0[2] - ga.secao.h / 2; (fa.pedestais || []).forEach(function (ia) { Y.push({ id: ia.id, secao: { tipo: "ret", b: ((fa.pedestalU && fa.pedestalU.dimMin_m) || 0.30), h: ((fa.pedestalU && fa.pedestalU.dimMin_m) || 0.30) }, p0: [ia.x, ia.y, ha - ia.h], p1: [ia.x, ia.y, ha], up: [1, 0, 0], dl: [1, 0, 0], ext: [ia.h, ((fa.pedestalU && fa.pedestalU.dimMin_m) || 0.30), ((fa.pedestalU && fa.pedestalU.dimMin_m) || 0.30)], comprimento_m: ia.h, qtd: 1 }); }); });
if (Y.length) d.desenharLista(L, K, Y, R, function () { return "MAD-CONTEXTO"; });
var _ = P.filter(function (ea) { return /^D[SI]-CV\d/.test(ea.id); }), $ = d.desenharLista(L, K, _, R, function () { return "MAD-LIG"; });
K.d.fonteTodos.filter(function (ea) { return /-(MF|CVT)\d+$/.test(ea.id) && ea.p0 && ea.p1; }).forEach(function (ea) { var fa = R(ea.p0), ga = R(ea.p1); L.linha(fa[0], fa[1], ga[0], ga[1], "MAD-LIG"); });
d.rotular(K, W, N.marca, { raio: 22 }); d.rotular(K, V, N.marcaDensa, { umaPorMarca: true, raio: 26 }); d.rotular(K, X, N.marcaDensa, { umaPorMarca: true, raio: 30 }); d.rotular(K, $, N.marcaDensa, { umaPorMarca: true, raio: 34 });
var aa = O.x + O.w - 158, ba = O.y + 18;
ba += d.legenda(L, aa, ba, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "vigas DV, DW (barrote apoia por cima)" }, { tipo: "ret", cam: "MAD-FINA", t: "barrotes DB, DC" }, { tipo: "ret", cam: "MAD-CORTE", t: "pilaretes DP e pilares DQ (cortados)" }].concat(Y.length ? [{ tipo: "ret", cam: "MAD-CONTEXTO", t: "pedestais da fundação (outra empresa, R57): " + Y.length + " un" }] : []).concat([ { tipo: "linha", cam: "MAD-LIG", t: "mãos-francesas (45 gr, 6x12) e contraventamento em X (DY, folha D07)" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria" }]), N.nota * 0.9) + 5;
var ca = n(K), da = [];
p(K).forEach(function (ea) { var fa = o(K, ea), ga = ca.decks[ea]; da.push(ea + ": tábuas de cumaru " + j((fa.tabua && fa.tabua.e) || 0.021) + " mm (D60 adotada) perpendiculares aos barrotes " + j(fa.barrote.b) + "x" + j(fa.barrote.h) + " a cada " + j(q(K, ea)) + " mm; vigas " + j(fa.viga.b) + "x" + j(fa.viga.h) + "; " + (ga.pilaretes.length ? (fa.pilarete.d ? "pilares Ø" + j(fa.pilarete.d) : "pilaretes " + j(fa.pilarete.b) + "x" + j(fa.pilarete.b)) + (ga.pedestais && ga.pedestais.length ? " e " + ga.pedestais.length + " apoios em pedestais" : "") : ga.pedestais.length + " apoios em pedestais de concreto da fundação (outra empresa), sem pilar de madeira") + "; estabilidade: " + D(ga.estabilidade) + "; altura do piso sobre o terreno/base +" + k(ga.alturaDeck, 2) + " m."); });
da.push({ t: "Deck, escada e guarda-corpo verificados (T7, NBR 7190-1:2022, classe de umidade " + ca.umidade + "): η máximo " + k(ca.etaMax, 2) + ". Premissas adotadas a confirmar pelo RT: ver o quadro da folha D06.", attr: ' data-deck-verificado="1"' });
Object.keys(K.d.pend).forEach(function (ea) { if (K.d.pcs.some(function (fa) { return fa.id === ea; })) da.push({ t: "Auditoria: " + K.d.pend[ea], cor: f, attr: ' data-pend="auditoria-' + ea + '"' }); });
ba += L.textos(aa, ba, da, N.nota * 0.9, { wmax: 155 }) + 3;
d.tabMarcas(K, aa, ba, ["DV", "DB", "DP", "DW", "DC", "DQ", "DY", "EL", "ED"], "QUADRO DE MARCAS DO DECK", 150);
return { escala: "1:" + Q.esc0 };
}
function t(K, L) {
var M = n(K), N = M.decks[L], O = o(K, L), P = ((O.tabua && O.tabua.e) || 0.021) * 1000, Q = O.barrote.b * 1000, R = O.barrote.h * 1000, S = O.viga.b * 1000, T = O.viga.h * 1000, U = q(K, L) * 1000;
var V = !!O.pilarete.d, W = (V ? O.pilarete.d : O.pilarete.b) * 1000, X = Math.max(150, N.alturaDeck * 1000 - P - R - T), Y = (N.pilaretes[0] || {}).tipo === "balanço engastado" || N.estabilidade.tipo === "base-engastada";
var Z = !!(N.pedestais && N.pedestais.length && !N.pilaretes.length);
if (Z) { W = 300; V = false; Y = false; }
var _ = !!N.maoFrancesa, $ = 0, aa = T, ba = T + R, ca = (M.q && M.q.guardaCorpo && M.q.guardaCorpo.h || 1.1) * 1000, da = h(M.trechosGC).some(function (ha) { return !ha.deck || ha.deck === L; });
function ea(ha, ia, ja) {
var ka = !ja && X > 1500, la = ka ? 600 : X;
var ma = Math.max(W, S) + 1100, na = d.vista(ha, ia, { x0: -300, x1: 800, z0: -la - 60, z1: ba + P + (da && !ka ? ca + 60 : 40) }, [14, 16, 10, 10], [20, 50, 100]);
na.lin(-300, -la, 800, -la, "MAD-CONTEXTO");
na.fundo(-W / 2, -la, W, la); if (Z) { na.conc(-W / 2, -la, W, la - 16); na.aco(-W / 2, -16, W, 6); na.ret(-W / 2, -16, W, 10, "MAD-LIG"); } else if (V) na.ret(-W / 2, -la, W, la, "MAD-CORTE"); else { na.mad(-W / 2, -la, W, la, { horiz: false }); na.ret(-W / 2, -la, W, la, "MAD-CORTE"); }
na.fundo(-S / 2, $, S, T); na.mad(-S / 2, $, S, T, { horiz: false });
na.fundo(-300, aa, 1100, R); na.mad(-300, aa, 1100, R, { horiz: true }); na.fundo(-300, ba, 1100, P); na.ret(-300, ba, 1100, P, "MAD-FINA");
if (da && !ka) { na.fundo(740, ba + P, 60, ca); na.ret(740, ba + P, 60, ca, "MAD-PECA"); }
na.cv(ba + P, $, -300, -22, j((ba + P) / 1000), { semExt: true }); if (ka) { na.quebra(-W / 2 - 3, -la, W + 6); na.tx(W / 2 + 40, -la + 160, "pilar continua: altura total " + j(X / 1000) + " (ver elevação geral)", K.D.E.T.nota * 0.9); } else na.cv($, -la, -W / 2 - 60, -18, j(la / 1000), { semExt: true });
na.bal(S / 2, T / 2, 40, 12, 1); na.bal(300, aa + R / 2, 20, 14, 2); na.bal(300, ba + P / 2, 20, -22, 3); na.bal(W / 2, -la / 2, 40, 0, 4);
return na;
}
function fa(ha, ia) {
var ja = X > 1500, ka = ja ? 600 : X;
var la = 1700, ma = d.vista(ha, ia, { x0: -200, x1: la + 200, z0: -ka - 60, z1: ba + P + 60 }, [10, 12, 10, 10], [20, 50, 100]);
ma.lin(-200, -ka, la + 200, -ka, "MAD-CONTEXTO");
ma.fundo(-100, $, la + 200, T); ma.mad(-100, $, la + 200, T, { horiz: true });
[0, U, 2 * U].forEach(function (oa) { var pa = 100 + oa; ma.fundo(pa - Q / 2, aa, Q, R); ma.mad(pa - Q / 2, aa, Q, R, { horiz: false }); });
ma.fundo(-200, ba, la + 400, P); ma.ret(-200, ba, la + 400, P, "MAD-FINA");
[0, la].forEach(function (oa) { ma.fundo(oa - W / 2, -ka, W, ka); if (Z) { ma.conc(oa - W / 2, -ka, W, ka - 16); ma.aco(oa - W / 2, -16, W, 6); ma.ret(oa - W / 2, -16, W, 10, "MAD-LIG"); } else ma.ret(oa - W / 2, -ka, W, ka, "MAD-CORTE"); });
if (_) { var na = Math.min(700, ka * 0.7); [0, la].forEach(function (oa, pa) { var qa = pa ? -1 : 1; ma.lin(oa + qa * W / 2, -na, oa + qa * (W / 2 + na), $, "MAD-PRINCIPAL"); ma.lin(oa + qa * (W / 2 + 60), -na, oa + qa * (W / 2 + na + 60), $, "MAD-PRINCIPAL"); }); }
ma.ch(100, 100 + U, ba + P, 6, j(U / 1000), { semExt: true }); if (ja) { [0, la].forEach(function (oa) { ma.quebra(oa - W / 2 - 3, -ka, W + 6); }); } ma.ch(0, la, -ka, -10, j(la / 1000), { semExt: true });
ma.bal(100 + la / 2, T / 2, 0, 18, 1); ma.bal(100 + U, aa + R / 2, 30, 18, 2); ma.bal(la / 2, ba + P / 2, 20, -22, 3);
return ma;
}
var ga = ["1 - viga DV/DW " + j(O.viga.b) + "x" + j(O.viga.h) + " (η " + k(N.pior.viga.eta, 2) + "); 2 - barrote " + j(O.barrote.b) + "x" + j(O.barrote.h) + " a cada " + j(q(K, L)) + " mm (η " + k(N.pior.barrote.eta, 2) + "); 3 - tábua de cumaru " + j((O.tabua && O.tabua.e) || 0.021) + " mm com fixação oculta inox (η " + k(N.tabua.eta, 2) + "); 4 - " + (Z ? "PEDESTAL da fundação (outra empresa, R57: o pilar de madeira não comporta as ligações da base e do topo; interface: N,d " + k(Math.max.apply(null, N.pedestais.map(function (ha) { return ha.Nd; })), 1) + " kN, H,d " + k(N.pedestais[0].Hd, 1) + " kN, altura " + j(X / 1000) + " mm), chapa de apoio inox 316 + neoprene e 2 chumbadores M12 (nosso; η " + k(Math.max.apply(null, N.pedestais.map(function (ha) { return ha.eta; })), 2) + ")." : (V ? "pilar roliço Ø" : "pilarete ") + j(V ? O.pilarete.d : O.pilarete.b) + " (η " + k(N.pior.pilar.eta, 2) + ", " + (N.contraventamento ? "engastado-apoiado, topo travado pelo contraventamento em X (folha D07): L0 = " + k((N.pilaretes[0] || {}).beta || 0, 2) + "·h" : Y ? "base engastada, topo livre: L0 = 2,0·h" : (_ ? "rotulado, travado por mãos-francesas" : "estabilidade pela amarração")) + ").") + (Z ? "" : ""),
"Níveis em metros, medidas em mm; terreno e cota do piso do levantamento (altura do piso " + k(N.alturaDeck, 2) + " m). Barrote contínuo sobre as vigas; tábua biapoiada entre barrotes." + (da ? " Guarda-corpo h " + ca + " mm: detalhe na folha D03." : "")];
if (X > 1500) return { cod: "CORTES " + L, titulo: "DECK " + L + " - ELEVAÇÃO GERAL E CORTES À VIGA (PILAR QUEBRADO)", layout: "T", fracW: 0.30, frac: [0.38, 0.38], vistas: [{ t: "ELEVAÇÃO GERAL (altura total do pilar)", fn: function (ha, ia) { return ea(ha, ia, true); } }, { t: "CORTE TRANSVERSAL À VIGA (detalhe)", fn: ea }, { t: "CORTE LONGITUDINAL À VIGA (detalhe)", fn: fa }], notas: ga };
return { cod: "CORTES " + L, titulo: "DECK " + L + " - CORTE TRANSVERSAL E LONGITUDINAL À VIGA", layout: "G", vistas: [{ t: "CORTE TRANSVERSAL À VIGA", fn: ea }, { t: "CORTE LONGITUDINAL À VIGA", fn: fa }], notas: ga };
}
function u(K) {
var L = K.D, M = K.geo.area, N = 6, O = p(K).length || 1, P = (M.h - 4 - N * (O - 1)) / O, Q = [];
p(K).forEach(function (R, S) { Q = Q.concat(d.celulaDet(K, M.x + 2, M.y + 2 + S * (P + N), M.w - 4, P, t(K, R))); });
return { escala: Q.length ? Q.filter(function (R, S) { return Q.indexOf(R) === S; }).sort(function (R, S) { return R - S; }).map(function (R) { return "1:" + R; }).join(" e ") : "1:20 e 1:50" };
}
function v(K) {
var L = n(K), M = L.guardaCorpo, N = M.fixacao, O = L.q.guardaCorpo, P = K.d.por(/^(DS|DI)-V\d+$/)[0] || { b: 0.16, h: 0.24 }, Q = Math.round(P.b * 1000), R = Math.round(P.h * 1000), S = Math.round(O.montante.b * 1000), T = Math.round(O.fixacao.tChapaU * 1000), U = Math.round(O.fixacao.d * 1000);
var V = N.lado === "3d" ? 3 * U : Math.round(N.lado * 1000), W = 8, X = Math.round(N.z * 1000), Y = Math.max(4 * U, 50), Z = Math.round(O.h * 1000), _ = o(K, p(K)[0]), $ = Math.round((_.barrote || { h: 0.16 }).h * 1000), aa = Math.round(((_.tabua && _.tabua.e) || 0.021) * 1000), ba = Math.round(O.montante.passo * 1000), ca = N.bloqueio.n;
var da = Math.round(O.corrimao.b * 1000), ea = Math.round(O.corrimao.h * 1000), fa = Math.round(O.regua.b * 1000), ga = Math.round(O.regua.passo * 1000), ha = 90, ia = 50;
var ja = $ + aa, ka = ja + Z, la = -(Y + X + 60), ma = [-Y, -Y - X], na = X + 90, oa = -(Y + X + 45), pa = 2;
var qa = ba - S, ra = Math.min(ga - fa, 110), sa = Math.max(1, Math.ceil((qa - ra) / (fa + ra))), ta = (qa - sa * fa) / (sa + 1);
var ua = d.ponto(K, "gc-chapa", "D03", "Geometria do suporte U e da chapa de apoio: o cálculo dá o lado (" + V + " mm) e a espessura mínima (" + (N.tChapaReq_mm != null ? k(N.tChapaReq_mm, 1) : "-") + " mm); o suporte U de " + T + " mm segue o LG13", "chapa " + V + "x" + V + "x" + W + " mm inox AISI 316; furos Ø" + (U + 1) + "; chapa sob o parafuso de cima, alinhada ao topo da viga (o de baixo leva arruela 3d)", "RT");
var va = d.ponto(K, "gc-travessa", "D03", "Travessa inferior do guarda-corpo (" + da + "x" + ha + " mm, a " + ia + " mm do piso): o cálculo verifica montante, corrimão e réguas, não a travessa", "travessa " + da + "x" + ha + " mm da mesma madeira do corrimão", "RT");
function wa(Ca, Da) {
var Ea = d.vista(Ca, Da, { x0: -Q - W - 46, x1: T + S + 60, z0: -R - 12, z1: ka + 10 }, [26, 30, 6, 6], [5, 10]);
Ea.fundo(-Q, -R, Q, R); Ea.mad(-Q, -R, Q, R, { horiz: true });
Ea.fundo(-Q - 150, 0, Q + 150, $); Ea.mad(-Q - 150, 0, Q + 150, $, { horiz: true });
Ea.fundo(-Q - 150, $, Q + 150, aa); Ea.ret(-Q - 150, $, Q + 150, aa, "MAD-FINA");
Ea.oc(-Q, 0, Q, $);
Ea.lin(-Q, 0, 0, $, "MAD-OCULTA"); Ea.lin(-Q, $, 0, 0, "MAD-OCULTA");
Ea.aco(-Q - W, -V, W, V);
Ea.aco(-Q - 3, ma[1] - 18, 3, 36);
Ea.aco(0, oa, T, na);
Ea.fundo(T, la, S, ka - ea - la); Ea.mad(T, la, S, ka - ea - la, { horiz: false });
Ea.fundo(T + S / 2 - da / 2, ka - ea, da, ea); Ea.mad(T + S / 2 - da / 2, ka - ea, da, ea, { horiz: true });
ma.forEach(function (Fa) { Ea.ret(-Q - W - 20, Fa - U / 2, Q + W + 20 + T + S + 18, U, "MAD-LIG"); Ea.vis(T + S, Fa - 9, 14, 18, "MAD-LIG"); Ea.vis(-Q - W - 14, Fa - 9, 14, 18, "MAD-LIG"); Ea.lin(-Q - W - 26, Fa, T + S + 20, Fa, "MAD-EIXO"); });
Ea.cv(ka, ja, T + S + 30, 8, String(Z), { semExt: true }); Ea.cv(0, ma[0], T + S + 30, 8, String(Y), { semExt: true }); Ea.cv(ma[0], ma[1], T + S + 30, 8, String(X), { semExt: true });
Ea.cv(0, -R, -Q - W - 30, -8, String(R), { semExt: true }); Ea.cv(0, -V, -Q - W - 14, -8, String(V), { semExt: true });
Ea.ch(-Q, 0, -R, -6, String(Q), { semExt: true }); Ea.ch(T, T + S, la, -6, String(S), { semExt: true });
Ea.bal(-Q - W / 2, -V / 2, -22, 40, 1); Ea.bal(T / 2, oa + na, 22, 36, 2); Ea.bal(-Q / 2, ma[0], 0, 50, 3); Ea.bal(T + S / 2, ja + 500, 40, 0, 4); Ea.bal(-Q / 2, $ / 2, -10, 60, 5); Ea.bal(T + S / 2 + da / 2, ka - ea / 2, 34, -20, 6);
return Ea;
}
function xa(Ca, Da) {
var Ea = d.vista(Ca, Da, { x0: -ba - 190, x1: ba + 190, z0: -R - 12, z1: ka + 12 }, [14, 16, 6, 12], [10, 20]), Fa = [-ba, 0, ba], Ga = S + 2 * T + 12, Ha, Ia, Ja, Ka;
Ea.fundo(-ba - 190, -R, 2 * ba + 380, R); Ea.mad(-ba - 190, -R, 2 * ba + 380, R, { horiz: true });
Ea.fundo(-ba - 190, 0, 2 * ba + 380, ja); Ea.ret(-ba - 190, 0, 2 * ba + 380, $, "MAD-FINA"); Ea.ret(-ba - 190, $, 2 * ba + 380, aa, "MAD-FINA");
Fa.forEach(function (La) {
Ea.oc(La - V / 2, -V, V, V);
Ea.acoV(La - Ga / 2, oa, Ga, na);
Ea.fundo(La - S / 2, la, S, ka - ea - la); Ea.mad(La - S / 2, la, S, ka - ea - la, { horiz: false });
ma.forEach(function (Ma) { Ea.furo(La, Ma, U, true); });
});
for (Ha = 0; Ha < 2; Ha++) {
Ka = Fa[Ha] + S / 2;
Ea.fundo(Ka, ja + ia, ba - S, ha); Ea.mad(Ka, ja + ia, ba - S, ha, { horiz: true });
Ea.fundo(Ka, ka - ea, ba - S, ea); Ea.mad(Ka, ka - ea, ba - S, ea, { horiz: true });
for (Ia = 0; Ia < sa; Ia++) { Ja = Ka + ta + Ia * (fa + ta); Ea.fundo(Ja, ja + ia + ha, fa, ka - ea - ja - ia - ha); Ea.mad(Ja, ja + ia + ha, fa, ka - ea - ja - ia - ha, { horiz: false }); }
}
Ea.ch(-ba, 0, ka, 10, String(ba), { semExt: true }); Ea.ch(0, ba, ka, 10, String(ba), { semExt: true });
Ea.cv(ka, ja, ba + 60, 8, String(Z), { semExt: true }); Ea.cv(0, -R, -ba - 190, -8, String(R), { semExt: true });
Ea.ch(Fa[1] + S / 2 + ta + fa, Fa[1] + S / 2 + 2 * ta + fa, ja + ia + ha + 400, 4, String(Math.round(ta)), { semExt: true });
Ea.bal(Fa[1], ja + 600, 60, 0, 4); Ea.bal(Fa[1] + ba / 2, ka - ea / 2, 0, 24, 6); Ea.bal(Fa[1] + ba / 2, ja + ia + ha / 2, 0, -24, 8); Ea.bal(Fa[1] + S / 2 + ta + fa / 2 + 2 * (fa + ta), ja + 700, 0, 26, 7); Ea.bal(Fa[0], oa + na / 2, -36, 0, 2); Ea.bal(Fa[0], ma[0], -52, 30, 3);
return Ea;
}
function ya(Ca, Da) {
var Ea = d.vista(Ca, Da, { x0: -V - 40, x1: V + 120, z0: -V / 2 - 8, z1: V / 2 + 8 }, [18, 12, 8, 14], [1, 2]), Fa = -V / 2 - 20, Ga = V / 2 - Y;
Ea.acoV(Fa - V / 2, -V / 2, V, V); Ea.furo(Fa, Ga, U + 1, true);
Ea.ch(Fa - V / 2, Fa + V / 2, -V / 2, -6, String(V), { semExt: true }); Ea.cv(V / 2, -V / 2, Fa - V / 2, -6, String(V), { semExt: true });
Ea.cv(V / 2, Ga, Fa + V / 2, 8, String(Y), { semExt: true }); Ea.ch(Fa - V / 2, Fa, Ga, 4, String(Math.round(V / 2)), { semExt: true });
Ea.tx(Fa - V / 2 + 4, V / 2 + 2, "Ø" + (U + 1) + " (M" + U + ")", Ca.D.E.T.nota * 0.9);
Ea.acoV(V / 2 + 30, -V / 2, W, V); Ea.lin(V / 2 + 20, Ga, V / 2 + 30 + W + 20, Ga, "MAD-EIXO");
Ea.ch(V / 2 + 30, V / 2 + 30 + W, -V / 2, -6, String(W), { semExt: true });
return Ea;
}
var za = { d: U, a1: 0, a2: X, a3: 200, a3c: 200, a4t: Y, a4c: R - Y - X, alfa: Math.PI / 2 }, Aa = c.espacos(za).filter(function (Ca) { return /^(a2|a4)/.test(Ca.nome); });
var Ba = [
{ t: "D03 (derivado do LG13, Padrão v2.11): guarda-corpo h = " + Z + " mm, montantes " + S + "x" + S + " a cada " + ba + " mm FIXADOS NA FACE da viga de borda, FIXAÇÃO CALCULADA: tração de " + k(N.T, 1) + " kN no parafuso de cima (NBR 14718, 4.4.3.1; carga de segurança ou 1,0 kN/m, a maior)." },
"1 - CHAPA DE APOIO inox AISI 316 " + V + "x" + V + "x" + W + " mm do lado OPOSTO da viga, sob o parafuso de cima (arruela 3d NÃO serve: η ≈ 9); 2 - suporte inox em U de " + T + " mm; 3 - " + pa + " parafusos passantes M" + U + " A4-70 em prumo, z = " + X + " mm, atravessando montante, suporte, viga e chapa, com arruela e porca; 4 - montante encostado no suporte; 5 - BLOQUEIO entre barrotes (" + ca + " parafusos WT-T de rosca total) contra a torção da viga de borda; 6 - corrimão " + da + "x" + ea + "; 7 - réguas " + fa + " mm (" + sa + " por vão, vão livre " + Math.round(ta) + " mm ≤ 110 mm, NBR 14718, 4.4.2.1); 8 - travessa inferior " + da + "x" + ha + " (" + va + ").",
"Aço cotado: chapa " + V + "x" + V + "x" + W + " (espessura mínima calculada " + (N.tChapaReq_mm != null ? k(N.tChapaReq_mm, 1) : "-") + " mm); furos Ø" + (U + 1) + "; parafuso de cima a " + Y + " mm do topo da viga. η: embutimento " + k(N.etaArr, 2) + ", aço " + k(N.etaAco, 2) + ", bloqueio " + k(N.bloqueio.eta, 2) + ", interação " + k(N.eta, 2) + ".",
"a1-a4 dos parafusos M" + U + " (mm: real | mínimo, NBR 7190-1:2022, Tab. 14): " + Aa.map(function (Ca) { return Ca.nome + " = " + Math.round(Ca.real) + " | " + k(Ca.min, 0) + (Ca.ok ? "" : " NÃO ATENDE"); }).join("; ") + ". " + ua + ".",
"Carga de uso/segurança: " + M.dados.c.linha + ". Montante η " + k(M.montante.eta, 2) + ", deslocamento do topo " + k(M.deslocamento.mm, 1) + " mm (limite 25 mm)."];
return { cod: "D03", titulo: "GUARDA-CORPO COM CHAPA DE APOIO E BLOQUEIO", layout: "T", fracW: 0.34, frac: [0.46, 0.22], vistas: [{ t: "CORTE (perpendicular à viga)", fn: wa }, { t: "ELEVAÇÃO (ao longo da viga)", fn: xa }, { t: "CHAPA DE APOIO (peça isolada)", fn: ya }], notas: Ba };
}
function w(K) {
var L = K.D, M = K.geo.area;
if (!n(K).guardaCorpo) { L.texto(M.x + 10, M.y + 20, "O projeto não tem guarda-corpo de madeira.", L.E.T.titulo); return { escala: "INDICADA" }; }
var N = d.celulaDet(K, M.x + 2, M.y + 2, M.w - 4, M.h - 4, v(K));
return { escala: N.map(function (O) { return "1:" + O; }).join(" e ") };
}
function x(K) {
var L = K.D, M = K.geo.area, N = L.E.T, O = n(K), P = O.escada, Q = O.escadaParams || {};
e.tituloVista(L, M.x + 4, M.y + 2, "ESCADA - LONGARINAS, DEGRAUS, APOIO E LIGAÇÃO AO DECK", "ESC conforme as vistas");
if (!P || P.tipo !== "madeira") {
var R = Q.vao, S = Q.degraus || 0, T = [];
if (R && S > 0 && Math.abs(R.y1 - R.y0) > 0.3 && Math.abs(R.z1 - R.z0) > 0.2) {
var U = Math.abs(R.y1 - R.y0) * 1000, V = Math.abs(R.z1 - R.z0) * 1000, W = U / S, X = V / S, Y = ((Q.degrau && Q.degrau.e) || 0.04) * 1000;
var Z = function (oa, pa) {
var qa = d.vista(oa, pa, { x0: -400, x1: U + 500, z0: -250, z1: V + 400 }, [16, 16, 10, 12], [20, 50, 100]), ra;
qa.lin(-400, 0, U + 500, 0, "MAD-CONTEXTO");
var sa = [[0, 0], [U, V], [U, 0]].map(function (ta) { return [qa.X(ta[0]), qa.Y(ta[1])]; }); oa.D.poli(sa, "MAD-CONTEXTO", true);
for (ra = 0; ra < S; ra++) qa.ret(ra * W, (ra + 1) * X, W + 20, Y, "MAD-FINA");
qa.ret(U, V - 60, 400, 60, "MAD-PECA"); qa.tx(U + 40, V + 120, "borda do deck", N.nota * 0.9); qa.tx(U * 0.5 + 150, V * 0.12, "ESTRUTURA: OUTRO MATERIAL", N.nota * 0.9);
qa.ch(0, U, 0, -10, j(U / 1000), { semExt: true }); qa.cv(V, 0, -60, -10, j(V / 1000), { semExt: true });
qa.bal(W * 2.5, 3 * X + Y / 2, -30, -40, 1); qa.bal(U - 100, V - 30, 40, 40, 2);
return qa;
};
var _ = d.celulaDet(K, M.x + 2, M.y + 17, M.w - 4, M.h - 21, { cod: "D04", titulo: "ESCADA DE OUTRO MATERIAL - DEGRAUS DE CUMARU", layout: "G", fracA: 0.72, vistas: [{ t: "ELEVAÇÃO LATERAL (esquemática, medidas do levantamento)", fn: Z }], notas: ["1 - " + S + " degraus de cumaru " + Math.round(Y) + " mm (marca ED, passo " + Math.round(W) + " mm, espelho " + Math.round(X) + " mm); 2 - apoio do topo no deck: projeto da escada.", "Escada de OUTRO material (concreto, na arquitetura). A estrutura da escada e a fixação dos degraus são do projeto da escada.", "Entram neste projeto só os " + S + " degraus de cumaru (marca ED) como item de orçamento. A reação da escada no deck é do projeto da escada (apoio em viga própria) ou informada ao RT.", "Sem longarinas de madeira neste projeto: nenhuma reação da escada foi somada às vigas do deck."] });
return { escala: _.map(function (oa) { return "1:" + oa; }).join(" e ") };
}
L.textos(M.x + 10, M.y + 24, ["Escada de OUTRO material (concreto, na arquitetura).", "A estrutura da escada e a fixação dos degraus são do projeto da escada.", "Entram neste projeto só os " + (Q.degraus || 0) + " degraus de cumaru (marca ED) como item de orçamento.", "A reação da escada no deck é do projeto da escada (apoio em viga própria) ou informada ao RT.", "Sem longarinas de madeira neste projeto: nenhuma reação da escada foi somada às vigas do deck."], N.nota, { wmax: M.w - 20 });
return { escala: "SEM ESCALA" };
}
var $ = Q.longarinas, aa = P.Lh * 1000, ba = ($.z1 - $.z0) * 1000, ca = $.b * 1000, da = $.h * 1000, ea = Q.degraus || 6, fa = ((Q.degrau && Q.degrau.e) || 0.04) * 1000, ga = aa / ea, ha = ba / ea;
function ia(oa, pa) {
var qa = d.vista(oa, pa, { x0: -300, x1: aa + 400, z0: -200, z1: ba + 500 }, [14, 16, 10, 10], [20, 50, 100]);
qa.lin(-300, 0, aa + 400, 0, "MAD-CONTEXTO");
var ra = [[0, 0], [aa, ba], [aa, ba - da / Math.cos(Math.atan(ba / aa))], [0, -da / Math.cos(Math.atan(ba / aa))]].map(function (ta) { return [qa.X(ta[0]), qa.Y(ta[1])]; }); oa.D.poli(ra, "MAD-PRINCIPAL", true);
for (var sa = 0; sa < ea; sa++) qa.ret(sa * ga, (sa + 1) * ha, ga + 20, fa, "MAD-FINA");
qa.conc(-300, -200, 300, 200); qa.fundo(aa - 20, ba - 200, 400, 520); qa.ret(aa, ba - 100, 400, 100, "MAD-PECA");
qa.ch(0, aa, 0, -10, j(P.Lh), { semExt: true }); qa.cv(ba, 0, -40, -8, j(ba / 1000), { semExt: true });
qa.bal(aa / 2, ba / 2 - 60, 30, 20, 1); qa.bal(ga * 2.5, 3 * ha + fa / 2, -20, -26, 2); qa.bal(aa + 100, ba - 50, 40, 20, 3); qa.bal(0, 0, -26, -14, 4);
return qa;
}
function ja(oa, pa) {
var qa = d.vista(oa, pa, { x0: -250, x1: 1250, z0: -da - 20, z1: fa + 80 }, [8, 12, 10, 10], [10, 20]);
var ra = ($.xs || []).map(function (sa) { return (sa - $.xs[0]) * 1000 + 100; });
qa.fundo(0, fa, 1000 + 100, 0); qa.ret(0, 0, 1100, fa, "MAD-FINA"); ra.forEach(function (sa) { qa.fundo(sa - ca / 2, -da, ca, da); qa.mad(sa - ca / 2, -da, ca, da, { horiz: false }); });
qa.ch(ra[0], ra[ra.length - 1] || ra[0] + 1, fa + 40, 6, j(($.xs[$.xs.length - 1] - $.xs[0])), { semExt: true }); qa.cv(0, -da, -20, -6, j($.h), { semExt: true });
qa.bal(ra[0], -da / 2, -24, 0, 1); qa.bal(550, fa / 2, 0, 24, 2);
return qa;
}
var ka = P.R, la = r(K, "ESC/topo");
var ma = ["1 - longarina " + j($.b) + "x" + j($.h) + " (η " + k(P.longarina.eta, 2) + "); 2 - degraus " + (ea) + " un de cumaru " + fa + " mm (η " + k(Math.max(P.degrauConcentrada.eta, P.degrauDistribuida.eta), 2) + "); 3 - ligação ao deck: " + P.ligacaoTopo.n + " parafusos Ø12 em corte duplo (η " + k(P.ligacaoTopo.eta, 2) + "); 4 - apoio na base " + k(P.apoioBase.sigma, 2) + " MPa ≤ " + k(P.apoioBase.resistencia, 2) + " MPa (η " + k(P.apoioBase.eta, 2) + ").",
"Reação de cálculo por longarina " + k(ka, 2) + " kN; a reação do topo é SOMADA às vigas do deck (alavanca entre as duas vigas vizinhas): ver memorial T7.", "Inclinação " + k(P.inclinacao, 1) + " gr, vão horizontal " + k(P.Lh, 2) + " m, carga 2,5 kN/m² (NBR 6120, Tab. 10) e 2,5 kN no degrau (nota t)."];
var na = d.celulaDet(K, M.x + 2, M.y + 10, M.w - 4, M.h - 14, { cod: "D04", titulo: "ESCADA DE MADEIRA", layout: "G", vistas: [{ t: "ELEVAÇÃO LATERAL", fn: ia }, { t: "VISTA SUPERIOR DOS DEGRAUS (planta)", fn: ja }], notas: ma });
return { escala: na.map(function (oa) { return "1:" + oa; }).join(" e ") };
}
function y(K, L) {
var M = p(K)[0], N = o(K, M), O = N.barrote, P = N.viga, Q = N.pilarete, R = O.b * 1000, S = O.h * 1000, T = P.b * 1000, U = P.h * 1000, V = (Q.d || Q.b) * 1000, W = { bv: M + "/barroteViga", vp: M + "/vigaPilarete", base: (p(K).filter(function (ta) { return r(K, ta + "/base"); })[0] || p(K)[0]) + "/base", ped: (p(K).filter(function (ta) { return r(K, ta + "/pedestal"); }).sort(function (ta, ua) { return r(K, ua + "/pedestal").U.t - r(K, ta + "/pedestal").U.t; })[0] || p(K)[0]) + "/pedestal", tv: (p(K).filter(function (ta) { return r(K, ta + "/travessa"); })[0] || p(K)[0]) + "/travessa", cx: (p(K).filter(function (ta) { return r(K, ta + "/contraventamentoX"); })[0] || p(K)[0]) + "/contraventamentoX", cx2: (p(K).filter(function (ta) { return r(K, ta + "/contraventamentoX") && r(K, ta + "/contraventamentoX").cx.duplos && r(K, ta + "/contraventamentoX").cx.duplos.length; })[0] || p(K)[0]) + "/contraventamentoX", mf: M + "/maoFrancesa" }[L], X = r(K, W), Y = L === "ped" && !!X;
if (!X) return null;
if (L === "cx2" && !(X.cx && X.cx.duplos && X.cx.duplos.length)) return null;
var Z = X.eta != null ? k(X.eta, 2) : "-", _ = [(X.descricao || "") + " η = " + Z + (X.ok === false ? " (NÃO ATENDE)" : " (VERIFICADA)") + ".", (X.passos || []).slice(0, 2).join(" ")];
if (L === "cx") _ = ["R73: diagonais " + j(X.cx.sec.b) + "x" + j(X.cx.sec.h) + " mm", "ligação " + X.cx.pior.lig.n + " Ø" + Math.round(X.cx.pior.lig.d * 1000) + " (Tab. 14), η " + k(X.eta, 2) + "."].concat(X.eta > 1 + 1e-9 ? ["NÃO ATENDE (R73z): grupo de parafusos", "não cabe no pilarete."] : []).concat(X.cx.ped && X.cx.ped.anc ? ["Ancoragem no pedestal η " + k(X.cx.ped.anc.eta, 2) + "."] : []);
if (L === "cx2") {
var $ = {}; X.cx.duplos.forEach(function (ta) { var ua = Math.max.apply(null, ta.diags.map(function (va) { return va.eta; })); $[ta.id] = Math.max($[ta.id] || 0, ua); });
var aa = Object.keys($).sort(function (ta, ua) { return $[ua] - $[ta] || (ta < ua ? -1 : 1); })[0], ba = ["cima", "baixo"].map(function (ta) { return X.cx.duplos.filter(function (ua) { return ua.id === aa && ua.nodo === ta; })[0]; }).filter(function (ta) { return !!ta; });
var ca = X.cx.sec.h * 1000, da = X.cx.sec.b * 1000, ea = 0, fa = [];
ba.forEach(function (ta) { ta.diags.forEach(function (ua) { ua.nums = []; ua.pk = ua.pos.map(function (va) { return { X: ua.e * (va.u * Math.cos(ua.ang * Math.PI / 180) - va.v * Math.sin(ua.ang * Math.PI / 180)) * 1000, Z: ua.sz * (va.u * Math.sin(ua.ang * Math.PI / 180) + va.v * Math.cos(ua.ang * Math.PI / 180)) * 1000 }; }); ua.pk.forEach(function (va) { ea++; ua.nums.push(ea); fa.push(ea + " = nó de " + ta.nodo + ", diagonal " + e.br(ua.ang, 1) + "° (" + ua.vao + "): X " + String(Math.round(va.X)) + " / Z " + String(Math.round(va.Z)) + " mm"); }); }); });
var ga = [aa + ": pilarete " + Math.round(V) + "x" + Math.round(V) + " mm; em cada nó chegam DUAS diagonais " + Math.round(da) + "x" + Math.round(ca) + " mm, uma em cada face (a de y- tracejada), com parafusos passantes: os dois grupos obedecem juntos à Tab. 14 e nenhum parafuso cai dentro da peça da outra face (folga 1,5d). Os ângulos são os REAIS de cada diagonal (topo de um pilarete à base do outro).", "Posições a partir de cada nó (X ao largo, Z ao longo da fibra, Z+ para cima): " + fa.join("; ") + "."];
var ha = function (ta) {
return function (ua, va) {
var wa = ta.nodo === "cima", xa = wa ? -460 : -230, ya = wa ? 230 : 460, za = d.vista(ua, va, { x0: -300, x1: 300, z0: xa, z1: ya }, [14, 16, 12, 14], [2.5, 5, 10]);
za.fundo(-V / 2, xa, V, ya - xa); za.ret(-V / 2, xa, V, ya - xa, "MAD-CORTE");
ta.diags.forEach(function (Ha, Ia) {
var Ja = Ha.ang * Math.PI / 180, Ka = Math.cos(Ja), La = Math.sin(Ja), Ma = Math.min(0, Math.min.apply(null, Ha.pos.map(function (Ua) { return Ua.u * 1000; })) - 7 * Ha.d * 1000), Na = Ma + 300, Oa = Ha.face > 0 ? "MAD-PRINCIPAL" : "MAD-OCULTA";
function Pa(Ua, Va) { return [Ha.e * (Ua * Ka - Va * La), Ha.sz * (Ua * La + Va * Ka)]; }
var Qa = Pa(Ma, -ca / 2), Ra = Pa(Ma, ca / 2), Sa = Pa(Na, ca / 2), Ta = Pa(Na, -ca / 2);
za.lin(Qa[0], Qa[1], Ra[0], Ra[1], Oa); za.lin(Ra[0], Ra[1], Sa[0], Sa[1], Oa); za.lin(Sa[0], Sa[1], Ta[0], Ta[1], Oa); za.lin(Ta[0], Ta[1], Qa[0], Qa[1], Oa);
Ha.pk.forEach(function (Ua) { za.pino(Ua.X, Ua.Z, Ha.d * 1000, true); });
});
za.eixoV(0, xa, ya); za.eixoH(-V / 2 - 30, V / 2 + 30, 0);
var Aa = []; ta.diags.forEach(function (Ha) { Ha.pk.forEach(function (Ia, Ja) { Aa.push({ X: Ia.X, Z: Ia.Z, n: Ha.nums[Ja] }); }); });
var Ba = [0], Ca = [0]; Aa.forEach(function (Ha) { Ba.push(Math.round(Ha.X)); Ca.push(Math.round(Ha.Z)); });
Ba.sort(function (Ha, Ia) { return Ha - Ia; }); Ca.sort(function (Ha, Ia) { return Ia - Ha; });
var Da = Ba.filter(function (Ha, Ia) { return Ba.indexOf(Ha) === Ia; }), Ea = Ca.filter(function (Ha, Ia) { return Ca.indexOf(Ha) === Ia; });
za.cadH(Da, wa ? -460 : -230, -12, Da.slice(1).map(function (Ha, Ia) { return String(Math.abs(Ha - Da[Ia])); }), { semExt: true });
za.cadV(Ea, -V / 2 - 12, -12, Ea.slice(1).map(function (Ha, Ia) { return String(Math.abs(Ea[Ia] - Ha)); }), { semExt: true });
var Fa = Aa.slice().sort(function (Ha, Ia) { return Ha.X - Ia.X || Ia.Z - Ha.Z; }), Ga = Fa.reduce(function (Ha, Ia) { return Ha + Ia.Z; }, 0) / Fa.length;
Fa.forEach(function (Ha, Ia) { za.bal(Ha.X, Ha.Z, Ia < Fa.length / 2 ? -34 : 34, Ha.Z >= Ga ? -16 : 16, Ha.n); });
return za;
};
};
return { cod: "LGD8", titulo: "PILARETE COM DOIS X (" + aa + ") - OS DOIS NÓS, COM AS DUAS DIAGONAIS EM CADA UM", layout: "G", tit42: true, vistas: ba.map(function (ta) { return { t: "NÓ DE " + ta.nodo.toUpperCase() + ": diagonais a " + ta.diags.map(function (ua) { return e.br(ua.ang, 1) + "°"; }).join(" e ") + " (a de y- tracejada)", fn: ha(ta) }; }), notas: ga };
}
var ia = { bv: "LGD1", vp: "LGD2", base: "LGD3", mf: "LGD4", ped: "LGD5", tv: "LGD6", cx: "LGD7" }[L], ja = { bv: "BARROTE x VIGA", vp: "VIGA x PILARETE", base: "BASE DO PILARETE", mf: "MÃO-FRANCESA DUPLA", ped: "APOIO EM U NO PEDESTAL", tv: "TRAVESSA BIAPOIADA DA 2ª MÃO-FRANCESA (ESTRIBO NA VIGA)", cx: "CONTRAVENTAMENTO EM X (DIAGONAIS, LIGAÇÃO E ANCORAGEM NO PEDESTAL)" }[L], ka = Y ? X.U : null, la = ka ? ka.dimMin_m * 1000 : 0, ma = ka ? ka.t * 1000 : 6;
function na(ta, ua) {
var va = d.vista(ta, ua, L === "cx" ? { x0: -300, x1: (X.cx ? X.cx.pior.dx * 1000 : 1500) + 300, z0: Math.min(0, X.cx && X.cx.pior.tipo === "x" ? (X.cx.pior.b.z0 - X.cx.pior.a.z0) * 1000 : 0) - 160, z1: Math.max(X.cx ? X.cx.pior.a.h * 1000 : 2000, X.cx && X.cx.pior.tipo === "x" ? (X.cx.pior.b.z1 - X.cx.pior.a.z0) * 1000 : 0) + 380 } : L === "tv" ? { x0: -V / 2 - 80, x1: 1000, z0: -(((X.travessa || {}).c2 || 0.8) * 1000 + 380), z1: U + 80 } : L === "mf" ? { x0: -V / 2 - 80, x1: 520, z0: -280, z1: 440 } : { x0: Y ? -la / 2 - 30 : -T / 2 - 60, x1: Y ? la / 2 + 30 : T / 2 + 60, z0: -U - (Y ? 400 : L === "base" ? 200 : 140), z1: S + 60 }, [12, 16, 10, 10], [5, 10, 20]);
if (L === "bv") { va.fundo(-T / 2, -U, T, U); va.mad(-T / 2, -U, T, U, { horiz: false }); va.fundo(-R / 2 - 120, 0, R + 240, S); va.mad(-R / 2 - 120, 0, R + 240, S, { horiz: true }); [-1, 1].forEach(function (rb) { va.lin(rb * 20, S * 0.8, rb * (20 + S * 0.8), -U * 0.45, "MAD-LIG"); }); va.ch(-R / 2, R / 2, S, 8, j(O.b), { semExt: true }); va.cv(S, 0, R / 2 + 120, 8, j(O.h), { semExt: true }); va.bal(0, S / 2, 30, 20, 1); va.bal(10, -U / 2, 40, 10, 2); }
else if (L === "vp") { va.fundo(-T / 2 - 40, -U, T + 80, U); va.mad(-T / 2 - 40, -U, T + 80, U, { horiz: true }); va.fundo(-V / 2, -U - 140, V, 140); va.ret(-V / 2, -U - 140, V, 140, "MAD-CORTE"); va.aco(-3, -U - 140, 6, 200); [0, 1].forEach(function (rb) { va.pino(0, -U + 40 - rb * 60, 12, true); }); va.ch(-V / 2, V / 2, -U - 140, -8, j(Q.d || Q.b), { semExt: true }); va.bal(0, -U / 2, 40, -10, 1); va.bal(0, -U - 70, 40, 10, 2); }
else if (L === "cx") {
var wa = X.cx.pior, xa = X.cx.sec, ya = wa.dx * 1000, za = wa.a.h * 1000, Aa = wa.b.h * 1000, Ba = (wa.a.b || 0.16) * 1000, Ca = (wa.b.b || 0.16) * 1000, Da = wa.ang * Math.PI / 180, Ea = wa.tipo === "x";
var Fa = Ea ? (wa.b.z0 - wa.a.z0) * 1000 : 0, Ga = Ea ? (wa.b.z1 - wa.a.z0) * 1000 : Aa, Ha = Math.max(za, Ea ? Ga : Aa), Ia = 350, Ja = (X.cx.base != null ? X.cx.base : 0.15) * 1000;
function diag7(rb, sb, tb, ub, vb) { var wb = xa.h * 1000 / 2 / Math.cos(vb * Math.PI / 180); va.lin(rb, sb + wb, tb, ub + wb, "MAD-PRINCIPAL"); va.lin(rb, sb - wb, tb, ub - wb, "MAD-PRINCIPAL"); va.lin(rb, sb, tb, ub, "MAD-LIG"); }
va.fundo(-T / 2 - 60, Ha, ya + T + 120, 240); va.mad(-T / 2 - 60, Ha, ya + T + 120, 240, { horiz: true });
va.fundo(-Ba / 2, 0, Ba, za); va.ret(-Ba / 2, 0, Ba, za, "MAD-CORTE");
if (wa.b.tipo === "pil") { va.fundo(ya - Ca / 2, Fa, Ca, Ea ? Ga - Fa : Aa); va.ret(ya - Ca / 2, Fa, Ca, Ea ? Ga - Fa : Aa, "MAD-CORTE"); } else { va.conc(ya - 280, 0, 560, Math.max(60, Aa)); va.aco(ya - 75, Math.max(60, Aa), 150, 8); }
var Ka = 150, La = Ka, Ma = 1, Na = wa.diags.filter(function (rb) { return rb.lig === wa.lig; })[0] || wa.diags[0];
if (Ea) {
var Oa = wa.diags[0], Pa = wa.diags[1] || wa.diags[0];
diag7(0, za - Ia, ya, Fa + Ja, Oa.ang); diag7(0, Ja, ya, Ga - Ia, Pa.ang);
var Qa = wa.tc != null ? wa.tc : 0.5, Ra = Qa * ya, Sa = (za - Ia) + Qa * ((Fa + Ja) - (za - Ia)), Ta = xa.h * 1000;
va.fundo(Ra - Ta / 2, Sa - Ta / 2, Ta, Ta); va.ret(Ra - Ta / 2, Sa - Ta / 2, Ta, Ta, "MAD-CORTE"); va.pino(Ra, Sa, 16, true);
La = Na.i === 0 ? za - Ia : Ja; Ma = Na.i === 0 ? -1 : 1;
} else diag7(0, Ka, ya, Math.max(60, Aa) + 8, wa.ang);
var Ua = wa.lig, Va = Math.cos(Da), Wa = Math.sin(Da), Xa = -Wa, Ya = Va;
if (Ua.pos && Ua.pos.length) Ua.pos.forEach(function (rb) { var sb = rb.u * 1000, tb = rb.v * 1000; va.pino(0 + sb * Va + tb * Xa, La + Ma * (sb * Wa + tb * Ya), Ua.d * 1000, true); });
else for (var Za = 0; Za < Ua.rows; Za++) for (var _a = 0; _a < Ua.nc; _a++) { var $a = Ua.a3 * 1000 + Za * Ua.a1 * 1000, ab = (_a - (Ua.nc - 1) / 2) * Ua.a2 * 1000; va.pino(0 + $a * Va + ab * Xa, La + Ma * ($a * Wa + ab * Ya), Ua.d * 1000, true); }
va.ch(0, ya, -40, -10, j(wa.dx), { semExt: true });
va.bal(0, Ha / 2, -60, 20, 1); va.bal(ya * 0.3, La + Ma * (ya * 0.3) * Math.tan(Da), 40, 30, 2);
}
else if (L === "tv") {
var bb = X.travessa, cb = bb.h * 1000, db = bb.c2 * 1000, eb = V / 2 + 25, fb = bb.estribo, gb = Math.SQRT2;
va.fundo(-T / 2, 0, T, U); va.mad(-T / 2, 0, T, U, { horiz: false }); va.ret(-T / 2, 0, T, U, "MAD-CORTE");
va.fundo(-V / 2, -db - cb - 120, V, db + cb + 120); va.ret(-V / 2, -db - cb - 120, V, db + cb + 120, "MAD-CORTE");
va.fundo(eb, -cb, 960 - eb, cb); va.mad(eb, -cb, 960 - eb, cb, { horiz: true });
va.aco(eb - 6, -cb - 6, 6, cb + 6 + U / 2); va.aco(eb - 6, -cb - 6, 70, 6); va.aco(T / 2, U / 2 - 6, eb - T / 2, 6);
for (var hb = 0; hb < fb.n; hb++) va.pino(0, U / 2 - 3 + (hb - (fb.n - 1) / 2) * 6 * fb.d * 1000, fb.d * 1000, true);
function PT(rb, sb) { return [(rb - sb) / gb, -cb / 2 - db + (rb + sb) / gb]; }
[[-60, -60, 1000, -60], [-60, 60, 1000, 60], [-60, -60, -60, 60], [1000, -60, 1000, 60]].forEach(function (rb) { var sb = PT(rb[0], rb[1]), tb = PT(rb[2], rb[3]); va.lin(sb[0], sb[1], tb[0], tb[1], "MAD-PRINCIPAL"); });
va.bal(eb + 4, -cb / 2, 40, 20, 1); va.bal(eb + 50, U / 2, 50, 20, 2); va.bal(PT(500, 0)[0], PT(500, 0)[1], 40, -10, 3);
}
else if (Y) {
var ib = -U - ma, jb = ib - 10, kb = jb, lb = kb - 330;
va.fundo(-T / 2, -U, T, U); va.mad(-T / 2, -U, T, U, { horiz: false }); va.ret(-T / 2, -U, T, U, "MAD-CORTE");
var mb = ka.bAcross_m * 1000; va.aco(-mb / 2, ib, mb, ma); va.aco(-(T / 2 + ma), ib, ma, 120 + ma); va.aco(T / 2, ib, ma, 120 + ma);
va.ret(-T / 2 - ma, jb, T + 2 * ma, 10, "MAD-LIG"); va.conc(-la / 2, lb, la, 330); [-1, 1].forEach(function (rb) { va.oc(rb * (mb / 2 - 33) - 6, lb + 20, 12, 320); }); va.pino(0, -U + 60, 12, true);
va.ch(-la / 2, la / 2, lb, -8, "min. " + j(ka.dimMin_m), { semExt: true }); va.bal(0, ib + ma / 2, 60, 0, 1); va.bal(0, -U + 60, 70, 20, 2); va.bal(0, lb + 170, 90, 10, 3); }
else if (L === "base") { va.conc(-T / 2 - 60, -U - 200, T + 120, 120); va.fundo(-V / 2, -U - 80, V, 80 + U); va.ret(-V / 2, -U - 80, V, 80 + U, "MAD-CORTE"); va.aco(-V / 2 - 20, -U - 100, V + 40, 20); [-1, 1].forEach(function (rb) { va.oc(rb * (V / 2 + 10) - 6, -U - 200, 12, 180); }); va.ch(-V / 2, V / 2, -U - 200, -6, j(Q.d || Q.b), { semExt: true }); va.bal(0, -U, 40, 0, 1); va.bal(V / 2 + 10, -U - 150, 40, 10, 2); }
else {
var nb = X.arranjo || { n: 2, pos: [], a1: 0.084, a2: 0.048, a3: 0.084, Lpeca: 0.9, sobraPilar: 0 }, ob = Math.SQRT2, pb = (nb.sobraPilar || 0) * 1000, qb = pb + 520;
function PM(rb, sb) { return [(rb - sb) / ob, (rb + sb) / ob]; }
va.fundo(-V / 2, -260, V, 700); va.ret(-V / 2, -260, V, 700, "MAD-CORTE");
[[-pb, -60, -pb, 60], [-pb, 60, qb, 60], [qb, 60, qb, -60], [qb, -60, -pb, -60]].forEach(function (rb) { var sb = PM(rb[0], rb[1]), tb = PM(rb[2], rb[3]); va.lin(sb[0], sb[1], tb[0], tb[1], "MAD-PRINCIPAL"); });
(nb.pos || []).forEach(function (rb) { var sb = PM(rb.u * 1000, rb.v * 1000); va.pino(sb[0], sb[1], nb.d ? nb.d * 1000 : 12, true); });
va.bal(PM(300, 0)[0], PM(300, 0)[1], 40, -10, 1); va.bal(0, -200, 60, 10, 2);
}
return va;
}
if (L === "cx") {
var oa = X.cx.ped || X.cx.pior, pa = X.cx.sec, qa = pa.h * 500; function mmt0(ta) { return String(Math.round(Math.abs(ta))); }
var ra = function (ta, ua) {
var va = d.vista(ta, ua, oa.anc ? { x0: -260, x1: 260, z0: -40, z1: 380 } : { x0: -qa - 70, x1: qa + 90, z0: -(((oa.lig && oa.lig.sobra) || 0) * 1000) - 70, z1: Math.max(380, (oa.lig && oa.lig.pos && oa.lig.pos.length ? Math.max.apply(null, oa.lig.pos.map(function (Ja) { return Ja.u * 1000; })) : 0) + 7 * ((oa.lig && oa.lig.d) || 0.012) * 1000 + 80) }, [12, 16, 10, 10], [5, 10, 20]);
if (oa.anc) {
var wa = oa.anc, xa = wa.chumbadores.d * 1000;
va.conc(-240, -40, 480, 40); va.aco(-75, 0, 150, 8); va.aco(-4, 8, 8, 160); [-1, 1].forEach(function (Ja) { va.oc(Ja * 50 - xa / 2, -36, xa, 36 + 8); });
for (var ya = 0; ya < wa.ligacao.rows; ya++) va.pino(0, 30 + ya * wa.ligacao.a1 * 1000, wa.ligacao.d * 1000, true);
va.ch(-75, 75, -10, -12, "150", { semExt: true }); va.cv(0, 168, 90, 8, "160", { semExt: true });
} else {
var za = oa.lig, Aa = za.pos || [], Ba = (za.sobra || 0) * 1000, Ca = Aa.length ? Math.max.apply(null, Aa.map(function (Ja) { return Ja.u * 1000; })) : za.a3 * 1000 + (za.rows - 1) * za.a1 * 1000, Da = pa.h * 1000, Ea = Math.max(340, Ca + 7 * za.d * 1000 + 40);
va.fundo(-Da / 2, -Ba, Da, Ba + Ea); va.mad(-Da / 2, -Ba, Da, Ba + Ea, { horiz: false }); va.eixoH(-Da / 2 - 30, Da / 2 + 30, 0);
if (Aa.length) Aa.forEach(function (Ja) { va.pino(Ja.v * 1000, Ja.u * 1000, za.d * 1000, true); });
else for (var Fa = 0; Fa < za.rows; Fa++) for (var Ga = 0; Ga < za.nc; Ga++) va.pino((Ga - (za.nc - 1) / 2) * za.a2 * 1000, za.a3 * 1000 + Fa * za.a1 * 1000, za.d * 1000, true);
var Ha = [0], Ia = [-Da / 2, Da / 2]; Aa.forEach(function (Ja) { if (Ha.indexOf(Math.round(Ja.u * 1000)) < 0) Ha.push(Math.round(Ja.u * 1000)); if (Ia.indexOf(Math.round(Ja.v * 1000)) < 0) Ia.push(Math.round(Ja.v * 1000)); });
Ha.sort(function (Ja, Ka) { return Ka - Ja; }); Ia.sort(function (Ja, Ka) { return Ja - Ka; });
va.cadH(Ia, -Ba, -14, Ia.slice(1).map(function (Ja, Ka) { return mmt0(Ja - Ia[Ka]); }), { semExt: true });
va.cadV(Ha, Da / 2 + 20, 14, Ha.slice(1).map(function (Ja, Ka) { return mmt0(Ha[Ka] - Ja); }), { semExt: true });
va.tx(-Da / 2 + 4, 6, "nó (u = 0)", null);
}
return va;
};
var sa = X.cx;
return { cod: ia, titulo: ja, layout: "G", vistas: [{ t: "VÃO CONTRAVENTADO (ELEVAÇÃO)", fn: na }, { t: sa.ped && sa.ped.anc ? "ANCORAGEM NO PEDESTAL (CORTE)" : "LIGAÇÃO DA DIAGONAL (PEÇA COTADA)", fn: ra }], notas: _ };
}
return { cod: ia, titulo: ja, layout: "G", vistas: [{ t: "VISTA", fn: na }], notas: _ };
}
function z(K) {
var L = K.D, M = K.geo.area, N = 6, O = (M.w - 4 - N) / 2, P = (M.h - 66 - N) / 2, Q = [];
var R = ["bv", "vp", "base", "mf", "ped", "tv", "cx"].filter(function (X) { return y(K, X); }), S = Math.max(2, Math.ceil(R.length / 2)); P = (M.h - 66 - N * (S - 1)) / S;
R.forEach(function (X, Y) { var Z = y(K, X); Q = Q.concat(d.celulaDet(K, M.x + 2 + (Y % 2) * (O + N), M.y + 2 + Math.floor(Y / 2) * (P + N), O, P, Z)); });
for (var T = 1; T < S; T++) { var U = M.y + 2 + T * (P + N) - N / 2; L.linha(M.x + 2, U, M.x + M.w - 2, U, "MAD-COTA"); } var V = M.x + 2 + O + N / 2; L.linha(V, M.y + 2, V, M.y + 2 + S * P + (S - 1) * N, "MAD-COTA");
var W = []; Q.sort(function (X, Y) { return X - Y; }).forEach(function (X) { if (W.indexOf(X) < 0) W.push(X); });
return { escala: W.length ? W.map(function (X) { return "1:" + X; }).join(" e ") : "1:10 e 1:20" };
}
function A(K) {
var L = K.D, M = K.geo.area, N = y(K, "cx2"); if (!N) { L.texto(M.x + 10, M.y + 20, "Nenhum pilarete recebe duas diagonais.", L.E.T.titulo); return { escala: "INDICADA" }; }
var O = d.celulaDet(K, M.x + 2, M.y + 2, M.w - 4, M.h - 6, N), P = []; O.sort(function (Q, R) { return Q - R; }).forEach(function (Q) { if (P.indexOf(Q) < 0) P.push(Q); });
return { escala: P.length ? P.map(function (Q) { return "1:" + String(Q).replace(".", ","); }).join(" e ") : "1:5" };
}
function B(K) {
var L = n(K), M = [], N = L.guardaCorpo && L.guardaCorpo.fixacao, O = [], P = (L.ligacoes && L.ligacoes.ligacoes) || {};
function Q(U) { var V = 0; K.d.fonteTodos.forEach(function (W) { if (W.id === U) V += W.qtd == null ? 1 : W.qtd; }); return V; }
var R = K.d.fonteTodos.filter(function (U) { return /^GC\d+$/.test(U.id); }).reduce(function (U, V) { return U + Math.ceil((V.comprimento_m || 0) / ((L.q && L.q.guardaCorpo.montante.passo) || 1.2)) + 1; }, 0);
if (N) {
if (N.lado !== "3d") M.push({ ferr: "Chapa de apoio inox AISI 316 " + Math.round(N.lado * 1000) + "x" + Math.round(N.lado * 1000) + "x8 mm (guarda-corpo, lado oposto da viga)", qtd: R, kg: R * N.lado * N.lado * 0.008 * 7900, lig: "D03" });
M.push({ ferr: "Parafuso passante inox A4-70 M12 com arruela e porca (2 por montante)", qtd: R * 2, kg: null, lig: "D03" });
M.push({ ferr: "Parafuso de rosca total WT-T 8,2x190 do bloqueio entre barrotes (" + N.bloqueio.n + " por bloqueio)", qtd: R * N.bloqueio.n, kg: null, lig: "D03" });
}
M.push({ ferr: "Apoio da viga do deck: chapa inox 316 em U (espessura do cálculo R60) + 2 parafusos passantes Ø12 + 2 chumbadores M12 + calço de neoprene", qtd: (Q("DS-APOIO") + Q("DI-APOIO")) || null, kg: null, lig: "LG12" });
Object.keys(P).forEach(function (U) {
if (/\/base$/.test(U) && P[U].n) { var V = (L.decks[U.split("/")[0]] || { pilaretes: [] }).pilaretes.length; M.push({ ferr: "Chumbador inox A4-70 M" + Math.round(P[U].d * 1000) + " com ancoragem química - base dos pilares do deck " + U.split("/")[0] + " (" + P[U].n + " por pilar)", qtd: P[U].n * V, kg: null, lig: "LGD3" }); }
if (/\/amarracao$/.test(U)) M.push({ ferr: "Parafuso/chumbador inox Ø" + Math.round(P[U].n ? 12 : 12) + " de amarração à edificação (deck " + U.split("/")[0] + ") + chapa de apoio " + P[U].chapaApoio_mm + " mm", qtd: P[U].n, kg: null, lig: "LGD5" });
});
Object.keys(L.decks || {}).forEach(function (U) {
var V = L.decks[U].contraventamento; if (!V) return; var W = P[U + "/cvDiagonal"], X = P[U + "/cvPilar"], Y = V.nDiag * 2;
if (V.tipo === "tirante") { M.push({ ferr: "Tirante inox A4-70 Ø" + Math.round(V.d * 1000) + " mm com esticador e olhais (" + V.nDiag + " tirantes, " + e.br(V.comprimentoTotal_m, 1) + " m)", qtd: V.nDiag, kg: V.comprimentoTotal_m * Math.PI * V.d * V.d / 4 * 7900, lig: "D07" }); }
else { M.push({ ferr: "Chapa interna de aço inox 316 t = 8 mm nas pontas das diagonais DY (fenda de 10 mm)", qtd: Y, kg: Y * 0.008 * Math.max(0.1, V.h - 0.05) * 0.60 * 7900, lig: "D07" }); if (W) M.push({ ferr: "Pino inox Ø" + Math.round(W.d * 1000) + " mm das pontas das diagonais DY (" + W.n + " por ponta)", qtd: Y * W.n, kg: null, lig: "D07" }); }
M.push({ ferr: "Chapa/olhal inox 316 t = 8 mm de ligação ao pilar roliço (contraventamento)", qtd: Y, kg: Y * 0.008 * 0.20 * 0.30 * 7900, lig: "D07" });
if (X) M.push({ ferr: "Parafuso passante inox Ø" + Math.round(X.d * 1000) + " mm da ligação ao pilar (" + X.n + " por ponta)", qtd: Y * X.n, kg: null, lig: "D07" });
});
var S = Q("DS-MF") || K.d.fonteTodos.filter(function (U) { return /-MF\d+$/.test(U.id); }).reduce(function (U, V) { return U + (V.qtd == null ? 1 : V.qtd); }, 0);
if (S) { var T = (p(K).map(function (U) { return n(K).decks[U].maoFrancesa; }).filter(function (U) { return U && U.parafusosPorPonta; })[0] || {}).parafusosPorPonta || 2; M.push({ ferr: "Mão-francesa MLC tratada 6x12 + " + (2 * T) + " parafusos Ø12 inox (" + T + " por ponta)", qtd: S, kg: null, lig: "LGD4" }); }
return M;
}
function C(K) {
var L = K.D, M = K.geo.area, N = L.E.T, O = n(K), P = M.y + 2, Q = (M.w - 8) * 0.52, R = M.x + 4 + Q + 6, S = M.x + M.w - 4 - R;
var T = e.tituloVista(L, M.x + 4, P, "TABELA DE PEÇAS DO DECK", "SEM ESCALA - volumes da fonte, sem perdas") + 2;
var U = K.d.marcas.tab, V = [{ t: "MARCA" }, { t: "QTD" }, { t: "CLASSE" }, { t: ["b x h", "(cm)"] }, { t: ["L", "(cm)"] }, { t: ["VOL.", "(m3)"] }], W = 0, X = 0;
var Y = U.map(function (ma) { W += ma.volTot; X += ma.qtd; return [{ t: ma.marca, attr: ' data-tab-marca="' + ma.marca + '"' }, { t: String(ma.qtd), attr: ' data-tab-qtd="' + ma.marca + "|" + ma.qtd + '"' }, ma.classe, ma.sec, String(ma.Lcm), { t: e.br(ma.volTot, 3), attr: ' data-tab-vol="' + ma.marca + "|" + Math.round(ma.volTot * 1e6) / 1e6 + '"' }]; });
Y.push({ total: [{ t: "TOTAL" }, { t: String(X), attr: ' data-tab-total-qtd="' + X + '"' }, "", "", "", { t: e.br(W, 3), attr: ' data-tab-total-vol="' + Math.round(W * 1e6) / 1e6 + '"' }] });
var Z = Math.max(3.4, Math.min(4.6, (M.h - 30) / (Y.length + 2))), _ = L.tabela(M.x + 4, P + T, V, Y, { fs: N.tabela * 0.9, hl: Z });
var $ = P + T + _.h + 6, aa = K.d.fonteTodos.filter(function (ma) { return !ma.secao && !/^(WT-|GC)/.test(ma.id); });
if (aa.length) { e.tituloVista(L, M.x + 4, $, "ITENS SEM GEOMETRIA (ÁREA/METRAGEM/UNIDADE)", null); L.tabela(M.x + 4, $ + 8, [{ t: "ID" }, { t: "DESCRIÇÃO", al: "E" }, { t: "QTD" }, { t: "UN." }], aa.map(function (ma) { return [ma.id, String(ma.descricao || "").slice(0, 60), { t: e.br(ma.qtd, 2), attr: ' data-sem-geo="' + ma.id + '"' }, ma.unidade || ""]; }), { fs: N.tabela * 0.95, hl: 3.8 }); }
var ba = B(K), ca = e.tituloVista(L, R, P, "TABELA DE FERRAGENS DO DECK", "SEM ESCALA - * kg estimado (volume x 7.900 kg/m3)") + 2;
var da = 0, ea = ba.map(function (ma, na) { da += ma.kg || 0; return [String(na + 1), { t: ma.ferr, al: "E" }, { t: ma.qtd == null ? "-" : e.br(ma.qtd, 0), attr: ' data-ferr-qtd="' + (na + 1) + "|" + ma.qtd + '"' }, ma.kg ? e.br(ma.kg, 1) + " *" : "-", ma.lig]; });
ea.push({ total: ["", { t: "TOTAL kg" }, "", { t: e.br(da, 1) }, ""] });
var fa = L.tabela(R, P + ca, [{ t: "ITEM" }, { t: "FERRAGEM", al: "E" }, { t: "QTD" }, { t: "kg" }, { t: "DETALHE" }], ea, { fs: N.tabela * 0.95, hl: 4.4 }), ga = P + ca + fa.h + 6;
var ha = e.tituloVista(L, R, ga, "REAÇÕES PARA A FUNDAÇÃO (valores de cálculo, ELU)", "N > 0 compressão; Nmin = só permanente (arrancamento); H e M na base") + 2;
var ia = h(O.reacoes).map(function (ma) { return [ma.id, ma.tipo, { t: e.br(ma.Nmax, 1), attr: ' data-reac="' + ma.id + "|" + Math.round(ma.Nmax * 100) / 100 + '"' }, e.br(ma.Nmin, 1), e.br(ma.Hd, 2), ma.engastado ? e.br(ma.Md, 1) : "-"]; });
var ja = L.tabela(R, ga + ha, [{ t: "PILAR" }, { t: "BASE", al: "E" }, { t: ["N máx", "(kN)"] }, { t: ["N mín", "(kN)"] }, { t: ["H", "(kN)"] }, { t: ["M", "(kN.m)"] }], ia, { fs: N.tabela * 0.95, hl: Math.max(3.4, Math.min(4.4, (M.h - ga - ha - 70) / (ia.length + 1))) }), ka = ga + ha + ja.h + 5;
var la = h(O.premissas).map(function (ma) { return { t: ma.texto + " [confirma: " + ma.quem + "]", attr: ' data-premissa="' + ma.cod + '"' }; });
la.unshift("Vento do cálculo da base NÃO inclui a ação do vento em sucção no deck (arrancamento): conferir com o projetista da fundação.");
e.tituloVista(L, R, ka, "PREMISSAS ADOTADAS - A CONFIRMAR PELO RT", null);
L.textos(R, ka + 8, la, N.nota * 0.9, { wmax: S });
return { escala: "SEM ESCALA" };
}
function D(K) {
K = K || {}; var L = K.tipo, M = L === "pedestais" ? "apoios em pedestais de concreto (fundação): horizontal resistida pelos pedestais" : L === "maos-francesas" ? "mãos-francesas nos pilaretes" : L === "base-engastada" ? "pilares engastados na base" : L === "amarracao" ? "amarração à edificação" : (L || "NÃO DEFINIDA");
return M + (K.contraventamento > 0 ? ", com contraventamento em X (folha D07)" : "");
}
function E(K) { var L = n(K), M = null; p(K).forEach(function (N) { var O = L.decks[N]; if (!M && O && O.contraventamento) M = { id: N, dv: O, cv: O.contraventamento }; }); return M; }
function F(K) {
var L = K.D, M = K.geo.area, N = E(K); if (!N) { L.texto(M.x + 10, M.y + 20, "O deck não tem contraventamento em X.", L.E.T.titulo); return { escala: "INDICADA" }; }
var O = N.id, P = N.dv, Q = N.cv, R = o(K, O), S = P.pilaretes[0] || {}, T = (R.pilarete.d || R.pilarete.b) * 1000, U = R.viga.h * 1000, V = R.viga.b * 1000, W = R.barrote.h * 1000, X = ((R.tabua && R.tabua.e) || 0.021) * 1000;
var Y = Math.round((S.h || 6) * 1000), Z = 400, _ = Y - 400, $ = Q.tipo === "tirante", aa = ($ ? Q.d : Q.b) * 1000, ba = ($ ? Q.d : Q.h) * 1000, ca = Q.gov, da = ca.ligDiag, ea = ca.ligPilar;
function fa(oa) { return Q.quadros.filter(function (pa) { return pa.dir === oa; })[0]; }
function ga(oa, pa, qa, ra, sa, ta, ua) {
if ($) { oa.lin(pa, qa, ra, sa, ua); return; }
var va = ra - pa, wa = sa - qa, xa = Math.sqrt(va * va + wa * wa), ya = -wa / xa * ta / 2, za = va / xa * ta / 2;
oa.lin(pa + ya, qa + za, ra + ya, sa + za, ua); oa.lin(pa - ya, qa - za, ra - ya, sa - za, ua); oa.lin(pa + ya, qa + za, pa - ya, qa - za, ua); oa.lin(ra + ya, sa + za, ra - ya, sa - za, ua);
}
function ha(oa) {
return function (pa, qa) {
var ra = fa(oa) || { vao: 3 }, sa = Math.round(ra.vao * 1000);
var ta = d.vista(pa, qa, { x0: -T / 2 - 1100, x1: sa + T / 2 + 700, z0: -520, z1: Y + U + W + X + 520 }, [16, 12, 10, 10], [50, 100, 200]);
ta.lin(-T / 2 - 600, 0, sa + T / 2 + 600, 0, "MAD-CONTEXTO");
[0, sa].forEach(function (ua) { ta.conc(ua - T / 2 - 200, -300, T + 400, 300); ta.fundo(ua - T / 2, 0, T, Y); ta.ret(ua - T / 2, 0, T, Y, "MAD-CORTE"); });
if (oa === "X") { ta.fundo(-T / 2 - 150, Y, sa + T + 300, U); ta.mad(-T / 2 - 150, Y, sa + T + 300, U, { horiz: true }); }
else [0, sa].forEach(function (ua) { ta.fundo(ua - V / 2, Y, V, U); ta.mad(ua - V / 2, Y, V, U, { horiz: false }); });
ta.fundo(-T / 2 - 300, Y + U, sa + T + 600, W + X); ta.ret(-T / 2 - 300, Y + U, sa + T + 600, W + X, "MAD-FINA");
ga(ta, 0, Z, sa, _, aa, "MAD-PRINCIPAL"); ga(ta, sa, Z, 0, _, aa, "MAD-PRINCIPAL");
ta.cadV([Y, _, Z, 0], -T / 2 - 250, -16, [j((Y - _) / 1000), j((_ - Z) / 1000), j(Z / 1000)], { semExt: true }); ta.cv(Y, 0, -T / 2 - 560, -16, j(Y / 1000), { semExt: true });
ta.ch(0, sa, 0, -8, j(sa / 1000), { semExt: true }); ta.niv(sa + T / 2 + 300, Y + U + W + X, "+" + k(P.alturaDeck, 2), 1); ta.niv(sa + T / 2 + 300, 0, "0,00", 1);
ta.bal(sa / 2, (Z + _) / 2 + 150, 120, 40, 1); ta.bal(sa, Y * 0.55, 50, 0, 2); ta.bal(oa === "X" ? sa / 3 : 0, Y + U / 2, oa === "X" ? 0 : -60, 40, 3); ta.bal(sa, _, 60, 40, 4); ta.bal(0, 0, 60, -20, 5);
return ta;
};
}
function ia(oa, pa) {
var qa = 1000, ra = Math.max(ba, 60), sa = d.vista(oa, pa, { x0: -150, x1: qa + 1000, z0: -120, z1: ra + 200 }, [14, 14, 10, 10], [5, 10, 20]);
if ($) {
sa.lin(0, ra / 2, 700, ra / 2, "MAD-PRINCIPAL"); sa.ret(250, ra / 2 - 25, 220, 50, "MAD-LIG"); sa.aco(700, 0, 8, ra + 40); sa.pino(704, ra / 2, 20, true); sa.bal(350, ra / 2 + 40, 20, 40, 1); sa.bal(704, ra + 40, 40, 20, 2);
sa.tx(0, -80, "esticador (terminal de aperto) + olhal; chapa 8 mm com " + ((ea && ea.n) || 0) + " parafusos passantes Ø" + Math.round(((ea && ea.d) || 0.012) * 1000) + " no pilar", K.D.E.T.nota * 0.9);
return sa;
}
var ta = (da && da.nc) || 2, ua = (da && da.nr) || 2, va = ((da && da.d) || 0.016) * 1000, wa = ((da && da.a1) || 0.1) * 1000, xa = ((da && da.a3) || 0.1) * 1000, ya = ((da && da.centroGrupo && da.centroGrupo.a) || 0) * 1000;
sa.fundo(0, 0, qa, ra); sa.mad(0, 0, qa, ra, { horiz: true }); sa.oc(0, 25, xa * 2 + (ua - 1) * wa + 40, ra - 50);
var za = [], Aa = ta === 1 ? [ra / 2] : [ra / 2 - ya, ra / 2 + ya], Ba;
for (Ba = 0; Ba < ua; Ba++) { za.push(xa + Ba * wa); Aa.forEach(function (Ea) { sa.pino(xa + Ba * wa, Ea, va, true); }); }
sa.ch(0, xa, ra, 6, j(xa / 1000), { semExt: true }); if (ua > 1) sa.cadH(za, ra, 18, za.slice(1).map(function (Ea, Fa) { return j((Ea - za[Fa]) / 1000); }), { semExt: true });
if (ta > 1) sa.cv(ra / 2 + ya, ra / 2 - ya, za[za.length - 1] + 120, 10, j(2 * ya / 1000), { semExt: true }); sa.cv(ra, 0, -60, -10, j(ra / 1000), { semExt: true });
sa.eixoV(za[0], -90, ra + 90); sa.tx(za[0] - 12, ra + 110, "A", K.D.E.T.nota * 1.1); sa.tx(za[0] - 12, -150, "A", K.D.E.T.nota * 1.1);
sa.bal(qa - 120, ra * 0.8, 30, 40, 1); sa.bal(xa, ra / 2, -40, -50, 2); sa.bal(za[Math.floor(ua / 2)], ra / 2, 40, -50, 3);
var Ca = qa + 350, Da = aa; sa.fundo(Ca, 0, Da, ra); sa.mad(Ca, 0, Da, ra, { horiz: false }); sa.aco(Ca + Da / 2 - 4, 25, 8, ra - 50); Aa.forEach(function (Ea) { sa.pino(Ca + Da / 2, Ea, va, true); });
sa.ch(Ca, Ca + Da, 0, -8, j(Da / 1000), { semExt: true }); sa.tx(Ca - 20, ra + 60, "CORTE AA", K.D.E.T.nota * 0.9);
return sa;
}
var ja = fa("X"), ka = fa("Y"), la = [];
function ma(oa) { return oa == null || !isFinite(oa) ? "sem solução" : k(oa, 2); }
la.push({ t: "1 - " + ($ ? "tirante inox Ø" + j(Q.d) + " mm com esticador (só tração, pré-tensionado)" : "diagonal de MLC " + j(Q.b) + "x" + j(Q.h) + " mm (só tração no modelo; a comprimida não é creditada)") + ": Fd máx. " + k(ca.Fd, 1) + " kN, η tração " + ma(ca.etaTracao) + ", rigidez K_br η " + ma(ca.etaK) + ". 2 - pilar roliço Ø" + j(R.pilarete.d) + ", engastado-apoiado, L0 = " + k(S.beta || 0, 2) + "·h = " + k(S.L0 || 0, 2) + " m, η " + ma(S.eta) + ". 3 - viga " + j(R.viga.b) + "x" + j(R.viga.h) + ". 4 - ligação da diagonal ao pilar: chapa de aço t = 8 mm + " + ((ea && ea.n) || 0) + " parafusos passantes Ø" + Math.round(((ea && ea.d) || 0.012) * 1000) + " mm, η " + ma(ea && ea.eta) + ". 5 - base: chumbadores da folha D05 (LGD3).", attr: ' data-d07="notas"', cor: Q.ok ? null : f });
la.push("Quadro X: vão " + (ja ? k(ja.vao, 2) : "-") + " m, Vd " + (ja ? k(ja.V, 1) : "-") + " kN, diagonal a " + (ja ? k(ja.theta, 0) : "-") + " gr. Quadro Y: vão " + (ka ? k(ka.vao, 2) : "-") + " m, Vd " + (ka ? k(ka.V, 1) : "-") + " kN, a " + (ka ? k(ka.theta, 0) : "-") + " gr. Binário vertical nos pilares: ± " + k(Q.Nov, 1) + " kN (arrancamento no pé do pilar do lado da diagonal tracionada).");
la.push("Ponta da diagonal: " + (da ? da.n + " pinos inox Ø" + j(da.d) + " em " + da.nc + " coluna(s) x " + da.nr + " linha(s), a1 = " + j(da.a1) + " mm, a3 = " + j(da.a3) + " mm, chapa interna de aço t = 8 mm em fenda de 10 mm; η " + ma(da.eta) + " (NBR 7190-1:2022, cap. 7)." : "tirante com olhal; ver a nota 4.") + " Pré-tensão dos tirantes/esticadores e acabamento inox A4: pelo fabricante; ρk do pilar roliço para a ligação adotado igual ao da MLC (a favor), a confirmar.");
var na = d.celulaDet(K, M.x + 2, M.y + 2, M.w - 4, M.h - 4, { cod: "D07", titulo: "DECK " + O + " - PÓRTICOS CONTRAVENTADOS EM X E LIGAÇÃO DA DIAGONAL", layout: "T", fracW: 0.30, frac: [0.38, 0.34], vistas: [{ t: "ELEVAÇÃO DO QUADRO Y (vão menor)", fn: ha("Y") }, { t: "ELEVAÇÃO DO QUADRO X (vão maior)", fn: ha("X") }, { t: $ ? "DETALHE DO TIRANTE" : "DETALHE DA PONTA DA DIAGONAL E CORTE AA", fn: ia }], notas: la });
return { escala: na.length ? na.filter(function (oa, pa) { return na.indexOf(oa) === pa; }).sort(function (oa, pa) { return oa - pa; }).map(function (oa) { return "1:" + oa; }).join(" e ") : "1:50 e 1:10" };
}
function G(K) {
var L = [], M = K.deck; if (!M) return ["Sem resultado do cálculo do deck (T7): o caderno do deck não pode ser emitido."];
if (M.semSolucao) L.push("O dimensionamento do deck não encontrou solução: NÃO EMITIDO para execução.");
if (M.ligacoes && M.ligacoes.ok === false) L.push("Ligação do deck que NÃO ATENDE: ver folhas D03 e D05.");
h(K.auditoria && K.auditoria.achados).forEach(function (N) { if (/^(DS-|DI-|ESC-|GC)/.test(N.peca || "") || /deck|guarda|escada|ligacao-deck/.test(N.regra)) L.push("Auditoria: " + String(N.mensagem || "").slice(0, 110)); });
return L;
}
function H(K, L) {
var M = G(K.res).map(function (Q) { return { t: Q, cor: f }; });
var N = (K.lista || []).slice();
var O = ["Cotas e seções de madeira em milímetros nos detalhes e em centímetros nas tabelas; níveis em metros. Não medir no desenho.",
"Deck calculado pela NBR 7190-1:2022 (classe de umidade 4, exposto), NBR 6120:2019 e NBR 14718:2019; memorial do T7 no pacote.",
"Tratamento NBR 16143 (autoclave) nas peças em contato com a umidade; proteção de topo em toda peça exposta; ferragem inox A4 em área externa/litorânea; madeira nunca em contato com o concreto.",
"Premissas adotadas (Qk da tábua, região do guarda-corpo, classes D40/D60 sem laudo, fu do parafuso e pressão do vento) estão listadas na folha D06 e dependem do RT.",
"VERMELHO = o que impede emitir (ligação que não atende, achado aberto da auditoria). Pontos a confirmar e valores adotados ficam em preto no quadro da folha D05.",
"Projeto executivo do deck - revisão " + L + "."];
var P = []; if (K.op && K.op.preliminar) P.push({ titulo: "PRELIMINAR — NÃO ATENDE", cor: f, itens: [{ t: "Estrutura que NÃO atende: documento PRELIMINAR, não serve para compra, fabricação nem execução.", cor: f }] }); if (M.length) P.push({ titulo: "NÃO EMITIR PARA EXECUÇÃO", cor: f, itens: M });
P.push({ titulo: "LISTA DE DESENHOS", itens: N }, { titulo: "NOTAS GERAIS", numerar: true, itens: O }, { titulo: "NORMAS", itens: ["NBR 7190-1:2022; NBR 7190:1997 Anexo A (desenho)", "NBR 6120:2019, 14718:2019, 8681:2003", "NBR 16143 (preservação)"] });
return P;
}
function I(K, L) {
L = L || {}; var M = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
var N = d.PR(); if (!N || !N.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!K || !K.deck || !K.fonte || !h(K.fonte.pecas).length) return { ok: false, folhas: [], avisos: ["Resultado sem o cálculo do deck (res.deck): não há pranchas do deck."] };
var O = e.estilo(L.padrao); Object.keys(d.PADRAO_ENG.base).forEach(function (fa) { var ga = O.camadas[d.PADRAO_ENG.base[fa]]; O.camadas[fa] = { mm: ga.mm, dash: ga.dash, cor: ga.cor }; });
var P = N.FORMATOS[L.formato] ? L.formato : "A1", Q = N.geometria(P, "paisagem", "RA"), R = d.txt(L.codigo).trim() || "EST-MAD-ENG", S = (d.txt(L.revisao).trim() || "R00").toUpperCase(), T = d.txt(L.data).trim() || d.hoje();
var U = { res: K, E: O, geo: Q, op: L, rev: S, avisos: M, classe: "", pc: [], cels: [] }; U.d = m(K); U.pend = U.d.pend;
var V = [["D01", "deck-planta", s, "PLANTA ESTRUTURAL DO DECK", "Planta estrutural do deck"], ["D02", "deck-cortes", u, "CORTES DO DECK", "Cortes transversal e longitudinal"], ["D03", "deck-guarda-corpo", w, "GUARDA-CORPO: CHAPA DE APOIO E BLOQUEIO", "Guarda-corpo: chapa de apoio e bloqueio"], ["D04", "deck-escada", x, "ESCADA", "Escada"], ["D05", "deck-ligacoes", z, "LIGAÇÕES DO DECK", "Ligações do deck"], ["D06", "deck-tabelas", C, "TABELAS DE PEÇAS E FERRAGENS, REAÇÕES PARA A FUNDAÇÃO", "Tabelas de peças e ferragens, reações para a fundação"]];
if (E(U)) V.push(["D07", "deck-porticos", F, "PÓRTICOS CONTRAVENTADOS EM X E LIGAÇÃO DA DIAGONAL", "Pórticos contraventados em X e ligação da diagonal"]);
if (p(U).some(function (fa) { var ga = r(U, fa + "/contraventamentoX"); return ga && ga.cx && ga.cx.duplos && ga.cx.duplos.length; })) V.push(["D0" + (V.length + 1), "deck-pilarete-dois-x", A, "PILARETE COM DOIS X: AS DUAS FACES E OS PARAFUSOS PASSANTES", "Pilarete com dois X: as duas faces e os parafusos passantes"]);
U.lista = V.map(function (fa) { return fa[0] + " - " + fa[4]; });
var W = [];
V.forEach(function (fa) {
var ga = new e.Desenho(O, L.depurar ? [] : null), ha = {}, ia = {}; Object.keys(U).forEach(function (ja) { ha[ja] = U[ja]; }); ha.D = ga; ha.rotulo = fa[0];
try { ia = fa[2](ha) || {}; } catch (ja) { M.push("Folha " + fa[0] + ": " + (ja && ja.message ? ja.message : String(ja)) + (ja && ja.stack ? " @ " + String(ja.stack).split("\n")[1] : "")); ga.texto(Q.area.x + 10, Q.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", O.T.titulo, { cor: f }); }
W.push({ def: fa, D: ga, escala: ia.escala || "INDICADA", rotulo: fa[0], titulo: fa[3] });
});
var X = W[4]; if (X) { var Y = {}; Object.keys(U).forEach(function (fa) { Y[fa] = U[fa]; }); Y.D = X.D; Y.rotulo = X.rotulo; if (U.pc.length) { var Z = Q.area; Y.pc.pos = { x: Z.x + 4, y: Z.y + Z.h - 56, w: Z.w - 8, yb: Z.y + Z.h - 1, rotulo: X.rotulo }; try { d.quadroPontos(Y); } catch (fa) { M.push("Quadro de pontos a confirmar: " + fa.message); } } }
var _ = L.empresa, $ = _ && typeof _ === "object" ? _ : null, aa = S.replace(/^R/i, "") || "00";
var ba = N.normalizar({ id: "madengdeckpranchas", nome: "Estrutura de madeira - DECK, escada e guarda-corpo - projeto executivo", formato: P, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: $ ? "" : d.txt(_), responsavel: d.txt(L.responsavel), registro: d.txt(L.registro), titulo: d.txt(L.tituloProfissional), obra: d.txt((L.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (L.obra || "")), proprietario: d.txt(L.proprietario), contratante: d.txt(L.contratante), local: d.txt(L.local), codigo: R, data: T, revisoes: [[aa, d.txt(L.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO DO DECK", T]] },
folhas: W.map(function (fa, ga) { return { id: fa.def[1], n: ga + 1, conteudo: fa.titulo, escala: fa.escala, numero: R + " " + S }; }) });
var ca = H(U, S), da = {}; Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (fa) { da[fa] = d.MP.PADRAO_MAD.camadas[fa]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (fa) { da[fa] = d.PADRAO_ENG.layers[fa]; });
var ea = W.map(function (fa, ga) {
var ha = fa.D, ia = ba.folhas[ga], ja = Q.papel.w, ka = Q.papel.h, la = Q.moldura, ma = new e.Desenho(O, null);
ma.ret(la.x, la.y, la.w, la.h, "MAD-MOLDURA"); if (!e.colunaNotas(ma, Q, ca) && ga === 0) M.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
var na = fa.rotulo + "/" + W.length; e.carimbo(ma, ba, ia, Q, $, L.logo || null, na);
var oa = R + "-" + fa.rotulo;
var pa = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(ja) + 'mm" height="' + e.n(ka) + 'mm" viewBox="0 0 ' + e.n(ja) + " " + e.n(ka) + '" font-family="' + e.FONTE + '" data-folha="' + fa.def[1] + '" data-numero="' + e.esc(oa) + '"><title>' + e.esc(oa + " - " + fa.titulo + " - " + S) + "</title>" + '<rect x="0" y="0" width="' + e.n(ja) + '" height="' + e.n(ka) + '" fill="#fff"/>' + '<g data-corpo="1">' + ha.svg() + "</g>" + ma.svg() + '<text x="' + e.n(ja / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc((L.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + d.FAIXA) + "</text></svg>";
var qa = { id: fa.def[1], rotulo: fa.rotulo, numero: oa, titulo: fa.titulo, formato: P, escala: fa.escala, svg: pa, rotuloCarimbo: na };
qa.dxf = { familia: "madeira", pr: ba, folha: ia, geo: Q, empresa: $, rotulo: na, logo: !!L.logo, padrao: L.padrao || null, camadas: da, tituloH: O.T.titulo, codigo: R };
if (L.depurar) qa.caixasTexto = ha.caixas; return qa;
});
ea.forEach(function (fa) { if (/NaN|undefined/.test(fa.svg)) M.push("Folha " + fa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: ea, avisos: M, tabela: U.d.marcas.tab, ferragens: B(U), reacoes: h(K.deck.reacoes), marcas: U.d.marcas.porId, desenhaveis: U.d.pcs, celulas: U.cels, pontos: U.pc, naoEmitir: G(K) };
}
var J = { gerar: I, contexto: m, ferragens: function (K) { return B({ res: K, d: m(K) }); }, naoEmitir: G };
a.MadEngDeck = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
