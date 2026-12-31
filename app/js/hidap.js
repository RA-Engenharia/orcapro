/*RA:c6f2719701af2ce37b9431fbe9c1326a:d181498d1c3ed897675eba7e6ea4d748*/
(function (a) {
"use strict";
function b(U, V) {
if (a[U]) return a[U];
if (typeof require === "function") { try { return require(V); } catch (W) {} }
return null;
}
function c(U) { return Array.isArray(U) ? U : []; }
function d(U, V) { var W = Number(U); return U !== null && U !== undefined && U !== "" && isFinite(W) ? W : V; }
function e(U) { return U == null ? "—" : String(Math.round(U * 100) / 100).replace(".", ","); }
function f(U) { return U == null ? "—" : String(Math.round(U * 1000) / 1000).replace(".", ","); }
function g() { return b("HidNormas", "./hidnormas.js"); }
function h() { return b("BimInst", "./biminst.js"); }
function i() { return b("HidGrafo", "./hidgrafo.js"); }
var j = 1000, k = 100;
var l = 60, m = 60;
var n = 60000;
var o = 2 / 3, p = 0.5;
var q = 8, r = 4;
function s(U, V, W, X, Y) {
U.push({ id: "ap-x" + U.length, sistema: "pluvial", gravidade: V, texto: W, elementos: X || [], corrigir: Y || null });
}
function t(U, V, W, X) { return n * U / X * Math.pow(V, o) * Math.pow(W, p); }
function u(U, V, W) { var X = U / j; return t(Math.PI * X * X / q, X / r, V / k, W); }
function v(U, V, W, X) { var Y = U / j, Z = V / j; return t(Z * Y, Z * Y / (Y + 2 * Z), W / k, X); }
function w(U, V, W, X) {
var Y = 0, Z = 5 * U, _;
for (_ = 0; _ < 80; _++) { var $ = (Y + Z) / 2; if (v(U, $, W, X) < V) Y = $; else Z = $; }
return (Y + Z) / 2;
}
var x = 1.838, y = 0.61, z = 9.80665, A = [50, 75, 100, 125, 150, 200];
function B(U, V) {
var W = U / 60000, X = W / (x * Math.PI * Math.pow(V, 1.5)), Y = Math.sqrt(4 * W / (Math.PI * y * Math.sqrt(2 * z * V)));
var Z = Math.max(X, Y) * j, _ = null; A.forEach(function ($) { if (_ == null && $ >= Z) _ = $; });
return { dVertedor_mm: X * j, dOrificio_mm: Y * j, dMin_mm: Z, dn: _, criterio: X >= Y ? "vertedor (Francis)" : "orifício" };
}
function C(U, V, W) { return U / 60000 / (y * (V / j) * Math.sqrt(2 * z * W)) * j; }
function D(U, V, W) {
var X = g().linhas("ap.postos_vizinhos", { localidade: U })[0];
if (X) { W.consulta("ap.postos_vizinhos", { localidade: U }, "posto1", "pluvial — posto de referência"); return [X.posto1, X.posto2].filter(Boolean); }
var Y = /\/([A-Z]{2})$/.exec(U); if (!Y) return [];
var Z = {};
return g().linhas("ap.intensidade.localidade", { periodo_anos: V }).map(function (_) { return _.localidade; }).filter(function (_) { if (Z[_] || !new RegExp("/" + Y[1] + "$").test(_)) return false; Z[_] = 1; return true; });
}
function E(U) { return String(U).replace(".", ","); }
var F = { chave: "ap.condutor_vertical.abaco", titulo: "Condutor vertical — ábaco da Figura 3", norma: "ABNT NBR 10844", edicao: "1989", doc: "ABNT NBR 10844:1989, item 5.6.4 e Figura 3 — digitalizada do ábaco (leitura gráfica, ±2 a 3 %; data/telhado-condutor-nbr10844.json)", tipo: "primaria", exemplarLicenciado: false, obs: "digitalizada de cópia não licenciada; a RA precisa do exemplar próprio antes de emitir" };
function G(U, V, W, X) {
if (!U || V == null || !g().idf) return { ok: false, motivo: "sem equação de chuva (IDF)" };
var Y = W.consulta("ap.periodo_retorno", { situacao: "Duração da precipitação (qualquer instalação predial)" }, "valor", X);
if (!Y.ok) return { ok: false, motivo: Y.motivo, semDuracao: true };
var Z = g().idf(U, V, d(Y.valor, null));
if (!Z.ok) return Z;
var _ = W.consulta("ap.idf", { localidade: Z.localidade }, "K", X);
Z.fonte = _.ok ? _.fonte : Z.fonte; Z.I = Z.valor_mm_h;
Z.passos = ["equação IDF de " + Z.localidade + ": I = K·T^a/(t + b)^c",
"parâmetros: K = " + E(Z.K) + "; a = " + E(Z.a) + "; b = " + E(Z.b) + "; c = " + E(Z.c) + " — fonte " + (Z.fonte && Z.fonte.tipo ? "(" + Z.fonte.tipo + "): " : ": ") + (Z.fonte ? Z.fonte.doc : ""),
"T = " + E(Z.T) + " anos (período de retorno); t = " + E(Z.t) + " min (duração da precipitação, NBR 10844 item 5.1.3)",
"I = " + E(Z.K) + "·" + E(Z.T) + "^" + E(Z.a) + " / (" + E(Z.t) + " + " + E(Z.b) + ")^" + E(Z.c) + " = " + e(Z.I) + " mm/h"];
return Z;
}
function H(U, V, W, X, Y) {
var Z = { valor_mm_h: null, origem: null, periodo_anos: null, localidade: U.cidade || null, fonte: null, passos: [], status: "pendente" };
var _ = d(U.periodoRetorno_anos, null);
if (_ == null && U.situacao) {
var $ = V.consulta("ap.periodo_retorno.situacao", { situacao: U.situacao }, "anos", "pluvial — período de retorno");
if ($.ok) { _ = d($.valor, null); Z.fonteT = $.fonte; Z.passos.push("período de retorno: " + _ + " anos (" + U.situacao + ")"); }
} else if (_ != null) Z.passos.push("período de retorno: " + _ + " anos (informado)");
Z.periodo_anos = _;
if (d(U.intensidade_mm_h, null) != null) {
if (!U.fonteIntensidade) { V.pendencia("entrada.pluvial.fonteIntensidade", "intensidade de " + U.intensidade_mm_h + " mm/h informada SEM a fonte (equação IDF, posto, estudo): não entra no cálculo", "pluvial — intensidade"); return Z; }
Z.valor_mm_h = d(U.intensidade_mm_h, 0); Z.origem = "informada";
Z.fonte = { doc: String(U.fonteIntensidade), tipo: "informada pelo projetista", norma: "informada pelo projetista", edicao: "" };
Z.passos.push("I = " + Z.valor_mm_h + " mm/h — informada pelo projetista (" + U.fonteIntensidade + ")");
X("intensidade pluviométrica", Z.valor_mm_h + " mm/h — informada pelo projetista: " + U.fonteIntensidade, "entrada");
Z.status = "ok"; return Z;
}
if (U.cidade && U.avisoCidade) s(Y.avisos, "aviso", U.avisoCidade, [], { texto: "conferir a cidade da chuva" });
var aa = U.cidade && _ != null ? { c: g().consulta("ap.intensidade.localidade", { localidade: U.cidade, periodo_anos: _ }, "intensidade_mm_h"), ei: G(U.cidade, _, V, "pluvial — intensidade") } : null;
function ba(ka, la) {
if (!U.postoReferencia) return;
var ma = g().consulta("ap.intensidade.localidade", { localidade: U.postoReferencia, periodo_anos: _ }, "intensidade_mm_h");
var na = "o posto de referência " + U.postoReferencia + " guardado para " + U.cidade + " NÃO vale mais: " + la + (ma.ok ? " — valor antigo (posto): " + e(d(ma.valor, 0)) + " mm/h; valor novo adotado: " + e(ka) + " mm/h" : "");
Z.passos.push("⚠ " + na); s(Y.avisos, "aviso", na, []);
}
if (U.postoReferencia && U.cidade && !(aa && (aa.c.ok || aa.ei.ok))) {
if (U.postoConfirmado !== true) { V.pendencia("entrada.pluvial.postoConfirmado", "posto de referência " + U.postoReferencia + " indicado para " + U.cidade + " sem a confirmação do projetista (entrada.pluvial.postoConfirmado = true)", "pluvial — intensidade"); return Z; }
if (_ == null) { V.pendencia("entrada.pluvial.periodoRetorno_anos", "período de retorno não informado", "pluvial — intensidade"); return Z; }
var ca = g().consulta("ap.intensidade.localidade", { localidade: U.postoReferencia, periodo_anos: _ }, "intensidade_mm_h");
if (!ca.ok) { V.pendencia("ap.intensidade.localidade[" + U.postoReferencia + "]", "o posto " + U.postoReferencia + " não tem intensidade para T = " + _ + " anos na Tabela 5", "pluvial — intensidade"); return Z; }
V.consulta("ap.intensidade.localidade", { localidade: U.postoReferencia, periodo_anos: _ }, "intensidade_mm_h", "pluvial — intensidade");
Z.valor_mm_h = d(ca.valor, null); Z.origem = "posto_referencia"; Z.fonte = ca.fonte; Z.posto = U.postoReferencia;
Z.periodoObservado_anos = d(ca.linha.periodo_observado_anos, null);
Z.passos.push("I = " + Z.valor_mm_h + " mm/h do posto " + U.postoReferencia + " (T = " + _ + " anos), escolhido e confirmado pelo projetista para " + U.cidade + " (nota a da Tabela 5)");
if (Z.periodoObservado_anos != null) Z.passos.push("⚠ período de retorno realmente observado no posto: " + Z.periodoObservado_anos + " anos (série curta — nota b da tabela)");
X("posto de referência da intensidade", U.postoReferencia + " para " + U.cidade + " — escolhido e confirmado pelo projetista (nota a da Tabela 5)", "entrada");
Z.status = "ok"; return Z;
}
if (U.cidade) {
if (_ == null) { V.pendencia("entrada.pluvial.periodoRetorno_anos", "período de retorno não informado (nem situacao: pavimentada, cobertura, sem_extravasamento)", "pluvial — intensidade"); return Z; }
var da = aa.c, ea = aa.ei;
if (!da.ok && ea.ok) {
Z.valor_mm_h = ea.I; Z.origem = "idf"; Z.fonte = ea.fonte; Z.idf = { localidade: ea.localidade, K: ea.K, a: ea.a, b: ea.b, c: ea.c, T: ea.T, t: ea.t };
ea.passos.forEach(function (ka) { Z.passos.push(ka); });
X("intensidade pluviométrica", e(ea.I) + " mm/h — equação IDF de " + ea.localidade + " (T = " + E(ea.T) + " anos, t = " + E(ea.t) + " min); fonte " + (ea.fonte ? ea.fonte.doc : ""), "padrao_motor");
ba(ea.I, "a cidade tem equação IDF própria (fonte " + (ea.fonte ? ea.fonte.doc : "") + ")");
Z.status = "ok"; return Z;
}
if (!da.ok && ea.semDuracao) { V.pendencia("ap.periodo_retorno[duração]", "duração da precipitação (NBR 10844 5.1.3) indisponível: " + ea.motivo, "pluvial — intensidade"); return Z; }
if (!da.ok) {
var fa = g().linhas("ap.intensidade.localidade", { localidade: U.cidade }).length > 0;
var ga = fa ? [] : D(U.cidade, _, V);
Z.sugestaoPostos = ga;
V.pendencia("ap.intensidade.localidade[" + U.cidade + "]", fa ? "a Tabela 5 tem " + U.cidade + " mas sem dado para T = " + _ + " anos ('-')" :
"sem equação de chuva para " + U.cidade + " (fora da tabela ap.idf e da Tabela 5 da NBR 10844): informe a intensidade (entrada.pluvial.intensidade_mm_h COM a fonte) ou escolha o posto de clima semelhante (nota a) — sugestão: " + (ga.length ? ga.join(", ") : "nenhum posto da mesma UF") + " — e confirme (entrada.pluvial.postoReferencia + postoConfirmado)", "pluvial — intensidade");
if (ga.length) s(Y.avisos, "aviso", U.cidade + " fora da Tabela 5: postos sugeridos " + ga.join(", ") + " (nota a) — o projetista escolhe e confirma", [], { texto: "escolher o posto de referência", acao: { tipo: "escolherPosto", sistema: "pluvial", cidade: U.cidade, opcoes: ga } });
return Z;
}
V.consulta("ap.intensidade.localidade", { localidade: U.cidade, periodo_anos: _ }, "intensidade_mm_h", "pluvial — intensidade");
Z.valor_mm_h = d(da.valor, null); Z.origem = "localidade"; Z.fonte = da.fonte;
Z.periodoObservado_anos = d(da.linha.periodo_observado_anos, null);
Z.passos.push("I = " + Z.valor_mm_h + " mm/h (" + U.cidade + ", T = " + _ + " anos, duração da tabela)");
if (Z.periodoObservado_anos != null) { Z.passos.push("⚠ período de retorno realmente observado no posto: " + Z.periodoObservado_anos + " anos (série curta — nota da tabela)"); }
ba(Z.valor_mm_h, "a cidade está na Tabela 5 da NBR 10844");
if (ea.ok) {
var ha = ea.I - Z.valor_mm_h;
Z.idfInfo = { localidade: ea.localidade, I: ea.I, diferenca_mm_h: ha };
Z.passos.push("informação (não adotada): a equação IDF local de " + ea.localidade + " (K = " + E(ea.K) + "; a = " + E(ea.a) + "; b = " + E(ea.b) + "; c = " + E(ea.c) + "; T = " + E(ea.T) + " anos, t = " + E(ea.t) + " min; fonte " + (ea.fonte ? ea.fonte.doc : "") + ") daria " + e(ea.I) + " mm/h, " + e(Math.abs(ha)) + " mm/h " + (ha < 0 ? "ABAIXO" : "ACIMA") + " da Tabela 5; vale o valor da norma");
}
Z.status = "ok"; return Z;
}
if (U.intensidadeSimplificada === true) {
var ia = V.linhas("ap.intensidade.simplificada", null, "pluvial — intensidade simplificada"), ja = ia && ia[0];
if (!ja) return Z;
if (W == null || W > d(ja.area_max_m2, 0)) {
V.pendencia("entrada.pluvial.cidade", "a intensidade simplificada só vale até " + ja.area_max_m2 + " m² de projeção (a área é " + e(W) + " m²): informe a cidade ou a intensidade com a fonte", "pluvial — intensidade");
return Z;
}
Z.valor_mm_h = d(ja.intensidade_mm_h, null); Z.origem = "simplificada"; Z.fonte = g().fonte("ap.intensidade.simplificada");
Z.passos.push("I = " + Z.valor_mm_h + " mm/h (construção até " + ja.area_max_m2 + " m² de projeção; área " + e(W) + " m²) — adotada a pedido do projetista");
X("intensidade pluviométrica", "simplificada " + Z.valor_mm_h + " mm/h (área ≤ " + ja.area_max_m2 + " m²), pedida em entrada.pluvial.intensidadeSimplificada", "entrada");
Z.status = "ok"; return Z;
}
V.pendencia("entrada.pluvial.cidade", "intensidade pluviométrica sem dado: informe a cidade (tabela) ou entrada.pluvial.intensidade_mm_h com a fonte", "pluvial — intensidade");
return Z;
}
var I = {
a: { vars: ["a", "b"], f: function (U) { return U.a * U.b; }, txt: "A = a·b" },
b: { vars: ["a", "b", "h"], f: function (U) { return (U.a + U.h * U.k) * U.b; }, txt: "A = (a + h/2)·b" },
c: { vars: ["a", "b"], f: function (U) { return U.a * U.b * U.k; }, txt: "A = a·b/2" },
d: { vars: ["a", "b"], f: function (U) { return U.a * U.b * U.k; }, txt: "A = a·b/2" },
e: { vars: ["a", "b", "c", "d"], f: function (U) { return Math.abs(U.a * U.b - U.c * U.d) * U.k; }, txt: "A = (a·b − c·d)/2 (a·b = a parede maior)" },
f: { vars: ["A1", "A2"], f: function (U) { return Math.sqrt(U.A1 * U.A1 + U.A2 * U.A2) * U.k; }, txt: "A = √(A1² + A2²)/2" },
g: { vars: ["a", "b"], f: function (U) { return U.a * U.b * U.k; }, txt: "A = a·b/2" },
h: { vars: ["a", "b"], f: function (U) { return U.a * U.b * U.k; }, txt: "A = a·b/2" }
};
function J(U, V, W, X) {
var Y = { id: U.id, caso: U.caso || null, destino: U.destino || null, area_m2: null, projecao_m2: null, passos: [], status: "pendente", fonte: null, periodoRetorno_anos: d(U.periodoRetorno_anos, null), rotulo: U.rotulo || null };
if (d(U.area_m2, null) != null && !U.caso) {
Y.area_m2 = d(U.area_m2, 0); Y.projecao_m2 = d(U.projecao_m2, Y.area_m2); Y.status = "ok";
c(U.memoria).forEach(function (ca) { Y.passos.push(ca); });
Y.passos.push("A = " + e(Y.area_m2) + " m² " + (c(U.memoria).length ? "(contribuição adotada)" : "(informada)"));
X("área " + U.id, e(Y.area_m2) + " m² informada pelo projetista (sem o caso da fórmula)", "entrada"); return Y;
}
var Z = I[U.caso];
if (!Z) { V.pendencia("entrada.pluvial.areas[" + U.id + "].caso", "caso de superfície \"" + U.caso + "\" desconhecido (a–h da tabela de área de contribuição)", "pluvial — área " + U.id); return Y; }
var _ = W ? W.filter(function (ca) { return String(ca.caso || "").indexOf("(" + U.caso + ")") === 0; })[0] : null;
if (!_) { if (W) V.pendencia("ap.area_contribuicao[" + U.caso + "]", "o caso (" + U.caso + ") não está na tabela de área de contribuição", "pluvial — área " + U.id); return Y; }
var $ = {}, aa = Z.vars.filter(function (ca) { $[ca] = d(U[ca], null); return $[ca] == null || $[ca] < 0; });
if (aa.length) { V.pendencia("entrada.pluvial.areas[" + U.id + "]." + aa.join(","), "medidas que faltam para " + Z.txt, "pluvial — área " + U.id); return Y; }
$.k = 1;
if (U.caso !== "a") {
var ba = V.consulta("ap.chuva_inclinada", { parametro: "angulo_chuva_com_vento" }, "tg_theta", "pluvial — área " + U.id);
if (!ba.ok || !(d(ba.valor, 0) > 0)) { V.pendencia("ap.chuva_inclinada", "inclinação da chuva com vento (NBR 10844 5.1.5, Figura 1) indisponível: a área do caso (" + U.caso + ") fica pendente", "pluvial — área " + U.id); return Y; }
$.k = 1 / d(ba.valor, 1);
}
Y.area_m2 = Z.f($); Y.fonte = g().fonte("ap.area_contribuicao"); Y.status = "ok";
if (U.caso === "a" || U.caso === "b") Y.projecao_m2 = $.a * $.b;
if (U.caso !== "a") Y.passos.push("vento (NBR 10844 5.1.5, Figura 1): chuva inclinada de arc tg " + e(1 / $.k) + " (1 na horizontal para " + e(1 / $.k) + " na vertical) — fator " + e($.k) + " das paredes e da inclinação");
Y.passos.push(_.caso + ": " + Z.txt + " = " + e(Y.area_m2) + " m² (" + Z.vars.map(function (ca) { return ca + " = " + e($[ca]); }).join("; ") + ")");
if (Z.nota) X("área de contribuição, caso (" + U.caso + ")", Z.nota);
return Y;
}
function K(U, V, W) {
U = U || {}; V = V || g().contexto();
var X = U.pluvial || {}, Y = U.modelo || {}, Z = Y.estado || {}, _ = U.opcoes || {};
W = W || h().rede(Z, Y.avaliarFam);
var $ = c(W && W.trechos).some(function (sa) { return sa.sistema === "pluvial"; });
var aa = { status: "ok", intensidade: null, areas: [], calhas: [], trechos: [], aproveitamento: null, verificacoes: [], avisos: [], premissas: [], ops: [], opsDesfazer: [] };
if (!$ && !U.pluvial) { aa.status = "vazio"; return aa; }
function ba(sa, ta, ua) { if (!aa.premissas.some(function (va) { return va.item === sa; })) aa.premissas.push({ item: sa, valor: ta, origem: ua || "padrao_motor" }); }
function ca(sa, ta, ua, va, wa, xa, ya, za, Aa, Ba) {
var Ca = xa === null || ua == null || va == null ? null : (Ba ? (ua > 0 ? va / ua : null) : (va > 0 ? ua / va : null));
var Da = { id: "ap-v" + aa.verificacoes.length, sistema: "pluvial", alvo: sa, nome: ta, valor: ua, limite: va, unidade: wa, eta: Ca, ok: xa,
status: Aa || (xa === null ? "pendente" : (xa ? "ok" : "reprovado")), passos: ya || [], fonte: za || null };
aa.verificacoes.push(Da); return Da;
}
var da = {}; c(_.travados).forEach(function (sa) { da[sa] = 1; });
var ea = c(X.areas).length ? V.linhas("ap.area_contribuicao", null, "pluvial — área de contribuição") : null;
aa.areas = c(X.areas).map(function (sa) { return J(sa, V, ea, ba); });
var fa = aa.areas.reduce(function (sa, ta) { return ta.projecao_m2 == null || sa == null ? null : sa + ta.projecao_m2; }, aa.areas.length ? 0 : null);
aa.intensidade = H(X, V, fa, ba, aa);
var ga = aa.intensidade.valor_mm_h;
var ha = {};
function ia(sa) {
if (ha.hasOwnProperty(sa)) return ha[sa];
var ta = X.cidade, ua = ta ? g().consulta("ap.intensidade.localidade", { localidade: ta, periodo_anos: sa }, "intensidade_mm_h") : { ok: false };
if (ua.ok) { V.consulta("ap.intensidade.localidade", { localidade: ta, periodo_anos: sa }, "intensidade_mm_h", "pluvial — intensidade T = " + sa + " anos"); ha[sa] = { v: d(ua.valor, null), obs: d(ua.linha && ua.linha.periodo_observado_anos, null), local: ta }; }
else {
var va = X.cidade ? G(X.cidade, sa, V, "pluvial — intensidade T = " + sa + " anos") : { ok: false };
if (va.ok) ha[sa] = { v: va.I, obs: null, local: va.localidade, idf: va };
else if (X.postoReferencia && X.postoConfirmado === true && X.cidade) {
var wa = g().consulta("ap.intensidade.localidade", { localidade: X.postoReferencia, periodo_anos: sa }, "intensidade_mm_h");
if (wa.ok) { V.consulta("ap.intensidade.localidade", { localidade: X.postoReferencia, periodo_anos: sa }, "intensidade_mm_h", "pluvial — intensidade T = " + sa + " anos (posto confirmado)"); ha[sa] = { v: d(wa.valor, null), obs: d(wa.linha && wa.linha.periodo_observado_anos, null), local: X.postoReferencia }; }
else ha[sa] = null;
} else ha[sa] = null;
}
return ha[sa];
}
c(X.areas).forEach(function (sa) {
if (d(sa.declividade_pct, null) == null) return;
var ta = V.consulta("ap.laje.declividade_minima", null, "valor", "pluvial — laje " + sa.id);
if (ta.ok) { var ua = d(sa.declividade_pct, 0) >= d(ta.valor, 0); ca(sa.id, "declividade da laje", d(sa.declividade_pct, 0), d(ta.valor, 0), "%", ua, [e(d(sa.declividade_pct, 0)) + "% " + (ua ? "≥" : "<") + " " + e(d(ta.valor, 0)) + "%"], ta.fonte, null, true);
if (!ua) s(aa.avisos, "erro", "laje " + sa.id + " com declividade " + e(d(sa.declividade_pct, 0)) + "% (mínima " + e(d(ta.valor, 0)) + "%)", [sa.id], { texto: "dar caimento de pelo menos " + e(d(ta.valor, 0)) + "% até os ralos" }); }
});
aa.areas.forEach(function (sa) {
if (sa.area_m2 == null || ga == null) { sa.vazao_l_min = null; if (sa.status === "ok") sa.status = "pendente"; sa.passos.push("pendente: " + (ga == null ? "intensidade pluviométrica" : "área")); return; }
var ta = ga;
if (sa.periodoRetorno_anos != null) {
var ua = ia(sa.periodoRetorno_anos);
if (ua && ua.v != null) { ta = ua.v; sa.passos.push("T = " + sa.periodoRetorno_anos + " anos: I = " + e(ta) + " mm/h (" + ua.local + (ua.idf ? ", equação IDF: K = " + E(ua.idf.K) + ", a = " + E(ua.idf.a) + ", b = " + E(ua.idf.b) + ", c = " + E(ua.idf.c) + "; t = " + E(ua.idf.t) + " min" : ", Tabela 5 da NBR 10844") + (ua.obs != null ? "; valor entre parênteses: período de retorno real de " + ua.obs + " anos" : "") + ")"); }
else { sa.vazao_l_min = null; if (sa.status === "ok") sa.status = "pendente"; sa.passos.push("pendente: intensidade para T = " + sa.periodoRetorno_anos + " anos"); return; }
}
sa.intensidade_mm_h = ta;
sa.vazao_l_min = ta * sa.area_m2 / l;
sa.passos.push("Q = I·A/60 = " + e(ta) + " × " + e(sa.area_m2) + " / 60 = " + e(sa.vazao_l_min) + " L/min");
});
var ja = c(X.calhas).map(function (sa) { return sa.id; }), ka = {};
c(W && W.trechos).forEach(function (sa) { if (sa.sistema === "pluvial") ka[sa.id] = 1; });
aa.areasOrfas = [];
aa.areas.forEach(function (sa) {
var ta = sa.destino || {}, ua = null;
if (ta.calha != null) { if (ja.indexOf(ta.calha) < 0) ua = "a calha \"" + ta.calha + "\" não existe" + (ja.length ? " (calhas: " + ja.join(", ") + ")" : " (nenhuma calha informada)"); }
else if (ta.condutor != null) { if (!ka[ta.condutor]) ua = "o condutor \"" + ta.condutor + "\" não existe no modelo de pluvial"; }
else ua = "sem destino (calha ou condutor)";
if (!ua) return;
sa.orfa = true; sa.status = "reprovado"; aa.areasOrfas.push(sa.id);
ca(sa.id, "área de contribuição ligada a calha/condutor", sa.vazao_l_min, null, "L/min", false, ["área " + sa.id + ": " + ua + (sa.vazao_l_min != null ? " — " + e(sa.vazao_l_min) + " L/min sem caminho" : "")], null);
s(aa.avisos, "erro", "área " + sa.id + " sem calha/destino: " + ua, [sa.id],
{ texto: "escolher a calha da área " + sa.id + (ja.length ? " (" + ja.join(", ") + ")" : "") + " ou o condutor que a recebe", acao: { tipo: "destino", sistema: "pluvial", area: sa.id, calhas: ja } });
});
var la = {};
var ma = {}, na = {};
function oa(sa, ta, ua) { if (!sa) return; if (ua) na[sa] = 1; else ma[sa] = (ma[sa] || 0) + ta; }
var pa = null;
function qa(sa, ta) { var ua = V.consulta("ap.manning.n", { material: sa }, "n", ta); return ua.ok ? { n: d(ua.valor, null), fonte: ua.fonte } : null; }
c(X.calhas).forEach(function (sa) {
var ta = { id: sa.id, secao: sa.secao || "semicircular", declividade_pct: d(sa.declividade_pct, null), passos: [], saidas: [], status: "pendente" };
aa.calhas.push(ta);
var ua = aa.areas.filter(function ($a) { return $a.destino && $a.destino.calha === sa.id; });
var va = !ua.length || ua.some(function ($a) { return $a.vazao_l_min == null; });
ta.vazao_l_min = va ? null : ua.reduce(function ($a, ab) { return $a + ab.vazao_l_min; }, 0);
if (!ua.length) { s(aa.avisos, "aviso", "calha " + sa.id + " sem área de contribuição ligada", [sa.id], { texto: "ligar as áreas à calha (areas[].destino.calha)" }); }
var wa = c(sa.saidas); if (!wa.length) { V.pendencia("entrada.pluvial.calhas[" + sa.id + "].saidas", "calha sem saída (condutor) informada", "pluvial — calha " + sa.id); return; }
var xa = wa.map(function ($a) { return d($a.areaInfluencia_m2, null); }), ya = xa.reduce(function ($a, ab) { return ab == null || $a == null ? null : $a + ab; }, 0);
var za = wa.length > 1 && ya != null && ya > 0;
if (wa.length > 1) ba("vazão nas saídas da calha " + sa.id, za ? "pela área de influência de cada saída" : "sem a área de influência de cada saída (saidas[].areaInfluencia_m2): cada saída verificada para a vazão TOTAL da calha (lado seguro)");
var Aa = null, Ba = d(sa.lamina_mm, null);
if (Ba == null && (sa.secao || "semicircular") === "semicircular" && d(sa.diametro_mm, null) != null) Ba = d(sa.diametro_mm, 0) / 2;
wa.forEach(function ($a, ab) {
var bb = ta.vazao_l_min == null ? null : (za ? ta.vazao_l_min * xa[ab] / ya : ta.vazao_l_min), cb = 1, db = [];
if ($a.curva && d($a.distanciaCurva_m, null) != null) {
var eb = V.linhas("ap.calha.coef_saida", { curva: $a.curva }, "pluvial — calha " + sa.id);
var fb = eb ? eb.filter(function (hb) { return d(hb.dist_max_m, 0) >= d($a.distanciaCurva_m, 0); }).sort(function (hb, ib) { return hb.dist_max_m - ib.dist_max_m; })[0] : null;
if (eb && !eb.length) V.pendencia("ap.calha.coef_saida[" + $a.curva + "]", "tipo de curva \"" + $a.curva + "\" fora da tabela (canto_reto, canto_arredondado)", "pluvial — calha " + sa.id);
if (fb) { cb = d(fb.coef, 1); db.push("curva " + $a.curva + " a " + e($a.distanciaCurva_m) + " m da saída: coeficiente " + e(cb)); }
}
var gb = { condutor: $a.condutor || null, vazao_l_min: bb, coef: cb, vazaoProjeto_l_min: bb == null ? null : bb * cb, passos: db };
ta.saidas.push(gb);
if (gb.vazaoProjeto_l_min != null && (Aa == null || gb.vazaoProjeto_l_min > Aa)) Aa = gb.vazaoProjeto_l_min;
if ($a.condutor && !ka[$a.condutor]) {
ca(sa.id, "saída da calha ligada a condutor", bb, null, "L/min", false, ["a saída aponta o condutor \"" + $a.condutor + "\", que não existe no modelo de pluvial"], null);
s(aa.avisos, "erro", "calha " + sa.id + ": saída para o condutor " + $a.condutor + ", que não existe no modelo", [sa.id], { texto: "escolher o condutor da saída da calha " + sa.id });
} else { oa($a.condutor, bb, bb == null); if ($a.condutor && Ba != null) la[$a.condutor] = Math.max(la[$a.condutor] || 0, Ba); }
});
ta.vazaoProjeto_l_min = Aa;
if (ta.vazao_l_min != null) ta.passos.push("Q da calha = Σ áreas = " + e(ta.vazao_l_min) + " L/min; Q de projeto (maior saída × coeficiente) = " + e(Aa) + " L/min");
var Ca = V.consulta("ap.calha.declividade_minima", null, "valor", "pluvial — calha " + sa.id);
if (ta.declividade_pct == null) V.pendencia("entrada.pluvial.calhas[" + sa.id + "].declividade_pct", "declividade da calha não informada", "pluvial — calha " + sa.id);
else if (Ca.ok) ca(sa.id, "declividade da calha", ta.declividade_pct, d(Ca.valor, 0), "%", ta.declividade_pct >= d(Ca.valor, 0), [e(ta.declividade_pct) + "% ≥ " + e(d(Ca.valor, 0)) + "%"], Ca.fonte, null, true);
var Da = null, Ea = null, Fa = null, Ga = sa.material || "pvc";
if (ta.declividade_pct != null && ta.declividade_pct > 0) {
if (ta.secao === "semicircular" && d(sa.diametro_mm, null) != null) {
var Ha = qa(Ga, "pluvial — calha " + sa.id);
var Ia = g().linhas("ap.calha.semicircular", { di_mm: d(sa.diametro_mm, 0) }).filter(function ($a) { return d($a.declividade_pct, Infinity) <= ta.declividade_pct; }).sort(function ($a, ab) { return ab.declividade_pct - $a.declividade_pct; });
var Ja = g().consulta("ap.manning.n", { material: "pvc" }, "n");
if (Ia.length && Ha && Ja.ok && Ha.n === d(Ja.valor, null)) {
V.consulta("ap.calha.semicircular", { di_mm: d(sa.diametro_mm, 0), declividade_pct: Ia[0].declividade_pct }, "vazao_l_min", "pluvial — calha " + sa.id);
Da = d(Ia[0].vazao_l_min, null); Ea = "tabela (D " + sa.diametro_mm + " mm, i " + e(Ia[0].declividade_pct) + "% — a coluna não acima da declividade da calha)"; Fa = g().fonte("ap.calha.semicircular");
} else if (Ha) {
Da = u(d(sa.diametro_mm, 0), ta.declividade_pct, Ha.n); Ea = "Manning, semicircular, n = " + Ha.n; Fa = Ha.fonte;
}
} else if (ta.secao === "retangular" && d(sa.base_mm, null) != null && d(sa.lamina_mm, null) != null) {
var Ka = qa(Ga, "pluvial — calha " + sa.id), La = d(sa.lamina_mm, 0);
if (d(sa.altura_mm, null) != null && La > d(sa.altura_mm, 0)) { ca(sa.id, "lâmina d'água ≤ altura da calha", La, d(sa.altura_mm, 0), "mm", false, ["lâmina " + La + " mm > altura " + sa.altura_mm + " mm"], null); s(aa.avisos, "erro", "calha " + sa.id + ": lâmina d'água maior que a altura da calha", [sa.id], { texto: "corrigir lamina_mm ou altura_mm" }); }
if (Ka) { Da = v(d(sa.base_mm, 0), La, ta.declividade_pct, Ka.n); Ea = "Manning, retangular, base " + sa.base_mm + " mm e lâmina d'água " + La + " mm, n = " + Ka.n; Fa = Ka.fonte; }
} else if (ta.secao === "retangular") V.pendencia("entrada.pluvial.calhas[" + sa.id + "].lamina_mm", "calha retangular sem a LÂMINA d'água de projeto (lamina_mm; altura_mm é a da calha) — a fonte não traz borda livre", "pluvial — calha " + sa.id);
else V.pendencia("entrada.pluvial.calhas[" + sa.id + "].secao", "seção da calha incompleta (semicircular: diametro_mm; retangular: base_mm e lamina_mm)", "pluvial — calha " + sa.id);
}
ta.capacidade_l_min = Da; ta.metodoCapacidade = Ea;
if (Da != null && Aa != null) {
var Ma = Aa <= Da;
ca(sa.id, "capacidade da calha", Aa, Da, "L/min", Ma, ["Q projeto " + e(Aa) + " L/min " + (Ma ? "≤" : ">") + " capacidade " + e(Da) + " L/min (" + Ea + ")"], Fa);
if (!Ma) s(aa.avisos, "erro", "calha " + sa.id + ": " + e(Aa) + " L/min acima da capacidade " + e(Da) + " L/min", [sa.id], { texto: "aumentar a seção ou a declividade da calha, ou mais saídas" });
} else ca(sa.id, "capacidade da calha", Aa, Da, "L/min", null, ["pendente: " + (Aa == null ? "vazão" : "capacidade da seção")], Fa);
var Na = d(sa.altura_mm, null), Oa = d(sa.lamina_mm, null), Pa = d(sa.base_mm, null);
if (ta.secao === "retangular" && Aa != null && Na != null && Oa != null && Pa != null && ta.declividade_pct > 0 && Ka) {
var Qa = w(Pa, Aa, ta.declividade_pct, Ka.n);
ta.laminaCalculada_mm = Qa; ta.alturaUtil_mm = Na; ta.laminaMax_mm = Oa;
ca(sa.id, "lâmina d'água na calha ≤ 2/3 da altura útil (com borda livre)", Qa, Oa, "mm", Qa <= Oa, ["lâmina normal (Manning, n = " + Ka.n + ", i = " + e(ta.declividade_pct) + "%, base " + Pa + " mm) para " + e(Aa) + " L/min: " + e(Qa) + " mm " + (Qa <= Oa ? "≤" : ">") + " " + e(Oa) + " mm (2/3 de " + Na + " mm); borda livre " + e(Na - Qa) + " mm"], Fa, null, true);
var Ra = B(Aa, Oa / j);
ta.bocal = Ra; ta.bocal.H_mm = Oa;
var Sa = null; wa.forEach(function ($a) { var ab = c(W && W.trechos).filter(function (bb) { return bb.id === $a.condutor; })[0]; if (ab && ab.dn != null && (Sa == null || ab.dn < Sa)) Sa = ab.dn; });
ta.bocal.dnSaida = Sa;
var Ta = ["vertedor circular (Francis): Q = 1,838·π·D·H^1,5 com H = " + e(Oa) + " mm → D ≥ " + e(Ra.dVertedor_mm) + " mm; orifício: Q = 0,61·(π·D²/4)·√(2·g·H) → D ≥ " + e(Ra.dOrificio_mm) + " mm; vale o maior (" + Ra.criterio + "): " + e(Ra.dMin_mm) + " mm → bocal DN " + Ra.dn];
if (Sa != null) {
var Ua = Sa >= Ra.dn;
ca(sa.id, "bocal (funil) de saída da calha — DN do condutor ≥ DN do bocal", Sa, Ra.dn, "mm", Ua, Ta.concat(["condutor de saída DN " + Sa + (Ua ? " ≥ " : " < ") + "bocal DN " + Ra.dn]), Fa, null, true);
if (!Ua) s(aa.avisos, "erro", "calha " + sa.id + ": bocal exige DN " + Ra.dn + " e o condutor de saída é DN " + Sa, [sa.id], { texto: "aumentar o condutor de saída da calha " + sa.id + " para DN " + Ra.dn });
} else ca(sa.id, "bocal (funil) de saída da calha", null, Ra.dn, "mm", null, Ta.concat(["pendente: condutor de saída sem DN no modelo"]), Fa);
var Va = sa.ladrao || null;
if (Va && d(Va.soleira_mm, null) != null && d(Va.altura_mm, null) != null && d(Va.nivelMax_mm, null) != null) {
var Wa = (d(Va.nivelMax_mm, 0) - (d(Va.soleira_mm, 0) + d(Va.altura_mm, 0) / 2)) / j;
if (Wa > 0) {
var Xa = C(ta.vazao_l_min, d(Va.altura_mm, 0), Wa), Ya = Math.max(d(Va.larguraMin_mm, 100), Math.ceil(Xa / 50) * 50);
var Za = y * (Ya / j) * (d(Va.altura_mm, 0) / j) * Math.sqrt(2 * z * Wa) * 60000;
ta.ladrao = { soleira_mm: d(Va.soleira_mm, 0), altura_mm: d(Va.altura_mm, 0), largura_mm: Ya, larguraMin_mm: Xa, nivelMax_mm: d(Va.nivelMax_mm, 0), carga_mm: Wa * j, capacidade_l_min: Za, topoImperm_mm: d(Va.topoImperm_mm, null) };
ca(sa.id, "ladrão (extravasor) da platibanda — capacidade com o bocal obstruído", ta.vazao_l_min, Za, "L/min", Za >= ta.vazao_l_min, ["orifício retangular Q = Cd·W·h·√(2·g·H), Cd = 0,61: h = " + Va.altura_mm + " mm, soleira a " + Va.soleira_mm + " mm do fundo, nível máximo " + Va.nivelMax_mm + " mm (abaixo do topo da impermeabilização" + (Va.topoImperm_mm != null ? ", " + Va.topoImperm_mm + " mm" : "") + "), carga sobre o centro " + e(Wa * j) + " mm; vazão total da calha " + e(ta.vazao_l_min) + " L/min → W ≥ " + e(Xa) + " mm; adotado W = " + Ya + " mm (capacidade " + e(Za) + " L/min)"], Fa);
}
}
}
var _a = aa.verificacoes.filter(function ($a) { return $a.alvo === sa.id; }).map(function ($a) { return $a.status; });
ta.status = _a.indexOf("reprovado") >= 0 ? "reprovado" : (_a.indexOf("pendente") >= 0 ? "pendente" : "ok");
});
aa.areas.forEach(function (sa) { if (sa.destino && sa.destino.condutor) oa(sa.destino.condutor, sa.vazao_l_min, sa.vazao_l_min == null); });
if ($) N(U, V, W, aa, ma, na, da, ca, ba, qa, la);
if (X.aproveitamento) aa.aproveitamento = S(X, V, aa, ca, ba);
var ra = aa.verificacoes.map(function (sa) { return sa.status; }).concat([aa.intensidade.status]).concat(aa.areas.map(function (sa) { return sa.status; })).concat(aa.trechos.map(function (sa) { return sa.status; }))
.concat(aa.calhas.map(function (sa) { return sa.status; })).concat(aa.aproveitamento ? [aa.aproveitamento.status] : []);
aa.status = ra.indexOf("reprovado") >= 0 ? "reprovado" : (ra.indexOf("pendente") >= 0 ? "pendente" : "ok");
if (aa.avisos.some(function (sa) { return sa.gravidade === "erro"; }) && aa.status === "ok") aa.status = "reprovado";
return aa;
}
var L = { pvc_serie_r: ["amanco-wavin-esgoto-serie-reforcada.json", "tigre-esgoto-serie-reforcada.json"], pvc_esgoto: ["amanco-wavin-esgoto-serie-normal.json", "tigre-esgoto-serie-normal.json"] };
function M(U, V) {
var W = g().consulta("materiais.diametro_interno", { material: U, dn: V }, "di_mm");
if (W.ok) return { di: d(W.valor, null), fonte: W.fonte };
var X = b("HidCatalogo", "./hidcatalogo.js"); if (!X || typeof X.itens !== "function") return null;
var Y = L[U] || [];
for (var Z = 0; Z < Y.length; Z++) {
var _ = X.itens({ tipo: "tubo", fonteJson: Y[Z], dn: V }).filter(function (ea) { var fa = ea.dim || {}; return d(ea.de_mm, d(fa.D, null)) != null && d(ea.espessura_mm, d(fa.e, null)) != null; })[0];
if (_) { var $ = _.dim || {}, aa = d(_.de_mm, d($.D, null)), ba = d(_.espessura_mm, d($.e, null)), ca = X.fonte(_);
var da = _.dados && _.dados.fonteEspessura && /não rotula/.test(String(_.dados.fonteEspessura)) ? String(_.dados.fonteEspessura) : null;
return { di: aa - 2 * ba, de: aa, e: ba, ressalva: da, fonte: ca ? { doc: ca.texto, pagina: ca.pagina, url: ca.url, tipo: "secundaria", norma: "catálogo do fabricante", tabela: "DE − 2e", obs: da || undefined } : null }; }
}
return null;
}
function N(U, V, W, X, Y, Z, _, $, aa, ba, ca) {
var da = h(), ea = i(), fa = (U.modelo || {}).estado || {};
var ga = ea.montar(W, fa, ["pluvial"]);
if (!ga.ordemA.length) return;
var ha = {};
ga.ordemA.forEach(function (Fa) {
var Ga = ga.arestas[Fa], Ha = Ga.a, Ia = Ga.b;
if (Ga.vertical && ga.nos[Ga.a].y < ga.nos[Ga.b].y) { Ha = Ga.b; Ia = Ga.a; }
ha[Fa] = { de: Ha, para: Ia };
});
var ia = {}, ja = {};
function ka(Fa) {
var Ga = ga.partes[Fa]; if (!Ga || !Ga.length) return null;
var Ha = []; Ga.forEach(function (Ka) { Ha.push(ha[Ka].de, ha[Ka].para); });
var Ia = function (Ka) { return Ga.some(function (La) { return ha[La].para === Ka; }); };
var Ja = Ha.filter(function (Ka) { return !Ia(Ka); });
return Ja.length ? Ja[0] : null;
}
Object.keys(Y).concat(Object.keys(Z)).forEach(function (Fa) {
var Ga = ka(Fa);
if (Ga == null) { s(X.avisos, "erro", "o condutor " + Fa + " (saída de calha/área) não existe no modelo de pluvial", [Fa], { texto: "conferir o id do trecho em pluvial.calhas[].saidas[].condutor / areas[].destino.condutor" }); V.pendencia("entrada.pluvial.condutor[" + Fa + "]", "condutor inexistente no modelo", "pluvial"); return; }
if (Z[Fa]) ja[Ga] = 1;
if (Y[Fa] != null) ia[Ga] = (ia[Ga] || 0) + Y[Fa];
});
var la = {}, ma = {};
ga.ordemN.forEach(function (Fa) { la[Fa] = []; ma[Fa] = []; });
ga.ordemA.forEach(function (Fa) { ma[ha[Fa].de].push(Fa); la[ha[Fa].para].push(Fa); });
var na = {}, oa = [], pa = [];
ga.ordemN.forEach(function (Fa) { na[Fa] = la[Fa].length; if (!na[Fa]) oa.push(Fa); });
while (oa.length) { var qa = oa.shift(); pa.push(qa); ma[qa].forEach(function (Fa) { var Ga = ha[Fa].para; if (--na[Ga] === 0) oa.push(Ga); }); }
if (pa.length < ga.ordemN.length) s(X.avisos, "erro", "a rede de pluvial tem um ciclo (o escoamento volta ao mesmo ponto): os trechos do ciclo não foram calculados", [], { texto: "conferir o sentido dos trechos horizontais (p1 → p2 desce)" });
var ra = {}, sa = {}, ta = {}, ua = {};
var va = V.consulta("ap.condutor_vertical.di_minimo_mm", null, "valor", "pluvial — condutor vertical");
function wa(Fa, Ga) { var Ha = M(Fa, Ga); return Ha ? Ha.di : null; }
var xa = V.consulta("ap.condutor_horizontal.declividade_minima", null, "valor", "pluvial — condutor horizontal");
var ya = null, za = false;
function Aa() { if (!za) { za = true; ya = V.linhas("ap.condutor_vertical.capacidade", null, "pluvial — condutor vertical"); } return ya; }
var Ba = b("BimCobertura", "./bimcobertura.js"), Ca = !!(Ba && Ba.dnPeloAbaco);
var Da = false;
aa("condutor vertical", (Ca ? "pelo ÁBACO da NBR 10844 (Figura 3, 5.6.4): digitalizado do desenho (leitura gráfica, ±2–3 %), com a lâmina H da calha (lâmina de projeto: metade do diâmetro/altura, ou lamina_mm informada) e o comprimento L do condutor" : "tabela DN × vazão de Botelho & Ribeiro Jr. (fonte SECUNDÁRIA, não é a da norma) ADOTADA como método de dimensionamento (decisão do responsável técnico, 29/10/2026), na ausência do ábaco") + "; vale também o diâmetro interno mínimo de 70 mm (NBR 10844, 5.6.3)", "decisao");
function Ea() {
if (Da || !Ca) return; Da = true;
X.premissas.forEach(function (Fa) { if (Fa.item === "condutor vertical") Fa.valor = Fa.valor.replace("; vale também", "; em parte dos trechos a tabela DN × vazão de Botelho & Ribeiro Jr. (fonte SECUNDÁRIA, não é a da norma) foi usada como FALLBACK porque faltou H ou L ou o ponto caiu fora do desenho (o passo do trecho diz qual valeu); vale também"); });
}
pa.forEach(function (Fa) {
var Ga = (ia[Fa] || 0), Ha = !!ja[Fa], Ia = 0;
la[Fa].forEach(function (Ka) { Ga += ra[Ka] || 0; Ha = Ha || !!sa[Ka]; Ia = Math.max(Ia, ta[Ka] || 0); });
var Ja = ma[Fa];
if (Ja.length > 1) s(X.avisos, "aviso", "nó de pluvial com " + Ja.length + " saídas: a vazão foi dividida em partes iguais", Ja.map(function (Ka) { return ga.arestas[Ka].trecho; }), { texto: "um condutor por saída (sem derivação a jusante)" });
Ja.forEach(function (Ka) {
var La = ga.arestas[Ka], Ma = ha[Ka], Na = Ga / (Ja.length || 1), Oa = { e: La, de: Ma.de, para: Ma.para, q: Ha ? null : Na, passos: [], pend: [], dnMin: Ia };
ua[Ka] = Oa; ra[Ka] = Na; sa[Ka] = Ha;
var Pa = !!_[La.trecho], Qa = La.material, Ra = ((da.MATERIAIS[Qa] || {}).dns || []).slice().sort(function (jb, kb) { return jb - kb; });
Oa.classe = La.vertical ? "condutor_vertical" : "condutor_horizontal"; Oa.travado = Pa;
if (Ha) { Oa.dn = La.dn; Oa.pend.push("vazão a montante"); Oa.passos.push("pendente: vazão a montante (intensidade, área ou calha)"); ta[Ka] = Math.max(Ia, La.dn); return; }
if (!(Na > 0)) { Oa.q = null; Oa.dn = La.dn; Oa.pend.push("sem área de contribuição ligada"); Oa.passos.push("pendente: nenhuma área, calha ou trecho chega a este condutor"); ta[Ka] = Math.max(Ia, La.dn); return; }
Oa.passos.push("Q = " + e(Na) + " L/min (" + f(Na / m) + " L/s), acumulada de montante");
var Sa = null, Ta = (U.pluvial || {}).saidaCalha;
if (La.vertical) {
var Ua = ca && ca[La.trecho] != null ? ca[La.trecho] : null, Va = d(La.comprimento, null), Wa = null;
if (Ca && Ua != null && Va != null && Va > 0) {
Wa = Ba.dnPeloAbaco(Na, Ua, Va, { saida: (Ta === "funil" ? "funil" : "aresta_viva"), dnsMat: Ra, diMin: va.ok ? d(va.valor, null) : null });
if (!Wa) { Ea(); Oa.passos.push("ábaco da NBR 10844 (Fig. 3) sem ponto para Q = " + e(Na) + " L/min, H = " + e(Ua) + " mm, L = " + e(Va) + " m (fora do desenho): fallback para a tabela de Botelho & Ribeiro Jr. (secundária)"); }
} else if (Ca) { Ea(); Oa.passos.push("sem a lâmina H da calha que alimenta o condutor (ou sem o comprimento): o ábaco da Fig. 3 não se aplica — tabela de Botelho & Ribeiro Jr. (secundária)"); }
if (Wa) {
Sa = Wa.dn; Oa.metodoVertical = "abaco"; if (V.usouFonte) V.usouFonte(F);
Oa.passos.push("ábaco da NBR 10844, Figura 3 (" + (Wa.painel === "funil" ? "b) calha com funil de saída" : "a) calha com saída em aresta viva") + ", digitalizado do desenho, ±2–3 %): Q = " + e(Na) + " L/min, H = " + e(Ua) + " mm, L = " + e(Va) + " m → DN " + Wa.dn + " (Di " + e(Wa.di) + " mm) leva " + e(Wa.Q) + " L/min");
if (va.ok) Oa.diMin = d(va.valor, 0);
} else if (!Aa()) { Oa.pend.push("ap.condutor_vertical.capacidade"); }
else {
Ea();
var Xa = Aa().filter(function (jb) { return d(jb.vazao_ls, -1) >= Na / m; }).sort(function (jb, kb) { return jb.dn - kb.dn; })[0];
if (!Xa) { Oa.pend.push("vazão acima da tabela de condutor vertical"); V.pendencia("pluvial.trecho[" + La.trecho + "]", "vazão " + f(Na / m) + " L/s acima da tabela de condutor vertical", "trecho " + La.trecho); }
else { Sa = d(Xa.dn, null); Oa.passos.push("tabela de Botelho & Ribeiro Jr. (método adotado na ausência do ábaco da NBR 10844): DN " + Xa.dn + " leva " + e(Xa.vazao_ls) + " L/s ≥ " + f(Na / m) + " L/s"); }
if (va.ok && Sa != null) {
var Ya = d(va.valor, 0), Za = Ra.filter(function (jb) { var kb = wa(Qa, jb); return kb != null ? kb >= Ya : jb >= Ya; })[0];
if (Za != null && Za > Sa) { Sa = Za; Oa.passos.push("diâmetro interno mínimo " + Ya + " mm (NBR 10844 5.6.3): DN " + Sa); }
Oa.diMin = Ya;
}
}
} else {
var _a = Math.sqrt(Math.pow(La.pb.x - La.pa.x, 2) + Math.pow(La.pb.z - La.pa.z, 2)), $a = _a > 0 ? (La.pa.y - La.pb.y) / _a * k : null;
Oa.declividade_pct = $a;
if (xa.ok) {
Oa.declividadeMin_pct = d(xa.valor, null);
var ab = $a != null && $a >= Oa.declividadeMin_pct - 1e-9;
$(La.trecho, "declividade do condutor horizontal", $a, Oa.declividadeMin_pct, "%", ab, [e($a) + "% " + (ab ? "≥" : "<") + " " + e(Oa.declividadeMin_pct) + "%"], xa.fonte, null, true);
if (!ab) s(X.avisos, "erro", "condutor " + La.trecho + " com declividade " + e($a) + "% (mínima " + e(Oa.declividadeMin_pct) + "%)", [La.trecho], { texto: "rebaixar a ponta de jusante em " + e((Oa.declividadeMin_pct - ($a || 0)) / k * _a) + " m" });
}
var bb = ba(Qa, "trecho " + La.trecho);
if (!bb) Oa.pend.push("ap.manning.n");
else {
var cb = g().linhas("ap.condutor_horizontal.capacidade", { n: bb.n });
if (!cb.length) { Oa.pend.push("tabela de condutor horizontal para n = " + bb.n); V.pendencia("ap.condutor_horizontal.capacidade[n=" + bb.n + "]", "sem a coluna de n = " + bb.n + " na tabela de condutores horizontais", "trecho " + La.trecho); }
else {
var db = cb.map(function (jb) { return d(jb.declividade_pct, null); }).filter(function (jb, kb, lb) { return jb != null && lb.indexOf(jb) === kb && $a != null && jb <= $a + 1e-9; }).sort(function (jb, kb) { return kb - jb; });
if (!db.length) { Oa.pend.push("declividade abaixo da menor coluna da tabela"); Oa.passos.push("declividade " + e($a) + "% abaixo da menor coluna da tabela: capacidade não verificada"); }
else {
V.consulta("ap.condutor_horizontal.capacidade", { n: bb.n, declividade_pct: db[0] }, "vazao_l_min", "trecho " + La.trecho);
var eb = cb.filter(function (jb) { return d(jb.declividade_pct, null) === db[0] && d(jb.vazao_l_min, -1) >= Na; }).sort(function (jb, kb) { return jb.dn - kb.dn; })[0];
Oa.colunaDecl_pct = db[0];
if (!eb) { Oa.pend.push("vazão acima da tabela de condutor horizontal"); V.pendencia("pluvial.trecho[" + La.trecho + "]", "vazão " + e(Na) + " L/min acima da tabela (n " + bb.n + ", i " + db[0] + "%)", "trecho " + La.trecho); }
else { Sa = d(eb.dn, null); Oa.passos.push("tabela (n " + bb.n + ", coluna i = " + e(db[0]) + "% ≤ " + e($a) + "%): DN " + eb.dn + " leva " + e(eb.vazao_l_min) + " L/min ≥ " + e(Na) + " L/min"); }
}
}
}
}
if (Sa != null) {
var fb = Math.max(Sa, Ia);
if (fb > Sa) Oa.passos.push("DN nunca diminui a jusante: " + fb + " (montante)");
var gb = Ra.filter(function (jb) { return jb >= fb; })[0];
if (gb == null && !La.vertical && Qa !== "pvc_esgoto_enterrado") {
var hb = ((da.MATERIAIS.pvc_esgoto_enterrado || {}).dns || []).slice().sort(function (jb, kb) { return jb - kb; }), ib = hb.filter(function (jb) { return jb >= fb; })[0];
if (ib != null) { gb = ib; Oa.matTroca = "pvc_esgoto_enterrado"; Oa.passos.push("DN " + fb + " acima do maior DN de " + Qa + ": coletor em PVC ocre enterrado (NBR 7362), DN " + ib); }
}
if (gb == null) { Oa.pend.push("DN " + fb + " acima do maior DN de " + Qa); V.pendencia("pluvial.trecho[" + La.trecho + "]", "DN " + fb + " acima do maior DN comercial de " + Qa, "trecho " + La.trecho); }
else Oa.dnReq = gb;
}
if (La.vertical) {
Oa.dn = La.dn; Oa.conferencia = true;
ta[Ka] = Math.max(Ia, La.dn, Oa.dnReq || 0);
} else {
Oa.dn = Pa ? La.dn : (Oa.dnReq != null ? Oa.dnReq : La.dn);
ta[Ka] = Math.max(Ia, Oa.dn || 0);
}
});
});
ga.ordemA.forEach(function (Fa) {
var Ga = ua[Fa]; if (!Ga) return;
var Ha = Ga.e, Ia = { id: Ha.trecho, aresta: Fa, parte: Ha.parte, de: Ga.de, para: Ga.para, classe: Ga.classe, material: Ha.material, dnModelo: Ha.dn, dn: Ga.dn, dnReq: Ga.dnReq || null, travado: Ga.travado,
comprimento_m: Ha.comprimento, vazao_l_min: Ga.q, vazao_ls: Ga.q == null ? null : Ga.q / m, declividade_pct: Ga.declividade_pct == null ? null : Ga.declividade_pct,
declividadeMin_pct: Ga.declividadeMin_pct == null ? null : Ga.declividadeMin_pct, colunaDecl_pct: Ga.colunaDecl_pct == null ? null : Ga.colunaDecl_pct, status: Ga.pend.length ? "pendente" : "ok", passos: Ga.passos, pendencias: Ga.pend };
if (Ga.conferencia && Ga.dnReq != null) {
var Ja = Ha.dn >= Ga.dnReq;
$(Ha.trecho, Ga.metodoVertical === "abaco" ? "DN do condutor vertical (ábaco da NBR 10844, Figura 3 — digitalizado, ±2–3 %)" : "DN do condutor vertical (tabela de Botelho & Ribeiro Jr., fonte secundária — fallback do ábaco da NBR 10844)", Ha.dn, Ga.dnReq, "mm", Ja, ["DN do modelo " + Ha.dn + (Ja ? " ≥ " : " < ") + (Ga.metodoVertical === "abaco" ? "DN do ábaco " : "DN de conferência ") + Ga.dnReq], Ga.metodoVertical === "abaco" ? F : g().fonte("ap.condutor_vertical.capacidade"), null, true);
if (!Ja) { Ia.status = "reprovado"; s(X.avisos, "erro", "condutor vertical " + Ha.trecho + " DN " + Ha.dn + " menor que o DN de conferência " + Ga.dnReq, [Ha.trecho], { texto: "aumentar o condutor " + Ha.trecho + " para DN " + Ga.dnReq, ops: Ga.travado ? [] : [{ op: "instAlterar", id: Ha.trecho, dn: Ga.dnReq }] }); }
if (Ga.diMin != null) {
var Ka = M(Ha.material, Ha.dn), La = Ka ? Ka.di : null;
if (La == null) { V.pendencia("materiais.diametro_interno[" + Ha.material + "]", "diâmetro interno de " + Ha.material + " DN " + Ha.dn + ": sem tabela e o catálogo não traz a espessura da parede (DE − 2e) — o Di mínimo de " + Ga.diMin + " mm (NBR 10844 5.6.3) não foi verificado", "trecho " + Ha.trecho);
$(Ha.trecho, "diâmetro interno mínimo do condutor vertical", null, Ga.diMin, "mm", null, ["pendente: Di de " + Ha.material + " DN " + Ha.dn + " sem tabela"], va.fonte); }
else $(Ha.trecho, "diâmetro interno mínimo do condutor vertical", La, Ga.diMin, "mm", La >= Ga.diMin, ["Di " + e(La) + " mm " + (La >= Ga.diMin ? "≥" : "<") + " " + Ga.diMin + " mm (Di: " + (Ka.fonte ? Ka.fonte.doc + ", DE " + e(Ka.de) + " − 2 × " + e(Ka.e) + " mm" : "tabela") + ")" + (Ka.ressalva ? " — ressalva da fonte: " + Ka.ressalva : "")], va.fonte, null, true);
}
}
if (!Ga.pend.length && Ga.dnReq != null) {
var Ma = Ga.dn >= Ga.dnReq;
$(Ha.trecho, "DN do " + (Ga.classe === "condutor_vertical" ? "condutor vertical" : "condutor horizontal"), Ga.dn, Ga.dnReq, "mm", Ma, ["DN " + Ga.dn + (Ma ? " ≥ " : " < ") + "DN exigido " + Ga.dnReq], g().fonte(Ga.classe === "condutor_vertical" ? "ap.condutor_vertical.capacidade" : "ap.condutor_horizontal.capacidade"), null, true);
if (!Ma) { Ia.status = "reprovado"; s(X.avisos, "erro", "condutor " + Ha.trecho + " travado em DN " + Ga.dn + " (exigido DN " + Ga.dnReq + ")", [Ha.trecho], { texto: "destravar o trecho para o cálculo aumentar o DN" }); }
}
if (X.verificacoes.some(function (Na) { return Na.alvo === Ha.trecho && Na.status === "reprovado"; })) Ia.status = "reprovado";
X.trechos.push(Ia);
});
Q(ga, ha, ua, V, X, $, d(U && U.pluvial && U.pluvial.desvioMax, null));
Object.keys(ga.partes).forEach(function (Fa) {
var Ga = ga.partes[Fa].map(function (La) { return ua[La]; }).filter(Boolean);
if (!Ga.length || Ga.some(function (La) { return La.pend.length || La.dnReq == null; }) || Ga[0].travado) return;
var Ha = Math.max.apply(null, Ga.map(function (La) { return La.dn; })), Ia = Ga[0].e.dn;
if (Ha < Ia && X.areasOrfas.length) return;
var Ja = Ga.some(function (La) { return La.matTroca; }) ? "pvc_esgoto_enterrado" : null;
if (Ja && Ga[0].e.material !== Ja) { var Ka = { op: "instAlterar", id: Fa, dn: Ha, material: Ja }; X.ops.push(Ka); X.opsDesfazer.push({ op: "instAlterar", id: Fa, dn: Ia, material: Ga[0].e.material }); return; }
if (Ha !== Ia) { X.ops.push({ op: "instAlterar", id: Fa, dn: Ha }); X.opsDesfazer.push({ op: "instAlterar", id: Fa, dn: Ia }); }
});
}
var O = { caixa_areia: 1, caixa_inspecao: 1, caixa_passagem: 1, peca_inspecao: 1 };
var P = "hid-caixa-areia";
function Q(U, V, W, X, Y, Z, _) {
var $ = i(), aa = X.consulta("ap.inspecao.distancia_max_m", null, "valor", "pluvial — inspeção");
var ba = 1, ca = 1e-6;
var da = {}, ea = function (pa) { return !U.arestas[pa].vertical; };
var fa = _ != null && _ > 0 ? _ : 1.0;
function ga(pa) {
var qa = V[pa] && V[pa].para; if (qa == null || !U.nos[qa]) return false;
if (!(d(U.arestas[pa].comprimento, Infinity) <= fa)) return false;
var ra = U.nos[qa].arestas.filter(function (sa) { return sa !== pa && V[sa] && V[sa].de === qa; });
return ra.length > 0 && ra.every(function (sa) { return !ea(sa); });
}
function ha(pa) { return d(U.arestas[pa].comprimento, Infinity) <= fa; }
function ia(pa) { var qa = V[pa] && V[pa].de; return qa != null && U.nos[qa] && U.nos[qa].arestas.length === 1; }
function ja(pa, qa, ra) {
var sa = ra.every(function (va) { return V[va] && V[va].de === pa; });
var ta = ra.every(function (va) { return V[va] && V[va].para === pa && ha(va) && ia(va); });
var ua = qa.every(function (va) { return V[va] && (V[va].para === pa ? (sa && ha(va)) : (V[va].de === pa && ta && ga(va))); });
return ua && (sa || ta);
}
var ka = false, la = false, ma = Math.min.apply(null, U.ordemN.map(function (pa) { return U.nos[pa].y; }));
U.ordemN.forEach(function (pa) {
var qa = U.nos[pa].arestas, ra = qa.filter(ea), sa = qa.filter(function (Da) { return !ea(Da); });
if (!ra.length) return;
var ta = null;
if (sa.length && sa.every(function (Da) { return V[Da] && V[Da].para === pa; }) && ra.length === 1 && V[ra[0]] && V[ra[0]].de === pa && ha(ra[0])) {
var ua = U.nos[V[ra[0]].para];
if (ua && ua.peca && O[ua.peca.peca]) {
if (!la) { la = true; Y.premissas.push({ item: "inspeção no pé do condutor embutido (NBR 10844 5.7.5)", valor: "o pé sai da parede por um horizontal de até " + fa + " m direto a uma caixa de areia/inspeção do lado de fora, encostada na parede: a caixa é a inspeção do pé", origem: "pluvial" }); }
return;
}
}
if (sa.length && ja(pa, ra, sa)) {
if (ra.length >= 2) ta = "conexão de condutores (5.7.3)";
else if (!ka) { ka = true; Y.premissas.push({ item: "inspeção na ligação vertical → horizontal (NBR 10844 5.7.5)", valor: "exigida no PÉ do condutor vertical; dispensada na boca (horizontal de até " + fa + " m que entra no condutor) e no desvio de até " + fa + " m logo sob o bocal da calha — leitura do motor, o texto da norma não está na biblioteca: confirmar com o RT", origem: "padrao_motor" }); }
}
else if (sa.length) ta = "ligação condutor vertical → horizontal (5.7.5)";
else if (ra.length >= 3) ta = "conexão de condutores (5.7.3)";
else if (ra.length === 2) {
var va = U.arestas[ra[0]], wa = U.arestas[ra[1]], xa = $.desvio($.dirSaindo(va, pa), $.dirSaindo(wa, pa));
var ya = W[ra[0]] ? W[ra[0]].declividade_pct : null, za = W[ra[1]] ? W[ra[1]].declividade_pct : null;
if (xa > ba) ta = "mudança de direção (5.7.3)";
else if (ya != null && za != null && Math.abs(ya - za) > ca) ta = "mudança de declividade (5.7.3)";
}
if (!ta) return;
da[pa] = 1;
var Aa = qa.map(function (Da) { return U.arestas[Da].trecho; }), Ba = U.nos[pa], Ca = "nó " + Aa.join("/");
if (Ba.peca && O[Ba.peca.peca]) { Z(Ca, "inspeção ou caixa de areia", 1, 1, "un", true, [ta + ": " + Ba.peca.peca + " " + (Ba.peca.id || "") + " no nó"], aa.ok ? aa.fonte : null); return; }
Z(Ca, "inspeção ou caixa de areia", 0, 1, "un", false, [ta + ": nenhuma inspeção/caixa de areia modelada no nó (" + e(Ba.x) + "; " + e(Ba.y) + "; " + e(Ba.z) + ")"], aa.ok ? aa.fonte : null);
s(Y.avisos, "erro", "falta inspeção ou caixa de areia em " + ta + " — trechos " + Aa.join(", "), Aa,
{ texto: "inserir inspeção (aparente) ou caixa de areia (enterrada) no nó" + (Ba.peca ? " — " + Ba.peca.peca + " não é dispositivo de inspeção" : ""),
ops: (Ba.peca || Ba.y > ma + 0.6) ? undefined : [{ op: "peca", id: "apci-" + Aa.join("-"), peca: "caixa_inspecao", sistema: "pluvial", x: Ba.x, y: Ba.y + 0.1, z: Ba.z, prof: 0.6, tipoCaixa: "alvenaria", tampa: "concreto" }],
acao: { tipo: "inserirFamilia", sistema: "pluvial", famId: P, ponto: { x: Ba.x, y: Ba.y, z: Ba.z }, trechos: Aa } });
});
if (!aa.ok) return;
var na = d(aa.valor, null), oa = {};
U.ordemA.filter(ea).forEach(function (pa) {
if (oa[pa]) return;
var qa = [], ra = [pa]; oa[pa] = 1;
while (ra.length) {
var sa = ra.shift(); qa.push(sa); var ta = U.arestas[sa];
[ta.a, ta.b].forEach(function (wa) { if (da[wa]) return; U.nos[wa].arestas.filter(ea).forEach(function (xa) { if (!oa[xa]) { oa[xa] = 1; ra.push(xa); } }); });
}
var ua = qa.reduce(function (wa, xa) { return wa + U.arestas[xa].comprimento; }, 0), va = [];
qa.forEach(function (wa) { if (va.indexOf(U.arestas[wa].trecho) < 0) va.push(U.arestas[wa].trecho); });
if (ua > na) {
Z(va.join("/"), "inspeção a cada " + na + " m em trecho reto", ua, na, "m", false, ["trecho reto de " + e(ua) + " m sem inspeção (máximo " + na + " m)"], aa.fonte);
s(Y.avisos, "erro", "trecho reto de pluvial com " + e(ua) + " m sem inspeção/caixa de areia (máximo " + na + " m)", va,
{ texto: "inserir inspeção ou caixa de areia a cada " + na + " m", acao: { tipo: "inserirFamilia", sistema: "pluvial", famId: P, trechos: va, cada_m: na } });
}
});
}
function R(U, V) { if (Array.isArray(U)) return U.map(function (Z) { return d(Z, null); }); var W = d(U, null); if (W == null) return null; var X = []; for (var Y = 0; Y < V; Y++) X.push(W); return X; }
function S(U, V, W, X, Y) {
var Z = U.aproveitamento || {}, _ = { passos: [], metodos: [], status: "pendente" };
s(W.avisos, "aviso", "aproveitamento de água de chuva: os métodos e coeficientes foram lidos em fontes que citam a NBR 15527:2007 (a vigente é a 2019) — conferir na norma antes de assinar", [], { texto: "consultar a NBR 15527:2019 (convênio Confea)" });
Y("edição da NBR 15527 nos métodos do reservatório", "fontes citam a edição 2007; a vigente é 2019 (a conferir)");
var $ = d(Z.area_m2, null);
if ($ == null) {
var aa = W.areas.filter(function (Ma) { return Ma.projecao_m2 != null; });
if (aa.length) { $ = aa.reduce(function (Ma, Na) { return Ma + Na.projecao_m2; }, 0); Y("área de captação do aproveitamento", e($) + " m² = soma das projeções horizontais das áreas de cobertura (casos a e b)"); }
}
if ($ == null) { V.pendencia("entrada.pluvial.aproveitamento.area_m2", "área de captação não informada", "aproveitamento"); return _; }
_.area_m2 = $;
var ba = V.consulta("ch.descarte.mm", null, "valor", "aproveitamento — descarte");
if (ba.ok) { _.descarte_L = d(ba.valor, 0) * $; _.passos.push("descarte do escoamento inicial = " + ba.valor + " mm × " + e($) + " m² = " + e(_.descarte_L) + " L por chuva"); }
var ca = Array.isArray(Z.precipitacaoMensal_mm) ? Z.precipitacaoMensal_mm.map(function (Ma) { return d(Ma, null); }) : null;
if (!ca || !ca.length || ca.some(function (Ma) { return Ma == null; }) || !Z.fontePrecipitacao) {
V.pendencia("entrada.pluvial.aproveitamento.precipitacaoMensal_mm", "série de precipitação mensal (mm) com a FONTE (posto, INMET/ANA) não informada", "aproveitamento");
_.passos.push("pendente: precipitação mensal com fonte"); return _;
}
_.fontePrecipitacao = Z.fontePrecipitacao;
var da = g().consulta("ch.metodo.coef", { metodo: "australiano", parametro: "C" }, "valor"), ea = d(Z.coeficienteEscoamento, null);
if (ea != null) Y("coeficiente de escoamento (aproveitamento)", ea + " — informado pelo projetista" + (Z.fonteCoeficiente ? " (" + Z.fonteCoeficiente + ")" : ""), "entrada");
else if (da.ok) { ea = d(da.valor, null); V.consulta("ch.metodo.coef", { metodo: "australiano", parametro: "C" }, "valor", "aproveitamento — coeficiente de escoamento"); Y("coeficiente de escoamento (aproveitamento)", ea + " — valor geral citado na descrição dos métodos (cobertura em geral); informe o da cobertura em entrada.pluvial.aproveitamento.coeficienteEscoamento"); }
else { V.pendencia("entrada.pluvial.aproveitamento.coeficienteEscoamento", "coeficiente de escoamento sem dado", "aproveitamento"); return _; }
var fa = ca.reduce(function (Ma, Na) { return Ma + Na; }, 0), ga = ca.length / 12;
var ha = fa / ga;
var ia = ea * ha * $; _.precipitacaoAnual_mm = ha; _.volumeAproveitavelAnual_L = ia;
_.passos.push("P média anual = " + e(ha) + " mm (" + ca.length + " meses, fonte: " + Z.fontePrecipitacao + ")");
_.passos.push("V aproveitável anual = C·P·A = " + e(ea) + " × " + e(ha) + " × " + e($) + " = " + e(ia) + " L (mm·m² = L)");
if (d(Z.eficiencia, null) != null) { _.volumeAproveitavelEta_L = ia * d(Z.eficiencia, 0); _.passos.push("× eficiência η = " + Z.eficiencia + " (informada) = " + e(_.volumeAproveitavelEta_L) + " L (equação atribuída à edição 2019)"); }
s(W.avisos, "info", "série de precipitação com " + ca.length + " meses: a fonte recomenda séries longas (de preferência diárias; ver o critério do método de Rippl na tabela) para Rippl e simulação", [], null);
var ja = R(Z.demandaMensal_L, ca.length);
function ka(Ma, Na) { var Oa = V.consulta("ch.metodo.coef", { metodo: Ma, parametro: Na }, "valor", "aproveitamento — " + Ma); return Oa.ok ? d(Oa.valor, null) : null; }
function la(Ma, Na, Oa, Pa) { _.metodos.push({ metodo: Ma, volume_L: Na, passos: Oa, status: Pa || (Na == null ? "pendente" : "ok") }); }
var ma = ka("ingles", "k"); la("prático inglês", ma == null ? null : ma * ha * $, ma == null ? ["pendente: coeficiente"] : ["V = " + ma + " · P · A = " + e(ma * ha * $) + " L"]);
var na = ka("azevedo_neto", "k"), oa = d(Z.mesesSecos, null);
if (oa == null) { V.pendencia("entrada.pluvial.aproveitamento.mesesSecos", "número de meses de pouca chuva (método Azevedo Neto) não informado", "aproveitamento"); la("Azevedo Neto", null, ["pendente: meses secos"]); }
else la("Azevedo Neto", na == null ? null : na * ha * $ * oa, na == null ? ["pendente: coeficiente"] : ["V = " + na + " · P · A · T = " + na + " × " + e(ha) + " × " + e($) + " × " + oa + " = " + e(na * ha * $ * oa) + " L"]);
if (!ja || ja.some(function (Ma) { return Ma == null; })) {
V.pendencia("entrada.pluvial.aproveitamento.demandaMensal_L", "demanda mensal de água não potável não informada (métodos alemão, Rippl, simulação, australiano)", "aproveitamento");
["prático alemão", "Rippl", "simulação", "prático australiano"].forEach(function (Ma) { la(Ma, null, ["pendente: demanda mensal"]); });
_.status = "pendente"; return _;
}
var pa = ja.reduce(function (Ma, Na) { return Ma + Na; }, 0) / ga;
var qa = ka("alemao", "k"); la("prático alemão", qa == null ? null : qa * Math.min(ia, pa), qa == null ? ["pendente: coeficiente"] : ["V = " + qa + " · min(V aproveitável " + e(ia) + "; demanda " + e(pa) + ") = " + e(qa * Math.min(ia, pa)) + " L"]);
var ra = 12;
var sa = ca, ta = ja;
if (ca.length !== ra) {
if (ca.length % ra) { sa = null; }
else { sa = []; ta = []; for (var ua = 0; ua < ra; ua++) { var va = 0, wa = 0; for (var xa = 0; xa < ga; xa++) { va += ca[xa * ra + ua]; wa += ja[xa * ra + ua]; } sa.push(va / ga); ta.push(wa / ga); }
Y("Rippl com série de vários anos", "aplicado aos 12 meses médios da série (" + ga + " anos)"); }
}
var ya = null, za = [], Aa = null;
if (!sa) { za.push("pendente: série de " + ca.length + " meses não é de anos completos"); }
else {
var Ba = sa.reduce(function (Ma, Na) { return Ma + ea * Na * $; }, 0), Ca = ta.reduce(function (Ma, Na) { return Ma + Na; }, 0);
za.push("Σ D(t) = " + e(Ca) + " L; Σ Q(t) = Σ C·P(t)·A = " + e(Ba) + " L");
if (!(Ca < Ba)) {
Aa = "nao_aplicavel";
za.push("Σ D(t) ≥ Σ Q(t): a chuva atende " + e(Ba / Ca * k) + "% da demanda — o método de Rippl não se aplica (condição Σ D(t) < Σ Q(t) da fonte)");
s(W.avisos, "aviso", "aproveitamento: a chuva aproveitável (" + e(Ba) + " L/ano) não cobre a demanda (" + e(Ca) + " L/ano) — Rippl não se aplica", [],
{ texto: "reduzir a demanda atendida pela água de chuva (ex.: só descargas ou rega) ou informar volumeAdotado_L para a simulação" });
} else {
ya = 0; sa.forEach(function (Ma, Na) { var Oa = ta[Na] - ea * Ma * $; if (Oa > 0) ya += Oa; });
za.push("Σ D(t) < Σ Q(t): S(t) = D(t) − C·P(t)·A; V = Σ S(t) positivos = " + e(ya) + " L");
}
}
la("Rippl", ya, za, Aa);
_.volumeRippl_L = ya;
var Da = d(Z.volumeAdotado_L, null);
if (Da == null && ya != null) { Da = ya; Y("volume do reservatório de água de chuva verificado", e(ya) + " L (Rippl) — informe entrada.pluvial.aproveitamento.volumeAdotado_L para verificar outro"); }
_.volumeAdotado_L = Da;
var Ea = ka("simulacao", "confianca_min"), Fa = ka("australiano", "C"), Ga = ka("australiano", "I_mm"), Ha = ka("australiano", "confianca_min");
if (Da == null) {
V.pendencia("entrada.pluvial.aproveitamento.volumeAdotado_L", "sem volume para a simulação (Rippl não se aplica): informe o volume adotado do reservatório", "aproveitamento");
la("simulação", null, ["pendente: volume do reservatório"]); la("prático australiano", null, ["pendente: volume do reservatório"]);
} else {
Y("início da simulação do reservatório de chuva", "reservatório VAZIO no 1º mês (lado seguro; a fonte admite começar cheio)");
var Ia = function (Ma) {
var Na = 0, Oa = 0;
Ma.forEach(function (Pa, Qa) { var Ra = Na + Pa; if (Ra < ja[Qa] - 1e-9) Oa++; Na = Math.max(0, Math.min(Da, Ra - ja[Qa])); });
return { falhas: Oa, confianca: 1 - Oa / Ma.length };
};
var Ja = Ia(ca.map(function (Ma) { return ea * Ma * $; }));
la("simulação", Da, ["V = " + e(Da) + " L, começando vazio; meses sem atender a demanda: " + Ja.falhas + " de " + ca.length + "; confiança = 1 − Nr/N = " + f(Ja.confianca)]);
if (Ea != null) X("reservatório de chuva", "confiança de atendimento (simulação)", Ja.confianca, Ea, "", Ja.confianca >= Ea, [f(Ja.confianca) + (Ja.confianca >= Ea ? " ≥ " : " < ") + e(Ea)], g().fonte("ch.metodo.coef"), null, true);
if (Fa != null && Ga != null) {
var Ka = Ia(ca.map(function (Ma) { return $ * Fa * Math.max(0, Ma - Ga); }));
la("prático australiano", Da, ["Q = A·C·(P − I) com C = " + Fa + ", I = " + Ga + " mm, começando vazio; meses sem atender: " + Ka.falhas + " de " + ca.length + "; confiança = " + f(Ka.confianca)]);
if (Ha != null) X("reservatório de chuva", "confiança de atendimento (australiano)", Ka.confianca, Ha, "", Ka.confianca >= Ha, [f(Ka.confianca) + (Ka.confianca >= Ha ? " ≥ " : " < ") + e(Ha)], g().fonte("ch.metodo.coef"), null, true);
} else la("prático australiano", null, ["pendente: coeficientes"]);
}
var La = W.verificacoes.filter(function (Ma) { return Ma.alvo === "reservatório de chuva"; }).map(function (Ma) { return Ma.status; });
_.status = La.indexOf("reprovado") >= 0 ? "reprovado" : (_.metodos.some(function (Ma) { return Ma.status === "pendente"; }) ? "pendente" : "ok");
return _;
}
var T = { VERSAO: 1, CASOS: I, calcular: K, bocalMinimo: B, ladraoLargura: C, laminaNormalRetangular: w, manning: t, manningSemicircular: u, manningRetangular: v };
a.HidAP = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
