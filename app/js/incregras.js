/*RA:6dcd1fe145070856c570c0f686f5670f:9b5883f6103d134a326cffa955f05e4d*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("IncDados", "./incdados.js"); }
function d(ga) { return Array.isArray(ga) ? ga : []; }
function e(ga, ha) { var ia = Number(ga); return ga != null && ga !== "" && typeof ga !== "boolean" && isFinite(ia) ? ia : ha; }
function f(ga) { return ga == null ? "" : String(ga); }
function g(ga) { var ha = /(\d+(?:[.,]\d+)?)/.exec(f(ga)); return ha ? Number(ha[1].replace(".", "").replace(",", ".")) : NaN; }
function h(ga) { var ha = f(ga).trim().replace(/\./g, "").replace(",", "."); var ia = Number(ha); return isFinite(ia) ? ia : NaN; }
function i(ga) { return (Math.round(ga * 100) / 100).toFixed(2).replace(".", ","); }
var j = {
A: "lido no texto oficial (IT do CBMMG, decreto ou NBR da biblioteca)",
N: "NBR 10898:2023 em cópia NÃO licenciada à RA (só valor e item; a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir)",
C: "critério RA (editável)",
X: "sem fonte — pendência (nunca vira \"atende\")"
};
function k(ga) { return j[String(ga || "X").charAt(0)] || j.X; }
function l(ga) { var ha = c(); var ia = ha && ((ha.incendio.tabelas || {})[ga] || (ha.hidro.tabelas || {})[ga] || (ha.acessibilidade.tabelas || {})[ga]); if (!ia) throw new Error("IncRegras: tabela " + ga + " ausente em js/incdados.js"); return ia; }
function m(ga, ha) { var ia = ga.fonte || {}; return (ia.doc || "") + (ha ? ", " + ha : (ia.tabela ? ", " + ia.tabela : "")) + (ia.pagina ? " (" + ia.pagina + ")" : ""); }
function n(ga) { var ha = f((ga.fonte || {}).doc); var ia = /CBMMG (IT \d+)/.exec(ha); if (ia) return "CBMMG " + ia[1]; ia = /NBR (\d+(?::\d+)?)/.exec(ha); if (ia) return "NBR " + ia[1]; return ha.split(" - ")[0]; }
function o(ga, ha) {
var ia = l(ga), ja = ia.colunas || [], ka = ja.indexOf("parametro"), la = ja.indexOf("valor"), ma = ja.indexOf("item"), na = ja.indexOf("condicao");
for (var oa = 0; oa < ia.dados.length; oa++) { var pa = ia.dados[oa]; if (pa[ka < 0 ? 0 : ka] === ha) return { valor: pa[la < 0 ? 1 : la], item: ma >= 0 ? pa[ma] : "", condicao: na >= 0 ? pa[na] : "", fonte: n(ia) + (ma >= 0 && pa[ma] ? " " + pa[ma] : ""), t: ia }; }
throw new Error("IncRegras: parâmetro " + ha + " ausente em " + ga);
}
function p(ga, ha, ia) { var ja = o(ga, ha), ka = typeof ja.valor === "number" ? ja.valor : g(ja.valor); return { valor: ka, texto: ja.valor, item: ja.item, fonte: ja.fonte, nivel: ia || "A" }; }
function q() {
return l("in.it01.classificacao_ocupacao").dados.map(function (ga) { return { divisao: ga[1], grupo: ga[1].charAt(0), grupoNome: ga[0], descricao: ga[2], exemplos: ga[3] }; });
}
function r(ga) { return q().some(function (ha) { return ha.divisao === ga; }); }
function s(ga) { return f(ga).charAt(0).toUpperCase(); }
var t = { "D-1": 1, "G-1": 1, "H-4": 1, "H-5": 1 };
function u(ga) { var ha = f(ga).toUpperCase(); return "BCDEFGH".indexOf(s(ga)) >= 0 && s(ga) !== "" && !t[ha]; }
function v(ga, ha, ia) {
var ja = f(ga).trim(); if (!ja || ja === "-" || /^qualquer$/i.test(ja)) return true;
return ja.split(/\s*,\s*/).some(function (ka) {
var la = /^([A-M])-(\d+)\s+a\s+([A-M])-(\d+)$/.exec(ka);
if (la) { var ma = Number(f(ha).split("-")[1]); return s(ha) === la[1] && ma >= Number(la[2]) && ma <= Number(la[4]); }
if (/^[A-M]$/.test(ka)) return s(ha) === ka;
return ka === ha;
});
}
function w(ga) {
var ha = c(); return d(ha && ha.carga.A1).map(function (ia, ja) { return { i: ja, descricao: ia[0], divisao: ia[1], qfi: ia[2], pagina: ia[3], metodo: ia[4] }; }).filter(function (ia) { return !ga || ia.divisao === ga; });
}
function x(ga) {
var ha = l("in.it16.classe_de_risco_carga_incendio"), ia = e(ga, NaN);
if (!isFinite(ia)) return null;
for (var ja = 0; ja < ha.dados.length; ja++) { var ka = ha.dados[ja]; if (ia > ka[1] - 1e-9 && (ka[2] == null || ia <= ka[2] + 1e-9)) { if (ja === 0 || ia > ka[1]) return { risco: ka[0].toLowerCase().replace("é", "e"), rotulo: ka[0], qfi: ia, fonte: n(ha) + ", Tabela 3" }; } }
return { risco: "baixo", rotulo: "Baixo", qfi: ia, fonte: n(ha) + ", Tabela 3" };
}
function y(ga, ha) {
ha = (ha || "A").toUpperCase();
if (ha === "C" || ha === "D" || ha === "K") {
var ia = l("in.it16.classes_C_D_K_distancia"), ja = ia.dados.filter(function (na) { return na[0] === ha; })[0];
return { classe: ha, distancia: ja[1], capacidade: null, fonte: n(ia) + ", Tabela 6", obs: ja[2], nivel: "A" };
}
var ka = l(ha === "B" ? "in.it16.classe_B_unidade_e_distancia" : "in.it16.classe_A_unidade_e_distancia");
var la = { baixo: "Baixo", medio: "Médio", alto: "Alto" }[ga || "baixo"] || "Baixo";
var ma = ka.dados.filter(function (na) { return na[0] === la; });
return { classe: ha, risco: la, capacidade: ma[0][1], distancia: ma[0][2], alternativas: ma.map(function (na) { return { capacidade: na[1], distancia: na[2] }; }), fonte: n(ka) + ", Tabela " + (ha === "B" ? 5 : 4), nivel: "A" };
}
function z() { var ga = l("in.it16.capacidade_extintora_minima"); return ga.dados.filter(function (ha) { return ha[0] === "portatil" && ha[1] === "Pó ABC"; })[0][2]; }
function A(ga) {
var ha = l("in.it01.nivel_de_risco"), ia = ha.dados.map(function (qa) { return qa[0]; }), ja = [], ka = "I";
var la = h((/<=\s*([\d.,]+)\s*m2/.exec(ia[0]) || [])[1]), ma = h((/<=\s*([\d.,]+)\s*m2/.exec(ia[1]) || [])[1]), na = h((/superior a\s*([\d.,]+)\s*m/.exec(ia[4]) || [])[1]), oa = h((/superior a\s*([\d.,]+)\s*pessoas/.exec(ia[5]) || [])[1]);
function pa(qa, ra) { var sa = { I: 1, II: 2, III: 3 }; if (sa[qa] > sa[ka]) ka = qa; ja.push(ra); }
if (ga.area > la + 1e-9 && ga.area <= ma + 1e-9) pa("II", "área " + i(ga.area) + " m² entre " + la + " e " + ma + " m²");
if (ga.area > ma + 1e-9) pa("III", "área " + i(ga.area) + " m² > " + ma + " m²");
if (ga.altura > na + 1e-9) pa("III", "altura " + i(ga.altura) + " m > " + na + " m");
if (ga.populacao > oa + 1e-9) pa("III", "lotação " + Math.round(ga.populacao) + " > " + oa + " pessoas");
if (ga.subsoloComUso) pa("III", "subsolo com uso distinto de estacionamento");
if (ga.patrimonio) pa("III", "patrimônio histórico cultural");
if (!ja.length) ja.push("área " + i(ga.area) + " m² ≤ " + la + " m²");
return { nivel: ka, motivos: ja, fonte: n(ha) + " Anexo C, Tabela C.1 (v10.5)", naoAvaliado: "líquido inflamável > 1.000 L, GLP > 190 kg e CNAE da Tabela C.2 (não transcrita): informe se houver" };
}
function B(ga, ha) {
var ia = l("in.it01.tipos_pscip"), ja = ia.dados[0][2], ka = [];
var la = h((/altura >\s*([\d.,]+)\s*m/.exec(ja) || [])[1]), ma = h((/área total >\s*([\d.,]+)\s*m2 se exclusivamente residencial/.exec(ja) || [])[1]), na = h((/área total >\s*([\d.,]+)\s*m2 nas demais/.exec(ja) || [])[1]), oa = h((/população >\s*([\d.,]+)\s*pessoas/.exec(ja) || [])[1]);
if (ga.altura > la + 1e-9) ka.push("altura > " + la + " m");
if (ga.residencial && ga.area > ma + 1e-9) ka.push("área residencial > " + i(ma) + " m²");
if (!ga.residencial && ga.divisao !== "M-8" && ga.area > na + 1e-9) ka.push("área > " + na + " m²");
if (ga.hidraulico) ka.push("há projeto de sistema hidráulico (hidrantes/chuveiros)");
if (ga.grupo === "F" && ga.populacao > oa + 1e-9) ka.push("Grupo F com população > " + oa);
var pa = n(ia) + " 5.2 a 5.4 e Anexo D";
if (ka.length) return { tipo: "PT", nome: ia.dados[0][0], documento: ia.dados[0][5], motivos: ka, fonte: pa };
if (ha.nivel === "III") return { tipo: "PTS", nome: ia.dados[1][0], documento: ia.dados[1][5], motivos: ha.motivos, fonte: pa };
if (ha.nivel === "II") return { tipo: "PTD", nome: ia.dados[2][0], documento: ia.dados[2][5], motivos: ha.motivos, fonte: pa, provisorio: ia.dados[4][5] };
return { tipo: "I", nome: ia.dados[3][0], documento: ia.dados[3][5], motivos: ha.motivos, fonte: pa, obs: ia.dados[3][6] };
}
function C(ga) { return ga <= 12 + 1e-9 ? 0 : ga <= 30 + 1e-9 ? 1 : ga <= 54 + 1e-9 ? 2 : 3; }
function D(ga, ha, ia) {
var ja = l("in.it01.exigencias_demais_medidas");
if (ga === "A-1") return { exige: false, celula: "isenta", nota: "residência unifamiliar (A-1) isenta de medidas — IT 01 A.4.1", fonte: "CBMMG IT 01 A.4.1" };
var ka = ja.dados.filter(function (sa) { return d(sa.divisoes).indexOf(ga) >= 0; })[0];
if (!ka) {
var la = d(ja.naoTranscritas).filter(function (sa) { return v(f(sa.grupo).split(" (")[0].replace(/\s+e\s+/g, ", "), ga); })[0];
return { exige: true, pendente: true, celula: "?", nota: "tabela " + (la ? la.tabela : "do Anexo A") + " da IT 01 não transcrita para " + ga + ": exigida pelo lado seguro (IT 01 D.3.1: extintores, iluminação, sinalização e saídas valem em todo nível) — conferir", fonte: "CBMMG IT 01 Anexo A (não transcrita)" };
}
var ma = d((ka.medidas || {})[ia])[C(ha)];
if (ma == null) return { exige: false, celula: "-", nota: "medida não listada na " + ka.tabelaIT01, fonte: "CBMMG IT 01 Anexo A, " + ka.tabelaIT01 };
var na = f(ma).match(/\(\d+\)/g) || [], oa = na.map(function (sa) { return sa + " " + f((ka.notas || {})[sa]); });
var pa = "CBMMG IT 01 Anexo A, " + ka.tabelaIT01 + " (v10.5)";
if (!/^X/.test(f(ma))) return { exige: false, celula: ma, nota: oa.join(" · "), fonte: pa };
var qa = arguments[3] || {}; qa = { area: qa.area, populacao: qa.populacao, ate2005: qa.ate2005, divisao: ga };
var ra = na.map(function (sa) { return E(f((ka.notas || {})[sa]), qa); }).filter(function (sa) { return sa !== "neutra"; });
if (ra.length && ra.every(function (sa) { return sa === false; })) return { exige: false, celula: ma, nota: oa.join(" · "), resolvida: true, fonte: pa };
return { exige: true, celula: ma, nota: oa.join(" · "), conferir: ra.length > 0 && !ra.some(function (sa) { return sa === true; }), fonte: pa };
}
function E(ga, ha) {
var ia = f(ga), ja, ka = e(ha.area, NaN), la = e(ha.populacao, NaN);
if (/^\s*(Pode ser substitu|Detectores também|Acionadores manuais|Isentos os motéis|Armazenamento no salão)/i.test(ia)) return "neutra";
if ((ja = /^\s*Somente\s+([A-M]-\d+)/i.exec(ia))) return ha.divisao === ja[1].toUpperCase() ? null : false;
if (/Somente|sal[õo]es|audit[óo]rios|condom/i.test(ia)) return null;
if ((ja = /(?:área total(?: do Grupo [A-Z])?(?: for)?\s*(?:superior a|>)\s*)([\d.]+(?:,\d+)?)\s*m2/i.exec(ia)) && isFinite(ka)) {
var ma = h(ja[1]); if (ha.ate2005 && (ja = /até 01\/07\/2005[^>]*>\s*([\d.]+)/.exec(ia))) ma = h(ja[1]);
return ka > ma + 1e-9;
}
if ((ja = /popula[çc][ãa]o\s*(?:superior a|>)\s*([\d.]+)/i.exec(ia)) && isFinite(la)) return la > h(ja[1]) + 1e-9;
return null;
}
function F(ga) {
var ha = l("in.it08.populacao_e_unidade_passagem"), ia = s(ga);
return ha.dados.filter(function (ja) { return ja[0] === ia && v(ja[1], ga, ia); })[0] || null;
}
function G(ga) {
var ha = F(ga); if (!ha) return { tipo: "rt", texto: "divisão fora da Tabela 4", fonte: "CBMMG IT 08 Tabela 4" };
var ia = f(ha[2]), ja, ka;
if ((ja = /(\d+(?:,\d+)?)\s*pessoas?\s+por\s+dormit/i.exec(ia))) ka = { tipo: "dormitorio", porDorm: h(ja[1]) };
else if ((ja = /^\s*2 pessoas por m2/i.exec(ia))) ka = { tipo: "area", m2: 0.5 };
else if ((ja = /1\s*pessoa\s+por\s+m2/i.exec(ia))) ka = { tipo: "area", m2: 1 };
else if ((ja = /1\s*pessoa\s+por\s+(\d+(?:,\d+)?)\s*m2/i.exec(ia))) ka = { tipo: "area", m2: h(ja[1]) };
else if (/vagas/i.test(ia)) ka = { tipo: "vagas", vagasPorPessoa: h((/por\s+(\d+)\s+vagas/i.exec(ia) || [])[1]) };
else ka = { tipo: "rt" };
ka.texto = ia; ka.fonte = "CBMMG IT 08 Tabela 4 (" + ha[0] + (ha[1] !== "-" ? " " + ha[1] : "") + ")"; ka.notas = ha[6];
return ka;
}
var H = { banheiro: 1, lavabo: 1, circulacao: 1, escada: 1, tecnico: 1, poco: 1 };
function I(ga, ha) {
var ia = G(ga);
if (H[ha.tipoId]) return { p: 0, regra: "não conta (sanitário, escada ou circulação — IT 08 nota E/5.3.4)", fonte: ia.fonte };
if (ia.tipo === "area") return { p: ha.area / ia.m2, regra: "1 pessoa por " + i(ia.m2) + " m²", fonte: ia.fonte };
if (ia.tipo === "dormitorio" && ha.salaDorme && ha.tipoId === "sala_estar" && /C/.test(f(ia.notas))) return { p: ia.porDorm, regra: "sala conta como dormitório: apartamento de até 2 dormitórios (IT 08, nota C)", fonte: ia.fonte };
if (ia.tipo === "dormitorio") return { p: (ha.tipoId === "dormitorio" || ha.tipoId === "suite") ? ia.porDorm : 0, regra: ia.porDorm + " pessoas por dormitório", fonte: ia.fonte };
return { p: null, regra: "população informada pelo RT (" + ia.texto + ")", fonte: ia.fonte, pendente: true };
}
function J(ga) {
var ha = F(ga); if (!ha) return null;
function ia(ja) { return typeof ja === "number" ? ja : null; }
return { acessos: ia(ha[3]), escadas: ia(ha[4]), portas: ia(ha[5]), fonte: "CBMMG IT 08 Tabela 4 (C)" };
}
function K() { return { valor: 0.55, fonte: "CBMMG IT 08 5.4.1 (unidade de passagem 0,55 m; N = P/C)", nivel: "A" }; }
function L(ga) {
var ha = /^H-(2|3)$/.test(ga);
var ia = p("in.it08.larguras_e_portas", ha ? "largura_minima_H2_H3_escadas_acessos_descarga" : "largura_minima_saidas");
return ia;
}
function M() { return p("in.it08.larguras_e_portas", "corredor_acesso_restrito"); }
function N(ga, ha, ia) {
var ja = J(ga), ka = L(ga), la = ja && ja.escadas ? O(ia, ja.escadas) : null, ma = ka.valor, na = ka.fonte, oa;
if (!/^H-(2|3)$/.test(ga)) {
if (ia <= 20 + 1e-9 && ha <= 3.7 + 1e-9) { ma = 0.8; na = "CBMMG IT 08 5.7.5"; }
else if (ia <= 50 + 1e-9 && ha <= 6 + 1e-9 && (/^[ABDG]-/.test(ga) || ga === "J-1")) { oa = o("in.it08.escadas_rampas_guardas", "escada_NE_ate_50_pessoas"); ma = Number((/largura\s*([\d,]+)\s*m/.exec(String(oa.valor)) || [0, "1.1"])[1].replace(",", ".")); na = oa.fonte; }
}
return { valor: Math.max(ma, la ? la * K().valor : 0), up: la, minimo: ma, fonte: na };
}
function O(ga, ha) { return ha > 0 ? Math.ceil(ga / ha - 1e-9) : null; }
function P(ga) {
var ha = ["porta_vao_N<=1", "porta_vao_1<N<=2", "porta_vao_2<N<=3", "porta_vao_3<N<=4"], ia = Math.max(1, Math.min(4, ga || 1)) - 1;
var ja = p("in.it08.larguras_e_portas", ha[ia]);
if (ga > 4) { ja = { valor: ga * K().valor, fonte: "CBMMG IT 08 5.4.1 (N × 0,55; acima de 4 UP pela conta)", nivel: "A", item: "5.4.1" }; }
return ja;
}
function Q() { return p("in.it08.larguras_e_portas", "porta_duas_folhas_acima_de"); }
function R() { return p("in.it08.larguras_e_portas", "distancia_minima_entre_saidas"); }
function S(ga) {
var ha = l("in.it08.distancias_maximas_caminhamento"), ia = ga.tipo || "X";
var ja = (ga.chuveiros ? "com_chuv_" : "sem_chuv_") + (ga.varias ? "mais_de_uma_" : "saida_unica_") + (ga.deteccao ? "com_det" : "sem_det"), ka = ha.colunas.indexOf(ja);
var la = ha.dados.filter(function (na) { return na[0] === ia && (/^t[ée]rreo/i.test(na[2]) === !!ga.terreo) && v(na[1], ga.divisao || "", s(ga.divisao)); });
var ma = la[0];
if (!ma || ka < 0) return null;
return { valor: ma[ka], tipo: ia, linha: ma[2], coluna: ja.replace(/_/g, " "), fonte: n(ha) + " Tabela 5", nivel: "A",
regras: d(ha.regras) };
}
function T(ga, ha) {
var ia = !!(ga && ga.trrf), ja = !!(ga && ga.compartimentacaoVertical);
if (ha) ja = true;
var ka = ia && ja ? "Z" : (ia || ja) ? "Y" : "X";
return { tipo: ka, fonte: "CBMMG IT 08 Tabela 3" + (ha ? " (térrea: compartimentação vertical não aplicável, nota b — no mínimo Y; com TRRF, Z)" : ""), informado: !!(ga && (ga.trrf != null || ga.compartimentacaoVertical != null)) };
}
function U(ga, ha) {
var ia = l("in.it08.numero_saidas_tipo_escada"), ja = s(ga);
var ka = ia.dados.filter(function (oa) { return oa.divisao === ga; })[0] || ia.dados.filter(function (oa) { return oa.divisao === ja; })[0];
if (!ka) return { pendente: true, motivo: ga === "A-1" ? "A-1 isenta" : "divisão " + ga + " fora da Tabela 6", fonte: n(ia) + " Tabela 6" };
if (ha > 30 + 1e-9) return { pendente: true, motivo: "Tabela 6 transcrita só até 30 m de altura", fonte: n(ia) + " Tabela 6" };
var la = ha <= 12 + 1e-9 ? ka["H<=12"] : ka["12<H<=30"];
if (!la || typeof la[0] !== "number") return { pendente: true, motivo: "célula \"" + (la ? la.join(" ") : "?") + "\" da Tabela 6 (norma específica)", fonte: n(ia) + " Tabela 6" };
var ma = f((ia.notas || {}).F), na = /F-6|H-2|H-3/.test(ga) ? false : true;
return { n: la[0], escada: la[1], fonte: n(ia) + " Tabela 6", notaF: ma, dispensavelAte36: na, nivel: "A" };
}
var V = {
distancia: function () { return p("in.it13.iluminacao_emergencia", "distancia_maxima_pontos_aclaramento"); },
tensao: function () { return p("in.it13.iluminacao_emergencia", "tensao_maxima_luminaria_baixa"); },
alturaTensao: { valor: 2.5, fonte: "CBMMG IT 13 5.5 (luminária a menos de 2,5 m: até 30 V)", nivel: "A" },
nbr10898: {
norma: "ABNT NBR 10898:2023", exemplarLicenciado: false, adotadaEmMG: "conferir — a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999",
autonomiaMin_h: { valor: 2, item: "4.9", nivel: "N" },
iluminanciaPlano_lx: { valor: 3, item: "5.1.2 (aclaramento)", nivel: "N" },
iluminanciaEscadaDesnivel_lx: { valor: 5, item: "5.1.2.1 (escadas, mudança de nível, primeiros socorros, equipamentos de combate)", nivel: "N" },
balizamentoMax_m: { valor: 15, item: "14.18", nivel: "N" },
fluxoBlocoMin_lm: { valor: 300, item: "6.1.2.4 (menor só com estudo luminotécnico, Anexo A)", nivel: "N" },
comutacaoMax_s: { valor: 2, item: "6.2 b)", nivel: "N" },
portaDeSaida: { item: "5.1.2 a) (luminária junto de cada porta de saída)", nivel: "N" }
},
isencao: function () { var ga = l("in.it01.isencoes_gerais"), ha = ga.dados.filter(function (ja) { return ja[0] === "iluminacao_isencao"; })[0]; var ia = ha[1];
return { area: h((/<=\s*([\d.,]+)\s*m2/.exec(ia) || [])[1]), pessoas: h((/<\s*([\d.,]+)\s*pessoas/.exec(ia) || [])[1]), texto: ia, fonte: "CBMMG IT 01 " + ha[2] }; }
};
function W(ga, ha) { var ia = l("in.it15.posicionamento"); var ja = ia.dados.filter(function (ka) { return ka[0] === ga && (!ha || f(ka[1]).indexOf(ha) >= 0); })[0]; if (!ja) throw new Error("IT 15 sem " + ga); return { valor: ja[2], texto: ja[1], item: ja[3], fonte: "CBMMG IT 15 " + ja[3], nivel: "A" }; }
var X = {
baseSaida: function () { return W("saída (porta)"); },
orientacao: function () { return W("orientação das rotas"); },
limiteVisivel: function () { return W("orientação", "mudança de direção"); },
altura: function () { return W("orientação", "altura da base"); },
equipamento: function () { return W("equipamentos (extintor/hidrante/alarme)"); },
isencao: function () { return W("isenção da sinalização de orientação"); },
piso: function () { return W("equipamentos em garagem, fabricação, depósito, movimentação de mercadorias, grande varejo"); }
};
function Y() { var ga = l("in.it15.dimensoes_placas"); return ga.dados[0][0]; }
function Z(ga) { var ha = Math.max(Y(), e(ga, 0)); return { area: ha * ha / 2000, L: ha, fonte: "CBMMG IT 15 Anexo A (A ≥ L²/2000, L mínimo " + Y() + " m)", nivel: "A" }; }
var _ = {
alca: function () { return p("in.it16.parametros_de_lancamento", "alca_altura_maxima"); },
base: function () { return p("in.it16.parametros_de_lancamento", "base_altura_minima_parede"); },
entrada: function () { return p("in.it16.parametros_de_lancamento", "entrada_distancia_maxima"); },
riscoEspecial: function () { return p("in.it16.parametros_de_lancamento", "risco_especial_unidade_geral_ate"); }
};
var $ = {
espelho: function () { var ga = o("in.it08.escadas_rampas_guardas", "degrau_altura_h"), ha = /([\d,]+)\s*a\s*([\d,]+)\s*cm.*?([\d,]+)\s*cm/.exec(ga.valor); return { min: h(ha[1]) / 100, max: h(ha[2]) / 100, tol: h(ha[3]) / 100, fonte: ga.fonte, nivel: "A" }; },
blondel: function () { var ga = o("in.it08.escadas_rampas_guardas", "blondel"), ha = /([\d,]+)\s*cm\s*<=.*<=\s*([\d,]+)\s*cm/.exec(ga.valor); return { min: h(ha[1]) / 100, max: h(ha[2]) / 100, fonte: ga.fonte, nivel: "A" }; },
lancoMax: function () { var ga = o("in.it08.escadas_rampas_guardas", "lanco_maximo_altura"); return { valor: g(ga.valor), fonte: ga.fonte, nivel: "A" }; },
guarda: function () { var ga = o("in.it08.escadas_rampas_guardas", "guarda_corpo_altura"), ha = (f(ga.valor).match(/\d+,\d+(?=\s*m\b)/g) || []).map(h); return { geral: ha[0], escadaInterna: ha[1], externa: ha[2], fonte: ga.fonte, nivel: "A" }; },
guardaDesnivel: function () { var ga = o("in.it08.escadas_rampas_guardas", "guarda_exigida_desnivel"); return { valor: g(ga.valor) / 100, fonte: ga.fonte, nivel: "A" }; },
corrimao: function () { var ga = o("in.it08.escadas_rampas_guardas", "corrimao_altura"), ha = /([\d,]+)\s*a\s*([\d,]+)\s*m/.exec(ga.valor); return { min: h(ha[1]), max: h(ha[2]), fonte: ga.fonte, nivel: "A" }; },
rampaInterna: function () { var ga = o("in.it08.escadas_rampas_guardas", "rampa_declividade_interna"); return { texto: ga.valor, fonte: ga.fonte, nivel: "A" }; },
rampaPatamar: function () { var ga = o("in.it08.escadas_rampas_guardas", "rampa_patamar"); return { valor: g(ga.valor), fonte: ga.fonte, nivel: "A" }; }
};
function aa(ga, ha) {
if (ha) return { valor: 10, fonte: o("in.it08.escadas_rampas_guardas", "rampa_declividade_externa").fonte, nivel: "A" };
var ia = $.rampaInterna().texto, ja = s(ga), ka = /10%\s*em\s*([A-M ,]+);/.exec(ia), la = /12,5%\s*em\s*([A-M ,]+)$/.exec(ia);
var ma = ka ? ka[1].split(/\s*,\s*/) : [], na = la ? la[1].split(/\s*,\s*/) : [];
var oa = na.indexOf(ja) >= 0 ? 12.5 : 10;
if (ma.indexOf(ja) < 0 && na.indexOf(ja) < 0 && !/D e G/.test(ia)) oa = 10;
return { valor: oa, fonte: $.rampaInterna().fonte, nivel: "A" };
}
function ba(ga, ha) {
ga = ga || {}; ha = ha || {};
var ia = [], ja = [], ka = f(ga.divisao).trim().toUpperCase();
if (!ka || !r(ka)) { ia.push({ codigo: "INC_OCUPACAO_AUSENTE", texto: "Divisão de ocupação não informada (Decreto 47.998/2020, Anexo): sem ela não há tabela de exigências.", fonte: "CBMMG IT 01 E.2; Decreto 47.998/2020 Anexo" }); ka = ""; }
var la = e(ga.altura, NaN), ma = "informada";
if (!isFinite(la)) { la = e(ha.altura, NaN); ma = "medida no modelo (piso do último pavimento − saída no nível de descarga, IT 01 E.4)"; }
if (!isFinite(la)) { la = 0; ma = "sem pavimento: 0 (térrea) — conferir"; ia.push({ codigo: "INC_ALTURA_AREA_AUSENTE", texto: "Altura da edificação não informada nem medida.", fonte: "CBMMG IT 01 E.4" }); }
var na = e(ga.area, NaN), oa = "informada";
if (!isFinite(na)) { na = e(ha.area, NaN); oa = ha.areaParedes != null ? "medida no modelo: ambientes + projeção das paredes (estimativa da área construída, IT 01 E.5 — conferir)" : "soma das áreas dos ambientes do modelo (IT 01 E.5 pede a área total construída + uso coletivo — conferir)"; }
if (!isFinite(na) || na <= 0) { na = 0; ia.push({ codigo: "INC_ALTURA_AREA_AUSENTE", texto: "Área total não informada nem medida.", fonte: "CBMMG IT 01 E.5" }); }
ja.push({ item: "altura", valor: la, origem: ma }); ja.push({ item: "área total", valor: na, origem: oa });
var pa = e(ga.populacao, NaN), qa = "informada pelo RT";
if (!isFinite(pa)) { pa = e(ha.populacao, NaN); qa = "IT 08 Tabela 4 pelos ambientes do modelo"; }
if (isFinite(pa)) ja.push({ item: "população", valor: Math.ceil(pa - 1e-9), origem: qa });
var ra = e(ga.qfi, NaN), sa = "informada", ta = null;
if (!isFinite(ra) && ga.atividade != null) { var ua = w()[e(ga.atividade, -1)]; if (ua && ua.qfi != null) { ra = ua.qfi; sa = "IT 09 Tabela A.1: " + ua.descricao + " (" + ua.divisao + ", PDF p." + ua.pagina + ")"; } }
if (!isFinite(ra) && ka && ka !== "A-1") { var va = w(ka).filter(function (Fa) { return Fa.qfi != null; }); if (va.length) { var wa = va.reduce(function (Fa, Ga) { return Ga.qfi > Fa.qfi ? Ga : Fa; }, va[0]); ra = wa.qfi; ta = { i: wa.i, descricao: wa.descricao, qfi: wa.qfi }; sa = "sem atividade escolhida: a MAIOR carga da divisão " + ka + " na IT 09 A.1 (" + wa.descricao + ") — lado seguro, escolha a atividade"; ia.push({ codigo: "INC_CARGA_ASSUMIDA", texto: "Atividade (IT 09) não escolhida: usada a maior carga de incêndio da divisão " + ka + " (" + ra + " MJ/m², " + wa.descricao + ").", fonte: "CBMMG IT 09 Tabela A.1" }); } }
var xa = isFinite(ra) ? x(ra) : null;
if (!xa) { xa = { risco: "alto", rotulo: "Alto", qfi: null, fonte: "sem carga de incêndio: risco ALTO (lado seguro)" }; if (ka && ka !== "A-1") ia.push({ codigo: "INC_CARGA_AUSENTE", texto: "Carga de incêndio não determinada: risco alto assumido.", fonte: "CBMMG IT 09; IT 16 Tabela 3" }); }
var ya = s(ka), za = A({ area: na, altura: la, populacao: isFinite(pa) ? pa : 0, subsoloComUso: !!ga.subsoloComUso, patrimonio: !!ga.patrimonio });
var Aa = B({ altura: la, area: na, residencial: ya === "A", hidraulico: !!ga.hidraulico, grupo: ya, populacao: isFinite(pa) ? pa : 0, divisao: ka }, za);
var Ba = ka === "A-1";
var Ca = {};
["Saídas de Emergência", "Iluminação de Emergência", "Sinalização de Emergência", "Extintores"].forEach(function (Fa) { Ca[Fa] = ka ? D(ka, la, Fa, { area: na, populacao: isFinite(pa) ? pa : NaN, ate2005: !!ga.ate2005 }) : { exige: true, pendente: true, celula: "?", nota: "sem a divisão: exigida pelo lado seguro", fonte: "CBMMG IT 01 D.3.1" }; });
var Da = V.isencao(), Ea = !!ha.terrea && na <= Da.area + 1e-9 && isFinite(pa) && pa < Da.pessoas;
return { divisao: ka, grupo: ya, descricao: ka ? (q().filter(function (Fa) { return Fa.divisao === ka; })[0] || {}).descricao : "", altura: la, area: na, populacao: isFinite(pa) ? pa : null,
qfi: isFinite(ra) ? ra : null, qfiFonte: sa, cargaAssumida: ta, risco: xa, nivel: za, pscip: Aa, isentaA1: Ba, terrea: !!ha.terrea,
exige: { saidas: Ca["Saídas de Emergência"], iluminacao: Ca["Iluminação de Emergência"], sinalizacao: Ca["Sinalização de Emergência"], extintores: Ca["Extintores"] },
iluminacaoIsenta: Ea ? { texto: Da.texto, fonte: Da.fonte } : null,
tipo: T(ga, !!ha.terrea), chuveiros: !!ga.chuveiros, deteccao: !!ga.deteccao, pendencias: ia, premissas: ja };
}
function ca(ga, ha) {
var ia = l(ga), ja = ia.dados.filter(function (pa) { return pa[0] === ha; })[0]; if (!ja) throw new Error("acessibilidade sem " + ha);
var ka = d(ia.colunas).indexOf("item"), la = [ka >= 0 ? ja[ka] : null, ja[ja.length - 1], ja[2]].filter(function (pa) { return pa != null && /^\s*(\d+\.\d|Tabela|Figura)/.test(f(pa)); });
var ma = la.length ? la[0] : f(ka >= 0 ? ja[ka] : ja[ja.length - 1]), na = ja.length > 3 && ja[2] !== ma ? ja[2] : "", oa = typeof ja[1] === "number" ? ja[1] : g(ja[1]);
return { valor: oa, texto: ja[1], condicao: na, item: ma, fonte: "NBR " + (/16537/.test(ga) ? "16537:2024 " : "9050:2020 ") + ma, nivel: "A" };
}
var da = {
vaoLivre: function () { return ca("ac9050.portas", "vao_livre_minimo_largura"); },
espacoMacaneta: function () { var ga = ca("ac9050.portas", "espaco_ao_lado_da_macaneta_abrindo_contra_o_usuario"); var ha = /a favor:\s*([\d,]+)\s*m/.exec(f(ga.condicao)); if (!ha) throw new Error("NBR 9050 6.11.2.2: espaço 'a favor' não lido"); ga.aFavor = h(ha[1]); return ga; },
giro: function () { var ga = ca("ac9050.modulo_e_manobra", "manobra_rotacao_360"); ga.valor = g(ga.texto); return ga; },
corredor: function (ga, ha) {
if (ha) return ca("ac9050.rota_corredores_desniveis", "corredor_uso_publico");
if (ga <= 4 + 1e-9) return ca("ac9050.rota_corredores_desniveis", "corredor_uso_comum_ate_4_m");
if (ga <= 10 + 1e-9) return ca("ac9050.rota_corredores_desniveis", "corredor_uso_comum_ate_10_m");
return ca("ac9050.rota_corredores_desniveis", "corredor_uso_comum_acima_de_10_m");
},
desnivelLivre: function () { var ga = ca("ac9050.rota_corredores_desniveis", "desnivel_ate_5_mm"); ga.valor = 0.005; return ga; },
desnivelChanfro: function () { var ga = ca("ac9050.rota_corredores_desniveis", "desnivel_5_a_20_mm"); ga.valor = 0.020; return ga; },
rampaTabela4: function () {
var ga = l("ac9050.rampas"), ha = [];
ga.dados.forEach(function (ia) {
var ja = /^tabela4_.*?<=\s*([\d,]+)%$/.exec(ia[0]); if (!ja) return;
var ka = g(ia[1]), la = /m[aá]ximo\s+(\d+)\s+segmentos/.exec(ia[2]);
ha.push({ iMax: h(ja[1]), hMax: ka, segMax: la ? Number(la[1]) : null });
});
return { faixas: ha, fonte: "NBR 9050:2020 6.6.2.1, Tabela 4", nivel: "A" };
},
rampaLargura: function () { var ga = ca("ac9050.rampas", "largura_livre"); ga.valor = g((/m[ií]nimo admiss[ií]vel\s*([\d,]+)/.exec(ga.texto) || [])[1]); return ga; },
rampaPatamar: function () { var ga = ca("ac9050.rampas", "patamares"); ga.valor = g((/comprimento >=\s*([\d,]+)/.exec(ga.texto) || [])[1]); return ga; },
rampaCorrimao: function () { var ga = ca("ac9050.rampas", "corrimao"), ha = /([\d,]+)\s*m e\s*([\d,]+)\s*m/.exec(ga.texto); ga.alto = h(ha[1]); ga.baixo = h(ha[2]); return ga; },
escadaPiso: function () { var ga = ca("ac9050.escadas_e_corrimaos", "degrau_piso_p"), ha = /([\d,]+)\s*a\s*([\d,]+)/.exec(ga.texto); ga.min = h(ha[1]); ga.max = h(ha[2]); return ga; },
escadaEspelho: function () { var ga = ca("ac9050.escadas_e_corrimaos", "degrau_espelho_e"), ha = /([\d,]+)\s*a\s*([\d,]+)/.exec(ga.texto); ga.min = h(ha[1]); ga.max = h(ha[2]); return ga; },
escadaFormula: function () { var ga = ca("ac9050.escadas_e_corrimaos", "formula"), ha = /([\d,]+)\s*m\s*<=.*<=\s*([\d,]+)\s*m/.exec(ga.texto); ga.min = h(ha[1]); ga.max = h(ha[2]); return ga; },
escadaPatamar: function () { var ga = ca("ac9050.escadas_e_corrimaos", "patamar"); ga.desnivel = g((/a cada\s*([\d,]+)\s*m/.exec(ga.texto) || [])[1]); ga.valor = g((/comprimento >=\s*([\d,]+)/.exec(ga.texto) || [])[1]); return ga; },
escadaLargura: function () { var ga = ca("ac9050.escadas_e_corrimaos", "largura_escada"); ga.valor = g((/m[ií]nimo\s*([\d,]+)\s*m/.exec(f(ga.texto)) || [])[1]); if (!(ga.valor > 0)) throw new Error("NBR 9050 6.8.3: largura mínima não lida"); return ga; },
escadaCorrimao: function () { var ga = ca("ac9050.escadas_e_corrimaos", "corrimao_alturas"), ha = /([\d,]+)\s*m e\s*([\d,]+)\s*m/.exec(ga.texto); ga.alto = h(ha[1]); ga.baixo = h(ha[2]); return ga; },
sanitarioQuantidade: function () { return ca("ac9050.sanitario_complemento", "quantidade"); },
sanitarioPorta: function () { return ca("ac9050.sanitario_complemento", "porta"); },
sanitarioDimensao: function () { return ca("ac9050.sanitario_complemento", "dimensao_do_ambiente"); },
transferencia: function () { var ga = ca("ac9050.modulo_e_manobra", "modulo_referencia_MR"); var ha = /([\d,]+)\s*x\s*([\d,]+)/.exec(ga.texto); ga.a = h(ha[1]); ga.b = h(ha[2]); return ga; },
alertaTatil: function () { var ga = l("ac16537.aplicacao_e_larguras"), ha = ga.dados.filter(function (ia) { return ia[0] === "alerta_escada_fixa"; })[0]; return { texto: ha[1], item: ha[2], fonte: "NBR 16537:2024 " + ha[2], nivel: "A" }; },
lei: function (ga) { var ha = l("ac.legislacao_obrigatoriedade"); return ha.dados.filter(function (ia) { return ia[1] === ga || f(ia[0]) + " " + ia[1] === ga; }); }
};
function ea(ga) {
var ha = s(ga);
if (!ga) return { obrigatoria: null, motivo: "sem a divisão de ocupação: obrigatoriedade não definida (pendência)" };
if (ga === "A-1") return { obrigatoria: false, motivo: "residência unifamiliar (A-1): a lei não obriga — vale como recomendação ou se o cliente pedir projeto acessível" };
if (ga === "A-2") return { obrigatoria: "comum", motivo: "multifamiliar: áreas de uso comum acessíveis e unidades adaptáveis (Lei 13.146 art. 58; Decreto 9.451/2018 arts. 3 a 8)" };
return { obrigatoria: true, motivo: "edificação de uso público ou coletivo (" + ga + "): Lei 13.146/2015 art. 56; Decreto 5.296/2004 arts. 8 e 11; Lei 10.098/2000 art. 11", grupo: ha };
}
var fa = {
NIVEIS: j, rotuloNivel: k, divisoes: q, divisaoValida: r, grupoDe: s, casaDivisao: v,
atividades: w, risco: x, extintor: y, usoPublicoPadrao: u, capacidadeMinimaABC: z, nivelRisco: A, pscip: B,
medida: D, regraPopulacao: G, populacao: I, capacidade: J, UP: K, larguraMinima: L,
larguraRestrita: M, unidades: O, portaVao: P, duasFolhasAcima: Q, distanciaEntreSaidas: R,
distanciaMaxima: S, tipoEdificacao: T, saidas: U, larguraEscada: N, ILUM: V, SIN: X, placaAreaMinima: Z,
EXT: _, ESC: $, rampaMaxima: aa, classificar: ba, ACS: da, acsObrigatoria: ea, param: o, tab: l
};
a.IncRegras = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
