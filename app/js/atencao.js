/*RA:abced415a4a66a3591b8f959c96d14ef:53a7890f8cc4b7329713cb1d4bd74a3f*/
(function (a) {
"use strict";
function b(i) {
if (typeof i === "number") return isFinite(i) ? i : 0;
if (i == null) return 0;
var j = String(i).trim();
if (!j) return 0;
j = j.replace(/[^0-9.,\-]/g, "");
if (!j) return 0;
var k = j.indexOf(",") > -1, l = j.indexOf(".") > -1;
if (k && l) {
if (j.lastIndexOf(",") > j.lastIndexOf(".")) j = j.replace(/\./g, "").replace(",", ".");
else j = j.replace(/,/g, "");
} else if (k) {
j = (j.match(/,/g) || []).length > 1 ? j.replace(/,/g, "") : j.replace(",", ".");
} else if (l && (j.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(j)) j = j.replace(/\./g, "");
else { var m = j.lastIndexOf("."); j = j.slice(0, m).replace(/\./g, "") + "." + j.slice(m + 1); }
} else if (l && /^-?\d{1,3}(\.\d{3})+$/.test(j) && !/^-?0\./.test(j)) {
j = j.replace(/\./g, "");
}
var n = parseFloat(j);
return isFinite(n) ? n : 0;
}
function c(i) { return String(i == null ? "" : i).trim(); }
function d(i, j) {
var k = new Date(c(i) + "T12:00:00Z"), l = new Date(c(j) + "T12:00:00Z");
if (isNaN(k.getTime()) || isNaN(l.getTime())) return null;
return Math.round((l - k) / 86400000);
}
function e(i, j) {
i = i || {}; var k = j || {};
var l = c(i.hoje);
var m = typeof k.diasEpi === "number" ? k.diasEpi : 60;
var n = typeof k.diasLicenca === "number" ? k.diasLicenca : 15;
var o = i.obras || [], p = i.contratos || [];
var q = {};
o.forEach(function (ga) { if (ga && ga.id) q[ga.id] = ga.nome || ""; });
var r = [];
if (l) o.forEach(function (ga) {
if (!ga || c(ga.status) !== "andamento") return;
var ha = c(ga.termino);
if (!ha || ha >= l) return;
var ia = d(ha, l);
if (ia == null || ia <= 0) return;
var ja = p.filter(function (pa) { return pa && pa.obraId === ga.id; })[0] || {};
var ka = b(ja.multaAtraso), la = b(ja.valor) || b(ga.valor);
var ma = ka > 0 && la > 0 ? la * ka / 100 : 0;
var na = !(typeof Auth !== "undefined" && Auth.podeModulo
&& !Auth.podeModulo("contratos") && !Auth.podeModulo("financeiro"));
var oa = ma > 0;
if (!na) ma = 0;
r.push({
tipo: "obra-atrasada", gravidade: 3, modulo: "obras",
titulo: "Obra passou do término contratual",
detalhe: (ga.nome || "obra") + " · terminava em " + ha + " · " + ia + " dia(s) atrás",
porque: oa
? (na
? "O contrato prevê multa de " + ka.toString().replace(".", ",") + "% — exposição estimada nesse percentual."
: "O contrato prevê multa por atraso. O valor exposto fica com quem tem acesso a Contratos.")
: "Sem multa cadastrada no contrato, mas o prazo combinado já venceu.",
valor: ma, obraId: ga.id, view: "obras",
acao: ma > 0
? "Confirme o prazo real com o cliente ou registre o aditivo de prazo."
: "Atualize o término da obra, ou registre o aditivo de prazo."
});
});
if (l) {
var s = [], t = 0;
(i.epi || []).forEach(function (ga) {
((ga && ga.itens) || []).forEach(function (ha) {
var ia = c(ha && ha.validade);
if (!ia) return;
var ja = d(l, ia);
if (ja == null || ja > m) return;
if (ja < 0) t++;
s.push({ nome: c(ha.descricao || ha.nome), faltam: ja, obraId: ga.obraId });
});
});
if (s.length) {
s.sort(function (ga, ha) { return ga.faltam - ha.faltam; });
r.push({
tipo: "epi-vencendo", gravidade: t ? 3 : 2, modulo: "epi",
titulo: t
? t + " EPI vencido(s) em uso"
: s.length + " EPI vencendo em até " + m + " dias",
detalhe: s.slice(0, 3).map(function (ga) {
return (ga.nome || "EPI") + (ga.faltam < 0 ? " (venceu há " + (-ga.faltam) + "d)" : " (" + ga.faltam + "d)");
}).join(" · ") + (s.length > 3 ? " · +" + (s.length - 3) : ""),
porque: t
? "EPI vencido em uso é autuação na hora, e responsabilidade sua no acidente."
: "Trocar antes de vencer custa menos que parar a obra depois.",
valor: 0, view: "epi",
acao: "Abra EPI e programe a troca."
});
}
}
var u = (i.estoque || []).filter(function (ga) {
return ga && b(ga.estoqueMin) > 0 && b(ga.saldo) < b(ga.estoqueMin);
});
if (u.length) {
r.push({
tipo: "estoque-baixo", gravidade: 1, modulo: "estoque",
titulo: u.length + " item(ns) abaixo do estoque mínimo",
detalhe: u.slice(0, 3).map(function (ga) {
return c(ga.descricao || ga.nome) + " (" + b(ga.saldo) + "/" + b(ga.estoqueMin) + ")";
}).join(" · ") + (u.length > 3 ? " · +" + (u.length - 3) : ""),
porque: "O mínimo foi você que definiu — abaixo dele, a obra para esperando material.",
valor: 0, view: "estoque",
acao: "Abra Estoque e gere a requisição."
});
}
var v = {};
o.forEach(function (ga) { if (ga && ga.portalUser) v[ga.id] = 1; });
var w = (i.rdo || []).filter(function (ga) {
return ga && v[ga.obraId] && c(ga.estado) === "aprovado";
});
if (w.length) {
r.push({
tipo: "rdo-nao-publicado", gravidade: 2, modulo: "rdo",
titulo: w.length + " diário(s) aprovado(s) e não publicado(s)",
detalhe: w.slice(0, 3).map(function (ga) {
return (c(ga.data) || "—") + (q[ga.obraId] ? " · " + q[ga.obraId] : "");
}).join(" · ") + (w.length > 3 ? " · +" + (w.length - 3) : ""),
porque: "O trabalho foi feito e conferido, e o cliente não está vendo. É valor entregue que não vira percepção.",
valor: 0, view: "rdo",
acao: "Abra o Diário e publique no Portal do Cliente."
});
}
var x = i.licenca;
if (x && (x.expirada || typeof x.diasRestantes === "number")) {
var y = x.expirada ? -1 : b(x.diasRestantes);
var z = x.expirada || y <= n;
if (z) {
var A = x.expirada || y <= 3 ? 3 : (y <= 7 ? 2 : 1);
r.push({
tipo: "licenca-vencendo", gravidade: A,
modulo: "",
titulo: x.expirada
? "Sua licença venceu"
: (y <= 0 ? "Sua licença vence hoje"
: "Sua licença vence em " + y + " dia" + (y === 1 ? "" : "s")),
detalhe: c(x.expiraTexto) ? "Validade até " + c(x.expiraTexto) : "Plano por período fechado",
porque: x.expirada
? "O sistema continua abrindo, mas parou de salvar e exportar — o trabalho do dia não entra."
: "Ele não renova sozinho. Vencendo, o sistema continua abrindo mas para de salvar e exportar.",
valor: 0, view: "", acao: x.expirada
? "Renove para voltar a salvar."
: "Renovar antes não custa dias: o período novo soma ao que ainda resta.",
acaoBotao: "licenca"
});
}
}
var B = k.tour360 || (typeof Tour360 !== "undefined" ? Tour360 : null);
var C = i.tours || [];
if (B && C.length) {
var D = {}, E = [], F, G, H;
for (F = 0; F < C.length; F++) {
H = c(C[F] && C[F].obraId);
if (!D[H]) { D[H] = []; E.push(H); }
D[H].push(C[F]);
}
var I = [], J = [], K = [];
for (F = 0; F < E.length; F++) {
var L = null;
try { L = B.resumoPendencias(D[E[F]], l); } catch (ga) { L = null; }
var M = (L && L.itens) || [];
for (G = 0; G < M.length; G++) {
var N = M[G];
var O = (q[E[F]] ? q[E[F]] + " · " : "")
+ (c(N.estacao) || "estação") + " · " + (c(N.texto) || "sem descrição");
if (b(N.datas) > 1) {
I.push({ obraId: E[F], rot: O, visitas: b(N.visitas),
desde: c(N.desde), tourId: c(L && L.tourId) });
}
if (N.vencida) {
J.push({ obraId: E[F], rot: O, prazo: c(N.prazo),
resp: c(N.responsavel), tourId: c(L && L.tourId) });
}
}
var P = (L && L.deixadas) || [];
for (G = 0; G < P.length; G++) {
K.push({
obraId: E[F],
rot: (q[E[F]] ? q[E[F]] + " · " : "")
+ (c(P[G].estacao) || "estação") + " · " + (c(P[G].texto) || "sem descrição"),
ultimaData: c(P[G].ultimaData),
tourId: c(P[G].ultimaTourId)
});
}
}
if (K.length) {
K.sort(function (ga, ha) { return c(ga.ultimaData).localeCompare(c(ha.ultimaData)); });
r.push({
tipo: "tour-pendencia-deixada", gravidade: 3, modulo: "tour360",
titulo: K.length + " pendência(s) do tour 360 ficaram para trás",
detalhe: K.slice(0, 3).map(function (ga) {
return ga.rot + " (última vez em " + c(ga.ultimaData) + ")";
}).join(" · ") + (K.length > 3 ? " · +" + (K.length - 3) : ""),
porque: "Elas continuavam abertas na última visita em que apareceram, e a visita seguinte não as trouxe — ou nasceu do zero, ou a estação foi apagada, ou o apontamento foi excluído. Sem este aviso, sumiriam da cobrança sem ninguém decidir nada.",
valor: 0, view: "tour360",
acaoGestao: "abrir-tour360", acaoId: (K[0] && K[0].tourId) || "",
acao: "Abra a visita antiga, confira se o problema foi resolvido e marque; se não foi, crie a visita nova pelo botão Repetir visita, para ela vir junto."
});
}
if (I.length) {
I.sort(function (ga, ha) { return ha.visitas - ga.visitas; });
r.push({
tipo: "tour-pendencia-arrastando", gravidade: 3, modulo: "tour360",
titulo: I.length + " pendência(s) do tour 360 aberta(s) há mais de uma visita",
detalhe: I.slice(0, 3).map(function (ga) {
return ga.rot + " (" + ga.visitas + " visitas" + (ga.desde ? ", desde " + ga.desde : "") + ")";
}).join(" · ") + (I.length > 3 ? " · +" + (I.length - 3) : ""),
porque: "Foi marcada numa visita, reapareceu na seguinte e continua aberta. É defeito que o cliente vai achar na entrega — com a data em que você mesmo viu primeiro.",
valor: 0, obraId: I[0].obraId, view: "tour360",
acaoGestao: "abrir-tour360", acaoId: I[0].tourId,
acao: "Abra a visita, dê o veredito de cada uma (resolvida ou persiste) e ponha responsável e prazo."
});
}
if (J.length) {
r.push({
tipo: "tour-prazo-vencido", gravidade: 3, modulo: "tour360",
titulo: J.length + " pendência(s) do tour 360 com prazo vencido",
detalhe: J.slice(0, 3).map(function (ga) {
return ga.rot + (ga.prazo ? " (venceu em " + ga.prazo + ")" : "") + (ga.resp ? " · " + ga.resp : "");
}).join(" · ") + (J.length > 3 ? " · +" + (J.length - 3) : ""),
porque: "O prazo foi combinado com alguém e passou. Prazo que vence sem ninguém dizer nada ensina que prazo, aqui, não vale.",
valor: 0, obraId: J[0].obraId, view: "tour360",
acaoGestao: "abrir-tour360", acaoId: J[0].tourId,
acao: "Cobre quem ficou responsável, ou repactue o prazo dentro da própria pendência."
});
}
var Q = [], R = 0, S = false;
for (F = 0; F < C.length; F++) {
var T = C[F];
if (c(T && T.estado) !== "publicado") continue;
var U = 0;
try { U = b(B.fotosPendentes(T)); } catch (ga) { U = 0; }
if (U <= 0) continue;
R += U;
if (v[c(T.obraId)]) S = true;
Q.push({ obraId: c(T.obraId), tourId: c(T.id), n: U,
rot: c(T.titulo) || c(T.data) || "visita" });
}
if (Q.length) {
r.push({
tipo: "tour-foto-nao-subiu", gravidade: S ? 3 : 2, modulo: "tour360",
titulo: R + " foto(s) de visita 360 publicada que nunca subiram",
detalhe: Q.slice(0, 3).map(function (ga) {
return (q[ga.obraId] ? q[ga.obraId] + " · " : "") + ga.rot + " (" + ga.n + ")";
}).join(" · ") + (Q.length > 3 ? " · +" + (Q.length - 3) : ""),
porque: S
? "A visita está no ar e essas estações não existem para quem abre o Portal: o cliente gira a foto, encontra o buraco e conclui que ninguém fotografou."
: "A visita foi dada por publicada e essas fotos só existem no aparelho que as tirou. Nenhum outro computador as vê, e um celular perdido leva o registro junto.",
valor: 0, obraId: Q[0].obraId, view: "tour360",
acaoGestao: "abrir-tour360", acaoId: Q[0].tourId,
acao: "Abra o app com internet e com a sincronização ligada e deixe a fila de fotos terminar — quando a última subir, a visita se republica sozinha."
});
}
var V = typeof k.diasTourRascunho === "number" ? k.diasTourRascunho : 7;
var W = [];
if (l) for (F = 0; F < C.length; F++) {
var X = C[F];
if (!X || c(X.estado) === "publicado") continue;
var Y = null;
try { Y = B.resumo(X); } catch (ga) { Y = null; }
if (!Y || !Y.comFoto) continue;
var Z = d(c(X.data), l);
if (Z == null || Z <= V) continue;
W.push({ obraId: c(X.obraId), tourId: c(X.id), dias: Z,
fotos: Y.comFoto, rot: c(X.titulo) || c(X.data) || "visita" });
}
if (W.length) {
W.sort(function (ga, ha) { return ha.dias - ga.dias; });
r.push({
tipo: "tour-rascunho-parado", gravidade: 2, modulo: "tour360",
titulo: W.length + " visita(s) 360 fotografada(s) e nunca publicada(s)",
detalhe: W.slice(0, 3).map(function (ga) {
return (q[ga.obraId] ? q[ga.obraId] + " · " : "") + ga.rot
+ " (" + ga.fotos + " foto(s), há " + ga.dias + " dias)";
}).join(" · ") + (W.length > 3 ? " · +" + (W.length - 3) : ""),
porque: "Alguém foi à obra e fotografou. Enquanto fica em rascunho, o trabalho não chega ao cliente e não serve de comparativo para a visita seguinte.",
valor: 0, obraId: W[0].obraId, view: "tour360",
acaoGestao: "abrir-tour360", acaoId: W[0].tourId,
acao: "Confira as estações e publique — ou registre por que essa visita ficou de fora."
});
}
}
if (B) {
var _ = i.toursPeso;
var $ = (_ && _.lista) || (_ && _.length ? _ : null);
var aa = !!(_ && _.parcial);
if (!$) { $ = C; aa = true; }
var ba = null;
if ($ && $.length) { try { ba = B.peso($); } catch (ga) { ba = null; } }
if (ba && ba.estado !== "ok") {
r.push({
tipo: "tour-nuvem-cheia", gravidade: ba.estado === "perigo" ? 3 : 2, modulo: "tour360",
titulo: ba.estado === "perigo"
? "A sincronização dos tours 360 está perto de parar"
: "Os tours 360 já ocupam " + b(ba.kb) + " KB na nuvem",
detalhe: c(ba.aviso)
+ (aa ? " — e esta conta é só das obras que a sua conta enxerga; o limite é da empresa inteira, então o total real é maior." : ""),
porque: "A lista inteira vai num único documento de 1 MB. Passado o teto, a sincronização daquela empresa para — em silêncio, com o app continuando a dizer que está sincronizado.",
valor: 0, view: "tour360",
acao: "Apague as visitas antigas que já viraram relatório fotográfico, ou os comentários que já foram resolvidos."
});
}
}
var ca = i.vinculosCompra || {};
var da = function (ga) {
if (!ga) return "";
var ha = "a nota " + (ga.numero || ga.id);
if (ga.diag === "sumiu") return ha + " não existe mais";
if (ga.diag === "nao-cita") return ha + " não lista mais este pedido";
return ha + " não tem lançamento no Financeiro";
};
var ea = function (ga) {
return (ga.numero || ga.compraId) + (ga.fornecedor ? " · " + ga.fornecedor : "")
+ " · " + da(ga.mortas && ga.mortas[0]);
};
var fa = function (ga) {
return ga.slice(0, 3).map(ea).join(" · ") + (ga.length > 3 ? " · +" + (ga.length - 3) : "");
};
if ((ca.itens || []).length) {
r.push({
tipo: "compra-sem-despesa", gravidade: 3, modulo: "financeiro",
titulo: ca.itens.length + " compra(s) recebida(s) sem despesa no Financeiro",
detalhe: fa(ca.itens),
porque: "A despesa desses pedidos foi apagada quando a nota foi vinculada — é assim que o vínculo evita a despesa em dobro. A nota que devia ter tomado o lugar dela não está mais lançada, então este custo não está em obra nenhuma. Guardei a cópia da despesa original.",
valor: ca.itens.reduce(function (ga, ha) { return ga + b(ha.valor); }, 0),
obraId: ca.itens[0].obraId, view: "financeiro",
acao: "Devolver a despesa ao Financeiro — o vínculo com a nota é desfeito junto.",
gacao: "vinculo-morto"
});
}
if ((ca.semCopia || []).length) {
r.push({
tipo: "compra-sem-despesa-sem-copia", gravidade: 3, modulo: "compras",
titulo: ca.semCopia.length + " compra(s) sem despesa e sem cópia para devolver",
detalhe: ca.semCopia.map(function (ga) {
return (ga.numero || ga.compraId) + " · pedido de " + c(ga.valorPedidoTexto)
+ " · " + da(ga.mortas && ga.mortas[0]);
}).slice(0, 3).join(" · ") + (ca.semCopia.length > 3 ? " · +" + (ca.semCopia.length - 3) : ""),
porque: "O pedido está marcado como faturado por uma nota que não responde, e não guardei cópia da despesa que foi apagada. Não sei quanto devolver, e não vou chutar.",
valor: 0, obraId: ca.semCopia[0].obraId, view: "financeiro",
acao: "Solto o vínculo para o pedido voltar às listas. A despesa, confira no Financeiro e lance à mão se faltar.",
gacao: "vinculo-morto"
});
}
if ((ca.presos || []).length) {
r.push({
tipo: "compra-presa-a-nota-morta", gravidade: 2, modulo: "compras",
titulo: ca.presos.length + " pedido(s) preso(s) a uma nota que não existe mais",
detalhe: fa(ca.presos),
porque: "A despesa deles está no Financeiro — o dinheiro está certo. O que trava é o vínculo: enquanto o pedido constar faturado por essa nota, ele não aparece na lista para receber a nota certa quando ela chegar.",
valor: 0, obraId: ca.presos[0].obraId, view: "compras",
acao: "Soltar o vínculo para o pedido voltar a poder receber nota.",
gacao: "vinculo-morto"
});
}
if ((ca.revisar || []).length) {
r.push({
tipo: "compra-copia-em-duvida", gravidade: 3, modulo: "financeiro",
titulo: ca.revisar.length + " pedido(s) com uma cópia de despesa que eu não sei se já voltou",
detalhe: ca.revisar.map(function (ga) {
return (ga.numero || ga.compraId) + " · cópia de " + c(ga.copiaTexto)
+ " · " + da(ga.mortas && ga.mortas[0]);
}).slice(0, 3).join(" · ") + (ca.revisar.length > 3 ? " · +" + (ca.revisar.length - 3) : ""),
porque: "Esses pedidos têm despesa viva no Financeiro E ainda guardam a cópia da despesa que a nota tinha substituído. Ou essa cópia faz falta (entrega parcelada, em que só parte voltou), ou ela já foi devolvida por outro aparelho. Devolver por conta própria seria lançar em dobro; apagar seria destruir a única prova.",
valor: 0, obraId: ca.revisar[0].obraId, view: "financeiro",
acao: "Confira a despesa do pedido no Financeiro. Posso soltar o vínculo e guardar a cópia sem devolvê-la.",
gacao: "vinculo-morto"
});
}
r.sort(function (ga, ha) {
if (ha.gravidade !== ga.gravidade) return ha.gravidade - ga.gravidade;
return (ha.valor || 0) - (ga.valor || 0);
});
return { total: r.length, itens: r };
}
function f(i) {
return (i || []).reduce(function (j, k) {
if (!k) return j;
if (k.retencaoLiberadaEm) return j;
var l = c(k.status);
if (l !== "aprovado" && l !== "aprovada" && l !== "paga") return j;
return j + (b(k.valor) * b(k.retencao) / 100);
}, 0);
}
function g(i) {
return (i || []).reduce(function (j, k) {
if (!k || k.retencaoLiberadaEm) return j;
if (c(k.status) !== "paga") return j;
return j + (b(k.valor) * b(k.retencao) / 100);
}, 0);
}
var h = { achar: e, retencaoPresa: f, retencaoLiberavel: g };
a.Atencao = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
