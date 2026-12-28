/* =====================================================================
 * ventdados.js — TABELAS da ventilação e exaustão NATIV, cada uma com a FONTE (27/12/2026). Só dados.
 *
 * ⚠ Nenhum número de norma fora deste arquivo: os motores (js/vent*.js) só fazem a conta. Valor sem fonte não entra;
 *   o motor pede o dado ao usuário.
 * ⚠ As normas abaixo foram lidas em reprodução pública, não no exemplar oficial: conferir antes de assinar.
 * ===================================================================== */
(function (global) {
  "use strict";

  var F = {
    ashrae621: "ASHRAE 62.1-2022, Tabela 6-1 (ar externo por pessoa e por área) e Tabela 6-4 (eficiência da distribuição)",
    ashrae621ex: "ASHRAE 62.1-2022, Tabela 6-2 (exaustão mínima), conferida também na Tabela 403.7 do California Mechanical Code",
    ashrae622: "ASHRAE 62.2 (2016 e posteriores), vazão total da unidade residencial: Qtot = 0,15·A + 3,5·(Nquartos + 1), L/s",
    re9: "Critério histórico da Resolução-RE nº 9/2003 da Anvisa (revogada pela RDC 886/2024): 27 m³/h por pessoa",
    nbr17037: "ABNT NBR 17037:2023, CO2 interno até 700 ppm acima do externo (lida em resumo de terceiros)",
    co2: "Geração de CO2 por adulto a 1,2 met: 0,0048 L/s (homem de 21 a 30 anos, Persily e de Jonge, 2017), proporcional ao met; exercício em academia a 5 met (mesma fonte)",
    nbr14518: "ABNT NBR 14518:2000, vazão de exaustão pela geometria da coifa (método I), lida em reprodução pública",
    nbr14518f: "ABNT NBR 14518:2000, coifa para forno: 30 cm de borda livre na frente e até 15 cm de altura (lida em trabalho acadêmico)",
    imc507: "International Mechanical Code, seção 507: a ilha dupla é por lado",
    nbr14518p: "Projeto de revisão da ABNT NBR 14518 (2019): vazão por metro de coifa, velocidade no duto e beirais. Texto de projeto, sem valor normativo: conferir na NBR 14518:2020"
  };

  /* COZINHA PROFISSIONAL — método I: q em m³/s; L = comprimento da coifa, b = largura, h = altura da borda da coifa até a
     superfície de cocção (na lava-louça, h e L são a altura e a largura da boca) */
  var COIFA1 = {
    ilha: { nome: "Ilha (aberta nos 4 lados)", txt: "maior entre 0,64·L·b e 0,25·2(L+b)·h", q: function (L, b, h) { return Math.max(0.64 * L * b, 0.25 * 2 * (L + b) * h); } },
    parede: { nome: "Encostada na parede (fundo fechado)", txt: "maior entre 0,40·L·b e 0,25·(2b+L)·h", q: function (L, b, h) { return Math.max(0.40 * L * b, 0.25 * (2 * b + L) * h); } },
    canto: { nome: "De canto (fundo e um lado fechados)", txt: "maior entre 0,40·L·b e 0,25·(b+L)·h", q: function (L, b, h) { return Math.max(0.40 * L * b, 0.25 * (b + L) * h); } },
    tres: { nome: "Três lados fechados", txt: "maior entre 0,40·L·b e 0,25·L·h", q: function (L, b, h) { return Math.max(0.40 * L * b, 0.25 * L * h); } },
    prateleira: { nome: "De captação frontal (junto à prateleira)", txt: "0,34·0,90·L", usa: { L: 1 }, q: function (L) { return 0.34 * 0.90 * L; } },
    forno: { nome: "Sobre forno", txt: "0,50·L·b", usa: { L: 1, b: 1 }, q: function (L, b) { return 0.50 * L * b; } },
    lavaloucas: { nome: "Sobre a boca de lava-louça", txt: "1,27·h·L por boca", usa: { L: 1, h: 1, bocas: 1 }, q: function (L, b, h, bocas) { return 1.27 * h * L * bocas; } },
    carvao: { nome: "Churrasqueira a carvão ou lenha", txt: "0,51·h·L", usa: { L: 1, h: 1 }, q: function (L, b, h) { return 0.51 * h * L; } },
    grelha: { nome: "Grelha a gás, elétrica ou infravermelho", txt: "0,40·L·b", usa: { L: 1, b: 1 }, q: function (L, b) { return 0.40 * L * b; } }
  };
  /* método II: m³/h por metro de coifa, por severidade da cocção; null = combinação não admitida na tabela.
     ⚠ a ilha dupla é POR LADO: os números são os do International Mechanical Code 507 (250/300/400/550 cfm por pé, "double island
     canopy, per side") convertidos. Sem o × 2 a ilha dupla pediria menos ar que a simples, metade do necessário */
  var COIFA2 = {
    parede: { nome: "De parede", leve: 1116, moderado: 1674, severo: 2232, solido: 3068 },
    ilha: { nome: "Ilha simples", leve: 2232, moderado: 2790, severo: 3348, solido: 3902 },
    ilha_dupla: { nome: "Ilha dupla (vazão por lado, vezes 2)", lados: 2, leve: 1393, moderado: 1674, severo: 2232, solido: 3068 },
    forno: { nome: "Sobre forno", leve: 1393, moderado: 1393, severo: null, solido: null },
    prateleira: { nome: "De captação frontal (junto à prateleira)", leve: 1674, moderado: 1674, severo: 2232, solido: null }
  };
  var SEVERIDADE = { leve: "Leve (fornos, banho-maria, vapor)", moderado: "Moderado (fogões, chapas, fritadeiras)", severo: "Severo (char broiler a gás ou elétrico, wok)", solido: "Combustível sólido (carvão, lenha)" };
  var COZINHA = { beiralMin: 0.15, hMax: 1.2, fornoBeiral: 0.30, fornoHMax: 0.15, vMin: 2.54, vMax: 12.5, vSugerida: 8, repMin: 0.8, repMax: 0.9, depressaoPa: 5 };

  /* Tabela 6-1: rp L/s por pessoa, ra L/s por m², dens pessoas por 100 m² (0 = a tabela não dá: informar) */
  var USOS = {
    escritorio: { nome: "Escritório", rp: 2.5, ra: 0.3, dens: 5 },
    reuniao: { nome: "Sala de reunião", rp: 2.5, ra: 0.3, dens: 50 },
    aula: { nome: "Sala de aula (9 anos ou mais)", rp: 5.0, ra: 0.6, dens: 35 },
    loja: { nome: "Loja", rp: 3.8, ra: 0.6, dens: 15 },
    restaurante: { nome: "Salão de restaurante", rp: 3.8, ra: 0.9, dens: 70 },
    saguao: { nome: "Saguão de hotel", rp: 3.8, ra: 0.3, dens: 30 },
    /* ⚠ são três linhas da tabela, não uma: a de 0,9 L/s·m² e 7 pessoas é a QUADRA; aula de ginástica tem 40 pessoas por 100 m² */
    musculacao: { nome: "Academia: musculação", rp: 10.0, ra: 0.3, dens: 10, met: 5 },
    ginastica: { nome: "Academia: aula de ginástica", rp: 10.0, ra: 0.3, dens: 40, met: 5 },
    quadra: { nome: "Quadra ou ginásio (área de jogo)", rp: 10.0, ra: 0.9, dens: 7, met: 5 },
    deposito: { nome: "Depósito", rp: 5.0, ra: 0.3, dens: 0 }
  };
  /* Tabela 6-4 (só as linhas usadas) */
  var EZ = {
    frio_teto: { nome: "Ar frio pelo teto (ou ar quente com retorno pelo piso)", v: 1.0 },
    quente_teto: { nome: "Ar 8 °C ou mais quente que o ambiente, insuflado e retornado pelo teto", v: 0.8 }
  };

  /* exaustão: L/s por unidade (cont = funcionamento contínuo, inter = intermittente/uso pesado) ou L/s por m² */
  var EXAUSTAO = {
    banheiro: { nome: "Banheiro privativo (um usuário por vez)", por: "un", unidade: "banheiro", cont: 12.5, inter: 25, rotInter: "intermitente" },
    sanitario: { nome: "Sanitário de uso público", por: "un", unidade: "bacia ou mictório", cont: 25, inter: 35, rotInter: "uso pesado" },
    chuveiro: { nome: "Chuveiros (vestiário)", por: "un", unidade: "chuveiro", cont: 10, inter: 25, rotInter: "intermitente" },
    cozinha_res: { nome: "Cozinha residencial", por: "un", unidade: "cozinha", cont: 25, inter: 50, rotInter: "intermitente" },
    garagem: { nome: "Garagem fechada", por: "area", cont: 3.7, inter: 3.7 },
    dml: { nome: "DML, depósito de lixo ou reciclagem", por: "area", cont: 5.0, inter: 5.0 },
    lavanderia_suja: { nome: "Depósito de roupa suja", por: "area", cont: 5.0, inter: 5.0 }
  };

  /* g a 1,2 met; a geração é proporcional ao met (Persily e de Jonge, eq. 13): quem se exercita solta umas 4 vezes mais */
  var CO2 = { g: 0.0048, met: 1.2, deltaMax: 700 };
  var RE9_M3H = 27;
  var RES = { porArea: 0.15, porPessoa: 3.5 };

  /* REDE DE DUTOS — os mesmos valores de dados-fonte/hidro/normas/climatizacao.json (cl.duto.*), copiados aqui porque as
     tabelas de lá só carregam com o grupo do hidrossanitário; tools/test-vent-dutos.js reprova se divergirem.
     Todos de fonte secundária (monografia UFMG, 2011): conferir na NBR 16401-1 em vigor. */
  var DUTO = {
    perdaUnit: 1.0,                                   /* Pa/m, método da igual perda */
    rugosidade: { galvanizado: 0.09, abaco: 0.15 },   /* mm */
    vmax: { residencial: { principal: 6.1, ramal: 5.08 }, publico: { principal: 8.13, ramal: 6.6 }, industrial: { principal: 11.2, ramal: 9.14 } },
    usos: { residencial: "Residência", publico: "Escritório, loja, escola, público", industrial: "Indústria" },
    /* coeficientes de perda localizada (Engineering ToolBox, fonte secundária) */
    K: { curva90: { viva: 1.3, aletas: 0.7, raio: 0.25 }, curva45: { viva: 0.5, raio: 0.2 }, derivacao: 0.3 },
    curvas: { raio: "Raio longo (r/D maior que 1)", aletas: "Joelho com veias", viva: "Joelho vivo" },
    motoresCv: [0.16, 0.25, 0.33, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7.5, 10, 12.5, 15, 20, 25, 30],
    margemMotor: 1.2
  };
  F.duto = "Perda unitária, rugosidade e velocidades: SILVEIRA (UFMG, 2011), citando a NBR 16401-1:2008 e a Trane (fonte secundária; conferir na NBR 16401-1 em vigor)";
  F.dutoK = "Coeficientes de perda localizada: Engineering ToolBox (fonte secundária)";
  F.atrito = "Atrito pela equação de Colebrook e diâmetro equivalente de Huebscher (ASHRAE Handbook — Fundamentals, cap. 21)";

  /* PISO RADIANTE (água) — curva característica e limites de temperatura da superfície da EN 1264. O fluxo limite NÃO é
     escrito à mão: sai da curva com o limite de temperatura (29 °C dá 100 W/m² e 35 °C dá 175 W/m² com o ambiente a 20 °C) */
  var PISO = {
    curvaC: 8.92, curvaN: 1.1,
    zonas: { ocupada: { nome: "Área de permanência", dT: 9, ti: 20 }, periferica: { nome: "Faixa periférica (junto a vidros)", dT: 15, ti: 20 }, banheiro: { nome: "Banheiro", dT: 9, ti: 24 } },
    sigmaMax: 5,
    agua: { rho: 992.2, mu: 6.53e-4, cp: 4179 },   /* 40 °C */
    eps: 0.007   /* mm, tubo plástico liso */
  };
  F.en1264 = "EN 1264-3:2021 (limites: 29 °C na área de permanência, 35 °C na periférica, 9 K no banheiro; queda da água até 5 K) e EN 1264-2/-5 (curva q = 8,92·(θpiso − θambiente)^1,1)";
  F.agua = "Propriedades da água a 40 °C (tabelas físicas); atrito por Darcy-Weisbach e Colebrook";

  var VentDados = { FONTES: F, USOS: USOS, EZ: EZ, EXAUSTAO: EXAUSTAO, CO2: CO2, RE9_M3H: RE9_M3H, RES: RES,
    COIFA1: COIFA1, COIFA2: COIFA2, SEVERIDADE: SEVERIDADE, COZINHA: COZINHA, DUTO: DUTO, PISO: PISO };
  global.VentDados = VentDados;
  if (typeof module !== "undefined" && module.exports) module.exports = VentDados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
