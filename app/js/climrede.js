/*RA:1bc15bb0c16751f12685f1280714e29e:f04baf855191ee1d0690366478c4c41e*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) {} }
return null;
}
function c(y) { return Array.isArray(y) ? y : []; }
function d(y) { var z = Number(y); return y !== null && y !== "" && y !== undefined && isFinite(z) ? z : null; }
function e(y) { return Math.round(y * 1000) / 1000; }
function f(y, z) { return y == null || !isFinite(y) ? "—" : y.toFixed(z == null ? 1 : z).replace(".", ","); }
var g = 1.204, h = 1.81e-5, i = 0.01, j = 5, k = 80;
function l(y, z) {
if (y < 2300) return 64 / y;
var A = 0.02;
for (var B = 0; B < 30; B++) { var C = -2 * Math.log(z / 3.7 + 2.51 / (y * Math.sqrt(A))) / Math.LN10; A = 1 / (C * C); }
return A;
}
function m(y, z, A, B) { var C = Math.PI * z * z / 4, D = y / C, E = B * D * z / h; return l(E, A / z) / z * B * D * D / 2; }
function n(y, z, A, B) {
var C = i, D = j;
for (var E = 0; E < k; E++) { var F = (C + D) / 2; if (m(y, F, A, B) > z) C = F; else D = F; }
return (C + D) / 2;
}
function o(y, z) { return 1.30 * Math.pow(y * z, 0.625) / Math.pow(y + z, 0.25); }
function p(y, z) {
var A = i, B = j;
for (var C = 0; C < k; C++) { var D = (A + B) / 2; if (o(D, D * z) < y) A = D; else B = D; }
var E = (A + B) / 2; return { a: E, b: E * z };
}
var q = 1e-6;
function r(y) { var z = b("ClimCarga", "./climcarga.js"); var A = z ? z.numeros(String(y || "").split("(")[0]) : []; return A.length ? A[0] : null; }
function s(y, z, A) {
var B = b("ClimEquip", "./climequip.js"), C = y.diametros || {}, D = [], E = [];
var F = C.liquido_mm, G = C.succao_mm, H = "conector da unidade (catálogo)";
var I = B ? B.verificarLinha(y, z, y.id) : null;
if (C.tabela && C.tabela.dados && C.modelo && C.tabela.dados[C.modelo]) {
var J = C.tabela.dados[C.modelo], K = b("ClimCarga", "./climcarga.js"), L = null;
var M = /equivalente/i.test(C.tabela.nome || ""), N = M ? (I && I.extras ? I.extras.comprimentoEquivalente_m : null) : z.comprimento_m;
if (N == null) E.push("comprimento equivalente da linha (a tabela de diâmetros do manual é por equivalente)");
else Object.keys(J).forEach(function (U) { var V = K.numeros(String(U).replace(/m/gi, " m")), W = V.length ? V[V.length - 1] : null; if (W != null && N <= W && (!L || W < L.max)) L = { k: U, max: W }; });
if (L) {
var O = J[L.k], P = r(O.expansao || O.liquido), Q = r(O.succao);
if (P != null) F = P; if (Q != null) G = Q;
H = "tabela do manual (pág. " + C.tabela.pagina + "), modelo " + C.modelo + ", faixa " + L.k;
} else if (N != null) E.push("comprimento " + (M ? "equivalente " : "") + f(N, 2) + " m fora das faixas da tabela de diâmetros do manual");
}
D.push("líquido Ø " + f(F, 2) + " mm, sucção Ø " + f(G, 2) + " mm — " + H);
var R = { status: "pendente", espessura_mm: null };
if (A) {
var S = A.linhas("cl.isolamento.espessura", null, "isolamento da linha frigorígena");
if (S) {
var T = S.filter(function (U) { return d(U.dn_mm_max) != null && d(U.dn_mm_max) >= Math.max(F || 0, G || 0); }).sort(function (U, V) { return U.dn_mm_max - V.dn_mm_max; })[0];
if (T) { R = { status: "ok", espessura_mm: d(T.espessura_mm) }; D.push("isolamento " + f(R.espessura_mm, 0) + " mm (até Ø " + T.dn_mm_max + " mm)"); }
}
}
return { liquido_mm: F, succao_mm: G, origem: H, isolamento: R, paredeTubo_mm: (y.limites || {}).espessuraParedeTubo_mm,
comprimento_m: e(z.comprimento_m), conexoes: z.conexoes, desnivel_m: e(z.desnivel_m), segmentos: z.segmentos,
verificacoes: I ? I.verificacoes : [], extras: I ? I.extras : {}, passos: D, pendencias: E };
}
function t(y, z, A, B, C) {
var D = b("BimInst", "./biminst.js"), E = [], F = [];
var G = c(A).map(function (Z) { return { d: Z, L: Math.abs(Z.x - y.x) + Math.abs(Z.z - y.z), cai: y.y - Z.y > 0 }; })
.sort(function (Z, _) { return Z.cai !== _.cai ? (Z.cai ? -1 : 1) : Z.L - _.L; });
var H = { destino: null, sifao: false, bomba: false, dn: null, material: "pvc_soldavel", queda_m: null, comprimentoH_m: null, inclinacaoDisp_pct: null, inclinacaoMin_pct: null,
status: "pendente", segmentos: [], passos: E, pendencias: F };
if (!G.length) { F.push("destino do dreno"); E.push("nenhum ponto de esgoto/pluvial no modelo: informar o destino (gotejar na fachada não)"); return H; }
var I = G[0].d; H.destino = I; H.comprimentoH_m = e(G[0].L);
H.queda_m = e(y.y - I.y);
H.sifao = I.tipo === "esgoto";
if (H.sifao) E.push("destino esgoto: SIFÃO no dreno (fecho hídrico contra odor — C1 §6.12)");
var J = z && z.evaporadora && z.evaporadora.dreno ? d(z.evaporadora.dreno.dn_mm) : null, K = D && D.MATERIAIS && D.MATERIAIS.pvc_soldavel ? D.MATERIAIS.pvc_soldavel.dns : null;
var L = function (Z) { return B ? B.consulta("cl.nbr16655_1.requisitos", { parametro: Z }, "valor", "dreno") : { ok: false }; };
var M = L("dreno_dn_min"), N = M.ok ? d(M.valor) : null;
if (J == null && N == null) F.push("diâmetro da saída de dreno da evaporadora (catálogo)");
else if (!K) F.push("lista comercial de PVC soldável (biminst)");
else {
var O = Math.max(J || 0, N || 0); H.dn = K.filter(function (Z) { return Z >= O; })[0] || null; H.dnMinNorma = N;
E.push((J != null ? "saída de dreno Ø " + f(J, 0) + " mm" : "saída de dreno não consta do catálogo") + (N != null ? "; mínimo " + N + " mm (NBR 16655-1 4.5.4)" : "") + " → tubo DN " + H.dn);
}
var P = L("dreno_inclinacao_min");
if (!P.ok) P = B ? B.consulta("cl.dreno.inclinacao_minima", null, "valor", "dreno") : { ok: false };
if (P.ok) { H.inclinacaoMin_pct = d(P.valor); H.inclinacaoFonte = P.fonte; }
var Q = L("dreno_condensado"), R = b("ClimCarga", "./climcarga.js");
if (Q.ok && R && z && z.capacidade_BTUh) {
var S = R.numeroAntesDe(Q.linha.unidade, /BTU/);
if (S) { H.condensado_Lh = Math.round(z.capacidade_BTUh / S * d(Q.valor) * 100) / 100; E.push("condensado ≈ " + f(H.condensado_Lh, 2) + " L/h (" + Q.valor + " L/h por " + S + " BTU/h, NBR 16655-1 4.5.4)"); }
}
if (H.queda_m <= 0) { H.bomba = true; E.push("destino " + f(-H.queda_m, 2) + " m ACIMA (ou no nível) da evaporadora: BOMBA DE DRENO"); }
else if (H.comprimentoH_m > 0) {
H.inclinacaoDisp_pct = e(H.queda_m / H.comprimentoH_m * 100);
if (H.inclinacaoMin_pct == null) E.push("queda de " + f(H.queda_m, 2) + " m em " + f(H.comprimentoH_m, 2) + " m (" + f(H.inclinacaoDisp_pct, 2) + " %): inclinação mínima pendente de fonte");
else if (H.inclinacaoDisp_pct < H.inclinacaoMin_pct) { H.bomba = true; E.push("inclinação disponível " + f(H.inclinacaoDisp_pct, 2) + " % < mínima " + f(H.inclinacaoMin_pct, 2) + " %: BOMBA DE DRENO"); }
else E.push("inclinação disponível " + f(H.inclinacaoDisp_pct, 2) + " % ≥ mínima " + f(H.inclinacaoMin_pct, 2) + " %: por gravidade");
}
var T = H.bomba || H.inclinacaoMin_pct == null ? 0 : H.inclinacaoMin_pct / 100, U = y.y - T * H.comprimentoH_m;
var V = [{ x: y.x, y: y.y, z: y.z }, { x: I.x, y: y.y - T * Math.abs(I.x - y.x), z: y.z }, { x: I.x, y: U, z: I.z }, { x: I.x, y: I.y, z: I.z }];
for (var W = 1; W < V.length; W++) { var X = V[W - 1], Y = V[W]; if (Math.abs(X.x - Y.x) + Math.abs(X.y - Y.y) + Math.abs(X.z - Y.z) > q) H.segmentos.push({ p1: X, p2: Y, aplicacao: H.bomba ? "bomba" : (Math.abs(Y.y - X.y) > Math.abs(Y.x - X.x) + Math.abs(Y.z - X.z) ? "parede" : (C ? "forro" : "parede")) }); }
if (I.tipo === "externo") { F.push("destino do dreno (externo: ligar a pluvial/esgoto)"); if (B) B.pendencia("dreno.destino", "dreno sem ponto de pluvial/esgoto no modelo: levado ao pé da condensadora", "dreno"); }
H.status = F.length || (!H.bomba && H.inclinacaoMin_pct == null) ? "pendente" : "ok";
return H;
}
function u(y, z, A, B, C) {
A = A || {};
var D = [], E = [], F = { vazao_m3h: y, status: "pendente", passos: D, pendencias: E };
function G(Y, Z, _, $) {
if (d(A[Y]) != null) { D.push(Y + " = " + A[Y] + " (entrada)"); return d(A[Y]); }
var aa = B ? B.consulta(Z, _, $, "duto" + (C ? " (" + C + ")" : "")) : { ok: false };
if (aa.ok) return d(aa.valor);
E.push(Z); return null;
}
var H = G("perdaUnitaria_Pa_m", "cl.duto.perda_unitaria", null, "valor"), I = G("rugosidade_mm", "cl.duto.rugosidade", { material: "duto_chapa" }, "epsilon_mm");
var J = b("ClimCarga", "./climcarga.js"), K = J ? J.rotuloDe("cl.duto.velocidade_maxima", C) : null;
var L = d(A.velocidadeMax_ms) != null || K ? G("velocidadeMax_ms", "cl.duto.velocidade_maxima", { trecho: A.trecho || "principal", uso: K }, "v_ms") : null;
if (L == null && !K && d(A.velocidadeMax_ms) == null) { E.push("cl.duto.velocidade_maxima[uso=" + C + "]"); if (B) B.pendencia("cl.duto.velocidade_maxima[uso=" + C + "]", "uso sem rótulo na tabela de velocidades", "duto"); }
if (y == null) { E.push("vazão de ar"); return F; }
if (H == null || I == null) { D.push("perda unitária ou rugosidade sem fonte: diâmetro não calculado"); return F; }
var M = y / 3600, N = n(M, H, I / 1000, g), O = d(A.razaoAspecto) || 1, P = p(N, O);
var Q = M / (Math.PI * N * N / 4), R = M / (P.a * P.b);
F.De_mm = Math.round(N * 1000); F.a_mm = Math.round(P.a * 1000); F.b_mm = Math.round(P.b * 1000); F.velocidade_ms = e(R); F.velocidadeCircular_ms = e(Q);
F.perda_Pa = z != null ? e(H * z) : null;
D.push("D (igual perda, R = " + f(H, 2) + " Pa/m, ε = " + f(I, 3) + " mm) = " + F.De_mm + " mm; retangular " + F.a_mm + " × " + F.b_mm + " mm (Huebscher, razão " + f(O, 2) + ")");
D.push("v = Q/A = " + f(M, 4) + " / (" + f(P.a, 3) + " × " + f(P.b, 3) + ") = " + f(R, 2) + " m/s");
if (L == null) { F.verificacaoVelocidade = { status: "pendente", valor: R, limite: null }; }
else F.verificacaoVelocidade = { status: R <= L ? "ok" : "reprovado", valor: e(R), limite: L };
if (B) {
var S = function (Y) { var Z = B.consulta("cl.nbr16401_1.regras", { parametro: Y }, "valor", "duto (NBR 16401-1)"); return Z.ok ? d(Z.valor) : null; };
var T = d(A.classePressao_Pa) != null ? d(A.classePressao_Pa) : S("classe_pressao_padrao");
var U = T != null ? B.consulta("cl.nbr16401_1.duto_classe_pressao", { classe_pa: T }, "v_max_ms", "duto (classe de pressão)") : { ok: false };
F.verificacaoClasse = U.ok ? { status: R <= d(U.valor) ? "ok" : "reprovado", valor: e(R), limite: d(U.valor), classe_Pa: T, item: "NBR 16401-1 Tabela 1" + (d(A.classePressao_Pa) == null ? " (classe 250 por 10.4.1.3)" : "") }
: { status: "pendente", valor: e(R), limite: null, classe_Pa: T };
var V = S("perda_unitaria_min"), W = S("perda_unitaria_max");
F.verificacaoPerda = V != null && W != null ? { status: H >= V && H <= W ? "ok" : "reprovado", valor: H, de: V, a: W, item: "NBR 16401-1 10.2.3.1" } : { status: "pendente", valor: H };
D.push("classe de pressão " + T + " Pa: v ≤ " + (U.ok ? f(d(U.valor), 1) : "—") + " m/s; perda unitária " + f(H, 2) + " Pa/m na faixa " + f(V, 1) + " a " + f(W, 1) + " Pa/m (NBR 16401-1)");
}
var X = [F.verificacaoVelocidade, F.verificacaoClasse, F.verificacaoPerda].some(function (Y) { return Y && Y.status === "reprovado"; });
F.status = E.length ? "pendente" : (X ? "reprovado" : "ok");
return F;
}
function v(y, z, A) {
var B = z && d(z.deltaT_K) != null ? d(z.deltaT_K) : null;
if (B == null && A) { var C = A.consulta("cl.insuflamento.delta_t", null, "valor", "vazão de insuflamento"); if (C.ok) B = d(C.valor); }
var D = b("ClimCarga", "./climcarga.js");
if (B == null || !D) return null;
return y / D.psicro.arSensivel_W(1, g, 0, B);
}
function w(y, z, A, B) {
var C = Math.max(1, d(z) || 1);
if (A) A.pendencia("catalogo.clim.terminais", "seleção de grelha/difusor (alcance, ruído, perda) sem catálogo extraído (Trox/Tropical)", "terminais de " + (B || "?"));
return { quantidade: C, vazaoCada_m3h: y == null ? null : e(y / C), status: "pendente", passos: ["seleção do modelo pendente de catálogo (Trox/Tropical)"] };
}
var x = { VERSAO: 1, frigorigena: s, dreno: t, duto: u, vazaoPelaCarga: v, terminais: w,
fisica: { perdaUnit: m, diametroIgualPerda: n, huebscher: o, retangularDe: p, colebrook: l, RHO_PADRAO: g } };
a.ClimRede = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
