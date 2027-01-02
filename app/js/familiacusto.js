/*RA:2497216cf61af4628728910f97f844f7:4acb8bd54b30ebb5a9dbe6719431eb24*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) {} } return null; }
function c() { return b("FamiliaCustoDados", "./familiacustodados.js") || { familias: {}, precos: {} }; }
function d(Q) { return Q == null ? "" : String(Q).trim(); }
function e(Q) { var R = Number(Q); return isFinite(R) ? R : 0; }
function f(Q) { return Array.isArray(Q) ? Q : []; }
function g(Q) { return Math.round((e(Q) + 1e-9) * 100) / 100; }
function h(Q) { return Math.round(e(Q) * 1e6) / 1e6; }
function i(Q) { return "R$ " + g(Q).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function j(Q) { return !!Q && (Q.tipoInsumo === "mao_obra" || Q.categoria === "MO" || /COM ENCARGOS COMPLEMENTARES/i.test(d(Q.descricao))); }
var k = { "sa:20": "89371", "sa:25": "89378", "sa:32": "89386", "sa:40": "103988", "sa:50": "103995", "sa:60": "89597", "sa:75": "89611", "sa:85": "89614", "sa:110": "94671",
"se:40": "89752", "se:50": "89753", "se:75": "89774", "se:100": "89778", "se:150": "95693", "se:200": "95693",
"ae:40": "89752", "ae:50": "89753", "ae:75": "89774", "ae:100": "89778", "ae:150": "95693", "ae:200": "95693",
"cq:22": "89658", "cq:28": "89670" };
var l = { "ae:40": "89731", "ae:50": "89731", "ae:75": "89737", "ae:100": "89744", "ae:150": "89854", "ae:200": "89854" }, m = { "ae:200": { "305": "306" } };
var n = { "38383": "lixa", "20083": "solução limpadora", "122": "adesivo", "119": "adesivo", "20080": "adesivo", "21114": "adesivo", "3148": "veda-rosca", "3146": "veda-rosca", "3143": "veda-rosca",
"20078": "pasta lubrificante", "296": "anel", "297": "anel", "298": "anel", "299": "anel", "300": "anel", "301": "anel", "303": "anel", "305": "anel", "306": "anel", "20085": "anel",
"39897": "pasta de solda", "12732": "solda", "13388": "solda", "39961": "silicone" };
var o = null, p = null;
function q(Q, R, S) { return ("PROP-" + S + "-" + Q.replace(/^ra-(hid-)?/, "") + "-" + R).toUpperCase().replace(/\./g, "_").replace(/[^A-Z0-9_\-]/g, "-"); }
function r() {
var Q = c(); if (o && p === Q) return o;
o = {}; p = Q;
Object.keys(Q.familias).forEach(function (R) { var S = Q.familias[R]; Object.keys(S.t).forEach(function (T) { var U = S.t[T]; if (!U.comp && !U.incluso) o[q(R, T, S.g)] = { fam: R, tipo: T, F: S, e: U }; }); });
return o;
}
function s(Q, R) { var S = c().familias[d(Q)], T = S && S.t[d(R)]; return T ? { F: S, e: T } : null; }
function t(Q, R) {
var S = s(Q, R); if (!S) return null;
var T = S.e, U = { familia: Q, tipoFamilia: R, unidade: S.F.u, confere: T.confere || "", estimativa: T.estimativa || "" };
if (T.incluso) { U.tipo = "incluso"; U.codigo = ""; U.motivo = T.incluso; return U; }
if (T.comp) { U.tipo = "sinapi"; U.codigo = T.comp; U.aplicacao = T.aplicacao || ""; U.outras = T.outras || {}; return U; }
U.tipo = "propria"; U.codigo = q(Q, R, S.F.g); return U;
}
function u(Q, R) { var S = t(Q, R); return S && S.tipo === "sinapi" ? [S.codigo].concat(Object.keys(S.outras).map(function (T) { return S.outras[T]; })) : []; }
function v(Q) { var R = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(d(Q)); return R ? (R[3] ? R[3] + "/" : "") + R[2] + "/" + R[1] : d(Q); }
function w(Q, R) {
var S = /^(soma|dif|prog):(.+)$/.exec(d(Q)), T, U;
if (S) {
T = (S[1] === "dif" ? S[2].split("-") : S[2].split(",")); var V = S[1] === "prog" ? e(T[2]) : 0; if (S[1] === "prog") T = T.slice(0, 2);
U = T.map(function (Z) { return w(Z, R); }); if (U.some(function (Z) { return !Z; })) return null;
var W = S[1] === "soma" ? U.reduce(function (Z, _) { return Z + _.valor; }, 0) : (S[1] === "dif" ? U[0].valor - U[1].valor : U[1].valor + V * (U[1].valor - U[0].valor));
if (!(W > 0)) return null;
return { codigo: "", valor: g(W), descricao: U[0].descricao, unidade: U[0].unidade, instalado: false, fonte: U.map(function (Z) { return Z.fonte; }).filter(function (Z, _, $) { return $.indexOf(Z) === _; }).join(S[1] === "soma" ? " + " : " e ") };
}
if (d(Q).indexOf(":") < 0) {
var X = R && R.obter ? R.obter(d(Q)) : null; if (!X || !(e(X.custoUnitario) > 0)) return null;
return { codigo: d(Q), valor: e(X.custoUnitario), descricao: X.descricao, unidade: X.unidade, instalado: false, sinapi: true, fonte: "insumo SINAPI " + Q };
}
var Y = c().precos[Q]; if (!Y) return null;
return { codigo: Y.b === "MERCADO" ? "" : Y.c, valor: Y.p, descricao: Y.d, unidade: Y.u, instalado: Y.k === "C", base: Y.b, url: Y.url || "", umaFonte: Y.b === "MERCADO" && Y.n === 1,
fonte: Y.b === "MERCADO" ? (Y.est ? "estimativa de mercado" : "preço de loja, " + Y.loja + ", " + v(Y.m) + (Y.n === 1 ? ", 1 fonte" : "")) : Y.b + "-" + Y.uf + " " + Y.c + ", " + (/^\d+\.\d/.test(Y.m) ? "tabela " : "") + v(Y.m) + (Y.div ? ", barra de " + Y.div + " m" : "") };
}
function x(Q, R, S, T) {
if (!(S > 0)) return;
var U = Q.por[R.codigo];
if (U) { U.coeficiente = h(U.coeficiente + S); return; }
U = { tipo: R.tipo || "INSUMO", codigo: d(R.codigo), descricao: d(R.descricao), unidade: d(R.unidade), coeficiente: h(S), custoUnitario: e(R.custoUnitario), tipoInsumo: j(R) ? "mao_obra" : (R.tipoInsumo || "material"), categoria: j(R) ? "MO" : (R.categoria || "MAT"), fonte: "SINAPI", memoria: T };
Q.por[R.codigo] = U; Q.l.push(U);
}
function y(Q, R, S) {
var T = f(R.juntas), U = true;
T.forEach(function (V) {
var W = S.obter(k[V]), X = l[V] ? S.obter(l[V]) : null; if (!W || W._semPrecoUF || !f(W.insumos).length || (l[V] && !X)) { U = false; return; }
f(W.insumos).forEach(function (Y) { if (j(Y)) x(Q, Y, e(Y.coeficiente) * e(R.mo) / T.length, "mão de obra da luva " + k[V] + " × " + String(R.mo).replace(".", ",")); });
f((X || W).insumos).forEach(function (Y) {
if (!n[Y.codigo]) return;
var Z = (m[V] || {})[Y.codigo], _ = Y; if (Z) { _ = S.obter(Z); if (!_) { U = false; return; } _ = { codigo: Z, descricao: _.descricao, unidade: _.unidade, custoUnitario: _.custoUnitario }; }
x(Q, _, e(Y.coeficiente) / 2, "uma junta é metade da " + (X ? "composição " + l[V] : "luva " + k[V]));
});
});
return U;
}
function z(Q, R, S) {
var T = R.e, U = { l: [], por: {} }, V = 0, W = [], X = false, Y, Z, _;
for (Y = 0; Y < T.usa.length; Y++) {
var $ = d(T.usa[Y][0]), aa = e(T.usa[Y][1]), ba, ca;
if ($.indexOf(":") > 0) {
ba = w($, S); if (!ba) return null; X = X || ba.umaFonte; ca = ba.fonte; V += g(ba.valor) * aa;
x(U, { codigo: $, descricao: d(ba.descricao) + " (" + ba.fonte + (ba.instalado ? ", já instalado" : "") + ")", unidade: ba.unidade, custoUnitario: g(ba.valor), tipoInsumo: "material", categoria: "MAT" }, aa, ba.fonte); U.por[$].fonte = ba.base || "RA";
} else {
ba = S.obter($); if (!ba || ba._semPrecoUF || !(e(ba.custoUnitario) > 0)) return null; ca = "SINAPI " + $; V += e(ba.custoUnitario) * aa;
if (f(ba.insumos).length) f(ba.insumos).forEach(function (ga) { x(U, ga, e(ga.coeficiente) * aa, "SINAPI " + $ + " × " + String(h(aa)).replace(".", ",")); });
else x(U, { codigo: $, descricao: ba.descricao, unidade: ba.unidade, custoUnitario: ba.custoUnitario, tipoInsumo: ba.tipoInsumo, categoria: ba.categoria }, aa, "insumo SINAPI " + $);
}
W.push(ca + (aa === 1 ? "" : " × " + String(h(aa)).replace(".", ",")));
}
var da = B(U.l), ea = (R.F.n + " " + R.e.n).replace(/\s+/g, " ").trim(), fa = d(T.estimativa);
Z = da.mo; _ = da.eq; V = g(V);
return C(Q, R, ea, fa, { total: V, mo: Z, eq: _, mat: g(V - Z - _) }, U.l, W.join(" + "), d(T.nota), X);
}
function A(Q, R, S) {
var T = R.e, U = S.obter(T.base), V = { l: [], por: {} }, W = ["SINAPI " + T.base], X = false, Y = false, Z = T.precos || {};
if (!U || !f(U.insumos).length) return null;
f(U.insumos).forEach(function ($) {
var aa = Z[$.codigo], ba, ca; if (!aa) { if (!(e($.custoUnitario) > 0)) Y = true; else x(V, $, e($.coeficiente), "SINAPI " + T.base); return; }
ba = w(aa[0], S); if (!ba) { Y = true; return; }
ca = g(ba.valor * e(aa[1])); X = X || ba.umaFonte; W.push(ba.fonte + (e(aa[1]) === 1 ? "" : " × " + String(h(aa[1])).replace(".", ",")));
x(V, { codigo: Q + "-" + $.codigo, descricao: d($.descricao) + " (" + ba.fonte + ")", unidade: $.unidade, custoUnitario: ca, tipoInsumo: "material", categoria: "MAT" }, e($.coeficiente), ba.fonte);
V.por[Q + "-" + $.codigo].fonte = ba.base || "RA"; V.por[Q + "-" + $.codigo].url = ba.url || "";
});
if (Y) return null;
var _ = B(V.l); _.total = g(_.mo + _.mat + _.eq);
return C(Q, R, (R.F.n + " " + R.e.n).replace(/\s+/g, " ").trim(), d(T.estimativa), _, V.l, W.join(" + "), d(T.nota) || "mão de obra da SINAPI " + T.base + ", publicada sem o preço do material", X);
}
function B(Q) {
var R = 0, S = 0, T = 0;
Q.forEach(function (U) { U.custoTotal = Math.round(U.coeficiente * U.custoUnitario * 1e4) / 1e4; if (U.categoria === "MO") { R += U.custoTotal; U.custoMO = U.custoUnitario; U.custoMAT = 0; } else if (/EQ/.test(U.categoria)) T += U.custoTotal; else { S += U.custoTotal; U.custoMAT = U.custoUnitario; U.custoMO = 0; } });
return { mo: g(R), mat: g(S), eq: g(T) };
}
function C(Q, R, S, T, U, V, W, X, Y) {
return { codigo: d(Q).toUpperCase(), descricao: S.toUpperCase() + " - FORNECIMENTO E INSTALAÇÃO (COMPOSIÇÃO PRÓPRIA RA" + (T ? ", PREÇO ESTIMADO" : "") + ")", unidade: d(R.F.u).toUpperCase(),
custoUnitario: U.total, custoMO: U.mo, custoMAT: U.mat, custoEQ: U.eq, insumos: V, origem: "PROPRIA", fonte: "PROPRIA", tipoItem: "composicao", grupo: "Composições próprias RA",
fontePreco: W, referencia: X, estimativa: T, provisorio: T || (Y ? "1 fonte de preço: conferir" : ""), confere: d(R.e.confere), observacao: "Composição própria da RA, não é SINAPI. Preço da peça: " + W + "." + (X ? " " + X.charAt(0).toUpperCase() + X.slice(1) + "." : "") + (T ? " ESTIMATIVA: " + T + "." : "") };
}
function D(Q, R) {
var S = r()[Q.replace(/-TROCA$/, "")], T, U, V; if (!S || !S.e.troca) return null;
T = w(S.e.peca, R); U = w(S.e.troca, R); if (!T || !U) return null;
V = g(T.valor - U.valor); if (!(V > 0)) return null;
var W = (S.F.n + " " + S.e.n).replace(/\s+/g, " ").trim() + " no lugar da fechadura comum", X = [{ tipo: "INSUMO", codigo: Q + "-PECA", descricao: W + " (" + T.fonte + " menos " + U.fonte + ")", unidade: "UN", coeficiente: 1, custoUnitario: V, tipoInsumo: "material", categoria: "MAT", fonte: T.base || "RA", memoria: i(T.valor) + " menos " + i(U.valor), url: T.url || "" }], Y = B(X);
Y.total = Y.mat; var Z = C(Q, S, W, d(S.e.estimativa), Y, X, T.fonte + ", menos " + U.fonte, "só a diferença da peça: a fechadura comum e a instalação já estão na composição da porta", T.umaFonte);
Z.descricao = Z.descricao.replace("FORNECIMENTO E INSTALAÇÃO", "DIFERENÇA DE FORNECIMENTO"); return Z;
}
function E(Q) {
return f(Q).map(function (R) { var S = t(R.fam, R.tipo); return S && S.codigo ? { codigo: S.codigo + (R.troca ? "-TROCA" : ""), quantidade: e(R.qtd) || 1, familia: R.fam } : null; }).filter(Boolean);
}
function F(Q, R) {
if (/-TROCA$/i.test(d(Q)) && R && typeof R.obter === "function") return D(d(Q).toUpperCase(), R);
var S = r()[d(Q).toUpperCase()]; if (!S || !R || typeof R.obter !== "function") return null;
if (S.e.usa) return z(Q, S, R);
if (S.e.base) return A(Q, S, R);
var T = S.e, U = { l: [], por: {} }, V = w(T.peca, R), W = 1, X = ""; if (!V) return null;
if (T.juntas) { if (!y(U, T, R)) return null; X = "junta pela luva SINAPI " + f(T.juntas).map(function (ha) { return k[ha]; }).filter(function (ha, ia, ja) { return ja.indexOf(ha) === ia; }).join(", ") + (f(T.juntas).some(function (ha) { return /:200$/.test(ha); }) ? " (DN 200 pela de 150 mm, a maior da SINAPI)" : ""); }
if (T.como) {
var Y = T.como.split("-"), Z = R.obter(Y[0]); if (!Z || Z._semPrecoUF || !f(Z.insumos).length) return null;
var _ = false; Z.insumos.forEach(function (ha) { if (ha.codigo === Y[1]) { W = e(ha.coeficiente) || 1; _ = true; } else x(U, ha, e(ha.coeficiente) * (j(ha) ? e(T.vezesMo) || 1 : 1), "como na SINAPI " + Y[0]); });
if (!_) return null;
X = "montagem igual à SINAPI " + Y[0];
}
if (T.mao) {
var $ = R.obter(T.mao[0]), aa = R.obter(T.mao[1]); if (!$ || !aa) return null;
var ba = {}; f(aa.insumos).forEach(function (ha) { if (j(ha)) ba[ha.codigo] = e(ha.coeficiente); });
f($.insumos).forEach(function (ha) { if (j(ha)) x(U, ha, e(ha.coeficiente) - (ba[ha.codigo] || 0), "SINAPI " + T.mao[0] + " menos " + T.mao[1]); });
X = "mão de obra pela diferença entre as SINAPI " + T.mao.join(" e ");
}
var ca = V.valor;
if (V.instalado) {
var da = (V.valor - U.l.reduce(function (ha, ia) { return ha + ia.coeficiente * ia.custoUnitario; }, 0)) / W;
if (da > 0) ca = da; else { U.l = []; W = 1; X = ""; }
}
var ea = (S.F.n + " " + S.e.n).replace(/\s+/g, " ").trim(), fa = d(T.estimativa);
U.l.push({ tipo: "INSUMO", codigo: V.sinapi ? V.codigo : Q + "-PECA", descricao: ea + (V.sinapi ? " (" + d(V.descricao) + ")" : " (" + V.fonte + ")"), unidade: d(S.F.u).toUpperCase(), coeficiente: h(W), custoUnitario: V.sinapi ? V.valor : g(ca),
tipoInsumo: "material", categoria: "MAT", fonte: V.sinapi ? "SINAPI" : (V.base || "RA"), memoria: V.fonte + (V.instalado ? " (" + i(V.valor) + " já instalado; aqui só o que sobra para a peça)" : ""), url: V.url || "" });
var ga = B(U.l);
if (V.instalado) ga.mat = g(V.valor - ga.mo - ga.eq);
ga.total = g(ga.mo + ga.mat + ga.eq);
return C(Q, S, ea, fa, ga, U.l, V.fonte, X, V.umaFonte);
}
function G() {
var Q = a.OrcModelo, R = a.Analitico, S = a.Sinapi;
return Q && Q.baseComPreco && R && R.carregado ? Q.baseComPreco(R, S && S.obter ? S : null, null) : null;
}
function H(Q) { return r()[d(Q).toUpperCase().replace(/-TROCA$/, "")] ? F(Q, G()) : null; }
function I(Q, R) {
var S = c().vida || { regras: {}, familias: {} }, T = S.familias[d(Q)], U = S.regras[T] || null, V = (R && R.padrao) || {}, W = V.vidaUtil, X;
X = { regra: T || "", nome: U ? U.nome : "", anos: U && U.vida ? U.vida.anos : null, fonte: U && U.vida ? U.vida.fonte : "", minimoNorma: !!(U && U.vida), nota: U ? U.nota : "sem regra para esta família", tarefas: U ? U.tarefas : [] };
if (W && e(W.valor) > 0 && d(W.fonte)) { X.anos = e(W.valor); X.fonte = d(W.fonte); X.minimoNorma = false; }
var Y = f(V.manutencao).filter(function (Z) { return d(Z.tarefa) && d(Z.fonte); }); if (Y.length) X.tarefas = Y;
return X;
}
function J(Q) { return String(h(Q)).replace(".", ","); }
function K(Q, R, S) {
var T = t(Q.id, R), U = a.OrcModelo, V = a.Familia, W = S || G(), X = [], Y = [], Z = 0;
if (T && T.tipo === "incluso") return [["No orçamento", "Não gera linha", T.motivo]];
if (!W || !U || !V) return [["No orçamento", T ? (T.tipo === "sinapi" ? "SINAPI " + T.codigo : "Composição própria da RA, não é SINAPI") : "Pendente", "carregue a base SINAPI para ver o valor"]];
try { Y = U.doModelo({ instalacoes: { trechos: [], pecas: [] }, familias: [{ id: "ficha", famId: Q.id, tipoId: R, x: 0, y: 0, z: 0, inst: {} }] }, function (_, $, aa) { return V.avaliar(Q, $, aa || {}); }, W, {}).porComposicao; } catch (_) { Y = []; }
Y.forEach(function (_) {
var $ = W.obter ? W.obter(_.codigo) : null, aa = /^PROP-/.test(d(_.codigo)), ba = _.status === "ok" && !(!aa && $ && $._semPrecoUF);
if (!ba) { X.push(["No orçamento", "Pendente", f(_.avisos)[0] || "sem composição com preço para esta peça: cotar"]); Z = NaN; return; }
Z += _.custo.total;
X.push(["No orçamento", aa ? "Composição própria da RA, não é SINAPI" : /^\d+$/.test(_.codigo) ? "SINAPI " + _.codigo : d(_.codigo), aa ? _.codigo : d(_.descricao)]);
if (aa && $) { X.push(["Fonte do preço", $.fontePreco, $.referencia || ""]); if ($.estimativa) X.push(["Preço estimado", "Precisa de cotação", $.estimativa]); else if ($.provisorio) X.push(["Preço a conferir", $.provisorio, ""]); }
N(_.codigo, W).forEach(function (ca) { X.push(["Já incluído: " + ca.papel, J(ca.quantidade) + " " + ca.unidade.toLowerCase() + " por " + (/^un$/i.test(d(_.unidade)) ? "peça" : d(_.unidade).toLowerCase()), ca.descricao]); });
});
if (!Y.length) X.push(["No orçamento", "Não gera linha", "a peça está marcada como ambientação"]);
else if (Z === Z) X.push(["Custo direto desta peça", i(Z), "material e mão de obra pela base carregada, sem BDI"]);
return X;
}
function L(Q) {
var R = I(Q.id, Q), S = [];
S.push(R.anos ? [R.minimoNorma ? "Vida útil de projeto, mínimo da norma" : "Vida útil", J(R.anos) + " anos", R.fonte + (R.nota ? ". " + R.nota.charAt(0).toUpperCase() + R.nota.slice(1) : "")] : ["Vida útil", "Pendente", R.nota || "sem fonte"]);
f(R.tarefas).forEach(function (T) { var U = T.cadaMeses || T.cadaDias; S.push([T.tarefa, "a cada " + U + (T.cadaMeses ? (U === 1 ? " mês" : " meses") : U === 1 ? " dia" : " dias"), T.fonte]); });
if (!f(R.tarefas).length) S.push(["Manutenção", "Pendente", "sem prazo publicado pela norma nem pelo fabricante"]);
return S;
}
function M(Q, R, S) { return Q && Q.id ? [{ nome: "Custo no orçamento", linhas: K(Q, R, S) }, { nome: "Vida útil e manutenção", linhas: L(Q) }] : []; }
function N(Q, R) {
var S = R && R.obter ? R.obter(Q) : null;
return f(S && S.insumos).filter(function (T) { return n[T.codigo]; }).map(function (T) { return { papel: n[T.codigo], codigo: T.codigo, descricao: T.descricao, unidade: T.unidade, quantidade: e(T.coeficiente), custo: Math.round(e(T.coeficiente) * e(T.custoUnitario) * 1e4) / 1e4, incluso: true }; });
}
function O(Q, R) {
var S = {}, T = [];
f(Q).forEach(function (U) { if (!U || !(e(U.quantidade) > 0) || (U.status && U.status !== "ok")) return; N(U.codigo, R).forEach(function (V) {
var W = S[V.codigo]; if (!W) { W = S[V.codigo] = { papel: V.papel, codigo: V.codigo, descricao: V.descricao, unidade: V.unidade, quantidade: 0, custo: 0, jaIncluso: true }; T.push(W); }
W.quantidade = h(W.quantidade + V.quantidade * e(U.quantidade)); W.custo = Math.round((W.custo + V.custo * e(U.quantidade)) * 1e4) / 1e4;
}); });
return T;
}
var P = { linha: t, daFerragem: E, equivale: u, compor: F, obter: H, vida: I, ficha: M, precoDe: w, consumiveis: N, listaConsumiveis: O, codigos: function () { return Object.keys(r()); }, temFamilia: function (Q) { return !!c().familias[d(Q)]; }, LUVA: k, ANEL: l, CONSUMIVEL: n };
a.FamiliaCusto = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
