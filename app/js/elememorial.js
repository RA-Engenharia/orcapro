/*RA:de762a94457e554c555c24273b3f7d07:bddf14d6dc3cb408078d7a015c26400d*/
(function (a) {
"use strict";
function b(ra, sa) { if (a[ra]) return a[ra]; if (typeof require === "function") { try { return require(sa); } catch (ta) {} } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("EleRegras", "./eleregras.js"); }
function e() { return b("ElePlanilhas", "./eleplanilhas.js"); }
function f() { return b("ElePranchas", "./elepranchas.js"); }
function g(ra) { return Array.isArray(ra) ? ra : []; }
function h(ra) { return ra == null ? "" : String(ra); }
function i(ra) { return typeof ra === "number" && isFinite(ra); }
function j(ra) { return h(ra).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(ra, sa) { if (!i(ra)) return "-"; sa = sa == null ? 2 : sa; var ta = Math.pow(10, sa), ua = (Math.round(ra * ta) / ta).toFixed(sa).replace(".", ","); var va = ua.split(","); va[0] = va[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return va.join(","); }
function l(ra) { return i(ra) ? String(ra).replace(".", ",") : "-"; }
function m(ra) { return ("0" + ra).slice(-2); }
function n() { var ra = new Date(); return m(ra.getDate()) + "/" + m(ra.getMonth() + 1) + "/" + ra.getFullYear(); }
function o(ra) { ra = g(ra); return ra.length > 1 ? ra.slice(0, -1).join(", ") + " e " + ra[ra.length - 1] : (ra[0] || ""); }
var p = /\b(undefined|NaN|null|Infinity)\b/;
function q() {
var ra = c(), sa = ra.NORMA, ta = ra.CEMIG;
return [
["ABNT NBR 5410:2004 — Instalações elétricas de baixa tensão", "dimensionamento, divisão de circuitos, proteções, quadro (itens citados um a um)",
sa.edicaoLida + ". Valor usado com o item", "N"],
["ABNT NBR 5444:1989 — Símbolos gráficos para instalações elétricas prediais", "simbologia das pranchas",
"CANCELADA em 11/2014, sem norma substituta (a ABNT remete à IEC 60617, não lida). Os símbolos são os de uso corrente e TODOS levam texto", "X"],
[ta.fonte, "tipo de fornecimento, padrão de entrada e cálculo da demanda (" + ta.demanda.item + ")",
"PDF público da CEMIG, fonte primária lida: Tabelas 1, 2, 3, 10, 12 e 13 e os itens 4.5.1 e 8.2.3. NÃO lidos: capítulo 7 (caixa de medição, poste, afastamentos), Tabelas 4, 5, 14, 15 e 18 a 20", "A"],
["NR-10 — Segurança em instalações e serviços em eletricidade (texto de 2026, Portaria MTE 737/2026)", "itens do memorial (10.4.9 a–f) e responsabilidade do projeto (10.4.8)",
"fonte primária lida; vigência do texto atual: 01/06/2027. Prontuário das instalações elétricas e demais capítulos: não lidos", "A"],
["ABNT NBR 9050:2020 — Acessibilidade", "altura do interruptor (4.6.9)", "fonte primária lida", "A"],
[ra.FONTES.SINAPI, "códigos de composição na lista de materiais", "base pública lida; item sem composição sai \"pendente\" ou \"provisório — cotar\"", "A"],
["Fabricantes: " + [ra.FONTES.SIL, ra.FONTES.PLASTUBOS, ra.FONTES.LAPP].join("; "), "diâmetro do cabo, DN do eletroduto pelo número de condutores, resistência do condutor", "catálogos públicos lidos na imagem", "A"],
["Critério RA", "limites por circuito, posição do quadro, comprimento provisório do alimentador, esquema de aterramento adotado", "decisão de projeto, editável, a validar com o RT", "C"]
];
}
var r = [
["a", "proteção contra choques elétricos e queimaduras", "10.4.9 a)"],
["b", "identificação dos circuitos elétricos", "10.4.9 b)"],
["c", "restrições e impedimentos de acesso", "10.4.9 c)"],
["d", "influências externas", "10.4.9 d)"],
["e", "princípio funcional dos dispositivos de proteção", "10.4.9 e)"],
["f", "compatibilidade dos dispositivos de proteção com a instalação", "10.4.9 f)"]
];
function s(ra, sa) { this.id = ra; this.titulo = sa; this.blocos = []; }
s.prototype.p = function (ra) { this.blocos.push({ t: "p", x: ra }); return this; };
s.prototype.li = function (ra) { this.blocos.push({ t: "li", x: ra }); return this; };
s.prototype.alerta = function (ra) { this.blocos.push({ t: "alerta", x: ra }); return this; };
s.prototype.sub = function (ra) { this.blocos.push({ t: "sub", x: ra }); return this; };
s.prototype.tab = function (ra, sa, ta, ua) { this.blocos.push({ t: "tab", titulo: ra, cab: sa, linhas: ta, alin: ua || [] }); return this; };
s.prototype.calc = function (ra, sa) { this.blocos.push({ t: "calc", titulo: ra, linhas: sa }); return this; };
function t(ra) {
var sa = [];
ra.blocos.forEach(function (ta) {
if (ta.t === "p" || ta.t === "li" || ta.t === "alerta") sa.push(ta.x);
else if (ta.t === "sub") sa.push(ta.x);
else if (ta.t === "tab") { sa.push(ta.titulo); ta.linhas.forEach(function (ua) { sa.push(ua.join(" | ")); }); }
else if (ta.t === "calc") { sa.push(ta.titulo); ta.linhas.forEach(function (ua) { sa.push(ua); }); }
else if (ta.t === "assin") { sa.push(ta.rt + " — " + ta.titulo + " — " + ta.reg + " — " + ta.empresa); sa.push("Contratante: " + ta.contratante); sa.push(ta.local + ", " + ta.data); }
});
return sa;
}
function u(ra, sa, ta, ua) { var va = c().r70(ra); return va == null ? null : 200 * (va / 1000) * sa * ta / ua; }
function v(ra) { return ra.drs && ra.drs.length && i(ra.drs[0].sensibilidade_mA) ? ra.drs[0].sensibilidade_mA + " mA" : "sensibilidade a definir"; }
function w() { var ra = /até\s*([0-9]+(?:[.,][0-9]+)?)\s*kW/i.exec(c().CEMIG.tabela12.nota); return ra ? parseFloat(ra[1].replace(",", ".")) : null; }
function x(ra) { var sa = c().DISJUNTORES_A; for (var ta = 0; ta < sa.length; ta++) if (sa[ta] >= ra - 1e-9) return sa[ta]; return null; }
function y(ra, sa, ta, ua) {
var va = c(), wa = va.T36.secoes;
for (var xa = 0; xa < wa.length; xa++) { var ya = va.iz(ra, 2, wa[xa]); if (ya != null && ya * ta * ua >= sa - 1e-9) return wa[xa]; }
return null;
}
function z(ra, sa, ta, ua) {
var va = c(), wa = va.T36.secoes;
for (var xa = 0; xa < wa.length; xa++) { var ya = u(wa[xa], ra, sa, ta); if (ya != null && ya <= ua + 1e-9) return wa[xa]; }
return null;
}
function A(ra, sa) {
var ta = c(), ua = sa.criterios, va = ra.dim, wa = va.V, xa = va.va / wa, ya = i(ra.Lmax) ? ra.Lmax : va.L, za = [];
var Aa = y(va.metodo.ref, va.In, va.ft, va.fa), Ba = z(ya, xa, wa, va.limiteQueda), Ca = ta.r70(va.secao);
var Da = x(xa), Ea = u(va.secao, ya, xa, wa);
za.push("1) Corrente de projeto: IB = P / V = " + k(va.va, 0) + " VA / " + wa + " V = " + k(xa, 2) + " A");
za.push("2) Método de instalação (pior aplicação do percurso — " + ta.n5410("6.2.5.8") + "): " + va.metodo.apl + " → " + ta.T33.item + ", método " + va.metodo.metodo + " (referência " + va.metodo.ref + ")" + (va.metodo.estimado ? " — ESTIMADO (sem eletroduto traçado)" : ""));
za.push("3) Fator de correção de temperatura: FCT = " + k(va.ft, 2) + " (" + ta.T40.item + ", " + ua.tempAmbiente.valor + " °C)");
za.push("4) Fator de agrupamento: " + va.nAgrup + " circuito(s) no eletroduto mais cheio → FCA = " + k(va.fa, 2) + " (" + ta.T42.item + ")" + (va.desprezado ? "; este circuito é desprezado no agrupamento dos outros (" + ta.n5410("6.2.5.5.2") + ")" : ""));
za.push("5) Disjuntor: menor corrente nominal normalizada com In ≥ IB = " + (Da != null ? Da + " A" : "acima da série") + " (série " + ta.DISJUNTORES_A.join(", ") + " A)" + (Da != null && Da !== va.In ? "; no projeto está " + va.In + " A (valor gravado mantido)" : ""));
za.push("6) Seção pelo critério da capacidade de condução (" + ta.T36.item + ", " + va.metodo.ref + ", 2 condutores carregados — " + ta.T46.item + "): Iz corrigida = Iz(tabela) × FCT × FCA ≥ In = " + va.In + " A");
var Fa = ta.T36.secoes;
for (var Ga = 0; Ga < Fa.length; Ga++) {
var Ha = ta.iz(va.metodo.ref, 2, Fa[Ga]), Ia = Ha * va.ft * va.fa, Ja = Ia >= va.In - 1e-9;
za.push("      " + l(Fa[Ga]) + " mm²: " + k(Ha, 1) + " A × " + k(va.ft, 2) + " × " + k(va.fa, 2) + " = " + k(Ia, 1) + " A " + (Ja ? "≥" : "<") + " " + va.In + " A" + (Ja ? " → atende" : ""));
if (Ja) break;
}
za.push("7) Seção mínima (" + ta.T47.item + ", " + (ra.tipo === "luz" ? "iluminação" : "força") + "): " + l(va.secMin) + " mm²");
za.push("8) Queda de tensão (" + ta.QUEDA.item + ", calculada com a corrente de projeto): ΔV% = 200 × R70 × L × IB / V; R70(" + l(va.secao) + " mm²) = " + k(ta.RESISTENCIA.r20[va.secao], 3) + " × (1 + " + k(ta.RESISTENCIA.alfa.valor, 5) + " × (" + ta.RESISTENCIA.tCondutor + " − 20)) = " + k(Ca, 3) + " Ω/km");
za.push("      ΔV% = 200 × " + k(Ca, 3) + " / 1000 × " + k(ya, 2) + " m × " + k(xa, 2) + " A / " + wa + " V = " + k(Ea, 2) + " %  (limite " + k(va.limiteQueda, 2) + " % = o menor entre " + k(ta.QUEDA.terminal_pct, 0) + " % no terminal e " + k(ta.QUEDA.entregaSecundaria_pct, 0) + " % do ponto de entrega menos a queda do alimentador)" + (Ea != null && Ea <= va.limiteQueda + 1e-9 ? " → atende" : " → NÃO ATENDE") + (va.estimado ? "; comprimento ESTIMADO" : ""));
za.push("9) Seção adotada = maior entre capacidade (" + l(Aa) + " mm²), mínima (" + l(va.secMin) + " mm²) e queda de tensão (" + l(Ba) + " mm²) = " + l(va.secao) + " mm²" + (va.mantido ? " (valor gravado no projeto, ainda atende)" : ""));
za.push("10) Condutor de proteção (PE): " + ta.T58.item + " → " + l(va.pe) + " mm²");
za.push("11) Coordenação (" + ta.COORD.item + "): IB ≤ In ≤ Iz → " + k(xa, 2) + " ≤ " + va.In + " ≤ " + k(va.izc, 1) + (xa <= va.In + 1e-9 && i(va.izc) && va.In <= va.izc + 1e-9 ? " → atende" : " → NÃO ATENDE") + ". " + ta.COORD.i2.fonte + ".");
za.push("12) DR " + v(sa) + ": " + (ra.dr && ra.dr.length ? "exigido (" + ta.DR.item + " " + ra.dr.map(function (Ka) { return Ka + ")"; }).join(", ") + ") — grupo " + (ra.drId || "?") : "não exigido pelos casos da " + ta.DR.item) + "; disjuntor " + ra.polos + (ra.polos === 1 ? " polo" : " polos") + (ra.polos === 2 ? " (secciona todas as fases — " + ta.DIVISAO.multipolar.split(" — ")[0] + ")" : ""));
return za;
}
function B(ra) {
var sa = c(), ta = ra.criterios, ua = ra.alimentador, va = ra.geral, wa = [], xa = {};
ra.fases.fases.forEach(function (Pa) { xa[Pa] = 0; });
ra.circuitos.forEach(function (Pa) { if (Pa.fases) Pa.fases.split("").forEach(function (Qa) { xa[Qa] += Pa.dim.va / Pa.dim.V; }); });
var ya = ra.fases.fases.map(function (Pa) { return Pa + " = " + k(xa[Pa], 2) + " A"; }).join("; "), za = 0;
Object.keys(xa).forEach(function (Pa) { za = Math.max(za, xa[Pa]); });
var Aa = ra.demanda.cargaInstalada_kW > 0 ? Math.min(1, ra.demanda.demanda_kVA / (ra.pontos.reduce(function (Pa, Qa) { return Pa + (Qa.va || 0); }, 0) / 1000)) : 1;
wa.push("1) Corrente de projeto por fase (soma das IB dos circuitos de cada fase): " + ya);
wa.push("2) Fator de demanda do conjunto: k = demanda da ND-5.1 / potência instalada (soma dos pontos, em VA) = " + k(ra.demanda.demanda_kVA, 2) + " kVA / " + k(ra.pontos.reduce(function (Pa, Qa) { return Pa + (Qa.va || 0); }, 0) / 1000, 2) + " kVA = " + k(Aa, 2) + " (no máximo 1)");
wa.push("3) Corrente de demanda da fase mais carregada: Ig = " + k(za, 2) + " A × " + k(Aa, 2) + " = " + k(za * Aa, 2) + " A");
if (va.vetorial) wa.push("      A soma aritmética pediria " + va.inAritmetica + " A, acima do disjuntor da entrada. Refeita pela soma VETORIAL (carga fase-neutro a 0°, carga entre fases a ±30° da tensão da fase, mesmo fator de potência): Ig = " + k(va.ib, 2) + " A");
var Ba = null; sa.GERAL_A.forEach(function (Pa) { if (Ba == null && Pa >= za * Aa - 1e-9) Ba = Pa; });
wa.push(va.vetorial ? "4) Disjuntor geral: maior valor da série (" + sa.GERAL_A.join(", ") + " A) com Ig ≤ In ≤ disjuntor da entrada = " + va.In + " A, " + va.polos + (va.polos === 1 ? " polo" : " polos") + "; disjuntor da entrada da ND-5.1: " + ra.demanda.entrada.disjuntor_A + " A, faixa " + ra.demanda.entrada.faixa :
"4) Disjuntor geral: menor valor da série (" + sa.GERAL_A.join(", ") + " A) com In ≥ Ig = " + (Ba != null ? Ba + " A" : "acima da série") + ", " + va.polos + (va.polos === 1 ? " polo" : " polos") + (ra.demanda.entrada ? "; limitado pelo disjuntor da entrada da ND-5.1 (" + ra.demanda.entrada.disjuntor_A + " A, faixa " + ra.demanda.entrada.faixa + ")" : ""));
wa.push("5) Seção pelo critério da capacidade (" + sa.T36.item + ", " + ua.ref + ", " + ua.nCarr + " condutores carregados — " + sa.T46.item + "; FCT = " + k(sa.fatorTemperatura(ta.tempAmbiente.valor), 2) + "): Iz(tabela) × FCT ≥ In do geral = " + va.In + " A");
var Ca = sa.T36.secoes, Da = sa.fatorTemperatura(ta.tempAmbiente.valor);
for (var Ea = 0; Ea < Ca.length; Ea++) {
var Fa = sa.iz(ua.ref, ua.nCarr, Ca[Ea]), Ga = Fa * Da, Ha = va.In != null && Ga >= va.In - 1e-9;
wa.push("      " + l(Ca[Ea]) + " mm²: " + k(Fa, 1) + " A × " + k(Da, 2) + " = " + k(Ga, 1) + " A " + (Ha ? "≥" : "<") + " " + va.In + " A" + (Ha ? " → atende" : ""));
if (Ha) break;
}
wa.push("6) Queda de tensão do alimentador (parcela reservada: " + k(ta.quedaAlimentadorMax.valor, 2) + " % — " + ta.quedaAlimentadorMax.fonte + "): ΔV% = K × R70 × L × Ig / V, com K = " + k(ua.kQueda, 2) + " (" + (ra.fases.fases.length === 1 ? "1 fase: 200" : "100 × (1 + I_neutro / I_fase); I_neutro = soma vetorial das correntes fase-neutro = " + k(ua.iNeutro, 2) + " A, limite superior conservador") + ")");
var Ia = ua.secao != null ? sa.r70(ua.secao) : null, Ja = Ia != null ? ua.kQueda * (Ia / 1000) * ua.comprimento * va.ib / ta.tensaoFN.valor : null;
wa.push("      ΔV% = " + k(ua.kQueda, 2) + " × " + k(Ia, 3) + " / 1000 × " + k(ua.comprimento, 1) + " m × " + k(va.ib, 2) + " A / " + ta.tensaoFN.valor + " V = " + k(Ja, 2) + " %" + (ua.provisorio ? " — comprimento PROVISÓRIO (critério RA)" : ""));
if (ua.secao != null && va.ib != null) {
var Ka = -1; for (var La = 0; La < Ca.length && Ka < 0; La++) if (va.In != null && sa.iz(ua.ref, ua.nCarr, Ca[La]) * Da >= va.In - 1e-9) Ka = La;
if (Ka >= 0) {
wa.push("      Queda por seção candidata (da menor que passa na capacidade até a adotada), limite da parcela = " + k(ta.quedaAlimentadorMax.valor, 2) + " %:");
for (var Ma = Ka; Ma < Ca.length; Ma++) {
var Na = ua.kQueda * (sa.r70(Ca[Ma]) / 1000) * ua.comprimento * va.ib / ta.tensaoFN.valor, Oa = Na <= ta.quedaAlimentadorMax.valor + 1e-9;
wa.push("      " + l(Ca[Ma]) + " mm²: ΔV% = " + k(Na, 2) + " % " + (Oa ? "≤" : ">") + " " + k(ta.quedaAlimentadorMax.valor, 2) + " %" + (Oa ? " → atende" : " → não atende"));
if (Ca[Ma] >= ua.secao - 1e-9) break;
}
wa.push("      O limite de " + k(ta.quedaAlimentadorMax.valor, 2) + " % do alimentador é critério RA (nível " + ta.quedaAlimentadorMax.nivel + "), não é da norma: a norma limita a queda TOTAL do ponto de entrega ao ponto mais distante (o circuito terminal leva o restante); se a soma da queda do terminal mais carregado com a do alimentador couber no limite da norma, uma seção menor que a adotada pode ser aceita pelo RT (a seção maior custa mais ao cliente).");
}
}
wa.push("7) Seção adotada (fases e neutro) = " + l(ua.secao) + " mm²; PE (" + sa.T58.item + ") = " + l(ua.pe) + " mm²" + (ra.demanda.entrada ? "; mínimo da ND-5.1 para a faixa " + ra.demanda.entrada.faixa + ": " + l(ra.demanda.entrada.condutor_mm2) + " mm² — " + (ua.secao != null && ua.secao >= ra.demanda.entrada.condutor_mm2 ? "atende" : "NÃO ATENDE") : ""));
return wa;
}
var C = [["b1", "chuveiros, torneiras e cafeteiras elétricas", true], ["b3", "fornos, fogões e grill", false], ["b4", "lavar e secar roupa, lava-louças e ferro", false], ["b5", "demais aparelhos", false], ["c", "condicionadores de ar", false], ["d", "motores", false]];
function D(ra) {
var sa = c(), ta = ra.criterios, ua = ta.fpNaoAquecimento.valor, va = { b1: [], b3: [], b4: [], b5: [], c: [], d: [] }, wa = 0;
ra.pontos.forEach(function (Ga) {
if (Ga.kind === "luz" || Ga.kind === "tug") wa += Ga.va;
if (Ga.kind === "tue") va[Ga.cemig || "b5"].push(Ga);
});
var xa = w(), ya = wa / 1000, za = sa.fdTabela10(ya), Aa = ya * za / ua, Ba = [], Ca = { a: Aa, b1: 0, b3: 0, b4: 0, b5: 0, c: 0, d: 0 }, Da = [], Ea = [];
Ba.push("a) Iluminação e tomadas: Σ VA = " + k(wa, 0) + " VA = " + k(ya, 2) + " kW; fator da " + sa.CEMIG.tabela10.item + " = " + k(za, 2) + "; kVA = kW / " + k(ua, 2) + " → a = " + k(ya, 2) + " × " + k(za, 2) + " / " + k(ua, 2) + " = " + k(Aa, 2) + " kVA");
Ea.push(["a", "iluminação e tomadas", String(ra.pontos.filter(function (Ga) { return Ga.kind === "luz" || Ga.kind === "tug"; }).length) + " pontos", k(ya, 2) + " kW", k(za, 2), k(Aa, 2)]);
C.forEach(function (Ga) {
var Ha = va[Ga[0]]; if (!Ha.length) return;
var Ia = Ha.reduce(function (Sa, Ta) { return Sa + Ta.w / 1000; }, 0), Ja = Ga[0], Ka, La, Ma;
if (Ja === "b1") { Ka = sa.fdTabela13(Ha.length); La = Ia * Ka; Ma = Ia; Ba.push("b1) " + Ga[1] + ": " + Ha.length + " aparelho(s), Σ = " + k(Ia, 2) + " kW (aquecimento: kW = kVA); fator da " + sa.CEMIG.tabela13.item + " para " + Ha.length + " = " + k(Ka, 2) + " → b1 = " + k(Ia, 2) + " × " + k(Ka, 2) + " = " + k(La, 2) + " kVA"); }
else if (Ja === "b3") {
var Na = Ha.filter(function (Sa) { return xa == null || Sa.w <= xa * 1000; }), Oa = Ha.filter(function (Sa) { return xa != null && Sa.w > xa * 1000; }), Pa = Na.reduce(function (Sa, Ta) { return Sa + Ta.w / 1000; }, 0), Qa = Oa.reduce(function (Sa, Ta) { return Sa + Ta.w / 1000; }, 0);
La = (Na.length ? Pa * sa.fdTabela12(Na.length, false) : 0) + (Oa.length ? Qa * sa.fdTabela12(Oa.length, true) : 0); Ka = Ia > 0 ? La / Ia : 0; Ma = Ia;
Ba.push("b3) " + Ga[1] + ": " + (Na.length ? Na.length + " até " + k(xa, 1) + " kW (Σ " + k(Pa, 2) + " kW × " + k(sa.fdTabela12(Na.length, false), 2) + ")" : "") + (Na.length && Oa.length ? " + " : "") + (Oa.length ? Oa.length + " acima de " + k(xa, 1) + " kW (Σ " + k(Qa, 2) + " kW × " + k(sa.fdTabela12(Oa.length, true), 2) + ")" : "") + " (" + sa.CEMIG.tabela12.item + "; kW = kVA) → b3 = " + k(La, 2) + " kVA");
} else if (Ja === "c") { var Ra = Ha.reduce(function (Sa, Ta) { return Sa + Ta.va / 1000; }, 0); Ka = sa.fdTabela13(Ha.length); La = Ra * Ka; Ma = Ra; Ba.push("c) " + Ga[1] + ": " + Ha.length + " aparelho(s), Σ = " + k(Ra, 2) + " kVA; fator da " + sa.CEMIG.tabela13.item + " para " + Ha.length + " = " + k(Ka, 2) + " → c = " + k(Ra, 2) + " × " + k(Ka, 2) + " = " + k(La, 2) + " kVA"); }
else if (Ja === "d") { Ka = 1; La = Ia / ua; Ma = Ia; Ba.push("d) " + Ga[1] + ": " + Ha.length + " aparelho(s), Σ = " + k(Ia, 2) + " kW; as Tabelas 14 e 15 da ND-5.1 não foram transcritas — 100 % da potência, kVA = kW / " + k(ua, 2) + " → d = " + k(La, 2) + " kVA (conservador)"); }
else { Ka = sa.fdTabela13(Ha.length); La = Ia * Ka / ua; Ma = Ia; Ba.push(Ja + ") " + Ga[1] + ": " + Ha.length + " aparelho(s), Σ = " + k(Ia, 2) + " kW; fator da " + sa.CEMIG.tabela13.item + " para " + Ha.length + " = " + k(Ka, 2) + "; kVA = kW / " + k(ua, 2) + " → " + Ja + " = " + k(Ia, 2) + " × " + k(Ka, 2) + " / " + k(ua, 2) + " = " + k(La, 2) + " kVA"); }
Ca[Ja] = La; Ea.push([Ja, Ga[1], Ha.length + " aparelho(s)", k(Ma, 2) + (Ja === "c" ? " kVA" : " kW"), k(Ka, 2), k(La, 2)]);
});
var Fa = Ca.a + Ca.b1 + Ca.b3 + Ca.b4 + Ca.b5 + Ca.c + Ca.d;
Ba.push("D = " + sa.CEMIG.demanda.formula.replace(/^D = /, "") + " = " + k(Ca.a, 2) + " + " + k(Ca.b1, 2) + " + " + k(Ca.b3, 2) + " + " + k(Ca.b4, 2) + " + " + k(Ca.b5, 2) + " + " + k(Ca.c, 2) + " + " + k(Ca.d, 2) + " = " + k(Fa, 2) + " kVA");
void Da;
return { v: Ca, D: Fa, linhas: Ba, tab: Ea, grupos: va, ciA: ya };
}
function E(ra, sa) {
if (ra && ra.cascata) return X(ra, sa);
sa = sa || {}; var ta = c(), ua = d(), va = [], wa = {};
function xa(Ba, Ca, Da) { Ca = h(Ca).trim(); if (!Ca || wa[Ba + Ca]) return; wa[Ba + Ca] = 1; va.push({ nivel: Ba, texto: Ca, secao: Da || "" }); }
if (!ra || !ra.ok) return va;
g(ra.pendencias).forEach(function (Ba) { xa("vermelho", Ba.texto, "7"); });
ra.circuitos.forEach(function (Ba) {
if (!Ba.dim.ok) xa("vermelho", Ba.id + " (" + Ba.nome + "): NÃO ATENDE — " + (Ba.dim.motivos.join("; ") || "dimensionamento sem solução") + ".", "7");
if (!Ba.fases) xa("vermelho", Ba.id + " (" + Ba.nome + "): sem fase definida (aparelho em 220 V num fornecimento de 1 fase).", "5");
});
ra.pontos.forEach(function (Ba) {
if (Ba.potPendente) xa("vermelho", "Ponto " + Ba.id + " (" + Ba.aparelhoNome + "): potência da placa do aparelho pendente — informe a potência.", "4");
else if (Ba.potEstimada) xa("vermelho", "Ponto " + Ba.id + " (" + Ba.aparelhoNome + "): " + Ba.vaRegra + ".", "4");
else if (Ba.kind === "tue" && !Ba.placa && (Ba.potNivel === "X" || Ba.potConfirmar)) xa("vermelho", "Ponto " + Ba.id + " (" + Ba.aparelhoNome + "): " + Ba.w + " W " + (Ba.potNivel === "X" ? "sem fonte lida (nível X)" : "a confirmar") + (Ba.potConfirmar ? " — " + Ba.potConfirmar : " — confirme a potência da placa do aparelho") + ".", "4");
});
Object.keys(ra.eletrodutos).forEach(function (Ba) { var Ca = ra.eletrodutos[Ba]; if (Ca.lotado) xa("vermelho", "Eletroduto " + Ba + ": " + Ca.condutores + " condutores de até " + l(Ca.secaoMaior) + " mm² " + (Ca.dnMinimo == null ? "não cabem num DN 32 pela ficha do fabricante" : "pedem DN " + Ca.dnMinimo + " e o modelo tem DN " + Ca.dn) + " — divida o ramal ou troque o DN.", "8"); });
g(ra.avisos).forEach(function (Ba) { xa("amarelo", Ba, "13"); });
if (ra.demanda && ra.demanda.cargaInstaladaTexto) xa("amarelo", "Carga instalada: " + ra.demanda.cargaInstaladaTexto + " — o enquadramento do fornecimento (tipo A/B/C) usa essa soma; se o RT aplicar o fator de potência, o tipo pode mudar.", "3");
if (ta.COORD.i2.nivel === "X") xa("vermelho", "Sem fonte lida: " + ta.COORD.i2.fonte + ".", "7");
if (ta.RESISTENCIA.alfa.nivel === "X") xa("vermelho", "Sem fonte lida: " + ta.RESISTENCIA.alfa.fonte + ".", "7");
Object.keys(ra.criterios).forEach(function (Ba) { var Ca = ra.criterios[Ba]; if (Ca.nivel === "X") xa("vermelho", "Sem fonte lida: " + Ca.rotulo + " — " + Ca.fonte + ".", "13"); });
var ya = ua && ua.criterios ? ua.criterios() : {};
Object.keys(ya).forEach(function (Ba) { var Ca = ya[Ba]; if (Ca && Ca.nivel === "X") xa("vermelho", "Sem fonte lida: " + Ca.rotulo + " — " + Ca.fonte + ".", "4"); });
var za = []; Object.keys(ra.criterios).forEach(function (Ba) { if (ra.criterios[Ba].nivel === "C" && Ba !== "spda") za.push(ra.criterios[Ba].rotulo); });
if (za.length) xa("amarelo", za.length + " critério(s) RA em uso (decisão de projeto, não é norma): " + za.join("; ") + ". Validar com o RT.", "2");
if (ra.criterios.dpsAQ2 && ra.criterios.dpsAQ2.valor >= 1 && !(ra.dps && ra.dps.classe === "I")) xa("amarelo", "DPS adotado por região AQ2 (critério RA conservador): o índice de trovoadas do local não foi lido — conferir se o DPS é obrigatório ou opcional.", "7");
xa("amarelo", "Temperatura de referência " + ra.criterios.tempAmbiente.valor + " °C (Tabela 40): no entreforro sob telhado sem ventilação a temperatura pode passar disso — conferir e, se passar, ajustar nos critérios.", "7");
xa("amarelo", "Caixa de medição, poste e afastamentos: capítulo 7 e desenhos da ND-5.1 não transcritos — conferir com a CEMIG.", "3");
xa("amarelo", "Simbologia: a NBR 5444:1989 está cancelada sem norma substituta; os símbolos das pranchas são os de uso corrente e todos levam texto.", "2");
if (!sa.esquemaAterramento) xa("amarelo", "Esquema de aterramento adotado: TN-S a partir do quadro (critério RA, seção 10) — confirmar com a concessionária na ligação.", "10");
if (!h(sa.responsavel)) xa("vermelho", "Responsável técnico não informado: nome, título e registro no conselho (placeholders no memorial).", "1");
else if (!h(sa.registro)) xa("vermelho", "Registro do responsável técnico (CREA/CAU) não informado.", "1");
if (!h(sa.obra)) xa("vermelho", "Nome da obra não informado.", "1");
g(sa.materiais).forEach(function (Ba) {
if (Ba.situacao === "pendente") xa("vermelho", "Material sem código SINAPI (pendente): " + Ba.item + (Ba.motivo ? " — " + Ba.motivo : "") + ".", "12");
else if (Ba.situacao === "provisório") xa("amarelo", "Material provisório — cotar com o fornecedor: " + Ba.item + ".", "12");
});
var Aa = { vermelho: 0, amarelo: 1 };
return va.map(function (Ba, Ca) { Ba.i = Ca; return Ba; }).sort(function (Ba, Ca) { return Aa[Ba.nivel] - Aa[Ca.nivel] || Ba.i - Ca.i; }).map(function (Ba) { delete Ba.i; return Ba; });
}
function F(ra, sa) {
var ta = sa && sa.estado ? g(sa.estado.familias).filter(function (ua) { return ua && String(ua.id) === String(ra.id); })[0] : null;
return ta && ta.inst && ta.inst.Origem ? h(ta.inst.Origem) : "";
}
function G(ra, sa, ta) {
var ua = new s("identificacao", "1. Identificação"), va = sa.empresa, wa = va && typeof va === "object" ? h(va.nome) : h(va), xa = va && typeof va === "object" ? h(va.cnpj) : "";
var ya = h(sa.responsavel), za = h(sa.registro);
ua.tab("Dados do projeto", ["Campo", "Informação"], [
["Obra", h(sa.obra) || "[OBRA]"], ["Local", h(sa.local) || "[ENDEREÇO DA OBRA]"], ["Proprietário / contratante", h(sa.proprietario || sa.contratante) || "[PROPRIETÁRIO]"],
["Responsável técnico", ya ? ya + (h(sa.tituloProfissional) ? " — " + h(sa.tituloProfissional) : "") : "[NOME DO RESPONSÁVEL TÉCNICO]"],
["Registro", za || "[Nº DO REGISTRO NO CREA/CAU]"], ["Empresa", (wa || "RA Engenharia") + (xa ? " — CNPJ " + xa : "")],
["Documento", (h(sa.numero) || "[Nº DO DOCUMENTO]") + " " + (h(sa.revisao) || "R00")], ["Data", h(sa.data) || n()]]);
ua.p("Objeto: memorial descritivo e de cálculo da instalação elétrica de baixa tensão (" + ra.criterios.tensaoFN.valor + "/" + ra.criterios.tensaoFF.valor + " V), com " + ra.pontos.filter(function (Aa) { return Aa.kind !== "interruptor"; }).length + " pontos de utilização em " + ra.circuitos.length + " circuito(s), do padrão de entrada ao quadro de distribuição. Gerado do modelo 3D e do cálculo atual: o que está nas pranchas é o que está aqui.");
void ta; return ua;
}
function H(ra) {
var sa = c(), ta = d(), ua = new s("normas", "2. Normas e referências"), va = ta && ta.NIVEIS ? ta.NIVEIS : {};
ua.alerta(sa.NORMA.ressalva);
ua.tab("Referências, situação e nível da fonte", ["Referência", "Uso neste projeto", "Situação da fonte", "Nível"], q().map(function (wa) { return [wa[0], wa[1], wa[2], wa[3]]; }));
ua.p("Níveis: N = " + (va.N || "norma lida") + " · A = " + (va.A || "fonte primária lida") + " · C = " + (va.C || "critério RA") + " · X = " + (va.X || "sem fonte lida — conferir") + ".");
ua.p("Todo valor de tabela da NBR 5410 sai citado como \"" + sa.CIT + "\", com o item ou a tabela. Páginas lidas e como foram conferidas: cabeçalho de js/eletabelas.js.");
void ra; return ua;
}
function I(ra) {
var sa = c(), ta = ra.criterios, ua = ra.demanda, va = ua.entrada, wa = new s("fornecimento", "3. Fornecimento e padrão de entrada");
wa.p("Tensão " + ta.tensaoFN.valor + "/" + ta.tensaoFF.valor + " V, " + ta.tensaoFN.fonte + ".");
wa.p("Carga instalada: " + k(ua.cargaInstalada_kW, 2) + " kW (iluminação e tomadas " + k(ua.luzTomadas_kW, 2) + " kW, mais os aparelhos de uso específico). Demanda provável: " + k(ua.demanda_kVA, 2) + " kVA (seção 6).");
wa.p(ua.tipo ? "Tipo de fornecimento " + ua.tipo + ": " + ua.motivoTipo + "." : "Fornecimento: " + ua.motivoTipo + ".");
if (va) wa.tab("Padrão de entrada — valores mínimos da " + va.tabela + ", faixa " + va.faixa, ["Item", "Valor"], [
["Fios / fases", va.fios + " fios, " + va.fases + (va.fases === 1 ? " fase" : " fases")], ["Disjuntor termomagnético pós-medidor", va.disjuntor_A + " A"], ["Condutor (cobre)", l(va.condutor_mm2) + " mm²"],
["Eletroduto PVC / aço", va.eletrodutoPVC_mm + " mm / " + va.eletrodutoAco_mm + " mm"], ["Aterramento (cobre nu)", l(va.aterramento_mm2) + " mm²"], ["Hastes", String(va.hastes)], ["Condutor de proteção", l(va.pe_mm2) + " mm²"]]);
else wa.alerta("Padrão de entrada não verificado: " + ua.motivoTipo);
wa.p("Fonte: " + ua.fonte + ". Caixa de medição, poste e afastamentos: capítulo 7 e desenhos da ND-5.1 — não transcritos, conferir com a CEMIG.");
void sa; return wa;
}
function J(ra, sa) {
var ta = c(), ua = d(), va = ua && ua.criterios ? ua.criterios() : null, wa = new s("cargas", "4. Levantamento de cargas por ambiente"), xa = [], ya = 0, za = [];
wa.p("Iluminação dos cômodos: carga mínima por área pela " + ta.n5410("9.5.2.1.2") + " (ou a soma das lâmpadas, se maior). Luminária fora de cômodo (fachada, quintal): a lâmpada ÷ fp, com piso de 100 VA por ponto — critério RA, nível C, não a norma. Tomadas de uso geral (TUG): potência atribuída pela " + ta.n5410("9.5.2.2.2") + ". Tomadas de uso específico (TUE) e ligações diretas: potência do aparelho (CEMIG ND-5.1, Tabelas 8A/8B e 9), kVA = kW / " + k(ra.criterios.fpNaoAquecimento.valor, 2) + " nos que não são de aquecimento.");
g(ra.leitura.ambientes).forEach(function (Ja) {
var Ka = ra.pontos.filter(function (_a) { return _a.amb === Ja.id; }), La = Ka.filter(function (_a) { return _a.kind === "luz"; }), Ma = Ka.filter(function (_a) { return _a.kind === "tug"; }), Na = Ka.filter(function (_a) { return _a.kind === "tue"; });
var Oa = La.reduce(function (_a, $a) { return _a + $a.va; }, 0), Pa = Ma.reduce(function (_a, $a) { return _a + $a.va; }, 0), Qa = Na.reduce(function (_a, $a) { return _a + $a.va; }, 0);
if (!Ka.length) return;
var Ra = []; ra.circuitos.forEach(function (_a) { if (_a.pontos.some(function ($a) { return ra.existe[$a] && ra.existe[$a].amb === Ja.id; })) Ra.push(_a.id); });
xa.push([Ja.nome, k(Ja.area, 2), k(Oa, 0), String(Ma.length), k(Pa, 0), k(Qa, 0), k(Oa + Pa + Qa, 0), Ra.join(", ")]); ya += Oa + Pa + Qa;
if (La.length) {
var Sa = ua.vaIluminacao(Ja.area, va), Ta = va.luzAreaBase.valor, Ua = va.luzAreaPasso.valor, Va = Math.round((Sa - va.luzVaBase.valor) / va.luzVaPasso.valor), Wa = /^soma/.test(h(La[0].vaRegra));
za.push(Ja.nome + " — iluminação: " + k(Ja.area, 2) + " m² " + (Ja.area <= Ta + 1e-9 ? "≤ " + Ta + " m² → " + va.luzVaBase.valor + " VA" : "→ " + va.luzVaBase.valor + " VA nos primeiros " + Ta + " m² + " + va.luzVaPasso.valor + " VA × " + Va + " (a cada " + Ua + " m² inteiros além de " + Ta + " m²) = " + va.luzVaBase.valor + " + " + (va.luzVaPasso.valor * Va) + " = " + Sa + " VA") + (Wa ? "; a soma das lâmpadas é maior: " + k(Oa, 0) + " VA" : "; " + La.length + " ponto(s) de luz de " + k(La[0].va, 2) + " VA cada → " + k(Oa, 0) + " VA") + " (" + ta.n5410("9.5.2.1.2") + ").");
}
if (Ma.length) {
var Xa = Ja.cls && (Ja.cls.grupo === "cozinha_servico" || Ja.cls.grupo === "banheiro"), Ya = Ma.length, Za = Math.min(Ya, va.qtdTugMolhada.valor);
za.push(Ja.nome + " — TUG: " + Ya + " ponto(s)" + (Xa ? "; " + Za + " × " + va.vaTugMolhada.valor + " VA + " + (Ya - Za) + " × " + va.vaTugDemais.valor + " VA = " + (Za * va.vaTugMolhada.valor) + " + " + ((Ya - Za) * va.vaTugDemais.valor) + " = " + k(Pa, 0) + " VA" : "; " + Ya + " × " + va.vaTugDemais.valor + " VA = " + k(Pa, 0) + " VA") + " (" + ta.n5410("9.5.2.2.2") + (Xa ? " a)" : " b)") + ").");
}
Na.forEach(function (_a) {
var $a = F(_a, sa);
za.push(Ja.nome + " — TUE " + _a.aparelhoNome + (_a.direta ? " (ligação direta)" : "") + ": " + _a.vaRegra + (_a.potPendente || _a.potEstimada ? "" : " = " + k(_a.va, 0) + " VA em " + _a.tensao + " V") + ($a ? "; Origem: " + $a : "") + ".");
});
});
var Aa = {}; g(ra.leitura.ambientes).forEach(function (Ja) { Aa[Ja.id] = 1; });
var Ba = ra.pontos.filter(function (Ja) { return !Aa[Ja.amb] && (Ja.kind === "luz" || Ja.kind === "tug" || Ja.kind === "tue") && (Ja.va || 0) > 0; });
if (Ba.length) {
var Ca = 0, Da = 0, Ea = 0, Fa = 0, Ga = [];
Ba.forEach(function (Ja) { if (Ja.kind === "luz") Ca += Ja.va; else if (Ja.kind === "tug") { Da += Ja.va; Fa++; } else Ea += Ja.va; });
ra.circuitos.forEach(function (Ja) { if (Ja.pontos.some(function (Ka) { return Ba.some(function (La) { return La.id === Ka; }); })) Ga.push(Ja.id); });
xa.push(["Fora dos ambientes lidos (" + Ba.length + " ponto(s))", "-", k(Ca, 0), String(Fa), k(Da, 0), k(Ea, 0), k(Ca + Da + Ea, 0), Ga.join(", ")]); ya += Ca + Da + Ea;
za.push("Fora dos ambientes lidos — " + Ba.length + " ponto(s) cujo ambiente não foi lido no modelo (" + Ba.map(function (Ja) { return Ja.id; }).slice(0, 8).join(", ") + (Ba.length > 8 ? "…" : "") + "): a potência entra no total e no circuito. Ponto externo (fachada, quintal) fica aqui de propósito; ponto de dentro de um cômodo: dê nome ao ambiente para a conta da " + ta.n5410("9.5.2") + " sair por ambiente.");
Ba.filter(function (Ja) { return Ja.kind === "luz" && Ja.vaRegra; }).forEach(function (Ja) { za.push("Fora dos ambientes — luminária " + Ja.id + ": " + Ja.vaRegra + "."); });
}
xa.push(["TOTAL", "", "", "", "", "", k(ya, 0), ""]);
wa.tab("Cargas por ambiente (VA)", ["Ambiente", "Área (m²)", "Iluminação", "TUG (pontos)", "TUG", "TUE", "Total", "Circuitos"], xa, ["", "r", "r", "r", "r", "r", "r", ""]);
wa.sub("A conta de cada ambiente");
za.forEach(function (Ja) { wa.li(Ja); });
var Ha = f(), Ia = Ha && Ha.iluminacaoResumo ? Ha.iluminacaoResumo(ra) : null;
if (Ia && Ia.ambientes.length) {
wa.sub("Iluminação: carga de projeto por ponto (VA inteiro)");
wa.p("A carga de cada ambiente é dividida entre os pontos em VA INTEIRO (o maior resto fica com o ponto de maior fração): a soma por ambiente fecha com a carga mínima da norma e é a mesma escrita na etiqueta da planta, no quadro de cargas, na planilha e no LEIA-ME.");
Ia.ambientes.forEach(function (Ja) { wa.li(Ja.texto); });
wa.tab("Luminárias colocadas (tipo, potência e fluxo do cadastro da família; \"-\" = sem dado, nada foi inventado)", ["Tipo de luminária", "Qtd.", "Potência (W)", "Fluxo (lm)", "Carga de projeto (VA/ponto)", "SINAPI"],
Ia.luminarias.map(function (Ja) { return [Ja.tipo, String(Ja.qtd), Ja.w ? k(Ja.w, Ja.w % 1 ? 1 : 0) : "-", Ja.lm ? String(Ja.lm) : "-", Ja.vmin == null ? "-" : (Ja.vmin === Ja.vmax ? String(Ja.vmin) : Ja.vmin + " a " + Ja.vmax), Ja.sinapi || "-"]; }).concat([["Total", String(Ia.totalLuminarias), "", "", "", ""]]), ["", "r", "r", "r", "r", ""]);
}
return wa;
}
function K(ra) {
var sa = c(), ta = ra.criterios, ua = d(), va = ua && ua.criterios ? ua.criterios() : null, wa = new s("divisao", "5. Divisão de circuitos"), xa = sa.DIVISAO;
wa.p("Critérios: " + xa.luzTomadaSeparados + "; " + xa.exclusivo10A + "; " + xa.cozinhaServico + ". " + xa.excecaoHabitacao + ". Limites por circuito (critério RA, a norma não fixa): iluminação IB ≤ " + ta.luzIbMax.valor + " A e até " + ta.luzPontosMax.valor + " pontos de luz; tomadas IB ≤ " + ta.tugIbMax.valor + " A e até " + ta.tugPontosMax.valor + " pontos.");
var ya = ra.circuitos.map(function (Ca) {
var Da = Ca.dim, Ea;
if (Ca.tipo === "luz") Ea = "iluminação separada das tomadas (" + xa.luzTomadaSeparados.split(" — ")[0] + "); IB " + k(Da.ib, 2) + " A ≤ " + ta.luzIbMax.valor + " A";
else if (Ca.tipo === "tug") Ea = /^tug-amb-/.test(Ca.chave) ? "tomadas de cozinha/serviço só delas (" + xa.cozinhaServico.split(" — ")[0] + ")" : "tomadas de uso geral (" + xa.luzTomadaSeparados.split(" — ")[0] + "); IB " + k(Da.ib, 2) + " A ≤ " + ta.tugIbMax.valor + " A, " + Ca.pontos.length + " ponto(s)";
else Ea = va && Da.ib > va.correnteExclusivo.valor + 1e-9 ? "aparelho de " + k(Da.ib, 2) + " A > " + va.correnteExclusivo.valor + " A: circuito independente (" + xa.exclusivo10A.split(" — ")[0] + ")" : (Ca.pontos.some(function (Fa) { return ra.existe[Fa] && ra.existe[Fa].potEstimada; }) ? "aparelho em " + Ca.tensao + " V, potência estimada: circuito só dele" : "ponto dedicado ao aparelho (decisão RA)");
return Ca.id + " — " + Ca.nome + ": " + k(Da.va, 0) + " VA em " + Ca.tensao + " V (" + (Ca.fases || "fase não definida") + "), IB = " + k(Da.ib, 2) + " A, " + Ca.pontos.filter(function (Fa) { return ra.existe[Fa] && ra.existe[Fa].kind !== "interruptor"; }).length + " ponto(s); " + Ea + ".";
});
ya.forEach(function (Ca) { wa.li(Ca); });
var za = ra.fases.carga, Aa = ra.fases.fases, Ba = 0; Aa.forEach(function (Ca) { Ba += za[Ca]; });
wa.p("Equilíbrio entre as fases (" + xa.equilibrio.split(" — ")[0] + "): " + Aa.map(function (Ca) { return "fase " + Ca + " = " + k(za[Ca], 0) + " VA (" + k(Ba > 0 ? za[Ca] / Ba * 100 : 0, 0) + " %)"; }).join("; ") + ".");
wa.p("Circuito de duas fases: o dispositivo de proteção secciona todas as fases (" + xa.multipolar.split(" — ")[0] + "). Cores: " + xa.cores + " — padrão RA: fase vermelho (A, B e C identificadas por anilha), neutro azul-claro, terra verde, retorno preto.");
return wa;
}
function L(ra) {
var sa = c(), ta = ra.demanda, ua = new s("demanda", "6. Demanda"), va = D(ra), wa = [];
ua.p("Demanda provável pela CEMIG ND-5.1, " + sa.CEMIG.demanda.item + ": " + sa.CEMIG.demanda.formula + ". Termos: " + sa.CEMIG.demanda.termos + ".");
ua.calc("Conta passo a passo", va.linhas);
ua.tab("Resumo da demanda", ["Termo", "Grupo", "Aparelhos", "Soma", "Fator", "Demanda (kVA)"], va.tab.concat([["D", "demanda provável", "", "", "", k(va.D, 2)]]), ["", "", "", "r", "r", "r"]);
["a", "b1", "b3", "b4", "b5", "c", "d"].forEach(function (xa) { if (Math.abs(va.v[xa] - ta[xa]) > 0.011) wa.push(xa + ": " + k(va.v[xa], 2) + " × " + k(ta[xa], 2)); });
if (Math.abs(va.D - ta.demanda_kVA) > 0.011) wa.push("D: " + k(va.D, 2) + " × " + k(ta.demanda_kVA, 2));
if (wa.length) ua.alerta("Divergência entre a conta do memorial e o cálculo do motor (" + wa.join("; ") + "): vale o do motor (" + k(ta.demanda_kVA, 2) + " kVA) — conferir antes de assinar.");
ua.p("Resultado do cálculo do projeto: D = " + k(ta.demanda_kVA, 2) + " kVA; carga instalada " + k(ta.cargaInstalada_kW, 2) + " kVA (somada como kW; fator de potência não aplicado). " + (ta.tipo ? "Tipo " + ta.tipo + ": " + ta.motivoTipo + "." : ta.motivoTipo + "."));
if (ta.entrada) ua.p("Faixa " + ta.entrada.faixa + " (" + ta.entrada.tabela + ", pela " + (ta.tipo === "C" ? "demanda provável" : "carga instalada") + "): disjuntor da entrada " + ta.entrada.disjuntor_A + " A, condutor " + l(ta.entrada.condutor_mm2) + " mm².");
g(ta.pendencias).forEach(function (xa) { ua.alerta(xa); });
return ua;
}
function M(ra) {
var sa = c(), ta = new s("dimensionamento", "7. Dimensionamento por circuito"), ua = [], va = [], wa = {};
ta.p("Método (" + sa.COORD.item + " e " + sa.n5410("6.2.5") + "): IB = P/V; método de instalação pela " + sa.T33.item + "; Iz = Iz(" + sa.T36.item + ") × FCT (" + sa.T40.item + ") × FCA (" + sa.T42.item + "); seção = a maior entre a capacidade de condução, a mínima (" + sa.T47.item + ") e a que mantém a queda de tensão (" + sa.QUEDA.item + "); disjuntor com IB ≤ In ≤ Iz; PE pela " + sa.T58.item + ".");
ra.circuitos.forEach(function (za) {
var Aa = za.dim, Ba = y(Aa.metodo.ref, Aa.In, Aa.ft, Aa.fa), Ca = i(za.Lmax) ? za.Lmax : Aa.L, Da = z(Ca, Aa.va / Aa.V, Aa.V, Aa.limiteQueda);
ua.push([za.id, za.nome, k(Aa.va, 0), Aa.V + " V " + (za.fases || "?"), k(Aa.ib, 2), Aa.metodo.ref + " (nº " + Aa.metodo.metodo + ", " + Aa.metodo.apl + ")", k(Aa.ft, 2), String(Aa.nAgrup), k(Aa.fa, 2)]);
va.push([za.id, l(Ba), l(Aa.secMin), l(Da), l(Aa.secao), l(Aa.pe), i(Aa.iz) ? k(Aa.iz, 1) : "-", k(Aa.izc, 1), Aa.In + " A " + za.polos + "P", za.drId || "-", k(Ca, 1) + (Aa.estimado ? "*" : ""), k(Aa.dv, 2) + " (≤ " + k(Aa.limiteQueda, 2) + ")", Aa.ok ? "atende" : "NÃO ATENDE"]);
});
ta.tab("7.1 Corrente de projeto, método e fatores", ["Circ.", "Descrição", "VA", "Tensão / fases", "IB (A)", "Método (Tab. 33)", "FCT", "Circ. no eletroduto", "FCA"], ua, ["", "", "r", "", "r", "", "r", "r", "r"]);
ta.tab("7.2 Seção, proteção e queda de tensão", ["Circ.", "S capacidade", "S mínima", "S queda", "S adotada (mm²)", "PE (mm²)", "Iz tab. (A)", "Iz corrigida (A)", "Disjuntor", "DR", "L (m)", "Queda % (limite)", "Situação"], va, ["", "r", "r", "r", "r", "r", "r", "r", "", "", "r", "r", ""]);
if (ra.circuitos.some(function (za) { return za.dim.estimado; })) ta.p("* comprimento ESTIMADO (ponto sem eletroduto traçado até o quadro)." + (ra.caboEstimado && ra.caboEstimado.pontos ? " Na lista de cabos, os " + ra.caboEstimado.pontos + " ponto(s) sem eletroduto somam " + k(ra.caboEstimado.depois, 1) + " m de percurso estimado (" + ra.caboEstimado.criterio + ")." : ""));
ta.sub("7.3 Memória de cálculo");
var xa = ra.circuitos.slice().sort(function (za, Aa) { return Aa.dim.ib - za.dim.ib; }), ya = [];
if (xa[0]) ya.push([xa[0], "circuito mais carregado"]);
["luz", "tug", "tue"].forEach(function (za) { var Aa = xa.filter(function (Ba) { return Ba.tipo === za; })[0]; if (Aa && !wa[Aa.id] && ya.every(function (Ba) { return Ba[0].id !== Aa.id; })) ya.push([Aa, "circuito de " + (za === "luz" ? "iluminação" : za === "tug" ? "tomadas" : "uso específico") + " mais carregado"]); });
ya.forEach(function (za) { ta.calc(za[0].id + " — " + za[0].nome + " (" + za[1] + ")", A(za[0], ra)); });
ta.calc("Alimentador medidor → quadro e disjuntor geral", B(ra));
ta.sub("7.4 DR, DPS e disjuntor geral");
ta.tab("Dispositivos DR (" + v(ra) + ")", ["DR", "Fases", "Polos", "Circuitos", "Σ IB (A)", "Σ In dos disjuntores (A)", "In do DR (A)"], ra.drs.map(function (za) { return [za.id, za.fases, String(za.polos), za.circuitos.join(", "), k(za.somaIb, 2), k(za.somaIn, 0), za.In == null ? "não cabe" : String(za.In)]; }), ["", "", "r", "", "r", "r", "r"]);
ta.p("DR: " + sa.DR.item + " — casos: " + ["a", "b", "c", "d", "e"].map(function (za) { return za + ") " + sa.DR.casos[za]; }).join("; ") + ". O DR não protege contra sobrecarga: a corrente nominal dele cobre a soma dos disjuntores a jusante, limitada à do geral (" + sa.n5410("6.3.6.2.2 a)") + "; critério RA conservador). Grupos de até " + ra.criterios.drCircuitosMax.valor + " circuitos.");
ta.p("DPS: " + (ra.dps.exigido ? ra.dps.regra + "." : "não adotado (" + ra.criterios.dpsAQ2.fonte + ")."));
ta.p("Disjuntor geral: " + (ra.geral.In ? ra.geral.In + " A, " + ra.geral.polos + (ra.geral.polos === 1 ? " polo" : " polos") : "não verificado") + " (Ig = " + k(ra.geral.ib, 2) + " A). Alimentador: " + (ra.alimentador.secao ? l(ra.alimentador.secao) + " mm² + PE " + l(ra.alimentador.pe) + " mm², " + k(ra.alimentador.comprimento, 1) + " m" + (ra.alimentador.provisorio ? " (PROVISÓRIO)" : "") + ", queda " + k(ra.alimentador.dv, 2) + " %" : "não verificado") + ".");
return ta;
}
function N(ra) {
var sa = c(), ta = new s("eletrodutos", "8. Eletrodutos"), ua = {}, va = [], wa = {}, xa = ra.grafo && ra.grafo.trechos ? ra.grafo.trechos : {};
ta.p("DN pelo número de condutores da mesma seção (" + sa.OCUPACAO.fonte + "); com seções diferentes no mesmo eletroduto, todos contados como a maior (" + sa.OCUPACAO.regra + "). A ficha não traz o diâmetro interno: a taxa de ocupação da " + sa.n5410("6.2.11.1.6 a)") + " fica com o fabricante. Caixas e trechos: " + sa.ELETRODUTO.texto + ".");
ta.p("Cada ramal do quadro leva no máximo " + ra.criterios.circuitosPorEletroduto.valor + " circuito(s) (" + ra.criterios.circuitosPorEletroduto.fonte + "); o aparelho de mais de " + ra.criterios.pesadoIb.valor + " A vai em eletroduto só dele.");
Object.keys(ra.eletrodutos).forEach(function (za) {
var Aa = ra.eletrodutos[za], Ba = [Aa.circuitos.join(","), Aa.condutores, Aa.secaoMaior, Aa.dnMinimo, Aa.dn, Aa.lotado ? 1 : 0].join("|"), Ca = ua[Ba];
if (!Ca) { Ca = ua[Ba] = { e: Aa, n: 0, m: 0, ids: [] }; va.push(Ba); }
Ca.n++; Ca.ids.push(za); Ca.m += xa[za] ? xa[za].comprimento : 0;
var Da = Aa.dn == null ? "?" : String(Aa.dn); wa[Da] = (wa[Da] || 0) + (xa[za] ? xa[za].comprimento : 0);
});
ta.tab("Eletrodutos agrupados (trechos iguais juntos)", ["Circuitos", "Trechos", "Metros", "Condutores", "Seção maior (mm²)", "DN mínimo (ficha)", "DN no modelo", "Situação"],
va.map(function (za) { var Aa = ua[za], Ba = Aa.e; return [Ba.circuitos.join(", "), String(Aa.n), k(Aa.m, 2), String(Ba.condutores), l(Ba.secaoMaior), Ba.dnMinimo == null ? "não cabe em DN 32" : String(Ba.dnMinimo), Ba.dn == null ? "-" : String(Ba.dn), Ba.lotado ? "LOTADO" : "atende"]; }), ["", "r", "r", "r", "r", "r", "r", ""]);
ta.p("Metros de eletroduto por DN (do modelo): " + Object.keys(wa).sort(function (za, Aa) { return za - Aa; }).map(function (za) { return "DN " + za + " = " + k(wa[za], 2) + " m"; }).join("; ") + ". Total de trechos: " + Object.keys(ra.eletrodutos).length + ".");
var ya = Object.keys(ra.cabo1kv || {}).filter(function (za) { return xa[za]; });
if (ya.length) ta.p("Cabo 0,6/1 kV (" + sa.n5410("6.2.11.6.1") + "): " + ya.length + " trecho(s), " + k(ya.reduce(function (za, Aa) { return za + (xa[Aa] ? xa[Aa].comprimento : 0); }, 0), 2) + " m de eletroduto marcados com esse cabo. Nos demais trechos, condutor isolado 450/750 V.");
return ta;
}
function O(ra) {
var sa = c(), ta = ra.quadro, ua = ra.modulos, va = ra.circuitos.length, wa = new s("quadro", "9. Quadro de distribuição"), xa = ra.circuitos.reduce(function (ya, za) { return ya + za.polos; }, 0);
wa.p((ta && ta.regra ? "Posição: " + ta.regra + "." : "Posição: a do modelo" + (ta && ta.ambNome ? " (" + ta.ambNome + ")" : "") + ".") + " Local de fácil acesso, identificado (" + sa.n5410("6.5.4.8 e 6.5.4.9") + ").");
wa.tab("Espaços (módulos DIN)", ["Item", "Quantidade", "Módulos"], [
["Disjuntores dos circuitos (Σ polos)", String(va) + " circuito(s)", String(xa)], ["Dispositivos DR (2 módulos cada)", String(ra.drs.length), String(ra.drs.length * 2)],
["DPS", ra.dps.exigido ? String(ra.dps.quantidade) : "0", String(ra.dps.exigido ? ra.dps.quantidade : 0)], ["Disjuntor geral", ra.geral.polos + " polo(s)", String(ra.geral.polos)],
["Reserva (" + sa.T59.item + ")", String(ra.reserva), String(ra.reserva)], ["TOTAL", "", String(ua)]], ["", "r", "r"]);
wa.p(ra.quadroModelo ? "Quadro escolhido: " + ra.quadroModelo.espacos + " espaços, " + (ra.quadroModelo.material === "pvc" ? "PVC" : "aço") + ", " + ra.quadroModelo.instalacao + (ra.quadroModelo.corrente ? ", barramento " + ra.quadroModelo.corrente : "") + " (SINAPI " + ra.quadroModelo.codigo + ")." :
ta && ta.existente && isFinite(ta.espacos) && ta.espacos >= ua ? "Quadro: quadro do modelo com " + ta.espacos + " espaços (comporta " + ua + " módulos com reserva de " + ra.reserva + ")." :
"Quadro: nenhum da SINAPI comporta " + ua + " espaços — dividir em dois quadros.");
return wa;
}
function P(ra, sa) {
var ta = ra.criterios, ua = ra.demanda.entrada, va = new s("aterramento", "10. Aterramento e equipotencialização");
va.p("Esquema de aterramento considerado no cálculo: " + (sa.esquemaAterramento ? h(sa.esquemaAterramento) + " (informado pelo usuário)" : "TN-S a partir do quadro (adotado, critério RA — base do dimensionamento do DPS e do PE)") + ". Tensão fase-neutro de referência " + ta.tensaoFN.valor + " V.");
va.p(ua ? "Entrada (" + ua.tabela + ", faixa " + ua.faixa + "): aterramento em cobre nu " + l(ua.aterramento_mm2) + " mm², " + ua.hastes + " haste(s), condutor de proteção " + l(ua.pe_mm2) + " mm². Valores mínimos da CEMIG." : "Entrada: padrão não verificado.");
va.p("Condutor de proteção (PE) de cada circuito: seção pela " + c().T58.item + " (seção 7). Todo circuito leva PE e as tomadas e luminárias são ligadas a ele.");
va.p("Esquema TN-S: neutro e condutor de proteção separados a partir do quadro de distribuição; o neutro é ligado à terra só no padrão de entrada e não volta a ser ligado ao PE dentro da instalação (critério RA, confirmar com a concessionária).");
va.p("Equipotencialização principal (NBR 5410, 6.4.2.1): barramento de equipotencialização principal (BEP) junto ao padrão de entrada, ao qual se ligam o condutor de aterramento, o PE do alimentador, as tubulações metálicas de água e de gás que entram na edificação e as armaduras do concreto acessíveis. Condutor da ligação equipotencial principal com seção não inferior à metade da do maior condutor de proteção (6.4.4.1.1, por fonte secundária).");
va.p("Equipotencialização suplementar nos banheiros (critério RA): os elementos condutivos acessíveis do banheiro — tubulação metálica, ralo e esquadria metálica do box, banheira ou hidromassagem metálica — ligados ao PE do circuito do banheiro por condutor de cobre de 2,5 mm², em caixa de equipotencialização local.");
return va;
}
function Q(ra) {
var sa = c(), ta = new s("nr10", "11. NR-10 — itens de segurança do memorial (10.4.9 a–f)"), ua = ra.drs.length, va = ra.quadro;
var wa = {
a: "Proteção contra choques: PE em todos os circuitos (" + sa.T58.item + "); DR de " + v(ra) + " em " + ra.circuitos.filter(function (xa) { return xa.dr && xa.dr.length; }).length + " circuito(s), agrupados em " + ua + " dispositivo(s) (" + sa.DR.item + "); " + (ra.dps && ra.dps.exigido ? "DPS no quadro" : "sem DPS (não adotado)") + "; quadro com tampa e advertência. Queimaduras: seção e disjuntor coordenados (" + sa.COORD.item + ").",
b: "Identificação: circuitos " + ra.circuitos.map(function (xa) { return xa.id; }).join(", ") + " identificados no quadro e nos pontos (ver quadro de cargas ELE-01); luz, tomadas e aparelhos em circuitos distintos e separados (NR-10 10.4.3.1; " + sa.DIVISAO.luzTomadaSeparados.split(" — ")[0] + ").",
c: "Restrições de acesso: quadro de distribuição" + (va && va.ambNome ? " em " + va.ambNome : "") + ", centro a " + k(va && va.hm, 2) + " m do piso, de fácil acesso; restrição a pessoas qualificadas e sinalização de impedimento de reenergização: a definir pelo RT.",
d: "Influências externas: temperatura ambiente de referência " + ra.criterios.tempAmbiente.valor + " °C; banheiros, cozinha, área de serviço e externa tratados como locais molhados (DR); classificação das influências (água, corpos sólidos, corrosão) do local: a definir pelo RT.",
e: "Princípio funcional: disjuntor termomagnético (sobrecarga e curto-circuito), DR de " + v(ra) + " (corrente diferencial-residual), DPS classe " + ra.dps.classe + " (sobretensão transitória) e disjuntor geral seccionando a instalação.",
f: "Compatibilidade: IB ≤ In ≤ Iz em todos os circuitos (" + (ra.circuitos.every(function (xa) { return xa.dim.ok; }) ? "atendido" : "NÃO atendido em " + ra.circuitos.filter(function (xa) { return !xa.dim.ok; }).map(function (xa) { return xa.id; }).join(", ")) + "); DR com In ≥ soma dos disjuntores a jusante, limitada ao geral; DPS com Uc " + ra.dps.uc_V + " V e " + (ra.dps.classe === "I" ? "Iimp ≥ " + k(ra.dps.iimp_kA, 1) + " kA." : "In " + ra.dps.in_kA + " kA.")
};
r.forEach(function (xa) { ta.li("NR-10 " + xa[2] + " — " + xa[1] + ": " + wa[xa[0]]); });
ta.p("Demais itens aplicáveis ao projeto (NR-10 2026, vigência 01/06/2027): 10.4.1 dispositivos de desligamento com impedimento de reenergização e sinalização; 10.4.2 seccionamento de ação simultânea; 10.4.4 esquema de aterramento definido; 10.4.8 projeto sob responsabilidade de profissional legalmente habilitado; 10.4.13 projeto atualizado como executado.");
return ta;
}
function R(ra, sa, ta) {
var ua = new s("materiais", "12. Lista de materiais (resumo)"), va = e();
if (!ta || !ta.length) { ua.p("Lista de materiais: veja a planilha (.xlsx) deste projeto."); return ua; }
ua.tab("Materiais por item", ["Item", "Un.", "Quantidade", "Código SINAPI", "Situação"], ta.map(function (wa) { return [wa.item, wa.unidade, wa.quantidade === null ? "a definir" : k(wa.quantidade, 2), wa.codigo || (wa.incluso ? "-" : "pendente"), wa.incluso ? "já incluso" : wa.situacao]; }), ["", "", "r", "", ""]);
ua.p("Quantidades do cálculo (cabo por seção e cor, disjuntores, DR, DPS) e do modelo 3D (eletrodutos, caixas, dispositivos). Detalhe, origem e fonte do preço: planilha .xlsx, aba \"Lista de materiais\". Item \"já incluso\": a compra é necessária e o preço já está na composição da peça ou na hora do eletricista. Nada é cobrado duas vezes: o cabo é do projeto de circuitos; o eletroduto, a caixa e o quadro, do modelo.");
void va; return ua;
}
function S(ra) {
var sa = new s("pendencias", "13. Pendências e itens sem fonte");
if (!ra.length) { sa.p("Nenhuma pendência registrada."); return sa; }
sa.p("Vermelho = sem fonte lida ou a decidir pelo RT; amarelo = aviso ou critério RA a validar. O memorial não diz \"atende\" enquanto houver item vermelho.");
ra.forEach(function (ta) { sa.blocos.push({ t: ta.nivel === "vermelho" ? "alerta" : "li", x: (ta.nivel === "vermelho" ? "[VERMELHO] " : "[AMARELO] ") + ta.texto }); });
return sa;
}
function T(ra, sa) {
var ta = ra.filter(function (wa) { return wa.nivel === "vermelho"; }).length, ua = ra.length - ta, va = sa || "13";
return { vermelhos: ta, amarelos: ua, ok: ta === 0, texto: ta ? "EMITIDO COM " + ta + " ITEM(NS) EM VERMELHO — não atende para assinatura até o RT resolver as pendências da seção " + va : "Sem item em vermelho; conferir os " + ua + " aviso(s) da seção " + va };
}
function U(ra, sa, ta, ua) {
var va = new s("termo", "14. Termo do responsável técnico"), wa = T(ta, ua), xa = h(sa.responsavel), ya = h(sa.registro), za = sa.empresa, Aa = za && typeof za === "object" ? h(za.nome) : h(za);
va.p("O responsável técnico declara que o cálculo acima segue os métodos e as fontes indicados, com os valores da NBR 5410:2004, versão corrigida de 2008 (seção 2). Situação nesta emissão: " + wa.texto + ".");
va.blocos.push({ t: "assin", rt: xa || "[NOME DO RESPONSÁVEL TÉCNICO]", titulo: h(sa.tituloProfissional) || "[TÍTULO]", reg: ya || "[Nº DO REGISTRO NO CREA/CAU]", empresa: Aa || "RA Engenharia", contratante: h(sa.contratante || sa.proprietario) || "[NOME DO CONTRATANTE]", local: h(sa.local) || "[LOCAL]", data: h(sa.data) || n() });
return va;
}
function V(ra) { return ra == null ? "não conferido" : (ra ? "atende" : "NÃO atende"); }
function W(ra) { var sa = { ok: 0, nao: 0, nc: 0 }; ra.forEach(function (ta) { if (ta === true) sa.ok++; else if (ta === false) sa.nao++; else sa.nc++; }); return sa; }
function X(ra, sa) {
sa = sa || {}; var ta = c(), ua = [], va = {}, wa = k(ta.COORD.i2.valor, 2);
function xa(Da, Ea, Fa) { Ea = h(Ea).trim(); if (!Ea || va[Da + Ea]) return; va[Da + Ea] = 1; ua.push({ nivel: Da, texto: Ea, secao: Fa || "" }); }
if (!ra || !ra.ok) return ua;
g(ra.quadros).forEach(function (Da) {
if (!Da.demanda) xa("vermelho", "Demanda do " + Da.nome + ": o arquivo não trouxe o relatório \"Cálculo da demanda - " + Da.nome + "\" do QiBuilder — demanda PENDENTE (não se usa a conta da CEMIG para residência num projeto importado)" + (Da.alimentador ? "; o alimentador do " + Da.nome + " não foi conferido pela demanda" : "") + ".", "4");
Da.circuitos.forEach(function (Ea) {
Ea.problemas.forEach(function (Fa) { xa(Fa.nivel === "aviso" ? "amarelo" : "vermelho", Da.nome + " circ. " + Ea.numero + ": " + Fa.texto, Ea.alimentador ? "7" : "6"); });
if (Ea.reserva) return;
if (Ea.conf.i2 == null && Ea.conf.inIz != null) xa("vermelho", Da.nome + " circ. " + Ea.numero + ": I2 ≤ " + wa + "·Iz não conferido — o dispositivo de proteção não é disjuntor (\"" + (Ea.dim.dispositivo || "tipo não lido") + "\") e o arquivo não traz o I2 dele.", "6");
if (Ea.conf.dv === false) xa("vermelho", Da.nome + " circ. " + Ea.numero + ": queda de tensão parcial de " + k(Ea.dim.dvParcial, 2) + " % acima de " + k(ta.QUEDA.terminal_pct, 0) + " % no circuito terminal (" + ta.n5410(ta.QUEDA.item) + ").", "6");
});
if (Da.alimentador && !Da.alimentador.noQuadroDeMontante) Da.alimentador.problemas.forEach(function (Ea) { if (!Da.demanda && /^Demanda do /.test(Ea.texto)) return; xa(Ea.nivel === "aviso" ? "amarelo" : "vermelho", "Alimentador do " + Da.nome + ": " + Ea.texto, "7"); });
});
var ya = ra.curto;
if (!ya || ya.icc0kA == null) xa("vermelho", "Icc presumida no ponto de entrega não informada: capacidade de interrupção dos disjuntores não conferida (não se adota valor padrão) — informe o valor da concessionária na importação.", "8");
else {
if (ya.Zs == null) xa("vermelho", "Icc não calculada: tensão de linha não lida do arquivo — capacidade de interrupção não conferida.", "8");
g(ya.dispositivos).forEach(function (Da) { if (Da.ok === false) xa("vermelho", "Capacidade de interrupção: " + Da.o + " em " + Da.onde + " — Icn " + k(Da.capKA, 1) + " kA < Icc máx " + k(Da.iccKA, 2) + " kA (" + ta.n5410("5.3.5.5.1") + "); só vale com proteção de retaguarda coordenada pelo fabricante, que o arquivo não traz.", "8"); });
var za = g(ya.dispositivos).filter(function (Da) { return Da.ok == null; }).map(function (Da) { return Da.onde + " " + Da.o; });
if (za.length) xa("vermelho", "Capacidade de interrupção não conferida em " + za.length + " dispositivo(s) (Icn ou Icc do ponto não lida): " + za.join("; ") + ".", "8");
}
if (ya) g(ya.seletividade).forEach(function (Da) {
if (Da.ok === false) xa("vermelho", "Seletividade no " + Da.quadro + ": o disjuntor de montante (" + Da.montante + ", " + Da.inMontante + " A) não é maior que o " + Da.maiorJusante.nome + " (" + Da.maiorJusante.In + " A) — a condição amperimétrica básica falha.", "8");
else if (Da.ok == null) xa("amarelo", "Seletividade no " + Da.quadro + ": sem disjuntor de montante lido no arquivo — não conferida.", "8");
});
xa("amarelo", "Seletividade completa (curvas tempo × corrente do fabricante) e suportabilidade térmica do condutor ao curto (" + ta.n5410("5.3.5.5.2") + "): não conferidas.", "8");
xa("amarelo", (ya && ya.pendenciaIccMin) || "Icc mínima fase-terra no fim de cada circuito terminal: não calculada — a atuação da proteção por curto mínimo não foi conferida.", "8");
var Aa = ra.ocupacao || {};
if (!Aa.conferido) xa("vermelho", "Ocupação dos eletrodutos não conferida: o roteamento da fiação ou a ficha do fabricante não carregou.", "9");
g(Aa.ruim).forEach(function (Da) { xa("vermelho", "Eletroduto abaixo do DN mínimo do fabricante: " + Da + ".", "9"); });
if (Aa.fora) xa("amarelo", Aa.fora + " eletroduto(s) de PVC fora da ficha do fabricante (muitos condutores ou seção acima da ficha): ocupação não conferida.", "9");
if (Aa.semFio) xa("amarelo", Aa.semFio + " eletroduto(s) de PVC sem fiação roteada pelo arquivo: ocupação não conferida.", "9");
var Ba = ra.cabos || {};
if (Ba.pontosSem) xa("amarelo", Ba.pontosSem + " ponto(s) sem eletroduto até o quadro: cabo ESTIMADO de " + k(Ba.estimado, 1) + " m (" + Ba.criterio + "). Trace os eletrodutos no QiBuilder para o cabo sair medido.", "10");
g(Ba.alimSemComprimento).forEach(function (Da) { xa("amarelo", "Alimentador do " + Da + ": o arquivo não traz o comprimento — cabo e impedância do trecho fora da conta.", "10"); });
xa("vermelho", "DR e DPS: o arquivo de fiação do QiBuilder não traz os dispositivos de cada quadro nem os circuitos protegidos por DR — conferir contra a " + ta.n5410(ta.DR.item) + " e a " + ta.n5410(ta.DPS.item) + " antes de assinar.", "11");
xa("amarelo", "Aterramento (eletrodo, condutor de aterramento e equipotencialização principal): não vem no arquivo de fiação do QiBuilder — detalhar no projeto do padrão de entrada conforme a concessionária.", "11");
xa("amarelo", "Fator de agrupamento: é o que o QiBuilder calculou e gravou em cada circuito (o OrçaPRO não recontou os circuitos de cada eletroduto/eletrocalha).", "6");
xa("amarelo", "Temperatura ambiente na referência da " + ta.T40.item + " (" + ta.T40.referencia_C + " °C): o arquivo não traz outra — conferir no local.", "6");
xa("amarelo", "Queda de tensão TOTAL (do ponto de entrega ao ponto mais distante): o arquivo traz a parcial de cada circuito e alimentador; a soma pela cascata não foi refeita.", "7");
g(ra.pendenciasModelo).forEach(function (Da) { xa("amarelo", "Orçamento dos eletrodutos de aço: " + Da, "13"); });
g(ra.avisos).forEach(function (Da) { xa("amarelo", "Leitura do arquivo: " + Da, "3"); });
if (!h(sa.responsavel)) xa("vermelho", "Responsável técnico não informado: nome, título e registro no conselho (placeholders no memorial).", "1");
else if (!h(sa.registro)) xa("vermelho", "Registro do responsável técnico (CREA/CAU) não informado.", "1");
if (!h(sa.obra)) xa("vermelho", "Nome da obra não informado.", "1");
var Ca = { vermelho: 0, amarelo: 1 };
return ua.map(function (Da, Ea) { Da.i = Ea; return Da; }).sort(function (Da, Ea) { return Ca[Da.nivel] - Ca[Ea.nivel] || Da.i - Ea.i; }).map(function (Da) { delete Da.i; return Da; });
}
function Y(ra) { return g(ra.quadros).map(function (sa) { return sa.nome; }).join(" → "); }
function Z(ra, sa) {
var ta = new s("identificacao", "1. Identificação"), ua = sa.empresa, va = ua && typeof ua === "object" ? h(ua.nome) : h(ua), wa = h(sa.responsavel), xa = h(sa.registro);
ta.tab("Dados do projeto", ["Campo", "Informação"], [
["Obra", h(sa.obra) || "[OBRA]"], ["Local", h(sa.local) || "[ENDEREÇO DA OBRA]"], ["Proprietário / contratante", h(sa.proprietario || sa.contratante) || "[PROPRIETÁRIO]"],
["Responsável técnico", wa ? wa + (h(sa.tituloProfissional) ? " — " + h(sa.tituloProfissional) : "") : "[NOME DO RESPONSÁVEL TÉCNICO]"],
["Registro", xa || "[Nº DO REGISTRO NO CREA/CAU]"], ["Empresa", va || "RA Engenharia"],
["Documento", (h(sa.numero) || "[Nº DO DOCUMENTO]") + " " + (h(sa.revisao) || "R00")], ["Data", h(sa.data) || n()],
["Projeto de origem", "QiBuilder (AltoQi)" + (h(sa.arquivo || ra.arquivo) ? " — arquivo " + h(sa.arquivo || ra.arquivo) : "")]]);
var ya = ra.resumo || {}, za = ra.circuitos.filter(function (Aa) { return !Aa.alimentador; }).length;
ta.p("Objeto: memorial descritivo e de cálculo da instalação elétrica de baixa tensão (" + (ra.tensoes || "tensão não lida") + "), com " + ra.quadros.length + " quadro(s) em cascata (" + Y(ra) + ") e " + za + " circuito(s) terminal(is)" + (ya.pontos ? ", " + ((ya.pontos.luz || 0) + (ya.pontos.tomada || 0)) + " pontos de utilização" : "") + ". Projeto lançado no QiBuilder e importado no OrçaPRO, que refez as somas e conferiu o que está marcado em cada seção.");
return ta;
}
function _(ra) {
var sa = c(), ta = d(), ua = new s("normas", "2. Normas e referências"), va = ta && ta.NIVEIS ? ta.NIVEIS : {}, wa = sa.NORMA;
ua.alerta(wa.ressalva);
ua.tab("Referências, situação e nível da fonte", ["Referência", "Uso neste projeto", "Situação da fonte", "Nível"], [
["ABNT NBR 5410:2004 — Instalações elétricas de baixa tensão", "coordenação condutor × proteção, capacidade de condução, seção mínima, queda de tensão, curto-circuito, ocupação de eletroduto (itens citados um a um)",
wa.edicaoLida + ". Valor usado com o item", "N"],
["Projeto do QiBuilder (arquivo .qibzip)", "pontos, potências, circuitos, fases, seções, disjuntores, método de instalação, FCA, quedas de tensão parciais, comprimento dos alimentadores e relatórios de demanda", "dado do projeto, lido do arquivo; o dimensionamento é o do QiBuilder e o OrçaPRO confere", "A"],
["NR-10 — Segurança em instalações e serviços em eletricidade (texto de 2026, Portaria MTE 737/2026)", "itens do memorial (10.4.9 a–f)", "fonte primária lida; vigência do texto atual: 01/06/2027", "A"],
["Fabricantes: " + [sa.FONTES.SIL, sa.FONTES.PLASTUBOS, sa.FONTES.LAPP].join("; "), "diâmetro do cabo, DN mínimo do eletroduto pelo número de condutores, resistência do condutor no curto-circuito", "catálogos públicos lidos na imagem", "A"],
["Critério RA", "comprimento estimado do cabo dos pontos sem eletroduto até o quadro", "decisão de projeto, a validar com o RT", "C"]]);
ua.p("Níveis: N = " + (va.N || "norma lida") + " · A = " + (va.A || "fonte primária lida") + " · C = " + (va.C || "critério RA") + " · X = " + (va.X || "sem fonte lida — conferir") + ".");
ua.p("Critérios de conferência: corrente de projeto IB = S / V (monofásico e bifásico) e IB = S / (√3 · V) (trifásico), S em VA; " + sa.n5410(sa.COORD.item) + ": " + sa.COORD.texto + "; Iz = Iz(" + sa.T36.item + " para os métodos A1 a D, " + sa.T38.item + " para E, F e G; cobre, PVC 70 °C, " + sa.T40.referencia_C + " °C) × FCA lido do QiBuilder × condutores em paralelo; seção mínima " + l(sa.T47.iluminacao) + " mm² iluminação e " + l(sa.T47.forca) + " mm² força (" + sa.n5410(sa.T47.item) + "); queda de tensão no circuito terminal ≤ " + k(sa.QUEDA.terminal_pct, 0) + " % (" + sa.n5410(sa.QUEDA.item) + ").");
return ua;
}
function $(ra) {
var sa = new s("origem", "3. Origem dos dados e resumo da instalação"), ta = ra.resumo || {}, ua = ta.pontos || {};
sa.p("Projeto lançado no QiBuilder (AltoQi) e importado no OrçaPRO" + (ra.arquivo ? " a partir do arquivo " + ra.arquivo : "") + ". Pontos, potências, circuitos, fases, seções, disjuntores, métodos de instalação, fatores de agrupamento e quedas de tensão são os do projeto original; a demanda é a dos relatórios \"Cálculo da demanda\" do QiBuilder. O OrçaPRO refez as somas e conferiu o que cada seção diz; o que não conferiu está escrito como \"não conferido\" e na seção 14.");
sa.tab("Quadros em cascata", ["Quadro", "Alimentado por", "Alimenta", "Circuitos", "Potência instalada (VA)", "Demanda (kVA)"], ra.quadros.map(function (va) {
return [va.nome, va.alimentadoPor || "ponto de entrega", va.alimenta.join(", ") || "-", String(va.circuitos.length), k(va.total.va, 0), va.demanda ? k(va.demanda.totalKVA, 2) + " (QiBuilder)" : "PENDENTE"];
}), ["", "", "", "r", "r", "r"]);
sa.p("Cadeia: " + (ra.cadeia || Y(ra)) + ". Pontos: " + (ua.luz || 0) + " de iluminação, " + (ua.tomada || 0) + " de tomada/força, " + (ua.comando || 0) + " comandos. Eletrodutos: " + k(ta.eletrodutos_m, 1) + " m; eletrocalhas: " + k(ta.eletrocalhas_m, 1) + " m (medidos no traçado do projeto).");
return sa;
}
function aa(ra) {
var sa = new s("demanda", "4. Fornecimento e demanda");
sa.p("Tensões de fornecimento lidas do arquivo: " + (ra.tensoes || "não lidas") + ".");
sa.p("Demanda: a dos relatórios \"Cálculo da demanda\" que o QiBuilder gera e que vêm no próprio arquivo, quadro a quadro. Quadro sem relatório fica com a demanda PENDENTE: o OrçaPRO não aplica a conta da CEMIG para residência a um projeto importado, nem inventa fator de demanda.");
ra.quadros.forEach(function (ta) {
if (!ta.demanda) { sa.alerta(ta.nome + ": demanda PENDENTE — o arquivo não trouxe o relatório \"Cálculo da demanda - " + ta.nome + "\"." + (ta.alimentador ? " O alimentador do " + ta.nome + " não foi conferido pela demanda." : "")); return; }
var ua = ta.demanda;
if (ua.linhas.length) sa.tab(ta.nome + " — fonte: " + ua.fonte, ["Tipo de carga", "Instalada (kVA)", "FD (%)", "Demanda (kVA)"], ua.linhas.map(function (va) { return [h(va.tipo), k(va.instaladaKVA, 2), k(va.fdPct, 2), k(va.demandaKVA, 2)]; }).concat([["TOTAL", "", "", k(ua.totalKVA, 2)]]), ["", "r", "r", "r"]);
else sa.p(ta.nome + ": demanda " + k(ua.totalKVA, 2) + " kVA — fonte: " + ua.fonte + " (só o total foi lido).");
});
sa.p("Padrão de entrada (caixa de medição, poste, ramal): não vem no arquivo de fiação do QiBuilder — detalhar no projeto do padrão de entrada conforme a concessionária.");
return sa;
}
function ba(ra) {
var sa = new s("cargas", "5. Quadros de cargas");
sa.p("Potências por circuito e por fase somadas pelo OrçaPRO a partir dos pontos do projeto (o quadro alimentado em cascata entra como uma linha, com a carga instalada dele inteira). Fases R, S e T em W.");
ra.quadros.forEach(function (ta) {
var ua = ta.alimentador;
var va = ta.circuitos.map(function (wa) {
return [String(wa.numero), wa.nome + (wa.reserva ? " (reserva)" : ""), wa.esquema, String(wa.tensaoV), k(wa.va, 0), k(wa.w, 0), wa.fases || "-", wa.R ? k(wa.R, 0) : "", wa.S ? k(wa.S, 0) : "", wa.T ? k(wa.T, 0) : "",
wa.dim.ib == null ? "-" : k(wa.dim.ib, 1), l(wa.dim.secao), wa.dim.In == null ? "-" : String(wa.dim.In), wa.dim.curva || "-", wa.dim.icnKA == null ? "-" : k(wa.dim.icnKA, 1), wa.dim.dvParcial == null ? "-" : k(wa.dim.dvParcial, 2),
wa.problemas.length ? wa.problemas.map(function (xa) { return xa.texto; }).join(" ") : "sem observação"];
});
va.push(["TOTAL", "", "", "", k(ta.total.va, 0), k(ta.total.w, 0), "", k(ta.total.R, 0), k(ta.total.S, 0), k(ta.total.T, 0), "", "", "", "", "", "", "desequilíbrio entre fases " + k(ta.desequilibrioPct, 1) + " %"]);
sa.tab("Quadro " + ta.nome + (ta.alimentadoPor ? " — alimentado pelo " + ta.alimentadoPor : " — raiz da cascata") + (ua ? " · alimentador " + l(ua.secao) + " mm², disjuntor " + (ua.disjuntor.nome || (ua.disjuntor.In + " A")) : "") + (ta.demanda ? " · demanda " + k(ta.demanda.totalKVA, 2) + " kVA (QiBuilder)" : " · demanda PENDENTE"),
["Circ.", "Descrição", "Esquema", "Tensão (V)", "Pot. (VA)", "Pot. (W)", "Fases", "R (W)", "S (W)", "T (W)", "IB (A)", "Seção (mm²)", "Disj. (A)", "Curva", "Icn (kA)", "ΔV parc. (%)", "Observação do OrçaPRO"],
va, ["", "", "", "r", "r", "r", "", "r", "r", "r", "r", "r", "r", "", "r", "r", ""]);
});
return sa;
}
function ca(ra) {
var sa = c(), ta = new s("dimensionamento", "6. Dimensionamento circuito a circuito"), ua = k(sa.COORD.i2.valor, 2), va = { ok: 0, nao: 0, nc: 0 }, wa = 0, xa = 0;
ta.p(sa.n5410(sa.COORD.item) + ": " + sa.COORD.texto + ". Iz = Iz,tabela × FCA × condutores em paralelo. Premissa para b): disjuntor NBR NM 60898 (I2 = " + ua + "·In — " + sa.COORD.i2.fonte + "); com ela, b) equivale a In ≤ Iz. Dispositivo que não é disjuntor: b) fica \"não conferido\". " +
"Circuitos de reserva não entram (sem carga definida). O limite de queda de tensão é do circuito terminal; no alimentador o valor só é mostrado.");
ra.quadros.forEach(function (ya) {
var za = [];
ya.circuitos.forEach(function (Aa) {
xa++; if (Aa.dim.fcaLido != null) wa++;
if (Aa.reserva) return;
var Ba = Aa.conf, Ca = Aa.dim.cap, Da = W([Ba.ibIn, Ba.inIz].concat(Aa.alimentador ? [] : [Ba.dv]));
va.ok += Da.ok; va.nao += Da.nao; va.nc += Da.nc;
za.push([String(Aa.numero), Aa.nome, Aa.dim.ib == null ? "-" : k(Aa.dim.ib, 1), Aa.dim.In == null ? "-" : String(Aa.dim.In), l(Aa.dim.secao), Ca ? Ca.ref : (Aa.dim.metodo || "-"), Ca ? String(Ca.n) : "-", Ca ? k(Ca.izTabela, 1) + " (" + Ca.tabela + ")" : "-",
Aa.dim.fcaLido == null ? "não lido" : k(Aa.dim.fcaLido, 2), Ca ? k(Ca.iz, 1) : "-", V(Ba.ibIn), V(Ba.inIz), V(Ba.i2), Aa.dim.dvParcial == null ? "-" : k(Aa.dim.dvParcial, 2) + (Aa.alimentador ? " (alimentador: sem limite aplicado)" : " " + V(Ba.dv))]);
});
ta.tab(ya.nome, ["Circ.", "Descrição", "IB (A)", "In (A)", "Seção (mm²)", "Mét.", "Carreg.", "Iz,tab (A)", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + ua + "·Iz", "ΔV parc. (%)"], za, ["", "", "r", "r", "r", "", "r", "r", "r", "r", "", "", "", "r"]);
});
ra.quadros.forEach(function (ya) { if (ya.alimentador && !ya.alimentador.noQuadroDeMontante) { xa++; if (ya.alimentador.fcaLido != null) wa++; } });
ta.p("Resumo: " + va.ok + " verificação(ões) atendida(s), " + va.nao + " não atendida(s), " + va.nc + " não conferida(s) (sem método/tabela ou sem dado no arquivo). FCA lido do QiBuilder em " + wa + " de " + xa + " circuito(s) (terminais e alimentadores).");
return ta;
}
function da(ra) {
var sa = c(), ta = new s("alimentadores", "7. Alimentadores dos quadros em cascata"), ua = k(sa.COORD.i2.valor, 2);
ta.p("Cada quadro tem o seu alimentador, conferido pela DEMANDA do quadro alimentado (a do relatório do QiBuilder), não pela carga instalada: IB = demanda / (√3 · V). Sem relatório de demanda o alimentador fica não conferido. O disjuntor do alimentador está no quadro de montante (o da raiz, no ponto de entrega).");
var va = ra.quadros.filter(function (wa) { return wa.alimentador; }).map(function (wa) {
var xa = wa.alimentador, ya = xa.cap;
return [wa.nome, xa.de, xa.esquema, l(xa.secao) + (xa.paralelos > 1 ? " × " + xa.paralelos : ""), xa.comprimento == null ? "não lido" : k(xa.comprimento, 2), (xa.disjuntor.nome || "-"), wa.demanda ? k(wa.demanda.totalKVA, 2) : "PENDENTE",
xa.ib == null ? "-" : k(xa.ib, 1), ya ? ya.ref + ", " + ya.n + " carreg." : "-", xa.fcaLido == null ? "não lido" : k(xa.fcaLido, 2), ya ? k(ya.iz, 1) : "-", V(xa.conf.ibIn), V(xa.conf.inIz), V(xa.conf.i2), xa.dvParcial == null ? "-" : k(xa.dvParcial, 2)];
});
if (va.length) ta.tab("Alimentadores", ["Quadro alimentado", "Sai de", "Esquema", "Seção (mm²)", "Comprimento (m)", "Disjuntor", "Demanda (kVA)", "IB (A)", "Método", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + ua + "·Iz", "ΔV parc. (%)"], va, ["", "", "", "r", "r", "", "r", "r", "", "r", "r", "", "", "", "r"]);
else ta.p("Nenhum alimentador lido no arquivo (quadro único).");
ra.quadros.forEach(function (wa) { var xa = wa.alimentador; if (xa && xa.problemas.length) ta.alerta("Alimentador do " + wa.nome + ": " + xa.problemas.map(function (ya) { return ya.texto; }).join(" ")); });
ta.p("Queda de tensão: o arquivo traz a parcial de cada alimentador e de cada circuito; a total (do ponto de entrega ao ponto mais distante, somando a cascata) não foi refeita — pendência na seção 14.");
return ta;
}
function ea(ra) {
var sa = c(), ta = new s("curto", "8. Curto-circuito, capacidade de interrupção e seletividade"), ua = ra.curto;
if (!ua) { ta.alerta("Curto-circuito não calculado: o motor (js/qibeletrica.js) não carregou — capacidade de interrupção e seletividade não conferidas."); return ta; }
if (ua.icc0kA == null) ta.alerta("Icc presumida no ponto de entrega não informada: a capacidade de interrupção dos disjuntores fica NÃO CONFERIDA (não se adota valor padrão). Informe o valor da concessionária na importação.");
else ta.p("Icc presumida no ponto de entrega: " + k(ua.icc0kA, 2) + " kA (informada na importação); VL = " + k(ua.VL, 0) + " V. Curto trifásico simétrico. Fator de tensão c = " + k(ua.cMax || 1, 2) + " (" + (ua.fonteC || "sem fator") + ") na Icc máxima. Zs = c · VL / (√3 · Icc0) = " + k(ua.Zs * 1000, 2) + " mΩ. Resistência do cabo R = r · L / (1000 · n), r em Ω/km da " + sa.FONTES.LAPP + ", cobre, a menor entre as classes 2 e 5 a 20 °C para a Icc máxima e a maior corrigida para " + sa.RESISTENCIA.tCondutor + " °C para a trifásica informativa; L é o comprimento que o QiBuilder grava em cada alimentador. " +
"Icc máx = c · VL / (√3 · √(Zs² + ΣR²)): Zs tomada toda reativa e a reatância dos cabos desprezada (sem fonte para ela) — as duas hipóteses dão a maior corrente, o lado seguro para a capacidade de interrupção. Icc trifásica a 70 °C = VL / (√3 · (VL/(√3·Icc0) + ΣR70)), só informativa — NÃO é a Icc mínima: a mínima fase-terra no fim de cada circuito fica pendente (seção 14). Cada disjuntor é comparado com a Icc máx do quadro onde está instalado (o do alimentador, com a do quadro de montante).");
ta.tab("Icc por quadro", ["Quadro", "Alimentado por", "Trecho (seção × comprimento)", "R20 trecho (mΩ)", "Icc máx (kA)", "Icc trifásica a 70 °C (informativa) (kA)", "Observação"], ua.quadros.map(function (xa) {
var ya = xa.trecho; return [xa.nome, xa.pai, (ya.S ? l(ya.S) + " mm²" + (ya.n > 1 ? " ×" + ya.n : "") : "-") + " × " + (ya.L ? k(ya.L, 2) + " m" : "-"), k(ya.Rmin * 1000, 3), xa.iccMaxKA != null ? k(xa.iccMaxKA, 2) : "não calculada", xa.iccMinKA != null ? k(xa.iccMinKA, 2) : "não calculada", h(ya.nota)];
}), ["", "", "", "r", "r", "r", ""]);
var va = W(g(ua.dispositivos).map(function (xa) { return xa.ok; }));
ta.p("Capacidade de interrupção (Icn do disjuntor ≥ Icc máx no ponto, " + sa.n5410("5.3.5.5.1") + "): " + va.ok + " atende(m), " + va.nao + " não atende(m), " + va.nc + " não conferido(s) de " + g(ua.dispositivos).length + ". A norma admite Icn menor só com proteção de retaguarda a montante coordenada pelo fabricante: essa associação não vem no arquivo e não foi conferida — sem ela, o \"NÃO atende\" vale.");
var wa = g(ua.dispositivos).filter(function (xa) { return xa.ok === false; });
if (wa.length) ta.tab("Dispositivos que não atendem", ["Onde", "Dispositivo", "In (A)", "Icn (kA)", "Icc máx (kA)", "Situação"], wa.map(function (xa) { return [xa.onde, xa.o, xa.In == null ? "-" : String(xa.In), k(xa.capKA, 1), k(xa.iccKA, 2), "NÃO atende"]; }), ["", "", "r", "r", "r", ""]);
ta.p("Seletividade amperimétrica básica (In do disjuntor de montante maior que o de cada disjuntor do quadro alimentado). É condição necessária, não suficiente: a seletividade completa pede as curvas do fabricante e fica pendente.");
ta.tab("Seletividade básica", ["Quadro", "Disjuntor de montante", "In montante (A)", "Maior a jusante", "In (A)", "Situação"], g(ua.seletividade).map(function (xa) {
return [xa.quadro, xa.montante || "-", xa.inMontante == null ? "-" : String(xa.inMontante), xa.maiorJusante.nome, String(xa.maiorJusante.In), V(xa.ok)];
}), ["", "", "r", "", "r", ""]);
return ta;
}
function fa(ra) {
var sa = c(), ta = new s("eletrodutos", "9. Eletrodutos e ocupação"), ua = ra.ocupacao || {};
ta.p(sa.n5410(sa.ELETRODUTO.item) + ": " + sa.ELETRODUTO.texto + ". A ficha do fabricante (" + sa.OCUPACAO.fonte + ") não dá o diâmetro interno: a conferência usa o DN mínimo que ela indica para o número de condutores (todos contados como a maior seção do trecho — " + sa.OCUPACAO.regra + "). Só eletroduto de PVC; aço e eletrocalha ficam fora. A fiação de cada trecho é a do roteamento da prancha (do quadro ao ponto pelos condutos do arquivo).");
if (!ua.conferido) { ta.alerta("Ocupação NÃO conferida: o roteamento da fiação ou a ficha do fabricante não carregou."); return ta; }
ta.p("Eletrodutos de PVC com fiação roteada: " + ua.n + " · atendem o DN mínimo: " + ua.ok + " · abaixo do mínimo: " + ua.ruim.length + " · fora da ficha (não conferidos): " + ua.fora + (ua.semFio ? " · sem fiação roteada (não conferidos): " + ua.semFio : "") + ".");
ua.ruim.slice(0, 40).forEach(function (va) { ta.alerta("Abaixo do mínimo: " + va); });
if (ua.ruim.length > 40) ta.alerta("… e mais " + (ua.ruim.length - 40) + " eletroduto(s) abaixo do mínimo.");
return ta;
}
function ga(ra) {
var sa = new s("cabos", "10. Cabos"), ta = ra.cabos || {}, ua = Object.keys(ta.porSecao || {}).map(Number).sort(function (va, wa) { return va - wa; });
sa.p("Cabo dos circuitos terminais MEDIDO nos condutos do projeto: comprimento de cada trecho de eletroduto/eletrocalha por onde a fiação do circuito passa (do quadro a cada ponto e do interruptor à luminária) × o número de condutores (fases, neutro, proteção e retornos). Pontos sem eletroduto até o quadro: cabo ESTIMADO (" + h(ta.criterio) + "). Alimentadores: o comprimento que o QiBuilder grava em cada um × condutores. Sem perdas nem sobras.");
sa.tab("Metros de cabo por seção", ["Seção (mm²)", "Medido nos condutos (m)", "Estimado (m)", "Alimentadores (m)", "Total (m)"], ua.map(function (va) { var wa = ta.porSecao[va]; return [l(va), k(wa.medido, 1), k(wa.estimado, 1), k(wa.alimentadores, 1), k(wa.medido + wa.estimado + wa.alimentadores, 1)]; })
.concat([["TOTAL", k(ta.medido, 1), k(ta.estimado, 1), k(ta.alimentadores, 1), k(ta.medido + ta.estimado + ta.alimentadores, 1)]]), ["r", "r", "r", "r", "r"]);
if (ta.pontosSem) sa.alerta(ta.pontosSem + " ponto(s) sem eletroduto até o quadro: " + k(ta.estimado, 1) + " m de cabo ESTIMADO (critério RA). Trace os eletrodutos no QiBuilder para o cabo sair medido.");
if (g(ta.alimSemComprimento).length) sa.alerta("Alimentador sem comprimento no arquivo (cabo fora da soma): " + ta.alimSemComprimento.join(", ") + ".");
return sa;
}
function ha(ra) {
var sa = c(), ta = new s("protecao", "11. DR, DPS e aterramento");
ta.alerta("DR e DPS NÃO conferidos: o arquivo de fiação do QiBuilder não traz os dispositivos de cada quadro nem a lista de circuitos protegidos por DR. Conferir contra a " + sa.n5410(sa.DR.item) + " (casos: " + ["a", "b", "c", "d", "e"].map(function (ua) { return ua + ") " + sa.DR.casos[ua]; }).join("; ") + ") e a " + sa.n5410(sa.DPS.item) + " antes de assinar.");
ta.p("Aterramento (eletrodo, condutor de aterramento, equipotencialização principal) e esquema de aterramento: não vêm no arquivo de fiação — detalhar no projeto do padrão de entrada conforme a concessionária. Circuitos com esquema \"+T\" no quadro de cargas levam condutor de proteção (lido do arquivo).");
return ta;
}
function ia(ra) {
var sa = c(), ta = new s("nr10", "12. NR-10 — itens de segurança do memorial (10.4.9 a–f)"), ua = ra.circuitos.filter(function (xa) { return !xa.reserva && xa.conf.ibIn === true && xa.conf.inIz === true; }).length, va = ra.circuitos.filter(function (xa) { return !xa.reserva; }).length;
var wa = {
a: "condutor de proteção nos circuitos com esquema \"+T\" (lido do arquivo); DR e DPS não lidos do arquivo — a definir e conferir pelo RT (seção 11).",
b: "circuitos numerados por quadro (" + Y(ra) + "), com descrição, no quadro de cargas (seção 5).",
c: "restrições de acesso aos quadros e sinalização de impedimento de reenergização: a definir pelo RT.",
d: "temperatura ambiente na referência da " + sa.T40.item + " (" + sa.T40.referencia_C + " °C) e fatores de agrupamento do QiBuilder; classificação das influências externas do local: a definir pelo RT.",
e: "disjuntores termomagnéticos (sobrecarga e curto-circuito) lidos do arquivo, com a corrente nominal e a capacidade de interrupção de cada um; DR e DPS: não lidos.",
f: "IB ≤ In ≤ Iz conferido em " + ua + " de " + va + " circuito(s) com carga (seção 6); capacidade de interrupção e seletividade na seção 8" + (ra.curto && ra.curto.icc0kA == null ? " (não conferida: falta a Icc do ponto de entrega)" : "") + "."
};
r.forEach(function (xa) { ta.li("NR-10 " + xa[2] + " — " + xa[1] + ": " + wa[xa[0]]); });
return ta;
}
function ja(ra) {
var sa = new s("materiais", "13. Quantitativos"), ta = ra.quantitativos || {};
function ua(va, wa, xa, ya) { var za = Object.keys(wa || {}).sort(); if (!za.length) return; sa.tab(va, ["Item", "Quant. (" + xa + ")"], za.map(function (Aa) { return [Aa, k(wa[Aa], ya || 0)]; }), ["", "r"]); }
ua("Luminárias / pontos de luz", ta.luminarias, "un"); ua("Tomadas e pontos de força", ta.tomadas, "un"); ua("Interruptores e comandos", ta.comandos, "un");
ua("Caixas e conduletes de passagem", ta.caixas, "un"); ua("Eletrodutos", ta.eletrodutos, "m", 1); ua("Eletrocalhas", ta.eletrocalhas, "m", 1); ua("Acessórios de eletrocalha", ta.acessoriosEletrocalha, "un");
sa.p("Comprimentos medidos no traçado do projeto (eixo, com as descidas verticais até cada caixa), sem perdas nem sobras. Cabos: seção 10. Códigos SINAPI: no orçamento do modelo, depois de \"Colocar no modelo\" (nenhum código é atribuído aqui).");
return sa;
}
function ka(ra, sa) {
var ta = "Memorial descritivo e de cálculo — instalações elétricas";
if (!ra || !ra.ok || !g(ra.circuitos).length) return { ok: false, motivo: ra && ra.motivo ? ra.motivo : "Sem circuitos no projeto importado.", titulo: ta, secoes: [], html: "", texto: "", pendencias: [], indefinidos: 0 };
var ua = X(ra, sa);
var va = S(ua); va.titulo = "14. Pendências e itens sem fonte"; va.blocos.forEach(function (za) { if (za.t === "p") za.x = za.x.replace("enquanto houver item vermelho", "para assinatura enquanto houver item vermelho"); });
var wa = U(ra, sa, ua, "14"); wa.titulo = "15. Termo do responsável técnico";
var xa = [Z(ra, sa), _(ra), $(ra), aa(ra), ba(ra), ca(ra), da(ra), ea(ra), fa(ra), ga(ra), ha(ra), ia(ra), ja(ra), va, wa];
var ya = pa(xa, ua, sa, ta, "14", true);
ya.materiais = []; ya.cascata = true;
return ya;
}
var la = "body{font:10.5pt/1.5 'Segoe UI',Helvetica,Arial,sans-serif;max-width:980px;margin:24px auto;padding:0 18px;color:#1d2733}" +
"h1{font-size:19pt;margin:0 0 4px;color:#0F2740}h2{font-size:13.5pt;margin:26px 0 8px;color:#0F2740;border-bottom:2px solid #A89868;padding-bottom:3px}h3{font-size:11pt;margin:14px 0 4px;color:#0F2740}" +
"table{border-collapse:collapse;width:100%;margin:8px 0 12px;font-size:9pt}th{background:#0F2740;color:#fff;padding:4px 6px;text-align:left}td{border:1px solid #cbd5e1;padding:3px 6px;vertical-align:top}" +
"td.r,th.r{text-align:right}tr:nth-child(even) td{background:#f4f6f9}.cap{font-size:9.5pt;color:#475569;margin:10px 0 0;font-weight:600}" +
"pre.calc{background:#f4f6f9;border-left:3px solid #A89868;padding:8px 10px;font:9pt/1.4 Consolas,'Courier New',monospace;white-space:pre-wrap;margin:4px 0 12px}" +
".alerta{background:#fbefed;border-left:4px solid #a3352b;color:#7a1f18;padding:7px 10px;border-radius:4px;margin:8px 0}.aviso{background:#fff3cd;padding:8px 10px;border-radius:4px}" +
"li.v{color:#7a1f18}.sit{font-weight:700}.assin{display:flex;gap:40px;margin-top:40px}.assin div{flex:1;border-top:1px solid #1d2733;padding-top:4px;font-size:9.5pt}" +
".capa{border-bottom:3px solid #0F2740;padding-bottom:10px;margin-bottom:10px}nav ol{columns:2;font-size:9.5pt}@media print{h2{page-break-after:avoid}table{page-break-inside:auto}tr{page-break-inside:avoid}body{margin:0 auto}}";
function ma(ra) {
if (ra.t === "p") return "<p>" + j(ra.x) + "</p>";
if (ra.t === "li") return "<ul><li>" + j(ra.x) + "</li></ul>";
if (ra.t === "alerta") return "<div class=\"alerta\">" + j(ra.x) + "</div>";
if (ra.t === "sub") return "<h3>" + j(ra.x) + "</h3>";
if (ra.t === "tab") return "<div class=\"cap\">" + j(ra.titulo) + "</div><table><thead><tr>" + ra.cab.map(function (sa, ta) { return "<th" + (ra.alin[ta] === "r" ? " class=\"r\"" : "") + ">" + j(sa) + "</th>"; }).join("") + "</tr></thead><tbody>" +
ra.linhas.map(function (sa) { return "<tr>" + sa.map(function (ta, ua) { return "<td" + (ra.alin[ua] === "r" ? " class=\"r\"" : "") + ">" + j(ta) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
if (ra.t === "calc") return "<div class=\"cap\">" + j(ra.titulo) + "</div><pre class=\"calc\">" + j(ra.linhas.join("\n")) + "</pre>";
if (ra.t === "assin") return "<div class=\"assin\"><div><b>" + j(ra.rt) + "</b><br>" + j(ra.titulo) + " — " + j(ra.reg) + "<br>" + j(ra.empresa) + "</div><div><b>" + j(ra.contratante) + "</b><br>Contratante</div></div><p>" + j(ra.local) + ", " + j(ra.data) + ".</p>";
return "";
}
function na(ra) {
if (ra.t === "p" || ra.t === "alerta") return ra.x;
if (ra.t === "li") return "- " + ra.x;
if (ra.t === "sub") return "\n" + ra.x;
if (ra.t === "tab") return ra.titulo + "\n" + ra.cab.join(" | ") + "\n" + ra.linhas.map(function (sa) { return sa.join(" | "); }).join("\n");
if (ra.t === "calc") return ra.titulo + "\n" + ra.linhas.join("\n");
if (ra.t === "assin") return ra.rt + " — " + ra.titulo + " — " + ra.reg + " — " + ra.empresa + "\nContratante: " + ra.contratante + "\n" + ra.local + ", " + ra.data + ".";
return "";
}
function oa(ra, sa) {
sa = sa || {};
if (ra && ra.cascata) return ka(ra, sa);
var ta = "Memorial descritivo e de cálculo — instalações elétricas";
if (!ra || !ra.ok || !g(ra.circuitos).length) return { ok: false, motivo: ra && ra.motivo ? ra.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes do memorial.", titulo: ta, secoes: [], html: "", texto: "", pendencias: [], indefinidos: 0 };
var ua = e(), va = sa.materiais || null;
if (!va && ua && ua.materiais) { try { va = ua.materiais(ra, sa); } catch (Aa) { va = null; } }
var wa = {}; Object.keys(sa).forEach(function (Aa) { wa[Aa] = sa[Aa]; }); wa.materiais = va || [];
var xa = E(ra, wa);
var ya = [G(ra, wa, xa), H(ra), I(ra), J(ra, wa), K(ra), L(ra), M(ra), N(ra), O(ra), P(ra, wa), Q(ra), R(ra, wa, va), S(xa), U(ra, wa, xa)];
var za = pa(ya, xa, sa, ta, "13", false);
za.materiais = va || [];
return za;
}
function pa(ra, sa, ta, ua, va, wa) {
var xa = c(), ya = T(sa, va), za = h(ta.data) || n();
var Aa = ua + (ta.obra ? " — " + h(ta.obra) : "");
var Ba = 0;
function Ca(Ia) { Ia = h(Ia); if (p.test(Ia)) { Ba++; return Ia.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]"); } return Ia; }
ra.forEach(function (Ia) {
Ia.blocos.forEach(function (Ja) {
if (Ja.x != null) Ja.x = Ca(Ja.x);
if (Ja.titulo != null) Ja.titulo = Ca(Ja.titulo);
if (Ja.linhas) Ja.linhas = Ja.linhas.map(function (Ka) { return Array.isArray(Ka) ? Ka.map(Ca) : Ca(Ka); });
if (Ja.cab) Ja.cab = Ja.cab.map(Ca);
});
Ia.itens = t(Ia);
});
var Da = "<div class=\"capa\">" + (ta.logo ? "<img src=\"" + j(ta.logo) + "\" alt=\"\" style=\"max-height:56px;float:right\">" : "") + "<h1>" + j(Aa) + "</h1><div>" + j((h(ta.numero) ? ta.numero + " " : "") + (h(ta.revisao) || "R00") + " — " + za) + "</div>" +
(wa ? "<p>" + [["Obra", h(ta.obra) || "[OBRA]"], ["Local", h(ta.local) || "[ENDEREÇO DA OBRA]"], ["Responsável técnico", (h(ta.responsavel) || "[NOME DO RESPONSÁVEL TÉCNICO]") + (h(ta.registro) ? " — " + h(ta.registro) : "")]].map(function (Ia) { return "<b>" + j(Ia[0]) + ":</b> " + j(Ia[1]); }).join("<br>") + "</p>" : "") +
"<p class=\"sit\" style=\"color:" + (ya.ok ? "#1b6e3c" : "#a3352b") + "\">" + j(ya.texto) + "</p></div>";
var Ea = (wa ? "<h2 id=\"s-sumario\">Sumário</h2>" : "") + "<nav><ol>" + ra.map(function (Ia) { return "<li><a href=\"#s-" + Ia.id + "\">" + j(Ia.titulo.replace(/^\d+\.\s*/, "")) + "</a></li>"; }).join("") + "</ol></nav>";
var Fa = ra.map(function (Ia) { return "<h2 id=\"s-" + Ia.id + "\">" + j(Ia.titulo) + "</h2>" + Ia.blocos.map(ma).join(""); }).join("");
var Ga = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + j(Aa) + "</title><style>" + la + "</style></head><body>" + Da +
"<p class=\"aviso\">" + j(xa.NORMA.ressalva) + "</p>" + Ea + Fa + "</body></html>";
var Ha = Aa + "\n" + (h(ta.numero) ? ta.numero + " " : "") + (h(ta.revisao) || "R00") + " — " + za + "\n" + ya.texto + "\n\n" + ra.map(function (Ia) { return Ia.titulo + "\n" + Ia.blocos.map(na).join("\n"); }).join("\n\n");
return { ok: true, titulo: Aa, secoes: ra.map(function (Ia) { return { id: Ia.id, titulo: Ia.titulo, itens: Ia.itens, blocos: Ia.blocos }; }), html: Ga, texto: Ha, pendencias: sa, situacao: ya, indefinidos: Ba };
}
var qa = { VERSAO: 1, gerar: oa, pendencias: E, referencias: q, memoriaCircuito: A, memoriaAlimentador: B, contaDemanda: D,
quedaTerminal: u, secaoCapacidade: y, secaoQueda: z, situacao: T, simQ: V };
a.EleMemorial = qa;
if (typeof module !== "undefined" && module.exports) module.exports = qa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
