/*RA:88de73837b84e5dea9c0e1c4b1b0e13b:9f8b78cdca77cc0f805232c937e65b35*/
(function (a) {
"use strict";
function b(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require("./" + M); } catch (N) { return null; } }
return null;
}
function c() { return b("Marmoraria", "marmoraria.js"); }
function d(L) { return Array.isArray(L) ? L : []; }
function e(L) { return L == null ? "" : String(L); }
function f(L) {
if (L === null || L === undefined) return null;
if (typeof L === "number") return isFinite(L) ? L : null;
var M = e(L).trim().replace(/^R\$\s*/i, "").replace(/%$/, "").trim();
if (!M) return null;
if (/,/.test(M)) M = M.replace(/\./g, "").replace(",", ".");
var N = parseFloat(M);
return isFinite(N) ? N : null;
}
function g(L) { return Math.round(L * 100) / 100; }
function h(L) { return Math.round(L * 10000) / 10000; }
function i(L) { L = e(L).toLowerCase(); return L.normalize ? L.normalize("NFD").replace(/[̀-ͯ]/g, "") : L; }
function j(L) { return i(L).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48); }
function k(L) { return "R$ " + (Math.round(L * 100) / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
var l = "marm_precos";
var m = "marm_propostas";
var n = "_param";
var o = [
{ chave: "borda:reta", grupo: "Acabamento de borda", rotulo: "Borda reta polida", unidade: "m" },
{ chave: "borda:meia-cana", grupo: "Acabamento de borda", rotulo: "Borda meia-cana", unidade: "m" },
{ chave: "borda:boleado", grupo: "Acabamento de borda", rotulo: "Borda boleada", unidade: "m" },
{ chave: "borda:chanfro", grupo: "Acabamento de borda", rotulo: "Borda chanfrada", unidade: "m" },
{ chave: "meia-esquadria", grupo: "Acabamento de borda", rotulo: "Meia-esquadria (colagem da saia)", unidade: "m" },
{ chave: "polimento:reto", grupo: "Acabamento de borda", rotulo: "Polimento de topo (rodabanca e pontas)", unidade: "m" },
{ chave: "polimento:recorte", grupo: "Acabamento de borda", rotulo: "Polimento da borda do recorte (cuba por baixo e esculpida)", unidade: "m" },
{ chave: "furo", grupo: "Furos e recortes", rotulo: "Furo (torneira, válvula)", unidade: "un" },
{ chave: "recorte:sobrepor", grupo: "Furos e recortes", rotulo: "Recorte de cuba de sobrepor (e tanque)", unidade: "un" },
{ chave: "recorte:embutir", grupo: "Furos e recortes", rotulo: "Recorte de cuba de embutir", unidade: "un" },
{ chave: "recorte:semi-encaixe", grupo: "Furos e recortes", rotulo: "Entalhe de cuba semi-encaixe", unidade: "un" },
{ chave: "recorte:por-baixo", grupo: "Furos e recortes", rotulo: "Recorte de cuba por baixo", unidade: "un" },
{ chave: "recorte:esculpida", grupo: "Furos e recortes", rotulo: "Cuba esculpida na pedra", unidade: "un" },
{ chave: "cuba:*", grupo: "Fornecimento", rotulo: "Cuba fornecida pela marmoraria", unidade: "un", podeFora: true },
{ chave: "mao-francesa", grupo: "Fornecimento", rotulo: "Mão-francesa (instalada)", unidade: "un", podeFora: true },
{ chave: "torneira:*", grupo: "Metais (se a marmoraria fornece)", rotulo: "Torneira", unidade: "un", podeFora: true },
{ chave: "valvula:*", grupo: "Metais (se a marmoraria fornece)", rotulo: "Válvula de escoamento", unidade: "un", podeFora: true },
{ chave: "sifao", grupo: "Metais (se a marmoraria fornece)", rotulo: "Sifão", unidade: "un", podeFora: true },
{ chave: "flexivel", grupo: "Metais (se a marmoraria fornece)", rotulo: "Engate flexível", unidade: "un", podeFora: true }
];
var p = {}; o.forEach(function (L) { p[L.chave] = L; });
var q = { id: n, tipo: "param", instalacaoModo: "", instalacaoValor: null, freteModo: "", freteValor: null, freteKm: null,
perdaModo: "pct", perdaPct: null, descontoPct: null, bdiPct: null, pagamento: "", validadeDias: null, prazoDias: null, observacoes: "" };
var r = {
instalacao: { m2: "por m² de pedra", un: "por bancada", nao: "não cobra / não instala" },
frete: { fixo: "valor fixo por orçamento", km: "por km rodado", nao: "não cobra" },
perda: { pct: "% sobre a área da peça (padrão)", plano: "cobrar as chapas inteiras do plano de chapa", nao: "sem perda (já está no preço do m²)" }
};
function s(L) {
var M = { param: JSON.parse(JSON.stringify(q)), linhas: {}, pedrasUsuario: [] };
d(L).forEach(function (N) {
if (!N || !N.id || N._excluido || N.excluido) return;
if (N.id === n) { Object.keys(q).forEach(function (O) { if (N[O] !== undefined) M.param[O] = N[O]; }); if (!r.perda[M.param.perdaModo]) M.param.perdaModo = q.perdaModo; return; }
M.linhas[N.id] = N;
if (N.usuario && /^pedra-usr:/.test(N.id)) M.pedrasUsuario.push(N);
});
return M;
}
function t(L) {
return d(L && L.pedrasUsuario).map(function (M) {
var N = f(M.chapaL), O = f(M.chapaP);
return { id: M.id, nome: e(M.nome) || "Pedra sem nome", tipo: e(M.tipoPedra) || "granito", usuario: true,
render: { cor: /^#[0-9a-f]{6}$/i.test(e(M.cor)) ? M.cor : "#8a8580", slug: "", rug: 0.2, obs: "cor informada pelo marmorista" },
chapa_mm: N > 0 && O > 0 ? { L: N, P: O } : null, fonte: { url: "", trecho: "cadastrada pelo marmorista" } };
});
}
function u(L) { return L && L.usuario ? L.id : "pedra:" + (L ? L.id : ""); }
function v(L, M) {
M = M || {};
var N = { id: "pedra-usr:" + (j(L) || "pedra"), tipo: "pedra", usuario: true, nome: e(L).trim(), tipoPedra: e(M.tipoPedra) || "granito",
cor: e(M.cor) || "#8a8580", chapaL: f(M.chapaL), chapaP: f(M.chapaP), valor: f(M.valor), valor30: f(M.valor30) };
return N;
}
function w(L) {
L = L || s([]);
var M = c(), N = [];
var O = M && M.dados ? d(M.dados().pedras) : [];
O.forEach(function (P) {
var Q = L.linhas["pedra:" + P.id] || {};
N.push({ id: "pedra:" + P.id, tipo: "pedra", grupo: "Pedras (R$/m²)", rotulo: P.nome, sub: P.tipo, unidade: "m²", valor: f(Q.valor), valor30: f(Q.valor30) });
});
d(L.pedrasUsuario).forEach(function (P) {
N.push({ id: P.id, tipo: "pedra", usuario: true, grupo: "Pedras (R$/m²)", rotulo: e(P.nome), sub: e(P.tipoPedra) + " · cadastrada", unidade: "m²", valor: f(P.valor), valor30: f(P.valor30) });
});
o.forEach(function (P) {
var Q = L.linhas[P.chave] || {};
N.push({ id: P.chave, tipo: "servico", grupo: P.grupo, rotulo: P.rotulo, unidade: P.unidade, valor: f(Q.valor), fora: !!Q.fora, podeFora: !!P.podeFora });
});
return N;
}
function x(L) {
if (!L || typeof L !== "object" || Array.isArray(L)) return { ok: false, motivo: "registro não é objeto" };
var M = Object.keys(L).filter(function (N) { var O = L[N]; return O !== null && typeof O === "object"; });
return M.length ? { ok: false, motivo: "campo(s) aninhado(s): " + M.join(", ") } : { ok: true };
}
var y = { sobrepor: "recorte:sobrepor", tanque: "recorte:sobrepor", embutir: "recorte:embutir", semi_encaixe: "recorte:semi-encaixe", undermount: "recorte:por-baixo", esculpida: "recorte:esculpida" };
function z(L) {
var M = c(), N = M.itensQuantitativo(L), O = [];
N.forEach(function (Q) {
if (Q.chave === "recorte:cuba" || Q.chave === "recorte:por-baixo" || Q.chave === "cuba-esculpida" || Q.chave === "frete:bancada" || Q.chave === "instalacao:bancada") return;
O.push(Q);
});
var P = {};
d(L.cubas).forEach(function (Q) { var R = y[Q.instalacao]; if (R) P[R] = (P[R] || 0) + 1; });
Object.keys(P).forEach(function (Q) { O.push({ chave: Q, grupo: "Marmoraria", descricao: p[Q].rotulo, unidade: "un", quantidade: P[Q] }); });
return O;
}
function A(L) {
if (p[L]) return p[L];
var M = /^([a-z]+):/.exec(L);
return M && p[M[1] + ":*"] ? p[M[1] + ":*"] : null;
}
function B(L, M) {
if (L.linhas[M]) return L.linhas[M];
var N = /^([a-z]+):/.exec(M);
return N ? L.linhas[N[1] + ":*"] || null : null;
}
function C(L, M, N) {
M = M || s([]); N = N || {};
var O = c(), P = M.param, Q = [], R = {}, S = [], T = { bancadas: [], pendencias: Q, naoIncluso: [], avisos: S };
function U(ia) { var ja = ia.chave + "|" + (ia.campo || ""); if (Q.some(function (ka) { return ka.chave + "|" + (ka.campo || "") === ja; })) { Q.forEach(function (ka) { if (ka.chave + "|" + (ka.campo || "") === ja && ia.bancada && ka.bancadas.indexOf(ia.bancada) < 0) ka.bancadas.push(ia.bancada); }); return; } ia.bancadas = ia.bancada ? [ia.bancada] : []; delete ia.bancada; Q.push(ia); }
var V = null, W = {};
if (P.perdaModo === "plano") {
V = N.plano || (O && O.planoChapa ? O.planoChapa(d(L).map(function (ia) { var ja = ia.def; ja.rotulo = ia.rotulo; return ja; })) : []);
d(V).forEach(function (ia) {
var ja = Number(ia.aproveitamento); if (ja > 1.5) ja = ja / 100;
W[i(ia.pedra) + "|" + ia.espessura] = ia.ok && ja > 0.05 ? { f: 1 / ja, ap: ja, nChapas: ia.nChapas } : null;
if (ia.ok && ja > 0.05 && ja < 0.5) S.push("Perda cobrando as chapas inteiras: " + ia.pedra + " " + ia.espessura + " mm usa " + ia.nChapas + " chapa(s) com aproveitamento de " + Math.round(ja * 100) + " % — o cliente paga " + (Math.round(10 / ja) / 10).toString().replace(".", ",") + "× a área das peças. Para cobrar só a peça + %, mude a perda para \"" + r.perda.pct + "\" na Tabela de preços.");
});
}
function X(ia, ja) {
if (P.perdaModo === "pct") { var ka = f(P.perdaPct); if (ka == null) { U({ chave: "_param", campo: "perdaPct", texto: "Preencha a perda da chapa em % sobre a área da peça (0 se a perda já está no preço do m²)" }); return { f: 1, txt: "" }; } return { f: 1 + ka / 100, txt: ka ? "+" + String(ka).replace(".", ",") + " % de perda" : "" }; }
if (P.perdaModo === "plano") {
var la = W[i(ia.nome) + "|" + Math.round(ja * 1000)];
if (!la) { U({ chave: "_param", campo: "perdaModo", texto: "O plano de chapa de " + ia.nome + " não fechou (chapa sem medida ou peça maior que a chapa): use a perda em % fixo" }); return { f: 1, txt: "" }; }
return { f: la.f, txt: "chapa inteira: aproveitamento " + Math.round(la.ap * 100) + " %" };
}
if (P.perdaModo === "nao") return { f: 1, txt: "" };
U({ chave: "_param", campo: "perdaModo", texto: "Escolha como cobrar a perda da chapa: pelo plano de chapa ou por % fixo" });
return { f: 1, txt: "" };
}
var Y = 0, Z = 0;
d(L).forEach(function (ia) {
var ja = ia.def, ka = [], la = 0, ma = ia.rotulo || "";
z(ja).forEach(function (sa) {
var ta = { chave: sa.chave, grupo: sa.grupo, descricao: sa.descricao, unidade: sa.unidade, quantidade: sa.quantidade, quantidadeCobrada: sa.quantidade, unitario: null, total: null, obs: "" };
if (/^pedra:/.test(sa.chave)) {
var ua = ja.pedra, va = M.linhas[u(ua)] || null, wa = Math.round(ja.e * 1000);
var xa = va ? (wa === 30 ? f(va.valor30) : f(va.valor)) : null;
Z += sa.quantidade;
if (xa == null) { U({ chave: u(ua), campo: wa === 30 ? "valor30" : "valor", bancada: ma, texto: "Preencha o preço por m² da pedra " + ua.nome + " (" + wa + " mm)" }); ta.pendente = true; ka.push(ta); return; }
var ya = X(ua, ja.e);
ta.quantidadeCobrada = h(sa.quantidade * ya.f); ta.unitario = xa; ta.total = g(ta.quantidadeCobrada * xa); ta.obs = ya.txt;
la += ta.total; ka.push(ta); return;
}
var za = B(M, sa.chave), Aa = A(sa.chave);
if (za && za.fora) { R[(Aa ? Aa.rotulo : sa.descricao)] = 1; return; }
var Ba = za ? f(za.valor) : null;
if (Ba == null) { U({ chave: Aa ? Aa.chave : sa.chave, campo: "valor", bancada: ma, texto: "Preencha o preço de " + (Aa ? Aa.rotulo : sa.descricao).toLowerCase() + " (R$/" + (sa.unidade === "m2" ? "m²" : sa.unidade) + ")" + (Aa && Aa.podeFora ? " ou marque \"não fornecemos\"" : "") }); ta.pendente = true; ka.push(ta); return; }
ta.unitario = Ba; ta.total = g(sa.quantidade * Ba); la += ta.total; ka.push(ta);
});
var na = O.quantitativo(ja), oa = P.instalacaoModo, pa = f(P.instalacaoValor);
if (oa === "nao") R["Instalação"] = 1;
else if (oa !== "m2" && oa !== "un") U({ chave: "_param", campo: "instalacaoModo", texto: "Escolha como cobrar a instalação: por m² de pedra, por bancada ou não cobra" });
else if (pa == null) U({ chave: "_param", campo: "instalacaoValor", texto: "Preencha o preço da instalação (" + r.instalacao[oa] + ")" });
else {
var qa = oa === "m2" ? na.m2 : 1, ra = g(qa * pa);
ka.push({ chave: "instalacao", grupo: "Serviços", descricao: "Instalação da bancada", unidade: oa === "m2" ? "m2" : "un", quantidade: qa, quantidadeCobrada: qa, unitario: pa, total: ra, obs: "" });
la += ra;
}
la = g(la); Y += la;
T.bancadas.push({ rotulo: ma, nome: ia.nome || "", id: ia.id || "", L: ja.L, P: ja.P, e: ja.e, pedra: ja.pedra.nome, borda: ja.borda, superficie: ja.superficie,
cubas: d(ja.cubas).map(function (sa) { return sa.rotulo; }), m2: na.m2, itens: ka, total: la, avisos: d(ja.avisos).concat(d(ja.pendencias)) });
});
Y = g(Y);
var _ = { modo: P.freteModo, valor: 0, km: null, texto: "" };
if (P.freteModo === "fixo") { var $ = f(P.freteValor); if ($ == null) U({ chave: "_param", campo: "freteValor", texto: "Preencha o valor do frete" }); else { _.valor = g($); _.texto = "Frete"; } }
else if (P.freteModo === "km") {
var aa = f(P.freteValor), ba = f(N.km != null ? N.km : P.freteKm);
if (aa == null) U({ chave: "_param", campo: "freteValor", texto: "Preencha o preço do frete por km" });
if (ba == null) U({ chave: "_param", campo: "freteKm", texto: "Informe a distância até a obra (km) para o frete" });
if (aa != null && ba != null) { _.valor = g(aa * ba); _.km = ba; _.texto = "Frete (" + String(ba).replace(".", ",") + " km × " + k(aa) + ")"; }
} else if (P.freteModo === "nao") R["Frete"] = 1;
else U({ chave: "_param", campo: "freteModo", texto: "Escolha o frete: valor fixo, por km ou não cobra" });
var ca = f(P.bdiPct), da = f(P.descontoPct) || 0;
if (ca == null) { U({ chave: "_param", campo: "bdiPct", texto: "Preencha a margem/BDI em % (0 se a margem já está nos preços)" }); ca = 0; }
var ea = g(Y + _.valor), fa = g(ea * ca / 100), ga = g(ea + fa), ha = g(ga * da / 100);
T.subtotal = Y; T.frete = _; T.base = ea; T.bdiPct = ca; T.bdiValor = fa; T.descontoPct = da; T.descontoValor = ha;
T.total = g(ga - ha); T.m2 = h(Z);
T.completo = Q.length === 0;
T.naoIncluso = Object.keys(R);
T.plano = V;
T.param = P;
return T;
}
var D = ["Código", "Grupo", "Item", "Unidade", "Preço (R$)", "Preço 30 mm (R$/m²)", "Não fornecemos (S/N)"];
var E = ["Parâmetro", "Valor", "Opções"];
var F = [
["instalacaoModo", "Instalação: como cobrar", "m2 | un | nao"], ["instalacaoValor", "Instalação: preço (R$)", ""],
["freteModo", "Frete: como cobrar", "fixo | km | nao"], ["freteValor", "Frete: valor fixo ou R$/km", ""], ["freteKm", "Frete: distância padrão (km)", ""],
["perdaModo", "Perda da chapa", "plano | pct | nao"], ["perdaPct", "Perda (%)", ""], ["bdiPct", "Margem/BDI (%)", ""], ["descontoPct", "Desconto (%)", ""],
["validadeDias", "Validade da proposta (dias)", ""], ["prazoDias", "Prazo de entrega (dias)", ""], ["pagamento", "Condições de pagamento", "texto"], ["observacoes", "Observações da proposta", "texto"]
];
var G = { instalacaoValor: 1, freteValor: 1, freteKm: 1, perdaPct: 1, bdiPct: 1, descontoPct: 1, validadeDias: 1, prazoDias: 1 };
function H(L) {
var M = w(L), N = [D], O = (L || s([])).param;
M.forEach(function (R) { N.push([R.id, R.grupo, R.rotulo, R.unidade, R.valor == null ? "" : R.valor, R.tipo === "pedra" ? (R.valor30 == null ? "" : R.valor30) : "", R.podeFora ? (R.fora ? "S" : "N") : ""]); });
var P = [E].concat(F.map(function (R) { var S = O[R[0]]; return [R[1], S == null ? "" : S, R[2]]; }));
var Q = [["Código", "Nome", "Tipo (granito, mármore, quartzo...)", "Cor (#rrggbb)", "Chapa comprimento (mm)", "Chapa largura (mm)"]].concat(
d(L && L.pedrasUsuario).map(function (R) { return [R.id, R.nome, R.tipoPedra, R.cor, R.chapaL == null ? "" : R.chapaL, R.chapaP == null ? "" : R.chapaP]; }));
return { abas: [{ nome: "Preços", linhas: N }, { nome: "Parâmetros", linhas: P }, { nome: "Pedras cadastradas", linhas: Q }] };
}
function I(L, M) {
var N = {}, O = [], P = M || s([]);
function Q(W) { return d(L).filter(function (X) { return i(X.nome) === i(W); })[0]; }
var R = {}; w(P).forEach(function (W) { R[W.id] = W; });
var S = Q("Pedras cadastradas");
if (S) d(S.linhas).slice(1).forEach(function (W) {
if (!W || !e(W[1]).trim()) return;
var X = v(W[1], { tipoPedra: W[2], cor: W[3], chapaL: W[4], chapaP: W[5] });
if (e(W[0]).indexOf("pedra-usr:") === 0) X.id = e(W[0]).trim();
var Y = P.linhas[X.id]; if (Y) { X.valor = f(Y.valor); X.valor30 = f(Y.valor30); }
N[X.id] = X; R[X.id] = { id: X.id, tipo: "pedra" };
});
var T = Q("Preços");
if (T) d(T.linhas).slice(1).forEach(function (W, X) {
var Y = e(W && W[0]).trim(); if (!Y) return;
var Z = R[Y]; if (!Z) { O.push("linha " + (X + 2) + ": código \"" + Y + "\" desconhecido — ignorada"); return; }
var _ = f(W[4]), $ = f(W[5]), aa = /^s/i.test(e(W[6]).trim());
if (e(W[4]).trim() && _ == null) O.push("linha " + (X + 2) + " (" + e(W[2]) + "): preço \"" + e(W[4]) + "\" não é número — ficou vazio");
if (_ != null && _ < 0) { O.push("linha " + (X + 2) + ": preço negativo recusado"); _ = null; }
var ba = N[Y] || JSON.parse(JSON.stringify(P.linhas[Y] || { id: Y, tipo: Z.tipo }));
ba.valor = _; if (Z.tipo === "pedra") ba.valor30 = $; else if (p[Y] && p[Y].podeFora) ba.fora = aa;
N[Y] = ba;
});
var U = Q("Parâmetros");
if (U) {
var V = JSON.parse(JSON.stringify(P.param));
d(U.linhas).slice(1).forEach(function (W) {
var X = F.filter(function ($) { return i($[1]) === i(W && W[0]); })[0]; if (!X) return;
var Y = X[0], Z = W[1];
if (G[Y]) V[Y] = f(Z);
else if (/Modo$/.test(Y)) { var _ = i(Z).trim(); V[Y] = _ === "m2" || _ === "un" || _ === "fixo" || _ === "km" || _ === "plano" || _ === "pct" || _ === "nao" ? _ : ""; }
else V[Y] = e(Z);
});
V.id = n; V.tipo = "param"; N[n] = V;
}
return { registros: Object.keys(N).map(function (W) { return N[W]; }), avisos: O };
}
function J(L, M, N) {
var O = N ? new Date(N) : new Date(), P = M ? d(L).filter(function (W) { return W && W.obraId === M && !W._excluido; })[0] : null;
if (P && P.numero) return { numero: P.numero, id: P.id, novo: false };
var Q = ("0" + O.getDate()).slice(-2), R = ("0" + (O.getMonth() + 1)).slice(-2), S = String(O.getFullYear()).slice(-2), T = Q + R + S + "-";
var U = 1 + d(L).reduce(function (W, X) { var Y = e(X && X.numero); if (Y.indexOf(T) !== 0) return W; var Z = parseInt(Y.slice(T.length), 10); return isFinite(Z) && Z > W ? Z : W; }, 0);
var V = T + (U < 10 ? "0" + U : String(U));
return { numero: V, id: "mprop:" + (M || "sem-obra:" + V), novo: true };
}
var K = {
ENT: l, ENT_PROPOSTAS: m, PARAM_ID: n, SERVICOS: o, MODOS: r, PARAM_PADRAO: q, PARAM_ROT: F,
numU: f, brl: k, slug: j,
tabelaDe: s, linhas: w, pedrasDoUsuario: t, novaPedra: v, pedraRegistroId: u,
validarRegistro: x, itensDaBancada: z, orcar: C, planilha: H, daPlanilha: I, numeroProposta: J,
_eid: function () { try { return a.Auth && Auth.empresaId ? Auth.empresaId() : ""; } catch (L) { return ""; } },
registros: function (L) { try { return a.Store ? d(Store.listar(L || this._eid(), l)) : []; } catch (M) { return []; } },
tabela: function (L) { var M = s(this.registros(L)); this._pedrasNoCatalogo(M); return M; },
gravar: function (L, M) {
var N = x(L); if (!N.ok) return { ok: false, motivo: N.motivo };
if (!a.Store) return { ok: false, motivo: "armazenamento indisponível" };
var O = M || this._eid(), P = null;
try { P = Store.obter(O, l, L.id); } catch (R) {}
if (P) { var Q = Object.keys(L).every(function (R) { return R === "atualizadoEm" || JSON.stringify(P[R]) === JSON.stringify(L[R]); }); if (Q) return { ok: true, igual: true }; }
try { Store.salvar(O, l, L); } catch (R) { return { ok: false, motivo: R.message }; }
return { ok: true };
},
excluir: function (L, M) { try { Store.excluir(M || this._eid(), l, L); return { ok: true }; } catch (N) { return { ok: false, motivo: N.message }; } },
_pedrasNoCatalogo: function (L) { var M = c(); try { if (M && M.pedrasExtras) M.pedrasExtras(t(L)); } catch (N) {} }
};
a.MarmPrecos = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
