/*RA:8976b5086d2b6a5561d1ad37e6edaa01:2b6e232e0ce0a10a6609b1ec8e798523*/
(function (a) {
"use strict";
function b(fa) {
if (a[fa]) return a[fa];
if (typeof require === "function") {
try { var ga = require("./" + fa.toLowerCase() + ".js"); if (ga) return ga; } catch (ha) {}
}
return null;
}
function c() { return b("Util"); }
function d() { return b("Orcamento"); }
function e() { return a.Arred || b("Arred") || null; }
function f(fa) { var ga = c(); return ga ? ga.num(fa) : (Number(fa) || 0); }
function g(fa) {
var ga = e();
if (ga && ga.valor) return ga.valor(fa, "truncar2");
var ha = Number(fa); if (!isFinite(ha)) return 0;
var ia = ha < 0 ? -1 : 1;
return ia * (Math.floor(Math.abs(ha) * 100 + 1e-9) / 100);
}
var h = {
bdi: {
id: "bdi",
rotulo: "No BDI (lucro e despesas indiretas)",
resumo: "Não toca em nenhum custo. O custo direto continua sendo o que a obra consome; muda a sua remuneração.",
quando: "É o mais defensável e o padrão. Use sempre que puder.",
mexeEmCusto: false
},
total: {
id: "total",
rotulo: "Distribuído em todos os itens",
resumo: "Rateia proporcionalmente no custo de cada item, respeitando o peso de cada um no orçamento.",
quando: "Quando o preço de mercado do seu fornecedor realmente difere da base de referência.",
mexeEmCusto: true, parcela: null
},
mo: {
id: "mo",
rotulo: "Somente na mão de obra",
resumo: "A diferença inteira cai na parcela de MO dos itens que têm mão de obra.",
quando: "Quando o seu custo de equipe difere do encargo da base (produtividade própria, região).",
mexeEmCusto: true, parcela: "custoMO"
},
mat: {
id: "mat",
rotulo: "Somente no material",
resumo: "A diferença inteira cai na parcela de material dos itens que têm material.",
quando: "Quando você tem cotação de fornecedor diferente da referência.",
mexeEmCusto: true, parcela: "custoMAT"
},
eq: {
id: "eq",
rotulo: "Somente em equipamento",
resumo: "A diferença inteira cai na parcela de equipamento.",
quando: "Frota própria ou locação com preço diferente da referência.",
mexeEmCusto: true, parcela: "custoEQ"
}
};
var i = ["bdi", "total", "mo", "mat", "eq"];
function j(fa) {
var ga = (fa && fa.etapas) || [];
for (var ha = 0; ha < ga.length; ha++) if (ga[ha] && ga[ha].opcional) return true;
return false;
}
function k(fa, ga) {
return j(fa) ? f(ga.precoObrigatorio) : f(ga.precoVenda);
}
function l(fa, ga) {
if (!j(fa)) return f(ga.custoDireto);
var ha = d(), ia = 0;
try { ia = f(ha.calcular(fa).custoOpcional); } catch (ja) { ia = 0; }
return Math.round((f(ga.custoDireto) - ia) * 100) / 100;
}
function m(fa) {
if (fa && fa.modoCusto === "mo") return ["custoMO"];
if (fa && fa.modoCusto === "matEq") return ["custoMAT", "custoEQ"];
return ["custoMO", "custoMAT", "custoEQ"];
}
function n(fa) {
return f(fa.custoMO) + f(fa.custoMAT) + f(fa.custoEQ) > 0;
}
function o(fa, ga) {
var ha = b("Colunas"), ia = {};
if (!ha || !ha.categoriasItem) return ia;
((fa && fa.etapas) || []).forEach(function (ja) {
((ja && ja.itens) || []).forEach(function (ka) {
if (!ka || ka.id == null || n(ka)) return;
var la = null;
try { la = ha.categoriasItem(ka, ga || null); } catch (na) { la = null; }
var ma = la ? f(la.mo) + f(la.mat) + f(la.eq) : 0;
if (!(ma > 0)) return;
ia[ka.id] = { custoMO: f(la.mo) / ma, custoMAT: f(la.mat) / ma, custoEQ: f(la.eq) / ma };
});
});
return ia;
}
function p(fa, ga) {
return (ga && ga.divisao) || o(fa, null);
}
function q(fa, ga) {
if (n(fa)) return { custoMO: f(fa.custoMO), custoMAT: f(fa.custoMAT), custoEQ: f(fa.custoEQ) };
var ha = ga && fa.id != null ? ga[fa.id] : null, ia = d();
if (!ha || !ia || !ia.repartirParcelas) return null;
var ja = { custoMO: ha.custoMO, custoMAT: ha.custoMAT, custoEQ: ha.custoEQ };
if (fa.modoCusto) ja.modoCusto = fa.modoCusto;
return ia.repartirParcelas(ja, f(fa.custoUnitario), "truncar2") ? ja : null;
}
function r(fa, ga) {
if (n(fa)) return;
var ha = q(fa, ga);
if (!ha) return;
fa.custoMO = f(ha.custoMO); fa.custoMAT = f(ha.custoMAT); fa.custoEQ = f(ha.custoEQ);
}
function s(fa, ga) {
var ha = { n: 0, custo: 0 };
w(fa, null).forEach(function (ia) {
if (q(ia.item, ga)) return;
ha.n++; ha.custo += f(ia.item.quantidade) * f(ia.item.custoUnitario);
});
ha.custo = g(ha.custo);
return ha;
}
function t(fa, ga, ha) {
if (!fa) return false;
if (fa.fechamentoTravado) return false;
if (fa.qtdPendente) return false;
if (!(f(fa.quantidade) > 0)) return false;
if (!(f(fa.custoUnitario) > 0)) return false;
if (ga) {
if (m(fa).indexOf(ga) < 0) return false;
var ia = q(fa, ha);
return !!ia && f(ia[ga]) > 0;
}
return true;
}
function u(fa, ga, ha) {
var ia = 0;
((fa && fa.etapas) || []).forEach(function (ja) {
if (ja && ja.opcional) return;
(ja.itens || []).forEach(function (ka) {
if (!t(ka, ga, ha)) return;
ia += f(ka.quantidade) * f(ga ? q(ka, ha)[ga] : ka.custoUnitario);
});
});
return g(ia);
}
function v(fa, ga, ha) {
var ia = d(), ja = ia.calcular(fa), ka = {}, la = 0, ma = 0;
(ja.linhas || []).forEach(function (oa) { ka[oa.itemId] = f(oa.bdiPct); });
var na = 1 + f((fa.bdi || {}).percentual) / 100;
w(fa, ga, ha).forEach(function (oa) {
var pa = f(oa.item.quantidade) * f(q(oa.item, ha)[ga]);
la += pa; ma += pa * (ka[oa.item.id] != null ? 1 + ka[oa.item.id] / 100 : na);
});
return { fator: la > 0 ? ma / la : na, maximo: g(ma) };
}
function w(fa, ga, ha) {
var ia = [];
((fa && fa.etapas) || []).forEach(function (ja) {
if (ja && ja.opcional) return;
(ja.itens || []).forEach(function (ka) { if (t(ka, ga, ha)) ia.push({ etapa: ja, item: ka }); });
});
return ia;
}
function x(fa, ga, ha, ia) {
ia = ia || {};
var ja = d();
if (!ja) return { ok: false, erro: "Motor de orçamento indisponível." };
var ka = h[ha];
if (!ka) return { ok: false, erro: "Forma de distribuição desconhecida." };
var la = ja.totais(fa);
var ma = j(fa);
var na = k(fa, la), oa = l(fa, la);
ga = f(ga);
if (!(ga > 0)) return { ok: false, erro: "Informe o valor final desejado." };
if (ma && !(oa > 0) && f(la.custoDireto) > 0) {
return { ok: false, erro: "Todas as etapas com custo estão marcadas como opcionais: o valor da proposta (sem os adicionais) é " +
Q(na) + " e não há o que fechar. Desmarque “opcional” nas etapas que fazem parte do escopo contratado e tente de novo." };
}
if (!(oa > 0)) return { ok: false, erro: "O orçamento não tem custo lançado — não há o que distribuir." };
if (Math.abs(ga - na) < 0.01) return { ok: false, erro: "O orçamento já está nesse valor." };
var pa = g(ga - na);
var qa = [], ra = [];
try {
var sa = ja.calcular(fa);
if (sa.pctDiferenciado > 0 && sa.linhas.some(function (Ia) { return Ia.bdiDiferenciado; })) {
qa.push("O orçamento tem item com BDI diferenciado (" + R(sa.pctDiferenciado) + "). " +
(ha === "bdi" ? "Nesta forma só o BDI geral muda; os itens de fornecimento ficam como estão, e o alvo pode não fechar. Prefira distribuir nos itens."
: "O ajuste é conferido pelo motor item a item; confira o total final e a sobra de centavos, se houver."));
}
} catch (Ia) {}
var ta = {
ok: true, modo: ha, alvo: ga, atual: na, delta: pa,
sentido: pa > 0 ? "acrescimo" : "desconto",
custoAtual: oa, bdiAtual: f(la.bdiPercentual)
};
if (ma) { ta.semOpcionais = true; ta.opcionaisAtual = f(la.precoOpcional); }
if (ha === "bdi") {
var ua = (ga / oa - 1) * 100;
ta.bdiNovo = Math.round(ua * 10000) / 10000;
ta.itensAfetados = 0;
if (ua < 0) {
ra.push("O valor pedido (" + Q(ga) + ") é MENOR que o custo direto (" + Q(oa) +
"). Isso é BDI negativo: você venderia abaixo do que a obra consome, com prejuízo de " +
Q(oa - ga) + " antes de qualquer imprevisto.");
} else if (ua < 5) {
qa.push("BDI de " + R(ua) + " não cobre nem os impostos na maioria dos casos (só o ISS + PIS/COFINS já passa de 8%). Confira se sobra lucro.");
}
if (ua > 40) {
qa.push("BDI de " + R(ua) + " fica acima da faixa do Acórdão TCU 2.622/2013 para praticamente todo tipo de obra. Em licitação isso é questionado.");
}
if (fa && fa.config && fa.config.licitacao && fa.config.licitacao.ativo && ua > 30) {
qa.push("Este orçamento está marcado como LICITAÇÃO e o BDI passaria de 30% — prepare a justificativa.");
}
if (ma && ua >= 0 && f(la.precoOpcional) > 0) {
try {
var va = JSON.parse(JSON.stringify(fa));
va.bdi = va.bdi || {}; va.bdi.percentual = Math.round(ua * 1e6) / 1e6;
var wa = f(ja.totais(va).precoOpcional);
ta.opcionaisDepois = wa;
qa.push("O BDI vale para o orçamento inteiro: os adicionais opcionais, que ficam fora deste valor, passam de " +
Q(f(la.precoOpcional)) + " para cerca de " + Q(wa) + ". Para não mexer neles, distribua nos itens em vez do BDI.");
} catch (Ia) {}
}
ta.avisos = qa; ta.bloqueios = ra;
return ta;
}
var xa = ka.parcela;
var ya = xa ? p(fa, ia) : null;
var za = u(fa, xa, ya);
var Aa = w(fa, xa, ya);
ta.itensAfetados = Aa.length;
ta.base = za;
if (xa) {
ta.semDivisao = s(fa, ya);
ta.pelaComposicao = Aa.filter(function (Ia) { return !n(Ia.item); }).length;
}
if (!Aa.length) {
return { ok: false, semDivisao: ta.semDivisao, erro: (xa && ia.naoCarregada)
? "Ainda não dá para saber quanto há de " + P(xa) + " neste orçamento: a composição dos itens não foi carregada da base."
: xa
? "Nenhum item deste orçamento tem " + P(xa) + " com valor — não há onde distribuir. Escolha outra forma." +
(ta.semDivisao.n ? " " + O(ta.semDivisao, ia) : "")
: "Nenhum item elegível para receber a diferença." };
}
var Ba = 1 + f(la.bdiPercentual) / 100;
var Ca = Ba > 0 ? (ga / Ba) : ga;
var Da = Ca - oa;
if (xa) {
var Ea = v(fa, xa, ya);
Da = Ea.fator > 0 ? (ga - na) / Ea.fator : (ga - na);
Ca = oa + Da;
ta.maximo = Ea.maximo;
}
ta.custoAlvo = g(Ca);
ta.deltaCusto = g(Da);
var Fa = za + Da;
ta.fator = za > 0 ? (Fa / za) : 0;
if (Fa <= 0) {
if (xa) ta.semTeto = true;
ra.push("O desconto pedido (" + Q(Math.abs(pa)) + ") é maior que " +
(xa ? N(xa).todo + " do orçamento, que com BDI vale " + Q(ta.maximo) + (ia.naoCarregada ? " (contando só os itens com a composição já carregada)" : "") : "o custo inteiro") + "." +
(xa ? (ia.parcial ? "" : " Mesmo zerando " + N(xa).o + ", o orçamento só desce até " + Q(g(na - ta.maximo)) + ".")
: " Não dá para tirar mais do que existe."));
} else if (xa && ta.fator > 3) {
qa.push(N(xa).O + " teria de " + (ta.fator > 1 ? "subir" : "cair") + " " +
R((ta.fator - 1) * 100) + " para absorver a diferença, porque representa só " +
R(za / oa * 100) + " do custo. O preço unitário desses itens vai ficar irreconhecível — considere distribuir em todos os itens ou no BDI.");
} else if (xa && ta.fator < 0.4) {
qa.push(N(xa).O + " cairia " + R((1 - ta.fator) * 100) +
". Confira se o custo restante ainda paga a execução.");
}
if (xa && ta.semDivisao.n) qa.push(O(ta.semDivisao, ia));
if (xa && Fa > 0) {
var Ga = Aa.filter(function (Ia) {
var Ja = q(Ia.item, ya);
return !K(Ia.item, xa, Ja, f(Ja[xa]) * (ta.fator - 1));
}).length;
ta.composicaoPorIgual = Ga;
if (Ga) qa.push((Ga === 1 ? "Em 1 item a composição não separa " : "Em " + Ga + " itens a composição não separa ") + N(xa).o +
" do resto (traz composição dentro de composição, ou não fecha com o custo do item). O preço do item sai certo, mas ali todos os insumos mudam na mesma proporção, inclusive " +
(xa === "custoMO" ? "o material" : "a mão de obra") + ". Confira " + (Ga === 1 ? "essa composição" : "essas composições") + " antes de imprimir.");
}
var Ha = 0;
Aa.forEach(function (Ia) {
var Ja = String(Ia.item.baseFonte || Ia.item.origem || "").toUpperCase();
if (Ja && Ja !== "PROPRIA" && Ja !== "PROPRIO" && Ja !== "OUTRA") Ha++;
});
if (Ha > 0) {
qa.push(Ha + " item(ns) vêm de base oficial e ficarão com preço diferente da referência. " +
"O sistema registra a justificativa em cada um, e ela sai na aba de justificativas do Excel — exigência da Lei 14.133 em obra pública.");
}
ta.avisos = qa; ta.bloqueios = ra;
return ta;
}
function y(fa, ga, ha) {
var ia = d(), ja = p(fa, ha);
var ka = ia ? ia.totais(fa) : { custoDireto: 0, bdiValor: 0 };
var la = ia ? l(fa, ka) : 0;
var ma = (ia && j(fa)) ? (k(fa, ka) - la) : f(ka.bdiValor);
var na = {}, oa = 0;
ga.forEach(function (qa) {
var ra = h[qa], sa;
if (!ra) return;
if (qa === "bdi") sa = f(ma);
else if (qa === "total") sa = ia ? la : f(ka.custoDireto);
else sa = u(fa, ra.parcela, ja);
sa = Math.max(sa, 0.01);
na[qa] = sa; oa += sa;
});
var pa = [];
ga.forEach(function (qa) {
if (na[qa] == null) return;
pa.push({ modo: qa, pct: oa > 0 ? (na[qa] / oa * 100) : (100 / ga.length) });
});
return pa;
}
function z(fa) {
var ga = [], ha = [];
fa.forEach(function (ia) { (ia.modo === "bdi" ? ha : ga).push(ia); });
return ga.concat(ha);
}
function A(fa, ga, ha, ia) {
var ja = d();
if (!ja) return { ok: false, erro: "Motor de orçamento indisponível." };
ha = (ha || []).filter(function (Ca) { return Ca && h[Ca.modo] && f(Ca.pct) > 0; });
if (!ha.length) return { ok: false, erro: "Escolha ao menos uma forma de distribuir a diferença." };
if (ha.length === 1) return x(fa, ga, ha[0].modo, ia);
var ka = p(fa, ia);
var la = { divisao: ka, parcial: true, motivosSemDivisao: ia && ia.motivosSemDivisao, naoCarregada: !!(ia && ia.naoCarregada) };
var ma = ja.totais(fa);
var na = k(fa, ma);
ga = f(ga);
if (!(ga > 0)) return { ok: false, erro: "Informe o valor final desejado." };
if (Math.abs(ga - na) < 0.01) return { ok: false, erro: "O orçamento já está nesse valor." };
var oa = 0;
ha.forEach(function (Ca) { oa += f(Ca.pct); });
if (oa <= 0) return { ok: false, erro: "As porcentagens somam zero." };
var pa = g(ga - na);
var qa = z(ha);
var ra = [], sa = [], ta = [], ua = false;
var va = JSON.parse(JSON.stringify(fa));
var wa = na;
qa.forEach(function (Ca) {
var Da = pa * (f(Ca.pct) / oa);
var Ea = g(wa + Da);
var Fa = x(va, Ea, Ca.modo, la);
var Ga = { modo: Ca.modo, pct: f(Ca.pct), valor: g(Da), alvoParcial: Ea, ok: !!Fa.ok };
if (!Fa.ok) { Ga.erro = Fa.erro; ta.push(h[Ca.modo].rotulo + ": " + Fa.erro); }
else {
if (Fa.bloqueios && Fa.bloqueios.length) {
Ga.bloqueio = Fa.bloqueios[0];
if (Fa.semTeto) ua = true;
ta.push(h[Ca.modo].rotulo + ": " + Fa.bloqueios[0] +
(Fa.semTeto ? " Ali cabem no máximo " + R(Math.floor(Fa.maximo / Math.abs(pa) * oa * 100) / 100) + " da diferença." : ""));
}
(Fa.avisos || []).forEach(function (Ia) { if (sa.indexOf(Ia) < 0) sa.push(Ia); });
if (Ca.modo === "bdi") Ga.bdiNovo = Fa.bdiNovo;
else { Ga.itens = Fa.itensAfetados; Ga.fator = Fa.fator; }
if (Fa.semTeto) { ra.push(Ga); return; }
var Ha = S(va, Ea, Ca.modo, { forcar: true, silencioso: true, divisao: ka });
if (Ha.ok) wa = f(Ha.atingido);
}
ra.push(Ga);
});
var xa = qa.every(function (Ca) { return !!h[Ca.modo].parcela; });
if (ua && xa) {
var ya = 0;
qa.forEach(function (Ca) { ya += v(fa, h[Ca.modo].parcela, ka).maximo; });
ya = g(ya);
if (Math.abs(pa) >= ya) {
var za = qa.map(function (Ca) { return P(h[Ca.modo].parcela); });
var Aa = za.slice(0, -1).join(", ") + " e " + za[za.length - 1];
ta = ["O desconto pedido (" + Q(Math.abs(pa)) + ") é maior que " + Aa + " juntos, que com BDI valem " + Q(ya) + (la.naoCarregada ? " (contando só os itens com a composição já carregada)" : "") +
". Mesmo zerando tudo isso, o orçamento só desce até " + Q(g(na - ya)) + "."];
}
}
var Ba = {
ok: true, multi: true, alvo: ga, atual: na, delta: pa,
sentido: pa > 0 ? "acrescimo" : "desconto",
custoAtual: l(fa, ma), bdiAtual: f(ma.bdiPercentual),
partes: ra, previsto: g(wa),
avisos: sa, bloqueios: ta
};
if (qa.filter(function (Ca) { return h[Ca.modo].mexeEmCusto; }).length > 1) Ba.itensUnicos = B(fa, qa, ka);
if (ua) Ba.semTeto = true;
if (j(fa)) { Ba.semOpcionais = true; Ba.opcionaisAtual = f(ma.precoOpcional); }
return Ba;
}
function B(fa, ga, ha) {
var ia = {}, ja = 0;
ga.forEach(function (ka) {
if (!h[ka.modo].mexeEmCusto) return;
w(fa, h[ka.modo].parcela, ha).forEach(function (la) { if (!ia[la.item.id]) { ia[la.item.id] = 1; ja++; } });
});
return ja;
}
function C(fa, ga, ha, ia) {
ia = ia || {};
var ja = d();
ha = (ha || []).filter(function (Ea) { return Ea && h[Ea.modo] && f(Ea.pct) > 0; });
if (!ha.length) return { ok: false, erro: "Escolha ao menos uma forma de distribuir a diferença." };
if (ha.length === 1) return S(fa, ga, ha[0].modo, ia);
var ka = p(fa, ia);
var la = A(fa, ga, ha, { divisao: ka, motivosSemDivisao: ia.motivosSemDivisao });
if (!la.ok) return { ok: false, erro: la.erro };
if (la.bloqueios && la.bloqueios.length && !ia.forcar) {
return { ok: false, erro: la.bloqueios[0], bloqueios: la.bloqueios };
}
var ma = { bdiPercentual: (fa.bdi ? f(fa.bdi.percentual) : 0), itens: [] };
var na = {};
["custoMO", "custoMAT", "custoEQ", null].forEach(function (Ea) {
w(fa, Ea).forEach(function (Fa) {
if (na[Fa.item.id]) return;
na[Fa.item.id] = 1;
ma.itens.push({
etapaId: Fa.etapa.id, itemId: Fa.item.id,
custoUnitario: f(Fa.item.custoUnitario), custoMO: f(Fa.item.custoMO),
custoMAT: f(Fa.item.custoMAT), custoEQ: f(Fa.item.custoEQ),
custoBase: Fa.item.custoBase != null ? f(Fa.item.custoBase) : null,
insumos: D(Fa.item)
});
});
});
var oa = $(fa);
var pa = 0;
ha.forEach(function (Ea) { pa += f(Ea.pct); });
var qa = f(la.delta);
var ra = z(ha);
var sa = ia.motivo || ("Fechamento do orçamento em " + Q(f(la.alvo)) + " (combinado: " +
ra.map(function (Ea) { return h[Ea.modo].rotulo + " " + R(f(Ea.pct)); }).join(" + ") + ")");
var ta = f(la.atual), ua = [], va = [];
ra.forEach(function (Ea) {
var Fa = qa * (f(Ea.pct) / pa);
var Ga = g(ta + Fa);
var Ha = S(fa, Ga, Ea.modo, { forcar: true, motivo: sa, silencioso: true, semHeranca: true, por: ia.por, divisao: ka, motivosSemDivisao: ia.motivosSemDivisao });
if (!Ha.ok) { ua.push({ modo: Ea.modo, ok: false, erro: Ha.erro }); return; }
ta = f(Ha.atingido);
ua.push({ modo: Ea.modo, ok: true, pct: f(Ea.pct), valor: g(Fa),
atingido: ta, itens: Ha.itensAfetados || 0, bdiNovo: Ha.bdiNovo });
(Ha.avisos || []).forEach(function (Ia) { if (va.indexOf(Ia) < 0) va.push(Ia); });
});
fa.fechamento = {
em: ia.agora || (c() && c().agoraISO ? c().agoraISO() : new Date().toISOString()),
alvo: f(la.alvo), antes: ma, modo: "combinado", motivo: sa,
criterios: ra.map(function (Ea) { return { modo: Ea.modo, pct: f(Ea.pct) }; }),
valorAnterior: f(la.atual), delta: qa, por: ia.por || ""
};
if (la.semOpcionais) fa.fechamento.base = "semOpcionais";
aa(fa, oa);
var wa = ja.totais(fa);
var xa = g(f(la.alvo) - k(fa, wa));
var ya = null, za = ra.some(function (Ea) { return !!h[Ea.modo].parcela; }), Aa = null;
if (Math.abs(xa) >= 0.01) {
var Ba = ra.filter(function (Ea) { return h[Ea.modo].mexeEmCusto; });
if (Ba.length) {
var Ca = Ba[Ba.length - 1];
ya = h[Ca.modo].parcela;
var Da = w(fa, ya);
if (Da.length) {
Aa = Da.map(function (Ea) {
return { etapaId: Ea.etapa.id, itemId: Ea.item.id, custoUnitario: f(Ea.item.custoUnitario),
custoMO: f(Ea.item.custoMO), custoMAT: f(Ea.item.custoMAT), custoEQ: f(Ea.item.custoEQ) };
});
W(fa, { alvo: f(la.alvo) }, ya, Da);
wa = ja.totais(fa);
xa = g(f(la.alvo) - k(fa, wa));
}
}
}
if (!za) M(fa, ma.itens);
else if (Aa) M(fa, Aa, ya);
if (Math.abs(xa) >= 0.01) {
va.push("Cheguei a " + Q(k(fa, wa)) + " — " + Q(Math.abs(xa)) +
(xa > 0 ? " abaixo" : " acima") + " do alvo. É o degrau de arredondamento do orçamento; " +
"incluir a opção “distribuído em todos os itens” na combinação costuma fechar exato.");
}
return { ok: true, modo: "combinado", alvo: f(la.alvo), atingido: k(fa, wa),
sobra: xa, partes: ua, avisos: va,
itensAfetados: la.itensUnicos != null ? la.itensUnicos : ua.reduce(function (Ea, Fa) { return Ea + (Fa.itens || 0); }, 0) };
}
function D(fa) {
return (fa && Array.isArray(fa.insumos) && fa.insumos.length) ? JSON.parse(JSON.stringify(fa.insumos)) : null;
}
function E(fa) {
if (String(fa.tipo || "").toUpperCase() === "COMPOSICAO") {
var ga = b("Execucao");
return (ga && ga.ehMoPura && ga.ehMoPura(fa.descricao)) ? "custoMO" : "";
}
var ha = String(fa.categoria || fa.cat || "").toUpperCase();
return ha === "MO" ? "custoMO" : (ha === "MAT" ? "custoMAT" : (ha === "EQ" ? "custoEQ" : ""));
}
function F(fa) {
var ga = 0;
fa.forEach(function (ha) { if (ha && typeof ha === "object") ga += f(ha.coeficiente) * f(ha.custoUnitario); });
return ga;
}
function G(fa, ga, ha) { return Math.abs(fa - ga) <= Math.max(0.02, ga * (ha || 0.01)); }
function H(fa, ga, ha) { return G(fa, ga) && G(fa + ha, ga + ha, 0.009); }
function I(fa, ga, ha) {
var ia = { custoMO: 0, custoMAT: 0, custoEQ: 0 }, ja = {}, ka = true;
fa.forEach(function (la) {
if (!la || typeof la !== "object") return;
var ma = E(la);
if (ma) ia[ma] += f(la.coeficiente) * f(la.custoUnitario);
});
Object.keys(ga).forEach(function (la) {
var ma = f(ga[la]), na = ia[la], oa = f(ha[la]);
if (Math.abs(ma) < 1e-9) return;
if (!(na > 0) || Math.abs(na - oa) > 0.1 * oa + 0.02 || na + ma < -0.02) { ka = false; return; }
ja[la] = Math.max(0, (na + ma) / na);
});
return ka ? ja : null;
}
function J(fa, ga, ha) {
var ia = I(fa, ga, ha);
if (!ia) return false;
fa.forEach(function (ja) {
if (!ja || typeof ja !== "object") return;
var ka = E(ja);
if (ka && ia[ka] != null) L(ja, ia[ka]);
});
return true;
}
function K(fa, ga, ha, ia) {
if (!Array.isArray(fa.insumos) || !fa.insumos.length) return true;
var ja = F(fa.insumos), ka = {};
if (!(ja > 0)) return true;
ka[ga] = ia;
return H(ja, f(fa.custoUnitario), ia) && !!I(fa.insumos, ka, ha);
}
function L(fa, ga) {
fa.custoUnitario = Math.round(f(fa.custoUnitario) * ga * 1e4) / 1e4;
if (fa.custoTotal != null) fa.custoTotal = Math.round(f(fa.coeficiente) * f(fa.custoUnitario) * 1e4) / 1e4;
}
function M(fa, ga, ha, ia) {
var ja = {};
((fa && fa.etapas) || []).forEach(function (ka) { ja[ka.id] = ka; });
(ga || []).forEach(function (ka) {
var la = ja[ka.etapaId];
var ma = la && (la.itens || []).filter(function (ta) { return ta.id === ka.itemId; })[0];
if (!ma || !Array.isArray(ma.insumos) || !ma.insumos.length) return;
var na = f(ka.custoUnitario), oa = f(ma.custoUnitario);
if (!(na > 0) || !(oa > 0) || Math.abs(oa - na) < 1e-9) return;
var pa = F(ma.insumos);
if (!(pa > 0)) return;
if (ha && H(pa, na, oa - na)) {
var qa = q({ id: ka.itemId, modoCusto: ma.modoCusto, custoUnitario: na, custoMO: ka.custoMO, custoMAT: ka.custoMAT, custoEQ: ka.custoEQ }, ia);
var ra = {}; ra[ha] = oa - na;
if (qa && J(ma.insumos, ra, qa)) return;
}
var sa = oa / pa;
if (Math.abs(sa - 1) < 1e-9) return;
ma.insumos.forEach(function (ta) { if (ta && typeof ta === "object") L(ta, sa); });
});
}
function N(fa) {
return fa === "custoMO" ? { o: "a mão de obra", O: "A mão de obra", todo: "toda a mão de obra" }
: (fa === "custoMAT" ? { o: "o material", O: "O material", todo: "todo o material" }
: { o: "o equipamento", O: "O equipamento", todo: "todo o equipamento" });
}
function O(fa, ga) {
return (fa.n === 1 ? "1 item, que soma " : fa.n + " itens, que somam ") + Q(fa.custo) + " de custo, " +
(fa.n === 1 ? "ficou" : "ficaram") + " fora desta conta: não há como separar mão de obra, material e equipamento " +
(fa.n === 1 ? "dele" : "deles") + "." + (ga && ga.motivosSemDivisao ? " Motivo: " + ga.motivosSemDivisao + "." : "");
}
function P(fa) {
return fa === "custoMO" ? "mão de obra" : (fa === "custoMAT" ? "material" : (fa === "custoEQ" ? "equipamento" : "parcela"));
}
function Q(fa) { var ga = c(); return ga && ga.fmtMoeda ? ga.fmtMoeda(fa) : ("R$ " + Number(fa).toFixed(2)); }
function R(fa) { var ga = c(); return (ga && ga.fmtNum ? ga.fmtNum(fa, 2) : Number(fa).toFixed(2)) + "%"; }
function S(fa, ga, ha, ia) {
ia = ia || {};
var ja = d();
var ka = (h[ha] && h[ha].parcela) ? p(fa, ia) : null;
var la = x(fa, ga, ha, { divisao: ka, motivosSemDivisao: ia.motivosSemDivisao });
if (!la.ok) return { ok: false, erro: la.erro };
if (la.bloqueios && la.bloqueios.length && !ia.forcar) {
return { ok: false, erro: la.bloqueios[0], bloqueios: la.bloqueios };
}
var ma = { bdiPercentual: (fa.bdi ? f(fa.bdi.percentual) : 0), itens: [] };
var na = ia.semHeranca ? null : $(fa);
var oa = ia.motivo || ("Fechamento do orçamento em " + Q(la.alvo) +
" (" + (la.sentido === "acrescimo" ? "acréscimo" : "desconto") + " de " + Q(Math.abs(la.delta)) + ")");
if (ha === "bdi") {
fa.bdi = fa.bdi || {};
ma.itens = [];
fa.bdi.modeloId = "manual";
fa.bdi.params = null;
fa.bdiEraManual = true;
var pa = T(fa, la.alvo, la.bdiNovo);
fa.bdi.percentual = pa.pct;
var qa = ja.totais(fa);
fa.fechamento = U(la, ha, ma, oa, ia);
aa(fa, na);
var ra = { ok: true, modo: ha, alvo: la.alvo, atingido: k(fa, qa),
bdiNovo: pa.pct, itensAfetados: 0, avisos: (la.avisos || []).slice() };
var sa = g(la.alvo - k(fa, qa));
if (Math.abs(sa) >= 0.01) {
ra.sobra = sa;
ra.avisos.push("Com o BDI embutido no preço unitário, o total é a soma de valores arredondados item a item — o mais perto que dá deste alvo é " +
Q(k(fa, qa)) + " (" + (sa > 0 ? "faltam " : "passou ") + Q(Math.abs(sa)) +
"). Para bater exato ao centavo, distribua nos itens em vez do BDI.");
}
return ra;
}
var ta = h[ha].parcela;
var ua = w(fa, ta, ka);
ua.forEach(function (Aa) {
ma.itens.push({
etapaId: Aa.etapa.id, itemId: Aa.item.id,
custoUnitario: f(Aa.item.custoUnitario), custoMO: f(Aa.item.custoMO),
custoMAT: f(Aa.item.custoMAT), custoEQ: f(Aa.item.custoEQ),
custoBase: Aa.item.custoBase != null ? f(Aa.item.custoBase) : null,
insumos: D(Aa.item)
});
});
if (ta) ua.forEach(function (Aa) { r(Aa.item, ka); });
var va = V(fa, la, ta, ua);
M(fa, ma.itens, ta, ka);
X(fa, ma, ua, oa);
fa.fechamento = U(la, ha, ma, oa, ia);
aa(fa, na);
var wa = (la.avisos || []).slice();
if (Math.abs(f(va.sobra)) >= 0.01) {
var xa = null;
ua.forEach(function (Aa) { var Ba = f(Aa.item.quantidade); if (Ba > 0 && (xa === null || Ba < xa)) xa = Ba; });
var ya = xa ? g(xa * 0.01 * (1 + f(la.bdiAtual) / 100)) : 0;
var za = ha === "total"
? "É o limite deste orçamento: com as quantidades que ele tem, nenhuma combinação de centavos chega mais perto."
: "Distribuir em todos os itens costuma fechar exato, porque entram itens de quantidade menor.";
wa.push("Cheguei a " + Q(f(va.atingido)) + " — " + Q(Math.abs(f(va.sobra))) +
(f(va.sobra) > 0 ? " abaixo" : " acima") + " do alvo. O menor ajuste possível aqui é " + Q(ya) +
" (um centavo no item de menor quantidade), então esta diferença não cabe em nenhum item. " + za);
}
return { ok: true, modo: ha, alvo: la.alvo, atingido: va.atingido,
itensAfetados: ua.length, sobra: va.sobra, voltas: va.voltas,
avisos: wa };
}
function T(fa, ga, ha) {
var ia = d();
var ja = f(ha);
var ka = Math.max(0, ja - 5), la = ja + 5;
var ma = { pct: ja, erro: Infinity };
var na = function (ra) {
fa.bdi.percentual = Math.round(ra * 1e6) / 1e6;
var sa = k(fa, ia.totais(fa));
var ta = Math.abs(ga - sa);
if (ta < ma.erro) ma = { pct: fa.bdi.percentual, erro: ta };
return sa;
};
na(ja);
for (var oa = 0; oa < 60 && ma.erro >= 0.005; oa++) {
var pa = (ka + la) / 2;
var qa = na(pa);
if (qa < ga) ka = pa; else la = pa;
if (la - ka < 1e-9) break;
}
fa.bdi.percentual = ma.pct;
return ma;
}
function U(fa, ga, ha, ia, ja) {
var ka = {
em: ja.agora || (c() && c().agoraISO ? c().agoraISO() : new Date().toISOString()),
alvo: fa.alvo, antes: ha, modo: ga, motivo: ia,
valorAnterior: fa.atual, delta: fa.delta,
por: ja.por || ""
};
if (fa.semOpcionais) ka.base = "semOpcionais";
return ka;
}
function V(fa, ga, ha, ia) {
var ja = d();
var ka = ha || "custoUnitario";
var la = 0, ma = 12;
for (la = 1; la <= ma; la++) {
var na = ja.totais(fa);
var oa = ga.alvo - k(fa, na);
if (Math.abs(oa) < 0.005) break;
var pa = (ha && fa.bdiDiferenciado) ? v(fa, ha, null).fator : 1 + f(na.bdiPercentual) / 100;
var qa = pa > 0 ? (oa / pa) : oa;
var ra = u(fa, ha);
if (!(ra > 0)) break;
var sa = (ra + qa) / ra;
if (!isFinite(sa) || sa <= 0) break;
ia.forEach(function (va) {
var wa = va.item;
var xa = f(wa[ka]);
var ya = xa * sa;
if (ya < 0) ya = 0;
ya = g(ya);
if (ha) {
var za = ya - xa;
wa[ka] = ya;
wa.custoUnitario = g(f(wa.custoUnitario) + za);
if (wa.custoUnitario < 0) wa.custoUnitario = 0;
} else {
wa.custoUnitario = ya;
var Aa = d();
if (Aa && Aa.repartirParcelas) Aa.repartirParcelas(wa, ya, "truncar2", xa);
}
});
}
var ta = W(fa, ga, ha, ia);
var ua = ja.totais(fa);
return { atingido: k(fa, ua), sobra: ta, voltas: la };
}
function W(fa, ga, ha, ia) {
var ja = d();
var ka = ha || "custoUnitario";
var la = ia.map(function (Ba) {
return { it: Ba.item, q: f(Ba.item.quantidade) };
}).filter(function (Ba) { return Ba.q > 0; });
if (!la.length) return f(ga.alvo) - k(fa, ja.totais(fa));
la.sort(function (Ba, Ca) { return Ba.q - Ca.q; });
for (var ma = 0; ma < 4; ma++) {
var na = ja.totais(fa);
var oa = f(ga.alvo) - k(fa, na);
if (Math.abs(oa) < 0.005) return 0;
var pa = 1 + f(na.bdiPercentual) / 100;
var qa = pa > 0 ? (oa / pa) : oa;
var ra = false;
for (var sa = 0; sa < la.length && Math.abs(qa) >= 0.005; sa++) {
var ta = la[sa];
var ua = Math.round(qa / 0.01 / ta.q);
if (!ua) continue;
var va = g(ua * 0.01);
var wa = f(ta.it[ka]);
var xa = g(wa + va);
if (xa < 0) { xa = 0; va = g(xa - wa); }
if (Math.abs(va) < 0.005) continue;
if (ha) {
ta.it[ka] = xa;
ta.it.custoUnitario = g(f(ta.it.custoUnitario) + va);
if (ta.it.custoUnitario < 0) ta.it.custoUnitario = 0;
} else {
var ya = f(ta.it.custoUnitario);
ta.it.custoUnitario = xa;
var za = d();
if (za && za.repartirParcelas) za.repartirParcelas(ta.it, xa, "truncar2", ya);
}
var Aa = f(ga.alvo) - k(fa, ja.totais(fa));
qa = pa > 0 ? (Aa / pa) : Aa;
ra = true;
}
if (!ra) break;
}
return g(f(ga.alvo) - k(fa, ja.totais(fa)));
}
function X(fa, ga, ha, ia) {
if (typeof Ajustes === "undefined" || !Ajustes.registrar) return;
var ja = {};
ga.itens.forEach(function (ka) { ja[ka.itemId] = ka; });
ha.forEach(function (ka) {
var la = ja[ka.item.id];
if (!la) return;
if (Math.abs(f(ka.item.custoUnitario) - la.custoUnitario) < 0.005) return;
try {
Ajustes.registrar(ka.item, "custoUnitario", la.custoUnitario, f(ka.item.custoUnitario), {
motivo: ia,
fonte: ka.item.baseFonte || ka.item.origem || "",
competencia: (fa && fa.competenciaSinapi) || "",
uf: (fa && fa.uf) || ""
});
} catch (ma) {}
});
}
function Y(fa) {
var ga = fa && fa.fechamento;
if (!ga || !ga.antes) return { ok: false, erro: "Este orçamento não tem fechamento para desfazer." };
fa.bdi = fa.bdi || {};
fa.bdi.percentual = f(ga.antes.bdiPercentual);
{
var ha = {};
((fa.etapas) || []).forEach(function (ka) { ha[ka.id] = ka; });
(ga.antes.itens || []).forEach(function (ka) {
var la = ha[ka.etapaId];
if (!la) return;
var ma = (la.itens || []).filter(function (na) { return na.id === ka.itemId; })[0];
if (!ma) return;
ma.custoUnitario = ka.custoUnitario;
ma.custoMO = ka.custoMO; ma.custoMAT = ka.custoMAT; ma.custoEQ = ka.custoEQ;
if (ka.custoBase != null) ma.custoBase = ka.custoBase;
if (ka.insumos) ma.insumos = ka.insumos;
try { if (typeof Ajustes !== "undefined" && Ajustes.restaurar) Ajustes.restaurar(ma, "custoUnitario"); } catch (na) {}
});
}
var ia = ga.alvo;
delete fa.fechamento;
if (ga.heranca) fa.fechamentoAnterior = ga.heranca;
var ja = d();
return { ok: true, voltouPara: ja ? k(fa, ja.totais(fa)) : 0, alvoDesfeito: ia };
}
function Z(fa) { return !!(fa && fa.fechamento); }
function _(fa) {
var ga = [];
[fa && fa.modo].concat(((fa && fa.criterios) || []).map(function (ha) { return ha && ha.modo; })).forEach(function (ha) {
var ia = ha && h[ha] && h[ha].parcela;
if (ia && ga.indexOf(ia) < 0) ga.push(ia);
});
return ga;
}
function $(fa) {
var ga = fa && fa.fechamento, ha = (ga && ga.heranca) || (fa && fa.fechamentoAnterior) || null;
if (!ga) return ha;
var ia = ((ha && ha.parcelas) || []).slice(), ja = ((ha && ha.itens) || []).slice(), ka = {};
_(ga).forEach(function (la) { if (ia.indexOf(la) < 0) ia.push(la); });
ja.forEach(function (la) { ka[la.itemId] = 1; });
((ga.antes && ga.antes.itens) || []).forEach(function (la) {
if (ka[la.itemId]) return;
var ma = { itemId: la.itemId, custoUnitario: la.custoUnitario, custoMO: la.custoMO, custoMAT: la.custoMAT, custoEQ: la.custoEQ };
if (la.custoBase != null) ma.custoBase = la.custoBase;
if (Array.isArray(la.insumos)) ma.precos = la.insumos.map(function (na) { return f(na && na.custoUnitario); });
ja.push(ma);
});
return (ia.length || ja.length) ? { parcelas: ia, itens: ja } : null;
}
function aa(fa, ga) {
if (ga) fa.fechamento.heranca = ga;
delete fa.fechamentoAnterior;
}
function ba(fa) {
var ga = $(fa);
return (ga && ga.parcelas) || [];
}
function ca(fa) { return ba(fa).length > 0; }
function da(fa) {
var ga = $(fa), ha = {};
((ga && ga.itens) || []).forEach(function (ia) { ha[ia.itemId] = f(ia.custoUnitario); });
return ha;
}
function ea(fa, ga) {
var ha = fa && fa.fechamento, ia = (ha && ha.heranca) || (fa && fa.fechamentoAnterior), ja = null, ka = null, la = ga && ga.id;
((ia && ia.itens) || []).forEach(function (ra) { if (ra.itemId === la) ja = ra; });
((ha && ha.antes && ha.antes.itens) || []).forEach(function (ra) { if (ra.itemId === la) ka = ra; });
var ma = !ja;
ja = ja || ka;
if (!ja) return false;
var na = f(ga.custoUnitario), oa = f(ja.custoUnitario), pa = Math.abs(oa - na) < 0.005;
ga.custoMO = f(ja.custoMO); ga.custoMAT = f(ja.custoMAT); ga.custoEQ = f(ja.custoEQ);
if (ja.custoBase != null) ga.custoBase = pa || !(oa > 0) ? ja.custoBase : Math.round(f(ja.custoBase) * na / oa * 100) / 100;
if (!pa && n(ga) && d().repartirParcelas) d().repartirParcelas(ga, na, "truncar2");
if (ma && Array.isArray(ja.insumos)) ga.insumos = JSON.parse(JSON.stringify(ja.insumos));
else if (Array.isArray(ja.precos) && Array.isArray(ga.insumos) && ja.precos.length === ga.insumos.length) {
ga.insumos.forEach(function (ra, sa) {
if (!ra || typeof ra !== "object" || f(ra.custoUnitario) === ja.precos[sa]) return;
ra.custoUnitario = ja.precos[sa];
L(ra, 1);
});
}
if (!pa && Array.isArray(ga.insumos)) {
var qa = F(ga.insumos);
if (qa > 0 && !G(qa, na)) ga.insumos.forEach(function (ra) { if (ra && typeof ra === "object") L(ra, na / qa); });
}
return true;
}
a.Fechamento = {
MODOS: h, ORDEM_MODOS: i,
simular: x, aplicar: S, desfazer: Y, ativo: Z,
simularMulti: A, aplicarMulti: C, pesosSugeridos: y,
baseDe: u, itensElegiveis: w, elegivel: t,
mapaDivisao: o, parcelasDe: q,
moverComposicao: J, mexeuEmParcela: ca, parcelasMexidas: ba, custosAntes: da, aoRestaurarPreco: ea
};
if (typeof module !== "undefined" && module.exports) module.exports = a.Fechamento;
})(typeof window !== "undefined" ? window : globalThis);
