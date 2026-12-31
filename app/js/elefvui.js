/*RA:6bb23ca1d3b58fe6bf53822b5f9a4e95:690340e67747ea0d68f3f8a61ddd796b*/
(function (a) {
"use strict";
function b(z, A, B) { return z + " " + (z === 1 ? A : B); }
var c = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function d() { return a.EleFv; }
function e() { return a.EleFvDesenho; }
function f(z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(z); else if (a.UI && a.UI.toast) a.UI.toast(z); } catch (A) { } }
function g() { try { var z = a.BimDisciplinas; return !(z && typeof z.trancada === "function" && z.trancada("eletrica")); } catch (A) { return true; } }
function h(z) { return String(z == null ? "" : z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(z) { return z == null || !isFinite(z) ? "-" : (Math.round(z * 10) / 10).toFixed(1).replace(".", ","); }
function j(z) { return z == null || !isFinite(z) ? "-" : (Math.round(z * 100) / 100).toFixed(2).replace(".", ","); }
function k(z, A) { if (z && z.ok && a.NativCalc) z.assinatura = a.NativCalc.assinatura(A); return z; }
function l(z) { return '<div class="nc-destaques">' + z.map(function (A) { return "<div><b>" + h(A[1]) + "</b><span>" + h(A[0]) + "</span></div>"; }).join("") + "</div>"; }
function m(z, A, B, C, D, E) { var F = { k: z, rotulo: A, tipo: B, padrao: C, grupo: D }; for (var G in E || {}) F[G] = E[G]; return F; }
function n(z) { var A = {}; Object.keys(z || {}).forEach(function (B) { A[B] = z[B]; }); return A; }
var o = ["ABNT NBR 16690 (arranjos fotovoltaicos) — regras conferidas em fontes secundárias; conferir no texto oficial", "ABNT NBR 16274 (comissionamento) e ABNT NBR 5410 (lado CA)",
"Lei 14.300/2022 e REN ANEEL 1.000/2021 (geração distribuída)", "IEC 60228 (resistência dos cabos) e EN 50618 (cabo solar)", "Irradiação: CRESESB SunData ou medição informada pelo usuário"];
function p() {
var z = a.BIM, A = null;
try { A = z && z.pavimentos2d ? z.pavimentos2d() : null; } catch (E) { A = null; }
var B = A && (A.caixaEdif || A.caixa);
if (!B) return { erro: "Abra um projeto com modelo no 3D para pegar as medidas do telhado." };
var C = B.max[0] - B.min[0], D = B.max[2] - B.min[2];
return { valores: { rl: j(C), rw: j(D) }, msg: "Área do modelo: " + j(C) + " × " + j(D) + " m (caixa envolvente; num telhado de duas águas use a água voltada para o sol)." };
}
function q() {
return { valores: { pm: "550", voc: "49,8", vmp: "41,9", isc: "14,0", imp: "13,1", bvoc: "-0,27", bpmax: "-0,35", mcomp: "2278", mlarg: "1134", mpeso: "27,5", ifus: "25", vsis: "1500",
pac: "5", pdcmax: "7,5", vdcmax: "600", vmin: "90", vmax: "560", imppt: "16", iscmax: "20", nmppt: "2", iacmax: "22,7", confModulo: false, confInversor: false },
msg: "Valores de exemplo (não são de um fabricante): troque pelos da folha do módulo e do inversor e marque a conferência." };
}
var r = [
m("consumo", "Consumo médio mensal", "num", "", "Consumo", { un: "kWh" }),
m("compensar", "Compensar", "num", "100", "Consumo", { un: "%" }),
m("disp", "Custo de disponibilidade a descontar", "sel", "30", "Consumo", { opcoes: [["30", "Monofásico (30 kWh)"], ["50", "Bifásico (50 kWh)"], ["100", "Trifásico (100 kWh)"], ["0", "Não descontar"]] }),
m("nmod", "ou número de módulos (vazio = pelo consumo)", "num", "", "Consumo"),
m("hsp", "Irradiação média no plano dos módulos (HSP)", "num", "", "Local", { un: "kWh/m²·dia", ajuda: "CRESESB SunData: cresesb.cepel.br/sundata" }),
m("hsp12", "ou os 12 valores mensais (jan a dez)", "txt", "", "Local", { ph: "5,4; 5,5; 4,9; ..." }),
m("pr", "Desempenho do sistema (PR)", "num", "0,75", "Local", { ajuda: "perdas de temperatura, sujeira, cabos e inversor" }),
m("tmin", "Temperatura mínima da célula", "num", "10", "Local", { un: "°C", ajuda: "a mínima do ambiente no local" }),
m("tmax", "Temperatura máxima da célula", "num", "70", "Local", { un: "°C" }),
m("telhado", "Fixação", "sel", "coplanar", "Telhado", { opcoes: [["coplanar", "No telhado inclinado (coplanar)"], ["laje", "Na laje, com estrutura inclinada"]] }),
m("rl", "Comprimento disponível", "num", "", "Telhado", { un: "m" }), m("rw", "Largura disponível", "num", "", "Telhado", { un: "m" }),
m("margem", "Margem das bordas", "num", "0,5", "Telhado", { un: "m" }),
m("posicao", "Posição dos módulos", "sel", "retrato", "Telhado", { opcoes: [["retrato", "Retrato (em pé)"], ["paisagem", "Paisagem (deitado)"]] }),
m("beta", "Inclinação da estrutura na laje", "num", "10", "Telhado", { un: "graus", se: function (z) { return z.telhado === "laje"; } }),
m("lat", "Latitude do local", "num", "", "Telhado", { un: "graus", se: function (z) { return z.telhado === "laje"; }, ajuda: "ex.: -19,7" }),
m("spda", "A edificação tem SPDA", "check", false, "Telhado")];
var s = [
m("pm", "Potência do módulo", "num", "", "Módulo", { un: "Wp" }), m("voc", "Voc", "num", "", "Módulo", { un: "V" }), m("vmp", "Vmp", "num", "", "Módulo", { un: "V" }),
m("isc", "Isc", "num", "", "Módulo", { un: "A" }), m("imp", "Imp", "num", "", "Módulo", { un: "A" }),
m("bvoc", "Coeficiente de Voc", "num", "-0,27", "Módulo", { un: "%/°C" }), m("bpmax", "Coeficiente de Pmax", "num", "-0,35", "Módulo", { un: "%/°C" }),
m("ifus", "Fusível de série máximo", "num", "", "Módulo", { un: "A" }), m("vsis", "Tensão máxima do sistema", "num", "1000", "Módulo", { un: "V" }),
m("mcomp", "Comprimento do módulo", "num", "", "Módulo", { un: "mm" }), m("mlarg", "Largura do módulo", "num", "", "Módulo", { un: "mm" }), m("mpeso", "Peso do módulo", "num", "", "Módulo", { un: "kg" }),
m("confModulo", "Dados do módulo conferidos na folha do fabricante", "check", false, "Módulo"),
m("pac", "Potência CA do inversor", "num", "", "Inversor", { un: "kW" }), m("pdcmax", "Potência CC máxima", "num", "", "Inversor", { un: "kWp" }),
m("vdcmax", "Tensão CC máxima", "num", "", "Inversor", { un: "V" }), m("vmin", "Início da faixa do MPPT", "num", "", "Inversor", { un: "V" }), m("vmax", "Fim da faixa do MPPT", "num", "", "Inversor", { un: "V" }),
m("imppt", "Corrente máxima de operação por MPPT", "num", "", "Inversor", { un: "A" }), m("iscmax", "Corrente de curto máxima por MPPT", "num", "", "Inversor", { un: "A" }),
m("nmppt", "Número de MPPTs", "num", "", "Inversor"), m("iacmax", "Corrente CA máxima (vazio = pela potência)", "num", "", "Inversor", { un: "A" }),
m("confInversor", "Dados do inversor conferidos na folha do fabricante", "check", false, "Inversor"),
m("ns", "Módulos em série (vazio = calcular)", "num", "", "Arranjo e cabos"), m("nstr", "Número de strings (vazio = calcular)", "num", "", "Arranjo e cabos"),
m("ldc", "Cabo CC da string ao inversor (ida)", "num", "20", "Arranjo e cabos", { un: "m" }),
m("secdc", "Seção do cabo solar", "sel", "6", "Arranjo e cabos", { opcoes: [["4", "4 mm²"], ["6", "6 mm²"], ["10", "10 mm²"], ["16", "16 mm²"]] }),
m("izdc", "Capacidade do cabo CC (catálogo, opcional)", "num", "", "Arranjo e cabos", { un: "A" }),
m("agrupcc", "Strings no mesmo eletroduto (vazio = todas)", "num", "", "Arranjo e cabos"),
m("ca", "Ligação do inversor", "sel", "FF", "Lado CA", { opcoes: [["FF", "Bifásico 220 V (rede 127/220)"], ["FN", "Monofásico 220 V (rede 220/380)"], ["T220", "Trifásico 220 V"], ["T380", "Trifásico 380 V"]] }),
m("lac", "Cabo CA até o quadro", "num", "20", "Lado CA", { un: "m" }),
m("origem", "Alimentação da edificação", "sel", "publica", "Lado CA", { opcoes: [["publica", "Rede pública em baixa tensão"], ["propria", "Transformador próprio"]] }),
m("ref", "Método de instalação", "sel", "B1", "Lado CA", { opcoes: [["B1", "B1 — condutores em eletroduto"], ["B2", "B2 — cabo multipolar em eletroduto"], ["C", "C — cabo sobre parede"], ["D", "D — enterrado em eletroduto"]] }),
m("tempca", "Temperatura ambiente", "num", "30", "Lado CA", { un: "°C" }), m("quedaca", "Queda máxima no trecho CA", "num", "1,5", "Lado CA", { un: "%" }),
m("iccOrig", "Icc no quadro (opcional)", "num", "", "Lado CA", { un: "kA" }), m("icn", "Capacidade de interrupção do disjuntor", "num", "", "Lado CA", { un: "kA" })];
function t(z) { return [{ titulo: "Planta do telhado", svg: e().planta(z) }, { titulo: "Unifilar", svg: e().unifilar(z) }, { titulo: "Geração mensal", svg: e().geracao(z) }]; }
function u(z) {
var A = z.quant, B = [["Módulo fotovoltaico " + i(z.e.pm) + " Wp", A.modulos + " un"], ["Inversor " + i(z.pac) + " kW, " + Math.round(z.e.nmppt) + " MPPT", "1 un"],
["Cabo solar " + A.secdc + " mm² (positivo + negativo)", Math.round(A.caboCC) + " m"]];
if (A.fusiveis) B.push(["Fusível gPV " + A.fusivel + " A com base", A.fusiveis + " un"]);
B.push(["DPS CC", A.dpsCC + " un"], ["Interruptor-seccionador CC (" + b(A.mppts, "circuito independente", "circuitos independentes") + ")", A.seccionadoras + " un"], ["Cabo CA " + A.cabosCA, Math.round(A.caboCA) + " m"], ["Disjuntor CA " + A.disjuntorCA + " A", "1 un"], ["DPS CA", "1 conjunto"]);
if (A.trilho > 0) B.push(["Perfil de fixação (estimativa, sem emendas)", Math.ceil(A.trilho) + " m"]);
return B;
}
var v = {
id: "ele-fv", chave: "raerp:eletrica:", titulo: "Fotovoltaico conectado à rede", dados: r, cargas: s, rotulos: { cargas: "Equipamentos" },
acoesDados: [{ rotulo: "Usar a área do modelo", fn: p }], acoesCargas: [{ rotulo: "Preencher com valores de exemplo", fn: q }],
entrada: n, calcular: function (z) { return k(d().calcular(z), z); },
resumo: function (z) {
return l([["Potência", j(z.pdc) + " kWp"], ["Arranjo", z.nstr + " × " + z.ns + " módulos"], ["Geração média", Math.round(z.anual / 12) + " kWh/mês"], ["Voc no frio", i(z.vocSerieFrio) + " V"], ["Enquadramento", z.classe]]) +
'<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + u(z).map(function (A) { return "<tr><td>" + h(A[0]) + "</td><td>" + h(A[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
},
opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Cada cor é uma string. A edificação é esquemática, do tamanho da área informada.</p>'; },
cena: function (z) { return e().cena(z); }, figuras: t,
docsTexto: "Memorial com verificações, planta, unifilar, geração mensal, enquadramento e lista de materiais.",
memorial: function (z) { return { titulo: "Sistema fotovoltaico de " + j(z.pdc) + " kWp conectado à rede", secoes: [], figuras: t(z), tituloQuantidades: "Materiais", quantitativos: u(z), fontes: o }; }
};
function w(z) { if (!g()) { f(c); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(z) : null; }
function x(z) {
var A = a.BimRibbon; if (!A || !z || !a.EleFv) return false;
A.acrescentar("instalacoes", "Instalações", "SPDA e energia", [
{ id: "ele-fv", rotulo: "Foto-\nvoltaico", icone: "sol", grande: true, dica: "Sistema solar conectado à rede: potência pelo consumo, strings dentro do inversor, fusíveis, DPS, cabos, geração por mês, telhado, unifilar, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
z["ele-fv"] = function () { w(v); return true; };
return true;
}
var y = { registrar: x, abrir: w, FV: v, doModelo: p, exemplo: q, liberada: g };
a.EleFvUI = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
