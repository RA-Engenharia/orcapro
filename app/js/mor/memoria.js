/*RA:65f8dc17d916f45470cead1adbc5129a:35e728f1ad03c59758a1ce76ce26ef59*/
(function (a) {
"use strict";
var b = 1;
var c = "orcapro:mor:memoria:v1";
var d = 300, e = 200, f = 5;
var g = a.MorIntencoes || (typeof require === "function" ? (function () { try { return require("./intencoes.js"); } catch (L) { return null; } })() : null);
function h(L, M) { return Object.prototype.hasOwnProperty.call(L, M); }
function i() { return new Date().toISOString(); }
function j(L) { return JSON.parse(JSON.stringify(L)); }
var k = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, em: 1, com: 1, para: 1, a: 1, o: 1, na: 1, no: 1, por: 1, ou: 1, um: 1, uma: 1 };
function l(L) {
var M = g ? g.normalizar(L) : String(L || "").toLowerCase();
var N = M.split(" ").filter(Boolean).map(function (Q) { return g ? g.radical(Q) : Q; });
var O = {}, P = [];
N.forEach(function (Q) { if (k[Q]) return; if (/\d/.test(Q)) { P.push(Q); return; } if (!O[Q]) { O[Q] = 1; P.push(Q); } });
return P.sort().join(" ");
}
function m() {
var L = i();
return { v: b, criadoEm: L, atualizadoEm: L, casamentos: {}, composicoes: [], respostas: {}, perfis: [], frases: {}, camadas: {} };
}
function n(L) {
var M = [], N = m(), O = false;
if (!L || typeof L !== "object" || Array.isArray(L)) return { mem: N, migrou: false, avisos: ["conteúdo inválido — memória começou vazia"], invalido: true };
var P = Number(L.v);
if (!(P >= 0)) { P = 0; }
if (P > b) return { mem: N, migrou: false, avisos: ["memória de uma versão mais nova (v" + P + ") — não mexi; começou vazia neste aparelho"], futuro: true };
if (P === 0) {
O = true;
if (Array.isArray(L.casamentos)) L.casamentos.forEach(function (Q) { if (Q && Q.intencao && Q.codigo) N.casamentos[p(Q.intencao, Q.unidade || "")] = { intencao: String(Q.intencao), codigo: String(Q.codigo), fonte: String(Q.fonte || "SINAPI"), usos: Number(Q.usos) || 1, corrigido: false, ultima: String(Q.data || N.criadoEm), historico: [] }; });
M.push("memória v0 migrada para v1");
} else {
if (L.casamentos && typeof L.casamentos === "object") Object.keys(L.casamentos).forEach(function (Q) {
var R = L.casamentos[Q];
if (R && R.codigo) N.casamentos[Q.indexOf("|") > -1 ? Q : Q + "|" + o(R.unidade)] = { intencao: String(R.intencao || Q), unidade: String(R.unidade || ""), base: R.base || q(R.intencao || Q), numeros: R.numeros || r(R.intencao || Q), codigo: String(R.codigo), fonte: String(R.fonte || "SINAPI"), usos: Math.max(1, Number(R.usos) || 1), corrigido: R.corrigido === true, ultima: String(R.ultima || ""), historico: Array.isArray(R.historico) ? R.historico.slice(-f) : [] };
});
if (Array.isArray(L.composicoes)) N.composicoes = L.composicoes.filter(function (Q) { return Q && Q.chave && Q.comp && Q.comp.codigo; }).slice(-e);
if (L.respostas && typeof L.respostas === "object") Object.keys(L.respostas).forEach(function (Q) {
var R = L.respostas[Q]; if (!R || typeof R !== "object") return;
N.respostas[Q] = {};
Object.keys(R).forEach(function (S) { var T = R[S]; if (!T || typeof T !== "object") return; N.respostas[Q][S] = {}; Object.keys(T).forEach(function (U) { var V = Number(T[U]); if (V > 0) N.respostas[Q][S][U] = Math.floor(V); }); });
});
if (Array.isArray(L.perfis)) N.perfis = L.perfis.filter(function (Q) { return Q && Q.orcId && Q.etapas && typeof Q.etapas === "object"; }).slice(-d);
if (L.frases && typeof L.frases === "object") Object.keys(L.frases).forEach(function (Q) { var R = L.frases[Q]; if (R && R.entrada && R.frase) N.frases[Q] = { frase: String(R.frase), entrada: String(R.entrada), usos: Math.max(1, Number(R.usos) || 1), em: String(R.em || "") }; });
if (L.camadas && typeof L.camadas === "object") Object.keys(L.camadas).forEach(function (Q) { var R = L.camadas[Q]; if (R && R.classe && /^(camada|bloco)\|/.test(Q)) N.camadas[Q] = { tipo: String(R.tipo || Q.split("|")[0]), nome: String(R.nome || ""), classe: String(R.classe), sub: String(R.sub || ""), usos: Math.max(1, Number(R.usos) || 1), corrigido: R.corrigido !== false, ultima: String(R.ultima || "") }; });
if (L.criadoEm) N.criadoEm = String(L.criadoEm);
if (L.atualizadoEm) N.atualizadoEm = String(L.atualizadoEm);
}
N.v = b;
return { mem: N, migrou: O, avisos: M };
}
function o(L) { return String(L == null ? "" : L).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/\s+/g, ""); }
function p(L, M) { return l(L) + "|" + o(M); }
function q(L) {
var M = g ? g.normalizar(L) : String(L || "").toLowerCase();
var N = M.split(" ").filter(Boolean).map(function (Q) { return g ? g.radical(Q) : Q; }).filter(function (Q) { return !k[Q] && !/\d/.test(Q) && !/^(x|cm|mm|m|dn|fck|mpa|kg|un|l)$/.test(Q); });
var O = {}, P = [];
N.forEach(function (Q) { if (!O[Q]) { O[Q] = 1; P.push(Q); } });
return P.sort().join(" ");
}
function r(L) {
var M = [];
(String(L || "").replace(/²/g, "2").match(/\d+(?:[.,]\d+)?/g) || []).forEach(function (N) { var O = parseFloat(String(N).replace(",", ".")); if (O === O) M.push(O); });
return M.sort(function (N, O) { return N - O; });
}
function s(L, M, N, O) {
O = O || {};
var P = p(M, O.unidade); if (!l(M) || !N || !N.codigo) return { ok: false, motivo: "intenção ou código ausente" };
var Q = O.agora || i(), R = L.casamentos[P], S = String(N.codigo), T = String(N.fonte || "SINAPI");
var U = O.corrigido === true;
if (!R) {
L.casamentos[P] = { intencao: String(M), unidade: String(O.unidade || ""), base: q(M), numeros: r(M), codigo: S, fonte: T, usos: 1, corrigido: U, ultima: Q, historico: [] };
return { ok: true, acao: "novo" };
}
if (R.codigo === S && R.fonte === T) { R.usos++; R.ultima = Q; if (U) R.corrigido = true; return { ok: true, acao: "reforcado", usos: R.usos }; }
if (!U && R.corrigido) return { ok: false, acao: "ignorado", motivo: "o casamento guardado foi CORRIGIDO pelo usuário — a escolha automática não o troca" };
if (!U && R.usos >= 3) return { ok: false, acao: "ignorado", motivo: "o guardado tem " + R.usos + " usos; uma escolha isolada não o troca" };
R.historico.push({ codigo: R.codigo, fonte: R.fonte, ate: Q, usos: R.usos }); R.historico = R.historico.slice(-f);
R.codigo = S; R.fonte = T; R.usos = 1; R.ultima = Q; R.corrigido = U;
return { ok: true, acao: "trocado" };
}
function t(L, M, N) {
var O = L.casamentos[p(M, N)];
return O ? { codigo: O.codigo, fonte: O.fonte, usos: O.usos, corrigido: O.corrigido, ultima: O.ultima, intencao: O.intencao, unidade: O.unidade || "", numeros: O.numeros || [], confianca: "memória" } : null;
}
function u(L, M, N) {
var O = q(M), P = p(M, N), Q = o(N), R = [];
if (!O) return R;
Object.keys(L.casamentos).forEach(function (S) {
if (S === P) return;
var T = L.casamentos[S];
if ((T.base || q(T.intencao)) !== O) return;
if (T.unidade && o(T.unidade) !== Q) return;
R.push({ codigo: T.codigo, fonte: T.fonte, usos: T.usos, corrigido: T.corrigido, intencao: T.intencao, confianca: "memória" });
});
R.sort(function (S, T) { return (T.corrigido ? 1 : 0) - (S.corrigido ? 1 : 0) || T.usos - S.usos; });
return R.slice(0, 3);
}
function v(L, M, N, O) {
O = O || {};
var P = O.unidade !== undefined ? O.unidade : (N && N.unidade);
var Q = p(M, P); if (!l(M) || !N || !N.codigo || !(N.insumos || []).length) return { ok: false, motivo: "composição incompleta" };
var R, S = O.agora || i();
for (R = 0; R < L.composicoes.length; R++) if (L.composicoes[R].chave === Q && L.composicoes[R].comp.codigo === N.codigo) { L.composicoes[R].usos++; L.composicoes[R].ultima = S; return { ok: true, acao: "reforcada" }; }
L.composicoes.push({ chave: Q, intencao: String(M), unidade: String(P || ""), comp: j(N), origem: N.origem ? j(N.origem) : null, usos: 1, aceitaEm: S, ultima: S });
if (L.composicoes.length > e) L.composicoes = L.composicoes.slice(-e);
return { ok: true, acao: "nova" };
}
function w(L, M, N) {
var O = p(M, N), P = null;
L.composicoes.forEach(function (Q) { if (Q.chave === O && (!P || Q.usos > P.usos)) P = Q; });
return P ? { comp: j(P.comp), usos: P.usos, origem: P.origem, confianca: "memória" } : null;
}
function x(L, M, N, O) {
var P = String(M || "_"), Q = String(O);
L.respostas[P] = L.respostas[P] || {};
L.respostas[P][N] = L.respostas[P][N] || {};
L.respostas[P][N][Q] = (L.respostas[P][N][Q] || 0) + 1;
}
function y(L, M, N) {
var O = ((L.respostas[String(M || "_")] || {})[N]) || {}, P = Object.keys(O);
if (!P.length) return null;
P.sort(function (Q, R) { return O[R] - O[Q]; });
if (O[P[0]] < 2) return null;
if (P.length > 1 && O[P[1]] === O[P[0]]) return null;
return P[0];
}
function z(L, M, N) {
var O = {}, P = L.respostas[String(M || "_")] || {};
Object.keys(P).forEach(function (Q) {
var R = y(L, M, Q); if (R === null) return;
var S = N && N.pergunta ? N.pergunta(Q) : null;
if (S && S.bool) O[Q] = R === "true"; else if (S && S.num) { var T = Number(R); if (T === T) O[Q] = T; } else if (S) { if (!S.op || S.op.indexOf(R) > -1) O[Q] = R; }
});
return O;
}
function A(L, M, N) {
N = N || {};
if (!M || !M.orcId || !(Number(M.area) > 0)) return { ok: false, motivo: "perfil sem orçamento ou sem área" };
var O = {}, P = 0;
Object.keys(M.etapas || {}).forEach(function (S) { var T = Number(M.etapas[S]); if (T > 0) { O[S] = Math.round(T / Number(M.area) * 100) / 100; P++; } });
if (!P) return { ok: false, motivo: "nenhuma etapa com custo" };
var Q = { orcId: String(M.orcId), tipologia: String(M.tipologia || "_"), area: Number(M.area), em: N.agora || i(), etapas: O };
var R; for (R = 0; R < L.perfis.length; R++) if (L.perfis[R].orcId === Q.orcId) { L.perfis.splice(R, 1); break; }
L.perfis.push(Q);
if (L.perfis.length > d) L.perfis = L.perfis.slice(-d);
return { ok: true, etapas: P };
}
function B(L, M, N, O, P) {
P = P || {};
var Q = P.n || 6, R = String(M || "_"), S = [];
for (var T = L.perfis.length - 1; T >= 0 && S.length < Q; T--) {
var U = L.perfis[T];
if (U.tipologia !== R || (P.ignorarOrc && U.orcId === P.ignorarOrc)) continue;
if (h(U.etapas, N)) S.push(U.etapas[N]);
}
if (S.length < 3) return { n: S.length, alerta: false, motivo: "histórico curto (" + S.length + " anterior(es); preciso de 3)" };
var V = Math.min.apply(null, S), W = Math.max.apply(null, S), X = Number(O);
var Y = X < V || X > W;
return { n: S.length, min: V, max: W, alerta: Y, atual: X, direcao: X > W ? "acima" : (X < V ? "abaixo" : ""), texto: Y ? "saiu R$ " + String(Math.round(X)).replace(".", ",") + "/m², seus últimos " + S.length + " ficaram entre " + Math.round(V) + " e " + Math.round(W) : "" };
}
function C(L, M, N, O) {
var P = l(M); if (!P) return { ok: false, motivo: "frase vazia" };
if (g && !g.entradaDe(N)) return { ok: false, motivo: "«" + N + "» não é uma intenção do dicionário" };
var Q = L.frases[P], R = (O && O.agora) || i();
if (Q && Q.entrada === N) { Q.usos++; Q.em = R; return { ok: true, acao: "reforcada" }; }
L.frases[P] = { frase: String(M).trim(), entrada: String(N), usos: 1, em: R };
return { ok: true, acao: Q ? "trocada" : "nova" };
}
function D(L) { return Object.keys(L.frases).map(function (M) { return { chave: M, frase: L.frases[M].frase, entrada: L.frases[M].entrada }; }); }
function E(L, M, N) {
if (M === "casamento") { if (!L.casamentos[N]) return false; delete L.casamentos[N]; return true; }
if (M === "camada" || M === "bloco") { L.camadas = L.camadas || {}; if (!L.camadas[N]) return false; delete L.camadas[N]; return true; }
if (M === "frase") { if (!L.frases[N]) return false; delete L.frases[N]; return true; }
if (M === "composicao") { var O = L.composicoes.length; L.composicoes = L.composicoes.filter(function (R) { return R.comp.codigo !== N; }); return L.composicoes.length < O; }
if (M === "perfil") { var P = L.perfis.length; L.perfis = L.perfis.filter(function (R) { return R.orcId !== N; }); return L.perfis.length < P; }
if (M === "respostas") { if (!L.respostas[N]) return false; delete L.respostas[N]; return true; }
if (M === "tudo") { var Q = m(); L.casamentos = Q.casamentos; L.composicoes = Q.composicoes; L.respostas = Q.respostas; L.perfis = Q.perfis; L.frases = Q.frases; L.camadas = Q.camadas; return true; }
return false;
}
function F(L) { return JSON.stringify(L, null, 1); }
function G(L, M, N) {
var O; try { O = JSON.parse(String(M)); } catch (S) { return { ok: false, motivo: "o arquivo não é JSON válido", mem: L }; }
var P = n(O);
if (P.invalido || P.futuro) return { ok: false, motivo: P.avisos[0], mem: L };
if (N === "substituir") return { ok: true, mem: P.mem, avisos: P.avisos };
var Q = j(L), R = P.mem;
Object.keys(R.casamentos).forEach(function (S) {
var T = R.casamentos[S], U = Q.casamentos[S];
if (!U) { Q.casamentos[S] = j(T); return; }
if (U.codigo === T.codigo && U.fonte === T.fonte) { U.usos += T.usos; U.corrigido = U.corrigido || T.corrigido; if (T.ultima > U.ultima) U.ultima = T.ultima; return; }
if (U.corrigido && !T.corrigido) return;
if (T.corrigido && !U.corrigido) { Q.casamentos[S] = j(T); return; }
if (String(T.ultima) > String(U.ultima)) Q.casamentos[S] = j(T);
});
R.composicoes.forEach(function (S) { if (!Q.composicoes.some(function (T) { return T.chave === S.chave && T.comp.codigo === S.comp.codigo; })) Q.composicoes.push(j(S)); });
Object.keys(R.respostas).forEach(function (S) { Object.keys(R.respostas[S]).forEach(function (T) { Object.keys(R.respostas[S][T]).forEach(function (U) { Q.respostas[S] = Q.respostas[S] || {}; Q.respostas[S][T] = Q.respostas[S][T] || {}; Q.respostas[S][T][U] = (Q.respostas[S][T][U] || 0) + R.respostas[S][T][U]; }); }); });
R.perfis.forEach(function (S) { if (!Q.perfis.some(function (T) { return T.orcId === S.orcId; })) Q.perfis.push(j(S)); });
Object.keys(R.frases).forEach(function (S) { if (!Q.frases[S]) Q.frases[S] = j(R.frases[S]); });
Q.camadas = Q.camadas || {};
Object.keys(R.camadas || {}).forEach(function (S) { var T = Q.camadas[S], U = R.camadas[S]; if (!T || String(U.ultima) > String(T.ultima)) Q.camadas[S] = j(U); });
Q.atualizadoEm = i();
return { ok: true, mem: Q, avisos: P.avisos };
}
function H(L) { return c + (L ? ":" + L : ""); }
function I(L, M) {
var N = H(M), O = null;
try { O = L ? L.getItem(N) : null; } catch (T) { return { mem: m(), avisos: ["armazenamento indisponível"], isolado: false }; }
if (O === null || O === undefined || O === "") return { mem: m(), avisos: [], isolado: false, novo: true };
var P;
try { P = JSON.parse(O); } catch (T) {
var Q = N + ":corrompido:" + i().replace(/[^0-9]/g, "").slice(0, 14);
try { L.setItem(Q, O); } catch (U) { }
return { mem: m(), avisos: ["memória corrompida: isolada em «" + Q + "»; o motor segue com memória vazia"], isolado: true, copia: Q };
}
var R = n(P);
if (R.invalido || R.futuro) {
var S = N + ":isolado:" + i().replace(/[^0-9]/g, "").slice(0, 14);
try { L.setItem(S, O); } catch (T) { }
return { mem: R.mem, avisos: R.avisos.concat(["conteúdo antigo guardado em «" + S + "»"]), isolado: true, copia: S };
}
return { mem: R.mem, avisos: R.avisos, isolado: false, migrou: R.migrou };
}
function J(L, M, N) {
var O = H(M), P;
try {
N.atualizadoEm = N.atualizadoEm || i();
P = JSON.stringify(N);
if (L.getItem(O) === P) return { ok: true, igual: true };
L.setItem(O, P);
return { ok: true, igual: false };
} catch (Q) { return { ok: false, motivo: String((Q && Q.message) || Q) }; }
}
var K = {
VERSAO: b, CHAVE: c, chaveDe: l, chaveDaEmpresa: H, vazia: m, migrar: n,
chaveCasamento: p, chaveBase: q, sugerirCasamentos: u, registrarCasamento: s, consultarCasamento: t,
registrarComposicao: v, composicaoDaMemoria: w,
registrarResposta: x, padraoDe: y, padroes: z,
registrarPerfil: A, faixa: B,
ensinarFrase: C, frasesEnsinadas: D,
esquecer: E, exportar: F, importar: G, carregar: I, salvar: J,
resumo: function (L) { return { casamentos: Object.keys(L.casamentos).length, corrigidos: Object.keys(L.casamentos).filter(function (M) { return L.casamentos[M].corrigido; }).length, composicoes: L.composicoes.length, perfis: L.perfis.length, frases: Object.keys(L.frases).length, respostas: Object.keys(L.respostas).length }; }
};
if (typeof module !== "undefined" && module.exports) module.exports = K;
a.MorMemoria = K;
})(typeof window !== "undefined" ? window : globalThis);
