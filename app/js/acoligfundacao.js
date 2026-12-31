/*RA:24c0ed6ddee134b76c97a48efbaf9a7a:7b305b1b37dbbfe883a306fcd36a845a*/
(function (a) {
"use strict";
function b(N, O) { if (N == null || N === "") return O; var P = Number(N); return isFinite(P) ? P : O; }
function c(N) { return Array.isArray(N) ? N : []; }
function d(N, O) { if (N == null || !isFinite(N)) return "—"; O = O == null ? 2 : O; return (Math.round(N * Math.pow(10, O)) / Math.pow(10, O)).toFixed(O).replace(".", ","); }
function e(N) { return N * N; }
function f(N, O, P, Q) { return { rotulo: N, formula: O || "", valor: P, extra: Q || "" }; }
function g(N, O, P, Q, R, S) { return { nome: N, item: O, passos: P, resistencia: Q, solicitante: R, unidade: S == null ? "kN" : S, razao: Q > 0 ? R / Q : (R > 0 ? Infinity : 0) }; }
var h = "ACI 318-19, cap. 17 (SI)";
var i = 25, j = 69, k = 50, l = 0.70, m = 0.70;
var n = "NBR 6118:2014, Tabela 7.1 (C25 para concreto armado, classe de agressividade II)";
var o = 20, p = 50, q = 25, r = true;
var s = "graute de 20 a 50 mm, referência usual AISC Design Guide 1, 2ª ed. (2006) — conferir";
var t = "cobrimento adotado (NBR 6118:2014, Tabela 7.2 — elementos em contato com o solo; conferir com a classe de agressividade do projeto)";
function u(N) { return c(N).map(function (O) { return Array.isArray(O) ? [b(O[0], 0), b(O[1], 0)] : [b(O && (O.u != null ? O.u : O.x), 0), b(O && (O.w != null ? O.w : O.z), 0)]; }); }
function v(N) { return u(N).map(function (O) { return { u: Math.round(O[0] * 10) / 10, w: Math.round(O[1] * 10) / 10 }; }); }
function w(N) { return u(N).map(function (O) { return { x: O[0], z: O[1] }; }); }
function x(N) { var O = 0; for (var P = 0; P < N.length; P++) { var Q = N[P], R = N[(P + 1) % N.length]; O += Q[0] * R[1] - R[0] * Q[1]; } return O / 2; }
function y(N, O, P) { var Q = false; for (var R = 0, S = N.length - 1; R < N.length; S = R++) { var T = N[R], U = N[S]; if (((T[1] > P) !== (U[1] > P)) && (O < (U[0] - T[0]) * (P - T[1]) / (U[1] - T[1]) + T[0])) Q = !Q; } return Q; }
function z(N, O, P) { var Q = P[0] - O[0], R = P[1] - O[1], S = Q * Q + R * R, T = S > 0 ? Math.max(0, Math.min(1, ((N[0] - O[0]) * Q + (N[1] - O[1]) * R) / S)) : 0; return Math.sqrt(e(N[0] - O[0] - T * Q) + e(N[1] - O[1] - T * R)); }
function A(N, O, P) {
var Q = Infinity;
for (var R = 0; R < N.length; R++) {
var S = N[R], T = N[(R + 1) % N.length], U = T[0] - S[0], V = T[1] - S[1], W = P[0] * V - P[1] * U;
if (Math.abs(W) < 1e-12) continue;
var X = S[0] - O[0], Y = S[1] - O[1], Z = (X * V - Y * U) / W, _ = (X * P[1] - Y * P[0]) / W;
if (Z > 1e-9 && _ >= -1e-9 && _ <= 1 + 1e-9) Q = Math.min(Q, Z);
}
return Q;
}
function B(N, O) { var P = Infinity; for (var Q = 0; Q < N.length; Q++) P = Math.min(P, z(O, N[Q], N[(Q + 1) % N.length])); return P; }
function C(N, O, P, Q, R) {
var S = N.slice();
[[0, O, 1], [0, P, -1], [1, Q, 1], [1, R, -1]].forEach(function (T) {
var U = T[0], V = T[1], W = T[2], X = S; S = [];
function Y(da) { return W * (da[U] - V) >= -1e-9; }
for (var Z = 0; Z < X.length; Z++) {
var _ = X[Z], $ = X[(Z + 1) % X.length], aa = Y(_), ba = Y($);
if (aa && ba) S.push($);
else if (aa && !ba) S.push(ca(_, $));
else if (!aa && ba) { S.push(ca(_, $)); S.push($); }
}
function ca(da, ea) { var fa = (V - da[U]) / (ea[U] - da[U]); return [da[0] + fa * (ea[0] - da[0]), da[1] + fa * (ea[1] - da[1])]; }
});
return S;
}
function D(N, O, P) {
function Q(Z) { var _ = Z * P / 2, $ = Z * O / 2; return [[_, $], [-_, $], [-_, -$], [_, -$]].every(function (aa) { return y(N, aa[0], aa[1]) || B(N, aa) < 1e-6; }); }
if (!Q(1)) { var R = 0, S = 1; for (var T = 0; T < 40; T++) { var U = (R + S) / 2; if (Q(U)) R = U; else S = U; } return R; }
var V = 1, W = 2; if (Q(2)) return 2;
for (var X = 0; X < 40; X++) { var Y = (V + W) / 2; if (Q(Y)) V = Y; else W = Y; }
return V;
}
function E(N) {
if (!N || !N.ok) return null;
var O = b(N.giro, 0) * Math.PI / 180, P = Math.cos(O), Q = Math.sin(O), R = b(N.x, 0), S = b(N.z, 0);
function T(W, X) { return [R + W * P - X * Q, S + W * Q + X * P]; }
if (N.tipoFundacao === "tubulao" && N.aneisTubulao) return N.aneisTubulao.fuste.map(function (W) { return [b(W.x, 0), b(W.z, 0)]; });
if (N.tipoFundacao === "sapata" && N.chanfrada) { var U = b(N.larguraTopoEf, N.largura), V = b(N.comprimentoTopoEf, N.comprimento); return [T(-U / 2, -V / 2), T(U / 2, -V / 2), T(U / 2, V / 2), T(-U / 2, V / 2)]; }
if (c(N.planta).length >= 3) return N.planta.map(function (W) { return [b(W.x, 0), b(W.z, 0)]; });
return null;
}
var F = { sapata: "Sapata isolada", bloco: "Bloco sobre estacas", radier: "Radier", baldrame: "Baldrame", corrida: "Sapata corrida", estaca: "Estaca", tubulao: "Tubulão" };
function G(N, O, P) {
P = P || {};
var Q = b(N && N[1], 0), R = null, S = null;
c(O).forEach(function (W) {
if (!W || !W.ok || W.tipoFundacao === "estaca") return;
var X = E(W); if (!X || X.length < 3) return;
var Y = b(W.cotaTopo, NaN); if (!isFinite(Y)) return;
var Z = y(X, N[0], N[2]) || B(X, [N[0], N[2]]) < 1e-6;
var _ = Q - Y;
if (!Z) return;
if (_ >= -0.05 && _ <= 0.30) { if (!R || Math.abs(_) < Math.abs(R.dy)) R = { f: W, T: X, dy: _ }; }
else if (!S || Math.abs(_) < Math.abs(S.dy)) S = { f: W, T: X, dy: _ };
});
if (!R) return { ok: false, motivo: S ? "a fundação " + S.f.id + " fica sob o pilar mas o topo está a " + d(S.dy * 1000, 0) + " mm do pé (aceito: de 50 mm acima a 300 mm abaixo)" : "nenhuma fundação desenhada sob o pé do pilar" };
var T = R.f, U = b(T.fck, null);
var V = T.tipoFundacao === "radier" ? b(T.altura, 0) : b(T.cotaTopo, 0) - b(T.cotaFundo, 0);
return { ok: true, fundacao: { id: String(T.id), tipo: T.tipoFundacao, rotulo: F[T.tipoFundacao] || T.tipoFundacao, cotaTopo: b(T.cotaTopo, 0), altura: V, poligonoTopo: R.T,
fck: U != null && U > 0 ? U : i, fckInformado: U != null && U > 0, cobrimento: b(P.cobrimento, k), folgaPe: R.dy,
deslocTopo: b(T.deslocTopo, 0), dimensoes: T.tipoFundacao === "radier" ? null : { B: b(T.largura, 0), L: b(T.comprimento, 0), h: V } } };
}
function H(N, O, P) {
var Q = b(P && P[0], 1), R = b(P && P[1], 0), S = Math.sqrt(Q * Q + R * R) || 1; Q /= S; R /= S;
var T = u(N && N.poligonoTopo).map(function (U) { var V = U[0] - O[0], W = U[1] - O[2]; return [(V * Q + W * R) * 1000, (-V * R + W * Q) * 1000]; });
if (x(T) < 0) T.reverse();
return T;
}
function I(N, O, P) {
var Q = u(N); if (Q.length < 3) return { A2A1: 1, s: 1, cabe: true, semSuporte: true };
var R = D(Q, O, P);
return { A2A1: R >= 1 ? Math.min(4, R * R) : 1, s: R, cabe: R >= 1 - 1e-9 };
}
function J(N) {
var O = N.chumbadores || {}, P = b(O.borda, 40), Q = Math.max(2, b(O.porLado, 2)), R = b(N.B, 0), S = b(N.L, 0), T = [];
[-1, 1].forEach(function (U) {
for (var V = 0; V < Q; V++) T.push({ u: U * (S / 2 - P), w: -(R / 2 - P) + V * (R - 2 * P) / (Q - 1), lado: U });
});
return T;
}
function K(N, O, P, Q, R) {
var S = P.map(function (ka) { return ka.u; }), T = P.map(function (ka) { return ka.w; });
var U = Math.min.apply(null, S), V = Math.max.apply(null, S), W = Math.min.apply(null, T), X = Math.max.apply(null, T);
var Y = Infinity; P.forEach(function (ka) { Y = Math.min(Y, B(Q, [ka.u, ka.w])); });
var Z = []; for (var _ = 0; _ < Q.length; _++) { var $ = Infinity; P.forEach(function (ka) { $ = Math.min($, z([ka.u, ka.w], Q[_], Q[(_ + 1) % Q.length])); }); Z.push($); }
var aa = Z.filter(function (ka) { return ka < 1.5 * O; }), ba = O, ca = false;
if (aa.length >= 3) { var da = Math.max(V - U, X - W); ba = Math.min(O, Math.max(Math.max.apply(null, aa) / 1.5, da / 3)); ca = ba < O - 1e-9; }
var ea = 1.5 * ba, fa = C(Q, U - ea, V + ea, W - ea, X + ea), ga = Math.abs(x(fa)), ha = 9 * ba * ba;
ga = Math.min(ga, P.length * ha);
var ia = Y >= 1.5 * ba ? 1 : 0.7 + 0.3 * Y / (1.5 * ba), ja = 10 * Math.sqrt(N) * Math.pow(ba, 1.5) / 1000;
return { hef: O, hefU: ba, estreito: ca, ANc: ga, ANco: ha, psiEd: ia, camin: Y, Nb: ja, Ncbg: ga / ha * ia * ja, n: P.length };
}
function L(N, O, P) {
P = P || {};
if (!N || !N.dimensoes || !O) return N;
var Q = N.dimensoes, R = Q.chumbadores || {}, S = b(R.d, 19.05), T = b(R.ancoragem, 300), U = b(O.fck, i), V = u(P.suporte);
var W = /quimico/i.test(String(N.tipologia || "") + " " + String(N.tipo || ""));
var X = Math.min(U, j);
var Y = b(O.altura, 0) * 1000, Z = b(O.cobrimento, k), _ = [], $ = [], aa = [];
var ba = b(Q.B, 0), ca = b(Q.L, 0);
var da = I(V, ba, ca);
_.push(g("Placa dentro do topo da fundação (" + O.rotulo + " " + O.id + ")", "NBR 8800:2024, 6.6.1 (A2: área do topo semelhante e concêntrica à placa)",
[f("Placa B × L", "", d(ba, 0) + " × " + d(ca, 0) + " mm"), f("Maior escala da placa que cabe no topo", "s (busca no contorno do topo)", d(da.s, 3)),
f("A2/A1", "mín(s²; 4)", d(da.A2A1, 2), "√(A2/A1) = " + d(Math.sqrt(da.A2A1), 2) + " na pressão de contato")], 1, da.s > 0 ? 1 / da.s : Infinity, ""));
var ea = b(Q.t, 0), fa = O.folgaPe != null ? O.folgaPe * 1000 - ea : q, ga = !W && fa - q > 0.5 ? fa - q : 0, ha = Math.max(0, T - ga), ia = null;
if (fa < o - 1e-6 || ga > 0 || (W && fa > p + 1e-6)) {
var ja = (O.folgaPe != null ? O.folgaPe : 0) - (ea + q) / 1000;
var ka = ja > 0 ? "SUBIR o topo da fundação " + d(ja * 1000, 0) + " mm" : "DESCER o topo da fundação " + d(-ja * 1000, 0) + " mm";
ia = { fundacao: O.id, rotulo: O.rotulo, grauteMm: Math.round(fa * 10) / 10, placaMm: ea, deslocTopoAtual: b(O.deslocTopo, 0), deslocTopoNovo: Math.round((b(O.deslocTopo, 0) + ja) * 1e4) / 1e4, mudancaMm: Math.round(ja * 1000),
texto: "Topo da " + O.rotulo.toLowerCase() + " " + O.id + " a " + d(b(O.folgaPe, 0) * 1000, 0) + " mm do pé do pilar: com a placa de " + d(ea, 1) + " mm o graute ficaria com " + d(fa, 0) + " mm (" + (fa < o ? "mínimo " + o + " mm — " + s : W ? "máximo " + p + " mm — " + s : "o chumbador é detalhado para " + q + " mm de graute; os " + d(ga, 0) + " mm a mais não ancoram" + (fa > p + 1e-6 ? " e passam do graute máximo de " + p + " mm" : "")) + ") — AJUSTE DE COTA: " + ka + " (deslocamento do topo " + d(b(O.deslocTopo, 0), 3) + " → " + d(b(O.deslocTopo, 0) + ja, 3) + " m: topo em −(placa + " + q + " mm) abaixo do pé)" + (ga > 0 ? ". Com o vão, o chumbador entra " + d(ha, 0) + " mm no concreto (a verificação usa isso)" : "") };
aa.push(ia.texto); $.push(ia.texto);
}
if (ga > 0) _.push(g("Ancoragem efetiva no concreto (graute de " + d(fa, 0) + " mm: " + d(ga, 0) + " mm além dos " + q + " mm do detalhe)", "detalhe da base: o chumbador desce placa + " + q + " mm de graute + a ancoragem; o graute a mais não ancora — " + s,
[f("Graute que a cota deixa", "pé do pilar − topo da fundação − placa", d(fa, 0) + " mm"), f("Graute além do detalhe", "graute − " + q, d(ga, 0) + " mm"),
f("Ancoragem efetiva", "ancoragem do detalhe − vão = " + d(T, 0) + " − " + d(ga, 0), d(ha, 0) + " mm", "ajuste o topo da fundação (" + (ia ? ia.texto.split("AJUSTE DE COTA: ")[1] : "") + ")")], ha, T, "mm"));
if (W) _.push(g("Graute sob a placa do chumbador químico (" + d(fa, 0) + " mm; aceito de " + o + " a " + p + " mm)", s,
[f("Graute que a cota deixa", "pé do pilar − topo da fundação − placa", d(fa, 0) + " mm", fa < o ? "abaixo do mínimo: ajuste de cota (" + (ia ? ia.texto.split("AJUSTE DE COTA: ")[1] : "") + ")" : ""), f("Máximo", "", p + " mm")], p, fa, "mm"));
var la = ha + S;
if (!W) _.push(g("Chumbador cabe na altura da fundação (ancoragem " + d(ha, 0) + " mm no concreto + gancho)", "NBR 6118:2014, 9.4.2 (lb) e o cobrimento: " + t,
[f("Profundidade do chumbador", "ancoragem + da (o gancho)", d(la, 0) + " mm"), f("Altura útil", "h − cobrimento = " + d(Y, 0) + " − " + d(Z, 0), d(Y - Z, 0) + " mm")], Y - Z, la, "mm"));
var ma = Infinity;
J(Q).forEach(function (Ra) { var Sa = B(V, [Ra.u, Ra.w]); if (!y(V, Ra.u, Ra.w)) Sa = -Sa; ma = Math.min(ma, Sa - S / 2); });
if (isFinite(ma)) _.push(g("Cobrimento lateral do chumbador (eixo a " + d(ma + S / 2, 0) + " mm da borda da fundação)", h + ", 17.9.2 (distância mínima à borda pelo cobrimento da armadura) e o cobrimento: " + t,
[f("Menor distância do eixo à borda do topo", "", d(ma + S / 2, 0) + " mm"), f("Cobrimento lateral", "distância − da/2", d(ma, 0) + " mm", "o gancho voltado para DENTRO da fundação"),
f("Mínimo", "cobrimento adotado", d(Z, 0) + " mm", "premissa: porca só encostada (sem aperto controlado; com aperto controlado a ACI pede 6·da à borda)")], ma, Z, "mm"));
if (isFinite(ma) && ma < Z - 1e-6) { var na = "Chumbador a " + d(ma + S / 2, 0) + " mm da borda da " + O.rotulo.toLowerCase() + " " + O.id + ": cobrimento lateral " + d(ma, 0) + " mm < " + d(Z, 0) + " mm — afaste o pilar da borda ou aumente o topo da fundação."; aa.push(na); $.push(na); }
if (!W) {
var oa = c(N.verificacoes).filter(function (Ra) { return /Chumbadores à tração/.test(Ra.nome); })[0], pa = c(N.verificacoes).filter(function (Ra) { return /Chumbadores ao cisalhamento/.test(Ra.nome); })[0];
var qa = oa ? b(oa.solicitante, 0) : 0, ra = c(P.esforcos), sa = ra.some(function (Ra) { return b(Ra.N, 0) > 0; });
var ta = 0; ra.forEach(function (Ra) { ta = Math.max(ta, Math.sqrt(e(b(Ra.Vx, b(Ra.V, 0))) + e(b(Ra.Vz, 0)))); });
var ua = J(Q), va = Math.max(50, ha - 2 * S);
var wa = ua.map(function (Ra) { return Ra.w; }), xa = Math.max.apply(null, wa), ya = Math.min.apply(null, wa);
var za = [{ nome: "lado +u", g: ua.filter(function (Ra) { return Ra.lado > 0; }) }, { nome: "lado −u", g: ua.filter(function (Ra) { return Ra.lado < 0; }) },
{ nome: "lado +w", g: ua.filter(function (Ra) { return Math.abs(Ra.w - xa) < 1e-6; }) }, { nome: "lado −w", g: ua.filter(function (Ra) { return Math.abs(Ra.w - ya) < 1e-6; }) }];
var Aa = K(X, va, ua, V, Y).Ncbg, Ba = 0, Ca = 0;
if (qa > 1e-6) {
var Da = null;
(sa ? [{ nome: "grupo todo", g: ua }] : []).concat(za).forEach(function (Ra) {
if (!Ra.g.length) return;
var Sa = K(X, va, Ra.g, V, Y), Ta = qa * Ra.g.length, Ua = Ta / (l * Sa.Ncbg);
if (!Da || Ua > Da.r) Da = { r: Ua, cn: Sa, gr: Ra.g, Nua: Ta, nome: Ra.nome };
});
var Ea = Da.gr, Fa = Da.cn, Ga = Da.Nua, Ha = l * Fa.Ncbg;
_.push(g("Arrancamento do cone de concreto (" + Ea.length + " chumbadores tracionados, " + Da.nome + " — o pior)", h + ", 17.6.2 — concreto fissurado, condição B (φ = 0,70); o momento pode tracionar qualquer lado: vale o pior grupo",
[f("hef", "ancoragem no concreto − 2·da (até a face de apoio do gancho, a favor)", d(va, 0) + " mm", Fa.estreito ? "membro estreito (17.6.2.1.2): hef' = " + d(Fa.hefU, 0) + " mm" : ""),
f("Nb", "10·√fck·hef^1,5 (kc = 10, moldado no local; λa = 1)", d(Fa.Nb, 1) + " kN", "fck = " + d(X, 0) + " MPa" + (O.fckInformado ? " (da fundação" + (X < U ? ", " + d(U, 0) + " MPa limitado a " + d(j, 0) + " — ACI 318-19, 17.3.1" : "") + ")" : " (adotado — " + n + ")")),
f("ANc / ANco", "área projetada (1,5·hef em volta do grupo, recortada pelo topo) / 9·hef²", d(Fa.ANc / 1e6, 4) + " / " + d(Fa.ANco / 1e6, 4) + " m²"),
f("ψed,N", "ca,mín ≥ 1,5·hef → 1; senão 0,7 + 0,3·ca,mín/(1,5·hef)", d(Fa.psiEd, 3), "ca,mín = " + d(Fa.camin, 0) + " mm"),
f("φ·Ncbg", "0,70·ANc/ANco·ψed·ψc·Nb (ψc = 1,0 fissurado; ψec = ψcp = 1,0)", d(Ha, 1) + " kN"),
f("Nua (grupo)", Ea.length + " × " + d(qa, 1) + " kN", d(Ga, 1) + " kN", (sa ? "há combinação com arrancamento líquido; " : "") + "grupos verificados: +u, −u, +w, −w" + (sa ? " e o grupo todo" : "") + " — governa " + Da.nome)], Ha, Ga));
Ba = Ga / Ha;
var Ia = 4.5 * S, Ja = 0.9 * X * Ia * S / 1000, Ka = m * Ja;
_.push(g("Arrancamento do gancho (por chumbador)", h + ", 17.6.3.2.2 (b) — Np = 0,9·fc·eh·da, 3·da ≤ eh ≤ 4,5·da; ψc,P = 1,0; φ = 0,70",
[f("eh (detalhar)", "4,5·da", d(Ia, 0) + " mm"), f("φ·Np", "0,70·0,9·" + d(X, 0) + "·" + d(Ia, 0) + "·" + d(S, 2), d(Ka, 1) + " kN"), f("Tração por chumbador", "", d(qa, 1) + " kN")], Ka, qa));
Ba = Math.max(Ba, qa / Ka);
$.push("Gancho do chumbador com eh = 4,5·da = " + d(Ia, 0) + " mm (a verificação do arrancamento usa esse valor — detalhar assim).");
} else $.push("Chumbadores sem tração nas combinações últimas: cone e gancho não solicitados (a ancoragem mínima continua).");
if (ta > 1e-6) {
var Da = null;
[[0, 1], [0, -1], [1, 1], [1, -1]].forEach(function (Ra) {
var Sa = Ra[0], Ta = Ra[1], Ua = ua.filter(function (kb) { var lb = Sa === 0 ? kb.u : kb.w; return Math.abs(lb - Ta * Math.max.apply(null, ua.map(function (mb) { return Ta * (Sa === 0 ? mb.u : mb.w); }))) < 1e-6; });
var Va = Sa === 0 ? [Ta, 0] : [0, Ta], Wa = Infinity; Ua.forEach(function (kb) { Wa = Math.min(Wa, A(V, [kb.u, kb.w], Va)); });
if (!isFinite(Wa)) return;
var Xa = Ua.map(function (kb) { return Sa === 0 ? kb.w : kb.u; }), Ya = Math.min.apply(null, Xa), Za = Math.max.apply(null, Xa);
function _a(kb, lb) { return A(V, [kb.u, kb.w], Sa === 0 ? [0, lb] : [lb, 0]); }
var $a = Infinity, ab = Infinity; Ua.forEach(function (kb) { if ((Sa === 0 ? kb.w : kb.u) === Ya) $a = Math.min($a, _a(kb, -1)); if ((Sa === 0 ? kb.w : kb.u) === Za) ab = Math.min(ab, _a(kb, 1)); });
var bb = Y, cb = Math.min(va, 8 * S);
var db = Math.min(0.6 * Math.pow(cb / S, 0.2) * Math.sqrt(S) * Math.sqrt(X) * Math.pow(Wa, 1.5), 3.7 * Math.sqrt(X) * Math.pow(Wa, 1.5)) / 1000;
var eb = (Math.min($a, 1.5 * Wa) + (Za - Ya) + Math.min(ab, 1.5 * Wa)) * Math.min(1.5 * Wa, bb), fb = 4.5 * Wa * Wa;
eb = Math.min(eb, Ua.length * fb);
var gb = Math.min($a, ab), hb = gb >= 1.5 * Wa ? 1 : 0.7 + 0.3 * gb / (1.5 * Wa), ib = bb < 1.5 * Wa ? Math.sqrt(1.5 * Wa / bb) : 1;
var jb = eb / fb * hb * 1.0 * ib * db;
if (!Da || jb < Da.Vcbg) Da = { Vcbg: jb, ca1: Wa, ca2: gb, AVc: eb, AVco: fb, psiEd: hb, psiH: ib, Vb: db, n: Ua.length, dir: (Ta > 0 ? "+" : "−") + (Sa === 0 ? "u (direção de d do pilar)" : "w (direção de bf)") };
});
if (Da) {
var La = l * Da.Vcbg;
_.push(g("Ruptura do concreto na borda por cisalhamento (" + Da.n + " chumbadores da frente levam a força toda)", h + ", 17.7.2 — fissurado sem armadura (ψc,V = 1,0), φ = 0,70; a pior das 4 direções",
[f("Direção governante", "", Da.dir), f("ca1 / ca2", "distância à borda na direção da força / lateral", d(Da.ca1, 0) + " / " + d(Da.ca2, 0) + " mm"),
f("Vb", "mín[0,6·(le/da)^0,2·√da·√fck·ca1^1,5; 3,7·√fck·ca1^1,5]", d(Da.Vb, 1) + " kN"),
f("AVc / AVco", "projeção na face lateral / 4,5·ca1²", d(Da.AVc / 1e6, 4) + " / " + d(Da.AVco / 1e6, 4) + " m²"),
f("ψed,V · ψh,V", "", d(Da.psiEd, 3) + " · " + d(Da.psiH, 3)), f("φ·Vcbg", "0,70·AVc/AVco·ψed·ψc·ψh·Vb", d(La, 1) + " kN"), f("V da base", "a maior das combinações últimas", d(ta, 1) + " kN")], La, ta));
Ca = ta / La;
}
var Ma = l * 2 * Aa;
_.push(g("Arrancamento por alavanca (pryout) do grupo", h + ", 17.7.3 — Vcpg = kcp·Ncpg, kcp = 2 (hef ≥ 65 mm), φ = 0,70",
[f("Ncpg (grupo todo)", "cone dos " + ua.length + " chumbadores", d(Aa, 1) + " kN"), f("φ·Vcpg", "0,70·2·Ncpg", d(Ma, 1) + " kN"), f("V da base", "", d(ta, 1) + " kN")], Ma, ta));
Ca = Math.max(Ca, ta / Ma);
if (pa) Ca = Math.max(Ca, b(pa.razao, 0));
}
if (Ba > 0.2 && Ca > 0.2) _.push(g("Tração × cisalhamento no concreto", h + ", 17.8.3 (Nua/φNn + Vua/φVn ≤ 1,2)", [f("Nua/φNn", "", d(Ba, 3)), f("Vua/φVn", "", d(Ca, 3))], 1.2, Ba + Ca, ""));
} else $.push("Chumbador químico na " + O.rotulo.toLowerCase() + " " + O.id + ": verificados a placa no topo, o cobrimento lateral e o graute (" + d(fa, 0) + " mm); cone, aderência do adesivo, embutimento e ruptura do concreto por cisalhamento dependem dos dados do fabricante — NÃO verificados.");
if (X < U) $.push("fck " + d(U, 0) + " MPa da " + O.rotulo.toLowerCase() + " " + O.id + ": nas verificações de ancoragem (cone, gancho, borda, pryout) foi usado " + d(j, 0) + " MPa — teto da ACI 318-19, 17.3.1, para chumbador concretado no local.");
if (!O.fckInformado) aa.push("fck da fundação " + O.id + " não informado: adotado " + d(i, 0) + " MPa (" + n + ") — informe o fck nas Propriedades da fundação.");
var Na = c(N.verificacoes).concat(_), Oa = 0, Pa = null;
Na.forEach(function (Ra) { if (Ra.razao > Oa) { Oa = Ra.razao; Pa = Ra.nome; } });
var Qa = {}; Object.keys(N).forEach(function (Ra) { Qa[Ra] = N[Ra]; });
Qa.verificacoes = Na; Qa.razao = Oa; Qa.governante = Pa; Qa.ok = Oa <= 1 + 1e-9 && N.ok !== false;
if (N.aConfirmar && Oa <= 1 + 1e-9) { Qa.governante = N.governante; Qa.aConfirmar = N.aConfirmar; Qa.okVerificacoes = true; }
Qa.fundacao = { id: O.id, tipo: O.tipo, rotulo: O.rotulo, fck: U, fckInformado: O.fckInformado, A2A1: da.A2A1, altura: O.altura, cobrimento: Z, dimensoes: O.dimensoes, folgaPe: O.folgaPe, cotaTopo: O.cotaTopo, poligonoTopo: w(O.poligonoTopo) };
Qa.notas = c(N.notas).filter(function (Ra) { return !/arrancamento do cone de concreto/i.test(Ra); }).concat($, [(W ? "Placa e graute verificados na " : "Ancoragem verificada na ") + O.rotulo.toLowerCase() + " " + O.id + " do modelo (fck " + d(U, 0) + " MPa, h = " + d(Y, 0) + " mm, A2/A1 = " + d(da.A2A1, 2) + "). A armadura, a punção e a flexão da fundação, a tensão no solo e as estacas são do projeto da fundação, com as reações do cálculo."]);
Qa.naoVerificado = c(N.naoVerificado).filter(function (Ra) { return !/^Cone de concreto/i.test(Ra); }).concat(["Fundação (" + O.rotulo.toLowerCase() + " " + O.id + "): armadura, punção, flexão, tensão no solo — projeto da fundação, com as reações deste memorial."]);
Qa.avisosFundacao = aa;
Qa.naoVerificadoCritico = c(N.naoVerificadoCritico).concat(W ? ["Fundação " + O.id + " com chumbador químico: cone de concreto, aderência do adesivo, embutimento (hef) e ruptura do concreto por cisalhamento — sem os dados do fabricante, NÃO VERIFICADOS"] : []);
if (!Qa.naoVerificadoCritico.length) delete Qa.naoVerificadoCritico;
if (ia) Qa.ajusteCota = ia;
return Qa;
}
var M = { GRAUTE_MIN: o, GRAUTE_MAX: p, GRAUTE_NOMINAL: q, GRAUTE_CONFERIR: r, REF_GRAUTE: s, FCK_PADRAO: i, FC_MAX_ACI: j, COBRIMENTO: k, REF_FCK: n, REF_COB: t,
pts: u, objsUW: v, objsXZ: w, topoPoligono: E, fundacaoSob: G, suporteLocal: H, a2a1: I, verificar: L,
_int: { cone: K, raio: A, recortar: C, escalaQueCabe: D, chumbadoresLocais: J, areaPol: x } };
a.AcoLigFundacao = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
