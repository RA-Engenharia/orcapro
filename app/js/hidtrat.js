/*RA:4b0b7e949801396dae15c65235159120:d8dc377c9591f92e315ef29130228cbf*/
(function (a) {
"use strict";
function b(ca, da) {
if (a[ca]) return a[ca];
if (typeof require === "function") { try { return require(da); } catch (ea) {} }
return null;
}
function c() { return b("HidNormas", "./hidnormas.js"); }
function d(ca) { return Array.isArray(ca) ? ca : []; }
function e(ca, da) { var ea = Number(ca); return ca !== null && ca !== undefined && ca !== "" && isFinite(ea) ? ea : da; }
function f(ca) { return ca == null ? "" : String(ca); }
function g(ca) { return Math.ceil(ca * 100 - 1e-7) / 100; }
function h(ca) { return Math.round(ca * 100) / 100; }
function i(ca) { return Math.round(ca * 1000) / 1000; }
var j = 3;
function k(ca, da) {
if (ca == null || !isFinite(ca)) return "—";
var ea = da == null ? 2 : da, fa = Math.pow(10, ea);
return String(Math.round(ca * fa) / fa).replace(".", ",");
}
function l(ca) { return f(ca).toLowerCase().normalize ? f(ca).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : f(ca).toLowerCase(); }
var m = 86400, n = 24, o = 60, p = 3600, q = 100;
function r(ca) { return Math.PI * ca * ca / 4; }
function s(ca) { return Math.sqrt(4 * ca / Math.PI); }
function t(ca, da) { var ea = Math.PI / 4, fa = Math.PI * da; return (-fa + Math.sqrt(fa * fa + 4 * ea * ca)) / (2 * ea); }
function u(ca, da) { return (ca - Math.PI * da * da / 4) / (Math.PI * da); }
function v(ca) {
var da = f(ca);
if (da.indexOf(",") >= 0) return parseFloat(da.replace(/\./g, "").replace(",", "."));
if (/^\d+(\.\d\d\d)+$/.test(da)) return parseFloat(da.replace(/\./g, ""));
return parseFloat(da);
}
function w(ca) {
var da = [], ea = /\d+(?:[.,]\d+)*/g, fa, ga = f(ca);
while ((fa = ea.exec(ga))) { var ha = v(fa[0]); if (isFinite(ha)) da.push(ha); }
return da;
}
function x(ca) {
var da = l(ca), ea, fa = "(\\d+(?:[.,]\\d+)*)";
if ((ea = new RegExp(fa + "\\s*<\\s*[a-z]+\\s*<\\s*" + fa).exec(da))) return { min: v(ea[1]), max: v(ea[2]), incMin: false, incMax: false };
if ((ea = new RegExp("(?:^|[^a-z])ate\\s+" + fa).exec(da))) return { min: -Infinity, max: v(ea[1]), incMin: false, incMax: true };
if ((ea = new RegExp("(?:acima de|mais de|maior que|superior a)\\s+" + fa).exec(da))) return { min: v(ea[1]), max: Infinity, incMin: false, incMax: false };
if ((ea = new RegExp("(?:abaixo de|menor que|inferior a)\\s+" + fa).exec(da))) return { min: -Infinity, max: v(ea[1]), incMin: false, incMax: false };
if ((ea = new RegExp(">=\\s*" + fa).exec(da))) return { min: v(ea[1]), max: Infinity, incMin: true, incMax: false };
if ((ea = new RegExp("<=\\s*" + fa).exec(da))) return { min: -Infinity, max: v(ea[1]), incMin: false, incMax: true };
if ((ea = new RegExp(">\\s*" + fa).exec(da))) return { min: v(ea[1]), max: Infinity, incMin: false, incMax: false };
if ((ea = new RegExp("<\\s*" + fa).exec(da))) return { min: -Infinity, max: v(ea[1]), incMin: false, incMax: false };
if ((ea = new RegExp(fa + "\\s*(?:a|-)\\s*" + fa).exec(da))) return { min: v(ea[1]), max: v(ea[2]), incMin: true, incMax: true };
return null;
}
function y(ca, da) {
if (!ca || da == null) return false;
var ea = ca.incMin ? da >= ca.min : da > ca.min, fa = ca.incMax ? da <= ca.max : da < ca.max;
return ea && fa;
}
function z(ca) { if (typeof ca === "number") return ca; var da = w(ca); return da.length ? da[0] : null; }
var A = "NBR 7229:1993 / 13969:1997 (canceladas em 04/2024) — conferir contra a NBR 17076:2024";
function B(ca, da, ea, fa) {
if (fa && fa.edicao_de_origem) return f(fa.edicao_de_origem);
var ga = c(), ha = ga.tabela("tr.confirmacoes_17076");
if (ha && ea != null) {
for (var ia = 0; ia < ha.linhas.length; ia++) {
var ja = ha.linhas[ia];
if (ja.chave === da && f(ja.criterio) === f(ea)) { if (ca) ca.consulta("tr.confirmacoes_17076", { chave: da }, "edicao", "edição de origem"); return f(ja.edicao); }
}
}
var ka = ga.tabela(da), la = ka && ka.fonte ? f(ka.fonte.doc) : "";
if (new RegExp("7229|13969").test(la) && /cancelada/i.test(la)) return A;
var ma = /NBR\s*\d+:\d+/.exec(f(ka && ka.titulo));
if (ma) return ma[0] + (ka.fonte && ka.fonte.tipo === "primaria" ? " (texto da norma" + (ka.fonte.tabela ? ", " + ka.fonte.tabela : "") + (ka.fonte.exemplarLicenciado === false ? "; sem exemplar licenciado" : "") + ")" : " (via fonte secundária)");
return ka ? f(ka.edicao) : "";
}
function C(ca) {
var da = c().contexto();
if (!ca || ca === da) return da;
return { fixture: da.fixture || !!ca.fixture,
consulta: function (ea, fa, ga, ha) { ca.consulta(ea, fa, ga, ha); return da.consulta(ea, fa, ga, ha); },
linhas: function (ea, fa, ga) { ca.linhas(ea, fa, ga); return da.linhas(ea, fa, ga); },
pendencia: function (ea, fa, ga) { ca.pendencia(ea, fa, ga); da.pendencia(ea, fa, ga); },
normas: da.normas, pendencias: da.pendencias, temPendencia: da.temPendencia };
}
function D(ca, da) {
var ea = C(da);
var fa = { sistema: ca, ctx: ea, verificacoes: [], avisos: [], premissas: [], parametros: [], nV: 0, nA: 0 };
fa.fonteDe = function (ga, ha) {
var ia = c().fonte(ga);
if (!ia) return null;
var ja = { chave: ia.chave, norma: ia.norma, edicao: ia.edicao, doc: ia.doc, pagina: ia.pagina, tabela: ia.tabela, tipo: ia.tipo };
if (ha && ha.fonte && typeof ha.fonte === "string") ja.linha = ha.fonte;
return ja;
};
fa.param = function (ga, ha, ia, ja, ka, la) {
var ma = { nome: ga, valor: ha, unidade: ia, edicao: ka, fonte: ja ? fa.fonteDe(ja, la) : null };
fa.parametros.push(ma); return ma;
};
fa.verif = function (ga, ha, ia, ja, ka, la, ma, na, oa, pa) {
var qa = null;
if (la !== null && ia != null && ja != null && ja !== 0) qa = pa === "min" ? i(ja / ia) : i(ia / ja);
var ra = { id: ca + "-v" + (++fa.nV), sistema: ca, alvo: ga, nome: ha, valor: ia, limite: ja, unidade: ka || "", eta: qa,
ok: la, status: la === null ? "pendente" : (la ? "ok" : "reprovado"), passos: d(ma), edicao: oa || "", fonte: na ? fa.fonteDe(na) : null };
fa.verificacoes.push(ra); return ra;
};
fa.verifEscopo = function (ga, ha, ia, ja, ka, la, ma, na) {
var oa = fa.verif("escopo", ga, ha, ia, ja, ka ? true : null, la, ma, na);
if (!ka) { oa.status = "nao_aplicavel"; oa.ok = null; oa.passos = oa.passos.concat(["fora do escopo da NBR 17076: não se aplica (ETE pela NBR 12209)"]); }
return oa;
};
fa.aviso = function (ga, ha, ia, ja) {
var ka = { id: ca + "-a" + (++fa.nA), sistema: ca, gravidade: ga, texto: ha, elementos: d(ia), corrigir: ja || null };
fa.avisos.push(ka); return ka;
};
fa.premissa = function (ga, ha, ia, ja) { fa.premissas.push({ item: ga, valor: ha, origem: ia, fonte: ja || null }); };
fa.pend = function (ga, ha, ia, ja) {
ea.pendencia(ga, ha, ia);
fa.aviso("aviso", "pendente (" + ia + "): " + ha, [], { texto: ja || ("informar " + ga) });
};
fa.fechar = function (ga) {
var ha = c(), ia = ea.pendencias(), ja = fa.verificacoes.filter(function (na) { return na.status === "reprovado"; }).length;
var ka = fa.verificacoes.filter(function (na) { return na.status === "pendente"; }).length;
var la = fa.avisos.filter(function (na) { return na.gravidade === "erro"; }).length;
var ma = { versao: 1, sistema: ca, ok: !ja && !ka && !la && !ia.length, fixture: ea.fixture || (ha && ha.ehFixture()) || false,
normas: ea.normas(), premissas: fa.premissas, parametros: fa.parametros, verificacoes: fa.verificacoes, avisos: fa.avisos, pendencias: ia,
resumo: { verificacoes: fa.verificacoes.length, reprovadas: ja, pendentes: ka + ia.length } };
if (ma.fixture) ma.avisos.unshift({ id: ca + "-fixture", sistema: ca, gravidade: "erro", texto: "TABELAS DE TESTE — NÃO É NORMA", elementos: [], corrigir: null });
ma.fonteAviso = "NBR 17076:2024 conferida no TEXTO (17/10/2026) — a RA ainda precisa do exemplar licenciado. A 12209:2011 e a 12216:1992 seguem de fonte SECUNDÁRIA. " +
"Valores da 7229/13969 que não constam da 17076 estão marcados por número.";
ma.status = ja || la ? "reprovado" : (ma.ok ? "ok" : "pendente");
if (fa.foraEscopo) {
ma.status = "nao_aplicavel"; ma.ok = false; ma.foraEscopo = fa.foraEscopo;
ma.acoes = fa.avisos.filter(function (na) { return na.corrigir && na.corrigir.acao; }).map(function (na) { return na.corrigir.acao; });
}
Object.keys(ga || {}).forEach(function (na) { ma[na] = ga[na]; });
d(ma.unidades).forEach(function (na) {
var oa = d(na.alvos).length ? na.alvos : [na.id], pa = fa.verificacoes.filter(function (ra) { return oa.indexOf(ra.alvo) >= 0; });
var qa = na.status || (na.dims ? "ok" : "pendente");
if (pa.some(function (ra) { return ra.status === "reprovado"; })) qa = "reprovado";
else if (qa === "ok" && pa.some(function (ra) { return ra.status === "pendente"; })) qa = "pendente";
na.status = qa; na.verificacoes = pa.map(function (ra) { return ra.id; });
});
return ma;
};
return fa;
}
function E(ca, da, ea, fa) {
var ga = ca.linhas(da, null, fa);
if (!ga) return null;
for (var ha = 0; ha < ga.length; ha++) if (ea.test(l(ga[ha].item || ga[ha].parametro || ga[ha].unidade || ""))) return ga[ha];
ca.pendencia(da + "[" + ea.source + "]", "linha não encontrada na tabela " + da, fa);
return null;
}
var F = {
residencial_unifamiliar: "residência padrão {padrao}", residencial_multifamiliar: "residência padrão {padrao}", residencial: "residência padrão {padrao}",
escritorio: "escritório", comercial: "edifício público ou comercial", publico: "edifício público ou comercial", industria: "fábrica em geral",
creche: "creche", restaurante: "restaurante e similares", ambulatorio: "ambulatório", alojamento: "alojamento provisório", rural: "área rural",
quartel: "quartel", presidio: "presídio", asilo: "orfanato - asilo", bar: "bar"
};
var G = { alto: "alto", medio: "médio", "médio": "médio", baixo: "baixo" };
function H(ca, da, ea) {
if (e(ca.populacao, null) != null) { ea.premissa("população", Math.ceil(e(ca.populacao, 0)), "entrada"); return { valor: Math.ceil(e(ca.populacao, 0)), origem: "entrada", passos: ["população informada: " + Math.ceil(e(ca.populacao, 0))] }; }
var fa = b("HidPrograma", "./hidprograma.js");
if (ca.programa && fa) {
var ga = c().contexto(), ha = fa.calcular(ca.programa, ga);
if (ha.populacao && ha.populacao.valor != null) {
ea.premissa("população", ha.populacao.valor, ha.populacao.origem === "entrada" ? "entrada" : "norma", ha.populacao.fonte);
if (ha.populacao.fonte) da.consulta(ha.populacao.fonte.chave, { uso: ca.programa.uso }, "valor", "população");
return { valor: ha.populacao.valor, origem: "programa", passos: d(ha.populacao.passos) };
}
}
ea.pend("entrada.populacao", "população não informada nem calculável pelo programa de necessidades", "contribuição de esgoto", "informar entrada.populacao ou o programa (uso + porte)");
return null;
}
function I(ca, da, ea) {
var fa = { N: null, unidadeN: "", ocupacao: null, q: null, Lf: null, Qd_L: null, classe: "", passos: [], edicao: "", status: "pendente" };
var ga = f(ca.ocupacao);
if (!ga) {
var ha = ca.programa && ca.programa.uso ? ca.programa.uso : ca.uso, ia = F[ha];
if (!ia) { ea.pend("entrada.ocupacao", "uso \"" + f(ha) + "\" sem linha inequívoca na Tabela 1 da 17076", "contribuição de esgoto", "informar entrada.ocupacao com o texto da linha (ex.: \"hotel com cozinha e lavanderia, exceto banheira\")"); return fa; }
if (ia.indexOf("{padrao}") >= 0) {
var ja = G[l(ca.padrao)] || G[f(ca.padrao)];
if (!ja) {
ja = "alto";
ea.premissa("padrão da residência", "alto (não informado — adotada a maior contribuição, lado seguro)", "padrao_motor");
ea.aviso("aviso", "padrão da residência não informado: adotado \"alto\" (maior contribuição — lado seguro)", [], { texto: "informar entrada.padrao (\"alto\", \"medio\" ou \"baixo\") para não superdimensionar" });
}
ia = ia.replace("{padrao}", ja);
}
ga = ia;
}
fa.ocupacao = ga;
var ka = da.consulta("tr.contribuicao_17076", { ocupacao: ga }, "q_l_unidade_dia", "contribuição de esgoto");
var la = da.consulta("tr.contribuicao_17076", { ocupacao: ga }, "lf_l_unidade_dia", "contribuição de lodo fresco");
if (!ka.ok || !la.ok) return fa;
fa.q = e(ka.valor, null); fa.Lf = e(la.valor, null); fa.classe = ka.linha.classe; fa.unidadeN = ka.linha.unidade;
fa.edicao = B(da, "tr.contribuicao_17076", null, null);
ea.param("q — contribuição de esgoto (" + ga + ")", fa.q, "L/" + fa.unidadeN + ".dia", "tr.contribuicao_17076", fa.edicao);
ea.param("Lf — contribuição de lodo fresco (" + ga + ")", fa.Lf, "L/" + fa.unidadeN + ".dia", "tr.contribuicao_17076", fa.edicao);
if (fa.unidadeN === "pessoa") {
var ma = H(ca, da, ea);
if (!ma) return fa;
fa.N = ma.valor; fa.passos = fa.passos.concat(ma.passos);
} else {
fa.N = e(ca.unidades, null);
if (fa.N == null) { ea.pend("entrada.unidades", "a contribuição de \"" + ga + "\" é por " + fa.unidadeN + " — informar quantos", "contribuição de esgoto", "informar entrada.unidades (" + fa.unidadeN + ")"); return fa; }
ea.premissa("N (" + fa.unidadeN + ")", fa.N, "entrada");
}
fa.Qd_L = fa.N * fa.q;
fa.status = "ok";
fa.passos.push("Q = N × q = " + fa.N + " × " + k(fa.q) + " = " + k(fa.Qd_L, 0) + " L/dia (" + fa.edicao + ")");
return fa;
}
function J(ca, da, ea, fa) {
var ga = "tr.escopo_17076", ha = E(ea, ga, /^vazao maxima do sistema/, "escopo da 17076"), ia = E(ea, ga, /^carga organica maxima/, "escopo da 17076"), ja = E(ea, ga, /^dbo per capita/, "escopo da 17076");
var ka = e(ca.opcoes && ca.opcoes.linhas, null), la = !!(ca.opcoes && ca.opcoes.sistemasIndependentes);
var ma = ha ? x(ha.valor).max : null, na = 1;
if (ka != null && ka >= 1) { na = Math.ceil(ka); fa.premissa("tanques em paralelo", na + " (entrada)", "entrada"); }
else if (ma > 0 && da.Qd_L > ma) na = Math.ceil(da.Qd_L / ma);
if (na > 1) fa.premissa("tanques em paralelo", na + " — contribuição dividida, parcela fixa de 1.000 L em cada tanque (A.2)" + (la ? "; sistemas independentes declarados pelo RT" : ""), la ? "entrada" : "norma", fa.fonteDe("tr.tanque_septico_formula_e_dimensoes"));
if (la) fa.premissa("sistemas independentes", na + " sistemas (um por edificação/lote) — declaração do RT", "entrada");
var oa = la ? na : 1, pa = da.Qd_L / oa, qa = null, ra = null, sa = false, ta = false;
if (ma > 0) {
sa = pa > ma;
fa.verifEscopo("vazão do sistema dentro do escopo da NBR 17076", h(pa), ma, "L/dia", !sa, ["Q = " + k(pa, 0) + " L/dia por sistema" + (oa > 1 ? " (" + oa + " sistemas independentes)" : "") + "; escopo até " + k(ma, 0) + " L/dia"], ga, B(ea, ga, null, ha));
}
if (ia && ja) {
ra = x(ia.valor).max;
var ua = e(ca.dbo_g_hab_dia, null), va = ua != null ? ua : z(ja.valor);
if (ua != null) fa.premissa("DBO per capita", va + " g DBO/hab.dia (informada pelo RT)", "entrada");
else fa.premissa("DBO per capita", va + " g DBO/hab.dia — valor da norma para batelada (17076 G.2.1), usado para estimar a carga orgânica do escopo; informável pelo RT (entrada.dbo_g_hab_dia)", "norma", fa.fonteDe(ga));
if (da.unidadeN === "pessoa") {
qa = da.N / oa * va / 1000; ta = qa > ra + 1e-9;
fa.verifEscopo("carga orgânica do sistema dentro do escopo da NBR 17076", h(qa), ra, "kg DBO/dia", !ta,
["carga = N × DBO = " + k(da.N / oa, 1) + " × " + k(va, 0) + " g / 1000 = " + k(qa, 2) + " kg DBO/dia; escopo até " + k(ra) + " kg DBO/dia"], ga, B(ea, ga, null, ia));
} else fa.verif("escopo", "carga orgânica do sistema dentro do escopo da NBR 17076", null, ra, "kg DBO/dia", null, ["ocupação por " + da.unidadeN + ": sem DBO por unidade na norma — informar a carga do projeto"], ga, B(ea, ga, null, ia));
}
if (sa || ta) {
fa.foraEscopo = { Q_L: da.Qd_L, carga_kg: qa };
fa.aviso("aviso", "fora do escopo da NBR 17076 (Q = " + k(da.Qd_L, 0) + " L/d; DBO = " + (qa == null ? "—" : k(qa * oa, 2)) + " kg/d) — dimensionar como ETE pela NBR 12209", ["tanque"],
{ texto: "trocar o tipo para ETE (mesma população), ou declarar sistemas independentes por edificação/lote (opcoes.sistemasIndependentes)",
acao: { tipo: "trocarTipo", para: "ete", entrada: { tipo: "ete", populacao: da.unidadeN === "pessoa" ? da.N : null, padrao: ca.padrao, ocupacao: da.ocupacao, dbo_g_hab_dia: ca.dbo_g_hab_dia } } });
}
return na;
}
function K(ca, da, ea, fa, ga) {
var ha = "tr.tanque_septico_formula_e_dimensoes", ia = { status: "pendente", passos: [], V_L: null, N: null, Q_L: null, T_d: null, K_d: null, forma: null, dims: null, linhas: ea };
if (da.status !== "ok") return ia;
var ja = da.N / ea, ka = da.Qd_L / ea;
ia.N = ja; ia.Q_L = ka;
var la = fa.linhas("tr.periodo_detencao_tanque", null, "período de detenção");
if (la) {
for (var ma = 0; ma < la.length; ma++) {
var na = x(la[ma].contribuicao_diaria_l);
if (na && ka <= na.max) {
ia.T_d = e(la[ma].detencao_dias, null);
ia.T_ed = B(fa, "tr.periodo_detencao_tanque", la[ma].contribuicao_diaria_l, null);
ga.param("T — período de detenção (Q = " + k(ka, 0) + " L/dia, faixa \"" + la[ma].contribuicao_diaria_l + "\")", ia.T_d, "dia", "tr.periodo_detencao_tanque", ia.T_ed);
break;
}
}
if (ia.T_d == null) fa.pendencia("tr.periodo_detencao_tanque[" + k(ka, 0) + "]", "nenhuma faixa de contribuição cobre " + k(ka, 0) + " L/dia", "tanque séptico");
}
var oa = e(ca.limpeza_anos, null), pa = e(ca.clima && ca.clima.tMesFrio_C, null);
if (oa == null) ga.pend("entrada.limpeza_anos", "intervalo entre limpezas não informado — sem ele não há taxa de acumulação de lodo K", "tanque séptico", "informar entrada.limpeza_anos (1 a 5 anos, conforme o plano de manutenção)");
if (pa == null) ga.pend("entrada.clima.tMesFrio_C", "temperatura média do mês mais frio não informada — sem ela não há K", "tanque séptico", "informar entrada.clima.tMesFrio_C (°C) do local da obra");
if (oa != null && pa != null) {
var qa = fa.linhas("tr.taxa_acumulacao_lodo_K", null, "taxa de acumulação de lodo");
var ra = c().tabela("tr.taxa_acumulacao_lodo_K");
if (qa && ra) {
var sa = Math.ceil(oa - 1e-9), ta = null;
if (sa !== oa) ga.premissa("intervalo de limpeza", oa + " anos → linha de " + sa + " anos (o maior, K maior — lado seguro)", "padrao_motor");
qa.forEach(function (Ga) { if (e(Ga.intervalo_limpeza_anos, null) === sa) ta = Ga; });
var ua = null;
ra.colunas.forEach(function (Ga) {
if (ua || !/^t_/.test(Ga)) return;
var Ha = w(Ga), Ia;
if (/_ate_/.test(Ga)) Ia = { min: -Infinity, max: Ha[0], incMin: false, incMax: true };
else if (/_acima_/.test(Ga)) Ia = { min: Ha[0], max: Infinity, incMin: false, incMax: false };
else Ia = { min: Ha[0], max: Ha[1], incMin: false, incMax: true };
if (y(Ia, pa)) ua = Ga;
});
if (!ta) fa.pendencia("tr.taxa_acumulacao_lodo_K[" + sa + " anos]", "intervalo de limpeza de " + oa + " anos fora da tabela", "tanque séptico");
else if (!ua) fa.pendencia("tr.taxa_acumulacao_lodo_K[" + pa + " °C]", "temperatura fora das colunas da tabela", "tanque séptico");
else {
ia.K_d = e(ta[ua], null);
ia.K_ed = B(fa, "tr.taxa_acumulacao_lodo_K", sa + "|" + ua, null);
ga.param("K — acumulação de lodo (limpeza " + sa + " ano(s), mês mais frio " + k(pa, 1) + " °C → coluna " + ua + ")", ia.K_d, "dia", "tr.taxa_acumulacao_lodo_K", ia.K_ed);
}
}
}
var va = E(fa, ha, /parcela fixa/, "tanque séptico");
var wa = va ? z(va.valor) : null;
if (wa != null) ga.param("parcela fixa do volume (por tanque)", wa, "L", ha, B(fa, ha, null, va));
if (ia.T_d == null || ia.K_d == null || wa == null) { ia.passos.push("volume pendente (falta T, K ou a parcela fixa)"); return ia; }
ia.V_L = wa + ja * (da.q * ia.T_d + ia.K_d * da.Lf);
ia.passos.push("V = " + k(wa, 0) + " + N·(q·T + K·Lf) = " + k(wa, 0) + " + " + k(ja, 2) + " × (" + k(da.q) + " × " + k(ia.T_d) + " + " + k(ia.K_d, 0) + " × " + k(da.Lf) + ") = " + k(ia.V_L, 0) + " L" +
(ea > 1 ? " (por tanque; " + ea + " tanques)" : ""));
var xa = fa.linhas(ha, null, "profundidade útil") || [], ya = ia.V_L / 1000, za = null;
xa.forEach(function (Ga) {
if (za || !/profundidade util - volume/.test(l(Ga.item))) return;
var Ha = x(f(Ga.item).replace(/^[^-]*-\s*volume\s*/i, ""));
if (Ha && ya <= Ha.max) { var Ia = x(Ga.valor); if (Ia) za = { min: Ia.min, max: Ia.max, linha: Ga }; }
});
if (!za) { fa.pendencia(ha + "[profundidade " + k(ya) + " m3]", "nenhuma faixa de profundidade útil para " + k(ya) + " m³", "tanque séptico"); ia.passos.push("dimensões pendentes"); return ia; }
ia.hMin = za.min; ia.hMax = za.max; ia.hEd = B(fa, ha, null, za.linha);
ga.param("profundidade útil (V = " + k(ya) + " m³)", k(za.min) + " a " + k(za.max), "m", ha, B(fa, ha, null, za.linha));
var Aa = E(fa, ha, /desnivel entre a tubulacao/, "tanque séptico"), Ba = E(fa, ha, /tubo-guia/, "tanque séptico");
ia.desnivel_m = Aa ? z(Aa.valor) : null;
if (Aa) ga.param("desnível entrada → saída", ia.desnivel_m, "m", ha, B(fa, ha, null, Aa));
if (Ba) {
var Ca = l(Ba.valor), Da = /tubo-guia\s*(\d+(?:[.,]\d+)?)\s*m\b/.exec(Ca), Ea = /tampa\s*(\d+(?:[.,]\d+)?)\s*m\b/.exec(Ca);
ia.dnTuboGuia = Da ? v(Da[1]) * 1000 : null; ia.tampa_m = Ea ? v(Ea[1]) : null;
ga.param("tubo-guia de limpeza / tampa de inspeção", f(Ba.valor), "-", ha, B(fa, ha, null, Ba));
}
var Fa = E(fa, ha, /^nivel de agua ate a laje/, "tanque séptico");
if (Fa) { ia.folgaLaje_m = z(Fa.valor); ga.param("nível de água → laje de cobertura (mínimo)", ia.folgaLaje_m, "m", ha, B(fa, ha, null, Fa)); }
ia.status = "ok";
return ia;
}
function L(ca, da, ea, fa, ga) {
var ha = "tr.tanque_septico_formula_e_dimensoes", ia = { forma: da, status: "pendente" };
if (ca.status !== "ok") return ia;
var ja = ca.V_L / 1000, ka = ca.hMin;
if (da === "cilindrica") {
var la = E(ea, ha, /cilindrico: diametro interno minimo/, ga);
if (!la) return ia;
var ma = z(la.valor), na = g(Math.max(ma, s(ja / ka)));
if (na > 2 * ka) {
ka = g(Math.pow(ja / Math.PI, 1 / 3));
na = g(Math.max(ma, s(ja / ka))); }
ia.diametro_m = na; ia.profundidade_m = ka; ia.diametroMin_m = ma; ia.volumeReal_m3 = i(r(na) * ka);
ia.passos = ["D = máx(" + k(ma) + "; √(4·V/(π·h))) = " + k(na) + " m com h = " + k(ka) + " m → V real = " + k(ia.volumeReal_m3, j) + " m³"];
fa.verif(ga, "diâmetro interno mínimo", na, ma, "m", na >= ma - 1e-9, ia.passos, ha, B(ea, ha, null, la), "min");
fa.verif(ga, "D ≤ 2·H", na, 2 * ka, "m", na <= 2 * ka + 1e-9, ["D = " + k(na) + " m; 2·H = " + k(2 * ka) + " m"], ha, B(ea, ha, null, la));
} else {
var oa = E(ea, ha, /prismatico: largura interna minima/, ga), pa = E(ea, ha, /prismatico: relacao comprimento/, ga);
if (!oa || !pa) return ia;
var qa = z(oa.valor), ra = w(pa.valor), sa = ra[0] / ra[1], ta = ra[2] / ra[3];
var ua = ja / ka, va = g(Math.max(qa, Math.sqrt(ua / sa))), wa = g(Math.max(sa * va, ua / va));
ia.largura_m = va; ia.comprimento_m = wa; ia.profundidade_m = ka; ia.larguraMin_m = qa; ia.relacao = sa; ia.relacaoMax = ta; ia.volumeReal_m3 = i(wa * va * ka);
ia.passos = ["h = " + k(ka) + " m (mínimo da faixa); A = V/h = " + k(ua, j) + " m²; W = máx(" + k(qa) + "; √(A/" + k(sa) + ")) = " + k(va) + " m; L = máx(" + k(sa) + "·W; A/W) = " + k(wa) + " m → V real = " + k(ia.volumeReal_m3, j) + " m³"];
fa.verif(ga, "largura interna mínima", va, qa, "m", va >= qa - 1e-9, ia.passos, ha, B(ea, ha, null, oa), "min");
var xa = wa / va;
fa.verif(ga, "relação comprimento/largura", h(xa), ta, "-", xa >= sa - 1e-6 && xa <= ta + 1e-6, ["L/W = " + k(wa) + "/" + k(va) + " = " + k(xa) + " (faixa " + f(pa.valor) + ")"], ha, B(ea, ha, null, pa));
}
fa.verif(ga, "volume útil do tanque ≥ V calculado", ia.volumeReal_m3, i(ja), "m³", ia.volumeReal_m3 >= ja - 1e-6, ca.passos.concat(ia.passos), ha, B(ea, ha, null, null), "min");
fa.verif(ga, "profundidade útil na faixa", ka, ca.hMax, "m", ka >= ca.hMin - 1e-9 && ka <= ca.hMax + 1e-9, ["h = " + k(ka) + " m; faixa " + k(ca.hMin) + " a " + k(ca.hMax) + " m"], ha, ca.hEd);
ia.status = "ok";
return ia;
}
function M(ca) {
var da = b("HidCatalogo", "./hidcatalogo.js");
if (!da) return [];
var ea = {};
da.porTipo(ca).forEach(function (fa) {
var ga = e(fa.dados && fa.dados.vazao_L_dia, null); if (ga == null) return;
var ha = fa.dim || {}, ia = String(ga), ja = ea[ia] || { vazao_L_dia: ga, itens: [] };
ja.itens.push(fa);
if (ha.diametro_corpo_mm != null && ja.diametro_m == null) {
ja.diametro_m = ha.diametro_corpo_mm / 1000; ja.altura_m = e(ha.altura_total_mm, 0) / 1000;
ja.entrada_m = e(ha.altura_tubo_entrada_mm != null ? ha.altura_tubo_entrada_mm : ha.altura_painel_entrada_mm, 0) / 1000;
ja.saida_m = e(ha.altura_tubo_saida_efluente_mm != null ? ha.altura_tubo_saida_efluente_mm : ha.altura_painel_saida_efluente_mm, 0) / 1000;
ja.tampa_m = e(ha.diametro_tampa_mm, 0) / 1000;
ja.item = fa;
}
d(fa.conectores).forEach(function (ka) { if (e(ka.dn_mm, null) != null) ja.dn = ka.dn_mm; });
ea[ia] = ja;
});
return Object.keys(ea).map(function (fa) { return ea[fa]; }).filter(function (fa) { return fa.item; }).sort(function (fa, ga) { return fa.vazao_L_dia - ga.vazao_L_dia; });
}
function N(ca, da, ea, fa, ga) {
if (ca.opcoes && ca.opcoes.moldado) { ga.premissa("tanque séptico", "moldado no local (escolha da entrada)", "entrada"); return null; }
if (da.status !== "ok" || ea > 1) return null;
var ha = M("fossa_septica"), ia = null, ja = da.V_L / 1000, ka = [];
for (var la = 0; la < ha.length; la++) {
var ma = ha[la].diametro_m && ha[la].saida_m ? r(ha[la].diametro_m) * ha[la].saida_m : null;
if (ha[la].vazao_L_dia < da.Q_L) continue;
if (ma == null || ma < ja) { ka.push(k(ha[la].vazao_L_dia, 0) + " L/dia (até a saída ≈ " + (ma == null ? "sem cotas" : k(ma, j) + " m³") + ")"); continue; }
ia = ha[la]; ia.volumeAteSaida_m3 = ma; break;
}
if (!ia) {
if (ha.length) ga.aviso("info", "nenhum tanque séptico pré-fabricado do catálogo atende Q = " + k(da.Q_L, 0) + " L/dia e V = " + k(ja, j) + " m³" +
(ka.length ? " (volume até a saída insuficiente: " + ka.join("; ") + ")" : "") + " — tanque moldado no local", ["tanque"], null);
return null;
}
var na = ia.item, oa = b("HidCatalogo", "./hidcatalogo.js"), pa = oa ? oa.fonte(na) : null;
var qa = { fabricante: na.fabricante, codigo: na.codigo, descricao: na.descricao, vazao_L_dia: ia.vazao_L_dia, volumeAteSaida_m3: i(ia.volumeAteSaida_m3), diametro_m: ia.diametro_m, altura_m: ia.altura_m, entrada_m: ia.entrada_m, saida_m: ia.saida_m,
tampa_m: ia.tampa_m, dn: ia.dn || null, fonte: pa ? pa.texto : "", atende: f(na.dados && na.dados.atende) };
ga.verif("tanque", "vazão declarada pelo fabricante ≥ contribuição", ia.vazao_L_dia, h(da.Q_L), "L/dia", ia.vazao_L_dia >= da.Q_L,
["Q = " + k(da.Q_L, 0) + " L/dia ≤ " + k(ia.vazao_L_dia, 0) + " L/dia (" + qa.descricao + "; " + qa.fonte + ")"], null, "catálogo do fabricante", "min");
ga.verif("tanque", "volume útil do produto ≥ V da norma", i(ia.volumeAteSaida_m3), i(da.V_L / 1000), "m³", null,
["V calculado = " + k(da.V_L, 0) + " L; volume até a geratriz da saída pelas cotas EXTERNAS do catálogo ≈ π·" + k(ia.diametro_m) + "²/4·" + k(ia.saida_m) + " = " + k(ia.volumeAteSaida_m3, j) + " m³ (limite superior) — A CONFERIR: pedir ao fabricante o volume útil e a declaração de conformidade com a 17076"], null, "catálogo do fabricante");
ga.aviso("aviso", "produto " + qa.descricao + " escolhido pela vazão diária declarada; volume útil não informado no catálogo (V da norma = " + k(da.V_L, 0) + " L)", ["tanque"],
{ texto: "pedir ao fabricante o volume útil, ou usar o tanque moldado calculado (opcoes.moldado = true)" });
return qa;
}
function O(ca, da) {
var ea = null;
ca.forEach(function (fa) {
if (ea || !/^t_/.test(fa)) return;
var ga = w(fa), ha;
if (/_abaixo_/.test(fa)) ha = { min: -Infinity, max: ga[0], incMin: false, incMax: false };
else if (/_acima_/.test(fa)) ha = { min: ga[0], max: Infinity, incMin: false, incMax: false };
else if (/_ate_/.test(fa)) ha = { min: -Infinity, max: ga[0], incMin: false, incMax: true };
else ha = { min: ga[0], max: ga[1], incMin: true, incMax: true };
if (y(ha, da)) ea = fa;
});
return ea;
}
function P(ca, da, ea, fa, ga, ha) {
var ia = "tr.filtro_anaerobio", ja = "tr.filtro_anaerobio_tdh", ka = { status: "pendente", passos: [], linhas: fa };
if (ca.opcoes && ca.opcoes.semFiltro) {
var la = E(ga, "tr.sumidouro_regras", /^efluente para infiltracao/, "filtro anaeróbio");
ha.verif("filtro", "tratamento complementar após o tanque séptico", 0, 1, "un", false, ["sem filtro (opcoes.semFiltro): o efluente infiltrado tem de atender " + (la ? f(la.valor) : "K.2") + " — o tanque séptico sozinho não é declarado suficiente"], "tr.sumidouro_regras", la ? B(ga, "tr.sumidouro_regras", null, la) : "", "min");
return ka;
}
if (da.status !== "ok") return ka;
var ma = da.N / fa, na = da.Qd_L / fa;
var oa = E(ga, ia, /^volume util vu/, "filtro anaeróbio"), pa = E(ga, ia, /^volume minimo do filtro/, "filtro anaeróbio");
var qa = E(ga, ia, /^altura util minima/, "filtro anaeróbio"), ra = E(ga, ia, /^altura do fundo falso/, "filtro anaeróbio"), sa = E(ga, ia, /^area do fundo por descida/, "filtro anaeróbio");
if (!oa || !pa || !qa) return ka;
var ta = z(oa.valor), ua = z(pa.valor), va = z(qa.valor), wa = ra ? z(ra.valor) : 0;
ha.param("Iv — taxa de compensação do meio suporte (na indefinição)", ta, "-", ia, B(ga, ia, null, oa));
ha.param("volume mínimo do filtro", ua, "L", ia, B(ga, ia, null, pa));
ha.param("altura útil mínima (fundo falso + meio suporte)", va, "m", ia, B(ga, ia, null, qa));
if (ra) ha.param("altura do fundo falso (máxima, dentro da altura útil)", wa, "m", ia, B(ga, ia, null, ra));
var xa = c().tabela(ja), ya = ga.linhas(ja, null, "TDH do filtro anaeróbio"), za = e(ca.clima && ca.clima.tMesFrio_C, null), Aa = !!(ca.opcoes && ca.opcoes.filtroTLadoSeguro);
if (!xa || !ya) return ka;
var Ba = null;
for (var Ca = 0; Ca < ya.length; Ca++) { var Da = x(ya[Ca].vazao_l_dia); if (Da && na <= Da.max) { Ba = ya[Ca]; break; } }
if (!Ba) { ga.pendencia(ja + "[" + k(na, 0) + " L/dia]", "vazão do filtro acima da Tabela D.1", "filtro anaeróbio"); return ka; }
var Ea = za != null ? O(xa.colunas, za) : null, Fa;
if (Ea) Fa = e(Ba[Ea], null);
else if (Aa) {
Ea = xa.colunas.filter(function (Ma) { return /_abaixo_/.test(Ma); })[0]; Fa = e(Ba[Ea], null);
ha.premissa("T do filtro", k(Fa) + " d — coluna mais fria da Tabela D.1 (temperatura do mês mais frio não informada): decisão do RT pelo LADO SEGURO", "entrada", ha.fonteDe(ja));
} else {
ha.pend("entrada.clima.tMesFrio_C", "temperatura média do mês mais frio não informada — sem ela não há T do filtro (Tabela D.1)", "filtro anaeróbio", "informar entrada.clima.tMesFrio_C, ou o RT aceita a coluna mais fria (opcoes.filtroTLadoSeguro)");
ka.passos.push("volume do filtro pendente (T)");
return ka;
}
ha.param("T do filtro (Q = " + k(na, 0) + " L/dia, faixa \"" + Ba.vazao_l_dia + "\", coluna " + Ea + ")", Fa, "dia", ja, B(ga, ja, null, null));
var Ga = ta * ma * da.q * Fa, Ha = Math.max(Ga, ua);
ka.V_L = Ha; ka.Vcalc_L = Ga; ka.T_d = Fa; ka.hUtil_m = va; ka.fundoFalso_m = wa; ka.Iv = ta; ka.Vmin_L = ua;
ka.passos.push("Vu = Iv·N·q·T = " + k(ta) + " × " + k(ma, 2) + " × " + k(da.q) + " × " + k(Fa) + " = " + k(Ga, 1) + " L" + (Ga < ua ? " < mínimo " + k(ua, 0) + " L → Vu = " + k(ua, 0) + " L" : ""));
var Ia = Ha / 1000 / va, Ja = g(Math.sqrt(Ia)), Ka = g(Math.max(Ja, Ia / Ja));
ka.forma = "retangular"; ka.largura_m = Ja; ka.comprimento_m = Ka; ka.area_m2 = i(Ka * Ja); ka.volumeReal_m3 = i(Ka * Ja * va);
ka.passos.push("A = Vu / altura útil = " + k(Ha / 1000, j) + " / " + k(va) + " = " + k(Ia, j) + " m² → " + k(Ka) + " × " + k(Ja) + " m (planta quadrada: padrão do motor); fundo falso de " + k(wa) + " m DENTRO da altura útil");
ha.premissa("planta do filtro", "quadrada (geometria, não norma) — o RT pode trocar a relação", "padrao_motor");
ha.verif("filtro", "volume útil ≥ Vu", ka.volumeReal_m3, i(Ha / 1000), "m³", ka.volumeReal_m3 >= Ha / 1000 - 1e-6, ka.passos.slice(), ia, B(ga, ia, null, oa), "min");
if (sa) {
var La = z(sa.valor);
ka.descidas = Math.floor(ka.area_m2 / La) + 1; ka.descidaUnica = ka.descidas === 1;
ka.passos.push("área " + k(ka.area_m2) + " m² → " + ka.descidas + " descida(s) de distribuição (cada uma com menos de " + k(La) + " m² de fundo — " + B(ga, ia, null, sa) + ")");
}
ka.status = "ok";
return ka;
}
function Q(ca, da, ea, fa) {
var ga = ca.infiltracao || {}, ha = "tr.percolacao_ensaio", ia = null, ja = [];
if (d(ga.camadas).length && fa === "sumidouro") {
var ka = 0, la = 0;
ga.camadas.forEach(function (qa) { var ra = e(qa.K_min_m, null), sa = e(qa.H_m, null); if (ra != null && sa != null) { ka += ra * sa; la += sa; } });
if (la > 0) { ia = ka / la; ja.push("Kmédia = Σ(Ki·Hi)/ΣHi = " + k(ka) + " / " + k(la) + " = " + k(ia, 1) + " min/m (" + B(da, ha, null, E(da, ha, /^sumidouro: taxa media/, "percolação")) + ")"); }
}
if (ia == null && d(ga.ensaios).length) {
var ma = ga.ensaios.map(function (qa) { var ra = e(qa.intervalo_min, null), sa = e(qa.rebaixamento_m, null); return ra != null && sa > 0 ? ra / sa : null; }).filter(function (qa) { return qa != null; });
if (ma.length) {
ia = ma.reduce(function (qa, ra) { return qa + ra; }, 0) / ma.length;
var na = E(da, ha, /^taxa de percolacao/, "percolação"), oa = E(da, ha, /^pontos de ensaio/, "percolação"), pa = oa ? z(oa.valor) : null;
ja.push("taxa de percolação = intervalo / rebaixamento: " + ga.ensaios.map(function (qa) { return k(e(qa.intervalo_min, 0)) + "/" + k(e(qa.rebaixamento_m, 0), j); }).join("; ") + " → média " + k(ia, 1) + " min/m (" + (na ? B(da, ha, null, na) : "") + ")");
if (pa != null) ea.verif("disposicao", "pontos de ensaio de percolação", ma.length, pa, "un", ma.length >= pa, [ma.length + " ensaio(s); mínimo " + k(pa, 0)], ha, B(da, ha, null, oa), "min");
}
}
if (ia == null && e(ga.percolacao_min_m, null) != null) { ia = e(ga.percolacao_min_m, null); ja.push("taxa de percolação informada: " + k(ia, 1) + " min/m"); }
if (ia != null) ea.premissa("taxa de percolação (ensaio)", k(ia, 1) + " min/m", "entrada");
return { K: ia, passos: ja };
}
function R(ca, da, ea, fa) {
var ga = ca.infiltracao || {}, ha = { taxa: null, K: null, passos: [] };
if (e(ga.taxaAplicacao_m3_m2_dia, null) != null) {
ha.taxa = e(ga.taxaAplicacao_m3_m2_dia, null);
ea.premissa("taxa máxima de aplicação", ha.taxa + " m³/m².dia (informada pelo RT)", "entrada");
ha.passos.push("taxa de aplicação informada: " + k(ha.taxa, j) + " m³/m².dia");
return ha;
}
var ia = Q(ca, da, ea, fa);
ha.K = ia.K; ha.passos = ia.passos;
if (ia.K == null && e(ga.coeficiente_L_m2_dia, null) != null) {
ha.taxa = e(ga.coeficiente_L_m2_dia, null) / 1000;
ea.premissa("taxa de aplicação", k(ha.taxa, j) + " m³/m².dia (coeficiente de infiltração informado, conceito da 7229/13969)", "entrada");
ea.aviso("aviso", "coeficiente de infiltração (7229/13969) usado como taxa de aplicação: a NBR 17076:2024 dimensiona pelo ENSAIO DE PERCOLAÇÃO (Anexo N) e pela Tabela N.1", ["disposicao"],
{ texto: "informar entrada.infiltracao.ensaios [{intervalo_min, rebaixamento_m}] (mínimo 3 pontos) ou percolacao_min_m" });
ha.passos.push("taxa = coeficiente informado / 1000 = " + k(ha.taxa, j) + " m³/m².dia");
return ha;
}
if (ia.K == null) return ha;
var ja = "tr.percolacao_N1", ka = da.linhas(ja, null, "taxa máxima de aplicação");
if (!ka) return ha;
ka = ka.slice().sort(function (oa, pa) { return e(oa.percolacao_min_m, 0) - e(pa.percolacao_min_m, 0); });
var la = null;
for (var ma = 0; ma < ka.length; ma++) if (ia.K <= e(ka[ma].percolacao_min_m, 0) + 1e-9) { la = ka[ma]; break; }
var na = B(da, ja, null, null);
if (!la) {
ea.verif("disposicao", "taxa de percolação dentro da Tabela N.1", h(ia.K), e(ka[ka.length - 1].percolacao_min_m, 0), "min/m", false, ha.passos.concat(["acima da última coluna da Tabela N.1: não há taxa de aplicação"]), ja, na);
ea.aviso("erro", "solo com percolação de " + k(ia.K, 0) + " min/m: acima da Tabela N.1 — sumidouro e vala não se aplicam", ["disposicao"], { texto: "outra disposição (wetland, tanque de evapotranspiração — Anexos H e M), ou ligação à rede; o RT define" });
return ha;
}
ha.taxa = e(la.taxa_m3_m2_dia, null);
if (e(la.percolacao_min_m, 0) !== ia.K && ma > 0) ea.premissa("Tabela N.1 entre colunas", "percolação " + k(ia.K, 1) + " min/m → coluna de " + k(e(la.percolacao_min_m, 0), 0) + " min/m (a imediatamente maior: menor taxa, lado seguro; a norma não define interpolação)", "padrao_motor");
ha.passos.push("Tabela N.1: percolação " + k(ia.K, 1) + " min/m → coluna " + (ma === 0 ? "\"" + k(e(la.percolacao_min_m, 0), 0) + " ou menos\"" : k(e(la.percolacao_min_m, 0), 0) + " min/m") + " → taxa máxima " + k(ha.taxa, j) + " m³/m².dia (" + na + ")");
ea.param("taxa máxima de aplicação (Tabela N.1, " + k(e(la.percolacao_min_m, 0), 0) + " min/m)", ha.taxa, "m³/m².dia", ja, na);
if (la.impresso && v(la.impresso) !== ha.taxa) {
ea.aviso("aviso", "ERRATA SUSPEITA da NBR 17076:2024, Tabela N.1: a coluna de " + k(e(la.percolacao_min_m, 0), 0) + " min/m está impressa \"" + la.impresso + "\" (incoerente com a sequência decrescente); usado " + k(ha.taxa, j) + " m³/m².dia",
["disposicao"], { texto: "confirmar com a errata da ABNT; até lá vale o valor coerente com a tabela (o impresso daria área ~9 vezes menor)" });
}
return ha;
}
function S(ca, da, ea, fa) {
var ga = { status: "pendente", tipo: null, passos: [] };
if (da.status !== "ok") return ga;
var ha = ca.opcoes && ca.opcoes.disposicao === "vala" ? "vala" : "sumidouro";
if (ca.opcoes && ca.opcoes.disposicao) fa.premissa("disposição final", ha + " (escolha da entrada)", "entrada");
else fa.premissa("disposição final", "sumidouro (padrão; vala de infiltração por opcoes.disposicao)", "padrao_motor");
var ia = R(ca, ea, fa, ha);
ga.passos = ga.passos.concat(ia.passos); ga.K = ia.K;
if (ia.taxa == null) {
if (ia.K == null && !fa.avisos.some(function (la) { return la.gravidade === "erro" && la.texto.indexOf("acima da Tabela N") >= 0; })) {
fa.pend("entrada.infiltracao.ensaios", "sem o ENSAIO DE PERCOLAÇÃO no local (17076 Anexo N) não há taxa de aplicação: sumidouro e vala não podem ser dimensionados",
"disposição final", "fazer o ensaio de percolação (mínimo 3 pontos, Anexo N) e informar entrada.infiltracao.ensaios [{intervalo_min, rebaixamento_m}] ou percolacao_min_m");
fa.verif("disposicao", "área de infiltração (sumidouro/vala)", null, null, "m²", null, ["pendente: falta o ensaio de percolação"], null, "");
}
return ga;
}
ga.tipo = ha; ga.taxa = ia.taxa;
var ja = da.Qd_L / 1000, ka = ja / ia.taxa;
ga.passos.push("A = Q / taxa = " + k(ja, j) + " m³/dia / " + k(ia.taxa, j) + " = " + k(ka, 2) + " m²");
return ha === "sumidouro" ? T(ca, ga, ka, ea, fa) : U(ca, ga, ka, ea, fa);
}
function T(ca, da, ea, fa, ga) {
var ha = "tr.sumidouro_regras";
var ia = E(fa, ha, /^diametro interno minimo/, "sumidouro"), ja = E(fa, ha, /^profundidade maxima/, "sumidouro"), ka = E(fa, ha, /^numero de unidades/, "sumidouro");
var la = E(fa, ha, /^distancia entre paredes/, "sumidouro"), ma = E(fa, ha, /^distancia ao sistema de tratamento/, "sumidouro");
var na = E(fa, ha, /^distancia minima do fundo ao nivel/, "sumidouro"), oa = E(fa, ha, /^taxa de percolacao media de regiao nao arenosa/, "sumidouro"), pa = E(fa, ha, /^camada filtrante/, "sumidouro");
if (!ia || !ja || !ka) return da;
var qa = z(ia.valor), ra = z(ja.valor), sa = w(ka.valor), ta = sa[0], ua = sa[1] / 100;
ga.param("diâmetro interno mínimo do sumidouro", qa, "m", ha, B(fa, ha, null, ia));
ga.param("profundidade máxima do sumidouro", ra, "m", ha, B(fa, ha, null, ja));
ga.param("unidades em uso alternado", f(ka.valor), "-", ha, B(fa, ha, null, ka));
var va = ea * ua, wa = g(Math.max(qa, t(va, ra))), xa = g(u(va, wa));
da.n = ta; da.areaUnidade_m2 = h(va); da.diametro_m = wa; da.profundidadeUtil_m = xa;
da.espacamento_m = la ? z(la.valor) : null;
if (ma) { var ya = w(ma.valor); da.distanciaSistema_m = Math.max(ya[0] * wa, ya[1]); }
da.passos.push(ta + " sumidouros a " + k(ua * 100, 0) + "% (uso alternado — " + B(fa, ha, null, ka) + "): A por unidade = " + k(va, 2) + " m² (fundo + lateral abaixo da entrada)");
da.passos.push("A = π·D²/4 + π·D·H, com H ≤ " + k(ra) + " m → D = " + k(wa) + " m; H = (A − π·D²/4)/(π·D) = " + k(xa) + " m");
if (da.espacamento_m != null) da.passos.push("entre paredes dos sumidouros ≥ " + k(da.espacamento_m) + " m; do sistema de tratamento ≥ " + f(ma && ma.valor) + " m = " + k(da.distanciaSistema_m) + " m (" + B(fa, ha, null, la) + ")");
ga.verif("sumidouro", "profundidade útil ≤ máxima", xa, ra, "m", xa <= ra + 1e-9, da.passos.slice(), ha, B(fa, ha, null, ja));
ga.verif("sumidouro", "diâmetro interno mínimo", wa, qa, "m", wa >= qa - 1e-9, ["D = " + k(wa) + " m"], ha, B(fa, ha, null, ia), "min");
if (da.K != null && oa && pa && da.K < z(oa.valor)) {
ga.verif("sumidouro", "camada filtrante envolvente (região arenosa)", null, z(pa.valor), "m", null, ["percolação " + k(da.K, 0) + " min/m < " + k(z(oa.valor), 0) + " min/m: envolver o sumidouro com ≥ " + k(z(pa.valor)) + " m de solo com percolação > " + k(z(oa.valor), 0) + " min/m (" + B(fa, ha, null, pa) + ")"], ha, B(fa, ha, null, pa));
ga.aviso("aviso", "região arenosa: camada filtrante envolvente de " + k(z(pa.valor)) + " m em volta do sumidouro (17076 K.3.2)", ["sumidouro-1", "sumidouro-2"], { texto: "detalhar a camada filtrante no projeto e confirmar (opcoes.camadaFiltrante = true)" });
}
W(ca, da, xa, na, ha, fa, ga, "sumidouro");
da.status = "ok";
return da;
}
function U(ca, da, ea, fa, ga) {
var ha = "tr.vala_regras";
var ia = E(fa, ha, /^numero de valas em uso alternado/, "vala"), ja = E(fa, ha, /^largura minima/, "vala"), ka = E(fa, ha, /^comprimento maximo/, "vala");
var la = E(fa, ha, /^distancia entre eixos/, "vala"), ma = E(fa, ha, /^distancia minima do fundo ao lencol/, "vala");
if (!ia || !ka) return da;
var na = w(ia.valor), oa = na[0], pa = na[1] / 100, qa = z(ka.valor), ra = null, sa = null;
var ta = V();
if (ta && !(ca.opcoes && ca.opcoes.moldado)) { ra = ta.largura_m; sa = ta; }
else if (ja) { ra = z(ja.valor); ga.premissa("largura da vala", k(ra) + " m — " + f(ja.edicao_de_origem), "padrao_motor", ga.fonteDe(ha)); }
if (ra == null) { ga.pend(ha + "[largura]", "largura da vala não definida (a 17076 não fixa)", "vala", "informar a largura útil"); return da; }
ga.premissa("área de infiltração da vala", "só o fundo (as laterais abaixo do tubo, que a 17076 também conta, ficam a favor da segurança)", "padrao_motor");
var ua = ea * pa, va = ua / ra, wa = Math.ceil(va / qa - 1e-9), xa = g(va / wa);
da.n = oa; da.valasPorConjunto = wa; da.largura_m = ra; da.comprimentoVala_m = xa; da.espacamento_m = la ? z(la.valor) : null;
da.passos.push(oa + " conjuntos em uso alternado a " + k(pa * 100, 0) + "% (" + B(fa, ha, null, ia) + "): C = " + k(ua, 2) + " / " + k(ra) + " = " + k(va, 2) + " m → " + wa + " vala(s) de " + k(xa) + " m por conjunto (máximo " + k(qa) + " m cada); eixos a ≥ " + k(da.espacamento_m) + " m");
if (sa) {
da.modulo = sa; da.modulosPorVala = Math.ceil(xa / sa.comprimento_m - 1e-9);
da.passos.push("módulo " + sa.descricao + " (" + k(sa.largura_m) + " × " + k(sa.comprimento_m) + " m): " + da.modulosPorVala + " módulos por vala (" + sa.fonte + ")");
}
ga.verif("vala", "comprimento de cada vala ≤ máximo", xa, qa, "m", xa <= qa + 1e-9, da.passos.slice(), ha, B(fa, ha, null, ka));
W(ca, da, 0, ma, ha, fa, ga, "vala");
da.status = "ok";
return da;
}
function V() {
var ca = b("HidCatalogo", "./hidcatalogo.js");
if (!ca) return null;
var da = ca.porTipo("vala_infiltracao").concat(ca.porTipo("vala_de_infiltracao")), ea = null;
da.forEach(function (fa) {
var ga = fa.dim || {}; if (ea || ga.largura_total_mm == null) return;
ea = { descricao: fa.descricao, codigo: fa.codigo, largura_m: ga.largura_total_mm / 1000, comprimento_m: e(ga.comprimento_total_mm, 0) / 1000, altura_m: e(ga.altura_total_mm, 0) / 1000, fonte: ca.fonte(fa).texto };
});
return ea;
}
function W(ca, da, ea, fa, ga, ha, ia, ja) {
if (!fa) return;
var ka = z(fa.valor), la = e(ca.lencol && ca.lencol.profundidade_m, null), ma = e(ca.opcoes && ca.opcoes.profundidadeEntrada_m, null);
ia.param("distância mínima fundo → nível máximo do aquífero (" + ja + ")", ka, "m", ga, B(ha, ga, null, fa));
if (la == null || ma == null || ea == null) {
ia.verif(ja, "fundo a ≥ " + k(ka) + " m do lençol", null, ka, "m", null, ["pendente: " + (la == null ? "profundidade do lençol (sondagem) " : "") + (ma == null ? "profundidade da entrada (opcoes.profundidadeEntrada_m)" : "")], ga, B(ha, ga, null, fa));
ia.pend(la == null ? "entrada.lencol.profundidade_m" : "entrada.opcoes.profundidadeEntrada_m", "sem a profundidade do lençol e a da entrada não se confere a distância do fundo ao lençol", ja,
"informar entrada.lencol.profundidade_m (sondagem, nível máximo) e opcoes.profundidadeEntrada_m (geratriz inferior do tubo de chegada)");
return;
}
var na = ma + ea, oa = la - na;
ia.verif(ja, "fundo a ≥ " + k(ka) + " m do lençol", h(oa), ka, "m", oa >= ka - 1e-9,
["fundo a " + k(na) + " m de profundidade; lençol a " + k(la) + " m → distância " + k(oa) + " m"], ga, B(ha, ga, null, fa), "min");
}
function X(ca, da) {
var ea = l(ca), fa = l(da).trim();
if (!fa) return false;
if (ea === fa) return true;
var ga = fa.split(/\s+/);
if (ga.length > 1) return ga.every(function (ha) { return (" " + ea + " ").indexOf(" " + ha + " ") >= 0; });
return ea.split(" ")[0].replace(/s$/, "") === fa.replace(/s$/, "");
}
function Y(ca, da, ea, fa) {
var ga = "tr.afastamentos_17076", ha = [], ia = ea.linhas(ga, null, "afastamentos");
d(ia).forEach(function (oa) { ha.push({ unidade: "sistema de tratamento (tanque e filtro)", distancia_m: e(oa.distancia_m, null), alvos: oa.elemento, edicao: f(oa.edicao_de_origem) || B(ea, ga, null, null), fonte: fa.fonteDe(ga) }); });
if (da.tipo === "sumidouro") {
var ja = "tr.sumidouro_regras";
[[/^distancia a edificacoes/, "edificações"], [/^distancia a obstaculos/, "muros e obstáculos"], [/^distancia a taludes/, "taludes com inclinação acima de 20°"]].forEach(function (oa) {
var pa = E(ea, ja, oa[0], "afastamentos");
if (pa) ha.push({ unidade: "sumidouro", distancia_m: z(pa.valor), alvos: oa[1], edicao: B(ea, ja, null, pa), fonte: fa.fonteDe(ja) });
});
ha.push({ unidade: "sumidouro", distancia_m: d(ia).filter(function (oa) { return /^limites/.test(l(oa.elemento)); }).map(function (oa) { return e(oa.distancia_m, null); })[0], alvos: "limites do terreno", edicao: "NBR 17076:2024 5.1.2", fonte: fa.fonteDe(ga) });
ha.push({ unidade: "sumidouro", distancia_m: d(ia).filter(function (oa) { return /^pocos/.test(l(oa.elemento)); }).map(function (oa) { return e(oa.distancia_m, null); })[0], alvos: "poços freáticos", edicao: "NBR 17076:2024 5.1.2", fonte: fa.fonteDe(ga) });
}
if (da.tipo === "vala") {
var ka = E(ea, "tr.vala_regras", /^distancia minima aos pocos/, "afastamentos");
if (ka) ha.push({ unidade: "vala", distancia_m: z(ka.valor), alvos: "poços freáticos", edicao: B(ea, "tr.vala_regras", null, ka), fonte: fa.fonteDe("tr.vala_regras") });
ha.push({ unidade: "vala", distancia_m: d(ia).filter(function (oa) { return /^limites/.test(l(oa.elemento)); }).map(function (oa) { return e(oa.distancia_m, null); })[0], alvos: "limites do terreno", edicao: "NBR 17076:2024 5.1.2", fonte: fa.fonteDe(ga) });
}
ha = ha.filter(function (oa) { return oa.distancia_m != null; });
var la = ca.afastamentos || null, ma = ca.afastamentosPorUnidade || {};
ha.forEach(function (oa) {
var pa = null, qa = oa.unidade === "sumidouro" || oa.unidade === "vala" ? (ma[oa.unidade] || la) : la;
if (qa) Object.keys(qa).forEach(function (ra) { if (pa == null && X(oa.alvos, ra)) pa = e(qa[ra], null); });
oa.medido_m = pa;
oa.status = pa == null ? "pendente" : (pa >= oa.distancia_m - 1e-9 ? "ok" : "reprovado");
});
var na = ha.filter(function (oa) { return oa.medido_m == null; });
ha.filter(function (oa) { return oa.medido_m != null; }).forEach(function (oa) {
fa.verif("afastamentos", oa.unidade + " → " + oa.alvos, oa.medido_m, oa.distancia_m, "m", oa.status === "ok", ["medido " + k(oa.medido_m) + " m; mínimo " + k(oa.distancia_m) + " m (" + oa.edicao + ")"], oa.fonte ? oa.fonte.chave : null, oa.edicao, "min");
});
if (na.length) {
fa.verif("afastamentos", "afastamentos mínimos de implantação", null, null, "m", null, na.map(function (oa) { return oa.unidade + ": " + k(oa.distancia_m) + " m de " + oa.alvos + " (" + oa.edicao + ")"; }), ga, "");
fa.aviso("aviso", na.length + " afastamento(s) mínimo(s) não conferido(s) na implantação", ["tanque", "filtro", "disposicao"],
{ texto: "medir na implantação e informar entrada.afastamentos { \"limites\": m, \"construções\": m, \"ramal predial\": m, \"rede pública\": m, \"poços\": m, \"corpos de água\": m, \"árvores\": m, \"sumidouros\": m, \"edificações\": m, \"muros\": m, \"taludes\": m }" });
}
return ha;
}
function Z(ca, da, ea, fa) {
if (!(ca.opcoes && ca.opcoes.desinfeccao) || da.status !== "ok") return null;
var ga = "tr.desinfeccao_17076", ha = E(ea, ga, /^tempo de contato/, "desinfecção"), ia = E(ea, ga, /^cloro livre residual/, "desinfecção");
if (!ha) return null;
var ja = z(ha.valor), ka = da.Qd_L / (n * o), la = ka * ja, ma = { tempo_min: ja, V_L: h(la), cloro_mg_L: ia ? z(ia.valor) : null, passos: [] };
ma.passos.push("V = Qméd × t = " + k(ka, j) + " L/min × " + k(ja, 0) + " min = " + k(la, 1) + " L (" + B(ea, ga, null, ha) + ")" + (ia ? "; cloro livre residual ≥ " + k(ma.cloro_mg_L) + " mg/L após o contato" : ""));
fa.param("tempo de contato da desinfecção", ja, "min", ga, B(ea, ga, null, ha));
if (ia) fa.param("cloro livre residual mínimo", ma.cloro_mg_L, "mg/L", ga, B(ea, ga, null, ia));
return ma;
}
function _(ca, da, ea, fa, ga, ha, ia, ja) {
var ka = [];
for (var la = 0; la < ja; la++) {
var ma = ja > 1 ? "-" + (la + 1) : "";
if (ea.status === "ok") {
var na = { alvos: ["tanque", "tanque-alternativa-moldada"], id: "tanque" + ma, nome: "Tanque séptico" + (ja > 1 ? " " + (la + 1) : ""), tipo: "tanque_septico", sistema: "esgoto", linha: la,
param: { Vazao_m3_dia: ea.Q_L / 1000, TDH_dia: ea.T_d, Volume_extra_m3: (ea.V_L - ea.Q_L * ea.T_d) / 1000, Desnivel_ES: ea.desnivel_m || 0, Tampa_diametro: ea.tampa_m || 0, DN_tubo_guia: ea.dnTuboGuia || 0 } };
if (ea.folgaLaje_m != null) na.param.Altura_livre = ea.folgaLaje_m;
if (ga) {
na.forma = "cilindrica"; na.produto = ga; na.alvos = ["tanque"];
na.param.Diametro_produto = ga.diametro_m; na.param.Altura_produto = ga.altura_m; na.param.Cota_entrada_produto = ga.entrada_m; na.param.Cota_saida_produto = ga.saida_m;
na.param.DN_entrada = ga.dn || 0; na.param.DN_saida = ga.dn || 0; na.param.Profundidade_util = fa.profundidade_m || ea.hMin; na.param.Diametro_min = 0;
na.dims = { diametro_m: ga.diametro_m, altura_m: ga.altura_m };
} else if (fa.status === "ok") {
na.forma = fa.forma; na.param.Profundidade_util = fa.profundidade_m;
if (fa.forma === "cilindrica") { na.param.Diametro_min = fa.diametroMin_m; na.dims = { diametro_m: fa.diametro_m, profundidade_m: fa.profundidade_m, volume_m3: fa.volumeReal_m3 }; }
else { na.param.Largura_min = fa.larguraMin_m; na.param.Relacao_CL = fa.relacao; na.dims = { comprimento_m: fa.comprimento_m, largura_m: fa.largura_m, profundidade_m: fa.profundidade_m, volume_m3: fa.volumeReal_m3 }; }
}
if (na.forma) ka.push(na);
}
if (ha.status === "ok") {
ka.push({ alvos: ["filtro"], id: "filtro" + ma, nome: "Filtro anaeróbio" + (ja > 1 ? " " + (la + 1) : ""), tipo: "filtro_anaerobio", sistema: "esgoto", forma: "retangular", linha: la,
param: { Vazao_m3_dia: ea.Q_L != null ? ea.Q_L / 1000 : da.Qd_L / ja / 1000, TDH_dia: ha.Iv * ha.T_d, Volume_extra_m3: 0, Volume_min_m3: ha.Vmin_L / 1000, Profundidade_util: ha.hUtil_m, Relacao_CL: 1, Largura_min: 0, Fundo_falso: ha.fundoFalso_m, Desnivel_ES: ea.desnivel_m || 0 },
dims: { comprimento_m: ha.comprimento_m, largura_m: ha.largura_m, profundidade_m: ha.hUtil_m, volume_m3: ha.volumeReal_m3 } });
}
}
var oa = ia.taxa != null ? ia.taxa * 1000 : null;
if (ia.status === "ok" && ia.tipo === "sumidouro") {
for (var pa = 0; pa < ia.n; pa++) ka.push({ alvos: ["sumidouro", "disposicao"], id: "sumidouro-" + (pa + 1), nome: "Sumidouro " + (pa + 1), tipo: "sumidouro", sistema: "esgoto", forma: "sumidouro",
param: { Vazao_L_dia: ia.areaUnidade_m2 * oa, Coef_infiltracao: oa, Diametro: ia.diametro_m, Brita: 0 }, dims: { diametro_m: ia.diametro_m, profundidade_m: ia.profundidadeUtil_m },
espacamento_m: ia.espacamento_m, distanciaSistema_m: ia.distanciaSistema_m });
}
if (ia.status === "ok" && ia.tipo === "vala") {
for (var qa = 0; qa < ia.n; qa++) for (var ra = 0; ra < ia.valasPorConjunto; ra++) ka.push({ alvos: ["vala", "disposicao"], id: "vala-" + (qa + 1) + "-" + (ra + 1), nome: "Vala de infiltração " + (qa + 1) + "." + (ra + 1), tipo: "vala", sistema: "esgoto", forma: "vala", conjunto: qa + 1,
param: { Vazao_L_dia: oa * ia.largura_m * ia.comprimentoVala_m, Coef_infiltracao: oa, Largura: ia.largura_m, N_valas: 1 },
dims: { comprimento_m: ia.comprimentoVala_m, largura_m: ia.largura_m }, espacamento_m: ia.espacamento_m });
}
return ka;
}
function $(ca) {
var da = ca || {}, ea = c(), fa = D("tratamento", da.ctx || ea.contexto()), ga = fa.ctx;
var ha = I(da, ga, fa);
var ia = ha.status === "ok" ? J(da, ha, ga, fa) : 1;
var ja = K(da, ha, ia, ga, fa);
var ka = N(da, ja, ia, ga, fa);
var la = da.opcoes && da.opcoes.formaTanque === "cilindrica" ? "cilindrica" : "prismatica";
var ma = L(ja, la, ga, fa, ka ? "tanque-alternativa-moldada" : "tanque");
var na = P(da, ha, ja, ia, ga, fa);
var oa = S(da, ha, ga, fa);
var pa = Y(da, oa, ga, fa);
var qa = Z(da, ha, ga, fa);
var ra = _(da, ha, ja, ma, ka, na, oa, ia);
return fa.fechar({ contribuicao: ha, linhasParalelas: ia, tanque: { calculo: ja, geometria: ma, produto: ka }, filtro: na, disposicao: oa, afastamentos: pa, desinfeccao: qa, unidades: ra });
}
function aa(ca, da) {
if (!ca || ca.tipo !== "trocarTipo" || ca.para !== "ete") return null;
var ea = b("HidETE", "./hidete.js");
if (!ea) return null;
var fa = JSON.parse(JSON.stringify(ca.entrada || {}));
if (da) fa.ctx = da;
return ea.calcular(fa);
}
var ba = {
VERSAO: 1, calcular: $, executarAcao: aa, OCUPACAO_DO_USO: F,
util: { numerosBR: w, numeroBR: v, faixa: x, naFaixa: y, celula: z, edicaoDe: B, novoRes: D, linhaItem: E,
fmt: k, teto2: g, r2: h, r3: i, semAcento: l, areaCirculo: r, diametroDaArea: s,
S_POR_DIA: m, H_POR_DIA: n, MIN_POR_H: o, S_POR_H: p, CM_POR_M: q, produtos: M }
};
a.HidTrat = ba;
if (typeof module !== "undefined" && module.exports) module.exports = ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
