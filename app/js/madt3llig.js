/*RA:7c4ea1034b12877539addfe894c6f276:546594c2dd872cfe5dd636c202c9aff3*/
(function (a) {
"use strict";
function b(M, N) { return a[M] || (typeof require === "function" ? require("./" + N) : null); }
var c = b("MadT3L", "madt3l.js"), d = c.T3, e = b("MadT3Calc", "madt3calc.js"), f = b("MadT3LCalc", "madt3lcalc.js"), g = b("MadT3Lig", "madt3lig.js"), h = c._util, i = h.D, j = h.ext, k = h.hyp, l = h.br, m = h.copia, n = h.norm, o = h.rd;
var p = d.FOLGA, q = g.caixa, r = g.distCaixas, s = g.distPtCaixa, t = g.chapaUnica, u = g.pontaFrechalCabe, v = g.noChapa, w = g.noChapaM, x = g.pinosMom, y = g.chapaNBR8800;
function z(M, N) { return M[0] * N[0] + M[1] * N[1] + M[2] * N[2]; }
function A(M, N) { return [M[0] - N[0], M[1] - N[1], M[2] - N[2]]; }
function B(M) { var N = Math.sqrt(z(M, M)) || 1; return [M[0] / N, M[1] / N, M[2] / N]; }
function C(M) {
var N = M.info, O = M.p, P = 0, Q = 0;
M.membros.forEach(function (R) {
if (R.g !== "DG" || R.tes !== 0) return;
var S = R.asa === "B", T = S ? 0 : 1, U = S ? O.bb : O.b, V = U / 2, W = R.p0[2] > R.p1[2] ? R.p0 : R.p1, X = W === R.p0 ? R.p1 : R.p0, Y = X[T] - W[T], Z = X[2] - W[2], _ = Math.sqrt(Y * Y + Z * Z) || 1, $ = W[T] < V ? 1 : -1, aa = $, ba = O.incl, ca = Math.sqrt(aa * aa + ba * ba);
P = Math.max(P, Math.acos(Math.min(1, Math.abs(Y * aa + Z * ba) / (_ * ca)))); Q = Math.max(Q, Math.acos(Math.min(1, Math.abs(Y) / _)));
});
return { betaBS: P, betaBI: Q };
}
var D = null;
function E(M, N) {
var O = i().MT, P = M.info, Q = M.p, R = Q.a, S = Q.b, T = M.membros.map(function (da) { var ea = {}; Object.keys(da).forEach(function (fa) { ea[fa] = da[fa]; }); ea.eixo0 = da.p0.slice(); ea.eixo1 = da.p1.slice(); return ea; }), U = [];
function V(da) { return N[da.g === "DV" ? "DX" : da.g] || { b: 0.1, h: 0.2 }; }
function W(da) { return q(da.p0, da.p1, d.upDe(da), V(da).b, V(da).h); }
function X(da) { return T.filter(function (ea) { return ea.id === da; })[0]; }
if (P.tesouraTipo === "howe" && N.DG && N.BS && N.BI && N.PD) {
var Y = { DG: N.DG, BS: N.BS, BI: N.BI, PD: N.PD }, Z = { BS: N.MS, BI: N.MI, PD: N.MP, DG: N.MG };
function howeGrupo(da, ea, fa, ga, ha, ia, ja) {
var ka = { p: { b: ea, incl: Q.incl }, info: { yT: fa, Hp: P.Hp, sc: P.sc }, membros: da };
da.forEach(function (la) { if (la.g !== "DG") return; var ma = O.T2.howeAparar(la, ka, ia), na = la.orig, oa = ha(ma.p0), pa = ha(ma.p1); na.p0 = oa; na.p1 = pa; na.folga = ma.folga; na.bisel = { tipo: "howe", aparo: ma.aparo }; U.push({ peca: na.id, contra: ja, folga_mm: Math.min(ma.folga.BS, ma.folga.BI, ma.folga.PD) * 1000 }); });
}
var _ = [], $ = []; T.forEach(function (da) { if (da.tes == null) return; var ea = { id: da.id, g: da.g, tes: da.tes, agua: da.agua, orig: da }; if (da.asa === "B") { ea.p0 = [da.p0[1], da.p0[0], da.p0[2]]; ea.p1 = [da.p1[1], da.p1[0], da.p1[2]]; $.push(ea); } else { ea.p0 = da.p0.slice(); ea.p1 = da.p1.slice(); _.push(ea); } });
howeGrupo(_, S, P.yT, null, function (da) { return da; }, Y, "BS/BI/PD");
$.forEach(function (da) { da.pos = da.p0[0]; });
(function () { var da = {}; $.forEach(function (ea) { (da[ea.pos] = da[ea.pos] || []).push(ea); }); Object.keys(da).forEach(function (ea) { var fa = +ea; howeGrupo(da[ea], Q.bb, P.yTB, null, function (ga) { return [ga[1], fa, ga[2]]; }, Y, "BS/BI/PD"); }); })();
[["E", function (da) { return [R - da, S / 2]; }, S], ["N", function (da) { return [Q.bb / 2, Q.c - da]; }, Q.bb]].forEach(function (da) {
var ea = da[0], fa = da[1], ga = { MS: "BS", MI: "BI", MP: "PD", MG: "DG" }, ha = [], ia = function (ja, ka) { var la = ka === 0 ? ja.p0 : ja.p1; return ea === "E" ? R - la[0] : Q.c - la[1]; };
T.forEach(function (ja) { if (ja.agua !== ea || !ga[ja.g]) return; ha.push({ id: ja.id, g: ga[ja.g], tes: 0, agua: "F", p0: [0, ia(ja, 0), ja.p0[2]], p1: [0, ia(ja, 1), ja.p1[2]], orig: ja }); });
howeGrupo(ha, da[2], ea === "E" ? P.yT : P.yTB, null, function (ja) { var ka = fa(ja[1]); return [ka[0], ka[1], ja[2]]; }, Z, "MS/MI/MP");
});
}
T.filter(function (da) { return da.g === "E" || da.g === "RC"; }).forEach(function (da) {
var ea = da.eixo1, fa = B(A(da.eixo1, da.eixo0)), ga = T.filter(function (oa) {
if (oa === da || oa.g === "P" || oa.g === "PO" || oa.g === "DX" || oa.g === "DV" || oa.g === "DP" || oa.g === "LB" || oa.g === "T" || oa.g === "FR" || oa.g === "BI" || oa.g === "MI") return false;
var pa = A(oa.eixo1, oa.eixo0), qa = z(pa, pa), ra = Math.max(0, Math.min(1, z(A(ea, oa.eixo0), pa) / qa)), sa = [oa.eixo0[0] + pa[0] * ra, oa.eixo0[1] + pa[1] * ra, oa.eixo0[2] + pa[2] * ra]; return n(sa, ea) < 0.45; });
var ha = 0, ia = V(da), ja = 0, ka;
for (ka = 0; ka < 400; ka++) {
var la = [da.eixo1[0] - fa[0] * ha, da.eixo1[1] - fa[1] * ha, da.eixo1[2] - fa[2] * ha], ma = q(da.eixo0, la, d.upDe(da), ia.b, ia.h), na = n(da.eixo0, la);
ja = Infinity; ga.forEach(function (oa) { var pa = W(oa), qa = r(ma, pa, [na / 2 - 0.5, na / 2], [-pa.s[0], pa.s[0]], 0.004); if (qa < ja) ja = qa; });
if (ja >= p - 1e-9) break; ha += 0.002;
}
da.p1 = [da.eixo1[0] - fa[0] * ha, da.eixo1[1] - fa[1] * ha, da.eixo1[2] - fa[2] * ha]; da.bisel = { tipo: "espigao-cumeeira", aparo: ha }; U.push({ peca: da.id, contra: ga.map(function (oa) { return oa.id; }).join(","), folga_mm: ja * 1000, aparo_mm: ha * 1000 });
});
var aa = T.filter(function (da) { return da.g === "FR"; }), ba = T.filter(function (da) { return (da.g === "E" || da.g === "RC") && da.canto; });
aa.forEach(function (da) {
var ea = V(da), fa = n(da.eixo0, da.eixo1), ga = B(A(da.eixo1, da.eixo0)), ha = { i: 0, j: 0 };
[["i", da.eixo0, 1], ["j", da.eixo1, -1]].forEach(function (ka) {
var la = ka[1], ma = ba.filter(function (wa) { return Math.abs(wa.canto[0] - la[0]) < 1e-3 && Math.abs(wa.canto[1] - la[1]) < 1e-3; })[0]; if (!ma) return;
var na = W(ma), oa = 0, pa, qa = 0;
for (pa = 0; pa < 300; pa++) {
var ra = ka[0] === "i" ? [da.eixo0[0] + ga[0] * oa, da.eixo0[1] + ga[1] * oa, da.eixo0[2] + ga[2] * oa] : da.eixo0, sa = ka[0] === "j" ? [da.eixo1[0] - ga[0] * oa, da.eixo1[1] - ga[1] * oa, da.eixo1[2] - ga[2] * oa] : da.eixo1, ta = q(ra, sa, d.upDe(da), ea.b, ea.h), ua = n(ra, sa);
var va = ka[0] === "i" ? [-ua / 2, -ua / 2 + 0.6] : [ua / 2 - 0.6, ua / 2];
qa = r(ta, na, va, [-na.s[0], na.s[0]], 0.004); if (qa >= p - 1e-9) break; oa += 0.002;
}
ha[ka[0]] = oa; U.push({ peca: da.id + (ka[0] === "i" ? "/ini" : "/fim"), contra: ma.id, folga_mm: qa * 1000, aparo_mm: oa * 1000 });
});
var ia = [da.eixo0[0] + ga[0] * ha.i, da.eixo0[1] + ga[1] * ha.i, da.eixo0[2] + ga[2] * ha.i], ja = [da.eixo1[0] - ga[0] * ha.j, da.eixo1[1] - ga[1] * ha.j, da.eixo1[2] - ga[2] * ha.j]; da.p0 = ia; da.p1 = ja; da.bisel = { tipo: "frechal-canto", aparo: [ha.i, ha.j] };
});
T.filter(function (da) { return da.g === "T"; }).forEach(function (da) {
var ea = V(da), fa = B(A(da.eixo1, da.eixo0)), ga = { i: 0, j: 0 };
[["i", da.eixo0], ["j", da.eixo1]].forEach(function (ha) {
var ia = T.filter(function (ta) { return ta.g === "E" || ta.g === "RC"; }).filter(function (ta) { var ua = A(ha[1], ta.eixo0), va = B(A(ta.eixo1, ta.eixo0)), wa = z(ua, va), xa = [ta.eixo0[0] + va[0] * wa, ta.eixo0[1] + va[1] * wa, ta.eixo0[2] + va[2] * wa]; return n(xa, ha[1]) < 0.02; })[0]; if (!ia) return;
var ja = W(ia), ka = 0, la, ma = 0;
for (la = 0; la < 400; la++) {
var na = ha[0] === "i" ? [da.eixo0[0] + fa[0] * ka, da.eixo0[1] + fa[1] * ka, da.eixo0[2] + fa[2] * ka] : da.eixo0, oa = ha[0] === "j" ? [da.eixo1[0] - fa[0] * ka, da.eixo1[1] - fa[1] * ka, da.eixo1[2] - fa[2] * ka] : da.eixo1, pa = q(na, oa, [0, 0, 1], ea.b, ea.h), qa = n(na, oa);
var ra = ha[0] === "i" ? [-qa / 2, -qa / 2 + 0.5] : [qa / 2 - 0.5, qa / 2], sa = [-ja.s[0], ja.s[0]];
ma = r(pa, ja, ra, sa, 0.006); if (ma >= p - 1e-9) break; ka += 0.002;
}
ga[ha[0]] = ka; U.push({ peca: da.id + (ha[0] === "i" ? "/ini" : "/fim"), contra: ia.id, folga_mm: ma * 1000, aparo_mm: ka * 1000 });
});
da.p0 = [da.eixo0[0] + fa[0] * ga.i, da.eixo0[1] + fa[1] * ga.i, da.eixo0[2] + fa[2] * ga.i]; da.p1 = [da.eixo1[0] - fa[0] * ga.j, da.eixo1[1] - fa[1] * ga.j, da.eixo1[2] - fa[2] * ga.j]; da.bisel = { tipo: "terca-espigao", angulo_graus: 45, aparo: [ga.i, ga.j] };
});
var ca = Infinity; U.forEach(function (da) { if (da.folga_mm < ca) ca = da.folga_mm; });
return { membros: T, folgas: U, resumo: { n: U.length, minimo_mm: ca, ok: U.length > 0 && ca >= p * 1000 - 0.5 } };
}
function F(M, N, O, P, Q) {
var R = O.info, S = O.p, T = (N.vento && N.vento.q) || 0, U = N.vento && N.vento.cpiMax != null ? N.vento.cpiMax : 0, V = S.peDireito + R.incl * P / 2, W = Math.min(P, 2 * V) / 10, X = T * (1.2 + U), Y = S.telha.peso + ((M.cargas && M.cargas.outros) || 0);
var Z = Math.max(0, 1.4 * X - Y * R.sc), _ = W * Math.SQRT2, $ = _ * R.dz, aa = Math.SQRT2 * (P / 2 + R.beiral), ba = 2 * W * aa / 2;
return { fonte: "EN 1991-1-4, Tabela 7.5 (cobertura em 4 águas, zonas de aresta) — SECUNDÁRIA, a confirmar pelo RT", cpe: -1.2, cpi: U, q: T, h_m: V, wf_m: W, wf: W, p_loc_kN_m2: X, g2_plano_kN_m2: Y * R.sc, vNet_kN_m2: Z, ell_m: _, A_terca_m2: $, A_sela_m2: ba, V_terca: Z * $, V_sela: Z * ba,
asa: Q, b_asa_m: P, passos: ["Vento local de aresta (asa " + Q + ", largura " + l(P) + " m): wf = mín(b; 2h)/10 = mín(" + l(P) + "; " + l(2 * V) + ")/10 = " + l(W, 2) + " m ao longo de cada espigão; cpe = −1,2 (EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT); p = q·(1,2 + cpi) = " + l(T, 3) + " × " + l(1.2 + U, 2) + " = " + l(X, 3) + " kN/m²; líquido por m² de planta: 1,4·p − g2·√(1+i²) = " + l(1.4 * X, 3) + " − " + l(Y * R.sc, 3) + " = " + l(Z, 3) + " kN/m².", "Ponta da terça: ℓ = wf·√2 = " + l(_, 2) + " m × dz = " + l(R.dz, 2) + " m → " + l($, 2) + " m² → V = " + l(Z * $) + " kN; sela: metade da faixa dos dois lados (" + l(ba, 2) + " m²) → V = " + l(Z * ba) + " kN."] };
}
function G(M, N, O) {
var P = O.info, Q = F(M, N, O, P.b, "A"), R = F(M, N, O, P.bb, "B"), S = (R.V_terca > Q.V_terca + 1e-12) ? R : Q;
return j({}, S, { asas: { A: Q, B: R }, passos: S.passos.concat(["Asa " + (S === Q ? "A" : "B") + " governa (V_terça A " + l(Q.V_terca, 2) + " kN, B " + l(R.V_terca, 2) + " kN)."]) });
}
function H(M, N, O, P, Q) {
var R = i(), S = R.ML, T = R.MM, U = T.classe2022(M.classe), V = {}, W = e.perfilFn(M), X = M.params;
Object.keys(O.reacoes).forEach(function (wb) { var xb = O.reacoes[wb], yb = "P", zb = V[yb] || (V[yb] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, NminEq: 1e9, HmaxEq: 0 }); zb.Nmax = Math.max(zb.Nmax, xb.Nmax); zb.Nmin = Math.min(zb.Nmin, xb.Nmin); zb.Hmax = Math.max(zb.Hmax, xb.Hmax); zb.NminEq = Math.min(zb.NminEq, xb.NminEq); zb.HmaxEq = Math.max(zb.HmaxEq, xb.HmaxEq); });
var Y = { kmod: O.kmodRef, kmod1: O.kmod1Ref, kmod2: O.kmod2Ref, rhok: U.rhok, k90Tipo: U.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, Z = S.cfg(Y), _ = Math.abs(X.peDireito), $ = { P: Math.max(N.P.b * N.P.h * _ * M.pesoMLC, N.PO.b * N.PO.h * _ * M.pesoMLC) };
var aa = X.tesoura.tipo === "howe" ? C(P) : null, ba = m(O.esf);
["BS", "BI", "PD", "DG", "T"].forEach(function (wb) { if (!ba[wb]) ba[wb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }; });
var ca = S.pacoteT2({ howe: aa, sistema: "tesoura", pesoPilar: $, secoes: N, cfg: Y, esf: ba, reacoes: V, incl: X.incl, contrav: O.contrav || null, f90Perp: O.f90Perp || null, mat: { fc90k: U.fc90k, fc0k: U.fc0k, kmod90: W("longa").kmod } });
ca.tipologia = "T3L";
function da(wb, xb) { return wb && wb[xb + "Eq"] != null ? wb[xb + "Eq"] : (wb && wb[xb]) || 0; }
var ea = O.espigao, fa = X.incl, ga = S.PARAFUSOS["WT-T-8,2"], ha = S.roscaRaxd({ Rk_ref: ga.RaxK_cruzado150, lefRef: ga.lefRef, lefA: ga.lefRef * 0.8, lefB: ga.lefRef * 0.8, kmod: Z.kmod }).Rd;
var ia = Math.max(0.05, ea.apice.S || 0), ja = Math.max(0.05, ea.apice.SEq || 0);
ca.ligacoes.espigaoCumeeira = v(S, Z, "espigão × cumeeira (ponta)", Math.max(0.05, ea.apice.N), Math.max(0.05, ea.apice.NEq), ia, ja, N.E, { descricao: "Espigão na ponta da cumeeira: chapa interna de aço t = 8 mm em fenda + pinos inox no espigão; a ponta é cortada em bisel com folga ≥ 10 mm das faces de cumeeira, banzos e meia-tesoura (carga SÓ por chapa e pinos); a chapa se prende à cumeeira/tesoura por pinos no grupo do nó." });
var ka = G(M, O, P);
ca.ventoLocal = ka;
var la = N.FR.h / 2, ma = fa / Math.SQRT2, na = 1 / Math.sqrt(1 + ma * ma);
var oa = Math.max(0.05, ea.heel.S || 0, ka.V_sela * na), pa = Math.max(0.05, ea.heel.SEq || 0, ka.V_sela * na), qa = Math.max(0.05, ea.heel.N), ra = Math.max(0.05, ea.heel.NEq), sa = O.excent ? O.excent.dFR + O.excent.evE : la;
ca.ligacoes.espigaoCanto = v(S, Z, "espigão × canto (assentado no cruzamento dos frechais)", qa, ra, oa, pa, N.E, { descricao: "Espigão no canto: assentado no cruzamento dos frechais (bico de pássaro raso, sem sela-calço) + chapa única interna (t = 8 mm) e pinos inox no espigão; resiste ao empuxo (componente horizontal da compressão do espigão) e ao arrancamento do vento (inclusive a faixa de aresta, cpe local −1,2). O MOMENTO da excentricidade e_v entra na chapa única (ver chapaUnicaCanto), não no grupo de pinos.", momentoSela: { delta_m: sa, M_d_kNm: 0, M_eq_kNm: 0, nota: "momento H·e_v verificado na chapa única" } });
ca.ligacoes.espigaoCanto.arrancamento_kN = Math.max(ea.heel.V, ka.V_sela); ca.ligacoes.espigaoCanto.empuxo_kN = ea.heel.H; ca.ligacoes.espigaoCanto.arrancamento_local_kN = ka.V_sela;
ca.ligacoes.espigaoCanto.passos = ["Excentricidade do arranjo de carpinteiro: o espigão assenta no cruzamento dos frechais; e_v = dFR + evE = " + l(sa * 100, 1) + " cm entre o eixo do espigão e o do frechal. O momento H·e_v NÃO vai ao grupo de pinos do espigão (que leva N = " + l(qa) + " kN e S): é verificado na chapa única sela + cinta (ligação chapaUnicaCanto).", "Vento local de aresta (cpe = −1,2, faixa de " + l(ka.wf, 2) + " m ao longo do espigão; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT): arrancamento líquido na sela V = " + l(ka.V_sela) + " kN, somado ao cortante transversal do grupo (V·cos α = " + l(ka.V_sela * na) + " kN)."].concat(ca.ligacoes.espigaoCanto.passos);
var ta = O.cinta.fim || { N: O.cinta.N, NEq: O.cinta.NEq, S: 0, SEq: 0 }, ua = Math.max(0.05, ta.N), va = Math.max(0.05, ta.NEq), wa = Math.max(0.05, ta.S), xa = Math.max(0.05, ta.SEq);
ca.ligacoes.cintaCanto = w(S, Z, "cinta do canto (frechal × frechal)", ua, va, wa, xa, 0, N.FR, { descricao: "Cinta de aço no canto do anel: os dois frechais param a ≥ 10 mm do espigão; a tração do anel (empuxo horizontal dos espigões e das tesouras) passa pela cinta (chapa interna t = 8 mm + pinos inox nos dois frechais). Chapa verificada pela seção bruta, LÍQUIDA (fu/γa2, γa2 = 1,35) e pelo esmagamento dos furos (NBR 8800)." });
ca.ligacoes.cintaCanto.passos = ["O empuxo horizontal do espigão no canto (" + l(ea.heel.H) + " kN, componente horizontal da força de extremidade) é resolvido pela tração do ANEL do frechal. A cinta transmite a força de EXTREMIDADE do frechal no canto: N,fim = " + l(ua) + " kN (máximo ELU entre as 4 pontas de canto, análise 3D; o máximo ao longo do frechal é " + l(O.cinta.N) + " kN) e cortante de ponta " + l(wa) + " kN."].concat(ca.ligacoes.cintaCanto.passos);
ca.ligacoes.cintaCanto.N_fim_kN = ua; ca.ligacoes.cintaCanto.N_max_barra_kN = O.cinta.N;
var ya = O.torcaoFR || e.torcaoFR(N, ea, O.cinta, i().MD.perfilEResist(M.classe, W("curta")).f.fvd);
ca.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal no canto: o empuxo horizontal do espigão atua na sela (no topo do frechal), a δ = " + l(ya.delta * 100, 0) + " cm do eixo; a componente perpendicular ao eixo de cada frechal gira a ponta.", T_kNm: ya.T, tau_T_MPa: ya.tau_T, tau_V_MPa: ya.tau_V, fvd_MPa: ya.fvd, alfa: ya.alfa, eta: ya.eta, ok: ya.ok,
passos: ["Torção na ponta do frechal: T = (H/√2)·δ = (" + l(ya.H) + "/√2) × " + l(ya.delta, 3) + " = " + l(ya.T, 3) + " kN·m; τT = T/(α·a·c²) = " + l(ya.T, 3) + "/(" + l(ya.alfa, 3) + " × " + l(ya.a, 3) + " × " + l(ya.c, 3) + "²) = " + l(ya.tau_T, 3) + " MPa (α = 1/(3 + 1,8·c/a)); τV = 1,5·V/(b·h) = " + l(ya.tau_V, 3) + " MPa; (τV + τT)/fv,d = (" + l(ya.tau_V, 3) + " + " + l(ya.tau_T, 3) + ")/" + l(ya.fvd, 3) + " → η = " + l(ya.eta, 3) + " (NBR 7190-1:2022, cisalhamento por torção; soma linear, a favor; a seção do frechal cresce no laço se reprovar)."] };
ca.detalheSela = O.detalheSela || "chapa";
if (ca.detalheSela === "chapa") {
var za = ca.ligacoes.torcaoFrechal;
ca.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal: NÃO se aplica ao detalhe padrão (sela + cinta numa chapa única, madeira sem torção); o valor abaixo é a referência do detalhe alternativo (sela só sobre o frechal).", referencia: { T_kNm: za.T_kNm, tau_T_MPa: za.tau_T_MPa, eta: za.eta }, eta: 0, ok: true, passos: ["Detalhe padrão: sela + cinta em chapa única — torção do frechal não considerada (referência do detalhe alternativo: η = " + l(za.eta, 3) + ")."] };
var Aa = Math.max(ea.heel.HEq || 0, ea.heel.H || 0), Ba = null, Ca; [0.008, 0.010, 0.012, 0.016, 0.020].some(function (wb) { Ca = wb; Ba = t(Z, Aa, Math.max(0.05, O.cinta.fim.N), sa, Math.max(0.03, N.FR.h - 0.05), wb, ca.ligacoes.cintaCanto.pinos); return Ba.ok; });
ca.ligacoes.chapaUnicaCanto = j({ descricao: "Chapa única sela + cinta (t = " + Ba.t_mm + " mm, fenda de " + Ba.fenda_mm + " mm): entra em fenda no espigão e nos dois frechais; pinos da cinta no eixo do frechal; verificada por M = H·e_v no plano, seção bruta, líquida e cortante (NBR 8800)." }, Ba);
["espigaoCanto", "cintaCanto"].forEach(function (wb) { if (ca.ligacoes[wb] && ca.ligacoes[wb].descricao) ca.ligacoes[wb].descricao = ca.ligacoes[wb].descricao.replace(/t = 8 mm/g, "t = " + Ba.t_mm + " mm"); });
var Da = P.membros.filter(function (wb) { return wb.id === "FR1"; })[0], Ea = P.info.edges.filter(function (wb) { return wb.id === "S"; })[0].S, Fa = Q && Q.membros ? Q.membros.filter(function (wb) { return wb.id === "FR1"; })[0] : null;
ca.ligacoes.pontaFrechalCabe = j({ descricao: "Os grupos de pinos da sela e da cinta cabem na ponta do frechal." }, u(Ea[1] - Ea[0], Fa && Fa.bisel ? Fa.bisel.aparo[0] : 0, ca.ligacoes.cintaCanto.pinos, ca.ligacoes.espigaoCanto.pinos));
}
(function () {
var wb = O.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }, xb = Math.max(0.05, wb.V, ka.V_terca), yb = Math.max(0.05, wb.VEq, ka.V_terca);
ca.ligacoes.emendaTerca = v(S, Z, "emenda passante da terça no banzo (chapa em fenda; só força axial)", Math.max(0.05, wb.Nt, wb.Nc), Math.max(0.05, wb.NtEq, wb.NcEq), xb, yb, N.T, { descricao: "Terça BIAPOIADA entre tesouras, interrompida em cada tesoura e encostada nas faces do banzo (estribo); a emenda passante (chapa interna em fenda que atravessa o banzo, com pinos inox nos dois trechos) transmite SÓ a força axial (tirante do arco do espigão); não é emenda rígida (não transmite momento). V do estribo = máx(V da envolvente, V_terca do vento local) = " + l(xb) + " kN." });
var zb = N.BS, Ab = Math.max(zb.b, zb.h), Bb = Math.min(zb.b, zb.h), Cb = 1 / (3 + 1.8 * Bb / Ab), Db = xb, Eb = Db * zb.b / 2, Fb = i().MD.perfilEResist(M.classe, W("curta")).f.fvd, Gb = Eb / (Cb * Ab * Bb * Bb) / 1e3, Hb = 1.5 * Math.max(0.05, (O.esf.BS && (O.esf.BS.VEq || O.esf.BS.V)) || 0) / (zb.b * zb.h) / 1e3, Ib = (Hb + Gb) / Fb;
ca.ligacoes.torcaoResidualBanzo = { descricao: "Torção residual do banzo superior pela diferença das reações das terças dos dois lados (ΔR × b_BS/2).", dR_kN: Db, T_kNm: Eb, tau_T_MPa: Gb, tau_V_MPa: Hb, fvd_MPa: Fb, eta: Ib, ok: Ib <= 1 + 1e-9, passos: ["T = ΔR·b_BS/2 = " + l(Db) + " × " + l(zb.b / 2, 3) + " = " + l(Eb, 3) + " kN·m; τT = T/(α·a·c²) = " + l(Gb, 3) + " MPa; τV = " + l(Hb, 3) + " MPa; (τV + τT)/fv,d = " + l(Ib, 3) + "."] };
})();
var Ga = O.meia, Ha = Math.max(0.05, Ga.V || 0), Ia = Math.max(0.05, Ga.VEq || 0);
ca.ligacoes.meiaTesoura = v(S, Z, "meia-tesoura × tesoura de extremidade (cume)", Math.max(0.05, Ga.N), Math.max(0.05, Ga.NEq), Ha, Ia, N.MS, { descricao: "Banzo superior da meia-tesoura na tesoura de extremidade: chapa interna 8 mm + pinos; a ponta da MS fica a ≥ 10 mm das faces dos banzos da tesoura (bisel) e a carga passa só por chapa e pinos." });
var Ja = O.pontaMI || { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, Ka = 0.008;
var La = w(S, Z, "ponta da MI (grupo na MI, axial)", Math.max(0.05, Ja.N), Math.max(0.05, Ja.NEq), Math.max(0.05, Ja.S), Math.max(0.05, Ja.SEq), 0, N.MI, {});
var Ma = x(S, Z, "ponta da MI no BI (força ⊥ às fibras: MI ⊕ montante)", 0, Math.max(0.05, Ja.REq), 0, N.BI.b, N.BI.h, Ka), Na = y(Z, Ma, Ka, Math.max(0.03, N.BI.h - 0.05), Math.max(0.05, Ja.R), Math.max(0.05, Ja.REq));
var Oa = N.BI.h / 2, Pa = S.fendilhamentoF90Rk(N.BI.b, Oa, N.BI.h), Qa = Pa * Z.kmod / Z.gLig, Ra = Math.max(0.05, Ja.REq) / Qa, Sa = null, Ta = Ra, Ua = Oa / N.BI.h, Va = (1 - 3 * Ua * Ua + 2 * Math.pow(Ua, 3)) * Math.max(0.05, Ja.REq);
if (Ra > 1) { var Wa = Math.max(2, Math.ceil(Va / ha)); Wa += Wa % 2; Sa = { parafusos: Wa, Rax_d: ha, Ft90_d: Va, ok: Wa <= 12, eta: Va / (Wa * ha) }; Ta = Sa.ok ? Sa.eta : Ra; }
ca.ligacoes.pontaMI = { descricao: "Ponta da MI no nó central do BI da tesoura de extremidade (ligação própria): chapa interna na MI + pinos; no BI, grupo de pinos para a força ⊥ às fibras (tração da MI ⊕ carga do montante no mesmo nó) e chapa de nó pela NBR 8800. O detalhe da chapa cruzada (MI no plano X, BI no plano Z) é do fabricante/RT.",
pinos: La.pinos, chapa: La.chapa, banzo: { BI: { pinos: Ma, chapa: Na, eta: Math.max(Ma.eta, Na.eta), ok: Ma.ok && Na.ok, F_perp_d: Ja.R } }, f90: { F_perp_d: Ja.R, F_perp_eq: Ja.REq, F90Rd: Qa, he_mm: Oa * 1000, eta_direto: Ra, reforco: Sa, eta: Ta, ok: Ra <= 1 || (Sa && Sa.ok) },
F_d: Ja.N, F_eq: Ja.NEq, S_d: Ja.S, montante_kN: Ja.PD, resultante_perp_kN: Ja.R, ok: La.ok && Ma.ok && Na.ok && (Ra <= 1 || (Sa && Sa.ok)), eta: Math.max(La.eta, Ma.eta, Na.eta, Ta),
passos: ["Ponta da MI: força real de extremidade N = " + l(Ja.N) + " kN (tração; cortante " + l(Ja.S) + " kN) e montante central da tesoura de extremidade no mesmo nó = " + l(Ja.PD) + " kN; resultante ⊥ às fibras do BI (por combinação) R = √(N_MI² + N_PD²) = " + l(Ja.R) + " kN (equivalente da madeira " + l(Ja.REq) + " kN)."].concat(La.passos, Ma.passos || [], Na.passos, ["BI: fendilhamento F⊥,d = " + l(Ja.REq) + " kN × F90,Rd = " + l(Qa) + " kN (he = " + l(Oa * 100, 0) + " cm) → η = " + l(Ra, 3) + (Sa ? "; REFORÇO por " + Sa.parafusos + " parafusos de rosca total ⊥ (η = " + l(Sa.eta, 3) + "; comprimento efetivo a confirmar pelo RT)" : "") + " (NBR 7190-1:2022, 7.1.1)."]) };
var Xa = O.rincao || { heel: { N: 0, NEq: 0, S: 0, SEq: 0, V: 0, H: 0 }, apice: { N: 0, NEq: 0, S: 0, SEq: 0 }, cintaC: { N: 0, NEq: 0, S: 0, SEq: 0 } }, Ya = N.RC || N.E;
ca.ligacoes.rincaoApice = v(S, Z, "rincão × cumeeira B / espigão interno (vértice V)", Math.max(0.05, Xa.apice.N), Math.max(0.05, Xa.apice.NEq), Math.max(0.05, Xa.apice.S), Math.max(0.05, Xa.apice.SEq), Ya, { descricao: "Rincão no vértice V (encontro das cumeeiras e do espigão interno): chapa interna de aço t = 8 mm em fenda + pinos inox no rincão; a ponta do rincão fica a ≥ 10 mm das faces da cumeeira B e do espigão interno (carga SÓ por chapa e pinos)." });
var Za = Xa.cintaC || { N: 0, NEq: 0, S: 0, SEq: 0 }, _a = Math.max(0.05, Xa.heel.N, Za.N), $a = Math.max(0.05, Xa.heel.NEq, Za.NEq), ab = Math.max(0.05, Xa.heel.S, ka.V_sela * 0), bb = Math.max(0.05, Xa.heel.SEq);
ca.ligacoes.rincaoCanto = v(S, Z, "rincão × canto côncavo (sela de aço sobre o cruzamento dos frechais)", _a, $a, ab, bb, Ya, { descricao: "Pé do rincão sobre o canto côncavo: assenta no cruzamento dos frechais (bico de pássaro raso) com sela de aço inox em chapa interna (t = 8 mm) + pinos; a compressão do anel no canto côncavo (" + l(Za.N) + " kN) e o empuxo horizontal do rincão (" + l(Xa.heel.H) + " kN) passam pela chapa; calha metálica do rincão lança no beiral para a calha do perímetro." });
ca.ligacoes.rincaoCanto.passos = ["Canto côncavo: N do rincão no pé = " + l(Xa.heel.N) + " kN, empuxo horizontal " + l(Xa.heel.H) + " kN; compressão de extremidade do frechal no canto côncavo = " + l(Za.N) + " kN (as duas pontas do frechal param a ≥ 10 mm do rincão: a compressão passa pela chapa/sela, não por contato madeira–madeira)."].concat(ca.ligacoes.rincaoCanto.passos || []);
var cb = O.espigao6 || { heel: { N: 0, NEq: 0, S: 0, SEq: 0 }, apice: { N: 0, NEq: 0, S: 0, SEq: 0 } };
if (P.membros.some(function (wb) { return wb.id === "E6"; })) {
ca.ligacoes.espigaoInterno = v(S, Z, "espigão interno E6 (vértice V × topo da cumeeira A)", Math.max(0.05, cb.heel.N, cb.apice.N), Math.max(0.05, cb.heel.NEq, cb.apice.NEq), Math.max(0.05, cb.heel.S, cb.apice.S), Math.max(0.05, cb.heel.SEq, cb.apice.SEq), N.E, { descricao: "Espigão interno (canto virtual do retângulo da asa A): nas duas pontas chapa interna t = 8 mm em fenda + pinos inox; pontas a ≥ 10 mm das faces vizinhas (carga só por chapa e pinos)." });
}
var db = O.esf.CB || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
if (P.membros.some(function (wb) { return wb.g === "CB"; })) ca.ligacoes.caibroMeio = v(S, Z, "caibro de meio da cabeceira oeste (pé sobre o pilar de meio de parede e topo na cumeeira A)", Math.max(0.05, db.Nt, db.Nc), Math.max(0.05, da(db, "Nt"), da(db, "Nc")), Math.max(0.05, db.V), Math.max(0.05, da(db, "V")), N.CB, { descricao: "Caibro de meio da água oeste: pé em sela sobre o pilar de meio de parede (frechal) e topo na cumeeira A; chapa interna t = 8 mm + pinos inox; o empuxo horizontal do pé é levado pelo tirante MI até a primeira tesoura da asa A." });
[["MS", "nó do banzo superior da meia-tesoura"], ["MI", "nó do banzo inferior da meia-tesoura (tirante)"], ["MP", "nó do montante da meia-tesoura"], ["MG", "nó da diagonal da meia-tesoura"]].forEach(function (wb) {
var xb = O.esf[wb[0]]; if (!xb) return; var yb = Math.max(xb.Nt, xb.Nc), zb = Math.max(da(xb, "Nt"), da(xb, "Nc"));
ca.ligacoes["no" + wb[0]] = v(S, Z, wb[1], Math.max(yb, 0.05), Math.max(zb, 0.05), 0.05, 0.05, N[wb[0]], { descricao: wb[1] + ": chapa interna 8 mm + pinos inox." });
});
var eb = O.esf.T, fb = eb ? (eb.VEq != null ? eb.VEq : eb.V) : 0, gb, hb;
var ib = Math.max(fb, ka.V_terca);
for (gb = 2; gb <= 24; gb += 2) { hb = S.roscaInclinada({ F: ib + ib * fa, n: gb, anguloGraus: 45, Rax_d: ha }); if (hb.ok) break; }
ca.ligacoes.tercaEspigao = { descricao: "Terça com ponta em bisel de 45° assentada no espigão em estribo de aço; parafusos de rosca total a 45° (par cruzado).", parafuso: "SFS WT-T 8,2 × 300 (ETA-12/0063)", porApoio: gb, Rax_d: ha, F_d: fb, H_d: fb * fa, eta: hb.eta, ok: hb.ok, vento_local: { V_terca: ka.V_terca, wf_m: ka.wf_m, cpe: -1.2, fonte: ka.fonte }, passos: ["Reação do apoio da terça no espigão = " + l(fb) + " kN; componente ao longo da água H = V·tgθ = " + l(fb * fa) + " kN; arrancamento líquido da faixa de aresta (cpe local −1,2, " + l(ka.wf_m, 2) + " m; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT) = " + l(ka.V_terca) + " kN; dimensionado para V = " + l(ib) + " kN."].concat(hb.passos) };
ca.ligacoes.tercaRincao = j({}, ca.ligacoes.tercaEspigao, { descricao: "Terça com ponta em bisel composto assentada no RINCÃO (estribo de aço, parafusos de rosca total a 45°): as terças das duas águas descarregam no rincão, na linha da calha — mesma reação, mesma geometria do espigão (45° em planta)." });
var jb = O.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
ca.ligacoes.tercaEspigaoAxial = v(S, Z, "terça × espigão (esforço axial da terça pelo estribo)", Math.max(0.05, jb.Nt, jb.Nc), Math.max(0.05, da(jb, "Nt"), da(jb, "Nc")), Math.max(0.05, jb.V, ka.V_terca), Math.max(0.05, da(jb, "V"), ka.V_terca), N.T, { descricao: "Estribo de aço na ponta da terça (chapa interna t = 8 mm + pinos inox): transmite ao espigão o esforço axial N da terça (escora/tirante entre espigões opostos) sem contato de madeira." });
var kb = Math.max(ea.heel.V, 0.001), lb = N.E.b * 0.20, mb = S.alfaN(20), nb = W("longa").kmod, ob = Math.min(U.fc90k * nb / 1.4 * mb, 0.25 * U.fc0k * nb / 1.4 * mb), pb = kb / lb / 1000, qb = pb / ob;
ca.apoios90.apoioEspigaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do espigão (200 mm)", R_d: kb, area_cm2: lb * 1e4, sigma_c90_MPa: pb, fc90d_MPa: ob, alphaN: mb, eta: qb, ok: qb <= 1 + 1e-9, passos: ["Sela do espigão sobre o frechal: σc,90 = " + l(kb) + " kN / " + l(lb * 1e4, 0) + " cm² = " + l(pb, 3) + " MPa ≤ fc90,d·αn = " + l(ob, 3) + " MPa → η = " + l(qb, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
var rb = Math.max(Xa.heel.V || 0, 0.001), sb = Ya.b * 0.20, tb = S.alfaN(20), ub = rb / sb / 1000, vb = ub / ob;
ca.apoios90.apoioRincaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do rincão (200 mm)", R_d: rb, area_cm2: sb * 1e4, sigma_c90_MPa: ub, fc90d_MPa: ob, alphaN: tb, eta: vb, ok: vb <= 1 + 1e-9, passos: ["Sela do rincão sobre o frechal: σc,90 = " + l(rb) + " kN / " + l(sb * 1e4, 0) + " cm² = " + l(ub, 3) + " MPa ≤ fc90,d·αn = " + l(ob, 3) + " MPa → η = " + l(vb, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
if (Q && Q.folgas) ca.folgas = Q.resumo;
ca.verificacoes = Object.keys(ca.ligacoes).map(function (wb) { return { nome: wb, eta: ca.ligacoes[wb].eta, ok: ca.ligacoes[wb].ok !== false && ca.ligacoes[wb].eta <= 1 + 1e-9 }; }).concat(Object.keys(ca.apoios90).map(function (wb) { return { nome: wb, eta: ca.apoios90[wb].eta, ok: ca.apoios90[wb].ok !== false && ca.apoios90[wb].eta <= 1 + 1e-9 }; }));
ca.eta = Math.max.apply(null, ca.verificacoes.map(function (wb) { return wb.eta; })); ca.ok = ca.verificacoes.every(function (wb) { return wb.ok; });
ca.passos = []; Object.keys(ca.ligacoes).forEach(function (wb) { if (ca.ligacoes[wb].passos) ca.passos = ca.passos.concat(ca.ligacoes[wb].passos); }); Object.keys(ca.apoios90).forEach(function (wb) { ca.passos = ca.passos.concat(ca.apoios90[wb].passos); });
return ca;
}
function I(M) {
var N = [], O = M.G, P = O.info, Q = M.sec, R = M.aparo;
function S(ea, fa, ga, ha) { N.push({ regra: ea, peca: fa, mensagem: ga, correcao: ha }); }
var T = {}; O.membros.forEach(function (ea) { T[ea.id] = 1; });
O.membros.filter(function (ea) { return (ea.g === "E" || ea.g === "RC") && !ea.interior; }).forEach(function (ea) { if (!(ea.nos && ea.nos.length)) S("espigao-sem-no", ea.id, "Espigão sem nós de apoio das terças.", "Revisar a geometria (nH ≥ 2)."); });
if (R && R.folgas) R.folgas.forEach(function (ea) { if (ea.folga_mm < p * 1000 - 0.5) S("folga-construtiva", ea.peca, "Folga de " + ea.folga_mm.toFixed(1).replace(".", ",") + " mm contra " + ea.contra + " (mínimo 10 mm).", "Aumentar o aparo da ponta."); });
if (!R || !R.folgas || !R.folgas.length) S("folga-nao-medida", "T3L", "As folgas construtivas não foram medidas.", "Rodar o aparo (aparar).");
if (M.res && M.res.contrav && !M.res.contrav.ok) S("kbr", "contraventamento", "A rigidez K_br,1 (6.6.2) do contraventamento não atende — o comprimento de flambagem fora do plano não está provado.", "Engrossar as diagonais/pinos ou acrescentar contraventamento.");
if (M.res && M.res.cinta && M.res.cinta.N > 0 && M.lig && M.lig.ligacoes.cintaCanto && M.lig.ligacoes.cintaCanto.ok === false) S("cinta", "cinta do canto", "A cinta do canto não atende a tração do anel.", "Aumentar a chapa/pinos da cinta ou a seção do frechal.");
Object.keys((M.res && M.res.esbeltez) || {}).forEach(function (ea) { if (M.res.esbeltez[ea].lambdaMax > 140) S("esbeltez", ea, "Esbeltez " + M.res.esbeltez[ea].lambdaMax.toFixed(0) + " > 140 no grupo " + ea + ".", "Engrossar a peça."); });
var U = O.membros.filter(function (ea) { return ea.g === "P" || ea.g === "PO"; }), V, W;
function X(ea) { var fa = Q[ea.g] || Q.P; return [fa.b, fa.h]; }
for (V = 0; V < U.length; V++) for (W = V + 1; W < U.length; W++) {
var Y = U[V], Z = U[W], _ = X(Y), $ = X(Z), aa = Math.abs(Y.p0[0] - Z.p0[0]) - (_[0] + $[0]) / 2, ba = Math.abs(Y.p0[1] - Z.p0[1]) - (_[1] + $[1]) / 2, ca = Math.max(aa, ba);
if (ca < 0.02 - 1e-6) S("pilar-interferencia", Y.id + " × " + Z.id, "Pilares " + Y.id + " e " + Z.id + " a " + (ca * 1000).toFixed(0).replace(".", ",") + " mm um do outro (mínimo 20 mm" + (ca < 0 ? "; INTERPENETRAM" : "") + ").", "Aumentar o assento (assento = máx(0,30; b_pilar + 0,02)) e recalcular.");
}
if (P.dpCurto && P.dpCurto.length) S("painel-estreito", P.dpCurto.join(", "), "Parede(s) " + P.dpCurto.join(", ") + " sem painel de 0,8 m ou mais para o X de contraventamento (usado o painel mais largo, estreito demais).", "Revisar a posição dos pilares ou contraventar a parede de outra forma (RT).");
var da = {}; N.forEach(function (ea) { da[ea.regra] = (da[ea.regra] || 0) + 1; });
return { achados: N, porRegra: da, ok: N.length === 0 };
}
function J(M, N, O) {
O = O || {};
var P = K(M, N, O), Q = Math.max(P.secoes.P.b, P.secoes.P.h, P.secoes.PO.b, P.secoes.PO.h), R = Math.ceil((Q + 0.02) * 100 - 1e-9) / 100, S = P.t3.params.assento;
P.assento = { usado: S, necessario: R, bPilar: Q, passadas: 1 };
if (R > S + 1e-9 && !O.semPassadaAssento) {
var T = {}; Object.keys(M).forEach(function (V) { if (V.charAt(0) !== "_") T[V] = M[V]; }); T.params = j({}, M.params, { assento: R });
var U = K(T, m(P.secoes), O); U.assento = { usado: U.t3.params.assento, necessario: R, bPilar: Q, passadas: 2 };
U.resultado.avisos.push("T3L: assento refeito em " + Math.round(R * 100) + " cm (pilar de " + Math.round(Q * 100) + " cm + 20 mm de folga): 2ª passada do dimensionamento.");
return U;
}
return P;
}
function K(M, N, O) {
var P = M.krBase != null ? M.krBase : (O.kr0 || 8000), Q = null, R = [], S, T, U, V = false;
for (U = 0; U < (O.voltasBase || 3); U++) {
M._krBase = Q || P; S = f.dimensionar(M, U ? S.secoes : N, O); T = f.base(M, S.resultado, S.secoes);
R.push({ krUsado: Q ? m(Q) : P, Ktheta: T.Ktheta, porGrupo: Object.keys(T.porGrupo).reduce(function (ga, ha) { ga[ha] = T.porGrupo[ha].Ktheta; return ga; }, {}) });
if (M.krBase != null) { V = true; break; }
var W = {}, X = true; Object.keys(T.porGrupo).forEach(function (ga) { var ha = Q && Q[ga] != null ? Q[ga] : P, ia = T.porGrupo[ga].Ktheta; if (ia && Math.abs(ia - ha) / ha >= 0.12) X = false; W[ga] = !ia ? ha : (Math.min(ha, ia) === ha ? 0.5 * (ha + ia) : ia); });
if (X) { V = true; break; } Q = W;
}
var Y = T.grupoGov, Z = Q && Q[Y] != null ? Q[Y] : P, _ = { auto: M.krBase == null, krBase: Z, Ktheta: T.Ktheta, convergiu: V, voltas: R, porGrupo: Object.keys(T.porGrupo).reduce(function (ga, ha) { ga[ha] = { krBase: Q && Q[ha] != null ? Q[ha] : P, Ktheta: T.porGrupo[ha].Ktheta }; return ga; }, {}) };
var $ = 0; while (T.LG && T.LG.ok === false && $ < 8) { var aa = false; ["P", "PO"].forEach(function (ga) { if (e.crescer(M._pad3, S.secoes, ga, S.resultado)) aa = true; }); if (!aa) break; $++; M._krBase = Q || P; S = f.dimensionar(M, S.secoes, O); T = f.base(M, S.resultado, S.secoes); S.resultado.avisos.push("T3L: base reprovada — pilar crescido para " + Math.round(S.secoes.P.b * 100) + " cm (volta " + $ + ")."); }
if (!V) S.resultado.avisos.push("N6/T3L: a rigidez da base não convergiu em " + R.length + " voltas — conferir.");
M._krBase = null;
var ba = M._pad3, ca = c.geometria(ba.params), da = E(ca, S.secoes), ea = c.fonte(ba.params, S.secoes, { classe: ba.classe }, da);
var fa = { secoes: S.secoes, resultado: S.resultado, historico: S.historico, semSolucao: S.semSolucao, pior: S.pior, ligacoes: T.LG, rigidezBase: _, tipologia: "T3L", aparo: { folgas: da.folgas, resumo: da.resumo } };
fa.fonte = { pecas: ea.pecas, volume_por_material_m3: c.volumePorMaterial(ea.pecas) };
fa.t3 = { params: ba.params, info: { tipologia: "T3L", tesouraTipo: ca.info.tesouraTipo, xs: ca.info.xs, zs: ca.info.zs, nH: ca.info.nH, nHB: ca.info.nHB, kB: ca.info.kB, dz: ca.info.dz, lp: ca.info.lp, sc: ca.info.sc, Hp: ca.info.Hp, a: ca.info.a, b: ca.info.b, c: ca.info.c, bb: ca.info.bb, incl: ca.info.incl, beiral: ca.info.beiral, dlA: ca.info.dlA, dlB: ca.info.dlB, igual: ca.info.igual, V: ca.info.V, ATOP: ca.info.ATOP, hA: ca.info.hA, hB: ca.info.hB, reflexo: ca.info.reflexo, edges: ca.info.edges, areaTotal: ca.info.areaTotal, areaPlantaL: ca.info.areaPlantaL, areaEsperada: ca.info.areaEsperada, areaPlanos: ca.info.areaPlanos, pir: false, La: ca.info.La, Lb: ca.info.Lb },
membros: da.membros.map(function (ga) { return { id: ga.id, g: ga.g, agua: ga.agua || null, aguaId: ga.aguaId || null, asa: ga.asa || null, tes: ga.tes == null ? null : ga.tes, pe: ga.pe || null, sx: ga.sx == null ? null : ga.sx, sz: ga.sz == null ? null : ga.sz, interior: !!ga.interior, concavo: !!ga.concavo, p0: ga.p0, p1: ga.p1, eixo0: ga.eixo0, eixo1: ga.eixo1, nos: ga.nos || [], bisel: ga.bisel || null, canto: ga.canto || null, plano: ga.plano || null, ws: ga.ws || null }; }), folgas: da.folgas };
fa.ligacoesT3 = H(ba, S.secoes, S.resultado, ca, da);
fa.auditoria = I({ G: ca, sec: S.secoes, res: S.resultado, lig: fa.ligacoesT3, aparo: da });
return fa;
}
var L = { aparar: E, ligacoes: H, auditar: I, projetar: J, howeAngulos: C, ventoLocal: G };
if (typeof module !== "undefined" && module.exports) module.exports = L;
else a.MadT3LLig = L;
})(typeof window !== "undefined" ? window : this);
