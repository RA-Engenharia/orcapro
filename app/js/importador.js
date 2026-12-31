/*RA:99028a9cb8cd3d74c0d76f261022dcbb:d0d66266fa84fd5f963aad86622d6d91*/
(function (a) {
"use strict";
var b = {
codigo: ["codigo", "cod", "referencia", "ref", "codigo sinapi", "cod sinapi", "item sinapi", "codigo do servico", "codigo da composicao", "code"],
fonte: ["fonte", "banco", "base", "tabela", "origem", "banco de dados", "fonte de preco", "referencia de preco"],
item: ["item", "n", "no", "num", "numero", "ordem", "seq"],
descricao: ["descricao", "servico", "servicos", "discriminacao", "descriminacao", "especificacao", "atividade", "insumo", "composicao", "descricao dos servicos", "descricao do servico", "description", "service"],
unidade: ["un", "und", "unid", "unidade", "medida", "um"],
quantidade: ["qtd", "qtde", "quant", "quantidade", "qty", "quantity"],
custoUnit: ["unitario", "unit", "preco unit", "preco unitario", "valor unit", "valor unitario", "custo unit", "custo unitario", "p unit", "punit", "vlr unit", "r$ unit", "unit price", "unit cost", "price"],
custoTotal: ["total", "valor total", "custo total", "preco total", "vlr total", "subtotal", "amount"]
};
var c = ["sinapi", "sicro", "sudecap", "seinfra", "setop", "orse", "iopes", "cpos", "cdhu", "fde", "emop", "sbc", "siurb", "sco", "agetop", "goinfra", "sedop", "cehop", "deinfra", "der", "der es", "der es edificacoes", "propria", "proprio", "cotacao", "composicao propria", "mercado"];
var d = { "m2": 1, "m²": 1, "m3": 1, "m³": 1, "m": 1, "ml": 1, "kg": 1, "un": 1, "und": 1, "unid": 1, "pc": 1, "vb": 1, "cj": 1, "l": 1, "t": 1, "h": 1, "dia": 1, "mes": 1, "gl": 1, "pt": 1, "cx": 1, "par": 1, "km": 1, "ha": 1 };
var e = { "m2": "m²", "m²": "m²", "m3": "m³", "m³": "m³", "und": "un", "unid": "un", "ml": "m" };
var f = ["total", "subtotal", "sub total", "total geral", "totais", "valor total",
"custo total", "custo total da obra", "valor global", "bdi", "resumo"];
function g(I) {
I = String(I == null ? "" : I).toLowerCase();
try { I = I.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (J) {}
return I.replace(/[.\-_/:]+/g, " ").replace(/\s+/g, " ").trim();
}
var h = {}; (function () { for (var I in b) { h[I] = b[I].map(function (J) { return g(J); }); } })();
function i(I) {
if (I == null) return "";
if (typeof I === "object") {
if (I.result != null) return typeof I.result === "object" ? "" : String(I.result);
if (I.text != null) return String(I.text);
if (I.richText) return I.richText.map(function (J) { return J.text; }).join("");
if (I.hyperlink != null && I.text != null) return String(I.text);
return "";
}
return String(I);
}
function j(I, J) {
if (typeof I === "number") return isFinite(I) ? I : NaN;
if (I && typeof I === "object") return (I.result != null && typeof I.result !== "object") ? j(I.result, J) : NaN;
if (I == null) return NaN;
var K = String(I);
var L = /\(\s*[\d.,]+\s*\)/.test(K) || /^\s*(r\$)?\s*-\s*[\d.,]/i.test(K);
var M = K.replace(/[^\d.,]/g, "");
if (!M) return NaN;
var N = M.indexOf(",") > -1, O = M.indexOf(".") > -1;
if (N && O) { if (M.lastIndexOf(",") > M.lastIndexOf(".")) M = M.replace(/\./g, "").replace(",", "."); else M = M.replace(/,/g, ""); }
else if (N) { var P = M.split(","); M = P.slice(0, -1).join("") + "." + P[P.length - 1]; }
else if (O) {
var Q = M.split(".");
if (Q.length > 2) M = (J === "dec") ? (Q.slice(0, -1).join("") + "." + Q[Q.length - 1]) : Q.join("");
else if (Q[1] && Q[1].length === 3) {
if (J === "dec") { }
else if (J === "mil" && Q[0] !== "0" && Q[0] !== "") M = Q.join("");
else if (J !== "mil" && Q[0] !== "0" && Q[0] !== "") M = Q.join("");
}
}
var R = parseFloat(M);
if (isNaN(R)) return NaN;
return L ? -Math.abs(R) : R;
}
function k(I) { var J = i(I).trim(); return /^\d{5,8}$/.test(J) ? J : null; }
var l = /^\d{1,2}(\.\d{1,2}){0,3}\.?$/;
function m(I) {
var J = i(I).trim();
if (/^\d+\.0+$/.test(J)) J = J.replace(/\.0+$/, "");
if (!J || J.length > 24 || /\s/.test(J) || !/\d/.test(J)) return null;
if (l.test(J)) return null;
if (/^\d{1,2}$/.test(J)) return null;
if (/^\d+[.,]\d{1,2}$/.test(J)) return null;
if (/^\d{1,3}\.\d{3}$/.test(J)) return null;
if (/^[\d.,]+$/.test(J) && /,/.test(J)) return null;
return J;
}
function n(I) {
var J = m(I); if (!J) return 0;
if (/^\d{5,8}$/.test(J)) return 1;
if (/^\d+\.\d{3,4}$/.test(J)) return 0.2;
if (/[A-Za-z]/.test(J) || /[.\-\/]/.test(J)) return 1;
return 0.35;
}
function o(I) {
I = String(I == null ? "" : I).trim().replace(/\s+/g, "");
if (/^\d+\.0+$/.test(I)) I = I.replace(/\.0+$/, "");
if (/\./.test(I) && /^[\d.]+$/.test(I)) {
var J = I.replace(/\./g, "");
if (J.length === 7 && !/^\d{2}\.\d{2}\.\d{3}$/.test(I)) I = J.slice(0, 2) + "." + J.slice(2, 4) + "." + J.slice(4);
}
return I;
}
function p(I) { var J = g(I); return !!J && c.indexOf(J) > -1; }
function q(I) { return !!d[g(I)]; }
function r(I) { var J = g(I); return e[J] || (d[J] ? J : i(I).trim()); }
function s(I) { var J = i(I); return /r\$/i.test(J) || (/\d/.test(J) && /[.,]\d{2}\b/.test(J) && !q(I)); }
function t(I) { return !isNaN(j(I)); }
function u(I) {
var J = I.map(function (Q) { return i(Q).trim(); }).filter(function (Q) { return Q !== ""; });
if (J.length < 3) return false;
if (J.filter(function (Q) { return /^\d+(\.\d+)*$/.test(Q); }).length / J.length < 0.8) return false;
var K = J.filter(function (Q) { return Q.indexOf(".") > -1; });
if (K.length) {
if (K.length < J.length) return true;
var L = K.map(function (Q) { return Q.split(".")[0]; }), M = false;
for (var N = 1; N < L.length; N++) if (L.indexOf(L[N]) !== N) M = true;
return M;
}
var O = J.map(function (Q) { return parseInt(Q, 10); }).filter(function (Q) { return !isNaN(Q); });
if (O.length < 3 || O[0] > 2) return false;
for (var P = 1; P < O.length; P++) if (O[P] < O[P - 1]) return false;
return true;
}
function v(I) {
if (!I) return null;
var J = I.split(" ");
for (var K in h) {
var L = h[K];
for (var M = 0; M < L.length; M++) {
var N = L[M];
if (I === N) return K;
if (N.indexOf(" ") > -1) { if (I.indexOf(N) > -1) return K; }
else if (J.indexOf(N) > -1) return K;
}
}
return null;
}
function w(I, J) {
var K = -1, L = 1, M = Math.min(I.length, 15);
for (var N = 0; N < M; N++) {
var O = 0;
for (var P = 0; P < J; P++) { var Q = g(i(I[N][P])); if (Q && v(Q)) O++; }
if (O > L) { L = O; K = N; }
}
return K;
}
function x(I) { var J = i(I).match(/[.,](\d+)\s*$/); return J ? J[1].length === 2 : false; }
function y(I) { var J = 0, K = 0; I.forEach(function (L) { if (i(L).trim() === "") return; J++; if (x(L)) K++; }); return J ? K / J : 0; }
function z(I, J) {
var K = I.filter(function (aa) { return !J(aa.c) && aa.f.numero > 0.6 && aa.f.cod < 0.3 && !u(aa.vals); });
if (K.length < 3) return null;
for (var L = 0; L < K.length; L++) {
var M = K[L];
for (var N = 0; N < K.length; N++) {
if (N === L) continue;
for (var O = N + 1; O < K.length; O++) {
if (O === L) continue;
var P = K[N], Q = K[O], R = Math.min(P.vals.length, Q.vals.length, M.vals.length), S = 0, T = 0;
for (var U = 0; U < R; U++) {
var V = j(P.vals[U]), W = j(Q.vals[U]), X = j(M.vals[U]);
if (!(V > 0 && W > 0 && X > 0)) continue; S++;
if (Math.abs(V * W - X) <= Math.max(0.02, X * 0.02)) T++;
}
if (S >= 3 && T / S >= 0.6) {
var Y = y(P.vals), Z = y(Q.vals);
if (Math.abs(Y - Z) > 0.15) { var _ = Y > Z ? P : Q, $ = Y > Z ? Q : P; return { total: M.c, unit: _.c, qtd: $.c }; }
return null;
}
}
}
}
return null;
}
function A(I, J, K) {
var L = { codigo: null, fonte: null, item: null, descricao: null, unidade: null, quantidade: null, custoUnit: null, custoTotal: null }, M = {};
var N = J >= 0 ? I[J] : null;
var O = [], P = J >= 0 ? J + 1 : 0;
for (var Q = P; Q < I.length && O.length < 50; Q++) O.push(I[Q]);
var R = [];
for (var S = 0; S < K; S++) {
var T = O.map(function (ua) { return ua[S]; }).filter(function (ua) { return i(ua).trim() !== ""; });
var U = T.length || 1, V = 0, W = 0, X = 0, Y = 0, Z = 0, _ = 0, $ = 0;
T.forEach(function (ua) {
var va = i(ua).trim();
V += n(ua);
if (q(ua)) W++;
if (s(ua)) X++;
if (t(ua)) Y++;
if (p(ua)) $++;
if (va && isNaN(j(ua)) && !q(ua)) { Z++; _ += va.length; }
});
R.push({ c: S, h: N ? g(i(N[S])) : "", n: U, vals: T,
f: { cod: V / U, unid: W / U, moeda: X / U, numero: Y / U, texto: Z / U, fonteK: $ / U }, avgLen: Z ? _ / Z : 0 });
}
function aa(ua) { for (var va in L) if (L[va] === ua) return true; return false; }
var ba = {};
R.forEach(function (ua) { var va = v(ua.h); if (va) (ba[va] = ba[va] || []).push(ua); });
var ca = {
codigo: function (ua) { return ua.f.cod; }, fonte: function (ua) { return ua.f.fonteK + ua.f.texto * 0.1; }, item: function (ua) { return u(ua.vals) ? 1 : 0; },
descricao: function (ua) { return ua.f.texto + Math.min(1, ua.avgLen / 40); }, unidade: function (ua) { return ua.f.unid; },
quantidade: function (ua) { return ua.f.numero; }, custoUnit: function (ua) { return ua.f.moeda + ua.f.numero * 0.5; }, custoTotal: function (ua) { return ua.f.moeda + ua.f.numero * 0.5; }
};
for (var da in ba) {
var ea = ba[da].filter(function (ua) { return !aa(ua.c); });
if (!ea.length) continue;
if (ea.length > 1) ea.sort(function (ua, va) { return ca[da](va) - ca[da](ua); });
L[da] = ea[0].c; M[da] = "cabecalho";
for (var fa = 1; fa < ea.length; fa++) {
if (da === "descricao" && L.codigo == null && ea[fa].f.cod >= 0.5) { L.codigo = ea[fa].c; M.codigo = "cabecalho"; }
}
}
function ga(ua, va, wa) { if (L[ua] != null) return; var xa = null, ya = 0; R.forEach(function (za) { if (aa(za.c)) return; var Aa = va(za); if (Aa > ya) { ya = Aa; xa = za; } }); if (xa && ya >= (wa || 0.5)) { L[ua] = xa.c; M[ua] = "conteudo"; } }
ga("fonte", function (ua) { return ua.f.fonteK; }, 0.3);
ga("codigo", function (ua) { return ua.f.cod; }, 0.5);
ga("unidade", function (ua) { return ua.f.unid; }, 0.4);
ga("item", function (ua) { return (ua.f.cod < 0.3 && u(ua.vals)) ? 1 : 0; }, 0.5);
if (L.quantidade == null && L.custoUnit == null && L.custoTotal == null) {
var ha = z(R, aa);
if (ha) { L.custoTotal = ha.total; L.custoUnit = ha.unit; L.quantidade = ha.qtd; M.custoTotal = M.custoUnit = M.quantidade = "relacao"; }
}
var ia = R.filter(function (ua) { return !aa(ua.c) && ua.f.moeda >= 0.4; });
ia.forEach(function (ua) { ua._soma = ua.vals.reduce(function (va, wa) { var xa = j(wa); return va + (isFinite(xa) && xa > 0 ? xa : 0); }, 0); });
ia.sort(function (ua, va) { return va._soma - ua._soma; });
var ja = ia.length >= 2 && R.some(function (ua) { return !aa(ua.c) && ua.c !== ia[0].c && ua.c !== ia[1].c && ua.f.numero > 0.6 && ua.f.cod < 0.4 && !u(ua.vals); });
if (L.custoTotal == null && L.custoUnit == null && L.quantidade == null && ia.length === 2 && !ja) {
var ka = ia[0].c < ia[1].c ? ia[0] : ia[1], la = ka === ia[0] ? ia[1] : ia[0];
var ma = y(ka.vals), na = y(la.vals), oa, pa;
if (Math.abs(ma - na) > 0.15) { oa = ma > na ? ka : la; pa = ma > na ? la : ka; } else { pa = ka; oa = la; }
L.quantidade = pa.c; M.quantidade = "conteudo";
L.custoUnit = oa.c; M.custoUnit = "conteudo";
} else if (L.custoTotal == null && L.custoUnit == null && ia.length >= 2) {
L.custoTotal = ia[0].c; M.custoTotal = "conteudo";
L.custoUnit = ia[1].c; M.custoUnit = "conteudo";
} else {
if (L.custoUnit == null && ia.length) { var qa = ia[ia.length - 1]; if (qa.c !== L.custoTotal) { L.custoUnit = qa.c; M.custoUnit = "conteudo"; } }
if (L.custoTotal == null && ia.length) { var ra = ia[0]; if (ra.c !== L.custoUnit) { L.custoTotal = ra.c; M.custoTotal = "conteudo"; } }
}
ga("quantidade", function (ua) { return (ua.f.numero > 0.5 && ua.f.cod < 0.4 && !u(ua.vals)) ? ua.f.numero : 0; }, 0.4);
if (L.descricao == null) { var sa = null, ta = 0; R.forEach(function (ua) { if (aa(ua.c)) return; if (ua.f.texto >= 0.4 && ua.avgLen > ta) { ta = ua.avgLen; sa = ua; } }); if (sa) { L.descricao = sa.c; M.descricao = "conteudo"; } }
L._fonte = M;
return L;
}
function B(I) { var J = g(I); if (!J) return false; for (var K = 0; K < f.length; K++) { if (J === f[K] || J.indexOf(f[K] + " ") === 0) return true; } return false; }
function C(I) {
if (!I) return null;
for (var J = 0; J < I.length; J++) {
var K = i(I[J]).trim();
var L = /^(\d{1,3}(?:\.\d{1,3}){0,3})\.?\s+(.+\S)$/.exec(K);
if (L && /[A-Za-zÀ-ÿ]/.test(L[2]) && !B(L[2])) return { codigo: L[1], nome: L[2].trim() };
}
return null;
}
function D(I, J) {
var K = J.descricao != null ? i(I[J.descricao]).trim() : "";
if (B(K)) return "ignorar";
var L = J.codigo != null && !!m(I[J.codigo]);
var M = J.quantidade != null && j(I[J.quantidade]) > 0;
var N = J.custoUnit != null && j(I[J.custoUnit]) > 0;
var O = J.custoTotal != null && j(I[J.custoTotal]) > 0;
var P = J.quantidade != null || J.custoUnit != null;
if (K && !L && !M && !N && O && P) return "etapa";
if ((K || L) && (L || N || O || M)) return "item";
if (K) return "etapa";
if (C(I)) return "etapa";
return "ignorar";
}
function E(I, J) {
var K = [J.item, J.codigo];
for (var L = 0; L < K.length; L++) {
if (K[L] == null) continue;
var M = i(I[K[L]]).trim();
if (/^\d{1,2}(\.\d{1,2})*\.?$/.test(M) && !m(I[K[L]])) return M.replace(/\.$/, "");
}
return "";
}
function F(I, J) {
if (J.item == null) return "";
var K = i(I[J.item]).trim();
return /^\d{1,3}(\.\d{1,3})*\.?$/.test(K) ? K.replace(/\.$/, "") : "";
}
function G(I, J, K) {
if (K == null) return undefined;
var L = false, M = false;
for (var N = J; N < I.length; N++) { var O = i(I[N][K]); if (O.indexOf(",") > -1) L = true; else if (O.indexOf(".") > -1) M = true; }
return L ? "mil" : (M ? "dec" : undefined);
}
var H = {
abasDoSheetJS: function (I, J) {
return ((J && J.SheetNames) || []).map(function (K) {
var L = J.Sheets[K] || {}, M = -1, N = -1;
for (var O in L) {
if (!Object.prototype.hasOwnProperty.call(L, O) || O.charAt(0) === "!") continue;
var P = I.utils.decode_cell(O);
if (P.r > M) M = P.r;
if (P.c > N) N = P.c;
}
if (M < 0) return { nome: String(K), matriz: [] };
return { nome: String(K), matriz: I.utils.sheet_to_json(L, { header: 1, blankrows: true, defval: "", range: { s: { r: 0, c: 0 }, e: { r: M, c: N } } }) };
}).filter(function (K) { return K.matriz.length; });
},
_num: j, _txt: i, _norm: g, _ehCodSinapi: k, _ehCodigo: m, _normCodigo: o, _ehMoeda: s, _pareceIndice: u, _detectarColunas: A, _acharCabecalho: w, _etapaEmbutida: C,
ROLES: ["codigo", "fonte", "item", "descricao", "unidade", "quantidade", "custoUnit", "custoTotal"],
metaCabecalho: function (I) {
var J = { competencia: null, bdiIncluso: null, rotulo: "" };
var K = { jan: "01", fev: "02", mar: "03", abr: "04", mai: "05", jun: "06", jul: "07", ago: "08", set: "09", out: "10", nov: "11", dez: "12" };
var L = Math.min((I || []).length, 15);
for (var M = 0; M < L; M++) {
var N = I[M] || [];
for (var O = 0; O < N.length; O++) {
var P = i(N[O]).trim(); if (!P) continue;
var Q = g(P);
if (!J.rotulo && /composicao|tabela|referencia|boletim/.test(Q) && P.length > 12) J.rotulo = P.slice(0, 120);
var R = Q.match(/(?:data ?base|competencia|referencia|mes)(?:\s+de|\s+da|\s+do)?\s+([a-z]{3})[a-z]*\s*(\d{2,4})\b/);
if (R && K[R[1]] && !J.competencia) { var S = R[2].length === 2 ? "20" + R[2] : R[2]; J.competencia = S + "-" + K[R[1]]; }
var T = Q.match(/(?:data ?base|competencia|referencia)\D{0,12}(\d{2})\s*[\/ ]\s*(\d{4})/);
if (T && !J.competencia) J.competencia = T[2] + "-" + T[1];
var U = P.match(/com\s+bdi\s*(?:de)?\s*(\d{1,2}(?:[.,]\d{1,2})?)\s*%/i);
if (U && J.bdiIncluso == null) J.bdiIncluso = parseFloat(U[1].replace(",", "."));
if (/sem\s+bdi/i.test(P) && J.bdiIncluso == null) J.bdiIncluso = 0;
}
}
return J;
},
analisar: function (I, J) {
J = J || {};
var K = [];
var L = (I || []).filter(function (ta) { return ta && ta.some(function (ua) { return i(ua).trim() !== ""; }); });
if (!L.length) return { erro: "vazia", etapas: [], colunas: {}, confianca: 0, avisos: ["Planilha sem dados legíveis."], resumo: { etapas: 0, itens: 0, ignoradas: 0 } };
var M = 0; L.forEach(function (ta) { if (ta.length > M) M = ta.length; });
var N = J.headerRow != null ? J.headerRow : w(L, M);
var O = J.colunas || A(L, N, M);
var P = O._fonte || {};
if (O.descricao == null) K.push("Não identifiquei a coluna de descrição — ajuste no mapeamento.");
if (O.quantidade == null && O.custoUnit == null && O.custoTotal == null) K.push("Não identifiquei quantidade nem valores — ajuste no mapeamento.");
var Q = N >= 0 ? N + 1 : 0;
var R = G(L, Q, O.quantidade), S = G(L, Q, O.custoUnit), T = G(L, Q, O.custoTotal);
var U = [], V = null, W = 0, X = 0, Y = 0, Z = 0, _ = 0;
for (var $ = Q; $ < L.length; $++) {
var aa = L[$], ba = D(aa, O);
if (ba === "ignorar") { Y++; continue; }
var ca = O.descricao != null ? i(aa[O.descricao]).trim() : "";
if (ba === "etapa") { var da = ca ? null : C(aa); V = { nome: ca || (da && da.nome) || ("Etapa " + (X + 1)), codigo: E(aa, O) || (da && da.codigo) || "", itens: [] }; U.push(V); X++; continue; }
if (!V) { V = { nome: "Serviços", codigo: "", itens: [] }; U.push(V); X++; }
var ea = O.quantidade != null ? j(aa[O.quantidade], R) : NaN;
var fa = O.custoUnit != null ? j(aa[O.custoUnit], S) : NaN;
var ga = O.custoTotal != null ? j(aa[O.custoTotal], T) : NaN;
if (!(fa > 0) && ga > 0 && ea > 0) fa = ga / ea;
if (!(ea > 0) && ga > 0 && fa > 0) ea = ga / fa;
if (!(fa > 0) && ga > 0 && !(ea > 0)) { ea = 1; fa = ga; }
if (!(ea > 0)) { ea = 1; Z++; }
if (!(fa >= 0) || isNaN(fa)) fa = 0;
if (!(fa > 0)) _++;
var ha = O.codigo != null ? (m(aa[O.codigo]) || "") : "";
var ia = O.fonte != null ? i(aa[O.fonte]).trim().toUpperCase() : "";
var ja = {
codigo: ha ? o(ha) : "",
descricao: ca || "(sem descrição)",
unidade: O.unidade != null ? r(aa[O.unidade]) : "un",
quantidade: Math.round(ea * 10000) / 10000,
custoUnitario: Math.round(fa * 100) / 100
};
if (ia) ja.fonte = ia;
if (ha && ja.codigo !== ha) ja.codigoOriginal = ha;
var ka = F(aa, O); if (ka) ja.numero = ka;
V.itens.push(ja);
W++;
}
for (var la = 0; la < U.length; la++) {
var ma = String(U[la].codigo || ""), na = ma.split(".").filter(function (ta) { return ta !== ""; });
if (na.length < 2) continue;
var oa = na.slice(0, -1).join(".");
for (var pa = la - 1; pa >= 0; pa--) {
var qa = String(U[pa].codigo || "").replace(/\.0+$/, "");
if (qa === oa || qa === oa + ".0") { U[la].pai = U[pa].nome; U[la].paiCodigo = U[pa].codigo; break; }
}
}
U = U.filter(function (ta) { return ta.itens.length; });
var ra = 0;
if (O.descricao != null) ra += 0.35;
if (O.quantidade != null) ra += 0.2;
if (O.custoUnit != null || O.custoTotal != null) ra += 0.2;
if (O.codigo != null) ra += 0.1;
if (W > 0) ra += 0.15;
var sa = ["descricao", "quantidade", "custoUnit", "custoTotal"].filter(function (ta) { return O[ta] != null && P[ta] === "conteudo"; }).length;
if (N < 0) { ra *= 0.55; K.push("Não reconheci uma linha de cabeçalho — deduzi as colunas pelo conteúdo. ⚠️ Revise o mapeamento antes de importar."); }
else if (sa > 0) { ra *= 0.82; K.push("Algumas colunas foram deduzidas pelo conteúdo (cabeçalho parcial) — confira o mapeamento."); }
if (!W) K.push("Nenhum item reconhecido — confira o mapeamento das colunas.");
if (_ && W) K.push(_ + " item(ns) sem custo na planilha — o Orçamentista casa o código/descrição nas bases escolhidas e precifica; o que não casar fica pendente ou vira composição própria.");
return {
etapas: U, colunas: O, headerRow: N,
confianca: Math.round(Math.min(1, ra) * 100) / 100,
resumo: { etapas: U.length, itens: W, ignoradas: Y, semQtd: Z, semCusto: _ },
avisos: K
};
}
};
a.Importador = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
