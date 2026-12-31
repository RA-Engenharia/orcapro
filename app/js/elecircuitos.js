/*RA:2d197f69e92dd1220d3edb6dee563836:b06da2c8715070a36a66b7172807eaa8*/
(function (a) {
"use strict";
function b(Ka, La) { if (a[Ka]) return a[Ka]; if (typeof require === "function") { try { return require(La); } catch (Ma) {} } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("EleRegras", "./eleregras.js"); }
function e() { return b("EleAuto", "./eleauto.js"); }
function f() { return b("EsqAuto", "./esqauto.js"); }
function g() { return b("EleTracado", "./eletracado.js"); }
function h() { return b("EleCaboEst", "./elecaboest.js"); }
function i() { return b("EletIlum", "./eletilum.js"); }
function j(Ka) { return Array.isArray(Ka) ? Ka : []; }
function k(Ka, La) { var Ma = Number(Ka); return Ka != null && Ka !== "" && isFinite(Ma) ? Ma : La; }
function l(Ka) { return Ka == null ? "" : String(Ka); }
function m(Ka) { return Math.round(Ka * 100) / 100; }
function n(Ka) { return Math.round(Ka * 10000) / 10000; }
function o(Ka) { return (Math.round(Ka * 100) / 100).toFixed(2).replace(".", ","); }
function p(Ka) { return (Math.round(Ka * 10) / 10).toFixed(1).replace(".", ","); }
function q(Ka, La) { var Ma = Ka[0] - La[0], Na = Ka[1] - La[1]; return Math.sqrt(Ma * Ma + Na * Na); }
function r(Ka) { return Ka == null ? Ka : JSON.parse(JSON.stringify(Ka)); }
var s = "ele-quadro", t = "ra-quadro-distribuicao", u = [s, t];
function v(Ka) { return u.indexOf(String(Ka)) >= 0; }
function w(Ka, La, Ma) {
var Na = [6, 12, 18, 24, 36], Oa = 36; for (var Pa = 0; Pa < Na.length; Pa++) { if (Na[Pa] >= Ka) { Oa = Na[Pa]; break; } }
return (La === "aco" ? (Ma === "sobrepor" ? "aco-s-" : "aco-e-") : "pvc-") + Oa;
}
function x(Ka, La, Ma) {
var Na = Math.max(k(Ka && Ka.espacos, 12), k(La, 0)), Oa = w(Na, Ka && Ka.material, Ka && Ka.instalacao);
var Pa = { Material_quadro: Ka.material, Instalacao: Ka.instalacao, Disjuntores: Ka.espacos, Corrente: Ka.corrente || "" };
if (Na > 36 && typeof Ma === "function") {
var Qa = null; try { Qa = Ma(s, Oa, {}); } catch (Va) { Qa = null; }
var Ra = (Qa && Qa.valores) || {}, Sa = k(Ra.Fileiras, 0), Ta = k(Ra.Modulos_fileira, 0);
if (Sa > 0 && Ta > 0 && Math.ceil(Na / Ta) > Sa) {
var Ua = Math.ceil(Na / Ta);
Pa.Fileiras = Ua; Pa.Altura = Math.round((k(Ra.Altura, 0.4) + (Ua - Sa) * 0.115) * 1000) / 1000;
Pa.Cotas_a_conferir = "quadro de " + Na + " módulos: acima do maior do catálogo (36); " + Ua + " fileiras, altura + 115 mm por fileira acrescentada — medida DERIVADA, sem-fonte-conferir";
}
}
return { tipoId: Oa, $tipo: Pa };
}
var y = {
tensaoFN: { valor: 127, nivel: "A", rotulo: "Tensão fase-neutro (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
tensaoFF: { valor: 220, nivel: "A", rotulo: "Tensão fase-fase (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
tempAmbiente: { valor: 30, nivel: "C", rotulo: "Temperatura ambiente dos eletrodutos (°C)", fonte: "critério RA (30 °C = a referência da Tabela 40, fator 1,00; acima, a tabela reduz)" },
luzIbMax: { valor: 10, nivel: "C", rotulo: "Circuito de iluminação: corrente de projeto máxima (A)", fonte: "critério RA (pesquisa 20/10/2026: 10 A = 1.270 VA em 127 V; a NBR 5410 não fixa)" },
tugIbMax: { valor: 16, nivel: "C", rotulo: "Circuito de tomadas: corrente de projeto máxima (A)", fonte: "critério RA (16 A, coerente com o limite de 9.5.3.3 a; a NBR 5410 não fixa para circuito só de tomadas)" },
tugPontosMax: { valor: 8, nivel: "C", rotulo: "Circuito de tomadas: pontos no máximo", fonte: "critério RA (manutenção e desligamento parcial — 4.2.5.2 a)" },
divisaoPorUso: { valor: 1, nivel: "C", rotulo: "Divisão das tomadas (1 = por uso; 0 = um circuito por aparelho)", fonte: "critério RA (31/12/2026): o aparelho de até 10 A em tomada entra no circuito de tomadas do cômodo; a cozinha e o serviço ficam em circuitos só deles (9.5.3.2); acima de 10 A é circuito independente (9.5.3.1)" },
btuPorM2: { valor: 600, nivel: "C", rotulo: "Ar-condicionado sem capacidade informada: BTU/h por m² do cômodo, só para estimar a carga", fonte: "critério RA PROVISÓRIO (regra de bolso, sem fonte de norma): vale até informar a capacidade do aparelho" },
luzPontosMax: { valor: 8, nivel: "C", rotulo: "Circuito de iluminação: pontos de luz no máximo", fonte: "critério RA (a casa não fica toda no escuro com um disjuntor — 4.2.5.2 a)" },
luzCircuitosMin: { valor: 2, nivel: "C", rotulo: "Iluminação: circuitos no mínimo no pavimento com 4 ou mais cômodos", fonte: "critério RA (um disjuntor desligado não deixa a casa toda no escuro — 4.2.5.1 e 4.2.5.2 a pedem a divisão, sem número)" },
luzEquilibrio: { valor: 2, nivel: "C", rotulo: "Iluminação: o circuito mais carregado até quantas vezes o menos carregado, no pavimento", fonte: "critério RA (a NBR 5410 não fixa)" },
fpNaoAquecimento: { valor: 0.92, nivel: "A", rotulo: "Aparelho que não é de aquecimento: kVA = kW / este fator", fonte: "CEMIG ND-5.1, Tabela 13 nota 2 e Tabela 10 (tomadas e lâmpadas de descarga)" },
alimentadorComprimento: { valor: 15, nivel: "C", rotulo: "Alimentador medidor → quadro: comprimento (m)", fonte: "critério RA PROVISÓRIO: o padrão de entrada não está no modelo — informe a distância real (orçado como provisório)" },
quadroAltura: { valor: 1.50, nivel: "C", rotulo: "Quadro: altura do centro (m do piso)", fonte: "critério RA (pesquisa 20/10/2026; a NBR 5410 só pede fácil acesso — 6.5.4.8)" },
sobraPonto: { valor: 0.30, nivel: "C", rotulo: "Cabo: sobra em cada caixa de ponto, por condutor (m)", fonte: "critério RA (ligação do dispositivo)" },
sobraQuadro: { valor: 0.50, nivel: "C", rotulo: "Cabo: sobra no quadro, por condutor (m)", fonte: "critério RA (pentear e ligar no disjuntor/barramento)" },
drCircuitosMax: { valor: 4, nivel: "C", rotulo: "DR: circuitos no máximo por dispositivo", fonte: "critério RA (pesquisa 20/10/2026: evita desligar a casa toda)" },
dpsAQ2: { valor: 1, nivel: "C", rotulo: "Considerar AQ2 (> 25 dias de trovoada/ano) com linha aérea: DPS obrigatório (1 = sim)", fonte: "critério RA conservador para MG: a ND-5.1 é de rede aérea; o índice de trovoadas do local não foi lido — conferir (5.4.2.1.1 a)" },
spda: { valor: -1, nivel: "C", rotulo: "Edificação com SPDA (para-raios): define o DPS classe I", fonte: "dado da obra (NBR 5419-4:2026, C.1.7); sem resposta o DPS fica classe II, com pendência" },
circuitosPorEletroduto: { valor: 3, nivel: "C", rotulo: "Eletroduto: circuitos no máximo (o aparelho pesado ocupa o eletroduto sozinho)", fonte: "critério RA (pesquisa 20/10/2026: \"preferir um eletroduto por trecho com ≤ 3 circuitos\" — o agrupamento da Tabela 42 cai a 0,70 e o DN 32 comporta 9 condutores de 2,5 mm² pelo fabricante)" },
bocasAlvo: { valor: 6, nivel: "C", rotulo: "Caixa octogonal do teto: eletrodutos que o traçado procura não passar", fonte: "critério RA (sobra lugar para emendar o fio)" },
bocasMax: { valor: 8, nivel: "A", rotulo: "Caixa octogonal 4 × 4: eletrodutos no máximo", fonte: "ficha do fabricante da caixa de fundo móvel (8 faces, uma medalha em cada)" },
pesoLuz: { valor: 1.5, nivel: "C", rotulo: "Circuito de iluminação: peso no eletroduto (conta o retorno)", fonte: "critério RA (F, N, PE e o retorno: 4 condutores ≈ 1,5 circuito de tomada)" },
pesadoIb: { valor: 20, nivel: "C", rotulo: "Circuito acima desta corrente de projeto vai em eletroduto exclusivo (A)", fonte: "critério RA (chuveiro, forno: evita o fator de agrupamento no circuito mais carregado)" },
quedaAlimentadorMax: { valor: 1, nivel: "C", rotulo: "Alimentador: parcela da queda de tensão reservada (%)", fonte: "critério RA (5 % do ponto de entrega − 4 % do terminal)" }
};
var z = [[-1, "não informado"], [0, "não tem SPDA (e a análise de risco não pede DPS classe I)"], [1, "tem SPDA nível I"], [2, "tem SPDA nível II"],
[3, "tem SPDA nível III ou IV"], [5, "tem SPDA, nível não sabido (adota o nível I)"], [6, "sem SPDA, mas a análise de risco pede DPS classe I"]];
var A = { 1: 200, 2: 150, 3: 100, 5: 200 };
function B(Ka) { var La = H(Ka); return La != null && z.some(function (Ma) { return Ma[0] === La; }) ? La : -1; }
var C = { "0": 0, "6": 1, "3": 2, "2": 3, "5": 4, "1": 4 };
function D(Ka) { var La = z.filter(function (Ma) { return Ma[0] === Ka; })[0]; return La ? La[1] : z[0][1]; }
function E() { try { return String((a.Gestao && a.Gestao._bimSel) || ""); } catch (Ka) { return ""; } }
function F(Ka, La) {
var Ma = Ka && Ka.spda != null ? Ka : (E() ? M(E()) : {});
var Na = Ma.spda != null ? B(Ma.spda) : -1, Oa = H(Ma.spdaEm) || 0;
var Pa = La && La.spda, Qa = Pa ? B(Pa.v) : -1, Ra = Pa ? H(Pa.em) || 0 : 0;
var Sa = { v: Na, em: Oa, gravado: Qa, local: Na };
if (Na < 0) { Sa.v = Qa; Sa.em = Ra; }
else if (Qa >= 0) {
if (Na === Qa) Sa.em = Math.max(Oa, Ra);
else if (Ra > Oa || (Ra === Oa && C[Qa] > C[Na])) { Sa.v = Qa; Sa.em = Ra; }
}
return Sa;
}
function G(Ka, La) { var Ma = A[Ka]; return Math.ceil(Math.max(12.5, Ma ? 0.5 * Ma / Math.max(2, La) : 0) * 10 - 1e-9) / 10; }
function H(Ka) {
if (typeof Ka === "number") return isFinite(Ka) ? Ka : null;
if (typeof Ka === "string") { var La = Ka.trim().replace(",", "."); return /^-?\d+(\.\d+)?$/.test(La) ? Number(La) : null; }
return null;
}
var I = "raerp:bim:eletrica-circuitos-criterios";
function J() { try { var Ka = a.localStorage && a.localStorage.getItem(I), La = Ka ? JSON.parse(Ka) : {}; return La && typeof La === "object" && !Array.isArray(La) ? La : {}; } catch (Ma) { return {}; } }
function K(Ka) { try { if (a.localStorage) a.localStorage.setItem(I, JSON.stringify(Ka || {})); } catch (La) {} }
function L(Ka) { return Ka == null || Ka === "" ? "_" : String(Ka); }
function M(Ka) {
var La = J(), Ma = {}, Na = La.alimentadorPorObra, Oa;
Object.keys(La).forEach(function (Ra) { if (Ra !== "alimentadorPorObra" && Ra !== "alimentadorComprimentoInformado" && Ra !== "spdaPorObra" && Ra !== "spda") Ma[Ra] = La[Ra]; });
var Pa = La.spdaPorObra, Qa = Pa && typeof Pa === "object" && Ka ? Pa[L(Ka)] : null; if (Qa && B(Qa.v) >= 0) { Ma.spda = B(Qa.v); Ma.spdaEm = H(Qa.em) || 0; }
Oa = Na && typeof Na === "object" ? H(Na[L(Ka)]) : null;
if (Oa != null && Oa > 0) { Ma.alimentadorComprimento = Oa; Ma.alimentadorComprimentoInformado = true; }
return Ma;
}
function N(Ka, La, Ma) {
var Na = J(); Object.keys(La || {}).forEach(function (Sa) { if (Sa !== "alimentadorComprimento" && Sa !== "alimentadorComprimentoInformado" && Sa !== "alimentadorPorObra" && Sa !== "spda" && Sa !== "spdaEm" && Sa !== "spdaPorObra" && isFinite(La[Sa])) Na[Sa] = La[Sa]; });
if (Ka && La && La.spda != null) {
var Oa = Na.spdaPorObra && typeof Na.spdaPorObra === "object" ? Na.spdaPorObra : {}, Pa = B(La.spda), Qa = Oa[L(Ka)];
if (Pa < 0) delete Oa[L(Ka)]; else if (!Qa || Qa.v !== Pa || H(La.spdaEm)) Oa[L(Ka)] = { v: Pa, em: H(La.spdaEm) || Date.now() };
Na.spdaPorObra = Oa;
}
if (Ma !== undefined) {
var Ra = Na.alimentadorPorObra && typeof Na.alimentadorPorObra === "object" ? Na.alimentadorPorObra : {};
delete Na.alimentadorComprimento; delete Na.alimentadorComprimentoInformado;
if (Ma != null && Ma > 0) Ra[L(Ka)] = Ma; else delete Ra[L(Ka)];
Na.alimentadorPorObra = Ra;
}
K(Na); return Na;
}
function O(Ka) { var La = J(), Ma = La.alimentadorPorObra && typeof La.alimentadorPorObra === "object" ? La.alimentadorPorObra : {}, Na = La.spdaPorObra && typeof La.spdaPorObra === "object" ? La.spdaPorObra : {}, Oa = {}; delete Ma[L(Ka)]; delete Na[L(Ka)]; if (Object.keys(Ma).length) Oa.alimentadorPorObra = Ma; if (Object.keys(Na).length) Oa.spdaPorObra = Na; K(Oa); return Oa; }
function P(Ka) {
var La = r(y);
Object.keys(Ka || {}).forEach(function (Na) {
if (!La[Na] || Ka[Na] == null || Ka[Na] === "" || typeof Ka[Na] === "boolean") return;
var Oa = Na === "alimentadorComprimento" ? H(Ka[Na]) : Number(Ka[Na]); if (Oa == null || !isFinite(Oa)) return;
if (Na === "alimentadorComprimento" && !(Oa > 0)) return;
if (Math.abs(Oa - La[Na].valor) > 1e-9) { La[Na].valor = Oa; La[Na].nivelOriginal = La[Na].nivel; La[Na].nivel = "C"; La[Na].alterado = true; La[Na].fonte = "alterado pelo usuário (era " + La[Na].fonte + ")"; }
});
var Ma = Ka ? H(Ka.alimentadorComprimento) : null;
if (Ka && (Ka.alimentadorComprimentoInformado === true || Ka.alimentadorComprimentoInformado === 1) && Ma != null && Ma > 0) {
La.alimentadorComprimento.informado = true;
if (!La.alimentadorComprimento.alterado) La.alimentadorComprimento.fonte = "informado pelo usuário (comprimento real do alimentador medidor → quadro)";
}
return La;
}
var Q = { A: "vermelho", B: "vermelho", C: "vermelho", N: "azul-claro", PE: "verde", R: "preto",
fonte: "6.1.5.3 (neutro azul-claro; PE verde-amarelo ou verde; fase qualquer outra cor, nunca só amarelo) — padrão RA: fase vermelho (A, B e C pela anilha), neutro azul-claro, terra verde, retorno preto" };
var R = { A: ["fase A", 0], B: ["fase B", 1], C: ["fase C", 2], N: ["neutro", 3], PE: ["terra", 4], R: ["retorno", 5] };
function S(Ka) { return Ka === "luz" ? "Circuito_quadro" : "Circuito"; }
function T(Ka, La, Ma) {
var Na = (Ka && Ka.inst) || {};
if (La !== "luz") return /^TUE-/.test(l(Na.Circuito)) && /^aparelho /.test(l(Na.Origem)) ? "" : l(Na.Circuito);
var Oa = l(Na.Circuito_quadro);
if (Oa) { var Pa = Ma && Ma[l(Na.Comando)]; if (!(Pa && Pa.circuitoOrigem !== "projeto" && l(Pa.circuito) === Oa)) return Oa; }
var Qa = l(Na.Circuito);
return Qa && !/^cmd-/.test(Qa) && Qa !== l(Na.Comando) ? Qa : "";
}
function U(Ka) { var La = l(Ka && Ka.valores && Ka.valores.Potencia_W), Ma = 0; La.split("/").forEach(function (Na) { var Oa = parseFloat(String(Na).replace(",", ".")); if (isFinite(Oa) && Oa > Ma) Ma = Oa; }); return Ma; }
function V(Ka) { var La = Ka && Ka.valores && Number(Ka.valores.Fluxo_lm); return isFinite(La) && La > 0 ? Math.round(La) : 0; }
var W = /^(chuveiro|forno|fogao)/;
var X = { chuveiro_220: "b1", forno_embutir: "b3", fogao_4_bocas: "b3", lava_roupas: "b4", geladeira_freezer: "b5", micro_ondas: "b5", ar_condicionado: "c", hidromassagem: "d", bomba_dagua: "d" };
function Y(Ka) {
var La = (Ka.f && Ka.f.inst) || {}, Ma = Ka.va || {}, Na = Ka.irmaos || 1, Oa = !Ka.def.sufixo;
var Pa = Oa ? k(La.Potencia_W, 0) : 0, Qa = Oa ? k(La.Tensao_V, 0) : 0, Ra = Na === 1 ? k(Ma.Potencia_W, 0) : 0, Sa = Na === 1 ? k(Ma.Tensao_V, 0) : 0;
var Ta = Pa > 0 ? Pa : Ra, Ua = Qa > 0 ? Qa : Sa;
return { potW: Ta > 0 && Ta !== Ka.def.potW ? Ta : 0, tensao: Ua > 0 && Ua !== Ka.def.tensao ? Ua : 0 };
}
function Z(Ka) {
var La = Y(Ka), Ma = Ka.def; if (!La.potW && !La.tensao) return Ma;
var Na = {}; Object.keys(Ma).forEach(function (Oa) { Na[Oa] = Ma[Oa]; });
if (La.potW) Na.potW = La.potW; if (La.tensao) Na.tensao = La.tensao; return Na;
}
function _(Ka, La, Ma, Na) {
var Oa = d(), Pa = e(), Qa = Oa.criterios(), Ra = [], Sa = {}, Ta = {};
j(Ka && Ka.familias).forEach(function (eb) { if (eb && eb.id != null) Sa[String(eb.id)] = eb; });
Ma.ambientes.forEach(function (eb) { Ta[eb.id] = eb; });
function Ua(eb) { try { return typeof La === "function" ? La(eb.famId, eb.tipoId, eb.inst) : null; } catch (fb) { return null; } }
var Va = {}; Ma.caixas.forEach(function (eb) { Va[eb.id] = eb; });
function Wa(eb) { return eb ? [eb.p[0], eb.y, eb.p[1]] : null; }
var Xa = {}, Ya = {}, Za = {};
Ma.aparelhos.forEach(function (eb) { Za[eb.id] = (Za[eb.id] || 0) + 1; });
Ma.aparelhos.forEach(function (eb) { eb.irmaos = Za[eb.id]; });
Ma.aparelhos.forEach(function (eb) {
if (eb.def.semParede) return;
var fb = "elee-" + eb.chave, gb = null, hb = Oa.tueDe(Z(eb), k((eb.f.inst && eb.f.inst.Capacidade_BTUh), k(eb.va.Capacidade_BTUh, 0)), Qa);
Ma.pontos.filter(function (ib) { return ib.kind === "tomada" && ib.pav === eb.pav && !Xa[ib.id] && !/^elet-/.test(ib.id); }).concat(Ma.caixas.filter(function (ib) { return !ib.dono && ib.pav === eb.pav && !Xa[ib.id]; })).forEach(function (ib) {
if (!Pa.serveTue(hb, ib)) return;
var jb = q(ib.p, eb.p), kb = ib.id === fb ? -1 : jb;
if (jb <= Qa.distTue.valor + 1e-6 && (!gb || kb < gb.d)) gb = { q: ib, d: kb };
});
if (gb) { Xa[gb.q.id] = eb; Ya[eb.chave] = { q: gb.q, Q: hb }; }
});
var _a = {};
j(Ka && Ka.instalacoes && Ka.instalacoes.ligacoes).forEach(function (eb) { j(eb && eb.comandos).forEach(function (fb) { if (fb && fb.id) _a[fb.id] = eb; }); });
function $a(eb, fb) {
var gb = Ta[eb.amb], hb = Sa[eb.id];
return { id: eb.id, kind: fb, amb: eb.amb, ambNome: gb ? gb.nome : "", grupo: gb ? gb.cls.grupo : "demais", tipoAmb: gb ? gb.tipo.id : "generico", pav: eb.pav,
h: eb.h, tipoId: eb.tipoId || "", caixa: eb.caixa || null, caixaP: eb.caixa && Va[eb.caixa] ? Wa(Va[eb.caixa]) : [eb.p[0], k(eb.y, 0) + k(eb.h, 0), eb.p[1]],
circManual: T(hb, fb, _a), va: 0, w: 0, tensao: Na.tensaoFN.valor, aquecimento: false, familia: !!hb, auto: !!eb.auto };
}
var ab = b("BimInst", "./biminst.js");
function bb(eb) {
if (!eb || !ab || !ab.conectoresDe) return null;
var fb = null; try { fb = ab.conectoresDe(Ua(eb), eb).filter(function (gb) { return gb.sistema === "eletrica"; })[0] || null; } catch (gb) { fb = null; }
return fb && isFinite(Number(fb.y)) ? [k(fb.x, 0), k(fb.y, 0), k(fb.z, 0)] : null;
}
Ma.pontos.forEach(function (eb) {
if (eb.kind === "luminaria") {
var fb = $a(eb, "luz"), gb = Ua(Sa[eb.id] || {}); fb.potLamp = U(gb);
var hb = j(eb.fitas).filter(function (kb) { return kb !== eb.id; }).map(function (kb) { return Ua(Sa[kb] || {}); });
if (eb.fitas) { fb.fitas = eb.fitas.slice(); fb.sanca = eb.sanca; fb.potLamp = m(hb.reduce(function (kb, lb) { return kb + U(lb); }, fb.potLamp)); }
fb.fluxoLm = hb.reduce(function (kb, lb) { return kb + V(lb); }, V(gb)); fb.lumTipo = l(gb && gb.tipo && gb.tipo.nome); fb.lumSinapi = l(gb && gb.quantitativo && gb.quantitativo.codigo);
if (!fb.caixa) { var ib = bb(Sa[eb.id]); if (ib) { fb.caixaP = ib; fb.semCaixa = true; } }
Ra.push(fb);
}
else if (eb.kind === "interruptor") { var jb = $a(eb, "interruptor"); jb.paralelo = /^p/.test(eb.tipoId || ""); Ra.push(jb); }
});
Ma.ambientes.forEach(function (eb) {
var fb = Ra.filter(function (mb) { return mb.kind === "luz" && mb.amb === eb.id; }); if (!fb.length) return;
var gb = Oa.vaIluminacao(eb.area), hb = fb.reduce(function (mb, nb) { return mb + nb.potLamp / Na.fpNaoAquecimento.valor; }, 0), ib = Math.max(gb, hb);
var jb = fb.filter(function (mb) { return mb.fitas && mb.potLamp > 0; }), kb = 0; if (jb.length === fb.length) jb = [];
jb.forEach(function (mb) { mb.va = m(mb.potLamp / Na.fpNaoAquecimento.valor); kb += mb.va; });
var lb = gb >= hb ? "carga mínima de iluminação " + gb + " VA do ambiente (NBR 5410 9.5.2.1.2)" : "soma das lâmpadas";
fb.forEach(function (mb) {
if (jb.indexOf(mb) < 0) { mb.va = m(Math.max(0, ib - kb) / (fb.length - jb.length)); mb.vaRegra = lb; }
else mb.vaRegra = "fita de LED da sanca: " + mb.fitas.length + " lado(s), " + o(mb.potLamp) + " W ÷ " + o(Na.fpNaoAquecimento.valor);
mb.w = m(mb.va * Na.fpNaoAquecimento.valor);
});
});
Ra.forEach(function (eb) {
if (eb.kind !== "luz" || Ta[eb.amb]) return;
var fb = Oa.vaIluminacao(0), gb = eb.potLamp > 0 ? m(eb.potLamp / Na.fpNaoAquecimento.valor) : 0;
eb.va = Math.max(fb, gb); eb.w = m(eb.va * Na.fpNaoAquecimento.valor);
eb.vaRegra = "ponto fora de ambiente: " + (eb.potLamp > 0 ? "lâmpada " + eb.potLamp + " W ÷ " + o(Na.fpNaoAquecimento.valor) + " = " + o(gb) + " VA; " : "sem potência na família; ") +
(gb > fb ? "adotada a lâmpada" : "adotados " + fb + " VA (critério RA para ponto fora de cômodo, nível C)");
});
function cb(eb) {
var fb = Sa[eb.id], gb = _a[l(fb && fb.inst && fb.inst.Comando)], hb = /^elel-ext-(.+)$/.exec(eb.id), ib = null, jb = 1.5;
if (gb && Ta[gb.amb]) return Ta[gb.amb];
if (hb) { if (Ta[hb[1]]) return Ta[hb[1]]; hb = hb[1].replace(/-\d+$/, ""); if (Ta[hb]) return Ta[hb]; }
Ma.ambientes.forEach(function (kb) { if (kb.pav !== eb.pav || !Pa.distPol) return; var lb = Pa.distPol([eb.caixaP[0], eb.caixaP[2]], kb.pts, b("EsqAuto", "./esqauto.js").dentro); if (lb < jb) { jb = lb; ib = kb; } });
return ib;
}
Ra.forEach(function (eb) {
if (eb.kind !== "luz") return;
var fb = Ta[eb.amb] || cb(eb);
eb.ambLuz = fb ? fb.id : null; eb.setor = fb ? Oa.setorLuz(fb.tipo.id, fb.cls.grupo, fb.nome) : "social";
eb.pavLuz = eb.pav; if (!fb && Ma.ambientes.length && !Ma.ambientes.some(function (gb) { return gb.pav === eb.pav; })) eb.pavLuz = Ma.ambientes.map(function (gb) { return gb.pav; }).sort(function (gb, hb) { return Math.abs(gb - eb.pav) - Math.abs(hb - eb.pav) || gb - hb; })[0];
});
var db = {};
Ma.pontos.forEach(function (eb) { if (eb.kind === "tomada" && !Xa[eb.id]) (db[eb.amb || "-"] = db[eb.amb || "-"] || []).push(eb); });
Object.keys(db).forEach(function (eb) {
var fb = Ta[eb], gb = fb ? fb.cls.grupo : "demais", hb = db[eb].slice().sort(function (ib, jb) { return ib.id < jb.id ? -1 : 1; });
hb.forEach(function (ib, jb) {
var kb = $a(ib, "tug"), lb = gb === "cozinha_servico" || gb === "banheiro";
kb.va = lb && jb < Qa.qtdTugMolhada.valor ? Qa.vaTugMolhada.valor : Qa.vaTugDemais.valor; kb.w = m(kb.va * Na.fpNaoAquecimento.valor);
kb.vaRegra = (lb && jb < Qa.qtdTugMolhada.valor ? "600 VA" : "100 VA") + " (NBR 5410 9.5.2.2.2)";
Ra.push(kb);
});
});
Ma.aparelhos.forEach(function (eb) {
var fb = Ya[eb.chave]; if (!fb) return;
var gb = fb.q, hb = fb.Q, ib = gb.peca != null && gb.kind == null;
var jb = Y(eb), kb = eb.def;
var lb = ib ? { id: gb.id, kind: "tue", amb: eb.amb || gb.amb, pav: gb.pav, h: gb.h, tipoId: "", caixa: gb.id, caixaP: Wa(gb), circManual: "", familia: false, auto: !!gb.auto } : $a(gb, "tue");
var mb = Ta[lb.amb]; lb.ambNome = mb ? mb.nome : ""; lb.grupo = mb ? mb.cls.grupo : "demais"; lb.tipoAmb = mb ? mb.tipo.id : "generico";
lb.kind = "tue"; lb.direta = ib; lb.aparelho = eb.id; lb.aparelhoNome = eb.def.rotulo; lb.aparelhoDef = eb.def.id; lb.tensao = jb.tensao || eb.def.tensao || Na.tensaoFN.valor;
lb.aquecimento = kb.aquecimento != null ? !!kb.aquecimento : W.test(kb.id); lb.cemig = kb.grupoCemig || X[kb.id] || "b5";
lb.w = hb.potW || 0; lb.placa = !!(jb.potW || jb.tensao); lb.potNivel = kb.potNivel || ""; lb.potConfirmar = kb.confirmar || "";
lb.va = hb.pAr && hb.pAr.VA ? hb.pAr.VA : (lb.aquecimento ? lb.w : m(lb.w / Na.fpNaoAquecimento.valor));
lb.potPendente = !hb.potW;
if (lb.potPendente && kb.potW === "btu" && mb && mb.area > 0) {
var nb = Oa.potenciaAr(mb.area * Na.btuPorM2.valor);
if (nb) { lb.w = nb.W; lb.va = nb.VA; lb.potPendente = false; lb.potEstimada = true; }
}
lb.vaRegra = hb.potW && jb.potW ? jb.potW + " W (placa informada no parâmetro Potencia_W do aparelho" + (jb.tensao ? ", " + jb.tensao + " V" : "") + ")" + (lb.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92") : hb.potW ? (hb.pAr ? hb.pAr.VA + " VA (CEMIG ND-5.1 Tabela 9, " + hb.pAr.btuTabela + " BTU/h)" : lb.w + " W (" + (kb.v2 ? (kb.cemig || "sem fonte") + " [nível " + (kb.potNivel || "X") + "]" : "CEMIG ND-5.1 " + (kb.cemig || "Tabelas 8A/8B")) + ")" + (lb.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92")) : (lb.potEstimada ? lb.va + " VA ESTIMADOS (" + o(mb.area) + " m² × " + Na.btuPorM2.valor + " BTU/h, faixa de " + nb.btuTabela + " BTU/h da CEMIG ND-5.1 Tabela 9): informe a capacidade do aparelho" : "potência da placa pendente");
Ra.push(lb);
});
return Ra;
}
function $(Ka, La) {
var Ma = j(Ka && Ka.familias).filter(function (Ya) { return Ya && v(Ya.famId); });
var Na = Ma.filter(function (Ya) { return Ya.famId === s; })[0] || Ma[0];
if (!Na) return null;
var Oa = null; try { Oa = typeof La === "function" ? La(Na.famId, Na.tipoId, Na.inst) : null; } catch (Ya) { Oa = null; }
var Pa = (Oa && Oa.valores) || {}, Qa = k(Na.inst && Na.inst.Altura_montagem, k(Pa.Altura_montagem, 1.5)), Ra = k(Pa.Altura, 0.25), Sa = k(Pa.Largura, 0.2), Ta = k(Pa.Profundidade, 0.09);
var Ua = k(Na.rotY, 0), Va = [Math.sin(Ua), Math.cos(Ua)], Wa = [k(Na.x, 0) + Va[0] * Ta / 2, k(Na.y, 0) + Qa, k(Na.z, 0) + Va[1] * Ta / 2];
var Xa = null; try { Xa = Na.inst && Na.inst.Projeto_eletrico ? JSON.parse(Na.inst.Projeto_eletrico) : null; } catch (Ya) { Xa = null; }
return { id: String(Na.id), f: Na, p: Wa, topo: [Wa[0], Wa[1] + Ra / 2, Wa[2]], raio: Math.sqrt(Sa * Sa + Ra * Ra) / 2 + 0.15, u: [Math.cos(Ua), -Math.sin(Ua)], dir: Va,
y: k(Na.y, 0), hm: Qa, largura: Sa, altura: Ra, profundidade: Ta, projeto: Xa, existente: true, espacos: k(Pa.Disjuntores, null), material: l(Pa.Material_quadro) };
}
var aa = { circulacao: 0, sala_estar: 1, sala_jantar: 1, cozinha: 2, escritorio: 3, despensa: 3, generico: 3, dormitorio: 4, suite: 4 };
function ba(Ka, La, Ma, Na, Oa) {
var Pa = e(), Qa = d().criterios(), Ra = null, Sa = 0, Ta = 0, Ua = 0;
Na.forEach(function (db) { var eb = Math.max(1, db.va || 0); Sa += eb; Ta += db.caixaP[0] * eb; Ua += db.caixaP[2] * eb; });
var Va = Sa ? [Ta / Sa, Ua / Sa] : [0, 0], Wa = 0;
var Xa = 0.35, Ya = j(Ka.pontos).concat(j(Ka.caixas));
function Za(db) { return Ya.every(function (eb) { return !eb || !eb.p || eb.pav !== db.pav || q(db.P, eb.p) >= Xa; }); }
function _a(db) {
Ka.ambientes.forEach(function (eb) {
if (eb.pav !== Wa || aa[eb.tipo.id] == null || eb.cls.grupo === "externa" || eb.cls.grupo === "varanda") return;
var fb = Pa.candidatos(Ka, La, Ma, eb, Qa).map(function (gb) { gb.pav = eb.pav; return gb; });
fb.forEach(function (gb) {
if (db && !Za(gb)) return;
var hb = Oa.quadroAltura.valor, ib = [0, -0.15, 0.15].every(function (kb) {
var lb = { w: gb.w, t: gb.t + kb, P: [gb.P[0] + Math.cos(k(gb.w.rotY, 0)) * kb, gb.P[1] - Math.sin(k(gb.w.rotY, 0)) * kb], dir: gb.dir, pav: gb.pav };
return !Pa.verificar(Ka, Qa, lb, hb, {}) && !Pa.verificar(Ka, Qa, lb, hb + 0.15, {}) && !Pa.verificar(Ka, Qa, lb, hb - 0.15, {});
});
if (!ib) return;
var jb = aa[eb.tipo.id] * 3 + q(gb.P, Va);
if (!Ra || jb < Ra.sc - 1e-9) Ra = { sc: jb, c: gb, a: eb };
});
});
}
_a(true); if (!Ra) _a(false);
if (!Ra) return null;
var $a = Ra.c, ab = Ra.a, bb = 0.12, cb = 0.50;
return { id: null, novo: true, cand: $a, amb: ab.id, ambNome: ab.nome, p: [$a.P[0] - $a.dir[0] * bb / 2, k(ab.base, 0) + Oa.quadroAltura.valor, $a.P[1] - $a.dir[1] * bb / 2], topo: [$a.P[0] - $a.dir[0] * 0.03, k(ab.base, 0) + Oa.quadroAltura.valor + cb / 2, $a.P[1] - $a.dir[1] * 0.03],
raio: 0.5, u: [Math.cos(k($a.w.rotY, 0)), -Math.sin(k($a.w.rotY, 0))], dir: $a.dir, rotY: $a.rotY, y: k(ab.base, 0), hm: Oa.quadroAltura.valor, largura: 0.40, altura: cb, profundidade: bb,
regra: "térreo, no ambiente de menor restrição (circulação → sala → cozinha → demais → dormitório; nunca banheiro, área de serviço, varanda ou área externa), na parede livre (fora de vão, porta e móvel) mais perto do centro de carga, centro a " + o(Oa.quadroAltura.valor) + " m (critério RA; 6.5.4.8 pede fácil acesso)" };
}
function ca(Ka, La) {
var Ma = La.luzIbMax.valor * La.tensaoFN.valor + 1e-6, Na = La.luzPontosMax.valor;
function Oa(gb) { return gb.reduce(function (hb, ib) { return hb + ib.va; }, 0); }
function Pa(gb) { return Oa(gb) <= Ma && gb.reduce(function (hb, ib) { return hb + ib.n; }, 0) <= Na; }
if (!Ka.length) return [];
var Qa = Math.max(Math.ceil(Oa(Ka) / Ma - 1e-9), Math.ceil(Ka.reduce(function (gb, hb) { return gb + hb.n; }, 0) / Na - 1e-9), Ka.filter(function (gb) { return !gb.solta; }).length >= 4 ? La.luzCircuitosMin.valor : 1), Ra = [];
["social", "servico", "intimo"].forEach(function (gb) {
var hb = [];
Ka.forEach(function (ib) { if (ib.setor !== gb) return; var jb = hb.filter(function (kb) { return Pa(kb.concat([ib])); })[0]; if (jb) jb.push(ib); else hb.push([ib]); });
Ra = Ra.concat(hb);
});
function Sa(gb) { var hb = {}; gb.forEach(function (ib) { hb[ib.setor] = 1; }); return Object.keys(hb).length > 1 && hb.intimo ? 1.25 : 1; }
while (Ra.length > Qa) {
var Ta = null;
for (var Ua = 0; Ua < Ra.length; Ua++) for (var Va = Ua + 1; Va < Ra.length; Va++) { var Wa = Ra[Ua].concat(Ra[Va]); if (Pa(Wa) && (!Ta || Oa(Wa) * Sa(Wa) < Ta.k - 1e-9)) Ta = { i: Ua, j: Va, k: Oa(Wa) * Sa(Wa), s: Wa }; }
if (!Ta) break;
Ra[Ta.i] = Ta.s; Ra.splice(Ta.j, 1);
}
while (Ra.length < Qa) {
var Xa = -1; Ra.forEach(function (gb, hb) { if (gb.length > 1 && (Xa < 0 || Oa(gb) > Oa(Ra[Xa]))) Xa = hb; });
if (Xa < 0) break;
var Ya = Ra[Xa], Za = 1, _a = Infinity;
for (var $a = 1; $a < Ya.length; $a++) { var ab = Math.abs(Oa(Ya.slice(0, $a)) - Oa(Ya.slice($a))); if (ab < _a - 1e-9) { _a = ab; Za = $a; } }
Ra.splice(Xa, 1, Ya.slice(0, Za), Ya.slice(Za));
}
for (var bb = 0; bb < 10 && Ra.length > 1; bb++) {
Ra.sort(function (gb, hb) { return Oa(hb) - Oa(gb); });
var cb = Ra[0], db = Ra[Ra.length - 1], eb = Oa(cb) / Math.max(1, Oa(db)), fb = null; if (eb <= La.luzEquilibrio.valor + 1e-9 || cb.length < 2) break;
cb.forEach(function (gb) { var hb = db.concat([gb]), ib = Oa(cb) - gb.va, jb = Oa(hb), kb = Math.max(ib, jb) / Math.max(1, Math.min(ib, jb)); if (Pa(hb) && kb < eb - 0.05 && (!fb || kb < fb.k)) fb = { k: kb, u: gb }; });
if (!fb) break;
cb.splice(cb.indexOf(fb.u), 1); db.push(fb.u);
}
return Ra.sort(function (gb, hb) { return Ka.indexOf(gb[0]) - Ka.indexOf(hb[0]); });
}
function da(Ka, La, Ma) {
var Na = {}, Oa = [];
function Pa(Qa, Ra) { return Qa.reduce(function (Sa, Ta) { var Ua = Ra[Ta]; return Sa + (Ua && Ua.kind === "luz" ? Ua.va : 0); }, 0); }
j(Ka).forEach(function (Qa) { if (Qa.tipo !== "luz") return; var Ra = Qa.pontos.map(function (Sa) { return La[Sa]; }).filter(function (Sa) { return Sa && Sa.kind === "luz"; })[0]; if (Ra) (Na[Ra.pavLuz] = Na[Ra.pavLuz] || []).push(Qa); });
Object.keys(Na).sort().forEach(function (Qa) {
var Ra = Na[Qa]; if (Ra.length < 2) return;
var Sa = Ra.map(function (Ya) { return Pa(Ya.pontos, La); }), Ta = Math.max.apply(null, Sa), Ua = Math.min.apply(null, Sa), Va = [], Wa = {};
Object.keys(La).forEach(function (Ya) { var Za = La[Ya]; if (Za.kind !== "luz" || String(Za.pavLuz) !== Qa) return; var _a = {}; Object.keys(Za).forEach(function ($a) { _a[$a] = Za[$a]; }); _a.circManual = ""; Va.push(_a); Wa[Ya] = _a; });
var Xa = ga(Va, null, Ma, null).circuitos.map(function (Ya) { return Pa(Ya.pontos, Wa); });
Oa.push({ pav: Qa, circuitos: Ra.map(function (Ya) { return Ya.id; }), maior: m(Ta), menor: m(Ua), razao: m(Ta / Math.max(1, Ua)), razaoNova: m(Math.max.apply(null, Xa) / Math.max(1, Math.min.apply(null, Xa))), novos: Xa.map(m) });
});
return Oa;
}
function ea(Ka) { return Ka.grupo === "cozinha_servico" ? "tug-amb-" + Ka.amb : (Ka.grupo === "banheiro" ? "tug-banho-" + Ka.pav : (Ka.grupo === "externa" || Ka.grupo === "varanda" ? "tug-ext-" + Ka.pav : "tug-geral-" + Ka.pav)); }
function fa(Ka, La) { return La.divisaoPorUso.valor >= 1 && Ka.kind === "tue" && !Ka.direta && !Ka.potPendente && !Ka.potEstimada && Ka.va > 0 && Math.abs(k(Ka.tensao, 0) - La.tensaoFN.valor) <= 1 && Ka.va / Ka.tensao <= d().criterios().correnteExclusivo.valor + 1e-9; }
function ga(Ka, La, Ma, Na) {
var Oa = [], Pa = {}, Qa = {}, Ra = [];
function Sa(jb, kb, lb, mb) { var nb = { id: jb, tipo: kb, chave: lb, nome: mb, pontos: [] }; Oa.push(nb); Pa[jb] = nb; return nb; }
var Ta = 0; function Ua() { Ta++; return "C" + Ta; }
j(La && La.circuitos).forEach(function (jb) { var kb = /^C(\d+)$/.exec(jb.id || ""); if (kb) Ta = Math.max(Ta, +kb[1]); });
Ka.forEach(function (jb) { var kb = /^C(\d+)$/.exec(jb.circManual || ""); if (kb) Ta = Math.max(Ta, +kb[1]); });
var Va = {}; Ka.forEach(function (jb) { Va[jb.id] = jb; });
j(La && La.circuitos).forEach(function (jb) {
var kb = Sa(jb.id, jb.tipo, jb.chave, jb.nome); kb.guardado = jb;
j(jb.pontos).forEach(function (lb) { if (Va[lb] && !Qa[lb]) { kb.pontos.push(lb); Qa[lb] = kb.id; } });
});
Ka.forEach(function (jb) {
if (!jb.circManual || Qa[jb.id] === jb.circManual) return;
if (Qa[jb.id]) { var kb = Pa[Qa[jb.id]]; kb.pontos.splice(kb.pontos.indexOf(jb.id), 1); }
var lb = Pa[jb.circManual] || Sa(jb.circManual, jb.kind === "tue" ? "tue" : (jb.kind === "tug" ? "tug" : "luz"), jb.kind === "tug" ? ea(jb) : (jb.kind === "tue" ? "tue-" + jb.id : "luz-" + jb.pav), "");
lb.pontos.push(jb.id); Qa[jb.id] = lb.id; lb.manual = true;
});
var Wa = Na && Na.p ? [Na.p[0], Na.p[2]] : [0, 0];
function Xa(jb) { return jb.slice().sort(function (kb, lb) { return q([kb.caixaP[0], kb.caixaP[2]], Wa) - q([lb.caixaP[0], lb.caixaP[2]], Wa) || (kb.id < lb.id ? -1 : 1); }); }
function Ya(jb, kb) {
var lb = jb.pontos.reduce(function (nb, ob) { return nb + (Va[ob] ? Va[ob].va : 0); }, 0) + kb.va;
if (jb.tipo === "tug") return lb / Ma.tensaoFN.valor <= Ma.tugIbMax.valor + 1e-9 && jb.pontos.length + 1 <= Ma.tugPontosMax.valor;
if (jb.tipo === "luz") { var mb = jb.pontos.filter(function (nb) { return Va[nb] && Va[nb].kind === "luz"; }).length + (kb.kind === "luz" ? 1 : 0); return lb / Ma.tensaoFN.valor <= Ma.luzIbMax.valor + 1e-9 && mb <= Ma.luzPontosMax.valor; }
return false;
}
var Za = Ka.filter(function (jb) { return !Qa[jb.id]; });
function _a(jb) { return jb.kind === "tug" || fa(jb, Ma); }
var $a = {}; Ka.forEach(function (jb) { if (jb.grupo === "banheiro" && _a(jb)) ($a[jb.pav] = $a[jb.pav] || {})[jb.amb] = 1; });
function ab(jb) {
var kb = ea(jb);
if (Ma.divisaoPorUso.valor < 1 || jb.grupo !== "banheiro" || Object.keys($a[jb.pav] || {}).length > 1 || Oa.some(function (lb) { return lb.chave === kb; })) return kb;
return "tug-geral-" + jb.pav;
}
function bb(jb) {
var kb = jb.reduce(function (ob, pb) { return ob + pb.va; }, 0), lb = Math.max(2, Math.ceil(kb / Ma.tensaoFN.valor / Ma.tugIbMax.valor - 1e-9), Math.ceil(jb.length / Ma.tugPontosMax.valor - 1e-9));
for (; lb < jb.length; lb++) {
var mb = []; for (var nb = 0; nb < lb; nb++) mb.push({ va: 0, L: [] });
jb.slice().sort(function (ob, pb) { return pb.va - ob.va || (ob.id < pb.id ? -1 : 1); }).forEach(function (ob) { mb.sort(function (pb, qb) { return pb.va - qb.va || pb.L.length - qb.L.length; }); mb[0].va += ob.va; mb[0].L.push(ob); });
if (mb.every(function (ob) { return ob.va / Ma.tensaoFN.valor <= Ma.tugIbMax.valor + 1e-9 && ob.L.length <= Ma.tugPontosMax.valor; })) return mb.map(function (ob) { return ob.L; });
}
return null;
}
Xa(Za.filter(function (jb) { return jb.kind === "tue" && !fa(jb, Ma); })).forEach(function (jb) { var kb = Sa(Ua(), "tue", "tue-" + jb.id, ""); kb.pontos.push(jb.id); Qa[jb.id] = kb.id; });
function cb(jb, kb) {
var lb = jb.pontos.reduce(function (nb, ob) { return nb + (Va[ob] ? Va[ob].va : 0); }, 0) + kb.reduce(function (nb, ob) { return nb + ob.va; }, 0);
if (jb.tipo === "tug") return lb / Ma.tensaoFN.valor <= Ma.tugIbMax.valor + 1e-9 && jb.pontos.length + kb.length <= Ma.tugPontosMax.valor;
var mb = jb.pontos.filter(function (nb) { return Va[nb] && Va[nb].kind === "luz"; }).length + kb.filter(function (nb) { return nb.kind === "luz"; }).length;
return lb / Ma.tensaoFN.valor <= Ma.luzIbMax.valor + 1e-9 && mb <= Ma.luzPontosMax.valor;
}
function db(jb) { return jb.kind === "luz" && jb.ambLuz != null ? jb.ambLuz : jb.amb; }
function eb(jb) { var kb = {}, lb = []; jb.forEach(function (mb) { var nb = db(mb); if (!kb[nb]) { kb[nb] = []; lb.push(nb); } kb[nb].push(mb); }); return lb.map(function (mb) { return kb[mb]; }); }
function fb(jb, kb) {
eb(Xa(Za.filter(function (lb) { return (jb === "luz" ? lb.kind === "luz" : _a(lb)) && !Qa[lb.id]; }))).forEach(function (lb) {
var mb = kb(lb[0]), nb = db(lb[0]);
var ob = Oa.filter(function (sb) { return sb.tipo === jb && sb.chave === mb && sb.pontos.some(function (tb) { return Va[tb] && db(Va[tb]) === nb && Va[tb].kind !== "interruptor"; }) && cb(sb, lb); })[0] ||
(jb === "luz" ? Oa.filter(function (sb) { return sb.tipo === jb && sb.chave === mb && cb(sb, lb) && sb.pontos.some(function (tb) { return Va[tb] && Va[tb].kind === "luz" && Va[tb].setor === lb[0].setor; }); })[0] : null) ||
Oa.filter(function (sb) { return sb.tipo === jb && sb.chave === mb && cb(sb, lb); })[0];
var pb = !ob && jb === "tug" && Ma.divisaoPorUso.valor >= 1 && /^tug-amb-/.test(mb) ? bb(lb) : null;
if (pb && !cb({ tipo: "tug", pontos: [] }, lb)) { pb.forEach(function (sb) { var tb = Sa(Ua(), jb, mb, ""); sb.forEach(function (ub) { tb.pontos.push(ub.id); Qa[ub.id] = tb.id; }); }); return; }
if (!ob) { var qb = Sa(Ua(), jb, mb, ""); if (cb(qb, lb)) ob = qb; else {
var rb = qb; lb.forEach(function (sb) { if (!Ya(rb, sb)) rb = Sa(Ua(), jb, mb, ""); rb.pontos.push(sb.id); Qa[sb.id] = rb.id; }); return; } }
lb.forEach(function (sb) { ob.pontos.push(sb.id); Qa[sb.id] = ob.id; });
});
}
fb("tug", ab);
var gb = {}; Oa.forEach(function (jb) { if (jb.tipo === "luz") gb[jb.chave] = 1; });
var hb = {}; Xa(Za.filter(function (jb) { return jb.kind === "luz" && !Qa[jb.id] && !gb["luz-" + jb.pavLuz]; })).forEach(function (jb) { (hb[jb.pavLuz] = hb[jb.pavLuz] || []).push(jb); });
Object.keys(hb).sort().forEach(function (jb) {
var kb = eb(hb[jb]).map(function (lb) { return { pontos: lb, setor: lb[0].setor || "social", solta: lb[0].ambLuz == null, n: lb.length, va: lb.reduce(function (mb, nb) { return mb + nb.va; }, 0) }; });
kb = kb.filter(function (lb) { return lb.n <= Ma.luzPontosMax.valor && lb.va <= Ma.luzIbMax.valor * Ma.tensaoFN.valor + 1e-6; });
ca(kb, Ma).forEach(function (lb) { var mb = Sa(Ua(), "luz", "luz-" + jb, ""); lb.forEach(function (nb) { nb.pontos.forEach(function (ob) { mb.pontos.push(ob.id); Qa[ob.id] = mb.id; }); }); });
});
fb("luz", function (jb) { return "luz-" + jb.pavLuz; });
Za.filter(function (jb) { return jb.kind === "interruptor" && !Qa[jb.id]; }).forEach(function (jb) {
var kb = Oa.filter(function (lb) { return lb.tipo === "luz" && lb.pontos.some(function (mb) { return Va[mb] && Va[mb].kind === "luz" && Va[mb].amb === jb.amb; }); })[0];
if (!kb) { Ra.push("Interruptor " + jb.id + " sem luminária no ambiente: ficou fora dos circuitos."); return; }
kb.pontos.push(jb.id); Qa[jb.id] = kb.id;
});
Oa = Oa.filter(function (jb) { return jb.pontos.length; });
Oa.forEach(function (jb) {
var kb = jb.pontos.map(function (nb) { return Va[nb]; }).filter(Boolean), lb = [];
kb.forEach(function (nb) { if (nb.ambNome && lb.indexOf(nb.ambNome) < 0) lb.push(nb.ambNome); });
var mb = jb.tipo === "tue" ? (kb[0].aparelhoNome || "Uso específico") + (kb[0].ambNome ? " — " + kb[0].ambNome : "") : (jb.tipo === "luz" ? "Iluminação" : "Tomadas") + (lb.length ? " — " + lb.join(", ") : "");
if (!jb.nome) { jb.nome = mb; jb.nomeNovo = true; }
});
var ib = {}; Oa.forEach(function (jb) { if (jb.nomeNovo) (ib[jb.nome] = ib[jb.nome] || []).push(jb); });
Object.keys(ib).forEach(function (jb) { if (ib[jb].length > 1) ib[jb].forEach(function (kb, lb) { kb.nome = jb + " (" + (lb + 1) + ")"; }); });
Oa.forEach(function (jb) { delete jb.nomeNovo; });
return { circuitos: Oa, ondeEsta: Qa, avisos: Ra };
}
function ha(Ka, La) {
var Ma = c(), Na = Ma.CEMIG, Oa = 0, Pa = { b1: [], b3: [], b4: [], b5: [], c: [], d: [] }, Qa = [], Ra = false;
Ka.forEach(function (kb) {
if (kb.kind === "luz" || kb.kind === "tug") Oa += kb.va;
if (kb.kind === "tue") { Pa[kb.cemig || "b5"].push(kb); if (kb.tensao > La.tensaoFN.valor + 1) Ra = true; }
});
var Sa = Oa / 1000, Ta = Ma.fdTabela10(Sa), Ua = Sa * Ta / La.fpNaoAquecimento.valor;
function Va(kb, lb) { if (!kb.length) return 0; var mb = kb.reduce(function (nb, ob) { return nb + ob.w / 1000; }, 0); return mb * Ma.fdTabela13(kb.length) / (lb ? 1 : La.fpNaoAquecimento.valor); }
var Wa = Va(Pa.b1, true), Xa = Va(Pa.b4, false), Ya = Va(Pa.b5, false);
var Za = Pa.b3.filter(function (kb) { return kb.w <= 3500; }), _a = Pa.b3.filter(function (kb) { return kb.w > 3500; });
var $a = (Za.length ? Za.reduce(function (kb, lb) { return kb + lb.w / 1000; }, 0) * Ma.fdTabela12(Za.length, false) : 0) + (_a.length ? _a.reduce(function (kb, lb) { return kb + lb.w / 1000; }, 0) * Ma.fdTabela12(_a.length, true) : 0);
var ab = Pa.c.length ? Pa.c.reduce(function (kb, lb) { return kb + lb.va / 1000; }, 0) * Ma.fdTabela13(Pa.c.length) : 0;
var bb = Pa.d.reduce(function (kb, lb) { return kb + lb.w / 1000 / La.fpNaoAquecimento.valor; }, 0);
if (Pa.d.length) Qa.push("Motores (" + Pa.d.map(function (kb) { return kb.aparelhoNome; }).join(", ") + "): a demanda das Tabelas 14 e 15 da ND-5.1 não foi transcrita — entrou 100 % da potência (conservador) — conferir.");
var cb = Ka.filter(function (kb) { return kb.kind === "tue"; }).reduce(function (kb, lb) { return kb + lb.w / 1000; }, 0);
var db = Sa + cb, eb = Ua + Wa + $a + Xa + Ya + ab + bb;
var fb = o(db) + " kVA (somado como kW, a favor da segurança; fator de potência não aplicado — o RT pode reduzir)";
var gb, hb = null, ib;
if (db <= Na.tipos.A.ate_kW + 1e-9 && !Ra) { gb = "A"; ib = "carga instalada " + fb + " ≤ 8 kW, sem aparelho em 220 V (" + Na.tipos.A.item + ")"; }
else if (db <= Na.tipos.B.ate_kW + 1e-9) { gb = "B"; ib = "carga instalada " + fb + " ≤ 16 kW" + (Ra && db <= 8 ? " (aparelho em 220 V pede 2 fases)" : "") + " (" + Na.tipos.B.item + ")"; }
else if (db <= Na.tipos.C.ate_kW + 1e-9 && eb <= Na.tipos.C.demandaAte_kVA + 1e-9) { gb = "C"; ib = "carga instalada " + fb + " acima de 16 kW e até 75 kW, demanda " + o(eb) + " kVA ≤ 75 kVA (" + Na.tipos.C.item + ")"; }
else { gb = null; ib = "carga instalada " + fb + " / demanda " + o(eb) + " kVA acima do tipo C: medição indireta (ND-5.1 Tabela 4, não transcrita) — pendência"; Qa.push("Fornecimento acima do tipo C da ND-5.1: " + ib + "."); }
if (gb === "A") hb = Na.tabela1.dados[0]; else if (gb === "B") hb = Na.tabela1.dados[1];
else if (gb === "C") Na.tabela2.dados.forEach(function (kb) { if (!hb && eb <= kb[2] + 1e-9) hb = kb; });
var jb = hb ? { faixa: hb[0], fios: hb[3], fases: hb[4], disjuntor_A: hb[5], condutor_mm2: hb[6], eletrodutoPVC_mm: hb[7], eletrodutoAco_mm: hb[8], aterramento_mm2: hb[9], hastes: hb[10], pe_mm2: hb[11],
tabela: gb === "C" ? Na.tabela2.item : Na.tabela1.item } : null;
return { cargaInstaladaTexto: fb, cargaInstalada_kW: m(db), luzTomadas_kW: m(Sa), fdLuzTomadas: Ta, a: m(Ua), b1: m(Wa), b3: m($a), b4: m(Xa), b5: m(Ya), c: m(ab), d: m(bb), demanda_kVA: m(eb),
tipo: gb, motivoTipo: ib, entrada: jb, tem220: Ra, pendencias: Qa,
fonte: Na.fonte + ", " + Na.demanda.item + " (" + Na.demanda.formula + "; " + Na.tabela10.item + ", " + Na.tabela12.item + ", " + Na.tabela13.item + ")",
grupos: { b1: Pa.b1.length, b3: Pa.b3.length, b4: Pa.b4.length, b5: Pa.b5.length, c: Pa.c.length, d: Pa.d.length } };
}
function ia(Ka, La, Ma, Na, Oa, Pa) {
var Qa = Pa.drCircuitosMax.valor, Ra = Object.keys(La), Sa = 1.02 * Math.max.apply(null, Ra.map(function (Xa) { return La[Xa]; }));
function Ta(Xa, Ya) { return Ka.filter(function (Za) { return Za.fases === Xa && !!Oa(Za) === Ya; }); }
function Ua(Xa) { return !Na[Xa.id]; }
for (var Va = 0; Va < 6; Va++) {
var Wa = null;
Ra.forEach(function (Xa) { Ra.forEach(function (Ya) {
if (Xa === Ya) return; var Za = Ta(Xa, true), _a = Za.length, $a = Ta(Ya, true).length;
for (var ab = 1; ab <= Qa && ab <= _a; ab++) {
if (Math.ceil((_a - ab) / Qa) + Math.ceil(($a + ab) / Qa) >= Math.ceil(_a / Qa) + Math.ceil($a / Qa)) continue;
var bb = Za.filter(Ua), cb = Ta(Ya, false).filter(Ua), db = [], eb = 0;
for (var fb = 0; fb < ab && bb.length; fb++) {
var gb = null; bb.forEach(function (ib) { [null].concat(cb).forEach(function (jb) { var kb = eb + Ma(ib) - (jb ? Ma(jb) : 0), lb = Math.max(La[Xa] - kb, La[Ya] + kb); if (!gb || lb < gb.s - 1e-9) gb = { s: lb, x: ib, y: jb, m: kb }; }); });
db.push(gb); eb = gb.m; bb.splice(bb.indexOf(gb.x), 1); if (gb.y) cb.splice(cb.indexOf(gb.y), 1);
}
if (db.length < ab) continue; var hb = Math.max(La[Xa] - eb, La[Ya] + eb);
if (hb <= Sa + 1e-6 && (!Wa || hb < Wa.pico - 1e-9)) Wa = { f: Xa, g: Ya, tr: db, d: eb, pico: hb };
}
}); });
if (!Wa) return;
Wa.tr.forEach(function (Xa) { Xa.x.fases = Wa.g; if (Xa.y) Xa.y.fases = Wa.f; }); La[Wa.f] -= Wa.d; La[Wa.g] += Wa.d;
}
}
function ja(Ka, La, Ma, Na, Oa) {
var Pa = Ma === "C" ? ["A", "B", "C"] : (Ma === "B" ? ["A", "B"] : ["A"]), Qa = {}; Pa.forEach(function (Va) { Qa[Va] = 0; });
function Ra(Va) { return Va && Va.split("").every(function (Wa) { return Pa.indexOf(Wa) >= 0; }); }
function Sa(Va) { return Va.pontos.reduce(function (Wa, Xa) { return Wa + (La[Xa] ? La[Xa].va : 0); }, 0); }
var Ta = Ka.slice().sort(function (Va, Wa) { return Sa(Wa) - Sa(Va) || (Va.id < Wa.id ? -1 : 1); });
Ta.forEach(function (Va) { var Wa = Va.guardado; if (Wa && Ra(Wa.fases) && (Wa.fases.length === 2) === (Va.tensao > Na.tensaoFN.valor + 1)) { Va.fases = Wa.fases; Va.fases.split("").forEach(function (Xa) { Qa[Xa] += Sa(Va) / Va.fases.length; }); } });
var Ua = {}; Ta.forEach(function (Va) { if (Va.fases) Ua[Va.id] = 1; });
Ta.forEach(function (Va) {
if (Va.fases) return;
if (Va.tensao > Na.tensaoFN.valor + 1) {
if (Pa.length < 2) { Va.fases = null; return; }
var Wa = Pa.length === 3 ? ["AB", "BC", "CA"] : ["AB"], Xa = Wa.sort(function (Za, _a) { return (Qa[Za[0]] + Qa[Za[1]]) - (Qa[_a[0]] + Qa[_a[1]]); })[0];
Va.fases = Xa; Qa[Xa[0]] += Sa(Va) / 2; Qa[Xa[1]] += Sa(Va) / 2;
} else { var Ya = Pa.slice().sort(function (Za, _a) { return Qa[Za] - Qa[_a]; })[0]; Va.fases = Ya; Qa[Ya] += Sa(Va); }
});
if (Oa && Pa.length > 1) ia(Ta, Qa, Sa, Ua, Oa, Na);
return { fases: Pa, carga: Qa };
}
function ka(Ka, La, Ma) {
var Na = {};
function Oa(Sa, Ta, Ua) { var Va = Na[Sa] || (Na[Sa] = { F: 0, N: 0, PE: 0, R: 0 }); Va[Ta] = Math.max(Va[Ta], Ua); }
var Pa = Ka.pontos.map(function (Sa) { return La[Sa]; }).filter(Boolean);
if (Ka.tipo !== "luz") {
Pa.forEach(function (Sa) { var Ta = Ma[Sa.id]; if (!Ta) return; Ta.trechos.forEach(function (Ua) { Oa(Ua, "F", Ka.fases && Ka.fases.length === 2 ? 2 : 1); if (!(Ka.fases && Ka.fases.length === 2)) Oa(Ua, "N", 1); Oa(Ua, "PE", 1); }); });
return Na;
}
var Qa = {}, Ra = {};
Pa.forEach(function (Sa) {
var Ta = Ma[Sa.id]; if (!Ta) return;
Ta.trechos.forEach(function (Ua) { if (Sa.kind === "luz") Qa[Ua] = (Qa[Ua] || []).concat([Sa]); else Ra[Ua] = (Ra[Ua] || []).concat([Sa]); });
});
Object.keys(Qa).forEach(function (Sa) {
Oa(Sa, "F", 1); Oa(Sa, "N", 1); Oa(Sa, "PE", 1);
Qa[Sa].forEach(function (Ta) {
var Ua = Pa.filter(function (Va) { return Va.kind === "interruptor" && Va.amb === Ta.amb; });
if (Ua.length && Ua.every(function (Va) { var Wa = Ma[Va.id]; return !Wa || Wa.trechos.indexOf(Sa) < 0; })) Oa(Sa, "R", 1);
});
});
Object.keys(Ra).forEach(function (Sa) {
if (Qa[Sa]) return;
Oa(Sa, "F", 1); Oa(Sa, "R", Ra[Sa].some(function (Ta) { return Ta.paralelo; }) ? 2 : 1);
});
return Na;
}
function la(Ka) { return Ka.F + Ka.N + Ka.PE + Ka.R; }
function ma(Ka, La, Ma, Na, Oa) {
var Pa = c(), Qa = Ka.tensao, Ra = Ka.pontos.map(function (hb) { return La[hb]; }).filter(Boolean);
var Sa = Ra.reduce(function (hb, ib) { return hb + ib.va; }, 0), Ta = Sa / Qa;
var Ua = Ka.tipo === "luz" ? Pa.T47.iluminacao : Pa.T47.forca, Va = Pa.fatorTemperatura(Na.tempAmbiente.valor), Wa = Pa.fatorAgrupamento(Ma.nAgrup);
var Xa = Pa.QUEDA.terminal_pct, Ya = Pa.QUEDA.entregaSecundaria_pct - (Oa && Oa.dvAlim != null ? Oa.dvAlim : Na.quedaAlimentadorMax.valor), Za = Math.min(Xa, Ya);
function _a(hb) { var ib = Pa.r70(hb); return ib == null ? Infinity : 200 * (ib / 1000) * Ma.L * Ta / Qa; }
function $a(hb) { var ib = Pa.DISJUNTORES_A; for (var jb = 0; jb < ib.length; jb++) if (ib[jb] >= hb - 1e-9) return ib[jb]; return null; }
var ab = $a(Math.max(Ta, 0.01)), bb = null, cb = [];
if (ab == null) cb.push("corrente de projeto " + o(Ta) + " A acima do maior disjuntor DIN da SINAPI (50 A)");
var db = Ka.guardado;
function eb(hb, ib) {
var jb = Pa.iz(Ma.metodo.ref, 2, hb); if (jb == null || ib == null) return null;
var kb = jb * Va * Wa, lb = _a(hb);
return { S: hb, In: ib, iz: jb, izc: m(kb), dv: m(lb), ok: hb >= Ua - 1e-9 && Ta <= ib + 1e-9 && ib <= kb + 1e-9 && lb <= Za + 1e-9 };
}
if (db && db.secao && db.disjuntor) { var fb = eb(Number(db.secao), Number(db.disjuntor)); if (fb && fb.ok && (!ab || fb.In >= ab)) { bb = fb; bb.mantido = true; } }
if (!bb && ab != null) Pa.SECOES.forEach(function (hb) { if (bb || hb < Ua - 1e-9) return; var ib = eb(hb, ab); if (ib && ib.ok) bb = ib; });
if (!bb) {
var gb = eb(16, ab || 50); bb = gb || { S: 16, In: ab || 50, iz: null, izc: null, dv: null };
bb.ok = false;
if (ab != null) cb.push("nenhuma seção até 16 mm² atende Iz e a queda de tensão (" + (gb ? "16 mm²: Iz corrigida " + o(gb.izc) + " A, ΔV " + o(gb.dv) + " %" : "") + ") — divida o circuito");
}
return { va: m(Sa), ib: m(Ta), V: Qa, secMin: Ua, ft: Va, fa: Wa, nAgrup: Ma.nAgrup, metodo: Ma.metodo, L: m(Ma.L), estimado: !!Ma.estimado,
secao: bb.S, In: bb.In, iz: bb.iz, izc: bb.izc, dv: bb.dv, limiteQueda: Za, ok: !!bb.ok, mantido: !!bb.mantido, pe: Pa.secaoPE(bb.S), motivos: cb };
}
function na(Ka, La, Ma) {
var Na = c(), Oa = {}; Ma.ambientes.forEach(function (Sa) { Oa[Sa.id] = Sa; });
var Pa = Ka.pontos.map(function (Sa) { return La[Sa]; }).filter(Boolean), Qa = [];
Pa.forEach(function (Sa) {
if (Sa.kind === "interruptor") return;
var Ta = Oa[Sa.amb], Ua = Sa.grupo, Va = Sa.tipoAmb, Wa = Ta ? k(Ta.pe, 2.6) : 2.6, Xa = Sa.kind === "luz" ? Math.min(k(Sa.h, Wa), Wa) : k(Sa.h, 0);
if (Ua === "banheiro" || (Ta && Ta.temBanho)) { Qa.push("a"); return; }
if ((Ua === "externa" || Ua === "varanda") && Sa.kind !== "luz") { Qa.push("b"); return; }
if (Ua === "cozinha_servico" || Va === "garagem") { if (Sa.kind === "luz" && Xa >= Na.DR.nota3_luzAltura_m - 1e-9) return; Qa.push("d"); }
});
var Ra = []; Qa.forEach(function (Sa) { if (Ra.indexOf(Sa) < 0) Ra.push(Sa); });
return Ra.sort();
}
function oa(Ka, La, Ma) {
var Na = c(), Oa = [], Pa = 0;
var Qa = {};
Ka.filter(function (Sa) { return Sa.dr && Sa.dr.length; }).forEach(function (Sa) { (Qa[Sa.fases || "?"] = Qa[Sa.fases || "?"] || []).push(Sa); });
function Ra(Sa, Ta, Ua) { var Va = Ma != null ? Math.min(Ta, Ma) : Ta; return Math.max(Sa, Ua, Va); }
Object.keys(Qa).sort().forEach(function (Sa) {
var Ta = null;
Qa[Sa].forEach(function (Ua) {
var Va = Ua.dim.ib, Wa = k(Ua.dim.In, 0);
function Xa(Ya) { var Za = Na.DR_A; for (var _a = 0; _a < Za.length; _a++) if (Za[_a] >= Ya - 1e-9) return Za[_a]; return null; }
if (Ta && Ta.circuitos.length < La.drCircuitosMax.valor && Xa(Ra(Ta.somaIb + Va, Ta.somaIn + Wa, Math.max(Ta.maxIn, Wa))) != null) {
Ta.circuitos.push(Ua.id); Ta.somaIb += Va; Ta.somaIn += Wa; Ta.maxIn = Math.max(Ta.maxIn, Wa); Ta.In = Xa(Ra(Ta.somaIb, Ta.somaIn, Ta.maxIn));
} else {
Ta = { id: "DR" + (++Pa), fases: Sa, polos: 2, circuitos: [Ua.id], somaIb: Va, somaIn: Wa, maxIn: Wa, In: Xa(Ra(Va, Wa, Wa)) };
Oa.push(Ta);
}
Ua.drId = Ta.id;
});
});
Oa.forEach(function (Sa) { Sa.somaIb = m(Sa.somaIb); Sa.sensibilidade_mA = 30; });
return Oa;
}
var pa = { A: "B", B: "C", C: "A" };
function qa(Ka, La) {
var Ma = 0, Na = 0;
j(Ka).forEach(function (Oa) {
var Pa = String(Oa && Oa.fases || ""), Qa = k(Oa && Oa.dim && Oa.dim.ib, 0); if (Pa.indexOf(La) < 0) return;
if (Pa.length === 2) { Ma += Qa * Math.sqrt(3) / 2; Na += (pa[La] === Pa.replace(La, "") ? 1 : -1) * Qa / 2; } else Ma += Qa;
});
return Math.sqrt(Ma * Ma + Na * Na);
}
function ra(Ka, La, Ma, Na) {
var Oa = c().GERAL_A, Pa = 0, Qa = 0, Ra = null;
j(La).forEach(function (Ta) {
var Ua = 0; j(Ka).forEach(function (Va) { if (Va.fases && Va.fases.indexOf(Ta) >= 0) Ua += Va.dim.ib; });
Pa = Math.max(Pa, Ua * Ma); Qa = Math.max(Qa, qa(Ka, Ta) * Ma);
});
Oa.forEach(function (Ta) { if (Ra == null && Ta >= Pa - 1e-9) Ra = Ta; });
if (Na && Ra != null && Ra > Na) {
var Sa = Oa.filter(function (Ta) { return Ta >= Qa - 1e-9 && Ta <= Na + 1e-9; });
if (Sa.length) return { In: Sa[Sa.length - 1], ib: Qa, vetorial: true, aritmetica: Pa, inAritmetica: Ra };
}
return { In: Ra, ib: Pa, vetorial: false };
}
function sa(Ka, La) {
var Ma = false;
for (var Na = 0, Oa = La.length - 1; Na < La.length; Oa = Na++) { var Pa = La[Na], Qa = La[Oa]; if ((Pa[1] > Ka[1]) !== (Qa[1] > Ka[1]) && Ka[0] < (Qa[0] - Pa[0]) * (Ka[1] - Pa[1]) / (Qa[1] - Pa[1] + 1e-15) + Pa[0]) Ma = !Ma; }
return Ma;
}
function ta(Ka, La) {
var Ma = j(Ka && Ka.pavimentos); if (!La || !La.p1 || !La.p2 || Ma.length < 2) return 0;
var Na = k(La.p1.y, 0), Oa = k(La.p2.y, 0), Pa = Math.min(Na, Oa), Qa = 0, Ra;
if (La.aplicacao === "piso") { for (Ra = 0; Ra < Ma.length; Ra++) if (Math.max(Na, Oa) >= k(Ma[Ra].cota, 0) - 0.3) Qa = Ra; return Qa; }
var Sa = [(k(La.p1.x, 0) + k(La.p2.x, 0)) / 2, (k(La.p1.z, 0) + k(La.p2.z, 0)) / 2], Ta = (Na + Oa) / 2, Ua = [], Va = null;
j(Ka.ambientes).forEach(function (Wa) {
var Xa = k(Wa.base, 0), Ya = Xa + k(Wa.pe, 2.6) + 0.6;
if (j(Wa.pts).length && Ta >= Xa - 0.3 && Ta <= Ya && sa(Sa, Wa.pts)) Ua.push(Wa);
});
Ua.forEach(function (Wa) { if (Ta >= k(Wa.base, 0) + 0.25 && (!Va || k(Wa.base, 0) > k(Va.base, 0))) Va = Wa; });
if (Va && Va.pav != null) return Va.pav;
for (Ra = 0; Ra < Ma.length; Ra++) if (Pa >= k(Ma[Ra].cota, 0) + 0.3) Qa = Ra;
return Qa;
}
function ua(Ka) {
var La = (Ka && Ka.leitura) || {}, Ma = j(La.pavimentos), Na = {}, Oa = {};
j(Ka && Ka.circuitos).forEach(function (Pa) { j(Pa.pontos).forEach(function (Qa) { Oa[Qa] = 1; }); });
j(Ka && Ka.pontos).forEach(function (Pa) { if (Oa[Pa.id]) Na[Pa.pav || 0] = 1; });
return Object.keys(Na).map(Number).sort(function (Pa, Qa) { return Pa - Qa; }).map(function (Pa) { return { k: Pa, nome: (Ma[Pa] && Ma[Pa].nome) || ("Pavimento " + (Pa + 1)), cota: k(Ma[Pa] && Ma[Pa].cota, 0) }; });
}
function va(Ka) {
Ka = Ka || {};
var La = c(), Ma = e(), Na = g(), Oa = P(Ka.criterios), Pa = Ka.estado, Qa = Ka.avaliarFam, Ra = [], Sa = [];
if (!La || !Ma || !Na) return { ok: false, motivo: "Motores elétricos não carregados (eletabelas.js, eleauto.js, eletracado.js).", criterios: Oa };
var Ta = Ma.leitura(Pa, Qa);
if (!Ta.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes e os pontos elétricos antes dos circuitos.", criterios: Oa };
var Ua = _(Pa, Qa, Ta, Oa), Va = {}; Ua.forEach(function (dc) { Va[dc.id] = dc; });
if (!Ua.some(function (dc) { return dc.kind !== "interruptor"; })) return { ok: false, motivo: "Não há pontos elétricos no modelo: rode \"Lançar pontos elétricos\" primeiro.", criterios: Oa, leitura: Ta, pontos: Ua };
var Wa = Ka.quadro || $(Pa, Qa), Xa = Wa && Wa.projeto ? Wa.projeto : (Ka.projetoBase || null);
if (!Wa) { Wa = ba(Ta, Pa, Qa, Ua, Oa); if (!Wa) Sa.push({ texto: "Não achei parede livre para o quadro (térreo, fora de banheiro/serviço/área externa): ponha o quadro à mão (Instalações › Quadro elétrico) e rode de novo." }); }
if (Wa && !Wa.ambNome && Wa.dir && Ta.ambDe) { var Ya = Ta.ambDe([Wa.p[0] + Wa.dir[0] * 0.3, Wa.p[2] + Wa.dir[1] * 0.3], 0), Za = Ta.ambientes.filter(function (dc) { return dc.id === Ya; })[0]; if (Za) { Wa.amb = Za.id; Wa.ambNome = Za.nome; } }
var _a = ga(Ua, Xa, Oa, Wa), $a = _a.circuitos; Ra = Ra.concat(_a.avisos);
$a.forEach(function (dc) { var ec = dc.pontos.map(function (fc) { return Va[fc]; }).filter(Boolean); dc.tensao = dc.tipo === "tue" && ec[0] ? ec[0].tensao : Oa.tensaoFN.valor; });
var ab = ha(Ua, Oa); ab.pendencias.forEach(function (dc) { Sa.push({ texto: dc }); });
var bb = ja($a, Va, ab.tipo || "C", Oa, function (dc) { return na(dc, Va, Ta).length > 0; });
$a.forEach(function (dc) { if (!dc.fases) Sa.push({ circuito: dc.id, texto: dc.id + " (" + dc.nome + "): aparelho em 220 V num fornecimento de 1 fase — o tipo de fornecimento precisa de 2 fases." }); });
Ua.forEach(function (dc) { if (dc.potEstimada) Sa.push({ texto: dc.aparelhoNome + (dc.ambNome ? " (" + dc.ambNome + ")" : "") + ": sem a capacidade em BTU/h. Entrou " + dc.vaRegra + "." }); });
var cb = Ka.estadoRede || Pa, db = {}, eb = Xa && Xa.eletrodutos ? Xa.eletrodutos : {};
Object.keys(eb).forEach(function (dc) { db[dc] = j(eb[dc]).slice(); });
Object.keys(Ka.atribuicao || {}).forEach(function (dc) { db[dc] = j(Ka.atribuicao[dc]).slice(); });
var fb = Ua.map(function (dc) { return { id: dc.id, no: dc.caixaP, caixa: dc.caixa }; });
var gb = Na.grafo(cb, Wa && Wa.p ? { id: Wa.id || "QD", p: Wa.p, raio: Wa.raio, u: Wa.u, dir: Wa.dir, largura: Wa.largura, altura: Wa.altura } : null, fb), hb = {};
Object.keys(db).forEach(function (dc) { if (!gb.trechos[dc]) delete db[dc]; });
var ib = {}; Object.keys(gb.trechos || {}).forEach(function (dc) { if (gb.trechos[dc]) ib[dc] = ta(Ta, gb.trechos[dc]); });
var jb = {}; $a.forEach(function (dc) { jb[dc.id] = 1; });
Object.keys(db).forEach(function (dc) { db[dc] = db[dc].filter(function (ec) { return jb[ec]; }); if (!db[dc].length) delete db[dc]; });
var kb = Object.keys(db).length > 0;
$a.forEach(function (dc) {
var ec = Na.rotas(gb, { pontos: dc.pontos, permitido: function (hc) { var ic = db[hc]; return !ic || ic.indexOf(dc.id) >= 0; }, peso: function (hc) { return db[hc] || !kb ? 1 : 5; } });
Object.keys(ec).forEach(function (hc) { hb[hc] = ec[hc]; });
var fc = dc.pontos.filter(function (hc) { return !hb[hc]; });
if (fc.length) {
var gc = Na.rotas(gb, { pontos: fc });
Object.keys(gc).forEach(function (hc) { hb[hc] = gc[hc]; gc[hc].trechos.forEach(function (ic) { if (db[ic] && db[ic].indexOf(dc.id) < 0) db[ic].push(dc.id); }); });
}
});
var lb = {};
j(cb && cb.instalacoes && cb.instalacoes.ligacoes).forEach(function (dc) {
Object.keys((dc && dc.fiacao) || {}).forEach(function (ec) {
var fc = { F: 0, N: 0, PE: 0, R: 0 };
l(dc.fiacao[ec].c).split(" ").forEach(function (gc) { if (!gc) return; if (gc === "F") fc.F++; else if (gc === "N") fc.N++; else if (gc === "T") fc.PE++; else fc.R++; });
lb[ec] = { amb: dc.amb, cond: fc };
});
});
var mb = {}; $a.forEach(function (dc) {
dc.cond = ka(dc, Va, hb);
if (dc.tipo === "luz") {
var ec = {}; dc.pontos.forEach(function (fc) { var gc = Va[fc]; if (gc && gc.kind === "luz") ec[gc.amb] = 1; });
Object.keys(lb).forEach(function (fc) { var gc = lb[fc]; if (gc && ec[gc.amb] && gb.trechos[fc]) { dc.cond[fc] = r(gc.cond); dc.condLig = (dc.condLig || 0) + 1; } });
}
Object.keys(dc.cond).forEach(function (fc) { (mb[fc] = mb[fc] || []).push(dc.id); });
});
Object.keys(db).forEach(function (dc) { if (!(mb[dc] && mb[dc].length)) delete db[dc]; });
var nb = {}; Ta.ambientes.forEach(function (dc) { nb[dc.id] = dc; });
function ob(dc) { var ec = gb.trechos[dc]; return ec ? (ec.aplicacao || (Math.abs(k(ec.p1.y, 0) - k(ec.p2.y, 0)) > 0.3 ? "parede" : "laje")) : "laje"; }
$a.forEach(function (dc) {
var ec = dc.pontos.map(function (lc) { return Va[lc]; }).filter(Boolean), fc = 0, gc = null, hc = false, ic = [], jc = {}, kc = {};
ec.forEach(function (lc) {
var mc = hb[lc.id];
if (!mc) {
hc = true; ic.push(lc.id);
if (Wa && Wa.p) { var nc = nb[lc.amb], oc = nc ? k(nc.base, 0) + k(nc.pe, 2.6) : Wa.topo[1] + 1.2, pc = Math.abs(lc.caixaP[0] - Wa.p[0]) + Math.abs(lc.caixaP[2] - Wa.p[2]) + Math.abs(oc - Wa.topo[1]) + Math.abs(oc - lc.caixaP[1]); kc[lc.id] = m(pc); fc = Math.max(fc, pc); }
return;
}
fc = Math.max(fc, mc.comprimento);
mc.trechos.forEach(function (qc) { jc[qc] = 1; var rc = La.T33[ob(qc)] || La.T33.laje; if (!gc || La.ORDEM_METODO.indexOf(rc.ref) < La.ORDEM_METODO.indexOf(gc.ref)) gc = { ref: rc.ref, metodo: rc.metodo, apl: ob(qc), nivel: rc.nivel }; });
});
if (!gc) gc = { ref: La.T33.laje.ref, metodo: La.T33.laje.metodo, apl: "laje", nivel: "C", estimado: true };
dc.semRota = ic; dc.semRotaL = kc; dc.Lmax = fc; dc.metodoRef = gc; dc.estimado = hc; dc.trechosRota = Object.keys(jc);
dc.dr = na(dc, Va, Ta);
dc.polos = dc.fases && dc.fases.length === 2 ? 2 : 1;
});
function pb(dc, ec) { var fc = 1; dc.trechosRota.forEach(function (gc) { var hc = (mb[gc] || []).filter(function (ic) { return ic === dc.id || !ec[ic]; }).length; if (hc > fc) fc = hc; }); return fc; }
function qb(dc) {
var ec = {};
for (var fc = 0; fc < 5; fc++) {
$a.forEach(function (ic) { ic.dim = ma(ic, Va, { L: ic.Lmax, nAgrup: pb(ic, ec), metodo: ic.metodoRef, estimado: ic.estimado }, Oa, { dvAlim: dc }); });
var gc = {}, hc = true;
$a.forEach(function (ic) { if (ic.dim.izc && ic.dim.ib <= La.AGRUP30 * ic.dim.izc + 1e-9) gc[ic.id] = 1; });
$a.forEach(function (ic) { if (!!gc[ic.id] !== !!ec[ic.id]) hc = false; });
if (hc) break;
ec = gc;
}
$a.forEach(function (ic) { ic.dim.desprezado = !!ec[ic.id]; });
}
qb(null);
var rb = bb.fases.length;
var sb = Ua.reduce(function (dc, ec) { return dc + (ec.va || 0) / 1000; }, 0), tb = sb > 0 ? Math.min(1, ab.demanda_kVA / sb) : 1;
var ub = ra($a, bb.fases, tb, ab.entrada ? ab.entrada.disjuntor_A : null), vb = ub.ib;
var wb = ub.In;
var xb = { In: wb, polos: rb, ib: m(vb), fatorDemanda: m(tb), regra: "corrente de demanda da fase mais carregada = soma " + (ub.vetorial ? "VETORIAL " : "") + "das correntes de projeto da fase × (demanda ND-5.1 ÷ carga instalada)" +
(ub.vetorial ? " — cargas em " + Oa.tensaoFF.valor + " V a ±30°; a soma aritmética (" + o(ub.aritmetica) + " A) pediria " + ub.inAritmetica + " A" : "") + "; o disjuntor geral não passa do disjuntor da entrada (critério RA, seletividade)" };
if (ub.vetorial) { xb.vetorial = true; xb.aritmetica = m(ub.aritmetica); xb.inAritmetica = ub.inAritmetica; }
if (wb == null) Sa.push({ texto: "Disjuntor geral: " + o(vb) + " A por fase passa de 250 A — divida a instalação em mais de um quadro ou faça o projeto do quadro geral à parte." });
if (ab.entrada && wb != null && wb > ab.entrada.disjuntor_A) Sa.push({ texto: "Disjuntor geral de " + wb + " A acima do disjuntor da entrada CEMIG (" + ab.entrada.disjuntor_A + " A): reveja o fornecimento." });
var yb = { comprimento: Oa.alimentadorComprimento.valor, provisorio: !(Oa.alimentadorComprimento.alterado || Oa.alimentadorComprimento.informado), nCarr: rb === 1 ? 2 : 3, ref: "B1" }, zb = null;
if (!(Oa.alimentadorComprimento.alterado || Oa.alimentadorComprimento.informado) && Xa && Xa.alimentador && Xa.alimentador.informado && Number(Xa.alimentador.comprimento) > 0) {
yb.comprimento = Number(Xa.alimentador.comprimento); yb.provisorio = false; yb.informadoNoProjeto = true;
}
var Ab = b("ElePadrao", "./elepadrao.js"), Bb = Ab ? Ab.medir({ estado: Pa, quadro: Wa, avaliarFam: Qa }) : null;
if (Bb) {
var Cb = !!(Oa.alimentadorComprimento.alterado || Oa.alimentadorComprimento.informado), Db = yb.informadoNoProjeto && !Xa.alimentador.comPadrao, Eb = Cb || (yb.informadoNoProjeto && !Db), Fb = yb.comprimento;
yb.padrao = Bb; yb.tracado = Bb.tracado; yb.semDuto = Bb.semDuto; yb.trechos = Bb.estimado ? [] : Bb.trechos; yb.pedacos = Bb.pedacos;
if (!Eb) { yb.comprimento = Bb.comprimento; yb.provisorio = false; yb.origem = "modelo"; delete yb.informadoNoProjeto; }
if (Eb && Math.abs(Fb - Bb.comprimento) > Math.max(0.5, 0.05 * Bb.comprimento)) Ra.push("Alimentador: vale o comprimento informado (" + o(Fb) + " m); do padrão de entrada ao quadro o modelo mede " + o(Bb.comprimento) + " m. Para seguir o modelo, informe esse valor em Critérios dos circuitos.");
if (Db && Math.abs(Fb - Bb.comprimento) > 0.05) Ra.push("Alimentador: os " + o(Fb) + " m informados antes deram lugar à medida do modelo, do padrão de entrada ao quadro (" + o(Bb.comprimento) + " m).");
if (!Eb && Bb.estimado) Ra.push("Alimentador com " + o(Bb.comprimento) + " m ESTIMADOS em L do padrão de entrada ao quadro: puxe o eletroduto da saída do padrão até o quadro para medir pelo caminho.");
if (Bb.trechos.length && ab.entrada && Bb.dns[0] < ab.entrada.eletrodutoPVC_mm) Ra.push("Eletroduto do alimentador no modelo com DN " + Bb.dns[0] + ": a faixa " + ab.entrada.faixa + " da ND-5.1 usa DN " + ab.entrada.eletrodutoPVC_mm + ". Confira o diâmetro.");
if (Bb.quantos > 1) Ra.push("Há " + Bb.quantos + " padrões de entrada no modelo: o alimentador foi medido do que tem o menor caminho até o quadro.");
}
var Gb = Ab ? Ab.conselho(ab.entrada, Bb) : null; if (Gb && !Gb.ok) Sa.push({ chave: "padrao-menor", texto: Gb.texto + "." });
var Hb = {}; bb.fases.forEach(function (dc) { Hb[dc] = 0; });
$a.forEach(function (dc) { if (dc.fases && dc.fases.length === 1) Hb[dc.fases] += dc.dim.ib * tb; });
var Ib = { A: 0, B: -2 * Math.PI / 3, C: 2 * Math.PI / 3 }, Jb = 0, Kb = 0;
Object.keys(Hb).forEach(function (dc) { Jb += Hb[dc] * Math.cos(Ib[dc] || 0); Kb += Hb[dc] * Math.sin(Ib[dc] || 0); });
var Lb = Math.sqrt(Jb * Jb + Kb * Kb), Mb = rb === 1 ? 200 : 100 * (1 + (vb > 0 ? Math.min(1, Lb / vb) : 0));
yb.iNeutro = m(Lb); yb.kQueda = m(Mb);
La.T36.secoes.forEach(function (dc) { if (zb != null || wb == null) return; var ec = La.iz("B1", yb.nCarr, dc); var fc = Mb * (La.r70(dc) / 1000) * yb.comprimento * vb / Oa.tensaoFN.valor; if (ec != null && wb <= ec * La.fatorTemperatura(Oa.tempAmbiente.valor) + 1e-9 && fc <= Oa.quedaAlimentadorMax.valor + 1e-9) { zb = dc; yb.iz = ec; yb.dv = m(fc); } });
yb.secao = zb; yb.pe = zb != null ? La.secaoPE(zb) : null;
if (zb == null && wb != null) Sa.push({ texto: "Alimentador: nenhuma seção até 95 mm² atende o disjuntor geral de " + wb + " A e a queda de " + o(Oa.quedaAlimentadorMax.valor) + " % em " + o(yb.comprimento) + " m — confira a distância (Critérios dos circuitos) ou ponha o quadro mais perto do medidor." });
if (yb.provisorio) Ra.push("Alimentador medidor → quadro com " + o(yb.comprimento) + " m PROVISÓRIOS (critério RA): informe a distância real em Critérios dos circuitos." + (Gb && Gb.texto ? " " + Gb.texto + "." : ""));
qb(yb.dv != null ? yb.dv : Oa.quedaAlimentadorMax.valor);
var Nb = oa($a, Oa, xb.In);
Nb.forEach(function (dc) { if (dc.In == null) Sa.push({ texto: dc.id + ": a soma das correntes passa do maior DR bipolar da SINAPI (63 A) — divida o grupo." }); });
var Ob = F(Ka.criterios, Xa), Pb = Ob.v;
Oa.spda.valor = Pb;
if (Ob.gravado >= 0 && Ob.gravado !== Pb) Ra.push("SPDA: o quadro gravado diz \"" + D(Ob.gravado) + "\" e a resposta atual é \"" + D(Pb) + "\". Refaça Circuitos e quadro para atualizar o DPS do quadro.");
if (Ob.local >= 0 && Ob.local !== Pb) Ra.push("SPDA: neste aparelho a resposta era \"" + D(Ob.local) + "\", mas vale a gravada no quadro (\"" + D(Pb) + "\"), mais recente ou mais severa. Para mudar, responda de novo em Circuitos e quadro.");
var Qb = Pb > 0, Rb = rb + 1, Sb = Qb ? G(Pb, Rb) : null, Tb = "Uc ≥ 1,1 Uo = " + o(La.DPS.ucTNS.fasePE * Oa.tensaoFN.valor) + " V → 175 V (Tabela 49)";
var Ub = "linha da CEMIG aérea (ND-5.1) + região AQ2 adotada (" + Oa.dpsAQ2.fonte + "): DPS no quadro, um por fase (F-PE) e um neutro-PE (critério RA para o esquema TN-S); " + Tb + "; In 20 kA ≥ 5 kA por modo e ≥ " + (rb === 3 ? "20" : "10") + " kA no N-PE (6.3.5.2.4 d)";
var Vb = Pb === 6 ? "a análise de risco pede DPS classe I (informado)" : "a edificação tem SPDA" + (Pb === 5 ? " de nível não sabido (adotado o nível I)" : (Pb === 3 ? " de nível III ou IV" : " de nível " + (Pb === 1 ? "I" : "II"))) + " (informado)";
var Wb = { exigido: Qb || Oa.dpsAQ2.valor >= 1, quantidade: rb + 1, uc_V: 175, uo: Oa.tensaoFN.valor, ucMin_V: m(La.DPS.ucTNS.fasePE * Oa.tensaoFN.valor), in_kA: Qb ? null : 20, iimp_kA: Sb, classe: Qb ? "I" : "II", spda: Pb, spdaGravado: Ob.gravado,
regra: Qb ? Vb + ": DPS classe I na entrada da linha de energia (NBR 5419-4:2026, C.1.7), um por condutor (F-PE e N-PE); " + Tb + "; Iimp ≥ " + o(Sb) + " kA (10/350) em cada um" + (Pb === 6 ? " (mínimo; confirme o valor na análise de risco)" : " (NBR 5419-1:2026, E.2: metade da corrente do raio nos " + Rb + " condutores da linha, sem contar outras entradas metálicas; mínimo 12,5 kA)") + "; condutores de ligação do DPS em cobre ≥ 16 mm² (NBR 5419-4:2026, Tabela 1), o mais curtos possível (de preferência até 0,5 m no total)"
: Ub + (Pb === 0 ? ". Informado: sem SPDA" : ". SPDA não informado: com para-raios o DPS da entrada tem de ser classe I") };
Wb.nome = "DPS classe " + Wb.classe + " " + (Qb ? "Iimp ≥ " + o(Sb) + " kA" : "20 kA") + " 175 V";
if (Pb < 0) Sa.push({ texto: "DPS: informe se a edificação tem SPDA (para-raios), na janela Circuitos e quadro. " + (Wb.exigido ? "O quadro está com DPS classe II" : "O quadro está sem DPS") + "; com SPDA o DPS classe I na entrada é obrigatório (NBR 5419-4:2026, C.1.7)." });
if (Qb) {
Ra.push("DPS classe I: confirme no produto escolhido a largura (módulos no quadro) e a proteção a montante que o fabricante pede. A SINAPI não tem composição de DPS classe I: cote.");
if (yb.comprimento > 10) Ra.push("O quadro fica a " + o(yb.comprimento) + " m do medidor" + (yb.provisorio ? " (PROVISÓRIO)" : "") + ": o DPS classe I vai no ponto de entrada da linha, junto ao barramento de equipotencialização; no quadro, avalie um DPS classe II coordenado (não orçado).");
}
var Xb = $a.length, Yb = La.reserva(Xb), Zb = $a.reduce(function (dc, ec) { return dc + ec.polos; }, 0) + Nb.length * 2 + (Wb.exigido ? Wb.quantidade : 0) + rb + Yb;
var _b = null; La.SINAPI.quadro.forEach(function (dc) { if (!_b && dc[0] >= Zb) _b = { espacos: dc[0], material: dc[1], instalacao: dc[2], corrente: dc[3], codigo: dc[4] }; });
if (!_b && !(Wa && Wa.existente && k(Wa.espacos, 0) >= Zb)) Sa.push({ texto: "O quadro precisaria de " + Zb + " espaços: acima do maior da SINAPI (48) — divida em dois quadros." });
var $b = {};
Object.keys(mb).forEach(function (dc) {
var ec = 0, fc = 0, gc = mb[dc];
gc.forEach(function (jc) { var kc = $a.filter(function (mc) { return mc.id === jc; })[0]; var lc = kc.cond[dc]; ec += la(lc); fc = Math.max(fc, kc.dim.secao); });
var hc = La.dnMinimo(ec, fc), ic = gb.trechos[dc];
$b[dc] = { circuitos: gc.slice(), condutores: ec, secaoMaior: fc, dnMinimo: hc, dn: ic ? k(ic.dn, 25) : null, lotado: hc == null || (ic && k(ic.dn, 25) < hc), auto: /^elec-/.test(dc) };
});
var ac = { versao: 1, norma: La.NORMA.citar, tipoFornecimento: ab.tipo, faixa: ab.entrada ? ab.entrada.faixa : null,
circuitos: $a.map(function (dc) { return { id: dc.id, nome: dc.nome, tipo: dc.tipo, chave: dc.chave, tensao: dc.tensao, fases: dc.fases, pontos: dc.pontos.slice(), secao: dc.dim.secao, disjuntor: dc.dim.In, polos: dc.polos, dr: dc.drId || null }; }),
drs: Nb.map(function (dc) { return { id: dc.id, In: dc.In, polos: dc.polos, fases: dc.fases, circuitos: dc.circuitos.slice() }; }),
dps: !Wb.exigido ? null : (Qb ? { quantidade: Wb.quantidade, uc_V: Wb.uc_V, iimp_kA: Sb, classe: "I" } : { quantidade: Wb.quantidade, uc_V: Wb.uc_V, in_kA: Wb.in_kA }),
geral: { In: xb.In, polos: xb.polos }, alimentador: { secao: yb.secao, comprimento: yb.comprimento, informado: !yb.provisorio && yb.origem !== "modelo" }, eletrodutos: db };
if (Bb && ac.alimentador.informado) ac.alimentador.comPadrao = true;
if (Pb >= 0) ac.spda = { v: Pb, em: Ob.em };
if (Xa && Xa.tracado === "parede") ac.tracado = "parede";
if (Xa && Xa.tracadoPor === "custo") ac.tracadoPor = "custo";
$a.forEach(function (dc) { if (dc.dim.estimado) Ra.push(dc.id + " (" + dc.nome + "): " + dc.semRota.length + " ponto(s) sem eletroduto até o quadro — comprimento e agrupamento ESTIMADOS (trace os eletrodutos)."); });
var bc = { ok: true, leitura: Ta, pontos: Ua, existe: Va, circuitos: $a, quadro: Wa, fornecimento: ab, demanda: ab, fases: bb, geral: xb, alimentador: yb, drs: Nb, dps: Wb,
quadroModelo: _b, modulos: Zb, reserva: Yb, eletrodutos: $b, atribuicao: db, porTrecho: mb, pavTrecho: ib, rotas: hb, grafo: gb, projeto: ac, projetoGravado: Xa, pendencias: Sa, avisos: Ra, criterios: Oa };
var cc = Ka.caboCru ? null : h();
if (cc && cc.ajustar) { try { bc = cc.ajustar(bc).A; } catch (dc) { Ra.push("cabos (estimativa pela árvore mínima): " + (dc && dc.message ? dc.message : dc) + " — ficou um cabo do quadro a cada ponto sem eletroduto"); } }
bc.cabo1kv = {}; j(Pa.instalacoes && Pa.instalacoes.trechos).forEach(function (dc) { if (dc && dc.sistema === "eletrica" && /0,6\/1/.test(String(dc.cabo || ""))) bc.cabo1kv[dc.id] = 1; });
return bc;
}
function wa(Ka) {
var La = Ka && Ka.grafo; if (!La || La.noQD == null) return [];
function Ma(Pa) { var Qa = La.nos[Pa]; if (!Qa || Qa.tipo !== "ponta") return true; return La.adj[Pa].some(function (Ra) { return !Ra.trecho && La.nos[Ra.b] && La.nos[Ra.b].tipo !== "ponta"; }); }
function Na(Pa, Qa) { var Ra = 0; La.adj[Pa].forEach(function (Sa) { if (Sa.trecho === Qa) Ra++; }); return Ra >= 2; }
var Oa = {};
j(Ka.circuitos).forEach(function (Pa) {
var Qa = {};
Pa.pontos.forEach(function (Ra) {
var Sa = Ka.rotas && Ka.rotas[Ra]; if (!Sa || !Sa.passos) return;
var Ta = Sa.passos.filter(function (Ua) { return Ua.trecho; });
Ta.forEach(function (Ua, Va) {
(Qa[Ua.de] = Qa[Ua.de] || {})[Ua.trecho + "|" + Ua.para] = 1;
var Wa = Ta[Va - 1];
if (Wa && Wa.para === Ua.de && Wa.trecho !== Ua.trecho && (Na(Ua.de, Wa.trecho) || Na(Ua.de, Ua.trecho)) && !Ma(Ua.de)) (Oa[Ua.de] = Oa[Ua.de] || {})[Pa.id] = 1;
});
});
Object.keys(Qa).forEach(function (Ra) { if (Object.keys(Qa[Ra]).length >= 2 && !Ma(Number(Ra))) (Oa[Ra] = Oa[Ra] || {})[Pa.id] = 1; });
});
return Object.keys(Oa).map(function (Pa) {
var Qa = La.nos[Number(Pa)], Ra = true, Sa = false;
La.adj[Number(Pa)].forEach(function (Ua) { if (!Ua.trecho) return; var Va = La.trechos[Ua.trecho]; if (!Va) return; if (Math.abs(k(Va.p1.y, 0) - k(Va.p2.y, 0)) < 0.3) Ra = false; if (Va.aplicacao === "forro") Sa = true; });
var Ta = j(Ka.leitura && Ka.leitura.paredes).some(function (Ua) { var Va = k(Ua.rotY, 0), Wa = Qa.p[0] - k(Ua.cx, 0), Xa = Qa.p[2] - k(Ua.cz, 0), Ya = k(Ua.topo, k(Ua.base, 0) + k(Ua.altura, 2.8)); return Math.abs(Wa * Math.cos(Va) - Xa * Math.sin(Va)) <= k(Ua.comprimento, 0) / 2 + 0.05 && Math.abs(Wa * Math.sin(Va) + Xa * Math.cos(Va)) <= k(Ua.espessura, 0.15) / 2 + 0.10 && Qa.p[1] <= Ya - 0.05; });
return { no: Number(Pa), p: Qa.p, parede: Ra && Ta, forro: Sa || (Ra && !Ta), circuitos: Object.keys(Oa[Pa]).sort() };
});
}
function xa(Ka, La) { return Ka === "teto" || Ka === "parede" ? Ka : (La && La.tracado === "parede" ? "parede" : "teto"); }
function ya(Ka, La) { return Ka !== "teto" && Ka !== "parede" && (!La || !j(La.circuitos).length ? !(La && La.tracado) : La.tracadoPor === "custo"); }
function za(Ka) {
var La = Ka.instalacoes || {}, Ma = {}, Na = [], Oa = {}; j(La.ligacoes).forEach(function (Pa) { Object.keys((Pa && Pa.fiacao) || {}).forEach(function (Qa) { Oa[Qa] = { n: k(Pa.fiacao[Qa] && Pa.fiacao[Qa].n, 0), s: k(Pa.secao, 1.5) }; }); });
j(La.trechos).forEach(function (Pa) { if (Pa && Pa.sistema === "eletrica" && (/^elec-/.test(String(Pa.id)) || /^lig-.*-p\d+$/.test(String(Pa.id)))) { Ma[String(Pa.id)] = 1; Na.push({ op: "apagar", id: String(Pa.id) }); } });
j(La.trechos).forEach(function (Pa) { var Qa = Pa && Oa[String(Pa.id)], Ra = Qa && Qa.n ? c().dnMinimo(Qa.n, Qa.s) : null; if (Ra != null && !Ma[String(Pa.id)] && k(Pa.dn, 0) > Math.max(20, Ra)) Na.push({ op: "instAlterar", id: String(Pa.id), dn: Math.max(20, Ra) }); });
j(La.pecas).forEach(function (Pa) {
if (!Pa || !/^elecp-/.test(String(Pa.id))) return; var Qa = [k(Pa.x, 0), k(Pa.y, 0), k(Pa.z, 0)];
if (!j(La.trechos).some(function (Ra) { return Ra && Ra.sistema === "eletrica" && !Ma[String(Ra.id)] && Ra.p1 && Ra.p2 && [Ra.p1, Ra.p2].some(function (Sa) { return Math.sqrt(Math.pow(k(Sa.x, 0) - Qa[0], 2) + Math.pow(k(Sa.y, 0) - Qa[1], 2) + Math.pow(k(Sa.z, 0) - Qa[2], 2)) <= 0.12; }); })) Na.push({ op: "apagar", id: String(Pa.id) });
});
return Na;
}
function Aa(Ka) {
Ka = Ka || {};
var La = Ka.estado, Ma = va({ estado: La, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios }), Na = []; if (!Ma.ok) return { ok: false, motivo: Ma.motivo, ops: [] };
Ma.pontos.forEach(function (Ra) { if (!Ra.familia) return; var Sa = {}; Sa[S(Ra.kind)] = ""; Na.push({ op: "instancia", id: Ra.id, inst: Sa }); });
var Oa = Ma.quadro;
if (Oa && Oa.existente && Oa.projeto) { var Pa = r(Oa.projeto); Pa.circuitos = []; Pa.eletrodutos = {}; Na.push({ op: "instancia", id: Oa.id, inst: { Projeto_eletrico: JSON.stringify(Pa) } }); }
Na = Na.concat(za(La));
var Qa = Ca({ estado: Da(La, Na), avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, loteId: Ka.loteId, tracado: Ka.tracado });
if (!Qa.ok) return Qa;
Qa.ops = Na.concat(Qa.ops); if (Qa.lote) Qa.lote.ops = Qa.ops; else Qa.lote = { op: "lote", id: "elc-" + (Ka.loteId || Date.now().toString(36)), origem: "circuitos-eletricos", pedido: "Dividir os circuitos de novo", ops: Qa.ops };
Qa.antes = Ma.circuitos.length; return Qa;
}
function Ba(Ka) {
if (!Ka || !Ka.ok) return null;
var La = Ka.pontos.map(function (Ma) { var Na = {}; Object.keys(Ma).forEach(function (Oa) { Na[Oa] = Ma[Oa]; }); Na.circManual = ""; return Na; });
return ga(La, null, Ka.criterios, Ka.quadro).circuitos;
}
function Ca(Ka) {
Ka = Ka || {};
var La = g(), Ma = Ka.estado, Na = P(Ka.criterios), Oa = [], Pa = [], Qa = [];
var Ra = va({ estado: Ma, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios });
if (!Ra.ok) return { ok: false, motivo: Ra.motivo, ops: [], avisos: [], pendencias: [], analise: Ra };
var Sa = Ra.quadro;
if (!Sa) return { ok: false, motivo: Ra.pendencias.map(function (ac) { return ac.texto; }).join(" "), ops: [], avisos: [], pendencias: Ra.pendencias, analise: Ra };
if (Sa.novo) {
var Ta = "eleq-QD1", Ua = 1; while (j(Ma.familias).some(function (ac) { return ac && String(ac.id) === Ta; })) Ta = "eleq-QD" + (++Ua);
Sa.id = Ta;
var Va = Ra.quadroModelo || { espacos: 24, material: "aco", instalacao: "embutir", corrente: "100A" };
Oa.push({ op: "familia", id: Ta, famId: s, tipoId: x(Va, Ra.modulos, Ka.avaliarFam).tipoId, x: n(Sa.cand.P[0] - Sa.cand.dir[0] * Sa.profundidade), y: n(Sa.y), z: n(Sa.cand.P[1] - Sa.cand.dir[1] * Sa.profundidade), rotY: n(Sa.rotY),
inst: { Altura_montagem: n(Sa.hm), $tipo: x(Va, Ra.modulos, Ka.avaliarFam).$tipo } });
Pa.push("Quadro " + Ta + " posto em \"" + Sa.ambNome + "\": " + Sa.regra + ".");
}
var Wa = Oa.length ? Da(Ma, Oa) : Ma, Xa = [], Ya = i(), Za = Sa.novo ? $(Wa, Ka.avaliarFam) : null;
if (Za && Za.espacos != null) { Sa.topo = [Sa.topo[0], Za.topo[1], Sa.topo[2]]; Sa.largura = Za.largura; Sa.altura = Za.altura; Sa.profundidade = Za.profundidade; }
if (Ya && Ya.ligar && Ka.religarIluminacao !== false) j(Wa.instalacoes && Wa.instalacoes.ligacoes).forEach(function (ac) {
if (!ac || !ac.alimentacao || ac.alimentacao.tipo === "projeto" || ac.alimentacao.tipo === "existente") return;
var bc = null; Ra.circuitos.forEach(function (dc) { if (!bc && dc.tipo === "luz" && dc.pontos.some(function (ec) { var fc = Ra.existe[ec]; return fc && fc.kind === "luz" && fc.amb === ac.amb; })) bc = dc.id; });
var cc = null; try { cc = Ya.ligar({ estado: Wa, avaliarFam: Ka.avaliarFam, ambiente: ac.amb, config: { alimentacao: "projeto", circuito: bc } }); } catch (dc) { cc = null; }
if (!cc || !cc.ok || !cc.registro) return;
Xa = Xa.concat(cc.ops); Wa = Da(Wa, cc.ops);
j(cc.pendencias).forEach(function (dc) { if (dc && /^(interruptor|luminarias|teto)/.test(String(dc.chave || ""))) Qa.push({ ambiente: ac.amb, texto: "Ligação da iluminação de \"" + (ac.nomeAmb || ac.amb) + "\": " + dc.motivo }); });
j(cc.avisos).forEach(function (dc) { if (/ cruza | encosta em /.test(String(dc))) Pa.push("Ligação da iluminação de \"" + (ac.nomeAmb || ac.amb) + "\": " + dc + "."); });
Pa.push("Ligação da iluminação de \"" + (ac.nomeAmb || ac.amb) + "\": a " + (ac.alimentacao.tipo === "espera" ? "espera da porta" : (ac.alimentacao.tipo === "ligacao" ? "alimentação pelo ponto de luz vizinho" : "alimentação até o quadro")) + " saiu; o tronco do quadro até a sala é deste projeto.");
});
var _a = Sa.projeto || null, $a = xa(Ka.tracado, _a), ab = ya(Ka.tracado, _a);
if (Ka.tracar !== false && !ab && _a && j(_a.circuitos).length && ($a !== xa(null, _a) || ($a === "parede" && _a.tracadoPor === "custo"))) {
var bb = za(Wa);
if (bb.length) { Xa = Xa.concat(bb); Wa = Da(Wa, bb); Pa.push("Traçado trocado para " + ($a === "parede" ? "\"na horizontal pela parede\"" : "\"pelo teto\"") + ": os eletrodutos que o sistema tinha traçado foram refeitos; os feitos à mão ficaram."); }
}
function cb(ac) { var bc = {}; j(ac && ac.circuitos).forEach(function (cc) { Object.keys(cc.cond || {}).forEach(function (dc) { bc[dc] = 1; }); }); return function (cc) { return !bc[String(cc)]; }; }
if (Ka.tracar !== false && j(Wa.instalacoes && Wa.instalacoes.trechos).some(function (ac) { return ac && /^elec-/.test(String(ac.id)); })) {
var db = Ea(Wa, Ka.avaliarFam, Sa), eb = va({ estado: Wa, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, quadro: db, projetoBase: Ra.projeto });
if (eb.ok) {
var fb = cb(eb), gb = La.sobras(Wa, { id: db.id, p: db.p, raio: db.raio, u: db.u, dir: db.dir, largura: db.largura, altura: db.altura }, Ra.pontos.map(function (ac) { return { id: ac.id, no: ac.caixaP, caixa: ac.caixa }; }),
j(Wa.instalacoes.trechos).filter(function (ac) { return ac && ac.sistema === "eletrica" && fb(ac.id); }).map(function (ac) { return String(ac.id); }));
var hb = gb.trechos.concat(gb.caixas).map(function (ac) { return { op: "apagar", id: ac }; });
if (hb.length) {
Xa = Xa.concat(hb); Wa = Da(Wa, hb);
Pa.push(gb.trechos.length + " pedaço(s) de eletroduto de uma rodada anterior sem uso ou com a ponta solta saíram" + (gb.caixas.length ? ", com " + gb.caixas.length + " caixa(s) que ficaram vazias" : "") + ": o traçado daqueles pontos foi refeito.");
}
}
}
var ib = b("EleParede", "./eleparede.js"), jb = Ka.tracar !== false && ib ? ib.cortesEstruturais(Wa).filter(function (ac) { return /^elec-/.test(ac.id); }) : [];
if (jb.length) {
var kb = {}; jb.forEach(function (ac) { kb[ac.id.replace(/-\d+(-p\d+)?$/, "$1")] = 1; });
var lb = j(Wa.instalacoes.trechos).filter(function (ac) { return ac && /^elec-/.test(String(ac.id)) && kb[String(ac.id).replace(/-\d+(-p\d+)?$/, "$1")]; }).map(function (ac) { return { op: "apagar", id: String(ac.id) }; });
Xa = Xa.concat(lb); Wa = Da(Wa, lb);
Pa.push(jb.length + " corte(s) deitado(s) em parede de bloco estrutural (" + jb.map(function (ac) { return ac.parede; }).filter(function (ac, bc, cc) { return cc.indexOf(ac) === bc; }).join(", ") + ") saíram e o eletroduto foi refeito em pé.");
}
if (Ka.tracar !== false) {
var mb = j(Wa.instalacoes && Wa.instalacoes.trechos).filter(function (ac) { return ac && ac.sistema === "eletrica" && /^(elec|lig)-/.test(String(ac.id)) && /^elet_corrugado/.test(String(ac.material)) && !(k(ac.curvaDN, 0) > 0); }).map(function (ac) { return { op: "instAlterar", id: String(ac.id), curvaDN: La.curvaDN() }; });
if (mb.length) { Xa = Xa.concat(mb); Wa = Da(Wa, mb); }
}
var nb = { ops: [], trechos: [], caixas: [], avisos: [], pendencias: [], atribuicao: {} }, ob = {}, pb = {};
Ra.circuitos.forEach(function (ac) { ac.pontos.forEach(function (bc) { ob[bc] = ac.id; }); pb[ac.id] = ac.dim && ac.dim.ib > Na.pesadoIb.valor + 1e-9 ? Na.circuitosPorEletroduto.valor : (ac.tipo === "luz" ? Na.pesoLuz.valor : 1); });
if (Ka.tracar !== false) {
var qb = La.grafo(Wa, { id: Sa.id, p: Sa.p, raio: Sa.raio, u: Sa.u, dir: Sa.dir, largura: Sa.largura, altura: Sa.altura }, Ra.pontos.map(function (ac) { return { id: ac.id, no: ac.caixaP, caixa: ac.caixa }; }));
var rb = {}; j(Ra.leitura && Ra.leitura.pontos).forEach(function (ac) { rb[ac.id] = ac; });
nb = La.tracar({ L: Ra.leitura, tracado: ab ? "custo" : $a, quadro: Sa, pontos: Ra.pontos.map(function (ac) { var bc = rb[ac.id] || {}; return { id: ac.id, kind: ac.kind, amb: ac.amb, pav: ac.pav, caixa: ac.caixa, caixaP: ac.caixaP, dir: bc.dir || null, luminaria: ac.kind === "luz", sanca: !!ac.fitas, circ: ob[ac.id], aparelhoDef: ac.aparelhoDef || null, pendente: ac.kind === "luz" && /pendente|lustre/i.test(String(bc.famId || "") + " " + String(bc.tipoId || ac.tipoId || "")) }; }),
pesos: pb, K: Na.circuitosPorEletroduto.valor, estado: Wa, grafoExistente: qb, criterios: Na });
Qa = Qa.concat(nb.pendencias);
}
var sb = {}; j(Ma.forros).forEach(function (ac) { if (ac && ac.ambienteId != null) sb[String(ac.ambienteId)] = 1; });
var tb = {}; j(Wa.instalacoes && Wa.instalacoes.pecas).forEach(function (ac) { if (ac) tb[String(ac.id)] = 1; });
Ra.pontos.forEach(function (ac) {
if (ac.kind !== "luz" || ac.caixa || !ac.semCaixa || !ac.caixaP || !ob[ac.id]) return;
var bc = "elecl-" + ac.id; if (tb[bc]) return; tb[bc] = 1;
var cc = { op: "peca", id: bc, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: n(ac.caixaP[0]), y: n(ac.caixaP[1]), z: n(ac.caixaP[2]), rotY: 0 };
if (sb[String(ac.amb)]) cc.aplicacao = "forro";
nb.ops.push(cc);
});
var ub = Ma;
if (Oa.length || Xa.length || nb.ops.length) ub = Da(Ma, Oa.concat(Xa).concat(nb.ops));
var vb = va({ estado: ub, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, quadro: Ea(ub, Ka.avaliarFam, Sa), atribuicao: nb.atribuicao, projetoBase: Ra.projeto });
if (!vb.ok) vb = Ra;
if (vb !== Ra) {
var wb = cb(vb), xb = {}; vb.circuitos.forEach(function (ac) { if (j(ac.semRota).length) xb[ac.id] = 1; });
var yb = La.tocosDaCaixa ? La.tocosDaCaixa(ub, wb) : {};
var zb = {}; nb.trechos.forEach(function (ac) { if (wb(ac.id) && !yb[ac.id] && !ac.circuitos.some(function (bc) { return xb[bc]; })) zb[ac.id] = 1; });
if (Object.keys(zb).length) {
nb.ops = nb.ops.filter(function (ac) { return !zb[ac.id]; }); nb.trechos = nb.trechos.filter(function (ac) { return !zb[ac.id]; }); Object.keys(zb).forEach(function (ac) { delete nb.atribuicao[ac]; });
ub = Da(Ma, Oa.concat(Xa).concat(nb.ops));
var Ab = va({ estado: ub, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, quadro: Ea(ub, Ka.avaliarFam, Sa), atribuicao: nb.atribuicao, projetoBase: Ra.projeto }); if (Ab.ok) vb = Ab;
}
}
var Bb = {}; j(ub.instalacoes && ub.instalacoes.pecas).forEach(function (ac) { if (ac) Bb[String(ac.id)] = 1; });
nb.ops.forEach(function (ac) { if (ac && ac.id != null) Bb[String(ac.id)] = 1; });
var Cb = [];
for (var Db = 0; Db < 3 && vb.ok; Db++) {
var Eb = wa(vb); if (!Eb.length) break;
Eb.forEach(function (ac) {
var bc = 1, cc = "elecp-d" + bc; while (Bb[cc]) cc = "elecp-d" + (++bc); Bb[cc] = 1;
var dc = null; j(vb.leitura && vb.leitura.ambientes).forEach(function (fc) { if (!dc && vb.leitura.ambDe && vb.leitura.ambDe([ac.p[0], ac.p[2]], 0) === fc.id) dc = fc; });
var ec = { op: "peca", id: cc, peca: ac.parede ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: n(ac.p[0]), y: n(ac.p[1]), z: n(ac.p[2]), rotY: 0 };
if (ac.parede) ec.alturaPiso = n(ac.p[1] - (dc ? k(dc.base, 0) : 0)); else if (ac.forro) ec.aplicacao = "forro";
nb.ops.push(ec); Cb.push({ id: cc, motivo: "derivação dos condutores de " + ac.circuitos.join(", ") + " sem caixa — " + c().n5410("6.2.11.1.9 b)") });
});
ub = Da(Ma, Oa.concat(Xa).concat(nb.ops));
var Fb = va({ estado: ub, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, quadro: Ea(ub, Ka.avaliarFam, Sa), atribuicao: nb.atribuicao, projetoBase: Ra.projeto });
if (Fb.ok) vb = Fb;
}
var Gb = {}; j(ub.instalacoes && ub.instalacoes.trechos).forEach(function (ac) { if (ac) Gb[String(ac.id)] = 1; });
var Hb = [];
for (var Ib = 0; Ib < 3 && vb.ok && Ka.dividirLotados !== false; Ib++) {
var Jb = {}; j(ub.instalacoes && ub.instalacoes.trechos).forEach(function (ac) { if (ac) Jb[String(ac.id)] = ac; });
var Kb = Object.keys(vb.eletrodutos).filter(function (ac) { var bc = vb.eletrodutos[ac]; return bc && bc.dnMinimo == null && /^(elec|lig)-/.test(ac) && Jb[ac] && Jb[ac].p1 && Jb[ac].p2; });
if (!Kb.length) break;
Kb.forEach(function (ac) {
var bc = vb.eletrodutos[ac], cc = Jb[ac], dc = {};
vb.circuitos.forEach(function (mc) { dc[mc.id] = mc; });
var ec = bc.circuitos.slice().sort(function (mc, nc) { var oc = dc[mc] && dc[mc].condLig ? 0 : 1, pc = dc[nc] && dc[nc].condLig ? 0 : 1; return oc - pc || (mc < nc ? -1 : 1); });
var fc = [], gc = [];
ec.forEach(function (mc) {
var nc = dc[mc], oc = nc && nc.cond[ac]; if (!oc) { gc.push(mc); return; } var pc = la(oc), qc = nc.dim.secao;
var rc = fc.filter(function (sc) { return c().dnMinimo(sc.n + pc, Math.max(sc.s, qc)) != null; })[0];
if (!rc) { rc = { ids: [], n: 0, s: 0 }; fc.push(rc); }
rc.ids.push(mc); rc.n += pc; rc.s = Math.max(rc.s, qc);
});
if (fc.length < 2) return;
fc[0].ids = fc[0].ids.concat(gc);
var hc = cc.p2.x - cc.p1.x, ic = cc.p2.z - cc.p1.z, jc = Math.sqrt(hc * hc + ic * ic), kc = jc > 1e-6 ? -ic / jc : 1, lc = jc > 1e-6 ? hc / jc : 0;
nb.atribuicao[ac] = fc[0].ids.slice();
fc.forEach(function (mc, nc) {
if (!nc) return;
var oc = nc + 1, pc = ac + "-p" + oc; while (Gb[pc]) pc = ac + "-p" + (++oc); Gb[pc] = 1;
var qc = nc + Ib * 3, rc = (qc % 2 ? 1 : -1) * Math.min(0.024, 0.008 * Math.ceil(qc / 2)), sc = c().dnMinimo(mc.n, mc.s);
if (sc == null) { sc = 32; Qa.push({ texto: "Eletroduto " + pc + ": " + mc.n + " condutores (" + mc.ids.join(", ") + ") não cabem num DN 32 nem sozinhos — passe esse circuito em eletroduto exclusivo de DN maior." }); }
var tc = { op: "trecho", id: pc, sistema: "eletrica", material: cc.material || "elet_corrugado", dn: sc,
p1: { x: n(cc.p1.x + kc * rc), y: n(cc.p1.y), z: n(cc.p1.z + lc * rc) }, p2: { x: n(cc.p2.x + kc * rc), y: n(cc.p2.y), z: n(cc.p2.z + lc * rc) } };
if (cc.aplicacao) tc.aplicacao = cc.aplicacao;
if (cc.cabo) tc.cabo = cc.cabo;
if (cc.curvaDN) tc.curvaDN = cc.curvaDN;
nb.ops.push(tc); nb.atribuicao[pc] = mc.ids.slice();
});
Hb.push(ac + " (" + bc.condutores + " condutores → " + fc.length + " eletrodutos: " + fc.map(function (mc) { return mc.ids.join("+"); }).join(" | ") + ")");
});
ub = Da(Ma, Oa.concat(Xa).concat(nb.ops));
var Lb = va({ estado: ub, avaliarFam: Ka.avaliarFam, criterios: Ka.criterios, quadro: Ea(ub, Ka.avaliarFam, Sa), atribuicao: nb.atribuicao, projetoBase: Ra.projeto });
if (!Lb.ok) break;
vb = Lb;
}
if (Hb.length) Pa.push(Hb.length + " eletroduto(s) que não cabiam num DN 32 divididos em eletrodutos paralelos no modelo: " + Hb.join("; ") + ".");
if (Cb.length) { nb.caixas = j(nb.caixas).concat(Cb); Pa.push(Cb.length + " caixa(s) de derivação postas onde os condutores se dividem ou trocam de eletroduto (" + c().n5410("6.2.11.1.9") + ")."); }
nb.trechos.forEach(function (ac) {
var bc = vb.eletrodutos[ac.id]; if (!bc) return;
if (bc.dnMinimo != null) ac.op.dn = bc.dnMinimo;
else { ac.op.dn = 32; Qa.push({ texto: "Eletroduto " + ac.id + ": " + bc.condutores + " condutores de até " + String(bc.secaoMaior).replace(".", ",") + " mm² não cabem num DN 32 (" + c().OCUPACAO.fonte + ") — divida o ramal ou passe um eletroduto ao lado." }); }
});
var Mb = {}; nb.trechos.forEach(function (ac) { Mb[ac.id] = 1; });
Object.keys(vb.eletrodutos).forEach(function (ac) {
var bc = vb.eletrodutos[ac]; if (Mb[ac] || !/^(elec|lig)-/.test(ac) || bc.dnMinimo == null || !(bc.dn < bc.dnMinimo)) return;
nb.ops.push({ op: "instAlterar", id: ac, dn: bc.dnMinimo }); Pa.push("Eletroduto " + ac + ": DN " + bc.dn + " → " + bc.dnMinimo + " (" + bc.condutores + " condutores).");
});
vb.circuitos.forEach(function (ac) {
ac.pontos.forEach(function (bc) {
var cc = vb.existe[bc]; if (!cc || !cc.familia) return;
var dc = j(ub.familias).filter(function (ic) { return ic && String(ic.id) === bc; })[0], ec = S(cc.kind), fc = {};
fc[ec] = ac.id;
var gc = (dc && dc.inst) || {}, hc = cc.kind === "luz" && l(gc.Comando) && l(gc.Circuito) !== l(gc.Comando);
if (hc) fc.Circuito = l(gc.Comando);
if (dc && (l(gc[ec]) !== ac.id || hc)) Oa.push({ op: "instancia", id: bc, inst: fc });
j(cc.fitas).forEach(function (ic) {
if (ic === bc) return; var jc = j(ub.familias).filter(function (nc) { return nc && String(nc.id) === ic; })[0], kc = (jc && jc.inst) || {}, lc = {}; lc[ec] = ac.id;
var mc = l(kc.Comando) && l(kc.Circuito) !== l(kc.Comando); if (mc) lc.Circuito = l(kc.Comando);
if (jc && (l(kc[ec]) !== ac.id || mc)) Oa.push({ op: "instancia", id: ic, inst: lc });
});
});
});
if (ab && nb.parede && nb.parede.ligacoes) $a = "parede";
if ($a === "parede") vb.projeto.tracado = "parede"; else delete vb.projeto.tracado;
if (ab && Ka.tracar !== false) vb.projeto.tracadoPor = "custo"; else if (!ab) delete vb.projeto.tracadoPor;
var Nb = JSON.stringify(vb.projeto), Ob = j(ub.familias).filter(function (ac) { return ac && String(ac.id) === String(Sa.id); })[0];
var Pb = { Projeto_eletrico: Nb };
if (vb.quadroModelo && Ob) {
var Qb = vb.quadroModelo, Rb = (Ob.inst && Ob.inst.$tipo) || {};
var Sb = /^eleq-/.test(String(Sa.id)), Tb = $(ub, Ka.avaliarFam), Ub = Tb ? Tb.espacos : k(Rb.Disjuntores, null);
if (Ob.famId === s) {
var Vb = x(Qb, vb.modulos, Ka.avaliarFam);
if (Sb ? (String(Ob.tipoId) !== Vb.tipoId || Rb.Disjuntores !== Qb.espacos || Rb.Material_quadro !== Qb.material) : (Ub == null || Ub < vb.modulos)) { Pb.tipoId = Vb.tipoId; Pb.$tipo = Vb.$tipo; }
} else if (Sb ? (Rb.Disjuntores !== Qb.espacos || Rb.Material_quadro !== Qb.material) : (Ub == null || Ub < vb.modulos)) Pb.$tipo = { Material_quadro: Qb.material, Instalacao: Qb.instalacao, Disjuntores: Qb.espacos, Corrente: Qb.corrente, Largura: Qb.material === "pvc" ? 0.20 : 0.40, Altura: Qb.material === "pvc" ? 0.25 : 0.50, Profundidade: Qb.material === "pvc" ? 0.09 : 0.12 };
}
var Wb = !Ob || l(Ob.inst && Ob.inst.Projeto_eletrico) !== Nb || Pb.$tipo || Pb.tipoId;
var Xb = Oa.slice(0, Sa.novo ? 1 : 0).concat(Xa).concat(nb.ops).concat(Oa.slice(Sa.novo ? 1 : 0));
if (Wb) { var Yb = { op: "instancia", id: Sa.id, inst: Pb }; if (Pb.tipoId) { Yb.tipoId = Pb.tipoId; delete Pb.tipoId; } Xb.push(Yb); }
vb.circuitos.forEach(function (ac) { if (ac.guardado && !ac.dim.mantido && (Number(ac.guardado.secao) !== ac.dim.secao || Number(ac.guardado.disjuntor) !== ac.dim.In)) Pa.push(ac.id + " redimensionado: " + ac.guardado.secao + " mm²/" + ac.guardado.disjuntor + " A → " + ac.dim.secao + " mm²/" + ac.dim.In + " A (o anterior não atendia mais)."); });
var Zb = Xb.length ? { op: "lote", id: "elc-" + (Ka.loteId || Date.now().toString(36)), origem: "circuitos-eletricos", pedido: "Circuitos, quadro e eletrodutos", ops: Xb } : null;
var _b = { circuitos: vb.circuitos.length, luz: vb.circuitos.filter(function (ac) { return ac.tipo === "luz"; }).length, tug: vb.circuitos.filter(function (ac) { return ac.tipo === "tug"; }).length,
tue: vb.circuitos.filter(function (ac) { return ac.tipo === "tue"; }).length, drs: vb.drs.length, eletrodutos: nb.trechos.length, caixasPassagem: nb.caixas.length, quadroNovo: !!Sa.novo };
var $b = Wb ? vb.avisos.filter(function (ac) { return !/^SPDA: o quadro gravado diz/.test(ac); }) : vb.avisos;
return { ok: true, lote: Zb, ops: Xb, analise: vb, resumo: _b, avisos: Pa.concat(nb.avisos).concat($b), pendencias: Qa.concat(vb.pendencias), caixasPassagem: nb.caixas, tracado: $a, tracadoPor: ab ? "custo" : null, parede: nb.parede || null };
}
function Da(Ka, La) {
var Ma = r(Ka);
Ma.instalacoes = Ma.instalacoes || { trechos: [], pecas: [] };
var Na = Ma.instalacoes;
function Oa(Sa, Ta) { return j(Sa).filter(function (Ua) { return !Ua || String(Ua.id) !== String(Ta); }); }
function Pa(Sa) { return Math.sqrt(Math.pow(Sa.p2.x - Sa.p1.x, 2) + Math.pow(Sa.p2.y - Sa.p1.y, 2) + Math.pow(Sa.p2.z - Sa.p1.z, 2)); }
j(La).forEach(function (Sa) {
if (!Sa) return;
if (Sa.op === "lote") { Ma = Da(Ma, Sa.ops); Na = Ma.instalacoes; return; }
if (Sa.op === "familia") { Ma.familias = Oa(Ma.familias, Sa.id).concat([{ id: Sa.id, famId: Sa.famId, tipoId: Sa.tipoId || "", x: Sa.x, y: Sa.y, z: Sa.z, rotY: Sa.rotY, inst: r(Sa.inst || {}), host: Sa.host ? r(Sa.host) : null }]); }
else if (Sa.op === "instancia") {
j(Ma.familias).forEach(function (Wa) { if (!Wa || String(Wa.id) !== String(Sa.id)) return; if (Sa.tipoId != null) Wa.tipoId = String(Sa.tipoId); if (Sa.rotY != null) Wa.rotY = Sa.rotY; if (Sa.y != null) Wa.y = Sa.y; Wa.inst = Wa.inst || {}; Object.keys(Sa.inst || {}).forEach(function (Xa) { Wa.inst[Xa] = Sa.inst[Xa]; }); });
}
else if (Sa.op === "trecho") { var Ta = { id: Sa.id, sistema: Sa.sistema, material: Sa.material, dn: Sa.dn, p1: r(Sa.p1), p2: r(Sa.p2), aplicacao: Sa.aplicacao }; if (Sa.curvaDN) Ta.curvaDN = Sa.curvaDN; Ta.comprimento = n(Pa(Ta)); Na.trechos = Oa(Na.trechos, Sa.id).concat([Ta]); }
else if (Sa.op === "peca") { var Ua = { id: Sa.id, peca: Sa.peca, sistema: Sa.sistema, material: Sa.material, x: Sa.x, y: Sa.y, z: Sa.z, rotY: Sa.rotY }; if (Sa.alturaPiso != null) Ua.alturaPiso = Sa.alturaPiso; if (Sa.aplicacao) Ua.aplicacao = Sa.aplicacao; Na.pecas = Oa(Na.pecas, Sa.id).concat([Ua]); }
else if (Sa.op === "instAlterar") { j(Na.trechos).concat(j(Na.pecas)).forEach(function (Wa) { if (Wa && String(Wa.id) === String(Sa.id)) Object.keys(Sa).forEach(function (Xa) { if (Xa !== "op" && Xa !== "id") Wa[Xa] = Sa[Xa]; }); }); }
else if (Sa.op === "ligEletrica") { var Va = r(Sa); delete Va.op; Na.ligacoes = Oa(Na.ligacoes, Sa.id).concat([Va]); }
else if (Sa.op === "apagar") { Ma.familias = Oa(Ma.familias, Sa.id); Na.trechos = Oa(Na.trechos, Sa.id); Na.pecas = Oa(Na.pecas, Sa.id); if (Na.ligacoes) Na.ligacoes = Oa(Na.ligacoes, Sa.id); }
});
var Qa = b("BimInst", "./biminst.js"), Ra = Qa && Qa.curvasDe ? Qa.curvasDe(Na.trechos, Na.pecas) : {};
j(Na.trechos).forEach(function (Sa) { if (!Sa) return; if (Ra[Sa.id]) Sa.comprimentoReal = Ra[Sa.id].real; else delete Sa.comprimentoReal; });
return Ma;
}
function Ea(Ka, La, Ma) { var Na = $(Ka, La); return Na || Ma; }
function Fa(Ka) {
var La = Ka.criterios, Ma = {};
function Na(Sa, Ta, Ua, Va, Wa, Xa) { var Ya = Sa + "|" + Ta, Za = Ma[Ya] || (Ma[Ya] = { secao: Sa, funcao: Ta, nome: R[Ta] ? R[Ta][0] : Ta, cor: Q[Ta] || Ta, metros: 0, circuitos: [], estimado: 0, metros1kv: 0 }); Za.metros += Ua; if (Wa) Za.estimado += Ua; if (Xa) Za.metros1kv += Ua; if (Va && Za.circuitos.indexOf(Va) < 0) Za.circuitos.push(Va); }
var Oa = {}; j(Ka.grafo && Ka.grafo.pedacos).forEach(function (Sa) { Oa[Sa.trecho] = (Oa[Sa.trecho] || 0) + Sa.L; });
Ka.circuitos.forEach(function (Sa) {
var Ta = Sa.dim.secao, Ua = Sa.dim.pe, Va = (Sa.fases || "A").split("");
Object.keys(Sa.cond).forEach(function (Ya) {
var Za = Sa.cond[Ya], _a = Oa[Ya] || 0, $a = !!(Ka.cabo1kv && Ka.cabo1kv[Ya]);
if (Za.F) { if (Za.F === 2) { Na(Ta, Va[0], _a, Sa.id, 0, $a); Na(Ta, Va[1] || "B", _a, Sa.id, 0, $a); } else Na(Ta, Va[0], _a * Za.F, Sa.id, 0, $a); }
if (Za.N) Na(Ta, "N", _a * Za.N, Sa.id, 0, $a);
if (Za.PE) Na(Ua, "PE", _a * Za.PE, Sa.id, 0, $a);
if (Za.R) Na(Ta, "R", _a * Za.R, Sa.id, 0, $a);
});
j(Sa.semRota).forEach(function (Ya) {
var Za = Ka.existe && Ka.existe[Ya], _a = Sa.semRotaL && Sa.semRotaL[Ya]; if (!Za || !(_a > 0)) return;
var $a = Sa.fases && Sa.fases.length === 2;
if (Za.kind === "interruptor") { Na(Ta, Va[0], _a, Sa.id, 1); Na(Ta, "R", _a * (Za.paralelo ? 2 : 1), Sa.id, 1); }
else { Na(Ta, Va[0], _a, Sa.id, 1); if ($a) Na(Ta, Va[1] || "B", _a, Sa.id, 1); else Na(Ta, "N", _a, Sa.id, 1); Na(Ua, "PE", _a, Sa.id, 1); }
});
var Wa = Sa.pontos.length, Xa = Sa.fases && Sa.fases.length === 2 ? 3 : 3;
Na(Ta, Va[0], (La.sobraPonto.valor * Wa + La.sobraQuadro.valor), Sa.id);
if (!(Sa.fases && Sa.fases.length === 2)) Na(Ta, "N", (La.sobraPonto.valor * Wa + La.sobraQuadro.valor), Sa.id); else Na(Ta, Va[1], (La.sobraPonto.valor * Wa + La.sobraQuadro.valor), Sa.id);
Na(Ua, "PE", (La.sobraPonto.valor * Wa + La.sobraQuadro.valor), Sa.id);
void Xa;
});
var Pa = Ka.alimentador;
if (Pa && Pa.secao) {
var Qa = Math.min(Pa.comprimento, j(Pa.pedacos).reduce(function (Sa, Ta) { return Sa + (Ka.cabo1kv && Ka.cabo1kv[Ta.trecho] ? Ta.L : 0); }, 0)), Ra = function (Sa, Ta) { if (Pa.comprimento - Qa > 1e-9) Na(Sa, Ta, Pa.comprimento - Qa, "alimentador"); if (Qa > 0) Na(Sa, Ta, Qa, "alimentador", 0, true); };
Ka.fases.fases.forEach(function (Sa) { Ra(Pa.secao, Sa); });
Ra(Pa.secao, "N"); Ra(Pa.pe, "PE");
}
return Object.keys(Ma).map(function (Sa) { var Ta = Ma[Sa]; Ta.metros = m(Ta.metros); Ta.estimado = m(Ta.estimado); Ta.metros1kv = m(Ta.metros1kv); return Ta; }).sort(function (Sa, Ta) { return Sa.secao - Ta.secao || ((R[Sa.funcao] || [0, 9])[1] - (R[Ta.funcao] || [0, 9])[1]); });
}
function Ga(Ka, La, Ma) {
var Na = c(), Oa = [];
var Pa = $(Ka, La); if (!Pa || !Pa.projeto) return Oa;
var Qa = va({ estado: Ka, avaliarFam: La, criterios: Ma && Ma.criterios }); if (!Qa.ok) return Oa;
function Ra(eb, fb, gb, hb, ib, jb, kb, lb) {
var mb = { id: eb, rotulo: fb, unidade: gb, quantidade: n(hb) };
if (ib) { mb.codigo = ib; if (kb) mb.observacao = kb; }
else if (lb && lb[0]) { mb.codigo = lb[0]; mb.provisorio = true; mb.observacao = "provisório — cotar com o fornecedor: " + jb + "; orçado pela composição SINAPI MG 06/2026 de maior preço da família (" + lb[0] + " " + lb[1] + ")" + (kb ? "; " + kb : ""); }
else { mb.codigo = ""; mb.motivo = jb; }
Oa.push(mb);
}
var Sa = Na.DISJ_MAIOR[Na.DISJ_MAIOR.length - 1], Ta = [Sa[1], Sa[2]], Ua = [Na.CABO_MAIOR[95], "cabo de cobre 0,6/1 kV 95 mm²"], Va = [Na.ELETRODUTO_ALIM[75], "eletroduto PVC DN 75 mm"], Wa = [Na.SINAPI.dr[2][63], "DR bipolar 63 A 30 mA"];
var Xa = {};
var Ya = {};
Fa(Qa).forEach(function (eb) {
var fb = eb.metros1kv || 0, gb = m(eb.metros - fb);
if (fb > 0) { var hb = Ya[eb.secao] || (Ya[eb.secao] = { m: 0, cores: [] }); hb.m += fb; hb.cores.push(eb.nome + " " + eb.cor + " " + p(fb) + " m"); }
if (!(gb > 0)) return;
var ib = Xa[eb.secao] || (Xa[eb.secao] = { m: 0, cores: [], alim: 0, est: 0 }); ib.m += gb; ib.est += eb.estimado || 0; ib.cores.push(eb.nome + " " + eb.cor + " " + p(gb) + " m"); if (eb.circuitos.indexOf("alimentador") >= 0) ib.alim = 1;
});
Object.keys(Xa).sort(function (eb, fb) { return eb - fb; }).forEach(function (eb) {
var fb = Xa[eb], gb = Na.SINAPI.cabo[eb], hb = gb ? null : Na.CABO_MAIOR[eb], ib = [];
if (fb.alim && Qa.alimentador.provisorio) ib.push("inclui o alimentador com comprimento PROVISÓRIO (" + o(Qa.alimentador.comprimento) + " m) — confira");
if (fb.est > 0) ib.push("inclui " + p(fb.est) + " m ESTIMADOS de pontos sem eletroduto até o quadro (trace os eletrodutos: Circuitos e quadro)");
if (hb) ib.push("provisório — cotar com o fornecedor: a SINAPI MG 06/2026 não tem o cabo 450/750 V de " + String(eb).replace(".", ",") + " mm²; orçado pelo de maior preço da seção (" + hb + ", 0,6/1 kV)");
Ra("ele-cabo-" + eb, "Cabo de cobre flexível " + (hb ? "0,6/1 kV " : "450/750 V ") + String(eb).replace(".", ",") + " mm² (" + fb.cores.join(" · ") + ")", "m", fb.m, gb || hb, "cabo de " + eb + " mm² sem composição SINAPI MG 06/2026",
ib.length ? ib.join("; ") : null, Ua);
});
Object.keys(Ya).sort(function (eb, fb) { return eb - fb; }).forEach(function (eb) {
Ra("ele-cabo-" + eb + "-1kv", "Cabo de cobre flexível 0,6/1 kV " + String(eb).replace(".", ",") + " mm² (" + Ya[eb].cores.join(" · ") + ")", "m", Ya[eb].m, (Na.SINAPI.cabo1kv || {})[eb], "cabo 0,6/1 kV de " + String(eb).replace(".", ",") + " mm² sem composição SINAPI MG 06/2026 desta seção", null, null);
});
var Za = {};
Qa.circuitos.forEach(function (eb) { var fb = eb.polos + "|" + eb.dim.In; (Za[fb] = Za[fb] || []).push(eb.id); });
if (Qa.geral.In) { var _a = Qa.geral.polos + "|" + Qa.geral.In; (Za[_a] = Za[_a] || []).push("geral"); }
Object.keys(Za).forEach(function (eb) {
var fb = +eb.split("|")[0], gb = +eb.split("|")[1], hb = Na.disjuntorCodigo(fb, gb);
Ra("ele-disj-" + fb + "p-" + gb, "Disjuntor " + (fb === 1 ? "monopolar" : fb === 2 ? "bipolar" : "tripolar") + (gb <= 63 ? " DIN " : " ") + gb + " A (" + Za[eb].join(", ") + ")", "un", Za[eb].length, hb && hb.codigo, "disjuntor " + fb + "P " + gb + " A sem composição SINAPI MG 06/2026", hb && hb.provisorio ? hb.motivo : null, Ta);
});
if (!Qa.geral.In) Ra("ele-disj-geral", "Disjuntor geral " + Qa.geral.polos + "P (" + o(Qa.geral.ib) + " A por fase)", "un", 1, null, "disjuntor geral acima de 250 A — projeto do quadro geral à parte", null, Ta);
var $a = Qa.alimentador, ab = Qa.demanda && Qa.demanda.entrada ? Qa.demanda.entrada.eletrodutoPVC_mm : null;
var bb = $a ? Math.max(0, $a.comprimento - k($a.tracado, 0) - k($a.semDuto, 0)) : 0; if (bb < 0.01) bb = 0;
if ($a && bb > 0) {
var cb = ab != null ? Na.ELETRODUTO_ALIM[ab] : null;
Ra("ele-eletroduto-alim", "Eletroduto do alimentador medidor → quadro, PVC DN " + (ab != null ? ab : "?") + " mm", "m", bb, cb,
"eletroduto do alimentador sem DN pela ND-5.1 (fornecimento fora das Tabelas 1/2)", ab != null ? "provisório — cotar com o fornecedor: DN " + ab + " mm da " + (Qa.demanda.entrada ? Qa.demanda.entrada.tabela : "ND-5.1") + " (faixa " + (Qa.demanda.entrada ? Qa.demanda.entrada.faixa : "?") + ")" + ($a.provisorio ? ", comprimento PROVISÓRIO de " + o($a.comprimento) + " m" : "") + (k($a.tracado, 0) > 0 ? "; os outros " + o($a.tracado) + " m do caminho estão no modelo como eletroduto" : "") : ($a.provisorio ? "comprimento PROVISÓRIO de " + o($a.comprimento) + " m" : null), Va);
}
if ($a && $a.secao == null) Ra("ele-cabo-alim", "Cabo do alimentador medidor → quadro (" + o($a.comprimento) + " m × " + (Qa.fases.fases.length + 2) + " condutores)", "m", $a.comprimento * (Qa.fases.fases.length + 2), null, "alimentador: nenhuma seção até 95 mm² atende o geral e a queda (confira a distância)", null, Ua);
var db = {};
Qa.drs.forEach(function (eb) { var fb = eb.polos + "|" + eb.In; (db[fb] = db[fb] || []).push(eb.id); });
Object.keys(db).forEach(function (eb) {
var fb = +eb.split("|")[0], gb = +eb.split("|")[1], hb = (Na.SINAPI.dr[fb] || {})[gb];
Ra("ele-dr-" + fb + "p-" + gb, "Dispositivo DR " + fb + "P " + (gb || "?") + " A, 30 mA (" + db[eb].join(", ") + ")", "un", db[eb].length, hb, "DR sem composição SINAPI MG 06/2026 nesta corrente", null, Wa);
});
if (Qa.dps.exigido) Ra("ele-dps", Qa.dps.nome + " (" + Qa.dps.quantidade + " = fases + neutro)", "un", Qa.dps.quantidade, Qa.dps.classe === "I" ? "" : Na.SINAPI.dps,
Qa.dps.classe === "I" ? "DPS classe I sem composição SINAPI MG 06/2026 (as de DPS são classe II): cotar com o fornecedor" : "",
Qa.dps.spda < 0 ? "confirme se a edificação tem SPDA: com para-raios o DPS da entrada é classe I" : (Qa.dps.spdaGravado >= 0 && Qa.dps.spdaGravado !== Qa.dps.spda ? "a resposta sobre o SPDA difere da gravada no quadro: refaça Circuitos e quadro" : null));
return Oa;
}
function Ha(Ka, La) { try { var Ma = $(Ka, La); return !!(Ma && Ma.projeto); } catch (Na) { return false; } }
function Ia(Ka, La) {
var Ma = Ka && Ka.grafo, Na = { ok: true, motivo: "", apagar: [], ficam: [], caixaFica: false };
var Oa = Ma && Ma.noDePonto ? Ma.noDePonto[La] : null; if (Oa == null || !Ma.adj[Oa]) return Na;
var Pa = "a caixa dele é passagem de outros eletrodutos", Qa = "já tem eletroduto da ligação da iluminação ou feito à mão", Ra = "o eletroduto dele continua para outros pontos";
function Sa(jb, kb, lb) { return jb + "|" + Math.min(kb, lb) + "|" + Math.max(kb, lb); }
function Ta(jb) { Na.ok = false; if (!Na.motivo) Na.motivo = jb; }
var Ua = {}; Ua[Oa] = 1; Ma.adj[Oa].forEach(function (jb) { if (!jb.trecho) Ua[jb.b] = 1; });
var Va = Ka.rotas && Ka.rotas[La], Wa = {}, Xa = {}, Ya = false;
if (Va) {
Object.keys(Ka.rotas).forEach(function (jb) { if (jb === La) return; j(Ka.rotas[jb].passos).forEach(function (kb) { if (kb.trecho) Xa[Sa(kb.trecho, kb.de, kb.para)] = 1; if (kb.de === Oa || kb.para === Oa) Ya = true; }); });
j(Va.passos).forEach(function (jb) { if (jb.trecho && !Xa[Sa(jb.trecho, jb.de, jb.para)]) Wa[jb.trecho] = 1; });
} else {
var Za = [], _a = {}; _a[Oa] = 1;
Object.keys(Ua).forEach(function (jb) { _a[jb] = 1; Ma.adj[jb].forEach(function (kb) { if (kb.trecho) Za.push({ de: +jb, e: kb }); }); });
if (Za.length > 1) Ya = true;
else if (Za.length === 1) {
var $a = Za[0].de, ab = Za[0].e;
for (var bb = 0; bb < 500; bb++) {
Wa[ab.trecho] = 1; var cb = ab.b; if (_a[cb]) break; _a[cb] = 1;
var db = ab, eb = Ma.adj[cb].filter(function (jb) { return !(jb.b === $a && jb.trecho === db.trecho); });
if (Ma.nos[cb].tipo !== "ponta" || eb.length !== 1 || !eb[0].trecho) break;
$a = cb; ab = eb[0];
}
var fb = {}; j(Ma.pedacos).forEach(function (jb) { if (Wa[jb.trecho] && (_a[jb.a] && _a[jb.b])) fb[Sa(jb.trecho, jb.a, jb.b)] = 1; });
j(Ma.pedacos).forEach(function (jb) { if (Wa[jb.trecho] && !fb[Sa(jb.trecho, jb.a, jb.b)]) Xa[Sa(jb.trecho, jb.a, jb.b)] = 1; });
}
}
if (Ya) Ta(Pa);
Object.keys(Wa).forEach(function (jb) {
if (!/^elec-/.test(jb)) { Na.ficam.push({ id: jb, porque: /^lig-/.test(jb) ? "da ligação da iluminação" : "feito à mão" }); Ta(Qa); return; }
if (j(Ma.pedacos).some(function (kb) { return kb.trecho === jb && Xa[Sa(jb, kb.a, kb.b)]; })) { Na.ficam.push({ id: jb, porque: "segue para outros pontos" }); Ta(Ra); return; }
Na.apagar.push(jb);
});
var gb = {}; Na.apagar.forEach(function (jb) { gb[jb] = 1; });
for (var hb = 0; hb < 50; hb++) {
var ib = [];
Ma.nos.forEach(function (jb) {
if (jb.tipo !== "ponta" || Ua[jb.k] || Ma.adj[jb.k].some(function (nb) { return !nb.trecho; })) return;
var kb = Ma.adj[jb.k].filter(function (nb) { return nb.trecho; }), lb = kb.filter(function (nb) { return !gb[nb.trecho]; }), mb = kb.filter(function (nb) { return gb[nb.trecho]; });
if (lb.length === 1 && mb.length) mb.forEach(function (nb) { ib.push(nb.trecho); });
});
if (!ib.length) break;
ib.forEach(function (jb) { if (!gb[jb]) return; delete gb[jb]; Na.ficam.push({ id: jb, porque: "liga à rede um eletroduto que fica" }); Ta(Ra); });
}
Na.apagar = Na.apagar.filter(function (jb) { return gb[jb]; });
Na.caixaFica = Object.keys(Ua).some(function (jb) { return Ma.adj[jb].some(function (kb) { return kb.trecho && !gb[kb.trecho] && !/^lig-/.test(kb.trecho); }); });
if (Na.caixaFica) Ta(Pa);
return Na;
}
var Ja = {
_correnteDaFase: qa, _disjuntorGeral: ra,
dividir: ga, repartirLuz: ca, equilibrioLuz: da, doPonto: Ia, cuidaDoCabo: Ha, campoCircuito: S, circuitoManual: T,
CRITERIOS: y, SPDA_OPCOES: z, iimpDps: G, CORES: Q, FUNCAO_CABO: R, FAM_QD: s, FAM_QD_ANTIGO: t, FAMS_QD: u, ehQD: v, tipoEleQuadro: w, instQuadroEle: x, criterios: P, criteriosGravados: M, gravarCriteriosMesclando: N, criteriosPadrao: O, lerPontos: _, quadroDe: $, proporQuadro: ba,
dividir: ga, demandaDe: ha, distribuirFases: ja, dimensionar: ma, exigeDR: na, agruparDR: oa,
condutoresPorTrecho: ka, nCond: la, derivacoesSemCaixa: wa, analisar: va, lancar: Ca, redividirTudo: Aa, divisaoNova: Ba, aparelhoLeve: fa, modoTracado: xa, peloCusto: ya, desfazTracado: za, pavDoTrecho: ta, pavimentosComEletrica: ua, cabos: Fa, servicosOrc: Ga, _baseMaisOps: Da
};
a.EleCircuitos = Ja;
if (typeof module !== "undefined" && module.exports) module.exports = Ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
