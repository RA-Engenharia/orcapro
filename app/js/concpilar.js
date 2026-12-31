/*RA:2d23f52a377fb8ccb7da8632be853455:34377efaed2ad8c1a80d5ec557e7f0fe*/
(function (a) {
"use strict";
function b(fa, ga) { if (a[fa]) return a[fa]; if (typeof require === "function") { try { return require(ga); } catch (ha) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e(fa, ga) { var ha = c(); return ha ? ha.v(fa, ga) : ga; }
function f(fa) { return Array.isArray(fa) ? fa : []; }
function g(fa, ga) { if (fa == null || fa === "") return ga; var ha = Number(fa); return isFinite(ha) ? ha : ga; }
function h(fa) { return fa * fa; }
function i(fa) { return Math.round(fa * 100) / 100; }
function j(fa, ga) { return (Math.round(fa * Math.pow(10, ga)) / Math.pow(10, ga)).toString().replace(".", ","); }
function k(fa) { return Math.PI * h(fa / 10) / 4; }
function l(fa, ga, ha, ia, ja, ka, la) { fa.push({ id: ga, nome: ha, valor: ia, unidade: ja, formula: ka, item: la }); return ia; }
var m = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
function n(fa, ga, ha) {
var ia = d(); if (!ia) return { ok: false, motivo: "js/concviga.js ausente" };
var ja = ia.material(fa, ga, ha); if (!ja.ok) return ja;
ja.ac = e("alphaC", 0.85) * (ja.etaC || 1); ja.ecu = e("epsCuMil", 3.5) / 1000; ja.ec2 = e("epsC2Mil", 2.0) / 1000; ja.esMax = e("epsSMaxMil", 10) / 1000;
ja.nPar = e("parabolaExpoente", 2); ja.lam = e("lambdaRetangulo", 0.8); ja.pivC = (ja.ecu - ja.ec2) / ja.ecu;
return ja;
}
function o(fa, ga) {
return { item: "13.2.3", edicao: "6118:2023", texto: e("pilar12TextoTela", "fora da NBR 6118:2023, 13.2.3 — habilitado pelo RT"), status: "decisao-produto",
fonte: "NBR 6118:2003 13.2.3 (revogada) + estudo UEPG 2023", cor: "laranja", menorDimensaoCm: fa, gammaN: ga, minimoNorma2023Cm: e("pilarDimMinCm", 14) };
}
function p(fa, ga, ha) {
var ia = e("pilarDimSemGammaNCm", 19), ja = e("pilarDimMinCm", 14), ka = e("pilarAreaMinCm2", 360), la = !!(ha && ha.permitirPilar12), ma = e("pilarDimMinOpcao12Cm", 12);
var na = e("pilarGammaNA", 1.95), oa = e("pilarGammaNB", 0.05);
if (fa < ja - 1e-9) {
if (la && fa >= ma - 1e-9) {
if (ga < ka - 1e-9) return { ok: false, motivo: "área " + j(ga, 0) + " cm² < " + ka + " cm² (6118 13.2.3; a opção de pilar de " + ma + " cm mantém a área mínima)" };
var pa = na - oa * fa;
return { ok: true, gammaN: pa, foraNorma: o(fa, pa) };
}
return { ok: false, motivo: "menor dimensão " + j(fa, 1) + " cm < " + (la ? ma : ja) + " cm: pilar não permitido (6118 13.2.3" + (la ? "; nem com a opção de pilar de " + ma + " cm" : "") + ")" };
}
if (ga < ka - 1e-9) return { ok: false, motivo: "área " + j(ga, 0) + " cm² < " + ka + " cm² (6118 13.2.3)" };
return { ok: true, gammaN: fa >= ia - 1e-9 ? 1 : na - oa * fa };
}
function q(fa, ga, ha) { return Math.min(fa + ga, ha); }
function r(fa, ga) { return Math.sqrt(12) * fa / ga; }
function s(fa, ga) { return fa * (e("pilarMomentoMinA", 0.015) * 100 + e("pilarMomentoMinB", 0.03) * ga); }
function t(fa, ga, ha) {
if (!(fa > ha + 1e-9)) return 1.0;
var ia = e("pilarAlphaBA", 0.6) + e("pilarAlphaBB", 0.4) * ga;
return Math.max(e("pilarAlphaBMin", 0.4), Math.min(1, ia));
}
function u(fa, ga, ha) {
var ia = (e("pilarLambda1A", 25) + e("pilarLambda1B", 12.5) * fa / ga) / ha;
return Math.max(e("pilarLambda1Min", 35), Math.min(e("pilarLambda1Max", 90), ia));
}
function v(fa, ga) { var ha = e("pilarCurvaturaA", 0.005); return Math.min(ha / (ga * (fa + e("pilarCurvaturaNuSoma", 0.5))), ha / ga); }
function w(fa, ga, ha, ia) {
var ja = 5 * fa, ka = fa * fa * ga - ga * ha * ha / 320 - 5 * fa * ia, la = -ga * fa * fa * ia;
return (-ka + Math.sqrt(ka * ka - 4 * ja * la)) / (2 * ja);
}
function x(fa, ga, ha, ia, ja) {
var ka = e("fluenciaPhiTabela81", null); if (!ka) return null;
var la = fa <= 45 ? ka.C20_C45 : ka.C50_C90, ma = ka.umidadePct, na = ka.espFicticiaCm, oa = ka.t0Dias;
function pa(va, wa, xa, ya) { var za = wa[0], Aa = wa[wa.length - 1], Ba = Math.min(Aa, Math.max(za, va)); if (ja && Math.abs(Ba - va) > 1e-9) ja(xa + " = " + j(va, 1) + " " + ya + " fora da faixa da Tabela 8.1 (" + za + " a " + Aa + "): usado " + Ba + " (a tabela não extrapola)"); return Ba; }
function qa(va, wa, xa) { var ya = 0; while (ya < va.length - 2 && xa > va[ya + 1]) ya++; var za = (xa - va[ya]) / (va[ya + 1] - va[ya]); return wa[ya] + za * (wa[ya + 1] - wa[ya]); }
var ra = pa(ga, ma, "umidade média", "%"), sa = pa(ia, oa, "t0", "dias"), ta = ha;
if (ta > na[na.length - 1]) { if (ja) ja("espessura fictícia 2Ac/u = " + j(ta, 1) + " cm acima da faixa da Tabela 8.1 (20 a 60): usada a coluna de 60 cm"); ta = na[na.length - 1]; }
else if (ta < na[0] - 1e-9 && ja) ja("espessura fictícia 2Ac/u = " + j(ta, 1) + " cm abaixo da faixa da Tabela 8.1 (20 a 60): φ EXTRAPOLADO linearmente a partir das colunas de 20 e 60 cm (a favor da segurança; a tabela não prevê)");
var ua = la.map(function (va) {
var wa = ma.map(function (xa, ya) { return qa(na, [va[2 * ya], va[2 * ya + 1]], ta); });
return qa(ma, wa, ra);
});
return qa(oa, ua, sa);
}
function y(fa) {
var ga = Math.max(fa / 100, 1e-6), ha = 1 / (e("theta1CoefDenominador", 100) * Math.sqrt(ga));
ha = Math.max(1 / e("theta1MinInv", 300), Math.min(1 / e("theta1MaxInv", 200), ha));
return ha * fa / 2;
}
function z(fa) {
var ga = fa.b * fa.h * fa.h * fa.h / 12, ha = e("pilarFluenciaNeCoef", 10) * fa.Eci * ga / (fa.le * fa.le), ia = fa.Nsg;
if (!(ia > 0)) return { ok: false, motivo: "Nsg ≤ 0 na combinação quase permanente" };
if (ia >= ha - 1e-9) return { ok: false, motivo: "Nsg = " + j(ia, 1) + " kN ≥ Ne = " + j(ha, 1) + " kN (carga de Euler com 10·Eci·Ic/ℓe²): a fluência instabiliza o pilar", Ne: ha };
var ja = Math.pow(e("pilarFluenciaEuler", 2.718), fa.phi * ia / (ha - ia)) - 1;
return { ok: true, ecc: (Math.abs(fa.Msg) / ia + fa.ea) * ja, fator: ja, Ne: ha, Ic: ga, ea: fa.ea, eSg: Math.abs(fa.Msg) / ia };
}
function A(fa, ga, ha, ia, ja) {
var ka = Math.max(8, Math.round(e("pilarMN1rCriterio", { camadas: 48 }).camadas)), la = [], ma = fa / ka, na, oa = 0;
for (na = 0; na < ka; na++) la.push(-fa / 2 + (na + 0.5) * ma);
ha.forEach(function (pa) { oa = Math.max(oa, Math.abs(pa.y)); });
return { h: fa, b: ga, ys: la, dy: ma, bars: ha, ymax: oa, mat: ia, pico: ja };
}
function B(fa, ga, ha) {
if (fa <= 0) return 0;
var ia = ha * ga.fcd; if (fa >= ga.ec2) return ia;
return ia * (1 - Math.pow(1 - fa / ga.ec2, ga.nPar));
}
function C(fa, ga, ha) {
var ia = 0, ja = 0, ka, la, ma, na = fa.mat, oa = fa.b * fa.dy;
for (ka = 0; ka < fa.ys.length; ka++) { la = fa.ys[ka]; ma = B(ga + ha * la, na, fa.pico) * oa; ia += ma; ja += ma * la; }
for (ka = 0; ka < fa.bars.length; ka++) { la = fa.bars[ka].y; ma = I(ga + ha * la, na) * fa.bars[ka].As; ia += ma; ja += ma * la; }
return { N: ia, M: ja };
}
function D(fa, ga, ha) {
var ia = fa.mat, ja = Math.round(e("pilarMN1rCriterio", { iteracoes: 60 }).iteracoes);
var ka = Math.min(ia.ecu - ga * fa.h / 2, ia.ec2 - ga * fa.h * (0.5 - ia.pivC)), la = -ia.esMax + ga * fa.ymax;
if (la > ka + 1e-15) return { fim: true, motivo: "limite de deformação do ELU atingido" };
var ma = C(fa, ka, ga); if (ma.N < ha) return { fim: true, motivo: "esmagamento: nem com o topo em εcu a seção equilibra N*" };
var na = C(fa, la, ga); if (na.N > ha) return { fim: true, motivo: "N* abaixo do que a seção ainda equilibra no limite do aço" };
var oa = la, pa = ka, qa = ma, ra;
for (ra = 0; ra < ja; ra++) { var sa = (oa + pa) / 2; qa = C(fa, sa, ga); if (Math.abs(qa.N - ha) <= 1e-9 * (1 + Math.abs(ha))) { oa = pa = sa; break; } if (qa.N < ha) oa = sa; else pa = sa; }
return { M: qa.M, e0: (oa + pa) / 2 };
}
function E(fa, ga, ha, ia) {
var ja = fa.mat, ka = e("pilarMN1rCriterio", { passosCurvatura: 160, iteracoes: 60 }), la = Math.round(ka.passosCurvatura), ma = (ja.ecu + ja.esMax) / (fa.h / 2 + fa.ymax), na = ha * ia * ia / e("pilarMN1rCurvaturaDivisor", 10);
function oa(Aa) { var Ba = D(fa, Aa, ha); return Ba.fim ? { fim: true, motivo: Ba.motivo } : { d: Ba.M - (ga + na * Aa), M: Ba.M }; }
var pa = oa(0); if (pa.fim) return { ok: false, motivo: "seção sem equilíbrio com 1/r = 0: " + pa.motivo };
if (pa.d >= 0) return { ok: true, invr: 0, Mint: pa.M };
var qa = 0, ra, sa, ta, ua, va, wa;
for (ra = 1; ra <= la; ra++) {
sa = ma * ra / la; ta = oa(sa);
if (ta.fim) return { ok: false, motivo: "sem ponto de equilíbrio antes do limite de deformação do ELU (" + ta.motivo + "): pilar instável (perda de estabilidade)" };
if (ta.d >= 0) {
va = qa; wa = sa;
for (ua = 0; ua < ka.iteracoes; ua++) { var xa = (va + wa) / 2, ya = oa(xa); if (ya.fim || ya.d >= 0) wa = xa; else va = xa; if (wa - va < 1e-14 * ma) break; }
var za = oa(wa); return { ok: true, invr: wa, Mint: za.M };
}
qa = sa;
}
return { ok: false, motivo: "sem ponto de equilíbrio até o limite de deformação do ELU (1/r = " + ma.toExponential(2) + " cm⁻¹): pilar instável (perda de estabilidade)" };
}
function F(fa, ga, ha, ia) {
var ja = fa.modo === "calculo", ka = ja ? 1 : e("pilarGammaF3", 1.1), la = ja ? ia.ac : e("pilarPicoConcretoMN1r", 1.1);
var ma = A(fa.h, fa.b, ga.map(function (pa) { return { y: ha === "x" ? pa.x : pa.y, As: pa.As }; }), ia, la);
var na = E(ma, fa.M1ef / ka, fa.Nd / ka, fa.le);
if (!na.ok) return { ok: false, motivo: na.motivo };
var oa = fa.Nd * fa.le * fa.le / e("pilarMN1rCurvaturaDivisor", 10) * na.invr;
return { ok: true, invr: na.invr, M2d: oa, Mtot: Math.max(fa.M1ef + oa, fa.M1dA, fa.piso || 0), MtotMN1r: Math.max(fa.M1ef + oa, fa.M1dA), Mint: na.Mint, e2: oa / fa.Nd };
}
function G(fa, ga) {
var ha = [], ia = fa.h, ja = fa.le, ka = fa.Nd, la = fa.mat, ma = Math.abs(g(fa.MA, 0)), na = g(fa.rB, 0), oa = fa.Ac, pa = ga ? ga + "." : "";
var qa = { passos: ha, avisos: [], pendencias: [], h: ia, le: ja };
var ra = l(ha, pa + "lambda", "Índice de esbeltez", r(ja, ia), "-", "λ = 3,46·ℓe/h = " + j(ja, 1) + " / " + j(ia, 1) + " × 3,46", "NBR 6118 15.8.2, Eq. 61-62");
qa.lambda = ra;
var sa = l(ha, pa + "M1dmin", "Momento mínimo de 1ª ordem", s(ka, ia), "kN·cm", "M1d,mín = Nd·(1,5 + 0,03·h) = " + j(ka, 1) + " × " + j(e("pilarMomentoMinA", 0.015) * 100 + e("pilarMomentoMinB", 0.03) * ia, 3), "NBR 6118 11.3.3.4.3");
qa.Mmin = sa;
if (ra > e("pilarEsbeltezMax", 200) + 1e-9) {
var ta = la && la.fcd && oa && ka < e("pilarEsbeltezSemLimiteNdFracao", 0.10) * la.fcd * oa - 1e-9;
qa.ok = false;
if (ta) { qa.limite = "lambda>200-pouco-comprimido"; qa.motivo = "λ = " + j(ra, 1) + " > 200 com Nd < 0,10·fcd·Ac: a 15.8.1 (Em1:2026) admite, mas só pelo processo geral (15.8.3.2) — NÃO implementado no motor"; }
else { qa.limite = "lambda>200"; qa.motivo = "λ = " + j(ra, 1) + " > 200: não permitido (15.8.1 — só com Nd < 0,10·fcd·Ac pode passar de 200)"; }
return qa;
}
if (ra > e("pilarLambdaGeral", 140) + 1e-9) { qa.ok = false; qa.limite = "lambda>140"; qa.motivo = "λ = " + j(ra, 1) + " > 140: só pelo processo geral (15.8.3.2) — NÃO implementado no motor; dimensione com análise não linear"; return qa; }
var ua = l(ha, pa + "alphaB", "Coeficiente αb", t(ma, na, sa), "-", ma > sa + 1e-9 ? "αb = 0,6 + 0,4·MB/MA ≥ 0,4 (MB/MA = " + j(na, 3) + ")" : "M1d,A ≤ M1d,mín → αb = 1,0", "NBR 6118 15.8.2");
var va = l(ha, pa + "e1", "Excentricidade de 1ª ordem", ma / ka, "cm", "e1 = M1d,A/Nd (sem a excentricidade acidental)", "NBR 6118 15.8.2");
var wa = l(ha, pa + "lambda1", "Esbeltez limite λ1", u(va, ia, ua), "-", "λ1 = (25 + 12,5·e1/h)/αb, 35 ≤ λ1 ≤ 90", "NBR 6118 15.8.2");
qa.alphaB = ua; qa.e1 = va; qa.lambda1 = wa; qa.M1dA = ma; qa.rB = na;
var xa = Math.max(e("pilarM1dCIntermediaria", [0.6, 0.4, 0.4])[0] * ma + e("pilarM1dCIntermediaria", [0.6, 0.4, 0.4])[1] * na * ma, e("pilarM1dCIntermediaria", [0.6, 0.4, 0.4])[2] * ma);
l(ha, pa + "M1dC", "Momento de 1ª ordem na seção intermediária C", xa, "kN·cm", "M1d,C = 0,6·M1d,A + 0,4·M1d,B ≥ 0,4·M1d,A (= αb·M1d,A)", "Bastos, Pilares, Eq. 94");
qa.M1dC = xa;
var ya = Math.max(ma, sa);
qa.segOrdem = ra > wa + 1e-9;
if (!qa.segOrdem) {
l(ha, pa + "seg", "Efeitos locais de 2ª ordem", 0, "-", "λ = " + j(ra, 1) + " ≤ λ1 = " + j(wa, 1) + ": desprezados", "NBR 6118 15.8.2");
qa.ok = true; qa.metodo = "sem 2ª ordem"; qa.M2d = 0; qa.MC = Math.max(xa, sa); qa.Mfim = ya;
qa.curvatura = null; qa.rigidez = null; l(ha, pa + "Mtot", "Momento total de cálculo", Math.max(qa.MC, ya), "kN·cm", "máx(M1d,A; M1d,mín; M1d,C)", "NBR 6118 15.8.2");
qa.Mtot = Math.max(qa.MC, ya);
return qa;
}
if (ra > e("pilarLambdaAprox", 90) + 1e-9) {
var za = g(fa.b, oa / ia), Aa = fa.flu || {}, Ba = g(Aa.Nsg, NaN), Ca = g(Aa.Msg, NaN), Da = false, Ea = g(fa.gN, 1);
if (!(Ba > 0) || !isFinite(Ca)) { var Fa = e("pilarQPFallbackDivisor", 1.4); if (!(Ba > 0)) Ba = ka / (Ea * Fa); if (!isFinite(Ca)) Ca = ma / (Ea * Fa); Da = true; qa.avisos.push("Combinação quase permanente (Nsg ou Msg) não informada: tomados como Nd e M1d,A divididos por γn·" + j(Fa, 2) + " (a favor da segurança)"); }
var Ga = g(Aa.umidadePct, e("fluenciaUmidadePadraoPct", 55)), Ha = g(Aa.t0Dias, e("fluenciaT0PadraoDias", 30)), Ia = ia * za / (ia + za);
var Ja = g(Aa.phi, NaN);
if (!(Ja > 0)) Ja = x(la.fck, Ga, Ia, Ha, function (_a) { qa.avisos.push("Fluência (8.2.11): " + _a); });
if (!(Ja > 0)) { qa.ok = false; qa.limite = "fluencia-sem-phi"; qa.motivo = "coeficiente de fluência φ indisponível (Tabela 8.1 ausente nos dados)"; return qa; }
var Ka = y(g(Aa.L, ja)), La = z({ h: ia, b: za, le: ja, Nsg: Ba, Msg: Ca, ea: Ka, phi: Ja, Eci: la.Eci });
l(ha, pa + "phi", "Coeficiente de fluência φ(t∞,t0)", Ja, "-", "Tabela 8.1, interpolação linear: U = " + j(Ga, 0) + " %, 2Ac/u = " + j(Ia, 1) + " cm, t0 = " + j(Ha, 0) + " dias, fck = " + j(la.fck, 0) + " MPa", "NBR 6118 8.2.11, Tabela 8.1");
if (!La.ok) { qa.ok = false; qa.limite = "fluencia-instavel"; qa.motivo = "direção: " + La.motivo; return qa; }
l(ha, pa + "ecc", "Excentricidade adicional por fluência ecc", La.ecc, "cm", "ecc = (Msg/Nsg + ea)·(2,718^[φ·Nsg/(Ne − Nsg)] − 1) = (" + j(La.eSg, 2) + " + " + j(Ka, 2) + ")·" + j(La.fator, 3) + "; Ne = 10·Eci·Ic/ℓe² = " + j(La.Ne, 0) + " kN, Nsg = " + j(Ba, 1) + " kN" + (Da ? " (QP estimada)" : ""), "NBR 6118 15.8.4");
var Ma = l(ha, pa + "M1ef", "Momento de 1ª ordem com fluência", Math.max(ua * ma, sa) + ka * La.ecc, "kN·cm", "M1ef = máx(αb·M1d,A; M1d,mín) + Nd·ecc", "NBR 6118 15.8.4 ('como se fosse um efeito imediato que se soma à excentricidade e1')");
var Na = ka / (oa * la.fcd), Oa = ka * ja * ja / e("pilarSegundaOrdemDivisor", 10) * v(Na, ia), Pa = Math.max(ma, sa);
var Qa = fa.mn1rPiso === false ? 0 : (fa.metodo === "rigidez" ? Math.max(w(ia, ka, ja, ua * Pa), Pa) : Math.max(Math.max(ua * ma, sa) + Oa, ma));
qa.acoplado = { piso: Qa, pisoMetodo: fa.metodo === "rigidez" ? "rigidez" : "curvatura", modo: fa.mn1rModo === "calculo" ? "calculo" : "norma", h: ia, b: za, le: ja, Nd: ka, M1ef: Ma, M1dA: ma, Mmin: sa, ecc: La.ecc, phi: Ja, ea: Ka, Nsg: Ba, Msg: Ca, Ne: La.Ne, U: Ga, t0: Ha, hfic: Ia, qpEstimada: Da };
qa.ok = true; qa.metodo = "acoplado M-N-1/r + fluência"; qa.M2d = 0; qa.curvatura = null; qa.rigidez = null; qa.Mfim = ya;
qa.MC = Math.max(Ma, ma, Qa); qa.Mtot = Math.max(qa.MC, ya); qa.provisorio = true;
if (fa.bars && fa.dir) {
var Ra = F(qa.acoplado, fa.bars, fa.dir, la);
if (!Ra.ok) { qa.ok = false; qa.limite = "instavel"; qa.motivo = Ra.motivo; return qa; }
qa.provisorio = false; qa.acopl = Ra; qa.M2d = Ra.M2d; qa.MC = Ra.Mtot; qa.Mtot = Math.max(Ra.Mtot, ya);
l(ha, pa + "invr", "Curvatura na seção crítica (diagrama M-N-1/r)", Ra.invr, "1/cm", "1/r do equilíbrio M_int(1/r; N* = Nd/γf3, pico 1,10·fcd) = M1*+N*·ℓe²/10·1/r", "NBR 6118 15.8.3.3.4, 15.3.1, Fig. 15.1");
l(ha, pa + "M2d", "Momento de 2ª ordem (acoplado a M-N-1/r)", Ra.M2d, "kN·cm", "M2d = Nd·ℓe²/10·1/r", "NBR 6118 15.8.3.3.4");
l(ha, pa + "Mtot.acopl", "Momento total (acoplado a M-N-1/r + fluência)", Ra.Mtot, "kN·cm", "Md,tot = M1ef + M2d ≥ M1d,A", "NBR 6118 15.8.3.3.4 e 15.8.4");
}
return qa;
}
var Sa = l(ha, pa + "nu", "Força normal adimensional", ka / (oa * la.fcd), "-", "ν = Nd/(Ac·fcd)", "NBR 6118 15.8.3.3.2");
var Ta = l(ha, pa + "invr", "Curvatura na seção crítica", v(Sa, ia), "1/cm", "1/r = 0,005/[h·(ν + 0,5)] ≤ 0,005/h", "NBR 6118 15.8.3.3.2");
var Ua = l(ha, pa + "M2d", "Momento de 2ª ordem (curvatura aproximada)", ka * ja * ja / e("pilarSegundaOrdemDivisor", 10) * Ta, "kN·cm", "M2d = Nd·ℓe²/10·1/r", "NBR 6118 15.8.3.3.2");
var Va = Math.max(ua * ma, sa);
var Wa = Math.max(Va + Ua, ma);
qa.curvatura = { nu: Sa, invr: Ta, M2d: Ua, base: Va, Mtot: Wa, e2: Ua / ka };
l(ha, pa + "Mtot.curv", "Momento total (curvatura aproximada)", Wa, "kN·cm", "Md,tot = máx(αb·M1d,A; M1d,mín) + M2d ≥ M1d,A", "NBR 6118 15.8.3.3.2; M1d,mín: 11.3.3.4.3");
var Xa = Math.max(ma, sa), Ya = w(ia, ka, ja, ua * Xa);
Ya = Math.max(Ya, Xa);
qa.rigidez = { Msd: Ya, M1dAef: Xa, kappa: 32 * (1 + 5 * Ya / (ia * ka)) * Sa };
l(ha, pa + "Mtot.rig", "Momento total (rigidez κ aproximada)", Ya, "kN·cm", "a·M² + b·M + c = 0; a = 5h, b = h²Nd − Nd·ℓe²/320 − 5h·αb·M1d,A, c = −Nd·h²·αb·M1d,A (M1d,A ≥ M1d,mín)", "NBR 6118 15.8.3.3.3");
var Za = fa.metodo === "rigidez" ? "rigidez" : "curvatura";
qa.ok = true; qa.metodo = Za; qa.M2d = Ua; qa.MC = Za === "rigidez" ? Ya : Wa; qa.Mfim = ya; qa.Mtot = Math.max(qa.MC, ya);
l(ha, pa + "Mtot", "Momento total de cálculo (método: " + Za + ")", qa.Mtot, "kN·cm", "máx(Md,tot da seção C; M1d,A; M1d,mín)", "NBR 6118 15.8.3.3");
return qa;
}
function H(fa, ga) {
if (fa <= 0) return 0;
if (fa >= ga.ec2) return ga.ac * ga.fcd;
return ga.ac * ga.fcd * (1 - Math.pow(1 - fa / ga.ec2, ga.nPar));
}
function I(fa, ga) { var ha = fa * ga.Es; return ha > ga.fyd ? ga.fyd : (ha < -ga.fyd ? -ga.fyd : ha); }
function J(fa, ga, ha, ia, ja) {
var ka = -1e30, la = 1e30, ma, na;
if (Math.abs(ia) > 1e-12) { ma = (ja * ha - fa / 2) / ia; na = (ja * ha + fa / 2) / ia; ka = Math.max(ka, Math.min(ma, na)); la = Math.min(la, Math.max(ma, na)); }
else if (Math.abs(ja * ha) > fa / 2) return null;
if (Math.abs(ha) > 1e-12) { ma = (-ga / 2 - ja * ia) / ha; na = (ga / 2 - ja * ia) / ha; ka = Math.max(ka, Math.min(ma, na)); la = Math.min(la, Math.max(ma, na)); }
else if (Math.abs(ja * ia) > ga / 2) return null;
if (!(la > ka)) return null;
var oa = (ka + la) / 2;
K.L = la - ka; K.xm = ja * ha - oa * ia; K.ym = ja * ia + oa * ha;
return K;
}
var K = { L: 0, xm: 0, ym: 0 };
function L(fa, ga, ha, ia, ja, ka, la) {
var ma = Math.cos(ha), na = Math.sin(ha), oa = (fa.hx * ma + fa.hy * na) / 2, pa = 2 * oa, qa = 1e30, ra;
for (ra = 0; ra < ga.length; ra++) qa = Math.min(qa, ga[ra].x * ma + ga[ra].y * na);
var sa = ga.length ? oa - qa : 0.95 * pa, ta = ja.ecu / (ja.ecu + ja.esMax) * sa, ua;
if (ia <= ta) ua = ja.esMax / (sa - ia); else if (ia <= pa) ua = ja.ecu / ia; else ua = ja.ec2 / (ia - ja.pivC * pa);
var va = 0, wa = 0, xa = 0, ya = [], za = Math.min(ia, pa), Aa;
if (ka === "retangular") ya.push([0, Math.min(ja.lam * ia, pa), 0]);
else { Aa = Math.max(0, Math.min(za, ia - ja.ec2 / ua)); ya.push([0, Aa, 0]); ya.push([Aa, za, 1]); }
ya.forEach(function (Ea) {
if (!(Ea[1] > Ea[0])) return;
var Fa = (Ea[1] - Ea[0]) / la, Ga, Ha, Ia, Ja, Ka;
for (Ga = 0; Ga < la; Ga++) {
Ha = Ea[0] + (Ga + 0.5) * Fa; Ia = J(fa.hx, fa.hy, ma, na, oa - Ha); if (!Ia) continue;
Ja = Ea[2] ? H(ua * (ia - Ha), ja) : ja.ac * ja.fcd;
Ka = Ja * Ia.L * Fa; va += Ka; wa += Ka * Ia.xm; xa += Ka * Ia.ym;
}
});
var Ba = 1e9, Ca;
for (ra = 0; ra < ga.length; ra++) {
var Da = ua * (ia - (oa - (ga[ra].x * ma + ga[ra].y * na))); Ba = Math.min(Ba, Da);
Ca = I(Da, ja) * ga[ra].As; va += Ca; wa += Ca * ga[ra].x; xa += Ca * ga[ra].y;
}
return { N: va, Mx: wa, My: xa, kappa: ua, xn: ia, D: pa, ds: sa, epsMinBarra: Ba, epsTopo: ua * ia };
}
var M = null;
function N(fa, ga, ha, ia, ja, ka) {
if (M) { var la = ha + "|" + (ka || 0), ma = M[la]; if (ma) return ma; var na = O(fa, ga, ha, ia, ja, ka); M[la] = na; return na; }
return O(fa, ga, ha, ia, ja, ka);
}
function O(fa, ga, ha, ia, ja, ka) {
ja = ja || {}; ka = ka || 0;
var la = g(ja.fatias, e("integracaoFatias", 240)), ma = ja.modo || "parabola", na = fa.hx * Math.cos(ka) + fa.hy * Math.sin(ka);
function oa(Da) { var Ea = na * Da / (1 - Da); return L(fa, ga, ka, Ea, ia, ma, la); }
var pa = 1e-9, qa = 1 - 1e-9, ra = oa(pa), sa = oa(qa);
if (sa.N < ha - 1e-9) return { ok: false, motivo: "Nd = " + j(ha, 1) + " kN acima da resistência à compressão centrada (" + j(sa.N, 1) + " kN) para esta armadura", Nmax: sa.N };
if (ra.N > ha + 1e-9) return { ok: false, motivo: "Nd abaixo da resistência à tração: fora do campo (flexo-tração)", Nmin: ra.N };
var ta, ua, va = null, wa = ra.N - ha, xa = sa.N - ha, ya = 0, za = 1e-10 * (1 + Math.abs(ha)), Aa;
for (ta = 0; ta < 200; ta++) {
Aa = qa - pa;
ua = (xa - wa) > 0 ? (pa * xa - qa * wa) / (xa - wa) : (pa + qa) / 2;
if (!(ua > pa + 0.02 * Aa && ua < qa - 0.02 * Aa)) ua = (ta % 3 === 2 || !(ua > pa && ua < qa)) ? (pa + qa) / 2 : Math.min(qa - 0.02 * Aa, Math.max(pa + 0.02 * Aa, ua));
va = oa(ua);
if (Math.abs(va.N - ha) <= za) break;
if (va.N < ha) pa = ua; else qa = ua;
if (qa === ua) { xa = va.N - ha; if (ya === 1) wa /= 2; ya = 1; } else { wa = va.N - ha; if (ya === -1) xa /= 2; ya = -1; }
if (qa - pa < 1e-15 * (qa + pa)) { va = oa((pa + qa) / 2); break; }
}
var Ba = va.xn, Ca = Ba <= va.ds * ia.ecu / (ia.ecu + ia.esMax) ? 2 : (va.epsMinBarra <= -ia.fyd / ia.Es ? 3 : (Ba <= va.D ? (va.epsMinBarra < 0 ? 4 : 5) : 5));
va.ok = true; va.dominio = Ca; va.theta = ka; return va;
}
function P(fa, ga, ha, ia, ja, ka) {
var la = [], ma; ka = ka || 16;
for (ma = 0; ma <= ka; ma++) { var na = ma * Math.PI / 2 / ka, oa = N(fa, ga, ha, ia, ja, na); if (!oa.ok) return { ok: false, motivo: oa.motivo }; la.push({ theta: na, Mx: Math.abs(oa.Mx), My: Math.abs(oa.My) }); }
return { ok: true, pontos: la };
}
function Q(fa, ga, ha, ia, ja, ka, la) {
var ma = Math.sqrt(ia * ia + ja * ja), na, oa = 0, pa = Math.PI / 2;
if (ma < 1e-9) return { ok: true, MR: Infinity, eta: 0, Mrx: 0, Mry: 0, theta: 0 };
var qa = Math.atan2(Math.abs(ja), Math.abs(ia));
if (qa < 1e-9 || qa > Math.PI / 2 - 1e-9) {
var ra = qa < 1e-9 ? 0 : Math.PI / 2; na = N(fa, ga, ha, ka, la, ra);
if (!na.ok) return { ok: false, motivo: na.motivo, eta: Infinity };
var sa = qa < 1e-9 ? Math.abs(na.Mx) : Math.abs(na.My);
return { ok: true, MR: sa, Mrx: Math.abs(na.Mx), Mry: Math.abs(na.My), theta: ra, dominio: na.dominio, xn: na.xn, eta: ma / sa };
}
function ta(Ga) { var Ha = N(fa, ga, ha, ka, la, Ga); return Ha.ok ? { q: Ha, a: Math.atan2(Math.abs(Ha.My), Math.abs(Ha.Mx)) } : null; }
var ua = ta(oa), va = ta(pa), wa, xa, ya;
if (!ua || !va) return { ok: false, motivo: "seção não resiste a Nd", eta: Infinity };
var za = 8, Aa = ua, Ba = oa, Ca = false;
for (wa = 1; wa <= za; wa++) { var Da = wa * Math.PI / 2 / za, Ea = ta(Da); if (Ea && Ea.a >= qa) { oa = Ba; pa = Da; ua = Aa; va = Ea; Ca = true; break; } Aa = Ea || Aa; Ba = Da; }
if (!Ca) { oa = Ba; pa = Math.PI / 2; }
for (wa = 0; wa < 30; wa++) { xa = (oa + pa) / 2; ya = ta(xa); if (!ya) break; if (ya.a < qa) oa = xa; else pa = xa; }
xa = (oa + pa) / 2; ya = ta(xa); if (!ya) return { ok: false, motivo: "seção não resiste a Nd", eta: Infinity };
var Fa = Math.sqrt(h(ya.q.Mx) + h(ya.q.My));
return { ok: true, MR: Fa, Mrx: Math.abs(ya.q.Mx), Mry: Math.abs(ya.q.My), theta: xa, dominio: ya.q.dominio, xn: ya.q.xn, eta: ma / Fa };
}
function R(fa, ga, ha, ia, ja, ka, la, ma) {
var na = N(fa, ga, ha, ka, la, 0), oa = N(fa, ga, ha, ka, la, Math.PI / 2);
if (!na.ok || !oa.ok) return { ok: false, motivo: (na.ok ? oa : na).motivo };
var pa = g(ma, e("obliquaAlphaRetangular", 1.2)), qa = Math.abs(na.Mx), ra = Math.abs(oa.My);
return { ok: true, alfa: pa, MRdxx: qa, MRdyy: ra, valor: Math.pow(Math.abs(ia) / qa, pa) + Math.pow(Math.abs(ja) / ra, pa) };
}
function S(fa, ga, ha, ia) {
return function (ja) {
return ia === "y" ? [{ x: 0, y: -(ga / 2 - ha), As: ja / 2 }, { x: 0, y: ga / 2 - ha, As: ja / 2 }] : [{ x: -(fa / 2 - ha), y: 0, As: ja / 2 }, { x: fa / 2 - ha, y: 0, As: ja / 2 }];
};
}
function T(fa, ga, ha, ia, ja, ka) {
var la = fa / 2 - ha, ma = ga / 2 - ia, na = [], oa, pa, qa;
for (qa = -1; qa <= 1; qa += 2) for (pa = -1; pa <= 1; pa += 2) na.push({ x: pa * la, y: qa * ma, lado: "canto" });
for (oa = 1; oa <= ja; oa++) { var ra = -la + oa * 2 * la / (ja + 1); na.push({ x: ra, y: -ma, lado: "x" }); na.push({ x: ra, y: ma, lado: "x" }); }
for (oa = 1; oa <= ka; oa++) { var sa = -ma + oa * 2 * ma / (ka + 1); na.push({ x: -la, y: sa, lado: "y" }); na.push({ x: la, y: sa, lado: "y" }); }
return na;
}
function U(fa, ga, ha, ia, ja, ka) {
var la = T(fa, ga, ha, ia, ja, ka);
return function (ma) { return la.map(function (na) { return { x: na.x, y: na.y, As: ma / la.length }; }); };
}
function V(fa, ga, ha, ia, ja, ka, la) {
if (Math.abs(ja) < 1e-9 && Math.abs(ia) >= 1e-9) { var ma = N(fa, ga, ha, ka, la, 0); return ma.ok ? Math.abs(ia) / Math.abs(ma.Mx) : Infinity; }
if (Math.abs(ia) < 1e-9 && Math.abs(ja) >= 1e-9) { var na = N(fa, ga, ha, ka, la, Math.PI / 2); return na.ok ? Math.abs(ja) / Math.abs(na.My) : Infinity; }
var oa = Q(fa, ga, ha, ia, ja, ka, la); return oa.ok ? oa.eta : Infinity;
}
function W(fa, ga, ha, ia, ja, ka, la, ma) {
var na = 0, oa = la, pa;
if (V(fa, ga(oa), ha, ia, ja, ka, ma) > 1) return { ok: false, As: Infinity, motivo: "As > As,máx = " + j(la, 1) + " cm² não basta" };
if (V(fa, ga(1e-6), ha, ia, ja, ka, ma) <= 1) return { ok: true, As: 0 };
for (pa = 0; pa < 26; pa++) { var qa = (na + oa) / 2; if (V(fa, ga(qa), ha, ia, ja, ka, ma) > 1) na = qa; else oa = qa; }
return { ok: true, As: oa };
}
function X(fa, ga, ha) {
var ia = Math.max(e("pilarAsMinNdFator", 0.15) * fa / ha.fyd, e("pilarAsMinTaxa", 0.004) * ga);
return { AsMin: ia, AsMax: e("pilarAsMaxTaxa", 0.04) * ga };
}
function Y(fa, ga) { return Math.max(e("pilarEspLivreMinMm", 20), fa, e("pilarEspLivreAgregado", 1.2) * ga) / 10; }
function Z(fa, ga, ha) {
var ia = e("estriboBitolasMm", [5, 6.3, 8, 10]).filter(function (ma) { return (ha === "CA60" || ma >= 6.3) && ma >= e("pilarEstriboPhiMinMm", 5) && ma >= e("pilarEstriboPhiFracao", 0.25) * fa - 1e-9; });
if (!ia.length) return { ok: false, motivo: "nenhuma bitola de estribo atende φt ≥ φ/4" };
var ja = ia[0], ka = Math.min(e("pilarEstriboSmaxMm", 200) / 10, ga, e("pilarEstriboSmaxPhiCA50", 12) * fa / 10), la = Math.floor(ka / 0.5) * 0.5;
return { ok: true, phiT: ja, s: la, smax: ka, aco: ha || "CA50", texto: "φ " + j(ja, 1) + " c/" + j(la, 1) };
}
function _(fa, ga, ha, ia, ja, ka) {
var la = e("pilarFlambagemDistPhiT", 20) * ka / 10, ma = e("pilarFlambagemMaxBarrasTrecho", 2), na = { x: [], y: [] };
["x", "y"].forEach(function (qa) {
[-1, 1].forEach(function (ra) {
var sa = fa.filter(function (va) { return va.lado === qa && (qa === "x" ? Math.abs(va.y - ra * (ha / 2 - ja)) < 1e-6 : Math.abs(va.x - ra * (ga / 2 - ia)) < 1e-6); });
var ta = sa.map(function (va) { return qa === "x" ? va.x : va.y; }), ua = (qa === "x" ? ga / 2 - ia : ha / 2 - ja);
sa.forEach(function (va, wa) {
var xa = ta[wa], ya = xa + ua, za = ua - xa, Aa = false;
function Ba(Ca, Da) { var Ea = 0; ta.forEach(function (Fa) { var Ga = Da === "A" ? Fa + ua : ua - Fa; if (Ga > 1e-6 && Ga <= la + 1e-6) Ea++; }); return Ea; }
if (ya <= la + 1e-6 && Ba(la, "A") <= ma) Aa = true;
if (za <= la + 1e-6 && Ba(la, "B") <= ma) Aa = true;
if (!Aa) na[qa].push({ x: va.x, y: va.y });
});
});
});
var oa = na.x.length / 2, pa = na.y.length / 2;
return { semProtecao: na.x.concat(na.y), grampos: Math.ceil(oa) + Math.ceil(pa), distancia: la, ok: na.x.length + na.y.length === 0 };
}
function $(fa, ga, ha, ia, ja, ka, la, ma, na) {
var oa = [], pa = Math.min(fa, ga), qa = e("bitolasMm", []).filter(function (sa) { return sa >= e("pilarPhiMinMm", 10) && sa <= Math.min(e("pilarPhiMaxFracaoB", 0.125) * pa * 10 + 1e-9, g(na && na.phiMax, 25)); });
var ra = Math.min(e("pilarEspMaxEixosFracao", 2) * pa, e("pilarEspMaxEixosMm", 400) / 10);
qa.forEach(function (sa) {
var ta = ha + ia / 10 + sa / 20, ua = fa / 2 - ta, va = ga / 2 - ta, wa, xa, ya = Y(sa, ja);
if (!(ua > 0 && va > 0)) return;
for (wa = 0; wa <= 10; wa++) {
var za = 2 * ua / (wa + 1); if (za > ra + 1e-9 || za - sa / 10 < ya - 1e-9) { if (za - sa / 10 < ya - 1e-9) break; continue; }
for (xa = 0; xa <= 10; xa++) {
var Aa = 2 * va / (xa + 1); if (Aa > ra + 1e-9 || Aa - sa / 10 < ya - 1e-9) { if (Aa - sa / 10 < ya - 1e-9) break; continue; }
var Ba = 4 + 2 * wa + 2 * xa, Ca = Ba * k(sa);
if (Ca < ka - 1e-9 || Ca > la + 1e-9 || Ca < 0.97 * ma) continue;
oa.push({ phi: sa, nx: wa, ny: xa, n: Ba, AsEf: Ca, dl: ta, el: ya, px: za, py: Aa });
}
}
});
oa.sort(function (sa, ta) { return sa.AsEf - ta.AsEf || sa.n - ta.n || ta.phi - sa.phi; });
return oa;
}
function aa(fa, ga) {
ga = ga || {};
var ha = ga.fixo || null, ia = [];
if (ha) {
var ja = ha.phiT && e("estriboBitolasMm", [5, 6.3, 8, 10]).indexOf(ha.phiT) < 0 ? "bitola de estribo de " + j(ha.phiT, 1) + " mm não existe" : (ha.s != null && !(ha.s >= 5) ? "espaçamento de estribo menor que 5 cm" : null);
if (ja) return { id: fa.id, marca: fa.marca || "", ok: false, atende: false, motivo: "Ferro informado: " + ja + ".", aproveitamento: Infinity, passos: [], avisos: [], pendencias: [] };
}
if (ha && ha.phiT) { var ka = {}, la; for (la in fa) ka[la] = fa[la]; ka.phiEstribo = ha.phiT; fa = ka; }
var ma = [], na = [], oa = [], pa = d(), qa = fa.hx * 100, ra = fa.hy * 100, sa = qa * ra, ta = Math.min(qa, ra);
var ua = { e: fa, opcUsada: ga, id: fa.id, marca: fa.marca || "", rotulo: m, passos: ma, avisos: na, pendencias: oa, secao: { hx: qa, hy: ra, Ac: sa } };
function va(Xb) { ua.ok = false; ua.atende = false; ua.motivo = Xb; ua.aproveitamento = Infinity; return ua; }
var wa = n(fa.fck, fa.fyk, { agregado: fa.agregado }); if (!wa.ok) return va(wa.motivo);
if (Math.max(qa, ra) > e("pilarParedeRazao", 5) * ta + 1e-9) return va("maior dimensão > 5 × a menor: pilar-parede (18.5) — fora do motor");
var xa = ga.permitirPilar12 != null ? !!ga.permitirPilar12 : (fa.permitirPilar12 != null ? !!fa.permitirPilar12 : !!e("pilarPermitir12Padrao", false));
var ya = p(ta, sa, { permitirPilar12: xa }); if (!ya.ok) return va(ya.motivo);
var za = l(ma, "gammaN", "Coeficiente adicional γn", ya.gammaN, "-", "γn = 1,95 − 0,05·b (b = " + j(ta, 1) + " cm)" + (ya.foraNorma ? " — EXTRAPOLADO da Tabela 13.1 (opção de pilar de 12 cm, decisão do produto)" : ""),
ya.foraNorma ? "NBR 6118:2003 13.2.3 (revogada) + estudo UEPG 2023 — decisão do produto; fora da 6118:2023" : "NBR 6118 13.2.3, Tabela 13.1");
if (ya.foraNorma) {
ua.foraNorma = ya.foraNorma;
na.push("PILAR " + (fa.marca || fa.id) + " " + ya.foraNorma.texto.toUpperCase() + ": menor dimensão " + j(ta, 1) + " cm, abaixo do mínimo de " + ya.foraNorma.minimoNorma2023Cm + " cm da 6118:2023; γn = " + j(za, 3) + " extrapolado da Tabela 13.1 (6118:2003, revogada). Decisão do responsável técnico (ART); a folha sai 'NÃO LIBERADO' sem a assinatura do RT.");
oa.push("Pilar de " + j(ta, 1) + " cm (fora da NBR 6118:2023, 13.2.3): status decisao-produto — fonte 6118:2003 13.2.3 (revogada) + estudo UEPG 2023 (referência completa a conferir); o RT assume.");
}
ua.gammaN = za; ua.material = { fck: wa.fck, fyk: wa.fyk, fcd: wa.fcd, fyd: wa.fyd };
var Aa = f(fa.casos); if (!Aa.length) return va("sem combinação de esforços");
var Ba = Aa.filter(function (Xb) { return !(Xb.Nd > 0); });
if (Ba.length) { ua.semCalculo = true; return va("flexo-tração não implementada: combinação " + Ba.map(function (Xb) { return Xb.id; }).join(", ") + " com N ≥ 0 (tração) — o engenheiro dimensiona à parte"); }
var Ca = fa.lex * 100, Da = fa.ley * 100;
var Ea = fa.posicao || "intermediario";
ua.posicao = Ea;
var Fa = g(fa.phiEstribo, 6.3), Ga = pa.cobrimento(g(fa.caa, 2), wa.fck, !!fa.controleRigoroso);
l(ma, "cobrimento", "Cobrimento nominal", Ga, "cm", "Tabela 7.2 (pilar), CAA " + g(fa.caa, 2), "NBR 6118 7.4.7.6");
var Ha = [], Ia = null, Ja = {};
Aa.forEach(function (Xb) {
var Yb = za * Xb.Nd, Zb = { id: Xb.id, Nd: Yb, dir: {}, secoes: {} }, _b = true;
["x", "y"].forEach(function ($b) {
var ac = $b === "x" ? qa : ra, bc = $b === "x" ? Ca : Da, cc = Xb[$b] || {}, dc = 100 * za * g(cc.MA, 0), ec = 100 * za * g(cc.MB, 0);
var fc = Math.abs(dc) >= Math.abs(ec) ? dc : ec, gc = Math.abs(dc) >= Math.abs(ec) ? ec : dc, hc = Math.abs(fc) > 1e-9 ? gc / fc : 0;
var ic = 100 * za * g(cc.Mlance, 0), jc = Math.abs(fc);
if (ic > jc + 1e-9) { jc = ic; hc = 1; Ja[$b] = true; }
var kc = fa.qp || null, lc = kc && kc[$b] && kc[$b].M != null && isFinite(Number(kc[$b].M)) ? Math.abs(Number(kc[$b].M)) : NaN;
var mc = { Nsg: kc ? g(kc.N, 0) : 0, Msg: 100 * lc, L: fa.L != null ? fa.L * 100 : undefined, umidadePct: ga.umidadePct != null ? ga.umidadePct : fa.umidadePct, t0Dias: ga.t0Dias != null ? ga.t0Dias : fa.t0Dias, phi: ga.phiFluencia != null ? ga.phiFluencia : fa.phiFluencia };
var nc = G({ h: ac, b: $b === "x" ? ra : qa, le: bc, Nd: Yb, MA: jc, rB: hc, Ac: sa, mat: wa, metodo: ga.metodo || fa.metodo, gN: za, flu: mc, mn1rModo: ga.mn1rModo || fa.mn1rModo, mn1rPiso: ga.mn1rPiso != null ? ga.mn1rPiso : fa.mn1rPiso }, "c" + Xb.id + "." + $b);
nc.MA = jc; nc.MBabs = Math.abs(gc); Zb.dir[$b] = nc;
if (!nc.ok) { _b = false; if (!Ia) Ia = "direção " + $b + ": " + nc.motivo; }
});
Zb.ok = _b;
if (_b) {
["x", "y"].forEach(function ($b) {
var ac = Zb.dir[$b], bc = Xb[$b] || {};
Zb.secoes[$b] = { base: Math.max(Math.abs(g(bc.MA, 0)) * 100 * za, ac.Mmin), topo: Math.max(Math.abs(g(bc.MB, 0)) * 100 * za, ac.Mmin), C: ac.Mtot };
});
}
Ha.push(Zb);
});
ua.casos = Ha;
["x", "y"].forEach(function (Xb) { if (Ja[Xb]) na.push("Direção " + Xb + ": em alguma combinação o maior |M| ao longo do lance (estações de todas as barras) passa o das extremidades — adotado como M1d,A, com αb = 1,0."); });
var Ka = Ha.filter(function (Xb) { return Xb.ok; });
if (!Ka.length) {
if (Ia) {
var La = va(Ia);
var Ma = Ha.map(function (Xb) { return ["x", "y"].map(function (Yb) { return Xb.dir[Yb] && !Xb.dir[Yb].ok ? Xb.dir[Yb].limite : null; }); }).reduce(function (Xb, Yb) { return Xb.concat(Yb); }, []).filter(Boolean);
if (!ga.semSugestao && Ma.some(function (Xb) { return /^lambda|^fluencia|^instavel/.test(Xb); })) {
La.sugestao = ba(fa, ga);
if (La.sugestao && La.sugestao.ok) na.push("Sugestão de seção: " + La.sugestao.texto + ".");
}
return La;
}
return va(Ha.map(function (Xb) { return "caso " + Xb.id + ": " + Xb.motivo; }).join("; "));
}
Ha.filter(function (Xb) { return !Xb.ok && Xb.motivo; }).forEach(function (Xb) { na.push("Caso " + Xb.id + " ignorado: " + Xb.motivo + "."); });
if (Ha.some(function (Xb) { return !Xb.ok && !Xb.motivo; })) na.push("Há combinações fora do campo do motor (λ > 140 ou fluência instável): " + (Ia || "") + ".");
var Na = Ka.slice().sort(function (Xb, Yb) { return Yb.Nd - Xb.Nd; })[0];
["x", "y"].forEach(function (Xb) { Na.dir[Xb].passos.forEach(function (Yb) { ma.push(Yb); }); });
ua.esbeltez = { x: Na.dir.x.lambda, y: Na.dir.y.lambda };
ua.criticos = Ka.map(function (Xb) { return Xb.id; });
function Oa(Xb) {
var Yb = [], Zb = Xb.secoes.x, _b = Xb.secoes.y, $b = Xb.dir.x, ac = Xb.dir.y;
var bc = Math.max(Zb.topo, Zb.base, Zb.C), cc = Math.max(_b.topo, _b.base, _b.C);
Yb.push({ tipo: "FCN-x", caso: Xb.id, Nd: Xb.Nd, Mdx: bc, Mdy: 0 }); Yb.push({ tipo: "FCN-y", caso: Xb.id, Nd: Xb.Nd, Mdx: 0, Mdy: cc });
var dc = $b.M1dA > $b.Mmin + 1e-9 && ac.M1dA > ac.Mmin + 1e-9;
if (Ea === "canto" || dc || ga.obliquaSempre) ["topo", "base", "C"].forEach(function (ec) { Yb.push({ tipo: "oblíqua-" + ec, caso: Xb.id, Nd: Xb.Nd, Mdx: Zb[ec], Mdy: _b[ec] }); });
return Yb;
}
var Pa = []; Ka.forEach(function (Xb) { Pa = Pa.concat(Oa(Xb)); });
ua.verificacoes = Pa.length;
var Qa = Ka.some(function (Xb) { return Xb.dir.x.acoplado || Xb.dir.y.acoplado; }), Ra = null, Sa = 0, Ta = 0;
function Ua(Xb) {
var Yb = null;
Ka.forEach(function (Zb) {
["x", "y"].forEach(function (_b) {
var $b = Zb.dir[_b]; if (!$b.acoplado) return;
var ac = F($b.acoplado, Xb, _b, wa); $b.acopl = ac;
if (!ac.ok) { if (!Yb) Yb = "caso " + Zb.id + " direção " + _b + ": " + ac.motivo; return; }
$b.provisorio = false; $b.M2d = ac.M2d; $b.MC = ac.Mtot; $b.Mtot = Math.max(ac.Mtot, $b.Mfim); Zb.secoes[_b].C = $b.Mtot;
$b.passosAcopl = [];
l($b.passosAcopl, "c" + Zb.id + "." + _b + ".invr", "Curvatura na seção crítica (diagrama M-N-1/r)", ac.invr, "1/cm", "1/r do equilíbrio M_int(1/r; N* = Nd/γf3, pico 1,10·fcd) = M1*+N*·ℓe²/10·1/r", "NBR 6118 15.8.3.3.4, 15.3.1, Fig. 15.1");
l($b.passosAcopl, "c" + Zb.id + "." + _b + ".M2d", "Momento de 2ª ordem (acoplado a M-N-1/r)", ac.M2d, "kN·cm", "M2d = Nd·ℓe²/10·1/r", "NBR 6118 15.8.3.3.4");
if (ac.Mtot > ac.MtotMN1r + 1e-9) l($b.passosAcopl, "c" + Zb.id + "." + _b + ".piso", "Momento adotado: piso do pilar-padrão aproximado (" + $b.acoplado.pisoMetodo + ")", ac.Mtot, "kN·cm", "Momento adotado: piso do pilar-padrão aproximado (" + $b.acoplado.pisoMetodo + ") = " + j(ac.Mtot, 0) + " kN·cm, maior que o acoplado (" + j(ac.MtotMN1r, 0) + " kN·cm) — NBR 6118 15.8.3.3.4 aplicado com piso até validação", "NBR 6118 15.8.3.3.4 (piso, opc.mn1rPiso)");
l($b.passosAcopl, "c" + Zb.id + "." + _b + ".Mtot.acopl", "Momento total (acoplado a M-N-1/r + fluência)", ac.Mtot, "kN·cm", "Md,tot = M1ef + M2d ≥ M1d,A", "NBR 6118 15.8.3.3.4 e 15.8.4");
});
});
return Yb ? { ok: false, motivo: Yb } : { ok: true };
}
function Va() { Pa = []; Ka.forEach(function (Xb) { Pa = Pa.concat(Oa(Xb)); }); ua.verificacoes = Pa.length; }
function Wa() {
if (!Qa) return;
var Xb = ["x", "y"].map(function (Yb) { var Zb = Na.dir[Yb]; return Zb && Zb.acoplado ? { d: Yb, q: Zb } : null; }).filter(Boolean);
ua.acoplado = Xb.map(function (Yb) { var Zb = Yb.q.acoplado; return { dir: Yb.d, lambda: Yb.q.lambda, phi: Zb.phi, ecc: Zb.ecc, ea: Zb.ea, Nsg: Zb.Nsg, Msg: Zb.Msg, Ne: Zb.Ne, umidadePct: Zb.U, t0Dias: Zb.t0, espFicticiaCm: Zb.hfic, qpEstimada: Zb.qpEstimada, invr: Yb.q.acopl && Yb.q.acopl.ok ? Yb.q.acopl.invr : null, M2d: Yb.q.M2d, Mtot: Yb.q.Mtot }; });
Xb.forEach(function (Yb) {
var Zb = Yb.q.acoplado;
na.push("Direção " + Yb.d + ": λ = " + j(Yb.q.lambda, 1) + " (90 < λ ≤ 140) — 2ª ordem pelo pilar-padrão ACOPLADO a diagramas M-N-1/r (15.8.3.3.4) com FLUÊNCIA (15.8.4): φ = " + j(Zb.phi, 2) + " (Tabela 8.1, U = " + j(Zb.U, 0) + " %, t0 = " + j(Zb.t0, 0) + " d, 2Ac/u = " + j(Zb.hfic, 1) + " cm), ecc = " + j(Zb.ecc, 2) + " cm" + (Zb.qpEstimada ? "; combinação quase permanente ESTIMADA (não veio da análise)" : "") + ". O RT deve CONFIRMAR t0 (padrão do produto 14 dias) e a umidade U (padrão 55 %): são premissas, não dados do projeto.");
(Yb.q.passosAcopl || []).forEach(function (_b) { ma.push(_b); });
});
oa.push("Pilar com 90 < λ ≤ 140: φ da Tabela 8.1 com umidade e t0 de premissa do produto (decisao-produto) quando o projeto não os informa; o M-N-1/r foi conferido por propriedades (monotonia, coerência com o pilar-padrão), não contra exemplo resolvido publicado.");
}
var Xa = Math.max.apply(null, Ka.map(function (Xb) { return Xb.Nd; }));
var Ya = X(Xa, sa, wa);
l(ma, "AsMin", "Armadura mínima", Ya.AsMin, "cm²", "As,mín = máx(0,15·Nd/fyd; 0,004·Ac)", "NBR 6118 17.3.5.3.1");
l(ma, "AsMax", "Armadura máxima", Ya.AsMax, "cm²", "As,máx = 0,04·Ac na seção corrente (os 8 % do 17.3.5.3.2 só valem somando a região de emenda — revisão de cálculo 14/11/2026)", "NBR 6118 17.3.5.3.2");
var Za = Ga + Fa / 10 + 1.6 / 2, _a = 0, $a = { x: 0, y: 0 }, ab = null;
var bb = { hx: qa, hy: ra };
["x", "y"].forEach(function (Xb) {
Ka.forEach(function (Yb) {
var Zb = Xb === "x" ? Math.max(Yb.secoes.x.topo, Yb.secoes.x.base, Yb.secoes.x.C) : Math.max(Yb.secoes.y.topo, Yb.secoes.y.base, Yb.secoes.y.C);
var _b = W(bb, S(qa, ra, Za, Xb), Yb.Nd, Xb === "x" ? Zb : 0, Xb === "y" ? Zb : 0, wa, Ya.AsMax, ga);
if (!_b.ok) { ab = ab || ("caso " + Yb.id + " direção " + Xb + ": " + _b.motivo); $a[Xb] = Infinity; } else $a[Xb] = Math.max($a[Xb], _b.As);
});
_a = Math.max(_a, $a[Xb]);
});
ua.AsCalcFaces = $a;
l(ma, "AsCalc.x", "Armadura calculada, direção x (As/2 em cada face, d' = " + j(Za, 1) + " cm)", $a.x, "cm²", "integração da seção (parábola-retângulo, CA-50): η = Md/MRd = 1", "NBR 6118 17.2.2 e 8.2.10.1");
l(ma, "AsCalc.y", "Armadura calculada, direção y (As/2 em cada face, d' = " + j(Za, 1) + " cm)", $a.y, "cm²", "integração da seção (parábola-retângulo, CA-50): η = Md/MRd = 1", "NBR 6118 17.2.2 e 8.2.10.1");
var cb = g(fa.dmaxMm, e("dmaxAgregadoMm", 19)), db = null, eb = 0, fb = 0, gb = 0, hb;
var ib = null;
if (ha && ha.phi) {
var jb = Math.round(g(ha.nx, -1)), kb = Math.round(g(ha.ny, -1)), lb = Ga + Fa / 10 + ha.phi / 20, mb = Y(ha.phi, cb);
if (e("bitolasMm", []).indexOf(ha.phi) < 0 || !(jb >= 0 && kb >= 0 && jb <= 10 && kb <= 10)) return va("ferros informados inválidos: confira a bitola e o número de barras por face");
var nb = (qa - 2 * lb) / (jb + 1), ob = (ra - 2 * lb) / (kb + 1), pb = 4 + 2 * jb + 2 * kb;
if (!(nb - ha.phi / 10 > 0 && ob - ha.phi / 10 > 0)) return va("as barras informadas não cabem na seção " + j(qa, 0) + " × " + j(ra, 0) + " cm");
ib = { phi: ha.phi, nx: jb, ny: kb, n: pb, AsEf: pb * k(ha.phi), dl: lb, el: mb, px: nb, py: ob };
}
if (isFinite(_a) || ib) {
hb = ib ? [ib] : $(qa, ra, Ga, Fa, cb, Ya.AsMin, Ya.AsMax, _a, ga);
for (var qb = 0; qb < hb.length; qb++) {
var rb = hb[qb]; if (db && rb.AsEf > 1.15 * db.AsEf + 1e-9) break;
if (db && rb.n >= db.n) continue;
var sb = U(qa, ra, rb.dl, rb.dl, rb.nx, rb.ny), tb = sb(rb.AsEf), ub = 0, vb = null;
fb++;
if (Qa) {
Ta++; var wb = Ua(tb);
if (!wb.ok) { Sa++; Ra = Ra || wb.motivo; if (!ib) continue; V(bb, tb, 1, 0, 0, wa, ga); eb = Infinity; db = rb; continue; }
Va();
}
M = {};
try {
for (var xb = 0; xb < Pa.length; xb++) {
var yb = Pa[xb], zb = V(bb, tb, yb.Nd, yb.Mdx, yb.Mdy, wa, ga);
if (zb > ub) { ub = zb; vb = yb; }
if (ub > 1 + 1e-9 && !ib) break;
}
} finally { M = null; }
if (ub <= 1 + 1e-9 || ib) { db = rb; eb = ub; db.pior = vb; }
}
}
ua.tentativas = fb;
if (!db) {
ua.ok = true; ua.atende = false; ua.aproveitamento = Infinity;
Wa();
ua.motivo = ab ? "a seção não resiste: " + ab : (Qa && Sa === Ta && Sa > 0 ? "pilar esbelto instável (15.8.3.3.4): " + Ra : "nenhum arranjo de barras (φ de 10 a 25 mm, taxa ≤ 4 % na seção corrente, espaçamentos do 18.4.2.2) atende aos esforços" + (Qa ? " (2ª ordem pelo pilar-padrão acoplado a M-N-1/r com fluência, λ > 90)" : ""));
na.push("PILAR REPROVADO: " + ua.motivo + ".");
if (!ga.semSugestao) ua.sugestao = ba(fa, ga);
if (ua.sugestao && ua.sugestao.ok) na.push("Sugestão de seção: " + ua.sugestao.texto + ".");
oa.push("SEM FONTE: fyk CA-50 (categoria) e bitolas (NBR 7480 fora da biblioteca)");
return ua;
}
var Ab = db.dl, Bb = T(qa, ra, Ab, Ab, db.nx, db.ny), Cb = U(qa, ra, Ab, Ab, db.nx, db.ny);
if (Qa) { Ua(Cb(db.AsEf)); Va(); }
var Db = 0, Eb = true;
Pa.forEach(function (Xb) { var Yb = W(bb, Cb, Xb.Nd, Xb.Mdx, Xb.Mdy, wa, Ya.AsMax, ga); if (!Yb.ok) Eb = false; else Db = Math.max(Db, Yb.As); });
var Fb = Math.max(Db, Ya.AsMin);
l(ma, "AsCalc", "Armadura calculada com o arranjo escolhido (barras no perímetro)", Db, "cm²", "bisseção em As até η = 1 em todas as verificações", "NBR 6118 17.2.2, 17.2.5");
l(ma, "AsEf", "Armadura efetiva", db.AsEf, "cm²", db.n + " φ " + j(db.phi, 1), "NBR 6118 18.4.2");
var Gb = Z(db.phi, ta, fa.estriboAco || "CA50");
if (ib) {
var Hb = function (Xb, Yb) { ia.push({ nome: Xb, valor: Yb }); if (Yb > 1 + 1e-9) na.push("NÃO ATENDE: " + Xb + " = " + j(i(Yb), 2) + " (> 1)."); };
Hb("Armadura mínima (As,mín/As,ef)", Ya.AsMin / db.AsEf);
Hb("Armadura máxima (As,ef/As,máx)", db.AsEf / Ya.AsMax);
Hb("Espaço livre entre barras (mínimo/livre)", db.el / Math.max(1e-6, Math.min(db.px, db.py) - db.phi / 10));
Hb("Distância entre barras (eixos/máximo)", Math.max(db.px, db.py) / Math.min(e("pilarEspMaxEixosFracao", 2) * ta, e("pilarEspMaxEixosMm", 400) / 10));
Hb("Bitola mínima da barra longitudinal", e("pilarPhiMinMm", 10) / db.phi);
Hb("Bitola máxima (φ ≤ b/8)", db.phi / (e("pilarPhiMaxFracaoB", 0.125) * ta * 10));
}
if (!Gb.ok) { na.push("Estribos: " + Gb.motivo); }
else l(ma, "estribo", "Estribos", Gb.s, "cm", "φt = " + j(Gb.phiT, 1) + " mm ≥ máx(5; φ/4); s ≤ mín(20 cm; " + j(ta, 1) + " cm; 12φ = " + j(12 * db.phi / 10, 1) + " cm)", "NBR 6118 18.4.3");
if (ha && (ha.phiT || ha.s)) {
var Ib = ha.phiT || Gb.phiT, Jb = ha.s || Gb.s, Kb = Gb.ok ? Gb.smax : Math.min(e("pilarEstriboSmaxMm", 200) / 10, ta, e("pilarEstriboSmaxPhiCA50", 12) * db.phi / 10);
var Lb = Math.max(e("pilarEstriboPhiMinMm", 5), e("pilarEstriboPhiFracao", 0.25) * db.phi);
ia.push({ nome: "Bitola do estribo (mínima/adotada)", valor: Lb / Ib }, { nome: "Espaçamento do estribo (s/smáx)", valor: Jb / Kb });
if (Lb / Ib > 1 + 1e-9) na.push("NÃO ATENDE: estribo φ " + j(Ib, 1) + " menor que " + j(Lb, 1) + " mm (18.4.3).");
if (Jb / Kb > 1 + 1e-9) na.push("NÃO ATENDE: estribo c/ " + j(Jb, 1) + " cm, máximo " + j(Kb, 1) + " cm (18.4.3).");
Gb = { ok: true, phiT: Ib, s: Jb, smax: Kb, aco: Ib <= 5 ? "CA60" : "CA50", texto: "φ " + j(Ib, 1) + " c/" + j(Jb, 1) };
}
var Mb = _(Bb, qa, ra, Ab, Ab, Gb.ok ? Gb.phiT : Fa);
l(ma, "flambagem", "Barras sem proteção do estribo poligonal (a mais de 20φt do canto)", Mb.semProtecao.length, "barras", "grampos suplementares: " + Mb.grampos, "NBR 6118 18.2.4");
if (!Mb.ok) na.push("Proteção contra flambagem das barras (18.2.4): " + Mb.semProtecao.length + " barra(s) a mais de 20φt do canto — " + Mb.grampos + " grampo(s) suplementar(es) (estribo reto com ganchos atravessando a seção).");
if (Gb.ok && Fa !== Gb.phiT) { na.push("φ do estribo adotado " + j(Gb.phiT, 1) + " mm (a posição das barras foi calculada com " + j(Fa, 1) + " mm): se mudar, recalcule d'."); }
if (Gb.ok && Math.abs(Gb.phiT - Fa) > 1e-9 && Gb.phiT > Fa) {
var Nb = Ga + Gb.phiT / 10 + db.phi / 20, Ob = U(qa, ra, Nb, Nb, db.nx, db.ny)(db.AsEf), Pb = 0;
if (Qa) { var Qb = Ua(Ob); if (Qb.ok) Va(); else Pb = Infinity; }
Pa.forEach(function (Xb) { Pb = Math.max(Pb, V(bb, Ob, Xb.Nd, Xb.Mdx, Xb.Mdy, wa, ga)); });
if (Pb > 1 + 1e-9) { na.push("Com φt = " + j(Gb.phiT, 1) + " mm (d' maior) o arranjo deixa de atender (η = " + j(Pb, 3) + "): aumente a armadura ou a seção."); eb = Pb; }
else eb = Math.max(eb, Pb);
}
var Rb = db.pior || Pa[0], Sb = Cb(db.AsEf);
var Tb = P(bb, Sb, Rb.Nd, wa, ga, 12);
var Ub = (Rb.Mdx > 1e-9 && Rb.Mdy > 1e-9) ? R(bb, Sb, Rb.Nd, Rb.Mdx, Rb.Mdy, wa, ga, e("obliquaAlphaRetangular", 1.2)) : null;
var Vb = (Rb.Mdx > 1e-9 && Rb.Mdy > 1e-9) ? R(bb, Sb, Rb.Nd, Rb.Mdx, Rb.Mdy, wa, ga, e("obliquaAlphaGeral", 1.0)) : null;
var Wb = Q(bb, Sb, Rb.Nd, Rb.Mdx, Rb.Mdy, wa, ga);
ua.interacao = { caso: Rb.caso, tipo: Rb.tipo, Nd: Rb.Nd, Mdx: Rb.Mdx, Mdy: Rb.Mdy, MRd: Wb.MR, dominio: Wb.dominio, contorno: Tb.ok ? Tb.pontos : null, alfa1_2: Ub, alfa1_0: Vb };
if (Ub && Ub.ok && Ub.valor > 1 + 1e-9 && eb <= 1 + 1e-9) na.push("O método simplificado do 17.2.5 (α = 1,2) daria " + j(Ub.valor, 3) + " > 1 neste arranjo; a verificação pelo contorno exato da seção (adotada) dá η = " + j(eb, 3) + ".");
ua.ok = true; ua.aproveitamento = eb; ua.atende = eb <= 1 + 1e-9;
if (ha) { ua.fixo = ha; ua.verificacoesFixo = [{ nome: "Flexo-compressão (η = Md/MRd)", valor: eb }].concat(ia); ua.verificacoesFixo.forEach(function (Xb) { if (Xb.valor > ua.aproveitamento) ua.aproveitamento = Xb.valor; }); ua.atende = ua.aproveitamento <= 1 + 1e-9; }
ua.armadura = { AsCalc: Db, AsMin: Ya.AsMin, AsMax: Ya.AsMax, AsReq: Fb, AsEf: db.AsEf, phi: db.phi, n: db.n, nx: db.nx, ny: db.ny, dl: Ab, taxa: db.AsEf / sa,
texto: db.n + " φ " + j(db.phi, 1) + " (" + j(i(db.AsEf), 2) + " cm², " + j(100 * db.AsEf / sa, 2) + " %)", barras: Sb, posicoes: Bb, espLivreMin: db.el, pitchX: db.px, pitchY: db.py };
ua.estribos = Gb.ok ? { phiT: Gb.phiT, s: Gb.s, texto: Gb.texto, grampos: Mb.grampos, semProtecao: Mb.semProtecao } : null;
ua.governa = db.pior ? { caso: db.pior.caso, tipo: db.pior.tipo } : null;
na.push("Armadura constante ao longo do lance (15.8.1), dimensionada para TODAS as combinações ELU; 2ª ordem global só pelo 0,95·γz do 15.7.2 quando 1,1 < γz ≤ 1,3 (acima disso o pilar fica sem cálculo); fluência só nas direções com λ > 90 (15.8.4).");
Wa();
oa.push("SEM FONTE: fyk CA-50 (categoria) e bitolas (NBR 7480 fora da biblioteca)");
oa.push("Normas lidas na 6118:2014 (biblioteca): conferir no exemplar 6118:2026 (a Em1:2026 altera o 15.8.1) — P1.");
return ua;
}
function ba(fa, ga) {
var ha = [fa.hx * 100, fa.hy * 100], ia = e("pilarDimMinCm", 14), ja = e("pilarDimSemGammaNCm", 19), ka = e("pilarAreaMinCm2", 360), la = e("pilarSugestaoPassoCm", 5), ma = 30;
function na(Da) {
var Ea = [], Fa;
if (Da >= ia - 1e-9) Ea.push(Da);
if (Da < ja - 1e-9) Ea.push(ja);
for (Fa = Math.max(20, Math.ceil((Da + 1e-9) / la) * la); Fa <= Da + ma + 1e-9; Fa += la) if (Ea.indexOf(Fa) < 0 && Fa > Da + 1e-9) Ea.push(Fa);
return Ea;
}
var oa = [];
na(ha[0]).forEach(function (Da) { na(ha[1]).forEach(function (Ea) {
if (Math.abs(Da - ha[0]) < 1e-9 && Math.abs(Ea - ha[1]) < 1e-9) return;
if (Da < ha[0] - 1e-9 || Ea < ha[1] - 1e-9 || Da * Ea < ka - 1e-9 || Math.max(Da, Ea) > e("pilarParedeRazao", 5) * Math.min(Da, Ea) + 1e-9) return;
oa.push([Da, Ea]);
}); });
var pa = fa.lex * 100, qa = fa.ley * 100;
function ra(Da) { return (Math.sqrt(12) * pa / Da[0] <= e("pilarLambdaAprox", 90) + 1e-9 && Math.sqrt(12) * qa / Da[1] <= e("pilarLambdaAprox", 90) + 1e-9) ? 0 : 1; }
oa.sort(function (Da, Ea) { return (ra(Da) - ra(Ea)) || (Da[0] * Da[1] - Ea[0] * Ea[1]) || (Math.max(Da[0], Da[1]) - Math.max(Ea[0], Ea[1])); });
var sa = 0, ta = e("pilarLambdaGeral", 140), ua, va = null, wa = e("pilarSugestaoTaxaPref", 0.03);
for (ua = 0; ua < oa.length && sa < 12; ua++) {
var xa = oa[ua][0], ya = oa[ua][1];
if (Math.sqrt(12) * pa / xa > ta + 1e-9 || Math.sqrt(12) * qa / ya > ta + 1e-9) continue;
var za = {}, Aa = {};
Object.keys(fa).forEach(function (Da) { za[Da] = fa[Da]; });
za.hx = xa / 100; za.hy = ya / 100;
Object.keys(ga || {}).forEach(function (Da) { Aa[Da] = ga[Da]; }); Aa.semSugestao = true; Aa.permitirPilar12 = false;
sa++;
var Ba = aa(za, Aa);
if (Ba.ok && Ba.atende && Ba.armadura && Ba.armadura.taxa <= 0.04) {
var Ca = { ok: true, hx: za.hx, hy: za.hy, texto: j(xa, 0) + " × " + j(ya, 0) + " cm (" + Ba.armadura.texto + ")", armadura: Ba.armadura.texto, tentativas: sa };
if (Ba.armadura.taxa <= wa + 1e-9) return Ca;
if (!va) va = Ca;
}
}
if (va) return va;
return { ok: false, texto: "nenhuma seção até +" + ma + " cm resolve — revise o lançamento (carga, vão, número de pavimentos)", tentativas: sa };
}
function ca(fa) {
var ga = fa.map(function (ia) {
var ja = 0, ka = 0; f(ia.casos).forEach(function (la) { if (la.Nd > ja) ja = la.Nd; ["x", "y"].forEach(function (ma) { var na = la.secoes && la.secoes[ma] ? la.secoes[ma].C : 0; if (na > ka) ka = na; }); });
return { marca: ia.marca || ia.id, secao: j(ia.secao.hx, 0) + " × " + j(ia.secao.hy, 0) + " cm", NdKN: ja, MdKNm: ka / 100, gammaN: ia.gammaN, taxaAco: ia.armadura ? ia.armadura.taxa : null, atende: !!ia.atende };
});
var ha = ga.map(function (ia) { return ia.marca; }).join(", ");
return { texto: String(e("pilar12TextoMemorial", "")).split("{pilares}").join(ha), itens: ga, liberado: false,
marcaSemAssinatura: "NÃO LIBERADO", nota: "N e M já com γn; M = maior momento total (seção C) entre as direções e combinações; sem a assinatura do RT a folha sai NÃO LIBERADO" };
}
function da(fa, ga) {
ga = ga || {};
if (!fa || !fa.ok) return { ok: false, motivo: "análise ausente ou inválida" };
var ha = fa.modelo, ia = fa.combinacoes.filter(function (Da) { return Da.tipo === "ELU"; }), ja = fa.combinacoes.filter(function (Da) { return Da.tipo === "ELS-QP"; }), ka = [], la = [], ma = [], na = {};
if (!ia.length) return { ok: false, motivo: "sem combinação ELU" };
f(ha.nos).forEach(function (Da) { na[Da.id] = Da; });
var oa = f(fa.gammaZ).filter(function (Da) { return Da.aplicavel !== false; });
var pa = oa.length ? Math.max.apply(null, oa.map(function (Da) { return isFinite(Da.gammaZ) ? Da.gammaZ : Infinity; })) : null;
var qa = e("gammaZNosFixosMax", 1.1), ra = e("gammaZTetoProcessoAproximado", 1.3), sa = null, ta = false, ua = fa.resultadosGz || {};
if (pa != null && pa > ra + 1e-9) sa = "γz = " + (isFinite(pa) ? j(pa, 3) : "instável") + " > 1,3: estrutura de nós móveis fora do alcance do processo aproximado do 15.7.2 — análise de 2ª ordem global (P-delta) pelo engenheiro";
else if (pa != null && pa > qa + 1e-9) {
ta = true;
oa.forEach(function (Da) { if (Da.gammaZ > qa + 1e-9 && Da.gammaZ <= ra + 1e-9 && !ua[Da.combinacao] && !sa) sa = "γz = " + j(Da.gammaZ, 3) + " > 1,1 mas a C1 não entregou os esforços majorados por 0,95·γz (combinação " + Da.combinacao + ")"; });
if (!sa) ka.push("γz máximo = " + j(pa, 3) + " (> 1,1 e ≤ 1,3): estrutura de NÓS MÓVEIS — esforços horizontais (vento/desaprumo) das combinações ELU multiplicados por 0,95·γz e pilares redimensionados (15.7.2); a 2ª ordem local segue o pilar-padrão.");
}
function va(Da, Ea) { var Fa = (ta && ua[Da.id]) || fa.resultados[Da.id]; return Fa && Fa.esforcos[Ea] ? Fa.esforcos[Ea].estacoes : []; }
if (sa) ka.push("Pilares SEM CÁLCULO: " + sa + ".");
else if (pa == null) ka.push("γz não calculado (sem vento informado ou menos de 4 pavimentos): nós fixos ASSUMIDOS (15.5); o contraventamento fica por conta do engenheiro.");
var wa = {}; f(ha.barras).forEach(function (Da) { if (Da.tipo !== "viga" && Da.tipo !== "rigido") return; (wa[Da.ni] = wa[Da.ni] || []).push(Da); (wa[Da.nj] = wa[Da.nj] || []).push(Da); });
function xa(Da, Ea) {
var Fa = [Math.cos(Ea.rotY), -Math.sin(Ea.rotY)], Ga = [Math.sin(Ea.rotY), Math.cos(Ea.rotY)], Ha = { x: { lado: [], h: 0 }, y: { lado: [], h: 0 } };
f(wa[Da]).forEach(function (Ia) {
if (Ia.tipo !== "viga") return;
var Ja = na[Da], Ka = na[Ia.ni === Da ? Ia.nj : Ia.ni], La = Ka.x - Ja.x, Ma = Ka.z - Ja.z, Na = Math.sqrt(La * La + Ma * Ma); if (Na < 1e-9) return;
var Oa = (La * Fa[0] + Ma * Fa[1]) / Na, Pa = (La * Ga[0] + Ma * Ga[1]) / Na, Qa = ha.pecas.vigas[Ia.peca], Ra = Qa ? Qa.h : 0;
if (Math.abs(Oa) > 0.9) { Ha.x.lado.push(Oa > 0 ? 1 : -1); Ha.x.h = Math.max(Ha.x.h, Ra); }
else if (Math.abs(Pa) > 0.9) { Ha.y.lado.push(Pa > 0 ? 1 : -1); Ha.y.h = Math.max(Ha.y.h, Ra); }
});
return Ha;
}
var ya = {}; f(ha.barras).forEach(function (Da) { if (Da.tipo === "pilar") (ya[Da.peca] = ya[Da.peca] || []).push(Da); });
var za = Object.keys(ya).sort();
function Aa(Da) {
var Ea = ya[Da].slice().sort(function (_a, $a) { return na[_a.ni].y - na[$a.ni].y; }), Fa = ha.pecas.pilares[Da], Ga = (ga.porPeca && ga.porPeca[Da]) || {};
var Ha = Ea[0], Ia = Ea[Ea.length - 1], Ja = Math.abs(na[Ia.nj].y - na[Ha.ni].y);
var Ka = xa(Ia.nj, Fa), La = xa(Ha.ni, Fa), Ma = { id: Da, marca: Fa.marca };
if (sa) {
var Na = Fa.comp * 100, Oa = Fa.esp * 100, Pa = { id: Da, marca: Fa.marca || "", rotulo: m, ok: false, atende: false, semCalculo: true, motivo: sa, aproveitamento: Infinity, passos: [], avisos: ["PILAR SEM CÁLCULO: " + sa + "."], pendencias: [], secao: { hx: Na, hy: Oa, Ac: Na * Oa }, casos: [] };
Pa.lance = { L: Ja, base: na[Ha.ni].y, topo: na[Ia.nj].y, continuidade: {}, barras: Ea.map(function (_a) { return _a.id; }), nCombinacoes: 0, selecionadas: [] };
ma.push(Pa); return;
}
var Qa = 0, Ra = (Ka.x.lado.length + Ka.y.lado.length) ? Ka : La, Sa = {};
["x", "y"].forEach(function (_a) { var $a = Ra[_a].lado, ab = $a.indexOf(1) >= 0 && $a.indexOf(-1) >= 0; Sa[_a] = ab; if (!ab) Qa++; });
var Ta = Ga.posicao || (Qa === 0 ? "intermediario" : (Qa === 1 ? "extremidade" : "canto"));
var Ua = {};
["x", "y"].forEach(function (_a) {
var $a = (_a === "x" ? Fa.comp : Fa.esp), ab = (Ka[_a].h + La[_a].h) / 2, bb = Math.max(Ja - ab, 0.5 * Ja);
if (!Ka[_a].lado.length && !La[_a].lado.length) ka.push("Pilar " + (Fa.marca || Da) + ": sem viga no plano " + _a + " nas duas extremidades — ℓe = ℓ (a favor da segurança); conferir a vinculação.");
Ua[_a] = q(bb, $a, Ja);
});
var Va = [];
ia.forEach(function (_a) {
var $a = va(_a, Ha.id), ab = va(_a, Ia.id); if (!$a.length || !ab.length) return;
var bb = $a[0], cb = ab[ab.length - 1];
var db = 0, eb = 0;
Ea.forEach(function (fb) { va(_a, fb.id).forEach(function (gb) { db = Math.max(db, Math.abs(gb.Mz)); eb = Math.max(eb, Math.abs(gb.My)); }); });
Va.push({ id: _a.id, Nd: -Math.min(bb.N, cb.N), x: { MA: bb.Mz, MB: cb.Mz, Mlance: db }, y: { MA: bb.My, MB: cb.My, Mlance: eb } });
});
var Wa = null;
ja.forEach(function (_a) {
var $a = va(_a, Ha.id), ab = va(_a, Ia.id); if (!$a.length || !ab.length) return;
var bb = -Math.min($a[0].N, ab[ab.length - 1].N), cb = 0, db = 0;
Ea.forEach(function (eb) { va(_a, eb.id).forEach(function (fb) { cb = Math.max(cb, Math.abs(fb.Mz)); db = Math.max(db, Math.abs(fb.My)); }); });
if (bb > 0 && (!Wa || bb > Wa.N)) Wa = { id: _a.id, N: bb, x: { M: cb }, y: { M: db } };
});
var Xa = Va.slice();
var Ya = { id: Da, marca: Fa.marca, hx: Fa.comp, hy: Fa.esp, fck: fa.modelo.fck || Ga.fck || ga.fck, fyk: ga.fyk, caa: g(ga.caa, 2), dmaxMm: ga.dmaxMm, controleRigoroso: ga.controleRigoroso, estriboAco: ga.estriboAco,
metodo: ga.metodo, posicao: Ta, lex: Ua.x, ley: Ua.y, casos: Xa, qp: Wa, L: Ja };
if (Ga.permitirPilar12 != null) Ya.permitirPilar12 = Ga.permitirPilar12;
if (Ga.fck) Ya.fck = Ga.fck;
var Za = aa(Ya, ga);
Za.lance = { L: Ja, base: na[Ha.ni].y, topo: na[Ia.nj].y, continuidade: Sa, barras: Ea.map(function (_a) { return _a.id; }), nCombinacoes: Va.length, selecionadas: Xa.map(function (_a) { return _a.id; }) };
ma.push(Za);
}
var Ba = 0;
function Ca() {
var Da = 0, Ea = 0, Fa = 0;
ma.forEach(function (Ia) { if (Ia.aproveitamento > Da && isFinite(Ia.aproveitamento)) Da = Ia.aproveitamento; if (!Ia.atende) Ea++; if (Ia.ok === false) Fa++; });
la.push("Base do térreo sem baldrame/sapata no modelo (fundação: C9): o comprimento equivalente usa só as vigas do topo e o limite ℓ.");
ka.push("Esforços de 1ª ordem por lance lidos nas extremidades de cada pilar na análise da C1 (rigidez bruta), com o maior |M| de todas as estações do lance; todas as combinações ELU dimensionadas.");
var Ga = ma.filter(function (Ia) { return Ia.foraNorma; });
var Ha = Ga.length ? ca(Ga) : null;
if (Ga.length) ka.push(Ga.length + " pilar(es) com menor dimensão de 12 a 14 cm — FORA da NBR 6118:2023 (13.2.3), habilitados pela opção de projeto do RT: " + Ga.map(function (Ia) { return Ia.marca || Ia.id; }).join(", ") + ".");
return { ok: true, rotulo: m, pilares: ma, aproveitamento: Da, naoAtendem: Ea, foraDoCampo: Fa, avisos: ka, foraNorma: Ga.map(function (Ia) { return Ia.id; }), memorialPilar12: Ha,
pendencias: la.concat(c() ? c().semFonte().map(function (Ia) { return "SEM FONTE: " + Ia.chave + " (" + Ia.item + ")"; }) : []) };
}
if (ga.fatiado) return { ok: true, fatiado: true, total: za.length, passo: function () { if (Ba < za.length) Aa(za[Ba++]); return Ba >= za.length; }, fechar: Ca };
za.forEach(Aa);
return Ca();
}
var ea = {
material: n, gammaN: p, comprimentoEquivalente: q, esbeltez: r, momentoMinimo: s, alphaB: t, lambda1: u,
curvatura: v, rigidezKappa: w, momentosDirecao: G, esforcosPlano: L, momentoResistente: N, contorno: P,
resistenciaNaDirecao: Q, verificarAlpha: R, layoutFaces: S, posicoesPerimetro: T, layoutPerimetro: U,
resolverAs: W, limitesArmadura: X, estribos: Z, protecaoFlambagem: _, candidatosArranjo: $,
dimensionarPilar: aa, dimensionarDeAnalise: da, sugerirSecao: ba, textoMemorialPilar12: ca,
phiFluencia: x, eaLocal: y, excentricidadeFluencia: z, secaoMN: A, momentoInterno: D, equilibrioMN1r: E, acoplarDirecao: F
};
a.ConcPilar = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
