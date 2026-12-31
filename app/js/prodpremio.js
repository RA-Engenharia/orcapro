/*RA:2851a3243fed01f1e4c065d274e8a3b4:18face624dca7f672a61bccaa28b0520*/
(function (a) {
"use strict";
var b = {};
function c(s) { return Array.isArray(s) ? s : []; }
function d(s) {
if (typeof s === "number") return isFinite(s) ? s : 0;
var t = String(s == null ? "" : s).replace(/[^0-9,.\-]/g, "");
if (!t) return 0;
if (t.indexOf(",") > -1) t = t.replace(/\./g, "").replace(",", ".");
var u = parseFloat(t);
return isFinite(u) ? u : 0;
}
function e(s) { if (s == null || s === "") return null; var t = d(s); return isFinite(t) ? t : null; }
function f(s, t) { var u = Math.pow(10, t == null ? 2 : t); return Math.round((s + (s >= 0 ? 1e-12 : -1e-12)) * u) / u; }
function g(s) { return String(s == null ? "" : s).trim(); }
b.num = d;
b.PADRAO = {
horasDia: 8.8,
horasMesContratuais: 220,
regimeEncargos: "sem_desoneracao",
encargosSociais: null,
encargoPremioPct: 0,
taxaAtingimentoEsperadaPct: 85,
fatorMeta: 1.25,
modo: "proporcional",
gatilhoPct: 80,
tetoPct: 100,
pesoIndividualPct: 50,
pesoObraPct: 50
};
b.MODOS = { proporcional: "Proporcional com gatilho", rampa: "Rampa (0 no gatilho, cheio na meta)" };
b.ESTADOS = {
rascunho: { rotulo: "Rascunho", conta: false },
enviado: { rotulo: "Aguardando encarregado", conta: false },
aprovado_encarregado: { rotulo: "Aguardando gestão", conta: false },
aprovado: { rotulo: "Aprovado", conta: true },
devolvido: { rotulo: "Devolvido para correção", conta: false }
};
var h = {
rascunho: { enviar: "enviado" },
devolvido: { enviar: "enviado" },
enviado: { aprovar: "aprovado_encarregado", devolver: "devolvido" },
aprovado_encarregado: { aprovar: "aprovado", devolver: "devolvido" },
aprovado: { reabrir: "aprovado_encarregado" }
};
b.transicao = function (s, t) {
var u = h[s || "rascunho"] || {};
return u[t] ? { ok: true, estado: u[t] } : { ok: false, erro: "Não dá para " + t + " um lançamento " + ((b.ESTADOS[s] || {}).rotulo || s || "sem estado").toLowerCase() + "." };
};
b.parametros = function (s) {
var t = {}, u, v = s || {};
for (u in b.PADRAO) if (Object.prototype.hasOwnProperty.call(b.PADRAO, u)) t[u] = b.PADRAO[u];
for (u in v) if (Object.prototype.hasOwnProperty.call(v, u) && v[u] != null && v[u] !== "") t[u] = v[u];
["horasDia", "horasMesContratuais", "encargoPremioPct", "taxaAtingimentoEsperadaPct", "fatorMeta", "gatilhoPct", "tetoPct", "pesoIndividualPct", "pesoObraPct"].forEach(function (w) { t[w] = d(t[w]); });
if (!b.MODOS[t.modo]) t.modo = "proporcional";
if (t.gatilhoPct > 99) t.gatilhoPct = 99;
if (t.gatilhoPct < 0) t.gatilhoPct = 0;
if (t.tetoPct > 100) t.tetoPct = 100;
if (t.tetoPct <= t.gatilhoPct) t.tetoPct = Math.min(100, t.gatilhoPct + 1);
if (!(t.horasDia > 0)) t.horasDia = b.PADRAO.horasDia;
t.pesoIndividualPct = Math.max(0, Math.min(100, t.pesoIndividualPct));
t.pesoObraPct = 100 - t.pesoIndividualPct;
return t;
};
b.fracao = function (s, t) {
var u = t && t.gatilhoPct != null ? t : b.parametros(t);
var v = d(s), w = u.gatilhoPct, x = u.tetoPct;
if (u.modo === "rampa") {
if (v <= w) return 0;
return Math.min(1, (Math.min(v, x) - w) / (x - w));
}
if (v < w) return 0;
return Math.min(1, Math.min(v, x) / 100);
};
b.encargosAtivos = function (s) {
var t = b.parametros(s), u = t.encargosSociais || {}, v = u[t.regimeEncargos] || null;
if (!v || e(v.mensalista) == null || e(v.horista) == null) return null;
return { mensalista: d(v.mensalista), horista: d(v.horista) };
};
b.horasProdutivas = function (s) {
var t = b.parametros(s), u = b.encargosAtivos(t);
if (!u) return null;
return t.horasMesContratuais * (1 + u.mensalista / 100) / (1 + u.horista / 100);
};
function i(s) {
if (s == null) return 0;
if (typeof s === "number") return s;
var t = 0, u;
for (u in s) if (Object.prototype.hasOwnProperty.call(s, u)) t += d(s[u] && typeof s[u] === "object" ? s[u].valor : s[u]);
return t;
}
b.custoFuncao = function (s, t, u) {
var v = b.parametros(t), w = b.encargosAtivos(v), x = b.horasProdutivas(v), y = [];
var z = e(s && s.salarioCarteira), A = e(s && s.premioMax);
if (!w) y.push("encargos sociais sem fonte (parâmetro vazio)");
if (z == null) y.push("salário em carteira vazio");
if (A == null) y.push("prêmio máximo vazio");
if (y.length) return { ok: false, pendencias: y };
var B = u == null ? 1 : u;
var C = z * (1 + w.mensalista / 100), D = i(s.complementares);
var E = A * B * (1 + v.encargoPremioPct / 100);
var F = C + E + d(s.valeAlimentacao) + D + d(s.deslocamentoHospedagem);
return { ok: true, salarioComEncargos: f(C), complementares: f(D), premio: f(E), mes: f(F), hora: f(F / x), hora220: f(F / v.horasMesContratuais), horasProdutivas: f(x) };
};
b.custosDaEquipe = function (s) {
var t = b.parametros(s && s.parametros), u = b.fracao(t.taxaAtingimentoEsperadaPct, t);
return c(s && s.funcoes).map(function (v) {
return { id: v.id, nome: v.nome, meta: b.custoFuncao(v, t, 1), esperado: b.custoFuncao(v, t, u), fracaoEsperada: u };
});
};
function j(s) { var t = {}; c(s).forEach(function (u) { if (u && u.id != null) t[String(u.id)] = u; }); return t; }
b.pessoasPadrao = function (s) {
var t = (s && s.composicao) || {}, u = 0, v;
for (v in t) if (Object.prototype.hasOwnProperty.call(t, v)) u += d(t[v]);
return u;
};
b.metaServico = function (s, t) {
var u = b.parametros(t && t.parametros), v = j(t && t.equipes), w = v[String(s && s.equipePadrao)];
var x = b.pessoasPadrao(w), y = (s && s.hhRefPorUnidade) || {}, z = null, A;
if (w) {
var B = w.composicao || {};
for (A in y) {
if (!Object.prototype.hasOwnProperty.call(y, A)) continue;
var C = d(y[A]), D = d(B[A]);
if (C > 0 && D > 0) { var E = D * u.horasDia / C; if (z == null || E < z) z = E; }
}
}
var F = e(s && s.metaDiaManual);
var G = F != null && F > 0 ? F : (z != null ? z * u.fatorMeta : null);
return { servicoId: s && s.id, referenciaDia: z == null ? null : f(z, 3), metaDia: G == null ? null : f(G, 3), pessoasPadrao: x, manual: F != null && F > 0,
pendencia: G == null ? "sem meta (falta Hh da referência ou equipe padrão)" : (!x ? "equipe padrão sem pessoas" : null) };
};
b.metas = function (s) {
var t = {};
c(s && s.servicos).forEach(function (u) { t[String(u.id)] = b.metaServico(u, s); });
return t;
};
b.apontamentosDoLancamento = function (s, t, u) {
var v = b.parametros(t), w = [];
if (!s) return w;
var x = c(s.membros).filter(function (C) { return C && C.colaboradorId; });
var y = {};
x = x.map(function (C) {
var D = {}, E; for (E in C) if (Object.prototype.hasOwnProperty.call(C, E)) D[E] = C[E];
c(u).forEach(function (F) {
if (!F || String(F.colaboradorId) !== String(D.colaboradorId) || g(F.data) !== g(s.data) || g(F.obraId) !== g(s.obraId)) return;
if (F.tipo === "falta_injustificada") { D.falta = "injustificada"; (y[D.colaboradorId] = y[D.colaboradorId] || []).push(F); }
else if (F.tipo === "falta_justificada") { D.falta = "justificada"; (y[D.colaboradorId] = y[D.colaboradorId] || []).push(F); }
else if (F.tipo === "apoio") { D.apoio = d(D.apoio) + d(F.horas); (y[D.colaboradorId] = y[D.colaboradorId] || []).push(F); }
});
return D;
});
var z = x.map(function (C) {
if (C.falta) return 0;
var D = C.horas == null || C.horas === "" ? v.horasDia : d(C.horas);
return Math.max(0, D - d(C.apoio));
});
var A = z.reduce(function (C, D) { return C + D; }, 0);
var B = {}; c(s.semEpi).forEach(function (C) { B[String(C)] = 1; });
x.forEach(function (C, D) {
var E = A > 0 ? z[D] / A : 0;
w.push({
data: g(s.data), obraId: g(s.obraId), colaboradorId: String(C.colaboradorId), equipeId: g(s.equipeId),
horas: C.horas == null || C.horas === "" ? v.horasDia : d(C.horas), apoio: d(C.apoio),
falta: C.falta || null, retrabalho: !!s.retrabalho, semEpi: !!B[String(C.colaboradorId)],
itens: C.falta ? [] : c(s.itens).filter(function (F) { return F && F.servicoId && d(F.qtd) > 0; })
.map(function (F) { return { servicoId: String(F.servicoId), qtd: d(F.qtd) * E }; }),
origem: "lanc:" + (s.id || "") + ":" + C.colaboradorId, _ocs: y[C.colaboradorId] || []
});
});
return w;
};
b.identidadeItemRdo = function (s, t) {
var u = t || {};
if (u.codigo) return "b:" + String(u.codigo);
if (u.refId) return "r:" + String((s && s.obraId) || "") + ":" + String(u.refId);
return "d:" + String((s && s.obraId) || "") + ":" + String(u.descricao || u.numero || "");
};
function k(s) {
if (a.Producao && a.Producao.podePagar) return a.Producao.podePagar(s);
var t = String((s && s.estado) || "");
if (t) return ["aprovado", "publicado", "publicado_legado", "finalizado_legado"].indexOf(t) > -1;
var u = String((s && s.status) || "");
return u === "finalizado" || u === "publicado";
}
b.apontamentosDoRdo = function (s, t, u) {
var v = u || {}, w = b.parametros(v.parametros), x = t || {}, y = {}, z = [], A = [], B = {};
c(s).forEach(function (C) {
if (!C) return;
if (v.obraId && C.obraId !== v.obraId) return;
var D = g(C.data);
if (v.de && D && D < v.de) return;
if (v.ate && D && D > v.ate) return;
var E = k(C);
c(C.atividadesItens).forEach(function (F) {
c(F && F.producao).forEach(function (G) {
if (!G || !G.colaboradorId || !(d(G.qtd) > 0)) return;
var H = b.identidadeItemRdo(C, F), I = x[H];
var J = { data: D, obraId: C.obraId || "", colaboradorId: String(G.colaboradorId), nome: G.nome || "", servico: F.descricao || "", unidade: F.unidade || "", qtd: d(G.qtd), identidade: H, rdoId: C.id };
if (!E) { A.push(J); return; }
if (!I) { B[H] = B[H] || { identidade: H, servico: F.descricao || "", unidade: F.unidade || "", qtd: 0 }; B[H].qtd = f(B[H].qtd + J.qtd, 3); return; }
var K = J.obraId + "|" + D + "|" + J.colaboradorId;
if (!y[K]) { y[K] = { data: D, obraId: J.obraId, colaboradorId: J.colaboradorId, horas: w.horasDia, apoio: 0, falta: null, retrabalho: false, semEpi: false, itens: [], origem: "rdo:" + C.id + ":" + J.colaboradorId }; z.push(y[K]); }
y[K].itens.push({ servicoId: String(I), qtd: J.qtd });
});
});
});
return { apontamentos: z, pendentes: A, semVinculo: Object.keys(B).map(function (C) { return B[C]; }) };
};
b.ocorrenciaAprovada = function (s) { return !!(s && g(s.aprovadoPor)); };
b.ocorrenciasAprovadas = function (s) { return c(s).filter(b.ocorrenciaAprovada); };
b.aplicarOcorrencias = function (s, t) {
var u = {}, v = c(s).slice();
v.forEach(function (w) { u[w.obraId + "|" + w.data + "|" + w.colaboradorId] = w; });
c(t).forEach(function (w) {
if (!w || !w.colaboradorId || !w.data) return;
var x = (w.obraId || "") + "|" + w.data + "|" + w.colaboradorId, y = u[x];
if (y && c(y._ocs).indexOf(w) > -1) return;
if (!y) {
if (w.tipo !== "falta_injustificada" && w.tipo !== "falta_justificada" && w.tipo !== "presenca") return;
y = { data: w.data, obraId: w.obraId || "", colaboradorId: String(w.colaboradorId), horas: null, apoio: 0, falta: null, retrabalho: false, semEpi: false, itens: [], origem: "oc" };
u[x] = y; v.push(y);
}
if (w.tipo === "retrabalho") y.retrabalho = true;
else if (w.tipo === "sem_epi") y.semEpi = true;
else if (w.tipo === "falta_injustificada") y.falta = "injustificada";
else if (w.tipo === "falta_justificada") y.falta = "justificada";
else if (w.tipo === "apoio") y.apoio = d(y.apoio) + d(w.horas);
});
return v;
};
function l(s) {
var t = s.config || {}, u = b.parametros(t.parametros), v = b.metas(t);
var w = j(t.colaboradores), x = j(t.funcoes), y = j(t.equipes), z = j(t.servicos);
var A = {}; c(s.diasSemFrente).forEach(function (M) { if (M) A[(M.obraId || "") + "|" + M.data] = 1; });
var B = [], C = {}, D = {}, E = {};
function F(M) { if (B.indexOf(M) < 0) B.push(M); }
var G = [];
c(s.apontamentos).forEach(function (M) {
if (!M || !M.colaboradorId || !M.data) return;
if (s.obraId && M.obraId !== s.obraId) return;
if (s.de && M.data < s.de) return;
if (s.ate && M.data > s.ate) return;
var N = M.horas == null ? u.horasDia : d(M.horas);
var O = M.falta ? 0 : Math.max(0, N - d(M.apoio)) / u.horasDia, P = 0;
c(M.itens).forEach(function (V) {
var W = v[String(V.servicoId)], X = z[String(V.servicoId)];
if (!X) { F("Serviço \"" + V.servicoId + "\" lançado mas não cadastrado nas metas."); return; }
if (!W || !W.metaDia || !W.pessoasPadrao) { F("Serviço \"" + (X.nome || X.id) + "\" sem meta: a produção dele não entra na conta."); return; }
P += d(V.qtd) * W.pessoasPadrao / W.metaDia;
var Y = E[X.id] || (E[X.id] = { servicoId: X.id, nome: X.nome || X.id, unidade: X.unidade || "", feito: 0, total: e(X.qtdObra) });
Y.feito += d(V.qtd);
});
var Q = { a: M, trab: O, ganho: P, semFrente: !!A[(M.obraId || "") + "|" + M.data] };
G.push(Q);
var R = x[(w[M.colaboradorId] || {}).funcaoId];
var S = R && e(R.pesoIndividualPct) === 0;
if (!Q.semFrente && !M.falta && !S) {
var T = (M.obraId || "") + "|" + M.data, U = D[T] || (D[T] = { ganho: 0, trab: 0 });
U.ganho += P; U.trab += O;
}
});
G.forEach(function (M) {
var N = M.a, O = w[N.colaboradorId] || {}, P = x[O.funcaoId] || null;
var Q = P && e(P.pesoIndividualPct) != null ? Math.max(0, Math.min(100, d(P.pesoIndividualPct))) : u.pesoIndividualPct;
var R = N.colaboradorId, S = C[R] || (C[R] = { colaboradorId: R, nome: O.nome || N.nome || R, funcaoId: O.funcaoId || "", equipeId: O.equipeId || N.equipeId || "", dias: [], ganho: 0, trab: 0 });
var T = D[(N.obraId || "") + "|" + N.data] || { ganho: 0, trab: 0 };
var U = T.trab > 0 ? 100 * T.ganho / T.trab : null;
var V = M.trab > 0 ? 100 * M.ganho / M.trab : null;
var W = { data: N.data, obraId: N.obraId, individualPct: V == null ? null : f(V, 1), obraPct: U == null ? null : f(U, 1), conta: true, motivo: "", notaPct: null, valor: 0 };
if (M.semFrente) { W.conta = false; W.motivo = "sem frente (chuva/impedimento)"; }
else if (N.falta === "justificada") { W.conta = false; W.motivo = "falta justificada"; }
else if (N.falta === "injustificada") { W.motivo = "falta injustificada"; W.notaPct = 0; }
else if (N.retrabalho) { W.motivo = "retrabalho (portão)"; W.notaPct = 0; }
else if (N.semEpi) { W.motivo = "sem EPI (portão)"; W.notaPct = 0; }
else if (M.trab <= 0) { W.conta = false; W.motivo = "dia só de apoio"; }
else if (U == null) { W.conta = false; W.motivo = "obra sem produção medida no dia"; }
else {
var X = (Q / 100) * (V || 0) + (1 - Q / 100) * U;
W.notaPct = f(X, 2);
W.valor = b.fracao(X, u);
}
S.dias.push(W);
if (W.conta && !N.falta) { S.ganho += M.ganho; S.trab += M.trab; }
});
var H = Object.keys(C).map(function (M) { return C[M]; });
H.forEach(function (M) {
M.dias.sort(function (Q, R) { return Q.data < R.data ? -1 : Q.data > R.data ? 1 : 0; });
var N = M.dias.filter(function (Q) { return Q.conta; });
var O = N.reduce(function (Q, R) { return Q + R.valor; }, 0);
M.diasQueContam = N.length;
M.fracaoMes = N.length ? O / N.length : 0;
M.atingimentoPct = M.trab > 0 ? f(100 * M.ganho / M.trab, 1) : null;
var P = x[M.funcaoId];
if (!P) { M.pendencia = "pessoa sem função cadastrada"; M.premioCent = null; F(M.nome + ": sem função cadastrada no módulo — prêmio não apurado."); }
else if (e(P.premioMax) == null) { M.pendencia = "função sem prêmio máximo"; M.premioCent = null; F("Função " + (P.nome || P.id) + " sem prêmio máximo — prêmio não apurado."); }
else { M.premioCent = Math.round(d(P.premioMax) * 100 * M.fracaoMes); M.salarioCarteira = e(P.salarioCarteira); M.premioMax = d(P.premioMax); M.funcaoNome = P.nome || P.id; }
M.premio = M.premioCent == null ? null : M.premioCent / 100;
M.fracaoMes = f(M.fracaoMes, 4);
M.sequencia = (function () { var Q = 0, R = 0; M.dias.forEach(function (S) { if (!S.conta) return; if (S.notaPct != null && S.notaPct >= 100) { R++; if (R > Q) Q = R; } else R = 0; }); return Q; })();
M.semPortao = !M.dias.some(function (Q) { return /portão/.test(Q.motivo); });
});
H.sort(function (M, N) { return (N.fracaoMes - M.fracaoMes) || String(M.nome).localeCompare(String(N.nome)); });
var I = {};
H.forEach(function (M) {
var N = M.equipeId || "(sem equipe)", O = I[N] || (I[N] = { equipeId: N, nome: (y[N] && y[N].nome) || N, ganho: 0, trab: 0, pessoas: 0, semPortao: true });
O.ganho += M.ganho; O.trab += M.trab; O.pessoas++; if (!M.semPortao) O.semPortao = false;
});
var J = Object.keys(I).map(function (M) { var N = I[M]; N.atingimentoPct = N.trab > 0 ? f(100 * N.ganho / N.trab, 1) : null; delete N.ganho; delete N.trab; return N; })
.sort(function (M, N) { return (N.atingimentoPct || 0) - (M.atingimentoPct || 0); });
var K = Object.keys(D).reduce(function (M, N) { M.g += D[N].ganho; M.t += D[N].trab; return M; }, { g: 0, t: 0 });
var L = H.reduce(function (M, N) { return M + (N.premioCent || 0); }, 0);
return {
parametros: u, metas: v, pessoas: H, ranking: J,
progresso: Object.keys(E).map(function (M) { var N = E[M]; N.feito = f(N.feito, 3); N.pct = N.total ? f(100 * N.feito / N.total, 1) : null; return N; }),
atingimentoObraPct: K.t > 0 ? f(100 * K.g / K.t, 1) : null,
totalPremioCent: L, totalPremio: L / 100,
pendencias: B
};
}
b.apurar = function (s) {
var t = l(s);
if (!s.obraId) return t;
var u = {}, v; for (v in s) if (Object.prototype.hasOwnProperty.call(s, v)) u[v] = s[v];
delete u.obraId;
var w = {}; l(u).pessoas.forEach(function (x) { w[x.colaboradorId] = x; });
t.pessoas.forEach(function (x) {
var y = w[x.colaboradorId]; if (!y) return;
x.fracaoObra = x.fracaoMes; x.diasNoMes = y.diasQueContam; x.fracaoMes = y.fracaoMes;
if (x.premioCent != null && y.premioCent != null) {
x.premioMesCent = y.premioCent;
x.premioCent = y.diasQueContam ? Math.round(y.premioCent * x.diasQueContam / y.diasQueContam) : 0;
x.premio = x.premioCent / 100;
}
});
t.pessoas.sort(function (x, y) { return (y.fracaoMes - x.fracaoMes) || String(x.nome).localeCompare(String(y.nome)); });
t.totalPremioCent = t.pessoas.reduce(function (x, y) { return x + (y.premioCent || 0); }, 0);
t.totalPremio = t.totalPremioCent / 100;
return t;
};
b.idFechamento = function (s, t) { return "ppf_" + String(s || "todas") + "_" + String(t || ""); };
b.periodoDe = function (s) {
var t = /^(\d{4})-(\d{2})$/.exec(String(s || ""));
if (!t) return null;
var u = +t[1], v = +t[2], w = new Date(u, v, 0).getDate();
return { de: t[1] + "-" + t[2] + "-01", ate: t[1] + "-" + t[2] + "-" + (w < 10 ? "0" : "") + w };
};
b.RUBRICA = "Prêmio por desempenho (CLT art. 457 §4º)";
b.linhasFolha = function (s) {
return c(s && s.pessoas).map(function (t) {
return { colaboradorId: t.colaboradorId, nome: t.nome, funcao: t.funcaoNome || t.funcaoId || "", salarioCarteira: t.salarioCarteira == null ? null : t.salarioCarteira,
diasQueContam: t.diasQueContam, atingimentoPct: t.atingimentoPct, fracaoPct: f(100 * t.fracaoMes, 2), premio: t.premio, premioCent: t.premioCent == null ? null : t.premioCent,
tetoCent: t.premioMax == null ? null : Math.round(t.premioMax * 100), rubrica: b.RUBRICA, pendencia: t.pendencia || "" };
});
};
function m(s) {
var t = s == null ? "" : String(s);
if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;
return /[;"\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
}
function n(s, t) { return s == null ? "" : f(s, t == null ? 2 : t).toFixed(t == null ? 2 : t).replace(".", ","); }
b.csvLinhas = function (s, t, u) {
var v = u || {}, w = ["Competência;" + m(v.competencia || ""), "Obra;" + m(v.obra || ""), ""];
w.push("Colaborador;Função;Salário em carteira;Dias que contam;Atingimento (%);Fração do prêmio (%);Prêmio (R$);Rubrica;Pendência");
c(s).forEach(function (x) {
w.push([m(x.nome), m(x.funcao), n(x.salarioCarteira), x.diasQueContam, n(x.atingimentoPct, 1), n(x.fracaoPct), n(x.premio), m(x.rubrica), m(x.pendencia)].join(";"));
});
w.push(";;;;;Total;" + n((t || 0) / 100) + ";;");
return "﻿" + w.join("\r\n");
};
b.csvFolha = function (s, t) {
return b.csvLinhas(b.linhasFolha(s), s ? (s.totalPremioCent != null ? s.totalPremioCent : Math.round(100 * (s.totalPremio || 0))) : 0, t);
};
function o(s) { return !!s && (s.tipo === "bonificacao" || String(s.id || "").indexOf("ppb_") === 0); }
b.limitarAoTeto = function (s, t) {
var u = {};
c(t).forEach(function (x) {
if (!x || x.estado !== "homologado" || o(x)) return;
c(x.linhas).forEach(function (y) {
if (!y || y.colaboradorId == null) return;
u[y.colaboradorId] = (u[y.colaboradorId] || 0) + (y.premioCent != null ? d(y.premioCent) : Math.round(100 * d(y.premio)));
});
});
var v = [];
var w = c(s).map(function (x) {
var y = {}, z; for (z in x) if (Object.prototype.hasOwnProperty.call(x, z)) y[z] = x[z];
var A = u[y.colaboradorId] || 0;
if (y.premioCent == null || y.tetoCent == null) return y;
var B = Math.max(0, y.tetoCent - A);
if (y.premioCent > B) {
var C = "cortado no teto mensal da pessoa (já homologado em outras obras: R$ " + (A / 100).toFixed(2).replace(".", ",") + " de R$ " + (y.tetoCent / 100).toFixed(2).replace(".", ",") + ")";
v.push({ colaboradorId: y.colaboradorId, nome: y.nome, de: y.premioCent, para: B, motivo: C });
y.premioCentAntes = y.premioCent; y.premioCent = B; y.premio = B / 100; y.corteTeto = C;
y.pendencia = (y.pendencia ? y.pendencia + "; " : "") + C;
}
return y;
});
return { linhas: w, totalCent: w.reduce(function (x, y) { return x + (y.premioCent || 0); }, 0), cortes: v };
};
function p(s) { var t = {}, u; for (u in (s || {})) if (Object.prototype.hasOwnProperty.call(s, u)) t[u] = s[u]; return t; }
b.homologarFechamento = function (s, t) {
if (s && s.estado === "homologado")
return { ok: false, erro: "Este mês já está homologado" + (s.homologadoPor ? " por " + s.homologadoPor : "") + " (talvez em outro aparelho). Atualize a tela; para alterar, reabra o mês." };
var u = p(s);
u.id = b.idFechamento(t.obraId, t.competencia); u.obraId = t.obraId; u.competencia = t.competencia; u.estado = "homologado";
u.linhas = c(t.linhas); u.totalCent = t.totalCent; u.parametros = t.parametros;
u.homologadoPor = t.por || ""; u.homologadoEm = t.em || "";
u.historico = c(s && s.historico).concat([{ acao: "homologar", por: t.por || "", em: t.em || "", totalCent: t.totalCent, pessoas: u.linhas.length }]);
return { ok: true, f: u };
};
b.reabrirFechamento = function (s, t, u) {
if (!s || s.estado !== "homologado") return { ok: false, erro: "Só se reabre um mês homologado." };
var v = p(s);
v.estado = "reaberto"; v.reabertoPor = t || ""; v.reabertoEm = u || "";
v.historico = c(s.historico).concat([{ acao: "reabrir", por: t || "", em: u || "", totalCent: s.totalCent, pessoas: c(s.linhas).length }]);
return { ok: true, f: v };
};
b.mesHomologado = function (s, t, u) {
var v = null;
c(s).forEach(function (w) { if (w && !o(w) && w.estado === "homologado" && w.obraId === t && w.competencia === u) v = w; });
return v;
};
b.MSG_MES_TRAVADO = "Este mês está homologado para esta obra. Reabra o mês (aba Fechamento, só a gestão) para alterar.";
b.lancamentoDuplicado = function (s, t) {
var u = null;
c(s).forEach(function (v) {
if (!u && v && t && v.id !== t.id && v.obraId === t.obraId && v.equipeId === t.equipeId && v.data === t.data) u = v;
});
return u;
};
b.horasValidas = function (s) { return s == null || (isFinite(s) && s >= 0 && s <= 24); };
var q = ["schema", "geradoEm", "empresa", "obra", "aviso", "parametros", "funcoes", "equipes", "obras", "colaboradores", "colaboradoresObs", "servicos", "foraDaEquipe", "exemploMes", "vinculos", "bonificacao"];
function r(s, t) {
if (t > 8) return null;
if (Array.isArray(s)) return s.map(function (v) { return r(v, t + 1); });
if (s && typeof s === "object") {
var u = {};
Object.keys(s).forEach(function (v) { if (v === "__proto__" || v === "constructor" || v === "prototype") return; u[v] = r(s[v], t + 1); });
return u;
}
return s;
}
b.filtrarConfig = function (s) {
var t = {};
if (!s || typeof s !== "object") return t;
q.forEach(function (u) { if (Object.prototype.hasOwnProperty.call(s, u)) t[u] = r(s[u], 0); });
return t;
};
b.validarConfig = function (s) {
var t = [], u = [];
if (!s || typeof s !== "object") return { ok: false, erros: ["Arquivo vazio ou não é JSON."], avisos: [] };
if (s.schema && s.schema !== "orcapro.prodpremio.v1") t.push("Formato " + s.schema + " não reconhecido (esperado orcapro.prodpremio.v1).");
if (!c(s.funcoes).length) t.push("Nenhuma função cadastrada.");
if (!c(s.equipes).length) t.push("Nenhuma equipe cadastrada.");
if (!c(s.servicos).length) t.push("Nenhum serviço com meta.");
if (!b.encargosAtivos(s.parametros)) u.push("Encargos sociais sem valor: o custo por hora fica pendente.");
var v = j(s.equipes);
c(s.servicos).forEach(function (w) {
if (!v[String(w.equipePadrao)]) t.push("Serviço " + (w.nome || w.id) + ": equipe padrão \"" + w.equipePadrao + "\" não existe.");
else { var x = b.metaServico(w, s); if (x.pendencia) u.push("Serviço " + (w.nome || w.id) + ": " + x.pendencia + "."); }
});
c(s.funcoes).forEach(function (w) { if (e(w.premioMax) == null) u.push("Função " + (w.nome || w.id) + " sem prêmio máximo."); });
return { ok: !t.length, erros: t, avisos: u };
};
a.ProdPremio = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
