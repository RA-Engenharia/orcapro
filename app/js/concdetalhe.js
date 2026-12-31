/*RA:ae260e90f2768381a0e451ca72346176:d85fe47c9bef8de4b54727eacac8b7aa*/
(function (a) {
"use strict";
function b(T, U) { if (a[T]) return a[T]; if (typeof require === "function") { try { return require(U); } catch (V) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e(T, U) { var V = c(); return V ? V.v(T, U) : U; }
function f(T) { return Array.isArray(T) ? T : []; }
function g(T, U) { if (T == null || T === "") return U; var V = Number(T); return isFinite(V) ? V : U; }
function h(T) { return Math.round(T * 100) / 100; }
function i(T, U) { return (Math.round(T * Math.pow(10, U)) / Math.pow(10, U)).toString().replace(".", ","); }
function j(T) { return Math.PI * (T / 10) * (T / 10) / 4; }
function k(T, U, V, W, X, Y, Z) { T.push({ id: U, nome: V, valor: W, unidade: X, formula: Y, item: Z }); return W; }
var l = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
function m(T) { return T && T.passoCm != null ? T.passoCm : e("detalheArredondaCm", 5); }
function n(T, U) { return U > 1 ? Math.ceil(T / U - 1e-9) * U : T; }
function o(T, U) { return U > 1 ? Math.round(T / U) * U : T; }
function p(T, U, V) {
if (!(U > 0) || !(T > 0)) return 0;
var W = V && V.contagem === "arredondar" || (V && V.contagem == null && !(e("detalheContagemCima", 1) > 0));
return Math.max(1, W ? Math.round(T / U) : Math.ceil(T / U - 1e-9));
}
function q(T) { return e("massaLinearCoef", 0.006165) * T * T; }
function r(T, U) { return U || (T <= e("acoCA60PhiMaxMm", 5) + 1e-9 ? "CA-60" : "CA-50"); }
function s(T, U) {
if (U === 90) return Math.max(e("estriboGancho90Phi", 10) * T / 10, e("estriboGancho90MinCm", 7));
return Math.max(e("estriboGanchoPhi", 5) * T / 10, e("estriboGanchoMinCm", 5));
}
function t(T, U) {
var V = U === "CA-60" || U === "CA60" ? e("pinoEstriboPhiCA60", 3) : (T <= 10 ? e("pinoEstriboPhiCA50Ate10", 3) : (T < 20 ? e("pinoEstriboPhiCA50De10a20", 5) : e("pinoEstriboPhiCA50Mais20", 8)));
return V * T;
}
function u(T, U, V) {
var W = U === 45 ? e("ganchoTracao45Phi", 4) : (U === 180 ? e("ganchoTracaoSemicircularPhi", 2) : e("ganchoTracao90Phi", 8));
return n(W * T / 10, m(V));
}
function v(T, U, V, W, X) { return 2 * ((T - 2 * V) + (U - 2 * V)) + 2 * s(W, X || 135); }
function w(T, U, V, W) { return (T - 2 * U) + 2 * s(V, W || e("grampoGanchoAnguloMin", 135)); }
function x(T, U, V) { var W = d(); return W ? W.material(T, U, V || {}) : { ok: false, motivo: "ConcViga ausente" }; }
function y(T) {
var U = e("traspasseAlfa0tPct", [20, 25, 33, 50]), V = e("traspasseAlfa0tValores", [1.2, 1.4, 1.6, 1.8, 2.0]), W;
for (W = 0; W < U.length; W++) if (T <= U[W] + 1e-9) return V[W];
return V[V.length - 1];
}
function z(T, U, V, W) {
W = W || {};
var X = W.phiOutroMm ? Math.min(T, W.phiOutroMm) : T, Y = W.phiOutroMm ? Math.max(T, W.phiOutroMm) : T; T = X;
var Z = d(), _ = [], $ = Z.ancoragemNecessaria(T, U, W.AsCalc != null ? W.AsCalc : 1, W.AsEf != null ? W.AsEf : 1, { aderencia: W.aderencia || "boa", gancho: false });
var aa = y(V), ba = [], ca = true;
var da = Math.max(e("traspasseMinFracaoLb", 0.3) * aa * $.lb, e("traspasseMinPhi", 15) * T / 10, e("traspasseMinMm", 200) / 10);
var ea = Math.max(aa * $.lbNec, da);
if (Y > e("traspasseBitolaMaxMm", 32)) { ca = false; ba.push("φ " + i(Y, 1) + " mm > 32 mm: emenda por traspasse não permitida (9.5.2); use luva ou solda."); }
var fa = g(W.distLivreCm, 0), ga = e("traspasseDistLivrePhi", 4) * T / 10;
if (fa > ga + 1e-9) { ea += fa; k(_, "tr.dl", "Distância livre acrescida", fa, "cm", "distância livre > 4φ: soma-se ao ℓ0t", "NBR 6118 9.5.2.2.2"); }
var ha = W.camadas > 1 ? e("traspasseProporcaoMaisCamadas", 0.5) : e("traspasseProporcaoUmaCamada", 1.0);
if (V / 100 > ha + 1e-9) ba.push("Proporção de barras emendadas na mesma seção (" + i(V, 0) + " %) acima da Tabela 9.3 (" + i(100 * ha, 0) + " %): justifique (9.5.2.1).");
k(_, "tr.a0t", "Coeficiente α0t", aa, "-", "Tabela 9.4, " + i(V, 0) + " % de barras emendadas na mesma seção", "NBR 6118 9.5.2.2.1");
k(_, "tr.min", "Traspasse mínimo", da, "cm", "ℓ0t,mín = max(0,3·α0t·ℓb; 15φ; 20 cm)", "NBR 6118 9.5.2.2.1");
k(_, "tr.l0t", "Comprimento de traspasse (tração)", ea, "cm", "ℓ0t = α0t·ℓb,nec ≥ ℓ0t,mín", "NBR 6118 9.5.2.2.1");
return { ok: ca, l0t: ea, l0tMin: da, alfa0t: aa, lb: $.lb, lbNec: $.lbNec, phiLimiar: Y, passos: _, avisos: ba, pendencia: W.phiOutroMm ? "9.5.2.1: 'menor diâmetro' só para o ℓ0; limiares pelo maior — conferir a p. 60 da 6118:2023 no exemplar licenciado" : null };
}
function A(T, U, V) {
V = V || {};
var W = V.phiOutroMm ? Math.max(T, V.phiOutroMm) : T; if (V.phiOutroMm) T = Math.min(T, V.phiOutroMm);
var X = d(), Y = [], Z = X.ancoragemNecessaria(T, U, V.AsCalc != null ? V.AsCalc : 1, V.AsEf != null ? V.AsEf : 1, { aderencia: V.aderencia || "boa", gancho: false }), _ = [], $ = true;
var aa = Math.max(e("traspasseCompMinFracaoLb", 0.6) * Z.lb, e("traspasseMinPhi", 15) * T / 10, e("traspasseMinMm", 200) / 10), ba = Math.max(Z.lbNec, aa);
if (W > e("traspasseBitolaMaxMm", 32)) { $ = false; _.push("φ " + i(W, 1) + " mm > 32 mm: emenda por traspasse não permitida (9.5.2)."); }
k(Y, "tc.min", "Traspasse mínimo (compressão)", aa, "cm", "ℓ0c,mín = max(0,6·ℓb; 15φ; 20 cm)", "NBR 6118 9.5.2.3");
k(Y, "tc.l0c", "Comprimento de traspasse (compressão)", ba, "cm", "ℓ0c = ℓb,nec ≥ ℓ0c,mín", "NBR 6118 9.5.2.3");
return { ok: $, l0c: ba, l0cMin: aa, lb: Z.lb, lbNec: Z.lbNec, passos: Y, avisos: _ };
}
function B(T, U, V, W, X, Y, Z) {
var _ = [], $ = T >= e("traspasseTransversalPhiLimiar", 16) || U / 100 >= e("traspasseTransversalProporcaoLimiar", 0.25) - 1e-9, aa = V * e("traspasseTransversalTerco", 1 / 3);
var ba = j(T), ca = j(W) * (Y || 2), da = Math.floor(aa / X + 1e-9) + 1;
if (!$) { k(_, "te.ex", "Armadura transversal da emenda", 0, "-", "φ < 16 mm e < 25 % emendadas: basta o 9.4.2.6", "NBR 6118 9.5.2.4.1"); return { exige: false, extras: 0, nTerco: da, passos: _ }; }
var ea = Math.ceil(ba / (2 * ca) - 1e-9), fa = Math.max(0, ea - da);
k(_, "te.Ast", "ΣAst exigida (uma barra emendada)", ba, "cm²", "ΣAst ≥ A_barra; ΣAst/2 em cada terço de ℓ0; estribos por terço: " + da + " (corrente), " + ea + " (necessário)", "NBR 6118 9.5.2.4.1" + (Z ? " e 9.5.2.4.2" : ""));
return { exige: true, extras: fa, nTerco: da, nPrecisa: ea, terco: aa, alemEstribo: Z ? e("traspasseTransversalCompPhiAlem", 4) * T / 10 : 0, passos: _ };
}
function C(T) {
var U = [], V = T.d, W = T.z || 0.9 * V, X = Math.max(g(T.MSd, 0), 0), Y = Math.abs(g(T.VSd, 0)), Z = g(T.NSd, 0);
var _ = (T.al / V) * Y + Z, $ = Math.max(X / W + _, _), aa = T.fyd;
k(U, "ap.F", "Força de tração a ancorar no apoio extremo", $, "kN", "Fsd = MSd/z + (aℓ/d)·VSd + NSd ≥ (aℓ/d)·VSd + NSd; MSd = " + i(h(X), 1) + " kN·cm, z = " + i(h(W), 1) + " cm, aℓ = " + i(h(T.al), 1) + " cm", "NBR 6118:2023/Em1:2026 18.3.2.4-b");
k(U, "ap.As", "Armadura a ancorar", $ / aa, "cm²", "As,anc = Fsd/fyd", "NBR 6118:2023/Em1:2026 18.3.2.4-b");
return { Fsd: $, piso: _, As: $ / aa, passos: U };
}
function D(T, U, V, W, X, Y) {
Y = Y || {};
var Z = [], _ = e("lbAlphaGancho", 0.7), $ = _ * V * T / (W - X / 10), aa = Math.max($ - U, 0), ba = j(X), ca = Math.ceil(aa / ba - 1e-9), da = ca + (ca % 2);
k(Z, "gr.corr", "Armadura corrigida a ancorar com gancho", $, "cm²", "As,corr = α·ℓb·As,anc/(ℓb,ef − φgr), α = " + _, "Bastos, Vigas, 19.11.1 (Eq. 45)");
k(Z, "gr.As", "Área do grampo", aa, "cm²", "As,gr = As,corr − As,ef", "Bastos, Vigas, 19.11.1 (Eq. 46)");
return { AsCorr: $, AsGrampo: aa, nRamos: da, nGrampos: da / 2, AsGrampoEf: da * ba, comprimentoCm: e("grampoAncoragemComprimentoPhi", 100) * X / 10, passos: Z };
}
function E(T, U, V, W, X, Y) {
var Z = [], _ = Math.max(0, 1 - g(V, 0) / U), $ = T * _ / W, aa = j(X) * (Y || 2), ba = Math.ceil($ / aa - 1e-9);
k(Z, "su.f", "Fator de redução da suspensão", _, "-", "1 − hsusp/hviga de apoio = 1 − " + i(h(g(V, 0)), 1) + "/" + i(h(U), 1), "NBR 6118:2023/Em1:2026 18.3.6");
k(Z, "su.As", "Armadura de suspensão", $, "cm²", "Asusp = Rd·fator/fyd", "NBR 6118:2023/Em1:2026 18.3.6");
return { fator: _, Asusp: $, nEstribos: ba, AsLateral: e("suspensaoFracaoLateral", 0.75) * $, AsInterseccao: e("suspensaoFracaoInterseccao", 0.25) * $, zonaLateralCm: e("suspensaoZonaFracaoH", 0.5) * U,
nLateral: Math.ceil(e("suspensaoFracaoLateral", 0.75) * ba - 1e-9), passos: Z };
}
function F(T, U, V) {
var W = Math.round(V), X = [], Y, Z = 0;
for (Y = 0; Y <= W; Y++) {
while (Z < T.length - 2 && T[Z + 1] < Y) Z++;
var _ = T[Z], $ = T[Math.min(Z + 1, T.length - 1)], aa = $ > _ ? Math.max(0, Math.min(1, (Y - _) / ($ - _))) : 0;
X.push(U[Z] + (U[Math.min(Z + 1, T.length - 1)] - U[Z]) * aa);
}
return X;
}
function G(T, U) {
var V = T.length - 1, W = [], X, Y, Z;
U = Math.round(U);
for (X = 0; X <= V; X++) { Z = -Infinity; for (Y = Math.max(0, X - U); Y <= Math.min(V, X + U); Y++) if (T[Y] > Z) Z = T[Y]; W.push(Z); }
return W;
}
function H(T, U, V, W) {
var X = -1, Y = -1, Z, _;
for (Z = 0; Z < T.length; Z++) {
_ = V ? T[Z] >= U - 1e-9 : T[Z] > U + 1e-9;
if (W) { if (_) { if (X < 0) X = 0; Y = Z; } else break; }
else if (_) { if (X < 0) X = Z; Y = Z; }
}
return X < 0 ? null : [X, Y];
}
function I(T, U, V, W, X, Y) {
var Z = -Infinity, _, $ = 0, aa = [], ba = 10 * W / 10, ca = T.length;
for (_ = 0; _ < ca; _++) if (T[_] > Z) Z = T[_];
if (Y) { Z = T[0]; for (_ = 0; _ < ca && (_ === 0 || T[_] <= T[_ - 1] + 1e-9); _++) Z = Math.max(Z, T[_]); }
U.forEach(function (da, ea) {
var fa = $ + da, ga = H(T, $ > 0 ? V($) : 0, false, Y), ha = H(T, Math.min(V(fa), Z * (1 - 1e-9)), true, Y), ia = { grupo: ea + 1, n: da, kAnt: $, kCum: fa, B: ga, A: ha };
if (!ga || !ha) ia.semNecessidade = true;
else { ia.ini = Math.min(ha[0] - X, ga[0] - ba); ia.fim = Math.max(ha[1] + X, ga[1] + ba); }
aa.push(ia); $ = fa;
});
return aa;
}
function J(T, U) {
var V = { id: "N" + (T.length + 1), elemento: U.elemento, tipo: U.tipo, nome: U.nome, phi: U.phi, aco: r(U.phi, U.aco), qtd: U.qtd, comprimentoCm: U.comprimentoCm, ganchos: U.ganchos || [], trecho: U.trecho || null, criterios: U.criterios || [], obs: U.obs || null };
if (U.dobras != null) V.dobras = U.dobras;
if (U.lado) V.lado = U.lado;
if (U.s != null) V.s = U.s;
if (U.dir) V.dir = U.dir;
if (U.borda) V.borda = U.borda;
if (U.zonas) V.zonas = U.zonas;
V.totalM = V.qtd * V.comprimentoCm / 100; V.kg = V.totalM * q(V.phi);
T.push(V); return V;
}
function K(T, U) {
U = U || {};
var V = U.perda != null ? U.perda : e("acoPerdaFracao", 0.10), W = [], X = {}, Y = 0, Z = {};
f(T).forEach(function ($) {
var aa = $.qtd * $.comprimentoCm / 100 * q($.phi);
W.push({ id: $.id, elemento: $.elemento, nome: $.nome, aco: $.aco, phi: $.phi, qtd: $.qtd, comprimentoCm: $.comprimentoCm, totalM: $.qtd * $.comprimentoCm / 100, kg: aa });
var ba = $.aco + "|" + $.phi, ca = X[ba] || (X[ba] = { aco: $.aco, phi: $.phi, massaLinear: q($.phi), comprimentoM: 0, kg: 0 });
ca.comprimentoM += $.qtd * $.comprimentoCm / 100; ca.kg += aa; Y += aa; Z[$.aco] = (Z[$.aco] || 0) + aa;
});
var _ = Object.keys(X).map(function ($) { var aa = X[$]; aa.kgComPerda = aa.kg * (1 + V); return aa; }).sort(function ($, aa) { return $.aco < aa.aco ? -1 : $.aco > aa.aco ? 1 : $.phi - aa.phi; });
return { linhas: W, resumo: _, totalKg: Y, perda: V, totalKgComPerda: Y * (1 + V), porAco: Z, rotulo: l, massa: "φ²·" + e("massaLinearCoef", 0.006165) + " kg/m (Tabela A-3 do Bastos, NBR 7480)" };
}
function L(T, U) {
U = U || {};
var V = d(), W = [], X = [], Y = [], Z = [], _ = [], $ = { id: T && T.id, ok: false, falhas: _, posicoes: X, avisos: Y, pendencias: Z, passos: W, rotulo: l };
if (!T || !T.ok || !T.entrada || !T.trechos) { $.motivo = "tramo sem resultado do dimensionamento (C2)"; return $; }
var aa = T.entrada, ba = x(aa.fck, aa.fyk, {}); if (!ba.ok) { $.motivo = ba.motivo; return $; }
var ca = U.elemento || ("viga " + (T.id || "")), da = aa.L, ea = aa.bw, fa = aa.h, ga = aa.cobrimento, ha = m(U), ia = T.trechos, ja = ia.positivo, ka = aa.mesa;
var la = ja && ja.d ? ja.d : (ia.negEsq && ia.negEsq.d) || (ia.negDir && ia.negDir.d) || (fa - ga - 2), ma = Math.min(ja && ja.d || la, ia.negEsq && ia.negEsq.d || la, ia.negDir && ia.negDir.d || la);
var na = T.cisalhamento && T.cisalhamento.meio && T.cisalhamento.meio.estribo ? Math.max(T.cisalhamento.esq.estribo.phi, T.cisalhamento.meio.estribo.phi, T.cisalhamento.dir.estribo.phi) : 6.3;
var oa = T.apoios || {}, pa = {}, qa = {};
["esq", "dir"].forEach(function (Ab) { var Bb = oa[Ab] || {}; pa[Ab] = Bb.larg != null ? Bb.larg : (Bb.disponivel != null ? Bb.disponivel + ga : (U.largurasCm && U.largurasCm[Ab] != null ? U.largurasCm[Ab] : null)); qa[Ab] = Bb.tipo || "extremo"; });
var ra = U.diag, sa = ra ? (ra.Mmax || ra.Mpos) : null, ta = !!(ra && f(ra.x).length >= 2 && f(sa).length === ra.x.length), ua = ta ? ra.x.map(function (Ab) { return Ab * 100; }) : null, va = null, wa = null;
if (ta) {
va = F(ua, sa.map(function (Ab) { return Ab * 100; }), da).map(function (Ab) { return Math.max(Ab, 0); });
wa = F(ua, (ra.Mmin ? ra.Mmin.map(function (Ab) { return -Ab * 100; }) : f(ra.Mneg).map(function (Ab) { return Ab * 100; })), da).map(function (Ab) { return Math.max(Ab, 0); });
}
var xa = oa.esq && oa.esq.decalagem ? oa.esq.decalagem.a : null, ya = oa.dir && oa.dir.decalagem ? oa.dir.decalagem.a : null;
var za = Math.max(xa != null ? xa : ma, ya != null ? ya : ma);
if (xa == null || ya == null) Z.push("Decalagem do apoio ausente no resultado do tramo: adotado aℓ = d = " + i(h(ma), 1) + " cm (máximo do 17.4.2.2, a favor da segurança) — conferir.");
if (U.aDecalagem != null) za = U.aDecalagem;
k(W, "dc.a", "Decalagem do diagrama", za, "cm", "a = maior dos dois apoios (17.4.2.2); sem o valor do apoio, aℓ = d", "NBR 6118 17.4.2.2");
var Aa = { esq: 0, dir: 0 }, Ba = { esq: 0, dir: 0 };
function Ca(Ab, Bb) {
var Cb = oa[Ab] || {}, Db = pa[Ab], Eb = null;
if (qa[Ab] === "intermediario") {
var Fb = Math.max(e("apoioInternoAlemEixoCm", 5), Db != null ? e("apoioIntermediarioLbPhi", 10) * Bb / 10 - Db / 2 : 0);
var Gb = U.riscoMomentoPositivo === true || !!(Cb.As && Cb.As.intermediario && Cb.As.AsB > 1e-9);
if (Gb) { var Hb = z(Bb, ba, 50, { aderencia: "boa", camadas: 1 }); Fb = Math.max(Fb, Hb.l0t / 2); Y.push("Apoio " + Ab + " intermediário com risco de momento positivo (vento, recalque): as barras devem ser CONTÍNUAS ou emendadas sobre o apoio (18.3.2.4.1 Em1) — ℓ0t = " + i(h(Hb.l0t), 1) + " cm com 50 % emendadas; o 10φ não vale — a barra passa " + i(h(Fb), 1) + " cm do eixo (metade do traspasse, emendando com a do tramo vizinho)."); }
return { ext: Fb, gancho: 0, risco: Gb, regra: Gb ? "apoio intermediário COM risco de momento positivo: barra emendada sobre o apoio (ℓ0t/2 de cada lado, 18.3.2.4.1 Em1 e 9.5.2)" : "apoio intermediário: ≥ 10φ da face e 5 cm além do eixo (só sem risco de momento positivo, 18.3.2.4.1 Em1)" };
}
var Ib = !!(Cb.exigeGancho || Cb.comGancho);
if (Db != null) Eb = Ib ? (U.ganchoPositivaCm != null ? U.ganchoPositivaCm : u(Bb, 90, U)) : 0;
return { ext: Db != null ? Db / 2 - ga : 10, gancho: Eb || 0, regra: "apoio extremo: reta até a face externa − cobrimento" + (Ib ? " e gancho a 90° (ponta ≥ 8φ)" : "") + "; ancoragem desde a face (18.3.2.4.1 Em1)" };
}
var Da = 0, Ea = [];
if (ja && ja.barras) {
var Fa = ja.barras, Ga = j(Fa.phi), Ha = Fa.phi, Ia = Math.max(2, (oa.esq && oa.esq.nBarras) || 0, (oa.dir && oa.dir.nBarras) || 0); Ia = Math.min(Ia, Fa.n); Da = Fa.n;
var Ja = { bw: ea, h: fa, d: ja.d, dl: ja.dl, bf: ka ? aa.bf : 0, hf: ka ? aa.hf : 0 }, Ka = T.trechos.positivo.barrasLinha ? T.trechos.positivo.barrasLinha.AsEf : 0;
function MRdP(Ab) { return V.resistente(Ja, Ab * Ga, Ka, ba).Mrd; }
var La = V.ancoragemBasica(Ha, ba, { aderencia: V.aderencia(fa, Fa.acg, false) }), Ma = La.lb;
["esq", "dir"].forEach(function (Ab) {
var Bb = oa[Ab]; if (!Bb || !Bb.As || qa[Ab] !== "extremo") return;
var Cb = ta ? Math.max(Ab === "esq" ? va[0] : va[va.length - 1], 0) : 0, Db = Ab === "esq" ? g(T.esforcos.Vesq, 0) : g(T.esforcos.Vdir, 0);
var Eb = C({ MSd: Cb, z: 0.9 * ja.d, al: Bb.decalagem ? Bb.decalagem.a : za, d: ja.d, VSd: Db, NSd: 0, fyd: ba.fyd }), Fb = Math.max(Eb.As, Bb.As.AsC || 0), Gb = Math.ceil(Fb / Ga - 1e-9);
W.push({ id: "apx." + Ab, nome: "Em1 18.3.2.4-b, apoio " + Ab, valor: Eb.As, unidade: "cm²", formula: Eb.passos[0].formula, item: "NBR 6118:2023/Em1:2026 18.3.2.4-b" });
if (Gb > Ia) { if (Gb <= Fa.n) { Ia = Gb; Y.push("Apoio " + Ab + ": Em1 18.3.2.4-b pede " + i(h(Fb), 2) + " cm² (MSd positivo no apoio): " + Gb + " barras levadas ao apoio."); } else { _.push({ nome: "Barras de baixo no apoio " + Ab + " (18.3.2.4-b, As necessária/As,ef)", valor: Fb / Fa.AsEf }); Y.push("Apoio " + Ab + ": Em1 18.3.2.4-b pede " + i(h(Fb), 2) + " cm² > As,ef do vão — NÃO ATENDE: prolongue mais barras."); } }
});
var Na = [Ia]; if (Fa.n > Ia) { var Oa = Fa.n - Ia, Pa = Math.max(0, (Fa.camadas[0] || 0) - Ia); if (Pa > 0 && Pa < Oa) { Na.push(Pa); Oa -= Pa; } if (Oa > 0) Na.push(Oa); }
var Qa = Ca("esq", Ha), Ra = Ca("dir", Ha); Aa.esq = Qa.ext; Aa.dir = Ra.ext; Ba.esq = Qa.gancho; Ba.dir = Ra.gancho;
var Sa = null;
if (ta && Na.length > 1) {
var Ta = G(va, za);
Sa = I(Ta, Na, MRdP, Ha, Ma);
$.cobertura = { positiva: Sa, decalagem: za, lb: Ma };
} else if (Na.length > 1) Y.push("Sem o diagrama de momentos: barras positivas corridas de apoio a apoio (sem corte).");
var Ua = da + Qa.ext + Ra.ext + Qa.gancho + Ra.gancho;
var Va = Na[0];
Na.forEach(function (Ab, Bb) {
if (Bb === 0) return;
var Cb = Sa && Sa[Bb], Db = !Cb || Cb.semNecessidade || (Cb.ini <= 0 && Cb.fim >= da);
if (Db) { Va += Ab; if (Cb && Cb.semNecessidade) Y.push("Barras do grupo " + (Bb + 1) + " não são necessárias pelo diagrama (As,mín): levadas corridas."); return; }
var Eb = Cb.ini < 0 ? -Qa.ext : Cb.ini, Fb = Cb.fim > da ? da + Ra.ext : Cb.fim, Gb = n(Fb - Eb + (Cb.ini < 0 ? Qa.gancho : 0) + (Cb.fim > da ? Ra.gancho : 0), ha);
J(X, { elemento: ca, tipo: "positiva-cortada", nome: "Positiva cortada (grupo " + (Bb + 1) + ")", phi: Ha, qtd: Ab, comprimentoCm: Gb, trecho: [Eb, Fb], ganchos: [],
criterios: ["lbAlphaGancho", "lb25Phi"], obs: "extremos = max(A ± ℓb; B ± 10φ) sobre o diagrama decalado de a = " + i(h(za), 1) + " cm (18.3.2.3.1, ℓb = " + i(h(Ma), 1) + " cm)" });
});
J(X, { elemento: ca, tipo: "positiva-corrida", nome: "Positiva até os apoios", phi: Ha, qtd: Va, comprimentoCm: n(Ua, ha), trecho: [-Qa.ext, da + Ra.ext],
ganchos: [Qa.gancho ? { lado: "esq", angulo: 90, pontaCm: Qa.gancho } : null, Ra.gancho ? { lado: "dir", angulo: 90, pontaCm: Ra.gancho } : null].filter(Boolean),
criterios: ["apoioExtremoForcaEm1", "ganchoTracao90Phi", "apoioInternoAlemEixoCm"], obs: Qa.regra + " | " + Ra.regra });
X.unshift(X.pop()); X.forEach(function (Ab, Bb) { Ab.id = "N" + (Bb + 1); });
}
var Wa = { esq: null, dir: null };
[["esq", ia.negEsq, 1], ["dir", ia.negDir, -1]].forEach(function (Ab) {
var Bb = Ab[0], Cb = Ab[1]; if (!Cb || !Cb.barras) return;
var Db = Cb.barras, Eb = Db.phi, Fb = j(Eb), Gb = { bw: ea, h: fa, d: Cb.d, dl: Cb.dl || 4, bf: 0, hf: 0 };
function Hb(Sb) { return V.resistente(Gb, Sb * Fb, 0, ba).Mrd; }
var Ib = V.ancoragemBasica(Eb, ba, { aderencia: V.aderencia(fa, fa - Db.acg, false) }), Jb = Ib.lb, Kb = pa[Bb], Lb = qa[Bb] === "intermediario";
var Mb = Db.camadas && Db.camadas.length > 1 ? Db.camadas.slice() : (Db.n > 3 ? [2, Db.n - 2] : [Db.n]);
var Nb = null;
if (ta) {
var Ob = wa.slice();
if (Bb === "dir") Ob.reverse();
Ob = G(Ob, za);
Nb = I(Ob, Mb, Hb, Eb, Jb, true);
($.cobertura = $.cobertura || {})["negativa-" + Bb] = Nb;
} else Y.push("Sem o diagrama de momentos: barras negativas do apoio " + Bb + " levadas ao meio do vão (L/2).");
var Pb = Lb ? 0 : (Kb != null ? Kb / 2 - ga : 10), Qb = Lb ? 0 : Math.min(e("ganchoNegativaExtremoPhi", 35) * Eb / 10, fa - 2 * ga);
if (!Lb && Kb != null) {
var Rb = { valor: V.ancoragemTopoExtremo(Cb, fa, ba, Kb - ga).trecho };
k(W, "an." + Bb, "Ancoragem da negativa no apoio extremo " + Bb, Rb.valor, "cm", "max(ℓb,nec com gancho; r + 5,5φ; 6 cm) ≤ " + i(h(Kb - ga), 1) + " cm (largura − c, desde a face)", "NBR 6118:2023/Em1:2026 18.3.2.4-d e 18.3.2.4.1");
if (Rb.valor > Kb - ga + 1e-9) _.push({ nome: "Ancoragem no apoio " + Bb + ", barras de cima (necessária/disponível)", valor: Rb.valor / Math.max(1e-6, Kb - ga) });
if (Rb.valor > Kb - ga + 1e-9) Y.push("Apoio " + Bb + ": a negativa precisa de " + i(h(Rb.valor), 1) + " cm desde a face e o apoio só tem " + i(h(Kb - ga), 1) + " cm — NÃO ATENDE (18.3.2.4-d): alargue o apoio ou reduza φ.");
}
Mb.forEach(function (Sb, Tb) {
var Ub = Nb && Nb[Tb], Vb = Ub && !Ub.semNecessidade ? Math.max(Ub.fim, 0) : (Ub ? Math.max(Ub.fim || 0, 0) : da / 2);
if (Ub && Ub.semNecessidade) Vb = da / 2;
Vb = Math.min(Vb, da);
var Wb = n(Pb + Vb + Qb, ha);
J(X, { elemento: ca, tipo: Lb ? "negativa-meia-barra" : "negativa", lado: Bb, nome: "Negativa apoio " + Bb + (Mb.length > 1 ? " (grupo " + (Tb + 1) + ")" : ""), phi: Eb, qtd: Sb, comprimentoCm: Wb, trecho: Bb === "esq" ? [-Pb, Vb] : [da - Vb, da + Pb],
ganchos: Qb ? [{ lado: Bb, angulo: 90, pontaCm: Qb, pinoMm: e("pinoNegativaExtremoPhi", 15) * Eb }] : [], criterios: ["ganchoNegativaExtremoPhi", "pinoNegativaExtremoPhi", "lb25Phi"],
obs: (Lb ? "meia barra: continua no tramo vizinho (somar as duas metades no apoio intermediário); " : "") + "extremo = max(A + ℓb; B + 10φ) do diagrama negativo decalado (ℓb = " + i(h(Jb), 1) + " cm, má aderência)" });
X[X.length - 1].extInterna = Vb;
if (Tb === 0) Wa[Bb] = { ext: Vb, phi: Eb };
});
});
var Xa = (function () { var Ab = e("bitolasMm", []).filter(function (Bb) { return Bb >= Math.max(e("portaEstriboPhiMinMm", 6.3), na * e("amarracaoPhiMinFracaoEstribo", 1)) - 1e-9; }); return Ab.length ? Ab[0] : 8; })();
var Ya = e("transpasseConstrutivoCm", 40), Za = Wa.esq ? Wa.esq.ext : -Aa.esq, _a = Wa.dir ? da - Wa.dir.ext : da + Aa.dir, $a = _a - Za;
var ab = e("portaEstriboNumero", 2), bb = T.trechos.positivo && T.trechos.positivo.barrasLinha;
if (T.fixo && T.fixo.porta) { ab = T.fixo.porta.n; Xa = T.fixo.porta.phi; }
var cb = Wa.esq ? Ya : 0, db = Wa.dir ? Ya : 0;
if (!bb && $a > 0) J(X, { elemento: ca, tipo: "porta-estribo", nome: "Porta-estribo", phi: Xa, qtd: ab, comprimentoCm: n($a + cb + db, ha), trecho: [Za - cb, _a + db],
criterios: ["portaEstriboNumero", "transpasseConstrutivoCm", "amarracaoPhiMinFracaoEstribo"], obs: "ocupa o vão entre as negativas, com " + Ya + " cm de transpasse construtivo na ponta em que há negativa (Bastos, Figura 100); φ ≥ φ do estribo (18.3.3.2 Em1)" });
else if (bb) { var eb = T.trechos.positivo.barrasLinha; J(X, { elemento: ca, tipo: "armadura-comprimida", nome: "Armadura de compressão (A's) corrida", phi: eb.phi, qtd: eb.n, comprimentoCm: n(da + Aa.esq + Aa.dir, ha), trecho: [-Aa.esq, da + Aa.dir], criterios: ["amarracaoPhiMinFracaoEstribo"], obs: "A's da armadura dupla corrida de apoio a apoio (também amarra os cantos dos estribos)" }); }
k(W, "am.phi", "Barras de amarração dos cantos do estribo", Xa, "mm", "φ ≥ φ do estribo = " + i(na, 1) + " mm; cantos inferiores: barras positivas φ " + i(ja && ja.barras ? ja.barras.phi : 0, 1), "NBR 6118:2023/Em1:2026 18.3.3.2");
if (ja && ja.barras && ja.barras.phi + 1e-9 < na) Y.push("Barras positivas de canto com φ menor que o estribo: viola 18.3.3.2 (Em1).");
var fb = T.cisalhamento, gb = 0;
if (fb && fb.meio && fb.meio.estribo) {
var hb = da - (pa.esq != null ? pa.esq / 2 : 0) - (pa.dir != null ? pa.dir / 2 : 0), ib = pa.esq != null ? pa.esq / 2 : 0, jb = (fb.meio.estribo.aco === "CA60" || fb.meio.estribo.phi <= e("acoCA60PhiMaxMm", 5)) ? "CA-60" : "CA-50";
var kb = v(ea, fa, ga, na, 135), lb = fb.esq.estribo, mb = fb.meio.estribo, nb = fb.dir.estribo, ob = [];
var pb = fb.meio.Vc + mb.AswSEf / 100 * e("bracoZCoef", 0.9) * ma * fb.meio.fywd, qb = 0, rb = 0;
if (ta && f(ra.V).length === ra.x.length) {
var sb = F(ua, ra.V, da), tb;
for (tb = 0; tb <= da; tb++) { if (sb[tb] > pb + 1e-9) qb = tb; else break; }
for (tb = da; tb >= 0; tb--) { if (sb[tb] > pb + 1e-9) rb = da - tb; else break; }
qb = Math.max(0, n(qb - ib, 5)); rb = Math.max(0, n(rb - (pa.dir != null ? pa.dir / 2 : 0), 5));
if (qb + rb > hb) { qb = Math.min(qb, hb); rb = Math.max(0, hb - qb); }
$.zonasEstribo = { esq: qb, dir: rb, capacidadeMeioKN: pb };
}
var ub = T.fixo && T.fixo.estribo, vb = !!(ub && ub.sPontas && ub.sPontas < ub.s);
if (vb) { var wb = n(hb / 4, 5); qb = Math.min(Math.max(qb, wb), hb); rb = Math.min(Math.max(rb, wb), hb - qb); }
var xb = (ta && f(ra.V).length === ra.x.length) || vb;
if (!xb) Y.push("Sem o diagrama de V: estribo mais exigente (menor s) no vão inteiro.");
function pior(Ab, Bb) { return (Ab.AswSEf >= Bb.AswSEf) ? Ab : Bb; }
if (xb) {
ob = [{ nome: "extremo esq.", len: qb, e: lb }, { nome: "meio", len: hb - qb - rb, e: mb }, { nome: "extremo dir.", len: rb, e: nb }];
} else ob = [{ nome: "vão inteiro", len: hb, e: pior(pior(lb, mb), nb) }];
var yb = {}, zb = ib;
ob.forEach(function (Ab) {
var Bb = zb; zb += Math.max(Ab.len, 0);
if (!(Ab.len > 1e-9)) return;
var Cb = Ab.e, Db = p(Ab.len, Cb.s, U), Eb = Cb.phi + "|" + Cb.s;
yb[Eb] = yb[Eb] || { phi: Cb.phi, s: Cb.s, n: 0, partes: [], zonas: [] };
yb[Eb].n += Db; yb[Eb].partes.push(Ab.nome + " " + i(h(Ab.len), 0) + " cm");
yb[Eb].zonas.push({ nome: Ab.nome, x0: Bb, len: Ab.len, n: Db });
});
Object.keys(yb).forEach(function (Ab) {
var Bb = yb[Ab], Cb = v(ea, fa, ga, Bb.phi, 135);
J(X, { elemento: ca, tipo: "estribo", nome: "Estribo φ " + i(Bb.phi, 1) + " c/" + i(Bb.s, 1), phi: Bb.phi, aco: r(Bb.phi, jb), qtd: Bb.n, comprimentoCm: Cb, s: Bb.s, zonas: Bb.zonas, ganchos: [{ angulo: 135, pontaCm: s(Bb.phi, 135), pinoMm: t(Bb.phi, r(Bb.phi, jb)) }, { angulo: 135, pontaCm: s(Bb.phi, 135) }],
criterios: ["estriboGanchoPhi", "estriboGanchoMinCm", "pinoEstriboPhiCA50Ate10"], obs: "C = 2·((bw−2c)+(h−2c)) + 2·ponta de 135°; zonas: " + Bb.partes.join(", ") + "; contagem " + (U.contagem === "arredondar" ? "arredondada (livro)" : "⌈trecho/s⌉") });
gb += Bb.n;
});
void kb;
} else Z.push("Estribos: sem o resultado do cisalhamento no tramo.");
if (T.pele && T.pele.necessaria && T.pele.phi) {
J(X, { elemento: ca, tipo: "pele", nome: "Armadura de pele", phi: T.pele.phi, qtd: 2 * T.pele.nPorFace, comprimentoCm: n(da + Aa.esq + Aa.dir, ha), trecho: [-Aa.esq, da + Aa.dir],
criterios: ["peleAlturaMinCm", "peleTaxaPorFace", "peleEspMaxCm"], obs: T.pele.nPorFace + " barras por face, s ≤ " + i(h(T.pele.s), 1) + " cm (17.3.5.2.3 e 18.3.5); corrida de apoio a apoio" });
}
f(U.suspensoes).forEach(function (Ab) {
var Bb = E(Ab.RdKN, Ab.hApoioCm, Ab.hSuspCm, ba.fyd, na, 2), Cb = v(ea, fa, ga, na, 135);
Bb.passos.forEach(function (Db) { W.push(Db); });
J(X, { elemento: ca, tipo: "suspensao", nome: "Estribos de suspensão" + (Ab.id ? " (" + Ab.id + ")" : ""), phi: na, aco: r(na), qtd: Bb.nEstribos, comprimentoCm: Cb, criterios: ["suspensaoReducao", "suspensaoFracaoLateral", "suspensaoFracaoInterseccao"],
obs: "Asusp = " + i(h(Bb.Asusp), 2) + " cm²; ≥ 75 % nas faixas de " + i(h(Bb.zonaLateralCm), 1) + " cm de cada lado da viga apoiada e ≤ 25 % na interseção (Fig. 18.4 Em1)" });
$.suspensoes = ($.suspensoes || []).concat([{ id: Ab.id, Asusp: Bb.Asusp, nEstribos: Bb.nEstribos, fator: Bb.fator }]);
});
$.ok = true; $.entrada = { L: da, bw: ea, h: fa, cob: ga, a: za, ext: Aa, gancho: Ba, phiEstribo: na, nBarrasPositivas: Da, nEstribos: gb };
$.tabela = K(X, U);
Z.push("Cada barra do modelo é detalhada como um tramo; a fusão das meias-barras dos apoios intermediários é feita em ConcDetalhe.detalharViga.");
return $;
}
function M(T, U, V) {
V = V || {};
var W = f(T).map(function (_, $) { var aa = {}; Object.keys(V).forEach(function (ba) { aa[ba] = V[ba]; }); aa.diag = f(U)[$]; aa.elemento = (V.elemento || "viga") + " tramo " + ($ + 1); return L(_, aa); });
var X = [];
W.forEach(function (_, $) {
if ($ === 0 || !_.ok || !W[$ - 1].ok) return;
var aa = W[$ - 1].posicoes.filter(function (ca) { return ca.tipo === "negativa-meia-barra" && ca.lado === "dir"; }), ba = _.posicoes.filter(function (ca) { return ca.tipo === "negativa-meia-barra" && ca.lado === "esq"; });
aa.sort(function (ca, da) { return da.extInterna - ca.extInterna; }); ba.sort(function (ca, da) { return da.extInterna - ca.extInterna; });
ba.forEach(function (ca, da) {
var ea = aa[da]; if (!ea) return;
var fa = Math.min(ea.qtd, ca.qtd), ga = n(ea.extInterna + ca.extInterna, m(V));
X.push({ apoio: "P" + ($ + 1), phi: ea.phi, qtd: fa, comprimentoCm: ga, partes: [ea.id, ca.id], aco: ea.aco });
ea.qtd -= fa; ca.qtd -= fa;
});
});
var Y = [], Z = 0;
W.forEach(function (_) { _.posicoes.forEach(function ($) { if ($.qtd > 0) { $.totalM = $.qtd * $.comprimentoCm / 100; $.kg = $.totalM * q($.phi); Y.push($); } }); });
X.forEach(function (_) { Y.push({ id: "N", elemento: "viga apoio " + _.apoio, tipo: "negativa-intermediaria", nome: "Negativa no apoio intermediário " + _.apoio, phi: _.phi, aco: _.aco, qtd: _.qtd, comprimentoCm: _.comprimentoCm, totalM: _.qtd * _.comprimentoCm / 100, kg: _.qtd * _.comprimentoCm / 100 * q(_.phi), ganchos: [], criterios: ["lb25Phi"], obs: "soma das duas meias-barras (Bastos, Figuras 99 e 103)" }); });
Y.forEach(function (_) { Z++; _.id = "N" + Z; });
return { ok: W.every(function (_) { return _.ok; }), tramos: W, posicoes: Y, fundidas: X, tabela: K(Y, V), rotulo: l };
}
function N(T, U, V) {
V = V || {};
var W = d(), X = [], Y = [], Z = [], _ = [], $ = { id: T && T.id, ok: false, posicoes: Y, avisos: Z, pendencias: _, passos: X, rotulo: l };
if (!T || !T.ok || !T.entrada) { $.motivo = "laje sem resultado do dimensionamento (C3)"; return $; }
U = U || {}; var aa = T.entrada, ba = aa.h, ca = aa.cobrimentoPos, da = aa.cobrimentoNeg, ea = m(V), fa = x(U.fck != null ? U.fck : aa.fck, U.fyk, {}); if (!fa.ok) { $.motivo = fa.motivo; return $; }
var ga = V.elemento || ("laje " + (T.marca || T.id || "")), ha = U.lxCm != null ? U.lxCm : aa.lx * 100, ia = U.lyCm != null ? U.lyCm : aa.ly * 100, ja = g(U.bwCm, 15), ka = U.bordas || {};
function la(qa) { var ra = ka[qa] || {}; return { tipo: ra.tipo || "interna", bw: g(ra.bwCm, ja), vizLx: ra.vizLxM, vizH: ra.vizHCm, cota: ra.cotaCm, cedida: !!ra.cedida }; }
function ma(qa) { return qa.tipo === "periferia" ? Math.max(qa.bw / 2 - ca, e("lajeArmPositivaAlemEixoApoioCm", 4)) : Math.max(e("lajePositivaAlemEixoInternaCm", 5), e("lajeArmPositivaAlemEixoApoioCm", 4)); }
function na(qa, ra) {
var sa = W.ancoragemBasica(qa, fa, { aderencia: W.aderencia(ba, ba - da, false) });
return { lb: sa.lb, lbGancho: (ra ? e("lbAlphaGancho", 0.7) : 1) * sa.lb };
}
var oa = Math.max(ba - e("lajeGanchoSubtraiCobrimentos", 2) / 2 * (ca + da), 0);
f(T.armaduras).forEach(function (qa) {
if (!qa.ok || !qa.barras) return;
var ra = qa.barras.phi, sa = qa.barras.s, ta = qa.id, ua = ta.indexOf("y") >= 0 ? "y" : "x", va = ta.charAt(0);
if (qa.anticolapso) {
var wa = la("x1"), xa = na(ra, false), ya = aa.lx * 100 + wa.bw / 2 + xa.lb - ca;
var za = p(ia - ja, sa, V);
J(Y, { elemento: ga, tipo: "anticolapso", nome: "Armadura inferior anticolapso do balanço (Em1 20.6)", phi: ra, qtd: za, comprimentoCm: n(ya, ea), s: sa, dir: "x", criterios: ["lajeBalancoAnticolapso", "lajeBalancoAnticolapsoGammaG"],
obs: "ponta do balanço − c + ℓb,nec reto dentro da estrutura principal (ℓb = " + i(h(xa.lb), 1) + " cm); dimensionada com γg = 1,4 (decisão do produto)" });
return;
}
if (va === "A" && ta.charAt(1) === "+") {
var Aa = la(ua + "1"), Ba = la(ua + "2"), Ca = ua === "x" ? ha : ia, Da = ua === "x" ? ia : ha, Ea = la(ua === "x" ? "y1" : "x1"), Fa = la(ua === "x" ? "y2" : "x2");
var Ga = Ca + ma(Aa) + ma(Ba), Ha = Da - Ea.bw / 2 - Fa.bw / 2;
var Ia = p(Ha, sa, V), Ja = ta.indexOf("y") >= 0 && !!(T.classificacao && T.classificacao.tipo === "uma-direcao");
J(Y, { elemento: ga, tipo: Ja ? "distribuicao" : "positiva", nome: (Ja ? "Distribuição (secundária) dir. " : "Positiva dir. ") + ua, phi: ra, qtd: Ia, comprimentoCm: n(Ga, ea), s: sa, dir: ua, trecho: [-ma(Aa), Ca + ma(Ba)],
criterios: ["lajeArmPositivaAlemEixoApoioCm", "lajePositivaAlemEixoInternaCm"], obs: "vão " + i(h(Ca), 0) + " cm + além do eixo (≥ 4 cm, 20.1; adotado 5 cm interna / face − c na periferia); " + Ia + " barras = ⌈" + i(h(Ha), 0) + "/" + i(sa, 1) + "⌉ (cota face a face; 1ª barra a s/2 = " + i(sa / 2, 1) + " cm da face)" });
return;
}
if (T.balanco && ta === "A-x") {
var Ka = na(ra, false), La = la("x1"), Ma = aa.lx * 100, Na = La.vizLx != null ? La.vizLx * 100 : null, Oa = Math.max(e("lajeBalancoNegativaDentroVizinhaFracao", 1.0) * Ma, Na != null ? e("lajeNegativaFracaoVao", 0.25) * Na : 0) + Ka.lb, Pa = (Ma - da) + La.bw + Oa + oa;
if (Na == null) _.push("Balanço: sem o ℓx da laje vizinha — a penetração usou só ℓbal + ℓb (falta o 0,25·ℓx,viz).");
J(Y, { elemento: ga, tipo: "negativa-balanco", nome: "Negativa do balanço", phi: ra, qtd: p(ia - ja, sa, V), comprimentoCm: n(Pa, ea), s: sa, borda: "x1", ganchos: [{ angulo: 90, pontaCm: oa }], criterios: ["lajeBalancoNegativaDentroVizinhaFracao", "lajeGanchoSubtraiCobrimentos"],
obs: "da ponta do balanço (− c) até " + i(h(Oa), 0) + " cm dentro da laje vizinha = max(ℓbal; 0,25·ℓx,viz) + ℓb,nec (decisão do produto, sem fonte de norma) + gancho h − 2c na ponta" });
return;
}
if (T.balanco && ta === "A-y") {
J(Y, { elemento: ga, tipo: "distribuicao", nome: "Distribuição do balanço", phi: ra, qtd: p(aa.lx * 100, sa, V), comprimentoCm: n(ia + 2 * e("lajeDistribuicaoAlemEixoCm", 5), ea), s: sa, dir: "y", criterios: ["lajeDistribuicaoAlemEixoCm"], obs: "perpendicular à negativa principal, ao longo do apoio" });
return;
}
if (va === "A" && ta.charAt(1) === "-") {
var Qa = ta.slice(2);
if (/^[xy]$/.test(Qa)) { var Ra = ["x1", "x2", "y1", "y2"].filter(function (hb) { return hb.charAt(0) === Qa && ka[hb] && ka[hb].tipo === "interna"; }); if (Ra.length === 1) Qa = Ra[0]; }
var Sa = la(Qa), Ta = Qa.charAt(0) === "x", Ua = Ta ? ia : ha, Va = Sa.cota != null ? Sa.cota : Ua - ja;
if (!qa.construtiva && ka[Qa] && ka[Qa].cedida && f(ka[Qa].trechos).every(function (hb) { return !hb.vizId || hb.cedida; })) { Z.push("Negativa da borda " + Qa + ": a barra da borda comum é detalhada na laje vizinha " + (ka[Qa].vizId || "") + " (a de maior armadura), sem contar duas vezes."); return; }
if (qa.construtiva) {
var Wa = (qa.extensao != null ? qa.extensao : 0.15 * aa.lx) * 100, Xa = Wa + Sa.bw - da + oa;
J(Y, { elemento: ga, tipo: "negativa-borda", nome: "Negativa de borda sem continuidade (" + Qa + ")", phi: ra, qtd: p(qa.cotaCm != null ? qa.cotaCm : Va, sa, V), comprimentoCm: n(Xa, ea), s: sa, borda: Qa, criterios: ["lajeBordaNegativaExtensaoFracaoVaoMenor"],
obs: "0,15·ℓx a partir da face + a largura da viga − c + gancho h − 2c (19.3.3.2); quantidade ⌈cota/s⌉, 1ª barra a s/2 da face" });
if (qa.cotaCm != null) { Y[Y.length - 1].iniBordaCm = g(qa.iniCm, 0); Y[Y.length - 1].trechosBorda = [{ vizId: null, cotaCm: qa.cotaCm }]; }
return;
}
var Ya = f(ka[Qa] && ka[Qa].trechos).filter(function (hb) { return !!hb.vizId; });
if (Ya.length && Ya.length === f(ka[Qa].trechos).length && !qa.construtiva) {
var Za = Ya.filter(function (hb) { return !hb.cedida; });
if (!Za.length) { Z.push("Negativa da borda " + Qa + ": todos os trechos são detalhados nas lajes vizinhas (a de maior armadura), sem contar duas vezes."); return; }
var _a = {}, $a = [];
Za.forEach(function (hb) { var ib = hb.vizLxM + "|" + hb.vizHCm; if (!_a[ib]) { _a[ib] = { vizLx: hb.vizLxM, vizH: hb.vizHCm, cota: 0, trechos: [] }; $a.push(ib); } _a[ib].cota += hb.cotaCm; _a[ib].trechos.push({ vizId: hb.vizId, cotaCm: hb.cotaCm }); });
var ab = $a.length > 1;
$a.forEach(function (hb, ib) {
var jb = _a[hb], kb = na(ra, true), lb = Math.max(aa.lx * 100, jb.vizLx != null ? jb.vizLx * 100 : aa.lx * 100);
var mb = e("lajeNegativaFracaoVao", 0.25) * lb + kb.lbGancho, nb = V.arredondaNegativa === "livro" ? o(mb, e("lajeNegativaArredondaLivroCm", 10)) : n(mb, ea), ob = jb.vizH != null ? Math.max(jb.vizH - e("lajeGanchoSubtraiCobrimentos", 2) * ca, 0) : oa;
var pb = 1.5 * nb + oa + ob, qb = 0; for (var rb = 0; rb < ib; rb++) qb += _a[$a[rb]].cota;
J(Y, { elemento: ga, tipo: "negativa", nome: "Negativa na borda " + Qa + " (arranjo 3)" + (ab ? ", trecho " + (ib + 1) + " de " + $a.length : ""), phi: ra, qtd: p(jb.cota, sa, V), comprimentoCm: pb, s: sa, borda: Qa, ganchos: [{ angulo: 90, pontaCm: oa }, { angulo: 90, pontaCm: ob }], criterios: ["lajeNegativaFracaoVao", "lajeGanchoSubtraiCobrimentos", "lbAlphaGancho"],
obs: "C = 1,5·(0,25·ℓx + ℓb,gancho) + ganchos (h − 2c), ℓx = " + i(h(lb), 0) + " cm, ℓb,gancho = " + i(h(kb.lbGancho), 1) + " cm (critério da NB-1/78 pelo Bastos — decisão do produto); borda com mais de um vizinho: trecho de " + i(h(jb.cota), 0) + " cm (" + jb.trechos.map(function (sb) { return sb.vizId; }).join(", ") + "), contado UMA vez; quantidade ⌈trecho/s⌉" });
Y[Y.length - 1].trechosBorda = jb.trechos; Y[Y.length - 1].iniBordaCm = qb; Y[Y.length - 1].grupo = ib; Y[Y.length - 1].ngrupos = $a.length;
});
return;
}
var bb = na(ra, true), cb = Math.max(aa.lx * 100, Sa.vizLx != null ? Sa.vizLx * 100 : aa.lx * 100);
var db = e("lajeNegativaFracaoVao", 0.25) * cb + bb.lbGancho, eb = V.arredondaNegativa === "livro" ? o(db, e("lajeNegativaArredondaLivroCm", 10)) : n(db, ea), fb = Sa.vizH != null ? Math.max(Sa.vizH - e("lajeGanchoSubtraiCobrimentos", 2) * ca, 0) : oa;
var gb = 1.5 * eb + oa + fb;
J(Y, { elemento: ga, tipo: "negativa", nome: "Negativa na borda " + Qa + " (arranjo 3)", phi: ra, qtd: p(Va, sa, V), comprimentoCm: gb, s: sa, borda: Qa, ganchos: [{ angulo: 90, pontaCm: oa }, { angulo: 90, pontaCm: fb }], criterios: ["lajeNegativaFracaoVao", "lajeGanchoSubtraiCobrimentos", "lbAlphaGancho"],
obs: "C = 1,5·(0,25·ℓx + ℓb,gancho) + ganchos (h − 2c), ℓx = " + i(h(cb), 0) + " cm, ℓb,gancho = " + i(h(bb.lbGancho), 1) + " cm (critério da NB-1/78 pelo Bastos — decisão do produto); quantidade ⌈cota/s⌉, 1ª barra a s/2 da face" });
}
});
if (T.balanco) _.push("Laje em balanço: o comprimento da negativa dentro da laje vizinha é max(ℓbal; 0,25·ℓx,viz) + ℓb — a 6118 não fixa; DECISÃO DO PRODUTO sem fonte, conferir (lajeBalancoNegativaDentroVizinhaFracao).");
if (T.estribos && T.estribos.phi != null) {
var pa = T.estribos.phi <= e("lajeEstriboPhiMaxFracaoH", 0.05) * ba * 10 + 1e-9;
k(X, "ls.phi", "Diâmetro do estribo de laje", T.estribos.phi, "mm", "φ ≤ h/20 = " + i(h(ba * 10 / 20), 2) + " mm" + (pa ? "" : " — NÃO ATENDE"), "NBR 6118:2023/Em1:2026 20.4");
if (!pa) Z.push("Estribo de laje φ " + i(T.estribos.phi, 1) + " mm > h/20 (20.4 Em1): NÃO ATENDE.");
}
_.push("Armadura de canto para momentos volventes (Figura 25 do Bastos): NÃO detalhada (pendência da C3).");
$.ok = true; $.entrada = aa; $.tabela = K(Y, V);
return $;
}
function O(T, U, V) {
V = V || {};
var W = d(), X = [], Y = [], Z = [], _ = [], $ = { id: T && T.id, ok: false, posicoes: Y, avisos: Z, pendencias: _, passos: X, rotulo: l };
if (!T || !T.ok || !T.armadura || !T.secao) { $.motivo = "pilar sem resultado do dimensionamento (C4)"; return $; }
U = U || {}; var aa = x(U.fck != null ? U.fck : 25, U.fyk, {}); if (!aa.ok) { $.motivo = aa.motivo; return $; }
var ba = V.elemento || ("pilar " + (T.marca || T.id || "")), ca = T.armadura, da = T.estribos, ea = T.secao.hx, fa = T.secao.hy, ga = U.LCm, ha = m(V), ia = U.cobCm != null ? U.cobCm : W.cobrimento(g(U.caa, 2), aa.fck, false);
if (!(ga > 0)) { $.motivo = "falta a altura do lance (LCm)"; return $; }
var ja = ca.phi, ka = A(ja, aa, { AsCalc: Math.min(ca.AsCalc, ca.AsEf), AsEf: ca.AsEf, aderencia: "boa" }), la = n(ka.l0c, ha);
ka.passos.forEach(function (Ha) { X.push(Ha); }); ka.avisos.forEach(function (Ha) { Z.push(Ha); });
var ma = !!U.ultimoLance, na = ga + (ma ? 0 : la);
if (ma) {
var oa = g(U.hVigaTopoCm, 0), pa = oa - ia, qa = ka.lbNec;
if (oa > 0) { na = ga + Math.max(pa, 0); if (qa > pa + 1e-9) Z.push("Último lance: ℓb,nec = " + i(h(qa), 1) + " cm não cabe na viga de cobertura (" + i(h(pa), 1) + " cm) sem gancho; barra comprimida é ancorada SEM gancho (9.4.2.1): aumente a viga ou use mais barras."); }
else { na = ga + qa; _.push("Último lance sem a altura da viga de cobertura: adotado ℓb,nec reto acima do piso (" + i(h(qa), 1) + " cm)."); }
} else _.push("Espera para o lance de cima: ℓ0c = " + i(la, 0) + " cm (9.5.2.3), todas as barras emendadas na mesma seção (permitido para armadura comprimida, Tabela 9.3).");
J(Y, { elemento: ba, tipo: "longitudinal", nome: "Longitudinal do lance" + (ma ? " (último)" : " + espera"), phi: ja, qtd: ca.n, comprimentoCm: n(na, ha), criterios: ["traspasseCompMinFracaoLb", "traspasseMinPhi", "traspasseMinMm", "barraComprimidaSemGancho", "traspasseBitolaMaxMm"],
obs: "lance " + i(ga, 0) + " cm" + (ma ? "" : " + ℓ0c " + i(la, 0) + " cm") + "; ℓb = " + i(h(ka.lb), 1) + " cm (boa aderência, vertical)" });
var ra = ea * fa, sa = 2 * ca.AsEf / ra;
k(X, "pe.taxa", "Taxa na região de emenda (todas as barras emendadas)", sa, "-", "2·As,ef/Ac ≤ 2·" + i(100 * e("pilarAsMaxTaxa", 0.04), 0) + " %", "NBR 6118 17.3.5.3.2 (8 % incluindo a sobreposição)");
if (!ma && sa > 2 * e("pilarAsMaxTaxa", 0.04) + 1e-9) Z.push("Taxa de armadura na emenda " + i(h(100 * sa), 2) + " % acima de 8 %: escalone as emendas.");
if (da) {
var ta = da.phiT, ua = da.s, va = r(ta), wa = v(ea, fa, ia, ta, 135), xa = p(ga, ua, V);
var ya = B(ja, 100, la, ta, ua, 2, true), za = !U.primeiroLance, Aa = za ? 2 : 0, Ba = za ? 2 * ya.extras + Aa : 0;
ya.passos.forEach(function (Ha) { X.push(Ha); });
J(Y, { elemento: ba, tipo: "estribo", nome: "Estribo φ " + i(ta, 1) + " c/" + i(ua, 1), phi: ta, aco: va, qtd: xa + Ba, comprimentoCm: wa, s: ua, ganchos: [{ angulo: 135, pontaCm: s(ta, 135), pinoMm: t(ta, va) }, { angulo: 135, pontaCm: s(ta, 135) }],
criterios: ["pilarEstriboPhiMinMm", "pilarEstriboSmaxMm", "estriboGanchoPhi"], obs: "18.4.3: φt ≥ max(5 mm; φ/4), s ≤ min(20 cm; menor lado; 12φ); " + xa + " ao longo do lance (⌈L/s⌉, Bastos Fig. 81)" + (Ba ? " + " + Ba + " na emenda (9.5.2.4: " + (2 * ya.extras) + " nos terços, " + Aa + " a 4φ além das pontas)" : "") });
var Ca = f(da.semProtecao), Da = {}, Ea = {};
Ca.forEach(function (Ha) { var Ia = Math.abs(Ha.x) / (ea / 2), Ja = Math.abs(Ha.y) / (fa / 2); if (Ja >= Ia) Da[Math.round(Ha.x * 100)] = 1; else Ea[Math.round(Ha.y * 100)] = 1; });
var Fa = Object.keys(Da).length, Ga = Object.keys(Ea).length;
if (Fa + Ga !== da.grampos) Z.push("Grampos: " + (Fa + Ga) + " pelas posições, " + da.grampos + " no C4 — conferir.");
[[Fa, fa, "atravessa a dimensão de " + i(fa, 0) + " cm (barras das faces paralelas a x)"], [Ga, ea, "atravessa a dimensão de " + i(ea, 0) + " cm (barras das faces paralelas a y)"]].forEach(function (Ha) {
if (Ha[0] <= 0) return;
var Ia = w(Ha[1], ia, ta, e("grampoGanchoAnguloMin", 135));
J(Y, { elemento: ba, tipo: "grampo", nome: "Grampo (estribo suplementar) φ " + i(ta, 1), phi: ta, aco: va, qtd: Ha[0] * (xa + Ba), comprimentoCm: Ia, s: ua, dir: Ha[1] === fa ? "x" : "y", ganchos: [{ angulo: 135, pontaCm: s(ta, 135) }, { angulo: 135, pontaCm: s(ta, 135) }],
criterios: ["grampoGanchoAnguloMin", "pilarFlambagemDistPhiT"], obs: "18.2.4 + Fig. 18.2 (Em1): barra reta com ganchos de 135° a 180° envolvendo a longitudinal, mesmo φ e espaçamento do estribo; " + Ha[2] });
});
} else _.push("Estribos do pilar ausentes no resultado (C4): detalhamento transversal pendente.");
_.push("Arranque na fundação (térreo): C9 — o comprimento do lance térreo não inclui a espera da sapata/bloco.");
$.ok = true; $.entrada = { LCm: ga, l0c: la, lb: ka.lb, cobrimento: ia }; $.tabela = K(Y, V);
return $;
}
function P(T, U) {
var V = f(T.combinacoes).filter(function (X) { return X.tipo === "ELU"; }), W = null;
V.forEach(function (X) {
var Y = T.resultados[X.id], Z = Y && Y.esforcos[U] ? Y.esforcos[U].estacoes : null; if (!Z || !Z.length) return;
if (!W) W = { x: Z.map(function (_) { return _.x - Z[0].x; }), Mmax: Z.map(function () { return -Infinity; }), Mmin: Z.map(function () { return Infinity; }), V: Z.map(function () { return 0; }) };
Z.forEach(function (_, $) { W.Mmax[$] = Math.max(W.Mmax[$], _.Mz); W.Mmin[$] = Math.min(W.Mmin[$], _.Mz); W.V[$] = Math.max(W.V[$], Math.abs(_.Vy)); });
});
return W;
}
function Q(T, U) {
var V = T.modelo, W = f(U.ed), X = W.map(function (da) { return da.L; });
if (W.length !== 4) return null;
var Y = X[0] <= X[1] ? [0, 2] : [1, 3], Z = X[0] <= X[1] ? [1, 3] : [0, 2], _ = { x1: Z[0], x2: Z[1], y1: Y[0], y2: Y[1] }, $ = V.pecas.vigas, aa = {}, ba = [];
Object.keys(_).forEach(function (da) {
var ea = W[_[da]], fa = f(ea.apoios)[0], ga = fa && $[fa.viga] ? $[fa.viga].b * 100 : null, ha = null;
if (ga != null) ba.push(ga);
if (ea.tipo === "engastada") f(V.lajes).forEach(function (ja) {
if (ja === U || ha || Math.abs(ja.topo - U.topo) > 0.05) return;
f(ja.ed).forEach(function (ka) { if (ha) return; f(ka.apoios).forEach(function (la) { if (!ha && fa && la.viga === fa.viga && la.lado !== fa.lado && Math.min(la.sb, fa.sb) - Math.max(la.sa, fa.sa) > 0.05) ha = ja; }); });
});
aa[da] = { tipo: ea.tipo === "engastada" ? "interna" : "periferia", bwCm: ga, cotaCm: ea.L * 100, vizLxM: ha ? Math.min.apply(null, ha.ed.map(function (ja) { return ja.L; })) : null, vizHCm: ha ? ha.h * 100 : null, vizId: ha ? ha.id : null };
if (ea.tipo === "engastada") {
var ia = [];
f(ea.apoios).forEach(function (ja) {
var ka = false;
f(V.lajes).forEach(function (la) {
if (la === U || Math.abs(la.topo - U.topo) > 0.05) return;
f(la.ed).forEach(function (ma) { f(ma.apoios).forEach(function (na) {
var oa = Math.min(na.sb, ja.sb) - Math.max(na.sa, ja.sa);
if (na.viga === ja.viga && na.lado !== ja.lado && oa > 0.05) { ka = true; ia.push({ vizId: la.id, cotaCm: oa * 100, vizLxM: Math.min.apply(null, la.ed.map(function (pa) { return pa.L; })), vizHCm: la.h * 100, ini: Math.max(na.sa, ja.sa) - ja.sa }); }
}); });
});
if (!ka) ia.push({ vizId: null, cotaCm: (ja.sb - ja.sa) * 100, vizLxM: null, vizHCm: null, ini: 0 });
});
if (ia.length) aa[da].trechos = ia;
}
});
var ca = ba.length ? ba.reduce(function (da, ea) { return da + ea; }, 0) / ba.length : 15;
return { lxCm: Math.min(X[0], X[1]) * 100, lyCm: Math.max(X[0], X[1]) * 100, bwCm: ca, bordas: aa };
}
function R(T, U, V, W, X) {
X = X || {};
var Y = { ok: true, vigas: [], pilares: [], lajes: [], avisos: [], pendencias: [], rotulo: l }, Z = [], _ = 0;
f(U && U.vigas).forEach(function (ia) {
ia.tramos.forEach(function (ja) {
var ka = P(T, ja.id), la = T.modelo.pecas.vigas[(T.modelo.barras.filter(function (na) { return na.id === ja.id; })[0] || {}).peca] || {};
var ma = L(ja, { diag: ka, elemento: "viga " + (ia.marca || la.marca || ja.id), passoCm: X.passoCm, contagem: X.contagem, perda: X.perda });
if (!ma.ok) { _++; Y.avisos.push("Viga " + (ia.marca || ja.id) + ": sem detalhamento (" + ma.motivo + ")"); return; }
ma.avisos.forEach(function (na) { if (/NÃO ATENDE/.test(na)) Y.avisos.push("Viga " + (ia.marca || la.marca || ja.id) + ": " + na); });
Y.vigas.push(ma); ma.posicoes.forEach(function (na) { Z.push(na); });
});
});
var $ = {};
T.modelo.barras.forEach(function (ia) { if (ia.tipo === "pilar") $[ia.id] = ia.L; });
var aa = Math.max.apply(null, T.modelo.nos.map(function (ia) { return ia.y; })), ba = Math.min.apply(null, T.modelo.nos.map(function (ia) { return ia.y; }));
f(V && V.pilares).forEach(function (ia) {
if (!ia.ok) { Y.avisos.push("Pilar " + (ia.marca || ia.id) + ": sem detalhamento (sem resultado do C4)"); return; }
var ja = ia.lance && ia.lance.L != null ? ia.lance.L : $[ia.id], ka = ia.lance ? Math.abs(ia.lance.topo - aa) < 1e-6 : false;
var la = O(ia, { LCm: ja * 100, fck: T.modelo.fck || X.fck, caa: X.caa, ultimoLance: ka, primeiroLance: ia.lance && ba != null ? Math.abs(ia.lance.base - ba) < 1e-6 : false, hVigaTopoCm: X.hVigaTopoCm }, { passoCm: X.passoCm, contagem: X.contagem, perda: X.perda });
if (!la.ok) { Y.avisos.push("Pilar " + (ia.marca || ia.id) + ": " + la.motivo); return; }
Y.pilares.push(la); la.posicoes.forEach(function (ma) { Z.push(ma); });
});
var ca = {};
function da(ia, ja) { return ["x1", "x2", "y1", "y2"].filter(function (ka) { return ka.charAt(0) === ja && ia && ia.bordas && ia.bordas[ka] && ia.bordas[ka].tipo === "interna"; }); }
f(W).forEach(function (ia) { f(ia.res && ia.res.armaduras).forEach(function (ja) {
if (!ja.barras) return;
if (ja.borda) ca[(ia.res.id) + "." + ja.borda] = ja.barras.AsEf;
else if (/^A-[xy]$/.test(ja.id)) { var ka = da(ia.g, ja.id.charAt(2)); if (ka.length === 1) ca[ia.res.id + "." + ka[0]] = ja.barras.AsEf; }
}); });
f(W).forEach(function (ia) {
Object.keys(ia.g && ia.g.bordas || {}).forEach(function (ja) {
var ka = ia.g.bordas[ja]; if (!ka.vizId) return;
var la = ca[ia.res.id + "." + ja], ma = null;
f(W).forEach(function (na) { if (na.res.id === ka.vizId) Object.keys(na.g && na.g.bordas || {}).forEach(function (oa) { if (na.g.bordas[oa].vizId === ia.res.id && ca[na.res.id + "." + oa] != null) ma = ca[na.res.id + "." + oa]; }); });
if (la == null || ma == null) return;
ka.cedida = la < ma - 1e-9 || (Math.abs(la - ma) <= 1e-9 && String(ia.res.id) > String(ka.vizId));
});
});
f(W).forEach(function (ia) {
Object.keys(ia.g && ia.g.bordas || {}).forEach(function (ja) {
var ka = ia.g.bordas[ja], la = ca[ia.res.id + "." + ja];
f(ka.trechos).forEach(function (ma) {
if (!ma.vizId || la == null) return;
var na = null;
f(W).forEach(function (oa) { if (oa.res.id === ma.vizId) Object.keys(oa.g && oa.g.bordas || {}).forEach(function (pa) { f(oa.g.bordas[pa].trechos).forEach(function (qa) { if (qa.vizId === ia.res.id && ca[oa.res.id + "." + pa] != null) na = ca[oa.res.id + "." + pa]; }); }); });
if (na == null) return;
ma.cedida = la < na - 1e-9 || (Math.abs(la - na) <= 1e-9 && String(ia.res.id) > String(ma.vizId));
});
});
});
f(W).forEach(function (ia) {
var ja = N(ia.res, ia.g, { passoCm: X.passoCm, contagem: X.contagem, perda: X.perda });
if (!ja.ok) { Y.avisos.push("Laje " + ((ia.res && ia.res.marca) || (ia.res && ia.res.id)) + ": sem detalhamento (" + ja.motivo + ")"); return; }
Y.lajes.push(ja); ja.posicoes.forEach(function (ka) { Z.push(ka); });
});
Y.posicoes = Z; Y.tabela = K(Z, X);
var ea = 0, fa = [], ga = {};
Y.vigas.forEach(function (ia) { ea += ia.entrada.bw * ia.entrada.h * ia.entrada.L / 1e6; });
Y.pilares.forEach(function (ia) { var ja = f(V.pilares).filter(function (ka) { return ka.id === ia.id; })[0]; if (ja) ea += ja.secao.hx * ja.secao.hy * ia.entrada.LCm / 1e6; });
Y.lajes.forEach(function (ia) { ga[ia.id] = 1; ea += ia.entrada.lx * ia.entrada.ly * ia.entrada.h / 100; });
f(U && U.vigas).forEach(function (ia) { if (!Y.vigas.some(function (ja) { return ja.id === ia.tramos[0].id; })) fa.push("viga " + (ia.marca || ia.id) + " sem detalhamento"); });
f(V && V.pilares).forEach(function (ia) { if (!Y.pilares.some(function (ja) { return ja.id === ia.id; })) fa.push("pilar " + (ia.marca || ia.id) + (ia.atende === false ? " (reprovado no C4: sem armadura)" : " sem detalhamento")); });
f(T.modelo.lajes).forEach(function (ia) { if (!ga[ia.id]) fa.push("laje " + (ia.marca || ia.id) + (ia.tipo !== "macica" ? " (" + ia.tipo + ": fora do motor)" : " sem detalhamento")); });
fa.push("arranque na fundação / espera da sapata (C9)", "armadura de canto de laje (momentos volventes)", "escadas, reservatórios e peças fora do modelo estrutural");
Y.volumeDetalhadoM3 = ea; Y.faltou = fa; Y.taxaParcial = true;
Y.taxaKgM3 = null;
Y.taxaParcialKgM3 = ea > 0 ? Y.tabela.totalKg / ea : null; Y.taxaParcialKgM3ComPerda = ea > 0 ? Y.tabela.totalKgComPerda / ea : null;
Y.avisoTaxa = "TAXA PARCIAL (" + (Y.taxaParcialKgM3 != null ? i(h(Y.taxaParcialKgM3), 1) : "-") + " kg/m³ líquidos): volume só das peças detalhadas, bruto (sem descontar interseções); falta: " + fa.join("; ") + ". NÃO usar como taxa do orçamento.";
var ha = T.cargas && T.cargas.totais ? T.cargas.totais.PP : null; if (ha != null) Y.volumeConcretoModeloM3 = ha / e("pesoConcretoArmado", 25);
Y.avisos.push(Y.avisoTaxa);
Y.avisos.push("Cada barra de viga do modelo é um tramo com apoios nos extremos: nos apoios intermediários cada tramo leva a sua meia-barra e o gancho do extremo — a favor da segurança.");
return Y;
}
var S = {
massaLinear: q, acoDe: r, ganchoEstribo: s, pinoEstribo: t, ganchoTracao: u, comprimentoEstribo: v, comprimentoGrampo: w,
alfa0t: y, traspasseTracionada: z, traspasseComprimida: A, transversalEmenda: B, forcaApoioExtremo: C,
grampoAncoragem: D, suspensao: E, curva: F, decalar: G, cobrir: I, criarPos: J, tabelaAco: K,
detalharTramo: L, detalharViga: M, detalharLaje: N, detalharPilar: O, detalharDeAnalise: R, diagDeAnalise: P, gDeLajeModelo: Q, conta: p
};
a.ConcDetalhe = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
