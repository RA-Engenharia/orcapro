/*RA:33e49cd7dea0e4d910b345239e769e29:1ed7b2f11796f2d69f34efd15b794ee6*/
(function (a) {
"use strict";
function b(fa) {
if (a[fa]) return a[fa];
if (typeof require === "function") {
var ga = { Orcamento: "orcamento", Arred: "arredondamento", Bdi: "bdi", Util: "util", EncargosTab: "encargostab", LicitacaoDocs: "licitacaodocs", Bases: "bases", Analitico: "analitico", Licitacao: "licitacao", CronoEstilo: "cronoestilo" }[fa];
if (ga) { try { var ha = require("./" + ga + ".js"); if (ha) return ha; } catch (ia) {} }
}
return null;
}
function c(fa) { return String(fa == null ? "" : fa).trim(); }
function d(fa) { var ga = b("Util"); return ga && ga.num ? ga.num(fa) : (Number(fa) || 0); }
function e(fa) { return String(fa == null ? "" : fa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(fa, ga) { var ha = Math.pow(10, ga), ia = fa < 0 ? -1 : 1; return ia * Math.round(Math.abs(fa) * ha + 1e-9) / ha; }
function g(fa, ga) {
fa = Number(fa) || 0;
var ha = f(fa, ga).toFixed(ga), ia = ha.charAt(0) === "-";
if (ia) ha = ha.slice(1);
var ja = ha.split(".");
ja[0] = ja[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (ia ? "-" : "") + ja.join(",");
}
function h(fa) { return "R$ " + g(fa, 2); }
function i(fa) { return g(fa, 2) + "%"; }
function j(fa) { return Math.round(fa * 100 + (fa < 0 ? -1e-9 : 1e-9)); }
function k(fa) {
var ga = String(fa == null ? "" : fa).toUpperCase();
try { ga = ga.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (ha) {}
return ga.replace(/[^A-Z0-9]/g, "");
}
function l(fa) { return Array.isArray(fa) ? fa : []; }
function m(fa) { return "[PREENCHER: " + fa + "]"; }
function n(fa, ga) { return c(fa) ? e(fa) : '<span class="ld-p0">' + e(m(ga)) + '</span>'; }
var o = ["MO", "MAT", "EQ", "OUTROS"];
var p = { MO: "Mão de obra", MAT: "Material", EQ: "Equipamento", OUTROS: "Serviço/auxiliar" };
function q(fa) {
if (fa && String(fa.tipo || "").toUpperCase() === "COMPOSICAO") return "OUTROS";
var ga = String((fa && fa.categoria) || "").toUpperCase();
return (ga === "MO" || ga === "MAT" || ga === "EQ") ? ga : "OUTROS";
}
var r = { A: 80, B: 95 };
function s(fa) {
var ga = c(fa.baseFonte || fa.origem).toUpperCase();
return (!ga || ga === "PROPRIO" || ga === "PROPRIA") ? "PROPRIA" : ga;
}
function t(fa) {
if (fa === "PROPRIA") return "Própria";
var ga = b("Bases");
return (ga && ga.rotuloCurto) ? ga.rotuloCurto(fa) : fa;
}
function u(fa) {
var ga = s(fa), ha = b("Bases");
if (ga === "PROPRIA" || ga === "OUTRA" || !c(fa.codigo)) return false;
if (ha && ha.META) return !!ha.META[ga];
return /^(SINAPI|SICRO|SIURB|SEINFRA|SETOP|SUDECAP|ORSE|IOPES|AGESUL|DERPR|SEDOP|CAERN|AGETOP|CDHU|CPOS|SCO|FDE|EMOP|DEINFRA|DER)/.test(ga);
}
function v(fa) { return fa === "SINAPI" || fa === "SINAPI_DES"; }
function w(fa) {
var ga = c(fa), ha = /^(\d{4})-(\d{2})/.exec(ga);
if (ha) return ha[2] + "/" + ha[1];
return ga;
}
function x(fa, ga) {
var ha = fa.length, ia = [], ja = 0, ka;
for (ka = 0; ka < ha; ka++) { ia.push(j(fa[ka])); ja += ia[ka]; }
var la = j(ga) - ja;
if (la !== 0 && ha) {
var ma = fa.map(function (na, oa) { return { k: oa, r: na * 100 - ia[oa] }; });
ma.sort(function (na, oa) { return la > 0 ? (oa.r - na.r) : (na.r - oa.r); });
for (ka = 0; ka < Math.abs(la); ka++) ia[ma[ka % ha].k] += la > 0 ? 1 : -1;
}
return ia.map(function (na) { return na / 100; });
}
function y(fa, ga) {
var ha = fa.map(function (ma, na) { return { x: ma, k: na }; });
ha.sort(function (ma, na) { return (na.x.valor - ma.x.valor) || (ma.k - na.k); });
var ia = ga > 0 ? ga : ha.reduce(function (ma, na) { return ma + na.x.valor; }, 0);
var ja = 0, ka = { A: { qtd: 0, valor: 0, pct: 0 }, B: { qtd: 0, valor: 0, pct: 0 }, C: { qtd: 0, valor: 0, pct: 0 } };
var la = ha.map(function (ma) {
ja += ma.x.valor;
var na = ia > 0 ? ma.x.valor / ia * 100 : 0, oa = ia > 0 ? ja / ia * 100 : 0;
var pa = oa <= r.A + 1e-9 ? "A" : (oa <= r.B + 1e-9 ? "B" : "C");
ka[pa].qtd++; ka[pa].valor += ma.x.valor;
var qa = {}; for (var ra in ma.x) qa[ra] = ma.x[ra];
qa.pct = na; qa.acum = oa; qa.classe = pa;
return qa;
});
["A", "B", "C"].forEach(function (ma) { ka[ma].valor = f(ka[ma].valor, 2); ka[ma].pct = ia > 0 ? ka[ma].valor / ia * 100 : 0; });
return { linhas: la, total: f(ia, 2), resumo: ka };
}
function z(fa, ga, ha) {
var ia = null, ja = "";
if (Array.isArray(fa.insumos) && fa.insumos.length) { ia = fa.insumos; ja = "composição gravada no item"; }
else if (ha.composicoes && ha.composicoes[String(fa.codigo)] && Array.isArray(ha.composicoes[String(fa.codigo)].insumos)) {
ia = ha.composicoes[String(fa.codigo)].insumos; ja = c(ha.composicoes[String(fa.codigo)].fonte) || "composição informada";
} else if (v(s(fa))) {
var ka = b("Analitico");
if (ka && ka.carregado && typeof ka.obter === "function" && c(ka.uf).toUpperCase() === c(ga.uf).toUpperCase()) {
var la = ka.obter(fa.codigo);
if (la && Array.isArray(la.insumos) && la.insumos.length) { ia = la.insumos; ja = "analítico SINAPI " + c(ka.uf) + " " + w(ka.competencia); }
}
}
if (!ia) return null;
var ma = ia.map(function (na) {
var oa = d(na.coeficiente), pa = d(na.custoUnitario);
return { codigo: c(na.codigo), descricao: c(na.descricao), unidade: c(na.unidade), fonte: c(na.fonte), coef: oa, cu: pa, ct: oa * pa, cat: q(na), auxiliar: String(na.tipo || "").toUpperCase() === "COMPOSICAO" };
});
return { insumos: ma, origem: ja };
}
var A = [["AC", "Administração central"], ["S", "Seguros"], ["R", "Riscos"], ["G", "Garantias"], ["DF", "Despesas financeiras"], ["L", "Lucro"], ["I", "Tributos sobre o faturamento (PIS, COFINS, ISS, CPRB)"]];
function B(fa, ga, ha, ia) {
var ja = b("Bdi"), ka = ja && ja.FAIXAS_TCU ? ja.FAIXAS_TCU[ha] : null;
var la = { pct: ga, tipoObra: ha, tipoObraRotulo: ka ? ka.label : ha, tipoInformado: !!ia, faixa: ka ? { min: ka.min, max: ka.max } : null,
aviso: ja && ja.avisoFaixa ? ja.avisoFaixa(ga, ha) : null, parcelas: null, calculado: null, incoerente: false, formula: "BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) / (1 − I) ] − 1" };
if (fa && typeof fa === "object" && A.some(function (ma) { return d(fa[ma[0]]) > 0; })) {
la.parcelas = A.map(function (ma) { return { sigla: ma[0], nome: ma[1], pct: d(fa[ma[0]]) }; });
la.calculado = ja.calcular(fa);
la.incoerente = Math.abs(la.calculado - ga) > 0.05;
}
return la;
}
function C(fa, ga, ha, ia, ja) {
var ka = b("EncargosTab"), la = b("LicitacaoDocs");
var ma = c(ga.encargos && ga.encargos.tipo) === "nao_desonerado" ? "nao_desonerado" : "desonerado";
if (typeof fa.desonerado === "boolean") ma = fa.desonerado ? "desonerado" : "nao_desonerado";
var na = { ok: false, regime: ma, regimeRotulo: ma === "desonerado" ? "desonerado" : "não desonerado", uf: c(fa.uf).toUpperCase(), declarado: null, avisos: [], outroRegime: null };
var oa = d(ga.encargos && ga.encargos.horista), pa = d(ga.encargos && ga.encargos.mensalista);
if (oa > 0 || pa > 0) na.declarado = { horista: oa, mensalista: pa };
var qa = ia.encargos || null;
if (!qa && ha && ka && ka.todas) {
var ra = ka.todas().filter(function (va) { return va && ka.regimeDe(va.regime) === ma && c(va.uf).toUpperCase() === na.uf; });
ra.sort(function (va, wa) { return c(wa.competencia) < c(va.competencia) ? -1 : (c(wa.competencia) > c(va.competencia) ? 1 : 0); });
qa = ra[0] || null;
var sa = ka.todas().filter(function (va) { return va && ka.regimeDe(va.regime) !== ma && c(va.uf).toUpperCase() === na.uf; })[0];
if (sa) { var ta = ka.totaisDe(sa); na.outroRegime = { regime: ka.regimeDe(sa.regime) === "desonerado" ? "desonerado" : "não desonerado", horista: ta.horista, mensalista: ta.mensalista }; }
}
if (!qa || !la || !la.parseEncargos) {
na.motivo = !ha && !ia.encargos
? "As bases usadas (fora da SINAPI) publicam encargos próprios que o OrçaPRO ainda não tem em tabela: informe a tabela oficial da base. Nenhum valor foi estimado."
: "Não há tabela de encargos da base para a UF " + (na.uf || "(não informada)") + " no regime " + na.regimeRotulo + ". Nenhum valor foi estimado.";
ja.bloqueios.push("Encargos sociais: " + na.motivo);
return na;
}
var ua = la.parseEncargos({ encargos: { linhas: qa.linhas }, tabelas: { desonerado: ka.regimeDe(qa.regime) === "desonerado" }, regimeConfirmado: true });
if (!ua.ok) { na.motivo = ua.motivo; ja.bloqueios.push("Encargos sociais: " + ua.motivo); return na; }
na.ok = true; na.grupos = ua.grupos; na.total = ua.total; na.avisos = ua.avisos || [];
na.fonte = c(qa.fonte); na.rotulo = c(qa.rotulo); na.competencia = c(qa.competencia); na.url = c(qa.url);
if (na.declarado && (Math.abs(na.declarado.horista - ua.total.horista) > 0.015 || Math.abs(na.declarado.mensalista - ua.total.mensalista) > 0.015)) {
na.divergeDeclarado = true;
ja.conferir.push("Encargos: o orçamento declara horista " + i(na.declarado.horista) + " / mensalista " + i(na.declarado.mensalista) + " e a tabela da base dá " + i(ua.total.horista) + " / " + i(ua.total.mensalista) + ". Conferir qual vale.");
}
return na;
}
function D(fa, ga) {
ga = ga || {};
var ha = b("Orcamento"), ia = b("Arred"), ja = b("Bdi");
if (!fa || !ha || !ia) return { ok: false, erro: "Orçamento ou módulos de cálculo indisponíveis." };
var ka = ha.calcular(fa), la = ka.cfg;
var ma = ka.linhas || [];
if (!ma.length) return { ok: false, erro: "O orçamento não tem itens." };
var na = ka.modo, oa = ka.pct, pa = ka.bdiNoPU;
var qa = { bloqueios: [], conferir: [], avisos: [] };
var ra = na === "nenhum" ? 1e-6 : 0.004;
var sa = [], ta = [], ua = {}, va = [];
ma.forEach(function (wb) {
var xb = wb.item || {}, yb = wb.quantidade, zb = d(xb.custoUnitario);
var Ab = ia.unitario(zb, na), Bb = ia.valor(yb * Ab, na);
var Cb = (wb.bdiPct != null) ? d(wb.bdiPct) : oa;
var Db = pa ? ia.unitario(zb * (1 + Cb / 100), na) : Ab;
var Eb = ia.valor(yb * Db, na);
if (Math.abs(Bb - wb.custoTotal) > ra || Math.abs(Eb - wb.precoTotal) > ra || Math.abs(Db - wb.precoUnit) > ra) {
va.push("item " + wb.numero + ": o pacote calcularia custo " + h(Bb) + " / preço " + h(Eb) + " e o orçamento tem " + h(wb.custoTotal) + " / " + h(wb.precoTotal));
}
var Fb = s(xb), Gb = u(xb);
var Hb = z(xb, fa, ga);
var Ib = {
numero: wb.numero, etapaIdx: wb.etapaIdx, codigo: c(wb.codigo), fonteChave: Fb, fonte: t(Fb), comBaseOficial: Gb,
descricao: c(wb.descricao), unidade: c(wb.unidade), quantidade: yb, custoBase: zb, cu: Ab, bdiPct: pa ? Cb : 0, bdiDiferenciado: !!wb.bdiDiferenciado, pu: Db, ct: Bb, pt: Eb,
opcional: !!wb.opcional, memoria: c(xb.memoriaCalculo), composicao: Hb, id: wb.itemId
};
if (!(zb > 0)) qa.bloqueios.push("Item " + wb.numero + " sem preço unitário.");
if (!(yb > 0)) qa.bloqueios.push("Item " + wb.numero + " sem quantidade.");
sa.push(Ib);
if (!ua[wb.etapaIdx]) {
ua[wb.etapaIdx] = { idx: wb.etapaIdx, codigo: c(wb.etapaCodigo), numero: String(wb.etapaIdx + 1), nome: c(wb.etapaNome).replace(/^[^A-Za-z0-9À-ÿ]+/, ""), opcional: !!wb.opcional, itens: [], custo: 0, total: 0, peso: 0 };
ta.push(ua[wb.etapaIdx]);
}
var Jb = ua[wb.etapaIdx]; Jb.itens.push(Ib); Jb.custo += Bb; Jb.total += Eb;
});
var wa = 0, xa = 0;
sa.forEach(function (wb) { wa += wb.ct; xa += wb.pt; });
var ya = ia.valor(wa, na);
var za = pa ? ia.valor(xa, na) : ia.valor(ja.aplicar(ya, oa), na);
if (Math.abs(ya - ka.custoDireto) > ra) va.push("o custo direto do pacote (" + h(ya) + ") difere do do orçamento (" + h(ka.custoDireto) + ")");
if (Math.abs(za - ka.precoVenda) > ra) va.push("o total do pacote (" + h(za) + ") difere do total do orçamento (" + h(ka.precoVenda) + ")");
if (ga.totalEsperado != null && Math.abs(za - d(ga.totalEsperado)) > ra) va.push("o total do pacote (" + h(za) + ") difere do total esperado pelo processo (" + h(d(ga.totalEsperado)) + ")");
if (va.length) return { ok: false, erro: "O pacote teria valores diferentes do orçamento: " + va.slice(0, 4).join("; ") + (va.length > 4 ? " e mais " + (va.length - 4) : "") + ". Corrija o orçamento antes de gerar o pacote.", divergencias: va };
var Aa = f(za - ya, 2);
var Ba = x(ta.map(function (wb) { return pa ? wb.total : wb.custo; }), pa ? za : ya);
ta.forEach(function (wb, xb) {
wb.custo = pa ? f(wb.custo, 2) : Ba[xb]; wb.total = pa ? Ba[xb] : wb.custo;
wb.peso = (pa ? za : ya) > 0 ? wb.total / (pa ? za : ya) * 100 : 0;
});
var Ca = pa ? za : ya;
sa.forEach(function (wb) { wb.peso = Ca > 0 ? (pa ? wb.pt : wb.ct) / Ca * 100 : 0; });
var Da = (la && la.licitacao) || {}, Ea = (la && la.orgao && typeof la.orgao === "object") ? la.orgao : {};
var Fa = c(fa.cliente && typeof fa.cliente === "object" ? fa.cliente.nome : fa.cliente);
var Ga = {
orgao: c(ga.orgao && ga.orgao.nome) || c(Ea.nome) || c(Da.orgao && Da.orgao.nome) || Fa,
obra: c(ga.obra) || c(fa.obra && fa.obra.nome) || c(fa.nome),
objeto: c(ga.objeto) || c(Da.objeto) || c(fa.obra && fa.obra.nome),
local: c(ga.local) || c(fa.obra && fa.obra.local),
uf: c(fa.uf).toUpperCase(), numero: c(fa.numero), processo: c(ga.processo) || c(Ea.processoId) || c(Da.processo),
data: c(ga.data) || c(fa.atualizadoEm) || c(fa.criadoEm),
recursoFederal: ga.recursoFederal === true,
arredondamento: ia.rotulo ? ia.rotulo(na) : na, incidencia: pa ? "BDI no preço unitário" : "BDI sobre o preço final (parcela única)"
};
if (!Ga.orgao) qa.conferir.push("Órgão contratante não informado: preencha o cliente do orçamento.");
if (!Ga.local) qa.conferir.push("Local da obra não informado.");
var Ha = {}, Ia = [];
sa.forEach(function (wb) {
if (!Ha[wb.fonteChave]) { Ha[wb.fonteChave] = { chave: wb.fonteChave, rotulo: wb.fonte, itens: 0, valor: 0 }; Ia.push(wb.fonteChave); }
Ha[wb.fonteChave].itens++; Ha[wb.fonteChave].valor += wb.pt;
});
var Ja = b("Licitacao"), Ka = [];
try { Ka = Ja && Ja.basesExigidas ? Ja.basesExigidas(fa) : []; } catch (wb) { Ka = []; }
var La = l(ga.bases).concat(Ka);
var Ma = Ia.map(function (wb) {
var xb = Ha[wb], yb = "", zb = "", Ab = "";
if (v(wb)) { yb = w(fa.competenciaSinapi); zb = Ga.uf; Ab = wb === "SINAPI_DES" ? "desonerado" : ""; }
else {
var Bb = La.filter(function (Cb) { return Cb && (c(Cb.fonte).toUpperCase() === wb || c(Cb.catId).toUpperCase() === wb); })[0];
if (Bb) { yb = w(Bb.competencia); zb = c(Bb.uf).toUpperCase(); Ab = c(Bb.regime); }
}
if (wb !== "PROPRIA" && wb !== "OUTRA" && !yb) qa.conferir.push("Base " + xb.rotulo + ": a competência não está registrada no orçamento; informe a data-base.");
return { chave: wb, rotulo: xb.rotulo, itens: xb.itens, valor: f(xb.valor, 2), competencia: yb, uf: zb, regime: Ab, oficial: wb !== "PROPRIA" && wb !== "OUTRA" };
});
Ga.bases = Ma;
Ga.dataBase = c(ga.dataBase) || Ma.filter(function (wb) { return wb.oficial && wb.competencia; }).map(function (wb) { return wb.rotulo + " " + wb.competencia; }).join(" · ");
var Na = Ma.some(function (wb) { return v(wb.chave); });
var Oa = (typeof fa.desonerado === "boolean") ? (fa.desonerado ? "desonerado" : "nao_desonerado") : (c(la.encargos && la.encargos.tipo) === "nao_desonerado" ? "nao_desonerado" : "desonerado");
Ga.regime = Oa === "desonerado" ? "desonerado" : "não desonerado";
Ga.bdiPct = oa;
var Pa = c(ga.tipoObra) || c(Ea.tipoBdi);
var Qa = B(fa.bdi && fa.bdi.params, oa, Pa || "edificacoes", !!Pa);
if (!Pa) qa.conferir.push("Tipo de obra para a faixa do BDI não informado: foi usada a faixa de edificações do Acórdão TCU 2.622/2013. Informe o tipo de obra.");
if (!Qa.parcelas) qa.bloqueios.push("Composição do BDI não informada (BDI digitado direto, " + i(oa) + "): o Acórdão TCU 2.622/2013 pede as parcelas. Nada foi decomposto.");
if (Qa.incoerente) qa.conferir.push("BDI: as parcelas dão " + i(Qa.calculado) + " e o orçamento aplica " + i(oa) + ".");
if (Qa.aviso) qa.conferir.push(Qa.aviso);
Qa.diferenciado = null;
var Ra = ga.bdiDiferenciado || null;
if (!Ra && ka.pctDiferenciado > 0 && !ka.bdiDiferenciadoIgnorado) {
Ra = { percentual: ka.pctDiferenciado, params: fa.bdiDiferenciado && fa.bdiDiferenciado.params,
itens: sa.filter(function (wb) { return wb.bdiDiferenciado; }).map(function (wb) { return wb.numero; }) };
}
if (ka.bdiDiferenciadoIgnorado) qa.conferir.push("Há item marcado com BDI diferenciado, mas o BDI incide sobre o preço final: o diferenciado não se aplica nessa incidência e foi ignorado.");
if (Ra && (d(Ra.percentual) > 0 || Ra.params)) {
var Sa = Ra, Ta = d(Sa.percentual) > 0 ? d(Sa.percentual) : ja.calcular(Sa.params);
Qa.diferenciado = B(Sa.params, Ta, "fornecimento", true);
Qa.diferenciado.itens = l(Sa.itens);
if (Qa.diferenciado.aviso) qa.conferir.push("BDI diferenciado: " + Qa.diferenciado.aviso);
}
var Ua = C(fa, la, Na, ga, qa);
Ga.encargos = Ua.ok ? { horista: Ua.total.horista, mensalista: Ua.total.mensalista } : (Ua.declarado || null);
var Va = sa.filter(function (wb) { return !wb.composicao; });
if (Va.length) qa.conferir.push(Va.length + " item(ns) sem composição detalhada na base carregada (a analítica mostra o custo unitário, sem inventar insumos): " + Va.slice(0, 8).map(function (wb) { return wb.numero; }).join(", ") + (Va.length > 8 ? " e mais " + (Va.length - 8) : "") + ".");
sa.forEach(function (wb) {
if (!wb.composicao) return;
var xb = 0; wb.composicao.insumos.forEach(function (yb) { xb += yb.ct; });
wb.composicao.soma = xb;
wb.composicao.confere = Math.abs(xb - wb.cu) <= Math.max(0.02, wb.cu * 0.01);
if (!wb.composicao.confere) qa.conferir.push("Item " + wb.numero + " (" + wb.codigo + "): a composição soma " + h(xb) + " e o custo unitário é " + h(wb.cu) + ".");
});
var Wa = y(sa.map(function (wb) { return { numero: wb.numero, codigo: wb.codigo, descricao: wb.descricao, fonte: wb.fonte, unidade: wb.unidade, quantidade: wb.quantidade, pu: pa ? wb.pu : wb.cu, valor: pa ? wb.pt : wb.ct }; }), Ca);
var Xa = {}, Ya = [], Za = 0;
sa.forEach(function (wb) {
if (!wb.composicao) return;
wb.composicao.insumos.forEach(function (xb) {
var yb = xb.cat + "|" + (xb.codigo || k(xb.descricao)) + "|" + k(xb.unidade);
if (!Xa[yb]) { Xa[yb] = { codigo: xb.codigo, descricao: xb.descricao, unidade: xb.unidade, cat: xb.cat, auxiliar: xb.auxiliar, quantidade: 0, valor: 0, cu: xb.cu }; Ya.push(Xa[yb]); }
Xa[yb].quantidade += wb.quantidade * xb.coef; Xa[yb].valor += wb.quantidade * xb.coef * xb.cu;
});
});
Ya.forEach(function (wb) { wb.valor = f(wb.valor, 2); Za += wb.valor; });
Za = f(Za, 2);
var _a = f(ya - Za, 2);
var $a = Ya.slice();
if (Math.abs(_a) >= 0.005) $a.push({ codigo: "", descricao: "Itens sem composição na base e diferença de arredondamento dos coeficientes", unidade: "vb", cat: "OUTROS", auxiliar: false, quantidade: 1, valor: _a, cu: _a, residuo: true });
var ab = y($a.filter(function (wb) { return wb.valor > 0; }), ya);
ab.detalhado = Za; ab.resto = _a; ab.semComposicao = Va.length;
if (Va.length) qa.avisos.push("Curva ABC de insumos: " + Va.length + " item(ns) sem composição entram na linha de resíduo (" + h(_a) + ").");
var bb = null, cb = ga.cronograma || null, db = "";
if (!cb) { try { cb = ha.cronograma ? ha.cronograma(fa) : null; } catch (wb) { cb = null; } }
if (cb && (cb.base === "gantt" || ga.cronograma) && l(cb.etapas).length === l(fa.etapas).length) {
var eb = cb.meses || (cb.etapas[0] && cb.etapas[0].meses ? cb.etapas[0].meses.length : 0);
var fb = [], gb = true;
ta.forEach(function (wb) {
var xb = cb.etapas[wb.idx] || {}, yb = l(xb.meses).slice(0, eb);
var zb = yb.reduce(function (Db, Eb) { return Db + (Number(Eb) || 0); }, 0);
if (!(zb > 0) || !(wb.total > 0)) { gb = false; return; }
var Ab = yb.map(function (Db) { return (Number(Db) || 0) / zb; });
var Bb = [], Cb = 0;
Ab.forEach(function (Db, Eb) { var Fb = Eb === Ab.length - 1 ? f(wb.total - Cb, 2) : f(wb.total * Db, 2); Bb.push(Fb); Cb = f(Cb + Fb, 2); });
fb.push({ numero: wb.numero, nome: wb.nome, total: wb.total, pcts: Ab, valores: Bb });
});
if (gb && fb.length === ta.length) {
var hb = [], ib = 0, jb;
for (jb = 0; jb < eb; jb++) { var kb = 0; fb.forEach(function (wb) { kb += wb.valores[jb] || 0; }); kb = f(kb, 2); ib = f(ib + kb, 2); hb.push({ valor: kb, pct: Ca > 0 ? kb / Ca * 100 : 0, acumValor: ib, acumPct: Ca > 0 ? ib / Ca * 100 : 0 }); }
if (Math.abs(ib - Ca) > 0.005) return { ok: false, erro: "O cronograma físico-financeiro fecharia em " + h(ib) + " e o total do orçamento é " + h(Ca) + ".", divergencias: ["cronograma"] };
bb = { nMeses: eb, linhas: fb, totais: hb, total: ib, rotulos: l(cb.rotulos), origem: ga.cronograma ? "informado pelo processo" : "Gantt do orçamento" };
} else db = "Há etapa sem valor ou sem distribuição no cronograma.";
} else {
db = "O orçamento não tem cronograma elaborado (durações e dependências das etapas). A distribuição proporcional ao valor não é cronograma e não foi usada.";
}
var lb = null;
if (bb && (ga.estiloCronograma === "simples" || ga.estiloCronograma === "gantt") && b("CronoEstilo")) {
var mb = []; ta.forEach(function (wb) { mb[wb.idx] = wb.total; });
var nb = b("CronoEstilo").modelo(fa, { atividades: ga.estiloCronograma === "gantt", hoje: ga.hoje, avanco: ga.avanco, valores: mb.some(function (wb) { return wb == null; }) ? undefined : mb });
if (nb.ok) lb = { estilo: ga.estiloCronograma, modelo: nb };
else qa.conferir.push("Estilo de cronograma \"" + ga.estiloCronograma + "\" indisponível (" + nb.erro + "); saiu o físico-financeiro oficial.");
}
if (!bb) qa.bloqueios.push("Cronograma físico-financeiro: " + db);
var ob = sa.filter(function (wb) { return !wb.memoria; });
if (ob.length) qa.conferir.push(ob.length + " item(ns) sem memória de cálculo da quantidade (saem marcados na peça).");
var pb = E(sa, ga.pesquisa, qa);
var qb = null;
if (Ga.recursoFederal) {
var rb = Ma.filter(function (wb) { return wb.oficial && !v(wb.chave) && wb.chave !== "SICRO"; });
qb = {
aviso: "Aba montada pelos campos exigidos pelo Decreto 7.983/2013; arquivo-modelo oficial da CAIXA não localizado em fonte pública — conferir com o leiaute da CAIXA antes de enviar.",
sinapiObrigatoria: true, foraSinapi: rb.map(function (wb) { return wb.rotulo; }), proprias: sa.filter(function (wb) { return !wb.comBaseOficial; }).length
};
if (rb.length) qa.bloqueios.push("Recurso federal: o Decreto 7.983/2013 (art. 3º) manda a SINAPI como referência (SICRO em infraestrutura de transportes, art. 4º). O orçamento usa também " + rb.map(function (wb) { return wb.rotulo; }).join(", ") + ": justifique pelo art. 6º ou troque a base.");
if (!Ma.some(function (wb) { return v(wb.chave); }) && !Ma.some(function (wb) { return wb.chave === "SICRO"; })) qa.bloqueios.push("Recurso federal sem SINAPI nem SICRO no orçamento (Decreto 7.983/2013, arts. 3º e 4º).");
if (qb.proprias) qa.conferir.push("Recurso federal: " + qb.proprias + " item(ns) sem código de base oficial precisam de composição própria justificada (art. 8º) ou pesquisa de mercado (art. 6º).");
}
var sb = ga.empresa || {};
var tb = {
nome: c(ga.responsavel && ga.responsavel.nome) || c(sb.rtNome) || c(sb.responsavel),
titulo: c(ga.responsavel && ga.responsavel.titulo) || c(sb.titulo),
registro: c(ga.responsavel && ga.responsavel.registro) || c(sb.rtCrea) || c(sb.crea)
};
var ub = { tipo: c(ga.art && ga.art.tipo) || "ART/RRT", numero: c(ga.art && ga.art.numero) };
if (!tb.nome) qa.bloqueios.push("Responsável técnico pelo orçamento não informado.");
if (!tb.registro) qa.bloqueios.push("Registro profissional (CREA/CAU) do responsável técnico não informado.");
if (!ub.numero) qa.bloqueios.push("Número da ART/RRT do orçamento não informado.");
var vb = {
versao: 1, cab: Ga, emp: sb, rt: tb, art: ub,
modo: na, bdiNoPU: pa, bdiPct: oa,
bdiPctDif: (pa && Qa.diferenciado && sa.some(function (wb) { return wb.bdiDiferenciado; })) ? d(ka.pctDiferenciado) : 0,
etapas: ta, itens: sa,
tot: { custoDireto: ya, bdi: Aa, precoVenda: za, qtdItens: sa.length, qtdEtapas: ta.length },
bdi: Qa, enc: Ua, abcServ: Wa, abcIns: ab, crono: bb, cronoMotivo: db, cronoEstilo: lb, cot: pb, caixa: qb,
bases: Ma, pend: qa, pronto: qa.bloqueios.length === 0,
declaracoes: F(Ga, tb, ub, Ma, oa, pb)
};
return { ok: true, dados: vb, pendencias: qa };
}
function E(fa, ga, ha) {
var ia = fa.filter(function (oa) { return !oa.comBaseOficial; });
var ja = l(ga && ga.avaliacoes), ka = (ga && ga.fontes) || {};
var la = ia.map(function (oa) {
var pa = ja.filter(function (za) { return za && String(za.item) === String(oa.numero); })[0] || null;
var qa = pa ? l(pa.fontesUsadas) : [];
var ra = qa.map(function (za) { return d(za.valor); }).filter(function (za) { return za > 0; });
var sa = ra.slice().sort(function (za, Aa) { return za - Aa; });
var ta = sa.length ? (sa.length % 2 ? sa[(sa.length - 1) / 2] : (sa[sa.length / 2 - 1] + sa[sa.length / 2]) / 2) : null;
var ua = ra.length ? ra.reduce(function (za, Aa) { return za + Aa; }, 0) / ra.length : null;
var va = l(ka[String(oa.numero)]);
var wa = qa.map(function (za) {
var Aa = va[za.indice] || {};
return { tipo: c(za.tipo), base: c(za.base || Aa.base), fornecedor: c(za.fornecedor || Aa.fornecedor), valor: d(za.valor), data: c(Aa.dataColeta || Aa.dataAcesso || Aa.dataConclusao), hora: c(Aa.horaAcesso), link: c(za.link || Aa.link) };
});
var xa = !pa ? "sem_pesquisa" : c(pa.situacao);
var ya = { numero: oa.numero, codigo: oa.codigo, descricao: oa.descricao, unidade: oa.unidade, quantidade: oa.quantidade, custoItem: oa.cu, fontes: wa,
descartadas: pa ? l(pa.descartadas).length : 0, media: ua, mediana: ta, menor: sa.length ? sa[0] : null, metodo: pa ? c(pa.metodo) : "", adotado: pa && pa.valor != null ? d(pa.valor) : null,
situacao: xa, justificativa: pa ? c(pa.justificativa) : "", pendencias: pa ? l(pa.pendencias) : ["Sem pesquisa de preços anexada para este item."] };
ya.diverge = ya.adotado != null && Math.abs(ya.adotado - oa.cu) > 0.005;
return ya;
});
var ma = la.filter(function (oa) { return oa.adotado == null; }).length;
if (la.length && ma) ha.bloqueios.push("Mapa de cotação: " + ma + " de " + la.length + " item(ns) sem base oficial ainda sem preço de referência pesquisado.");
var na = la.filter(function (oa) { return oa.diverge; });
if (na.length) ha.conferir.push("Mapa de cotação: o custo do orçamento difere do preço pesquisado nos itens " + na.slice(0, 8).map(function (oa) { return oa.numero; }).join(", ") + ".");
return { linhas: la, regulamento: ga && ga.regulamento ? c(ga.regulamento.id) : "", semPesquisa: ma };
}
function F(fa, ga, ha, ia, ja, ka) {
var la = ia.filter(function (ma) { return ma.oficial; }).map(function (ma) { return ma.rotulo + (ma.competencia ? " (" + ma.competencia + ")" : ""); }).join(", ") || m("bases de preços utilizadas");
return [
{ id: "projeto", titulo: "Compatibilidade com o projeto", texto: "Declaro que as quantidades, os serviços e as especificações deste orçamento são compatíveis com o projeto " + m("identificação do projeto básico/executivo e revisão") + ", relativo a " + (fa.obra || m("obra")) + "." },
{ id: "bases", titulo: "Compatibilidade com as bases de preços", texto: "Declaro que os custos unitários foram obtidos das bases " + la + ", no regime " + fa.regime + ", e que os itens sem código de base oficial tiveram o preço de referência pesquisado conforme o mapa de cotação anexo (" + ka.linhas.length + " item(ns))." },
{ id: "bdi", titulo: "BDI e encargos sociais", texto: "Declaro que o BDI de " + i(ja) + " foi composto conforme o Acórdão TCU 2.622/2013 e que os encargos sociais adotados são os da tabela oficial da base, conforme as peças anexas." },
{ id: "art", titulo: "Responsabilidade técnica", texto: "Responsável técnico: " + (ga.nome || m("nome")) + (ga.registro ? ", registro " + ga.registro : ", " + m("registro CREA/CAU")) + ". " + ha.tipo + " nº " + (ha.numero || m("número da ART/RRT do orçamento")) + "." }
];
}
function G(fa) { return '<td>' + fa + '</td>'; }
function H(fa) { return '<td class="n">' + fa + '</td>'; }
function I(fa) { return '<td class="c">' + fa + '</td>'; }
function J(fa, ga) { return '<section class="ld-sec" data-tipo="corpo" data-titulo="' + e(fa) + '">' + ga + '</section>'; }
function K(fa) { return '<colgroup>' + fa.map(function (ga) { return '<col style="width:' + ga + 'mm">'; }).join("") + '</colgroup>'; }
function L(fa) { return '<div class="ld-pend">PENDÊNCIA: ' + e(fa) + '</div>'; }
function M(fa) {
return fa.pronto ? "" : '<div class="ld-pend" style="font-size:8pt;margin:0 0 3mm">COM PENDÊNCIAS — NÃO PUBLICAR. ' + e(fa.pend.bloqueios.length) + ' ponto(s) em aberto (listados na aba/folha de pendências do arquivo de trabalho).</div>';
}
function N(fa) {
var ga = M(fa) + '<div class="ld-tit">Planilha orçamentária sintética</div>';
var ha = '<table class="ld-t ld-split">' + K([11, 15, 14, 53, 8, 15, 16, 9, 16, 20, 9]) +
'<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>FONTE</th><th>DESCRIÇÃO</th><th>UN.</th><th>QUANT.</th><th>CUSTO UNIT. S/ BDI</th><th>BDI %</th><th>PREÇO UNIT. C/ BDI</th><th>TOTAL</th><th>PESO %</th></tr></thead><tbody>';
fa.etapas.forEach(function (ia) {
ha += '<tr class="et kn"><td colspan="11">' + e(ia.numero) + '  ' + e(ia.nome) + (ia.opcional ? ' (opcional)' : '') + '</td></tr>';
ia.itens.forEach(function (ja) {
ha += '<tr>' + I(e(ja.numero)) + G(e(ja.codigo)) + I(e(ja.fonte)) + G(e(ja.descricao)) + I(e(ja.unidade)) + H(g(ja.quantidade, 2)) + H(g(ja.cu, 2)) +
H(fa.bdiNoPU ? g(ja.bdiPct, 2) : "—") + H(g(ja.pu, 2)) + H(g(fa.bdiNoPU ? ja.pt : ja.ct, 2)) + H(g(ja.peso, 2)) + '</tr>';
});
ha += '<tr class="gr"><td colspan="9" style="text-align:right">Subtotal da etapa ' + e(ia.numero) + '</td>' + H(g(ia.total, 2)) + H(g(ia.peso, 2)) + '</tr>';
});
if (!fa.bdiNoPU) {
ha += '<tr class="tt"><td colspan="9" style="text-align:right">Custo direto</td>' + H(g(fa.tot.custoDireto, 2)) + H("") + '</tr>' +
'<tr class="gr"><td colspan="9" style="text-align:right">BDI (' + e(i(fa.bdiPct)) + ') sobre o preço final</td>' + H(g(fa.tot.bdi, 2)) + H("") + '</tr>';
}
ha += '<tr class="tt"><td colspan="9" style="text-align:right">TOTAL GERAL</td>' + H(g(fa.tot.precoVenda, 2)) + H("100,00") + '</tr></tbody></table>';
ga += ha + '<p class="ld-nota">Custo direto ' + e(h(fa.tot.custoDireto)) + ' + BDI ' + e(h(fa.tot.bdi)) + ' = ' + e(h(fa.tot.precoVenda)) + '. Critério: ' + e(fa.cab.arredondamento) + '. ' + e(fa.cab.incidencia) + '.</p>';
return J("Sintética", ga);
}
function O(fa) {
var ga = '<div class="ld-tit">Planilha orçamentária analítica (composições)</div>';
fa.itens.forEach(function (ha) {
var ia = '<div class="ld-it" data-cont="' + e(ha.numero + " " + ha.codigo) + '"><div class="ld-itt">' + e(ha.numero) + '  ' + e(ha.codigo) + '  [' + e(ha.fonte) + ']  ' + e(ha.descricao) + '  (' + e(ha.unidade) + ')</div>';
if (ha.composicao) {
ia += '<table class="ld-t">' + K([16, 16, 78, 9, 20, 22, 25]) + '<thead><tr><th>TIPO</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UN.</th><th>COEF.</th><th>PREÇO UNIT.</th><th>CUSTO</th></tr></thead><tbody>';
ha.composicao.insumos.forEach(function (ja) {
ia += '<tr>' + I(e(p[ja.cat])) + G(e(ja.codigo)) + G(e(ja.descricao)) + I(e(ja.unidade)) + H(g(ja.coef, 5)) + H(g(ja.cu, 4)) + H(g(ja.ct, 4)) + '</tr>';
});
ia += '<tr class="tt"><td colspan="6" style="text-align:right">Custo unitário da composição (' + e(ha.composicao.origem) + ')</td>' + H(g(ha.composicao.soma, 4)) + '</tr></tbody></table>';
if (!ha.composicao.confere) ia += '<div class="ld-nota" style="color:#c00000">Conferir: a composição soma ' + e(h(ha.composicao.soma)) + ' e o custo unitário do orçamento é ' + e(h(ha.cu)) + '.</div>';
} else {
ia += '<div class="ld-nota"><b>Composição sem detalhamento na base carregada</b>' + (ha.comBaseOficial ? '' : ' (item sem base oficial: ver o mapa de cotação)') + '. O custo unitário do orçamento é ' + e(h(ha.cu)) + '; nenhum insumo foi inventado.</div>';
}
ia += '<div class="ld-itv"><b>CUSTO UNITÁRIO</b> ' + e(h(ha.cu)) + '</div>';
if (fa.bdiNoPU) ia += '<div class="ld-itv"><b>BDI ' + e(i(ha.bdiPct)) + '</b> ' + e(h(ha.pu - ha.cu)) + '</div><div class="ld-itv"><b>PREÇO UNIT. C/ BDI</b> ' + e(h(ha.pu)) + '</div>';
ia += '</div>';
ga += ia;
});
return J("Analítica", ga);
}
function P(fa) {
var ga = '<div class="ld-tit">Composição do BDI</div>';
var ha = fa.bdi;
function ia(ja, ka) {
var la = '';
if (ka) la += '<div class="ld-sub"><b>' + e(ka) + '</b></div>';
if (!ja.parcelas) return la + L("composição do BDI não informada (BDI de " + i(ja.pct) + " digitado direto). Nenhuma parcela foi inventada.");
la += '<table class="ld-t" style="width:150mm;margin:0 auto">' + K([20, 100, 30]) + '<thead><tr><th>SIGLA</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
ja.parcelas.forEach(function (ma) { la += '<tr>' + I(e(ma.sigla)) + G(e(ma.nome)) + H(g(ma.pct, 2)) + '</tr>'; });
la += '<tr class="tt"><td colspan="2">BDI calculado pela fórmula</td>' + H(i(ja.calculado)) + '</tr><tr class="gr"><td colspan="2">BDI aplicado no orçamento</td>' + H(i(ja.pct)) + '</tr></tbody></table>';
la += '<p class="ld-ext" style="font-style:normal">' + e(ja.formula) + '</p>';
la += '<p class="ld-nota">Tipo de obra: ' + e(ja.tipoObraRotulo) + (ja.tipoInformado ? '' : ' (assumido; conferir)') + (ja.faixa ? '. Faixa referencial do Acórdão TCU 2.622/2013 (1º e 3º quartis): ' + e(i(ja.faixa.min)) + ' a ' + e(i(ja.faixa.max)) + '.' : '.') + '</p>';
if (ja.aviso) la += '<div class="ld-pend" style="font-size:8pt">' + e(ja.aviso) + '</div>';
if (ja.incoerente) la += '<div class="ld-pend" style="font-size:8pt">As parcelas dão ' + e(i(ja.calculado)) + ' e o orçamento aplica ' + e(i(ja.pct)) + '. Conferir.</div>';
return la;
}
ga += ia(ha, "");
if (ha.diferenciado) ga += ia(ha.diferenciado, "BDI diferenciado — fornecimento de materiais e equipamentos" + (ha.diferenciado.itens.length ? " (itens " + ha.diferenciado.itens.join(", ") + ")" : ""));
else ga += '<p class="ld-nota">O orçamento aplica um único BDI a todos os itens; não há BDI diferenciado informado para fornecimento de materiais e equipamentos.</p>';
return J("BDI", ga);
}
function Q(fa) {
var ga = fa.enc, ha = '<div class="ld-tit">Encargos sociais</div>';
if (!ga.ok) {
ha += L(ga.motivo);
if (ga.declarado) ha += '<p class="ld-nota">Declarado no orçamento (sem tabela da base para conferir): horista ' + e(i(ga.declarado.horista)) + ', mensalista ' + e(i(ga.declarado.mensalista)) + '.</p>';
return J("Encargos sociais", ha);
}
var ia = '<table class="ld-t ld-split" style="width:150mm;margin:0 auto">' + K([14, 96, 20, 20]) + '<thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>HORISTA %</th><th>MENSALISTA %</th></tr></thead><tbody>';
ga.grupos.forEach(function (ja) {
ia += '<tr class="et kn"><td colspan="4">GRUPO ' + ja.grupo + '</td></tr>';
ja.linhas.forEach(function (ka) { ia += '<tr>' + G(e(ka.codigo)) + G(e(ka.descricao)) + H(i(ka.horista)) + H(ka.mensalistaNI ? "Não incide" : i(ka.mensalista)) + '</tr>'; });
ia += '<tr class="gr"><td></td><td>TOTAL GRUPO ' + ja.grupo + '</td>' + H(i(ja.horista)) + H(i(ja.mensalista)) + '</tr>';
});
ia += '</tbody></table>';
ha += '<p class="ld-nota" style="text-align:center">Regime: <b>' + e(ga.regimeRotulo) + '</b> · UF ' + e(ga.uf) + '</p>' + ia;
ha += '<p class="ld-ext" style="font-style:normal"><b>A + B + C + D = ' + e(i(ga.total.horista)) + ' (horista)  /  ' + e(i(ga.total.mensalista)) + ' (mensalista)</b></p>';
if (ga.outroRegime) ha += '<p class="ld-nota" style="text-align:center">Para comparação, no regime ' + e(ga.outroRegime.regime) + ': horista ' + e(i(ga.outroRegime.horista)) + ', mensalista ' + e(i(ga.outroRegime.mensalista)) + '.</p>';
ha += '<p class="ld-nota">Fonte: ' + e(ga.rotulo || ga.fonte) + '.' + (ga.declarado ? ' Declarado no orçamento: horista ' + e(i(ga.declarado.horista)) + ', mensalista ' + e(i(ga.declarado.mensalista)) + (ga.divergeDeclarado ? ' (DIVERGE da tabela; conferir)' : ' (confere)') + '.' : '') + '</p>';
return J("Encargos sociais", ha);
}
function R(fa, ga) {
var ha = ga === "serv" ? fa.abcServ : fa.abcIns;
var ia = '<div class="ld-tit">Curva ABC de ' + (ga === "serv" ? "serviços" : "insumos") + '</div>';
var ja = '<table class="ld-t ld-split">' + (ga === "serv"
? K([13, 17, 62, 9, 17, 22, 18, 14, 14]) + '<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UN.</th><th>QUANT.</th><th>VALOR</th><th>%</th><th>ACUM. %</th><th>CL.</th></tr></thead>'
: K([13, 17, 62, 9, 17, 22, 18, 14, 14]) + '<thead><tr><th>TIPO</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UN.</th><th>QUANT.</th><th>VALOR</th><th>%</th><th>ACUM. %</th><th>CL.</th></tr></thead>') + '<tbody>';
ha.linhas.forEach(function (ka) {
ja += '<tr>' + (ga === "serv" ? I(e(ka.numero)) : I(e(p[ka.cat]))) + G(e(ka.codigo)) + G(e(ka.descricao)) + I(e(ka.unidade)) + H(g(ka.quantidade, 2)) + H(g(ka.valor, 2)) + H(g(ka.pct, 2)) + H(g(ka.acum, 2)) + I(ka.classe) + '</tr>';
});
ja += '<tr class="tt"><td colspan="5" style="text-align:right">TOTAL</td>' + H(g(ha.total, 2)) + '<td colspan="3"></td></tr></tbody></table>';
ia += ja + '<table class="ld-t" style="width:110mm;margin:3mm auto 0">' + K([20, 25, 35, 30]) + '<thead><tr><th>CLASSE</th><th>ITENS</th><th>VALOR</th><th>%</th></tr></thead><tbody>' +
["A", "B", "C"].map(function (ka) { return '<tr>' + I(ka) + H(String(ha.resumo[ka].qtd)) + H(g(ha.resumo[ka].valor, 2)) + H(g(ha.resumo[ka].pct, 2)) + '</tr>'; }).join("") + '</tbody></table>';
ia += '<p class="ld-nota">Classe A: até 80% do valor acumulado; B: de 80% a 95%; C: acima de 95%. ' + (ga === "serv" ? 'Valores ' + (fa.bdiNoPU ? 'com BDI.' : 'de custo direto.') : 'Valores de custo direto (coeficiente × quantidade × preço do insumo).' + (ha.resto ? ' Resíduo de itens sem composição/arredondamento: ' + e(h(ha.resto)) + '.' : '')) + '</p>';
return J(ga === "serv" ? "Curva ABC de serviços" : "Curva ABC de insumos", ia);
}
function S(fa) {
var ga = '<div class="ld-tit">Cronograma físico-financeiro</div>';
if (!fa.crono) return J("Cronograma", ga + L(fa.cronoMotivo));
var ha = fa.crono, ia = 6, ja, ka = [];
for (ja = 0; ja < ha.nMeses; ja += ia) ka.push([ja, Math.min(ha.nMeses, ja + ia)]);
function la(ma) { return ha.rotulos[ma] ? e(ha.rotulos[ma]) : (ma + 1) + 'º MÊS'; }
ka.forEach(function (ma, na) {
var oa = na === ka.length - 1, pa = ma[1] - ma[0], qa = oa ? 19 : 26, ra;
var sa = [8, oa ? 36 : 44, 22]; for (ra = 0; ra < pa; ra++) sa.push(qa); if (oa) sa.push(22);
var ta = '<table class="ld-t ld-split" style="font-size:6.6pt">' + K(sa) + '<thead><tr><th>ITEM</th><th>ETAPA</th><th>VALOR (R$)</th>';
for (ra = ma[0]; ra < ma[1]; ra++) ta += '<th>' + la(ra) + '</th>';
if (oa) ta += '<th>TOTAL</th>';
ta += '</tr></thead><tbody>';
ha.linhas.forEach(function (ua) {
ta += '<tr>' + I(e(ua.numero)) + G(e(ua.nome)) + H(g(ua.total, 2));
for (ra = ma[0]; ra < ma[1]; ra++) ta += '<td class="n" style="font-size:6.2pt">' + g(ua.pcts[ra] * 100, 2) + '%<br>' + g(ua.valores[ra], 2) + '</td>';
if (oa) ta += H(g(ua.total, 2));
ta += '</tr>';
});
ta += '<tr class="tt"><td></td><td>TOTAL</td>' + H(g(ha.total, 2));
for (ra = ma[0]; ra < ma[1]; ra++) ta += '<td class="n" style="font-size:6.2pt">' + g(ha.totais[ra].pct, 2) + '%<br>' + g(ha.totais[ra].valor, 2) + '</td>';
if (oa) ta += H(g(ha.total, 2));
ta += '</tr><tr class="gr"><td></td><td>Acumulado</td><td></td>';
for (ra = ma[0]; ra < ma[1]; ra++) ta += '<td class="n" style="font-size:6.2pt">' + g(ha.totais[ra].acumPct, 2) + '%<br>' + g(ha.totais[ra].acumValor, 2) + '</td>';
if (oa) ta += '<td></td>';
ta += '</tr></tbody></table>' + (oa ? '' : '<div style="height:4mm"></div>');
ga += ta;
});
ga += '<p class="ld-nota">Origem: ' + e(ha.origem) + '. Em cada mês: percentual físico da etapa e valor financeiro. A diferença de centavos fica no mês de maior resto de cada etapa; o total fecha com a sintética.</p>';
return J("Cronograma", ga);
}
function T(fa) {
var ga = fa.cronoEstilo, ha = fa.rt || {};
return J("Cronograma", b("CronoEstilo").html(ga.modelo, ga.estilo, { rt: { nome: ha.nome, registro: ha.registro, art: fa.art && fa.art.numero, tipoArt: fa.art && fa.art.tipo } }));
}
function U(fa) {
var ga = '<div class="ld-tit">Memória de cálculo dos quantitativos</div>';
var ha = '<table class="ld-t ld-split">' + K([13, 17, 52, 9, 17, 78]) + '<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UN.</th><th>QUANT.</th><th>MEMÓRIA DE CÁLCULO</th></tr></thead><tbody>';
fa.itens.forEach(function (ia) {
ha += '<tr>' + I(e(ia.numero)) + G(e(ia.codigo)) + G(e(ia.descricao)) + I(e(ia.unidade)) + H(g(ia.quantidade, 2)) +
G(ia.memoria ? e(ia.memoria).replace(/\n/g, "<br>") : '<span class="ld-p0">SEM MEMÓRIA DE CÁLCULO INFORMADA</span>') + '</tr>';
});
return J("Memória de cálculo", ga + ha + '</tbody></table>');
}
function V(fa) {
var ga = '<div class="ld-tit">Mapa de cotação — itens sem base oficial</div>', ha = fa.cot;
if (!ha.linhas.length) return J("Mapa de cotação", ga + '<p class="ld-nota">Todos os itens têm código de base oficial; não há composição própria nem item a cotar.</p>');
var ia = '<table class="ld-t ld-split">' + K([11, 50, 8, 14, 14, 14, 14, 14, 47]) + '<thead><tr><th>ITEM</th><th>DESCRIÇÃO / FONTES</th><th>UN.</th><th>MÉDIA</th><th>MEDIANA</th><th>MENOR</th><th>ADOTADO</th><th>CUSTO NO ORÇ.</th><th>SITUAÇÃO</th></tr></thead><tbody>';
ha.linhas.forEach(function (ja) {
var ka = ja.fontes.map(function (la) { return e((la.fornecedor || la.base || la.tipo) + ' — ' + h(la.valor) + (la.data ? ' em ' + la.data : '') + (la.hora ? ' ' + la.hora : '')); }).join("<br>");
ia += '<tr>' + I(e(ja.numero)) + G('<b>' + e(ja.descricao) + '</b>' + (ka ? '<br>' + ka : '')) + I(e(ja.unidade)) +
H(ja.media != null ? g(ja.media, 2) : "—") + H(ja.mediana != null ? g(ja.mediana, 2) : "—") + H(ja.menor != null ? g(ja.menor, 2) : "—") +
H(ja.adotado != null ? g(ja.adotado, 2) + (ja.metodo ? '<br>(' + e(ja.metodo) + ')' : '') : '<span class="ld-p0">PENDENTE</span>') + H(g(ja.custoItem, 2)) +
G(e(ja.situacao) + (ja.diverge ? '<br><span class="ld-p0">custo do orçamento ≠ adotado</span>' : '') + (ja.pendencias.length ? '<br>' + e(ja.pendencias.join(" ")) : '') + (ja.justificativa ? '<br>Justificativa: ' + e(ja.justificativa) : '')) + '</tr>';
});
return J("Mapa de cotação", ga + ia + '</tbody></table><p class="ld-nota">Pesquisa lida do processo' + (ha.regulamento ? ' (regulamento ' + e(ha.regulamento) + ')' : '') + '. Descartes e justificativas constam da pesquisa; nenhum preço foi criado aqui.</p>');
}
function W(fa) {
var ga = fa.caixa, ha = '<div class="ld-tit">Padrão CAIXA — repasse federal</div>';
ha += '<div class="ld-pend" style="font-size:8pt">' + e(ga.aviso) + '</div>';
ha += '<table class="ld-t" style="width:170mm;margin:3mm auto">' + K([60, 110]) + '<tbody>' +
[["Proponente / órgão", n(fa.cab.orgao, "órgão")], ["Objeto", n(fa.cab.objeto, "objeto")], ["Local / UF", n(fa.cab.local, "local") + ' / ' + e(fa.cab.uf)],
["Base de referência", e(fa.cab.dataBase || "—")], ["Regime de encargos", e(fa.cab.regime)], ["Custo direto", e(h(fa.tot.custoDireto))], ["BDI", e(i(fa.bdiPct)) + ' (' + e(h(fa.tot.bdi)) + ')'],
["Valor total do investimento (QCI)", '<b>' + e(h(fa.tot.precoVenda)) + '</b>'], ["Itens sem código de base oficial", String(ga.proprias)]]
.map(function (ia) { return '<tr><td class="et"><b>' + ia[0] + '</b></td>' + G(ia[1]) + '</tr>'; }).join("") + '</tbody></table>';
ha += '<p class="ld-nota">Quadro de resumo por etapa (QCI/PO) — SINAPI como referência (Decreto 7.983/2013, art. 3º; SICRO em infraestrutura de transportes, art. 4º).</p>';
ha += '<table class="ld-t">' + K([14, 110, 28, 18]) + '<thead><tr><th>ITEM</th><th>ETAPA / SERVIÇO</th><th>VALOR</th><th>%</th></tr></thead><tbody>' +
fa.etapas.map(function (ia) { return '<tr>' + I(e(ia.numero)) + G(e(ia.nome)) + H(g(ia.total, 2)) + H(g(ia.peso, 2)) + '</tr>'; }).join("") +
'<tr class="tt"><td></td><td>TOTAL</td>' + H(g(X(fa), 2)) + H("100,00") + '</tr></tbody></table>';
if (ga.foraSinapi.length) ha += '<div class="ld-pend" style="font-size:8pt">Bases fora da SINAPI neste orçamento: ' + e(ga.foraSinapi.join(", ")) + '. Com recurso da União a SINAPI é a referência (art. 3º); justificar pelo art. 6º.</div>';
return J("Padrão CAIXA", ha);
}
function X(fa) { return fa.bdiNoPU ? fa.tot.precoVenda : fa.tot.custoDireto; }
function Y(fa) {
var ga = '<div class="ld-tit">Declarações do responsável pelo orçamento</div>';
fa.declaracoes.forEach(function (ha) {
ga += '<p class="ld-p"><b>' + e(ha.titulo) + '.</b> ' + e(ha.texto).replace(/\[PREENCHER: ([^\]]*)\]/g, '<span class="ld-p0">[PREENCHER: $1]</span>') + '</p>';
});
ga += '<table class="ld-t" style="width:150mm;margin:5mm auto">' + K([50, 100]) + '<tbody>' +
'<tr><td class="et"><b>Responsável técnico</b></td>' + G(n(fa.rt.nome, "nome")) + '</tr>' +
'<tr><td class="et"><b>Registro (CREA/CAU)</b></td>' + G(n(fa.rt.registro, "registro")) + '</tr>' +
'<tr><td class="et"><b>' + e(fa.art.tipo) + ' do orçamento</b></td>' + G(n(fa.art.numero, "número da ART/RRT")) + '</tr>' +
'<tr><td class="et"><b>Data</b></td>' + G(n(fa.cab.data ? fa.cab.data.slice(0, 10).split("-").reverse().join("/") : "", "data")) + '</tr></tbody></table>';
ga += '<p class="ld-nota">Texto-base da RA Engenharia, em minuta: revisar com o jurídico do órgão antes de assinar.</p>';
return J("Declarações", ga);
}
function Z(fa) {
if (fa.pronto && !fa.pend.conferir.length) return "";
var ga = '<div class="ld-tit">Pendências e pontos a conferir</div>';
if (fa.pend.bloqueios.length) ga += '<div class="ld-sub"><b>Em aberto (impedem publicar)</b></div><ul class="ld-nota" style="font-size:8pt">' + fa.pend.bloqueios.map(function (ha) { return '<li>' + e(ha) + '</li>'; }).join("") + '</ul>';
if (fa.pend.conferir.length) ga += '<div class="ld-sub"><b>Conferir</b></div><ul class="ld-nota" style="font-size:8pt">' + fa.pend.conferir.map(function (ha) { return '<li>' + e(ha) + '</li>'; }).join("") + '</ul>';
return J("Pendências", ga);
}
function _(fa) {
var ga = fa.emp || {}, ha = fa.cab;
function ia(sa) { sa = c(sa); return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(sa) ? sa : ""; }
var ja = c(ga.timbradoTopo) || c(ga.logo), ka = c(ga.timbradoFundo);
var la = !ja ? '' : (ia(ja) ? '<div class="ld-logo ld-logo-bg orcref-logo"></div>' : '<img class="ld-logo" src="' + e(ja) + '" alt="">');
var ma = !ka ? '' : (ia(ka) ? '<div class="ld-wm ld-wm-bg orcref-fundo"></div>' : '<img class="ld-wm" src="' + e(ka) + '" alt="">');
var na = ha.bases.filter(function (sa) { return sa.oficial; }).map(function (sa) { return e(sa.rotulo) + (sa.competencia ? ' ' + e(sa.competencia) : '') + (sa.uf ? '-' + e(sa.uf) : ''); }).join(" · ") || "bases não informadas";
var oa = '<div class="ld-id"><b>ÓRGÃO:</b> ' + n(ha.orgao, "órgão") + '<br><b>OBRA:</b> ' + n(ha.obra, "obra") + '<br><b>LOCAL:</b> ' + n(ha.local, "local") + (ha.uf ? ' / ' + e(ha.uf) : '') +
'<br><b>DATA-BASE / BASES:</b> ' + na + '<br><b>REGIME:</b> ' + e(ha.regime) + ' · <b>BDI:</b> ' + e(i(ha.bdiPct)) +
(ha.encargos && ha.encargos.horista != null ? ' · <b>ENCARGOS:</b> ' + e(i(ha.encargos.horista)) + ' h / ' + e(i(ha.encargos.mensalista)) + ' m' : ' · <b>ENCARGOS:</b> pendente') + '</div>';
var pa = fa.rt;
var qa = '<div><b>' + n(pa.nome, "responsável técnico") + '</b>Responsável pelo orçamento<br>' + n(pa.registro, "registro") + ' · ' + e(fa.art.tipo) + ' ' + n(fa.art.numero, "nº") + '</div>';
var ra = '<div>' + (c(ga.nome) ? e(ga.nome) + (c(ga.cnpj) ? ' · CNPJ ' + e(ga.cnpj) : '') + '<br>' : '') + 'Orçamento ' + e(ha.numero) + ' · RT: ' + n(pa.nome, "responsável técnico") + ' · ' + n(pa.registro, "registro") +
'</div><div class="pag">Página {{pag}} de <span class="orcref-tot">{{tot}}</span></div>';
return '<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + oa + la + '</div></template>' +
'<template class="ld-tpl" data-n="ass"><div class="ld-ass">' + qa + '</div></template>' +
'<template class="ld-tpl" data-n="rod"><div class="ld-rod">' + ra + '</div></template>' +
'<template class="ld-tpl" data-n="wm">' + ma + '</template>';
}
function $(fa) {
var ga = fa.emp || {}, ha = "";
function ia(la) { la = c(la); return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(la) ? la : ""; }
var ja = ia(ga.timbradoTopo) || ia(ga.logo), ka = ia(ga.timbradoFundo);
if (ja) ha += '.orcref-logo{background-image:url("' + ja + '")}';
if (ka) ha += '.orcref-fundo{background-image:url("' + ka + '")}';
return ha;
}
function aa(fa, ga) {
var ha = b("LicitacaoDocs");
var ia = function (ka) { return !(ga && ga[ka] === false); };
var ja = (ia("sintetico") ? N(fa) : "") + (ia("analitico") ? O(fa) : "") + (ia("bdi") ? P(fa) : "") + (ia("encargos") ? Q(fa) : "") +
(ia("curvaAbc") ? R(fa, "serv") + R(fa, "ins") : "") + (ia("cronograma") ? (fa.cronoEstilo ? T(fa) : S(fa)) : "") + (ia("memoriaCalculo") ? U(fa) : "") +
(ia("cotacoes") ? V(fa) : "") + (fa.caixa ? W(fa) : "") + (ia("declaracoes") ? Y(fa) : "") + (ia("pendencias") ? Z(fa) : "");
return '<div class="ld-raiz rel-doc orcref"><style>' + (ha ? ha.css : "") + $(fa) + '</style><div class="ld-fonte">' + ja + '</div>' + _(fa) + '<div class="ld-paginas"></div></div>';
}
function ba(fa) {
var ga = b("LicitacaoDocs");
if (!ga || !ga.paginar) throw new Error("O paginador de documentos não carregou.");
var ha = ga.paginar(fa);
[].slice.call(fa.querySelectorAll(".orcref-tot")).forEach(function (ia) { ia.textContent = String(ha); });
return ha;
}
function ca(fa, ga) {
var ha = a.PdfDireto, ia = a.document;
if (!ha || !ia) return Promise.reject(new Error("O gerador de PDF não carregou nesta página."));
var ja = ia.createElement("div");
ja.setAttribute("style", "position:absolute;left:-99999px;top:0;width:210mm");
ja.innerHTML = aa(fa, ga);
ia.body.appendChild(ja);
var ka = function () { try { ia.body.removeChild(ja); } catch (ma) {} };
try { ba(ja.querySelector(".ld-raiz")); } catch (ma) { ka(); return Promise.reject(ma); }
var la = ja.querySelectorAll(".ld-pg");
return ha.gerar(la, { titulo: "Orçamento de referência — " + (fa.cab.obra || fa.cab.numero), produtor: "OrçaPRO" }).then(function (ma) { ka(); return ma; }, function (ma) { ka(); throw ma; });
}
function da(fa, ga) {
ga = ga || {};
var ha = D(fa, ga);
if (!ha.ok) return Promise.reject(new Error(ha.erro));
var ia = ha.dados, ja = ga.formatos || ["pdf", "xlsx"], ka = "Orcamento_referencia_" + String(fa.numero || "orcamento").replace(/[^A-Za-z0-9._-]+/g, "_");
function la(na, oa) {
if (typeof ga.aoBlob === "function") { ga.aoBlob(na, oa); return; }
var pa = a.PdfDireto;
if (pa && pa.baixar) pa.baixar(na, oa);
}
var ma = [];
if (ja.indexOf("pdf") >= 0) ma.push(ca(ia, ga.secoes).then(function (na) { la(na.blob, ka + ".pdf"); return { formato: "pdf", paginas: na.paginas }; }));
if (ja.indexOf("xlsx") >= 0) {
ma.push(new Promise(function (na) {
var oa = a.OrcamentoReferenciaXls, pa = a.ExcelOrc;
if (!oa || !pa) throw new Error("O gerador de Excel não carregou.");
pa.ensureExcelJS(function () { na(); });
}).then(function () {
if (ga.perfil && a.SaidasXls) {
var na = null; try { na = a.Empresa && a.Empresa.logo ? a.Empresa.logo() : null; } catch (oa) { na = null; }
return a.SaidasXls.gerar(a.ExcelJS, ga.perfil, ia, { orc: fa, secoes: ga.secoes, ligadas: ga.ligadas, textos: ga.textos, estiloCronograma: ga.estiloCronograma, empresa: ga.empresa || ia.emp, logo: na, hoje: ga.hoje });
}
return a.OrcamentoReferenciaXls.gerar(a.ExcelJS, ia, ga.secoes);
}).then(function (na) { la(na, ka + ".xlsx"); return { formato: "xlsx" }; }));
}
return Promise.all(ma).then(function (na) { return { ok: true, dados: ia, saidas: na, pendencias: ha.pendencias }; });
}
var ea = {
montar: D, html: aa, paginar: ba, pdf: ca, baixar: da,
curvaABC: y, alocarCentavos: x, CLASSES: r,
_util: { fmt: g, R: h, P: i, norm: k, cent: j }
};
a.OrcamentoReferencia = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
