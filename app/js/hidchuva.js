/*RA:861a2be097a92b1d63e3122b8a2cc28c:7253ef3bf7ce23531ef2d0371550b2b4*/
(function (a) {
"use strict";
function b(J, K) {
if (a[J]) return a[J];
if (typeof require === "function") { try { return require(K); } catch (L) {} }
return null;
}
function c(J) { return Array.isArray(J) ? J : []; }
function d(J, K) { var L = Number(J); return J !== null && J !== undefined && J !== "" && isFinite(L) ? L : K; }
function e(J) { return J == null ? "—" : String(Math.round(J * 100) / 100).replace(".", ","); }
function f(J) { return J == null ? "—" : String(Math.round(J * 10) / 10).replace(".", ","); }
function g(J) { return J == null ? J : JSON.parse(JSON.stringify(J)); }
function h() { return b("HidNormas", "./hidnormas.js"); }
function i() { return b("HidTrat", "./hidtrat.js"); }
var j = 100;
var k = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var l = 12, m = 60, n = 1e-9, o = 1e-6;
var p = 10;
var q = 100;
function r(J, K, L) {
var M = 0, N = 0, O = 0, P = 0, Q = [], R;
for (R = 0; R < J.length; R++) {
var S = M + J[R], T = Math.min(K[R], S), U = S - T, V = Math.max(0, U - L);
M = Math.min(L, U);
N += T; O += K[R]; P += V;
Q.push({ passo: R + 1, chuva_L: J[R], demanda_L: K[R], atendido_L: T, falta_L: K[R] - T, extravasado_L: V, saldo_L: M });
}
return { atendido_L: N, demanda_L: O, extravasado_L: P, atendimento: O > 0 ? N / O : null, linhas: Q };
}
function s(J) { return J.reduce(function (K, L) { return K + L; }, 0); }
function t(J, K, L) {
var M = s(J), N = r(J, K, M).atendimento;
if (N == null) return { ok: false, maximo: null };
if (N + n < L) return { ok: false, maximo: N };
if (r(J, K, 0).atendimento >= L - n) return { ok: true, V: 0 };
var O = 0, P = M, Q;
for (Q = 0; Q < m; Q++) { var R = (O + P) / 2; if (r(J, K, R).atendimento >= L - n) P = R; else O = R; }
return { ok: true, V: P };
}
function u(J, K, L) {
var M = { pontos: [], diaria_L: null, fonte: null };
var N = d(J.demandaDiaria_L, null), O = c(J.demanda && J.demanda.pontos);
if (J.demanda && J.demanda.fonte) M.fonte = String(J.demanda.fonte);
var P = L.linhas("ch.usos_nao_potaveis", null, "chuva — usos") || [], Q = P.map(function (T) { return T.id; });
if (O.length) {
var R = 0, S = [];
O.forEach(function (T, U) {
var V = d(T.quantidade, null), W = d(T.usosDia, null), X = d(T.volumeUso_L, null), Y = "entrada.chuva.demanda.pontos[" + U + "]";
if (V == null || W == null || X == null) { S.push(Y); return; }
var Z = V * W * X;
if (Q.indexOf(T.tipo) < 0) K.pend(Y + ".tipo", "uso \"" + (T.tipo || "?") + "\" fora dos usos do item 4.1.7 da NBR 15527:2019 (a norma não contempla outros usos, 4.6.1): justificativa e parâmetros de qualidade do projetista (4.1.8)", "chuva — demanda", "informar o tipo do item 4.1.7 ou justificar o uso e a qualidade");
M.pontos.push({ tipo: T.tipo, descricao: T.descricao || "", quantidade: V, usosDia: W, volumeUso_L: X, demanda_L_dia: Z, fonte: T.fonte || null, torneira: T.torneira === true, passos: [V + " × " + W + " × " + e(X) + " L = " + e(Z) + " L/dia"] });
R += Z;
});
S.forEach(function (T) { K.pend(T, "ponto de demanda sem quantidade, usos por dia ou volume por uso", "chuva — demanda", "informar quantidade, usosDia e volumeUso_L"); });
if (!S.length) M.diaria_L = R;
} else if (N != null) M.diaria_L = N;
return M;
}
function v(J, K, L) { var M = J.consulta("ch.rede_nao_potavel", { item: K }, "valor", L); return M.ok ? M : null; }
function w(J, K, L, M) {
var N = g(J.rede) || {}, O = { requisitos: [], verificacoes: [] };
["cor_tubulacao", "inscricao", "identificacao_intervalo_m", "conexao_cruzada", "reservatorios_separados", "posicao_vertical", "identificacao_reservatorio", "requisitos_reservatorio", "retirada_abaixo_superficie_cm", "bypass_tratamento"].forEach(function (W) {
var X = v(L, W, "chuva — rede não potável");
if (!X) return;
O.requisitos.push({ item: W, valor: X.valor, unidade: X.linha.unidade || "", itemNorma: X.linha.item_norma, descricao: X.linha.descricao });
K.param("rede não potável — " + W, X.valor, X.linha.unidade || "", "ch.rede_nao_potavel", "2019");
});
var P = v(L, "separacao_atmosferica_min_cm", "chuva — separação atmosférica"), Q = v(L, "separacao_atmosferica_fator_dn", "chuva — separação atmosférica");
if (M) {
var R = d(N.separacaoAtmosferica_cm, null), S = d(N.dnAlimentacao_mm, null);
if (R == null || S == null) {
K.pend("entrada.chuva.rede.separacaoAtmosferica_cm", "reservatório com suprimento de água potável: informar a separação atmosférica (cm) e o DN da alimentação (mm) para verificar o item 4.4.9", "chuva — separação atmosférica", "informar separacaoAtmosferica_cm e dnAlimentacao_mm");
K.verif("separação atmosférica", "distância da alimentação potável à geratriz superior do extravasor", null, null, "cm", null, ["falta a distância ou o DN da alimentação"], "ch.rede_nao_potavel", "2019");
} else if (P && Q) {
var T = Math.max(d(P.valor, 0), d(Q.valor, 0) * S / p);
K.verif("separação atmosférica", "distância da alimentação potável à geratriz superior do extravasor", R, T, "cm", R >= T,
["exigida = maior entre " + P.valor + " cm e " + Q.valor + " × DN " + S + " mm = " + e(T) + " cm (o texto diz \"ou\": adotado o maior, premissa conservadora)", "adotada = " + e(R) + " cm"], "ch.rede_nao_potavel", "2019", "min");
}
}
var U = d(N.distanciaReservatorios_cm, null), V = v(L, "distancia_reservatorios_cm", "chuva — reservatórios lado a lado");
if (N.reservatoriosLadoALado === true) {
if (U == null) K.verif("reservatórios lado a lado", "distância entre as faces externas dos reservatórios potável e não potável", null, V ? d(V.valor, null) : null, "cm", null, ["falta a distância entre as faces externas"], "ch.rede_nao_potavel", "2019");
else if (V) K.verif("reservatórios lado a lado", "distância entre as faces externas dos reservatórios potável e não potável", U, d(V.valor, 0), "cm", U >= d(V.valor, 0), ["adotada " + e(U) + " cm × mínima " + V.valor + " cm (4.5.10)"], "ch.rede_nao_potavel", "2019", "min");
}
if (N.conexaoCruzada === true) K.verif("rede não potável", "ausência de conexão cruzada com a água potável", 1, 0, "", false, ["projeto declara conexão cruzada: proibida pelo item 4.5.8"], "ch.rede_nao_potavel", "2019");
else if (N.conexaoCruzada === false) K.verif("rede não potável", "ausência de conexão cruzada com a água potável", 0, 0, "", true, ["projeto declara rede independente do sistema potável (4.5.8)"], "ch.rede_nao_potavel", "2019");
else K.pend("entrada.chuva.rede.conexaoCruzada", "declarar se há conexão cruzada entre a rede não potável e a potável (4.5.8: proibida)", "chuva — rede não potável", "informar conexaoCruzada: false");
O.comprimento_m = d(N.comprimento_m, null);
O.dnTubulacao_mm = d(N.dn_mm, null);
O.material = N.material || null;
return O;
}
function x(J, K, L, M) {
var N = J.reuso && J.reuso.aguasCinzas;
if (!N) return null;
var O = { norma: "NBR 16783:2019 — exemplar não disponível à RA: nenhum valor normativo foi usado", fontes: [], geracao_L_dia: null, tratamento: null, usoFinal: c(N.usoFinal).slice(), redeNaoPotavel: null, pendencias: [] };
var P = 0, Q = true;
c(N.fontes).forEach(function (R, S) {
var T = d(R.quantidade, null), U = d(R.usosDia, null), V = d(R.volumeUso_L, null);
if (T == null || U == null || V == null) { Q = false; K.pend("entrada.chuva.reuso.aguasCinzas.fontes[" + S + "]", "fonte de água cinza (" + (R.tipo || "?") + ") sem quantidade, usos por dia ou volume por uso", "reúso", "informar quantidade, usosDia e volumeUso_L"); return; }
var W = T * U * V; P += W;
O.fontes.push({ tipo: R.tipo, quantidade: T, usosDia: U, volumeUso_L: V, geracao_L_dia: W, fonte: R.fonte || null });
});
if (!c(N.fontes).length) K.pend("entrada.chuva.reuso.aguasCinzas.fontes", "fontes de água cinza (lavatório, chuveiro, máquina de lavar) não informadas", "reúso", "informar as fontes com quantidade, usosDia e volumeUso_L");
else if (Q) O.geracao_L_dia = P;
if (N.tratamento && N.tratamento.descricao) O.tratamento = { descricao: String(N.tratamento.descricao), fonte: N.tratamento.fonte || null, origem: "entrada do projetista (a norma não foi aplicada)" };
else K.pend("entrada.chuva.reuso.aguasCinzas.tratamento", "sistema de tratamento das águas cinzas não informado (entrada do projetista)", "reúso", "informar a descrição e a fonte do tratamento");
if (O.geracao_L_dia != null && M != null && M > 0) O.cobertura_pct = Math.min(1, O.geracao_L_dia / M) * j;
O.redeNaoPotavel = "Rede de água cinza tratada SEPARADA da potável e da rede de água de chuva, sem conexão cruzada (princípio da NBR 5626, citado na 15527:2019, 4.5.8); identificação, cor e alimentação de emergência: valores da NBR 16783:2019, pendentes.";
["vigencia", "fontes_permitidas", "qualidade_agua", "tratamento", "reservatorio_e_rede"].forEach(function (R) {
var S = L.consulta("reuso.nbr16783." + R, null, "valor", "reúso (NBR 16783:2019)");
if (!S.ok) O.pendencias.push({ chave: S.chave, motivo: S.motivo });
});
K.aviso("aviso", "reúso de águas cinzas: a RA não tem a NBR 16783:2019 — qualidade, tratamento mínimo, volumes e identificação NÃO foram verificados (conferir vigência e valores; exemplar não disponível)", [], { texto: "obter o exemplar da NBR 16783:2019 e conferir" });
return O;
}
var y = { uf: "MG", competencia: "2026-06", desonerado: false };
var z = [
{ litros: 500, codigo: "102605", custo: 349.39, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 500, codigo: "102611", custo: 580.65, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 750, codigo: "102606", custo: 538.46, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 750 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 750, codigo: "102612", custo: 833.73, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 750 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 1000, codigo: "102607", custo: 576.38, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 1000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 1000, codigo: "102613", custo: 808.11, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 1000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 1500, codigo: "102608", custo: 1321.51, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 1500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 1500, codigo: "102614", custo: 1242.67, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 1500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 2000, codigo: "102609", custo: 1501.5, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 2000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 2000, codigo: "102615", custo: 1559.54, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 2000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 3000, codigo: "102610", custo: 2580.94, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 3000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 3000, codigo: "102616", custo: 2308.74, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 3000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 5000, codigo: "102617", custo: 4175, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 5000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 7000, codigo: "102618", custo: 5041.31, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 7000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 10000, codigo: "102619", custo: 6798.89, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 10000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 15000, codigo: "102620", custo: 9918.98, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 15000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },
{ litros: 20000, codigo: "102621", custo: 15295.72, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 20000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" }
];
var A = [
{ codigo: "102111", custo: 1389.18, hm: [6, 20], q: [1.2, 8.3], descricao: "BOMBA CENTRÍFUGA, MONOFÁSICA, 0,5 CV OU 0,49 HP, HM 6 A 20 M, Q 1,2 A 8,3 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },
{ codigo: "102113", custo: 2186.98, hm: [14, 40], q: [0.6, 8.4], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,0 CV OU 0,99 HP, HM 14 A 40 M, Q 0,6 A 8,4 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },
{ codigo: "102115", custo: 3711.92, hm: [10, 70], q: [1.8, 5.3], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,5 CV OU 1,48 HP, HM 10 A 70 M, Q 1,8 A 5,3 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },
{ codigo: "102116", custo: 2332.34, hm: [10, 24], q: [6.1, 21.9], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,5 CV OU 1,48 HP, HM 10 A 24 M, Q 6,1 A 21,9 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },
{ codigo: "102118", custo: 3163.52, hm: [34, 40], q: [8.6, 14.8], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 3 CV OU 2,96 HP, HM 34 A 40 M, Q 8,6 A 14,8 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },
{ codigo: "102122", custo: 10595.62, hm: [85, 140], q: [4.2, 14.9], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 10 CV OU 9,86 HP, HM 85 A 140 M, Q 4,2 A 14,9 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" }
];
function B(J, K) { return J != null && J >= K[0] && J <= K[1]; }
function C(J, K, L) {
if (!B(K, J.hm) || !B(L, J.q)) return false;
var M = J.hm[1] - (J.hm[1] - J.hm[0]) * (L - J.q[0]) / (J.q[1] - J.q[0]);
return K <= M + 1e-9;
}
function D(J) { var K = null; J.forEach(function (L) { if (!K || L.custo < K.custo) K = L; }); return K; }
function E(J) {
var K = null; z.forEach(function (L) { if (L.litros >= J && (K == null || L.litros < K)) K = L.litros; });
return K == null ? null : D(z.filter(function (L) { return L.litros === K; }));
}
function F(J, K) { return D(A.filter(function (L) { return C(L, J, K); })); }
function G(J) {
var K = [], L = "sem composição equivalente na SINAPI";
function M(U, V, W, X, Y) { K.push({ item: U, quantidade: V, unidade: W, codigoSinapi: null, status: "pendente", motivoPendente: Y || L, obs: X + " Código SINAPI pendente: " + (Y || L) + " (nunca inventado)." }); }
function N(U, V, W, X, Y) {
K.push({ item: U, quantidade: V, unidade: W, codigoSinapi: Y.codigo, descricaoSinapi: Y.descricao, competenciaSinapi: y.competencia, ufSinapi: y.uf, desoneradoSinapi: y.desonerado,
quantidadeSinapi: 1, unidadeSinapi: "UN", status: "vinculado", obs: X + " SINAPI " + Y.codigo + " (" + y.uf + " " + y.competencia + "): " + Y.descricao });
}
var O = J.reservatorio && J.reservatorio.volumeAdotado_L != null ? J.reservatorio.volumeAdotado_L : null, P = O != null ? "volume adotado pela simulação." : "volume pendente.";
var Q = O != null ? E(O) : null;
if (Q) N("Reservatório de água de chuva (cisterna)", 1, "un", "volume adotado pela simulação: " + e(O) + " L → caixa d'água de " + Q.litros + " L (menor capacidade que comporta o volume; na mesma capacidade, a de menor custo); cisterna enterrada ou de concreto não tem composição equivalente.", Q);
else M("Reservatório de água de chuva (cisterna)", O, "L", P, O != null ? L + " (volume acima da maior caixa d'água da SINAPI)" : "volume não dimensionado");
M("Dispositivo de descarte do escoamento inicial", J.descarte && J.descarte.porChuva_L != null ? J.descarte.porChuva_L : null, "L por chuva", "volume do descarte por chuva (mm × área de captação).");
var R = J.bomba && J.bomba.escolha ? J.bomba : null, S = null;
if (R && R.AMT_m != null && R.vazao_m3h != null) S = F(R.AMT_m, R.vazao_m3h);
if (R && S) N("Bomba de recalque da água não potável", 1, "un", "escolha: " + (R.escolha.nome || R.escolha.id || "?") + "; AMT " + e(R.AMT_m) + " m, Q " + e(R.vazao_m3h) + " m³/h. A composição entrega o ponto pela curva da descrição (sob a reta de (Q mín, HM máx) a (Q máx, HM mín)); entre as que entregam, a de menor custo: conferir a potência com a bomba escolhida." + (/TRIF/.test(S.descricao) ? " Bomba TRIFÁSICA: conferir a alimentação (residência com rede monofásica pede a monofásica ou transformação)." : ""), S);
else if (R) M("Bomba de recalque da água não potável", 1, "un", "escolha: " + (R.escolha.nome || R.escolha.id || "?") + "; AMT " + e(R.AMT_m) + " m, Q " + e(R.vazao_m3h) + " m³/h.", "sem bomba SINAPI que entregue Q e HM (o ponto de projeto está fora da curva das composições)");
else M("Bomba de recalque da água não potável", null, "un", "bomba não dimensionada (falta o recalque).", "bomba não dimensionada");
M("Tubulação da rede de água não potável (cor roxa, identificada)", J.rede && J.rede.comprimento_m != null ? J.rede.comprimento_m : null, "m", "comprimento informado pelo projetista.");
var T = (J.demanda && J.demanda.pontos || []).filter(function (U) { return U.torneira; }).length;
M("Placa \"ÁGUA NÃO POTÁVEL\" nos pontos de consumo (torneiras)", T ? T : null, "un", T ? "pontos marcados como torneira na demanda." : "nenhuma torneira marcada na demanda.");
M("Filtro de entrada do reservatório de água de chuva", null, "un", "não dimensionado pelo motor (o filtro é do fabricante; só existe filtro anaeróbio de esgoto na SINAPI).");
M("Freio d'água (calmaria de entrada) do reservatório", null, "un", "não dimensionado pelo motor (peça do fabricante).");
return K;
}
function H(J, K) {
J = J || {};
var L = i(), M = L.util.novoRes("chuva", K || J.ctx || h().contexto()), N = M.ctx, O = h();
var P = { captacao: null, descarte: null, demanda: null, reservatorio: null, balanco: null, bomba: null, rede: null, qualidade: [], manutencao: [], reuso: null, usosNaoPotaveis: [], itensOrcamento: [] };
var Q = J.captacao || {};
M.premissa("método do reservatório de água de chuva", "simulação do balanço de massa (reservatório começa vazio; chuva do passo disponível à demanda do passo). A NBR 15527:2019 NÃO traz método de dimensionamento (4.4.2 e 4.4.10) — premissa de engenharia do responsável técnico, não 'método da norma'", "criterio_projetista");
M.premissa("edição da NBR 15527 usada", "2019 (texto conferido em cópia de consulta; conferir os valores no exemplar da norma). Os métodos e o coeficiente de escoamento da edição 2007 não foram usados", "norma");
M.aviso("aviso", "NBR 15527:2019 lida em cópia de consulta NÃO licenciada à RA (exemplarLicenciado: false): conferir os valores no exemplar licenciado antes de emitir", [], { texto: "comprar/consultar a norma licenciada e conferir os itens citados" });
var R = d(Q.area_m2, null), S = d(Q.coeficienteEscoamento, null), T = d(Q.eficiencia, null);
if (R == null || R <= 0) { M.pend("entrada.chuva.captacao.area_m2", "área de captação (projeção horizontal da cobertura, m²) " + (R == null ? "não informada" : "inválida (" + R + " m²: precisa ser maior que zero)"), "chuva — captação", "informar a área de captação"); R = null; }
if (S != null && !(S > 0 && S <= 1)) { M.pend("entrada.chuva.captacao.coeficienteEscoamento", "coeficiente de escoamento " + S + " fora da faixa (0 < C ≤ 1): conferir a entrada", "chuva — captação", "informar C entre 0 e 1"); S = null; }
if (T != null && !(T > 0 && T <= 1)) { M.pend("entrada.chuva.captacao.eficiencia", "eficiência η " + T + " fora da faixa (0 < η ≤ 1): conferir a entrada", "chuva — captação", "informar η entre 0 e 1"); T = null; var U = true; }
if (S == null && !N.pendencias().some(function (ya) { return ya.chave === "entrada.chuva.captacao.coeficienteEscoamento"; })) M.pend("entrada.chuva.captacao.coeficienteEscoamento", "coeficiente de escoamento superficial da cobertura não informado (a 2019 não traz tabela: é do projetista/fabricante, com a fonte)", "chuva — captação", "informar coeficienteEscoamento e fonteCoeficiente");
else if (S != null) M.premissa("coeficiente de escoamento (C)", S + " — informado pelo projetista" + (Q.fonteCoeficiente ? " (" + Q.fonteCoeficiente + ")" : " (SEM fonte informada)"), "entrada");
var V = null;
if (S != null && !Q.fonteCoeficiente) M.aviso("aviso", "coeficiente de escoamento informado sem a fonte (fabricante da cobertura ou literatura): o valor é do projetista e precisa de fonte", [], { texto: "informar fonteCoeficiente" });
if (T != null) V = "entrada";
if (T != null) M.premissa("eficiência do sistema de captação (η)", T + " — informada pelo projetista (já considera o descarte do escoamento inicial, 4.1.6)", "entrada");
else if (!U) { var W = N.consulta("ch.eficiencia_captacao", null, "valor", "chuva — η"); if (W.ok) { V = "norma"; T = d(W.valor, null); M.param("fator de captação η", T, "", "ch.eficiencia_captacao", "2019"); M.premissa("eficiência do sistema de captação (η)", T + " — recomendado pela 15527:2019 (4.1.6) na falta de dados; já considera o descarte do escoamento inicial: o descarte NÃO é subtraído de novo", "norma"); } }
var X = d(Q.descarte_mm, null);
if (X != null && X < 0) { M.pend("entrada.chuva.captacao.descarte_mm", "descarte do escoamento inicial " + X + " mm inválido (precisa ser ≥ 0)", "chuva — descarte", "informar o descarte em mm (0 ou mais)"); X = null; }
if (X == null) { var Y = N.consulta("ch.descarte.mm", null, "valor", "chuva — descarte"); if (Y.ok) { X = d(Y.valor, null); M.param("descarte do escoamento inicial", X, "mm", "ch.descarte.mm", "2019"); M.premissa("descarte do escoamento inicial", X + " mm — recomendado na falta de dados (4.3.5)", "norma"); } }
else M.premissa("descarte do escoamento inicial", X + " mm — dimensionado pelo projetista (4.3.5)", "entrada");
var Z = N.consulta("ch.descarte.mm", null, "valor", "chuva — descarte");
if (Q.descarte_mm != null && Z.ok && X !== d(Z.valor, null) && V === "norma") M.aviso("aviso", "descarte do escoamento inicial de " + X + " mm diferente do padrão (" + Z.valor + " mm) com η no padrão da norma (" + T + "): o η do padrão não considera esse descarte", [], { texto: "informar η coerente com o descarte dimensionado (eficiencia e fonteEficiencia)" });
if (R != null && X != null) {
P.descarte = { mm: X, porChuva_L: X * R, eventosAno: d(Q.eventosAno, null), passos: ["descarte por chuva = " + X + " mm × " + e(R) + " m² = " + e(X * R) + " L (mm × m² = L)"] };
if (P.descarte.eventosAno != null) { P.descarte.anual_L = P.descarte.porChuva_L * P.descarte.eventosAno; P.descarte.passos.push("× " + P.descarte.eventosAno + " chuvas/ano = " + e(P.descarte.anual_L) + " L/ano (informativo: já está dentro de η)"); }
}
var _ = Array.isArray(J.precipitacao_mm) ? J.precipitacao_mm : (Array.isArray(J.precipitacaoMensal_mm) ? J.precipitacaoMensal_mm : null), $ = J.passo === "diario" ? "diario" : "mensal";
_ = _ ? _.map(function (ya) { return d(ya, null); }) : null;
var aa = !!(_ && _.length && !_.some(function (ya) { return ya == null || ya < 0; }) && J.fontePrecipitacao);
if (!aa) M.pend("entrada.chuva.precipitacao_mm", "série de precipitação (mm) com a FONTE (posto, INMET/ANA) e o período não informada (4.1.5)", "chuva — série", "informar precipitacao_mm (mensal ou diária) e fontePrecipitacao");
else if ($ === "mensal" && _.length % l) { aa = false; M.pend("entrada.chuva.precipitacao_mm", "série mensal com " + _.length + " meses: precisa de anos completos (múltiplo de 12)", "chuva — série", "completar a série"); }
var ba = u(J, M, N), ca = ba.diaria_L, da = Array.isArray(J.demandaMensal_L) ? J.demandaMensal_L.map(function (ya) { return d(ya, null); }) : null;
P.demanda = { pontos: ba.pontos, diaria_L: ca, fonte: ba.fonte };
P.usosNaoPotaveis = N.linhas("ch.usos_nao_potaveis", null, "chuva — usos") || [];
if (ca == null && !(da && da.length && !da.some(function (ya) { return ya == null; }))) M.pend("entrada.chuva.demanda", "demanda não potável (pontos com quantidade, usos/dia e volume por uso, ou demandaDiaria_L, ou demandaMensal_L) não informada (a 2019 não traz demanda por uso)", "chuva — demanda", "informar a demanda com a fonte");
if (ba.pontos.length && !ba.fonte) M.aviso("aviso", "demanda informada sem a fonte (cada ponto ou demanda.fonte): o valor é do projetista e precisa de fonte", [], { texto: "informar a fonte da demanda" });
var ea = R != null && R > 0 && S != null && T != null;
if (ea) {
P.captacao = { area_m2: R, C: S, eta: T, etaOrigem: V, fonteEta: Q.fonteEficiencia || null, fonteCoeficiente: Q.fonteCoeficiente || null, fatorLitrosPorMm: R * S * T, passos: ["V_disp = P × A × C × η = P × " + e(R) + " × " + e(S) + " × " + e(T) + " = " + e(R * S * T) + " L por mm de chuva (4.1.6)"] };
}
var fa = [];
if (ea && aa) {
var ga = _.map(function (ya) { return ya * R * S * T; }), ha = _.length, ia = [], ja;
P.captacao.fontePrecipitacao = J.fontePrecipitacao; P.captacao.passoSerie = $;
P.captacao.volumeDisponivelSerie_L = s(ga);
P.captacao.precipitacaoAnual_mm = $ === "mensal" ? s(_) / (ha / l) : null;
if (P.captacao.precipitacaoAnual_mm != null) { P.captacao.volumeDisponivelAnual_L = P.captacao.precipitacaoAnual_mm * R * S * T; P.captacao.passos.push("P anual média = " + e(P.captacao.precipitacaoAnual_mm) + " mm (" + ha + " meses, fonte: " + J.fontePrecipitacao + ") → V_disp anual = " + e(P.captacao.volumeDisponivelAnual_L) + " L"); }
else P.captacao.passos.push("série diária de " + ha + " dias (fonte: " + J.fontePrecipitacao + "): V_disp total = " + e(P.captacao.volumeDisponivelSerie_L) + " L");
var ka = true;
if ($ === "mensal") {
for (ja = 0; ja < ha; ja++) {
if (da && da.length === ha && da[ja] != null) ia.push(da[ja]);
else if (ca != null) ia.push(ca * k[ja % l]);
else { ka = false; break; }
}
if (ka && ca != null) M.premissa("dias de cada mês", "calendário de ano comum (28 dias em fevereiro); demanda mensal = L/dia × dias do mês", "criterio_projetista");
} else {
if (ca == null) ka = false; else for (ja = 0; ja < ha; ja++) ia.push(ca);
}
if (ka && s(ia) > 0) {
P.demanda.total_L = s(ia);
var la = d(J.metaAtendimento_pct, null);
if (la != null && !(la > 0 && la <= j)) { M.pend("entrada.chuva.metaAtendimento_pct", "meta de atendimento " + la + " % fora da faixa (0 < meta ≤ 100)", "chuva — reservatório", "informar a meta entre 0 e 100"); la = null; var ma = true; }
la = la == null ? null : la / j;
var na = d(J.volumeAdotado_L, null), oa = d(J.passo_L, null);
if (oa == null || oa <= 0) { oa = q; M.premissa("passo de arredondamento do volume do reservatório", oa + " L (critério do projetista; não é norma)", "criterio_projetista"); }
M.premissa("início da simulação do reservatório", "reservatório VAZIO no primeiro passo (lado seguro)", "criterio_projetista");
if ($ === "mensal") M.aviso("aviso", "série MENSAL: o resultado serve para estudo preliminar (a chuva do mês fica disponível à demanda do mês); o projeto executivo do reservatório pede série diária", [], { texto: "informar precipitacao_mm diária com passo: \"diario\"" });
if ($ === "mensal") M.premissa("passo da simulação", "mensal: a chuva do mês fica disponível à demanda do mês (otimista); a série diária é a recomendada para o projeto executivo", "criterio_projetista");
var pa = { metaAtendimento: la, passosCalculo: [], volumeMinimo_L: null, volumeAdotado_L: null, atendimento: null };
if (la == null) { if (!ma) M.pend("entrada.chuva.metaAtendimento_pct", "meta de atendimento da demanda (%) não informada: o volume mínimo do reservatório depende dela (a 2019 pede só o percentual estimado, 4.1.3)", "chuva — reservatório", "informar metaAtendimento_pct"); }
else {
var qa = t(ga, ia, la);
if (!qa.ok) {
pa.passosCalculo.push("com reservatório ilimitado o atendimento máximo é " + f(qa.maximo * j) + " %, abaixo da meta de " + f(la * j) + " %");
M.verif("reservatório de água de chuva", "meta de atendimento da demanda não potável", qa.maximo * j, la * j, "%", false, pa.passosCalculo, "ch.volume_aproveitavel_2019", "2019", "min");
M.aviso("aviso", "a chuva disponível (" + e(s(ga)) + " L) não atende a meta de " + f(la * j) + " % da demanda: máximo " + f(qa.maximo * j) + " %", [], { texto: "reduzir a demanda atendida pela chuva, ampliar a área de captação ou baixar a meta" });
} else {
pa.volumeMinimo_L = Math.ceil(qa.V / oa - o) * oa;
while (r(ga, ia, pa.volumeMinimo_L).atendimento < la - n) pa.volumeMinimo_L += oa;
pa.passosCalculo.push("menor volume que atende " + f(la * j) + " % da demanda = " + e(qa.V) + " L; arredondado para cima ao passo de " + oa + " L = " + e(pa.volumeMinimo_L) + " L");
}
}
if (na == null && pa.volumeMinimo_L != null) { na = pa.volumeMinimo_L; M.premissa("volume do reservatório de água de chuva", e(na) + " L (o mínimo que atende a meta) — informe volumeAdotado_L para verificar outro", "criterio_projetista"); }
else if (na != null) M.premissa("volume do reservatório de água de chuva", e(na) + " L — adotado pelo projetista", "entrada");
pa.volumeAdotado_L = na;
if (na != null) {
var ra = r(ga, ia, na);
pa.atendimento = ra.atendimento; pa.atendido_L = ra.atendido_L; pa.extravasado_L = ra.extravasado_L; pa.falta_L = ra.demanda_L - ra.atendido_L;
pa.passosCalculo.push("com V = " + e(na) + " L: atendido " + e(ra.atendido_L) + " L de " + e(ra.demanda_L) + " L = " + f(ra.atendimento * j) + " %; extravasado " + e(ra.extravasado_L) + " L");
if (la != null) M.verif("reservatório de água de chuva", "atendimento da demanda não potável com o volume adotado", ra.atendimento * j, la * j, "%", ra.atendimento >= la - n, [f(ra.atendimento * j) + " % × meta " + f(la * j) + " %"], "ch.volume_aproveitavel_2019", "2019", "min");
if (ha <= l * 10) P.balanco = ra.linhas;
}
P.reservatorio = pa;
} else if (!N.pendencias().some(function (ya) { return ya.chave === "entrada.chuva.demanda"; })) {
M.pend("entrada.chuva.demanda", ka ? "demanda total nula (zero): sem demanda não há reservatório a dimensionar" : ($ === "diario" ? "série diária exige demandaDiaria_L ou pontos de demanda (demandaMensal_L só vale com série mensal)" : "demanda mensal com " + (da ? da.length : 0) + " valores para uma série de " + ha + " meses (ou informe demandaDiaria_L)"), "chuva — demanda", "informar a demanda no passo da série");
}
}
P.rede = w(J, M, N, J.suprimentoPotavel === true);
var sa = N.consulta("ch.periodo_retorno_calhas", null, "valor", "chuva — calhas");
if (sa.ok) M.param("período de retorno das calhas e condutores (recomendado)", sa.valor, "anos", "ch.periodo_retorno_calhas", "2019");
var ta = b("HidBombas", "./hidbombas.js");
if (J.recalque && ta) {
var ua = g(J.recalque), va = b("HidPressao", "./hidpressao.js");
if (!(ua.bombas && ua.bombas.length) && va && va.bombasRecalque) ua.bombas = va.bombasRecalque();
if (ua.vazao_m3h == null && ua.consumoDiario_L == null && ca != null) { ua.consumoDiario_L = ca; M.premissa("consumo diário do recalque da água de chuva", e(ca) + " L/dia (a demanda não potável); informe horasFuncionamento ou vazao_m3h", "entrada"); }
var wa = ta.calcular(ua, N, null);
P.bomba = wa;
c(wa.verificacoes).forEach(function (ya) { var za = g(ya); za.id = "chuva-" + ya.id; za.sistema = "chuva"; M.verificacoes.push(za); });
c(wa.avisos).forEach(function (ya) { var za = g(ya); za.id = "chuva-" + ya.id; za.sistema = "chuva"; M.avisos.push(za); });
} else if (J.recalque && !ta) M.pend("entrada.chuva.recalque", "motor de recalque (HidBombas) indisponível", "chuva — bomba", "carregar js/hidbombas.js");
else M.pend("entrada.chuva.recalque", "recalque da água não potável (cotas, linha de sucção e de recalque, horas de funcionamento ou vazão) não informado: bomba não dimensionada", "chuva — bomba", "informar o recalque como no sistema de recalque");
P.qualidade = (N.linhas("ch.qualidade_agua_uso_nao_potavel", null, "chuva — qualidade") || []).map(function (ya) { return { parametro: ya.parametro, valor: ya.valor }; });
["cloro_residual_livre_min", "cloro_residual_livre_max_recomendado", "cloro_residual_livre_max_permitido", "monitoramento_minimo", "amostra_local"].forEach(function (ya) {
var za = N.consulta("ch.desinfeccao_monitoramento", { item: ya }, "valor", "chuva — desinfecção"); if (za.ok) P.qualidade.push({ parametro: ya, valor: za.valor + (za.linha.unidade ? " " + za.linha.unidade : ""), itemNorma: za.linha.item_norma, descricao: za.linha.descricao });
});
P.manutencao = (N.linhas("ch.frequencia_manutencao", null, "chuva — manutenção") || []).map(function (ya) { return { componente: ya.componente, frequencia: ya.frequencia }; });
P.reuso = x(J, M, N, ca);
P.itensOrcamento = G(P);
var xa = M.fechar(P);
xa.fonteAviso = "NBR 15527:2019 conferida no TEXTO (11/12/2026) em cópia de consulta — a RA ainda precisa do exemplar licenciado. A 2019 não traz método de dimensionamento do reservatório nem coeficiente de escoamento (entradas do projetista). NBR 16783:2019 (reúso): sem exemplar, nenhum valor verificado.";
return xa;
}
var I = { VERSAO: 1, SINAPI_COMP: y, SINAPI_RESERV: z, SINAPI_BOMBA: A, calcular: H, simular: r, volumeMinimo: t, atendeCurva: C, escolheBomba: F, escolheReservatorio: E, itensOrcamento: G };
a.HidChuva = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
