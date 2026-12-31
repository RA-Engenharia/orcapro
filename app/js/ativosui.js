/*RA:f45b2597c7614b15f158734958f0ee78:df73b35acb607990369339ad8289ade4*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = "bim_ativos";
var e = "orcapro:tela:ativos:v1";
function f() { return a.Ativos; }
function g() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function h(T) { return Util.esc(T == null ? "" : String(T)); }
function i() { return Util.agoraISO(); }
function j() { try { var T = (typeof Auth !== "undefined" && Auth._usuario) || {}; return T.nome || T.email || "usuário"; } catch (U) { return "usuário"; } }
function k() { return typeof Auth === "undefined" || !Auth.ehAdmin || !!Auth.ehAdmin(); }
function l(T) { return typeof Auth === "undefined" || !Auth.podeModulo || !!Auth.podeModulo(T); }
function m() { if (typeof App !== "undefined" && App.render && App.view !== "bim") App.render(); }
function n(T) { return document.getElementById(T); }
function o(T) { var U = n(T); return U ? String(U.value).trim() : ""; }
b._atvLigado = function () {
try { var T = JSON.parse(localStorage.getItem(e) || "null"); return !!(T && T.ativos === true) && !!f(); } catch (U) { return false; }
};
function p(T) {
if (!T) return false;
if (!T.obraId) return k();
return typeof Auth === "undefined" || !Auth.podeObra || Auth.podeObra(T.obraId);
}
function q(T) {
if (b._bloqueado && b._bloqueado()) return { ok: false, msg: "" };
if (!l("obras") && !l("bim")) return { ok: false, msg: "Seu usuário não tem permissão para mexer nas fichas de equipamento." };
for (var U = 0; U < T.length; U++) if (!p({ obraId: T[U] })) {
return { ok: false, msg: T[U] ? "Seu usuário não acompanha esta obra." : "Ficha sem obra é só do administrador. Escolha a obra." };
}
return { ok: true, msg: "" };
}
function r(T) {
var U = q(T);
if (!U.ok && U.msg) UI.toast(U.msg, "erro");
return !U.ok;
}
function s() { return c.lista(d).filter(p); }
function t() { try { return Store.listar(g(), d) || []; } catch (T) { return []; } }
function u(T) { var U = null; try { U = Store.obter(g(), d, T); } catch (V) {} return p(U) ? U : null; }
function v(T) { if (!T) return null; try { return Store.obter(g(), "obras", T) || null; } catch (U) { return null; } }
function w(T) { if (!T) return null; try { return Store.obter(g(), "fiscal", T) || null; } catch (U) { return null; } }
function x(T, U, V, W) {
return '<div class="field"><label for="' + T + '">' + U + "</label>" + V + (W ? '<small class="muted" id="' + T + '-dica">' + W + "</small>" : "") + "</div>";
}
function y(T, U, V, W) {
return '<input id="' + T + '" type="' + (W || "text") + '"' + (W === "number" ? ' min="0" step="1" inputmode="numeric"' : "") + ' value="' + h(U == null ? "" : U) + '" placeholder="' + h(V || "") + '" autocomplete="off">';
}
function z(T, U) {
return T.map(function (V) { var W = V.id === undefined ? V[0] : V.id, X = V.rotulo === undefined ? V[1] : V.rotulo; return '<option value="' + h(W) + '"' + (String(W) === String(U == null ? "" : U) ? " selected" : "") + ">" + h(X) + "</option>"; }).join("");
}
function A(T, U, V) { return '<select id="' + T + '">' + z(U, V) + "</select>"; }
var B = { vigente: "ok", vencendo: "alerta", vencida: "erro", pendente: "neutro" };
function C(T) {
var U = f();
if (T.estado === "pendente") return T.motivo;
return "Até " + U.dataBR(T.ate) + (T.estado === "vencendo" ? (T.dias === 0 ? " (vence hoje)" : " (faltam " + T.dias + " dia" + (T.dias === 1 ? "" : "s") + ")") : "");
}
function D(T) { return a.Modulo.pilula(f().ESTADOS[T.estado].rotulo, B[T.estado]); }
function E(T) { return [T.pavimento, T.ambiente].filter(Boolean).join(", "); }
function F(T) { T = String(T == null ? "" : T).toLowerCase(); return T.normalize ? T.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : T; }
function G(T) {
var U = f(), V = U.hojeLocal(), W = {};
return T.map(function (X) {
if (X.obraId && W[X.obraId] === undefined) W[X.obraId] = v(X.obraId);
var Y = X.obraId ? W[X.obraId] : null;
return { r: X, g: U.garantia(X, Y, V), falta: U.pendencias(X, { obra: Y, hoje: V }), obra: Y };
});
}
function H(T, U) {
var V = F(U.busca).trim();
return T.filter(function (W) {
var X = W.r;
if (U.estado === "fora") { if (f().ehAtiva(X)) return false; }
else { if (!f().ehAtiva(X)) return false; if (U.estado && W.g.estado !== U.estado) return false; }
if (U.categoria && X.categoria !== U.categoria) return false;
if (U.pav && X.pavimento !== U.pav) return false;
return !V || F([X.nome, X.marca, X.modelo, X.serie, X.pavimento, X.ambiente, X.fornecedorNome, String(X.id).slice(-6) ].join(" ")).indexOf(V) >= 0;
});
}
var I = { vencida: 0, vencendo: 1, pendente: 2, vigente: 3 };
b.abrirAtivos = function (T, U) {
if (!b._atvLigado()) return;
var V = { obraId: T || "", estado: (U && U.estado) || "", categoria: "", pav: "", busca: "" };
if (App.irPara("obras") === false) return;
b._atvTela = V;
m();
var W = n("main"); if (W) W.scrollTop = 0;
};
b.renderAtivos = function () {
var T = f(), U = b._atvTela || {}, V = a.Modulo;
var W = c.lista("obras");
if (U.obraId && U.obraId !== "_sem" && !W.some(function (ma) { return String(ma.id) === String(U.obraId); })) U.obraId = "";
if (U.obraId === "_sem" && !k()) U.obraId = "";
var X = s(), Y = X.filter(function (ma) { return !U.obraId || (U.obraId === "_sem" ? !ma.obraId : String(ma.obraId) === String(U.obraId)); });
var Z = G(Y), _ = Z.filter(function (ma) { return T.ehAtiva(ma.r); });
var $ = { vigente: 0, vencendo: 0, vencida: 0, pendente: 0 };
_.forEach(function (ma) { $[ma.g.estado]++; });
var aa = Z.length - _.length, ba = U.obraId && U.obraId !== "_sem" ? v(U.obraId) : null;
var ca = '<select data-gacao="atv-obra" aria-label="Obra" title="Equipamentos de qual obra"><option value="">Todas as obras</option>' +
W.map(function (ma) { return '<option value="' + h(ma.id) + '"' + (String(ma.id) === String(U.obraId) ? " selected" : "") + ">" + h(ma.nome || "Obra") + "</option>"; }).join("") +
(X.some(function (ma) { return !ma.obraId; }) ? '<option value="_sem"' + (U.obraId === "_sem" ? " selected" : "") + ">Sem obra (obra excluída)</option>" : "") + "</select>";
var da = ['<button type="button" class="btn" data-gacao="atv-voltar">Voltar às obras</button>'];
var ea = ba && _.length && b._atvQrBotao ? b._atvQrBotao(ba) : ''; if (ea) da.push(ea);
if (ba) da.push('<button type="button" class="btn" data-gacao="atv-entrega" title="A garantia que conta da entrega usa esta data">' + (T.dataOk(ba.entregaEm) ? "Entregue em " + T.dataBR(ba.entregaEm) : "Informar a entrega da obra") + "</button>");
var fa = '<div id="atv-tela">' + V.cab({ icone: "obras", titulo: "Equipamentos e garantias",
sub: _.length + " equipamento(s) em uso" + (aa ? " · " + aa + " substituído(s) ou retirado(s)" : ""),
obraHtml: ca, acoes: da, primariaHtml: '<button type="button" class="btn primary" data-gacao="atv-nova">+ Nova ficha</button>' });
if (b._manAbas && Y.length) fa += b._manAbas(U, Y);
if (b._manTela && Y.length && U.aba === "man") return fa + b._manTela(U, Y) + "</div>";
if (!Y.length) {
return fa + c.vazioKit({ icone: "obras", titulo: "Nenhum equipamento registrado", texto: "Bomba, quadro, ar-condicionado, aquecedor: registre o que foi instalado, de quem veio e até quando tem garantia." }) + "</div>";
}
var ga = {}; Y.forEach(function (ma) { if (ma.pavimento) ga[ma.pavimento] = 1; });
var ha = {}; Y.forEach(function (ma) { ha[ma.categoria] = 1; });
fa += V.filtros([
'<div class="field"><label for="atv-busca">Buscar</label><input id="atv-busca" type="search" placeholder="Nome, série, local ou código" value="' + h(U.busca) + '"></div>',
'<div class="field"><label for="atv-f-estado">Garantia</label><select id="atv-f-estado" data-gacao="atv-estado">' + z([["", "Todas"], ["vencendo", "Vencendo"], ["vencida", "Vencida"], ["pendente", "Pendente"], ["vigente", "Em garantia"], ["fora", "Substituídos e retirados"]], U.estado) + "</select></div>",
'<div class="field"><label for="atv-f-cat">Tipo</label><select id="atv-f-cat" data-gacao="atv-cat">' + z([["", "Todos"]].concat(T.CATEGORIAS.filter(function (ma) { return ha[ma.id]; }).map(function (ma) { return [ma.id, ma.rotulo]; })), U.categoria) + "</select></div>",
Object.keys(ga).length > 1 ? '<div class="field"><label for="atv-f-pav">Pavimento</label><select id="atv-f-pav" data-gacao="atv-pav">' + z([["", "Todos"]].concat(Object.keys(ga).sort().map(function (ma) { return [ma, ma]; })), U.pav) + "</select></div>" : ""
]);
fa += V.kpis([
{ rotulo: "Em garantia", valor: $.vigente, tom: $.vigente ? "pos" : "" }, { rotulo: "Vencendo em " + T.AVISO_DIAS + " dias", valor: $.vencendo, tom: $.vencendo ? "alerta" : "" },
{ rotulo: "Vencida", valor: $.vencida, tom: $.vencida ? "neg" : "" }, { rotulo: "Pendente", valor: $.pendente, sub: "falta prazo, data ou fonte" }]);
var ia = H(Z, U);
ia.sort(function (ma, na) { return I[ma.g.estado] - I[na.g.estado] || (ma.g.ate < na.g.ate ? -1 : ma.g.ate > na.g.ate ? 1 : 0) || String(ma.r.nome).localeCompare(String(na.r.nome), "pt-BR", { numeric: true }); });
if (!ia.length) return fa + V.vazio({ titulo: "Nenhum equipamento com estes filtros", acaoHtml: '<button type="button" class="btn" data-gacao="atv-limpar">Limpar filtros</button>' }) + "</div>";
var ja = 300, ka = !U.tudo && ia.length > ja;
var la = '<table class="tbl atv-tab"><thead><tr><th>Equipamento</th><th>Local</th><th>Marca e modelo</th><th>Garantia</th><th>O que falta</th><th><span class="atv-sr">Ações</span></th></tr></thead><tbody>' +
(ka ? ia.slice(0, ja) : ia).map(function (ma) { return J(ma, !U.obraId); }).join("") + "</tbody></table>" +
(ka ? '<p style="text-align:center"><button type="button" class="btn" data-gacao="atv-tudo">Ver todos os ' + ia.length + "</button></p>" : "");
return fa + V.secao({ titulo: "Equipamentos", corpoHtml: la }) + "</div>";
};
function J(T, U) {
var V = T.r, W = f(), X = W.ehAtiva(V);
return '<tr data-atv="' + h(V.id) + '"><td data-r="Equipamento"><b>' + h(V.nome) + "</b>" + (V.qtd > 1 ? " (" + V.qtd + " peças)" : "") +
'<div class="muted">' + h(W.rotulo(W.CATEGORIAS, V.categoria)) + (U ? " · " + h((T.obra && T.obra.nome) || V.obraNome || "Sem obra") : "") + "</div></td>" +
'<td data-r="Local">' + (h(E(V)) || "—") + '</td><td data-r="Marca e modelo">' + (h([V.marca, V.modelo].filter(Boolean).join(" ")) || "—") + "</td>" +
'<td data-r="Garantia">' + (X ? D(T.g) : a.Modulo.pilula(W.rotulo(W.SITUACOES, V.situacao), "neutro")) + '<div class="muted">' + h(C(T.g)) + "</div></td>" +
'<td data-r="O que falta">' + (X && T.falta.length ? '<span title="' + h(T.falta.join("\n")) + '">' + T.falta.length + " " + (T.falta.length === 1 ? "item" : "itens") + "</span>" : "—") + "</td>" +
'<td class="atv-ac"><button type="button" class="btn sm" data-gacao="atv-ficha" data-id="' + h(V.id) + '" aria-label="Abrir a ficha de ' + h(V.nome) + '">Abrir</button></td></tr>';
}
var K = { obraId: "obra", nome: "nome", categoria: "tipo", qtd: "quantidade", situacao: "situação", pavimento: "pavimento", ambiente: "ambiente", marca: "marca", modelo: "modelo", serie: "série", fornecedorId: "fornecedor",
notaId: "nota", notaItem: "item da nota", instaladoEm: "instalação", instaladoPor: "instalador", garantiaMeses: "prazo da garantia", garantiaBase: "base da garantia", garantiaInicio: "início da garantia", garantiaFonte: "fonte da garantia",
garantiaRef: "referência da garantia", docIds: "documentos", obs: "observação", chaves: "peça do modelo" };
function L(T, U) {
U = U || {};
var V = f(), W = !T.id, X = V.normalizar(T), Y = { notaId: X.notaId, notaItem: X.notaItem, docIds: X.docIds.slice(), chaves: X.chaves.slice() };
var Z = c.lista("obras"), _ = c.lista("fornecedores").slice().sort(function (qa, ra) { return String(qa.nome).localeCompare(String(ra.nome), "pt-BR"); });
var $ = [["", "— escolha a obra —"]].concat(Z.map(function (qa) { return [qa.id, qa.nome || "Obra"]; }));
if (X.obraId && !Z.some(function (qa) { return qa.id === X.obraId; })) $.push([X.obraId, X.obraNome || "Obra não encontrada"]);
var aa = [["", "—"]].concat(_.map(function (qa) { return [qa.id, qa.nome]; }));
if (X.fornecedorId && !_.some(function (qa) { return qa.id === X.fornecedorId; })) aa.push([X.fornecedorId, (X.fornecedorNome || "Fornecedor") + " (cadastro excluído)"]);
var ba = X.situacao === "substituido" ? [["substituido", "Substituído"]] : [["ativo", "Em uso"], ["retirado", "Retirado"]];
var ca = '<datalist id="atv-pavs">' + M("pavimento", X.obraId) + '</datalist><datalist id="atv-ambs">' + M("ambiente", X.obraId) + "</datalist>";
var da = '<div id="atv-erros" role="alert"></div>' +
'<fieldset class="atv-bloco"><legend>O que é</legend><div class="row">' + x("atv-nome", "Nome *", y("atv-nome", X.nome, "Ex.: Bomba de recalque 1")) + x("atv-categoria", "Tipo", A("atv-categoria", V.CATEGORIAS, X.categoria)) + "</div>" +
'<div class="row">' + x("atv-obraId", "Obra", A("atv-obraId", $, X.obraId)) + x("atv-pavimento", "Pavimento", y("atv-pavimento", X.pavimento, "Ex.: Cobertura").replace("<input", '<input list="atv-pavs"')) +
x("atv-ambiente", "Ambiente", y("atv-ambiente", X.ambiente, "Ex.: Casa de máquinas").replace("<input", '<input list="atv-ambs"')) + "</div>" +
'<div class="row">' + x("atv-marca", "Marca", y("atv-marca", X.marca)) + x("atv-modelo", "Modelo", y("atv-modelo", X.modelo)) + x("atv-serie", "Número de série", y("atv-serie", X.serie)) + "</div>" +
'<div class="row">' + x("atv-qtd", "Peças iguais nesta ficha", y("atv-qtd", X.qtd, "", "number")) + (W ? "" : x("atv-situacao", "Situação", A("atv-situacao", ba, X.situacao))) + "</div>" + ca + "</fieldset>" +
'<fieldset class="atv-bloco"><legend>Compra e garantia</legend><div class="row">' + x("atv-fornecedorId", "Fornecedor", A("atv-fornecedorId", aa, X.fornecedorId)) + x("atv-instaladoEm", "Instalado em", y("atv-instaladoEm", X.instaladoEm, "", "date")) +
x("atv-instaladoPor", "Instalado por", y("atv-instaladoPor", X.instaladoPor, "Empresa ou pessoa")) + "</div>" +
'<div class="field"><span class="atv-rot">Nota fiscal</span><div id="atv-nota"></div></div>' +
'<div class="row">' + x("atv-garantiaMeses", "Garantia (meses)", y("atv-garantiaMeses", X.garantiaMeses || "", "Ex.: 12", "number")) + x("atv-garantiaBase", "Conta a partir de", A("atv-garantiaBase", V.BASES, X.garantiaBase)) +
x("atv-garantiaInicio", "Início", y("atv-garantiaInicio", X.garantiaInicio, "", "date")) + "</div>" +
'<div class="row">' + x("atv-garantiaFonte", "Quem dá este prazo", A("atv-garantiaFonte", V.FONTES, X.garantiaFonte)) + x("atv-garantiaRef", "Onde está escrito", y("atv-garantiaRef", X.garantiaRef, "Ex.: certificado, p. 2")) + "</div>" +
'<div id="atv-garantia" class="atv-gar" role="status"></div></fieldset>' +
(b._manFicha ? '<fieldset class="atv-bloco"><legend>Manutenção</legend><div id="atv-man">' + (W ? '<p class="muted">Salve a ficha para cadastrar a manutenção.</p>' : "") + "</div></fieldset>" : "") +
'<fieldset class="atv-bloco"><legend>Documentos e observação</legend><div id="atv-docs"></div>' + x("atv-obs", "Observação", '<textarea id="atv-obs" rows="2">' + h(X.obs) + "</textarea>") + "</fieldset>" +
(W || !X.hist.length ? "" : '<details class="atv-hist"><summary>Histórico (' + X.hist.length + ")</summary><ul>" + X.hist.slice().reverse().map(function (qa) {
return "<li><b>" + h(qa.acao) + "</b> por " + h(qa.por || "—") + ", " + h(qa.em ? new Date(qa.em).toLocaleString("pt-BR") : "—") + (qa.detalhe ? '<div class="muted">' + h(qa.detalhe) + "</div>" : "") + "</li>"; }).join("") + "</ul></details>");
var ea = [{ texto: "Cancelar", classe: "ghost", onClick: function () {
if (UI.temTrabalhoNaoSalvo() && !a.confirm("Descartar o que foi preenchido nesta ficha?")) return;
UI.fecharModal(); } }];
if (!W) {
ea.push({ texto: "Excluir", classe: "danger", onClick: function () { fa(function () { Q(X.id); }); } });
if (V.ehAtiva(X)) ea.push({ texto: "Substituir", classe: "", onClick: function () { fa(function () { P(X.id, U); }); } });
}
ea.push({ texto: "Salvar ficha", classe: "primary", onClick: function () { pa(); } });
UI.modal(U.substitui ? "Substituir " + U.substitui.nome : W ? "Nova ficha de equipamento" : "Ficha do equipamento", da, ea);
function fa(qa) { if (UI.temTrabalhoNaoSalvo() && !a.confirm("Há mudança não salva nesta ficha. Continuar sem salvar?")) return; qa(); }
function ga() { var qa = n("modal-bg"); if (qa) qa._tocado = true; }
function ha() {
var qa = {};
["nome", "categoria", "obraId", "pavimento", "ambiente", "marca", "modelo", "serie", "qtd", "fornecedorId", "instaladoEm", "instaladoPor", "garantiaMeses", "garantiaBase", "garantiaInicio", "garantiaFonte", "garantiaRef", "obs"].forEach(function (sa) { qa[sa] = o("atv-" + sa); });
if (n("atv-situacao")) qa.situacao = o("atv-situacao");
["instaladoEm", "garantiaInicio"].forEach(function (sa) { var ta = n("atv-" + sa); if (ta && ta.validity && ta.validity.badInput) qa[sa] = "data incompleta"; });
["qtd", "garantiaMeses"].forEach(function (sa) { var ta = n("atv-" + sa); if (ta && ta.validity && ta.validity.badInput) qa[sa] = "inválido"; });
var ra = _.filter(function (sa) { return sa.id === qa.fornecedorId; })[0];
if (!qa.fornecedorId) qa.fornecedorNome = ""; else if (ra) qa.fornecedorNome = ra.nome || "";
qa.notaId = Y.notaId; qa.notaItem = Y.notaItem; qa.docIds = Y.docIds.slice(); qa.chaves = Y.chaves.slice();
return qa;
}
function ia() {
var qa = ha(), ra = v(qa.obraId), sa = n("atv-garantia"), ta = n("atv-garantiaInicio"); if (!sa || !ta) return;
var ua = qa.garantiaBase === "entrega" && !!ra;
ta.disabled = ua;
if (ua) ta.value = V.dataOk(ra.entregaEm) ? ra.entregaEm : "";
var va = V.garantia(V.normalizar(qa), ra, V.hojeLocal());
sa.innerHTML = D(va) + " <span>" + h(C(va)) + (ua && !V.dataOk(ra.entregaEm) ? " Informe na lista, em “Informar a entrega da obra”." : "") + "</span>";
}
var ja = "", ka = false;
function la() {
var qa = n("atv-nota"); if (!qa) return;
var ra = w(Y.notaId), sa = l("fiscal");
if (Y.notaId && !ka) {
var ta = ra ? Util.arr(ra.itens).filter(function (za, Aa) { return +(za && za.numero || Aa + 1) === +Y.notaItem; })[0] : null;
qa.innerHTML = "<div>" + (ra ? "<b>NF " + h(ra.numero || "s/n") + "</b> · " + h(ra.parceiro || "—") + (V.dataOk(ra.dataEmissao) ? " · emitida em " + V.dataBR(ra.dataEmissao) : "") : "<b>Nota não encontrada.</b> Ela pode ter sido excluída do Fiscal.") +
(ta ? '<div class="muted">Item ' + Y.notaItem + ": " + h(ta.descricao || "") + "</div>" : ra && !Y.notaItem ? '<div class="muted">Nenhum item escolhido.</div>' : "") + "</div>" +
'<div class="atv-bts">' + (sa ? '<button type="button" class="btn sm" data-atv-n="trocar">' + (Y.notaItem ? "Trocar" : "Escolher o item") + '</button><button type="button" class="btn sm ghost" data-atv-n="tirar">Desligar a nota</button>' : "") +
(ra && V.dataOk(ra.dataEmissao) ? '<button type="button" class="btn sm ghost" data-atv-n="data">Usar ' + V.dataBR(ra.dataEmissao) + " como início da garantia</button>" : "") + "</div>";
} else if (!sa) {
qa.innerHTML = '<p class="muted">Ligar a nota é de quem tem o módulo Fiscal.</p>';
} else if (!ka) {
qa.innerHTML = '<button type="button" class="btn sm" data-atv-n="abrir">Escolher nota</button>';
} else if (Y.notaId && ra) {
var ua = Util.arr(ra.itens), va = Util.num(ra.itensTruncados);
qa.innerHTML = '<div class="atv-esc"><b>NF ' + h(ra.numero || "s/n") + ": qual item?</b>" + (va > 0 ? '<p class="atv-av">Esta nota tem ' + va + " item(ns) que não foram importados. Se o seu não aparecer, ligue só a nota.</p>" : "") +
'<div class="atv-ops">' + (ua.length ? ua.map(function (za, Aa) { var Ba = +(za && za.numero || Aa + 1); return '<button type="button" data-atv-item="' + Ba + '"' + (Ba === +Y.notaItem ? ' class="on"' : "") + ">" + Ba + ". " + h(za.descricao || "sem descrição") + "</button>"; }).join("") : '<p class="muted">Esta nota não tem itens importados.</p>') + "</div>" +
'<div class="atv-bts"><button type="button" class="btn sm" data-atv-n="so-nota">Ligar só a nota</button><button type="button" class="btn sm ghost" data-atv-n="outra">Escolher outra nota</button></div></div>';
} else {
var wa = o("atv-obraId"), xa = F(ja).trim();
var ya = c.lista("fiscal").filter(function (za) { return za && za.tipo !== "saida" && za.status !== "cancelada"; }).map(function (za) {
return { n: za, da: !!wa && (za.obraId === wa || Util.arr(za.itens).some(function (Aa) { return Aa && Aa.obraId === wa; })) }; })
.filter(function (za) { return !xa || F([za.n.numero, za.n.parceiro].concat(Util.arr(za.n.itens).map(function (Aa) { return Aa && Aa.descricao; })).join(" ")).indexOf(xa) >= 0; });
ya.sort(function (za, Aa) { return (Aa.da ? 1 : 0) - (za.da ? 1 : 0) || String(Aa.n.dataEmissao || "").localeCompare(String(za.n.dataEmissao || "")); });
qa.innerHTML = '<div class="atv-esc"><label for="atv-nota-q">Procurar nota por número, fornecedor ou item</label><input id="atv-nota-q" type="search" value="' + h(ja) + '" autocomplete="off"><div class="atv-ops">' +
(ya.length ? ya.slice(0, 40).map(function (za) { return '<button type="button" data-atv-nf="' + h(za.n.id) + '">NF ' + h(za.n.numero || "s/n") + " · " + h(za.n.parceiro || "—") + (V.dataOk(za.n.dataEmissao) ? " · " + V.dataBR(za.n.dataEmissao) : "") + (za.da ? " · desta obra" : "") + "</button>"; }).join("") +
(ya.length > 40 ? '<p class="muted">Mostrando 40 de ' + ya.length + ". Procure para achar as outras.</p>" : "") : '<p class="muted">Nenhuma nota de entrada encontrada.</p>') + "</div>" +
'<div class="atv-bts"><button type="button" class="btn sm ghost" data-atv-n="fechar">Fechar</button></div></div>';
}
}
function ma() {
var qa = n("atv-docs"); if (!qa) return;
if (!l("documentos")) { qa.innerHTML = '<p class="muted">' + (Y.docIds.length ? Y.docIds.length + " documento(s) ligado(s). " : "") + "Ver e ligar documentos é de quem tem o módulo Documentos da obra.</p>"; return; }
var ra = o("atv-obraId"), sa = c.lista("obra_docs"), ta = {}; sa.forEach(function (va) { ta[va.id] = va; });
var ua = sa.filter(function (va) { return ra && va.obraId === ra && va.situacao !== "cancelado" && Y.docIds.indexOf(va.id) < 0; });
ua.sort(function (va, wa) { function xa(ya) { return ya.tipo === "manual" || ya.tipo === "termo_garantia" ? 0 : 1; } return xa(va) - xa(wa) || String(va.titulo).localeCompare(String(wa.titulo), "pt-BR"); });
qa.innerHTML = (Y.docIds.length ? '<ul class="atv-doc">' + Y.docIds.map(function (va) { var wa = ta[va];
return "<li><span>" + (wa ? h(wa.titulo || "Documento") + ' <span class="muted">· ' + h(DocObra.rotuloTipo(wa.tipo)) + "</span>" : "Documento excluído do arquivo da obra") + "</span>" + (wa ? '<button type="button" class="btn sm ghost" data-gacao="dob-abrir" data-id="' + h(va) + '">Abrir</button>' : "") +
'<button type="button" class="btn sm ghost" data-atv-doc="' + h(va) + '">Desligar</button></li>'; }).join("") + "</ul>" : "") +
(ua.length ? '<div class="field"><label for="atv-doc-novo">Ligar manual, termo de garantia ou outro documento</label><select id="atv-doc-novo">' + z([["", "— escolha —"]].concat(ua.map(function (va) { return [va.id, (va.titulo || "Documento") + " · " + DocObra.rotuloTipo(va.tipo)]; })), "") + "</select></div>"
: '<p class="muted">' + (ra ? "Nenhum outro documento guardado nesta obra. Guarde o PDF em Documentos da obra e ligue aqui." : "Escolha a obra para ligar os documentos dela.") + "</p>");
}
var na = n("modal-bg");
na.addEventListener("input", function (qa) {
if (qa.target.id === "atv-nota-q") { ja = qa.target.value; clearTimeout(na._atvT); na._atvT = setTimeout(function () { la(); var ra = n("atv-nota-q"); if (ra) { ra.focus(); ra.setSelectionRange(ra.value.length, ra.value.length); } }, 250); return; }
ia();
});
na.addEventListener("change", function (qa) {
if (qa.target.id === "atv-obraId") { ma(); if (ka) la(); }
if (qa.target.id === "atv-doc-novo" && qa.target.value) { Y.docIds.push(qa.target.value); ma(); }
ia();
});
na.addEventListener("click", function (qa) {
var ra = qa.target.closest ? qa.target.closest("[data-atv-n],[data-atv-nf],[data-atv-item],[data-atv-doc]") : null; if (!ra) return;
var sa = ra.getAttribute("data-atv-n"), ta = ra.getAttribute("data-atv-nf"), ua = ra.getAttribute("data-atv-item"), va = ra.getAttribute("data-atv-doc");
if (va) { Y.docIds = Y.docIds.filter(function (ya) { return ya !== va; }); ga(); ma(); return; }
if (ta) { Y.notaId = ta; Y.notaItem = 0; ga(); }
else if (ua) { Y.notaItem = +ua; ka = false; ga(); }
else if (sa === "abrir" || sa === "trocar") ka = true;
else if (sa === "outra") { Y.notaId = ""; Y.notaItem = 0; ga(); }
else if (sa === "so-nota") { Y.notaItem = 0; ka = false; ga(); }
else if (sa === "fechar") ka = false;
else if (sa === "tirar") { Y.notaId = ""; Y.notaItem = 0; ka = false; ga(); }
else if (sa === "data") { var wa = w(Y.notaId); n("atv-garantiaBase").value = "nota"; n("atv-garantiaInicio").value = wa.dataEmissao; ga(); ia(); return; }
la();
var xa = n("atv-nota-q") || document.querySelector("#atv-nota button"); if (xa) xa.focus();
});
la(); ma(); ia();
if (!W && b._manFicha) b._manFicha(n("atv-man"), X, { sair: fa, reabrir: function () { O(X.id, U); }, aoSalvar: U.aoSalvar });
if (!X.nome) n("atv-nome").focus();
function oa(qa) {
var ra = n("atv-erros"); if (!ra) return;
Array.prototype.forEach.call(document.querySelectorAll("#modal-bg [aria-invalid]"), function (ta) { ta.removeAttribute("aria-invalid"); });
ra.innerHTML = qa.length ? a.Modulo.aviso({ tom: "erro", titulo: "A ficha não foi salva", textoHtml: "<span>" + qa.map(function (ta) { return h(ta.msg); }).join("<br>") + "</span>" }) : "";
qa.forEach(function (ta) { var ua = n("atv-" + ta.campo); if (ua) ua.setAttribute("aria-invalid", "true"); });
var sa = qa.length && n("atv-" + qa[0].campo); if (sa && sa.focus) sa.focus(); else if (qa.length) ra.scrollIntoView({ block: "nearest" });
}
function pa() {
var qa = ha(), ra = null;
if (r([X.obraId].filter(function () { return !W; }).concat([qa.obraId]))) return;
if (!W) {
ra = u(X.id);
if (!ra) return oa([{ campo: "", msg: "Esta ficha foi excluída em outro aparelho." }]);
}
var sa = {}, ta; for (ta in (ra || T)) if (Object.prototype.hasOwnProperty.call(ra || T, ta)) sa[ta] = (ra || T)[ta];
var ua = V.normalizar(sa);
for (ta in qa) if (Object.prototype.hasOwnProperty.call(qa, ta)) sa[ta] = qa[ta];
if (W) sa.id = Util.uid("bia");
var va = t().filter(function (Da) { return qa.obraId && Da.obraId === qa.obraId; }); if (U.substitui) va = va.filter(function (Da) { return Da.id !== U.substitui.id; });
var wa = V.validar(sa, { fichas: va, nota: w(qa.notaId) });
if (!wa.ok) return oa(wa.erros);
var xa = v(qa.obraId);
sa = V.normalizar(sa);
if (xa) sa = V.congelarEntrega(sa, xa);
var ya, za;
if (U.substitui) {
var Aa = u(U.substitui.id); if (!Aa) return oa([{ campo: "", msg: "A ficha antiga foi excluída em outro aparelho." }]);
var Ba = V.substituir(Aa, sa, { por: j(), em: i() }); if (!Ba.ok) return oa([{ campo: "", msg: Ba.motivo }]);
sa = Ba.nova; ya = Store.salvarVarios(g(), d, [Ba.antiga, Ba.nova]) === 2; za = "Substituição registrada. A ficha antiga ficou no histórico." + (b._manContar && b._manContar(Ba.antiga.id) ? " Cadastre a manutenção da nova pelo manual dela." : "");
} else {
var Ca = Object.keys(K).filter(function (Da) { return JSON.stringify(ua[Da]) !== JSON.stringify(sa[Da]); }).map(function (Da) { return K[Da]; });
if (!W && !Ca.length) { UI.fecharModal(); UI.toast("Nada mudou nesta ficha.", "ok"); return; }
sa = V.evento(sa, W ? "criada" : "editada", j(), W ? "" : "Mudou: " + Ca.join(", "), i());
ya = !!Store.salvar(g(), d, sa); za = W ? "Ficha criada." : "Ficha salva.";
}
if (!ya) return oa([{ campo: "", msg: "O navegador recusou a gravação (armazenamento cheio ou bloqueado). O que você preencheu continua aqui: libere espaço e salve de novo." }]);
if (!W && b._manSeguirObra && !b._manSeguirObra(sa)) UI.toast("A ficha foi salva, mas a manutenção dela continuou na obra anterior. Salve a ficha de novo.", "erro");
UI.fecharModal(); UI.toast(za, "ok"); m();
if (U.aoSalvar) U.aoSalvar(sa);
}
}
function M(T, U) {
var V = {}; s().forEach(function (W) { if ((!U || W.obraId === U) && W[T]) V[W[T]] = 1; });
return Object.keys(V).sort().map(function (W) { return '<option value="' + h(W) + '"></option>'; }).join("");
}
function N(T, U) {
var V = T || {}, W = b._atvTela || {}, X = c.lista("obras");
if (!V.obraId) V.obraId = W.obraId && W.obraId !== "_sem" ? W.obraId : X.length === 1 ? X[0].id : "";
if (!X.length) { UI.toast("Cadastre a obra primeiro: a ficha é do equipamento instalado nela.", "erro"); return; }
L(V, U);
}
function O(T, U) {
var V = u(T);
if (!V) { UI.toast("Ficha não encontrada. Ela pode ter sido excluída em outro aparelho.", "erro"); m(); return; }
L(V, U);
}
function P(T, U) {
var V = u(T); if (!V) { UI.toast("Ficha não encontrada.", "erro"); return; }
L({ nome: V.nome, categoria: V.categoria, qtd: V.qtd, obraId: V.obraId, obraNome: V.obraNome, pavimento: V.pavimento, ambiente: V.ambiente, chaves: V.chaves }, { substitui: V, aoSalvar: U && U.aoSalvar });
}
function Q(T) {
var U = u(T), V = b._manContar ? b._manContar(T) : 0; if (!U) return;
var W = [{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (f().ehAtiva(U)) W.push({ texto: "Marcar como retirado", classe: "primary", onClick: function () {
var X = u(T); if (!X || r([X.obraId])) return;
X = f().evento(X, "retirado", j(), "", i()); X.situacao = "retirado";
if (!Store.salvar(g(), d, f().normalizar(X))) { UI.toast("Não consegui gravar: o armazenamento do navegador recusou. Nada mudou.", "erro"); return; }
UI.fecharModal(); UI.toast("Marcado como retirado. O histórico continua guardado.", "ok"); m();
} });
W.push({ texto: "Excluir a ficha", classe: "danger", onClick: function () {
var X = u(T); if (!X) { UI.fecharModal(); m(); return; }
if (r([X.obraId])) return;
if (Store.excluir(g(), d, T) === false) { UI.toast("Não consegui excluir: o armazenamento do navegador recusou.", "erro"); return; }
if (b._manExcluirDo) b._manExcluirDo(X);
UI.fecharModal(); UI.toast("Ficha excluída.", "ok"); m();
} });
UI.modal("Excluir a ficha?", "<p>A ficha de <b>" + h(U.nome) + "</b> some em todos os aparelhos, com a garantia e o histórico" + (V ? ", e também " + (V === 1 ? "1 registro" : V + " registros") + " de manutenção" : "") + ". Não pode ser desfeito.</p>" +
(f().ehAtiva(U) ? "<p>Se o equipamento saiu do lugar, marque como retirado: ele sai da lista e o histórico fica.</p>" : ""), W);
}
function R() {
var T = b._atvTela || {}, U = v(T.obraId), V = f(); if (!U) return;
UI.modal("Entrega da obra", "<p>Dia em que <b>" + h(U.nome) + "</b> foi entregue ao cliente. As garantias que contam da entrega usam esta data.</p>" + x("atv-entregaEm", "Entregue em", y("atv-entregaEm", V.dataOk(U.entregaEm) ? U.entregaEm : "", "", "date"), "Deixe em branco se ainda não foi entregue."), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
if (!l("obras") || r([U.id])) return;
var W = n("atv-entregaEm"), X = o("atv-entregaEm");
if ((W.validity && W.validity.badInput) || (X && !V.dataOk(X))) { UI.toast("Esta data não existe. Confira o dia e o mês.", "erro"); W.focus(); return; }
var Y = v(U.id); if (!Y) return;
Y.entregaEm = X;
if (!Store.salvar(g(), "obras", Y)) { UI.toast("Não consegui gravar: o armazenamento do navegador recusou.", "erro"); return; }
UI.fecharModal(); UI.toast(X ? "Entrega registrada em " + V.dataBR(X) + "." : "Data de entrega retirada.", "ok"); m();
} }]);
}
function S(T) { return function (U) { if (!b._atvTela) return; b._atvTela[T] = (U && U.value) || ""; m(); }; }
b.registrarAcoes("obras", {
"atv-abrir": function (T) { b.abrirAtivos(T && T.id); },
"atv-vencendo": function () { b.abrirAtivos("", { estado: "vencendo" }); },
"atv-voltar": function () { b._atvTela = null; m(); },
"atv-obra": function (T) { if (!b._atvTela) return; b._atvTela.obraId = (T && T.value) || ""; b._atvTela.pav = ""; m(); },
"atv-estado": S("estado"), "atv-cat": S("categoria"), "atv-pav": S("pav"),
"atv-limpar": function () { var T = b._atvTela; if (!T) return; T.estado = T.categoria = T.pav = T.busca = ""; m(); },
"atv-tudo": function () { if (b._atvTela) { b._atvTela.tudo = true; m(); } },
"atv-nova": function () { N(); },
"atv-ficha": function (T) { O(T && T.id); },
"atv-entrega": function () { R(); }
});
b.registrarWire("obras", function () {
if (b._manWire) b._manWire();
var T = n("atv-busca"); if (!T) return;
var U = null;
T.oninput = function () {
clearTimeout(U);
U = setTimeout(function () {
if (!b._atvTela || !n("atv-busca")) return;
b._atvTela.busca = T.value; m();
var V = n("atv-busca"); if (V) { V.focus(); V.setSelectionRange(V.value.length, V.value.length); }
}, 300);
};
});
b._atvAvisos = function () {
if (!b._atvLigado()) return [];
return G(s().filter(f().ehAtiva)).filter(function (T) { return T.g.estado === "vencendo"; }).map(function (T) {
return { id: T.r.id, nome: T.r.nome, obraNome: (T.obra && T.obra.nome) || T.r.obraNome, estado: T.g.estado, ate: T.g.ate, dias: T.g.dias };
});
};
b._atv = { fichas: s, todas: t, achar: u, nova: N, abrir: O, podeGravar: q, barrado: r, quem: j, ENT: d, campos: { campo: x, inp: y, sel: A } };
})(typeof window !== "undefined" ? window : this);
