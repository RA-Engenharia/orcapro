/*RA:ecf61f2b675f0398d1e1c2253acb7a02:41424e3d10d8de86420409e53b154d1f*/
(function (a) {
"use strict";
function b(T, U) { if (a[T]) return a[T]; if (typeof require === "function") { try { return require(U); } catch (V) {} } return null; }
function c() { return b("FamiliaCustoDados", "./familiacustodados.js") || { familias: {}, precos: {} }; }
function d(T) { return T == null ? "" : String(T).trim(); }
function e(T) { var U = Number(T); return isFinite(U) ? U : 0; }
function f(T) { return Array.isArray(T) ? T : []; }
function g(T) { return Math.round((e(T) + 1e-9) * 100) / 100; }
function h(T) { return Math.round(e(T) * 1e6) / 1e6; }
function i(T) { return "R$ " + g(T).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function j(T) { return !!T && (T.tipoInsumo === "mao_obra" || T.categoria === "MO" || /COM ENCARGOS COMPLEMENTARES/i.test(d(T.descricao))); }
var k = { "sa:20": "89371", "sa:25": "89378", "sa:32": "89386", "sa:40": "103988", "sa:50": "103995", "sa:60": "89597", "sa:75": "89611", "sa:85": "89614", "sa:110": "94671",
"se:40": "89752", "se:50": "89753", "se:75": "89774", "se:100": "89778", "se:150": "95693", "se:200": "95693",
"ae:40": "89752", "ae:50": "89753", "ae:75": "89774", "ae:100": "89778", "ae:150": "95693", "ae:200": "95693",
"cq:22": "89658", "cq:28": "89670" };
var l = { "ae:40": "89731", "ae:50": "89731", "ae:75": "89737", "ae:100": "89744", "ae:150": "89854", "ae:200": "89854" }, m = { "ae:200": { "305": "306" } };
var n = { "38383": "lixa", "20083": "solução limpadora", "122": "adesivo", "119": "adesivo", "20080": "adesivo", "21114": "adesivo", "3148": "veda-rosca", "3146": "veda-rosca", "3143": "veda-rosca",
"20078": "pasta lubrificante", "296": "anel", "297": "anel", "298": "anel", "299": "anel", "300": "anel", "301": "anel", "303": "anel", "305": "anel", "306": "anel", "20085": "anel",
"39897": "pasta de solda", "12732": "solda", "13388": "solda", "39961": "silicone" };
var o = null, p = null;
function q(T, U, V) { return ("PROP-" + V + "-" + T.replace(/^ra-(hid-)?/, "") + "-" + U).toUpperCase().replace(/\./g, "_").replace(/[^A-Z0-9_\-]/g, "-"); }
function r() {
var T = c(); if (o && p === T) return o;
o = {}; p = T;
Object.keys(T.familias).forEach(function (U) { var V = T.familias[U]; Object.keys(V.t).forEach(function (W) { var X = V.t[W]; if (!X.comp && !X.incluso) o[q(U, W, V.g)] = { fam: U, tipo: W, F: V, e: X }; }); });
return o;
}
function s(T, U) { var V = c().familias[d(T)], W = V && V.t[d(U)]; return W ? { F: V, e: W } : null; }
function t(T, U) {
var V = s(T, U); if (!V) return null;
var W = V.e, X = { familia: T, tipoFamilia: U, unidade: V.F.u, confere: W.confere || "", estimativa: W.estimativa || "", inclui: W.inclui || [], opcional: V.F.o || "" };
if (W.incluso) { X.tipo = "incluso"; X.codigo = ""; X.motivo = W.incluso; return X; }
if (W.comp) { X.tipo = "sinapi"; X.codigo = W.comp; X.aplicacao = W.aplicacao || ""; X.outras = W.outras || {}; return X; }
X.tipo = "propria"; X.codigo = q(T, U, V.F.g); return X;
}
function u(T, U) { return typeof T === "number" && typeof U === "number" ? Math.abs(T - U) <= 0.02 * Math.max(Math.abs(T), Math.abs(U)) + 1e-9 : d(T) === d(U); }
function v(T, U, V) {
var W = c().familias[d(T)], X = W && W.m, Y = d(U), Z = { id: Y, nome: W && W.t[Y] ? W.t[Y].n : "", exato: true, desenhada: "" };
if (!X || !V || !W.t[Y] || !X.t[Y]) return Z;
var _ = function (ca) { var da = 0; X.k.forEach(function (ea, fa) { var ga = V[ea], ha = X.t[ca][fa]; if (ga == null || ha == null || u(ga, ha)) return; da += typeof ga === "number" && typeof ha === "number" ? Math.abs(ga - ha) / Math.max(Math.abs(ga), Math.abs(ha)) : 0.5; }); return da; };
var $ = Y, aa = _(Y); if (!(aa > 0)) return Z;
Object.keys(X.t).forEach(function (ca) { if (!W.t[ca]) return; var da = _(ca); if (da < aa - 1e-9) { aa = da; $ = ca; } });
var ba = X.k.filter(function (ca, da) { return typeof V[ca] === "number" && typeof X.t[$][da] === "number" && !u(V[ca], X.t[$][da]); });
return { id: $, nome: W.t[$].n, exato: !ba.length, desenhada: ba.map(function (ca) { return ca.replace(/_/g, " ").toLowerCase() + " " + String(h(V[ca])).replace(".", ","); }).join(", ") };
}
function w(T, U) {
var V = c().familias[d(T)], W = U || {};
return f(V && V.mais).map(function (X) {
var Y = X.n ? Math.round(e(W[X.n])) : 1; if (X.se && !W[X.se]) Y = 0; if (X.trecho) { var Z = e(W[X.trecho[0]]), _ = e(X.trecho[2]), $ = e(X.trecho[3]); Y = Z > _ + 1e-9 && !($ > 0 && Z > $ + 1e-9) ? Math.ceil(Z / X.trecho[1] - 1e-9) : 0; }
if (X.aPartir && e(W[X.aPartir[0]]) < X.aPartir[1] - 1e-9) Y = 0;
f(X.menosSem).slice(0, Math.max(0, Y)).forEach(function (aa) { if (/^sem /i.test(d(W[aa]))) Y--; });
return { codigo: X.codigo, quantidade: h(Math.max(0, Y) * (e(X.q) || 1)), papel: X.papel, de: X.de || "bancada", porque: X.porque || "" };
}).filter(function (X) { return X.quantidade > 0; });
}
function x(T, U) { var V = t(T, U); return V && V.tipo === "sinapi" ? [V.codigo].concat(Object.keys(V.outras).map(function (W) { return V.outras[W]; })) : []; }
function y(T) { var U = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(d(T)); return U ? (U[3] ? U[3] + "/" : "") + U[2] + "/" + U[1] : d(T); }
function z(T, U) {
var V = /^(soma|dif|prog):(.+)$/.exec(d(T)), W, X;
if (V) {
W = (V[1] === "dif" ? V[2].split("-") : V[2].split(",")); var Y = V[1] === "prog" ? e(W[2]) : 0; if (V[1] === "prog") W = W.slice(0, 2);
X = W.map(function (aa) { return z(aa, U); }); if (X.some(function (aa) { return !aa; })) return null;
var Z = V[1] === "soma" ? X.reduce(function (aa, ba) { return aa + ba.valor; }, 0) : (V[1] === "dif" ? X[0].valor - X[1].valor : X[1].valor + Y * (X[1].valor - X[0].valor));
if (!(Z > 0)) return null;
return { codigo: "", valor: g(Z), descricao: X[0].descricao, unidade: X[0].unidade, instalado: false, fonte: X.map(function (aa) { return aa.fonte; }).filter(function (aa, ba, ca) { return ca.indexOf(aa) === ba; }).join(V[1] === "soma" ? " + " : " e ") };
}
if (d(T).indexOf(":") < 0) {
var _ = U && U.obter ? U.obter(d(T)) : null; if (!_ || !(e(_.custoUnitario) > 0)) return null;
return { codigo: d(T), valor: e(_.custoUnitario), descricao: _.descricao, unidade: _.unidade, instalado: false, sinapi: true, fonte: "insumo SINAPI " + T };
}
var $ = c().precos[T]; if (!$) return null;
return { codigo: $.b === "MERCADO" ? "" : $.c, valor: $.p, descricao: $.d, unidade: $.u, instalado: $.k === "C", base: $.b, url: $.url || "", umaFonte: $.b === "MERCADO" && $.n === 1,
fonte: $.b === "MERCADO" ? ($.est ? "estimativa de mercado" : "preço de loja, " + $.loja + ", " + y($.m) + ($.n === 1 ? ", 1 fonte" : "")) : $.b + "-" + $.uf + " " + $.c + ", " + (/^\d+\.\d/.test($.m) ? "tabela " : "") + y($.m) + ($.div ? ", barra de " + $.div + " m" : "") };
}
function A(T, U, V, W) {
if (!(V > 0)) return;
var X = T.por[U.codigo];
if (X) { X.coeficiente = h(X.coeficiente + V); return; }
X = { tipo: U.tipo || "INSUMO", codigo: d(U.codigo), descricao: d(U.descricao), unidade: d(U.unidade), coeficiente: h(V), custoUnitario: e(U.custoUnitario), tipoInsumo: j(U) ? "mao_obra" : (U.tipoInsumo || "material"), categoria: j(U) ? "MO" : (U.categoria || "MAT"), fonte: "SINAPI", memoria: W };
T.por[U.codigo] = X; T.l.push(X);
}
function B(T, U, V) {
var W = f(U.juntas), X = true;
W.forEach(function (Y) {
var Z = V.obter(k[Y]), _ = l[Y] ? V.obter(l[Y]) : null; if (!Z || Z._semPrecoUF || !f(Z.insumos).length || (l[Y] && !_)) { X = false; return; }
f(Z.insumos).forEach(function ($) { if (j($)) A(T, $, e($.coeficiente) * e(U.mo) / W.length, "mão de obra da luva " + k[Y] + " × " + String(U.mo).replace(".", ",")); });
f((_ || Z).insumos).forEach(function ($) {
if (!n[$.codigo]) return;
var aa = (m[Y] || {})[$.codigo], ba = $; if (aa) { ba = V.obter(aa); if (!ba) { X = false; return; } ba = { codigo: aa, descricao: ba.descricao, unidade: ba.unidade, custoUnitario: ba.custoUnitario }; }
A(T, ba, e($.coeficiente) / 2, "uma junta é metade da " + (_ ? "composição " + l[Y] : "luva " + k[Y]));
});
});
return X;
}
function C(T, U, V) {
var W = U.e, X = { l: [], por: {} }, Y = 0, Z = [], _ = false, $, aa, ba;
for ($ = 0; $ < W.usa.length; $++) {
var ca = d(W.usa[$][0]), da = e(W.usa[$][1]), ea, fa;
if (ca.indexOf(":") > 0) {
ea = z(ca, V); if (!ea) return null; _ = _ || ea.umaFonte; fa = ea.fonte; Y += g(ea.valor) * da;
A(X, { codigo: ca, descricao: d(ea.descricao) + " (" + ea.fonte + (ea.instalado ? ", já instalado" : "") + ")", unidade: ea.unidade, custoUnitario: g(ea.valor), tipoInsumo: "material", categoria: "MAT" }, da, ea.fonte); X.por[ca].fonte = ea.base || "RA";
} else {
ea = V.obter(ca); if (!ea || ea._semPrecoUF || !(e(ea.custoUnitario) > 0)) return null; fa = "SINAPI " + ca; Y += e(ea.custoUnitario) * da;
if (f(ea.insumos).length) f(ea.insumos).forEach(function (ja) { A(X, ja, e(ja.coeficiente) * da, "SINAPI " + ca + " × " + String(h(da)).replace(".", ",")); });
else A(X, { codigo: ca, descricao: ea.descricao, unidade: ea.unidade, custoUnitario: ea.custoUnitario, tipoInsumo: ea.tipoInsumo, categoria: ea.categoria }, da, "insumo SINAPI " + ca);
}
Z.push(fa + (da === 1 ? "" : " × " + String(h(da)).replace(".", ",")));
}
var ga = E(X.l), ha = (U.F.n + " " + U.e.n).replace(/\s+/g, " ").trim(), ia = d(W.estimativa);
aa = ga.mo; ba = ga.eq; Y = g(Y);
return F(T, U, ha, ia, { total: Y, mo: aa, eq: ba, mat: g(Y - aa - ba) }, X.l, Z.join(" + "), d(W.nota), _);
}
function D(T, U, V) {
var W = U.e, X = V.obter(W.base), Y = { l: [], por: {} }, Z = ["SINAPI " + W.base], _ = false, $ = false, aa = W.precos || {};
if (!X || !f(X.insumos).length) return null;
f(X.insumos).forEach(function (ca) {
var da = aa[ca.codigo], ea, fa; if (!da) { if (!(e(ca.custoUnitario) > 0)) $ = true; else A(Y, ca, e(ca.coeficiente), "SINAPI " + W.base); return; }
ea = z(da[0], V); if (!ea) { $ = true; return; }
fa = g(ea.valor * e(da[1])); _ = _ || ea.umaFonte; Z.push(ea.fonte + (e(da[1]) === 1 ? "" : " × " + String(h(da[1])).replace(".", ",")));
A(Y, { codigo: T + "-" + ca.codigo, descricao: d(ca.descricao) + " (" + ea.fonte + ")", unidade: ca.unidade, custoUnitario: fa, tipoInsumo: "material", categoria: "MAT" }, e(ca.coeficiente), ea.fonte);
Y.por[T + "-" + ca.codigo].fonte = ea.base || "RA"; Y.por[T + "-" + ca.codigo].url = ea.url || "";
});
if ($) return null;
var ba = E(Y.l); ba.total = g(ba.mo + ba.mat + ba.eq);
return F(T, U, (U.F.n + " " + U.e.n).replace(/\s+/g, " ").trim(), d(W.estimativa), ba, Y.l, Z.join(" + "), d(W.nota) || "mão de obra da SINAPI " + W.base + ", publicada sem o preço do material", _);
}
function E(T) {
var U = 0, V = 0, W = 0;
T.forEach(function (X) { X.custoTotal = Math.round(X.coeficiente * X.custoUnitario * 1e4) / 1e4; if (X.categoria === "MO") { U += X.custoTotal; X.custoMO = X.custoUnitario; X.custoMAT = 0; } else if (/EQ/.test(X.categoria)) W += X.custoTotal; else { V += X.custoTotal; X.custoMAT = X.custoUnitario; X.custoMO = 0; } });
return { mo: g(U), mat: g(V), eq: g(W) };
}
function F(T, U, V, W, X, Y, Z, _, $) {
return { codigo: d(T).toUpperCase(), descricao: V.toUpperCase() + " - FORNECIMENTO E INSTALAÇÃO (COMPOSIÇÃO PRÓPRIA RA" + (W ? ", PREÇO ESTIMADO" : "") + ")", unidade: d(U.F.u).toUpperCase(),
custoUnitario: X.total, custoMO: X.mo, custoMAT: X.mat, custoEQ: X.eq, insumos: Y, origem: "PROPRIA", fonte: "PROPRIA", tipoItem: "composicao", grupo: "Composições próprias RA",
fontePreco: Z, referencia: _, estimativa: W, provisorio: W || ($ ? "1 fonte de preço: conferir" : ""), confere: d(U.e.confere), observacao: "Composição própria da RA, não é SINAPI. Preço da peça: " + Z + "." + (_ ? " " + _.charAt(0).toUpperCase() + _.slice(1) + "." : "") + (W ? " ESTIMATIVA: " + W + "." : "") };
}
function G(T, U) {
var V = r()[T.replace(/-TROCA$/, "")], W, X, Y; if (!V || !V.e.troca) return null;
W = z(V.e.peca, U); X = z(V.e.troca, U); if (!W || !X) return null;
Y = g(W.valor - X.valor); if (!(Y > 0)) return null;
var Z = (V.F.n + " " + V.e.n).replace(/\s+/g, " ").trim() + " no lugar da fechadura comum", _ = [{ tipo: "INSUMO", codigo: T + "-PECA", descricao: Z + " (" + W.fonte + " menos " + X.fonte + ")", unidade: "UN", coeficiente: 1, custoUnitario: Y, tipoInsumo: "material", categoria: "MAT", fonte: W.base || "RA", memoria: i(W.valor) + " menos " + i(X.valor), url: W.url || "" }], $ = E(_);
$.total = $.mat; var aa = F(T, V, Z, d(V.e.estimativa), $, _, W.fonte + ", menos " + X.fonte, "só a diferença da peça: a fechadura comum e a instalação já estão na composição da porta", W.umaFonte);
aa.descricao = aa.descricao.replace("FORNECIMENTO E INSTALAÇÃO", "DIFERENÇA DE FORNECIMENTO"); return aa;
}
function H(T) {
return f(T).map(function (U) { var V = t(U.fam, U.tipo); return V && V.codigo ? { codigo: V.codigo + (U.troca ? "-TROCA" : ""), quantidade: e(U.qtd) || 1, familia: U.fam } : null; }).filter(Boolean);
}
function I(T, U) {
if (/-TROCA$/i.test(d(T)) && U && typeof U.obter === "function") return G(d(T).toUpperCase(), U);
var V = r()[d(T).toUpperCase()]; if (!V || !U || typeof U.obter !== "function") return null;
if (V.e.usa) return C(T, V, U);
if (V.e.base) return D(T, V, U);
var W = V.e, X = { l: [], por: {} }, Y = z(W.peca, U), Z = 1, _ = ""; if (!Y) return null;
if (W.juntas) { if (!B(X, W, U)) return null; _ = "junta pela luva SINAPI " + f(W.juntas).map(function (ka) { return k[ka]; }).filter(function (ka, la, ma) { return ma.indexOf(ka) === la; }).join(", ") + (f(W.juntas).some(function (ka) { return /:200$/.test(ka); }) ? " (DN 200 pela de 150 mm, a maior da SINAPI)" : ""); }
if (W.como) {
var $ = W.como.split("-"), aa = U.obter($[0]); if (!aa || aa._semPrecoUF || !f(aa.insumos).length) return null;
var ba = false; aa.insumos.forEach(function (ka) { if (ka.codigo === $[1]) { Z = e(ka.coeficiente) || 1; ba = true; } else A(X, ka, e(ka.coeficiente) * (j(ka) ? e(W.vezesMo) || 1 : 1), "como na SINAPI " + $[0]); });
if (!ba) return null;
_ = "montagem igual à SINAPI " + $[0];
}
if (W.mao) {
var ca = U.obter(W.mao[0]), da = U.obter(W.mao[1]); if (!ca || !da) return null;
var ea = {}; f(da.insumos).forEach(function (ka) { if (j(ka)) ea[ka.codigo] = e(ka.coeficiente); });
f(ca.insumos).forEach(function (ka) { if (j(ka)) A(X, ka, e(ka.coeficiente) - (ea[ka.codigo] || 0), "SINAPI " + W.mao[0] + " menos " + W.mao[1]); });
_ = "mão de obra pela diferença entre as SINAPI " + W.mao.join(" e ");
}
var fa = Y.valor;
if (Y.instalado) {
var ga = (Y.valor - X.l.reduce(function (ka, la) { return ka + la.coeficiente * la.custoUnitario; }, 0)) / Z;
if (ga > 0) fa = ga; else { X.l = []; Z = 1; _ = ""; }
}
var ha = (V.F.n + " " + V.e.n).replace(/\s+/g, " ").trim(), ia = d(W.estimativa);
X.l.push({ tipo: "INSUMO", codigo: Y.sinapi ? Y.codigo : T + "-PECA", descricao: ha + (Y.sinapi ? " (" + d(Y.descricao) + ")" : " (" + Y.fonte + ")"), unidade: d(V.F.u).toUpperCase(), coeficiente: h(Z), custoUnitario: Y.sinapi ? Y.valor : g(fa),
tipoInsumo: "material", categoria: "MAT", fonte: Y.sinapi ? "SINAPI" : (Y.base || "RA"), memoria: Y.fonte + (Y.instalado ? " (" + i(Y.valor) + " já instalado; aqui só o que sobra para a peça)" : ""), url: Y.url || "" });
var ja = E(X.l);
if (Y.instalado) ja.mat = g(Y.valor - ja.mo - ja.eq);
ja.total = g(ja.mo + ja.mat + ja.eq);
return F(T, V, ha, ia, ja, X.l, Y.fonte, _, Y.umaFonte);
}
function J() {
var T = a.OrcModelo, U = a.Analitico, V = a.Sinapi;
return T && T.baseComPreco && U && U.carregado ? T.baseComPreco(U, V && V.obter ? V : null, null) : null;
}
function K(T) { return r()[d(T).toUpperCase().replace(/-TROCA$/, "")] ? I(T, J()) : null; }
function L(T, U) {
var V = c().vida || { regras: {}, familias: {} }, W = V.familias[d(T)], X = V.regras[W] || null, Y = (U && U.padrao) || {}, Z = Y.vidaUtil, _;
_ = { regra: W || "", nome: X ? X.nome : "", anos: X && X.vida ? X.vida.anos : null, fonte: X && X.vida ? X.vida.fonte : "", minimoNorma: !!(X && X.vida), nota: X ? X.nota : "sem regra para esta família", tarefas: X ? X.tarefas : [] };
if (Z && e(Z.valor) > 0 && d(Z.fonte)) { _.anos = e(Z.valor); _.fonte = d(Z.fonte); _.minimoNorma = false; }
var $ = f(Y.manutencao).filter(function (aa) { return d(aa.tarefa) && d(aa.fonte); }); if ($.length) _.tarefas = $;
return _;
}
function M(T) { return String(h(T)).replace(".", ","); }
function N(T, U, V) {
var W = t(T.id, U), X = a.OrcModelo, Y = a.Familia, Z = V || J(), _ = [], $ = [], aa = 0;
if (W && W.tipo === "incluso") return [["No orçamento", "Não gera linha", W.motivo]];
if (!Z || !X || !Y) return [["No orçamento", W ? (W.tipo === "sinapi" ? "SINAPI " + W.codigo : "Composição própria da RA, não é SINAPI") : "Pendente", "carregue a base SINAPI para ver o valor"]];
try { $ = X.doModelo({ instalacoes: { trechos: [], pecas: [] }, familias: [{ id: "ficha", famId: T.id, tipoId: U, x: 0, y: 0, z: 0, inst: {} }] }, function (ba, ca, da) { return Y.avaliar(T, ca, da || {}); }, Z, { mobiliario: true }).porComposicao; } catch (ba) { $ = []; }
$.forEach(function (ba) {
var ca = Z.obter ? Z.obter(ba.codigo) : null, da = /^PROP-/.test(d(ba.codigo)), ea = ba.status === "ok" && !(!da && ca && ca._semPrecoUF);
if (!ea) { _.push(["No orçamento", "Pendente", f(ba.avisos)[0] || "sem composição com preço para esta peça: cotar"]); aa = NaN; return; }
aa += ba.custo.total;
_.push(["No orçamento", da ? "Composição própria da RA, não é SINAPI" : /^\d+$/.test(ba.codigo) ? "SINAPI " + ba.codigo : d(ba.codigo), da ? ba.codigo : d(ba.descricao)]);
if (da && ca) { _.push(["Fonte do preço", ca.fontePreco, ca.referencia || ""]); if (ca.estimativa) _.push(["Preço estimado", "Precisa de cotação", ca.estimativa]); else if (ca.provisorio) _.push(["Preço a conferir", ca.provisorio, ""]); }
Q(ba.codigo, Z).forEach(function (fa) { _.push(["Já incluído: " + fa.papel, M(fa.quantidade) + " " + fa.unidade.toLowerCase() + " por " + (/^un$/i.test(d(ba.unidade)) ? "peça" : d(ba.unidade).toLowerCase()), fa.descricao]); });
});
if (!$.length) _.push(["No orçamento", "Não gera linha", "a peça está marcada como ambientação"]);
if (W && W.opcional && $.length) _.push(["Entra no total da obra", "Só se você ligar", "grupo " + W.opcional + ", no painel Orçamento do modelo"]);
if ($.length && aa === aa) _.push(["Custo direto desta peça", i(aa), "material e mão de obra pela base carregada, sem BDI"]);
return _;
}
function O(T) {
var U = L(T.id, T), V = [];
V.push(U.anos ? [U.minimoNorma ? "Vida útil de projeto, mínimo da norma" : "Vida útil", M(U.anos) + " anos", U.fonte + (U.nota ? ". " + U.nota.charAt(0).toUpperCase() + U.nota.slice(1) : "")] : ["Vida útil", "Pendente", U.nota || "sem fonte"]);
f(U.tarefas).forEach(function (W) { var X = W.cadaMeses || W.cadaDias; V.push([W.tarefa, "a cada " + X + (W.cadaMeses ? (X === 1 ? " mês" : " meses") : X === 1 ? " dia" : " dias"), W.fonte]); });
if (!f(U.tarefas).length) V.push(["Manutenção", "Pendente", "sem prazo publicado pela norma nem pelo fabricante"]);
return V;
}
function P(T, U, V) { return T && T.id ? [{ nome: "Custo no orçamento", linhas: N(T, U, V) }, { nome: "Vida útil e manutenção", linhas: O(T) }] : []; }
function Q(T, U) {
var V = U && U.obter ? U.obter(T) : null;
return f(V && V.insumos).filter(function (W) { return n[W.codigo]; }).map(function (W) { return { papel: n[W.codigo], codigo: W.codigo, descricao: W.descricao, unidade: W.unidade, quantidade: e(W.coeficiente), custo: Math.round(e(W.coeficiente) * e(W.custoUnitario) * 1e4) / 1e4, incluso: true }; });
}
function R(T, U) {
var V = {}, W = [];
f(T).forEach(function (X) { if (!X || !(e(X.quantidade) > 0) || (X.status && X.status !== "ok")) return; Q(X.codigo, U).forEach(function (Y) {
var Z = V[Y.codigo]; if (!Z) { Z = V[Y.codigo] = { papel: Y.papel, codigo: Y.codigo, descricao: Y.descricao, unidade: Y.unidade, quantidade: 0, custo: 0, jaIncluso: true }; W.push(Z); }
Z.quantidade = h(Z.quantidade + Y.quantidade * e(X.quantidade)); Z.custo = Math.round((Z.custo + Y.custo * e(X.quantidade)) * 1e4) / 1e4;
}); });
return W;
}
var S = { codigoDe: q, linha: t, tipoReal: v, mais: w, daFerragem: H, equivale: x, compor: I, obter: K, vida: L, ficha: P, precoDe: z, consumiveis: Q, listaConsumiveis: R, codigos: function () { return Object.keys(r()); }, temFamilia: function (T) { return !!c().familias[d(T)]; }, LUVA: k, ANEL: l, CONSUMIVEL: n };
a.FamiliaCusto = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
