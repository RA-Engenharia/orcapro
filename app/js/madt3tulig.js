/*RA:19eb716e14cdf609224e796419b69b67:2760039a9abc735b5795a968dcd93825*/
(function (a) {
"use strict";
function b(G, H) { return a[G] || (typeof require === "function" ? require("./" + H) : null); }
var c = b("MadT3L", "madt3l.js"), d = c.T3, e = b("MadT3Calc", "madt3calc.js"), f = b("MadT3Lig", "madt3lig.js"), g = b("MadT3LLig", "madt3llig.js"), h = c._util, i = h.D, j = h.ext, k = h.norm, l = h.br, m = h.copia, n = h.rd;
var o = d.FOLGA, p = f.chapaUnica, q = f.pontaFrechalCabe, r = f.noChapa, s = f.noChapaM, t = f.pinosMom, u = f.chapaNBR8800;
function v(G) { return Array.isArray(G) ? G : []; }
function w(G) { return { p0: (G.eixo0 || G.p0).slice(), p1: (G.eixo1 || G.p1).slice() }; }
function x(G) {
var H = G.p, I = 0, J = 0;
function K(M) { var N = g.howeAngulos(M); I = Math.max(I, N.betaBS); J = Math.max(J, N.betaBI); }
var L = G.membros.filter(function (M) { return M.g === "DG" && M.tes === 0 && M.asa === "A"; });
if (L.length) K({ p: { b: H.b, bb: H.b, incl: H.incl }, info: {}, membros: L.map(function (M) { var N = {}; Object.keys(M).forEach(function (O) { N[O] = M[O]; }); N.asa = "A"; return N; }) });
v(H.legs).forEach(function (M) {
var N = G.membros.filter(function (O) { return O.g === "DG" && O.tes === 0 && O.asa === M.asa; }).map(function (O) { return { g: "DG", tes: 0, asa: "B", p0: [O.p0[0] - M.xl, O.p0[1], O.p0[2]], p1: [O.p1[0] - M.xl, O.p1[1], O.p1[2]] }; });
if (N.length) K({ p: { b: H.b, bb: M.w, incl: H.incl }, info: {}, membros: N });
});
return { betaBS: I, betaBI: J };
}
function y(G, H, I, J) {
var K = i().MT, L = G.info, M = G.p, N = M.a, O = M.b, P = v(M.legs);
var Q = { DG: H.DG, BS: H.BS, BI: H.BI, PD: H.PD }, R = { BS: H.MS, BI: H.MI, PD: H.MP, DG: H.MG };
function S(W, X, Y, Z, _, $) {
var aa = { p: { b: X, incl: M.incl }, info: { yT: Y, Hp: L.Hp, sc: L.sc }, membros: W };
W.forEach(function (ba) {
if (ba.g !== "DG") return; var ca = K.T2.howeAparar(ba, aa, _), da = ba.orig, ea = Z(ca.p0), fa = Z(ca.p1);
da.p0 = ea; da.p1 = fa; da.folga = ca.folga; da.bisel = { tipo: "howe", aparo: ca.aparo };
J.push({ peca: da.id, contra: $, folga_mm: Math.min(ca.folga.BS, ca.folga.BI, ca.folga.PD) * 1000 });
});
}
var T = {};
I.forEach(function (W) { if (W.tes == null || !W.asa) return; var X = W.asa + "|" + W.tes; (T[X] = T[X] || []).push(W); });
Object.keys(T).forEach(function (W) {
var X = T[W], Y = X[0].asa, Z = P.filter(function (da) { return da.asa === Y; })[0], _, $, aa, ba;
if (!Z) { $ = O; aa = L.yT; ba = function (da) { return da; }; _ = X.map(function (da) { return { id: da.id, g: da.g, tes: da.tes, agua: da.agua, p0: da.p0.slice(), p1: da.p1.slice(), orig: da }; }); }
else {
var ca = X[0].p0[1]; $ = Z.w; aa = function (da) { return L.yTs(da, Z.w); }; ba = function (da) { return [da[1] + Z.xl, ca, da[2]]; };
_ = X.map(function (da) { return { id: da.id, g: da.g, tes: da.tes, agua: da.agua, p0: [da.p0[1], da.p0[0] - Z.xl, da.p0[2]], p1: [da.p1[1], da.p1[0] - Z.xl, da.p1[2]], orig: da }; });
}
S(_, $, aa, ba, Q, "BS/BI/PD");
});
var U = { MS: "BS", MI: "BI", MP: "PD", MG: "DG" };
var V = [{ ag: "E", Pm: function (W) { return [N - W, O / 2]; }, dist: function (W) { return N - W[0]; }, span: O, yT: L.yT, sel: function (W) { return W.agua === "E"; } },
{ ag: "W", Pm: function (W) { return [W, O / 2]; }, dist: function (W) { return W[0]; }, span: O, yT: L.yT, sel: function (W) { return W.agua === "W"; } }];
P.forEach(function (W) { V.push({ ag: "N" + W.j, Pm: function (X) { return [W.xc, W.c - X]; }, dist: function (X) { return W.c - X[1]; }, span: W.w, yT: function (X) { return L.yTs(X, W.w); }, sel: function (X) { return X.agua === "N" && Math.abs(X.p0[0] - W.xc) < 1e-6 && Math.abs(X.p1[0] - W.xc) < 1e-6; } }); });
V.forEach(function (W) {
var X = []; I.forEach(function (Y) { if (!U[Y.g] || !W.sel(Y)) return; X.push({ id: Y.id, g: U[Y.g], tes: 0, agua: "F", p0: [0, W.dist(Y.p0), Y.p0[2]], p1: [0, W.dist(Y.p1), Y.p1[2]], orig: Y }); });
if (X.length) S(X, W.span, W.yT, function (Y) { var Z = W.Pm(Y[1]); return [Z[0], Z[1], Y[2]]; }, R, "MS/MI/MP");
});
}
function z(G, H) {
var I = G.info.tesouraTipo === "howe" && H.DG && H.BS && H.BI && H.PD;
if (!I) { var J = g.aparar(G, H); J.tipologia = "T3TU"; return J; }
var K = G.membros.map(function (R) { var S = {}; Object.keys(R).forEach(function (T) { S[T] = R[T]; }); S.eixo0 = R.p0.slice(); S.eixo1 = R.p1.slice(); return S; }), L = [];
y(G, H, K, L);
var M = { p: G.p, info: j({}, G.info, { tesouraTipo: "pratt" }), membros: K }, N = g.aparar(M, H), O = {};
K.forEach(function (R) { O[R.id] = R; });
N.membros.forEach(function (R) { var S = O[R.id]; if (S && S.bisel && S.bisel.tipo === "howe") { R.eixo0 = S.eixo0.slice(); R.eixo1 = S.eixo1.slice(); R.bisel = S.bisel; R.folga = S.folga; } });
var P = L.concat(N.folgas), Q = Infinity; P.forEach(function (R) { if (R.folga_mm < Q) Q = R.folga_mm; });
return { membros: N.membros, folgas: P, resumo: { n: P.length, minimo_mm: Q, ok: P.length > 0 && Q >= o * 1000 - 0.5 }, tipologia: "T3TU" };
}
function A(G, H, I) {
var J = I.info, K = I.p, L = {}, M = null, N = -1;
function O(P, Q) { var R = g.ventoLocal(G, H, { p: K, info: { incl: J.incl, sc: J.sc, dz: J.dz, beiral: J.beiral, b: Q, bb: Q } }); L[P] = R; if (R.V_terca > N + 1e-12) { N = R.V_terca; M = R; } }
O("A", K.b); v(K.legs).forEach(function (P) { O(P.asa, P.w); });
return j({}, M, { asas: L });
}
function B(G, H, I, J, K) {
var L = i(), M = L.ML, N = L.MM, O = N.classe2022(G.classe), P = {}, Q = e.perfilFn(G), R = G.params;
Object.keys(I.reacoes).forEach(function (rb) { var sb = I.reacoes[rb], tb = "P", ub = P[tb] || (P[tb] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, NminEq: 1e9, HmaxEq: 0 }); ub.Nmax = Math.max(ub.Nmax, sb.Nmax); ub.Nmin = Math.min(ub.Nmin, sb.Nmin); ub.Hmax = Math.max(ub.Hmax, sb.Hmax); ub.NminEq = Math.min(ub.NminEq, sb.NminEq); ub.HmaxEq = Math.max(ub.HmaxEq, sb.HmaxEq); });
var S = { kmod: I.kmodRef, kmod1: I.kmod1Ref, kmod2: I.kmod2Ref, rhok: O.rhok, k90Tipo: O.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, T = M.cfg(S), U = Math.abs(R.peDireito), V = { P: Math.max(H.P.b * H.P.h * U * G.pesoMLC, H.PO.b * H.PO.h * U * G.pesoMLC) };
var W = R.tesoura.tipo === "howe" ? x(J) : null, X = m(I.esf);
["BS", "BI", "PD", "DG", "T"].forEach(function (rb) { if (!X[rb]) X[rb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }; });
var Y = M.pacoteT2({ howe: W, sistema: "tesoura", pesoPilar: V, secoes: H, cfg: S, esf: X, reacoes: P, incl: R.incl, contrav: I.contrav || null, f90Perp: I.f90Perp || null, mat: { fc90k: O.fc90k, fc0k: O.fc0k, kmod90: Q("longa").kmod } });
Y.tipologia = "T3TU";
function Z(rb, sb) { return rb && rb[sb + "Eq"] != null ? rb[sb + "Eq"] : (rb && rb[sb]) || 0; }
var _ = I.espigao, $ = R.incl, aa = M.PARAFUSOS["WT-T-8,2"], ba = M.roscaRaxd({ Rk_ref: aa.RaxK_cruzado150, lefRef: aa.lefRef, lefA: aa.lefRef * 0.8, lefB: aa.lefRef * 0.8, kmod: T.kmod }).Rd;
var ca = Math.max(0.05, _.apice.S || 0), da = Math.max(0.05, _.apice.SEq || 0);
Y.ligacoes.espigaoCumeeira = r(M, T, "espigão × cumeeira (ponta)", Math.max(0.05, _.apice.N), Math.max(0.05, _.apice.NEq), ca, da, H.E, { descricao: "Espigão na ponta da cumeeira: chapa interna de aço t = 8 mm em fenda + pinos inox no espigão; a ponta é cortada em bisel com folga ≥ 10 mm das faces de cumeeira, banzos e meia-tesoura (carga SÓ por chapa e pinos); a chapa se prende à cumeeira/tesoura por pinos no grupo do nó." });
var ea = A(G, I, J);
Y.ventoLocal = ea;
var fa = H.FR.h / 2, ga = $ / Math.SQRT2, ha = 1 / Math.sqrt(1 + ga * ga);
var ia = Math.max(0.05, _.heel.S || 0, ea.V_sela * ha), ja = Math.max(0.05, _.heel.SEq || 0, ea.V_sela * ha), ka = Math.max(0.05, _.heel.N), la = Math.max(0.05, _.heel.NEq), ma = I.excent ? I.excent.dFR + I.excent.evE : fa;
Y.ligacoes.espigaoCanto = r(M, T, "espigão × canto (assentado no cruzamento dos frechais)", ka, la, ia, ja, H.E, { descricao: "Espigão no canto: assentado no cruzamento dos frechais (bico de pássaro raso, sem sela-calço) + chapa única interna (t = 8 mm) e pinos inox no espigão; resiste ao empuxo (componente horizontal da compressão do espigão) e ao arrancamento do vento (inclusive a faixa de aresta, cpe local −1,2). O MOMENTO da excentricidade e_v entra na chapa única (ver chapaUnicaCanto), não no grupo de pinos.", momentoSela: { delta_m: ma, M_d_kNm: 0, M_eq_kNm: 0, nota: "momento H·e_v verificado na chapa única" } });
Y.ligacoes.espigaoCanto.arrancamento_kN = Math.max(_.heel.V, ea.V_sela); Y.ligacoes.espigaoCanto.empuxo_kN = _.heel.H; Y.ligacoes.espigaoCanto.arrancamento_local_kN = ea.V_sela;
Y.ligacoes.espigaoCanto.passos = ["Excentricidade do arranjo de carpinteiro: o espigão assenta no cruzamento dos frechais; e_v = dFR + evE = " + l(ma * 100, 1) + " cm entre o eixo do espigão e o do frechal. O momento H·e_v NÃO vai ao grupo de pinos do espigão (que leva N = " + l(ka) + " kN e S): é verificado na chapa única sela + cinta (ligação chapaUnicaCanto).", "Vento local de aresta (cpe = −1,2, faixa de " + l(ea.wf, 2) + " m ao longo do espigão; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT): arrancamento líquido na sela V = " + l(ea.V_sela) + " kN, somado ao cortante transversal do grupo (V·cos α = " + l(ea.V_sela * ha) + " kN)."].concat(Y.ligacoes.espigaoCanto.passos);
var na = I.cinta.fim || { N: I.cinta.N, NEq: I.cinta.NEq, S: 0, SEq: 0 }, oa = Math.max(0.05, na.N), pa = Math.max(0.05, na.NEq), qa = Math.max(0.05, na.S), ra = Math.max(0.05, na.SEq);
Y.ligacoes.cintaCanto = s(M, T, "cinta do canto (frechal × frechal)", oa, pa, qa, ra, 0, H.FR, { descricao: "Cinta de aço no canto do anel: os dois frechais param a ≥ 10 mm do espigão; a tração do anel (empuxo horizontal dos espigões e das tesouras) passa pela cinta (chapa interna t = 8 mm + pinos inox nos dois frechais). Chapa verificada pela seção bruta, LÍQUIDA (fu/γa2, γa2 = 1,35) e pelo esmagamento dos furos (NBR 8800)." });
Y.ligacoes.cintaCanto.passos = ["O empuxo horizontal do espigão no canto (" + l(_.heel.H) + " kN, componente horizontal da força de extremidade) é resolvido pela tração do ANEL do frechal. A cinta transmite a força de EXTREMIDADE do frechal no canto: N,fim = " + l(oa) + " kN (máximo ELU entre as 4 pontas de canto, análise 3D; o máximo ao longo do frechal é " + l(I.cinta.N) + " kN) e cortante de ponta " + l(qa) + " kN."].concat(Y.ligacoes.cintaCanto.passos);
Y.ligacoes.cintaCanto.N_fim_kN = oa; Y.ligacoes.cintaCanto.N_max_barra_kN = I.cinta.N;
var sa = I.torcaoFR || e.torcaoFR(H, _, I.cinta, i().MD.perfilEResist(G.classe, Q("curta")).f.fvd);
Y.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal no canto: o empuxo horizontal do espigão atua na sela (no topo do frechal), a δ = " + l(sa.delta * 100, 0) + " cm do eixo; a componente perpendicular ao eixo de cada frechal gira a ponta.", T_kNm: sa.T, tau_T_MPa: sa.tau_T, tau_V_MPa: sa.tau_V, fvd_MPa: sa.fvd, alfa: sa.alfa, eta: sa.eta, ok: sa.ok,
passos: ["Torção na ponta do frechal: T = (H/√2)·δ = (" + l(sa.H) + "/√2) × " + l(sa.delta, 3) + " = " + l(sa.T, 3) + " kN·m; τT = T/(α·a·c²) = " + l(sa.T, 3) + "/(" + l(sa.alfa, 3) + " × " + l(sa.a, 3) + " × " + l(sa.c, 3) + "²) = " + l(sa.tau_T, 3) + " MPa (α = 1/(3 + 1,8·c/a)); τV = 1,5·V/(b·h) = " + l(sa.tau_V, 3) + " MPa; (τV + τT)/fv,d = (" + l(sa.tau_V, 3) + " + " + l(sa.tau_T, 3) + ")/" + l(sa.fvd, 3) + " → η = " + l(sa.eta, 3) + " (NBR 7190-1:2022, cisalhamento por torção; soma linear, a favor; a seção do frechal cresce no laço se reprovar)."] };
Y.detalheSela = I.detalheSela || "chapa";
if (Y.detalheSela === "chapa") {
var ta = Y.ligacoes.torcaoFrechal;
Y.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal: NÃO se aplica ao detalhe padrão (sela + cinta numa chapa única, madeira sem torção); o valor abaixo é a referência do detalhe alternativo (sela só sobre o frechal).", referencia: { T_kNm: ta.T_kNm, tau_T_MPa: ta.tau_T_MPa, eta: ta.eta }, eta: 0, ok: true, passos: ["Detalhe padrão: sela + cinta em chapa única — torção do frechal não considerada (referência do detalhe alternativo: η = " + l(ta.eta, 3) + ")."] };
var ua = Math.max(_.heel.HEq || 0, _.heel.H || 0), va = null, wa; [0.008, 0.010, 0.012, 0.016, 0.020].some(function (rb) { wa = rb; va = p(T, ua, Math.max(0.05, I.cinta.fim.N), ma, Math.max(0.03, H.FR.h - 0.05), rb, Y.ligacoes.cintaCanto.pinos); return va.ok; });
Y.ligacoes.chapaUnicaCanto = j({ descricao: "Chapa única sela + cinta (t = " + va.t_mm + " mm, fenda de " + va.fenda_mm + " mm): entra em fenda no espigão e nos dois frechais; pinos da cinta no eixo do frechal; verificada por M = H·e_v no plano, seção bruta, líquida e cortante (NBR 8800)." }, va);
["espigaoCanto", "cintaCanto"].forEach(function (rb) { if (Y.ligacoes[rb] && Y.ligacoes[rb].descricao) Y.ligacoes[rb].descricao = Y.ligacoes[rb].descricao.replace(/t = 8 mm/g, "t = " + va.t_mm + " mm"); });
var xa = K && K.membros ? K.membros : [], ya = null, za = 0;
J.membros.filter(function (rb) { return rb.g === "FR"; }).forEach(function (rb) {
var sb = xa.filter(function (xb) { return xb.id === rb.id; })[0], tb = sb && sb.bisel && sb.bisel.aparo, ub = w(rb), vb = k(ub.p0, ub.p1);
if (!tb) return; var wb = q(vb, Math.max(tb[0] || 0, tb[1] || 0), Y.ligacoes.cintaCanto.pinos, Y.ligacoes.espigaoCanto.pinos); za++; wb.frechal = rb.id; if (!ya || wb.eta > ya.eta) ya = wb;
});
if (ya) Y.ligacoes.pontaFrechalCabe = j({ descricao: "Os grupos de pinos da sela e da cinta cabem na ponta do frechal (pior dos " + za + " frechais com aparo: " + ya.frechal + ")." }, ya);
}
(function () {
var rb = I.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }, sb = Math.max(0.05, rb.V, ea.V_terca), tb = Math.max(0.05, rb.VEq, ea.V_terca);
Y.ligacoes.emendaTerca = r(M, T, "emenda passante da terça no banzo (chapa em fenda; só força axial)", Math.max(0.05, rb.Nt, rb.Nc), Math.max(0.05, rb.NtEq, rb.NcEq), sb, tb, H.T, { descricao: "Terça BIAPOIADA entre tesouras, interrompida em cada tesoura e encostada nas faces do banzo (estribo); a emenda passante (chapa interna em fenda que atravessa o banzo, com pinos inox nos dois trechos) transmite SÓ a força axial (tirante do arco do espigão); não é emenda rígida (não transmite momento). V do estribo = máx(V da envolvente, V_terca do vento local) = " + l(sb) + " kN." });
var ub = H.BS, vb = Math.max(ub.b, ub.h), wb = Math.min(ub.b, ub.h), xb = 1 / (3 + 1.8 * wb / vb), yb = sb, zb = yb * ub.b / 2, Ab = i().MD.perfilEResist(G.classe, Q("curta")).f.fvd, Bb = zb / (xb * vb * wb * wb) / 1e3, Cb = 1.5 * Math.max(0.05, (I.esf.BS && (I.esf.BS.VEq || I.esf.BS.V)) || 0) / (ub.b * ub.h) / 1e3, Db = (Cb + Bb) / Ab;
Y.ligacoes.torcaoResidualBanzo = { descricao: "Torção residual do banzo superior pela diferença das reações das terças dos dois lados (ΔR × b_BS/2).", dR_kN: yb, T_kNm: zb, tau_T_MPa: Bb, tau_V_MPa: Cb, fvd_MPa: Ab, eta: Db, ok: Db <= 1 + 1e-9, passos: ["T = ΔR·b_BS/2 = " + l(yb) + " × " + l(ub.b / 2, 3) + " = " + l(zb, 3) + " kN·m; τT = T/(α·a·c²) = " + l(Bb, 3) + " MPa; τV = " + l(Cb, 3) + " MPa; (τV + τT)/fv,d = " + l(Db, 3) + "."] };
})();
var Aa = I.meia, Ba = Math.max(0.05, Aa.V || 0), Ca = Math.max(0.05, Aa.VEq || 0);
Y.ligacoes.meiaTesoura = r(M, T, "meia-tesoura × tesoura de extremidade (cume)", Math.max(0.05, Aa.N), Math.max(0.05, Aa.NEq), Ba, Ca, H.MS, { descricao: "Banzo superior da meia-tesoura na tesoura de extremidade: chapa interna 8 mm + pinos; a ponta da MS fica a ≥ 10 mm das faces dos banzos da tesoura (bisel) e a carga passa só por chapa e pinos." });
var Da = I.pontaMI || { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, Ea = 0.008;
var Fa = s(M, T, "ponta da MI (grupo na MI, axial)", Math.max(0.05, Da.N), Math.max(0.05, Da.NEq), Math.max(0.05, Da.S), Math.max(0.05, Da.SEq), 0, H.MI, {});
var Ga = t(M, T, "ponta da MI no BI (força ⊥ às fibras: MI ⊕ montante)", 0, Math.max(0.05, Da.REq), 0, H.BI.b, H.BI.h, Ea), Ha = u(T, Ga, Ea, Math.max(0.03, H.BI.h - 0.05), Math.max(0.05, Da.R), Math.max(0.05, Da.REq));
var Ia = H.BI.h / 2, Ja = M.fendilhamentoF90Rk(H.BI.b, Ia, H.BI.h), Ka = Ja * T.kmod / T.gLig, La = Math.max(0.05, Da.REq) / Ka, Ma = null, Na = La, Oa = Ia / H.BI.h, Pa = (1 - 3 * Oa * Oa + 2 * Math.pow(Oa, 3)) * Math.max(0.05, Da.REq);
if (La > 1) { var Qa = Math.max(2, Math.ceil(Pa / ba)); Qa += Qa % 2; Ma = { parafusos: Qa, Rax_d: ba, Ft90_d: Pa, ok: Qa <= 12, eta: Pa / (Qa * ba) }; Na = Ma.ok ? Ma.eta : La; }
Y.ligacoes.pontaMI = { descricao: "Ponta da MI no nó central do BI da tesoura de extremidade (ligação própria): chapa interna na MI + pinos; no BI, grupo de pinos para a força ⊥ às fibras (tração da MI ⊕ carga do montante no mesmo nó) e chapa de nó pela NBR 8800. O detalhe da chapa cruzada (MI no plano X, BI no plano Z) é do fabricante/RT.",
pinos: Fa.pinos, chapa: Fa.chapa, banzo: { BI: { pinos: Ga, chapa: Ha, eta: Math.max(Ga.eta, Ha.eta), ok: Ga.ok && Ha.ok, F_perp_d: Da.R } }, f90: { F_perp_d: Da.R, F_perp_eq: Da.REq, F90Rd: Ka, he_mm: Ia * 1000, eta_direto: La, reforco: Ma, eta: Na, ok: La <= 1 || (Ma && Ma.ok) },
F_d: Da.N, F_eq: Da.NEq, S_d: Da.S, montante_kN: Da.PD, resultante_perp_kN: Da.R, ok: Fa.ok && Ga.ok && Ha.ok && (La <= 1 || (Ma && Ma.ok)), eta: Math.max(Fa.eta, Ga.eta, Ha.eta, Na),
passos: ["Ponta da MI: força real de extremidade N = " + l(Da.N) + " kN (tração; cortante " + l(Da.S) + " kN) e montante central da tesoura de extremidade no mesmo nó = " + l(Da.PD) + " kN; resultante ⊥ às fibras do BI (por combinação) R = √(N_MI² + N_PD²) = " + l(Da.R) + " kN (equivalente da madeira " + l(Da.REq) + " kN)."].concat(Fa.passos, Ga.passos || [], Ha.passos, ["BI: fendilhamento F⊥,d = " + l(Da.REq) + " kN × F90,Rd = " + l(Ka) + " kN (he = " + l(Ia * 100, 0) + " cm) → η = " + l(La, 3) + (Ma ? "; REFORÇO por " + Ma.parafusos + " parafusos de rosca total ⊥ (η = " + l(Ma.eta, 3) + "; comprimento efetivo a confirmar pelo RT)" : "") + " (NBR 7190-1:2022, 7.1.1)."]) };
var Ra = I.rincao || { heel: { N: 0, NEq: 0, S: 0, SEq: 0, V: 0, H: 0 }, apice: { N: 0, NEq: 0, S: 0, SEq: 0 }, cintaC: { N: 0, NEq: 0, S: 0, SEq: 0 } }, Sa = H.RC || H.E;
Y.ligacoes.rincaoApice = r(M, T, "rincão × cumeeira da perna / espigão interno (vértice V)", Math.max(0.05, Ra.apice.N), Math.max(0.05, Ra.apice.NEq), Math.max(0.05, Ra.apice.S), Math.max(0.05, Ra.apice.SEq), Sa, { descricao: "Rincão no vértice V (encontro das cumeeiras e do espigão interno): chapa interna de aço t = 8 mm em fenda + pinos inox no rincão; a ponta do rincão fica a ≥ 10 mm das faces da cumeeira da perna e do espigão interno (carga SÓ por chapa e pinos)." });
var Ta = Ra.cintaC || { N: 0, NEq: 0, S: 0, SEq: 0 }, Ua = Math.max(0.05, Ra.heel.N, Ta.N), Va = Math.max(0.05, Ra.heel.NEq, Ta.NEq), Wa = Math.max(0.05, Ra.heel.S, ea.V_sela * 0), Xa = Math.max(0.05, Ra.heel.SEq);
Y.ligacoes.rincaoCanto = r(M, T, "rincão × canto côncavo (sela de aço sobre o cruzamento dos frechais)", Ua, Va, Wa, Xa, Sa, { descricao: "Pé do rincão sobre o canto côncavo: assenta no cruzamento dos frechais (bico de pássaro raso) com sela de aço inox em chapa interna (t = 8 mm) + pinos; a compressão do anel no canto côncavo (" + l(Ta.N) + " kN) e o empuxo horizontal do rincão (" + l(Ra.heel.H) + " kN) passam pela chapa; calha metálica do rincão lança no beiral para a calha do perímetro." });
Y.ligacoes.rincaoCanto.passos = ["Canto côncavo: N do rincão no pé = " + l(Ra.heel.N) + " kN, empuxo horizontal " + l(Ra.heel.H) + " kN; compressão de extremidade do frechal no canto côncavo = " + l(Ta.N) + " kN (as duas pontas do frechal param a ≥ 10 mm do rincão: a compressão passa pela chapa/sela, não por contato madeira–madeira)."].concat(Y.ligacoes.rincaoCanto.passos || []);
var Ya = I.espigao6 || { heel: { N: 0, NEq: 0, S: 0, SEq: 0 }, apice: { N: 0, NEq: 0, S: 0, SEq: 0 } };
var Za = J.membros.filter(function (rb) { return rb.g === "E" && rb.interior; }).length;
if (Za) {
Y.ligacoes.espigaoInterno = r(M, T, "espigão interno (vértice V × topo da cumeeira; " + Za + " na planta)", Math.max(0.05, Ya.heel.N, Ya.apice.N), Math.max(0.05, Ya.heel.NEq, Ya.apice.NEq), Math.max(0.05, Ya.heel.S, Ya.apice.S), Math.max(0.05, Ya.heel.SEq, Ya.apice.SEq), H.E, { descricao: "Espigão interno (canto virtual do retângulo da asa A): nas duas pontas chapa interna t = 8 mm em fenda + pinos inox; pontas a ≥ 10 mm das faces vizinhas (carga só por chapa e pinos)." });
}
var _a = I.esf.CB || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
if (J.membros.some(function (rb) { return rb.g === "CB"; })) Y.ligacoes.caibroMeio = r(M, T, "caibro de meio da cabeceira (pé sobre o pilar de meio de parede e topo na cumeeira da barra)", Math.max(0.05, _a.Nt, _a.Nc), Math.max(0.05, Z(_a, "Nt"), Z(_a, "Nc")), Math.max(0.05, _a.V), Math.max(0.05, Z(_a, "V")), H.CB, { descricao: "Caibro de meio da água da cabeceira: pé em sela sobre o pilar de meio de parede (frechal) e topo na cumeeira da barra; chapa interna t = 8 mm + pinos inox; o empuxo horizontal do pé é levado pelo tirante MI até a primeira tesoura da asa A." });
[["MS", "nó do banzo superior da meia-tesoura"], ["MI", "nó do banzo inferior da meia-tesoura (tirante)"], ["MP", "nó do montante da meia-tesoura"], ["MG", "nó da diagonal da meia-tesoura"]].forEach(function (rb) {
var sb = I.esf[rb[0]]; if (!sb) return; var tb = Math.max(sb.Nt, sb.Nc), ub = Math.max(Z(sb, "Nt"), Z(sb, "Nc"));
Y.ligacoes["no" + rb[0]] = r(M, T, rb[1], Math.max(tb, 0.05), Math.max(ub, 0.05), 0.05, 0.05, H[rb[0]], { descricao: rb[1] + ": chapa interna 8 mm + pinos inox." });
});
var $a = I.esf.T, ab = $a ? ($a.VEq != null ? $a.VEq : $a.V) : 0, bb, cb;
var db = Math.max(ab, ea.V_terca);
for (bb = 2; bb <= 24; bb += 2) { cb = M.roscaInclinada({ F: db + db * $, n: bb, anguloGraus: 45, Rax_d: ba }); if (cb.ok) break; }
Y.ligacoes.tercaEspigao = { descricao: "Terça com ponta em bisel de 45° assentada no espigão em estribo de aço; parafusos de rosca total a 45° (par cruzado).", parafuso: "SFS WT-T 8,2 × 300 (ETA-12/0063)", porApoio: bb, Rax_d: ba, F_d: ab, H_d: ab * $, eta: cb.eta, ok: cb.ok, vento_local: { V_terca: ea.V_terca, wf_m: ea.wf_m, cpe: -1.2, fonte: ea.fonte }, passos: ["Reação do apoio da terça no espigão = " + l(ab) + " kN; componente ao longo da água H = V·tgθ = " + l(ab * $) + " kN; arrancamento líquido da faixa de aresta (cpe local −1,2, " + l(ea.wf_m, 2) + " m; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT) = " + l(ea.V_terca) + " kN; dimensionado para V = " + l(db) + " kN."].concat(cb.passos) };
Y.ligacoes.tercaRincao = j({}, Y.ligacoes.tercaEspigao, { descricao: "Terça com ponta em bisel composto assentada no RINCÃO (estribo de aço, parafusos de rosca total a 45°): as terças das duas águas descarregam no rincão, na linha da calha — mesma reação, mesma geometria do espigão (45° em planta)." });
var eb = I.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
Y.ligacoes.tercaEspigaoAxial = r(M, T, "terça × espigão (esforço axial da terça pelo estribo)", Math.max(0.05, eb.Nt, eb.Nc), Math.max(0.05, Z(eb, "Nt"), Z(eb, "Nc")), Math.max(0.05, eb.V, ea.V_terca), Math.max(0.05, Z(eb, "V"), ea.V_terca), H.T, { descricao: "Estribo de aço na ponta da terça (chapa interna t = 8 mm + pinos inox): transmite ao espigão o esforço axial N da terça (escora/tirante entre espigões opostos) sem contato de madeira." });
var fb = Math.max(_.heel.V, 0.001), gb = H.E.b * 0.20, hb = M.alfaN(20), ib = Q("longa").kmod, jb = Math.min(O.fc90k * ib / 1.4 * hb, 0.25 * O.fc0k * ib / 1.4 * hb), kb = fb / gb / 1000, lb = kb / jb;
Y.apoios90.apoioEspigaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do espigão (200 mm)", R_d: fb, area_cm2: gb * 1e4, sigma_c90_MPa: kb, fc90d_MPa: jb, alphaN: hb, eta: lb, ok: lb <= 1 + 1e-9, passos: ["Sela do espigão sobre o frechal: σc,90 = " + l(fb) + " kN / " + l(gb * 1e4, 0) + " cm² = " + l(kb, 3) + " MPa ≤ fc90,d·αn = " + l(jb, 3) + " MPa → η = " + l(lb, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
var mb = Math.max(Ra.heel.V || 0, 0.001), nb = Sa.b * 0.20, ob = M.alfaN(20), pb = mb / nb / 1000, qb = pb / jb;
Y.apoios90.apoioRincaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do rincão (200 mm)", R_d: mb, area_cm2: nb * 1e4, sigma_c90_MPa: pb, fc90d_MPa: jb, alphaN: ob, eta: qb, ok: qb <= 1 + 1e-9, passos: ["Sela do rincão sobre o frechal: σc,90 = " + l(mb) + " kN / " + l(nb * 1e4, 0) + " cm² = " + l(pb, 3) + " MPa ≤ fc90,d·αn = " + l(jb, 3) + " MPa → η = " + l(qb, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
if (K && K.folgas) Y.folgas = K.resumo;
Y.verificacoes = Object.keys(Y.ligacoes).map(function (rb) { return { nome: rb, eta: Y.ligacoes[rb].eta, ok: Y.ligacoes[rb].ok !== false && Y.ligacoes[rb].eta <= 1 + 1e-9 }; }).concat(Object.keys(Y.apoios90).map(function (rb) { return { nome: rb, eta: Y.apoios90[rb].eta, ok: Y.apoios90[rb].ok !== false && Y.apoios90[rb].eta <= 1 + 1e-9 }; }));
Y.eta = Math.max.apply(null, Y.verificacoes.map(function (rb) { return rb.eta; })); Y.ok = Y.verificacoes.every(function (rb) { return rb.ok; });
Y.passos = []; Object.keys(Y.ligacoes).forEach(function (rb) { if (Y.ligacoes[rb].passos) Y.passos = Y.passos.concat(Y.ligacoes[rb].passos); }); Object.keys(Y.apoios90).forEach(function (rb) { Y.passos = Y.passos.concat(Y.apoios90[rb].passos); });
return Y;
}
function C(G) {
var H = g.auditar(G), I = H.achados, J = G.G;
I.forEach(function (L) { if (L.peca === "T3L") L.peca = "T3TU"; });
J.membros.filter(function (L) { return L.g === "RC"; }).forEach(function (L) {
if (!L.canto) I.push({ regra: "rincao-sem-canto", peca: L.id, mensagem: "Rincão " + L.id + " sem canto côncavo de apoio (sela de aço sobre o cruzamento dos frechais).", correcao: "Revisar a geometria do canto côncavo." });
if (!(L.nos && L.nos.length)) I.push({ regra: "rincao-sem-no", peca: L.id, mensagem: "Rincão " + L.id + " sem nós de apoio das terças.", correcao: "Revisar a geometria (nH ≥ 2)." });
});
var K = {}; I.forEach(function (L) { K[L.regra] = (K[L.regra] || 0) + 1; });
return { achados: I, porRegra: K, ok: I.length === 0 };
}
function D(G) {
var H = [], I = v(G.p.legs);
H.push("Chapa do canto côncavo (sela do rincão + cinta do anel, " + G.membros.filter(function (K) { return K.g === "RC"; }).length + " canto(s)): o L verifica a chapa única (momento H·e_v, seção bruta/líquida e cortante) só no canto CONVEXO; no côncavo a compressão do anel passa pela sela do rincão e a chapa não foi verificada à instabilidade — confirmar pelo RT.");
if (G.p.anel) H.push("Anel/pátio NÃO verificado pelo RT: vento no pátio (paredes voltadas ao pátio, recirculação), drenagem da calha do pátio a dimensionar e rincões dos 4 cantos do pátio — confirmar pelo RT.");
if (I.some(function (K) { return !K.flushL && !K.flushR; })) H.push("Perna solta (T): travamento da boca — diagonais de tração no plano do banzo inferior (DX \"boca\"): dimensionadas pelo laço de cálculo, mas as ligações dessas diagonais não foram detalhadas — confirmar pelo RT.");
var J = G.membros.filter(function (K) { if (K.g !== "DX" || !K.p0 || !K.p1) return false; var L = Math.abs(K.p1[0] - K.p0[0]), M = Math.abs(K.p1[1] - K.p0[1]), N = Math.abs(K.p1[2] - K.p0[2]), O = Math.sqrt(L * L + N * N), P = Math.sqrt(M * M + N * N); return Math.min(Math.atan2(O, M), Math.atan2(P, L)) * 180 / Math.PI < 25; }).length;
if (J) H.push("Contraventamento: " + J + " diagonal(is) em X com ângulo < 25° com a terça/linha do banzo têm eficiência reduzida (a componente que trava a barra cai com o seno do ângulo); o cálculo não aplica essa redução — confirmar pelo RT.");
return H;
}
function E(G, H, I, J) {
var K = z(J, H), L = B(G, H, I, J, K), M = C({ G: J, sec: H, res: I, lig: L, aparo: K }), N = D(J), O = [];
v(L.verificacoes).filter(function (P) { return !P.ok; }).forEach(function (P) { O.push("ligação " + P.nome + " não fecha (η = " + l(P.eta, 3) + ")"); });
if (K.resumo && !K.resumo.ok) O.push("folga construtiva mínima medida " + l(K.resumo.minimo_mm, 1) + " mm (< 10 mm)");
M.achados.forEach(function (P) { O.push("auditor de encontros: " + P.mensagem); });
return { aparo: { folgas: K.folgas, resumo: K.resumo }, membros: K.membros, ligacoes: L, auditoria: M, naoVerificado: N, motivos: O, motivosNaoVerificado: N.map(function (P) { return "não verificado: " + P.replace(/ — confirmar pelo RT\.?$/, ""); }) };
}
var F = { aparar: z, apararHowe: y, ligacoes: B, auditar: C, naoVerificado: D, detalhar: E, howeAngulos: x, ventoLocal: A };
if (typeof module !== "undefined" && module.exports) module.exports = F;
else a.MadT3TULig = F;
})(typeof window !== "undefined" ? window : this);
