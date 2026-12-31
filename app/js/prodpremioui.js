/*RA:0df7ccce4e9fb2090da50f189780f12c:3f15b1dc24a2e65395d050923c42e00a*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao, c = b.ui, d = a.ProdPremio, e = a.Modulo;
var f = "pp_config";
var g = "pp_lanc";
var h = "pp_oc";
var i = "pp_fech";
var j = "pp-config";
var k = "prodpremio";
function l() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function m(U) { return Util.esc(U == null ? "" : String(U)); }
function n(U) { return U == null ? "—" : Util.fmtMoeda(U); }
function o(U, V) { return U == null ? "—" : Util.fmtNum(U, V == null ? 2 : V); }
function p(U) { return U == null ? "—" : Util.fmtNum(U, 1) + " %"; }
function q(U) { return Array.isArray(U) ? U : []; }
function r() { var U = new Date(); return U.getFullYear() + "-" + ("0" + (U.getMonth() + 1)).slice(-2) + "-" + ("0" + U.getDate()).slice(-2); }
function s() { return r().slice(0, 7); }
function t() { var U = c.lista(f); return U.length ? U[0] : null; }
function u() { return typeof Auth === "undefined" || !Auth.papel || Auth.papel() !== "usuario"; }
function v() {
if (u()) return true;
var U = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || null;
return !!(U && (U.aprovador === true || U._aprovador === true));
}
function w(U, V) { if (!U) { UI.toast(V, "erro"); return false; } return true; }
function x() {
var U = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
return (typeof Auth !== "undefined" && Auth.nome && Auth.nome()) || U.email || U.usuarioId || "";
}
function y(U, V) { return d.mesHomologado(c.lista(i), U, V); }
function z(U, V) {
if (y(U, String(V || "").slice(0, 7))) { UI.toast(d.MSG_MES_TRAVADO, "erro"); return false; }
return true;
}
b._ppAba = b._ppAba || "painel";
b._ppObra = b._ppObra || "";
b._ppComp = b._ppComp || "";
b._ppEq = b._ppEq || "";
b._ppEdit = null;
function A(U, V) {
var W = q(U && U.obras).filter(function (X) { return X && X.id === V; })[0];
return W && W.fonte === "rdo" ? "rdo" : "lancamento";
}
function B(U) {
var V = {}; q(U && U.colaboradores).forEach(function (X) { if (X && X.id) V[X.id] = X; });
var W = [];
c.lista("colaboradores").forEach(function (X) {
var Y = V[X.id] || {};
W.push({ id: X.id, nome: X.nome || X.id, funcaoId: Y.funcaoId || "", equipeId: Y.equipeId || "" });
delete V[X.id];
});
Object.keys(V).forEach(function (X) { W.push({ id: X, nome: V[X].nome || X, funcaoId: V[X].funcaoId || "", equipeId: V[X].equipeId || "", semCadastro: true }); });
return W;
}
function C() {
if (!b._ppComp) b._ppComp = s();
var U = t(), V = d.periodoDe(b._ppComp), W = b._ppObra;
if (!U) return { cfg: null, per: V };
var X = c.lista(g).filter(function (ma) { return ma.data >= V.de && ma.data <= V.ate; });
var Y = c.lista(h).filter(function (ma) { return ma.data >= V.de && ma.data <= V.ate; });
var Z = c.lista("rdo"), _ = {};
c.lista("obras").forEach(function (ma) { if (ma && ma.id) _[ma.id] = 1; });
X.forEach(function (ma) { if (ma.obraId) _[ma.obraId] = 1; });
Y.forEach(function (ma) { if (ma.obraId) _[ma.obraId] = 1; });
Z.forEach(function (ma) { if (ma && ma.obraId && ma.data >= V.de && ma.data <= V.ate) _[ma.obraId] = 1; });
if (W) _[W] = 1;
var $ = d.ocorrenciasAprovadas(Y);
var aa = $.filter(function (ma) { return ma.tipo !== "sem_frente"; });
var ba = $.filter(function (ma) { return ma.tipo === "sem_frente"; });
var ca = [], da = [], ea = {}, fa = {};
Object.keys(_).forEach(function (ma) {
var na = fa[ma] = A(U, ma);
if (na === "rdo") {
var oa = d.apontamentosDoRdo(Z, U.vinculos || {}, { obraId: ma, de: V.de, ate: V.ate, parametros: U.parametros });
ca = ca.concat(oa.apontamentos);
if (!W || W === ma) {
da = da.concat(oa.pendentes);
oa.semVinculo.forEach(function (pa) {
var qa = ea[pa.identidade] || (ea[pa.identidade] = { identidade: pa.identidade, servico: pa.servico, unidade: pa.unidade, qtd: 0 });
qa.qtd += pa.qtd;
});
}
} else {
X.filter(function (pa) { return pa.obraId === ma && d.ESTADOS[pa.estado] && d.ESTADOS[pa.estado].conta; })
.forEach(function (pa) { ca = ca.concat(d.apontamentosDoLancamento(pa, U.parametros, aa)); });
}
});
var ga = X.filter(function (ma) { return !W || ma.obraId === W; });
var ha = Y.filter(function (ma) { return !W || ma.obraId === W; });
ca = d.aplicarOcorrencias(ca, aa);
var ia = B(U);
var ja = {}; for (var ka in U) if (Object.prototype.hasOwnProperty.call(U, ka)) ja[ka] = U[ka];
ja.colaboradores = ia;
var la = d.apurar({ config: ja, apontamentos: ca, diasSemFrente: ba, obraId: W || undefined, de: V.de, ate: V.ate });
return { cfg: U, conf: ja, per: V, fonte: W ? A(U, W) : "", lancs: ga, ocs: ha, res: la, colabs: ia, pendRdo: da,
semVinculo: Object.keys(ea).map(function (ma) { return ea[ma]; }),
naoAprovados: ga.filter(function (ma) { return fa[ma.obraId] !== "rdo" && !(d.ESTADOS[ma.estado] && d.ESTADOS[ma.estado].conta); }).length,
ocsPendentes: ha.filter(function (ma) { return !d.ocorrenciaAprovada(ma); }).length };
}
b.renderProdPremio = function () {
var U = u();
var V = [["painel", "Painel"], ["lancar", "Lançar o dia"], ["metas", "Metas"], ["equipe", "Equipe e custos"]];
if (U) V.push(["fechamento", "Fechamento"]);
if (b._ppAba === "fechamento" && !U) b._ppAba = "painel";
var W = c.lista("obras");
var X = t();
var Y = e.cab({ iconeHtml: c.svg("prodpremio", 22), titulo: "Produtividade e prêmio",
sub: "Meta por serviço, medição diária e prêmio do mês",
obraHtml: '<select id="pp-obra" data-gacao="pp-obra" aria-label="Obra">' + c.optsRec(W, "nome", b._ppObra, "Todas as obras") + "</select>",
acoes: [U ? '<button class="btn" data-gacao="pp-importar">Importar configuração</button>' : "",
X && U ? '<button class="btn" data-gacao="pp-exportar-cfg">Exportar configuração</button>' : ""],
primariaHtml: X ? '<button class="btn primary" data-gacao="pp-aba" data-aba="lancar">+ Lançar o dia</button>' : "" });
Y += '<input type="file" id="pp-arq" accept=".json,application/json" hidden>';
if (!X) {
return Y + e.secao({ corpoHtml: e.vazio({ icone: "grafico", titulo: "Nenhuma configuração de produtividade",
texto: "Importe o arquivo de configuração (funções, equipes, metas por serviço e regra do prêmio). Depois vincule os colaboradores às equipes.",
acaoHtml: '<button class="btn primary" data-gacao="pp-importar">Importar configuração</button>' }) });
}
Y += e.abas(V.map(function (_) { return { id: _[0], rotulo: _[1], ativa: _[0] === b._ppAba, attrs: 'data-gacao="pp-aba"' }; }));
var Z = C();
if (b._ppAba === "lancar") return Y + I(Z);
if (b._ppAba === "metas") return Y + N(Z);
if (b._ppAba === "equipe") return Y + O(Z);
if (b._ppAba === "fechamento") return Y + Q(Z);
return Y + G(Z);
};
function D(U) {
var V = Math.max(0, Math.min(100, U || 0));
return '<div style="height:8px;border-radius:4px;background:var(--linha);min-width:80px"><div style="height:8px;border-radius:4px;width:' + V + '%;background:' + (V >= 100 ? "var(--verde)" : "var(--aco)") + '"></div></div>';
}
function E(U) {
return e.filtros([c.campo("Mês", '<input id="pp-comp" type="month" value="' + m(b._ppComp) + '">'),
c.campo("Período", '<div style="padding-top:9px" class="muted">' + m(Util.fmtDia(U.per.de)) + " a " + m(Util.fmtDia(U.per.ate)) + "</div>")]);
}
function F(U) {
var V = U.res, W = V.pendencias.slice();
if (U.semVinculo.length) W.push(U.semVinculo.length + " serviço(s) do diário sem vínculo com meta — veja a aba Metas.");
if (U.pendRdo.length) W.push(U.pendRdo.length + " lançamento(s) de diário ainda não aprovado(s) — não entram até o encarregado aprovar.");
if (U.ocsPendentes) W.push(U.ocsPendentes + " ocorrência(s) aguardando aprovação da gestão — não entram na conta.");
if (U.naoAprovados) W.push(U.naoAprovados + " lançamento(s) do mês ainda sem aprovação da gestão — não entram na conta.");
var X = c.lista("remun_param")[0];
if (X && X.porM2 != null && X.porM2 !== "") W.push("A Remuneração variável por m² também está configurada. Se as duas valerem, o mesmo m² paga duas vezes — confirme qual regra vale.");
if (!W.length) return "";
return e.aviso({ tom: "alerta", titulo: "Antes de fechar o mês", textoHtml: '<ul style="margin:4px 0 0 18px">' + W.map(function (Y) { return "<li>" + m(Y) + "</li>"; }).join("") + "</ul>" });
}
function G(U) {
var V = U.res, W = F(U) + E(U);
var X = V.ranking[0], Y = V.pessoas.reduce(function (ba, ca) { return Math.max(ba, ca.sequencia || 0); }, 0);
W += e.kpis([
{ rotulo: "Atingimento da obra", valor: p(V.atingimentoObraPct), tom: V.atingimentoObraPct >= 100 ? "pos" : (V.atingimentoObraPct != null && V.atingimentoObraPct < V.parametros.gatilhoPct ? "alerta" : "info"), sub: "meta = 100 %" },
{ rotulo: "Melhor equipe", valor: X ? X.nome : "—", sub: X ? p(X.atingimentoPct) : "sem lançamento" },
{ rotulo: "Maior sequência", valor: Y + " dia(s)", sub: "seguidos com nota ≥ 100 %" },
{ rotulo: "Prêmio projetado", valor: u() ? n(V.totalPremio) : "—", sub: u() ? "se o mês fechasse hoje" : "visível só para a gestão" }
]);
var Z = V.ranking.length ? '<table class="tbl"><thead><tr><th>#</th><th>EQUIPE</th><th class="num">PESSOAS</th><th>ATINGIMENTO</th><th class="num">%</th><th>SELO</th></tr></thead><tbody>' +
V.ranking.map(function (ba, ca) {
return "<tr><td>" + (ca + 1) + "</td><td><b>" + m(ba.nome) + '</b></td><td class="num">' + ba.pessoas + "</td><td>" + D(ba.atingimentoPct) + '</td><td class="num">' + p(ba.atingimentoPct) + "</td><td>" +
(ba.semPortao ? e.pilula("Mês sem retrabalho", "ok") : e.pilula("Teve portão", "neutro")) + "</td></tr>";
}).join("") + "</tbody></table>"
: e.vazio({ icone: "grafico", titulo: "Ainda sem produção aprovada neste mês", texto: "O ranking aparece quando o primeiro lançamento é aprovado pela gestão." });
W += e.secao({ titulo: "Ranking das equipes", sub: "Por equipe, nunca por pessoa: a meta é coletiva.", corpoHtml: Z });
var _ = V.metas, $ = q(U.cfg.servicos);
var aa = V.progresso.length ? '<table class="tbl"><thead><tr><th>SERVIÇO</th><th class="num">FEITO</th><th class="num">TOTAL</th><th>PROGRESSO</th></tr></thead><tbody>' +
V.progresso.map(function (ba) { return "<tr><td>" + m(ba.nome) + '</td><td class="num">' + o(ba.feito) + " " + m(ba.unidade) + '</td><td class="num">' + (ba.total ? o(ba.total) + " " + m(ba.unidade) : "—") + "</td><td>" + (ba.pct != null ? D(ba.pct) : "") + "</td></tr>"; }).join("") + "</tbody></table>"
: '<p class="muted" style="margin:0">Nenhum serviço medido no mês.</p>';
W += e.secao({ titulo: "Progresso da obra no mês", corpoHtml: aa });
W += e.secao({ titulo: "Meta do dia por serviço", sub: "Para a equipe padrão completa, em 8,8 h.",
corpoHtml: '<table class="tbl"><thead><tr><th>SERVIÇO</th><th>EQUIPE</th><th class="num">META / DIA</th></tr></thead><tbody>' +
$.map(function (ba) { var ca = _[ba.id] || {}, da = q(U.cfg.equipes).filter(function (ea) { return ea.id === ba.equipePadrao; })[0]; return "<tr><td>" + m(ba.nome) + "</td><td>" + m((da && da.nome) || ba.equipePadrao) + '</td><td class="num"><b>' + (ca.metaDia ? o(ca.metaDia) + " " + m(ba.unidade) : e.pilula("sem meta", "alerta")) + "</b></td></tr>"; }).join("") + "</tbody></table>" });
if (u()) W += e.secao({ titulo: "Prêmio projetado por pessoa", sub: "Só a gestão vê esta lista. O portal do cliente nunca recebe nome nem metragem." + (b._ppObra ? " O teto é da pessoa no mês: o prêmio dela se divide entre as obras pelos dias trabalhados em cada uma." : ""), corpoHtml: H(V.pessoas) });
return W;
}
function H(U) {
if (!U.length) return '<p class="muted" style="margin:0">Ninguém com dia apurado no mês.</p>';
return '<table class="tbl"><thead><tr><th>COLABORADOR</th><th>FUNÇÃO</th><th class="num">DIAS</th><th class="num">ATINGIMENTO</th><th class="num">FRAÇÃO</th><th class="num">PRÊMIO</th><th></th></tr></thead><tbody>' +
U.map(function (V) {
return "<tr><td><b>" + m(V.nome) + "</b></td><td>" + m(V.funcaoNome || V.funcaoId || "—") + '</td><td class="num">' + V.diasQueContam + '</td><td class="num">' + p(V.atingimentoPct) +
'</td><td class="num">' + p(100 * V.fracaoMes) + '</td><td class="num"><b>' + (V.premio == null ? e.pilula("pendente", "alerta") : n(V.premio)) + "</b></td><td>" + (V.pendencia ? m(V.pendencia) : "") + "</td></tr>";
}).join("") + "</tbody></table>";
}
function I(U) {
var V = U.cfg, W = E(U);
if (!b._ppObra) return W + e.secao({ corpoHtml: e.vazio({ icone: "obra", titulo: "Escolha a obra no alto da tela", texto: "O lançamento é sempre de uma obra." }) });
if (U.fonte === "rdo") W += e.aviso({ tom: "info", titulo: "Nesta obra a produção vem do Diário (RDO).", texto: "Lance a produção no diário; aqui ficam só as ocorrências (falta, retrabalho, EPI, chuva). Para lançar por aqui, troque a fonte na aba Metas." });
if (y(b._ppObra, b._ppComp)) W += e.aviso({ tom: "alerta", titulo: "Mês homologado.", texto: d.MSG_MES_TRAVADO });
var X = b._ppEdit ? Store.obter(l(), g, b._ppEdit) : null;
if (U.fonte === "lancamento") {
var Y = q(V.equipes), Z = (X && X.equipeId) || b._ppEq || (Y[0] && Y[0].id) || "";
var _ = U.colabs.filter(function (fa) { return fa.equipeId === Z; });
var $ = {}; q(X && X.membros).forEach(function (fa) { $[fa.colaboradorId] = fa; });
var aa = {}; q(X && X.semEpi).forEach(function (fa) { aa[fa] = 1; });
var ba = '<div class="flex" style="gap:12px;flex-wrap:wrap">' +
c.campo("Data *", '<input id="pp-l-data" type="date" value="' + m((X && X.data) || r()) + '">') +
c.campo("Equipe *", '<select id="pp-l-eq" data-gacao="pp-l-eq" style="min-width:220px">' + Y.map(function (fa) { return '<option value="' + m(fa.id) + '"' + (fa.id === Z ? " selected" : "") + ">" + m(fa.nome || fa.id) + "</option>"; }).join("") + "</select>") + "</div>";
ba += _.length ? '<table class="tbl" style="margin-top:8px"><thead><tr><th>ESTAVA</th><th>COLABORADOR</th><th class="num">HORAS</th><th class="num">APOIO (H)</th><th>FALTA</th><th>SEM EPI</th></tr></thead><tbody>' +
_.map(function (fa) {
var ga = $[fa.id], ha = !X || !!ga;
return '<tr><td><input type="checkbox" id="pp-m-' + m(fa.id) + '"' + (ha ? " checked" : "") + "></td><td>" + m(fa.nome) + "</td>" +
'<td class="num"><input id="pp-h-' + m(fa.id) + '" inputmode="decimal" style="width:70px" value="' + m(ga && ga.horas != null ? Util.fmtNum(ga.horas, 1) : Util.fmtNum(d.parametros(V.parametros).horasDia, 1)) + '"></td>' +
'<td class="num"><input id="pp-a-' + m(fa.id) + '" inputmode="decimal" style="width:70px" value="' + m(ga && ga.apoio ? Util.fmtNum(ga.apoio, 1) : "") + '"></td>' +
'<td><select id="pp-f-' + m(fa.id) + '"><option value="">—</option><option value="injustificada"' + (ga && ga.falta === "injustificada" ? " selected" : "") + '>Injustificada</option><option value="justificada"' + (ga && ga.falta === "justificada" ? " selected" : "") + ">Justificada</option></select></td>" +
'<td><input type="checkbox" id="pp-e-' + m(fa.id) + '"' + (aa[fa.id] ? " checked" : "") + "></td></tr>";
}).join("") + "</tbody></table>"
: '<p class="muted">Ninguém vinculado a esta equipe. Vincule os colaboradores na aba "Equipe e custos".</p>';
var ca = q(X && X.itens);
ba += '<table class="tbl" style="margin-top:8px"><thead><tr><th>SERVIÇO PRODUZIDO</th><th class="num">QUANTIDADE</th></tr></thead><tbody>';
for (var da = 0; da < 4; da++) {
var ea = ca[da] || {};
ba += '<tr><td><select id="pp-s-' + da + '" style="min-width:320px"><option value="">—</option>' + q(V.servicos).map(function (fa) { return '<option value="' + m(fa.id) + '"' + (fa.id === ea.servicoId ? " selected" : "") + ">" + m(fa.nome) + " (" + m(fa.unidade) + ")</option>"; }).join("") + "</select></td>" +
'<td class="num"><input id="pp-q-' + da + '" inputmode="decimal" style="width:100px" value="' + m(ea.qtd ? Util.fmtNum(ea.qtd, 2) : "") + '"></td></tr>';
}
ba += "</tbody></table>";
ba += '<label style="display:inline-flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" id="pp-l-ret"' + (X && X.retrabalho ? " checked" : "") + "> Houve retrabalho apontado pelo encarregado (o dia vale zero para a equipe)</label>";
ba += '<div class="flex mt" style="gap:8px"><button class="btn" data-gacao="pp-l-salvar">' + (X ? "Salvar correção" : "Salvar rascunho") + '</button><button class="btn primary" data-gacao="pp-l-salvar" data-enviar="1">Salvar e enviar ao encarregado</button>' +
(X ? '<button class="btn ghost" data-gacao="pp-l-cancelar">Cancelar edição</button>' : "") + "</div>";
W += e.secao({ titulo: X ? "Corrigir lançamento" : "Produção do dia por equipe", sub: "A produção da equipe se divide pelas horas de quem estava. Só conta depois do encarregado e da gestão.", corpoHtml: ba });
W += e.secao({ titulo: "Lançamentos do mês", corpoHtml: K(U) });
}
W += e.secao({ titulo: "Ocorrências do dia", sub: "Falta, presença do encarregado, horas de apoio, retrabalho, EPI e dia sem frente (chuva).", corpoHtml: M(U) });
return W;
}
function J(U, V) {
var W = d.apontamentosDoLancamento(U, V.parametros), X = d.metas(V), Y = 0, Z = 0, _ = d.parametros(V.parametros);
W.forEach(function ($) {
if ($.falta) return;
Z += Math.max(0, $.horas - ($.apoio || 0)) / _.horasDia;
q($.itens).forEach(function (aa) { var ba = X[aa.servicoId]; if (ba && ba.metaDia && ba.pessoasPadrao) Y += aa.qtd * ba.pessoasPadrao / ba.metaDia; });
});
return Z > 0 ? 100 * Y / Z : null;
}
function K(U) {
var V = U.cfg, W = {}; q(V.servicos).forEach(function (_) { W[_.id] = _; });
var X = {}; q(V.equipes).forEach(function (_) { X[_.id] = _; });
var Y = U.lancs.slice().sort(function (_, $) { return _.data < $.data ? 1 : -1; });
if (!Y.length) return '<p class="muted" style="margin:0">Nenhum lançamento neste mês.</p>';
var Z = { rascunho: "neutro", enviado: "alerta", aprovado_encarregado: "info", aprovado: "ok", devolvido: "erro" };
return '<table class="tbl"><thead><tr><th>DATA</th><th>EQUIPE</th><th>PRODUÇÃO</th><th class="num">ATINGIMENTO</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>' +
Y.map(function (_) {
var $ = _.estado || "rascunho", aa = [];
if ($ === "rascunho" || $ === "devolvido") { aa.push('<button class="btn sm" data-gacao="pp-l-editar" data-id="' + m(_.id) + '">Corrigir</button>'); aa.push('<button class="btn sm" data-gacao="pp-l-mover" data-acao="enviar" data-id="' + m(_.id) + '">Enviar</button>'); }
if ($ === "enviado" || $ === "aprovado_encarregado") { aa.push('<button class="btn sm" data-gacao="pp-l-mover" data-acao="aprovar" data-id="' + m(_.id) + '">Aprovar</button>'); aa.push('<button class="btn sm" data-gacao="pp-l-mover" data-acao="devolver" data-id="' + m(_.id) + '">Devolver</button>'); }
if ($ === "rascunho") aa.push('<button class="btn sm ghost" data-gacao="pp-l-excluir" data-id="' + m(_.id) + '">Excluir</button>');
if ($ === "aprovado" && u() && !y(_.obraId, String(_.data || "").slice(0, 7))) aa.push('<button class="btn sm ghost" data-gacao="pp-l-mover" data-acao="reabrir" data-id="' + m(_.id) + '">Reabrir lançamento</button>');
return "<tr><td>" + m(Util.fmtDia(_.data)) + "</td><td>" + m((X[_.equipeId] || {}).nome || _.equipeId) + "</td><td>" +
q(_.itens).map(function (ba) { var ca = W[ba.servicoId] || {}; return m(o(ba.qtd)) + " " + m(ca.unidade || "") + " " + m(ca.nome || ba.servicoId); }).join("<br>") +
(_.retrabalho ? "<br>" + e.pilula("retrabalho", "erro") : "") + '</td><td class="num">' + p(J(_, V)) + "</td><td>" + e.pilula((d.ESTADOS[$] || {}).rotulo || $, Z[$] || "neutro") + "</td><td>" + aa.join(" ") + "</td></tr>";
}).join("") + "</tbody></table>";
}
var L = [["falta_injustificada", "Falta injustificada (conta zero)"], ["falta_justificada", "Falta justificada (fora da conta)"], ["presenca", "Presença sem produção (encarregado)"],
["apoio", "Horas de apoio (saem da conta)"], ["retrabalho", "Retrabalho (portão)"], ["sem_epi", "Sem EPI (portão)"], ["sem_frente", "Dia sem frente / chuva (obra toda)"]];
function M(U) {
var V = {}; L.forEach(function (Z) { V[Z[0]] = Z[1]; });
var W = {}; U.colabs.forEach(function (Z) { W[Z.id] = Z.nome; });
var X = b._ppObra ? '<div class="flex" style="gap:12px;flex-wrap:wrap;align-items:flex-end">' +
c.campo("Data", '<input id="pp-o-data" type="date" value="' + m(r()) + '">') +
c.campo("Tipo", '<select id="pp-o-tipo">' + L.map(function (Z) { return '<option value="' + Z[0] + '">' + m(Z[1]) + "</option>"; }).join("") + "</select>") +
c.campo("Colaborador", '<select id="pp-o-col"><option value="">— (obra toda)</option>' + U.colabs.map(function (Z) { return '<option value="' + m(Z.id) + '">' + m(Z.nome) + "</option>"; }).join("") + "</select>") +
c.campo("Horas (apoio)", '<input id="pp-o-h" inputmode="decimal" style="width:80px">') +
'<button class="btn" data-gacao="pp-o-salvar">Registrar</button></div>' : "";
var Y = U.ocs.slice().sort(function (Z, _) { return Z.data < _.data ? 1 : -1; });
X += Y.length ? '<table class="tbl" style="margin-top:8px"><thead><tr><th>DATA</th><th>TIPO</th><th>COLABORADOR</th><th class="num">HORAS</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>' +
Y.map(function (Z) {
var _ = d.ocorrenciaAprovada(Z), $ = [];
if (!_ && u()) $.push('<button class="btn sm" data-gacao="pp-o-aprovar" data-id="' + m(Z.id) + '">Aprovar</button>');
$.push('<button class="btn sm ghost" data-gacao="pp-o-excluir" data-id="' + m(Z.id) + '">Excluir</button>');
return "<tr><td>" + m(Util.fmtDia(Z.data)) + "</td><td>" + m(V[Z.tipo] || Z.tipo) + "</td><td>" + m(Z.colaboradorId ? (W[Z.colaboradorId] || Z.colaboradorId) : "obra toda") + '</td><td class="num">' + (Z.horas ? o(Z.horas, 1) : "") + "</td><td>" +
(_ ? e.pilula("aprovada por " + Z.aprovadoPor, "ok") : e.pilula("aguardando gestão", "alerta")) + (Z.autorNome ? '<div class="muted" style="font-size:var(--t-mini)">registrada por ' + m(Z.autorNome) + "</div>" : "") + "</td><td>" + $.join(" ") + "</td></tr>";
}).join("") + "</tbody></table>"
: '<p class="muted" style="margin:8px 0 0">Nenhuma ocorrência no mês.</p>';
return X;
}
function N(U) {
var V = U.cfg, W = d.metas(V), X = d.parametros(V.parametros), Y = "";
if (b._ppObra) {
Y += e.secao({ titulo: "De onde vem a produção desta obra",
sub: "Uma fonte só por obra: se o diário e esta tela contassem juntos, o mesmo m² entraria duas vezes.",
corpoHtml: '<select id="pp-fonte" data-gacao="pp-fonte"><option value="lancamento"' + (U.fonte === "lancamento" ? " selected" : "") + '>Lançamento de equipe nesta tela</option><option value="rdo"' + (U.fonte === "rdo" ? " selected" : "") + ">Diário de obra (RDO) aprovado</option></select>" });
}
Y += e.secao({ titulo: "Metas por serviço", sub: "Meta = referência da fonte × " + Util.fmtNum(X.fatorMeta, 2) + ". O gatilho de " + o(X.gatilhoPct, 0) + " % da meta é a produtividade de referência.",
acoesHtml: '<button class="btn sm" data-gacao="pp-metas-salvar">Salvar metas manuais</button>',
corpoHtml: '<table class="tbl"><thead><tr><th>SERVIÇO</th><th>UN</th><th>EQUIPE</th><th class="num">REFERÊNCIA / DIA</th><th class="num">META / DIA</th><th class="num">META MANUAL</th><th class="num">QTD DA OBRA</th><th>FONTE</th></tr></thead><tbody>' +
q(V.servicos).map(function ($) {
var aa = W[$.id] || {};
return "<tr><td><b>" + m($.nome) + "</b>" + ($.observacao ? '<div class="muted" style="font-size:var(--t-mini)">' + m($.observacao) + "</div>" : "") + "</td><td>" + m($.unidade) + "</td><td>" + m($.equipePadrao) +
'</td><td class="num">' + o(aa.referenciaDia, 3) + '</td><td class="num"><b>' + (aa.metaDia ? o(aa.metaDia, 3) : e.pilula("sem meta", "alerta")) + "</b></td>" +
'<td class="num"><input id="pp-mm-' + m($.id) + '" inputmode="decimal" style="width:80px" value="' + m($.metaDiaManual ? Util.fmtNum($.metaDiaManual, 3) : "") + '"></td>' +
'<td class="num">' + ($.qtdObra ? o($.qtdObra, 3) : "—") + "</td><td>" + ($.tipoFonte === "adocao" ? e.pilula("adoção", "alerta") + " " : "") + m($.fonte || "") + "</td></tr>";
}).join("") + "</tbody></table>" });
if (U.fonte === "rdo") {
var Z = V.vinculos || {};
var _ = U.semVinculo;
Y += e.secao({ titulo: "Serviços do diário sem meta", sub: "Vínculo explícito, um a um. O sistema nunca liga por semelhança de descrição.",
corpoHtml: _.length ? '<table class="tbl"><thead><tr><th>SERVIÇO NO DIÁRIO</th><th>UN</th><th class="num">QTD NO MÊS</th><th>META</th></tr></thead><tbody>' +
_.map(function ($, aa) {
return "<tr><td>" + m($.servico) + "</td><td>" + m($.unidade) + '</td><td class="num">' + o($.qtd) + '</td><td><select data-gacao="pp-vinc"><option value="">— vincular a —</option>' +
q(V.servicos).map(function (ba) { return '<option value="' + m($.identidade + "||" + ba.id) + '">' + m(ba.nome) + "</option>"; }).join("") + "</select></td></tr>";
}).join("") + "</tbody></table>" : '<p class="muted" style="margin:0">Todos os serviços do diário deste mês estão vinculados.' + (Object.keys(Z).length ? " (" + Object.keys(Z).length + " vínculo(s) gravado(s))" : "") + "</p>" });
}
return Y;
}
function O(U) {
var V = U.cfg, W = d.parametros(V.parametros), X = d.custosDaEquipe(V), Y = d.horasProdutivas(W), Z = d.encargosAtivos(W);
var _ = e.kpis([
{ rotulo: "Encargos sociais", valor: Z ? Util.fmtNum(Z.mensalista, 2) + " %" : "—", sub: Z ? "mensalista · " + (W.regimeEncargos === "com_desoneracao" ? "com" : "sem") + " desoneração" : "sem fonte: pendente", tom: Z ? "" : "alerta" },
{ rotulo: "Horas produtivas / mês", valor: Y ? Util.fmtNum(Y, 2) : "—", sub: "220 × (1+ES mens.) ÷ (1+ES hor.)" },
{ rotulo: "Regra do prêmio", valor: (d.MODOS[W.modo] || W.modo), sub: "gatilho " + o(W.gatilhoPct, 0) + " % · teto " + o(W.tetoPct, 0) + " %" },
{ rotulo: "Equipe / obra", valor: o(W.pesoIndividualPct, 0) + " / " + o(W.pesoObraPct, 0), sub: "peso individual / obra (%)" }
]);
_ += e.secao({ titulo: "Custo por função", sub: (V.parametros && V.parametros.fonteEncargos) ? "Encargos: " + V.parametros.fonteEncargos : "",
corpoHtml: '<table class="tbl"><thead><tr><th>FUNÇÃO</th><th class="num">CARTEIRA</th><th class="num">PRÊMIO MÁX.</th><th class="num">MÊS NA META</th><th class="num">R$/H NA META</th><th class="num">R$/H ESPERADO</th><th>SITUAÇÃO</th></tr></thead><tbody>' +
X.map(function (ba, ca) {
var da = q(V.funcoes)[ca] || {};
return "<tr><td><b>" + m(ba.nome || ba.id) + '</b></td><td class="num">' + n(da.salarioCarteira) + '</td><td class="num">' + n(da.premioMax) + '</td><td class="num">' + (ba.meta.ok ? n(ba.meta.mes) : "—") +
'</td><td class="num"><b>' + (ba.meta.ok ? n(ba.meta.hora) : "—") + '</b></td><td class="num">' + (ba.esperado.ok ? n(ba.esperado.hora) : "—") + "</td><td>" + (ba.meta.ok ? (da.status && /ADOC/i.test(da.status) ? e.pilula("adoção, a confirmar", "alerta") : e.pilula("ok", "ok")) : m(ba.meta.pendencias.join("; "))) + "</td></tr>";
}).join("") + "</tbody></table>" });
var $ = q(V.funcoes), aa = q(V.equipes);
_ += e.secao({ titulo: "Colaboradores no módulo", sub: "Cada pessoa do cadastro recebe uma função (define o prêmio máximo) e uma equipe (define o ranking).",
acoesHtml: '<button class="btn sm primary" data-gacao="pp-colab-salvar">Salvar vínculos</button>',
corpoHtml: U.colabs.length ? '<table class="tbl"><thead><tr><th>COLABORADOR</th><th>FUNÇÃO</th><th>EQUIPE</th></tr></thead><tbody>' +
U.colabs.map(function (ba) {
return "<tr><td>" + m(ba.nome) + (ba.semCadastro ? " " + e.pilula("fora do cadastro", "alerta") : "") + '</td><td><select id="pp-cf-' + m(ba.id) + '"><option value="">—</option>' + $.map(function (ca) { return '<option value="' + m(ca.id) + '"' + (ca.id === ba.funcaoId ? " selected" : "") + ">" + m(ca.nome || ca.id) + "</option>"; }).join("") + "</select></td>" +
'<td><select id="pp-ce-' + m(ba.id) + '"><option value="">—</option>' + aa.map(function (ca) { return '<option value="' + m(ca.id) + '"' + (ca.id === ba.equipeId ? " selected" : "") + ">" + m(ca.nome || ca.id) + "</option>"; }).join("") + "</select></td></tr>";
}).join("") + "</tbody></table>" : '<p class="muted" style="margin:0">Nenhum colaborador cadastrado. Cadastre a equipe em Colaboradores.</p>' });
return _;
}
function P(U) {
var V = q(U && U.historico);
if (!V.length) return "";
var W = { homologar: "Homologado", reabrir: "Reaberto" };
return e.secao({ titulo: "Histórico do fechamento", sub: "Nada é apagado: cada homologação e cada reabertura fica registrada.",
corpoHtml: '<table class="tbl" id="pp-historico"><thead><tr><th>AÇÃO</th><th>POR</th><th>QUANDO</th><th class="num">PESSOAS</th><th class="num">TOTAL</th></tr></thead><tbody>' +
V.slice().reverse().map(function (X) { return "<tr><td>" + m(W[X.acao] || X.acao) + "</td><td>" + m(X.por || "—") + "</td><td>" + m(Util.fmtData(X.em) || "—") + '</td><td class="num">' + m(X.pessoas == null ? "" : X.pessoas) + '</td><td class="num">' + n((X.totalCent || 0) / 100) + "</td></tr>"; }).join("") + "</tbody></table>" });
}
function Q(U) {
var V = E(U);
if (!u()) return V + e.aviso({ tom: "alerta", titulo: "O fechamento é da gestão.", texto: "O encarregado lança e aprova o dia; o prêmio do mês só a gestão vê." });
var W = U.res, X = d.idFechamento(b._ppObra, b._ppComp), Y = Store.obter(l(), i, X);
if (!b._ppObra) return V + e.secao({ corpoHtml: e.vazio({ icone: "obra", titulo: "Escolha a obra no alto da tela", texto: "O fechamento é por obra e por mês." }) });
if (Y && Y.estado === "homologado") {
V += e.aviso({ tom: "ok", titulo: "Mês homologado.", texto: "Por " + (Y.homologadoPor || "—") + " em " + (Util.fmtData(Y.homologadoEm) || "—") + ". Os valores abaixo estão congelados: lançamento novo neste mês não muda este fechamento, e a obra fica travada neste mês até a gestão reabrir." });
V += e.secao({ titulo: "Prêmio do mês (congelado)", acoesHtml: '<button class="btn sm" data-gacao="pp-csv" data-congelado="1">Exportar para a folha (CSV)</button> <button class="btn sm ghost" data-gacao="pp-reabrir">Reabrir</button>',
corpoHtml: R(Y.linhas, Y.totalCent) });
return V + P(Y);
}
if (Y && Y.estado === "reaberto") V += e.aviso({ tom: "info", titulo: "Mês reaberto.", texto: "Reaberto por " + (Y.reabertoPor || "—") + " em " + (Util.fmtData(Y.reabertoEm) || "—") + ". Ajuste o que for preciso e homologue de novo; o histórico guarda as duas homologações." });
V += F(U);
V += e.kpis([{ rotulo: "Pessoas", valor: String(W.pessoas.length) }, { rotulo: "Prêmio do mês", valor: n(W.totalPremio), tom: "info", sub: "soma dos arredondados" },
{ rotulo: "Atingimento da obra", valor: p(W.atingimentoObraPct) }, { rotulo: "Pendências", valor: String(W.pendencias.length), tom: W.pendencias.length ? "alerta" : "" }]);
V += e.secao({ titulo: "Prêmio do mês (não homologado)", sub: "Exportar gera o arquivo para a folha. Nada é lançado no Financeiro.",
acoesHtml: '<button class="btn sm" data-gacao="pp-csv">Exportar (CSV)</button> <button class="btn sm primary" data-gacao="pp-homologar">Homologar mês</button>',
corpoHtml: R(d.linhasFolha(W), W.totalPremioCent) });
return V + P(Y);
}
function R(U, V) {
U = q(U);
if (!U.length) return e.vazio({ icone: "grafico", titulo: "Nada a fechar neste mês", texto: "Só entra produção aprovada pela gestão (ou diário aprovado, se a obra usa o RDO)." });
return '<table class="tbl"><thead><tr><th>COLABORADOR</th><th>FUNÇÃO</th><th class="num">CARTEIRA</th><th class="num">DIAS</th><th class="num">ATINGIMENTO</th><th class="num">FRAÇÃO</th><th class="num">PRÊMIO</th><th>PENDÊNCIA</th></tr></thead><tbody>' +
U.map(function (W) {
return "<tr><td><b>" + m(W.nome) + "</b></td><td>" + m(W.funcao) + '</td><td class="num">' + n(W.salarioCarteira) + '</td><td class="num">' + W.diasQueContam + '</td><td class="num">' + p(W.atingimentoPct) +
'</td><td class="num">' + p(W.fracaoPct) + '</td><td class="num"><b>' + (W.premio == null ? e.pilula("pendente", "alerta") : n(W.premio)) + "</b></td><td>" + m(W.pendencia || "") + "</td></tr>";
}).join("") + '<tr><td colspan="6"><b>Total</b></td><td class="num"><b>' + n((V || 0) / 100) + "</b></td><td></td></tr></tbody></table>";
}
function S(U) { U.id = j; return Store.salvar(l(), f, U); }
function T(U) { var V = c.v(U); return V === "" ? null : Util.num(V); }
b.registrarAcoes(k, {
"pp-aba": function (U) { b._ppAba = U.aba || "painel"; App.render(); },
"pp-obra": function (U) { b._ppObra = U && U.value != null ? String(U.value) : ""; b._ppEdit = null; App.render(); },
"pp-l-eq": function (U) { b._ppEq = U && U.value != null ? String(U.value) : ""; App.render(); },
"pp-importar": function () {
if (!w(u(), "Só a gestão importa a configuração do prêmio.")) return;
var U = document.getElementById("pp-arq"); if (U) U.click();
},
"pp-exportar-cfg": function () {
if (!w(u(), "Só a gestão exporta a configuração (ela traz salário e prêmio de cada função).")) return;
var U = t(); if (!U) return;
Util.baixar("produtividade-config.json", JSON.stringify(U, null, 2), "application/json;charset=utf-8");
},
"pp-fonte": function (U) {
if (!w(u(), "Só a gestão troca a fonte da produção.")) return;
var V = t(); if (!V || !b._ppObra) return;
if (!z(b._ppObra, b._ppComp)) return;
var W = U && U.value === "rdo" ? "rdo" : "lancamento";
V.obras = q(V.obras).filter(function (X) { return X && X.id !== b._ppObra; });
V.obras.push({ id: b._ppObra, fonte: W });
S(V); UI.toast(W === "rdo" ? "A produção desta obra passa a vir do Diário aprovado." : "A produção desta obra passa a vir do lançamento de equipe.", "ok"); App.render();
},
"pp-vinc": function (U) {
if (!w(v(), "Só a gestão ou o aprovador vincula serviço a meta.")) return;
var V = t(), W = String((U && U.value) || ""), X = W.lastIndexOf("||"), Y = X > 0 ? [W.slice(0, X), W.slice(X + 2)] : [];
if (!V || Y.length !== 2 || !Y[0] || !Y[1]) return;
V.vinculos = V.vinculos || {}; V.vinculos[Y[0]] = Y[1];
S(V); UI.toast("Serviço vinculado à meta.", "ok"); App.render();
},
"pp-metas-salvar": function () {
if (!w(u(), "Só a gestão muda meta — meta é dinheiro de prêmio.")) return;
var U = t(); if (!U) return;
q(U.servicos).forEach(function (V) { var W = T("pp-mm-" + V.id); if (W != null && W > 0) V.metaDiaManual = W; else delete V.metaDiaManual; });
S(U); UI.toast("Metas salvas.", "ok"); App.render();
},
"pp-colab-salvar": function () {
if (!w(u(), "Só a gestão vincula função e equipe (a função define o prêmio máximo).")) return;
var U = t(); if (!U) return;
U.colaboradores = B(U).map(function (V) { return { id: V.id, nome: V.nome, funcaoId: c.v("pp-cf-" + V.id), equipeId: c.v("pp-ce-" + V.id) }; })
.filter(function (V) { return V.funcaoId || V.equipeId; });
S(U); UI.toast("Vínculos salvos.", "ok"); App.render();
},
"pp-l-salvar": function (U) {
var V = t(); if (!V || !b._ppObra) return;
var W = c.v("pp-l-data"), X = c.v("pp-l-eq");
if (!w(/^\d{4}-\d{2}-\d{2}$/.test(W), "Informe a data do lançamento.")) return;
if (!w(!!X, "Escolha a equipe.")) return;
if (!z(b._ppObra, W)) return;
var Y = [], Z = [], _ = [];
B(V).filter(function (ia) { return ia.equipeId === X; }).forEach(function (ia) {
var ja = document.getElementById("pp-m-" + ia.id); if (!ja || !ja.checked) return;
var ka = T("pp-h-" + ia.id), la = T("pp-a-" + ia.id), ma = c.v("pp-f-" + ia.id);
if (!d.horasValidas(ka)) _.push(ia.nome + " (" + Util.fmtNum(ka, 1) + " h)");
Y.push({ colaboradorId: ia.id, nome: ia.nome, horas: ka, apoio: la || 0, falta: ma || null });
var na = document.getElementById("pp-e-" + ia.id); if (na && na.checked) Z.push(ia.id);
});
if (!w(!_.length, "Horas fora de 0 a 24: " + _.join(", ") + ". Corrija antes de salvar.")) return;
if (!w(Y.length > 0, "Marque quem estava na equipe.")) return;
var $ = [];
for (var aa = 0; aa < 4; aa++) { var ba = c.v("pp-s-" + aa), ca = T("pp-q-" + aa); if (ba && ca != null && ca > 0) $.push({ servicoId: ba, qtd: ca }); }
var da = Y.every(function (ia) { return !!ia.falta; });
if (!w($.length > 0 || da, "Informe o que a equipe produziu (serviço e quantidade).")) return;
var ea = b._ppEdit ? Store.obter(l(), g, b._ppEdit) : null;
if (ea && !w(ea.estado === "rascunho" || ea.estado === "devolvido", "Este lançamento já saiu do rascunho; peça para devolverem antes de corrigir.")) return;
var fa = d.lancamentoDuplicado(c.lista(g), { id: ea && ea.id, obraId: b._ppObra, equipeId: X, data: W });
if (!w(!fa, "Já existe um lançamento desta equipe nesta obra em " + Util.fmtDia(W) + " (" + ((d.ESTADOS[fa && fa.estado] || {}).rotulo || "rascunho").toLowerCase() + "). Corrija esse ou, se for rascunho, exclua antes de lançar outro.")) return;
var ga = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
var ha = ea || { obraId: b._ppObra, autorId: ga.usuarioId || ga.email || "", autorNome: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "" };
ha.data = W; ha.equipeId = X; ha.membros = Y; ha.semEpi = Z; ha.itens = $; ha.retrabalho = !!(document.getElementById("pp-l-ret") || {}).checked;
ha.estado = U && U.enviar ? "enviado" : (ha.estado || "rascunho");
if (ha.estado === "devolvido" && U && U.enviar) ha.estado = "enviado";
if (!Store.salvar(l(), g, ha)) { UI.toast("Não consegui gravar o lançamento.", "erro"); return; }
b._ppEdit = null; b._ppEq = X;
UI.toast(ha.estado === "enviado" ? "Lançamento enviado ao encarregado." : "Rascunho salvo.", "ok"); App.render();
},
"pp-l-editar": function (U) { b._ppEdit = U.id; App.render(); },
"pp-l-cancelar": function () { b._ppEdit = null; App.render(); },
"pp-l-excluir": function (U) {
var V = Store.obter(l(), g, U.id); if (!V) return;
if (!z(V.obraId, V.data)) return;
if (!w(V.estado === "rascunho" || !V.estado, "Só rascunho pode ser excluído.")) return;
Store.excluir(l(), g, U.id); UI.toast("Rascunho excluído.", "ok"); App.render();
},
"pp-l-mover": function (U) {
var V = Store.obter(l(), g, U.id); if (!V) return;
if (!z(V.obraId, V.data)) return;
var W = V.estado || "rascunho", X = U.acao;
if (X === "reabrir" && !w(u(), "Só a gestão reabre um lançamento aprovado.")) return;
if (X === "aprovar" || X === "devolver") {
if (W === "aprovado_encarregado" && !w(u(), "A segunda aprovação é da gestão.")) return;
if (!w(v(), "Só o encarregado nomeado aprovador ou a gestão aprova lançamento.")) return;
var Y = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {}, Z = Y.usuarioId || Y.email || "";
if (W === "enviado" && V.autorId && Z && V.autorId === Z && !u() && !w(false, "Quem lançou não aprova o próprio lançamento.")) return;
}
var _ = d.transicao(W, X); if (!w(_.ok, _.erro || "Ação inválida.")) return;
V.estado = _.estado;
V.historico = q(V.historico).concat([{ acao: X, de: W, para: _.estado, em: Util.agoraISO(), por: x() }]);
if (!Store.salvar(l(), g, V)) { UI.toast("Não consegui gravar a mudança do lançamento.", "erro"); return; }
UI.toast("Lançamento: " + d.ESTADOS[_.estado].rotulo.toLowerCase() + ".", "ok"); App.render();
},
"pp-o-salvar": function () {
if (!b._ppObra) return;
var U = c.v("pp-o-data"), V = c.v("pp-o-tipo"), W = c.v("pp-o-col"), X = T("pp-o-h");
if (!w(/^\d{4}-\d{2}-\d{2}$/.test(U), "Informe a data.")) return;
if (!w(V === "sem_frente" || !!W, "Escolha o colaborador.")) return;
if (!w(V !== "apoio" || (X != null && X > 0), "Informe as horas de apoio.")) return;
if (V === "sem_frente" && !w(v(), "Dia sem frente é registrado pelo encarregado ou pela gestão.")) return;
if (!z(b._ppObra, U)) return;
var Y = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {}, Z = Util.agoraISO(), _ = x();
var $ = { obraId: b._ppObra, data: U, tipo: V, colaboradorId: V === "sem_frente" ? "" : W, horas: X || 0,
autorId: Y.usuarioId || Y.email || "", autorNome: _, autorEm: Z };
if (u()) { $.aprovadoPor = _ || "gestão"; $.aprovadoEm = Z; }
if (!Store.salvar(l(), h, $)) { UI.toast("Não consegui gravar a ocorrência.", "erro"); return; }
UI.toast(u() ? "Ocorrência registrada e aprovada." : "Ocorrência registrada. Só entra na conta depois que a gestão aprovar.", "ok"); App.render();
},
"pp-o-aprovar": function (U) {
if (!w(u(), "Só a gestão aprova ocorrência.")) return;
var V = Store.obter(l(), h, U.id); if (!V || d.ocorrenciaAprovada(V)) return;
if (!z(V.obraId, V.data)) return;
V.aprovadoPor = x() || "gestão"; V.aprovadoEm = Util.agoraISO();
if (!Store.salvar(l(), h, V)) { UI.toast("Não consegui gravar a aprovação.", "erro"); return; }
UI.toast("Ocorrência aprovada.", "ok"); App.render();
},
"pp-o-excluir": function (U) {
if (!w(v(), "Só o encarregado aprovador ou a gestão exclui ocorrência.")) return;
var V = Store.obter(l(), h, U.id); if (!V) return;
if (!z(V.obraId, V.data)) return;
if (d.ocorrenciaAprovada(V) && !w(u(), "Ocorrência já aprovada: só a gestão exclui.")) return;
Store.excluir(l(), h, U.id); App.render();
},
"pp-csv": function (U) {
if (!w(u(), "Só a gestão exporta o arquivo da folha.")) return;
var V = C(), W = Store.obter(l(), "obras", b._ppObra) || {}, X;
if (U && U.congelado) {
var Y = Store.obter(l(), i, d.idFechamento(b._ppObra, b._ppComp)); if (!Y) return;
X = d.csvLinhas(Y.linhas, Y.totalCent, { competencia: b._ppComp, obra: W.nome || b._ppObra });
} else {
X = d.csvFolha(V.res, { competencia: b._ppComp + " (não homologado)", obra: W.nome || b._ppObra });
}
Util.baixar("premio-" + b._ppComp + ".csv", X, "text/csv;charset=utf-8");
},
"pp-homologar": function () {
if (!w(u(), "Só a gestão homologa o mês.")) return;
var U = d.idFechamento(b._ppObra, b._ppComp);
var V = Store.obter(l(), i, U);
if (!w(!(V && V.estado === "homologado"), "Este mês já está homologado. Atualize a tela; para alterar, reabra o mês.")) return;
function W() {
var $ = C(), aa = $.res;
var ba = c.lista(i).filter(function (ca) { return ca.competencia === b._ppComp && ca.obraId !== b._ppObra; });
return { st: $, r: aa, lim: d.limitarAoTeto(d.linhasFolha(aa), ba) };
}
var X = W(), Y = X.r, Z = X.st;
if (!w(Y.pessoas.length > 0, "Não há produção aprovada neste mês para homologar.")) return;
var _ = Y.pessoas.filter(function ($) { return $.premio == null; });
if (!w(!_.length, _.length + " pessoa(s) com prêmio pendente (sem função ou sem prêmio máximo). Resolva antes de homologar.")) return;
UI.modal("Homologar o prêmio de " + m(b._ppComp) + "?",
"<p>Isto congela os valores do mês: <b>" + Y.pessoas.length + " pessoa(s)</b>, total de <b>" + n(X.lim.totalCent / 100) + "</b>. Depois disso a obra fica travada neste mês até a gestão reabrir.</p>" +
(X.lim.cortes.length ? "<p><b>" + X.lim.cortes.length + " pessoa(s) passariam do prêmio máximo do mês somando as outras obras já homologadas</b> e foram cortadas no que sobrou (o motivo fica na linha): " + X.lim.cortes.map(function ($) { return m($.nome); }).join(", ") + ".</p>" : "") +
(Z.naoAprovados ? "<p><b>" + Z.naoAprovados + " lançamento(s) do mês ainda não foram aprovados</b> e ficam de fora deste fechamento.</p>" : "") +
(Z.ocsPendentes ? "<p><b>" + Z.ocsPendentes + " ocorrência(s) aguardando a gestão</b> ficam de fora deste fechamento.</p>" : "") +
"<p>Nada é lançado no Financeiro: a saída é o arquivo para a folha.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Homologar", classe: "primary", onClick: function () {
var $ = W(), aa = Store.obter(l(), i, U);
var ba = d.homologarFechamento(aa, { obraId: b._ppObra, competencia: b._ppComp, linhas: $.lim.linhas, totalCent: $.lim.totalCent,
parametros: { modo: $.r.parametros.modo, gatilhoPct: $.r.parametros.gatilhoPct, tetoPct: $.r.parametros.tetoPct, pesoIndividualPct: $.r.parametros.pesoIndividualPct },
por: x(), em: Util.agoraISO() });
UI.fecharModal();
if (!ba.ok) { UI.toast(ba.erro, "erro"); App.render(); return; }
if (!Store.salvar(l(), i, ba.f)) { UI.toast("Não consegui gravar o fechamento: nada foi homologado.", "erro"); App.render(); return; }
UI.toast("Mês homologado.", "ok"); App.render();
} }]);
},
"pp-reabrir": function () {
if (!w(u(), "Só a gestão reabre o mês.")) return;
var U = d.idFechamento(b._ppObra, b._ppComp);
var V = Store.obter(l(), i, U); if (!V) return;
if (!w(V.estado === "homologado", "Este mês não está homologado.")) return;
UI.modal("Reabrir o fechamento de " + m(b._ppComp) + "?",
"<p>O fechamento homologado soma <b>" + n(V.totalCent / 100) + "</b> (homologado em " + m(Util.fmtData(V.homologadoEm) || "—") + "). Se esse valor já foi para a folha, reabrir não desfaz o pagamento. Nada é apagado: o fechamento e o histórico ficam guardados.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Reabrir", classe: "primary", onClick: function () {
var W = d.reabrirFechamento(Store.obter(l(), i, U), x(), Util.agoraISO());
UI.fecharModal();
if (!W.ok) { UI.toast(W.erro, "erro"); App.render(); return; }
if (!Store.salvar(l(), i, W.f)) { UI.toast("Não consegui gravar: o mês continua homologado.", "erro"); App.render(); return; }
UI.toast("Mês reaberto.", "ok"); App.render();
} }]);
}
});
b.registrarWire(k, function () {
var U = document.getElementById("pp-comp");
if (U) U.onchange = function () { if (!this.value) return; b._ppComp = this.value; App.render(); };
var V = document.getElementById("pp-arq");
if (V) V.onchange = function () {
var W = this.files && this.files[0]; if (!W) return;
var X = new FileReader();
X.onload = function () {
var Y = null;
try { Y = JSON.parse(String(X.result || "")); } catch (aa) { UI.toast("O arquivo não é um JSON válido.", "erro"); return; }
Y = d.filtrarConfig(Y);
var Z = d.validarConfig(Y);
if (!Z.ok) { UI.toast("Configuração recusada: " + Z.erros.join(" "), "erro"); return; }
var _ = t();
if (_) {
if (!q(Y.colaboradores).length && q(_.colaboradores).length) Y.colaboradores = _.colaboradores;
if (_.vinculos && !Y.vinculos) Y.vinculos = _.vinculos;
if (_.bonificacao) Y.bonificacao = _.bonificacao;
var $ = {}; q(Y.obras).forEach(function (aa) { $[aa.id] = aa; }); q(_.obras).forEach(function (aa) { $[aa.id] = aa; });
Y.obras = Object.keys($).map(function (aa) { return $[aa]; });
}
Y.importadoEm = Util.agoraISO();
S(Y);
UI.toast("Configuração importada." + (Z.avisos.length ? " " + Z.avisos.length + " aviso(s): " + Z.avisos.slice(0, 2).join(" ") : ""), Z.avisos.length ? "aviso" : "ok");
App.render();
};
X.readAsText(W);
};
});
})(typeof window !== "undefined" ? window : this);
