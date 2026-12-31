/*RA:ab82f2b419681240039844f3e4acd016:5dd511a8fa637fb6147d267af42bc7bf*/
(function (a) {
"use strict";
function b(ya) { return Array.isArray(ya) ? ya : []; }
function c(ya) { return typeof ya === "number" && isFinite(ya); }
function d(ya) { var za = Number(ya); return ya !== null && ya !== "" && isFinite(za) ? za : null; }
function e(ya) { return Math.round(ya * 10) / 10; }
function f(ya) { return Math.round(ya); }
function g(ya, za) { if (!c(ya)) return "—"; var Aa = za == null ? 1 : za; return ya.toFixed(Aa).replace(".", ","); }
var h = 3.412141633, i = 12000;
var j = 287.042, k = 0.621945, l = 1.607858, m = 273.15;
var n = 1.006, o = 1.86, p = 2501, q = 2.326, r = 4.186;
var s = -5.8002206e3, t = 1.3914993, u = -4.8640239e-2, v = 4.1764768e-5, w = -1.4452093e-8, x = 6.5459673;
function y(ya) { return 101.325 * Math.pow(1 - 2.25577e-5 * (ya || 0), 5.2559); }
function z(ya) { var za = ya + m; return Math.exp(s / za + t + u * za + v * za * za + w * za * za * za + x * Math.log(za)) / 1000; }
function A(ya, za, Aa) { var Ba = za / 100 * z(ya); return k * Ba / (Aa - Ba); }
function B(ya, za, Aa) {
var Ba = z(za), Ca = k * Ba / (Aa - Ba);
return ((p - q * za) * Ca - n * (ya - za)) / (p + o * ya - r * za);
}
function C(ya, za, Aa) { return Aa * 1000 / (j * (ya + m) * (1 + l * za)); }
function D(ya, za, Aa, Ba) { return za * (ya / 3600) * (n + o * Aa) * Ba * 1000; }
function E(ya, za, Aa) { return za * (ya / 3600) * p * Aa * 1000; }
var F = 180 / Math.PI, G = 360, H = 90;
function I(ya, za, Aa) { var Ba = Math.atan2(ya, -za) * F + (Number(Aa) || 0); Ba = Ba % G; return Ba < 0 ? Ba + G : Ba; }
function J(ya) { return ya * h; }
function K(ya) { return ya / h; }
function L(ya) { return ya / i; }
var M = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
function N(ya) { var za = G / M.length; return M[Math.round(((ya % G) + G) % G / za) % M.length]; }
var O = { S: ["N", "NO", "O", "SO"], N: ["S", "SO", "O", "NO"] };
function P(ya) { var za = String(ya == null ? "" : ya).trim(); return /^N\b|\sN$/i.test(za) ? "N" : (/^S\b|\sS$/i.test(za) ? "S" : null); }
function Q(ya) {
var za = String(ya == null ? "" : ya), Aa = [], Ba;
var Ca = /(^|[^\w.,])(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(?![\w])/g;
while ((Ba = Ca.exec(za))) Aa.push(Number(Ba[2].replace(/\./g, "") + (Ba[3] ? "." + Ba[3] : "")));
return Aa;
}
function R(ya, za) {
var Aa = String(ya == null ? "" : ya), Ba = new RegExp("(^|[^\\w.,])(\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,(\\d+))?\\s*(?=" + za.source + ")", "gi"), Ca = Ba.exec(Aa);
return Ca ? Number(Ca[2].replace(/\./g, "") + (Ca[3] ? "." + Ca[3] : "")) : null;
}
function S(ya, za, Aa, Ba, Ca, Da) {
var Ea = ya.linhas(za, Aa || null, Da);
if (!Ea) return null;
var Fa = Ea.filter(function (Ga) { return Ca.test(String(Ga[Ba] || "")); })[0];
if (!Fa) { ya.pendencia(za + "[" + Ba + "~" + Ca.source + "]", "linha não encontrada pelo rótulo em " + za + " — o texto da fonte mudou?", Da); return null; }
return Fa;
}
function T(ya, za, Aa) {
var Ba = U(ya, za) || {}, Ca = {}; Object.keys(Ba).forEach(function (Da) { Ca[Da] = Ba[Da]; });
if (Aa && Aa.fonte_url && /^https?:/.test(Aa.fonte_url)) Ca.url = Aa.fonte_url;
if (Aa && Aa.pagina_ou_secao && !/^idem$/i.test(Aa.pagina_ou_secao)) Ca.pagina = Aa.pagina_ou_secao;
if (Aa && Aa.fabricante) Ca.doc = Aa.fabricante + " — " + (Aa.pagina_ou_secao || "") + (Ca.url === Ba.url ? " (" + (Ba.doc || "") + ")" : "");
return Ca;
}
function U(ya, za, Aa) { var Ba = ya.consulta(za, null, Aa || null); return Ba && Ba.ok ? Ba.fonte : null; }
var V = ", revogada pela RDC 886/2024";
var W = { "04": ["tbs_04pct", "tbu_coinc_04pct"], "1": ["tbs_1pct", "tbu_coinc_1pct"], "2": ["tbs_2pct", "tbu_coinc_2pct"] };
var X = { "04": ["tbs_04pct", "tbuc_04pct"], "1": ["tbs_1pct", "tbuc_1pct"], "2": ["tbs_2pct", "tbuc_2pct"] };
var Y = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
function Z(ya) { return String(ya == null ? "" : ya).toLowerCase().replace(/[áàâãéêíóôõúüç]/g, function (za) { return Y[za]; }).replace(/[^a-z0-9]+/g, " ").trim(); }
function _(ya, za, Aa) {
var Ba = za.linhas("cl.nbr16401_1.condicoes_externas", null, Aa);
if (!Ba) return null;
var Ca = ya.cidade ? Z(ya.cidade) : null, Da = Z(ya.estacao), Ea = ya.aeroporto ? Z(ya.aeroporto) : null;
var Fa = Ba.filter(function (Ga) { var Ha = Z(Ga.cidade); return Ca ? Ha === Ca : (Da && (Da === Ha || Da.indexOf(Ha + " ") === 0)); });
if (Ea) Fa = Fa.filter(function (Ga) { return Z(Ga.local).indexOf(Ea) >= 0; }).concat(Fa.filter(function (Ga) { return Z(Ga.local).indexOf(Ea) < 0; }));
return Fa[0] || null;
}
function $(ya, za) { return ya.critico ? "critico" : (za === "comercial" ? "comercial" : "residencial"); }
function aa(ya, za, Aa, Ba) {
ya = ya || {}; za = za || {}; Ba = Ba || {};
var Ca = [], Da = [], Ea = { externa: null, interna: null, premissas: Ca, verificacoes: Da, ok: true };
var Fa = "condições externas de projeto";
var Ga = $(ya, Ba.edificacao), Ha = Aa.consulta("cl.nbr16401_1.frequencia_projeto", { aplicacao: Ga }, "percentil", Fa);
var Ia = Ha.ok ? String(Ha.valor) : null, Ja = W[ya.percentil] ? String(ya.percentil) : (Ia || "1");
if (!W[ya.percentil]) Ca.push({ item: "percentil das condições externas", valor: Ja + " % — " + (Ha.ok ? Ha.linha.texto + " (NBR 16401-1:2024 5.1.1.1)" : "padrão do motor (tabela de frequência sem fonte)"), origem: Ha.ok ? "norma" : "padrao_motor", fonte: Ha.ok ? Ha.fonte : null });
if (Ha.ok && Ha.linha.obrigatorio === true && Ja !== Ia) {
Da.push({ alvo: "local", nome: "percentil das condições externas em projeto crítico (NBR 16401-1 5.1.1.1 a)", valor: Ja, limite: Ia, unidade: "%", eta: null, ok: false, status: "reprovado",
passos: ["projeto crítico: " + Ha.linha.texto + "; informado " + Ja + " %"], fonte: Ha.fonte });
}
var Ka = ya.fonte === "tmyx" ? null : _(ya, Aa, Fa);
if (Ka && Ka.defeito) {
Aa.pendencia("cl.nbr16401_1.condicoes_externas[" + Ka.cidade + "]", Ka.defeito, Fa); Ka = null; Ea.ok = false;
}
if (Ka) {
var La = X[Ja], Ma = d(Ka[La[0]]), Na = d(Ka[La[1]]), Oa = d(Ka.pressao_kpa), Pa = d(Ka.dtbs_diaria_c);
if (Ma == null || Na == null || Oa == null) { Aa.pendencia("cl.nbr16401_1.condicoes_externas[" + Ka.cidade + "]." + La.join(","), "coluna vazia na linha da cidade", Fa); Ea.ok = false; }
else {
var Qa = U(Aa, "cl.nbr16401_1.condicoes_externas", "cidade");
Ea.externa = { fonteCondicoes: "nbr16401_1", cidade: Ka.cidade, uf: Ka.uf, aeroporto: Ka.local, estacao: ya.estacao || null, percentil: Ja,
hemisferio: P(Ka.latitude), latitude: Ka.latitude, tbs_C: Ma, tbu_C: Na, altitude_m: d(Ka.elevacao_m), amplitude_C: Pa, p_kPa: Oa,
fonte: Qa, declaracao: "condições externas de projeto da ABNT NBR 16401-1:2024, Anexo A (" + Ka.cidade + "/" + Ka.uf + ", " + Ka.local + ", " + Ja + " %: tbs " + g(Ma) + " °C, tbu coincidente " + g(Na) + " °C, " + g(Oa, 2) + " kPa)" +
(ya.estacao ? "; o arquivo TMYx da estação " + ya.estacao + " só dá o perfil horário e a radiação" : "") };
Ea.externa.W = B(Ma, Na, Oa);
Ea.externa.tem_C = Pa != null ? Ma - Pa / 2 : null;
}
} else if (!ya.estacao) { Aa.pendencia("local.estacao", "cidade/estação climática não informada (entrada.local.cidade ou .estacao)", Fa); Ea.ok = false; }
else {
var Ra = Aa.consulta("cl.condicoes_externas_mg_ashrae_tmyx", { estacao: ya.estacao }, W[Ja][0], Fa);
var Sa = Aa.consulta("cl.condicoes_externas_mg_ashrae_tmyx", { estacao: ya.estacao }, W[Ja][1], Fa);
if (Ra.ok && Sa.ok) {
var Ta = d(Ra.linha.altitude_m), Ua = y(Ta || 0), Va = d(Ra.linha.amplitude_diaria_verao_c);
Ea.externa = { fonteCondicoes: "tmyx", estacao: ya.estacao, percentil: Ja, hemisferio: P(Ra.linha.latitude), latitude: Ra.linha.latitude, tbs_C: d(Ra.valor), tbu_C: d(Sa.valor), altitude_m: Ta, amplitude_C: Va, p_kPa: Ua,
fonte: Ra.fonte, declaracao: "condições externas calculadas de arquivo climático TMYx (Climate.OneBuilding, método ASHRAE): a cidade não está no Anexo A da NBR 16401-1:2024 transcrito" + (ya.fonte === "tmyx" ? " (forçado: local.fonte = tmyx)" : "") + " — 16401-1 5.1.1.3 manda adotar a cidade listada de clima mais próximo: decisão do RT" };
Ea.externa.W = B(Ea.externa.tbs_C, Ea.externa.tbu_C, Ua);
Ea.externa.tem_C = c(Va) ? Ea.externa.tbs_C - Va / 2 : null;
} else Ea.ok = false;
}
var Wa = Ea.externa ? Ea.externa.p_kPa : y(d(ya.altitude_m) || 0);
var Xa = d(za.tbs_C), Ya = d(za.ur_pct), Za = "entrada";
if (Xa == null || Ya == null) {
var _a = S(Aa, "cl.ar_exterior_re9_2003", null, "parametro", /bulbo seco - verão/i, "condição interna (TBS)");
var $a = S(Aa, "cl.ar_exterior_re9_2003", null, "parametro", /Umidade relativa - verão/i, "condição interna (UR)");
var ab = _a ? Q(_a.valor) : [], bb = $a ? Q($a.valor) : [];
if (Xa == null && ab.length >= 2) { Xa = (ab[0] + ab[1]) / 2; Ca.push({ item: "TBS interna", valor: g(Xa) + " °C = centro da faixa de verão " + ab[0] + " a " + ab[1] + " °C (critério da RE 9/2003 " + _a.item + V + ")", origem: "norma" }); }
if (Ya == null && bb.length >= 2) { Ya = (bb[0] + bb[1]) / 2; Ca.push({ item: "UR interna", valor: g(Ya) + " % = centro da faixa de verão " + bb[0] + " a " + bb[1] + " % (critério da RE 9/2003 " + $a.item + V + ")", origem: "norma" }); }
Za = "norma";
}
if (Xa == null || Ya == null) { Ea.ok = false; if (Xa == null) Aa.pendencia("interno.tbs_C", "TBS interna sem entrada e sem faixa legível na fonte", "condição interna"); if (Ya == null) Aa.pendencia("interno.ur_pct", "UR interna sem entrada e sem faixa legível na fonte", "condição interna"); }
else Ea.interna = { tbs_C: Xa, ur_pct: Ya, W: A(Xa, Ya, Wa), origem: Za };
return Ea;
}
var ba = { escritorio: 1, loja: 1, reuniao: 1, restaurante: 1, escola: 1, hotel: 1 };
var ca = {
"cl.pessoas.calor": { coluna: "atividade", porUso: { dormitorio: "sentado_repouso", sala: "sentado_trabalho_leve", reuniao: "sentado_trabalho_leve", escritorio: "sentado_trabalho_leve",
hotel: "sentado_trabalho_leve", outro: "sentado_trabalho_leve", loja: "em_pe_andando_devagar", cozinha: "em_pe_andando_devagar", restaurante: "trabalho_moderado", escola: "sentado_trabalho_leve" } },
"cl.ocupacao.densidade": { coluna: "uso", porUso: { dormitorio: "dormitorio", escritorio: "escritorio", loja: "loja", restaurante: "restaurante", escola: "educacao_fundamental_medio", hotel: "hospedagem" } },
"cl.iluminacao.densidade": { coluna: "uso", porUso: { dormitorio: "dormitorio", sala: "sala", escritorio: "escritorio", reuniao: "reuniao", cozinha: "cozinha", loja: "loja",
hotel: "dormitorio_hotel", escola: "sala_aula", banheiro: "banheiro", circulacao: "circulacao", servico: "lavanderia", deposito: "deposito" } },
"cl.equipamentos.densidade": { coluna: "uso", porUso: { escritorio: "escritorio", reuniao: "escritorio", loja: "loja", restaurante: "restaurante", escola: "educacional", hotel: "hospedagem", sala: "sala" } },
"cl.infiltracao": { coluna: "uso", porEdificacao: { residencial: { uso: "residencial", construcao: "moderada" }, comercial: { uso: "comercial", construcao: "media" } } },
"cl.duto.velocidade_maxima": { coluna: "uso", porUso: { dormitorio: "residencial", sala: "residencial", cozinha: "residencial", escritorio: "publico", reuniao: "publico",
loja: "publico", escola: "publico", restaurante: "publico", hotel: "publico", outro: "publico" } },
"cl.carga_por_m2_ashrae_pocket": { coluna: "ocupacao", porUso: { residencial: "Residências", apartamento: "Apartamentos", hotel: "Hotel - dormitórios", escritorio: "Escritórios",
reuniao: "Escritórios", escola: "Escolas", loja: "Lojas/Shoppings", restaurante: "Restaurantes" } }
};
function da(ya, za) { var Aa = ca[ya]; return Aa && Aa.porUso && Object.prototype.hasOwnProperty.call(Aa.porUso, za) ? Aa.porUso[za] : null; }
var ea = ca["cl.pessoas.calor"].porUso, fa = ca["cl.carga_por_m2_ashrae_pocket"].porUso;
function ga(ya, za) { return za === "comercial" ? false : !ba[ya.uso]; }
function ha(ya, za, Aa, Ba, Ca) { var Da = ya.consulta(za, Aa, Ba, Ca); return Da.ok ? { v: d(Da.valor), linha: Da.linha, fonte: Da.fonte } : null; }
function ia(ya, za) { if (a[ya]) return a[ya]; if (typeof require === "function") { try { return require(za); } catch (Aa) {} } return null; }
function ja(ya) { if (d(ya.azimute) != null) return { v: d(ya.azimute), dito: null }; var za = M.indexOf(ya.orientacao); return za < 0 ? null : { v: za * G / M.length, dito: "azimute " + (za * G / M.length) + "° = centro do setor " + ya.orientacao + " (o ambiente não trouxe o azimute)" }; }
function ka(ya, za, Aa, Ba) {
Ba = Ba || {};
var Ca = [], Da = za && za.externa, Ea = za && za.interna, Fa = "carga de " + (ya.nome || ya.id);
function Ga(Hb, Ib) { var Jb = { tipo: Hb, alvo: Ib, sensivel_W: 0, latente_W: 0, passos: [], fonte: null, status: "ok", pendencias: [] }; Ca.push(Jb); return Jb; }
function Ha(Hb, Ib) { Hb.status = "pendente"; Hb.pendencias.push(Ib); }
function Ia(Hb, Ib) { Ha(Hb, Ib); Aa.pendencia(Ib, "componente " + Hb.tipo + " sem valor: " + Ib, Fa); }
var Ja = Da && Ea ? Da.tbs_C - Ea.tbs_C : null;
var Ka = ia("ClimSolar", "./climsolar.js"), La = ia("ClimClima", "./climclima.js");
var Ma = Ba.clima !== undefined ? Ba.clima : (Da && La && La.obter ? La.obter(Da.estacao) : null);
var Na = Ba.metodoEnvoltoria !== "dte" && !!(Ka && Ma && Da && Ea);
var Oa = [], Pa = [], Qa = [], Ra = [];
if (!Na && Ba.metodoEnvoltoria !== "dte" && Da && (b(ya.paredes).some(function (Hb) { return Hb.externa; }) || b(ya.vidros).length || ya.cobertura)) {
if (!Ka || (!La && Ba.clima === undefined)) Aa.pendencia("clima.motor", "o motor solar (js/climsolar.js) ou os dados climáticos (js/climclima.js) não foram carregados nesta tela: paredes, cobertura e vidros ficaram pela tabela de DTE/ganho solar, sem fonte — recarregar a página; persistindo, avisar o suporte", Fa);
else Aa.pendencia("clima.estacao[" + Da.estacao + "]", "sem dado climático horário (TMYx) para a estação " + Da.estacao + ": paredes, cobertura e vidros ficam pela tabela de DTE/ganho solar, que não tem fonte — informar uma cidade com dado climático (Clima › Local)", Fa);
}
function Sa(Hb, Ib, Jb) {
if (d(Jb.alfa) != null) { Hb.passos.push("α = " + g(d(Jb.alfa), 2) + (d(Jb.eps) != null ? ", ε = " + g(d(Jb.eps), 2) : ", ε não informado (sem perda de onda longa)") + " (entrada)"); return { alfa: d(Jb.alfa), eps: d(Jb.eps) }; }
var Kb = Jb.superficie || ("referencia_" + Ib), Lb = ha(Aa, "cl.solar.absortancia", { superficie: Kb }, "alfa_a", Fa);
if (!Lb || Lb.v == null) { Ha(Hb, "cl.solar.absortancia"); return null; }
var Mb = d(Lb.linha.emissividade_de), Nb = d(Lb.linha.alfa_de);
Hb.passos.push("α = " + g(Lb.v, 2) + (Nb != null && Nb !== Lb.v ? " (maior da faixa " + g(Nb, 2) + "–" + g(Lb.v, 2) + ")" : "") + ", ε = " + (Mb == null ? "— (a fonte não dá: sem perda de onda longa, lado seguro)" : g(Mb, 2) + (d(Lb.linha.emissividade_a) !== Mb ? " (menor da faixa)" : "")) +
" — " + (Jb.superficie ? Jb.superficie : "acabamento não informado: referência INI-C (premissa)"));
Hb.fonte = Hb.fonte || Lb.fonte; return { alfa: Lb.v, eps: Mb };
}
function Ta(Hb, Ib) {
var Jb = ha(Aa, "cl.solar.resistencia_superficial", { direcao_fluxo: Ib === "cobertura" ? "descendente" : "horizontal" }, "rse_m2k_w", Fa);
if (!Jb || Jb.v == null) { Ha(Hb, "cl.solar.resistencia_superficial"); return null; }
return Jb.v;
}
function Ua(Hb, Ib, Jb, Kb, Lb, Mb) {
var Nb = Ib === "cobertura" ? { v: d(Jb.azimute) || 0, dito: d(Jb.inclinacao_graus) > 0 && d(Jb.azimute) == null ? "cobertura inclinada sem azimute: tomado 0° (norte)" : null } : ja(Jb);
var Ob = Sa(Hb, Ib, Jb), Pb = Ta(Hb, Ib), Qb = Jb.amortecimento || {};
var Rb = d(Qb.f) != null || d(Qb.atraso_h) != null, Sb = String(Qb.fonte == null ? "" : Qb.fonte).trim();
if (Rb && !Sb) { Hb.passos.push("amortecimento informado SEM fonte: ignorado (f = 1, φ = 0, lado seguro) — informar amortecimento.fonte"); Qa.push({ alvo: Hb.alvo, texto: "amortecimento de " + Hb.tipo + " " + Hb.alvo + " informado sem fonte: ignorado (f = 1, φ = 0)" }); Qb = {}; }
else if (Rb) { Hb.passos.push("amortecimento informado pelo RT: f = " + g(d(Qb.f) == null ? 1 : d(Qb.f), 2) + ", atraso " + (d(Qb.atraso_h) || 0) + " h — fonte: " + Sb); Ra.push({ item: "amortecimento de " + Hb.tipo + " " + Hb.alvo, valor: "informado pelo RT: f = " + g(d(Qb.f) == null ? 1 : d(Qb.f), 2) + ", atraso " + (d(Qb.atraso_h) || 0) + " h (fonte: " + Sb + ")", origem: "entrada" }); }
if (!Nb) Ha(Hb, "ambiente.paredes[" + Jb.id + "].azimute");
if (Nb && Nb.dito) Hb.passos.push(Nb.dito);
if (Kb != null && Lb != null && Ob && Pb != null && Nb) Oa.push({ comp: Hb, tipo: Ib, id: Hb.alvo, U: Kb, A: Lb, inclinacao: Mb, azimute: Nb.v, alfa: Ob.alfa, eps: Ob.eps, Rse: Pb, f: d(Qb.f), atraso_h: d(Qb.atraso_h) });
}
function Va(Hb, Ib, Jb, Kb) {
var Lb = ha(Aa, "cl.componentes.dte", { elemento: Ib, tipo: Jb || "padrao", orientacao: Kb }, "dte_k", Fa);
if (!Lb || Lb.v == null) { Ha(Hb, "cl.componentes.dte"); return null; }
var Mb = Lb.v, Nb = d(Lb.linha.ti_ref_c), Ob = d(Lb.linha.tem_ref_c);
if (Nb != null && Ob != null && Ea && Da && c(Da.tem_C)) {
var Pb = (Nb - Ea.tbs_C) + (Da.tem_C - Ob);
Hb.passos.push("DTE " + Kb + " = " + g(Mb) + " + (" + g(Nb) + " − " + g(Ea.tbs_C) + ") + (" + g(Da.tem_C) + " − " + g(Ob) + ") = " + g(Mb + Pb) + " K");
Mb += Pb;
} else Hb.passos.push("DTE " + Kb + " = " + g(Mb) + " K (sem correção: a tabela não traz a referência)");
Hb.fonte = Lb.fonte; return Mb;
}
function Wa(Hb, Ib, Jb, Kb) {
if (d(Kb) != null) { Hb.passos.push("U = " + g(d(Kb), 2) + " W/(m²·K) (entrada)"); return d(Kb); }
var Lb = ha(Aa, "cl.componentes.u", { elemento: Ib, tipo: Jb || "padrao" }, "u_w_m2k", Fa);
if (!Lb || Lb.v == null) { Ha(Hb, "cl.componentes.u"); return null; }
Hb.passos.push("U = " + g(Lb.v, 2) + " W/(m²·K) (" + Ib + ", " + (Jb || "padrão") + ")"); Hb.fonte = Hb.fonte || Lb.fonte; return Lb.v;
}
b(ya.paredes).forEach(function (Hb) {
if (!Hb.externa) return;
var Ib = d(Hb.areaLiquida_m2) != null ? d(Hb.areaLiquida_m2) : d(Hb.area_m2);
var Jb = Ga("parede", Hb.id), Kb = Wa(Jb, "parede", Hb.tipo, Hb.U);
if (Na) { Ua(Jb, "parede", Hb, Kb, Ib, H); return; }
var Lb = Va(Jb, "parede", Hb.tipo, Hb.orientacao);
if (Kb != null && Lb != null && Ib != null) { Jb.sensivel_W = Kb * Ib * Lb; Jb.passos.push("Q = U·A·DTE = " + g(Kb, 2) + " × " + g(Ib, 2) + " × " + g(Lb) + " = " + g(Jb.sensivel_W) + " W"); }
});
if (ya.cobertura && d(ya.cobertura.area_m2) > 0) {
var Xa = Ga("cobertura", ya.id), Ya = Wa(Xa, "cobertura", ya.cobertura.tipo, ya.cobertura.U);
if (Na) {
var Za = d(ya.cobertura.inclinacao_graus) || 0;
if (d(ya.cobertura.inclinacao_graus) == null) Xa.passos.push("cobertura tomada HORIZONTAL (o modelo não dá a inclinação do telhado: premissa)");
Ua(Xa, "cobertura", ya.cobertura, Ya, d(ya.cobertura.area_m2), Za);
} else {
var _a = Va(Xa, "cobertura", ya.cobertura.tipo, "H");
if (Ya != null && _a != null) { Xa.sensivel_W = Ya * ya.cobertura.area_m2 * _a; Xa.passos.push("Q = " + g(Ya, 2) + " × " + g(ya.cobertura.area_m2, 2) + " × " + g(_a) + " = " + g(Xa.sensivel_W) + " W"); }
}
}
b(ya.vidros).forEach(function (Hb) {
var Ib = d(Hb.area_m2); if (!(Ib > 0)) return;
var Jb = Ga("vidro_solar", Hb.id), Kb = d(Hb.fatorSolar);
if (Kb != null) Jb.passos.push("FS = " + g(Kb, 2) + " (entrada / produto)");
else { var Lb = ha(Aa, "cl.vidro.fator_solar", { tipo: Hb.tipo || "padrao" }, "fs", Fa); if (Lb && Lb.v != null) { Kb = Lb.v; Jb.fonte = Lb.fonte; Jb.passos.push("FS = " + g(Kb, 2) + " (" + (Hb.tipo || "padrão") + ")"); } else Ha(Jb, "cl.vidro.fator_solar"); }
var Mb;
if (Na) {
Mb = Ga("vidro_conducao", Hb.id);
var Nb = Wa(Mb, "vidro", Hb.tipo, Hb.U), Ob = ja(Hb);
if (!Ob) Ha(Jb, "ambiente.vidros[" + Hb.id + "].azimute");
else if (Ob.dito) Jb.passos.push(Ob.dito);
if (Hb.beiral && !(d(Hb.altura_m) > 0)) Jb.passos.push("beiral informado sem a altura da janela: sombra NÃO considerada (lado seguro)");
if ((Kb != null && Ob) || Nb != null) Pa.push({ cs: Jb, semSol: !(Kb != null && Ob), ck: Nb == null ? null : Mb, id: Hb.id, A: Ib, FS: Kb != null && Ob ? Kb : 0, U: Nb, inclinacao: H, azimute: Ob ? Ob.v : 0, altura_m: d(Hb.altura_m), beiral: Hb.beiral || null });
return;
}
var Pb = ha(Aa, "cl.vidro.ganho_solar", { orientacao: Hb.orientacao }, "w_m2", Fa), Qb = 1;
if (!Pb || Pb.v == null) Ha(Jb, "cl.vidro.ganho_solar");
else { Jb.fonte = Pb.fonte; if (d(Pb.linha.fcr) != null) Qb = d(Pb.linha.fcr); else Jb.passos.push("FCR = 1 (a tabela não traz o fator de carga de resfriamento: sem amortecimento, conservador)"); }
if (Kb != null && Pb && Pb.v != null) { Jb.sensivel_W = Ib * Kb * Pb.v * Qb; Jb.passos.push("Q = A·FS·G·FCR = " + g(Ib, 2) + " × " + g(Kb, 2) + " × " + g(Pb.v) + " × " + g(Qb, 2) + " = " + g(Jb.sensivel_W) + " W (" + Hb.orientacao + ")"); }
Mb = Ga("vidro_conducao", Hb.id);
var Rb = Wa(Mb, "vidro", Hb.tipo, Hb.U);
if (Rb != null && Ja != null) { Mb.sensivel_W = Rb * Ib * Ja; Mb.passos.push("Q = U·A·ΔT = " + g(Rb, 2) + " × " + g(Ib, 2) + " × " + g(Ja) + " = " + g(Mb.sensivel_W) + " W"); }
else if (Ja == null) Ha(Mb, "condicoes");
});
var $a = null;
if (Na && (Oa.length || Pa.length)) {
$a = Ka.envoltoria({ clima: Ma, tbsAnual: Da.tbs_C, ti: Ea.tbs_C, meses: Ba.meses,
opacos: Oa.map(function (Hb) { return { tipo: Hb.tipo, id: Hb.id, U: Hb.U, A: Hb.A, inclinacao: Hb.inclinacao, azimute: Hb.azimute, alfa: Hb.alfa, eps: Hb.eps, Rse: Hb.Rse, f: Hb.f, atraso_h: Hb.atraso_h }; }),
vidros: Pa.map(function (Hb) { return { id: Hb.id, A: Hb.A, FS: Hb.FS, U: Hb.U, inclinacao: Hb.inclinacao, azimute: Hb.azimute, altura_m: Hb.altura_m, beiral: Hb.beiral }; }) });
var ab = Ma.fonte ? { chave: "clima.tmyx", doc: Ma.fonte.doc, url: Ma.fonte.url, pagina: Ma.fonte.pagina, tipo: Ma.fonte.tipo } : null;
if (!$a.ok) {
Oa.forEach(function (Hb) { Ia(Hb.comp, "clima[" + Da.estacao + "]." + $a.faltam.join(",")); });
Pa.forEach(function (Hb) { Ia(Hb.cs, "clima[" + Da.estacao + "]." + $a.faltam.join(",")); if (Hb.ck) Ha(Hb.ck, "clima"); });
} else {
var bb = {}; $a.componentes.forEach(function (Hb) { bb[Hb.tipo + "|" + Hb.alvo] = Hb; });
Oa.forEach(function (Hb) { var Ib = bb[Hb.tipo + "|" + Hb.id]; Hb.comp.sensivel_W = Ib.W; Hb.comp.passos = Hb.comp.passos.concat(Ib.passos); Hb.comp.fonte = Hb.comp.fonte || ab; Hb.comp.solar = { tsa_C: Ib.tsa, It_Wm2: Ib.It }; });
Pa.forEach(function (Hb) {
var Ib = bb["vidro_solar|" + Hb.id]; if (!Hb.semSol) { Hb.cs.sensivel_W = Ib.W; Hb.cs.passos = Hb.cs.passos.concat(Ib.passos); Hb.cs.fonte = Hb.cs.fonte || ab; Hb.cs.solar = { It_Wm2: Ib.It }; }
var Jb = bb["vidro_conducao|" + Hb.id]; if (Hb.ck && Jb) { Hb.ck.sensivel_W = Jb.W; Hb.ck.passos = Hb.ck.passos.concat(Jb.passos); }
});
}
}
var cb = d(ya.pessoas), db = Ga("pessoas", ya.id), eb = "entrada";
if (cb == null) {
var fb = va(ya, Aa, Fa);
if (fb.n != null) { cb = fb.n; eb = fb.origem; db.passos.push(fb.passo); } else Ia(db, fb.falta);
} else db.passos.push("pessoas = " + cb + " (entrada)");
var gb = ya.atividade || da("cl.pessoas.calor", ya.uso);
if (cb != null && cb > 0 && !gb) Ia(db, "cl.pessoas.calor[uso=" + ya.uso + "] (sem rótulo de atividade: informe ambiente.atividade)");
else if (cb != null) {
if (cb === 0) db.passos.push("sem ocupação");
else {
var hb = Aa.consulta("cl.pessoas.calor", { atividade: gb }, "sensivel_w", Fa), ib = Aa.consulta("cl.pessoas.calor", { atividade: gb }, "latente_w", Fa);
if (hb.ok && ib.ok) { db.sensivel_W = cb * d(hb.valor); db.latente_W = cb * d(ib.valor); db.fonte = hb.fonte; db.passos.push("Q = " + cb + " × (" + g(d(hb.valor)) + " + " + g(d(ib.valor)) + ") W (" + gb + ")"); }
else Ha(db, "cl.pessoas.calor");
}
}
[["iluminacao", "iluminacao_W", "cl.iluminacao.densidade"], ["equipamentos", "equipamentos_W", "cl.equipamentos.densidade"]].forEach(function (Hb) {
var Ib = Ga(Hb[0], ya.id), Jb = d(ya[Hb[1]]);
if (Jb != null) { Ib.sensivel_W = Jb; Ib.passos.push(Hb[0] + " = " + g(Jb) + " W (entrada)"); return; }
var Kb = da(Hb[2], ya.uso), Lb = Kb ? Aa.linhas(Hb[2], { uso: Kb }, Fa) : null, Mb = Lb && Lb[0];
if (!Kb) { Ia(Ib, Hb[2] + "[uso=" + ya.uso + "] (sem rótulo: informe ambiente." + Hb[1] + ")"); return; }
if (Mb && d(Mb.w_m2) != null && d(ya.area_m2) != null) { Ib.sensivel_W = d(Mb.w_m2) * ya.area_m2; Ib.fonte = Mb.fonte || null; Ib.passos.push("Q = " + g(d(Mb.w_m2)) + " W/m² × " + g(ya.area_m2, 2) + " m² = " + g(Ib.sensivel_W) + " W (" + Kb + ")"); }
else if (Mb && d(Mb.potencia_w) != null) { Ib.sensivel_W = d(Mb.potencia_w); Ib.fonte = Mb.fonte || null; Ib.passos.push(Hb[0] + " = " + g(d(Mb.potencia_w)) + " W por ambiente (" + Kb + ")"); }
else Ia(Ib, Hb[2] + "[uso=" + Kb + "] (ou ambiente." + Hb[1] + ")");
});
var jb = Ba.arExterno, kb = jb === true || (jb !== false && !ga(ya, Ba.edificacao));
var lb = null, mb;
if (kb) {
mb = Ga("ar_exterior", ya.id);
var nb = S(Aa, "cl.ar_exterior_re9_2003", null, "parametro", /renovação de ar adequada/i, Fa), ob = nb ? Q(nb.valor)[0] : null;
if (ob == null) Ha(mb, "cl.ar_exterior_re9_2003");
else if (cb == null) Ha(mb, "pessoas");
else { lb = cb * ob; mb.fonte = U(Aa, "cl.ar_exterior_re9_2003"); mb.passos.push("V = " + cb + " pessoas × " + g(ob) + " m³/h (critério da RE 9/2003 " + nb.item + V + ") = " + g(lb) + " m³/h"); }
} else {
mb = Ga("infiltracao", ya.id);
var pb = ca["cl.infiltracao"].porEdificacao[ga(ya, Ba.edificacao) ? "residencial" : "comercial"];
var qb = { uso: pb.uso, construcao: Ba.vedacao || pb.construcao };
var rb = ha(Aa, "cl.infiltracao", qb, "trocas_h", Fa);
if (rb && rb.v != null && d(ya.volume_m3) != null) { lb = rb.v * ya.volume_m3; mb.fonte = rb.fonte; mb.passos.push("V = " + g(rb.v, 2) + " trocas/h (" + qb.uso + ", vedação " + qb.construcao + (Ba.vedacao ? "" : " — premissa: vedação desconhecida") + ") × " + g(ya.volume_m3, 2) + " m³ = " + g(lb) + " m³/h"); }
else Ha(mb, "cl.infiltracao");
}
if (lb != null) {
if (!Da || !Ea) Ha(mb, "condicoes");
else {
var sb = C(Ea.tbs_C, Ea.W, Da.p_kPa), tb = Da.W - Ea.W;
mb.sensivel_W = D(lb, sb, Da.W, Ja); mb.latente_W = Math.max(0, E(lb, sb, tb));
mb.passos.push("ρ(ar seco) = " + g(sb, 3) + " kg/m³ a " + g(Da.p_kPa, 2) + " kPa; We = " + g(Da.W * 1000, 2) + " g/kg, Wi = " + g(Ea.W * 1000, 2) + " g/kg");
mb.passos.push("Qs = ρ·V·(cp_ar + cp_v·We)·ΔT = " + g(mb.sensivel_W) + " W; Ql = ρ·V·hfg·ΔW = " + g(mb.latente_W) + " W");
var ub = Ma && Ma.desumidificacao && Ma.desumidificacao[Da.percentil];
if (ub && d(ub.tpo_c) != null) {
var vb = z(d(ub.tpo_c)), wb = k * vb / (Da.p_kPa - vb), xb = Math.max(0, E(lb, sb, wb - Ea.W));
mb.passos.push("ponto de desumidificação " + Da.percentil + " % (TMYx/ASHRAE): TPO " + g(d(ub.tpo_c)) + " °C → Wd = " + g(wb * 1000, 2) + " g/kg; Ql = ρ·V·hfg·(Wd − Wi) = " + g(xb) + " W" +
(xb > mb.latente_W ? " → VALE este latente (maior que o do ponto de resfriamento)" : " (menor: vale o do ponto de resfriamento)"));
if (xb > mb.latente_W) mb.latente_W = xb;
} else if (Ma !== null && Ma !== undefined) mb.passos.push("sem ponto de desumidificação no dado climático: latente só no ponto de resfriamento");
}
}
var yb = 0, zb = 0, Ab = Ca.filter(function (Hb) { return Hb.status !== "ok"; });
Ca.forEach(function (Hb) { yb += Hb.sensivel_W; zb += Hb.latente_W; Hb.sensivel_W = e(Hb.sensivel_W); Hb.latente_W = e(Hb.latente_W); });
var Bb = yb + zb;
var Cb = { status: Ab.length ? "pendente" : "ok", parcial: Ab.length > 0, componentes: Ca,
sensivel_W: e(yb), latente_W: e(zb), total_W: e(Bb), total_BTUh: f(J(Bb)), total_TR: Math.round(L(J(Bb)) * 100) / 100,
pessoas: cb, pessoasOrigem: cb == null ? null : eb,
rapida: wa(ya, Aa, { tipoResidencia: Ba.tipoResidencia, hemisferio: Da && Da.hemisferio, pessoas: cb, pessoasOrigem: eb }), base: null, requerida_W: null, requerida_BTUh: null, pendencias: [] };
Ab.forEach(function (Hb) { Hb.pendencias.forEach(function (Ib) { if (Cb.pendencias.indexOf(Ib) < 0) Cb.pendencias.push(Ib); }); });
Cb.metodoEnvoltoria = Na ? "solar" : "dte";
Cb.alertas = Qa; Cb.premissas = Ra;
if (Oa.length) Ra.push({ item: "película externa (sol-ar)", valor: "Rse " + g(Oa[0].Rse, 2) + " m²K/W (NBR 15220-2, a mesma origem dos U usados); com o coeficiente do ASHRAE (ho ≈ 17 W/m²K) a parcela solar seria até ~40 % maior — decisão do RT 17/10/2026", origem: "decisao_rt" });
if ($a && $a.ok) {
var Db = 0; Ca.forEach(function (Hb) { if (["parede", "cobertura", "vidro_solar", "vidro_conducao"].indexOf(Hb.tipo) < 0) Db += Hb.sensivel_W + Hb.latente_W; });
Cb.solar = { estacao: Da.estacao, pico: { mes: $a.pico.mes, hora: $a.pico.hora, envoltoria_W: e($a.pico.W) }, dia: $a.dia.dia, To_C: $a.dia.To.map(e),
envoltoria_W: $a.serie.map(e), cargaHoraria_W: $a.serie.map(function (Hb) { return e(Hb + Db); }),
porMes: $a.meses.map(function (Hb) { return { mes: Hb.mes, hora: Hb.hora, envoltoria_W: e(Hb.W) }; }),
declaracao: "paredes, cobertura e vidros pela temperatura sol-ar e pela radiação de céu claro hora a hora (dia 21 de cada mês, dados TMYx da estação " + Da.estacao + "), no lugar da DTE/ganho solar tabelados (sem tabela do hemisfério sul)" };
}
Cb.metodo = "componentes";
if (ga(ya, Ba.edificacao) && Ba.metodoResidencial !== "componentes") {
var Eb = sa(ya, za, Aa, Ba);
Cb.nbr16655 = Eb;
var Fb = Ba.repetitivo === true || Ba.tipoResidencia === "apartamento";
if (!Fb && Eb.status === "ok") {
Cb.metodo = "nbr16655_3"; Cb.base = "nbr16655_3"; Cb.requerida_BTUh = Eb.total_BTUh; Cb.requerida_W = Eb.total_W;
Cb.conferencia = { metodo: Cb.metodoEnvoltoria === "solar" ? "componentes + solar" : "componentes", status: Cb.status, total_BTUh: Cb.total_BTUh,
divergencia_pct: Cb.total_BTUh > 0 && !Cb.parcial ? e((Cb.total_BTUh - Eb.total_BTUh) / Eb.total_BTUh * 100) : null };
if (Cb.rapida.maior_BTUh != null && Eb.total_BTUh > 0) Cb.rapida.divergencia_pct = e((Eb.total_BTUh - Cb.rapida.maior_BTUh) / Cb.rapida.maior_BTUh * 100);
return Cb;
}
if (Fb) Cb.nbr16655.papel = "conferência (ambiente repetitivo/apartamento: a 16655-3 exige o cálculo completo)";
}
var Gb = Cb.rapida.maior_BTUh;
if (!Cb.parcial) { Cb.base = "componentes"; Cb.requerida_BTUh = Cb.total_BTUh; }
else if (Gb != null && Gb >= Cb.total_BTUh) { Cb.base = "regra_fabricante"; Cb.requerida_BTUh = Gb; }
else if (Cb.total_BTUh > 0) { Cb.base = "maior_das_duas"; Cb.requerida_BTUh = Cb.total_BTUh; }
if (Cb.requerida_BTUh != null) Cb.requerida_W = e(K(Cb.requerida_BTUh));
if (!Cb.parcial && Gb != null && Gb > 0) Cb.rapida.divergencia_pct = e((Cb.total_BTUh - Gb) / Gb * 100);
return Cb;
}
var la = {
iluminacao: { dormitorio: "quartos_dormir", escritorio: "escritorio" },
pessoas: "sentadas_trabalho_leve",
aparelho: "televisao_40pol"
};
function ma(ya, za, Aa) { var Ba = ya.consulta("cl.nbr16655_3.regras", { parametro: za }, "valor", Aa); return Ba.ok ? d(Ba.valor) : null; }
function na(ya) {
var za = String(ya == null ? "" : ya), Aa = Q(za.replace(/(\d)\.(\d)/g, "$1,$2"));
if (!Aa.length) return null;
return /graus/i.test(za) && Aa.length >= 2 ? Aa[0] + Aa[1] / oa : Aa[0];
}
var oa = 60;
function pa(ya, za) { return n * ya + za * (p + o * ya); }
function qa(ya, za, Aa) { return j * (ya + m) * (1 + l * za) / (Aa * 1000); }
var ra = "parede externa sem U informado: R da Tabela 5 (bloco de concreto 20 cm rebocado) — informe o U para outra parede";
function sa(ya, za, Aa, Ba) {
Ba = Ba || {};
var Ca = "NBR 16655-3 (" + (ya.nome || ya.id) + ")", Da = [], Ea = [], Fa = [], Ga = za && za.externa, Ha = za && za.interna;
function Ia(Pb, Qb) { var Rb = { tipo: Pb, alvo: Qb, sensivel_W: 0, latente_W: 0, passos: [], status: "ok", pendencias: [] }; Da.push(Rb); return Rb; }
function Ja(Pb, Qb, Rb) { Pb.status = "pendente"; Pb.pendencias.push(Qb); Aa.pendencia(Qb, Rb || ("16655-3 sem valor: " + Qb), Ca); }
var Ka = (Ga && Ga.cidade) || null;
var La = ma(Aa, "tbs_interna_referencia", Ca), Ma = Ha && Ha.origem === "entrada" ? Ha.tbs_C : La;
if (Ma == null || La == null) { var Na = Ia("condicoes", ya.id); Ja(Na, "cl.nbr16655_3.regras[tbs_interna_referencia]"); return ta(Da, Ea, Fa, "pendente"); }
if (!(Ha && Ha.origem === "entrada") && La != null) Ea.push("tbs interna " + g(Ma) + " °C = referência das Tabelas 3 e 7 da NBR 16655-3 (26 °C dá menor custo — informe para usar)");
var Oa = null, Pa = Ka ? (Aa.linhas("cl.nbr16655_3.ext_verao", { cidade: Ka }, Ca) || [])[0] : null;
if (Pa) Oa = { tbs: d(Pa.tbs_c), W: d(Pa.w_kg_kg), v: d(Pa.v_m3_kg), h: d(Pa.h_kj_kg), alt: d(Pa.altitude_m), origem: "Tabela 1 da NBR 16655-3 (" + Ka + ")" };
else if (Ga) {
var Qa = Ga.fonteCondicoes === "nbr16401_1" ? (Aa.linhas("cl.nbr16401_1.condicoes_externas", { cidade: Ga.cidade }, Ca) || [])[0] : null;
var Ra = Qa ? d(Qa.tbs_04pct) : Ga.tbs_C, Sa = Qa ? d(Qa.tbuc_04pct) : Ga.tbu_C, Ta = Ga.p_kPa, Ua = B(Ra, Sa, Ta);
Oa = { tbs: Ra, W: Ua, v: qa(Ra, Ua, Ta), h: pa(Ra, Ua), alt: Ga.altitude_m, origem: Qa ? "NBR 16401-1 Anexo A, " + Ga.cidade + " a 0,4 % (a Tabela 1 da 16655-3 não lista a cidade — 4.2.1)" : "arquivo TMYx da estação " + Ga.estacao + " (cidade fora da 16655-3 e da 16401-1 transcritas)" };
}
if (!Oa || Oa.tbs == null) { var Va = Ia("condicoes", ya.id); Ja(Va, "nbr16655_3.condicoes_externas", "sem condição externa para a 16655-3"); return ta(Da, Ea, Fa, "pendente"); }
Ea.push("ar externo: " + Oa.origem + " — tbs " + g(Oa.tbs) + " °C, W " + g(Oa.W * 1000, 2) + " g/kg, h " + g(Oa.h, 2) + " kJ/kg");
var Wa = (Aa.linhas("cl.nbr16655_3.int_verao", null, Ca) || []).filter(function (Pb) { return d(Pb.tbs_c) === Ma; })
.sort(function (Pb, Qb) { return Math.abs(d(Pb.altitude_m) - (Oa.alt || 0)) - Math.abs(d(Qb.altitude_m) - (Oa.alt || 0)); })[0], Xa;
if (Wa) Xa = { W: d(Wa.w_kg_kg), h: d(Wa.h_kj_kg), origem: "Tabela 3, condição " + Wa.condicao + " (" + Wa.altitude_m + " m, " + g(Ma) + " °C)" };
else { var Ya = Ga ? Ga.p_kPa : y(Oa.alt || 0), Za = ma(Aa, "ur_interna_referencia", Ca), _a = A(Ma, Ha && Ha.ur_pct != null ? Ha.ur_pct : Za, Ya); Xa = { W: _a, h: pa(Ma, _a), origem: "psicrometria a " + g(Ma) + " °C (fora da Tabela 3)" }; }
Ea.push("ar interno: " + Xa.origem + " — W " + g(Xa.W * 1000, 2) + " g/kg, h " + g(Xa.h, 2) + " kJ/kg");
var $a = ma(Aa, "cltd_ref_tbs_interna", Ca), ab = ma(Aa, "cltd_ref_tbs_media_externa", Ca);
var bb = Ga && Ga.amplitude_C != null ? Ga.amplitude_C : null, cb = bb != null ? Oa.tbs - bb / 2 : null;
var db = Aa.linhas("cl.nbr16655_3.cltd", null, Ca) || [], eb = Ka && db.some(function (Pb) { return Pb.cidade === Ka; });
function fb(Pb) {
if (eb) { var Qb = db.filter(function (Tb) { return Tb.cidade === Ka && Tb.orientacao === Pb; })[0]; return Qb ? { v: d(Qb.cltd_c) + (La - Ma), p: "CLTD " + Pb + " " + Ka + " (Tabela 7) " + g(d(Qb.cltd_c), 2) + (Ma !== La ? " + (" + La + " − " + g(Ma) + ")" : "") } : null; }
var Rb = db.filter(function (Tb) { return Tb.cidade === "referencia" && Tb.orientacao === Pb; })[0];
if (!Rb || $a == null || ab == null || cb == null) return null;
var Sb = d(Rb.cltd_c) + ($a - Ma) + (cb - ab);
return { v: Sb, p: "CLTDr " + Pb + " = " + g(d(Rb.cltd_c)) + " + (" + $a + " − " + g(Ma) + ") + (" + g(cb, 2) + " − " + ab + ") = " + g(Sb, 2) + " (Eq. 6, TBSaem = tbs − Δtbs/2)" };
}
if (!eb && cb == null) Fa.push("Δtbs diária ausente: o CLTD da cidade fora da Tabela 7 não se corrige (Eq. 6)");
function gb(Pb) { var Qb = Aa.consulta("cl.nbr16655_3.resistencia", { elemento: Pb }, "r_m2c_w", Ca); return Qb.ok ? d(Qb.valor) : null; }
var hb = Aa.linhas("cl.nbr16655_3.shgf", null, Ca) || [], ib = Ka && hb.some(function (Pb) { return Pb.cidade === Ka; }) ? Ka : null;
if (!ib && hb.length) {
var jb = na(Ga && Ga.latitude);
if (jb != null && (!Ga.hemisferio || Ga.hemisferio === "S")) {
var kb = {}; hb.forEach(function (Pb) { kb[Pb.cidade] = d(Pb.latitude_graus); });
ib = Object.keys(kb).sort(function (Pb, Qb) { return Math.abs(kb[Pb] - jb) - Math.abs(kb[Qb] - jb); })[0];
Fa.push("SHGF (Tabela 8) da cidade de latitude mais próxima: " + ib + " (" + g(kb[ib], 2) + "° S) para " + g(jb, 2) + "° S — 4.2.1 admite valor aproximado; o RT confirma");
Aa.pendencia("cl.nbr16655_3.shgf_outras_latitudes", "SHGF da Tabela 8 por aproximação de latitude (" + ib + ") — confirmar com o RT", Ca);
}
}
function lb(Pb) { var Qb = hb.filter(function (Rb) { return Rb.cidade === ib && Rb.orientacao === Pb; })[0]; return Qb ? d(Qb.shgf_w_m2) : null; }
function mb(Pb) { var Qb = Aa.consulta("cl.nbr16655_3.clf_insolacao", { orientacao: Pb }, "clf", Ca); return Qb.ok ? d(Qb.valor) : null; }
function nb(Pb, Qb, Rb, Sb, Tb) {
if (Qb == null || Rb == null || Sb == null) { Ja(Pb, "cl.nbr16655_3." + (Rb == null ? "cltd" : "resistencia")); return; }
Pb.sensivel_W = Qb * Rb.v / Sb; Pb.passos.push(Rb.p + "; R " + g(Sb, 3) + " (" + Tb + "); q = " + g(Qb, 2) + " × " + g(Rb.v, 2) + " / " + g(Sb, 3) + " = " + g(Pb.sensivel_W) + " W");
}
b(ya.paredes).forEach(function (Pb) {
if (!Pb.externa) return;
var Qb = Ia("parede", Pb.id), Rb = d(Pb.areaLiquida_m2) != null ? d(Pb.areaLiquida_m2) : d(Pb.area_m2), Sb = Pb.r16655 || "parede_externa";
var Tb = d(Pb.U) ? 1 / d(Pb.U) : gb(Sb); if (!d(Pb.U) && !Pb.r16655 && Ea.indexOf(ra) < 0) Ea.push(ra);
nb(Qb, Rb, fb(Pb.orientacao), Tb, d(Pb.U) ? "1/U informado" : Sb);
});
if (ya.cobertura && d(ya.cobertura.area_m2) > 0) {
var ob = Ia("cobertura", ya.id), pb = ya.cobertura.r16655 || "laje_externa_espaco_ar";
nb(ob, d(ya.cobertura.area_m2), fb("H"), d(ya.cobertura.U) ? 1 / d(ya.cobertura.U) : gb(pb), pb);
}
var qb = ma(Aa, "adjacente_nao_condicionado_acrescimo", Ca);
b(ya.adjacentesNaoCond).forEach(function (Pb) {
var Qb = Ia("adjacente", Pb.id), Rb = d(Pb.R) != null ? d(Pb.R) : gb(Pb.tipo || "parede_interna");
if (qb == null || Rb == null) { Ja(Qb, "cl.nbr16655_3." + (qb == null ? "regras" : "resistencia")); return; }
var Sb = Oa.tbs + qb - Ma; Qb.sensivel_W = d(Pb.area_m2) * Sb / Rb;
Qb.passos.push((Pb.tipo || "parede_interna") + ": ΔT = " + g(Oa.tbs) + " + " + qb + " − " + g(Ma) + " = " + g(Sb, 2) + " °C (4.4); q = " + g(d(Pb.area_m2), 2) + " × " + g(Sb, 2) + " / " + g(Rb, 3) + " = " + g(Qb.sensivel_W) + " W");
});
b(ya.vidros).forEach(function (Pb) {
var Qb = d(Pb.area_m2); if (!(Qb > 0)) return;
var Rb = Ia("vidro_conducao", Pb.id), Sb = Pb.janela16655 === "cortina" ? "janela_externa_cortina" : "janela_externa_simples";
nb(Rb, Qb, fb("vidro"), gb(Sb), Sb);
var Tb = Ia("vidro_insolacao", Pb.id), Ub = Pb.sc16655 || "simples", Vb = Aa.consulta("cl.nbr16655_3.sc", { vidro: Ub }, "sc", Ca), Wb = lb(Pb.orientacao), Xb = mb(Pb.orientacao);
if (!Vb.ok || Wb == null || Xb == null) { Ja(Tb, "cl.nbr16655_3." + (!Vb.ok ? "sc" : (Wb == null ? "shgf" : "clf_insolacao"))); return; }
Tb.sensivel_W = Qb * d(Vb.valor) * Wb * Xb;
Tb.passos.push("q = A·SC·SHGF·CLF = " + g(Qb, 2) + " × " + g(d(Vb.valor), 2) + " (" + Ub + ") × " + Wb + " (" + Pb.orientacao + ", " + ib + ") × " + g(Xb, 2) + " = " + g(Tb.sensivel_W) + " W");
});
var rb = Ia("infiltracao", ya.id), sb = ma(Aa, "renovacao_minima", Ca), tb = ma(Aa, "hlv", Ca), ub = d(ya.renovacao_m3h_m2 != null ? ya.renovacao_m3h_m2 : Ba.renovacao_m3h_m2);
if (sb == null || tb == null || d(ya.area_m2) == null) Ja(rb, "cl.nbr16655_3.regras");
else {
if (ub == null || ub < sb) { rb.passos.push((ub == null ? "renovação não informada" : "renovação informada " + g(ub, 2) + " < mínimo") + ": " + g(sb, 2) + " m³/h·m² (4.5.1)"); ub = sb; }
var vb = ub * ya.area_m2, wb = vb / 3600 / Oa.v, xb = wb * (Oa.h - Xa.h) * 1000, yb = wb * tb * (Oa.W - Xa.W) * 1000;
var zb = xb - yb, Ab = yb;
if (yb < 0) { rb.passos.push("ar externo mais seco que o interno (ΔW < 0): latente 0, sem abater o sensível (qs = qt − ql = " + g(Math.max(zb, 0)) + " W)"); yb = 0; zb = Math.max(zb, 0); }
rb.latente_W = yb; rb.sensivel_W = zb;
rb.passos.push("Qae = " + g(ub, 2) + " × " + g(ya.area_m2, 2) + " = " + g(vb) + " m³/h; mae = Qae/3 600/" + g(Oa.v, 3) + " = " + g(wb, 5) + " kg/s; qt = mae·(" + g(Oa.h, 2) + " − " + g(Xa.h, 2) + ") = " + g(xb) + " W; ql = mae·" + tb + "·(" + g(Oa.W, 4) + " − " + g(Xa.W, 4) + ") = " + g(Ab) + " W");
}
var Bb = Ia("pessoas", ya.id), Cb = d(ya.pessoas);
if (Cb == null) { var Db = va(ya, Aa, Ca); if (Db.n != null) { Cb = Db.n; Bb.passos.push(Db.passo); } }
if (Cb == null) Ja(Bb, "ambiente.pessoas", "ocupação não informada");
else {
var Eb = (Aa.linhas("cl.nbr16655_3.pessoas", { atividade: la.pessoas }, Ca) || [])[0];
if (!Eb) Ja(Bb, "cl.nbr16655_3.pessoas");
else { var Fb = d(Eb.clf) != null ? d(Eb.clf) : 1; Bb.sensivel_W = Cb * d(Eb.sensivel_w) * Fb; Bb.latente_W = Cb * (d(Eb.total_w) - d(Eb.sensivel_w)); Bb.passos.push(Cb + " pessoa(s) sentadas, trabalho leve: qs = " + Cb + " × " + Eb.sensivel_w + " × " + Fb + ", ql = " + Cb + " × (" + Eb.total_w + " − " + Eb.sensivel_w + ") (Tabela 11)"); }
}
var Gb = Ia("iluminacao", ya.id), Hb = d(ya.iluminacao_W);
if (Hb != null) { Gb.sensivel_W = Hb; Gb.passos.push("iluminação = " + g(Hb) + " W (entrada)"); }
else {
var Ib = la.iluminacao[ya.uso], Jb = Ib ? (Aa.linhas("cl.nbr16655_3.iluminacao", { ambiente: Ib }, Ca) || [])[0] : null;
if (Jb) { Gb.sensivel_W = d(Jb.w_m2) * ya.area_m2 * (d(Jb.clf) != null ? d(Jb.clf) : 1); Gb.passos.push(g(d(Jb.w_m2)) + " W/m² (" + Ib + ", Tabela 12) × " + g(ya.area_m2, 2) + " m²"); }
else {
var Kb = da("cl.iluminacao.densidade", ya.uso), Lb = Kb ? (Aa.linhas("cl.iluminacao.densidade", { uso: Kb }, Ca) || [])[0] : null;
if (Lb && d(Lb.w_m2) != null) { Gb.sensivel_W = d(Lb.w_m2) * ya.area_m2; Gb.passos.push(g(d(Lb.w_m2)) + " W/m² (" + Kb + ", INI-R — a Tabela 12 não lista o ambiente) × " + g(ya.area_m2, 2) + " m²"); }
else Ja(Gb, "ambiente.iluminacao_W", "iluminação: o ambiente não está na Tabela 12 nem no INI-R — informe a potência");
}
}
var Mb = Ia("equipamentos", ya.id), Nb = d(ya.equipamentos_W);
function Ob(Pb, Qb) { var Rb = (Aa.linhas("cl.nbr16655_3.equipamentos", { equipamento: Pb }, Ca) || [])[0]; if (!Rb) { Ja(Mb, "cl.nbr16655_3.equipamentos[" + Pb + "]"); return 0; } var Sb = Qb * d(Rb.potencia_w) * d(Rb.clf); Mb.passos.push(Qb + " × " + Pb + " " + Rb.potencia_w + " W × CLF " + g(d(Rb.clf), 2) + " = " + g(Sb) + " W (Tabela 13)"); return Sb; }
if (b(ya.equipamentos16655).length) b(ya.equipamentos16655).forEach(function (Pb) { Mb.sensivel_W += Ob(Pb.equipamento, d(Pb.qtd) || 1); });
else if (Nb != null) { Mb.sensivel_W = Nb; Mb.passos.push("equipamentos = " + g(Nb) + " W (entrada)"); }
else if (d(ya.aparelhos) != null) { Mb.sensivel_W = Ob(la.aparelho, d(ya.aparelhos)); Ea.push("cada 'aparelho' do ambiente = televisão 40 pol da Tabela 13 (premissa C1)"); }
else Ja(Mb, "ambiente.equipamentos", "equipamentos não informados (lista da Tabela 13, potência ou nº de aparelhos)");
return ta(Da, Ea, Fa, null, { tbsExt: Oa.tbs, ti: Ma, cidadeCLTD: eb ? Ka : "referência (Eq. 6)", cidadeSHGF: ib });
}
function ta(ya, za, Aa, Ba, Ca) {
var Da = 0, Ea = 0, Fa = ya.some(function (Ha) { return Ha.status !== "ok"; });
ya.forEach(function (Ha) { Da += Ha.sensivel_W; Ea += Ha.latente_W; Ha.sensivel_W = e(Ha.sensivel_W); Ha.latente_W = e(Ha.latente_W); });
var Ga = Da + Ea;
return { metodo: "nbr16655_3", status: Ba || (Fa ? "pendente" : "ok"), componentes: ya, premissas: za, alertas: Aa, info: Ca || null,
sensivel_W: e(Da), latente_W: e(Ea), total_W: e(Ga), total_BTUh: f(J(Ga)),
declaracao: "carga térmica residencial pelo método da ABNT NBR 16655-3:2019 (CLTD/SCL/CLF às 16 h, Equações 1 a 13), sem fator de segurança nem folga (4.1 e Seção 5)" };
}
function ua(ya, za) {
if (typeof ya.solForte === "boolean") return ya.solForte;
if (ya.cobertura && d(ya.cobertura.area_m2) > 0) return true;
var Aa = O[za === "N" ? "N" : "S"];
return b(ya.paredes).some(function (Ba) { return Ba.externa && Aa.indexOf(Ba.orientacao) >= 0; }) ||
b(ya.vidros).some(function (Ba) { return Aa.indexOf(Ba.orientacao) >= 0; });
}
function va(ya, za, Aa) {
var Ba = da("cl.ocupacao.densidade", ya.uso);
if (!Ba) return { n: null, falta: "ambiente.pessoas (uso " + ya.uso + " sem densidade de ocupação na fonte)" };
var Ca = za.linhas("cl.ocupacao.densidade", { uso: Ba }, Aa), Da = Ca && Ca[0];
if (Da && d(Da.pessoas_por_ambiente) != null) return { n: d(Da.pessoas_por_ambiente), origem: "fonte", passo: "pessoas = " + d(Da.pessoas_por_ambiente) + " por ambiente (" + Ba + ")" };
if (Da && d(Da.m2_por_pessoa) > 0 && d(ya.area_m2) > 0) { var Ea = Math.ceil(ya.area_m2 / d(Da.m2_por_pessoa)); return { n: Ea, origem: "fonte", passo: "pessoas = ⌈" + g(ya.area_m2, 2) + " / " + g(d(Da.m2_por_pessoa), 2) + "⌉ = " + Ea + " (" + Ba + ")" }; }
return { n: null, falta: "cl.ocupacao.densidade[uso=" + Ba + "] (ou ambiente.pessoas)" };
}
function wa(ya, za, Aa) {
Aa = Aa || {};
var Ba = d(ya.area_m2), Ca = ua(ya, Aa.hemisferio), Da = d(ya.aparelhos) || 0;
var Ea = d(Aa.pessoas) != null ? d(Aa.pessoas) : d(ya.pessoas);
var Fa = { regras: [], faixaAshrae: null, maior_BTUh: null, divergencia_pct: null, solForte: Ca, hemisferio: Aa.hemisferio || "S", pessoas: Ea, pessoasPendente: Ea == null };
if (Ba == null) return Fa;
var Ga = "verificação rápida (" + (ya.nome || ya.id) + ")", Ha = "cl.carga_simplificada_fabricantes";
if (Ea == null) za.pendencia("ambiente.pessoas", "ocupação não informada e sem densidade na fonte para o uso: a regra de fabricante ficou sem as pessoas", Ga);
var Ia = Ea == null ? "pessoas PENDENTES (0 acrescentadas)" : Ea + " pessoa(s)" + (Aa.pessoasOrigem === "fonte" ? " (estimadas pela densidade da fonte)" : "");
var Ja = S(za, Ha, { fabricante: "Midea" }, "regra", /^Base por área$/i, Ga),
Ka = S(za, Ha, { fabricante: "Midea" }, "regra", /alta incidência de sol/i, Ga),
La = S(za, Ha, { fabricante: "Midea" }, "regra", /por pessoa/i, Ga),
Ma = S(za, Ha, { fabricante: "Midea" }, "regra", /aparelho que gera calor/i, Ga);
if (Ja && Ka && La && Ma) {
var Na = Q((Ca ? Ka : Ja).valor)[0], Oa = Q(La.valor)[0], Pa = Q(Ma.valor)[0];
if (Na != null && Oa != null && Pa != null) {
var Qa = Ba * Na + (Ea || 0) * Oa + Da * Pa;
Fa.regras.push({ fabricante: "Midea", BTUh: f(Qa), fonte: T(za, Ha, Ja),
passos: [g(Ba, 2) + " m² × " + Na + (Ca ? " (sol forte)" : "") + " + " + Ia + " × " + Oa + " + " + Da + " aparelho(s) × " + Pa + " = " + g(Qa, 0) + " BTU/h"] });
}
}
var Ra = S(za, Ha, { fabricante: "Electrolux" }, "regra", /Base por área sem sol \/ com sol/i, Ga),
Sa = S(za, Ha, { fabricante: "Electrolux" }, "regra", /Acréscimo por pessoa/i, Ga);
if (Ra && Sa) {
var Ta = Q(Ra.valor), Ua = Q(Sa.valor);
if (Ta.length >= 2 && Ua.length >= 2) {
var Va = Ca ? Ta[1] : Ta[0], Wa = Ca ? Ua[1] : Ua[0], Xa = Ba * Va + ((Ea || 0) + Da) * Wa;
Fa.regras.push({ fabricante: "Electrolux", BTUh: f(Xa), fonte: T(za, Ha, Ra), passos: [g(Ba, 2) + " m² × " + Va + " + (" + Ia + " + " + Da + " item(ns)) × " + Wa + " = " + g(Xa, 0) + " BTU/h"] });
}
}
var Ya = za.linhas("cl.regra_daikin_area", null, Ga);
if (Ya) {
var Za = Ya.filter(function (cb) { return d(cb.area_ate_m2) != null && Ba <= d(cb.area_ate_m2); }).sort(function (cb, db) { return d(cb.area_ate_m2) - d(db.area_ate_m2); })[0];
var _a = Za ? d(Ca ? Za.com_sol_direto_btu_h : Za.sem_sol_direto_btu_h) : null;
if (_a != null) Fa.regras.push({ fabricante: "Daikin", BTUh: _a, fonte: U(za, "cl.regra_daikin_area", "faixa_area_m2"), passos: [g(Ba, 2) + " m² na faixa " + Za.faixa_area_m2 + " m², " + (Ca ? "com" : "sem") + " sol direto = " + _a + " BTU/h (a Daikin não soma pessoas)"] });
else Fa.foraDaFaixaDaikin = true;
}
var $a = fa[ba[ya.uso] ? ya.uso : (Aa && Aa.tipoResidencia) || "residencial"];
if ($a) {
var ab = za.consulta("cl.carga_por_m2_ashrae_pocket", { ocupacao: $a }, "btu_h_m2_de", Ga), bb = za.consulta("cl.carga_por_m2_ashrae_pocket", { ocupacao: $a }, "btu_h_m2_a", Ga);
if (ab.ok && bb.ok) Fa.faixaAshrae = { ocupacao: $a, de: d(ab.valor), a: d(bb.valor), BTUh_de: f(Ba * d(ab.valor)), BTUh_a: f(Ba * d(bb.valor)), fonte: ab.fonte };
}
Fa.regras.forEach(function (cb) { if (Fa.maior_BTUh == null || cb.BTUh > Fa.maior_BTUh) Fa.maior_BTUh = cb.BTUh; });
return Fa;
}
var xa = {
VERSAO: 1, SETORES: M, SETORES_SOL_FORTE: O, ATIVIDADE_DO_USO: ea, ROTULOS: ca, rotuloDe: da, ocupacao: va, hemisferioDe: P,
numeros: Q, numeroAntesDe: R, linhaPorRotulo: S, setor: N, azimute: I, solForte: ua, ehResidencial: ga,
condicoes: aa, calcular: ka, rapida: wa, carga16655: sa, cidade16401: _, chaveNome: Z, latitudeGraus: na, ROTULOS_16655: la,
conv: { W_para_BTUh: J, BTUh_para_W: K, BTUh_para_TR: L },
psicro: { patm_kPa: y, pws_kPa: z, W_de_UR: A, W_de_TBU: B, rhoSeco: C, arSensivel_W: D, arLatente_W: E }
};
a.ClimCarga = xa;
if (typeof module !== "undefined" && module.exports) module.exports = xa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
