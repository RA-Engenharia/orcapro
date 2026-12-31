/*RA:dbee2022123d605e9f4f80823e1175e9:4b29779582989cb4f47c451d21e41140*/
(function (a) {
"use strict";
var b = {};
function c(y) { return Array.isArray(y) ? y : []; }
function d(y) { return String(y == null ? "" : y).trim(); }
function e(y, z) { return !!y && Object.prototype.hasOwnProperty.call(y, z); }
function f(y) {
if (typeof y === "number") return isFinite(y) ? y : null;
var z = String(y == null ? "" : y).replace(/[^0-9,.\-]/g, "");
if (!z) return null;
if (z.indexOf(",") > -1) z = z.replace(/\./g, "").replace(",", ".");
else if (/^-?\d{1,3}(\.\d{3})+$/.test(z)) z = z.replace(/\./g, "");
var A = parseFloat(z);
return isFinite(A) ? A : null;
}
function g(y) { if (y == null || (typeof y === "string" && !d(y))) return null; return f(y); }
function h(y) { return Math.round(y * 100 + (y >= 0 ? 1e-7 : -1e-7)); }
function i(y) { return Math.round((y + (y >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }
b.num = f;
function j(y) {
var z = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(y == null ? "" : y));
if (!z) return null;
var A = Date.UTC(+z[1], +z[2] - 1, +z[3]), B = new Date(A);
if (B.getUTCFullYear() !== +z[1] || B.getUTCMonth() !== +z[2] - 1 || B.getUTCDate() !== +z[3]) return null;
return A;
}
function k(y) {
var z = new Date(y);
return z.getUTCFullYear() + "-" + ("0" + (z.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + z.getUTCDate()).slice(-2);
}
var l = 86400000;
b.dataOk = function (y) { return j(y) != null; };
b.mesDe = function (y) { return j(y) == null ? "" : String(y).slice(0, 7); };
b.periodoDe = function (y) {
var z = /^(\d{4})-(\d{2})$/.exec(String(y || ""));
if (!z || +z[2] < 1 || +z[2] > 12) return null;
var A = new Date(Date.UTC(+z[1], +z[2], 0)).getUTCDate();
return { de: z[1] + "-" + z[2] + "-01", ate: z[1] + "-" + z[2] + "-" + (A < 10 ? "0" : "") + A };
};
function m(y) {
var z = y || {}, A = parseInt(z.diasSemana, 10), B = {};
if (A !== 6 && A !== 7) A = 5;
c(z.feriados).forEach(function (C) { var D = d(C && C.data != null ? C.data : C).slice(0, 10); if (j(D) != null) B[D] = 1; });
return { diasSemana: A, feriados: B };
}
b.calendario = function (y) { var z = m(y); return { diasSemana: z.diasSemana, feriados: Object.keys(z.feriados).sort() }; };
function n(y, z) {
var A = new Date(y).getUTCDay();
if (z.diasSemana === 5 && (A === 0 || A === 6)) return false;
if (z.diasSemana === 6 && A === 0) return false;
return !z.feriados[k(y)];
}
b.ehDiaUtil = function (y, z) { var A = j(y); return A != null && n(A, m(z)); };
var o = 4000;
b.diasUteis = function (y, z, A) {
var B = j(y), C = j(z), D = m(A), E = 0, F = 0;
if (B == null || C == null || C < B) return 0;
for (var G = B; G <= C && F < o; G += l, F++) if (n(G, D)) E++;
return E;
};
b.limiteDe = function (y, z, A) {
var B = j(y), C = parseInt(z, 10), D = m(A), E = 0, F = 0;
if (B == null || !(C >= 1) || C > o) return null;
for (var G = B; F < o * 2; G += l, F++) {
if (n(G, D)) { E++; if (E === C) return k(G); }
}
return null;
};
b.RUBRICA = "Bonificação";
b.novaConfig = function (y) {
return {
obras: c(y).slice(), rubrica: b.RUBRICA, regras: { reduzPorFalta: true },
tipos: [
{ id: "tp_carpinteiro", nome: "Carpinteiro", grupo: "funcao", fator: null, fixo: null },
{ id: "tp_ajudante", nome: "Ajudante", grupo: "funcao", fator: null, fixo: null },
{ id: "tp_encarregado", nome: "Encarregado", grupo: "funcao", fator: null, fixo: null },
{ id: "tp_motorista", nome: "Motorista", grupo: "adicional", fator: null, fixo: null }
],
pessoas: [], metas: []
};
};
b.regras = function (y) {
var z = (y && y.regras) || {};
return { reduzPorFalta: z.reduzPorFalta !== false };
};
b.FATOR_MAX = 3;
b.fatorValido = function (y) { var z = g(y); return z != null && z >= 1 && z <= b.FATOR_MAX; };
function p(y, z) {
var A = {}, B = [], C = [];
c(z).forEach(function (D) { if (D && D.id != null) A[String(D.id)] = D; });
if (d(y && y.funcaoTipoId)) B.push(String(y.funcaoTipoId));
c(y && y.adicionais).forEach(function (D) { if (B.indexOf(String(D)) < 0) B.push(String(D)); });
B.forEach(function (D) { C.push(e(A, D) ? A[D] : { id: D, nome: D, _sumiu: true }); });
return C;
}
b.bonusFuncao = function (y, z) {
var A = [], B = g(y && y.carteira);
var C = p(y, z), D = 0, E = 0, F = false;
if (!d(y && y.funcaoTipoId)) A.push("função não escolhida");
if (B == null) A.push("salário em carteira vazio");
else if (B < 0) A.push("salário em carteira negativo");
C.forEach(function (H) {
if (H._sumiu) { A.push("tipo \"" + H.id + "\" não existe mais"); return; }
var I = g(H.fator), J = g(H.fixo);
if (I == null && J == null) { A.push("tipo \"" + (H.nome || H.id) + "\" sem fator nem valor fixo"); return; }
if (I != null) {
if (I < 1) { A.push("tipo \"" + (H.nome || H.id) + "\" com fator abaixo de 1"); return; }
if (I > b.FATOR_MAX) { A.push("tipo \"" + (H.nome || H.id) + "\" com fator acima de " + b.FATOR_MAX + " (parece digitado errado)"); return; }
D += Math.round((I - 1) * 1e6) / 1e6; F = true;
}
if (J != null) {
if (J < 0) { A.push("tipo \"" + (H.nome || H.id) + "\" com valor fixo negativo"); return; }
E += h(J);
}
});
var G = { fator: Math.round((1 + D) * 1e6) / 1e6, deltaFator: D, fixoCent: E, usaFator: F, pendencias: A, funcaoCent: null };
if (!A.length) G.funcaoCent = Math.round(h(B) * D + 1e-7) + E;
return G;
};
b.idMeta = function (y, z) { return "mt_" + d(y) + "_" + d(z); };
b.novaMeta = function (y, z) {
var A = b.limiteDe(y && y.inicio, y && y.dias, z);
if (!A) return { ok: false, erro: "Informe o início e o prazo em dias (maior que zero) para calcular o \"entregar até\"." };
if (!d(y.obraId) || !d(y.noId)) return { ok: false, erro: "A meta precisa de uma obra e de uma etapa do cronograma." };
return { ok: true, meta: { id: b.idMeta(y.obraId, y.noId), obraId: d(y.obraId), noId: d(y.noId), nome: d(y.nome) || d(y.noId),
inicio: d(y.inicio).slice(0, 10), dias: parseInt(y.dias, 10), limite: A, fora: false, foraMotivo: "", ajustes: [],
criadoPor: d(y.por), criadoEm: d(y.em) } };
};
b.trazerEtapas = function (y, z, A) {
var B = c(y).slice(), C = {}, D = [], E = [], F = [];
B.forEach(function (G) { C[b.idMeta(G.obraId, G.noId)] = 1; });
c(z).forEach(function (G) {
var H = b.idMeta(G.obraId, G.noId);
if (C[H]) { E.push(d(G.nome) || d(G.noId)); return; }
var I = b.novaMeta({ obraId: G.obraId, noId: G.noId, nome: G.nome, inicio: G.inicio, dias: G.dias, por: A && A.por, em: A && A.em }, A && A.cal);
if (!I.ok) { F.push({ nome: d(G.nome) || d(G.noId), erro: I.erro }); return; }
C[H] = 1; B.push(I.meta); D.push(I.meta);
});
return { metas: B, criadas: D, jaExistiam: E, recusadas: F };
};
function q(y) { var z = {}, A; for (A in (y || {})) if (e(y, A)) z[A] = y[A]; return z; }
b.ajustarMeta = function (y, z, A) {
if (!y) return { ok: false, erro: "Meta não encontrada." };
if (!d(z && z.motivo)) return { ok: false, erro: "Escreva o motivo de mudar o prazo: ele fica no histórico da meta." };
var B = z.inicio != null ? d(z.inicio).slice(0, 10) : y.inicio, C = z.dias != null ? parseInt(z.dias, 10) : y.dias;
var D = b.limiteDe(B, C, A);
if (!D) return { ok: false, erro: "Início ou prazo inválido: não consegui calcular o \"entregar até\"." };
var E = q(y);
E.ajustes = c(y.ajustes).concat([{ de: y.limite, para: D, motivo: d(z.motivo), por: d(z.por), em: d(z.em) }]);
E.inicio = B; E.dias = C; E.limite = D;
return { ok: true, meta: E };
};
b.foraDaConta = function (y, z, A, B, C) {
if (!y) return { ok: false, erro: "Meta não encontrada." };
if (!d(A)) return { ok: false, erro: "Escreva o motivo: ele fica no histórico da meta." };
var D = q(y);
D.ajustes = c(y.ajustes).concat([{ de: y.fora ? "fora da conta" : "na conta", para: z ? "fora da conta" : "na conta", motivo: d(A), por: d(B), em: d(C) }]);
D.fora = !!z; D.foraMotivo = z ? d(A) : "";
return { ok: true, meta: D };
};
var r = ["aprovado", "publicado", "publicado_legado", "finalizado_legado"];
function s(y) {
if (a.Producao && a.Producao.podePagar) return !!a.Producao.podePagar(y);
var z = y || {}, A = String(z.estado || "");
if (A) return r.indexOf(A) > -1;
var B = String(z.status || "");
return B === "finalizado" || B === "publicado";
}
b.aprovado = s;
function t(y) {
var z = a.CronoAvanco;
if (z && z.estadoDe) return z.estadoDe(y) === "concluida";
return !!y && j(y.f) != null;
}
b.conclusoes = function (y, z, A) {
var B = {}, C = {};
var D = z || {};
Object.keys(D).forEach(function (F) {
c(D[F] && D[F].nos).forEach(function (G) {
if (!G || G.id == null || !t(G) || j(G.f) == null) return;
if (G.o === "diario") return;
B[d(F) + "|" + d(G.id)] = { data: String(G.f).slice(0, 10), fonte: "cronograma" };
});
});
var E = {};
c(y).forEach(function (F) {
if (!F || j(F.data) == null) return;
var G = String(F.data).slice(0, 10), H = s(F);
c(F.etapasDia).forEach(function (I) {
if (!I || !I.concluiu || I.noId == null) return;
var J = d(F.obraId) + "|" + d(I.noId), K = H ? E : C;
if (!K[J] || G < K[J].data) K[J] = { data: G, fonte: "diario", rdoId: F.id };
});
});
Object.keys(E).forEach(function (F) { if (!B[F]) B[F] = E[F]; });
Object.keys(A || {}).forEach(function (F) {
if (B[F]) return;
var G = c(A[F]), H = F.split("|")[0], I = null, J = G.length > 0;
G.forEach(function (K) { var L = B[H + "|" + K]; if (!L) { J = false; return; } if (!I || L.data > I) I = L.data; });
if (J && I) B[F] = { data: I, fonte: "subetapas" };
});
Object.keys(C).forEach(function (F) { if (B[F]) delete C[F]; });
return { porNo: B, aguardando: C };
};
b.situacaoMeta = function (y, z, A, B) {
var C = y || {}, D = j(C.limite) != null ? String(C.limite).slice(0, 10) : null;
var E = { estado: "", atingida: false, limite: D, entregueEm: null, diasUsados: null, folga: null, aguardando: false };
if (C.fora) { E.estado = "fora"; return E; }
if (!D) { E.estado = "sem_prazo"; return E; }
var F = z && j(z.data) != null ? String(z.data).slice(0, 10) : null;
var G = j(A) != null ? String(A).slice(0, 10) : null;
if (F && G && F > G) F = null;
if (F) {
E.entregueEm = F;
E.diasUsados = b.diasUteis(C.inicio, F, B);
E.folga = (parseInt(C.dias, 10) || 0) - E.diasUsados;
if (F < D) E.estado = "antecipada";
else if (F === D) E.estado = "no_prazo";
else E.estado = "atrasada";
E.atingida = E.estado === "antecipada" || E.estado === "no_prazo";
return E;
}
var H = G;
E.estado = (H && H > D) ? "vencida" : "em_andamento";
return E;
};
b.ROTULO_SITUACAO = { fora: "Fora da conta", antecipada: "Entregue antes", no_prazo: "Entregue no prazo", atrasada: "Entregue atrasada",
vencida: "Passou do prazo", em_andamento: "Dentro do prazo", sem_prazo: "Sem prazo" };
b.notaDoMes = function (y, z, A, B, C) {
var D = z || { porNo: {}, aguardando: {} }, E = [], F = { total: 0, atingidas: 0, abertas: 0, vencidas: 0, atrasadas: 0, fora: 0 };
c(y).forEach(function (G) {
if (!G || b.mesDe(G.limite) !== A) return;
var H = d(G.obraId) + "|" + d(G.noId);
var I = b.situacaoMeta(G, D.porNo[H] || null, B, C);
if (!D.porNo[H] && D.aguardando[H]) { I.aguardando = true; I.aguardandoDesde = D.aguardando[H].data; }
E.push({ meta: G, sit: I });
if (I.estado === "fora") { F.fora++; return; }
F.total++;
if (I.atingida) F.atingidas++;
else if (I.estado === "em_andamento") F.abertas++;
else if (I.estado === "vencida") F.vencidas++;
else if (I.estado === "atrasada") F.atrasadas++;
});
return { comp: A, total: F.total, atingidas: F.atingidas, abertas: F.abertas, vencidas: F.vencidas, atrasadas: F.atrasadas, fora: F.fora,
notaPct: F.total ? i(100 * F.atingidas / F.total) : null, itens: E };
};
b.ESTADOS_PRESENCA = { presente: "Presente", falta: "Falta", justificada: "Falta justificada" };
var u = { presente: 3, justificada: 2, falta: 1 };
function v(y) { var z = {}; c(y).forEach(function (A) { z[d(A)] = 1; }); return z; }
function w(y, z, A) {
return !!y && e(A, d(y.obraId)) && j(y.data) != null && String(y.data).slice(0, 10) >= z.de && String(y.data).slice(0, 10) <= z.ate;
}
b.presencaPreenchida = function (y) {
return c(y && y.presenca).filter(function (z) { return z && z.colaboradorId != null && e(b.ESTADOS_PRESENCA, z.estado); }).length > 0;
};
b.presencaDoMes = function (y, z, A, B) {
var C = b.periodoDe(z), D = v(A), E = {}, F = {}, G = 0, H = 0;
var I = { comp: z, dias: [], porPessoa: {}, aguardando: 0, diarios: 0 };
if (!C) return I;
c(y).forEach(function (L) {
if (!w(L, C, D) || !b.presencaPreenchida(L)) return;
if (!s(L)) { G++; return; }
var M = String(L.data).slice(0, 10);
H++; E[M] = 1;
c(L.presenca).forEach(function (N) {
if (!N || N.colaboradorId == null || !e(b.ESTADOS_PRESENCA, N.estado)) return;
var O = d(N.colaboradorId), P = (F[O] = F[O] || {})[M];
if (!P || u[N.estado] > u[P]) F[O][M] = N.estado;
});
});
I.dias = Object.keys(E).sort(); I.aguardando = G; I.diarios = H;
var J = {};
c(B).forEach(function (L) { if (L && L.id != null && j(L.admissao) != null) J[d(L.id)] = String(L.admissao).slice(0, 10); });
var K = {};
Object.keys(F).forEach(function (L) { K[L] = 1; });
c(B).forEach(function (L) { if (L && L.id != null) K[d(L.id)] = 1; });
Object.keys(K).forEach(function (L) {
var M = F[L] || {}, N = { dias: {}, presentes: 0, faltas: 0, justificadas: 0, diasQueContam: 0, semRegistro: 0, antesDaAdmissao: 0 };
I.dias.forEach(function (O) {
if (J[L] && O < J[L]) { N.antesDaAdmissao++; return; }
var P = M[O];
if (!P) { N.semRegistro++; return; }
N.dias[O] = P;
if (P === "presente") N.presentes++;
else if (P === "falta") N.faltas++;
else N.justificadas++;
});
N.diasQueContam = N.presentes + N.faltas;
I.porPessoa[L] = N;
});
return I;
};
b.diasSemDiario = function (y, z, A, B, C) {
var D = b.periodoDe(z), E = v(A), F = { lista: [], semAprovado: [] };
var G = j(B) != null ? String(B).slice(0, 10) : null;
if (!D || !G) return F;
var H = {}, I = {}, J = null;
c(y).forEach(function (R) {
if (!R || !e(E, d(R.obraId)) || j(R.data) == null) return;
var S = String(R.data).slice(0, 10);
if (J == null || S < J) J = S;
if (S < D.de || S > D.ate) return;
H[S] = 1;
if (s(R) && b.presencaPreenchida(R)) I[S] = 1;
});
var K = D.de; if (J && J > K) K = J;
var L = j(K), M = j(D.ate), N = m(C), O = 0;
for (var P = L; P != null && P <= M && O < 40; P += l, O++) {
var Q = k(P);
if (Q >= G) break;
if (!n(P, N)) continue;
if (!H[Q]) F.lista.push(Q);
else if (!I[Q]) F.semAprovado.push(Q);
}
return F;
};
function x(y, z) {
var A = "";
c(y).forEach(function (B) { if (B && String(B.id) === String(z)) A = B.nome || ""; });
return A;
}
b.apurar = function (y) {
y = y || {};
var z = y.config || {}, A = y.comp, B = b.periodoDe(A), C = y.hoje, D = y.cal;
var E = { comp: A, periodo: B, linhas: [], totalCent: null, bonusTotalCent: null, pendencias: [], avisos: [], semMeta: false,
nota: null, presenca: null, semDiario: { lista: [], semAprovado: [] }, conclusoes: null, pessoasPendentes: 0 };
if (!B) { E.pendencias.push("mês inválido"); return E; }
var F = c(z.obras), G = b.regras(z);
var H = c(y.colaboradores), I = {};
H.forEach(function (T) { if (T && T.id != null) I[d(T.id)] = T; });
var J = b.conclusoes(c(y.rdos).filter(function (T) { return T && e(v(F), d(T.obraId)); }), y.avancos, y.folhas);
var K = c(z.metas).filter(function (T) { return T && e(v(F), d(T.obraId)); });
var L = b.notaDoMes(K, J, A, C, D);
var M = b.presencaDoMes(y.rdos, A, F, H);
E.nota = L; E.presenca = M; E.conclusoes = J;
E.semDiario = b.diasSemDiario(y.rdos, A, F, C, D);
E.semMeta = L.total === 0;
if (E.semMeta) E.avisos.push("Este mês não tem nenhuma meta com prazo nele: a bonificação de metas fica em R$ 0,00.");
if (M.aguardando) E.avisos.push(M.aguardando + " diário(s) com presença ainda não aprovado(s): não entram na conta.");
var N = Object.keys(J.aguardando).length;
if (N) E.avisos.push(N + " etapa(s) concluída(s) em diário ainda não aprovado: só valem depois da aprovação.");
if (!M.dias.length) E.pendencias.push("nenhum dia do mês com diário aprovado e presença preenchida");
var O = {}, P = 0, Q = 0, R = false, S = false;
c(z.pessoas).forEach(function (T) {
if (!T || T.ativo === false || T.colaboradorId == null) return;
var U = d(T.colaboradorId);
if (O[U]) { E.avisos.push((T.nome || U) + " aparece duas vezes na configuração: só a primeira linha vale."); return; }
O[U] = 1;
var V = I[U] || {}, W = [];
var X = b.bonusFuncao(T, z.tipos);
X.pendencias.forEach(function (ea) { W.push(ea); });
var Y = g(T.metaCheia), Z = M.porPessoa[U] || { presentes: 0, faltas: 0, justificadas: 0, diasQueContam: 0, semRegistro: 0 };
var _ = null, $ = Z.presentes, aa = "";
if (!G.reduzPorFalta) $ = Z.presentes >= 1 ? Z.diasQueContam : 0;
if (L.total === 0) _ = 0;
else {
if (Y == null) W.push("valor cheio da bonificação de metas vazio");
else if (Y < 0) W.push("valor cheio da bonificação de metas negativo");
if (!Z.diasQueContam && Z.justificadas > 0) {
aa = "todos os dias com falta justificada: sem bonificação de metas neste mês";
_ = 0;
} else if (!Z.diasQueContam) W.push("nenhum dia com presença no mês");
if (Y != null && Y >= 0 && Z.diasQueContam)
_ = Math.round(h(Y) * L.atingidas * $ / (L.total * Z.diasQueContam));
}
var ba = g(T.carteira) == null || g(T.carteira) < 0 ? null : h(g(T.carteira));
var ca = (X.funcaoCent == null || _ == null) ? null : X.funcaoCent + _;
var da = (ca == null || ba == null) ? null : ba + ca;
if (da != null) { P += da; R = true; }
if (ca != null) { Q += ca; S = true; }
if (W.length) E.pessoasPendentes++;
E.linhas.push({
colaboradorId: U, nome: d(T.nome) || d(V.nome) || U, funcao: x(z.tipos, T.funcaoTipoId),
carteiraCent: ba, fator: X.fator, funcaoCent: X.funcaoCent, salarioComFuncaoCent: (ba != null && X.funcaoCent != null) ? ba + X.funcaoCent : null,
metaCheiaCent: Y == null ? null : h(Y), metasCent: _, bonusCent: ca, totalCent: da,
metasAtingidas: L.atingidas, metasTotal: L.total,
diasQueContam: Z.diasQueContam, presentes: Z.presentes, faltas: Z.faltas, justificadas: Z.justificadas, semRegistro: Z.semRegistro,
presencaPct: Z.diasQueContam ? i(100 * $ / Z.diasQueContam) : null,
pendencias: W, pendencia: W.join("; "), aviso: aa, rubrica: z.rubrica || b.RUBRICA
});
});
E.totalCent = R ? P : (E.linhas.length ? null : 0);
E.bonusTotalCent = S ? Q : (E.linhas.length ? null : 0);
E.totalFechaCent = E.linhas.reduce(function (T, U) { return T + (U.totalCent || 0); }, 0);
if (E.pessoasPendentes) E.pendencias.push(E.pessoasPendentes + " pessoa(s) com pendência: a parcela delas não é calculada até completar.");
return E;
};
b.linhasRelatorio = function (y) {
return c(y && y.linhas).map(function (z) {
return { colaboradorId: z.colaboradorId, nome: z.nome, funcao: z.funcao, carteiraCent: z.carteiraCent, fator: z.fator, funcaoCent: z.funcaoCent,
metasTexto: z.metasAtingidas + " de " + z.metasTotal, presencaTexto: z.presentes + " de " + z.diasQueContam,
metasCent: z.metasCent, bonusCent: z.bonusCent, totalCent: z.totalCent, rubrica: z.rubrica, pendencia: z.pendencia || "", aviso: z.aviso || "" };
});
};
b.idFechamento = function (y) { return "ppb_" + String(y || ""); };
b.homologar = function (y, z) {
if (y && y.estado === "homologado")
return { ok: false, erro: "Este mês já está homologado" + (y.homologadoPor ? " por " + y.homologadoPor : "") + " (talvez em outro aparelho). Atualize a tela; para alterar, reabra o mês." };
var A = q(y), B = c(z && z.linhas);
A.id = b.idFechamento(z.competencia); A.tipo = "bonificacao"; A.obraId = z.obraId; A.competencia = z.competencia; A.estado = "homologado";
A.linhas = B; A.metas = c(z.metas); A.notaPct = z.notaPct == null ? null : z.notaPct;
A.totalCent = z.totalCent; A.homologadoPor = z.por || ""; A.homologadoEm = z.em || "";
A.historico = c(y && y.historico).concat([{ acao: "homologar", por: z.por || "", em: z.em || "", totalCent: z.totalCent, pessoas: B.length,
notaPct: A.notaPct, linhas: B.map(q), metas: c(z.metas).map(q) }]);
return { ok: true, f: A };
};
b.reabrir = function (y, z, A) {
if (!y || y.estado !== "homologado") return { ok: false, erro: "Só se reabre um mês homologado." };
var B = q(y);
B.estado = "reaberto"; B.reabertoPor = z || ""; B.reabertoEm = A || "";
B.historico = c(y.historico).concat([{ acao: "reabrir", por: z || "", em: A || "", totalCent: y.totalCent, pessoas: c(y.linhas).length }]);
return { ok: true, f: B };
};
b.ehDeBonificacao = function (y) { return !!y && (y.tipo === "bonificacao" || String(y.id || "").indexOf("ppb_") === 0); };
b.MSG_MES_TRAVADO = "Este mês está homologado. Reabra o mês (aba Fechamento, só a gestão) para alterar.";
b.mesHomologado = function (y, z) {
var A = null;
c(y).forEach(function (B) { if (b.ehDeBonificacao(B) && B.estado === "homologado" && B.competencia === z) A = B; });
return A;
};
b.opsDoDiario = function (y, z) {
var A = {}, B = [], C = [];
c(y).forEach(function (D) { if (D && D.id != null) A[String(D.id)] = D; });
c(z).forEach(function (D) {
if (!D || D.noId == null) return;
var E = String(D.noId), F = A[E] || null, G = g(D.pct);
if (D.concluiu) G = 100;
if (G == null || G < 0 || G > 100) { C.push({ noId: E, motivo: "percentual inválido" }); return; }
var H = d(D.menorData || D.data).slice(0, 10), I = d(D.data).slice(0, 10);
if (j(H) == null || j(I) == null) { C.push({ noId: E, motivo: "data do diário inválida" }); return; }
if (F && t(F)) {
if (F.o === "diario" && D.concluiu && F.f !== I) {
if (j(F.i) != null && I < String(F.i).slice(0, 10)) B.push({ alvo: "avanco", id: E, campo: "i", para: H });
B.push({ alvo: "avanco", id: E, campo: "f", para: I });
} else C.push({ noId: E, motivo: "já concluída no cronograma" });
return;
}
var J = F && j(F.i) != null;
if (!J) B.push({ alvo: "avanco", id: E, campo: "i", para: H });
else if (D.concluiu && I < String(F.i).slice(0, 10)) B.push({ alvo: "avanco", id: E, campo: "i", para: H });
var K = F && g(F.p) != null ? g(F.p) : null;
if (D.concluiu) {
B.push({ alvo: "avanco", id: E, campo: "p", para: 100 });
B.push({ alvo: "avanco", id: E, campo: "f", para: I });
} else if (K == null || G > K) {
B.push({ alvo: "avanco", id: E, campo: "p", para: G });
}
});
return { ops: B, pulou: C };
};
b.opsRevisaoDiario = function (y, z, A) {
var B = {}, C = [], D = [];
c(y).forEach(function (E) { if (E && E.id != null) B[String(E.id)] = E; });
c(z && z.etapasDia).forEach(function (E) {
if (!E || E.noId == null || !E.concluiu) return;
var F = String(E.noId), G = B[F];
if (!G || G.o !== "diario" || j(G.f) == null) { D.push({ noId: F, motivo: "a entrada não é do diário" }); return; }
var H = false, I = null;
c(A).forEach(function (J) {
if (!J || J.id === z.id || d(J.obraId) !== d(z.obraId) || !s(J)) return;
c(J.etapasDia).forEach(function (K) {
if (!K || String(K.noId) !== F) return;
if (K.concluiu) H = true;
else { var L = g(K.pct); if (L != null && (I == null || L > I)) I = L; }
});
});
if (H) { D.push({ noId: F, motivo: "outro diário aprovado conclui a etapa" }); return; }
C.push({ alvo: "avanco", id: F, campo: "f", para: null });
C.push({ alvo: "avanco", id: F, campo: "p", para: I == null ? 0 : I });
});
return { ops: C, pulou: D };
};
a.Bonificacao = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
