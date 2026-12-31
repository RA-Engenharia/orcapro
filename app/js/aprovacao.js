/*RA:1627010f63d668bf9b5bc5d6c76705eb:7346cd389d063bb7984a0d226c886c4a*/
(function (a) {
"use strict";
var b = {};
b.ESTADOS = {
rascunho: { rotulo: "Rascunho", cor: "cinza", final: false },
em_aprovacao: { rotulo: "Aguardando aprovação", cor: "ambar", final: false },
em_revisao: { rotulo: "Revisão solicitada", cor: "vermelho", final: false },
aprovado: { rotulo: "Aprovado", cor: "verde", final: true },
rejeitado: { rotulo: "Rejeitado", cor: "vermelho", final: true }
};
var c = {
rascunho: { enviar: "em_aprovacao" },
em_aprovacao: { aprovar: "aprovado", revisar: "em_revisao", rejeitar: "rejeitado" },
em_revisao: { enviar: "em_aprovacao" },
aprovado: { reabrir: "em_revisao" },
rejeitado: { reabrir: "em_revisao" }
};
b.MODULOS = {
medicoes: { rotulo: "Medição", valorEmJogo: true,
porque: "A medição vira fatura: aprovada errada, o cliente é cobrado errado." },
requisicoes: { rotulo: "Requisição", valorEmJogo: true,
porque: "Requisição aprovada vira compra — e compra vira dinheiro saindo." },
compras: { rotulo: "Pedido de compra", valorEmJogo: true,
porque: "Pedido aprovado autoriza a despesa: o dinheiro sai da obra." },
cotacoes: { rotulo: "Cotação", valorEmJogo: true,
porque: "Escolher fornecedor é decisão de compra, não coleta de preço." },
fs_lancamentos: { rotulo: "Folha", valorEmJogo: true,
porque: "Folha aprovada vira pagamento a pessoa física." },
producao_med: { rotulo: "Medição de produção", valorEmJogo: true,
porque: "É pagamento por serviço executado: aprovada errada, paga-se serviço que não foi feito." },
orcamentos: { rotulo: "Orçamento", valorEmJogo: true,
porque: "É o preço que vai ao cliente e vira contrato: aprovado errado, a obra inteira nasce torta." },
aditivos: { rotulo: "Termo aditivo", valorEmJogo: true,
porque: "Aditivo aprovado aumenta o teto do contrato — e o que pode ser faturado do cliente." }
};
b.idDoUsuario = function (d) {
var e = d || {};
return String(e.usuarioId || e.email || "").trim().toLowerCase();
};
b.autoriaIncerta = function (d) {
return !String((d || {}).autorId || "").trim();
};
b.carimbarAutor = function (d, e) {
var f = d || {};
var g = b.idDoUsuario(e);
if (g && b.autoriaIncerta(f)) f.autorId = g;
return f;
};
b.estadoDe = function (d) {
var e = d || {};
var f = String(e.estadoAprovacao || "").trim();
return b.ESTADOS[f] ? f : "rascunho";
};
b.aprovadores = function (d) {
return (d || []).filter(function (e) {
return !!(e && (e.aprovador === true || e.papel === "admin" || e.papel === "gestor"));
});
};
b.semOutroAprovador = function (d, e) {
var f = b.idDoUsuario(d);
var g = b.aprovadores(e).filter(function (h) {
return b.idDoUsuario(h) !== f;
});
return g.length === 0;
};
b.podeAutoAprovar = function (d, e) {
d = d || {}; e = e || {};
if (e.semOutroAprovador === true) return true;
if (e.exigirOutroAprovador === true) return false;
return (d.papel === "admin")
|| (d.autoAprovar === true);
};
b.podeAcao = function (d, e, f, g) {
var h = e || {}, i = f || {}, j = g || {};
var k = b.idDoUsuario(h);
var l = (h.papel === "admin" || h.papel === "gestor" || h.aprovador === true);
var m = !!(i.autorId && k && String(i.autorId).toLowerCase() === k);
if (d === "enviar") return m || l;
if (d === "reabrir") return l;
if (d === "aprovar" || d === "rejeitar" || d === "revisar") {
if (!l) return false;
if (m) return b.podeAutoAprovar(h, j);
return true;
}
if (d === "editar") {
var n = b.estadoDe(i);
if (n === "aprovado") return false;
if (n === "em_aprovacao") return l;
return m || l;
}
return false;
};
b.transicionar = function (d, e, f, g) {
var h = d || {}, i = g || {};
var j = b.estadoDe(h);
var k = (c[j] || {})[e];
var l = (b.ESTADOS[j] || {}).rotulo || j;
if (!k) return { ok: false, erro: "Não dá para " + e + " um documento em \"" + l + "\"." };
if (!b.podeAcao(e, f, h, i)) {
var m = b.idDoUsuario(f);
var n = !!(h.autorId && m && String(h.autorId).toLowerCase() === m);
if ((e === "aprovar" || e === "rejeitar") && n) {
return { ok: false, erro: "Quem preencheu não pode aprovar o próprio documento. Peça a outro aprovador da empresa." };
}
return { ok: false, erro: "Seu perfil não tem permissão para " + e + "." };
}
if ((e === "revisar" || e === "rejeitar") && !String(i.motivo || "").trim()) {
return { ok: false, erro: "Escreva o motivo — é essa mensagem que chega a quem preencheu." };
}
return { ok: true, estado: k };
};
b.nomeDe = function (d) {
var e = d || {};
try {
var f = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null;
if (f && f === e && Auth.nome) return Auth.nome() || e.email || "—";
} catch (g) {}
return e.nomePessoal || e.nome || e.email || "—";
};
b.registrar = function (d, e, f, g, h) {
var i = d || {}, j = g || {};
var k = b.nomeDe(f);
var l = b.idDoUsuario(f);
var m = !!(i.autorId && l && String(i.autorId).toLowerCase() === l);
i.historicoAprovacao = (i.historicoAprovacao || []).concat([{
acao: e, por: k, em: h, motivo: j.motivo || "",
autoriaNaoVerificada: b.autoriaIncerta(i) || undefined,
aprovadoPeloProprioAutor: (e === "aprovar" && m) || undefined
}]);
if (e === "aprovar") {
i.aprovadoPor = k; i.aprovadoEm = h; i.revisaoMotivo = "";
if (m) i.aprovadoPeloProprioAutor = true;
}
if (e === "revisar" || e === "rejeitar") {
i.revisaoMotivo = j.motivo; i.revisaoPor = k; i.revisaoEm = h;
}
if (e === "reabrir") { i.aprovadoPor = ""; i.aprovadoEm = ""; }
return i;
};
b.acoesDisponiveis = function (d, e, f) {
var g = b.estadoDe(d);
var h = c[g] || {};
var i = [];
for (var j in h) {
if (!Object.prototype.hasOwnProperty.call(h, j)) continue;
if (b.podeAcao(j, e, d, f)) i.push(j);
}
return i;
};
b.ROTULO_ACAO = {
enviar: "Enviar para aprovação", aprovar: "Aprovar", revisar: "Pedir revisão",
rejeitar: "Rejeitar", reabrir: "Reabrir"
};
b.valeComoDecisao = function (d) {
return b.estadoDe(d) === "aprovado";
};
b.filaDoAprovador = function (d, e, f) {
return (d || []).filter(function (g) {
return b.estadoDe(g) === "em_aprovacao" &&
b.podeAcao("aprovar", e, g, f);
}).sort(function (g, h) {
return String(g.enviadoEm || g.data || "").localeCompare(String(h.enviadoEm || h.data || ""));
});
};
b.minhasDevolucoes = function (d, e) {
var f = b.idDoUsuario(e);
return (d || []).filter(function (g) {
return b.estadoDe(g) === "em_revisao" &&
!!g.autorId && String(g.autorId).toLowerCase() === f;
});
};
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.Aprovacao = b;
})(typeof window !== "undefined" ? window : this);
