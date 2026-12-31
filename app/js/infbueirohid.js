/*RA:ebdb0f5ae3a4d42ba4c1b48ced95858f:37f5108287f295614a695d37acea6222*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) {} } return null; }
function c() { return b("InfBueiroDados", "./infbueirodados.js"); }
function d() { return b("InfDren", "./infdren.js"); }
function e(Q) { return typeof Q === "number" && isFinite(Q); }
function f(Q, R) { if (Q == null || Q === "") return R; var S = Number(String(Q).replace(",", ".")); return isFinite(S) ? S : R; }
function g(Q) { return Array.isArray(Q) ? Q : []; }
var h = 9.81;
var i = {
kirpich: { nome: "Kirpich", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 0,95 (L³/H)^0,385 [h; L km; H m]", aviso: "desenvolvida para bacias menores que 0,8 km² (mesma p. 84); o manual a recomenda também para bacias maiores, com velocidades altas", f: function (Q) { return 60 * 0.95 * Math.pow(Math.pow(Q.L, 3) / Q.H, 0.385); } },
kirpichMod: { nome: "Kirpich modificada", fonte: "IPR-715, p. 86 [pdf 90]", eq: "Tc = 1,42 (L³/H)^0,385 [h]", aviso: "recomendada para qualquer tamanho de bacia (p. 90); tempos 50 % maiores que a Kirpich, para o hidrograma unitário do SCS", f: function (Q) { return 60 * 1.42 * Math.pow(Math.pow(Q.L, 3) / Q.H, 0.385); } },
dnos: { nome: "DNOS", fonte: "IPR-715, p. 85 [pdf 89]", eq: "Tc = 10 A^0,3 L^0,2 / (K I^0,4) [min; A ha; L m; I %]", aviso: "K de 2,0 a 5,5 conforme o terreno (p. 85); aceitável para qualquer tamanho de bacia", needK: true, f: function (Q) { return 10 * Math.pow(Q.A * 100, 0.3) * Math.pow(Q.L * 1000, 0.2) / (Q.K * Math.pow(100 * Q.H / (Q.L * 1000), 0.4)); } },
georgeRibeiro: { nome: "George Ribeiro", fonte: "IPR-715, p. 86 [pdf 90]", eq: "Tc = 16 L / ((1,05 - 0,2 pr)(100 I)^0,04) [min; L km; I m/m]", aviso: "pr = parcela da bacia coberta por vegetação (0 a 1)", needPr: true, f: function (Q) { return 16 * Q.L / ((1.05 - 0.2 * Q.pr) * Math.pow(100 * Q.H / (Q.L * 1000), 0.04)); } },
venTeChow: { nome: "Ven Te Chow", fonte: "IPR-715, p. 85 [pdf 89]", eq: "Tc = 25,2 (L / raiz(I))^0,64 [min; L km; I %]", aviso: "o manual não a recomenda para bacias maiores (p. 85). ⚠ ERRATA: a raiz quadrada de I se perdeu na leitura do PDF; a forma com raiz reproduz a Tabela 13 (p. 83)", f: function (Q) { return 25.2 * Math.pow(Q.L / Math.sqrt(100 * Q.H / (Q.L * 1000)), 0.64); } },
corps: { nome: "U.S. Corps of Engineers", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 0,30 (L / I^(1/4))^0,76 [h; L km; I %]", aviso: "o manual não a indica para bacias maiores (p. 84)", f: function (Q) { return 60 * 0.30 * Math.pow(Q.L / Math.pow(100 * Q.H / (Q.L * 1000), 0.25), 0.76); } },
picking: { nome: "Picking", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 5,3 (L²/I)^(1/3) [min; L km; I m/m]", aviso: "o manual não a indica para bacias maiores (p. 84). ⚠ ERRATA: o texto da p. 84 diz horas, mas a Tabela 13 (p. 83) só fecha com o resultado em MINUTOS (sem o fator 60): o código usa minutos", f: function (Q) { return 5.3 * Math.pow(Q.L * Q.L / (Q.H / (Q.L * 1000)), 1 / 3); } },
giandotti: { nome: "Giandotti", fonte: "IPR-715, p. 87 [pdf 91]", eq: "Tc = (4 raiz(A) + 1,5 L) / (0,8 raiz(H)) [h; A km²; L km; H m]", aviso: "pouco recomendável para bacias pequenas (p. 88)", f: function (Q) { return 60 * (4 * Math.sqrt(Q.A) + 1.5 * Q.L) / (0.8 * Math.sqrt(Q.H)); } }
};
function j(Q, R) {
var S = i[Q], T = [], U = [];
if (!S) return { ok: false, motivo: "Método de tc desconhecido: " + Q, pendencias: ["escolha uma fórmula da lista"] };
R = R || {};
var V = f(R.L, NaN), W = f(R.H, NaN), X = f(R.A, NaN);
if (!(V > 0)) U.push("pendente: comprimento do talvegue (L, km).");
if (!(W > 0)) U.push("pendente: desnível máximo do talvegue (H, m).");
if ((Q === "dnos" || Q === "giandotti") && !(X > 0)) U.push("pendente: área da bacia (km²).");
if (S.needK && !(f(R.K, 0) > 0)) U.push("pendente: coeficiente K do DNOS (2,0 a 5,5 conforme o terreno; IPR-715, p. 85) — informado pelo projetista.");
if (S.needPr && !e(f(R.pr, NaN))) U.push("pendente: parâmetro pr (parcela da bacia coberta por vegetação) da fórmula de George Ribeiro.");
if (U.length) return { ok: false, motivo: U[0], pendencias: U, formula: S.nome, fonte: S.fonte, eq: S.eq, aviso: S.aviso };
var Y = S.f({ L: V, H: W, A: X, K: f(R.K, NaN), pr: f(R.pr, NaN) });
if (!e(Y) || !(Y > 0)) return { ok: false, motivo: "A fórmula " + S.nome + " não deu um tempo válido para esses dados.", pendencias: ["conferir L, H e A"], formula: S.nome, fonte: S.fonte, eq: S.eq, aviso: S.aviso };
if (Q === "kirpich" && X > c().LIMITES.kirpichL.km2) T.push("Kirpich: bacia de " + X.toFixed(2).replace(".", ",") + " km² acima dos 0,8 km² da origem da fórmula (" + c().LIMITES.kirpichL.fonte + ").");
return { ok: true, tcMin: Y, formula: S.nome, fonte: S.fonte, eq: S.eq, aviso: S.aviso, avisos: T, pendencias: [] };
}
function k(Q, R, S) { var T = d(); return T ? T.intensidade(Q, R, S) : NaN; }
function l(Q, R) { var S = d(); return S ? S.pendenciasChuva(Q, R) : ["pendente: motor de chuva (js/infdren.js) não carregou."]; }
function m(Q, R) {
R = R || {}; Q = Q || {};
var S = r(R.tabela), T = f(R.intensidadeMmH, NaN), U = [], V = e(T) ? [] : (S ? (f(R.Tr, NaN) > 0 ? [] : ["pendente: período de retorno Tr (anos)."]) : l(R.idf, R.Tr)), W = f(Q.areaKm2, NaN), X = f(Q.C, NaN), Y = f(Q.tcMin, NaN);
if (e(T) && !(T > 0)) V.push("intensidade informada inválida (mm/h).");
if (!(W > 0)) V.push("pendente: área da bacia (km²).");
if (!(X > 0 && X <= 1)) V.push("pendente: coeficiente de deflúvio c (0 a 1) — informado pelo projetista (IPR-715, Tabelas 24 e 25, p. 128-129).");
if (!(Y > 0)) V.push("pendente: tempo de concentração.");
if (V.length) return { ok: false, motivo: V[0], pendencias: V, avisos: U };
var Z = f(R.tcMinimo, null); if (Z != null && Y < Z) { U.push("tc " + Y.toFixed(1) + " min abaixo do mínimo adotado (" + Z + " min): usado o mínimo."); Y = Z; }
var _ = f(R.duracaoChuvaMin, Y), $;
if (e(T)) $ = T; else if (S) { var aa = q(R.tabela, _); $ = aa == null ? NaN : aa * 60 / _; } else $ = k(R.idf, Number(R.Tr), _);
if (!e($)) return { ok: false, motivo: "A chuva informada não dá intensidade para " + _.toFixed(1) + " min.", pendencias: ["conferir a IDF ou a tabela P x D"], avisos: U };
var ba = c().LIMITES.distribuicao, ca = R.distribuicao === true, da = 1;
if (ca && W > ba.km2) da = Math.pow(W, -ba.expoente);
if (W > ba.km2 && !ca) U.push("Fator de distribuição n = A^-0,10 NÃO aplicado (bacia de " + W.toFixed(2).replace(".", ",") + " km²; os exemplos do manual, p. 126-127, não o aplicam). Ligue-o se o projeto adotar: " + ba.fonte + ".");
U.push("O IPR-715 não fixa um limite de área para o método racional (p. 125): conferir se o método é adequado a esta bacia.");
return { ok: true, Q: da * X * $ * W / 3.6, i: $, n: da, C: X, areaKm2: W, tcMin: Y, duracaoChuvaMin: _, distribuicaoAplicada: da !== 1, avisos: U, pendencias: [], metodo: "racional: Q = c i A / 3,6" + (da !== 1 ? " x n = A^-0,10" : ""), fonte: "IPR-715, p. 123-124 [pdf 127-128]; fator de distribuição p. 127 [pdf 131]" };
}
function n(Q) { return 254 * (100 / Q - 1); }
function o(Q, R) { var S = n(R); return Q <= 0.2 * S ? 0 : (Q - 0.2 * S) * (Q - 0.2 * S) / (Q + 0.8 * S); }
function p(Q) { return Math.log(Q) / Math.LN10; }
function q(Q, R) {
var S = Q.length / 2, T; if (S < 2 || !(R >= Q[0]) || R > Q[2 * (S - 1)] + 1e-9) return null;
for (T = 0; T + 1 < S; T++) { var U = Q[2 * T], V = Q[2 * T + 2]; if (R >= U - 1e-12 && R <= V + 1e-12) return Q[2 * T + 1] + (Q[2 * T + 3] - Q[2 * T + 1]) * (R - U) / (V - U); }
return null;
}
function r(Q) { if (!Array.isArray(Q) || Q.length < 4 || Q.length % 2) return false; for (var R = 0; R < Q.length; R++) if (!e(Q[R])) return false; for (R = 2; R < Q.length; R += 2) if (!(Q[R] > Q[R - 2])) return false; return Q[0] > 0; }
function s(Q) {
if (r(Q.tabela)) return { origem: "tabela P x D do projetista (interpolação linear)", P: function (R) { return q(Q.tabela, R); }, Dmax: Q.tabela[Q.tabela.length - 2] };
return { origem: "IDF informada", P: function (R) { var S = k(Q.idf, Number(Q.Tr), R); return e(S) && S > 0 ? S * R / 60 : null; }, Dmax: Infinity };
}
function t(Q, R, S) { var T = 1.5, U = 0.57 * Math.pow(S, -0.18), V = p(Q / R); return T * (1 - U) / (T + V * V) + U; }
function u(Q, R, S) { if (R <= S) return 1; var T = 35 * p(0.70 * Q + 1), U = p(R / 5); return T / (T + U * U); }
function v(Q) { return Math.min(1, 1 - 0.10 * p(Q / 25)); }
function w(Q, R, S) {
var T = 0, U = 0, V = [];
Q.forEach(function (W) {
var X = W.dP; T += X; var Y = o(Math.max(T, 0), R), Z = Y - U; U = Y;
var _ = S * W.tau / 60, $, aa;
if (!(X > 0)) { aa = 0; $ = X; }
else { $ = X - Z; if ($ < _) $ = Math.min(_, X); aa = Math.max(0, X - $); }
V.push({ tau: W.tau, dP: X, Pacum: T, PEraw: Y, perda: $, acr: aa, N: W.N, k: W.k });
});
return V;
}
function x(Q, R, S, T, U) {
var V = 0, W = Q.length - 1; while (V <= W && !(Q[V] > 1e-12)) V++; while (W >= V && !(Q[W] > 1e-12)) W--;
if (W < V) return { Q: 0, tPico: 0, hid: [] };
var X = Q.slice(V, W + 1), Y = Math.ceil(T / R) + 1, Z = X.length, _, $, aa = [], ba = 0, ca = 0;
function da(fa) { return fa <= 0 || fa >= T ? 0 : (fa <= S ? U * fa / S : U * (T - fa) / (T - S)); }
for (_ = 1; _ <= Z + Y; _++) { var ea = 0; for ($ = Math.max(1, _ - Y); $ <= Math.min(_, Z); $++) ea += X[$ - 1] * da((_ - $ + 1) * R); aa.push(ea); if (ea > ba) { ba = ea; ca = _ * R; } }
return { Q: ba, tPico: ca, hid: aa };
}
function y(Q) { return Math.max(5, Math.round(Q / 7 / 5) * 5); }
function z(Q, R) {
R = R || {}; Q = Q || {};
var S = [], T = f(Q.areaKm2, NaN), U = f(Q.CN, NaN), V = f(Q.tcMin, NaN), W = String(R.metodoHut || "B").toUpperCase() === "A" ? "A" : "B", X = f(R.Tr, NaN), Y = [];
var Z = s(R);
if (r(R.tabela)) { if (!(X > 0)) Y.push("pendente: período de retorno Tr (anos)."); } else Y = Y.concat(l(R.idf, R.Tr));
if (!(T > 0)) Y.push("pendente: área da bacia (km²).");
if (!(U > 0 && U <= 100)) Y.push("pendente: número de curva CN (IPR-715, Tabelas 10 e 11, p. 72-75) — informado pelo projetista" + (W === "A" ? "; na metodologia A o CN é MENOR que o da B (umidade antecedente, p. 104)." : "."));
if (!(V > 0)) Y.push("pendente: tempo de concentração.");
if (W === "A" && !r(R.tabela)) Y.push("pendente: a metodologia A (5 dias de chuva antecedente) pede a chuva de 5 min a 16 dias do posto (tabela P x D, como a Tabela 15 do manual): uma IDF não vale além de 1 dia. Informe a tabela ou use a metodologia B.");
if (Y.length) return { ok: false, motivo: Y[0], pendencias: Y, avisos: S };
var _ = f(R.duMin, y(V)), $ = f(R.pmMmH, 0), aa = f(R.faMinKm2, 5);
if (!(_ > 0)) return { ok: false, motivo: "Duração unitária inválida.", pendencias: ["conferir DU"], avisos: S };
if (_ > V / 5 + 1e-9) S.push("Duração unitária de " + _ + " min acima de 1/5 do tc (" + (V / 5).toFixed(1).replace(".", ",") + " min): o manual recomenda DU entre 1/5 e 1/8 de tc (p. 95 e 111).");
if (_ < V / 8 - 1e-9) S.push("Duração unitária de " + _ + " min abaixo de 1/8 do tc (" + (V / 8).toFixed(1).replace(".", ",") + " min): fora da faixa recomendada pelo manual (p. 111).");
if (!($ > 0)) S.push("Perda mínima por infiltração PM não informada: adotada nula (conservador: maior vazão). IPR-715, p. 108-109: informe PM do solo.");
var ba = _ / 2 + 0.6 * V, ca = 8 / 3 * ba, da = T / (0.03 * ca), ea = [], fa = [], ga, ha, ia, ja, ka = [];
var la = { metodo: W, DU: _, PM: $ };
if (W === "A") {
var ma = 4 * _, na = f(R.daDias, 5) * 1440, oa = f(R.totalDias, 15) * 1440, pa = _, qa = 0; fa.push(_);
for (ga = 2; ga < 60; ga++) {
var ra = pa * 2;
if (ga % 2 === 1) { var sa = ra - pa; if (qa + sa >= na - 1e-9) { fa.push(pa + (na - qa)); fa.push(oa); break; } qa += sa; }
fa.push(ra); pa = ra;
}
if (fa[fa.length - 1] !== oa) return { ok: false, motivo: "Não foi possível montar as durações da metodologia A para DU = " + _ + " min.", pendencias: ["conferir DU"], avisos: S };
var ta = 0, ua = [];
fa.forEach(function (Xa, Ya) {
var Za = Z.P(Xa); if (Za == null) { ua = null; return; }
if (!ua) return;
ia = t(Xa, ma, X); ja = u(Xa / 60, T, aa); ha = Za * ia * ja;
ua.push({ k: Ya + 1, D: Xa, Pk: Za, FS: ia, FA: ja, P1: ha, dP: ha - ta, tau: Xa - (Ya ? fa[Ya - 1] : 0) }); ta = ha;
});
if (!ua) return { ok: false, motivo: "A tabela P x D não cobre a duração de " + fa[fa.length - 1] + " min (16 dias).", pendencias: ["estender a tabela até a duração total da chuva de projeto"], avisos: S };
var va = ua.filter(function (Xa) { return Xa.k % 2 === 1 && Xa.k >= 3; }).reverse(), wa = ua.filter(function (Xa) { return Xa.k % 2 === 0; }), xa = va.concat([ua[0]]).concat(wa);
var ya = w(xa.map(function (Xa) { return { dP: Xa.dP, tau: Xa.tau, N: Math.max(1, Math.round(Xa.tau / _)), k: Xa.k }; }), U, $), za = [];
ya.forEach(function (Xa) { for (var Ya = 0; Ya < Xa.N; Ya++) za.push(Xa.acr / Xa.N); });
var Aa = x(za, _, ba, ca, da);
la.duracoes = fa; la.linhas = ua; la.rearranjo = ya; la.fonte = "IPR-715, 6.6.2.1, 6.6.3.1 e 6.6.4 (p. 102-112); paridade: Tabela 19 (p. 116)";
var Ba = ya.reduce(function (Xa, Ya) { return Xa + Ya.acr; }, 0);
return Wa(Aa, Ba, ua[ua.length - 1].P1);
}
var Ca = f(R.tpcMin, 60), Da = Math.max(1, Math.ceil(Ca / 4 / _ - 1e-9)), Ea = f(R.duracaoMin, Math.max(120, 3 * V)), Fa = Da * _, Ga = Math.max(1, Math.ceil(Ea / Fa - 1e-9)), Ha = Ga * Da;
if (Da > 1 && Math.abs(Da * _ - Ca / 4) > 1e-9) S.push("TPC ajustado para " + (4 * Da * _) + " min (a quarta parte, " + (Da * _) + " min, é múltiplo inteiro de DU = " + _ + " min; p. 110).");
ja = v(T); var Ia = [], Ja = 0, Ka;
for (Ka = 1; Ka <= Ha; Ka++) { var La = Z.P(Ka * _); if (La == null) return { ok: false, motivo: "A chuva (" + Z.origem + ") não dá precipitação para D = " + (Ka * _) + " min.", pendencias: ["conferir a IDF ou a tabela até Tmax = " + (Ha * _) + " min"], avisos: S }; ha = La * ja; Ia.push(ha - Ja); Ja = ha; }
var Ma = [], Na;
for (Na = 0; Na < Ga; Na++) { var Oa = Ia.slice(Na * Da, (Na + 1) * Da); Ma.push({ idx: Na, sub: Oa, soma: Oa.reduce(function (Xa, Ya) { return Xa + Ya; }, 0) }); }
var Pa = Ma.slice().sort(function (Xa, Ya) { return Ya.soma - Xa.soma || Xa.idx - Ya.idx; }), Qa = [];
[6, 4, 3, 1, 2, 5].forEach(function (Xa) { if (Xa <= Ga) Qa.push(Pa[Xa - 1]); }); for (Na = 7; Na <= Ga; Na++) Qa.push(Pa[Na - 1]);
var Ra = Qa.indexOf(Pa[0]), Sa = [];
Qa.forEach(function (Xa, Ya) { var Za = Xa.sub.slice().sort(function (_a, $a) { return Ya <= Ra ? _a - $a : $a - _a; }); Za.forEach(function (_a) { Sa.push(_a); }); });
var Ta = w(Sa.map(function (Xa, Ya) { return { dP: Xa, tau: _, N: 1, k: Ya + 1 }; }), U, $), Ua = Ta.map(function (Xa) { return Xa.acr; }), Va = x(Ua, _, ba, ca, da);
if (Ea < 2 * V) S.push("Duração total da chuva (" + Ea + " min) menor que 2 tc: o ramo descendente do hidrograma pode ficar mal definido.");
S.push("Confira se a chuva (" + Z.origem + ") vale até " + (Ha * _) + " min.");
if (T > 25) S.push("Bacia de " + T.toFixed(1).replace(".", ",") + " km² acima de 25 km²: FA = " + ja.toFixed(3).replace(".", ",") + " (IPR-715, p. 70).");
la.duracoes = []; for (Ka = 1; Ka <= Ha; Ka++) la.duracoes.push(Ka * _); la.TPC = 4 * Da * _; la.Tmax = Ha * _; la.FA = ja; la.rearranjo = Ta; la.fonte = "IPR-715, 6.6.2.2, 6.6.3.2 e 6.6.4 (p. 104-112); paridade: Tabela 20 (p. 117-118)";
return Wa(Va, Ta.reduce(function (Xa, Ya) { return Xa + Ya.acr; }, 0), Ja);
function Wa(Xa, Ya, Za) {
if (!(Xa.Q > 0)) S.push("Sem deflúvio: a chuva de projeto (" + Za.toFixed(1).replace(".", ",") + " mm) não supera a perda inicial 0,2 S = " + (0.2 * n(U)).toFixed(1).replace(".", ",") + " mm (ou fica toda na perda mínima).");
S.push("IPR-715, p. 80-81: o hidrograma sintético do SCS é restrito para pequenas bacias porque o CN depende da extensão da bacia.");
return { ok: true, Q: Xa.Q, QP: da, TP: ba, TB: ca, DU: _, i: null, P: Za, Pe: Ya, S: n(U), tPicoMin: Xa.tPico, hidrograma: Xa.hid, detalhe: la, blocos: (la.rearranjo || []).length, avisos: S, pendencias: [],
metodo: "hidrograma unitário triangular do SCS, chuva de projeto da metodologia " + W + " (IPR-715, 6.6): TP = DU/2 + 0,6 tc; TB = 8/3 TP; QP = A/(0,03 TB); Mockus PE = (P-0,2S)²/(P+0,8S); perda mínima PM; composição por defasagem de DU",
fonte: "IPR-715, p. 71-81 (Mockus), p. 95-99 (hidrograma unitário) e p. 102-112 (chuva de projeto e composição)" };
}
}
function A(Q, R) {
R = R || {}; Q = Q || {}; var S = R.metodo || "auto", T = f(R.limiteRacionalKm2, null), U = f(Q.areaKm2, 0), V = S;
if (S === "auto") V = (T != null && U > T && e(f(Q.CN, NaN))) ? "hut" : "racional";
return V === "hut" ? "hut" : "racional";
}
var B = { racional: "kirpich", hut: "kirpichMod" };
function C(Q, R) {
R = R || {}; var S = R.metodo || "auto", T = f(R.limiteRacionalKm2, null), U = f(Q.areaKm2, 0), V = A(Q, R);
var W = V === "hut" ? z(Q, R) : m(Q, R);
W.escolha = V === "hut" ? "hidrograma unitário triangular" + (S === "auto" ? " (área acima do limite de " + T + " km² informado)" : " (escolhido)") : "racional" + (S === "auto" ? (T == null ? " (sem limite de área informado: as fontes não fixam um)" : " (área dentro do limite de " + T + " km² informado)") : " (escolhido)");
return W;
}
function D(Q) {
function R(S) { return 2 * Math.acos(Math.max(-1, Math.min(1, 1 - 2 * S / Q))); }
return { forma: "circ", D: Q, H: Q, cheia: Math.PI * Q * Q / 4, perCheio: Math.PI * Q, yMaxManning: 0.938 * Q,
area: function (S) { var T = R(S); return Q * Q / 8 * (T - Math.sin(T)); }, topo: function (S) { return Q * Math.sin(R(S) / 2); }, perim: function (S) { return Q * R(S) / 2; } };
}
function E(Q, R) {
return { forma: "cel", D: R, H: R, B: Q, cheia: Q * R, perCheio: 2 * (Q + R), yMaxManning: R, area: function (S) { return Q * S; }, topo: function () { return Q; }, perim: function (S) { return Q + 2 * S; } };
}
function F(Q, R, S) { var T = Q(R), U, V; for (V = 0; V < 120; V++) { U = (R + S) / 2; var W = Q(U); if ((W < 0) === (T < 0)) { R = U; T = W; } else S = U; if (S - R < 1e-10) break; } return (R + S) / 2; }
function G(Q, R) {
var S = R * R / h, T = Q.H * (1 - 1e-7);
function U(W) { return Math.pow(Q.area(W), 3) / Q.topo(W) - S; }
if (U(T) < 0) return { dc: Q.H, cheio: true, Hc: Q.H + Math.pow(R / Q.cheia, 2) / (2 * h) };
var V = F(U, 1e-6, T);
return { dc: V, cheio: false, Hc: V + Q.area(V) / (2 * Q.topo(V)) };
}
function H(Q, R, S, T) {
if (!(T > 0)) return { ok: false, motivo: "declividade nula ou negativa" };
function U(Y) { var Z = Q.area(Y), _ = Q.perim(Y); return Z * Math.pow(Z / _, 2 / 3) * Math.sqrt(T) / S; }
var V = Q.yMaxManning; if (R > U(V)) return { ok: false, motivo: "vazão acima da capacidade a seção plena (escoamento sob pressão)", capacidade: U(V) };
var W = F(function (Y) { return U(Y) - R; }, 1e-6, V); var X = Q.area(W);
return { ok: true, y: W, V: R / X, A: X, capacidade: U(V) };
}
function I(Q) {
var R = c(), S = R.HDS5_ENTRADA[Q.hds];
if (!S) return { ok: false, motivo: "Sem constantes do HDS-5 para a boca '" + Q.hds + "'." };
var T = Q.sec, U = Q.Q / Q.n, V = U / (T.cheia * Math.sqrt(T.H)), W = R.KU_SI * V, X = Q.S, Y = R.HDS5_LIMITES;
var Z = G(T, U), _ = Z.Hc / T.H + S.K * Math.pow(W, S.M) - 0.5 * X, $ = S.c * W * W + S.Y - 0.5 * X, aa, ba;
if (V <= Y.naoAfogadaAte) { aa = _; ba = "não afogada (forma 1)"; }
else if (V >= Y.afogadaDe) { aa = $; ba = "afogada"; }
else {
var ca = R.KU_SI * Y.naoAfogadaAte, da = R.KU_SI * Y.afogadaDe, ea = Z.Hc / T.H + S.K * Math.pow(ca, S.M) - 0.5 * X, fa = S.c * da * da + S.Y - 0.5 * X;
var ga = G(T, Y.naoAfogadaAte * T.cheia * Math.sqrt(T.H)); ea = ga.Hc / T.H + S.K * Math.pow(ca, S.M) - 0.5 * X;
aa = ea + (fa - ea) * (V - Y.naoAfogadaAte) / (Y.afogadaDe - Y.naoAfogadaAte); ba = "transição (interpolação linear entre as curvas, HDS-5 A.2)";
}
return { ok: true, HWD: aa, HW: aa * T.H, regime: ba, qad: V, dc: Z.dc, Hc: Z.Hc, constantes: S, fonte: "HDS-5, apêndice A, eq. A.1 e A.3, Tabela A.1 (" + S.rot + ")" };
}
function J(Q) {
var R = Q.sec, S = Q.Q / Q.n, T = R.cheia, U = T / R.perCheio, V = S / T, W = Q.nM, X = Q.L, Y = Q.S, Z = Q.TW == null ? 0 : Q.TW;
var _ = 2 * h * W * W * X / Math.pow(U, 1.33) * V * V / (2 * h), $ = V * V / (2 * h), aa = Q.Ke * $, ba = $ + aa + _, ca = G(R, S);
var da = Z >= R.H ? Z : Math.max(Z, (ca.dc + R.H) / 2), ea = ba + da - X * Y;
return { ok: true, HW: ea, HWD: ea / R.H, H: ba, Hv: $, He: aa, Hf: _, ho: da, dc: ca.dc, V: V, TW: Z, imprecisoAbaixo075D: ea < 0.75 * R.H, fonte: "IPR-724, eq. 2.02 a 2.04, p. 92-95 [pdf 96-99]" };
}
function K(Q) {
var R = c(), S = [], T = [], U = [];
var V = Q.forma === "celular" ? "celular" : "tubular", W = Q.tipo || (V === "celular" ? "BSCC" : "BSTC"), X = (V === "celular" ? R.CELULAR : R.TUBULAR)[W];
if (!X) return { ok: false, motivo: "Tipo de bueiro desconhecido: " + W, pendencias: ["escolha BSTC, BDTC, BTTC, BSCC, BDCC ou BTCC"] };
var Y = X.linhas, Z, _, $ = null, aa = f(Q.Q, NaN), ba = f(Q.L, NaN), ca = f(Q.cotaMont, NaN), da = f(Q.cotaJus, NaN);
if (V === "tubular") { _ = f(Q.dn, NaN); if (X.dn.map(R.chaveDN).indexOf(R.chaveDN(_)) < 0) return { ok: false, motivo: W + " não tem projeto-tipo com Ø " + _ + " m.", pendencias: ["escolha um dos diâmetros de " + W + ": " + X.dn.join(", ") + " m"] }; Z = D(_); }
else { $ = f(Q.B, NaN); _ = f(Q.H, NaN); Z = E($, _); }
if (!(aa > 0)) S.push("pendente: vazão de projeto (m³/s).");
if (!(ba > 0)) S.push("pendente: comprimento do bueiro (m).");
if (!e(ca) || !e(da)) S.push("pendente: cotas de fundo de montante e de jusante do bueiro.");
var ea = f(Q.nM, R.N_CONCRETO), fa = R.ke(V, Q.keId || (V === "celular" ? "alas30" : "bolsa"));
if (!fa) S.push("pendente: tipo de boca de entrada (Ke).");
if (fa && fa.bloqueada) S.push("bloqueado: " + fa.rotulo + " — " + fa.bloqueada);
if (S.length) return { ok: false, motivo: S[0], pendencias: S, tipo: W };
var ga = (ca - da) / ba;
if (!(ga > 0)) T.push("Declividade do bueiro " + (ga * 100).toFixed(2).replace(".", ",") + " % (nula ou contra o fluxo): conferir as cotas.");
var ha = I({ sec: Z, n: Y, Q: aa, S: ga, hds: fa.hds }), ia = Q.TW == null || Q.TW === "" ? 0 : f(Q.TW, 0);
var ja = J({ sec: Z, n: Y, Q: aa, L: ba, S: ga, nM: ea, Ke: fa.ke, TW: ia });
if (Q.TW == null || Q.TW === "") T.push("Sem cota d'água de jusante (TW) informada: adotado TW = 0 (jusante sem remanso); informe o nível de jusante para o controle de saída ser conservador.");
var ka = Math.max(ha.HW, ja.HW), la = ha.HW >= ja.HW ? "entrada" : "saída", ma = ca + ka;
var na = aa / Y, oa, pa;
if (la === "saída") { var qa = ia >= Z.H ? Z.H : Math.min(Z.H, Math.max(ia, ja.dc)); pa = qa >= Z.H ? Z.cheia : Z.area(qa); oa = na / pa; }
else { var ra = H(Z, na, ea, ga); if (ra.ok) { oa = ra.V; pa = ra.A; } else { oa = na / Z.cheia; pa = Z.cheia; } }
var sa = R.V_MAX_CONCRETO, ta = oa > sa, ua = V === "tubular" && R.DEB[W] ? R.DEB[W][R.chaveDN(_)] : null;
var va = f(Q.HWadm, NaN);
if (e(va)) U.push({ id: "hw", ok: ka <= va, texto: "HW = " + ka.toFixed(2) + " m " + (ka <= va ? "≤" : ">") + " HW admissível " + va.toFixed(2) + " m", fonte: "IPR-724, etapa I-d, p. 97 [pdf 101]" });
else U.push({ id: "hw", ok: null, texto: "pendente: informe a altura admissível de represamento HW (m) do projeto", fonte: "IPR-724, etapa I-d, p. 97" });
var wa = ka - Z.H / 2, xa = R.LIMITES.cargaCG.x * Z.H;
U.push({ id: "carga", ok: true, info: true, texto: "validade da fórmula de orifício: carga sobre o centro da seção " + wa.toFixed(2) + " m " + (wa <= xa ? "≤" : ">") + " 2 D = " + xa.toFixed(2) + " m (informativo, não reprova)", fonte: R.LIMITES.cargaCG.fonte });
if (wa > xa) T.push("Carga sobre o centro da seção acima de 2 D: a fórmula de orifício do controle de saída perde a validade (IPR-724, p. 87); o resultado é só indicativo.");
var ya = f(Q.cotaGreide, NaN), za = f(Q.folgaGreide, R.FOLGA_GREIDE.m);
if (e(ya)) U.push({ id: "greide", ok: ma <= ya - za + 1e-9, texto: "cota d'água a montante " + ma.toFixed(2).replace(".", ",") + " m " + (ma <= ya - za + 1e-9 ? "≤" : ">") + " greide " + ya.toFixed(2).replace(".", ",") + " m - folga " + za.toFixed(2).replace(".", ",") + " m (" + (e(f(Q.folgaGreide, NaN)) ? "folga informada" : "folga PADRÃO RA, premissa editável") + ")", fonte: R.FOLGA_GREIDE.fonte });
else U.push({ id: "greide", ok: null, texto: "pendente: cota do greide sobre o bueiro para conferir o nível d'água de montante", fonte: R.FOLGA_GREIDE.fonte });
U.push({ id: "vel", ok: oa <= sa, texto: "velocidade de saída " + oa.toFixed(2).replace(".", ",") + " m/s " + (oa <= sa ? "≤" : ">") + " " + sa + " m/s (limite de erosão do concreto)", fonte: R.LIMITES.velocidade.fonte });
if (ja.imprecisoAbaixo075D && la === "saída") T.push("HW de controle de saída abaixo de 0,75 D: o método fica pouco preciso (" + R.LIMITES.hwPrecisao.fonte + ").");
if (!ha.ok) T.push(ha.motivo);
var Aa = Z.cheia * Y;
return { ok: true, tipo: W, forma: V, linhas: Y, D: _, B: $, Q: aa, q1: na, L: ba, S: ga, nM: ea, ke: fa, entrada: ha, saida: ja, HW: ka, HWD: ka / Z.H, controle: la, cotaAgua: ma, V: oa, areaSaida: pa, Vcheia: na / Z.cheia,
dissipador: ta, deb: ta ? (ua || (V === "celular" ? "pendente: dissipador de saída de celular (desenhos 5.x/7.x do IPR-736 não lidos)" : null)) : null, areaTotal: Aa, verificacoes: U, avisos: T, pendencias: [],
aprovado: U.every(function (Ba) { return Ba.ok !== false; }) && U.some(function (Ba) { return Ba.id === "hw" && Ba.ok === true; }) };
}
function L(Q, R) {
var S = c(), T = [], U = Q.forma === "celular" ? "celular" : "tubular", V = U === "celular" ? S.CELULAR : S.TUBULAR;
Object.keys(V).forEach(function (X) {
var Y = V[X];
(U === "celular" ? Y.secoes : Y.dn).forEach(function (Z) {
var _ = {}, $; for ($ in Q) _[$] = Q[$];
_.tipo = X; if (U === "celular") { _.B = Z[0]; _.H = Z[1]; } else _.dn = Z;
var aa = K(_); if (!aa.ok) return; aa.rotulo = X + " " + (U === "celular" ? Z[0] + " x " + Z[1] + " m" : "Ø " + Math.round(Z * 100) + " cm"); T.push(aa);
});
});
T.sort(function (X, Y) { return X.areaTotal - Y.areaTotal || X.linhas - Y.linhas; });
var W = null; T.forEach(function (X) { if (!W && X.aprovado) W = X; });
return { lista: T, sugestao: W };
}
function M(Q) {
var R = c(), S = Q.forma === "celular" ? R.CEL_PAREDE : (R.TUBO_E[R.chaveDN(Q.dn)] || null), T = Q.forma === "celular" ? f(Q.H, NaN) : f(Q.dn, NaN), U = [];
var V = f(Q.cotaMont, NaN), W = f(Q.cotaJus, NaN), X = f(Q.cotaGreide, NaN);
if (S == null) U.push("espessura da parede do tubo sem fonte para este diâmetro");
if (!e(X)) U.push("pendente: cota do greide da via sobre o bueiro (eixo e greide da INF-3)");
if (U.length) return { ok: false, motivo: U[0], pendencias: U };
var Y = V + T + S, Z = W + T + S,
_ = Math.max(Y, Z), $ = Math.min(Y, Z), aa = X - _, ba = X - $, ca = f(Q.recobrimentoMin, NaN), da = { ok: true, recobrimento: aa, aterroMax: ba, topoExterno: _, topoExternoBaixo: $, e: S, avisos: [], pendencias: [] };
da.minimo = e(ca) ? ca : null;
da.ok2 = e(ca) ? aa >= ca : null;
if (!e(ca)) da.pendencias.push("pendente: recobrimento mínimo do projeto (IPR-724, p. 29 [pdf 33]: os recobrimentos máximo e mínimo devem constar do projeto do bueiro). Referência do álbum 2018: " + R.RECOB_MIN_CA.toFixed(2).replace(".", ",") + " m (desenho 6.2, classe CA-1, altura de aterro de 1,0 a 3,5 m).");
if (Q.forma !== "celular") { var ea = N(ba); da.classeCA = ea; }
return da;
}
function N(Q) {
var R = c(), S;
if (Q < R.RECOB_MIN_CA) return { classe: null, motivo: "aterro de " + Q.toFixed(2).replace(".", ",") + " m abaixo de 1,0 m, o mínimo do desenho 6.2 (IPR-736, 2018)" };
for (S = 0; S < R.CLASSES_CA.length; S++) if (Q >= R.CLASSES_CA[S].min && Q <= R.CLASSES_CA[S].max) return { classe: R.CLASSES_CA[S].id, superada: true, fonte: "IPR-736, desenho 6.2 (2018, SUBSTITUÍDO pela Emenda 3 — NÃO CONFERIDO) [pdf 78]", aviso: "faixas da edição 2018, superadas pela Emenda 3 (não obtida): referência apenas, confirmar a classe no IPR-736 vigente" };
return { classe: null, motivo: "aterro de " + Q.toFixed(2).replace(".", ",") + " m acima de 8,5 m, o máximo do desenho 6.2 (IPR-736, 2018): exige cálculo específico" };
}
function O(Q, R) {
var S = c(), T = f(R, NaN);
if (!e(T)) return { classe: null, pendente: true, motivo: "pendente: informe a carga de projeto do tubo (kN/m) calculada para o recobrimento e o tipo de berço (Marston-Spangler/ABTC); a NBR 8890 dá a resistência das classes, não a carga do solo." };
for (var U = 0; U < S.NBR8890.classes.length; U++) { var V = S.NBR8890.classes[U], W = V.fissura * Q; if (W >= T) return { classe: V.id, forcaFissura: W, forcaRuptura: V.ruptura * Q, fonte: S.NBR8890.fonte, exemplarLicenciado: false }; }
return { classe: null, motivo: "carga acima da classe PA4 (" + (S.NBR8890.classes[3].fissura * Q).toFixed(0) + " kN/m): fora do que as classes do tubo cobrem; estudar outra solução (a indicação de galeria celular que havia aqui NÃO foi conferida na norma e foi retirada)." };
}
var P = { VERSAO: 2, TC_FORMULAS: i, TC_PADRAO: B, escolherMetodo: A, interpTab: q, tabValida: r, fatorFS: t, fatorFA_A: u, fatorFA_B: v, efetivos: w, tempoConcentracao: j, intensidade: k, racional: m, hut: z, vazao: C, mockusS: n, mockusD: o,
secCirc: D, secCel: E, critico: G, normal: H, entrada: I, saida: J, avaliar: K, alternativas: L, recobrimento: M, classeCA: N, classeNBR8890: O, G: h };
a.InfBueiroHid = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
