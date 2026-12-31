/*RA:c9026e6de147e09667040a476d262777:9dfc91b706040fed65ec951c4bfaff94*/
(function (a) {
"use strict";
var b = "Planilha orçamentária completa";
var c = "arred2";
var d = { composicao: "COMP-", insumo: "INS-" };
function e() { return a.Util; }
function f(N) {
if (N == null) return "";
if (typeof N === "object") {
if (N instanceof Date) return N.toISOString().slice(0, 10);
if (N.result != null) return typeof N.result === "object" ? "" : String(N.result);
if (N.richText) return N.richText.map(function (O) { return O.text; }).join("");
if (N.text != null) return String(N.text);
return "";
}
return String(N);
}
function g(N) {
if (N && typeof N === "object") N = (N.result != null && typeof N.result !== "object") ? N.result : f(N);
return e().num(N);
}
function h(N) { return f(N).replace(/\s+/g, " ").trim(); }
function i(N) {
N = String(N == null ? "" : N).toLowerCase();
try { N = N.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (O) {}
return N.replace(/[.\-_\/:]+/g, " ").replace(/\s+/g, " ").trim();
}
function j(N) { return Math.round((Number(N) || 0) * 100) / 100; }
function k(N) { return /^\d+(\.\d+)*$/.test(N); }
function l(N) {
var O = e();
return (O && O.unidadeChave) ? O.unidadeChave(N) : i(N).replace(/[^a-z0-9]/g, "");
}
var m = {
item: ["item"],
codigo: ["codigo"],
banco: ["banco"],
descricao: ["descricao"],
tipo: ["tipo"],
unidade: ["und", "unid", "unidade"],
quantidade: ["quant", "quantidade", "qtd", "qtde"],
valorUnit: ["valor unit", "valor unitario", "custo unit", "custo unitario"],
total: ["total"]
};
function n(N) {
var O = {};
(N || []).forEach(function (P, Q) {
var R = i(f(P));
if (!R) return;
for (var S in m) {
if (m.hasOwnProperty(S) && O[S] == null && m[S].indexOf(R) >= 0) { O[S] = Q; break; }
}
});
return O;
}
function o(N) {
var O = Math.min((N || []).length, 20);
for (var P = 0; P < O; P++) {
var Q = n(N[P]);
if (Q.item != null && Q.codigo != null && Q.banco != null && Q.descricao != null &&
Q.quantidade != null && Q.valorUnit != null) return { linha: P, col: Q };
}
return null;
}
var p = {
"acre": "AC", "alagoas": "AL", "amapa": "AP", "amazonas": "AM", "bahia": "BA", "ceara": "CE",
"distrito federal": "DF", "espirito santo": "ES", "goias": "GO", "maranhao": "MA",
"mato grosso": "MT", "mato grosso do sul": "MS", "minas gerais": "MG", "para": "PA",
"paraiba": "PB", "parana": "PR", "pernambuco": "PE", "piaui": "PI", "rio de janeiro": "RJ",
"rio grande do norte": "RN", "rio grande do sul": "RS", "rondonia": "RO", "roraima": "RR",
"santa catarina": "SC", "sao paulo": "SP", "sergipe": "SE", "tocantins": "TO"
};
function q(N) {
var O = i(N).toUpperCase();
if (!O) return "";
if (/^PROPRI/.test(O)) return "PROPRIA";
if (/^SINAPI/.test(O)) return "SINAPI";
if (/^SICRO/.test(O)) return "SICRO";
var P = O.split(" ")[0].replace(/[^A-Z0-9]/g, "");
return P || O;
}
function r(N, O) {
var P = String(O == null ? "" : O).replace(/\s+/g, "");
if (N === "SINAPI" && /^\d+$/.test(P)) P = P.replace(/^0+(?=\d)/, "");
return P;
}
function s(N) {
return String(N || "").split(/[\n;]+/).map(function (O) { return O.trim(); }).filter(Boolean).map(function (O) {
var P = O.match(/^(.+?)\s*-\s*(\d{1,2})\s*\/\s*(\d{4})\s*(?:-\s*(.+))?$/);
if (!P) return { nome: O, fonte: q(O), competencia: "", estado: "", uf: "" };
var Q = String(P[4] || "").trim();
var R = p[i(Q)] || (/^[A-Z]{2}$/.test(Q) ? Q : "");
var S = P[2].length === 1 ? "0" + P[2] : P[2];
return { nome: P[1].trim(), fonte: q(P[1]), competencia: P[3] + "-" + S, estado: Q, uf: R };
});
}
function t(N) {
var O = { obra: "", bancosTexto: "", bancos: [], bdi: null, encargosTexto: "", desonerado: null, uf: "", competencia: "" };
for (var P = 0; P < Math.min(4, (N || []).length - 1); P++) {
var Q = N[P] || [], R = N[P + 1] || [];
for (var S = 0; S < Q.length; S++) {
var T = i(f(Q[S])), U = R[S];
if (T === "obra" && !O.obra) O.obra = h(U);
else if (T === "bancos" && !O.bancosTexto) O.bancosTexto = f(U).trim();
else if ((T === "b d i" || T === "bdi") && O.bdi == null && h(U)) O.bdi = g(U);
else if (T === "encargos sociais" && !O.encargosTexto) O.encargosTexto = h(U);
}
}
O.bancos = s(O.bancosTexto);
var V = O.bancos.filter(function (X) { return X.fonte === "SINAPI"; })[0] || O.bancos[0];
if (V) { O.uf = V.uf; O.competencia = V.competencia; }
var W = i(O.encargosTexto);
if (/^nao desonerad/.test(W)) O.desonerado = false;
else if (/^desonerad/.test(W)) O.desonerado = true;
return O;
}
function u(N, O) {
var P = O.col, Q = [], R = {};
for (var S = O.linha + 1; S < N.length; S++) {
var T = N[S] || [];
for (var U = 0; U < T.length; U++) {
var V = i(f(T[U]));
if (V === "total sem bdi" || V === "total do bdi" || V === "total geral") {
for (var W = U + 1; W < T.length; W++) {
var X = h(T[W]);
if (X && i(X) !== V) {
R[V === "total sem bdi" ? "semBdi" : (V === "total do bdi" ? "bdi" : "geral")] = g(T[W]);
break;
}
}
}
}
var Y = h(T[P.item]).replace(/\.$/, "");
if (!k(Y)) continue;
var Z = h(T[P.codigo]), _ = h(T[P.banco]);
var $ = h(T[P.descricao]);
var aa = Y.split(".").length;
if (!Z && !_) { Q.push({ tipo: "grupo", numero: Y, nome: $, nivel: aa }); continue; }
var ba = q(_);
Q.push({
tipo: "item", numero: Y, nivel: aa, linha: S + 1,
codigoOrigem: Z, banco: _, fonte: ba,
codigo: ba === "PROPRIA" ? "" : r(ba, Z),
descricao: $, unidade: h(T[P.unidade]),
quantidade: g(T[P.quantidade]), valorUnit: g(T[P.valorUnit])
});
}
return { linhas: Q, totais: R };
}
function v(N, O) {
var P = N[O.linha + 1] || [], Q = { mo: -1, eq: -1, mat: -1, total: -1 };
for (var R = O.col.valorUnit + 1; R < P.length; R++) {
var S = i(f(P[R]));
if (S === "m o" && Q.mo < 0) Q.mo = R;
else if (Q.mo >= 0 && S === "eq" && Q.eq < 0) Q.eq = R;
else if (Q.mo >= 0 && S === "mat" && Q.mat < 0) Q.mat = R;
else if (Q.mo >= 0 && S === "total" && Q.total < 0) { Q.total = R; break; }
}
return (Q.mo >= 0 && Q.eq >= 0 && Q.mat >= 0 && Q.total >= 0) ? Q : null;
}
function w(N, O) {
var P = v(N, O);
if (!P) return null;
var Q = {};
for (var R = O.linha + 2; R < N.length; R++) {
var S = N[R] || [];
var T = h(S[O.col.item]).replace(/\.$/, "");
if (!k(T) || !h(S[O.col.codigo])) continue;
Q[T] = { mo: g(S[P.mo]), eq: g(S[P.eq]), mat: g(S[P.mat]), total: g(S[P.total]) };
}
return Q;
}
var x = { "composicao": "composicao", "composicao auxiliar": "auxiliar", "insumo": "insumo" };
function y(N) {
for (var O = 0; O < (N || []).length; O++) {
if (x[i(f((N[O] || [])[0]))]) return true;
}
return false;
}
function z(N) {
var O = [], P = null, Q = null, R = "";
for (var S = 0; S < N.length; S++) {
var T = N[S] || [];
var U = i(f(T[0]));
if (U === "composicoes principais") { R = "principal"; continue; }
if (U === "composicoes auxiliares") { R = "auxiliar"; continue; }
var V = n(T);
if (V.codigo != null && V.banco != null && V.descricao != null && V.quantidade != null) {
Q = V;
var W = h(T[0]);
P = { numero: k(W) ? W : "", secao: R, principal: null, filhos: [], linha: S + 1 };
O.push(P);
continue;
}
if (!P || !Q) continue;
var X = x[U];
if (!X) continue;
var Y = {
tipoLinha: X, codigoOrigem: h(T[Q.codigo]), banco: h(T[Q.banco]),
descricao: h(T[Q.descricao]), tipo: Q.tipo != null ? h(T[Q.tipo]) : "",
unidade: h(T[Q.unidade]), coeficiente: g(T[Q.quantidade]),
valorUnit: g(T[Q.valorUnit]), total: Q.total != null ? g(T[Q.total]) : 0
};
Y.fonte = q(Y.banco);
if (!P.principal) P.principal = Y; else P.filhos.push(Y);
}
return O.filter(function (Z) { return !!Z.principal; });
}
var A = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function B(N) {
var O = i(N.tipo);
if (N.tipoLinha === "insumo") {
if (/^mao de obra/.test(O) || /encargos complementares/.test(O)) return "MAO DE OBRA";
if (/^equipamento/.test(O)) return "EQUIPAMENTO";
return "MATERIAL";
}
var P = String(N.descricao || "").toUpperCase(), Q = i(N.unidade);
if (A.test(P)) return "MAO DE OBRA";
if (Q === "chp" || Q === "chi" || /custos horarios/.test(O)) return "EQUIPAMENTO";
return "COMPOSICAO AUXILIAR";
}
function C(N) {
var O = a.ComposicaoPropria;
if (O && O.catDe) return O.catDe(N);
var P = String(N || "").toUpperCase();
return /MAO|ENCARGO/.test(P) ? "MO" : (/EQUIP/.test(P) ? "EQ" : "MAT");
}
function D(N) {
var O = a.ComposicaoPropria;
if (O && O.custo) return O.custo(N, c);
var P = { total: 0, mo: 0, mat: 0, eq: 0 };
(N || []).forEach(function (Q) {
var R = j(Number(Q.coeficiente) * Number(Q.custoUnitario)), S = C(Q.categoria);
P.total += R; if (S === "MO") P.mo += R; else if (S === "EQ") P.eq += R; else P.mat += R;
});
return { total: j(P.total), mo: j(P.mo), mat: j(P.mat), eq: j(P.eq) };
}
function E(N) {
var O = String(N || "").replace(/^\s*[A-Z]{2,6}\s*-\s*/, "").trim();
var P = a.ComposicaoPropria;
return (P && P.grupoDoCriador) ? P.grupoDoCriador(O) : "OUTROS";
}
function F(N, O) { return (N === "composicao" ? "C:" : "I:") + String(O || "").replace(/\s+/g, ""); }
function G(N, O) {
var P = [], Q = null, R = {};
function S() {
if (!Q) { Q = { numero: "", nome: "Serviços", subetapas: [], itens: [] }; P.push(Q); }
return Q;
}
N.forEach(function (T) {
var U = T.numero.split(".").slice(0, -1).join(".");
if (T.tipo === "grupo") {
if (T.nivel === 1) {
Q = { numero: T.numero, nome: T.nome, subetapas: [], itens: [] };
P.push(Q);
R[T.numero] = { etapa: Q, sub: null, caminho: [] };
return;
}
var V = R[U] || { etapa: S(), sub: null, caminho: [] };
var W = V.caminho.concat([T.nome]);
var X = { numero: T.numero, nome: W.join(" › "), nItens: 0 };
V.etapa.subetapas.push(X);
R[T.numero] = { etapa: V.etapa, sub: X, caminho: W };
return;
}
var Y = R[U] || { etapa: S(), sub: null };
T.subNumero = Y.sub ? Y.sub.numero : "";
if (Y.sub) Y.sub.nItens++;
Y.etapa.itens.push(T);
});
P.forEach(function (T) {
var U = T.subetapas.some(function (W) { return W.nItens > 0; });
var V = T.itens.filter(function (W) { return !W.subNumero; });
if (U && V.length) {
O.push("Na etapa " + (T.numero || "") + " " + T.nome + ", " + V.length +
" item(ns) fora de sub etapa (" + V.slice(0, 3).map(function (W) { return W.numero; }).join(", ") +
") ganham numeração nova: o OrçaPRO numera os itens soltos antes das sub etapas. O número do arquivo fica guardado no item.");
}
});
return P;
}
function H(N, O) {
return (N || []).map(function (P) {
var Q = String(P.fonte || "").toUpperCase();
var R = O ? !!P.chaveProprio : (Q === "PROPRIA" || Q === "PROPRIO");
var S = R ? ("P|" + i(P.descricao)) : (Q + "|" + String(P.codigo));
return S + "|" + (Math.round(Number(P.coeficiente) * 1e6) / 1e6) + "|" + j(P.custoUnitario);
}).sort().join("#");
}
function I(N) { return (N.tipo === "composicao" && N.insumos && N.insumos.length) ? "composicao" : "insumo"; }
function J(N, O) {
if (Math.abs(j(N.custo.total) - j(O.custoUnitario)) >= 0.005) return false;
if (i(N.descricao) !== i(O.descricao) || l(N.unidade) !== l(O.unidade)) return false;
if (I(N) === "composicao") return H(N.insumos, true) === H(O.insumos, false);
return true;
}
var K = {
nova: ["salvar", "naoSalvar"],
identica: ["manter", "copia"],
diferente: ["sobrescrever", "copia", "naoSalvar"],
mesmaDescricao: ["manter", "sobrescrever", "copia", "naoSalvar"]
};
var L = { nova: "salvar", identica: "manter", diferente: "", mesmaDescricao: "" };
var M = {
NOME: b,
METODO: c,
PREFIXO: d,
OPCOES: K,
detectar: function (N) {
var O = "";
(N || []).forEach(function (P) {
if (O || !P || !P.matriz) return;
var Q = o(P.matriz);
if (!Q) return;
for (var R = Q.linha + 1; R < P.matriz.length; R++) {
var S = P.matriz[R] || [];
if (k(h(S[Q.col.item]).replace(/\.$/, "")) && h(S[Q.col.banco]) && h(S[Q.col.codigo])) { O = String(P.nome || "planilha"); break; }
}
});
return { ok: !!O, aba: O };
},
analisar: function (N, O) {
O = O || {};
var P = [];
N = (N || []).filter(function (ga) { return ga && ga.matriz && ga.matriz.length; });
var Q = null, R = null, S = [];
N.forEach(function (ga) {
var ha = i(ga.nome);
if (y(ga.matriz)) { S.push(ga); return; }
var ia = o(ga.matriz);
if (!ia) return;
if (v(ga.matriz, ia)) {
if (!R || /mo mat eq/.test(ha)) R = { aba: ga, tab: ia };
return;
}
if (!Q || (ha === "sintetico" && i(Q.aba.nome) !== "sintetico")) Q = { aba: ga, tab: ia };
});
if (!Q && R) Q = R;
if (!Q) return { ok: false, erro: "Não achei a tabela do orçamento (colunas Item, Código, Banco, Descrição, Quant. e Valor Unit)." };
var T = t(Q.aba.matriz);
var U = u(Q.aba.matriz, Q.tab);
var V = R ? w(R.aba.matriz, R.tab) : null;
var W = U.linhas.filter(function (ga) { return ga.tipo === "item"; });
if (!W.length) return { ok: false, erro: "A tabela do orçamento foi achada, mas não tem nenhum item com código e banco." };
var X = [];
S.forEach(function (ga) { X = X.concat(z(ga.matriz)); });
var Y = {};
X.forEach(function (ga) {
var ha = ga.principal;
var ia = ha.fonte + "|" + ha.codigoOrigem.replace(/\s+/g, "") + "|" + i(ha.descricao);
var ja = Y[ia];
if (!ja || ga.filhos.length > ja.filhos.length) Y[ia] = ga;
});
var Z = {}, _ = [];
function $(ga, ha) {
var ia = F(ga, ha.codigoOrigem);
var ja = Z[ia];
if (!ja) {
ja = Z[ia] = {
chave: ia, tipo: ga, codigoOrigem: String(ha.codigoOrigem || "").replace(/\s+/g, ""),
descricao: ha.descricao, unidade: ha.unidade, custoUnitario: ha.valorUnit,
categoria: ha.tipoLinha === "insumo" ? B(ha) : "", tipoOrigem: ha.tipo || "",
insumos: [], usadaEm: [], usadaEmComposicao: [], avisos: []
};
_.push(ia);
} else if (ha.valorUnit > 0 && ja.custoUnitario > 0 && Math.abs(ha.valorUnit - ja.custoUnitario) >= 0.005) {
ja.avisos.push("Aparece com dois preços no arquivo (" + ja.custoUnitario + " e " + ha.valorUnit + "); ficou o primeiro.");
}
if (!ja.tipoOrigem && ha.tipo) ja.tipoOrigem = ha.tipo;
if (!ja.categoria && ha.tipoLinha === "insumo") ja.categoria = B(ha);
return ja;
}
function aa(ga, ha) {
var ia = ga.tipoLinha === "auxiliar" ? "composicao" : "insumo";
var ja = {
codigo: "", fonte: ga.fonte, descricao: ga.descricao, unidade: ga.unidade,
coeficiente: ga.coeficiente, custoUnitario: ga.valorUnit, categoria: B(ga),
tipo: ia, codigoOrigem: ga.codigoOrigem.replace(/\s+/g, ""), tipoOrigem: ga.tipo
};
if (ga.fonte === "PROPRIA") {
var ka = $(ia, ga);
if (ka.usadaEmComposicao.indexOf(ha.chave) < 0) ka.usadaEmComposicao.push(ha.chave);
ja.chaveProprio = ka.chave;
} else {
ja.codigo = r(ga.fonte, ga.codigoOrigem);
}
return ja;
}
var ba = 0;
W.forEach(function (ga) {
if (ga.fonte !== "PROPRIA") return;
var ha = Y["PROPRIA|" + ga.codigoOrigem.replace(/\s+/g, "") + "|" + i(ga.descricao)];
var ia = (ha && ha.principal.tipoLinha === "insumo") ? "insumo" : "composicao";
if (!ha) ba++;
var ja = $(ia, ha ? ha.principal : { codigoOrigem: ga.codigoOrigem, descricao: ga.descricao, unidade: ga.unidade, valorUnit: ga.valorUnit, tipoLinha: "composicao", tipo: "" });
if (ja.usadaEm.indexOf(ga.numero) < 0) ja.usadaEm.push(ga.numero);
ga.chaveProprio = ja.chave;
});
X.forEach(function (ga) {
var ha = ga.principal;
if (ha.fonte !== "PROPRIA" || ha.tipoLinha === "insumo") return;
var ia = "PROPRIA|" + ha.codigoOrigem.replace(/\s+/g, "") + "|" + i(ha.descricao);
if (Y[ia] !== ga) return;
var ja = $("composicao", ha);
if (ga.filhos.length > ja.insumos.length) ja.insumos = ga.filhos.map(function (ka) { return aa(ka, ja); });
});
_.forEach(function (ga) {
var ha = Z[ga];
if (ha.tipo === "composicao" && ha.insumos.length) {
ha.custo = D(ha.insumos);
ha.grupo = E(ha.tipoOrigem);
ha.maoDeObra = ha.insumos.some(function (ka) { return C(ka.categoria) === "MO"; });
if (ha.custoUnitario > 0 && Math.abs(ha.custo.total - ha.custoUnitario) >= 0.01) {
ha.avisos.push("O custo refeito pelos insumos (" + ha.custo.total.toFixed(2) + ") difere do custo da planilha (" +
Number(ha.custoUnitario).toFixed(2) + "); o orçamento usa o da planilha, a composição gravada usa o dos insumos.");
}
} else {
if (ha.tipo === "composicao") {
ha.semEstrutura = true;
ha.avisos.push("A estrutura desta composição não veio no arquivo (faltam as abas CPUs/Analítico, ou ela não está lá): só dá para guardar como insumo de preço fechado.");
}
var ia = C(ha.categoria || "MATERIAL"), ja = Number(ha.custoUnitario) || 0;
ha.custo = { total: ja, mo: ia === "MO" ? ja : 0, mat: ia === "MAT" ? ja : 0, eq: ia === "EQ" ? ja : 0 };
}
});
if (ba) {
P.push(ba + " item(ns) próprio(s) do orçamento não têm a composição no arquivo — entram com o preço fechado da planilha.");
}
var ca = 0;
W.forEach(function (ga) {
var ha = V && V[ga.numero];
var ia = ha ? (ha.mo + ha.eq + ha.mat) : 0;
if (ha && ia > 0) {
var ja = ga.valorUnit / ia;
ga.custoMO = ha.mo * ja; ga.custoMAT = ha.mat * ja; ga.custoEQ = ha.eq * ja;
} else if (ga.chaveProprio && Z[ga.chaveProprio].custo && Z[ga.chaveProprio].custo.total > 0) {
var ka = Z[ga.chaveProprio].custo, la = ga.valorUnit / ka.total;
ga.custoMO = ka.mo * la; ga.custoMAT = ka.mat * la; ga.custoEQ = ka.eq * la;
} else { ga.custoMO = 0; ga.custoMAT = 0; ga.custoEQ = 0; ca++; }
});
if (!V) P.push("A aba \"Sintético c MO MAT EQ\" não veio: a divisão mão de obra/material/equipamento dos itens de banco oficial fica zerada (o custo total não muda).");
var da = G(U.linhas, P);
var ea = {};
W.forEach(function (ga) { var ha = ga.fonte || "?"; ea[ha] = (ea[ha] || 0) + 1; });
var fa = _.map(function (ga) { return Z[ga]; }).sort(function (ga, ha) {
if (ga.tipo !== ha.tipo) return ga.tipo === "composicao" ? -1 : 1;
return ga.codigoOrigem < ha.codigoOrigem ? -1 : (ga.codigoOrigem > ha.codigoOrigem ? 1 : 0);
});
return {
ok: true, formato: b, arquivo: String(O.arquivo || ""),
cabecalho: T, etapas: da, itens: W, proprias: fa, totais: U.totais,
abas: { sintetico: Q.aba.nome, divisao: R ? R.aba.nome : "", composicoes: S.map(function (ga) { return ga.nome; }) },
contagem: {
etapas: da.length,
subetapas: da.reduce(function (ga, ha) { return ga + ha.subetapas.filter(function (ia) { return ia.nItens > 0; }).length; }, 0),
itens: W.length, porFonte: ea,
composicoesProprias: fa.filter(function (ga) { return ga.tipo === "composicao"; }).length,
insumosProprios: fa.filter(function (ga) { return ga.tipo === "insumo"; }).length
},
avisos: P
};
},
classificar: function (N, O) {
O = O || {};
var P = e().arr(O.todos), Q = {};
P.forEach(function (T) { if (T && T.codigo != null) Q[String(T.codigo).trim().toLowerCase()] = T; });
var R = {};
function S(T) {
return { codigo: String(T.codigo), descricao: T.descricao || "", unidade: T.unidade || "",
custoUnitario: Number(T.custoUnitario) || 0, criadoPor: T.criadoPor || "", criadoEm: T.criadoEm || "",
tipoItem: String(T.tipoItem || "composicao") };
}
e().arr(N && N.proprias).forEach(function (T) {
var U = I(T);
T.alvo = d[T.tipo] + T.codigoOrigem;
T.existente = null; T.status = "nova"; T.mesmoCodigo = false;
var V = Q[T.alvo.toLowerCase()];
if (V) {
T.existente = S(V); T.mesmoCodigo = true;
T.status = J(T, V) ? "identica" : "diferente";
} else {
var W = P.filter(function (Z) {
var _ = String(Z.tipoItem || "composicao") === "insumo" ? "insumo" : "composicao";
return Z && _ === U && i(Z.descricao) === i(T.descricao) && l(Z.unidade) === l(T.unidade);
})[0];
if (W) { T.existente = S(W); T.status = J(T, W) ? "identica" : "mesmaDescricao"; }
}
if (T.mesmoCodigo) {
var X = 2, Y;
do { Y = X + "-" + T.alvo; X++; } while ((Q[Y.toLowerCase()] || R[Y.toLowerCase()]) && X < 1000);
T.codigoCopia = Y;
} else T.codigoCopia = T.alvo;
R[T.codigoCopia.toLowerCase()] = 1;
T.opcoes = K[T.status].slice();
T.padrao = L[T.status];
});
return N;
},
rotuloAcao: function (N, O) {
if (O === "salvar") return "Salvar como " + N.alvo;
if (O === "naoSalvar") return "Não salvar (fica só neste orçamento)";
if (O === "manter") return "Usar a que já existe (" + (N.existente ? N.existente.codigo : "") + ")";
if (O === "sobrescrever") return "Gravar por cima de " + (N.existente ? N.existente.codigo : "");
if (O === "copia") return "Salvar como cópia: " + N.codigoCopia;
return O;
},
rotuloStatus: function (N) {
if (N.status === "nova") return "Nova — não está no seu banco";
if (N.status === "identica") return "Já salva, igual (" + N.existente.codigo + ")";
if (N.status === "diferente") return "Já salva com OUTRO conteúdo (" + N.existente.codigo + ")";
if (N.status === "mesmaDescricao") return "Parecida: mesma descrição em " + N.existente.codigo;
return N.status;
},
planejarGravacao: function (N, O, P) {
P = P || {}; O = O || {};
var Q = e().arr(N && N.proprias), R = {}, S = {}, T = [], U = [];
Q.forEach(function (aa) {
R[aa.chave] = aa;
var ba = Object.prototype.hasOwnProperty.call(O, aa.chave) ? O[aa.chave] : aa.padrao;
if (!ba || e().arr(aa.opcoes).indexOf(ba) < 0) { T.push(aa); ba = ""; }
S[aa.chave] = ba;
});
if (T.length) {
return { ok: false, pendentes: T,
erro: "Falta decidir " + T.length + " item(ns) próprio(s) que já existem no seu banco: " +
T.slice(0, 4).map(function (aa) { return aa.alvo; }).join(", ") + (T.length > 4 ? "…" : "") + "." };
}
function V(aa) { return aa === "salvar" || aa === "sobrescrever" || aa === "copia"; }
var W = true, X = 0;
while (W && X++ < 50) {
W = false;
Q.forEach(function (aa) {
if (!V(S[aa.chave]) || I(aa) !== "composicao") return;
aa.insumos.forEach(function (ba) {
var ca = ba.chaveProprio && R[ba.chaveProprio];
if (!ca || S[ca.chave] !== "naoSalvar") return;
S[ca.chave] = ca.status === "nova" ? "salvar" : (ca.status === "identica" ? "manter" : "copia");
U.push(ca.alvo + " (" + ca.descricao + ") entrou mesmo desmarcado: a composição " + aa.alvo + " usa este item e não se sustenta sem ele.");
W = true;
});
});
}
var Y = {};
Q.forEach(function (aa) {
var ba = S[aa.chave];
Y[aa.chave] = ba === "salvar" ? aa.alvo
: ((ba === "manter" || ba === "sobrescrever") ? (aa.existente ? aa.existente.codigo : aa.alvo)
: (ba === "copia" ? aa.codigoCopia : null));
});
var Z = P.agora || new Date().toISOString();
var _ = [], $ = { novas: 0, sobrescritas: 0, copias: 0, mantidas: 0, ignoradas: 0 };
Q.forEach(function (aa) {
var ba = S[aa.chave];
if (ba === "manter") { $.mantidas++; return; }
if (ba === "naoSalvar") { $.ignoradas++; return; }
var ca = ba === "sobrescrever" ? aa.existente : null;
var da = {
codigo: Y[aa.chave], codigoSecundario: aa.codigoOrigem, descricao: aa.descricao, unidade: aa.unidade,
origem: "PROPRIA",
criadoEm: (ca && ca.criadoEm) || Z, atualizadoEm: Z,
criadoPor: (ca && ca.criadoPor) || P.autor || "",
importadoDe: { formato: b, arquivo: P.arquivo || N.arquivo || "", codigo: aa.codigoOrigem, em: Z }
};
if (I(aa) === "insumo") {
var ea = C(aa.categoria || "MATERIAL"), fa = Number(aa.custo.total) || 0;
if (aa.semEstrutura && (aa.custo.mo || aa.custo.eq)) ea = aa.custo.mo >= aa.custo.eq ? "MO" : "EQ";
da.tipoItem = "insumo"; da.categoria = ea; da.custoUnitario = fa;
da.custoMO = ea === "MO" ? fa : 0; da.custoMAT = ea === "MAT" ? fa : 0; da.custoEQ = ea === "EQ" ? fa : 0;
} else {
da.tipoItem = "composicao"; da.grupo = aa.grupo || "OUTROS"; da.metodo = c; da.modeloRef = "SINAPI";
da.maoDeObra = !!aa.maoDeObra; da.referenciaCodigo = "";
da.observacao = "Importada de uma " + b.toLowerCase() + " (código " + aa.codigoOrigem + " no arquivo).";
da.custoUnitario = aa.custo.total; da.custoMO = aa.custo.mo; da.custoMAT = aa.custo.mat; da.custoEQ = aa.custo.eq;
da.insumos = aa.insumos.map(function (ga) {
return { codigo: ga.chaveProprio ? Y[ga.chaveProprio] : ga.codigo,
fonte: ga.chaveProprio ? "PROPRIA" : ga.fonte, descricao: ga.descricao, unidade: ga.unidade,
coeficiente: ga.coeficiente, custoUnitario: ga.custoUnitario, categoria: ga.categoria, tipo: ga.tipo };
});
}
_.push(da);
$[ba === "salvar" ? "novas" : (ba === "sobrescrever" ? "sobrescritas" : "copias")]++;
});
return { ok: true, gravar: _, codigoPorChave: Y, acao: S, avisos: U, resumo: $ };
},
montarOrcamento: function (N, O) {
O = O || {};
var P = a.Orcamento, Q = a.Bdi, R = N.cabecalho || {}, S = O.codigoPorChave || {};
var T = P.novo({ nome: O.nome || R.obra || "Orçamento importado", cliente: O.cliente || "", obra: O.obra != null ? O.obra : (R.obra || "") });
if (R.uf) T.uf = R.uf;
if (R.competencia) T.competenciaSinapi = R.competencia;
P.garantirConfig(T);
if (typeof R.desonerado === "boolean") {
T.desonerado = R.desonerado;
T.config.encargos.tipo = R.desonerado ? "desonerado" : "nao_desonerado";
}
T.config.arredondamento = c;
T.config.bdiIncidencia = "unitario";
if (R.bdi != null && isFinite(R.bdi)) {
var U = (Q && Q.paramsParaPercentual) ? Q.paramsParaPercentual(R.bdi) : null;
T.bdi = { modeloId: "custom", params: U, percentual: R.bdi };
}
e().arr(N.etapas).forEach(function (V) {
P.addEtapa(T, V.nome || "Etapa");
var W = T.etapas[T.etapas.length - 1], X = {}, Y = {};
V.subetapas.forEach(function (Z) {
if (!Z.nItens) return;
var _ = P.addSubEtapa(T, W.id, Z.nome, false);
if (_) X[Z.numero] = _.id;
});
V.itens.forEach(function (Z) {
var _, $;
if (Z.fonte === "PROPRIA") {
var aa = S[Z.chaveProprio];
if (aa) { _ = aa; $ = "PROPRIA"; } else { _ = Z.codigoOrigem; $ = "PROPRIO"; }
} else { _ = Z.codigo; $ = Z.fonte || null; }
var ba = { codigo: _, baseFonte: $, descricao: Z.descricao, unidade: Z.unidade,
custoUnitario: Z.valorUnit, custoMO: Z.custoMO, custoMAT: Z.custoMAT, custoEQ: Z.custoEQ };
if (typeof R.desonerado === "boolean" && Z.fonte === "SINAPI") ba.desonerado = R.desonerado;
W.itens.forEach(function (ca) { Y[ca.id] = 1; });
P.addItem(T, W.id, ba, Z.quantidade, X[Z.subNumero] || "");
W.itens.forEach(function (ca) { if (!Y[ca.id]) { ca.numeroOrigem = Z.numero; Y[ca.id] = 1; } });
});
});
T.importacao = {
formato: b, arquivo: O.arquivo || N.arquivo || "", em: new Date().toISOString(),
bancos: R.bancosTexto || "", encargos: R.encargosTexto || "", totaisArquivo: N.totais || {}
};
return T;
},
conferirTotais: function (N, O) {
var P = a.Orcamento.calcular(N), Q = (O && O.totais) || {};
var R = { custoDireto: P.custoDireto, precoVenda: P.precoVenda, arquivo: Q, difCusto: null, difVenda: null };
if (Q.semBdi != null) R.difCusto = j(P.custoDireto - Q.semBdi);
if (Q.geral != null) R.difVenda = j(P.precoVenda - Q.geral);
R.bate = R.difVenda === 0 && (R.difCusto == null || R.difCusto === 0);
R.conferivel = Q.geral != null;
return R;
},
_txt: f, _norm: i, _codigoDaBase: r, _fonteDoBanco: q,
_lerBancos: s, _categoriaDe: B
};
a.PlanilhaCompleta = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
