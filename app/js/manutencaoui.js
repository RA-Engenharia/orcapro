/*RA:7bf9a3fc22e8f1396375e69fe1880141:c6db84e4557498c1694c56b73713b1ca*/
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
var K = e(), L = o(I.id), M = f().ehAtiva(I), N = L.filter(function (T) { return T.tipo === "plano"; }), O = {};
N.forEach(function (T) { O[T.id] = T; });
var P = K.agenda(L, [I]), Q = N.filter(function (T) { return T.situacao === "encerrado"; });
var R = L.filter(function (T) { return T.tipo === "feita"; }).sort(function (T, U) { return T.data < U.data ? 1 : T.data > U.data ? -1 : 0; });
var S = "";
if (!M) S += '<p class="muted">Equipamento fora de uso: os planos não geram mais data. O que foi feito continua guardado.</p>';
else if (!P.length) S += '<p class="muted">Nenhum plano. Cadastre o que o manual ou o contrato manda fazer.</p>';
if (P.length) S += '<ul class="man-l">' + P.map(function (T) {
return '<li data-p="' + i(T.plano.id) + '"><div class="man-tx"><b>' + i(T.plano.titulo) + "</b> " + q(T.x) + '<div class="muted">' + i([K.cada(T.plano), T.plano.responsavel].filter(Boolean).join(" · ")) + "</div><div>" + i(K.texto(T.x)) + "</div></div>" +
'<div class="atv-bts"><button type="button" class="btn sm primary" data-m="feito">Feito</button><button type="button" class="btn sm" data-m="plano">Editar</button></div></li>'; }).join("") + "</ul>";
if (M) S += '<div class="atv-bts"><button type="button" class="btn sm" data-m="novo">+ Plano de manutenção</button></div>';
if (R.length) S += '<details class="atv-hist"' + (R.length <= 3 ? " open" : "") + "><summary>O que já foi feito (" + R.filter(K.valida).length + ')</summary><ul class="man-l">' + R.map(function (T) {
var U = T.situacao === "anulada";
return '<li data-f="' + i(T.id) + '"' + (U ? ' class="man-an"' : "") + '><div class="man-tx"><b>' + f().dataBR(T.data) + "</b> · " + i(T.titulo || (O[T.planoId] || {}).titulo || "Manutenção") + " · " + i(T.quem) + (U ? " · anulada: " + i(T.motivo) : "") +
(T.achado ? '<div class="muted">' + i(T.achado) + "</div>" : "") + (T.docIds && T.docIds.length ? '<div class="muted">' + T.docIds.length + " documento(s) ligado(s)</div>" : "") + "</div>" +
(U ? "" : '<div class="atv-bts"><button type="button" class="btn sm ghost" data-m="corrigir">Corrigir</button></div>') + "</li>"; }).join("") + "</ul></details>";
if (Q.length) S += '<details class="atv-hist"><summary>Planos encerrados (' + Q.length + ')</summary><ul class="man-l">' + Q.map(function (T) {
return '<li data-p="' + i(T.id) + '"><div class="man-tx">' + i(T.titulo) + '<div class="muted">' + i(K.cada(T)) + '</div></div><div class="atv-bts"><button type="button" class="btn sm ghost" data-m="plano">Abrir</button></div></li>'; }).join("") + "</ul></details>";
H.innerHTML = S;
H.onclick = function (T) {
var U = T.target.closest ? T.target.closest("[data-m]") : null; if (!U) return;
var V = U.getAttribute("data-m"), W = U.closest("li"), X = W && W.getAttribute("data-p"), Y = W && W.getAttribute("data-f"), Z = { voltar: J.reabrir, aoSalvar: J.aoSalvar };
J.sair(function () {
if (V === "novo") C(null, I, Z);
else if (V === "plano") C(n(X), I, Z);
else if (V === "feito") F(n(X), null, I, Z);
else if (V === "corrigir") { var _ = n(Y); F(_ && n(_.planoId), _, I, Z); }
});
};
};
function C(H, I, J) {
J = J || {};
var K = e(), L = g().campos, M = !H, N = K.normalizar(H || { inicio: I ? I.instaladoEm : "" }), O = M ? Util.uid("bmp") : N.id;
var P = g().fichas().filter(f().ehAtiva), Q = b._atvTela || {};
if (!I) {
if (Q.obraId) P = P.filter(function (_) { return Q.obraId === "_sem" ? !_.obraId : _.obraId === Q.obraId; });
if (!P.length) { UI.toast("Registre o equipamento primeiro: o plano é de um equipamento em uso.", "erro"); return; }
P.sort(function (_, $) { return String(_.nome).localeCompare(String($.nome), "pt-BR", { numeric: true }); });
}
var R = !M && p(N.id).length > 0, S = N.situacao === "encerrado";
var T = {}; c.lista(d).forEach(function (_) { if (_.responsavel) T[_.responsavel] = 1; if (_.quem) T[_.quem] = 1; });
var U = '<div id="man-erros" role="alert"></div>' +
(I ? "<p>Equipamento: <b>" + i(I.nome) + "</b></p>" : L.campo("man-ativoId", "Equipamento *", L.sel("man-ativoId", [["", "— escolha —"]].concat(P.map(function (_) { return [_.id, [_.nome, _.pavimento, Q.obraId ? "" : A(_)].filter(Boolean).join(" · ")]; })), ""))) +
L.campo("man-titulo", "O que fazer *", L.inp("man-titulo", N.titulo, "Ex.: Limpar o filtro")) +
'<div class="row">' + L.campo("man-aCada", "A cada *", L.inp("man-aCada", N.aCada || "", "Ex.: 3", "number")) + L.campo("man-unidade", "Unidade", L.sel("man-unidade", K.UNIDADES, N.unidade)) + L.campo("man-inicio", "Conta a partir de", L.inp("man-inicio", N.inicio, "", "date"), "Só até a primeira vez feita.") + "</div>" +
L.campo("man-responsavel", "Responsável", L.inp("man-responsavel", N.responsavel, "Empresa ou pessoa").replace("<input", '<input list="man-gente"')) + D(T) +
'<div class="row">' + L.campo("man-fonte", "Quem definiu este prazo", L.sel("man-fonte", f().FONTES, N.fonte)) + L.campo("man-ref", "Onde está escrito", L.inp("man-ref", N.ref, "Ex.: manual, p. 14")) + "</div>" +
L.campo("man-instrucao", "Como fazer", '<textarea id="man-instrucao" rows="2">' + i(N.instrucao) + "</textarea>") + '<div id="man-prev" class="atv-gar" role="status"></div>';
var V = [v(J.voltar)];
if (!M && !R) V.push({ texto: "Excluir", classe: "danger", onClick: function () {
if (E(I)) return;
if (p(O).length) return s([{ campo: "", msg: "Este plano já tem execução registrada em outro aparelho. Encerre em vez de excluir." }], "O plano não foi excluído");
if (!a.confirm("Excluir este plano? Ele ainda não tem nada feito.")) return;
if (Store.excluir(h(), d, O) === false) return s([{ campo: "", msg: t }], "O plano não foi excluído");
w("Plano excluído.", J);
} });
if (R && !S) V.push({ texto: "Encerrar", classe: "", onClick: function () { Z("encerrado", "encerrado", "Plano encerrado. O que foi feito continua no histórico."); } });
V.push(S ? { texto: "Reativar", classe: "primary", onClick: function () { Z("ativo", "reativado", "Plano reativado."); } } : { texto: "Salvar plano", classe: "primary", onClick: function () { Z("ativo", M ? "criado" : "editado", M ? "Plano criado." : "Plano salvo."); } });
UI.modal(M ? "Novo plano de manutenção" : "Plano de manutenção", U, V);
var W = j("modal-bg"); W.addEventListener("input", Y); W.addEventListener("change", Y); Y();
if (M) j(I ? "man-titulo" : "man-ativoId").focus();
function X() {
var _ = {}; ["titulo", "aCada", "unidade", "inicio", "responsavel", "fonte", "ref", "instrucao"].forEach(function ($) { _[$] = k("man-" + $); });
if (u("man-inicio")) _.inicio = "data incompleta"; if (u("man-aCada")) _.aCada = "inválido";
return _;
}
function Y(_) {
if (_ && _.target && _.target.removeAttribute) _.target.removeAttribute("aria-invalid");
var $ = j("man-prev"); if (!$) return;
var aa = y(N, X()); aa.id = O;
var ba = K.proxima(aa, p(O)); $.innerHTML = q(ba) + " <span>" + i(K.texto(ba)) + (ba.estado === "pendente" ? " O plano pode ser salvo assim, mas não gera data." : "") + "</span>";
}
function Z(_, $, aa) {
var ba = X(), ca = K.validarPlano(ba), da = I || g().achar(k("man-ativoId"));
if (!da) ca.erros.unshift({ campo: "ativoId", msg: "Escolha o equipamento." });
if (ca.erros.length) return s(ca.erros, "O plano não foi salvo");
if (E(da)) return;
var ea = M ? {} : n(O);
if (!ea) return s([{ campo: "", msg: "Este plano foi excluído em outro aparelho." }], "O plano não foi salvo");
var fa = K.normalizar(ea), ga = K.normalizar(y(y(ea, ba), y(x(da), { id: O, tipo: "plano", situacao: _ })));
var ha = { titulo: "o que fazer", aCada: "intervalo", unidade: "unidade", inicio: "início", responsavel: "responsável", fonte: "quem definiu", ref: "onde está escrito", instrucao: "como fazer" };
var ia = Object.keys(ha).filter(function (ja) { return fa[ja] !== ga[ja]; }).map(function (ja) { return ha[ja]; });
if ($ === "editado" && !ia.length) { UI.fecharModal(); UI.toast("Nada mudou neste plano.", "ok"); if (J.voltar) J.voltar(); return; }
ga = f().evento(ga, $, g().quem(), M || !ia.length ? "" : "Mudou: " + ia.join(", "), Util.agoraISO());
if (!Store.salvar(h(), d, ga)) return s([{ campo: "", msg: t }], "O plano não foi salvo");
w(aa, J);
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
