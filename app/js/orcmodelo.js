/*RA:5a5d0caaf0021f9f1575d31d42af16f7:439ec74750f89f2a033fddd34991c495*/
(function (a) {
"use strict";
var b = 9.80665;
var c = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;
function d(ia) { return ia == null ? "" : String(ia).trim(); }
function e(ia, ja) { var ka = Number(ia); return isFinite(ka) ? ka : (ja == null ? 0 : ja); }
function f(ia) { return Array.isArray(ia) ? ia : []; }
function g(ia) { return Math.round((e(ia) + 1e-9) * 100) / 100; }
function h(ia) { return Math.round(e(ia) * 10000) / 10000; }
function i(ia) { return d(ia).normalize ? d(ia).normalize("NFD").replace(/[̀-ͯ]/g, "") : d(ia); }
function j(ia, ja) {
if (a[ia]) return a[ia];
if (typeof require === "function") { try { return require(ja); } catch (ka) {} }
return null;
}
function k(ia) {
var ja = a.Util;
if (ja && typeof ja.unidadeChave === "function") return ja.unidadeChave(ia);
var ka = i(ia).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
if (ka === "und" || ka === "unid" || ka === "uni" || ka === "unidade") return "un";
if (ka === "hora" || ka === "hr") return "h";
return ka;
}
function l(ia, ja) { return !!d(ia) && k(ia) === k(ja); }
function m(ia) {
var ja = d(ia).toUpperCase().replace(c, "").replace(/\s+/g, " ").trim();
if (!ja) return "Mão de obra";
return ja.charAt(0) + ja.slice(1).toLowerCase();
}
function n(ia) { return i(ia).toUpperCase().replace(/\s+/g, " ").trim(); }
function o(ia) {
return ia && (ia.tipoInsumo === "mao_obra" || c.test(d(ia.descricao).toUpperCase()) || (ia.tipo === "INSUMO" && ia.categoria === "MO"));
}
function p(ia, ja, ka, la, ma, na, oa, pa) {
f(ia && ia.insumos).forEach(function (qa) {
var ra = e(qa.coeficiente, 0);
if (!(ra > 0)) return;
if (o(qa)) {
var sa = m(qa.descricao), ta = n(sa);
if (k(qa.unidade) !== "h") {
var ua = "mão de obra em " + d(qa.unidade) + " não vira horas: " + sa + (oa ? " (dentro de " + oa + ")" : "");
if (ma.indexOf(ua) < 0) ma.push(ua);
return;
}
var va = la[ta] || (la[ta] = { funcao: sa, h: 0, direta: 0, via: {} });
va.h += ra * ja;
if (oa) va.via[oa] = 1; else va.direta += ra * ja;
return;
}
if (qa.tipo !== "COMPOSICAO") return;
var wa = d(qa.codigo);
if (na[wa] || pa > 8) return;
var xa = ka && typeof ka.obter === "function" ? ka.obter(wa) : null;
if (!xa) {
var ya = "subcomposição " + wa + " não está na base analítica: a mão de obra dela não foi contada";
if (ma.indexOf(ya) < 0) ma.push(ya);
return;
}
na[wa] = 1;
p(xa, ja * ra, ka, la, ma, na, oa || wa, pa + 1);
delete na[wa];
});
}
function q(ia, ja) {
var ka = (ia && ia.equipe) || {}, la = null;
Object.keys(ka).forEach(function (ma) { if (n(ma) === ja) la = e(ka[ma], 0); });
return la > 0 ? la : 1;
}
function r(ia) { var ja = e(ia && ia.horasDia, 8); return ja > 0 && ja <= 24 ? ja : 8; }
function s(ia, ja) {
var ka = r(ja), la = [], ma = null, na = 0, oa = 0;
Object.keys(ia).forEach(function (pa) {
var qa = ia[pa], ra = q(ja, pa), sa = qa.h / (ra * ka);
oa += qa.h;
la.push({ funcao: qa.funcao, chave: pa, h: g(qa.h), direta: g(qa.direta), via: Object.keys(qa.via || {}), pessoas: ra, dias: g(sa) });
if (sa > na + 1e-12) { na = sa; ma = qa.funcao; }
});
la.sort(function (pa, qa) { return qa.h - pa.h || pa.funcao.localeCompare(qa.funcao); });
return { horas: la, horasTotal: g(oa), duracaoDias: g(na), funcaoCritica: ma, horasDia: ka };
}
function t(ia, ja, ka) {
ia = ia || {};
var la = d(ia.codigo), ma = e(ia.quantidade, 0), na = d(ia.unidade);
var oa = { codigo: la, descricao: d(ia.descricao), unidade: "", unidadeQto: na, quantidade: h(ma), status: "ok",
custo: null, unitario: null, horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [],
servico: ia.id || null, rotulo: d(ia.rotulo) };
if (!la) { oa.status = "sem-codigo"; oa.avisos.push("sem código de composição: não entra no orçamento"); return oa; }
if (/^FORA-ESCOPO$/i.test(la)) {
oa.codigo = "FORA-ESCOPO"; oa.status = "fora-escopo"; oa.unidade = na || "UN"; oa.custo = null; oa.unitario = null;
oa.motivo = d(ia.rotulo) || "fora do escopo da obra";
oa.descricao = "Fora do escopo da obra — " + oa.motivo;
oa.avisos.push("fora do escopo da obra: " + oa.motivo);
return oa;
}
if (!ja || typeof ja.obter !== "function") { oa.status = "sem-base"; oa.avisos.push("a base analítica não está carregada"); return oa; }
var pa = ja.obter(la);
if (!pa) { oa.status = "pendente"; oa.avisos.push("o código " + la + " não existe na base analítica carregada — pendente (nunca se inventa composição)"); return oa; }
oa.descricao = d(pa.descricao) || oa.descricao;
oa.unidade = d(pa.unidade);
oa.grupo = d(pa.grupo);
if (!l(pa.unidade, na)) {
oa.status = "unidade";
oa.avisos.push("a composição " + la + " é em " + d(pa.unidade) + " e a quantidade do modelo é em " + (na || "(sem unidade)") + " — não converto: escolha outra composição ou outra medida");
return oa;
}
if (pa._semPrecoUF && ia.semPrecoPendente) {
oa.status = "pendente"; oa.semPrecoUF = true;
oa.avisos.push("a composição " + la + " não tem preço publicado pela CAIXA nesta UF (o analítico só traz a mão de obra; o material sai com preço zero) — pendente: cote o fornecimento");
return oa;
}
if (!(ma > 0)) oa.avisos.push("quantidade zero: confira as medidas da peça");
var qa = e(pa.custoMO), ra = e(pa.custoMAT), sa = e(pa.custoEQ), ta = e(pa.custoUnitario, qa + ra + sa);
oa.unitario = { mo: qa, mat: ra, eq: sa, total: ta };
oa.custo = { mo: qa * ma, mat: ra * ma, eq: sa * ma, total: ta * ma };
if (pa._precoAviso) oa.avisos.push(pa._precoAviso);
var ua = {};
p(pa, ma, ja, ua, oa.avisos, (function () { var wa = {}; wa[la] = 1; return wa; })(), "", 0);
var va = s(ua, ka);
oa.horas = va.horas; oa.horasTotal = va.horasTotal; oa.duracaoDias = va.duracaoDias; oa.funcaoCritica = va.funcaoCritica;
return oa;
}
function u(ia) {
if (!ia) return 0;
if (ia.forma === "caixa") return e(ia.dx) * e(ia.dy) * e(ia.dz);
if (ia.forma === "cilindro") return Math.PI * e(ia.raio) * e(ia.raio) * e(ia.altura);
var ja = f(ia.contorno), ka = 0;
for (var la = 0; la < ja.length; la++) { var ma = ja[la], na = ja[(la + 1) % ja.length]; ka += e(ma[0]) * e(na[1]) - e(na[0]) * e(ma[1]); }
return Math.abs(ka) / 2 * e(ia.altura);
}
function v(ia) {
var ja = j("BimPeso", "./bimpeso.js");
if (!ja || !ja.casarMaterial) return null;
return ja.casarMaterial(ia);
}
function w(ia) {
var ja = [], ka = {}, la = 0, ma = 0;
f(ia).forEach(function (oa) {
var pa = u(oa); if (!(pa > 0)) return;
ma++;
var qa = d(oa.material) || "(sem material)", ra = d(oa.material) ? v(oa.material) : null;
if (!ra) { if (ja.indexOf(qa) < 0) ja.push(qa); return; }
var sa = ka[ra.id] || (ka[ra.id] = { material: qa, entrada: ra.id, kNm3: ra.kNm3, ref: ra.ref, volume: 0, kN: 0 });
sa.volume += pa; sa.kN += pa * ra.kNm3; la += pa * ra.kNm3;
});
if (!ma) return { ok: false, motivo: "a peça não tem volume", kg: null, kN: null, porMaterial: [] };
var na = Object.keys(ka).map(function (oa) { var pa = ka[oa]; return { material: pa.material, entrada: pa.entrada, kNm3: pa.kNm3, ref: pa.ref, volume: h(pa.volume), kg: g(pa.kN * 1000 / b) }; });
if (ja.length) return { ok: false, motivo: "material sem peso específico na NBR 6120: " + ja.join(", ") + " (informe o material com a espécie/tipo)", kg: null, kN: null, porMaterial: na };
return { ok: true, kg: g(la * 1000 / b), kN: h(la), porMaterial: na, motivo: "" };
}
function x(ia, ja, ka) {
var la = e(ia, 0);
if (!(la > 0)) return { ok: false, motivo: "sem volume", kg: null };
if (ka && !/^(alvenaria|concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ka)) return { ok: false, motivo: "o serviço principal não é de volume (" + ka + "): o peso da peça não sai dele", kg: null };
if (!ka && !/^(ALVENARIA|CONCRETAGEM|CONCRETO)/i.test(d(ja))) return { ok: false, motivo: "o serviço principal não é de alvenaria nem de concreto: o peso da peça não sai dele", kg: null };
var ma = ka ? /^(concreto|parede_concreto|fundacao_concreto|premoldado)/.test(ka) : /^CONCRETAGEM/i.test(d(ja));
var na = v(ma ? "Concreto armado" : ja);
if (!na) return { ok: false, motivo: "a descrição do serviço não casa com material da NBR 6120", kg: null };
var oa = la * na.kNm3;
return { ok: true, kg: g(oa * 1000 / b), kN: h(oa), porMaterial: [{ material: na.nome, entrada: na.id, kNm3: na.kNm3, ref: na.ref, volume: h(la), kg: g(oa * 1000 / b) }], motivo: "" };
}
function y(ia, ja) {
var ka = { mo: 0, mat: 0, eq: 0, total: 0 }, la = {}, ma = 0, na = 0, oa = [];
f(ia).forEach(function (qa) {
if (qa.status !== "ok") { oa.push(qa); return; }
na++;
ka.mo += qa.custo.mo; ka.mat += qa.custo.mat; ka.eq += qa.custo.eq; ka.total += qa.custo.total;
ma += e(qa.duracaoDias);
f(qa.horas).forEach(function (ra) {
var sa = la[ra.chave] || (la[ra.chave] = { funcao: ra.funcao, h: 0, direta: 0, via: {} });
sa.h += e(ra.h); sa.direta += e(ra.direta); f(ra.via).forEach(function (ta) { sa.via[ta] = 1; });
});
});
var pa = s(la, ja);
return { custo: { mo: g(ka.mo), mat: g(ka.mat), eq: g(ka.eq), total: g(ka.total) }, horas: pa.horas, horasTotal: pa.horasTotal,
prazoParaleloDias: pa.duracaoDias, funcaoCritica: pa.funcaoCritica, prazoSequencialDias: g(ma), horasDia: pa.horasDia,
linhasOk: na, problemas: oa.length };
}
function z(ia, ja, ka) {
var la = ia.moDe, ma = h(e(ia.quantidade, 0));
var na = t({ id: ia.id, codigo: la.codigo, unidade: la.unidade || "UN", quantidade: ma, descricao: la.descricao, rotulo: ia.rotulo }, ja, ka);
if (na.status !== "ok" || !na.unitario) return { codigo: "", descricao: "Mão de obra de instalação — " + d(ia.rotulo), unidade: "", unidadeQto: ia.unidade, quantidade: ma, status: "pendente", horas: [], servico: ia.id,
avisos: [(la.unidade ? "instalação: a mão de obra da composição " + la.codigo + " não saiu da base carregada (" + (na.status || "?") + ")" : "instalação: a composição análoga " + la.codigo + " (" + d(la.observacao) + ") não está na base carregada") + " — só o material entra; confira a mão de obra"] };
var oa = e(na.unitario.mo, 0);
return { codigo: "MO-ANAL:" + la.codigo, descricao: "Mão de obra de instalação pela composição SINAPI " + la.codigo + (la.unidade ? "" : " (peça análoga)") + " — " + d(na.descricao), unidade: la.unidade || "UN", unidadeQto: ia.unidade, quantidade: ma, status: "ok",
horas: na.horas, horasTotal: na.horasTotal, duracaoDias: na.duracaoDias, funcaoCritica: na.funcaoCritica, servico: ia.id, unitario: { mo: oa, mat: 0, eq: 0, total: oa }, custo: { mo: oa * ma, mat: 0, eq: 0, total: oa * ma },
codigoOrigem: "mo-analoga", moAnaloga: la, avisos: ["instalação de " + d(ia.rotulo) + ": só a mão de obra da composição " + la.codigo + " (" + d(la.observacao) + "); o material está na linha da peça"] };
}
function A(ia, ja) {
var ka = ia.moDe, la = [];
if (!ka || !f(ka.insumos).length || !ja || typeof ja.obter !== "function") return la;
var ma = ja.obter(ka.codigo); if (!ma) return la;
f(ka.insumos).forEach(function (na) { f(ma.insumos).forEach(function (oa) {
if (String(oa.codigo) !== String(na)) return;
var pa = h(e(ia.quantidade, 0) * e(oa.coeficiente, 1)), qa = e(oa.custoUnitario, 0);
la.push({ codigo: "INS-ANAL:" + na, descricao: "Material de fixação pela composição SINAPI " + ka.codigo + " — " + d(oa.descricao), unidade: d(oa.unidade) || "UN", unidadeQto: ia.unidade, quantidade: pa, status: "ok", horas: [], horasTotal: 0, duracaoDias: 0, servico: ia.id,
unitario: { mo: 0, mat: qa, eq: 0, total: qa }, custo: { mo: 0, mat: qa * pa, eq: 0, total: qa * pa }, codigoOrigem: "insumo-analogo", avisos: ["fixação de " + d(ia.rotulo) + ": insumo " + na + " da composição " + ka.codigo + " (" + d(ka.observacao) + ")"] });
}); });
return la;
}
function B(ia, ja, ka) { return [C(z(ia, ja, ka))].concat(A(ia, ja).map(C)); }
function C(ia) {
if (ia.custo) ia.custo = { mo: g(ia.custo.mo), mat: g(ia.custo.mat), eq: g(ia.custo.eq), total: g(ia.custo.total) };
return ia;
}
function D(ia) {
var ja = /\(([^)]*)\)/.exec(ia || ""), ka = ja ? ja[1] : "";
if (/sob consulta/i.test(ka)) return "fabricante " + ka + ", sem preço público; valor = o maior preço de varejo lido da categoria";
return "peça sem preço público; valor = o maior preço lido na categoria" + (ka ? " (" + ka + ")" : "");
}
function E(ia, ja, ka, la, ma) {
var na = j("HidPrecoMercado", "./hidprecomercado.js"), oa = h(e(ka.quantidade, 1)), pa = d(ia.tipo && ia.tipo.nome), qa = e(ja.Ref_acab_qtd, 0);
var ra = [{ id: d(ja.Ref_mercado), n: 1, acab: false }];
if (d(ja.Ref_acab) && qa > 0) ra.push({ id: d(ja.Ref_acab), n: qa, acab: true });
var sa = ra.map(function (va) { return na && na.ref ? na.ref(va.id) : null; });
if (sa.some(function (va) { return !va; })) {
var ta = { codigo: "", descricao: d(ka.descricao) + " — " + pa, unidade: "", unidadeQto: ka.unidade, quantidade: oa, status: "pendente", horas: [], servico: "principal",
avisos: [na ? "a referência de mercado desta peça não está na tabela: cotar" : "a referência de mercado desta peça não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"] };
if (!na) ta.faltaMercado = true;
return [ta];
}
var ua = ra.map(function (va, wa) {
var xa = sa[wa], ya = h(oa * va.n), za = va.acab && va.n > 1;
var Aa = xa.estimativa ? "ESTIMATIVA: " + d(xa.nota) : d(xa.texto) + (xa.nFontes === 1 ? " — 1 fonte, conferir" : "");
var Ba = !va.acab ? "Misturador de embutir, bruto " + d(ja.Codigo) + " (" + pa + ") — " + Aa
: (za ? "Acabamento para registro " + d(xa.fabricante) + " " + d(xa.modelo) + " " + d(xa.codigoFabricante) + ", " + va.n + " por misturador de embutir — acabamento de referência — troque pela linha escolhida — " + Aa
: "Acabamento do misturador de embutir " + d(ja.Codigo) + " (" + d(xa.fabricante) + " " + d(xa.modelo) + " " + d(xa.codigoFabricante) + ") — " + Aa);
var Ca = g(e(xa.valor) * ya), Da = {}; Object.keys(xa).forEach(function (Fa) { Da[Fa] = xa[Fa]; }); Da.texto = Aa;
var Ea = { codigo: "REF-MERC:" + xa.id, descricao: Ba, unidade: (d(xa.unidade) || "UN").toUpperCase(), unidadeQto: ka.unidade, quantidade: ya, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(e(xa.valor)), custo: { mo: 0, mat: Ca, eq: 0, total: Ca }, codigoOrigem: "mercado", referenciaMercado: Da, rotulo: va.acab ? "Acabamento do misturador" : "Fornecimento do misturador",
avisos: ["sem composição SINAPI: " + Aa + " — " + d(xa.criterio)] };
if (za) Ea.provisorio = { motivo: "acabamento de referência — troque pela linha escolhida" };
else if (xa.estimativa) Ea.provisorio = { motivo: Aa };
else if (e(xa.nFontes, 0) === 1) Ea.provisorio = { motivo: "1 fonte — conferir" };
return Ea;
});
if (d(ja.Mo_composicao)) ua.push(C(z({ id: "principal", rotulo: "Instalação do misturador de embutir", unidade: ka.unidade, quantidade: oa,
moDe: { codigo: d(ja.Mo_composicao), unidade: "UN", descricao: "misturador monocomando de chuveiro", observacao: "a composição do misturador de chuveiro, a mais próxima: só a mão de obra" } }, la, ma)));
return ua;
}
function F(ia, ja, ka, la) {
var ma = (ka && ka.tipo && ka.tipo.id) || la, na = ia.tipoReal && ka && ka.valores ? ia.tipoReal(ja, ma, ka.valores) : null, oa = ia.linha(ja, na ? na.id : ma);
if (oa && na && !na.exato) oa.outraMedida = { nome: na.nome, desenhada: na.desenhada };
return oa;
}
function G(ia, ja, ka) {
if (!ja.outraMedida || ia.status !== "ok" || k(ka) !== "un") return;
var la = "medida sem preço próprio (" + ja.outraMedida.desenhada + "): entrou o preço do tamanho mais próximo, " + ja.outraMedida.nome;
ia.avisos.push(la); ia.provisorio = { motivo: ia.provisorio ? ia.provisorio.motivo + "; " + la : la };
}
function H(ia, ja, ka, la, ma) {
if (!ia || !ia.quantitativo) return { linhas: [], resumo: y([], ka), peso: { ok: false, motivo: "família não avaliada", kg: null } };
var na = ia.quantitativo, oa = [];
var pa = j("BimParam", "./bimparam.js"), qa = ma && pa && pa.quantidade ? pa.quantidade(ma, "quantidade") : null;
if (qa) {
var ra = ma.porId && ma.porId.RA_FAM_UNIDADE ? ma.porId.RA_FAM_UNIDADE.valor : na.unidade, sa = {};
Object.keys(na).forEach(function (Wa) { sa[Wa] = na[Wa]; });
sa.quantidade = qa.valorOrc != null ? qa.valorOrc : qa.valor; sa.unidade = ra; sa.param = qa.def.id; na = sa;
}
var ta = {}, ua = [];
f(la).forEach(function (Wa) {
var Xa = /^servico:(.+)$/.exec(d(Wa.medida));
if (Xa) ta[Xa[1].toLowerCase()] = Wa; else ua.push(Wa);
});
if (na.ambientacao === true && !f(la).length) return { linhas: [], resumo: y([], ka), peso: { ok: false, motivo: "ambientação: fora do orçamento", kg: null } };
function va(Wa) { return f(Wa).length > 0 && f(la).some(function (Xa) { return f(Wa).indexOf(d(Xa.codigo)) >= 0 && e(Xa.fator, 1) > 0 && wa(Xa.codigo); }); }
function wa(Wa) { return t({ id: "eq", codigo: d(Wa), unidade: na.unidade, quantidade: 1 }, ja, ka).status === "ok"; }
var xa = va(na.equivale);
oa.push(t({ id: "principal", codigo: xa ? "" : na.codigo, unidade: na.unidade, quantidade: na.quantidade, descricao: na.descricao, rotulo: "Quantitativo da família" }, ja, ka));
oa[0].codigoOrigem = na.codigoOrigem || "";
if (na.param) oa[0].param = na.param;
var ya = ia.valores || {}, za = e(ya.Preco_unitario, 0);
if (oa[0].status === "sem-codigo" && za > 0 && d(ya.Fonte_preco) && d(ya.Peca_catalogo) && k(na.unidade) === "un") {
var Aa = d(ya.Peca_catalogo), Ba = h(e(na.quantidade, 1)), Ca = g(za * Ba);
var Da = d(ya.Fonte_preco).replace(/\s*-?\s*DUVIDAS[-A-Z_]*/gi, "").trim();
var Ea = Da + (d(ya.Data_preco) && Da.indexOf(d(ya.Data_preco)) < 0 ? " (" + d(ya.Data_preco) + ")" : "");
var Fa = ya.Preco_provisorio === true || /^\s*provis/i.test(d(ya.Fonte_preco));
var Ga = Fa ? (d(ya.Motivo_preco) || D(d(ya.Fonte_preco))) : "";
var Ha = { id: "MOB:" + Aa, valor: za, unidade: "un", texto: Ea, data: d(ya.Data_preco), criterio: "preço público da peça (fornecimento, sem montagem e sem frete)", url: d(ya.Url_ficha) };
if (Fa) { Ha.provisorio = true; Ha.motivo = Ga; }
oa[0] = { codigo: "REF-MERC:" + Ha.id, descricao: d(na.descricao) + " — " + d(ia.tipo && ia.tipo.nome) + (Fa ? " — PREÇO PROVISÓRIO, cotar com o fornecedor (" + Ga + (d(ya.Data_preco) ? "; " + d(ya.Data_preco) : "") + ")" : " — preço: " + Ea),
unidade: "UN", unidadeQto: na.unidade, quantidade: Ba, status: "ok", horas: [], horasTotal: 0, servico: "principal",
unitario: g(za), custo: { mo: 0, mat: Ca, eq: 0, total: Ca }, codigoOrigem: "mercado", referenciaMercado: Ha, rotulo: "Fornecimento da peça",
avisos: [(Fa ? "PREÇO PROVISÓRIO — cotar com o fornecedor (" + Ga + "): " : "peça de varejo sem composição: ") + Ea] };
if (Fa) oa[0].provisorio = { motivo: Ga };
if (/^INC-EXT-/.test(Aa)) B({ id: "montagem", quantidade: Ba, unidade: "un", rotulo: "Montagem do extintor (suporte e fixação na parede)", moDe: { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar e 2 buchas com parafuso para o suporte", insumos: ["4350"] } }, ja, ka).forEach(function (Wa) { oa.push(Wa); });
else if (/^INC-PLACA-/.test(Aa)) {
var Ia = g(e(ya.Ref_fixacao_valor, 0)), Ja = d(ya.Ref_fixacao_fonte);
if (Ia > 0 && Ja) {
var Ka = g(Math.max(0, Ia - za)) * Ba, La = g(Ka);
var Ma = { codigo: "REF-MERC:" + d(ya.Ref_fixacao_cod), descricao: "Fixação da placa — referência " + Ja + " (R$ " + String(Ia).replace(".", ",") + " por unidade, inclusive fixação)" + (La > 0 ? ": diferencial sobre o preço da peça" : ": já coberta pelo preço da peça (R$ " + String(za).replace(".", ",") + " ≥ referência)"),
unidade: "UN", unidadeQto: "un", quantidade: Ba, status: "ok", horas: [], horasTotal: 0, servico: "montagem", rotulo: "Fixação da placa", unitario: g(La / (Ba || 1)), custo: { mo: 0, mat: La, eq: 0, total: La },
codigoOrigem: "mercado", provisorio: { motivo: "fixação pela referência SETOP-MG (sem composição SINAPI de fixação de placa de emergência)" }, avisos: ["PROVISÓRIO: " + Ja + " — a SINAPI 06/2026 não tem composição de fixação de placa de emergência"] };
oa.push(Ma);
} else oa.push({ codigo: "", descricao: "Fixação da placa de sinalização de emergência (" + d(ia.tipo && ia.tipo.nome) + ")", unidade: "", unidadeQto: "un", quantidade: Ba, status: "pendente", horas: [], servico: "montagem", rotulo: "Fixação da placa", avisos: ["sem referência de fixação no catálogo deste tipo de placa: cotar"] });
}
}
f(ia.servicos).forEach(function (Wa) {
var Xa = ta[String(Wa.id).toLowerCase()], Ya = Xa ? d(Xa.codigo) : d(Wa.codigo);
if (Xa) delete ta[String(Wa.id).toLowerCase()];
if (!Ya) {
if (Wa.falta && Wa.quantidade > 0 && !xa) oa.push({ codigo: "", descricao: Wa.descricao, unidade: "", unidadeQto: Wa.unidade, quantidade: Wa.quantidade, status: "pendente", horas: [], servico: Wa.id, rotulo: Wa.descricao, avisos: [Wa.falta] });
return;
}
if (!Xa && (xa || va(Wa.equivale))) return;
if (Wa.alternativa === true && !Xa && !(Wa.quantidade > 0)) return;
var Za = t({ id: Wa.id, codigo: Ya, unidade: Wa.unidade, quantidade: Wa.quantidade * (Xa ? e(Xa.fator, 1) : 1), descricao: Wa.descricao, rotulo: Wa.descricao }, ja, ka);
Za.codigoOrigem = Xa ? "instancia" : Wa.codigoOrigem; Za.medida = "servico:" + Wa.id; oa.push(Za);
});
Object.keys(ta).forEach(function (Wa) {
var Xa = t({ id: "inst-" + Wa, codigo: ta[Wa].codigo, unidade: "", quantidade: 0 }, null, ka);
Xa.status = "unidade"; Xa.avisos = ["a família não tem mais o serviço \"" + Wa + "\""]; oa.push(Xa);
});
ua.forEach(function (Wa, Xa) {
if (Wa.medida === "un") {
var Ya = t({ id: "inst" + Xa, codigo: Wa.codigo, unidade: "un", quantidade: e(Wa.fator, 1), rotulo: Wa.rotulo || "Peça (contagem)" }, ja, ka);
Ya.codigoOrigem = "instancia"; Ya.medida = "un"; Ya.fator = e(Wa.fator, 1); oa.push(Ya); return;
}
if (Wa.medida !== "quantidade") {
var Za = t({ id: "inst" + Xa, codigo: Wa.codigo, unidade: "", quantidade: 0 }, null, ka);
Za.status = "unidade"; Za.avisos = ["família colocada só aceita a medida \"quantidade da família\" ou um serviço dela"]; oa.push(Za); return;
}
var _a = t({ id: "inst" + Xa, codigo: Wa.codigo, unidade: na.unidade, quantidade: na.quantidade * e(Wa.fator, 1), rotulo: Wa.rotulo || "Camada da peça" }, ja, ka);
_a.codigoOrigem = "instancia"; _a.medida = "quantidade"; _a.fator = e(Wa.fator, 1); if (na.param) _a.param = na.param; oa.push(_a);
});
if (na.porServicos && oa[0] && oa[0].status === "sem-codigo" && oa.slice(1).some(function (Wa) { return Wa.status === "ok"; })) oa.shift();
else if (oa[0] && oa[0].status === "sem-codigo" && oa[0].servico === "principal" && f(la).length &&
oa.slice(1).some(function (Wa) { return Wa.status === "ok" && Wa.codigoOrigem === "instancia"; })) oa.shift();
if (oa[0] && oa[0].status === "sem-codigo" && oa[0].servico === "principal" && d(ya.Ref_mercado) && k(na.unidade) === "un")
oa = E(ia, ya, na, ja, ka).concat(oa.slice(1));
var Na = oa.slice(1).some(function (Wa) { return Wa.status === "fora-escopo"; });
var Oa = j("FamiliaCusto", "./familiacusto.js"), Pa = Oa && !xa && oa[0] && oa[0].status === "sem-codigo" && oa[0].servico === "principal" && !na.ambientacao && !Na ? F(Oa, ia.famId, ia) : null, Qa = "";
if (Pa && Pa.tipo === "incluso") { Qa = Pa.motivo; oa.shift(); }
else if (Pa) {
var Ra = na.param, Sa = t({ id: "principal", codigo: Pa.codigo, unidade: na.unidade, quantidade: na.quantidade, descricao: na.descricao, rotulo: "Custo do tipo da família" }, ja, ka);
Sa.codigoOrigem = "familia-custo"; if (Ra) Sa.param = Ra;
var Ta = Pa.tipo === "propria" && Sa.status === "ok" ? ja.obter(Pa.codigo) : null;
if (Ta && Ta.provisorio) Sa.provisorio = { motivo: Ta.provisorio };
if (Ta && Ta.observacao) Sa.avisos.push(Ta.observacao);
G(Sa, Pa, na.unidade);
if (Pa.opcional && Sa.status === "ok" && ka && ka.mobiliario) Sa.grupoLigado = Pa.opcional;
else if (Pa.opcional && Sa.status === "ok") { Sa.opcional = { grupo: Pa.opcional, total: g(Sa.custo.total) }; Sa.status = "fora-escopo"; Sa.custo = null; Sa.horas = []; Sa.horasTotal = 0; Sa.duracaoDias = 0; delete Sa.provisorio; Sa.avisos = ["grupo " + Pa.opcional + ": fora do total até você incluir no painel do orçamento"]; }
oa[0] = Sa;
if (Sa.status === "ok" && f(Pa.inclui).length) oa = oa.filter(function (Wa, Xa) { return Xa === 0 || Wa.codigoOrigem === "instancia" || Pa.inclui.indexOf(Wa.servico) < 0; });
if (Sa.status === "ok" && Oa.mais) Oa.mais(ia.famId, ya).forEach(function (Wa) {
var Xa = t({ id: Wa.papel, codigo: Wa.codigo, unidade: "un", quantidade: Wa.quantidade, descricao: "", rotulo: Wa.papel.charAt(0).toUpperCase() + Wa.papel.slice(1) + " da " + (Wa.de || "bancada") }, ja, ka);
Xa.codigoOrigem = "familia-custo"; Xa.medida = "un"; if (Wa.porque) { Xa.avisos.push(Wa.porque); Xa.provisorio = { motivo: Wa.porque }; } oa.push(Xa);
});
}
var Ua = Oa && !xa && !Na && oa[0] && oa[0].status === "ok" && (ya.Ferragem || ya.Olho_magico) ? j("FerragemPorta", "./ferragemporta.js") : null;
if (Ua && Ua.itens) Oa.daFerragem(Ua.itens(ia.famId, ya)).forEach(function (Wa) {
var Xa = t({ id: "ferragem", codigo: Wa.codigo, unidade: "un", quantidade: Wa.quantidade * (na.unidade && k(na.unidade) === "un" ? e(na.quantidade) || 1 : 1), descricao: "", rotulo: "Ferragem escolhida na porta" }, ja, ka), Ya = Xa.status === "ok" ? ja.obter(Wa.codigo) : null;
Xa.codigoOrigem = "familia-custo"; if (Ya && Ya.provisorio) Xa.provisorio = { motivo: Ya.provisorio }; if (Ya && Ya.observacao) Xa.avisos.push(Ya.observacao);
oa.push(Xa);
});
oa.forEach(C);
var Va = { linhas: oa, resumo: y(oa, ka), peso: w(ia.solidos) };
if (xa) Va.pecaDaInstancia = true;
if (Qa) Va.incluso = Qa;
return Va;
}
function I(ia, ja, ka, la) {
var ma = j("Marmoraria", "./marmoraria.js"), na = j("MarmPrecos", "./marmprecos.js");
if (!ma || !na || !ka || !ka.tabela || !ma.ehMarmoraria(ia.famId) || !ja || !ja.valores) return null;
var oa; try { oa = ma.montar(ja.valores, { ambiente: /cozinha/.test(ia.famId) ? "cozinha" : "banheiro" }); } catch (ua) { return null; }
var pa = na.orcar([{ rotulo: String(ia.id), id: ia.id, def: oa }], ka.tabela, { km: ka.km }), qa = pa.bancadas[0], ra = [];
f(qa && qa.itens).forEach(function (ua) {
var va = ua.quantidadeCobrada != null ? ua.quantidadeCobrada : ua.quantidade, wa = ua.unidade, xa = !ua.pendente && ua.total != null;
ra.push({ codigo: "MARM:" + ua.chave, descricao: "Marmoraria — " + ua.descricao + (ua.obs ? " (" + ua.obs + ")" : ""), unidade: wa, unidadeQto: wa, quantidade: h(va),
status: xa ? "ok" : "pendente", custo: xa ? { mo: 0, mat: g(ua.total), eq: 0, total: g(ua.total) } : null, unitario: xa ? { mo: 0, mat: ua.unitario, eq: 0, total: ua.unitario } : null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: xa ? f(pa.avisos).filter(function (ya) { return /^pedra:/.test(ua.chave); }) : ["preencha o preço na Tabela de preços da marmoraria"], servico: ua.chave, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
});
var sa = { perdaModo: 1, perdaPct: 1, instalacaoModo: 1, instalacaoValor: 1 };
function ta(ua, va, wa) {
ra.push({ codigo: ua, descricao: "Marmoraria — " + va, unidade: "un", unidadeQto: "un", quantidade: 0, status: "pendente", custo: null, unitario: null,
horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [wa], servico: ua, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
}
f(pa.pendencias).forEach(function (ua) { if (ua.chave === "_param" && sa[ua.campo]) ta("MARM:_param:" + ua.campo, ua.texto, ua.texto); });
f(pa.naoIncluso).forEach(function (ua) { if (ua !== "Frete") ta("MARM:fora:" + ua, ua + " — não fornecido pela marmoraria (tabela)", "orçar à parte: a tabela da marmoraria marca \"não fornecemos\""); });
return { linhas: ra, resumo: y(ra, la), peso: w(ja.solidos), rotulo: "bancada " + ia.id };
}
var J = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", cobertura: "cobertura", rampa: "rampa", forro: "forro", ambiente: "ambiente" };
var K = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
var L = { topossolido: "topos", subregiao: "subregioes", plataforma: "plataformas", divisa: "divisas", componente_terreno: "componentes" };
Object.keys(K).forEach(function (ia) { J[ia] = K[ia]; });
J.telhado = "telhado"; J.borda = "borda"; J.fundacao = "fundacao";
var M = { cobertura: 1, guarda: 1, forro: 1, ambiente: 1, topossolido: 1, subregiao: 1, plataforma: 1, divisa: 1, componente_terreno: 1, telhado: 1, borda: 1 };
var N = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "un", "kgPorM3", "areaFora", "areaDentro", "massa", "corte", "aterro", "areaEspelho", "comprimentoCorrimao",
"espigao", "rincao", "beiral", "empena", "acoKg", "contraventoKg", "calcoKg", "contrarrufoM", "escavacao", "reaterro", "lastro", "lastroArea", "aco", "estacas", "volumeEstacas", "acoEstacas"];
function O(ia) { if (!ia || ia.tipo === "volume") return null; return ia.planos ? "cobertura" : (J[ia.tipo] || null); }
function P(ia, ja, ka) {
var la = j("BimParam", "./bimparam.js"), ma = ka || O(ia);
if (!la || !la.resolver || !ma || !ia) return null;
var na = ia;
if (ia.id == null) { na = {}; Object.keys(ia).forEach(function (sa) { na[sa] = ia[sa]; }); na.id = "peca"; }
if (L[ma]) {
var oa = { caixas: [], coberturas: [], familias: [], terreno: { topos: [], subregioes: [], plataformas: [], divisas: [], componentes: [] } };
oa.terreno[L[ma]].push(na);
return la.resolver(oa, {}).porId[String(na.id)] || null;
}
var pa = ma === "cobertura" ? { caixas: [], coberturas: [na], familias: [] } : (ma === "forro" ? { caixas: [], coberturas: [], familias: [], forros: [na] }
: (ma === "ambiente" ? { caixas: [], coberturas: [], familias: [], ambientes: [na] } : { caixas: [na], coberturas: [], familias: [] }));
var qa = { telhado: "telhados", borda: "bordas", fundacao: "fundacoes" };
if (qa[ma]) { pa = { caixas: [], coberturas: [], familias: [] }; pa[qa[ma]] = [na]; }
var ra = {}; ra[String(na.id)] = e(ja, 0);
return la.resolver(pa, { areaVaos: ra }).porId[String(na.id)] || null;
}
function Q(ia, ja) {
var ka = j("BimParam", "./bimparam.js"), la = J[ia];
if (!ka || !ka.medidasOrc || !la) return null;
var ma = {}; ka.medidasOrc(la, !!(ja && ja.conjunto)).forEach(function (na) { ma[na] = 1; });
ma.un = 1; if (ma.volume && !M[la]) ma.kgPorM3 = 1;
return N.filter(function (na) { return ma[na]; });
}
function R(ia, ja) {
var ka = j("BimParam", "./bimparam.js"), la = {};
ka.medidasOrc(ja, true).forEach(function (ma) { var na = ka.quantidade(ia, ma); if (na) la[ma] = { valor: na.valorOrc != null ? na.valorOrc : na.valor, exato: na.valor, def: na.def }; });
la.un = { valor: 1, def: null };
return la;
}
function S(ia, ja, ka, la, ma) {
var na = j("BimEdit", "./bimedit.js"), oa = [];
var pa = (na && na.MEDIDAS_ORC) || {}, qa = O(ia);
var ra = qa ? (ma || P(ia, ja)) : null, sa = null, ta = {};
if (ra) { sa = R(ra, qa); Object.keys(sa).forEach(function (ya) { ta[ya] = sa[ya].valor; }); }
else if (qa) {
var ua = t({ id: "s0", codigo: "", unidade: "", quantidade: 0 }, null, la);
ua.status = "sem-base"; ua.avisos = ["o registro de parâmetros (js/bimparam.js) não carregou: sem ele o orçamento da peça não sai (a quantidade é do registro)"];
return { linhas: f(ia && ia.servicos).length ? [ua] : [], resumo: y([], la), peso: { ok: false, motivo: "registro de parâmetros não carregado", kg: null }, medidas: ta };
} else ta = na && na.medidasDe ? na.medidasDe(ia, ja) : {};
f(na && na.limparServicos ? na.limparServicos(ia && ia.servicos) : ia && ia.servicos).forEach(function (ya, za) {
var Aa = ya.medida, Ba = e(ya.fator, 1), Ca = Aa === "kgPorM3" ? "volume" : Aa, Da;
var Ea = sa && sa[Ca] ? sa[Ca].def : null;
var Fa = Aa === "kgPorM3" ? pa.kgPorM3 : (Ea ? Ea.un : pa[Aa]);
if (!pa[Aa] || ta[Ca] == null) {
var Ga = t({ id: "s" + za, codigo: ya.codigo, unidade: "", quantidade: 0 }, null, la);
Ga.status = "unidade"; Ga.avisos = ["a medida \"" + Aa + "\" não existe para " + (ia && ia.tipo ? ia.tipo : "este elemento")]; Ga.medida = Aa; oa.push(Ga); return;
}
Da = e(ta[Ca]) * Ba;
var Ha = t({ id: "s" + za, codigo: ya.codigo, unidade: Fa, quantidade: Da, rotulo: ya.rotulo || "" }, ka, la);
Ha.medida = Aa; Ha.fator = Ba; Ha.codigoOrigem = "elemento";
if (Ea) { Ha.param = Ea.id; Ha.paramNome = Ea.nome; } else if (ra && Aa === "un") Ha.param = "CONTAGEM";
oa.push(C(Ha));
});
var va = la && typeof la.classeDe === "function" ? la.classeDe : null;
var wa = oa[0], xa;
if (wa && wa.status === "ok") xa = x(ta.volume, wa.descricao, va ? va(wa.codigo) : null);
else xa = { ok: false, motivo: oa.length ? "o serviço principal não está orçado" : "sem serviço (dê um código à peça)", kg: null };
return { linhas: oa, resumo: y(oa, la), peso: xa, medidas: ta };
}
var T = { area: "Área", comprimento: "Perímetro", volume: "Volume" };
function U(ia, ja, ka, la, ma) {
var na = j("BimEdit", "./bimedit.js"), oa = j("BimAcabamento", "./bimacabamento.js"), pa = j("BimParam", "./bimparam.js"), qa = [];
var ra = (na && na.MEDIDAS_AMBIENTE) || { areaPiso: "m2", rodape: "m", areaParede: "m2", areaTeto: "m2" };
var sa = (na && na.MEDIDAS_AMBIENTE_REG) || { area: "m2", comprimento: "m", volume: "m3" };
var ta = na && na.limparServicosAmbiente ? na.limparServicosAmbiente(ia && ia.servicos) : [];
var ua = !!(ja && ja.estado === "delimitado") || (!ja && ia && ia.calc && ia.calc.estado === "delimitado"), va = d(ia && ia.nome) || "Ambiente";
var wa = null;
if (ta.some(function (xa) { return sa[xa.medida] && !ra[xa.medida]; })) wa = ma || (ia ? P(ia, 0, "ambiente") : null);
ta.forEach(function (xa, ya) {
var za = !!sa[xa.medida] && !ra[xa.medida], Aa = za && wa && pa && pa.quantidade ? pa.quantidade(wa, xa.medida) : null;
var Ba = za ? (Aa ? Aa.def.un : sa[xa.medida]) : ra[xa.medida], Ca = e(xa.fator, 1), Da = !za && oa ? oa.itemDoServico(xa) : null;
var Ea = (xa.rotulo || (Da && Da.rotulo) || (za ? T[xa.medida] + " do ambiente" : xa.medida)) + " — " + va, Fa;
var Ga = !!(ja && ja.partesPiso) && xa.medida === "areaPiso" && !(Da && Da.id === "contrapiso");
var Ha = !ua ? null : (za ? (Aa ? (Aa.valorOrc != null ? Aa.valorOrc : Aa.valor) : null) : (ja ? ja[Ga ? "areaPisoBase" : xa.medida] : null));
if (Ha == null) {
var Ia = !ua ? ((ja && ja.avisos && ja.avisos[0]) || "ambiente sem região fechada: sem quantidade — pendente")
: (za && !pa ? "o registro de parâmetros (js/bimparam.js) não carregou: sem ele a medida do ambiente não sai"
: xa.medida === "pecasPiso" || xa.medida === "pecasParede" ? "sem paginação " + (xa.medida === "pecasPiso" ? "de piso" : "de revestimento") + " aplicada neste ambiente: pagine em Acabamentos › Piso e revestimento — pendente"
: "a medida \"" + xa.medida + "\" não existe para este ambiente — pendente");
Fa = { codigo: xa.codigo, descricao: Ea, unidade: "", unidadeQto: Ba, quantidade: 0, status: "pendente", horas: [], servico: "a" + ya, rotulo: Ea, avisos: [Ia] };
} else {
Fa = C(t({ id: "a" + ya, codigo: xa.codigo, unidade: Ba, quantidade: e(Ha) * Ca, rotulo: Ea }, ka, la));
if (Aa) { Fa.param = Aa.def.id; Fa.paramNome = Aa.def.nome; }
if (Ga && !(e(Ha) > 0)) Fa.avisos.push("as partes delimitadas cobrem o piso inteiro (" + va + "): nada sobrou para este acabamento");
}
if (ja && ja.partesPiso && ja.partesPiso.length && xa.medida === "pecasPiso") Fa.avisos.push("a paginação conta o piso inteiro, sem descontar as partes delimitadas (" + va + "): confira as peças");
Fa.medida = xa.medida; Fa.fator = Ca; Fa.codigoOrigem = "ambiente"; if (xa.acab) Fa.acab = xa.acab;
var Ja = ja && ja.paginacao, Ka = xa.medida === "areaPiso" || xa.medida === "pecasPiso", La = xa.medida === "areaParede" || xa.medida === "pecasParede";
if (Ja && (Da ? Da.id !== "contrapiso" : true) && (Ka || La)) {
if (Ka && Ja.piso) Fa.paginacao = { pecas: Ja.piso.pecas, perdaPct: Ja.piso.perdaPct, reservaPct: Ja.piso.reservaPct, cortadas: Ja.piso.cortadas, peca: Ja.piso.peca, m2Compra: Ja.piso.m2Compra, estado: Ja.piso.estado };
if (La && Ja.paredes.length) Fa.paginacao = { pecas: Ja.pecasParede, faces: Ja.paredes.length, peca: Ja.paredes.map(function (Ma) { return Ma.peca; }).filter(function (Ma, Na, Oa) { return Oa.indexOf(Ma) === Na; }).join(", "), estado: Ja.paredes.every(function (Ma) { return Ma.estado === "ok"; }) ? "ok" : "desatualizada" };
(Ka ? [Ja.piso && Ja.piso.estado !== "ok" ? "paginação do piso " + (Ja.piso.estado === "desatualizada" ? "desatualizada — repaginar" : "sem contorno") + " (" + va + "): " + Ja.piso.motivo : null]
: Ja.paredes.filter(function (Ma) { return Ma.estado !== "ok"; }).map(function (Ma) { return "paginação da parede " + Ma.chave + " " + (Ma.estado === "desatualizada" ? "desatualizada — repaginar" : "sem face") + " (" + va + "): " + Ma.motivo; }))
.forEach(function (Ma) { if (Ma && Fa.avisos.indexOf(Ma) < 0) Fa.avisos.push(Ma); });
}
qa.push(Fa);
});
f(ja && ja.partesPiso).forEach(function (xa) {
var ya = "Piso (parte: " + xa.material + ") — " + va, za = C(t({ id: xa.id, codigo: xa.codigo, unidade: "m2", quantidade: e(xa.area), rotulo: ya, descricao: ya }, ka, la));
za.servico = "parte:" + xa.id; za.medida = "areaPiso"; za.fator = 1; za.codigoOrigem = "ambiente"; za.acab = "piso"; za.parte = xa.id;
qa.push(za);
});
f(oa && oa.ACABS).forEach(function (xa) {
var ya = d(ia && ia[xa.campo]); if (!ya) return;
if (ta.some(function (za) { return za.acab === xa.id || (!za.acab && za.medida === xa.medida); })) return;
qa.push({ codigo: "", descricao: xa.nome + " \"" + ya + "\" sem composição", unidade: "", unidadeQto: ra[xa.medida], quantidade: 0, status: "sem-codigo", horas: [], servico: "acab:" + xa.id,
avisos: ["escolha a composição em Propriedades do ambiente › Acabamentos e clique Aplicar por ambiente"] });
});
return { linhas: qa, resumo: y(qa, la), peso: false, quantidades: ja || null };
}
function V(ia) {
var ja = {}, ka = [];
function la(na, oa) {
var pa = oa.status === "ok" ? oa.codigo + "|" + k(oa.unidade) : "~" + oa.status + "|" + oa.codigo + "|" + oa.descricao + "|" + k(oa.unidadeQto);
if (oa.bloco) pa = oa.bloco + "#" + pa;
var qa = /ESTIMATIVA/.test(d(oa.rotulo)) ? d(oa.rotulo).replace(/^.*?ESTIMATIVA/, "ESTIMATIVA") : "";
if (qa) pa = "est#" + pa;
var ra = ja[pa];
if (!ra) {
ra = ja[pa] = { chave: pa, codigo: oa.codigo, descricao: oa.descricao, unidade: oa.unidade || oa.unidadeQto, status: oa.status, quantidade: 0, bloco: oa.bloco || null,
custo: { mo: 0, mat: 0, eq: 0, total: 0 }, unitario: oa.unitario, horasAcc: {}, elementos: [], avisos: [] };
ka.push(pa);
}
if (oa.provisorio) ra.provisorio = oa.provisorio;
if (oa.semPrecoBase) ra.semPrecoBase = true;
if (qa) ra.estimativa = qa;
if (oa.grupoLigado) ra.grupoLigado = oa.grupoLigado;
if (oa.opcional) { if (!ra.opcional) ra.opcional = { grupo: oa.opcional.grupo, total: 0 }; ra.opcional.total = g(ra.opcional.total + oa.opcional.total); }
ra.quantidade += e(oa.quantidade);
if (ra.elementos.indexOf(na) < 0) ra.elementos.push(na);
oa.avisos.forEach(function (sa) { if (ra.avisos.indexOf(sa) < 0) ra.avisos.push(sa); });
if (oa.status === "ok") {
ra.custo.mo += oa.custo.mo; ra.custo.mat += oa.custo.mat; ra.custo.eq += oa.custo.eq; ra.custo.total += oa.custo.total;
oa.horas.forEach(function (sa) { var ta = ra.horasAcc[sa.chave] || (ra.horasAcc[sa.chave] = { funcao: sa.funcao, h: 0, direta: 0, via: {} }); ta.h += sa.h; ta.direta += sa.direta; sa.via.forEach(function (ua) { ta.via[ua] = 1; }); });
}
}
function ma() {
var na = ka.map(function (oa) {
var pa = ja[oa], qa = s(pa.horasAcc, ia);
return { codigo: pa.codigo, descricao: pa.descricao, unidade: pa.unidade, status: pa.status, quantidade: h(pa.quantidade),
custo: pa.status === "ok" ? { mo: g(pa.custo.mo), mat: g(pa.custo.mat), eq: g(pa.custo.eq), total: g(pa.custo.total) } : null,
unitario: pa.unitario, horas: qa.horas, horasTotal: qa.horasTotal, duracaoDias: qa.duracaoDias, funcaoCritica: qa.funcaoCritica,
elementos: pa.elementos, avisos: pa.avisos, bloco: pa.bloco || undefined, provisorio: pa.provisorio || undefined, estimativa: pa.estimativa || undefined,
semPrecoBase: pa.semPrecoBase || undefined };
});
ka.forEach(function (oa, pa) { if (ja[oa].opcional) na[pa].opcional = ja[oa].opcional; if (ja[oa].grupoLigado) na[pa].grupoLigado = ja[oa].grupoLigado; });
na.forEach(function (oa) { if (!oa.semPrecoBase) delete oa.semPrecoBase; });
na.forEach(function (oa) { if (!oa.provisorio) delete oa.provisorio; if (!oa.estimativa) delete oa.estimativa; });
na.forEach(function (oa) { if (!oa.bloco) delete oa.bloco; });
return na;
}
return { soma: la, fechar: ma };
}
var W = [["infra", "Terreno e infraestrutura", "Infraestrutura"], ["fundacao", "Fundação", "Estrutura"], ["estrutura", "Estrutura", "Estrutura"], ["paredes", "Paredes", "Arquitetura"], ["cobertura", "Cobertura", "Arquitetura"],
["esquadrias", "Esquadrias e guarda-corpos", "Arquitetura"], ["acabamento", "Revestimentos, pisos, forros, impermeabilização e pintura", "Arquitetura"],
["hid_af", "Hidrossanitário: água fria", "Hidrossanitário"], ["hid_aq", "Hidrossanitário: água quente", "Hidrossanitário"], ["hid_es", "Hidrossanitário: esgoto e ventilação", "Hidrossanitário"], ["hid_ap", "Hidrossanitário: águas pluviais", "Hidrossanitário"],
["hid_loucas", "Hidrossanitário: louças, metais e equipamentos", "Hidrossanitário"], ["gas", "Gás combustível", "Gás"], ["incendio", "Proteção contra incêndio", "Incêndio"],
["ele_infra", "Elétrica: eletrodutos e caixas", "Elétrica"], ["ele_pontos", "Elétrica: pontos, quadros e luminárias", "Elétrica"], ["ele_fiacao", "Elétrica: cabos e proteção", "Elétrica"], ["clima", "Climatização", "Climatização"],
["industrial", "Fluidos industriais", "Industrial"], ["piscina", "Piscina", "Piscina"], ["mobiliario", "Mobiliário e equipamentos", "Mobiliário"], ["outros", "Outros serviços", "Outros"], ["demolicao", "Demolição (reforma)", "Demolição"]];
var X = { agua_fria: "hid_af", agua_quente: "hid_aq", esgoto: "hid_es", ventilacao: "hid_es", pluvial: "hid_ap", gas: "gas", incendio: "incendio", industrial: "industrial", piscina: "piscina", ar: "clima", frigorigeno: "clima", dreno: "clima", bandeja: "ele_infra" };
var Y = { parede: "paredes", laje: "estrutura", pilar: "estrutura", viga: "estrutura", escada: "estrutura", rampa: "estrutura", guarda: "esquadrias", forro: "acabamento", fundacao: "fundacao", telhado: "cobertura", borda: "cobertura", cobertura: "cobertura", platibanda: "cobertura" };
function Z(ia) { return ia && ia.cob ? "cobertura" : Y[ia && ia.tipo] || "outros"; }
function _(ia) {
if (ia.pecaOrc === "cabo") return "ele_fiacao"; var ja = X[ia.sistema]; if (ja) return ja;
if (ia.sistema === "eletrica") return !ia.pecaOrc || /^(caixa|passante|rasgo|condulete|conexao)/.test(ia.pecaOrc) ? "ele_infra" : "ele_pontos";
return "outros";
}
function $(ia, ja) {
var ka = d(ia), la = d(ja);
if (/^(porta|janela|guarda_corpo)$/.test(la)) return "esquadrias"; if (/piscina|dry-pump/.test(ka)) return "piscina"; if (/^ra-telhado/.test(ka)) return "cobertura"; if (/^(ra-caixa-dagua|ra-bomb|acs-)/.test(ka)) return "hid_loucas"; if (/^ele-eq-/.test(ka)) return "mobiliario"; if (/^(ra-)?gas-/.test(ka)) return "gas"; if (/^(ra-)?inc-/.test(ka)) return "incendio"; if (/^(ra-)?clim-/.test(ka)) return "clima";
if (/^ele-/.test(ka) || /^(luminaria|dispositivo_eletrico|equipamento_eletrico)$/.test(la)) return "ele_pontos"; if (/^hid-/.test(ka) || /^(loucas|aparelho|acessorio_tubo|conexao_tubo)$/.test(la)) return "hid_loucas";
if (/^(pilar|viga|laje|escada)$/.test(la)) return "estrutura"; if (la === "alvenaria") return "paredes"; if (la === "piso") return "acabamento"; if (Y[la]) return Y[la]; if (/^(mobiliario|planejado|cozinha|banho|lazer|equipamento)$/.test(la)) return "mobiliario"; return "outros";
}
var aa = [["infra", /^(PLANTIO|EXECUCAO DE (PASSEIO|PAVIMENTO|ESCORAS)|ASSENTAMENTO DE GUIA|ESCAVACAO|REATERRO|ATERRO)/], ["cobertura", /^(TELHAMENTO|TRAMA DE|RUFO|CALHA|CUMEEIRA|SUBCOBERTURA|FABRICACAO E INSTALACAO DE (TESOURA|ESTRUTURA PONTALETADA))/],
["esquadrias", /^(JANELA|PORTA|KIT DE PORTA|GUARDA-CORPO|CORRIMAO|PORTAO|GRADIL)/], ["paredes", /^(ALVENARIA|PAREDE )/],
["acabamento", /^(REVESTIMENTO|ACABAMENTO|FORRO|PISO|CONTRAPISO|CHAPISCO|EMBOCO|MASSA UNICA|REBOCO|PINTURA|APLICACAO (MANUAL|MECANICA) DE (FUNDO|PINTURA|MASSA)|FUNDO SELADOR|TEXTURA|IMPERMEABILIZACAO|PROTECAO MECANICA|RODAPE|SOLEIRA|PEITORIL|CHAPIM)/],
["estrutura", /^(CONCRETAGEM|ARMACAO|MONTAGEM E DESMONTAGEM DE FORMA|FABRICACAO DE FORMA|LASTRO|(VIGA|PILAR|LAJE|ESCADA) |ESTRUTURA METALICA|CHAPAS DE ACO PARA LIGACOES|PARAFUSO ESTRUTURAL|JOGO DE 4 PORCAS|CHUMBADOR DE ACO|GALVANIZACAO A FOGO)/]];
function ba(ia) {
var ja = d(ia).toUpperCase(); if (ja.normalize) ja = ja.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
for (var ka = 0; ka < aa.length; ka++) if (aa[ka][1].test(ja)) return aa[ka][0]; return "outros";
}
function ca(ia, ja) {
var ka = {}; f(ia && ia.elementos).forEach(function (la) { f(la.linhas).forEach(function (ma) { var na = ma.bloco === "demolicao" ? "demolicao" : la.etapa || "outros"; if (na === "outros") na = ba(ma.descricao); (ka[na] = ka[na] || V(ja)).soma(la.id, ma); }); });
return W.filter(function (la) { return ka[la[0]]; }).map(function (la) {
var ma = ka[la[0]].fechar(), na = { mo: 0, mat: 0, eq: 0, total: 0 }; ma.forEach(function (oa) { if (oa.status === "ok") Object.keys(na).forEach(function (pa) { na[pa] = g(na[pa] + oa.custo[pa]); }); });
return { id: la[0], nome: la[1], disciplina: la[2], porComposicao: ma, custo: na };
});
}
function da(ia, ja, ka, la) { var ma = ea(ia, ja, ka, la); while (ma.passo()) { } return ma.saida; }
function ea(ia, ja, ka, la) {
var ma = [], na = null, oa = 40;
function pa($a) { ma.push($a); }
function qa($a, ab, bb) {
var cb = [];
for (var db = 0; db < $a.length; db += oa) cb.push((function (eb) { return function () { if (ab) Ja = ab; for (var fb = eb; fb < Math.min(eb + oa, $a.length); fb++) bb($a[fb], fb); }; })(db));
ma = cb.concat(ma);
}
function ra() { var $a = ma.shift(); if ($a) $a(); return ma.length > 0; }
var sa = j("BimEdit", "./bimedit.js");
var ta = j("BimOpcoes", "./bimopcoes.js"), ua = j("BimFases", "./bimfases.js");
if (ta && ta.filtrar && ia && ia.opcoes) ia = ta.filtrar(ia, la && la.escolhaOpcoes);
var va = ua && ua.paraOrcamento ? ua.paraOrcamento(ia, la) : null, wa = ia;
if (va) ia = va.estado;
var xa = wa;
if (va && va.fora && va.fora.length && Array.isArray(wa.familias)) {
var ya = {};
va.fora.forEach(function ($a) { ya[String($a.id)] = true; });
xa = {};
Object.keys(wa).forEach(function ($a) { xa[$a] = wa[$a]; });
xa.familias = wa.familias.filter(function ($a) { return !$a || $a.id == null || !ya[String($a.id)]; });
}
var za = {};
pa(function () { if (sa && sa.vaosDasParedes) za = sa.vaosDasParedes(xa, ja); });
var Aa = j("BimParam", "./bimparam.js"), Ba = null;
pa(function () { if (Aa && Aa.resolver) Ba = Aa.resolver(xa, { avaliarFam: typeof ja === "function" ? ja : null, categoriaFam: la && la.categoriaFam, niveis: la && la.niveis }); });
function Ca($a) { return Ba && Ba.porId ? Ba.porId[String($a)] || null : null; }
var Da = [], Ea = [], Fa = V(la), Ga = 0, Ha = 0, Ia = 0, Ja = "outros";
function Ka($a, ab, bb) {
if (bb && bb.linhas && bb.linhas.some(function (eb) { return eb.status === "fora-escopo"; })) {
var cb = bb.linhas.filter(function (eb) { return eb.status !== "sem-codigo"; }), db = cb.some(function (eb) { return eb.status === "ok"; });
bb = { linhas: cb, resumo: db ? y(cb, la) : null, peso: db ? bb.peso : false };
}
Da.push({ id: $a, etapa: Ja, rotulo: ab, linhas: bb.linhas, resumo: bb.resumo, peso: bb.peso });
if (bb.peso && bb.peso.ok) { Ga += bb.peso.kg; Ha++; } else if (bb.peso !== false) Ia++;
bb.linhas.forEach(function (eb) {
Ea.push(eb); Fa.soma($a, eb);
});
}
var La = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", forro: "Forro", rampa: "Rampa", telhado: "Telhado", borda: "Borda do telhado", fundacao: "Fundação" };
function Ma($a, ab) {
var bb = (La[ab] || "Cobertura") + " sem composição";
return { linhas: [{ codigo: "", descricao: bb, unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["dê uma composição à peça em Propriedades › Orçamento"], horas: [], servico: "principal" }],
resumo: null, peso: ab === "forro" ? false : { ok: false, kg: null, motivo: "sem serviço (dê um código à peça)" } };
}
var Na = {}; f(ia && ia.telhados).forEach(function ($a) { if ($a && $a.id != null && f($a.servicos).length) Na[String($a.id)] = 1; });
pa(function () { qa(f(ia && ia.caixas), null, function ($a) {
if (!f($a.servicos).length && $a.cob && $a.cob.telhado != null && Na[String($a.cob.telhado)]) return;
Ja = Z($a);
if (!f($a.servicos).length) { Ka($a.id, ($a.tipo || "elemento") + " " + $a.id, Ma($a, $a.tipo)); return; }
Ka($a.id, ($a.tipo || "elemento") + " " + $a.id, S($a, za[$a.id] ? za[$a.id].areaVaos : 0, ka, la, Ca($a.id)));
}); });
var Oa = j("BimPintar", "./bimpintar.js");
var Pa = {};
function Qa($a) {
if (Pa.hasOwnProperty($a)) return Pa[$a];
var ab = j("SinapiMapa", "./sinapimapa.js"), bb = null;
if (ab && ab.porClasse && ab.porClasse[$a] && ka && typeof ka.obter === "function") {
ab.porClasse[$a].forEach(function (cb) {
var db = ka.obter(cb); if (!db || !l(db.unidade, "m2")) return;
var eb = e(db.custoUnitario, e(db.custoMO) + e(db.custoMAT) + e(db.custoEQ));
if (eb > 0 && (!bb || eb > bb.cu)) bb = { codigo: cb, cu: eb };
});
}
return (Pa[$a] = bb);
}
pa(function () { Ja = "acabamento"; if (Oa && Oa.servicosOrc) Oa.servicosOrc(ia, za).forEach(function ($a) {
var ab, bb = !$a.codigo && $a.aOrcar ? Qa($a.servicoTipo === "Pintura" ? "pintura_parede" : "revestimento_parede") : null;
if (bb) {
ab = C(t({ id: $a.id, codigo: bb.codigo, unidade: $a.unidade, quantidade: $a.quantidade, rotulo: $a.rotulo }, ka, la)); ab.codigoOrigem = "pintura-referencia";
ab.provisorio = { motivo: "PROVISÓRIO — composição de referência " + bb.codigo + " (maior preço público da classe); cotar o material " + $a.material };
(ab.avisos = ab.avisos || []).push(ab.provisorio.motivo);
}
else if ($a.codigo) { ab = C(t({ id: $a.id, codigo: $a.codigo, unidade: $a.unidade, quantidade: $a.quantidade, rotulo: $a.rotulo }, ka, la)); ab.codigoOrigem = "pintura"; }
else ab = { codigo: "", descricao: ($a.servicoTipo || "Pintura") + " \"" + $a.material + "\" sem composição", unidade: "", unidadeQto: $a.unidade, quantidade: h($a.quantidade), status: "sem-codigo", horas: [], servico: $a.id,
avisos: [$a.aOrcar ? "a orçar: o sistema ainda não tem composição própria para este acabamento — informe o código na barra de opções do Pintar ou oriente pela regra do orçamento (maior preço público, marcado provisório)"
: "escolha a composição na barra de opções do Pintar (ou pinte de novo a face com o código)"] };
ab.medida = "pintura"; ab.face = $a.face; ab.regiao = $a.regiao; ab.material = $a.material;
if ($a.aOrcar) ab.aOrcar = true;
if ($a.servicoTipo) ab.servicoTipo = $a.servicoTipo;
if ($a.premissa) { ab.premissa = $a.premissa; (ab.avisos = ab.avisos || []).push("Premissa: " + $a.premissa); }
Ka($a.id, $a.rotulo, { linhas: [ab], resumo: null, peso: false });
}); });
var Ra = j("BimGraute", "./bimgraute.js");
pa(function () { Ja = "paredes"; if (Ra && Ra.servicosOrc) Ra.servicosOrc(ia, za).forEach(function ($a) {
var ab;
if ($a.codigo) { ab = C(t({ id: $a.id, codigo: $a.codigo, unidade: $a.unidade, quantidade: $a.quantidade, descricao: $a.descricao, rotulo: $a.rotulo }, ka, la)); ab.codigoOrigem = $a.origemCodigo === "projeto" ? "projeto" : "graute"; }
else ab = { codigo: "", descricao: $a.rotulo, unidade: "", unidadeQto: $a.unidade, quantidade: h($a.quantidade), status: "pendente", avisos: [$a.motivo], horas: [], servico: $a.id };
ab.medida = $a.medida;
Ka($a.id, $a.rotulo, { linhas: [ab], resumo: null, peso: false });
}); });
pa(function () { Ja = "cobertura";
f(ia && ia.coberturas).forEach(function ($a) {
if (!f($a.servicos).length) { Ka($a.id, "cobertura " + $a.id, Ma($a, "cobertura")); return; }
Ka($a.id, "cobertura " + $a.id, S($a, 0, ka, la, Ca($a.id)));
}); });
pa(function () { Ja = "acabamento";
f(ia && ia.forros).forEach(function ($a) {
if (!$a || $a.id == null) return;
var ab = "forro " + (d($a.tipoForro && $a.tipoForro.rotulo) || "") + " " + $a.id;
if (!f($a.servicos).length) { Ka($a.id, ab, Ma($a, "forro")); return; }
if ($a.ok === false) {
var bb = "forro sem contorno (" + (f($a.avisos)[0] || "região não fechada") + "): sem quantidade — pendente";
Ka($a.id, ab, { linhas: (sa && sa.limparServicos ? sa.limparServicos($a.servicos) : []).map(function (db, eb) {
return { codigo: db.codigo, descricao: "Forro " + $a.id, unidade: "", unidadeQto: (sa.MEDIDAS_ORC || {})[db.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + eb, medida: db.medida, avisos: [bb] };
}), resumo: null, peso: false });
return;
}
var cb = S($a, 0, ka, la, Ca($a.id)); cb.peso = false;
Ka($a.id, ab, cb);
}); });
pa(function () { Ja = "infra";
var $a = ia && ia.terreno;
function ab(rb, sb) { return (Math.round(rb * Math.pow(10, sb)) / Math.pow(10, sb)).toFixed(sb).replace(".", ","); }
function bb(rb) {
var sb = [], tb = function (Cb) { return f(rb.servicos).some(function (Db) { return Db && Db.medida === Cb; }); };
function ub(Cb, Db, Eb, Fb, Gb, Hb) {
if (!(Fb > 0) || tb(Cb)) return;
var Ib = { codigo: "", descricao: Db, unidade: "", unidadeQto: Eb, quantidade: h(Fb), status: "pendente", avisos: Gb, horas: [], servico: Cb, medida: Cb };
if (Hb) Ib.chave = Hb;
sb.push(Ib);
}
var vb = "escolha a composição em Propriedades da plataforma › Orçamento (candidatos da base SINAPI carregada) — sem composição, pendente";
if (rb.areaTalude != null) {
ub("areaTalude", "Terraplenagem: proteção do talude (área)", "m2", e(rb.areaTalude, 0), ["área de talude medida pela malha (m²); " + vb]);
ub("areaLimpeza", "Terraplenagem: limpeza do terreno (área dentro do pé do talude)", "m2", e(rb.areaLimpeza, 0), [vb]);
if (rb.vegetal && e(rb.vegetal.volume, 0) > 0) ub("vegetal", "Terraplenagem: camada vegetal removida (" + ab(e(rb.vegetal.espessura, 0), 2) + " m de espessura)", "m3", e(rb.vegetal.volume, 0), ["a base SINAPI não tem composição de camada vegetal em m³ (a de limpeza é em m²): sem candidato, pendente"]);
}
var wb = rb.transporte;
if (wb && wb.quantidade > 0 && wb.chave) {
var xb = wb.unidade === "m3" ? "transporteVol" : "transporteMomento", yb = ab(wb.dmt_m, 2);
var zb = ["DMT " + yb + " m pelos centros de massa (método declarado no memorial); faixa: " + wb.faixaRotulo + (wb.unidade === "m3" ? "" : "; quantidade = m³ × km (" + ab(wb.volume, 3) + " m³ × " + ab(wb.dmt_m / 1000, 4) + " km)"),
"chave estável: escav_carga_transp, dmt_m = " + yb + ", faixa = " + wb.faixa, vb,
"cuidado com a duplicidade: se a composição de escavação do corte já inclui carga e transporte até essa DMT, esta linha não se soma a ela"];
ub(xb, "Terraplenagem: transporte do corte aos aterros (DMT " + yb + " m)", wb.unidade, wb.quantidade, zb, wb.chave);
}
if (wb && wb.botaFora > 1e-6) {
var Ab = wb.botaForaDmt_m;
ub("botaFora", "Terraplenagem: bota-fora (sobra de corte)", "m3", wb.botaFora, [Ab == null ? "DMT até o bota-fora NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + ab(Ab, 0) + " m — escolha a composição de transporte dessa faixa", vb]);
}
if (wb && wb.emprestimo > 1e-6) {
var Bb = wb.emprestimoDmt_m;
ub("emprestimo", "Terraplenagem: empréstimo (aterro a complementar de jazida)", "m3", wb.emprestimo, [Bb == null ? "DMT até a jazida NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + ab(Bb, 0) + " m — escolha a composição de transporte dessa faixa", vb]);
}
return sb;
}
if ($a) {
f($a.plataformas).forEach(function (rb) {
if (!rb || rb.id == null) return;
var sb = "plataforma " + (d(rb.nome) || rb.id);
if (!f(rb.servicos).length || rb.ok === false) {
var tb = [];
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (vb) {
var wb = e(rb[vb[0]], 0);
var xb = rb.ok === false ? "plataforma sem terreno medido embaixo (" + (f(rb.avisos)[0] || "sem topossólido") + "): sem quantidade — pendente"
: "escolha a composição de " + vb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente";
if (rb.ok !== false && !(wb > 0)) return;
tb.push({ codigo: "", descricao: vb[1], unidade: "", unidadeQto: "m3", quantidade: h(wb), status: "pendente", avisos: [xb], horas: [], servico: vb[0], medida: vb[0] });
});
if (rb.ok !== false) bb(rb).forEach(function (vb) { tb.push(vb); });
if (tb.length) Ka(rb.id, sb, { linhas: tb, resumo: null, peso: false });
return;
}
var ub = S(rb, 0, ka, la, Ca(rb.id)); ub.peso = false;
[["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (vb) {
var wb = e(rb[vb[0]], 0);
if (!(wb > 0) || f(rb.servicos).some(function (xb) { return xb && xb.medida === vb[0]; })) return;
ub.linhas.push({ codigo: "", descricao: vb[1], unidade: "", unidadeQto: "m3", quantidade: h(wb), status: "pendente", horas: [], servico: vb[0], medida: vb[0],
avisos: ["escolha a composição de " + vb[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente"] });
});
bb(rb).forEach(function (vb) { ub.linhas.push(vb); });
Ka(rb.id, sb, ub);
});
[].concat(f($a.topos), f($a.subregioes), f($a.divisas), f($a.componentes)).forEach(function (rb) {
if (!rb || rb.id == null || !f(rb.servicos).length) return;
var sb = S(rb, 0, ka, la, Ca(rb.id)); sb.peso = false;
Ka(rb.id, (d(rb.nome) || rb.tipo) + " " + rb.id, sb);
});
}
var cb = j("InfViaOps", "./infviaops.js"), db = (ia && ia.infVias) ? ia : (wa && wa.infVias ? wa : null);
if (cb && db) {
var eb = [];
try {
var fb = (typeof window !== "undefined" && window.Analitico) || null, gb = fb && fb.carregado && fb._porCodigo ? Object.keys(fb._porCodigo).map(function (rb) { return fb._porCodigo[rb]; }) : null;
eb = cb.linhasOrcDe({ infVias: db.infVias, terreno: ia.terreno || (wa && wa.terreno) }, gb);
} catch (rb) { eb = []; }
if (eb.length) Ka("infvias", "vias (corredores, interseções e famílias)", { linhas: eb.map(function (rb) { rb.horas = []; return rb; }), resumo: null, peso: false });
}
var hb = j("InfCerca", "./infcerca.js"), ib = (ia && ia.cercas) ? ia.cercas : (wa && wa.cercas ? wa.cercas : null);
if (hb && hb.linhasOrc && ib && ib.length) {
var jb = [];
try {
var kb = (typeof window !== "undefined" && window.Analitico) || null, lb = kb && kb.carregado && kb._porCodigo ? Object.keys(kb._porCodigo).map(function (rb) { return kb._porCodigo[rb]; }) : null;
jb = hb.linhasOrc(ib, lb);
} catch (rb) { jb = []; }
if (jb.length) Ka("infcercas", "cercas", { linhas: jb.map(function (rb) { rb.horas = []; return rb; }), resumo: null, peso: false });
}
var mb = j("InfBueiro", "./infbueiro.js"), nb = (ia && ia.bueiros) ? ia.bueiros : (wa && wa.bueiros ? wa.bueiros : null);
if (mb && mb.linhasOrc && nb && nb.length) {
var ob = [];
try {
var pb = (typeof window !== "undefined" && window.Analitico) || null, qb = pb && pb.carregado && pb._porCodigo ? Object.keys(pb._porCodigo).map(function (rb) { return pb._porCodigo[rb]; }) : null;
ob = mb.linhasOrc(nb, qb);
} catch (rb) { ob = []; }
if (ob.length) Ka("infbueiros", "bueiros", { linhas: ob.map(function (rb) { rb.horas = []; return rb; }), resumo: null, peso: false });
}
[["InfIlum", "./infilum.js", "infIlum", "infilum"], ["InfSinal", "./infsinal.js", "infSinal", "infsinal"]].forEach(function (rb) {
var sb = j(rb[0], rb[1]), tb = (ia && ia[rb[2]]) ? ia : (wa && wa[rb[2]] ? wa : null), ub = [];
if (!sb || !sb.linhasOrcDe || !tb) return;
try {
var vb = (typeof window !== "undefined" && window.Analitico) || null, wb = vb && vb.carregado && vb._porCodigo ? Object.keys(vb._porCodigo).map(function (xb) { return vb._porCodigo[xb]; }) : null;
ub = sb.linhasOrcDe(tb, wb);
} catch (xb) { ub = []; }
if (ub.length) Ka(rb[3], rb[3] === "infilum" ? "iluminação viária" : "sinalização viária", { linhas: ub.map(function (xb) { xb.horas = []; return xb; }), resumo: null, peso: false });
}); });
[["telhados", "telhado"], ["bordas", "borda"], ["fundacoes", "fundacao"]].forEach(function ($a) {
pa(function () { qa(f(ia && ia[$a[0]]), Y[$a[1]], function (ab) {
if (!ab || ab.id == null) return;
var bb = La[$a[1]].toLowerCase() + " " + ab.id;
if (!f(ab.servicos).length) {
var cb = Ma(ab, $a[1]); if ($a[1] !== "fundacao") cb.peso = false;
if ($a[1] === "borda" && ab.tipoBorda === "testeira" && ab.ok && e(ab.comprimento, 0) > 0 && f(ia && ia.telhados).some(function (fb) { return fb && String(fb.id) === String(ab.telhado) && fb.conjunto; })) {
cb.linhas[0].descricao = "Testeira do conjunto (" + String(Math.round(e(ab.alturaEf, 0) * 1000) / 10).replace(".", ",") + " cm de altura) sem composição";
cb.linhas[0].unidadeQto = "m"; cb.linhas[0].quantidade = e(ab.comprimento, 0); cb.linhas[0].medida = "comprimento";
cb.linhas[0].avisos = ["FORA do total: não há composição para a testeira (o 100327 é rufo de corte de 33 cm e a testeira tem a altura acima mais as dobras, desenvolvimento não conferido); a quantidade está aqui para o orçamentista compor"];
}
Ka(ab.id, bb, cb); return;
}
if (ab.ok === false) {
var db = La[$a[1]].toLowerCase() + " sem geometria (" + (f(ab.avisos)[0] || "confira as Propriedades") + "): sem quantidade — pendente";
Ka(ab.id, bb, { linhas: (sa && sa.limparServicos ? sa.limparServicos(ab.servicos) : []).map(function (fb, gb) {
return { codigo: fb.codigo, descricao: La[$a[1]] + " " + ab.id, unidade: "", unidadeQto: (sa.MEDIDAS_ORC || {})[fb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + gb, medida: fb.medida, avisos: [db] };
}), resumo: null, peso: false });
return;
}
var eb = S(ab, 0, ka, la, Ca(ab.id)); if ($a[1] !== "fundacao") eb.peso = false;
if ($a[1] === "fundacao") eb.linhas.forEach(function (fb) {
if ((fb.medida === "aco" || fb.medida === "acoEstacas") && fb.status === "unidade") { fb.status = "pendente"; fb.avisos = ["informe a taxa de aço (kg/m³) " + (fb.medida === "aco" ? "da fundação" : "das estacas") + " em Propriedades — sem ela o aço não tem quantidade"]; }
});
Ka(ab.id, bb, eb);
}); });
});
pa(function () { qa(f(ia && ia.volumes), null, function ($a) {
var ab = "volume " + ($a.categoria || "") + " " + $a.id; Ja = Y[$a.categoria] || "outros";
if (!f($a.servicos).length) { var bb = Ma($a, "volume"); bb.linhas[0].descricao = "Volume (" + ($a.categoria || "genérico") + ") sem composição"; Ka($a.id, ab, bb); return; }
Ka($a.id, ab, S($a, 0, ka, la));
}); });
var Sa = j("BimInst", "./biminst.js");
pa(function () { qa(f(ia && ia.familias), null, function ($a) {
var ab = typeof ja === "function" ? ja($a.famId, $a.tipoId, $a.inst) : null;
if (ab && Sa && Sa.familiaMep && Sa.familiaMep(ab, $a)) return;
Ja = $($a.famId, (ab && ab.categoria) || (la && (la.categoriaFam || la.categoriaFamFases) ? (la.categoriaFam || la.categoriaFamFases)($a.famId) : ""));
if (!ab) {
Ka($a.id, "família " + $a.famId, { linhas: [{ codigo: "", descricao: "família \"" + $a.famId + "\" não está na biblioteca deste aparelho", unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["família não carregada"], horas: [], servico: "principal" }], resumo: null, peso: { ok: false, kg: null, motivo: "família não carregada" } });
return;
}
var bb = la && la.marmoraria ? I($a, ab, la.marmoraria, la) : null;
if (bb) { Ka($a.id, bb.rotulo, bb); return; }
Ka($a.id, (ab.quantitativo && ab.quantitativo.descricao) || $a.famId, H(ab, ka, la, $a.servicos, Ca($a.id)));
}); });
pa(function () { Ja = "acabamento";
var $a = j("BimAcabamento", "./bimacabamento.js"), ab = f(ia && ia.ambientes);
if ($a && ab.length) {
var bb = $a.quantidades(xa, { avaliarFam: typeof ja === "function" ? ja : null, vaos: za, forroDe: la && la.forroDe, niveis: la && la.niveis });
ab.forEach(function (cb) {
if (!cb || cb.id == null) return;
var db = U(cb, bb.porId[String(cb.id)], ka, la, Ca(cb.id));
if (db.linhas.length) Ka(cb.id, "ambiente " + (d(cb.nome) || "Ambiente") + (cb.calc && cb.calc.numeroAuto && !cb.numero ? " " + cb.calc.numeroAuto : (cb.numero ? " " + cb.numero : "")), db);
});
} });
var Ta = j("BimInst", "./biminst.js");
var Ua = { tomada: 1, interruptor: 1, luminaria: 1, quadro: 1, placa: 1, fita_led: 1, driver_led: 1 }, Va = null, Wa = {};
var Xa = function ($a) {
var ab = j("FamiliaCusto", "./familiacusto.js"); if (!ab || !Ua[d($a.pecaOrc)] || $a.referenciaMercado || $a.mercadoSemPrecoId) return null;
if ($a.codigo) { var bb = ka.obter(d($a.codigo)); if (!bb || !bb._semPrecoUF) return null; }
if (!Va) { Va = {}; f(ia.familias).forEach(function (gb) { if (gb && gb.id != null) Va[String(gb.id)] = gb; }); }
var cb = Va[String($a.id)], db = cb && !f(Ca(cb.id)).some(function (gb) { return gb && d(gb.codigo) === "FORA-ESCOPO"; }) ? F(ab, cb.famId, typeof ja === "function" ? ja(cb.famId, cb.tipoId, cb.inst) : null, cb.tipoId) : null; if (!db || db.tipo === "incluso") return null;
var eb = t({ id: $a.id, codigo: db.codigo, unidade: $a.unidade, quantidade: $a.quantidade, descricao: $a.descricao, rotulo: $a.rotulo }, ka, la); if (eb.status !== "ok") return null;
eb.codigoOrigem = "familia-custo"; var fb = db.tipo === "propria" ? ka.obter(db.codigo) : null;
if (fb && fb.provisorio) eb.provisorio = { motivo: fb.provisorio };
if (fb && fb.observacao) eb.avisos.push(fb.observacao);
G(eb, db, $a.unidade);
if ($a.codigo) eb.avisos.push("a composição SINAPI " + $a.codigo + " é publicada sem o preço do material: no lugar dela entra a composição própria");
return C(eb);
};
pa(function () { if (Ta && Ta.servicosOrc && ia && ia.instalacoes) qa(Ta.servicosOrc(ia, ja), null, function ($a) {
var ab; Ja = _($a);
if (Wa[String($a.id)] && Ua[d($a.pecaOrc)]) return;
var bb = null, cb = Xa($a);
if (cb) { Wa[String($a.id)] = 1; Ka($a.id, $a.rotulo, { linhas: [cb], resumo: null, peso: false }); return; }
if ($a.codigo) { ab = C(t({ id: $a.id, codigo: $a.codigo, unidade: $a.unidade, quantidade: $a.quantidade, descricao: $a.descricao, rotulo: $a.rotulo, semPrecoPendente: !!$a.mercadoSemPrecoId }, ka, la)); ab.codigoOrigem = "mapa";
if ($a.moDe) { bb = [ab].concat(B($a, ka, la)); (ab.avisos = ab.avisos || []).push($a.observacao); }
else if ($a.moFalta) (ab.avisos = ab.avisos || []).push($a.moFalta);
else if (/usada como análoga|usada a de esgoto:subcoletor /.test(d($a.observacao))) (ab.avisos = ab.avisos || []).push($a.observacao);
if (ab.semPrecoUF && $a.mercadoSemPreco && e($a.mercadoSemPreco.valor) > 0) {
var db = $a.mercadoSemPreco, eb = h($a.quantidade), fb = g(e(db.valor) * eb);
var gb = { codigo: "REF-MERC:" + db.id, descricao: $a.rotulo + " — material: " + db.texto, unidade: (db.unidade || "UN").toUpperCase(), unidadeQto: $a.unidade, quantidade: eb, status: "ok", horas: [], servico: $a.id,
unitario: g(e(db.valor)), custo: { mo: 0, mat: fb, eq: 0, total: fb }, codigoOrigem: "mercado", referenciaMercado: db,
avisos: ["a composição SINAPI " + $a.codigo + " não tem preço publicado nesta UF: o material pela " + db.texto + " — " + db.criterio + "; a mão de obra pela própria " + $a.codigo + " (analítico)"] };
gb.provisorio = { motivo: db.provisorio && db.motivo ? db.motivo : "referência de mercado da fita/driver — conferir com o fornecedor" };
if (!gb.provisorio && e(db.nFontes, 0) === 1) gb.provisorio = { motivo: "1 fonte — conferir" };
bb = [gb, C(z({ id: $a.id, rotulo: $a.rotulo, unidade: $a.unidade, quantidade: $a.quantidade,
moDe: { codigo: $a.codigo, unidade: ab.unidade, descricao: ab.descricao, observacao: "a própria composição " + $a.codigo + ", sem preço de material nesta UF" } }, ka, la))];
}
else if (ab.semPrecoUF) { ab.faltaMercado = true; ab.avisos.push("a referência de mercado do material (" + $a.mercadoSemPrecoId + ") não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"); } }
else if ($a.referenciaMercado && e($a.referenciaMercado.valor) > 0) {
var hb = $a.referenciaMercado, ib = h($a.quantidade), jb = g(e(hb.valor) * ib);
ab = { codigo: "REF-MERC:" + hb.id, descricao: $a.rotulo + " — " + hb.texto, unidade: (hb.unidade || "UN").toUpperCase(), unidadeQto: $a.unidade, quantidade: ib, status: "ok", horas: [], servico: $a.id,
unitario: g(e(hb.valor)), custo: { mo: 0, mat: jb, eq: 0, total: jb }, codigoOrigem: "mercado", referenciaMercado: hb,
avisos: ["sem composição SINAPI (" + $a.motivo + "): " + hb.texto + " — " + hb.criterio] };
if (hb.provisorio) ab.provisorio = { motivo: hb.motivo || "provisório — cotar com o fornecedor" };
if (!ab.provisorio && e(hb.nFontes, 0) === 1) ab.provisorio = { motivo: "1 fonte — conferir" };
if ($a.moDe) bb = [ab].concat(B($a, ka, la)); else if ($a.moFalta) ab.avisos.push($a.moFalta);
}
else ab = { codigo: "", descricao: $a.rotulo, unidade: "", unidadeQto: $a.unidade, quantidade: h($a.quantidade), status: "pendente", avisos: [$a.motivo], horas: [], servico: $a.id };
if ($a.semPrecoBase) ab.semPrecoBase = true;
Ka($a.id, $a.rotulo, { linhas: bb || [ab], resumo: null, peso: false });
}); });
var Ya = j("EleCircuitos", "./elecircuitos.js");
var Za = j("InstMontagem", "./instmontagem.js");
var _a = [];
pa(function () { if (ia && Ya && Ya.servicosOrc) { try { _a = Ya.servicosOrc(ia, ja) || []; } catch ($a) { _a = []; } } });
pa(function () { if (ia && Za) { try { _a = _a.concat(Za.extrasEletrica(ia, ja)); } catch ($a) { } } });
pa(function () {
qa(_a, "ele_fiacao", function ($a) {
var ab;
if ($a.codigo) { ab = C(t({ id: $a.id, codigo: $a.codigo, unidade: $a.unidade, quantidade: $a.quantidade, rotulo: $a.rotulo }, ka, la)); ab.codigoOrigem = "eletrica"; if ($a.observacao) (ab.avisos = ab.avisos || []).push($a.observacao);
if ($a.provisorio || /provisório/.test(d($a.observacao))) ab.provisorio = { motivo: $a.observacao || "provisório — cotar com o fornecedor" }; }
else ab = { codigo: "", descricao: $a.rotulo, unidade: "", unidadeQto: $a.unidade, quantidade: h($a.quantidade), status: "pendente", avisos: [$a.motivo], horas: [], servico: $a.id };
Ka($a.id, $a.rotulo, { linhas: [ab], resumo: null, peso: false });
});
});
pa(function () { Ja = "ele_fiacao"; if (va) {
var $a = la && (la.categoriaFamFases || la.categoriaFam);
va.demolir.forEach(function (bb) {
var cb = ua.servicoDemolicao(bb, va.mapa), db = cb.rotulo || ("Demolição — " + bb.rotulo), eb, fb = null;
if (cb.codigo && cb.medida !== "un") {
var gb = bb.origem === "familia" && Aa && Aa.resolver && $a ? Aa.resolver({ caixas: [], coberturas: [], familias: [bb.el] }, { avaliarFam: typeof ja === "function" ? ja : null, categoriaFam: $a }).porId[String(bb.id)] : Ca(bb.id);
fb = gb && Aa && Aa.quantidade ? Aa.quantidade(gb, cb.medida) : null;
}
if (!cb.codigo) eb = { codigo: "", descricao: db + " (" + bb.rotulo + ")", unidade: "", unidadeQto: (sa && sa.MEDIDAS_ORC || {})[cb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao", avisos: [cb.motivo] };
else if (cb.medida !== "un" && !fb) eb = { codigo: cb.codigo, descricao: db + " (" + bb.rotulo + ")", unidade: "", unidadeQto: (sa && sa.MEDIDAS_ORC || {})[cb.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao",
avisos: ["a medida \"" + cb.medida + "\" não existe para " + bb.rotulo + " no registro de parâmetros — pendente"] };
else {
eb = C(t({ id: "demolicao", codigo: cb.codigo, unidade: fb ? fb.def.un : "un", quantidade: fb ? (fb.valorOrc != null ? fb.valorOrc : fb.valor) : 1, rotulo: db }, ka, la));
if (fb) { eb.param = fb.def.id; eb.paramNome = fb.def.nome; }
}
eb.bloco = "demolicao"; eb.medida = cb.medida; eb.codigoOrigem = cb.fonte || "mapa"; eb.fase = va.fase; eb.statusFase = bb.status;
Ka(bb.id, db + " — " + bb.rotulo, { linhas: [eb], resumo: y([eb], la), peso: false });
});
var ab = wa && wa.fases && wa.fases.reforma ? j("BimConstruirDemolir", "./bimconstruirdemolir.js") : null;
if (ab) ab.servicosOrc(wa, { avaliarFam: typeof ja === "function" ? ja : null, vaos: za, forroDe: la && la.forroDe, niveis: la && la.niveis }).forEach(function (bb) {
var cb;
if (bb.codigo) cb = C(t({ id: "demolicao", codigo: bb.codigo, unidade: bb.unidade, quantidade: bb.quantidade, rotulo: bb.rotulo }, ka, la));
else cb = { codigo: "", descricao: bb.rotulo, unidade: "", unidadeQto: bb.unidade, quantidade: h(bb.quantidade), status: "pendente", horas: [], servico: "demolicao", avisos: [bb.motivo] };
cb.bloco = "demolicao"; cb.medida = "area"; cb.codigoOrigem = "mapa"; cb.fase = va.fase; cb.statusFase = "existente";
Ka(bb.id, bb.rotulo, { linhas: [cb], resumo: y([cb], la), peso: false });
});
} });
pa(function () {
var $a = Fa.fechar();
var ab = $a.filter(function (eb) { return eb.status === "ok"; });
var bb = y(ab.map(function (eb) { return { status: "ok", custo: eb.custo, duracaoDias: eb.duracaoDias, horas: eb.horas }; }), la);
var cb = {
porComposicao: $a, elementos: Da, resumo: bb,
peso: { kg: g(Ga), comPeso: Ha, semPeso: Ia },
pendencias: $a.filter(function (eb) { return eb.status !== "ok" && eb.status !== "fora-escopo"; }),
foraEscopo: $a.filter(function (eb) { return eb.status === "fora-escopo" && !eb.opcional; }),
opcionais: $a.filter(function (eb) { return !!eb.opcional; }),
pendenciasPreco: $a.filter(function (eb) { return eb.status === "ok" && eb.provisorio; })
};
if (va) {
var db = function (eb) { return g(ab.filter(function (fb) { return (fb.bloco || "construcao") === eb; }).reduce(function (fb, gb) { return fb + gb.custo.total; }, 0)); };
cb.fases = { fase: va.fase, lista: va.lista, n: va.n, avisos: va.avisos,
construcao: db("construcao"), demolicao: db("demolicao"),
demolidos: va.demolir.map(function (eb) { return eb.id; }),
existentes: va.existentes.map(function (eb) { return { id: eb.id, rotulo: eb.rotulo }; }),
fora: va.fora.map(function (eb) { return { id: eb.id, rotulo: eb.rotulo, status: eb.status }; }) };
}
if (wa && wa.opcoesEscolha) cb.opcoes = wa.opcoesEscolha;
na = cb;
});
return { passo: ra, get saida() { return na; } };
}
function fa(ia, ja, ka) {
var la = {
obter: function (ma) {
var na = ia && ia.obter ? ia.obter(ma) : null;
if (!na && ka && ka.obter && /^PROP-/i.test(String(ma))) { var oa = ka.obter(ma); if (oa) { var pa = {}; Object.keys(oa).forEach(function (Ea) { pa[Ea] = oa[Ea]; }); pa._precoFonte = "propria"; return pa; } }
if (!na && /^PROP-/i.test(String(ma))) { var qa = j("FamiliaCusto", "./familiacusto.js"), ra = qa ? qa.compor(ma, la) : null; if (ra) { ra._precoFonte = "propria"; return ra; } }
if (!na) {
var sa = ja && ja.obter ? ja.obter(ma) : null, ta = null;
if (sa && /insumo/i.test(String(sa.tipo || sa.tipoItem || "")) && e(sa.custoUnitario, 0) > 0) ta = { descricao: sa.descricao, unidade: sa.unidade, custoUnitario: e(sa.custoUnitario, 0), categoria: sa.categoria, origem: "sintético da UF" };
else if (ia && ia.insumo) { var ua = ia.insumo(ma); if (ua && e(ua.custoUnitario, 0) > 0) ta = { descricao: ua.descricao, unidade: ua.unidade, custoUnitario: e(ua.custoUnitario, 0), categoria: ua.categoria, origem: ua.origemPreco === "SP" ? "analítico (preço de SP atribuído pela CAIXA)" : "analítico" }; }
if (!ta) return null;
var va = String(ta.categoria || "").toUpperCase(), wa = ta.custoUnitario, xa = /M[ÃA]O/.test(va) ? wa : 0, ya = /EQUIP/.test(va) ? wa : 0;
return { codigo: String(ma), descricao: ta.descricao, unidade: ta.unidade, custoUnitario: wa, custoMO: xa, custoMAT: xa || ya ? 0 : wa, custoEQ: ya, insumos: [], tipoItem: "insumo",
_precoFonte: "insumo", _precoAviso: "insumo SINAPI " + ma + " (não é composição): só o fornecimento, pelo preço do insumo (" + ta.origem + ")" };
}
var za = ja && ja.obter ? ja.obter(ma) : null, Aa = za ? e(za.custoUnitario, NaN) : NaN;
if (!za && ja && typeof ja.obterSemPreco === "function" && ja.obterSemPreco(ma)) {
var Ba = {}; Object.keys(na).forEach(function (Ea) { Ba[Ea] = na[Ea]; }); Ba._semPrecoUF = true; return Ba;
}
if (!za || !isFinite(Aa) || Math.abs(Aa - e(na.custoUnitario)) < 0.005) return na;
var Ca = e(na.custoMO) + e(na.custoMAT) + e(na.custoEQ), Da = {};
Object.keys(na).forEach(function (Ea) { Da[Ea] = na[Ea]; });
Da.custoUnitario = Aa;
Da.custoMO = Ca > 0 ? Aa * e(na.custoMO) / Ca : 0; Da.custoMAT = Ca > 0 ? Aa * e(na.custoMAT) / Ca : Aa; Da.custoEQ = Ca > 0 ? Aa * e(na.custoEQ) / Ca : 0;
Da._precoFonte = "sintetica";
if (Math.abs(Aa - e(na.custoUnitario)) > 0.005 * Math.max(Math.abs(Aa), 0.01))
Da._precoAviso = "preço da base do orçamento (" + g(Aa) + ") difere do analítico (" + g(na.custoUnitario) + ") em mais de 0,5%: MO/MAT/EQ na proporção do analítico — confira a competência das duas bases";
return Da;
}
};
return la;
}
function ga(ia, ja) {
ja = ja || {};
if (ja.porDisciplina) {
var ka = { nome: ja.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: [], fora: [], foraEscopo: [], opcionais: [], etapas: [], ordem: [] };
ca(ia, ja.opcoes).forEach(function (pa) {
if (ja.disciplinas && ja.disciplinas.indexOf(pa.disciplina) < 0) return;
var qa = ga({ porComposicao: pa.porComposicao }, {}); qa.itens.forEach(function (ra) { ra.etapa = pa.nome; });
qa.fora.forEach(function (ra) { ra.etapa = pa.nome; });
if (qa.itens.length || qa.fora.length) ka.ordem.push({ id: pa.id, nome: pa.nome, disciplina: pa.disciplina });
if (qa.itens.length) ka.etapas.push({ id: pa.id, nome: pa.nome, disciplina: pa.disciplina, custo: pa.custo, itens: qa.itens.length });
ka.itens = ka.itens.concat(qa.itens); ka.fora = ka.fora.concat(qa.fora); ka.foraEscopo = ka.foraEscopo.concat(qa.foraEscopo); ka.opcionais = ka.opcionais.concat(qa.opcionais);
});
return ka;
}
var la = [], ma = [], na = [], oa = [];
f(ia && ia.porComposicao).forEach(function (pa) {
if (pa.status === "ok" && pa.quantidade > 0) {
var qa = { codigo: pa.codigo, descricao: pa.descricao, unidade: pa.unidade, quantidade: h(pa.quantidade), elementos: pa.elementos.slice() };
if (pa.bloco === "demolicao") qa.bloco = "demolicao";
if (/^REF-MERC:/.test(String(pa.codigo)) && pa.custo && pa.quantidade > 0) qa.mercado = { custoUnitario: g(pa.custo.total / pa.quantidade), baseFonte: "MERCADO" };
if (/^MO-ANAL:/.test(String(pa.codigo)) && pa.custo && pa.quantidade > 0) qa.mercado = { custoUnitario: g(pa.custo.total / pa.quantidade), custoMO: g(pa.custo.mo / pa.quantidade), baseFonte: "SINAPI-MO" };
if (/^PROP-/.test(String(pa.codigo)) && pa.provisorio) qa.provisorio = { motivo: pa.provisorio.motivo };
if (qa.mercado && pa.provisorio) qa.mercado.provisorio = { motivo: pa.provisorio.motivo };
if (/^MARM:/.test(String(pa.codigo)) && pa.custo && pa.quantidade > 0) qa.mercado = { custoUnitario: g(pa.custo.total / pa.quantidade), baseFonte: "MARMORARIA" };
if (pa.estimativa) { qa.estimativa = { motivo: pa.estimativa }; qa.descricao = d(qa.descricao) + " — " + pa.estimativa; }
la.push(qa);
}
else if (pa.semPrecoBase && pa.status === "pendente" && pa.quantidade > 0) {
la.push({ codigo: "", descricao: pa.descricao + " (sem composição SINAPI)", unidade: pa.unidade, quantidade: h(pa.quantidade), elementos: pa.elementos.slice(),
semPreco: { motivo: (pa.avisos || [])[0] || "sem composição SINAPI" } });
}
else if (pa.opcional) oa.push({ grupo: pa.opcional.grupo, codigo: pa.codigo, descricao: pa.descricao, quantidade: pa.quantidade, total: pa.opcional.total, elementos: pa.elementos.slice() });
else if (pa.status === "fora-escopo") na.push({ codigo: pa.codigo, descricao: pa.descricao, status: pa.status, quantidade: pa.quantidade, motivo: (pa.avisos || [])[0] || "fora do escopo da obra", elementos: pa.elementos.slice() });
else ma.push({ codigo: pa.codigo, descricao: pa.descricao, status: pa.status, unidade: pa.unidade, quantidade: pa.quantidade, motivo: (pa.avisos || [])[0] || (pa.status === "ok" ? "quantidade zero" : pa.status), elementos: pa.elementos.slice() });
});
return { nome: ja.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: la, fora: ma, foraEscopo: na, opcionais: oa };
}
var ha = {
VERSAO: 1,
unidadeChave: k, mesmaUnidade: l, funcaoDe: m, chaveFuncao: n,
orcar: t, linhaMoAnaloga: z, daFamilia: H, daMarmoraria: I, daElemento: S, daAmbiente: U, doModelo: da, doModeloPassos: ea, resumir: y,
medidasDaCategoria: Q, pecaRegistro: P,
volumeSolido: u, pesoSolidos: w, pesoPorDescricao: x,
baseComPreco: fa, paraOrcamento: ga, porDisciplina: ca, etapaFamilia: $, etapaInst: _, etapaServico: ba
};
a.OrcModelo = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
