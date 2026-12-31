/*RA:779beebf88ad8fce8a30417b7c6b5f46:55bab1739496f919be07b6abb3730a52*/
(function (a) {
"use strict";
function b(x, y) {
if (a[x]) return a[x];
if (typeof require === "function") { try { return require(y); } catch (z) {} }
return null;
}
function c(x) { return Array.isArray(x) ? x : []; }
function d(x) { var y = Number(x); return x !== null && x !== "" && x !== undefined && isFinite(y) ? y : null; }
function e() { for (var x = 0; x < arguments.length; x++) { var y = d(arguments[x]); if (y != null) return y; } return null; }
function f(x, y) { return x == null || !isFinite(x) ? "—" : x.toFixed(y == null ? 1 : y).replace(".", ","); }
var g = 1e-9, h = 3;
var i = function () { return b("ClimCarga", "./climcarga.js"); };
var j = [["cassete", /cassete|k-?7/i], ["pisoteto", /piso.?teto/i], ["duto", /dut[oa]|built.?in/i], ["janela", /janela|window/i],
["vrf", /\bvrf\b|vrv/i], ["multisplit", /multi.?split/i], ["hiwall", /hi.?wall|high wall/i]];
function k(x) { var y = (x.linha || "") + " " + (x.descricao || ""); for (var z = 0; z < j.length; z++) if (j[z][1].test(y)) return j[z][0]; return "outro"; }
function l(x) { return /quente/i.test(x.descricao || "") ? "quente_frio" : "frio"; }
function m(x) {
x = x || {}; var y = i();
var z = e(x.capacidadeResfriamento_Btu_h, x.capacidadeNominalResfriamento_Btu_h);
if (z != null) return z;
var A = e(x.capacidadeResfriamento_W, d(x.capacidadeResfriamento_kW) != null ? x.capacidadeResfriamento_kW * 1000 : null, d(x.capacidadeNominalResfriamento_kW) != null ? x.capacidadeNominalResfriamento_kW * 1000 : null);
return A != null && y ? y.conv.W_para_BTUh(A) : null;
}
function n(x) {
x = x || {}; var y = i();
var z = e(x.capacidadeResfriamento_W, d(x.capacidadeResfriamento_kW) != null ? x.capacidadeResfriamento_kW * 1000 : null, d(x.capacidadeNominalResfriamento_kW) != null ? x.capacidadeNominalResfriamento_kW * 1000 : null);
if (z != null) return z;
var A = m(x); return A != null && y ? y.conv.BTUh_para_W(A) : null;
}
function o(x, y) { return c(x && x.conectores).filter(function (z) { return z.sistema === y; })[0] || null; }
function p(x) {
if (x && Array.isArray(x.itens)) return { itens: x.itens.filter(function (z) { return !z.dominio || z.dominio === "clim"; }), fontes: c(x.fontes || (x.meta && x.meta.fontes)) };
var y = b("HidCatalogo", "./hidcatalogo.js");
if (y && y.itens) return { itens: y.itens().filter(function (z) { return z.dominio === "clim"; }), fontes: c(y.meta && y.meta.fontes).filter(function (z) { return z.dominio === "clim"; }) };
return { itens: [], fontes: [] };
}
function q(x, y, z) {
var A = c(x).filter(function (B) { return B.json === y; })[0];
return A ? c(A.tabelas).filter(function (B) { return B.nome === z; })[0] || null : null;
}
function r(x, y) { return c(x).filter(function (z) { return z.json === y; })[0] || null; }
function s(x) {
var y = p(x), z = i(), A = [];
var B = y.itens.filter(function (D) { return D.tipo === "evaporadora"; }), C = y.itens.filter(function (D) { return D.tipo === "condensadora"; });
B.forEach(function (D) {
var E = m(D.dados), F = l(D);
var G = C.filter(function (aa) {
if (aa.fabricante !== D.fabricante || aa.linha !== D.linha || l(aa) !== F) return false;
var ba = m(aa.dados); return ba != null ? ba === E : (z ? z.numeros(aa.descricao).indexOf(E) >= 0 : false);
});
if (G.length > 1) { var H = String(D.codigo).slice(-1); var I = G.filter(function (aa) { return String(aa.codigo).slice(-1) === H; }); if (I.length) G = I; }
var J = G[0]; if (!J) return;
var K = J.dados || {}, L = D.dados || {}, M = (J.fonte || {}).json;
var N = e(K.comprimentoEquivalenteMaximo_m, L.comprimentoEquivalenteMaximo_m), O = e(K.comprimentoMaximoTubulacao_m, K.comprimentoTubosMaximo_m, L.comprimentoMaximoTubulacao_m);
var P = K.compCurvaEquivalente && z ? z.numeros(K.compCurvaEquivalente).filter(function (aa) { return aa > 0; })[0] : null;
var Q = Object.keys(K).filter(function (aa) { return /^cargaAdicional_g_por_m/.test(aa); })[0], R = Q ? d(K[Q]) : null, S = e(K.comprimentoSemAdicaoDeRefrigerante_m);
if (Q && S == null) { var T = /acima_de_(\d+)(?:_(\d+))?_m/.exec(Q); if (T) S = Number(T[1] + (T[2] ? "." + T[2] : "")); }
var U = q(y.fontes, M, "limites_interligacao"), V = null;
if (U && U.dados && U.dados.regra && z) V = z.numeroAntesDe(U.dados.regra, /m de subida/);
var W = q(y.fontes, M, "espessura_minima_tubulacao_mm"), X = null, Y = r(y.fontes, M);
if (W && W.dados) X = c(Object.keys(W.dados).map(function (aa) { return d(W.dados[aa]); })).filter(function (aa) { return aa != null; })[0] || null;
if (X == null && Y && z) { var Z = /espessura m[ií]nima[^0-9]{0,20}([\d,]+)\s*mm/i.exec(Y.observacao || ""); if (Z) X = z.numeros(Z[1])[0]; }
var _ = o(J, "frigorigeno_liquido") || o(D, "frigorigeno_liquido"), $ = o(J, "frigorigeno_succao") || o(D, "frigorigeno_succao");
A.push({
id: D.codigo + "+" + J.codigo, fabricante: D.fabricante, linha: D.linha, tipo: k(D), ciclo: F,
refrigerante: K.refrigerante || L.refrigerante || "",
capacidade_BTUh: E, capacidade_W: n(D.dados) || n(J.dados),
evaporadora: { codigo: D.codigo, descricao: D.descricao, dim: D.dim || {}, peso_kg: e(L.pesoEvaporadora_kg, L.massaSemEmbalagem_kg),
vazaoAr_m3h: e(L.vazaoArMaximaResfriamento_m3_h, L.vazaoDeAr_m3_h), ruido: L.ruidoEvaporadoraResfriamento_dBA_A_M_B_SL || null,
dreno: o(D, "dreno"), fonte: D.fonte },
condensadora: { codigo: J.codigo, descricao: J.descricao, dim: J.dim || {}, peso_kg: e(K.pesoCondensadora_kg, K.massaSemEmbalagem_kg),
ruido_dBA: e(K.ruidoCondensadoraResfriamento_dBA), fonte: J.fonte },
limites: { comprimentoMax_m: N != null ? N : O, tipoComprimento: N != null ? "equivalente" : (O != null ? "linear" : null), acrescimoPorConexao_m: N != null ? P : null,
desnivelMax_m: e(K.desnivelMaximo_m, L.desnivelMaximo_m), comprimentoMin_m: e(K.comprimentoMinimo_m, K.comprimentoTubosMinimo_m),
semCargaAdicional_m: S, gPorM: R, padraoFabrica_m: e(K.comprimentoTubosPadrao_m), sifaoSuccaoACada_m: V, espessuraParedeTubo_mm: X },
diametros: { liquido_mm: _ ? d(_.dn_mm) : null, liquido_pol: _ ? _.dn_pol : "", succao_mm: $ ? d($.dn_mm) : null, succao_pol: $ ? $.dn_pol : "",
tabela: q(y.fontes, M, "diametros_linhas_por_modelo_e_comprimento_equivalente"), modelo: (/_(\d{2})\b/.exec(J.descricao || "") || [])[1] || null },
eletrica: { disjuntor_A: e(K.disjuntorRecomendado_A, K.disjuntor_A), corrente_A: e(K.correnteMaximaOperacao_A, K.correnteMaxima_A, K.correnteEletrica_A),
caboAlimentacao: K.caboAlimentacao || "", caboInterligacao: K.caboInterligacao || "", alimentacao: L.alimentacao || K.alimentacao || "" },
fonteFicha: Y ? { arquivo: Y.arquivo, url: Y.url, edicao: Y.edicao } : null
});
});
return A;
}
function t(x, y, z, A, B, C) {
A = A || {};
var D = C || s(z), E = [];
var F = D.filter(function (O) { return O.tipo === x; });
var G = { status: "pendente", conjunto: null, alternativas: [], passos: E, necessaria_BTUh: null };
if (!F.length) {
if (B) B.pendencia("catalogo.clim." + x, "sem catálogo de " + x + " extraído (dados-fonte/hidro/catalogos) — a solução é sugerida, o modelo do equipamento não", "equipamento " + x);
E.push("sem catálogo de " + x); return G;
}
if (y == null) { E.push("carga requerida indisponível"); return G; }
var H = d(A.folga_pct) || 0, I = y * (1 + H / 100);
G.necessaria_BTUh = Math.round(I);
E.push("necessária = " + Math.round(y) + " BTU/h × (1 + " + f(H) + " %) = " + Math.round(I) + " BTU/h" + (H ? " (folga declarada)" : " (sem folga: menor que atende — CONTRATO-CLIMA §6.7)"));
var J = A.ciclo || "frio";
var K = F.filter(function (O) { return O.ciclo === J; });
if (!K.length) { K = F; E.push("ciclo " + J + " sem modelo no catálogo: considerados todos"); }
var L = A.fabricante ? K.filter(function (O) { return String(O.fabricante).toLowerCase().indexOf(String(A.fabricante).toLowerCase()) >= 0; }) : [];
if (A.fabricante && L.length) K = L;
var M = K.filter(function (O) { return O.capacidade_BTUh != null && O.capacidade_BTUh >= I - g; });
M.sort(function (O, P) {
return (O.capacidade_BTUh - P.capacidade_BTUh) || ((P.limites.comprimentoMax_m || 0) - (O.limites.comprimentoMax_m || 0)) || String(O.id).localeCompare(String(P.id));
});
if (!M.length) {
var N = K.reduce(function (O, P) { return P.capacidade_BTUh > (O ? O.capacidade_BTUh : -Infinity) ? P : O; }, null);
G.status = "reprovado"; G.maiorDoCatalogo_BTUh = N ? N.capacidade_BTUh : null;
E.push("nenhum " + x + " do catálogo atende: o maior tem " + (N ? N.capacidade_BTUh : "—") + " BTU/h");
return G;
}
G.status = "ok"; G.conjunto = M[0]; G.alternativas = M.slice(1, 1 + h);
E.push("escolhido " + M[0].fabricante + " " + M[0].id + " — " + M[0].capacidade_BTUh + " BTU/h (menor do catálogo que atende" + (M.length > 1 ? "; " + (M.length - 1) + " alternativa(s)" : "") + ")");
return G;
}
function u(x, y) { var z = null; c(y).forEach(function (A) { if (A.tipo === x && A.capacidade_BTUh != null && (z == null || A.capacidade_BTUh > z)) z = A.capacidade_BTUh; }); return z; }
function v(x, y, z) {
var A = x.limites || {}, B = [], C = { cargaAdicional_g: null, sifoesSuccao: null, comprimentoEquivalente_m: null }, D = x.fonteFicha;
function E(L, M, N, O, P, Q, R) {
var S = P === null ? "pendente" : (P ? "ok" : "reprovado");
B.push({ id: "clv-" + z + "-" + B.length, sistema: "clim", alvo: z, nome: L, valor: M, limite: N, unidade: O,
eta: P === null || !N ? null : (R === "min" ? N / Math.max(M, g) : M / N), ok: P, status: S, passos: Q,
fonte: D ? { chave: "catalogo:" + x.id, norma: x.fabricante, edicao: D.edicao, pagina: (x.condensadora.fonte || {}).pagina, tabela: D.arquivo, tipo: "fabricante" } : null });
}
var F = d(y.comprimento_m), G = d(y.conexoes) || 0, H = Math.abs(d(y.desnivel_m) || 0);
var I = F, J = ["comprimento linear = " + f(F, 2) + " m"];
if (A.tipoComprimento === "equivalente") {
if (A.acrescimoPorConexao_m != null) { I = F + G * A.acrescimoPorConexao_m; J.push("equivalente = " + f(F, 2) + " + " + G + " conexão(ões) × " + f(A.acrescimoPorConexao_m, 2) + " m = " + f(I, 2) + " m"); }
else { I = null; J.push("o catálogo dá comprimento EQUIVALENTE e não o acréscimo por conexão: pendente"); }
}
C.comprimentoEquivalente_m = I;
if (A.comprimentoMax_m == null || I == null) E("comprimento da linha frigorígena", I, A.comprimentoMax_m, "m", null, J.concat(["limite do fabricante não consta do catálogo"]));
else E("comprimento da linha frigorígena (" + A.tipoComprimento + ")", I, A.comprimentoMax_m, "m", I <= A.comprimentoMax_m, J.concat([f(I, 2) + " ≤ " + f(A.comprimentoMax_m, 1) + " m"]));
if (A.desnivelMax_m == null) E("desnível evaporadora × condensadora", H, null, "m", null, ["desnível máximo não consta do catálogo"]);
else E("desnível evaporadora × condensadora", H, A.desnivelMax_m, "m", H <= A.desnivelMax_m, [f(H, 2) + " ≤ " + f(A.desnivelMax_m, 1) + " m"]);
if (A.comprimentoMin_m != null) E("comprimento mínimo da linha", F, A.comprimentoMin_m, "m", F >= A.comprimentoMin_m, [f(F, 2) + " ≥ " + f(A.comprimentoMin_m, 1) + " m (abaixo: completar com serpentina)"], "min");
if (A.semCargaAdicional_m != null && F != null) {
var K = Math.max(0, F - A.semCargaAdicional_m);
if (K <= 0) C.cargaAdicional_g = 0;
else if (A.gPorM != null) C.cargaAdicional_g = Math.round(K * A.gPorM);
else C.cargaAdicional_pendente = "o catálogo não traz a carga adicional por metro (g/m) — consultar o manual de instalação";
C.cargaAdicionalPassos = K <= 0 ? ["linha ≤ " + f(A.semCargaAdicional_m, 1) + " m: sem carga adicional"] :
(A.gPorM != null ? ["(" + f(F, 2) + " − " + f(A.semCargaAdicional_m, 1) + ") m × " + f(A.gPorM, 0) + " g/m = " + C.cargaAdicional_g + " g de " + (x.refrigerante || "refrigerante")] : [C.cargaAdicional_pendente]);
} else C.cargaAdicional_pendente = "o catálogo não diz até quantos metros a carga de fábrica atende";
if (d(y.desnivel_m) > 0) C.sifoesSuccao = A.sifaoSuccaoACada_m ? Math.floor(d(y.desnivel_m) / A.sifaoSuccaoACada_m) : null;
return { verificacoes: B, extras: C, ok: B.every(function (L) { return L.status === "ok"; }) };
}
var w = { VERSAO: 1, TIPOS_RE: j, catalogo: p, conjuntos: s, escolher: t, maiorDoTipo: u, verificarLinha: v, tipoDe: k };
a.ClimEquip = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
