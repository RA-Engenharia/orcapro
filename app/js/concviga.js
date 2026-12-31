/*RA:498e0fef2421707a960ab1f2d5b0cc51:c7f70be40a2e1b1b5d7fd70b5ba0e033*/
(function (a) {
"use strict";
function b(T, U) { if (a[T]) return a[T]; if (typeof require === "function") { try { return require(U); } catch (V) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d(T, U) { var V = c(); return V ? V.v(T, U) : U; }
function e(T) { return Array.isArray(T) ? T : []; }
function f(T, U) { if (T == null || T === "") return U; var V = Number(T); return isFinite(V) ? V : U; }
function g(T) { return T * T; }
function h(T) { return Math.round(T * 100) / 100; }
function i(T) { return Math.PI * g(T / 10) / 4; }
function j(T, U) { return (Math.round(T * Math.pow(10, U)) / Math.pow(10, U)).toString().replace(".", ","); }
function k(T, U, V, W, X, Y, Z) { T.push({ id: U, nome: V, valor: W, unidade: X, formula: Y, item: Z }); return W; }
function l(T, U, V) {
V = V || {};
T = Number(T);
var W = d("fckMaximoC2MPa", 50);
if (!(T >= 20 && T <= W)) return { ok: false, motivo: "fck " + T + " fora do campo da C2 (C20 a C" + W + "; Grupo II não implementado)" };
var X = b("ConcModelo", "./concmodelo.js"), Y = X ? X.material(T, V.agregado) : null;
if (!Y || !Y.ok) return { ok: false, motivo: "módulo elástico indisponível: " + (Y ? Y.motivo : "ConcModelo ausente") };
var Z = f(V.gammaC, d("gammaC", 1.4)), _ = f(V.gammaS, d("gammaS", 1.15));
var $ = f(U, d("fykCA50MPa", 500));
var aa = d("fctmCoefMPa", 0.3) * Math.pow(T, d("fctmExpoente", 2 / 3)) / 10;
var ba = $ / _ / 10, ca = d("esAcoMPa", 210000) / 10;
return { ok: true, fck: T, etaC: T > d("etaCFckLimiarMPa", 40) ? Math.pow(d("etaCFckLimiarMPa", 40) / T, d("etaCExpoente", 1 / 3)) : 1, fyk: $, gammaC: Z, gammaS: _, fcd: T / Z / 10, fctm: aa,
fctkInf: d("fctkInfFator", 0.7) * aa, fctkSup: d("fctkSupFator", 1.3) * aa, fctd: d("fctkInfFator", 0.7) * aa / Z,
Eci: Y.EciMPa / 10, Ecs: Y.EcsMPa / 10, Es: ca, alphaE: ca / (Y.EcsMPa / 10), fyd: ba, epsYd: ba / ca, agregado: Y.agregado };
}
function m(T, U, V, W) {
var X = V > T + 1e-9 && W > 0;
if (!X) return { A: T * U, ycgTopo: U / 2, Ic: T * U * U * U / 12, yt: U / 2, W0: T * U * U / 6, T: false };
var Y = V * W, Z = T * (U - W), _ = W / 2, $ = W + (U - W) / 2, aa = Y + Z, ba = (Y * _ + Z * $) / aa;
var ca = V * W * W * W / 12 + Y * g(ba - _) + T * Math.pow(U - W, 3) / 12 + Z * g($ - ba);
return { A: aa, ycgTopo: ba, Ic: ca, yt: U - ba, W0: ca / (U - ba), T: true };
}
function n(T, U, V, W) {
var X = [], Y = { "biapoiado": 1.0, "um-extremo": 0.75, "dois-extremos": 0.6, "balanco": 2.0 };
if (Y[V] == null) return { ok: false, motivo: "tipo de tramo desconhecido: " + V };
var Z = k(X, "bf.a", "Distância entre pontos de momento nulo", Y[V] * U, "cm", "a = " + Y[V] + "·ℓ (" + V + ")", "NBR 6118 14.6.2.2");
var _ = 0;
e(W).forEach(function (aa, ba) {
if (!aa) return;
var ca = 0.1 * Z, da = ca, ea = "0,1·a";
if (aa.b2 != null && 0.5 * aa.b2 < da) { da = 0.5 * aa.b2; ea = "0,5·b2"; }
if (aa.b4 != null && aa.b4 < da) { da = aa.b4; ea = "b4"; }
_ += k(X, "bf.b" + (ba === 0 ? "1" : "3"), "Mesa de um lado (menor entre 0,1·a, 0,5·b2 ou b4 — governou " + ea + ")", da, "cm", "b = min(0,1·a; 0,5·b2; b4)", "NBR 6118 14.6.2.2 e Figura 14.2");
});
var $ = k(X, "bf", "Largura colaborante bf", T + _, "cm", "bf = bw + Σ b", "NBR 6118 14.6.2.2");
return { ok: true, bf: $, a: Z, passos: X };
}
function o(T, U, V, W) {
W = W || {};
var X = [], Y = d("lambdaRetangulo", 0.8), Z = d("alphaC", 0.85) * (V.etaC || 1), _ = d("epsCuMil", 3.5) / 1000, $ = d("epsSMaxMil", 10) / 1000;
var aa = d("xdLimiteGrupoI", 0.45), ba = T.bw, ca = T.d, da = f(T.dl, 4), ea = f(T.bf, 0), fa = f(T.hf, 0);
var ga = ea > ba + 1e-9 && fa > 0, ha = V.fcd, ia = V.fyd;
if (!(U >= 0) || !(ca > 0) || !(ba > 0)) return { ok: false, motivo: "entrada inválida (Md ≥ 0, d > 0, bw > 0)", passos: X };
var ja = "NBR 6118 17.2.2";
k(X, "fl.Md", "Momento de cálculo", U, "kN·cm", "Md (valor absoluto)", "NBR 6118 11.8");
k(X, "fl.fcd", "Resistência de cálculo do concreto", ha, "kN/cm²", "fcd = fck/γc = " + V.fck + "/" + V.gammaC, "NBR 6118 12.3.3");
k(X, "fl.fyd", "Resistência de cálculo do aço", ia, "kN/cm²", "fyd = fyk/γs = " + V.fyk + "/" + V.gammaS, "NBR 6118 12.3.3");
var ka = _ / (_ + $) * ca, la = _ / (_ + V.epsYd) * ca, ma = aa * ca;
k(X, "fl.x2lim", "Limite entre os domínios 2 e 3", ka, "cm", "x2lim = εcu/(εcu + 10‰)·d", "NBR 6118 17.2.2-g, Figura 17.1");
k(X, "fl.x3lim", "Limite entre os domínios 3 e 4", la, "cm", "x3lim = εcu/(εcu + εyd)·d, εyd = " + j(V.epsYd * 1000, 3) + "‰", "NBR 6118 17.2.2-g, Figura 17.1");
k(X, "fl.xlim", "Limite de ductilidade x/d ≤ " + aa, ma, "cm", "xlim = 0,45·d", "NBR 6118 14.6.4.3-a");
function na(Ga, Ha) {
var Ia = 1 - 2 * Ha / (Z * ha * Ga * ca * ca); if (Ia < 0) return null;
return ca * (1 - Math.sqrt(Ia)) / Y;
}
var oa = ga ? "T" : "retangular", pa = na(ga ? ea : ba, U), qa = 0, ra = 0;
if (ga && pa != null && Y * pa > fa) {
qa = (ea - ba) * fa * Z * ha * (ca - fa / 2);
k(X, "fl.M1d", "Parcela das abas da mesa", qa, "kN·cm", "M1d = (bf − bw)·hf·αc·fcd·(d − hf/2)", "NBR 6118 17.2.2-e");
ra = U - qa;
pa = na(ba, ra);
k(X, "fl.M2d", "Parcela da alma", ra, "kN·cm", "M2d = Md − M1d", "NBR 6118 17.2.2-e");
} else if (ga) { oa = "retangular (bf)"; }
var sa = (oa === "T") ? ba : (ga ? ea : ba), ta = (oa === "T") ? ra : U;
if (pa != null) k(X, "fl.x", "Linha neutra", pa, "cm", "MdEf = αc·fcd·b·(λx)·(d − λx/2) com b = " + j(sa, 2) + " cm", ja);
var ua, va = 0, wa = 0, xa = false, ya, za;
if (pa != null && pa <= ma + 1e-9) {
za = pa;
ya = Z * ha * (oa === "T" ? ((ea - ba) * fa + ba * Y * pa) : (sa * Y * pa));
ua = ya / ia;
k(X, "fl.Fc", "Resultante de compressão no concreto", ya, "kN", "Fc = αc·fcd·A comprimida", ja);
k(X, "fl.As", "Armadura de tração (armadura simples)", ua, "cm²", "As = Fc/fyd (domínio " + (pa <= ka ? 2 : (pa <= la ? 3 : 4)) + ", σs = fyd)", ja);
} else {
xa = true; za = ma;
var Aa = Y * ma, Ba;
if (ga && Aa > fa) Ba = (ea - ba) * fa * Z * ha * (ca - fa / 2) + ba * Z * ha * Aa * (ca - Aa / 2);
else Ba = (ga ? ea : ba) * Z * ha * Aa * (ca - Aa / 2);
ya = Z * ha * (ga && Aa > fa ? ((ea - ba) * fa + ba * Aa) : ((ga ? ea : ba) * Aa));
var Ca = U - Ba, Da = _ * (ma - da) / ma;
k(X, "fl.dupla", "x/d excede 0,45 (ou a seção não resiste sem armadura de compressão): armadura dupla com x = 0,45·d", ma / ca, "-", "x = xlim = 0,45·d", "NBR 6118 14.6.4.3 e 17.2.3");
k(X, "fl.M1d", "Momento resistido pelo concreto em x = xlim", Ba, "kN·cm", "M1d = Fc·(braço)", ja);
k(X, "fl.M2d", "Momento a resistir pelo par As'/As", Ca, "kN·cm", "M2d = Md − M1d", ja);
if (Ca < 0) return { ok: false, motivo: "inconsistência interna (M2d < 0)", passos: X };
if (Da <= 0) return { ok: false, motivo: "armadura de compressão fora da zona comprimida (d' ≥ x): aumente a altura da seção", passos: X };
wa = Math.min(V.Es * Da, ia);
k(X, "fl.epsL", "Deformação da armadura comprimida", Da * 1000, "‰", "ε's = εcu·(x − d')/x", ja);
k(X, "fl.sigL", "Tensão na armadura comprimida", wa, "kN/cm²", "σ'sd = min(Es·ε's; fyd)", "NBR 6118 8.3.6");
va = Ca / (wa * (ca - da));
k(X, "fl.AsL", "Armadura de compressão", va, "cm²", "A's = M2d/(σ'sd·(d − d'))", ja);
ua = (ya + va * wa) / ia;
k(X, "fl.As", "Armadura de tração (armadura dupla)", ua, "cm²", "As = (Fc + A's·σ'sd)/fyd", ja);
}
var Ea = za <= ka + 1e-9 ? 2 : (za <= la + 1e-9 ? 3 : 4);
var Fa = { ok: true, modo: xa ? (oa === "T" ? "T-dupla" : "dupla") : oa, dupla: xa, x: za, xd: za / ca, dominio: Ea, As: ua, AsLinha: va, sigmaLinha: wa, x2lim: ka, x3lim: la, xlim: ma, Fc: ya, passos: X, avisos: [] };
if (Ea === 4) Fa.avisos.push("Domínio 4 (seção superarmada, ruptura frágil): aumente a seção.");
return Fa;
}
function p(T, U, V, W) {
var X = d("lambdaRetangulo", 0.8), Y = d("alphaC", 0.85) * (W.etaC || 1), Z = d("epsCuMil", 3.5) / 1000, _ = d("epsSMaxMil", 10) / 1000;
var $ = T.bw, aa = T.d, ba = f(T.dl, 4), ca = f(T.bf, 0), da = f(T.hf, 0), ea = T.h, fa = ca > $ + 1e-9 && da > 0;
function ga(ta) {
var ua = Z / (Z + _) * aa, va, wa;
if (ta <= ua) { wa = _; va = wa * ta / (aa - ta); } else { va = Z; wa = Z * (aa - ta) / ta; }
return { ec: va, es: wa, el: va * (ta - ba) / ta };
}
function ha(ta) {
var ua = ga(ta), va = Math.min(X * ta, ea), wa = Y * W.fcd * (fa ? (ca - $) * Math.min(va, da) + $ * va : $ * va);
var xa = Math.min(W.Es * ua.es, W.fyd), ya = Math.max(-W.fyd, Math.min(W.Es * ua.el, W.fyd));
return { Fc: wa, Fs: U * xa, Fl: V * ya, y: va };
}
var ia = 1e-6, ja = ea;
for (var ka = 0; ka < 200; ka++) { var la = (ia + ja) / 2, ma = ha(la); if (ma.Fs - ma.Fl - ma.Fc > 0) ia = la; else ja = la; }
var na = (ia + ja) / 2, oa = ha(na), pa = oa.y, qa;
if (fa) { var ra = (ca - $) * Math.min(pa, da), sa = $ * pa; qa = (ra * Math.min(pa, da) / 2 + sa * pa / 2) / (ra + sa); } else qa = pa / 2;
return { x: na, Mrd: oa.Fc * (aa - qa) + oa.Fl * (aa - ba), Fc: oa.Fc, Fs: oa.Fs };
}
function q(T, U, V) {
V = V || {};
var W = [], X = f(T.bf, 0) > T.bw + 1e-9 && f(T.hf, 0) > 0, Y = X && V.mesaComprimida !== false;
var Z = m(T.bw, T.h, Y ? T.bf : 0, Y ? T.hf : 0);
var _ = d("mdMinCoefW0", 0.8) * Z.W0 * U.fctkSup;
k(W, "min.W0", "Módulo de resistência da seção bruta (fibra mais tracionada)", Z.W0, "cm³", "W0 = Ic/yt", "NBR 6118 17.3.5.2.1");
k(W, "min.fctksup", "Resistência característica superior à tração", U.fctkSup, "kN/cm²", "fctk,sup = 1,3·fct,m, fct,m = 0,3·fck^(2/3)", "NBR 6118 8.2.5");
k(W, "min.Mdmin", "Momento mínimo", _, "kN·cm", "Md,mín = 0,8·W0·fctk,sup", "NBR 6118 17.3.5.2.1");
var $ = f(T.d, 0.9 * T.h), aa = o({ bw: T.bw, h: T.h, d: $, dl: T.dl, bf: Y ? T.bf : 0, hf: Y ? T.hf : 0 }, _, U);
var ba = aa.ok ? aa.As : 0;
var ca = d("taxaMinAbsolutaFlexao", 0.0015), da = Z.A;
k(W, "min.AsMd", "Armadura que equilibra Md,mín", ba, "cm²", "dimensionamento da seção a Md,mín", "NBR 6118 17.3.5.2.1");
k(W, "min.AsRho", "Armadura pela taxa mínima absoluta", ca * da, "cm²", "ρmín·Ac = 0,15 % · " + j(da, 1) + " cm²", "NBR 6118 17.3.5.2.1");
var ea = Math.max(ba, ca * da);
k(W, "min.As", "Armadura mínima de tração", ea, "cm²", "As,mín = maior dos dois", "NBR 6118 17.3.5.2.1");
return { As: ea, AsMd: ba, AsRho: ca * da, Ac: da, Mmin: _, passos: W, rho: ea / (T.bw * T.h) };
}
function r(T, U) {
var V = f(T.bf, 0) > T.bw + 1e-9 && f(T.hf, 0) > 0 && !(U && U.mesaComprimida === false);
var W = V ? T.bw * T.h + (T.bf - T.bw) * T.hf : T.bw * T.h;
return { valor: d("taxaMaxAsMaisAsLinha", 0.04) * W, Ac: W };
}
function s(T, U, V, W, X) {
var Y = [];
if (!(U > d("peleAlturaMinCm", 60))) return { necessaria: false, passos: Y, motivo: "h ≤ 60 cm: pode ser dispensada (17.3.5.2.3)" };
var Z = d("peleTaxaPorFace", 0.001) * T * U, _ = d("peleAsMaxCm2PorM", 5) * U / 100;
k(Y, "pele.As", "Armadura de pele por face", Math.min(Z, _), "cm²", "Asp = 0,10 % · bw · h (≤ 5 cm²/m por face)", "NBR 6118 17.3.5.2.3");
var $ = Math.min(d("peleEspMaxCm", 20), d("peleEspMaxFracaoD", 1 / 3) * V);
k(Y, "pele.s", "Afastamento máximo", $, "cm", "s ≤ min(20 cm; d/3)", "NBR 6118 18.3.5");
var aa = f(W, U - 2 * 6), ba = Math.max(1, Math.ceil(aa / $) - 1), ca = null;
d("bitolasMm", []).filter(function (da) { return da <= 12.5; }).forEach(function (da) { if (!ca && ba * i(da) >= Math.min(Z, _) - 1e-9) ca = da; });
return { necessaria: true, AsFace: Math.min(Z, _), s: $, nPorFace: ba, phi: ca, passos: Y };
}
function t(T, U, V, W) {
W = W || {};
var X = [], Y = T.bw, Z = T.d, _ = f(W.alfaGraus, 90) * Math.PI / 180;
var $ = f(W.fywkMPa, V.fyk) / 10, aa = Math.min($ / V.gammaS, d("fywdMaxMPa", 435) / 10);
var ba = 1 - V.fck / d("alphaV2Divisor", 250);
var ca = d("vrd2Coef", 0.27) * ba * V.fcd * Y * Z;
k(X, "cs.av2", "Fator αv2", ba, "-", "αv2 = 1 − fck/250", "NBR 6118 17.4.2.2-a");
k(X, "cs.VRd2", "Resistência das bielas comprimidas", ca, "kN", "VRd2 = 0,27·αv2·fcd·bw·d", "NBR 6118 17.4.2.2-a");
var da = { ok: true, VRd2: ca, Vsd: U, passos: X, avisos: [] };
if (U > ca) { da.ok = false; da.motivo = "VSd > VRd2: esmagamento da biela — aumente bw, h ou fck (não se resolve com estribo)"; da.razaoBiela = U / ca; return da; }
var ea = d("vc0Coef", 0.6) * V.fctd * Y * Z, fa = W.tracao ? 0 : ea;
k(X, "cs.fctd", "Resistência de cálculo à tração", V.fctd, "kN/cm²", "fctd = fctk,inf/γc", "NBR 6118 8.2.5 e 17.4.2.2-b");
k(X, "cs.Vc", "Parcela resistida pelo concreto (flexão simples)", fa, "kN", "Vc = Vc0 = 0,6·fctd·bw·d", "NBR 6118 17.4.2.2-b");
var ga = Math.max(U - fa, 0);
k(X, "cs.Vsw", "Parcela a resistir pelos estribos", ga, "kN", "Vsw = VSd − Vc", "NBR 6118 17.4.2.1");
var ha = d("bracoZCoef", 0.9) * Z * aa * (Math.sin(_) + Math.cos(_));
var ia = ga / ha;
k(X, "cs.AswS", "Armadura transversal calculada", ia * 100, "cm²/m", "Asw/s = Vsw/(0,9·d·fywd·(sen α + cos α)), fywd = " + j(aa * 10, 1) + " MPa", "NBR 6118 17.4.2.2-b");
var ja = d("rhoSwMinCoef", 0.2) * V.fctm / $, ka = ja * Y * Math.sin(_);
k(X, "cs.rhoMin", "Taxa mínima ρsw,mín", ja, "-", "ρsw,mín = 0,2·fct,m/fywk", "NBR 6118 17.4.1.1.1");
k(X, "cs.AswMin", "Armadura transversal mínima", ka * 100, "cm²/m", "Asw,mín/s = ρsw,mín·bw·sen α", "NBR 6118 17.4.1.1.1");
var la = Math.max(ia, ka);
var ma = U > d("estriboLimiarVd", 0.67) * ca;
var na = ma ? Math.min(d("estriboSmaxFracaoD2", 0.3) * Z, d("estriboSmaxTeto2Mm", 200) / 10) : Math.min(d("estriboSmaxFracaoD1", 0.6) * Z, d("estriboSmaxTeto1Mm", 300) / 10);
k(X, "cs.smax", "Espaçamento longitudinal máximo", na, "cm", ma ? "VSd > 0,67·VRd2: smáx = 0,3·d ≤ 20 cm" : "VSd ≤ 0,67·VRd2: smáx = 0,6·d ≤ 30 cm", "NBR 6118 18.3.3.2");
var oa = U <= d("estriboStLimiarVd", 0.2) * ca;
var pa = oa ? Math.min(d("estriboStMaxFracaoD1", 1) * Z, d("estriboStTeto1Mm", 800) / 10) : Math.min(d("estriboStMaxFracaoD2", 0.6) * Z, d("estriboStTeto2Mm", 350) / 10);
k(X, "cs.stmax", "Espaçamento transversal máximo entre ramos", pa, "cm", oa ? "VSd ≤ 0,20·VRd2: st,máx = d ≤ 80 cm" : "VSd > 0,20·VRd2: st,máx = 0,6·d ≤ 35 cm", "NBR 6118 18.3.3.2");
da.Vc = fa; da.Vc0 = ea; da.Vsw = ga; da.AswSCalc = ia * 100; da.AswSMin = ka * 100; da.AswS = la * 100; da.smax = na; da.stmax = pa; da.fywd = aa; da.alfa = _;
da.governa = ia >= ka ? "cálculo" : "mínima";
return da;
}
function u(T, U, V, W) {
W = W || {};
var X = d("estriboPernas", 2), Y = d("estriboEspMinCm", 7), Z = W.aco || "CA50", _ = f(W.phiMin, 0);
var $ = d("estriboBitolasMm", [5, 6.3, 8, 10]).filter(function (fa) { return (Z === "CA60" || fa >= 6.3) && fa >= d("estriboPhiMinMm", 5) && fa <= d("estriboPhiMaxFracaoBw", 0.1) * U * 10 + 1e-9 && fa >= _; });
var aa, ba = null;
for (aa = 0; aa < $.length; aa++) {
var ca = $[aa], da = X * i(ca) * 100 / T, ea = Math.floor(Math.min(da, V) / 0.5) * 0.5;
if (ea >= Y) { ba = { phi: ca, s: ea, pernas: X, AswSEf: X * i(ca) * 100 / ea, aco: Z }; break; }
}
if (!ba) return { ok: false, motivo: "nenhuma bitola de estribo atende (φ ≤ bw/10 = " + j(U, 1) + " cm/10 e s ≥ " + Y + " cm): aumente a seção" };
ba.ok = true; return ba;
}
function v(T, U, V, W) {
var X = [], Y = f(W, 90) * Math.PI / 180, Z = Math.cos(Y) / Math.sin(Y), _ = Math.abs(T), $ = Math.abs(W - 45) < 1e-9 ? d("decalagemMinFracaoD45", 0.2) : d("decalagemMinFracaoD", 0.5);
var aa, ba;
if (_ <= Math.abs(U)) { aa = V; ba = "|VSd,máx| ≤ |Vc|: a = d"; }
else { aa = V * (_ / (2 * (_ - U)) * (1 + Z) - Z); ba = "a = d·[VSd,máx/(2·(VSd,máx − Vc))·(1 + cotg α) − cotg α]"; }
var ca = aa;
aa = Math.min(aa, V); aa = Math.max(aa, $ * V);
k(X, "dec.a", "Decalagem do diagrama de momentos", aa, "cm", ba + (ca !== aa ? " → limitada a [" + $ + "·d ; d]" : ""), "NBR 6118 17.4.2.2");
return { a: aa, aBruto: ca, passos: X };
}
function w(T, U, V, W, X, Y, Z, _) {
_ = _ || {};
var $ = [], aa = (U / V) * T / Z.fyd, ba = X < 0 && Math.abs(X) > d("apoioLimiarMomento", 0.5) * Math.abs(Y);
var ca = _.intermediario === true, da = ca ? f(_.AsPositivoApoio, 0) : aa;
var ea = ba ? d("apoioAsFracaoMomentoAlto", 0.25) : d("apoioAsFracaoMomentoBaixo", 1 / 3), fa = ea * W;
k($, "ap.b", ca ? "Armadura do momento positivo no apoio intermediário (18.3.2.4-a; o 18.3.2.4-b é só de apoio extremo)" : "Armadura para a diagonal comprimida (18.3.2.4-b)", da, "cm²", ca ? "As do dimensionamento do momento positivo no apoio (0 se não há)" : "As,anc = (a/d)·Vd/fyd", ca ? "NBR 6118:2023/Em1:2026 18.3.2.4-a (b) é só de apoio extremo — Em1 p. 11-12" : "NBR 6118:2023/Em1:2026 18.3.2.4-b");
k($, "ap.c", "Prolongamento de parte da armadura do vão (18.3.2.4-c)", fa, "cm²", (ba ? "|Mapoio| > 0,5·Mvão: 1/4" : "|Mapoio| ≤ 0,5·Mvão: 1/3") + " · As,vão", "NBR 6118 18.3.2.4-c");
var ga = Math.max(da, fa); k($, "ap.As", "Armadura no apoio", ga, "cm²", "As,apoio = maior dos dois", "NBR 6118 18.3.2.4");
return { As: ga, AsB: da, AsC: fa, fracao: ea, intermediario: ca, passos: $ };
}
function x(T, U, V) {
if (V) return "boa";
var W = d("boaAderenciaAlturaCm", 30);
if (T < d("boaAderenciaHLimiteCm", 60)) return U <= W ? "boa" : "ma";
return (T - U) >= W ? "boa" : "ma";
}
function y(T, U, V) {
V = V || {};
var W = [], X = d("eta1Nervurada", 2.25), Y = V.aderencia === "ma" ? d("eta2Ma", 0.7) : d("eta2Boa", 1.0);
var Z = T < d("eta3LimiarMm", 32) ? 1.0 : (d("eta3Numerador", 132) - T) / 100;
var _ = X * Y * Z * U.fctd, $ = (T / 10) / 4 * U.fyd / _, aa = [];
k(W, "lb.eta", "η1 · η2 · η3", X * Y * Z, "-", "η1 = " + X + " (nervurada); η2 = " + Y + " (" + (V.aderencia === "ma" ? "má" : "boa") + " aderência); η3 = " + j(Z, 3), "NBR 6118 9.3.2.1");
k(W, "lb.fbd", "Resistência de aderência de cálculo", _, "kN/cm²", "fbd = η1·η2·η3·fctd", "NBR 6118 9.3.2.1");
k(W, "lb.lb", "Comprimento de ancoragem básico", $, "cm", "lb = (φ/4)·(fyd/fbd)", "NBR 6118 9.4.2.4");
var ba = d("lb25Phi", 25) * T / 10;
if ($ < ba) { aa.push("lb < 25φ: aplicado o piso ℓb ≥ 25φ da 6118:2023 (9.4.2.4): ℓb = " + j(ba, 1) + " cm."); k(W, "lb.piso", "Piso do comprimento de ancoragem básico", ba, "cm", "ℓb ≥ 25φ", "NBR 6118:2023 9.4.2.4"); $ = ba; }
return { fbd: _, lb: $, lbPhi: $ / (T / 10), passos: W, avisos: aa };
}
function z(T, U, V, W, X) {
X = X || {};
var Y = y(T, U, X), Z = Y.passos.slice(), _ = X.gancho ? d("lbAlphaGancho", 0.7) : 1.0;
var $ = _ * Y.lb * V / W, aa = Math.max(d("lbMinFracao", 0.3) * Y.lb, d("lbMinPhi", 10) * T / 10, d("lbMinMm", 100) / 10);
k(Z, "lb.nec", "Comprimento de ancoragem necessário", Math.max($, aa), "cm", "lb,nec = α·lb·As,calc/As,ef ≥ lb,mín (α = " + _ + "; lb,mín = " + j(aa, 1) + " cm)", "NBR 6118 9.4.2.5");
return { lb: Y.lb, lbNec: Math.max($, aa), lbNecCalc: $, lbMin: aa, alfa: _, passos: Z, avisos: Y.avisos };
}
function A(T, U) {
var V = U < 20 ? d("pinoDobramentoCA50MenorQue20", 5) : d("pinoDobramentoCA50MaiorIgual20", 8), W = V * U / 10 / 2;
return { valor: Math.max(T, W + d("apoioRaioMaisPhi", 5.5) * U / 10, d("apoioLbMinMm", 60) / 10), r: W, D: V * U / 10 };
}
function B(T, U, V) {
var W = l(T, undefined, {}); if (!W.ok) return null;
var X = V || 10, Y = z(X, W, 0, 1, { aderencia: "boa", gancho: true }), Z = A(Y.lbNec, X);
return { cm: E(U, W.fck, false) * 1 + Z.valor, cobrimento: E(U, W.fck, false), trecho: Z.valor, phi: X };
}
function C(T, U, V, W) {
var X = T.barras, Y = T.AsCalc != null ? Math.min(T.AsCalc, X.AsEf) : X.AsEf;
var Z = z(X.phi, V, Y, X.AsEf, { aderencia: x(U, U - X.acg, false), gancho: true }), _ = A(Z.lbNec, X.phi);
return { trecho: _.valor, disponivel: W, cabe: _.valor <= W + 1e-9, n: X.n, phi: X.phi };
}
function D(T, U, V, W, X, Y, Z, _) {
function $(aa) {
var ba = [];
d("bitolasMm", []).forEach(function (ca) {
if (ca < 6.3 || ca > T.barras.phi + 1e-9) return;
var da = i(ca), ea = Math.max(2, Math.ceil(Math.max(T.AsReq, aa) / da - 1e-9)), fa;
for (fa = ea; fa <= ea + 4; fa++) {
var ga = G((fa - 0.5) * da, X, Y, Z, _, { phiMin: ca, phiMax: ca, nMin: 2 });
if (!ga.ok || ga.n !== fa || ga.camadas.length > 2) continue;
if (C({ barras: ga, AsCalc: T.AsCalc }, U, V, W).cabe) { ba.push({ phi: ca, n: fa, As: fa * da, camadas: ga.camadas.length }); break; }
}
});
ba.sort(function (ca, da) { return (ca.n > 5) - (da.n > 5) || ca.camadas - da.camadas || ca.As - da.As || ca.n - da.n; });
return ba[0] || null;
}
return $(0.98 * f(T.barras.AsEf, 0)) || $(0);
}
function E(T, U, V) {
var W = d("cobrimentoVigaCAAmm", [25, 30, 40, 50]), X = d("fckMinimoCAA", [20, 25, 30, 40]), Y = Math.max(1, Math.min(4, Math.round(f(T, 2)))) - 1, Z = W[Y];
if (U > X[Y]) Z -= d("cobrimentoReducaoFckSuperiorMm", 5);
if (V) Z -= d("cobrimentoReducaoControleMm", 5);
return Z / 10;
}
function F(T, U) {
var V = d("espacamentoMinMm", 20);
return { ah: Math.max(V, T, d("espacamentoHorizAgregado", 1.2) * U) / 10, av: Math.max(V, T, d("espacamentoVertAgregado", 0.5) * U) / 10 };
}
function G(T, U, V, W, X, Y) {
Y = Y || {};
var Z = f(Y.phiMin, 10), _ = f(Y.phiMax, 25), $ = f(Y.nMin, 2), aa = [], ba = W / 10;
d("bitolasMm", []).forEach(function (da) {
if (da < Z || da > _) return;
var ea = i(da), fa = F(da, X), ga = U - 2 * (V + ba), ha = Math.floor((ga + fa.ah) / (da / 10 + fa.ah));
if (ha < $) return;
var ia = Math.max($, Math.ceil(T / ea - 1e-9)), ja = [], ka = ia, la;
while (ka > 0) { la = Math.min(ha, ka); ja.push(la); ka -= la; }
var ma = 0, na, oa;
for (na = 0; na < ja.length; na++) { oa = V + ba + da / 20 + na * (da / 10 + fa.av); ma += ja[na] * oa; }
aa.push({ phi: da, n: ia, camadas: ja, nCamadas: ja.length, AsEf: ia * ea, acg: ma / ia, ah: fa.ah, av: fa.av, nPorCamadaMax: ha, excesso: ia * ea - T });
});
if (!aa.length) return { ok: false, motivo: "nenhuma combinação de barras cabe em bw = " + j(U, 1) + " cm (cobrimento " + j(V, 1) + " cm)" };
aa.sort(function (da, ea) { return da.nCamadas - ea.nCamadas || da.excesso - ea.excesso || da.n - ea.n; });
var ca = aa[0]; ca.ok = true; ca.texto = ca.n + " φ " + j(ca.phi, 1) + " (" + j(h(ca.AsEf), 2) + " cm²" + (ca.nCamadas > 1 ? ", " + ca.nCamadas + " camadas" : "") + ")";
return ca;
}
function H(T, U, V, W) {
var X = T.bw, Y = T.d, Z = f(T.dl, 4), _ = f(T.bf, 0), $ = f(T.hf, 0), aa = _ > X + 1e-9 && $ > 0;
function ba(ia) { var ja = aa ? (ia <= $ ? _ * ia * ia / 2 : _ * (ia * ia - g(ia - $)) / 2 + X * g(ia - $) / 2) : X * ia * ia / 2; return ja + (W - 1) * V * (ia - Z) - W * U * (Y - ia); }
var ca = 1e-6, da = Y, ea;
for (ea = 0; ea < 200; ea++) { var fa = (ca + da) / 2; if (ba(fa) > 0) da = fa; else ca = fa; }
var ga = (ca + da) / 2, ha = aa ? (ga <= $ ? _ * Math.pow(ga, 3) / 3 : _ * (Math.pow(ga, 3) - Math.pow(ga - $, 3)) / 3 + X * Math.pow(ga - $, 3) / 3) : X * Math.pow(ga, 3) / 3;
return { x: ga, III: ha + (W - 1) * V * g(ga - Z) + W * U * g(Y - ga) };
}
function I(T) { return T <= d("fluenciaXiTmaxMeses", 70) ? d("fluenciaXiCoef", 0.68) * Math.pow(d("fluenciaXiBase", 0.996), T) * Math.pow(T, d("fluenciaXiExpoente", 0.32)) : d("fluenciaXiMax", 2); }
var J = { "biapoiada": 5 / 384, "apoiada-engastada": 1 / 185, "biengastada": 1 / 384, "balanco": 1 / 8 };
function K(T, U, V, W, X, Y) {
Y = Y || {};
var Z = [], _ = f(T.bf, 0) > T.bw + 1e-9 && f(T.hf, 0) > 0, $ = m(T.bw, T.h, _ ? T.bf : 0, _ ? T.hf : 0);
var aa = _ ? d("mrAlphaT", 1.2) : d("mrAlphaRetangular", 1.5), ba = X.fctm;
var ca = aa * ba * $.Ic / $.yt;
k(Z, "fh.Ic", "Momento de inércia da seção bruta", $.Ic, "cm⁴", _ ? "seção T" : "bw·h³/12", "NBR 6118 17.3.1");
k(Z, "fh.Mr", "Momento de fissuração", ca, "kN·cm", "Mr = α·fct·Ic/yt (α = " + aa + ", fct = fct,m = " + j(X.fctm * 10, 3) + " MPa)", "NBR 6118 17.3.1");
k(Z, "fh.Ma", "Momento da combinação quase permanente", W, "kN·cm", "Ma", "NBR 6118 17.3.2.1.1 e 11.8.3");
var da = X.alphaE, ea = H(T, U, V, da);
k(Z, "fh.aE", "Relação modular", da, "-", "αe = Es/Ecs", "NBR 6118 17.3.2.1.1");
k(Z, "fh.xII", "Linha neutra no estádio II", ea.x, "cm", "momento estático da seção transformada = 0", "NBR 6118 17.3.2.1.1");
k(Z, "fh.III", "Momento de inércia no estádio II", ea.III, "cm⁴", "III da seção fissurada", "NBR 6118 17.3.2.1.1");
var fa = X.Ecs * $.Ic, ga = W > ca, ha;
if (ga) { var ia = Math.pow(ca / W, 3); ha = Math.min(X.Ecs * (ia * $.Ic + (1 - ia) * ea.III), fa); }
else ha = fa;
k(Z, "fh.EI", "Rigidez equivalente", ha, "kN·cm²", ga ? "(EI)eq = Ecs·[(Mr/Ma)³·Ic + (1 − (Mr/Ma)³)·III] ≤ Ecs·Ic" : "Ma ≤ Mr: seção no estádio I, (EI)eq = Ecs·Ic", "NBR 6118 17.3.2.1.1");
var ja;
if (Y.aElastica != null) { ja = Y.aElastica * fa / ha; k(Z, "fh.ai", "Flecha imediata", ja, "cm", "ai = a(elástica bruta, da análise)·EcsIc/(EI)eq", "NBR 6118 17.3.2.1"); }
else if (Y.caso) { var ka = J[Y.caso.tipo]; if (ka == null) return { ok: false, motivo: "caso de flecha desconhecido: " + Y.caso.tipo, passos: Z };
ja = ka * Y.caso.p * Math.pow(Y.caso.L, 4) / ha; k(Z, "fh.ai", "Flecha imediata", ja, "cm", "ai = " + j(ka, 5) + "·p·ℓ⁴/(EI)eq (" + Y.caso.tipo + ")", "NBR 6118 17.3.2.1"); }
else return { ok: false, motivo: "informe aElastica ou caso", passos: Z };
var la = f(Y.t, 70), ma = f(Y.t0, 1), na = V / (T.bw * T.d), oa = I(la) - I(ma), pa = oa / (1 + d("fluenciaRhoLinhaFator", 50) * na);
k(Z, "fh.dxi", "Δξ = ξ(t) − ξ(t0)", oa, "-", "ξ(t) = 0,68·0,996^t·t^0,32 (t ≤ 70 meses), t = " + la + ", t0 = " + ma + " meses", "NBR 6118 17.3.2.1.2");
k(Z, "fh.af", "Fator de flecha diferida", pa, "-", "αf = Δξ/(1 + 50·ρ'), ρ' = " + j(na, 5), "NBR 6118 17.3.2.1.2");
var qa = ja * (1 + pa);
k(Z, "fh.at", "Flecha total", qa, "cm", "at = ai·(1 + αf)", "NBR 6118 17.3.2.1.2");
var ra = f(Y.L, f(Y.caso && Y.caso.L, 0)), sa, ta, ua = Y.limite || "visual", va = qa;
if (ua === "alvenaria") { sa = Math.min(ra / d("flechaLimiteAlvenariaDivisor", 500), d("flechaLimiteAlvenariaMm", 10) / 10); ta = "ℓ/500 e 10 mm (alvenaria, caixilhos e revestimentos)"; }
else if (ua === "vibracao") { sa = ra / d("flechaLimiteVibracaoDivisor", 350); ta = "ℓ/350 (vibrações, só a parcela de cargas acidentais)"; va = Y.aVariavel != null ? Y.aVariavel : qa; }
else { sa = ra / d("flechaLimiteVisualDivisor", 250); ta = "ℓ/250 (aceitabilidade sensorial, efeito visual)"; }
k(Z, "fh.lim", "Limite de deslocamento", sa, "cm", ta, "NBR 6118 Tabela 13.3");
return { ok: true, Mr: ca, fissurada: ga, EIeq: ha, III: ea.III, xII: ea.x, Ic: $.Ic, ai: ja, alphaF: pa, at: qa, limite: sa, razao: sa > 0 ? va / sa : Infinity, tipoLimite: ua, passos: Z };
}
function L(T, U, V, W, X, Y) {
Y = Y != null ? Y : d("wkEta1Nervurada", 2.25);
var Z = T / (d("wkDivisor", 12.5) * Y) * U / X;
var _ = Z * (d("wkQuatro", 4) / V + d("wkQuarentaCinco", 45)), $ = Z * d("wkTres", 3) * U / W;
return { wk: Math.min(_, $), wk1: _, wk2: $ };
}
function M(T, U, V, W, X, Y) {
var Z = W.phi / 10, _ = W.n, $ = d("wkRegiaoPhi", 7.5) * Z, aa = U + V / 10 + Z / 2;
var ba = T - 2 * (U + V / 10) - Z, ca = _ > 1 ? ba / (_ - 1) : 0, da = U + V / 10 + Z / 2;
var ea = _ > 1 ? 2 * Math.min($, da) + (_ - 1) * Math.min(ca, 2 * $) : 2 * Math.min($, da);
ea = Math.min(ea, T);
var fa = Math.min($, Math.max(X - aa - Y, 0)), ga = Math.min($, aa);
return { Acr: ea * (fa + ga) / _, larguraTotal: ea, alturaR: fa + ga, porBarra: true };
}
function N(T, U, V, W, X, Y, Z, _, $, aa) {
aa = aa || {};
var ba = [], ca = f(T.bf, 0) > T.bw + 1e-9 && f(T.hf, 0) > 0, da = m(T.bw, T.h, ca ? T.bf : 0, ca ? T.hf : 0);
var ea = ca ? d("mrAlphaT", 1.2) : d("mrAlphaRetangular", 1.5), fa = ea * X.fctkInf * da.Ic / da.yt;
var ga = d("wkLimiteCAAmm", [0.4, 0.3, 0.3, 0.2])[Math.max(1, Math.min(4, Math.round(f(Z, 2)))) - 1];
k(ba, "wk.Mr", "Momento de fissuração (fctk,inf)", fa, "kN·cm", "Mr = α·fctk,inf·Ic/yt", "NBR 6118 17.3.1 (fctk,inf no ELS de formação de fissuras)");
k(ba, "wk.Mser", "Momento da combinação frequente", W, "kN·cm", "Md,ser", "NBR 6118 Tabela 13.4 e 11.8.3");
if (W <= fa) return { ok: true, fissurada: false, wk: 0, limite: ga, razao: 0, Mr: fa, passos: ba };
var ha = aa.alphaE15 ? d("wkAlphaEAlternativo", 15) : X.alphaE, ia = H(T, U, V, ha);
var ja = W * (T.d - ia.x) * ha / ia.III, ka = W / (0.85 * T.d * U);
k(ba, "wk.xII", "Linha neutra no estádio II", ia.x, "cm", "αe = " + j(ha, 3), "NBR 6118 17.3.3.2");
k(ba, "wk.sig", "Tensão na armadura (estádio II)", ja, "kN/cm²", "σs = αe·Md,ser·(d − xII)/III", "NBR 6118 17.3.3.2");
var la = M(T.bw, _, $, { phi: Y.phi, n: Y.n1 }, T.h, ia.x), ma = i(Y.phi) / la.Acr;
k(ba, "wk.Acr", "Área de concreto de envolvimento por barra", la.Acr, "cm²", "retângulo até 7,5φ do eixo da barra (Figura 17.3)", "NBR 6118 17.3.3.2");
k(ba, "wk.rho", "Taxa de armadura na região de envolvimento", ma, "-", "ρri = As,barra/Acr", "NBR 6118 17.3.3.2");
var na = L(Y.phi / 10, ja, ma, X.fctm, X.Es);
k(ba, "wk.wk", "Abertura característica de fissura", na.wk * 10, "mm", "wk = min(wk,1 ; wk,2) = min(" + j(na.wk1 * 10, 3) + "; " + j(na.wk2 * 10, 3) + ")", "NBR 6118 17.3.3.2");
k(ba, "wk.lim", "Limite para a CAA " + Z, ga, "mm", "Tabela 13.4 (concreto armado, combinação frequente)", "NBR 6118 Tabela 13.4");
return { ok: true, fissurada: true, wk: na.wk * 10, wk1: na.wk1 * 10, wk2: na.wk2 * 10, sigma: ja, sigmaAprox: ka, xII: ia.x, III: ia.III, rho: ma, Acr: la.Acr, Mr: fa, limite: ga, razao: na.wk * 10 / ga, passos: ba };
}
function O(T) {
var U = {}, V = d("bitolasMm", []).concat(d("estriboBitolasMm", [5, 6.3, 8, 10])), W = null;
function X($, aa) { if (V.indexOf(aa) < 0 || (aa < 6 && $ !== "estribo" && $ !== "pele")) W = W || (aa ? "bitola de " + j(aa, 1) + " mm não existe ou não serve aqui (" + $ + ")" : "escolha também a bitola (" + $ + ")"); return aa; }
["positivo", "negEsq", "negDir", "porta"].forEach(function ($) { var aa = T && T[$]; if (!aa) return; var ba = Math.round(f(aa.n, 0)); if (!(ba >= 2)) { W = W || "são pelo menos 2 barras (" + $ + ")"; return; } U[$] = { n: ba, phi: X($, f(aa.phi, 0)) }; });
if (T && T.estribo) { var Y = f(T.estribo.s, 0); if (!(Y >= 5)) W = W || "espaçamento de estribo menor que 5 cm"; U.estribo = { phi: X("estribo", f(T.estribo.phi, 0)), s: Y };
var Z = f(T.estribo.sPontas, 0); if (Z) { if (!(Z >= 5)) W = W || "espaçamento de estribo nas pontas menor que 5 cm"; U.estribo.sPontas = Z; } }
if (T && T.pele) { var _ = Math.round(f(T.pele.n, -1)); if (!(_ >= 0)) W = W || "número de barras de pele inválido"; U.pele = { n: _, phi: _ ? X("pele", f(T.pele.phi, 0)) : 0 }; }
return { fixo: U, erro: W, tem: Object.keys(U).length > 0 };
}
function P(T, U) {
U = U || {};
var V = O(U.fixo), W = V.fixo;
if (V.erro) return { id: T.id, ok: false, motivo: "Ferro informado: " + V.erro + ".", avisos: [], pendencias: [], passos: [], verificacoes: [] };
var X = T;
if (W.estribo) { var Y = {}, Z; for (Z in T) Y[Z] = T[Z]; Y.phiEstribo = W.estribo.phi; Y.estriboAco = W.estribo.phi <= 5 ? "CA60" : "CA50"; T = Y; }
var _ = { id: T.id, ok: true, avisos: [], pendencias: [], passos: [], verificacoes: [], e: X };
if (V.tem) _.fixo = W;
var $ = l(T.fck, T.fyk, U);
if (!$.ok) { _.ok = false; _.motivo = $.motivo; return _; }
var aa = T.bw * 100, ba = T.h * 100, ca = T.L * 100, da = f(T.bf, 0) * 100, ea = f(T.hf, 0) * 100, fa = f(T.dmaxMm, d("dmaxAgregadoMm", 19));
var ga = f(T.caa, 2), ha = E(ga, $.fck, T.controleRigoroso), ia = f(T.phiEstribo, 6.3);
var ja = da > aa + 1e-9 && ea > 0;
if (!(aa >= 12 || aa >= 10)) _.avisos.push("bw < 12 cm: abaixo do usual (largura mínima de 12 cm da 13.2.2 não conferida aqui).");
_.esforcos = { Mpos: f(T.Mpos, 0), MnegEsq: f(T.MnegEsq, 0), MnegDir: f(T.MnegDir, 0), Vesq: f(T.Vesq, 0), Vmeio: f(T.Vmeio, 0), Vdir: f(T.Vdir, 0), MqpVao: T.MqpVao, MfreqVao: T.MfreqVao, aQP: T.aQP };
_.entrada = { bw: aa, h: ba, bf: da, hf: ea, L: ca, fck: $.fck, fyk: $.fyk, caa: ga, cobrimento: ha, dmaxMm: fa, mesa: ja };
_.passos.push({ id: "t.cob", nome: "Cobrimento nominal", valor: ha, unidade: "cm", formula: "Tabela 7.2 (viga, CAA " + ga + ")" + ($.fck > d("fckMinimoCAA", [20, 25, 30, 40])[ga - 1] ? ", reduzido 5 mm por fck acima do mínimo da Tabela 7.1" : "") + (T.controleRigoroso ? ", −5 mm por controle rigoroso" : ""), item: "NBR 6118 7.4.7 e Tabela 7.2" });
function ka(Ta, Ua, Va, Wa) {
var Xa = { nome: Ta, positivo: Va, Md: Ua, passos: [] };
var Ya = W[Ta === "Positivo (vão)" ? "positivo" : (Ta === "Negativo (apoio esquerdo)" ? "negEsq" : "negDir")];
var Za = Va && U.phiMaxPos ? { phiMax: U.phiMaxPos, phiMin: 10 } : {};
if (!(Ua > 1e-9)) { if (Ya && !U.fixoEmTodos) _.avisos.push(Ta + ": não há momento aí neste cálculo, e as barras escolhidas não entram no desenho.");
Xa.semMomento = true; Xa.AsReq = 0; Xa.AsCalc = 0; Xa.AsMin = 0; return Xa; }
var _a = ba - (ha + Wa / 10 + 1.0), $a = ha + Wa / 10 + 1.0, ab, bb, cb, db, eb = null;
var fb = U.negLim && U.negLim[Ta === "Negativo (apoio esquerdo)" ? "negEsq" : (Ta === "Negativo (apoio direito)" ? "negDir" : "")];
for (ab = 0; ab < 8; ab++) {
var gb = { bw: aa, h: ba, d: _a, dl: $a, bf: Va && ja ? da : 0, hf: Va && ja ? ea : 0 };
bb = o(gb, Ua, $); if (!bb.ok) { Xa.erro = bb.motivo; Xa.passos = bb.passos; return Xa; }
cb = q({ bw: aa, h: ba, d: _a, dl: $a, bf: da, hf: ea }, $, { mesaComprimida: Va && ja });
var hb = Math.max(bb.As, cb.As);
db = Ya ? G((Ya.n - 0.5) * i(Ya.phi), aa, ha, Wa, fa, { phiMin: Ya.phi, phiMax: Ya.phi, nMin: 2 }) : fb ? G((fb.n - 0.5) * i(fb.phi), aa, ha, Wa, fa, { phiMin: fb.phi, phiMax: fb.phi, nMin: 2 }) : G(hb, aa, ha, Wa, fa, Za);
if (!db.ok) { Xa.erro = db.motivo; Xa.passos = bb.passos; return Xa; }
var ib = ba - db.acg, jb = $a;
if (bb.dupla) {
eb = G(bb.AsLinha, aa, ha, Wa, fa, { phiMin: 10, nMin: 2 });
if (!eb.ok) { Xa.erro = eb.motivo; return Xa; }
jb = eb.acg;
}
var kb = Math.abs(ib - _a) < 0.05 && Math.abs(jb - $a) < 0.05;
_a = ib; $a = jb;
if (kb) break;
}
var lb = { bw: aa, h: ba, d: _a, dl: $a, bf: Va && ja ? da : 0, hf: Va && ja ? ea : 0 };
bb = o(lb, Ua, $); cb = q({ bw: aa, h: ba, d: _a, dl: $a, bf: da, hf: ea }, $, { mesaComprimida: Va && ja });
var mb = Math.max(bb.As, cb.As);
if (!Ya && !fb && db.AsEf + 1e-9 < mb) { db = G(mb * 1.0001, aa, ha, Wa, fa, Za); _a = ba - db.acg; bb = o({ bw: aa, h: ba, d: _a, dl: $a, bf: lb.bf, hf: lb.hf }, Ua, $); mb = Math.max(bb.As, cb.As); }
var nb = p({ bw: aa, h: ba, d: _a, dl: $a, bf: lb.bf, hf: lb.hf }, db.AsEf, eb ? eb.AsEf : 0, $);
var ob = r(lb, { mesaComprimida: Va && ja }), pb = db.AsEf + (eb ? eb.AsEf : 0);
Xa.flexao = bb; Xa.asMin = cb; Xa.AsCalc = bb.As; Xa.AsMin = cb.As; Xa.AsReq = mb; Xa.barras = db; Xa.barrasLinha = eb; Xa.d = _a; Xa.dl = $a; Xa.passos = bb.passos.concat(cb.passos);
Xa.Mrd = nb.Mrd; Xa.razaoFlexao = Ua / nb.Mrd; Xa.razaoArea = mb / db.AsEf; Xa.AsMax = ob.valor; Xa.somaArmaduras = pb;
Xa.passos.push({ id: "fl.barras", nome: "Barras escolhidas", valor: db.AsEf, unidade: "cm²", formula: db.texto + "; d real = " + j(_a, 2) + " cm (acg = " + j(db.acg, 2) + " cm); ah livre ≥ " + j(db.ah, 1) + " cm", item: "NBR 6118 18.3.2.2 e 17.2.4.1" });
if (eb) Xa.passos.push({ id: "fl.barrasL", nome: "Barras de compressão escolhidas", valor: eb.AsEf, unidade: "cm²", formula: eb.texto, item: "NBR 6118 18.3.2.2" });
Xa.razaoMax = pb / ob.valor;
if (pb > ob.valor) _.avisos.push(Ta + ": As + A's = " + j(h(pb), 2) + " cm² > 4 % Ac = " + j(h(ob.valor), 2) + " cm² (17.3.5.2.4): aumente a seção.");
if (bb.avisos) bb.avisos.forEach(function (rb) { _.avisos.push(Ta + ": " + rb); });
if (Ya && pb > ob.valor) _.avisos.push(Ta + ": as barras escolhidas passam do máximo da norma: use menos aço ou aumente a seção.");
if (Ya && db.camadas.length > 2) _.avisos.push(Ta + ": " + db.n + " φ " + j(db.phi, 1) + " precisam de " + db.camadas.length + " camadas — ruim de armar e de concretar; prefira bitola maior.");
var qb = ha + Wa / 10 + db.phi / 20 + (db.camadas.length - 1) * (db.phi / 10 + db.av);
if (qb - db.acg > 0.1 * ba + 1e-9) _.avisos.push(Ta + ": CG da armadura a mais de 10 % h da barra mais afastada (17.2.4.1): d real pode estar impreciso.");
return Xa;
}
function la(Ta) {
var Ua = {};
Ua.positivo = ka("Positivo (vão)", f(T.Mpos, 0) * 100, true, Ta);
Ua.negEsq = ka("Negativo (apoio esquerdo)", f(T.MnegEsq, 0) * 100, false, Ta);
Ua.negDir = ka("Negativo (apoio direito)", f(T.MnegDir, 0) * 100, false, Ta);
return Ua;
}
var ma = la(ia), na = null;
["positivo", "negEsq", "negDir"].forEach(function (Ta) { if (ma[Ta].erro) na = ma[Ta].nome + ": " + ma[Ta].erro; });
if (na) { _.ok = false; _.motivo = na; _.trechos = ma; return _; }
_.trechos = ma;
var oa = ma.positivo.d || (ba - ha - ia / 10 - 1.5);
if (!ma.positivo.d) oa = ma.negEsq.d || ma.negDir.d || oa;
var pa = Math.min(ma.positivo.d || oa, ma.negEsq.d || oa, ma.negDir.d || oa);
var qa = { esq: f(T.Vesq, 0), meio: f(T.Vmeio, 0), dir: f(T.Vdir, 0) }, ra = {}, sa = ia, ta = 0;
function ua(Ta) { return Ta !== "meio" && W.estribo.sPontas ? W.estribo.sPontas : W.estribo.s; }
function va(Ta, Ua) {
var Va = t({ bw: aa, d: pa }, Ta, $, { fywkMPa: T.estriboAco === "CA60" ? 600 : $.fyk });
if (!Va.ok) return Va;
var Wa = W.estribo, Xa = d("estriboPernas", 2);
var Ya = Wa ? { ok: true, phi: Wa.phi, s: ua(Ua), pernas: Xa, AswSEf: Xa * i(Wa.phi) * 100 / ua(Ua), aco: T.estriboAco } : u(Va.AswS, aa, Va.smax, { aco: T.estriboAco || "CA50", phiMin: sa });
Va.estribo = Ya; return Va;
}
["esq", "meio", "dir"].forEach(function (Ta) { ra[Ta] = va(qa[Ta], Ta); if (!ra[Ta].ok) { _.ok = false; _.motivo = "Cortante (" + Ta + "): " + (ra[Ta].motivo || (ra[Ta].estribo && ra[Ta].estribo.motivo)); } else if (!ra[Ta].estribo.ok) { _.ok = false; _.motivo = "Estribo (" + Ta + "): " + ra[Ta].estribo.motivo; } });
if (!_.ok) { _.cisalhamento = ra; return _; }
var wa = Math.max(ra.esq.estribo.phi, ra.meio.estribo.phi, ra.dir.estribo.phi);
if (wa > ia + 1e-9 && !U._refeito) {
var xa = JSON.parse(JSON.stringify(T)); xa.phiEstribo = wa; var ya = P(xa, { _refeito: true, agregado: U.agregado, phiMaxPos: U.phiMaxPos, _semReserva: U._semReserva, negLim: U.negLim, _semReservaNeg: U._semReservaNeg, fixo: U.fixo, fixoEmTodos: U.fixoEmTodos }); ya.avisos.unshift("Refeito com estribo φ " + j(wa, 1) + " mm (o previsto era " + j(ia, 1) + " mm)."); return ya;
}
_.cisalhamento = ra;
_.apoios = {};
[["esq", "negEsq", qa.esq], ["dir", "negDir", qa.dir]].forEach(function (Ta) {
var Ua = Ta[0], Va = ma[Ta[1]], Wa = (T.apoios && T.apoios[Ua]) || {}, Xa = Ta[2];
var Ya = v(Xa, ra[Ua].Vc, pa, 90), Za = ma.positivo;
if (!Za.barras) { _.apoios[Ua] = { semArmaduraDoVao: true, decalagem: Ya }; return; }
var _a = -(f(Ta[1] === "negEsq" ? T.MnegEsq : T.MnegDir, 0) * 100), $a = Za.Md;
var ab = (Wa.tipo || "extremo") === "intermediario", bb = f(Ta[1] === "negEsq" ? T.MposEsq : T.MposDir, 0) * 100, cb = 0, db = false;
if (ab && bb > 1e-9) {
var eb = o({ bw: aa, h: ba, d: pa, dl: ha + ia / 10 + 1.0, bf: 0, hf: 0 }, bb, $);
if (eb && eb.ok) cb = eb.As;
else { db = true; _.avisos.push("Apoio " + Ua + " intermediário: a flexão do momento positivo no apoio (" + j(h(bb / 100), 1) + " kN·m) não fechou (" + ((eb && eb.motivo) || "sem solução") + ") — NÃO ATENDE (Em1 18.3.2.4-a): aumente a seção."); }
}
var fb = w(Xa, Ya.a, pa, Za.AsReq, _a, $a, $, { intermediario: ab, AsPositivoApoio: cb }), gb = Za.barras.phi;
var hb = Math.max(2, Math.ceil(fb.As / i(gb) - 1e-9)); hb = Math.min(hb, Za.barras.n);
var ib = hb * i(gb);
if (ib + 1e-9 < fb.As) _.avisos.push("Apoio " + Ua + ": As,apoio = " + j(h(fb.As), 2) + " cm² maior que a armadura positiva efetiva (" + j(h(ib), 2) + " cm²): prolongue mais barras — NÃO ATENDE.");
var jb = x(ba, Za.barras.acg - 0, false), kb = z(gb, $, fb.As, ib, { aderencia: jb });
var lb = { decalagem: Ya, As: fb, nBarras: hb, phi: gb, AsEf: ib, ancoragem: kb, aderencia: jb, tipo: Wa.tipo || "extremo", larg: Wa.larg != null ? Wa.larg * 100 : null, posFalhou: db };
if (lb.tipo === "extremo") {
var mb = A(kb.lbNec, gb); lb.trechoMin = mb;
if (Wa.larg != null) {
var nb = Wa.larg * 100 - ha; lb.disponivel = nb;
if (mb.valor > nb + 1e-9) {
var ob = z(gb, $, fb.As, ib, { aderencia: jb, gancho: true }), pb = A(ob.lbNec, gb);
lb.comGancho = { ancoragem: ob, trechoMin: pb, cabe: pb.valor <= nb + 1e-9 }; lb.exigeGancho = true;
if (!lb.comGancho.cabe) {
var qb, rb = false;
for (qb = hb + 1; qb <= Za.barras.n && !rb; qb++) {
var sb = qb * i(gb), tb = z(gb, $, fb.As, sb, { aderencia: jb }), ub = A(tb.lbNec, gb);
var vb = z(gb, $, fb.As, sb, { aderencia: jb, gancho: true }), wb = A(vb.lbNec, gb);
if (ub.valor <= nb + 1e-9) { rb = true; lb.nBarras = qb; lb.AsEf = sb; lb.ancoragem = tb; lb.trechoMin = ub; lb.exigeGancho = false; delete lb.comGancho; }
else if (wb.valor <= nb + 1e-9) { rb = true; lb.nBarras = qb; lb.AsEf = sb; lb.ancoragem = tb; lb.trechoMin = ub; lb.comGancho = { ancoragem: vb, trechoMin: wb, cabe: true }; }
if (rb) { lb.ancoragemReduzida = { nBarras: qb, de: hb }; _.avisos.push("Apoio " + Ua + ": ancoragem fechada levando " + qb + " das " + Za.barras.n + " barras do vão ao apoio (As,ef " + j(h(sb), 2) + " cm²; 18.3.2.4.1 e 9.4.2.5)."); }
}
}
if (lb.comGancho && lb.comGancho.cabe === false) _.avisos.push("Apoio " + Ua + ": ancoragem com gancho (" + j(h(pb.valor), 1) + " cm) não cabe no apoio (" + j(h(nb), 1) + " cm): alargue o apoio (pilar com o lado maior ao longo da viga) ou reduza o diâmetro — NÃO ATENDE.");
}
} else { _.semLarguraApoio = true; _.pendencias.push("Apoio " + Ua + ": largura do apoio não informada — lb,nec = " + j(h(kb.lbNec), 1) + " cm (trecho reto mínimo " + j(h(mb.valor), 1) + " cm) não foi comparado ao espaço disponível."); }
}
(kb.avisos || []).forEach(function (xb) { if (_.avisos.indexOf(xb) < 0) _.avisos.push(xb); });
_.apoios[Ua] = lb;
});
var za = [];
[["esq", "negEsq"], ["dir", "negDir"]].forEach(function (Ta) {
var Ua = Ta[0], Va = ma[Ta[1]], Wa = (T.apoios && T.apoios[Ua]) || {};
if ((Wa.tipo || "extremo") !== "extremo" || Wa.larg == null || !Va.barras) return;
var Xa = _.apoios[Ua]; if (!Xa.tipo) Xa.tipo = "extremo";
Xa.negativa = C(Va, ba, $, Wa.larg * 100 - ha);
if (!Xa.negativa.cabe) za.push({ lado: Ua, k: Ta[1], t: Va, disp: Xa.negativa.disponivel });
});
if (za.length && !U._semReservaNeg) {
var Aa = {}, Ba = za.filter(function (Ta) { var Ua = W[Ta.k] ? null : D(Ta.t, ba, $, Ta.disp, aa, ha, ia, fa); if (Ua) Aa[Ta.k] = Ua; return !!Ua; });
if (Ba.length) {
var Ca = P(X, { agregado: U.agregado, phiMaxPos: U.phiMaxPos, _semReserva: U._semReserva, _refeito: U._refeito, negLim: Aa, _semReservaNeg: true, fixo: U.fixo, fixoEmTodos: U.fixoEmTodos });
if (Ca.ok && Ba.every(function (Ta) { var Ua = Ca.apoios[Ta.lado]; return Ua && Ua.negativa && Ua.negativa.cabe && Ca.trechos[Ta.k].razaoArea <= 1 + 1e-9 && Ca.trechos[Ta.k].razaoFlexao <= 1 + 1e-9; })) {
Ca.avisos.push("Barras de cima no apoio da ponta trocadas para " + Ba.map(function (Ta) { return Aa[Ta.k].n + " φ " + j(Aa[Ta.k].phi, 1) + " (apoio " + Ta.lado + ")"; }).join(" e ") + " para ancorar dentro do apoio.");
Ca.topoTrocado = true; return Ca;
}
}
}
if (!U._semReserva && !W.positivo) {
var Da = ["esq", "dir"].some(function (Ta) { var Ua = _.apoios[Ta]; return Ua && Ua.tipo === "extremo" && Ua.comGancho && Ua.comGancho.cabe === false; });
if (Da && ma.positivo.barras) {
var Ea = d("bitolasMm", []).filter(function (Ta) { return Ta >= 10 && Ta < ma.positivo.barras.phi - 1e-9; }).sort(function (Ta, Ua) { return Ua - Ta; }), Fa;
for (Fa = 0; Fa < Ea.length; Fa++) {
var Ga = P(X, { _semReserva: true, agregado: U.agregado, phiMaxPos: Ea[Fa], _refeito: U._refeito, negLim: U.negLim, _semReservaNeg: U._semReservaNeg, fixo: U.fixo, fixoEmTodos: U.fixoEmTodos });
if (Ga.ok && Ga.atende) { Ga.avisos.unshift("Ancoragem no apoio extremo: bitola do vão reduzida para φ " + j(Ea[Fa], 1) + " mm (mais barras, mesma área) — com φ " + j(ma.positivo.barras.phi, 1) + " mm o trecho com gancho não cabia no apoio (18.3.2.4.1)."); Ga.bitolaReduzidaPara = Ea[Fa]; return Ga; }
}
}
}
_.pele = s(aa, ba, pa, ba - ((ma.positivo.barras ? ma.positivo.barras.acg : ha + 2) + (ma.negEsq.barras ? ma.negEsq.barras.acg : ha + 2)));
var Ha = null;
if (W.pele) {
var Ia = ba - ((ma.positivo.barras ? ma.positivo.barras.acg : ha + 2) + (ma.negEsq.barras ? ma.negEsq.barras.acg : ha + 2));
if (_.pele.necessaria) Ha = _.pele;
_.pele = W.pele.n ? { necessaria: true, AsFace: Ha ? Ha.AsFace : 0, s: Ha ? Ha.s : null, nPorFace: W.pele.n, phi: W.pele.phi, passos: _.pele.passos, informada: true } : { necessaria: false, passos: _.pele.passos, motivo: "retirada pela pessoa", informada: true };
if (_.pele.necessaria && _.pele.s == null) _.pele.s = Ia / (W.pele.n + 1);
}
var Ja = ma.positivo, Ka = {};
if (T.MqpVao != null && Ja.barras && (T.aQP != null || T.caso)) {
var La = { t: T.t, t0: T.t0, limite: T.limiteFlecha, L: ca };
if (T.aQP != null) La.aElastica = T.aQP * 100; else La.caso = { tipo: T.caso.tipo, p: T.caso.p / 100, L: ca };
Ka.flecha = K({ bw: aa, h: ba, d: Ja.d, dl: Ja.dl, bf: ja ? da : 0, hf: ja ? ea : 0 }, Ja.barras.AsEf, 0, f(T.MqpVao, 0) * 100, $, La);
if (!Ka.flecha.ok) _.avisos.push("Flecha não calculada: " + Ka.flecha.motivo);
} else _.pendencias.push("Flecha não verificada: faltam o momento quase permanente do vão e a flecha elástica da análise (ELS-QP).");
if (T.MfreqVao != null && Ja.barras) {
Ka.fissuracao = N({ bw: aa, h: ba, d: Ja.d, dl: Ja.dl, bf: ja ? da : 0, hf: ja ? ea : 0 }, Ja.barras.AsEf, 0, f(T.MfreqVao, 0) * 100, $,
{ phi: Ja.barras.phi, n1: Ja.barras.camadas[0] }, ga, ha, ia, { alphaE15: !!U.alphaE15 });
} else _.pendencias.push("Fissuração não verificada: falta o momento da combinação frequente (ELS-F).");
_.els = Ka;
if (!ja) _.avisos.push("Seção retangular (sem mesa colaborante informada): a favor da segurança no ELU; informe bf/hf (14.6.2.2) se há laje.");
var Ma = _.verificacoes;
["esq", "dir"].forEach(function (Ta) {
var Ua = _.apoios[Ta];
if (Ua && Ua.posFalhou) Ma.push({ nome: "Armadura do momento positivo no apoio " + Ta + " (flexão não fechou, 18.3.2.4-a)", valor: 99 });
if (Ua && Ua.As && Ua.AsEf > 0) Ma.push({ nome: "Armadura no apoio " + Ta + " (As,apoio/As,ef)", valor: Ua.As.As / Ua.AsEf });
if (Ua && Ua.comGancho && Ua.comGancho.cabe === false) Ma.push({ nome: "Ancoragem no apoio " + Ta + " (trecho com gancho/disponível)", valor: Ua.comGancho.trechoMin.valor / Ua.disponivel });
var Va = Ua && Ua.negativa;
if (Va) {
if (!Va.cabe) Ma.push({ nome: "Ancoragem no apoio " + Ta + ", barras de cima (necessária/disponível)", valor: Va.trecho / Math.max(1e-6, Va.disponivel) });
if (!Va.cabe) _.avisos.unshift("Apoio " + Ta + ": as barras de cima (" + Va.n + " φ " + j(Va.phi, 1) + ") precisam de " + j(h(Va.trecho), 1) + " cm dentro do apoio, da face, já com gancho, e há só " + j(h(Math.max(0, Va.disponivel)), 1) + " cm. Aumente o pilar ao longo da viga para " + Math.ceil(Va.trecho + ha - 1e-9) + " cm" + (W[Ta === "esq" ? "negEsq" : "negDir"] ? ", escolha barra mais fina ou volte ao automático" : ": mais barras ou barra mais fina (até 4 a mais) também não resolveu") + " — NÃO ATENDE (18.3.2.4-d).");
}
});
["positivo", "negEsq", "negDir"].forEach(function (Ta) { var Ua = ma[Ta]; if (!Ua.semMomento) { Ma.push({ nome: "Flexão — " + Ua.nome + " (Md/MRd)", valor: Ua.razaoFlexao }); Ma.push({ nome: "Flexão — " + Ua.nome + " (As,nec/As,ef)", valor: Ua.razaoArea }); } });
["esq", "meio", "dir"].forEach(function (Ta) { Ma.push({ nome: "Cortante — " + Ta + " (VSd/VRd2)", valor: ra[Ta].Vsd / ra[Ta].VRd2 }); Ma.push({ nome: "Estribos — " + Ta + " (Asw/s nec / ef)", valor: ra[Ta].AswS / ra[Ta].estribo.AswSEf }); });
["positivo", "negEsq", "negDir"].forEach(function (Ta) { if (W[Ta] && !ma[Ta].semMomento) Ma.push({ nome: "Armadura máxima — " + ma[Ta].nome + " (As + A's / 4 % Ac)", valor: ma[Ta].razaoMax }); });
if (W.estribo) {
["esq", "meio", "dir"].forEach(function (Ta) { Ma.push({ nome: "Espaçamento do estribo — " + Ta + " (s/smáx)", valor: ua(Ta) / ra[Ta].smax }); });
Ma.push({ nome: "Estribo φ ≤ bw/10", valor: W.estribo.phi / aa });
var Na = Math.min(ua("esq"), ua("meio"));
if (Na < d("estriboEspMinCm", 7)) _.avisos.push("Estribo c/ " + j(Na, 1) + " cm: apertado demais para concretar; prefira bitola maior.");
}
if (W.porta) {
var Oa = Math.max(ra.esq.estribo.phi, ra.meio.estribo.phi, ra.dir.estribo.phi);
Ma.push({ nome: "Porta-estribo com φ pelo menos igual ao do estribo", valor: Oa / W.porta.phi });
}
if (Ha) {
var Pa = ba - ((ma.positivo.barras ? ma.positivo.barras.acg : ha + 2) + (ma.negEsq.barras ? ma.negEsq.barras.acg : ha + 2)), Qa = W.pele.n * (W.pele.n ? i(W.pele.phi) : 0);
Ma.push({ nome: "Armadura de pele por face (As,exigida/As,ef)", valor: Qa > 0 ? Ha.AsFace / Qa : 99 });
if (W.pele.n) Ma.push({ nome: "Armadura de pele (espaçamento/máximo)", valor: Pa / (W.pele.n + 1) / Ha.s });
}
if (Ka.flecha && Ka.flecha.ok) Ma.push({ nome: "Flecha total (at/limite)", valor: Ka.flecha.razao });
if (Ka.fissuracao && Ka.fissuracao.ok) Ma.push({ nome: "Fissuração (wk/limite)", valor: Ka.fissuracao.razao });
var Ra = 0, Sa = ""; Ma.forEach(function (Ta) { if (Ta.valor > Ra) { Ra = Ta.valor; Sa = Ta.nome; } });
_.aproveitamento = Ra; _.governa = Sa;
if (Ra > 1 + 1e-9) { _.avisos.push("NÃO ATENDE: " + Sa + " = " + j(h(Ra), 2) + " (> 1)."); _.atende = false; } else _.atende = true;
_.rotulo = (c() && c().rotulo) || "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
return _;
}
function Q(T, U) {
var V = { id: T.id, marca: T.marca, tramos: [], avisos: [], pendencias: [] }, W = 0;
e(T.tramos).forEach(function (X) {
var Y = U; if (X.fixo) { Y = {}; var Z; for (Z in U || {}) Y[Z] = U[Z]; Y.fixo = X.fixo; }
var _ = P(X, Y); V.tramos.push(_);
if (!_.ok) { V.ok = false; V.avisos.push("Tramo " + _.id + ": " + _.motivo); } else if (_.aproveitamento > W) W = _.aproveitamento;
(_.avisos || []).forEach(function ($) { V.avisos.push("Tramo " + _.id + ": " + $); });
(_.pendencias || []).forEach(function ($) { V.pendencias.push("Tramo " + _.id + ": " + $); });
});
V.ok = V.ok !== false; V.aproveitamento = W; V.atende = V.ok && W <= 1 + 1e-9;
V.incompleto = V.tramos.some(function (X) { return X.semLarguraApoio === true; });
return V;
}
function R(T, U) {
U = U || {};
if (!T || !T.ok) return { ok: false, motivo: "análise ausente ou inválida" };
var V = [], W = [], X = [], Y = T.modelo, Z = T.combinacoes.filter(function (da) { return da.tipo === "ELU"; }), _ = T.combinacoes.filter(function (da) { return da.tipo === "ELS-QP"; }), $ = T.combinacoes.filter(function (da) { return da.tipo === "ELS-F"; });
if (!Z.length) return { ok: false, motivo: "sem combinação ELU" };
function aa(da, ea) { var fa = T.resultados[da.id]; return fa && fa.esforcos[ea] ? fa.esforcos[ea].estacoes : []; }
e(Y.barras).forEach(function (da) {
if (da.tipo !== "viga") return;
var ea = Y.pecas.vigas[da.peca] || {}, fa = (U.porBarra && U.porBarra[da.id]) || (U.porPeca && U.porPeca[da.peca]) || {};
var ga = 0, ha = 0, ia = 0, ja = 0, ka = 0, la = 0;
Z.forEach(function (sa) { var ta = aa(sa, da.id); if (!ta.length) return; var ua = ta.length - 1, va = Math.floor(ua / 2);
ta.forEach(function (wa) { ga = Math.max(ga, wa.Mz); });
ha = Math.max(ha, -ta[0].Mz); ia = Math.max(ia, -ta[ua].Mz); ja = Math.max(ja, Math.abs(ta[0].Vy)); ka = Math.max(ka, Math.abs(ta[ua].Vy)); la = Math.max(la, Math.abs(ta[va].Vy)); });
var ma = 0, na = 0, oa = 0;
_.forEach(function (sa) { var ta = aa(sa, da.id); if (!ta.length) return; var ua = ta.length - 1, va = ta[ua].x - ta[0].x, wa = ta[0].u[1], xa = ta[ua].u[1];
ta.forEach(function (ya) { ma = Math.max(ma, ya.Mz); var za = wa + (xa - wa) * (ya.x - ta[0].x) / (va || 1); na = Math.max(na, Math.abs(ya.u[1] - za)); }); });
$.forEach(function (sa) { aa(sa, da.id).forEach(function (ta) { oa = Math.max(oa, ta.Mz); }); });
var pa = 0, qa = 0;
Z.forEach(function (sa) { var ta = aa(sa, da.id); if (!ta.length) return; pa = Math.max(pa, ta[0].Mz); qa = Math.max(qa, ta[ta.length - 1].Mz); });
var ra = { id: da.id, L: da.L || ea.L, MposEsq: pa, MposDir: qa, bw: f(ea.b, 0), h: f(ea.h, 0), fck: T.modelo.fck || U.fck, fyk: U.fyk, caa: f(U.caa, 2), dmaxMm: U.dmaxMm, controleRigoroso: U.controleRigoroso,
Mpos: ga, MnegEsq: Math.max(ha, 0), MnegDir: Math.max(ia, 0), Vesq: ja, Vdir: ka, Vmeio: la, MqpVao: ma, MfreqVao: oa, aQP: na, estriboAco: U.estriboAco, limiteFlecha: U.limiteFlecha, apoios: fa.apoios, bf: fa.bf, hf: fa.hf };
if (!_.length || !$.length) X.push("Viga " + (ea.marca || da.id) + ": falta combinação ELS (flecha/fissuração não verificadas).");
V.push(Q({ id: da.id, marca: ea.marca || "", tramos: [ra] }, U));
});
var ba = 0, ca = 0; V.forEach(function (da) { if (da.aproveitamento > ba) ba = da.aproveitamento; if (!da.atende) ca++; });
W.push("Cortante nos apoios SEM a redução de 17.4.1.2.1 e momentos no eixo do pilar (não na face): a favor da segurança.");
W.push("Cobertura do diagrama de momentos e corte de barras: etapa C5 (detalhamento). Aqui: armadura por seção crítica.");
return { ok: true, rotulo: (c() && c().rotulo) || "", vigas: V, aproveitamento: ba, naoAtendem: ca, avisos: W, pendencias: X.concat(c() ? c().semFonte().map(function (da) { return "SEM FONTE: " + da.chave + " (" + da.item + ")"; }) : []) };
}
var S = {
material: l, propsBruta: m, larguraColaborante: n, flexao: o, resistente: p, asMin: q, asMax: r, pele: s,
cisalhamento: t, escolherEstribo: u, decalagem: v, apoio: w, aderencia: x, ancoragemBasica: y,
ancoragemNecessaria: z, lbApoioExtremo: A, ancoragemTopoExtremo: C, apoioMinimoExtremo: B, cobrimento: E, espacamentos: F, escolherBarras: G,
estadioII: H, xiTempo: I, flecha: K, abertura: L, areaEnvolvimento: M, fissuracao: N,
dimensionarTramo: P, dimensionarViga: Q, dimensionarDeAnalise: R
};
a.ConcViga = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
