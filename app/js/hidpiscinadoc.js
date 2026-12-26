/* =====================================================================
 * hidpiscinadoc.js — PISCINA: DOCUMENTOS (motor PURO, ES5; Node gera HTML/SVG/planilha). Frente PISCINA, 18/10/2026.
 *
 *   HidPiscinaDoc.memorial(rede, info)      → { ok, titulo, html }   memorial de cálculo parametrizado (fonte em cada número)
 *   HidPiscinaDoc.manual(rede, info)        → { ok, titulo, html }   manual de operação e manutenção da piscina
 *   HidPiscinaDoc.quantitativo(estado, avaliarFam, rede) → { linhas[], avisos[] }   equipamentos, dispositivos, tubos,
 *        conexões (do BimInst.qto), vala; SINAPI só a conferida (dados-fonte/hidro/piscina/sinapi-piscina.json) — o resto PENDENTE
 *   HidPiscinaDoc.planilha(rede, quant, ExcelJS) → Promise<Buffer> (.xlsx formatado: cálculo, verificações, quantitativo, pendências)
 *   HidPiscinaDoc.pranchas(estado, rede, opcoes) → { ok, folhas[], avisos[] }   no FORMATO das folhas do js/hidpranchas.js
 *        (RA: carimbo e penas do Padrão): planta da piscina, casa de máquinas, cortes, isométrico, detalhes
 *   HidPiscinaDoc.secoes(rede) → os blocos que o "Gerar documentos" das outras frentes acrescenta (gancho em js/hidpiscinaui.js)
 *
 * `rede` = o resultado do HidPiscinaRede.gerar (traz o dimensionamento final em rede.dim, a casa, os dispositivos e as linhas).
 * ⚠ Nenhum número de norma aqui: os textos citam o que o motor calculou e a fonte que ele guardou. Os números escritos são
 *   DIAGRAMAÇÃO (mm de papel, escala, letra) dentro dos blocos hid:geometria.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function HP() { return dep("HidPiscina", "./hidpiscina.js"); }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function HPR() { return dep("HidPranchas", "./hidpranchas.js"); }
  function DADOS() { return dep("HidPiscinaDados", "./hidpiscinadados.js") || { sinapi: { itens: [] } }; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fx(v, c) { if (v == null || !isFinite(v)) return "—"; var m = Math.pow(10, c); return (Math.round(v * m) / m).toFixed(c).replace(".", ","); }   // hid:ok casas decimais (base 10)
  function f2(v) { return fx(v, 2); }
  function f1(v) { return fx(v, 1); }
  var NOME_SIS = { pisc_succao: "Sucção", pisc_retorno: "Retorno", pisc_hidro: "Hidromassagem", pisc_aquec: "Aquecimento", pisc_dreno: "Dreno e descarte", pisc_reposicao: "Reposição de água potável", pluvial: "Saída do descarte (pluvial)", esgoto: "Saída do descarte (esgoto)" };
  var STATUS = { atende: "atende", nao_atende: "NÃO ATENDE", pendente: "pendente" };
  function hoje() { var d = new Date(); return ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear(); }   // hid:ok formatação de data

  /* ======================================================= HTML comum */
  var CSS = "body{font-family:Arial,Helvetica,sans-serif;color:#1d2733;margin:28px auto;max-width:980px;font-size:13px;line-height:1.45}" +
    "h1{font-size:21px;margin:0 0 4px}h2{font-size:15.5px;margin:22px 0 6px;border-bottom:2px solid #0f2740;padding-bottom:3px}h3{font-size:13.5px;margin:14px 0 4px}" +
    "table{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:12px}th,td{border:1px solid #c9d2dc;padding:4px 6px;vertical-align:top;text-align:left}" +
    "th{background:#eef2f7}td.n{text-align:right;white-space:nowrap}.pend{color:#a3352b}.ok{color:#1b6e37}.nao{color:#a3352b;font-weight:700}" +
    ".muted{color:#5b6775}.capa{border:1px solid #c9d2dc;padding:10px 14px;border-radius:6px;background:#fafbfd}.tag{display:inline-block;padding:1px 6px;border-radius:4px;background:#eef2f7;font-size:11px}";
  function pagina(titulo, corpo) { return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + esc(titulo) + "</title><style>" + CSS + "</style></head><body>" + corpo + "</body></html>"; }
  function tabela(cab, linhas, nCols) {
    return "<table><thead><tr>" + cab.map(function (c, i) { return "<th" + (nCols && nCols.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      linhas.map(function (l) { return "<tr>" + l.map(function (c, i) { return "<td" + (nCols && nCols.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + (c && c.html != null ? c.html : esc(c)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function cabecalho(rede, info, tipo) {
    info = info || {}; var d = rede.dim || {}, P = d.piscina || {}, o = info.obra || {}, em = info.empresa || {}, rs = info.responsavel || {};
    return "<div class=\"capa\"><h1>" + esc(tipo) + " — " + esc(P.nome || "Piscina") + "</h1>" +
      "<div class=\"muted\">" + esc(o.nome || "Obra") + (o.endereco ? " · " + esc(o.endereco) : "") + (o.cliente ? " · " + esc(o.cliente) : "") + "</div>" +
      "<div>" + (em.nome ? esc(em.nome) + " · " : "") + (rs.nome ? "Responsável técnico: " + esc(rs.nome) + (rs.crea ? " (CREA " + esc(rs.crea) + ")" : "") + " · " : "") + "Revisão " + esc(info.revisao || "R00") + " · " + esc(info.data || hoje()) + "</div>" +
      "<div style=\"margin-top:6px\">Situação do cálculo: <b class=\"" + (d.status === "atende" ? "ok" : (d.status === "nao_atende" ? "nao" : "pend")) + "\">" + esc(STATUS[d.status] || d.status || "—") + "</b>" +
      (d.status !== "atende" ? " <span class=\"muted\">— com pendência ou verificação a conferir, este documento NÃO afirma atendimento (ver o item Pendências)</span>" : "") + "</div></div>";
  }

  /* ======================================================= MEMORIAL */
  function normasTabela(d) {
    return tabela(["Tabela usada", "Documento", "Página / tabela", "Fonte"], arr(d.normas).map(function (n) {
      var tipo = n.tipo === "primaria" ? "primária" : "secundária";
      if (n.exemplarLicenciado === false) tipo += " — conferido em exemplar de terceiro; a RA precisa do exemplar próprio";
      return [n.titulo || n.chave, n.doc || n.norma, [n.pagina, n.tabela].filter(Boolean).join(" · "), tipo];
    }));
  }
  function memorial(rede, info) {
    if (!rede || !rede.dim || !rede.dim.ok) return { ok: false, motivo: "Lance o projeto da piscina primeiro (o dimensionamento não fechou)." };
    var d = rede.dim, P = d.piscina, h = cabecalho(rede, info, "Memorial de cálculo da piscina");
    h += "<h2>1. Objeto e premissas</h2>" + tabela(["Item", "Valor"], [
      ["Contorno", P.origem === "desenhado" ? "desenhado no OrçaPRO" : "do modelo arquitetônico (" + P.origem + ")"],
      ["Uso (NBR 10339, 4.2.1)", d.vazao && d.vazao.uso], ["Dimensões (eixo principal)", f2(P.comprimento) + " × " + f2(P.largura) + " m"],
      ["Área da superfície da água", f2(P.area) + " m²"], ["Profundidade da água (rasa → funda)", f2(P.profRasa) + " → " + f2(P.profFunda) + " m (média " + f2(P.profMedia) + " m)"],
      ["Volume", f2(P.volume) + " m³"], ["Cota da borda / do nível da água", f2(P.yBorda) + " / " + f2(P.yAgua) + " m"]]);
    h += "<h2>2. Normas e fontes</h2><p class=\"muted\">Cada número do cálculo vem de uma destas tabelas (dados-fonte/hidro/normas/piscina.json). Fonte secundária = manual de fabricante; o RT confere.</p>" + normasTabela(d);
    h += "<h2>3. Memória de cálculo</h2>" + tabela(["Grandeza", "Cálculo", "Valor", "Un.", "Fonte"], arr(d.memoria).map(function (m) { return [m.rotulo, m.formula, m.valor, m.unidade, m.fonte]; }), [2]);
    var lin = arr(rede.linhas);
    h += "<h2>4. Tubulações (PVC soldável, NBR 5648)</h2>" + tabela(["Linha", "Sistema", "Conjunto", "Q (m³/h)", "DN", "L (m)", "Trechos", "Joelhos", "Tês"], lin.map(function (l) {
      return [l.id.replace(/^[^-]*-/, ""), NOME_SIS[l.sistema] || l.sistema, l.conjunto === "succao" ? "sucção" : "recalque", f2(l.Q), l.dn, f2(l.L), l.trechos, l.pecas.joelho_90, num(l.pecas.te90_passagem_direta, 0) + num(l.pecas.te90_saida_lado, 0)];
    }), [3, 4, 5, 6, 7, 8]);   // hid:ok apresentação (índice de coluna, fatia de lista)
    var eq = d.equipamentos || {}, eqL = [];
    function linEq(nome, e, extra) { if (e) eqL.push([nome, e.fabricante + " " + e.codigo, extra || "", e.fonte]); }
    linEq("Filtro de areia", eq.filtro, eq.filtro ? "área " + f2(eq.filtro.area) + " m²; taxa " + f1(eq.filtro.taxa) + " m³/h/m²" : "");
    linEq("Motobomba de recirculação", eq.bomba, eq.bomba && eq.bomba.op ? "ponto " + f2(eq.bomba.op.Q) + " m³/h × " + f2(eq.bomba.op.H) + " mca; " + f2(num(eq.bomba.norm.potencia_cv, null)) + " cv" : "");
    linEq("Motobomba da hidromassagem", eq.bombaHidro, eq.bombaHidro && eq.bombaHidro.op ? "ponto " + f2(eq.bombaHidro.op.Q) + " m³/h × " + f2(eq.bombaHidro.op.H) + " mca" : "");
    linEq("Coadeira", eq.coadeira, eq.coadeira ? "vazão máx. " + f2(eq.coadeira.norm.vazao_max_m3h) + " m³/h" : "");
    linEq("Ralo de fundo", eq.ralo, eq.ralo ? "vazão máx. " + f2(eq.ralo.norm.vazao_max_m3h) + " m³/h (0,5 m/s nas aberturas)" : "");
    linEq("Dispositivo de aspiração", eq.aspiracao, ""); linEq("Dispositivo de retorno", eq.retorno, "");
    if (d.hidro && d.hidro.bocal) linEq("Bocal de hidromassagem", d.hidro.bocal, d.hidro.bocais + " un × " + f2(d.hidro.q_bocal) + " m³/h");
    if (d.aquecimento && d.aquecimento.solar && d.aquecimento.solar.placa) linEq("Placa coletora solar", d.aquecimento.solar.placa, d.aquecimento.solar.nPlacas + " placa(s); " + f2(d.aquecimento.solar.areaColetores) + " m² de coletor");
    if (d.aquecimento && d.aquecimento.bombaCalor) linEq("Bomba de calor", d.aquecimento.bombaCalor, f1(num(d.aquecimento.bombaCalor.norm.capacidade_kw, null)) + " kW");
    if (rede.aquecimento && rede.aquecimento.escolha) linEq("Motobomba do aquecimento solar", rede.aquecimento.escolha, rede.aquecimento.escolha.op ? "ponto " + f2(rede.aquecimento.escolha.op.Q) + " m³/h × " + f2(rede.aquecimento.escolha.op.H) + " mca (desnível " + f2(rede.aquecimento.estimativa.estatica) + " m)" : "");
    h += "<h2>5. Equipamentos e dispositivos (catálogo do fabricante, com página)</h2>" + tabela(["Função", "Produto", "Dados", "Fonte"], eqL);
    var es = d.estimativa || {};
    h += "<h2>6. Altura manométrica e NPSH (com os comprimentos e conexões traçados)</h2>" + tabela(["Parcela", "Valor (mca)"], [
      ["Sucção (pior ramo)", f2(es.hs)], ["Recalque (bomba → filtro → retornos)", f2(es.hr)], ["Filtro sujo (na iminência da lavagem)", f2(es.filtro)], ["Válvula seletora", f2(es.seletora)],
      ["Saída no bocal de retorno (v²/2g)", f2(es.bocal)], ["Desnível estático (circuito fechado)", f2(es.estatica)], [{ html: "<b>Altura manométrica total</b>" }, { html: "<b>" + f2(es.amt) + "</b>" }]], [1]) +
      tabela(["Trecho", "Q (m³/h)", "DN", "L (m)", "L eq. (m)", "v (m/s)", "h_f (mca)"], arr(es.detalhe).map(function (x) { return [x.papel, f2(x.Q), x.dn, f2(x.L), f2(x.Leq), f2(x.v), f2(x.hf)]; }), [1, 2, 3, 4, 5, 6]);   // hid:ok apresentação (índice de coluna, fatia de lista)
    if (d.npsh) h += tabela(["NPSH", "Valor"], [["Pressão atmosférica (m)", f2(d.npsh.hAtm)], ["Pressão de vapor (m)", f2(d.npsh.hVapor)], ["Desnível água → bomba (+ = afogada)", f2(d.npsh.desnivel)], ["Perda na sucção (m)", f2(d.npsh.hfSuccao)], [{ html: "<b>NPSH disponível</b>" }, { html: "<b>" + f2(d.npsh.disp) + " m</b>" }], ["NPSH requerido", d.npsh.req != null ? f2(d.npsh.req) + " m" : "não publicado em tabela pelo fabricante"]], [1]) + (d.npsh.obs ? "<p class=\"pend\">" + esc(d.npsh.obs) + "</p>" : "");
    h += "<h2>7. Verificações</h2>" + tabela(["Verificação", "Valor", "Limite", "Un.", "Situação", "Fonte"], arr(rede.verificacoes).map(function (v) {
      return [v.nome, v.valor, v.limite, v.unidade, { html: "<b class=\"" + (v.status === "atende" ? "ok" : (v.status === "nao_atende" ? "nao" : "pend")) + "\">" + esc(STATUS[v.status] || v.status) + "</b>" + (v.obs ? "<div class=\"muted\">" + esc(v.obs) + "</div>" : "") }, v.fonte];
    }));
    h += "<h2>8. Decisões de projeto (declaradas)</h2><ul>" + arr(rede.decisoes).map(function (x) { return "<li>" + esc(x.texto) + "</li>"; }).join("") + "</ul>";
    var C = rede.casa || {}, cm = d.casaMaquinas || {};
    h += "<h2>9. Casa de máquinas</h2>" + tabela(["Item", "Valor"], [["Dimensões internas (C × L × pé-direito)", f2(C.C) + " × " + f2(C.L) + " × " + f2(C.H) + " m"], ["Nível", C.nivel === "afogada" ? "enterrada — bomba abaixo do nível da água (afogada)" : "na superfície — bomba acima do nível da água"], ["Piso (cota)", f2(C.yPiso) + " m"], ["Alçapão de acesso", f2(C.alcapao) + " m"], ["Posição", C.origem === "usuario" ? "definida pelo projetista (arrastada no modelo)" : "o melhor lugar calculado pelo OrçaPRO"]]) +
      "<ul>" + arr(cm.requisitos).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul><p class=\"muted\">" + esc(cm.fonte || "") + "</p>";
    h += "<h2>10. Pendências (o que falta para o RT fechar)</h2>" + (arr(rede.pendencias).length ? "<ul>" + arr(rede.pendencias).map(function (p) { return "<li class=\"pend\"><span class=\"tag\">" + esc(p.chave) + "</span> " + esc(p.motivo) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>") +
      (arr(rede.avisos).length ? "<h3>Avisos</h3><ul>" + arr(rede.avisos).map(function (a) { return "<li>" + esc(a.texto) + "</li>"; }).join("") + "</ul>" : "");
    return { ok: true, titulo: "Memorial de cálculo da piscina", html: pagina("Memorial de cálculo da piscina", h) };
  }

  /* ======================================================= MANUAL DE OPERAÇÃO E MANUTENÇÃO */
  /* a qualidade da água (NBR 10818:2016) pela tabela — sem a tabela, o manual diz que falta (nunca um número de cabeça) */
  function qualidadeAgua() {
    var N = global.HidNormas || (typeof require === "function" ? (function () { try { return require("./hidnormas.js"); } catch (e) { return null; } })() : null);
    var L = N && N.linhas ? N.linhas("pisc.qualidade_agua") : null;
    if (!L || !L.length) return null;
    var v = {}; L.forEach(function (x) { v[x.parametro] = Number(x.valor); });
    var f = N.fonte("pisc.qualidade_agua") || {};
    return { ph: [v.ph_min, v.ph_max], cloro: [v.cloro_livre_min, v.cloro_livre_max], lavapes: v.cloro_lavapes_min, fonte: (f.norma || "") + (f.edicao ? ":" + f.edicao : "") + (f.tabela ? ", " + f.tabela : "") };
  }
  function manual(rede, info) {
    if (!rede || !rede.dim || !rede.dim.ok) return { ok: false, motivo: "Lance o projeto da piscina primeiro." };
    var d = rede.dim, P = d.piscina, eq = d.equipamentos || {}, h = cabecalho(rede, info, "Manual de operação e manutenção da piscina");
    var filt = d.vazao || {}, bomba = eq.bomba, fil = eq.filtro, QA = qualidadeAgua();
    h += "<h2>1. O sistema instalado</h2><ul>" +
      "<li>Volume: <b>" + f2(P.volume) + " m³</b>; recirculação de projeto <b>" + f2(filt.Q_m3h) + " m³/h</b> — a água inteira passa pelo filtro em até <b>" + f1(filt.t_max_h) + " h</b> (NBR 10339:2018, 5.4.4.14, Tabela 4).</li>" +
      (fil ? "<li>Filtro de areia " + esc(fil.fabricante + " " + fil.codigo) + " com válvula seletora (" + esc(fil.fonte) + ").</li>" : "") +
      (bomba ? "<li>Motobomba " + esc(bomba.fabricante + " " + bomba.codigo) + " com pré-filtro (cesto) na casa de máquinas.</li>" : "") +
      "<li>Sucção: " + arr(rede.dispositivos).filter(function (x) { return x.tipo === "coadeira"; }).length + " coadeira(s), " + arr(rede.dispositivos).filter(function (x) { return x.tipo === "ralo"; }).length + " ralo(s) de fundo com grelha antiaprisionamento e " + arr(rede.dispositivos).filter(function (x) { return x.tipo === "aspiracao"; }).length + " dispositivo(s) de aspiração; retorno por " + arr(rede.dispositivos).filter(function (x) { return x.tipo === "retorno"; }).length + " bocal(is).</li>" +
      (d.hidro ? "<li>Hidromassagem: " + d.hidro.bocais + " bocais com bomba própria, ligada pelo botão pneumático na borda.</li>" : "") +
      (d.aquecimento ? "<li>Aquecimento: " + esc(d.aquecimento.tipo === "solar" ? "solar (placas coletoras) com bomba própria" : (d.aquecimento.tipo === "bomba_calor" ? "bomba de calor" : d.aquecimento.tipo)) + "; água a " + f1(d.aquecimento.tAgua) + " °C.</li>" : "") + "</ul>";
    h += "<h2>2. Rotina diária</h2><ol><li>Ligar a filtração (seletora em <b>FILTRAR</b>) pelo tempo do item 1 — com a piscina em uso, sempre ligada.</li><li>Recolher as folhas da superfície (peneira) e esvaziar o cesto das coadeiras.</li>" +
      (QA ? "<li>Medir o pH e o cloro livre (kit) e anotar no livro de registro (item 6): <b>pH de " + f1(QA.ph[0]) + " a " + f1(QA.ph[1]) + "</b> e <b>cloro livre de " + f1(QA.cloro[0]) + " a " + f1(QA.cloro[1]) + " mg/L</b>" + (QA.lavapes ? "; lava-pés com no mínimo " + f1(QA.lavapes) + " mg/L" : "") + " (" + esc(QA.fonte) + ").</li>" : "<li>Medir pH e cloro livre (kit) e anotar no livro de registro (item 6) — os limites da NBR 10818 não estão carregados (ver Pendências).</li>") + "<li>Conferir se o botão de emergência está desobstruído e visível.</li></ol>";
    h += "<h2>3. Válvula seletora — quando usar cada posição</h2>" + tabela(["Posição", "Para quê", "Como"], [
      ["FILTRAR", "operação normal", "bomba ligada; a água passa pela areia e volta pelos retornos"],
      ["RETROLAVAR", "limpar a areia", "com a bomba DESLIGADA, mude a posição; ligue até a água sair limpa no visor de lavagem; o descarte vai para a rede indicada no projeto" + (rede.dim.decisoes.some(function (x) { return x.id === "pisc.filtro_sujo"; }) ? " — faça quando a diferença entre os manômetros chegar ao valor do fabricante (ver memorial)" : "")],
      ["ENXAGUAR", "assentar a areia depois da retrolavagem", "1 a 2 minutos, depois volte para FILTRAR (conforme o manual do filtro)"],
      ["DRENAR", "aspirar sujeira pesada ou baixar o nível", "a água aspirada vai ao descarte sem passar pela areia"],
      ["RECIRCULAR", "circular sem filtrar (tratamento de choque)", "a água não passa pela areia"],
      ["FECHADO", "manutenção da bomba", "nunca ligue a bomba nesta posição"]]) + "<p class=\"muted\">⚠ Nunca mude a posição da seletora com a bomba ligada. Os tempos e a sequência exatos são os do manual do fabricante do filtro.</p>";
    h += "<h2>4. Aspiração do fundo</h2><ol><li>Encher a mangueira de água e encaixá-la no dispositivo de aspiração (a tampa fecha sozinha ao retirar).</li><li>Fechar os registros das outras sucções no barrilete da casa de máquinas e deixar só a aspiração aberta.</li><li>Aspirar devagar; ao terminar, reabrir os registros na posição de operação (todos abertos).</li></ol>" +
      (arr(rede.pendencias).some(function (p) { return p.chave === "pisc.fab.mangueira_aspiracao"; }) ? "<p class=\"pend\">O alcance da mangueira não foi publicado pelo fabricante: confira na obra se o aspirador alcança todo o fundo.</p>" : "");
    h += "<h2>5. Manutenção periódica</h2>" + tabela(["Quando", "O quê"], [
      ["Semanal", "limpar o cesto do pré-filtro da bomba (bomba desligada, registros fechados); escovar paredes e fundo; aspirar"],
      ["Na diferença de pressão do fabricante", "retrolavar o filtro e enxaguar"],
      ["Mensal", "alcalinidade e dureza cálcica (NBR 10339, 6 h); conferir vazamentos no barrilete e na casa de máquinas; testar o botão de emergência"],
      ["Trimestral", "ácido cianúrico (recomendação da NBR 10339); conferir o ralo do piso da casa de máquinas"],
      ["Na periodicidade do fabricante", "trocar as tampas/grelhas antiaprisionamento dos ralos (o fabricante indica a troca periódica); trocar a areia do filtro"],
      ["Anual", "revisar motores, quadro de comando, DR e aterramento (NBR 5410); programa de manutenção pela NBR 5674"]]);
    h += "<h2>6. Livro de registro (NBR 10339:2018, seção 6 h)</h2><p>Manter um livro com: volume dos tanques; número de banhistas simultâneos; vazão pelos filtros; anotação diária de banhistas, temperatura da água (e do ar, se coberta), limpidez, pH e desinfetante; mensal de alcalinidade e dureza; anormalidades; análises microbiológicas pela NBR 10818. (Piscina residencial: a anotação diária é recomendada, não exigida.)</p>";
    h += "<h2>7. Casa de máquinas e produtos químicos (NBR 10339:2018, 6.1.2 e 6.2; 5.2.1 h)</h2><ul><li>Manter trancada; acesso só de pessoa autorizada.</li><li>Não armazenar produto químico que não esteja em uso; guardar em compartimento separado, em estrados ou prateleiras, nunca no piso, nas embalagens originais.</li><li>Nunca misturar produtos; diluir sempre o produto na água (nunca a água no produto); não fumar perto dos produtos.</li><li>Em vazamento: limpar e ventilar na hora. Manter as FISPQ e os manuais dos equipamentos.</li><li>O ralo do piso tem de escoar: casa enterrada inunda.</li></ul>";
    h += "<h2>8. Segurança</h2><ul><li>Nunca tirar as grelhas dos ralos com a bomba ligada; grelha quebrada = piscina interditada até a troca.</li><li>Nunca nadar com capa de proteção ou térmica sobre a água.</li><li>O botão de emergência desliga toda a circulação: mostre a todos onde fica.</li><li>Equipamento elétrico só com DR e aterramento (NBR 5410).</li></ul>";
    if (d.hidro) h += "<h2>9. Hidromassagem</h2><ul><li>Liga e desliga pelo botão pneumático na borda (sem eletricidade junto da água).</li><li>Não ligar com o nível da água abaixo dos bocais nem com a grelha da sucção obstruída.</li><li>Cada bocal tem a sua entrada de ar: mantenha-a desobstruída.</li></ul>";
    if (d.aquecimento) h += "<h2>10. Aquecimento</h2><ul>" + (d.aquecimento.tipo === "solar" ? "<li>A bomba do aquecimento liga pelo controlador (sol nas placas mais quente que a água). Registros da derivação abertos; o by-pass fica parcialmente fechado conforme o ajuste do instalador.</li><li>Lave as placas com água; inspecione vazamentos depois de granizo.</li>" : "<li>Siga o manual da bomba de calor: vazão mínima pelo aparelho, by-pass e registros da derivação.</li>") + "<li>Use a capa térmica à noite: a evaporação é a maior perda de calor.</li></ul>";
    h += "<h2>Pendências deste projeto</h2>" + (arr(rede.pendencias).length ? "<ul>" + arr(rede.pendencias).map(function (p) { return "<li class=\"pend\">" + esc(p.motivo) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
    return { ok: true, titulo: "Manual de operação e manutenção da piscina", html: pagina("Manual de operação e manutenção da piscina", h) };
  }

  /* ======================================================= QUANTITATIVO */
  function sinapiDe(chave) { var s = arr(DADOS().sinapi && DADOS().sinapi.itens).filter(function (x) { return x.chave === chave; })[0]; return s || null; }
  function quantitativo(estado, avaliarFam, rede) {
    var out = { linhas: [], avisos: [] }, B = BI();
    function add(grupo, descricao, un, q, sin, fonte, obs) { out.linhas.push({ grupo: grupo, descricao: descricao, unidade: un, quantidade: q, codigo: sin ? sin.codigo : "", sinapi: sin ? sin.descricao : "", status: sin ? "SINAPI " + (DADOS().sinapi.mes || "") : "pendente", fonte: fonte || "", obs: obs || "" }); }
    var pid = rede && rede.geometria ? rede.geometria.id : null, fams = arr(estado && estado.familias).filter(function (f) { return pid && String(f.id).indexOf(pid + "-") === 0; });
    var grupos = {};
    fams.forEach(function (f) { var k = f.famId + "|" + txt(f.inst && f.inst.Produto); (grupos[k] = grupos[k] || { f: f, n: 0 }).n++; });
    var FAM = dep("HidPiscinaFam", "./hidpiscinafam.js");
    Object.keys(grupos).forEach(function (k) {
      var g = grupos[k], fa = FAM && FAM.porId(g.f.famId), nome = fa ? fa.nome : g.f.famId, prod = txt(g.f.inst && g.f.inst.Produto);
      var sin = null;
      if (g.f.famId === "hid-pisc-coletor") sin = sinapiDe("coletor_laje");
      if (g.f.famId === "hid-pisc-registro") { var dn = num(g.f.inst && g.f.inst.DN, 0); sin = sinapiDe("registro_esfera_soldavel_" + dn); }
      if (g.f.famId === "hid-pisc-coletor" && sin) {
        /* a composição é de coletor de 1,5 m² "ou área equivalente": a quantidade vai pela ÁREA */
        var aTot = 0; fams.forEach(function (f) { if (f.famId === "hid-pisc-coletor") aTot += num(f.inst.Largura, 0) * num(f.inst.Profundidade, 0); });
        var aSin = num((/(\d+,\d+) M2/.exec(sin.descricao) || [])[1] ? String((/(\d+,\d+) M2/.exec(sin.descricao) || [])[1]).replace(",", ".") : null, null);
        var area = rede.dim && rede.dim.aquecimento && rede.dim.aquecimento.solar ? rede.dim.aquecimento.solar.areaColetores : aTot;
        add("Aquecimento", nome + (prod ? " — " + prod : ""), sin.unidade, aSin ? Math.ceil(area / aSin - 1e-9) : g.n, sin, txt(g.f.inst && g.f.inst.Fonte), "composição por placa de " + (aSin ? f2(aSin) : "—") + " m² 'ou área equivalente': quantidade = área de coletor do cálculo ÷ área da composição");   // hid:ok tolerância de arredondamento
        return;
      }
      add(/bomba|filtro|casa|quadro|caixa-descarte|poco/.test(g.f.famId) ? "Equipamentos e casa de máquinas" : "Dispositivos do tanque", nome + (prod ? " — " + prod : ""), "un", g.n, sin, txt(g.f.inst && g.f.inst.Fonte), sin ? "" : "sem composição SINAPI deste produto — cotação do fornecedor");
    });
    var q = null; try { q = B && B.qto ? B.qto(estado, avaliarFam) : null; } catch (e) { q = null; out.avisos.push("quantitativo do modelo: " + e.message); }
    var Lvala = 0;
    if (q) {
      arr(q.tubos).filter(function (t) { return /^pisc_/.test(t.sistema); }).forEach(function (t) {
        Lvala += num(t.metros, 0);
        add("Tubulação", "Tubo PVC soldável DN " + t.dn + " — " + (NOME_SIS[t.sistema] || t.sistema), "m", Math.round(num(t.quantidade, 0) * 100) / 100, t.sinapi && t.sinapi.status === "ok" ? { codigo: t.sinapi.codigo, descricao: t.sinapi.descricao } : null, "modelo (BimInst)", t.sinapi && t.sinapi.status !== "ok" ? t.sinapi.motivo : "aplicação SINAPI 'reservação (barrilete)'");   // hid:ok 2 casas
      });
      arr(q.conexoes).filter(function (c) { return /^pisc_/.test(c.sistema); }).forEach(function (c) {
        add("Conexões", c.nome + " PVC soldável DN " + c.dn + (c.dn2 ? " × " + c.dn2 : "") + " — " + (NOME_SIS[c.sistema] || c.sistema), "un", c.n, c.sinapi && c.sinapi.status === "ok" ? { codigo: c.sinapi.codigo, descricao: c.sinapi.descricao } : null, "modelo (BimInst)", c.sinapi && c.sinapi.status !== "ok" ? c.sinapi.motivo : "");
      });
    }
    /* a ESPERA da saída da caixa receptora do descarte (rede pluvial ou de esgoto, frente C 19/10/2026): tubo da rede, não de PVC soldável */
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (!pid || String(t.id) !== pid + "-saida-descarte") return;
      add("Tubulação", "Tubo DN " + t.dn + " — saída da caixa receptora do descarte (espera para a rede " + (t.sistema === "esgoto" ? "de esgoto" : "pluvial") + ")", "m", Math.round(num(t.comprimento, 0) * 100) / 100, null, "modelo (BimInst)", "liga na rede da obra; composição SINAPI pela rede escolhida");   // hid:ok 2 casas
    });
    /* VALA: os tubos enterrados (fora da casa de máquinas) — largura × profundidade de DESENHO, declaradas */
    var GV = { largura: 0.40, profundidade: 0.60 };   // hid:ok vala de referência (40 × 60 cm): critério do projetista; o volume real é da execução
    var enterr = 0; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { if (/^pisc_/.test(t.sistema) && Math.max(t.p1.y, t.p2.y) < num(rede.geometria && rede.geometria.yBorda, 0) && Math.abs(t.p1.y - t.p2.y) < 1e-6) enterr += num(t.comprimento, 0); });   // hid:ok tolerância
    if (enterr > 0) {
      var vol = Math.round(enterr * GV.largura * GV.profundidade * 100) / 100;   // hid:ok 2 casas
      add("Serviços", "Escavação manual de vala para os tubos da piscina (" + f2(enterr) + " m × " + f2(GV.largura) + " × " + f2(GV.profundidade) + " m)", "m³", vol, sinapiDe("escavacao_vala"), "comprimento horizontal enterrado do modelo", "seção de vala de referência (critério do projetista) — ajustar à execução");
      add("Serviços", "Reaterro manual da vala", "m³", vol, sinapiDe("reaterro_vala"), "idem", "descontar o volume dos tubos na execução");
    }
    return out;
  }

  /* ======================================================= PLANILHA .xlsx */
  function planilha(rede, quant, ExcelJS) {
    var X = ExcelJS || global.ExcelJS || dep("ExcelJS", "exceljs");
    if (!X) return Promise.reject(new Error("ExcelJS não carregado"));
    var wb = new X.Workbook(), d = rede.dim || {};
    /* hid:geometria-inicio — APRESENTAÇÃO da planilha (larguras de coluna, cores): não é norma */
    var AZUL = "FF0F2740", BR = "FFFFFFFF";
    function aba(nome, cab, linhas, larg) {
      var ws = wb.addWorksheet(nome); ws.addRow(cab);
      var h = ws.getRow(1); h.font = { bold: true, color: { argb: BR } }; h.eachCell(function (c) { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: AZUL } }; c.alignment = { wrapText: true, vertical: "middle" }; });
      linhas.forEach(function (l) { var r = ws.addRow(l); r.alignment = { wrapText: true, vertical: "top" }; });
      (larg || []).forEach(function (w, i) { ws.getColumn(i + 1).width = w; });
      ws.views = [{ state: "frozen", ySplit: 1 }];
      return ws;
    }
    aba("Cálculo", ["Grandeza", "Cálculo", "Valor", "Unidade", "Fonte"], arr(d.memoria).map(function (m) { return [m.rotulo, m.formula, m.valor, m.unidade, m.fonte]; }), [34, 60, 14, 10, 60]);
    aba("Linhas", ["Linha", "Sistema", "Q (m³/h)", "DN", "L (m)", "Joelhos", "Tês"], arr(rede.linhas).map(function (l) { return [l.id, NOME_SIS[l.sistema] || l.sistema, l.Q, l.dn, l.L, l.pecas.joelho_90, num(l.pecas.te90_passagem_direta, 0) + num(l.pecas.te90_saida_lado, 0)]; }), [22, 18, 10, 8, 10, 10, 8]);
    aba("Verificações", ["Verificação", "Valor", "Limite", "Unidade", "Situação", "Fonte"], arr(rede.verificacoes).map(function (v) { return [v.nome, v.valor, v.limite, v.unidade, STATUS[v.status] || v.status, v.fonte]; }), [60, 12, 20, 10, 14, 70]);
    var wq = aba("Quantitativo", ["Grupo", "Descrição", "Un.", "Quantidade", "SINAPI", "Descrição SINAPI", "Situação", "Fonte", "Observação"], arr(quant && quant.linhas).map(function (l) { return [l.grupo, l.descricao, l.unidade, l.quantidade, l.codigo, l.sinapi, l.status, l.fonte, l.obs]; }), [22, 60, 6, 12, 10, 60, 16, 40, 50]);
    wq.getColumn(4).numFmt = "#,##0.00";
    aba("Pendências", ["Chave", "O que falta"], arr(rede.pendencias).map(function (p) { return [p.chave, p.motivo]; }), [34, 120]);
    /* hid:geometria-fim */
    return wb.xlsx.writeBuffer();
  }

  /* ======================================================= PRANCHAS (formato do js/hidpranchas.js) */
  /* hid:geometria-inicio — DIAGRAMAÇÃO da prancha: mm de papel, escalas candidatas, tamanhos de letra e símbolo. Nenhuma norma. */
  var K = { formato: "A1", escalas: [20, 25, 50, 75, 100, 125, 150, 200], margem: 12, hTitulo: 5, hTexto: 2.5, hRot: 2.0, hTab: 2.2, rDisp: 1.4, tabLin: 4.2,
            cores: { pisc_succao: "#00838F", pisc_retorno: "#29B6F6", pisc_hidro: "#7E57C2", pisc_aquec: "#EF6C00", pisc_dreno: "#8D6E63", pisc_reposicao: "#1565C0" }, pena: 0.35, penaFina: 0.18, isoAng: 30 };
  var SIGLA_DISP = { coadeira: "CO", aspiracao: "AS", retorno: "RE", ralo: "RF", hidro: "HI", succao_hidro: "SH", refletor: "IL" };
  function estiloP() {
    var H = HPR(), A = AP(), E = H && H.estilo ? H.estilo() : (A ? A.estilo() : null); if (!E) return null;
    Object.keys(K.cores).forEach(function (s) { var PS = H.PSC && H.PSC.cor; E.camadas["PISC-" + s] = { mm: K.pena, dash: null, cor: (PS && PS[s]) || K.cores[s] }; });   /* as MESMAS cores próprias da PIS-04 em todas as folhas PIS */
    E.camadas["PISC-AGUA"] = { mm: K.penaFina, dash: "4 2", cor: "#1E6FD9" };
    return E;
  }
  function caixaDe(pts) { var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; pts.forEach(function (p) { b.x0 = Math.min(b.x0, p[0]); b.y0 = Math.min(b.y0, p[1]); b.x1 = Math.max(b.x1, p[0]); b.y1 = Math.max(b.y1, p[1]); }); return b; }
  /* escala que cabe: o maior denominador da lista em que o desenho (m) cabe na janela (mm) */
  function escalaQueCabe(wM, hM, wMm, hMm) { for (var i = 0; i < K.escalas.length; i++) { var e = K.escalas[i]; if (wM * 1000 / e <= wMm && hM * 1000 / e <= hMm) return e; } return K.escalas[K.escalas.length - 1]; }
  function Janela(b, jan, esc) { this.b = b; this.j = jan; this.e = esc; this.k = 1000 / esc; var wM = (b.x1 - b.x0) * this.k, hM = (b.y1 - b.y0) * this.k; this.ox = jan.x + (jan.w - wM) / 2; this.oy = jan.y + (jan.h - hM) / 2; }
  Janela.prototype.p = function (u, v) { return [this.ox + (u - this.b.x0) * this.k, this.oy + (v - this.b.y0) * this.k]; };
  function tituloVista(D, x, y, t, esc) { D.texto(x, y, t, K.hTitulo, { cor: "#000" }); if (esc) D.texto(x, y + K.hTitulo + 1.5, "ESCALA 1:" + esc, K.hTexto); }
  /* corta o texto da célula pela LARGURA MEDIDA (não por contagem de letras): o texto de uma coluna nunca entra na vizinha (17/11/2026: sobreposição = 0) */
  function cortarTxt(s, w, h) { s = txt(s); var A0 = AP(); while (s.length > 4 && A0 && A0.largTexto && A0.largTexto(s, h) > w) s = s.slice(0, -1); return s; }   // hid:ok 4 = mínimo de letras
  function tabelaP(D, x, y, cab, linhas, larg) {
    var lh = K.tabLin, W = larg.reduce(function (a, b) { return a + b; }, 0), yy = y;
    D.ret(x, yy, W, lh, "HID-TABELA"); var xx = x; cab.forEach(function (c, i) { D.texto(xx + 1, yy + lh - 1.2, c, K.hTab); xx += larg[i]; }); yy += lh;
    linhas.forEach(function (l) { D.ret(x, yy, W, lh, "HID-TABELA"); var x2 = x; l.forEach(function (c, i) { D.texto(x2 + 1, yy + lh - 1.2, cortarTxt(c, larg[i] - 1.5, K.hTab), K.hTab); x2 += larg[i]; }); yy += lh; });
    return yy;
  }
  /* a moldura das folhas HID (margem esquerda de 25 mm, a do arquivamento) */
  function geoPis(P, formato) { var H = HPR(), f = H && H._int && H._int.geoHid; return f ? f(P, formato) : P.geometria(formato, "paisagem", "RA"); }
  /* hid:geometria-fim */

  /* O QUE FALTA CONFIRMAR da piscina: não vai escrito na prancha; aparece na janela Gerar pranchas e no memorial (seções 7 e 10) */
  function confirmar(rede) {
    if (!rede || !rede.ok) return [];
    var out = arr(rede.pendencias).map(function (p) { return "Piscina: " + txt(p.motivo); });
    /* linha sem caminho livre sai em L direto e pode cruzar o tanque: quem emite a folha tem de saber antes */
    var fr = arr(rede.falhasRota).map(function (f) { return txt(f.nome); });
    if (fr.length) out.push("Piscina: sem espaço para contornar o tanque, " + (fr.length > 1 ? "estas linhas saíram em linha reta e podem cruzá-lo" : "esta linha saiu em linha reta e pode cruzá-lo") + ": " + fr.join("; ") + ". Afaste a casa de máquinas da piscina e lance de novo.");
    arr(rede.verificacoes).forEach(function (v) { if (v.status === "nao_atende") out.push("Piscina, não atende: " + txt(v.nome) + " (" + txt(v.valor) + " " + txt(v.unidade) + "; limite " + txt(v.limite) + ")"); });
    var np = arr(rede.verificacoes).filter(function (v) { return v.status === "pendente"; }).map(function (v) { return txt(v.nome); });
    if (np.length) out.push("Piscina, sem dado para verificar: " + np.join("; "));
    return out;
  }

  function pranchas(estado, rede, opcoes) {
    opcoes = opcoes || {};
    var A = AP(), P = PR(), E = estiloP(), avisos = [];
    if (!A || !P || !E || !rede || !rede.ok) return { ok: false, folhas: [], avisos: ["Motores de prancha não carregados ou projeto da piscina não lançado."] };
    var g = rede.geometria, d = rede.dim, pid = g.id, cm = rede.cm, casa = rede.casa;
    var linhaDe = {}; arr(rede.ops).forEach(function (o) { if (o && o.op === "trecho" && o.piscLinha) linhaDe[o.id] = o.piscLinha; });   /* o estado não guarda a marca da linha: vem do lote */
    var trs = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return /^pisc_/.test(t.sistema); }).map(function (t) { var c = JSON.parse(JSON.stringify(t)); c.piscLinha = linhaDe[t.id] || null; return c; });
    var fams = arr(estado && estado.familias).filter(function (f) { return String(f.id).indexOf(pid + "-") === 0; });
    var formato = opcoes.formato || K.formato, geo = geoPis(P, formato), ar = geo.area;
    var defs = [], prefixo = (opcoes.prefixo || "PIS").toUpperCase(), rev = opcoes.revisao || "R00", data = opcoes.data || hoje();
    /* o MESMO desenho das folhas HID: letra regular, cota em vermelho, camada no SVG e rótulo que procura o lugar livre (resolverRotulos, no fim da folha) */
    function novaFolha(id, titulo) { var Hn = HPR()._int, D = Hn.marcarCamadas(new A.Desenho(E, [])); D._area = ar; defs.push({ id: id, titulo: titulo, D: D, escala: "INDICADA", chk: { tubos: [], cotas: [], pecas: [] } }); return defs[defs.length - 1]; }
    function cantoCasa(lx, lz) { var c = Math.cos(cm.rotY), s = Math.sin(cm.rotY); return { x: cm.x + lx * c + lz * s, z: cm.z - lx * s + lz * c }; }
    function contornoCasa(m) { var hc = casa.C / 2 + m, hl = casa.L / 2 + m; return [cantoCasa(-hc, -hl), cantoCasa(hc, -hl), cantoCasa(hc, hl), cantoCasa(-hc, hl)]; }

    /* ⚠ 26/12/2026 — AS FOLHAS DA PISCINA SEGUEM O PADRÃO DAS HID (casa de referência gerada dentro do sistema). O que havia: a folha da casa de máquinas saía EM BRANCO (o traço era passado
       como objeto e o SVG ficava malformado), as paredes do terreno atravessavam a moldura, os textos caíam sobre os tubos e a folha 05 levava verificações e pendências escritas na prancha
       (decisão do RT da RA: isso fica no memorial e na janela Gerar pranchas). Agora: 4 folhas (planta; casa de máquinas em planta e corte; cortes e detalhes; perspectiva), título, cotas,
       tabelas e letra do gerador hidro, tubo com o diâmetro REAL na escala e a peça desenhada pela geometria do modelo. */
    var HPi = HPR() && HPR()._int, H2 = HPR();
    if (!HPi || !HPi.tituloVistaRv || !HPi.marcarCamadas) return { ok: false, folhas: [], avisos: ["Gerador de pranchas hidro não carregado: folhas da piscina não geradas."] };
    /* hid:geometria-inicio */
    var K3 = { escalas: [10, 20, 25, 50, 75, 100, 125, 150, 200], escalasDet: [5, 10, 20, 25, 50], tituloK: 0.6, folgaVista: 34, alcanceArq: 1.5, alcanceTubo: 4, ep: 0.2, epCasa: 0.12, dMinTubo: 0.9, hRot: 3, hPeq: 2.6,
      agua: "#e6f4fc", parede: "#ececec", offCota: 9, tab: { tit: 7.2, cab: 7, lin: 6.2, hTit: 3.4, hCab: 2.8, hLin: 2.7 } };
    var col = { x: geo.coluna.x + 4, y: ar.y, w: geo.coluna.w - 8 };
    function cam3(s) { return H2.PSC.camada[s] || "HID-SIMBOLO"; }
    function cor3(s) { return H2.PSC.cor[s] || "#000"; }
    /* recorta o segmento na janela j {x,y,w,h}; null = fora */
    function recorta(a, b, j) {
      var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1], p = [-dx, dx, -dy, dy], q = [a[0] - j.x, j.x + j.w - a[0], a[1] - j.y, j.y + j.h - a[1]];
      for (var i = 0; i < 4; i++) { if (Math.abs(p[i]) < 1e-12) { if (q[i] < 0) return null; continue; } var t = q[i] / p[i]; if (p[i] < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
      return t0 < t1 ? [[a[0] + dx * t0, a[1] + dy * t0], [a[0] + dx * t1, a[1] + dy * t1]] : null;
    }
    /* o tubo com o diâmetro real na escala da vista (nunca menor que 0,9 mm); de topo = círculo */
    /* na quina (outro trecho da mesma rede sai daqui em outra direção) o tubo avança meio diâmetro: sem isso o joelho saía com um dente */
    function quina(t, p) { var o = p === t.p1 ? t.p2 : t.p1, u = [o.x - p.x, o.y - p.y, o.z - p.z], lu = Math.hypot(u[0], u[1], u[2]) || 1; return trs.some(function (q) { if (q === t || q.sistema !== t.sistema) return false; return [[q.p1, q.p2], [q.p2, q.p1]].some(function (w) { if (Math.hypot(w[0].x - p.x, w[0].y - p.y, w[0].z - p.z) > 0.005) return false; var v = [w[1].x - p.x, w[1].y - p.y, w[1].z - p.z], lv = Math.hypot(v[0], v[1], v[2]) || 1; return Math.abs(u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / lu / lv < 0.9; }); }); }
    function trecho(F, t, a, e, j, k) {
      var r = recorta(a, e, j); if (!r) return null; var m = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.01; };
      tubo(F, r[0], r[1], t, k, m(r[0], a) && quina(t, t.p1), m(r[1], e) && quina(t, t.p2)); return r;
    }
    function tubo(F, a, e, t, k, qa, qe) {
      var D = F.D, d2 = Math.max(num(t.dn, 50) / 1000 * k, K3.dMinTubo) / 2, L = Math.hypot(e[0] - a[0], e[1] - a[1]), pts = [], i;
      if (L < 0.1) { for (i = 0; i < 20; i++) pts.push([a[0] + d2 * Math.cos(i * Math.PI / 10), a[1] + d2 * Math.sin(i * Math.PI / 10)]); F.chk.pecas.push([a[0] - d2, a[1] - d2, a[0] + d2, a[1] + d2]); }
      else { var nx = -(e[1] - a[1]) / L * d2, ny = (e[0] - a[0]) / L * d2; if (qa) a = [a[0] - ny, a[1] + nx]; if (qe) e = [e[0] + ny, e[1] - nx]; pts = [[a[0] + nx, a[1] + ny], [e[0] + nx, e[1] + ny], [e[0] - nx, e[1] - ny], [a[0] - nx, a[1] - ny]]; F.chk.tubos.push([a[0], a[1], e[0], e[1]]); F.chk.pecas.push(caixaL([[Math.min(a[0], e[0]) - (Math.abs(nx) > Math.abs(ny) ? d2 : 0), Math.min(a[1], e[1]) - (Math.abs(ny) > Math.abs(nx) ? d2 : 0)], [Math.max(a[0], e[0]) + (Math.abs(nx) > Math.abs(ny) ? d2 : 0), Math.max(a[1], e[1]) + (Math.abs(ny) > Math.abs(nx) ? d2 : 0)]])); }
      HPi.poliCheio(D, pts, cor3(t.sistema), "#000", 0.09, cam3(t.sistema));
    }
    function caixaL(pts) { var b = caixaDe(pts); return [b.x0, b.y0, b.x1, b.y1]; }
    /* as linhas da peça do modelo vistas de `viewer` (sem o avaliador de famílias, quem chama desenha o símbolo); devolve a caixa em papel */
    function peca(F, f, viewer, proj, j) {
      var ls = []; try { ls = typeof opcoes.avaliarFam === "function" ? HPi.linhasLoucas(estado, opcoes.avaliarFam, viewer, function (q) { return q.id === f.id; }) : []; } catch (e) { ls = []; }
      var todos = [], segs = [];
      ls.forEach(function (sg) { for (var i = 0; i + 1 < sg.length; i++) { var s = recorta(proj(sg[i][0], sg[i][1], sg[i][2]), proj(sg[i + 1][0], sg[i + 1][1], sg[i + 1][2]), j); if (s) { segs.push(s); todos.push(s[0], s[1]); } } });
      if (!todos.length) return null;
      segs.forEach(function (s) { F.D.linha(s[0][0], s[0][1], s[1][0], s[1][1], "HID-CONEXAO"); });
      var c = caixaL(todos); F.chk.pecas.push(c); return c;
    }
    function simbolo(F, p) { F.D.circ(p[0], p[1], K.rDisp, "HID-SIMBOLO"); var c = [p[0] - K.rDisp, p[1] - K.rDisp, p[0] + K.rDisp, p[1] + K.rDisp]; F.chk.pecas.push(c); return c; }
    /* nome ao lado da peça: anda sozinho para o lugar livre mais perto, com linha de chamada saindo da peça */
    function nome(F, c, s, h, cor) { h = h || K3.hRot; F.D.texto(c[2] + 1.2, c[1] - 0.6, s, h, { evitar: true, alvo: [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2], cor: cor }); }
    /* ⚠ 26/12/2026: o nome e as medidas do tanque são UM bloco. Linha por linha, com o posicionador, cada uma ia para um lado e ganhava linha de chamada, como se fosse nome de peça.
       O bloco inteiro procura, dentro do contorno, o lugar livre de tubo e de peça mais perto do centro; não achando, fica no centro. */
    function bloco(F, linhas, poli, centro, h0) {
      var b = caixaDe(poli), h = K3.hRot, w = 0, passo = h * 1.7, i;
      linhas.forEach(function (s, k) { w = Math.max(w, s.length * (k ? h : h0) * 0.62); });   // hid:ok largura média da letra regular
      var ht = h0 + (linhas.length - 1) * passo, obst = F.chk.pecas.slice(), melhor = null;
      function naPoli(x, y) { var c = false; for (var a = 0, z = poli.length - 1; a < poli.length; z = a++) if ((poli[a][1] > y) !== (poli[z][1] > y) && x < (poli[z][0] - poli[a][0]) * (y - poli[a][1]) / (poli[z][1] - poli[a][1]) + poli[a][0]) c = !c; return c; }
      for (var y = b.y0 + 1; y + ht <= b.y1 - 1; y += 1) for (var x = b.x0 + 1; x + w <= b.x1 - 1; x += 1) {
        var d = Math.hypot(x + w / 2 - centro[0], y + ht / 2 - centro[1]); if (melhor && d >= melhor.d) continue;
        if (![[x, y], [x + w, y], [x + w, y + ht], [x, y + ht]].every(function (q) { return naPoli(q[0], q[1]); })) continue;
        if (obst.some(function (o) { return o[0] < x + w + 1 && o[2] > x - 1 && o[1] < y + ht + 1 && o[3] > y - 1; })) continue;
        melhor = { x: x, y: y, d: d };
      }
      var cx = melhor ? melhor.x + w / 2 : centro[0], y0 = melhor ? melhor.y + h0 : centro[1];
      for (i = 0; i < linhas.length; i++) F.D.texto(cx, y0 + i * passo, linhas[i], i ? h : h0, { al: "C", evitar: !melhor });
      return !!melhor;
    }
    /* cadeia de cotas em mm de papel; pts = [[papel],[metro]]; lado = vetor para onde a cota sai */
    function cadeia(F, P0, lado, dist) {
      var P = P0.slice().sort(function (a, b) { return a.m - b.m; }), lim = []; P.forEach(function (p) { if (!lim.length || p.m - lim[lim.length - 1].m > 0.015) lim.push(p); });
      if (lim.length < 2) return;
      var a = lim[0].p, z = lim[lim.length - 1].p, L = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1, nx = (z[1] - a[1]) / L, ny = -(z[0] - a[0]) / L, sg = nx * lado[0] + ny * lado[1] >= 0 ? 1 : -1;
      F.D.cadeia(lim.map(function (p) { return p.p; }), sg * dist, lim.slice(1).map(function (p, i) { return f2(p.m - lim[i].m); }), { h: K3.hRot });
      F.chk.cotas.push([a[0] + nx * sg * dist, a[1] + ny * sg * dist, z[0] + nx * sg * dist, z[1] + ny * sg * dist]);
    }
    /* o título fica logo abaixo do que a vista desenhou (i0 = quantos traços a folha tinha antes dela), nunca além do limite dela */
    function titulo(F, x, y, t, esc, wMax, i0) {
      var D = F.D, q = D.sg.slice(i0 || 0); if (q.length) { var bx = Infinity, by = -Infinity; q.forEach(function (g0) { bx = Math.min(bx, g0[0], g0[2]); by = Math.max(by, g0[1], g0[3]); }); y = Math.min(y, by + 9); if (i0 == null || wMax) x = Math.max(x, bx); }
      D._tituloK = K3.tituloK; D._tituloMaxW = wMax || null; HPi.tituloVistaRv(D, x, y, t, esc ? "ESC 1:" + esc : "SEM ESCALA"); D._tituloK = null; D._tituloMaxW = null; }
    function tabelaCol(F, y, tit, cab, linhas, pesos, centro) {
      var D = F.D, T = K3.tab, s = pesos.reduce(function (a, b) { return a + b; }, 0), W = pesos.map(function (p) { return col.w * p / s; });
      function lin(cels, h, alt, cab0) { var x = col.x; cels.forEach(function (c, i) { D.ret(x, y, W[i], alt, "HID-TABELA"); var c0 = cortarTxt(c, W[i] - 2.4, h); if (cab0 || (centro && centro[i])) D.texto(x + W[i] / 2, y + alt / 2, c0, h, { al: "C", meio: true }); else D.texto(x + 1.4, y + alt / 2, c0, h, { meio: true }); x += W[i]; }); y += alt; }
      D.ret(col.x, y, col.w, T.tit, "HID-TABELA"); D.texto(col.x + col.w / 2, y + T.tit / 2, tit, T.hTit, { al: "C", meio: true }); y += T.tit;
      lin(cab, T.hCab, T.cab, true); linhas.forEach(function (l) { lin(l, T.hLin, T.lin, false); });
      return y + 6;
    }
    function coresCol(F, y) {
      var D = F.D, pres = H2.PSC.sis.filter(function (s) { return trs.some(function (t) { return t.sistema === s; }); });
      D.texto(col.x, y + 3.4, "CORES POR SISTEMA", K3.tab.hTit); y += 8;
      pres.forEach(function (s) { HPi.poliCheio(D, [[col.x, y], [col.x + 15, y], [col.x + 15, y + 2.5], [col.x, y + 2.5]], cor3(s), "#000", 0.09, cam3(s)); D.texto(col.x + 18, y + 2.4, H2.PSC.sigla[s] + " - " + H2.PSC.nome[s], K3.hRot); y += 5.4; });
      return y + 4;
    }
    function notasCol(F, y, notas) {
      var D = F.D; D.texto(col.x, y + 3.4, "NOTAS", K3.tab.hTit); y += 9;
      notas.filter(Boolean).forEach(function (n, i) { HPi.quebrarNota((i + 1) + ". " + n, K3.hRot, col.w - 2).forEach(function (q) { D.texto(col.x, y, q, K3.hRot); y += K3.hRot * 1.5; }); y += 1.4; });
      return y;
    }
    var uE = g.eixo.u, vE = g.eixo.v || { x: -g.eixo.u.z, z: g.eixo.u.x };
    function sDe(p) { return p.x * uE.x + p.z * uE.z; }
    function tDe(p) { return p.x * vE.x + p.z * vE.z; }
    function noPlano(s, t) { return { x: s * uE.x + t * vE.x, z: s * uE.z + t * vE.z }; }
    var tMin = Math.min.apply(null, g.contorno.map(tDe)), tMax = Math.max.apply(null, g.contorno.map(tDe));
    /* sigla e número de cada dispositivo: os MESMOS em todas as folhas */
    var contD = {}, disp = arr(rede.dispositivos).map(function (dv) { var s = SIGLA_DISP[dv.tipo] || "D"; contD[s] = (contD[s] || 0) + 1; return { d: dv, sigla: s, nome: s + contD[s], fam: fams.filter(function (f) { return f.id === dv.id; })[0] || null }; });
    var NOMES = { CO: "Coadeira (skimmer)", AS: "Dispositivo de aspiração", RE: "Bocal de retorno", RF: "Ralo de fundo antiaprisionamento", HI: "Bocal de hidromassagem", SH: "Sucção da hidro (grelha)", IL: "Refletor LED" };
    var folgaTub = function (t) { return Math.abs(t.p1.y - t.p2.y); };

    /* ---------------- 01 PLANTA */
    (function () {
      var F = novaFolha("planta", "PISCINA — PLANTA DOS DISPOSITIVOS E TUBULAÇÕES"), D = F.D;
      var nucleo = caixaDe(g.contorno.concat(contornoCasa(K3.epCasa)).map(function (p) { return [p.x, p.z]; })), pts = [[nucleo.x0, nucleo.y0], [nucleo.x1, nucleo.y1]];
      function perto(p) { return p.x > nucleo.x0 - K3.alcanceTubo && p.x < nucleo.x1 + K3.alcanceTubo && p.z > nucleo.y0 - K3.alcanceTubo && p.z < nucleo.y1 + K3.alcanceTubo; }
      trs.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { if (perto(p)) pts.push([p.x, p.z]); }); });
      var b = caixaDe(pts), H0 = ar.h - 26, jan = { x: ar.x + K3.folgaVista, y: ar.y + K3.folgaVista, w: ar.w - 2 * K3.folgaVista, h: H0 - 2 * K3.folgaVista }, esc = 0;
      K3.escalas.slice(1).some(function (e) { esc = e; return (b.x1 - b.x0) * 1000 / e <= jan.w && (b.y1 - b.y0) * 1000 / e <= jan.h; });
      var J = new Janela(b, jan, esc), lim = { x: ar.x + 2, y: ar.y + 2, w: ar.w - 4, h: H0 - 4 }, pj = function (x, y, z) { return J.p(x, z); };
      F.escala = "1:" + esc;
      /* arquitetura: as paredes a até 1,5 m da piscina e da casa, recortadas no retângulo da vista */
      var a0 = J.p(b.x0 - K3.alcanceArq, b.y0 - K3.alcanceArq), a1 = J.p(b.x1 + K3.alcanceArq, b.y1 + K3.alcanceArq), jq = { x: Math.max(lim.x, a0[0]), y: Math.max(lim.y, a0[1]) }; jq.w = Math.min(lim.x + lim.w, a1[0]) - jq.x; jq.h = Math.min(lim.y + lim.h, a1[1]) - jq.y;
      arr(estado && estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "parede" || !(c.comprimento > 0)) return;
        var cs = Math.cos(c.rotY || 0), sn = Math.sin(c.rotY || 0), h = c.comprimento / 2, e2 = num(c.espessura, 0) / 2, q = [[-h, -e2], [h, -e2], [h, e2], [-h, e2]].map(function (r) { return J.p(c.cx + r[0] * cs + r[1] * sn, c.cz - r[0] * sn + r[1] * cs); });
        q.forEach(function (p, i) { var s = recorta(p, q[(i + 1) % 4], jq); if (s) D.linha(s[0][0], s[0][1], s[1][0], s[1][1], "HID-CONTEXTO"); });
      });
      /* tanque: parede, água */
      g.lados.forEach(function (l) { HPi.poliCheio(D, [J.p(l.a.x, l.a.z), J.p(l.b.x, l.b.z), J.p(l.b.x + l.n.x * K3.ep, l.b.z + l.n.z * K3.ep), J.p(l.a.x + l.n.x * K3.ep, l.a.z + l.n.z * K3.ep)], K3.parede, "#7f7f7f", 0.13, "HID-CONTEXTO"); });
      HPi.poliCheio(D, g.contorno.map(function (p) { return J.p(p.x, p.z); }), K3.agua, "#000", 0.35, "HID-SIMBOLO");
      /* casa de máquinas */
      var ce = contornoCasa(K3.epCasa).map(function (p) { return J.p(p.x, p.z); }), ci = contornoCasa(0).map(function (p) { return J.p(p.x, p.z); });
      HPi.poliCheio(D, ce, K3.parede, "#000", 0.25, "HID-SIMBOLO"); HPi.poliCheio(D, ci, "#ffffff", "#000", 0.13, "HID-SIMBOLO");
      var janTubo = { x: lim.x + K3.folgaVista * 0.4, y: lim.y + K3.folgaVista * 0.4, w: lim.w - K3.folgaVista * 0.8, h: lim.h - K3.folgaVista * 0.8 };
      trs.slice().sort(function (p, q) { return (p.p1.y + p.p2.y) - (q.p1.y + q.p2.y); }).forEach(function (t) { var a = J.p(t.p1.x, t.p1.z); if (trecho(F, t, a, J.p(t.p2.x, t.p2.z), janTubo, J.k)) return; if (folgaTub(t) > 0.01 && a[0] > janTubo.x && a[0] < janTubo.x + janTubo.w && a[1] > janTubo.y && a[1] < janTubo.y + janTubo.h) tubo(F, a, a, t, J.k); });
      var cxD = {};
      fams.forEach(function (f) { if (f.famId === "hid-pisc-casa-maquinas") return; var c = peca(F, f, [0, 1, 0], pj, janTubo); if (c) cxD[f.id] = c; });
      disp.forEach(function (o) { nome(F, cxD[o.d.id] || simbolo(F, J.p(o.d.x, o.d.z)), o.nome); });
      fams.forEach(function (f) { var q = cxD[f.id] && !disp.some(function (o) { return o.d.id === f.id; }) && !/registro|derivacao/.test(f.famId) && H2.PSC.fam[f.famId]; if (q) nome(F, cxD[f.id], q[1], K3.hPeq); });
      /* um rótulo de DN por linha, no trecho horizontal mais comprido */
      arr(rede.linhas).forEach(function (l) {
        var m = null; trs.forEach(function (t) { var L = Math.hypot(t.p1.x - t.p2.x, t.p1.z - t.p2.z); if (t.piscLinha === l.id && folgaTub(t) < 1e-6 && L > 0.3 && (!m || L > m.L)) m = { t: t, L: L }; });
        if (!m) return; var p = recorta(J.p(m.t.p1.x, m.t.p1.z), J.p(m.t.p2.x, m.t.p2.z), janTubo); if (!p) return;
        var mx = (p[0][0] + p[1][0]) / 2, my = (p[0][1] + p[1][1]) / 2; D.texto(mx + 1, my - 1.6, H2.PSC.sigla[l.sistema] + " ø" + l.dn, K3.hRot, { evitar: true, alvo: [mx, my] });
      });
      /* textos da piscina e da casa */
      var c0 = J.p(g.centroide.x, g.centroide.z);
      bloco(F, [g.nome && !/^piscina$/i.test(g.nome) ? txt(g.nome).toUpperCase() : "PISCINA", f2(g.eixo.comprimento) + " x " + f2(g.eixo.largura) + " m", "A = " + f2(g.area) + " m²   V = " + f2(g.volume) + " m³", "PROF. " + (Math.abs(g.profRasa - g.profFunda) < 0.005 ? f2(g.profRasa) : f2(g.profRasa) + " a " + f2(g.profFunda)) + " m   N.A. " + f2(g.yAgua)], g.contorno.map(function (p) { return J.p(p.x, p.z); }), c0, 3.4);
      var cc = J.p(cm.x, cm.z); bloco(F, ["CASA DE MÁQUINAS"], ci, cc, K3.hRot);
      /* cotas: do lado dos retornos, os bocais; do lado da casa, coadeira e aspiração; na ponta, a largura, os ralos e a casa */
      var sC = sDe(cm), tC = tDe(cm), ladoCasa = tC < (tMin + tMax) / 2 ? -1 : 1, s0 = g.eixo.s0, s1 = g.eixo.s1, cC = contornoCasa(K3.epCasa), sCasa = cC.map(sDe), tCasa = cC.map(tDe);
      function PP(s, t) { var q = noPlano(s, t); return J.p(q.x, q.z); }
      function dirPapel(ds, dt) { var o = PP(0, 0), e = PP(ds, dt); return [e[0] - o[0], e[1] - o[1]]; }
      function alem(fn, sinal, base) { var m = 0; trs.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { if (perto(p)) m = Math.max(m, sinal * (fn(p) - base)); }); }); fams.forEach(function (f) { if (perto(f)) m = Math.max(m, sinal * (fn(f) - base) + 0.15); }); return m; }
      var tR = ladoCasa < 0 ? tMax : tMin, tS = ladoCasa < 0 ? tMin : tMax;
      function noLado(t0) { return disp.filter(function (o) { return o.sigla !== "RF" && Math.abs(tDe(o.d) - t0) < K3.ep; }).map(function (o) { return { m: sDe(o.d), p: PP(sDe(o.d), t0) }; }); }
      var dR = Math.max(K3.ep, alem(tDe, -ladoCasa, tR)) * J.k + K3.offCota, dS = Math.max(K3.ep, alem(tDe, ladoCasa, tS), Math.max.apply(null, tCasa.map(function (t) { return ladoCasa * (t - tS); }))) * J.k + K3.offCota;
      var fimS = [{ m: s0, p: PP(s0, tR) }, { m: s1, p: PP(s1, tR) }], fimC = [{ m: s0, p: PP(s0, tS) }, { m: s1, p: PP(s1, tS) }], bocais = noLado(tR), suc = noLado(tS);
      if (bocais.length) cadeia(F, fimS.concat(bocais), dirPapel(0, -ladoCasa), dR);
      cadeia(F, fimS, dirPapel(0, -ladoCasa), dR + (bocais.length ? K3.offCota : 0));
      if (suc.length) cadeia(F, fimC.concat(suc), dirPapel(0, ladoCasa), dS);
      var tc0 = Math.min.apply(null, tCasa), tc1 = Math.max.apply(null, tCasa), sc0 = Math.min.apply(null, sCasa), sc1 = Math.max.apply(null, sCasa);
      if (tc1 - tc0 < casa.C + casa.L) cadeia(F, fimC.concat([{ m: sc0, p: PP(sc0, tS) }, { m: sc1, p: PP(sc1, tS) }]), dirPapel(0, ladoCasa), dS + (suc.length ? K3.offCota : 0));
      var fim1 = alem(sDe, 1, s1) <= alem(sDe, -1, s0), sF = fim1 ? s1 : s0, dF = Math.max(K3.ep, alem(sDe, fim1 ? 1 : -1, sF), fim1 ? sc1 - s1 : s0 - sc0) * J.k + K3.offCota;
      cadeia(F, [{ m: tMin, p: PP(sF, tMin) }, { m: tMax, p: PP(sF, tMax) }, { m: tc0, p: PP(sF, tc0) }, { m: tc1, p: PP(sF, tc1) }].concat(disp.filter(function (o) { return o.sigla === "RF"; }).map(function (o) { return { m: tDe(o.d), p: PP(sF, tDe(o.d)) }; })), dirPapel(fim1 ? 1 : -1, 0), dF);
      titulo(F, ar.x + 4, ar.y + H0 + 4, "PLANTA DA PISCINA", esc);
      /* coluna */
      var y = coresCol(F, col.y), qt = {}; disp.forEach(function (o) { qt[o.sigla] = (qt[o.sigla] || 0) + 1; });
      y = tabelaCol(F, y, "DISPOSITIVOS DA PISCINA", ["Sigla", "Descrição", "Qtd."], Object.keys(qt).map(function (s) { return [s, NOMES[s] || s, String(qt[s])]; }), [1, 5, 1], [1, 0, 1]);
      notasCol(F, y, ["Cotas e níveis em metros, referidos à borda da piscina (deck " + f2(g.yBorda) + "); diâmetros nominais em mm.",
        "Tubos de PVC soldável (NBR 5648) enterrados em vala: sucção a " + f2(g.yBorda - rede.vala.ySuccao) + " m e retorno a " + f2(g.yBorda - rede.vala.yRetorno) + " m abaixo do deck.",
        qt.RF > 1 ? "Ralos de fundo interligados por tê no meio, com os dois ramos iguais." : "", "Casa de máquinas ampliada na folha " + prefixo + "-02; vazões e dimensionamento no memorial."]);
    })();

    /* ---------------- 02 CASA DE MÁQUINAS (planta ampliada e corte) */
    (function () {
      var F = novaFolha("casa", "PISCINA — CASA DE MÁQUINAS"), D = F.D, c = Math.cos(cm.rotY), s = Math.sin(cm.rotY), e = K3.epCasa, hc = casa.C / 2, hl = casa.L / 2, H1 = ar.h * 0.56, H2b = ar.h - H1;
      function loc(x, z) { var dx = x - cm.x, dz = z - cm.z; return [dx * c - dz * s, dx * s + dz * c]; }
      var altC = g.yBorda - casa.yPiso, mx = 0.45, esc = 0;
      K3.escalas.some(function (q) { esc = q; return (casa.C + 2 * mx) * 1000 / q <= ar.w - 60 && (casa.L + 2 * mx) * 1000 / q <= H1 - 62 && (altC + 0.3) * 1000 / q <= H2b - 52; });
      F.escala = "1:" + esc;
      var b = { x0: -hc - mx, x1: hc + mx, y0: -hl - mx, y1: hl + mx }, J = new Janela(b, { x: ar.x + 30, y: ar.y + 22, w: ar.w - 60, h: H1 - 62 }, esc), q0 = J.p(b.x0, b.y0), q1 = J.p(b.x1, b.y1), jan = { x: q0[0], y: q0[1], w: q1[0] - q0[0], h: q1[1] - q0[1] };
      var pl = function (x, y, z) { var l = loc(x, z); return J.p(l[0], l[1]); };
      HPi.poliCheio(D, [J.p(-hc - e, -hl - e), J.p(hc + e, -hl - e), J.p(hc + e, hl + e), J.p(-hc - e, hl + e)], K3.parede, "#000", 0.35, "HID-SIMBOLO");
      HPi.poliCheio(D, [J.p(-hc, -hl), J.p(hc, -hl), J.p(hc, hl), J.p(-hc, hl)], "#ffffff", "#000", 0.25, "HID-SIMBOLO");
      var al0 = J.p(-hc, hl - casa.alcapao); D.ret(al0[0], al0[1], casa.alcapao * J.k, casa.alcapao * J.k, "HID-CONTEXTO", ' stroke-dasharray="2 1"');
      D.texto(al0[0] + 2, al0[1] + casa.alcapao * J.k - 2, "ALÇAPÃO " + f2(casa.alcapao) + " x " + f2(casa.alcapao), K3.hPeq, { evitar: true });
      function dentroCasa(l, fz) { return Math.abs(l[0]) <= hc + fz && Math.abs(l[1]) <= hl + fz; }
      trs.slice().sort(function (p, q) { return (p.p1.y + p.p2.y) - (q.p1.y + q.p2.y); }).forEach(function (t) { var a = pl(t.p1.x, 0, t.p1.z), z = pl(t.p2.x, 0, t.p2.z), r = trecho(F, t, a, z, jan, J.k); if (!r && Math.hypot(a[0] - z[0], a[1] - z[1]) < 0.1 && dentroCasa(loc(t.p1.x, t.p1.z), mx)) tubo(F, a, a, t, J.k); });
      /* equipamentos e registros, com a geometria do modelo */
      var lista = [], eqX = [], eqZ = [], k = 0, RE_NOME = { fundo: "RALOS", coadeira: "COADEIRA", aspiracao: "ASPIRAÇÃO", hidro: "HIDRO", retorno: "RETORNO", reposicao: "REPOSIÇÃO", aquec: "AQUECIMENTO" };
      fams.forEach(function (f) {
        var l = loc(f.x, f.z); if (!dentroCasa(l, mx - 0.05) || f.famId === "hid-pisc-casa-maquinas" || disp.some(function (o) { return o.d.id === f.id; })) return;
        var cx = peca(F, f, [0, 1, 0], pl, jan), I = f.inst || {}, info = H2.PSC.fam[f.famId]; if (!cx) cx = simbolo(F, pl(f.x, 0, f.z));
        if (/registro|derivacao/.test(f.famId)) { var mR = /(fundo|coadeira|aspiracao|hidro|retorno|reposicao|aquec)/.exec(f.id); nome(F, cx, (info ? info[0] : "RE") + (mR ? " " + RE_NOME[mR[1]] : ""), K3.hPeq); return; }
        k++; nome(F, cx, k + " - " + (info ? info[1] : FAMN(f.famId)).toUpperCase()); lista.push([String(k), info ? info[1] : FAMN(f.famId), txt(I.Produto) || "—"]);
        if (/filtro|hid-pisc-bomba/.test(f.famId)) { eqX.push({ m: l[0], p: J.p(l[0], -hl - e) }); eqZ.push({ m: l[1], p: J.p(hc + e, l[1]) }); }
      });
      cadeia(F, [{ m: -hc, p: J.p(-hc, -hl - e) }, { m: hc, p: J.p(hc, -hl - e) }].concat(eqX), [0, -1], (mx - e) * J.k + 4);
      cadeia(F, [{ m: -hl, p: J.p(hc + e, -hl) }, { m: hl, p: J.p(hc + e, hl) }].concat(eqZ), [1, 0], (mx - e) * J.k + 4);
      var paraPisc = loc(g.centroide.x, g.centroide.z)[1] > 0 ? 1 : -1, pB = J.p(-hc * 0.5, paraPisc * (hl + e + 0.08)); D.texto(pB[0], pB[1], "LADO DA PISCINA", K3.hPeq, { al: "C", evitar: true });
      titulo(F, ar.x + 4, ar.y + H1 - 26, "CASA DE MÁQUINAS - PLANTA", esc, ar.w * 0.7, 0); var i2 = D.sg.length;
      /* corte B-B, visto do lado da piscina */
      var b2 = { x0: -hc - mx, x1: hc + mx, y0: -(g.yBorda + 0.1), y1: -(casa.yPiso - 0.2) }, J2 = new Janela(b2, { x: ar.x + 30, y: ar.y + H1 + 10, w: ar.w - 60, h: H2b - 48 }, esc), r0 = J2.p(b2.x0, b2.y0), r1 = J2.p(b2.x1, b2.y1), jan2 = { x: r0[0], y: r0[1], w: r1[0] - r0[0], h: r1[1] - r0[1] };
      function Q2(xl, y) { return J2.p(xl, -y); }
      var topo = casa.yPiso + casa.H, yB = g.yBorda, vw = [s, 0, c], pc = function (x, y, z) { return Q2(loc(x, z)[0], y); };
      HPi.poliCheio(D, [Q2(-hc - e, yB), Q2(-hc - e, casa.yPiso - e), Q2(hc + e, casa.yPiso - e), Q2(hc + e, yB)], K3.parede, "#000", 0.35, "HID-SIMBOLO");
      HPi.poliCheio(D, [Q2(-hc, topo), Q2(-hc, casa.yPiso), Q2(hc, casa.yPiso), Q2(hc, topo)], "#ffffff", "#000", 0.25, "HID-SIMBOLO");
      [[-hc - mx, -hc - e], [hc + e, hc + mx]].forEach(function (q) { var a = Q2(q[0], yB), z = Q2(q[1], yB); D.linha(a[0], a[1], z[0], z[1], "HID-SIMBOLO"); });
      trs.filter(function (t) { return dentroCasa(loc(t.p1.x, t.p1.z), 0.05) || dentroCasa(loc(t.p2.x, t.p2.z), 0.05); }).sort(function (p, q) { return loc(p.p1.x, p.p1.z)[1] - loc(q.p1.x, q.p1.z)[1]; }).forEach(function (t) { var a = pc(t.p1.x, t.p1.y, t.p1.z), z = pc(t.p2.x, t.p2.y, t.p2.z), r = trecho(F, t, a, z, jan2, J2.k); if (!r && Math.hypot(a[0] - z[0], a[1] - z[1]) < 0.1) tubo(F, a, a, t, J2.k); });
      var n2 = 0; fams.forEach(function (f) {
        var l = loc(f.x, f.z); if (!dentroCasa(l, 0) || f.famId === "hid-pisc-casa-maquinas") return;
        var cx = peca(F, f, vw, pc, jan2), info = H2.PSC.fam[f.famId]; if (cx && /filtro|bomba|quadro/.test(f.famId)) { n2++; nome(F, cx, (info ? info[1] : FAMN(f.famId)).toUpperCase(), K3.hRot); }
      });
      var w0 = Q2(-hc - mx, g.yAgua), w1 = Q2(-hc - e, g.yAgua); D.linha(w0[0], w0[1], w1[0], w1[1], "PISC-AGUA"); D.texto(w0[0], w0[1] - 1.2, "N.A. " + f2(g.yAgua), K3.hPeq, { cor: "#1E6FD9", evitar: true });
      cadeia(F, [{ m: casa.yPiso, p: Q2(hc + e, casa.yPiso) }, { m: topo, p: Q2(hc + e, topo) }, { m: yB, p: Q2(hc + e, yB) }], [1, 0], (mx - e) * J2.k + 4);
      titulo(F, ar.x + 4, ar.y + ar.h - 22, "CORTE B-B - CASA DE MÁQUINAS, VISTA " + (paraPisc > 0 ? "DO LADO DA PISCINA" : "DE FRENTE PARA A PISCINA"), esc, ar.w * 0.7, i2);
      var y = coresCol(F, col.y); y = tabelaCol(F, y, "EQUIPAMENTOS DA CASA DE MÁQUINAS", ["Nº", "Equipamento", "Produto"], lista, [0.7, 2.4, 3.4], [1, 0, 0]);
      notasCol(F, y, ["Piso da casa de máquinas a " + f2(casa.yPiso) + " m; altura interna " + f2(casa.H) + " m.", casa.nivel === "afogada" ? "Bomba afogada: eixo abaixo do nível da água da piscina." : "Bomba acima do nível da água: usar bomba autoescorvante.",
        "Um registro de esfera por linha de sucção, antes do pré-filtro da bomba.", "Prever ventilação permanente, iluminação, ponto de água, dreno no piso e aterramento (NBR 10339, 5.2, e NBR 5410).", "Instalar cada equipamento conforme o manual do fabricante."]);
    })();

    /* ---------------- 03 CORTE LONGITUDINAL E DETALHES DOS DISPOSITIVOS */
    (function () {
      var F = novaFolha("cortes", "PISCINA — CORTE E DETALHES DOS DISPOSITIVOS"), D = F.D, E2 = g.eixo, s0 = E2.s0, s1 = E2.s1, prof = Math.max(g.profRasa, g.profFunda), mx = 0.8, esc = 0, H1 = ar.h * 0.45;
      var b = { x0: s0 - mx, x1: s1 + mx, y0: -(g.yBorda + 0.1), y1: -(g.yAgua - prof - K3.ep) };
      K3.escalas.slice(1).some(function (q) { esc = q; return (b.x1 - b.x0) * 1000 / q <= ar.w - 30 && (b.y1 - b.y0) * 1000 / q <= H1 - 62; });
      H1 = Math.min(H1, (b.y1 - b.y0) * 1000 / esc + 62);
      var J = new Janela(b, { x: ar.x + 15, y: ar.y + 12, w: ar.w - 30, h: H1 - 62 }, esc), jan = { x: ar.x + 4, y: ar.y + 4, w: ar.w - 8, h: H1 - 30 };
      function P2(sv, y) { return J.p(sv, -y); }
      var yR = g.yBorda, yF0 = g.yAgua - (g.fundoInvertido ? g.profFunda : g.profRasa), yF1 = g.yAgua - (g.fundoInvertido ? g.profRasa : g.profFunda), ep = K3.ep;
      HPi.poliCheio(D, [P2(s0 - ep, yR), P2(s0 - ep, yF0 - ep), P2(s1 + ep, yF1 - ep), P2(s1 + ep, yR), P2(s1, yR), P2(s1, yF1), P2(s0, yF0), P2(s0, yR)], K3.parede, "#000", 0.35, "HID-SIMBOLO");
      HPi.poliCheio(D, [P2(s0, g.yAgua), P2(s0, yF0), P2(s1, yF1), P2(s1, g.yAgua)], K3.agua, null, 0, "PISC-AGUA");
      var na0 = P2(s0, g.yAgua), na1 = P2(s1, g.yAgua); D.linha(na0[0], na0[1], na1[0], na1[1], "PISC-AGUA");
      [[s0 - mx, s0 - ep], [s1 + ep, s1 + mx]].forEach(function (q) { var a = P2(q[0], yR), z = P2(q[1], yR); D.linha(a[0], a[1], z[0], z[1], "HID-SIMBOLO"); });
      var vw = [-uE.z, 0, uE.x], pc = function (x, y, z) { return P2(x * uE.x + z * uE.z, y); }, cxs = [];
      disp.forEach(function (o) { var c = (o.fam && peca(F, o.fam, vw, pc, jan)) || simbolo(F, P2(sDe(o.d), o.d.y)); cxs.push(c); nome(F, c, o.nome + " " + f2(o.d.y - g.yBorda)); });
      D.texto(na1[0] - 4, na1[1] - 1, "N.A. " + f2(g.yAgua), K3.hRot, { cor: "#1E6FD9", al: "D", evitar: true });
      D.texto(P2(s0 - mx, yR)[0], P2(s0, yR)[1] - 1.4, "DECK " + f2(yR), K3.hRot, { evitar: true });
      cadeia(F, [{ m: yF0, p: P2(s0 - ep, yF0) }, { m: g.yAgua, p: P2(s0 - ep, g.yAgua) }, { m: yR, p: P2(s0 - ep, yR) }], [-1, 0], K3.offCota);
      if (Math.abs(yF1 - yF0) > 0.005) cadeia(F, [{ m: yF1, p: P2(s1 + ep, yF1) }, { m: g.yAgua, p: P2(s1 + ep, g.yAgua) }, { m: yR, p: P2(s1 + ep, yR) }], [1, 0], K3.offCota);
      var yCh = Math.min(yF0, yF1) - ep, ch = [{ m: s0, p: P2(s0, yCh) }, { m: s1, p: P2(s1, yCh) }], rf = disp.filter(function (o) { return o.sigla === "RF"; }).map(function (o) { return { m: sDe(o.d), p: P2(sDe(o.d), yCh) }; });
      if (rf.length) cadeia(F, ch.concat(rf), [0, 1], K3.offCota); cadeia(F, ch, [0, 1], K3.offCota * (rf.length ? 2 : 1));
      titulo(F, ar.x + 4, ar.y + H1 - 24, "CORTE A-A - LONGITUDINAL DA PISCINA", esc, ar.w * 0.7, 0);
      /* detalhes: um por tipo de dispositivo, na escala, com a peça e o tubo do modelo */
      var tipos = []; disp.forEach(function (o) { if (!tipos.some(function (q) { return q.sigla === o.sigla; })) tipos.push(o); });
      /* ⚠ 26/12/2026: numa A2 os quatro detalhes iam numa fila só, a 1:20, com meia folha vazia embaixo, e o título comprido entrava no carimbo. Agora o corte ocupa só a altura dele e os detalhes
         vão na divisão (1 fila ou mais) que dá a MAIOR escala, alinhados pelo deck, com os títulos na mesma linha. */
      var yD = ar.y + H1 + 4, hD = ar.y + ar.h - yD;
      function medirDet(o) {
        var dv = o.d, ralo = o.sigla === "RF" || dv.lado == null, n, og = { x: dv.x, z: dv.z }, bD, par = null;
        if (ralo) { par = disp.filter(function (q) { return q.sigla === o.sigla && q !== o; })[0]; var dx = par ? par.d.x - dv.x : uE.x, dz = par ? par.d.z - dv.z : uE.z, L = Math.hypot(dx, dz) || 1; n = { x: dx / L, z: dz / L }; bD = { x0: -0.35, x1: (par ? L : 0) + 0.35, y0: -(dv.y + 0.25), y1: -(dv.y - 0.4) }; }
        else {
          n = g.lados[dv.lado].n; var fundo = Math.min(dv.y, g.yAgua) - 0.2;   /* até 10 cm abaixo do tubo mais baixo desta linha */
          trs.forEach(function (t) { [t.p1, t.p2].forEach(function (q) { var r = (q.x - og.x) * n.x + (q.z - og.z) * n.z, w = Math.abs((q.z - og.z) * n.x - (q.x - og.x) * n.z); if (w < 0.12 && r > -0.35 && r < 0.6 && q.y > dv.y - 0.6) fundo = Math.min(fundo, q.y - 0.1); }); });
          bD = { x0: -0.35, x1: 0.6, y0: -(g.yBorda + 0.05), y1: -fundo };
        }
        return { ralo: ralo, n: n, og: og, bD: bD, par: par };
      }
      var med = tipos.map(medirDet);
      function escalaDet(m, w, h) { var e = 0; K3.escalasDet.some(function (q) { e = q; return (m.bD.x1 - m.bD.x0) * 1000 / q <= w && (m.bD.y1 - m.bD.y0) * 1000 / q <= h; }); return e; }
      var nC = 1, nota = Infinity; [4, 3, 2].forEach(function (c) { if (c > tipos.length && c > 2) return; var h = hD / Math.ceil(tipos.length / c) - 40, soma = 0; med.forEach(function (m) { soma += escalaDet(m, ar.w / c - 20, h); }); if (soma < nota) { nota = soma; nC = c; } });
      var nL = Math.ceil(tipos.length / nC), wC = ar.w / nC, hC = hD / nL, pes = [];
      tipos.forEach(function (o, i) {
        var dv = o.d, x0 = ar.x + (i % nC) * wC, y0 = yD + Math.floor(i / nC) * hC, m = med[i], ralo = m.ralo, n = m.n, og = m.og, bD = m.bD, par = m.par;
        var i3 = D.sg.length, eD = escalaDet(m, wC - 20, hC - 40), area = { x: x0 + 14, y: y0 + 8, w: wC - 20, h: (bD.y1 - bD.y0) * 1000 / eD };
        var JD = new Janela(bD, area, eD), a0 = JD.p(bD.x0, bD.y0), a1 = JD.p(bD.x1, bD.y1), jD = { x: a0[0], y: a0[1], w: a1[0] - a0[0], h: a1[1] - a0[1] }, tg = { x: -n.z, z: n.x };
        function R(r, y) { return JD.p(r, -y); }
        function pd(x, y, z) { return R((x - og.x) * n.x + (z - og.z) * n.z, y); }
        function longe(p) { return Math.abs((p.x - og.x) * tg.x + (p.z - og.z) * tg.z); }
        if (ralo) {
          HPi.poliCheio(D, [R(bD.x0, dv.y), R(bD.x1, dv.y), R(bD.x1, dv.y - ep), R(bD.x0, dv.y - ep)], K3.parede, "#000", 0.25, "HID-SIMBOLO");
          HPi.poliCheio(D, [R(bD.x0, dv.y), R(bD.x1, dv.y), R(bD.x1, -bD.y0), R(bD.x0, -bD.y0)], K3.agua, null, 0, "PISC-AGUA");
        } else {
          HPi.poliCheio(D, [R(0, g.yBorda), R(ep, g.yBorda), R(ep, -bD.y1), R(0, -bD.y1)], K3.parede, "#000", 0.25, "HID-SIMBOLO");
          HPi.poliCheio(D, [R(bD.x0, g.yAgua), R(0, g.yAgua), R(0, -bD.y1), R(bD.x0, -bD.y1)], K3.agua, null, 0, "PISC-AGUA");
          var l0 = R(bD.x0, g.yAgua), l1 = R(0, g.yAgua), d0 = R(ep, g.yBorda), d1 = R(bD.x1, g.yBorda); D.linha(l0[0], l0[1], l1[0], l1[1], "PISC-AGUA"); D.linha(d0[0], d0[1], d1[0], d1[1], "HID-SIMBOLO");
          D.texto(l0[0] + 1, l0[1] - 1, "N.A. " + f2(g.yAgua), K3.hPeq, { cor: "#1E6FD9", evitar: true });
        }
        var tD = trs.filter(function (t) { return longe(t.p1) < 0.12 && longe(t.p2) < 0.12; }), dnD = null;
        tD.forEach(function (t) { var a = pd(t.p1.x, t.p1.y, t.p1.z), z = pd(t.p2.x, t.p2.y, t.p2.z), r = trecho(F, t, a, z, jD, JD.k); if (r) { if (!dnD || Math.hypot(r[0][0] - r[1][0], r[0][1] - r[1][1]) > dnD.L) dnD = { L: Math.hypot(r[0][0] - r[1][0], r[0][1] - r[1][1]), t: t, p: [(r[0][0] + r[1][0]) / 2, (r[0][1] + r[1][1]) / 2] }; } });
        [o].concat(par ? [par] : []).forEach(function (q) { var c = (q.fam && peca(F, q.fam, [-n.z, 0, n.x], pd, jD)) || simbolo(F, pd(q.d.x, q.d.y, q.d.z)), I = q.fam && q.fam.inst || {}; nome(F, c, q.nome + (q === o && txt(I.Produto) ? " - " + txt(I.Produto) : ""), K3.hPeq); });
        if (dnD) D.texto(dnD.p[0] + 1, dnD.p[1] - 1.4, H2.PSC.sigla[dnD.t.sistema] + " ø" + dnD.t.dn, K3.hPeq, { evitar: true, alvo: dnD.p });
        if (ralo) { if (par) { var L2 = Math.hypot(par.d.x - dv.x, par.d.z - dv.z); cadeia(F, [{ m: 0, p: R(0, -bD.y0) }, { m: L2, p: R(L2, -bD.y0) }], [0, -1], 3); } }
        else cadeia(F, [{ m: dv.y, p: R(bD.x0, dv.y) }, { m: g.yAgua, p: R(bD.x0, g.yAgua) }, { m: g.yBorda, p: R(bD.x0, g.yBorda) }], [-1, 0], 5);
        var by = -Infinity, bx = Infinity; D.sg.slice(i3).forEach(function (q) { bx = Math.min(bx, q[0], q[2]); by = Math.max(by, q[1], q[3]); });
        pes.push({ fila: Math.floor(i / nC), x: Math.max(x0 + 4, bx), y: Math.max(by, a1[1]), t: o.sigla === "RF" ? "RALO DE FUNDO" : (NOMES[o.sigla] || o.sigla).toUpperCase(), e: eD, fim: x0 + wC - 6 });
      });
      pes.forEach(function (q) { var yT = Math.max.apply(null, pes.filter(function (z) { return z.fila === q.fila; }).map(function (z) { return z.y; })) + 9; D._tituloK = K3.tituloK; D._tituloMaxW = q.fim - q.x; HPi.tituloVistaRv(D, q.x, yT, q.t, "ESC 1:" + q.e); D._tituloK = null; D._tituloMaxW = null; });
      var y = coresCol(F, col.y);
      y = tabelaCol(F, y, "NÍVEL DOS DISPOSITIVOS", ["Sigla", "Descrição", "Nível (m)", "Abaixo do N.A. (m)"], disp.map(function (o) { return [o.nome, NOMES[o.sigla] || o.sigla, f2(o.d.y - g.yBorda), f2(Math.max(0, g.yAgua - o.d.y))]; }), [1, 4, 1.4, 2.2], [1, 0, 1, 1]);
      notasCol(F, y, ["Níveis em metros, referidos à borda da piscina (deck " + f2(g.yBorda) + ").", "Espessura das paredes e do fundo ilustrativa: vale o projeto estrutural do tanque.", "O corte mostra a posição de todos os dispositivos projetada no eixo da piscina.",
        rf.length ? "Ralos de fundo com grelha antiaprisionamento, afastados no mínimo " + f2(d.dispositivos.distanciaRalos) + " m entre centros." : "", "Impermeabilizar em volta de cada dispositivo antes do revestimento, conforme o fabricante."]);
    })();
    /* hid:geometria-fim */

    /* ---------------- 04 ISOMÉTRICO */
    /* 17/11/2026 (decisão da coordenação): a PIS-04 é a PERSPECTIVA ISOMÉTRICA — PISCINA do gerador de pranchas hidro (HidPranchas.folhaPiscina): tubos nas cores
       próprias de cada sistema, tanque/N.A., casa de máquinas e peças do modelo, DN por corrida, cotas pela borda e chamada com o nome do produto. Substitui o
       isométrico de linha única de antes (só tubo, contorno e rótulo da linha: o DN por linha e a legenda dos sistemas estão na nova). */
    (function () {
      var HPx = HPR(); if (!HPx || !HPx.folhaPiscina) { avisos.push("PIS-04: o gerador de pranchas hidro (js/hidpranchas.js) não carregou; folha do isométrico não gerada."); return; }
      var F = novaFolha("iso", "PERSPECTIVA ISOMÉTRICA — PISCINA"), rdI = null;
      try { var BIx = BI(); rdI = BIx && BIx.rede && typeof opcoes.avaliarFam === "function" ? BIx.rede(estado, opcoes.avaliarFam) : null; } catch (eR) { rdI = null; }
      if (!rdI || !arr(rdI.trechos).some(function (t) { return /^pisc_/.test(t.sistema); })) rdI = { trechos: trs, conexoes: rdI ? arr(rdI.conexoes) : [] };
      F.escala = "SEM ESCALA"; F.D._tituloK = K3.tituloK;
      HPx.folhaPiscina({ D: F.D, geo: geo, AP: A, rede: rdI, modelo: { estado: estado, avaliarFam: opcoes.avaliarFam }, titulo: F.titulo, chk: F.chk, avisos: avisos, prims: [], cfg: opcoes.cfg || {} });
    })();

    function FAMN(id) { var FM = dep("HidPiscinaFam", "./hidpiscinafam.js"), f = FM && FM.porId(id); return f ? f.nome : id; }
    defs.forEach(function (f) { if (f.D.resolverRotulos) f.D.resolverRotulos(f.chk); });
    /* carimbo RA (o MESMO das pranchas do hidrossanitário) */
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, codigo = opcoes.codigo || prefixo;
    var pr = P.normalizar({ id: "hidpiscina", nome: "Projeto da piscina", formato: formato, orientacao: "paisagem", origem: "hidro",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional),
                 obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario), contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[rev.replace(/^R/i, "") || "00", "EMISSÃO INICIAL", data]] },
      folhas: defs.map(function (f, i) { return { id: f.id, n: i + 1, conteudo: f.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = defs.map(function (f, i) {
      var W = geo.papel.w, Hp = geo.papel.h, M = geo.moldura, Fd = HPi.marcarCamadas(new A.Desenho(E, null)), rot = ("0" + (i + 1)).slice(-2), numero = prefixo + "-" + rot;   // hid:ok número da folha com 2 dígitos
      Fd.ret(M.x, M.y, M.w, M.h, "HID-MOLDURA"); if (HPi.marcasDobra) HPi.marcasDobra(Fd, geo);
      A.carimbo(Fd, pr, pr.folhas[i], geo, empObj, opcoes.logo || null, rot + "/" + ("0" + defs.length).slice(-2));   // hid:ok idem
      var nn = function (v) { return (Math.round(v * 100) / 100).toString(); };   // hid:ok 2 casas
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + nn(W) + 'mm" height="' + nn(Hp) + 'mm" viewBox="0 0 ' + nn(W) + " " + nn(Hp) + '" font-family="' + (A.FONTE || "Arial") + '" data-folha="pisc-' + esc(f.id) + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.titulo + " - " + rev) + "</title><rect x=\"0\" y=\"0\" width=\"" + nn(W) + "\" height=\"" + nn(Hp) + "\" fill=\"#fff\"/><g data-corpo=\"1\">" + f.D.svg() + "</g><g data-folha-moldura=\"1\">" + Fd.svg() + "</g></svg>";
      if (/NaN|undefined|\[object /.test(svg)) avisos.push("Folha " + numero + ": há valor inválido no desenho.");
      /* a conferência de sobreposição do gerador de pranchas hidro, também nas folhas da piscina (texto×texto, rótulo×tubo, rótulo×cota) */
      var cxT = f.D.caixas || [], pares = A.sobreposicoes ? A.sobreposicoes(cxT) : [], HPc = HPR(), cf = f.chk && HPc && HPc.conferirFolha ? HPc.conferirFolha(cxT, f.chk) : { rotuloTubo: [], rotuloCota: [] };
      if (pares.length || cf.rotuloTubo.length || cf.rotuloCota.length) avisos.push("Folha " + numero + ": " + pares.length + " texto(s) sobreposto(s), " + cf.rotuloTubo.length + " rótulo(s) sobre tubo, " + cf.rotuloCota.length + " sobre cota.");
      return { id: "pisc-" + f.id, rotulo: rot, numero: numero, titulo: f.titulo, tipo: "piscina", grupo: "piscina", formato: formato, escala: f.escala, svg: svg, caixasTexto: cxT, verificacao: { textos: cxT.length, sobreposicoes: pares.length, rotuloTubo: cf.rotuloTubo.length, rotuloCota: cf.rotuloCota.length } };
    });
    return { ok: true, folhas: folhas, avisos: avisos, confirmar: confirmar(rede), prefixo: prefixo, revisao: rev };
  }

  /* os blocos que o "Gerar documentos" das outras frentes acrescenta ao memorial e ao manual (gancho do js/hidpiscinaui.js) */
  function secoes(rede, info) {
    var m = memorial(rede, info), u = manual(rede, info);
    function corpo(h) { var a = h.indexOf("<body>"), b = h.lastIndexOf("</body>"); return a >= 0 && b > a ? h.slice(a + 6, b) : h; }   // hid:ok apresentação (índice de coluna, fatia de lista)
    return { ok: m.ok && u.ok, memorial: m.ok ? "<section data-piscina=\"memorial\" style=\"page-break-before:always\">" + corpo(m.html) + "</section>" : "", manual: u.ok ? "<section data-piscina=\"manual\" style=\"page-break-before:always\">" + corpo(u.html) + "</section>" : "" };
  }

  /* PROJETO EM UM CLIQUE (frente C, 19/10/2026): memorial + lista de material + pranchas num documento só — o "Traçar
     automaticamente" e o botão "Projeto da piscina em um clique" abrem este (a planilha .xlsx segue no botão dela) */
  function pacote(estado, avaliarFam, rede, info, opcoes) {
    var m = memorial(rede, info); if (!m.ok) return { ok: false, motivo: m.motivo };
    var I = info || {}, o = opcoes || {}, q = quantitativo(estado, avaliarFam, rede), pr = null;
    try { pr = pranchas(estado, rede, { obra: o.obra || (I.obra || {}).nome, responsavel: o.responsavel || (I.responsavel || {}).nome, registro: o.registro || (I.responsavel || {}).crea, empresa: o.empresa || (I.empresa || {}).nome, avaliarFam: avaliarFam }); } catch (e) { pr = { ok: false, avisos: [String(e && e.message || e)] }; }
    var lista = "<h2>Lista de material</h2>" + tabela(["Grupo", "Descrição", "Un.", "Qtd.", "SINAPI", "Situação"], q.linhas.map(function (l) { return [l.grupo, l.descricao, l.unidade, l.quantidade, l.codigo, l.status]; }), [3]);   // hid:ok índice da coluna numérica
    var folhas = pr && pr.ok ? pr.folhas.map(function (f) { return "<div style=\"margin:8px 0\">" + f.svg + "</div>"; }).join("") : "<p class=\"pend\">Pranchas não geradas: " + esc(arr(pr && pr.avisos).join("; ")) + "</p>";
    var html = m.html.replace(/<\/body>/i, "<div style=\"page-break-before:always\">" + lista + "</div><div style=\"page-break-before:always\"><h2>Pranchas</h2>" + folhas + "</div></body>");
    return { ok: true, titulo: "Projeto da piscina — memorial, lista de material e pranchas", html: html, memorial: m, quantitativo: q, pranchas: pr };
  }
  var HidPiscinaDoc = { VERSAO: 1, memorial: memorial, manual: manual, quantitativo: quantitativo, planilha: planilha, pranchas: pranchas, confirmar: confirmar, secoes: secoes, pacote: pacote, K: K };
  global.HidPiscinaDoc = HidPiscinaDoc;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPiscinaDoc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
