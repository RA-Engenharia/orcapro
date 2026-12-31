/*RA:133d75ff21decf682ae223a41f0d82f8:74d94b7254ad5fd5f7e52c6594ebd5ea*/
(function (a) {
"use strict";
var b = {};
function c() { return (typeof Gestao !== "undefined") ? Gestao : null; }
function d() { var Oa = c(); return (Oa && Oa._urlLoja) ? String(Oa._urlLoja() || "").replace(/\/$/, "") : ""; }
function e() { return (typeof Licenca !== "undefined" && Licenca.chave) ? (Licenca.chave() || "") : ""; }
function f() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function g(Oa) { return (typeof Util !== "undefined" && Util.esc) ? Util.esc(Oa == null ? "" : String(Oa)) : String(Oa == null ? "" : Oa); }
function h(Oa, Pa) { if (typeof UI !== "undefined" && UI.toast) UI.toast(Oa, Pa || "erro"); }
function i(Oa) { return (typeof Icones !== "undefined" && Icones.get) ? Icones.get(Oa, 15) : ""; }
function j() { return new Date().toISOString(); }
function k(Oa) { return (typeof Util !== "undefined" && Util.uid) ? Util.uid(Oa) : (Oa + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)); }
function l(Oa) {
var Pa = Ba(Oa);
if (typeof Util !== "undefined" && Util.fmtMoeda) return Util.fmtMoeda(Pa);
return "R$ " + Pa.toFixed(2).replace(".", ",");
}
function m(Oa, Pa) {
var Qa = Date.parse(Oa); if (!isFinite(Qa)) return "—";
var Ra = new Date(Qa), Sa = function (Ta) { return (Ta < 10 ? "0" : "") + Ta; };
return Sa(Ra.getDate()) + "/" + Sa(Ra.getMonth() + 1) + (Pa ? "/" + Ra.getFullYear() : "") + " " + Sa(Ra.getHours()) + ":" + Sa(Ra.getMinutes());
}
function n(Oa) {
var Pa = Date.parse(Oa); if (!isFinite(Pa)) return "—";
var Qa = new Date(Pa), Ra = function (Sa) { return (Sa < 10 ? "0" : "") + Sa; };
return Ra(Qa.getDate()) + "/" + Ra(Qa.getMonth() + 1) + "/" + Qa.getFullYear();
}
function o() { return (typeof Cotacoes !== "undefined" && Cotacoes && Cotacoes.onlineAtiva) ? Cotacoes : null; }
function p(Oa) { var Pa = o(); return !!(Pa && Oa && Pa.onlineAtiva(Oa)); }
function q(Oa) {
var Pa = o();
if (Pa && typeof Pa.onlineVencida === "function") { try { return !!Pa.onlineVencida(Oa); } catch (Ra) {} }
var Qa = Oa && Oa.online;
if (!Qa || !Qa.id || Qa.encerradaEm) return false;
return !p(Oa);
}
var r = 30 * 86400000;
function s(Oa) {
var Pa = Oa && Oa.online;
if (!Pa || !Pa.id || !Pa.encerradaEm) return false;
if (Pa.sumiuNoServidor) return false;
var Qa = Date.parse(Pa.encerradaEm);
return isFinite(Qa) && (Date.now() - Qa) < r;
}
function t() {
try {
if (typeof Licenca !== "undefined" && Licenca.status) {
var Oa = Licenca.status() || {};
return String(Oa.email || "").trim().toLowerCase();
}
} catch (Pa) {}
return "";
}
function u() {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("cotacoes")) {
h("Seu usuário não tem permissão no módulo Cotações.", "erro"); return false;
}
var Oa = c();
if (Oa && Oa._bloqueado && Oa._bloqueado()) return false;
return true;
}
function v() {
if (typeof Licenca === "undefined" || !Licenca.status) return false;
var Oa = Licenca.status() || {};
return !!Oa.ativo && !Oa.trial && Oa.tier !== "base" && Oa.tier !== "modela";
}
function w() {
try { var Oa = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; return (Oa && (Oa.nome || Oa.login || Oa.empresa)) || ""; } catch (Pa) { return ""; }
}
function x() {
try { if (typeof Empresa !== "undefined" && Empresa.nomeDoc) { var Oa = Empresa.nomeDoc(); if (Oa) return Oa; } } catch (Qa) {}
try { var Pa = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; return (Pa && Pa.empresa) || ""; } catch (Qa) { return ""; }
}
function y(Oa) {
try { if (Oa && Oa.obraId && typeof Store !== "undefined") { var Pa = Store.obter(f(), "obras", Oa.obraId); return (Pa && Pa.nome) || ""; } } catch (Qa) {}
return "";
}
function z(Oa) {
if (typeof Store === "undefined" || !Store.salvar) return null;
return Store.salvar(f(), "cotacoes", Oa);
}
function A(Oa) {
if (!Oa || typeof Store === "undefined" || !Store.obter) return null;
try { return Store.obter(f(), "cotacoes", Oa) || null; } catch (Pa) { return null; }
}
function B(Oa) {
var Pa = c();
if (Pa && Pa._cotMsgConcluida) {
try { var Qa = Pa._cotMsgConcluida(Oa); if (Qa) return String(Qa); } catch (Ra) {}
}
return "Esta cotação foi concluída (talvez em outro aparelho). Daqui não dá para saber se os pedidos de compra já foram gerados — confira em Compras. Feche e abra de novo.";
}
function C(Oa, Pa) {
var Qa = Array.isArray(Oa) ? Oa : [], Ra = Array.isArray(Pa) ? Pa : [];
var Sa = [], Ta = {};
function Ua(Va) {
Va.forEach(function (Wa) {
if (!Wa) return;
var Xa = "k" + String(Wa.em || "") + "|" + String(Wa.acao || "") + "|" + String(Wa.detalhe || "");
if (Object.prototype.hasOwnProperty.call(Ta, Xa)) return;
Ta[Xa] = 1;
Sa.push(Wa);
});
}
Ua(Ra); Ua(Qa);
Sa.sort(function (Va, Wa) {
var Xa = String((Va && Va.em) || ""), Ya = String((Wa && Wa.em) || "");
if (!Xa && !Ya) return 0;
if (!Xa) return 1;
if (!Ya) return -1;
return Xa < Ya ? -1 : (Xa > Ya ? 1 : 0);
});
return Sa;
}
function D(Oa, Pa) {
if (!Oa) return false;
var Qa = A(Oa.id);
if ((Qa && Qa.status === "concluida") || Oa.status === "concluida") {
h(Pa || B(Oa.id), "erro");
return false;
}
if (Qa) Oa.online = Qa.online || Oa.online;
if (Qa && Qa.historico && Qa.historico.length) Oa.historico = C(Oa.historico, Qa.historico);
return true;
}
function E(Oa) {
var Pa = c();
if (!Oa || !Pa || typeof Pa._cotPedidosGerados !== "function") return null;
var Qa;
try { Qa = Pa._cotPedidosGerados(Oa); } catch (Sa) { return null; }
if (!Array.isArray(Qa)) return null;
var Ra = [];
Qa.forEach(function (Sa) { if (Sa && Sa.cotacaoId === Oa) Ra.push(Sa); });
return Ra;
}
function F(Oa) {
return (Oa || []).map(function (Pa) { return (Pa && (Pa.numero || Pa.id)) || "sem número"; }).join(", ");
}
function G(Oa, Pa) {
return "Esta cotação já gerou " + Oa.length + " pedido(s) de compra (" + F(Oa) +
") — não posso regravar o mapa por cima do documento que originou esses pedidos, senão o que está em Compras passa a divergir da cotação que o gerou. " +
(Pa ? Pa + " " : "") +
"Duas saídas: no Mapa, clique em \"Concluir e gerar pedidos\" para terminar a conclusão que ficou pela metade (nada é emitido de novo, e os links são encerrados junto); ou, se esses pedidos não valem, exclua-os em Compras — aí o mapa volta a aceitar edição.";
}
function H() {
h("Não consegui perguntar ao módulo Compras se esta cotação já virou pedido (o app está com um arquivo antigo em cache — recarregue a página). Segui em frente: se já houver pedido de compra desta cotação, confira em Compras se ele bate com o mapa.", "aviso");
}
function I(Oa, Pa) {
var Qa = E(Oa && Oa.id);
if (Qa === null) { H(); return true; }
if (!Qa.length) return true;
h(G(Qa, Pa), "erro");
return false;
}
function J(Oa, Pa) {
if (Oa && Oa.online && Oa.online.id === Pa) return true;
h("A publicação desta cotação mudou (outro aparelho publicou de novo). Nada foi alterado aqui — feche e abra o Mapa para ver a publicação atual.", "aviso");
return false;
}
function K() {
if (typeof App !== "undefined" && App.render) { try { App.render(); } catch (Oa) {} }
}
function L(Oa, Pa) {
if (!Oa || !Pa) return Oa;
for (var Qa in Pa) { if (Object.prototype.hasOwnProperty.call(Pa, Qa)) Oa[Qa] = Pa[Qa]; }
return Oa;
}
function M(Oa) {
var Pa = A(Oa && Oa.id);
if (!Pa) return false;
try { L(Oa, JSON.parse(JSON.stringify(Pa))); return true; } catch (Qa) { return false; }
}
var N = "raerp:cotonline:encerrar-pendente";
var O = 50;
var P = 40;
var Q = false;
var R = false;
function S(Oa) {
var Pa = Date.now() - P * 86400000, Qa = [];
(Oa || []).forEach(function (Ra) {
if (!Ra || !Ra.id) return;
var Sa = Date.parse(Ra.desde);
if (isFinite(Sa) && Sa < Pa) return;
Qa.push(Ra);
});
return Qa.length > O ? Qa.slice(Qa.length - O) : Qa;
}
function T() {
try {
if (typeof localStorage === "undefined" || !localStorage) return [];
var Oa = localStorage.getItem(N);
var Pa = Oa ? JSON.parse(Oa) : [];
if (!Array.isArray(Pa)) return [];
var Qa = S(Pa);
if (Qa.length !== Pa.length) U(Qa);
return Qa;
} catch (Ra) { return []; }
}
function U(Oa) {
try {
if (typeof localStorage === "undefined" || !localStorage) return false;
localStorage.setItem(N, JSON.stringify(Oa || []));
return true;
} catch (Pa) { return false; }
}
var V = [];
function W(Oa, Pa, Qa) {
if (!Oa) return false;
var Ra = false;
V.forEach(function (Sa) { if (Sa && Sa.id === Oa) { Ra = true; if (Qa) Sa.dono = Qa; } });
if (!Ra) {
if (V.length >= O) V.shift();
V.push({ id: Oa, chave: Pa || "", dono: Qa || "", desde: j(), memoria: true });
}
return true;
}
function X(Oa) {
var Pa = false;
V.forEach(function (Qa) { if (Qa && Qa.id === Oa) Pa = true; });
return Pa;
}
function Y(Oa, Pa, Qa) {
if (!Oa) return false;
var Ra = T(), Sa = false;
Ra.forEach(function (Ta) { if (Ta && Ta.id === Oa) Sa = true; });
if (Sa) return true;
Ra.push({ id: Oa, chave: Pa || "", dono: Qa || "", desde: j() });
if (U(Ra)) return true;
return W(Oa, Pa, Qa);
}
function Z(Oa, Pa) {
if (!Oa || !Pa) return false;
V.forEach(function (Sa) { if (Sa && Sa.id === Oa) Sa.dono = Pa; });
var Qa = T(), Ra = false;
Qa.forEach(function (Sa) { if (Sa && Sa.id === Oa && Sa.dono !== Pa) { Sa.dono = Pa; Ra = true; } });
return Ra ? U(Qa) : false;
}
function _(Oa) {
var Pa = false;
T().forEach(function (Qa) { if (Qa && Qa.id === Oa) Pa = true; });
return Pa;
}
function $(Oa) {
if (!Oa) return;
var Pa = [];
T().forEach(function (Ra) { if (Ra && Ra.id !== Oa) Pa.push(Ra); });
U(Pa);
var Qa = [];
V.forEach(function (Ra) { if (Ra && Ra.id !== Oa) Qa.push(Ra); });
V = Qa;
}
function aa(Oa, Pa) {
if (R) return;
R = true;
h("Os links " + (Pa ? "da cotação " + Pa : "de uma cotação") + " não foram encerrados no servidor: a publicação é da licença " + Oa + ", e o servidor não deixa outra licença encerrá-la. Eles podem seguir válidos até a publicação vencer — encerre com aquela licença.", "aviso");
}
function ba(Oa) {
return Oa ? String(Oa.numero || Oa.descricao || "").slice(0, 40) : "";
}
function ca(Oa) {
R = false;
return ba(Oa);
}
function da(Oa, Pa, Qa) {
if (!Array.isArray(Oa.historico)) Oa.historico = [];
Oa.historico.push({ em: j(), acao: Pa, quem: w(), detalhe: Qa || "" });
}
function ea(Oa) {
var Pa = String(Oa || "").replace(/\D/g, "");
if (!Pa) return "";
return Pa.length <= 11 ? "55" + Pa : Pa;
}
function fa(Oa, Pa) {
var Qa = null;
(Oa && Oa.fornecedores || []).forEach(function (Ra) { if (!Qa && Ra && Ra.cid === Pa) Qa = Ra; });
if (!Qa || !Qa.fornecedorId || typeof Store === "undefined") return null;
try { return Store.obter(f(), "fornecedores", Qa.fornecedorId) || null; } catch (Ra) { return null; }
}
function ga(Oa, Pa, Qa, Ra) {
var Sa = d();
if (!Sa) {
if (!Qa) h("Endereço do servidor da RA não configurado.", "erro");
return Promise.reject(new Error("sem base"));
}
return fetch(Sa + Oa, {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": (Ra || e()) },
body: JSON.stringify((function (Ta) { Ta = Ta || {}; if (!Ta.recursos) Ta.recursos = ["alternativas"]; return Ta; })(Pa))
}).then(function (Ta) {
return Ta.json().then(function (Ua) { return { s: Ta.status, j: Ua || {} }; }, function () { return { s: Ta.status, j: {} }; });
}, function (Ta) {
if (!Qa) h("Sem conexão com o servidor da RA. Tente de novo com internet.", "erro");
throw Ta;
});
}
function ha(Oa, Pa) { return (Oa && Oa.j && Oa.j.erro) ? String(Oa.j.erro) : (Pa || ("Falha no servidor (HTTP " + (Oa && Oa.s) + ")")); }
function ia(Oa, Pa) {
var Qa = Pa && Pa.target;
if (!Qa) return false;
if (Qa === Oa) return !!Oa._downNoBg;
var Ra = Qa;
while (Ra && Ra !== Oa) {
if (Ra.hasAttribute && Ra.hasAttribute("data-fechar")) return true;
Ra = Ra.parentNode;
}
return false;
}
function ja(Oa, Pa) {
if (!Oa || !Pa || typeof Oa.addEventListener !== "function") return;
var Qa = false;
var Ra = function () { if (Qa) return; Qa = true; try { Pa(); } catch (Sa) {} };
Oa.addEventListener("click", function (Sa) {
if (!ia(Oa, Sa)) return;
if (Oa.parentNode) return;
Ra();
});
}
function ka(Oa) {
var Pa = [];
(Oa || []).forEach(function (Qa) {
if (!Qa || String(Qa.motivo || "") === "já aplicada") return;
Pa.push(Qa);
});
return Pa;
}
function la(Oa) {
var Pa = [];
(Oa || []).forEach(function (Qa) {
var Ra = String((Qa && Qa.motivo) || "recusada");
if (Pa.indexOf(Ra) < 0) Pa.push(Ra);
});
return Pa.join("; ");
}
function ma(Oa) {
if (!Oa || !Oa.length) return "";
return Oa.length + " proposta(s) não puderam ser aplicadas: " + la(Oa) + ".";
}
function na(Oa) {
var Pa = Date.parse((Oa && Oa.online && Oa.online.encerradaEm) || "");
var Qa = isFinite(Pa) ? n(new Date(Pa + r).toISOString()) : "";
return "O servidor as guarda " + (Qa ? "até " + Qa : "por 30 dias depois do encerramento") +
", e elas só chegam aqui enquanto esta cotação apontar para a rodada encerrada: ";
}
function oa(Oa, Pa, Qa) {
var Ra = 0, Sa = 0, Ta = 0;
var Ua = (Pa && Pa.online && Pa.online.convites) || [];
(Oa || []).forEach(function (_a) {
if (String((_a && _a.motivo) || "") !== ra) { Ta++; return; }
var $a = String((_a && _a.cid) || ""), ab = false;
Ua.forEach(function (bb) { if (!ab && bb && bb.cid === $a) ab = true; });
if (ab) Ra++; else Sa++;
});
var Va = !!(Pa && Pa.online && Pa.online.encerradaEm);
var Wa = Va ? "\"Puxar respostas da rodada encerrada\"" : "\"Puxar respostas\"";
var Xa = Va
? (Qa ? na(Pa) : "Elas ficam no servidor por 30 dias: ")
: "Elas continuam no servidor: ";
var Ya = "";
if (Ra) {
var Za = ((Pa && Pa.fornecedores) || []).length >= qa;
Ya += Xa + (Za
? ("a grade já está com " + qa + " fornecedores (o máximo) — tire um e use " + Wa + ", que aí o app oferece recriar a coluna do fornecedor.")
: ("use " + Wa + " e aceite recriar a coluna do fornecedor quando o app perguntar."));
}
if (Sa) {
Ya += (Ya ? " " : "") + "Esta cotação não guarda mais o convite " + (Sa > 1 ? "dessas propostas" : "dessa proposta") +
", então não dá para religar a coluna daqui: para receber de novo é preciso publicar uma rodada nova para " +
(Sa > 1 ? "esses fornecedores" : "esse fornecedor") + ".";
}
if (Ta) {
Ya += (Ya ? " " : "") + "A proposta em si não pôde ser lida, e mexer na grade não resolve: " +
(Va
? "os links desta rodada já foram encerrados, então para receber de novo é preciso publicar uma rodada nova."
: "só o fornecedor resolve, reenviando pelo link dele (que continua válido).");
}
return Ya;
}
function pa(Oa, Pa, Qa) {
if (!Oa || !Oa.length) return "";
var Ra = za(Oa, Pa, Qa);
var Sa = oa(Oa, Pa);
return Oa.length + " proposta(s)" + (Ra ? " de " + Ra : "") + " não puderam ser aplicadas: " + la(Oa) +
"." + (Sa ? " " + Sa : "");
}
var qa = 4;
var ra = "fornecedor não está na cotação";
function sa(Oa, Pa) {
var Qa = [], Ra = {};
(Pa || []).forEach(function (Va) {
if (!Va || String(Va.motivo || "") !== ra) return;
var Wa = String(Va.cid || "");
if (!Wa || Object.prototype.hasOwnProperty.call(Ra, "c" + Wa)) return;
var Xa = "";
(((Oa && Oa.online && Oa.online.convites) || [])).forEach(function (Ya) { if (!Xa && Ya && Ya.cid === Wa) Xa = Ya.nome || ""; });
if (!Xa) return;
Ra["c" + Wa] = 1;
Qa.push({ cid: Wa, nome: Xa });
});
if (!Qa.length) return { criadas: 0, perguntou: false };
if (!Array.isArray(Oa.fornecedores)) Oa.fornecedores = [];
var Sa = qa - Oa.fornecedores.length;
if (Sa <= 0) return { criadas: 0, perguntou: false };
var Ta = Qa.slice(0, Sa);
var Ua = Ta.map(function (Va) { return Va.nome; }).join(", ");
if (!window.confirm("A proposta de " + Ua + " não tem coluna no Mapa (a coluna foi removida depois da publicação).\n\n" +
"Quer criar a coluna de volta — com o mesmo fornecedor do convite — para receber a proposta?")) return { criadas: 0, perguntou: true };
Ta.forEach(function (Va) {
Oa.fornecedores.push({ cid: Va.cid, nome: Va.nome, fornecedorId: null, frete: 0, precos: {} });
});
return { criadas: Ta.length, perguntou: true };
}
function ta(Oa, Pa, Qa) {
var Ra = ka(Oa.ignoradas);
if (!Ra.length) return Oa;
var Sa = sa(Oa.cot, Ra);
if (Sa.perguntou && !I(Oa.cot, Qa || "Nada foi gravado aqui.")) {
return { barrado: true, cot: Oa.cot, aplicadas: Oa.aplicadas, ignoradas: Oa.ignoradas, substituidos: Oa.substituidos, perdas: Oa.perdas || [], mudancas: Oa.mudancas || [] };
}
if (!Sa.criadas) return Oa;
var Ta = Ga(Oa.cot, Pa);
return {
cot: Ta.cot,
aplicadas: Oa.aplicadas + Ta.aplicadas,
ignoradas: Ta.ignoradas,
substituidos: Oa.substituidos + Ta.substituidos,
perdas: (Oa.perdas || []).concat(Ta.perdas || []),
mudancas: (Oa.mudancas || []).concat(Ta.mudancas || [])
};
}
function ua(Oa, Pa) {
if (!(Oa > 0)) return "";
var Qa = xa(Pa);
return Oa + " preço(s) que estavam na grade ficaram SEM valor" +
(Qa ? ": " + Qa : "") + " — a proposta que entrou não trouxe valor para esse(s) item(ns) (o fornecedor pode não ter cotado, ou o item pode ter mudado no Mapa depois da publicação); confira a coluna antes de decidir a compra.";
}
function va(Oa) {
var Pa = Ea(Oa), Qa = Fa(Oa);
if (!Pa && !Qa) return "";
var Ra = "";
if (Pa) {
var Sa = [], Ta = 0;
(Oa || []).forEach(function (Ua) {
if (!Ua.subiu.length) return;
if (Sa.length >= 2) { Ta++; return; }
var Va = Ua.subiu[0];
Sa.push(Ua.nome + " (" + Va.item + " de " + l(Va.de) + " para " + l(Va.para)
+ (Ua.subiu.length > 1 ? " e mais " + (Ua.subiu.length - 1) : "") + ")");
});
Ra += "\u26a0 " + Pa + " preço(s) SUBIRAM"
+ (Sa.length ? ": " + Sa.join("; ") + (Ta ? " e mais " + Ta + " fornecedor(es)" : "") : "")
+ ". Confira quem venceu antes de gerar os pedidos.";
}
return Ra;
}
function wa(Oa, Pa) {
if (!Ea(Oa)) return false;
var Qa = "";
(Oa || []).forEach(function (Sa) {
(Sa.subiu || []).forEach(function (Ta) {
Qa += "<tr><td style=\"padding:4px 6px;border-bottom:1px solid #eee\">" + g(Sa.nome) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee\">" + g(Ta.item) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee;text-align:right\">" + g(l(Ta.de)) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee;text-align:right;color:#b91c1c;font-weight:600\">" + g(l(Ta.para)) + "</td></tr>";
});
(Sa.caiu || []).forEach(function (Ta) {
Qa += "<tr><td style=\"padding:4px 6px;border-bottom:1px solid #eee\">" + g(Sa.nome) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee\">" + g(Ta.item) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee;text-align:right\">" + g(l(Ta.de)) + "</td>"
+ "<td style=\"padding:4px 6px;border-bottom:1px solid #eee;text-align:right;color:#15803d\">" + g(l(Ta.para)) + "</td></tr>";
});
});
var Ra = UI.modal("Preços que mudaram nesta resposta",
'<p style="margin:0 0 8px;font-size:13px">A resposta que acabou de entrar mudou preços que já estavam na grade. '
+ 'O que subiu está em vermelho — numa rodada de desconto isso pode trocar o vencedor.</p>'
+ '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px">'
+ '<thead><tr style="text-align:left"><th style="padding:4px 6px">Fornecedor</th><th style="padding:4px 6px">Item</th>'
+ '<th style="padding:4px 6px;text-align:right">Antes</th><th style="padding:4px 6px;text-align:right">Depois</th></tr></thead>'
+ "<tbody>" + Qa + "</tbody></table></div>",
[{ texto: "Voltar ao Mapa", classe: "primary", onClick: function () { UI.fecharModal(); if (Pa) Pa(); } }]);
ja(Ra, Pa);
return true;
}
function xa(Oa) {
var Pa = [], Qa = 0;
(Oa || []).forEach(function (Ra) {
if (!Ra || !Ra.itens || !Ra.itens.length) return;
if (Pa.length >= 3) { Qa++; return; }
var Sa = Ra.itens.slice(0, 3);
Pa.push(Ra.nome + " (" + Sa.join(", ") + (Ra.itens.length > Sa.length ? " e mais " + (Ra.itens.length - Sa.length) : "") + ")");
});
if (!Pa.length) return "";
return Pa.join("; ") + (Qa ? " e mais " + Qa + " fornecedor(es)" : "");
}
function ya(Oa, Pa, Qa, Ra, Sa) {
var Ta = Oa + " resposta(s) puxada(s)";
if (Pa > 0) {
var Ua = xa(Qa);
Ta += " · " + Pa + " preço(s) da grade ficaram sem valor" + (Ua ? " (" + Ua + ")" : "");
}
var Va = Ea(Sa);
if (Va) {
var Wa = [];
(Sa || []).forEach(function (Xa) {
(Xa.subiu || []).forEach(function (Ya) { if (Wa.length < 6) Wa.push(Xa.nome + ": " + Ya.item + " " + l(Ya.de) + " → " + l(Ya.para)); });
});
Ta += " · " + Va + " preço(s) subiram" + (Wa.length ? " (" + Wa.join("; ") + ")" : "");
}
if (Ra && Ra.length) Ta += " · " + Ra.length + " proposta(s) não coube(ram) na grade: " + la(Ra);
return Ta;
}
function za(Oa, Pa, Qa) {
var Ra = [];
(Oa || []).forEach(function (Sa) {
var Ta = (Sa && Sa.cid) || "", Ua = "";
((Pa && Pa.fornecedores) || []).forEach(function (Va) { if (!Ua && Va && Va.cid === Ta) Ua = Va.nome || ""; });
(Qa || []).forEach(function (Va) { if (!Ua && Va && Va.cid === Ta) Ua = Va.nome || ""; });
if (!Ua) Ua = "sem nome";
if (Ra.indexOf(Ua) < 0) Ra.push(Ua);
});
return Ra.join(", ");
}
function Aa(Oa) {
var Pa = Oa.indexOf(",") > -1, Qa = (Oa.match(/\./g) || []).length, Ra;
if (Pa && Qa) return Oa.lastIndexOf(",") > Oa.lastIndexOf(".") ? Oa.replace(/\./g, "").replace(",", ".") : Oa.replace(/,/g, "");
if (Pa) return (Oa.match(/,/g) || []).length > 1 ? Oa.replace(/,/g, "") : Oa.replace(",", ".");
if (Qa > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(Oa)) return Oa.replace(/\./g, "");
Ra = Oa.lastIndexOf("."); return Oa.slice(0, Ra).replace(/\./g, "") + "." + Oa.slice(Ra + 1);
}
if (Qa === 1 && /^-?\d{1,3}\.\d{3}$/.test(Oa) && !/^-?0\./.test(Oa)) return Oa.replace(/\./g, "");
return Oa;
}
function Ba(Oa) {
if (typeof Oa === "number") return isFinite(Oa) ? Oa : 0;
var Pa = parseFloat(Aa(String(Oa == null ? "" : Oa).replace(/\s/g, "")));
return isFinite(Pa) ? Pa : 0;
}
function Ca(Oa, Pa) {
var Qa = [];
var Ra = (Pa && Array.isArray(Pa.itens)) ? Pa.itens : [];
((Pa && Pa.fornecedores) || []).forEach(function (Sa) {
if (!Sa || !Sa.cid) return;
var Ta = Oa[Sa.cid];
if (!Ta) return;
var Ua = [];
for (var Va in Ta.precos) {
if (!Object.prototype.hasOwnProperty.call(Ta.precos, Va)) continue;
if (!(Ba(Ta.precos[Va]) > 0)) continue;
var Wa = (Sa.precos && Object.prototype.hasOwnProperty.call(Sa.precos, Va)) ? Ba(Sa.precos[Va]) : 0;
if (Wa > 0) continue;
var Xa = Ra[Number(Va)];
Ua.push((Xa && Xa.descricao) ? String(Xa.descricao) : ("item " + (Number(Va) + 1)));
}
if (Ua.length) Qa.push({ cid: Sa.cid, nome: Sa.nome || "sem nome", itens: Ua });
});
return Qa;
}
function Da(Oa, Pa) {
var Qa = [];
var Ra = (Pa && Array.isArray(Pa.itens)) ? Pa.itens : [];
((Pa && Pa.fornecedores) || []).forEach(function (Sa) {
if (!Sa || !Sa.cid) return;
var Ta = Oa[Sa.cid];
if (!Ta) return;
var Ua = [], Va = [], Wa = 0, Xa = 0;
for (var Ya in Ta.precos) {
if (!Object.prototype.hasOwnProperty.call(Ta.precos, Ya)) continue;
var Za = Ba(Ta.precos[Ya]);
if (!(Za > 0)) continue;
var _a = (Sa.precos && Object.prototype.hasOwnProperty.call(Sa.precos, Ya)) ? Ba(Sa.precos[Ya]) : 0;
if (!(_a > 0) || _a === Za) continue;
var $a = Ra[Number(Ya)];
(_a > Za ? Ua : Va).push({
item: ($a && $a.descricao) ? String($a.descricao) : ("item " + (Number(Ya) + 1)),
de: Za, para: _a
});
Wa += Za; Xa += _a;
}
if (Ua.length || Va.length) {
Qa.push({ cid: Sa.cid, nome: Sa.nome || "sem nome", subiu: Ua, caiu: Va,
somaAntes: Wa, somaDepois: Xa });
}
});
return Qa;
}
function Ea(Oa) {
var Pa = 0;
(Oa || []).forEach(function (Qa) { Pa += (Qa.subiu || []).length; });
return Pa;
}
function Fa(Oa) {
var Pa = 0;
(Oa || []).forEach(function (Qa) { Pa += (Qa.caiu || []).length; });
return Pa;
}
function Ga(Oa, Pa) {
var Qa = o();
var Ra = (Pa && Array.isArray(Pa.convites)) ? Pa.convites : [];
var Sa = {};
((Oa && Oa.fornecedores) || []).forEach(function (Wa) {
if (!Wa || !Wa.cid) return;
Sa[Wa.cid] = { nome: Wa.nome || "", precos: (Wa.precos && typeof Wa.precos === "object") ? JSON.parse(JSON.stringify(Wa.precos)) : {} };
});
var Ta = [];
Ra.forEach(function (Wa) {
if (Wa && Wa.resposta && typeof Wa.resposta === "object") {
var Xa = JSON.parse(JSON.stringify(Wa.resposta)); Xa.cid = Wa.cid; Ta.push(Xa);
}
});
var Ua = (Qa && Qa.aplicarRespostas) ? Qa.aplicarRespostas(Oa, Ta) : { cot: Oa, aplicadas: 0, ignoradas: [], substituidos: 0 };
var Va = Ua.cot;
if (Va.online && Array.isArray(Va.online.convites)) {
Va.online.convites.forEach(function (Wa) {
Ra.forEach(function (Xa) {
if (Xa && Wa && Xa.cid === Wa.cid && Xa.resposta && Xa.resposta.respondidoEm) {
var Ya = Date.parse(Wa.respondidoEm), Za = Date.parse(Xa.resposta.respondidoEm);
if (!isFinite(Ya) || (isFinite(Za) && Za > Ya)) Wa.respondidoEm = Xa.resposta.respondidoEm;
}
});
});
}
return { cot: Va, aplicadas: Ua.aplicadas, ignoradas: Ua.ignoradas, substituidos: Ua.substituidos || 0, perdas: Ca(Sa, Va), mudancas: Da(Sa, Va) };
}
function Ha(Oa, Pa) {
var Qa = (Oa && Array.isArray(Oa.revisoes)) ? Oa.revisoes : [];
var Ra = Qa[Qa.length - 1];
if (!Ra) return "";
var Sa = [];
((Oa && Oa.convites) || []).forEach(function (Ta) {
if (!Ta || !Ta.revisaoPedidaEm || (Ra.cids && Ra.cids.indexOf(Ta.cid) < 0)) return;
if (!(Ta.respondidoEm && String(Ta.respondidoEm) > String(Ta.revisaoPedidaEm))) Sa.push(Ta.nome || Ta.cid);
});
return '<div id="cto-rev" ' + Pa + ">" + i("editar") + " Revisão " + (Ra.n || Qa.length) + " pedida em " + m(Ra.em) +
(Sa.length ? " · aguardando: " + g(Sa.join(", ")) + " — até eles responderem, os preços da coluna são os de antes da revisão."
: " · todos responderam.") + "</div>";
}
b.wireForm = function (Oa, Pa) {
Pa = Pa || document;
var Qa = Pa.querySelector ? Pa.querySelector("#ct-online") : null;
if (!Qa) Qa = document.getElementById("ct-online");
if (!Qa || !Oa) return;
try { b.retomarPendentes(); } catch (nb) {}
var Ra = Oa.online || null;
var Sa = o();
if (!e()) {
Qa.innerHTML = '<div class="muted" style="font-size:12.5px">' + i("cadeado") + ' Cotação online: ative a licença para enviar links aos fornecedores.</div>';
return;
}
if (!Sa) {
Qa.innerHTML = '<div class="muted" style="font-size:12.5px">Motor de cotações não carregado — recarregue a página.</div>';
return;
}
var Ta = p(Oa), Ua = !Ta && q(Oa);
if (Ta || Ua) {
var Va = (Ra && Array.isArray(Ra.convites)) ? Ra.convites : [];
var Wa = Va.length, Xa = 0;
Va.forEach(function (nb) { if (nb && nb.respondidoEm) Xa++; });
var Ya = Ua ? "#cbd5e1" : "#fcd34d", Za = Ua ? "#f8fafc" : "#fffbeb", _a = Ua ? "#475569" : "#92400e";
var $a = 'style="font-size:12px;margin-top:4px;color:' + _a + '"';
var ab = m(Ra.expiraEm, true);
var bb = Ua
? (i("relogio") + (ab === "—" ? " Publicação vencida (data não registrada)" : " Publicação venceu em " + ab))
: (i("relogio") + " Aguardando fornecedores · válido até " + m(Ra.expiraEm));
Qa.innerHTML = '<div class="card" style="padding:10px 12px;border-color:' + Ya + ";background:" + Za + '">' +
'<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
'<span style="font-size:12.5px;font-weight:700;color:' + _a + '">' + bb + ' · <span id="cto-nm">' + Xa + "/" + Wa + "</span> responderam</span>" +
'<span style="flex:1"></span>' +
(Ua ? "" : '<button type="button" class="btn sm" id="cto-links">' + i("link") + " Links</button> ") +
'<button type="button" class="btn sm" id="cto-puxar">' + i("ciclo") + ' Puxar respostas</button> ' +
(Xa > 0 && !Ua ? '<button type="button" class="btn sm" id="cto-desconto">' + i("dinheiro") + ' Pedir desconto</button> ' : '') +
(!Ua ? '<button type="button" class="btn sm" id="cto-revisao" title="Acrescentar ou ajustar itens e pedir que os fornecedores revisem a proposta, no mesmo link">' + i("editar") + ' Pedir revisão</button> ' : '') +
'<button type="button" class="btn sm ghost" id="cto-encerrar" style="color:#dc2626">Encerrar</button>' +
(Ua ? ' <button type="button" class="btn sm primary" id="cto-publicar">' + i("link") + " Publicar de novo</button>" : "") +
"</div>" +
(Ua ? '<div id="cto-30d" ' + $a + ">Respostas enviadas até o vencimento ainda podem ser puxadas por 30 dias.</div>" : "") +
Ha(Ra, $a) +
'<div id="cto-nota" ' + $a + "></div></div>";
var cb = Qa.querySelector("#cto-links"), db = Qa.querySelector("#cto-puxar"), eb = Qa.querySelector("#cto-encerrar"), fb = Qa.querySelector("#cto-publicar");
if (cb) cb.onclick = function () { b.links(Oa); };
if (db) db.onclick = function () { b.puxar(Oa); };
var gb = Qa.querySelector("#cto-desconto");
if (gb) gb.onclick = function () { b.pedirDesconto(Oa); };
var hb = Qa.querySelector("#cto-revisao");
if (hb) hb.onclick = function () { b.pedirRevisao(Oa); };
if (eb) eb.onclick = function () { b.encerrar(Oa); };
if (fb) fb.onclick = function () { b.publicar(Oa); };
if (!Ra || !Ra.id) return;
return b._consultarEstado(Qa, Oa, Sa, Ua);
}
var ib = s(Oa)
? '<div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
'<button type="button" class="btn sm ghost" id="cto-puxar">' + i("ciclo") + ' Puxar respostas da rodada encerrada</button>' +
'<span style="font-size:11.5px;color:#475569">O servidor guarda as respostas por 30 dias depois do encerramento.</span></div>'
: "";
var jb = function () {
var nb = Qa.querySelector("#cto-puxar");
if (nb) nb.onclick = function () { b.puxar(Oa); };
};
if (!v()) {
Qa.innerHTML = '<div class="muted" style="font-size:12.5px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + i("estrela") + ' Cotação online é do plano Plus. <button type="button" class="btn sm" id="cto-upsell">Conhecer o Plus</button></div>' + ib;
var kb = Qa.querySelector("#cto-upsell");
if (kb) kb.onclick = function () { var nb = c(); if (nb && nb._upsell) nb._upsell(); };
jb();
return;
}
var lb = "";
if (Ra && Ra.encerradaEm) lb = '<div class="muted" style="font-size:12px;margin-top:4px">Publicação anterior encerrada em ' + m(Ra.encerradaEm, true) + ".</div>";
else if (Ra && Ra.expiraEm) lb = '<div class="muted" style="font-size:12px;margin-top:4px">Publicação anterior venceu em ' + m(Ra.expiraEm, true) + ".</div>";
Qa.innerHTML = '<div class="card" style="padding:10px 12px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
'<button type="button" class="btn" id="cto-publicar">' + i("link") + ' Cotar online — enviar link aos fornecedores</button>' +
'<span class="muted" style="font-size:12px">Cada fornecedor recebe um link só dele, preenche os preços no celular e você puxa as respostas para cá.</span>' +
"</div>" + lb + ib + "</div>";
var mb = Qa.querySelector("#cto-publicar");
if (mb) mb.onclick = function () { b.publicar(Oa); };
jb();
};
b._consultarEstado = function (Oa, Pa, Qa, Ra) {
var Sa = Pa.online || {};
ga("/api/cotacao/estado", { id: Sa.id }, true).then(function (Ta) {
var Ua = Oa.querySelector("#cto-nota"), Va = Oa.querySelector("#cto-nm"), Wa = Oa.querySelector("#cto-puxar");
if (!Ua) return;
if (Ta.s !== 200 || !Ta.j || !Ta.j.online) {
Ua.textContent = ha(Ta, "não consegui consultar o servidor agora");
if (Ta.s === 404) { var Xa = Oa.querySelector("#cto-30d"); if (Xa) Xa.textContent = ""; }
return;
}
var Ya = Array.isArray(Ta.j.online.convites) ? Ta.j.online.convites : [];
var Za = 0; Ya.forEach(function ($a) { if ($a && $a.resposta) Za++; });
if (Va) Va.textContent = Za + "/" + Ya.length;
var _a = Qa.respostasNovas ? Qa.respostasNovas(Pa, Ta.j) : 0;
if (_a > 0 && Wa) {
Wa.className = "btn sm primary";
Wa.innerHTML = i("ciclo") + " Puxar respostas (" + _a + (_a === 1 ? " nova)" : " novas)");
}
if (Ta.j.online.encerradaEm) Ua.textContent = "O servidor diz que esta publicação foi encerrada em " + m(Ta.j.online.encerradaEm, true) + " — clique em Encerrar para atualizar aqui.";
else if (Ta.j.online.ativa === false && !Ra) Ua.textContent = "O servidor diz que esta publicação já venceu.";
}, function () {
var Ta = Oa.querySelector("#cto-nota");
if (Ta) Ta.textContent = "não consegui consultar o servidor agora";
});
};
b.publicar = function (Oa) {
if (!u()) return;
var Pa = c(), Qa = o();
if (!Pa || !Pa._cotDoForm || !Qa) { h("Motor de cotações não carregado.", "erro"); return; }
if (!e()) { h("Ative a licença para enviar links aos fornecedores.", "erro"); return; }
if (!v()) { h("Cotação online é do plano Plus.", "erro"); if (Pa._upsell) Pa._upsell(); return; }
var Ra = Pa._cotDoForm(Oa);
if (!I(Ra, "Nada foi publicado e o Mapa não foi gravado.")) return;
var Sa = Qa.validar ? Qa.validar(Ra) : [];
if (Sa.length) { h("Corrija o Mapa antes de publicar: " + Sa[0], "erro"); return; }
var Ta = Qa.validarPublicacao ? Qa.validarPublicacao(Ra) : [];
if (Ta.length) { h(Ta[0], "erro"); return; }
if (!z(Ra)) { h("Não consegui salvar o Mapa. Nada foi publicado.", "erro"); return; }
K();
var Ua = Ra.fornecedores.map(function (Za) {
var _a = fa(Ra, Za.cid);
var $a = _a && (_a.whatsapp || _a.telefone);
return "<li>" + g(Za.nome) + ($a ? ' <span class="muted" style="font-size:11.5px">(WhatsApp no cadastro)</span>' : ' <span class="muted" style="font-size:11.5px">(avulso — você copia o link)</span>') + "</li>";
}).join("");
var Va =
'<p style="margin:0 0 8px">Cada fornecedor abaixo recebe <b>um link só dele</b>: vê os itens da cotação e digita os próprios preços, frete, prazo e condição.</p>' +
'<ul style="margin:0 0 10px 18px;font-size:13px">' + Ua + "</ul>" +
'<div class="field"><label>Válido por (dias)</label><input id="cto-dias" type="number" min="1" max="30" step="1" value="' + ((Ra.online && Ra.online.validadeDias) || 7) + '" style="width:90px"></div>' +
'<p class="muted" style="font-size:12.5px;margin-top:8px">' + i("cadeado") + ' Os itens ficam travados enquanto a publicação estiver aberta. Para acrescentar ou ajustar itens, use <b>Pedir revisão</b> (o fornecedor revisa no mesmo link); para tirar item, encerre e publique de novo. O fornecedor não vê preço de referência nem os outros fornecedores.</p>';
var Wa = false;
var Xa = function () { UI.fecharModal(); Pa.formCotacao(Ra); };
var Ya = UI.modal("Publicar cotação online", Va, [
{ texto: "Voltar", classe: "ghost", onClick: Xa },
{ texto: i("link") + " Publicar", classe: "primary", onClick: function () {
if (Wa) return;
var Za = document.getElementById("cto-dias");
var _a = parseInt(Za ? Za.value : "7", 10);
if (!isFinite(_a) || _a < 1 || _a > 30) { h("Validade: de 1 a 30 dias.", "erro"); return; }
if (!D(Ra)) return;
Wa = true;
La(Ra).then(function ($a) {
if (!$a) { Wa = false; return; }
var ab = Qa.snapshotPublicacao(Ra, { obraNome: y(Ra), empresa: x() });
return ga("/api/cotacao/publicar", { cotacaoId: Ra.id, validadeDias: _a, snapshot: ab }).then(function (bb) {
Wa = false;
if (bb.s === 403 && bb.j && bb.j.upgrade) { h(ha(bb), "erro"); if (Pa._upsell) Pa._upsell(); return; }
if (bb.s === 409 && bb.j && bb.j.online && bb.j.online.id) { b._readotar(Ra, bb.j.online.id, Pa); return; }
if (bb.s !== 200 || !bb.j || !bb.j.ok || !bb.j.online) { h(ha(bb, "Não consegui publicar."), "erro"); return; }
var cb = bb.j.online, db = Array.isArray(cb.convites) ? cb.convites : [];
if (!D(Ra, B(Ra.id) + " Mandei encerrar no servidor a publicação que acabou de nascer; nada foi gravado aqui.")) {
Ia(cb.id);
return;
}
if (!I(Ra, "Mandei encerrar no servidor a publicação que acabou de nascer; nada foi gravado aqui.")) {
Ia(cb.id);
return;
}
Ra.online = {
id: cb.id, publicadoEm: cb.publicadoEm || j(), expiraEm: cb.expiraEm,
validadeDias: cb.validadeDias || _a, encerradaEm: null, puxadoEm: null,
dono: cb.dono || t(),
convites: db.map(function (kb) { return { cid: kb.cid, nome: kb.nome, respondidoEm: null }; })
};
Ra.status = "enviada";
da(Ra, "online-publicada", db.length + " link(s), " + _a + " dias");
if (!z(Ra)) {
Ra.online = null;
Ia(cb.id);
var eb = _(cb.id) || X(cb.id);
var fb = A(Ra.id);
var gb = !!(fb && fb.online && fb.online.id && fb.online.id !== cb.id);
var hb = gb && M(Ra);
var ib = (hb && s(Ra))
? " Se o fornecedor mandar proposta pelo link antigo, use \"Puxar respostas da rodada encerrada\" para trazê-la."
: "";
h("Publicado no servidor, mas não consegui gravar aqui (armazenamento do navegador cheio?). " + (eb
? "Mandei encerrar a publicação lá; se o servidor não confirmar agora, tento de novo enquanto este app estiver aberto. Libere espaço e publique de novo."
: "E não consegui nem agendar esse encerramento neste navegador: a publicação pode seguir viva no servidor até vencer. Libere espaço e publique de novo.") +
(gb
? (hb
? (" O que está gravado aqui continua sendo a rodada anterior — o Mapa voltou a ela." + ib)
: " ⚠ E não consegui reler o que está gravado (o Mapa na tela pode não ser o que está salvo): feche e abra o Mapa antes de decidir qualquer coisa.")
: ""), "erro");
return;
}
if (Ra.requisicaoId && typeof Store !== "undefined") {
try { var jb = Store.obter(f(), "requisicoes", Ra.requisicaoId); if (jb && jb.status === "aprovada") { jb.status = "cotando"; Store.salvar(f(), "requisicoes", jb); } } catch (kb) {}
}
UI.fecharModal();
K();
b._modalLinks(Ra, db, function () { Pa.formCotacao(Ra); });
h("Cotação publicada — envie os links aos fornecedores.", "ok");
}, function () { Wa = false; });
}, function () { Wa = false; });
} }
]);
ja(Ya, Xa);
};
function Ia(Oa) {
if (!Oa) return false;
Y(Oa, e());
Z(Oa, t());
var Pa = _(Oa) || X(Oa);
if (!Pa) console.warn("[cotonline] não consegui agendar o encerramento de " + Oa + " neste navegador");
try {
ga("/api/cotacao/encerrar", { id: Oa }, true).then(function (Qa) {
if (Qa.s === 200 || Qa.s === 404) { $(Oa); return; }
console.warn("[cotonline] encerrar a publicação órfã " + Oa + " devolveu HTTP " + Qa.s + (Pa ? " — fica na fila" : " — e não há fila: os links podem seguir vivos"));
}, function (Qa) {
console.warn("[cotonline] encerrar a publicação órfã " + Oa + " falhou por rede" + (Pa ? " — fica na fila" : " — e não há fila: os links podem seguir vivos"), Qa && Qa.message);
});
} catch (Qa) {}
return Pa;
}
function Ja(Oa) {
var Pa = [];
var Qa = (Oa && Oa.online && Oa.online.convites) || [];
var Ra = (Oa && Oa.fornecedores) || [];
Qa.forEach(function (Sa) {
if (!Sa || !Sa.cid) return;
var Ta = Date.parse(Sa.respondidoEm);
if (!isFinite(Ta)) return;
var Ua = null;
Ra.forEach(function (Wa) { if (!Ua && Wa && Wa.cid === Sa.cid) Ua = Wa; });
var Va = Ua ? Date.parse(Ua.respondidoEm) : NaN;
if (isFinite(Va) && Va >= Ta) return;
Pa.push({ cid: Sa.cid, nome: Sa.nome || "", semColuna: !Ua });
});
return Pa;
}
function Ka(Oa) {
if (!s(Oa)) return true;
var Pa = Ja(Oa);
if (!Pa.length) return true;
var Qa = [];
Pa.forEach(function (Wa) { if (Wa.semColuna) Qa.push({ cid: Wa.cid, motivo: ra }); });
var Ra = Pa.length - Qa.length;
var Sa = oa(Qa, Oa, true);
if (Ra) Sa += Sa
? (" Daqui não dá para saber por que " + (Ra > 1 ? "as outras não entraram" : "a outra não entrou") + " no Mapa; o caminho é o mesmo botão.")
: (na(Oa) + "use \"Puxar respostas da rodada encerrada\". Daqui não dá para saber por que " +
(Ra > 1 ? "elas não entraram" : "ela não entrou") + " no Mapa — é por ali que dá para tentar de novo.");
var Ta = za(Pa, Oa, (Oa.online && Oa.online.convites) || []);
var Ua = m(Oa.online.encerradaEm, true);
var Va = Pa.length + " proposta(s) de " + Ta + " chegaram na rodada encerrada em " + Ua + " e NÃO estão no Mapa.\n\n";
Va += "CANCELAR: a cotação fica na rodada encerrada. " + Sa + "\n\n";
Va += "PUBLICAR: a rodada nova toma o lugar dela aqui, e essas " + Pa.length + " proposta(s) ficam FORA DO ALCANCE do app — o servidor ainda as guarda por 30 dias, mas esta cotação passa a apontar só para a publicação nova e não sobra botão nenhum para pedi-las.\n\n";
Va += "Publicar a rodada nova agora mesmo assim?";
if (window.confirm(Va)) {
da(Oa, "online-abandonada", Pa.length + " proposta(s) de " + Ta +
" ficaram na rodada encerrada em " + Ua + " (publicação nova por cima)");
return true;
}
h("Nada foi publicado. As " + Pa.length + " proposta(s) de " + Ta + " continuam na rodada encerrada em " + Ua + ". " + Sa, "aviso");
return false;
}
function La(Oa) {
if (!I(Oa, "Nada foi publicado e o Mapa não foi gravado.")) return Promise.resolve(false);
if (!q(Oa) || !Oa.online || !Oa.online.id) return Promise.resolve(Ka(Oa));
if (!D(Oa)) return Promise.resolve(false);
if (!q(Oa) || !Oa.online || !Oa.online.id) return Promise.resolve(Ka(Oa));
var Pa = Oa.online.id;
return ga("/api/cotacao/encerrar", { id: Pa }).then(function (Qa) {
if (!D(Oa)) return false;
if (!J(Oa, Pa)) return false;
if (!I(Oa, (Qa.s === 200 && Qa.j && Qa.j.online)
? "A rodada vencida FOI encerrada no servidor; aqui nada foi gravado e nada foi publicado."
: "Nada foi publicado e o Mapa não foi gravado.")) return false;
if (Qa.s === 404) {
var Ra = (Oa.online && Oa.online.dono) || "";
var Sa = !!Ra && Ra !== t();
Oa.online.encerradaEm = j();
Oa.online.sumiuNoServidor = true;
da(Oa, "online-encerrada", Sa
? ("vencida · encerrada só aqui · o servidor recusou (404) e a publicação é da licença " + Ra)
: "vencida · publicação não existia mais no servidor");
if (Oa.status !== "concluida") Oa.status = "rascunho";
if (!z(Oa)) {
var Ta = M(Oa);
h("Não consegui gravar aqui o encerramento da rodada vencida. Nada foi publicado." + (Ta
? " (O Mapa voltou ao que está gravado; libere espaço no navegador antes de tentar.)"
: " ⚠ E não consegui reler o que está gravado: feche e abra o Mapa antes de decidir qualquer coisa — o que está na tela pode não ser o que está salvo."), "erro");
return false;
}
K();
if (Sa) h("A rodada vencida não foi encerrada no servidor: ela pertence à licença " + Ra + " (o servidor responde a mesma coisa para \"não existe\" e \"não é sua\", então daqui não dá para saber qual dos dois é). Encerrei só aqui. Se ela ainda estiver de pé lá, o fornecedor pode ficar com dois links válidos — encerre com aquela licença.", "aviso");
return true;
}
if (Qa.s !== 200 || !Qa.j || !Qa.j.online) {
h(ha(Qa, "Não consegui encerrar a publicação vencida. Nada foi publicado."), "erro");
return false;
}
var Ua = (Qa.j.online && Array.isArray(Qa.j.online.convites)) ? Qa.j.online.convites : [];
var Va = Ga(Oa, Qa.j.online);
Va = ta(Va, Qa.j.online, "A rodada vencida FOI encerrada no servidor; aqui nada foi gravado e nada foi publicado.");
if (Va.barrado) return false;
var Wa = ka(Va.ignoradas);
L(Oa, Va.cot);
if (!Oa.online) Oa.online = {};
Oa.online.encerradaEm = Qa.j.online.encerradaEm || j();
if (Va.aplicadas) Oa.online.puxadoEm = j();
da(Oa, "online-encerrada", "vencida · " + ya(Va.aplicadas, Va.substituidos, Va.perdas, Wa, Va.mudancas));
if (Oa.status !== "concluida") Oa.status = "rascunho";
if (!z(Oa)) {
var Xa = M(Oa);
h("A publicação vencida foi encerrada no servidor, mas não consegui gravar as respostas aqui. Nada foi publicado — clique em Puxar respostas para trazer o que chegou." + (Xa
? " (O Mapa voltou ao que está gravado; libere espaço no navegador antes de tentar.)"
: " ⚠ E não consegui reler o que está gravado: feche e abra o Mapa antes de decidir qualquer coisa — o que está na tela pode não ser o que está salvo."), "erro");
return false;
}
K();
var Ya = va(Va.mudancas);
if (Va.substituidos > 0) h("Rodada vencida encerrada e respostas trazidas. " + ua(Va.substituidos, Va.perdas) + (Ya ? " " + Ya : ""), "aviso");
else if (Ya) h("Rodada vencida encerrada e respostas trazidas. " + Ya, "aviso");
else if (Va.aplicadas) h("Rodada vencida encerrada — " + Va.aplicadas + " resposta(s) puxada(s) para o Mapa; confira as colunas antes de decidir a compra.", "aviso");
if (Wa.length) {
var Za = za(Wa, Oa, Qa.j.online.convites);
var _a = oa(Wa, Oa, true);
if (!window.confirm(Wa.length + " proposta(s) de " + Za + " não couberam na grade e NÃO entraram no Mapa (" + la(Wa) + ").\n\n" +
"A rodada vencida já foi encerrada no servidor — cancelar aqui não a traz de volta.\n\n" +
"CANCELAR: a cotação fica na rodada encerrada. " + _a + "\n\n" +
"PUBLICAR: a rodada nova toma o lugar dela aqui, e essas " + Wa.length + " proposta(s) ficam FORA DO ALCANCE do app — o servidor ainda as guarda por 30 dias, mas esta cotação passa a apontar só para a publicação nova e não sobra botão nenhum para pedi-las.\n\n" +
"Publicar a rodada nova agora mesmo assim?")) {
h("Nada foi publicado. A rodada vencida já estava encerrada no servidor e o que pôde ser aplicado está no Mapa. As " + Wa.length + " proposta(s) de " + Za + " não entraram: " + la(Wa) + ". " + _a, "aviso");
return false;
}
da(Oa, "online-abandonada", Wa.length + " proposta(s) de " + Za +
" ficaram na rodada vencida, encerrada agora (publicação nova por cima): " + la(Wa));
}
return true;
});
}
b._readotar = function (Oa, Pa, Qa) {
ga("/api/cotacao/estado", { id: Pa }).then(function (Ra) {
if (Ra.s !== 200 || !Ra.j || !Ra.j.online) {
h("Já existe uma publicação desta cotação no servidor e não consegui reconectar. Tente de novo com internet.", "erro");
return;
}
if (!I(Oa, "Nada foi gravado aqui; a publicação continua no servidor.")) return;
if (!D(Oa)) return;
var Sa = Ra.j.online, Ta = Array.isArray(Sa.convites) ? Sa.convites : [];
Oa.online = {
id: Sa.id || Pa, publicadoEm: Sa.publicadoEm || j(), expiraEm: Sa.expiraEm,
validadeDias: Sa.validadeDias || 7, encerradaEm: Sa.encerradaEm || null, puxadoEm: null,
dono: Sa.dono || t(),
convites: Ta.map(function (Va) {
return { cid: Va.cid, nome: Va.nome, respondidoEm: Va.respondidoEm || (Va.resposta && Va.resposta.respondidoEm) || null };
})
};
var Ua = !!Oa.online.encerradaEm;
if (Ua) { if (Oa.status !== "concluida") Oa.status = "rascunho"; }
else Oa.status = "enviada";
da(Oa, "online-readotada", Ua
? ("publicação encontrada no servidor — já encerrada em " + m(Oa.online.encerradaEm, true))
: "publicação encontrada no servidor");
if (!z(Oa)) { h("Encontrei a publicação no servidor, mas não consegui gravar aqui.", "erro"); return; }
UI.fecharModal();
if (typeof App !== "undefined" && App.render) { try { (App.renderFundo || App.render).call(App); } catch (Va) {} }
if (Ua) {
if (Qa && Qa.formCotacao) Qa.formCotacao(Oa);
h("Encontrei a publicação desta cotação no servidor, mas ela já foi encerrada (em " + m(Oa.online.encerradaEm, true) + ") — os links não valem mais. As respostas que chegaram ainda podem ser puxadas por 30 dias.", "aviso");
return;
}
b._modalLinks(Oa, Ta, function () { if (Qa && Qa.formCotacao) Qa.formCotacao(Oa); });
h("Esta cotação já estava publicada — reconectei à publicação do servidor.", "ok");
}, function () {
h("Já existe uma publicação desta cotação no servidor e não consegui reconectar. Tente de novo com internet.", "erro");
});
};
b._modalLinks = function (Oa, Pa, Qa, Ra) {
Ra = Ra || {};
var Sa = d(), Ta = x();
var Ua = n(Oa.online && Oa.online.expiraEm);
var Va = Oa.descricao || Oa.numero || "";
var Wa = [];
var Xa = (Ra.revisao
? '<p style="font-size:13px;margin:0 0 8px"><b>A revisão já está no link de cada fornecedor</b>, mas ninguém é avisado sozinho: mande a mensagem abaixo para cada um.</p>'
: "") +
'<p class="muted" style="font-size:12.5px;margin:0 0 10px">' + i("cadeado") + ' Cada link é de um fornecedor: ele vê só os itens e a própria proposta. Válido até <b>' + Ua + "</b>.</p>";
(Pa || []).forEach(function (_a, $a) {
if (!_a || !_a.token) return;
var ab = Sa + "/cotar?t=" + encodeURIComponent(_a.token);
Wa.push(ab);
var bb = fa(Oa, _a.cid);
var cb = bb ? ea(bb.whatsapp || bb.telefone) : "";
var db = Ra.revisao
? "Olá " + (_a.nome || "") + "! A " + (Ta || "empresa") + " pede a REVISÃO da cotação de " + Va + ". Motivo: " + Ra.revisao +
" Os itens novos ou alterados estão marcados no mesmo link (válido até " + Ua + "): " + ab
: "Olá " + (_a.nome || "") + "! A " + (Ta || "empresa") + " pede sua cotação para " + Va + ". Preencha seus preços neste link (válido até " + Ua + "): " + ab +
" — se puder, anexe também o catálogo da sua empresa (PDF, foto ou link) no mesmo link.";
var eb = cb ? ("https://wa.me/" + cb + "?text=" + encodeURIComponent(db)) : "";
var fb = (typeof QR !== "undefined" && QR.svg) ? QR.svg(ab, { tamanhoPx: 140 }) : "";
Xa += '<div class="card" style="padding:10px 12px;margin-bottom:8px;display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap">' +
(fb ? '<div style="background:#fff;border:1px solid var(--linha,#e2e8f0);border-radius:8px;padding:6px">' + fb + "</div>" : "") +
'<div style="flex:1;min-width:200px"><div style="font-weight:800;font-size:13px;margin-bottom:4px">' + g(_a.nome || ("Fornecedor " + ($a + 1))) + (_a.respondidoEm ? ' <span class="muted" style="font-weight:400;font-size:11.5px">· respondeu ' + m(_a.respondidoEm) + "</span>" : "") + "</div>" +
'<div style="border:1.5px dashed var(--linha,#e2e8f0);border-radius:8px;background:#f8fafc;padding:6px 8px;font-family:ui-monospace,Consolas,monospace;font-size:11px;word-break:break-all">' + g(ab) + "</div>" +
'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
'<button type="button" class="btn sm" data-cto-copiar="' + $a + '">' + i("copiar") + " Copiar</button>" +
(eb ? '<a class="btn sm primary" href="' + eb + '" target="_blank" rel="noopener">' + i("celular") + " WhatsApp</a>" : '<span class="muted" style="font-size:11.5px;align-self:center">avulso: sem WhatsApp no cadastro</span>') +
"</div></div></div>";
});
if (!Wa.length) Xa += '<p class="muted">Nenhum link disponível.</p>';
var Ya = UI.modal(i("link") + (Ra.revisao ? " Revisão pedida — avise os fornecedores " : " Links da cotação ") + g(Oa.numero || ""), Xa, [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); if (Qa) Qa(); } }
]);
if (typeof UI.modalConsulta === "function") UI.modalConsulta();
ja(Ya, Qa);
var Za = Ya || document;
Array.prototype.forEach.call(Za.querySelectorAll("[data-cto-copiar]"), function (_a) {
_a.onclick = function () {
var $a = Wa[+_a.getAttribute("data-cto-copiar")] || "";
try { navigator.clipboard.writeText($a).then(function () { h("Link copiado.", "ok"); }, function () { h("Copie manualmente do quadro.", "erro"); }); }
catch (ab) { h("Copie manualmente do quadro.", "erro"); }
};
});
};
b.pedirDesconto = function (Oa) {
if (!u()) return;
var Pa = c();
if (!Pa || !Pa._cotDoForm) { h("Motor de cotacoes nao carregado.", "erro"); return; }
if (!e()) { h("Ative a licenca para falar com os fornecedores.", "erro"); return; }
if (!v()) { h("Cotacao online e do plano Plus.", "erro"); if (Pa._upsell) Pa._upsell(); return; }
var Qa = Pa._cotDoForm(Oa);
if (!Qa) return;
var Ra = Qa.online || {};
if (!Ra.id) { h("Esta cotação não está publicada.", "erro"); return; }
var Sa = function () { UI.fecharModal(); if (Pa.formCotacao) Pa.formCotacao(Qa); };
ja(UI.modal("Pedir desconto", '<p class="muted">Consultando quem já respondeu…</p>', [
{ texto: "Fechar", classe: "ghost", onClick: Sa }
]), Sa);
ga("/api/cotacao/estado", { id: Ra.id }).then(function (Ta) {
if (!Ta || !Ta.j || !Ta.j.ok || !Ta.j.online) { h(ha(Ta), "erro"); Sa(); return; }
var Ua = Ta.j.online, Va = Ua.convites || [];
var Wa = [], Xa = [], Ya = [];
var Za = [];
Va.forEach(function (eb) {
var fb = eb.nome || eb.cid;
if (!eb.respondidoEm) { Ya.push(fb); return; }
var gb = (eb.negociacao && eb.negociacao.rodada) || 0;
if (gb >= 3) { Xa.push(fb); return; }
var hb = (eb.negociacao && eb.negociacao.pedidoEm) || "";
var ib = !!(hb && String(eb.respondidoEm) >= String(hb));
if (ib) Za.push(fb);
Wa.push({ cid: eb.cid, nome: fb, rodada: gb, respondeuNaRodada: ib, esperando: !!hb && !ib });
});
if (!Wa.length) {
var _a = Ya.length
? "Ninguém respondeu ainda — sem proposta na mesa não há sobre o que pedir desconto."
: "Já foram 3 rodadas com " + Xa.join(", ") + ". Feche com o preço que está na mesa.";
ja(UI.modal("Pedir desconto", '<p style="margin:0">' + g(_a) + "</p>",
[{ texto: "Entendi", classe: "primary", onClick: Sa }]), Sa);
return;
}
var $a = Wa.map(function (eb, fb) {
var gb = eb.respondeuNaRodada ? "" : " checked";
var hb = eb.respondeuNaRodada
? ' <span class="muted" style="font-size:12px">· já respondeu a esta rodada — marcar gasta outra</span>'
: (eb.esperando ? ' <span class="muted" style="font-size:12px">· ainda não respondeu a rodada aberta</span>'
: (eb.rodada ? ' <span class="muted" style="font-size:12px">· ' + eb.rodada + "ª rodada já feita</span>" : ""));
return '<label style="display:flex;gap:8px;align-items:center;margin:4px 0">' +
'<input type="checkbox" class="cto-neg-cid" value="' + g(eb.cid) + '"' + gb + "> " +
"<span>" + g(eb.nome) + hb + "</span></label>";
}).join("");
var ab =
'<p style="margin:0 0 8px">Quem recebe o pedido de desconto — <b>no mesmo link</b> que já tem:</p>' +
$a +
(Za.length
? '<p class="muted" style="font-size:12.5px;margin-top:6px">' + g(Za.join(", "))
+ (Za.length > 1 ? " já responderam" : " já respondeu")
+ ' a esta rodada e está(ão) desmarcado(s). Para só <b>lembrar</b> quem falta, feche esta caixa e use <b>Links</b>: o link continua valendo e não gasta rodada.</p>'
: "") +
(Ya.length ? '<p class="muted" style="font-size:12.5px;margin-top:6px">Fora da lista por ainda não terem respondido: ' + g(Ya.join(", ")) + ".</p>" : "") +
(Xa.length ? '<p class="muted" style="font-size:12.5px;margin-top:6px">Sem rodada disponível (já foram 3): ' + g(Xa.join(", ")) + ".</p>" : "") +
'<div class="field" style="margin-top:10px"><label>Mensagem para o fornecedor</label>' +
'<textarea id="cto-neg-msg" maxlength="300" rows="3" style="width:100%">Fechamos com você para este pedido. Consegue melhorar o preço ou o frete?</textarea></div>' +
'<div class="field"><label>Prazo para responder (dias)</label><input id="cto-neg-dias" type="number" min="1" max="7" step="1" value="3" style="width:90px"></div>' +
'<p class="muted" style="font-size:12.5px;margin-top:8px">O fornecedor responde com <b>preço por item</b>; itens e quantidades não mudam. ' +
"<b>O Mapa é refeito com os preços novos</b> — o vencedor de um item pode trocar. " +
"Se o prazo da rodada passar do prazo da publicação, o link é estendido.</p>";
var bb = false;
var cb = Wa.filter(function (eb) { return eb.esperando; });
var db = UI.modal("Pedir desconto", ab, [
{ texto: "Voltar", classe: "ghost", onClick: Sa } ].concat(cb.length ? [
{ texto: "Encerrar a rodada aberta", classe: "ghost", onClick: function () {
if (bb) return;
var eb = cb.map(function (fb) { return fb.nome; }).join(", ");
if (!window.confirm("Encerrar a rodada de desconto aberta com " + eb + "?\n\n"
+ "O link volta a ser a página normal de cotação, sem o pedido de desconto — e continua valendo.\n\n"
+ "⚠ A rodada já gasta NÃO volta: o teto de 3 por fornecedor continua contando. "
+ "E o prazo da publicação, se foi esticado para caber a rodada, NÃO encolhe.")) return;
if (!D(Qa)) return;
if (!I(Qa, "Nenhuma rodada foi encerrada e nada foi gravado.")) return;
bb = true;
ga("/api/cotacao/negociar", { id: Ra.id, cids: cb.map(function (fb) { return fb.cid; }), cancelar: true }).then(function (fb) {
bb = false;
if (!fb || !fb.j || !fb.j.ok) {
h(ha(fb, "Não consegui encerrar a rodada. Se o servidor da loja ainda não foi atualizado, esta saída só passa a funcionar depois da próxima publicação."), "erro");
Sa();
return;
}
var gb = fb.j.cancelados || [];
((Qa.fornecedores) || []).forEach(function (ib) {
if (!ib || !ib.negociacao) return;
if (cb.filter(function (jb) { return jb.cid === ib.cid; }).length) {
ib.negociacao = { rodada: ib.negociacao.rodada || 0, ultima: !!ib.negociacao.ultima,
pedidoEm: ib.negociacao.pedidoEm || "", cancelada: true, canceladaEm: j() };
}
});
da(Qa, "online-desconto", "rodada encerrada com " + gb.join(", ") + " (a rodada gasta continua contando para o teto)");
var hb = z(Qa);
UI.fecharModal(); K();
if (Pa.formCotacao) Pa.formCotacao(Qa);
h((hb ? "" : "⚠ A rodada FOI encerrada no servidor, mas não consegui gravar isso aqui. ")
+ "Rodada encerrada com " + gb.join(", ") + ". O link deles volta a ser a página normal de cotação.",
hb ? "ok" : "aviso");
}, function () { bb = false; h("Não consegui falar com o servidor.", "erro"); Sa(); });
} }
] : []).concat([
{ texto: "Pedir desconto", classe: "primary", onClick: function () {
if (bb) return;
var eb = [];
var fb = (db || document).querySelectorAll(".cto-neg-cid");
for (var gb = 0; gb < fb.length; gb++) if (fb[gb].checked) eb.push(fb[gb].value);
if (!eb.length) { h("Escolha ao menos um fornecedor.", "erro"); return; }
var hb = document.getElementById("cto-neg-dias");
var ib = parseInt(hb ? hb.value : "3", 10);
if (!isFinite(ib) || ib < 1 || ib > 7) { h("Prazo da rodada: de 1 a 7 dias.", "erro"); return; }
var jb = document.getElementById("cto-neg-msg");
var kb = String((jb && jb.value) || "").slice(0, 300);
if (!D(Qa)) return;
if (!I(Qa, "Nenhuma rodada foi aberta e nada foi gravado.")) return;
bb = true;
ga("/api/cotacao/negociar", { id: Ra.id, cids: eb, mensagem: kb, validadeDias: ib }).then(function (lb) {
bb = false;
if (!lb || !lb.j || !lb.j.ok) {
h(ha(lb), "erro");
if (lb && lb.s === 403 && lb.j && lb.j.upgrade && Pa._upsell) { Pa._upsell(); return; }
Sa();
return;
}
var mb = lb.j.pedidos || [];
var nb = mb.length;
var ob = mb.filter(function (ub) { return ub.ultima; }).length;
var pb = {};
mb.forEach(function (ub) { if (ub && ub.cid) pb[ub.cid] = ub; });
var qb = {};
(((lb.j.online || {}).convites) || []).forEach(function (ub) {
if (ub && ub.cid && ub.negociacao) qb[ub.cid] = ub.negociacao;
});
var rb = 0;
((Qa.fornecedores) || []).forEach(function (ub) {
var vb = (ub && ub.cid) ? pb[ub.cid] : null;
if (!vb) return;
if (!ub.precosAntesNegociacao && ub.precos && typeof ub.precos === "object") {
var wb = false;
for (var xb in ub.precos) {
if (!Object.prototype.hasOwnProperty.call(ub.precos, xb)) continue;
if (Ba(ub.precos[xb]) > 0) { wb = true; break; }
}
if (wb) {
ub.precosAntesNegociacao = JSON.parse(JSON.stringify(ub.precos));
ub.freteAntesNegociacao = Ba(ub.frete);
rb++;
}
}
var yb = qb[ub.cid] || {};
ub.negociacao = {
rodada: vb.rodada, ultima: !!vb.ultima,
pedidoEm: yb.pedidoEm || j(),
validadeEm: yb.validadeEm || ""
};
});
if (Qa.online && lb.j.online && lb.j.online.expiraEm) Qa.online.expiraEm = lb.j.online.expiraEm;
var sb = (lb.j.semRodada || []);
da(Qa, "online-desconto", nb + " fornecedor(es) na rodada "
+ (mb[0] ? mb[0].rodada : "?") + (ob ? " · " + ob + " na última" : "")
+ (rb ? " · base congelada em " + rb + " coluna(s)" : "")
+ (sb.length ? " · fora (teto de rodadas): " + sb.join(", ") : ""));
var tb = z(Qa);
h((tb ? "" : "⚠ A rodada FOI aberta no servidor, mas não consegui gravar isso aqui — o Mapa não vai mostrar a negociação. Libere espaço no navegador. ")
+ "Desconto pedido a " + nb + (nb === 1 ? " fornecedor" : " fornecedores") +
(ob ? " · " + ob + (ob === 1 ? " está na última rodada" : " estão na última rodada") : "") +
(sb.length ? " · fora: " + sb.join(", ") + " (teto de rodadas)" : "") +
". Mande o link de novo para eles verem o pedido.", tb ? "ok" : "aviso");
b._modalLinks(Qa, Va, function () { if (Pa.formCotacao) Pa.formCotacao(Qa); });
}, function () { bb = false; Sa(); });
} }
]));
ja(db, Sa);
}, function () { h("Não consegui falar com o servidor.", "erro"); Sa(); });
};
b.pedirRevisao = function (Oa) {
if (!u()) return;
var Pa = c();
if (!Pa || !Pa._cotDoForm) { h("Motor de cotacoes nao carregado.", "erro"); return; }
if (!e()) { h("Ative a licenca para falar com os fornecedores.", "erro"); return; }
if (!v()) { h("Cotacao online e do plano Plus.", "erro"); if (Pa._upsell) Pa._upsell(); return; }
var Qa = o();
var Ra = Pa._cotDoForm(Oa);
if (!Ra || !Qa) return;
var Sa = Ra.online || {};
if (!Sa.id || !p(Ra)) { h("A revisão só vale com a publicação aberta. Publique de novo.", "erro"); return; }
var Ta = function () { UI.fecharModal(); if (Pa.formCotacao) Pa.formCotacao(Ra); };
var Ua = function (eb) { var fb = Ba(eb); return fb ? String(fb).replace(".", ",") : ""; };
var Va = function (eb, fb, gb) {
return '<tr data-rv-linha="' + (gb ? "novo" : fb) + '">' +
'<td style="color:#64748b">' + (gb ? '<b style="color:#1d4ed8">novo</b>' : (fb + 1)) + "</td>" +
'<td style="width:100%"><input data-rv="desc" maxlength="200" value="' + g(eb.descricao || "") + '" style="width:100%;min-width:220px;box-sizing:border-box" placeholder="descrição do material"></td>' +
'<td><input data-rv="un" maxlength="10" value="' + g(eb.unidade || "") + '" style="width:52px" placeholder="un"></td>' +
'<td><input data-rv="qtd" inputmode="decimal" value="' + g(Ua(eb.quantidade)) + '" style="width:70px" placeholder="qtd"></td>' +
"<td>" + (gb ? '<button type="button" class="btn sm ghost" data-rv-tirar title="Tirar este item novo">×</button>' : "") + "</td></tr>";
};
var Wa = (Ra.itens || []).map(function (eb, fb) { return Va(eb, fb, false); }).join("");
var Xa = (Array.isArray(Sa.convites) ? Sa.convites : []).filter(function (eb) { return eb && eb.cid; });
var Ya = Xa.map(function (eb) {
return '<label style="display:flex;gap:8px;align-items:center;margin:3px 0"><input type="checkbox" class="cto-rv-cid" value="' + g(eb.cid) + '" checked> <span>' +
g(eb.nome || eb.cid) + (eb.respondidoEm ? ' <span class="muted" style="font-size:12px">· já respondeu — os preços dele vêm preenchidos para revisar</span>' : "") +
"</span></label>";
}).join("");
var Za =
'<p style="margin:0 0 8px">Acrescente ou ajuste os itens e diga <b>por quê</b>. O fornecedor revisa <b>no mesmo link</b>: vê a sua justificativa e os itens novos ou alterados marcados.</p>' +
'<div style="overflow:auto;max-height:40vh;border:1px solid var(--linha,#e2e8f0);border-radius:8px"><table class="tbl" style="width:100%;display:table;font-size:12.5px"><thead><tr><th>#</th><th>Descrição</th><th>Un.</th><th>Qtd.</th><th></th></tr></thead>' +
'<tbody id="cto-rv-itens">' + Wa + "</tbody></table></div>" +
'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0 2px"><button type="button" class="btn sm" id="cto-rv-add">+ Acrescentar item</button>' +
'<span class="muted" style="font-size:12px">Tirar item ou mudar a ordem não cabe na revisão — o preço de cada fornecedor está guardado pela posição do item. Para isso, encerre e publique de novo.</span></div>' +
'<div class="field" style="margin-top:10px"><label>Justificativa da revisão (o fornecedor lê)</label>' +
'<textarea id="cto-rv-motivo" maxlength="600" rows="3" style="width:100%" placeholder="Ex.: entraram itens novos no projeto; a especificação de um item foi esclarecida."></textarea></div>' +
'<div class="field"><label>Quem revisa</label>' + Ya + "</div>" +
'<div class="field"><label>Prazo para responder (dias)</label><input id="cto-rv-dias" type="number" min="1" max="30" step="1" value="5" style="width:90px">' +
' <span class="muted" style="font-size:12px">se passar do prazo da publicação, o link é estendido (nunca encurta)</span></div>';
var _a = false;
var $a = UI.modal(i("editar") + " Pedir revisão — " + g(Ra.numero || ""), Za, [
{ texto: "Voltar", classe: "ghost", onClick: Ta },
{ texto: "Enviar revisão", classe: "primary", onClick: function () {
if (_a) return;
var eb = $a || document;
var fb = JSON.parse(JSON.stringify(Ra.itens || []));
var gb = [];
Array.prototype.forEach.call(eb.querySelectorAll("#cto-rv-itens tr[data-rv-linha]"), function (ob, pb) {
var qb = function (xb) { var yb = ob.querySelector('[data-rv="' + xb + '"]'); return yb ? String(yb.value || "").trim() : ""; };
var rb = qb("desc"), sb = qb("un"), tb = Ba(qb("qtd"));
var ub = ob.getAttribute("data-rv-linha") === "novo";
if (ub && !rb && !qb("qtd")) return;
var vb = ub ? fb.length + 1 : pb + 1;
if (!rb) gb.push("Item " + vb + " sem descrição.");
if (!(tb > 0)) gb.push("Item " + vb + " com quantidade inválida.");
if (ub) fb.push({ id: k("cti"), codigo: "", descricao: rb, unidade: sb, quantidade: tb, precoRef: 0 });
else { var wb = fb[pb]; wb.descricao = rb; wb.unidade = sb; wb.quantidade = tb; }
});
var hb = document.getElementById("cto-rv-motivo");
var ib = String((hb && hb.value) || "").trim().slice(0, 600);
if (!ib) gb.push("Escreva a justificativa da revisão — é ela que o fornecedor lê.");
var jb = [];
Array.prototype.forEach.call(eb.querySelectorAll(".cto-rv-cid"), function (ob) { if (ob.checked) jb.push(ob.value); });
if (!jb.length) gb.push("Escolha ao menos um fornecedor.");
var kb = document.getElementById("cto-rv-dias");
var lb = parseInt(kb ? kb.value : "5", 10);
if (!isFinite(lb) || lb < 1 || lb > 30) gb.push("Prazo da revisão: de 1 a 30 dias.");
var mb = JSON.parse(JSON.stringify(Ra)); mb.itens = fb;
(Qa.validarPublicacao ? Qa.validarPublicacao(mb) : []).forEach(function (ob) { if (!/já está publicada/.test(ob)) gb.push(ob); });
if (gb.length) { h(gb[0], "erro"); return; }
if (!D(Ra)) return;
if (!I(Ra, "Nenhuma revisão foi pedida e nada foi gravado.")) return;
var nb = Qa.snapshotPublicacao(mb, { obraNome: y(mb), empresa: x() });
_a = true;
ga("/api/cotacao/revisar", { id: Sa.id, snapshot: nb, motivo: ib, cids: jb, validadeDias: lb }).then(function (ob) {
_a = false;
if (!ob || !ob.j || !ob.j.ok) {
if (ob && ob.s === 404 && ob.j && /Rota inexistente/.test(ob.j.erro || "")) h("O servidor da loja ainda não tem a revisão. Nada foi mudado: tente depois da próxima atualização.", "erro");
else h(ha(ob), "erro");
if (ob && ob.s === 403 && ob.j && ob.j.upgrade && Pa._upsell) { Pa._upsell(); return; }
return;
}
var pb = ob.j.revisao || {};
Ra.itens = fb;
Ra.online = Ra.online || {};
Ra.online.revisoes = (Array.isArray(Ra.online.revisoes) ? Ra.online.revisoes : []).concat([{
n: pb.n, em: pb.em, motivo: ib, novos: pb.novos || 0, alterados: pb.alterados || 0, cids: pb.cids || jb }]);
(Ra.online.convites || []).forEach(function (sb) { if (sb && (pb.cids || jb).indexOf(sb.cid) >= 0) sb.revisaoPedidaEm = pb.em; });
if (ob.j.online && ob.j.online.expiraEm) Ra.online.expiraEm = ob.j.online.expiraEm;
da(Ra, "online-revisao", "revisão " + pb.n + " pedida a " + (pb.cids || jb).length + " fornecedor(es): " +
(pb.novos || 0) + " item(ns) novo(s), " + (pb.alterados || 0) + " alterado(s) — " + ib);
var qb = z(Ra);
h((qb ? "" : "⚠ A revisão FOI pedida no servidor, mas não consegui gravar isso aqui — o Mapa não mostra os itens novos. Libere espaço no navegador. ")
+ "Revisão " + pb.n + " pedida: " + (pb.novos || 0) + " item(ns) novo(s), " + (pb.alterados || 0) + " alterado(s). Avise os fornecedores pelo link.", qb ? "ok" : "aviso");
var rb = ((ob.j.online || {}).convites || []).filter(function (sb) { return sb && (pb.cids || jb).indexOf(sb.cid) >= 0; });
b._modalLinks(Ra, rb, function () { if (Pa.formCotacao) Pa.formCotacao(Ra); }, { revisao: ib });
}, function () { _a = false; h("Não consegui falar com o servidor. Nada foi mudado.", "erro"); });
} }
]);
ja($a, Ta);
var ab = $a || document;
var bb = ab.querySelector("#cto-rv-itens");
var cb = function () {
Array.prototype.forEach.call(ab.querySelectorAll("[data-rv-tirar]"), function (eb) {
eb.onclick = function () { var fb = eb.closest ? eb.closest("tr") : eb.parentNode.parentNode; if (fb && fb.parentNode) fb.parentNode.removeChild(fb); };
});
};
var db = ab.querySelector("#cto-rv-add");
if (db && bb) db.onclick = function () {
bb.insertAdjacentHTML("beforeend", Va({}, 0, true));
cb();
var eb = bb.querySelectorAll('tr[data-rv-linha="novo"] [data-rv="desc"]');
if (eb.length) eb[eb.length - 1].focus();
};
};
b.links = function (Oa) {
if (!u()) return;
var Pa = c(), Qa = o();
if (!Oa || !Oa.online || !Oa.online.id) { h("Esta cotação não está publicada.", "erro"); return; }
var Ra = (Pa && Pa._cotDoForm) ? Pa._cotDoForm(Oa) : Oa;
var Sa = (Qa && Qa.validar) ? Qa.validar(Ra) : [];
var Ta = p(Ra) || q(Ra);
var Ua = [], Va = [];
Sa.forEach(function (Ya) {
if (Ta && (/^Item \d+ /.test(Ya) || /^Inclua ao menos 1 item/.test(Ya))) Ua.push(Ya);
else Va.push(Ya);
});
if (Va.length) { h("Salve o Mapa antes de ver os links: " + Va[0], "erro"); return; }
if (!D(Ra)) return;
var Wa = (Ra.online && Ra.online.id) || Oa.online.id;
var Xa = E(Ra.id);
if (Xa === null) H();
else if (Xa.length) {
h("Abrindo os links sem gravar o Mapa: esta cotação já gerou " + Xa.length + " pedido(s) de compra (" +
F(Xa) + "), e regravar o mapa por cima do documento que originou esses pedidos faria o que está em Compras divergir dele. Os links abrem normalmente; o que você digitou agora não foi gravado.", "aviso");
b._abrirLinks(Ra, Wa, Pa);
return;
}
if (Ua.length) {
h("Abrindo os links sem gravar o Mapa: " + Ua[0] + " Esse campo está travado pela publicação — encerre a publicação para corrigir este item.", "aviso");
b._abrirLinks(Ra, Wa, Pa);
return;
}
if (!z(Ra)) { h("Não consegui salvar o Mapa. Os links não foram abertos.", "erro"); return; }
K();
b._abrirLinks(Ra, Wa, Pa);
};
b._abrirLinks = function (Oa, Pa, Qa) {
ga("/api/cotacao/estado", { id: Pa }).then(function (Ra) {
if (Ra.s !== 200 || !Ra.j || !Ra.j.online) { h(ha(Ra, "Não consegui buscar os links."), "erro"); return; }
b._modalLinks(Oa, Ra.j.online.convites || [], function () { if (Qa && Qa.formCotacao) Qa.formCotacao(Oa); });
}, function () {});
};
b.puxar = function (Oa) {
if (!u()) return;
var Pa = c(), Qa = o();
if (!Pa || !Pa._cotDoForm || !Qa) { h("Motor de cotações não carregado.", "erro"); return; }
if (!Oa || !Oa.online || !Oa.online.id) { h("Esta cotação não está publicada.", "erro"); return; }
var Ra = Pa._cotDoForm(Oa);
if (!D(Ra)) return;
if (!I(Ra, "Nenhuma resposta foi puxada e nada foi gravado.")) return;
var Sa = (Ra.online && Ra.online.id) || null;
if (!Sa) { h("Esta cotação não está publicada.", "erro"); return; }
ga("/api/cotacao/estado", { id: Sa }).then(function (Ta) {
if (Ta.s === 404) {
if (!D(Ra)) return;
if (!J(Ra, Sa)) return;
if (!I(Ra, "Nada foi gravado aqui.")) return;
if (Ra.online && Ra.online.encerradaEm && !Ra.online.sumiuNoServidor) {
Ra.online.sumiuNoServidor = true;
da(Ra, "online-encerrada", "resgate recusado: publicação não existia mais no servidor (ou é de outra licença)");
if (!z(Ra)) {
h("O servidor não tem mais as respostas desta rodada encerrada — ou ela pertence a outra licença (ele responde a mesma coisa nos dois casos). Não consegui gravar isso aqui: o botão de puxar continua na tela e vai devolver o mesmo erro. Libere espaço no navegador e tente de novo.", "erro");
return;
}
UI.fecharModal();
K();
Pa.formCotacao(Ra);
h("O servidor não tem mais as respostas desta rodada encerrada — ou ela pertence a outra licença (ele responde a mesma coisa nos dois casos). Tirei o botão de puxar: por ele não vem mais nada. Para receber proposta de novo é preciso publicar uma rodada nova.", "aviso");
return;
}
}
if (Ta.s !== 200 || !Ta.j || !Ta.j.online) { h(ha(Ta, "Não consegui consultar as respostas."), "erro"); return; }
if (!D(Ra)) return;
if (!J(Ra, Sa)) return;
if (!I(Ra, "Nenhuma resposta foi puxada e nada foi gravado.")) return;
var Ua = (Ta.j.online && Array.isArray(Ta.j.online.convites)) ? Ta.j.online.convites : [];
var Va = Ga(Ra, Ta.j.online);
Va = ta(Va, Ta.j.online, "Nenhuma resposta foi puxada e nada foi gravado.");
if (Va.barrado) return;
var Wa = Va.cot;
var Xa = ka(Va.ignoradas);
var Ya = !!Ta.j.online.encerradaEm;
var Za = !!(Ra.online && Ra.online.encerradaEm);
if (!Va.aplicadas && !Ya) {
if (Xa.length) { h(pa(Xa, Wa, Ua) + " Nada foi gravado.", "aviso"); return; }
h("Nenhuma resposta nova.", "ok"); return;
}
if (Va.aplicadas && Wa.online) Wa.online.puxadoEm = j();
if (Va.aplicadas || Xa.length) {
da(Wa, "online-puxada", ya(Va.aplicadas, Va.substituidos, Va.perdas, Xa, Va.mudancas));
}
if (Ya) {
if (!Wa.online) Wa.online = {};
Wa.online.encerradaEm = Ta.j.online.encerradaEm;
if (Wa.status !== "concluida") Wa.status = "rascunho";
if (!Za) da(Wa, "online-encerrada", "encerrada no servidor (outro aparelho)");
}
if (!z(Wa)) { h("Não consegui gravar as respostas.", "erro"); return; }
UI.fecharModal();
K();
Pa.formCotacao(Wa);
var _a = "";
var $a = va(Va.mudancas);
if ($a) _a += " " + $a;
if (Va.substituidos > 0) _a += " " + ua(Va.substituidos, Va.perdas);
if (Xa.length) _a += " " + pa(Xa, Wa, Ua);
if (Ya && Za) h("Respostas da rodada encerrada puxadas." + (_a || " Nada mais mudou aqui."), _a ? "aviso" : "ok");
else if (Ya) h("Esta publicação já foi encerrada (em outro aparelho). Respostas puxadas e itens liberados." + _a, "aviso");
else if (Va.substituidos > 0) h(Va.aplicadas + " resposta(s) puxada(s) — " + ua(Va.substituidos, Va.perdas) + ($a ? " " + $a : "") + (Xa.length ? " " + pa(Xa, Wa, Ua) : ""), "aviso");
else if ($a) h(Va.aplicadas + " resposta(s) puxada(s). " + $a + (Xa.length ? " " + pa(Xa, Wa, Ua) : ""), "aviso");
else if (Xa.length) h(Va.aplicadas + " resposta(s) puxada(s). " + pa(Xa, Wa, Ua), "aviso");
else h(Va.aplicadas + " resposta(s) puxada(s).", "ok");
wa(Va.mudancas, function () { if (Pa && Pa.formCotacao) Pa.formCotacao(Wa); });
}, function () {});
};
b.encerrar = function (Oa) {
if (!u()) return;
var Pa = c(), Qa = o();
if (!Pa || !Pa._cotDoForm || !Qa) { h("Motor de cotações não carregado.", "erro"); return; }
if (!Oa || !Oa.online || !Oa.online.id) { h("Esta cotação não está publicada.", "erro"); return; }
if (!window.confirm("Encerrar a cotação online? Os links param de funcionar. As respostas já enviadas são puxadas agora.")) return;
var Ra = Pa._cotDoForm(Oa);
if (!D(Ra)) return;
if (!I(Ra, "Nada foi encerrado e nada foi gravado.")) return;
var Sa = (Ra.online && Ra.online.id) || null;
if (!Sa) { h("Esta cotação não está publicada.", "erro"); return; }
var Ta = (Ra.online && Ra.online.dono) || (Oa.online && Oa.online.dono) || "";
var Ua = (Ra.online && Ra.online.expiraEm) || (Oa.online && Oa.online.expiraEm) || "";
ga("/api/cotacao/encerrar", { id: Sa }).then(function (Va) {
var Wa = Va.s === 404;
var Xa = Va.s === 200 && !!(Va.j && Va.j.online);
var Ya = B(Ra.id) + (Xa
? " Os links foram encerrados no servidor; feche e abra o Mapa de novo."
: (Wa
? " O servidor não tem mais essa publicação (ou ela é de outra licença): daqui não dá para saber se os links ainda valem. Feche e abra o Mapa de novo."
: " NÃO consegui encerrar os links no servidor (HTTP " + Va.s + "): eles podem seguir válidos. Feche e abra o Mapa de novo."));
if (!D(Ra, Ya)) return;
if (!J(Ra, Sa)) return;
var Za = Wa && !!Ta && Ta !== t();
if (!Wa && (Va.s !== 200 || !Va.j || !Va.j.online)) { h(ha(Va, "Não consegui encerrar no servidor. A cotação continua aberta."), "erro"); return; }
if (!I(Ra, Xa
? "Os links FORAM encerrados no servidor; aqui nada foi gravado."
: "Nada foi gravado aqui.")) return;
var _a = Ra, $a = 0, ab = 0, bb = [], cb = [], db = [], eb = [];
if (!Wa && Ra.status !== "concluida") {
db = (Va.j.online && Array.isArray(Va.j.online.convites)) ? Va.j.online.convites : [];
var fb = Ga(Ra, Va.j.online);
fb = ta(fb, Va.j.online, Xa
? "Os links FORAM encerrados no servidor; aqui nada foi gravado."
: "Nada foi gravado aqui.");
if (fb.barrado) return;
_a = fb.cot; $a = fb.aplicadas; ab = fb.substituidos; bb = fb.perdas;
cb = ka(fb.ignoradas);
eb = fb.mudancas || [];
}
if (!_a.online) _a.online = {};
_a.online.encerradaEm = (!Wa && Va.j.online.encerradaEm) || j();
if (Wa) _a.online.sumiuNoServidor = true;
if ($a) _a.online.puxadoEm = j();
if (_a.status !== "concluida") _a.status = "rascunho";
var gb = Za
? ("encerrada só aqui · a publicação é da licença " + Ta)
: (ya($a, ab, bb, cb, eb) + (Wa ? " · publicação não existia mais no servidor" : ""));
da(_a, "online-encerrada", gb);
if (!z(_a)) { h("Encerrada no servidor, mas não consegui gravar aqui.", "erro"); return; }
UI.fecharModal();
K();
Pa.formCotacao(_a);
var hb = "";
var ib = va(eb);
if (ib) hb += " " + ib;
if (ab > 0) hb += " " + ua(ab, bb);
if (cb.length) hb += " " + pa(cb, _a, db);
if (Za) {
var jb = Date.parse(Ua), kb = n(Ua);
var lb = (kb === "—")
? " até a publicação vencer"
: ((isFinite(jb) && jb < Date.now())
? " — a validade registrada aqui (" + kb + ") já passou, mas o servidor guarda a publicação por mais 30 dias"
: " até " + kb);
h("A publicação pertence à licença " + Ta + ", e o servidor não deixa outra licença encerrá-la. Encerrei só aqui; daqui não dá para saber se os links ainda estão de pé — eles podem seguir válidos" + lb + ". Encerre com aquela licença.", "aviso");
}
else if (hb) h("Cotação online encerrada — " + $a + " resposta(s) puxada(s)." + hb, "aviso");
else h("Cotação online encerrada" + ($a ? " — " + $a + " resposta(s) puxada(s)." : "."), "ok");
wa(eb, function () { if (Pa && Pa.formCotacao) Pa.formCotacao(_a); });
}, function () { });
};
b.encerrarSilencioso = function (Oa) {
if (!Oa || !Oa.online || Oa.online.encerradaEm) return;
Oa.online.encerradaEm = j();
var Pa = Ja(Oa);
da(Oa, "online-encerrada", "encerrada sem consultar o servidor (cotação concluída ou excluída) · " + (Pa.length
? Pa.length + " proposta(s) de " + za(Pa, Oa, (Oa.online && Oa.online.convites) || []) + " ficaram fora do Mapa"
: "nenhuma proposta registrada aqui ficou fora do Mapa"));
var Qa = Oa.online.id;
if (!Qa) { console.warn("[cotonline] cotação marcada como publicada sem id — nada a encerrar no servidor"); return; }
var Ra = Oa.online.dono || "";
Y(Qa, e());
Z(Qa, Ra);
var Sa = _(Qa);
var Ta = !Sa && X(Qa);
var Ua = n(Oa.online.expiraEm);
var Va = " Enquanto este app ficar aberto eu tento de novo; se você fechar antes de a internet voltar, os links deste fornecedor podem seguir válidos" + (Ua === "—" ? " até a publicação vencer" : " até " + Ua) + ". Libere espaço no navegador (ou saia da janela anônima) e mantenha o app aberto até a conexão voltar.";
var Wa = " Tento de novo quando você abrir o Mapa de qualquer cotação (não há retentativa sozinha, e a internet não é o problema aqui). Se fechar o app antes disso, os links deste fornecedor podem seguir válidos" + (Ua === "—" ? " até a publicação vencer" : " até " + Ua) + " — avise o suporte da RA com o número desta cotação.";
if (typeof navigator !== "undefined" && navigator && navigator.onLine === false) {
if (Sa) h("Sem rede agora: os links desta cotação serão encerrados no servidor quando a conexão voltar.", "aviso");
else if (Ta) h("Sem rede agora, e não consegui deixar isso agendado neste navegador (armazenamento cheio ou janela anônima)." + Va, "erro");
else h("Sem rede agora, e não consegui deixar isso agendado neste navegador nem tentar de novo sozinho. Os links deste fornecedor podem seguir válidos" + (Ua === "—" ? " até a publicação vencer" : " até " + Ua) + " — avise o suporte da RA com o número desta cotação.", "erro");
return;
}
try {
ga("/api/cotacao/encerrar", { id: Qa }, true).then(function (Xa) {
if (Xa.s === 200) { $(Qa); return; }
if (Xa.s === 404) {
ca(Oa);
$(Qa);
if (Ra && Ra !== t()) aa(Ra, ba(Oa));
return;
}
if (!Sa && !Ta) { h("Não consegui encerrar os links desta cotação no servidor (HTTP " + Xa.s + ") e não consegui deixar isso agendado neste navegador. Os links deste fornecedor podem seguir válidos" + (Ua === "—" ? " até a publicação vencer" : " até " + Ua) + " — avise o suporte da RA com o número desta cotação.", "erro"); return; }
if (Ta) { h("Não consegui encerrar os links desta cotação no servidor (HTTP " + Xa.s + ") e não consegui deixar isso agendado neste navegador (armazenamento cheio ou janela anônima)." + Wa, "erro"); return; }
console.warn("[cotonline] encerrar HTTP " + Xa.s + " — fica na fila");
}, function (Xa) {
if (!Sa && !Ta) { h("Não consegui encerrar os links desta cotação no servidor e não consegui deixar isso agendado neste navegador. Os links deste fornecedor podem seguir válidos" + (Ua === "—" ? " até a publicação vencer" : " até " + Ua) + " — avise o suporte da RA com o número desta cotação.", "erro"); return; }
if (Ta) { h("Não consegui encerrar os links desta cotação no servidor agora, e não consegui deixar isso agendado neste navegador (armazenamento cheio ou janela anônima)." + Va, "erro"); return; }
console.warn("[cotonline] encerrar sem rede (fica na fila):", Xa && Xa.message);
});
} catch (Xa) { console.warn("[cotonline] encerrar:", Xa && Xa.message); }
};
function Ma(Oa, Pa, Qa) {
if (Pa.s === 200) { $(Oa.id); return; }
if (Pa.s === 404) {
$(Oa.id);
if (Oa.dono && Oa.dono !== t()) aa(Oa.dono);
return;
}
if (Pa.s === 401 || Pa.s === 403) {
var Ra = e();
if (Qa && Ra && Ra !== Oa.chave) {
try { ga("/api/cotacao/encerrar", { id: Oa.id }, true, Ra).then(function (Sa) { Ma(Oa, Sa, false); }, function () {}); } catch (Sa) {}
return;
}
if (!Q) {
Q = true;
h("Não consegui encerrar no servidor os links de cotação que ficaram pendentes: o servidor recusou a licença desta máquina. Daqui não dá para saber qual dos dois motivos é — a licença que publicou não está mais ativa, ou a publicação pertence a outra licença. Reative aquela licença (ou encerre com ela) ou espere a publicação vencer (até 30 dias).", "aviso");
}
return;
}
console.warn("[cotonline] encerrar pendente HTTP " + Pa.s);
}
b.retomarPendentes = function () {
var Oa = T();
V.forEach(function (Pa) {
if (!Pa || !Pa.id) return;
var Qa = false;
Oa.forEach(function (Ra) { if (Ra && Ra.id === Pa.id) Qa = true; });
if (!Qa) Oa.push(Pa);
});
if (!Oa.length) return 0;
if (typeof navigator !== "undefined" && navigator && navigator.onLine === false) return Oa.length;
Oa.forEach(function (Pa) {
if (!Pa || !Pa.id) return;
try {
ga("/api/cotacao/encerrar", { id: Pa.id }, true, Pa.chave).then(function (Qa) { Ma(Pa, Qa, true); }, function () { });
} catch (Qa) {}
});
return Oa.length;
};
b._aplicarEstado = Ga;
b._foneIntl = ea;
b._vencida = q;
b._pendentes = T;
a.CotOnlineUI = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
if (typeof window !== "undefined" && window && window.addEventListener) {
window.addEventListener("online", function () { try { b.retomarPendentes(); } catch (Oa) {} });
}
if (typeof window !== "undefined" && typeof setTimeout === "function") {
var Na = setTimeout(function () { try { b.retomarPendentes(); } catch (Oa) {} }, 4000);
if (Na && typeof Na.unref === "function") Na.unref();
}
})(typeof window !== "undefined" ? window : this);
