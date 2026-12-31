/*RA:87929ff727831f644ed1b792537b9a47:fe13ff77fac70dc195ce818a44fac9ba*/
(function (a) {
"use strict";
var b = 9.80665;
var c = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function d(fa) { return fa == null ? "" : String(fa).trim(); }
function e(fa, ga) { var ha = Number(fa); return isFinite(ha) ? ha : (ga == null ? 0 : ga); }
function f(fa) { return Array.isArray(fa) ? fa : []; }
function g(fa) { return Math.round((e(fa) + 1e-9) * 100) / 100; }
function h(fa) { return Math.round(e(fa) * 10000) / 10000; }
function i(fa) { return d(fa).normalize ? d(fa).normalize("NFD").replace(/[̀-ͯ]/g, "") : d(fa); }
function j(fa, ga) {
if (a[fa]) return a[fa];
if (typeof require === "function") { try { return require(ga); } catch (ha) {} }
return null;
}
function k(fa) {
var ga = a.Util;
if (ga && typeof ga.unidadeChave === "function") return ga.unidadeChave(fa);
var ha = i(fa).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
if (ha === "und" || ha === "unid" || ha === "uni" || ha === "unidade") return "un";
if (ha === "hora" || ha === "hr") return "h";
return ha;
}
function l(fa, ga) { return !!d(fa) && k(fa) === k(ga); }
function m(fa) {
var ga = d(fa).toUpperCase().replace(c, "").replace(/\s+/g, " ").trim();
if (!ga) return "Mão de obra";
return ga.charAt(0) + ga.slice(1).toLowerCase();
}
function n(fa) { return i(fa).toUpperCase().replace(/\s+/g, " ").trim(); }
function o(fa) {
return fa && (fa.tipoInsumo === "mao_obra" || c.test(d(fa.descricao).toUpperCase()) || (fa.tipo === "INSUMO" && fa.categoria === "MO"));
}
function p(fa, ga, ha, ia, ja, ka, la, ma) {
f(fa && fa.insumos).forEach(function (na) {
var oa = e(na.coeficiente, 0);
if (!(oa > 0)) return;
if (o(na)) {
var pa = m(na.descricao), qa = n(pa);
if (k(na.unidade) !== "h") {
var ra = "mão de obra em " + d(na.unidade) + " não vira horas: " + pa + (la ? " (dentro de " + la + ")" : "");
if (ja.indexOf(ra) < 0) ja.push(ra);
return;
}
var sa = ia[qa] || (ia[qa] = { funcao: pa, h: 0, direta: 0, via: {} });
sa.h += oa * ga;
if (la) sa.via[la] = 1; else sa.direta += oa * ga;
return;
}
if (na.tipo !== "COMPOSICAO") return;
var ta = d(na.codigo);
if (ka[ta] || ma > 8) return;
var ua = ha && typeof ha.obter === "function" ? ha.obter(ta) : null;
if (!ua) {
var va = "subcomposição " + ta + " não está na base analítica: a mão de obra dela não foi contada";
if (ja.indexOf(va) < 0) ja.push(va);
return;
}
ka[ta] = 1;
p(ua, ga * oa, ha, ia, ja, ka, la || ta, ma + 1);
delete ka[ta];
});
}
function q(fa, ga) {
var ha = (fa && fa.equipe) || {}, ia = null;
Object.keys(ha).forEach(function (ja) { if (n(ja) === ga) ia = e(ha[ja], 0); });
return ia > 0 ? ia : 1;
}
function r(fa) { var ga = e(fa && fa.horasDia, 8); return ga > 0 && ga <= 24 ? ga : 8; }
function s(fa, ga) {
var ha = r(ga), ia = [], ja = null, ka = 0, la = 0;
Object.keys(fa).forEach(function (ma) {
var na = fa[ma], oa = q(ga, ma), pa = na.h / (oa * ha);
la += na.h;
ia.push({ funcao: na.funcao, chave: ma, h: g(na.h), direta: g(na.direta), via: Object.keys(na.via || {}), pessoas: oa, dias: g(pa) });
if (pa > ka + 1e-12) { ka = pa; ja = na.funcao; }
});
ia.sort(function (ma, na) { return na.h - ma.h || ma.funcao.localeCompare(na.funcao); });
return { horas: ia, horasTotal: g(la), duracaoDias: g(ka), funcaoCritica: ja, horasDia: ha };
}
function t(fa, ga, ha) {
fa = fa || {};
var ia = d(fa.codigo), ja = e(fa.quantidade, 0), ka = d(fa.unidade);
var la = { codigo: ia, descricao: d(fa.descricao), unidade: "", unidadeQto: ka, quantidade: h(ja), status: "ok",
custo: null, unitario: null, horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [],
servico: fa.id || null, rotulo: d(fa.rotulo) };
if (!ia) { la.status = "sem-codigo"; la.avisos.push("sem código de composição: não entra no orçamento"); return la; }
if (/^FORA-ESCOPO$/i.test(ia)) {
la.codigo = "FORA-ESCOPO"; la.status = "fora-escopo"; la.unidade = ka || "UN"; la.custo = null; la.unitario = null;
la.motivo = d(fa.rotulo) || "fora do escopo da obra";
la.descricao = "Fora do escopo da obra — " + la.motivo;
la.avisos.push("fora do escopo da obra: " + la.motivo);
return la;
}
if (!ga || typeof ga.obter !== "function") { la.status = "sem-base"; la.avisos.push("a base analítica não está carregada"); return la; }
var ma = ga.obter(ia);
if (!ma) { la.status = "pendente"; la.avisos.push("o código " + ia + " não existe na base analítica carregada — pendente (nunca se inventa composição)"); return la; }
la.descricao = d(ma.descricao) || la.descricao;
la.unidade = d(ma.unidade);
la.grupo = d(ma.grupo);
if (!l(ma.unidade, ka)) {
la.status = "unidade";
la.avisos.push("a composição " + ia + " é em " + d(ma.unidade) + " e a quantidade do modelo é em " + (ka || "(sem unidade)") + " — não converto: escolha outra composição ou outra medida");
return la;
}
if (ma._semPrecoUF && fa.semPrecoPendente) {
la.status = "pendente"; la.semPrecoUF = true;
la.avisos.push("a composição " + ia + " não tem preço publicado pela CAIXA nesta UF (o analítico só traz a mão de obra; o material sai com preço zero) — pendente: cote o fornecimento");
return la;
}
if (!(ja > 0)) la.avisos.push("quantidade zero: confira as medidas da peça");
var na = e(ma.custoMO), oa = e(ma.custoMAT), pa = e(ma.custoEQ), qa = e(ma.custoUnitario, na + oa + pa);
la.unitario = { mo: na, mat: oa, eq: pa, total: qa };
la.custo = { mo: na * ja, mat: oa * ja, eq: pa * ja, total: qa * ja };
if (ma._precoAviso) la.avisos.push(ma._precoAviso);
var ra = {};
p(ma, ja, ga, ra, la.avisos, (function () { var ta = {}; ta[ia] = 1; return ta; })(), "", 0);
var sa = s(ra, ha);
la.horas = sa.horas; la.horasTotal = sa.horasTotal; la.duracaoDias = sa.duracaoDias; la.funcaoCritica = sa.funcaoCritica;
return la;
}
function u(fa) {
if (!fa) return 0;
if (fa.forma === "caixa") return e(fa.dx) * e(fa.dy) * e(fa.dz);
if (fa.forma === "cilindro") return Math.PI * e(fa.raio) * e(fa.raio) * e(fa.altura);
var ga = f(fa.contorno), ha = 0;
for (var ia = 0; ia < ga.length; ia++) { var ja = ga[ia], ka = ga[(ia + 1) % ga.length]; ha += e(ja[0]) * e(ka[1]) - e(ka[0]) * e(ja[1]); }
return Math.abs(ha) / 2 * e(fa.altura);
}
function v(fa) {
var ga = j("BimPeso", "./bimpeso.js");
if (!ga || !ga.casarMaterial) return null;
return ga.casarMaterial(fa);
}
function w(fa) {
var ga = [], ha = {}, ia = 0, ja = 0;
f(fa).forEach(function (la) {
var ma = u(la); if (!(ma > 0)) return;
ja++;
var na = d(la.material) || "(sem material)", oa = d(la.material) ? v(la.material) : null;
if (!oa) { if (ga.indexOf(na) < 0) ga.push(na); return; }
var pa = ha[oa.id] || (ha[oa.id] = { material: na, entrada: oa.id, kNm3: oa.kNm3, ref: oa.ref, volume: 0, kN: 0 });
pa.volume += ma; pa.kN += ma * oa.kNm3; ia += ma * oa.kNm3;
});
if (!ja) return { ok: false, motivo: "a peça não tem volume", kg: null, kN: null, porMaterial: [] };
var ka = Object.keys(ha).map(function (la) { var ma = ha[la]; return { material: ma.material, entrada: ma.entrada, kNm3: ma.kNm3, ref: ma.ref, volume: h(ma.volume), kg: g(ma.kN * 1000 / b) }; });
if (ga.length) return { ok: false, motivo: "material sem peso específico na NBR 6120: " + ga.join(", ") + " (informe o material com a espécie/tipo)", kg: null, kN: null, porMaterial: ka };
return { ok: true, kg: g(ia * 1000 / b), kN: h(ia), porMaterial: ka, motivo: "" };
}
function x(fa, ga, ha) {
var ia = e(fa, 0);
if (!(ia > 0)) return { ok: false, motivo: "sem volume", kg: null };
if (ha && !/^(alvenaria|concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ha)) return { ok: false, motivo: "o serviço principal não é de volume (" + ha + "): o peso da peça não sai dele", kg: null };
if (!ha && !/^(ALVENARIA|CONCRETAGEM|CONCRETO)/i.test(d(ga))) return { ok: false, motivo: "o serviço principal não é de alvenaria nem de concreto: o peso da peça não sai dele", kg: null };
var ja = ha ? /^(concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ha) : /^CONCRETAGEM/i.test(d(ga));
var ka = v(ja ? "Concreto armado" : ga);
if (!ka) return { ok: false, motivo: "a descrição do serviço não casa com material da NBR 6120", kg: null };
var la = ia * ka.kNm3;
return { ok: true, kg: g(la * 1000 / b), kN: h(la), porMaterial: [{ material: ka.nome, entrada: ka.id, kNm3: ka.kNm3, ref: ka.ref, volume: h(ia), kg: g(la * 1000 / b) }], motivo: "" };
}
function y(fa, ga) {
var ha = { mo: 0, mat: 0, eq: 0, total: 0 }, ia = {}, ja = 0, ka = 0, la = [];
f(fa).forEach(function (na) {
if (na.status !== "ok") { la.push(na); return; }
ka++;
ha.mo += na.custo.mo; ha.mat += na.custo.mat; ha.eq += na.custo.eq; ha.total += na.custo.total;
ja += e(na.duracaoDias);
f(na.horas).forEach(function (oa) {
var pa = ia[oa.chave] || (ia[oa.chave] = { funcao: oa.funcao, h: 0, direta: 0, via: {} });
pa.h += e(oa.h); pa.direta += e(oa.direta); f(oa.via).forEach(function (qa) { pa.via[qa] = 1; });
});
});
var ma = s(ia, ga);
return { custo: { mo: g(ha.mo), mat: g(ha.mat), eq: g(ha.eq), total: g(ha.total) }, horas: ma.horas, horasTotal: ma.horasTotal,
prazoParaleloDias: ma.duracaoDias, funcaoCritica: ma.funcaoCritica, prazoSequencialDias: g(ja), horasDia: ma.horasDia,
linhasOk: ka, problemas: la.length };
}
function z(fa, ga, ha) {
var ia = fa.moDe, ja = h(e(fa.quantidade, 0));
var ka = t({ id: fa.id, codigo: ia.codigo, unidade: ia.unidade || "UN", quantidade: ja, descricao: ia.descricao, rotulo: fa.rotulo }, ga, ha);
if (ka.status !== "ok" || !ka.unitario) return { codigo: "", descricao: "Mão de obra de instalação — " + d(fa.rotulo), unidade: "", unidadeQto: fa.unidade, quantidade: ja, status: "pendente", horas: [], servico: fa.id,
avisos: [(ia.unidade ? "instalação: a mão de obra da composição " + ia.codigo + " não saiu da base carregada (" + (ka.status || "?") + ")" : "instalação: a composição análoga " + ia.codigo + " (" + d(ia.observacao) + ") não está na base carregada") + " — só o material entra; confira a mão de obra"] };
var la = e(ka.unitario.mo, 0);
return { codigo: "MO-ANAL:" + ia.codigo, descricao: "Mão de obra de instalação pela composição SINAPI " + ia.codigo + (ia.unidade ? "" : " (peça análoga)") + " — " + d(ka.descricao), unidade: ia.unidade || "UN", unidadeQto: fa.unidade, quantidade: ja, status: "ok",
horas: ka.horas, horasTotal: ka.horasTotal, duracaoDias: ka.duracaoDias, funcaoCritica: ka.funcaoCritica, servico: fa.id, unitario: { mo: la, mat: 0, eq: 0, total: la }, custo: { mo: la * ja, mat: 0, eq: 0, total: la * ja },
codigoOrigem: "mo-analoga", moAnaloga: ia, avisos: ["instalação de " + d(fa.rotulo) + ": só a mão de obra da composição " + ia.codigo + " (" + d(ia.observacao) + "); o material está na linha da peça"] };
}
function A(fa, ga) {
var ha = fa.moDe, ia = [];
if (!ha || !f(ha.insumos).length || !ga || typeof ga.obter !== "function") return ia;
var ja = ga.obter(ha.codigo); if (!ja) return ia;
f(ha.insumos).forEach(function (ka) { f(ja.insumos).forEach(function (la) {
if (String(la.codigo) !== String(ka)) return;
var ma = h(e(fa.quantidade, 0) * e(la.coeficiente, 1)), na = e(la.custoUnitario, 0);
ia.push({ codigo: "INS-ANAL:" + ka, descricao: "Material de fixação pela composição SINAPI " + ha.codigo + " — " + d(la.descricao), unidade: d(la.unidade) || "UN", unidadeQto: fa.unidade, quantidade: ma, status: "ok", horas: [], horasTotal: 0, duracaoDias: 0, servico: fa.id,
unitario: { mo: 0, mat: na, eq: 0, total: na }, custo: { mo: 0, mat: na * ma, eq: 0, total: na * ma }, codigoOrigem: "insumo-analogo", avisos: ["fixação de " + d(fa.rotulo) + ": insumo " + ka + " da composição " + ha.codigo + " (" + d(ha.observacao) + ")"] });
}); });
return ia;
}
function B(fa, ga, ha) { return [C(z(fa, ga, ha))].concat(A(fa, ga).map(C)); }
function C(fa) {
if (fa.custo) fa.custo = { mo: g(fa.custo.mo), mat: g(fa.custo.mat), eq: g(fa.custo.eq), total: g(fa.custo.total) };
return fa;
}
function D(fa) {
var ga = /\(([^)]*)\)/.exec(fa || ""), ha = ga ? ga[1] : "";
if (/sob consulta/i.test(ha)) return "fabricante " + ha + ", sem preço público; valor = o maior preço de varejo lido da categoria";
return "peça sem preço público; valor = o maior preço lido na categoria" + (ha ? " (" + ha + ")" : "");
}
function E(fa, ga, ha, ia, ja) {
var ka = j("HidPrecoMercado", "./hidprecomercado.js"), la = h(e(ha.quantidade, 1)), ma = d(fa.tipo && fa.tipo.nome), na = e(ga.Ref_acab_qtd, 0);
var oa = [{ id: d(ga.Ref_mercado), n: 1, acab: false }];
if (d(ga.Ref_acab) && na > 0) oa.push({ id: d(ga.Ref_acab), n: na, acab: true });
var pa = oa.map(function (sa) { return ka && ka.ref ? ka.ref(sa.id) : null; });
if (pa.some(function (sa) { return !sa; })) {
var qa = { codigo: "", descricao: d(ha.descricao) + " — " + ma, unidade: "", unidadeQto: ha.unidade, quantidade: la, status: "pendente", horas: [], servico: "principal",
avisos: [ka ? "a referência de mercado desta peça não está na tabela: cotar" : "a referência de mercado desta peça não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"] };
if (!ka) qa.faltaMercado = true;
return [qa];
}
var ra = oa.map(function (sa, ta) {
var ua = pa[ta], va = h(la * sa.n), wa = sa.acab && sa.n > 1;
var xa = ua.estimativa ? "ESTIMATIVA: " + d(ua.nota) : d(ua.texto) + (ua.nFontes === 1 ? " — 1 fonte, conferir" : "");
var ya = !sa.acab ? "Misturador de embutir, bruto " + d(ga.Codigo) + " (" + ma + ") — " + xa
: (wa ? "Acabamento para registro " + d(ua.fabricante) + " " + d(ua.modelo) + " " + d(ua.codigoFabricante) + ", " + sa.n + " por misturador de embutir — acabamento de referência — troque pela linha escolhida — " + xa
: "Acabamento do misturador de embutir " + d(ga.Codigo) + " (" + d(ua.fabricante) + " " + d(ua.modelo) + " " + d(ua.codigoFabricante) + ") — " + xa);
var za = g(e(ua.valor) * va), Aa = {}; Object.keys(ua).forEach(function (Ca) { Aa[Ca] = ua[Ca]; }); Aa.texto = xa;
var Ba = { codigo: "REF-MERC:" + ua.id, descricao: ya, unidade: (d(ua.unidade) || "UN").toUpperCase(), unidadeQto: ha.unidade, quantidade: va, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(e(ua.valor)), custo: { mo: 0, mat: za, eq: 0, total: za }, codigoOrigem: "mercado", referenciaMercado: Aa, rotulo: sa.acab ? "Acabamento do misturador" : "Fornecimento do misturador",
avisos: ["sem composição SINAPI: " + xa + " — " + d(ua.criterio)] };
if (wa) Ba.provisorio = { motivo: "acabamento de referência — troque pela linha escolhida" };
else if (ua.estimativa) Ba.provisorio = { motivo: xa };
else if (e(ua.nFontes, 0) === 1) Ba.provisorio = { motivo: "1 fonte — conferir" };
return Ba;
});
if (d(ga.Mo_composicao)) ra.push(C(z({ id: "principal", rotulo: "Instalação do misturador de embutir", unidade: ha.unidade, quantidade: la,
moDe: { codigo: d(ga.Mo_composicao), unidade: "UN", descricao: "misturador monocomando de chuveiro", observacao: "a composição do misturador de chuveiro, a mais próxima: só a mão de obra" } }, ia, ja)));
return ra;
}
function F(fa, ga, ha, ia, ja) {
if (!fa || !fa.quantitativo) return { linhas: [], resumo: y([], ha), peso: { ok: false, motivo: "família não avaliada", kg: null } };
var ka = fa.quantitativo, la = [];
var ma = j("BimParam", "./bimparam.js"), na = ja && ma && ma.quantidade ? ma.quantidade(ja, "quantidade") : null;
if (na) {
var oa = ja.porId && ja.porId.RA_FAM_UNIDADE ? ja.porId.RA_FAM_UNIDADE.valor : ka.unidade, pa = {};
Object.keys(ka).forEach(function (La) { pa[La] = ka[La]; });
pa.quantidade = na.valorOrc != null ? na.valorOrc : na.valor; pa.unidade = oa; pa.param = na.def.id; ka = pa;
}
var qa = {}, ra = [];
f(ia).forEach(function (La) {
var Ma = /^servico:(.+)$/.exec(d(La.medida));
if (Ma) qa[Ma[1].toLowerCase()] = La; else ra.push(La);
});
if (ka.ambientacao === true && !f(ia).length) return { linhas: [], resumo: y([], ha), peso: { ok: false, motivo: "ambientação: fora do orçamento", kg: null } };
function sa(La) { return f(La).length > 0 && f(ia).some(function (Ma) { return f(La).indexOf(d(Ma.codigo)) >= 0 && e(Ma.fator, 1) > 0 && ta(Ma.codigo); }); }
function ta(La) { return t({ id: "eq", codigo: d(La), unidade: ka.unidade, quantidade: 1 }, ga, ha).status === "ok"; }
var ua = sa(ka.equivale);
la.push(t({ id: "principal", codigo: ua ? "" : ka.codigo, unidade: ka.unidade, quantidade: ka.quantidade, descricao: ka.descricao, rotulo: "Quantitativo da família" }, ga, ha));
la[0].codigoOrigem = ka.codigoOrigem || "";
if (ka.param) la[0].param = ka.param;
var va = fa.valores || {}, wa = e(va.Preco_unitario, 0);
if (la[0].status === "sem-codigo" && wa > 0 && d(va.Fonte_preco) && d(va.Peca_catalogo) && k(ka.unidade) === "un") {
var xa = d(va.Peca_catalogo), ya = h(e(ka.quantidade, 1)), za = g(wa * ya);
var Aa = d(va.Fonte_preco).replace(/\s*-?\s*DUVIDAS[-A-Z_]*/gi, "").trim();
var Ba = Aa + (d(va.Data_preco) && Aa.indexOf(d(va.Data_preco)) < 0 ? " (" + d(va.Data_preco) + ")" : "");
var Ca = va.Preco_provisorio === true || /^\s*provis/i.test(d(va.Fonte_preco));
var Da = Ca ? (d(va.Motivo_preco) || D(d(va.Fonte_preco))) : "";
var Ea = { id: "MOB:" + xa, valor: wa, unidade: "un", texto: Ba, data: d(va.Data_preco), criterio: "preço público da peça (fornecimento, sem montagem e sem frete)", url: d(va.Url_ficha) };
if (Ca) { Ea.provisorio = true; Ea.motivo = Da; }
la[0] = { codigo: "REF-MERC:" + Ea.id, descricao: d(ka.descricao) + " — " + d(fa.tipo && fa.tipo.nome) + (Ca ? " — PREÇO PROVISÓRIO, cotar com o fornecedor (" + Da + (d(va.Data_preco) ? "; " + d(va.Data_preco) : "") + ")" : " — preço: " + Ba),
unidade: "UN", unidadeQto: ka.unidade, quantidade: ya, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(wa), custo: { mo: 0, mat: za, eq: 0, total: za }, codigoOrigem: "mercado", referenciaMercado: Ea, rotulo: "Fornecimento da peça",
avisos: [(Ca ? "PREÇO PROVISÓRIO — cotar com o fornecedor (" + Da + "): " : "peça de varejo sem composição: ") + Ba] };
if (Ca) la[0].provisorio = { motivo: Da };
if (/^INC-EXT-/.test(xa)) B({ id: "montagem", quantidade: ya, unidade: "un", rotulo: "Montagem do extintor (suporte e fixação na parede)", moDe: { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar e 2 buchas com parafuso para o suporte", insumos: ["4350"] } }, ga, ha).forEach(function (La) { la.push(La); });
else if (/^INC-PLACA-/.test(xa)) {
var Fa = g(e(va.Ref_fixacao_valor, 0)), Ga = d(va.Ref_fixacao_fonte);
if (Fa > 0 && Ga) {
var Ha = g(Math.max(0, Fa - wa)) * ya, Ia = g(Ha);
var Ja = { codigo: "REF-MERC:" + d(va.Ref_fixacao_cod), descricao: "Fixação da placa — referência " + Ga + " (R$ " + String(Fa).replace(".", ",") + " por unidade, inclusive fixação)" + (Ia > 0 ? ": diferencial sobre o preço da peça" : ": já coberta pelo preço da peça (R$ " + String(wa).replace(".", ",") + " ≥ referência)"),
unidade: "UN", unidadeQto: "un", quantidade: ya, status: "ok", horas: [], horasTotal: 0, servico: "montagem", rotulo: "Fixação da placa", unitario: g(Ia / (ya || 1)), custo: { mo: 0, mat: Ia, eq: 0, total: Ia },
codigoOrigem: "mercado", provisorio: { motivo: "fixação pela referência SETOP-MG (sem composição SINAPI de fixação de placa de emergência)" }, avisos: ["PROVISÓRIO: " + Ga + " — a SINAPI 06/2026 não tem composição de fixação de placa de emergência"] };
la.push(Ja);
} else la.push({ codigo: "", descricao: "Fixação da placa de sinalização de emergência (" + d(fa.tipo && fa.tipo.nome) + ")", unidade: "", unidadeQto: "un", quantidade: ya, status: "pendente", horas: [], servico: "montagem", rotulo: "Fixação da placa", avisos: ["sem referência de fixação no catálogo deste tipo de placa: cotar"] });
}
}
f(fa.servicos).forEach(function (La) {
var Ma = qa[String(La.id).toLowerCase()], Na = Ma ? d(Ma.codigo) : d(La.codigo);
if (Ma) delete qa[String(La.id).toLowerCase()];
if (!Na) {
if (La.falta && La.quantidade > 0 && !ua) la.push({ codigo: "", descricao: La.descricao, unidade: "", unidadeQto: La.unidade, quantidade: La.quantidade, status: "pendente", horas: [], servico: La.id, rotulo: La.descricao, avisos: [La.falta] });
return;
}
if (!Ma && (ua || sa(La.equivale))) return;
if (La.alternativa === true && !Ma && !(La.quantidade > 0)) return;
var Oa = t({ id: La.id, codigo: Na, unidade: La.unidade, quantidade: La.quantidade * (Ma ? e(Ma.fator, 1) : 1), descricao: La.descricao, rotulo: La.descricao }, ga, ha);
Oa.codigoOrigem = Ma ? "instancia" : La.codigoOrigem; Oa.medida = "servico:" + La.id; la.push(Oa);
});
Object.keys(qa).forEach(function (La) {
var Ma = t({ id: "inst-" + La, codigo: qa[La].codigo, unidade: "", quantidade: 0 }, null, ha);
Ma.status = "unidade"; Ma.avisos = ["a família não tem mais o serviço \"" + La + "\""]; la.push(Ma);
});
ra.forEach(function (La, Ma) {
if (La.medida === "un") {
var Na = t({ id: "inst" + Ma, codigo: La.codigo, unidade: "un", quantidade: e(La.fator, 1), rotulo: La.rotulo || "Peça (contagem)" }, ga, ha);
Na.codigoOrigem = "instancia"; Na.medida = "un"; Na.fator = e(La.fator, 1); la.push(Na); return;
}
if (La.medida !== "quantidade") {
var Oa = t({ id: "inst" + Ma, codigo: La.codigo, unidade: "", quantidade: 0 }, null, ha);
Oa.status = "unidade"; Oa.avisos = ["família colocada só aceita a medida \"quantidade da família\" ou um serviço dela"]; la.push(Oa); return;
}
var Pa = t({ id: "inst" + Ma, codigo: La.codigo, unidade: ka.unidade, quantidade: ka.quantidade * e(La.fator, 1), rotulo: La.rotulo || "Camada da peça" }, ga, ha);
Pa.codigoOrigem = "instancia"; Pa.medida = "quantidade"; Pa.fator = e(La.fator, 1); if (ka.param) Pa.param = ka.param; la.push(Pa);
});
if (ka.porServicos && la[0] && la[0].status === "sem-codigo" && la.slice(1).some(function (La) { return La.status === "ok"; })) la.shift();
else if (la[0] && la[0].status === "sem-codigo" && la[0].servico === "principal" && f(ia).length &&
la.slice(1).some(function (La) { return La.status === "ok" && La.codigoOrigem === "instancia"; })) la.shift();
if (la[0] && la[0].status === "sem-codigo" && la[0].servico === "principal" && d(va.Ref_mercado) && k(ka.unidade) === "un")
la = E(fa, va, ka, ga, ha).concat(la.slice(1));
la.forEach(C);
var Ka = { linhas: la, resumo: y(la, ha), peso: w(fa.solidos) };
if (ua) Ka.pecaDaInstancia = true;
return Ka;
}
function G(fa, ga, ha, ia) {
var ja = j("Marmoraria", "./marmoraria.js"), ka = j("MarmPrecos", "./marmprecos.js");
if (!ja || !ka || !ha || !ha.tabela || !ja.ehMarmoraria(fa.famId) || !ga || !ga.valores) return null;
var la; try { la = ja.montar(ga.valores, { ambiente: /cozinha/.test(fa.famId) ? "cozinha" : "banheiro" }); } catch (ra) { return null; }
var ma = ka.orcar([{ rotulo: String(fa.id), id: fa.id, def: la }], ha.tabela, { km: ha.km }), na = ma.bancadas[0], oa = [];
f(na && na.itens).forEach(function (ra) {
var sa = ra.quantidadeCobrada != null ? ra.quantidadeCobrada : ra.quantidade, ta = ra.unidade, ua = !ra.pendente && ra.total != null;
oa.push({ codigo: "MARM:" + ra.chave, descricao: "Marmoraria — " + ra.descricao + (ra.obs ? " (" + ra.obs + ")" : ""), unidade: ta, unidadeQto: ta, quantidade: h(sa),
status: ua ? "ok" : "pendente", custo: ua ? { mo: 0, mat: g(ra.total), eq: 0, total: g(ra.total) } : null, unitario: ua ? { mo: 0, mat: ra.unitario, eq: 0, total: ra.unitario } : null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: ua ? f(ma.avisos).filter(function (va) { return /^pedra:/.test(ra.chave); }) : ["preencha o preço na Tabela de preços da marmoraria"], servico: ra.chave, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
});
var pa = { perdaModo: 1, perdaPct: 1, instalacaoModo: 1, instalacaoValor: 1 };
function qa(ra, sa, ta) {
oa.push({ codigo: ra, descricao: "Marmoraria — " + sa, unidade: "un", unidadeQto: "un", quantidade: 0, status: "pendente", custo: null, unitario: null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [ta], servico: ra, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
}
f(ma.pendencias).forEach(function (ra) { if (ra.chave === "_param" && pa[ra.campo]) qa("MARM:_param:" + ra.campo, ra.texto, ra.texto); });
f(ma.naoIncluso).forEach(function (ra) { if (ra !== "Frete") qa("MARM:fora:" + ra, ra + " — não fornecido pela marmoraria (tabela)", "orçar à parte: a tabela da marmoraria marca \"não fornecemos\""); });
return { linhas: oa, resumo: y(oa, ia), peso: w(ga.solidos), rotulo: "bancada " + fa.id };
}
var H = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", cobertura: "cobertura", rampa: "rampa", forro: "forro", ambiente: "ambiente" };
var I = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
var J = { topossolido: "topos", subregiao: "subregioes", plataforma: "plataformas", divisa: "divisas", componente_terreno: "componentes" };
Object.keys(I).forEach(function (fa) { H[fa] = I[fa]; });
H.telhado = "telhado"; H.borda = "borda"; H.fundacao = "fundacao";
var K = { cobertura: 1, guarda: 1, forro: 1, ambiente: 1, topossolido: 1, subregiao: 1, plataforma: 1, divisa: 1, componente_terreno: 1, telhado: 1, borda: 1 };
var L = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "un", "kgPorM3", "areaFora", "areaDentro", "massa", "corte", "aterro", "areaEspelho", "comprimentoCorrimao",
"espigao", "rincao", "beiral", "empena", "acoKg", "contraventoKg", "calcoKg", "contrarrufoM", "escavacao", "reaterro", "lastro", "lastroArea", "aco", "estacas", "volumeEstacas", "acoEstacas"];
function M(fa) { if (!fa || fa.tipo === "volume") return null; return fa.planos ? "cobertura" : (H[fa.tipo] || null); }
function N(fa, ga, ha) {
var ia = j("BimParam", "./bimparam.js"), ja = ha || M(fa);
if (!ia || !ia.resolver || !ja || !fa) return null;
var ka = fa;
if (fa.id == null) { ka = {}; Object.keys(fa).forEach(function (pa) { ka[pa] = fa[pa]; }); ka.id = "peca"; }
if (J[ja]) {
var la = { caixas: [], coberturas: [], familias: [], terreno: { topos: [], subregioes: [], plataformas: [], divisas: [], componentes: [] } };
la.terreno[J[ja]].push(ka);
return ia.resolver(la, {}).porId[String(ka.id)] || null;
}
var ma = ja === "cobertura" ? { caixas: [], coberturas: [ka], familias: [] } : (ja === "forro" ? { caixas: [], coberturas: [], familias: [], forros: [ka] }
: (ja === "ambiente" ? { caixas: [], coberturas: [], familias: [], ambientes: [ka] } : { caixas: [ka], coberturas: [], familias: [] }));
var na = { telhado: "telhados", borda: "bordas", fundacao: "fundacoes" };
if (na[ja]) { ma = { caixas: [], coberturas: [], familias: [] }; ma[na[ja]] = [ka]; }
var oa = {}; oa[String(ka.id)] = e(ga, 0);
return ia.resolver(ma, { areaVaos: oa }).porId[String(ka.id)] || null;
}
function O(fa, ga) {
var ha = j("BimParam", "./bimparam.js"), ia = H[fa];
if (!ha || !ha.medidasOrc || !ia) return null;
var ja = {}; ha.medidasOrc(ia, !!(ga && ga.conjunto)).forEach(function (ka) { ja[ka] = 1; });
ja.un = 1; if (ja.volume && !K[ia]) ja.kgPorM3 = 1;
return L.filter(function (ka) { return ja[ka]; });
}
function P(fa, ga) {
var ha = j("BimParam", "./bimparam.js"), ia = {};
ha.medidasOrc(ga, true).forEach(function (ja) { var ka = ha.quantidade(fa, ja); if (ka) ia[ja] = { valor: ka.valorOrc != null ? ka.valorOrc : ka.valor, exato: ka.valor, def: ka.def }; });
ia.un = { valor: 1, def: null };
return ia;
}
function Q(fa, ga, ha, ia, ja) {
var ka = j("BimEdit", "./bimedit.js"), la = [];
var ma = (ka && ka.MEDIDAS_ORC) || {}, na = M(fa);
var oa = na ? (ja || N(fa, ga)) : null, pa = null, qa = {};
if (oa) { pa = P(oa, na); Object.keys(pa).forEach(function (va) { qa[va] = pa[va].valor; }); }
else if (na) {
var ra = t({ id: "s0", codigo: "", unidade: "", quantidade: 0 }, null, ia);
ra.status = "sem-base"; ra.avisos = ["o registro de parâmetros (js/bimparam.js) não carregou: sem ele o orçamento da peça não sai (a quantidade é do registro)"];
return { linhas: f(fa && fa.servicos).length ? [ra] : [], resumo: y([], ia), peso: { ok: false, motivo: "registro de parâmetros não carregado", kg: null }, medidas: qa };
} else qa = ka && ka.medidasDe ? ka.medidasDe(fa, ga) : {};
f(ka && ka.limparServicos ? ka.limparServicos(fa && fa.servicos) : fa && fa.servicos).forEach(function (va, wa) {
var xa = va.medida, ya = e(va.fator, 1), za = xa === "kgPorM3" ? "volume" : xa, Aa;
var Ba = pa && pa[za] ? pa[za].def : null;
var Ca = xa === "kgPorM3" ? ma.kgPorM3 : (Ba ? Ba.un : ma[xa]);
if (!ma[xa] || qa[za] == null) {
var Da = t({ id: "s" + wa, codigo: va.codigo, unidade: "", quantidade: 0 }, null, ia);
Da.status = "unidade"; Da.avisos = ["a medida \"" + xa + "\" não existe para " + (fa && fa.tipo ? fa.tipo : "este elemento")]; Da.medida = xa; la.push(Da); return;
}
Aa = e(qa[za]) * ya;
var Ea = t({ id: "s" + wa, codigo: va.codigo, unidade: Ca, quantidade: Aa, rotulo: va.rotulo || "" }, ha, ia);
Ea.medida = xa; Ea.fator = ya; Ea.codigoOrigem = "elemento";
if (Ba) { Ea.param = Ba.id; Ea.paramNome = Ba.nome; } else if (oa && xa === "un") Ea.param = "CONTAGEM";
la.push(C(Ea));
});
var sa = ia && typeof ia.classeDe === "function" ? ia.classeDe : null;
var ta = la[0], ua;
if (ta && ta.status === "ok") ua = x(qa.volume, ta.descricao, sa ? sa(ta.codigo) : null);
else ua = { ok: false, motivo: la.length ? "o serviço principal não está orçado" : "sem serviço (dê um código à peça)", kg: null };
return { linhas: la, resumo: y(la, ia), peso: ua, medidas: qa };
}
var R = { area: "Área", comprimento: "Perímetro", volume: "Volume" };
function S(fa, ga, ha, ia, ja) {
var ka = j("BimEdit", "./bimedit.js"), la = j("BimAcabamento", "./bimacabamento.js"), ma = j("BimParam", "./bimparam.js"), na = [];
var oa = (ka && ka.MEDIDAS_AMBIENTE) || { areaPiso: "m2", rodape: "m", areaParede: "m2", areaTeto: "m2" };
var pa = (ka && ka.MEDIDAS_AMBIENTE_REG) || { area: "m2", comprimento: "m", volume: "m3" };
var qa = ka && ka.limparServicosAmbiente ? ka.limparServicosAmbiente(fa && fa.servicos) : [];
var ra = !!(ga && ga.estado === "delimitado") || (!ga && fa && fa.calc && fa.calc.estado === "delimitado"), sa = d(fa && fa.nome) || "Ambiente";
var ta = null;
if (qa.some(function (ua) { return pa[ua.medida] && !oa[ua.medida]; })) ta = ja || (fa ? N(fa, 0, "ambiente") : null);
qa.forEach(function (ua, va) {
var wa = !!pa[ua.medida] && !oa[ua.medida], xa = wa && ta && ma && ma.quantidade ? ma.quantidade(ta, ua.medida) : null;
var ya = wa ? (xa ? xa.def.un : pa[ua.medida]) : oa[ua.medida], za = e(ua.fator, 1), Aa = !wa && la ? la.itemDoServico(ua) : null;
var Ba = (ua.rotulo || (Aa && Aa.rotulo) || (wa ? R[ua.medida] + " do ambiente" : ua.medida)) + " — " + sa, Ca;
var Da = !!(ga && ga.partesPiso) && ua.medida === "areaPiso" && !(Aa && Aa.id === "contrapiso");
var Ea = !ra ? null : (wa ? (xa ? (xa.valorOrc != null ? xa.valorOrc : xa.valor) : null) : (ga ? ga[Da ? "areaPisoBase" : ua.medida] : null));
if (Ea == null) {
var Fa = !ra ? ((ga && ga.avisos && ga.avisos[0]) || "ambiente sem região fechada: sem quantidade — pendente")
: (wa && !ma ? "o registro de parâmetros (js/bimparam.js) não carregou: sem ele a medida do ambiente não sai"
: ua.medida === "pecasPiso" || ua.medida === "pecasParede" ? "sem paginação " + (ua.medida === "pecasPiso" ? "de piso" : "de revestimento") + " aplicada neste ambiente: pagine em Acabamentos › Piso e revestimento — pendente"
: "a medida \"" + ua.medida + "\" não existe para este ambiente — pendente");
Ca = { codigo: ua.codigo, descricao: Ba, unidade: "", unidadeQto: ya, quantidade: 0, status: "pendente", horas: [], servico: "a" + va, rotulo: Ba, avisos: [Fa] };
} else {
Ca = C(t({ id: "a" + va, codigo: ua.codigo, unidade: ya, quantidade: e(Ea) * za, rotulo: Ba }, ha, ia));
if (xa) { Ca.param = xa.def.id; Ca.paramNome = xa.def.nome; }
if (Da && !(e(Ea) > 0)) Ca.avisos.push("as partes delimitadas cobrem o piso inteiro (" + sa + "): nada sobrou para este acabamento");
}
if (ga && ga.partesPiso && ga.partesPiso.length && ua.medida === "pecasPiso") Ca.avisos.push("a paginação conta o piso inteiro, sem descontar as partes delimitadas (" + sa + "): confira as peças");
Ca.medida = ua.medida; Ca.fator = za; Ca.codigoOrigem = "ambiente"; if (ua.acab) Ca.acab = ua.acab;
var Ga = ga && ga.paginacao, Ha = ua.medida === "areaPiso" || ua.medida === "pecasPiso", Ia = ua.medida === "areaParede" || ua.medida === "pecasParede";
if (Ga && (Aa ? Aa.id !== "contrapiso" : true) && (Ha || Ia)) {
if (Ha && Ga.piso) Ca.paginacao = { pecas: Ga.piso.pecas, perdaPct: Ga.piso.perdaPct, reservaPct: Ga.piso.reservaPct, cortadas: Ga.piso.cortadas, peca: Ga.piso.peca, m2Compra: Ga.piso.m2Compra, estado: Ga.piso.estado };
if (Ia && Ga.paredes.length) Ca.paginacao = { pecas: Ga.pecasParede, faces: Ga.paredes.length, peca: Ga.paredes.map(function (Ja) { return Ja.peca; }).filter(function (Ja, Ka, La) { return La.indexOf(Ja) === Ka; }).join(", "), estado: Ga.paredes.every(function (Ja) { return Ja.estado === "ok"; }) ? "ok" : "desatualizada" };
(Ha ? [Ga.piso && Ga.piso.estado !== "ok" ? "paginação do piso " + (Ga.piso.estado === "desatualizada" ? "desatualizada — repaginar" : "sem contorno") + " (" + sa + "): " + Ga.piso.motivo : null]
: Ga.paredes.filter(function (Ja) { return Ja.estado !== "ok"; }).map(function (Ja) { return "paginação da parede " + Ja.chave + " " + (Ja.estado === "desatualizada" ? "desatualizada — repaginar" : "sem face") + " (" + sa + "): " + Ja.motivo; }))
.forEach(function (Ja) { if (Ja && Ca.avisos.indexOf(Ja) < 0) Ca.avisos.push(Ja); });
}
na.push(Ca);
});
f(ga && ga.partesPiso).forEach(function (ua) {
var va = "Piso (parte: " + ua.material + ") — " + sa, wa = C(t({ id: ua.id, codigo: ua.codigo, unidade: "m2", quantidade: e(ua.area), rotulo: va, descricao: va }, ha, ia));
wa.servico = "parte:" + ua.id; wa.medida = "areaPiso"; wa.fator = 1; wa.codigoOrigem = "ambiente"; wa.acab = "piso"; wa.parte = ua.id;
na.push(wa);
});
f(la && la.ACABS).forEach(function (ua) {
var va = d(fa && fa[ua.campo]); if (!va) return;
if (qa.some(function (wa) { return wa.acab === ua.id || (!wa.acab && wa.medida === ua.medida); })) return;
na.push({ codigo: "", descricao: ua.nome + " \"" + va + "\" sem composição", unidade: "", unidadeQto: oa[ua.medida], quantidade: 0, status: "sem-codigo", horas: [], servico: "acab:" + ua.id,
avisos: ["escolha a composição em Propriedades do ambiente › Acabamentos e clique Aplicar por ambiente"] });
});
return { linhas: na, resumo: y(na, ia), peso: false, quantidades: ga || null };
}
function T(fa) {
var ga = {}, ha = [];
function ia(ka, la) {
var ma = la.status === "ok" ? la.codigo + "|" + k(la.unidade) : "~" + la.status + "|" + la.codigo + "|" + la.descricao + "|" + k(la.unidadeQto);
if (la.bloco) ma = la.bloco + "#" + ma;
var na = /ESTIMATIVA/.test(d(la.rotulo)) ? d(la.rotulo).replace(/^.*?ESTIMATIVA/, "ESTIMATIVA") : "";
if (na) ma = "est#" + ma;
var oa = ga[ma];
if (!oa) {
oa = ga[ma] = { chave: ma, codigo: la.codigo, descricao: la.descricao, unidade: la.unidade || la.unidadeQto, status: la.status, quantidade: 0, bloco: la.bloco || null,
custo: { mo: 0, mat: 0, eq: 0, total: 0 }, unitario: la.unitario, horasAcc: {}, elementos: [], avisos: [] };
ha.push(ma);
}
if (la.provisorio) oa.provisorio = la.provisorio;
if (la.semPrecoBase) oa.semPrecoBase = true;
if (na) oa.estimativa = na;
oa.quantidade += e(la.quantidade);
if (oa.elementos.indexOf(ka) < 0) oa.elementos.push(ka);
la.avisos.forEach(function (pa) { if (oa.avisos.indexOf(pa) < 0) oa.avisos.push(pa); });
if (la.status === "ok") {
oa.custo.mo += la.custo.mo; oa.custo.mat += la.custo.mat; oa.custo.eq += la.custo.eq; oa.custo.total += la.custo.total;
la.horas.forEach(function (pa) { var qa = oa.horasAcc[pa.chave] || (oa.horasAcc[pa.chave] = { funcao: pa.funcao, h: 0, direta: 0, via: {} }); qa.h += pa.h; qa.direta += pa.direta; pa.via.forEach(function (ra) { qa.via[ra] = 1; }); });
}
}
function ja() {
var ka = ha.map(function (la) {
var ma = ga[la], na = s(ma.horasAcc, fa);
return { codigo: ma.codigo, descricao: ma.descricao, unidade: ma.unidade, status: ma.status, quantidade: h(ma.quantidade),
custo: ma.status === "ok" ? { mo: g(ma.custo.mo), mat: g(ma.custo.mat), eq: g(ma.custo.eq), total: g(ma.custo.total) } : null,
unitario: ma.unitario, horas: na.horas, horasTotal: na.horasTotal, duracaoDias: na.duracaoDias, funcaoCritica: na.funcaoCritica,
elementos: ma.elementos, avisos: ma.avisos, bloco: ma.bloco || undefined, provisorio: ma.provisorio || undefined, estimativa: ma.estimativa || undefined,
semPrecoBase: ma.semPrecoBase || undefined };
});
ka.forEach(function (la) { if (!la.semPrecoBase) delete la.semPrecoBase; });
ka.forEach(function (la) { if (!la.provisorio) delete la.provisorio; if (!la.estimativa) delete la.estimativa; });
ka.forEach(function (la) { if (!la.bloco) delete la.bloco; });
return ka;
}
return { soma: ia, fechar: ja };
}
var U = [["infra", "Terreno e infraestrutura", "Infraestrutura"], ["fundacao", "Fundação", "Estrutura"], ["estrutura", "Estrutura", "Estrutura"], ["paredes", "Paredes", "Arquitetura"], ["cobertura", "Cobertura", "Arquitetura"],
["esquadrias", "Esquadrias e guarda-corpos", "Arquitetura"], ["acabamento", "Revestimentos, pisos, forros, impermeabilização e pintura", "Arquitetura"],
["hid_af", "Hidrossanitário: água fria", "Hidrossanitário"], ["hid_aq", "Hidrossanitário: água quente", "Hidrossanitário"], ["hid_es", "Hidrossanitário: esgoto e ventilação", "Hidrossanitário"], ["hid_ap", "Hidrossanitário: águas pluviais", "Hidrossanitário"],
["hid_loucas", "Hidrossanitário: louças, metais e equipamentos", "Hidrossanitário"], ["gas", "Gás combustível", "Gás"], ["incendio", "Proteção contra incêndio", "Incêndio"],
["ele_infra", "Elétrica: eletrodutos e caixas", "Elétrica"], ["ele_pontos", "Elétrica: pontos, quadros e luminárias", "Elétrica"], ["ele_fiacao", "Elétrica: cabos e proteção", "Elétrica"], ["clima", "Climatização", "Climatização"],
["industrial", "Fluidos industriais", "Industrial"], ["piscina", "Piscina", "Piscina"], ["mobiliario", "Mobiliário e equipamentos", "Mobiliário"], ["outros", "Outros serviços", "Outros"], ["demolicao", "Demolição (reforma)", "Demolição"]];
var V = { agua_fria: "hid_af", agua_quente: "hid_aq", esgoto: "hid_es", ventilacao: "hid_es", pluvial: "hid_ap", gas: "gas", incendio: "incendio", industrial: "industrial", piscina: "piscina", ar: "clima", frigorigeno: "clima", dreno: "clima", bandeja: "ele_infra" };
var W = { parede: "paredes", laje: "estrutura", pilar: "estrutura", viga: "estrutura", escada: "estrutura", rampa: "estrutura", guarda: "esquadrias", forro: "acabamento", fundacao: "fundacao", telhado: "cobertura", borda: "cobertura", cobertura: "cobertura", platibanda: "cobertura" };
function X(fa) { return fa && fa.cob ? "cobertura" : W[fa && fa.tipo] || "outros"; }
function Y(fa) {
if (fa.pecaOrc === "cabo") return "ele_fiacao"; var ga = V[fa.sistema]; if (ga) return ga;
if (fa.sistema === "eletrica") return !fa.pecaOrc || /^(caixa|passante|rasgo|condulete|conexao)/.test(fa.pecaOrc) ? "ele_infra" : "ele_pontos";
return "outros";
}
function Z(fa, ga) {
var ha = d(fa), ia = d(ga);
if (/^(porta|janela|guarda_corpo)$/.test(ia)) return "esquadrias"; if (/piscina|dry-pump/.test(ha)) return "piscina"; if (/^ra-telhado/.test(ha)) return "cobertura"; if (/^(ra-caixa-dagua|ra-bomb|acs-)/.test(ha)) return "hid_loucas"; if (/^ele-eq-/.test(ha)) return "mobiliario"; if (/^(ra-)?gas-/.test(ha)) return "gas"; if (/^(ra-)?inc-/.test(ha)) return "incendio"; if (/^(ra-)?clim-/.test(ha)) return "clima";
if (/^ele-/.test(ha) || /^(luminaria|dispositivo_eletrico|equipamento_eletrico)$/.test(ia)) return "ele_pontos"; if (/^hid-/.test(ha) || /^(loucas|aparelho|acessorio_tubo|conexao_tubo)$/.test(ia)) return "hid_loucas";
if (/^(pilar|viga|laje|escada)$/.test(ia)) return "estrutura"; if (ia === "alvenaria") return "paredes"; if (ia === "piso") return "acabamento"; if (W[ia]) return W[ia]; if (/^(mobiliario|planejado|cozinha|banho|lazer|equipamento)$/.test(ia)) return "mobiliario"; return "outros";
}
var _ = [["infra", /^(PLANTIO|EXECUCAO DE (PASSEIO|PAVIMENTO|ESCORAS)|ASSENTAMENTO DE GUIA|ESCAVACAO|REATERRO|ATERRO)/], ["cobertura", /^(TELHAMENTO|TRAMA DE|RUFO|CALHA|CUMEEIRA|SUBCOBERTURA|FABRICACAO E INSTALACAO DE (TESOURA|ESTRUTURA PONTALETADA))/],
["esquadrias", /^(JANELA|PORTA|KIT DE PORTA|GUARDA-CORPO|CORRIMAO|PORTAO|GRADIL)/], ["paredes", /^(ALVENARIA|PAREDE )/],
["acabamento", /^(REVESTIMENTO|ACABAMENTO|FORRO|PISO|CONTRAPISO|CHAPISCO|EMBOCO|MASSA UNICA|REBOCO|PINTURA|APLICACAO (MANUAL|MECANICA) DE (FUNDO|PINTURA|MASSA)|FUNDO SELADOR|TEXTURA|IMPERMEABILIZACAO|PROTECAO MECANICA|RODAPE|SOLEIRA|PEITORIL|CHAPIM)/],
["estrutura", /^(CONCRETAGEM|ARMACAO|MONTAGEM E DESMONTAGEM DE FORMA|FABRICACAO DE FORMA|LASTRO|(VIGA|PILAR|LAJE|ESCADA) )/]];
function $(fa) {
var ga = d(fa).toUpperCase(); if (ga.normalize) ga = ga.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
for (var ha = 0; ha < _.length; ha++) if (_[ha][1].test(ga)) return _[ha][0]; return "outros";
}
function aa(fa, ga) {
var ha = {}; f(fa && fa.elementos).forEach(function (ia) { f(ia.linhas).forEach(function (ja) { var ka = ja.bloco === "demolicao" ? "demolicao" : ia.etapa || "outros"; if (ka === "outros") ka = $(ja.descricao); (ha[ka] = ha[ka] || T(ga)).soma(ia.id, ja); }); });
return U.filter(function (ia) { return ha[ia[0]]; }).map(function (ia) {
var ja = ha[ia[0]].fechar(), ka = { mo: 0, mat: 0, eq: 0, total: 0 }; ja.forEach(function (la) { if (la.status === "ok") Object.keys(ka).forEach(function (ma) { ka[ma] = g(ka[ma] + la.custo[ma]); }); });
return { id: ia[0], nome: ia[1], disciplina: ia[2], porComposicao: ja, custo: ka };
});
}
function ba(fa, ga, ha, ia) {
var ja = j("BimEdit", "./bimedit.js");
var ka = j("BimOpcoes", "./bimopcoes.js"), la = j("BimFases", "./bimfases.js");
if (ka && ka.filtrar && fa && fa.opcoes) fa = ka.filtrar(fa, ia && ia.escolhaOpcoes);
var ma = la && la.paraOrcamento ? la.paraOrcamento(fa, ia) : null, na = fa;
if (ma) fa = ma.estado;
var oa = na;
if (ma && ma.fora && ma.fora.length && Array.isArray(na.familias)) {
var pa = {};
ma.fora.forEach(function (ob) { pa[String(ob.id)] = true; });
oa = {};
Object.keys(na).forEach(function (ob) { oa[ob] = na[ob]; });
oa.familias = na.familias.filter(function (ob) { return !ob || ob.id == null || !pa[String(ob.id)]; });
}
var qa = (ja && ja.vaosDasParedes) ? ja.vaosDasParedes(oa, ga) : {};
var ra = j("BimParam", "./bimparam.js"), sa = null;
if (ra && ra.resolver) sa = ra.resolver(oa, { avaliarFam: typeof ga === "function" ? ga : null, categoriaFam: ia && ia.categoriaFam, niveis: ia && ia.niveis });
function ta(ob) { return sa && sa.porId ? sa.porId[String(ob)] || null : null; }
var ua = [], va = [], wa = T(ia), xa = 0, ya = 0, za = 0, Aa = "outros";
function Ba(ob, pb, qb) {
if (qb && qb.linhas && qb.linhas.some(function (tb) { return tb.status === "fora-escopo"; })) {
var rb = qb.linhas.filter(function (tb) { return tb.status !== "sem-codigo"; }), sb = rb.some(function (tb) { return tb.status === "ok"; });
qb = { linhas: rb, resumo: sb ? y(rb, ia) : null, peso: sb ? qb.peso : false };
}
ua.push({ id: ob, etapa: Aa, rotulo: pb, linhas: qb.linhas, resumo: qb.resumo, peso: qb.peso });
if (qb.peso && qb.peso.ok) { xa += qb.peso.kg; ya++; } else if (qb.peso !== false) za++;
qb.linhas.forEach(function (tb) {
va.push(tb); wa.soma(ob, tb);
});
}
var Ca = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", forro: "Forro", rampa: "Rampa", telhado: "Telhado", borda: "Borda do telhado", fundacao: "Fundação" };
function Da(ob, pb) {
var qb = (Ca[pb] || "Cobertura") + " sem composição";
return { linhas: [{ codigo: "", descricao: qb, unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["dê uma composição à peça em Propriedades › Orçamento"], horas: [], servico: "principal" }],
resumo: null, peso: pb === "forro" ? false : { ok: false, kg: null, motivo: "sem serviço (dê um código à peça)" } };
}
var Ea = {}; f(fa && fa.telhados).forEach(function (ob) { if (ob && ob.id != null && f(ob.servicos).length) Ea[String(ob.id)] = 1; });
f(fa && fa.caixas).forEach(function (ob) {
if (!f(ob.servicos).length && ob.cob && ob.cob.telhado != null && Ea[String(ob.cob.telhado)]) return;
Aa = X(ob);
if (!f(ob.servicos).length) { Ba(ob.id, (ob.tipo || "elemento") + " " + ob.id, Da(ob, ob.tipo)); return; }
Ba(ob.id, (ob.tipo || "elemento") + " " + ob.id, Q(ob, qa[ob.id] ? qa[ob.id].areaVaos : 0, ha, ia, ta(ob.id)));
});
Aa = "acabamento";
var Fa = j("BimPintar", "./bimpintar.js");
var Ga = {};
function Ha(ob) {
if (Ga.hasOwnProperty(ob)) return Ga[ob];
var pb = j("SinapiMapa", "./sinapimapa.js"), qb = null;
if (pb && pb.porClasse && pb.porClasse[ob] && ha && typeof ha.obter === "function") {
pb.porClasse[ob].forEach(function (rb) {
var sb = ha.obter(rb); if (!sb || !l(sb.unidade, "m2")) return;
var tb = e(sb.custoUnitario, e(sb.custoMO) + e(sb.custoMAT) + e(sb.custoEQ));
if (tb > 0 && (!qb || tb > qb.cu)) qb = { codigo: rb, cu: tb };
});
}
return (Ga[ob] = qb);
}
if (Fa && Fa.servicosOrc) Fa.servicosOrc(fa, qa).forEach(function (ob) {
var pb, qb = !ob.codigo && ob.aOrcar ? Ha(ob.servicoTipo === "Pintura" ? "pintura_parede" : "revestimento_parede") : null;
if (qb) {
pb = C(t({ id: ob.id, codigo: qb.codigo, unidade: ob.unidade, quantidade: ob.quantidade, rotulo: ob.rotulo }, ha, ia)); pb.codigoOrigem = "pintura-referencia";
pb.provisorio = { motivo: "PROVISÓRIO — composição de referência " + qb.codigo + " (maior preço público da classe); cotar o material " + ob.material };
(pb.avisos = pb.avisos || []).push(pb.provisorio.motivo);
}
else if (ob.codigo) { pb = C(t({ id: ob.id, codigo: ob.codigo, unidade: ob.unidade, quantidade: ob.quantidade, rotulo: ob.rotulo }, ha, ia)); pb.codigoOrigem = "pintura"; }
else pb = { codigo: "", descricao: (ob.servicoTipo || "Pintura") + " \"" + ob.material + "\" sem composição", unidade: "", unidadeQto: ob.unidade, quantidade: h(ob.quantidade), status: "sem-codigo", horas: [], servico: ob.id,
avisos: [ob.aOrcar ? "a orçar: o sistema ainda não tem composição própria para este acabamento — informe o código na barra de opções do Pintar ou oriente pela regra do orçamento (maior preço público, marcado provisório)"
: "escolha a composição na barra de opções do Pintar (ou pinte de novo a face com o código)"] };
pb.medida = "pintura"; pb.face = ob.face; pb.regiao = ob.regiao; pb.material = ob.material;
if (ob.aOrcar) pb.aOrcar = true;
if (ob.servicoTipo) pb.servicoTipo = ob.servicoTipo;
if (ob.premissa) { pb.premissa = ob.premissa; (pb.avisos = pb.avisos || []).push("Premissa: " + ob.premissa); }
Ba(ob.id, ob.rotulo, { linhas: [pb], resumo: null, peso: false });
});
Aa = "paredes";
var Ia = j("BimGraute", "./bimgraute.js");
if (Ia && Ia.servicosOrc) Ia.servicosOrc(fa, qa).forEach(function (ob) {
var pb;
if (ob.codigo) { pb = C(t({ id: ob.id, codigo: ob.codigo, unidade: ob.unidade, quantidade: ob.quantidade, descricao: ob.descricao, rotulo: ob.rotulo }, ha, ia)); pb.codigoOrigem = ob.origemCodigo === "projeto" ? "projeto" : "graute"; }
else pb = { codigo: "", descricao: ob.rotulo, unidade: "", unidadeQto: ob.unidade, quantidade: h(ob.quantidade), status: "pendente", avisos: [ob.motivo], horas: [], servico: ob.id };
pb.medida = ob.medida;
Ba(ob.id, ob.rotulo, { linhas: [pb], resumo: null, peso: false });
});
Aa = "cobertura";
f(fa && fa.coberturas).forEach(function (ob) {
if (!f(ob.servicos).length) { Ba(ob.id, "cobertura " + ob.id, Da(ob, "cobertura")); return; }
Ba(ob.id, "cobertura " + ob.id, Q(ob, 0, ha, ia, ta(ob.id)));
});
Aa = "acabamento";
f(fa && fa.forros).forEach(function (ob) {
if (!ob || ob.id == null) return;
var pb = "forro " + (d(ob.tipoForro && ob.tipoForro.rotulo) || "") + " " + ob.id;
if (!f(ob.servicos).length) { Ba(ob.id, pb, Da(ob, "forro")); return; }
if (ob.ok === false) {
var qb = "forro sem contorno (" + (f(ob.avisos)[0] || "região não fechada") + "): sem quantidade — pendente";
Ba(ob.id, pb, { linhas: (ja && ja.limparServicos ? ja.limparServicos(ob.servicos) : []).map(function (sb, tb) {
return { codigo: sb.codigo, descricao: "Forro " + ob.id, unidade: "", unidadeQto: (ja.MEDIDAS_ORC || {})[sb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + tb, medida: sb.medida, avisos: [qb] };
}), resumo: null, peso: false });
return;
}
var rb = Q(ob, 0, ha, ia, ta(ob.id)); rb.peso = false;
Ba(ob.id, pb, rb);
});
Aa = "infra";
var Ja = fa && fa.terreno;
function Ka(ob, pb) { return (Math.round(ob * Math.pow(10, pb)) / Math.pow(10, pb)).toFixed(pb).replace(".", ","); }
function La(ob) {
var pb = [], qb = function (zb) { return f(ob.servicos).some(function (Ab) { return Ab && Ab.medida === zb; }); };
function rb(zb, Ab, Bb, Cb, Db, Eb) {
if (!(Cb > 0) || qb(zb)) return;
var Fb = { codigo: "", descricao: Ab, unidade: "", unidadeQto: Bb, quantidade: h(Cb), status: "pendente", avisos: Db, horas: [], servico: zb, medida: zb };
if (Eb) Fb.chave = Eb;
pb.push(Fb);
}
var sb = "escolha a composição em Propriedades da plataforma › Orçamento (candidatos da base SINAPI carregada) — sem composição, pendente";
if (ob.areaTalude != null) {
rb("areaTalude", "Terraplenagem: proteção do talude (área)", "m2", e(ob.areaTalude, 0), ["área de talude medida pela malha (m²); " + sb]);
rb("areaLimpeza", "Terraplenagem: limpeza do terreno (área dentro do pé do talude)", "m2", e(ob.areaLimpeza, 0), [sb]);
if (ob.vegetal && e(ob.vegetal.volume, 0) > 0) rb("vegetal", "Terraplenagem: camada vegetal removida (" + Ka(e(ob.vegetal.espessura, 0), 2) + " m de espessura)", "m3", e(ob.vegetal.volume, 0), ["a base SINAPI não tem composição de camada vegetal em m³ (a de limpeza é em m²): sem candidato, pendente"]);
}
var tb = ob.transporte;
if (tb && tb.quantidade > 0 && tb.chave) {
var ub = tb.unidade === "m3" ? "transporteVol" : "transporteMomento", vb = Ka(tb.dmt_m, 2);
var wb = ["DMT " + vb + " m pelos centros de massa (método declarado no memorial); faixa: " + tb.faixaRotulo + (tb.unidade === "m3" ? "" : "; quantidade = m³ × km (" + Ka(tb.volume, 3) + " m³ × " + Ka(tb.dmt_m / 1000, 4) + " km)"),
"chave estável: escav_carga_transp, dmt_m = " + vb + ", faixa = " + tb.faixa, sb,
"cuidado com a duplicidade: se a composição de escavação do corte já inclui carga e transporte até essa DMT, esta linha não se soma a ela"];
rb(ub, "Terraplenagem: transporte do corte aos aterros (DMT " + vb + " m)", tb.unidade, tb.quantidade, wb, tb.chave);
}
if (tb && tb.botaFora > 1e-6) {
var xb = tb.botaForaDmt_m;
rb("botaFora", "Terraplenagem: bota-fora (sobra de corte)", "m3", tb.botaFora, [xb == null ? "DMT até o bota-fora NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + Ka(xb, 0) + " m — escolha a composição de transporte dessa faixa", sb]);
}
if (tb && tb.emprestimo > 1e-6) {
var yb = tb.emprestimoDmt_m;
rb("emprestimo", "Terraplenagem: empréstimo (aterro a complementar de jazida)", "m3", tb.emprestimo, [yb == null ? "DMT até a jazida NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + Ka(yb, 0) + " m — escolha a composição de transporte dessa faixa", sb]);
}
return pb;
}
if (Ja) {
f(Ja.plataformas).forEach(function (ob) {
if (!ob || ob.id == null) return;
var pb = "plataforma " + (d(ob.nome) || ob.id);
if (!f(ob.servicos).length || ob.ok === false) {
var qb = [];
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (sb) {
var tb = e(ob[sb[0]], 0);
var ub = ob.ok === false ? "plataforma sem terreno medido embaixo (" + (f(ob.avisos)[0] || "sem topossólido") + "): sem quantidade — pendente"
: "escolha a composição de " + sb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente";
if (ob.ok !== false && !(tb > 0)) return;
qb.push({ codigo: "", descricao: sb[1], unidade: "", unidadeQto: "m3", quantidade: h(tb), status: "pendente", avisos: [ub], horas: [], servico: sb[0], medida: sb[0] });
});
if (ob.ok !== false) La(ob).forEach(function (sb) { qb.push(sb); });
if (qb.length) Ba(ob.id, pb, { linhas: qb, resumo: null, peso: false });
return;
}
var rb = Q(ob, 0, ha, ia, ta(ob.id)); rb.peso = false;
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (sb) {
var tb = e(ob[sb[0]], 0);
if (!(tb > 0) || f(ob.servicos).some(function (ub) { return ub && ub.medida === sb[0]; })) return;
rb.linhas.push({ codigo: "", descricao: sb[1], unidade: "", unidadeQto: "m3", quantidade: h(tb), status: "pendente", horas: [], servico: sb[0], medida: sb[0],
avisos: ["escolha a composição de " + sb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente"] });
});
La(ob).forEach(function (sb) { rb.linhas.push(sb); });
Ba(ob.id, pb, rb);
});
[].concat(f(Ja.topos), f(Ja.subregioes), f(Ja.divisas), f(Ja.componentes)).forEach(function (ob) {
if (!ob || ob.id == null || !f(ob.servicos).length) return;
var pb = Q(ob, 0, ha, ia, ta(ob.id)); pb.peso = false;
Ba(ob.id, (d(ob.nome) || ob.tipo) + " " + ob.id, pb);
});
}
var Ma = j("InfViaOps", "./infviaops.js"), Na = (fa && fa.infVias) ? fa : (na && na.infVias ? na : null);
if (Ma && Na) {
var Oa = [];
try {
var Pa = (typeof window !== "undefined" && window.Analitico) || null, Qa = Pa && Pa.carregado && Pa._porCodigo ? Object.keys(Pa._porCodigo).map(function (ob) { return Pa._porCodigo[ob]; }) : null;
Oa = Ma.linhasOrcDe({ infVias: Na.infVias, terreno: fa.terreno || (na && na.terreno) }, Qa);
} catch (ob) { Oa = []; }
if (Oa.length) Ba("infvias", "vias (corredores, interseções e famílias)", { linhas: Oa.map(function (ob) { ob.horas = []; return ob; }), resumo: null, peso: false });
}
var Ra = j("InfCerca", "./infcerca.js"), Sa = (fa && fa.cercas) ? fa.cercas : (na && na.cercas ? na.cercas : null);
if (Ra && Ra.linhasOrc && Sa && Sa.length) {
var Ta = [];
try {
var Ua = (typeof window !== "undefined" && window.Analitico) || null, Va = Ua && Ua.carregado && Ua._porCodigo ? Object.keys(Ua._porCodigo).map(function (ob) { return Ua._porCodigo[ob]; }) : null;
Ta = Ra.linhasOrc(Sa, Va);
} catch (ob) { Ta = []; }
if (Ta.length) Ba("infcercas", "cercas", { linhas: Ta.map(function (ob) { ob.horas = []; return ob; }), resumo: null, peso: false });
}
var Wa = j("InfBueiro", "./infbueiro.js"), Xa = (fa && fa.bueiros) ? fa.bueiros : (na && na.bueiros ? na.bueiros : null);
if (Wa && Wa.linhasOrc && Xa && Xa.length) {
var Ya = [];
try {
var Za = (typeof window !== "undefined" && window.Analitico) || null, _a = Za && Za.carregado && Za._porCodigo ? Object.keys(Za._porCodigo).map(function (ob) { return Za._porCodigo[ob]; }) : null;
Ya = Wa.linhasOrc(Xa, _a);
} catch (ob) { Ya = []; }
if (Ya.length) Ba("infbueiros", "bueiros", { linhas: Ya.map(function (ob) { ob.horas = []; return ob; }), resumo: null, peso: false });
}
[["InfIlum", "./infilum.js", "infIlum", "infilum"], ["InfSinal", "./infsinal.js", "infSinal", "infsinal"]].forEach(function (ob) {
var pb = j(ob[0], ob[1]), qb = (fa && fa[ob[2]]) ? fa : (na && na[ob[2]] ? na : null), rb = [];
if (!pb || !pb.linhasOrcDe || !qb) return;
try {
var sb = (typeof window !== "undefined" && window.Analitico) || null, tb = sb && sb.carregado && sb._porCodigo ? Object.keys(sb._porCodigo).map(function (ub) { return sb._porCodigo[ub]; }) : null;
rb = pb.linhasOrcDe(qb, tb);
} catch (ub) { rb = []; }
if (rb.length) Ba(ob[3], ob[3] === "infilum" ? "iluminação viária" : "sinalização viária", { linhas: rb.map(function (ub) { ub.horas = []; return ub; }), resumo: null, peso: false });
});
[["telhados", "telhado"], ["bordas", "borda"], ["fundacoes", "fundacao"]].forEach(function (ob) {
f(fa && fa[ob[0]]).forEach(function (pb) {
if (!pb || pb.id == null) return;
Aa = W[ob[1]];
var qb = Ca[ob[1]].toLowerCase() + " " + pb.id;
if (!f(pb.servicos).length) {
var rb = Da(pb, ob[1]); if (ob[1] !== "fundacao") rb.peso = false;
if (ob[1] === "borda" && pb.tipoBorda === "testeira" && pb.ok && e(pb.comprimento, 0) > 0 && f(fa && fa.telhados).some(function (ub) { return ub && String(ub.id) === String(pb.telhado) && ub.conjunto; })) {
rb.linhas[0].descricao = "Testeira do conjunto (" + String(Math.round(e(pb.alturaEf, 0) * 1000) / 10).replace(".", ",") + " cm de altura) sem composição";
rb.linhas[0].unidadeQto = "m"; rb.linhas[0].quantidade = e(pb.comprimento, 0); rb.linhas[0].medida = "comprimento";
rb.linhas[0].avisos = ["FORA do total: não há composição para a testeira (o 100327 é rufo de corte de 33 cm e a testeira tem a altura acima mais as dobras, desenvolvimento não conferido); a quantidade está aqui para o orçamentista compor"];
}
Ba(pb.id, qb, rb); return;
}
if (pb.ok === false) {
var sb = Ca[ob[1]].toLowerCase() + " sem geometria (" + (f(pb.avisos)[0] || "confira as Propriedades") + "): sem quantidade — pendente";
Ba(pb.id, qb, { linhas: (ja && ja.limparServicos ? ja.limparServicos(pb.servicos) : []).map(function (ub, vb) {
return { codigo: ub.codigo, descricao: Ca[ob[1]] + " " + pb.id, unidade: "", unidadeQto: (ja.MEDIDAS_ORC || {})[ub.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + vb, medida: ub.medida, avisos: [sb] };
}), resumo: null, peso: false });
return;
}
var tb = Q(pb, 0, ha, ia, ta(pb.id)); if (ob[1] !== "fundacao") tb.peso = false;
if (ob[1] === "fundacao") tb.linhas.forEach(function (ub) {
if ((ub.medida === "aco" || ub.medida === "acoEstacas") && ub.status === "unidade") { ub.status = "pendente"; ub.avisos = ["informe a taxa de aço (kg/m³) " + (ub.medida === "aco" ? "da fundação" : "das estacas") + " em Propriedades — sem ela o aço não tem quantidade"]; }
});
Ba(pb.id, qb, tb);
});
});
f(fa && fa.volumes).forEach(function (ob) {
var pb = "volume " + (ob.categoria || "") + " " + ob.id; Aa = W[ob.categoria] || "outros";
if (!f(ob.servicos).length) { var qb = Da(ob, "volume"); qb.linhas[0].descricao = "Volume (" + (ob.categoria || "genérico") + ") sem composição"; Ba(ob.id, pb, qb); return; }
Ba(ob.id, pb, Q(ob, 0, ha, ia));
});
var $a = j("BimInst", "./biminst.js");
f(fa && fa.familias).forEach(function (ob) {
var pb = typeof ga === "function" ? ga(ob.famId, ob.tipoId, ob.inst) : null;
if (pb && $a && $a.familiaMep && $a.familiaMep(pb, ob)) return;
Aa = Z(ob.famId, (pb && pb.categoria) || (ia && (ia.categoriaFam || ia.categoriaFamFases) ? (ia.categoriaFam || ia.categoriaFamFases)(ob.famId) : ""));
if (!pb) {
Ba(ob.id, "família " + ob.famId, { linhas: [{ codigo: "", descricao: "família \"" + ob.famId + "\" não está na biblioteca deste aparelho", unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["família não carregada"], horas: [], servico: "principal" }], resumo: null, peso: { ok: false, kg: null, motivo: "família não carregada" } });
return;
}
var qb = ia && ia.marmoraria ? G(ob, pb, ia.marmoraria, ia) : null;
if (qb) { Ba(ob.id, qb.rotulo, qb); return; }
Ba(ob.id, (pb.quantitativo && pb.quantitativo.descricao) || ob.famId, F(pb, ha, ia, ob.servicos, ta(ob.id)));
});
Aa = "acabamento";
var ab = j("BimAcabamento", "./bimacabamento.js"), bb = f(fa && fa.ambientes);
if (ab && bb.length) {
var cb = ab.quantidades(oa, { avaliarFam: typeof ga === "function" ? ga : null, vaos: qa, forroDe: ia && ia.forroDe, niveis: ia && ia.niveis });
bb.forEach(function (ob) {
if (!ob || ob.id == null) return;
var pb = S(ob, cb.porId[String(ob.id)], ha, ia, ta(ob.id));
if (pb.linhas.length) Ba(ob.id, "ambiente " + (d(ob.nome) || "Ambiente") + (ob.calc && ob.calc.numeroAuto && !ob.numero ? " " + ob.calc.numeroAuto : (ob.numero ? " " + ob.numero : "")), pb);
});
}
var db = j("BimInst", "./biminst.js");
if (db && db.servicosOrc && fa && fa.instalacoes) db.servicosOrc(fa, ga).forEach(function (ob) {
var pb; Aa = Y(ob);
var qb = null;
if (ob.codigo) { pb = C(t({ id: ob.id, codigo: ob.codigo, unidade: ob.unidade, quantidade: ob.quantidade, descricao: ob.descricao, rotulo: ob.rotulo, semPrecoPendente: !!ob.mercadoSemPrecoId }, ha, ia)); pb.codigoOrigem = "mapa";
if (ob.moDe) { qb = [pb].concat(B(ob, ha, ia)); (pb.avisos = pb.avisos || []).push(ob.observacao); }
else if (ob.moFalta) (pb.avisos = pb.avisos || []).push(ob.moFalta);
else if (/usada como análoga|usada a de esgoto:subcoletor /.test(d(ob.observacao))) (pb.avisos = pb.avisos || []).push(ob.observacao);
if (pb.semPrecoUF && ob.mercadoSemPreco && e(ob.mercadoSemPreco.valor) > 0) {
var rb = ob.mercadoSemPreco, sb = h(ob.quantidade), tb = g(e(rb.valor) * sb);
var ub = { codigo: "REF-MERC:" + rb.id, descricao: ob.rotulo + " — material: " + rb.texto, unidade: (rb.unidade || "UN").toUpperCase(), unidadeQto: ob.unidade, quantidade: sb, status: "ok", horas: [], servico: ob.id,
unitario: g(e(rb.valor)), custo: { mo: 0, mat: tb, eq: 0, total: tb }, codigoOrigem: "mercado", referenciaMercado: rb,
avisos: ["a composição SINAPI " + ob.codigo + " não tem preço publicado nesta UF: o material pela " + rb.texto + " — " + rb.criterio + "; a mão de obra pela própria " + ob.codigo + " (analítico)"] };
ub.provisorio = { motivo: rb.provisorio && rb.motivo ? rb.motivo : "referência de mercado da fita/driver — conferir com o fornecedor" };
if (!ub.provisorio && e(rb.nFontes, 0) === 1) ub.provisorio = { motivo: "1 fonte — conferir" };
qb = [ub, C(z({ id: ob.id, rotulo: ob.rotulo, unidade: ob.unidade, quantidade: ob.quantidade,
moDe: { codigo: ob.codigo, unidade: pb.unidade, descricao: pb.descricao, observacao: "a própria composição " + ob.codigo + ", sem preço de material nesta UF" } }, ha, ia))];
}
else if (pb.semPrecoUF) { pb.faltaMercado = true; pb.avisos.push("a referência de mercado do material (" + ob.mercadoSemPrecoId + ") não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"); } }
else if (ob.referenciaMercado && e(ob.referenciaMercado.valor) > 0) {
var vb = ob.referenciaMercado, wb = h(ob.quantidade), xb = g(e(vb.valor) * wb);
pb = { codigo: "REF-MERC:" + vb.id, descricao: ob.rotulo + " — " + vb.texto, unidade: (vb.unidade || "UN").toUpperCase(), unidadeQto: ob.unidade, quantidade: wb, status: "ok", horas: [], servico: ob.id,
unitario: g(e(vb.valor)), custo: { mo: 0, mat: xb, eq: 0, total: xb }, codigoOrigem: "mercado", referenciaMercado: vb,
avisos: ["sem composição SINAPI (" + ob.motivo + "): " + vb.texto + " — " + vb.criterio] };
if (vb.provisorio) pb.provisorio = { motivo: vb.motivo || "provisório — cotar com o fornecedor" };
if (!pb.provisorio && e(vb.nFontes, 0) === 1) pb.provisorio = { motivo: "1 fonte — conferir" };
if (ob.moDe) qb = [pb].concat(B(ob, ha, ia)); else if (ob.moFalta) pb.avisos.push(ob.moFalta);
}
else pb = { codigo: "", descricao: ob.rotulo, unidade: "", unidadeQto: ob.unidade, quantidade: h(ob.quantidade), status: "pendente", avisos: [ob.motivo], horas: [], servico: ob.id };
if (ob.semPrecoBase) pb.semPrecoBase = true;
Ba(ob.id, ob.rotulo, { linhas: qb || [pb], resumo: null, peso: false });
});
Aa = "ele_fiacao";
var eb = j("EleCircuitos", "./elecircuitos.js");
var fb = j("InstMontagem", "./instmontagem.js");
if (fa && (eb && eb.servicosOrc || fb)) { var gb = []; try { gb = eb && eb.servicosOrc ? eb.servicosOrc(fa, ga) : []; } catch (ob) { gb = []; }
if (fb) { try { gb = gb.concat(fb.extrasEletrica(fa, ga)); } catch (ob) { } }
gb.forEach(function (ob) {
var pb;
if (ob.codigo) { pb = C(t({ id: ob.id, codigo: ob.codigo, unidade: ob.unidade, quantidade: ob.quantidade, rotulo: ob.rotulo }, ha, ia)); pb.codigoOrigem = "eletrica"; if (ob.observacao) (pb.avisos = pb.avisos || []).push(ob.observacao);
if (ob.provisorio || /provisório/.test(d(ob.observacao))) pb.provisorio = { motivo: ob.observacao || "provisório — cotar com o fornecedor" }; }
else pb = { codigo: "", descricao: ob.rotulo, unidade: "", unidadeQto: ob.unidade, quantidade: h(ob.quantidade), status: "pendente", avisos: [ob.motivo], horas: [], servico: ob.id };
Ba(ob.id, ob.rotulo, { linhas: [pb], resumo: null, peso: false });
});
}
if (ma) {
var hb = ia && (ia.categoriaFamFases || ia.categoriaFam);
ma.demolir.forEach(function (ob) {
var pb = la.servicoDemolicao(ob, ma.mapa), qb = pb.rotulo || ("Demolição — " + ob.rotulo), rb, sb = null;
if (pb.codigo && pb.medida !== "un") {
var tb = ob.origem === "familia" && ra && ra.resolver && hb ? ra.resolver({ caixas: [], coberturas: [], familias: [ob.el] }, { avaliarFam: typeof ga === "function" ? ga : null, categoriaFam: hb }).porId[String(ob.id)] : ta(ob.id);
sb = tb && ra && ra.quantidade ? ra.quantidade(tb, pb.medida) : null;
}
if (!pb.codigo) rb = { codigo: "", descricao: qb + " (" + ob.rotulo + ")", unidade: "", unidadeQto: (ja && ja.MEDIDAS_ORC || {})[pb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao", avisos: [pb.motivo] };
else if (pb.medida !== "un" && !sb) rb = { codigo: pb.codigo, descricao: qb + " (" + ob.rotulo + ")", unidade: "", unidadeQto: (ja && ja.MEDIDAS_ORC || {})[pb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao",
avisos: ["a medida \"" + pb.medida + "\" não existe para " + ob.rotulo + " no registro de parâmetros — pendente"] };
else {
rb = C(t({ id: "demolicao", codigo: pb.codigo, unidade: sb ? sb.def.un : "un", quantidade: sb ? (sb.valorOrc != null ? sb.valorOrc : sb.valor) : 1, rotulo: qb }, ha, ia));
if (sb) { rb.param = sb.def.id; rb.paramNome = sb.def.nome; }
}
rb.bloco = "demolicao"; rb.medida = pb.medida; rb.codigoOrigem = pb.fonte || "mapa"; rb.fase = ma.fase; rb.statusFase = ob.status;
Ba(ob.id, qb + " — " + ob.rotulo, { linhas: [rb], resumo: y([rb], ia), peso: false });
});
var ib = na && na.fases && na.fases.reforma ? j("BimConstruirDemolir", "./bimconstruirdemolir.js") : null;
if (ib) ib.servicosOrc(na, { avaliarFam: typeof ga === "function" ? ga : null, vaos: qa, forroDe: ia && ia.forroDe, niveis: ia && ia.niveis }).forEach(function (ob) {
var pb;
if (ob.codigo) pb = C(t({ id: "demolicao", codigo: ob.codigo, unidade: ob.unidade, quantidade: ob.quantidade, rotulo: ob.rotulo }, ha, ia));
else pb = { codigo: "", descricao: ob.rotulo, unidade: "", unidadeQto: ob.unidade, quantidade: h(ob.quantidade), status: "pendente", horas: [], servico: "demolicao", avisos: [ob.motivo] };
pb.bloco = "demolicao"; pb.medida = "area"; pb.codigoOrigem = "mapa"; pb.fase = ma.fase; pb.statusFase = "existente";
Ba(ob.id, ob.rotulo, { linhas: [pb], resumo: y([pb], ia), peso: false });
});
}
var jb = wa.fechar();
var kb = jb.filter(function (ob) { return ob.status === "ok"; });
var lb = y(kb.map(function (ob) { return { status: "ok", custo: ob.custo, duracaoDias: ob.duracaoDias, horas: ob.horas }; }), ia);
var mb = {
porComposicao: jb, elementos: ua, resumo: lb,
peso: { kg: g(xa), comPeso: ya, semPeso: za },
pendencias: jb.filter(function (ob) { return ob.status !== "ok" && ob.status !== "fora-escopo"; }),
foraEscopo: jb.filter(function (ob) { return ob.status === "fora-escopo"; }),
pendenciasPreco: jb.filter(function (ob) { return ob.status === "ok" && ob.provisorio; })
};
if (ma) {
var nb = function (ob) { return g(kb.filter(function (pb) { return (pb.bloco || "construcao") === ob; }).reduce(function (pb, qb) { return pb + qb.custo.total; }, 0)); };
mb.fases = { fase: ma.fase, lista: ma.lista, n: ma.n, avisos: ma.avisos,
construcao: nb("construcao"), demolicao: nb("demolicao"),
demolidos: ma.demolir.map(function (ob) { return ob.id; }),
existentes: ma.existentes.map(function (ob) { return { id: ob.id, rotulo: ob.rotulo }; }),
fora: ma.fora.map(function (ob) { return { id: ob.id, rotulo: ob.rotulo, status: ob.status }; }) };
}
if (na && na.opcoesEscolha) mb.opcoes = na.opcoesEscolha;
return mb;
}
function ca(fa, ga, ha) {
return {
obter: function (ia) {
var ja = fa && fa.obter ? fa.obter(ia) : null;
if (!ja && ha && ha.obter && /^PROP-/i.test(String(ia))) { var ka = ha.obter(ia); if (ka) { var la = {}; Object.keys(ka).forEach(function (ya) { la[ya] = ka[ya]; }); la._precoFonte = "propria"; return la; } }
if (!ja) {
var ma = ga && ga.obter ? ga.obter(ia) : null, na = null;
if (ma && /insumo/i.test(String(ma.tipo || ma.tipoItem || "")) && e(ma.custoUnitario, 0) > 0) na = { descricao: ma.descricao, unidade: ma.unidade, custoUnitario: e(ma.custoUnitario, 0), categoria: ma.categoria, origem: "sintético da UF" };
else if (fa && fa.insumo) { var oa = fa.insumo(ia); if (oa && e(oa.custoUnitario, 0) > 0) na = { descricao: oa.descricao, unidade: oa.unidade, custoUnitario: e(oa.custoUnitario, 0), categoria: oa.categoria, origem: oa.origemPreco === "SP" ? "analítico (preço de SP atribuído pela CAIXA)" : "analítico" }; }
if (!na) return null;
var pa = String(na.categoria || "").toUpperCase(), qa = na.custoUnitario, ra = /M[ÃA]O/.test(pa) ? qa : 0, sa = /EQUIP/.test(pa) ? qa : 0;
return { codigo: String(ia), descricao: na.descricao, unidade: na.unidade, custoUnitario: qa, custoMO: ra, custoMAT: ra || sa ? 0 : qa, custoEQ: sa, insumos: [], tipoItem: "insumo",
_precoFonte: "insumo", _precoAviso: "insumo SINAPI " + ia + " (não é composição): só o fornecimento, pelo preço do insumo (" + na.origem + ")" };
}
var ta = ga && ga.obter ? ga.obter(ia) : null, ua = ta ? e(ta.custoUnitario, NaN) : NaN;
if (!ta && ga && typeof ga.obterSemPreco === "function" && ga.obterSemPreco(ia)) {
var va = {}; Object.keys(ja).forEach(function (ya) { va[ya] = ja[ya]; }); va._semPrecoUF = true; return va;
}
if (!ta || !isFinite(ua) || Math.abs(ua - e(ja.custoUnitario)) < 0.005) return ja;
var wa = e(ja.custoMO) + e(ja.custoMAT) + e(ja.custoEQ), xa = {};
Object.keys(ja).forEach(function (ya) { xa[ya] = ja[ya]; });
xa.custoUnitario = ua;
xa.custoMO = wa > 0 ? ua * e(ja.custoMO) / wa : 0; xa.custoMAT = wa > 0 ? ua * e(ja.custoMAT) / wa : ua; xa.custoEQ = wa > 0 ? ua * e(ja.custoEQ) / wa : 0;
xa._precoFonte = "sintetica";
if (Math.abs(ua - e(ja.custoUnitario)) > 0.005 * Math.max(Math.abs(ua), 0.01))
xa._precoAviso = "preço da base do orçamento (" + g(ua) + ") difere do analítico (" + g(ja.custoUnitario) + ") em mais de 0,5%: MO/MAT/EQ na proporção do analítico — confira a competência das duas bases";
return xa;
}
};
}
function da(fa, ga) {
ga = ga || {};
if (ga.porDisciplina) {
var ha = { nome: ga.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: [], fora: [], foraEscopo: [], etapas: [] };
aa(fa, ga.opcoes).forEach(function (la) {
if (ga.disciplinas && ga.disciplinas.indexOf(la.disciplina) < 0) return;
var ma = da({ porComposicao: la.porComposicao }, {}); ma.itens.forEach(function (na) { na.etapa = la.nome; });
if (ma.itens.length) ha.etapas.push({ id: la.id, nome: la.nome, disciplina: la.disciplina, custo: la.custo, itens: ma.itens.length });
ha.itens = ha.itens.concat(ma.itens); ha.fora = ha.fora.concat(ma.fora); ha.foraEscopo = ha.foraEscopo.concat(ma.foraEscopo);
});
return ha;
}
var ia = [], ja = [], ka = [];
f(fa && fa.porComposicao).forEach(function (la) {
if (la.status === "ok" && la.quantidade > 0) {
var ma = { codigo: la.codigo, descricao: la.descricao, unidade: la.unidade, quantidade: h(la.quantidade), elementos: la.elementos.slice() };
if (la.bloco === "demolicao") ma.bloco = "demolicao";
if (/^REF-MERC:/.test(String(la.codigo)) && la.custo && la.quantidade > 0) ma.mercado = { custoUnitario: g(la.custo.total / la.quantidade), baseFonte: "MERCADO" };
if (/^MO-ANAL:/.test(String(la.codigo)) && la.custo && la.quantidade > 0) ma.mercado = { custoUnitario: g(la.custo.total / la.quantidade), custoMO: g(la.custo.mo / la.quantidade), baseFonte: "SINAPI-MO" };
if (ma.mercado && la.provisorio) ma.mercado.provisorio = { motivo: la.provisorio.motivo };
if (/^MARM:/.test(String(la.codigo)) && la.custo && la.quantidade > 0) ma.mercado = { custoUnitario: g(la.custo.total / la.quantidade), baseFonte: "MARMORARIA" };
if (la.estimativa) { ma.estimativa = { motivo: la.estimativa }; ma.descricao = d(ma.descricao) + " — " + la.estimativa; }
ia.push(ma);
}
else if (la.semPrecoBase && la.status === "pendente" && la.quantidade > 0) {
ia.push({ codigo: "", descricao: la.descricao + " (sem composição SINAPI)", unidade: la.unidade, quantidade: h(la.quantidade), elementos: la.elementos.slice(),
semPreco: { motivo: (la.avisos || [])[0] || "sem composição SINAPI" } });
}
else if (la.status === "fora-escopo") ka.push({ codigo: la.codigo, descricao: la.descricao, status: la.status, quantidade: la.quantidade, motivo: (la.avisos || [])[0] || "fora do escopo da obra", elementos: la.elementos.slice() });
else ja.push({ codigo: la.codigo, descricao: la.descricao, status: la.status, quantidade: la.quantidade, motivo: (la.avisos || [])[0] || (la.status === "ok" ? "quantidade zero" : la.status), elementos: la.elementos.slice() });
});
return { nome: ga.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: ia, fora: ja, foraEscopo: ka };
}
var ea = {
VERSAO: 1,
unidadeChave: k, mesmaUnidade: l, funcaoDe: m, chaveFuncao: n,
orcar: t, linhaMoAnaloga: z, daFamilia: F, daMarmoraria: G, daElemento: Q, daAmbiente: S, doModelo: ba, resumir: y,
medidasDaCategoria: O, pecaRegistro: N,
volumeSolido: u, pesoSolidos: w, pesoPorDescricao: x,
baseComPreco: ca, paraOrcamento: da, porDisciplina: aa, etapaFamilia: Z, etapaInst: Y, etapaServico: $
};
a.OrcModelo = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
