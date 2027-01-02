/*RA:97170beec1c4ebc52daf4dc4566fd039:1cff4c60a0c4aef465491c57500450a0*/
(function (a) {
"use strict";
var b = 9.80665;
var c = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function d(ga) { return ga == null ? "" : String(ga).trim(); }
function e(ga, ha) { var ia = Number(ga); return isFinite(ia) ? ia : (ha == null ? 0 : ha); }
function f(ga) { return Array.isArray(ga) ? ga : []; }
function g(ga) { return Math.round((e(ga) + 1e-9) * 100) / 100; }
function h(ga) { return Math.round(e(ga) * 10000) / 10000; }
function i(ga) { return d(ga).normalize ? d(ga).normalize("NFD").replace(/[̀-ͯ]/g, "") : d(ga); }
function j(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require(ha); } catch (ia) {} }
return null;
}
function k(ga) {
var ha = a.Util;
if (ha && typeof ha.unidadeChave === "function") return ha.unidadeChave(ga);
var ia = i(ga).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
if (ia === "und" || ia === "unid" || ia === "uni" || ia === "unidade") return "un";
if (ia === "hora" || ia === "hr") return "h";
return ia;
}
function l(ga, ha) { return !!d(ga) && k(ga) === k(ha); }
function m(ga) {
var ha = d(ga).toUpperCase().replace(c, "").replace(/\s+/g, " ").trim();
if (!ha) return "Mão de obra";
return ha.charAt(0) + ha.slice(1).toLowerCase();
}
function n(ga) { return i(ga).toUpperCase().replace(/\s+/g, " ").trim(); }
function o(ga) {
return ga && (ga.tipoInsumo === "mao_obra" || c.test(d(ga.descricao).toUpperCase()) || (ga.tipo === "INSUMO" && ga.categoria === "MO"));
}
function p(ga, ha, ia, ja, ka, la, ma, na) {
f(ga && ga.insumos).forEach(function (oa) {
var pa = e(oa.coeficiente, 0);
if (!(pa > 0)) return;
if (o(oa)) {
var qa = m(oa.descricao), ra = n(qa);
if (k(oa.unidade) !== "h") {
var sa = "mão de obra em " + d(oa.unidade) + " não vira horas: " + qa + (ma ? " (dentro de " + ma + ")" : "");
if (ka.indexOf(sa) < 0) ka.push(sa);
return;
}
var ta = ja[ra] || (ja[ra] = { funcao: qa, h: 0, direta: 0, via: {} });
ta.h += pa * ha;
if (ma) ta.via[ma] = 1; else ta.direta += pa * ha;
return;
}
if (oa.tipo !== "COMPOSICAO") return;
var ua = d(oa.codigo);
if (la[ua] || na > 8) return;
var va = ia && typeof ia.obter === "function" ? ia.obter(ua) : null;
if (!va) {
var wa = "subcomposição " + ua + " não está na base analítica: a mão de obra dela não foi contada";
if (ka.indexOf(wa) < 0) ka.push(wa);
return;
}
la[ua] = 1;
p(va, ha * pa, ia, ja, ka, la, ma || ua, na + 1);
delete la[ua];
});
}
function q(ga, ha) {
var ia = (ga && ga.equipe) || {}, ja = null;
Object.keys(ia).forEach(function (ka) { if (n(ka) === ha) ja = e(ia[ka], 0); });
return ja > 0 ? ja : 1;
}
function r(ga) { var ha = e(ga && ga.horasDia, 8); return ha > 0 && ha <= 24 ? ha : 8; }
function s(ga, ha) {
var ia = r(ha), ja = [], ka = null, la = 0, ma = 0;
Object.keys(ga).forEach(function (na) {
var oa = ga[na], pa = q(ha, na), qa = oa.h / (pa * ia);
ma += oa.h;
ja.push({ funcao: oa.funcao, chave: na, h: g(oa.h), direta: g(oa.direta), via: Object.keys(oa.via || {}), pessoas: pa, dias: g(qa) });
if (qa > la + 1e-12) { la = qa; ka = oa.funcao; }
});
ja.sort(function (na, oa) { return oa.h - na.h || na.funcao.localeCompare(oa.funcao); });
return { horas: ja, horasTotal: g(ma), duracaoDias: g(la), funcaoCritica: ka, horasDia: ia };
}
function t(ga, ha, ia) {
ga = ga || {};
var ja = d(ga.codigo), ka = e(ga.quantidade, 0), la = d(ga.unidade);
var ma = { codigo: ja, descricao: d(ga.descricao), unidade: "", unidadeQto: la, quantidade: h(ka), status: "ok",
custo: null, unitario: null, horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [],
servico: ga.id || null, rotulo: d(ga.rotulo) };
if (!ja) { ma.status = "sem-codigo"; ma.avisos.push("sem código de composição: não entra no orçamento"); return ma; }
if (/^FORA-ESCOPO$/i.test(ja)) {
ma.codigo = "FORA-ESCOPO"; ma.status = "fora-escopo"; ma.unidade = la || "UN"; ma.custo = null; ma.unitario = null;
ma.motivo = d(ga.rotulo) || "fora do escopo da obra";
ma.descricao = "Fora do escopo da obra — " + ma.motivo;
ma.avisos.push("fora do escopo da obra: " + ma.motivo);
return ma;
}
if (!ha || typeof ha.obter !== "function") { ma.status = "sem-base"; ma.avisos.push("a base analítica não está carregada"); return ma; }
var na = ha.obter(ja);
if (!na) { ma.status = "pendente"; ma.avisos.push("o código " + ja + " não existe na base analítica carregada — pendente (nunca se inventa composição)"); return ma; }
ma.descricao = d(na.descricao) || ma.descricao;
ma.unidade = d(na.unidade);
ma.grupo = d(na.grupo);
if (!l(na.unidade, la)) {
ma.status = "unidade";
ma.avisos.push("a composição " + ja + " é em " + d(na.unidade) + " e a quantidade do modelo é em " + (la || "(sem unidade)") + " — não converto: escolha outra composição ou outra medida");
return ma;
}
if (na._semPrecoUF && ga.semPrecoPendente) {
ma.status = "pendente"; ma.semPrecoUF = true;
ma.avisos.push("a composição " + ja + " não tem preço publicado pela CAIXA nesta UF (o analítico só traz a mão de obra; o material sai com preço zero) — pendente: cote o fornecimento");
return ma;
}
if (!(ka > 0)) ma.avisos.push("quantidade zero: confira as medidas da peça");
var oa = e(na.custoMO), pa = e(na.custoMAT), qa = e(na.custoEQ), ra = e(na.custoUnitario, oa + pa + qa);
ma.unitario = { mo: oa, mat: pa, eq: qa, total: ra };
ma.custo = { mo: oa * ka, mat: pa * ka, eq: qa * ka, total: ra * ka };
if (na._precoAviso) ma.avisos.push(na._precoAviso);
var sa = {};
p(na, ka, ha, sa, ma.avisos, (function () { var ua = {}; ua[ja] = 1; return ua; })(), "", 0);
var ta = s(sa, ia);
ma.horas = ta.horas; ma.horasTotal = ta.horasTotal; ma.duracaoDias = ta.duracaoDias; ma.funcaoCritica = ta.funcaoCritica;
return ma;
}
function u(ga) {
if (!ga) return 0;
if (ga.forma === "caixa") return e(ga.dx) * e(ga.dy) * e(ga.dz);
if (ga.forma === "cilindro") return Math.PI * e(ga.raio) * e(ga.raio) * e(ga.altura);
var ha = f(ga.contorno), ia = 0;
for (var ja = 0; ja < ha.length; ja++) { var ka = ha[ja], la = ha[(ja + 1) % ha.length]; ia += e(ka[0]) * e(la[1]) - e(la[0]) * e(ka[1]); }
return Math.abs(ia) / 2 * e(ga.altura);
}
function v(ga) {
var ha = j("BimPeso", "./bimpeso.js");
if (!ha || !ha.casarMaterial) return null;
return ha.casarMaterial(ga);
}
function w(ga) {
var ha = [], ia = {}, ja = 0, ka = 0;
f(ga).forEach(function (ma) {
var na = u(ma); if (!(na > 0)) return;
ka++;
var oa = d(ma.material) || "(sem material)", pa = d(ma.material) ? v(ma.material) : null;
if (!pa) { if (ha.indexOf(oa) < 0) ha.push(oa); return; }
var qa = ia[pa.id] || (ia[pa.id] = { material: oa, entrada: pa.id, kNm3: pa.kNm3, ref: pa.ref, volume: 0, kN: 0 });
qa.volume += na; qa.kN += na * pa.kNm3; ja += na * pa.kNm3;
});
if (!ka) return { ok: false, motivo: "a peça não tem volume", kg: null, kN: null, porMaterial: [] };
var la = Object.keys(ia).map(function (ma) { var na = ia[ma]; return { material: na.material, entrada: na.entrada, kNm3: na.kNm3, ref: na.ref, volume: h(na.volume), kg: g(na.kN * 1000 / b) }; });
if (ha.length) return { ok: false, motivo: "material sem peso específico na NBR 6120: " + ha.join(", ") + " (informe o material com a espécie/tipo)", kg: null, kN: null, porMaterial: la };
return { ok: true, kg: g(ja * 1000 / b), kN: h(ja), porMaterial: la, motivo: "" };
}
function x(ga, ha, ia) {
var ja = e(ga, 0);
if (!(ja > 0)) return { ok: false, motivo: "sem volume", kg: null };
if (ia && !/^(alvenaria|concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ia)) return { ok: false, motivo: "o serviço principal não é de volume (" + ia + "): o peso da peça não sai dele", kg: null };
if (!ia && !/^(ALVENARIA|CONCRETAGEM|CONCRETO)/i.test(d(ha))) return { ok: false, motivo: "o serviço principal não é de alvenaria nem de concreto: o peso da peça não sai dele", kg: null };
var ka = ia ? /^(concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ia) : /^CONCRETAGEM/i.test(d(ha));
var la = v(ka ? "Concreto armado" : ha);
if (!la) return { ok: false, motivo: "a descrição do serviço não casa com material da NBR 6120", kg: null };
var ma = ja * la.kNm3;
return { ok: true, kg: g(ma * 1000 / b), kN: h(ma), porMaterial: [{ material: la.nome, entrada: la.id, kNm3: la.kNm3, ref: la.ref, volume: h(ja), kg: g(ma * 1000 / b) }], motivo: "" };
}
function y(ga, ha) {
var ia = { mo: 0, mat: 0, eq: 0, total: 0 }, ja = {}, ka = 0, la = 0, ma = [];
f(ga).forEach(function (oa) {
if (oa.status !== "ok") { ma.push(oa); return; }
la++;
ia.mo += oa.custo.mo; ia.mat += oa.custo.mat; ia.eq += oa.custo.eq; ia.total += oa.custo.total;
ka += e(oa.duracaoDias);
f(oa.horas).forEach(function (pa) {
var qa = ja[pa.chave] || (ja[pa.chave] = { funcao: pa.funcao, h: 0, direta: 0, via: {} });
qa.h += e(pa.h); qa.direta += e(pa.direta); f(pa.via).forEach(function (ra) { qa.via[ra] = 1; });
});
});
var na = s(ja, ha);
return { custo: { mo: g(ia.mo), mat: g(ia.mat), eq: g(ia.eq), total: g(ia.total) }, horas: na.horas, horasTotal: na.horasTotal,
prazoParaleloDias: na.duracaoDias, funcaoCritica: na.funcaoCritica, prazoSequencialDias: g(ka), horasDia: na.horasDia,
linhasOk: la, problemas: ma.length };
}
function z(ga, ha, ia) {
var ja = ga.moDe, ka = h(e(ga.quantidade, 0));
var la = t({ id: ga.id, codigo: ja.codigo, unidade: ja.unidade || "UN", quantidade: ka, descricao: ja.descricao, rotulo: ga.rotulo }, ha, ia);
if (la.status !== "ok" || !la.unitario) return { codigo: "", descricao: "Mão de obra de instalação — " + d(ga.rotulo), unidade: "", unidadeQto: ga.unidade, quantidade: ka, status: "pendente", horas: [], servico: ga.id,
avisos: [(ja.unidade ? "instalação: a mão de obra da composição " + ja.codigo + " não saiu da base carregada (" + (la.status || "?") + ")" : "instalação: a composição análoga " + ja.codigo + " (" + d(ja.observacao) + ") não está na base carregada") + " — só o material entra; confira a mão de obra"] };
var ma = e(la.unitario.mo, 0);
return { codigo: "MO-ANAL:" + ja.codigo, descricao: "Mão de obra de instalação pela composição SINAPI " + ja.codigo + (ja.unidade ? "" : " (peça análoga)") + " — " + d(la.descricao), unidade: ja.unidade || "UN", unidadeQto: ga.unidade, quantidade: ka, status: "ok",
horas: la.horas, horasTotal: la.horasTotal, duracaoDias: la.duracaoDias, funcaoCritica: la.funcaoCritica, servico: ga.id, unitario: { mo: ma, mat: 0, eq: 0, total: ma }, custo: { mo: ma * ka, mat: 0, eq: 0, total: ma * ka },
codigoOrigem: "mo-analoga", moAnaloga: ja, avisos: ["instalação de " + d(ga.rotulo) + ": só a mão de obra da composição " + ja.codigo + " (" + d(ja.observacao) + "); o material está na linha da peça"] };
}
function A(ga, ha) {
var ia = ga.moDe, ja = [];
if (!ia || !f(ia.insumos).length || !ha || typeof ha.obter !== "function") return ja;
var ka = ha.obter(ia.codigo); if (!ka) return ja;
f(ia.insumos).forEach(function (la) { f(ka.insumos).forEach(function (ma) {
if (String(ma.codigo) !== String(la)) return;
var na = h(e(ga.quantidade, 0) * e(ma.coeficiente, 1)), oa = e(ma.custoUnitario, 0);
ja.push({ codigo: "INS-ANAL:" + la, descricao: "Material de fixação pela composição SINAPI " + ia.codigo + " — " + d(ma.descricao), unidade: d(ma.unidade) || "UN", unidadeQto: ga.unidade, quantidade: na, status: "ok", horas: [], horasTotal: 0, duracaoDias: 0, servico: ga.id,
unitario: { mo: 0, mat: oa, eq: 0, total: oa }, custo: { mo: 0, mat: oa * na, eq: 0, total: oa * na }, codigoOrigem: "insumo-analogo", avisos: ["fixação de " + d(ga.rotulo) + ": insumo " + la + " da composição " + ia.codigo + " (" + d(ia.observacao) + ")"] });
}); });
return ja;
}
function B(ga, ha, ia) { return [C(z(ga, ha, ia))].concat(A(ga, ha).map(C)); }
function C(ga) {
if (ga.custo) ga.custo = { mo: g(ga.custo.mo), mat: g(ga.custo.mat), eq: g(ga.custo.eq), total: g(ga.custo.total) };
return ga;
}
function D(ga) {
var ha = /\(([^)]*)\)/.exec(ga || ""), ia = ha ? ha[1] : "";
if (/sob consulta/i.test(ia)) return "fabricante " + ia + ", sem preço público; valor = o maior preço de varejo lido da categoria";
return "peça sem preço público; valor = o maior preço lido na categoria" + (ia ? " (" + ia + ")" : "");
}
function E(ga, ha, ia, ja, ka) {
var la = j("HidPrecoMercado", "./hidprecomercado.js"), ma = h(e(ia.quantidade, 1)), na = d(ga.tipo && ga.tipo.nome), oa = e(ha.Ref_acab_qtd, 0);
var pa = [{ id: d(ha.Ref_mercado), n: 1, acab: false }];
if (d(ha.Ref_acab) && oa > 0) pa.push({ id: d(ha.Ref_acab), n: oa, acab: true });
var qa = pa.map(function (ta) { return la && la.ref ? la.ref(ta.id) : null; });
if (qa.some(function (ta) { return !ta; })) {
var ra = { codigo: "", descricao: d(ia.descricao) + " — " + na, unidade: "", unidadeQto: ia.unidade, quantidade: ma, status: "pendente", horas: [], servico: "principal",
avisos: [la ? "a referência de mercado desta peça não está na tabela: cotar" : "a referência de mercado desta peça não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"] };
if (!la) ra.faltaMercado = true;
return [ra];
}
var sa = pa.map(function (ta, ua) {
var va = qa[ua], wa = h(ma * ta.n), xa = ta.acab && ta.n > 1;
var ya = va.estimativa ? "ESTIMATIVA: " + d(va.nota) : d(va.texto) + (va.nFontes === 1 ? " — 1 fonte, conferir" : "");
var za = !ta.acab ? "Misturador de embutir, bruto " + d(ha.Codigo) + " (" + na + ") — " + ya
: (xa ? "Acabamento para registro " + d(va.fabricante) + " " + d(va.modelo) + " " + d(va.codigoFabricante) + ", " + ta.n + " por misturador de embutir — acabamento de referência — troque pela linha escolhida — " + ya
: "Acabamento do misturador de embutir " + d(ha.Codigo) + " (" + d(va.fabricante) + " " + d(va.modelo) + " " + d(va.codigoFabricante) + ") — " + ya);
var Aa = g(e(va.valor) * wa), Ba = {}; Object.keys(va).forEach(function (Da) { Ba[Da] = va[Da]; }); Ba.texto = ya;
var Ca = { codigo: "REF-MERC:" + va.id, descricao: za, unidade: (d(va.unidade) || "UN").toUpperCase(), unidadeQto: ia.unidade, quantidade: wa, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(e(va.valor)), custo: { mo: 0, mat: Aa, eq: 0, total: Aa }, codigoOrigem: "mercado", referenciaMercado: Ba, rotulo: ta.acab ? "Acabamento do misturador" : "Fornecimento do misturador",
avisos: ["sem composição SINAPI: " + ya + " — " + d(va.criterio)] };
if (xa) Ca.provisorio = { motivo: "acabamento de referência — troque pela linha escolhida" };
else if (va.estimativa) Ca.provisorio = { motivo: ya };
else if (e(va.nFontes, 0) === 1) Ca.provisorio = { motivo: "1 fonte — conferir" };
return Ca;
});
if (d(ha.Mo_composicao)) sa.push(C(z({ id: "principal", rotulo: "Instalação do misturador de embutir", unidade: ia.unidade, quantidade: ma,
moDe: { codigo: d(ha.Mo_composicao), unidade: "UN", descricao: "misturador monocomando de chuveiro", observacao: "a composição do misturador de chuveiro, a mais próxima: só a mão de obra" } }, ja, ka)));
return sa;
}
function F(ga, ha, ia, ja, ka) {
if (!ga || !ga.quantitativo) return { linhas: [], resumo: y([], ia), peso: { ok: false, motivo: "família não avaliada", kg: null } };
var la = ga.quantitativo, ma = [];
var na = j("BimParam", "./bimparam.js"), oa = ka && na && na.quantidade ? na.quantidade(ka, "quantidade") : null;
if (oa) {
var pa = ka.porId && ka.porId.RA_FAM_UNIDADE ? ka.porId.RA_FAM_UNIDADE.valor : la.unidade, qa = {};
Object.keys(la).forEach(function (Ua) { qa[Ua] = la[Ua]; });
qa.quantidade = oa.valorOrc != null ? oa.valorOrc : oa.valor; qa.unidade = pa; qa.param = oa.def.id; la = qa;
}
var ra = {}, sa = [];
f(ja).forEach(function (Ua) {
var Va = /^servico:(.+)$/.exec(d(Ua.medida));
if (Va) ra[Va[1].toLowerCase()] = Ua; else sa.push(Ua);
});
if (la.ambientacao === true && !f(ja).length) return { linhas: [], resumo: y([], ia), peso: { ok: false, motivo: "ambientação: fora do orçamento", kg: null } };
function ta(Ua) { return f(Ua).length > 0 && f(ja).some(function (Va) { return f(Ua).indexOf(d(Va.codigo)) >= 0 && e(Va.fator, 1) > 0 && ua(Va.codigo); }); }
function ua(Ua) { return t({ id: "eq", codigo: d(Ua), unidade: la.unidade, quantidade: 1 }, ha, ia).status === "ok"; }
var va = ta(la.equivale);
ma.push(t({ id: "principal", codigo: va ? "" : la.codigo, unidade: la.unidade, quantidade: la.quantidade, descricao: la.descricao, rotulo: "Quantitativo da família" }, ha, ia));
ma[0].codigoOrigem = la.codigoOrigem || "";
if (la.param) ma[0].param = la.param;
var wa = ga.valores || {}, xa = e(wa.Preco_unitario, 0);
if (ma[0].status === "sem-codigo" && xa > 0 && d(wa.Fonte_preco) && d(wa.Peca_catalogo) && k(la.unidade) === "un") {
var ya = d(wa.Peca_catalogo), za = h(e(la.quantidade, 1)), Aa = g(xa * za);
var Ba = d(wa.Fonte_preco).replace(/\s*-?\s*DUVIDAS[-A-Z_]*/gi, "").trim();
var Ca = Ba + (d(wa.Data_preco) && Ba.indexOf(d(wa.Data_preco)) < 0 ? " (" + d(wa.Data_preco) + ")" : "");
var Da = wa.Preco_provisorio === true || /^\s*provis/i.test(d(wa.Fonte_preco));
var Ea = Da ? (d(wa.Motivo_preco) || D(d(wa.Fonte_preco))) : "";
var Fa = { id: "MOB:" + ya, valor: xa, unidade: "un", texto: Ca, data: d(wa.Data_preco), criterio: "preço público da peça (fornecimento, sem montagem e sem frete)", url: d(wa.Url_ficha) };
if (Da) { Fa.provisorio = true; Fa.motivo = Ea; }
ma[0] = { codigo: "REF-MERC:" + Fa.id, descricao: d(la.descricao) + " — " + d(ga.tipo && ga.tipo.nome) + (Da ? " — PREÇO PROVISÓRIO, cotar com o fornecedor (" + Ea + (d(wa.Data_preco) ? "; " + d(wa.Data_preco) : "") + ")" : " — preço: " + Ca),
unidade: "UN", unidadeQto: la.unidade, quantidade: za, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(xa), custo: { mo: 0, mat: Aa, eq: 0, total: Aa }, codigoOrigem: "mercado", referenciaMercado: Fa, rotulo: "Fornecimento da peça",
avisos: [(Da ? "PREÇO PROVISÓRIO — cotar com o fornecedor (" + Ea + "): " : "peça de varejo sem composição: ") + Ca] };
if (Da) ma[0].provisorio = { motivo: Ea };
if (/^INC-EXT-/.test(ya)) B({ id: "montagem", quantidade: za, unidade: "un", rotulo: "Montagem do extintor (suporte e fixação na parede)", moDe: { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar e 2 buchas com parafuso para o suporte", insumos: ["4350"] } }, ha, ia).forEach(function (Ua) { ma.push(Ua); });
else if (/^INC-PLACA-/.test(ya)) {
var Ga = g(e(wa.Ref_fixacao_valor, 0)), Ha = d(wa.Ref_fixacao_fonte);
if (Ga > 0 && Ha) {
var Ia = g(Math.max(0, Ga - xa)) * za, Ja = g(Ia);
var Ka = { codigo: "REF-MERC:" + d(wa.Ref_fixacao_cod), descricao: "Fixação da placa — referência " + Ha + " (R$ " + String(Ga).replace(".", ",") + " por unidade, inclusive fixação)" + (Ja > 0 ? ": diferencial sobre o preço da peça" : ": já coberta pelo preço da peça (R$ " + String(xa).replace(".", ",") + " ≥ referência)"),
unidade: "UN", unidadeQto: "un", quantidade: za, status: "ok", horas: [], horasTotal: 0, servico: "montagem", rotulo: "Fixação da placa", unitario: g(Ja / (za || 1)), custo: { mo: 0, mat: Ja, eq: 0, total: Ja },
codigoOrigem: "mercado", provisorio: { motivo: "fixação pela referência SETOP-MG (sem composição SINAPI de fixação de placa de emergência)" }, avisos: ["PROVISÓRIO: " + Ha + " — a SINAPI 06/2026 não tem composição de fixação de placa de emergência"] };
ma.push(Ka);
} else ma.push({ codigo: "", descricao: "Fixação da placa de sinalização de emergência (" + d(ga.tipo && ga.tipo.nome) + ")", unidade: "", unidadeQto: "un", quantidade: za, status: "pendente", horas: [], servico: "montagem", rotulo: "Fixação da placa", avisos: ["sem referência de fixação no catálogo deste tipo de placa: cotar"] });
}
}
f(ga.servicos).forEach(function (Ua) {
var Va = ra[String(Ua.id).toLowerCase()], Wa = Va ? d(Va.codigo) : d(Ua.codigo);
if (Va) delete ra[String(Ua.id).toLowerCase()];
if (!Wa) {
if (Ua.falta && Ua.quantidade > 0 && !va) ma.push({ codigo: "", descricao: Ua.descricao, unidade: "", unidadeQto: Ua.unidade, quantidade: Ua.quantidade, status: "pendente", horas: [], servico: Ua.id, rotulo: Ua.descricao, avisos: [Ua.falta] });
return;
}
if (!Va && (va || ta(Ua.equivale))) return;
if (Ua.alternativa === true && !Va && !(Ua.quantidade > 0)) return;
var Xa = t({ id: Ua.id, codigo: Wa, unidade: Ua.unidade, quantidade: Ua.quantidade * (Va ? e(Va.fator, 1) : 1), descricao: Ua.descricao, rotulo: Ua.descricao }, ha, ia);
Xa.codigoOrigem = Va ? "instancia" : Ua.codigoOrigem; Xa.medida = "servico:" + Ua.id; ma.push(Xa);
});
Object.keys(ra).forEach(function (Ua) {
var Va = t({ id: "inst-" + Ua, codigo: ra[Ua].codigo, unidade: "", quantidade: 0 }, null, ia);
Va.status = "unidade"; Va.avisos = ["a família não tem mais o serviço \"" + Ua + "\""]; ma.push(Va);
});
sa.forEach(function (Ua, Va) {
if (Ua.medida === "un") {
var Wa = t({ id: "inst" + Va, codigo: Ua.codigo, unidade: "un", quantidade: e(Ua.fator, 1), rotulo: Ua.rotulo || "Peça (contagem)" }, ha, ia);
Wa.codigoOrigem = "instancia"; Wa.medida = "un"; Wa.fator = e(Ua.fator, 1); ma.push(Wa); return;
}
if (Ua.medida !== "quantidade") {
var Xa = t({ id: "inst" + Va, codigo: Ua.codigo, unidade: "", quantidade: 0 }, null, ia);
Xa.status = "unidade"; Xa.avisos = ["família colocada só aceita a medida \"quantidade da família\" ou um serviço dela"]; ma.push(Xa); return;
}
var Ya = t({ id: "inst" + Va, codigo: Ua.codigo, unidade: la.unidade, quantidade: la.quantidade * e(Ua.fator, 1), rotulo: Ua.rotulo || "Camada da peça" }, ha, ia);
Ya.codigoOrigem = "instancia"; Ya.medida = "quantidade"; Ya.fator = e(Ua.fator, 1); if (la.param) Ya.param = la.param; ma.push(Ya);
});
if (la.porServicos && ma[0] && ma[0].status === "sem-codigo" && ma.slice(1).some(function (Ua) { return Ua.status === "ok"; })) ma.shift();
else if (ma[0] && ma[0].status === "sem-codigo" && ma[0].servico === "principal" && f(ja).length &&
ma.slice(1).some(function (Ua) { return Ua.status === "ok" && Ua.codigoOrigem === "instancia"; })) ma.shift();
if (ma[0] && ma[0].status === "sem-codigo" && ma[0].servico === "principal" && d(wa.Ref_mercado) && k(la.unidade) === "un")
ma = E(ga, wa, la, ha, ia).concat(ma.slice(1));
var La = ma.slice(1).some(function (Ua) { return Ua.status === "fora-escopo"; });
var Ma = j("FamiliaCusto", "./familiacusto.js"), Na = Ma && !va && ma[0] && ma[0].status === "sem-codigo" && ma[0].servico === "principal" && !la.ambientacao && !La ? Ma.linha(ga.famId, ga.tipo && ga.tipo.id) : null, Oa = "";
if (Na && Na.tipo === "incluso") { Oa = Na.motivo; ma.shift(); }
else if (Na) {
var Pa = la.param, Qa = t({ id: "principal", codigo: Na.codigo, unidade: la.unidade, quantidade: la.quantidade, descricao: la.descricao, rotulo: "Custo do tipo da família" }, ha, ia);
Qa.codigoOrigem = "familia-custo"; if (Pa) Qa.param = Pa;
var Ra = Na.tipo === "propria" && Qa.status === "ok" ? ha.obter(Na.codigo) : null;
if (Ra && Ra.provisorio) Qa.provisorio = { motivo: Ra.provisorio };
if (Ra && Ra.observacao) Qa.avisos.push(Ra.observacao);
ma[0] = Qa;
}
var Sa = Ma && !va && !La && ma[0] && ma[0].status === "ok" && (wa.Ferragem || wa.Olho_magico) ? j("FerragemPorta", "./ferragemporta.js") : null;
if (Sa && Sa.itens) Ma.daFerragem(Sa.itens(ga.famId, wa)).forEach(function (Ua) {
var Va = t({ id: "ferragem", codigo: Ua.codigo, unidade: "un", quantidade: Ua.quantidade * (la.unidade && k(la.unidade) === "un" ? e(la.quantidade) || 1 : 1), descricao: "", rotulo: "Ferragem escolhida na porta" }, ha, ia), Wa = Va.status === "ok" ? ha.obter(Ua.codigo) : null;
Va.codigoOrigem = "familia-custo"; if (Wa && Wa.provisorio) Va.provisorio = { motivo: Wa.provisorio }; if (Wa && Wa.observacao) Va.avisos.push(Wa.observacao);
ma.push(Va);
});
ma.forEach(C);
var Ta = { linhas: ma, resumo: y(ma, ia), peso: w(ga.solidos) };
if (va) Ta.pecaDaInstancia = true;
if (Oa) Ta.incluso = Oa;
return Ta;
}
function G(ga, ha, ia, ja) {
var ka = j("Marmoraria", "./marmoraria.js"), la = j("MarmPrecos", "./marmprecos.js");
if (!ka || !la || !ia || !ia.tabela || !ka.ehMarmoraria(ga.famId) || !ha || !ha.valores) return null;
var ma; try { ma = ka.montar(ha.valores, { ambiente: /cozinha/.test(ga.famId) ? "cozinha" : "banheiro" }); } catch (sa) { return null; }
var na = la.orcar([{ rotulo: String(ga.id), id: ga.id, def: ma }], ia.tabela, { km: ia.km }), oa = na.bancadas[0], pa = [];
f(oa && oa.itens).forEach(function (sa) {
var ta = sa.quantidadeCobrada != null ? sa.quantidadeCobrada : sa.quantidade, ua = sa.unidade, va = !sa.pendente && sa.total != null;
pa.push({ codigo: "MARM:" + sa.chave, descricao: "Marmoraria — " + sa.descricao + (sa.obs ? " (" + sa.obs + ")" : ""), unidade: ua, unidadeQto: ua, quantidade: h(ta),
status: va ? "ok" : "pendente", custo: va ? { mo: 0, mat: g(sa.total), eq: 0, total: g(sa.total) } : null, unitario: va ? { mo: 0, mat: sa.unitario, eq: 0, total: sa.unitario } : null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: va ? f(na.avisos).filter(function (wa) { return /^pedra:/.test(sa.chave); }) : ["preencha o preço na Tabela de preços da marmoraria"], servico: sa.chave, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
});
var qa = { perdaModo: 1, perdaPct: 1, instalacaoModo: 1, instalacaoValor: 1 };
function ra(sa, ta, ua) {
pa.push({ codigo: sa, descricao: "Marmoraria — " + ta, unidade: "un", unidadeQto: "un", quantidade: 0, status: "pendente", custo: null, unitario: null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [ua], servico: sa, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
}
f(na.pendencias).forEach(function (sa) { if (sa.chave === "_param" && qa[sa.campo]) ra("MARM:_param:" + sa.campo, sa.texto, sa.texto); });
f(na.naoIncluso).forEach(function (sa) { if (sa !== "Frete") ra("MARM:fora:" + sa, sa + " — não fornecido pela marmoraria (tabela)", "orçar à parte: a tabela da marmoraria marca \"não fornecemos\""); });
return { linhas: pa, resumo: y(pa, ja), peso: w(ha.solidos), rotulo: "bancada " + ga.id };
}
var H = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", cobertura: "cobertura", rampa: "rampa", forro: "forro", ambiente: "ambiente" };
var I = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
var J = { topossolido: "topos", subregiao: "subregioes", plataforma: "plataformas", divisa: "divisas", componente_terreno: "componentes" };
Object.keys(I).forEach(function (ga) { H[ga] = I[ga]; });
H.telhado = "telhado"; H.borda = "borda"; H.fundacao = "fundacao";
var K = { cobertura: 1, guarda: 1, forro: 1, ambiente: 1, topossolido: 1, subregiao: 1, plataforma: 1, divisa: 1, componente_terreno: 1, telhado: 1, borda: 1 };
var L = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "un", "kgPorM3", "areaFora", "areaDentro", "massa", "corte", "aterro", "areaEspelho", "comprimentoCorrimao",
"espigao", "rincao", "beiral", "empena", "acoKg", "contraventoKg", "calcoKg", "contrarrufoM", "escavacao", "reaterro", "lastro", "lastroArea", "aco", "estacas", "volumeEstacas", "acoEstacas"];
function M(ga) { if (!ga || ga.tipo === "volume") return null; return ga.planos ? "cobertura" : (H[ga.tipo] || null); }
function N(ga, ha, ia) {
var ja = j("BimParam", "./bimparam.js"), ka = ia || M(ga);
if (!ja || !ja.resolver || !ka || !ga) return null;
var la = ga;
if (ga.id == null) { la = {}; Object.keys(ga).forEach(function (qa) { la[qa] = ga[qa]; }); la.id = "peca"; }
if (J[ka]) {
var ma = { caixas: [], coberturas: [], familias: [], terreno: { topos: [], subregioes: [], plataformas: [], divisas: [], componentes: [] } };
ma.terreno[J[ka]].push(la);
return ja.resolver(ma, {}).porId[String(la.id)] || null;
}
var na = ka === "cobertura" ? { caixas: [], coberturas: [la], familias: [] } : (ka === "forro" ? { caixas: [], coberturas: [], familias: [], forros: [la] }
: (ka === "ambiente" ? { caixas: [], coberturas: [], familias: [], ambientes: [la] } : { caixas: [la], coberturas: [], familias: [] }));
var oa = { telhado: "telhados", borda: "bordas", fundacao: "fundacoes" };
if (oa[ka]) { na = { caixas: [], coberturas: [], familias: [] }; na[oa[ka]] = [la]; }
var pa = {}; pa[String(la.id)] = e(ha, 0);
return ja.resolver(na, { areaVaos: pa }).porId[String(la.id)] || null;
}
function O(ga, ha) {
var ia = j("BimParam", "./bimparam.js"), ja = H[ga];
if (!ia || !ia.medidasOrc || !ja) return null;
var ka = {}; ia.medidasOrc(ja, !!(ha && ha.conjunto)).forEach(function (la) { ka[la] = 1; });
ka.un = 1; if (ka.volume && !K[ja]) ka.kgPorM3 = 1;
return L.filter(function (la) { return ka[la]; });
}
function P(ga, ha) {
var ia = j("BimParam", "./bimparam.js"), ja = {};
ia.medidasOrc(ha, true).forEach(function (ka) { var la = ia.quantidade(ga, ka); if (la) ja[ka] = { valor: la.valorOrc != null ? la.valorOrc : la.valor, exato: la.valor, def: la.def }; });
ja.un = { valor: 1, def: null };
return ja;
}
function Q(ga, ha, ia, ja, ka) {
var la = j("BimEdit", "./bimedit.js"), ma = [];
var na = (la && la.MEDIDAS_ORC) || {}, oa = M(ga);
var pa = oa ? (ka || N(ga, ha)) : null, qa = null, ra = {};
if (pa) { qa = P(pa, oa); Object.keys(qa).forEach(function (wa) { ra[wa] = qa[wa].valor; }); }
else if (oa) {
var sa = t({ id: "s0", codigo: "", unidade: "", quantidade: 0 }, null, ja);
sa.status = "sem-base"; sa.avisos = ["o registro de parâmetros (js/bimparam.js) não carregou: sem ele o orçamento da peça não sai (a quantidade é do registro)"];
return { linhas: f(ga && ga.servicos).length ? [sa] : [], resumo: y([], ja), peso: { ok: false, motivo: "registro de parâmetros não carregado", kg: null }, medidas: ra };
} else ra = la && la.medidasDe ? la.medidasDe(ga, ha) : {};
f(la && la.limparServicos ? la.limparServicos(ga && ga.servicos) : ga && ga.servicos).forEach(function (wa, xa) {
var ya = wa.medida, za = e(wa.fator, 1), Aa = ya === "kgPorM3" ? "volume" : ya, Ba;
var Ca = qa && qa[Aa] ? qa[Aa].def : null;
var Da = ya === "kgPorM3" ? na.kgPorM3 : (Ca ? Ca.un : na[ya]);
if (!na[ya] || ra[Aa] == null) {
var Ea = t({ id: "s" + xa, codigo: wa.codigo, unidade: "", quantidade: 0 }, null, ja);
Ea.status = "unidade"; Ea.avisos = ["a medida \"" + ya + "\" não existe para " + (ga && ga.tipo ? ga.tipo : "este elemento")]; Ea.medida = ya; ma.push(Ea); return;
}
Ba = e(ra[Aa]) * za;
var Fa = t({ id: "s" + xa, codigo: wa.codigo, unidade: Da, quantidade: Ba, rotulo: wa.rotulo || "" }, ia, ja);
Fa.medida = ya; Fa.fator = za; Fa.codigoOrigem = "elemento";
if (Ca) { Fa.param = Ca.id; Fa.paramNome = Ca.nome; } else if (pa && ya === "un") Fa.param = "CONTAGEM";
ma.push(C(Fa));
});
var ta = ja && typeof ja.classeDe === "function" ? ja.classeDe : null;
var ua = ma[0], va;
if (ua && ua.status === "ok") va = x(ra.volume, ua.descricao, ta ? ta(ua.codigo) : null);
else va = { ok: false, motivo: ma.length ? "o serviço principal não está orçado" : "sem serviço (dê um código à peça)", kg: null };
return { linhas: ma, resumo: y(ma, ja), peso: va, medidas: ra };
}
var R = { area: "Área", comprimento: "Perímetro", volume: "Volume" };
function S(ga, ha, ia, ja, ka) {
var la = j("BimEdit", "./bimedit.js"), ma = j("BimAcabamento", "./bimacabamento.js"), na = j("BimParam", "./bimparam.js"), oa = [];
var pa = (la && la.MEDIDAS_AMBIENTE) || { areaPiso: "m2", rodape: "m", areaParede: "m2", areaTeto: "m2" };
var qa = (la && la.MEDIDAS_AMBIENTE_REG) || { area: "m2", comprimento: "m", volume: "m3" };
var ra = la && la.limparServicosAmbiente ? la.limparServicosAmbiente(ga && ga.servicos) : [];
var sa = !!(ha && ha.estado === "delimitado") || (!ha && ga && ga.calc && ga.calc.estado === "delimitado"), ta = d(ga && ga.nome) || "Ambiente";
var ua = null;
if (ra.some(function (va) { return qa[va.medida] && !pa[va.medida]; })) ua = ka || (ga ? N(ga, 0, "ambiente") : null);
ra.forEach(function (va, wa) {
var xa = !!qa[va.medida] && !pa[va.medida], ya = xa && ua && na && na.quantidade ? na.quantidade(ua, va.medida) : null;
var za = xa ? (ya ? ya.def.un : qa[va.medida]) : pa[va.medida], Aa = e(va.fator, 1), Ba = !xa && ma ? ma.itemDoServico(va) : null;
var Ca = (va.rotulo || (Ba && Ba.rotulo) || (xa ? R[va.medida] + " do ambiente" : va.medida)) + " — " + ta, Da;
var Ea = !!(ha && ha.partesPiso) && va.medida === "areaPiso" && !(Ba && Ba.id === "contrapiso");
var Fa = !sa ? null : (xa ? (ya ? (ya.valorOrc != null ? ya.valorOrc : ya.valor) : null) : (ha ? ha[Ea ? "areaPisoBase" : va.medida] : null));
if (Fa == null) {
var Ga = !sa ? ((ha && ha.avisos && ha.avisos[0]) || "ambiente sem região fechada: sem quantidade — pendente")
: (xa && !na ? "o registro de parâmetros (js/bimparam.js) não carregou: sem ele a medida do ambiente não sai"
: va.medida === "pecasPiso" || va.medida === "pecasParede" ? "sem paginação " + (va.medida === "pecasPiso" ? "de piso" : "de revestimento") + " aplicada neste ambiente: pagine em Acabamentos › Piso e revestimento — pendente"
: "a medida \"" + va.medida + "\" não existe para este ambiente — pendente");
Da = { codigo: va.codigo, descricao: Ca, unidade: "", unidadeQto: za, quantidade: 0, status: "pendente", horas: [], servico: "a" + wa, rotulo: Ca, avisos: [Ga] };
} else {
Da = C(t({ id: "a" + wa, codigo: va.codigo, unidade: za, quantidade: e(Fa) * Aa, rotulo: Ca }, ia, ja));
if (ya) { Da.param = ya.def.id; Da.paramNome = ya.def.nome; }
if (Ea && !(e(Fa) > 0)) Da.avisos.push("as partes delimitadas cobrem o piso inteiro (" + ta + "): nada sobrou para este acabamento");
}
if (ha && ha.partesPiso && ha.partesPiso.length && va.medida === "pecasPiso") Da.avisos.push("a paginação conta o piso inteiro, sem descontar as partes delimitadas (" + ta + "): confira as peças");
Da.medida = va.medida; Da.fator = Aa; Da.codigoOrigem = "ambiente"; if (va.acab) Da.acab = va.acab;
var Ha = ha && ha.paginacao, Ia = va.medida === "areaPiso" || va.medida === "pecasPiso", Ja = va.medida === "areaParede" || va.medida === "pecasParede";
if (Ha && (Ba ? Ba.id !== "contrapiso" : true) && (Ia || Ja)) {
if (Ia && Ha.piso) Da.paginacao = { pecas: Ha.piso.pecas, perdaPct: Ha.piso.perdaPct, reservaPct: Ha.piso.reservaPct, cortadas: Ha.piso.cortadas, peca: Ha.piso.peca, m2Compra: Ha.piso.m2Compra, estado: Ha.piso.estado };
if (Ja && Ha.paredes.length) Da.paginacao = { pecas: Ha.pecasParede, faces: Ha.paredes.length, peca: Ha.paredes.map(function (Ka) { return Ka.peca; }).filter(function (Ka, La, Ma) { return Ma.indexOf(Ka) === La; }).join(", "), estado: Ha.paredes.every(function (Ka) { return Ka.estado === "ok"; }) ? "ok" : "desatualizada" };
(Ia ? [Ha.piso && Ha.piso.estado !== "ok" ? "paginação do piso " + (Ha.piso.estado === "desatualizada" ? "desatualizada — repaginar" : "sem contorno") + " (" + ta + "): " + Ha.piso.motivo : null]
: Ha.paredes.filter(function (Ka) { return Ka.estado !== "ok"; }).map(function (Ka) { return "paginação da parede " + Ka.chave + " " + (Ka.estado === "desatualizada" ? "desatualizada — repaginar" : "sem face") + " (" + ta + "): " + Ka.motivo; }))
.forEach(function (Ka) { if (Ka && Da.avisos.indexOf(Ka) < 0) Da.avisos.push(Ka); });
}
oa.push(Da);
});
f(ha && ha.partesPiso).forEach(function (va) {
var wa = "Piso (parte: " + va.material + ") — " + ta, xa = C(t({ id: va.id, codigo: va.codigo, unidade: "m2", quantidade: e(va.area), rotulo: wa, descricao: wa }, ia, ja));
xa.servico = "parte:" + va.id; xa.medida = "areaPiso"; xa.fator = 1; xa.codigoOrigem = "ambiente"; xa.acab = "piso"; xa.parte = va.id;
oa.push(xa);
});
f(ma && ma.ACABS).forEach(function (va) {
var wa = d(ga && ga[va.campo]); if (!wa) return;
if (ra.some(function (xa) { return xa.acab === va.id || (!xa.acab && xa.medida === va.medida); })) return;
oa.push({ codigo: "", descricao: va.nome + " \"" + wa + "\" sem composição", unidade: "", unidadeQto: pa[va.medida], quantidade: 0, status: "sem-codigo", horas: [], servico: "acab:" + va.id,
avisos: ["escolha a composição em Propriedades do ambiente › Acabamentos e clique Aplicar por ambiente"] });
});
return { linhas: oa, resumo: y(oa, ja), peso: false, quantidades: ha || null };
}
function T(ga) {
var ha = {}, ia = [];
function ja(la, ma) {
var na = ma.status === "ok" ? ma.codigo + "|" + k(ma.unidade) : "~" + ma.status + "|" + ma.codigo + "|" + ma.descricao + "|" + k(ma.unidadeQto);
if (ma.bloco) na = ma.bloco + "#" + na;
var oa = /ESTIMATIVA/.test(d(ma.rotulo)) ? d(ma.rotulo).replace(/^.*?ESTIMATIVA/, "ESTIMATIVA") : "";
if (oa) na = "est#" + na;
var pa = ha[na];
if (!pa) {
pa = ha[na] = { chave: na, codigo: ma.codigo, descricao: ma.descricao, unidade: ma.unidade || ma.unidadeQto, status: ma.status, quantidade: 0, bloco: ma.bloco || null,
custo: { mo: 0, mat: 0, eq: 0, total: 0 }, unitario: ma.unitario, horasAcc: {}, elementos: [], avisos: [] };
ia.push(na);
}
if (ma.provisorio) pa.provisorio = ma.provisorio;
if (ma.semPrecoBase) pa.semPrecoBase = true;
if (oa) pa.estimativa = oa;
pa.quantidade += e(ma.quantidade);
if (pa.elementos.indexOf(la) < 0) pa.elementos.push(la);
ma.avisos.forEach(function (qa) { if (pa.avisos.indexOf(qa) < 0) pa.avisos.push(qa); });
if (ma.status === "ok") {
pa.custo.mo += ma.custo.mo; pa.custo.mat += ma.custo.mat; pa.custo.eq += ma.custo.eq; pa.custo.total += ma.custo.total;
ma.horas.forEach(function (qa) { var ra = pa.horasAcc[qa.chave] || (pa.horasAcc[qa.chave] = { funcao: qa.funcao, h: 0, direta: 0, via: {} }); ra.h += qa.h; ra.direta += qa.direta; qa.via.forEach(function (sa) { ra.via[sa] = 1; }); });
}
}
function ka() {
var la = ia.map(function (ma) {
var na = ha[ma], oa = s(na.horasAcc, ga);
return { codigo: na.codigo, descricao: na.descricao, unidade: na.unidade, status: na.status, quantidade: h(na.quantidade),
custo: na.status === "ok" ? { mo: g(na.custo.mo), mat: g(na.custo.mat), eq: g(na.custo.eq), total: g(na.custo.total) } : null,
unitario: na.unitario, horas: oa.horas, horasTotal: oa.horasTotal, duracaoDias: oa.duracaoDias, funcaoCritica: oa.funcaoCritica,
elementos: na.elementos, avisos: na.avisos, bloco: na.bloco || undefined, provisorio: na.provisorio || undefined, estimativa: na.estimativa || undefined,
semPrecoBase: na.semPrecoBase || undefined };
});
la.forEach(function (ma) { if (!ma.semPrecoBase) delete ma.semPrecoBase; });
la.forEach(function (ma) { if (!ma.provisorio) delete ma.provisorio; if (!ma.estimativa) delete ma.estimativa; });
la.forEach(function (ma) { if (!ma.bloco) delete ma.bloco; });
return la;
}
return { soma: ja, fechar: ka };
}
var U = [["infra", "Terreno e infraestrutura", "Infraestrutura"], ["fundacao", "Fundação", "Estrutura"], ["estrutura", "Estrutura", "Estrutura"], ["paredes", "Paredes", "Arquitetura"], ["cobertura", "Cobertura", "Arquitetura"],
["esquadrias", "Esquadrias e guarda-corpos", "Arquitetura"], ["acabamento", "Revestimentos, pisos, forros, impermeabilização e pintura", "Arquitetura"],
["hid_af", "Hidrossanitário: água fria", "Hidrossanitário"], ["hid_aq", "Hidrossanitário: água quente", "Hidrossanitário"], ["hid_es", "Hidrossanitário: esgoto e ventilação", "Hidrossanitário"], ["hid_ap", "Hidrossanitário: águas pluviais", "Hidrossanitário"],
["hid_loucas", "Hidrossanitário: louças, metais e equipamentos", "Hidrossanitário"], ["gas", "Gás combustível", "Gás"], ["incendio", "Proteção contra incêndio", "Incêndio"],
["ele_infra", "Elétrica: eletrodutos e caixas", "Elétrica"], ["ele_pontos", "Elétrica: pontos, quadros e luminárias", "Elétrica"], ["ele_fiacao", "Elétrica: cabos e proteção", "Elétrica"], ["clima", "Climatização", "Climatização"],
["industrial", "Fluidos industriais", "Industrial"], ["piscina", "Piscina", "Piscina"], ["mobiliario", "Mobiliário e equipamentos", "Mobiliário"], ["outros", "Outros serviços", "Outros"], ["demolicao", "Demolição (reforma)", "Demolição"]];
var V = { agua_fria: "hid_af", agua_quente: "hid_aq", esgoto: "hid_es", ventilacao: "hid_es", pluvial: "hid_ap", gas: "gas", incendio: "incendio", industrial: "industrial", piscina: "piscina", ar: "clima", frigorigeno: "clima", dreno: "clima", bandeja: "ele_infra" };
var W = { parede: "paredes", laje: "estrutura", pilar: "estrutura", viga: "estrutura", escada: "estrutura", rampa: "estrutura", guarda: "esquadrias", forro: "acabamento", fundacao: "fundacao", telhado: "cobertura", borda: "cobertura", cobertura: "cobertura", platibanda: "cobertura" };
function X(ga) { return ga && ga.cob ? "cobertura" : W[ga && ga.tipo] || "outros"; }
function Y(ga) {
if (ga.pecaOrc === "cabo") return "ele_fiacao"; var ha = V[ga.sistema]; if (ha) return ha;
if (ga.sistema === "eletrica") return !ga.pecaOrc || /^(caixa|passante|rasgo|condulete|conexao)/.test(ga.pecaOrc) ? "ele_infra" : "ele_pontos";
return "outros";
}
function Z(ga, ha) {
var ia = d(ga), ja = d(ha);
if (/^(porta|janela|guarda_corpo)$/.test(ja)) return "esquadrias"; if (/piscina|dry-pump/.test(ia)) return "piscina"; if (/^ra-telhado/.test(ia)) return "cobertura"; if (/^(ra-caixa-dagua|ra-bomb|acs-)/.test(ia)) return "hid_loucas"; if (/^ele-eq-/.test(ia)) return "mobiliario"; if (/^(ra-)?gas-/.test(ia)) return "gas"; if (/^(ra-)?inc-/.test(ia)) return "incendio"; if (/^(ra-)?clim-/.test(ia)) return "clima";
if (/^ele-/.test(ia) || /^(luminaria|dispositivo_eletrico|equipamento_eletrico)$/.test(ja)) return "ele_pontos"; if (/^hid-/.test(ia) || /^(loucas|aparelho|acessorio_tubo|conexao_tubo)$/.test(ja)) return "hid_loucas";
if (/^(pilar|viga|laje|escada)$/.test(ja)) return "estrutura"; if (ja === "alvenaria") return "paredes"; if (ja === "piso") return "acabamento"; if (W[ja]) return W[ja]; if (/^(mobiliario|planejado|cozinha|banho|lazer|equipamento)$/.test(ja)) return "mobiliario"; return "outros";
}
var _ = [["infra", /^(PLANTIO|EXECUCAO DE (PASSEIO|PAVIMENTO|ESCORAS)|ASSENTAMENTO DE GUIA|ESCAVACAO|REATERRO|ATERRO)/], ["cobertura", /^(TELHAMENTO|TRAMA DE|RUFO|CALHA|CUMEEIRA|SUBCOBERTURA|FABRICACAO E INSTALACAO DE (TESOURA|ESTRUTURA PONTALETADA))/],
["esquadrias", /^(JANELA|PORTA|KIT DE PORTA|GUARDA-CORPO|CORRIMAO|PORTAO|GRADIL)/], ["paredes", /^(ALVENARIA|PAREDE )/],
["acabamento", /^(REVESTIMENTO|ACABAMENTO|FORRO|PISO|CONTRAPISO|CHAPISCO|EMBOCO|MASSA UNICA|REBOCO|PINTURA|APLICACAO (MANUAL|MECANICA) DE (FUNDO|PINTURA|MASSA)|FUNDO SELADOR|TEXTURA|IMPERMEABILIZACAO|PROTECAO MECANICA|RODAPE|SOLEIRA|PEITORIL|CHAPIM)/],
["estrutura", /^(CONCRETAGEM|ARMACAO|MONTAGEM E DESMONTAGEM DE FORMA|FABRICACAO DE FORMA|LASTRO|(VIGA|PILAR|LAJE|ESCADA) |ESTRUTURA METALICA|CHAPAS DE ACO PARA LIGACOES|PARAFUSO ESTRUTURAL|JOGO DE 4 PORCAS|CHUMBADOR DE ACO|GALVANIZACAO A FOGO)/]];
function $(ga) {
var ha = d(ga).toUpperCase(); if (ha.normalize) ha = ha.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
for (var ia = 0; ia < _.length; ia++) if (_[ia][1].test(ha)) return _[ia][0]; return "outros";
}
function aa(ga, ha) {
var ia = {}; f(ga && ga.elementos).forEach(function (ja) { f(ja.linhas).forEach(function (ka) { var la = ka.bloco === "demolicao" ? "demolicao" : ja.etapa || "outros"; if (la === "outros") la = $(ka.descricao); (ia[la] = ia[la] || T(ha)).soma(ja.id, ka); }); });
return U.filter(function (ja) { return ia[ja[0]]; }).map(function (ja) {
var ka = ia[ja[0]].fechar(), la = { mo: 0, mat: 0, eq: 0, total: 0 }; ka.forEach(function (ma) { if (ma.status === "ok") Object.keys(la).forEach(function (na) { la[na] = g(la[na] + ma.custo[na]); }); });
return { id: ja[0], nome: ja[1], disciplina: ja[2], porComposicao: ka, custo: la };
});
}
function ba(ga, ha, ia, ja) { var ka = ca(ga, ha, ia, ja); while (ka.passo()) { } return ka.saida; }
function ca(ga, ha, ia, ja) {
var ka = [], la = null, ma = 40;
function na(Za) { ka.push(Za); }
function oa(Za, _a, $a) {
var ab = [];
for (var bb = 0; bb < Za.length; bb += ma) ab.push((function (cb) { return function () { if (_a) Ha = _a; for (var db = cb; db < Math.min(cb + ma, Za.length); db++) $a(Za[db], db); }; })(bb));
ka = ab.concat(ka);
}
function pa() { var Za = ka.shift(); if (Za) Za(); return ka.length > 0; }
var qa = j("BimEdit", "./bimedit.js");
var ra = j("BimOpcoes", "./bimopcoes.js"), sa = j("BimFases", "./bimfases.js");
if (ra && ra.filtrar && ga && ga.opcoes) ga = ra.filtrar(ga, ja && ja.escolhaOpcoes);
var ta = sa && sa.paraOrcamento ? sa.paraOrcamento(ga, ja) : null, ua = ga;
if (ta) ga = ta.estado;
var va = ua;
if (ta && ta.fora && ta.fora.length && Array.isArray(ua.familias)) {
var wa = {};
ta.fora.forEach(function (Za) { wa[String(Za.id)] = true; });
va = {};
Object.keys(ua).forEach(function (Za) { va[Za] = ua[Za]; });
va.familias = ua.familias.filter(function (Za) { return !Za || Za.id == null || !wa[String(Za.id)]; });
}
var xa = {};
na(function () { if (qa && qa.vaosDasParedes) xa = qa.vaosDasParedes(va, ha); });
var ya = j("BimParam", "./bimparam.js"), za = null;
na(function () { if (ya && ya.resolver) za = ya.resolver(va, { avaliarFam: typeof ha === "function" ? ha : null, categoriaFam: ja && ja.categoriaFam, niveis: ja && ja.niveis }); });
function Aa(Za) { return za && za.porId ? za.porId[String(Za)] || null : null; }
var Ba = [], Ca = [], Da = T(ja), Ea = 0, Fa = 0, Ga = 0, Ha = "outros";
function Ia(Za, _a, $a) {
if ($a && $a.linhas && $a.linhas.some(function (cb) { return cb.status === "fora-escopo"; })) {
var ab = $a.linhas.filter(function (cb) { return cb.status !== "sem-codigo"; }), bb = ab.some(function (cb) { return cb.status === "ok"; });
$a = { linhas: ab, resumo: bb ? y(ab, ja) : null, peso: bb ? $a.peso : false };
}
Ba.push({ id: Za, etapa: Ha, rotulo: _a, linhas: $a.linhas, resumo: $a.resumo, peso: $a.peso });
if ($a.peso && $a.peso.ok) { Ea += $a.peso.kg; Fa++; } else if ($a.peso !== false) Ga++;
$a.linhas.forEach(function (cb) {
Ca.push(cb); Da.soma(Za, cb);
});
}
var Ja = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", forro: "Forro", rampa: "Rampa", telhado: "Telhado", borda: "Borda do telhado", fundacao: "Fundação" };
function Ka(Za, _a) {
var $a = (Ja[_a] || "Cobertura") + " sem composição";
return { linhas: [{ codigo: "", descricao: $a, unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["dê uma composição à peça em Propriedades › Orçamento"], horas: [], servico: "principal" }],
resumo: null, peso: _a === "forro" ? false : { ok: false, kg: null, motivo: "sem serviço (dê um código à peça)" } };
}
var La = {}; f(ga && ga.telhados).forEach(function (Za) { if (Za && Za.id != null && f(Za.servicos).length) La[String(Za.id)] = 1; });
na(function () { oa(f(ga && ga.caixas), null, function (Za) {
if (!f(Za.servicos).length && Za.cob && Za.cob.telhado != null && La[String(Za.cob.telhado)]) return;
Ha = X(Za);
if (!f(Za.servicos).length) { Ia(Za.id, (Za.tipo || "elemento") + " " + Za.id, Ka(Za, Za.tipo)); return; }
Ia(Za.id, (Za.tipo || "elemento") + " " + Za.id, Q(Za, xa[Za.id] ? xa[Za.id].areaVaos : 0, ia, ja, Aa(Za.id)));
}); });
var Ma = j("BimPintar", "./bimpintar.js");
var Na = {};
function Oa(Za) {
if (Na.hasOwnProperty(Za)) return Na[Za];
var _a = j("SinapiMapa", "./sinapimapa.js"), $a = null;
if (_a && _a.porClasse && _a.porClasse[Za] && ia && typeof ia.obter === "function") {
_a.porClasse[Za].forEach(function (ab) {
var bb = ia.obter(ab); if (!bb || !l(bb.unidade, "m2")) return;
var cb = e(bb.custoUnitario, e(bb.custoMO) + e(bb.custoMAT) + e(bb.custoEQ));
if (cb > 0 && (!$a || cb > $a.cu)) $a = { codigo: ab, cu: cb };
});
}
return (Na[Za] = $a);
}
na(function () { Ha = "acabamento"; if (Ma && Ma.servicosOrc) Ma.servicosOrc(ga, xa).forEach(function (Za) {
var _a, $a = !Za.codigo && Za.aOrcar ? Oa(Za.servicoTipo === "Pintura" ? "pintura_parede" : "revestimento_parede") : null;
if ($a) {
_a = C(t({ id: Za.id, codigo: $a.codigo, unidade: Za.unidade, quantidade: Za.quantidade, rotulo: Za.rotulo }, ia, ja)); _a.codigoOrigem = "pintura-referencia";
_a.provisorio = { motivo: "PROVISÓRIO — composição de referência " + $a.codigo + " (maior preço público da classe); cotar o material " + Za.material };
(_a.avisos = _a.avisos || []).push(_a.provisorio.motivo);
}
else if (Za.codigo) { _a = C(t({ id: Za.id, codigo: Za.codigo, unidade: Za.unidade, quantidade: Za.quantidade, rotulo: Za.rotulo }, ia, ja)); _a.codigoOrigem = "pintura"; }
else _a = { codigo: "", descricao: (Za.servicoTipo || "Pintura") + " \"" + Za.material + "\" sem composição", unidade: "", unidadeQto: Za.unidade, quantidade: h(Za.quantidade), status: "sem-codigo", horas: [], servico: Za.id,
avisos: [Za.aOrcar ? "a orçar: o sistema ainda não tem composição própria para este acabamento — informe o código na barra de opções do Pintar ou oriente pela regra do orçamento (maior preço público, marcado provisório)"
: "escolha a composição na barra de opções do Pintar (ou pinte de novo a face com o código)"] };
_a.medida = "pintura"; _a.face = Za.face; _a.regiao = Za.regiao; _a.material = Za.material;
if (Za.aOrcar) _a.aOrcar = true;
if (Za.servicoTipo) _a.servicoTipo = Za.servicoTipo;
if (Za.premissa) { _a.premissa = Za.premissa; (_a.avisos = _a.avisos || []).push("Premissa: " + Za.premissa); }
Ia(Za.id, Za.rotulo, { linhas: [_a], resumo: null, peso: false });
}); });
var Pa = j("BimGraute", "./bimgraute.js");
na(function () { Ha = "paredes"; if (Pa && Pa.servicosOrc) Pa.servicosOrc(ga, xa).forEach(function (Za) {
var _a;
if (Za.codigo) { _a = C(t({ id: Za.id, codigo: Za.codigo, unidade: Za.unidade, quantidade: Za.quantidade, descricao: Za.descricao, rotulo: Za.rotulo }, ia, ja)); _a.codigoOrigem = Za.origemCodigo === "projeto" ? "projeto" : "graute"; }
else _a = { codigo: "", descricao: Za.rotulo, unidade: "", unidadeQto: Za.unidade, quantidade: h(Za.quantidade), status: "pendente", avisos: [Za.motivo], horas: [], servico: Za.id };
_a.medida = Za.medida;
Ia(Za.id, Za.rotulo, { linhas: [_a], resumo: null, peso: false });
}); });
na(function () { Ha = "cobertura";
f(ga && ga.coberturas).forEach(function (Za) {
if (!f(Za.servicos).length) { Ia(Za.id, "cobertura " + Za.id, Ka(Za, "cobertura")); return; }
Ia(Za.id, "cobertura " + Za.id, Q(Za, 0, ia, ja, Aa(Za.id)));
}); });
na(function () { Ha = "acabamento";
f(ga && ga.forros).forEach(function (Za) {
if (!Za || Za.id == null) return;
var _a = "forro " + (d(Za.tipoForro && Za.tipoForro.rotulo) || "") + " " + Za.id;
if (!f(Za.servicos).length) { Ia(Za.id, _a, Ka(Za, "forro")); return; }
if (Za.ok === false) {
var $a = "forro sem contorno (" + (f(Za.avisos)[0] || "região não fechada") + "): sem quantidade — pendente";
Ia(Za.id, _a, { linhas: (qa && qa.limparServicos ? qa.limparServicos(Za.servicos) : []).map(function (bb, cb) {
return { codigo: bb.codigo, descricao: "Forro " + Za.id, unidade: "", unidadeQto: (qa.MEDIDAS_ORC || {})[bb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + cb, medida: bb.medida, avisos: [$a] };
}), resumo: null, peso: false });
return;
}
var ab = Q(Za, 0, ia, ja, Aa(Za.id)); ab.peso = false;
Ia(Za.id, _a, ab);
}); });
na(function () { Ha = "infra";
var Za = ga && ga.terreno;
function _a(pb, qb) { return (Math.round(pb * Math.pow(10, qb)) / Math.pow(10, qb)).toFixed(qb).replace(".", ","); }
function $a(pb) {
var qb = [], rb = function (Ab) { return f(pb.servicos).some(function (Bb) { return Bb && Bb.medida === Ab; }); };
function sb(Ab, Bb, Cb, Db, Eb, Fb) {
if (!(Db > 0) || rb(Ab)) return;
var Gb = { codigo: "", descricao: Bb, unidade: "", unidadeQto: Cb, quantidade: h(Db), status: "pendente", avisos: Eb, horas: [], servico: Ab, medida: Ab };
if (Fb) Gb.chave = Fb;
qb.push(Gb);
}
var tb = "escolha a composição em Propriedades da plataforma › Orçamento (candidatos da base SINAPI carregada) — sem composição, pendente";
if (pb.areaTalude != null) {
sb("areaTalude", "Terraplenagem: proteção do talude (área)", "m2", e(pb.areaTalude, 0), ["área de talude medida pela malha (m²); " + tb]);
sb("areaLimpeza", "Terraplenagem: limpeza do terreno (área dentro do pé do talude)", "m2", e(pb.areaLimpeza, 0), [tb]);
if (pb.vegetal && e(pb.vegetal.volume, 0) > 0) sb("vegetal", "Terraplenagem: camada vegetal removida (" + _a(e(pb.vegetal.espessura, 0), 2) + " m de espessura)", "m3", e(pb.vegetal.volume, 0), ["a base SINAPI não tem composição de camada vegetal em m³ (a de limpeza é em m²): sem candidato, pendente"]);
}
var ub = pb.transporte;
if (ub && ub.quantidade > 0 && ub.chave) {
var vb = ub.unidade === "m3" ? "transporteVol" : "transporteMomento", wb = _a(ub.dmt_m, 2);
var xb = ["DMT " + wb + " m pelos centros de massa (método declarado no memorial); faixa: " + ub.faixaRotulo + (ub.unidade === "m3" ? "" : "; quantidade = m³ × km (" + _a(ub.volume, 3) + " m³ × " + _a(ub.dmt_m / 1000, 4) + " km)"),
"chave estável: escav_carga_transp, dmt_m = " + wb + ", faixa = " + ub.faixa, tb,
"cuidado com a duplicidade: se a composição de escavação do corte já inclui carga e transporte até essa DMT, esta linha não se soma a ela"];
sb(vb, "Terraplenagem: transporte do corte aos aterros (DMT " + wb + " m)", ub.unidade, ub.quantidade, xb, ub.chave);
}
if (ub && ub.botaFora > 1e-6) {
var yb = ub.botaForaDmt_m;
sb("botaFora", "Terraplenagem: bota-fora (sobra de corte)", "m3", ub.botaFora, [yb == null ? "DMT até o bota-fora NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + _a(yb, 0) + " m — escolha a composição de transporte dessa faixa", tb]);
}
if (ub && ub.emprestimo > 1e-6) {
var zb = ub.emprestimoDmt_m;
sb("emprestimo", "Terraplenagem: empréstimo (aterro a complementar de jazida)", "m3", ub.emprestimo, [zb == null ? "DMT até a jazida NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + _a(zb, 0) + " m — escolha a composição de transporte dessa faixa", tb]);
}
return qb;
}
if (Za) {
f(Za.plataformas).forEach(function (pb) {
if (!pb || pb.id == null) return;
var qb = "plataforma " + (d(pb.nome) || pb.id);
if (!f(pb.servicos).length || pb.ok === false) {
var rb = [];
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (tb) {
var ub = e(pb[tb[0]], 0);
var vb = pb.ok === false ? "plataforma sem terreno medido embaixo (" + (f(pb.avisos)[0] || "sem topossólido") + "): sem quantidade — pendente"
: "escolha a composição de " + tb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente";
if (pb.ok !== false && !(ub > 0)) return;
rb.push({ codigo: "", descricao: tb[1], unidade: "", unidadeQto: "m3", quantidade: h(ub), status: "pendente", avisos: [vb], horas: [], servico: tb[0], medida: tb[0] });
});
if (pb.ok !== false) $a(pb).forEach(function (tb) { rb.push(tb); });
if (rb.length) Ia(pb.id, qb, { linhas: rb, resumo: null, peso: false });
return;
}
var sb = Q(pb, 0, ia, ja, Aa(pb.id)); sb.peso = false;
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (tb) {
var ub = e(pb[tb[0]], 0);
if (!(ub > 0) || f(pb.servicos).some(function (vb) { return vb && vb.medida === tb[0]; })) return;
sb.linhas.push({ codigo: "", descricao: tb[1], unidade: "", unidadeQto: "m3", quantidade: h(ub), status: "pendente", horas: [], servico: tb[0], medida: tb[0],
avisos: ["escolha a composição de " + tb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente"] });
});
$a(pb).forEach(function (tb) { sb.linhas.push(tb); });
Ia(pb.id, qb, sb);
});
[].concat(f(Za.topos), f(Za.subregioes), f(Za.divisas), f(Za.componentes)).forEach(function (pb) {
if (!pb || pb.id == null || !f(pb.servicos).length) return;
var qb = Q(pb, 0, ia, ja, Aa(pb.id)); qb.peso = false;
Ia(pb.id, (d(pb.nome) || pb.tipo) + " " + pb.id, qb);
});
}
var ab = j("InfViaOps", "./infviaops.js"), bb = (ga && ga.infVias) ? ga : (ua && ua.infVias ? ua : null);
if (ab && bb) {
var cb = [];
try {
var db = (typeof window !== "undefined" && window.Analitico) || null, eb = db && db.carregado && db._porCodigo ? Object.keys(db._porCodigo).map(function (pb) { return db._porCodigo[pb]; }) : null;
cb = ab.linhasOrcDe({ infVias: bb.infVias, terreno: ga.terreno || (ua && ua.terreno) }, eb);
} catch (pb) { cb = []; }
if (cb.length) Ia("infvias", "vias (corredores, interseções e famílias)", { linhas: cb.map(function (pb) { pb.horas = []; return pb; }), resumo: null, peso: false });
}
var fb = j("InfCerca", "./infcerca.js"), gb = (ga && ga.cercas) ? ga.cercas : (ua && ua.cercas ? ua.cercas : null);
if (fb && fb.linhasOrc && gb && gb.length) {
var hb = [];
try {
var ib = (typeof window !== "undefined" && window.Analitico) || null, jb = ib && ib.carregado && ib._porCodigo ? Object.keys(ib._porCodigo).map(function (pb) { return ib._porCodigo[pb]; }) : null;
hb = fb.linhasOrc(gb, jb);
} catch (pb) { hb = []; }
if (hb.length) Ia("infcercas", "cercas", { linhas: hb.map(function (pb) { pb.horas = []; return pb; }), resumo: null, peso: false });
}
var kb = j("InfBueiro", "./infbueiro.js"), lb = (ga && ga.bueiros) ? ga.bueiros : (ua && ua.bueiros ? ua.bueiros : null);
if (kb && kb.linhasOrc && lb && lb.length) {
var mb = [];
try {
var nb = (typeof window !== "undefined" && window.Analitico) || null, ob = nb && nb.carregado && nb._porCodigo ? Object.keys(nb._porCodigo).map(function (pb) { return nb._porCodigo[pb]; }) : null;
mb = kb.linhasOrc(lb, ob);
} catch (pb) { mb = []; }
if (mb.length) Ia("infbueiros", "bueiros", { linhas: mb.map(function (pb) { pb.horas = []; return pb; }), resumo: null, peso: false });
}
[["InfIlum", "./infilum.js", "infIlum", "infilum"], ["InfSinal", "./infsinal.js", "infSinal", "infsinal"]].forEach(function (pb) {
var qb = j(pb[0], pb[1]), rb = (ga && ga[pb[2]]) ? ga : (ua && ua[pb[2]] ? ua : null), sb = [];
if (!qb || !qb.linhasOrcDe || !rb) return;
try {
var tb = (typeof window !== "undefined" && window.Analitico) || null, ub = tb && tb.carregado && tb._porCodigo ? Object.keys(tb._porCodigo).map(function (vb) { return tb._porCodigo[vb]; }) : null;
sb = qb.linhasOrcDe(rb, ub);
} catch (vb) { sb = []; }
if (sb.length) Ia(pb[3], pb[3] === "infilum" ? "iluminação viária" : "sinalização viária", { linhas: sb.map(function (vb) { vb.horas = []; return vb; }), resumo: null, peso: false });
}); });
[["telhados", "telhado"], ["bordas", "borda"], ["fundacoes", "fundacao"]].forEach(function (Za) {
na(function () { oa(f(ga && ga[Za[0]]), W[Za[1]], function (_a) {
if (!_a || _a.id == null) return;
var $a = Ja[Za[1]].toLowerCase() + " " + _a.id;
if (!f(_a.servicos).length) {
var ab = Ka(_a, Za[1]); if (Za[1] !== "fundacao") ab.peso = false;
if (Za[1] === "borda" && _a.tipoBorda === "testeira" && _a.ok && e(_a.comprimento, 0) > 0 && f(ga && ga.telhados).some(function (db) { return db && String(db.id) === String(_a.telhado) && db.conjunto; })) {
ab.linhas[0].descricao = "Testeira do conjunto (" + String(Math.round(e(_a.alturaEf, 0) * 1000) / 10).replace(".", ",") + " cm de altura) sem composição";
ab.linhas[0].unidadeQto = "m"; ab.linhas[0].quantidade = e(_a.comprimento, 0); ab.linhas[0].medida = "comprimento";
ab.linhas[0].avisos = ["FORA do total: não há composição para a testeira (o 100327 é rufo de corte de 33 cm e a testeira tem a altura acima mais as dobras, desenvolvimento não conferido); a quantidade está aqui para o orçamentista compor"];
}
Ia(_a.id, $a, ab); return;
}
if (_a.ok === false) {
var bb = Ja[Za[1]].toLowerCase() + " sem geometria (" + (f(_a.avisos)[0] || "confira as Propriedades") + "): sem quantidade — pendente";
Ia(_a.id, $a, { linhas: (qa && qa.limparServicos ? qa.limparServicos(_a.servicos) : []).map(function (db, eb) {
return { codigo: db.codigo, descricao: Ja[Za[1]] + " " + _a.id, unidade: "", unidadeQto: (qa.MEDIDAS_ORC || {})[db.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + eb, medida: db.medida, avisos: [bb] };
}), resumo: null, peso: false });
return;
}
var cb = Q(_a, 0, ia, ja, Aa(_a.id)); if (Za[1] !== "fundacao") cb.peso = false;
if (Za[1] === "fundacao") cb.linhas.forEach(function (db) {
if ((db.medida === "aco" || db.medida === "acoEstacas") && db.status === "unidade") { db.status = "pendente"; db.avisos = ["informe a taxa de aço (kg/m³) " + (db.medida === "aco" ? "da fundação" : "das estacas") + " em Propriedades — sem ela o aço não tem quantidade"]; }
});
Ia(_a.id, $a, cb);
}); });
});
na(function () { oa(f(ga && ga.volumes), null, function (Za) {
var _a = "volume " + (Za.categoria || "") + " " + Za.id; Ha = W[Za.categoria] || "outros";
if (!f(Za.servicos).length) { var $a = Ka(Za, "volume"); $a.linhas[0].descricao = "Volume (" + (Za.categoria || "genérico") + ") sem composição"; Ia(Za.id, _a, $a); return; }
Ia(Za.id, _a, Q(Za, 0, ia, ja));
}); });
var Qa = j("BimInst", "./biminst.js");
na(function () { oa(f(ga && ga.familias), null, function (Za) {
var _a = typeof ha === "function" ? ha(Za.famId, Za.tipoId, Za.inst) : null;
if (_a && Qa && Qa.familiaMep && Qa.familiaMep(_a, Za)) return;
Ha = Z(Za.famId, (_a && _a.categoria) || (ja && (ja.categoriaFam || ja.categoriaFamFases) ? (ja.categoriaFam || ja.categoriaFamFases)(Za.famId) : ""));
if (!_a) {
Ia(Za.id, "família " + Za.famId, { linhas: [{ codigo: "", descricao: "família \"" + Za.famId + "\" não está na biblioteca deste aparelho", unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["família não carregada"], horas: [], servico: "principal" }], resumo: null, peso: { ok: false, kg: null, motivo: "família não carregada" } });
return;
}
var $a = ja && ja.marmoraria ? G(Za, _a, ja.marmoraria, ja) : null;
if ($a) { Ia(Za.id, $a.rotulo, $a); return; }
Ia(Za.id, (_a.quantitativo && _a.quantitativo.descricao) || Za.famId, F(_a, ia, ja, Za.servicos, Aa(Za.id)));
}); });
na(function () { Ha = "acabamento";
var Za = j("BimAcabamento", "./bimacabamento.js"), _a = f(ga && ga.ambientes);
if (Za && _a.length) {
var $a = Za.quantidades(va, { avaliarFam: typeof ha === "function" ? ha : null, vaos: xa, forroDe: ja && ja.forroDe, niveis: ja && ja.niveis });
_a.forEach(function (ab) {
if (!ab || ab.id == null) return;
var bb = S(ab, $a.porId[String(ab.id)], ia, ja, Aa(ab.id));
if (bb.linhas.length) Ia(ab.id, "ambiente " + (d(ab.nome) || "Ambiente") + (ab.calc && ab.calc.numeroAuto && !ab.numero ? " " + ab.calc.numeroAuto : (ab.numero ? " " + ab.numero : "")), bb);
});
} });
var Ra = j("BimInst", "./biminst.js");
var Sa = { tomada: 1, interruptor: 1, luminaria: 1, quadro: 1, placa: 1, fita_led: 1, driver_led: 1 }, Ta = null, Ua = {};
var Va = function (Za) {
var _a = j("FamiliaCusto", "./familiacusto.js"); if (!_a || !Sa[d(Za.pecaOrc)] || Za.referenciaMercado || Za.mercadoSemPrecoId) return null;
if (Za.codigo) { var $a = ia.obter(d(Za.codigo)); if (!$a || !$a._semPrecoUF) return null; }
if (!Ta) { Ta = {}; f(ga.familias).forEach(function (eb) { if (eb && eb.id != null) Ta[String(eb.id)] = eb; }); }
var ab = Ta[String(Za.id)], bb = ab && !f(Aa(ab.id)).some(function (eb) { return eb && d(eb.codigo) === "FORA-ESCOPO"; }) ? _a.linha(ab.famId, ab.tipoId) : null; if (!bb || bb.tipo === "incluso") return null;
var cb = t({ id: Za.id, codigo: bb.codigo, unidade: Za.unidade, quantidade: Za.quantidade, descricao: Za.descricao, rotulo: Za.rotulo }, ia, ja); if (cb.status !== "ok") return null;
cb.codigoOrigem = "familia-custo"; var db = bb.tipo === "propria" ? ia.obter(bb.codigo) : null;
if (db && db.provisorio) cb.provisorio = { motivo: db.provisorio };
if (db && db.observacao) cb.avisos.push(db.observacao);
if (Za.codigo) cb.avisos.push("a composição SINAPI " + Za.codigo + " é publicada sem o preço do material: no lugar dela entra a composição própria");
return C(cb);
};
na(function () { if (Ra && Ra.servicosOrc && ga && ga.instalacoes) oa(Ra.servicosOrc(ga, ha), null, function (Za) {
var _a; Ha = Y(Za);
if (Ua[String(Za.id)] && Sa[d(Za.pecaOrc)]) return;
var $a = null, ab = Va(Za);
if (ab) { Ua[String(Za.id)] = 1; Ia(Za.id, Za.rotulo, { linhas: [ab], resumo: null, peso: false }); return; }
if (Za.codigo) { _a = C(t({ id: Za.id, codigo: Za.codigo, unidade: Za.unidade, quantidade: Za.quantidade, descricao: Za.descricao, rotulo: Za.rotulo, semPrecoPendente: !!Za.mercadoSemPrecoId }, ia, ja)); _a.codigoOrigem = "mapa";
if (Za.moDe) { $a = [_a].concat(B(Za, ia, ja)); (_a.avisos = _a.avisos || []).push(Za.observacao); }
else if (Za.moFalta) (_a.avisos = _a.avisos || []).push(Za.moFalta);
else if (/usada como análoga|usada a de esgoto:subcoletor /.test(d(Za.observacao))) (_a.avisos = _a.avisos || []).push(Za.observacao);
if (_a.semPrecoUF && Za.mercadoSemPreco && e(Za.mercadoSemPreco.valor) > 0) {
var bb = Za.mercadoSemPreco, cb = h(Za.quantidade), db = g(e(bb.valor) * cb);
var eb = { codigo: "REF-MERC:" + bb.id, descricao: Za.rotulo + " — material: " + bb.texto, unidade: (bb.unidade || "UN").toUpperCase(), unidadeQto: Za.unidade, quantidade: cb, status: "ok", horas: [], servico: Za.id,
unitario: g(e(bb.valor)), custo: { mo: 0, mat: db, eq: 0, total: db }, codigoOrigem: "mercado", referenciaMercado: bb,
avisos: ["a composição SINAPI " + Za.codigo + " não tem preço publicado nesta UF: o material pela " + bb.texto + " — " + bb.criterio + "; a mão de obra pela própria " + Za.codigo + " (analítico)"] };
eb.provisorio = { motivo: bb.provisorio && bb.motivo ? bb.motivo : "referência de mercado da fita/driver — conferir com o fornecedor" };
if (!eb.provisorio && e(bb.nFontes, 0) === 1) eb.provisorio = { motivo: "1 fonte — conferir" };
$a = [eb, C(z({ id: Za.id, rotulo: Za.rotulo, unidade: Za.unidade, quantidade: Za.quantidade,
moDe: { codigo: Za.codigo, unidade: _a.unidade, descricao: _a.descricao, observacao: "a própria composição " + Za.codigo + ", sem preço de material nesta UF" } }, ia, ja))];
}
else if (_a.semPrecoUF) { _a.faltaMercado = true; _a.avisos.push("a referência de mercado do material (" + Za.mercadoSemPrecoId + ") não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"); } }
else if (Za.referenciaMercado && e(Za.referenciaMercado.valor) > 0) {
var fb = Za.referenciaMercado, gb = h(Za.quantidade), hb = g(e(fb.valor) * gb);
_a = { codigo: "REF-MERC:" + fb.id, descricao: Za.rotulo + " — " + fb.texto, unidade: (fb.unidade || "UN").toUpperCase(), unidadeQto: Za.unidade, quantidade: gb, status: "ok", horas: [], servico: Za.id,
unitario: g(e(fb.valor)), custo: { mo: 0, mat: hb, eq: 0, total: hb }, codigoOrigem: "mercado", referenciaMercado: fb,
avisos: ["sem composição SINAPI (" + Za.motivo + "): " + fb.texto + " — " + fb.criterio] };
if (fb.provisorio) _a.provisorio = { motivo: fb.motivo || "provisório — cotar com o fornecedor" };
if (!_a.provisorio && e(fb.nFontes, 0) === 1) _a.provisorio = { motivo: "1 fonte — conferir" };
if (Za.moDe) $a = [_a].concat(B(Za, ia, ja)); else if (Za.moFalta) _a.avisos.push(Za.moFalta);
}
else _a = { codigo: "", descricao: Za.rotulo, unidade: "", unidadeQto: Za.unidade, quantidade: h(Za.quantidade), status: "pendente", avisos: [Za.motivo], horas: [], servico: Za.id };
if (Za.semPrecoBase) _a.semPrecoBase = true;
Ia(Za.id, Za.rotulo, { linhas: $a || [_a], resumo: null, peso: false });
}); });
var Wa = j("EleCircuitos", "./elecircuitos.js");
var Xa = j("InstMontagem", "./instmontagem.js");
var Ya = [];
na(function () { if (ga && Wa && Wa.servicosOrc) { try { Ya = Wa.servicosOrc(ga, ha) || []; } catch (Za) { Ya = []; } } });
na(function () { if (ga && Xa) { try { Ya = Ya.concat(Xa.extrasEletrica(ga, ha)); } catch (Za) { } } });
na(function () {
oa(Ya, "ele_fiacao", function (Za) {
var _a;
if (Za.codigo) { _a = C(t({ id: Za.id, codigo: Za.codigo, unidade: Za.unidade, quantidade: Za.quantidade, rotulo: Za.rotulo }, ia, ja)); _a.codigoOrigem = "eletrica"; if (Za.observacao) (_a.avisos = _a.avisos || []).push(Za.observacao);
if (Za.provisorio || /provisório/.test(d(Za.observacao))) _a.provisorio = { motivo: Za.observacao || "provisório — cotar com o fornecedor" }; }
else _a = { codigo: "", descricao: Za.rotulo, unidade: "", unidadeQto: Za.unidade, quantidade: h(Za.quantidade), status: "pendente", avisos: [Za.motivo], horas: [], servico: Za.id };
Ia(Za.id, Za.rotulo, { linhas: [_a], resumo: null, peso: false });
});
});
na(function () { Ha = "ele_fiacao"; if (ta) {
var Za = ja && (ja.categoriaFamFases || ja.categoriaFam);
ta.demolir.forEach(function ($a) {
var ab = sa.servicoDemolicao($a, ta.mapa), bb = ab.rotulo || ("Demolição — " + $a.rotulo), cb, db = null;
if (ab.codigo && ab.medida !== "un") {
var eb = $a.origem === "familia" && ya && ya.resolver && Za ? ya.resolver({ caixas: [], coberturas: [], familias: [$a.el] }, { avaliarFam: typeof ha === "function" ? ha : null, categoriaFam: Za }).porId[String($a.id)] : Aa($a.id);
db = eb && ya && ya.quantidade ? ya.quantidade(eb, ab.medida) : null;
}
if (!ab.codigo) cb = { codigo: "", descricao: bb + " (" + $a.rotulo + ")", unidade: "", unidadeQto: (qa && qa.MEDIDAS_ORC || {})[ab.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao", avisos: [ab.motivo] };
else if (ab.medida !== "un" && !db) cb = { codigo: ab.codigo, descricao: bb + " (" + $a.rotulo + ")", unidade: "", unidadeQto: (qa && qa.MEDIDAS_ORC || {})[ab.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao",
avisos: ["a medida \"" + ab.medida + "\" não existe para " + $a.rotulo + " no registro de parâmetros — pendente"] };
else {
cb = C(t({ id: "demolicao", codigo: ab.codigo, unidade: db ? db.def.un : "un", quantidade: db ? (db.valorOrc != null ? db.valorOrc : db.valor) : 1, rotulo: bb }, ia, ja));
if (db) { cb.param = db.def.id; cb.paramNome = db.def.nome; }
}
cb.bloco = "demolicao"; cb.medida = ab.medida; cb.codigoOrigem = ab.fonte || "mapa"; cb.fase = ta.fase; cb.statusFase = $a.status;
Ia($a.id, bb + " — " + $a.rotulo, { linhas: [cb], resumo: y([cb], ja), peso: false });
});
var _a = ua && ua.fases && ua.fases.reforma ? j("BimConstruirDemolir", "./bimconstruirdemolir.js") : null;
if (_a) _a.servicosOrc(ua, { avaliarFam: typeof ha === "function" ? ha : null, vaos: xa, forroDe: ja && ja.forroDe, niveis: ja && ja.niveis }).forEach(function ($a) {
var ab;
if ($a.codigo) ab = C(t({ id: "demolicao", codigo: $a.codigo, unidade: $a.unidade, quantidade: $a.quantidade, rotulo: $a.rotulo }, ia, ja));
else ab = { codigo: "", descricao: $a.rotulo, unidade: "", unidadeQto: $a.unidade, quantidade: h($a.quantidade), status: "pendente", horas: [], servico: "demolicao", avisos: [$a.motivo] };
ab.bloco = "demolicao"; ab.medida = "area"; ab.codigoOrigem = "mapa"; ab.fase = ta.fase; ab.statusFase = "existente";
Ia($a.id, $a.rotulo, { linhas: [ab], resumo: y([ab], ja), peso: false });
});
} });
na(function () {
var Za = Da.fechar();
var _a = Za.filter(function (cb) { return cb.status === "ok"; });
var $a = y(_a.map(function (cb) { return { status: "ok", custo: cb.custo, duracaoDias: cb.duracaoDias, horas: cb.horas }; }), ja);
var ab = {
porComposicao: Za, elementos: Ba, resumo: $a,
peso: { kg: g(Ea), comPeso: Fa, semPeso: Ga },
pendencias: Za.filter(function (cb) { return cb.status !== "ok" && cb.status !== "fora-escopo"; }),
foraEscopo: Za.filter(function (cb) { return cb.status === "fora-escopo"; }),
pendenciasPreco: Za.filter(function (cb) { return cb.status === "ok" && cb.provisorio; })
};
if (ta) {
var bb = function (cb) { return g(_a.filter(function (db) { return (db.bloco || "construcao") === cb; }).reduce(function (db, eb) { return db + eb.custo.total; }, 0)); };
ab.fases = { fase: ta.fase, lista: ta.lista, n: ta.n, avisos: ta.avisos,
construcao: bb("construcao"), demolicao: bb("demolicao"),
demolidos: ta.demolir.map(function (cb) { return cb.id; }),
existentes: ta.existentes.map(function (cb) { return { id: cb.id, rotulo: cb.rotulo }; }),
fora: ta.fora.map(function (cb) { return { id: cb.id, rotulo: cb.rotulo, status: cb.status }; }) };
}
if (ua && ua.opcoesEscolha) ab.opcoes = ua.opcoesEscolha;
la = ab;
});
return { passo: pa, get saida() { return la; } };
}
function da(ga, ha, ia) {
var ja = {
obter: function (ka) {
var la = ga && ga.obter ? ga.obter(ka) : null;
if (!la && ia && ia.obter && /^PROP-/i.test(String(ka))) { var ma = ia.obter(ka); if (ma) { var na = {}; Object.keys(ma).forEach(function (Ca) { na[Ca] = ma[Ca]; }); na._precoFonte = "propria"; return na; } }
if (!la && /^PROP-/i.test(String(ka))) { var oa = j("FamiliaCusto", "./familiacusto.js"), pa = oa ? oa.compor(ka, ja) : null; if (pa) { pa._precoFonte = "propria"; return pa; } }
if (!la) {
var qa = ha && ha.obter ? ha.obter(ka) : null, ra = null;
if (qa && /insumo/i.test(String(qa.tipo || qa.tipoItem || "")) && e(qa.custoUnitario, 0) > 0) ra = { descricao: qa.descricao, unidade: qa.unidade, custoUnitario: e(qa.custoUnitario, 0), categoria: qa.categoria, origem: "sintético da UF" };
else if (ga && ga.insumo) { var sa = ga.insumo(ka); if (sa && e(sa.custoUnitario, 0) > 0) ra = { descricao: sa.descricao, unidade: sa.unidade, custoUnitario: e(sa.custoUnitario, 0), categoria: sa.categoria, origem: sa.origemPreco === "SP" ? "analítico (preço de SP atribuído pela CAIXA)" : "analítico" }; }
if (!ra) return null;
var ta = String(ra.categoria || "").toUpperCase(), ua = ra.custoUnitario, va = /M[ÃA]O/.test(ta) ? ua : 0, wa = /EQUIP/.test(ta) ? ua : 0;
return { codigo: String(ka), descricao: ra.descricao, unidade: ra.unidade, custoUnitario: ua, custoMO: va, custoMAT: va || wa ? 0 : ua, custoEQ: wa, insumos: [], tipoItem: "insumo",
_precoFonte: "insumo", _precoAviso: "insumo SINAPI " + ka + " (não é composição): só o fornecimento, pelo preço do insumo (" + ra.origem + ")" };
}
var xa = ha && ha.obter ? ha.obter(ka) : null, ya = xa ? e(xa.custoUnitario, NaN) : NaN;
if (!xa && ha && typeof ha.obterSemPreco === "function" && ha.obterSemPreco(ka)) {
var za = {}; Object.keys(la).forEach(function (Ca) { za[Ca] = la[Ca]; }); za._semPrecoUF = true; return za;
}
if (!xa || !isFinite(ya) || Math.abs(ya - e(la.custoUnitario)) < 0.005) return la;
var Aa = e(la.custoMO) + e(la.custoMAT) + e(la.custoEQ), Ba = {};
Object.keys(la).forEach(function (Ca) { Ba[Ca] = la[Ca]; });
Ba.custoUnitario = ya;
Ba.custoMO = Aa > 0 ? ya * e(la.custoMO) / Aa : 0; Ba.custoMAT = Aa > 0 ? ya * e(la.custoMAT) / Aa : ya; Ba.custoEQ = Aa > 0 ? ya * e(la.custoEQ) / Aa : 0;
Ba._precoFonte = "sintetica";
if (Math.abs(ya - e(la.custoUnitario)) > 0.005 * Math.max(Math.abs(ya), 0.01))
Ba._precoAviso = "preço da base do orçamento (" + g(ya) + ") difere do analítico (" + g(la.custoUnitario) + ") em mais de 0,5%: MO/MAT/EQ na proporção do analítico — confira a competência das duas bases";
return Ba;
}
};
return ja;
}
function ea(ga, ha) {
ha = ha || {};
if (ha.porDisciplina) {
var ia = { nome: ha.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: [], fora: [], foraEscopo: [], etapas: [], ordem: [] };
aa(ga, ha.opcoes).forEach(function (ma) {
if (ha.disciplinas && ha.disciplinas.indexOf(ma.disciplina) < 0) return;
var na = ea({ porComposicao: ma.porComposicao }, {}); na.itens.forEach(function (oa) { oa.etapa = ma.nome; });
na.fora.forEach(function (oa) { oa.etapa = ma.nome; });
if (na.itens.length || na.fora.length) ia.ordem.push({ id: ma.id, nome: ma.nome, disciplina: ma.disciplina });
if (na.itens.length) ia.etapas.push({ id: ma.id, nome: ma.nome, disciplina: ma.disciplina, custo: ma.custo, itens: na.itens.length });
ia.itens = ia.itens.concat(na.itens); ia.fora = ia.fora.concat(na.fora); ia.foraEscopo = ia.foraEscopo.concat(na.foraEscopo);
});
return ia;
}
var ja = [], ka = [], la = [];
f(ga && ga.porComposicao).forEach(function (ma) {
if (ma.status === "ok" && ma.quantidade > 0) {
var na = { codigo: ma.codigo, descricao: ma.descricao, unidade: ma.unidade, quantidade: h(ma.quantidade), elementos: ma.elementos.slice() };
if (ma.bloco === "demolicao") na.bloco = "demolicao";
if (/^REF-MERC:/.test(String(ma.codigo)) && ma.custo && ma.quantidade > 0) na.mercado = { custoUnitario: g(ma.custo.total / ma.quantidade), baseFonte: "MERCADO" };
if (/^MO-ANAL:/.test(String(ma.codigo)) && ma.custo && ma.quantidade > 0) na.mercado = { custoUnitario: g(ma.custo.total / ma.quantidade), custoMO: g(ma.custo.mo / ma.quantidade), baseFonte: "SINAPI-MO" };
if (/^PROP-/.test(String(ma.codigo)) && ma.provisorio) na.provisorio = { motivo: ma.provisorio.motivo };
if (na.mercado && ma.provisorio) na.mercado.provisorio = { motivo: ma.provisorio.motivo };
if (/^MARM:/.test(String(ma.codigo)) && ma.custo && ma.quantidade > 0) na.mercado = { custoUnitario: g(ma.custo.total / ma.quantidade), baseFonte: "MARMORARIA" };
if (ma.estimativa) { na.estimativa = { motivo: ma.estimativa }; na.descricao = d(na.descricao) + " — " + ma.estimativa; }
ja.push(na);
}
else if (ma.semPrecoBase && ma.status === "pendente" && ma.quantidade > 0) {
ja.push({ codigo: "", descricao: ma.descricao + " (sem composição SINAPI)", unidade: ma.unidade, quantidade: h(ma.quantidade), elementos: ma.elementos.slice(),
semPreco: { motivo: (ma.avisos || [])[0] || "sem composição SINAPI" } });
}
else if (ma.status === "fora-escopo") la.push({ codigo: ma.codigo, descricao: ma.descricao, status: ma.status, quantidade: ma.quantidade, motivo: (ma.avisos || [])[0] || "fora do escopo da obra", elementos: ma.elementos.slice() });
else ka.push({ codigo: ma.codigo, descricao: ma.descricao, status: ma.status, unidade: ma.unidade, quantidade: ma.quantidade, motivo: (ma.avisos || [])[0] || (ma.status === "ok" ? "quantidade zero" : ma.status), elementos: ma.elementos.slice() });
});
return { nome: ha.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: ja, fora: ka, foraEscopo: la };
}
var fa = {
VERSAO: 1,
unidadeChave: k, mesmaUnidade: l, funcaoDe: m, chaveFuncao: n,
orcar: t, linhaMoAnaloga: z, daFamilia: F, daMarmoraria: G, daElemento: Q, daAmbiente: S, doModelo: ba, doModeloPassos: ca, resumir: y,
medidasDaCategoria: O, pecaRegistro: N,
volumeSolido: u, pesoSolidos: w, pesoPorDescricao: x,
baseComPreco: da, paraOrcamento: ea, porDisciplina: aa, etapaFamilia: Z, etapaInst: Y, etapaServico: $
};
a.OrcModelo = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
