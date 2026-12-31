/*RA:bc94036753debf2735852b4a1914b051:b10c434ef838cf4ab60d9a6c71214cbe*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c() { return b("InfIlumIES", "./infilumies.js"); }
function d() { return b("InfEixo", "./infeixo.js"); }
function e(x) { return Array.isArray(x) ? x : []; }
function f(x) { return typeof x === "number" && isFinite(x); }
function g(x, y) { if (x == null || x === "") return y; var z = Number(String(x).replace(",", ".")); return isFinite(z) ? z : y; }
function h(x) { return Math.round(x * 100) / 100; }
function i(x) { return Math.round(x * 1000) / 1000; }
var j = Math.PI / 180;
function k(x, y) {
var z = y && y.def && y.def.secao ? y.def.secao : (x && x.secaoEixo) || {};
return { E: f(g(x.larguraPistaE, NaN)) ? g(x.larguraPistaE, 0) : g(z.larguraE, 3.5), D: f(g(x.larguraPistaD, NaN)) ? g(x.larguraPistaD, 0) : g(z.larguraD, 3.5) };
}
function l(x, y, z) {
for (var A = 0; A + 2 < z.length; A += 3) { var B = x - z[A], C = y - z[A + 1]; if (Math.sqrt(B * B + C * C) < z[A + 2]) return A / 3 + 1; }
return 0;
}
function m(x, y) {
var z = d(), A = [], B = [], C = [];
if (!z || !x || !x.ok) return { ok: false, postes: [], avisos: A, pendencias: ["pendente: eixo da via (INF-3) não calculado."] };
var D = g(y.espacamento, NaN), E = g(y.recuo, NaN), F = g(y.altura, NaN), G = g(y.braco, NaN);
if (!(D > 0)) B.push("pendente: espaçamento entre postes.");
if (!f(E)) B.push("pendente: recuo do poste (da borda da pista ao eixo do poste).");
if (!(F > 0)) B.push("pendente: altura de montagem da luminária.");
if (!f(G) || G < 0) B.push("pendente: projeção horizontal do braço (0 = luminária sobre o poste).");
if (B.length) return { ok: false, postes: [], avisos: A, pendencias: B };
var H = y.disposicao === "bilateral" || y.disposicao === "alternada" ? y.disposicao : "unilateral", I = y.lado === "D" ? "D" : "E";
var J = k(y, x), K = f(g(y.s0, NaN)) ? g(y.s0, 0) : x.def.estacaInicial, L = f(g(y.s1, NaN)) ? g(y.s1, 0) : x.sFim;
if (L <= K) return { ok: false, postes: [], avisos: A, pendencias: ["pendente: trecho de estacas vazio (s1 ≤ s0)."] };
var M = e(y.evitar), N = f(g(y.maxDesloc, NaN)) ? g(y.maxDesloc, 0) : D / 4, O = 0, P, Q;
var R = f(g(y.primeiro, NaN)) ? g(y.primeiro, 0) : 0;
for (P = 0; ; P++) {
Q = K + R + P * D; if (Q > L + 1e-9) break;
var S = H === "bilateral" ? ["E", "D"] : (H === "alternada" ? [(P % 2 === 0) === (I === "E") ? "E" : "D"] : [I]);
S.forEach(function (T) {
var U = T === "D" ? 1 : -1, V = U * ((T === "D" ? J.D : J.E) + E), W = Q, X = 0, Y = z.coordenada(x, W, V), Z = l(Y.x, Y.z, M), _ = 0.25, $, aa = true;
if (Z) {
aa = false;
for ($ = _; $ <= N + 1e-9; $ += _) {
var ba = [W + $, W - $], ca;
for (ca = 0; ca < 2; ca++) { if (ba[ca] < K - 1e-9 || ba[ca] > L + 1e-9) continue; var da = z.coordenada(x, ba[ca], V); if (!l(da.x, da.z, M)) { W = ba[ca]; X = W - Q; Y = da; aa = true; break; } }
if (aa) break;
}
if (aa) A.push("Poste " + (C.length + 1) + " (estaca " + h(Q) + " m, lado " + T + "): deslocado " + h(X) + " m para sair de um ponto a evitar (acesso/árvore " + Z + ").");
else A.push("Poste " + (C.length + 1) + " (estaca " + h(Q) + " m, lado " + T + "): CONFLITA com o ponto a evitar " + Z + " e nenhum deslocamento até " + h(N) + " m resolve; mantido no lugar.");
}
var ea = V - U * G, fa = z.coordenada(x, W, ea);
C.push({ n: C.length + 1, s: i(W), sNominal: i(Q), lado: T, x: Y.x, z: Y.z, lx: fa.x, lz: fa.z, az: Y.az, off: V, offL: ea, desloc: i(X), conflita: !aa });
O++;
});
if (O > 4000) { A.push("Mais de 4000 postes: truncado (confira o espaçamento)."); break; }
}
return { ok: C.length > 0, postes: C, avisos: A, pendencias: B, semiPista: J, disposicao: H };
}
function n(x, y, z, A, B, C) {
var D = c(), E = d(), F = g(z.altura, 0), G = g(z.inclinacao, 0) * j, H = E.dirDe(y.az), I = E.dirDireita(y.az);
var J = y.lado === "E", K = J ? H[0] : -H[0], L = J ? H[1] : -H[1], M = J ? I[0] : -I[0], N = J ? I[1] : -I[1];
var O = A - y.lx, P = B - y.lz, Q = O * K + P * L, R = O * M + P * N, S = -F, T = Q * Q + R * R + S * S, U = Math.sqrt(T);
if (U < 1e-9) return 0;
var V = Math.sin(G), W = Math.cos(G), X = (R * V - S * W) / U; if (X > 1) X = 1; if (X < -1) X = -1;
var Y = Math.acos(X) / j, Z = R * W + S * V, _ = Math.atan2(Z, Q) / j; if (_ < 0) _ += 360;
var $ = D.candela(x, Y, _) * (C || 1);
return $ * (F / U) / T;
}
function o(x, y, z) {
var A = [], B; x.forEach(function (E) { if (A.length === 0 || Math.abs(A[A.length - 1] - E.sNominal) > 1e-6) A.push(E.sNominal); });
var C = z === "alternada" ? 2 : 1, D = [];
if (A.length < C + 3) { D.push("Poucos postes (" + A.length + " posições): a grade cobre a fila toda, com os efeitos de ponta."); return { a: A[0], b: A[A.length - 1], avisos: D, periodo: false }; }
B = Math.floor((A.length - C) / 2);
return { a: A[B], b: A[B + C], avisos: D, periodo: true };
}
function p(x) {
if (!x.length) return null;
var y = 0, z = Infinity, A = -Infinity, B; for (B = 0; B < x.length; B++) { y += x[B]; if (x[B] < z) z = x[B]; if (x[B] > A) A = x[B]; }
var C = y / x.length; return { n: x.length, Emed: C, Emin: z, Emax: A, U0: C > 0 ? z / C : 0, Uh: A > 0 ? z / A : 0 };
}
function q(x, y, z) {
var A = y || {}, B = g(A.EmedMin, NaN), C = g(A.U0Min, NaN), D = [];
if (!x) return { status: "pendente", linhas: [z + ": sem pontos na grade."] };
if (!f(B) && !f(C)) return { status: "nao-verificado", linhas: [z + ": NÃO VERIFICADO contra a NBR 5101 (nenhum requisito informado; a norma não está na biblioteca)."] };
if (f(B)) D.push({ nome: "Emed ≥ " + h(B) + " lx", ok: x.Emed >= B - 1e-9 });
if (f(C)) D.push({ nome: "U0 ≥ " + h(C), ok: x.U0 >= C - 1e-9 });
var E = D.every(function (F) { return F.ok; });
return { status: E ? "atende-informado" : "nao-atende-informado", itens: D, linhas: [z + (A.classe ? " (classe " + A.classe + ")" : "") + ": " + (E ? "atende" : "NÃO atende") + " aos valores informados — fonte NÃO conferida; NÃO VERIFICADO contra a norma."] };
}
function r(x, y, z, A) {
A = A || {};
var B = d(), C = y.fot, D = [], E = [];
if (!z || !z.ok) return { ok: false, avisos: D, pendencias: e(z && z.pendencias).concat(["pendente: postes não posicionados."]) };
if (!C || !e(C.cd).length) return { ok: false, postes: z, avisos: D, pendencias: ["pendente: arquivo fotométrico (IES/LDT) do fabricante — sem ele não há cálculo (nenhuma luminária genérica é inventada)."] };
var F = g(y.passoGrade, 1); if (!(F > 0.05)) F = 1;
var G = 1, H = g(y.fm, NaN);
if (f(g(y.lmReal, NaN)) && g(y.lmReal, 0) > 0) { if (f(C.lm) && C.lm > 0 && !C.absoluta) G = g(y.lmReal, 0) / C.lm; else E.push("pendente: fluxo informado não pôde escalar a curva (o arquivo não traz os lúmens de medição)."); }
if (!f(H)) E.push("pendente: fator de manutenção (valores MANTIDOS não calculados; saem só os INICIAIS).");
else if (!(H > 0 && H <= 1)) { E.push("pendente: fator de manutenção fora de (0, 1]."); H = NaN; }
var I = z.semiPista, J = g(y.larguraCalcE, 0), K = g(y.larguraCalcD, 0), L = z.postes;
var M = o(L, y, z.disposicao); D = D.concat(M.avisos);
var N = [{ id: "pista", rot: "Pista", o0: -I.E, o1: I.D }];
if (J > 0) N.push({ id: "calcE", rot: "Calçada esquerda", o0: -(I.E + J), o1: -I.E });
if (K > 0) N.push({ id: "calcD", rot: "Calçada direita", o0: I.D, o1: I.D + K });
var O = Math.max(1, Math.round((M.b - M.a) / F)), P = (M.b - M.a) / O, Q = [];
N.forEach(function (W) {
var X = Math.max(1, Math.round((W.o1 - W.o0) / F)), Y = (W.o1 - W.o0) / X, Z = [], _, $, aa = [];
for (_ = 0; _ < O; _++) for ($ = 0; $ < X; $++) {
var ba = M.a + (_ + 0.5) * P, ca = W.o0 + ($ + 0.5) * Y, da = B.coordenada(x, ba, ca), ea = 0, fa;
for (fa = 0; fa < L.length; fa++) ea += n(C, L[fa], y, da.x, da.z, G);
Z.push(ea); aa.push({ s: ba, off: ca, x: da.x, z: da.z, E: ea });
}
var ga = p(Z), ha = null;
if (ga && f(H)) ha = { Emed: ga.Emed * H, Emin: ga.Emin * H, Emax: ga.Emax * H, U0: ga.U0, Uh: ga.Uh };
Q.push({ id: W.id, rotulo: W.rot, o0: W.o0, o1: W.o1, nl: O, no: X, dl: P, dof: Y, celulas: aa, ini: ga, mantido: ha });
});
var R = q(Q[0].mantido || Q[0].ini, y.requisito, "Pista" + (Q[0].mantido ? " (mantido)" : " (inicial: sem fator de manutenção)"));
var S = null, T = null;
Q.forEach(function (W) {
if (W.id === "calcE") S = q(W.mantido || W.ini, y.reqCalcada, W.rotulo);
if (W.id === "calcD") T = q(W.mantido || W.ini, y.reqCalcada, W.rotulo);
});
var U = { "nao-atende-informado": 3, "pendente": 2, "nao-verificado": 1, "atende-informado": 0 };
var V = S && T ? (U[T.status] > U[S.status] ? T : S) : (S || T);
D.push("A iluminância é calculada no plano horizontal ao nível do terreno plano sob a luminária (cotas do terreno e do greide não entram).");
return { ok: true, janela: { a: M.a, b: M.b, periodo: M.periodo }, grade: Q, fm: f(H) ? H : null, escala: G, verificacao: { pista: R, calcada: V, calcE: S, calcD: T }, avisos: D, pendencias: E, normaConferida: false };
}
function s(x, y, z) {
var A = y.rede || {}, B = [], C = [], D = g(A.V, NaN), E = g(A.fp, NaN), F = g(A.secao, NaN), G = g(A.rho, NaN), H = g(A.potencia, NaN), I = Math.round(g(A.maxPostes, NaN)), J = A.fases === "3" ? 3 : 1, K = g(A.quedaMax, NaN);
if (!f(H) && z && f(z.pot)) { H = z.pot; C.push("Potência por luminária = " + h(H) + " W lida do arquivo fotométrico (potência de entrada); confirme com o fabricante."); }
if (!(H > 0)) B.push("pendente: potência por luminária (W), informada pela pessoa ou lida do arquivo.");
if (!(D > 0)) B.push("pendente: tensão (V) da concessionária (fase-neutro no monofásico; entre fases no trifásico).");
if (!(E > 0 && E <= 1)) B.push("pendente: fator de potência da luminária+reator/driver.");
if (!(F > 0)) B.push("pendente: seção do condutor (mm²).");
if (!(G > 0)) B.push("pendente: resistividade do condutor (Ω·mm²/m) na temperatura de projeto.");
if (!(I >= 1)) B.push("pendente: número máximo de postes por circuito (o limite da concessionária).");
if (!x || !x.ok) return { ok: false, circuitos: [], pendencias: B.concat(["pendente: postes."]), avisos: C };
var L = x.postes.slice().sort(function (Z, _) { return Z.sNominal - _.sNominal || (Z.lado < _.lado ? -1 : 1); }), M = { E: [], D: [] }, N = J === 3 ? 4 : 2, O = A.tipo !== "aerea";
var P = 0, Q = 0, R = [], S, T = null, U = L.length;
var V = B.length === 0, W = J === 3 ? Math.sqrt(3) : 2, X = V ? H / (D * E * (J === 3 ? Math.sqrt(3) : 1)) : NaN;
var Y = I >= 1 ? I : U;
L.forEach(function (Z) { M[Z.lado === "D" ? "D" : "E"].push(Z); });
["E", "D"].forEach(function (Z) {
var _ = M[Z];
for (S = 0; S < _.length; S += Y) {
var $ = _.slice(S, S + Y), aa = [], ba = 0, ca = [], da, ea = 0;
for (da = 0; da + 1 < $.length; da++) {
var fa = $[da + 1].x - $[da].x, ga = $[da + 1].z - $[da].z, ha = Math.sqrt(fa * fa + ga * ga), ia = $.length - 1 - da, ja = V ? X * ia : NaN, ka = V ? W * G * ha * ja * E / F : NaN;
ca.push({ de: $[da].n, para: $[da + 1].n, L: ha, I: ja, dU: ka }); ea += ha; if (V) ba += ka;
}
R.push({ n: R.length + 1, lado: Z, postes: $.map(function (la) { return la.n; }), trechos: ca, comprimento: ea, corrente: V ? X * $.length : NaN, dU: V ? ba : NaN, dUpct: V ? ba / D * 100 : NaN, potenciaW: f(H) ? H * $.length : NaN });
P += ea * N; if (O) Q += ea;
}
});
R.forEach(function (Z) { Z.status = !V ? "pendente" : (f(K) ? (Z.dUpct <= K + 1e-9 ? "atende-informado" : "nao-atende-informado") : "sem-limite"); });
if (V && !f(K)) B.push("pendente: limite de queda de tensão da concessionária (%): as quedas saem calculadas, sem veredito.");
if (M.E.length && M.D.length) C.push("Rede bilateral/alternada: um circuito por lado da via (premissa); cada circuito segue só os postes do seu lado, sem atravessar a pista. Se a concessionária exigir alimentação cruzada, a travessia entra à parte.");
C.push("Um relé fotoelétrico por circuito (premissa); se a concessionária pedir um por luminária, ajuste a quantidade no orçamento.");
if (!(g(y.braco, 0) > 0)) C.push("Braço de projeção = 0: a luminária fica direto no poste; nenhum braço entra no orçamento.");
C.push("Alimentação no 1º poste de cada circuito (premissa): ajuste ao ponto de entrega da concessionária. Reatância desprezada; distâncias em linha reta entre postes (sem sobra de descida).");
return { ok: true, circuitos: R, quantitativos: { postes: U, bracos: g(y.braco, 0) > 0 ? U : 0, luminarias: U, reles: R.length, cabo_m: h(P), eletroduto_m: h(Q), condutores: N, tipo: O ? "subterrânea" : "aérea" }, pendencias: B, avisos: C, fases: J, limite: f(K) ? K : null, dados: V };
}
var t = {
poste: /^POSTE\b/, luminaria: /^(LUMIN[AÁ]RIA|REFLETOR|LUMINARIA)\b/, braco: /^(BRA[CÇ]O|SUPORTE)\b.*(ILUMINA|LUMIN)/, rele: /^REL[EÉ]\b.*(FOTO|FOTOEL)/, cabo: /^CABO DE COBRE/, eletroduto: /^ELETRODUTO\b/
};
function u(x, y, z) {
return e(x).filter(function (A) { return A && y.test(String(A.descricao || "").toUpperCase()) && z.indexOf(String(A.unidade || "").toUpperCase()) >= 0; })
.map(function (A) { return { codigo: String(A.codigo), descricao: String(A.descricao || ""), unidade: String(A.unidade || ""), grupo: String(A.grupo || "") }; }).sort(function (A, B) { return Number(A.codigo) - Number(B.codigo); }).slice(0, 40);
}
function v(x, y) {
var z = [];
e(x).forEach(function (A) {
if (!A || !A.ok || !A.rede || !A.rede.quantitativos) return; var B = A.rede.quantitativos;
function C(D, E, F, G, H, I) {
if (!(G > 0)) return; var J = u(y, H, I), K = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente"];
if (!J.length) K.push("pendente: sem composição SINAPI na base carregada");
z.push({ codigo: "", medida: "iluminacao", chave: "iluminacao:" + A.id + ":" + D, atributos: { iluminacao: A.id }, descricao: "Iluminação viária " + (A.nome || "") + ": " + E, unidade: "", unidadeQto: F, quantidade: G, avisos: K, status: "pendente", candidatos: J });
}
C("poste", "postes", "un", B.postes, t.poste, ["UN"]); C("luminaria", "luminárias", "un", B.luminarias, t.luminaria, ["UN"]); C("braco", "braços", "un", B.bracos, t.braco, ["UN"]);
C("rele", "relés fotoelétricos", "un", B.reles, t.rele, ["UN"]); C("cabo", "cabo (" + B.condutores + " condutores)", "m", B.cabo_m, t.cabo, ["M"]); C("eletroduto", "eletroduto", "m", B.eletroduto_m, t.eletroduto, ["M"]);
});
return z;
}
var w = { VERSAO: 1, postes: m, calcular: r, rede: s, eluminaria: n, verificar: q, stats: p, linhasOrc: v, semiPista: k, janelaPeriodo: o };
a.InfIlumCalc = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
