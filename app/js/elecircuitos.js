/*RA:abf2cc4224c9e82adfc5970b86a809c7:036d461b60fbcdbaecbfd99c466dee0b*/
(function (a) {
"use strict";
function b(Ma, Na) { if (a[Ma]) return a[Ma]; if (typeof require === "function") { try { return require(Na); } catch (Oa) {} } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("EleRegras", "./eleregras.js"); }
function e() { return b("EleAuto", "./eleauto.js"); }
function f() { return b("EsqAuto", "./esqauto.js"); }
function g() { return b("EleTracado", "./eletracado.js"); }
function h() { return b("EleCaboEst", "./elecaboest.js"); }
function i() { return b("EletIlum", "./eletilum.js"); }
function j(Ma) { return Array.isArray(Ma) ? Ma : []; }
function k(Ma, Na) { var Oa = Number(Ma); return Ma != null && Ma !== "" && isFinite(Oa) ? Oa : Na; }
function l(Ma) { return Ma == null ? "" : String(Ma); }
function m(Ma) { return Math.round(Ma * 100) / 100; }
function n(Ma) { return Math.round(Ma * 10000) / 10000; }
function o(Ma) { return (Math.round(Ma * 100) / 100).toFixed(2).replace(".", ","); }
function p(Ma) { return (Math.round(Ma * 10) / 10).toFixed(1).replace(".", ","); }
function q(Ma, Na) { var Oa = Ma[0] - Na[0], Pa = Ma[1] - Na[1]; return Math.sqrt(Oa * Oa + Pa * Pa); }
function r(Ma) { return Ma == null ? Ma : JSON.parse(JSON.stringify(Ma)); }
var s = "ele-quadro", t = "ra-quadro-distribuicao", u = [s, t];
function v(Ma) { return u.indexOf(String(Ma)) >= 0; }
function w(Ma, Na, Oa) {
var Pa = [6, 12, 18, 24, 36], Qa = 36; for (var Ra = 0; Ra < Pa.length; Ra++) { if (Pa[Ra] >= Ma) { Qa = Pa[Ra]; break; } }
return (Na === "aco" ? (Oa === "sobrepor" ? "aco-s-" : "aco-e-") : "pvc-") + Qa;
}
function x(Ma, Na, Oa) {
var Pa = Math.max(k(Ma && Ma.espacos, 12), k(Na, 0)), Qa = w(Pa, Ma && Ma.material, Ma && Ma.instalacao);
var Ra = { Material_quadro: Ma.material, Instalacao: Ma.instalacao, Disjuntores: Ma.espacos, Corrente: Ma.corrente || "" };
if (Pa > 36 && typeof Oa === "function") {
var Sa = null; try { Sa = Oa(s, Qa, {}); } catch (Xa) { Sa = null; }
var Ta = (Sa && Sa.valores) || {}, Ua = k(Ta.Fileiras, 0), Va = k(Ta.Modulos_fileira, 0);
if (Ua > 0 && Va > 0 && Math.ceil(Pa / Va) > Ua) {
var Wa = Math.ceil(Pa / Va);
Ra.Fileiras = Wa; Ra.Altura = Math.round((k(Ta.Altura, 0.4) + (Wa - Ua) * 0.115) * 1000) / 1000;
Ra.Cotas_a_conferir = "quadro de " + Pa + " módulos: acima do maior do catálogo (36); " + Wa + " fileiras, altura + 115 mm por fileira acrescentada — medida DERIVADA, sem-fonte-conferir";
}
}
return { tipoId: Qa, $tipo: Ra };
}
var y = {
tensaoFN: { valor: 127, nivel: "A", rotulo: "Tensão fase-neutro (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
tensaoFF: { valor: 220, nivel: "A", rotulo: "Tensão fase-fase (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
tempAmbiente: { valor: 30, nivel: "C", rotulo: "Temperatura ambiente dos eletrodutos (°C)", fonte: "critério RA (30 °C = a referência da Tabela 40, fator 1,00; acima, a tabela reduz)" },
luzIbMax: { valor: 10, nivel: "C", rotulo: "Circuito de iluminação: corrente de projeto máxima (A)", fonte: "critério RA (pesquisa 20/10/2026: 10 A = 1.270 VA em 127 V; a NBR 5410 não fixa)" },
tugIbMax: { valor: 16, nivel: "C", rotulo: "Circuito de tomadas: corrente de projeto máxima (A)", fonte: "critério RA (16 A, coerente com o limite de 9.5.3.3 a; a NBR 5410 não fixa para circuito só de tomadas)" },
tugPontosMax: { valor: 12, nivel: "C", rotulo: "Circuito de tomadas: pontos no máximo", fonte: "critério RA (31/12/2026: o menor custo em seis projetos medidos; com 20 o circuito fica comprido e o cabo engrossa. A NBR 5410 não fixa)" },
luzIbAlvo: { valor: 7, nivel: "C", rotulo: "Circuito de iluminação: corrente que a divisão procura não passar (A)", fonte: "critério RA (31/12/2026: menor custo de cabo, eletroduto e disjuntor nos projetos medidos)" },
tugIbAlvo: { valor: 15, nivel: "C", rotulo: "Circuito de tomadas: corrente que a divisão procura não passar, sem criar circuito (A)", fonte: "critério RA (31/12/2026: menor custo de cabo, eletroduto e disjuntor nos projetos medidos)" },
divisaoPorUso: { valor: 1, nivel: "C", rotulo: "Divisão das tomadas (1 = por uso; 0 = um circuito por aparelho)", fonte: "critério RA (31/12/2026): o aparelho de até 10 A em tomada entra no circuito de tomadas do cômodo; a cozinha e o serviço ficam em circuitos só deles (9.5.3.2); acima de 10 A é circuito independente (9.5.3.1)" },
btuPorM2: { valor: 600, nivel: "C", rotulo: "Ar-condicionado sem capacidade informada: BTU/h por m² do cômodo, só para estimar a carga", fonte: "critério RA PROVISÓRIO (regra de bolso, sem fonte de norma): vale até informar a capacidade do aparelho" },
luzPontosMax: { valor: 30, nivel: "C", rotulo: "Circuito de iluminação: pontos de luz no máximo", fonte: "critério RA (31/12/2026: quem manda é a corrente, 10 A; a NBR 5410 não fixa número de pontos; o mínimo de circuitos por pavimento evita a casa toda no escuro)" },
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
function B(Ma) { var Na = H(Ma); return Na != null && z.some(function (Oa) { return Oa[0] === Na; }) ? Na : -1; }
var C = { "0": 0, "6": 1, "3": 2, "2": 3, "5": 4, "1": 4 };
function D(Ma) { var Na = z.filter(function (Oa) { return Oa[0] === Ma; })[0]; return Na ? Na[1] : z[0][1]; }
function E() { try { return String((a.Gestao && a.Gestao._bimSel) || ""); } catch (Ma) { return ""; } }
function F(Ma, Na) {
var Oa = Ma && Ma.spda != null ? Ma : (E() ? M(E()) : {});
var Pa = Oa.spda != null ? B(Oa.spda) : -1, Qa = H(Oa.spdaEm) || 0;
var Ra = Na && Na.spda, Sa = Ra ? B(Ra.v) : -1, Ta = Ra ? H(Ra.em) || 0 : 0;
var Ua = { v: Pa, em: Qa, gravado: Sa, local: Pa };
if (Pa < 0) { Ua.v = Sa; Ua.em = Ta; }
else if (Sa >= 0) {
if (Pa === Sa) Ua.em = Math.max(Qa, Ta);
else if (Ta > Qa || (Ta === Qa && C[Sa] > C[Pa])) { Ua.v = Sa; Ua.em = Ta; }
}
return Ua;
}
function G(Ma, Na) { var Oa = A[Ma]; return Math.ceil(Math.max(12.5, Oa ? 0.5 * Oa / Math.max(2, Na) : 0) * 10 - 1e-9) / 10; }
function H(Ma) {
if (typeof Ma === "number") return isFinite(Ma) ? Ma : null;
if (typeof Ma === "string") { var Na = Ma.trim().replace(",", "."); return /^-?\d+(\.\d+)?$/.test(Na) ? Number(Na) : null; }
return null;
}
var I = "raerp:bim:eletrica-circuitos-criterios";
function J() { try { var Ma = a.localStorage && a.localStorage.getItem(I), Na = Ma ? JSON.parse(Ma) : {}; return Na && typeof Na === "object" && !Array.isArray(Na) ? Na : {}; } catch (Oa) { return {}; } }
function K(Ma) { try { if (a.localStorage) a.localStorage.setItem(I, JSON.stringify(Ma || {})); } catch (Na) {} }
function L(Ma) { return Ma == null || Ma === "" ? "_" : String(Ma); }
function M(Ma) {
var Na = J(), Oa = {}, Pa = Na.alimentadorPorObra, Qa;
Object.keys(Na).forEach(function (Ta) { if (Ta !== "alimentadorPorObra" && Ta !== "alimentadorComprimentoInformado" && Ta !== "spdaPorObra" && Ta !== "spda") Oa[Ta] = Na[Ta]; });
var Ra = Na.spdaPorObra, Sa = Ra && typeof Ra === "object" && Ma ? Ra[L(Ma)] : null; if (Sa && B(Sa.v) >= 0) { Oa.spda = B(Sa.v); Oa.spdaEm = H(Sa.em) || 0; }
Qa = Pa && typeof Pa === "object" ? H(Pa[L(Ma)]) : null;
if (Qa != null && Qa > 0) { Oa.alimentadorComprimento = Qa; Oa.alimentadorComprimentoInformado = true; }
return Oa;
}
function N(Ma, Na, Oa) {
var Pa = J(); Object.keys(Na || {}).forEach(function (Ua) { if (Ua !== "alimentadorComprimento" && Ua !== "alimentadorComprimentoInformado" && Ua !== "alimentadorPorObra" && Ua !== "spda" && Ua !== "spdaEm" && Ua !== "spdaPorObra" && isFinite(Na[Ua])) Pa[Ua] = Na[Ua]; });
if (Ma && Na && Na.spda != null) {
var Qa = Pa.spdaPorObra && typeof Pa.spdaPorObra === "object" ? Pa.spdaPorObra : {}, Ra = B(Na.spda), Sa = Qa[L(Ma)];
if (Ra < 0) delete Qa[L(Ma)]; else if (!Sa || Sa.v !== Ra || H(Na.spdaEm)) Qa[L(Ma)] = { v: Ra, em: H(Na.spdaEm) || Date.now() };
Pa.spdaPorObra = Qa;
}
if (Oa !== undefined) {
var Ta = Pa.alimentadorPorObra && typeof Pa.alimentadorPorObra === "object" ? Pa.alimentadorPorObra : {};
delete Pa.alimentadorComprimento; delete Pa.alimentadorComprimentoInformado;
if (Oa != null && Oa > 0) Ta[L(Ma)] = Oa; else delete Ta[L(Ma)];
Pa.alimentadorPorObra = Ta;
}
K(Pa); return Pa;
}
function O(Ma) { var Na = J(), Oa = Na.alimentadorPorObra && typeof Na.alimentadorPorObra === "object" ? Na.alimentadorPorObra : {}, Pa = Na.spdaPorObra && typeof Na.spdaPorObra === "object" ? Na.spdaPorObra : {}, Qa = {}; delete Oa[L(Ma)]; delete Pa[L(Ma)]; if (Object.keys(Oa).length) Qa.alimentadorPorObra = Oa; if (Object.keys(Pa).length) Qa.spdaPorObra = Pa; K(Qa); return Qa; }
function P(Ma) {
var Na = r(y);
Object.keys(Ma || {}).forEach(function (Pa) {
if (!Na[Pa] || Ma[Pa] == null || Ma[Pa] === "" || typeof Ma[Pa] === "boolean") return;
var Qa = Pa === "alimentadorComprimento" ? H(Ma[Pa]) : Number(Ma[Pa]); if (Qa == null || !isFinite(Qa)) return;
if (Pa === "alimentadorComprimento" && !(Qa > 0)) return;
if (Math.abs(Qa - Na[Pa].valor) > 1e-9) { Na[Pa].valor = Qa; Na[Pa].nivelOriginal = Na[Pa].nivel; Na[Pa].nivel = "C"; Na[Pa].alterado = true; Na[Pa].fonte = "alterado pelo usuário (era " + Na[Pa].fonte + ")"; }
});
var Oa = Ma ? H(Ma.alimentadorComprimento) : null;
if (Ma && (Ma.alimentadorComprimentoInformado === true || Ma.alimentadorComprimentoInformado === 1) && Oa != null && Oa > 0) {
Na.alimentadorComprimento.informado = true;
if (!Na.alimentadorComprimento.alterado) Na.alimentadorComprimento.fonte = "informado pelo usuário (comprimento real do alimentador medidor → quadro)";
}
return Na;
}
var Q = { A: "vermelho", B: "vermelho", C: "vermelho", N: "azul-claro", PE: "verde", R: "preto",
fonte: "6.1.5.3 (neutro azul-claro; PE verde-amarelo ou verde; fase qualquer outra cor, nunca só amarelo) — padrão RA: fase vermelho (A, B e C pela anilha), neutro azul-claro, terra verde, retorno preto" };
var R = { A: ["fase A", 0], B: ["fase B", 1], C: ["fase C", 2], N: ["neutro", 3], PE: ["terra", 4], R: ["retorno", 5] };
function S(Ma) { return Ma === "luz" ? "Circuito_quadro" : "Circuito"; }
function T(Ma, Na, Oa) {
var Pa = (Ma && Ma.inst) || {};
if (Na !== "luz") return /^TUE-/.test(l(Pa.Circuito)) && /^aparelho /.test(l(Pa.Origem)) ? "" : l(Pa.Circuito);
var Qa = l(Pa.Circuito_quadro);
if (Qa) { var Ra = Oa && Oa[l(Pa.Comando)]; if (!(Ra && Ra.circuitoOrigem !== "projeto" && l(Ra.circuito) === Qa)) return Qa; }
var Sa = l(Pa.Circuito);
return Sa && !/^cmd-/.test(Sa) && Sa !== l(Pa.Comando) ? Sa : "";
}
function U(Ma) { var Na = l(Ma && Ma.valores && Ma.valores.Potencia_W), Oa = 0; Na.split("/").forEach(function (Pa) { var Qa = parseFloat(String(Pa).replace(",", ".")); if (isFinite(Qa) && Qa > Oa) Oa = Qa; }); return Oa; }
function V(Ma) { var Na = Ma && Ma.valores && Number(Ma.valores.Fluxo_lm); return isFinite(Na) && Na > 0 ? Math.round(Na) : 0; }
var W = /^(chuveiro|forno|fogao)/;
var X = { chuveiro_220: "b1", forno_embutir: "b3", fogao_4_bocas: "b3", lava_roupas: "b4", geladeira_freezer: "b5", micro_ondas: "b5", ar_condicionado: "c", hidromassagem: "d", bomba_dagua: "d" };
function Y(Ma) {
var Na = (Ma.f && Ma.f.inst) || {}, Oa = Ma.va || {}, Pa = Ma.irmaos || 1, Qa = !Ma.def.sufixo;
var Ra = Qa ? k(Na.Potencia_W, 0) : 0, Sa = Qa ? k(Na.Tensao_V, 0) : 0, Ta = Pa === 1 ? k(Oa.Potencia_W, 0) : 0, Ua = Pa === 1 ? k(Oa.Tensao_V, 0) : 0;
var Va = Ra > 0 ? Ra : Ta, Wa = Sa > 0 ? Sa : Ua;
return { potW: Va > 0 && Va !== Ma.def.potW ? Va : 0, tensao: Wa > 0 && Wa !== Ma.def.tensao ? Wa : 0 };
}
function Z(Ma) {
var Na = Y(Ma), Oa = Ma.def; if (!Na.potW && !Na.tensao) return Oa;
var Pa = {}; Object.keys(Oa).forEach(function (Qa) { Pa[Qa] = Oa[Qa]; });
if (Na.potW) Pa.potW = Na.potW; if (Na.tensao) Pa.tensao = Na.tensao; return Pa;
}
function _(Ma, Na, Oa, Pa) {
var Qa = d(), Ra = e(), Sa = Qa.criterios(), Ta = [], Ua = {}, Va = {};
j(Ma && Ma.familias).forEach(function (gb) { if (gb && gb.id != null) Ua[String(gb.id)] = gb; });
Oa.ambientes.forEach(function (gb) { Va[gb.id] = gb; });
function Wa(gb) { try { return typeof Na === "function" ? Na(gb.famId, gb.tipoId, gb.inst) : null; } catch (hb) { return null; } }
var Xa = {}; Oa.caixas.forEach(function (gb) { Xa[gb.id] = gb; });
function Ya(gb) { return gb ? [gb.p[0], gb.y, gb.p[1]] : null; }
var Za = {}, _a = {}, $a = {};
Oa.aparelhos.forEach(function (gb) { $a[gb.id] = ($a[gb.id] || 0) + 1; });
Oa.aparelhos.forEach(function (gb) { gb.irmaos = $a[gb.id]; });
Oa.aparelhos.forEach(function (gb) {
if (gb.def.semParede) return;
var hb = "elee-" + gb.chave, ib = null, jb = Qa.tueDe(Z(gb), k((gb.f.inst && gb.f.inst.Capacidade_BTUh), k(gb.va.Capacidade_BTUh, 0)), Sa);
Oa.pontos.filter(function (kb) { return kb.kind === "tomada" && kb.pav === gb.pav && !Za[kb.id] && !/^elet-/.test(kb.id); }).concat(Oa.caixas.filter(function (kb) { return !kb.dono && kb.pav === gb.pav && !Za[kb.id]; })).forEach(function (kb) {
if (!Ra.serveTue(jb, kb)) return;
var lb = q(kb.p, gb.p), mb = kb.id === hb ? -1 : lb;
if (lb <= Sa.distTue.valor + 1e-6 && (!ib || mb < ib.d)) ib = { q: kb, d: mb };
});
if (ib) { Za[ib.q.id] = gb; _a[gb.chave] = { q: ib.q, Q: jb }; }
});
var ab = {};
j(Ma && Ma.instalacoes && Ma.instalacoes.ligacoes).forEach(function (gb) { j(gb && gb.comandos).forEach(function (hb) { if (hb && hb.id) ab[hb.id] = gb; }); });
function bb(gb, hb) {
var ib = Va[gb.amb], jb = Ua[gb.id];
return { id: gb.id, kind: hb, amb: gb.amb, ambNome: ib ? ib.nome : "", grupo: ib ? ib.cls.grupo : "demais", tipoAmb: ib ? ib.tipo.id : "generico", pav: gb.pav,
h: gb.h, tipoId: gb.tipoId || "", caixa: gb.caixa || null, caixaP: gb.caixa && Xa[gb.caixa] ? Ya(Xa[gb.caixa]) : [gb.p[0], k(gb.y, 0) + k(gb.h, 0), gb.p[1]],
circManual: T(jb, hb, ab), va: 0, w: 0, tensao: Pa.tensaoFN.valor, aquecimento: false, familia: !!jb, auto: !!gb.auto };
}
var cb = b("BimInst", "./biminst.js");
function db(gb) {
if (!gb || !cb || !cb.conectoresDe) return null;
var hb = null; try { hb = cb.conectoresDe(Wa(gb), gb).filter(function (ib) { return ib.sistema === "eletrica"; })[0] || null; } catch (ib) { hb = null; }
return hb && isFinite(Number(hb.y)) ? [k(hb.x, 0), k(hb.y, 0), k(hb.z, 0)] : null;
}
Oa.pontos.forEach(function (gb) {
if (gb.kind === "luminaria") {
var hb = bb(gb, "luz"), ib = Wa(Ua[gb.id] || {}); hb.potLamp = U(ib);
var jb = j(gb.fitas).filter(function (mb) { return mb !== gb.id; }).map(function (mb) { return Wa(Ua[mb] || {}); });
if (gb.fitas) { hb.fitas = gb.fitas.slice(); hb.sanca = gb.sanca; hb.potLamp = m(jb.reduce(function (mb, nb) { return mb + U(nb); }, hb.potLamp)); }
hb.fluxoLm = jb.reduce(function (mb, nb) { return mb + V(nb); }, V(ib)); hb.lumTipo = l(ib && ib.tipo && ib.tipo.nome); hb.lumSinapi = l(ib && ib.quantitativo && ib.quantitativo.codigo);
if (!hb.caixa) { var kb = db(Ua[gb.id]); if (kb) { hb.caixaP = kb; hb.semCaixa = true; } }
Ta.push(hb);
}
else if (gb.kind === "interruptor") { var lb = bb(gb, "interruptor"); lb.paralelo = /^p/.test(gb.tipoId || ""); Ta.push(lb); }
});
Oa.ambientes.forEach(function (gb) {
var hb = Ta.filter(function (ob) { return ob.kind === "luz" && ob.amb === gb.id; }); if (!hb.length) return;
var ib = Qa.vaIluminacao(gb.area), jb = hb.reduce(function (ob, pb) { return ob + pb.potLamp / Pa.fpNaoAquecimento.valor; }, 0), kb = Math.max(ib, jb);
var lb = hb.filter(function (ob) { return ob.fitas && ob.potLamp > 0; }), mb = 0; if (lb.length === hb.length) lb = [];
lb.forEach(function (ob) { ob.va = m(ob.potLamp / Pa.fpNaoAquecimento.valor); mb += ob.va; });
var nb = ib >= jb ? "carga mínima de iluminação " + ib + " VA do ambiente (NBR 5410 9.5.2.1.2)" : "soma das lâmpadas";
hb.forEach(function (ob) {
if (lb.indexOf(ob) < 0) { ob.va = m(Math.max(0, kb - mb) / (hb.length - lb.length)); ob.vaRegra = nb; }
else ob.vaRegra = "fita de LED da sanca: " + ob.fitas.length + " lado(s), " + o(ob.potLamp) + " W ÷ " + o(Pa.fpNaoAquecimento.valor);
ob.w = m(ob.va * Pa.fpNaoAquecimento.valor);
});
});
Ta.forEach(function (gb) {
if (gb.kind !== "luz" || Va[gb.amb]) return;
var hb = Qa.vaIluminacao(0), ib = gb.potLamp > 0 ? m(gb.potLamp / Pa.fpNaoAquecimento.valor) : 0;
gb.va = Math.max(hb, ib); gb.w = m(gb.va * Pa.fpNaoAquecimento.valor);
gb.vaRegra = "ponto fora de ambiente: " + (gb.potLamp > 0 ? "lâmpada " + gb.potLamp + " W ÷ " + o(Pa.fpNaoAquecimento.valor) + " = " + o(ib) + " VA; " : "sem potência na família; ") +
(ib > hb ? "adotada a lâmpada" : "adotados " + hb + " VA (critério RA para ponto fora de cômodo, nível C)");
});
function eb(gb) {
var hb = Ua[gb.id], ib = ab[l(hb && hb.inst && hb.inst.Comando)], jb = /^elel-ext-(.+)$/.exec(gb.id), kb = null, lb = 1.5;
if (ib && Va[ib.amb]) return Va[ib.amb];
if (jb) { if (Va[jb[1]]) return Va[jb[1]]; jb = jb[1].replace(/-\d+$/, ""); if (Va[jb]) return Va[jb]; }
Oa.ambientes.forEach(function (mb) { if (mb.pav !== gb.pav || !Ra.distPol) return; var nb = Ra.distPol([gb.caixaP[0], gb.caixaP[2]], mb.pts, b("EsqAuto", "./esqauto.js").dentro); if (nb < lb) { lb = nb; kb = mb; } });
return kb;
}
Ta.forEach(function (gb) {
if (gb.kind !== "luz") return;
var hb = Va[gb.amb] || eb(gb);
gb.ambLuz = hb ? hb.id : null; gb.setor = hb ? Qa.setorLuz(hb.tipo.id, hb.cls.grupo, hb.nome) : "social";
gb.pavLuz = gb.pav; if (!hb && Oa.ambientes.length && !Oa.ambientes.some(function (ib) { return ib.pav === gb.pav; })) gb.pavLuz = Oa.ambientes.map(function (ib) { return ib.pav; }).sort(function (ib, jb) { return Math.abs(ib - gb.pav) - Math.abs(jb - gb.pav) || ib - jb; })[0];
});
var fb = {};
Oa.pontos.forEach(function (gb) { if (gb.kind === "tomada" && !Za[gb.id]) (fb[gb.amb || "-"] = fb[gb.amb || "-"] || []).push(gb); });
Object.keys(fb).forEach(function (gb) {
var hb = Va[gb], ib = hb ? hb.cls.grupo : "demais", jb = fb[gb].slice().sort(function (kb, lb) { return kb.id < lb.id ? -1 : 1; });
jb.forEach(function (kb, lb) {
var mb = bb(kb, "tug"), nb = ib === "cozinha_servico" || ib === "banheiro";
mb.va = nb && lb < Sa.qtdTugMolhada.valor ? Sa.vaTugMolhada.valor : Sa.vaTugDemais.valor; mb.w = m(mb.va * Pa.fpNaoAquecimento.valor);
mb.vaRegra = (nb && lb < Sa.qtdTugMolhada.valor ? "600 VA" : "100 VA") + " (NBR 5410 9.5.2.2.2)";
Ta.push(mb);
});
});
Oa.aparelhos.forEach(function (gb) {
var hb = _a[gb.chave]; if (!hb) return;
var ib = hb.q, jb = hb.Q, kb = ib.peca != null && ib.kind == null;
var lb = Y(gb), mb = gb.def;
var nb = kb ? { id: ib.id, kind: "tue", amb: gb.amb || ib.amb, pav: ib.pav, h: ib.h, tipoId: "", caixa: ib.id, caixaP: Ya(ib), circManual: "", familia: false, auto: !!ib.auto } : bb(ib, "tue");
var ob = Va[nb.amb]; nb.ambNome = ob ? ob.nome : ""; nb.grupo = ob ? ob.cls.grupo : "demais"; nb.tipoAmb = ob ? ob.tipo.id : "generico";
nb.kind = "tue"; nb.direta = kb; nb.aparelho = gb.id; nb.aparelhoNome = gb.def.rotulo; nb.aparelhoDef = gb.def.id; nb.tensao = lb.tensao || gb.def.tensao || Pa.tensaoFN.valor;
nb.aquecimento = mb.aquecimento != null ? !!mb.aquecimento : W.test(mb.id); nb.cemig = mb.grupoCemig || X[mb.id] || "b5";
nb.w = jb.potW || 0; nb.placa = !!(lb.potW || lb.tensao); nb.potNivel = mb.potNivel || ""; nb.potConfirmar = mb.confirmar || "";
nb.va = jb.pAr && jb.pAr.VA ? jb.pAr.VA : (nb.aquecimento ? nb.w : m(nb.w / Pa.fpNaoAquecimento.valor));
nb.potPendente = !jb.potW;
if (nb.potPendente && mb.potW === "btu" && ob && ob.area > 0) {
var pb = Qa.potenciaAr(ob.area * Pa.btuPorM2.valor);
if (pb) { nb.w = pb.W; nb.va = pb.VA; nb.potPendente = false; nb.potEstimada = true; }
}
nb.vaRegra = jb.potW && lb.potW ? lb.potW + " W (placa informada no parâmetro Potencia_W do aparelho" + (lb.tensao ? ", " + lb.tensao + " V" : "") + ")" + (nb.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92") : jb.potW ? (jb.pAr ? jb.pAr.VA + " VA (CEMIG ND-5.1 Tabela 9, " + jb.pAr.btuTabela + " BTU/h)" : nb.w + " W (" + (mb.v2 ? (mb.cemig || "sem fonte") + " [nível " + (mb.potNivel || "X") + "]" : "CEMIG ND-5.1 " + (mb.cemig || "Tabelas 8A/8B")) + ")" + (nb.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92")) : (nb.potEstimada ? nb.va + " VA ESTIMADOS (" + o(ob.area) + " m² × " + Pa.btuPorM2.valor + " BTU/h, faixa de " + pb.btuTabela + " BTU/h da CEMIG ND-5.1 Tabela 9): informe a capacidade do aparelho" : "potência da placa pendente");
Ta.push(nb);
});
return Ta;
}
function $(Ma, Na) {
var Oa = j(Ma && Ma.familias).filter(function (_a) { return _a && v(_a.famId); });
var Pa = Oa.filter(function (_a) { return _a.famId === s; })[0] || Oa[0];
if (!Pa) return null;
var Qa = null; try { Qa = typeof Na === "function" ? Na(Pa.famId, Pa.tipoId, Pa.inst) : null; } catch (_a) { Qa = null; }
var Ra = (Qa && Qa.valores) || {}, Sa = k(Pa.inst && Pa.inst.Altura_montagem, k(Ra.Altura_montagem, 1.5)), Ta = k(Ra.Altura, 0.25), Ua = k(Ra.Largura, 0.2), Va = k(Ra.Profundidade, 0.09);
var Wa = k(Pa.rotY, 0), Xa = [Math.sin(Wa), Math.cos(Wa)], Ya = [k(Pa.x, 0) + Xa[0] * Va / 2, k(Pa.y, 0) + Sa, k(Pa.z, 0) + Xa[1] * Va / 2];
var Za = null; try { Za = Pa.inst && Pa.inst.Projeto_eletrico ? JSON.parse(Pa.inst.Projeto_eletrico) : null; } catch (_a) { Za = null; }
return { id: String(Pa.id), f: Pa, p: Ya, topo: [Ya[0], Ya[1] + Ta / 2, Ya[2]], raio: Math.sqrt(Ua * Ua + Ta * Ta) / 2 + 0.15, u: [Math.cos(Wa), -Math.sin(Wa)], dir: Xa,
y: k(Pa.y, 0), hm: Sa, largura: Ua, altura: Ta, profundidade: Va, projeto: Za, existente: true, espacos: k(Ra.Disjuntores, null), material: l(Ra.Material_quadro) };
}
var aa = { circulacao: 0, sala_estar: 1, sala_jantar: 1, cozinha: 2, escritorio: 3, despensa: 3, generico: 3, dormitorio: 4, suite: 4 };
function ba(Ma, Na, Oa, Pa, Qa) {
var Ra = e(), Sa = d().criterios(), Ta = null, Ua = 0, Va = 0, Wa = 0;
Pa.forEach(function (fb) { var gb = Math.max(1, fb.va || 0); Ua += gb; Va += fb.caixaP[0] * gb; Wa += fb.caixaP[2] * gb; });
var Xa = Ua ? [Va / Ua, Wa / Ua] : [0, 0], Ya = 0;
var Za = 0.35, _a = j(Ma.pontos).concat(j(Ma.caixas));
function $a(fb) { return _a.every(function (gb) { return !gb || !gb.p || gb.pav !== fb.pav || q(fb.P, gb.p) >= Za; }); }
function ab(fb) {
Ma.ambientes.forEach(function (gb) {
if (gb.pav !== Ya || aa[gb.tipo.id] == null || gb.cls.grupo === "externa" || gb.cls.grupo === "varanda") return;
var hb = Ra.candidatos(Ma, Na, Oa, gb, Sa).map(function (ib) { ib.pav = gb.pav; return ib; });
hb.forEach(function (ib) {
if (fb && !$a(ib)) return;
var jb = Qa.quadroAltura.valor, kb = [0, -0.15, 0.15].every(function (mb) {
var nb = { w: ib.w, t: ib.t + mb, P: [ib.P[0] + Math.cos(k(ib.w.rotY, 0)) * mb, ib.P[1] - Math.sin(k(ib.w.rotY, 0)) * mb], dir: ib.dir, pav: ib.pav };
return !Ra.verificar(Ma, Sa, nb, jb, {}) && !Ra.verificar(Ma, Sa, nb, jb + 0.15, {}) && !Ra.verificar(Ma, Sa, nb, jb - 0.15, {});
});
if (!kb) return;
var lb = aa[gb.tipo.id] * 3 + q(ib.P, Xa);
if (!Ta || lb < Ta.sc - 1e-9) Ta = { sc: lb, c: ib, a: gb };
});
});
}
ab(true); if (!Ta) ab(false);
if (!Ta) return null;
var bb = Ta.c, cb = Ta.a, db = 0.12, eb = 0.50;
return { id: null, novo: true, cand: bb, amb: cb.id, ambNome: cb.nome, p: [bb.P[0] - bb.dir[0] * db / 2, k(cb.base, 0) + Qa.quadroAltura.valor, bb.P[1] - bb.dir[1] * db / 2], topo: [bb.P[0] - bb.dir[0] * 0.03, k(cb.base, 0) + Qa.quadroAltura.valor + eb / 2, bb.P[1] - bb.dir[1] * 0.03],
raio: 0.5, u: [Math.cos(k(bb.w.rotY, 0)), -Math.sin(k(bb.w.rotY, 0))], dir: bb.dir, rotY: bb.rotY, y: k(cb.base, 0), hm: Qa.quadroAltura.valor, largura: 0.40, altura: eb, profundidade: db,
regra: "térreo, no ambiente de menor restrição (circulação → sala → cozinha → demais → dormitório; nunca banheiro, área de serviço, varanda ou área externa), na parede livre (fora de vão, porta e móvel) mais perto do centro de carga, centro a " + o(Qa.quadroAltura.valor) + " m (critério RA; 6.5.4.8 pede fácil acesso)" };
}
function ca(Ma, Na) {
var Oa = Na.luzIbMax.valor * Na.tensaoFN.valor + 1e-6, Pa = Na.luzPontosMax.valor;
function Qa(ib) { return ib.reduce(function (jb, kb) { return jb + kb.va; }, 0); }
function Ra(ib) { return Qa(ib) <= Oa && ib.reduce(function (jb, kb) { return jb + kb.n; }, 0) <= Pa; }
if (!Ma.length) return [];
var Sa = Math.max(Math.ceil(Qa(Ma) / Oa - 1e-9), Math.ceil(Ma.reduce(function (ib, jb) { return ib + jb.n; }, 0) / Pa - 1e-9), Ma.filter(function (ib) { return !ib.solta; }).length >= 4 ? Na.luzCircuitosMin.valor : 1), Ta = [];
["social", "servico", "intimo"].forEach(function (ib) {
var jb = [];
Ma.forEach(function (kb) { if (kb.setor !== ib) return; var lb = jb.filter(function (mb) { return Ra(mb.concat([kb])); })[0]; if (lb) lb.push(kb); else jb.push([kb]); });
Ta = Ta.concat(jb);
});
function Ua(ib) { var jb = {}; ib.forEach(function (kb) { jb[kb.setor] = 1; }); return Object.keys(jb).length > 1 && jb.intimo ? 1.25 : 1; }
while (Ta.length > Sa) {
var Va = null;
for (var Wa = 0; Wa < Ta.length; Wa++) for (var Xa = Wa + 1; Xa < Ta.length; Xa++) { var Ya = Ta[Wa].concat(Ta[Xa]); if (Ra(Ya) && (!Va || Qa(Ya) * Ua(Ya) < Va.k - 1e-9)) Va = { i: Wa, j: Xa, k: Qa(Ya) * Ua(Ya), s: Ya }; }
if (!Va) break;
Ta[Va.i] = Va.s; Ta.splice(Va.j, 1);
}
while (Ta.length < Sa) {
var Za = -1; Ta.forEach(function (ib, jb) { if (ib.length > 1 && (Za < 0 || Qa(ib) > Qa(Ta[Za]))) Za = jb; });
if (Za < 0) break;
var _a = Ta[Za], $a = 1, ab = Infinity;
for (var bb = 1; bb < _a.length; bb++) { var cb = Math.abs(Qa(_a.slice(0, bb)) - Qa(_a.slice(bb))); if (cb < ab - 1e-9) { ab = cb; $a = bb; } }
Ta.splice(Za, 1, _a.slice(0, $a), _a.slice($a));
}
for (var db = 0; db < 10 && Ta.length > 1; db++) {
Ta.sort(function (ib, jb) { return Qa(jb) - Qa(ib); });
var eb = Ta[0], fb = Ta[Ta.length - 1], gb = Qa(eb) / Math.max(1, Qa(fb)), hb = null; if (gb <= Na.luzEquilibrio.valor + 1e-9 || eb.length < 2) break;
eb.forEach(function (ib) { var jb = fb.concat([ib]), kb = Qa(eb) - ib.va, lb = Qa(jb), mb = Math.max(kb, lb) / Math.max(1, Math.min(kb, lb)); if (Ra(jb) && mb < gb - 0.05 && (!hb || mb < hb.k)) hb = { k: mb, u: ib }; });
if (!hb) break;
eb.splice(eb.indexOf(hb.u), 1); fb.push(hb.u);
}
return Ta.sort(function (ib, jb) { return Ma.indexOf(ib[0]) - Ma.indexOf(jb[0]); });
}
function da(Ma, Na, Oa) {
var Pa = {}, Qa = [];
function Ra(Sa, Ta) { return Sa.reduce(function (Ua, Va) { var Wa = Ta[Va]; return Ua + (Wa && Wa.kind === "luz" ? Wa.va : 0); }, 0); }
j(Ma).forEach(function (Sa) { if (Sa.tipo !== "luz") return; var Ta = Sa.pontos.map(function (Ua) { return Na[Ua]; }).filter(function (Ua) { return Ua && Ua.kind === "luz"; })[0]; if (Ta) (Pa[Ta.pavLuz] = Pa[Ta.pavLuz] || []).push(Sa); });
Object.keys(Pa).sort().forEach(function (Sa) {
var Ta = Pa[Sa]; if (Ta.length < 2) return;
var Ua = Ta.map(function (_a) { return Ra(_a.pontos, Na); }), Va = Math.max.apply(null, Ua), Wa = Math.min.apply(null, Ua), Xa = [], Ya = {};
Object.keys(Na).forEach(function (_a) { var $a = Na[_a]; if ($a.kind !== "luz" || String($a.pavLuz) !== Sa) return; var ab = {}; Object.keys($a).forEach(function (bb) { ab[bb] = $a[bb]; }); ab.circManual = ""; Xa.push(ab); Ya[_a] = ab; });
var Za = ha(Xa, null, Oa, null).circuitos.map(function (_a) { return Ra(_a.pontos, Ya); });
Qa.push({ pav: Sa, circuitos: Ta.map(function (_a) { return _a.id; }), maior: m(Va), menor: m(Wa), razao: m(Va / Math.max(1, Wa)), razaoNova: m(Math.max.apply(null, Za) / Math.max(1, Math.min.apply(null, Za))), novos: Za.map(m) });
});
return Qa;
}
function ea(Ma) { return Ma.grupo === "cozinha_servico" ? "tug-amb-" + Ma.amb : (Ma.grupo === "banheiro" ? "tug-banho-" + Ma.pav : (Ma.grupo === "externa" || Ma.grupo === "varanda" ? "tug-ext-" + Ma.pav : "tug-geral-" + Ma.pav)); }
function fa(Ma, Na) { return Na.divisaoPorUso.valor >= 1 && Ma.kind === "tue" && !Ma.direta && !Ma.potPendente && !Ma.potEstimada && Ma.va > 0 && Math.abs(k(Ma.tensao, 0) - Na.tensaoFN.valor) <= 1 && Ma.va / Ma.tensao <= d().criterios().correnteExclusivo.valor + 1e-9; }
function ga(Ma, Na, Oa) { var Pa = {}; Object.keys(Ma).forEach(function (Qa) { Pa[Qa] = Ma[Qa]; }); Pa[Na] = { valor: Oa }; return Pa; }
function ha(Ma, Na, Oa, Pa) {
var Qa = ia(Ma, Na, Oa, Pa), Ra = Oa.tugIbAlvo ? Oa.tugIbAlvo.valor : Oa.tugIbMax.valor; if (!(Ra < Oa.tugIbMax.valor)) return Qa;
var Sa = ia(Ma, Na, ga(Oa, "tugIbMax", Ra), Pa);
return Sa.circuitos.length <= Qa.circuitos.length ? Sa : Qa;
}
function ia(Ma, Na, Oa, Pa) {
var Qa = [], Ra = {}, Sa = {}, Ta = [];
function Ua(mb, nb, ob, pb) { var qb = { id: mb, tipo: nb, chave: ob, nome: pb, pontos: [] }; Qa.push(qb); Ra[mb] = qb; return qb; }
var Va = 0; function Wa() { Va++; return "C" + Va; }
j(Na && Na.circuitos).forEach(function (mb) { var nb = /^C(\d+)$/.exec(mb.id || ""); if (nb) Va = Math.max(Va, +nb[1]); });
Ma.forEach(function (mb) { var nb = /^C(\d+)$/.exec(mb.circManual || ""); if (nb) Va = Math.max(Va, +nb[1]); });
var Xa = {}; Ma.forEach(function (mb) { Xa[mb.id] = mb; });
j(Na && Na.circuitos).forEach(function (mb) {
var nb = Ua(mb.id, mb.tipo, mb.chave, mb.nome); nb.guardado = mb;
j(mb.pontos).forEach(function (ob) { if (Xa[ob] && !Sa[ob]) { nb.pontos.push(ob); Sa[ob] = nb.id; } });
});
Ma.forEach(function (mb) {
if (!mb.circManual || Sa[mb.id] === mb.circManual) return;
if (Sa[mb.id]) { var nb = Ra[Sa[mb.id]]; nb.pontos.splice(nb.pontos.indexOf(mb.id), 1); }
var ob = Ra[mb.circManual] || Ua(mb.circManual, mb.kind === "tue" ? "tue" : (mb.kind === "tug" ? "tug" : "luz"), mb.kind === "tug" ? ea(mb) : (mb.kind === "tue" ? "tue-" + mb.id : "luz-" + mb.pav), "");
ob.pontos.push(mb.id); Sa[mb.id] = ob.id; ob.manual = true;
});
var Ya = Pa && Pa.p ? [Pa.p[0], Pa.p[2]] : [0, 0];
function Za(mb) { return mb.slice().sort(function (nb, ob) { return q([nb.caixaP[0], nb.caixaP[2]], Ya) - q([ob.caixaP[0], ob.caixaP[2]], Ya) || (nb.id < ob.id ? -1 : 1); }); }
function _a(mb, nb) {
var ob = mb.pontos.reduce(function (qb, rb) { return qb + (Xa[rb] ? Xa[rb].va : 0); }, 0) + nb.va;
if (mb.tipo === "tug") return ob / Oa.tensaoFN.valor <= Oa.tugIbMax.valor + 1e-9 && mb.pontos.length + 1 <= Oa.tugPontosMax.valor;
if (mb.tipo === "luz") { var pb = mb.pontos.filter(function (qb) { return Xa[qb] && Xa[qb].kind === "luz"; }).length + (nb.kind === "luz" ? 1 : 0); return ob / Oa.tensaoFN.valor <= Oa.luzIbMax.valor + 1e-9 && pb <= Oa.luzPontosMax.valor; }
return false;
}
var $a = Ma.filter(function (mb) { return !Sa[mb.id]; });
function ab(mb) { return mb.kind === "tug" || fa(mb, Oa); }
var bb = {}; Ma.forEach(function (mb) { if (mb.grupo === "banheiro" && ab(mb)) (bb[mb.pav] = bb[mb.pav] || {})[mb.amb] = 1; });
var cb = {}; Ma.forEach(function (mb) { if ((mb.grupo === "externa" || mb.grupo === "varanda") && ab(mb)) cb[mb.pav] = (cb[mb.pav] || 0) + 1; });
function db(mb) {
var nb = ea(mb);
if (Oa.divisaoPorUso.valor >= 1 && (mb.grupo === "externa" || mb.grupo === "varanda") && cb[mb.pav] <= 2 && !Qa.some(function (ob) { return ob.chave === nb; })) return "tug-geral-" + mb.pav;
if (Oa.divisaoPorUso.valor < 1 || mb.grupo !== "banheiro" || Object.keys(bb[mb.pav] || {}).length > 1 || Qa.some(function (ob) { return ob.chave === nb; })) return nb;
return "tug-geral-" + mb.pav;
}
function eb(mb) {
var nb = mb.reduce(function (rb, sb) { return rb + sb.va; }, 0), ob = Math.max(2, Math.ceil(nb / Oa.tensaoFN.valor / Oa.tugIbMax.valor - 1e-9), Math.ceil(mb.length / Oa.tugPontosMax.valor - 1e-9));
for (; ob < mb.length; ob++) {
var pb = []; for (var qb = 0; qb < ob; qb++) pb.push({ va: 0, L: [] });
mb.slice().sort(function (rb, sb) { return sb.va - rb.va || (rb.id < sb.id ? -1 : 1); }).forEach(function (rb) { pb.sort(function (sb, tb) { return sb.va - tb.va || sb.L.length - tb.L.length; }); pb[0].va += rb.va; pb[0].L.push(rb); });
if (pb.every(function (rb) { return rb.va / Oa.tensaoFN.valor <= Oa.tugIbMax.valor + 1e-9 && rb.L.length <= Oa.tugPontosMax.valor; })) return pb.map(function (rb) { return rb.L; });
}
return null;
}
Za($a.filter(function (mb) { return mb.kind === "tue" && !fa(mb, Oa); })).forEach(function (mb) { var nb = Ua(Wa(), "tue", "tue-" + mb.id, ""); nb.pontos.push(mb.id); Sa[mb.id] = nb.id; });
function fb(mb, nb) {
var ob = mb.pontos.reduce(function (qb, rb) { return qb + (Xa[rb] ? Xa[rb].va : 0); }, 0) + nb.reduce(function (qb, rb) { return qb + rb.va; }, 0);
if (mb.tipo === "tug") return ob / Oa.tensaoFN.valor <= Oa.tugIbMax.valor + 1e-9 && mb.pontos.length + nb.length <= Oa.tugPontosMax.valor;
var pb = mb.pontos.filter(function (qb) { return Xa[qb] && Xa[qb].kind === "luz"; }).length + nb.filter(function (qb) { return qb.kind === "luz"; }).length;
return ob / Oa.tensaoFN.valor <= Oa.luzIbMax.valor + 1e-9 && pb <= Oa.luzPontosMax.valor;
}
function gb(mb) { return mb.kind === "luz" && mb.ambLuz != null ? mb.ambLuz : mb.amb; }
function hb(mb) { var nb = {}, ob = []; mb.forEach(function (pb) { var qb = gb(pb); if (!nb[qb]) { nb[qb] = []; ob.push(qb); } nb[qb].push(pb); }); return ob.map(function (pb) { return nb[pb]; }); }
function ib(mb, nb) {
hb(Za($a.filter(function (ob) { return (mb === "luz" ? ob.kind === "luz" : ab(ob)) && !Sa[ob.id]; }))).forEach(function (ob) {
var pb = nb(ob[0]), qb = gb(ob[0]);
var rb = Qa.filter(function (vb) { return vb.tipo === mb && vb.chave === pb && vb.pontos.some(function (wb) { return Xa[wb] && gb(Xa[wb]) === qb && Xa[wb].kind !== "interruptor"; }) && fb(vb, ob); })[0] ||
(mb === "luz" ? Qa.filter(function (vb) { return vb.tipo === mb && vb.chave === pb && fb(vb, ob) && vb.pontos.some(function (wb) { return Xa[wb] && Xa[wb].kind === "luz" && Xa[wb].setor === ob[0].setor; }); })[0] : null) ||
Qa.filter(function (vb) { return vb.tipo === mb && vb.chave === pb && fb(vb, ob); })[0];
var sb = !rb && mb === "tug" && Oa.divisaoPorUso.valor >= 1 && /^tug-amb-/.test(pb) ? eb(ob) : null;
if (sb && !fb({ tipo: "tug", pontos: [] }, ob)) { sb.forEach(function (vb) { var wb = Ua(Wa(), mb, pb, ""); vb.forEach(function (xb) { wb.pontos.push(xb.id); Sa[xb.id] = wb.id; }); }); return; }
if (!rb) { var tb = Ua(Wa(), mb, pb, ""); if (fb(tb, ob)) rb = tb; else {
var ub = tb; ob.forEach(function (vb) { if (!_a(ub, vb)) ub = Ua(Wa(), mb, pb, ""); ub.pontos.push(vb.id); Sa[vb.id] = ub.id; }); return; } }
ob.forEach(function (vb) { rb.pontos.push(vb.id); Sa[vb.id] = rb.id; });
});
}
ib("tug", db);
var jb = {}; Qa.forEach(function (mb) { if (mb.tipo === "luz") jb[mb.chave] = 1; });
var kb = {}; Za($a.filter(function (mb) { return mb.kind === "luz" && !Sa[mb.id] && !jb["luz-" + mb.pavLuz]; })).forEach(function (mb) { (kb[mb.pavLuz] = kb[mb.pavLuz] || []).push(mb); });
Object.keys(kb).sort().forEach(function (mb) {
var nb = ga(Oa, "luzIbMax", Math.min(Oa.luzIbMax.valor, Oa.luzIbAlvo ? Oa.luzIbAlvo.valor : Oa.luzIbMax.valor)), ob = [], pb = Oa.luzIbMax.valor * Oa.tensaoFN.valor + 1e-6, qb = nb.luzIbMax.valor * Oa.tensaoFN.valor + 1e-6;
hb(kb[mb]).forEach(function (rb) {
var sb = [[]], tb = 0, ub = rb.length <= Oa.luzPontosMax.valor && rb.reduce(function (vb, wb) { return vb + wb.va; }, 0) <= pb ? pb : qb;
rb.forEach(function (vb) { if (sb[sb.length - 1].length && (tb + vb.va > ub || sb[sb.length - 1].length >= Oa.luzPontosMax.valor)) { sb.push([]); tb = 0; } sb[sb.length - 1].push(vb); tb += vb.va; });
sb.forEach(function (vb) { ob.push({ pontos: vb, setor: vb[0].setor || "social", solta: vb[0].ambLuz == null, n: vb.length, va: vb.reduce(function (wb, xb) { return wb + xb.va; }, 0) }); });
});
ob = ob.filter(function (rb) { return rb.va <= pb; });
ca(ob, nb).forEach(function (rb) { var sb = Ua(Wa(), "luz", "luz-" + mb, ""); rb.forEach(function (tb) { tb.pontos.forEach(function (ub) { sb.pontos.push(ub.id); Sa[ub.id] = sb.id; }); }); });
});
ib("luz", function (mb) { return "luz-" + mb.pavLuz; });
$a.filter(function (mb) { return mb.kind === "interruptor" && !Sa[mb.id]; }).forEach(function (mb) {
var nb = Qa.filter(function (ob) { return ob.tipo === "luz" && ob.pontos.some(function (pb) { return Xa[pb] && Xa[pb].kind === "luz" && Xa[pb].amb === mb.amb; }); })[0];
if (!nb) { Ta.push("Interruptor " + mb.id + " sem luminária no ambiente: ficou fora dos circuitos."); return; }
nb.pontos.push(mb.id); Sa[mb.id] = nb.id;
});
Qa = Qa.filter(function (mb) { return mb.pontos.length; });
Qa.forEach(function (mb) {
var nb = mb.pontos.map(function (qb) { return Xa[qb]; }).filter(Boolean), ob = [];
nb.forEach(function (qb) { if (qb.ambNome && ob.indexOf(qb.ambNome) < 0) ob.push(qb.ambNome); });
var pb = mb.tipo === "tue" ? (nb[0].aparelhoNome || "Uso específico") + (nb[0].ambNome ? " — " + nb[0].ambNome : "") : (mb.tipo === "luz" ? "Iluminação" : "Tomadas") + (ob.length ? " — " + ob.join(", ") : "");
if (!mb.nome) { mb.nome = pb; mb.nomeNovo = true; }
});
var lb = {}; Qa.forEach(function (mb) { if (mb.nomeNovo) (lb[mb.nome] = lb[mb.nome] || []).push(mb); });
Object.keys(lb).forEach(function (mb) { if (lb[mb].length > 1) lb[mb].forEach(function (nb, ob) { nb.nome = mb + " (" + (ob + 1) + ")"; }); });
Qa.forEach(function (mb) { delete mb.nomeNovo; });
return { circuitos: Qa, ondeEsta: Sa, avisos: Ta };
}
function ja(Ma, Na) {
var Oa = c(), Pa = Oa.CEMIG, Qa = 0, Ra = { b1: [], b3: [], b4: [], b5: [], c: [], d: [] }, Sa = [], Ta = false;
Ma.forEach(function (mb) {
if (mb.kind === "luz" || mb.kind === "tug") Qa += mb.va;
if (mb.kind === "tue") { Ra[mb.cemig || "b5"].push(mb); if (mb.tensao > Na.tensaoFN.valor + 1) Ta = true; }
});
var Ua = Qa / 1000, Va = Oa.fdTabela10(Ua), Wa = Ua * Va / Na.fpNaoAquecimento.valor;
function Xa(mb, nb) { if (!mb.length) return 0; var ob = mb.reduce(function (pb, qb) { return pb + qb.w / 1000; }, 0); return ob * Oa.fdTabela13(mb.length) / (nb ? 1 : Na.fpNaoAquecimento.valor); }
var Ya = Xa(Ra.b1, true), Za = Xa(Ra.b4, false), _a = Xa(Ra.b5, false);
var $a = Ra.b3.filter(function (mb) { return mb.w <= 3500; }), ab = Ra.b3.filter(function (mb) { return mb.w > 3500; });
var bb = ($a.length ? $a.reduce(function (mb, nb) { return mb + nb.w / 1000; }, 0) * Oa.fdTabela12($a.length, false) : 0) + (ab.length ? ab.reduce(function (mb, nb) { return mb + nb.w / 1000; }, 0) * Oa.fdTabela12(ab.length, true) : 0);
var cb = Ra.c.length ? Ra.c.reduce(function (mb, nb) { return mb + nb.va / 1000; }, 0) * Oa.fdTabela13(Ra.c.length) : 0;
var db = Ra.d.reduce(function (mb, nb) { return mb + nb.w / 1000 / Na.fpNaoAquecimento.valor; }, 0);
if (Ra.d.length) Sa.push("Motores (" + Ra.d.map(function (mb) { return mb.aparelhoNome; }).join(", ") + "): a demanda das Tabelas 14 e 15 da ND-5.1 não foi transcrita — entrou 100 % da potência (conservador) — conferir.");
var eb = Ma.filter(function (mb) { return mb.kind === "tue"; }).reduce(function (mb, nb) { return mb + nb.w / 1000; }, 0);
var fb = Ua + eb, gb = Wa + Ya + bb + Za + _a + cb + db;
var hb = o(fb) + " kVA (somado como kW, a favor da segurança; fator de potência não aplicado — o RT pode reduzir)";
var ib, jb = null, kb;
if (fb <= Pa.tipos.A.ate_kW + 1e-9 && !Ta) { ib = "A"; kb = "carga instalada " + hb + " ≤ 8 kW, sem aparelho em 220 V (" + Pa.tipos.A.item + ")"; }
else if (fb <= Pa.tipos.B.ate_kW + 1e-9) { ib = "B"; kb = "carga instalada " + hb + " ≤ 16 kW" + (Ta && fb <= 8 ? " (aparelho em 220 V pede 2 fases)" : "") + " (" + Pa.tipos.B.item + ")"; }
else if (fb <= Pa.tipos.C.ate_kW + 1e-9 && gb <= Pa.tipos.C.demandaAte_kVA + 1e-9) { ib = "C"; kb = "carga instalada " + hb + " acima de 16 kW e até 75 kW, demanda " + o(gb) + " kVA ≤ 75 kVA (" + Pa.tipos.C.item + ")"; }
else { ib = null; kb = "carga instalada " + hb + " / demanda " + o(gb) + " kVA acima do tipo C: medição indireta (ND-5.1 Tabela 4, não transcrita) — pendência"; Sa.push("Fornecimento acima do tipo C da ND-5.1: " + kb + "."); }
if (ib === "A") jb = Pa.tabela1.dados[0]; else if (ib === "B") jb = Pa.tabela1.dados[1];
else if (ib === "C") Pa.tabela2.dados.forEach(function (mb) { if (!jb && gb <= mb[2] + 1e-9) jb = mb; });
var lb = jb ? { faixa: jb[0], fios: jb[3], fases: jb[4], disjuntor_A: jb[5], condutor_mm2: jb[6], eletrodutoPVC_mm: jb[7], eletrodutoAco_mm: jb[8], aterramento_mm2: jb[9], hastes: jb[10], pe_mm2: jb[11],
tabela: ib === "C" ? Pa.tabela2.item : Pa.tabela1.item } : null;
return { cargaInstaladaTexto: hb, cargaInstalada_kW: m(fb), luzTomadas_kW: m(Ua), fdLuzTomadas: Va, a: m(Wa), b1: m(Ya), b3: m(bb), b4: m(Za), b5: m(_a), c: m(cb), d: m(db), demanda_kVA: m(gb),
tipo: ib, motivoTipo: kb, entrada: lb, tem220: Ta, pendencias: Sa,
fonte: Pa.fonte + ", " + Pa.demanda.item + " (" + Pa.demanda.formula + "; " + Pa.tabela10.item + ", " + Pa.tabela12.item + ", " + Pa.tabela13.item + ")",
grupos: { b1: Ra.b1.length, b3: Ra.b3.length, b4: Ra.b4.length, b5: Ra.b5.length, c: Ra.c.length, d: Ra.d.length } };
}
function ka(Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = Ra.drCircuitosMax.valor, Ta = Object.keys(Na), Ua = 1.02 * Math.max.apply(null, Ta.map(function (Za) { return Na[Za]; }));
function Va(Za, _a) { return Ma.filter(function ($a) { return $a.fases === Za && !!Qa($a) === _a; }); }
function Wa(Za) { return !Pa[Za.id]; }
for (var Xa = 0; Xa < 6; Xa++) {
var Ya = null;
Ta.forEach(function (Za) { Ta.forEach(function (_a) {
if (Za === _a) return; var $a = Va(Za, true), ab = $a.length, bb = Va(_a, true).length;
for (var cb = 1; cb <= Sa && cb <= ab; cb++) {
if (Math.ceil((ab - cb) / Sa) + Math.ceil((bb + cb) / Sa) >= Math.ceil(ab / Sa) + Math.ceil(bb / Sa)) continue;
var db = $a.filter(Wa), eb = Va(_a, false).filter(Wa), fb = [], gb = 0;
for (var hb = 0; hb < cb && db.length; hb++) {
var ib = null; db.forEach(function (kb) { [null].concat(eb).forEach(function (lb) { var mb = gb + Oa(kb) - (lb ? Oa(lb) : 0), nb = Math.max(Na[Za] - mb, Na[_a] + mb); if (!ib || nb < ib.s - 1e-9) ib = { s: nb, x: kb, y: lb, m: mb }; }); });
fb.push(ib); gb = ib.m; db.splice(db.indexOf(ib.x), 1); if (ib.y) eb.splice(eb.indexOf(ib.y), 1);
}
if (fb.length < cb) continue; var jb = Math.max(Na[Za] - gb, Na[_a] + gb);
if (jb <= Ua + 1e-6 && (!Ya || jb < Ya.pico - 1e-9)) Ya = { f: Za, g: _a, tr: fb, d: gb, pico: jb };
}
}); });
if (!Ya) return;
Ya.tr.forEach(function (Za) { Za.x.fases = Ya.g; if (Za.y) Za.y.fases = Ya.f; }); Na[Ya.f] -= Ya.d; Na[Ya.g] += Ya.d;
}
}
function la(Ma, Na, Oa, Pa, Qa) {
var Ra = Oa === "C" ? ["A", "B", "C"] : (Oa === "B" ? ["A", "B"] : ["A"]), Sa = {}; Ra.forEach(function (Xa) { Sa[Xa] = 0; });
function Ta(Xa) { return Xa && Xa.split("").every(function (Ya) { return Ra.indexOf(Ya) >= 0; }); }
function Ua(Xa) { return Xa.pontos.reduce(function (Ya, Za) { return Ya + (Na[Za] ? Na[Za].va : 0); }, 0); }
var Va = Ma.slice().sort(function (Xa, Ya) { return Ua(Ya) - Ua(Xa) || (Xa.id < Ya.id ? -1 : 1); });
Va.forEach(function (Xa) { var Ya = Xa.guardado; if (Ya && Ta(Ya.fases) && (Ya.fases.length === 2) === (Xa.tensao > Pa.tensaoFN.valor + 1)) { Xa.fases = Ya.fases; Xa.fases.split("").forEach(function (Za) { Sa[Za] += Ua(Xa) / Xa.fases.length; }); } });
var Wa = {}; Va.forEach(function (Xa) { if (Xa.fases) Wa[Xa.id] = 1; });
Va.forEach(function (Xa) {
if (Xa.fases) return;
if (Xa.tensao > Pa.tensaoFN.valor + 1) {
if (Ra.length < 2) { Xa.fases = null; return; }
var Ya = Ra.length === 3 ? ["AB", "BC", "CA"] : ["AB"], Za = Ya.sort(function ($a, ab) { return (Sa[$a[0]] + Sa[$a[1]]) - (Sa[ab[0]] + Sa[ab[1]]); })[0];
Xa.fases = Za; Sa[Za[0]] += Ua(Xa) / 2; Sa[Za[1]] += Ua(Xa) / 2;
} else { var _a = Ra.slice().sort(function ($a, ab) { return Sa[$a] - Sa[ab]; })[0]; Xa.fases = _a; Sa[_a] += Ua(Xa); }
});
if (Qa && Ra.length > 1) ka(Va, Sa, Ua, Wa, Qa, Pa);
return { fases: Ra, carga: Sa };
}
function ma(Ma, Na, Oa) {
var Pa = {};
function Qa(Ua, Va, Wa) { var Xa = Pa[Ua] || (Pa[Ua] = { F: 0, N: 0, PE: 0, R: 0 }); Xa[Va] = Math.max(Xa[Va], Wa); }
var Ra = Ma.pontos.map(function (Ua) { return Na[Ua]; }).filter(Boolean);
if (Ma.tipo !== "luz") {
Ra.forEach(function (Ua) { var Va = Oa[Ua.id]; if (!Va) return; Va.trechos.forEach(function (Wa) { Qa(Wa, "F", Ma.fases && Ma.fases.length === 2 ? 2 : 1); if (!(Ma.fases && Ma.fases.length === 2)) Qa(Wa, "N", 1); Qa(Wa, "PE", 1); }); });
return Pa;
}
var Sa = {}, Ta = {};
Ra.forEach(function (Ua) {
var Va = Oa[Ua.id]; if (!Va) return;
Va.trechos.forEach(function (Wa) { if (Ua.kind === "luz") Sa[Wa] = (Sa[Wa] || []).concat([Ua]); else Ta[Wa] = (Ta[Wa] || []).concat([Ua]); });
});
Object.keys(Sa).forEach(function (Ua) {
Qa(Ua, "F", 1); Qa(Ua, "N", 1); Qa(Ua, "PE", 1);
Sa[Ua].forEach(function (Va) {
var Wa = Ra.filter(function (Xa) { return Xa.kind === "interruptor" && Xa.amb === Va.amb; });
if (Wa.length && Wa.every(function (Xa) { var Ya = Oa[Xa.id]; return !Ya || Ya.trechos.indexOf(Ua) < 0; })) Qa(Ua, "R", 1);
});
});
Object.keys(Ta).forEach(function (Ua) {
if (Sa[Ua]) return;
Qa(Ua, "F", 1); Qa(Ua, "R", Ta[Ua].some(function (Va) { return Va.paralelo; }) ? 2 : 1);
});
return Pa;
}
function na(Ma) { return Ma.F + Ma.N + Ma.PE + Ma.R; }
function oa(Ma, Na, Oa, Pa, Qa) {
var Ra = c(), Sa = Ma.tensao, Ta = Ma.pontos.map(function (jb) { return Na[jb]; }).filter(Boolean);
var Ua = Ta.reduce(function (jb, kb) { return jb + kb.va; }, 0), Va = Ua / Sa;
var Wa = Ma.tipo === "luz" ? Ra.T47.iluminacao : Ra.T47.forca, Xa = Ra.fatorTemperatura(Pa.tempAmbiente.valor), Ya = Ra.fatorAgrupamento(Oa.nAgrup);
var Za = Ra.QUEDA.terminal_pct, _a = Ra.QUEDA.entregaSecundaria_pct - (Qa && Qa.dvAlim != null ? Qa.dvAlim : Pa.quedaAlimentadorMax.valor), $a = Math.min(Za, _a);
function ab(jb) { var kb = Ra.r70(jb); return kb == null ? Infinity : 200 * (kb / 1000) * Oa.L * Va / Sa; }
function bb(jb) { var kb = Ra.DISJUNTORES_A; for (var lb = 0; lb < kb.length; lb++) if (kb[lb] >= jb - 1e-9) return kb[lb]; return null; }
var cb = bb(Math.max(Va, 0.01)), db = null, eb = [];
if (cb == null) eb.push("corrente de projeto " + o(Va) + " A acima do maior disjuntor DIN da SINAPI (50 A)");
var fb = Ma.guardado;
function gb(jb, kb) {
var lb = Ra.iz(Oa.metodo.ref, 2, jb); if (lb == null || kb == null) return null;
var mb = lb * Xa * Ya, nb = ab(jb);
return { S: jb, In: kb, iz: lb, izc: m(mb), dv: m(nb), ok: jb >= Wa - 1e-9 && Va <= kb + 1e-9 && kb <= mb + 1e-9 && nb <= $a + 1e-9 };
}
if (fb && fb.secao && fb.disjuntor) { var hb = gb(Number(fb.secao), Number(fb.disjuntor)); if (hb && hb.ok && (!cb || hb.In >= cb)) { db = hb; db.mantido = true; } }
if (!db && cb != null) Ra.SECOES.forEach(function (jb) { if (db || jb < Wa - 1e-9) return; var kb = gb(jb, cb); if (kb && kb.ok) db = kb; });
if (!db) {
var ib = gb(16, cb || 50); db = ib || { S: 16, In: cb || 50, iz: null, izc: null, dv: null };
db.ok = false;
if (cb != null) eb.push("nenhuma seção até 16 mm² atende Iz e a queda de tensão (" + (ib ? "16 mm²: Iz corrigida " + o(ib.izc) + " A, ΔV " + o(ib.dv) + " %" : "") + ") — divida o circuito");
}
return { va: m(Ua), ib: m(Va), V: Sa, secMin: Wa, ft: Xa, fa: Ya, nAgrup: Oa.nAgrup, metodo: Oa.metodo, L: m(Oa.L), estimado: !!Oa.estimado,
secao: db.S, In: db.In, iz: db.iz, izc: db.izc, dv: db.dv, limiteQueda: $a, ok: !!db.ok, mantido: !!db.mantido, pe: Ra.secaoPE(db.S), motivos: eb };
}
function pa(Ma, Na, Oa) {
var Pa = c(), Qa = {}; Oa.ambientes.forEach(function (Ua) { Qa[Ua.id] = Ua; });
var Ra = Ma.pontos.map(function (Ua) { return Na[Ua]; }).filter(Boolean), Sa = [];
Ra.forEach(function (Ua) {
if (Ua.kind === "interruptor") return;
var Va = Qa[Ua.amb], Wa = Ua.grupo, Xa = Ua.tipoAmb, Ya = Va ? k(Va.pe, 2.6) : 2.6, Za = Ua.kind === "luz" ? Math.min(k(Ua.h, Ya), Ya) : k(Ua.h, 0);
if (Wa === "banheiro" || (Va && Va.temBanho)) { Sa.push("a"); return; }
if ((Wa === "externa" || Wa === "varanda") && Ua.kind !== "luz") { Sa.push("b"); return; }
if (Wa === "cozinha_servico" || Xa === "garagem") { if (Ua.kind === "luz" && Za >= Pa.DR.nota3_luzAltura_m - 1e-9) return; Sa.push("d"); }
});
var Ta = []; Sa.forEach(function (Ua) { if (Ta.indexOf(Ua) < 0) Ta.push(Ua); });
return Ta.sort();
}
function qa(Ma, Na, Oa) {
var Pa = c(), Qa = [], Ra = 0;
var Sa = {};
Ma.filter(function (Ua) { return Ua.dr && Ua.dr.length; }).forEach(function (Ua) { (Sa[Ua.fases || "?"] = Sa[Ua.fases || "?"] || []).push(Ua); });
function Ta(Ua, Va, Wa) { var Xa = Oa != null ? Math.min(Va, Oa) : Va; return Math.max(Ua, Wa, Xa); }
Object.keys(Sa).sort().forEach(function (Ua) {
var Va = null;
Sa[Ua].forEach(function (Wa) {
var Xa = Wa.dim.ib, Ya = k(Wa.dim.In, 0);
function Za(_a) { var $a = Pa.DR_A; for (var ab = 0; ab < $a.length; ab++) if ($a[ab] >= _a - 1e-9) return $a[ab]; return null; }
if (Va && Va.circuitos.length < Na.drCircuitosMax.valor && Za(Ta(Va.somaIb + Xa, Va.somaIn + Ya, Math.max(Va.maxIn, Ya))) != null) {
Va.circuitos.push(Wa.id); Va.somaIb += Xa; Va.somaIn += Ya; Va.maxIn = Math.max(Va.maxIn, Ya); Va.In = Za(Ta(Va.somaIb, Va.somaIn, Va.maxIn));
} else {
Va = { id: "DR" + (++Ra), fases: Ua, polos: 2, circuitos: [Wa.id], somaIb: Xa, somaIn: Ya, maxIn: Ya, In: Za(Ta(Xa, Ya, Ya)) };
Qa.push(Va);
}
Wa.drId = Va.id;
});
});
Qa.forEach(function (Ua) { Ua.somaIb = m(Ua.somaIb); Ua.sensibilidade_mA = 30; });
return Qa;
}
var ra = { A: "B", B: "C", C: "A" };
function sa(Ma, Na) {
var Oa = 0, Pa = 0;
j(Ma).forEach(function (Qa) {
var Ra = String(Qa && Qa.fases || ""), Sa = k(Qa && Qa.dim && Qa.dim.ib, 0); if (Ra.indexOf(Na) < 0) return;
if (Ra.length === 2) { Oa += Sa * Math.sqrt(3) / 2; Pa += (ra[Na] === Ra.replace(Na, "") ? 1 : -1) * Sa / 2; } else Oa += Sa;
});
return Math.sqrt(Oa * Oa + Pa * Pa);
}
function ta(Ma, Na, Oa, Pa) {
var Qa = c().GERAL_A, Ra = 0, Sa = 0, Ta = null;
j(Na).forEach(function (Va) {
var Wa = 0; j(Ma).forEach(function (Xa) { if (Xa.fases && Xa.fases.indexOf(Va) >= 0) Wa += Xa.dim.ib; });
Ra = Math.max(Ra, Wa * Oa); Sa = Math.max(Sa, sa(Ma, Va) * Oa);
});
Qa.forEach(function (Va) { if (Ta == null && Va >= Ra - 1e-9) Ta = Va; });
if (Pa && Ta != null && Ta > Pa) {
var Ua = Qa.filter(function (Va) { return Va >= Sa - 1e-9 && Va <= Pa + 1e-9; });
if (Ua.length) return { In: Ua[Ua.length - 1], ib: Sa, vetorial: true, aritmetica: Ra, inAritmetica: Ta };
}
return { In: Ta, ib: Ra, vetorial: false };
}
function ua(Ma, Na) {
var Oa = false;
for (var Pa = 0, Qa = Na.length - 1; Pa < Na.length; Qa = Pa++) { var Ra = Na[Pa], Sa = Na[Qa]; if ((Ra[1] > Ma[1]) !== (Sa[1] > Ma[1]) && Ma[0] < (Sa[0] - Ra[0]) * (Ma[1] - Ra[1]) / (Sa[1] - Ra[1] + 1e-15) + Ra[0]) Oa = !Oa; }
return Oa;
}
function va(Ma, Na) {
var Oa = j(Ma && Ma.pavimentos); if (!Na || !Na.p1 || !Na.p2 || Oa.length < 2) return 0;
var Pa = k(Na.p1.y, 0), Qa = k(Na.p2.y, 0), Ra = Math.min(Pa, Qa), Sa = 0, Ta;
if (Na.aplicacao === "piso") { for (Ta = 0; Ta < Oa.length; Ta++) if (Math.max(Pa, Qa) >= k(Oa[Ta].cota, 0) - 0.3) Sa = Ta; return Sa; }
var Ua = [(k(Na.p1.x, 0) + k(Na.p2.x, 0)) / 2, (k(Na.p1.z, 0) + k(Na.p2.z, 0)) / 2], Va = (Pa + Qa) / 2, Wa = [], Xa = null;
j(Ma.ambientes).forEach(function (Ya) {
var Za = k(Ya.base, 0), _a = Za + k(Ya.pe, 2.6) + 0.6;
if (j(Ya.pts).length && Va >= Za - 0.3 && Va <= _a && ua(Ua, Ya.pts)) Wa.push(Ya);
});
Wa.forEach(function (Ya) { if (Va >= k(Ya.base, 0) + 0.25 && (!Xa || k(Ya.base, 0) > k(Xa.base, 0))) Xa = Ya; });
if (Xa && Xa.pav != null) return Xa.pav;
for (Ta = 0; Ta < Oa.length; Ta++) if (Ra >= k(Oa[Ta].cota, 0) + 0.3) Sa = Ta;
return Sa;
}
function wa(Ma) {
var Na = (Ma && Ma.leitura) || {}, Oa = j(Na.pavimentos), Pa = {}, Qa = {};
j(Ma && Ma.circuitos).forEach(function (Ra) { j(Ra.pontos).forEach(function (Sa) { Qa[Sa] = 1; }); });
j(Ma && Ma.pontos).forEach(function (Ra) { if (Qa[Ra.id]) Pa[Ra.pav || 0] = 1; });
return Object.keys(Pa).map(Number).sort(function (Ra, Sa) { return Ra - Sa; }).map(function (Ra) { return { k: Ra, nome: (Oa[Ra] && Oa[Ra].nome) || ("Pavimento " + (Ra + 1)), cota: k(Oa[Ra] && Oa[Ra].cota, 0) }; });
}
function xa(Ma) {
Ma = Ma || {};
var Na = c(), Oa = e(), Pa = g(), Qa = P(Ma.criterios), Ra = Ma.estado, Sa = Ma.avaliarFam, Ta = [], Ua = [];
if (!Na || !Oa || !Pa) return { ok: false, motivo: "Motores elétricos não carregados (eletabelas.js, eleauto.js, eletracado.js).", criterios: Qa };
var Va = Oa.leitura(Ra, Sa);
if (!Va.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes e os pontos elétricos antes dos circuitos.", criterios: Qa };
var Wa = _(Ra, Sa, Va, Qa), Xa = {}; Wa.forEach(function (fc) { Xa[fc.id] = fc; });
if (!Wa.some(function (fc) { return fc.kind !== "interruptor"; })) return { ok: false, motivo: "Não há pontos elétricos no modelo: rode \"Lançar pontos elétricos\" primeiro.", criterios: Qa, leitura: Va, pontos: Wa };
var Ya = Ma.quadro || $(Ra, Sa), Za = Ya && Ya.projeto ? Ya.projeto : (Ma.projetoBase || null);
if (!Ya) { Ya = ba(Va, Ra, Sa, Wa, Qa); if (!Ya) Ua.push({ texto: "Não achei parede livre para o quadro (térreo, fora de banheiro/serviço/área externa): ponha o quadro à mão (Instalações › Quadro elétrico) e rode de novo." }); }
if (Ya && !Ya.ambNome && Ya.dir && Va.ambDe) { var _a = Va.ambDe([Ya.p[0] + Ya.dir[0] * 0.3, Ya.p[2] + Ya.dir[1] * 0.3], 0), $a = Va.ambientes.filter(function (fc) { return fc.id === _a; })[0]; if ($a) { Ya.amb = $a.id; Ya.ambNome = $a.nome; } }
var ab = ha(Wa, Za, Qa, Ya), bb = ab.circuitos; Ta = Ta.concat(ab.avisos);
bb.forEach(function (fc) { var gc = fc.pontos.map(function (hc) { return Xa[hc]; }).filter(Boolean); fc.tensao = fc.tipo === "tue" && gc[0] ? gc[0].tensao : Qa.tensaoFN.valor; });
var cb = ja(Wa, Qa); cb.pendencias.forEach(function (fc) { Ua.push({ texto: fc }); });
var db = la(bb, Xa, cb.tipo || "C", Qa, function (fc) { return pa(fc, Xa, Va).length > 0; });
bb.forEach(function (fc) { if (!fc.fases) Ua.push({ circuito: fc.id, texto: fc.id + " (" + fc.nome + "): aparelho em 220 V num fornecimento de 1 fase — o tipo de fornecimento precisa de 2 fases." }); });
Wa.forEach(function (fc) { if (fc.potEstimada) Ua.push({ texto: fc.aparelhoNome + (fc.ambNome ? " (" + fc.ambNome + ")" : "") + ": sem a capacidade em BTU/h. Entrou " + fc.vaRegra + "." }); });
var eb = Ma.estadoRede || Ra, fb = {}, gb = Za && Za.eletrodutos ? Za.eletrodutos : {};
Object.keys(gb).forEach(function (fc) { fb[fc] = j(gb[fc]).slice(); });
Object.keys(Ma.atribuicao || {}).forEach(function (fc) { fb[fc] = j(Ma.atribuicao[fc]).slice(); });
var hb = Wa.map(function (fc) { return { id: fc.id, no: fc.caixaP, caixa: fc.caixa }; });
var ib = Pa.grafo(eb, Ya && Ya.p ? { id: Ya.id || "QD", p: Ya.p, raio: Ya.raio, u: Ya.u, dir: Ya.dir, largura: Ya.largura, altura: Ya.altura } : null, hb), jb = {};
Object.keys(fb).forEach(function (fc) { if (!ib.trechos[fc]) delete fb[fc]; });
var kb = {}; Object.keys(ib.trechos || {}).forEach(function (fc) { if (ib.trechos[fc]) kb[fc] = va(Va, ib.trechos[fc]); });
var lb = {}; bb.forEach(function (fc) { lb[fc.id] = 1; });
Object.keys(fb).forEach(function (fc) { fb[fc] = fb[fc].filter(function (gc) { return lb[gc]; }); if (!fb[fc].length) delete fb[fc]; });
var mb = Object.keys(fb).length > 0;
bb.forEach(function (fc) {
var gc = Pa.rotas(ib, { pontos: fc.pontos, permitido: function (jc) { var kc = fb[jc]; return !kc || kc.indexOf(fc.id) >= 0; }, peso: function (jc) { return fb[jc] || !mb ? 1 : 5; } });
Object.keys(gc).forEach(function (jc) { jb[jc] = gc[jc]; });
var hc = fc.pontos.filter(function (jc) { return !jb[jc]; });
if (hc.length) {
var ic = Pa.rotas(ib, { pontos: hc });
Object.keys(ic).forEach(function (jc) { jb[jc] = ic[jc]; ic[jc].trechos.forEach(function (kc) { if (fb[kc] && fb[kc].indexOf(fc.id) < 0) fb[kc].push(fc.id); }); });
}
});
var nb = {};
j(eb && eb.instalacoes && eb.instalacoes.ligacoes).forEach(function (fc) {
Object.keys((fc && fc.fiacao) || {}).forEach(function (gc) {
var hc = { F: 0, N: 0, PE: 0, R: 0 };
l(fc.fiacao[gc].c).split(" ").forEach(function (ic) { if (!ic) return; if (ic === "F") hc.F++; else if (ic === "N") hc.N++; else if (ic === "T") hc.PE++; else hc.R++; });
nb[gc] = { amb: fc.amb, cond: hc };
});
});
var ob = {}; bb.forEach(function (fc) {
fc.cond = ma(fc, Xa, jb);
if (fc.tipo === "luz") {
var gc = {}; fc.pontos.forEach(function (hc) { var ic = Xa[hc]; if (ic && ic.kind === "luz") gc[ic.amb] = 1; });
Object.keys(nb).forEach(function (hc) { var ic = nb[hc]; if (ic && gc[ic.amb] && ib.trechos[hc]) { fc.cond[hc] = r(ic.cond); fc.condLig = (fc.condLig || 0) + 1; } });
}
Object.keys(fc.cond).forEach(function (hc) { (ob[hc] = ob[hc] || []).push(fc.id); });
});
Object.keys(fb).forEach(function (fc) { if (!(ob[fc] && ob[fc].length)) delete fb[fc]; });
var pb = {}; Va.ambientes.forEach(function (fc) { pb[fc.id] = fc; });
function qb(fc) { var gc = ib.trechos[fc]; return gc ? (gc.aplicacao || (Math.abs(k(gc.p1.y, 0) - k(gc.p2.y, 0)) > 0.3 ? "parede" : "laje")) : "laje"; }
bb.forEach(function (fc) {
var gc = fc.pontos.map(function (nc) { return Xa[nc]; }).filter(Boolean), hc = 0, ic = null, jc = false, kc = [], lc = {}, mc = {};
gc.forEach(function (nc) {
var oc = jb[nc.id];
if (!oc) {
jc = true; kc.push(nc.id);
if (Ya && Ya.p) { var pc = pb[nc.amb], qc = pc ? k(pc.base, 0) + k(pc.pe, 2.6) : Ya.topo[1] + 1.2, rc = Math.abs(nc.caixaP[0] - Ya.p[0]) + Math.abs(nc.caixaP[2] - Ya.p[2]) + Math.abs(qc - Ya.topo[1]) + Math.abs(qc - nc.caixaP[1]); mc[nc.id] = m(rc); hc = Math.max(hc, rc); }
return;
}
hc = Math.max(hc, oc.comprimento);
oc.trechos.forEach(function (sc) { lc[sc] = 1; var tc = Na.T33[qb(sc)] || Na.T33.laje; if (!ic || Na.ORDEM_METODO.indexOf(tc.ref) < Na.ORDEM_METODO.indexOf(ic.ref)) ic = { ref: tc.ref, metodo: tc.metodo, apl: qb(sc), nivel: tc.nivel }; });
});
if (!ic) ic = { ref: Na.T33.laje.ref, metodo: Na.T33.laje.metodo, apl: "laje", nivel: "C", estimado: true };
fc.semRota = kc; fc.semRotaL = mc; fc.Lmax = hc; fc.metodoRef = ic; fc.estimado = jc; fc.trechosRota = Object.keys(lc);
fc.dr = pa(fc, Xa, Va);
fc.polos = fc.fases && fc.fases.length === 2 ? 2 : 1;
});
function rb(fc, gc) { var hc = 1; fc.trechosRota.forEach(function (ic) { var jc = (ob[ic] || []).filter(function (kc) { return kc === fc.id || !gc[kc]; }).length; if (jc > hc) hc = jc; }); return hc; }
function sb(fc) {
var gc = {};
for (var hc = 0; hc < 5; hc++) {
bb.forEach(function (kc) { kc.dim = oa(kc, Xa, { L: kc.Lmax, nAgrup: rb(kc, gc), metodo: kc.metodoRef, estimado: kc.estimado }, Qa, { dvAlim: fc }); });
var ic = {}, jc = true;
bb.forEach(function (kc) { if (kc.dim.izc && kc.dim.ib <= Na.AGRUP30 * kc.dim.izc + 1e-9) ic[kc.id] = 1; });
bb.forEach(function (kc) { if (!!ic[kc.id] !== !!gc[kc.id]) jc = false; });
if (jc) break;
gc = ic;
}
bb.forEach(function (kc) { kc.dim.desprezado = !!gc[kc.id]; });
}
sb(null);
var tb = db.fases.length;
var ub = Wa.reduce(function (fc, gc) { return fc + (gc.va || 0) / 1000; }, 0), vb = ub > 0 ? Math.min(1, cb.demanda_kVA / ub) : 1;
var wb = ta(bb, db.fases, vb, cb.entrada ? cb.entrada.disjuntor_A : null), xb = wb.ib;
var yb = wb.In;
var zb = { In: yb, polos: tb, ib: m(xb), fatorDemanda: m(vb), regra: "corrente de demanda da fase mais carregada = soma " + (wb.vetorial ? "VETORIAL " : "") + "das correntes de projeto da fase × (demanda ND-5.1 ÷ carga instalada)" +
(wb.vetorial ? " — cargas em " + Qa.tensaoFF.valor + " V a ±30°; a soma aritmética (" + o(wb.aritmetica) + " A) pediria " + wb.inAritmetica + " A" : "") + "; o disjuntor geral não passa do disjuntor da entrada (critério RA, seletividade)" };
if (wb.vetorial) { zb.vetorial = true; zb.aritmetica = m(wb.aritmetica); zb.inAritmetica = wb.inAritmetica; }
if (yb == null) Ua.push({ texto: "Disjuntor geral: " + o(xb) + " A por fase passa de 250 A — divida a instalação em mais de um quadro ou faça o projeto do quadro geral à parte." });
if (cb.entrada && yb != null && yb > cb.entrada.disjuntor_A) Ua.push({ texto: "Disjuntor geral de " + yb + " A acima do disjuntor da entrada CEMIG (" + cb.entrada.disjuntor_A + " A): reveja o fornecimento." });
var Ab = { comprimento: Qa.alimentadorComprimento.valor, provisorio: !(Qa.alimentadorComprimento.alterado || Qa.alimentadorComprimento.informado), nCarr: tb === 1 ? 2 : 3, ref: "B1" }, Bb = null;
if (!(Qa.alimentadorComprimento.alterado || Qa.alimentadorComprimento.informado) && Za && Za.alimentador && Za.alimentador.informado && Number(Za.alimentador.comprimento) > 0) {
Ab.comprimento = Number(Za.alimentador.comprimento); Ab.provisorio = false; Ab.informadoNoProjeto = true;
}
var Cb = b("ElePadrao", "./elepadrao.js"), Db = Cb ? Cb.medir({ estado: Ra, quadro: Ya, avaliarFam: Sa }) : null;
if (Db) {
var Eb = !!(Qa.alimentadorComprimento.alterado || Qa.alimentadorComprimento.informado), Fb = Ab.informadoNoProjeto && !Za.alimentador.comPadrao, Gb = Eb || (Ab.informadoNoProjeto && !Fb), Hb = Ab.comprimento;
Ab.padrao = Db; Ab.tracado = Db.tracado; Ab.semDuto = Db.semDuto; Ab.trechos = Db.estimado ? [] : Db.trechos; Ab.pedacos = Db.pedacos;
if (!Gb) { Ab.comprimento = Db.comprimento; Ab.provisorio = false; Ab.origem = "modelo"; delete Ab.informadoNoProjeto; }
if (Gb && Math.abs(Hb - Db.comprimento) > Math.max(0.5, 0.05 * Db.comprimento)) Ta.push("Alimentador: vale o comprimento informado (" + o(Hb) + " m); do padrão de entrada ao quadro o modelo mede " + o(Db.comprimento) + " m. Para seguir o modelo, informe esse valor em Critérios dos circuitos.");
if (Fb && Math.abs(Hb - Db.comprimento) > 0.05) Ta.push("Alimentador: os " + o(Hb) + " m informados antes deram lugar à medida do modelo, do padrão de entrada ao quadro (" + o(Db.comprimento) + " m).");
if (!Gb && Db.estimado) Ta.push("Alimentador com " + o(Db.comprimento) + " m ESTIMADOS em L do padrão de entrada ao quadro: puxe o eletroduto da saída do padrão até o quadro para medir pelo caminho.");
if (Db.trechos.length && cb.entrada && Db.dns[0] < cb.entrada.eletrodutoPVC_mm) Ta.push("Eletroduto do alimentador no modelo com DN " + Db.dns[0] + ": a faixa " + cb.entrada.faixa + " da ND-5.1 usa DN " + cb.entrada.eletrodutoPVC_mm + ". Confira o diâmetro.");
if (Db.quantos > 1) Ta.push("Há " + Db.quantos + " padrões de entrada no modelo: o alimentador foi medido do que tem o menor caminho até o quadro.");
}
var Ib = Cb ? Cb.conselho(cb.entrada, Db) : null; if (Ib && !Ib.ok) Ua.push({ chave: "padrao-menor", texto: Ib.texto + "." });
var Jb = {}; db.fases.forEach(function (fc) { Jb[fc] = 0; });
bb.forEach(function (fc) { if (fc.fases && fc.fases.length === 1) Jb[fc.fases] += fc.dim.ib * vb; });
var Kb = { A: 0, B: -2 * Math.PI / 3, C: 2 * Math.PI / 3 }, Lb = 0, Mb = 0;
Object.keys(Jb).forEach(function (fc) { Lb += Jb[fc] * Math.cos(Kb[fc] || 0); Mb += Jb[fc] * Math.sin(Kb[fc] || 0); });
var Nb = Math.sqrt(Lb * Lb + Mb * Mb), Ob = tb === 1 ? 200 : 100 * (1 + (xb > 0 ? Math.min(1, Nb / xb) : 0));
Ab.iNeutro = m(Nb); Ab.kQueda = m(Ob);
Na.T36.secoes.forEach(function (fc) { if (Bb != null || yb == null) return; var gc = Na.iz("B1", Ab.nCarr, fc); var hc = Ob * (Na.r70(fc) / 1000) * Ab.comprimento * xb / Qa.tensaoFN.valor; if (gc != null && yb <= gc * Na.fatorTemperatura(Qa.tempAmbiente.valor) + 1e-9 && hc <= Qa.quedaAlimentadorMax.valor + 1e-9) { Bb = fc; Ab.iz = gc; Ab.dv = m(hc); } });
Ab.secao = Bb; Ab.pe = Bb != null ? Na.secaoPE(Bb) : null;
if (Bb == null && yb != null) Ua.push({ texto: "Alimentador: nenhuma seção até 95 mm² atende o disjuntor geral de " + yb + " A e a queda de " + o(Qa.quedaAlimentadorMax.valor) + " % em " + o(Ab.comprimento) + " m — confira a distância (Critérios dos circuitos) ou ponha o quadro mais perto do medidor." });
if (Ab.provisorio) Ta.push("Alimentador medidor → quadro com " + o(Ab.comprimento) + " m PROVISÓRIOS (critério RA): informe a distância real em Critérios dos circuitos." + (Ib && Ib.texto ? " " + Ib.texto + "." : ""));
sb(Ab.dv != null ? Ab.dv : Qa.quedaAlimentadorMax.valor);
var Pb = qa(bb, Qa, zb.In);
Pb.forEach(function (fc) { if (fc.In == null) Ua.push({ texto: fc.id + ": a soma das correntes passa do maior DR bipolar da SINAPI (63 A) — divida o grupo." }); });
var Qb = F(Ma.criterios, Za), Rb = Qb.v;
Qa.spda.valor = Rb;
if (Qb.gravado >= 0 && Qb.gravado !== Rb) Ta.push("SPDA: o quadro gravado diz \"" + D(Qb.gravado) + "\" e a resposta atual é \"" + D(Rb) + "\". Refaça Circuitos e quadro para atualizar o DPS do quadro.");
if (Qb.local >= 0 && Qb.local !== Rb) Ta.push("SPDA: neste aparelho a resposta era \"" + D(Qb.local) + "\", mas vale a gravada no quadro (\"" + D(Rb) + "\"), mais recente ou mais severa. Para mudar, responda de novo em Circuitos e quadro.");
var Sb = Rb > 0, Tb = tb + 1, Ub = Sb ? G(Rb, Tb) : null, Vb = "Uc ≥ 1,1 Uo = " + o(Na.DPS.ucTNS.fasePE * Qa.tensaoFN.valor) + " V → 175 V (Tabela 49)";
var Wb = "linha da CEMIG aérea (ND-5.1) + região AQ2 adotada (" + Qa.dpsAQ2.fonte + "): DPS no quadro, um por fase (F-PE) e um neutro-PE (critério RA para o esquema TN-S); " + Vb + "; In 20 kA ≥ 5 kA por modo e ≥ " + (tb === 3 ? "20" : "10") + " kA no N-PE (6.3.5.2.4 d)";
var Xb = Rb === 6 ? "a análise de risco pede DPS classe I (informado)" : "a edificação tem SPDA" + (Rb === 5 ? " de nível não sabido (adotado o nível I)" : (Rb === 3 ? " de nível III ou IV" : " de nível " + (Rb === 1 ? "I" : "II"))) + " (informado)";
var Yb = { exigido: Sb || Qa.dpsAQ2.valor >= 1, quantidade: tb + 1, uc_V: 175, uo: Qa.tensaoFN.valor, ucMin_V: m(Na.DPS.ucTNS.fasePE * Qa.tensaoFN.valor), in_kA: Sb ? null : 20, iimp_kA: Ub, classe: Sb ? "I" : "II", spda: Rb, spdaGravado: Qb.gravado,
regra: Sb ? Xb + ": DPS classe I na entrada da linha de energia (NBR 5419-4:2026, C.1.7), um por condutor (F-PE e N-PE); " + Vb + "; Iimp ≥ " + o(Ub) + " kA (10/350) em cada um" + (Rb === 6 ? " (mínimo; confirme o valor na análise de risco)" : " (NBR 5419-1:2026, E.2: metade da corrente do raio nos " + Tb + " condutores da linha, sem contar outras entradas metálicas; mínimo 12,5 kA)") + "; condutores de ligação do DPS em cobre ≥ 16 mm² (NBR 5419-4:2026, Tabela 1), o mais curtos possível (de preferência até 0,5 m no total)"
: Wb + (Rb === 0 ? ". Informado: sem SPDA" : ". SPDA não informado: com para-raios o DPS da entrada tem de ser classe I") };
Yb.nome = "DPS classe " + Yb.classe + " " + (Sb ? "Iimp ≥ " + o(Ub) + " kA" : "20 kA") + " 175 V";
if (Rb < 0) Ua.push({ texto: "DPS: informe se a edificação tem SPDA (para-raios), na janela Circuitos e quadro. " + (Yb.exigido ? "O quadro está com DPS classe II" : "O quadro está sem DPS") + "; com SPDA o DPS classe I na entrada é obrigatório (NBR 5419-4:2026, C.1.7)." });
if (Sb) {
Ta.push("DPS classe I: confirme no produto escolhido a largura (módulos no quadro) e a proteção a montante que o fabricante pede. A SINAPI não tem composição de DPS classe I: cote.");
if (Ab.comprimento > 10) Ta.push("O quadro fica a " + o(Ab.comprimento) + " m do medidor" + (Ab.provisorio ? " (PROVISÓRIO)" : "") + ": o DPS classe I vai no ponto de entrada da linha, junto ao barramento de equipotencialização; no quadro, avalie um DPS classe II coordenado (não orçado).");
}
var Zb = bb.length, _b = Na.reserva(Zb), $b = bb.reduce(function (fc, gc) { return fc + gc.polos; }, 0) + Pb.length * 2 + (Yb.exigido ? Yb.quantidade : 0) + tb + _b;
var ac = null; Na.SINAPI.quadro.forEach(function (fc) { if (!ac && fc[0] >= $b) ac = { espacos: fc[0], material: fc[1], instalacao: fc[2], corrente: fc[3], codigo: fc[4] }; });
if (!ac && !(Ya && Ya.existente && k(Ya.espacos, 0) >= $b)) Ua.push({ texto: "O quadro precisaria de " + $b + " espaços: acima do maior da SINAPI (48) — divida em dois quadros." });
var bc = {};
Object.keys(ob).forEach(function (fc) {
var gc = 0, hc = 0, ic = ob[fc];
ic.forEach(function (lc) { var mc = bb.filter(function (oc) { return oc.id === lc; })[0]; var nc = mc.cond[fc]; gc += na(nc); hc = Math.max(hc, mc.dim.secao); });
var jc = Na.dnMinimo(gc, hc), kc = ib.trechos[fc];
bc[fc] = { circuitos: ic.slice(), condutores: gc, secaoMaior: hc, dnMinimo: jc, dn: kc ? k(kc.dn, 25) : null, lotado: jc == null || (kc && k(kc.dn, 25) < jc), auto: /^elec-/.test(fc) };
});
var cc = { versao: 1, norma: Na.NORMA.citar, tipoFornecimento: cb.tipo, faixa: cb.entrada ? cb.entrada.faixa : null,
circuitos: bb.map(function (fc) { return { id: fc.id, nome: fc.nome, tipo: fc.tipo, chave: fc.chave, tensao: fc.tensao, fases: fc.fases, pontos: fc.pontos.slice(), secao: fc.dim.secao, disjuntor: fc.dim.In, polos: fc.polos, dr: fc.drId || null }; }),
drs: Pb.map(function (fc) { return { id: fc.id, In: fc.In, polos: fc.polos, fases: fc.fases, circuitos: fc.circuitos.slice() }; }),
dps: !Yb.exigido ? null : (Sb ? { quantidade: Yb.quantidade, uc_V: Yb.uc_V, iimp_kA: Ub, classe: "I" } : { quantidade: Yb.quantidade, uc_V: Yb.uc_V, in_kA: Yb.in_kA }),
geral: { In: zb.In, polos: zb.polos }, alimentador: { secao: Ab.secao, comprimento: Ab.comprimento, informado: !Ab.provisorio && Ab.origem !== "modelo" }, eletrodutos: fb };
if (Db && cc.alimentador.informado) cc.alimentador.comPadrao = true;
if (Rb >= 0) cc.spda = { v: Rb, em: Qb.em };
if (Za && Za.tracado === "parede") cc.tracado = "parede";
if (Za && Za.tracadoPor === "custo") cc.tracadoPor = "custo";
bb.forEach(function (fc) { if (fc.dim.estimado) Ta.push(fc.id + " (" + fc.nome + "): " + fc.semRota.length + " ponto(s) sem eletroduto até o quadro — comprimento e agrupamento ESTIMADOS (trace os eletrodutos)."); });
var dc = { ok: true, leitura: Va, pontos: Wa, existe: Xa, circuitos: bb, quadro: Ya, fornecimento: cb, demanda: cb, fases: db, geral: zb, alimentador: Ab, drs: Pb, dps: Yb,
quadroModelo: ac, modulos: $b, reserva: _b, eletrodutos: bc, atribuicao: fb, porTrecho: ob, pavTrecho: kb, rotas: jb, grafo: ib, projeto: cc, projetoGravado: Za, pendencias: Ua, avisos: Ta, criterios: Qa };
var ec = Ma.caboCru ? null : h();
if (ec && ec.ajustar) { try { dc = ec.ajustar(dc).A; } catch (fc) { Ta.push("cabos (estimativa pela árvore mínima): " + (fc && fc.message ? fc.message : fc) + " — ficou um cabo do quadro a cada ponto sem eletroduto"); } }
dc.cabo1kv = {}; j(Ra.instalacoes && Ra.instalacoes.trechos).forEach(function (fc) { if (fc && fc.sistema === "eletrica" && /0,6\/1/.test(String(fc.cabo || ""))) dc.cabo1kv[fc.id] = 1; });
return dc;
}
function ya(Ma) {
var Na = Ma && Ma.grafo; if (!Na || Na.noQD == null) return [];
function Oa(Ra) { var Sa = Na.nos[Ra]; if (!Sa || Sa.tipo !== "ponta") return true; return Na.adj[Ra].some(function (Ta) { return !Ta.trecho && Na.nos[Ta.b] && Na.nos[Ta.b].tipo !== "ponta"; }); }
function Pa(Ra, Sa) { var Ta = 0; Na.adj[Ra].forEach(function (Ua) { if (Ua.trecho === Sa) Ta++; }); return Ta >= 2; }
var Qa = {};
j(Ma.circuitos).forEach(function (Ra) {
var Sa = {};
Ra.pontos.forEach(function (Ta) {
var Ua = Ma.rotas && Ma.rotas[Ta]; if (!Ua || !Ua.passos) return;
var Va = Ua.passos.filter(function (Wa) { return Wa.trecho; });
Va.forEach(function (Wa, Xa) {
(Sa[Wa.de] = Sa[Wa.de] || {})[Wa.trecho + "|" + Wa.para] = 1;
var Ya = Va[Xa - 1];
if (Ya && Ya.para === Wa.de && Ya.trecho !== Wa.trecho && (Pa(Wa.de, Ya.trecho) || Pa(Wa.de, Wa.trecho)) && !Oa(Wa.de)) (Qa[Wa.de] = Qa[Wa.de] || {})[Ra.id] = 1;
});
});
Object.keys(Sa).forEach(function (Ta) { if (Object.keys(Sa[Ta]).length >= 2 && !Oa(Number(Ta))) (Qa[Ta] = Qa[Ta] || {})[Ra.id] = 1; });
});
return Object.keys(Qa).map(function (Ra) {
var Sa = Na.nos[Number(Ra)], Ta = true, Ua = false;
Na.adj[Number(Ra)].forEach(function (Wa) { if (!Wa.trecho) return; var Xa = Na.trechos[Wa.trecho]; if (!Xa) return; if (Math.abs(k(Xa.p1.y, 0) - k(Xa.p2.y, 0)) < 0.3) Ta = false; if (Xa.aplicacao === "forro") Ua = true; });
var Va = j(Ma.leitura && Ma.leitura.paredes).some(function (Wa) { var Xa = k(Wa.rotY, 0), Ya = Sa.p[0] - k(Wa.cx, 0), Za = Sa.p[2] - k(Wa.cz, 0), _a = k(Wa.topo, k(Wa.base, 0) + k(Wa.altura, 2.8)); return Math.abs(Ya * Math.cos(Xa) - Za * Math.sin(Xa)) <= k(Wa.comprimento, 0) / 2 + 0.05 && Math.abs(Ya * Math.sin(Xa) + Za * Math.cos(Xa)) <= k(Wa.espessura, 0.15) / 2 + 0.10 && Sa.p[1] <= _a - 0.05; });
return { no: Number(Ra), p: Sa.p, parede: Ta && Va, forro: Ua || (Ta && !Va), circuitos: Object.keys(Qa[Ra]).sort() };
});
}
function za(Ma, Na) { return Ma === "teto" || Ma === "parede" ? Ma : (Na && Na.tracado === "parede" ? "parede" : "teto"); }
function Aa(Ma, Na) { return Ma !== "teto" && Ma !== "parede" && (!Na || !j(Na.circuitos).length ? !(Na && Na.tracado) : Na.tracadoPor === "custo"); }
function Ba(Ma) {
var Na = Ma.instalacoes || {}, Oa = {}, Pa = [], Qa = {}; j(Na.ligacoes).forEach(function (Ra) { Object.keys((Ra && Ra.fiacao) || {}).forEach(function (Sa) { Qa[Sa] = { n: k(Ra.fiacao[Sa] && Ra.fiacao[Sa].n, 0), s: k(Ra.secao, 1.5) }; }); });
j(Na.trechos).forEach(function (Ra) { if (Ra && Ra.sistema === "eletrica" && (/^elec-/.test(String(Ra.id)) || /^lig-.*-p\d+$/.test(String(Ra.id)))) { Oa[String(Ra.id)] = 1; Pa.push({ op: "apagar", id: String(Ra.id) }); } });
j(Na.trechos).forEach(function (Ra) { var Sa = Ra && Qa[String(Ra.id)], Ta = Sa && Sa.n ? c().dnMinimo(Sa.n, Sa.s) : null; if (Ta != null && !Oa[String(Ra.id)] && k(Ra.dn, 0) > Math.max(20, Ta)) Pa.push({ op: "instAlterar", id: String(Ra.id), dn: Math.max(20, Ta) }); });
j(Na.pecas).forEach(function (Ra) {
if (!Ra || !/^elecp-/.test(String(Ra.id))) return; var Sa = [k(Ra.x, 0), k(Ra.y, 0), k(Ra.z, 0)];
if (!j(Na.trechos).some(function (Ta) { return Ta && Ta.sistema === "eletrica" && !Oa[String(Ta.id)] && Ta.p1 && Ta.p2 && [Ta.p1, Ta.p2].some(function (Ua) { return Math.sqrt(Math.pow(k(Ua.x, 0) - Sa[0], 2) + Math.pow(k(Ua.y, 0) - Sa[1], 2) + Math.pow(k(Ua.z, 0) - Sa[2], 2)) <= 0.12; }); })) Pa.push({ op: "apagar", id: String(Ra.id) });
});
return Pa;
}
function Ca(Ma) {
Ma = Ma || {};
var Na = Ma.estado, Oa = xa({ estado: Na, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios }), Pa = []; if (!Oa.ok) return { ok: false, motivo: Oa.motivo, ops: [] };
Oa.pontos.forEach(function (Ta) { if (!Ta.familia) return; var Ua = {}; Ua[S(Ta.kind)] = ""; Pa.push({ op: "instancia", id: Ta.id, inst: Ua }); });
var Qa = Oa.quadro;
if (Qa && Qa.existente && Qa.projeto) { var Ra = r(Qa.projeto); Ra.circuitos = []; Ra.eletrodutos = {}; Pa.push({ op: "instancia", id: Qa.id, inst: { Projeto_eletrico: JSON.stringify(Ra) } }); }
Pa = Pa.concat(Ba(Na));
var Sa = Ea({ estado: Fa(Na, Pa), avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, loteId: Ma.loteId, tracado: Ma.tracado });
if (!Sa.ok) return Sa;
Sa.ops = Pa.concat(Sa.ops); if (Sa.lote) Sa.lote.ops = Sa.ops; else Sa.lote = { op: "lote", id: "elc-" + (Ma.loteId || Date.now().toString(36)), origem: "circuitos-eletricos", pedido: "Dividir os circuitos de novo", ops: Sa.ops };
Sa.antes = Oa.circuitos.length; return Sa;
}
function Da(Ma) {
if (!Ma || !Ma.ok) return null;
var Na = Ma.pontos.map(function (Oa) { var Pa = {}; Object.keys(Oa).forEach(function (Qa) { Pa[Qa] = Oa[Qa]; }); Pa.circManual = ""; return Pa; });
return ha(Na, null, Ma.criterios, Ma.quadro).circuitos;
}
function Ea(Ma) {
Ma = Ma || {};
var Na = g(), Oa = Ma.estado, Pa = P(Ma.criterios), Qa = [], Ra = [], Sa = [];
var Ta = xa({ estado: Oa, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios });
if (!Ta.ok) return { ok: false, motivo: Ta.motivo, ops: [], avisos: [], pendencias: [], analise: Ta };
var Ua = Ta.quadro;
if (!Ua) return { ok: false, motivo: Ta.pendencias.map(function (cc) { return cc.texto; }).join(" "), ops: [], avisos: [], pendencias: Ta.pendencias, analise: Ta };
if (Ua.novo) {
var Va = "eleq-QD1", Wa = 1; while (j(Oa.familias).some(function (cc) { return cc && String(cc.id) === Va; })) Va = "eleq-QD" + (++Wa);
Ua.id = Va;
var Xa = Ta.quadroModelo || { espacos: 24, material: "aco", instalacao: "embutir", corrente: "100A" };
Qa.push({ op: "familia", id: Va, famId: s, tipoId: x(Xa, Ta.modulos, Ma.avaliarFam).tipoId, x: n(Ua.cand.P[0] - Ua.cand.dir[0] * Ua.profundidade), y: n(Ua.y), z: n(Ua.cand.P[1] - Ua.cand.dir[1] * Ua.profundidade), rotY: n(Ua.rotY),
inst: { Altura_montagem: n(Ua.hm), $tipo: x(Xa, Ta.modulos, Ma.avaliarFam).$tipo } });
Ra.push("Quadro " + Va + " posto em \"" + Ua.ambNome + "\": " + Ua.regra + ".");
}
var Ya = Qa.length ? Fa(Oa, Qa) : Oa, Za = [], _a = i(), $a = Ua.novo ? $(Ya, Ma.avaliarFam) : null;
if ($a && $a.espacos != null) { Ua.topo = [Ua.topo[0], $a.topo[1], Ua.topo[2]]; Ua.largura = $a.largura; Ua.altura = $a.altura; Ua.profundidade = $a.profundidade; }
if (_a && _a.ligar && Ma.religarIluminacao !== false) j(Ya.instalacoes && Ya.instalacoes.ligacoes).forEach(function (cc) {
if (!cc || !cc.alimentacao || cc.alimentacao.tipo === "projeto" || cc.alimentacao.tipo === "existente") return;
var dc = null; Ta.circuitos.forEach(function (fc) { if (!dc && fc.tipo === "luz" && fc.pontos.some(function (gc) { var hc = Ta.existe[gc]; return hc && hc.kind === "luz" && hc.amb === cc.amb; })) dc = fc.id; });
var ec = null; try { ec = _a.ligar({ estado: Ya, avaliarFam: Ma.avaliarFam, ambiente: cc.amb, config: { alimentacao: "projeto", circuito: dc } }); } catch (fc) { ec = null; }
if (!ec || !ec.ok || !ec.registro) return;
Za = Za.concat(ec.ops); Ya = Fa(Ya, ec.ops);
j(ec.pendencias).forEach(function (fc) { if (fc && /^(interruptor|luminarias|teto)/.test(String(fc.chave || ""))) Sa.push({ ambiente: cc.amb, texto: "Ligação da iluminação de \"" + (cc.nomeAmb || cc.amb) + "\": " + fc.motivo }); });
j(ec.avisos).forEach(function (fc) { if (/ cruza | encosta em /.test(String(fc))) Ra.push("Ligação da iluminação de \"" + (cc.nomeAmb || cc.amb) + "\": " + fc + "."); });
Ra.push("Ligação da iluminação de \"" + (cc.nomeAmb || cc.amb) + "\": a " + (cc.alimentacao.tipo === "espera" ? "espera da porta" : (cc.alimentacao.tipo === "ligacao" ? "alimentação pelo ponto de luz vizinho" : "alimentação até o quadro")) + " saiu; o tronco do quadro até a sala é deste projeto.");
});
var ab = Ua.projeto || null, bb = za(Ma.tracado, ab), cb = Aa(Ma.tracado, ab);
if (Ma.tracar !== false && !cb && ab && j(ab.circuitos).length && (bb !== za(null, ab) || (bb === "parede" && ab.tracadoPor === "custo"))) {
var db = Ba(Ya);
if (db.length) { Za = Za.concat(db); Ya = Fa(Ya, db); Ra.push("Traçado trocado para " + (bb === "parede" ? "\"na horizontal pela parede\"" : "\"pelo teto\"") + ": os eletrodutos que o sistema tinha traçado foram refeitos; os feitos à mão ficaram."); }
}
function eb(cc) { var dc = {}; j(cc && cc.circuitos).forEach(function (ec) { Object.keys(ec.cond || {}).forEach(function (fc) { dc[fc] = 1; }); }); return function (ec) { return !dc[String(ec)]; }; }
if (Ma.tracar !== false && j(Ya.instalacoes && Ya.instalacoes.trechos).some(function (cc) { return cc && /^elec-/.test(String(cc.id)); })) {
var fb = Ga(Ya, Ma.avaliarFam, Ua), gb = xa({ estado: Ya, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, quadro: fb, projetoBase: Ta.projeto });
if (gb.ok) {
var hb = eb(gb), ib = Na.sobras(Ya, { id: fb.id, p: fb.p, raio: fb.raio, u: fb.u, dir: fb.dir, largura: fb.largura, altura: fb.altura }, Ta.pontos.map(function (cc) { return { id: cc.id, no: cc.caixaP, caixa: cc.caixa }; }),
j(Ya.instalacoes.trechos).filter(function (cc) { return cc && cc.sistema === "eletrica" && hb(cc.id); }).map(function (cc) { return String(cc.id); }));
var jb = ib.trechos.concat(ib.caixas).map(function (cc) { return { op: "apagar", id: cc }; });
if (jb.length) {
Za = Za.concat(jb); Ya = Fa(Ya, jb);
Ra.push(ib.trechos.length + " pedaço(s) de eletroduto de uma rodada anterior sem uso ou com a ponta solta saíram" + (ib.caixas.length ? ", com " + ib.caixas.length + " caixa(s) que ficaram vazias" : "") + ": o traçado daqueles pontos foi refeito.");
}
}
}
var kb = b("EleParede", "./eleparede.js"), lb = Ma.tracar !== false && kb ? kb.cortesEstruturais(Ya).filter(function (cc) { return /^elec-/.test(cc.id); }) : [];
if (lb.length) {
var mb = {}; lb.forEach(function (cc) { mb[cc.id.replace(/-\d+(-p\d+)?$/, "$1")] = 1; });
var nb = j(Ya.instalacoes.trechos).filter(function (cc) { return cc && /^elec-/.test(String(cc.id)) && mb[String(cc.id).replace(/-\d+(-p\d+)?$/, "$1")]; }).map(function (cc) { return { op: "apagar", id: String(cc.id) }; });
Za = Za.concat(nb); Ya = Fa(Ya, nb);
Ra.push(lb.length + " corte(s) deitado(s) em parede de bloco estrutural (" + lb.map(function (cc) { return cc.parede; }).filter(function (cc, dc, ec) { return ec.indexOf(cc) === dc; }).join(", ") + ") saíram e o eletroduto foi refeito em pé.");
}
if (Ma.tracar !== false) {
var ob = j(Ya.instalacoes && Ya.instalacoes.trechos).filter(function (cc) { return cc && cc.sistema === "eletrica" && /^(elec|lig)-/.test(String(cc.id)) && /^elet_corrugado/.test(String(cc.material)) && !(k(cc.curvaDN, 0) > 0); }).map(function (cc) { return { op: "instAlterar", id: String(cc.id), curvaDN: Na.curvaDN() }; });
if (ob.length) { Za = Za.concat(ob); Ya = Fa(Ya, ob); }
}
var pb = { ops: [], trechos: [], caixas: [], avisos: [], pendencias: [], atribuicao: {} }, qb = {}, rb = {};
Ta.circuitos.forEach(function (cc) { cc.pontos.forEach(function (dc) { qb[dc] = cc.id; }); rb[cc.id] = cc.dim && cc.dim.ib > Pa.pesadoIb.valor + 1e-9 ? Pa.circuitosPorEletroduto.valor : (cc.tipo === "luz" ? Pa.pesoLuz.valor : 1); });
if (Ma.tracar !== false) {
var sb = Na.grafo(Ya, { id: Ua.id, p: Ua.p, raio: Ua.raio, u: Ua.u, dir: Ua.dir, largura: Ua.largura, altura: Ua.altura }, Ta.pontos.map(function (cc) { return { id: cc.id, no: cc.caixaP, caixa: cc.caixa }; }));
var tb = {}; j(Ta.leitura && Ta.leitura.pontos).forEach(function (cc) { tb[cc.id] = cc; });
pb = Na.tracar({ L: Ta.leitura, tracado: cb ? "custo" : bb, quadro: Ua, pontos: Ta.pontos.map(function (cc) { var dc = tb[cc.id] || {}; return { id: cc.id, kind: cc.kind, amb: cc.amb, pav: cc.pav, caixa: cc.caixa, caixaP: cc.caixaP, dir: dc.dir || null, luminaria: cc.kind === "luz", sanca: !!cc.fitas, circ: qb[cc.id], aparelhoDef: cc.aparelhoDef || null, pendente: cc.kind === "luz" && /pendente|lustre/i.test(String(dc.famId || "") + " " + String(dc.tipoId || cc.tipoId || "")) }; }),
pesos: rb, K: Pa.circuitosPorEletroduto.valor, estado: Ya, grafoExistente: sb, criterios: Pa });
Sa = Sa.concat(pb.pendencias);
}
var ub = {}; j(Oa.forros).forEach(function (cc) { if (cc && cc.ambienteId != null) ub[String(cc.ambienteId)] = 1; });
var vb = {}; j(Ya.instalacoes && Ya.instalacoes.pecas).forEach(function (cc) { if (cc) vb[String(cc.id)] = 1; });
Ta.pontos.forEach(function (cc) {
if (cc.kind !== "luz" || cc.caixa || !cc.semCaixa || !cc.caixaP || !qb[cc.id]) return;
var dc = "elecl-" + cc.id; if (vb[dc]) return; vb[dc] = 1;
var ec = { op: "peca", id: dc, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: n(cc.caixaP[0]), y: n(cc.caixaP[1]), z: n(cc.caixaP[2]), rotY: 0 };
if (ub[String(cc.amb)]) ec.aplicacao = "forro";
pb.ops.push(ec);
});
var wb = Oa;
if (Qa.length || Za.length || pb.ops.length) wb = Fa(Oa, Qa.concat(Za).concat(pb.ops));
var xb = xa({ estado: wb, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, quadro: Ga(wb, Ma.avaliarFam, Ua), atribuicao: pb.atribuicao, projetoBase: Ta.projeto });
if (!xb.ok) xb = Ta;
if (xb !== Ta) {
var yb = eb(xb), zb = {}; xb.circuitos.forEach(function (cc) { if (j(cc.semRota).length) zb[cc.id] = 1; });
var Ab = Na.tocosDaCaixa ? Na.tocosDaCaixa(wb, yb) : {};
var Bb = {}; pb.trechos.forEach(function (cc) { if (yb(cc.id) && !Ab[cc.id] && !cc.circuitos.some(function (dc) { return zb[dc]; })) Bb[cc.id] = 1; });
if (Object.keys(Bb).length) {
pb.ops = pb.ops.filter(function (cc) { return !Bb[cc.id]; }); pb.trechos = pb.trechos.filter(function (cc) { return !Bb[cc.id]; }); Object.keys(Bb).forEach(function (cc) { delete pb.atribuicao[cc]; });
wb = Fa(Oa, Qa.concat(Za).concat(pb.ops));
var Cb = xa({ estado: wb, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, quadro: Ga(wb, Ma.avaliarFam, Ua), atribuicao: pb.atribuicao, projetoBase: Ta.projeto }); if (Cb.ok) xb = Cb;
}
}
var Db = {}; j(wb.instalacoes && wb.instalacoes.pecas).forEach(function (cc) { if (cc) Db[String(cc.id)] = 1; });
pb.ops.forEach(function (cc) { if (cc && cc.id != null) Db[String(cc.id)] = 1; });
var Eb = [];
for (var Fb = 0; Fb < 3 && xb.ok; Fb++) {
var Gb = ya(xb); if (!Gb.length) break;
Gb.forEach(function (cc) {
var dc = 1, ec = "elecp-d" + dc; while (Db[ec]) ec = "elecp-d" + (++dc); Db[ec] = 1;
var fc = null; j(xb.leitura && xb.leitura.ambientes).forEach(function (hc) { if (!fc && xb.leitura.ambDe && xb.leitura.ambDe([cc.p[0], cc.p[2]], 0) === hc.id) fc = hc; });
var gc = { op: "peca", id: ec, peca: cc.parede ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: n(cc.p[0]), y: n(cc.p[1]), z: n(cc.p[2]), rotY: 0 };
if (cc.parede) gc.alturaPiso = n(cc.p[1] - (fc ? k(fc.base, 0) : 0)); else if (cc.forro) gc.aplicacao = "forro";
pb.ops.push(gc); Eb.push({ id: ec, motivo: "derivação dos condutores de " + cc.circuitos.join(", ") + " sem caixa — " + c().n5410("6.2.11.1.9 b)") });
});
wb = Fa(Oa, Qa.concat(Za).concat(pb.ops));
var Hb = xa({ estado: wb, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, quadro: Ga(wb, Ma.avaliarFam, Ua), atribuicao: pb.atribuicao, projetoBase: Ta.projeto });
if (Hb.ok) xb = Hb;
}
var Ib = {}; j(wb.instalacoes && wb.instalacoes.trechos).forEach(function (cc) { if (cc) Ib[String(cc.id)] = 1; });
var Jb = [];
for (var Kb = 0; Kb < 3 && xb.ok && Ma.dividirLotados !== false; Kb++) {
var Lb = {}; j(wb.instalacoes && wb.instalacoes.trechos).forEach(function (cc) { if (cc) Lb[String(cc.id)] = cc; });
var Mb = Object.keys(xb.eletrodutos).filter(function (cc) { var dc = xb.eletrodutos[cc]; return dc && dc.dnMinimo == null && /^(elec|lig)-/.test(cc) && Lb[cc] && Lb[cc].p1 && Lb[cc].p2; });
if (!Mb.length) break;
Mb.forEach(function (cc) {
var dc = xb.eletrodutos[cc], ec = Lb[cc], fc = {};
xb.circuitos.forEach(function (oc) { fc[oc.id] = oc; });
var gc = dc.circuitos.slice().sort(function (oc, pc) { var qc = fc[oc] && fc[oc].condLig ? 0 : 1, rc = fc[pc] && fc[pc].condLig ? 0 : 1; return qc - rc || (oc < pc ? -1 : 1); });
var hc = [], ic = [];
gc.forEach(function (oc) {
var pc = fc[oc], qc = pc && pc.cond[cc]; if (!qc) { ic.push(oc); return; } var rc = na(qc), sc = pc.dim.secao;
var tc = hc.filter(function (uc) { return c().dnMinimo(uc.n + rc, Math.max(uc.s, sc)) != null; })[0];
if (!tc) { tc = { ids: [], n: 0, s: 0 }; hc.push(tc); }
tc.ids.push(oc); tc.n += rc; tc.s = Math.max(tc.s, sc);
});
if (hc.length < 2) return;
hc[0].ids = hc[0].ids.concat(ic);
var jc = ec.p2.x - ec.p1.x, kc = ec.p2.z - ec.p1.z, lc = Math.sqrt(jc * jc + kc * kc), mc = lc > 1e-6 ? -kc / lc : 1, nc = lc > 1e-6 ? jc / lc : 0;
pb.atribuicao[cc] = hc[0].ids.slice();
hc.forEach(function (oc, pc) {
if (!pc) return;
var qc = pc + 1, rc = cc + "-p" + qc; while (Ib[rc]) rc = cc + "-p" + (++qc); Ib[rc] = 1;
var sc = pc + Kb * 3, tc = (sc % 2 ? 1 : -1) * Math.min(0.024, 0.008 * Math.ceil(sc / 2)), uc = c().dnMinimo(oc.n, oc.s);
if (uc == null) { uc = 32; Sa.push({ texto: "Eletroduto " + rc + ": " + oc.n + " condutores (" + oc.ids.join(", ") + ") não cabem num DN 32 nem sozinhos — passe esse circuito em eletroduto exclusivo de DN maior." }); }
var vc = { op: "trecho", id: rc, sistema: "eletrica", material: ec.material || "elet_corrugado", dn: uc,
p1: { x: n(ec.p1.x + mc * tc), y: n(ec.p1.y), z: n(ec.p1.z + nc * tc) }, p2: { x: n(ec.p2.x + mc * tc), y: n(ec.p2.y), z: n(ec.p2.z + nc * tc) } };
if (ec.aplicacao) vc.aplicacao = ec.aplicacao;
if (ec.cabo) vc.cabo = ec.cabo;
if (ec.curvaDN) vc.curvaDN = ec.curvaDN;
pb.ops.push(vc); pb.atribuicao[rc] = oc.ids.slice();
});
Jb.push(cc + " (" + dc.condutores + " condutores → " + hc.length + " eletrodutos: " + hc.map(function (oc) { return oc.ids.join("+"); }).join(" | ") + ")");
});
wb = Fa(Oa, Qa.concat(Za).concat(pb.ops));
var Nb = xa({ estado: wb, avaliarFam: Ma.avaliarFam, criterios: Ma.criterios, quadro: Ga(wb, Ma.avaliarFam, Ua), atribuicao: pb.atribuicao, projetoBase: Ta.projeto });
if (!Nb.ok) break;
xb = Nb;
}
if (Jb.length) Ra.push(Jb.length + " eletroduto(s) que não cabiam num DN 32 divididos em eletrodutos paralelos no modelo: " + Jb.join("; ") + ".");
if (Eb.length) { pb.caixas = j(pb.caixas).concat(Eb); Ra.push(Eb.length + " caixa(s) de derivação postas onde os condutores se dividem ou trocam de eletroduto (" + c().n5410("6.2.11.1.9") + ")."); }
pb.trechos.forEach(function (cc) {
var dc = xb.eletrodutos[cc.id]; if (!dc) return;
if (dc.dnMinimo != null) cc.op.dn = dc.dnMinimo;
else { cc.op.dn = 32; Sa.push({ texto: "Eletroduto " + cc.id + ": " + dc.condutores + " condutores de até " + String(dc.secaoMaior).replace(".", ",") + " mm² não cabem num DN 32 (" + c().OCUPACAO.fonte + ") — divida o ramal ou passe um eletroduto ao lado." }); }
});
var Ob = {}; pb.trechos.forEach(function (cc) { Ob[cc.id] = 1; });
Object.keys(xb.eletrodutos).forEach(function (cc) {
var dc = xb.eletrodutos[cc]; if (Ob[cc] || !/^(elec|lig)-/.test(cc) || dc.dnMinimo == null || !(dc.dn < dc.dnMinimo)) return;
pb.ops.push({ op: "instAlterar", id: cc, dn: dc.dnMinimo }); Ra.push("Eletroduto " + cc + ": DN " + dc.dn + " → " + dc.dnMinimo + " (" + dc.condutores + " condutores).");
});
xb.circuitos.forEach(function (cc) {
cc.pontos.forEach(function (dc) {
var ec = xb.existe[dc]; if (!ec || !ec.familia) return;
var fc = j(wb.familias).filter(function (kc) { return kc && String(kc.id) === dc; })[0], gc = S(ec.kind), hc = {};
hc[gc] = cc.id;
var ic = (fc && fc.inst) || {}, jc = ec.kind === "luz" && l(ic.Comando) && l(ic.Circuito) !== l(ic.Comando);
if (jc) hc.Circuito = l(ic.Comando);
if (fc && (l(ic[gc]) !== cc.id || jc)) Qa.push({ op: "instancia", id: dc, inst: hc });
j(ec.fitas).forEach(function (kc) {
if (kc === dc) return; var lc = j(wb.familias).filter(function (pc) { return pc && String(pc.id) === kc; })[0], mc = (lc && lc.inst) || {}, nc = {}; nc[gc] = cc.id;
var oc = l(mc.Comando) && l(mc.Circuito) !== l(mc.Comando); if (oc) nc.Circuito = l(mc.Comando);
if (lc && (l(mc[gc]) !== cc.id || oc)) Qa.push({ op: "instancia", id: kc, inst: nc });
});
});
});
if (cb && pb.parede && pb.parede.ligacoes) bb = "parede";
if (bb === "parede") xb.projeto.tracado = "parede"; else delete xb.projeto.tracado;
if (cb && Ma.tracar !== false) xb.projeto.tracadoPor = "custo"; else if (!cb) delete xb.projeto.tracadoPor;
var Pb = JSON.stringify(xb.projeto), Qb = j(wb.familias).filter(function (cc) { return cc && String(cc.id) === String(Ua.id); })[0];
var Rb = { Projeto_eletrico: Pb };
if (xb.quadroModelo && Qb) {
var Sb = xb.quadroModelo, Tb = (Qb.inst && Qb.inst.$tipo) || {};
var Ub = /^eleq-/.test(String(Ua.id)), Vb = $(wb, Ma.avaliarFam), Wb = Vb ? Vb.espacos : k(Tb.Disjuntores, null);
if (Qb.famId === s) {
var Xb = x(Sb, xb.modulos, Ma.avaliarFam);
if (Ub ? (String(Qb.tipoId) !== Xb.tipoId || Tb.Disjuntores !== Sb.espacos || Tb.Material_quadro !== Sb.material) : (Wb == null || Wb < xb.modulos)) { Rb.tipoId = Xb.tipoId; Rb.$tipo = Xb.$tipo; }
} else if (Ub ? (Tb.Disjuntores !== Sb.espacos || Tb.Material_quadro !== Sb.material) : (Wb == null || Wb < xb.modulos)) Rb.$tipo = { Material_quadro: Sb.material, Instalacao: Sb.instalacao, Disjuntores: Sb.espacos, Corrente: Sb.corrente, Largura: Sb.material === "pvc" ? 0.20 : 0.40, Altura: Sb.material === "pvc" ? 0.25 : 0.50, Profundidade: Sb.material === "pvc" ? 0.09 : 0.12 };
}
var Yb = !Qb || l(Qb.inst && Qb.inst.Projeto_eletrico) !== Pb || Rb.$tipo || Rb.tipoId;
var Zb = Qa.slice(0, Ua.novo ? 1 : 0).concat(Za).concat(pb.ops).concat(Qa.slice(Ua.novo ? 1 : 0));
if (Yb) { var _b = { op: "instancia", id: Ua.id, inst: Rb }; if (Rb.tipoId) { _b.tipoId = Rb.tipoId; delete Rb.tipoId; } Zb.push(_b); }
xb.circuitos.forEach(function (cc) { if (cc.guardado && !cc.dim.mantido && (Number(cc.guardado.secao) !== cc.dim.secao || Number(cc.guardado.disjuntor) !== cc.dim.In)) Ra.push(cc.id + " redimensionado: " + cc.guardado.secao + " mm²/" + cc.guardado.disjuntor + " A → " + cc.dim.secao + " mm²/" + cc.dim.In + " A (o anterior não atendia mais)."); });
var $b = Zb.length ? { op: "lote", id: "elc-" + (Ma.loteId || Date.now().toString(36)), origem: "circuitos-eletricos", pedido: "Circuitos, quadro e eletrodutos", ops: Zb } : null;
var ac = { circuitos: xb.circuitos.length, luz: xb.circuitos.filter(function (cc) { return cc.tipo === "luz"; }).length, tug: xb.circuitos.filter(function (cc) { return cc.tipo === "tug"; }).length,
tue: xb.circuitos.filter(function (cc) { return cc.tipo === "tue"; }).length, drs: xb.drs.length, eletrodutos: pb.trechos.length, caixasPassagem: pb.caixas.length, quadroNovo: !!Ua.novo };
var bc = Yb ? xb.avisos.filter(function (cc) { return !/^SPDA: o quadro gravado diz/.test(cc); }) : xb.avisos;
return { ok: true, lote: $b, ops: Zb, analise: xb, resumo: ac, avisos: Ra.concat(pb.avisos).concat(bc), pendencias: Sa.concat(xb.pendencias), caixasPassagem: pb.caixas, tracado: bb, tracadoPor: cb ? "custo" : null, parede: pb.parede || null };
}
function Fa(Ma, Na) {
var Oa = r(Ma);
Oa.instalacoes = Oa.instalacoes || { trechos: [], pecas: [] };
var Pa = Oa.instalacoes;
function Qa(Ua, Va) { return j(Ua).filter(function (Wa) { return !Wa || String(Wa.id) !== String(Va); }); }
function Ra(Ua) { return Math.sqrt(Math.pow(Ua.p2.x - Ua.p1.x, 2) + Math.pow(Ua.p2.y - Ua.p1.y, 2) + Math.pow(Ua.p2.z - Ua.p1.z, 2)); }
j(Na).forEach(function (Ua) {
if (!Ua) return;
if (Ua.op === "lote") { Oa = Fa(Oa, Ua.ops); Pa = Oa.instalacoes; return; }
if (Ua.op === "familia") { Oa.familias = Qa(Oa.familias, Ua.id).concat([{ id: Ua.id, famId: Ua.famId, tipoId: Ua.tipoId || "", x: Ua.x, y: Ua.y, z: Ua.z, rotY: Ua.rotY, inst: r(Ua.inst || {}), host: Ua.host ? r(Ua.host) : null }]); }
else if (Ua.op === "instancia") {
j(Oa.familias).forEach(function (Ya) { if (!Ya || String(Ya.id) !== String(Ua.id)) return; if (Ua.tipoId != null) Ya.tipoId = String(Ua.tipoId); if (Ua.rotY != null) Ya.rotY = Ua.rotY; if (Ua.y != null) Ya.y = Ua.y; Ya.inst = Ya.inst || {}; Object.keys(Ua.inst || {}).forEach(function (Za) { Ya.inst[Za] = Ua.inst[Za]; }); });
}
else if (Ua.op === "trecho") { var Va = { id: Ua.id, sistema: Ua.sistema, material: Ua.material, dn: Ua.dn, p1: r(Ua.p1), p2: r(Ua.p2), aplicacao: Ua.aplicacao }; if (Ua.curvaDN) Va.curvaDN = Ua.curvaDN; Va.comprimento = n(Ra(Va)); Pa.trechos = Qa(Pa.trechos, Ua.id).concat([Va]); }
else if (Ua.op === "peca") { var Wa = { id: Ua.id, peca: Ua.peca, sistema: Ua.sistema, material: Ua.material, x: Ua.x, y: Ua.y, z: Ua.z, rotY: Ua.rotY }; if (Ua.alturaPiso != null) Wa.alturaPiso = Ua.alturaPiso; if (Ua.aplicacao) Wa.aplicacao = Ua.aplicacao; Pa.pecas = Qa(Pa.pecas, Ua.id).concat([Wa]); }
else if (Ua.op === "instAlterar") { j(Pa.trechos).concat(j(Pa.pecas)).forEach(function (Ya) { if (Ya && String(Ya.id) === String(Ua.id)) Object.keys(Ua).forEach(function (Za) { if (Za !== "op" && Za !== "id") Ya[Za] = Ua[Za]; }); }); }
else if (Ua.op === "ligEletrica") { var Xa = r(Ua); delete Xa.op; Pa.ligacoes = Qa(Pa.ligacoes, Ua.id).concat([Xa]); }
else if (Ua.op === "apagar") { Oa.familias = Qa(Oa.familias, Ua.id); Pa.trechos = Qa(Pa.trechos, Ua.id); Pa.pecas = Qa(Pa.pecas, Ua.id); if (Pa.ligacoes) Pa.ligacoes = Qa(Pa.ligacoes, Ua.id); }
});
var Sa = b("BimInst", "./biminst.js"), Ta = Sa && Sa.curvasDe ? Sa.curvasDe(Pa.trechos, Pa.pecas) : {};
j(Pa.trechos).forEach(function (Ua) { if (!Ua) return; if (Ta[Ua.id]) Ua.comprimentoReal = Ta[Ua.id].real; else delete Ua.comprimentoReal; });
return Oa;
}
function Ga(Ma, Na, Oa) { var Pa = $(Ma, Na); return Pa || Oa; }
function Ha(Ma) {
var Na = Ma.criterios, Oa = {};
function Pa(Ua, Va, Wa, Xa, Ya, Za) { var _a = Ua + "|" + Va, $a = Oa[_a] || (Oa[_a] = { secao: Ua, funcao: Va, nome: R[Va] ? R[Va][0] : Va, cor: Q[Va] || Va, metros: 0, circuitos: [], estimado: 0, metros1kv: 0 }); $a.metros += Wa; if (Ya) $a.estimado += Wa; if (Za) $a.metros1kv += Wa; if (Xa && $a.circuitos.indexOf(Xa) < 0) $a.circuitos.push(Xa); }
var Qa = {}; j(Ma.grafo && Ma.grafo.pedacos).forEach(function (Ua) { Qa[Ua.trecho] = (Qa[Ua.trecho] || 0) + Ua.L; });
Ma.circuitos.forEach(function (Ua) {
var Va = Ua.dim.secao, Wa = Ua.dim.pe, Xa = (Ua.fases || "A").split("");
Object.keys(Ua.cond).forEach(function (_a) {
var $a = Ua.cond[_a], ab = Qa[_a] || 0, bb = !!(Ma.cabo1kv && Ma.cabo1kv[_a]);
if ($a.F) { if ($a.F === 2) { Pa(Va, Xa[0], ab, Ua.id, 0, bb); Pa(Va, Xa[1] || "B", ab, Ua.id, 0, bb); } else Pa(Va, Xa[0], ab * $a.F, Ua.id, 0, bb); }
if ($a.N) Pa(Va, "N", ab * $a.N, Ua.id, 0, bb);
if ($a.PE) Pa(Wa, "PE", ab * $a.PE, Ua.id, 0, bb);
if ($a.R) Pa(Va, "R", ab * $a.R, Ua.id, 0, bb);
});
j(Ua.semRota).forEach(function (_a) {
var $a = Ma.existe && Ma.existe[_a], ab = Ua.semRotaL && Ua.semRotaL[_a]; if (!$a || !(ab > 0)) return;
var bb = Ua.fases && Ua.fases.length === 2;
if ($a.kind === "interruptor") { Pa(Va, Xa[0], ab, Ua.id, 1); Pa(Va, "R", ab * ($a.paralelo ? 2 : 1), Ua.id, 1); }
else { Pa(Va, Xa[0], ab, Ua.id, 1); if (bb) Pa(Va, Xa[1] || "B", ab, Ua.id, 1); else Pa(Va, "N", ab, Ua.id, 1); Pa(Wa, "PE", ab, Ua.id, 1); }
});
var Ya = Ua.pontos.length, Za = Ua.fases && Ua.fases.length === 2 ? 3 : 3;
Pa(Va, Xa[0], (Na.sobraPonto.valor * Ya + Na.sobraQuadro.valor), Ua.id);
if (!(Ua.fases && Ua.fases.length === 2)) Pa(Va, "N", (Na.sobraPonto.valor * Ya + Na.sobraQuadro.valor), Ua.id); else Pa(Va, Xa[1], (Na.sobraPonto.valor * Ya + Na.sobraQuadro.valor), Ua.id);
Pa(Wa, "PE", (Na.sobraPonto.valor * Ya + Na.sobraQuadro.valor), Ua.id);
void Za;
});
var Ra = Ma.alimentador;
if (Ra && Ra.secao) {
var Sa = Math.min(Ra.comprimento, j(Ra.pedacos).reduce(function (Ua, Va) { return Ua + (Ma.cabo1kv && Ma.cabo1kv[Va.trecho] ? Va.L : 0); }, 0)), Ta = function (Ua, Va) { if (Ra.comprimento - Sa > 1e-9) Pa(Ua, Va, Ra.comprimento - Sa, "alimentador"); if (Sa > 0) Pa(Ua, Va, Sa, "alimentador", 0, true); };
Ma.fases.fases.forEach(function (Ua) { Ta(Ra.secao, Ua); });
Ta(Ra.secao, "N"); Ta(Ra.pe, "PE");
}
return Object.keys(Oa).map(function (Ua) { var Va = Oa[Ua]; Va.metros = m(Va.metros); Va.estimado = m(Va.estimado); Va.metros1kv = m(Va.metros1kv); return Va; }).sort(function (Ua, Va) { return Ua.secao - Va.secao || ((R[Ua.funcao] || [0, 9])[1] - (R[Va.funcao] || [0, 9])[1]); });
}
function Ia(Ma, Na, Oa) {
var Pa = c(), Qa = [];
var Ra = $(Ma, Na); if (!Ra || !Ra.projeto) return Qa;
var Sa = xa({ estado: Ma, avaliarFam: Na, criterios: Oa && Oa.criterios }); if (!Sa.ok) return Qa;
function Ta(gb, hb, ib, jb, kb, lb, mb, nb) {
var ob = { id: gb, rotulo: hb, unidade: ib, quantidade: n(jb) };
if (kb) { ob.codigo = kb; if (mb) ob.observacao = mb; }
else if (nb && nb[0]) { ob.codigo = nb[0]; ob.provisorio = true; ob.observacao = "provisório — cotar com o fornecedor: " + lb + "; orçado pela composição SINAPI MG 06/2026 de maior preço da família (" + nb[0] + " " + nb[1] + ")" + (mb ? "; " + mb : ""); }
else { ob.codigo = ""; ob.motivo = lb; }
Qa.push(ob);
}
var Ua = Pa.DISJ_MAIOR[Pa.DISJ_MAIOR.length - 1], Va = [Ua[1], Ua[2]], Wa = [Pa.CABO_MAIOR[95], "cabo de cobre 0,6/1 kV 95 mm²"], Xa = [Pa.ELETRODUTO_ALIM[75], "eletroduto PVC DN 75 mm"], Ya = [Pa.SINAPI.dr[2][63], "DR bipolar 63 A 30 mA"];
var Za = {};
var _a = {};
Ha(Sa).forEach(function (gb) {
var hb = gb.metros1kv || 0, ib = m(gb.metros - hb);
if (hb > 0) { var jb = _a[gb.secao] || (_a[gb.secao] = { m: 0, cores: [] }); jb.m += hb; jb.cores.push(gb.nome + " " + gb.cor + " " + p(hb) + " m"); }
if (!(ib > 0)) return;
var kb = Za[gb.secao] || (Za[gb.secao] = { m: 0, cores: [], alim: 0, est: 0 }); kb.m += ib; kb.est += gb.estimado || 0; kb.cores.push(gb.nome + " " + gb.cor + " " + p(ib) + " m"); if (gb.circuitos.indexOf("alimentador") >= 0) kb.alim = 1;
});
Object.keys(Za).sort(function (gb, hb) { return gb - hb; }).forEach(function (gb) {
var hb = Za[gb], ib = Pa.SINAPI.cabo[gb], jb = ib ? null : Pa.CABO_MAIOR[gb], kb = [];
if (hb.alim && Sa.alimentador.provisorio) kb.push("inclui o alimentador com comprimento PROVISÓRIO (" + o(Sa.alimentador.comprimento) + " m) — confira");
if (hb.est > 0) kb.push("inclui " + p(hb.est) + " m ESTIMADOS de pontos sem eletroduto até o quadro (trace os eletrodutos: Circuitos e quadro)");
if (jb) kb.push("provisório — cotar com o fornecedor: a SINAPI MG 06/2026 não tem o cabo 450/750 V de " + String(gb).replace(".", ",") + " mm²; orçado pelo de maior preço da seção (" + jb + ", 0,6/1 kV)");
Ta("ele-cabo-" + gb, "Cabo de cobre flexível " + (jb ? "0,6/1 kV " : "450/750 V ") + String(gb).replace(".", ",") + " mm² (" + hb.cores.join(" · ") + ")", "m", hb.m, ib || jb, "cabo de " + gb + " mm² sem composição SINAPI MG 06/2026",
kb.length ? kb.join("; ") : null, Wa);
});
Object.keys(_a).sort(function (gb, hb) { return gb - hb; }).forEach(function (gb) {
Ta("ele-cabo-" + gb + "-1kv", "Cabo de cobre flexível 0,6/1 kV " + String(gb).replace(".", ",") + " mm² (" + _a[gb].cores.join(" · ") + ")", "m", _a[gb].m, (Pa.SINAPI.cabo1kv || {})[gb], "cabo 0,6/1 kV de " + String(gb).replace(".", ",") + " mm² sem composição SINAPI MG 06/2026 desta seção", null, null);
});
var $a = {};
Sa.circuitos.forEach(function (gb) { var hb = gb.polos + "|" + gb.dim.In; ($a[hb] = $a[hb] || []).push(gb.id); });
if (Sa.geral.In) { var ab = Sa.geral.polos + "|" + Sa.geral.In; ($a[ab] = $a[ab] || []).push("geral"); }
Object.keys($a).forEach(function (gb) {
var hb = +gb.split("|")[0], ib = +gb.split("|")[1], jb = Pa.disjuntorCodigo(hb, ib);
Ta("ele-disj-" + hb + "p-" + ib, "Disjuntor " + (hb === 1 ? "monopolar" : hb === 2 ? "bipolar" : "tripolar") + (ib <= 63 ? " DIN " : " ") + ib + " A (" + $a[gb].join(", ") + ")", "un", $a[gb].length, jb && jb.codigo, "disjuntor " + hb + "P " + ib + " A sem composição SINAPI MG 06/2026", jb && jb.provisorio ? jb.motivo : null, Va);
});
if (!Sa.geral.In) Ta("ele-disj-geral", "Disjuntor geral " + Sa.geral.polos + "P (" + o(Sa.geral.ib) + " A por fase)", "un", 1, null, "disjuntor geral acima de 250 A — projeto do quadro geral à parte", null, Va);
var bb = Sa.alimentador, cb = Sa.demanda && Sa.demanda.entrada ? Sa.demanda.entrada.eletrodutoPVC_mm : null;
var db = bb ? Math.max(0, bb.comprimento - k(bb.tracado, 0) - k(bb.semDuto, 0)) : 0; if (db < 0.01) db = 0;
if (bb && db > 0) {
var eb = cb != null ? Pa.ELETRODUTO_ALIM[cb] : null;
Ta("ele-eletroduto-alim", "Eletroduto do alimentador medidor → quadro, PVC DN " + (cb != null ? cb : "?") + " mm", "m", db, eb,
"eletroduto do alimentador sem DN pela ND-5.1 (fornecimento fora das Tabelas 1/2)", cb != null ? "provisório — cotar com o fornecedor: DN " + cb + " mm da " + (Sa.demanda.entrada ? Sa.demanda.entrada.tabela : "ND-5.1") + " (faixa " + (Sa.demanda.entrada ? Sa.demanda.entrada.faixa : "?") + ")" + (bb.provisorio ? ", comprimento PROVISÓRIO de " + o(bb.comprimento) + " m" : "") + (k(bb.tracado, 0) > 0 ? "; os outros " + o(bb.tracado) + " m do caminho estão no modelo como eletroduto" : "") : (bb.provisorio ? "comprimento PROVISÓRIO de " + o(bb.comprimento) + " m" : null), Xa);
}
if (bb && bb.secao == null) Ta("ele-cabo-alim", "Cabo do alimentador medidor → quadro (" + o(bb.comprimento) + " m × " + (Sa.fases.fases.length + 2) + " condutores)", "m", bb.comprimento * (Sa.fases.fases.length + 2), null, "alimentador: nenhuma seção até 95 mm² atende o geral e a queda (confira a distância)", null, Wa);
var fb = {};
Sa.drs.forEach(function (gb) { var hb = gb.polos + "|" + gb.In; (fb[hb] = fb[hb] || []).push(gb.id); });
Object.keys(fb).forEach(function (gb) {
var hb = +gb.split("|")[0], ib = +gb.split("|")[1], jb = (Pa.SINAPI.dr[hb] || {})[ib];
Ta("ele-dr-" + hb + "p-" + ib, "Dispositivo DR " + hb + "P " + (ib || "?") + " A, 30 mA (" + fb[gb].join(", ") + ")", "un", fb[gb].length, jb, "DR sem composição SINAPI MG 06/2026 nesta corrente", null, Ya);
});
if (Sa.dps.exigido) Ta("ele-dps", Sa.dps.nome + " (" + Sa.dps.quantidade + " = fases + neutro)", "un", Sa.dps.quantidade, Sa.dps.classe === "I" ? "" : Pa.SINAPI.dps,
Sa.dps.classe === "I" ? "DPS classe I sem composição SINAPI MG 06/2026 (as de DPS são classe II): cotar com o fornecedor" : "",
Sa.dps.spda < 0 ? "confirme se a edificação tem SPDA: com para-raios o DPS da entrada é classe I" : (Sa.dps.spdaGravado >= 0 && Sa.dps.spdaGravado !== Sa.dps.spda ? "a resposta sobre o SPDA difere da gravada no quadro: refaça Circuitos e quadro" : null));
return Qa;
}
function Ja(Ma, Na) { try { var Oa = $(Ma, Na); return !!(Oa && Oa.projeto); } catch (Pa) { return false; } }
function Ka(Ma, Na) {
var Oa = Ma && Ma.grafo, Pa = { ok: true, motivo: "", apagar: [], ficam: [], caixaFica: false };
var Qa = Oa && Oa.noDePonto ? Oa.noDePonto[Na] : null; if (Qa == null || !Oa.adj[Qa]) return Pa;
var Ra = "a caixa dele é passagem de outros eletrodutos", Sa = "já tem eletroduto da ligação da iluminação ou feito à mão", Ta = "o eletroduto dele continua para outros pontos";
function Ua(lb, mb, nb) { return lb + "|" + Math.min(mb, nb) + "|" + Math.max(mb, nb); }
function Va(lb) { Pa.ok = false; if (!Pa.motivo) Pa.motivo = lb; }
var Wa = {}; Wa[Qa] = 1; Oa.adj[Qa].forEach(function (lb) { if (!lb.trecho) Wa[lb.b] = 1; });
var Xa = Ma.rotas && Ma.rotas[Na], Ya = {}, Za = {}, _a = false;
if (Xa) {
Object.keys(Ma.rotas).forEach(function (lb) { if (lb === Na) return; j(Ma.rotas[lb].passos).forEach(function (mb) { if (mb.trecho) Za[Ua(mb.trecho, mb.de, mb.para)] = 1; if (mb.de === Qa || mb.para === Qa) _a = true; }); });
j(Xa.passos).forEach(function (lb) { if (lb.trecho && !Za[Ua(lb.trecho, lb.de, lb.para)]) Ya[lb.trecho] = 1; });
} else {
var $a = [], ab = {}; ab[Qa] = 1;
Object.keys(Wa).forEach(function (lb) { ab[lb] = 1; Oa.adj[lb].forEach(function (mb) { if (mb.trecho) $a.push({ de: +lb, e: mb }); }); });
if ($a.length > 1) _a = true;
else if ($a.length === 1) {
var bb = $a[0].de, cb = $a[0].e;
for (var db = 0; db < 500; db++) {
Ya[cb.trecho] = 1; var eb = cb.b; if (ab[eb]) break; ab[eb] = 1;
var fb = cb, gb = Oa.adj[eb].filter(function (lb) { return !(lb.b === bb && lb.trecho === fb.trecho); });
if (Oa.nos[eb].tipo !== "ponta" || gb.length !== 1 || !gb[0].trecho) break;
bb = eb; cb = gb[0];
}
var hb = {}; j(Oa.pedacos).forEach(function (lb) { if (Ya[lb.trecho] && (ab[lb.a] && ab[lb.b])) hb[Ua(lb.trecho, lb.a, lb.b)] = 1; });
j(Oa.pedacos).forEach(function (lb) { if (Ya[lb.trecho] && !hb[Ua(lb.trecho, lb.a, lb.b)]) Za[Ua(lb.trecho, lb.a, lb.b)] = 1; });
}
}
if (_a) Va(Ra);
Object.keys(Ya).forEach(function (lb) {
if (!/^elec-/.test(lb)) { Pa.ficam.push({ id: lb, porque: /^lig-/.test(lb) ? "da ligação da iluminação" : "feito à mão" }); Va(Sa); return; }
if (j(Oa.pedacos).some(function (mb) { return mb.trecho === lb && Za[Ua(lb, mb.a, mb.b)]; })) { Pa.ficam.push({ id: lb, porque: "segue para outros pontos" }); Va(Ta); return; }
Pa.apagar.push(lb);
});
var ib = {}; Pa.apagar.forEach(function (lb) { ib[lb] = 1; });
for (var jb = 0; jb < 50; jb++) {
var kb = [];
Oa.nos.forEach(function (lb) {
if (lb.tipo !== "ponta" || Wa[lb.k] || Oa.adj[lb.k].some(function (pb) { return !pb.trecho; })) return;
var mb = Oa.adj[lb.k].filter(function (pb) { return pb.trecho; }), nb = mb.filter(function (pb) { return !ib[pb.trecho]; }), ob = mb.filter(function (pb) { return ib[pb.trecho]; });
if (nb.length === 1 && ob.length) ob.forEach(function (pb) { kb.push(pb.trecho); });
});
if (!kb.length) break;
kb.forEach(function (lb) { if (!ib[lb]) return; delete ib[lb]; Pa.ficam.push({ id: lb, porque: "liga à rede um eletroduto que fica" }); Va(Ta); });
}
Pa.apagar = Pa.apagar.filter(function (lb) { return ib[lb]; });
Pa.caixaFica = Object.keys(Wa).some(function (lb) { return Oa.adj[lb].some(function (mb) { return mb.trecho && !ib[mb.trecho] && !/^lig-/.test(mb.trecho); }); });
if (Pa.caixaFica) Va(Ra);
return Pa;
}
var La = {
_correnteDaFase: sa, _disjuntorGeral: ta,
dividir: ha, repartirLuz: ca, equilibrioLuz: da, doPonto: Ka, cuidaDoCabo: Ja, campoCircuito: S, circuitoManual: T,
CRITERIOS: y, SPDA_OPCOES: z, iimpDps: G, CORES: Q, FUNCAO_CABO: R, FAM_QD: s, FAM_QD_ANTIGO: t, FAMS_QD: u, ehQD: v, tipoEleQuadro: w, instQuadroEle: x, criterios: P, criteriosGravados: M, gravarCriteriosMesclando: N, criteriosPadrao: O, lerPontos: _, quadroDe: $, proporQuadro: ba,
dividir: ha, demandaDe: ja, distribuirFases: la, dimensionar: oa, exigeDR: pa, agruparDR: qa,
condutoresPorTrecho: ma, nCond: na, derivacoesSemCaixa: ya, analisar: xa, lancar: Ea, redividirTudo: Ca, divisaoNova: Da, aparelhoLeve: fa, modoTracado: za, peloCusto: Aa, desfazTracado: Ba, pavDoTrecho: va, pavimentosComEletrica: wa, cabos: Ha, servicosOrc: Ia, _baseMaisOps: Fa
};
a.EleCircuitos = La;
if (typeof module !== "undefined" && module.exports) module.exports = La;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
