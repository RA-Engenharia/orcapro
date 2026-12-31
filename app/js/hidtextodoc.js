/*RA:0fe0547b9ed76dcd3c6883e02df72a6f:f501edf6ff59c743913a6cf17202e74c*/
(function (a) {
"use strict";
function b(N) { return Array.isArray(N) ? N : []; }
function c(N) { return N && typeof N === "object" && !Array.isArray(N) ? N : {}; }
function d(N) { return b(N).filter(function (O) { return O && typeof O === "object" && !Array.isArray(O); }); }
var e = /([A-Za-zÀ-ÿ]+)\((s|es|ões|ães|ns|is|eis)\)/g;
function f(N, O, P) {
if (P) return N;
if (O === "ões" || O === "ães") return N.replace(/ão$/, "") + O;
if (O === "ns") return N.replace(/m$/, "") + O;
if (O === "is") return N.replace(/l$/, "") + O;
if (O === "eis") return N.replace(/[ei]l$/, "") + O;
return N + O;
}
var g = 160;
function h(N, O) {
var P = N.slice(Math.max(0, O - g), O).replace(/<\/?(?:td|th|tr|p|li|div|h\d|br|caption|table)\b[^>]*>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;|\u00a0/g, " ");
P = P.split(/\n|[.;!?|]\s/).pop();
var Q = /(?:^|[^\d.,])(\d+(?:[.,]\d+)*)[^\d]*$/.exec(P);
return Q ? Q[1] : null;
}
function i(N) {
var O = String(N == null ? "" : N);
if (O.indexOf("(") < 0) return O;
return O.replace(e, function (P, Q, R, S) { return f(Q, R, h(O, S) === "1"); });
}
var j = "lavatório lavatórios higiênica higiênico higiênicas ventilação inspeção soldável soldáveis roscável ligação ligações redução reduções pressão pressões saída saídas reservatório reservatórios reservação alimentação " +
"distribuição dormitório dormitórios mínimo mínima mínimos mínimas máximo máxima máximos máximas desnível latão água águas série séries opções catálogo catálogos metálico metálica plástico plástica mictório mictórios válvula válvulas " +
"vazão vazões tubulação tubulações descrição situação verificação verificações instalação instalações conexão conexões junção junções sifão máquina máquinas área áreas nível níveis código códigos critério critérios crítico crítica " +
"bidê residência fogão pavimentação elevação elevações posição seção seções proteção sucção sanitário sanitária sanitários sanitárias hidráulico hidráulica hidráulicas elétrico elétrica diâmetro diâmetros nominação declaração";
var k = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ç": "c" };
function l(N) { return N.replace(/[áàâãéêíóôõúç]/g, function (O) { return k[O]; }); }
var m = {};
j.split(" ").forEach(function (N) { m[l(N)] = N; });
function n(N) {
return N.replace(/[A-Za-zÀ-ÿ]{4,}/g, function (O, P, Q) {
var R = O.toLowerCase(); if (!Object.prototype.hasOwnProperty.call(m, R)) return O;
if (O !== R && O !== R.charAt(0).toUpperCase() + R.slice(1)) return O;
var S = P ? Q.charAt(P - 1) : "", T = Q.substr(P + O.length, 2);
if (/[\w.\/\-:=@#\\]/.test(S) || /^(?:[\w\/\-=@\\(]|[.:][A-Za-z0-9])/.test(T)) return O;
return O === R ? m[R] : m[R].charAt(0).toUpperCase() + m[R].slice(1);
});
}
var o = [
[/\b(joelho|curva)\s?(45|90)\b(?!\s*°|[,.]\d|\s*(?:mm|x|×))/gi, "$1 $2°"],
[/\bte (?=(?:de )?(?:sa[ií]da|passagem|redu[çc][ãa]o|normal|curto|lateral|direto))/g, "tê "],
[/\bsa[ií]da lateral\b/g, "saída lateral"],
[/\bluva bucha\b/g, "luva com bucha"],
[/\bdarcy\b/g, "Darcy-Weisbach"],
[/\bfair_?[ -]?whipple(?:_hsiao)?\b/g, "Fair-Whipple-Hsiao"],
[/\bmétodo: pesos\b/g, "método dos pesos relativos"],
[/\s*\((?:entrada|opcoes|opções|cfg|config|parametros)(?:\.\w+)+\)/g, ""],
[/\bnenhuma linha de [^\[(|<]*? com [\[(]([^\])]*)[\])]/g, function (N, O) { var P = /aparelho\s*[=:]\s*([^,;]+)/.exec(O); return "a tabela da norma não traz linha própria para " + (P ? P[1].replace(/_/g, " ").trim() : "este caso"); }],
[/\btab\.\s+(?=(?:Tabelas?|Figuras?|Quadros?|itens|item)\b)/gi, ""],
[/\bp\.\s+(?=p\.\s?\d)/g, ""],
[/\((p\.\s?\d+)\s\((?:Tabela|item)[^()]*\)\)/g, "($1)"],
[/\bdestravar o trecho para o (?:motor|cálculo) aumentar o DN\b/g, "liberar o diâmetro do trecho para o cálculo aumentar o DN"],
[/\bDN travado \(verificado, não alterado\)/g, "diâmetro fixado no projeto (verificado)"],
[/\(trecho travado\)/g, "(diâmetro fixado no projeto)"],
[/\(travado\)/g, "(DN fixado)"],
[/\btraçado do HidRota\b/g, "traçado do projeto"],
[/\b(rede|via|iluminação) publica\b/g, "$1 pública"],
[/\bRede rede-auto\b/g, "Rede externa de esgoto"],
[/\bcaixa dagua\b/gi, "caixa d'água"],
[/\(\s*§\s*[\d.]+\s*\)/g, ""],
[/\bfalta entrada\.alimentador\b/g, "faltam os dados do alimentador predial"],
[/\binforme entrada\.alimentador\.pressao_kpa \((press[ãa]o [^)]*)\), comprimento[_ ]m e desn[ií]vel[_ ]m/g, "informar a $1, o comprimento e o desnível do alimentador"],
[/\binforme entrada\.opcoes\.altitude_m\b/g, "informar a altitude do local"],
[/\bfalta programa\.aparelhos_minimos\b/g, "falta a tabela de aparelhos mínimos para este uso"],
[/\s*\(bombas\.npsh\.margem\)/g, ""],
[/\bbombas\.npsh\.margem\b/g, "margem de NPSH exigida para a bomba"],
[/\bHidAF \((método[^)]*)\) no trecho\s*(?=$|\|)/g, "cálculo da água fria ($1)"],
[/\bHidAF\b/g, "cálculo da água fria"],
[/\bfica onde o motor o p[ôo]s\b/g, "segue o traçado do projeto"],
[/\s*\(K —\)/g, ""],
[/(perdas localizadas: [^+|]*?= ([\d.,]+ m)) = \2(?![\w.,]*\d)/g, "$1"],
[/(\d[\d.]* L)( \([^()]+\))? = \1(?![\w\/])/g, "$1$2"],
[/\b1 (opç[ãa]o|alternativa) avaliadas\b/g, "1 $1 avaliada"],
[/\buse a hid-caixa-dagua do catálogo\b/g, "use a caixa d'água do catálogo"],
[/ · primária(?=\)|$|\||;|,)/g, ""],
[/secundária · secundária\b/g, "secundária"],
[/ · secundária(?=\))/g, ", fonte secundária"],
[/ \(SINAPI \d+ - (junção de redução invertida)\)/g, " ($1)"]
];
var p = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "+": "" };
function q(N) { return N.replace(/(^|[^\w.,])(\d+)(?:[.,](\d+))?e([+-]?)0*(\d{1,2})(?![\w.,]*\d)/g, function (O, P, Q, R, S, T) { return P + Q + (R ? "," + R : "") + " × 10" + (S + T).replace(/./g, function (U) { return p[U]; }); }); }
var r = { max: "máximo", min: "mínimo", dn: "DN", rt: "responsável técnico", pressao: "pressão", vazao: "vazão", geracao: "geração", captacao: "captação", precipitacao: "precipitação", recuperacao: "recuperação", recirculacao: "recirculação", isolamento: "isolamento", termica: "térmica",
documentacao: "documentação", orientacao: "orientação", populacao: "população", separacao: "separação", atmosferica: "atmosférica", valvula: "válvula", alivio: "alívio", simplificada: "simplificada", aguas: "águas", agua: "água", conexao: "conexão", cruzada: "cruzada", eficiencia: "eficiência", dif: "diferença de", area: "área", nivel: "nível", saida: "saída", acessiveis: "aparelhos acessíveis",
incendio: "incêndio", termico: "térmico", distancia: "distância", acumulacao: "acumulação", vazoes: "vazões", contribuicao: "contribuição", infiltracao: "infiltração", decisoes: "decisões", automaticas: "automáticas", gas: "gás", iluminacao: "iluminação", obstrucoes: "obstruções", disponivel: "disponível", condicoes: "condições",
confirmacoes: "confirmações", isencoes: "isenções", isencao: "isenção", ocupacao: "ocupação", projecao: "projeção", instalacao: "instalação", servico: "serviço", nos: "nós", obstaculos: "obstáculos", formula: "fórmula", padrao: "padrão", parametros: "parâmetros", pecas: "peças", periodo: "período", referencia: "referência", af: "água fria", aq: "água quente", cg: "caixa de gordura",
codigo: "código", conferencia: "conferência", revisao: "revisão", revisoes: "revisões", desinfeccao: "desinfecção", disposicao: "disposição", metodo: "método", mes: "mês", minima: "mínima", npsh: "NPSH", uhc: "UHC", til: "TIL", ifc: "IFC", n: "número de", dif: "diferença de" };
var s = { "carga incêndio": "carga de incêndio", "curva perda": "curva de perda", "tempo recuperação": "tempo de recuperação", "coletor área": "área do coletor", "diferença de pressão misturador": "diferença de pressão no misturador", "válvula alívio": "válvula de alívio", "válvula alívio descarga": "descarga da válvula de alívio", "comprimento retorno": "comprimento do retorno", "nível água": "nível d'água", "nível água máximo": "nível d'água máximo",
"caixas gordura": "caixas de gordura", "coeficiente escoamento": "coeficiente de escoamento", "meta atendimento": "meta de atendimento", "horas funcionamento": "horas de funcionamento", "quantidade bombas": "quantidade de bombas", "tempo fechamento": "tempo de fechamento", "período retorno anos": "período de retorno", "limitador temperatura": "limitador de temperatura", "limitador45": "limitador de 45 °C", "fonte válvula alívio": "fonte da válvula de alívio",
"fonte vazões": "fonte das vazões", "fonte distância": "fonte da distância", "fonte clima": "fonte do clima", "fonte intensidade": "fonte da intensidade", "fonte diferença de pressão": "fonte da diferença de pressão", "posto referência": "posto de referência", "temperatura máxima geração": "temperatura máxima de geração", "acumulação mínima": "temperatura mínima de acumulação", "distância máxima sem retorno": "distância máxima sem retorno", "t mês frio": "temperatura da água no mês mais frio", "fórmula perda": "fórmula da perda de carga", "margem NPSH": "margem de NPSH",
"confirmações responsável técnico": "confirmações do responsável técnico", "reserva água quente": "reserva de água quente", "temperatura instalação": "temperatura de instalação", "área sistema": "área do sistema", "defletor teto": "distância do defletor ao teto", "leq": "comprimento equivalente", "enterrada fora projeção": "rede enterrada fora da projeção", "pontos extra água fria": "pontos extras de água fria", "número de hidrantes": "número de hidrantes", "contribuição l hab dia": "contribuição por habitante", "dbo g hab dia": "DBO por habitante" };
var t = /^(pressão|vazão|temperatura|velocidade|distância|altura|acumulação|área|coluna|profundidade|intensidade)/;
var u = /^(fonte|tipo|uso|pontos|area_m2|projeto|modo|demanda|rede)$/;
function v(N) {
var O = N.replace(/\[[^\]]*\]?/g, "").split(".").filter(Boolean), P = O[O.length - 1] || "";
function Q(S) { return S.replace(/_(?:L|Ls|kpa|kPa|mm|mm_h|m|m2|m3|m3h|m3_dia|C|h|s|l_h|l_s|l_min|ms|m_m|W|W_m|MJm2|pct|cm)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").split(" ").map(function (T) { var U = T.toLowerCase(); return r[U] || U; }).join(" "); }
function R(S) { if (t.test(S)) S = S.replace(/máximo/, "máxima").replace(/mínimo/, "mínima"); return s[S] || S; }
return R(Q(P)) + (u.test(P) && O.length > 1 ? " (" + R(Q(O[O.length - 2])) + ")" : "");
}
function w(N) {
if (!/\b(?:entrada|opcoes)\.[a-zA-Z]/.test(N)) return N;
return N.replace(/\s*\((?:informe |informar )?(?:entrada|opcoes)\.[^()]*\)/g, "").replace(/\b(falta|informe|informar|declarar em|corrigir|pedida em)?(\s*)(?:entrada|opcoes)\.([a-zA-Z][\w]*(?:\[[^\]]*\])?(?:\.[a-zA-Z<][\w<>]*(?:\[[^\]]*\])?)*)/g, function (O, P, Q, R) { return (P === "falta" ? "falta informar" : P || "") + Q + v(R); });
}
function x(N) { o.forEach(function (O) { N = N.replace(O[0], O[1]); }); return w(q(N)); }
function y(N) {
var O = String(N == null ? "" : N);
if (!/[a-zà-ÿ]/.test(O)) return O;
return n(x(i(O))).replace(/\s+([,.;])(?!\d)/g, "$1");
}
var z = [["agua_fria", "T"], ["agua_quente", "Q"], ["esgoto", "E"], ["pluvial", "P"]];
function A(N) {
var O = {}, P = {}, Q = [], R = [];
N.forEach(function (T, U) { if (T.de != null) (O[T.de] = O[T.de] || []).push(U); if (T.para != null) P[T.para] = 1; });
function S(T) { var U = [T]; while (U.length) { var V = U.pop(); if (Q[V]) continue; Q[V] = 1; R.push(N[V]); b(O[N[V].para]).slice().reverse().forEach(function (W) { if (!Q[W]) U.push(W); }); } }
N.forEach(function (T, U) { if (!P[T.de]) S(U); });
N.forEach(function (T, U) { if (!Q[U]) S(U); });
return R;
}
function B(N) { var O = {}; for (var P in N) if (Object.prototype.hasOwnProperty.call(N, P)) O[P] = N[P]; return O; }
function C(N) { return /ducha_higienica/.test(String(N.chave) + " " + String(N.motivo || "")) && /es\.aparelhos/.test(String(N.chave) + " " + String(N.motivo || "")); }
function D(N) {
if (!N || typeof N !== "object" || !N.sistemas) return N;
var O = B(N); O.sistemas = B(N.sistemas);
if (Array.isArray(N.pendencias)) O.pendencias = N.pendencias.filter(function (P) { return !C(c(P)); });
if (Array.isArray(N.decisoesAutomaticas)) O.decisoesAutomaticas = N.decisoesAutomaticas.map(function (P) { if (!P || !Array.isArray(P.pendencias) || !P.pendencias.some(function (R) { return C(c(R)); })) return P; var Q = B(P); Q.pendencias = P.pendencias.filter(function (R) { return !C(c(R)); }); return Q; });
z.forEach(function (P) { var Q = O.sistemas[P[0]]; if (Q && Array.isArray(Q.trechos) && d(Q.trechos).length === Q.trechos.length) { O.sistemas[P[0]] = B(Q); O.sistemas[P[0]].trechos = A(Q.trechos); } });
return O;
}
var E = [[/caixa_?acoplada/, "BCA"], [/bacia|vaso/, "BS"], [/lavat|cuba/, "LV"], [/lavar_?roupa/, "MLR"], [/lavar_?lou/, "MLL"], [/ducha_?hig/, "DC"], [/chuveiro|ducha/, "CH"], [/tanque/, "TANQUE"], [/mict/, "MIC"], [/bide/, "BI"],
[/banheira|ofuro/, "BH"], [/bebedouro/, "BEB"], [/jardim/, "TJ"], [/torneira_?limp/, "TL"], [/pia/, "PIA"], [/caixa_?sif/, "CS"], [/ralo_?sif/, "RS"], [/ralo_?sec/, "RSE"], [/ralo_?lin/, "RL"], [/ralo/, "RSE"], [/filtro/, "FILTRO"]];
function F(N) { var O = l(String(N || "").toLowerCase()); for (var P = 0; P < E.length; P++) if (E[P][0].test(O)) return E[P][1]; return ""; }
function G(N) { return (N < 10 ? "0" : "") + N; }
function H(N) { return typeof N === "string" && /[a-z]/.test(N) && /\d|-|:|_/.test(N) && !/\s/.test(N); }
function I(N, O) {
var P = 0, Q = {}, R = c(c(N).sistemas), S = {}, T = [], U = {};
function V(Y, Z) { if (H(Y) && !Object.prototype.hasOwnProperty.call(Q, Y)) Q[Y] = Z; }
z.forEach(function (Y) {
var Z = 0;
A(d(c(R[Y[0]]).trechos)).forEach(function (_) {
var $ = _.aresta || _.id; if (!H($) && !H(_.id)) return;
Z++; V($, Y[1] + "-" + G(Z)); V(_.id, Y[1] + "-" + G(Z));
if (typeof $ === "string" && $.indexOf("ac:") === 0) V($.slice(3), Y[1] + "-" + G(Z));
});
});
d(c(R.esgoto).ventilacao).forEach(function (Y, Z) { V(Y.id, "V-" + G(Z + 1)); V(Y.aresta, "V-" + G(Z + 1)); });
function W(Y, Z) { if (!Z || !H(Y) || U[Y]) return; U[Y] = 1; if (!S[Z]) { S[Z] = []; T.push(Z); } S[Z].push(Y); }
["agua_fria", "agua_quente", "esgoto"].forEach(function (Y) { d(c(R[Y]).pontos).forEach(function (Z) { W(Z.famInst || Z.peca, F(Z.aparelho)); }); });
d(c(R.esgoto).caixas).forEach(function (Y) { W(Y.id, "CS"); });
d(c(c(N).reservatorios).modelo).forEach(function (Y) { W(Y.id, "CX"); });
T.forEach(function (Y) {
var Z = S[Y].sort(function (_, $) { return _.length - $.length || (_ < $ ? -1 : 1); });
Z.forEach(function (_, $) { V(_, Y + (Z.length > 1 || Y === "CX" ? "-" + ($ + 1) : "")); });
});
d(c(N).decisoesAutomaticas).forEach(function (Y) { var Z = /^Ambiente\s+(\S+)\s*\(/.exec(String(Y.elemento || "")); if (!Z || !H(Z[1]) || Object.prototype.hasOwnProperty.call(Q, Z[1])) return; P++; V(Z[1], c(O)[Z[1]] || c(O)[Z[1].replace(/^amb/, "")] || G(P)); });
function X(Y) { var Z = /-(ci|cg)-?(\d+)$/.exec(String(Y || "")); if (Z) V(Y, Z[1].toUpperCase() + "-" + G(Number(Z[2]))); }
d(c(N).verificacoes).forEach(function (Y) { X(Y.alvo); });
d(c(N).avisos).forEach(function (Y) { b(Y.elementos).forEach(X); });
return Q;
}
function J(N) {
var O = Object.keys(N).sort(function (P, Q) { return Q.length - P.length; });
return O.length ? new RegExp("(^|[^\\w\\-:.#\\/])(" + O.map(function (P) { return P.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")(?![\\w\\-]|\\.\\w)", "g") : null;
}
function K(N) {
var O = J(N || {});
return function (P) { var Q = String(P == null ? "" : P); return O ? Q.replace(O, function (R, S, T) { return S + N[T]; }) : Q; };
}
function L(N, O) { return K(O)(N); }
var M = { VERSAO: 1, texto: y, plural: i, acentos: n, preparar: D, mapaIds: I, trocador: K, ids: L, siglaDe: F };
a.HidTextoDoc = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
