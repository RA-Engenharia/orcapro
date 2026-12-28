/* =====================================================================
 * eleplanilhas.js — PLANILHAS .xlsx DA INSTALAÇÃO ELÉTRICA (Elétrica v2, lote L5, 06/11/2026) — motor PURO, ES5, sem DOM.
 * Planilha é sempre .xlsx formatado, nunca CSV. Molde: js/hidplanilhas.js (cabeçalho com a marca, larguras, fórmulas visíveis).
 *
 *   ElePlanilhas.gerar(analise, opcoes) → { ok, workbook, abas: [nome], avisos, formulas, materiais[], pendencias[] }
 *   ElePlanilhas.escrever(analise, opcoes) → Promise<Buffer>   (workbook.xlsx.writeBuffer)
 *   ElePlanilhas.materiais(analise, opcoes) → [{ item, unidade, quantidade, codigo, situacao: "ok"|"provisório"|"pendente", origem, fontePreco, observacao, motivo }]
 *
 *     analise = EleCircuitos.analisar(...) (o MESMO cálculo do memorial e das pranchas — a planilha LÊ, não recalcula norma)
 *     opcoes  = { ExcelJS, obra, local, empresa, responsavel, registro, revisao, numero, data,
 *                 estado + avaliarFam (para EleCircuitos.servicosOrc e BimInst.qto), servicos, qto (já calculados), preco(codigo) → { valor, fonte } }
 *
 * ABAS: Quadro de cargas · Circuitos (dimensionamento) · Demanda · Eletrodutos e fiação · Lista de materiais · Pendências.
 *   Projeto do QiBuilder (A.cascata, de js/qibdocs.js): Quadro de cargas · Circuitos · Demanda · Alimentadores · Curto-circuito ·
 *   Eletrodutos e fiação · Quantitativos · Pendências (gerarCascata, mais abaixo).
 * FÓRMULAS VISÍVEIS: IB = P/V, Iz corrigida = Iz × FCT × FCA, queda de tensão, demanda = soma × fator ÷ divisor, totais por SUM/SUMIFS.
 *   Toda fórmula só entra se o valor dela BATE com o do motor (a planilha nunca contradiz o memorial); não bate → fica o valor do motor.
 * ⚠ NUNCA INVENTA CÓDIGO SINAPI: item sem composição sai "pendente"; composição de maior preço da família sai "provisório — cotar".
 * ⚠ NENHUM VALOR DE NORMA AQUI: tabelas e fatores vêm de js/eletabelas.js; a edição da NBR 5410 sai no cabeçalho de toda aba.
 * Teste: node tools/test-ele-planilhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function EC() { return dep("EleCircuitos", "./elecircuitos.js"); }
  function EM() { return dep("EleMemorial", "./elememorial.js"); }
  function EPr() { return dep("ElePranchas", "./elepranchas.js"); }
  function xl() {
    if (global.ExcelJS) return global.ExcelJS;
    if (typeof require === "function") {
      try { return require("exceljs"); } catch (e) {}
      try { return require("C:/Users/USER/RA-Gestao-Obras/node_modules/exceljs"); } catch (e2) {}
    }
    return null;
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function hoje() { var d = new Date(), z = function (k) { return ("0" + k).slice(-2); }; return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }   /* data de emissão quando o usuário não pôs uma */
  function txt(v) { var s = v == null ? "" : String(v); return /\b(undefined|NaN|null|Infinity)\b/.test(s) ? s.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]") : s; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function sec(S) { return fin(S) ? S : "-"; }
  function letra(n) { var s = ""; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- estilo (apresentação: nenhum valor de norma) */
  var NUM = "#,##0.00", NUM3 = "#,##0.000", INT = "#,##0";
  var navy = "FF0F2740", branco = "FFFFFFFF", cinza = "FFEFF3F8", areia = "FFA89868", vermelhoBg = "FFFBEFED", alertaBg = "FFFBF6EA", vermelho = "FFA3352B", amareloBg = "FFFFF7CC";
  function thin() { var s = { style: "thin", color: { argb: "FFCBD5E1" } }; return { top: s, left: s, bottom: s, right: s }; }
  function preenche(c, argb) { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: argb } }; }
  /* cabeçalho "Fase A/B/C" com a mesma cor de fase da prancha e do DXF (ElePranchas.CORES_FASE_ARGB); sem o motor carregado, fica sem cor */
  function corFases(row, col) {
    var EPm = global.ElePranchas || (typeof require === "function" ? (function () { try { return require("./elepranchas.js"); } catch (e) { return null; } })() : null), C = EPm && EPm.CORES_FASE_ARGB;
    if (!C) return; preenche(row.getCell(col), C.A); preenche(row.getCell(col + 1), C.B); preenche(row.getCell(col + 2), C.C);
  }
  function cab(row) {
    row.eachCell(function (c) {
      c.font = { bold: true, color: { argb: branco }, size: 10 }; preenche(c, navy);
      c.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; c.border = thin();
    });
    row.height = 34;
  }
  function larguras(ws, ls) { ls.forEach(function (w, i) { ws.getColumn(i + 1).width = w; }); }
  /* cabeçalho de toda aba: a marca, a obra, o documento e a ressalva da NBR 5410 → devolve a próxima linha livre */
  function cabecalho(ws, titulo, ate, opc) {
    var T = TB();
    ws.mergeCells(1, 1, 1, ate); var c1 = ws.getCell(1, 1); c1.value = "RA ENGENHARIA — " + titulo; c1.font = { bold: true, size: 14, color: { argb: branco } }; preenche(c1, navy); c1.alignment = { vertical: "middle" }; ws.getRow(1).height = 26;
    ws.mergeCells(2, 1, 2, ate); var c2 = ws.getCell(2, 1);
    c2.value = txt([opc.obra || "[OBRA]", (opc.numero || "[Nº DO DOCUMENTO]") + " " + (opc.revisao || "R00"), txt(opc.data).trim() || hoje(), opc.responsavel ? "RT: " + opc.responsavel + (opc.registro ? " — " + opc.registro : "") : "RT: [RESPONSÁVEL TÉCNICO]"].filter(Boolean).join(" · "));
    c2.font = { bold: true, color: { argb: navy } }; preenche(c2, cinza);
    ws.mergeCells(3, 1, 3, ate); var c3 = ws.getCell(3, 1); c3.value = txt(T.NORMA.ressalva); c3.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; c3.alignment = { wrapText: true, vertical: "top" }; ws.getRow(3).height = 40;
    return 5;
  }
  function corpo(row, n, fundo) { for (var i = 1; i <= n; i++) { var c = row.getCell(i); c.border = thin(); if (fundo) preenche(c, fundo); } }
  function titSub(ws, linha, ate, texto) { ws.mergeCells(linha, 1, linha, ate); var c = ws.getCell(linha, 1); c.value = texto; c.font = { bold: true, size: 11, color: { argb: navy } }; ws.getRow(linha).height = 20; }
  /* escreve uma fórmula com o valor do motor em cache, só se o valor da fórmula BATE (tolerância absoluta tol) */
  function formula(ctx, row, col, f, result, fmt) {
    var c = row.getCell(col);
    if (typeof result === "string") { c.value = { formula: f, result: result }; ctx.formulas++; return c; }
    if (fin(result)) { c.value = { formula: f, result: result }; c.numFmt = fmt || NUM; c.alignment = { horizontal: "right" }; ctx.formulas++; return c; }
    c.value = "não verificado"; c.font = { italic: true, color: { argb: "FF6B5D45" } }; return c;
  }
  function valor(row, col, v, fmt) {
    var c = row.getCell(col);
    if (fin(v)) { c.value = v; c.numFmt = fmt || NUM; c.alignment = { horizontal: "right" }; }
    else { c.value = typeof v === "string" ? txt(v) : "-"; }
    return c;
  }

  /* ------------------------------------------------------------------ LISTA DE MATERIAIS */
  function situ(l) { return l.codigo && !l.provisorio && !/provis[óo]rio/i.test(txt(l.observacao)) ? "ok" : (l.codigo ? "provisório" : "pendente"); }
  function materiais(A, opc) {
    opc = opc || {}; var out = [], T = TB(), ECm = EC();
    var fontePrecoBase = T ? T.FONTES.SINAPI : "SINAPI";
    function add(item, un, q, cod, sit, origem, obs, motivo) {
      var pr = typeof opc.preco === "function" && cod ? opc.preco(cod) : null;
      out.push({ item: txt(item), unidade: un, quantidade: fin(q) ? Math.round(q * 10000) / 10000 : (q === null ? null : 0), codigo: cod || "", situacao: sit, origem: origem,
        preco: pr && fin(pr.valor) ? pr.valor : null, fontePreco: pr && pr.fonte ? txt(pr.fonte) : (cod ? fontePrecoBase + " — composição " + cod + " (preço no Orçamento do modelo)" : "sem composição: sem preço"), observacao: txt(obs || ""), motivo: txt(motivo || "") });
    }
    /* 1) o que o projeto de circuitos orça: cabo por seção, disjuntores, DR, DPS, eletroduto do alimentador */
    var serv = opc.servicos;
    if (!serv && opc.estado && ECm && ECm.servicosOrc) { try { serv = ECm.servicosOrc(opc.estado, opc.avaliarFam, { criterios: opc.criterios }); } catch (e) { serv = null; } }
    var temServ = !!(serv && serv.length);
    if (temServ) serv.forEach(function (l) { add(l.rotulo, l.unidade === "un" ? "un" : l.unidade, l.quantidade, l.codigo, situ(l), "projeto de circuitos (EleCircuitos.servicosOrc)", l.observacao, l.motivo); });
    else if (A && A.ok && ECm && T) {
      /* sem o modelo: o mesmo cabo, disjuntor, DR e DPS pelos códigos de js/eletabelas.js (nunca inventa: sem código → pendente) */
      var porS = {}; ECm.cabos(A).forEach(function (c) { porS[c.secao] = (porS[c.secao] || 0) + c.metros; });
      Object.keys(porS).sort(function (a, b) { return a - b; }).forEach(function (S) { var cod = T.SINAPI.cabo[S] || T.CABO_MAIOR[S] || ""; add("Cabo de cobre flexível " + String(S).replace(".", ",") + " mm²", "m", porS[S], cod, cod ? (T.SINAPI.cabo[S] ? "ok" : "provisório") : "pendente", "projeto de circuitos (resumo do cálculo)", "", cod ? "" : "cabo sem composição SINAPI"); });
      var pd = {}; A.circuitos.forEach(function (c) { var k = c.polos + "|" + c.dim.In; pd[k] = (pd[k] || 0) + 1; });
      if (A.geral.In) { var kg = A.geral.polos + "|" + A.geral.In; pd[kg] = (pd[kg] || 0) + 1; }
      Object.keys(pd).forEach(function (k) { var p = +k.split("|")[0], In = +k.split("|")[1], dc = T.disjuntorCodigo(p, In); add("Disjuntor " + p + "P " + In + " A", "un", pd[k], dc ? dc.codigo : "", dc ? (dc.provisorio ? "provisório" : "ok") : "pendente", "projeto de circuitos (resumo do cálculo)", dc && dc.provisorio ? dc.motivo : "", dc ? "" : "disjuntor sem composição SINAPI"); });
      var pr = {}; A.drs.forEach(function (g) { var k = g.polos + "|" + g.In; pr[k] = (pr[k] || 0) + 1; });
      Object.keys(pr).forEach(function (k) { var p = +k.split("|")[0], In = +k.split("|")[1], cod = (T.SINAPI.dr[p] || {})[In] || ""; add("Dispositivo DR " + p + "P " + In + " A, 30 mA", "un", pr[k], cod, cod ? "ok" : "pendente", "projeto de circuitos (resumo do cálculo)", "", cod ? "" : "DR sem composição SINAPI nesta corrente"); });
      if (A.dps && A.dps.exigido) add(A.dps.nome, "un", A.dps.quantidade, A.dps.classe === "I" ? null : T.SINAPI.dps, A.dps.classe === "I" ? "pendente" : "ok", "projeto de circuitos (resumo do cálculo)", "", A.dps.classe === "I" ? "sem composição SINAPI de DPS classe I: cotar" : "");
    }
    /* 2) o que o modelo 3D orça (BimInst.qto): eletrodutos, caixas e dispositivos — incluindo o quadro */
    var qto = opc.qto;
    if (!qto && opc.estado) { var BI = dep("BimInst", "./biminst.js"); if (BI && BI.qto) { try { qto = BI.qto(opc.estado, opc.avaliarFam); } catch (e3) { qto = null; } } }
    function linhaQto(g, un) {
      var s = g.sinapi || {}, cod = s.codigo || "", sit = cod && s.status === "ok" ? "ok" : "pendente";
      add(s.rotulo || g.rotulo || g.nome || g.peca, un, g.aDefinir ? null : (g.quantidade != null ? g.quantidade : g.n), cod, sit, "modelo 3D (BimInst.qto)", g.mercado ? "referência de mercado disponível" : "", cod ? "" : (s.motivo || s.descricao || "sem composição SINAPI"));
    }
    var temQuadroQto = false;
    if (qto) {
      arr(qto.tubos).filter(function (g) { return g.sistema === "eletrica"; }).forEach(function (g) { linhaQto(g, "m"); });
      arr(qto.pecas).filter(function (g) { return g.sistema === "eletrica"; }).forEach(function (g) { linhaQto(g, "un"); });
      arr(qto.dispositivos).forEach(function (g) { if (g.peca === "quadro") temQuadroQto = true; linhaQto(g, g.unidade || "un"); });   /* a fita da sanca em metro */
      if (!qto.caboDoProjeto) arr(qto.cabos).forEach(function (g) { linhaQto(g, "m"); });
    }
    if (!temQuadroQto && A && A.ok && A.quadroModelo) add("Quadro de distribuição " + (A.quadroModelo.material === "pvc" ? "PVC" : "aço") + " de " + A.quadroModelo.instalacao + ", " + A.quadroModelo.espacos + " espaços", "un", 1, A.quadroModelo.codigo, "ok", "projeto de circuitos (quadro escolhido)", "o modelo 3D não trouxe o quadro: entra pelo projeto", "");
    if (!qto) add("Eletrodutos, caixas, tomadas, interruptores e luminárias", "vb", 0, "", "pendente", "modelo 3D (BimInst.qto)", "", "quantitativo do modelo não informado: gere com o editor 3D aberto");
    return out;
  }

  /* ------------------------------------------------------------------ ABAS */
  function abaCargas(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Quadro de cargas"), N = 17, T = TB();
    larguras(ws, [7, 38, 11, 8, 9, 8, 13, 10, 12, 12, 12, 11, 7, 11, 11, 10, 14]);
    var l = cabecalho(ws, "Quadro de cargas", N, opc);
    var h = ws.getRow(l++);
    ["Circ.", "Descrição", "Tipo", "Pontos", "Tensão (V)", "Fases", "Potência (VA)", "IB (A)", "Fase A (VA)", "Fase B (VA)", "Fase C (VA)", "Disjuntor (A)", "Polos", "DR 30 mA", "Seção (mm²)", "PE (mm²)", "Situação"].forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h); corFases(h, 9);
    var p0 = l;
    A.circuitos.forEach(function (c) {
      var d = c.dim, row = ws.getRow(l), pontos = c.pontos.filter(function (id) { return A.existe[id] && A.existe[id].kind !== "interruptor"; }).length;
      row.getCell(1).value = c.id; row.getCell(2).value = txt(c.nome); row.getCell(3).value = c.tipo === "luz" ? "Iluminação" : (c.tipo === "tug" ? "Tomadas (TUG)" : "Uso específico (TUE)");
      valor(row, 4, pontos, INT); valor(row, 5, d.V, INT); row.getCell(6).value = c.fases || "?";
      valor(row, 7, d.va, NUM);
      if (Math.abs(d.va / d.V - d.ib) < 0.006) formula(ctx, row, 8, "G" + l + "/E" + l, d.va / d.V, NUM); else valor(row, 8, d.ib, NUM);
      var fs = (c.fases || "").split(""), cols = { A: 9, B: 10, C: 11 };
      ["A", "B", "C"].forEach(function (f) {
        var i = fs.indexOf(f), cc = row.getCell(cols[f]);
        if (i < 0) { cc.value = 0; cc.numFmt = NUM; return; }
        if (fs.length === 1) formula(ctx, row, cols[f], "G" + l, d.va, NUM); else formula(ctx, row, cols[f], "G" + l + "/" + fs.length, d.va / fs.length, NUM);
      });
      valor(row, 12, d.In, INT); valor(row, 13, c.polos, INT); row.getCell(14).value = c.drId || "-"; valor(row, 15, d.secao, "0.0"); valor(row, 16, d.pe, "0.0"); row.getCell(17).value = d.ok ? "atende" : "NÃO ATENDE";
      corpo(row, N, d.ok ? null : vermelhoBg); l++;
    });
    var p1 = l - 1, tr = ws.getRow(l++);
    tr.getCell(2).value = "TOTAL"; tr.font = { bold: true };
    var soma = { 4: 0, 7: 0, 9: 0, 10: 0, 11: 0 };
    A.circuitos.forEach(function (c) { var fs = (c.fases || "").split(""); soma[7] += c.dim.va; soma[4] += c.pontos.filter(function (id) { return A.existe[id] && A.existe[id].kind !== "interruptor"; }).length; fs.forEach(function (f) { soma[{ A: 9, B: 10, C: 11 }[f]] += c.dim.va / fs.length; }); });
    [4, 7, 9, 10, 11].forEach(function (col) { var L = letra(col); formula(ctx, tr, col, "SUM(" + L + p0 + ":" + L + p1 + ")", soma[col], col === 4 ? INT : NUM); });
    corpo(tr, N, cinza); ctx.cargas = { primeira: p0, ultima: p1, total: l - 1 };
    l++;
    titSub(ws, l++, N, "Resumo do quadro");
    var dm = A.demanda;
    [["Carga instalada (kW)", dm.cargaInstalada_kW, NUM], ["Demanda provável (kVA) — CEMIG ND-5.1", dm.demanda_kVA, NUM], ["Tipo de fornecimento / faixa", (dm.tipo || "?") + (dm.entrada ? " / " + dm.entrada.faixa : ""), null],
      ["Disjuntor geral (A) / polos", A.geral.In ? A.geral.In + " A / " + A.geral.polos + "P" : "não verificado", null], ["Alimentador (mm²) / comprimento (m)", A.alimentador.secao ? A.alimentador.secao + " mm² + PE " + A.alimentador.pe + " mm² / " + A.alimentador.comprimento + " m" + (A.alimentador.provisorio ? " (PROVISÓRIO)" : "") : "não verificado", null],
      ["DR (30 mA)", A.drs.map(function (g) { return g.id + " " + g.In + " A (" + g.circuitos.join("+") + ")"; }).join("; "), null], ["DPS", A.dps.exigido ? A.dps.quantidade + " × " + A.dps.nome.replace(/^DPS /, "") + (A.dps.spda < 0 ? " (confirme se há SPDA)" : "") : "não adotado", null],
      /* ⚠ sem quadro da tabela que comporte, a linha dizia só "não verificado" e a planilha ficava sem os módulos que a prancha, o memorial e o
         LEIA-ME escrevem (18/12/2026, pente fino). Os módulos são do cálculo; o que falta é o quadro — a mesma frase do memorial */
      ["Quadro", A.quadroModelo ? A.quadroModelo.espacos + " espaços (" + A.modulos + " módulos com reserva de " + A.reserva + ")" :
        A.quadro && A.quadro.existente && isFinite(A.quadro.espacos) && A.quadro.espacos >= A.modulos ? "quadro do modelo com " + A.quadro.espacos + " espaços (comporta " + A.modulos + " módulos com reserva de " + A.reserva + ")" :   /* o quadro já posto no modelo comporta: não manda dividir (a análise também não acusa) */
        (isFinite(A.modulos) && A.modulos > 0 ? A.modulos + " módulos com reserva de " + A.reserva + " — nenhum quadro da SINAPI comporta " + A.modulos + " espaços: dividir em dois quadros" : "não verificado"), null]].forEach(function (r) {
      var row = ws.getRow(l++); row.getCell(1).value = r[0]; ws.mergeCells(row.number, 1, row.number, 3); row.getCell(1).font = { bold: true };
      var c = row.getCell(4); ws.mergeCells(row.number, 4, row.number, 9); if (r[2]) { c.value = r[1]; c.numFmt = r[2]; c.alignment = { horizontal: "left" }; } else c.value = txt(r[1]);
      for (var i = 1; i <= 9; i++) row.getCell(i).border = thin();
    });
    /* ILUMINAÇÃO como na prancha (19/12/2026): VA inteiro por ponto e as luminárias colocadas (W, lm, SINAPI do cadastro; "-" = sem dado) */
    var EPx = EPr(), IR = EPx && EPx.iluminacaoResumo ? EPx.iluminacaoResumo(A) : null;
    if (IR && IR.ambientes.length) {
      l++; titSub(ws, l++, N, "Iluminação: carga de projeto por ponto (VA inteiro, maior resto)");
      IR.ambientes.forEach(function (a) { var row = ws.getRow(l++); row.getCell(2).value = a.nome; row.getCell(3).value = a.vas.join(" + "); ws.mergeCells(row.number, 3, row.number, 6); valor(row, 7, a.soma, INT); row.getCell(8).value = "VA"; corpo(row, N, null); });
      l++; titSub(ws, l++, N, "Luminárias colocadas");
      var hL = ws.getRow(l++);
      ["Tipo de luminária", "Qtd.", "Potência (W)", "Fluxo (lm)", "VA/ponto", "SINAPI"].forEach(function (t, i) { var cc = hL.getCell(i === 0 ? 2 : i + 2); cc.value = t; cc.font = { bold: true }; cc.border = thin(); });
      IR.luminarias.forEach(function (o) {
        var row = ws.getRow(l++); row.getCell(2).value = o.tipo; valor(row, 3, o.qtd, INT); row.getCell(4).value = o.w ? o.w : "-"; row.getCell(5).value = o.lm ? o.lm : "-";
        row.getCell(6).value = o.vmin == null ? "-" : (o.vmin === o.vmax ? String(o.vmin) : o.vmin + " a " + o.vmax); row.getCell(7).value = o.sinapi || "-"; corpo(row, N, null);
      });
      var rt = ws.getRow(l++); rt.getCell(2).value = "Total"; valor(rt, 3, IR.totalLuminarias, INT); rt.font = { bold: true }; corpo(rt, N, cinza);
    }
    ws.views = [{ state: "frozen", ySplit: p0 - 1 }]; void T;
    return ws;
  }
  function abaCircuitos(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Circuitos"), T = TB(), M = EM(), N = 23;
    larguras(ws, [7, 34, 9, 9, 18, 11, 9, 7, 10, 7, 11, 10, 10, 11, 8, 10, 12, 9, 7, 11, 10, 14, 14]);
    var l = cabecalho(ws, "Dimensionamento dos circuitos (NBR 5410:2004)", N, opc);
    var cols = ["Circ.", "Descrição", "Tensão (V)", "IB (A)", "Método (Tab. 33)", "R70 (Ω/km)", "L (m)", "FCT", "Circ. no eletroduto", "FCA", "S capacidade (mm²)", "S mínima (mm²)", "S queda (mm²)", "S adotada (mm²)", "PE (mm²)", "Iz tabela (A)", "Iz corrigida (A)", "In (A)", "Polos", "Queda (%)", "Limite (%)", "IB ≤ In ≤ Iz", "Situação"];
    var h = ws.getRow(l++); cols.forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h);
    var lim = [];
    A.circuitos.forEach(function (c) {
      var d = c.dim, row = ws.getRow(l), L = fin(c.Lmax) ? c.Lmax : d.L, ibx = d.va / d.V, r70 = T.r70(d.secao), cap = M.secaoCapacidade(d.metodo.ref, d.In, d.ft, d.fa), qS = M.secaoQueda(L, ibx, d.V, d.limiteQueda);
      row.getCell(1).value = c.id; row.getCell(2).value = txt(c.nome); valor(row, 3, d.V, INT);
      if (Math.abs(ibx - d.ib) < 0.006) formula(ctx, row, 4, "'Quadro de cargas'!G" + (ctx.cargas.primeira + lim.length) + "/C" + l, ibx, NUM); else valor(row, 4, d.ib, NUM);
      row.getCell(5).value = d.metodo.ref + " (nº " + d.metodo.metodo + ", " + d.metodo.apl + ")";
      valor(row, 6, r70, NUM3); valor(row, 7, L, NUM); valor(row, 8, d.ft, NUM); valor(row, 9, d.nAgrup, INT); valor(row, 10, d.fa, NUM);
      valor(row, 11, sec(cap), "0.0"); valor(row, 12, d.secMin, "0.0"); valor(row, 13, sec(qS), "0.0"); valor(row, 14, d.secao, "0.0"); valor(row, 15, d.pe, "0.0"); valor(row, 16, d.iz, NUM);
      var izc = fin(d.iz) ? d.iz * d.ft * d.fa : null;
      if (izc != null && fin(d.izc) && Math.abs(izc - d.izc) < 0.06) formula(ctx, row, 17, "P" + l + "*H" + l + "*J" + l, izc, NUM); else valor(row, 17, d.izc, NUM);
      valor(row, 18, d.In, INT); valor(row, 19, c.polos, INT);
      var q = M.quedaTerminal(d.secao, L, ibx, d.V);
      if (q != null && fin(d.dv) && Math.abs(q - d.dv) < 0.006) formula(ctx, row, 20, "200*F" + l + "/1000*G" + l + "*D" + l + "/C" + l, q, NUM); else valor(row, 20, d.dv, NUM);
      valor(row, 21, d.limiteQueda, NUM);
      var ok = ibx <= d.In + 1e-9 && izc != null && d.In <= izc + 1e-9;
      formula(ctx, row, 22, 'IF(AND(D' + l + '<=R' + l + ',R' + l + '<=Q' + l + '),"atende","NÃO ATENDE")', ok ? "atende" : "NÃO ATENDE");
      row.getCell(23).value = d.ok ? "atende" : "NÃO ATENDE" + (d.estimado ? " (comprimento estimado)" : "");
      if (d.estimado && d.ok) row.getCell(23).value = "atende (comprimento ESTIMADO)";
      corpo(row, N, d.ok ? (d.estimado ? alertaBg : null) : vermelhoBg); lim.push(c.id); l++;
    });
    l++;
    ws.mergeCells(l, 1, l, N);
    var nota = ws.getCell(l, 1);
    nota.value = "Fórmulas: IB = P/V · Iz corrigida = Iz(" + T.T36.item + ") × FCT (" + T.T40.item + ") × FCA (" + T.T42.item + ") · queda % = 200 × R70 × L × IB / V (" + T.QUEDA.item + "). Seção adotada = maior entre capacidade, mínima (" + T.T47.item + ") e queda; PE pela " + T.T58.item + "; coordenação " + T.COORD.item + ". " + T.COORD.i2.fonte + ".";
    nota.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; nota.alignment = { wrapText: true, vertical: "top" }; ws.getRow(l).height = 44;
    l += 2;
    titSub(ws, l++, N, "Alimentador e disjuntor geral");
    var al = A.alimentador, g = A.geral;
    [["Corrente de demanda da fase mais carregada (A)", g.ib, NUM], ["Disjuntor geral (A)", g.In, INT], ["Polos", g.polos, INT], ["Seção do alimentador (mm²)", al.secao, "0.0"], ["PE do alimentador (mm²)", al.pe, "0.0"], ["Comprimento (m)" + (al.provisorio ? " — PROVISÓRIO (critério RA)" : ""), al.comprimento, NUM], ["Queda de tensão no alimentador (%)", al.dv, NUM]].forEach(function (r) {
      var row = ws.getRow(l++); row.getCell(1).value = r[0]; ws.mergeCells(row.number, 1, row.number, 5); row.getCell(1).font = { bold: true }; valor(row, 6, r[1], r[2]); for (var i = 1; i <= 6; i++) row.getCell(i).border = thin();
    });
    ws.views = [{ state: "frozen", xSplit: 2, ySplit: 5 }];
    return ws;
  }
  function abaDemanda(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Demanda"), T = TB(), M = EM(), N = 8, C = A.criterios, c = M.contaDemanda(A), fp = C.fpNaoAquecimento.valor;
    larguras(ws, [8, 44, 14, 16, 12, 12, 16, 40]);
    var l = cabecalho(ws, "Demanda provável — CEMIG ND-5.1 " + T.CEMIG.demanda.item, N, opc);
    var h = ws.getRow(l++); ["Termo", "Grupo", "Aparelhos / pontos", "Potência somada", "Divisor", "Fator", "Demanda (kVA)", "Fonte do fator"].forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h);
    var p0 = l, dm = A.demanda, gdesc = { b1: "chuveiros, torneiras e cafeteiras", b3: "fornos, fogões e grill", b4: "lavar/secar roupa, lava-louças e ferro", b5: "demais aparelhos", c: "condicionadores de ar", d: "motores" };
    var fonteFator = { a: T.CEMIG.tabela10.item, b1: T.CEMIG.tabela13.item, b3: T.CEMIG.tabela12.item, b4: T.CEMIG.tabela13.item, b5: T.CEMIG.tabela13.item, c: T.CEMIG.tabela13.item, d: "Tabelas 14 e 15 não transcritas: 100 % (conservador)" };
    c.tab.forEach(function (r) {
      var k = r[0], row = ws.getRow(l), div = (k === "b1" || k === "c" || k === "b3") ? 1 : fp;
      row.getCell(1).value = k; row.getCell(2).value = k === "a" ? "iluminação e tomadas" : gdesc[k]; row.getCell(3).value = r[2];
      var val = c.v[k], somaNum, fator;
      if (k === "a") { somaNum = c.ciA; fator = TB().fdTabela10(c.ciA); }
      else { var L = c.grupos[k]; somaNum = k === "c" ? L.reduce(function (s, p) { return s + p.va / 1000; }, 0) : L.reduce(function (s, p) { return s + p.w / 1000; }, 0); fator = somaNum > 0 ? val * div / somaNum : 0; }
      valor(row, 4, somaNum, NUM); valor(row, 5, div, NUM); valor(row, 6, fator, "0.000");
      formula(ctx, row, 7, "D" + l + "*F" + l + "/E" + l, somaNum * fator / div, NUM); row.getCell(8).value = txt(fonteFator[k]);
      corpo(row, N); l++;
    });
    var p1 = l - 1, tr = ws.getRow(l++); tr.getCell(1).value = "D"; tr.getCell(2).value = "DEMANDA PROVÁVEL"; formula(ctx, tr, 7, "SUM(G" + p0 + ":G" + p1 + ")", c.D, NUM); tr.font = { bold: true }; corpo(tr, N, cinza);
    ctx.demanda = { primeira: p0, ultima: p1, total: l - 1, D: c.D };
    l++;
    titSub(ws, l++, N, "Fornecimento e padrão de entrada");
    var en = dm.entrada, linhas = [["Carga instalada (kW)", dm.cargaInstalada_kW, NUM], ["Demanda provável do motor (kVA)", dm.demanda_kVA, NUM], ["Tipo de fornecimento", dm.tipo || "não verificado", null], ["Motivo", dm.motivoTipo, null]];
    if (en) linhas = linhas.concat([["Faixa", en.faixa + " (" + en.tabela + ")", null], ["Disjuntor da entrada (A)", en.disjuntor_A, INT], ["Condutor (mm²)", en.condutor_mm2, "0.0"], ["Eletroduto PVC (mm)", en.eletrodutoPVC_mm, INT], ["Aterramento Cu nu (mm²)", en.aterramento_mm2, "0.0"], ["Hastes", en.hastes, INT], ["Condutor de proteção (mm²)", en.pe_mm2, "0.0"]]);
    linhas.forEach(function (r) { var row = ws.getRow(l++); row.getCell(1).value = r[0]; ws.mergeCells(row.number, 1, row.number, 3); row.getCell(1).font = { bold: true }; var cc = row.getCell(4); ws.mergeCells(row.number, 4, row.number, 8); if (r[2]) { cc.value = r[1]; cc.numFmt = r[2]; cc.alignment = { horizontal: "left" }; } else cc.value = txt(r[1]); for (var i = 1; i <= 8; i++) row.getCell(i).border = thin(); });
    return ws;
  }
  function abaEletrodutos(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Eletrodutos e fiação"), T = TB(), N = 8, ECm = EC();
    larguras(ws, [26, 12, 12, 12, 16, 16, 14, 18]);
    var l = cabecalho(ws, "Eletrodutos e fiação", N, opc);
    titSub(ws, l++, N, "Eletrodutos (trechos iguais agrupados) — DN pelo número de condutores: " + T.OCUPACAO.fonte);
    var h = ws.getRow(l++); ["Circuitos", "Trechos", "Metros", "Condutores", "Seção maior (mm²)", "DN mínimo (ficha)", "DN no modelo", "Situação"].forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h);
    var tr = A.grafo && A.grafo.trechos ? A.grafo.trechos : {}, grupos = {}, ordem = [];
    Object.keys(A.eletrodutos).forEach(function (t) { var e = A.eletrodutos[t], k = [e.circuitos.join(","), e.condutores, e.secaoMaior, e.dnMinimo, e.dn, e.lotado ? 1 : 0].join("|"), g = grupos[k]; if (!g) { g = grupos[k] = { e: e, n: 0, m: 0 }; ordem.push(k); } g.n++; g.m += tr[t] ? tr[t].comprimento : 0; });
    var p0 = l;
    ordem.forEach(function (k) { var g = grupos[k], e = g.e, row = ws.getRow(l++); row.getCell(1).value = e.circuitos.join(", "); valor(row, 2, g.n, INT); valor(row, 3, g.m, NUM); valor(row, 4, e.condutores, INT); valor(row, 5, e.secaoMaior, "0.0"); row.getCell(6).value = e.dnMinimo == null ? "não cabe em DN 32" : e.dnMinimo; valor(row, 7, e.dn, INT); row.getCell(8).value = e.lotado ? "LOTADO" : "atende"; corpo(row, N, e.lotado ? vermelhoBg : null); });
    var p1 = l - 1, tt = ws.getRow(l++), totN = 0, totM = 0; ordem.forEach(function (k) { totN += grupos[k].n; totM += grupos[k].m; });
    tt.getCell(1).value = "TOTAL"; formula(ctx, tt, 2, "SUM(B" + p0 + ":B" + p1 + ")", totN, INT); formula(ctx, tt, 3, "SUM(C" + p0 + ":C" + p1 + ")", totM, NUM); tt.font = { bold: true }; corpo(tt, N, cinza);
    ctx.eletrodutos = { primeira: p0, ultima: p1, trechos: totN, metros: totM };
    l++;
    titSub(ws, l++, N, "Metros de eletroduto por DN (do modelo)");
    var h2 = ws.getRow(l++); ["DN (mm)", "Metros"].forEach(function (t, i) { h2.getCell(i + 1).value = t; }); cab(h2);
    var dns = {}; ordem.forEach(function (k) { var g = grupos[k]; dns[g.e.dn] = (dns[g.e.dn] || 0) + g.m; });
    Object.keys(dns).sort(function (a, b) { return a - b; }).forEach(function (dn) { var row = ws.getRow(l++); valor(row, 1, Number(dn), INT); formula(ctx, row, 2, "SUMIFS(C" + p0 + ":C" + p1 + ",G" + p0 + ":G" + p1 + ",A" + row.number + ")", dns[dn], NUM); corpo(row, 2); });
    l++;
    titSub(ws, l++, N, "Fiação — metros por seção e cor (inclui sobras nos pontos e no quadro; cores: " + ECm.CORES.fonte + ")");
    var cabos = ECm.cabos(A), com1kv = cabos.some(function (c) { return c.metros1kv > 0; }), nC = com1kv ? 6 : 5;   /* a coluna 0,6/1 kV só quando algum eletroduto foi marcado */
    var h3 = ws.getRow(l++); ["Seção (mm²)", "Cor", "Metros", "Dos quais estimados (m)", "Circuitos"].concat(com1kv ? ["Dos quais 0,6/1 kV (m)"] : []).forEach(function (t, i) { h3.getCell(i + 1).value = t; }); cab(h3);
    var f0 = l;
    cabos.forEach(function (c) { var row = ws.getRow(l++); valor(row, 1, c.secao, "0.0"); row.getCell(2).value = c.nome ? c.nome + " — " + c.cor : c.cor; valor(row, 3, c.metros, NUM); valor(row, 4, c.estimado, NUM); row.getCell(5).value = c.circuitos.join(", "); if (com1kv) valor(row, 6, c.metros1kv, NUM); corpo(row, nC, c.estimado > 0 ? alertaBg : null); });
    var f1 = l - 1, tc = ws.getRow(l++), totC = cabos.reduce(function (s, c) { return s + c.metros; }, 0);
    tc.getCell(1).value = "TOTAL"; formula(ctx, tc, 3, "SUM(C" + f0 + ":C" + f1 + ")", totC, NUM); tc.font = { bold: true }; corpo(tc, nC, cinza);
    ctx.fiacao = { primeira: f0, ultima: f1, total: totC };
    l++;
    titSub(ws, l++, N, "Total por seção (m)");
    var h4 = ws.getRow(l++); ["Seção (mm²)", "Metros"].forEach(function (t, i) { h4.getCell(i + 1).value = t; }); cab(h4);
    var porS = {}; cabos.forEach(function (c) { porS[c.secao] = (porS[c.secao] || 0) + c.metros; });
    Object.keys(porS).sort(function (a, b) { return a - b; }).forEach(function (S) { var row = ws.getRow(l++); valor(row, 1, Number(S), "0.0"); formula(ctx, row, 2, "SUMIFS(C" + f0 + ":C" + f1 + ",A" + f0 + ":A" + f1 + ",A" + row.number + ")", porS[S], NUM); corpo(row, 2); });
    return ws;
  }
  function abaMateriais(wb, A, mats, opc, ctx) {
    var ws = wb.addWorksheet("Lista de materiais"), N = 10;
    larguras(ws, [58, 8, 13, 14, 13, 30, 14, 14, 44, 38]);
    var l = cabecalho(ws, "Lista de materiais", N, opc);
    var h = ws.getRow(l++); ["Item", "Un.", "Quantidade", "Código SINAPI", "Situação", "Origem", "Preço unit. (R$)", "Total (R$)", "Fonte do preço", "Observação"].forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h);
    var p0 = l, semCodigo = 0, comPreco = 0;
    mats.forEach(function (m) {
      var row = ws.getRow(l); row.getCell(1).value = txt(m.item); row.getCell(1).alignment = { wrapText: true, vertical: "top" }; row.getCell(2).value = m.unidade; valor(row, 3, m.quantidade === null ? "a definir" : m.quantidade, NUM);
      row.getCell(4).value = m.codigo || "pendente"; row.getCell(5).value = m.situacao === "ok" ? "ok" : (m.situacao === "provisório" ? "provisório — cotar" : "PENDENTE"); row.getCell(6).value = txt(m.origem);
      if (fin(m.preco)) { valor(row, 7, m.preco, NUM); formula(ctx, row, 8, "C" + l + "*G" + l, m.quantidade * m.preco, NUM); comPreco++; } else { row.getCell(7).value = "-"; row.getCell(8).value = "-"; }
      row.getCell(9).value = txt(m.fontePreco); row.getCell(10).value = txt([m.observacao, m.motivo].filter(Boolean).join(" — ")); row.getCell(9).alignment = row.getCell(10).alignment = { wrapText: true, vertical: "top" };
      if (!m.codigo) semCodigo++;
      corpo(row, N, m.situacao === "pendente" ? vermelhoBg : (m.situacao === "provisório" ? amareloBg : null)); l++;
    });
    var p1 = l - 1;
    if (comPreco) { var tr = ws.getRow(l++); tr.getCell(1).value = "TOTAL com preço"; formula(ctx, tr, 8, "SUM(H" + p0 + ":H" + p1 + ")", mats.reduce(function (s, m) { return s + (fin(m.preco) ? m.quantidade * m.preco : 0); }, 0), NUM); tr.font = { bold: true }; corpo(tr, N, cinza); }
    l++;
    ws.mergeCells(l, 1, l, N);
    var n = ws.getCell(l, 1); n.value = "Código SINAPI MG 06/2026 conferido na base; item sem composição = PENDENTE (nunca inventado); \"provisório\" = composição de maior preço da mesma família, cotar com o fornecedor. O cabo é do projeto de circuitos; eletroduto, caixas, dispositivos e quadro vêm do modelo 3D: nada é cobrado duas vezes. Preço: o do Orçamento do modelo (esta planilha só traz preço quando informado).";
    n.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; n.alignment = { wrapText: true, vertical: "top" }; ws.getRow(l).height = 44;
    ctx.materiais = { primeira: p0, ultima: p1, linhas: mats.length, semCodigo: semCodigo };
    ws.views = [{ state: "frozen", ySplit: 5 }];
    return ws;
  }
  function abaPendencias(wb, pend, opc) {
    var ws = wb.addWorksheet("Pendências"), N = 4;
    larguras(ws, [6, 12, 110, 10]);
    var l = cabecalho(ws, "Pendências e itens sem fonte", N, opc);
    var h = ws.getRow(l++); ["Nº", "Gravidade", "Pendência", "Seção do memorial"].forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h);
    pend.forEach(function (p, i) { var row = ws.getRow(l++); valor(row, 1, i + 1, INT); row.getCell(2).value = p.nivel === "vermelho" ? "VERMELHO" : "amarelo"; row.getCell(3).value = txt(p.texto); row.getCell(3).alignment = { wrapText: true, vertical: "top" }; row.getCell(4).value = p.secao; corpo(row, N, p.nivel === "vermelho" ? vermelhoBg : alertaBg); if (p.nivel === "vermelho") row.getCell(2).font = { bold: true, color: { argb: vermelho } }; });
    if (!pend.length) ws.getRow(l).getCell(3).value = "Nenhuma pendência registrada.";
    return ws;
  }

  /* ==================================================================== MODO CASCATA — projeto importado do QiBuilder (18/12/2026)
   * A MESMA análise do memorial (js/qibdocs.js → QibDocs.analisar, A.cascata = true): vários quadros em cascata, demanda dos relatórios
   * do QiBuilder, curto-circuito com a Icc informada. A planilha LÊ: nenhuma conferência é refeita aqui com número próprio.
   * Abas: Quadro de cargas · Circuitos · Demanda · Alimentadores · Curto-circuito · Eletrodutos e fiação · Quantitativos · Pendências.
   * ⚠ "não conferido" nunca vira "atende": a célula leva o texto do memorial (EleMemorial.simQ). */
  function simP(v) { var M = EM(); return M && M.simQ ? M.simQ(v) : (v == null ? "não conferido" : (v ? "atende" : "NÃO atende")); }
  function fundoSit(v) { return v === false ? vermelhoBg : (v == null ? alertaBg : null); }
  function cabTab(ws, l, cols) { var h = ws.getRow(l); cols.forEach(function (t, i) { h.getCell(i + 1).value = t; }); cab(h); return l + 1; }
  function abaCargasQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Quadro de cargas"), N = 18;
    larguras(ws, [8, 7, 34, 10, 9, 12, 12, 8, 11, 11, 11, 9, 10, 9, 7, 9, 10, 44]);
    var l = cabecalho(ws, "Quadros de cargas (projeto importado do QiBuilder)", N, opc);
    ctx.cargas = {};
    A.quadros.forEach(function (Q) {
      titSub(ws, l++, N, "Quadro " + Q.nome + (Q.alimentadoPor ? " — alimentado pelo " + Q.alimentadoPor : " — raiz da cascata") + (Q.demanda ? " · demanda " + String(Q.demanda.totalKVA).replace(".", ",") + " kVA (QiBuilder)" : " · demanda PENDENTE"));
      l = cabTab(ws, l, ["Quadro", "Circ.", "Descrição", "Esquema", "Tensão (V)", "Potência (VA)", "Potência (W)", "Fases", "R (W)", "S (W)", "T (W)", "IB (A)", "Seção (mm²)", "Disj. (A)", "Curva", "Icn (kA)", "ΔV parc. (%)", "Observação do OrçaPRO"]);
      var p0 = l, s = { 6: 0, 7: 0, 9: 0, 10: 0, 11: 0 };
      Q.circuitos.forEach(function (c) {
        var row = ws.getRow(l++), er = c.problemas.some(function (p) { return p.nivel !== "aviso"; });
        row.getCell(1).value = Q.nome; row.getCell(2).value = String(c.numero); row.getCell(3).value = txt(c.nome + (c.reserva ? " (reserva)" : "")); row.getCell(4).value = c.esquema; valor(row, 5, c.tensaoV, INT);
        valor(row, 6, c.va, NUM); valor(row, 7, c.w, NUM); row.getCell(8).value = c.fases || "-"; valor(row, 9, c.R || 0, NUM); valor(row, 10, c.S || 0, NUM); valor(row, 11, c.T || 0, NUM);
        valor(row, 12, c.dim.ib, NUM); valor(row, 13, c.dim.secao, "0.0"); valor(row, 14, c.dim.In, INT); row.getCell(15).value = c.dim.curva || "-"; valor(row, 16, c.dim.icnKA, "0.0"); valor(row, 17, c.dim.dvParcial, NUM);
        row.getCell(18).value = txt(c.problemas.length ? c.problemas.map(function (p) { return p.texto; }).join(" ") : "sem observação");
        s[6] += c.va || 0; s[7] += c.w || 0; s[9] += c.R || 0; s[10] += c.S || 0; s[11] += c.T || 0;
        corpo(row, N, er ? vermelhoBg : (c.problemas.length ? alertaBg : null));
      });
      var p1 = l - 1, tr = ws.getRow(l++), mt = { 6: Q.total.va, 7: Q.total.w, 9: Q.total.R, 10: Q.total.S, 11: Q.total.T };
      tr.getCell(1).value = Q.nome; tr.getCell(3).value = "TOTAL " + Q.nome; tr.font = { bold: true };
      /* a soma da planilha só vira fórmula se bate com o total do motor (arredondamentos por linha) */
      [6, 7, 9, 10, 11].forEach(function (col) { var L = letra(col); if (Math.abs(s[col] - mt[col]) < 0.6) formula(ctx, tr, col, "SUM(" + L + p0 + ":" + L + p1 + ")", mt[col], NUM); else valor(tr, col, mt[col], NUM); });
      tr.getCell(18).value = "desequilíbrio entre fases " + String(Q.desequilibrioPct).replace(".", ",") + " %";
      corpo(tr, N, cinza); ctx.cargas[Q.nome] = { primeira: p0, ultima: p1, total: tr.number };
      l++;
    });
    ws.views = [{ state: "frozen", ySplit: 4 }];
    return ws;
  }
  function abaCircuitosQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Circuitos"), T = TB(), N = 16, i2v = String(T.COORD.i2.valor).replace(".", ",");
    larguras(ws, [8, 7, 34, 9, 8, 10, 8, 8, 12, 10, 10, 11, 11, 13, 12, 14]);
    var l = cabecalho(ws, "Dimensionamento circuito a circuito — conferência do OrçaPRO (" + T.n5410(T.COORD.item) + ")", N, opc);
    l = cabTab(ws, l, ["Quadro", "Circ.", "Descrição", "IB (A)", "In (A)", "Seção (mm²)", "Método", "Carreg.", "Iz tabela (A)", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + i2v + "·Iz", "ΔV parc. (%)", "ΔV ≤ limite"]);
    var p0 = l;
    A.quadros.forEach(function (Q) { Q.circuitos.forEach(function (c) {
      var row = ws.getRow(l), cp = c.dim.cap, k = c.conf;
      row.getCell(1).value = Q.nome; row.getCell(2).value = String(c.numero); row.getCell(3).value = txt(c.nome + (c.reserva ? " (reserva — sem carga definida, não conferido)" : ""));
      valor(row, 4, c.dim.ib, NUM); valor(row, 5, c.dim.In, INT); valor(row, 6, c.dim.secao, "0.0"); row.getCell(7).value = cp ? cp.ref : (c.dim.metodo || "-"); valor(row, 8, cp ? cp.n : null, INT);
      valor(row, 9, cp ? cp.izTabela : null, NUM); valor(row, 10, c.dim.fcaLido, NUM);
      if (cp) { var iz = cp.izTabela * cp.fca * cp.paralelos; if (Math.abs(iz - cp.iz) < 0.06) formula(ctx, row, 11, "I" + l + "*J" + l + (cp.paralelos > 1 ? "*" + cp.paralelos : ""), cp.iz, NUM); else valor(row, 11, cp.iz, NUM); } else valor(row, 11, null);
      row.getCell(12).value = simP(k.ibIn); row.getCell(13).value = simP(k.inIz); row.getCell(14).value = simP(k.i2); valor(row, 15, c.dim.dvParcial, NUM);
      row.getCell(16).value = c.alimentador ? "alimentador: sem limite aplicado" : simP(k.dv);
      var pior = c.reserva ? null : ([k.ibIn, k.inIz].concat(c.alimentador ? [] : [k.dv]).some(function (v) { return v === false; }) ? false : ([k.ibIn, k.inIz].some(function (v) { return v == null; }) ? null : true));
      corpo(row, N, c.reserva ? null : fundoSit(pior)); l++;
    }); });
    ctx.circuitos = { primeira: p0, ultima: l - 1 };
    l++; ws.mergeCells(l, 1, l, N);
    var nota = ws.getCell(l, 1);
    nota.value = txt("Iz = Iz(" + T.T36.item + " / " + T.T38.item + ") × FCA lido do QiBuilder × condutores em paralelo. " + T.COORD.texto + "; b) só conferida para disjuntor (" + T.COORD.i2.fonte + "). Limite de queda no circuito terminal: " + T.QUEDA.terminal_pct + " % (" + T.n5410(T.QUEDA.item) + "). \"não conferido\" = sem dado no arquivo ou sem valor conferido na tabela: não atesta nada.");
    nota.font = { italic: true, size: 9, color: { argb: "FF64748B" } }; nota.alignment = { wrapText: true, vertical: "top" }; ws.getRow(l).height = 54;
    ws.views = [{ state: "frozen", xSplit: 3, ySplit: 5 }];
    return ws;
  }
  function abaDemandaQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Demanda"), N = 5;
    larguras(ws, [10, 52, 16, 10, 16]);
    var l = cabecalho(ws, "Demanda — relatórios \"Cálculo da demanda\" do QiBuilder", N, opc);
    ctx.demanda = {};
    A.quadros.forEach(function (Q) {
      titSub(ws, l++, N, Q.nome + (Q.demanda ? " — fonte: " + Q.demanda.fonte : " — demanda PENDENTE (o arquivo não trouxe o relatório; não se usa a conta da CEMIG para residência)"));
      if (!Q.demanda) { var rp = ws.getRow(l++); rp.getCell(1).value = Q.nome; rp.getCell(2).value = "PENDENTE"; corpo(rp, N, vermelhoBg); l++; return; }
      l = cabTab(ws, l, ["Quadro", "Tipo de carga", "Instalada (kVA)", "FD (%)", "Demanda (kVA)"]);
      var p0 = l, soma = 0;
      Q.demanda.linhas.forEach(function (x) { var row = ws.getRow(l); row.getCell(1).value = Q.nome; row.getCell(2).value = txt(x.tipo); valor(row, 3, x.instaladaKVA, NUM); valor(row, 4, x.fdPct, NUM);
        /* a demanda da linha como fórmula só quando instalada × FD bate com o relatório (o QiBuilder arredonda) */
        if (Math.abs(x.instaladaKVA * x.fdPct / 100 - x.demandaKVA) < 0.011) formula(ctx, row, 5, "ROUND(C" + l + "*D" + l + "/100,2)", x.demandaKVA, NUM); else valor(row, 5, x.demandaKVA, NUM);
        soma += x.demandaKVA; corpo(row, N); l++; });
      var tr = ws.getRow(l++); tr.getCell(1).value = Q.nome; tr.getCell(2).value = "TOTAL (relatório)"; tr.font = { bold: true };
      if (Q.demanda.linhas.length && Math.abs(soma - Q.demanda.totalKVA) < 0.011) formula(ctx, tr, 5, "SUM(E" + p0 + ":E" + (l - 2) + ")", Q.demanda.totalKVA, NUM); else valor(tr, 5, Q.demanda.totalKVA, NUM);
      corpo(tr, N, cinza); ctx.demanda[Q.nome] = Q.demanda.totalKVA; l++;
    });
    return ws;
  }
  function abaAlimQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Alimentadores"), T = TB(), N = 15, i2v = String(T.COORD.i2.valor).replace(".", ",");
    larguras(ws, [12, 16, 10, 11, 13, 20, 12, 10, 12, 10, 10, 12, 12, 13, 11]);
    var l = cabecalho(ws, "Alimentadores dos quadros em cascata (conferidos pela demanda)", N, opc);
    l = cabTab(ws, l, ["Quadro alimentado", "Sai de", "Esquema", "Seção (mm²)", "Comprimento (m)", "Disjuntor", "Demanda (kVA)", "IB (A)", "Método", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + i2v + "·Iz", "ΔV parc. (%)"]);
    A.quadros.forEach(function (Q) {
      var a = Q.alimentador; if (!a) return;
      var row = ws.getRow(l++), cp = a.cap;
      row.getCell(1).value = Q.nome; row.getCell(2).value = a.de; row.getCell(3).value = a.esquema; valor(row, 4, a.secao, "0.0"); valor(row, 5, a.comprimento, NUM); row.getCell(6).value = txt(a.disjuntor.nome || "-");
      valor(row, 7, Q.demanda ? Q.demanda.totalKVA : "PENDENTE", NUM); valor(row, 8, a.ib, NUM); row.getCell(9).value = cp ? cp.ref + ", " + cp.n + " carreg." : "-"; valor(row, 10, a.fcaLido, NUM); valor(row, 11, cp ? cp.iz : null, NUM);
      row.getCell(12).value = simP(a.conf.ibIn); row.getCell(13).value = simP(a.conf.inIz); row.getCell(14).value = simP(a.conf.i2); valor(row, 15, a.dvParcial, NUM);
      corpo(row, N, fundoSit([a.conf.ibIn, a.conf.inIz].some(function (v) { return v === false; }) ? false : ([a.conf.ibIn, a.conf.inIz].some(function (v) { return v == null; }) ? null : true)));
    });
    return ws;
  }
  function abaCurtoQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Curto-circuito"), N = 8, C = A.curto, T = TB();
    larguras(ws, [22, 26, 14, 14, 16, 14, 14, 44]);
    var l = cabecalho(ws, "Curto-circuito, capacidade de interrupção e seletividade", N, opc);
    if (!C) { ws.getRow(l).getCell(1).value = "Curto-circuito não calculado (motor js/qibeletrica.js não carregou): NÃO CONFERIDO."; return ws; }
    var r0 = ws.getRow(l++); r0.getCell(1).value = "Icc presumida no ponto de entrega (kA)"; ws.mergeCells(r0.number, 1, r0.number, 3); r0.getCell(1).font = { bold: true };
    if (C.icc0kA == null) { r0.getCell(4).value = "NÃO INFORMADA — capacidade de interrupção NÃO CONFERIDA (sem valor padrão)"; ws.mergeCells(r0.number, 4, r0.number, N); corpo(r0, N, vermelhoBg); }
    else { valor(r0, 4, C.icc0kA, NUM); r0.getCell(5).value = "VL = " + C.VL + " V; Zs = " + String(Math.round(C.Zs * 1e5) / 100).replace(".", ",") + " mΩ"; corpo(r0, 5); }
    l++;
    titSub(ws, l++, N, "Icc por quadro — Icc máx = c · VL / (√3 · √(Zs² + ΣR²)), c = " + (C.cMax || 1) + " (IEC 60909-0), reatância do cabo desprezada (lado seguro); r: " + T.FONTES.LAPP);
    l = cabTab(ws, l, ["Quadro", "Alimentado por", "Seção (mm²)", "Comprimento (m)", "R20 trecho (mΩ)", "Icc máx (kA)", "Icc trifásica a 70 °C (informativa) (kA)", "Observação"]);
    C.quadros.forEach(function (q) { var row = ws.getRow(l++); row.getCell(1).value = q.nome; row.getCell(2).value = q.pai; valor(row, 3, q.trecho.S || null, "0.0"); valor(row, 4, q.trecho.L || null, NUM); valor(row, 5, Math.round(q.trecho.Rmin * 1e6) / 1000, NUM3);
      valor(row, 6, q.iccMaxKA == null ? "não calculada" : r2(q.iccMaxKA), NUM); valor(row, 7, q.iccTrif70KA == null ? "não calculada" : r2(q.iccTrif70KA), NUM); row.getCell(8).value = txt(q.trecho.nota || ""); corpo(row, N, q.iccMaxKA == null ? alertaBg : null); });
    l++;
    titSub(ws, l++, N, "Capacidade de interrupção (Icn ≥ Icc máx no ponto, " + T.n5410("5.3.5.5.1") + ")");
    l = cabTab(ws, l, ["Onde", "Dispositivo", "In (A)", "Icn (kA)", "Icc máx (kA)", "Situação"]);
    C.dispositivos.forEach(function (d) { var row = ws.getRow(l++); row.getCell(1).value = d.onde; row.getCell(2).value = d.o; valor(row, 3, d.In, INT); valor(row, 4, d.capKA, "0.0"); valor(row, 5, d.iccKA == null ? null : r2(d.iccKA), NUM); row.getCell(6).value = simP(d.ok); corpo(row, 6, fundoSit(d.ok)); });
    l++;
    titSub(ws, l++, N, "Seletividade amperimétrica básica (condição necessária, não suficiente; a completa pede as curvas do fabricante)");
    l = cabTab(ws, l, ["Quadro", "Disjuntor de montante", "In montante (A)", "Maior a jusante", "In (A)", "Situação"]);
    C.seletividade.forEach(function (x) { var row = ws.getRow(l++); row.getCell(1).value = x.quadro; row.getCell(2).value = txt(x.montante || "-"); valor(row, 3, x.inMontante, INT); row.getCell(4).value = x.maiorJusante.nome; valor(row, 5, x.maiorJusante.In, INT); row.getCell(6).value = simP(x.ok); corpo(row, 6, fundoSit(x.ok)); });
    ctx.curto = { dispositivos: C.dispositivos.length, icc0: C.icc0kA };
    return ws;
  }
  function abaFiacaoQ(wb, A, opc, ctx) {
    var ws = wb.addWorksheet("Eletrodutos e fiação"), N = 6, O = A.ocupacao || {}, CB = A.cabos || {}, T = TB();
    larguras(ws, [12, 10, 34, 16, 16, 16]);
    var l = cabecalho(ws, "Eletrodutos (ocupação) e cabos", N, opc);
    titSub(ws, l++, N, "Ocupação dos eletrodutos de PVC — DN mínimo pelo número de condutores: " + T.OCUPACAO.fonte);
    [["Com fiação roteada", O.n], ["Atendem o DN mínimo", O.ok], ["Abaixo do mínimo", arr(O.ruim).length], ["Fora da ficha (não conferidos)", O.fora], ["Sem fiação roteada (não conferidos)", O.semFio]].forEach(function (x) {
      var row = ws.getRow(l++); row.getCell(1).value = x[0]; ws.mergeCells(row.number, 1, row.number, 3); valor(row, 4, O.conferido ? x[1] : "não conferido", INT); corpo(row, 4); });
    arr(O.ruim).forEach(function (t) { var row = ws.getRow(l++); row.getCell(1).value = txt(t); ws.mergeCells(row.number, 1, row.number, N); corpo(row, N, vermelhoBg); });
    l++;
    titSub(ws, l++, N, "Cabos por seção — medido nos condutos do projeto, ESTIMADO nos pontos sem eletroduto (critério RA), alimentadores pelo comprimento do QiBuilder");
    l = cabTab(ws, l, ["Seção (mm²)", "Medido (m)", "Estimado (m)", "Alimentadores (m)", "Total (m)"]);
    var p0 = l, ks = Object.keys(CB.porSecao || {}).map(Number).sort(function (a, b) { return a - b; });
    ks.forEach(function (k) { var x = CB.porSecao[k], row = ws.getRow(l); valor(row, 1, k, "0.0"); valor(row, 2, r2(x.medido), NUM); valor(row, 3, r2(x.estimado), NUM); valor(row, 4, r2(x.alimentadores), NUM);
      formula(ctx, row, 5, "B" + l + "+C" + l + "+D" + l, r2(x.medido) + r2(x.estimado) + r2(x.alimentadores), NUM); corpo(row, 5, x.estimado > 0 ? alertaBg : null); l++; });
    var tt = ws.getRow(l++); tt.getCell(1).value = "TOTAL"; tt.font = { bold: true };
    [2, 3, 4, 5].forEach(function (col) { var L = letra(col), s = 0; ks.forEach(function (k) { var x = CB.porSecao[k]; s += col === 2 ? r2(x.medido) : (col === 3 ? r2(x.estimado) : (col === 4 ? r2(x.alimentadores) : r2(x.medido) + r2(x.estimado) + r2(x.alimentadores))); }); formula(ctx, tt, col, "SUM(" + L + p0 + ":" + L + (l - 2) + ")", s, NUM); });
    corpo(tt, 5, cinza); ctx.fiacao = { total: CB.medido + CB.estimado + CB.alimentadores };
    l++;
    titSub(ws, l++, N, "Cabo por circuito (terminais)");
    l = cabTab(ws, l, ["Quadro", "Circ.", "Descrição", "Seção (mm²)", "Medido (m)", "Estimado (m)"]);
    A.circuitos.forEach(function (c) { if (!c.cabo) return; var row = ws.getRow(l++); row.getCell(1).value = c.quadro; row.getCell(2).value = String(c.numero); row.getCell(3).value = txt(c.nome); valor(row, 4, c.dim.secao, "0.0"); valor(row, 5, c.cabo.medido, NUM); valor(row, 6, c.cabo.estimado, NUM); corpo(row, N, c.cabo.estimado > 0 ? alertaBg : null); });
    return ws;
  }
  function abaQuantQ(wb, A, opc) {
    var ws = wb.addWorksheet("Quantitativos"), N = 4, Q = A.quantitativos || {};
    larguras(ws, [26, 70, 14, 10]);
    var l = cabecalho(ws, "Quantitativos do projeto (medidos no traçado, sem perdas)", N, opc);
    l = cabTab(ws, l, ["Grupo", "Item", "Quantidade", "Unidade"]);
    var nomes = { luminarias: "Luminárias", tomadas: "Tomadas e força", comandos: "Interruptores e comandos", caixas: "Caixas de passagem", eletrodutos: "Eletrodutos", eletrocalhas: "Eletrocalhas", acessoriosEletrocalha: "Acessórios de eletrocalha" };
    Object.keys(nomes).forEach(function (g) { var m = Q[g] || {}; Object.keys(m).sort().forEach(function (k) { var row = ws.getRow(l++); row.getCell(1).value = nomes[g]; row.getCell(2).value = txt(k); valor(row, 3, r2(m[k]), /^eletro(dutos|calhas)$/.test(g) ? NUM : INT); row.getCell(4).value = /^eletro(dutos|calhas)$/.test(g) ? "m" : "un"; corpo(row, N); }); });
    l++; ws.mergeCells(l, 1, l, N); ws.getCell(l, 1).value = "Códigos SINAPI: no orçamento do modelo, depois de \"Colocar no modelo\" (nenhum código é atribuído aqui — nunca inventado). Cabos: aba \"Eletrodutos e fiação\".";
    ws.getCell(l, 1).font = { italic: true, size: 9, color: { argb: "FF64748B" } };
    return ws;
  }
  function gerarCascata(A, opc) {
    if (!A || !A.ok || !arr(A.circuitos).length) return { ok: false, motivo: A && A.motivo ? A.motivo : "Sem circuitos no projeto importado.", workbook: null, abas: [], avisos: [], formulas: 0 };
    var ExcelJS = opc.ExcelJS || xl(), M = EM();
    if (!ExcelJS) return { ok: false, motivo: "Biblioteca ExcelJS indisponível.", workbook: null, abas: [], avisos: [], formulas: 0 };
    var wb = new ExcelJS.Workbook(), ctx = { formulas: 0 }, avisos = [];
    wb.creator = "OrçaPRO — ElePlanilhas"; wb.created = new Date();
    var pend = M.pendencias(A, opc);
    abaCargasQ(wb, A, opc, ctx); abaCircuitosQ(wb, A, opc, ctx); abaDemandaQ(wb, A, opc, ctx); abaAlimQ(wb, A, opc, ctx); abaCurtoQ(wb, A, opc, ctx); abaFiacaoQ(wb, A, opc, ctx); abaQuantQ(wb, A, opc); abaPendencias(wb, pend, opc);
    return { ok: true, workbook: wb, abas: wb.worksheets.map(function (w) { return w.name; }), avisos: avisos, formulas: ctx.formulas, materiais: [], pendencias: pend, detalhes: ctx };
  }

  /* ------------------------------------------------------------------ GERAR */
  function gerar(A, opc) {
    opc = opc || {};
    /* ⚠ projeto importado do QiBuilder (quadros em cascata): as abas do modo cascata, a mesma análise do memorial */
    if (A && A.cascata) return gerarCascata(A, opc);
    if (!A || !A.ok || !arr(A.circuitos).length) return { ok: false, motivo: A && A.motivo ? A.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes das planilhas.", workbook: null, abas: [], avisos: [], formulas: 0 };
    var ExcelJS = opc.ExcelJS || xl(), M = EM();
    if (!ExcelJS) return { ok: false, motivo: "Biblioteca ExcelJS indisponível.", workbook: null, abas: [], avisos: [], formulas: 0 };
    var wb = new ExcelJS.Workbook(), ctx = { formulas: 0 }, avisos = [], mats = opc.materiais || materiais(A, opc);
    wb.creator = "OrçaPRO — ElePlanilhas"; wb.created = new Date();
    var o2 = {}; Object.keys(opc).forEach(function (k) { o2[k] = opc[k]; }); o2.materiais = mats;
    var pend = M.pendencias(A, o2);
    abaCargas(wb, A, opc, ctx); abaCircuitos(wb, A, opc, ctx); abaDemanda(wb, A, opc, ctx); abaEletrodutos(wb, A, opc, ctx); abaMateriais(wb, A, mats, opc, ctx); abaPendencias(wb, pend, opc);
    if (ctx.materiais.semCodigo) avisos.push(ctx.materiais.semCodigo + " linha(s) da lista de materiais sem código SINAPI (pendente).");
    return { ok: true, workbook: wb, abas: wb.worksheets.map(function (w) { return w.name; }), avisos: avisos, formulas: ctx.formulas, materiais: mats, pendencias: pend, detalhes: ctx };
  }
  function escrever(A, opc) {
    var g = gerar(A, opc);
    if (!g.ok) return Promise.reject(new Error(g.motivo));
    return g.workbook.xlsx.writeBuffer();
  }

  var ElePlanilhas = { VERSAO: 1, gerar: gerar, escrever: escrever, materiais: materiais, _xl: xl };
  global.ElePlanilhas = ElePlanilhas;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePlanilhas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
