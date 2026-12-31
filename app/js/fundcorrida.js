/*RA:f0e3791ce1bce7bf0becba2b115516db:99b2cdb59714305e05e077797acb3018*/
(function (a) {
"use strict";
function b(Y, Z) { if (a[Y]) return a[Y]; if (typeof require === "function") { try { return require(Z); } catch (_) { } } return null; }
function c() { return b("FundDados", "./funddados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e() { return b("NativArmadura", "./nativarmadura.js"); }
function f() { return b("ConcViga", "./concviga.js"); }
function g() { return b("ConcDetalhe", "./concdetalhe.js"); }
function h(Y, Z) { var _ = c(); return _ ? _.v(Y, Z) : Z; }
function i(Y, Z) { if (Y == null || Y === "") return Z; var _ = Number(String(Y).replace(",", ".")); return isFinite(_) ? _ : Z; }
function j(Y, Z) { return (Math.round(Y * Math.pow(10, Z)) / Math.pow(10, Z)).toFixed(Z).replace(".", ","); }
function k(Y, Z) { return Math.ceil(Y / Z - 1e-7) * Z; }
function l(Y) { return Math.PI * Y * Y / 400; }
var m = [6.3, 8, 10, 12.5, 16, 20, 25];
var n = "Bastos, Sapatas de fundação (UNESP, 2023)";
function o(Y, Z, _) {
var $, aa = null;
for ($ = 0; $ < m.length; $++) {
var ba = m[$]; if (ba < Z - 1e-9) continue;
var ca = Math.min(_, Math.floor(l(ba) * 100 / Y + 1e-7)); if (!(ca > 0)) continue;
aa = { phi: ba, s: ca, As: l(ba) * 100 / ca };
if (ca >= h("espacamentoMinCm", 10)) return aa;
}
return aa;
}
function p(Y, Z) { return h("asMinSapataFracao", 0.001) * Y * Z; }
function q(Y, Z, _, $, aa) {
Y.premissa("Armadura mínima" + aa, "0,10 % de b·d = " + j(_, 2) + " " + $ + (_ > Z ? " (manda: o cálculo pede " + j(Z, 2) + ")" : " (o cálculo manda: " + j(Z, 2) + ")"), "escolha do OrçaPRO; a NBR 6118 não fixa mínimo para sapata");
}
function r(Y, Z, _, $, aa) {
var ba, ca = null;
for (ba = 0; ba < m.length; ba++) {
var da = m[ba]; if (da < $ - 1e-9) continue;
var ea = Z - 2 * _ - da / 10, fa = Math.max(2, Math.ceil(Y / l(da) - 1e-7), Math.ceil(ea / aa - 1e-7) + 1), ga = ea / (fa - 1);
ca = { phi: da, n: fa, s: ga, As: fa * l(da) };
if (ga >= h("espacamentoMinCm", 10) - 0.5) return ca;
}
return ca;
}
function s(Y) { var Z = f().material(Y, h("fykMPa", 500), {}); return Z && Z.ok !== false ? Z : null; }
function t(Y, Z) { return h("tauRd2Coef", 0.27) * (1 - Z / h("alphaV2Divisor", 250)) * Y.fcd; }
function u(Y) { return Math.min(Y, k(Math.max(Y * h("h0FracaoH", 1 / 3), h("h0MinimoCm", 15)), 5)); }
function v(Y, Z, _, $, aa) {
Y.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
Y.premissa("Tensão admissível do solo", j(aa, 0) + " kPa (informada: conferir com o laudo)", "projetista");
Y.premissa("Concreto e aço", "C" + _ + ", CA-50", "projetista");
Y.premissa("Cobrimento", j($, 1) + " cm", $ === h("cobrimentoCm", 4.5) ? (c() ? c().fonteDe("cobrimentoCm") : "") : "projetista");
Y.premissa("γf, γc, γs", j(h("gammaF", 1.4), 2) + " / " + j(h("gammaC", 1.4), 2) + " / " + j(h("gammaS", 1.15), 2), "NBR 6118 (citada pela apostila)");
if (!(Z.opc && Z.opc.recalqueConferido)) Y.pendencia("Recalque não calculado: conferir o estado-limite de serviço com o laudo.");
}
function w(Y, Z, _, $) { return i(Y[Z], 0) + i(Y[_], 0) * $ / 100; }
function x(Y, Z, _, $, aa) {
var ba = Y * (1 + (aa || 0));
return Math.max((ba + Math.sqrt(ba * ba + 24 * $ * Z * Y * _)) / (2 * $ * Z), 6 * _);
}
var y = "Punção: a parcela do momento transferido (K·MSd/(Wp·d), NBR 6118 19.5.2.2) não foi somada.";
function z(Y) {
var Z = d(), _ = Y.parede || {}, $ = Y.cargas || {}, aa = Y.solo || {}, ba = Y.mat || {}, ca = Y.geo || {}, da = Y.opc || {};
var ea = i(_.ap, 0), fa = i($.N, 0), ga = i(aa.sigmaAdm, 0), ha = i(ba.fck, 25);
if (!(ea > 0)) return Z.invalido("corrida", "Informe a espessura da parede.");
if (!(fa > 0)) return Z.invalido("corrida", "Informe a carga por metro de parede (kN/m).");
if (!(ga > 0)) return Z.invalido("corrida", "Informe a tensão admissível do solo (σadm, do laudo).");
var ia = s(ha); if (!ia) return Z.invalido("corrida", "fck fora do intervalo do motor (C20 a C50).");
var ja = i(ba.cob, h("cobrimentoCm", 4.5)), ka = h("gammaF", 1.4), la = h("rigidezDivisor", 3), ma = da.comportamento || "auto";
var na = i(da.kmaj, h("kmajFlexivel", 1.05)), oa = i(_.phiSapata, 8);
var pa = Math.abs(i($.Mp, 0)), qa = i($.L, 0), ra = pa > 0 && qa > 0 ? 6 * pa / (qa * qa) : 0, sa = fa + ra;
var ta = Math.abs(i($.M, 0)), ua = ta / sa * 100;
var va = i(ca.A, 0) || Math.max(k(ua > 0 ? x(na * sa, 100, ua, ga / 1e4, 0) : na * sa / ga * 100, 5), h("dimensaoMinimaCm", 60));
var wa = 1 + 6 * ua / va, xa = sa * wa;
var ya = (va - ea) / 2; if (!(ya > 0)) return Z.invalido("corrida", "A largura da sapata precisa ser maior que a parede.");
var za = i(_.phi, 0), Aa = za > 0 ? f().ancoragemNecessaria(za, ia, 1, 1, { gancho: da.gancho !== false }).lbNec : 0;
function Ba(Ra) {
var Sa = Ra - ja - oa / 20 - 0.05, Ta = Ra >= (va - ea) / la - 1e-9;
var Ua = xa / 2 * (1 - ea / va), Va = xa * (va - ea) / 800, Wa = Ta ? ka * xa * (va - ea) / (8 * Sa) / ia.fyd : ka * Va * 100 / (0.85 * Sa * ia.fyd), Xa = Wa;
Wa = Math.max(Xa, p(100, Sa));
var Ya = o(Math.max(Wa, 0.1), oa, h("espacamentoMaxCm", 20));
var Za = 0.25 * ia.fctd * Math.max(1, 1.6 - Sa / 100) * (1.2 + 40 * Math.min(0.02, (Ya ? Ya.As : Wa) / (100 * Sa))) * 100 * Sa;
return { h: Ra, d: Sa, rigida: Ta, T: Ta ? xa * (va - ea) / (8 * Sa) : null, V: Ua, M: Va, AsCalc: Xa, As: Wa, barras: Ya, VRd1: Za, VSd: ka * Ua };
}
var Ca = i(ca.h, 0), Da = Ca > 0;
if (!Da) {
var Ea = ma !== "flexivel";
Ca = Ea ? k(Math.max((va - ea) / la, (va - ea) / 4 + ja + 1, Aa + ja + 1, 20), 5) : k(Math.max(ya / 2, Aa + ja + 1, 15), 5);
if (ma === "flexivel") while (Ba(Ca).VSd > Ba(Ca).VRd1 && Ca < 200) Ca += 5;
}
var Fa = Ba(Ca); if (!(Fa.d > 0)) return Z.invalido("corrida", "Altura menor que o cobrimento.");
var Ga = i(ca.d, Fa.d); if (i(ca.d, 0) > 0) { Fa = Ba(Ca); Fa.d = Ga; Fa.AsCalc = Fa.rigida ? ka * xa * (va - ea) / (8 * Ga) / ia.fyd : ka * Fa.M * 100 / (0.85 * Ga * ia.fyd); Fa.As = Math.max(Fa.AsCalc, p(100, Ga)); Fa.T = Fa.rigida ? xa * (va - ea) / (8 * Ga) : null; Fa.barras = o(Fa.As, oa, h("espacamentoMaxCm", 20)); }
var Ha = Math.max(0.2 * Fa.As, 0.9), Ia = o(Ha, 5, 33), Ja = i(ca.h0, 0) || u(Ca);
var Ka = Z.novo("corrida");
v(Ka, Y, ha, ja, ga);
Ka.premissa("Faixa calculada", "1 m de comprimento de parede; carga centrada", n);
Ka.premissa("Peso próprio e solo (Kmaj)", j(na, 2), n);
Ka.premissa("Comportamento", Fa.rigida ? "rígida (h ≥ (A − ap)/3): método das bielas" : "flexível: momento no eixo e cortante na face da parede", n);
var La = na * sa / (va / 100), Ma = La * wa;
if (ra > 0) Ka.ver("Momento no plano da parede: comprimento todo comprimido (6·M/L² ≤ N)", ra, fa, "kN/m", { fonte: "e ≤ L/6 na direção da parede", obs: ra > fa ? "a ponta da sapata levanta: aumente o comprimento ou a carga" : "" });
if (pa > 0 && !(qa > 0)) Ka.ver("Momento no plano da parede sem o comprimento do trecho", 1, 0, "", { obs: "informe o comprimento L da parede" });
if (ra > 0) Ka.premissa("Momento no plano da parede", "+" + j(ra, 1) + " kN/m (6·M/L², ponta do trecho, aplicado ao comprimento todo)", "estática");
if (ua > 0) {
Ka.premissa("Momento transversal", "e = " + j(ua, 1) + " cm; armadura com a pressão máxima uniforme (a favor da segurança)", "estática");
if (fa > ra) Ka.ver("Excentricidade no núcleo (e ≤ A/6)", ta / (fa - ra) * 100, va / 6, "cm", { fonte: "base toda comprimida" + (ra > 0 ? ", na ponta com N − 6·M/L²" : "") });
}
Ka.ver("Tensão no solo", Ma, ga, "kPa", { fonte: ua > 0 ? "σmáx = Kmaj·N/A·(1 + 6e/A)" : "σ = Kmaj·N/A por metro" });
Ka.ver("Largura mínima", h("dimensaoMinimaCm", 60), va, "cm", { norma: "NBR 6122", item: "7.7.1" });
if (Fa.rigida) Ka.ver("Bielas: altura útil mínima (A − ap)/4", (va - ea) / 4, Ga, "cm", { fonte: n + " eq. 1.31" });
Ka.ver("Armadura principal", Fa.As, Fa.barras ? Fa.barras.As : 0, "cm²/m", { fonte: Fa.As > Fa.AsCalc ? "mínimo de 0,10 % de b·d" : Fa.rigida ? "T = N(A − ap)/(8d)" : "As = Md/(0,85·d·fyd)" });
q(Ka, Fa.AsCalc, p(100, Ga), "cm²/m", "");
Ka.ver("Armadura de distribuição", Ha, Ia ? Ia.As : 0, "cm²/m", { fonte: "0,9 cm²/m ou As/5" });
var Na = ka * xa / (2 * (ea + 100) * Ga), Oa = t(ia, ha);
Ka.ver("Compressão diagonal (contorno C)", Na * 10, Oa * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
if (!Fa.rigida) Ka.ver("Cortante na face da parede (sem estribo)", Fa.VSd, Fa.VRd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", fonte: "VRd1 = τRd·k·(1,2 + 40ρ1)·bw·d" });
if (za > 0) Ka.ver("Ancoragem das barras da parede", Aa, Ga, "cm", { norma: "NBR 6118", item: "9.4.2" });
else Ka.pendencia("Ancoragem das barras verticais da parede não conferida (informe a bitola).");
var Pa = A({ A: va, h: Ca, h0: Ja, d: Ga, ap: ea, cob: ja, b: Fa.barras, dist: Ia });
var Qa = (va * Ja + (Ca - Ja) * (va + ea + 6) / 2) / 1e4;
return Ka.fechar({ tipo: "corrida", assinatura: Z.assinatura(Y), rigida: Fa.rigida, dims: { A: va, h: Ca, h0: Ja, d: Ga, ap: ea, c: ya, cob: ja }, esforcos: { T: Fa.T, V: Fa.V, M: Fa.M, sMed: La, sMax: Ma, e: ua, Neq: xa, tau: Na * 10 },
As: Fa.As, AsCalc: Fa.AsCalc, barras: Fa.barras, AsDist: Ha, dist: Ia, detalhe: Pa,
quantitativos: { concretoM3m: Qa, formaM2m: 2 * Ja / 100, acoKgm: Pa.tabela ? Pa.tabela.totalKg / 2 : null } });
}
function A(Y) {
var Z = e(), _ = [], $ = 200, aa = Y.b, ba = Y.dist, ca = g();
var da = Y.cob + aa.phi / 20, ea = Math.max(0, Math.min(Y.h0 - 10, Y.h0 - 2 * Y.cob));
var fa = Math.floor($ / aa.s) || 1, ga = [], ha;
for (ha = 0; ha < fa; ha++) ga.push([0, da, -$ / 2 + aa.s / 2 + ha * aa.s]);
_.push(Z.posicao({ id: "N1", elemento: "Sapata corrida", nome: "principal c/" + aa.s + " (2 m)", phi: aa.phi, pontos: Z.barraComGanchos("x", Y.A - 2 * Y.cob, ea), copias: ga }));
var ia = Y.A - 2 * Y.cob - ba.phi / 10, ja = Math.max(2, Math.ceil(ia / ba.s - 1e-7) + 1);
_.push(Z.posicao({ id: "N2", elemento: "Sapata corrida", nome: "distribuição c/" + ba.s, phi: ba.phi, pontos: [[0, da + aa.phi / 20 + ba.phi / 20, -$ / 2 + Y.cob], [0, da + aa.phi / 20 + ba.phi / 20, $ / 2 - Y.cob]], copias: Z.distribuir(ja, ia).map(function (ma) { return [ma, 0, 0]; }) }));
var ka = Y.ap + 6;
var la = { posicoes: _, tabela: ca ? ca.tabelaAco(_) : null, comprimento: $ };
la.concreto = [{ tipo: "prisma", base: Z.ret(Y.A, $), y0: 0, y1: Y.h0 }, { tipo: "prisma", base: Z.ret(Y.A, $), topo: Z.ret(ka, $), y0: Y.h0, y1: Y.h }, { tipo: "prisma", base: Z.ret(Y.ap, $), y0: Y.h, y1: Y.h + 60, esboco: true }];
return la;
}
function B(Y, Z) {
var _ = Z.m, $ = h("gammaF", 1.4), aa = Z.h - Z.cob - 0.5, ba = (Z.A1 - Z.bw) / 2 + h("cebSecaoFracaoAp", 0.15) * Z.bw;
var ca = Z.Req || Z.R1, da = ca / (Z.A1 * Z.B1), ea = da * ba * ba * Z.B1 / 2, fa = $ * ea / (h("cebBracoZ", 0.85) * aa * _.fyd), ga = Math.max(fa, p(Z.B1, aa));
var ha = r(Math.max(ga, 0.1), Z.B1, Z.cob, 8, h("espacamentoMaxCm", 20));
var ia = Math.max(0.2 * ga / (Z.B1 / 100), 0.9), ja = o(ia, 5, 33);
Y.ver("Sapata P1: rígida (h ≥ (A1 − bw)/3)", (Z.A1 - Z.bw) / 3, Z.h, "cm", { norma: "NBR 6118", item: "22.6.1", soAviso: true });
Y.ver("Sapata P1: armadura principal (paralela à divisa)", ga, ha.As, "cm²", { fonte: ga > fa ? "mínimo de 0,10 % de b·d" : n + " 1.10.4" });
q(Y, fa, p(Z.B1, aa), "cm²", " da sapata P1");
var ka = $ * ca / (2 * Z.B1 * aa);
Y.ver("Sapata P1: compressão diagonal nas faces da viga", ka * 10, t(_, Z.fck) * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1", fonte: "contorno = as duas faces da viga (adotado pelo OrçaPRO)" });
return { d: aa, xA: ba, M: ea, AsCalc: fa, As: ga, barras: ha, dist: ja, AsDist: ia };
}
function C(Y) {
var Z = d(), _ = Y.p1 || {}, $ = Y.p2 || {}, aa = Y.solo || {}, ba = Y.mat || {}, ca = Y.geo || {}, da = Y.opc || {};
var ea = i(_.ap, 0), fa = i(_.bp, 0), ga = i(_.N, 0), ha = i($.ap, 0), ia = i($.bp, 0), ja = i($.N, 0);
var ka = i(Y.z, 0), la = i(Y.folga, 2.5), ma = i(aa.sigmaAdm, 0), na = i(ba.fck, 25);
if (!(ea > 0 && fa > 0 && ha > 0 && ia > 0)) return Z.invalido("divisa", "Informe os lados dos dois pilares.");
if (!(ga > 0 && ja > 0)) return Z.invalido("divisa", "Informe a carga vertical característica dos dois pilares.");
if (!(ka > 0)) return Z.invalido("divisa", "Informe a distância entre os eixos dos pilares.");
if (!(ma > 0)) return Z.invalido("divisa", "Informe a tensão admissível do solo (σadm, do laudo).");
var oa = s(na); if (!oa) return Z.invalido("divisa", "fck fora do intervalo do motor (C20 a C50).");
var pa = i(ba.cob, 4), qa = h("gammaF", 1.4), ra = i(da.kmaj, h("kmajRigida", 1.1)), sa = ma / 1e4;
var ta = i(da.hMom, 0) || i(ca.h, 0) || 60, ua = w(_, "M", "H", ta) * 100, va = Math.abs(w(_, "Mt", "Ht", ta)) * 100;
function wa(Ab, Bb) { var Cb = va / Ab; return Cb > 0 ? x(ra * Ab, Bb, Cb, sa, 0) : ra * Ab / sa / Bb; }
var xa = 1.2 * ga, ya = i(ca.B1, 0), za = 0, Aa = 0, Ba;
for (Ba = 0; Ba < 40; Ba++) {
var Ca = i(ca.B1, 0) || k(Math.sqrt(ra * xa / sa / 2), 5);
Aa = Ca / 2 - fa / 2 - la;
if (!(ka - Aa > 0)) return Z.invalido("divisa", "Os pilares estão perto demais para uma viga de equilíbrio: use sapata associada.");
var Da = (ga * ka - ua) / (ka - Aa); ya = Ca;
if (!(Da > 0)) return Z.invalido("divisa", "O momento do pilar P1 passa do que o peso dele equilibra: revise as cargas.");
if (xa >= 0.95 * Da - 1e-6 && xa <= 1.05 * Da + 1e-6) { za = Da; break; }
xa = Da;
}
if (!za) return Z.invalido("divisa", "A iteração da sapata de divisa não convergiu: informe o lado B1.");
var Ea = k(wa(za, ya), 5), Fa = va / za, Ga = 1 + 6 * Fa / Ea;
var Ha = i(ca.bw, 0) || Math.max(25, k(ea + 5, 5));
var Ia = i(ca.h, 0) || k(Math.max((Ea - Ha) / 3, 40), 5), Ja = i(ca.h, 0) > 0;
var Ka = za / ya, La = ga / fa, Ma = fa * (Ka - La), Na = fa * fa / 2 * (Ka - La), Oa = Ka * ya - La * fa;
var Pa = La * fa / Ka, Qa = Ka * ya * ya / 2 - La * fa * (ya - fa / 2);
function Ra(Ab, Bb) { var Cb = Ka * Math.pow(Math.min(Ab, ya), 2) / 2 - (Ab > ya ? Ka * ya * (ya - Ab) : 0); Cb -= Ab < fa ? La * Ab * Ab / 2 : La * fa * (Ab - fa / 2); return Cb + (Ab > fa / 2 || (Bb && Ab === fa / 2) ? ua : 0); }
var Sa = Pa <= ya ? Ka * Pa * Pa / 2 - La * fa * (Pa - fa / 2) : Qa, Ta = 0, Ua = Pa;
if (ua) {
Sa = 0; [fa / 2, fa, Math.min(Pa, ya), ya].forEach(function (Ab) { [Ra(Ab, false), Ra(Ab, true)].forEach(function (Bb) { if (Bb < Sa) { Sa = Bb; Ua = Ab; } if (Bb > Ta) Ta = Bb; }); });
}
var Va = qa * Math.abs(Sa), Wa = qa * Math.max(Math.abs(Ma), Math.abs(Oa)), Xa = i(_.phi, 12.5);
function Ya(Ab, Bb) {
var Cb = Bb - 5, Db = { bw: Ab, h: Bb, d: Cb, dl: 5 }, Eb = f().flexao(Db, Math.max(Va, qa * Ta), oa), Fb = f().asMin(Db, oa), Gb = f().cisalhamento(Db, Wa, oa);
return { d: Cb, fl: Eb, min: Fb, cs: Gb, sec: Db };
}
var Za = Ya(Ha, Ia), _a = 0;
while (_a++ < 30 && !Ja && (!Za.fl.ok || Za.fl.dupla || !Za.cs.ok)) { if (!i(ca.bw, 0) && Ha < Ia / 2) Ha += 5; else Ia += 5; Za = Ya(Ha, Ia); }
if (!Za.fl.ok) return Z.invalido("divisa", "A viga de equilíbrio não comporta o momento: " + Za.fl.motivo);
var $a = Ta > 0 ? f().flexao(Za.sec, qa * Ta, oa) : null, ab = ua ? f().flexao(Za.sec, Va, oa) : Za.fl;
var bb = Za.d, cb = Math.max(ab.ok ? ab.As : Za.fl.As, Za.min.As), db = Math.max(Za.min.AsRho, $a && $a.ok ? $a.As : 0), eb = 0.4 * cb;
var fb = f().pele(Ha, Ia, bb, Ia - 2 * 6);
var gb = Z.novo("divisa");
v(gb, Y, na, pa, ma);
gb.premissa("Peso próprio e solo (Kmaj)", j(ra, 2), n);
gb.premissa("Esquema", "viga de equilíbrio (alavanca) ligando o pilar de divisa P1 ao pilar interno P2; reação do solo uniforme na sapata de divisa", n);
if (ua || va) {
gb.premissa("Momentos de P1 na base", "na direção da viga " + j(ua / 100, 1) + " kN·m (entra em R1 e no diagrama); paralelo à divisa " + j(va / 100, 1) + " kN·m (excentricidade na sapata)", "estática");
gb.pendencia(y);
}
if (va) gb.ver("Sapata P1: excentricidade no núcleo (e ≤ A1/6)", Fa, Ea / 6, "cm", { fonte: "base toda comprimida" });
gb.ver("Tensão no solo sob a sapata de divisa", ra * za / (Ea * ya) * 1e4 * Ga, ma, "kPa", { fonte: va ? "σ = Kmaj·R1/(A1·B1)·(1 + 6e/A1)" : "σ = Kmaj·R1/(A1·B1)" });
gb.ver("Relação A1/B1", Ea / ya, 3, "", { soAviso: true, fonte: n + " 1.10.2" });
gb.ver("Largura da viga (bw ≥ ap1 + 5 cm)", ea + 5, Ha, "cm", { fonte: n + " 1.10.3" });
if (Za.cs.ok) gb.ver("Viga: biela comprimida (VSd ≤ VRd2)", Wa, Za.cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
else gb.ver("Viga: biela comprimida (VSd ≤ VRd2)", Wa, Za.cs.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: Za.cs.motivo });
gb.ver("Viga: seção sem armadura dupla (x/d ≤ 0,45)", Za.fl.dupla ? 1 : 0, 0, "", { soAviso: true });
var hb = f().ancoragemNecessaria(Xa, oa, 1, 1, { gancho: da.gancho !== false }).lbNec;
gb.ver("Ancoragem das barras do pilar na viga", hb, bb, "cm", { norma: "NBR 6118", item: "9.4.2" });
var ib = D(cb, Ha, pa, 10), jb = D(db, Ha, pa, 10), kb = D(eb, Ha, pa, 8);
gb.ver("Viga: armadura superior", cb, ib.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
gb.ver("Viga: armadura inferior" + ($a ? "" : " (mínima)"), db, jb.As, "cm²", { norma: "NBR 6118", item: "17.3.5.2.1" });
var lb = Za.cs.ok ? E(Za.cs.AswS, Ha, Za.cs.smax, Za.cs.stmax, pa) : null;
var mb = f().cisalhamento(Za.sec, qa * Math.abs(Oa), oa), nb = mb.ok ? E(mb.AswS, Ha, mb.smax, mb.stmax, pa) : null;
if (lb) gb.ver("Viga: estribos sobre a sapata de divisa", Za.cs.AswS, lb.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else gb.ver("Viga: estribos sobre a sapata de divisa", Za.cs.AswS || 1, 0, "cm²/m", { obs: "aumente a seção" });
if (nb) gb.ver("Viga: estribos no vão", mb.AswS, nb.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" });
if (fb.necessaria) gb.premissa("Armadura de pele", j(fb.AsFace, 2) + " cm² por face (h > 60 cm)", "NBR 6118 17.3.5.2.3");
var ob = B(gb, { m: oa, fck: na, h: Ia, cob: pa, A1: Ea, B1: ya, R1: za, Req: za * Ga, bw: Ha });
var pb = za - ga, qb = pb > 0 ? ja - pb / 2 : ja - pb, rb = b("FundSapata", "./fundsapata.js");
var sb = rb.calcular({ pilar: { ap: ha, bp: ia, phi: Xa, gancho: da.gancho !== false }, cargas: { N: qb, MA: i($.M, 0), MB: i($.Mt, 0), HA: i($.H, 0), HB: i($.Ht, 0) }, solo: { sigmaAdm: ma }, mat: { fck: na, cob: pa }, geo: {}, opc: { kmaj: ra, recalqueConferido: true } });
gb.premissa("Alívio do pilar interno", "N2 − ΔN/2 = " + j(qb, 1) + " kN (ΔN = R1 − N1 = " + j(pb, 1) + " kN)", n + " 1.10.7");
if (!sb.ok) gb.ver("Sapata P2", 1, 0, "", { obs: sb.motivo });
else sb.verificacoes.forEach(function (Ab) { gb.ver("Sapata P2: " + Ab.nome, Ab.solicitante, Ab.resistente, Ab.unidade, { norma: Ab.norma, item: Ab.item, fonte: Ab.fonte, obs: Ab.obs, soAviso: Ab.sit === "atencao", ressalva: Ab.sit === "atencao" }); });
gb.pendencia("Detalhe dos laços e cobrimento do diagrama de momentos da viga: conferir no projeto executivo.");
if (!da.hMom && (i(_.H, 0) || i(_.Ht, 0)) && Math.abs(Ia - ta) > 0.5) { var tb = {}, ub; for (ub in da) tb[ub] = da[ub]; tb.hMom = Ia; var vb = {}; for (ub in Y) vb[ub] = Y[ub]; vb.opc = tb; vb._orig = Y; return C(vb); }
var wb = H({ A1: Ea, B1: ya, h: Ia, d: bb, bw: Ha, cob: pa, ap1: ea, bp1: fa, ap2: ha, bp2: ia, z: ka, f: la, e1: Aa, barTop: ib, barInf: jb, barCost: kb, est1: lb, est2: nb, pele: fb, s1: ob, s2: sb });
var xb = u(Ia), yb = (Ea * ya * Ia) / 1e6, zb = Ha * Ia * Math.max(0, ka - (ya - fa / 2 - la) - (sb.ok ? sb.dims.A / 2 : 0)) / 1e6;
return gb.fechar({ tipo: "divisa", assinatura: Z.assinatura(Y._orig || Y), dims: { A1: Ea, B1: ya, h: Ia, h0: xb, d: bb, bw: Ha, e1: Aa, z: ka, f: la, ap1: ea, bp1: fa, ap2: ha, bp2: ia, cob: pa }, R1: za, dN: pb, N2r: qb,
esforcos: { V1L: Ma, M1L: Na + ua, V2L: Oa, M2L: Qa + ua, xmax: Ua, Mmax: Sa, Mpos: Ta, M1: ua, p: Ka, q1: La },
viga: { AsTop: cb, AsInf: db, AsCost: eb, Asw1: Za.cs.ok ? Za.cs.AswS : null, Asw2: mb.ok ? mb.AswS : null, top: ib, inf: jb, cost: kb, est1: lb, est2: nb, pele: fb },
sapata1: ob, sapata2: sb, detalhe: wb,
quantitativos: { concretoM3: yb + zb + (sb.ok ? sb.quantitativos.concretoM3 : 0), acoKg: wb.tabela ? wb.tabela.totalKg : null } });
}
function D(Y, Z, _, $) {
var aa, ba = Z - 2 * _ - 1.3, ca = null;
for (aa = 0; aa < m.length; aa++) {
var da = m[aa]; if (da < $ - 1e-9) continue;
var ea = Math.max(2, Math.ceil(Y / l(da) - 1e-7)), fa = Math.max(2, Math.floor((ba + 2) / (da / 10 + 2)));
ca = { n: ea, phi: da, As: ea * l(da), camadas: Math.ceil(ea / fa) };
if (ea <= fa) return ca;
}
return ca;
}
function E(Y, Z, _, $, aa) {
var ba, ca = [5, 6.3, 8, 10, 12.5], da;
for (ba = 2; ba <= 12; ba += 2) {
var ea = (Z - 2 * aa - 0.8) / (ba - 1); if (ea > $ + 1e-9) continue;
for (da = 0; da < ca.length; da++) {
var fa = ca[da], ga = Math.floor(Math.min(_, ba * l(fa) * 100 / Y) * 2) / 2;
if (ga >= h("estriboEspMinCm", 7)) return { ramos: ba, phi: fa, s: ga, AswS: ba * l(fa) * 100 / ga };
}
}
return null;
}
function F(Y, Z, _, $) {
var aa = {}, ba; for (ba in Y) aa[ba] = Y[ba];
if (Y.barras) aa.barras = Y.barras.map(function (ca) { return ca.map(function (da) { return [da[0] + Z, da[1] + _, da[2] + $]; }); });
else aa.copias = Y.copias.map(function (ca) { return [ca[0] + Z, ca[1] + _, ca[2] + $]; });
return aa;
}
function G(Y, Z) {
var _ = e(), $ = Z.x1 - Z.x0 - 2 * Z.cob, aa = (Z.x0 + Z.x1) / 2, ba = Z.bw / 2 - Z.cob - 1.2;
function ca(fa, ga) { return _.distribuir(fa, 2 * ba).map(function (ha) { return [aa, ga, ha]; }); }
function da(fa, ga, ha, ia, ja, ka) {
var la = Math.ceil(ha.n / ha.camadas), ma, na = ha.n, oa = [];
for (ma = 0; ma < ha.camadas; ma++) { var pa = Math.min(la, na); na -= pa; oa = oa.concat(ca(pa, ia + ma * ja)); }
Y.push(_.posicao({ id: fa, elemento: Z.elemento, nome: ga, phi: ha.phi, pontos: ka ? _.barraComGanchos("x", $, ka).map(function (qa) { return [qa[0], qa[1] * (ja < 0 ? -1 : 1), qa[2]]; }) : [[-$ / 2, 0, 0], [$ / 2, 0, 0]], copias: oa }));
}
da("V1", "viga: superior " + Z.top.n + "φ" + j(Z.top.phi, 1), Z.top, Z.h - Z.cob - 1.2, -(Z.top.phi / 10 + 2), Math.min(30, Z.h - 2 * Z.cob - 6));
da("V2", "viga: inferior", Z.inf, Z.cob + 1.2, Z.inf.phi / 10 + 2, 0);
function ea(fa, ga, ha, ia, ja) {
if (!ha || ja - ia < 1) return;
var ka = Math.max(1, Math.floor((ja - ia) / ha.s) + 1), la = [], ma, na = Z.bw, oa;
var pa = _.estriboRet(na, Z.h, Z.cob, ha.phi, "zy"), qa = [];
for (ma = 0; ma < ka; ma++) qa.push([ia + ma * ha.s, Z.h / 2, 0]);
Y.push(_.posicao({ id: fa, elemento: Z.elemento, nome: ga + " " + ha.ramos + " ramos φ" + j(ha.phi, 1) + " c/" + j(ha.s, 1), phi: ha.phi, pontos: pa.pontos, comprimentoCm: pa.comprimentoCm, copias: qa }));
if (ha.ramos > 2) {
var ra = _.distribuir(ha.ramos, Z.bw - 2 * Z.cob - 1).slice(1, -1); la = [];
for (ma = 0; ma < ka; ma++) for (oa = 0; oa < ra.length; oa++) la.push([ia + ma * ha.s, 0, ra[oa]]);
Y.push(_.posicao({ id: fa + "r", elemento: Z.elemento, nome: "ramos internos", phi: ha.phi, pontos: [[0, Z.cob, 0], [0, Z.h - Z.cob, 0]], copias: la }));
}
}
ea("V3", "estribo sobre a sapata", Z.est1, Z.x0 + Z.cob, Z.xs);
ea("V4", "estribo do vão", Z.est2 || Z.est1, Z.xs + (Z.est2 ? Z.est2.s : 10), Z.x1 - Z.cob);
}
function H(Y) {
var Z = e(), _ = g(), $ = [], aa = -Y.bp1 / 2 - Y.f, ba = aa + Y.B1 / 2, ca = u(Y.h);
var da = Y.s2 && Y.s2.ok ? Y.s2.dims.A : Y.ap2 + 100, ea = Y.s2 && Y.s2.ok ? Y.s2.dims.h : Y.h;
var fa = Y.cob + Y.s1.barras.phi / 20, ga = Math.max(0, ca - 10);
$.push(Z.posicao({ id: "N1", elemento: "Sapata P1", nome: "principal c/" + j(Y.s1.barras.s, 1), phi: Y.s1.barras.phi, pontos: Z.barraComGanchos("z", Y.A1 - 2 * Y.cob, ga), copias: Z.distribuir(Y.s1.barras.n, Y.B1 - 2 * Y.cob - 1).map(function (pa) { return [ba + pa, fa, 0]; }) }));
var ha = Math.max(2, Math.ceil((Y.A1 - 2 * Y.cob) / Y.s1.dist.s) + 1);
$.push(Z.posicao({ id: "N2", elemento: "Sapata P1", nome: "distribuição c/" + Y.s1.dist.s, phi: Y.s1.dist.phi, pontos: [[-(Y.B1 / 2 - Y.cob), 0, 0], [Y.B1 / 2 - Y.cob, 0, 0]], copias: Z.distribuir(ha, Y.A1 - 2 * Y.cob - 1).map(function (pa) { return [ba, fa + Y.s1.barras.phi / 20 + Y.s1.dist.phi / 20, pa]; }) }));
G($, { elemento: "Viga de equilíbrio", x0: aa, x1: Y.z + Y.ap2 / 2, xs: aa + Y.B1, bw: Y.bw, h: Y.h, cob: Y.cob, top: Y.barTop, inf: Y.barInf, est1: Y.est1, est2: Y.est2 });
if (Y.pele.necessaria) {
var ia = Y.pele.nPorFace || 3, ja = [], ka;
for (ka = 1; ka <= ia; ka++) ja.push(Y.h * ka / (ia + 1));
var la = []; ja.forEach(function (pa) { la.push([(aa + Y.z) / 2, pa, -(Y.bw / 2 - Y.cob)], [(aa + Y.z) / 2, pa, Y.bw / 2 - Y.cob]); });
var ma = Y.z - aa - 2 * Y.cob;
$.push(Z.posicao({ id: "V5", elemento: "Viga de equilíbrio", nome: "pele", phi: Y.pele.phi || 8, pontos: [[-ma / 2, 0, 0], [ma / 2, 0, 0]], copias: la }));
}
if (Y.s2 && Y.s2.ok) Y.s2.detalhe.posicoes.forEach(function (pa, qa) { var ra = F(pa, Y.z, 0, 0); ra.id = "P2-" + (pa.id || qa + 1); ra.elemento = "Sapata P2"; $.push(ra); });
var na = 5;
var oa = [
{ tipo: "prisma", base: Z.ret(Y.B1, Y.A1, ba, 0), y0: 0, y1: ca },
{ tipo: "prisma", base: Z.ret(Y.B1, Y.A1, ba, 0), topo: Z.ret(Y.B1, Y.bw + 6, ba, 0), y0: ca, y1: Y.h },
{ tipo: "prisma", base: Z.ret(Y.z - (aa + Y.B1), Y.bw, (Y.z + aa + Y.B1) / 2, 0), y0: Y.h - Math.min(Y.h, ea), y1: Y.h },
{ tipo: "prisma", base: Z.ret(Y.bp1, Y.ap1, 0, 0), y0: Y.h, y1: Y.h + 50, esboco: true },
{ tipo: "prisma", base: Z.ret(Y.ap2, Y.bp2, Y.z, 0), y0: ea, y1: Y.h + 50, esboco: true }
];
if (Y.s2 && Y.s2.ok) Y.s2.detalhe.concreto.slice(0, 2).forEach(function (pa) { var qa = {}, ra; for (ra in pa) qa[ra] = pa[ra]; qa.base = pa.base.map(function (sa) { return [sa[0] + Y.z, sa[1]]; }); if (pa.topo) qa.topo = pa.topo.map(function (sa) { return [sa[0] + Y.z, sa[1]]; }); oa.push(qa); });
return { posicoes: $, tabela: _ ? _.tabelaAco($) : null, concreto: oa, lastro: na, xS1: ba, xDiv: aa, s2A: da, h2: ea };
}
function I(Y, Z, _) { return Math.max(0, Math.min(Y - Z / 2, _ - Y - Z / 2)); }
function J(Y, Z, _, $) { return I(Y, Z, _) < $ - 1e-9; }
function K(Y, Z, _, $, aa, ba, ca, da) {
var ea = { forma: "ret", posicao: "borda", c1: Z.ap, c2: Z.bp }, fa = Y.contorno(ea, _, $).u, ga = fa + 2 * aa;
var ha = Z.ap * Z.bp + 2 * _ * Z.ap + _ * Z.bp + Math.PI * _ * _ / 2 + aa * (2 * _ + Z.bp), ia = Math.max(0, ba - ca * ha);
var ja = ia / (ga * $);
Y.contorno(ea, _, $).termos[0].forEach(function (ka) { ja += ka.K * Math.abs(da[ka.eixo === "1" ? 0 : 1]) / (ka.Wp * $); });
return { tau: ja, u: ga, F: ia };
}
function L(Y) {
var Z = Y.x1 - Y.ap1 / 2, _ = Y.A - Y.x2 - Y.ap2 / 2, $ = Math.max(Z, _), aa = (Y.B - Math.min(Y.bp1, Y.bp2)) / 2;
return Y.h > 0 && !(Y.h >= 2 * $ / 3 - 0.1 && Y.h >= 2 * aa / 3 - 0.1);
}
var M = 3;
function N(Y, Z, _) { return { B1: 2 * Y / Z * (2 - 3 * _ / Z), B2: 2 * Y / Z * (3 * _ / Z - 1) }; }
function O(Y, Z, _) {
var $ = Y * (Z + _) / 2;
return { S: $, xc: Y * (Z + 2 * _) / (3 * (Z + _)), Ix: Y * Y * Y * (Z * Z + 4 * Z * _ + _ * _) / (36 * (Z + _)), It: Y * (Z * Z * Z + Z * Z * _ + Z * _ * _ + _ * _ * _) / 48 };
}
function P(Y) {
var Z = d(), _ = Y.p1 || {}, $ = Y.p2 || {}, aa = Y.solo || {}, ba = Y.mat || {}, ca = Y.geo || {}, da = Y.opc || {};
var ea = i(_.ap, 0), fa = i(_.bp, 0), ga = i(_.N, 0), ha = i($.ap, 0), ia = i($.bp, 0), ja = i($.N, 0);
var ka = i(Y.z, 0), la = i(Y.folga, NaN), ma = isFinite(la), na = i(aa.sigmaAdm, 0), oa = i(ba.fck, 25), pa = i(Y.qSobre, 0);
var qa = Y.forma === "trapezoidal", ra = !!Y.vr;
if (!(ea > 0 && fa > 0 && ha > 0 && ia > 0)) return Z.invalido("associada", "Informe os lados dos dois pilares.");
if (!(ga > 0 && ja > 0)) return Z.invalido("associada", "Informe a carga vertical característica dos dois pilares.");
if (!(ka > 0)) return Z.invalido("associada", "Informe a distância entre os eixos dos pilares.");
if (!(na > pa)) return Z.invalido("associada", "Informe a tensão admissível do solo (maior que a sobrecarga sobre a sapata).");
var sa = s(oa); if (!sa) return Z.invalido("associada", "fck fora do intervalo do motor (C20 a C50).");
var ta = i(ba.cob, 4), ua = h("gammaF", 1.4), va = pa > 0 ? 1 : i(da.kmaj, h("kmajRigida", 1.1));
var wa = i(da.hMom, 0) || i(ca.h, 0) || 60, xa = w(_, "M", "H", wa) * 100, ya = w($, "M", "H", wa) * 100;
var za = Math.abs(w(_, "Mt", "Ht", wa)) * 100, Aa = Math.abs(w($, "Mt", "Ht", wa)) * 100, Ba = za + Aa;
var Ca = ga + ja, Da = (ja * ka + xa + ya) / Ca, Ea = Ba / Ca;
var Fa, Ga = i(ca.A, 0), Ha, Ia, Ja, Ka, La, Ma, Na = (na - pa) / 1e4;
var Oa = k(Math.max(fa, ia) + 5, 5), Pa = ra ? (i(ca.bw, 0) || Oa) : 0;
function Qa(Ub) { return va * (Ca / Ub.S + Ca * Math.abs(Fa + Da - Ub.xc) * Math.max(Ub.xc, Ga - Ub.xc) / Ub.Ix + Ba * Math.max(Ub.B1, Ub.B2) / 2 / Ub.It); }
function Ra(Ub, Vb) { var Wb = O(Ga, Ub, Vb); Wb.B1 = Ub; Wb.B2 = Vb; return Wb; }
if (!qa) {
Fa = ma ? la + ea / 2 : 0;
if (!(Ga > 0)) {
Ga = ma ? k(2 * (Fa + Da), 5) : k(Math.max(5 * ka / 3, 2 * Math.max(Da + ea / 2 + 15, ka - Da + ha / 2 + 15)), 5);
}
if (!ma) Fa = Ga / 2 - Da;
Ka = Fa; La = Fa + ka; Ma = Ka + Da - Ga / 2;
if (!(Fa >= ea / 2 - 1e-9 && La + ha / 2 <= Ga + 1e-9)) return Z.invalido("associada", ma && !i(ca.A, 0) ? "Com o P1 na divisa, o retângulo centrado na resultante não alcança o P2 (o P2 precisa ser bem mais carregado): use a forma trapezoidal ou a viga de equilíbrio." : "O comprimento A não cobre os dois pilares.");
var Sa = i(ca.B, 0) || k(Math.max(Ea > 0 ? x(va * Ca, Ga, Ea, Na, 6 * Math.abs(Ma) / Ga) : va * Ca / (na - pa) * 1e4 / Ga * (1 + 6 * Math.abs(Ma) / Ga), Math.max(fa, ia) + 20, Pa ? Pa + 20 : 0, 60), 5);
Ha = Ia = Sa; Ja = Ra(Sa, Sa);
} else {
var Ta = ma ? la : i(Y.sobra1, 40), Ua = i(Y.sobra2, NaN);
Fa = Ta + ea / 2;
function razao(Ub) { return (Fa + Da) / Ub; }
if (!(Ga > 0)) {
var Va = isFinite(Ua) ? [Ua] : [40, 30, 20, 15, 10, 50, 60, 80, 100, 130, 160, 200, 250, 300], Wa;
for (Wa = 0; Wa < Va.length; Wa++) { var Xa = k(Fa + ka + ha / 2 + Va[Wa], 5); if (razao(Xa) >= 0.345 && razao(Xa) <= 0.655) { Ga = Xa; break; } }
if (!(Ga > 0)) Ga = k(Fa + ka + ha / 2 + Va[0], 5);
}
Ka = Fa; La = Fa + ka;
if (!(La + ha / 2 <= Ga + 1e-9)) return Z.invalido("associada", "O comprimento A não cobre os dois pilares.");
var Ya = Fa + Da, Za = i(ca.B1, 0), _a = i(ca.B2, 0);
if (!(Za > 0 && _a > 0)) {
if (!(Ya > Ga / 3 + 1e-9 && Ya < 2 * Ga / 3 - 1e-9)) return Z.invalido("associada", "O centro de carga (a " + j(Ya, 0) + " cm da ponta do P1) caiu fora do terço médio do comprimento (" + j(Ga / 3, 0) + " a " + j(2 * Ga / 3, 0) + " cm): não existe trapézio. Mude o comprimento A ou as sobras, ou use a viga de equilíbrio.");
var $a = va * Ca / Na, ab = 0, bb;
do {
bb = N($a, Ga, Ya);
Ha = Za || k(Math.max(bb.B1, fa + 10, Pa ? Pa + 20 : 0), 5); Ia = _a || k(Math.max(bb.B2, ia + 10, Pa ? Pa + 20 : 0), 5);
Ja = Ra(Ha, Ia); $a *= 1.02;
} while (Qa(Ja) > Na + 1e-9 && ++ab < 200);
} else { Ha = Za; Ia = _a; Ja = Ra(Ha, Ia); }
Ma = Ya - Ja.xc;
if (!(Math.min(Ha, Ia) >= 0)) return Z.invalido("associada", "Larguras inválidas.");
}
var cb = (Ia - Ha) / Ga, db = function (Ub) { return Ha + cb * Math.max(0, Math.min(Ga, Ub)); }, eb = Math.max(Ha, Ia), fb = Math.min(Ha, Ia);
if (ra && !(fb > Pa)) return Z.invalido("associada", "A viga de rigidez (" + j(Pa, 0) + " cm) não cabe na largura da sapata (" + j(fb, 0) + " cm).");
var gb = Ga - La - ha / 2, hb = Ka - ea / 2, ib = Math.max(hb, gb), jb = (eb - Math.min(fa, ia)) / 2;
var kb, lb, mb;
if (ra) {
kb = i(ca.h, 0) || k(Math.max((eb - Pa) / 3, 25), 5); lb = kb - ta - 1;
mb = kb >= (eb - Pa) / 3 - 1e-9;
} else {
kb = i(ca.h, 0) || k(Math.max(2 * ib / 3, 2 * jb / 3, 40), 5); lb = kb - ta - 1;
mb = kb >= 2 * ib / 3 - 1e-9 && kb >= 2 * jb / 3 - 1e-9;
}
if (!(lb > 0)) return Z.invalido("associada", "Altura menor que o cobrimento.");
var nb = Ca / Ja.S - Ca * Ma * Ja.xc / Ja.Ix, ob = Ca * Ma / Ja.Ix;
var pb = nb * Ha, qb = nb * cb + ob * Ha, rb = ob * cb;
function sb(Ub, Vb) { return pb * Ub + qb * Ub * Ub / 2 + rb * Ub * Ub * Ub / 3 - (Ub > Ka + (Vb || 0) * 1e-6 ? ga : 0) - (Ub > La + (Vb || 0) * 1e-6 ? ja : 0); }
function tb(Ub, Vb) { return pb * Ub * Ub / 2 + qb * Ub * Ub * Ub / 6 + rb * Ub * Ub * Ub * Ub / 12 - ga * Math.max(0, Ub - Ka) - ja * Math.max(0, Ub - La) + (Ub > Ka + (Vb || 0) * 1e-6 ? xa : 0) + (Ub > La + (Vb || 0) * 1e-6 ? ya : 0); }
var ub, vb = 0, wb = 0, xb = 0, yb = null, zb = Ga / 2000, Ab = [];
for (ub = 0; ub <= Ga + 1e-9; ub += zb) { var Bb = tb(ub); if (Bb < vb) { vb = Bb; yb = ub; } if (Bb > wb) wb = Bb; }
for (ub = 0; ub <= 200; ub++) Ab.push([Ga * ub / 200, tb(Ga * ub / 200)]);
var Cb = Ka, Db = 0;
[Ka, La].forEach(function (Ub) {
[Ub - 1e-6, Ub + 1e-6].forEach(function (Vb) { var Wb = Math.abs(sb(Vb)); xb = Math.max(xb, Wb); if (Wb / db(Vb) > Db) { Db = Wb / db(Vb); Cb = Vb; } });
[tb(Ub - 2e-6), tb(Ub + 2e-6), tb(Ub)].forEach(function (Vb) { wb = Math.max(wb, Vb); if (Vb < vb) { vb = Vb; yb = Ub; } Ab.push([Ub, Vb]); });
});
for (ub = 0; ub <= Ga + 1e-9; ub += zb) if (yb != null && Math.abs(ub - yb) < zb) Ab.push([ub, tb(ub)]);
var Eb = Z.novo("associada");
v(Eb, Y, oa, ta, na);
Eb.premissa("Planta", (qa ? "trapezoidal, B1 = " + j(Ha, 0) + " cm na ponta do P1 e B2 = " + j(Ia, 0) + " cm, centro de gravidade no centro de carga" : "retangular com o centro no centro de carga dos pilares") + (ma ? " (P1 na divisa)" : ""), n + (qa ? " 1.12.3" : " 1.12.1"));
Eb.premissa("Peso próprio e solo", pa > 0 ? "descontado " + j(pa, 1) + " kPa informado" : "Kmaj = " + j(va, 2), "projetista");
Eb.premissa("Momentos longitudinais", "pilares como cargas concentradas no eixo (a favor da segurança no momento negativo)", n);
var Fb = Qa(Ja) * 1e4 + pa;
if (xa || ya || za || Aa) {
Eb.premissa("Momentos na base", "longitudinais P1 " + j(xa / 100, 1) + " e P2 " + j(ya / 100, 1) + " kN·m (deslocam o centro de carga); transversais somados " + j(Ba / 100, 1) + " kN·m", "estática");
if (xa || ya) Eb.pendencia("A sapata foi centrada com os momentos informados: se algum puder inverter (vento), conferir o outro sentido.");
if (!qa) Eb.ver("Excentricidades no núcleo (6e/A + 6e/B ≤ 1)", 6 * Math.abs(Ma) / Ga + 6 * Ea / Ha, 1, "", { fonte: "base toda comprimida" });
}
if (qa) {
var Gb = Math.min(nb, nb + ob * Ga) - Ba * eb / 2 / Ja.It;
Eb.ver("Base toda comprimida (tensão mínima ≥ 0)", Math.max(0, -Gb) * 1e4, 0, "kPa", { fonte: "σ = R/S ± R·e·x/I" });
Eb.ver("Largura em cada ponta (B − pilar ≥ 10 cm)", 10, Math.min(Ha - fa, Ia - ia), "cm", { soAviso: true, fonte: "OrçaPRO" });
}
Eb.ver("Tensão no solo", Fb, na, "kPa", { fonte: qa ? "σ = Kmaj·(R/S + R·e·x/Ix + Mt·y/It)" : (Ea > 0 ? "σ = R/(A·B)·(1 + 6eA/A + 6eB/B)" : "σ = R/(A·B)·(1 + 6e/A)") });
Eb.ver("Excentricidade da resultante (e ≤ A/30)", Math.abs(Ma), Ga / 30, "cm", { soAviso: true, fonte: "centro de gravidade da sapata no centro de carga" });
var Hb = { A: Ga, B1: Ha, B2: Ia, Bx: db, h: kb, d: lb, cob: ta, x1: Ka, x2: La, ap1: ea, bp1: fa, ap2: ha, bp2: ia };
var Ib = { res: Eb, e: Y, N: Z, m: sa, fck: oa, cob: ta, gf: ua, amostras: Ab, Vmax: xb, xCrit: Cb, Mneg: vb, Mpos: wb, M: tb, V: sb, p: function (Ub) { return nb + ob * Ub; }, A: Ga, Bx: db, Bmax: eb, Bmin: fb, pNet: Math.max(nb, nb + ob * Ga) + Ba * eb / 2 / Ja.It };
var Jb = ra ? S(Ib, Hb, { bw: Pa, bwMin: Oa, geo: ca, z: ka, phiP: i(_.phi, 12.5), gancho: da.gancho !== false })
: R(Ib, Hb, { R: Ca, S: Ja.S, M1: xa, M2: ya, M1t: za, M2t: Aa, N1: ga, N2: ja, f: la, divisaP1: ma, rigida: mb });
Eb.pendencia("Cortes e traspasses das barras longitudinais pelo diagrama de momentos: conferir no projeto executivo.");
if (qa) Eb.pendencia("Planta trapezoidal: barras transversais de comprimento variável; a tabela de aço usa o comprimento médio.");
var Kb = ra ? Jb.vr.hv : kb, Lb = i(da._voltaH, 0);
if ((!da.hMom || Lb) && Lb < 8 && (i(_.H, 0) || i(_.Ht, 0) || i($.H, 0) || i($.Ht, 0)) && (Lb ? Kb > wa + 0.5 : Math.abs(Kb - wa) > 0.5)) { var Mb = {}, Nb; for (Nb in da) Mb[Nb] = da[Nb]; Mb.hMom = Kb; Mb._voltaH = Lb + 1; var Ob = {}; for (Nb in Y) Ob[Nb] = Y[Nb]; Ob.opc = Mb; Ob._orig = Y._orig || Y; return P(Ob); }
if (ra && Ba > 0) Eb.pendencia("Torção na viga de rigidez pelo momento transversal dos pilares (" + j(Ba / 100, 1) + " kN·m somados) NÃO verificada.");
var Pb = V({ A: Ga, B1: Ha, B2: Ia, Bx: db, h: kb, d: lb, cob: ta, x1: Ka, x2: La, ap1: ea, bp1: fa, ap2: ha, bp2: ia, barTop: Jb.barTop, barInf: Jb.barInf, faixas: Jb.faixas, dist: Jb.dist, est: Jb.est, vr: Jb.vr });
var $a = Ja.S, Qb = ra ? Pa * Ga * Math.max(0, Jb.vr.hv - kb) : 0, Rb = ra ? 0 : null;
var Sb = { A: Ga, B: eb, B1: Ha, B2: Ia, h: kb, h0: kb, d: lb, x1: Ka, x2: La, e: Ma, eB: Ea, ap1: ea, bp1: fa, ap2: ha, bp2: ia, cob: ta, z: ka, S: $a };
if (ra) { Sb.bw = Pa; Sb.hv = Jb.vr.hv; }
var Tb = Math.sqrt(Ga * Ga + (Ia - Ha) * (Ia - Ha) / 4);
return Eb.fechar({ tipo: "associada", forma: qa ? "trapezoidal" : "retangular", comVR: ra, assinatura: Z.assinatura(Y._orig || Y), rigida: mb, dims: Sb,
esforcos: { Mneg: vb, Mpos: wb, Vmax: xb, xneg: yb, p: Ca / Ga, sMax: Fb, pa: nb, pk: ob, M1: xa, M2: ya, diagrama: T(sb, tb, Ga, Ka, La) }, AsTop: Jb.AsTop, AsInf: Jb.AsInf, barTop: Jb.barTop, barInf: Jb.barInf, faixas: Jb.faixas, estribo: Jb.est, cisalhamento: Jb.cs, puncao: Jb.puncao, viga: Jb.vr, detalhe: Pb,
quantitativos: { concretoM3: ($a * kb + Qb) / 1e6, formaM2: ((Ha + Ia + 2 * Tb) * kb + (ra ? 2 * Ga * Math.max(0, Jb.vr.hv - kb) + 2 * Pa * Math.max(0, Jb.vr.hv - kb) : 0)) / 1e4, acoKg: Pb.tabela ? Pb.tabela.totalKg : null } });
}
function Q(Y, Z, _, $, aa, ba) {
var ca = 0, da = "", ea = false;
Y.amostras.forEach(function (fa) {
var ga = fa[1] * _; if (!(ga > 1e-6)) return;
var ha = ba ? ba : Y.Bx(fa[0]), ia = { bw: ha, h: $, d: aa, dl: Y.cob + 1 }, ja = f().flexao(ia, Y.gf * ga, Y.m), ka = f().asMin(ia, Y.m).As;
ea = true;
if (!ja.ok) { da = ja.motivo; return; }
ca = Math.max(ca, ja.As, ka);
});
if (!ea) ca = f().asMin({ bw: ba || Y.Bmin, h: $, d: aa, dl: Y.cob + 1 }, Y.m).As;
return { As: da ? NaN : ca, motivo: da };
}
function R(Y, Z, _) {
var $ = Y.res, aa = Y.m, ba = Y.fck, ca = Y.cob, da = Y.gf, ea = Z.h, fa = Z.d;
var ga = Q(Y, _, -1, ea, fa, 0), ha = Q(Y, _, 1, ea, fa - 1.5, 0);
var ia = ga.As, ja = ha.As;
if (ga.motivo) $.ver("Flexão longitudinal negativa", 1, 0, "", { obs: ga.motivo });
if (ha.motivo) $.ver("Flexão longitudinal positiva", 1, 0, "", { obs: ha.motivo });
var ka = r(ia || 0.1, Y.Bmax, ca, 10, 20), la = r(ja || 0.1, Y.Bmax, ca, 10, 20);
$.ver("Armadura longitudinal superior", ia, ka.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
$.ver("Armadura longitudinal inferior", ja, la.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
var ma = [{ n: "P1", Mt: _.M1t, N: _.N1, bp: Z.bp1, w: _.divisaP1 ? _.f + Z.ap1 + 0.5 * fa : Z.ap1 + fa, x: Z.x1 }, { n: "P2", Mt: _.M2t, N: _.N2, bp: Z.bp2, w: Z.ap2 + fa, x: Z.x2 }];
ma.forEach(function (Ca) {
Ca.w = Math.min(Ca.w, Z.A); var Da = Math.max(Y.Bx(Ca.x - Ca.w / 2), Y.Bx(Ca.x + Ca.w / 2)), Ea = (Da - Ca.bp) / 2; Ca.B = Da; Ca.M = Ca.N * (1 + 6 * Ca.Mt / Ca.N / Da) / Da * Ea * Ea / 2;
var Fa = f().flexao({ bw: Ca.w, h: ea, d: fa - 1, dl: ca + 1 }, da * Ca.M, aa), Ga = f().asMin({ bw: Ca.w, h: ea, d: fa - 1, dl: ca + 1 }, aa).As;
Ca.AsCalc = Fa.ok ? Fa.As : NaN; Ca.As = Math.max(Ca.AsCalc, Ga); Ca.porM = Ca.As / (Ca.w / 100); Ca.barras = o(Ca.porM || 0.1, 8, 20);
$.ver("Armadura transversal sob " + Ca.n + " (faixa de " + j(Ca.w, 1) + " cm)", Ca.porM, Ca.barras.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5" });
});
var na = o(f().asMin({ bw: 100, h: ea, d: fa - 1, dl: ca + 1 }, aa).As, 8, 20);
var oa = Y.Bx(Y.xCrit), pa = Math.abs(Y.V(Y.xCrit)), qa = da * pa, ra = oa < 5 * fa, sa = null, ta = null;
var ua = { bw: oa, h: ea, d: fa, dl: ca + 1 };
if (ra) {
sa = f().cisalhamento(ua, qa, aa);
$.ver("Cortante longitudinal: biela (VSd ≤ VRd2)", qa, sa.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
if (sa.ok) { ta = E(sa.AswS, Y.Bmax, sa.smax, sa.stmax, ca); if (ta) $.ver("Estribos", sa.AswS, ta.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else $.ver("Estribos", sa.AswS, 0, "cm²/m", { obs: "aumente h" }); }
} else {
var va = Math.min(0.02, ka.As * (oa / Y.Bmax) / (oa * fa)), wa = 0.25 * aa.fctd * Math.max(1, 1.6 - fa / 100) * (1.2 + 40 * va) * oa * fa;
$.ver("Cortante longitudinal (laje sem estribo)", qa, wa, "kN", { norma: "NBR 6118", item: "19.4.1" });
}
var xa = ka.As / (Y.Bmax * ea), ya = 0.0015, za = Math.min(0.02, Math.sqrt(xa * ya));
var Aa = [{ n: "P1", N: _.N1, ap: Z.ap1, bp: Z.bp1, x: Z.x1, rho: za, borda: _.divisaP1 ? _.f : null, M: [_.M1, _.M1t] }, { n: "P2", N: _.N2, ap: Z.ap2, bp: Z.bp2, x: Z.x2, rho: za, borda: null, M: [_.M2, _.M2t] }];
var Ba = 0.6 * (1 - ba / 250) * aa.fcd;
Aa.forEach(function (Ca) {
var Da = b("ConcPuncao", "./concpuncao.js"), Ea = { forma: "ret", posicao: Ca.borda != null ? "borda" : "interno", c1: Ca.ap, c2: Ca.bp }, Fa = [da * Ca.M[0], da * Ca.M[1]];
var Ga = Da.tensao(Ea, 0, fa, da * Ca.N, Fa, 0).tau;
$.ver("Compressão diagonal no " + Ca.n + " (contorno C)", Ga * 10, t(aa, ba) * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
if (_.rigida) return;
var Ha = Math.min(2 * fa, (Math.min(Y.Bx(Ca.x - Ca.ap / 2), Y.Bx(Ca.x + Ca.ap / 2)) - Ca.bp) / 2), Ia = 40, Ja, Ka = null;
if (!(Ha > 0)) return;
var La = Math.min(2, 1 + Math.sqrt(20 / fa)), Ma = 0.13 * La * Math.pow(100 * Ca.rho * ba, 1 / 3) / 10;
for (Ja = 1; Ja <= Ia; Ja++) {
var Na = Ha * Ja / Ia, Oa, Pa, Qa = false;
var Ra = Math.max(0, Math.min(Y.p(Math.max(0, Ca.x - Ca.ap / 2 - Na)), Y.p(Math.min(Y.A, Ca.x + Ca.ap / 2 + Na))));
if (Ca.borda != null) { Oa = Da.contorno(Ea, Na, fa).u; Pa = da * Ca.N; }
else { Oa = 2 * (Ca.ap + Ca.bp) + 2 * Math.PI * Na; Pa = Math.max(0, da * Ca.N - Ra * Math.min(Ca.ap * Ca.bp + 2 * (Ca.ap + Ca.bp) * Na + Math.PI * Na * Na, _.S)); }
var Sa = Da.tensao(Ea, Na, fa, Pa, Fa, 0).tau;
if (Ca.borda == null && J(Ca.x, Ca.ap, Y.A, Na)) {
var Ta = K(Da, Ca, Na, fa, I(Ca.x, Ca.ap, Y.A), da * Ca.N, Ra, Fa);
if (Ta.tau > Sa) { Sa = Ta.tau; Oa = Ta.u; Qa = true; }
}
var Ua = Math.min(Ma * (2 * fa / Na), 0.5 * Ba);
if (!Ka || Sa / Ua > Ka.tau / Ka.tRd) Ka = { a: Na, u: Oa, tau: Sa, tRd: Ua, naPonta: Qa };
}
Na = Ka.a; Oa = Ka.u; Sa = Ka.tau; Ua = Ka.tRd; Qa = Ka.naPonta;
Ca.a = Na; Ca.u = Oa; Ca.tau = Sa * 10; Ca.tauRd1 = Ua * 10;
$.ver("Punção no " + Ca.n + " (contorno C', a* = " + j(Na, 1) + " cm)", Sa * 10, Ua * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.2", obs: (Qa ? "o contorno passa da ponta da sapata: contado só o que cabe nela; " : "") + "sem armadura de punção: se reprovar, aumentar h" });
});
return { AsTop: ia, AsInf: ja, barTop: ka, barInf: la, faixas: ma, dist: na, est: ta, cs: sa, puncao: Aa, vr: null };
}
function S(Y, Z, _) {
var $ = Y.res, aa = Y.m, ba = Y.cob, ca = Y.gf, da = Z.h, ea = Z.d, fa = _.bw, ga = Y.A;
$.premissa("Viga de rigidez", j(fa, 0) + " cm de largura, recebe o V e o M longitudinais; a sapata é armada na transversal a partir dela", n + " 1.12.4");
$.premissa("Balanço transversal", "seção de referência S1 a 0,15·bw para dentro da face da viga; cortante a d/2 da face", n + " 1.12.4 (CEB-70)");
$.ver("Largura da viga (bw ≥ pilar + 5 cm)", _.bwMin, fa, "cm", { fonte: n + " 1.12.4" });
var ha = f().ancoragemNecessaria(_.phiP, aa, 1, 1, { gancho: _.gancho }).lbNec;
var ia = i(_.geo.hv, 0), ja = ia > 0;
if (!ja) ia = k(Math.max(da, _.z / 8, ha + ba + 3, 40), 5);
function ka(Da) {
var Ea = Da - ba - 1.5, Fa = Q(Y, _, -1, Da, Ea, fa), Ga = Q(Y, _, 1, Da, Ea - 0.5, fa), Ha = f().cisalhamento({ bw: fa, h: Da, d: Ea, dl: ba + 1.5 }, ca * Y.Vmax, aa);
var Ia = f().flexao({ bw: fa, h: Da, d: Ea, dl: ba + 1.5 }, ca * Math.max(Math.abs(Y.Mneg), Y.Mpos), aa);
return { d: Ea, fn: Fa, fp: Ga, cs: Ha, dupla: !Ia.ok || Ia.dupla };
}
var la = ka(ia), ma = 0;
while (!ja && ma++ < 60 && (la.fn.motivo || la.fp.motivo || la.dupla || !la.cs.ok) && ia < 300) { ia += 5; la = ka(ia); }
if (la.fn.motivo || la.fp.motivo) $.ver("Viga: flexão longitudinal", 1, 0, "", { obs: la.fn.motivo || la.fp.motivo });
$.ver("Viga: seção sem armadura dupla (x/d ≤ 0,45)", la.dupla ? 1 : 0, 0, "", { soAviso: true });
var na = D(la.fn.As || 0.1, fa, ba, 10), oa = D(la.fp.As || 0.1, fa, ba, 10);
$.ver("Viga: armadura superior", la.fn.As, na.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
$.ver("Viga: armadura inferior", la.fp.As, oa.As, "cm²", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
var pa = la.cs, qa = null;
$.ver("Viga: biela comprimida (VSd ≤ VRd2)", ca * Y.Vmax, pa.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: pa.ok ? "" : pa.motivo });
if (pa.ok) { qa = E(pa.AswS, fa, pa.smax, pa.stmax, ba); if (qa) $.ver("Viga: estribos", pa.AswS, qa.AswS, "cm²/m", { norma: "NBR 6118", item: "17.4" }); else $.ver("Viga: estribos", pa.AswS, 0, "cm²/m", { obs: "aumente a viga" }); }
$.ver("Ancoragem das barras do pilar na viga", ha, la.d, "cm", { norma: "NBR 6118", item: "9.4.2" });
var ra = f().pele(fa, ia, la.d, ia - 2 * 6);
if (ra.necessaria) $.premissa("Armadura de pele", j(ra.AsFace, 2) + " cm² por face (h > 60 cm)", "NBR 6118 17.3.5.2.3");
var sa = (Y.Bmax - fa) / 2, ta = sa + 0.15 * fa, ua = Y.pNet, va = ua * ta * ta / 2 * 100;
var wa = ca * va / (0.85 * ea * aa.fyd), xa = wa;
wa = Math.max(wa, p(100, ea));
var ya = o(Math.max(wa, 0.1), 8, 20), za = ca * ua * Math.max(0, sa - ea / 2) * 100;
q($, xa, p(100, ea), "cm²/m", " transversal");
$.ver("Sapata: armadura transversal (S1)", wa, ya.As, "cm²/m", { norma: "NBR 6118", item: "17.2 e 17.3.5" });
var Aa = 0.25 * aa.fctd * Math.max(1, 1.6 - ea / 100) * (1.2 + 40 * Math.min(0.02, ya.As / (100 * ea))) * 100 * ea;
$.ver("Sapata: cortante a d/2 da viga (sem estribo)", za, Aa, "kN", { norma: "NBR 6118", item: "19.4.1", obs: za > Aa ? "aumente a altura da sapata" : "" });
var Ba = o(Math.max(0.2 * ya.As, 0.9), 5, 33);
var Ca = { bw: fa, hv: ia, d: la.d, AsTop: la.fn.As, AsInf: la.fp.As, top: na, inf: oa, est: qa, pele: ra, AsTransv: wa, transv: ya, dist: Ba, lA: ta, Mt: va };
return { AsTop: la.fn.As, AsInf: la.fp.As, barTop: na, barInf: oa, faixas: [{ n: "transversal", barras: ya }, { n: "transversal", barras: ya }], dist: Ba, est: qa, cs: pa, puncao: [], vr: Ca };
}
function T(Y, Z, _, $, aa) {
var ba = [], ca, da = 80, ea;
for (ca = 0; ca <= da; ca++) ba.push(_ * ca / da);
ba.push($ - 1e-6, $ + 1e-6, aa - 1e-6, aa + 1e-6);
ba.sort(function (fa, ga) { return fa - ga; });
ea = ba.map(function (fa) { return { x: fa, V: Y(fa), M: Z(fa) }; });
return ea;
}
function U(Y, Z, _, $, aa) {
var ba = e(), ca = 0;
aa.forEach(function (ea) { var fa; for (fa = 1; fa < ea.length; fa++) ca += Math.sqrt(Math.pow(ea[fa][0] - ea[fa - 1][0], 2) + Math.pow(ea[fa][1] - ea[fa - 1][1], 2) + Math.pow(ea[fa][2] - ea[fa - 1][2], 2)); });
var da = ba.posicao({ id: Y, elemento: Z, nome: _, phi: $, pontos: aa[0], copias: aa.map(function () { return [0, 0, 0]; }), comprimentoCm: Math.round(ca / aa.length) });
da.barras = aa; return da;
}
function V(Y) {
var Z = e(), _ = g(), $ = [], aa = -Y.A / 2, ba = Y.cob + 0.8, ca = Y.vr, da = Math.abs(Y.B1 - Y.B2) > 1e-6;
function ea(Da) { return Y.Bx(Da - aa) / 2; }
function fa(Da, Ea) { var Fa = ea(Da) - Y.cob, Ga = Math.max(0, Math.min(Y.h - 2 * Y.cob - 3, 20)); return [[Da, Ea + Ga, -Fa], [Da, Ea, -Fa], [Da, Ea, Fa], [Da, Ea + Ga, Fa]]; }
function ga(Da, Ea, Fa, Ga, Ha) {
var Ia = Fa.n, Ja, Ka = [], La = Math.max(0, Math.min(Y.h - 2 * Y.cob - 3, 20)), Ma = aa + Y.cob, Na = aa + Y.A - Y.cob;
for (Ja = 0; Ja < Ia; Ja++) {
var Oa = Ia === 1 ? 0.5 : Ja / (Ia - 1), Pa = -(ea(Ma) - Y.cob - 0.75) + Oa * 2 * (ea(Ma) - Y.cob - 0.75), Qa = -(ea(Na) - Y.cob - 0.75) + Oa * 2 * (ea(Na) - Y.cob - 0.75);
Ka.push([[Ma, Ga + Ha * La, Pa], [Ma, Ga, Pa], [Na, Ga, Qa], [Na, Ga + Ha * La, Qa]]);
}
$.push(U(Da, "Sapata associada", Ea, Fa.phi, Ka));
}
function ha(Da, Ea, Fa, Ga) { $.push(Z.posicao({ id: Da, elemento: "Sapata associada", nome: Ea + " c/" + j(Fa.s, 1), phi: Fa.phi, pontos: Z.barraComGanchos("x", Y.A - 2 * Y.cob, Math.min(Y.h - 2 * Y.cob - 3, 20)).map(function (Ha) { return [Ha[0], Da === "N2" ? -Ha[1] : Ha[1], Ha[2]]; }), copias: Z.distribuir(Fa.n, Y.B1 - 2 * Y.cob - 1.5).map(function (Ha) { return [0, Ga, Ha]; }) })); }
var ia, ja;
if (ca) {
var ka = [], la = ca.transv.s;
for (ia = Y.cob + 1; ia <= Y.A - Y.cob + 1e-9; ia += la) ka.push(fa(aa + ia, ba));
$.push(U("N1", "Sapata associada", "transversal c/" + la, ca.transv.phi, ka));
var ma = Math.max(2, Math.ceil((Math.min(Y.B1, Y.B2) - 2 * Y.cob) / ca.dist.s) + 1);
ga("N2", "distribuição c/" + ca.dist.s, { n: ma, phi: ca.dist.phi }, ba + ca.transv.phi / 20 + ca.dist.phi / 20, 0);
G($, { elemento: "Viga de rigidez", x0: aa, x1: aa + Y.A, xs: 0, bw: ca.bw, h: ca.hv, cob: Y.cob, top: ca.top, inf: ca.inf, est1: ca.est, est2: ca.est });
if (ca.pele.necessaria) {
var na = ca.pele.nPorFace || 3, oa = [], pa, qa = Y.A - 2 * Y.cob;
for (pa = 1; pa <= na; pa++) oa.push([0, ca.hv * pa / (na + 1), -(ca.bw / 2 - Y.cob)], [0, ca.hv * pa / (na + 1), ca.bw / 2 - Y.cob]);
$.push(Z.posicao({ id: "V5", elemento: "Viga de rigidez", nome: "pele", phi: ca.pele.phi || 8, pontos: [[-qa / 2, 0, 0], [qa / 2, 0, 0]], copias: oa }));
}
} else {
if (da) { ga("N1", "longitudinal inferior", Y.barInf, ba + 1.6, 1); ga("N2", "longitudinal superior", Y.barTop, Y.h - Y.cob - 1, -1); }
else { ha("N1", "longitudinal inferior", Y.barInf, ba + 1.6); ha("N2", "longitudinal superior", Y.barTop, Y.h - Y.cob - 1); }
var ra = function (Da) { var Ea; for (Ea = 0; Ea < Y.faixas.length; Ea++) { var Fa = Y.faixas[Ea], Ga = Ea === 0 && Y.x1 - Y.ap1 / 2 < Y.d / 2 ? 0 : Fa.x - Fa.w / 2; if (Da >= Ga - 1e-6 && Da <= Fa.x + Fa.w / 2 + 1e-6) return Ea; } return -1; };
var sa = [[], [], []];
ia = Y.cob + 1;
while (ia <= Y.A - Y.cob) { ja = ra(ia); var ta = ja >= 0 ? Y.faixas[ja].barras.s : Y.dist.s; sa[ja + 1].push([aa + ia, ba, 0]); ia += ta; }
var ua = ["transversal fora das faixas", "transversal sob P1", "transversal sob P2"], va = [Y.dist, Y.faixas[0].barras, Y.faixas[1].barras];
sa.forEach(function (Da, Ea) {
if (!Da.length) return;
if (da) $.push(U("N" + (3 + Ea), "Sapata associada", ua[Ea] + " c/" + va[Ea].s, va[Ea].phi, Da.map(function (Fa) { return fa(Fa[0], Fa[1]); })));
else $.push(Z.posicao({ id: "N" + (3 + Ea), elemento: "Sapata associada", nome: ua[Ea] + " c/" + va[Ea].s, phi: va[Ea].phi, pontos: Z.barraComGanchos("z", Y.B1 - 2 * Y.cob, Math.min(Y.h - 2 * Y.cob - 3, 20)), copias: Da }));
});
if (Y.est) {
var wa = [];
for (ia = Y.cob + Y.est.s / 2; ia <= Y.A - Y.cob; ia += Y.est.s) wa.push(aa + ia);
if (da) {
var xa = [];
wa.forEach(function (Da) { var Ea = Z.estriboRet(2 * ea(Da), Y.h, Y.cob, Y.est.phi, "zy"); xa.push(Ea.pontos.map(function (Fa) { return [Fa[0] + Da, Fa[1] + Y.h / 2, Fa[2]]; })); });
$.push(U("N6", "Sapata associada", "estribo " + Y.est.ramos + " ramos c/" + j(Y.est.s, 1), Y.est.phi, xa));
} else {
var ya = Z.estriboRet(Y.B1, Y.h, Y.cob, Y.est.phi, "zy");
$.push(Z.posicao({ id: "N6", elemento: "Sapata associada", nome: "estribo " + Y.est.ramos + " ramos c/" + j(Y.est.s, 1), phi: Y.est.phi, pontos: ya.pontos, comprimentoCm: ya.comprimentoCm, copias: wa.map(function (Da) { return [Da, Y.h / 2, 0]; }) }));
}
var za = [];
wa.forEach(function (Da) { Z.distribuir(Y.est.ramos, 2 * ea(Da) - 2 * Y.cob - 1).slice(1, -1).forEach(function (Ea) { za.push([Da, 0, Ea]); }); });
if (za.length) $.push(Z.posicao({ id: "N6r", elemento: "Sapata associada", nome: "ramos internos", phi: Y.est.phi, pontos: [[0, Y.cob, 0], [0, Y.h - Y.cob, 0]], copias: za }));
}
}
var Aa = [[aa, -Y.B1 / 2], [aa + Y.A, -Y.B2 / 2], [aa + Y.A, Y.B2 / 2], [aa, Y.B1 / 2]];
var Ba = ca ? Math.max(Y.h, ca.hv) : Y.h;
var Ca = [{ tipo: "prisma", base: Aa, y0: 0, y1: Y.h }];
if (ca && ca.hv > Y.h) Ca.push({ tipo: "prisma", base: Z.ret(Y.A, ca.bw), y0: Y.h, y1: ca.hv });
Ca.push({ tipo: "prisma", base: Z.ret(Y.ap1, Y.bp1, aa + Y.x1, 0), y0: Ba, y1: Ba + 50, esboco: true },
{ tipo: "prisma", base: Z.ret(Y.ap2, Y.bp2, aa + Y.x2, 0), y0: Ba, y1: Ba + 50, esboco: true });
return { posicoes: $, tabela: _ ? _.tabelaAco($) : null, concreto: Ca };
}
function W(Y) {
Y = Y || {};
if (Y.tipo === "divisa") return C(Y);
if (Y.tipo === "associada") return P(Y);
return z(Y);
}
var X = { calcular: W, associadaARever: L, CONFERENCIA: M, porMetro: o, estribos: E };
a.FundCorrida = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
