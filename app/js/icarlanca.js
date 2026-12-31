/*RA:1bb468913f9cc11bd0f5e2e0b92e8c9b:94c0308e021389812ee8debae70647b7*/
(function (a) {
"use strict";
var b = {
mobilizacao_h: 2,
arredonda_h: 0.5
};
function c(u) { var v = {}, w; for (w in b) v[w] = b[w]; if (u) for (w in u) if (u[w] != null && u[w] !== "" && isFinite(+u[w])) v[w] = +u[w]; return v; }
function d(u) { return u == null ? "" : String(u); }
function e(u, v) { var w = +u; if (!isFinite(w)) return "—"; var x = Math.pow(10, v == null ? 2 : v), y = Math.round(w * x) / x; return String(y).replace(".", ","); }
function f(u) { var v = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d(u)); return v ? v[3] + "/" + v[2] + "/" + v[1] : d(u); }
function g(u, v) { return "icamento:" + u + ":" + v; }
function h(u) { return "icamento:" + u + ":requisicao"; }
function i(u) { return "icamento:" + u + ":locacao"; }
function j(u, v) { return "icamento:" + u + ":ac:" + v.tipo + ":" + Math.round(+v.cmt_kg || 0); }
function k(u, v) { return (u || []).filter(function (w) { return w && w.origemIcamento && w.origemIcamento.chave === v; }); }
function l(u, v) { return JSON.stringify(u) === JSON.stringify(v); }
function m(u) { var v = Date.UTC(+u.slice(0, 4), +u.slice(5, 7) - 1, +u.slice(8, 10), 12) - 86400000, w = new Date(v); return w.getUTCFullYear() + "-" + ("0" + (w.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + w.getUTCDate()).slice(-2); }
var n = { cinta: "Cinta de poliéster", cabo: "Laço de cabo de aço", corrente: "Corrente grau 8", manilha: "Manilha" };
function o(u) {
u = u || {};
var v = c(u.premissas), w = u.plano || {}, x = u.existentes || {}, y = u.marcas || {}, z = [], A = [];
var B = typeof u.uid === "function" ? u.uid : function (fa) { return fa + Math.random().toString(36).slice(2, 10); };
if (!w.id || !w.obraId) return { linhas: [], horas: 0, avisos: ["O plano precisa estar numa obra para lançar."] };
function C(fa, ga) { return y[fa] != null ? !!y[fa] : ga; }
(u.icamentos || []).forEach(function (fa, ga) {
var ha = g(w.id, fa.id), ia = "4d:" + fa.id, ja = k(x.tarefas, ha);
var ka = "Içamento " + (ga + 1) + " — " + (d(fa.nome) || "peças"), la = d(fa.data);
var ma = { id: ia, grupo: "4d", rotulo: "Tarefa 4D · " + ka, detalhe: (la ? f(la) : "sem data") + " · " + (fa.chaves || []).length + " peça(s)", existenteId: null };
var na = { obraId: w.obraId, nome: ka, wbs: "", tipoTarefa: "construir", alvo: { tipo: "elementos", ref: "", chaves: (fa.chaves || []).slice() },
previstoInicio: la, previstoFim: la, realInicio: "", realFim: "", percentual: 0, dependeDe: [], etapaOrc: "", itemOrcId: "",
origem: "icamento", origemIcamento: { planoId: w.id, icamentoId: fa.id, chave: ha } };
if (ja.length > 1) { ma.acao = "bloqueado"; ma.motivo = ja.length + " tarefas no 4D com o mesmo carimbo deste içamento — apague as repetidas no 4D antes."; }
else if (!(fa.chaves || []).length) { ma.acao = "bloqueado"; ma.motivo = "as peças deste içamento não têm a chave estável do IFC (GlobalId): o 4D não as encontraria."; }
else if (!/^\d{4}-\d{2}-\d{2}$/.test(la)) { ma.acao = "bloqueado"; ma.motivo = "informe o dia do içamento."; }
else if (ja.length === 1) {
var oa = ja[0]; ma.existenteId = oa.id;
if (d(oa.realFim) || +oa.percentual >= 100) { ma.acao = "manter"; ma.motivo = "a tarefa já foi executada no 4D — não altero."; }
else if (oa.nome === na.nome && oa.previstoInicio === la && oa.previstoFim === la && l((oa.alvo || {}).chaves || [], na.alvo.chaves)) { ma.acao = "manter"; ma.motivo = "já está igual no 4D."; }
else {
ma.acao = "atualizar"; ma.motivo = "o plano mudou (nome, dia ou peças) — o resto da tarefa (avanço, dependências) fica.";
var pa = {}; for (var qa in oa) pa[qa] = oa[qa];
pa.nome = na.nome; pa.previstoInicio = la; pa.previstoFim = la; pa.alvo = na.alvo; pa.origem = "icamento"; pa.origemIcamento = na.origemIcamento;
ma.registro = pa;
}
} else { ma.acao = "criar"; ma.registro = na; }
ma.marcada = (ma.acao === "criar" || ma.acao === "atualizar") && C(ia, true);
z.push(ma);
});
var D = {};
(u.icamentos || []).forEach(function (fa) {
(fa.acessorios || []).forEach(function (ga) {
if (!ga || !n[ga.tipo] || !(+ga.cmt_kg > 0) || !(+ga.qtd > 0)) return;
var ha = j(w.id, ga); if (!D[ha] || +ga.qtd > D[ha].qtd) D[ha] = { tipo: ga.tipo, cmt_kg: +ga.cmt_kg, qtd: +ga.qtd, chave: ha };
});
});
var E = Object.keys(D).sort().map(function (fa) { return D[fa]; });
var F = k(x.requisicoes, h(w.id)), G = {};
if (F.length === 1) (F[0].itens || []).forEach(function (fa) { if (fa && fa.origemIcamento && fa.origemIcamento.chave) G[fa.origemIcamento.chave] = true; });
E.forEach(function (fa) {
var ga = "ac:" + fa.tipo + ":" + Math.round(fa.cmt_kg);
z.push({ id: ga, grupo: "acessorio", acao: "criar", marcada: C(ga, !!G[fa.chave]), rotulo: n[fa.tipo] + " CMT " + e(fa.cmt_kg / 1000, 2) + " t",
detalhe: fa.qtd + " un (o maior número de pernas entre os içamentos)", motivo: "marque se a obra não tem", ac: fa });
});
var H = 0, I = [];
(u.icamentos || []).forEach(function (fa) { H += +fa.tempo_min || 0; I.push(fa.id); });
var J = v.arredonda_h > 0 ? v.arredonda_h : 0.5, K = Math.ceil((H / 60 + v.mobilizacao_h) / J - 1e-9) * J;
var L = h(w.id), M = k(x.requisicoes, L), N = d((u.equipamento || {}).nome) || "equipamento de içamento";
var O = (u.equipamento || {}).tipo === "munck" ? "munck" : "guindaste", P = +u.preco_h > 0 ? +u.preco_h : 0;
var Q = { id: "req", grupo: "requisicao", rotulo: "Requisição de locação · " + N, detalhe: e(K, 1) + " h (" + e(H, 0) + " min de içamento + " + e(v.mobilizacao_h, 1) + " h de mobilização, premissa)" + (P ? " · " + e(P, 2) + "/h" : " · sem preço (cotar)"), existenteId: null };
var R = M.length === 1 ? M[0] : null, S = {};
((R && R.itens) || []).forEach(function (fa) { if (fa && fa.origemIcamento && fa.origemIcamento.chave) S[fa.origemIcamento.chave] = fa.id; });
var T = u.frota || null, U = !!(T && T.posse === "proprio"), V = T ? d(T.nome) + (T.placa ? " · " + d(T.placa) : "") : "";
var W = U ? [] : [{ id: S[i(w.id)] || B("rqi"), codigo: "", descricao: "Locação de " + O + " " + N + (T ? " (frota: " + V + ")" : " (ou similar)") + " — " + e(K, 1) + " h", unidade: "h", quantidade: K,
precoRef: P, categoria: "EQ", fonte: "plano de içamento", pendente: !P, origemIcamento: { planoId: w.id, icamentoIds: I, chave: i(w.id) } }];
if (U) Q.detalhe = "equipamento PRÓPRIO da frota (" + V + "): sem locação";
E.forEach(function (fa) {
var ga = "ac:" + fa.tipo + ":" + Math.round(fa.cmt_kg), ha = z.filter(function (ia) { return ia.id === ga; })[0];
if (!ha || !ha.marcada) return;
W.push({ id: S[fa.chave] || B("rqi"), codigo: "", descricao: n[fa.tipo] + " CMT " + e(fa.cmt_kg / 1000, 2) + " t", unidade: "un", quantidade: fa.qtd,
precoRef: 0, categoria: "MAT", fonte: "plano de içamento", pendente: true, origemIcamento: { planoId: w.id, icamentoIds: I, chave: fa.chave } });
});
var X = 0; W.forEach(function (fa) { X += (+fa.quantidade || 0) * (+fa.precoRef || 0); });
var Y = !W.length;
var Z = "Gerada pelo plano de içamento " + d(w.nome) + " — conferir com a locadora. Horas = soma dos tempos estimados dos içamentos + mobilização (premissa).";
if (Y && !R && M.length <= 1) { Q.acao = "manter"; Q.motivo = "equipamento próprio: o custo de uso vai pelo movimento da frota — marque acessórios se precisar comprar."; }
else if (Y && R && (d(R.status) || "aberta") === "aberta") { Q.existenteId = R.id; Q.numero = R.numero; Q.acao = "bloqueado"; Q.motivo = "a " + (R.numero || "requisição") + " pede a locação, mas o equipamento agora é PRÓPRIO da frota — cancele-a à mão (não apago requisição)."; }
else if (M.length > 1) { Q.acao = "bloqueado"; Q.motivo = M.length + " requisições com o mesmo carimbo deste plano (" + M.map(function (fa) { return fa.numero || fa.id; }).join(", ") + ") — exclua a repetida antes."; }
else if (R) {
Q.existenteId = R.id; Q.numero = R.numero;
var _ = d(R.status) || "aberta";
if (_ !== "aberta") { Q.acao = "bloqueado"; Q.motivo = "a " + (R.numero || "requisição") + " já está " + _ + " — não altero; se o plano mudou, ajuste a requisição à mão."; }
else {
var $ = (R.itens || []).map(function (fa) { return [fa.descricao, +fa.quantidade, fa.origemIcamento && fa.origemIcamento.chave]; }), aa = W.map(function (fa) { return [fa.descricao, +fa.quantidade, fa.origemIcamento.chave]; });
if (l($, aa)) { Q.acao = "manter"; Q.motivo = "a " + (R.numero || "requisição") + " já está igual."; }
else {
Q.acao = "atualizar"; Q.motivo = "a " + (R.numero || "requisição") + " ainda está aberta: troco os itens pelo plano atual (número e aprovação ficam).";
var ba = {}; for (var ca in R) ba[ca] = R[ca];
ba.itens = W; ba.valorEstimado = Math.round(X * 100) / 100; ba.quantidade = W[0].quantidade; ba.unidade = W[0].unidade; ba.observacoes = Z;
ba.origemIcamento = { planoId: w.id, chave: L, geradoEm: (R.origemIcamento || {}).geradoEm || d(u.agora), atualizadoEm: d(u.agora) };
Q.registro = ba;
}
}
} else {
Q.acao = "criar";
Q.registro = { data: d(u.hoje), obraId: w.obraId, solicitante: d(u.solicitante), prioridade: "normal", status: "aberta",
descricao: "Locação de " + O + " — plano de içamento " + d(w.nome), valorEstimado: Math.round(X * 100) / 100,
quantidade: W[0].quantidade, unidade: W[0].unidade, observacoes: Z, itens: W,
origemIcamento: { planoId: w.id, chave: L, geradoEm: d(u.agora) } };
if (d(u.gestao)) Q.registro.gestao = d(u.gestao);
}
Q.marcada = (Q.acao === "criar" || Q.acao === "atualizar") && C("req", true);
z.push(Q);
var da = (u.icamentos || []).map(function (fa) { return d(fa.data); }).filter(function (fa) { return /^\d{4}-\d{2}-\d{2}$/.test(fa); }).sort();
var ea = da.length ? m(da[0]) : "";
(u.documentos || []).forEach(function (fa) {
if (!fa || !fa.obrig) return;
var ga = "icamento:" + w.id + ":doc:" + fa.id, ha = "doc:" + fa.id, ia = k(x.tarefasObra, ga), ja = fa.status === "ok" || fa.status === "na";
var ka = { id: ha, grupo: "tarefa", rotulo: "Tarefa · " + fa.rotulo, detalhe: d(fa.ref) + (ea ? " · prazo " + f(ea) + " (véspera do 1º içamento)" : ""), existenteId: null };
if (ia.length > 1) { ka.acao = "bloqueado"; ka.motivo = ia.length + " tarefas com o mesmo carimbo deste documento — apague as repetidas."; }
else if (ia.length === 1) {
var la = ia[0]; ka.existenteId = la.id;
if (ja && la.status !== "feita" && la.status !== "cancelada") { ka.acao = "atualizar"; ka.motivo = "o documento está OK no plano: concluo a tarefa."; var ma = {}; for (var na in la) ma[na] = la[na]; ma.status = "feita"; ma.concluidaEm = d(u.hoje); ka.registro = ma; }
else { ka.acao = "manter"; ka.motivo = "já está nas tarefas (" + (la.status || "a fazer") + ")."; }
} else if (ja) return;
else {
ka.acao = "criar";
ka.registro = { titulo: "Içamento — " + fa.rotulo, obraId: w.obraId, responsavelId: "", prazo: ea, prioridade: "alta", status: "afazer",
descricao: d(fa.ref) + " · documento obrigatório do plano de içamento " + d(w.nome) + " (NR-18).", origemIcamento: { planoId: w.id, docId: fa.id, chave: ga } };
}
ka.marcada = (ka.acao === "criar" || ka.acao === "atualizar") && C(ha, true);
z.push(ka);
});
if (!P) A.push("Sem preço da hora: a requisição sai com o item pendente (valor estimado R$ 0) — a cotação da locadora preenche.");
A.push("O financeiro NÃO recebe nada daqui: a despesa da locação nasce quando o pedido de compra for feito a partir desta requisição.");
return { linhas: z, horas: K, minutos: H, avisos: A, premissas: v };
}
var p = [
{ id: "quase-acidente", rotulo: "Quase-acidente" },
{ id: "incidente", rotulo: "Incidente (dano material, sem lesão)" },
{ id: "acidente", rotulo: "Acidente com lesão", aviso: "Emitir a CAT até o 1º dia útil seguinte (de imediato em caso de morte) — Lei 8.213/1991, art. 22." },
{ id: "licao", rotulo: "Lição aprendida" }
];
function q(u) {
u = u || {};
var v = p.filter(function (y) { return y.id === u.tipo; })[0], w = d(u.data), x = d(u.descricao);
if (!v) return { ok: false, motivo: "escolha o tipo do registro" };
if (!/^\d{4}-\d{2}-\d{2}$/.test(w)) return { ok: false, motivo: "informe a data" };
if (x.length < 10) return { ok: false, motivo: "descreva o que aconteceu (pelo menos uma frase)" };
return { ok: true, aviso: v.aviso || "", registro: { id: d(u.id) || ("oc" + Math.random().toString(36).slice(2, 10)), data: w, tipo: v.id, icamentoId: d(u.icamentoId),
descricao: x.slice(0, 1000), causa: d(u.causa).slice(0, 500), acao: d(u.acao).slice(0, 500), responsavel: d(u.responsavel).slice(0, 120), em: d(u.em) } };
}
function r(u) { var v = p.filter(function (w) { return w.id === u; })[0]; return v ? v.rotulo : u; }
function s(u) {
u = u || {};
var v = u.plano || {}, w = d(u.data), x = u.existentes || {}, y = { equip: [], ocor: [], doDia: 0, jaTinha: 0, semTempo: false };
var z = (u.icamentos || []).map(function (J, K) { return { ic: J, n: K + 1 }; }).filter(function (J) { return d(J.ic.data) === w; });
function A(J, K) { return (J || []).some(function (L) { return L && L.origemIcamento && L.origemIcamento.chave === K; }); }
var B = {}; (u.icamentos || []).forEach(function (J, K) { B[J.id] = { n: K + 1, nome: J.nome }; });
(u.registros || []).forEach(function (J) {
if (!J || d(J.data) !== w || !v.id) return;
var K = "icamento:" + v.id + ":rdo:oc:" + J.id;
if (A(x.ocor, K)) { y.jaTinha++; return; }
var L = B[J.icamentoId];
y.ocor.push({ tipo: "seguranca", descricao: r(J.tipo) + (L ? " no içamento " + L.n + " (" + (d(L.nome) || "peças") + ")" : " no plano de içamento") + ": " + d(J.descricao).replace(/([^.!?])$/, "$1.") +
(d(J.causa) ? " Causa provável: " + d(J.causa) + "." : "") + (d(J.acao) ? " Ação: " + d(J.acao) + "." : ""),
responsavel: d(J.responsavel), horasParadas: 0, prazoCorrecao: "", origemIcamento: { planoId: v.id, registroId: J.id, chave: K } });
});
y.doDia = z.length; if (!z.length || !v.id) return y;
var C = "icamento:" + v.id + ":rdo:" + w + ":equipamento", D = 0, E = [];
z.forEach(function (J) { E.push(J.ic.id); if (+J.ic.tempo_min > 0) D += +J.ic.tempo_min; else y.semTempo = true; });
if (A(x.equip, C)) y.jaTinha++;
else {
var F = u.equipamento || {}, G = u.frota || null;
y.equip.push({ tipo: (F.tipo === "munck" ? "Munck" : "Guindaste") + (F.nome ? " " + d(F.nome) : ""), prefixo: G ? d(G.placa) : "", qtd: 1,
hOperacao: y.semTempo ? 0 : Math.round(D / 60 * 10) / 10, hOciosa: 0, hManutencao: 0, alugado: G ? G.posse === "alugado" : true,
origemIcamento: { planoId: v.id, icamentoIds: E, chave: C } });
}
var H = {}, I = u.liberacoes || [];
I.forEach(function (J) { if (J && J.tipo === "anula" && J.anula) H[J.anula] = true; });
I.forEach(function (J) {
if (!J || J.tipo !== "fora" || H[J.id]) return;
var K = z.filter(function (O) { return O.ic.id === J.icamentoId; })[0]; if (!K) return;
var L = "icamento:" + v.id + ":rdo:lib:" + J.id;
if (A(x.ocor, L)) { y.jaTinha++; return; }
var M = J.quem || {}, N = /T(\d{2}:\d{2})/.exec(d(J.em));
y.ocor.push({ tipo: "equipamento", descricao: "Içamento " + K.n + " (" + (d(K.ic.nome) || "peças") + ") liberado FORA das condições por " + d(M.nome) + (M.funcao ? " (" + d(M.funcao) + ")" : "") +
(N ? " às " + N[1] : "") + " — motivo: " + d(J.motivo) + ((J.motivosSistema || []).length ? ". O plano apontava: " + J.motivosSistema.slice(0, 2).join("; ") : "") + ".",
responsavel: d(M.nome), horasParadas: 0, prazoCorrecao: "", origemIcamento: { planoId: v.id, liberacaoId: J.id, chave: L } });
});
return y;
}
var t = { PREMISSAS: b, montar: o, rdoItens: s, chaveTarefa: g, chaveReq: h, TIPOS_REGISTRO: p, registro: q, rotuloRegistro: r };
a.IcarLanca = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
