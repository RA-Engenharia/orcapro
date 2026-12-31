/*RA:2d9e42150d74a323088fb7588b9a81fa:48501f9274b7d218d649515e76a2a5ff*/
(function (a) {
"use strict";
function b(w) { return typeof w === "number" && isFinite(w); }
function c(w) { return Array.isArray(w) ? w : []; }
function d(w) { return w == null ? "" : String(w); }
function e(w, x) { if (w == null || w === "") return x; var y = Number(String(w).replace(",", ".")); return isFinite(y) ? y : x; }
function f(w, x) { return b(w) ? (Math.round(w * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ",") : "—"; }
function g(w) { return w == null ? w : JSON.parse(JSON.stringify(w)); }
var h = "DNIT IPR-719 (Manual de Pavimentação, 2006)";
var i = {
eq: h + ", Figura 43 e equação Ht = 77,67·N^0,0482·CBR^−0,598, p. 149 (PDF 152)",
K: h + ", Tabela 31, p. 146 (PDF 149)", Rmin: h + ", Tabela 32, p. 147 (PDF 150)", ineq: h + ", p. 148 (PDF 151): inequações das camadas",
mat: h + ", p. 142 (PDF 145): classificação dos materiais", esp: h + ", p. 147 (PDF 150): espessuras de compactação e construtiva", trafego: h + ", p. 143-146 (PDF 146-149): tráfego, N e FR"
};
var j = {
cbuq: { rotulo: "Concreto betuminoso (CBUQ)", curto: "CBUQ", K: 2.0, betuminoso: true }, pre_quente: { rotulo: "Pré-misturado a quente, graduação densa", K: 1.7, betuminoso: true },
pre_frio: { rotulo: "Pré-misturado a frio, graduação densa", K: 1.4, betuminoso: true }, penetracao: { rotulo: "Betuminoso por penetração", K: 1.2, betuminoso: true },
granular: { rotulo: "Camada granular", K: 1.0, betuminoso: false }, solo_cimento_45: { rotulo: "Solo-cimento, resistência a 7 dias > 45 kg/cm²", K: 1.7, betuminoso: false },
solo_cimento_28: { rotulo: "Solo-cimento, resistência a 7 dias entre 28 e 45 kg/cm²", K: 1.4, betuminoso: false }, solo_cimento_21: { rotulo: "Solo-cimento, resistência a 7 dias entre 21 e 28 kg/cm²", K: 1.2, betuminoso: false }
};
var k = [
{ ate: 1e6, rotulo: "N ≤ 10^6", tipo: "tsd", cm: 0, texto: "Tratamentos superficiais betuminosos" },
{ ate: 5e6, rotulo: "10^6 < N ≤ 5·10^6", tipo: "revest", cm: 5.0, texto: "Revestimentos betuminosos com 5,0 cm de espessura" },
{ ate: 1e7, rotulo: "5·10^6 < N ≤ 10^7", tipo: "cbuq", cm: 7.5, texto: "Concreto betuminoso com 7,5 cm de espessura" },
{ ate: 5e7, rotulo: "10^7 < N ≤ 5·10^7", tipo: "cbuq", cm: 10.0, texto: "Concreto betuminoso com 10,0 cm de espessura" },
{ ate: Infinity, rotulo: "N > 5·10^7", tipo: "cbuq", cm: 12.5, texto: "Concreto betuminoso com 12,5 cm de espessura" }
];
var l = { cbrSubleitoMin: 2, expSubleitoMax: 2, expReforcoMax: 1, cbrSubBaseMin: 20, expSubBaseMax: 1, cbrBaseMin: 80, cbrBaseMinN5: 60, N5: 5e6, expBaseMax: 0.5, llBaseMax: 25, ipBaseMax: 6, eaMin: 30,
compMax: 20, compMin: 10, construtivaMin: 15, substituicaoM: 1.0, lencolM: 1.5 };
function m(w, x) { w = Number(w); x = Number(x); if (!b(w) || !b(x) || !(w > 0) || !(x > 0)) return null; return 77.67 * Math.pow(w, 0.0482) * Math.pow(x, -0.598); }
var n = { 20: [14.9, 29.8], 15: [18.4, 38.9], 12: [20.4, 43.5], 10: [21.9, 50.5], 8: [25.0, 59.0], 7: [26.7, 63.1], 6: [29.5, 68.4], 5: [32.8, 78.4], 4: [35.9, 88.4], 3: [40.0, 102.9], 2: [53.3, 136.4] };
function o(w, x) {
w = Number(w); x = Number(x); if (!b(w) || !b(x) || w < 1e3 || w > 1e9 || x < 2 || x > 20) return null;
var y = Object.keys(n).map(Number).sort(function (F, G) { return F - G; }), z = y[0], A = y[y.length - 1], B, C = (Math.log(w) / Math.LN10 - 3) / 6;
function D(F) { var G = n[F]; return G[0] + (G[1] - G[0]) * C; }
for (B = 0; B + 1 < y.length; B++) if (x >= y[B] - 1e-9 && x <= y[B + 1] + 1e-9) { z = y[B]; A = y[B + 1]; break; }
if (A === z) return D(z);
var E = (Math.log(x) - Math.log(z)) / (Math.log(A) - Math.log(z));
return D(z) + (D(A) - D(z)) * E;
}
function p(w) { for (var x = 0; x < k.length; x++) if (w <= k[x].ate) return k[x]; return k[k.length - 1]; }
function q(w) { var x = p(w); return { cm: x.cm, tipo: x.tipo, faixa: x.rotulo, texto: x.texto, fonte: i.Rmin }; }
function r(w, x) { x = x > 0 ? x : 1; return Math.ceil(w / x - 1e-9) * x; }
function s(w) { return Math.round(w * 100) / 100; }
function t(w, x, y, z, A) {
function B(L, M, N) { var O = { ok: L, papel: w, texto: w + ": " + M, fonte: i.mat }; if (N) Object.keys(N).forEach(function (P) { O[P] = N[P]; }); z.push(O); }
function C(L) { A.push(w + ": " + L + " não informado (ensaio do material); conferir antes de adotar."); }
var D = e(x.cbr, NaN), E = e(x.exp, NaN);
if (w === "Subleito") {
if (b(D)) B(D >= l.cbrSubleitoMin - 1e-9, "CBR " + f(D, 1) + " % (mínimo " + l.cbrSubleitoMin + " %)"); else C("CBR");
if (b(E)) B(E <= l.expSubleitoMax + 1e-9, "expansão " + f(E, 2) + " % (máximo " + l.expSubleitoMax + " %)"); else C("expansão");
} else if (w === "Reforço do subleito") {
if (b(E)) B(E <= l.expReforcoMax + 1e-9, "expansão " + f(E, 2) + " % (máximo " + l.expReforcoMax + " %, sobrecarga de 10 lb)"); else C("expansão");
} else if (w === "Sub-base") {
if (b(D)) B(D >= l.cbrSubBaseMin - 1e-9, "CBR " + f(D, 1) + " % (mínimo " + l.cbrSubBaseMin + " %)", { campo: "cbr", cbr: D, minimo: l.cbrSubBaseMin }); else C("CBR");
if (b(E)) B(E <= l.expSubBaseMax + 1e-9, "expansão " + f(E, 2) + " % (máximo " + l.expSubBaseMax + " %)"); else C("expansão");
var F = e(x.ig, NaN); if (b(F)) B(F === 0, "IG " + f(F, 0) + " (exigido 0)"); else C("índice de grupo (IG)");
} else if (w === "Base") {
var G = y <= l.N5 ? l.cbrBaseMinN5 : l.cbrBaseMin;
if (b(D)) B(D >= G - 1e-9, "CBR " + f(D, 1) + " % (mínimo " + G + " %" + (y <= l.N5 ? ", N ≤ 5·10^6, faixas granulométricas E ou F" : "") + ")", { campo: "cbr", cbr: D, minimo: G }); else C("CBR");
if (b(E)) B(E <= l.expBaseMax + 1e-9, "expansão " + f(E, 2) + " % (máximo " + l.expBaseMax + " %)"); else C("expansão");
var H = e(x.ll, NaN), I = e(x.ip, NaN), J = e(x.ea, NaN);
if (b(H) && b(I)) { var K = H <= l.llBaseMax + 1e-9 && I <= l.ipBaseMax + 1e-9; if (K) B(true, "LL " + f(H, 0) + " % e IP " + f(I, 0) + " % (máximos 25 e 6)"); else B(b(J) && J > l.eaMin, "LL " + f(H, 0) + " % / IP " + f(I, 0) + " % acima de 25 / 6: só vale com equivalente de areia > 30" + (b(J) ? " (EA " + f(J, 0) + ")" : " (EA não informado)")); }
else A.push("Base: limite de liquidez e índice de plasticidade não informados; conferir antes de adotar.");
}
}
function u(w) {
w = w || {}; var x = { ok: false, avisos: [], pendencias: [], verificacoes: [], fontes: [i.eq, i.K, i.Rmin, i.ineq, i.mat, i.esp], camadas: [], detalhe: [], inequacoes: [] };
var y = e(w.N, NaN), z = e(w.cbrSubleito, NaN), A = e(w.arredondarCm, 1);
if (!(A > 0) || A > 5) A = 1;
if (!b(y) || !(y > 0)) { x.motivo = "Informe o número N (maior que zero) — veja o tráfego."; return x; }
if (!b(z) || !(z > 0)) { x.motivo = "Informe o CBR do subleito (ensaio, em %)."; return x; }
x.N = y; x.cbrSubleito = z; x.passoCm = A;
if (y < 1e3 || y > 1e9) x.avisos.push("N = " + y.toExponential(2) + " fora do intervalo do gráfico (10^3 a 10^9, Figura 43): a equação extrapola.");
else if (y < 1e5) x.avisos.push("N abaixo de 10^5: a equação impressa dá espessura MAIOR que a curva desenhada da Figura 43 (do lado seguro); confirmar com a leitura do ábaco se o custo pesar.");
t("Subleito", { cbr: z, exp: w.expSubleito }, y, x.verificacoes, x.pendencias);
if (z < l.cbrSubleitoMin - 1e-9) { x.motivo = "Subleito com CBR " + f(z, 1) + " % (< 2 %): substituir o material, no mínimo 1 m, por outro de CBR maior que 2 % (" + h + ", p. 147) e dimensionar com o novo CBR."; return x; }
var B = e(w.expSubleito, NaN); if (b(B) && B > l.expSubleitoMax + 1e-9) { x.motivo = "Subleito com expansão " + f(B, 2) + " % (> 2 %): não atende ao manual; tratar ou substituir o material."; return x; }
var C = m(y, z), D = m(y, l.cbrSubBaseMin), E = D, F = w.reforco && w.reforco.usar === true ? w.reforco : null, G = F ? e(F.cbr, NaN) : NaN, H = null;
if (F) {
if (!b(G) || !(G > z)) { x.motivo = "Reforço do subleito: o CBR do reforço (" + f(G, 1) + " %) tem de ser maior que o do subleito (" + f(z, 1) + " %) — " + h + ", p. 142."; return x; }
H = m(y, G);
}
if (w.conservador12H20 === true) {
if (y > 1e7) { E = D * 1.2; x.avisos.push("OPÇÃO CONSERVADORA LIGADA: H20 multiplicado por 1,2 para N > 10^7 (" + f(D, 1) + " → " + f(E, 1) + " cm). Fonte: DNER 1981, NÃO CONFERIDO na biblioteca da RA — decisão do projetista."); x.pendencias.push("Fator 1,2·H20 (N > 10^7): fonte DNER 1981 não conferida na biblioteca; confirmar a origem antes de adotar."); x.fator12 = true; }
else x.avisos.push("Opção conservadora 1,2·H20 ligada, mas N ≤ 10^7: não se aplica (nada mudou).");
}
x.H = { Hm: s(C), Hn: H == null ? null : s(H), H20: s(D), H20adotado: s(E), CBRm: z, CBRn: F ? G : null };
var I = o(y, z), J = o(y, 20); if (I != null) x.H.abacoHm = s(I); if (J != null) x.H.abacoH20 = s(J);
if (z >= l.cbrSubBaseMin - 1e-9) x.avisos.push("Subleito com CBR ≥ 20 %: Hm ≤ H20; a sub-base só entra se a inequação exigir.");
var K = w.revestimento || {}, L = q(y), M = j[K.material] || (L.tipo === "tsd" ? null : j.cbuq), N, O, P = false;
var Q = e(K.espessuraCm, NaN);
if (K.material === "tsd" && L.tipo !== "tsd") { x.motivo = "Tratamento superficial só vale para N ≤ 10^6 (Tabela 32, " + h + ", p. 147); com N = " + y.toExponential(2) + " escolha um revestimento betuminoso."; return x; }
if (L.tipo === "tsd" && !(b(Q) && Q > 0) && (!K.material || K.material === "tsd")) { P = true; N = 0; O = 0; }
else {
if (!M || !M.betuminoso) { x.motivo = "Revestimento: escolha um material betuminoso (Tabela 31)."; return x; }
O = M.K; N = L.cm > 0 ? L.cm : 0;
if (b(Q) && Q > 0) { if (L.cm > 0 && Q < L.cm - 1e-9) x.avisos.push("Revestimento informado (" + f(Q, 1) + " cm) abaixo do mínimo da Tabela 32 (" + f(L.cm, 1) + " cm) para " + L.faixa + ": adotado o mínimo."); else N = Q; }
if (!(N > 0)) { x.motivo = "Revestimento sem espessura: para N ≤ 10^6 a Tabela 32 pede tratamento superficial (sem espessura mínima); escolha tratamento superficial ou informe a espessura do revestimento betuminoso que você quer adotar."; return x; }
if (L.tipo === "cbuq" && M.K < 2 - 1e-9) x.avisos.push("Tabela 32 pede concreto betuminoso nesta faixa de N; o material escolhido (K " + f(M.K, 2) + ") é outro: justificar no projeto.");
}
x.R = { cm: N, minimoCm: L.cm, tsd: P, K: O, faixa: L.faixa, texto: L.texto, material: P ? "Tratamento superficial betuminoso" : M.rotulo, fonte: i.Rmin };
var R = w.base || {}, S = j[R.material] || j.granular, T = S.K;
if (S.betuminoso) { x.motivo = "Base: este motor dimensiona base granular ou de solo-cimento (Tabela 31); base betuminosa não entra aqui."; return x; }
if (S.K === 1.0) t("Base", R, y, x.verificacoes, x.pendencias);
var U = (E - N * O) / T, V = Math.max(U, l.construtivaMin);
V = r(V, A);
if (U < l.construtivaMin) x.avisos.push("Base calculada " + f(U, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm (" + h + ", p. 147): adotado 15 cm.");
var W = w.subBase || {}, X = j[W.material] || j.granular, Y = X.K, Z = 1;
var _ = N * O + V * T, $ = 0, aa = 0;
if (X.betuminoso) { x.motivo = "Sub-base: material granular ou de solo-cimento (Tabela 31)."; return x; }
var ba = F ? H : C;
var ca = ba - _;
if (ca > 1e-9) { $ = Math.max(r(ca / Y, A), l.construtivaMin); if (ca / Y < l.construtivaMin) x.avisos.push("Sub-base calculada " + f(ca / Y, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm: adotado 15 cm."); }
if ($ > 0) t("Sub-base", W, y, x.verificacoes, x.pendencias);
var da = F ? (j[F.material] || j.granular) : null; if (F) Z = da.K;
if (F) {
var ea = C - (_ + $ * Y);
if (ea > 1e-9) { aa = Math.max(r(ea / Z, A), l.construtivaMin); if (ea / Z < l.construtivaMin) x.avisos.push("Reforço calculado " + f(ea / Z, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm: adotado 15 cm."); }
if (aa > 0) t("Reforço do subleito", F, y, x.verificacoes, x.pendencias);
else x.avisos.push("O reforço informado não é necessário (a base e a sub-base já protegem o subleito): fica fora da seção.");
}
var fa = N * O + V * T, ga = fa + $ * Y, ha = ga + aa * Z;
x.inequacoes.push({ id: "I1", texto: "R·KR + B·KB ≥ H20" + (x.fator12 ? " (× 1,2, opção conservadora)" : ""), esq: s(fa), dir: s(E), ok: fa >= E - 1e-6 });
if (F) x.inequacoes.push({ id: "I2", texto: "R·KR + B·KB + h20·KS ≥ Hn", esq: s(ga), dir: s(H), ok: ga >= H - 1e-6 });
x.inequacoes.push({ id: F ? "I3" : "I2", texto: F ? "R·KR + B·KB + h20·KS + hn·KRef ≥ Hm" : "R·KR + B·KB + h20·KS ≥ Hm", esq: s(F ? ha : ga), dir: s(C), ok: (F ? ha : ga) >= C - 1e-6 });
x.espessuraPavimentoCm = N + V + $ + aa;
var ia = [];
function ja(na, oa) { var pa = oa && oa.sobrelargura != null && oa.sobrelargura !== "" ? e(oa.sobrelargura, NaN) : null; if (pa == null) { if (na !== "rev") ia.push(na); return 0; } return b(pa) && pa >= 0 && pa <= 2 ? pa : 0; }
function ka(na, oa, pa, qa, ra, sa, ta) { return { id: na, nome: oa, material: pa, K: qa, calculadoCm: ra == null ? null : s(ra), cm: sa, compactacao: sa > 0 ? Math.ceil(sa / l.compMax - 1e-9) : 0, excesso: ta || 0 }; }
var la = function (na, oa, pa) { return d(pa && pa.nome).trim() || oa; };
if (!P)
if (!P) x.detalhe.push(ka("rev", "Revestimento", la(M, M.curto || M.rotulo, K), O, N, N, 0));
x.detalhe.push(ka("base", "Base", la(S, S.K === 1 ? "Base granular" : S.rotulo, R), T, U, V, ja("base", R)));
if ($ > 0) x.detalhe.push(ka("sub", "Sub-base", la(X, X.K === 1 ? "Sub-base granular" : X.rotulo, W), Y, ca / Y, $, ja("sub", W)));
if (aa > 0) x.detalhe.push(ka("ref", "Reforço do subleito", la(da, da.K === 1 ? "Reforço do subleito (solo selecionado)" : da.rotulo, F), Z, (C - (_ + $ * Y)) / Z, aa, ja("ref", F)));
x.detalhe.forEach(function (na) {
x.camadas.push({ id: na.id, nome: na.nome, material: na.material, espessura: s(na.cm) / 100, excesso: na.excesso });
if (na.id !== "rev" && na.cm > 0 && na.compactacao > 1) x.avisos.push(na.nome + " com " + f(na.cm, 0) + " cm: executar em " + na.compactacao + " camadas de compactação (máximo 20 cm cada; mínimo 10 cm) — " + h + ", p. 147.");
});
x.verificacoes.forEach(function (na) { if (!na.ok) x.pendencias.push("NÃO ATENDE: " + na.texto); });
x.inequacoes.forEach(function (na) { if (!na.ok) x.pendencias.push("Inequação " + na.id + " não atendida (" + na.texto + ": " + f(na.esq, 1) + " < " + f(na.dir, 1) + ")."); });
x.pendencias.push("Premissas fora do manual: arredondamento para cima ao " + (A === 1 ? "centímetro" : f(A, 1) + " cm") + "; ensaios de CBR e expansão dos materiais devem constar do projeto (os números aqui são os informados).");
x.pendencias.push("Drenagem superficial adequada e lençol freático rebaixado a pelo menos 1,50 m do greide de regularização (premissa do gráfico, " + h + ", p. 147): verificar em projeto.");
if (ia.length) { x.sobrelarguraPendente = ia.slice(); x.pendencias.push("Sobrelargura (m por lado) da camada " + ia.join(", ") + " NÃO informada: a quantidade usa 0 e fica PENDENTE no orçamento (premissa do projetista: base e sub-base costumam passar da borda da pista)."); }
var ma = x.verificacoes.filter(function (na) { return !na.ok; }); x.reprovadas = ma.map(function (na) { return na.texto; }); x.sugestoes = [];
ma.forEach(function (na) {
if (na.papel === "Sub-base" && na.campo === "cbr") { var oa = m(y, na.cbr); x.sugestoes.push("Sub-base com CBR " + f(na.cbr, 1) + " %: trocar por material com CBR ≥ " + na.minimo + " % OU, mantendo este material, ele passa a proteger o subleito como se fosse o solo de CBR " + f(na.cbr, 1) + " %: seria preciso R·KR + B·KB ≥ H" + f(na.cbr, 0) + " = " + f(oa, 1) + " cm (hoje " + f(fa, 1) + " cm): engrossar a base em pelo menos " + f(Math.max(0, oa - fa) / T, 1) + " cm — decisão do projetista (o manual trata a sub-base sempre como CBR 20, " + h + ", p. 147)."); }
else if (na.campo === "cbr") x.sugestoes.push(na.papel + " com CBR " + f(na.cbr, 1) + " %: trocar por material com CBR ≥ " + na.minimo + " % (ou estabilizar e ensaiar de novo).");
else x.sugestoes.push(na.texto + ": trocar o material ou estabilizá-lo e informar o ensaio novo.");
});
x.ok = x.inequacoes.every(function (na) { return na.ok; }) && !ma.length;
if (ma.length) x.motivo = "Material NÃO ATENDE ao manual (" + h + ", p. 142): " + x.reprovadas.join("; ") + ". " + x.sugestoes.join(" ");
else if (!x.ok) x.motivo = "Alguma inequação do método não ficou atendida.";
x.fonteCamadas = "Pavimento flexível pelo método do DNER (" + h + ", p. 142-149), N = " + y.toExponential(2) + ", CBR do subleito " + f(z, 1) + " %, espessura total " + f(x.espessuraPavimentoCm, 0) + " cm";
return x;
}
var v = { VERSAO: 1, MATERIAIS: j, FAIXAS_R: k, LIM: l, FONTES: i, espessuraTotal: m, ABACO: n, espessuraAbaco: o, espessuraMinimaRevestimento: q, dimensionar: u, clone: g };
a.InfPavFlex = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
