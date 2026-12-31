/*RA:2320173cbc928a3dc713f8364726204a:660c014e585f4e894f4d93c6893786bc*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("InfTanque", "./inftanque.js"); }
function g() { return b("InfTerraPranchas", "./infterrapranchas.js"); }
function h(C) { return Array.isArray(C) ? C : []; }
function i(C) { return C == null ? "" : String(C); }
function j(C) { return typeof C === "number" && isFinite(C); }
function k(C) { return j(C) ? String(Math.round(C * 1000) / 1000) : "NaN"; }
function l(C) { return i(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(C, D) { return C != null && j(Number(C)) ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "—"; }
function n(C) { return ("0" + C).slice(-2); }
function o() { var C = new Date(); return n(C.getDate()) + "/" + n(C.getMonth() + 1) + "/" + C.getFullYear(); }
var p = "#c00000", q = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000], r = [10, 20, 25, 50, 100, 200, 250, 500];
function s(C, D, E, F, G) { var H; for (H = 0; H < G.length; H++) if (C * 1000 / G[H] <= E && D * 1000 / G[H] <= F) return G[H]; return G[G.length - 1]; }
function t(C) {
var D = C.D, E = C.E, F = E.T, G = C.geo, H = C.d, I = H.res, J = I.g, K = G.area, L = e(), M = f();
D.texto(K.x + 4, K.y + 8, "PLANTA DO TANQUE ESCAVADO" + (i(H.nome) && !/TANQUE/i.test(i(H.nome)) ? " — " + i(H.nome).toUpperCase() : ""), F.titulo, { peso: 0.3 });
var N = K.x + 4, O = K.y + 16, P = K.w - 8, Q = K.h - 16 - 24, R = Infinity, S = -Infinity, T = Infinity, U = -Infinity;
var V = M.deslocar(J.Cout, Math.max(0, J.Zc - I.terreno.zmin) * J.me);
V.forEach(function (Ha) { R = Math.min(R, Ha[0]); S = Math.max(S, Ha[0]); T = Math.min(T, Ha[1]); U = Math.max(U, Ha[1]); });
var W = Math.max(S - R, U - T) * 0.08 + 2; R -= W; S += W; T -= W; U += W;
var X = Math.max(S - R, 1), Y = Math.max(U - T, 1), Z = s(X, Y, P - 50, Q - 30, q), _ = 1000 / Z, $ = N + (P - X * _) / 2, aa = O + (Q - Y * _) / 2;
function ba(Ha, Ia) { return [$ + (Ha - R) * _, aa + (Ia - T) * _]; }
var ca = [N, O, N + P, O + Q], da;
D.ret(N, O, P, Q, "MET-TABELA");
var ea = Math.max(0.25, Math.round((I.terreno.zmax - I.terreno.zmin) / 12 * 4) / 4 || 0.5), fa = function (Ha) { return (g() && g().recortar ? g().recortar(Ha, ca) : [Ha]); };
if (H.S && H.S.ok && L && L.curvas) {
var ga = D.sg ? D.sg.length : -1;
try { L.curvas(H.S, ea).forEach(function (Ha) { var Ia = Ha.pts.map(function (Ja) { return ba(Ja[0], Ja[1]); }); fa(Ia).forEach(function (Ja) { D.poli(Ja, Ha.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); } catch (Ha) { C.avisos.push("Curvas de nível do terreno não desenhadas: " + Ha.message); }
if (ga >= 0 && D.sg && D.sg.length >= ga) D.sg.length = ga;
}
function ha(Ha, Ia) { var Ja = Ha.map(function (Ka) { return ba(Ka[0], Ka[1]); }); D.poli(Ja, Ia, true); return Ja; }
ha(V, "MET-FINA");
ha(J.Cout, "MET-PRINCIPAL");
ha(J.C, "MET-PRINCIPAL");
ha(J.F, "MET-SECUNDARIO");
if (I.agua.poligonoNA && I.agua.poligonoNA.length > 2) ha(I.agua.poligonoNA, "MET-SECUNDARIO");
var ia = D.sg ? D.sg.length : -1;
var ja = M.curvasProjeto(I.pecas, ea);
ja.forEach(function (Ha) { var Ia = ba(Ha.a[0], Ha.a[1]), Ja = ba(Ha.b[0], Ha.b[1]); D.linha(Ia[0], Ia[1], Ja[0], Ja[1], "MET-SECUNDARIO"); });
if (ia >= 0 && D.sg && D.sg.length >= ia + ja.length) D.sg.length = ia;
var ka = J.u[0], la = J.u[1], ma = 0, na = 0; J.F.forEach(function (Ha) { ma += Ha[0]; na += Ha[1]; }); ma /= J.F.length; na /= J.F.length;
var oa = -Infinity, pa = J.F[0]; J.F.forEach(function (Ha) { var Ia = Ha[0] * ka + Ha[1] * la; if (Ia > oa) { oa = Ia; pa = Ha; } });
var qa = ba(pa[0], pa[1]); D.circ(qa[0], qa[1], 1.6, "MET-PRINCIPAL"); D.circ(qa[0], qa[1], 0.5, "MET-PRINCIPAL");
var ra = ba(ma - ka * 2, na - la * 2), sa = ba(ma + ka * 2, na + la * 2), ta = sa[0] - ra[0], ua = sa[1] - ra[1], va = Math.hypot(ta, ua) || 1; ta /= va; ua /= va;
var wa = Math.min(30, P * 0.08); ra = [ba(ma, na)[0] - ta * wa / 2, ba(ma, na)[1] - ua * wa / 2]; sa = [ra[0] + ta * wa, ra[1] + ua * wa];
D.linha(ra[0], ra[1], sa[0], sa[1], "MET-PRINCIPAL"); D.linha(sa[0], sa[1], sa[0] - (ta + ua * 0.5) * 2.4, sa[1] - (ua - ta * 0.5) * 2.4, "MET-PRINCIPAL"); D.linha(sa[0], sa[1], sa[0] - (ta - ua * 0.5) * 2.4, sa[1] - (ua + ta * 0.5) * 2.4, "MET-PRINCIPAL");
var xa = M.retasDeCorte(J), ya = [["A", xa.longitudinal], ["B", xa.transversal]];
ya.forEach(function (Ha) {
var Ia = ba(Ha[1][0][0], Ha[1][0][1]), Ja = ba(Ha[1][1][0], Ha[1][1][1]);
var Ka = fa([Ia, Ja]); Ka.forEach(function (La) { D.linha(La[0][0], La[0][1], La[La.length - 1][0], La[La.length - 1][1], "MET-PRINCIPAL"); });
[Ia, Ja].forEach(function (La) { if (La[0] > N + 4 && La[0] < N + P - 4 && La[1] > O + 4 && La[1] < O + Q - 4) { D.circ(La[0], La[1], 2.2, "MET-PRINCIPAL"); D.texto(La[0], La[1], Ha[0], F.nota * 0.9, { al: "C", meio: true }); } });
});
var za = [N + 1, O + 1, N + P - 1, O + Q - 1], Aa = [];
var Ba = ba(J.C[0][0], J.C[0][1]), Ca = ba(J.Cout[0][0], J.Cout[0][1]), Da = ba(J.F[0][0], J.F[0][1]);
Aa.push({ p: [qa[0] + 6, qa[1] - 6], t: "DRENO / MONGE · CF " + m(J.cotaFundo, 2) });
Aa.push({ p: [Ba[0] - 4, Ba[1] - 5], t: "CRISTA INTERNA · COTA " + m(J.Zc, 2) });
Aa.push({ p: [Ca[0] + 5, Ca[1] - 7], t: "CRISTA EXTERNA (LARG. " + m(J.crista, 2) + " m)" });
Aa.push({ p: [Da[0] + 4, Da[1] + 6], t: "BASE DO TALUDE INTERNO · CF " + m(J.fundoAlto, 2) });
Aa.push({ p: [u(ba, ma, na)[0], u(ba, ma, na)[1] + 6], t: "ESPELHO NO NA " + m(J.NA, 2) + " · " + m(I.agua.espelho, 0) + " M2" });
Aa.push({ p: [ba(V[0][0], V[0][1])[0] - 4, ba(V[0][0], V[0][1])[1] + 6], t: "PÉ DO DIQUE NO TERRENO MAIS BAIXO" });
Aa.forEach(function (Ha) { D.textoLivre(Ha.p, Ha.t, F.nota * 0.85, za, { passo: 0.6 }); });
var Ea = N + P - 14, Fa = O + 22; D.linha(Ea, Fa, Ea, Fa - 14, "MET-PRINCIPAL"); D.linha(Ea, Fa - 14, Ea - 2, Fa - 9, "MET-PRINCIPAL"); D.linha(Ea, Fa - 14, Ea + 2, Fa - 9, "MET-PRINCIPAL"); D.texto(Ea, Fa + 5, "N", F.nota, { al: "C" });
var Ga = O + Q + 6;
D.texto(N, Ga, "ESCALA 1:" + Z + " · COTAS EM METROS · CURVAS A CADA " + m(ea, 2) + " m · CINZA = TERRENO NATURAL · TRAÇO FINO = CURVAS DO PROJETO · SETA = CAIMENTO DO FUNDO PARA O DRENO (" + m(J.declFundo * 100, 2) + " %)", F.nota * 0.9, {});
D.texto(N, Ga + 7, "CÍRCULO DUPLO = DRENO · A-A E B-B = CORTES (FOLHA 2) · NA " + m(J.NA, 2) + " · BORDA LIVRE " + m(J.bordaLivre, 2) + " · TALUDE INTERNO " + m(J.mi, 2) + ":1 · TALUDE EXTERNO " + m(J.me, 2) + ":1 (H:V)", F.nota * 0.9, {});
return { escala: "1:" + Z };
}
function u(C, D, E) { return C(D, E); }
function v(C, D, E, F, G, H) {
var I = C.D, J = C.E, K = J.T, L = C.geo, M = L.area, N = C.d, O = N.res, P = O.g, Q = f(), R = Q.perfil(N.S, P, G, H, 400), S;
var T = R[R.length - 1].s, U = M.x + 36, V = M.w - 36 - 8, W = Infinity, X = -Infinity;
R.forEach(function (xa) { if (xa.terreno != null) { W = Math.min(W, xa.terreno, xa.projeto); X = Math.max(X, xa.terreno, xa.projeto); } });
W = Math.min(W, P.cotaFundo) - 0.5; X = Math.max(X, P.Zc) + 0.5;
var Y = s(T, 1, V, 1e9, q), Z = 1000 / Y, _ = E - 20, $ = r[r.length - 1];
for (S = 0; S < r.length; S++) if ((X - W) * 1000 / r[S] <= _ - 6) { $ = r[S]; break; }
var aa = 1000 / $, ba = D + 12, ca = U + Math.max(0, (V - T * Z) / 2);
function da(xa, ya) { return [ca + xa * Z, ba + _ - 3 - (ya - W) * aa]; }
I.texto(M.x + 4, D + 4, "CORTE " + F + "-" + F + (F === "A" ? " — AO LONGO DO FUNDO, ATÉ O DRENO" : " — TRANSVERSAL"), K.titulo, { peso: 0.3 });
I.ret(U, ba, V, _, "MET-TABELA");
var ea = Math.max(0.5, Math.ceil((X - W) / 8 * 2) / 2);
for (var fa = Math.ceil(W / ea) * ea; fa <= X; fa += ea) { var ga = da(0, fa); I.linha(U - 2, ga[1], U, ga[1], "MET-FINA"); I.texto(U - 3, ga[1], m(fa, 1), K.nota * 0.8, { al: "D", meio: true }); }
var ha = [], ia = [];
function ja() { if (ha.length > 1) I.poli(ha, "MET-CONTEXTO", false); if (ia.length > 1) I.poli(ia, "MET-PRINCIPAL", false); ha = []; ia = []; }
R.forEach(function (xa) { if (xa.terreno == null) { ja(); return; } ha.push(da(xa.s, xa.terreno)); ia.push(da(xa.s, xa.projeto)); }); ja();
var ka = da(0, P.NA), la = da(T, P.NA); I.linha(ka[0], ka[1], la[0], la[1], "MET-SECUNDARIO");
var ma = da(0, P.Zc), na = da(T, P.Zc); I.linha(ma[0], ma[1], na[0], na[1], "MET-FINA");
var oa = R.filter(function (xa) { return xa.cuba < P.NA - 1e-9 && xa.terreno != null; });
for (S = 0; S < oa.length; S += 6) { var pa = da(oa[S].s, P.NA), qa = da(oa[S].s, Math.max(oa[S].projeto, oa[S].cuba)); I.linha(pa[0], pa[1], qa[0], qa[1], "MET-HACHURA"); }
var ra = [U + 1, ba + 1, U + V - 1, ba + _ - 1];
var sa = R.filter(function (xa) { return xa.projeto != null && Math.abs(xa.projeto - P.Zc) < 1e-6; });
var ta = [{ p: [U + V * 0.5, da(0, P.NA)[1] - 4], t: "NA " + m(P.NA, 2) }, { p: [U + V * 0.5, da(0, P.Zc)[1] - 4], t: "CRISTA " + m(P.Zc, 2) + " · BORDA LIVRE " + m(P.bordaLivre, 2) + " M" }];
var ua = R.reduce(function (xa, ya) { return ya.cuba < xa.cuba ? ya : xa; }, R[0]);
ta.push({ p: [da(ua.s, 0)[0], da(0, ua.cuba)[1] + 8], t: "FUNDO " + m(ua.cuba, 2) });
var va = R.findIndex ? R.findIndex(function (xa) { return xa.cuba < P.NA - 1e-9; }) : -1;
if (va > 0) ta.push({ p: [da(R[va].s, 0)[0] - 18, da(0, (P.NA + P.cotaFundo) / 2)[1]], t: "TALUDE " + m(P.mi, 2) + ":1" });
if (sa.length) { var wa = sa[Math.floor(sa.length / 2)].s; ta.push({ p: [da(wa, 0)[0], da(0, P.Zc)[1] - 12], t: "CRISTA " + m(Math.max.apply(null, sa.map(function (xa) { return xa.s; })) - Math.min.apply(null, sa.map(function (xa) { return xa.s; })), 1) + " M MEDIDOS" }); }
ta.forEach(function (xa) { I.textoLivre(xa.p, xa.t, K.nota * 0.85, ra, { passo: 0.6 }); });
I.texto(U, ba + _ + 5, "ESCALA H 1:" + Y + " · V 1:" + $ + " (EXAGERO " + m(Y / $, 0) + "x) · LINHA GROSSA = PROJETO · LINHA FINA CINZA = TERRENO NATURAL · TRAÇO = NA · HACHURA = ÁGUA", K.nota * 0.85, {});
return "H 1:" + Y + " V 1:" + $;
}
function w(C) {
var D = f(), E = C.d.res.g, F = D.retasDeCorte(E), G = C.geo.area, H = (G.h - 8) / 2;
var I = v(C, G.y + 2, H, "A", F.longitudinal[0], F.longitudinal[1]);
var J = v(C, G.y + 2 + H + 4, H, "B", F.transversal[0], F.transversal[1]);
return { escala: I === J ? I : "A: " + I + " / B: " + J };
}
function x(C) {
var D = C.D, E = C.E, F = E.T, G = C.geo, H = G.area, I = H.y + 10, J = C.pagina;
D.texto(H.x + 4, I, "QUADROS DO TANQUE — " + J.titulo + (J.n > 1 ? " (" + J.i + "/" + J.n + ")" : ""), F.titulo, { peso: 0.3 }); I += 8;
D.tabela(H.x + 4, I, J.cols, J.linhas, { fs: F.nota * 0.85, fsc: F.nota * 0.85, hl: 4.8 });
return { escala: "—" };
}
function y(C) {
var D = C.res, E = [], F = 34, G = D.volumes, H = D.agua;
function I(N, O, P) { var Q = Math.max(1, Math.ceil(P.length / F)), R; for (R = 0; R < Q; R++) E.push({ titulo: N, cols: O, linhas: P.slice(R * F, (R + 1) * F), i: R + 1, n: Q }); }
I("CURVA COTA x ÁREA x VOLUME", [{ t: "COTA (m)", w: 40 }, { t: "PROFUNDIDADE NO DRENO (m)", w: 70 }, { t: "ÁREA DO ESPELHO (m2)", w: 70 }, { t: "VOLUME (m3)", w: 60 }], D.curva.map(function (N) { return [m(N.h, 3), m(N.h - D.g.cotaFundo, 2), m(N.A, 1), m(N.V, 1)]; }));
var J = [["ESCAVAÇÃO (CORTE" + (G.vegetalNoCorte > 0 ? " SEM A CAMADA VEGETAL" : "") + ")", "m3", m(G.escavacao != null ? G.escavacao : G.corte, 1)], ["ATERRO DO DIQUE", "m3", m(G.aterro, 1)], ["Fh", "", m(G.fh, 3)], ["SALDO (ESCAVAÇÃO - Fh x ATERRO)", "m3", m(G.saldo, 1)], ["SITUAÇÃO", "", G.situacao.toUpperCase()],
["ÁREA DE INTERVENÇÃO", "m2", m(G.areaIntervencao, 1)], ["ESPELHO NO NA", "m2", m(H.espelho, 1)], ["VOLUME NO NA", "m3", m(H.volume, 1)], ["VOLUME ATÉ A CRISTA", "m3", m(H.volumeAteCrista, 1)], ["PROFUNDIDADE MÁXIMA / MÉDIA", "m", m(H.profMax, 2) + " / " + m(H.profMedia, 2)]];
D.quantitativos.forEach(function (N) { J.push([N.descricao.toUpperCase(), N.un, m(N.qtd, 2)]); });
I("VOLUMES E QUANTITATIVOS", [{ t: "ITEM", w: 190 }, { t: "UN", w: 20 }, { t: "QUANTIDADE", w: 70 }], J);
var K = [];
if (C.encher && C.encher.ok && C.encher.enche !== false) K.push(["ENCHER", "Q " + m(C.encher.Q, 2) + " L/s", m(C.encher.horas, 1) + " h (" + m(C.encher.dias, 2) + " dias)" + (C.encher.perdasMmDia == null ? " — MÍNIMO, SEM PERDAS" : "")]);
else K.push(["ENCHER", "—", C.encher && (C.encher.aviso || C.encher.motivo) || "PENDENTE: informe a vazão de abastecimento"]);
var L = C.chuva; if (L && L.ok) { K.push(["CHUVA", m(L.chuvaMm, 1) + " mm em " + m(L.duracaoMin, 0) + " min", "BACIA " + m(L.bacia.areaHa * 1e4, 0) + " m2; ENTRA " + m(L.vindoDaBacia + L.chuvaDiretaNoEspelho, 1) + " m3; NÍVEL MÁX " + m(L.nivelMax, 2) + " m; " + (L.passaDaCrista ? "TRANSBORDA" : (L.passaDoExtravasor ? "PASSA DO EXTRAVASOR (" + m(L.extravasado, 1) + " m3)" : "NÃO PASSA DO EXTRAVASOR")) ]); } else K.push(["CHUVA", "—", L && L.motivo ? L.motivo.toUpperCase() : "PENDENTE"]);
var M = C.extravasor; if (M && M.ok) K.push(["EXTRAVASOR", "Q " + m(M.Q, 3) + " m3/s", (M.vertedorDimensionado ? "L MÍN " + m(M.vertedorDimensionado.L, 2) + " m p/ CARGA " + m(M.vertedorDimensionado.cargaMax, 2) + " m" : "") + (M.tubo ? "; TUBO DN " + m(M.tubo.diam * 1000, 0) + " mm" : "")]); else K.push(["EXTRAVASOR", "—", M && M.motivo ? M.motivo.toUpperCase() : "PENDENTE"]);
I("TESTES DE ÁGUA", [{ t: "TESTE", w: 50 }, { t: "DADO", w: 90 }, { t: "RESULTADO", w: 190 }], K);
return E;
}
function z(C, D) {
var E = [], F = C.res;
h(F.pendencias).concat(h(F.avisos), h(D.avisos)).forEach(function (G) { E.push({ t: G, cor: p }); });
if (!i(C.par && C.par.fonteCriterio).trim()) E.push({ t: "Fonte dos critérios (talude, crista, borda livre, declividade do fundo) não informada.", cor: p });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Cuba escavada com contorno convexo informado como base do talude interno; fundo plano inclinado para o dreno; taludes por planos (cantos em quina); dique de aterro onde o terreno fica abaixo da crista.",
"Superfície de projeto = min(B, max(T, D')); volumes de corte e aterro exatos sobre a triangulação do terreno (mesmo princípio da terraplenagem, INF-2). Compensação = corte - Fh x aterro.",
"Cotas em metros. NA = nível d'água operacional; borda livre = distância do NA à crista (Embrapa, 2015, p. 22).",
"Critérios (talude, crista, borda livre, declividade do fundo) são dados do projetista com a fonte no memorial; faixas da Embrapa (2013, Tabela 3, p. 124; 2015, p. 17) podem ser oferecidas, não são impostas.",
"Estabilidade dos taludes, percolação pelo dique e segurança de barragem NÃO verificadas.",
"Escalas declaradas em cada folha." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: E.length ? E : ["Sem pendências registradas."] }
];
}
function A(C, D) {
D = D || {};
var E = [], F = c(), G = d();
if (!F || !G || !G.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
if (!C || !C.res || !C.res.ok) return { ok: false, folhas: [], avisos: ["Sem resultado de cálculo do tanque: calcule antes de gerar as pranchas."] };
if (!C.S || !C.S.ok) return { ok: false, folhas: [], avisos: ["Sem superfície do terreno."] };
var H = "A1", I = G.geometria(H, "paisagem", "RA"), J = F.estilo(D.padrao), K = F.Desenho, L = y(C);
var M = [{ id: "planta", titulo: "PLANTA DO TANQUE ESCAVADO", fn: function (Y) { return t(Object.assign({}, Y, { avisos: E })); } }, { id: "cortes", titulo: "CORTES A-A E B-B", fn: function (Y) { return w(Object.assign({}, Y, { avisos: E })); } }];
L.forEach(function (Y, Z) { M.push({ id: "quadro" + (Z + 1), titulo: "QUADROS DO TANQUE", fn: function (_) { return x(Object.assign({}, _, { pagina: Y })); } }); });
var N = i(D.codigo).trim() || "TANQUE", O = (i(D.revisao).trim() || "R00").toUpperCase(), P = i(D.data).trim() || o(), Q = O.replace(/^R/i, "") || "00";
var R = D.empresa, S = R && typeof R === "object" ? R : null, T = M.length, U = [];
M.forEach(function (Y, Z) {
var _ = new K(J, null), $ = { D: _, E: J, geo: I, d: C, opcoes: D }, aa = {};
try { aa = Y.fn($) || {}; } catch (ba) { E.push("Folha " + n(Z + 1) + " (" + Y.titulo + "): " + (ba && ba.message ? ba.message : ba)); _.texto(I.area.x + 10, I.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ba && ba.message ? ba.message : ba), J.T.nota, {}); }
U.push({ def: Y, D: _, escala: aa.escala || "INDICADA", rotulo: n(Z + 1) });
});
var V = z(C, { avisos: E });
var W = G.normalizar({ id: "tanque", nome: "Tanque escavado", formato: H, orientacao: "paisagem", origem: "tanque",
carimbo: { modelo: "RA", empresa: S ? "" : i(R), responsavel: i(D.responsavel), registro: i(D.registro), titulo: i(D.tituloProfissional), obra: i(D.obra), proprietario: i(D.proprietario),
contratante: i(D.contratante), local: i(D.local), codigo: N, data: P, revisoes: [[Q, i(D.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO TANQUE ESCAVADO", P]] },
folhas: U.map(function (Y, Z) { return { id: Y.def.id, n: Z + 1, conteudo: Y.def.titulo, escala: Y.escala, numero: N + " " + O }; }) });
var X = [];
U.forEach(function (Y, Z) {
var _ = new K(J, null), $ = W.folhas[Z], aa = I.papel.w, ba = I.papel.h, ca = I.moldura;
_.ret(ca.x, ca.y, ca.w, ca.h, "MET-MOLDURA");
if (!F.colunaNotas(_, I, V) && Z === 0) E.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
F.carimbo(_, W, $, I, S, D.logo || null, Y.rotulo + "/" + n(T));
var da = N + "-TAN-" + Y.rotulo;
var ea = '<svg xmlns="http://www.w3.org/2000/svg" width="' + k(aa) + 'mm" height="' + k(ba) + 'mm" viewBox="0 0 ' + k(aa) + " " + k(ba) + '" font-family="' + F.FONTE + '" data-folha="' + Y.def.id + '" data-numero="' + l(da) + '">' +
"<title>" + l(da + " - " + Y.def.titulo + " - " + O) + "</title>" + '<rect x="0" y="0" width="' + k(aa) + '" height="' + k(ba) + '" fill="#fff"/>' + '<g data-corpo="1">' + Y.D.svg() + "</g>" + _.svg() + "</svg>";
X.push({ id: Y.def.id, rotulo: Y.rotulo, numero: da, titulo: Y.def.titulo, formato: H, escala: Y.escala, svg: ea, caixas: Y.D.tb.concat(_.tb), area: I.area });
});
X.forEach(function (Y) { if (/NaN|undefined/.test(Y.svg)) E.push("Folha " + Y.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: X, avisos: E };
}
var B = { VERSAO: 1, gerar: A };
a.InfTanquePranchas = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
