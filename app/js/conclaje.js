/*RA:d9384431a5a258198e1bfdec8fe647f6:559335f067f6e031b3b1a5539e3bf8aa*/
(function (a) {
"use strict";
function b(U, V) { if (a[U]) return a[U]; if (typeof require === "function") { try { return require(V); } catch (W) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e(U, V) { var W = c(); return W ? W.v(U, V) : V; }
function f(U) { return Array.isArray(U) ? U : []; }
function g(U, V) { if (U == null || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function h(U) { return U * U; }
function i(U) { return Math.round(U * 100) / 100; }
function j(U, V) { return (Math.round(U * Math.pow(10, V)) / Math.pow(10, V)).toString().replace(".", ","); }
function k(U) { return Math.PI * h(U / 10) / 4; }
function l(U, V, W, X, Y, Z, _) { U.push({ id: V, nome: W, valor: X, unidade: Y, formula: Z, item: _ }); return X; }
var m = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
var n = "Bastos, Lajes de concreto armado (UNESP, 2023)";
function o(U, V) {
var W = Math.min(U, V), X = Math.max(U, V), Y = X / W, Z = e("lajeLambdaUmaDirecao", 2);
return { lx: W, ly: X, lambda: Y, trocou: U > V, tipo: Y > Z + 1e-9 ? "uma-direcao" : "duas-direcoes", limite: Z };
}
function p(U, V, W, X) {
var Y = e("lajeVaoEfetivoFracaoH", 0.3), Z = Math.min(V / 2, Y * X), _ = Math.min(W / 2, Y * X);
return { lef: U + Z + _, a1: Z, a2: _ };
}
function q(U, V) { return U >= e("lajeVinculacaoParcialFracao", 2 / 3) * V - 1e-12 ? "engastada" : "simples"; }
function r(U) { if (U == null) return "simples"; var V = typeof U === "string" ? U : U.tipo; V = String(V || "simples").toLowerCase(); return /engast/.test(V) ? "engastada" : (/livre/.test(V) ? "livre" : "simples"); }
var s = { "0,0": "1", "0,1": "2A", "1,0": "2B", "1,1": "3", "0,2": "4A", "2,0": "4B", "1,2": "5A", "2,1": "5B", "2,2": "6" };
function t(U) {
var V = f(U && U.x).map(r), W = f(U && U.y).map(r);
if (V.length !== 2 || W.length !== 2) return { ok: false, motivo: "informe as 4 bordas: bordas.x = [b1, b2] e bordas.y = [b1, b2]" };
if (V.concat(W).indexOf("livre") >= 0) return { ok: false, livre: true, motivo: "borda livre em laje de duas direções: tipos 7 a 10 de Bares (Tabelas A-11 e A-12) NÃO transcritos na C3 — pendência" };
var X = V.filter(function (Z) { return Z === "engastada"; }).length, Y = W.filter(function (Z) { return Z === "engastada"; }).length;
return { ok: true, tipo: s[X + "," + Y], nx: X, ny: Y, bx: V, by: W };
}
function u(U, V) {
var W = c(); if (!W) return null;
var X = Object.keys(W.criterios).filter(function (_) { return _.indexOf(U) === 0; });
for (var Y = 0; Y < X.length; Y++) { var Z = W.criterios[X[Y]].valor.tipos; if (Z && Z[V]) return { chave: X[Y], t: Z[V], c: W.criterios[X[Y]] }; }
return null;
}
function v(U, V, W, X) {
var Y = u(U, V); if (!Y) return null;
var Z = Y.t.linhas, _ = Y.t.cols, $ = { chave: Y.chave, linhaLambda: null, item: Y.c.item, pagina: Y.c.pagina }, aa, ba;
var ca = Math.max(1, W), da = Z.length - 1;
function ea(ja) { var ka = {}; for (ba = 0; ba < _.length; ba++) ka[_[ba]] = ja[ba + 1]; return ka; }
if (ca > 2 + 1e-9) { $.linhaLambda = ">2"; $.v = ea(Z[da]); return $; }
for (aa = 0; aa < da - 1; aa++) if (ca <= Z[aa + 1][0] + 1e-12) break;
if (aa > da - 2) aa = da - 2;
var fa = Z[aa], ga = Z[aa + 1], ha = (ca - fa[0]) / (ga[0] - fa[0]);
if (X === "linha-proxima") { var ia = ha >= 0.5 - 1e-9 ? ga : fa; $.linhaLambda = ia[0]; $.v = ea(ia); return $; }
$.v = {}; for (ba = 0; ba < _.length; ba++) $.v[_[ba]] = fa[ba + 1] + ha * (ga[ba + 1] - fa[ba + 1]);
$.linhaLambda = ca; return $;
}
function w(U) { return U === "linha-proxima" ? "linha mais próxima (como no livro)" : "interpolação linear entre linhas"; }
function x(U, V, W, X, Y) {
var Z = v("baresMomentos", U, W / V, Y); if (!Z) return { ok: false, motivo: "tipo de Bares sem tabela de momentos: " + U };
var _ = X * V * V / e("baresDivisorMomento", 100), $ = {};
Object.keys(Z.v).forEach(function (aa) { $[aa] = Z.v[aa] * _; });
return { ok: true, tipo: U, lambda: W / V, mu: Z.v, M: $, linhaLambda: Z.linhaLambda, item: Z.item, pagina: Z.pagina };
}
function y(U, V, W, X, Y) {
var Z = v("baresReacoes", U, W / V, Y); if (!Z) return { ok: false, motivo: "tipo de Bares sem tabela de reações: " + U };
var _ = X * V / e("baresDivisorReacao", 10), $ = {};
Object.keys(Z.v).forEach(function (aa) { $[aa] = Z.v[aa] * _; });
return { ok: true, nu: Z.v, V: $, linhaLambda: Z.linhaLambda, item: Z.item, pagina: Z.pagina };
}
function z(U, V, W, X) { var Y = v("baresFlecha", U, W / V, X); return Y ? { alfa: Y.v.a, linhaLambda: Y.linhaLambda, item: Y.item, pagina: Y.pagina } : null; }
function A(U, V) {
var W = r(U), X = r(V), Y = [W, X].filter(function (_) { return _ === "engastada"; }).length, Z = [W, X].filter(function (_) { return _ === "livre"; }).length;
if (Z === 2) return { ok: false, motivo: "duas bordas livres na direção do vão: sem apoio" };
if (Z === 1) return Y === 1 ? { ok: true, caso: "balanco", engastada: W === "engastada" ? 0 : 1 } : { ok: false, motivo: "uma borda livre e a outra apenas apoiada: mecanismo (a laje só funciona engastada: balanço)" };
return { ok: true, caso: Y === 0 ? "biapoiada" : (Y === 1 ? "apoiada-engastada" : "biengastada"), engastada: Y === 1 ? (W === "engastada" ? 0 : 1) : -1 };
}
function B(U, V, W, X) {
var Y = e("lajeUmaDirecaoCoefs", {})[U]; if (!Y) return null;
X = g(X, 0);
var Z = { caso: U, Mpos: Y.Mpos * V * W * W, Mneg: Y.Mneg * V * W * W, Vmaior: Y.Vmaior * V * W, Vmenor: Y.Vmenor * V * W, kFlecha: Y.flecha };
if (U === "balanco") { Z.Mneg += X * W; Z.Vmaior += X; }
return Z;
}
function C(U, V, W) {
var X = Math.max(U, V), Y = Math.min(U, V);
if (W === "equilibrar") return Math.max(e("lajeCompatFator", 0.8) * X, (X + Y) / 2);
return X;
}
function D(U) { var V = e("lajeCobrimentoCAAmm", [20, 25, 35, 45]); return V[Math.max(1, Math.min(4, Math.round(g(U, 2)))) - 1] / 10; }
function E(U) { return Math.max(1, e("lajeGammaNBalancoA", 1.95) - e("lajeGammaNBalancoB", 0.05) * U); }
function F(U) {
var V = { "cobertura": "lajeEspessuraMinCoberturaCm", "piso": "lajeEspessuraMinPisoCm", "balanco": "lajeEspessuraMinBalancoCm", "veiculo-ate-30kN": "lajeEspessuraMinVeiculoAte30kNCm", "veiculo-mais-30kN": "lajeEspessuraMinVeiculoMais30kNCm" };
return V[U || "piso"] ? e(V[U || "piso"], 8) : null;
}
function G(U, V, W, X, Y) {
Y = Y || {};
var Z = Math.min(U, e("lajeAlturaUtilLambdaEstrela", 0.7) * V), _ = (e("lajeAlturaUtilCoefBase", 2.5) - e("lajeAlturaUtilCoefPorBorda", 0.1) * W) * Z;
var $ = D(X), aa = g(Y.phiMm, 10) / 10, ba = Math.round(_ + aa / 2 + $), ca = F(Y.uso);
return { d: _, lStar: Z, hCalc: _ + aa / 2 + $, h: Math.max(ba, ca || 0), minimo: ca };
}
function H(U, V, W) {
W = W || {};
var X = e("lajeBitolasEscolha", [6.3, 8, 10, 12.5]), Y = e("lajePhiMaxFracaoH", 0.125) * V * 10;
var Z = W.secundaria ? e("lajeEspacamentoMaxSecundariaCm", 33) : Math.min(e("lajeEspacamentoMaxFracaoH", 2) * V, e("lajeEspacamentoMaxCm", 20));
var _ = e("lajeEspacamentoMinPraticoCm", 7), $ = e("lajeEspacamentoPassoCm", 0.5), aa, ba, ca, da;
for (aa = 0; aa < X.length; aa++) {
ba = X[aa]; if (ba > Y + 1e-9) continue;
ca = k(ba); da = Math.min(100 * ca / Math.max(U, 1e-9), Z); da = Math.floor(da / $ + 1e-9) * $;
if (da < _ - 1e-9) continue;
return { ok: true, phi: ba, s: da, AsEf: 100 * ca / da, smax: Z, texto: "φ " + j(ba, 1) + " c/" + j(da, 1) + " (" + j(i(100 * ca / da), 2) + " cm²/m)" };
}
return { ok: false, motivo: "As = " + j(i(U), 2) + " cm²/m não cabe com φ ≤ h/8 (" + j(Y, 1) + " mm) e s ≥ " + _ + " cm: aumente a espessura", smax: Z };
}
function I(U, V, W, X, Y, Z) {
Z = Z || {};
var _ = d(), $ = [], aa = { bw: 100, h: W, d: X, dl: Math.max(W - X, 1) }, ba = V > 0 ? _.flexao(aa, V, Y) : { ok: true, As: 0, passos: [] }, ca = U.id;
var da = { id: ca, nome: U.nome, ok: true, Md: V, d: X, h: W, avisos: [], passos: $ };
if (!ba.ok) { da.ok = false; da.motivo = ba.motivo; return da; }
if (ba.dupla) { da.ok = false; da.motivo = "x/d > 0,45: a laje exigiria armadura dupla — aumente a espessura (laje não leva armadura de compressão na C3)"; return da; }
ba.passos.forEach(function (qa) { $.push({ id: ca + "." + qa.id, nome: qa.nome, valor: qa.valor, unidade: qa.unidade, formula: qa.formula, item: qa.item }); });
var ea = _.asMin({ bw: 100, h: W, d: 0.8 * W, dl: 4 }, Y, { mesaComprimida: false }), fa = ea.rho;
l($, ca + ".rho", "Taxa mínima de armadura de flexão (seção retangular)", fa, "-", "ρmín = max(As,mín(Md,mín)/Ac; 0,15 %) — reproduz a Tabela 17.3", "NBR 6118 17.3.5.2.1 e Tabela 19.1");
var ga = Z.fator != null ? Z.fator : 1, ha = ga * fa * 100 * W;
l($, ca + ".fator", "Fator de ρmín desta armadura", ga, "-", Z.fatorTexto || "× ρmín", "NBR 6118 Tabela 19.1");
if (Z.secundaria) {
var ia = e("lajeSecundariaFracaoPrincipal", 0.2) * Z.secundaria.AsPrincipal, ja = e("lajeSecundariaMinCm2m", 0.9), ka = e("lajeSecundariaFracaoRhoMin", 0.5) * fa * 100 * W;
ha = Math.max(ia, ja, ka);
l($, ca + ".secund", "Armadura secundária mínima", ha, "cm²/m", "max(20 % de As principal = " + j(i(ia), 2) + "; 0,9; 0,5·ρmín·h = " + j(i(ka), 2) + ")", "NBR 6118 Tabela 19.1 e 20.1");
}
l($, ca + ".AsMin", "Armadura mínima", ha, "cm²/m", "As,mín = fator · ρmín · bw · h", "NBR 6118 Tabela 19.1");
if (Z.AsForcado != null && Z.AsForcado > 0) l($, ca + ".AsForcado", "Armadura adotada igual à da laje vizinha na borda comum (a maior)", Z.AsForcado, "cm²/m", "As = max(As própria; As da vizinha)", "NBR 6118 14.7.6.2 (adoção da maior armadura negativa) e " + n);
var la = ba.As || 0, ma = Math.max(la, ha, Z.AsForcado || 0);
l($, ca + ".AsReq", "Armadura necessária (maior entre calculada e mínima)", ma, "cm²/m", "max(As,calc; As,mín)", "NBR 6118 17.3.5.2.1");
var na = _.asMax({ bw: 100, h: W }).valor; l($, ca + ".AsMax", "Armadura máxima (4 % Ac)", na, "cm²/m", "As,máx = 4 % · 100 · h", "NBR 6118 17.3.5.2.4");
var oa = H(ma, W, { secundaria: !!Z.secundaria });
da.AsCalc = la; da.AsMin = ha; da.AsReq = ma; da.AsMax = na; da.x = ba.x; da.xd = ba.xd; da.dominio = ba.dominio; da.rho = fa; da.governaMin = ha > la + 1e-12;
if (!oa.ok) { da.ok = false; da.motivo = oa.motivo; return da; }
da.barras = oa;
l($, ca + ".barras", "Barras escolhidas", oa.AsEf, "cm²/m", oa.texto + " (s ≤ " + j(oa.smax, 1) + " cm; φ ≤ h/8)", "NBR 6118 20.1");
var pa = V > 0 ? _.resistente({ bw: 100, h: W, d: X, dl: 4 }, oa.AsEf, 0, Y) : { Mrd: Infinity };
da.Mrd = pa.Mrd; da.razaoFlexao = V > 0 ? V / pa.Mrd : 0;
l($, ca + ".Mrd", "Momento resistente com as barras escolhidas", pa.Mrd, "kN·cm/m", "equilíbrio da seção com As,ef", "NBR 6118 17.2.2");
if (oa.AsEf > na + 1e-9) { da.ok = false; da.motivo = "As,ef acima de 4 % Ac"; }
return da;
}
function J(U, V, W, X, Y, Z, _) {
_ = _ || {};
var $ = [], aa = V * W * U, ba = e("lajeVrd1TauCoef", 0.25) * Z.fctd;
var ca = _.metadeNaoChega ? 1 : Math.max(1, e("lajeVrd1KBase", 1.6) - Y / 100), da = Math.min(X / (100 * Y), e("lajeVrd1Rho1Max", 0.02));
var ea = ba * ca * (e("lajeVrd1Coef1", 1.2) + e("lajeVrd1Coef2", 40) * da) * 100 * Y;
l($, "vs.Vsd", "Cortante de cálculo", aa, "kN/m", "VSd = γf" + (W !== 1 ? "·γn" : "") + "·Vk = " + V + (W !== 1 ? "·" + j(W, 2) : "") + "·" + j(i(U), 2), "NBR 6118 19.4.1");
l($, "vs.tau", "Tensão resistente de cálculo do concreto", ba, "kN/cm²", "τRd = 0,25·fctd, fctd = fctk,inf/γc = " + j(Z.fctd * 10, 3) + " MPa", "NBR 6118 19.4.1");
l($, "vs.k", "Coeficiente k", ca, "-", _.metadeNaoChega ? "k = 1 (50 % da armadura inferior não chega ao apoio)" : "k = |1,6 − d| ≥ 1, d = " + j(Y / 100, 3) + " m", "NBR 6118 19.4.1");
l($, "vs.rho1", "ρ1 = As1/(bw·d)", da, "-", "As1 = " + j(i(X), 2) + " cm²/m, ρ1 ≤ 0,02", "NBR 6118 19.4.1");
l($, "vs.Vrd1", "Cortante resistente sem armadura transversal", ea, "kN/m", "VRd1 = τRd·k·(1,2 + 40ρ1)·bw·d", "NBR 6118 19.4.1");
return { Vsd: aa, Vrd1: ea, k: ca, rho1: da, tau: ba, razao: ea > 0 ? aa / ea : Infinity, ok: aa <= ea + 1e-9, passos: $ };
}
function K(U, V, W, X, Y, Z) {
var _ = d().flecha(U, V, 0, W, X, { aElastica: Y, t: Z.t, t0: Z.t0, limite: Z.limite, L: Z.L, aVariavel: Z.aVariavel });
return _;
}
function L(U, V, W, X, Y, Z, _, $) {
$ = $ || {};
var aa = d(), ba = [], ca = aa.propsBruta(U.bw, U.h, 0, 0), da = e("wkLimiteCAAmm", [0.4, 0.3, 0.3, 0.2])[Math.max(1, Math.min(4, Math.round(g(Z, 2)))) - 1];
var ea = e("mrAlphaRetangular", 1.5) * X.fctkInf * ca.Ic / ca.yt;
l(ba, "wk.Mr", "Momento de fissuração (fctk,inf)", ea, "kN·cm/m", "Mr = α·fctk,inf·Ic/yt, α = 1,5", "NBR 6118 17.3.1");
l(ba, "wk.Mser", "Momento da combinação frequente", W, "kN·cm/m", "Md,ser", "NBR 6118 Tabela 13.4 e 11.8.3");
if (W <= ea) return { ok: true, fissurada: false, wk: 0, limite: da, razao: 0, Mr: ea, passos: ba };
var fa = aa.estadioII({ bw: U.bw, d: U.d, dl: 4 }, V, 0, X.alphaE), ga = W * (U.d - fa.x) * X.alphaE / fa.III;
l(ba, "wk.xII", "Linha neutra no estádio II", fa.x, "cm", "αe = " + j(X.alphaE, 3), "NBR 6118 17.3.3.2");
l(ba, "wk.sig", "Tensão na armadura (estádio II)", ga, "kN/cm²", "σs = αe·Md,ser·(d − xII)/III", "NBR 6118 17.3.3.2");
var ha = Y.phi / 10, ia = e("wkRegiaoPhi", 7.5) * ha, ja = _ + ha / 2, ka = Math.min(Y.s, 2 * ia);
var la = Math.min(ia, ja), ma = Math.min(ia, Math.max(U.h - ja - fa.x, 0)), na = ka * (la + ma), oa = k(Y.phi) / na;
l(ba, "wk.Acr", "Área de concreto de envolvimento por barra", na, "cm²", "largura min(s; 15φ) × altura (até 7,5φ do eixo, limitada pela linha neutra)", "NBR 6118 17.3.3.2");
l(ba, "wk.rho", "Taxa de armadura na região de envolvimento", oa, "-", "ρri = As,barra/Acr", "NBR 6118 17.3.3.2");
var pa = aa.abertura(ha, ga, oa, X.fctm, X.Es);
l(ba, "wk.wk", "Abertura característica de fissura", pa.wk * 10, "mm", "wk = min(wk,1 ; wk,2) = min(" + j(pa.wk1 * 10, 3) + "; " + j(pa.wk2 * 10, 3) + ")", "NBR 6118 17.3.3.2");
l(ba, "wk.lim", "Limite para a CAA " + Z, da, "mm", "Tabela 13.4 (concreto armado, combinação frequente)", "NBR 6118 Tabela 13.4");
return { ok: true, fissurada: true, wk: pa.wk * 10, limite: da, razao: pa.wk * 10 / da, sigma: ga, xII: fa.x, rho: oa, Acr: na, Mr: ea, passos: ba };
}
function M(U, V) {
V = V || {};
var W = d(), X = { id: U.id, marca: U.marca || "", ok: true, avisos: [], pendencias: [], passos: [], verificacoes: [], armaduras: [], rotulo: m };
var Y = X.passos;
var Z = W.material(U.fck, U.fyk, V); if (!Z.ok) { X.ok = false; X.motivo = Z.motivo; return X; }
var _ = o(g(U.lx, 0), g(U.ly, g(U.lx, 0)));
if (!(_.lx > 0)) { X.ok = false; X.motivo = "vãos inválidos"; return X; }
var $ = _.trocou && U.bordas ? { x: U.bordas.y, y: U.bordas.x } : U.bordas;
var aa = g(U.h, 0) * 100; if (!(aa > 0)) { X.ok = false; X.motivo = "espessura h inválida"; return X; }
var ba = _.lx, ca = _.ly, da = !!U.balanco, ea = e("gammaG_normal_desfavoravel", 1.4), fa = e("gammaQ_normal", 1.4);
var ga = U.g != null ? Number(U.g) : e("pesoConcretoArmado", 25) * aa / 100 + g(U.gExtra, 0), ha = g(U.q, 0);
var ia = U.uso || "resid", ja = U.psi1 != null ? U.psi1 : e("psi_" + ia + "_1", 0.4), ka = U.psi2 != null ? U.psi2 : e("psi_" + ia + "_2", 0.3);
var la = ea * ga + fa * ha, ma = ga + ha, na = ga + ka * ha, oa = ga + ja * ha;
l(Y, "ln.cl", "Relação entre os lados λ = ℓy/ℓx", _.lambda, "-", "ℓx = " + j(ba, 3) + " m (menor), ℓy = " + j(ca, 3) + " m" + (da ? " [balanço: ℓx = comprimento do balanço]" : ""), n + " Eq. 1 e 2");
l(Y, "ln.pd", "Carga de cálculo (ELU)", la, "kN/m²", "pd = γg·g + γq·q = " + ea + "·" + j(i(ga), 2) + " + " + fa + "·" + j(i(ha), 2), "NBR 6118 11.8 / NBR 8681");
l(Y, "ln.pRara", "Carga na combinação rara", ma, "kN/m²", "g + q (uma só ação variável; 11.8.3.2)", "NBR 6118 11.8.3.2");
l(Y, "ln.pQP", "Carga na combinação quase permanente", na, "kN/m²", "g + ψ2·q, ψ2 = " + ka, "NBR 6118 11.8.3.1");
l(Y, "ln.pFreq", "Carga na combinação frequente", oa, "kN/m²", "g + ψ1·q, ψ1 = " + ja, "NBR 6118 11.8.3.2");
X.cargas = { g: ga, q: ha, pd: la, pRara: ma, pQP: na, pFreq: oa, psi1: ja, psi2: ka };
var pa = F(U.usoLaje || (da ? "balanco" : "piso"));
if (pa != null && aa < pa - 1e-9) { X.avisos.push("Espessura " + j(aa, 1) + " cm abaixo do mínimo da 13.2.4.1 (" + pa + " cm) para '" + (U.usoLaje || (da ? "balanco" : "piso")) + "': NÃO ATENDE."); X.abaixoMinimo = { h: aa, minimo: pa, uso: U.usoLaje || (da ? "balanco" : "piso") }; }
if (ha > e("lajeAlternanciaQMaxKNm2", 5) || ha > e("lajeAlternanciaQFracaoTotal", 0.5) * (ga + ha)) X.pendencias.push("Alternância da sobrecarga (14.7.1) NÃO considerada, e a sobrecarga passa de 5 kN/m² ou de 50 % da carga total: o engenheiro avalia.");
var qa = g(U.caa, g(V.caaPadrao, 2)), ra = D(qa), sa = U.faceSuperiorRevestida ? e("lajeCobrimentoFaceSupRevestidaMm", 15) / 10 : ra;
var ta = g(U.phiMm, 10) / 10, ua = aa - ra - ta / 2, va = aa - sa - ta / 2, wa = V.dDuasCamadas === false ? ua : ua - ta;
X.entrada = { lx: ba, ly: ca, h: aa, fck: U.fck, caa: qa, cobrimentoPos: ra, cobrimentoNeg: sa, dPos: ua, dNeg: va, phiEst: ta * 10 };
if (da) X.balanco = true;
l(Y, "ln.d", "Alturas úteis (φ estimado " + j(ta * 10, 1) + " mm)", ua, "cm", "d+ = h − c − φ/2 = " + j(aa, 1) + " − " + j(ra, 1) + " − " + j(ta / 2, 2) + "; d− = " + j(va, 2) + (V.dDuasCamadas === false ? "" : "; d+(y) = d+ − φ = " + j(wa, 2)), "NBR 6118 Tabela 7.2 e " + n + " Eq. 18");
var xa = null, ya = { }, za = [], Aa = [], Ba = null, Ca = {}, Da = {}, Ea = {}, Fa = null, Ga = 0, Ha = g(U.PgPonta, 0), Ia = g(U.PqPonta, 0);
var Ja = da ? E(aa) : 1;
if (da) l(Y, "bl.gn", "Coeficiente adicional γn para laje em balanço", Ja, "-", "γn = 1,95 − 0,05·h = 1,95 − 0,05·" + j(aa, 1), "NBR 6118 13.2.4.1 e Tabela 13.2");
var Ka = _.tipo === "uma-direcao" || da || U.umaDirecao === true;
if (Ka) {
Ba = A($ && $.x && $.x[0], $ && $.x && $.x[1]);
if (!Ba.ok) { X.ok = false; X.motivo = Ba.motivo; return X; }
var La = Ba.caso, Ma = ea * Ha + fa * Ia, Na = Ha + Ia;
var Oa = V.PqNoELS === false ? 0 : Ia, Pa = Ha + Oa, Qa = Ha + ka * Oa, Ra = Ha + ja * Oa;
var Sa = B(La, la, ba, Ma), Ta = B(La, ma, ba, Pa), Ua = B(La, na, ba, Qa), Va = B(La, oa, ba, Ra);
X.caso = La; X.tipoLaje = da ? "balanço (armada em uma direção)" : "armada em uma direção (" + La + ")";
l(Y, "ud.caso", "Esquema estático da faixa de 1 m", 0, "-", La + " (ℓ = " + j(ba, 3) + " m)", n + " Figuras 17 a 20");
l(Y, "ud.Mpos", "Momento positivo de cálculo", Sa.Mpos, "kN·m/m", "Mpos = k·pd·ℓ²", n + " Figuras 17 a 19");
if (Sa.Mneg > 0) l(Y, "ud.Mneg", "Momento negativo de cálculo no engaste", Sa.Mneg, "kN·m/m", La === "balanco" ? "M = pd·ℓ²/2 + Pd·ℓ" + (Ma ? " (Pd = " + j(i(Ma), 2) + " kN/m na ponta)" : "") : "Mneg = k·pd·ℓ²", n + " Figuras 18 a 20");
Ca.pos = Sa.Mpos * Ja; Ca.neg = Sa.Mneg * Ja;
Da.pos = Ta.Mpos; Da.neg = Ta.Mneg; Ea.pos = Va.Mpos; Ea.neg = Va.Mneg;
ya = { Mpos: Sa.Mpos, Mneg: Sa.Mneg, gammaN: Ja };
var Wa = B(La, ma, ba, Na);
if (La !== "balanco") {
var Xa = I({ id: "A+x", nome: "Armadura positiva principal (direção x)" }, Ca.pos * 100, aa, ua, Z, { fator: e("lajeFatorRhoMinPositivaUmaDirecao", 1), fatorTexto: "1,0·ρmín (positiva principal, laje armada em uma direção)" });
X.armaduras.push(Xa);
if (Xa.ok) X.armaduras.push(I({ id: "A+y", nome: "Armadura positiva secundária (direção y)" }, 0, aa, wa, Z, { secundaria: { AsPrincipal: Xa.barras.AsEf }, fator: 1 }));
}
if (Sa.Mneg > 0 || La === "balanco") X.armaduras.push(I({ id: "A-x", nome: La === "balanco" ? "Armadura negativa no engaste do balanço" : "Armadura negativa no engaste" }, Ca.neg * 100, aa, va, Z, { fator: e("lajeFatorRhoMinNegativa", 1), fatorTexto: "1,0·ρmín (armadura negativa)" }));
if (La === "balanco") {
var Ya = X.armaduras[0];
if (Ya && Ya.ok) X.armaduras.push(I({ id: "A-y", nome: "Armadura de distribuição do balanço (direção y)" }, 0, aa, va - ta, Z, { secundaria: { AsPrincipal: Ya.barras.AsEf }, fator: 1 }));
var Za = g(V.gammaGAnticolapso, e("lajeBalancoAnticolapsoGammaG", 1.4)) * e("lajeBalancoAnticolapso", 1), _a = B(La, ga, ba, Ha);
l(Y, "ac.Md", "Momento das ações permanentes para a armadura inferior anticolapso", Za * _a.Mneg * Ja, "kN·m/m", "Md = γg·γn·(g·ℓ²/2 + Pg·ℓ) = " + j(Za, 2) + " × " + j(Ja, 2) + " × " + j(i(_a.Mneg), 3), "NBR 6118:2023/Em1:2026 20.6; γg decisão do produto");
var $a = I({ id: "A+x-anticolapso", nome: "Armadura inferior anticolapso do balanço (Em1:2026 20.6)" }, Za * _a.Mneg * Ja * 100, aa, ua, Z, { fator: 1, fatorTexto: "1,0·ρmín (armadura inferior do balanço)" });
$a.anticolapso = true; X.armaduras.push($a);
X.avisos.push("Balanço (Em1:2026 20.6): a armadura inferior anticolapso deve ser ANCORADA na estrutura principal (ℓb,nec, 9.4.2.5) e distribuída ao longo do apoio; dimensionada em flexão com γg = " + j(Za, 2) + " (interpretação conservadora do produto — o RT confere).");
}
var ab = $ && $.x || [];
[0, 1].forEach(function (Hb) {
var Ib = r(ab[Hb]), Jb = 0;
if (La === "balanco") Jb = Ib === "engastada" ? Wa.Vmaior : 0;
else if (La === "apoiada-engastada") Jb = Ib === "engastada" ? Wa.Vmaior : Wa.Vmenor;
else Jb = Wa.Vmaior;
za.push({ id: "x" + (Hb + 1), tipo: Ib, comp: ca, V: Jb, origem: "viga de 1 m" });
});
var bb = $ && $.y || [];
[0, 1].forEach(function (Hb) { var Ib = r(bb[Hb]); za.push({ id: "y" + (Hb + 1), tipo: Ib, comp: ba, V: Ib === "livre" || da ? 0 : e("lajeCargaViga1DirecaoFator", 0.15) * ma * ba, origem: "triângulo lateral (Eq. 23)" }); });
var cb = W.propsBruta(100, aa, 0, 0), db = Z.Ecs * cb.Ic, eb = ba * 100, fb = na / 100, gb = Ua.kFlecha;
var hb = gb * fb * Math.pow(eb, 4) / db;
if (La === "balanco" && Qa > 0) hb += Qa * Math.pow(eb, 3) / 3 / db;
var ib = La === "balanco" ? { bw: 100, h: aa, d: va } : { bw: 100, h: aa, d: ua };
var jb = La === "balanco" ? X.armaduras.filter(function (Hb) { return Hb.id === "A-x"; })[0] : X.armaduras[0];
var kb = (La === "balanco" ? Da.neg : Da.pos) * 100;
ya.MaRara = kb / 100;
if (jb && jb.ok) X.flecha = K(ib, jb.barras.AsEf, kb, Z, hb, { t: U.t, t0: U.t0, limite: U.limiteFlecha, L: (da ? 2 * eb : (U.LparedeM ? U.LparedeM * 100 : eb)) });
var lb = (La === "balanco" ? Ea.neg : Ea.pos) * 100;
if (jb && jb.ok) X.fissuracao = L(ib, jb.barras.AsEf, lb, Z, jb.barras, qa, La === "balanco" ? sa : ra, {});
X.alfaFlecha = null; X.kFlecha = gb;
} else {
var mb = t($); if (!mb.ok) { X.ok = false; X.motivo = mb.motivo; X.pendencias.push(mb.motivo); return X; }
xa = mb.tipo; X.tipoBares = xa; X.tipoLaje = "armada em duas direções (tipo " + xa + " de Bares)";
l(Y, "bs.tipo", "Tipo de Bares (vinculação das bordas)", 0, "-", xa + ": bordas engastadas ⟂x = " + mb.nx + ", ⟂y = " + mb.ny, n + " Figura 10 e Tabelas A-8 a A-10");
var nb = V.tabela || "interpolar", ob = x(xa, ba, ca, la, nb), pb = x(xa, ba, ca, ma, nb), qb = x(xa, ba, ca, oa, nb);
if (!ob.ok) { X.ok = false; X.motivo = ob.motivo; return X; }
Object.keys(ob.mu).forEach(function (Hb) { l(Y, "mu." + Hb, "Coeficiente de momento " + Hb.replace("l", "'"), ob.mu[Hb], "-", "Tabela de Bares, λ = " + j(_.lambda, 3) + " (" + w(nb) + ")", ob.item + ", " + ob.pagina); });
Ca = {}; Da = {}; Ea = {};
Object.keys(ob.M).forEach(function (Hb) { Ca[Hb] = ob.M[Hb]; Da[Hb] = pb.M[Hb]; Ea[Hb] = qb.M[Hb]; l(Y, "M." + Hb, "Momento de cálculo " + Hb.replace("l", "'"), ob.M[Hb], "kN·m/m", "M = μ·pd·ℓx²/100", n + " Eq. 21"); });
ya = { mu: ob.mu, Md: ob.M, Mk: pb.M, linhaLambda: ob.linhaLambda };
if (U.momentosNegativos) Object.keys(U.momentosNegativos).forEach(function (Hb) { var Ib = U.momentosNegativos[Hb]; if (Ib != null) { ya.compat = ya.compat || {}; ya.compat[Hb] = Ib; } });
var rb = z(xa, ba, ca, nb); Fa = rb; X.alfaFlecha = rb;
var sb = y(xa, ba, ca, ma, nb);
if (sb.ok) {
[["x", 0], ["x", 1], ["y", 0], ["y", 1]].forEach(function (Hb) {
var Ib = Hb[0], Jb = Hb[1], Kb = mb[Ib === "x" ? "bx" : "by"][Jb], Lb = "v" + Ib + (Kb === "engastada" ? "l" : ""), Mb = sb.nu[Lb], Nb = Mb != null ? sb.V[Lb] : NaN;
za.push({ id: Ib + (Jb + 1), tipo: Kb, comp: Ib === "x" ? ca : ba, V: Nb, nu: Mb, origem: "Tabelas A-5 a A-7" });
});
ya.reacoes = sb;
}
var tb = Math.max(Ca.mx || 0, 0), ub = Math.max(Ca.my || 0, 0);
if (U.positivos) { if (U.positivos.mx != null) tb = U.positivos.mx; if (U.positivos.my != null) ub = U.positivos.my; }
var vb = e("lajeFatorRhoMinPositivaDuasDirecoes", 0.67), wb = "0,67·ρmín (positiva de laje armada em duas direções)";
X.armaduras.push(I({ id: "A+x", nome: "Armadura positiva na direção x (vão menor)" }, tb * 100, aa, ua, Z, { fator: vb, fatorTexto: wb }));
X.armaduras.push(I({ id: "A+y", nome: "Armadura positiva na direção y (vão maior)" }, ub * 100, aa, wa, Z, { fator: vb, fatorTexto: wb }));
["x", "y"].forEach(function (Hb) {
[0, 1].forEach(function (Ib) {
var Jb = mb[Hb === "x" ? "bx" : "by"][Ib], Kb = Hb + (Ib + 1), Lb = Ca[Hb === "x" ? "mxl" : "myl"];
if (Jb === "engastada" && Lb != null) {
var Mb = (U.momentosNegativos && U.momentosNegativos[Kb] != null) ? U.momentosNegativos[Kb] : Lb;
var Nb = I({ id: "A-" + Kb, nome: "Armadura negativa na borda " + Kb + " (engastada)" }, Mb * 100, aa, va, Z, { fator: e("lajeFatorRhoMinNegativa", 1), fatorTexto: "1,0·ρmín (armadura negativa)", AsForcado: U.asNegativa && U.asNegativa[Kb] });
Nb.borda = Kb; Nb.Misolado = Lb; X.armaduras.push(Nb);
} else if (Jb === "simples" && U.bordaSimplesLigada !== false) {
var Ob = I({ id: "A-" + Kb, nome: "Armadura negativa de borda sem continuidade " + Kb }, 0, aa, va, Z, { fator: e("lajeFatorRhoMinNegativaBordaSemContinuidade", 0.67), fatorTexto: "0,67·ρmín (negativa de borda sem continuidade)" });
Ob.borda = Kb; Ob.construtiva = true; Ob.extensao = e("lajeBordaNegativaExtensaoFracaoVaoMenor", 0.15) * ba; X.armaduras.push(Ob);
}
});
});
X.pendencias.push("Momentos volventes nos cantos (armadura 0,25ℓx inferior e superior, Figura 25): NÃO calculados na C3 — o engenheiro dispõe.");
var xb = W.propsBruta(100, aa, 0, 0), yb = Z.Ecs * xb.Ic, zb = X.armaduras[0];
if (rb && zb && zb.ok) {
var Ab = rb.alfa / e("baresDivisorFlecha", 12) * (na / 10000) * Math.pow(ba * 100, 4) / yb;
l(Y, "fl.alfa", "Coeficiente α da flecha", rb.alfa, "-", "Tabela A-1, tipo " + xa + ", λ = " + j(_.lambda, 3), rb.item + ", " + rb.pagina);
ya.MaRara = Da.mx;
X.flecha = K({ bw: 100, h: aa, d: ua }, zb.barras.AsEf, Da.mx * 100, Z, Ab, { t: U.t, t0: U.t0, limite: U.limiteFlecha, L: U.LparedeM ? U.LparedeM * 100 : ba * 100 });
X.fissuracao = L({ bw: 100, h: aa, d: ua }, zb.barras.AsEf, Ea.mx * 100, Z, zb.barras, qa, ra, {});
}
}
var Bb = 0, Cb = null; za.forEach(function (Hb) { if (isFinite(Hb.V) && Hb.V > Bb) { Bb = Hb.V; Cb = Hb; } });
X.reacoes = za;
var Db, Eb;
if (da) { Db = X.armaduras.filter(function (Hb) { return Hb.id === "A-x" && Hb.ok; })[0]; Eb = va; }
else if (Cb && Cb.id.charAt(0) === "y" && !Ka) { Db = X.armaduras.filter(function (Hb) { return Hb.id === "A+y" && Hb.ok; })[0]; Eb = wa; }
else { Db = X.armaduras.filter(function (Hb) { return Hb.id === "A+x" && Hb.ok; })[0]; Eb = ua; }
if (Db && Bb > 0) {
X.cortante = J(Bb, ea, Ja, Db.barras.AsEf, Eb, Z, {});
X.cortante.borda = Cb.id;
}
X.armaduras.forEach(function (Hb) {
if (!Hb.ok) { X.ok = false; X.motivo = X.motivo || (Hb.id + ": " + Hb.motivo); return; }
if (Hb.Md > 0) X.verificacoes.push({ nome: "Flexão " + Hb.id, valor: Hb.razaoFlexao, detalhe: "Md/MRd com " + Hb.barras.texto });
X.verificacoes.push({ nome: "Armadura máxima " + Hb.id, valor: Hb.barras.AsEf / Hb.AsMax, detalhe: "As,ef/As,máx" });
Hb.passos.forEach(function (Ib) { Y.push(Ib); });
});
if (X.cortante) { X.verificacoes.push({ nome: "Cortante sem armadura transversal (borda " + X.cortante.borda + ")", valor: X.cortante.razao, detalhe: "VSd/VRd1" }); X.cortante.passos.forEach(function (Hb) { Y.push(Hb); }); }
if (X.flecha && X.flecha.ok) { X.verificacoes.push({ nome: "Flecha total", valor: X.flecha.razao, detalhe: "at = " + j(i(X.flecha.at), 2) + " cm; limite " + j(i(X.flecha.limite), 2) + " cm" }); X.flecha.passos.forEach(function (Hb) { Y.push(Hb); }); }
if (X.fissuracao && X.fissuracao.ok) { X.verificacoes.push({ nome: "Fissuração (wk)", valor: X.fissuracao.razao, detalhe: X.fissuracao.fissurada ? "wk = " + j(i(X.fissuracao.wk), 3) + " mm" : "Md,ser ≤ Mr: sem fissuras" }); X.fissuracao.passos.forEach(function (Hb) { Y.push(Hb); }); }
if (X.abaixoMinimo) X.verificacoes.push({ nome: "Espessura mínima (13.2.4.1, " + X.abaixoMinimo.uso + ")", valor: X.abaixoMinimo.minimo / X.abaixoMinimo.h, detalhe: "h = " + j(aa, 1) + " cm < " + X.abaixoMinimo.minimo + " cm" });
var Fb = 0, Gb = ""; X.verificacoes.forEach(function (Hb) { if (Hb.valor > Fb) { Fb = Hb.valor; Gb = Hb.nome; } });
X.aproveitamento = Fb; X.governa = Gb; X.atende = X.ok && Fb <= 1 + 1e-9;
X.esforcos = ya; X.classificacao = _; X.espessuraMinima = pa;
X.fracoes = N(X);
X.avisos.push("Vãos efetivos informados pela entrada (14.6.2.4); a espessura h é a informada — conferir o pré-dimensionamento (estimarAltura).");
X.pendencias = X.pendencias.concat(c() ? c().semFonte().map(function (Hb) { return "SEM FONTE: " + Hb.chave + " (" + Hb.item + ")"; }) : []);
return X;
}
function N(U) {
var V = 0, W = {};
f(U.reacoes).forEach(function (Z) { if (isFinite(Z.V) && Z.V > 0) V += Z.V * Z.comp; });
f(U.reacoes).forEach(function (Z) { W[Z.id] = V > 0 && isFinite(Z.V) ? Z.V * Z.comp / V : 0; });
var X = U.cargas ? U.cargas.pRara : 0, Y = U.classificacao ? U.classificacao.lx * U.classificacao.ly : 0;
return { porBorda: W, somaVL: V, cargaTotal: X * Y, razaoEquilibrio: X * Y > 0 ? V / (X * Y) : 0 };
}
function O(U, V) {
V = V || {};
var W = V.compat === "equilibrar" ? "equilibrar" : (V.compat === "maior-armadura" ? "maior-armadura" : "maior"), X = {}, Y = {};
U.forEach(function (ha) { Y[ha.id] = ha; X[ha.id] = M(ha, V); });
var Z = [], _ = {};
U.forEach(function (ha) {
["x", "y"].forEach(function (ia) {
f(ha.bordas && ha.bordas[ia]).forEach(function (ja, ka) {
if (!ja || typeof ja !== "object" || !ja.viz) return;
var la = ha.id + "." + ia + (ka + 1), ma = String(ja.viz), na = [la, ma].sort().join("|");
if (_[na]) return; _[na] = 1; Z.push({ a: la, b: ma });
});
});
});
var $ = {}, aa = {}, ba = [], ca = {};
function da(ha) { var ia = ha.split("."), ja = X[ia[0]]; if (!ja || !ja.ok) return null; var ka = ja.armaduras.filter(function (la) { return la.borda === ia[1] && la.Misolado != null; })[0]; return ka ? ka.AsReq : null; }
function ea(ha) { var ia = ha.split("."), ja = X[ia[0]]; if (!ja || !ja.ok) return null; var ka = ja.armaduras.filter(function (la) { return la.borda === ia[1] && la.Misolado != null; })[0]; return ka ? ka.Misolado : null; }
Z.forEach(function (ha) {
var ia = ea(ha.a), ja = ea(ha.b);
if (ia == null || ja == null) { ba.push({ borda: [ha.a, ha.b], motivo: "uma das lajes não tem momento negativo nesta borda (ou não foi dimensionada) — mantido o isolado" }); return; }
if (W === "maior-armadura") {
var ka = da(ha.a), la = da(ha.b), ma = Math.max(ka, la);
[ha.a, ha.b].forEach(function (oa) { var pa = oa.split("."); (ca[pa[0]] = ca[pa[0]] || {})[pa[1]] = ma; });
ba.push({ borda: [ha.a, ha.b], X1: ia, X2: ja, As1: ka, As2: la, AsAdotada: ma, modo: W, formula: "As = max(As1; As2) na borda comum (o momento de cada laje não muda)" });
return;
}
var na = C(ia, ja, W);
[[ha.a, ia], [ha.b, ja]].forEach(function (oa) {
var pa = oa[0], qa = pa.split("."); ($[qa[0]] = $[qa[0]] || {})[qa[1]] = na;
if (W === "equilibrar" && oa[1] - na > 0) { var ra = qa[1].charAt(0) === "x" ? "mx" : "my"; (aa[qa[0]] = aa[qa[0]] || {})[ra] = ((aa[qa[0]] || {})[ra] || 0) + (oa[1] - na) / 2; }
});
ba.push({ borda: [ha.a, ha.b], X1: ia, X2: ja, X: na, modo: W, formula: W === "equilibrar" ? "X = max(0,8·X1; (X1 + X2)/2) (Eq. 22)" : "maior momento negativo (6118 14.7.6.2)" });
});
var fa = U.map(function (ha) {
var ia = JSON.parse(JSON.stringify(ha)); ia.momentosNegativos = $[ha.id] || null; if (ca[ha.id]) ia.asNegativa = ca[ha.id];
if (aa[ha.id] && X[ha.id].ok && X[ha.id].esforcos !== false) {
var ja = X[ha.id].entrada && X[ha.id].cargas, ka = P(X[ha.id]);
ia.positivos = {}; Object.keys(aa[ha.id]).forEach(function (la) { ia.positivos[la] = (ka[la] || 0) + aa[ha.id][la]; });
}
return M(ia, V);
});
var ga = 0; fa.forEach(function (ha) { if (ha.aproveitamento > ga) ga = ha.aproveitamento; });
return { ok: fa.every(function (ha) { return ha.ok; }), rotulo: m, lajes: fa, compatibilizacoes: ba, aproveitamento: ga, naoAtendem: fa.filter(function (ha) { return !ha.atende; }).length, modoCompat: W };
}
function P(U) { var V = {}; if (U.esforcos && U.esforcos.Md) Object.keys(U.esforcos.Md).forEach(function (W) { V[W] = U.esforcos.Md[W]; }); return V; }
function Q(U, V) {
V = V || {};
var W = f(U && U.ed);
if (W.length !== 4) return { ok: false, motivo: "laje não retangular (" + W.length + " bordas): fica nas charneiras" };
var X = W.map(function (na) { return na.L; }), Y = [[0, 2], [1, 3]];
if (Math.abs(X[0] - X[2]) > 0.02 * Math.max(X[0], X[2]) || Math.abs(X[1] - X[3]) > 0.02 * Math.max(X[1], X[3])) return { ok: false, motivo: "laje não retangular (lados opostos diferentes): fica nas charneiras" };
var Z = X[0] <= X[1] ? [0, 2] : [1, 3], _ = X[0] <= X[1] ? [1, 3] : [0, 2];
var $ = Math.min(X[0], X[1]), aa = Math.max(X[0], X[1]);
var ba = { id: U.id, lx: $, ly: aa, h: g(U.h, 0.1), fck: 25, caa: 2, g: 1, q: 0, balanco: !!U.balanco, umaDirecao: !!U.umaDirecao || U.tipo === "trelicada" || U.tipo === "steel-deck" || U.tipo === "painel-wall",
bordas: { x: [W[_[0]].tipo, W[_[1]].tipo], y: [W[Z[0]].tipo, W[Z[1]].tipo] } };
var ca = o($, aa), da = { ok: true };
var ea = { x1: _[0], x2: _[1], y1: Z[0], y2: Z[1] };
var fa = ca.tipo === "uma-direcao" || ba.balanco || ba.umaDirecao, ga = [];
if (fa) {
var ha = A(ba.bordas.x[0], ba.bordas.x[1]);
if (!ha.ok) return { ok: false, motivo: ha.motivo };
var ia = B(ha.caso, 1, $, 0);
[0, 1].forEach(function (na) { var oa = r(ba.bordas.x[na]); ga.push({ id: "x" + (na + 1), V: ha.caso === "balanco" ? (oa === "engastada" ? ia.Vmaior : 0) : (ha.caso === "apoiada-engastada" ? (oa === "engastada" ? ia.Vmaior : ia.Vmenor) : ia.Vmaior), comp: aa }); });
[0, 1].forEach(function (na) { var oa = r(ba.bordas.y[na]); ga.push({ id: "y" + (na + 1), V: oa === "livre" || ba.balanco ? 0 : e("lajeCargaViga1DirecaoFator", 0.15) * $, comp: $ }); });
} else {
var ja = t(ba.bordas); if (!ja.ok) return { ok: false, motivo: ja.motivo };
var ka = y(ja.tipo, $, aa, 1, V.tabela || "interpolar"); if (!ka.ok) return { ok: false, motivo: ka.motivo };
[["x", 0], ["x", 1], ["y", 0], ["y", 1]].forEach(function (na) { var oa = ja[na[0] === "x" ? "bx" : "by"][na[1]], pa = "v" + na[0] + (oa === "engastada" ? "l" : ""); ga.push({ id: na[0] + (na[1] + 1), V: ka.V[pa], comp: na[0] === "x" ? aa : $ }); });
}
var la = 0; ga.forEach(function (na) { if (isFinite(na.V) && na.V > 0) la += na.V * na.comp; });
if (!(la > 0)) return { ok: false, motivo: "nenhuma borda recebe reação" };
var ma = [0, 0, 0, 0];
ga.forEach(function (na) { ma[ea[na.id]] = isFinite(na.V) && na.V > 0 ? na.V * na.comp / la : 0; });
return { ok: true, fracoes: ma, tipo: fa ? "uma direção" : "Bares " + t(ba.bordas).tipo, razaoEquilibrio: la / ($ * aa), lx: $, ly: aa };
}
function R(U, V, W) {
var X = U.catalogo || {}, Y = X.tipo || U.tipoLaje || "";
var Z = Y === "steel-deck" || Y === "painel-wall";
var _ = Z ? b("LajesMista", "./lajesmista.js") : b("LajesPre", "./lajespre.js"); if (!_ || !_.escolher) return null;
var $ = Z ? [Y] : (X.tipo ? [X.tipo] : ["trelicada-eps", "trelicada-ceramica"]), aa = [], ba = [], ca = {}, da;
var ea = { vaoM: V, sobrecargaKnM2: g(U.q, 0), apoio: "simples", fabricante: X.fabricante, hMinCm: X.hMinCm, hMaxCm: X.hMaxCm };
if (U.revestimentoKgfM2 != null) ea.revestimentoKgfM2 = g(U.revestimentoKgfM2, 0);
$.forEach(function (ia) {
ea.tipo = ia; var ja = _.escolher(ea);
ja.atendem.forEach(function (ka) { aa.push(ka); });
(ja.avisos || []).forEach(function (ka) { if (!ca[ka.codigo]) { ca[ka.codigo] = 1; ba.push(Z ? "Catálogo (" + Y + "): " + ka.texto : "Catálogo (NBR 14859-1:2002 6.3.1): " + ka.texto); } });
});
function fa(ia) { var ja = ia.quantitativos && ia.quantitativos.publicado; if (!ja) return 0; return ja.pesoProprioKgfM2 != null ? ja.pesoProprioKgfM2 : (ja.pesoProprioKnM2 != null ? ja.pesoProprioKnM2 * 101.972 : 0); }
aa.sort(function (ia, ja) { return (ia.h - ja.h) || (fa(ia) - fa(ja)); });
var ga = function (ia) { return { serie: ia.serie, designacao: ia.designacao, fabricante: ia.fabricante, h: ia.h, enchimento: ia.enchimento, fonte: ia.resultado.fonte, armaduraAdicional: ia.resultado.armaduraAdicional || null, vaoTabelaM: ia.resultado.vaoTabelaM || null,
cargaTabelaKgfM2: ia.resultado.cargaTabelaKgfM2 || null, pesoProprioKgfM2: ia.quantitativos && ia.quantitativos.publicado ? (ia.quantitativos.publicado.pesoProprioKgfM2 != null ? ia.quantitativos.publicado.pesoProprioKgfM2 : (ia.quantitativos.publicado.pesoProprioKnM2 != null ? Math.round(ia.quantitativos.publicado.pesoProprioKnM2 * 101.972 * 10) / 10 : null)) : null }; };
var ha = { origem: Z ? "catálogo de fabricantes (js/lajesmista.js, LajesMista.escolher)" : "catálogo de fabricantes (js/lajespre.js, LajesPre.escolher)", ok: aa.length > 0, tipos: $, vaoM: V, sobrecargaKnM2: g(U.q, 0), hAdotadaCm: W, avisos: ba, nAtendem: aa.length, atendem: aa.slice(0, 8).map(ga), rotulo: (_.dados() && _.dados().rotulo) || "" };
if (ha.ok) { ha.melhor = ga(aa[0]); ha.razao = ha.melhor.h / W; ha.fonte = ha.melhor.fonte; } else ha.motivo = "todas as séries: vão ou carga fora da tabela, ou célula 'N/A' do fabricante";
return ha;
}
function S(U, V) {
V = V || {};
var W = d(), X = [], Y = { id: U.id, ok: true, avisos: [], pendencias: [], passos: X, rotulo: m, verificacoes: [] };
var Z = W.material(U.fck, U.fyk, V); if (!Z.ok) { Y.ok = false; Y.motivo = Z.motivo; return Y; }
var _ = g(U.b, 0) * 100, $ = g(U.hf, 0) * 100, aa = g(U.h, 0) * 100, ba = g(U.bw, 0), ca = g(U.vao, 0);
if (!(_ > 0 && $ > 0 && aa > $ && ba > 0 && ca > 0)) { Y.ok = false; Y.motivo = "informe vao, h, hf, bw (cm) e b (entre eixos)"; return Y; }
if (_ > e("lajeNervEntreEixosLimiteCm", 110)) { Y.ok = false; Y.motivo = "entre eixos > 110 cm: a mesa deve ser projetada como laje maciça apoiada na grelha de vigas (13.2.4.2-c) — fora da C3"; return Y; }
var da = _ - ba, ea = Math.max(da * e("lajeNervMesaMinFracaoL0", 1 / 15), e("lajeNervMesaMinCm", 4));
l(X, "nv.mesa", "Espessura mínima da mesa", ea, "cm", "max(ℓ0/15; 4 cm), ℓ0 = " + j(da, 1) + " cm", "NBR 6118 13.2.4.2");
if ($ < ea - 1e-9) Y.avisos.push("Mesa de " + j($, 1) + " cm abaixo do mínimo " + j(ea, 1) + " cm (13.2.4.2).");
if (ba < e("lajeNervuraLarguraMinCm", 5) - 1e-9) Y.avisos.push("Nervura com " + j(ba, 1) + " cm: mínimo 5 cm (13.2.4.2).");
var fa = e("gammaG_normal_desfavoravel", 1.4), ga = e("gammaQ_normal", 1.4), ha = g(U.g, 0), ia = g(U.q, 0), ja = g(U.psi2, 0.3);
var ka = (fa * ha + ga * ia) * _ / 100, la = (ha + ia) * _ / 100, ma = (ha + ja * ia) * _ / 100;
var na = ka * ca * ca / 8 * 100, oa = la * ca * ca / 8 * 100;
if (U.MkNervura != null) { na = fa * Number(U.MkNervura) * 100; oa = Number(U.MkNervura) * 100; l(X, "nv.Mk", "Momento característico por nervura INFORMADO (ex.: de laje em cruz pelas tabelas de Bares)", Number(U.MkNervura), "kN·m", "Mk informado × b", "entrada do usuário"); }
l(X, "nv.pd", "Carga de cálculo por nervura", ka, "kN/m", "pd = (γg·g + γq·q)·b", "NBR 6118 11.8");
l(X, "nv.Md", "Momento de cálculo por nervura (biapoiada)", na / 100, "kN·m", "Md = pd·ℓ²/8", "estática");
var pa = D(g(U.caa, 2)), qa = U.d != null ? Number(U.d) : aa - pa - g(U.phiMm, 8) / 20 - g(U.phiEstMm, 5) / 10, ra = { bw: ba, h: aa, d: qa, dl: 4, bf: _, hf: $ };
var sa = W.flexao(ra, na, Z); if (!sa.ok) { Y.ok = false; Y.motivo = sa.motivo; return Y; }
sa.passos.forEach(function (Aa) { X.push(Aa); });
var ta = W.asMin(ra, Z, { mesaComprimida: true }); l(X, "nv.AsMin", "Armadura mínima da nervura (seção T)", ta.As, "cm²/nervura", "As,mín (17.3.5.2.1)", "NBR 6118 17.3.5.2.1");
var ua = Math.max(sa.As, ta.As);
var va = W.resistente(ra, ua, 0, Z);
var wa = W.flecha(ra, ua, 0, oa, Z, { caso: { tipo: "biapoiada", p: ma / 100, L: ca * 100 }, L: ca * 100, t: U.t, t0: U.t0, limite: U.limiteFlecha });
Y.nervura = { Md: na, d: qa, As: sa.As, AsMin: ta.As, AsReq: ua, modo: sa.modo, x: sa.x, Mrd: va.Mrd, razaoFlexao: na / va.Mrd };
Y.verificacoes.push({ nome: "Flexão da nervura", valor: na / va.Mrd, detalhe: "Md/MRd com As,req = " + j(i(ua), 2) + " cm²" });
if (wa.ok) { Y.flecha = wa; Y.verificacoes.push({ nome: "Flecha total", valor: wa.razao, detalhe: "at = " + j(i(wa.at), 2) + " cm; limite " + j(i(wa.limite), 2) + " cm" }); wa.passos.forEach(function (Aa) { X.push(Aa); }); }
var xa = 0; Y.verificacoes.forEach(function (Aa) { if (Aa.valor > xa) xa = Aa.valor; });
if (U.fabricante && U.fabricante.vaoMaxM != null) {
var ya = ca / U.fabricante.vaoMaxM; Y.fabricante = { vaoMaxM: U.fabricante.vaoMaxM, razao: ya, descricao: U.fabricante.descricao || "", origem: "entrada do usuário (tabela do fabricante)" };
Y.verificacoes.push({ nome: "Altura pela tabela do fabricante (entrada do usuário)", valor: ya, detalhe: "vão " + j(ca, 2) + " m / vão máximo informado " + j(U.fabricante.vaoMaxM, 2) + " m" }); if (ya > xa) xa = ya;
} else {
var za = R(U, ca, aa);
if (!za) Y.pendencias.push("Altura da laje treliçada pela tabela do fabricante: catálogo de lajes pré-fabricadas (js/lajespre.js) ausente — informe vão máximo, altura e carga do fabricante (entrada do usuário); o motor só verificou a nervura como viga T (flexão, flecha).");
else {
Y.fabricante = za; za.avisos.forEach(function (Aa) { Y.avisos.push(Aa); });
if (za.ok) { Y.verificacoes.push({ nome: "Altura pela tabela do fabricante (catálogo: " + za.melhor.designacao + ")", valor: za.razao, detalhe: "menor altura do catálogo que atende (" + j(za.melhor.h, 1) + " cm) / altura adotada " + j(aa, 1) + " cm — " + za.melhor.fonte }); if (za.razao > xa) xa = za.razao; }
else Y.pendencias.push("Nenhuma série treliçada do catálogo (Puma 2019, Belgo 2007, Construrohr 2017) atende vão " + j(ca, 2) + " m com sobrecarga " + j(g(U.q, 0), 2) + " kN/m² (" + za.motivo + "): consulte o fabricante (e o ensaio do conjunto, NBR 14859-1:2002 6.3.1); o motor só verificou a nervura como viga T (flexão, flecha).");
}
}
Y.pendencias.push("Cisalhamento da nervura, ancoragem, armadura de distribuição da capa (≥ 1,5 cm²/m, 18.3.7) e nervuras transversais: não calculados na C3.");
Y.pendencias = Y.pendencias.concat(c() ? c().semFonte().map(function (Aa) { return "SEM FONTE: " + Aa.chave + " (" + Aa.item + ")"; }) : []);
Y.aproveitamento = xa; Y.atende = Y.ok && xa <= 1 + 1e-9;
return Y;
}
var T = {
classificar: o, vaoEfetivo: p, vinculacaoParcial: q, tipoBares: t, coef: v,
momentosDuasDirecoes: x, reacoesDuasDirecoes: y, alfaFlecha: z,
casoUmaDirecao: A, umaDirecao: B, compatNegativo: C, cobrimentoLaje: D, gammaN: E,
espessuraMinima: F, estimarAltura: G, escolherBarras: H, armar: I, cortante: J,
flecha: K, fissuracao: L, dimensionarLaje: M, dimensionarPavimento: O,
fracoesDoModelo: Q, trelicada: S
};
a.ConcLaje = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
