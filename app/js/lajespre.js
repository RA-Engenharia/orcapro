/*RA:b28d64bf437a268a1ee3be750ed9d818:67636f563d78ead2028a05372b57c827*/
(function (a) {
"use strict";
function b(M, N) { if (a[M]) return a[M]; if (typeof require === "function") { try { return require(N); } catch (O) {} } return null; }
var c = b("LajesPreDados", "./lajespredados.js");
var d = 101.971621;
var e = 1e-9;
var f = 7850;
function g(M, N) { if (M == null || M === "") return N; var O = Number(M); return isFinite(O) ? O : N; }
function h(M) { return Math.round(M * 100) / 100; }
function i(M) { return Math.round(M * 1000) / 1000; }
function j(M) { return M == null ? M : JSON.parse(JSON.stringify(M)); }
function k(M) { return Array.isArray(M) ? M : []; }
function l(M) {
if (!c || !M || !M.fonte) return "";
var N = c.fontes[M.fonte.id];
return N ? (N.fabricante + " — " + N.documento + " (" + N.data + "), p. " + M.fonte.pag) : String(M.fonte.id);
}
function m() { return c ? c.tipos : []; }
function n() {
var M = [];
m().forEach(function (N) { N.series.forEach(function (O) { M.push({ tipo: N, serie: O }); }); });
return M.concat(o.map(function (N) { return { tipo: p(N.tipoId), serie: N }; }));
}
var o = [];
function p(M) { var N = null; m().forEach(function (O) { if (O.id === M) N = O; }); return N; }
function q(M) {
var N = null;
n().forEach(function (O) { if (O.serie.id === M) N = O.serie; });
return N;
}
function r(M) { var N = null; n().forEach(function (O) { if (O.serie.id === M) N = O.tipo; }); return N; }
function s(M) {
var N = M || {};
return n().filter(function (O) {
var P = O.serie;
if (N.tipo && O.tipo && O.tipo.id !== N.tipo) return false;
if (N.enchimento && N.enchimento !== "qualquer" && P.enchimento !== N.enchimento) return false;
if (N.fabricante && String(P.fabricante || "").toLowerCase().indexOf(String(N.fabricante).toLowerCase()) < 0) return false;
if (N.fonte && P.fonte && P.fonte.id !== N.fonte) return false;
if (N.hMin != null && P.h != null && P.h < N.hMin) return false;
if (N.hMax != null && P.h != null && P.h > N.hMax) return false;
if (N.semUsuario && P.usuario) return false;
return true;
}).map(function (O) { return O.serie; });
}
function t(M) {
var N = String(M == null ? "" : M).trim();
if (N === "S") return { tipo: "S", texto: "sem armadura adicional" };
if (N === "N" || N === "N/A") return { tipo: "N", texto: "não atende (fabricante: consultar outra altura)" };
var O = /^(\d)-(.+)$/.exec(N);
if (!O) return { tipo: "?", texto: N };
var P, Q;
if (O[2] === "5/16") { P = 8.0; Q = "CA50"; }
else {
P = Number(O[2].replace(",", "."));
Q = (P === 4.2 || P === 5.0 || P === 6.0 || P === 8.0) ? "CA60" : "CA50";
}
var R = Number(O[1]), S = Math.PI * P * P / 400;
return { tipo: "barras", n: R, d: P, aco: Q, areaCm2: i(R * S), massaKgM: i(R * S * 1e-4 * f), texto: R + " Ø " + String(P).replace(".", ",") + " mm " + Q };
}
function u(M) {
var N = g(M.intereixo, 0) / 100, O = g(M.bVigota, 12) / 100, P = M.hBase != null ? g(M.hBase, 3) / 100 : null;
var Q = [];
if (P == null) { P = 0.03; Q.push("hBase = 3 cm (padrão Belgo/Puma; a fonte desta série não informa)"); }
var R = (c && c.normas && c.normas.nervuraLarguraMinima ? c.normas.nervuraLarguraMinima.cm : 4) / 100;
var S = M.larguraEnch != null ? g(M.larguraEnch, 0) / 100 : null;
if (S == null && M.enchimento === "ceramica") { S = N - O; Q.push("largura da lajota/tavela = intereixo − largura da base da vigota (apoia nas bordas da base, como nas séries da Puma: 30 + 12 = 42; a fonte não informa)"); }
else if (S == null) { S = N - R; Q.push("largura do enchimento = intereixo − 4 cm (nervura mínima da NBR 14859-1:2002, 5.4; a fonte não informa)"); }
return { i: N, bv: O, hBase: P, hEnch: g(M.hEnch, 0) / 100, hCapa: g(M.hCapa, 0) / 100, h: g(M.h, 0) / 100, wEnch: S, comprEnch: M.comprEnch != null ? g(M.comprEnch, 0) / 100 : null,
nervura: N - S, assumidos: Q, degrau: S > N - O + e };
}
function v(M, N) {
for (var O = 0; O < M.length; O++) if (M[O] >= N - e) return O;
return -1;
}
var w = 100;
function x(M) { var N = [], O = Infinity; M.forEach(function (P) { O = Math.min(O, P); N.push(O); }); return N; }
function y(M, N) {
N = N || {};
var O = g(N.vaoM, NaN), P = N.sobrecargaKgfM2 != null ? g(N.sobrecargaKgfM2, NaN) : (N.sobrecargaKnM2 != null ? g(N.sobrecargaKnM2, NaN) * d : NaN);
var Q = g(N.revestimentoKgfM2, null), R = false;
if (Q == null) { Q = w; R = true; }
var S = { serieId: M.id, designacao: M.designacao, fonte: l(M), ok: false, status: "", avisos: [], notas: [] };
if (R) S.avisos.push("revestimento NÃO informado: adotado o padrão de " + w + " kgf/m² (1,0 kN/m²) — informe o revestimento real");
if (!isFinite(O) || O <= 0) { S.status = "entrada"; S.motivo = "informe o vão (m)"; return S; }
if (!isFinite(P) || P < 0) { S.status = "entrada"; S.motivo = "informe a sobrecarga acidental (kgf/m² ou kN/m²)"; return S; }
var T = M.tabela;
if (M.usuario && M.usuario.geometriaAlterada && !(T && T.origem === "usuario")) {
S.status = "parametro-do-usuario";
S.motivo = "série duplicada com parâmetros alterados: a tabela do fabricante NÃO vale para esta geometria; informe a tabela própria (origem \"usuario\") ou verifique pela nervura em js/conclaje.js";
S.parametroDoUsuario = true; return S;
}
if (N.apoio === "balanco" || N.apoio === "balanço") { S.status = "balanco"; S.motivo = "laje em balanço: as tabelas dos fabricantes são de laje bi-apoiada (apoio simples) — balanço exige cálculo próprio (momento negativo no engaste)"; return S; }
if (N.apoio && N.apoio !== "simples") S.avisos.push("as tabelas dos fabricantes são para apoio SIMPLES (laje unidirecional bi-apoiada); apoio \"" + N.apoio + "\" exige cálculo próprio");
if (T.tipo === "armadura-adicional") {
var U = g(M.base && M.base.permanenteAdicionalKgfM2, 0), V = Q == null ? 0 : Math.max(0, Q - U);
var W = P + V;
if (V > 0) S.notas.push("permanente adicional " + Q + " kgf/m² > " + U + " da tabela: a diferença (" + V + ") foi somada à sobrecarga (conservador)");
if (Q != null && Q < U) S.notas.push("permanente adicional " + Q + " < " + U + " da tabela: não abatido (a tabela já admite " + U + ")");
var X = v(T.vaosM, O), Y = v(T.cargasKgfM2, W);
S.vaoTabelaM = X < 0 ? null : T.vaosM[X]; S.cargaTabelaKgfM2 = Y < 0 ? null : T.cargasKgfM2[Y]; S.cargaEfetivaKgfM2 = W;
if (X < 0) { S.status = "vao-fora-da-tabela"; S.motivo = "vão " + O + " m acima do maior vão tabelado (" + T.vaosM[T.vaosM.length - 1] + " m)"; return S; }
if (Y < 0) { S.status = "carga-fora-da-tabela"; S.motivo = "carga " + h(W) + " kgf/m² acima da maior tabelada (" + T.cargasKgfM2[T.cargasKgfM2.length - 1] + ")"; return S; }
var Z = t(T.celulas[X][Y]);
S.celula = Z; S.celulaTexto = T.celulas[X][Y];
if (Z.tipo === "N") { S.status = "nao-atende"; S.motivo = "o fabricante marca esta célula como \"laje não ok / N/A\" (vão " + S.vaoTabelaM + " m, " + S.cargaTabelaKgfM2 + " kgf/m²)"; return S; }
if (Z.tipo === "?") { S.status = "celula-ilegivel"; S.motivo = "célula fora do formato: " + S.celulaTexto; return S; }
S.ok = true; S.status = "ok";
S.armaduraAdicional = Z.tipo === "S" ? { semArmaduraAdicional: true, texto: Z.texto } : { n: Z.n, dMm: Z.d, aco: Z.aco, areaCm2PorVigota: Z.areaCm2, massaKgMPorVigota: Z.massaKgM, texto: Z.texto, por: T.armaduraPor };
if (T.contraFlechaPorCarga) S.contraFlecha = { valor: T.contraFlechaPorCarga[Y], unidade: T.contraFlechaUnidade };
return S;
}
if (T.tipo === "vao-maximo") {
var _ = Q == null ? 100 : Q, $ = -1, aa;
for (aa = 0; aa < T.combinacoes.length; aa++) {
var ba = T.combinacoes[aa];
if (ba.acidentalKgfM2 >= P - e && ba.revestimentoKgfM2 >= _ - e) {
if ($ < 0 || ba.acidentalKgfM2 < T.combinacoes[$].acidentalKgfM2 || (ba.acidentalKgfM2 === T.combinacoes[$].acidentalKgfM2 && ba.revestimentoKgfM2 < T.combinacoes[$].revestimentoKgfM2)) $ = aa;
}
}
if ($ < 0) { S.status = "carga-fora-da-tabela"; S.motivo = "acidental " + h(P) + " + revestimento " + _ + " kgf/m² fora das combinações do fabricante (até 500 + 150)"; return S; }
S.combinacao = T.combinacoes[$]; S.vaoMaximoM = T.vaoMaxM[$];
S.notas.push("tabela ORIENTATIVA de vão máximo: o fabricante não publica a armadura adicional (pedir ao fornecedor/projeto de montagem)");
if (O > T.vaoMaxM[$] + e) { S.status = "vao-acima-do-maximo"; S.motivo = "vão " + O + " m > máximo " + T.vaoMaxM[$] + " m"; return S; }
S.ok = true; S.status = "ok"; S.armaduraAdicional = { informada: false, texto: "não informada pelo fabricante" }; return S;
}
if (T.tipo === "vao-maximo-por-vigota") {
var ca = Q == null ? 100 : Q;
if (ca > 100 + e) { S.status = "carga-fora-da-tabela"; S.motivo = "revestimento " + ca + " > 100 kgf/m² da tabela"; return S; }
var da = v(T.combinacoes.map(function (la) { return la.acidentalKgfM2; }), P);
if (da < 0) { S.status = "carga-fora-da-tabela"; S.motivo = "acidental " + h(P) + " acima de 500 kgf/m²"; return S; }
var ea = null;
T.vigotas.forEach(function (la) { if (!ea && x(la.vaoMaxM)[da] >= O - e) ea = la; });
if (!ea) { S.status = "vao-acima-do-maximo"; S.motivo = "vão " + O + " m acima do que 7 fios vencem (" + x(T.vigotas[T.vigotas.length - 1].vaoMaxM)[da] + " m)"; return S; }
S.ok = true; S.status = "ok"; S.vigota = { fios: ea.fios, codigos: ea.codigos }; S.vaoMaximoM = x(ea.vaoMaxM)[da];
S.armaduraAdicional = { informada: false, texto: ea.fios + " fios de protensão (vigota protendida)" };
if (T.anomalia) S.notas.push("anomalia da fonte: " + T.anomalia);
if (M.base && M.base.escoramento) S.notas.push("escoramento: " + M.base.escoramento);
return S;
}
if (T.tipo === "vao-maximo-por-painel") {
var fa = N.comCapa !== false;
var ga = (P + (Q == null ? 0 : Q)) / d;
var ha = null, ia = T.paineis[0];
for (var ja = 0; ja < ia.vaoMaxCm.length; ja++) if (ia.vaoMaxCm[ja].sobrecargaKnM2 >= ga - e) { ha = ja; break; }
if (ha == null) { S.status = "carga-fora-da-tabela"; S.motivo = "sobrecarga " + h(ga) + " kN/m² acima de 15"; return S; }
var ka = null;
T.paineis.forEach(function (la) { var ma = la.vaoMaxCm[ha][fa ? "comCapa" : "semCapa"]; if (!ka && ma * 0.01 >= O - e) ka = { painel: la, vaoMaxCm: ma }; });
S.sobrecargaTabelaKnM2 = ia.vaoMaxCm[ha].sobrecargaKnM2;
if (!ka) { S.status = "vao-acima-do-maximo"; S.motivo = "nenhum painel desta altura vence " + O + " m com " + h(ga) + " kN/m²"; return S; }
S.ok = true; S.status = "ok"; S.painel = { ordem: ka.painel.ordem, codigo: ka.painel.codigo }; S.vaoMaximoM = ka.vaoMaxCm / 100; S.comCapa = fa;
S.armaduraAdicional = { informada: false, texto: "protensão do painel (código " + (ka.painel.codigo || "não extraído") + ")" };
S.notas.push("vão da tabela = vão EFETIVO lef = l0 + a1 + a2 (documento, 4.1.2)");
return S;
}
S.status = "tipo-de-tabela"; S.motivo = "tipo de tabela desconhecido: " + T.tipo; return S;
}
function z(M) {
var N = [], O = c && c.normas ? c.normas.ensaioDoConjunto : { areaM2: 200, vaoM: 6, cargaAcidentalKnM2: 5 };
var P = g(M.vaoM, 0), Q = M.sobrecargaKgfM2 != null ? g(M.sobrecargaKgfM2, 0) : g(M.sobrecargaKnM2, 0) * d, R = g(M.areaM2, 0);
if (P > O.vaoM + e) N.push({ codigo: "ensaio-vao", texto: "vão " + P + " m > " + O.vaoM + " m: a NBR 14859-1:2002, 6.3.1-b exige ensaio do conjunto de componentes (anexo A) — a tabela do fabricante não substitui" });
if (Q / d > O.cargaAcidentalKnM2 + e) N.push({ codigo: "ensaio-carga", texto: "carga acidental " + h(Q / d) + " kN/m² > " + O.cargaAcidentalKnM2 + ": a NBR 14859-1:2002, 6.3.1-c exige ensaio do conjunto" });
if (R > O.areaM2 + e) N.push({ codigo: "ensaio-area", texto: "obra com " + R + " m² de laje pré-fabricada (> " + O.areaM2 + " m²): a NBR 14859-1:2002, 6.3.1-a exige ensaio do conjunto" });
return N;
}
function A(M, N, O) {
N = N || {};
var P = { serieId: M.id, fonte: l(M), porM2: {}, publicado: {}, assumidos: [] };
if (M.tabela.tipo === "vao-maximo-por-painel") {
var Q = N.comCapa !== false;
P.porM2.paineisM2 = 1; P.publicado.pesoProprioKnM2 = Q ? M.pesoProprioKnM2.comCapa : M.pesoProprioKnM2.semCapa; P.publicado.pesoProprioKgfM2 = h(P.publicado.pesoProprioKnM2 * d);
P.publicado.consumoConcretoLM2 = Q ? M.consumoConcretoLM2.comCapa : M.consumoConcretoLM2.semCapa; P.porM2.concretoCapaM3 = P.publicado.consumoConcretoLM2 / 1000;
return P;
}
var R = u(M); P.assumidos = R.assumidos.slice();
P.porM2.vigotasM = i(1 / R.i);
P.porM2.capaM3 = i(R.hCapa);
P.porM2.capaL = h(R.hCapa * 1000);
P.publicado.pesoProprioKgfM2 = M.pesoProprio; P.publicado.consumoConcretoLM2 = M.consumoConcreto;
P.porM2.concretoTotalM3 = i(M.consumoConcreto / 1000);
if (R.comprEnch) { P.porM2.enchimentoPecas = i(1 / (R.i * R.comprEnch)); P.porM2.enchimentoPecaM = R.comprEnch; }
else P.assumidos.push("comprimento da peça de enchimento não informado: peças/m² não calculadas");
P.porM2.enchimentoVolM3 = i((R.wEnch * R.hEnch - (R.degrau ? (R.wEnch - (R.i - R.bv)) * R.hBase : 0)) / R.i);
if (M.trelica && c.trelicas[M.trelica]) {
var S = c.trelicas[M.trelica];
P.porM2.trelicaKg = i(S.pesoLinear / R.i); P.trelica = { id: M.trelica, hMm: S.hMm, pesoLinear: S.pesoLinear, fonte: c.fontes[S.fonte.id].fabricante + ", p. " + S.fonte.pag };
} else P.assumidos.push("treliça desta série não informada: massa de aço da treliça não calculada");
if (O && O.ok && O.armaduraAdicional && O.armaduraAdicional.massaKgMPorVigota != null) P.porM2.acoAdicionalKg = i(O.armaduraAdicional.massaKgMPorVigota / R.i);
return P;
}
function B(M, N, O) { return M >= N - e && M <= O + e; }
function C(M) {
M = M || {};
var N = s({ tipo: M.tipo, enchimento: M.enchimento, fabricante: M.fabricante, fonte: M.fonte, hMin: M.hMinCm, hMax: M.hMaxCm }), O = [];
N.forEach(function (Q) {
var R = y(Q, M);
var S = { serie: Q.id, designacao: Q.designacao, fabricante: Q.fabricante, h: Q.h != null ? Q.h : Q.hPainel, enchimento: Q.enchimento || "alveolar", resultado: R };
if (R.ok) S.quantitativos = A(Q, M, R);
O.push(S);
});
var P = O.filter(function (Q) { return Q.resultado.ok; });
P.sort(function (Q, R) { return (Q.h - R.h) || ((Q.quantitativos.publicado.pesoProprioKgfM2 || 0) - (R.quantitativos.publicado.pesoProprioKgfM2 || 0)); });
return { ok: P.length > 0, melhor: P[0] || null, atendem: P, todas: O, avisos: z(M),
rotulo: c ? c.rotulo : "", pendencias: c ? c.pendencias : [] };
}
var D = ["h", "hEnch", "hCapa", "intereixo", "larguraEnch", "comprEnch", "bVigota", "hBase", "trelica", "enchimento", "pesoProprio", "consumoConcreto", "hPainel"];
function E(M, N, O, P) {
var Q = q(M);
if (!Q) return { ok: false, motivo: "série \"" + M + "\" não existe" };
var R = j(Q), S = N || {}, T = [];
Object.keys(S).forEach(function (W) {
if (D.indexOf(W) >= 0 && JSON.stringify(R[W]) !== JSON.stringify(S[W])) T.push(W);
R[W] = S[W];
});
if (R.h != null && R.hEnch != null && R.hCapa != null && Math.abs(R.h - (R.hEnch + R.hCapa)) > e && (S.hEnch != null || S.hCapa != null) && S.h == null) R.h = R.hEnch + R.hCapa;
R.id = O || (M + "-usuario-" + (o.length + 1));
if (q(R.id)) return { ok: false, motivo: "já existe uma série com o id \"" + R.id + "\"" };
R.designacao = P || (Q.designacao + " (usuário)");
R.origemId = M;
R.usuario = { marca: "parâmetro do usuário", geometriaAlterada: T.length > 0, camposAlterados: T, de: M, fonteOriginal: l(Q) };
R.tipoId = (r(M) || {}).id;
var U = [];
if (T.length) U.push("parâmetros alterados (" + T.join(", ") + "): a tabela do fabricante deixa de valer; resultado SEM verificação do fabricante");
var V = F(R);
V.forEach(function (W) { U.push(W); });
o.push(R);
return { ok: true, serie: R, avisos: U };
}
function F(M) {
var N = [];
if (!c || M.hEnch == null || M.hCapa == null) return N;
var O = c.normas;
if (Math.abs(M.h - (M.hEnch + M.hCapa)) > e) N.push("h (" + M.h + ") ≠ altura do enchimento + capa (" + (M.hEnch + M.hCapa) + ")");
var P = O.alturasPadronizadas.he_h[String(M.hEnch)];
if (!P || P.indexOf(M.h) < 0) N.push("altura do enchimento/total fora da Tabela 1 da NBR 14859-1:2002 (4.1.2: só por acordo expresso entre fornecedor e comprador)");
var Q = O.capaMinimaResistente.h_hc[String(M.h)];
if (Q != null && M.hCapa < Q - e) N.push("capa de " + M.hCapa + " cm < " + Q + " cm exigidos pela Tabela 8 para h = " + M.h + " cm");
if (M.hCapa < 3) N.push("capa < 3,0 cm: não conta como resistente (NBR 14859-1, 5.3)");
var R = M.tipoVigota === "VT" ? (M.h <= 13 ? O.intereixoMinimo.VT_h_ate_13 : O.intereixoMinimo.VT) : (M.tipoVigota === "VP" ? O.intereixoMinimo.VP : O.intereixoMinimo.VC);
if (M.intereixo < R - e) N.push("intereixo " + M.intereixo + " cm < mínimo padronizado " + R + " cm (Tabela 3 / 4.2)");
if (M.larguraEnch != null && M.intereixo - M.larguraEnch < O.nervuraLarguraMinima.cm - e) N.push("nervura de " + h(M.intereixo - M.larguraEnch) + " cm < " + O.nervuraLarguraMinima.cm + " cm (NBR 14859-1, 5.4)");
return N;
}
function G() { o = []; }
function H(M, N, O, P) { for (var Q = 0; Q < M.length; Q++) if (N >= M[Q][O] - e && N <= M[Q][P] + e) return M[Q]; return null; }
function I(M) {
var N = c.regras.contraFlecha, O = H(N.faixas, M, "de", "ate");
if (!O && M > 3.95 && M < 4.0) O = N.faixas[0];
return O ? { cm: O.cm, fonte: "PUMA/Armatrel 2019, p. 52" } : { cm: null, motivo: "vão fora de 2,5 a 12,0 m", fonte: "PUMA/Armatrel 2019, p. 52" };
}
function J(M) { var N = H(c.regras.escoramento.faixas, M, "hDe", "hAte"); return N ? { linhasACadaM: N.m, fonte: "PUMA/Armatrel 2019, p. 21" } : null; }
function K(M) {
var N = H(c.regras.nervuraTravamento.porVao, Math.floor(M * 10 + 1e-9) / 10, "de", "ate");
return N ? { n: N.n, fonte: "PUMA/Armatrel 2019, p. 54" } : { n: null, motivo: "vão fora da tabela" };
}
var L = {
versao: 1, KGF_KN: d, dados: function () { return c; }, tipos: m, series: s, serie: q, celula: t, geometria: u,
consultar: y, escolher: C, quantitativos: A, duplicar: E, verificarNorma: F, avisosNorma: z,
contraFlecha: I, escoramento: J, nervurasTravamento: K, limparUsuario: G, fonteTxt: l
};
a.LajesPre = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
