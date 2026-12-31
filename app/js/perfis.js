/*RA:5e67e29c2ede45c3874b6685b4e635bb:9afdd11fda438ca202752695783683e4*/
var Perfis = (function () {
"use strict";
var a = ["dashboard", "ajuda", "relatos", "usuarios"];
var b = ["carpintaria", "remunvar", "prodpremio", "cplpro"];
var c = {};
var d = { bases: "orcapro:tela:orcamento-guiado:off" };
function e(P) {
var Q = d[P];
if (Q) { try { return typeof localStorage !== "undefined" && localStorage.getItem(Q) === "1"; } catch (S) { return false; } }
var R = c[P];
if (!R) return false;
try { return !(typeof localStorage !== "undefined" && localStorage.getItem(R)); } catch (S) { return true; }
}
var f = {
completo: {
nome: "Completo",
desc: "Todos os módulos do OrçaPRO. É o padrão de quem compra o sistema.",
modulos: null
},
orgao_publico: {
nome: "Órgão público — CPLPRO",
desc: "Para a secretaria, a comissão de licitação, o jurídico e a autoridade de um órgão público que licita obra: o processo em 10 passos (demanda, acervo, quantitativos, ETP, riscos, orçamento de referência, TR, parâmetros, minuta e publicação), com obras, orçamentos, contratos, medições, diário, documentos, cronograma e usuários.",
modulos: ["cplpro", "obras", "orcamentos", "contratos", "medicoes", "rdo", "documentos", "cronobra", "usuarios"],
soPorURL: true
},
};
function g(P) {
if (!P || typeof P !== "object") return 0;
var Q = 0;
Object.keys(P).forEach(function (R) {
if (R === "completo" || f[R]) return;
f[R] = P[R];
Q++;
});
return Q;
}
var h = "perfil_impl";
function i() {
return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : null;
}
function j() {
try {
if (typeof Store === "undefined" || typeof Auth === "undefined") return {};
var P = i();
if (!P) return {};
var Q = Store.listar(P, h) || [];
if (Q.length && Q[0]) return Q[0];
var R = Store.lerPrefs(P) || {};
return R.perfil ? { perfil: R.perfil, _dasPrefs: true } : {};
} catch (S) { return {}; }
}
function k(P) { return b.indexOf(String(P)) > -1; }
function l(P) {
var Q = (P || j()).conhecidos;
return (Q && typeof Q === "object") ? Q : {};
}
function m(P) {
if (f[P]) return f[P];
var Q = j();
if (Q.perfil === P && (Q.modulos || Q.nome)) {
return { nome: Q.nome || "Perfil da conta", desc: "", modulos: Q.modulos || null };
}
var R = l(Q)[P];
if (R && (R.modulos || R.nome)) {
return { nome: R.nome || "Perfil da conta", desc: R.desc || "", modulos: R.modulos || null };
}
return null;
}
function n() {
try {
var P = (typeof Produto !== "undefined" && Produto.perfilForcado) ? Produto.perfilForcado() : null;
return (P && f[P]) ? P : "";
} catch (Q) { return ""; }
}
function o() {
var P = j().perfil;
return (typeof P === "string" && m(P)) ? P : "completo";
}
function p() {
var P = n();
if (P) return P;
var Q = j().perfil;
return (typeof Q === "string" && m(Q)) ? Q : "completo";
}
function q() {
var P = m(p()) || f.completo;
return { id: p(), nome: P.nome, desc: P.desc, modulos: P.modulos };
}
var r = {
carpintaria: ["propmodelos"]
};
function s(P) {
if (!P) return null;
var Q = [], R = {};
P.forEach(function (S) { if (!R[S]) { R[S] = 1; Q.push(S); } });
P.forEach(function (S) {
(r[S] || []).forEach(function (T) {
if (R[T] || k(T)) return;
R[T] = 1; Q.push(T);
});
});
return Q;
}
function t(P) {
if (!P || !P.length) return 0;
return a.concat(s(P).filter(function (Q) { return a.indexOf(Q) < 0; })).length;
}
function u() {
var P = m(p());
if (!P || !P.modulos) return null;
var Q = s(P.modulos);
var R = Q.filter(function (S) { return a.indexOf(S) < 0; });
return a.concat(R);
}
function v(P) {
if (!k(P)) return false;
try {
var Q = (typeof Licenca !== "undefined") ? Licenca : null;
return !!(Q && typeof Q.modulosExtras === "function" && Q.modulosExtras().indexOf(P) > -1);
} catch (R) { return false; }
}
function w(P) {
var Q = String(P);
if (e(Q)) return false;
if (v(Q)) return true;
try {
var R = u();
if (!R) return !k(Q);
return R.indexOf(Q) > -1;
} catch (S) { return !k(Q); }
}
function x(P) {
var Q = j();
var R = l(Q)[P];
if (!f[P] && !R) return { ok: false, erro: "Perfil desconhecido: " + P };
var S = n();
if (S && P !== S) return { ok: false, erro: "Neste produto o perfil é fixo." };
if (!E(P)) return { ok: false, erro: "Perfil não disponível nesta conta." };
try {
var T = i();
if (!T) return { ok: false, erro: "sem empresa" };
var U = f[P] || { nome: R.nome || "", desc: R.desc || "", modulos: R.modulos || null };
var V = {};
var W = l(Q);
Object.keys(W).forEach(function (_) { V[_] = W[_]; });
var X = Q.perfil;
if (X && X !== "completo" && X !== "teste") {
var Y = (Q.modulos || Q.nome) ? Q : (f[X] || null);
if (Y) {
V[X] = {
nome: Y.nome || "", desc: Y.desc || (W[X] || {}).desc || "",
modulos: Y.modulos ? Y.modulos.slice() : null
};
}
}
if (P !== "completo") {
V[P] = {
nome: U.nome || "", desc: U.desc || "",
modulos: U.modulos ? U.modulos.slice() : null
};
}
Store.salvar(T, h, {
id: "perfil-impl", perfil: P,
nome: U.nome || "", modulos: U.modulos ? U.modulos.slice() : null,
conhecidos: V
});
try {
var Z = Store.lerPrefs(T) || {};
Z.perfil = P;
Store.salvarPrefs(T, Z);
} catch (_) {}
return { ok: true, perfil: q() };
} catch (_) {
return { ok: false, erro: _.message || String(_) };
}
}
function y(P) {
var Q = P || {};
var R = typeof Q.perfil === "string" ? Q.perfil.trim() : "";
if (!R) return { ok: false, erro: "O arquivo não tem perfil de implantação gravado." };
if (R === "completo") return { ok: false, erro: "Esse backup já estava com o sistema completo — não há perfil a recuperar." };
var S = Array.isArray(Q.modulos) ? Q.modulos.filter(function ($) { return typeof $ === "string" && $; }) : null;
if ((!S || !S.length) && !f[R]) {
return { ok: false, erro: "O arquivo diz que o perfil era “" + R + "”, mas não traz a lista de módulos dele." };
}
try {
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) {
return { ok: false, erro: "Só o administrador da conta pode recuperar o perfil." };
}
} catch ($) {}
try {
var T = i();
if (!T) return { ok: false, erro: "sem empresa" };
var U = j();
var V = {}, W = l(U);
Object.keys(W).forEach(function ($) { V[$] = W[$]; });
var X = f[R];
var Y = z(Q.nome) || (X && X.nome) || "Perfil da conta";
var Z = S && S.length ? S.slice() : (X && X.modulos ? X.modulos.slice() : null);
V[R] = { nome: Y, desc: (X && X.desc) || "", modulos: Z ? Z.slice() : null };
Store.salvar(T, h, {
id: "perfil-impl", perfil: R, nome: Y,
modulos: Z ? Z.slice() : null, conhecidos: V
});
try {
var _ = Store.lerPrefs(T) || {};
_.perfil = R;
Store.salvarPrefs(T, _);
} catch ($) {}
return { ok: true, perfil: q() };
} catch ($) {
return { ok: false, erro: $.message || String($) };
}
}
function z(P) { return typeof P === "string" ? P.trim() : ""; }
function A(P) {
var Q = P || {};
var R = (Q.gestao && Array.isArray(Q.gestao[h])) ? Q.gestao[h] : [];
var S = null;
for (var T = 0; T < R.length; T++) {
if (R[T] && String(R[T].id || "") === "perfil-impl") { S = R[T]; break; }
}
if (!S && R.length) S = R[0];
if (S && typeof S.perfil === "string" && S.perfil) {
return {
perfil: S.perfil, nome: z(S.nome),
modulos: Array.isArray(S.modulos) ? S.modulos.slice() : null,
em: z(Q.exportadoEm)
};
}
var U = Q.prefs && typeof Q.prefs.perfil === "string" ? Q.prefs.perfil : "";
if (U && U !== "completo") {
return { perfil: U, nome: "", modulos: null, em: z(Q.exportadoEm), soPrefs: true };
}
return null;
}
function B(P) {
var Q = f[P || p()];
if (!Q || !Q.semente) return null;
return JSON.parse(JSON.stringify(Q.semente));
}
function C(P, Q) {
if (P && !E(P)) {
return { ok: false, erro: "Perfil não disponível nesta conta.", semeadas: [], puladas: [] };
}
var R = B(P);
if (!R) return { ok: true, semeadas: [], puladas: [], motivo: "perfil sem semente" };
var S = (Q && Q.store) || (typeof Store !== "undefined" ? Store : null);
var T = (Q && Q.empresaId) || (typeof Auth !== "undefined" && Auth.empresaId ? Auth.empresaId() : null);
if (!S || !T) return { ok: false, erro: "sem Store ou empresa para semear" };
var U = [], V = [];
Object.keys(R).forEach(function (W) {
try {
var X = S.listar(T, W) || [];
if (X.length) { V.push(W); return; }
S.salvar(T, W, R[W]);
U.push(W);
} catch (Y) { V.push(W); }
});
return { ok: true, semeadas: U, puladas: V };
}
function D(P) {
try {
var Q = (typeof location !== "undefined" && location.search) || "";
var R = /[?&]perfil=([a-z0-9_-]+)/i.exec(Q);
return !!R && R[1].toLowerCase() === String(P).toLowerCase();
} catch (S) { return false; }
}
function E(P) {
if (!f[P] || !f[P].privado) return true;
try {
if (typeof PreviewCli !== "undefined" && PreviewCli.ehPrevia(i())) return true;
} catch (Q) {}
if (l()[P]) return true;
return P === p() || D(P);
}
function F() {
return Object.keys(f).filter(function (P) {
return f[P] && f[P].privado;
}).map(function (P) {
return { id: P, nome: f[P].nome, desc: f[P].desc };
});
}
function G() {
var P = n();
if (P) {
var Q = f[P];
return [{ id: P, nome: Q.nome, desc: Q.desc, qtd: Q.modulos ? t(Q.modulos) : null, semente: !!Q.semente, atual: true }];
}
var R = Object.keys(f).filter(E).filter(function (U) {
return !f[U].soPorURL || U === p() || !!l()[U] || D(U);
});
var S = j();
var T = S.perfil;
if (T && T !== "completo" && R.indexOf(T) < 0 && m(T)) R.push(T);
Object.keys(l(S)).forEach(function (U) {
if (U !== "completo" && R.indexOf(U) < 0 && m(U)) R.push(U);
});
return R.map(function (U) {
var V = m(U) || f.completo;
return {
id: U, nome: V.nome, desc: V.desc,
qtd: V.modulos ? t(V.modulos) : null,
semente: !!V.semente,
atual: U === p()
};
});
}
function H(P) {
var Q = {}, R;
for (R = 0; R < (P || []).length; R++) Q[String(P[R])] = 1;
var S = [];
a.forEach(function (T) {
if (!Q[T]) S.push('NUCLEO cita "' + T + '", que não é módulo do sistema.');
});
b.forEach(function (T) {
if (!Q[T]) S.push('SOB_DEMANDA cita "' + T + '", que não é módulo do sistema.');
});
Object.keys(f).forEach(function (T) {
var U = f[T].modulos;
if (!U) return;
var V = {};
U.forEach(function (W) {
if (!Q[W]) S.push('O perfil "' + T + '" cita "' + W + '", que não é módulo do sistema.');
if (V[W]) S.push('O perfil "' + T + '" cita "' + W + '" duas vezes.');
V[W] = 1;
});
});
return S;
}
var I = {
orcamento: { nome: "Orçamento", desc: "Planilha com SINAPI, BDI, cronograma e proposta comercial.", icone: "orcamentos",
modulos: ["orcamentos", "propmodelos", "bases", "clientes"] },
bim: { nome: "Projetos e BIM", desc: "Abrir o modelo 3D, conferir interferências e orçar a partir dele.", icone: "bim",
modulos: ["bim"] },
gestao: { nome: "Gestão de obra", desc: "Obras, contratos, medições, financeiro, compras, diário e equipe.", icone: "obras",
modulos: ["orcamentos", "clientes", "contratos", "obras", "documentos", "tarefas", "rdo", "lastplanner", "cronobra", "producao", "medicoes", "galeria",
"insumos", "requisicoes", "cotacoes", "compras", "fornecedores", "estoque", "colaboradores", "ponto", "financeiro", "previstoreal", "centrocusto"] },
licitacao: { nome: "Licitação", desc: "Orçamento e proposta para participar de licitações.", icone: "cplpro",
modulos: ["orcamentos", "propmodelos", "bases", "documentos", "clientes", "contratos"] }
};
var J = ["orcamento", "bim", "gestao", "licitacao"];
function K(P) {
var Q = [];
(Array.isArray(P) ? P : []).forEach(function (R) { if (I[R] && Q.indexOf(R) < 0) Q.push(R); });
return J.filter(function (R) { return Q.indexOf(R) > -1; });
}
function L(P) {
var Q = [];
K(P).forEach(function (R) { I[R].modulos.forEach(function (S) { if (Q.indexOf(S) < 0 && !k(S)) Q.push(S); }); });
return Q;
}
function M() {
var P = j();
return P.perfil === "teste" ? K(P.interesses) : [];
}
function N(P) {
var Q = K(P);
if (!Q.length) return { ok: false, erro: "Escolha ao menos um assunto." };
var R = p();
if (R !== "completo" && R !== "teste") return { ok: false, erro: "Esta conta tem um perfil de implantação; o teste por assunto não se aplica." };
try { if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) return { ok: false, erro: "Só o administrador da conta escolhe o que o menu mostra." }; } catch (Y) {}
try {
var S = i();
if (!S) return { ok: false, erro: "sem empresa" };
var T = j(), U = {}, V = l(T);
Object.keys(V).forEach(function (Y) { U[Y] = V[Y]; });
var W = "Teste grátis: " + Q.map(function (Y) { return I[Y].nome; }).join(" e ");
Store.salvar(S, h, { id: "perfil-impl", perfil: "teste", nome: W, modulos: L(Q), interesses: Q, conhecidos: U });
try { var X = Store.lerPrefs(S) || {}; X.perfil = "teste"; Store.salvarPrefs(S, X); } catch (Y) {}
return { ok: true, perfil: q(), interesses: Q };
} catch (Y) { return { ok: false, erro: Y.message || String(Y) }; }
}
function O(P) {
var Q = P || {};
if (p() !== "teste") return false;
if (Q.trial || !Q.ativo) return false;
return x("completo").ok === true;
}
return {
NUCLEO: a,
SOB_DEMANDA: b,
REQUER: r,
contar: t,
registrarCatalogo: g,
idAtual: p,
idGravado: o,
atual: q,
modulosLiberados: u,
permite: w,
aplicar: x,
INTERESSES_TESTE: I, ORDEM_INTERESSES: J, modulosDeInteresses: L,
aplicarTeste: N, interessesTeste: M, liberarTesteSePago: O,
restaurar: y,
doBackup: A,
semear: C,
listar: G,
listarPrivados: F,
visivel: E,
conferir: H
};
})();
if (typeof module !== "undefined" && module.exports) module.exports = Perfis;
