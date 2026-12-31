/*RA:401250c8c4ef6162ff896935aa0284b8:99f96fdfa43486ada0179115763b0a40*/
(function (a) {
"use strict";
var b = { recebido: 1, rejeitado: 1, cancelado: 1 };
var c = { aprovado: 1, enviado: 1, confirmado: 1 };
var d = {
cotacao: { aprovado: 1, rejeitado: 1, cancelado: 1 },
aprovado: { enviado: 1, recebido: 1, cancelado: 1 },
enviado: { confirmado: 1, recebido: 1, cancelado: 1 },
confirmado: { recebido: 1, cancelado: 1 },
recebido: { cancelado: 1 },
rejeitado: { cotacao: 1 },
cancelado: { cotacao: 1 }
};
var e = { cotacao: 3, aprovado: 2, enviado: 2 };
var f = {
cotacao: "Aguardando aprovação", aprovado: "Aprovado — pronto para enviar",
enviado: "Enviado — aguardando fornecedor", confirmado: "Confirmado pelo fornecedor",
recebido: "Recebido", rejeitado: "Rejeitado", cancelado: "Cancelado"
};
function g(u) {
if (typeof Util !== "undefined" && Util && Util.num) return Util.num(u);
if (typeof u === "number") return isFinite(u) ? u : 0;
var v = parseFloat(String(u == null ? "" : u));
return isFinite(v) ? v : 0;
}
function h(u) {
var v = String(u == null ? "" : u).slice(0, 10);
return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
}
function i(u) {
var v = u.split("-");
return new Date(Number(v[0]), Number(v[1]) - 1, Number(v[2]));
}
function j(u) {
var v = u.getMonth() + 1, w = u.getDate();
return u.getFullYear() + "-" + (v < 10 ? "0" : "") + v + "-" + (w < 10 ? "0" : "") + w;
}
function k(u, v) {
var w = i(u), x = i(v);
return Math.round((Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) - Date.UTC(w.getFullYear(), w.getMonth(), w.getDate())) / 86400000);
}
function l(u, v) { var w = i(u); return j(new Date(w.getFullYear(), w.getMonth(), w.getDate() + v)); }
function m(u, v) {
if (v <= u) return 0;
var w = 0, x = i(u);
for (var y = 0, z = k(u, v); y < z; y++) {
x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1);
var A = x.getDay(); if (A !== 0 && A !== 6) w++;
}
return w;
}
function n(u) { return u ? u.slice(8, 10) + "/" + u.slice(5, 7) + "/" + u.slice(0, 4) : ""; }
function o(u) { return u ? u.slice(8, 10) + "/" + u.slice(5, 7) : ""; }
function p(u, v, w) { return u + " " + (u === 1 ? v : w); }
function q(u) { return u == null ? "" : String(u); }
function r(u) { return Array.isArray(u) ? u : []; }
function s(u) {
return q(u).toLowerCase()
.replace(/[àáâãä]/g, "a").replace(/[éêë]/g, "e").replace(/[íï]/g, "i")
.replace(/[óôõö]/g, "o").replace(/[úü]/g, "u").replace(/ç/g, "c")
.replace(/[^a-z0-9]+/g, " ").trim();
}
var t = {
TERMINAL: b,
TRANSICOES: d,
PARADO_DIAS: e,
ETAPA: f,
isoDia: h, difDias: k, somarDias: l, diasUteis: m, br: n,
ehTerminal: function (u) { return !!b[String(u || "")]; },
COMPROMISSO: c,
ehCompromisso: function (u) { return !!c[String(u || "")]; },
valorComprometido: function (u, v, w) {
if (!c[String((u && u.status) || "")]) return 0;
var x = (w == null) ? g(u && u.valor) : g(w);
var y = Math.round((x - g(v)) * 100) / 100;
return y > 0 ? y : 0;
},
registradoNasEntregas: function (u) {
var v = (u && Array.isArray(u.recebimentos)) ? u.recebimentos : [];
var w = 0, x;
for (x = 0; x < v.length; x++) { w += g(v[x] && v[x].valor); }
return Math.round(w * 100) / 100;
},
podeIr: function (u, v) { var w = d[String(u || "")]; return !!(w && w[String(v || "")]); },
dataVigente: function (u) {
u = u || {};
var v = u.confirmacao && h(u.confirmacao.dataEntrega);
return v || h(u.previsaoEntrega) || "";
},
situacao: function (u, v) {
u = u || {};
var w = h(v), x = String(u.status || "cotacao");
var y = !b[x];
var z = this.dataVigente(u);
var A = { status: x, etapa: f[x] || x, aberto: y, dataVigente: z,
atrasado: false, diasAtraso: 0, parado: false, diasParado: 0, motivoParado: "",
semData: false, chegaEm: null, confirmado: !!(u.confirmacao && u.confirmacao.em), enviado: !!(u.envio && u.envio.em) };
if (!w) return A;
var B = x === "aprovado" || x === "enviado" || x === "confirmado";
if (B) {
if (!z) A.semData = true;
else if (w > z) { A.atrasado = true; A.diasAtraso = k(z, w); }
else A.chegaEm = k(w, z);
}
var C = "";
if (x === "cotacao") C = h(u.data) || h(u.criadoEm);
else if (x === "aprovado") C = h(u.aprovadoEm) || h(u.data);
else if (x === "enviado") C = u.envio && h(u.envio.em);
if (C && e[x] != null) {
var D = x === "enviado" ? m(C, w) : k(C, w);
if (D > e[x]) {
A.parado = true; A.diasParado = D;
A.motivoParado = x === "cotacao" ? "aguardando aprovação há " + p(D, "dia", "dias")
: x === "aprovado" ? "aprovado e não enviado há " + p(D, "dia", "dias")
: "sem confirmação há " + p(D, "dia útil", "dias úteis");
}
}
return A;
},
pillEntrega: function (u, v) {
var w = this.situacao(u, v);
if (!w.aberto) {
if (w.status === "recebido") return { texto: u.dataRecebimento ? "recebido " + o(h(u.dataRecebimento)) : "recebido", cor: "#15803d" };
return { texto: "", cor: "" };
}
if (w.status === "cotacao") return { texto: w.parado ? w.motivoParado : "", cor: w.parado ? "#b45309" : "" };
if (w.atrasado) return { texto: "atrasado " + p(w.diasAtraso, "dia", "dias"), cor: "#dc2626" };
if (w.status === "enviado" && w.parado) return { texto: w.motivoParado, cor: "#b45309" };
if (w.semData) return { texto: "sem previsão de entrega", cor: "#64748b" };
if (w.status === "confirmado") return { texto: "confirmado · " + o(w.dataVigente), cor: "#15803d" };
if (w.status === "enviado") return { texto: "aguardando fornecedor · " + o(w.dataVigente), cor: "#2563eb" };
return { texto: "previsto " + o(w.dataVigente), cor: "#2563eb" };
},
FILTROS: [
["todos", "Todos"], ["aprovacao", "Aguardando aprovação"], ["nao_enviado", "Aprovado, não enviado"],
["fornecedor", "Aguardando fornecedor"], ["atrasados", "Atrasados"], ["chegando", "Chegam em 7 dias"], ["recebidos", "Recebidos"]
],
passaFiltro: function (u, v, w) {
var x = this.situacao(u, w);
switch (String(v || "todos")) {
case "aprovacao": return x.status === "cotacao";
case "nao_enviado": return x.status === "aprovado";
case "fornecedor": return x.status === "enviado";
case "atrasados": return x.atrasado;
case "chegando": return x.aberto && x.chegaEm != null && x.chegaEm <= 7 && !x.atrasado;
case "recebidos": return x.status === "recebido";
default: return true;
}
},
linhaDoTempo: function (u, v) {
u = u || {};
var w = [];
function x(E) { return E ? String(E) : ""; }
w.push({ tipo: "gerado", quando: h(u.data) || h(u.criadoEm), titulo: "Pedido criado",
detalhe: u.cotacaoId ? "a partir do Mapa de Cotação" : (u.requisicaoId ? "a partir da requisição" : ""), feito: true });
(u.historicoAprovacao || []).forEach(function (E) {
if (!E) return;
var F = String(E.acao || "");
var G = F === "aprovar" ? "Aprovado" : F === "rejeitar" ? "Rejeitado" : F === "reabrir" ? "Reaberto" : F;
w.push({ tipo: "aprovacao-" + F, quando: h(E.em), titulo: G + (x(E.por) ? " por " + x(E.por) : ""),
detalhe: E.motivo ? String(E.motivo) : (E.autoriaNaoVerificada ? "autoria do pedido não verificada" : ""), feito: true });
});
if (u.envio && u.envio.em) w.push({ tipo: "enviado", quando: h(u.envio.em), titulo: "Enviado ao fornecedor" + (x(u.envio.por) ? " por " + x(u.envio.por) : ""),
detalhe: u.envio.canal ? "por " + String(u.envio.canal) + (u.envio.obs ? " · " + String(u.envio.obs) : "") : String(u.envio.obs || ""), feito: true });
else w.push({ tipo: "enviado", quando: "", titulo: "Enviado ao fornecedor", detalhe: "ainda não", feito: false });
if (u.confirmacao && u.confirmacao.em) w.push({ tipo: "confirmado", quando: h(u.confirmacao.em),
titulo: "Fornecedor confirmou" + (x(u.confirmacao.nome) ? " (" + x(u.confirmacao.nome) + ")" : ""),
detalhe: (h(u.confirmacao.dataEntrega) ? "entrega prevista " + n(h(u.confirmacao.dataEntrega)) : "") + (u.confirmacao.canal ? " · por " + String(u.confirmacao.canal) : ""), feito: true });
else w.push({ tipo: "confirmado", quando: "", titulo: "Fornecedor confirmou", detalhe: "ainda não", feito: false });
if (u.status === "recebido" || u.dataRecebimento) w.push({ tipo: "recebido", quando: h(u.dataRecebimento), titulo: "Recebido na obra",
detalhe: u.estoqueLancado ? "material no almoxarifado" : "", feito: true });
else w.push({ tipo: "recebido", quando: "", titulo: "Recebido na obra", detalhe: "ainda não", feito: false });
if (v) {
var y = !!(v.dataPgto) || String(v.status || "") === "pago";
w.push({ tipo: "pago", quando: h(v.dataPgto) || "", titulo: y ? "Pago" : "Despesa lançada no Financeiro (pendente)",
detalhe: y ? "" : (v.vencimento ? "vence " + n(h(v.vencimento)) : ""), feito: y });
} else if (u.notaId || (u.notas && u.notas.length)) {
var z = (u.notas && u.notas.length) ? u.notas : [{ id: u.notaId, numero: u.notaNumero, valor: u.valorFaturado }];
var A = z.reduce(function (E, F) { return E + g(F && F.valor); }, 0);
var B = g(u.valor) - A;
w.push({ tipo: "pago", quando: h(u.vinculadoEm),
titulo: z.length > 1 ? "Faturado por " + z.length + " notas fiscais" : "Faturado pela nota fiscal",
detalhe: "o valor virou conta a pagar da NF " + (z.map(function (E) { return String(E.numero || ""); })
.filter(function (E) { return E; }).join(", ") || "vinculada")
+ " — a despesa do pedido saiu para não contar duas vezes"
+ (B >= 0.01 && A > 0 ? " · faltam " + B.toFixed(2).replace(".", ",") + " a faturar" : ""),
feito: true });
} else if (u.status === "recebido") {
w.push({ tipo: "pago", quando: "", titulo: "Pagamento", detalhe: "não encontrei o lançamento desta compra no Financeiro", feito: false });
}
var C = w.filter(function (E) { return E.feito && E.quando; }).sort(function (E, F) { return E.quando < F.quando ? -1 : E.quando > F.quando ? 1 : 0; });
var D = w.filter(function (E) { return !(E.feito && E.quando); });
return C.concat(D);
},
acharFornecedor: function (u, v) {
var w = u || {};
var x = r(v);
var y = q(w.fornecedorNome).trim();
var z = q(w.fornecedorId);
if (z) {
for (var A = 0; A < x.length; A++) {
if (x[A] && q(x[A].id) === z) return { forn: x[A], via: "id", motivo: "ok", quantos: 1, nome: q(x[A].nome) || y };
}
return { forn: null, via: null, motivo: "id-orfao", quantos: 0, nome: y };
}
if (!y) return { forn: null, via: null, motivo: "sem-fornecedor", quantos: 0, nome: "" };
var B = s(y);
var C = [];
for (var D = 0; D < x.length; D++) {
if (x[D] && B && s(x[D].nome) === B) C.push(x[D]);
}
if (!C.length) return { forn: null, via: null, motivo: "sem-vinculo", quantos: 0, nome: y };
if (C.length > 1) return { forn: null, via: null, motivo: "ambiguo", quantos: C.length, nome: y };
return { forn: C[0], via: "nome", motivo: "ok", quantos: 1, nome: q(C[0].nome) || y };
},
contatoDoPedido: function (u, v) {
var w = this.acharFornecedor(u, v);
w.numero = "";
if (w.motivo !== "ok") return w;
var x = w.forn;
var y = q(x.whatsapp || x.telefone).replace(/[^0-9]/g, "");
if (!y) { w.motivo = "sem-telefone"; return w; }
if (y.length < 10) { w.motivo = "incompleto"; w.digitos = y.length; return w; }
w.numero = y.length <= 11 ? "55" + y : y;
return w;
},
vinculosPendentes: function (u, v) {
var w = this;
var x = { resolviveis: [], ambiguos: [], semCadastro: [], semNome: [], quebrados: [], total: 0 };
r(u).forEach(function (y) {
if (!y) return;
var z = w.acharFornecedor(y, v);
if (z.motivo === "id-orfao") { x.quebrados.push({ pc: y, quantos: 0 }); return; }
if (z.via === "id") return;
if (z.motivo === "ok") { x.resolviveis.push({ pc: y, forn: z.forn }); return; }
if (z.motivo === "ambiguo") { x.ambiguos.push({ pc: y, quantos: z.quantos }); return; }
if (z.motivo === "sem-vinculo") { x.semCadastro.push({ pc: y, quantos: 0 }); return; }
x.semNome.push({ pc: y, quantos: 0 });
});
x.total = x.resolviveis.length + x.ambiguos.length + x.semCadastro.length + x.semNome.length + x.quebrados.length;
return x;
},
textoCobranca: function (u, v, w) {
var x = this.situacao(u, w);
var y = v ? " — " + String(v) : "";
if (x.atrasado) return "Olá! O pedido " + (u.numero || "") + " estava previsto para " + n(x.dataVigente) + " e ainda não chegou na obra. Consegue me dizer a nova data?" + y;
if (x.status === "enviado") return "Olá! Enviamos o pedido " + (u.numero || "") + (u.envio && u.envio.em ? " em " + n(h(u.envio.em)) : "") + ". Pode confirmar o recebimento e a data de entrega?" + y;
return "Olá! Sobre o pedido " + (u.numero || "") + (x.dataVigente ? " (entrega prevista " + n(x.dataVigente) + ")" : "") + ": pode me dar uma posição?" + y;
},
recebimento: function (u) {
var v = (u && Array.isArray(u.itens)) ? u.itens : [];
var w = (u && Array.isArray(u.recebimentos)) ? u.recebimentos : [];
var x = !w.length && !!(u && u.dataRecebimento);
var y = {};
w.forEach(function (C) {
((C && Array.isArray(C.itens)) ? C.itens : []).forEach(function (D) {
if (!D || D.itemIdx == null) return;
var E = String(D.itemIdx);
y[E] = g(y[E]) + g(D.qtd);
});
});
var z = v.map(function (C, D) {
var E = g(C && C.quantidade);
var F = x ? E : g(y[String(D)]);
return { itemIdx: D, descricao: (C && C.descricao) || "", unidade: (C && C.unidade) || "",
pedida: E, recebida: F,
falta: Math.max(0, Math.round((E - F) * 1000) / 1000),
aMais: Math.max(0, Math.round((F - E) * 1000) / 1000) };
});
var A = z.filter(function (C) { return C.falta > 0; });
var B = !z.length ? (x || w.length > 0) : !A.length;
return { linhas: z, viagens: w.length, legado: x,
completo: B, comFalta: A,
iniciado: x || w.length > 0 };
},
textoEnvio: function (u, v) {
var w = v ? " — " + String(v) : "";
var x = u && u.previsaoEntrega ? " Precisamos para " + n(h(u.previsaoEntrega)) + "." : "";
return "Olá! Segue nosso pedido de compra " + ((u && u.numero) || "") + "."
+ x + " Pode confirmar o recebimento e a data de entrega?" + w;
}
};
a.ComprasLinha = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : global);
