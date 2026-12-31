/*RA:b187ff4e1cb4c220fc9fb11a7e9815c3:9703151619fa8da8609d7be8d5985c07*/
(function (a) {
"use strict";
var b = "https://app.certamepro.com.br/api/publico/precos";
var c = 3600 * 1000, d = 2000, e = 20;
var f = "orcapro:precospub:";
var g = { baixo: 0.5, alto: 2, metodo: "mediana" };
var h = 0, i = {};
function j(P) { return P == null ? "" : String(P); }
function k(P) { return Object.prototype.toString.call(P) === "[object Array]" ? P : []; }
function l(P) { return (P < 10 ? "0" : "") + P; }
function m(P) { return P.getFullYear() + "-" + l(P.getMonth() + 1) + "-" + l(P.getDate()); }
function n(P) { var Q = /^(\d{4})-(\d{2})-(\d{2})/.exec(j(P)); return Q ? Q[3] + "/" + Q[2] + "/" + Q[1] : j(P); }
function o(P) { return Math.round(P * 100) / 100; }
function p(P) { return typeof P === "number" ? "R$ " + o(P).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
function q(P) { return j(P).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function r(P) {
if (typeof P === "number") return isFinite(P) ? P : NaN;
var Q = j(P).replace(/[^0-9.,\-]/g, ""); if (!Q) return NaN;
if (Q.indexOf(",") >= 0) Q = Q.replace(/\./g, "").replace(",", ".");
var R = parseFloat(Q); return isFinite(R) ? R : NaN;
}
function s(P) {
var Q = j(P).replace(/^\s+|\s+$/g, ""), R = /^(\d{4})-(\d{2})-(\d{2})/.exec(Q), S = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(Q);
return R ? R[1] + "-" + R[2] + "-" + R[3] : (S ? S[3] + "-" + S[2] + "-" + S[1] : "");
}
function t(P, Q) {
var R = /^(\d{4})-(\d{2})-(\d{2})$/.exec(P); if (!R) return "";
var S = +R[1], T = +R[2] - 1 + Q, U = +R[3];
S += Math.floor(T / 12); T = ((T % 12) + 12) % 12;
var V = new Date(S, T + 1, 0).getDate();
return S + "-" + l(T + 1) + "-" + l(Math.min(U, V));
}
function u(P) {
var Q = k(P).filter(function (U) { return typeof U === "number" && isFinite(U); }).slice().sort(function (U, V) { return U - V; });
if (!Q.length) return { n: 0, minimo: null, mediana: null, media: null, maximo: null };
var R = 0; Q.forEach(function (U) { R += U; });
var S = Math.floor(Q.length / 2), T = Q.length % 2 ? Q[S] : (Q[S - 1] + Q[S]) / 2;
return { n: Q.length, minimo: Q[0], mediana: T, media: R / Q.length, maximo: Q[Q.length - 1] };
}
function v(P) {
if (!P || typeof P !== "object") return null;
var Q = r(P.valor_unitario);
if (!(Q > 0)) return null;
var R = j(P.tipo).toLowerCase();
return { descricao: j(P.descricao).replace(/\s+/g, " ").replace(/^ | $/g, ""), unidade: j(P.unidade), quantidade: isFinite(r(P.quantidade)) ? r(P.quantidade) : null,
valor: Q, data: s(P.data), orgao: j(P.orgao), uf: j(P.uf).toUpperCase(), municipio: j(P.municipio), fornecedor: j(P.fornecedor),
tipo: R === "ata" || R === "contrato" ? R : (R || "outro"), link: j(P.link), vigenciaFim: s(P.vigencia_fim || P.vigenciaFim) };
}
function w(P) {
if (!P || typeof P !== "object" || Object.prototype.toString.call(P.itens) !== "[object Array]") return { ok: false, erro: "Resposta fora do contrato combinado (esperava { itens: [...] })." };
var Q = [], R = 0;
P.itens.forEach(function (S) { var T = v(S); if (T) Q.push(T); else R++; });
return { ok: true, itens: Q, invalidos: R, estatisticaServico: P.estatistica && typeof P.estatistica === "object" ? P.estatistica : null };
}
function x(P) {
P = P || {};
var Q = [];
if (P.tipo == null) P = Object.assign({}, P, { tipo: "ata" });
["q", "uf", "desde", "ate", "limite", "tipo"].forEach(function (R) {
var S = P[R]; if (S == null || j(S) === "") return;
Q.push(R + "=" + encodeURIComponent(R === "uf" ? j(S).toUpperCase() : j(S)));
});
return b + (Q.length ? "?" + Q.join("&") : "");
}
function y(P) { try { return (P && P.storage) || a.localStorage || null; } catch (Q) { return null; } }
function z(P, Q, R) {
var S = y(Q); if (!S) return null;
try { var T = JSON.parse(S.getItem(f + "q:" + P) || "null"); return T && R - T.em < c ? T : null; } catch (U) { return null; }
}
function A(P, Q, R, S) {
var T = y(R); if (!T) return;
try {
var U = JSON.parse(T.getItem(f + "ind") || "[]"); if (!k(U).length) U = [];
U = U.filter(function (V) { return V !== P; }); U.push(P);
while (U.length > e) { try { T.removeItem(f + "q:" + U.shift()); } catch (V) {} }
T.setItem(f + "ind", JSON.stringify(U));
T.setItem(f + "q:" + P, JSON.stringify({ em: S, d: Q }));
} catch (V) {}
}
function B(P, Q) {
Q = Q || {};
var R = Q.Promise || a.Promise, S = Q.agora != null ? Q.agora : new Date().getTime(), T = x(P);
if (!j(P && P.q).replace(/\s/g, "")) return R.resolve({ ok: false, erro: "Digite o que pesquisar (ex.: cimento CP II 50 kg)." });
var U = z(T, Q, S);
if (U) { var V = U.d; V.deCache = true; return R.resolve(V); }
if (i[T]) return i[T];
if (!Q.semFreio && h && S - h < d) return R.resolve({ ok: false, erro: "Aguarde alguns segundos entre consultas." });
var W = Q.fetch || (a.fetch ? function (X) { return a.fetch(X); } : null);
if (!W) return R.resolve({ ok: false, indisponivel: true, motivo: "Este navegador não consegue consultar o serviço de preços." });
h = S;
i[T] = R.resolve().then(function () { return W(T); }).then(function (X) {
delete i[T];
if (!X) return { ok: false, indisponivel: true, motivo: "Sem resposta do serviço de preços do CertamePRO." };
if (X.status === 401 || X.status === 403) return { ok: false, indisponivel: true, motivo: "O serviço de preços do CertamePRO não liberou a consulta (HTTP " + X.status + "). O resto do CPLPRO segue funcionando; use as fontes do passo de pesquisa de preços enquanto isso." };
if (X.status === 404) return { ok: false, indisponivel: true, motivo: "O serviço de preços do CertamePRO não respondeu neste endereço (HTTP 404). O resto do CPLPRO segue funcionando; use as fontes do passo de pesquisa de preços enquanto isso." };
if (X.status === 429) return { ok: false, indisponivel: true, motivo: "Muitas consultas seguidas ao serviço de preços. Espere um minuto e consulte de novo; o resto do CPLPRO segue funcionando." };
if (X.status === 422) return { ok: false, erro: "O serviço de preços não aceitou os filtros (UF, datas ou tipo). Confira e tente de novo." };
if (!X.ok) return { ok: false, indisponivel: true, motivo: "O serviço de preços do CertamePRO respondeu com erro (HTTP " + X.status + "). Tente de novo mais tarde." };
return R.resolve(X.json()).then(function (Y) {
var Z = w(Y);
if (!Z.ok) return { ok: false, erro: Z.erro };
var _ = { ok: true, itens: Z.itens, invalidos: Z.invalidos, estatisticaServico: Z.estatisticaServico, url: T, consultadoEm: new Date(S).toISOString(), deCache: false };
A(T, _, Q, S);
return _;
});
}).then(null, function (X) {
delete i[T];
return { ok: false, indisponivel: true, motivo: "Sem conexão com o serviço de preços (" + (X && X.message ? X.message : "falha de rede") + "). Confira a internet (ou se este endereço do aplicativo está liberado no serviço); o resto do CPLPRO segue funcionando e a pesquisa manual continua valendo." };
});
return i[T];
}
function C(P, Q) {
Q = Q || {};
var R = typeof Q.baixo === "number" && Q.baixo >= 0 ? Q.baixo : g.baixo, S = typeof Q.alto === "number" && Q.alto > 0 ? Q.alto : g.alto;
var T = u(k(P).map(function (X) { return X.valor; })), U = T.mediana;
var V = [], W = [];
k(P).forEach(function (X) {
if (U != null && X.valor < R * U) W.push({ item: X, motivo: "valor " + p(X.valor) + " abaixo de " + j(R).replace(".", ",") + " × a mediana (" + p(U) + ") = " + p(R * U) });
else if (U != null && X.valor > S * U) W.push({ item: X, motivo: "valor " + p(X.valor) + " acima de " + j(S).replace(".", ",") + " × a mediana (" + p(U) + ") = " + p(S * U) });
else V.push(X);
});
return { mantidos: V, descartados: W, medianaBase: U, baixo: R, alto: S,
texto: "Descartados os preços fora de " + j(R).replace(".", ",") + "× a " + j(S).replace(".", ",") + "× a mediana de todos os preços coletados (" + p(U) + "), em uma única passada." };
}
function D(P, Q) {
var R = u(k(P).map(function (T) { return T.valor; }));
if (!R.n) return { valor: null, metodo: Q, stats: R };
var S = Q === "media" ? "media" : (Q === "menor" ? "minimo" : "mediana");
return { valor: R[S], metodo: S === "media" ? "média" : (S === "minimo" ? "menor valor" : "mediana"), stats: R };
}
function E(P, Q) {
Q = Q || {};
return k(P).filter(function (R) {
if (Q.tipo && R.tipo !== Q.tipo) return false;
if (Q.uf && R.uf !== j(Q.uf).toUpperCase()) return false;
if (Q.unidade && j(R.unidade).toLowerCase() !== j(Q.unidade).toLowerCase()) return false;
return true;
});
}
function F(P, Q) {
Q = Q || m(new Date());
var R = [];
k(P).forEach(function (S) {
if (S.tipo !== "ata") return;
var T = S.vigenciaFim, U = false;
if (!T) { T = S.data ? t(S.data, 12) : ""; U = true; }
if (!T) return;
if (T < Q) return;
var V = {}; for (var W in S) if (S.hasOwnProperty(W)) V[W] = S[W];
V.vigenteAte = T; V.vigenciaPresumida = U; R.push(V);
});
return R;
}
function G(P, Q, R, S) {
Q = Q || g;
var T = C(P.itens, Q), U = {}, V = 0;
k(S).forEach(function (Y) { U[Y] = 1; });
var W = [];
T.mantidos.forEach(function (Y) {
if (U[L(Y)]) { T.descartados.push({ item: Y, motivo: "desmarcado pelo responsável pela pesquisa (não entra no cálculo)", manual: true }); V++; }
else W.push(Y);
});
T.mantidos = W;
var X = D(T.mantidos, Q.metodo || g.metodo);
return { params: P.params || {}, url: P.url, consultadoEm: P.consultadoEm, itens: P.itens, mantidos: T.mantidos, descartados: T.descartados, desmarcadas: V,
regraTexto: T.texto, regra: { baixo: T.baixo, alto: T.alto, metodo: Q.metodo || g.metodo }, medianaBase: T.medianaBase,
referencia: X, estatisticaServico: P.estatisticaServico || null, invalidos: P.invalidos || 0 };
}
function H(P, Q) {
var R = Q && Q.referencia ? Q.referencia.stats : null;
if (!R || !R.n) return { ok: false, erro: "Sem preços públicos válidos para comparar." };
var S = Number(P);
if (!(S > 0)) return { ok: false, erro: "O item do orçamento não tem preço para comparar." };
var T = R.mediana, U = (S / T - 1) * 100, V = S > R.maximo ? "acima" : (S < R.minimo ? "abaixo" : "dentro");
var W = V === "dentro" ? "Dentro da faixa praticada (" + p(R.minimo) + " a " + p(R.maximo) + "); " + (U >= 0 ? "+" : "") + U.toFixed(1).replace(".", ",") + "% sobre a mediana."
: (V === "acima" ? "ACIMA do maior preço público encontrado (" + p(R.maximo) + "): " + U.toFixed(1).replace(".", ",") + "% sobre a mediana (" + p(T) + ")."
: "ABAIXO do menor preço público encontrado (" + p(R.minimo) + "): " + U.toFixed(1).replace(".", ",") + "% sobre a mediana (" + p(T) + ") — confira se há erro de unidade ou inexequibilidade.");
return { ok: true, situacao: V, alerta: V !== "dentro", desvioPct: U, faixa: [R.minimo, R.maximo], mediana: T, n: R.n, texto: W };
}
function I(P, Q) {
return "<tr><td>" + q(P.descricao) + "</td><td>" + q(P.unidade) + '</td><td class="n">' + p(P.valor) + "</td><td>" + q(n(P.data)) + "</td><td>" + q(P.orgao) + "</td><td>" + q(P.municipio ? P.municipio + "/" + P.uf : P.uf) + "</td><td>" + q(P.fornecedor) + "</td><td>" + q(P.tipo) + "</td><td>" +
(P.link ? '<a href="' + q(P.link) + '">' + q(P.link) + "</a>" : "—") + "</td>" + (Q !== undefined ? "<td>" + q(Q) + "</td>" : "") + "</tr>";
}
function J(P, Q) {
Q = Q || {};
var R = P.referencia.stats, S = j(P.consultadoEm).slice(0, 10), T = j(P.consultadoEm).slice(11, 16);
var U = "<tr><th>Descrição</th><th>Un.</th><th>Valor unit.</th><th>Data</th><th>Órgão</th><th>Local</th><th>Fornecedor</th><th>Tipo</th><th>Fonte (link)</th>";
var V = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pesquisa de preços — ' + q(P.params.q) + "</title><style>" +
"body{font:12px/1.45 Arial,sans-serif;margin:24px;color:#111}h1{font-size:18px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;border-bottom:1px solid #999}table{border-collapse:collapse;width:100%;font-size:11px}th,td{border:1px solid #aaa;padding:3px 5px;text-align:left;vertical-align:top}th{background:#eee}td.n{text-align:right;white-space:nowrap}.k td{font-weight:bold}.aviso{border:1px solid #b45309;padding:6px;margin:8px 0}@media print{a{color:#000;text-decoration:none}}</style></head><body>" +
"<h1>Pesquisa de preços — contratações públicas similares</h1><div>Lei 14.133/2021, art. 23, § 1º, inciso II (contratações similares da Administração Pública). Consulta feita em <b>" + q(n(S)) + (T ? " às " + q(T) : "") + "</b>.</div>" +
(Q.processo ? "<div>Processo: <b>" + q(Q.processo) + "</b></div>" : "") + (Q.objeto ? "<div>Objeto: " + q(Q.objeto) + "</div>" : "") +
"<h2>1. Parâmetros da consulta</h2><table><tr><td>Termo pesquisado</td><td>" + q(P.params.q) + "</td></tr><tr><td>UF</td><td>" + q(P.params.uf || "todas") + "</td></tr><tr><td>Período (data do contrato/ata)</td><td>" + q(P.params.desde ? n(P.params.desde) : "—") + " a " + q(P.params.ate ? n(P.params.ate) : "—") + "</td></tr>" +
"<tr><td>Fonte</td><td>CertamePRO — preços públicos de atas e contratos<br>" + q(P.url) + "</td></tr>" +
"<tr><td>Regra de descarte</td><td>" + q(P.regraTexto) + "</td></tr><tr><td>Método do preço de referência</td><td>" + q(P.referencia.metodo || P.regra.metodo) + "</td></tr></table>" +
"<h2>2. Resultado</h2><table><tr><th>Preços coletados</th><th>Utilizados</th><th>Descartados</th><th>Mínimo</th><th>Mediana</th><th>Média</th><th>Máximo</th><th>Preço de referência (" + q(P.referencia.metodo || "") + ")</th></tr>" +
'<tr class="k"><td>' + P.itens.length + "</td><td>" + P.mantidos.length + "</td><td>" + P.descartados.length + '</td><td class="n">' + p(R.minimo) + '</td><td class="n">' + p(R.mediana) + '</td><td class="n">' + p(R.media) + '</td><td class="n">' + p(R.maximo) + '</td><td class="n">' + p(P.referencia.valor) + "</td></tr></table>" +
(P.invalidos ? "<p>" + P.invalidos + " registro(s) do serviço sem valor unitário utilizável foram ignorados.</p>" : "") +
"<h2>3. Preços utilizados</h2><table>" + U + "</tr>" + P.mantidos.map(function (W) { return I(W); }).join("") + "</table>" +
(P.descartados.length ? "<h2>4. Preços descartados (e por quê)</h2><table>" + U + "<th>Motivo</th></tr>" + P.descartados.map(function (W) { return I(W.item, W.motivo); }).join("") + "</table>" : "") +
'<div class="aviso">Os valores acima são os registrados nas fontes públicas indicadas e podem ter sido atualizados depois da consulta; a conferência dos links faz parte da pesquisa. Este relatório não substitui a análise e a motivação da autoridade competente.</div>' +
"<p>Responsável pela pesquisa: " + q(Q.responsavel || "[PREENCHER]") + " — Cargo/matrícula: " + q(Q.cargo || "[PREENCHER]") + "<br>Data e assinatura: ____________________</p></body></html>";
return V;
}
function K(P, Q) {
var R = new P.Workbook(), S = R.addWorksheet("Mapa de preços"), T = Q.referencia.stats;
S.addRow(["Pesquisa de preços — Lei 14.133/2021, art. 23, § 1º, II"]).font = { bold: true, size: 13 };
S.addRow(["Consulta em", n(j(Q.consultadoEm).slice(0, 10)) + " " + j(Q.consultadoEm).slice(11, 16)]);
S.addRow(["Termo", Q.params.q, "UF", Q.params.uf || "todas"]);
S.addRow(["Fonte", Q.url]);
S.addRow(["Regra de descarte", Q.regraTexto]);
S.addRow([]);
var U = S.addRow(["Situação", "Descrição", "Un.", "Valor unit. (R$)", "Data", "Órgão", "UF", "Município", "Fornecedor", "Tipo", "Fonte (link)", "Motivo do descarte"]); U.font = { bold: true };
function V(Z, _, $) { S.addRow([_, Z.descricao, Z.unidade, Z.valor, Z.data, Z.orgao, Z.uf, Z.municipio, Z.fornecedor, Z.tipo, Z.link, $ || ""]); }
Q.mantidos.forEach(function (Z) { V(Z, "usado"); });
Q.descartados.forEach(function (Z) { V(Z.item, "descartado", Z.motivo); });
var W = S.rowCount, X = W - Q.itens.length + 1;
S.addRow([]);
var Y = X + Q.mantidos.length - 1;
if (Q.mantidos.length) {
S.addRow(["Mínimo", "", "", { formula: "MIN(D" + X + ":D" + Y + ")", result: T.minimo }]);
S.addRow(["Mediana", "", "", { formula: "MEDIAN(D" + X + ":D" + Y + ")", result: T.mediana }]);
S.addRow(["Média", "", "", { formula: "AVERAGE(D" + X + ":D" + Y + ")", result: T.media }]);
S.addRow(["Máximo", "", "", { formula: "MAX(D" + X + ":D" + Y + ")", result: T.maximo }]);
}
S.getColumn(2).width = 48; S.getColumn(4).width = 16; S.getColumn(6).width = 30; S.getColumn(11).width = 50; S.getColumn(12).width = 50;
S.getColumn(4).numFmt = "#,##0.00";
return R;
}
function L(P) { return "pp|" + [j(P.link), j(P.orgao), j(P.data), (typeof P.valor === "number" ? P.valor.toFixed(2) : ""), j(P.unidade).toLowerCase()].join("|"); }
function M(P, Q) {
Q = Q || {};
var R = j(Q.unidade).toLowerCase(), S = typeof Q.fator === "number" && Q.fator > 0 ? Q.fator : 1;
var T = j(P.consultadoEm).slice(0, 10), U = [], V = 0;
k(P.mantidos).forEach(function (W) {
if (R && j(W.unidade).toLowerCase() !== R) { V++; return; }
var X = W.municipio ? W.municipio + "/" + W.uf : W.uf;
U.push({ tipo: "contratacao_similar", valor: W.valor, link: W.link || null, dataConclusao: W.data || null, fatorAtualizacao: S,
fornecedor: [W.orgao, X].filter(Boolean).join(" — ") + "; " + (W.fornecedor || "fornecedor não informado") + " (" + W.tipo + (W.data ? " de " + n(W.data) : "") + "; consulta CertamePRO em " + n(T) + ")",
origem: { sistema: "CertamePRO — preços públicos", chave: L(W), consultadoEm: P.consultadoEm, url: P.url, termo: j(P.params && P.params.q),
regraDescarte: P.regraTexto, metodo: P.regra ? P.regra.metodo : "", orgao: W.orgao, tipoRegistro: W.tipo, dataRegistro: W.data } });
});
return { fontes: U, outraUnidade: V };
}
function N(P, Q) {
Q = Q || {};
var R = P.referencia.stats, S = k(Q.chaves);
return { termo: j(P.params && P.params.q), uf: j(P.params && P.params.uf), desde: j(P.params && P.params.desde), ate: j(P.params && P.params.ate),
consultadoEm: P.consultadoEm, url: P.url, metodo: P.referencia.metodo || (P.regra ? P.regra.metodo : ""), valorReferencia: P.referencia.valor,
regraDescarte: P.regraTexto, coletadas: k(P.itens).length, usadas: k(P.mantidos).length, descartadas: k(P.descartados).length, desmarcadasManual: P.desmarcadas || 0,
minimo: R.minimo, mediana: R.mediana, media: R.media, maximo: R.maximo, unidade: j(Q.unidade), fator: typeof Q.fator === "number" ? Q.fator : 1, fontesChaves: S };
}
function O(P, Q) {
var R = {}, S = k(P).slice(), T = 0, U = 0;
S.forEach(function (V) { if (V && V.origem && V.origem.chave) R[V.origem.chave] = 1; });
k(Q).forEach(function (V) { if (V.origem && R[V.origem.chave]) { U++; return; } R[V.origem.chave] = 1; S.push(V); T++; });
return { fontes: S, adicionadas: T, repetidas: U };
}
a.PrecosPub = { registroPesquisa: N, fontesParaProcesso: M, mesclarFontes: O, chaveFonte: L, ENDPOINT: b, REGRA_PADRAO: g, TTL_MS: c, INTERVALO_MIN_MS: d,
montarUrl: x, lerResposta: w, normalizarItem: v, estatistica: u, consultar: B, aplicarRegra: C,
precoReferencia: D, filtrar: E, atasVigentes: F, montarPesquisa: G, comparar: H,
relatorioHtml: J, construirXlsx: K, addMeses: t, moeda: p, brDeIso: n, isoDe: m,
_reset: function () { h = 0; i = {}; } };
if (typeof module !== "undefined" && module.exports) module.exports = a.PrecosPub;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
