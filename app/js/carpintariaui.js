/*RA:9e63e1cba0884716b41113b9bfc3d02b:0d96a0d739920895bf915e183a88a330*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = a.Carpintaria;
var e = "carp_param";
var f = "carp_madeiras";
var g = "carp_mo";
var h = "carp_custos";
var i = "carp_propostas";
var j = "carp_parceiros";
function k() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function l(U) { return Util.esc(U == null ? "" : String(U)); }
function m(U) { return U == null ? "—" : Util.fmtMoeda(U); }
function n(U) { return U == null ? "—" : Util.fmtNum(U, 2); }
function o() {
var U = new Date();
return U.getFullYear() + "-" + ("0" + (U.getMonth() + 1)).slice(-2) + "-" + ("0" + U.getDate()).slice(-2);
}
function p() {
var U = c.lista(e);
return d.parametros(U.length ? U[0] : null);
}
function q() {
var U = c.lista(e);
return U.length ? U[0] : { id: "carp-param" };
}
function r() {
return {
madeiras: c.lista(f), servicos: c.lista(g),
custos: c.lista(h), parametros: q()
};
}
b._carpAba = "propostas";
b._carpProp = null;
b.renderCarpintaria = function () {
if (this._carpProp) return this._carpEditor();
var U = [
["propostas", "Propostas"],
["madeiras", "Madeiras"],
["mo", "Mão de obra"],
["custos", "Custos"],
["parceiros", "Parceiros"],
["param", "Parâmetros"]
];
var V = this._carpAba;
var W = V === "madeiras" ? ["carp-nova-madeira", "Nova madeira"]
: V === "mo" ? ["carp-novo-mo", "Novo serviço"]
: V === "custos" ? ["carp-novo-custo", "Novo custo"]
: V === "parceiros" ? ["carp-novo-parceiro", "Novo parceiro"]
: V === "propostas" ? ["carp-nova-proposta", "Nova proposta"] : null;
var X = {};
U.forEach(function (Z) { X[Z[0]] = Z[1]; });
var Y = a.Modulo.cab({ icone: "regua", titulo: "Carpintaria", sub: "Propostas de deck e madeira: " + (X[V] || "Propostas").toLowerCase(),
primariaHtml: W ? '<button class="btn primary" data-gacao="' + W[0] + '">+ ' + W[1] + "</button>" : "" });
Y += s();
Y += a.Modulo.abas(U.map(function (Z) {
return { rotulo: Z[1], ativa: Z[0] === V, attrs: 'data-gacao="carp-aba" data-aba="' + Z[0] + '"' };
}));
if (V === "madeiras") return Y + t();
if (V === "mo") return Y + u();
if (V === "custos") return Y + v();
if (V === "parceiros") return Y + P();
if (V === "param") return Y + z();
return Y + A();
};
function s() {
var U = d.validarParametros(q());
if (!U.length) return "";
return a.Modulo.aviso({ tom: "alerta", titulo: U.length + " parâmetro(s) por preencher",
texto: "A proposta não fecha sem eles.",
acaoHtml: '<button class="btn sm" data-gacao="carp-aba" data-aba="param">Abrir Parâmetros</button>' });
}
function t() {
var U = c.lista(f);
if (!U.length) return c.vazioKit({ icone: "regua", titulo: "Nenhuma madeira cadastrada" });
var V = {};
c.lista("fornecedores").forEach(function (X) { V[X.id] = X.nome || X.razaoSocial || X.id; });
var W = '<table class="tbl"><thead><tr><th>Espécie</th><th>Aplicação</th><th>Dimensão</th><th>Un.</th>'
+ '<th>Fornecedores e preços de compra</th></tr></thead><tbody>';
U.forEach(function (X) {
var Y = d.fornecedoresDe(X).map(function (Z) {
var _ = d.precoFornecedor(X, Z);
return '<span class="g-pill" style="color:var(--aco);margin-right:6px">'
+ l(V[Z] || "(fornecedor removido)") + " · " + m(_.valor)
+ (_.data ? ' <span class="muted">' + l(Util.fmtDia(_.data)) + "</span>" : "") + "</span>";
}).join("");
W += '<tr><td style="cursor:pointer" data-gacao="carp-editar-madeira" data-id="' + X.id + '"><b>' + l(X.especie) + "</b></td>"
+ "<td>" + l(X.aplicacao || "—") + "</td><td>" + l(X.dimensao || "—") + "</td><td>" + l(X.unidade || "—") + "</td>"
+ "<td>" + (Y || '<span class="muted">sem preço — a proposta não fecha com este item</span>') + "</td></tr>";
});
return a.Modulo.secao({ corpoHtml: W + "</tbody></table>" });
}
b.carpFormMadeira = function (U) {
U = U || {};
var V = c.lista("fornecedores");
var W = Util.arr(U.precos);
W = W.slice();
W.push({ fornecedorId: "", valor: "", data: o() });
W.push({ fornecedorId: "", valor: "", data: o() });
var X =
'<div class="row">' + c.campo("Espécie *", c.inp("cm-esp", U.especie, "Itaúba, Cumaru, Garapeira…"))
+ c.campo("Aplicação", c.inp("cm-apl", U.aplicacao, "Deck, Forro, Ripado, Caibro"))
+ c.campo("Dimensão", c.inp("cm-dim", U.dimensao, "2x10, 5x5…")) + "</div>"
+ '<div class="row">' + c.campo("Unidade *", c.sel("cm-un", c.opts([["m2", "m² (deck)"], ["m", "metro linear (forro, ripado, caibro)"], ["un", "unidade"], ["pc", "peça"]], U.unidade || "m2"))) + "</div>"
+ '<p class="muted" style="margin:14px 0 6px">Preço de <b>compra</b> por fornecedor. A proposta congela o preço do dia e o fornecedor escolhido — mudar aqui não mexe em proposta já fechada.</p>'
+ '<table class="tbl"><thead><tr><th>Fornecedor</th><th>Preço de compra (R$)</th><th>Data</th></tr></thead><tbody>'
+ W.map(function (Y, Z) {
return "<tr><td>" + c.sel("cm-f" + Z, c.optsRec(V, "nome", Y.fornecedorId, "— escolha —")) + "</td>"
+ "<td>" + c.inp("cm-v" + Z, Y.valor) + "</td>"
+ "<td>" + c.inp("cm-d" + Z, Y.data || o(), "", "date") + "</td></tr>";
}).join("") + "</tbody></table>";
this._modalForm(f, U, "Madeira", X, function (Y) {
Y.especie = c.v("cm-esp");
if (!Y.especie) { UI.toast("Informe a espécie.", "erro"); return false; }
Y.aplicacao = c.v("cm-apl"); Y.dimensao = c.v("cm-dim"); Y.unidade = c.v("cm-un");
var Z = [];
for (var _ = 0; _ < W.length; _++) {
var $ = c.v("cm-f" + _), aa = c.v("cm-v" + _);
if (!$ || aa === "") continue;
Z.push({ fornecedorId: $, valor: Util.num(aa), data: c.v("cm-d" + _) || o() });
}
var ba = Util.arr(U.precos);
Y.precos = ba.concat(Z.filter(function (ca) {
return !ba.some(function (da) {
return da.fornecedorId === ca.fornecedorId && Util.num(da.valor) === ca.valor && da.data === ca.data;
});
}));
return true;
});
};
function u() {
var U = c.lista(g);
var V = p();
var W = '<div class="card mb" style="padding:12px 15px"><span class="muted">'
+ "O valor de tabela é o de obra <b>acima de " + (V.corteM2 == null ? "…" : n(V.corteM2)) + " " + l(V.unidadeMO) + "</b>. "
+ "Abaixo disso o sistema aplica sozinho o acréscimo dos Parâmetros — não cadastre duas linhas.</span></div>";
if (!U.length) return W + c.vazioKit({ icone: "regua", titulo: "Nenhum serviço na tabela de mão de obra" });
var X = W + '<table class="tbl"><thead><tr><th>Serviço</th><th>Unidade</th><th class="num">Valor de tabela</th></tr></thead><tbody>';
U.forEach(function (Y) {
var Z = Y.valor == null || String(Y.valor) === "";
X += '<tr><td style="cursor:pointer" data-gacao="carp-editar-mo" data-id="' + Y.id + '"><b>' + l(Y.servico) + "</b></td>"
+ "<td>" + l(Y.unidade || V.unidadeMO) + '</td><td class="num">'
+ (Z ? '<span class="muted">sem preço</span>' : m(Util.num(Y.valor)) + " / " + l(Y.unidade || V.unidadeMO)) + "</td></tr>";
});
return a.Modulo.secao({ corpoHtml: X + "</tbody></table>" });
}
b.carpFormMO = function (U) {
U = U || {};
var V = p();
var W = '<div class="row">' + c.campo("Serviço *", c.inp("cs-nome", U.servico, "Deck, Forro, Ripado, Caibro…"))
+ c.campo("Unidade", x("cs-un", U.unidade || V.unidadeMO, "m2, m, h, diária…"))
+ c.campo("Valor de tabela (R$ por unidade) *", c.inp("cs-val", U.valor)) + "</div>"
+ '<p class="muted" style="margin:4px 0 0;font-size:12.5px">Você pode escrever a unidade que usar '
+ "(<b>h</b> para hora trabalhada, <b>diária</b>, <b>vb</b>…). Só o que estiver em <b>"
+ l(V.unidadeMO) + "</b> entra na metragem que decide a faixa de preço — o resto é cobrado "
+ "normalmente e recebe o acréscimo junto.</p>";
this._modalForm(g, U, "Serviço de mão de obra", W, function (X) {
X.servico = c.v("cs-nome");
if (!X.servico) { UI.toast("Informe o serviço.", "erro"); return false; }
X.unidade = c.v("cs-un");
var Y = c.v("cs-val");
X.valor = Y === "" ? null : Util.num(Y);
X.comMargem = !!(UI.el("cc-marg") && UI.el("cc-marg").checked);
return true;
});
};
function v() {
var U = c.lista(h);
var V = '<div class="card mb" style="padding:12px 15px"><span class="muted">'
+ "O que a obra custa <b>além de material e mão de obra</b>: deslocamento, mobilização de equipe, "
+ "hospedagem, alimentação, verniz, lixa. Na proposta cada um vira linha própria e aparece "
+ "<b>separado para o cliente</b>, em vez de sumir dentro do preço do m².<br>"
+ "O valor daqui é apenas <b>sugestão</b> — o da proposta é o que vale, porque deslocamento e "
+ "diária mudam de obra para obra.</span></div>";
if (!U.length) return V + c.vazioKit({ icone: "regua", titulo: "Nenhum custo cadastrado" });
var W = V + '<table class="tbl"><thead><tr><th>Custo</th><th>Grupo</th><th>Unidade</th>'
+ '<th class="num">Valor de referência</th><th>Como cobra</th></tr></thead><tbody>';
U.forEach(function (X) {
var Y = X.valor == null || String(X.valor) === "";
W += '<tr><td style="cursor:pointer" data-gacao="carp-editar-custo" data-id="' + l(X.id) + '"><b>'
+ l(X.nome) + "</b></td><td>" + l(d.rotuloGrupo(X.grupo)) + "</td><td>" + l(X.unidade || "—")
+ '</td><td class="num">' + (Y ? '<span class="muted">a definir na proposta</span>' : m(Util.num(X.valor)))
+ "</td><td>" + (X.comMargem
? '<span title="O valor é o seu custo de compra; o cliente paga custo + a margem da proposta">custo + margem</span>'
: '<span class="muted">valor direto</span>') + "</td></tr>";
});
return a.Modulo.secao({ corpoHtml: W + "</tbody></table>" });
}
var w = ["m2", "m", "h", "diária", "un", "vb", "km", "dia", "mês"];
function x(U, V, W) {
return '<input id="' + U + '" list="carp-unidades" value="' + l(V == null ? "" : V)
+ '" placeholder="' + l(W || "") + '">' + y();
}
function y() {
return '<datalist id="carp-unidades">' + w.map(function (U) {
return '<option value="' + l(U) + '">';
}).join("") + "</datalist>";
}
b.carpFormCusto = function (U) {
U = U || {};
var V = '<div class="row">' + c.campo("Custo *", c.inp("cc-nome", U.nome, "Deslocamento da equipe, Alojamento, Verniz…"))
+ c.campo("Grupo", c.sel("cc-grupo", c.opts(d.GRUPOS_EXTRA, U.grupo || "mobilizacao"))) + "</div>"
+ '<div class="row">' + c.campo("Unidade", x("cc-un", U.unidade, "viagem, diária, un, vb…"))
+ c.campo("Valor de referência (R$)", c.inp("cc-val", U.valor)) + "</div>"
+ '<label style="display:flex;align-items:flex-start;gap:6px;margin-top:6px">'
+ '<input type="checkbox" id="cc-marg"' + (U.comMargem ? " checked" : "") + "> "
+ '<span class="muted">Eu <b>compro e revendo</b> este item — o valor acima é o meu <b>custo</b>, e o cliente '
+ "paga custo + a margem da proposta (como a madeira). Deixe desmarcado para deslocamento, "
+ "alojamento e tudo que você repassa pelo valor cheio.</span></label>"
+ '<p class="muted" style="margin:8px 0 0;font-size:12.5px">O <b>grupo</b> decide sob qual título a linha '
+ "aparece na proposta do cliente. O <b>valor</b> pode ficar em branco: você informa na proposta.</p>";
this._modalForm(h, U, "Custo de campo", V, function (W) {
W.nome = c.v("cc-nome");
if (!W.nome) { UI.toast("Informe o nome do custo.", "erro"); return false; }
W.grupo = c.v("cc-grupo") || "mobilizacao";
W.unidade = c.v("cc-un");
var X = c.v("cc-val");
W.valor = X === "" ? null : Util.num(X);
return true;
});
};
function z() {
var U = q(), V = d.parametros(U);
var W = d.validarParametros(U);
var X = V.detalhes.slice();
while (X.length < 4) X.push({ id: "", nome: "", pct: "" });
var Y = "";
if (W.length) {
Y += '<div class="card mb" style="border-left:4px solid var(--ambar,#b45309)"><b>Falta preencher</b><ul style="margin:8px 0 0 18px">'
+ W.map(function (Z) { return "<li>" + l(Z) + "</li>"; }).join("") + "</ul></div>";
}
Y += '<div class="card">'
+ '<div class="row">'
+ c.campo("Metragem que separa as faixas", c.inp("cp-corte", U.corteM2))
+ c.campo("Acréscimo abaixo dessa metragem (%)", c.inp("cp-acr", U.acrescimoAbaixoPct))
+ c.campo("Validade da proposta (dias)", c.inp("cp-val", U.validadeDias == null ? 30 : U.validadeDias))
+ "</div>"
+ '<div class="row">'
+ c.campo("O acréscimo de faixa incide sobre", c.sel("cp-inca", c.opts([["mo", d.BASES.mo], ["total", d.BASES.total]], V.incideAcrescimo)))
+ c.campo("O percentual do detalhe incide sobre", c.sel("cp-incd", c.opts([["mo", d.BASES.mo], ["total", d.BASES.total]], V.incideDetalhe)))
+ "</div>"
+ '<div class="field"><label>Deslocamento, hospedagem e insumos</label>'
+ c.sel("cp-incx", c.opts([["fora", d.BASES_EXTRA.fora], ["dentro", d.BASES_EXTRA.dentro]], V.incideExtra))
+ '<span class="muted" style="display:block;margin-top:5px">Eles sempre somam no total da proposta. '
+ "Esta escolha é se eles também <b>recebem</b> o acréscimo de obra pequena e os percentuais de detalhe. "
+ "O padrão é <b>não</b>: o acréscimo existe porque obra pequena é mais cara de executar, e o "
+ "deslocamento já é esse custo, cobrado à parte.</span></div>"
+ '<div class="field"><label>Quando os dois acréscimos caem juntos</label>'
+ c.sel("cp-comp", c.opts([["somado", d.COMPOSICOES.somado], ["composto", d.COMPOSICOES.composto]], V.composicaoAcrescimos))
+ '<span class="muted" style="display:block;margin-top:5px">Numa obra pequena com degrau, a diferença entre os dois modos é real. '
+ 'Confirme com quem faz o preço antes da primeira proposta.</span></div>'
+ '<p class="muted" style="margin:16px 0 6px"><b>Detalhes arquitetônicos</b> — cada um acrescenta o seu percentual.</p>'
+ '<table class="tbl"><thead><tr><th>Nome</th><th class="num">Percentual (%)</th></tr></thead><tbody>'
+ X.map(function (Z, _) {
return "<tr><td>" + c.inp("cd-n" + _, Z.nome, "Degrau, Curva…")
+ '<input type="hidden" id="cd-i' + _ + '" value="' + l(Z.id || "") + '">'
+ '</td><td class="num">' + c.inp("cd-p" + _, Z.pct) + "</td></tr>";
}).join("") + "</tbody></table>"
+ '<div class="flex mt"><button class="btn primary" data-gacao="carp-salvar-param" data-n="' + X.length + '">Salvar parâmetros</button></div>'
+ "</div>";
return Y;
}
b.carpSalvarParam = function (U) {
var V = q();
V.corteM2 = c.v("cp-corte") === "" ? null : Util.num(c.v("cp-corte"));
V.acrescimoAbaixoPct = c.v("cp-acr") === "" ? null : Util.num(c.v("cp-acr"));
V.validadeDias = c.v("cp-val") === "" ? 30 : Util.num(c.v("cp-val"));
V.incideAcrescimo = c.v("cp-inca");
V.incideDetalhe = c.v("cp-incd");
V.composicaoAcrescimos = c.v("cp-comp");
V.incideExtra = c.v("cp-incx") || "fora";
V.unidadeMO = V.unidadeMO || "m2";
var W = parseInt(U && U.n, 10) || 4, X = [], Y;
for (Y = 0; Y < W; Y++) {
var Z = c.v("cd-n" + Y), _ = c.v("cd-p" + Y);
if (!Z) continue;
var $ = c.v("cd-i" + Y);
X.push({ id: $ || d.chaveDe(Z), nome: Z, pct: _ === "" ? null : Util.num(_) });
}
V.detalhes = X;
Store.salvar(k(), e, V);
UI.toast("Parâmetros salvos.", "ok");
App.render();
};
function A() {
var U = c.lista(i);
if (!U.length) return c.vazioKit({ icone: "regua", titulo: "Nenhuma proposta" });
var V = {}; c.lista("clientes").forEach(function (Y) { V[Y.id] = Y.nome || Y.razaoSocial || Y.id; });
var W = o();
U = U.slice().sort(function (Y, Z) { return String(Z.data || "").localeCompare(String(Y.data || "")); });
var X = '<table class="tbl"><thead><tr><th>Proposta</th><th>Cliente</th><th>Data</th><th class="num">Metragem</th><th class="num">Total</th><th>Situação</th></tr></thead><tbody>';
U.forEach(function (Y) {
var Z = d.calcular(Y, r());
var _ = d.validade(Y, W, q());
var $ = !d.estaFechada(Y) ? '<span class="g-pill" style="background:#64748b22;color:#64748b">Rascunho</span>'
: _.vencida ? '<span class="g-pill" style="background:#dc262622;color:#dc2626">Vencida há ' + Math.abs(_.restam) + " dia(s)</span>"
: '<span class="g-pill" style="background:#15803d22;color:#15803d">Fechada · vence em ' + _.restam + " dia(s)</span>";
X += '<tr><td style="cursor:pointer" data-gacao="carp-abrir-proposta" data-id="' + Y.id + '"><b>' + l(Y.titulo || "(sem título)") + "</b></td>"
+ "<td>" + l(V[Y.clienteId] || "—") + "</td><td>" + l(Util.fmtDia(Y.data)) + '</td>'
+ '<td class="num">' + n(Z.metragem) + " " + l(Z.parametros.unidadeMO) + '</td>'
+ '<td class="num">' + m(Z.total) + "</td><td>" + $ + "</td></tr>";
});
return a.Modulo.secao({ corpoHtml: X + "</tbody></table>" });
}
b.carpNovaProposta = function () {
var U = Store.salvar(k(), i, {
titulo: "Proposta " + Util.fmtDia(o()), data: o(),
itensMadeira: [], itensMO: [], detalhes: []
});
this._carpProp = U.id;
App.render();
};
b.carpAbrir = function (U) { this._carpProp = U.id; App.render(); };
b.carpVoltar = function () {
var U = this._carpProp;
if (U) {
var V = Store.obter(k(), i, U);
if (V && !d.estaFechada(V)) {
G(V, d.calcular(V, r()));
Store.salvar(k(), i, V);
}
}
this._carpProp = null;
App.render();
};
b._carpEditor = function () {
var U = Store.obter(k(), i, this._carpProp);
if (!U) { this._carpProp = null; return this.renderCarpintaria(); }
var V = r(), W = d.parametros(q());
var X = d.calcular(U, V);
var Y = d.estaFechada(U);
var Z = Y ? T(U) : null;
var _ = d.validade(U, o(), q());
var $ = c.lista(f), aa = c.lista(g), ba = c.lista("clientes"), ca = c.lista("obras");
var da = {}; c.lista("fornecedores").forEach(function (ga) { da[ga.id] = ga; });
var ea = '<div class="flex between mb"><h1 style="margin:0">' + c.svg("carpintaria") + l(U.titulo || "Proposta") + "</h1>"
+ '<div class="flex"><button class="btn ghost" data-gacao="carp-voltar">← Propostas</button>'
+ '<button class="btn" data-gacao="carp-imprimir-proposta" data-id="' + U.id + '">'
+ (typeof Icones !== "undefined" ? Icones.get("imprimir", 15) : "") + " Proposta em PDF</button>"
+ (Y
? (Z
? '<span class="muted" style="align-self:center" title="' + l("Lançada em " + (Util.fmtData(U.financeiroEm) || U.financeiroEm || "—") + (U.financeiroPor ? " por " + U.financeiroPor : "")) + '">Receita de ' + m(Z.valor) + ' lançada</span>'
: '<button class="btn" data-gacao="carp-receita" data-id="' + U.id + '">'
+ (typeof Icones !== "undefined" ? Icones.get("dinheiro", 15) : "") + " Lançar receita no Financeiro</button>")
+ '<button class="btn ghost" data-gacao="carp-reabrir" data-id="' + U.id + '">Reabrir</button>'
+ '<button class="btn" data-gacao="carp-refazer" data-id="' + U.id + '">Refazer com preços de hoje</button>'
: '<button class="btn" data-gacao="carp-salvar-proposta" data-id="' + U.id + '">Salvar</button>'
+ '<button class="btn primary" data-gacao="carp-fechar-proposta" data-id="' + U.id + '">Fechar proposta</button>')
+ "</div></div>";
if (Y) {
ea += '<div class="card mb" style="border-left:4px solid ' + (_.vencida ? "#dc2626" : "#15803d") + '">'
+ "<b>Proposta fechada em " + l(Util.fmtData(U.fechadaEm) || U.fechadaEm)
+ (U.fechadaPor ? " por " + l(U.fechadaPor) : "") + ".</b> "
+ "Os preços, o fornecedor escolhido e os dois fatores estão congelados — mudar o cadastro não mexe mais nela. "
+ (_.vencida
? "<b>Venceu há " + Math.abs(_.restam) + " dia(s).</b> O reajuste é manual: use <b>Refazer com preços de hoje</b>."
: "Vence em " + _.restam + " dia(s).")
+ "</div>";
}
var fa = Y ? " disabled" : "";
ea += '<div class="card mb"><div class="row">'
+ c.campo("Título", '<input id="cx-tit" value="' + l(U.titulo || "") + '"' + fa + ">")
+ c.campo("Cliente", '<select id="cx-cli"' + fa + ">" + c.optsRec(ba, "nome", U.clienteId, "— nenhum —") + "</select>")
+ c.campo("Obra (opcional)", '<select id="cx-obra"' + fa + ">" + c.optsRec(ca, "nome", U.obraId, "— nenhuma —") + "</select>")
+ "</div><div class=\"row\">"
+ c.campo("Margem sobre o custo da madeira (%) *", '<input id="cx-marg" value="' + l(U.margemPct == null ? "" : c.numBR(U.margemPct)) + '"' + fa + ">")
+ c.campo("Data", '<input id="cx-data" type="date" value="' + l(U.data || o()) + '"' + fa + ">")
+ "</div>";
if (!Y) {
ea += '<span class="muted">A margem é definida em cada proposta e é <b>obrigatória</b>: sem ela a madeira sairia a preço de custo.</span>';
}
if (W.detalhes.length) {
ea += '<p class="muted" style="margin:14px 0 6px"><b>Detalhes arquitetônicos desta obra</b></p><div class="flex" style="gap:14px;flex-wrap:wrap">'
+ W.detalhes.map(function (ga) {
var ha = Util.arr(U.detalhes).indexOf(ga.id) > -1;
return '<label style="display:inline-flex;align-items:center;gap:6px"><input type="checkbox" id="cx-det-' + ga.id + '"'
+ (ha ? " checked" : "") + fa + "> " + l(ga.nome) + " <span class=\"muted\">+" + n(ga.pct) + "%</span></label>";
}).join("") + "</div>";
}
ea += "</div>";
ea += '<div class="card mb"><div class="flex between"><h3 style="margin:0">Madeira</h3>'
+ (Y ? "" : '<button class="btn sm" data-gacao="carp-add-madeira" data-id="' + U.id + '">+ Item</button>') + "</div>";
if (!$.length) {
ea += '<div class="mt" style="padding:12px;border-left:3px solid #b45309;background:#b4530911;border-radius:0 8px 8px 0">'
+ '<b>Nenhuma madeira cadastrada ainda.</b>'
+ '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">O item da proposta é escolhido do seu catálogo de madeiras — e o preço vem de lá, por fornecedor. Enquanto o catálogo estiver vazio, o campo <b>Item</b> não tem o que oferecer.</p>'
+ '<button class="btn sm primary" data-gacao="carp-aba" data-aba="madeiras">Cadastrar madeira</button></div>';
}
if (!X.linhasMadeira.length) ea += '<p class="muted mt">Nenhum item de madeira.</p>';
else {
ea += '<table class="tbl mt"><thead><tr><th>Item</th><th>Fornecedor</th><th class="num">Qtd</th><th class="num">Custo unit.</th><th class="num">Subtotal</th>' + (Y ? "" : "<th></th>") + "</tr></thead><tbody>";
X.linhasMadeira.forEach(function (ga, ha) {
var ia = Y ? l(ga.descricao)
: '<select id="cx-m-mad' + ha + '"' + ($.length ? "" : ' class="aviso-vazio"') + '>' + c.optsRec($.map(function (na) { return { id: na.id, nome: d.descricaoMadeira(na) }; }), "nome", ga.madeiraId, $.length ? "— escolha —" : "— cadastre uma madeira primeiro —") + "</select>";
var ja = ($.filter(function (na) { return na.id === ga.madeiraId; })[0] || null);
var ka = ja ? d.fornecedoresDe(ja).map(function (na) { return { id: na, nome: (da[na] && (da[na].nome || da[na].razaoSocial)) || "(removido)" }; }) : [];
var la = !ga.madeiraId ? "— escolha a madeira primeiro —"
: (!ka.length ? "— esta madeira não tem preço de fornecedor —" : "— escolha —");
var ma = Y ? l((da[ga.fornecedorId] && (da[ga.fornecedorId].nome || da[ga.fornecedorId].razaoSocial)) || "—")
: '<select id="cx-m-forn' + ha + '"' + (ka.length ? "" : ' class="aviso-vazio"') + '>' + c.optsRec(ka, "nome", ga.fornecedorId, la) + "</select>";
ea += "<tr><td>" + ia + "</td><td>" + ma + '</td><td class="num">'
+ (Y ? n(ga.qtd) : '<input id="cx-m-qtd' + ha + '" value="' + l(c.numBR(ga.qtd)) + '" style="width:90px;text-align:right">')
+ '</td><td class="num">' + (ga.semPreco ? '<span class="muted">sem preço</span>' : m(ga.custoUnit))
+ '</td><td class="num">' + m(ga.subtotal) + "</td>"
+ (Y ? "" : '<td><button class="btn danger sm" data-gacao="carp-rm-madeira" data-id="' + U.id + '" data-i="' + ha + '">×</button></td>')
+ "</tr>";
});
ea += "</tbody></table>";
}
ea += "</div>";
ea += '<div class="card mb"><div class="flex between"><h3 style="margin:0">Mão de obra</h3>'
+ (Y ? "" : '<button class="btn sm" data-gacao="carp-add-mo" data-id="' + U.id + '">+ Serviço</button>') + "</div>";
if (!aa.length) {
ea += '<div class="mt" style="padding:12px;border-left:3px solid #b45309;background:#b4530911;border-radius:0 8px 8px 0">'
+ '<b>Nenhum serviço de mão de obra cadastrado ainda.</b>'
+ '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">O serviço da proposta é escolhido da sua tabela de mão de obra, com o valor por m². Enquanto ela estiver vazia, o campo <b>Serviço</b> não tem o que oferecer.</p>'
+ '<button class="btn sm primary" data-gacao="carp-aba" data-aba="mo">Cadastrar serviço</button></div>';
}
if (!X.linhasMO.length) ea += '<p class="muted mt">Nenhum serviço lançado.</p>';
else {
ea += '<table class="tbl mt"><thead><tr><th>Serviço</th><th class="num">Metragem</th><th class="num">R$ / un.</th><th class="num">Subtotal</th>' + (Y ? "" : "<th></th>") + "</tr></thead><tbody>";
X.linhasMO.forEach(function (ga, ha) {
var ia = Y ? l(ga.servico)
: '<select id="cx-s-srv' + ha + '"' + (aa.length ? "" : ' class="aviso-vazio"') + '>' + c.optsRec(aa.map(function (ja) { return { id: ja.id, nome: ja.servico }; }), "nome", ga.servicoId, aa.length ? "— escolha —" : "— cadastre um serviço primeiro —") + "</select>";
ea += "<tr><td>" + ia + '</td><td class="num">'
+ (Y ? n(ga.qtd) : '<input id="cx-s-qtd' + ha + '" value="' + l(c.numBR(ga.qtd)) + '" style="width:90px;text-align:right">')
+ " " + l(ga.unidade) + '</td><td class="num">' + (ga.semPreco ? '<span class="muted">sem preço</span>' : m(ga.valorUnit))
+ '</td><td class="num">' + m(ga.subtotal) + "</td>"
+ (Y ? "" : '<td><button class="btn danger sm" data-gacao="carp-rm-mo" data-id="' + U.id + '" data-i="' + ha + '">×</button></td>')
+ "</tr>";
});
ea += "</tbody></table>";
}
ea += "</div>";
ea += B(U, X, Y);
if (U.reabertaEm) {
ea += '<div class="card mb" style="border-left:4px solid var(--ambar,#b45309)">'
+ "<b>Reaberta em " + l(Util.fmtData(U.reabertaEm) || U.reabertaEm)
+ (U.reabertaPor ? " por " + l(U.reabertaPor) : "") + ".</b> "
+ "Estava fechada desde " + l(Util.fmtData(U.fechadaAnteriorEm) || U.fechadaAnteriorEm)
+ " e voltou a seguir o cadastro de hoje.</div>";
}
if (Z && Math.abs(Util.num(Z.valor) - Util.num(X.total)) >= 0.01) {
ea += '<div class="card mb" style="border-left:4px solid #dc2626">'
+ "<b>A receita lançada não bate com esta proposta.</b> "
+ "No Financeiro está " + m(Z.valor) + " e a proposta hoje soma " + m(X.total) + ". "
+ "Ajuste o lançamento no Financeiro — ele não se corrige sozinho.</div>";
}
ea += R(U, Y);
ea += F(X);
if (X.pendencias.length) {
ea += '<div class="card mb" style="border-left:4px solid var(--ambar,#b45309)"><b>Antes de fechar</b><ul style="margin:8px 0 0 18px">'
+ X.pendencias.map(function (ga) { return "<li>" + l(ga) + "</li>"; }).join("") + "</ul></div>";
}
if (Util.arr(X.avisos).length) {
ea += '<div class="card mb" style="border-left:4px solid var(--aco,#2e6f9e)"><b>Para você saber</b><ul style="margin:8px 0 0 18px">'
+ X.avisos.map(function (ga) { return "<li>" + l(ga) + "</li>"; }).join("") + "</ul></div>";
}
return ea;
};
function B(U, V, W) {
var X = c.lista(h);
var Y = Util.arr(V.linhasExtra);
var Z = '<div class="card mb"><div class="flex between"><h3 style="margin:0">Mobilização e insumos</h3>'
+ (W ? "" : '<button class="btn sm" data-gacao="carp-add-extra" data-id="' + l(U.id) + '">+ Custo</button>')
+ "</div>";
if (!Y.length) {
Z += '<p class="muted mt">Deslocamento, mobilização de equipe, hospedagem, alimentação, insumos. '
+ "Lançado aqui, cada um aparece em <b>linha própria</b> na proposta do cliente — em vez de somado por "
+ "dentro do material ou do m².</p>";
return Z + "</div>";
}
Z += '<table class="tbl mt"><thead><tr><th>Descrição</th><th>Grupo</th><th class="num">Qtd</th><th>Un.</th>'
+ '<th class="num">Valor unit.</th><th>Revenda</th><th class="num">Subtotal</th>'
+ (W ? "" : "<th></th>") + "</tr></thead><tbody>";
Y.forEach(function ($, aa) {
var ba = W ? l($.descricao)
: '<input id="cx-e-desc' + aa + '" list="carp-custos-cat" style="width:100%;min-width:220px" value="'
+ l($.descricao) + '" placeholder="Deslocamento, alojamento…">';
var ca = W ? l(d.rotuloGrupo($.grupo))
: '<select id="cx-e-grp' + aa + '">' + c.opts(d.GRUPOS_EXTRA, $.grupo || "mobilizacao") + "</select>";
Z += "<tr><td>" + ba + "</td><td>" + ca + '</td><td class="num">'
+ (W ? n($.qtd) : '<input id="cx-e-qtd' + aa + '" value="' + l(c.numBR($.qtd)) + '" style="width:80px;text-align:right">')
+ "</td><td>" + (W ? l($.unidade) : E("cx-e-un" + aa, $.unidade))
+ '</td><td class="num">'
+ (W ? m($.comMargem ? $.custoUnit : $.valorUnit)
: '<input id="cx-e-val' + aa + '" value="'
+ l(C($) == null ? "" : c.numBR(C($)))
+ '" placeholder="' + l(D(X, $) === null ? "informe" : c.numBR(D(X, $))) + '" style="width:100px;text-align:right">')
+ ($.comMargem && $.valorUnit != null
? '<div class="muted" style="font-size:11.5px;margin-top:3px">ao cliente ' + m($.valorUnit) + "</div>" : "")
+ "</td><td>"
+ (W
? ($.comMargem ? '<span class="muted">custo + margem</span>' : "—")
: '<label style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap" title="Marcado: o valor ao lado é o seu custo de compra, e o cliente paga custo + a margem desta proposta.">'
+ '<input type="checkbox" id="cx-e-mrg' + aa + '"' + ($.comMargem ? " checked" : "") + "> "
+ '<span class="muted" style="font-size:11.5px">custo + margem</span></label>')
+ '</td><td class="num">' + ($.semPreco ? '<span class="muted">sem valor</span>' : m($.subtotal)) + "</td>"
+ (W ? "" : '<td><button class="btn danger sm" data-gacao="carp-rm-extra" data-id="' + l(U.id) + '" data-i="' + aa + '">×</button></td>')
+ "</tr>";
});
Z += "</tbody></table>";
if (!W) {
Z += '<datalist id="carp-custos-cat">' + X.map(function ($) {
return '<option value="' + l($.nome) + '">';
}).join("") + "</datalist>" + y();
}
var _ = V.parametros || {};
Z += '<p class="muted mt" style="font-size:12.5px">Estes valores '
+ (_.incideExtra === "dentro" ? "<b>recebem</b>" : "<b>não recebem</b>")
+ " o acréscimo de obra pequena nem os percentuais de detalhe — muda em <b>Parâmetros</b>.</p>";
return Z + "</div>";
}
function C(U) { return U.comMargem ? U.custoUnit : U.valorUnit; }
function D(U, V) {
var W = null;
Util.arr(U).forEach(function (X) {
if (!X) return;
var Y = (V.custoId && X.id === V.custoId)
|| (!V.custoId && String(X.nome || "").toLowerCase() === String(V.descricao || "").toLowerCase());
if (Y && X.valor != null && String(X.valor) !== "") W = Util.num(X.valor);
});
return W;
}
function E(U, V) {
return '<input id="' + U + '" list="carp-unidades" value="' + l(V == null ? "" : V)
+ '" style="width:80px" placeholder="un">';
}
function F(U) {
function V(Y, Z, _, $) {
return '<tr><td>' + l(Y) + ($ ? ' <span class="muted">' + l($) + "</span>" : "")
+ '</td><td class="num"' + (_ ? ' style="font-weight:700"' : "") + ">" + m(Z) + "</td></tr>";
}
var W = U.parametros;
var X = '<div class="card mb"><h3 style="margin:0 0 10px">A conta</h3><table class="tbl"><tbody>';
X += V("Madeira a preço de compra", U.custoMadeira);
X += V("Margem de " + (U.margemPct == null ? "—" : n(U.margemPct) + "%"), U.lucroMadeira, false,
U.margemPct == null ? "informe a margem" : "");
X += V("Madeira ao cliente", U.vendaMadeira, true);
X += V("Mão de obra de tabela", U.moBase, false, n(U.metragem) + " " + W.unidadeMO);
if (U.faixa && U.faixa.abaixo) {
X += V("Acréscimo de obra abaixo de " + n(U.faixa.corte) + " " + W.unidadeMO + " (+" + n(U.faixa.pct) + "%)",
U.acrescimoFaixa, false, "sobre " + d.BASES[W.incideAcrescimo]);
}
if (U.detalhe && U.detalhe.aplicados.length) {
X += V("Detalhes: " + U.detalhe.aplicados.map(function (Y) { return Y.nome + " +" + n(Y.pct) + "%"; }).join(", "),
U.acrescimoDetalhe, false, "sobre " + d.BASES[W.incideDetalhe]);
}
X += V("Mão de obra final", U.moTotal, true);
if (Util.arr(U.linhasExtra).length) {
if (Util.num(U.custoExtras) > 0) {
X += V("Insumo a preço de compra", U.custoExtras, false, "só os itens que você revende");
X += V("Margem sobre o insumo", U.lucroExtras, false, "");
}
X += V("Mobilização e insumos", U.totalExtras, true,
W.incideExtra === "dentro" ? "com acréscimo" : "sem acréscimo");
}
X += '<tr><td style="font-size:15px"><b>Total da proposta</b></td><td class="num" style="font-size:17px;font-weight:800">' + m(U.total) + "</td></tr>";
return X + "</tbody></table></div>";
}
function G(U, V) {
if (d.estaFechada(U)) return U;
var W = c.v("cx-tit"); if (W) U.titulo = W;
U.clienteId = c.v("cx-cli"); U.obraId = c.v("cx-obra"); U.data = c.v("cx-data") || U.data;
var X = c.v("cx-marg");
U.margemPct = X === "" ? null : Util.num(X);
var Y = d.parametros(q());
U.detalhes = Y.detalhes.filter(function (_) {
var $ = UI.el("cx-det-" + _.id);
return $ && $.checked;
}).map(function (_) { return _.id; });
U.itensMadeira = V.linhasMadeira.map(function (_, $) {
var aa = c.v("cx-m-mad" + $) || _.madeiraId;
var ba = c.v("cx-m-forn" + $);
var ca = UI.el("cx-m-qtd" + $);
var da = aa !== _.madeiraId;
return {
madeiraId: aa,
fornecedorId: da ? "" : (ba || _.fornecedorId),
qtd: ca ? Util.num(ca.value) : _.qtd
};
});
U.itensMO = V.linhasMO.map(function (_, $) {
var aa = c.v("cx-s-srv" + $) || _.servicoId;
var ba = UI.el("cx-s-qtd" + $);
return { servicoId: aa, qtd: ba ? Util.num(ba.value) : _.qtd };
});
var Z = c.lista(h);
U.itensExtra = Util.arr(V.linhasExtra).map(function (_, $) {
var aa = UI.el("cx-e-desc" + $), ba = UI.el("cx-e-qtd" + $);
var ca = UI.el("cx-e-un" + $), da = UI.el("cx-e-val" + $);
var ea = aa ? aa.value.trim() : _.descricao;
var fa = da ? da.value.trim() : null;
var ga = UI.el("cx-e-mrg" + $);
var ha = ga ? !!ga.checked : !!_.comMargem;
var ia = fa === null ? C(_) : (fa === "" ? null : Util.num(fa));
var ja = I(Z, ea);
if (ia == null && ja && ja.comMargem) ha = true;
var ka = J(Z, ea);
var la = !!ka && ka !== H(_.custoId);
var ma = c.v("cx-e-grp" + $) || _.grupo;
var na = ca ? ca.value.trim() : _.unidade;
if (la && ja) {
if (ja.grupo) ma = ja.grupo;
if (ja.unidade) na = ja.unidade;
ha = !!ja.comMargem;
}
return {
custoId: J(Z, ea) || (ea === _.descricao ? _.custoId : ""),
descricao: ea,
grupo: ma,
unidade: na,
qtd: ba ? Util.num(ba.value) : _.qtd,
comMargem: ha,
custoUnit: ha ? ia : null,
valorUnit: ha ? null : ia
};
});
S(U);
return U;
}
function H(U) { return String(U == null ? "" : U).trim(); }
function I(U, V) {
var W = String(V == null ? "" : V).trim().toLowerCase();
if (!W) return null;
var X = null;
Util.arr(U).forEach(function (Y) {
if (Y && String(Y.nome || "").trim().toLowerCase() === W) X = Y;
});
return X;
}
function J(U, V) {
var W = String(V == null ? "" : V).trim().toLowerCase();
if (!W) return "";
var X = "";
Util.arr(U).forEach(function (Y) {
if (Y && String(Y.nome || "").trim().toLowerCase() === W) X = Y.id;
});
return X;
}
function K(U, V) {
var W = Store.obter(k(), i, U.id);
if (!W) { UI.toast("Proposta não encontrada.", "erro"); return; }
var X = d.calcular(W, r());
G(W, X);
V(W);
Store.salvar(k(), i, W);
App.render();
}
b.carpSalvarProposta = function (U) { K(U, function () {}); UI.toast("Proposta salva.", "ok"); };
b.carpAddMadeira = function (U) { K(U, function (V) { V.itensMadeira.push({ madeiraId: "", fornecedorId: "", qtd: 0 }); }); };
b.carpAddMO = function (U) { K(U, function (V) { V.itensMO.push({ servicoId: "", qtd: 0 }); }); };
b.carpRmMadeira = function (U) { K(U, function (V) { V.itensMadeira.splice(parseInt(U.i, 10), 1); }); };
b.carpRmMO = function (U) { K(U, function (V) { V.itensMO.splice(parseInt(U.i, 10), 1); }); };
b.carpAddExtra = function (U) {
K(U, function (V) {
V.itensExtra = Util.arr(V.itensExtra);
V.itensExtra.push({ custoId: "", descricao: "", grupo: "mobilizacao", unidade: "", qtd: 1, valorUnit: null });
});
};
b.carpRmExtra = function (U) {
K(U, function (V) {
V.itensExtra = Util.arr(V.itensExtra);
V.itensExtra.splice(parseInt(U.i, 10), 1);
});
};
function L() {
try { return (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : ""; } catch (U) { return ""; }
}
b.carpFechar = function (U) {
if (b._bloqueado && b._bloqueado()) return;
var V = Store.obter(k(), i, U.id);
if (!V) return;
var W = r();
G(V, d.calcular(V, W));
var X = d.congelar(V, W, Util.agoraISO(), L());
if (!X.ok) {
Store.salvar(k(), i, V);
UI.modal("Não dá para fechar ainda", "<ul style=\"margin:0 0 0 18px\">"
+ X.pendencias.map(function (Y) { return "<li>" + l(Y) + "</li>"; }).join("") + "</ul>",
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); App.render(); } }]);
return;
}
Store.salvar(k(), i, V);
UI.toast("Proposta fechada — preços congelados.", "ok");
App.render();
};
b.carpReabrir = function (U) {
if (b._bloqueado && b._bloqueado()) return;
var V = Store.obter(k(), i, U.id);
if (!V) return;
var W = !!T(V);
UI.modal("Reabrir a proposta?", "<p>Ela volta a ser rascunho e passa a seguir o <b>cadastro de hoje</b>: preços, "
+ "fornecedor e a faixa de metragem serão recalculados. O que foi congelado no fechamento é descartado.</p>"
+ "<p class=\"muted\">Se o objetivo é atualizar preços mantendo o histórico, use <b>Refazer com preços de hoje</b> — "
+ "ela cria uma proposta nova e preserva esta.</p>"
+ (W ? '<div class="card" style="border-left:4px solid #dc2626"><b>Esta proposta já tem receita lançada no Financeiro.</b> '
+ "Reabrir não apaga esse lançamento — se o valor mudar, ajuste-o lá também, senão o caixa fica com o preço antigo.</div>" : ""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Reabrir", classe: "danger", onClick: function () {
d.reabrir(V, L(), Util.agoraISO()); Store.salvar(k(), i, V);
UI.fecharModal(); UI.toast("Proposta reaberta.", "ok"); App.render();
} }]);
};
b.carpRefazer = function (U) {
var V = Store.obter(k(), i, U.id);
if (!V) return;
var W = d.refazer(V, Util.agoraISO());
W.titulo = (V.titulo || "Proposta") + " (refeita)";
W.data = o();
var X = Store.salvar(k(), i, W);
this._carpProp = X.id;
UI.toast("Proposta nova criada com os preços de hoje. A anterior continua guardada.", "ok");
App.render();
};
function M() {
return String((typeof CONFIG !== "undefined" && CONFIG.licencaServer) || "").replace(/\/$/, "");
}
function N() {
return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : "";
}
function O() {
if (typeof a.Parceiro !== "undefined") return true;
try { UI.toast("O módulo de parceiros não carregou (js/parceiro.js). Atualize o sistema.", "erro"); } catch (U) {}
return false;
}
function P() {
if (typeof a.Parceiro === "undefined") {
return '<div class="card"><b>Parceiros indisponível.</b><p class="muted">'
+ "Falta <code>js/parceiro.js</code> no <code>index.html</code>. Atualize o sistema ou fale com o suporte.</p></div>";
}
var U = c.lista(j);
var V = '<div class="card mb" style="padding:12px 15px"><span class="muted">'
+ "O parceiro entra num portal só dele, vê <b>o preço que você definiu</b> e mantém um catálogo próprio — "
+ "que você também enxerga. Ele <b>não</b> vê o seu custo de compra nem o seu fornecedor, e não monta proposta aqui dentro."
+ '</span><div class="flex mt" style="gap:8px">'
+ '<button class="btn sm" data-gacao="carp-ler-catalogos">' + (typeof Icones !== "undefined" ? Icones.get("ciclo", 15) : "") + " Buscar os catálogos deles</button>"
+ "</div></div>";
if (!U.length) return V + c.vazioKit({ icone: "regua", titulo: "Nenhum parceiro cadastrado" });
var W = { madeiras: c.lista(f), servicos: c.lista(g) };
V += '<table class="tbl"><thead><tr><th>Parceiro</th><th>Login</th>'
+ '<th class="num">Margem madeira</th><th class="num">Ajuste mão de obra</th>'
+ "<th>Portal</th><th>Catálogo dele</th><th></th></tr></thead><tbody>";
U.forEach(function (X) {
var Y = Parceiro.normalizar(X);
var Z = Parceiro.precos(X, W);
var _ = Util.arr(X.catalogo);
var $ = !Y.ativo
? '<span class="g-pill" style="background:#64748b22;color:#64748b">inativo</span>'
: Y.publicadoEm
? '<span class="g-pill" style="background:#15803d22;color:#15803d">publicado ' + l(Util.fmtDia(Y.publicadoEm)) + "</span>"
: '<span class="g-pill" style="background:#b4530922;color:#b45309">nunca publicado</span>';
V += '<tr><td style="cursor:pointer" data-gacao="carp-editar-parceiro" data-id="' + l(Y.id) + '"><b>' + l(Y.nome) + "</b>"
+ (Z.pendencias.length ? '<br><span style="font-size:11.5px;color:var(--ambar,#b45309)">' + Z.pendencias.length + " pendência(s)</span>" : "")
+ (!Z.pendencias.length && Util.arr(Z.avisos).length ? '<br><span class="muted" style="font-size:11.5px">' + Z.avisos.length + " item(ns) sem preço ficam de fora</span>" : "")
+ "</td>"
+ "<td><code>" + l(Y.login) + "</code></td>"
+ '<td class="num">' + (Y.margemMadeiraPct == null ? '<span class="muted">falta</span>' : n(Y.margemMadeiraPct) + "%") + "</td>"
+ '<td class="num">' + (Y.ajusteMOPct > 0 ? "+" : "") + n(Y.ajusteMOPct) + "%</td>"
+ "<td>" + $ + "</td>"
+ "<td>" + (_.length
? '<button class="btn sm" data-gacao="carp-ver-catalogo" data-id="' + l(Y.id) + '">' + _.length + " item(ns)</button>"
: '<span class="muted">—</span>') + "</td>"
+ '<td><button class="btn sm primary" data-gacao="carp-publicar-parceiro" data-id="' + l(Y.id) + '">Publicar tabela</button></td>'
+ "</tr>";
});
return a.Modulo.secao({ corpoHtml: V + "</tbody></table>" });
}
b.carpFormParceiro = function (U) {
U = U || {};
var V = Parceiro.normalizar(U);
var W = c.lista("fornecedores");
var X =
'<div class="row">' + c.campo("Nome do parceiro *", c.inp("cp-nome", V.nome, "Deck & Cia"))
+ c.campo("Login do portal *", c.inp("cp-login", V.login, "só letras, números, ponto e hífen")) + "</div>"
+ '<div class="row">'
+ c.campo("Margem da madeira (%) *", c.inp("cp-marg", U.margemMadeiraPct))
+ c.campo("Ajuste da mão de obra (%)", c.inp("cp-aju", U.ajusteMOPct == null ? 0 : U.ajusteMOPct))
+ "</div>"
+ '<p class="muted" style="margin:2px 0 12px">A margem é aplicada sobre o <b>seu custo de compra</b> e forma o preço que ele vê — '
+ "por isso ela é obrigatória: sem margem, o portal mostraria o seu custo. "
+ "O ajuste da mão de obra é sobre a sua tabela (0% = preço de tabela; −10% = ele paga 10% menos).</p>"
+ '<div class="row">' + c.campo("Fornecedor vinculado (opcional)", c.sel("cp-forn", c.optsRec(W, "nome", V.fornecedorId, "— nenhum —")))
+ c.campo("Situação", c.sel("cp-ativo", c.opts([["sim", "Ativo"], ["nao", "Inativo"]], V.ativo ? "sim" : "nao"))) + "</div>"
+ c.campo("Senha do portal", '<input id="cp-senha" type="password" value="" placeholder="'
+ (U.senha ? "digitada, será enviada ao publicar" : (V.publicadoEm ? "em branco = manter a atual" : "mínimo 6 caracteres")) + '">')
+ '<p class="muted" style="margin:2px 0 0">A senha fica <b>guardada neste computador</b> até você publicar a tabela; '
+ "depois disso ela vive só no servidor, com hash. Em branco, mantém a que já está publicada.</p>";
var Y = this;
this._modalForm(j, U, "Parceiro", X, function (Z) {
Z.nome = c.v("cp-nome");
Z.login = c.v("cp-login").toLowerCase();
Z.margemMadeiraPct = c.v("cp-marg") === "" ? null : Util.num(c.v("cp-marg"));
Z.ajusteMOPct = c.v("cp-aju") === "" ? 0 : Util.num(c.v("cp-aju"));
Z.fornecedorId = c.v("cp-forn");
var _ = U.ativo !== false;
Z.ativo = c.v("cp-ativo") !== "nao";
if (_ && !Z.ativo) setTimeout(function () { b.carpRevogarNoServidor(Z, "desativado"); }, 0);
var $ = c.v("cp-senha");
if ($) Z.senha = $;
var aa = Parceiro.validar(Z);
if (aa.length) { UI.toast(aa[0], "erro"); return false; }
if (!Parceiro.loginLivre(Z.login, Z.id, c.lista(j))) {
UI.toast('O login "' + Z.login + '" já é de outro parceiro.', "erro"); return false;
}
return true;
}, null, {
aoExcluir: function (Z) { return b.carpRevogarNoServidor(Z, "excluído"); }
});
};
b.carpRevogarNoServidor = function (U, V) {
var W = Parceiro.normalizar(U || {});
if (!W.login || !W.publicadoEm) return Promise.resolve(true);
var X = M(), Y = N();
if (!X || !Y) {
UI.toast("Sem licença: o acesso de " + W.nome + " NÃO foi revogado no portal.", "erro");
return Promise.resolve(false);
}
return fetch(X + "/api/parceiro/remover", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": Y },
body: JSON.stringify({ user: W.login })
}).then(function (Z) { return Z.json(); }).then(function (Z) {
if (Z && Z.ok) { UI.toast("Parceiro " + (V || "removido") + " — o acesso ao portal foi revogado.", "ok"); return true; }
UI.toast("ATENÇÃO: o acesso de " + W.nome + " ao portal NÃO foi revogado. Ele ainda entra.", "erro");
return false;
})["catch"](function () {
UI.toast("ATENÇÃO: não consegui revogar o acesso de " + W.nome + " no portal. Ele ainda entra — tente de novo.", "erro");
return false;
});
};
b.carpPublicarParceiro = function (U) {
var V = Store.obter(k(), j, U.id);
if (!V) return;
var W = Parceiro.normalizar(V);
var X = { madeiras: c.lista(f), servicos: c.lista(g) };
var Y = Parceiro.precos(V, X);
if (!Y.completa) {
var Z = Y.pendencias.length ? Y.pendencias
: ["Nada para publicar: cadastre madeira com preço ou serviço de mão de obra antes."];
UI.modal("Ainda não dá para publicar", "<ul style=\"margin:0 0 0 18px\">"
+ Z.map(function (ea) { return "<li>" + l(ea) + "</li>"; }).join("") + "</ul>",
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var _ = M(), $ = N();
if (!_ || !$) { UI.toast("Sem licença ativa — o portal do parceiro precisa dela para publicar.", "erro"); return; }
var aa = String(V.senha || "");
if (!W.publicadoEm && !aa) { UI.toast("Defina uma senha para o parceiro antes da primeira publicação.", "erro"); return; }
var ba = { nome: (typeof Empresa !== "undefined" && Empresa.nomeDoc && Empresa.nomeDoc()) || "", contato: (typeof Empresa !== "undefined" && Empresa.dados ? (Empresa.dados().contato || "") : "") };
var ca = Parceiro.paraPortal(V, Y, ba, Util.agoraISO());
var da = Parceiro.auditar(ca, Y);
if (da.length) {
UI.modal("Publicação bloqueada", '<p>O pacote levaria informação que o parceiro não pode ver:</p><ul style="margin:0 0 0 18px">'
+ da.map(function (ea) { return "<li><code>" + l(ea.caminho) + "</code> — " + l(ea.motivo) + "</li>"; }).join("")
+ "</ul><p class=\"muted\">Nada foi enviado. Avise o suporte.</p>",
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
UI.toast("Publicando a tabela de " + W.nome + "…", "ok");
fetch(_ + "/api/parceiro/publicar", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": $ },
body: JSON.stringify({ user: W.login, senha: aa, trocarSenha: !!aa, ativo: W.ativo, empresa: ba.nome, tabela: ca })
}).then(function (ea) { return ea.json(); }).then(function (ea) {
if (!ea || !ea.ok) { UI.toast((ea && ea.erro) || "Falha ao publicar a tabela do parceiro.", "erro"); return; }
var fa = Store.obter(k(), j, W.id) || V;
fa.publicadoEm = Util.agoraISO();
delete fa.senha;
Store.salvar(k(), j, fa);
UI.toast("Tabela publicada. O parceiro já entra com o login " + W.login + ".", "ok");
(App.renderFundo || App.render).call(App);
})["catch"](function (ea) {
UI.toast("Não consegui falar com o servidor: " + (ea && ea.message ? ea.message : ea), "erro");
});
};
b.carpLerCatalogos = function () {
var U = M(), V = N();
if (!U || !V) { UI.toast("Sem licença ativa.", "erro"); return; }
UI.toast("Buscando os catálogos…", "ok");
fetch(U + "/api/parceiro/catalogos", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": V },
body: JSON.stringify({})
}).then(function (W) { return W.json(); }).then(function (W) {
if (!W || !W.ok) { UI.toast((W && W.erro) || "Falha ao buscar os catálogos.", "erro"); return; }
var X = {};
Util.arr(W.parceiros).forEach(function (Z) { if (Z && Z.login) X[String(Z.login).toLowerCase()] = Util.arr(Z.catalogo); });
var Y = 0;
c.lista(j).forEach(function (Z) {
var _ = String(Z.login || "").toLowerCase();
if (!Object.prototype.hasOwnProperty.call(X, _)) return;
Z.catalogo = X[_];
Z.catalogoEm = Util.agoraISO();
Store.salvar(k(), j, Z);
Y++;
});
UI.toast(Y ? "Catálogo de " + Y + " parceiro(s) atualizado." : "Nenhum parceiro tem catálogo ainda.", "ok");
(App.renderFundo || App.render).call(App);
})["catch"](function (W) {
UI.toast("Não consegui falar com o servidor: " + (W && W.message ? W.message : W), "erro");
});
};
b.carpVerCatalogo = function (U) {
var V = Store.obter(k(), j, U.id);
if (!V) return;
var W = Util.arr(V.catalogo);
var X = W.length
? '<p class="muted" style="margin:0 0 10px">O que ' + l(V.nome) + " cadastrou no portal dele"
+ (V.catalogoEm ? " · lido em " + l(Util.fmtData(V.catalogoEm)) : "") + ". Só ele edita — aqui é leitura.</p>"
+ '<table class="tbl"><thead><tr><th>Item</th><th>Unidade</th><th class="num">Valor</th></tr></thead><tbody>'
+ W.map(function (Y) {
return "<tr><td>" + l(Y && Y.descricao) + "</td><td>" + l((Y && Y.unidade) || "—")
+ '</td><td class="num">' + m(Util.num(Y && Y.valor)) + "</td></tr>";
}).join("") + "</tbody></table>"
: '<p class="muted">Este parceiro ainda não cadastrou nada.</p>';
UI.modal("Catálogo de " + l(V.nome), X,
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
};
function Q() {
var U = q();
return (U && U.comercialPadrao) || {};
}
function R(U, V) {
if (typeof a.CarpProposta === "undefined") return "";
var W = V ? " disabled" : "";
var X = CarpProposta.comercial(U, Q());
var Y = CarpProposta.validar(U, Q());
var Z = '<div class="card mb"><div class="flex between"><h3 style="margin:0">Condições comerciais</h3>'
+ '<span class="muted" style="font-size:12px;align-self:center">é o que vai no papel para o cliente</span></div>';
if (Y.length) {
Z += '<p class="muted" style="margin:6px 0 0;color:var(--ambar,#b45309)">' + l(Y.join(" ")) + "</p>";
}
Z += '<div class="mt">' + CarpProposta.CAMPOS.map(function (_) {
var $ = "cxc-" + _.id;
var aa = _.nome + (_.obrigatorio ? " *" : "");
return c.campo(aa, _.multi
? '<textarea id="' + $ + '" rows="3" placeholder="' + l(_.dica || "") + '"' + W + ">" + l(X[_.id]) + "</textarea>"
: '<input id="' + $ + '" value="' + l(X[_.id]) + '" placeholder="' + l(_.dica || "") + '"' + W + ">");
}).join("") + "</div>";
Z += '<label style="display:flex;align-items:flex-start;gap:6px;margin-top:10px">'
+ '<input type="checkbox" id="cxc-detac"' + (U.detalharAcrescimos ? " checked" : "") + W + "> "
+ '<span class="muted">Mostrar no papel a <b>formação do preço</b> — quanto do total é acréscimo de obra '
+ "pequena e de detalhes. Sem isto, o acréscimo vai embutido no valor de cada linha.</span></label>";
if (!V) {
Z += '<label style="display:inline-flex;align-items:center;gap:6px;margin-top:6px">'
+ '<input type="checkbox" id="cxc-padrao"> <span class="muted">Guardar estes textos como padrão das próximas propostas</span></label>';
}
return Z + "</div>";
}
function S(U) {
if (typeof a.CarpProposta === "undefined" || d.estaFechada(U)) return;
CarpProposta.CAMPOS.forEach(function (Y) {
var Z = UI.el("cxc-" + Y.id);
if (Z) U[Y.id] = String(Z.value || "").trim();
});
var V = UI.el("cxc-detac");
if (V) U.detalharAcrescimos = !!V.checked;
var W = UI.el("cxc-padrao");
if (W && W.checked) {
var X = q();
X.comercialPadrao = X.comercialPadrao || {};
CarpProposta.CAMPOS.forEach(function (Y) { X.comercialPadrao[Y.id] = U[Y.id] || ""; });
Store.salvar(k(), e, X);
}
}
b.carpImprimirProposta = function (U) {
if (typeof a.CarpProposta === "undefined") {
UI.toast("O gerador da proposta não carregou (js/carpproposta.js).", "erro"); return;
}
var V = Store.obter(k(), i, U.id);
if (!V) return;
var W = r();
if (!d.estaFechada(V)) { G(V, d.calcular(V, W)); Store.salvar(k(), i, V); }
var X = d.calcular(V, W);
var Y = X.pendencias.concat(CarpProposta.validar(V, Q()));
if (!X.completa || Y.length) {
UI.modal("Ainda não dá para gerar a proposta", '<ul style="margin:0 0 0 18px">'
+ (Y.length ? Y : ["Complete os itens da proposta."]).map(function (da) { return "<li>" + l(da) + "</li>"; }).join("")
+ "</ul>", [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var Z = V.clienteId ? Store.obter(k(), "clientes", V.clienteId) : null;
var _ = V.obraId ? Store.obter(k(), "obras", V.obraId) : null;
var $ = typeof Empresa !== "undefined";
var aa = [];
try { if (typeof PropTpl !== "undefined") aa = c.lista("prop_modelos"); } catch (da) { aa = []; }
if (aa.length) {
var ba = b.propModeloPara ? b.propModeloPara(V.clienteId) : null;
var ca = ba ? ba.id : "";
UI.modal("Com qual desenho?",
'<p class="muted">O conteúdo e os preços são os mesmos; muda o layout do papel.</p>'
+ '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="cpl" value=""' + (ca ? "" : " checked") + ' style="margin-top:3px">'
+ "<span><b>Documento padrão do sistema</b><br><span class=\"muted\" style=\"font-size:12.5px\">Capa, escopo, incluso/excluso e condições.</span></span></label>"
+ aa.map(function (da) {
var ea = PropTpl.modelo(da);
return '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="cpl" value="' + l(da.id) + '"' + (da.id === ca ? " checked" : "") + ' style="margin-top:3px">'
+ "<span><b>" + l(ea.nome) + "</b>"
+ (da.id === ca ? ' <span class="g-pill" style="background:#16a34a22;color:#16a34a;font-weight:700;font-size:10.5px">sugerido</span>' : "")
+ "<br><span class=\"muted\" style=\"font-size:12.5px\">" + l(ea.descricao || (ea.paginas.length + " páginas")) + "</span></span></label>";
}).join(""),
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar", classe: "primary", onClick: function () {
var da = document.querySelector('input[name="cpl"]:checked');
var ea = da ? da.value : "";
UI.fecharModal();
if (!ea) { b._carpDocClassico(V, X, Z, _); return; }
b._carpDocModelo(ea, V, X, Z, _);
} }
]);
return;
}
b._carpDocClassico(V, X, Z, _);
};
b._carpDocModelo = function (U, V, W, X, Y) {
var Z = Store.obter(k(), "prop_modelos", U);
if (!Z) { UI.toast("Modelo não encontrado.", "erro"); return; }
var _ = typeof Empresa !== "undefined";
var $ = PropTpl.modelo(Z);
b._propModImagens($, function (aa) {
var ba = {
empresa: _ && Empresa.dados ? Empresa.dados() : {},
logoHTML: _ && Empresa.logoHTML ? Empresa.logoHTML(120) : "",
cliente: X ? (X.nome || X.razaoSocial || "") : "",
obra: Y ? (Y.nome || "") : "",
numero: V.numero || "",
data: o(),
validade: d.validade(V, o(), q()),
blocos: CarpProposta.blocos(W),
comercial: CarpProposta.comercial(V, Q()),
imagens: aa,
tituloDoc: "Proposta — " + (V.titulo || "")
};
b.propModImprimir($, ba, function (ca) { return CarpProposta.auditar(ca, W); });
});
};
b._carpDocClassico = function (U, V, W, X) {
var Y = typeof Empresa !== "undefined";
var Z = CarpProposta.gerar(U, {
resultado: V,
empresa: Y && Empresa.dados ? Empresa.dados() : {},
logoHTML: Y && Empresa.logoHTML ? Empresa.logoHTML(80) : "",
marcaDagua: Y && Empresa.marcaDaguaTexto ? Empresa.marcaDaguaTexto() : "",
rodape: Y && Empresa.nomeDoc ? Empresa.nomeDoc() : "",
credito: Y && Empresa.creditoTexto ? Empresa.creditoTexto() : "",
clienteNome: W ? (W.nome || W.razaoSocial || "") : "",
obraNome: X ? (X.nome || "") : "",
padrao: Q(),
validade: d.validade(U, o(), q()),
numero: U.numero || "",
hojeISO: o()
}, { previa: !d.estaFechada(U), detalharAcrescimos: !!U.detalharAcrescimos });
var _ = CarpProposta.auditar(Z.html, V);
if (_.length) {
UI.modal("Proposta bloqueada", "<p>O documento levaria informação que o cliente não pode ver:</p>"
+ '<ul style="margin:0 0 0 18px">' + _.map(function ($) {
return "<li>" + l($.tipo === "palavra" ? 'a expressão "' + $.achado + '"' : $.achado + " — " + ($.motivo || "")) + "</li>";
}).join("") + "</ul><p class=\"muted\">Nada foi aberto. Avise o suporte.</p>",
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
b._abrirDoc("Proposta — " + (U.titulo || ""), Z.html);
};
function T(U) {
var V = U && U.financeiroId;
if (!V) return null;
try { return Store.obter(k(), "financeiro", V) || null; } catch (W) { return null; }
}
b.carpLancarReceita = function (U) {
if (b._bloqueado && b._bloqueado()) return;
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("financeiro")) {
UI.toast("Seu usuário não tem permissão no módulo Financeiro.", "erro"); return;
}
var V = Store.obter(k(), i, U.id);
if (!V) return;
if (!d.estaFechada(V)) {
UI.toast("Só proposta fechada vira receita — o preço precisa estar congelado.", "erro"); return;
}
if (!V.obraId) {
UI.toast("Escolha a obra na proposta antes: receita sem obra não entra no custo por obra.", "erro"); return;
}
var W = d.calcular(V, r());
if (!(Util.num(W.total) > 0)) { UI.toast("Esta proposta não tem valor para lançar.", "erro"); return; }
var X = T(V);
if (X) {
UI.toast("Esta proposta já foi lançada no Financeiro (" + m(X.valor) + ") — lançar de novo contaria a mesma venda duas vezes.", "erro");
return;
}
var Y = Store.obter(k(), "obras", V.obraId);
var Z = V.clienteId ? Store.obter(k(), "clientes", V.clienteId) : null;
var _ = o();
UI.modal("Lançar a receita desta proposta?", ""
+ "<p>Entra no Financeiro como <b>receita a receber</b> (status <b>Pendente</b>) — não como dinheiro já na conta. "
+ "Quando o cliente pagar, é lá que se dá a baixa.</p>"
+ '<div class="card" style="margin:10px 0">'
+ "<div><b>Valor</b> " + m(W.total) + "</div>"
+ "<div><b>Obra</b> " + l(Y ? Y.nome : "—") + "</div>"
+ "<div><b>Cliente</b> " + l(Z ? (Z.nome || Z.razaoSocial || "—") : "—") + "</div>"
+ "</div>"
+ '<p class="muted">Se a obra for parcelada, lance aqui o total e ajuste as parcelas no Financeiro — '
+ "as condições de pagamento da proposta são texto do documento, não viram parcelas sozinhas.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Lançar receita", classe: "primary", onClick: function () {
var $ = Store.salvar(k(), "financeiro", {
data: _,
desc: "Proposta " + (V.numero ? V.numero + " — " : "") + (V.titulo || "carpintaria"),
tipo: "receita",
categoria: "obra",
valor: Util.num(W.total),
status: "pendente",
obraId: V.obraId,
clienteId: V.clienteId || "",
origem: "carp_proposta",
origemId: V.id
});
if (!$ || !$.id) { UI.toast("Não consegui lançar no Financeiro. Tente de novo.", "erro"); return; }
V.financeiroId = $.id;
V.financeiroEm = _;
V.financeiroPor = L();
Store.salvar(k(), i, V);
UI.fecharModal();
UI.toast("Receita de " + m(W.total) + " lançada no Financeiro, a receber.", "ok");
App.render();
} }]);
};
b.registrarAcoes("carpintaria", {
"carp-aba": function (U) {
b._carpAba = U.aba || "propostas";
if (b._carpProp) b.carpVoltar(); else App.render();
},
"carp-nova-madeira": function () { b.carpFormMadeira(null); },
"carp-editar-madeira": function (U) { b.carpFormMadeira(Store.obter(k(), f, U.id)); },
"carp-novo-mo": function () { b.carpFormMO(null); },
"carp-editar-mo": function (U) { b.carpFormMO(Store.obter(k(), g, U.id)); },
"carp-novo-custo": function () { b.carpFormCusto(null); },
"carp-editar-custo": function (U) { b.carpFormCusto(Store.obter(k(), h, U.id)); },
"carp-salvar-param": function (U) { b.carpSalvarParam(U); },
"carp-nova-proposta": function () { b.carpNovaProposta(); },
"carp-abrir-proposta": function (U) { b.carpAbrir(U); },
"carp-voltar": function () { b.carpVoltar(); },
"carp-salvar-proposta": function (U) { b.carpSalvarProposta(U); },
"carp-add-madeira": function (U) { b.carpAddMadeira(U); },
"carp-add-mo": function (U) { b.carpAddMO(U); },
"carp-rm-madeira": function (U) { b.carpRmMadeira(U); },
"carp-rm-mo": function (U) { b.carpRmMO(U); },
"carp-add-extra": function (U) { b.carpAddExtra(U); },
"carp-rm-extra": function (U) { b.carpRmExtra(U); },
"carp-fechar-proposta": function (U) { b.carpFechar(U); },
"carp-reabrir": function (U) { b.carpReabrir(U); },
"carp-refazer": function (U) { b.carpRefazer(U); },
"carp-imprimir-proposta": function (U) { b.carpImprimirProposta(U); },
"carp-receita": function (U) { b.carpLancarReceita(U); },
"carp-novo-parceiro": function () { if (O()) b.carpFormParceiro(null); },
"carp-editar-parceiro": function (U) { if (O()) b.carpFormParceiro(Store.obter(k(), j, U.id)); },
"carp-publicar-parceiro": function (U) { if (O()) b.carpPublicarParceiro(U); },
"carp-ler-catalogos": function () { if (O()) b.carpLerCatalogos(); },
"carp-ver-catalogo": function (U) { b.carpVerCatalogo(U); }
});
b.registrarWire("carpintaria", function () {
if (!b._carpProp) return;
function U() {
var V = Store.obter(k(), i, b._carpProp);
if (!V) return;
G(V, d.calcular(V, r()));
Store.salvar(k(), i, V);
App.render();
}
Array.prototype.forEach.call(document.querySelectorAll('[id^="cx-m-mad"]'), function (V) {
V.onchange = U;
});
Array.prototype.forEach.call(document.querySelectorAll('[id^="cx-e-desc"]'), function (V) {
V.onchange = U;
});
Array.prototype.forEach.call(document.querySelectorAll('[id^="cx-e-mrg"]'), function (V) {
V.onchange = U;
});
});
})(typeof window !== "undefined" ? window : this);
