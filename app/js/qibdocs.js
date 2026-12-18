/* QibDocs — memorial de cálculo e quadro de cargas do projeto elétrico
 * importado do QiBuilder (modelo do js/qibeletrica.js). Motor puro: devolve
 * HTML pronto para imprimir/salvar em PDF; a tela só baixa.
 *
 * ⚠ O documento diz de onde vem cada número. O dimensionamento (seção,
 * disjuntor, queda de tensão, demanda) é o do QiBuilder; o que o OrçaPRO
 * conferiu está marcado como conferência; o que não deu para conferir vai em
 * PENDÊNCIAS, com o motivo. Documento técnico que afirma o que não verificou
 * é pior que documento nenhum (CLAUDE.md §7).
 */
(function (global) {
  "use strict";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nf(v, d) {
    var x = Number(v); if (!isFinite(x)) return "—";
    var s = x.toFixed(d == null ? 0 : d).split("."), i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return s[1] ? i + "," + s[1] : i;
  }
  function comp(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }

  function quantitativos(M) {
    var lum = {}, tom = {}, cmd = {}, cx = {}, el = {}, cal = {};
    function soma(m, k, v) { m[k] = (m[k] || 0) + (v == null ? 1 : v); }
    var vistos = {};
    M.pontos.forEach(function (p) {
      if (vistos[p.cx + p.kind]) return;
      vistos[p.cx + p.kind] = 1;
      if (p.kind === "luz") soma(lum, p.pecaNome + (p.grupo ? " (" + p.grupo + ")" : ""));
      else if (p.kind === "tomada") soma(tom, p.pecaNome);
      else if (p.kind === "comando") soma(cmd, p.pecaNome);
    });
    /* nó sem peça (curva/derivação) não é caixa; o acessório de eletrocalha (tê, cruzeta, saída para eletroduto, redução) é peça
       comprada — no IFC do QiBuilder 66 de 71 têm sólido próprio — e vai para uma lista à parte */
    var ac = {};
    M.caixas.forEach(function (k) { if (k.tipo === "caixa" && k.peca) soma(cx, k.pecaNome || "caixa"); else if (k.tipo === "acessorio_eletrocalha") soma(ac, (k.grupo ? k.grupo + " " : "") + (k.pecaNome || "acessório")); });
    M.condutos.forEach(function (t) {
      var L = 0, i; for (i = 0; i + 1 < t.pontos.length; i++) L += comp(t.pontos[i], t.pontos[i + 1]);
      if (t.tipo === "eletrocalha") soma(cal, t.material + " " + t.nome, L); else soma(el, t.material + " — " + t.familia + " " + t.nome, L);
    });
    return { luminarias: lum, tomadas: tom, comandos: cmd, caixas: cx, eletrodutos: el, eletrocalhas: cal, acessoriosEletrocalha: ac };
  }

  var CSS = "body{font-family:Arial,Helvetica,sans-serif;color:#16202a;margin:24px;font-size:12px}h1{font-size:18px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;border-bottom:1px solid #999;padding-bottom:2px}" +
    "table{border-collapse:collapse;width:100%;margin:4px 0 10px}th,td{border:1px solid #bbb;padding:2px 4px;text-align:right;vertical-align:top}th{background:#eee;text-align:center}td.t{text-align:left}" +
    "tr.erro td{background:#fde2e2}tr.aviso td{background:#fff5d6}tr.tot td{font-weight:bold;background:#f3f3f3}.p{font-size:11px;color:#555}.pend li{margin:2px 0}" +
    ".capa{min-height:240mm;display:flex;flex-direction:column;justify-content:space-between;border:2px solid #16202a;padding:18mm 16mm;margin-bottom:12mm}" +
    ".capa .tit{font-size:26px;font-weight:bold;letter-spacing:.5px}.capa .sub{font-size:15px;color:#3a4a5a;margin-top:6px}.capa table td{border:none;padding:3px 0;text-align:left;font-size:13px}" +
    ".capa .faixa{height:6px;background:#16202a;margin:10px 0}.sum li{margin:2px 0}.ok{color:#0a6b2d;font-weight:bold}.nok{color:#b00020;font-weight:bold}.nc{color:#8a6d00}" +
    "@media print{body{margin:10mm}.capa{page-break-after:always;border:none}h2{page-break-after:avoid}table{page-break-inside:auto}tr{page-break-inside:avoid}}";

  /* info: { obra, local, proprietario, responsavel, registro, empresa, arquivo, data } */
  function memorial(M, qc, demandas, info, pendenciasModelo) {
    info = info || {}; demandas = demandas || {};
    var h = [], Q = quantitativos(M);
    h.push("<!DOCTYPE html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>Memorial de cálculo — instalações elétricas</title><style>" + CSS + "</style></head><body>");
    /* campo sem dado sai como linha para preencher: sumir com ele deixava o
     * memorial sem identificação da obra sem ninguém perceber */
    function cp(v) { return v ? esc(v) : "____________________"; }
    h.push("<div class=capa><div><div class=tit>MEMORIAL DE CÁLCULO</div><div class=sub>Instalações elétricas de baixa tensão</div><div class=faixa></div>" +
      "<table><tr><td><b>Obra:</b> " + cp(info.obra) + "</td></tr><tr><td><b>Local:</b> " + cp(info.local) + "</td></tr><tr><td><b>Proprietário:</b> " + cp(info.proprietario) + "</td></tr>" +
      "<tr><td><b>Responsável técnico:</b> " + cp(info.responsavel) + (info.registro ? " — " + esc(info.registro) : "") + "</td></tr>" + (info.empresa ? "<tr><td><b>Empresa:</b> " + esc(info.empresa) + "</td></tr>" : "") +
      "<tr><td><b>Data:</b> " + cp(info.data) + "</td></tr></table></div>" +
      "<div><b>Sumário</b><ol class=sum><li>Origem dos dados</li><li>Normas e critérios</li><li>Resumo da instalação</li><li>Demanda</li><li>Quadros de cargas</li>" +
      "<li>Dimensionamento circuito a circuito</li><li>Eletrodutos e ocupação</li><li>Conferências feitas pelo OrçaPRO</li><li>Pendências</li><li>Quantitativos</li></ol></div></div>");
    h.push("<h1>Memorial de cálculo — Instalações elétricas de baixa tensão</h1>");

    h.push("<h2>1. Origem dos dados</h2><p>Projeto lançado no QiBuilder (AltoQi) e importado no OrçaPRO" + (info.arquivo ? " a partir do arquivo <b>" + esc(info.arquivo) + "</b>" : "") +
      (info.data ? " em " + esc(info.data) : "") + ". Pontos, potências, circuitos, fases, seções, disjuntores e quedas de tensão são os do projeto original; " +
      "a demanda é a dos relatórios \"Cálculo da demanda\" gerados pelo QiBuilder. O OrçaPRO refez as somas e conferiu os itens da seção 6.</p>");
    h.push("<h2>2. Normas e critérios</h2><p><b>Norma:</b> ABNT NBR 5410:2004 — Instalações elétricas de baixa tensão (texto da biblioteca técnica da RA: edição 2004 original; a Errata 1:2008 não está na biblioteca e não foi conferida). " +
      "<b>Fabricantes</b> (só onde a norma remete ao produto): diâmetro externo do cabo — SIL, catálogo Flexsil 750 V; eletroduto mínimo pelo número de condutores — Plastubos, ficha do eletroduto corrugado.</p><ul><li>Tensões de fornecimento: " +
      esc(tensoes(M)) + ".</li><li>Corrente de projeto: I<sub>B</sub> = S / V (monofásico e bifásico) e I<sub>B</sub> = S / (√3 · V) (trifásico), com S em VA.</li>" +
      "<li>Coordenação condutor × proteção: I<sub>B</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub> (NBR 5410 5.3.4.1).</li>" +
      "<li>Capacidade de condução I<sub>z</sub>: Tabela 36 (métodos A1 a D) e Tabela 38 (métodos E, F e G) da NBR 5410, cobre com isolação de PVC 70 °C (a família de condutores do projeto), " +
      "temperatura ambiente de 30 °C (a de referência das tabelas; o arquivo não traz outra), multiplicada pelo fator de agrupamento (FCA) que o QiBuilder calculou para cada circuito. " +
      "O método de referência é o que o QiBuilder registra no circuito (B1, F, G…). No método F com três condutores carregados usa-se o menor dos dois arranjos da tabela (trifólio ou no mesmo plano).</li><li>Seção mínima: 1,5 mm² iluminação e 2,5 mm² força (NBR 5410 6.2.6.1.1).</li>" +
      "<li>Queda de tensão máxima nos circuitos terminais: 4% (NBR 5410 6.2.7).</li></ul>");

    var QE = global.QibEletrica || (typeof require === "function" ? (function () { try { return require("./qibeletrica.js"); } catch (e) { return null; } })() : null);
    var R = QE ? QE.resumo(M) : null;
    if (R) h.push("<h2>3. Resumo da instalação</h2><p>Quadros: <b>" + esc(R.quadros.join(", ")) + "</b> (" + esc(cadeia(M)) + "). Circuitos terminais: <b>" + R.circuitos +
      "</b>. Pontos: <b>" + (R.pontos.luz || 0) + "</b> de iluminação, <b>" + (R.pontos.tomada || 0) + "</b> de tomada/força, <b>" + (R.pontos.comando || 0) +
      "</b> comandos. Eletrodutos: <b>" + nf(R.eletrodutos_m, 1) + " m</b>; eletrocalhas: <b>" + nf(R.eletrocalhas_m, 1) + " m</b>.</p>");

    h.push("<h2>4. Demanda</h2>");
    var temDem = false;
    Object.keys(demandas).forEach(function (q) {
      var d = demandas[q]; if (!d || !d.linhas) return; temDem = true;
      h.push("<p><b>" + esc(q) + "</b> — fonte: relatório \"Cálculo da demanda - " + esc(q) + "\" do QiBuilder.</p><table><tr><th>Tipo de carga</th><th>Instalada (kVA)</th><th>FD (%)</th><th>Demanda (kVA)</th></tr>" +
        d.linhas.map(function (l) { return "<tr><td class=t>" + esc(l.tipo) + "</td><td>" + nf(l.instaladaKVA, 2) + "</td><td>" + nf(l.fdPct, 2) + "</td><td>" + nf(l.demandaKVA, 2) + "</td></tr>"; }).join("") +
        "<tr class=tot><td class=t>TOTAL</td><td></td><td></td><td>" + nf(d.totalKVA, 2) + "</td></tr></table>");
    });
    if (!temDem) h.push("<p><b>Pendente:</b> o arquivo não trouxe os relatórios de demanda do QiBuilder; os alimentadores não foram conferidos pela demanda.</p>");

    h.push("<h2>5. Quadros de cargas</h2>");
    var errosTot = [], avisosTot = [];
    qc.forEach(function (q) {
      h.push("<p><b>Quadro " + esc(q.quadro) + "</b>" + (q.alimentadoPor ? " — alimentado pelo " + esc(q.alimentadoPor) : "") +
        (q.alimentador ? " · alimentador " + nf(q.alimentador.secao, 1) + " mm², disjuntor " + esc(q.alimentador.disjuntor.nome) : "") + "</p>");
      h.push("<table><tr><th>Circ.</th><th>Descrição</th><th>Esquema</th><th>Tensão (V)</th><th>Pot. (VA)</th><th>Pot. (W)</th><th>Fases</th><th>R (W)</th><th>S (W)</th><th>T (W)</th>" +
        "<th>I<sub>B</sub> (A)</th><th>Mét.</th><th>I<sub>z</sub> (A)</th><th>Seção (mm²)</th><th>Disj. (A)</th><th>Curva</th><th>Icc (kA)</th><th>ΔV parc. (%)</th><th>Conferência</th></tr>");
      q.linhas.forEach(function (l) {
        var er = l.problemas.filter(function (p) { return p.nivel === "erro"; }), av = l.problemas.filter(function (p) { return p.nivel !== "erro"; });
        er.forEach(function (p) { errosTot.push(q.quadro + " circ. " + l.numero + ": " + p.texto); });
        av.forEach(function (p) { avisosTot.push(q.quadro + " circ. " + l.numero + ": " + p.texto); });
        h.push("<tr class=\"" + (er.length ? "erro" : (av.length ? "aviso" : "")) + "\"><td class=t>" + esc(l.numero) + "</td><td class=t>" + esc(l.descricao) + (l.reserva ? " (reserva)" : "") +
          "</td><td class=t>" + esc(l.esquema) + "</td><td>" + esc(l.tensaoV) + "</td><td>" + nf(l.va) + "</td><td>" + nf(l.w) + "</td><td class=t>" + esc(l.fases) +
          "</td><td>" + (l.R ? nf(l.R) : "") + "</td><td>" + (l.S ? nf(l.S) : "") + "</td><td>" + (l.T ? nf(l.T) : "") + "</td><td>" + (l.ib == null ? "—" : nf(l.ib, 1)) +
          "</td><td class=t>" + esc(l.metodo || "—") + "</td><td>" + (l.iz == null ? "—" : nf(l.iz, 1)) + "</td><td>" + nf(l.secao, 1) + "</td><td>" + nf(l.disjuntor) + "</td><td>" + esc(l.curva) + "</td><td>" + nf(l.icc, 1) + "</td><td>" + (l.dvParcial == null ? "—" : nf(l.dvParcial, 2)) +
          "</td><td class=t>" + (l.problemas.length ? esc(l.problemas.map(function (p) { return p.texto; }).join(" ")) : "OK") + "</td></tr>");
      });
      h.push("<tr class=tot><td class=t colspan=4>TOTAL " + esc(q.quadro) + "</td><td>" + nf(q.total.va) + "</td><td>" + nf(q.total.w) + "</td><td></td><td>" + nf(q.total.R) + "</td><td>" + nf(q.total.S) +
        "</td><td>" + nf(q.total.T) + "</td><td colspan=9 class=t>" + (q.demanda ? "Demanda " + nf(q.demanda.demandaKVA, 2) + " kVA (QiBuilder)" : "") +
        " · desequilíbrio entre fases " + nf(q.desequilibrioPct, 1) + "%</td></tr></table>");
    });

    h.push(dimensionamento(qc));
    h.push(eletrodutos(M, qc));
    h.push("<h2>8. Conferências feitas pelo OrçaPRO</h2><ul><li>Somas de potência por circuito, por fase e por quadro (inclusive os quadros alimentados em cascata).</li>" +
      "<li>I<sub>B</sub> ≤ I<sub>n</sub> em cada circuito terminal (carga instalada) e em cada alimentador (demanda do QiBuilder).</li>" +
      "<li>I<sub>n</sub> ≤ I<sub>z</sub> com o método de referência e o FCA do QiBuilder (circuitos de reserva não entram: não têm carga definida).</li><li>Seção mínima por uso.</li>" +
      "<li>Queda de tensão parcial informada ≤ 4%.</li></ul>");
    h.push("<p><b>Resultado:</b> " + errosTot.length + " não conformidade(s) e " + avisosTot.length + " aviso(s).</p>");
    if (errosTot.length) h.push("<ul class=pend>" + errosTot.map(function (t) { return "<li><b>" + esc(t) + "</b></li>"; }).join("") + "</ul>");
    if (avisosTot.length) h.push("<ul class=pend>" + avisosTot.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>");

    var semIz = [];
    qc.forEach(function (q) { q.linhas.forEach(function (l) { l.problemas.forEach(function (p) { if (/^Capacidade do cabo não conferida/.test(p.texto)) semIz.push(q.quadro + " " + l.numero + " (" + p.texto.replace(/^Capacidade do cabo não conferida: /, "").replace(/\.$/, "") + ")"); }); }); });
    h.push("<h2>9. Pendências (o que o OrçaPRO não conferiu)</h2><ul class=pend>" +
      (semIz.length ? "<li><b>Capacidade de condução (I<sub>z</sub>) não conferida em " + semIz.length + " circuito(s):</b> " + esc(semIz.join("; ")) + ".</li>" : "") +
      "<li><b>Fator de agrupamento:</b> é o que o QiBuilder calculou e gravou no arquivo (o OrçaPRO não recontou os circuitos em cada eletrocalha/eletroduto); circuito sem esse dado no arquivo fica com I<sub>z</sub> não conferida.</li>" +
      "<li><b>Queda de tensão total:</b> o arquivo traz a parcial de cada circuito; a total (do ponto de entrega ao ponto mais distante) não foi refeita.</li>" +
      "<li><b>DR e DPS:</b> o arquivo indica os dispositivos por quadro, mas a lista de circuitos protegidos por DR não foi conferida contra a NBR 5410 5.1.3.2.2.</li>" +
      "<li><b>Aterramento</b> (eletrodo, condutor de aterramento e equipotencialização principal): não vem no arquivo de fiação do QiBuilder; detalhar no projeto do padrão de entrada conforme a concessionária.</li>" +
      "<li><b>Curto-circuito e seletividade:</b> o arquivo traz a capacidade de interrupção de cada disjuntor, não a impedância da rede no ponto; não refeitos.</li>" +
      (pendenciasModelo && pendenciasModelo.length ? "<li><b>Orçamento dos eletrodutos de aço:</b><ul>" + pendenciasModelo.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></li>" : "") +
      "</ul>");

    h.push("<h2>10. Quantitativos</h2>");
    function tab(tit, m, un, dec) {
      var ks = Object.keys(m).sort(); if (!ks.length) return;
      h.push("<table><tr><th>" + esc(tit) + "</th><th>Quant. (" + un + ")</th></tr>" + ks.map(function (k) { return "<tr><td class=t>" + esc(k) + "</td><td>" + nf(m[k], dec || 0) + "</td></tr>"; }).join("") + "</table>");
    }
    tab("Luminárias / pontos de luz", Q.luminarias, "un"); tab("Tomadas e pontos de força", Q.tomadas, "un"); tab("Interruptores e comandos", Q.comandos, "un");
    tab("Caixas e conduletes de passagem", Q.caixas, "un"); tab("Eletrodutos", Q.eletrodutos, "m", 1); tab("Eletrocalhas", Q.eletrocalhas, "m", 1); tab("Acessórios de eletrocalha", Q.acessoriosEletrocalha || {}, "un");
    h.push("<p class=p>Comprimentos medidos no traçado do projeto (eixo, com as descidas verticais até cada caixa), sem perdas nem sobras. Fiação: ver quadro de cargas (seções) — o comprimento de cabo por circuito não foi extraído nesta versão.</p>");
    h.push("</body></html>");
    return h.join("\n");
  }
  /* 6. Dimensionamento circuito a circuito — a cadeia inteira da 5.3.4.1 numa linha por circuito.
     ⚠ I2 ≤ 1,45·Iz só é conferido sob a premissa escrita: disjuntor de uso doméstico/análogo (NBR NM 60898),
     cuja corrente convencional de atuação é I2 = 1,45·In; aí a condição b) vira In ≤ Iz. Outro dispositivo:
     o arquivo não diz o I2 e a coluna fica "não conferido" (recado que mente é pior que recado nenhum). */
  function dimensionamento(qc) {
    var h = ["<h2>6. Dimensionamento circuito a circuito</h2><p class=p>NBR 5410 5.3.4.1: a) I<sub>B</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub>; b) I<sub>2</sub> ≤ 1,45·I<sub>z</sub>. " +
      "I<sub>z</sub> = I<sub>z,tabela</sub> × FCA × condutores em paralelo. Premissa para b): disjuntor NBR NM 60898 (I<sub>2</sub> = 1,45·I<sub>n</sub>); com ela, b) equivale a I<sub>n</sub> ≤ I<sub>z</sub>.</p>"];
    function sim(c) { return c == null ? "<span class=nc>não conferido</span>" : (c ? "<span class=ok>atende</span>" : "<span class=nok>NÃO atende</span>"); }
    var nOk = 0, nNao = 0, nNc = 0;
    qc.forEach(function (q) {
      h.push("<p><b>" + esc(q.quadro) + "</b></p><table><tr><th>Circ.</th><th>Descrição</th><th>I<sub>B</sub> (A)</th><th>I<sub>n</sub> (A)</th><th>Seção (mm²)</th><th>Mét.</th><th>Carreg.</th><th>I<sub>z,tab</sub> (A)</th><th>FCA</th><th>I<sub>z</sub> (A)</th>" +
        "<th>I<sub>B</sub> ≤ I<sub>n</sub></th><th>I<sub>n</sub> ≤ I<sub>z</sub></th><th>I<sub>2</sub> ≤ 1,45·I<sub>z</sub></th><th>ΔV parc. (%)</th></tr>");
      q.linhas.forEach(function (l) {
        if (l.reserva) return;
        var c = l.cap, a = l.ib != null && l.disjuntor ? l.ib <= l.disjuntor + 1e-9 : null, b = c && l.disjuntor ? l.disjuntor <= c.iz + 1e-6 : null;
        /* ⚠ I2 = 1,45·In só vale para disjuntor (NBR NM 60898 / IEC 60947-2); fusível ou dispositivo sem tipo no nome: não conferido */
        var i2 = l.dispositivo === "disjuntor" ? b : null;
        /* ΔV: o limite de 4 % é do circuito terminal; no alimentador mostra-se o valor, sem julgar */
        var dv = l.dvParcial == null || l.alimentador ? null : l.dvParcial <= 4;
        [a, b].concat(l.alimentador ? [] : [dv]).forEach(function (v) { if (v === true) nOk++; else if (v === false) nNao++; else nNc++; });
        h.push("<tr><td class=t>" + esc(l.numero) + "</td><td class=t>" + esc(l.descricao) + "</td><td>" + (l.ib == null ? "—" : nf(l.ib, 1)) + "</td><td>" + nf(l.disjuntor) + "</td><td>" + nf(l.secao, 1) +
          "</td><td class=t>" + esc(c ? c.ref : (l.metodo || "—")) + "</td><td>" + (c ? c.n : "—") + "</td><td>" + (c ? nf(c.izTabela, 1) + " <span class=p>(" + esc(c.tabela) + ")</span>" : "—") + "</td><td>" + (c ? nf(c.fca, 2) : "—") +
          "</td><td>" + (c ? nf(c.iz, 1) : "—") + "</td><td>" + sim(a) + "</td><td>" + sim(b) + "</td><td>" + sim(i2) + "</td><td>" + (l.dvParcial == null ? "—" : nf(l.dvParcial, 2) + (l.alimentador ? " <span class=p>(alimentador: sem limite aplicado)</span>" : " " + sim(dv))) + "</td></tr>");
      });
      h.push("</table>");
    });
    h.push("<p><b>Resumo:</b> " + nOk + " verificação(ões) atendida(s), " + nNao + " não atendida(s), " + nNc + " não conferida(s) (sem método/tabela ou sem dado no arquivo).</p>");
    return h.join("");
  }
  /* 7. Eletrodutos — DN do projeto × DN mínimo do fabricante para o número de condutores que passa em cada um
     (a fiação de cada trecho é a do roteamento da prancha: do quadro ao ponto pelo grafo dos condutos) */
  function eletrodutos(M, qc) {
    var PRf = global.ElePranchaRef || (typeof require === "function" ? (function () { try { return require("./eleprancharef.js"); } catch (e) { return null; } })() : null);
    var TB = global.EleTabelas || (typeof require === "function" ? (function () { try { return require("./eletabelas.js"); } catch (e) { return null; } })() : null);
    var h = ["<h2>7. Eletrodutos e ocupação</h2><p class=p>NBR 5410 6.2.11.1.6 a): taxa de ocupação ≤ 53 % (1 condutor), 31 % (2), 40 % (3 ou mais), pelo diâmetro externo dos cabos e a área útil do eletroduto. " +
      "A ficha do fabricante não dá o diâmetro interno; a conferência usa o DN mínimo que ela indica para o número de condutores (todos contados como a maior seção do trecho, critério conservador). Só eletroduto de PVC; aço e eletrocalha ficam fora.</p>"];
    if (!PRf || !TB || !TB.dnMinimo) { h.push("<p><b>Pendente:</b> motor de roteamento ou tabela do fabricante não carregados nesta tela.</p>"); return h.join(""); }
    /* chave QUADRO|CIRCUITO: o circuito 1 de cada quadro é outro cabo */
    var sec = {}; qc.forEach(function (q) { q.linhas.forEach(function (l) { var k = q.quadro + "|" + l.numero; sec[k] = Math.max(sec[k] || 0, Number(l.secao) || 0); }); });
    var PQ = PRf.deQiBuilder(M, qc, {}), n = 0, ok0 = 0, ruim = [], fora = 0, semFio = 0;
    var chaves = Object.keys(TB.OCUPACAO.dn).map(Number).sort(function (a, b) { return a - b; });
    PQ.pavimentos.forEach(function (P) { P.condutos.forEach(function (c) {
      if (c.tipo === "calha" || c.material === "aco") return;
      var fio = c.fio || []; if (!fio.length) { semFio++; return; }
      var nc = 0, sm = 0; fio.forEach(function (f) { nc += (f.F || 0) + (f.N || 0) + (f.T || 0) + (f.R || 0); sm = Math.max(sm, sec[(f.q || "") + "|" + f.c] || 0); });
      var chave = null; for (var i = 0; i < chaves.length; i++) if (chaves[i] >= sm - 1e-9) { chave = chaves[i]; break; }
      var dmin = chave == null ? null : TB.dnMinimo(nc, chave); n++;
      if (dmin == null) { fora++; return; }
      if (Number(c.dn) >= dmin) ok0++; else ruim.push((c.nome || "?") + " (" + P.nome + "): Ø" + c.dn + " com " + nc + " condutores de até " + String(chave).replace(".", ",") + " mm² — mínimo Ø" + dmin);
    }); });
    h.push("<p>Eletrodutos de PVC com fiação roteada: <b>" + n + "</b> · atendem o DN mínimo: <b>" + ok0 + "</b> · abaixo do mínimo: <b>" + ruim.length + "</b> · fora da ficha (muitos condutores ou seção acima de 16 mm²): <b>" + fora + "</b>" +
      (semFio ? " · sem fiação roteada (não conferidos): " + semFio : "") + ".</p>");
    if (ruim.length) h.push("<ul class=pend>" + ruim.slice(0, 40).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + (ruim.length > 40 ? "<li>… e mais " + (ruim.length - 40) + "</li>" : "") + "</ul>");
    return h.join("");
  }
  function tensoes(M) {
    var t = {}; M.circuitos.forEach(function (c) { if (c.tensaoFase) t[c.tensaoLinha + "/" + c.tensaoFase + " V"] = 1; });
    return Object.keys(t).join(", ") || "não informada";
  }
  function cadeia(M) {
    return M.quadros.filter(function (q) { return q.alimenta && q.alimenta.length; }).map(function (q) { return q.nome + " → " + q.alimenta.join(", "); }).join("; ") || "quadro único";
  }

  var QibDocs = { memorial: memorial, quantitativos: quantitativos, _dimensionamento: dimensionamento };
  global.QibDocs = QibDocs;
  if (typeof module !== "undefined" && module.exports) module.exports = QibDocs;
})(typeof window !== "undefined" ? window : this);
