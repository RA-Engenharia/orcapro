/*RA:2d7e933f1ecd0a76341bb648cdd2e1d1:4d2d574b20460eabd94ba8d2e5fb2062*/
(function (a) {
"use strict";
function b(K) { return Array.isArray(K) ? K : []; }
function c(K) { return K == null ? "" : String(K).trim(); }
function d(K) { return typeof K === "number" && isFinite(K); }
function e(K) { return d(K) || c(K) !== ""; }
function f(K) { return Object.keys(K || {}); }
var g = {
caminho: { nasce: 1, nome: "caminho da água por dentro" },
comando: { nasce: 1, nome: "comando separado do corpo" },
volume: { nasce: 1, nome: "volume interno com cotas" },
ligacoes: { nasce: 1, nome: "ligações, apoios e eixo" },
espacos: { nasce: 1, nome: "espaço de uso e de manutenção" },
reposicao: { nasce: 1, nome: "peça de reposição separada" },
fixacao: { nasce: 1, nome: "pontos de fixação" },
emissao: { nasce: 1, nome: "ponto de emissão" },
camadas: { nasce: 1, nome: "camadas de dentro" },
faces: { nasce: 1, nome: "faces com nome" },
textura: { nasce: 1, nome: "sentido da textura em cada peça" },
planta: { nasce: 1, nome: "planta dividida em partes" },
confianca: { nasce: 0, nome: "situação e data de cada dado" },
revisao: { nasce: 0, nome: "versão da família e o que mudou" },
linha: { nasce: 0, nome: "em linha ou fora de linha" },
equivalentes:{ nasce: 0, nome: "equivalentes aceitos" },
codigos: { nasce: 0, nome: "código de barras e NCM" },
embalagem: { nasce: 0, nome: "embalagem de compra" },
massa: { nasce: 0, nome: "massa vazia e cheia" },
limites: { nasce: 0, nome: "limites de uso" },
quimica: { nasce: 0, nome: "família do material e o que o ataca" },
eletrica: { nasce: 0, nome: "dados elétricos" },
normas: { nasce: 0, nome: "norma aplicável" },
garantia: { nasce: 0, nome: "garantia e vida útil" },
manutencao: { nasce: 0, nome: "plano de manutenção" },
execucao: { nasce: 0, nome: "ordem de montagem, ferramenta e equipe" },
nivel: { nasce: 0, nome: "nível de água escolhido na peça colocada" },
estacao: { nasce: 0, nome: "porte e estação do ano da planta" }
};
var h = ["fixacao", "faces", "textura", "confianca", "revisao", "linha", "equivalentes", "codigos", "embalagem", "massa", "limites", "normas", "garantia", "manutencao", "execucao"];
var i = {
valvula: { nome: "Registros, torneiras e válvulas", mais: ["caminho", "comando", "reposicao", "quimica"], menos: [] },
louca: { nome: "Louças, cubas e reservatórios", mais: ["volume", "ligacoes", "espacos", "quimica", "nivel"], menos: [] },
tubo: { nome: "Tubos e conexões", mais: ["caminho", "quimica"], menos: ["garantia", "fixacao", "manutencao"] },
eletrica: { nome: "Elétrica e iluminação", mais: ["emissao", "comando", "eletrica"], menos: [] },
equipamento: { nome: "Ar-condicionado, bombas e aquecedores", mais: ["ligacoes", "espacos", "reposicao", "emissao", "eletrica"], menos: [] },
metalica: { nome: "Estrutura metálica e telhas", mais: ["ligacoes", "quimica"], menos: [] },
esquadria: { nome: "Portas, janelas e divisórias", mais: ["camadas", "comando", "espacos", "reposicao"], menos: [] },
ferragem: { nome: "Ferragens de porta: maçanetas, fechaduras e dobradiças", mais: ["comando", "reposicao"], menos: [] },
ferragem_fixa: { nome: "Ferragens sem parte que mexe: olho mágico, puxador e batedor", mais: ["reposicao"], menos: [] },
fechadura_eletronica: { nome: "Fechaduras eletrônicas", mais: ["comando", "reposicao", "emissao", "eletrica"], menos: [] },
movel: { nome: "Móveis, estofados e cortinas", mais: ["espacos"], menos: [] },
superficie: { nome: "Alvenaria, lajes e revestimentos", mais: ["camadas"], menos: ["fixacao"] },
planta: { nome: "Plantas e gramados", mais: ["planta", "espacos", "estacao"], menos: ["fixacao", "embalagem", "garantia", "codigos", "normas", "limites", "linha", "massa", "execucao"] }
};
var j = { piso: 1, parede: 1, teto: 1, estrutura: 1 }, k = { luz: 1, ar: 1, calor: 1, som: 1, agua: 1, fumaca: 1 }, l = { uso: 1, abertura: 1, manutencao: 1, acesso: 1 };
var m = { vista: 1, apoio: 1, parede: 1, encaixe: 1 }, n = { comprimento: 1, x: 1, y: 1, z: 1, pano: 1, livre: 1 }, o = { raiz: 1, tronco: 1, galho: 1, folha: 1, flor: 1, fruto: 1 };
var p = { temperaturaMin: "°C", temperaturaMax: "°C", pressaoMaxima: "kPa", cargaMaxima: "N" }, q = { potencia: "W", tensao: "V", corrente: "A", fatorPotencia: "" };
var r = ["Nivel_altura", "Nivel_litros", "Nivel_pct"];
var s = ["primavera", "verao", "outono", "inverno"], t = { catalogo: 1, norma: 1, estimado: 1 };
var u = /madeira|mdf|mdp|compensado|laminad|freij|carvalho|nogueira|angelim|ip[eê]|cumaru|peroba|pinus|eucalipto|cedro|imbuia|jequitib|tauari|amadeirad|bambu|escovad|ripad/i, v = /tecido|linho|veludo|algod|poli[eé]ster|pano|sarja|suede|boucl/i;
function w(K) { K = c(K); if (!/^(\d{8}|\d{12,14})$/.test(K)) return false; var L = 0, M, N = 3; for (M = K.length - 2; M >= 0; M--) { L += Number(K.charAt(M)) * N; N = 4 - N; } return (10 - L % 10) % 10 === Number(K.charAt(K.length - 1)); }
function x(K) { var L = i[K]; if (!L) return null; var M = h.filter(function (N) { return L.menos.indexOf(N) < 0; }).concat(L.mais); return { nome: L.nome, desenho: M.filter(function (N) { return g[N].nasce; }), dados: M.filter(function (N) { return !g[N].nasce; }) }; }
function y(K, L) { if (!K) return null; var M = K.porTipo ? K.porTipo[L] : K.valor; return e(M) || b(K.curva).length ? { valor: M, curva: K.curva, fonte: K.fonte, situacao: K.situacao, data: K.data } : null; }
function z(K) { var L = K && K.cadaMeses, M = K && K.cadaDias; if ((L != null) === (M != null)) return null; var N = L != null ? L : M; return d(N) && N >= 1 && N % 1 === 0 ? { n: N, unidade: L != null ? "meses" : "dias" } : null; }
function A(K) {
var L = null, M = a.BIM; try { L = M && M.familiaDef ? M.familiaDef(K) : null; } catch (N) { L = null; }
[a.FamiliasRA, a.FamiliaUI].forEach(function (N) { if (!L) try { L = (N && N.obter && N.obter(K, true)) || null; } catch (O) { L = null; } });
return L;
}
function B(K, L) { var M = null; b(K && K.tipos).forEach(function (N) { if (N.id === L) M = N; }); return M; }
function C(K) { return (K.situacao === "estimado" ? "estimado: " : "") + c(K.fonte); }
function D(K, L, M) {
var N = K && K.padrao, O = N && N.simulacao, P = O && O.propriedades, Q = P && y(P.massa, L), R, S = []; if (!N) return null;
if (!Q || !(Q.valor > 0) || !c(Q.fonte)) return null;
R = B(K, L) || {};
b(K.parametros).forEach(function (U) {
if (U.tipoDado !== "comprimento" || !M || M[U.nome] == null || r.indexOf(U.nome) >= 0 || b(P.massa.naoMudaCom).indexOf(U.nome) >= 0) return;
var V = (R.valores || {})[U.nome]; if (V == null) V = U.valor; if (Math.abs(Number(M[U.nome]) - Number(V)) > 1e-6) S.push(U.nome.replace(/_/g, " "));
});
if (S.length) return { seHouverVolume: true, motivo: "a medida foi mudada no projeto (" + S.join(", ") + ") e a massa da ficha é a do tamanho de catálogo" };
var T = y(P.massaCheia, L); T = T && T.valor > 0 && c(T.fonte) ? T.valor : null;
return { kg: Q.valor, cheia: T, ref: C(Q), estimado: Q.situacao === "estimado" };
}
function E(K, L, M) {
var N = K && K.padrao, O = [], P = {}, Q = {}, R = B(K, L) || {}, S = (M && M.valores) || R.valores || {}; if (!N) return null;
function T(V) { var W = (R.valores || {})[V]; if (W == null) b(K.parametros).forEach(function (X) { if (X.nome === V) W = X.valor; }); return c(W); }
function U(V) { return b(K.parametros).some(function (W) { return W.nome === V && W.tipoDado === "material"; }); }
b(N.montagem).forEach(function (V) { b(V.solidos).forEach(function (W) { Q[W] = V.nome || V.id; }); });
b(K.solidos).forEach(function (V) {
var W = c(V.material), X = U(W) ? W : "", Y = X ? c(S[X]) || T(X) : W, Z = Y.toLowerCase(), _; if (!Y || /^[aá]gua\b/i.test(Y)) return;
if (!(_ = P[Z])) { _ = P[Z] = { nome: Y, uso: "", pecas: [] }; O.push(_); }
if (Q[V.id] && _.pecas.indexOf(Q[V.id]) < 0) _.pecas.push(Q[V.id]);
if (_.uso) return;
b(N.materiais).forEach(function ($) {
if (_.uso || !($.parametro ? $.parametro === X : c($.material).toLowerCase() === Z)) return;
_.uso = c($.uso); if ($.parametro && T(X).toLowerCase() !== Z) { _.trocado = true; return; }
if (c($.fonte)) ["densidade", "gramatura", "E", "fy"].forEach(function (aa) { if (d($[aa]) && $[aa] > 0) { _[aa] = $[aa]; _.fonte = ($.situacao === "estimado" ? "estimado: " : "") + c($.fonte); } });
b(N.quimica).forEach(function (aa) { if (c(aa.uso) && aa.uso === $.uso && b(aa.atacadoPor).length && c(aa.fonte)) { _.atacadoPor = aa.atacadoPor.slice(); _.fonteQuimica = c(aa.fonte); } });
});
});
return O;
}
function F(K) { return K === "catalogo" ? "fabricante" : K === "norma" ? "norma" : ""; }
function G(K, L) {
var M = K && K.padrao, N = {}, O = M && y(M.garantia, L), P = 0, Q = a.FamiliaCusto || null; if (!K) return null; M = M || {};
if (O && O.valor >= 1 && c(O.fonte)) { N.garantiaMeses = Math.floor(O.valor); N.garantiaFonte = F(O.situacao); N.garantiaRef = C(O); P++; }
var R = b(M.manutencao).filter(function (S) { return c(S.tarefa) && c(S.fonte) && z(S); }).map(function (S) { var T = z(S); return { id: K.id + "|" + c(S.tarefa), titulo: c(S.tarefa), aCada: T.n, unidade: T.unidade, fonte: F(S.situacao), ref: C(S), instrucao: c(S.comoFazer) }; });
if (!R.length && Q && Q.vida) R = b(Q.vida(K.id, K).tarefas).map(function (S) { var T = z(S); return T && { id: K.id + "|" + c(S.tarefa), titulo: c(S.tarefa), aCada: T.n, unidade: T.unidade, fonte: "norma", ref: c(S.fonte), instrucao: "" }; }).filter(Boolean);
if (R.length) { N.planosSugeridos = R; P++; }
return P ? N : null;
}
function H(K, L) {
var M = K && K.padrao, N = (M && M.identidade) || {}, O = (M && M.produto) || {}, P = {}, Q = 0, R; if (!M) return null;
function S(U) { var V = y(U, L); return V && c(V.fonte) && e(V.valor) ? V.valor : null; }
function T(U, V) { if (V != null && V !== "") { P[U] = V; Q++; } }
if (!N.generica) { R = (N.codigos || {})[L] || (N.codigos || b(K.tipos).length > 1 ? "" : N.codigo); if (c(R)) { T("fabricante", c(N.fabricante)); T("codigo", c(R)); } }
T("gtin", S(O.gtin)); T("ncm", S(O.ncm)); R = S(O.embalagem); if (R >= 1) T("porEmbalagem", R);
R = D(K, L, null); if (R && R.kg && !R.estimado) T("kg", R.kg);
if (S(O.linha) === "fora de linha") T("foraDeLinha", true);
R = b(O.equivalentes).filter(function (U) { return c(U.fabricante) && c(U.codigo) && c(U.confirmadoPor); }).map(function (U) { return c(U.fabricante) + " " + c(U.codigo); }); if (R.length) T("equivalentes", R);
return Q ? P : null;
}
function I(K, L, M, N, O) {
var P = K.padrao, Q = x(P.tipo), R = P.naoSeAplica || {}, S = {}, T = 0, U = {}, V = {}, W = {}, X = P.produto || {}, Y = P.simulacao || {};
if (!Q) { N("padrao.tipo \"" + c(P.tipo) + "\" desconhecido (" + f(i).join(", ") + ")"); return S; }
b(K.solidos).forEach(function (fa) { U[fa.id] = fa; }); b(P.montagem).forEach(function (fa) { V[fa.id] = fa; }); b(K.parametros).forEach(function (fa) { W[fa.nome] = fa; });
f(R).forEach(function (fa) { if (!g[fa]) N("naoSeAplica: \"" + fa + "\" não é item da ficha"); else if (!c(R[fa])) N("naoSeAplica: \"" + g[fa].nome + "\" sem o motivo"); });
function Z(fa, ga, ha) {
var ia = fa ? (fa.porTipo ? f(fa.porTipo).map(function (ja) { if (!b(K.tipos).some(function (ka) { return ka.id === ja; })) N(ga + ": o tipo \"" + ja + "\" não existe"); return fa.porTipo[ja]; }) : [fa.valor]) : [];
if (fa && fa.porTipo) b(K.tipos).forEach(function (ja) { if (!e(fa.porTipo[ja.id])) O(ga + " sem valor no tipo \"" + ja.nome + "\""); });
ia = ia.filter(e); if (!ia.length && !(fa && b(fa.curva).length)) return false;
if (!c(fa.fonte)) N(ga + " tem valor e não diz a fonte");
if (fa.situacao != null && !t[fa.situacao]) N(ga + ": situação \"" + fa.situacao + "\" desconhecida (catalogo, norma ou estimado)");
if (fa.data != null && !/^\d{4}-\d\d-\d\d$/.test(c(fa.data))) N(ga + ": data \"" + fa.data + "\" fora do formato AAAA-MM-DD");
if (!fa.situacao || !fa.data) T++;
if (ha) ia.forEach(function (ja) { if (!ha(ja)) N(ga + ": valor \"" + ja + "\" inválido"); });
return true;
}
function _(fa, ga, ha) { if (d(fa)) return fa; if (c(fa) === "") { N(ha + " sem medida"); return NaN; } try { var ia = Number(M.formula(String(fa), ga.av.valores)); if (isFinite(ia)) return ia; } catch (ja) { N(ha + ": " + ja.message); return NaN; } N(ha + ": a fórmula \"" + fa + "\" não deu número"); return NaN; }
function $(fa) { var ga; for (ga = 0; ga < L.length; ga++) { var ha = 0, ia = N; N = function (ja) { ha++; ia("tipo \"" + L[ga].tipo.nome + "\": " + ja); }; fa(L[ga]); N = ia; if (ha) return; } }
function aa(fa) { return !!fa && Math.abs(Math.sqrt(Math.pow(Number(fa.x) || 0, 2) + Math.pow(Number(fa.y) || 0, 2) + Math.pow(Number(fa.z) || 0, 2)) - 1) < 0.01; }
function ba(fa, ga, ha, ia) { ["x", "y", "z"].forEach(function (ja) { var ka = _(fa[ja], ga, ha), la = ga.av.caixa; if (isFinite(ka) && (ka < la[ja + "0"] - ia || ka > la[ja + "1"] + ia)) N(ha + ": fica fora da peça (" + ja + " = " + Math.round(ka * 1000) + " mm)"); }); }
function ca(fa, ga, ha) { if (!c(fa)) { O(ga + ": falta dizer o parâmetro"); return false; } if (!W[fa]) { (ha ? O : N)(ga + ": o parâmetro \"" + fa + "\" não existe"); return false; } if (W[fa].escopo !== "instancia") { N(ga + ": \"" + fa + "\" tem de ser da peça colocada (instância), não do tipo"); return false; } return true; }
var da = {
caminho: function () { return b(Y.caminhos).length > 0; },
comando: function () { return b(K.partesMoveis).length > 0 && b(K.partesMoveis).every(function (fa) { var ga = b(fa.solidos).length; return ga > 0; }); },
volume: function () {
var fa = b(Y.volumes); fa.forEach(function (ga) { var ha = "volume \"" + (ga.nome || ga.id) + "\"", ia = ga.cotas || {}; if (ia.fundo == null || ia.borda == null) { N(ha + ": faltam as cotas do fundo e da borda"); return; }
$(function (ja) { var ka = _(ia.fundo, ja, ha), la = _(ia.borda, ja, ha), ma = ia.extravasor == null ? la : _(ia.extravasor, ja, ha); if (!(ka < ma && ma <= la + 1e-9)) N(ha + ": as cotas têm de subir do fundo ao extravasor e à borda"); if (ia.normal != null) { var na = _(ia.normal, ja, ha); if (!(na > ka && na <= ma + 1e-9)) N(ha + ": o nível normal tem de ficar entre o fundo e o extravasor"); } }); }); return fa.length > 0; },
nivel: function () { var fa = b(Y.volumes), ga = fa.length > 0; fa.forEach(function (ha) { if (ha.nivelFixo) { if (!c(ha.nivelFixo)) ga = false; return; } r.forEach(function (ia) { if (!ca(ia, "nível do volume \"" + (ha.nome || ha.id) + "\"", true)) ga = false; }); }); return ga; },
ligacoes: function () { return b(Y.ligacoes).length > 0 && (P.tipo !== "metalica" || b(Y.eixos).length > 0); },
espacos: function () { var fa = b(P.espacos); fa.forEach(function (ga) { var ha = "espaço \"" + (ga.nome || ga.id) + "\""; if (!l[ga.uso]) N(ha + ": uso \"" + c(ga.uso) + "\" desconhecido (" + f(l).join(", ") + ")"); if (!c(ga.fonte)) N(ha + " não diz de onde veio a medida"); $(function (ia) { var ja = ga.caixa || {}; ["x", "y", "z"].forEach(function (ka) { var la = _(ja[ka + "0"], ia, ha), ma = _(ja[ka + "1"], ia, ha); if (la >= ma) N(ha + ": " + ka + " sem tamanho"); }); }); }); return fa.length > 0; },
reposicao: function () { var fa = b(P.reposicao); fa.forEach(function (ga) { if (!V[ga.peca]) N("reposição: \"" + c(ga.peca) + "\" não é peça da montagem"); if (!c(ga.codigo)) O("reposição de \"" + (V[ga.peca] || {}).nome + "\" sem o código do fabricante"); }); return fa.length > 0; },
fixacao: function () { var fa = b(P.fixacao); fa.forEach(function (ga) { var ha = "fixação \"" + c(ga.id) + "\""; if (!j[ga.em] && !V[ga.em]) N(ha + ": \"" + c(ga.em) + "\" não é piso, parede, teto, estrutura nem peça da montagem"); if (!c(ga.elemento)) O(ha + " não diz com que prende"); if (!aa(ga.dir)) N(ha + " sem a direção do furo"); if (ga.carga) Z(ga.carga, ha + ", carga"); $(function (ia) { ba(ga, ia, ha, 0.03); }); }); return fa.length > 0; },
emissao: function () { var fa = b(P.emissao); fa.forEach(function (ga) { var ha = "emissão \"" + c(ga.id) + "\""; if (!k[ga.tipo]) N(ha + ": tipo \"" + c(ga.tipo) + "\" desconhecido (" + f(k).join(", ") + ")"); if (!aa(ga.dir)) N(ha + " sem direção"); $(function (ia) { ba(ga, ia, ha, 0.03); }); }); return fa.length > 0; },
camadas: function () { var fa = b(P.camadas); fa.forEach(function (ga) { var ha = "camadas de \"" + ((V[ga.peca] || {}).nome || c(ga.peca)) + "\""; if (!V[ga.peca]) N(ha + ": não é peça da montagem"); if (!b(ga.lista).length) { N(ha + ": lista vazia"); return; } b(ga.lista).forEach(function (ia) { if (!c(ia.material)) N(ha + ": camada sem material"); if (!c(ia.fonte)) N(ha + ": \"" + c(ia.material) + "\" sem fonte da espessura"); });
$(function (ia) { var ja = 0; ga.lista.forEach(function (la) { ja += _(la.espessura, ia, ha); }); var ka = _(ga.total, ia, ha); if (Math.abs(ja - ka) > 0.0005) N(ha + ": somam " + Math.round(ja * 10000) / 10 + " mm e a peça tem " + Math.round(ka * 10000) / 10 + " mm"); }); }); return fa.length > 0; },
faces: function () { var fa = b(P.faces); fa.forEach(function (ga) { var ha = "face \"" + (ga.nome || ga.id) + "\""; if (!m[ga.funcao]) N(ha + ": função \"" + c(ga.funcao) + "\" desconhecida (" + f(m).join(", ") + ")"); if (!U[ga.solido]) N(ha + ": o sólido \"" + c(ga.solido) + "\" não existe"); if (!aa(ga.dir)) N(ha + " sem direção"); if (ga.acabamento && !W[ga.acabamento]) N(ha + ": o parâmetro \"" + ga.acabamento + "\" não existe"); }); if (fa.length && !fa.some(function (ga) { return ga.funcao === "vista"; })) N("faces: nenhuma é a face à vista"); return fa.length > 0; },
textura: function () {
var fa = {}; b(P.textura).forEach(function (ga) { if (!U[ga.solido]) N("textura: o sólido \"" + c(ga.solido) + "\" não existe"); if (!n[ga.sentido]) N("textura de \"" + ga.solido + "\": sentido \"" + c(ga.sentido) + "\" desconhecido (" + f(n).join(", ") + ")"); fa[ga.solido] = ga; });
$(function (ga) { ga.av.solidos.forEach(function (ha) { var ia = ha.id.split(":")[0], ja = fa[ia], ka = c(ha.material), la = "textura de \"" + ((U[ia] || {}).nome || ia) + "\""; if (u.test(ka) || v.test(ka)) { if (!ja) { N(la + ": \"" + ka + "\" tem direção e a peça não diz o sentido"); return; } if (ja.sentido === "livre" && !c(ja.motivo)) N(la + ": \"livre\" em \"" + ka + "\" precisa do motivo"); }
if (!ja || !/^[xyz]$/.test(ja.sentido) || c(ja.motivo)) return; var ma = Math.max(1, b(ha.copias).length), na = ha.v.length / ma, oa = [1e9, 1e9, 1e9], pa = [-1e9, -1e9, -1e9], qa; for (qa = 0; qa < na; qa++) { oa[qa % 3] = Math.min(oa[qa % 3], ha.v[qa]); pa[qa % 3] = Math.max(pa[qa % 3], ha.v[qa]); }
var ra = [0, 1, 2].map(function (ua) { return pa[ua] - oa[ua]; }), sa = Math.max(ra[0], ra[1], ra[2]), ta = "xyz".indexOf(ja.sentido); if (ra[ta] * 1.15 < sa) N(la + ": o veio está atravessado (corre em " + ja.sentido + ", com " + Math.round(ra[ta] * 1000) + " mm, e a peça é comprida em " + "xyz".charAt(ra.indexOf(sa)) + ", com " + Math.round(sa * 1000) + " mm)"); }); });
return true; },
planta: function () { var fa = P.planta || {}, ga = fa.cobertura || {}; if (fa.aplicacao && fa.aplicacao !== "peca" && fa.aplicacao !== "area") N("planta: aplicação \"" + fa.aplicacao + "\" desconhecida (peca ou area)");
if (fa.aplicacao === "area") { if (!c(ga.material)) N("gramado sem o material que cobre a área"); if (!U[ga.folhaModelo]) N("gramado: a folha-modelo \"" + c(ga.folhaModelo) + "\" não é sólido da família"); return true; }
var ha = b((P.planta || {}).partes), ia = false; ha.forEach(function (ja) { if (!o[ja.papel]) N("planta: parte \"" + c(ja.papel) + "\" desconhecida (" + f(o).join(", ") + ")"); if (ja.papel === "folha") ia = true; if (!b(ja.solidos).length) N("planta: \"" + ja.papel + "\" sem sólido"); b(ja.solidos).forEach(function (ka) { if (!U[ka]) N("planta: o sólido \"" + ka + "\" não existe"); }); }); if (ha.length && !ia) N("planta: a folha tem de ser parte separada"); return ha.length > 0; },
estacao: function () { var fa = P.planta || {}, ga = ca(fa.porte, "porte da planta"); ga = ca(fa.estacao, "estação do ano") && ga; s.forEach(function (ha) { var ia = (fa.estacoes || {})[ha]; if (!ia || !c(ia.folha)) { O("planta: comportamento em \"" + ha + "\" sem dado"); ga = false; } else if (!c(ia.fonte)) N("planta: comportamento em \"" + ha + "\" sem fonte"); if (ia && ia.meses && !(b(ia.meses).length && b(ia.meses).every(function (ja) { return ja >= 1 && ja <= 12 && ja % 1 === 0; }))) N("planta: meses de \"" + ha + "\" têm de ser números de 1 a 12"); }); ["sol", "rega"].forEach(function (ha) { if (!Z(fa[ha], "planta, " + ha)) { O("planta: " + ha + " sem dado"); ga = false; } }); return ga; },
revisao: function () { var fa = P.revisao || {}; if (fa.numero == null) return false; if (!(d(fa.numero) && fa.numero >= 1)) N("revisão sem número"); if (!/^\d{4}-\d\d-\d\d$/.test(c(fa.data))) N("revisão sem data (AAAA-MM-DD)"); if (!c(fa.mudou)) N("revisão não diz o que mudou"); return true; },
linha: function () { if ((P.identidade || {}).generica) return true; return Z(X.linha, "em linha", function (fa) { return fa === "em linha" || fa === "fora de linha"; }); },
equivalentes: function () { if ((P.identidade || {}).generica) return true; var fa = b(X.equivalentes); fa.forEach(function (ga) { if (!c(ga.fabricante) || !c(ga.codigo)) N("equivalente sem fabricante ou código"); if (!c(ga.confirmadoPor)) O("equivalente " + c(ga.fabricante) + " " + c(ga.codigo) + " não confirmado por engenheiro"); }); return fa.length > 0; },
codigos: function () { var fa = Z(X.ncm, "NCM", function (ha) { return /^\d{4}\.?\d\d\.?\d\d$/.test(c(ha)); }); if ((P.identidade || {}).generica) return fa; var ga = Z(X.gtin, "código de barras", w); if (!ga !== !fa) O((ga ? "NCM" : "código de barras") + " sem dado"); return ga || fa; },
embalagem: function () { return Z(X.embalagem, "peças por embalagem", function (fa) { return d(fa) && fa > 0; }); },
massa: function () { var fa = Y.propriedades || {}, ga = Z(fa.massa, "massa (kg)", function (ha) { return d(ha) && ha > 0; }); if (fa.massaCheia) Z(fa.massaCheia, "massa cheia (kg)"); if (ga && P.tipo === "louca" && !fa.massaCheia && !R.massaCheia && b(Y.volumes).some(function (ha) { return !ha.nivelFixo; })) O("massa cheia sem dado"); return ga; },
limites: function () { var fa = P.limites || {}, ga = 0; f(fa).forEach(function (ha) { if (ha === "ambiente") { if (Z(fa[ha], "ambiente", function (ia) { return ia === "interno" || ia === "externo" || ia === "ambos"; })) ga++; return; } if (p[ha] == null) { N("limite \"" + ha + "\" desconhecido (" + f(p).join(", ") + ", ambiente)"); return; } if (Z(fa[ha], "limite " + ha, d)) ga++; }); return ga > 0; },
quimica: function () { var fa = b(P.quimica), ga = fa.length > 0; fa.forEach(function (ha) { if (!c(ha.material)) N("química: material sem nome"); if (!b(ha.atacadoPor).length) { ga = false; return; } if (!c(ha.fonte)) N("química de \"" + ha.material + "\" sem fonte"); if (!b(P.materiais).some(function (ia) { return c(ia.uso) && ia.uso === ha.uso; })) { ga = false; O("química de \"" + ha.material + "\" sem dizer de qual material é (uso igual ao de padrao.materiais)"); } }); return ga; },
eletrica: function () { var fa = P.eletrica || {}, ga = 0; f(fa).forEach(function (ha) { if (ha === "ip") { if (Z(fa[ha], "grau IP", function (ia) { return /^IP[0-6X][0-9X]/.test(c(ia)); })) ga++; return; } if (q[ha] == null) { N("elétrica: \"" + ha + "\" desconhecido (" + f(q).join(", ") + ", ip)"); return; } if (Z(fa[ha], "elétrica, " + ha, d)) ga++; }); return ga > 0; },
normas: function () { var fa = b(P.normas); fa.forEach(function (ga) { if (!c(ga.codigo)) N("norma sem código"); if (!c(ga.fonte)) N("norma " + c(ga.codigo) + " sem a fonte que a cita"); if (!c(ga.edicao)) O("norma " + c(ga.codigo) + " sem edição conferida: não citar em memorial"); }); return fa.length > 0; },
garantia: function () { var fa = Z(P.garantia, "garantia (meses)", d); if (P.vidaUtil) Z(P.vidaUtil, "vida útil (anos)", d); return fa; },
manutencao: function () { var fa = b(P.manutencao); fa.forEach(function (ga) { if (!c(ga.tarefa) || !(z(ga))) N("manutenção: tarefa sem nome ou sem prazo (cadaMeses ou cadaDias, um só e inteiro)"); if (!c(ga.fonte)) N("manutenção \"" + c(ga.tarefa) + "\" sem fonte"); }); return fa.length > 0; },
execucao: function () { var fa = P.execucao || {}, ga = b(fa.ordem), ha = {}; if (!ga.length) return false; ga.forEach(function (ia) { if (!V[ia]) N("ordem de montagem: \"" + ia + "\" não é peça da montagem"); if (ha[ia]) N("ordem de montagem: \"" + ia + "\" repetida"); ha[ia] = 1; }); f(V).forEach(function (ia) { if (!ha[ia]) N("ordem de montagem: falta \"" + V[ia].nome + "\""); }); if (!b(fa.ferramentas).length) O("ferramentas da montagem sem dado"); if (!c(fa.equipe)) O("equipe da montagem sem dado"); return true; },
confianca: function () { if (T) O(T + " dado(s) sem a situação ou a data da conferência"); return !T; }
};
var ea = f(g).filter(function (fa) { return fa !== "confianca"; }).concat("confianca");
ea.forEach(function (fa) {
var ga = Q.desenho.indexOf(fa) >= 0 || Q.dados.indexOf(fa) >= 0, ha = g[fa];
if (fa === "espacos" && (P.planta || {}).aplicacao === "area") ga = false;
if (R[fa]) { S[fa] = "dispensado"; return; }
if (!ga) { if (fa !== "nivel" && fa !== "estacao") { if (da[fa]()) S[fa] = "ok"; } return; }
if (da[fa]()) { S[fa] = "ok"; return; }
S[fa] = ha.nasce ? "falta" : "pendente";
if (fa === "confianca") return;
if (ha.nasce) N("falta " + ha.nome + " (nasce no desenho; obrigatório em " + Q.nome.toLowerCase() + ")"); else O(ha.nome + " sem dado");
});
return S;
}
var J = { ITENS: g, TIPOS: i, LIMITES: p, ELETRICA: q, ESTACOES: s, NIVEL: r, TEM_VEIO: u, exigencias: x, ler: y, gtinOk: w, achar: A, massa: D, materiais: E, doEquipamento: G, compra: H, conferir: I };
a.FamiliaFicha = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
