/*RA:7406955f8c2b3a6e3e200768a1261182:64af9858f483e54b44bc7ac82558b1da*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined" || !a.Gestao._atv) return;
var b = a.Gestao;
var c = b.ui;
var d = "bim_manutencoes";
function e() { return a.Manutencao; }
function f() { return a.Ativos; }
function g() { return b._atv; }
function h() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function i(H) { return Util.esc(H == null ? "" : String(H)); }
function j(H) { return document.getElementById(H); }
function k(H) { var I = j(H); return I ? String(I.value).trim() : ""; }
function l() { if (typeof App !== "undefined" && App.render && App.view !== "bim") App.render(); }
function m() { try { return Store.listar(h(), d) || []; } catch (H) { return []; } }
function n(H) { try { return Store.obter(h(), d, H) || null; } catch (I) { return null; } }
function o(H) { return c.lista(d).filter(function (I) { return I.ativoId === H; }); }
function p(H, I) { return (I || m()).filter(function (J) { return J.tipo === "feita" && J.planoId === H; }).sort(function (J, K) { return J.data < K.data ? 1 : -1; }); }
function q(H) { var I = e().ESTADOS[H.estado]; return a.Modulo.pilula(I.rotulo, I.tom); }
function r(H) { H = String(H == null ? "" : H).toLowerCase(); return H.normalize ? H.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : H; }
function s(H, I) {
var J = j("man-erros"); if (!J) return;
Array.prototype.forEach.call(document.querySelectorAll("#modal-bg [aria-invalid]"), function (L) { L.removeAttribute("aria-invalid"); });
J.innerHTML = H.length ? a.Modulo.aviso({ tom: "erro", titulo: I, textoHtml: "<span>" + H.map(function (L) { return i(L.msg); }).join("<br>") + "</span>" }) : "";
H.forEach(function (L) { var M = j("man-" + L.campo); if (M) M.setAttribute("aria-invalid", "true"); });
var K = H.length && j("man-" + H[0].campo); if (K) K.focus();
}
var t = "O navegador recusou a gravação (armazenamento cheio ou bloqueado). O que você preencheu continua aqui: libere espaço e salve de novo.";
function u(H) { var I = j(H); return !!(I && I.validity && I.validity.badInput); }
function v(H) {
return { texto: H ? "Voltar" : "Cancelar", classe: "ghost", onClick: function () {
if (UI.temTrabalhoNaoSalvo() && !a.confirm("Descartar o que foi preenchido?")) return;
UI.fecharModal(); if (H) H(); } };
}
function w(H, I) { UI.fecharModal(); UI.toast(H, "ok"); l(); if (I.aoSalvar) I.aoSalvar(); if (I.voltar) I.voltar(); }
function x(H) { return { ativoId: H.id, obraId: H.obraId || "", obraNome: H.obraNome || "" }; }
function y(H, I) { var J = {}, K; for (K in H) if (Object.prototype.hasOwnProperty.call(H, K)) J[K] = H[K]; for (K in I) if (Object.prototype.hasOwnProperty.call(I, K)) J[K] = I[K]; return J; }
function z(H) { return e().agenda(c.lista(d), H); }
b._manAbas = function (H, I) {
var J = e().contar(z(I)).atrasada;
return a.Modulo.abas([{ rotulo: "Garantias", ativa: H.aba !== "man", attrs: 'data-gacao="man-aba" data-id=""' },
{ rotulo: "Manutenção" + (J ? " (" + J + " atrasada" + (J === 1 ? "" : "s") + ")" : ""), ativa: H.aba === "man", attrs: 'data-gacao="man-aba" data-id="man"' }]);
};
b._manTela = function (H, I) {
var J = a.Modulo, K = e(), L = z(I), M = K.contar(L), N = {};
var O = '<button type="button" class="btn primary" data-gacao="man-novo">+ Novo plano</button>';
if (!L.length) return J.vazio({ icone: "calendario", titulo: "Nenhum plano de manutenção", texto: "Limpar o filtro do ar-condicionado, trocar o ânodo do boiler, lavar a caixa d'água: diga o que fazer, de quanto em quanto tempo e de onde vem esse prazo.", acaoHtml: O });
L.forEach(function (V) { if (V.plano.responsavel) N[V.plano.responsavel] = 1; });
var P = r(H.manBusca).trim(), Q = L.filter(function (V) {
return (!H.manEstado || V.x.estado === H.manEstado) && (!H.manResp || V.plano.responsavel === H.manResp) &&
(!P || r([V.ficha.nome, V.plano.titulo, V.plano.responsavel, V.ficha.pavimento, V.ficha.ambiente, V.ficha.marca].join(" ")).indexOf(P) >= 0); });
function R(V, W) { return V.map(function (X) { return '<option value="' + i(X[0]) + '"' + (X[0] === (W || "") ? " selected" : "") + ">" + i(X[1]) + "</option>"; }).join(""); }
var S = J.filtros([
'<div class="field"><label for="man-busca">Buscar</label><input id="man-busca" type="search" placeholder="Equipamento, serviço, local" value="' + i(H.manBusca || "") + '"></div>',
'<div class="field"><label for="man-f-estado">Situação</label><select id="man-f-estado" data-gacao="man-estado">' + R([["", "Todas"], ["atrasada", "Atrasadas"], ["proxima", "Próximas"], ["pendente", "Pendentes"], ["emdia", "Em dia"]], H.manEstado) + "</select></div>",
Object.keys(N).length ? '<div class="field"><label for="man-f-resp">Responsável</label><select id="man-f-resp" data-gacao="man-resp">' + R([["", "Todos"]].concat(Object.keys(N).sort().map(function (V) { return [V, V]; })), H.manResp) + "</select></div>" : ""
], { direitaHtml: O });
S += J.kpis([{ rotulo: "Atrasadas", valor: M.atrasada, tom: M.atrasada ? "neg" : "" }, { rotulo: "Próximas", valor: M.proxima, tom: M.proxima ? "alerta" : "" },
{ rotulo: "Em dia", valor: M.emdia, tom: M.emdia ? "pos" : "" }, { rotulo: "Pendentes", valor: M.pendente, sub: "falta prazo, início ou fonte" }]);
if (!Q.length) return S + J.vazio({ titulo: "Nenhuma manutenção com estes filtros", acaoHtml: '<button type="button" class="btn" data-gacao="man-limpar">Limpar filtros</button>' });
var T = 300, U = !H.manTudo && Q.length > T;
return S + J.secao({ titulo: "Agenda", corpoHtml: '<table class="tbl atv-tab man-tab"><thead><tr><th>O que fazer</th><th>Equipamento</th><th>Próxima</th><th>Última feita</th><th>Responsável</th><th><span class="atv-sr">Ações</span></th></tr></thead><tbody>' +
(U ? Q.slice(0, T) : Q).map(function (V) { return B(V, !H.obraId); }).join("") + "</tbody></table>" +
(U ? '<p style="text-align:center"><button type="button" class="btn" data-gacao="man-tudo">Ver todas as ' + Q.length + "</button></p>" : "") });
};
function A(H) { var I = null; try { I = H.obraId && Store.obter(h(), "obras", H.obraId); } catch (J) {} return (I && I.nome) || H.obraNome || "Sem obra"; }
function B(H, I) {
var J = H.plano, K = H.ficha, L = H.x, M = e(), N = [K.pavimento, K.ambiente].filter(Boolean).join(", ");
return '<tr data-man="' + i(J.id) + '"><td data-r="O que fazer"><b>' + i(J.titulo) + '</b><div class="muted">' + i(M.cada(J)) + "</div></td>" +
'<td data-r="Equipamento"><span>' + i(K.nome) + (N || I ? '<span class="muted man-sub">' + i([N, I ? A(K) : ""].filter(Boolean).join(" · ")) + "</span>" : "") + "</span></td>" +
'<td data-r="Próxima">' + q(L) + '<div class="muted">' + i(M.texto(L)) + "</div></td>" +
'<td data-r="Última feita"><span>' + (L.ultima ? f().dataBR(L.ultima.data) + '<span class="muted man-sub">' + i(L.ultima.quem) + "</span>" : "Nenhuma") + '</span></td><td data-r="Responsável">' + (i(J.responsavel) || "—") + "</td>" +
'<td class="atv-ac"><div class="man-ac"><button type="button" class="btn sm primary" data-gacao="man-feito" data-id="' + i(J.id) + '" aria-label="Marcar como feito: ' + i(J.titulo + ", " + K.nome) + '">Feito</button>' +
'<button type="button" class="btn sm" data-gacao="man-ver" data-id="' + i(K.id) + '" aria-label="Abrir a ficha de ' + i(K.nome) + '">Abrir ficha</button></div></td></tr>';
}
b.abrirManutencao = function (H, I) {
b.abrirAtivos(H);
if (!b._atvTela) return;
b._atvTela.aba = "man"; b._atvTela.manEstado = (I && I.estado) || ""; l();
};
b._manFicha = function (H, I, J) {
if (!H) return;
var K = e(), L = o(I.id), M = f().ehAtiva(I), N = L.filter(function (V) { return V.tipo === "plano"; }), O = {};
N.forEach(function (V) { O[V.id] = V; });
var P = K.agenda(L, [I]), Q = N.filter(function (V) { return V.situacao === "encerrado"; });
var R = L.filter(function (V) { return V.tipo === "feita"; }).sort(function (V, W) { return V.data < W.data ? 1 : V.data > W.data ? -1 : 0; });
var S = "";
if (!M) S += '<p class="muted">Equipamento fora de uso: os planos não geram mais data. O que foi feito continua guardado.</p>';
else if (!P.length) S += '<p class="muted">Nenhum plano. Cadastre o que o manual ou o contrato manda fazer.</p>';
var T = {}; N.forEach(function (V) { if (V.sugestao) T[V.sugestao] = 1; });
var U = M && Array.isArray(I.planosSugeridos) ? I.planosSugeridos.filter(function (V) { return V && V.id && V.titulo && !T[V.id]; }) : [];
if (U.length) S += '<p class="muted">Sugerido pela família desta peça:</p><ul class="man-l man-sug">' + U.map(function (V, W) {
return '<li data-s="' + W + '"><div class="man-tx"><b>' + i(V.titulo) + '</b><div class="muted">' + i(K.cada(K.normalizar(V)) + (V.ref ? " · " + V.ref : "")) + '</div></div><div class="atv-bts"><button type="button" class="btn sm" data-m="sugerido">Usar</button></div></li>'; }).join("") + "</ul>";
if (P.length) S += '<ul class="man-l">' + P.map(function (V) {
return '<li data-p="' + i(V.plano.id) + '"><div class="man-tx"><b>' + i(V.plano.titulo) + "</b> " + q(V.x) + '<div class="muted">' + i([K.cada(V.plano), V.plano.responsavel].filter(Boolean).join(" · ")) + "</div><div>" + i(K.texto(V.x)) + "</div></div>" +
'<div class="atv-bts"><button type="button" class="btn sm primary" data-m="feito">Feito</button><button type="button" class="btn sm" data-m="plano">Editar</button></div></li>'; }).join("") + "</ul>";
if (M) S += '<div class="atv-bts"><button type="button" class="btn sm" data-m="novo">+ Plano de manutenção</button></div>';
if (R.length) S += '<details class="atv-hist"' + (R.length <= 3 ? " open" : "") + "><summary>O que já foi feito (" + R.filter(K.valida).length + ')</summary><ul class="man-l">' + R.map(function (V) {
var W = V.situacao === "anulada";
return '<li data-f="' + i(V.id) + '"' + (W ? ' class="man-an"' : "") + '><div class="man-tx"><b>' + f().dataBR(V.data) + "</b> · " + i(V.titulo || (O[V.planoId] || {}).titulo || "Manutenção") + " · " + i(V.quem) + (W ? " · anulada: " + i(V.motivo) : "") +
(V.achado ? '<div class="muted">' + i(V.achado) + "</div>" : "") + (V.docIds && V.docIds.length ? '<div class="muted">' + V.docIds.length + " documento(s) ligado(s)</div>" : "") + "</div>" +
(W ? "" : '<div class="atv-bts"><button type="button" class="btn sm ghost" data-m="corrigir">Corrigir</button></div>') + "</li>"; }).join("") + "</ul></details>";
if (Q.length) S += '<details class="atv-hist"><summary>Planos encerrados (' + Q.length + ')</summary><ul class="man-l">' + Q.map(function (V) {
return '<li data-p="' + i(V.id) + '"><div class="man-tx">' + i(V.titulo) + '<div class="muted">' + i(K.cada(V)) + '</div></div><div class="atv-bts"><button type="button" class="btn sm ghost" data-m="plano">Abrir</button></div></li>'; }).join("") + "</ul></details>";
H.innerHTML = S;
H.onclick = function (V) {
var W = V.target.closest ? V.target.closest("[data-m]") : null; if (!W) return;
var X = W.getAttribute("data-m"), Y = W.closest("li"), Z = Y && Y.getAttribute("data-p"), _ = Y && Y.getAttribute("data-f"), $ = { voltar: J.reabrir, aoSalvar: J.aoSalvar };
J.sair(function () {
if (X === "novo") C(null, I, $);
else if (X === "sugerido") { $.sugestao = U[+Y.getAttribute("data-s")]; C(null, I, $); }
else if (X === "plano") C(n(Z), I, $);
else if (X === "feito") F(n(Z), null, I, $);
else if (X === "corrigir") { var aa = n(_); F(aa && n(aa.planoId), aa, I, $); }
});
};
};
function C(H, I, J) {
J = J || {};
var K = e(), L = g().campos, M = !H, N = M && J.sugestao, O = K.normalizar(H || y(N ? { titulo: N.titulo, aCada: N.aCada, unidade: N.unidade, fonte: N.fonte, ref: N.ref, instrucao: N.instrucao, sugestao: N.id } : {}, { inicio: I ? I.instaladoEm : "" })), P = M ? Util.uid("bmp") : O.id;
var Q = g().fichas().filter(f().ehAtiva), R = b._atvTela || {};
if (!I) {
if (R.obraId) Q = Q.filter(function ($) { return R.obraId === "_sem" ? !$.obraId : $.obraId === R.obraId; });
if (!Q.length) { UI.toast("Registre o equipamento primeiro: o plano é de um equipamento em uso.", "erro"); return; }
Q.sort(function ($, aa) { return String($.nome).localeCompare(String(aa.nome), "pt-BR", { numeric: true }); });
}
var S = !M && p(O.id).length > 0, T = O.situacao === "encerrado";
var U = {}; c.lista(d).forEach(function ($) { if ($.responsavel) U[$.responsavel] = 1; if ($.quem) U[$.quem] = 1; });
var V = '<div id="man-erros" role="alert"></div>' +
(I ? "<p>Equipamento: <b>" + i(I.nome) + "</b></p>" : L.campo("man-ativoId", "Equipamento *", L.sel("man-ativoId", [["", "— escolha —"]].concat(Q.map(function ($) { return [$.id, [$.nome, $.pavimento, R.obraId ? "" : A($)].filter(Boolean).join(" · ")]; })), ""))) +
L.campo("man-titulo", "O que fazer *", L.inp("man-titulo", O.titulo, "Ex.: Limpar o filtro")) +
'<div class="row">' + L.campo("man-aCada", "A cada *", L.inp("man-aCada", O.aCada || "", "Ex.: 3", "number")) + L.campo("man-unidade", "Unidade", L.sel("man-unidade", K.UNIDADES, O.unidade)) + L.campo("man-inicio", "Conta a partir de", L.inp("man-inicio", O.inicio, "", "date"), "Só até a primeira vez feita.") + "</div>" +
L.campo("man-responsavel", "Responsável", L.inp("man-responsavel", O.responsavel, "Empresa ou pessoa").replace("<input", '<input list="man-gente"')) + D(U) +
'<div class="row">' + L.campo("man-fonte", "Quem definiu este prazo", L.sel("man-fonte", f().FONTES, O.fonte)) + L.campo("man-ref", "Onde está escrito", L.inp("man-ref", O.ref, "Ex.: manual, p. 14")) + "</div>" +
L.campo("man-instrucao", "Como fazer", '<textarea id="man-instrucao" rows="2">' + i(O.instrucao) + "</textarea>") + '<div id="man-prev" class="atv-gar" role="status"></div>';
var W = [v(J.voltar)];
if (!M && !S) W.push({ texto: "Excluir", classe: "danger", onClick: function () {
if (E(I)) return;
if (p(P).length) return s([{ campo: "", msg: "Este plano já tem execução registrada em outro aparelho. Encerre em vez de excluir." }], "O plano não foi excluído");
if (!a.confirm("Excluir este plano? Ele ainda não tem nada feito.")) return;
if (Store.excluir(h(), d, P) === false) return s([{ campo: "", msg: t }], "O plano não foi excluído");
w("Plano excluído.", J);
} });
if (S && !T) W.push({ texto: "Encerrar", classe: "", onClick: function () { _("encerrado", "encerrado", "Plano encerrado. O que foi feito continua no histórico."); } });
W.push(T ? { texto: "Reativar", classe: "primary", onClick: function () { _("ativo", "reativado", "Plano reativado."); } } : { texto: "Salvar plano", classe: "primary", onClick: function () { _("ativo", M ? "criado" : "editado", M ? "Plano criado." : "Plano salvo."); } });
UI.modal(M ? "Novo plano de manutenção" : "Plano de manutenção", V, W);
var X = j("modal-bg"); X.addEventListener("input", Z); X.addEventListener("change", Z); Z();
if (M) j(I ? "man-titulo" : "man-ativoId").focus();
function Y() {
var $ = {}; ["titulo", "aCada", "unidade", "inicio", "responsavel", "fonte", "ref", "instrucao"].forEach(function (aa) { $[aa] = k("man-" + aa); });
if (u("man-inicio")) $.inicio = "data incompleta"; if (u("man-aCada")) $.aCada = "inválido";
return $;
}
function Z($) {
if ($ && $.target && $.target.removeAttribute) $.target.removeAttribute("aria-invalid");
var aa = j("man-prev"); if (!aa) return;
var ba = y(O, Y()); ba.id = P;
var ca = K.proxima(ba, p(P)); aa.innerHTML = q(ca) + " <span>" + i(K.texto(ca)) + (ca.estado === "pendente" ? " O plano pode ser salvo assim, mas não gera data." : "") + "</span>";
}
function _($, aa, ba) {
var ca = Y(), da = K.validarPlano(ca), ea = I || g().achar(k("man-ativoId"));
if (!ea) da.erros.unshift({ campo: "ativoId", msg: "Escolha o equipamento." });
if (da.erros.length) return s(da.erros, "O plano não foi salvo");
if (E(ea)) return;
var fa = M ? (N ? { sugestao: N.id } : {}) : n(P);
if (!fa) return s([{ campo: "", msg: "Este plano foi excluído em outro aparelho." }], "O plano não foi salvo");
var ga = K.normalizar(fa), ha = K.normalizar(y(y(fa, ca), y(x(ea), { id: P, tipo: "plano", situacao: $ })));
var ia = { titulo: "o que fazer", aCada: "intervalo", unidade: "unidade", inicio: "início", responsavel: "responsável", fonte: "quem definiu", ref: "onde está escrito", instrucao: "como fazer" };
var ja = Object.keys(ia).filter(function (ka) { return ga[ka] !== ha[ka]; }).map(function (ka) { return ia[ka]; });
if (aa === "editado" && !ja.length) { UI.fecharModal(); UI.toast("Nada mudou neste plano.", "ok"); if (J.voltar) J.voltar(); return; }
ha = f().evento(ha, aa, g().quem(), M || !ja.length ? "" : "Mudou: " + ja.join(", "), Util.agoraISO());
if (!Store.salvar(h(), d, ha)) return s([{ campo: "", msg: t }], "O plano não foi salvo");
w(ba, J);
}
}
function D(H) { return '<datalist id="man-gente">' + Object.keys(H).sort().map(function (I) { return '<option value="' + i(I) + '"></option>'; }).join("") + "</datalist>"; }
function E(H) {
var I = H && g().achar(H.id);
if (!I) { UI.toast("Esta ficha foi excluída em outro aparelho.", "erro"); return true; }
return g().barrado([I.obraId]);
}
function F(H, I, J, K) {
K = K || {};
var L = e(), M = g().campos, N = f().hojeLocal();
if (!H) { UI.toast("O plano desta manutenção não foi encontrado. Ele pode ter sido excluído em outro aparelho.", "erro"); return; }
J = J || g().achar(H.ativoId);
if (!J) { UI.toast("Ficha não encontrada. Ela pode ter sido excluída em outro aparelho.", "erro"); return; }
var O = !!I, P = L.normalizar(I || { tipo: "feita", data: N, quem: H.responsavel || g().quem() }), Q = P.docIds.slice(), R = L.proxima(H, p(H.id));
var S = {}; c.lista(d).forEach(function (Y) { if (Y.responsavel) S[Y.responsavel] = 1; if (Y.quem) S[Y.quem] = 1; });
var T = '<div id="man-erros" role="alert"></div><p><b>' + i(H.titulo) + "</b> · " + i(J.nome) + '<br><span class="muted">' + i(O ? L.cada(H) : L.texto(R)) + "</span></p>" + (H.instrucao && !O ? '<p class="muted man-pre">' + i(H.instrucao) + "</p>" : "") +
'<div class="row">' + M.campo("man-data", "Feito em *", M.inp("man-data", P.data, "", "date").replace("<input", "<input" + (O ? " disabled" : ' max="' + N + '"')), O ? "Data errada? Anule e registre de novo." : "") +
M.campo("man-quem", "Quem fez *", M.inp("man-quem", P.quem, "Empresa ou pessoa").replace("<input", '<input list="man-gente"')) + "</div>" + D(S) +
M.campo("man-achado", "O que encontrou", '<textarea id="man-achado" rows="3" placeholder="Ex.: filtro com desgaste, trocar na próxima">' + i(P.achado) + "</textarea>") + '<div id="man-docs"></div>';
var U = [v(K.voltar)];
if (O) U.push({ texto: "Anular", classe: "danger", onClick: X });
U.push({ texto: O ? "Salvar correção" : "Registrar como feito", classe: "primary", onClick: W });
UI.modal(O ? "Corrigir o que foi feito" : "Marcar como feito", T, U);
V();
j("modal-bg").addEventListener("change", function (Y) { if (Y.target.id === "man-doc-novo" && Y.target.value) { Q.push(Y.target.value); V(); } });
j("man-docs").onclick = function (Y) { var Z = Y.target.closest ? Y.target.closest("[data-d]") : null; if (!Z) return; Q = Q.filter(function (_) { return _ !== Z.getAttribute("data-d"); }); j("modal-bg")._tocado = true; V(); };
function V() {
var Y = j("man-docs"); if (!Y) return;
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("documentos")) { Y.innerHTML = Q.length ? '<p class="muted">' + Q.length + " documento(s) ligado(s).</p>" : ""; return; }
var Z = c.lista("obra_docs"), _ = {}; Z.forEach(function (aa) { _[aa.id] = aa; });
var $ = Z.filter(function (aa) { return J.obraId && aa.obraId === J.obraId && aa.situacao !== "cancelado" && Q.indexOf(aa.id) < 0; });
Y.innerHTML = (Q.length ? '<ul class="atv-doc">' + Q.map(function (aa) { return "<li><span>" + i(_[aa] ? _[aa].titulo || "Documento" : "Documento excluído do arquivo da obra") + '</span><button type="button" class="btn sm ghost" data-d="' + i(aa) + '">Desligar</button></li>'; }).join("") + "</ul>" : "") +
($.length ? M.campo("man-doc-novo", "Ligar laudo, recibo ou outro documento da obra", M.sel("man-doc-novo", [["", "— escolha —"]].concat($.map(function (aa) { return [aa.id, aa.titulo || "Documento"]; })), "")) : "");
}
function W() {
var Y = { data: O ? P.data : k("man-data"), quem: k("man-quem"), achado: k("man-achado") }; if (u("man-data")) Y.data = "data incompleta";
var Z = L.validarFeita(Y, N); if (!Z.ok) return s(Z.erros, "Não foi registrado");
if (E(J)) return;
var _ = O ? P.id : L.idFeita(H.id, Y.data), $ = n(_), aa = g().achar(J.id);
if (O && !$) return s([{ campo: "", msg: "Este registro não existe mais neste aparelho." }], "Não foi registrado");
if (!O && L.valida($)) return s([{ campo: "data", msg: "Já está registrado em " + f().dataBR(Y.data) + ", por " + $.quem + ". Para mudar, abra a ficha e use Corrigir." }], "Este dia já tem registro");
var ba = $ ? L.normalizar($) : null;
var ca = L.normalizar(y(y($ || {}, x(aa)), { id: _, tipo: "feita", planoId: H.id, titulo: O ? P.titulo || H.titulo : H.titulo, data: Y.data, prevista: O ? P.prevista : R.data, quem: Y.quem, achado: Y.achado, docIds: Q.slice(), situacao: "valida" }));
var da = !ba ? "" : [["quem", "quem fez"], ["achado", "o que encontrou"], ["docIds", "documentos"]].filter(function (fa) { return JSON.stringify(ba[fa[0]]) !== JSON.stringify(ca[fa[0]]); })
.map(function (fa) { return fa[1] + (fa[0] === "docIds" ? "" : " (era: " + (ba[fa[0]] || "vazio") + ")"); }).join(", ");
if (O && !da) { UI.fecharModal(); UI.toast("Nada mudou neste registro.", "ok"); if (K.voltar) K.voltar(); return; }
ca = f().evento(ca, O ? "corrigida" : "registrada", g().quem(), da ? "Mudou: " + da : "", Util.agoraISO());
if (!Store.salvar(h(), d, ca)) return s([{ campo: "", msg: t }], "Não foi registrado");
var ea = L.proxima(H, p(H.id));
w((O ? "Correção salva." : "Registrado como feito em " + f().dataBR(Y.data) + ".") + (ea.data && H.situacao !== "encerrado" ? " Próxima em " + f().dataBR(ea.data) + "." : ""), K);
}
function X() {
var Y = a.prompt("Por que este registro deve ser anulado? Ele continua no histórico, marcado como anulado."); if (Y == null) return;
if (!Y.trim()) return s([{ campo: "", msg: "Escreva o motivo para anular." }], "Não foi anulado");
if (E(J)) return;
var Z = n(P.id); if (!Z) return s([{ campo: "", msg: "Este registro não existe mais neste aparelho." }], "Não foi anulado");
var _ = f().evento(L.normalizar(y(Z, { situacao: "anulada", motivo: Y })), "anulada", g().quem(), Y, Util.agoraISO());
if (!Store.salvar(h(), d, _)) return s([{ campo: "", msg: t }], "Não foi anulado");
w("Registro anulado. A próxima data voltou a contar da vez anterior.", K);
}
}
b._manContar = function (H) { return m().filter(function (I) { return I.ativoId === H; }).length; };
b._manSeguirObra = function (H) {
var I = m().filter(function (J) { return J.ativoId === H.id && (J.obraId || "") !== (H.obraId || ""); }); if (!I.length) return true;
if (g().barrado([H.obraId])) return false;
return Store.salvarVarios(h(), d, I.map(function (J) { return y(J, x(H)); })) === I.length;
};
b._manExcluirDo = function (H) {
var I = m().filter(function (J) { return J.ativoId === H.id; }); if (!I.length) return true;
if (g().barrado([H.obraId])) return false;
return Store.excluirVarios(h(), d, I.map(function (J) { return J.id; })) === I.length;
};
b._manAvisos = function () {
if (!b._atvLigado()) return [];
return z(g().fichas()).filter(function (H) { return H.x.estado === "atrasada" || H.x.estado === "proxima"; }).map(function (H) {
return { id: H.plano.id, nome: H.ficha.nome, titulo: H.plano.titulo, obraNome: A(H.ficha), estado: H.x.estado, dias: H.x.dias }; });
};
b._manPorFicha = function (H) { return e().porFicha(z(H)); };
function G(H) { return function (I) { if (!b._atvTela) return; b._atvTela[H] = (I && I.value) || ""; l(); }; }
b.registrarAcoes("obras", {
"man-aba": function (H) { if (!b._atvTela) return; b._atvTela.aba = (H && H.id) || ""; l(); },
"man-estado": G("manEstado"), "man-resp": G("manResp"),
"man-limpar": function () { var H = b._atvTela; if (!H) return; H.manEstado = H.manResp = H.manBusca = ""; l(); },
"man-tudo": function () { if (b._atvTela) { b._atvTela.manTudo = true; l(); } },
"man-abrir": function (H) { b.abrirManutencao("", { estado: (H && H.id) || "" }); },
"man-ver": function (H) { g().abrir(H && H.id); },
"man-novo": function () { C(null, null, {}); },
"man-feito": function (H) { F(n(H && H.id), null, null, {}); }
});
b._manWire = function () {
var H = j("man-busca"), I = null; if (!H) return;
H.oninput = function () {
clearTimeout(I);
I = setTimeout(function () {
if (!b._atvTela || !j("man-busca")) return;
b._atvTela.manBusca = H.value; l();
var J = j("man-busca"); if (J) { J.focus(); J.setSelectionRange(J.value.length, J.value.length); }
}, 300);
};
};
})(typeof window !== "undefined" ? window : this);
