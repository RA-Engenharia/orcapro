/*RA:7259063a9da8d7a645530f729efcd376:ddfd486a58eaa4444e9b047203362125*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./blocokorc.js"), require("./blocokfabrica.js"), require("./blocokmarca.js"));
else a.BlocokOrcDoc = b(a.BlocokOrc, a.BlocokFabrica, a.BlocokMarca);
})(typeof self !== "undefined" ? self : this, function (a, b, c) {
"use strict";
var d = String.fromCharCode(160);
var e = "#00406A", f = "#6F5F48", g = "#3F7818", h = "#A89868", i = "#c8761a";
function j(R) { var S = +R; return isFinite(S) ? S : 0; }
function k(R) { return typeof R === "number" && isFinite(R); }
function l(R) { return Array.isArray(R) ? R : []; }
function m(R) { return R && typeof R === "object" && !Array.isArray(R) ? R : {}; }
function n(R) { return Math.round(j(R) * 100) / 100; }
function o(R) { return String(R == null ? "" : R).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function p(R, S) {
if (!k(R)) return null;
S = S == null ? 2 : S;
var T = Math.abs(R).toFixed(S), U = T.split("."), V = U[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."), W = S ? V + "," + U[1] : V;
return (R < 0 && +T !== 0 ? "-" : "") + W;
}
var q = '<span class="ph">[a definir]</span>', r = '<span class="ph">a informar</span>';
function s(R, S, T) { var U = p(R, S); return U == null ? q : U + (T ? d + T : ""); }
function t(R) { var S = p(R, 2); return S == null ? q : "R$" + d + S; }
function u(R) { if (!k(R)) return q; var S = Math.abs(R * 100 - Math.round(R * 100)) < 1e-9 ? 2 : (Math.abs(R) < 1 ? 4 : 3); return "R$" + d + p(R, S); }
function v(R, S) { return k(R) ? p(R, S == null ? 1 : S) + d + "%" : q; }
var w = [
{ id: "fundacao", nome: "Fundação e esperas", foraEscopo: true, nota: "Fora do escopo Blocok: valor a definir pelo projeto de fundação." },
{ id: "comuns", nome: "Paredes e peças comuns (fornecimento dos painéis)", cods: /^BLK-01/ },
{ id: "F", nome: "Peças F — fôrma removível (fabricação)", fabrica: "F" },
{ id: "E", nome: "Peças E — elétrica embutida (fabricação)", fabrica: "E" },
{ id: "reforcos", nome: "Reforços — concreto e aço (pilaretes, vergas, cintas)", cods: /^BLK-0[34]$/ },
{ id: "montagem", nome: "Montagem (assentamento, escoramento, ligações, encunhamento)", cods: /^BLK-0[2578]$/ },
{ id: "juntas", nome: "Tratamento de juntas e acabamento", cods: /^BLK-06$/, nota: "Massa corrida e pintura finais são fora do escopo Blocok (a definir)." }
];
var x = 10, y = 0.1;
var z = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
var A = {
forma: { insumo: "1345", composicao: "92268", reutilizacoes: x, unidade: "m²", nome: "chapa de compensado plastificado" },
desmoldante: { insumo: "2692", composicao: "92524", coefPadraoRA: y, unidade: "m²", nome: "desmoldante para fôrma de madeira" },
eletroduto: { insumo: "2688", unidade: "m", nome: "eletroduto PVC flexível corrugado 25 mm (3/4\")" },
caixa4x2: { insumo: "1872", unidade: "un", nome: "caixa PVC 4x2" },
caixa4x4: { insumo: "1873", unidade: "un", nome: "caixa PVC 4x4" }
};
function B(R) { return Math.round(R * 100000) / 100000; }
function C(R) { R = String(R || ""); var S = /^(\d{4})-(\d{2})$/.exec(R); return S ? S[2] + "/" + S[1] : R; }
function D(R) {
var S = /(?:^|[\s\/,\-–(])([A-Za-z]{2})\s*\)?\s*$/.exec(String(R || "").trim()), T = S ? S[1].toUpperCase() : "";
return z.indexOf(T) >= 0 ? T : null;
}
function E(R, S) {
var T = {}, U = null, V = C(R && R.mes), W = String(R && R.uf || "").toUpperCase();
l(R && R.dados).forEach(function (Y) { T[String(Y.codigo)] = Y; });
function X() { if (U) return U; U = {}; Object.keys(T).forEach(function (Y) { l(T[Y].insumos).forEach(function (Z) { var _ = String(Z.codigo); if (!U[_]) U[_] = Z; }); }); return U; }
return {
uf: W, competencia: V, desonerado: !!S,
rotulo: "SINAPI " + W + " " + V + ", " + (S ? "desonerado" : "não desonerado"),
insumo: function (Y) { var Z = X()[String(Y)]; return Z && k(Z.custoUnitario) ? { codigo: String(Z.codigo), descricao: Z.descricao, unidade: Z.unidade, preco: Z.custoUnitario } : null; },
coef: function (Y, Z) { var _ = T[String(Y)], $ = null; if (_) l(_.insumos).forEach(function (aa) { if (String(aa.codigo) === String(Z) && k(aa.coeficiente)) $ = aa.coeficiente; }); return $; }
};
}
var F = {};
function G(R, S, T) {
R = String(R || "").toUpperCase();
if (z.indexOf(R) < 0 || typeof module === "undefined" || !module.exports) return null;
var U = R + "|" + (S ? "d" : "o") + "|" + (T || "");
if (Object.prototype.hasOwnProperty.call(F, U)) return F[U];
var V = require("fs"), W = require("path"), X = require("zlib"), Y = T || W.join(__dirname, "..", "data"), Z = null;
var _ = S ? ["sinapi-" + R + "-desonerada-analitico.json.gz", "sinapi-" + R + "-desonerada-analitico.json"] : ["sinapi-" + R + "-analitico.json", "sinapi-" + R + "-analitico.json.gz"];
for (var $ = 0; $ < _.length && !Z; $++) {
var aa = W.join(Y, _[$]);
try { if (V.existsSync(aa)) { var ba = V.readFileSync(aa); Z = JSON.parse((/\.gz$/.test(aa) ? X.gunzipSync(ba) : ba).toString("utf8")); } } catch (ca) { Z = null; }
}
return (F[U] = Z ? E(Z, S) : null);
}
function H(R) { return R ? "SINAPI " + R.codigo + " · " + R.uf + " " + R.competencia + (R.desonerado ? " desonerado" : " não desonerado") + " — " + R.conta : ""; }
function I(R, S) {
var T = A[R];
if (!T) return { ok: false, aviso: "item sem referência" };
if (!S) return { ok: false, aviso: "base SINAPI da UF não carregada: preço de referência indisponível" };
var U = S.rotulo, V = S.insumo(T.insumo);
if (!V) return { ok: false, aviso: "código SINAPI " + T.insumo + " (" + T.nome + ") não existe na base " + U + " — preencha o preço" };
var W = { ok: true, codigo: T.insumo, descricao: V.descricao, unidadeBase: V.unidade, valorBase: V.preco, uf: S.uf, competencia: S.competencia, desonerado: S.desonerado, rotulo: U, unidade: T.unidade, nome: T.nome };
function X($, aa) { return p($, aa); }
if (R === "forma") {
var Y = S.coef(T.composicao, T.insumo);
if (!k(Y)) return { ok: false, aviso: "composição SINAPI " + T.composicao + " (perda da chapa) não existe na base " + U + " — preencha o preço da fôrma" };
W.perda = Y; W.preco = B(V.preco * Y / T.reutilizacoes);
W.conta = "R$ " + X(V.preco, 2) + "/m² (insumo " + T.insumo + ") × perda " + X(Y, 3) + " (coeficiente na composição SINAPI " + T.composicao + ") ÷ " + T.reutilizacoes + " reutilizações (premissa RA, editável) = R$ " + X(W.preco, 4) + "/m² de fôrma por uso";
W.nota = "A SINAPI não tem insumo de 18 mm: o " + T.insumo + " é o que a SINAPI usa nas composições de fôrma plastificada de 18 mm (" + T.composicao + ").";
} else if (R === "desmoldante") {
var Z = S.coef(T.composicao, T.insumo), _ = !k(Z); if (_) Z = T.coefPadraoRA;
W.coef = Z; W.preco = B(V.preco * Z);
W.conta = "R$ " + X(V.preco, 2) + "/L × " + X(Z, 3) + " L/m² (" + (_ ? "premissa RA, editável: a composição " + T.composicao + " não traz o consumo nesta base" : "consumo na composição SINAPI " + T.composicao) + ") = R$ " + X(W.preco, 5) + "/m² de fôrma por uso";
W.nota = _ ? "Consumo de 0,1 L/m² é premissa RA (a SINAPI da UF não traz)." : "Consumo lido da composição SINAPI " + T.composicao + " da UF.";
} else {
W.preco = V.preco; W.conta = "Preço direto do insumo (R$ " + X(V.preco, 2) + "/" + V.unidade.toLowerCase() + "); sem perda e sem mão de obra";
W.nota = R === "eletroduto" ? "Corrugado de 3/4\" (25 mm), o mais usado em embutido; só o material (a instalação já está na fabricação da peça E)." : "Caixa de luz PVC (insumo de embutir para eletroduto corrugado).";
}
return W;
}
function J(R, S) {
if (R.baseSinapi) return R.baseSinapi;
var T = (R.uf && String(R.uf).toUpperCase()) || D(S) || "MG";
return G(T, !!R.desonerado);
}
function K(R, S, T) {
var U = I(R, T), V = Object.prototype.hasOwnProperty.call(S, R), W = S[R];
if (V && W === null) return { preco: null, origem: "sem preço", ref: U.ok ? U : null, aviso: null };
if (k(W)) return { preco: W, origem: "informado", ref: U.ok ? U : null, aviso: null };
if (U.ok) return { preco: U.preco, origem: "referência", ref: U, aviso: null };
return { preco: null, origem: "sem preço", ref: null, aviso: U.aviso };
}
function L(R, S, T) {
S = m(S);
var U = R && R.ok ? R.resumo : null, V = U ? U.caixas : 0, W = R ? R.eletrica : null;
var X = 0, Y = 0;
if (R && R.ok) R.todas.forEach(function (_) { if (_.eletrica) _.eletrica.caixas.forEach(function ($) { if ($.tipo === "4x4") Y++; else X++; }); });
function Z(_, $, aa, ba, ca, da, ea) {
var fa = K(da, S, T), ga = fa.preco;
return { id: _, etapa: $, descricao: aa, unidade: ba, quantidade: k(ca) ? Math.round(ca * 1000) / 1000 : 0, chave: da, preco: ga, valor: ga == null ? null : n(ca * ga), nota: ea,
origem: fa.origem, ref: fa.ref, aviso: fa.aviso, fonte: fa.origem === "referência" ? H(fa.ref) + " (referência — editável)" : fa.origem === "informado" ? "preço informado pelo usuário" + (fa.ref ? " (referência: " + H(fa.ref) + ")" : "") : (fa.aviso || "sem preço") };
}
return [
Z("FAB-01", "F", "Fôrma removível das peças F (superfície de fôrma, reutilizável: custo por m² por uso, já com a vida útil)", "m²", U ? U.areaFormaM2 : 0, "forma", "Preço de referência; para trocar, informe opcoes.precosFabrica.forma (R$/m² já com a vida útil)."),
Z("FAB-02", "F", "Desmoldante para a fôrma (por m² de superfície de fôrma)", "m²", U ? U.areaFormaM2 : 0, "desmoldante", "Preço de referência; para trocar, informe opcoes.precosFabrica.desmoldante (R$/m² de fôrma)."),
Z("FAB-03", "E", "Eletroduto embutido nas peças E, com pontas macho e fêmea", "m", U ? U.eletrodutoM : 0, "eletroduto", W && W.estado === "aguardando" ? "Aguardando projeto elétrico: a quantidade aparece quando o projeto elétrico for feito no sistema." : "Preço do corrugado de 3/4\"; confira o diâmetro no projeto elétrico."),
Z("FAB-04", "E", "Caixa de embutir 4x2", "un", X, "caixa4x2", "Quantidade do projeto elétrico."),
Z("FAB-05", "E", "Caixa de embutir 4x4", "un", Y, "caixa4x4", "Quantidade do projeto elétrico.")
];
}
function M(R, S) {
var T = 0; R.forEach(function (W) { T += j(W[S]); });
var U = R.slice().sort(function (W, X) { return j(X[S]) - j(W[S]); }), V = 0;
return U.map(function (W, X) {
var Y = T > 0 ? j(W[S]) / T * 100 : 0, Z = V; V += Y;
var _ = {}; for (var $ in W) _[$] = W[$];
_.ordem = X + 1; _.pct = Math.round(Y * 100) / 100; _.pctAcum = Math.round(Math.min(V, 100) * 100) / 100;
_.classe = Z < 80 ? "A" : (Z < 95 ? "B" : "C");
return _;
});
}
function N(R, S) {
S = S || {};
var T = [], U = S.cfg || {};
if (!R || !l(R.paredes).length) return { ok: false, avisos: ["Orçamento não gerado: o resultado do cálculo (BlocokCalc.calcular) não tem paredes."] };
var V = a.orcar(R, U), W = a.cronograma(R, U), X = null;
try { X = b.gerar(R, { eletrica: S.eletrica }); } catch (ta) { T.push("Peças de fábrica não calculadas: " + (ta && ta.message ? ta.message : ta)); }
var Y = l(V.linhas), Z = m(V.totais), _ = j(Z.areaParedeM2);
var $ = J(S, S.local || (S.obra && S.obra.local)), aa = L(X, S.precosFabrica, $);
var ba = []; aa.forEach(function (ta) { if (ta.aviso && ba.indexOf(ta.aviso) < 0) ba.push(ta.aviso); });
ba.forEach(function (ta) { T.push(ta); });
var ca = {};
var da = w.map(function (ta) {
var ua = ta.cods ? Y.filter(function (Ca) { if (ta.cods.test(Ca.codigo)) { ca[Ca.codigo] = true; return true; } return false; }) : [];
var va = ta.fabrica ? aa.filter(function (Ca) { return Ca.etapa === ta.fabrica; }) : [];
var wa = 0, xa = 0, ya = 0, za = 0;
ua.forEach(function (Ca) { wa += j(Ca.MO); xa += j(Ca.MAT); ya += j(Ca.EQ); za += j(Ca.custoTotal); });
var Aa = 0, Ba = 0; va.forEach(function (Ca) { if (Ca.valor == null) Ba++; else Aa += Ca.valor; });
return { id: ta.id, nome: ta.nome, nota: ta.nota || "", foraEscopo: !!ta.foraEscopo, linhas: ua, itensFabrica: va, MO: n(wa), MAT: n(xa), EQ: n(ya),
custo: n(za + Aa), custoOrc: n(za), custoFabrica: n(Aa), itensSemPreco: Ba, aDefinir: !!ta.foraEscopo };
});
Y.forEach(function (ta) { if (!ca[ta.codigo]) T.push("Linha " + ta.codigo + " sem etapa no resumo: somada em 'Montagem'."); });
var ea = Y.filter(function (ta) { return !ca[ta.codigo]; });
if (ea.length) { var fa = da[5]; ea.forEach(function (ta) { fa.linhas.push(ta); fa.custoOrc = n(fa.custoOrc + j(ta.custoTotal)); fa.custo = n(fa.custo + j(ta.custoTotal)); fa.MO = n(fa.MO + j(ta.MO)); fa.MAT = n(fa.MAT + j(ta.MAT)); fa.EQ = n(fa.EQ + j(ta.EQ)); }); }
var ga = n(Z.total), ha = 0, ia = 0;
aa.forEach(function (ta) { if (ta.valor == null) ia++; else ha += ta.valor; });
ha = n(ha);
var ja = n(ga + ha), ka = !!Z.parcial || ia > 0;
da.forEach(function (ta) { ta.pct = ja > 0 ? Math.round(ta.custo / ja * 10000) / 100 : 0; ta.porM2 = _ > 0 ? n(ta.custo / _) : null; });
var la = Y.map(function (ta) { return { codigo: ta.codigo, descricao: ta.descricao, unidade: ta.unidade, quantidade: ta.quantidade, custo: j(ta.custoTotal), etapa: ta.etapa }; });
aa.forEach(function (ta) { if (ta.valor != null) la.push({ codigo: ta.id, descricao: ta.descricao, unidade: ta.unidade, quantidade: ta.quantidade, custo: ta.valor, etapa: "Fabricação" }); });
var ma = {};
Y.forEach(function (ta) {
l(ta.insumosPreco).forEach(function (wa) {
if (!k(wa.preco)) return;
var xa = wa.chave, ya = j(ta.quantidade) * j(wa.coeficiente);
if (!ma[xa]) ma[xa] = { chave: xa, descricao: wa.descricao, unidade: wa.unidade, tipo: wa.tipo, quantidade: 0, custo: 0, preco: wa.preco };
ma[xa].quantidade += ya; ma[xa].custo += ya * wa.preco;
});
var ua = 0; l(ta.insumosPreco).forEach(function (wa) { if (k(wa.preco)) ua += j(ta.quantidade) * j(wa.coeficiente) * wa.preco; });
var va = j(ta.custoTotal) - ua;
if (va > 0.005) {
if (!ma["verba.pct-mo"]) ma["verba.pct-mo"] = { chave: "verba.pct-mo", descricao: "Ferramentas manuais e pequenos equipamentos (verba em % da mão de obra; parâmetro RA editável)", unidade: "vb", tipo: "EQ", quantidade: 0, custo: 0, preco: null };
ma["verba.pct-mo"].custo += va; ma["verba.pct-mo"].quantidade += 1;
}
});
var na = Object.keys(ma).map(function (ta) { ma[ta].quantidade = Math.round(ma[ta].quantidade * 1000) / 1000; ma[ta].custo = n(ma[ta].custo); return ma[ta]; });
var oa = m(S.condicoes), pa = k(oa.bdiPct) ? oa.bdiPct : null;
var qa = pa == null ? null : n(ja * (1 + pa / 100));
var ra = { dias: W && W.ok ? W.duracaoTotal : null, atividades: l(W && W.atividades), avisos: l(W && W.avisos) };
var sa = [
["Validade da proposta", k(oa.validadeDias) ? oa.validadeDias + d + "dias" : null],
["Forma de pagamento", oa.formaPagamento || null],
["Medição", oa.medicao || null],
["Prazo de pagamento da medição", k(oa.prazoPagamentoDias) ? oa.prazoPagamentoDias + d + "dias" : null],
["BDI (incluindo impostos)", pa == null ? null : v(pa, 2)],
["Frete e descarga dos painéis", oa.frete || null],
["Reajuste", oa.reajuste || null],
["Garantia", oa.garantia || null],
["Observações", oa.observacoes || null]
];
return { ok: true, orc: V, crono: W, fab: X, etapas: da, abcServicos: M(la, "custo"), abcInsumos: M(na, "custo"), fabrica: { itens: aa, total: ha, itensSemPreco: ia, avisos: ba, base: $ ? { uf: $.uf, competencia: $.competencia, desonerado: $.desonerado, rotulo: $.rotulo } : null },
totais: { custoDireto: ga, fabrica: ha, totalComFabrica: ja, parcial: ka, areaM2: _, custoPorM2: _ > 0 ? n(ja / _) : null, custoPorM2Orc: Z.custoPorM2, bdiPct: pa, venda: qa, vendaPorM2: qa != null && _ > 0 ? n(qa / _) : null, mercado: V.mercado },
prazo: ra, condicoes: sa, avisos: T };
}
var O = [
"@page { size: A4; margin: 17mm 13mm 16mm 16mm }",
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact }",
"body { font: 9pt/1.4 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; margin: 0 }",
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm } }",
".wmk { position: fixed; left: 0; top: 0; width: 100%; height: 100%; background-repeat: no-repeat; background-position: center; background-size: 140mm; opacity: .07; z-index: -1 }",
"h1 { font-size: 15pt; color: " + e + "; margin: 0 0 2mm; border-bottom: .5mm solid " + h + "; padding-bottom: 1mm } h2 { font-size: 10.5pt; color: " + e + "; margin: 4mm 0 1.5mm }",
"h1 small { display: block; font-size: 7.5pt; letter-spacing: .5mm; text-transform: uppercase; color: " + f + "; font-weight: 600 }",
"section { page-break-before: always } section.sem { page-break-before: auto }",
"table { border-collapse: collapse; width: 100%; margin: 1.5mm 0 3mm } th { background: " + e + "; color: #fff; font-size: 7.6pt; padding: .9mm 1.4mm; text-align: left; border: .2mm solid " + e + " }",
"td { font-size: 8pt; padding: .7mm 1.4mm; border: .2mm solid #c9d2d8; vertical-align: top } tr:nth-child(even) td { background: #f3f6f8 } tr { page-break-inside: avoid }",
"td.n, th.n { text-align: right; white-space: nowrap } .tot td { font-weight: 700; background: #e3ebf1 !important } .ph { color: #b3261e; font-weight: 600 } .est { color: #8a5a00; font-style: italic }",
".box { border: .3mm solid " + h + "; background: #faf7f0; padding: 1.6mm 3mm; margin: 2mm 0; font-size: 8.4pt } .aten { border-left: 1.2mm solid " + i + "; background: #fdf3e6; padding: 1.4mm 3mm; margin: 2mm 0; font-size: 8.4pt }",
".barra { display: block; height: 3mm; background: " + e + "; } .barra.b { background: " + i + " } .barra.c { background: #9aa6ae } .gantt { position: relative; height: 3.4mm; background: #eef2f5 } .gantt i { position: absolute; top: .4mm; height: 2.6mm; background: " + e + " } .gantt i.crit { background: " + i + " }",
".capa { page-break-after: always; min-height: 240mm; position: relative } .capa .logos { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14mm } .capa .logos img { height: 20mm } .capa .logos b { color: " + e + "; font-size: 13pt }",
".capa .sup { font-size: 9.5pt; letter-spacing: .9mm; text-transform: uppercase; color: " + f + "; font-weight: 600 } .capa .t1 { font-size: 28pt; font-weight: 800; color: " + e + "; line-height: 1.05; margin: 3mm 0 2mm }",
".capa .faixa { display: flex; height: 1.6mm; margin: 6mm 0 8mm } .capa .faixa span { display: block; height: 100% } .capa .kpis { display: flex; gap: 4mm; margin: 8mm 0 } .capa .kpi { flex: 1; border: .35mm solid " + e + "; padding: 3mm; text-align: center } .capa .kpi b { display: block; font-size: 15pt; color: " + e + " } .capa .kpi small { font-size: 7.5pt; color: #4a5664 }",
".idx { columns: 2; font-size: 9pt } .idx div { margin-bottom: 1mm }"
].join("\n");
function P(R, S, T) {
return "<table><tr>" + R.map(function (U) { return "<th" + (U.n ? ' class="n"' : "") + (U.w ? ' style="width:' + U.w + ';min-width:' + U.w + '"' : "") + ">" + U.h + "</th>"; }).join("") + "</tr>" +
S.map(function (U, V) { var W = T && U._tot; return "<tr" + (W ? ' class="tot"' : "") + ">" + R.map(function (X) { var Y = U[X.k]; return "<td" + (X.n ? ' class="n"' : "") + ">" + (Y == null ? "" : Y) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
}
function Q(R, S) {
S = S || {};
var T = N(R, S);
if (!T.ok) return { ok: false, html: "", analise: T, avisos: T.avisos };
var U = T.avisos.slice(), V = m(S.obra), W = m(S.documento), X = m(S.responsavel), Y = T.totais, Z = T.orc;
var _ = c ? c.logoPreto : null;
var $ = (X.nome || X.crea) ? ((X.abrev ? X.abrev + " " : "") + (X.nome || "")).trim() + (X.crea ? " — " + (X.conselho || "CREA") + " " + X.crea : "") : null;
var aa = W.data || (R.data ? String(R.data).split("-").reverse().join("/") : null);
var ba = "Orçamento — Alvenaria Blocok — " + (V.nome || "obra");
var ca = Y.parcial ? ' <span class="ph">(parcial: há item sem preço)</span>' : "";
var da = '<div class="capa"><div class="logos"><b>' + o(X.empresa || "RA Engenharia Especial") + "</b>" + (_ ? '<img src="' + _ + '" alt="Blocok Paredes Prontas">' : "") + "</div>" +
'<div class="sup">Orçamento executivo</div><div class="t1">Alvenaria Blocok<br>' + o(V.nome || "[OBRA]") + "</div>" +
'<div style="font-size:10.5pt;color:#3d4b55">Resumo por etapa, composições detalhadas, peças de fábrica, curva ABC, prazo e condições comerciais.</div>' +
'<div class="faixa"><span style="flex:6;background:' + e + '"></span><span style="flex:2;background:' + g + '"></span><span style="flex:1;background:' + h + '"></span></div>' +
'<div class="kpis"><div class="kpi"><b>' + t(Y.totalComFabrica) + "</b><small>Custo direto" + (Y.fabrica ? " + fabricação F/E" : "") + " (sem BDI)</small></div><div class=\"kpi\"><b>" + (Y.custoPorM2 == null ? q : t(Y.custoPorM2)) + "</b><small>por m² de parede (" + s(Y.areaM2, 1, "m²") + ")</small></div><div class=\"kpi\"><b>" +
(T.prazo.dias == null ? q : T.prazo.dias + d + "dias") + "</b><small>prazo de execução do escopo Blocok (úteis)</small></div></div>" +
(Y.parcial ? '<div class="aten"><b>Total parcial.</b> ' + (T.fabrica.itensSemPreco ? "Há item de fabricação (fôrma, desmoldante, eletroduto ou caixa) sem preço: fica sem valor e não entra no total. " : "") + "O orçamento só deixa de ser parcial quando todos os preços forem informados.</div>" : "") +
'<div style="margin-top:8mm;font-size:9pt;color:#3d4b55"><b>Obra:</b> ' + o(V.nome || "[OBRA]") + (V.local ? " — " + o(V.local) : "") + (V.cliente ? " · <b>Cliente:</b> " + o(V.cliente) : "") + "<br><b>Responsável técnico:</b> " + ($ ? o($) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') +
"<br><b>Documento:</b> " + (W.numero ? o(W.numero) : q) + (W.revisao ? " · Revisão " + o(W.revisao) : "") + " · <b>Data:</b> " + (aa ? o(aa) : q) + " · <b>Data-base dos preços:</b> " + o(Z.dataBasePrecos || "") + "</div></div>";
var ea = T.etapas.map(function (Ca) {
return { n: Ca.nome + (Ca.nota ? '<br><span class="est">' + o(Ca.nota) + "</span>" : "") + (Ca.itensSemPreco ? '<br><span class="ph">' + Ca.itensSemPreco + " item(ns) de referência sem preço</span>" : ""),
MO: Ca.aDefinir ? "—" : t(Ca.MO), MAT: Ca.aDefinir ? "—" : t(Ca.MAT), EQ: Ca.aDefinir ? "—" : t(Ca.EQ), custo: Ca.aDefinir ? q : (Ca.itensFabrica.length && Ca.itensSemPreco === Ca.itensFabrica.length && !Ca.custoOrc ? r : t(Ca.custo)),
pct: Ca.aDefinir ? "—" : v(Ca.pct), m2: Ca.aDefinir || Ca.porM2 == null ? "—" : t(Ca.porM2),
barra: Ca.aDefinir ? "" : '<span class="barra" style="width:' + Math.max(0.5, Ca.pct * 0.9) + 'mm"></span>' };
});
ea.push({ _tot: true, n: "Custo direto total" + (Y.fabrica ? " (com fabricação F/E)" : ""), MO: t(Z.totais.MO), MAT: t(Z.totais.MAT), EQ: t(Z.totais.EQ), custo: t(Y.totalComFabrica) + ca, pct: "100,0" + d + "%", m2: Y.custoPorM2 == null ? "—" : t(Y.custoPorM2), barra: "" });
var fa = '<section class="sem"><h1><small>1</small>Resumo por etapa</h1>' + P([{ h: "Etapa", k: "n", w: "62mm" }, { h: "MO", k: "MO", n: 1 }, { h: "Material", k: "MAT", n: 1 }, { h: "Equip.", k: "EQ", n: 1 }, { h: "Custo", k: "custo", n: 1 }, { h: "%", k: "pct", n: 1 }, { h: "R$/m²", k: "m2", n: 1 }, { h: "", k: "barra", w: "22mm" }], ea, true) +
'<div class="box">Custo direto: <b>sem BDI nem impostos</b>' + (Y.bdiPct == null ? ". BDI " + q + "." : "; com BDI de " + v(Y.bdiPct, 2) + " o preço de venda é <b>" + t(Y.venda) + "</b> (" + t(Y.vendaPorM2) + "/m²).") +
" Fundação, laje e acabamento final ficam fora do escopo Blocok e aparecem como \"a definir\".</div>" +
(m(Y.mercado).texto ? '<div class="box"><b>Conferência de mercado (referência, não é preço deste orçamento):</b> ' + o(Y.mercado.texto) + "</div>" : "");
var ga = m(Z.totais.horas), ha = Object.keys(ga).map(function (Ca) { return o(Ca) + ": " + s(ga[Ca], 1, "h"); }).join(" · ");
fa += "<p>Mão de obra: " + (ha || q) + " — total " + s(Z.totais.horasTotal, 1, "h") + " (" + s(Z.totais.horasPorM2, 2, "h/m²") + ").</p></section>";
var ia = [];
T.etapas.forEach(function (Ca) { Ca.linhas.forEach(function (Da) { ia.push({ cod: o(Da.codigo), d: o(Da.descricao), un: o(Da.unidade), q: s(Da.quantidade, 2), pu: t(Da.custoUnitario), tot: t(Da.custoTotal), org: o(Da.origemPreco || "") }); }); });
ia.push({ _tot: true, cod: "", d: "Total do orçamento Blocok (custo direto)", un: "", q: "", pu: "", tot: t(Z.totais.total), org: "" });
var ja = "<section><h1><small>2</small>Orçamento por serviço</h1>" + P([{ h: "Código", k: "cod" }, { h: "Serviço", k: "d" }, { h: "Un.", k: "un" }, { h: "Quant.", k: "q", n: 1 }, { h: "Unitário", k: "pu", n: 1 }, { h: "Total", k: "tot", n: 1 }, { h: "Origem do preço", k: "org" }], ia, true) +
'<div class="aten">Composições BLK-xx são <b>próprias</b>: não existem na SINAPI e nenhum código SINAPI foi inventado. Coeficiente sem fonte publicada é parâmetro RA editável; o preço vem de ' + "configuração do usuário, base informada ou referência RA (cada linha diz a origem).</div></section>";
var ka = "<section><h1><small>3</small>Composições detalhadas</h1>";
T.etapas.forEach(function (Ca) {
Ca.linhas.forEach(function (Da) {
var Ea = l(Da.insumosPreco).map(function (Ga) {
var Ha = j(Da.quantidade) * j(Ga.coeficiente);
return { t: o(Ga.tipo), d: o(Ga.descricao), un: o(Ga.unidade), c: s(Ga.coeficiente, 4), pr: k(Ga.preco) ? t(Ga.preco) : '<span class="ph">sem preço</span>', sub: k(Ga.preco) ? t(Ga.coeficiente * Ga.preco) : "—", tt: k(Ga.preco) ? t(Ha * Ga.preco) : "—", o: o(Ga.origemCoeficiente || "") };
});
var Fa = 0; l(Da.insumosPreco).forEach(function (Ga) { if (k(Ga.preco)) Fa += j(Ga.coeficiente) * Ga.preco; });
if (j(Da.custoUnitario) - Fa > 0.005) Ea.push({ t: "EQ", d: "Ferramentas manuais e pequenos equipamentos (verba em % da mão de obra)", un: "%MO", c: "", pr: "", sub: t(j(Da.custoUnitario) - Fa), tt: t((j(Da.custoUnitario) - Fa) * j(Da.quantidade)), o: "parâmetro RA (editável)" });
Ea.push({ _tot: true, t: "", d: "Custo unitário da composição (" + o(Da.unidade) + ")", un: "", c: "", pr: "", sub: t(Da.custoUnitario), tt: t(Da.custoTotal), o: "" });
ka += "<h2>" + o(Da.codigo) + " — " + o(Da.descricao) + "</h2><div style=\"font-size:8pt;color:#4a5664\">Quantidade: " + s(Da.quantidade, 2, Da.unidade) + " · etapa: " + o(Ca.nome) + "</div>" +
P([{ h: "Tipo", k: "t" }, { h: "Insumo", k: "d" }, { h: "Un.", k: "un" }, { h: "Coef.", k: "c", n: 1 }, { h: "Preço", k: "pr", n: 1 }, { h: "Custo unit.", k: "sub", n: 1 }, { h: "Custo total", k: "tt", n: 1 }, { h: "Origem do coef.", k: "o" }], Ea, true);
});
});
ka += "</section>";
var la = T.fab, ma = la && la.ok ? la.resumo : null, na = "<section><h1><small>4</small>Peças de fábrica F e E</h1>";
if (ma) {
var oa = l(la.legenda).map(function (Ca) { return '<tr><td style="width:10mm;background:' + Ca.cor + ";border:.3mm solid " + Ca.forte + '"></td><td>' + o(Ca.nome) + "</td><td class=\"n\">" + (Ca.id === "comum" ? ma.comuns : Ca.id === "recortada" ? ma.recortadas : Ca.id === "E" ? ma.totalE : (ma.F[Ca.id] || 0)) + "</td></tr>"; }).join("");
na += "<p>As peças com reforço (pilarete, verga, contraverga, cinta) vêm de fábrica com o EPS já retirado e uma <b>fôrma removível</b> no lugar (com desmoldante), sem maçarico na obra. As peças com eletroduto e caixa vêm com a elétrica embutida e pontas macho e fêmea. Mesmas cores e numeração das pranchas.</p>" +
'<table><tr><th>Cor</th><th>Tipo de peça</th><th class="n">Quantidade</th></tr>' + oa + "</table>" +
"<p>Volume de EPS que sai de fábrica: <b>" + s(ma.volumeEpsM3 * 1000, 0, "L") + "</b> (" + s(ma.volumeEpsM3, 2, "m³") + "); superfície de fôrma: <b>" + s(ma.areaFormaM2, 2, "m²") + "</b>.</p>";
}
na += "<h2>Itens de referência de fabricação (preço editável)</h2>" + P([{ h: "Item", k: "id" }, { h: "Descrição", k: "d" }, { h: "Un.", k: "un" }, { h: "Quant.", k: "q", n: 1 }, { h: "Preço unit.", k: "p", n: 1 }, { h: "Valor", k: "v", n: 1 }, { h: "Fonte do preço", k: "o" }],
T.fabrica.itens.map(function (Ca) { return { id: Ca.id, d: o(Ca.descricao), un: Ca.unidade, q: s(Ca.quantidade, 2), p: Ca.preco == null ? r : u(Ca.preco), v: Ca.valor == null ? r : t(Ca.valor), o: o(Ca.fonte) + (Ca.ref ? '<br><span class="est">' + o(Ca.ref.descricao) + "</span>" : "") }; })) +
'<div class="aten">Preços de <b>referência</b> da ' + (T.fabrica.base ? o(T.fabrica.base.rotulo) : "SINAPI (base da UF não carregada)") + ' (código, UF, competência e regime na coluna da fonte). Fôrma = chapa × perda ÷ ' + x + ' reutilizações e desmoldante = consumo SINAPI × preço: contas de referência da RA, <b>editáveis</b> (informe em <i>precosFabrica</i>: forma, desmoldante, eletroduto, caixa4x2, caixa4x4). Item apagado ou sem insumo na UF fica sem preço, não soma e deixa o orçamento parcial; confira com o seu fornecedor.' +
(T.fabrica.avisos.length ? "<br><b>Atenção:</b> " + T.fabrica.avisos.map(o).join(" · ") : "") +
(la && la.eletrica && la.eletrica.estado === "aguardando" ? " <b>Aguardando projeto elétrico</b>: as peças E serão geradas automaticamente quando o projeto elétrico for feito no sistema." : "") + "</div></section>";
function pa(Ca, Da) { return Ca.map(function (Ea) { return { o: Ea.ordem, c: Da ? o(Ea.chave) : o(Ea.codigo), d: o(Ea.descricao), v: t(Ea.custo), p: v(Ea.pct, 2), ac: v(Ea.pctAcum, 2), cl: "<b>" + Ea.classe + "</b>", b: '<span class="barra ' + (Ea.classe === "A" ? "" : Ea.classe === "B" ? "b" : "c") + '" style="width:' + Math.max(0.5, Ea.pct * 0.6) + 'mm"></span>' }; }); }
var qa = function (Ca) { return [{ h: "#", k: "o", n: 1 }, { h: Ca ? "Insumo (chave)" : "Código", k: "c" }, { h: "Descrição", k: "d" }, { h: "Valor", k: "v", n: 1 }, { h: "%", k: "p", n: 1 }, { h: "% acum.", k: "ac", n: 1 }, { h: "Classe", k: "cl" }, { h: "", k: "b", w: "34mm" }]; };
var ra = "<section><h1><small>5</small>Curva ABC</h1><h2>Serviços</h2>" + P(qa(false), pa(T.abcServicos, false)) +
"<h2>Insumos (somados em todas as composições)</h2>" + P(qa(true), pa(T.abcInsumos, true)) +
'<div class="box">Classe A: até 80 % do custo acumulado; B: até 95 %; C: o restante. Onde cortar custo primeiro: itens A.</div></section>';
var sa = T.prazo.atividades, ta = Math.max(1, j(T.prazo.dias));
var ua = sa.map(function (Ca) {
var Da = Ca.duracaoCalc != null ? Ca.duracaoCalc : Ca.duracao;
return { n: o(Ca.nome) + (Ca.foraEscopo ? ' <span class="est">(fora do escopo Blocok)</span>' : ""), d: Ca.duracao == null && Ca.aDefinir ? q : s(Da, 0), i: s(Ca.inicio, 0), f: s(Ca.fim, 0),
g: '<div class="gantt"><i class="' + (Ca.critica ? "crit" : "") + '" style="left:' + (j(Ca.inicio) / ta * 100) + "%;width:" + Math.max(1, (j(Ca.fim) - j(Ca.inicio)) / ta * 100) + '%"></i></div>' };
});
var va = "<section><h1><small>6</small>Prazo de execução</h1><p>Duração do escopo Blocok: <b>" + (T.prazo.dias == null ? q : s(T.prazo.dias, 0, "dias úteis")) + "</b> (dia 0 = início da obra; produtividade do fabricante e equipe de referência da RA). Em laranja, o caminho crítico.</p>" +
P([{ h: "Atividade", k: "n" }, { h: "Dias", k: "d", n: 1 }, { h: "Início", k: "i", n: 1 }, { h: "Fim", k: "f", n: 1 }, { h: "Gantt", k: "g", w: "70mm" }], ua) +
(T.prazo.avisos.length ? '<div class="aten"><b>A definir:</b><ul style="margin:1mm 0 0 4mm;padding:0">' + T.prazo.avisos.map(function (Ca) { return "<li>" + o(Ca) + "</li>"; }).join("") + "</ul></div>" : "") + "</section>";
var wa = "<section><h1><small>7</small>Condições comerciais</h1>" + P([{ h: "Condição", k: "c", w: "58mm" }, { h: "Definição", k: "v" }], T.condicoes.map(function (Ca) { return { c: Ca[0], v: Ca[1] == null ? q : o(Ca[1]) }; })) +
'<div class="box"><b>Incluído:</b> fornecimento dos painéis Blocok (placa 90 × 90 cm), assentamento, escoramento das vergas, concreto e aço dos pilaretes, vergas e cintas, ligações, encunhamento e tratamento de juntas, conforme as composições. <b>Excluído:</b> fundação, laje e cobertura, esquadrias, instalações (fora as peças E já embutidas), massa corrida e pintura finais, frete (salvo indicação acima), BDI e impostos (salvo indicação acima).</div>' +
"<h2>Responsáveis</h2><table><tr><td style=\"height:16mm;width:50%\"><br><br>" + ($ ? o($) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') + "<br><small>Responsável técnico</small></td><td><br><br>" + (V.cliente ? o(V.cliente) : q) + "<br><small>Contratante</small></td></tr></table></section>";
var xa = [];
l(Z.pendencias).forEach(function (Ca) { xa.push(Ca.texto); });
l(Z.notas).forEach(function (Ca) { xa.push(Ca.texto); });
l(R.pendencias).forEach(function (Ca) { xa.push(Ca.texto || String(Ca)); });
var ya = "<section class=\"sem\"><h1><small>8</small>Premissas, notas e pendências</h1><ul>" + xa.map(function (Ca) { return "<li>" + o(Ca) + "</li>"; }).join("") + "</ul></section>";
var za = "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><meta name='generator' content='OrçaPRO — BlocokOrcDoc'><title>" + o(ba) + "</title><style>" + O + "</style></head><body>" +
(_ ? '<div class="wmk" data-marca="blocok" style="background-image:url(' + _ + ')"></div>' : "") + da + fa + ja + ka + na + ra + va + wa + ya + "</body></html>";
var Aa = za.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
var Ba = Aa.match(/\b(undefined|NaN|null|Infinity)\b/g);
if (Ba) {
U.push("O orçamento continha " + Ba.length + " valor(es) indefinido(s), trocado(s) por \"[valor indefinido]\".");
za = za.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/g, function (Ca, Da) { return Da + '<span class="ph">[valor indefinido]</span>'; });
}
if (Y.parcial) U.push("Total parcial: há item de referência sem preço (fabricação F/E) ou linha sem preço no orçamento.");
return { ok: true, html: za, analise: T, avisos: U };
}
return { analisar: N, gerar: Q, ETAPAS: w, _abc: M, _itensFabrica: L, PRECOS_FABRICA_REF: A, REUTILIZACOES_FORMA: x, CONSUMO_DESMOLDANTE_PADRAO_RA: y, UFS: z,
referencia: I, criarBase: E, baseDeArquivo: G, ufDoLocal: D };
});
