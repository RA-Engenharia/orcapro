/*RA:533c9086071c605a8ae9f23508b9aee7:d550fbf9a74995578c0649cbb550e5d3*/
(function (a) {
"use strict";
var b = { limiteBalancoBarrote: 1.0, alturaMaoFrancesa: 0.40, esbeltezMax: 140, tolContato: 0.05, apoiosMin: 2, tolTerreno: 0.02 };
function c(J, K) { return [J[0] - K[0], J[1] - K[1], J[2] - K[2]]; }
function d(J, K) { return J[0] * K[0] + J[1] * K[1] + J[2] * K[2]; }
function e(J) { return Math.sqrt(d(J, J)); }
function f(J, K, L, M) {
var N = c(K, J), O = c(M, L), P = c(J, L), Q = d(N, N), R = d(O, O), S = d(O, P), T, U, V, W, X;
if (Q < 1e-12 && R < 1e-12) return { d: e(P), s: 0 };
if (Q < 1e-12) { T = 0; U = Math.min(1, Math.max(0, S / R)); }
else {
V = d(N, P);
if (R < 1e-12) { U = 0; T = Math.min(1, Math.max(0, -V / Q)); }
else {
W = d(N, O); X = Q * R - W * W;
T = X > 1e-12 ? Math.min(1, Math.max(0, (W * S - V * R) / X)) : 0;
U = (W * T + S) / R;
if (U < 0) { U = 0; T = Math.min(1, Math.max(0, -V / Q)); } else if (U > 1) { U = 1; T = Math.min(1, Math.max(0, (W - V) / Q)); }
}
}
var Y = [J[0] + N[0] * T, J[1] + N[1] * T, J[2] + N[2] * T], Z = [L[0] + O[0] * U, L[1] + O[1] * U, L[2] + O[2] * U];
return { d: e(c(Y, Z)), s: T, t: U };
}
function g(J) { var K = J.secao; return K ? (K.tipo === "circ" ? K.d : Math.max(K.b || 0, K.h || 0)) : 0; }
function h(J) { var K = J.secao; return K ? (K.tipo === "circ" ? K.d : Math.min(K.b || 0, K.h || 0)) : 0; }
function i(J) { return J.eixo || [J.p0, J.p1]; }
function j(J) { return J.secao && J.p0 && J.p1; }
function k(J) {
if (J.nivel != null) return J.nivel;
if (/pilar|pilarete/i.test(J.grupo || "") && !/espa/.test(J.id)) return 0;
if (/^V\d|^VG|-V\d|vigas/i.test(J.id) || /vigas|vergas do vidro/i.test(J.grupo || "") && /^VG/.test(J.id)) return 1;
return 2;
}
function l(J) { return /contraventamento/i.test(J.grupo || "") || /-esp$/.test(J.id) || /^(FX|DX|DV)/.test(J.id); }
function m(J, K, L, M, N) { return { regra: J, peca: K, mensagem: L, correcao: M, gravidade: N || "alta" }; }
function n(J, K) {
var L = J.filter(function (V) { return j(V) && !l(V); }), M = {}, N, O;
L.forEach(function (V) { M[V.id] = []; });
for (N = 0; N < L.length; N++) {
for (O = N + 1; O < L.length; O++) {
var P = L[N], Q = L[O], R = i(P), S = i(Q), T = g(P) / 2 + g(Q) / 2 + K;
var U = f(R[0], R[1], S[0], S[1]);
if (U.d <= T) { M[P.id].push({ outro: Q, s: U.s, t: U.t }); M[Q.id].push({ outro: P, s: U.t, t: U.s }); }
}
}
return { mapa: M, lin: L };
}
function o(J, K, L) {
var M = [];
L.lin.forEach(function (N) {
var O = k(N), P = 0, Q = {};
L.mapa[N.id].forEach(function (R) {
var S = k(R.outro);
if (O === 0 || S <= O) { if (!Q[R.outro.id]) { Q[R.outro.id] = 1; P++; } }
});
if (N.apoio_externo) P++;
if (N.apoios_externos && N.apoios_externos.length) P += N.apoios_externos.length;
if (P < K.apoiosMin) M.push(m("peca-sem-apoio", N.id, "Peça " + N.id + " (" + (N.grupo || "") + ") com " + P + " apoio(s): menos que " + K.apoiosMin + " — não fica em equilíbrio / vira mecanismo.", "Apoiar em pelo menos 2 pontos (pilar, viga, bloco ou terra) ou prender a uma peça estável e verificar a ligação."));
});
return M;
}
function p(J, K, L) {
var M = [];
L.lin.filter(function (N) { return /barrote/i.test(N.grupo || ""); }).forEach(function (N) {
var O = N.comprimento_m || e(c(N.p1, N.p0)), P = [];
L.mapa[N.id].forEach(function (R) { if (k(R.outro) < k(N) || /viga/i.test(R.outro.grupo || "")) P.push(R.s); });
if (!P.length) return;
var Q = Math.max(Math.min.apply(null, P) * O, (1 - Math.max.apply(null, P)) * O);
if (Q > K.limiteBalancoBarrote + 1e-9) M.push(m("balanco-barrote", N.id, "Barrote " + N.id + " com balanço de " + Q.toFixed(2).replace(".", ",") + " m (limite " + K.limiteBalancoBarrote.toFixed(2).replace(".", ",") + " m) além da última viga.", "Pôr a viga de borda a no máximo " + (K.limiteBalancoBarrote * 0.4).toFixed(2).replace(".", ",") + " m da ponta do barrote, ou reduzir o balanço."));
});
return M;
}
function q(J, K) {
var L = [], M = {};
J.pecas.forEach(function (N) { M[N.id] = N; });
J.pecas.filter(function (N) { return N.pilarete; }).forEach(function (N) {
if (N.engastado || N.h_livre == null || N.h_livre <= K.alturaMaoFrancesa) return;
var O = N.id.replace(/-P(\d+)$/, "-MF$1");
if (!M[O]) L.push(m("pilarete-sem-travamento", N.id, "Pilarete " + N.id + " de " + N.h_livre.toFixed(2).replace(".", ",") + " m rotulado nas duas pontas, sem mão-francesa nem base engastada.", "Pôr mão-francesa nas duas direções (peça " + O + ") ou engastar a base."));
});
return L;
}
function r(J, K, L) {
var M = [], N = {};
J.pecas.forEach(function (O) { if (/^PD\d/.test(O.id)) N[O.id.replace("PD", "VG")] = true; });
L.lin.forEach(function (O) {
var P = /pilar|pilarete|travamentos/i.test(O.grupo || "") || /^PD/.test(O.id) || /^VG/.test(O.id);
if (!P) return;
var Q = O.comprimento_m || e(c(O.p1, O.p0)), R = O.L0 || Q;
if (/^VG/.test(O.id) && !O.L0) R = N[O.id] ? Q / 2 : Q;
var S = O.secao.tipo === "circ" ? O.secao.d / 4 : h(O) / Math.sqrt(12), T = R / S;
if (T > K.esbeltezMax) M.push(m("esbeltez", O.id, "Peça " + O.id + ": λ = " + T.toFixed(0) + " > " + K.esbeltezMax + " (L0 = " + R.toFixed(2).replace(".", ",") + " m, i = " + (S * 100).toFixed(1).replace(".", ",") + " cm)" + (/^VG/.test(O.id) && !N[O.id] ? " — verga sem pendural: o eixo fraco trabalha no vão inteiro" : "") + ".", "Travar a peça (pendural, escora, bloqueador) ou aumentar a seção."));
});
return M;
}
function s(J, K) {
var L = [], M = J.params;
if (!M || M.vidroTopo == null || M.semVidro) return L;
var N = J.pecas.filter(function (O) { return O.vitrine_topo; });
(M.pilares.y).forEach(function (O, P) {
var Q = M.pilares.x[1] - M.pilares.x[0];
var R = N.some(function (S) { return Math.abs(S.p0[1] - O) < 0.3 && Math.abs(S.p1[1] - O) < 0.3 && Math.abs(S.p1[0] - S.p0[0]) >= 0.9 * Q; });
if (!R) L.push(m("topo-vidro-sem-peca", "fachada " + (P === 0 ? "frente" : "fundos"), "A fachada de vidro " + (P === 0 ? "da frente" : "dos fundos") + " (y = " + O.toFixed(2).replace(".", ",") + " m) não tem a verga do topo: o vento da fachada cairia numa terça 0,3 a 0,8 m acima do vidro.", "Pôr a verga deitada entre os pilares na cota do topo do vidro (e o pendural/travessa) — revisão C2."));
});
return L;
}
function t(J, K) {
var L = [];
J.pecas.filter(function (M) { return /^PD\d/.test(M.id); }).forEach(function (M) {
var N = [M.p1[0], M.p1[1], M.p1[2]], O = M.p0, P = false, Q = false;
var R = M.id.replace("PD", "");
J.pecas.forEach(function (S) {
if (!j(S) || S === M) return;
var T = f(N, N, S.p0, S.p1).d, U = f(O, O, S.p0, S.p1).d;
if (/^TR/.test(S.id) && T <= g(S) / 2 + g(M) / 2 + 0.15) P = true;
if (/^VG/.test(S.id) && U <= g(S) / 2 + g(M) / 2 + 0.15) Q = true;
});
if (!P) L.push(m("pendural-sem-apoio", M.id, "O pendural " + M.id + " sobe até uma cota onde não há travessa nem terça: não leva carga nenhuma (revisão N1).", "Pôr a travessa entre as terças vizinhas e apoiar o pendural nela."));
if (!Q) L.push(m("pendural-sem-apoio", M.id, "O pendural " + M.id + " não encosta na verga.", "Prender o pendural ao meio da verga."));
});
return L;
}
function u(J, K) {
var L = [], M = J.ligacoes;
if (!M) return L;
if (!M.base || !M.base.chapa || M.base.chapa.eta == null) L.push(m("ligacao-sem-aco", "base do pilar", "A ligação da base só verificou os pinos: falta a chapa de aço (Mpl,Rd).", "Verificar a chapa (t·h²/4·fy/γa1), a solda, a placa de base e os chumbadores (NBR 8800)."));
if (!M.placaBase || !M.placaBase.chumbadores) L.push(m("ligacao-sem-aco", "placa de base", "Placa de base e chumbadores não dimensionados.", "Dimensionar a placa e os chumbadores com as reações do pilar e mandá-las à fundação."));
(M.verificacoes || []).forEach(function (N) { if (!N.ok || N.eta > 1 + 1e-9) L.push(m("ligacao-sem-aco", N.nome, "Ligação '" + N.nome + "' com η = " + N.eta.toFixed(2).replace(".", ",") + " (> 1).", /^base-cruz$/.test(N.nome) ? "Usar base em garfo ou aumentar o lado/diâmetro do pilar (afastamento do pino à fenda) e calcular de novo." : /^placa-solda$/.test(N.nome) ? "Solda chapa-placa reprovada: usar base em garfo, aumentar o diâmetro/lado do pilar (chapa mais larga) ou a espessura da chapa e calcular de novo." : /^placa-/.test(N.nome) ? "Aumentar a espessura da placa de base, o diâmetro ou o número dos chumbadores e calcular de novo." : "Aumentar o nº de pinos/parafusos ou a chapa e verificar de novo.")); });
return L;
}
function v(J, K) {
var L = [], M = J.ligacoes;
if (!M || !M.reforcoV || !(M.esforcos && M.esforcos.topo && M.esforcos.topo.Ntracao > 0)) return L;
var N = J.pecas.filter(function (O) { return O.id === "WT-RV" && (O.qtd || 0) >= (J.params && J.params.pilares ? 4 : 1) * M.reforcoV.parafusos; })[0];
if (!N) L.push(m("reforco-ft90-ausente", "viga V sobre o pilar", "O pilar puxa a V para baixo (T = " + M.esforcos.topo.Ntracao.toFixed(1).replace(".", ",") + " kN, Ft,90 = " + M.reforcoV.Ft90_d.toFixed(1).replace(".", ",") + " kN) e a lista de peças não traz o reforço à tração normal (" + M.reforcoV.parafusos + " parafusos de rosca total por pilar).", "Incluir os parafusos de reforço (WT-T verticais) com he/h do detalhe — revisão A2."));
return L;
}
function w(J, K) {
var L = [];
if (typeof J.terreno !== "function") return L;
J.pecas.filter(j).forEach(function (M) {
if (M.secao.tipo === "perfil" || M.mureta) return;
if (M.contraventamento) return;
var N = J.terreno(M.p0[0], M.p0[1]), O = J.terreno(M.p1[0], M.p1[1]);
if (M.p0[2] < N - K.tolTerreno && M.p1[2] < O - K.tolTerreno) L.push(m("peca-abaixo-do-terreno", M.id, "A peça " + M.id + " fica toda abaixo do terreno do modelo (cota " + Math.max(M.p0[2], M.p1[2]).toFixed(2).replace(".", ",") + " m contra terreno " + Math.min(N, O).toFixed(2).replace(".", ",") + " m).", "Conferir o terreno/aterro; trocar por apoio em mureta ou bloco; madeira em contato com o solo pede categoria de uso 4 e drenagem."));
});
return L;
}
function x(J) {
var K = [];
if (!J.modelo || !J.analisar) return K;
try {
var L = J.analisar(J.modelo, { combinacoes: [{ id: "g", fatores: { G1: 1 } }], estacoes: 2 });
if (!L.ok) K.push(m("mecanismo", "modelo", "A análise global não fecha: " + (L.motivo || "estrutura instável") + ".", "Prender o grau de liberdade solto (escora, contraventamento, engaste) — revisão A4."));
} catch (M) { K.push(m("mecanismo", "modelo", "A análise global falhou: " + M.message, "Prender o grau de liberdade solto (escora, contraventamento, engaste) — revisão A4.")); }
return K;
}
function y(J, K, L) {
var M = [], N = {}, O = [];
L.lin.forEach(function (Q) { if (Q.apoio_externo || (Q.apoios_externos && Q.apoios_externos.length)) { N[Q.id] = 1; O.push(Q); } });
while (O.length) { var P = O.pop(); L.mapa[P.id].forEach(function (Q) { if (!N[Q.outro.id]) { N[Q.outro.id] = 1; O.push(Q.outro); } }); }
L.lin.forEach(function (Q) { if (!N[Q.id]) M.push(m("cadeia-de-apoio", Q.id, "Peça " + Q.id + " (" + (Q.grupo || "") + "): a cadeia de apoios NÃO chega a um apoio externo (pilar com base, bloco ou terra) — a estrutura está solta no ar.", "Conferir os pilares/apoios externos do modelo e se a peça encosta numa peça que desce até o chão.", "critica")); });
return M;
}
function z(J, K, L) {
var M = [], N, O, P = 0.02;
for (N = 0; N < L.lin.length; N++) for (O = N + 1; O < L.lin.length; O++) {
var Q = L.lin[N], R = L.lin[O], S = Q.secao, T = R.secao;
if (S.tipo !== T.tipo || Math.abs((S.b || 0) - (T.b || 0)) > 1e-6 || Math.abs((S.h || 0) - (T.h || 0)) > 1e-6 || Math.abs((S.d || 0) - (T.d || 0)) > 1e-6) continue;
var U = i(Q), V = i(R), W = Math.max(e(c(U[0], V[0])), e(c(U[1], V[1]))), X = Math.max(e(c(U[0], V[1])), e(c(U[1], V[0])));
if (Math.min(W, X) <= P) M.push(m("peca-duplicada", R.id, "As peças " + Q.id + " e " + R.id + " têm o mesmo eixo e a mesma seção: peça duplicada (volume e custo em dobro).", "Apagar uma das duas.", "alta"));
}
return M;
}
var A = [[/^T\d+$/, /^V\d+$/, "WT-TV", "terça × viga V"], [/^P\d+[ab]?$/, /^V\d+$/, "LIG-TOPO", "topo do pilar × viga V"], [/^VG\d+$/, /^V\d+$/, "LIG-VG", "verga × viga V"],
[/^ES\d+-/, /^T\d+$/, "ESC-LIG", "escora × terça"], [/^BL\d+-/, /^T\d+$/, "WT-190", "bloqueador × terça"]];
function B(J, K, L) {
var M = [], N = {}, O = {};
J.pecas.forEach(function (P) { N[P.id] = 1; });
L.lin.forEach(function (P) {
if (/^P\d+[ab]?$/.test(P.id) && P.apoio_externo) O["LIG-BASE"] = "base do pilar " + P.id;
L.mapa[P.id].forEach(function (Q) {
A.forEach(function (R) { if (R[0].test(P.id) && R[1].test(Q.outro.id)) O[R[2]] = O[R[2]] || R[3] + " (" + P.id + " × " + Q.outro.id + ")"; });
});
});
Object.keys(O).forEach(function (P) { if (!N[P]) M.push(m("ligacao-ausente", P, "Há contato estrutural " + O[P] + " mas a lista de peças não traz o item de ligação " + P + ".", "Incluir a ligação " + P + " (verificada) na lista de peças e na cotação.", "critica")); });
return M;
}
function C(J) {
var K = [], L = J.dim;
if (!L) return K;
if (L.semSolucao) K.push(m("dimensionamento", "modelo", "O laço de dimensionamento NÃO fechou (semSolucao): alguma seção chegou ao limite e ainda reprova.", "Aumentar os limites de seção, reduzir vãos/cargas ou trocar o material/classe.", "critica"));
Object.keys(L.pior || {}).forEach(function (M) { if (L.pior[M] > 1 + 1e-9) K.push(m("dimensionamento", M, "Grupo " + M + " com η ou flecha = " + L.pior[M].toFixed(2).replace(".", ",") + " > 1.", "Aumentar a seção do grupo " + M + " (ou apoiar/travar) e recalcular.", "critica")); });
return K;
}
var D = {
"peca-sem-apoio": o, "balanco-barrote": p, "pilarete-sem-travamento": q, "esbeltez": r,
"topo-vidro-sem-peca": s, "pendural-sem-apoio": t, "ligacao-sem-aco": u, "reforco-ft90-ausente": v,
"peca-abaixo-do-terreno": w, "mecanismo": x,
"cadeia-de-apoio": y, "peca-duplicada": z, "ligacao-ausente": B, "dimensionamento": C
};
function E(J, K) {
var L = {}, M; for (M in b) L[M] = (K && K[M] != null) ? K[M] : b[M];
if (!J.analisar && J.analise && typeof require === "function") { try { J.analisar = (a.AcoAnalise || require("./acoanalise.js")).analisar; } catch (R) { J.analisar = null; } }
var N = n(J.pecas, L.tolContato), O = [];
var P = ((K && K.regras) || Object.keys(D)).filter(function (R) { return R !== "mecanismo" || (K && K.verificarMecanismo); });
P.forEach(function (R) {
O = O.concat(D[R](J, L, N));
});
var Q = {}; O.forEach(function (R) { Q[R.regra] = (Q[R.regra] || 0) + 1; });
return { achados: O, porRegra: Q, ok: O.length === 0, regras: P };
}
function F(J, K) { var L = 0; J.forEach(function (M) { if (K.test(M.id)) L += (M.qtd == null ? 1 : M.qtd); }); return L; }
function G(J) {
var K = J.pecas || [], L = J.params || {}, M = [], N = L.sistema === "cumeeira", O = {};
if (N) {
var P = F(K, /^TI$/), Q = F(K, /^AD$/), R = F(K, /^CB[0-9]*$/);
if (!P && !Q) M.push(m("empuxo-sem-tirante", "CB", "Caibros da cumeeira sem tirante e sem assento deslizante: o empuxo horizontal dos caibros não tem saída (abre as paredes).", "Ligar o tirante de aço no nível do frechal (assento fixo) ou usar assento deslizante com a cumeeira portante.", "critico"));
if (R && !P && Q < R) M.push(m("empuxo-sem-tirante", "AD", "Assentos deslizantes (" + Q + ") menos que os apoios dos caibros (" + R + "): os apoios restantes ficam fixos, sem tirante.", "Um assento deslizante por apoio do caibro, ou tirante.", "critico"));
var S = L.a || 0, T = L.vMaxPilar || 4, U = F(K, /^PC[0-9]*$/), V = 2 + (L.cumeeira && L.cumeeira.pilaresIntermediarios != null ? L.cumeeira.pilaresIntermediarios : Math.max(0, Math.ceil(S / T - 1e-9) - 1));
if (U >= 2 && U < V) M.push(m("cumeeira-sem-apoio", "CM", "Viga de cumeeira com vão maior que o máximo entre apoios (" + U + " pilares para " + S + " m; mínimo " + V + ").", "Pilares intermediários sob a cumeeira a cada " + T + " m, no máximo.", "critico"));
if (F(K, /^PC[0-9]*$/) < 2) M.push(m("cumeeira-sem-apoio", "CM", "Viga de cumeeira sem pilares de oitão/central nos dois extremos.", "Pilares de oitão (ou central) sob a cumeeira, ligação cumeeira-pilar.", "critico"));
} else if (!F(K, /^BI[0-9]*$/)) M.push(m("empuxo-sem-tirante", "BI", "Tesoura sem banzo inferior: o empuxo da água não fica retido (tirante da tesoura).", "Banzo inferior contínuo (ou tirante de aço) em todas as tesouras.", "critico"));
if (!F(K, /^(FX|DX[0-9]*)$/)) M.push(m("tesoura-sem-contraventamento", N ? "CB" : "BS", N ? "Caibros da cumeeira sem fita em X no plano das águas." : "Tesouras sem contraventamento no plano das águas (fita em X): a cobertura é mecanismo.", "Fita em X nos vãos extremos (ou em todos) entre as tesouras/caibros.", "critico"));
if (!N && F(K, /^BI[0-9]*$/)) {
if (!F(K, /^LB[0-9]+$/)) M.push(m("tesoura-sem-linhas-banzo-inferior", "BI", "Tesouras sem as linhas longitudinais nos nós do banzo inferior (6.6.4): o banzo inferior fica sem travamento fora do plano (comprimido na sucção).", "Linhas longitudinais (LB) em todos os nós internos do banzo inferior, de uma extremidade a outra.", "critico"));
if (!F(K, /^(FV|DV[0-9]*)$/)) M.push(m("tesoura-sem-contraventamento-vertical", "BI", "Tesouras sem treliças verticais de contraventamento entre elas (duas diagonais em pelo menos um de cada três vãos, 6.6.4, Figura 5).", "Fita em X nos planos verticais das linhas do banzo inferior, nos vãos extremos.", "critico"));
else {
var W = F(K, /^BI[0-9]*$/), X = F(K, /^LB[0-9]+$/), Y = F(K, /^(FV|DV[0-9]*)$/), Z = W - 1;
if (Z >= 4 && X && L.contraventamento && L.contraventamento.aguas !== "todos") {
var _ = (L.a || 0) / Z, $ = [0], aa = 0, ba, ca; while (aa < Z - 1) { ca = aa + 1; for (ba = Math.min(Z - 1, aa + 3); ba > aa; ba--) { if ((ba - aa - 1) * _ <= 20 + 1e-9) { ca = ba; break; } } $.push(ca); aa = ca; }
var da = Math.round(Y / (2 * X));
if (da < $.length) M.push(m("tesoura-contraventamento-vertical-insuficiente", "DV", "Treliças verticais em " + da + " dos " + Z + " vãos entre tesouras; a 6.6.4 (Figura 5) pede ao menos um de cada três vãos e travamento a cada 20 m ou menos (" + $.length + " vãos contraventados).", "Treliça vertical (e X das águas) também nos vãos intermediários, no máximo a cada três vãos e a cada 20 m.", "critico"));
}
}
}
if (!L.vedacaoRigida && !F(K, /^(FP|DP[0-9]*)$/)) M.push(m("parede-sem-contraventamento", "P", "Sem vedação rígida e sem diagonais (madeira ou fita) nos painéis das paredes.", "Diagonais de madeira em X nas paredes (mínimo de 2 painéis por fachada) ou vedação rígida (alvenaria/OSB estrutural projetada para a força informada).", "critico"));
K.forEach(function (fa) { if (O[fa.id]) M.push(m("peca-duplicada", fa.id, "Id repetido na lista de peças.", "Unificar com a quantidade.", "critico")); O[fa.id] = 1; });
if (J.ligacoesT2) Object.keys(J.ligacoesT2.ligacoes || {}).forEach(function (fa) { var ga = J.ligacoesT2.ligacoes[fa]; if (ga.ok === false || (ga.eta != null && ga.eta > 1 + 1e-9)) M.push(m("ligacao-reprovada", fa, "Ligação \"" + fa + "\" reprova (η = " + (ga.eta == null ? "?" : ga.eta.toFixed(2)) + ").", "Aumentar a seção da peça (largura para os pinos/chapa), o diâmetro/número de pinos ou a chapa.", "critico")); });
M = M.concat(C(J));
var ea = {}; M.forEach(function (fa) { ea[fa.regra] = (ea[fa.regra] || 0) + 1; });
return { achados: M, porRegra: ea, ok: M.length === 0 };
}
function H(J) {
var K = E({ pecas: J.pecas, params: null, ligacoes: null, terreno: J.terreno }, { regras: ["peca-sem-apoio", "balanco-barrote", "pilarete-sem-travamento", "peca-abaixo-do-terreno", "cadeia-de-apoio", "peca-duplicada"], limiteBalancoBarrote: J.limiteBalanco }), L = K.achados.slice(), M = J.deck || {}, N = J.params || {};
Object.keys(M.decks || {}).forEach(function (R) {
var S = M.decks[R];
if (!S.estabilidade || !S.estabilidade.tipo) L.push(m("deck-sem-estabilidade", R, "O deck " + R + " não tem estabilidade lateral: sem mão-francesa, sem base engastada e sem amarração à edificação, a força horizontal (guarda-corpo, vento) vira mecanismo.", "Escolher UMA saída: mãos-francesas nos pilaretes, bases engastadas (pilar maior) ou amarração do deck à edificação.", "critico"));
if (S.pilaretes.some(function (U) { return U.tipo === "rotulado sem travamento"; }) && S.estabilidade && S.estabilidade.tipo && !S.estabilidade.amarrado && !S.estabilidade.maosFrancesas && !S.estabilidade.engastado) { }
var T = S.pilaretes.reduce(function (U, V) { return Math.max(U, V.h || 0); }, 0);
if (T > (J.alturaPilarAlto == null ? 3.0 : J.alturaPilarAlto) + 1e-9 && !S.contraventamento && !(S.estabilidade && S.estabilidade.amarrado)) L.push(m("deck-pilar-alto-sem-contraventamento", R, "Deck " + R + ": pilar de " + T.toFixed(2).replace(".", ",") + " m (> 3 m) sem contraventamento em X entre pilares nas duas direções (nem amarração à edificação): a horizontal vira balanço de 2·h, com momento e flambagem desproporcionais.", "Contraventar com X (diagonais de MLC ou tirantes inox) nos quadros pilar–viga–pilar das duas direções; mão-francesa só vale para pilaretes baixos (≤ 1,5 m).", "critico"));
[["tabua", "tábua"], ["barrote", "barrote"], ["viga", "viga"], ["pilar", "pilarete/pilar"], ["mf", "mão-francesa"], ["cv", "contraventamento"]].forEach(function (U) { var V = S.pior[U[0]]; if (V && V.eta > 1 + 1e-9) L.push(m("deck-grupo-reprovado", V.id || R, "Deck " + R + ": " + U[1] + " " + (V.id || "") + " com η = " + V.eta.toFixed(2).replace(".", ",") + " (> 1).", "Aumentar a seção, reduzir o vão ou apoiar/travar e recalcular.", "critico")); });
S.barrotes.forEach(function (U) { if (U.motivo) L.push(m("peca-sem-apoio", U.id, "Barrote " + U.id + ": " + U.motivo + ".", "Pôr viga sob o barrote em pelo menos 2 pontos.", "critico")); });
S.vigas.forEach(function (U) { if (U.motivo) L.push(m("peca-sem-apoio", U.id, "Viga " + U.id + ": " + U.motivo + ".", "Pôr pilarete/bloco sob a viga em pelo menos 2 pontos.", "critico")); });
});
var O = M.guardaCorpo;
if ((N.guardaCorpo || []).length) {
if (!O || !O.fixacao) L.push(m("guarda-corpo-sem-fixacao", "GC", "O guarda-corpo não tem a fixação do montante verificada (NBR 14718, 4.4.3.1).", "Verificar a ligação do montante (parafusos, chapa de apoio, bloqueio entre barrotes).", "critico"));
else {
if (!O.fixacao.ok) L.push(m("guarda-corpo-sem-fixacao", "GC", "A fixação do montante na viga de borda reprova (η = " + (isFinite(O.fixacao.eta) ? O.fixacao.eta.toFixed(2).replace(".", ",") : "sem solução") + "): " + (O.fixacao.passos[1] || ""), "Chapa de apoio maior do lado oposto da viga, mais parafusos ou bloqueio entre barrotes.", "critico"));
if (!O.montante.ok) L.push(m("guarda-corpo-sem-fixacao", "GC", "Montante do guarda-corpo reprovado (η = " + O.montante.eta.toFixed(2).replace(".", ",") + ").", "Aumentar a seção do montante ou reduzir o passo.", "critico"));
if (!O.deslocamento.ok) L.push(m("guarda-corpo-sem-fixacao", "GC", "Deslocamento do topo com a carga de uso acima de 25 mm (NBR 14718, 5.1.1).", "Montante mais rígido ou passo menor.", "alta"));
if (!O.corrimao.ok) L.push(m("guarda-corpo-sem-fixacao", "GC", "Corrimão reprovado (η = " + O.corrimao.eta.toFixed(2).replace(".", ",") + ").", "Aumentar a seção do corrimão ou reduzir o passo dos montantes.", "alta"));
if (!O.reguas.ok || !O.reguas.alturaOk) L.push(m("guarda-corpo-sem-fixacao", "GC", "Guarda-corpo fora da geometria da NBR 14718: altura mínima 1,10 m (4.4.1.1) e vão livre das réguas até 0,11 m (4.4.2.1).", "Ajustar a altura e o passo das réguas.", "alta"));
}
}
var P = M.escada;
if (P && P.tipo === "madeira" && (!P.apoios || !P.ligacaoTopo || !P.ligacaoTopo.ok || P.apoioBase.eta > 1 + 1e-9)) L.push(m("escada-sem-apoio", "ESC", "Escada de madeira sem apoio verificado no topo (ligação ao deck) e na base (piso/bloco).", "Apoiar as longarinas na viga de borda com parafusos verificados e no piso/bloco com a área de apoio necessária.", "critico"));
L = L.concat(C(J));
var Q = {}; L.forEach(function (R) { Q[R.regra] = (Q[R.regra] || 0) + 1; });
return { achados: L, porRegra: Q, ok: L.length === 0 };
}
var I = { auditar: E, auditarT2: G, auditarT7: H, REGRAS: Object.keys(D), PADRAO: b, distSeg: f };
if (typeof module !== "undefined" && module.exports) module.exports = I;
else a.MadAuditor = I;
})(typeof window !== "undefined" ? window : this);
