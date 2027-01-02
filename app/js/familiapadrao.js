/*RA:7b4f3589cd54a8bb2dd42d1f0efb3179:5437fa5c481dc760ce52585e362b1706*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require("./" + B); } catch (C) { return null; } } return null; }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A) { return A == null ? "" : String(A).trim(); }
function e(A) { return typeof A === "number" && isFinite(A); }
var f = ["Identidade", "Medidas", "Forma", "Montagem", "Encaixes", "Movimento", "Material", "Custo", "Documentos", "Fontes"];
var g = { catalogo: "catálogo", foto: "medida na foto", estimada: "estimada", usual: "usual de mercado" };
var h = 100000, i = { almofada: 1, encosto: 1, braco: 1, tecido: 1 };
function j(A) { return c(A.solidos).reduce(function (B, C) { return B + c(C.lod && C.lod[0] ? C.lod[0].f : C.f).length / 3; }, 0); }
var k = 12000;
function l(A) { var B = null; c(A.solidos).forEach(function (C) { var D = c(C.f).length / 3; if (!B || D > B.n) B = { n: D, id: C.nome || C.id }; }); return B ? "\"" + B.id + "\" (" + B.n + ")" : "a peça"; }
var m = 2;
var n = 0.95, o = 0.0011;
function p(A) { return Math.round(A * 10000) / 10; }
function q(A, B, C) { if (!B) return A.caixa[C + "1"] - A.caixa[C + "0"]; var D = Infinity, E = -Infinity, F = "xyz".indexOf(C), G; A.solidos.forEach(function (H) { if (H.id !== B) return; for (G = F; G < H.v.length; G += 3) { if (H.v[G] < D) D = H.v[G]; if (H.v[G] > E) E = H.v[G]; } }); return E - D; }
function r(A) {
var B = b("FamiliaForma", "familiaforma.js"), C = [];
if (!A || !A.ok) return c(A && A.erros).length ? A.erros.slice() : ["não desenhou"];
A.solidos.forEach(function (D) { if (D.origemForma !== "receita") return; [D].concat(c(D.lod)).forEach(function (E, F) { if (!E.f.length) return; var G = B.prova(E); if (!G.fechada) C.push("\"" + D.nome + "\" nível " + F + ": malha aberta (" + G.abertas + " arestas)"); if (!(G.volume > 0)) C.push("\"" + D.nome + "\" nível " + F + ": volume ≤ 0"); }); });
return C;
}
var s = { massa: "kg", rugosidade: "mm", perdaCarga: "K", perdaCargaVazao: "L/s × kPa", vazaoMinima: "L/s", pressaoMinima: "kPa", pressaoMaxima: "kPa", coeficienteVento: "", rigidez: "N/m", resistencia: "N",
diametroInterno: "mm", coeficienteVazao: "L/s por raiz de kPa", curvaAparelho: "kPa × L/s", curvaBomba: "L/s × kPa", massaCheia: "kg", cargaVento: "vão m × kPa" };
var t = { catalogo: 1, norma: 1, estimado: 1 }, u = { fundo: 1, borda: 1, extravasor: 1, normal: 1 };
var v = { apoio: 1, parafuso: 1, solda: 1, pino: 1, engaste: 1, encaixe: 1, cola: 1, costura: 1 }, w = { piso: 1, parede: 1, teto: 1, estrutura: 1 };
function x(A, B, C, D) {
if (!A) return; var E = function (J) { var K = {}; J.forEach(function (L) { K[L.id] = 1; }); return K; }, F = E(B.con), G = E(B.mov), H = E(B.mon);
function I(J, K) {
var L = J && c(J.curva), M = J && (e(J.valor) || J.porTipo || L.length); if (!M) return D(K + " sem valor");
if (!d(J.fonte)) C(K + " tem valor e não diz a fonte"); if (J.situacao != null && !t[J.situacao]) C(K + ": situação \"" + J.situacao + "\" desconhecida (catalogo, norma ou estimado)");
L.forEach(function (N, O) { if (!e(c(N)[0]) || !e(c(N)[1]) || (O && N[0] <= L[O - 1][0])) C(K + ": ponto " + (O + 1) + " da curva fora de ordem ou sem número"); });
}
Object.keys(A.propriedades || {}).forEach(function (J) { if (s[J] == null) C("propriedade \"" + J + "\" desconhecida (" + Object.keys(s).join(", ") + ")"); else I(A.propriedades[J], J); });
c(A.volumes).forEach(function (J) { var K = "volume \"" + (J.nome || J.id) + "\""; if (J.solido && !B.sol[J.solido]) C(K + ": o sólido \"" + J.solido + "\" não existe"); c(J.conectores).forEach(function (L) { if (!F[L]) C(K + ": o ponto \"" + L + "\" não existe"); }); Object.keys(J.cotas || {}).forEach(function (L) { if (!u[L]) C(K + ": cota \"" + L + "\" desconhecida (fundo, borda, extravasor, normal)"); }); I(J.litros, K); });
c(A.caminhos).forEach(function (J) { var K = c(J.entre), L = "caminho " + K.join(" e "); if (K.length !== 2 || !F[K[0]] || !F[K[1]] || K[0] === K[1]) C(L + ": precisa de dois pontos de ligação que existam"); I(J.k, L); });
c(A.eixos).forEach(function (J) { if (!H[J.peca]) C("eixo: \"" + J.peca + "\" não é peça da montagem"); if (c(J.pontos).length < 2) C("eixo de \"" + J.peca + "\" precisa de dois pontos"); });
c(A.controles).forEach(function (J) { var K = "controle \"" + J.parte + "\""; if (!G[J.parte]) C(K + ": a parte móvel não existe"); if (!F[J.conector]) C(K + ": o ponto \"" + J.conector + "\" não existe"); I(J.curva, K); });
c(A.ligacoes).forEach(function (J) { [J.de, J.para].forEach(function (K) { if (!H[K] && !w[K]) C("ligação: \"" + K + "\" não é peça da montagem"); }); if (!v[J.tipo]) C("ligação de \"" + J.de + "\" com \"" + J.para + "\": tipo \"" + J.tipo + "\" desconhecido"); });
}
function y(A, B) {
var C = b("Familia", "familia.js"), D = A && A.padrao, E = [], F = [], G = {}, H = B || {}, I = C.validar(A), J = 0;
function K(aa, ba, ca) { G[f[aa]] = { ok: ba, resumo: ca }; }
function L(aa, ba) { E.push(f[aa] + ": " + ba); } function M(aa, ba) { F.push(f[aa] + ": " + ba); }
if (!I.ok) I.erros.forEach(function (aa) { L(2, aa); });
if (!D || D.versao !== m) return { ok: false, noPadrao: false, erros: E.concat(["a família não traz o bloco do padrão (padrao.versao = " + m + ")"]), pendencias: F, partes: G };
var N = {}, O = {}; c(A.parametros).forEach(function (aa) { N[aa.nome] = aa; }); c(A.solidos).forEach(function (aa) { O[aa.id] = aa; });
var P = D.identidade || {}; if (!d(A.id) || !d(A.nome)) L(0, "falta id ou nome"); if (!P.generica && !(d(P.fabricante) && d(P.codigo))) L(0, "peça de fabricante sem o nome ou o código (ou marque generica)"); K(0, !!(P.generica || P.codigo), P.generica ? "genérica" : P.fabricante + " " + P.codigo);
var Q = D.medidas || {}, R = {};
c(A.parametros).forEach(function (aa) { if (aa.tipoDado !== "comprimento" || aa.formula) return; var ba = Q[aa.nome]; if (!ba) { L(1, "\"" + aa.nome + "\" não diz de onde veio (catalogo, foto, estimada ou usual)"); return; } if (!g[ba.origem]) { L(1, "\"" + aa.nome + "\": origem \"" + d(ba.origem) + "\" desconhecida"); return; } R[ba.origem] = (R[ba.origem] || 0) + 1; if (ba.origem === "catalogo" && !d(ba.fonte)) L(1, "\"" + aa.nome + "\" diz que é de catálogo e não diz qual"); });
Object.keys(Q).forEach(function (aa) { if (!N[aa]) L(1, "\"" + aa + "\" não é parâmetro da família"); });
K(1, true, Object.keys(R).map(function (aa) { return R[aa] + " " + g[aa]; }).join(", "));
var S = 0, T = [];
if (I.ok) {
c(A.tipos).forEach(function (aa) {
var ba = C.avaliar(A, aa.id, {}), ca = r(ba); ca.forEach(function (ga) { L(2, "tipo \"" + aa.nome + "\": " + ga); }); if (ca.length) return; S++; T.push({ tipo: aa, av: ba }); var da = C.triangulos(ba); J = Math.max(J, da);
var ea = j(ba), fa = c(A.solidos).some(function (ga) { return i[(ga.receita || ga).op]; }); if (fa && ea > k) L(2, "tipo \"" + aa.nome + "\": " + ea + " triângulos no nível médio (o teto é " + k + ")");
if (da > (fa ? h : k)) L(2, "tipo \"" + aa.nome + "\": " + da + " triângulos de perto (o teto é " + (fa ? h : k) + "); alivie " + l(ba));
Object.keys(Q).forEach(function (ga) { var ha = Q[ga].cota; if (!ha || Q[ga].origem !== "catalogo") return; var ia = q(ba, Q[ga].solido, ha); if (Math.abs(ia - ba.valores[ga]) > o) L(1, "tipo \"" + aa.nome + "\": " + ga + " é " + p(ba.valores[ga]) + " mm no catálogo e a peça saiu com " + p(ia) + " mm"); });
});
if (!H.semEstica) Object.keys(Q).forEach(function (aa) { ["min", "max"].forEach(function (ba) {
if (!e(Q[aa][ba]) || !N[aa]) return; var ca = C.clonar(A), da = ca.tipos[0]; da.valores = da.valores || {}; da.valores[aa] = Q[aa][ba]; var ea = {}; ea[aa] = Q[aa][ba];
r(C.avaliar(ca, da.id, ea)).forEach(function (fa) { L(2, aa + " = " + Q[aa][ba] + " m: " + fa); }); S++; }); });
c(A.parametros).forEach(function (aa) { if (aa.tipoDado === "comprimento" && !aa.formula && Q[aa.nome] && !(e(Q[aa.nome].min) && e(Q[aa.nome].max))) M(1, "\"" + aa.nome + "\" sem limite mínimo e máximo"); });
}
var U = c(A.solidos).filter(function (aa) { return aa.forma === "receita"; }).length; if (U !== c(A.solidos).length) L(2, (c(A.solidos).length - U) + " sólido(s) fora da linguagem de forma"); K(2, I.ok, U + " sólidos em receita, " + J + " triângulos, " + S + " provas");
var V = {}; c(D.montagem).forEach(function (aa) { if (!d(aa.fixa)) M(3, "\"" + (aa.nome || aa.id) + "\" não diz como prende"); if (!/^#[0-9a-f]{6}$/i.test(d(aa.corTecnica))) L(3, "\"" + (aa.nome || aa.id) + "\" sem cor técnica"); c(aa.solidos).forEach(function (ba) { if (!O[ba]) L(3, "\"" + ba + "\" não existe"); V[ba] = 1; }); });
Object.keys(O).forEach(function (aa) { if (!V[aa]) L(3, "o sólido \"" + aa + "\" não pertence a nenhuma peça da montagem"); }); K(3, c(D.montagem).length > 0, c(D.montagem).length + " peças");
c(A.conectores).forEach(function (aa) { if (!aa.dir && !aa.dirf) L(4, "\"" + aa.id + "\" sem direção"); if (!aa.papel) L(4, "\"" + aa.id + "\" não diz se é entrada ou saída"); }); if (!c(A.conectores).length && D.encaixes !== "nenhum") L(4, "sem encaixe: declare padrao.encaixes = \"nenhum\" se a peça não liga em nada"); K(4, true, c(A.conectores).length ? c(A.conectores).length + " encaixes" : "nenhum");
if (!c(A.partesMoveis).length && D.movimento !== "nenhum") L(5, "sem parte móvel: declare padrao.movimento = \"nenhum\" se nada se mexe"); K(5, true, c(A.partesMoveis).length ? c(A.partesMoveis).length + " partes móveis" : "nenhum");
c(D.materiais).forEach(function (aa) { if (aa.parametro && !N[aa.parametro]) L(6, "\"" + aa.parametro + "\" não é parâmetro"); if (!aa.parametro && !c(A.solidos).some(function (ba) { return d(aa.material) && d(ba.material).toLowerCase() === d(aa.material).toLowerCase(); })) M(6, "\"" + aa.uso + "\" não diz em que parâmetro ou material de sólido está"); if (!e(aa.densidade) && !e(aa.gramatura)) M(6, "\"" + aa.uso + "\" sem densidade ou gramatura"); else if (!d(aa.fonte)) L(6, "\"" + aa.uso + "\" tem densidade sem fonte"); }); if (!c(D.materiais).length) L(6, "nenhum material"); K(6, c(D.materiais).length > 0, c(D.materiais).length + " materiais");
var W = D.orcamento || {}; if (W.situacao === "sinapi") { if (!/^\d{3,8}$/.test(d(W.codigo))) L(7, "código SINAPI inválido"); } else if (W.situacao === "mercado") { if (!d(W.loja) || !d(W.data)) L(7, "preço de mercado sem loja ou data"); } else if (W.situacao === "pendente") M(7, W.obs || "código de orçamento a definir"); else L(7, "situação do custo não declarada"); if (/"(preco|valorUnitario)"/i.test(JSON.stringify(W))) L(7, "a família nunca leva preço"); K(7, !!W.situacao, W.situacao || "");
var X = D.documentos || {}; if (!Object.keys(X).length) M(8, "sem planta, vistas, instalação e garantia"); K(8, Object.keys(X).length > 0, Object.keys(X).join(", "));
if (!c(D.fontes).length) L(9, "nenhuma fonte"); K(9, c(D.fontes).length > 0, c(D.fontes).length + " fontes");
x(D.simulacao, { sol: O, con: c(A.conectores), mov: c(A.partesMoveis), mon: c(D.montagem) }, function (aa) { E.push("Simulação: " + aa); }, function (aa) { F.push("Simulação: " + aa); });
var Y = b("FamiliaFicha", "familiaficha.js"), Z = T.length ? Y.conferir(A, T, C, function (aa) { E.push("Ficha: " + aa); }, function (aa) { F.push("Ficha: " + aa); }) : {};
var _ = c(D.silhueta), $ = _.length ? Math.min.apply(null, _.map(function (aa) { return aa.igual; })) : null; if (!_.length) M(2, "nenhuma foto comparada"); _.forEach(function (aa) { if (!(aa.igual >= n)) L(2, "silhueta da foto \"" + aa.foto + "\" em " + (aa.igual * 100).toFixed(1) + " % (meta " + n * 100 + " %)"); });
return { ok: !E.length, noPadrao: true, erros: E, pendencias: F, partes: G, triangulos: J, silhueta: $, ficha: Z };
}
var z = { VERSAO: m, PARTES: f, ORIGENS: g, META_SILHUETA: n, conferir: y };
a.FamiliaPadrao = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
