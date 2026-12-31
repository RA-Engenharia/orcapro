/*RA:4662d578d339eb69e2670890eb9e66e3:ddd98b6e2c3de0063126c8aa2a27d66c*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = a.RemunVar;
var e = "remun_param";
var f = "remun_apur";
function g() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function h(x) { return Util.esc(x == null ? "" : String(x)); }
function i(x) { return x == null ? "—" : Util.fmtMoeda(x); }
function j(x) { return x == null ? "—" : Util.fmtNum(x, 2); }
function k() {
var x = new Date();
return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2);
}
function l() { var x = c.lista(e); return x.length ? x[0] : { id: "remun-param" }; }
function m() {
var x = {};
function y(z) {
Object.keys(z || {}).forEach(function (A) {
if (x[A] === Infinity || z[A] === Infinity) { x[A] = Infinity; return; }
x[A] = (x[A] || 0) + z[A];
});
}
try { y(a.Producao.jaMedido(c.lista("producao_med"))); } catch (z) {}
try { y(d.jaPago(c.lista(f))); } catch (z) {}
return x;
}
b._rvAba = "apuracao";
b._rvObra = "";
b._rvComp = "";
b._rvFora = {};
function n() {
if (!b._rvComp) b._rvComp = k();
var x = d.periodoDe(b._rvComp);
var y = l();
var z = c.lista("rdo");
var A = c.lista("colaboradores");
var B = [];
try {
B = a.Producao.acumular(z, {
obraId: b._rvObra || undefined, de: x.de, ate: x.ate, jaMedido: m()
}).linhas;
} catch (G) { B = []; }
var C = d.equipeDaObra(A, B, b._rvObra, y);
var D = b._rvFora[b._rvObra || "*"] || {};
var E = C.filter(function (G) { return !D[G.id]; });
var F = d.apurar({
obraId: b._rvObra, competencia: b._rvComp, de: x.de, ate: x.ate,
producao: B, equipe: E, parametros: y
});
return { per: x, par: d.parametros(y), equipeToda: C, equipe: E, res: F, colabs: A };
}
function o() {
var x = (b._rvObra || "") + "|" + b._rvComp;
var y = null;
c.lista(f).forEach(function (z) {
if ((z.obraId || "") + "|" + (z.competencia || "") === x) y = z;
});
return y;
}
var p = a.Modulo;
b.renderRemunVar = function () {
var x = [["apuracao", "Apuração"], ["historico", "Histórico"], ["param", "Parâmetros"]];
var y = p.cab({ iconeHtml: c.svg("remunvar", 22), titulo: "Remuneração variável",
sub: "Pagamento por produção medida no diário · apuração, aprovação e envio à Folha Semanal" });
y += p.abas(x.map(function (z) {
return { id: z[0], rotulo: z[1], ativa: z[0] === b._rvAba, attrs: 'data-gacao="rv-aba"' };
}));
if (b._rvAba === "param") return y + v();
if (b._rvAba === "historico") return y + q() + u();
return y + r();
};
function q() {
var x = d.validarParametros(l());
if (!x.length) return "";
return p.aviso({ tom: "alerta", titulo: x.length + " parâmetro(s) por preencher",
texto: "Sem eles a apuração não fecha.",
acaoHtml: '<button class="btn sm" data-gacao="rv-aba" data-aba="param">Abrir Parâmetros</button>' });
}
function r() {
var x = n();
var y = x.res;
var z = c.lista("obras");
var A = o();
var B = A && (A.estado === "aprovada" || A.estado === "paga");
var C = "";
if (B) {
C += p.aviso({ tom: "ok", titulo: "Apuração já " + d.ESTADOS[A.estado].toLowerCase() + ".",
texto: "Aprovada por " + (A.aprovadaPor || "—") + " em " + (Util.fmtData(A.aprovadaEm) || "—") + ". "
+ "Os valores abaixo são os que foram homologados — o que o diário disser depois não muda esta apuração." });
} else if (!y.fecha || y.pendencias.length) {
C += p.aviso({ tom: y.fecha ? "alerta" : "erro", titulo: y.fecha ? "Antes de aprovar" : "O rateio não fechou com o pote.",
textoHtml: (y.fecha ? "" : "<span>Isso é centavo criado ou perdido — não aprove. Avise o suporte.</span>")
+ (y.pendencias.length ? '<ul style="margin:4px 0 0 18px">' + y.pendencias.map(function (G) { return "<li>" + h(G) + "</li>"; }).join("") + "</ul>" : "") });
} else C += q();
C += p.filtros([
c.campo("Obra *", '<select id="rv-obra" data-gacao="rv-obra">'
+ c.optsRec(z, "nome", b._rvObra, "— escolha a obra —") + "</select>"),
c.campo("Competência", '<input id="rv-comp" type="month" value="' + h(b._rvComp) + '">'),
c.campo("Período", '<div style="padding-top:9px" class="muted">' + h(Util.fmtDia(x.per.de)) + " a " + h(Util.fmtDia(x.per.ate)) + "</div>")
]);
if (B) return C + s(A.linhas, x.colabs, true) + t(A);
C += p.kpis([
{ rotulo: "Metragem aprovada", valor: j(y.m2) + " " + (y.unidade || ""), sub: "no período, ainda não paga" },
{ rotulo: "Pote", valor: i(y.pote), tom: "info", sub: y.porM2 == null ? "falta o R$/m²" : "a " + i(y.porM2) + " por " + (y.unidade || "") },
{ rotulo: "Parte da equipe", valor: i(y.equipeTotal), sub: y.quantosDividem + " pessoa(s) dividem" },
{ rotulo: "Parte individual", valor: i(y.individualTotal), sub: "de quem produziu" }
]);
var D;
if (!x.equipeToda.length) D = '<p class="muted" style="margin:0">Ninguém alocado nesta obra e ninguém com produção no período.</p>';
else {
var E = b._rvFora[b._rvObra || "*"] || {};
D = '<div class="flex" style="gap:16px;flex-wrap:wrap">' + x.equipeToda.map(function (G) {
var H = G.origem === "ambos" ? "alocado e produziu" : G.origem === "alocado" ? "alocado" : "produziu";
return '<label style="display:inline-flex;align-items:center;gap:6px">'
+ '<input type="checkbox" data-gacao="rv-equipe" data-cid="' + h(G.id) + '"' + (E[G.id] ? "" : " checked") + "> "
+ h(G.nome) + ' <span class="muted">(' + H + (G.semCadastro ? ", sem cadastro" : "") + ")</span></label>";
}).join("") + "</div>";
}
C += p.secao({ titulo: "Quem divide a parte da equipe",
sub: "O vínculo pessoa↔obra é um campo só, sem histórico: quem troca de obra no meio do mês muda o valor de todo mundo. Confira nome a nome antes de aprovar.",
corpoHtml: D });
if (Util.arr(y.avisos).length) {
C += p.secao({ titulo: "Para você saber",
corpoHtml: '<ul style="margin:0 0 0 18px">' + y.avisos.map(function (G) { return "<li>" + h(G) + "</li>"; }).join("") + "</ul>" });
}
C += s(y.linhas, x.colabs, false);
var F = y.completa && y.fecha;
C += '<div class="flex mt">'
+ '<button class="btn primary"' + (F ? "" : " disabled") + ' data-gacao="rv-aprovar">'
+ "Aprovar apuração de " + h(b._rvComp) + " (2º nível)</button>"
+ '<span class="muted" style="align-self:center;margin-left:12px">A aprovação da gestão é o que transforma metragem em valor a pagar.</span></div>';
return C;
}
function s(x, y, z) {
x = Util.arr(x);
if (!x.length) return p.secao({ corpoHtml: p.vazio({ icone: "grafico", titulo: "Nenhuma linha para pagar neste período",
texto: "Só entra metragem de diário aprovado (1º nível, o encarregado) e que ainda não foi paga, nem por aqui, nem pela tela de Produção." }) });
var A = {}; Util.arr(y).forEach(function (D) { if (D && D.id) A[D.id] = D; });
var B = '<table class="tbl"><thead><tr><th>Colaborador</th><th>Função</th><th class="num">Metragem</th>'
+ '<th class="num">Equipe</th><th class="num">Individual</th><th class="num">Total</th></tr></thead><tbody>';
var C = 0;
x.forEach(function (D) {
var E = A[D.colaboradorId] || {};
C += (D.totalCent || 0);
B += "<tr><td><b>" + h(D.nome || E.nome || D.colaboradorId) + "</b></td><td>" + h(E.funcao || "—") + '</td>'
+ '<td class="num">' + (D.m2 ? j(D.m2) : "—") + '</td>'
+ '<td class="num">' + i(z ? D.equipeCent / 100 : D.equipe) + '</td>'
+ '<td class="num">' + i(z ? D.individualCent / 100 : D.individual) + '</td>'
+ '<td class="num"><b>' + i(z ? D.totalCent / 100 : D.total) + "</b></td></tr>";
});
B += '</tbody><tfoot><tr><td colspan="5" class="num"><b>Total</b></td><td class="num"><b>' + i(C / 100) + "</b></td></tr></tfoot></table>";
return p.secao({ titulo: "Quem recebe", sub: "Só entra metragem de diário aprovado (1º nível) e ainda não paga, nem por aqui, nem pela Produção.", corpoHtml: B });
}
function t(x) {
var y = Util.arr(x.fsLancamentos).filter(function (A) {
return !!Store.obter(g(), "fs_lancamentos", A);
});
var z = x.estado === "paga" && y.length > 0;
return '<div class="flex mt">'
+ '<button class="btn primary"' + (z ? " disabled" : "") + ' data-gacao="rv-folha" data-id="' + x.id + '">'
+ (z ? "Já enviada para a Folha" : "Mandar para a Folha Semanal") + "</button>"
+ '<span class="muted" style="align-self:center;margin-left:12px">'
+ (z ? "O pagamento é feito na Folha Semanal." : "Cria um lançamento por pessoa, do tipo Produtividade medida.")
+ "</span></div>";
}
function u() {
var x = c.lista(f).slice().sort(function (A, B) { return String(B.competencia || "").localeCompare(String(A.competencia || "")); });
if (!x.length) return p.secao({ corpoHtml: p.vazio({ icone: "grafico", titulo: "Nenhuma apuração fechada ainda",
texto: "A apuração aprovada na aba Apuração aparece aqui, com a porta para mandar à Folha Semanal." }) });
var y = {}; c.lista("obras").forEach(function (A) { y[A.id] = A.nome; });
var z = '<table class="tbl"><thead><tr><th>Competência</th><th>Obra</th><th class="num">Metragem</th><th class="num">Total</th><th>Situação</th><th>Aprovada por</th><th></th></tr></thead><tbody>';
x.forEach(function (A) {
var B = Util.arr(A.linhas).reduce(function (E, F) { return E + (F.totalCent || 0); }, 0);
var C = Util.arr(A.fsLancamentos).filter(function (E) {
return !!Store.obter(g(), "fs_lancamentos", E);
}).length;
var D = (A.estado === "aprovada" || (A.estado === "paga" && !C))
? '<button class="btn sm primary" data-gacao="rv-folha" data-id="' + h(A.id) + '">Mandar para a Folha Semanal</button>'
: (C ? '<span class="muted">' + C + " lançamento(s) na folha</span>" : "");
z += "<tr><td><b>" + h(A.competencia) + "</b></td><td>" + h(y[A.obraId] || "— todas —") + '</td>'
+ '<td class="num">' + j(A.m2) + '</td><td class="num">' + i(B / 100) + "</td>"
+ "<td>" + h(d.ESTADOS[A.estado] || A.estado) + "</td><td>" + h(A.aprovadaPor || "—") + "</td>"
+ "<td>" + D + "</td></tr>";
});
return p.secao({ titulo: "Apurações", sub: "A mais recente primeiro.", corpoHtml: z + "</tbody></table>" });
}
function v() {
var x = l(), y = d.parametros(x);
var z = d.validarParametros(x);
var A = "";
if (z.length) {
A += p.aviso({ tom: "alerta", titulo: "Falta preencher",
textoHtml: '<ul style="margin:4px 0 0 18px">' + z.map(function (C) { return "<li>" + h(C) + "</li>"; }).join("") + "</ul>" });
}
var B = '<div class="row">'
+ c.campo("Valor por m² produzido (R$) *", c.inp("rp-m2", x.porM2))
+ c.campo("Quanto do pote é da equipe (%)", c.inp("rp-rat", x.rateioEquipePct == null ? 50 : x.rateioEquipePct))
+ c.campo("Periodicidade do acerto", c.sel("rp-per", c.opts([["mensal", d.PERIODOS.mensal], ["quinzenal", d.PERIODOS.quinzenal], ["semanal", d.PERIODOS.semanal]], y.periodicidade)))
+ "</div><div class=\"row\">"
+ c.campo('Quem é "a equipe"', c.sel("rp-eq", c.opts([["obra", d.EQUIPES.obra], ["produtores", d.EQUIPES.produtores], ["empresa", d.EQUIPES.empresa]], y.equipe)))
+ "</div>"
+ '<p class="muted" style="margin:16px 0 6px"><b>Parte fixa</b> — guardada aqui para não se perder, e que <b>não entra</b> em nenhuma conta desta tela.</p>'
+ '<div class="row">'
+ c.campo("Piso da categoria (R$)", c.inp("rp-piso", x.pisoCategoria))
+ c.campo("Vale alimentação mensal (R$)", c.inp("rp-va", x.valeAlimentacao))
+ "</div>"
+ '<div class="flex mt"><button class="btn primary" data-gacao="rv-salvar-param">Salvar parâmetros</button></div>';
return A + p.secao({ titulo: "Parâmetros do pagamento", corpoHtml: B });
}
function w(x) {
if (b._bloqueado && b._bloqueado()) return false;
if (typeof Auth === "undefined") return true;
var y = !Auth.papel || Auth.papel() !== "usuario";
var z = (Auth.usuario && Auth.usuario()) || null;
var A = y || !!(z && (z.aprovador === true || z._aprovador === true));
if (!A) {
UI.toast("Só a gestão (ou quem ela nomeou como aprovador) pode " + x + ".", "erro");
return false;
}
if (Auth.podeModulo && !Auth.podeModulo("remunvar")) {
UI.toast("Seu usuário não tem permissão no módulo Remuneração variável.", "erro");
return false;
}
return true;
}
b.registrarAcoes("remunvar", {
"rv-aba": function (x) { b._rvAba = x.aba || "apuracao"; App.render(); },
"rv-obra": function (x) { b._rvObra = x && x.value != null ? String(x.value) : ""; App.render(); },
"rv-equipe": function (x) {
var y = b._rvObra || "*";
b._rvFora[y] = b._rvFora[y] || {};
var z = document.querySelector('[data-gacao="rv-equipe"][data-cid="' + x.cid + '"]');
if (z && z.checked) delete b._rvFora[y][x.cid];
else b._rvFora[y][x.cid] = 1;
App.render();
},
"rv-salvar-param": function () {
if (!w("mudar os parâmetros do pagamento")) return;
var x = l();
x.porM2 = c.v("rp-m2") === "" ? null : Util.num(c.v("rp-m2"));
x.rateioEquipePct = c.v("rp-rat") === "" ? 50 : Util.num(c.v("rp-rat"));
x.periodicidade = c.v("rp-per");
x.equipe = c.v("rp-eq");
x.pisoCategoria = c.v("rp-piso") === "" ? null : Util.num(c.v("rp-piso"));
x.valeAlimentacao = c.v("rp-va") === "" ? null : Util.num(c.v("rp-va"));
Store.salvar(g(), e, x);
UI.toast("Parâmetros salvos.", "ok");
App.render();
},
"rv-aprovar": function () {
if (!w("aprovar a apuração")) return;
var x = n();
var y = x.res;
var z = (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "";
UI.modal("Aprovar a apuração de " + h(b._rvComp) + "?",
"<p>Isto é o <b>2º nível</b>: a homologação da gestão. Depois dela o valor está pronto para pagamento e "
+ "a metragem usada fica marcada como paga — não entra em apuração nenhuma de novo.</p>"
+ "<p><b>" + j(y.m2) + " " + h(y.unidade) + "</b> · pote de <b>" + i(y.pote) + "</b> · "
+ Util.arr(y.linhas).length + " pessoa(s).</p>"
+ (Util.num(y.m2Fora) > 0
? '<div class="card" style="border-left:4px solid #dc2626;margin-top:8px">'
+ "<b>" + j(y.m2) + " " + h(y.unidade) + " entram nesta conta · "
+ j(y.m2Fora) + " ficam de fora</b>, por estarem em outra unidade (ou sem unidade) no diário.<br>"
+ "Essa metragem <b>não é paga aqui</b>, e a apuração não pode ser reaberta depois. "
+ "Se algum lançamento devia entrar, <b>corrija a unidade no diário antes de aprovar</b>.</div>"
: ""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aprovar", classe: "primary", onClick: function () {
var A = o() || { obraId: b._rvObra, competencia: b._rvComp, estado: "rascunho" };
var B = d.aprovar(A, y, z, Util.agoraISO());
if (!B.ok) { UI.toast(B.motivos.join(" "), "erro"); return; }
Store.salvar(g(), f, A);
UI.fecharModal();
UI.toast("Apuração aprovada.", "ok");
App.render();
} }]);
},
"rv-folha": function (x) {
if (!w("mandar a apuração para a folha")) return;
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("folhasemanal")) {
UI.toast("Seu usuário não tem permissão na Folha Semanal — é nela que o pagamento é gravado.", "erro"); return;
}
var y = Store.obter(g(), f, x.id);
if (!y) return;
if (y.estado !== "aprovada" && y.estado !== "paga") {
UI.toast("Só apuração aprovada pela gestão vai para a folha.", "erro"); return;
}
var z = Util.arr(y.fsLancamentos).filter(function (E) {
return !!Store.obter(g(), "fs_lancamentos", E);
});
if (y.estado === "paga" && z.length) {
UI.toast("Esta apuração já está lançada na Folha Semanal (" + z.length + " lançamento(s)) — lançar de novo pagaria duas vezes.", "erro");
return;
}
if (typeof a.FolhaSemanal === "undefined") {
UI.toast("A Folha Semanal não está disponível nesta instalação.", "erro");
return;
}
var A = d.paraFolha(y, c.lista("colaboradores"));
if (!A.length) { UI.toast("Nada a lançar.", "erro"); return; }
var B = d.periodoDe(y.competencia);
var C = b._prodSemanaDe(B.ate, a.FolhaSemanal) || a.FolhaSemanal.chaveSemana(new Date());
var D = [];
A.forEach(function (E) {
E.semana = C;
var F = Store.salvar(g(), "fs_lancamentos", E);
if (F && F.id) D.push(F.id);
});
y.fsLancamentos = D;
y.estado = "paga";
y.enviadaFolhaEm = Util.agoraISO();
Store.salvar(g(), f, y);
UI.toast(A.length + " lançamento(s) enviados para a Folha Semanal.", "ok");
App.render();
}
});
b.registrarWire("remunvar", function () {
var x = document.getElementById("rv-comp");
if (!x) return;
x.onchange = function () {
if (!this.value) return;
b._rvComp = this.value;
App.render();
};
});
})(typeof window !== "undefined" ? window : this);
