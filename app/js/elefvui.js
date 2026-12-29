/* =====================================================================
 * elefvui.js — TELA do fotovoltaico na janela única NATIV (28/12/2026). Só tela: a conta é do js/elefv.js, os desenhos do
 * js/elefvdesenho.js. Fita: Elétrica › SPDA e energia (ele-fv).
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function E() { return global.EleFv; }
  function D() { return global.EleFvDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  function copia(v) { var o = {}; Object.keys(v || {}).forEach(function (k) { o[k] = v[k]; }); return o; }
  var FONTES = ["ABNT NBR 16690 (arranjos fotovoltaicos) — regras conferidas em fontes secundárias; conferir no texto oficial", "ABNT NBR 16274 (comissionamento) e ABNT NBR 5410 (lado CA)",
    "Lei 14.300/2022 e REN ANEEL 1.000/2021 (geração distribuída)", "IEC 60228 (resistência dos cabos) e EN 50618 (cabo solar)", "Irradiação: CRESESB SunData ou medição informada pelo usuário"];

  function doModelo() {
    var B = global.BIM, p = null;
    try { p = B && B.pavimentos2d ? B.pavimentos2d() : null; } catch (e) { p = null; }
    var cx = p && (p.caixaEdif || p.caixa);
    if (!cx) return { erro: "Abra um projeto com modelo no 3D para pegar as medidas do telhado." };
    var a = cx.max[0] - cx.min[0], b = cx.max[2] - cx.min[2];
    return { valores: { rl: f2(a), rw: f2(b) }, msg: "Área do modelo: " + f2(a) + " × " + f2(b) + " m (caixa envolvente; num telhado de duas águas use a água voltada para o sol)." };
  }
  /* valores de um módulo e de um inversor de porte comum, só para começar: a conferência continua desmarcada */
  function exemplo() {
    return { valores: { pm: "550", voc: "49,8", vmp: "41,9", isc: "14,0", imp: "13,1", bvoc: "-0,27", bpmax: "-0,35", mcomp: "2278", mlarg: "1134", mpeso: "27,5", ifus: "25", vsis: "1500",
      pac: "5", pdcmax: "7,5", vdcmax: "600", vmin: "90", vmax: "560", imppt: "16", iscmax: "20", nmppt: "2", iacmax: "22,7", confModulo: false, confInversor: false },
      msg: "Valores de exemplo (não são de um fabricante): troque pelos da folha do módulo e do inversor e marque a conferência." };
  }

  var DADOS = [
    c("consumo", "Consumo médio mensal", "num", "", "Consumo", { un: "kWh" }),
    c("compensar", "Compensar", "num", "100", "Consumo", { un: "%" }),
    c("disp", "Custo de disponibilidade a descontar", "sel", "30", "Consumo", { opcoes: [["30", "Monofásico (30 kWh)"], ["50", "Bifásico (50 kWh)"], ["100", "Trifásico (100 kWh)"], ["0", "Não descontar"]] }),
    c("nmod", "ou número de módulos (vazio = pelo consumo)", "num", "", "Consumo"),
    c("hsp", "Irradiação média no plano dos módulos (HSP)", "num", "", "Local", { un: "kWh/m²·dia", ajuda: "CRESESB SunData: cresesb.cepel.br/sundata" }),
    c("hsp12", "ou os 12 valores mensais (jan a dez)", "txt", "", "Local", { ph: "5,4; 5,5; 4,9; ..." }),
    c("pr", "Desempenho do sistema (PR)", "num", "0,75", "Local", { ajuda: "perdas de temperatura, sujeira, cabos e inversor" }),
    c("tmin", "Temperatura mínima da célula", "num", "10", "Local", { un: "°C", ajuda: "a mínima do ambiente no local" }),
    c("tmax", "Temperatura máxima da célula", "num", "70", "Local", { un: "°C" }),
    c("telhado", "Fixação", "sel", "coplanar", "Telhado", { opcoes: [["coplanar", "No telhado inclinado (coplanar)"], ["laje", "Na laje, com estrutura inclinada"]] }),
    c("rl", "Comprimento disponível", "num", "", "Telhado", { un: "m" }), c("rw", "Largura disponível", "num", "", "Telhado", { un: "m" }),
    c("margem", "Margem das bordas", "num", "0,5", "Telhado", { un: "m" }),
    c("posicao", "Posição dos módulos", "sel", "retrato", "Telhado", { opcoes: [["retrato", "Retrato (em pé)"], ["paisagem", "Paisagem (deitado)"]] }),
    c("beta", "Inclinação da estrutura na laje", "num", "10", "Telhado", { un: "graus", se: function (v) { return v.telhado === "laje"; } }),
    c("lat", "Latitude do local", "num", "", "Telhado", { un: "graus", se: function (v) { return v.telhado === "laje"; }, ajuda: "ex.: -19,7" }),
    c("spda", "A edificação tem SPDA", "check", false, "Telhado")];
  var EQUIP = [
    c("pm", "Potência do módulo", "num", "", "Módulo", { un: "Wp" }), c("voc", "Voc", "num", "", "Módulo", { un: "V" }), c("vmp", "Vmp", "num", "", "Módulo", { un: "V" }),
    c("isc", "Isc", "num", "", "Módulo", { un: "A" }), c("imp", "Imp", "num", "", "Módulo", { un: "A" }),
    c("bvoc", "Coeficiente de Voc", "num", "-0,27", "Módulo", { un: "%/°C" }), c("bpmax", "Coeficiente de Pmax", "num", "-0,35", "Módulo", { un: "%/°C" }),
    c("ifus", "Fusível de série máximo", "num", "", "Módulo", { un: "A" }), c("vsis", "Tensão máxima do sistema", "num", "1000", "Módulo", { un: "V" }),
    c("mcomp", "Comprimento do módulo", "num", "", "Módulo", { un: "mm" }), c("mlarg", "Largura do módulo", "num", "", "Módulo", { un: "mm" }), c("mpeso", "Peso do módulo", "num", "", "Módulo", { un: "kg" }),
    c("confModulo", "Dados do módulo conferidos na folha do fabricante", "check", false, "Módulo"),
    c("pac", "Potência CA do inversor", "num", "", "Inversor", { un: "kW" }), c("pdcmax", "Potência CC máxima", "num", "", "Inversor", { un: "kWp" }),
    c("vdcmax", "Tensão CC máxima", "num", "", "Inversor", { un: "V" }), c("vmin", "Início da faixa do MPPT", "num", "", "Inversor", { un: "V" }), c("vmax", "Fim da faixa do MPPT", "num", "", "Inversor", { un: "V" }),
    c("imppt", "Corrente máxima de operação por MPPT", "num", "", "Inversor", { un: "A" }), c("iscmax", "Corrente de curto máxima por MPPT", "num", "", "Inversor", { un: "A" }),
    c("nmppt", "Número de MPPTs", "num", "", "Inversor"), c("iacmax", "Corrente CA máxima (vazio = pela potência)", "num", "", "Inversor", { un: "A" }),
    c("confInversor", "Dados do inversor conferidos na folha do fabricante", "check", false, "Inversor"),
    c("ns", "Módulos em série (vazio = calcular)", "num", "", "Arranjo e cabos"), c("nstr", "Número de strings (vazio = calcular)", "num", "", "Arranjo e cabos"),
    c("ldc", "Cabo CC da string ao inversor (ida)", "num", "20", "Arranjo e cabos", { un: "m" }),
    c("secdc", "Seção do cabo solar", "sel", "6", "Arranjo e cabos", { opcoes: [["4", "4 mm²"], ["6", "6 mm²"], ["10", "10 mm²"], ["16", "16 mm²"]] }),
    c("izdc", "Capacidade do cabo CC (catálogo, opcional)", "num", "", "Arranjo e cabos", { un: "A" }),
    c("agrupcc", "Strings no mesmo eletroduto (vazio = todas)", "num", "", "Arranjo e cabos"),
    c("ca", "Ligação do inversor", "sel", "FF", "Lado CA", { opcoes: [["FF", "Bifásico 220 V (rede 127/220)"], ["FN", "Monofásico 220 V (rede 220/380)"], ["T220", "Trifásico 220 V"], ["T380", "Trifásico 380 V"]] }),
    c("lac", "Cabo CA até o quadro", "num", "20", "Lado CA", { un: "m" }),
    c("origem", "Alimentação da edificação", "sel", "publica", "Lado CA", { opcoes: [["publica", "Rede pública em baixa tensão"], ["propria", "Transformador próprio"]] }),
    c("ref", "Método de instalação", "sel", "B1", "Lado CA", { opcoes: [["B1", "B1 — condutores em eletroduto"], ["B2", "B2 — cabo multipolar em eletroduto"], ["C", "C — cabo sobre parede"], ["D", "D — enterrado em eletroduto"]] }),
    c("tempca", "Temperatura ambiente", "num", "30", "Lado CA", { un: "°C" }), c("quedaca", "Queda máxima no trecho CA", "num", "1,5", "Lado CA", { un: "%" }),
    c("iccOrig", "Icc no quadro (opcional)", "num", "", "Lado CA", { un: "kA" }), c("icn", "Capacidade de interrupção do disjuntor", "num", "", "Lado CA", { un: "kA" })];

  function figuras(r) { return [{ titulo: "Planta do telhado", svg: D().planta(r) }, { titulo: "Unifilar", svg: D().unifilar(r) }, { titulo: "Geração mensal", svg: D().geracao(r) }]; }
  function quantidades(r) {
    var q = r.quant, L = [["Módulo fotovoltaico " + f1(r.e.pm) + " Wp", q.modulos + " un"], ["Inversor " + f1(r.pac) + " kW, " + Math.round(r.e.nmppt) + " MPPT", "1 un"],
      ["Cabo solar " + q.secdc + " mm² (positivo + negativo)", Math.round(q.caboCC) + " m"]];
    if (q.fusiveis) L.push(["Fusível gPV " + q.fusivel + " A com base", q.fusiveis + " un"]);
    L.push(["DPS CC", q.dpsCC + " un"], ["Interruptor-seccionador CC (" + qtos(q.mppts, "circuito independente", "circuitos independentes") + ")", q.seccionadoras + " un"], ["Cabo CA " + q.cabosCA, Math.round(q.caboCA) + " m"], ["Disjuntor CA " + q.disjuntorCA + " A", "1 un"], ["DPS CA", "1 conjunto"]);
    if (q.trilho > 0) L.push(["Perfil de fixação (estimativa, sem emendas)", Math.ceil(q.trilho) + " m"]);
    return L;
  }
  var FV = {
    id: "ele-fv", chave: "raerp:eletrica:", titulo: "Fotovoltaico conectado à rede", dados: DADOS, cargas: EQUIP, rotulos: { cargas: "Equipamentos" },
    acoesDados: [{ rotulo: "Usar a área do modelo", fn: doModelo }], acoesCargas: [{ rotulo: "Preencher com valores de exemplo", fn: exemplo }],
    entrada: copia, calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) {
      return destaques([["Potência", f2(r.pdc) + " kWp"], ["Arranjo", r.nstr + " × " + r.ns + " módulos"], ["Geração média", Math.round(r.anual / 12) + " kWh/mês"], ["Voc no frio", f1(r.vocSerieFrio) + " V"], ["Enquadramento", r.classe]]) +
        '<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + quantidades(r).map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Cada cor é uma string. A edificação é esquemática, do tamanho da área informada.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: figuras,
    docsTexto: "Memorial com verificações, planta, unifilar, geração mensal, enquadramento e lista de materiais.",
    memorial: function (r) { return { titulo: "Sistema fotovoltaico de " + f2(r.pdc) + " kWp conectado à rede", secoes: [], figuras: figuras(r), tituloQuantidades: "Materiais", quantitativos: quantidades(r), fontes: FONTES }; }
  };

  function abrir(f) { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleFv) return false;
    R.acrescentar("instalacoes", "Instalações", "SPDA e energia", [
      { id: "ele-fv", rotulo: "Foto-\nvoltaico", icone: "sol", grande: true, dica: "Sistema solar conectado à rede: potência pelo consumo, strings dentro do inversor, fusíveis, DPS, cabos, geração por mês, telhado, unifilar, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["ele-fv"] = function () { abrir(FV); return true; };
    return true;
  }

  var EleFvUI = { registrar: registrar, abrir: abrir, FV: FV, doModelo: doModelo, exemplo: exemplo, liberada: liberada };
  global.EleFvUI = EleFvUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFvUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
