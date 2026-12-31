/*RA:59c62ab5b0492af6902532ac49d5df64:c9259558b72b305cfefaa9ebf945ef9a*/
(function (a) {
"use strict";
var b = "cplpro_orgao", c = "orgao";
function d(B) { return Object.prototype.toString.call(B) === "[object Array]" ? B : []; }
function e(B) { return String(B === null || B === undefined ? "" : B).replace(/^\s+|\s+$/g, ""); }
function f(B) { return e(B) === ""; }
var g = [
{ id: "enderecoOrgao", grupo: "Órgão", rotulo: "Endereço completo (sede)", dica: "Rua, número, bairro, cidade/UF e CEP", obrig: true },
{ id: "emailImpugnacao", grupo: "Órgão", rotulo: "E-mail para impugnação e pedido de esclarecimento", dica: "e-mail oficial do setor de licitações", obrig: true, tipo: "email" },
{ id: "setorNome", grupo: "Setor de licitações", rotulo: "Setor responsável pelas licitações", dica: "Ex.: Comissão Permanente de Licitação", obrig: true },
{ id: "setorSala", grupo: "Setor de licitações", rotulo: "Sala / andar", dica: "", obrig: false },
{ id: "setorTelefone", grupo: "Setor de licitações", rotulo: "Telefone do setor", dica: "(00) 0000-0000", obrig: false },
{ id: "representanteNome", grupo: "Representante legal", rotulo: "Nome do representante legal do contratante", dica: "", obrig: true },
{ id: "representanteCargo", grupo: "Representante legal", rotulo: "Cargo", dica: "Ex.: Prefeito Municipal", obrig: true },
{ id: "representanteAto", grupo: "Representante legal", rotulo: "Ato de nomeação", dica: "Ex.: Termo de posse de 01/01/2025", obrig: true },
{ id: "foro", grupo: "Contrato", rotulo: "Foro (comarca)", dica: "Ex.: Foro da Comarca de ...", obrig: true },
{ id: "portalNome", grupo: "Portal de disputa", rotulo: "Portal / plataforma eletrônica", dica: "Ex.: Compras.gov.br", obrig: true },
{ id: "portalUrl", grupo: "Portal de disputa", rotulo: "Endereço (URL) do portal", dica: "https://...", obrig: true, tipo: "url" },
{ id: "cadastro", grupo: "Cadastro de fornecedores", rotulo: "Cadastro de fornecedores", tipo: "select", opcoes: [["sicaf", "SICAF (Compras.gov.br)"], ["proprio", "Cadastro próprio do órgão"]], obrig: true },
{ id: "cadastroProprio", grupo: "Cadastro de fornecedores", rotulo: "Nome do cadastro próprio", dica: "Só se for cadastro próprio", obrig: false, quando: function (B) { return B && B.cadastro === "proprio"; } }
];
function h(B, C) { return B.obrig || (B.id === "cadastroProprio" && C && C.cadastro === "proprio"); }
function i(B) {
var C = { id: c, timbrado: null };
g.forEach(function (D) { C[D.id] = ""; });
if (B) Object.keys(B).forEach(function (D) { C[D] = B[D]; });
C.id = c;
return C;
}
function j(B) {
var C = [];
g.forEach(function (D) {
if (!h(D, B)) return;
if (f(B && B[D.id])) C.push({ id: D.id, rotulo: D.rotulo });
});
return C;
}
function k(B) {
var C = true;
g.forEach(function (D) { if (!f(B && B[D.id])) C = false; });
return C && !(B && B.timbrado);
}
function l(B) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e(B)); }
function m(B) { return /^https?:\/\/[^\s/]+\.[^\s]{2,}$/i.test(e(B)) || /^https?:\/\/localhost/i.test(e(B)); }
function n(B) {
var C = [];
if (!f(B && B.emailImpugnacao) && !l(B.emailImpugnacao)) C.push({ id: "emailImpugnacao", msg: "E-mail de impugnação inválido." });
if (!f(B && B.portalUrl) && !m(B.portalUrl)) C.push({ id: "portalUrl", msg: "O endereço do portal deve começar com http:// ou https://." });
return C;
}
function o(B) {
var C = {};
if (!B) return C;
var D = e(B.setorNome);
if (D) {
var E = [];
if (!f(B.setorSala)) E.push("sala " + e(B.setorSala).replace(/^sala\s+/i, ""));
if (!f(B.setorTelefone)) E.push("telefone " + e(B.setorTelefone));
C.setorLicitacoes = D + (E.length ? " (" + E.join(", ") + ")" : "");
}
if (!f(B.enderecoOrgao)) C.enderecoOrgao = e(B.enderecoOrgao);
if (!f(B.emailImpugnacao)) C.emailImpugnacao = e(B.emailImpugnacao);
if (!f(B.foro)) C.foro = e(B.foro);
if (!f(B.representanteNome) && !f(B.representanteCargo) && !f(B.representanteAto)) {
C.representante = e(B.representanteNome) + ", " + e(B.representanteCargo) + ", nomeado(a) pelo ato: " + e(B.representanteAto);
}
if (!f(B.portalNome)) C.portal = e(B.portalNome) + (!f(B.portalUrl) ? " — " + e(B.portalUrl) : "");
if (B.cadastro === "sicaf" || B.cadastro === "proprio") {
C.cadastro = B.cadastro;
if (B.cadastro === "proprio" && !f(B.cadastroProprio)) C.cadastroProprio = e(B.cadastroProprio);
}
return C;
}
var p = { setorLicitacoes: "setorNome", enderecoOrgao: "enderecoOrgao", emailImpugnacao: "emailImpugnacao", foro: "foro",
representante: "representanteNome", portal: "portalNome", cadastro: "cadastro", cadastroProprio: "cadastroProprio" };
var q = { "pregão": "Pregão Eletrônico", "pregao": "Pregão Eletrônico", "concorrência": "Concorrência Eletrônica", "concorrencia": "Concorrência Eletrônica" };
function r(B) { var C = e(B).toLowerCase(); return q[C] || null; }
function s(B) { var C = String(B); while (C.length < 3) C = "0" + C; return C; }
function t(B, C, D, E) {
var F = e(D).toLowerCase().replace("ã", "a").replace("ê", "e"), G = 0;
d(B).forEach(function (H) {
if (!H || (C && H.id === C.id)) return;
var I = H.edital && H.edital.numero ? e(H.edital.numero) : "";
var J = /^(\d{1,6})\/(\d{4})$/.exec(I);
if (!J || Number(J[2]) !== Number(E)) return;
var K = e(v(H)).toLowerCase().replace("ã", "a").replace("ê", "e");
if (K && F && K !== F) return;
if (Number(J[1]) > G) G = Number(J[1]);
});
return s(G + 1) + "/" + E;
}
function u(B, C) {
var D = B && B.parametros ? B.parametros[C] : null;
return D && D.valor !== null && D.valor !== undefined ? D.valor : null;
}
function v(B) {
var C = B && B.parametros ? B.parametros.modalidade : null;
if (!C) return null;
return !f(C.valor) ? C.valor : (!f(C.sugerido) ? C.sugerido : null);
}
var w = "Habilitação (arts. 62 a 70 da Lei 14.133/2021): (I) habilitação jurídica (art. 66); (II) habilitação fiscal, social e trabalhista (art. 68); " +
"(III) habilitação econômico-financeira (art. 69); (IV) qualificação técnica (art. 67).";
var x = "Padrão de rotina do órgão.";
function y(B, C) {
C = C || {};
var D = C.orgao || null, E = [];
function F(R, S, T) { if (S !== null && S !== undefined && e(S) !== "") E.push({ caminho: R, valor: S, regra: T }); }
var G = o(D), H = "Cadastro do órgão (aba «Órgão»).";
Object.keys(G).forEach(function (R) { F("edital." + R, G[R], H); });
var I = v(B), J = r(I);
if (I && J && C.ano && !C.semNumero) {
F("edital.numero", t(C.processos, B, I, C.ano),
J + " nº NNN/" + C.ano + ": numeração sequencial por órgão, ano e modalidade (próximo número livre entre os processos desta conta).");
}
F("edital.habilitacao", w, "Os quatro grupos de habilitação da Lei 14.133/2021, arts. 62 a 70 (os mesmos que o módulo já cita no edital).");
var K = B && B.cronogramaFisico && B.cronogramaFisico.meses ? Number(B.cronogramaFisico.meses) : 0;
if (K > 0) {
var L = (B && B.tr) || {}, M = parseInt(L.prazoRecProvisorio, 10), N = parseInt(L.prazoRecDefinitivo, 10);
var O = M > 0 && N > 0, P = K + (K === 1 ? " mês" : " meses");
F("edital.vigencia", "execução em " + P + ", a contar da ordem de serviço; vigência de " + P + (O ? " mais " + (M + N) + " dias (recebimento provisório de " + M + " dias e definitivo de " + N + " dias)" : "") + ", a contar da assinatura do contrato",
O ? "Prazo de execução do cronograma físico (" + P + ") somado aos prazos de recebimento declarados no processo (" + M + " + " + N + " dias)."
: "Prazo de execução do cronograma físico (" + P + "). O processo não declara os prazos de recebimento provisório e definitivo: falta somá-los à vigência.");
}
F("edital.sessaoHora", "09:00", x + " Hora da sessão pública: 09:00 (horário de Brasília).");
F("edital.modoDisputa", "aberto", x + " Modo de disputa: aberto.");
F("edital.intervaloLances", "0,5%", x + " Intervalo mínimo entre lances: 0,5%.");
if (!G.cadastro) F("edital.cadastro", "sicaf", x + " Cadastro de fornecedores: SICAF (quando o cadastro do órgão não diz outro).");
F("edital.multaContrato", "multa moratória de 0,5% ao dia, limitada a 30 dias de atraso, e multa compensatória de até 10% do valor do contrato",
x + " Multa moratória de 0,5% ao dia até 30 dias; compensatória de até 10%.");
F("edital.prazoRepactuacao", "30 dias", x + " Pedido de repactuação analisado em até 30 dias.");
F("edital.prazoReequilibrio", "30 dias", x + " Pedido de reequilíbrio analisado em até 30 dias.");
var Q = G.emailImpugnacao || null;
F("edital.visitaAgendamento", "por e-mail" + (Q ? " (" + Q + ")" : " ao setor de licitações") + ", com 2 dias úteis de antecedência",
x + " Vistoria facultativa agendada por e-mail com 2 dias úteis de antecedência.");
return E;
}
function z(B) { return /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(String(B || "")); }
var A = { ENTIDADE: b, ID: c, CAMPOS: g, ORIGEM_NO_CADASTRO: p, novo: i, faltantes: j, vazioTotal: k, validar: n,
paraEdital: o, padroes: y, proximoNumero: t, modalidadeDe: v, rotuloModalidade: r, timbradoOk: z, HAB_TEXTO: w };
a.CplproOrgao = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
