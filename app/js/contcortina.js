/*RA:95999e4513f9dc3db6f9392741e674ec:7c80b2e594cf5fe4166a961bdf9b39d6*/
(function (a) {
"use strict";
var b = 9.81, c = 0.005;
function d(M, N) { if (a[M]) return a[M]; if (typeof require === "function") { try { return require(N); } catch (O) { return null; } } return null; }
function e() { return d("NativCalc", "./nativcalc.js"); }
function f() { return d("InfContEmpuxo", "./infcontempuxo.js"); }
function g() { return d("ConcViga", "./concviga.js"); }
function h() { return d("ConcLaje", "./conclaje.js"); }
function i() { return d("InfContEstab", "./infcontestab.js"); }
function j() { return d("ConcDetalhe", "./concdetalhe.js"); }
function k(M, N) { if (M == null || M === "") return N; var O = Number(String(M).replace(",", ".")); return isFinite(O) ? O : N; }
function l(M) { return typeof M === "number" && isFinite(M); }
function m(M) { return Math.round(M * 100) / 100; }
function n(M, N) { if (!l(M)) return "-"; return M.toFixed(N == null ? 2 : N).replace(".", ","); }
var o = { diafragma: "Parede diafragma", justapostas: "Cortina de estacas justapostas ou secantes", espacadas: "Cortina de estacas espaçadas" };
function p(M) {
var N = M.H, O = M.a, P = M.FSp > 0 ? M.FSp : 1, Q = M.dmax > 0 ? M.dmax : Math.max(20, 5 * N);
var R = Math.ceil((N + Q) / c), S = [{ z: 0, p: 0, V: 0, M: 0, S: 0 }], T, U = 0, V = 0, W = 0, X = null;
for (T = 0; T < R; T++) {
var Y = T * c, Z = Y + c, _ = Y + c / 2;
var $ = M.ativo(_) + (M.agua ? M.agua(_) : 0) - (_ > N ? M.passivo(_) / P : 0);
V += U * c + $ * c * c / 2; U += $ * c; W += $ * c * _;
var aa = { z: Z, p: $, V: U, M: V, S: W };
S.push(aa);
if (Z > N + 1e-9) {
var ba = O == null ? V : W - O * U;
if (ba <= 0) { X = S.length - 1; break; }
} else if (O != null && Z > N - c && Z <= N + 1e-9 && W - O * U <= 0) {
return { ok: false, motivo: "o apoio está baixo demais: o empuxo acima dele já gira a cortina para o lado contido" };
}
}
if (X == null) return { ok: false, motivo: "não há ficha de até " + n(Q, 1) + " m que equilibre a cortina: aumente o apoio, reduza a escavação ou revise o solo" };
var ca = S[X], da = ca.z - N, ea = 0, fa = 0;
if (O == null) fa = ca.V;
else {
ea = ca.V;
if (ea < 0) return { ok: false, motivo: "o apoio ficaria tracionado: confira a posição do apoio" };
for (T = 0; T <= X; T++) { var ga = S[T]; if (ga.z > O) { ga.V -= ea; ga.M -= ea * (ga.z - O); } }
}
var ha = { M: 0, z: 0 }, ia = { M: 0, z: 0 }, ja = { V: 0, z: 0 };
for (T = 0; T <= X; T++) {
var ka = S[T];
if (ka.M > ha.M) ha = { M: ka.M, z: ka.z };
if (ka.M < ia.M) ia = { M: ka.M, z: ka.z };
if (Math.abs(ka.V) > Math.abs(ja.V)) ja = { V: ka.V, z: ka.z };
}
if (O != null) {
var la = Math.min(X, Math.round(O / c)), ma = S[la].z > O ? S[la].V + ea : S[la].V;
if (Math.abs(ma) > Math.abs(ja.V)) ja = { V: ma, z: O };
}
var na = O == null ? (M.fator > 0 ? M.fator : 1.2) : 1;
var oa = Math.round(0.05 / c), pa = [];
for (T = 0; T <= X; T += oa) pa.push(S[T]);
if (pa[pa.length - 1] !== S[X]) pa.push(S[X]);
return { ok: true, D0: da, fator: na, D: da * na, T: ea, R: fa, Mmais: ha, Mmenos: ia, Vmax: ja, diagrama: pa };
}
function q(M, N, O) {
var P = [], Q = M.diagrama, R;
for (R = 0; R + 1 < Q.length; R += 2) P.push({ a: Q[R].z + N, b: Q[R + 1].z + N, sa: Q[R].sEf, sb: Q[R + 1].sEf });
return function (S) {
var T; for (T = 0; T < P.length; T++) {
var U = P[T];
if (S >= U.a - 1e-9 && S <= U.b + 1e-9) return Math.max(0, U.sa + (U.sb - U.sa) * (S - U.a) / Math.max(1e-9, U.b - U.a));
}
return 0;
};
}
function r(M) { return M.map(function (N, O) { return { nome: N.nome, topo: O ? -N.topo : null, gamma: N.gamma, gsat: N.gsat, c: N.c, phi: N.phi }; }); }
function s(M, N) { var O, P = M[0]; for (O = 1; O < M.length; O++) if (N >= M[O].topo - 1e-9) P = M[O]; return P; }
function t(M, N) {
var O = (M || []).map(function (Q, R) { return { nome: String(Q && Q.nome || "camada " + (R + 1)), topo: R ? k(Q && Q.topo, null) : 0, gamma: k(Q && Q.gamma, null), gsat: k(Q && Q.gsat, null), c: k(Q && Q.c, null), phi: k(Q && Q.phi, null) }; });
var P; for (P = 1; P < O.length; P++) { if (O[P].topo == null || O[P].topo <= O[P - 1].topo) N.push("Informe a profundidade do topo da camada \"" + O[P].nome + "\" (maior que a da camada de cima)."); }
if (!O.length) N.push("Informe ao menos uma camada de solo.");
O.forEach(function (Q) { if (Q.gamma == null || Q.phi == null || Q.c == null) N.push("Camada \"" + Q.nome + "\": informe γ, c' e φ'."); });
return O;
}
function u(M) {
if (M.tipo === "diafragma") return { s: 1, acima: 1, ativo: 1, agua: 1, passivo: function () { return 1; }, unidade: "por metro de parede" };
if (M.tipo === "justapostas") return { s: M.s, acima: M.s, ativo: M.s, agua: M.s, passivo: function () { return M.s; }, unidade: "por estaca" };
return { s: M.s, acima: M.s, ativo: M.diam, agua: M.diam, passivo: function (N) { var O = Math.max(1, Math.min(0.08 * N, 3)); return Math.min(M.s, O * M.diam); }, unidade: "por estaca" };
}
function v(M, N, O, P, Q, R) {
var S = M / 2 - N - O / 10 - P / 20, T = Math.PI * Math.pow(P / 10, 2) / 4, U = [], V;
for (V = 0; V < Q; V++) { var W = 2 * Math.PI * (V + (R ? 0.5 : 0)) / Q; U.push({ y: S * Math.cos(W), x: S * Math.sin(W), As: T }); }
return U;
}
function w(M, N, O) {
var P = M / 2, Q = 200, R = 2 / 1000, S = 3.5 / 1000, T = 10 / 1000, U = 0.85 * (O.etaC || 1) * O.fcd, V;
var W = 0; N.forEach(function (ea) { W = Math.max(W, P - ea.y); });
function X(ea) { if (ea <= 0) return 0; return ea >= R ? U : U * (1 - Math.pow(1 - ea / R, 2)); }
function Y(ea) { var fa = ea * O.Es; return fa > O.fyd ? O.fyd : (fa < -O.fyd ? -O.fyd : fa); }
function Z(ea) {
var fa = S / (S + T) * W, ga = ea >= fa ? S : T * ea / (W - ea);
function ha(oa) { return ga * (ea - (P - oa)) / ea; }
var ia = 0, ja = 0, ka = M / Q;
for (V = 0; V < Q; V++) { var la = -P + (V + 0.5) * ka, ma = 2 * Math.sqrt(Math.max(0, P * P - la * la)), na = X(ha(la)) * ma * ka; ia += na; ja += na * la; }
N.forEach(function (oa) { var pa = Y(ha(oa.y)) * oa.As; ia += pa; ja += pa * oa.y; });
return { N: ia, M: ja };
}
var _ = 1e-3, $ = M, aa, ba = null;
for (aa = 0; aa < 60; aa++) { var ca = (_ + $) / 2; ba = Z(ca); if (ba.N > 0) $ = ca; else _ = ca; }
var da = (_ + $) / 2; ba = Z(da);
return { M: ba.M, x: da, N: ba.N };
}
function x(M, N, O, P, Q) {
var R = Math.PI * M * M / 4, S = Math.PI * Math.pow(M, 3) / 32, T = 0.8 * S * Q.fctkSup, U = Math.max(P, T);
var V = 0.0015 * R, W = 0.04 * R, X = [10, 12.5, 16, 20, 25, 32], Y = null, Z = Infinity, _, $;
for (_ = 0; _ < X.length; _++) {
var aa = X[_], ba = Math.PI * Math.pow(aa / 10, 2) / 4, ca = M / 2 - N - O / 10 - aa / 20;
if (ca <= 0) continue;
for ($ = 6; $ <= 40; $++) {
var da = $ * ba, ea = 2 * ca * Math.sin(Math.PI / $) - aa / 10;
if (ea < Math.max(2, aa / 10)) break;
if (da < V) continue;
if (da > W) break;
if (da * (1 + 0.01 * $) >= Z) break;
var fa = w(M, v(M, N, O, aa, $, false), Q), ga = w(M, v(M, N, O, aa, $, true), Q);
var ha = fa.M < ga.M ? fa : ga;
if (ha.M >= U) { Z = da * (1 + 0.01 * $); Y = { phi: aa, n: $, As: da, MRd: ha.M, x: ha.x, Mmin: T, Md: P, livre: ea }; break; }
}
}
return Y || { falha: true, Mmin: T, Md: P, motivo: "a estaca Ø" + n(M, 0) + " cm não resiste nem com a armadura máxima: aumente o diâmetro ou reduza o espaçamento" };
}
function y(M, N, O) {
var P = O.tipo, Q = O.esp, R = O.diam;
var S = k(N.fck, 25), T = k(N.cob, 7), U = k(N.gammaF, 1.4), V = k(N.gammaC, null), W = k(N.phiT, 6.3);
var X = g().material(S, 500, { gammaC: V != null ? V : 1.4 });
if (!X.ok) return { erro: X.motivo };
if (V == null) M.pendencia("γc do concreto moldado no terreno: usado 1,4 (NBR 6118). A NBR 6122 pode exigir γc maior para fundação escavada; confira e informe.");
var Y = { fck: S, cob: T, gammaF: U, gammaC: X.gammaC };
var Z = Math.abs(O.Vmax.V), _ = U * Z;
if (P === "diafragma") {
var $ = Q * 100, aa = [];
[{ nome: "face do solo", M: O.Mmais.M, z: O.Mmais.z }, { nome: "face da escavação", M: -O.Mmenos.M, z: O.Mmenos.z }].forEach(function (ma) {
var na = U * ma.M * 100, oa = $ - T - 1.6 / 2 - 0.8, pa = g().asMin({ bw: 100, h: $, d: oa }, X), qa = g().flexao({ bw: 100, h: $, d: oa }, na, X);
if (!qa.ok || qa.dupla) {
var ra = 0.45 * oa, sa = 0.85 * (X.etaC || 1) * X.fcd * 100 * 0.8 * ra * (oa - 0.4 * ra) / 100;
M.ver("Flexão (" + ma.nome + "): Md ≤ momento limite da seção (x/d = 0,45)", na / 100, sa, "kN·m/m", { norma: "NBR 6118", item: "14.6.4.3", obs: "aumente a espessura ou o fck" }); return;
}
var ta = Math.max(qa.As, pa.As), ua = B(ta);
aa.push({ nome: ma.nome, Md: na / 100, z: ma.z, d: oa, As: ta, AsMin: pa.As, barra: ua, x: qa.x, xd: qa.x / oa });
M.ver("Flexão (" + ma.nome + "): linha neutra x/d ≤ 0,45", qa.x / oa, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3", obs: "Md = " + n(na / 100, 1) + " kN·m/m (γf = " + n(U) + "), d = " + n(oa, 1) + " cm" });
if (ua) M.ver("Flexão (" + ma.nome + "): As necessária ≤ As adotada", ta, ua.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5.2.1", obs: "Ø" + n(ua.phi, ua.phi % 1 ? 1 : 0) + " c/" + n(ua.s, 1) + " cm" });
else M.ver("Flexão (" + ma.nome + "): há barra que atende", ta, 0, "cm²/m", { norma: "NBR 6118" });
});
Y.faces = aa;
var ba = $ - T - 1.6;
var ca = aa.reduce(function (ma, na) { return Math.min(ma, na.barra ? na.barra.As : na.As); }, Infinity);
var da = h() && aa.length ? h().cortante(Z, U, 1, ca, ba, X) : null;
if (da && da.ok) { M.ver("Cortante: VSd ≤ VRd1 (sem estribo)", _, da.Vrd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: "Vk = " + n(Z, 1) + " kN/m a " + n(O.Vmax.z) + " m" + (O.obsV || "") }); Y.estribo = null; }
else {
var ea = g().cisalhamento({ bw: 100, d: ba }, _, X);
if (!ea.ok) M.ver("Cortante: VSd ≤ VRd2", _, ea.VRd2, "kN/m", { norma: "NBR 6118", item: "17.4.2.2" });
else { M.ver("Cortante: VSd ≤ VRd2 (com estribos)", _, ea.VRd2, "kN/m", { norma: "NBR 6118", item: "17.4.2.2" }); Y.estribo = { AswS: ea.AswS, smax: ea.smax, governa: ea.governa }; M.aviso("Parede diafragma: prever estribos com Asw/s ≥ " + n(ea.AswS, 2) + " cm²/m² por metro de parede."); }
}
} else {
var fa = Math.max(O.Mmais.M, -O.Mmenos.M), ga = U * fa * 100;
var ha = x(R * 100, T, W, ga, X);
Y.estaca = ha; Y.Md = ga / 100; Y.Mk = fa;
if (ha.falha) M.ver("Flexão da estaca: Md ≤ MRd", ga / 100, w(R * 100, v(R * 100, T, W, 25, 12), X).M / 100, "kN·m", { norma: "NBR 6118", item: "17.2.2", obs: ha.motivo });
else M.ver("Flexão da estaca: Md ≤ MRd", Math.max(ga, ha.Mmin) / 100, ha.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17.2.2 e 17.3.5.2.1", obs: ha.n + " Ø" + n(ha.phi, ha.phi % 1 ? 1 : 0) + " · As = " + n(ha.As, 1) + " cm²" + (ha.Mmin > ga ? " · governa o momento mínimo" : "") });
var ia = R * 100 / Math.SQRT2, ja = ia - 3, ka = g().cisalhamento({ bw: ia, d: ja }, _, X);
if (!ka.ok) M.ver("Cortante da estaca: VSd ≤ VRd2", _, ka.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: "seção quadrada inscrita (aproximação)" });
else {
var la = g().escolherEstribo(ka.AswS, ia, Math.min(ka.smax, 20), {});
Y.estribo = la.ok ? la : null; Y.AswS = ka.AswS;
M.ver("Cortante da estaca: VSd ≤ VRd2", _, ka.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: "seção quadrada inscrita de " + n(ia, 1) + " cm (aproximação); " + (la.ok ? "estribo em hélice Ø" + n(la.phi, 1) + " passo " + n(la.s, 1) + " cm" : la.motivo) });
if (!la.ok) M.ver("Cortante: há estribo que atende", 1, 0, "", {});
}
if (P === "espacadas") M.aviso("Entre as estacas espaçadas, o solo precisa de fechamento (concreto projetado, pranchas) calculado à parte.");
}
return Y;
}
function z(M) {
M = M || {};
var N = function (Ja) { return { ok: false, motivo: Ja }; };
if (!e() || !f() || !g()) return N("módulos de cálculo não carregados");
var O = o[M.tipo] ? M.tipo : "diafragma", P = [];
var Q = k(M.H, NaN), R = M.apoio === "escora" ? "escora" : "balanco", S = R === "escora" ? k(M.a, NaN) : null;
var T = k(M.esp, NaN) / 100, U = k(M.diam, NaN) / 100, V = k(M.s, NaN) / 100, W = k(M.q, 0), X = k(M.FSp, NaN);
if (!(Q > 0)) return N("Informe a altura escavada H (m).");
if (O === "diafragma") { if (!(T >= 0.2)) return N("Informe a espessura da parede diafragma (cm)."); }
else {
if (!(U >= 0.2)) return N("Informe o diâmetro da estaca (cm).");
if (!(V > 0)) return N("Informe a distância entre eixos das estacas (cm).");
if (O === "espacadas" && V <= U) return N("Estacas espaçadas precisam de distância entre eixos maior que o diâmetro. Use \"justapostas ou secantes\".");
if (O === "justapostas" && V > 1.2 * U) return N("Com a distância entre eixos acima de 1,2 diâmetro as estacas não são justapostas: use \"espaçadas\".");
}
if (R === "escora" && !(S >= 0 && S < Q)) return N("Informe a profundidade do apoio, entre o topo e o fundo da escavação (m).");
if (!(X >= 1)) return N("Informe o fator de segurança do empuxo passivo (≥ 1,0), critério do projetista.");
var Y = t(M.camadas, P); if (P.length) return N(P.join(" "));
var Z = k(M.na, null), _ = k(M.naf, null);
if (_ == null || _ < Q) _ = Q;
if (Z != null && Y.some(function (Ja) { return Ja.gsat == null; })) return N("Há nível d'água: informe o γ saturado de todas as camadas.");
var $ = Math.max(20, 5 * Q), aa = { s: V, diam: U, tipo: O }, ba = u(aa);
var ca = f(), da = r(Y), ea = "rankine";
var fa = ca.calcular({ teoria: ea, modo: "ativo", cotaTopo: 0, cotaBase: -(Q + $), camadas: da, nivelAgua: Z != null ? -Z : null, q: W, desprezarCoesao: M.desprezarCoesao !== false });
if (!fa.ok) return N((fa.pendencias || []).join(" "));
var ga = ca.calcular({ teoria: ea, modo: "passivo", cotaTopo: -Q, cotaBase: -(Q + $), camadas: da, nivelAgua: Z != null ? -_ : null, q: 0, desprezarCoesao: !!M.desprezarCoesaoPassivo });
if (!ga.ok) return N((ga.pendencias || []).join(" "));
var ha = q(fa, 0), ia = q(ga, Q);
function ja(Ja) { if (Z == null) return 0; return b * (Math.max(0, Ja - Z) - Math.max(0, Ja - _)); }
function ka(Ja, Ka) {
if (Ja <= Q) return ba.acima;
if (Ka === "ativo") return ba.ativo;
if (Ka === "agua") return ba.agua;
return ba.passivo(s(Y, Ja).phi);
}
var la = p({
H: Q, a: S, FSp: X, dmax: $, fator: 1.2,
ativo: function (Ja) { return ha(Ja) * ka(Ja, "ativo"); },
passivo: function (Ja) { return ia(Ja) * ka(Ja, "passivo"); },
agua: Z == null ? null : function (Ja) { return ja(Ja) * ka(Ja, "agua"); }
});
if (!la.ok) return N(la.motivo);
var ma = e().novo("contcortina"), na = la.D, oa = k(M.ficha, null), pa = oa != null && oa > 0 ? oa : Math.ceil(na * 10 - 1e-9) / 10;
ma.premissa("Tipo", o[O] + (O === "diafragma" ? ", espessura " + n(T * 100, 0) + " cm" : ", Ø" + n(U * 100, 0) + " cm a cada " + n(V * 100, 0) + " cm"), "projetista");
ma.premissa("Escavação", "H = " + n(Q) + " m" + (R === "escora" ? ", apoio (estronca) a " + n(S) + " m do topo" : ", em balanço"), "projetista");
ma.premissa("Empuxo", "Rankine; ativo atrás, passivo na frente ÷ " + n(X) + (M.desprezarCoesao !== false ? "; coesão desprezada no ativo" : ""), "InfContEmpuxo (Gerscovich 2010)");
ma.premissa("Método", R === "balanco" ? "simplificado em balanço: ficha = 1,2·D0" : "apoio único, extremidade livre (free earth)", "Caltrans Trenching and Shoring Manual, cap. 7 e 8");
if (W) ma.premissa("Sobrecarga", "q = " + n(W) + " kPa em toda a profundidade", "projetista");
Y.forEach(function (Ja, Ka) { ma.premissa("Camada " + (Ka + 1) + " (" + Ja.nome + ")", (Ka ? "abaixo de " + n(Ja.topo) + " m · " : "") + "γ " + n(Ja.gamma, 1) + (Ja.gsat != null ? " / γsat " + n(Ja.gsat, 1) : "") + " kN/m³ · c' " + n(Ja.c, 1) + " kPa · φ' " + n(Ja.phi, 1) + "°", "sondagem / projetista"); });
if (Z != null) ma.premissa("Água", "atrás a " + n(Z) + " m, na frente a " + n(_) + " m do topo (hidrostática, sem rede de fluxo)", "projetista");
ma.ver("Ficha necessária ≤ ficha adotada", na, pa, "m", { fonte: "Caltrans, cap. 7", obs: R === "balanco" ? "D0 = " + n(la.D0) + " m; ficha = 1,2·D0" : "D = " + n(la.D0) + " m (FS no passivo)" });
if (oa != null && oa > 0 && oa < na) ma.aviso("A ficha adotada é menor que a necessária.");
if (Z != null && _ - Z > 0.05) {
var qa = _ - Z, ra = s(Y, Q + 0.01), sa = (ra.gsat - b) / b, ta = qa / (qa + 2 * pa), ua = k(M.fsPiping, null);
if (ua == null) { ma.pendencia("Informe o FS mínimo à ruptura hidráulica (piping) no fundo. Calculado: " + n(sa / ta) + "."); }
else ma.ver("Ruptura hidráulica: FS mínimo ≤ FS (i crítico ÷ i médio)", ua, sa / ta, "", { fonte: "gradiente médio Δh/(Δh + 2D): aproximação", soAviso: false });
ma.aviso("Ruptura hidráulica calculada com o gradiente MÉDIO; junto à parede o gradiente de saída é maior. Confira com rede de fluxo quando houver água.");
}
var va = s(Y, Q + 0.01);
if (va.phi < 1) ma.pendencia("Argila saturada no fundo (φ = 0): o levantamento de fundo (basal heave) não é calculado aqui. Verifique à parte.");
var wa = null;
if (i()) {
var xa = O === "diafragma" ? T : U, ya = 0, za = -(Q + pa), Aa = 2 * Q + pa + 4, Ba = 3 * Q + pa + 6;
var Ca = [-Aa, -Q, -xa / 2, -Q, -xa / 2, ya, Ba, ya];
var Da = i().modelo({
perfil: Ca, camadas: r(Y).map(function (Ja) { return Ja; }),
agua: Z != null ? { modo: "piezo", pts: [-Aa, -_, -xa / 2, -_, xa / 2, -Z, Ba, -Z] } : { modo: "nenhum" },
sobrecarga: W > 0 ? [{ q: W, x0: xa / 2, x1: Ba }] : [],
blocos: [{ poly: [[-xa / 2, za], [xa / 2, za], [xa / 2, 0], [-xa / 2, 0]], gamma: 25 }], fundo: za - (Q + pa), trinca: i().opcaoTrinca(M.trinca).trinca, trincaAgua: i().opcaoTrinca(M.trinca).trincaAgua
});
if (Da.ok) { var Ea = i().buscar(Da, "bishop", { fatias: 30, nRaios: 22 }); if (Ea.ok) { wa = Ea; ma.premissa("Trinca de tração (ruptura global)", i().textoTrinca(M.trinca, Ea), "Rankine"); } }
}
var Fa = k(M.fsGlobal, null);
if (!wa) ma.pendencia("Estabilidade global não calculada para este caso.");
else if (Fa == null) ma.pendencia("Informe o FS mínimo de estabilidade global. Calculado (Bishop): " + n(wa.FS) + ".");
else ma.ver("Estabilidade global (Bishop): FS mínimo ≤ FS calculado", Fa, wa.FS, "", { fonte: M.fonteFS || "Bishop (1955)", obs: "círculos que passam por baixo da ponta" });
var Ga = y(ma, M, { tipo: O, esp: T, diam: U, s: V, Mmais: la.Mmais, Mmenos: la.Mmenos, Vmax: la.Vmax, obsV: R === "balanco" ? " (inclui a reação concentrada em O do método simplificado, a favor da segurança)" : "" });
if (Ga.erro) return N(Ga.erro);
if (Q + pa > 11.9) ma.aviso("Barras com mais de 12 m: prever emendas (não calculadas aqui).");
if (R === "escora") ma.aviso("A estronca e a viga de distribuição (longarina) não são dimensionadas aqui: use a força de apoio informada.");
ma.pendencia("Deslocamentos da cortina e recalques nos vizinhos não são calculados.");
ma.aviso("Vale para a fase final, com a escavação completa" + (R === "escora" ? " e a estronca instalada. A fase antes da estronca (em balanço) precisa ser verificada à parte." : "."));
var Ha = ma.fechar();
var Ia = O === "diafragma" ? 1 : V;
Ha.tipo = O; Ha.nome = o[O]; Ha.H = Q; Ha.a = S; Ha.apoio = R; Ha.esp = T; Ha.diam = U; Ha.s = V; Ha.q = W;
Ha.camadas = Y; Ha.na = Z; Ha.naf = _; Ha.FSp = X; Ha.ficha = { D0: la.D0, necessaria: na, adotada: pa };
Ha.esforcos = { T: la.T, R: la.R, Mmais: la.Mmais, Mmenos: la.Mmenos, Vmax: la.Vmax, unidade: ba.unidade, porMetro: Ia, TporMetro: la.T / Ia };
Ha.diagrama = la.diagrama; Ha.secao = Ga; Ha.global = wa ? { FS: wa.FS, circulo: wa.circulo, xa: wa.xa, xb: wa.xb, trinca: wa.trinca || null } : null;
return Ha;
}
var A = [8, 10, 12.5, 16, 20, 25];
function B(M) {
var N, O;
for (N = 0; N < A.length; N++) {
var P = Math.PI * Math.pow(A[N] / 10, 2) / 4;
O = Math.floor(Math.min(20, P * 100 / M) * 2) / 2;
if (O >= 8) return { phi: A[N], s: O, As: P * 100 / O };
}
return null;
}
function C(M, N) {
var O = j(); if (!O) return null;
var P = N > 0 ? N : 3, Q = M.H + M.ficha.adotada, R = [], S = M.secao, T = S.cob / 100;
if (M.tipo === "diafragma") {
var U = (Q - 2 * T) * 100;
(S.faces || []).forEach(function (aa, ba) { if (!aa.barra) return; var ca = Math.ceil(P / (aa.barra.s / 100)) + 1; R.push({ id: "N" + (ba + 1), elemento: "Parede", nome: "vertical, " + aa.nome, phi: aa.barra.phi, qtd: ca, comprimentoCm: Math.round(U) }); });
var V = Math.ceil(Q / 0.2) + 1;
R.push({ id: "N3", elemento: "Parede", nome: "horizontal nas duas faces (construtiva Ø10 c/20)", phi: 10, qtd: 2 * V, comprimentoCm: Math.round((P - 2 * T) * 100) });
} else {
var W = S.estaca, X = Math.max(1, Math.round(P / M.s)), Y = (M.diam * 100) / 2 - S.cob;
if (W && !W.falha) R.push({ id: "N1", elemento: "Estacas", nome: "longitudinal (40 cm de arranque na viga de coroamento)", phi: W.phi, qtd: W.n * X, comprimentoCm: Math.round((Q - T) * 100 + 40) });
var Z = S.estribo;
if (Z) { var _ = Math.ceil((Q * 100) / Z.s), $ = Math.round(_ * Math.sqrt(Math.pow(2 * Math.PI * Y, 2) + Z.s * Z.s)); R.push({ id: "N2", elemento: "Estacas", nome: "estribo em hélice", phi: Z.phi, qtd: X, comprimentoCm: $ }); }
}
if (!R.length) return null;
return O.tabelaAco(R.map(function (aa) { return { id: aa.id, elemento: aa.elemento, nome: aa.nome, aco: "CA-50", phi: aa.phi, qtd: aa.qtd, comprimentoCm: aa.comprimentoCm, totalM: m(aa.qtd * aa.comprimentoCm / 100) }; }));
}
function D(M, N) {
var O = N > 0 ? N : 3, P = M.H + M.ficha.adotada;
if (M.tipo === "diafragma") return M.esp * P * O;
return Math.max(1, Math.round(O / M.s)) * Math.PI * M.diam * M.diam / 4 * P;
}
var E = ["#b08a5a", "#9c7450", "#c2a06e", "#8d6a48", "#a98f66", "#7f6043"];
function F(M, N, O, P) { return [[M, O], [N, O], [N, P], [M, P]]; }
function G(M) {
var N = M.H * 100, O = M.ficha.adotada * 100, P = M.tipo !== "diafragma", Q = P ? M.s * 100 : 0, R = P ? M.diam * 100 : 0;
var S = P ? Math.max(3, Math.min(9, Math.round(300 / Q))) : 0, T = P ? S * Q : 300, U = P ? R : M.esp * 100, V = -T / 2, W = T / 2;
var X = Math.max(200, 0.6 * N, M.ladoSolo || 0), Y = [], Z = [], _, $;
var aa = -(N + O), ba = aa - Math.max(50, 0.1 * (N + O));
M.camadas.forEach(function (ya, za) {
var Aa = za ? -ya.topo * 100 : 0, Ba = za + 1 < M.camadas.length ? -M.camadas[za + 1].topo * 100 : ba;
Aa = Math.min(Aa, 0); Ba = Math.max(Ba, ba); if (Aa - Ba < 1) return;
Y.push({ tipo: "perfil", pontos: F(-U / 2 - X, -U / 2, Ba, Aa), z0: V, z1: 0, grupo: "solo", cor: E[za % E.length], opacidade: 0.55 });
var Ca = Math.min(Aa, -N); if (Ca - Ba > 1) Y.push({ tipo: "perfil", pontos: F(U / 2, U / 2 + X, Ba, Ca), z0: V, z1: 0, grupo: "solo", cor: E[za % E.length], opacidade: 0.55 });
});
if (M.na != null) Y.push({ tipo: "perfil", pontos: F(-U / 2 - X, -U / 2, aa, -M.na * 100), z0: V + 1, z1: -1, grupo: "solo", cor: "#2e7dd1", opacidade: 0.3 });
if (!P) Y.push({ tipo: "perfil", pontos: F(-U / 2, U / 2, aa, 0), z0: V, z1: W, grupo: "concreto" });
else for (_ = 0; _ < S; _++) Y.push({ tipo: "cilindro", cx: 0, cz: V + Q * (_ + 0.5), r: R / 2, y0: aa, y1: 0, grupo: "concreto" });
var ca = M.secao, da = ca.cob;
if (!P) (ca.faces || []).forEach(function (ya) {
if (!ya.barra) return; var za = ya.nome === "face do solo" ? -U / 2 + da + 1 : U / 2 - da - 1;
for (var Aa = V + 5; Aa <= W - 5 + 1e-6; Aa += ya.barra.s) Z.push({ pontos: [[za, aa + da, Aa], [za, -da, Aa]], phi: ya.barra.phi / 10, grupo: "armadura" });
}); else if (ca.estaca && !ca.estaca.falha) {
var ea = ca.estaca, fa = v(R, da, 6.3, ea.phi, ea.n, false);
for (_ = 0; _ < S; _++) {
var ga = V + Q * (_ + 0.5);
fa.forEach(function (ya) { Z.push({ pontos: [[ya.y, aa + da, ga + ya.x], [ya.y, -da + 40, ga + ya.x]], phi: ea.phi / 10, grupo: "armadura" }); });
var ha = ca.estribo; if (!ha) continue;
var ia = R / 2 - da - ha.phi / 20, ja = Math.max(ha.s, 8), ka = Math.ceil((N + O) / ja), la = [];
for ($ = 0; $ <= ka * 10; $++) { var ma = 2 * Math.PI * $ / 10, na = aa + da + ja * $ / 10; if (na > -da) break; la.push([ia * Math.cos(ma), na, ga + ia * Math.sin(ma)]); }
Z.push({ pontos: la, phi: ha.phi / 10, grupo: "armadura" });
}
}
var oa = [], pa = [];
if (M.apoio === "escora") {
var qa = -M.a * 100;
[V + T * 0.25, V + T * 0.75].forEach(function (ya) { Y.push({ tipo: "perfil", pontos: F(U / 2, U / 2 + X, qa - 10, qa + 10), z0: ya - 10, z1: ya + 10, grupo: "pilar", cor: "#55606b", opacidade: 1 }); });
Y.push({ tipo: "perfil", pontos: F(U / 2, U / 2 + 12, qa - 15, qa + 15), z0: V, z1: W, grupo: "pilar", cor: "#55606b", opacidade: 1 });
pa.push({ x: U / 2 + X, y: qa + 30, z: V + T * 0.75, texto: "estronca " + n(M.esforcos.TporMetro, 0) + " kN/m" });
}
var ra = M.diagrama, sa = M.esforcos.porMetro, ta = 0; ra.forEach(function (ya) { ta = Math.max(ta, Math.abs(ya.p / sa)); });
if (ta > 0) {
var ua = X * 0.8 / ta, va = [[-U / 2, 0]], wa = [[U / 2, -N]];
ra.forEach(function (ya) { var za = ya.p / sa, Aa = -ya.z * 100; if (ya.z > M.ficha.adotada + M.H) return; if (za > 0) va.push([-U / 2 - za * ua, Aa]); else if (ya.z >= M.H && za < 0) wa.push([U / 2 - za * ua, Aa]); });
var xa = va[va.length - 1]; va.push([-U / 2, xa[1]]);
if (va.length > 3) Y.push({ tipo: "perfil", pontos: va, z0: 2, z1: 6, grupo: "pressao", cor: "#d9534f", opacidade: 0.75 });
if (wa.length > 2) { wa.push([U / 2, wa[wa.length - 1][1]]); Y.push({ tipo: "perfil", pontos: wa, z0: 2, z1: 6, grupo: "pressao", cor: "#2e7dd1", opacidade: 0.75 }); }
}
if (M.q > 0) for (_ = 0; _ < 3; _++) oa.push({ x: -U / 2 - X * (0.2 + 0.3 * _), y: 0, z: V + T * 0.1, texto: _ === 1 ? "q = " + n(M.q, 1) + " kPa" : "" });
return { solidos: Y, barras: Z, cargas: oa, rotulos: pa, alturaPeca: N + O };
}
function H(M) { return [{ titulo: "Corte com o diagrama líquido de pressões", svg: I(M) }, { titulo: "Momento fletor e força cortante (" + M.esforcos.unidade + ")", svg: J(M) }]; }
function I(M) {
var N = M.H, O = M.ficha.adotada, P = N + O, Q = 640, R = 460, S = 30, T = 300, U = (M.tirantes || []).reduce(function (fa, ga) { return Math.max(fa, (ga.Lf + (ga.Lb || 3)) * Math.cos(M.incl * Math.PI / 180)); }, 0),
V = Math.min((R - 2 * S) / (P * 1.08), U ? (T - 20) / U : Infinity), W = function (fa) { return S + fa * V; };
var X = M.tipo === "diafragma" ? M.esp : M.diam, Y = Math.max(6, X * V), Z = [];
Z.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Q + " " + R + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
var _ = [];
M.camadas.forEach(function (fa, ga) {
var ha = ga ? fa.topo : 0, ia = ga + 1 < M.camadas.length ? M.camadas[ga + 1].topo : P * 1.06; if (ha >= P * 1.06) return; ia = Math.min(ia, P * 1.06);
Z.push('<rect x="10" y="' + W(ha) + '" width="' + (T - 10) + '" height="' + (W(ia) - W(ha)) + '" fill="' + E[ga % E.length] + '" opacity="0.3"/>');
var ja = Math.max(ha, N); if (ia > ja) Z.push('<rect x="' + (T + Y) + '" y="' + W(ja) + '" width="' + (Q - 10 - T - Y) + '" height="' + (W(ia) - W(ja)) + '" fill="' + E[ga % E.length] + '" opacity="0.3"/>');
_.push('<text x="16" y="' + (W(ha) + 14) + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + K(fa.nome) + "</text>");
});
var $ = M.diagrama, aa = 0, ba = M.esforcos.porMetro; $.forEach(function (fa) { aa = Math.max(aa, Math.abs(fa.p / ba)); });
var ca = 150 / Math.max(aa, 1e-9), da = [T + "," + W(0)], ea = [(T + Y) + "," + W(N)];
$.forEach(function (fa) { if (fa.z > P) return; var ga = fa.p / ba; if (ga > 0) da.push((T - ga * ca) + "," + W(fa.z)); else if (fa.z >= N) ea.push((T + Y - ga * ca) + "," + W(fa.z)); });
da.push(T + "," + da[da.length - 1].split(",")[1]); ea.push((T + Y) + "," + ea[ea.length - 1].split(",")[1]);
Z.push('<polygon points="' + da.join(" ") + '" fill="#d9534f" opacity="0.35" stroke="#a3201a"/>');
Z.push('<polygon points="' + ea.join(" ") + '" fill="#2e7dd1" opacity="0.3" stroke="#1b4f8a"/>');
Z.push('<rect x="' + T + '" y="' + W(0) + '" width="' + Y + '" height="' + (W(P) - W(0)) + '" fill="#b7bcc2" stroke="#33404d"/>');
Z.push('<line x1="10" y1="' + W(0) + '" x2="' + T + '" y2="' + W(0) + '" stroke="#5a4632"/><line x1="' + (T + Y) + '" y1="' + W(N) + '" x2="' + (Q - 10) + '" y2="' + W(N) + '" stroke="#5a4632"/>');
if (M.na != null) Z.push('<line x1="10" y1="' + W(M.na) + '" x2="' + T + '" y2="' + W(M.na) + '" stroke="#2e7dd1" stroke-dasharray="6 3"/><text x="70" y="' + (W(M.na) - 4) + '" fill="#1b4f8a">NA ' + n(M.na) + " m</text>");
if (M.apoio === "escora") Z.push('<line x1="' + (T + Y) + '" y1="' + W(M.a) + '" x2="' + (Q - 60) + '" y2="' + W(M.a) + '" stroke="#55606b" stroke-width="6"/><text x="' + (T + Y + 8) + '" y="' + (W(M.a) - 8) + '">apoio a ' + n(M.a) + " m · T = " + n(M.esforcos.TporMetro, 1) + " kN/m</text>");
(M.tirantes || []).forEach(function (fa) {
var ga = Math.sin(M.incl * Math.PI / 180), ha = Math.cos(M.incl * Math.PI / 180), ia = fa.Lf, ja = fa.Lb || 3, ka = T - ia * ha * V, la = W(fa.z) + ia * ga * V, ma = ka - ja * ha * V, na = la + ja * ga * V;
Z.push('<line x1="' + (T + Y) + '" y1="' + W(fa.z) + '" x2="' + ka + '" y2="' + la + '" stroke="#33404d" stroke-width="2"/><line x1="' + ka + '" y1="' + la + '" x2="' + ma + '" y2="' + na + '" stroke="#33404d" stroke-width="7" stroke-linecap="round"/>');
Z.push('<text x="' + (T + Y + 8) + '" y="' + (W(fa.z) + 4) + '">T' + fa.nivel + ": " + n(fa.T, 0) + " kN · livre " + n(fa.Lf, 1) + " m" + (fa.Lb != null ? " + bulbo " + n(fa.Lb, 1) + " m" : "") + "</text>");
});
Z.push('<text x="' + (Q - 12) + '" y="' + (W(N) - 6) + '" text-anchor="end">fundo da escavação (H = ' + n(N) + " m)</text>");
Z.push('<text x="' + (T + Y + 8) + '" y="' + (W(P) - 4) + '">ficha D = ' + n(O) + " m</text>");
if (M.q > 0) Z.push('<text x="' + (T - 8) + '" y="' + (W(0) - 8) + '" text-anchor="end">q = ' + n(M.q, 1) + " kPa</text>");
Z.push(_.join("") + "</svg>"); return Z.join("");
}
function J(M) {
var N = M.H + M.ficha.adotada, O = 640, P = 420, Q = 34, R = (P - 2 * Q) / N, S = function (X) { return Q + X * R; }, T = M.diagrama, U = [];
var V = 0, W = 0; T.forEach(function (X) { V = Math.max(V, Math.abs(X.M)); W = Math.max(W, Math.abs(X.V)); });
U.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + O + " " + P + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
[["M", V, 160, "#a3201a", "Momento (kN·m)"], ["V", W, 480, "#1b4f8a", "Cortante (kN)"]].forEach(function (X) {
var Y = X[2], Z = 130 / Math.max(X[1], 1e-9), _ = [Y + "," + S(0)], $ = 0;
T.forEach(function (ba) { if (ba.z > N) return; _.push((Y + ba[X[0]] * Z) + "," + S(ba.z)); $ = ba.z; });
_.push(Y + "," + S($));
U.push('<polygon points="' + _.join(" ") + '" fill="' + X[3] + '" opacity="0.2" stroke="' + X[3] + '"/>');
U.push('<line x1="' + Y + '" y1="' + S(0) + '" x2="' + Y + '" y2="' + S(N) + '" stroke="#33404d"/><text x="' + Y + '" y="18" text-anchor="middle" font-weight="bold">' + X[4] + "</text>");
U.push('<line x1="' + (Y - 140) + '" y1="' + S(M.H) + '" x2="' + (Y + 140) + '" y2="' + S(M.H) + '" stroke="#5a4632" stroke-dasharray="4 3"/>');
var aa = null; T.forEach(function (ba) { if (!aa || Math.abs(ba[X[0]]) > Math.abs(aa[X[0]])) aa = ba; });
U.push('<text x="' + (Y + (aa[X[0]] >= 0 ? 6 : -6)) + '" y="' + (S(aa.z) - 4) + '" text-anchor="' + (aa[X[0]] >= 0 ? "start" : "end") + '">' + n(aa[X[0]], 1) + " a " + n(aa.z) + " m</text>");
});
U.push('<text x="' + O / 2 + '" y="' + (P - 8) + '" text-anchor="middle">linha tracejada: fundo da escavação · positivo: traciona a face do solo</text></svg>');
return U.join("");
}
function K(M) { return String(M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var L = { cena: G, figuras: H, dimensionarSecao: y, lerCamadas: t, larguras: u, funcaoDe: q, camadasEm: r, camadaNa: s, VERSAO: 1, TIPOS: o, resolver: p, calcular: z, resistenteCircular: w, barrasCirc: v, armarEstaca: x, posicoes: C, volume: D };
a.ContCortina = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
