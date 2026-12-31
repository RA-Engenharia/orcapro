/*RA:95838000d773ee0b3d47895259c06181:fb253abe121dc410648a22752921d8ac*/
(function (a) {
"use strict";
function b(I) { return Array.isArray(I) ? I : []; }
function c(I) { return String(I == null ? "" : I).replace(/[&<>"]/g, function (J) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[J]; }); }
function d(I) { var J = Number(I); return isFinite(J) ? J.toFixed(2).replace(".", ",") : "—"; }
function e(I) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(I); } catch (J) {} }
var f = "raerp:bim:incendio-dados:";
var g = ["civil", "hidraulica", "eletrica"], h = ["civil"];
var i = "Incêndio e acessibilidade fazem parte do NativBIM (Arquitetura, Hidráulica ou Elétrica): a disciplina não está liberada nesta conta.";
function j(I) { try { var J = a.BimDisciplinas; if (!J || typeof J.trancada !== "function") return true; return I.some(function (K) { return !J.trancada(K); }); } catch (K) { return true; } }
function k(I, J) { if (j(J)) return false; e(i); s(I, "<p>" + c(i) + "</p>"); return true; }
function l() { var I = a.BIM, J = a.BimEdit; if (!I || !I.editarOps || !J) return null; try { return J.aplicar(I.editarOps()); } catch (K) { return null; } }
function m() { var I = a.BIM; try { return I && I.editarOps ? I.editarOps() : null; } catch (J) { return null; } }
function n() { var I = a.BIM; return I && I.familiaAvaliar ? function (J, K, L) { return I.familiaAvaliar(J, K, L); } : null; }
function o(I, J) { var K = a.BIM; if (!j(J || g)) { e(i); return false; } if (!K || !K.editarLote) { e("O editor 3D não está aberto."); return false; } return !!K.editarLote(I); }
function p() { try { var I = a.Gestao; return I && I._bimSel ? String(I._bimSel) : "geral"; } catch (J) { return "geral"; } }
function q() { try { var I = a.localStorage && a.localStorage.getItem(f + p()); return I ? JSON.parse(I) || {} : {}; } catch (J) { return {}; } }
function r(I) { try { if (a.localStorage) a.localStorage.setItem(f + p(), JSON.stringify(I || {})); } catch (J) {} }
function s(I, J) {
if (typeof document === "undefined") return null;
var K = a.JanelasFlut; if (K && K.abrir) { var L = K.abrir({ tipo: "inc", id: "inc-modal", titulo: I, html: J, attrCorpo: "data-inc-caixa", attrFechar: "data-inc-fechar", largura: 600 }); if (L) return L; }
var M = document.getElementById("inc-modal"); if (M && M.parentNode) M.parentNode.removeChild(M);
var N = document.createElement("div"); N.id = "inc-modal";
N.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
N.innerHTML = '<div role="dialog" aria-label="' + c(I) + '" data-inc-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(I) + '</strong><button type="button" data-inc-fechar class="btn sm">Fechar</button></div>' + J + '</div>';
N.addEventListener("click", function (O) { if (O.target === N || (O.target && O.target.hasAttribute && O.target.hasAttribute("data-inc-fechar"))) { if (N.parentNode) N.parentNode.removeChild(N); } });
document.body.appendChild(N);
return N;
}
function t(I, J) {
J = b(J); if (!J.length) return "";
return '<h4 style="margin:10px 0 4px">' + c(I) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + J.map(function (K) { return "<li>" + c(K) + "</li>"; }).join("") + "</ul>";
}
var u = { A: "#1e7a3c", N: "#1e5a7a", C: "#2d6a9c", X: "#8a1c1c" };
function v(I) { var J = String(I || "X").charAt(0), K = a.IncRegras; return '<span title="' + c(K ? K.rotuloNivel(J) : J) + '" style="display:inline-block;min-width:18px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + (u[J] || "#555") + ';font-weight:700">' + c(J) + "</span>"; }
function w() {
var I = a.IncRegras; if (!I) return "";
return '<p style="margin:4px 0 6px;font-size:12px">' + ["A", "N", "C", "X"].map(function (J) { return v(J) + " " + c(I.NIVEIS[J]); }).join(" &nbsp; ") + "</p>" +
'<p data-inc-aviso-norma style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px">Em MG vale a <b>IT do CBMMG</b> (Decreto 47.998/2020): IT 01 v10.5, IT 08, IT 09, IT 13, IT 15, IT 16 — PDFs oficiais. A NBR 9077 da biblioteca (1993/2001) está cancelada e <b>não é usada</b>. NBR 10898: a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir; os valores de lux e autonomia são da 2023 em cópia <b>não licenciada</b> e saem como "conferir".</p>';
}
function x(I) {
if (!I) return "";
return '<p style="margin:4px 0 8px;font-size:12px"><b>Edificação:</b> ' + c(I.divisao || "divisão NÃO informada") + (I.descricao ? " — " + c(I.descricao) : "") + " · altura " + d(I.altura) + " m · área " + d(I.area) + " m² · população " + (I.populacao != null ? Math.ceil(I.populacao - 1e-9) : "?") +
(I.isentaA1 ? " · <b>isenta</b> das medidas (IT 01 A.4.1): sem nível de risco nem PSCIP" : " · carga " + (I.qfi != null ? I.qfi + " MJ/m² (risco " + c(I.risco.rotulo.toLowerCase()) + ")" : "?") + " · nível " + c(I.nivel.nivel) + " · " + c(I.pscip.tipo)) + ' &nbsp; <button type="button" class="btn ghost sm" data-inc-abrir-dados>Dados da edificação</button></p>';
}
function y(I) { if (!I) return; I.addEventListener("click", function (J) { var K = J.target; if (K && K.hasAttribute && K.hasAttribute("data-inc-abrir-dados")) G(); }); }
function z() {
if (k("Lançar extintores, placas e luminárias", g)) return;
var I = l(), J = a.IncAuto; if (!I || !J) { e("O editor 3D não está aberto."); return; }
var K = J.gerar({ estado: I, avaliarFam: n(), dados: q() });
if (!K.ok) { s("Extintores, placas e luminárias", "<p>" + c(K.motivo) + "</p>"); e(K.motivo); return; }
var L = K.lote ? o(K.lote, g) : false, M = K.resumo;
var N = null;
if (!K.lote && a.IncAuditor) { try { var O = a.IncAuditor.auditar({ estado: I, avaliarFam: n(), dados: q() }); if (O.resumo.erros + O.resumo.avisos > 0) N = O.resumo; } catch (S) { N = null; } }
var P = { extintor: "Extintor", placa: "Placa", luminaria: "Luminária de emergência" };
var Q = K.itens.map(function (S) { return "<tr><td>" + c(S.id) + "</td><td>" + c(S.ambienteNome) + "</td><td>" + c(P[S.tipo] || S.tipo) + " · " + c(S.tipoId) + " · " + d(S.altura) + " m</td><td style=\"font-size:12px\">" + b(S.regras).map(c).join("<br>") + "</td></tr>"; }).join("");
var R = w() + x(K.classe) + "<p><b>" + M.extintores + "</b> extintor(es), <b>" + M.placas + "</b> placa(s) e <b>" + M.luminarias + "</b> luminária(s) de emergência" +
(L ? " — aplicado num lote (Ctrl+Z desfaz)." : (K.lote ? " — <b>não aplicado</b>." : ": " + (N ? "nada a lançar automaticamente, mas o auditor ainda aponta <b>" + N.erros + "</b> erro(s) e <b>" + N.avisos + "</b> aviso(s) — rode <b>Auditar incêndio</b>." : "nada a lançar (o que existe já atende)."))) + "</p>" +
(Q ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>O quê</th><th>Regras aplicadas</th></tr></thead><tbody>' + Q + "</tbody></table>" : "") +
'<p style="font-size:12px;margin-top:8px">Orçamento: ' + v("A") + " extintor de água/PQS BC/CO2 e luminária pela composição SINAPI 06/2026 do tipo; " + v("C") + " extintor de pó ABC e placas pelo <b>maior preço público lido</b>, marcado PROVISÓRIO (cotar com o fornecedor) — a SINAPI não tem composição deles.</p>" +
t("Pendências", K.pendencias.map(function (S) { return S.texto; })) + t("Avisos", K.avisos);
y(s("Extintores, placas e luminárias", R));
e("Incêndio: " + M.extintores + " extintor(es), " + M.placas + " placa(s), " + M.luminarias + " luminária(s).");
return K;
}
function A() {
var I = "Alarme de incêndio"; if (k(I, g)) return;
var J = l(), K = a.IncAlarme; if (!J || !K) { e("O editor 3D não está aberto."); return; }
var L = K.gerar({ estado: J, avaliarFam: n(), dados: q() }); if (!L.ok) { s(I, "<p>" + c(L.motivo) + "</p>"); e(L.motivo); return; }
var M = L.lote ? o(L.lote, g) : false, N = L.resumo, O = M ? l() : J, P = K.conferir({ estado: O || J, avaliarFam: n(), dados: q() }).filter(function (S) { return S.gravidade !== "pendente"; });
var Q = { acionador: "Acionador manual", avisador: "Avisador audiovisual", central: "Central de alarme" };
var R = L.itens.map(function (S) { return "<tr><td>" + c(Q[S.tipo] || S.tipo) + "</td><td>" + c(S.ambienteNome) + "</td><td>" + d(S.altura) + " m</td><td style=\"font-size:12px\">" + c(S.regras.join("; ")) + "</td></tr>"; }).join("");
s(I, "<p><b>" + N.acionadores + "</b> acionador(es), <b>" + N.avisadores + "</b> avisador(es) e <b>" + N.centrais + "</b> central" + (M ? ": lançados. Ctrl+Z desfaz tudo de uma vez.</p>" : (L.lote ? ": <b>não aplicados</b>.</p>" : ": nada a lançar.</p>")) +
(R ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>Altura</th><th>Por quê</th></tr></thead><tbody>' + R + "</tbody></table>" : "") +
t("A corrigir", P.map(function (S) { return S.texto + " (" + S.fonte + ")"; })) + t("Avisos", L.avisos) + t("Pendências", L.pendencias.map(function (S) { return S.texto; })));
e("Alarme: " + N.acionadores + " acionador(es), " + N.avisadores + " avisador(es), " + N.centrais + " central.");
return L;
}
function B(I, J, K, L, M) {
var N = a.ProblemaCard, O = J.problemas;
var P = O.filter(function (V) { return V.gravidade === "erro"; }), Q = O.filter(function (V) { return V.gravidade !== "erro" && V.peso !== "info" && V.peso !== "pendente"; }), R = O.filter(function (V) { return V.peso === "info" || V.peso === "pendente"; });
function S(V, W, X, Y) {
if (!V.length) return "";
var Z = { acoes: function (_) { return _ && (b(_.ops).length || _.dados) ? (_.texto || true) : false; }, titulo: W, gravidade: X, prefixoIndice: Y };
Z.depois = function (_) { return '<p style="font-size:11px;margin:2px 0 0">' + v(_.nivel) + " " + c(_.nivelRotulo) + " · <code>" + c(_.codigo) + "</code></p>"; };
return N ? N.lista(V, Z) : t(W, V.map(function (_) { return _.titulo; }));
}
var T = w() + x(J.classe) + (P.length || Q.length ? "" : "<p><b>Nenhum erro nem aviso</b> no modelo.</p>") +
S(P, "Erros (" + P.length + ")", "erro", "e") + S(Q, "Avisos (" + Q.length + ")", "aviso", "a") + S(R, "Informações e pendências (" + R.length + ")", "aviso", "i");
var U = s(I, T);
y(U);
if (U && N) N.ligar(U, {
corrigir: function (V, W) {
var X = String(W).charAt(0), Y = X === "a" ? Q : X === "i" ? R : P, Z = Y[+String(W).slice(1)], _ = Z && b(Z.solucoes).filter(function ($) { return $.id === V; })[0];
if (!_ || (!b(_.ops).length && !_.dados)) return;
if (_.dados) { if (!j(K || g)) { e(i); return; } r(a.IncAuto.aplicarDados(q(), _)); e("Corrigido: " + _.texto + " (desfaz em Dados da edificação)."); L(); return; }
if (o({ op: "lote", id: M + "-corr-" + Date.now().toString(36), origem: M, pedido: "Corrigir: " + _.texto, ops: _.ops }, K)) { e("Corrigido: " + _.texto + " (Ctrl+Z desfaz)."); L(); }
},
mostrar: function (V) { N.mostrarNo3D(V); }
});
e(I + ": " + P.length + " erro(s), " + Q.length + " aviso(s).");
}
function C() {
if (k("Auditar incêndio", g)) return;
var I = l(), J = a.IncAuditor; if (!I || !J) { e("O editor 3D não está aberto."); return; }
var K = J.auditar({ estado: I, ops: m(), avaliarFam: n(), dados: q() });
B("Auditar incêndio (CBMMG)", K, g, C, "inc-auditor");
return K;
}
var D = { id: null, boxe: false, bacia: "" };
function E(I) {
var J = "Banheiro acessível"; if (k(J, h)) return;
var K = l(), L = a.AcsBanheiro, M = a.IncAuto; if (!K || !L || !M) { e("O editor 3D não está aberto."); return; }
var N = M.leitura(K, n(), q()), O = N.ambientes.filter(function (S) { return S.tipo.id === "banheiro" || S.tipo.id === "lavabo" || S.acessivel; });
if (!O.length) { s(J, "<p>Não achei nenhum banheiro com nome no modelo. Use o comando <b>Ambiente</b>, clique dentro do cômodo e dê o nome \"Banheiro\". Depois volte aqui.</p>"); return; }
if (I && I.id) D.id = I.id; if (!O.some(function (S) { return S.id === D.id; })) D.id = (O.filter(function (S) { return S.acessivel; })[0] || O.slice().sort(function (S, T) { return T.area - S.area; })[0]).id;
var P = L.resolver({ estado: K, avaliarFam: n(), dados: q(), ambienteId: D.id, boxe: D.boxe, bacia: D.bacia || undefined });
var Q = '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:8px"><label>Cômodo <select data-acsb="id">' + O.map(function (S) { return '<option value="' + c(S.id) + '"' + (S.id === D.id ? " selected" : "") + ">" + c(S.nome) + " (" + d(S.area) + " m²)</option>"; }).join("") + "</select></label>" +
'<label>Bacia <select data-acsb="bacia">' + [["caixa", "com caixa acoplada"], ["valvula", "com válvula na parede"]].map(function (S) { return '<option value="' + S[0] + '"' + ((D.bacia || P.bacia) === S[0] ? " selected" : "") + ">" + S[1] + "</option>"; }).join("") + '</select></label><label><input type="checkbox" data-acsb="boxe"' + (D.boxe ? " checked" : "") + "> Com chuveiro (boxe acessível)</label></div>";
if (!P.ok) Q += "<p><b>" + c(P.motivo) + "</b></p>" + t("O que resolve", P.falta.map(function (S) { return S.texto; })) + '<p style="font-size:12px">A conta usa bacia e lavatório acessíveis de catálogo, o giro de 1,50 m e a passagem da cadeira para a bacia, sem apertar nenhuma folga.</p>';
else {
Q += '<div style="display:flex;flex-wrap:wrap;gap:12px">' + P.opcoes.map(function (S, T) {
return '<div data-acsb-op="' + T + '" style="border:1px solid var(--border,#d5dae1);border-radius:10px;padding:10px;width:262px"><div style="font-weight:600;margin-bottom:6px">Opção ' + (T + 1) + '</div>' + L.svg(S, 238) + '<div style="font-size:12px;margin:6px 0">' + c(S.nome) + '</div><button type="button" class="btn primary sm" data-acsb-usar="' + T + '"' + (S.lote ? "" : " disabled") + ">" + (S.lote ? "Usar este" : "Já está no modelo") + "</button></div>";
}).join("") + "</div>";
if (P.opcoes[0].saem.length) Q += "<p><b>Atenção:</b> " + P.opcoes[0].saem.length + " peça(s) que já estão neste banheiro saem para dar lugar às acessíveis. Ctrl+Z traz tudo de volta.</p>";
Q += t("Avisos", P.avisos) + '<details style="margin-top:8px"><summary>O que entra e as medidas conferidas</summary>' + t("Peças", P.opcoes[0].itens.map(function (S) { return S.nome + (S.fonte ? " (" + S.fonte + ")" : ""); })) + t("Medidas", P.opcoes[0].medidas.map(function (S) { return S.texto + ": " + S.valor + " (" + S.fonte + ")"; })) + "</details>";
}
var R = s(J, Q); if (!R) return P;
R.addEventListener("change", function (S) { var T = S.target, U = T && T.getAttribute && T.getAttribute("data-acsb"); if (!U) return; D[U] = U === "boxe" ? !!T.checked : T.value; E(); });
R.addEventListener("click", function (S) {
var T = S.target && S.target.closest ? S.target.closest("[data-acsb-usar]") : null; if (!T) return; var U = P.opcoes[+T.getAttribute("data-acsb-usar")]; if (!U || !U.lote) return;
var V = L.resolver({ estado: l(), avaliarFam: n(), dados: q(), ambienteId: P.ambiente.id, boxe: P.boxe, bacia: P.bacia }), W = b(V.opcoes)[+T.getAttribute("data-acsb-usar")];
if (!W || JSON.stringify(W.ops) !== JSON.stringify(U.ops)) { e("O banheiro mudou com a janela aberta: veja as opções de novo."); E(); return; }
if (o(U.lote, h)) { e("Banheiro acessível lançado: " + U.itens.length + " peça(s). Ctrl+Z desfaz tudo de uma vez."); E(); } else e("Não foi possível lançar o banheiro acessível.");
});
return P;
}
function F() {
if (k("Auditar acessibilidade", h)) return;
var I = l(), J = a.AcsAuditor; if (!I || !J) { e("O editor 3D não está aberto."); return; }
var K = J.auditar({ estado: I, avaliarFam: n(), dados: q() });
B("Auditar acessibilidade (NBR 9050)", K, h, F, "acs-auditor");
return K;
}
function G() {
var I = a.IncRegras; if (!I) return;
var J = q(), K = I.divisoes(), L = J.divisao ? I.atividades(J.divisao) : [];
function M(X, Y) { return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-d="' + X + '"' + (J[X] ? " checked" : "") + "> " + c(Y) + "</label>"; }
function N(X, Y, Z) { var _ = J[X] != null ? !!J[X] : !!(Z && I.usoPublicoPadrao && I.usoPublicoPadrao(Z)); return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-d="' + X + '"' + (_ ? " checked" : "") + "> " + c(Y) + "</label>"; }
function O(X, Y, Z) { return '<label style="display:inline-block;margin:2px 12px 2px 0">' + c(Y) + ' <input type="number" step="0.01" data-inc-d="' + X + '" value="' + (J[X] != null && J[X] !== "" ? c(J[X]) : "") + '" placeholder="' + c(Z) + '" style="width:90px"></label>'; }
var P = [];
try { var Q = l(), R = a.IncAuto; if (Q && R) { var S = R.leitura(Q, n(), J); Object.keys(S.saidas).forEach(function (X) { b(S.saidas[X]).forEach(function (Y) { if (Y.v) P.push({ id: Y.id, pav: S.pavs[X] ? S.pavs[X].nome : "Pav. " + (+X + 1), larg: Y.v.largura, principal: !!Y.principal, inferida: !!Y.inferida }); }); }); b(S.portasAltas).forEach(function (X) { P.push({ id: X.id, pav: S.pavs[X.pav] ? S.pavs[X.pav].nome : "Pav. " + (X.pav + 1), larg: X.v.largura, alta: true }); }); } } catch (X) { P = []; }
var T = P.length ? '<div data-inc-entradas style="margin:6px 0"><b>Entrada principal</b> (IT 16 5.2.2.9 — o extintor a ≤ 10 m vale só para ela; marque uma ou mais por pavimento)' + P.map(function (X) { return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-ent="' + c(X.id) + '"' + (X.principal && !X.inferida ? " checked" : "") + "> " + c(X.pav + " — porta " + X.id + " (vão " + d(X.larg) + " m)") + (X.inferida ? " <i>— sugerida (a de maior vão): marque para confirmar</i>" : "") + (X.alta ? " <i>— fica no alto: marque só se der para a rua (terreno em declive); sacada não é saída</i>" : "") + "</label>"; }).join("") + "</div>" : "";
var U = w() +
'<p><label>Divisão de ocupação (Decreto 47.998/2020, Anexo) <select data-inc-d="divisao"><option value="">— escolha —</option>' + K.map(function (X) { return '<option value="' + c(X.divisao) + '"' + (J.divisao === X.divisao ? " selected" : "") + ">" + c(X.divisao + " — " + X.descricao) + "</option>"; }).join("") + "</select></label>" + (J.divisao === "A-1" ? '<br><span data-inc-a1 style="font-size:12px">Residência unifamiliar: <b>isenta</b> das medidas de segurança contra incêndio (CBMMG IT 01 A.4.1) — não depende de área nem de altura. Áreas comuns de condomínio (guarita, salão de festas) seguem a regra normal.</span>' : "") + "</p>" +
'<p><label>Atividade (IT 09 Tabela A.1 → carga de incêndio) <select data-inc-d="atividade"><option value="">— a maior carga da divisão (lado seguro) —</option>' + L.map(function (X) { return '<option value="' + X.i + '"' + (String(J.atividade) === String(X.i) ? " selected" : "") + ">" + c(X.descricao + (X.qfi != null ? " — " + X.qfi + " MJ/m²" : " — método do Anexo B/C")) + "</option>"; }).join("") + "</select></label></p>" +
"<p>" + O("altura", "Altura (m)", "do modelo") + O("area", "Área total (m²)", "do modelo") + O("populacao", "População", "IT 08 T4") + O("qfi", "Carga (MJ/m²)", "da atividade") + O("unidades", "Unidades (1 = uma casa)", "casa x hospedagem") + "</p>" + T +
'<div style="display:flex;gap:24px;flex-wrap:wrap"><div>' + M("trrf", "TRRF (estrutura com resistência ao fogo — IT 06)") + M("compartimentacaoVertical", "Compartimentação vertical completa (IT 07)") + M("chuveiros", "Chuveiros automáticos (IT 18)") + M("deteccao", "Detecção de incêndio (IT 14)") + M("hidraulico", "Há projeto de sistema hidráulico (hidrantes/chuveiros)") + "</div><div>" +
M("ate2005", "Construída até 01/07/2005 (IT 01 A.2)") + M("subsoloComUso", "Subsolo com uso diferente de estacionamento") + M("patrimonio", "Patrimônio histórico cultural") + M("acessivel", "Projeto acessível (NBR 9050), mesmo se não obrigatório") + N("usoPublico", "Uso PÚBLICO — aberto ao público em geral, propriedade pública ou privada (NBR 9050:2020 3.1.37): corredor 1,50 m. Padrão por critério RA (o Decreto 47.998 não define uso público): marque quando a sala atende o público", J.divisao) + "</div></div>" +
'<p style="font-size:12px">Vazio = medido no modelo (altura pelos pavimentos, área pela soma dos ambientes, população pela IT 08 Tabela 4). Fica neste aparelho, por obra.</p>' +
'<div style="display:flex;gap:8px"><button type="button" class="btn primary sm" data-inc-salvar>Salvar</button><button type="button" class="btn ghost sm" data-inc-limpar>Limpar</button></div>';
var V = s("Dados da edificação (incêndio e acessibilidade)", U); if (!V) return;
function W() {
var X = {};
Array.prototype.slice.call(V.querySelectorAll("[data-inc-d]")).forEach(function (Z) {
var _ = Z.getAttribute("data-inc-d");
if (Z.type === "checkbox") { if (Z.checked) X[_] = true; else if (_ === "usoPublico") X[_] = false; return; }
var $ = String(Z.value || "").trim(); if ($ === "") return;
if (Z.type === "number") { var aa = parseFloat($.replace(",", ".")); if (isFinite(aa)) X[_] = aa; } else X[_] = _ === "atividade" ? Number($) : $;
});
var Y = []; Array.prototype.slice.call(V.querySelectorAll("[data-inc-ent]")).forEach(function (Z) { if (Z.checked) Y.push(Z.getAttribute("data-inc-ent")); });
if (Y.length) X.entradasPrincipais = Y;
return X;
}
V.addEventListener("change", function (X) { var Y = X.target; if (Y && Y.getAttribute && Y.getAttribute("data-inc-d") === "divisao") { var Z = W(); delete Z.atividade; r(Z); G(); } });
V.addEventListener("click", function (X) {
var Y = X.target; if (!Y || !Y.hasAttribute) return;
if (Y.hasAttribute("data-inc-salvar")) { r(W()); e("Dados da edificação gravados neste aparelho."); if (V.parentNode) V.parentNode.removeChild(V); }
if (Y.hasAttribute("data-inc-limpar")) { r({}); e("Dados da edificação apagados."); G(); }
});
}
var H = {
registrar: function (I) {
var J = a.BimRibbon;
if (!J || !I || !a.IncAuto) return false;
J.acrescentar("arquitetura", "Arquitetura", "Incêndio e acessibilidade", [
{ id: "inc-dados", rotulo: "Dados da\nedificação", icone: "regua", grande: true, dica: "Divisão de ocupação, atividade (carga de incêndio da IT 09), altura, área, população, TRRF, chuveiros, detecção e projeto acessível — o que classifica a edificação no CBMMG (nível de risco e PT/PTS/PTD)." },
{ id: "inc-lancar", rotulo: "Extintores, placas\ne luminárias", icone: "mais", grande: true, dica: "Lança extintores (IT 16: a ≤ 10 m da entrada e cobertura pelo percurso real), placas de saída e de orientação (IT 15) e luminárias de emergência (IT 13: 15 m) — com preço. Um Ctrl+Z desfaz; rodar de novo não duplica." },
{ id: "inc-alarme", rotulo: "Alarme de\nincêndio", icone: "mais", grande: true, dica: "Lança acionadores (IT 14: todo ponto a até 30 m, a 1,20 m do piso), avisadores e a central perto da entrada, num lote só. Os detectores ficam por conta de quem projeta" },
{ id: "inc-folhas", rotulo: "Folhas do\nBombeiro", icone: "prancha", grande: true, dica: "Gera as folhas para o Corpo de Bombeiros a partir do modelo: quadro informativo, legenda, plantas com rota de fuga e lotação, memória de população e saídas, implantação, corte, fachada e detalhes de instalação (IT 03 do CBMMG)." },
{ id: "inc-auditar", rotulo: "Auditar\nincêndio", icone: "calculadora", grande: true, dica: "Saídas (distância de caminhamento, larguras, portas, sentido de abertura, escadas, rampas), extintores, iluminação e sinalização de emergência pelas ITs do CBMMG — cada item com Corrigir e Mostrar no 3D." },
{ id: "acs-banheiro", rotulo: "Banheiro\nacessível", icone: "varinha", grande: true, dica: "Escolha o banheiro: o programa testa as posições da bacia, do lavatório e das barras, mostra até 3 opções em que a cadeira de rodas gira e passa, e lança a que você escolher. Se não couber, diz quanto falta" },
{ id: "acs-folhas", rotulo: "Folhas de\nacessibilidade", icone: "prancha", grande: true, dica: "Gera o projeto de acessibilidade a partir do modelo: planta com a rota da cadeira de rodas, giros e vão das portas, banheiro acessível em 1/25 com todas as vistas cotadas, detalhe de cada peça e quadro exigido x projeto (NBR 9050:2020)." },
{ id: "acs-auditar", rotulo: "Auditar\nacessibilidade", icone: "calculadora", grande: true, dica: "Rota acessível, portas 0,80 m, espaço da maçaneta, corredores, desníveis, rampas, escadas e corrimãos, sanitário acessível (giro Ø 1,50) pela NBR 9050:2020 e a lei — cada item com Corrigir e Mostrar no 3D." }
]);
I["inc-dados"] = function () { G(); return true; };
I["inc-lancar"] = function () { z(); return true; };
I["inc-alarme"] = function () { A(); return true; };
I["inc-folhas"] = function () { if (k("Folhas do Bombeiro", g)) return true; if (a.ArqPranchasUI && a.ArqPranchasUI.abrir) a.ArqPranchasUI.abrir(null, "bombeiro"); return true; };
I["inc-auditar"] = function () { C(); return true; };
I["acs-banheiro"] = function () { E(); return true; };
I["acs-folhas"] = function () { if (k("Folhas de acessibilidade", h)) return true; if (a.ArqPranchasUI && a.ArqPranchasUI.abrir) a.ArqPranchasUI.abrir(null, "acessibilidade"); return true; };
I["acs-auditar"] = function () { F(); return true; };
return true;
},
lancar: z, alarme: A, auditarIncendio: C, auditarAcessibilidade: F, banheiroAcessivel: E, dados: G, lerDados: q, gravarDados: r, liberada: j
};
H._ui = { janela: s, estado: l, avaliar: n, aplicar: o, trancou: k };
a.IncAcsUI = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
