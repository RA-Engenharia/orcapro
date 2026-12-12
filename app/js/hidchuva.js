/* =====================================================================
 * hidchuva.js — APROVEITAMENTO DE ÁGUA DE CHUVA (NBR 15527:2019) e
 * encaminhamento do REÚSO DE ÁGUAS CINZAS (NBR 16783:2019, sem exemplar).
 * Motor PURO, ES5, Node-testável. Versão 9 do Hidro (item P12 do
 * relatório do especialista de 11/12/2026).
 *
 * O QUE A 15527:2019 TRAZ (conferido no TEXTO em 11/12/2026) — e o que NÃO:
 *   · TRAZ: V_disp = P·A·C·η (4.1.6), η = 0,85 na falta de dados; descarte
 *     do escoamento inicial dimensionado pelo projetista, 2 mm na falta de
 *     dados (4.3.5); usos não potáveis (4.1.7); qualidade (Tabela 1);
 *     manutenção (Tabela 2); reservatório, separação atmosférica, cor roxa,
 *     "ÁGUA NÃO POTÁVEL", conexão cruzada (4.4 e 4.5).
 *   · NÃO TRAZ: método de dimensionamento do reservatório (Rippl, Azevedo
 *     Neto, alemão, inglês, australiano eram da edição 2007) nem tabela de
 *     coeficiente de escoamento. 4.4.2 e 4.4.10 só pedem que o volume
 *     considere área, regime pluviométrico e demanda, com critérios técnicos,
 *     econômicos e ambientais. Por isso o reservatório sai da SIMULAÇÃO DO
 *     BALANÇO DE MASSA (S(t) = S(t-1) + Q(t) − atendido(t), 0 ≤ S ≤ V), que é
 *     premissa de engenharia declarada — NUNCA "método da NBR 15527:2019".
 *
 * ⚠ Nenhum valor de norma aqui (CONTRATO §0): tudo vem do HidNormas
 *   (dados-fonte/hidro/normas/nbr15527.json). Entradas do projetista (com
 *   fonte): área, coeficiente C, série de chuva, demanda por ponto, meta de
 *   atendimento. Faltou → PENDENTE com a chave; pendência nunca vira "ok".
 * ⚠ NBR 16783: a RA não tem a norma. Só encaminhamento; todo valor normativo
 *   é pendência "conferir vigência e valores; exemplar não disponível".
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v !== null && v !== undefined && v !== "" && isFinite(n) ? n : d; }
  function f2(v) { return v == null ? "—" : String(Math.round(v * 100) / 100).replace(".", ","); }
  function f1(v) { return v == null ? "—" : String(Math.round(v * 10) / 10).replace(".", ","); }   // hid:ok 1 casa decimal (texto)
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function NR() { return dep("HidNormas", "./hidnormas.js"); }
  function TR() { return dep("HidTrat", "./hidtrat.js"); }
  var PCT = 100;

  /* hid:fisica-inicio — calendário e numérico (não é norma)
   * dias de cada mês de um ano comum (o ano bissexto não é distinguido: a série mensal é média);
   * 12 meses por ano; bisseção do volume (60 passos reduzem o intervalo em 2^60); tolerâncias numéricas. */
  var DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MESES = 12, ITERACOES = 60, TOL = 1e-9, TOL_PASSO = 1e-6;
  var MM_POR_CM = 10;   /* DN em mm → cm */
  /* hid:fisica-fim */
  var PASSO_PADRAO_L = 100;   // hid:ok arredondamento do volume adotado (critério do projetista, não é norma): declarado como premissa

  /* ------------------------------------------------ simulação do balanço de massa */
  /* Q[i] = chuva disponível no passo i (L); D[i] = demanda no passo (L); V = volume útil do reservatório (L).
     O reservatório começa VAZIO (lado seguro). A chuva do passo fica disponível para a demanda do próprio passo
     (no passo mensal isso é otimista — a série diária é a preferível; fica declarado na premissa). */
  function simular(Q, D, V) {
    var S = 0, at = 0, dem = 0, ext = 0, linhas = [], i;
    for (i = 0; i < Q.length; i++) {
      var disp = S + Q[i], atend = Math.min(D[i], disp), resto = disp - atend, ex = Math.max(0, resto - V);
      S = Math.min(V, resto);
      at += atend; dem += D[i]; ext += ex;
      linhas.push({ passo: i + 1, chuva_L: Q[i], demanda_L: D[i], atendido_L: atend, falta_L: D[i] - atend, extravasado_L: ex, saldo_L: S });
    }
    return { atendido_L: at, demanda_L: dem, extravasado_L: ext, atendimento: dem > 0 ? at / dem : null, linhas: linhas };
  }
  function soma(v) { return v.reduce(function (s, x) { return s + x; }, 0); }
  /* menor volume (contínuo) que atinge a meta; o atendimento só cresce com V (reservatório maior nunca atende menos) */
  function volumeMinimo(Q, D, meta) {
    var tot = soma(Q), maximo = simular(Q, D, tot).atendimento;
    if (maximo == null) return { ok: false, maximo: null };
    if (maximo + TOL < meta) return { ok: false, maximo: maximo };
    if (simular(Q, D, 0).atendimento >= meta - TOL) return { ok: true, V: 0 };
    var lo = 0, hi = tot, i;
    for (i = 0; i < ITERACOES; i++) { var mid = (lo + hi) / 2; if (simular(Q, D, mid).atendimento >= meta - TOL) hi = mid; else lo = mid; }
    return { ok: true, V: hi };
  }

  /* ------------------------------------------------ demanda não potável (entrada do projetista) */
  /* pontos: [{ tipo (id do item 4.1.7), descricao, quantidade, usosDia, volumeUso_L, fonte }]  → L/dia.
     rega, lavagem etc.: quantidade = 1, usosDia = 1 e volumeUso_L = L/dia. Nenhum valor padrão: a 15527 não traz demanda. */
  function demandaDiaria(cfg, R, ctx) {
    var out = { pontos: [], diaria_L: null, fonte: null };
    var d0 = num(cfg.demandaDiaria_L, null), P = arr(cfg.demanda && cfg.demanda.pontos);
    if (cfg.demanda && cfg.demanda.fonte) out.fonte = String(cfg.demanda.fonte);
    var usos = ctx.linhas("ch.usos_nao_potaveis", null, "chuva — usos") || [], ids = usos.map(function (u) { return u.id; });
    if (P.length) {
      var tot = 0, faltam = [];
      P.forEach(function (p, i) {
        var q = num(p.quantidade, null), u = num(p.usosDia, null), v = num(p.volumeUso_L, null), ref = "entrada.chuva.demanda.pontos[" + i + "]";
        if (q == null || u == null || v == null) { faltam.push(ref); return; }
        var L = q * u * v;
        if (ids.indexOf(p.tipo) < 0) R.pend(ref + ".tipo", "uso \"" + (p.tipo || "?") + "\" fora dos usos do item 4.1.7 da NBR 15527:2019 (a norma não contempla outros usos, 4.6.1): justificativa e parâmetros de qualidade do projetista (4.1.8)", "chuva — demanda", "informar o tipo do item 4.1.7 ou justificar o uso e a qualidade");
        out.pontos.push({ tipo: p.tipo, descricao: p.descricao || "", quantidade: q, usosDia: u, volumeUso_L: v, demanda_L_dia: L, fonte: p.fonte || null, torneira: p.torneira === true, passos: [q + " × " + u + " × " + f2(v) + " L = " + f2(L) + " L/dia"] });
        tot += L;
      });
      faltam.forEach(function (ref) { R.pend(ref, "ponto de demanda sem quantidade, usos por dia ou volume por uso", "chuva — demanda", "informar quantidade, usosDia e volumeUso_L"); });
      if (!faltam.length) out.diaria_L = tot;
    } else if (d0 != null) out.diaria_L = d0;
    return out;
  }

  /* ------------------------------------------------ rede não potável e reservatório (4.4 e 4.5) */
  function linhaRede(ctx, item, uso) { var c = ctx.consulta("ch.rede_nao_potavel", { item: item }, "valor", uso); return c.ok ? c : null; }
  function redeNaoPotavel(cfg, R, ctx, temSuprimento) {
    var rd = copia(cfg.rede) || {}, out = { requisitos: [], verificacoes: [] };
    ["cor_tubulacao", "inscricao", "identificacao_intervalo_m", "conexao_cruzada", "reservatorios_separados", "posicao_vertical", "identificacao_reservatorio", "requisitos_reservatorio", "retirada_abaixo_superficie_cm", "bypass_tratamento"].forEach(function (k) {
      var c = linhaRede(ctx, k, "chuva — rede não potável");
      if (!c) return;
      out.requisitos.push({ item: k, valor: c.valor, unidade: c.linha.unidade || "", itemNorma: c.linha.item_norma, descricao: c.linha.descricao });
      R.param("rede não potável — " + k, c.valor, c.linha.unidade || "", "ch.rede_nao_potavel", "2019");
    });
    /* separação atmosférica (4.4.8 e 4.4.9): obrigatória quando há suprimento de água potável no reservatório */
    var sMin = linhaRede(ctx, "separacao_atmosferica_min_cm", "chuva — separação atmosférica"), sFat = linhaRede(ctx, "separacao_atmosferica_fator_dn", "chuva — separação atmosférica");
    if (temSuprimento) {
      var sep = num(rd.separacaoAtmosferica_cm, null), dn = num(rd.dnAlimentacao_mm, null);
      if (sep == null || dn == null) {
        R.pend("entrada.chuva.rede.separacaoAtmosferica_cm", "reservatório com suprimento de água potável: informar a separação atmosférica (cm) e o DN da alimentação (mm) para verificar o item 4.4.9", "chuva — separação atmosférica", "informar separacaoAtmosferica_cm e dnAlimentacao_mm");
        R.verif("separação atmosférica", "distância da alimentação potável à geratriz superior do extravasor", null, null, "cm", null, ["falta a distância ou o DN da alimentação"], "ch.rede_nao_potavel", "2019");
      } else if (sMin && sFat) {
        var exig = Math.max(num(sMin.valor, 0), num(sFat.valor, 0) * dn / MM_POR_CM);
        R.verif("separação atmosférica", "distância da alimentação potável à geratriz superior do extravasor", sep, exig, "cm", sep >= exig,
          ["exigida = maior entre " + sMin.valor + " cm e " + sFat.valor + " × DN " + dn + " mm = " + f2(exig) + " cm (o texto diz \"ou\": adotado o maior, premissa conservadora)", "adotada = " + f2(sep) + " cm"], "ch.rede_nao_potavel", "2019", "min");
      }
    }
    var dist = num(rd.distanciaReservatorios_cm, null), dmin = linhaRede(ctx, "distancia_reservatorios_cm", "chuva — reservatórios lado a lado");
    if (rd.reservatoriosLadoALado === true) {
      if (dist == null) R.verif("reservatórios lado a lado", "distância entre as faces externas dos reservatórios potável e não potável", null, dmin ? num(dmin.valor, null) : null, "cm", null, ["falta a distância entre as faces externas"], "ch.rede_nao_potavel", "2019");
      else if (dmin) R.verif("reservatórios lado a lado", "distância entre as faces externas dos reservatórios potável e não potável", dist, num(dmin.valor, 0), "cm", dist >= num(dmin.valor, 0), ["adotada " + f2(dist) + " cm × mínima " + dmin.valor + " cm (4.5.10)"], "ch.rede_nao_potavel", "2019", "min");
    }
    if (rd.conexaoCruzada === true) R.verif("rede não potável", "ausência de conexão cruzada com a água potável", 1, 0, "", false, ["projeto declara conexão cruzada: proibida pelo item 4.5.8"], "ch.rede_nao_potavel", "2019");
    else if (rd.conexaoCruzada === false) R.verif("rede não potável", "ausência de conexão cruzada com a água potável", 0, 0, "", true, ["projeto declara rede independente do sistema potável (4.5.8)"], "ch.rede_nao_potavel", "2019");
    else R.pend("entrada.chuva.rede.conexaoCruzada", "declarar se há conexão cruzada entre a rede não potável e a potável (4.5.8: proibida)", "chuva — rede não potável", "informar conexaoCruzada: false");
    out.comprimento_m = num(rd.comprimento_m, null);
    out.dnTubulacao_mm = num(rd.dn_mm, null);
    out.material = rd.material || null;
    return out;
  }

  /* ------------------------------------------------ reúso de águas cinzas (NBR 16783:2019 — só encaminhamento) */
  function reuso(cfg, R, ctx, demandaChuvaDia) {
    var rc = cfg.reuso && cfg.reuso.aguasCinzas;
    if (!rc) return null;
    var out = { norma: "NBR 16783:2019 — exemplar não disponível à RA: nenhum valor normativo foi usado", fontes: [], geracao_L_dia: null, tratamento: null, usoFinal: arr(rc.usoFinal).slice(), redeNaoPotavel: null, pendencias: [] };
    var ger = 0, ok = true;
    arr(rc.fontes).forEach(function (f, i) {
      var q = num(f.quantidade, null), u = num(f.usosDia, null), v = num(f.volumeUso_L, null);
      if (q == null || u == null || v == null) { ok = false; R.pend("entrada.chuva.reuso.aguasCinzas.fontes[" + i + "]", "fonte de água cinza (" + (f.tipo || "?") + ") sem quantidade, usos por dia ou volume por uso", "reúso", "informar quantidade, usosDia e volumeUso_L"); return; }
      var L = q * u * v; ger += L;
      out.fontes.push({ tipo: f.tipo, quantidade: q, usosDia: u, volumeUso_L: v, geracao_L_dia: L, fonte: f.fonte || null });
    });
    if (!arr(rc.fontes).length) R.pend("entrada.chuva.reuso.aguasCinzas.fontes", "fontes de água cinza (lavatório, chuveiro, máquina de lavar) não informadas", "reúso", "informar as fontes com quantidade, usosDia e volumeUso_L");
    else if (ok) out.geracao_L_dia = ger;
    if (rc.tratamento && rc.tratamento.descricao) out.tratamento = { descricao: String(rc.tratamento.descricao), fonte: rc.tratamento.fonte || null, origem: "entrada do projetista (a norma não foi aplicada)" };
    else R.pend("entrada.chuva.reuso.aguasCinzas.tratamento", "sistema de tratamento das águas cinzas não informado (entrada do projetista)", "reúso", "informar a descrição e a fonte do tratamento");
    if (out.geracao_L_dia != null && demandaChuvaDia != null && demandaChuvaDia > 0) out.cobertura_pct = Math.min(1, out.geracao_L_dia / demandaChuvaDia) * PCT;
    out.redeNaoPotavel = "Rede de água cinza tratada SEPARADA da potável e da rede de água de chuva, sem conexão cruzada (princípio da NBR 5626, citado na 15527:2019, 4.5.8); identificação, cor e alimentação de emergência: valores da NBR 16783:2019, pendentes.";
    ["vigencia", "fontes_permitidas", "qualidade_agua", "tratamento", "reservatorio_e_rede"].forEach(function (k) {
      var c = ctx.consulta("reuso.nbr16783." + k, null, "valor", "reúso (NBR 16783:2019)");
      if (!c.ok) out.pendencias.push({ chave: c.chave, motivo: c.motivo });
    });
    R.aviso("aviso", "reúso de águas cinzas: a RA não tem a NBR 16783:2019 — qualidade, tratamento mínimo, volumes e identificação NÃO foram verificados (conferir vigência e valores; exemplar não disponível)", [], { texto: "obter o exemplar da NBR 16783:2019 e conferir" });
    return out;
  }

  /* V12: SINAPI MG 06/2026 (data/sinapi-MG-2026-06.json, nao desonerado). Codigo e descricao copiados da base; o teste confere um a um. Sem composicao equivalente => pendente. */
  var SINAPI_COMP = { uf: "MG", competencia: "2026-06", desonerado: false };
  /* reservatorio: caixa d'agua (polietileno e fibra de vidro ate 3000 L; fibra acima) - a MENOR capacidade que comporta o volume adotado e, na mesma capacidade, a de MENOR custo (V12D A5/A8). `custo` = R$ da base SINAPI MG 2026-06 (o teste confere). Cisterna enterrada/de concreto: sem composicao. */
  var SINAPI_RESERV = [
    { litros: 500, codigo: "102605", custo: 349.39, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102605
    { litros: 500, codigo: "102611", custo: 580.65, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102611
    { litros: 750, codigo: "102606", custo: 538.46, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 750 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102606
    { litros: 750, codigo: "102612", custo: 833.73, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 750 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102612
    { litros: 1000, codigo: "102607", custo: 576.38, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 1000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102607
    { litros: 1000, codigo: "102613", custo: 808.11, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 1000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102613
    { litros: 1500, codigo: "102608", custo: 1321.51, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 1500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102608
    { litros: 1500, codigo: "102614", custo: 1242.67, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 1500 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102614
    { litros: 2000, codigo: "102609", custo: 1501.5, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 2000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102609
    { litros: 2000, codigo: "102615", custo: 1559.54, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 2000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102615
    { litros: 3000, codigo: "102610", custo: 2580.94, descricao: "CAIXA D´ÁGUA EM POLIETILENO, 3000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102610
    { litros: 3000, codigo: "102616", custo: 2308.74, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 3000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102616
    { litros: 5000, codigo: "102617", custo: 4175, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 5000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102617
    { litros: 7000, codigo: "102618", custo: 5041.31, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 7000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102618
    { litros: 10000, codigo: "102619", custo: 6798.89, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 10000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102619
    { litros: 15000, codigo: "102620", custo: 9918.98, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 15000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" },   // hid:ok capacidade comercial da composicao SINAPI 102620
    { litros: 20000, codigo: "102621", custo: 15295.72, descricao: "CAIXA D´ÁGUA EM POLIÉSTER REFORÇADO COM FIBRA DE VIDRO, 20000 LITROS - FORNECIMENTO E INSTALAÇÃO. AF_06/2021" }   // hid:ok capacidade comercial da composicao SINAPI 102621
  ];
  /* bomba: composicao 'fornecimento e instalacao' cuja curva ENTREGA o ponto de projeto (V12D A1): o ponto (Q, HM) tem de estar dentro das faixas E sob a reta que liga (Q min, HM max) a (Q max, HM min) da descricao; entre as que entregam, a de MENOR custo (R$ da base SINAPI MG 2026-06) */
  var SINAPI_BOMBA = [
    { codigo: "102111", custo: 1389.18, hm: [6, 20], q: [1.2, 8.3], descricao: "BOMBA CENTRÍFUGA, MONOFÁSICA, 0,5 CV OU 0,49 HP, HM 6 A 20 M, Q 1,2 A 8,3 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102111
    { codigo: "102113", custo: 2186.98, hm: [14, 40], q: [0.6, 8.4], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,0 CV OU 0,99 HP, HM 14 A 40 M, Q 0,6 A 8,4 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102113
    { codigo: "102115", custo: 3711.92, hm: [10, 70], q: [1.8, 5.3], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,5 CV OU 1,48 HP, HM 10 A 70 M, Q 1,8 A 5,3 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102115
    { codigo: "102116", custo: 2332.34, hm: [10, 24], q: [6.1, 21.9], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 1,5 CV OU 1,48 HP, HM 10 A 24 M, Q 6,1 A 21,9 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102116
    { codigo: "102118", custo: 3163.52, hm: [34, 40], q: [8.6, 14.8], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 3 CV OU 2,96 HP, HM 34 A 40 M, Q 8,6 A 14,8 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" },   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102118
    { codigo: "102122", custo: 10595.62, hm: [85, 140], q: [4.2, 14.9], descricao: "BOMBA CENTRÍFUGA, TRIFÁSICA, 10 CV OU 9,86 HP, HM 85 A 140 M, Q 4,2 A 14,9 M3/H - FORNECIMENTO E INSTALAÇÃO. AF_11/2025_PS" }   // hid:ok faixa HM (m) e Q (m3/h) lida da descricao SINAPI 102122
  ];

  function noIntervalo(v, par) { return v != null && v >= par[0] && v <= par[1]; }
  /* a faixa "HM a A b M, Q c A d M3/H" da descricao e a CURVA da bomba (de (Q min, HM max) a (Q max, HM min)), nao um retangulo em que todo ponto e atendido:
     o ponto so vale dentro das faixas E abaixo (ou sobre) a reta entre os extremos. Sem rendimento inventado: so o que a descricao diz. */
  function atendeCurva(c, H, Q) {
    if (!noIntervalo(H, c.hm) || !noIntervalo(Q, c.q)) return false;
    var Hlim = c.hm[1] - (c.hm[1] - c.hm[0]) * (Q - c.q[0]) / (c.q[1] - c.q[0]);
    return H <= Hlim + 1e-9;   // hid:ok tolerancia numerica da comparacao com a reta
  }
  function menorCusto(lista) { var m = null; lista.forEach(function (c) { if (!m || c.custo < m.custo) m = c; }); return m; }
  /* caixa d'agua: a menor capacidade >= volume; na mesma capacidade, a de menor custo */
  function escolheReservatorio(vol) {
    var cap = null; SINAPI_RESERV.forEach(function (c) { if (c.litros >= vol && (cap == null || c.litros < cap)) cap = c.litros; });
    return cap == null ? null : menorCusto(SINAPI_RESERV.filter(function (c) { return c.litros === cap; }));
  }
  function escolheBomba(H, Q) { return menorCusto(SINAPI_BOMBA.filter(function (c) { return atendeCurva(c, H, Q); })); }
  /* ------------------------------------------------ itens para o orçamento (SINAPI só com código da base; o resto pendente, nunca inventado) */
  function itensOrcamento(r) {
    var it = [], SEM = "sem composição equivalente na SINAPI";
    function pend(item, qtd, un, obs, motivo) { it.push({ item: item, quantidade: qtd, unidade: un, codigoSinapi: null, status: "pendente", motivoPendente: motivo || SEM, obs: obs + " Código SINAPI pendente: " + (motivo || SEM) + " (nunca inventado)." }); }
    function vinc(item, qtd, un, obs, c) {
      it.push({ item: item, quantidade: qtd, unidade: un, codigoSinapi: c.codigo, descricaoSinapi: c.descricao, competenciaSinapi: SINAPI_COMP.competencia, ufSinapi: SINAPI_COMP.uf, desoneradoSinapi: SINAPI_COMP.desonerado,
        quantidadeSinapi: 1, unidadeSinapi: "UN", status: "vinculado", obs: obs + " SINAPI " + c.codigo + " (" + SINAPI_COMP.uf + " " + SINAPI_COMP.competencia + "): " + c.descricao });
    }
    var vol = r.reservatorio && r.reservatorio.volumeAdotado_L != null ? r.reservatorio.volumeAdotado_L : null, volObs = vol != null ? "volume adotado pela simulação." : "volume pendente.";
    var cr = vol != null ? escolheReservatorio(vol) : null;
    /* V12D A5: o item vinculado é 1 un da composição (o código é por unidade); o volume vai na observação, nunca como quantidade em L */
    if (cr) vinc("Reservatório de água de chuva (cisterna)", 1, "un", "volume adotado pela simulação: " + f2(vol) + " L → caixa d'água de " + cr.litros + " L (menor capacidade que comporta o volume; na mesma capacidade, a de menor custo); cisterna enterrada ou de concreto não tem composição equivalente.", cr);   // hid:ok texto
    else pend("Reservatório de água de chuva (cisterna)", vol, "L", volObs, vol != null ? SEM + " (volume acima da maior caixa d'água da SINAPI)" : "volume não dimensionado");
    pend("Dispositivo de descarte do escoamento inicial", r.descarte && r.descarte.porChuva_L != null ? r.descarte.porChuva_L : null, "L por chuva", "volume do descarte por chuva (mm × área de captação).");
    var b = r.bomba && r.bomba.escolha ? r.bomba : null, cb = null;
    if (b && b.AMT_m != null && b.vazao_m3h != null) cb = escolheBomba(b.AMT_m, b.vazao_m3h);
    if (b && cb) vinc("Bomba de recalque da água não potável", 1, "un", "escolha: " + (b.escolha.nome || b.escolha.id || "?") + "; AMT " + f2(b.AMT_m) + " m, Q " + f2(b.vazao_m3h) + " m³/h. A composição entrega o ponto pela curva da descrição (sob a reta de (Q mín, HM máx) a (Q máx, HM mín)); entre as que entregam, a de menor custo: conferir a potência com a bomba escolhida." + (/TRIF/.test(cb.descricao) ? " Bomba TRIFÁSICA: conferir a alimentação (residência com rede monofásica pede a monofásica ou transformação)." : ""), cb);
    else if (b) pend("Bomba de recalque da água não potável", 1, "un", "escolha: " + (b.escolha.nome || b.escolha.id || "?") + "; AMT " + f2(b.AMT_m) + " m, Q " + f2(b.vazao_m3h) + " m³/h.", "sem bomba SINAPI que entregue Q e HM (o ponto de projeto está fora da curva das composições)");
    else pend("Bomba de recalque da água não potável", null, "un", "bomba não dimensionada (falta o recalque).", "bomba não dimensionada");
    pend("Tubulação da rede de água não potável (cor roxa, identificada)", r.rede && r.rede.comprimento_m != null ? r.rede.comprimento_m : null, "m", "comprimento informado pelo projetista.");
    var pl = (r.demanda && r.demanda.pontos || []).filter(function (p) { return p.torneira; }).length;
    pend("Placa \"ÁGUA NÃO POTÁVEL\" nos pontos de consumo (torneiras)", pl ? pl : null, "un", pl ? "pontos marcados como torneira na demanda." : "nenhuma torneira marcada na demanda.");
    pend("Filtro de entrada do reservatório de água de chuva", null, "un", "não dimensionado pelo motor (o filtro é do fabricante; só existe filtro anaeróbio de esgoto na SINAPI).");
    pend("Freio d'água (calmaria de entrada) do reservatório", null, "un", "não dimensionado pelo motor (peça do fabricante).");
    return it;
  }

  /* ------------------------------------------------ cálculo */
  function calcular(cfg, ctxFora) {
    cfg = cfg || {};
    var T = TR(), R = T.util.novoRes("chuva", ctxFora || cfg.ctx || NR().contexto()), ctx = R.ctx, H = NR();
    var r = { captacao: null, descarte: null, demanda: null, reservatorio: null, balanco: null, bomba: null, rede: null, qualidade: [], manutencao: [], reuso: null, usosNaoPotaveis: [], itensOrcamento: [] };
    var cp = cfg.captacao || {};
    R.premissa("método do reservatório de água de chuva", "simulação do balanço de massa (reservatório começa vazio; chuva do passo disponível à demanda do passo). A NBR 15527:2019 NÃO traz método de dimensionamento (4.4.2 e 4.4.10) — premissa de engenharia do responsável técnico, não 'método da norma'", "criterio_projetista");
    R.premissa("edição da NBR 15527 usada", "2019 (texto conferido em cópia de consulta; conferir os valores no exemplar da norma). Os métodos e o coeficiente de escoamento da edição 2007 não foram usados", "norma");
    R.aviso("aviso", "NBR 15527:2019 lida em cópia de consulta NÃO licenciada à RA (exemplarLicenciado: false): conferir os valores no exemplar licenciado antes de emitir", [], { texto: "comprar/consultar a norma licenciada e conferir os itens citados" });

    /* ---- captação */
    var A = num(cp.area_m2, null), C = num(cp.coeficienteEscoamento, null), eta = num(cp.eficiencia, null);
    if (A == null || A <= 0) { R.pend("entrada.chuva.captacao.area_m2", "área de captação (projeção horizontal da cobertura, m²) " + (A == null ? "não informada" : "inválida (" + A + " m²: precisa ser maior que zero)"), "chuva — captação", "informar a área de captação"); A = null; }   /* V12 (revisão V9, N2): área ≤ 0 não segue para o volume nem para o descarte */
    if (C != null && !(C > 0 && C <= 1)) { R.pend("entrada.chuva.captacao.coeficienteEscoamento", "coeficiente de escoamento " + C + " fora da faixa (0 < C ≤ 1): conferir a entrada", "chuva — captação", "informar C entre 0 e 1"); C = null; }
    if (eta != null && !(eta > 0 && eta <= 1)) { R.pend("entrada.chuva.captacao.eficiencia", "eficiência η " + eta + " fora da faixa (0 < η ≤ 1): conferir a entrada", "chuva — captação", "informar η entre 0 e 1"); eta = null; var etaInvalido = true; }
    if (C == null && !ctx.pendencias().some(function (p) { return p.chave === "entrada.chuva.captacao.coeficienteEscoamento"; })) R.pend("entrada.chuva.captacao.coeficienteEscoamento", "coeficiente de escoamento superficial da cobertura não informado (a 2019 não traz tabela: é do projetista/fabricante, com a fonte)", "chuva — captação", "informar coeficienteEscoamento e fonteCoeficiente");
    else if (C != null) R.premissa("coeficiente de escoamento (C)", C + " — informado pelo projetista" + (cp.fonteCoeficiente ? " (" + cp.fonteCoeficiente + ")" : " (SEM fonte informada)"), "entrada");
    var etaOrigem = null;
    if (C != null && !cp.fonteCoeficiente) R.aviso("aviso", "coeficiente de escoamento informado sem a fonte (fabricante da cobertura ou literatura): o valor é do projetista e precisa de fonte", [], { texto: "informar fonteCoeficiente" });
    if (eta != null) etaOrigem = "entrada";
    if (eta != null) R.premissa("eficiência do sistema de captação (η)", eta + " — informada pelo projetista (já considera o descarte do escoamento inicial, 4.1.6)", "entrada");
    else if (!etaInvalido) { var ce = ctx.consulta("ch.eficiencia_captacao", null, "valor", "chuva — η"); if (ce.ok) { etaOrigem = "norma"; eta = num(ce.valor, null); R.param("fator de captação η", eta, "", "ch.eficiencia_captacao", "2019"); R.premissa("eficiência do sistema de captação (η)", eta + " — recomendado pela 15527:2019 (4.1.6) na falta de dados; já considera o descarte do escoamento inicial: o descarte NÃO é subtraído de novo", "norma"); } }
    /* ---- descarte do escoamento inicial (4.3.5) */
    var dmm = num(cp.descarte_mm, null);
    if (dmm != null && dmm < 0) { R.pend("entrada.chuva.captacao.descarte_mm", "descarte do escoamento inicial " + dmm + " mm inválido (precisa ser ≥ 0)", "chuva — descarte", "informar o descarte em mm (0 ou mais)"); dmm = null; }   /* V12 (revisão V9, N2) */
    if (dmm == null) { var cd = ctx.consulta("ch.descarte.mm", null, "valor", "chuva — descarte"); if (cd.ok) { dmm = num(cd.valor, null); R.param("descarte do escoamento inicial", dmm, "mm", "ch.descarte.mm", "2019"); R.premissa("descarte do escoamento inicial", dmm + " mm — recomendado na falta de dados (4.3.5)", "norma"); } }
    else R.premissa("descarte do escoamento inicial", dmm + " mm — dimensionado pelo projetista (4.3.5)", "entrada");
    var dPad = ctx.consulta("ch.descarte.mm", null, "valor", "chuva — descarte");
    if (cp.descarte_mm != null && dPad.ok && dmm !== num(dPad.valor, null) && etaOrigem === "norma") R.aviso("aviso", "descarte do escoamento inicial de " + dmm + " mm diferente do padrão (" + dPad.valor + " mm) com η no padrão da norma (" + eta + "): o η do padrão não considera esse descarte", [], { texto: "informar η coerente com o descarte dimensionado (eficiencia e fonteEficiencia)" });
    if (A != null && dmm != null) {
      r.descarte = { mm: dmm, porChuva_L: dmm * A, eventosAno: num(cp.eventosAno, null), passos: ["descarte por chuva = " + dmm + " mm × " + f2(A) + " m² = " + f2(dmm * A) + " L (mm × m² = L)"] };
      if (r.descarte.eventosAno != null) { r.descarte.anual_L = r.descarte.porChuva_L * r.descarte.eventosAno; r.descarte.passos.push("× " + r.descarte.eventosAno + " chuvas/ano = " + f2(r.descarte.anual_L) + " L/ano (informativo: já está dentro de η)"); }
    }
    /* ---- série de chuva */
    var P = Array.isArray(cfg.precipitacao_mm) ? cfg.precipitacao_mm : (Array.isArray(cfg.precipitacaoMensal_mm) ? cfg.precipitacaoMensal_mm : null), passo = cfg.passo === "diario" ? "diario" : "mensal";
    P = P ? P.map(function (x) { return num(x, null); }) : null;
    var serieOk = !!(P && P.length && !P.some(function (x) { return x == null || x < 0; }) && cfg.fontePrecipitacao);
    if (!serieOk) R.pend("entrada.chuva.precipitacao_mm", "série de precipitação (mm) com a FONTE (posto, INMET/ANA) e o período não informada (4.1.5)", "chuva — série", "informar precipitacao_mm (mensal ou diária) e fontePrecipitacao");
    else if (passo === "mensal" && P.length % MESES) { serieOk = false; R.pend("entrada.chuva.precipitacao_mm", "série mensal com " + P.length + " meses: precisa de anos completos (múltiplo de 12)", "chuva — série", "completar a série"); }
    /* ---- demanda */
    var dem = demandaDiaria(cfg, R, ctx), Dd = dem.diaria_L, Dm = Array.isArray(cfg.demandaMensal_L) ? cfg.demandaMensal_L.map(function (x) { return num(x, null); }) : null;
    r.demanda = { pontos: dem.pontos, diaria_L: Dd, fonte: dem.fonte };
    r.usosNaoPotaveis = ctx.linhas("ch.usos_nao_potaveis", null, "chuva — usos") || [];
    if (Dd == null && !(Dm && Dm.length && !Dm.some(function (x) { return x == null; }))) R.pend("entrada.chuva.demanda", "demanda não potável (pontos com quantidade, usos/dia e volume por uso, ou demandaDiaria_L, ou demandaMensal_L) não informada (a 2019 não traz demanda por uso)", "chuva — demanda", "informar a demanda com a fonte");
    if (dem.pontos.length && !dem.fonte) R.aviso("aviso", "demanda informada sem a fonte (cada ponto ou demanda.fonte): o valor é do projetista e precisa de fonte", [], { texto: "informar a fonte da demanda" });

    var temC = A != null && A > 0 && C != null && eta != null;
    if (temC) {
      r.captacao = { area_m2: A, C: C, eta: eta, etaOrigem: etaOrigem, fonteEta: cp.fonteEficiencia || null, fonteCoeficiente: cp.fonteCoeficiente || null, fatorLitrosPorMm: A * C * eta, passos: ["V_disp = P × A × C × η = P × " + f2(A) + " × " + f2(C) + " × " + f2(eta) + " = " + f2(A * C * eta) + " L por mm de chuva (4.1.6)"] };
    }
    var pass = [];
    if (temC && serieOk) {
      var Q = P.map(function (p) { return p * A * C * eta; }), n = P.length, D = [], i;
      r.captacao.fontePrecipitacao = cfg.fontePrecipitacao; r.captacao.passoSerie = passo;
      r.captacao.volumeDisponivelSerie_L = soma(Q);
      r.captacao.precipitacaoAnual_mm = passo === "mensal" ? soma(P) / (n / MESES) : null;
      if (r.captacao.precipitacaoAnual_mm != null) { r.captacao.volumeDisponivelAnual_L = r.captacao.precipitacaoAnual_mm * A * C * eta; r.captacao.passos.push("P anual média = " + f2(r.captacao.precipitacaoAnual_mm) + " mm (" + n + " meses, fonte: " + cfg.fontePrecipitacao + ") → V_disp anual = " + f2(r.captacao.volumeDisponivelAnual_L) + " L"); }
      else r.captacao.passos.push("série diária de " + n + " dias (fonte: " + cfg.fontePrecipitacao + "): V_disp total = " + f2(r.captacao.volumeDisponivelSerie_L) + " L");
      /* demanda por passo */
      var demOk = true;
      if (passo === "mensal") {
        for (i = 0; i < n; i++) {
          if (Dm && Dm.length === n && Dm[i] != null) D.push(Dm[i]);
          else if (Dd != null) D.push(Dd * DIAS_MES[i % MESES]);
          else { demOk = false; break; }
        }
        if (demOk && Dd != null) R.premissa("dias de cada mês", "calendário de ano comum (28 dias em fevereiro); demanda mensal = L/dia × dias do mês", "criterio_projetista");
      } else {
        if (Dd == null) demOk = false; else for (i = 0; i < n; i++) D.push(Dd);
      }
      if (demOk && soma(D) > 0) {
        r.demanda.total_L = soma(D);
        /* meta de atendimento (entrada do projetista: a 2019 só pede que se estime o percentual, 4.1.3) */
        var meta = num(cfg.metaAtendimento_pct, null);
        if (meta != null && !(meta > 0 && meta <= PCT)) { R.pend("entrada.chuva.metaAtendimento_pct", "meta de atendimento " + meta + " % fora da faixa (0 < meta ≤ 100)", "chuva — reservatório", "informar a meta entre 0 e 100"); meta = null; var metaInvalida = true; }
        meta = meta == null ? null : meta / PCT;
        var Vad = num(cfg.volumeAdotado_L, null), pas = num(cfg.passo_L, null);
        if (pas == null || pas <= 0) { pas = PASSO_PADRAO_L; R.premissa("passo de arredondamento do volume do reservatório", pas + " L (critério do projetista; não é norma)", "criterio_projetista"); }
        R.premissa("início da simulação do reservatório", "reservatório VAZIO no primeiro passo (lado seguro)", "criterio_projetista");
        if (passo === "mensal") R.aviso("aviso", "série MENSAL: o resultado serve para estudo preliminar (a chuva do mês fica disponível à demanda do mês); o projeto executivo do reservatório pede série diária", [], { texto: "informar precipitacao_mm diária com passo: \"diario\"" });
        if (passo === "mensal") R.premissa("passo da simulação", "mensal: a chuva do mês fica disponível à demanda do mês (otimista); a série diária é a recomendada para o projeto executivo", "criterio_projetista");
        var res = { metaAtendimento: meta, passosCalculo: [], volumeMinimo_L: null, volumeAdotado_L: null, atendimento: null };
        if (meta == null) { if (!metaInvalida) R.pend("entrada.chuva.metaAtendimento_pct", "meta de atendimento da demanda (%) não informada: o volume mínimo do reservatório depende dela (a 2019 pede só o percentual estimado, 4.1.3)", "chuva — reservatório", "informar metaAtendimento_pct");  }
        else {
          var vm = volumeMinimo(Q, D, meta);
          if (!vm.ok) {
            res.passosCalculo.push("com reservatório ilimitado o atendimento máximo é " + f1(vm.maximo * PCT) + " %, abaixo da meta de " + f1(meta * PCT) + " %");
            R.verif("reservatório de água de chuva", "meta de atendimento da demanda não potável", vm.maximo * PCT, meta * PCT, "%", false, res.passosCalculo, "ch.volume_aproveitavel_2019", "2019", "min");
            R.aviso("aviso", "a chuva disponível (" + f2(soma(Q)) + " L) não atende a meta de " + f1(meta * PCT) + " % da demanda: máximo " + f1(vm.maximo * PCT) + " %", [], { texto: "reduzir a demanda atendida pela chuva, ampliar a área de captação ou baixar a meta" });
          } else {
            res.volumeMinimo_L = Math.ceil(vm.V / pas - TOL_PASSO) * pas;
            while (simular(Q, D, res.volumeMinimo_L).atendimento < meta - TOL) res.volumeMinimo_L += pas;
            res.passosCalculo.push("menor volume que atende " + f1(meta * PCT) + " % da demanda = " + f2(vm.V) + " L; arredondado para cima ao passo de " + pas + " L = " + f2(res.volumeMinimo_L) + " L");
          }
        }
        if (Vad == null && res.volumeMinimo_L != null) { Vad = res.volumeMinimo_L; R.premissa("volume do reservatório de água de chuva", f2(Vad) + " L (o mínimo que atende a meta) — informe volumeAdotado_L para verificar outro", "criterio_projetista"); }
        else if (Vad != null) R.premissa("volume do reservatório de água de chuva", f2(Vad) + " L — adotado pelo projetista", "entrada");
        res.volumeAdotado_L = Vad;
        if (Vad != null) {
          var sm = simular(Q, D, Vad);
          res.atendimento = sm.atendimento; res.atendido_L = sm.atendido_L; res.extravasado_L = sm.extravasado_L; res.falta_L = sm.demanda_L - sm.atendido_L;
          res.passosCalculo.push("com V = " + f2(Vad) + " L: atendido " + f2(sm.atendido_L) + " L de " + f2(sm.demanda_L) + " L = " + f1(sm.atendimento * PCT) + " %; extravasado " + f2(sm.extravasado_L) + " L");
          if (meta != null) R.verif("reservatório de água de chuva", "atendimento da demanda não potável com o volume adotado", sm.atendimento * PCT, meta * PCT, "%", sm.atendimento >= meta - TOL, [f1(sm.atendimento * PCT) + " % × meta " + f1(meta * PCT) + " %"], "ch.volume_aproveitavel_2019", "2019", "min");
          if (n <= MESES * 10) r.balanco = sm.linhas;   // hid:ok até 10 anos de série mensal (a série diária é só resumida)
        }
        r.reservatorio = res;
      } else if (!ctx.pendencias().some(function (p) { return p.chave === "entrada.chuva.demanda"; })) {
        R.pend("entrada.chuva.demanda", demOk ? "demanda total nula (zero): sem demanda não há reservatório a dimensionar" : (passo === "diario" ? "série diária exige demandaDiaria_L ou pontos de demanda (demandaMensal_L só vale com série mensal)" : "demanda mensal com " + (Dm ? Dm.length : 0) + " valores para uma série de " + n + " meses (ou informe demandaDiaria_L)"), "chuva — demanda", "informar a demanda no passo da série");
      }
    }
    /* ---- rede não potável e separação atmosférica */
    r.rede = redeNaoPotavel(cfg, R, ctx, cfg.suprimentoPotavel === true);
    var cr = ctx.consulta("ch.periodo_retorno_calhas", null, "valor", "chuva — calhas");
    if (cr.ok) R.param("período de retorno das calhas e condutores (recomendado)", cr.valor, "anos", "ch.periodo_retorno_calhas", "2019");
    /* ---- bomba de recalque da água não potável (HidBombas, a mesma rede de cálculo do recalque) */
    var BO = dep("HidBombas", "./hidbombas.js");
    if (cfg.recalque && BO) {
      var rec = copia(cfg.recalque), HPZ = dep("HidPressao", "./hidpressao.js");
      if (!(rec.bombas && rec.bombas.length) && HPZ && HPZ.bombasRecalque) rec.bombas = HPZ.bombasRecalque();
      if (rec.vazao_m3h == null && rec.consumoDiario_L == null && Dd != null) { rec.consumoDiario_L = Dd; R.premissa("consumo diário do recalque da água de chuva", f2(Dd) + " L/dia (a demanda não potável); informe horasFuncionamento ou vazao_m3h", "entrada"); }
      var rb = BO.calcular(rec, ctx, null);
      r.bomba = rb;
      arr(rb.verificacoes).forEach(function (v) { var c = copia(v); c.id = "chuva-" + v.id; c.sistema = "chuva"; R.verificacoes.push(c); });
      arr(rb.avisos).forEach(function (a) { var c = copia(a); c.id = "chuva-" + a.id; c.sistema = "chuva"; R.avisos.push(c); });
    } else if (cfg.recalque && !BO) R.pend("entrada.chuva.recalque", "motor de recalque (HidBombas) indisponível", "chuva — bomba", "carregar js/hidbombas.js");
    else R.pend("entrada.chuva.recalque", "recalque da água não potável (cotas, linha de sucção e de recalque, horas de funcionamento ou vazão) não informado: bomba não dimensionada", "chuva — bomba", "informar o recalque como no sistema de recalque");
    /* ---- qualidade, desinfecção, manutenção (tabelas da norma, para o memorial e a operação) */
    r.qualidade = (ctx.linhas("ch.qualidade_agua_uso_nao_potavel", null, "chuva — qualidade") || []).map(function (l) { return { parametro: l.parametro, valor: l.valor }; });
    ["cloro_residual_livre_min", "cloro_residual_livre_max_recomendado", "cloro_residual_livre_max_permitido", "monitoramento_minimo", "amostra_local"].forEach(function (k) {
      var c = ctx.consulta("ch.desinfeccao_monitoramento", { item: k }, "valor", "chuva — desinfecção"); if (c.ok) r.qualidade.push({ parametro: k, valor: c.valor + (c.linha.unidade ? " " + c.linha.unidade : ""), itemNorma: c.linha.item_norma, descricao: c.linha.descricao });
    });
    r.manutencao = (ctx.linhas("ch.frequencia_manutencao", null, "chuva — manutenção") || []).map(function (l) { return { componente: l.componente, frequencia: l.frequencia }; });
    /* ---- reúso de águas cinzas (NBR 16783:2019, só encaminhamento) */
    r.reuso = reuso(cfg, R, ctx, Dd);
    r.itensOrcamento = itensOrcamento(r);
    var out = R.fechar(r);
    out.fonteAviso = "NBR 15527:2019 conferida no TEXTO (11/12/2026) em cópia de consulta — a RA ainda precisa do exemplar licenciado. A 2019 não traz método de dimensionamento do reservatório nem coeficiente de escoamento (entradas do projetista). NBR 16783:2019 (reúso): sem exemplar, nenhum valor verificado.";
    return out;
  }

  var HidChuva = { VERSAO: 1, SINAPI_COMP: SINAPI_COMP, SINAPI_RESERV: SINAPI_RESERV, SINAPI_BOMBA: SINAPI_BOMBA, calcular: calcular, simular: simular, volumeMinimo: volumeMinimo, atendeCurva: atendeCurva, escolheBomba: escolheBomba, escolheReservatorio: escolheReservatorio, itensOrcamento: itensOrcamento };
  global.HidChuva = HidChuva;
  if (typeof module !== "undefined" && module.exports) module.exports = HidChuva;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
