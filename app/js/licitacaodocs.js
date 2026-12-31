/* =====================================================================
 * licitacaodocs.js — PACOTE DE DOCUMENTOS DA PROPOSTA DE LICITAÇÃO
 *
 * O órgão entrega a planilha dele; o licitante aplica o desconto (js/licitacao.js)
 * e precisa sair com a PROPOSTA completa no timbrado da empresa: carta, resumo,
 * planilha, analítico, composições, quantitativos, curva ABC, cronograma, BDI e
 * encargos. Este módulo monta esse pacote a partir do orçamento (já com desconto)
 * + dados da empresa + a leitura do PDF do órgão (`config.licitacao.leitura`).
 *
 * ⚠ UMA FONTE DE VALORES. Todo número de dinheiro deste documento sai de
 *   `Orcamento.calcular(orc).linhas` (preço e custo de cada item) e o total é
 *   `Licitacao.totalProposta(orc)`. A carta, o resumo, a planilha, a curva ABC e o
 *   cronograma batem com ele ao centavo — se não baterem, `montar` RECUSA com o
 *   motivo (proposta com dois valores diferentes é causa de desclassificação). Os
 *   insumos já vêm reescalados pelo desconto (js/licitacao.js, `_escalarInsumos`):
 *   NUNCA reescalar de novo aqui.
 *
 * ⚠ NADA É INVENTADO. Dado da empresa que falta sai como `[PREENCHER: ...]` em
 *   vermelho; encargo, cronograma ou BDI que o pacote não trouxe viram
 *   "PENDÊNCIA: ..."; composição auxiliar que a base não tem entra como "sem
 *   detalhamento na base". A leitura do PDF por OCR perde acento e espaço: a
 *   descrição só é trocada pela da base quando o CÓDIGO existe nela e o texto lido é
 *   o mesmo (sem acento/espaço) ou muito parecido — nunca por outro texto.
 *
 * Módulo PURO até a paginação: `montar`/`html` não tocam o DOM. `paginar` é a
 * única função que usa o DOM (mede a página real e quebra tabela em linhas), e só
 * é chamada por quem mostra o documento (tela do app ou o navegador sem tela da
 * simulação). ES5 de propósito (ver CLAUDE.md).
 * ===================================================================== */
(function (global) {
  "use strict";

  function _dep(nome) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") {
      try { var m = require("./" + nome.toLowerCase() + ".js"); if (m) return m; } catch (e) {}
    }
    return null;
  }
  function U() { return _dep("Util"); }
  function O() { return _dep("Orcamento"); }
  function L() { return _dep("Licitacao"); }
  function s(v) { return String(v == null ? "" : v).trim(); }
  /* sem acento (composto ou decomposto): "Próprio", "Próprio" -> "Proprio" */
  function semAcento(v) {
    var t = s(v);
    if (typeof t.normalize === "function") t = t.normalize("NFD");
    return t.replace(/[̀-ͯ]/g, "").replace(/[ÓÒÔÕÖ]/g, "O").replace(/[óòôõö]/g, "o");
  }
  function nm(v) { var u = U(); return u ? u.num(v) : (Number(v) || 0); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- números no padrão da proposta ---------------- */
  function arr(x, c) {
    var f = Math.pow(10, c), sg = x < 0 ? -1 : 1;
    return sg * Math.round(Math.abs(x) * f + 1e-9) / f;
  }
  function fmt(n, c) {
    n = Number(n) || 0;
    var t = arr(n, c).toFixed(c), neg = t.charAt(0) === "-";
    if (neg) t = t.slice(1);
    var p = t.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "-" : "") + p.join(",");
  }
  function R(n) { return "R$ " + fmt(n, 2); }          // R$ 1.234,56
  function R4(n) { return "R$ " + fmt(n, 4); }         // custo com 4 casas, como no modelo
  function P(n) { return fmt(n, 2) + "%"; }
  function C8(n) { return fmt(n, 8); }                  // coeficiente com 8 casas
  function cap(t) { t = s(t); return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }

  /* ---------------- texto: sem acento, sem espaço, parecença ---------------- */
  function norm(t) {
    var x = String(t == null ? "" : t).toUpperCase();
    try { x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {}
    return x.replace(/[^A-Z0-9]/g, "");
  }
  function lev(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur[0] = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[b.length];
  }
  /* 0..1 sobre os textos normalizados */
  function parecido(a, b) {
    var x = norm(a), y = norm(b);
    if (!x || !y) return 0;
    if (x === y) return 1;
    return 1 - lev(x, y) / Math.max(x.length, y.length);
  }
  var LIM_PARECIDO = 0.8;

  /* ---------------- categorias ---------------- */
  var CAT_ROT = { MO: "Mão de Obra", MAT: "Material", EQ: "Equipamento Custo Horário", OUTROS: "Serviços" };
  var CAT_ROT_Q = { MO: "Mão de Obra", MAT: "Material", EQ: "Equipamento", OUTROS: "Serviço" };
  var CATS = ["MO", "MAT", "EQ", "OUTROS"];
  /* categoria de exibição do insumo: composição auxiliar é "OUTROS" (serviço), em qualquer base */
  function catDe(i) {
    if (i && String(i.tipo || "").toUpperCase() === "COMPOSICAO") return "OUTROS";
    var c = String((i && i.categoria) || "").toUpperCase();
    return (c === "MO" || c === "MAT" || c === "EQ") ? c : "OUTROS";
  }

  /* ---------------- datas e prazos por extenso ---------------- */
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  function dataExtensoUpper(d) {
    d = (d instanceof Date) ? d : new Date(d || Date.now());
    if (isNaN(d.getTime())) d = new Date();
    return (d.getDate() + " de " + MESES[d.getMonth()] + " de " + d.getFullYear()).toUpperCase();
  }
  /* data da carta como no modelo da Arcturo: dd/mm/aaaa */
  function dataCurta(d) {
    d = (d instanceof Date) ? d : new Date(d || Date.now());
    if (isNaN(d.getTime())) d = new Date();
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  /* "6 meses" → "06 (seis) meses". Texto que não segue esse jeito sai como veio. */
  function prazoExt(txt) {
    var t = s(txt), m = t.match(/^(\d{1,3})\s*(mes|meses|mês|dia|dias|semana|semanas|ano|anos)\b(.*)$/i);
    /* número puro ("90", como o CertamePRO grava comercial.prazoExecucao) = dias */
    if (!m && /^\d{1,3}$/.test(t)) m = [t, t, "dias", ""];
    if (!m) return t;
    var n = parseInt(m[1], 10), u = U(), ext = u && u.valorExtenso ? u.valorExtenso(n).replace(/ (reais|real)$/, "") : "";
    if (!ext) return t;
    var un = m[2].toLowerCase(); if (un === "mes") un = "mês";
    return (n < 10 ? "0" + n : String(n)) + " (" + ext + ") " + un + m[3];
  }
  /* "6 meses" / "06 (seis) meses" / "120 dias" / "2 semanas" -> dias (mês = 30 dias, a mesma conta do cronograma). Texto que não
     segue esse jeito (ex.: "seis meses", "a combinar") -> null: quem chama trata como divergência, nunca como igual. */
  function diasDoTexto(txt) {
    var x = String(txt == null ? "" : txt).toLowerCase();
    try { x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {}
    /* Não ancora no início ("até 120 dias", "prazo de 120 dias"), mas só lê número COLADO a uma unidade de tempo e fora de
       outro número ("1.200 dias" não é 200): "item 120" não é prazo. Mais de uma leitura e elas discordam
       ("6 meses e 10 dias") -> null: quem chama trata como divergência, nunca escolhe uma. */
    var re = /(^|[^\d.,])(\d{1,4})\s*(?:\([^)]*\)\s*)?(dias?|meses|mes|semanas?|anos?)\b/g, m, achados = [];
    while ((m = re.exec(x)) !== null) {
      var n = parseInt(m[2], 10), u = m[3];
      achados.push(/^dia/.test(u) ? n : (/^mes/.test(u) ? n * 30 : (/^semana/.test(u) ? n * 7 : n * 360)));
      re.lastIndex = m.index + m[0].length;
    }
    if (!achados.length) return /^\s*\d{1,4}\s*$/.test(x) ? parseInt(x, 10) : null;   // número puro = dias
    for (var k = 1; k < achados.length; k++) if (achados[k] !== achados[0]) return null;
    return achados[0];
  }
  /* texto comparável: sem acento, sem caixa, só letras e números separados por um espaço */
  function normObj(t) { return semAcento(t).replace(/[^a-z0-9]+/g, " ").replace(/^ | $/g, ""); }
  /* OBJETO da carta. Ordem: opcoes.objeto -> lic.objeto (lido do edital) -> obra.nome -> orc.nome. O nome do orçamento costuma
     ser o do órgão ("MUNICIPIO DE ..."): resultado igual ao nome do órgão/cliente, ou só "MUNICIPIO/PREFEITURA DE X", não é
     objeto e a carta sai com [PREENCHER: objeto] (nunca o nome do órgão no lugar do que se contrata). */
  function objetoDaCarta(orc, lic, opcoes) {
    var cand = [["opcoes", s(opcoes.objeto)], ["edital", s(lic.objeto)], ["obra", s(orc.obra && orc.obra.nome)], ["orcamento", s(orc.nome)]];
    var esc0 = null, k;
    for (k = 0; k < cand.length; k++) if (cand[k][1]) { esc0 = cand[k]; break; }
    var nomes = [s(lic.orgao && lic.orgao.nome), s(orc.cliente && typeof orc.cliente === "object" ? orc.cliente.nome : orc.cliente)].filter(Boolean);
    if (!esc0) return { texto: "", origem: "", invalido: true, motivo: "o orçamento não tem objeto nem nome de obra", comparou: nomes.length > 0 };
    var n = normObj(esc0[1]), motivo = "";
    nomes.forEach(function (x) { if (!motivo && normObj(x) === n) motivo = "o texto é o nome do órgão/cliente (\"" + esc0[1] + "\")"; });
    if (!motivo && /^(municipio|prefeitura( municipal)?|camara( municipal)?|governo) (de|do|da|dos|das) [a-z0-9]+( [a-z0-9]+){0,3}$/.test(n)) motivo = "o texto é só o nome do município (\"" + esc0[1] + "\")";
    return { texto: motivo ? "" : esc0[1], origem: esc0[0], invalido: !!motivo, motivo: motivo, comparou: nomes.length > 0 };
  }
  /* Início da validade como vem do edital. "da data de abertura" sozinho deixa a frase da carta manca
     ("é de 90 dias, da data de abertura"): começo em da/de/do ganha "contados". "a contar", "contados" e "a partir" ficam como estão. */
  function contagemValidade(inicio) {
    var x = s(inicio).replace(/[\s.]+$/, "");
    return /^d[aeo]s?\s/i.test(x) ? "contados " + x.charAt(0).toLowerCase() + x.slice(1) : x;
  }
  function validadeExt(dias) {
    var n = parseInt(dias, 10);
    if (!(n > 0)) return "";
    var u = U(), ext = u && u.valorExtenso ? u.valorExtenso(n).replace(/ (reais|real)$/, "") : "";
    return n + (ext ? " (" + ext + ")" : "") + " dias";
  }

  /* =====================================================================
   * BASE DE REFERÊNCIA (SEINFRA etc.) — para descrição pelo código e composições auxiliares
   * `baseDe(pacote)`: pacote = { tabela, mes, uf, desonerado, fonte, dados:[composições] }
   * ===================================================================== */
  /* regime do projeto (true = desonerado): o das tabelas do edital; sem ele, o do orçamento; sem ele, o da tabela de encargos do órgão. null = não sabido */
  function regimeProjeto(leitura, orc) {
    var bool = function (x) { return x === true || x === false; }, t = leitura && leitura.tabelas, e = leitura && leitura.encargos;
    if (t && bool(t.desonerado)) return t.desonerado;
    if (orc && bool(orc.desonerado)) return orc.desonerado;
    return e && bool(e.desonerado) ? e.desonerado : null;
  }
  function baseDe(pacote) {
    if (!pacote) return null;
    var dados = Array.isArray(pacote.dados) ? pacote.dados : (Array.isArray(pacote) ? pacote : []);
    var comp = {}, ins = {}, i, j;
    for (i = 0; i < dados.length; i++) {
      var c = dados[i];
      if (!c || c.codigo == null) continue;
      comp[String(c.codigo)] = c;
      var lst = Array.isArray(c.insumos) ? c.insumos : [];
      for (j = 0; j < lst.length; j++) {
        var x = lst[j];
        if (x && x.codigo != null && !ins[String(x.codigo)]) ins[String(x.codigo)] = x;
      }
    }
    return {
      tabela: s(pacote.tabela), mes: s(pacote.mes), uf: s(pacote.uf), desonerado: pacote.desonerado,
      fonte: s(pacote.fonte),
      obter: function (cod) { return comp[String(cod)] || null; },
      insumo: function (cod) { return ins[String(cod)] || null; },
      codigosInsumo: function () { return Object.keys(ins); },
      total: dados.length
    };
  }

  /* =====================================================================
   * ENCARGOS SOCIAIS lidos do PDF — parse em blocos A/B/C/D
   * O PDF do órgão traz DUAS tabelas (desonerada e não desonerada) e as linhas de
   * total vêm sem código. Aqui: separa os blocos, ordena as linhas por grupo, une
   * os totais lidos e escolhe a tabela do regime do orçamento.
   * ===================================================================== */
  var ENC_NOMES = {
    A1: "INSS", A2: "SESI", A3: "SENAI", A4: "INCRA", A5: "SEBRAE", A6: "Salário Educação",
    A7: "Seguro Contra Acidentes de Trabalho", A8: "FGTS", A9: "SECONCI",
    B1: "Repouso Semanal Remunerado", B2: "Feriados", B3: "Auxílio - Enfermidade", B4: "13º Salário",
    B5: "Licença Paternidade", B6: "Faltas Justificadas", B7: "Dias de Chuvas", B8: "Auxílio Acidente de Trabalho",
    B9: "Férias Gozadas", B10: "Salário Maternidade",
    C1: "Aviso Prévio Indenizado", C2: "Aviso Prévio Trabalhado", C3: "Férias Indenizadas",
    C4: "Depósito Rescisão Sem Justa Causa", C5: "Indenização Adicional",
    D1: "Reincidência de Grupo A sobre Grupo B",
    D2: "Reincidência de Grupo A sobre Aviso Prévio Trabalhado e Reincidência do FGTS sobre Aviso Prévio Indenizado"
  };
  /* Grupo E (complementares: vale-refeição, vale-transporte, EPI, seguro de vida — comum em SP). Os nomes variam de edital para edital,
     então não há ENC_NOMES do E: o código vale por si. Sem isto a linha E1 perdia o código e o "recuperar pelo nome" a mandava
     para outro grupo (e a posição 5 do total virava "GERAL"). */
  function ehCodE(c) { return /^E\d+$/.test(s(c)); }
  /* ⚠ o OCR lê "B1 Repouso Semanal Remunerado" como "E1": E\d+ com descrição parecida com um nome de A–D NÃO é grupo E, é código perdido,
     e segue pelo "recuperar pelo nome" como sempre (senão um quadro A–D certo virava PENDÊNCIA por "grupo E" fantasma). Limite 0,7 e não os
     0,5 da recuperação: nomes curtos de A–D dão 0,5 com itens reais do E ("EPI" x "SESI" = 0,50; "vale alimentação" x "Salário Educação" = 0,53). */
  function pareceNomeAD(desc) {
    return ENC_ORDEM.some(function (c) { return parecido(desc, ENC_NOMES[c]) >= 0.7; });
  }
  var ENC_ORDEM = (function () {
    var o = [], g = { A: 9, B: 10, C: 5, D: 2 }, k, n;
    for (k in g) for (n = 1; n <= g[k]; n++) o.push(k + n);
    return o;
  })();

  /* "01/2026" ou "2026-01" -> "2026-01"; outra coisa volta como veio */
  function vigAAAAMM(v) {
    v = s(v);
    var m = /^(\d{1,2})\/(\d{4})$/.exec(v);
    if (m) return m[2] + "-" + (m[1].length < 2 ? "0" + m[1] : m[1]);
    return v;
  }

  function parseEncargos(leitura) {
    var linhas = leitura && leitura.encargos && Array.isArray(leitura.encargos.linhas) ? leitura.encargos.linhas : [];
    if (!linhas.length) return { ok: false, motivo: "encargos não informados" };
    var blocos = [], blo = null, ordemG = ["A", "B", "C", "D", "E"], i;
    function novoBloco() { return { linhas: [], totais: [], geral: null, nTot: 0 }; }
    blo = novoBloco();
    for (i = 0; i < linhas.length; i++) {
      var l = linhas[i] || {}, cod = s(l.codigo), desc = s(l.descricao);
      var h = nm(l.horista), m = nm(l.mensalista);
      if (!cod && !desc) {                      // linha de TOTAL lida: vale o grupo que veio nela (a posição só em leitura antiga)
        /* com linhas E\d+ no bloco a 5ª linha de total é o grupo E (antes virava "GERAL"); sem elas, A–D como sempre */
        var nG = blo.linhas.some(function (x) { return ehCodE(x.codigo); }) ? 5 : 4;
        var qual = s(l.total) || (blo.nTot < nG ? ordemG[blo.nTot] : "GERAL");
        /* E sem subtotal próprio e totais por posição: a 5ª linha sem rótulo que vale A+B+C+D + soma dos itens E é o GERAL, não o total E */
        if (!s(l.total) && nG === 5 && blo.nTot === 4) {
          var aH = 0, aM = 0, eH = 0, eM = 0, nE = 0;
          blo.totais.forEach(function (t0) { aH += t0.horista; aM += t0.mensalista; });
          blo.linhas.forEach(function (x) { if (ehCodE(x.codigo)) { eH += x.horista; eM += x.mensalista; nE++; } });
          var tG = 0.015 + Math.max(0.02, 0.005 * nE);
          if (Math.abs(h - (aH + eH)) <= tG && Math.abs(m - (aM + eM)) <= tG) qual = "GERAL";
        }
        if (qual === "GERAL") { blo.geral = { horista: h, mensalista: m }; blocos.push(blo); blo = novoBloco(); continue; }
        blo.totais.push({ grupo: qual, horista: h, mensalista: m });
        blo.nTot++;
        continue;
      }
      /* E\d+ só vale como grupo E depois de linhas D e com descrição que não lembra A–D (ver pareceNomeAD); fora disso o código é tratado como perdido */
      if (ehCodE(cod) && !(blo.linhas.some(function (x) { return /^D\d+$/.test(x.codigo); }) && !pareceNomeAD(desc))) cod = "";
      /* Valor nulo NÃO é "Não incide" por si só: só B1, B2 e B7 do mensalista não incidem (tabela oficial). O resto vira
         "valor não lido" (decidido abaixo, com o código já recuperado). Soma como zero. O CertamePRO troca None por 0:
         B1/B2/B7 mensalista zero em tabela de fonte oficial também é "Não incide". */
      blo.linhas.push({ codigo: cod, descricao: desc, horista: h, mensalista: m, mNulo: l.mensalista == null, mZero: l.mensalista != null && m === 0, hNulo: l.horista == null });
    }
    if (blo.linhas.length || blo.nTot) blocos.push(blo);
    if (!blocos.length) return { ok: false, motivo: "encargos não informados" };

    /* escolha do bloco: o do regime do orçamento. Na tabela DESONERADA o INSS patronal (A1) é zero. */
    /* Regime: a tabela que o CertamePRO manda (leitura.encargos, com `fonte` e `desonerado`) diz o próprio regime e vale
       primeiro; senão, o regime das tabelas do edital (leitura.tabelas). */
    var encObj = leitura && leitura.encargos ? leitura.encargos : null;
    var encReg = encObj && (encObj.desonerado === true || encObj.desonerado === false) ? encObj.desonerado : null;
    var tabReg = leitura && leitura.tabelas ? leitura.tabelas.desonerado : null;
    var regimeLido = encReg != null ? encReg : tabReg;
    var regimeSabido = regimeLido === true || regimeLido === false;
    var desonerado = regimeLido === true;
    var fonteOficial = !!(leitura && leitura.regimeConfirmado) || !!(encObj && s(encObj.fonte) && /oficial|sinapi/i.test(s(encObj.fonte)));
    var tabelaDeFonte = !!(encObj && s(encObj.fonte) && encReg != null);
    var avisosRegime = [];
    if (encReg != null && (tabReg === true || tabReg === false) && tabReg !== encReg) avisosRegime.push("o regime da tabela de encargos (" + (encReg ? "desonerado" : "não desonerado") + ") difere do regime das tabelas do edital (" + (tabReg ? "desonerado" : "não desonerado") + "); vale o da tabela de encargos");
    function inss(b) {
      for (var k = 0; k < b.linhas.length; k++) if (b.linhas[k].codigo === "A1") return b.linhas[k].horista;
      return null;
    }
    /* A1 (INSS patronal) na tabela oficial atual: desonerado de 0 a 10% (reoneração gradual, Lei 14.973/2024), não desonerado 20%.
       Com regime conhecido e UM bloco, ele serve se o A1 não contradiz o regime (desonerado com A1 de 0 a 10; não desonerado com
       A1 maior que zero). */
    function a1Combina(v) { return v != null && (desonerado ? (v >= 0 && v <= 10) : v > 0); }
    /* ESCOLHA PELO INSS (A1). Com mais de um bloco com A1: não desonerado = o de MAIOR A1, desonerado = o de MENOR
       (A1 igual = não confirma). Bloco sem A1 é ignorado (o primeiro lido pode vir sem A1 e não pode derrubar a escolha).
       Com um bloco só com A1 (ou um só no total), vale o A1 contra o regime. Tabela vinda da base (EncargosTab) ou do
       CertamePRO (fonte + desonerado) já traz o regime: confirmada. */
    var esc = null, porRegra = false;
    if (leitura && leitura.regimeConfirmado && blocos.length === 1) { esc = blocos[0]; porRegra = true; }
    else if (tabelaDeFonte && blocos.length === 1) { esc = blocos[0]; porRegra = true; }
    else if (regimeSabido && blocos.length > 1) {
      var comA1 = blocos.filter(function (b2) { return inss(b2) != null; });
      if (comA1.length >= 2) {
        var mx = comA1[0], mn = comA1[0];
        comA1.forEach(function (b2) { if (inss(b2) > inss(mx)) mx = b2; if (inss(b2) < inss(mn)) mn = b2; });
        if (inss(mx) > inss(mn)) { esc = desonerado ? mn : mx; porRegra = true; }
      } else if (comA1.length === 1 && a1Combina(inss(comA1[0]))) { esc = comA1[0]; porRegra = true; }
    } else if (regimeSabido && blocos.length === 1) {
      if (a1Combina(inss(blocos[0]))) { esc = blocos[0]; porRegra = true; }
    }
    var avisos = avisosRegime.slice();
    if (!esc) { esc = blocos[0]; avisos.push("não foi possível confirmar qual tabela de encargos é a do regime do orçamento; usada a primeira lida. Conferir."); }
    else if (blocos.length > 1) avisos.push("o PDF traz " + blocos.length + " tabelas de encargos; usada a do regime " + (desonerado ? "desonerado" : "não desonerado"));

    /* códigos: o OCR perde alguns (B5 virou "85"); recupera pelo texto, dentro do mesmo grupo */
    var usados = {}, grupoAtual = "A", out = [];
    esc.linhas.forEach(function (l) { if (ENC_NOMES[l.codigo]) usados[l.codigo] = true; });
    esc.linhas.forEach(function (l) {
      var cod = (ENC_NOMES[l.codigo] || ehCodE(l.codigo)) ? l.codigo : "";
      if (!cod) {
        var melhor = "", mp = 0.5;
        ENC_ORDEM.forEach(function (c2) {
          if (usados[c2] || c2.charAt(0) < grupoAtual) return;
          var p = parecido(l.descricao, ENC_NOMES[c2]);
          if (p > mp) { mp = p; melhor = c2; }
        });
        if (melhor) { cod = melhor; usados[cod] = true; avisos.push("código " + melhor + " recuperado pelo texto lido (\"" + l.descricao + "\")"); }
      }
      if (cod) grupoAtual = cod.charAt(0);
      var nome = l.descricao;
      if (cod && ENC_NOMES[cod] && parecido(l.descricao, ENC_NOMES[cod]) >= 0.4) nome = ENC_NOMES[cod];
      var ehNI = cod === "B1" || cod === "B2" || cod === "B7", ni = false, mNL = false;
      if (l.mNulo) { if (ehNI) ni = true; else mNL = true; }
      else if (l.mZero && ehNI && fonteOficial) ni = true;
      if (mNL || l.hNulo) avisos.push("valor não lido na linha " + (cod || "sem código") + " (" + nome + "): " + (l.hNulo ? "horista" : "mensalista") + "; a linha sai como PENDÊNCIA");
      out.push({ codigo: cod, grupo: cod ? cod.charAt(0) : "", descricao: nome, horista: l.horista, mensalista: l.mensalista, mensalistaNI: ni, mensalistaNL: mNL, horistaNL: !!l.hNulo });
    });
    /* grupos */
    var grupos = [], gi, errE = "";
    var temE = esc.linhas.some(function (x) { return ehCodE(x.codigo); }) || esc.totais.some(function (t) { return t.grupo === "E"; });
    for (gi = 0; gi < (temE ? 5 : 4); gi++) {
      var g = ordemG[gi];
      var ls = out.filter(function (x) { return x.grupo === g; });
      var lido = null;
      esc.totais.forEach(function (t) { if (t.grupo === g) lido = t; });
      var sh = 0, sm = 0;
      ls.forEach(function (x) { sh += x.horista; sm += x.mensalista; });
      var rawH = sh, rawM = sm;
      sh = arr(sh, 2); sm = arr(sm, 2);
      var linhasG = ls.slice();
      /* grupo E: aceito só se os itens fecham com o total E lido (0,02: itens de 2 casas somam até um centavo ou dois de diferença).
         Não vira "linha de diferença" como A–D: E que não fecha é leitura ruim e a proposta sai PENDÊNCIA em vez de imprimir um quadro torto. */
      var tolE = Math.max(0.02, 0.005 * ls.length);   // cada item arredondado erra até meio centavo: a tolerância cresce com o nº de itens
      if (g === "E" && lido && (Math.abs(lido.horista - rawH) > tolE || Math.abs(lido.mensalista - rawM) > tolE))
        errE = "grupo E, soma dos itens " + fmt(rawH, 2) + "% / " + fmt(rawM, 2) + "% difere do total E lido " + fmt(lido.horista, 2) + "% / " + fmt(lido.mensalista, 2) + "%";
      /* total lido maior que a soma das linhas: falta linha na leitura. A diferença entra COMO
         diferença, marcada — nunca como um item com código/nome inventado. */
      if (lido && g !== "E" && (Math.abs(lido.horista - sh) > 0.005 || Math.abs(lido.mensalista - sm) > 0.005)) {
        var dh = arr(lido.horista - sh, 2), dm = arr(lido.mensalista - sm, 2);
        if (dh >= -0.005 && dm >= -0.005) {
          linhasG.push({ codigo: "", grupo: g, descricao: "(linha não lida do PDF do órgão: diferença para o total do grupo)", horista: dh, mensalista: dm, diferenca: true });
          avisos.push("grupo " + g + ": " + (dh ? fmt(dh, 2) + "%" : "") + " / " + fmt(dm, 2) + "% não lidos como linha; entram como diferença para o total lido");
        } else {
          avisos.push("grupo " + g + ": a soma das linhas lidas (" + fmt(sh, 2) + "% / " + fmt(sm, 2) + "%) passa do total lido (" + fmt(lido.horista, 2) + "% / " + fmt(lido.mensalista, 2) + "%)");
        }
      }
      grupos.push({ grupo: g, linhas: linhasG, horista: lido ? lido.horista : sh, mensalista: lido ? lido.mensalista : sm, lido: !!lido, somaLinhas: { horista: sh, mensalista: sm } });
    }
    var tot = esc.geral;
    var somaGrupos = { horista: 0, mensalista: 0 };
    grupos.forEach(function (g2) { somaGrupos.horista += g2.horista; somaGrupos.mensalista += g2.mensalista; });
    somaGrupos.horista = arr(somaGrupos.horista, 2); somaGrupos.mensalista = arr(somaGrupos.mensalista, 2);
    var rotSoma = temE ? "A+B+C+D+E" : "A+B+C+D";
    if (errE) return { ok: false, motivo: errE };
    if (temE && tot && (Math.abs(tot.horista - somaGrupos.horista) > 0.015 || Math.abs(tot.mensalista - somaGrupos.mensalista) > 0.015))
      return { ok: false, motivo: "A+B+C+D+E lido " + fmt(tot.horista, 2) + "% / " + fmt(tot.mensalista, 2) + "% difere da soma dos grupos " + fmt(somaGrupos.horista, 2) + "% / " + fmt(somaGrupos.mensalista, 2) + "%" };
    if (tot && (Math.abs(tot.horista - somaGrupos.horista) > 0.015 || Math.abs(tot.mensalista - somaGrupos.mensalista) > 0.015)) {
      avisos.push(rotSoma + " lido (" + fmt(tot.horista, 2) + "% / " + fmt(tot.mensalista, 2) + "%) difere da soma dos grupos (" + fmt(somaGrupos.horista, 2) + "% / " + fmt(somaGrupos.mensalista, 2) + "%)");
    }
    if (!tot) avisos.push("total " + rotSoma + " não lido; mostrada a soma dos grupos");
    var tabelaFonte = null;
    if (tabelaDeFonte) tabelaFonte = { fonte: s(encObj.fonte), uf: s(encObj.uf).toUpperCase(), vigencia: vigAAAAMM(encObj.vigencia), oficial: fonteOficial, base: s(encObj.base).toUpperCase() };
    return { ok: true, grupos: grupos, total: tot || somaGrupos, avisos: avisos, desonerado: desonerado, regimeSabido: (regimeSabido || !!(leitura && leitura.regimeConfirmado)) && porRegra, tabelaFonte: tabelaFonte };
  }

  /* =====================================================================
   * BDI lido do PDF — grupos Despesas Indiretas / Benefício / Impostos
   * ===================================================================== */
  var BDI_NOMES = {
    AC: "Administração central", DF: "Despesas financeiras", R: "Riscos", SG: "Garantia/seguros",
    L: "Lucro", COFINS: "COFINS", ISS: "ISS", PIS: "PIS", CPRB: "CPRB (desoneração da folha)"
  };
  var BDI_COD = { SG: "S+G" };
  function parseBdi(leitura, pctOrc) {
    var b = leitura && leitura.bdi;
    var linhas = b && Array.isArray(b.linhas) ? b.linhas : [];
    if (!linhas.length) return { ok: false, motivo: "composição do BDI não informada" };
    var nomesGrupo = ["Despesas Indiretas", "Benefício", "Impostos"], grupos = [], cur = { nome: nomesGrupo[0], itens: [], totalLido: null }, avisos = [];
    linhas.forEach(function (l) {
      var sg = s(l.sigla).toUpperCase();
      if (sg === "TOTAL") {
        cur.totalLido = nm(l.pct); grupos.push(cur);
        cur = { nome: nomesGrupo[grupos.length] || ("Grupo " + (grupos.length + 1)), itens: [], totalLido: null };
        return;
      }
      var nome = BDI_NOMES[sg] || s(l.descricao);
      cur.itens.push({ sigla: BDI_COD[sg] || sg, descricao: nome, pct: nm(l.pct) });
    });
    if (cur.itens.length) { cur.nome = cur.nome + " (sem total lido)"; grupos.push(cur); avisos.push("grupo sem linha de total na leitura"); }
    /* BDI em mais de 3 grupos (ex.: A a F, um por parcela, e os impostos juntos no último): o nome padrão por
       posição não vale. Grupo só de impostos = "Impostos"; grupo de uma parcela = o nome dela. */
    if (grupos.length > 3) grupos.forEach(function (g, gi) {
      if (/sem total lido/.test(g.nome)) return;
      var imp = g.itens.length > 0 && g.itens.every(function (i) { return /^(ISS|COFINS|PIS|CPRB)$/.test(String(i.sigla).toUpperCase()); });
      g.nome = imp ? "Impostos" : (g.itens.length === 1 ? g.itens[0].descricao : "Grupo " + (gi + 1));
    });
    grupos.forEach(function (g) {
      var sm = 0; g.itens.forEach(function (i) { sm += i.pct; });
      g.soma = arr(sm, 2);
      if (g.totalLido != null && Math.abs(g.totalLido - g.soma) > 0.015) avisos.push(g.nome + ": total lido " + fmt(g.totalLido, 2) + "% difere da soma das linhas " + fmt(g.soma, 2) + "%");
    });
    var impresso = b.impresso != null ? nm(b.impresso) : null;
    if (impresso != null && pctOrc != null && Math.abs(impresso - pctOrc) > 0.005) {
      avisos.push("BDI impresso no PDF do órgão (" + fmt(impresso, 2) + "%) difere do BDI do orçamento (" + fmt(pctOrc, 2) + "%)");
    }
    var corrigidas = linhas.filter(function (l) { return l && l.corrigido_de != null; });
    corrigidas.forEach(function (l) { avisos.push("linha " + s(l.sigla) + ": valor lido " + fmt(nm(l.corrigido_de), 2) + "% corrigido para " + fmt(nm(l.pct), 2) + "% na leitura"); });
    /* BDI da composição IMPRESSA: a fórmula do acórdão 2622/2013 sobre as linhas lidas
       [ (1 + AC + S + R + G) x (1 + DF) x (1 + L) / (1 - I) ] - 1. Sigla fora desse conjunto = não calcula (usa o "conta" da leitura). */
    var pc = {}, desconhecida = false;
    grupos.forEach(function (g) { g.itens.forEach(function (i) {
      var k = String(i.sigla).toUpperCase();
      if (!/^(AC|S|G|R|SG|S\+G|DF|L|ISS|COFINS|PIS|CPRB)$/.test(k)) desconhecida = true;
      pc[k] = (pc[k] || 0) + i.pct;
    }); });
    var calculado = null;
    if (!desconhecida) {
      var f = function (k) { return (pc[k] || 0) / 100; };
      var imp = f("ISS") + f("COFINS") + f("PIS") + f("CPRB");
      if (imp < 1) calculado = ((1 + f("AC") + f("S") + f("G") + f("R") + f("SG") + f("S+G")) * (1 + f("DF")) * (1 + f("L")) / (1 - imp) - 1) * 100;
    }
    if (calculado == null && b.conta != null) calculado = nm(b.conta);
    /* Incoerente = a proposta difere do BDI calculado pela fórmula E TAMBÉM do impresso pelo órgão (0,01). Linhas impressas com
       2 casas podem dar 21,17% onde o órgão imprime 21,15%: igual ao impresso é arredondamento, não erro. Sem impresso vale o
       calculado, com tolerância de 0,05. */
    var difCalc = (calculado != null && pctOrc != null) ? Math.abs(calculado - pctOrc) : 0;
    var incoerente = false;
    if (calculado != null && pctOrc != null) {
      if (impresso != null) incoerente = difCalc > 0.01 && Math.abs(impresso - pctOrc) > 0.01;
      else incoerente = difCalc > 0.05;
      if (!incoerente && impresso != null && difCalc > 0.01) avisos.push("as linhas impressas dão " + fmt(calculado, 2) + "% pela fórmula, o órgão imprime " + fmt(impresso, 2) + "% e a proposta usa " + fmt(pctOrc, 2) + "% (diferença de arredondamento das linhas)");
    }
    var msg = incoerente ? ("Composição do órgão dá " + fmt(calculado, 2) + "%" + (impresso != null ? " (impresso " + fmt(impresso, 2) + "%)" : "") + ", a proposta usa " + fmt(pctOrc, 2) + "%. Reduza por desconto nos preços, que mantém o BDI, ou ajuste a composição no documento antes de enviar.") : "";
    return { ok: true, formula: s(b.formula), grupos: grupos, impresso: impresso, conta: b.conta != null ? nm(b.conta) : null, avisos: avisos, calculado: calculado, incoerente: incoerente, msgIncoerente: msg };
  }

  /* =====================================================================
   * ADMINISTRAÇÃO DA OBRA NO FORMATO DO EDITAL (composicaoOrgao.formato === "administracao")
   * O órgão imprime a equipe em MESES: preço unitário do mês x coeficiente mensal = total da linha (ao centavo); TOTAL SIMPLES = soma
   * das linhas; TOTAL PARA N MESES = simples x N; FRAÇÃO = total do prazo x fração% / 100 / 100 (fração 100 => o custo de 1% do item; semântica do CertamePRO: coef efetivo = mensal x prazo x fração / 10000); BDI; e o PERCENTUAL.
   * ⚠ O coeficiente mensal sai do coeficiente do item (por 1%): mensal = coef x fração / prazo (0,0075 x 100 / 6 = 0,125). Derivado
   *   do coeficiente ATUAL, para o desconto que mexe no coeficiente de MO (licitacao.js, _escalarInsumosMO) continuar certo.
   * ⚠ NUNCA imprime composição que não fecha com o custo da planilha. Com desconto (ou Fechar valor) os insumos já vêm reescalados
   *   (licitacao.js / fechamento.js); aqui só se fecha o CENTAVO: se arredondar total simples x prazo / fração não dá o custo da
   *   planilha, repete-se a reescala (mesmo fator, 4 casas) e o resíduo vai no preço do MAIOR insumo. Não fechou => devolve null e o
   *   item sai no formato comum, com pendência.
   * Devolve { prazo, fr, linhas:[{ codigo, descricao, unidade, pu, cm, total }], totalSimples, totalPrazo, valor, ajustado } ou null.
   * Muda `ins[].cu` e `ins[].ct` quando precisa fechar (para o resto do documento dizer o mesmo).
   * ===================================================================== */
  function fecharAdministracao(co, ins, cuAlvo, semDesconto) {
    if (!co || co.formato !== "administracao" || !ins || !ins.length) return null;
    var prazo = nm(co.prazoMeses), fr = nm(co.fracaoPct) > 0 ? nm(co.fracaoPct) : 100;
    if (!(prazo > 0) || !(cuAlvo > 0)) return null;
    var lin = [], i;
    for (i = 0; i < ins.length; i++) {
      if (!(ins[i].coef > 0) || !(ins[i].cu > 0)) return null;
      var cm = ins[i].coef * 10000 / (prazo * fr), dado = co.coeficientesMensais ? co.coeficientesMensais[ins[i].codigo] : null;
      if (dado !== null && dado !== undefined && dado !== "" && Math.abs(nm(dado) - cm) <= 1e-6) cm = nm(dado);
      lin.push({ x: ins[i], cm: cm, pu: ins[i].cu });
    }
    var tot = function (l) { return arr(l.cm * l.pu, 2); };
    var soma = function () { var t = 0; lin.forEach(function (l) { t += tot(l); }); return arr(t, 2); };
    var fecha = function (ts) { return arr(ts * prazo * fr / 10000, 2) === arr(cuAlvo, 2); };
    var ts = soma(), ajustado = false;
    if (!fecha(ts)) {
      ajustado = true;
      var sc = 0; lin.forEach(function (l) { sc += l.x.coef * l.pu; });
      if (!(sc > 0)) return null;
      var k = cuAlvo / sc;
      lin.forEach(function (l) { l.pu = Math.round(l.pu * k * 1e4) / 1e4; });
      ts = soma();
      if (!fecha(ts)) {
        var maior = lin[0]; lin.forEach(function (l) { if (tot(l) > tot(maior)) maior = l; });
        var outros = arr(ts - tot(maior), 2), base = arr(cuAlvo * 10000 / (prazo * fr), 2), feito = false, d, sg, j;
        for (d = 0; d <= 12 && !feito; d++) {
          for (sg = 1; sg >= -1 && !feito; sg -= 2) {
            if (d === 0 && sg === -1) continue;
            var tsA = arr(base + sg * d * 0.01, 2);
            if (!fecha(tsA)) continue;
            var mA = arr(tsA - outros, 2);
            if (!(mA > 0)) continue;
            var p0 = Math.round(mA / maior.cm * 1e4) / 1e4;
            for (j = -3; j <= 3 && !feito; j++) {
              var p = Math.round((p0 + j * 1e-4) * 1e4) / 1e4;
              if (p > 0 && arr(maior.cm * p, 2) === mA) { maior.pu = p; feito = true; }
            }
          }
        }
        if (!feito) return null;
        ts = soma();
        if (!fecha(ts)) return null;
      }
      lin.forEach(function (l) { l.x.cu = l.pu; l.x.ct = l.x.coef * l.pu; });
    }
    /* SEM desconto o impresso TEM de ser o do órgão: coeficientes mensais, total simples e total do prazo que o pacote trouxe. Divergiu => formato comum + pendência. */
    if (semDesconto) {
      var tolM = 1e-6;
      for (i = 0; i < lin.length; i++) {
        var dm = co.coeficientesMensais ? co.coeficientesMensais[lin[i].x.codigo] : null;
        if (dm !== null && dm !== undefined && dm !== "" && Math.abs(nm(dm) - lin[i].cm) > tolM) return null;
      }
      if (co.totalSimples !== undefined && co.totalSimples !== null && co.totalSimples !== "" && Math.abs(nm(co.totalSimples) - ts) > 0.005) return null;
      if (co.totalPrazo !== undefined && co.totalPrazo !== null && co.totalPrazo !== "" && Math.abs(nm(co.totalPrazo) - arr(ts * prazo, 2)) > 0.005) return null;
    }
    return {
      prazo: prazo, fr: fr, ajustado: ajustado, totalSimples: ts, totalPrazo: arr(ts * prazo, 2), valor: arr(ts * prazo * fr / 10000, 2),
      linhas: lin.map(function (l) { return { codigo: l.x.codigo, descricao: l.x.descricao, unidade: l.x.unidade, pu: l.pu, cm: l.cm, total: tot(l) }; })
    };
  }

  /* =====================================================================
   * MONTAR — todos os dados do pacote (sem HTML)
   * `opcoes`: { base (baseDe), objeto, data, prazo, validade, prazoInicio, cidade }
   * ===================================================================== */
  function copiaOff(sec) {
    var o = {};
    if (sec && typeof sec === "object") Object.keys(sec).forEach(function (k) { if (sec[k] === false) o[k] = false; });
    return o;
  }
  function empresaResolvida(emp) {
    emp = emp || {};
    var faltando = [];
    function pega(chave, rotulo, alt) {
      var v = s(emp[chave]) || s(alt);
      if (!v) faltando.push(rotulo);
      return v;
    }
    var r = {
      nome: pega("nome", "razão social"),
      cnpj: pega("cnpj", "CNPJ"),
      inscricaoMunicipal: pega("inscricaoMunicipal", "inscrição municipal"),
      endereco: pega("endereco", "endereço"),
      telefone: pega("telefone", "telefone", emp.contato),
      email: pega("email", "e-mail"),
      banco: pega("banco", "banco"),
      agencia: pega("agencia", "agência"),
      conta: pega("conta", "conta corrente"),
      socioNome: pega("socioNome", "nome do sócio administrador"),
      socioCargo: pega("socioCargo", "cargo do sócio", ""),
      /* modelo da Arcturo: "Cidade-UF, data." no alto da carta e o representante legal (identidade e CPF) na cláusula da assinatura do contrato */
      cidade: pega("cidade", "cidade da empresa (local da carta)"),
      socioRg: pega("socioRg", "identidade e órgão expedidor do sócio administrador"),
      socioCpf: pega("socioCpf", "CPF do sócio administrador"),
      rtNome: pega("rtNome", "nome do responsável técnico", emp.responsavel),
      rtCrea: pega("rtCrea", "CREA do responsável técnico", emp.crea),
      timbradoTopo: s(emp.timbradoTopo) || s(emp.logo),
      timbradoFundo: s(emp.timbradoFundo),
      timbradoPagina: s(emp.timbradoPagina),
      timbradoMargens: emp.timbradoMargens || null,
      certame: emp._certame === true,
      semIdentificacao: emp._semIdentificacao === true,
      faltando: faltando
    };
    /* 23/11/2026 (Rogério): "sem identificação é sem identificação mesmo". Nenhum dado da empresa no documento nem cobrado como pendência. */
    if (r.semIdentificacao) {
      CAMPOS_EMP.forEach(function (k) { r[k] = ""; });
      r.timbradoTopo = ""; r.timbradoFundo = ""; r.timbradoPagina = ""; r.timbradoMargens = null; r.faltando = [];
    }
    return r;
  }

  /* EMPRESA DO CERTAME. Com `lic.licitante` (pacote do CertamePRO), os documentos usam SÓ ele: campo vazio
     fica vazio (vira [PREENCHER: ...]) e NUNCA é completado com a empresa da conta. O timbrado vem do
     guardado por CNPJ (Licitacao.guardarTimbrado), não de config.licitacao. Sem licitante, devolve
     `empConta` como veio. */
  var CAMPOS_EMP = ["nome", "cnpj", "inscricaoMunicipal", "endereco", "telefone", "email", "banco", "agencia", "conta",
    "socioNome", "socioCargo", "rtNome", "rtCrea", "cidade", "socioRg", "socioCpf"];
  function temLicitante(lic) { var Lc = L(); return !!(Lc && Lc.temLicitante && Lc.temLicitante(lic)); }
  function empresaDoCertame(lic, empConta) {
    if (!temLicitante(lic)) return empConta || {};
    var l = lic.licitante, o = { _certame: true }, Lc = L();
    CAMPOS_EMP.forEach(function (k) { o[k] = s(l[k]); });
    var tb = Lc.timbradoDe ? Lc.timbradoDe(l.cnpj) : { topo: "", fundo: "" };
    o.timbradoTopo = tb.topo; o.timbradoFundo = tb.fundo;
    /* papel timbrado de página inteira (A4 com logo e rodapé): fundo de cada folha, com as margens que ele deixa livres */
    o.timbradoPagina = s(tb.pagina); o.timbradoMargens = tb.pagina ? (tb.margens || null) : null;
    if (l.semIdentificacao === true) {
      /* 02/12/2026 (Rogério): a proposta sai SEMPRE nas duas versões. Guarda a identificada (o CertamePRO 0.21.2 manda os dados com a marca)
         para o botão "Ver identificada"; o documento padrão deste certame continua SEM nenhum dado. */
      var ident = {}; Object.keys(o).forEach(function (k) { ident[k] = o[k]; });
      if (CAMPOS_EMP.some(function (k) { return s(ident[k]); })) o._identificada = ident;
      /* o timbrado guardado por CNPJ NÃO entra: a chave do certame manda */
      o._semIdentificacao = true;
      CAMPOS_EMP.forEach(function (k) { o[k] = ""; });
      o.timbradoTopo = ""; o.timbradoFundo = ""; o.timbradoPagina = ""; o.timbradoMargens = null;
    }
    return o;
  }

  /* Cópia da empresa SEM nenhum dado que identifique a licitante (proposta "sem identificação"): mesmos campos que a chave do certame apaga. */
  function anonimizar(emp) {
    /* montada do ZERO (revisão 02/12): nada da empresa de origem passa, nem campo que esta lista não conhece (nome fantasia, site...) */
    var o = { _certame: true, _semIdentificacao: true };
    /* só para achar a tabela de encargos da empresa: nunca é impresso (revisão 02/12: sem isto a versão anônima saía com outro encargo) */
    o._chaveEncargos = s(emp && (emp.cnpj || emp._chaveEncargos)).replace(/\D+/g, "");
    CAMPOS_EMP.forEach(function (k) { o[k] = ""; });
    o.timbradoTopo = ""; o.timbradoFundo = ""; o.timbradoPagina = ""; o.timbradoMargens = null; o.logo = "";
    return o;
  }

  function cidadeDe(orc, lic, opcoes) {
    var c = s(opcoes && opcoes.cidade) || s(orc && orc.obra && orc.obra.local) || "";
    return c.replace(/\s*\/\s*/g, "-").toUpperCase();
  }

  /* =====================================================================
   * CRONOGRAMA ELABORADO (quando o pacote não traz o do órgão)
   * Devolve o MESMO formato da leitura ({meses, etapas:[{etapa, descricao, meses:{"1":{pct}}}]}), para
   * reaproveitar a conta de valores ao centavo. Critério pelo NOME da etapa (sem acento):
   *   fim (testado primeiro): desmobilização, limpeza final/geral, recebimento -> 100% no último mês
   *   contínua: administração local, manutenção do canteiro -> igual em todos os meses
   *   início: mobilização, serviços preliminares, canteiro, instalações provisórias -> 100% no mês 1
   *   demais: em sequência, na ordem da planilha; o custo acumulado mapeia uma janela [a,b] em [0,nMeses]
   *           e o % de cada mês é a sobreposição da janela com o mês.
   * Etapa de valor zero: 100% no mês 1. nMeses = 1: tudo no mês 1. % com 2 casas; o último mês com
   * valor absorve o resto (soma exatamente 100,00).
   * ===================================================================== */
  var CRONO_CRITERIO = "Critério: mobilização e serviços preliminares no 1º mês; administração local distribuída por igual em todos os meses; demais serviços em sequência, na ordem da planilha e proporcionais ao custo; desmobilização e limpeza final no último mês.";
  function semAcento(t) {
    var x = String(t == null ? "" : t).toLowerCase();
    try { x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {}
    return x;
  }
  function classeEtapa(nome) {
    var n = semAcento(nome);
    /* Ancorado de propósito: "LIMPEZA GERAL DO TERRENO", "RECEBIMENTO E ESTOCAGEM" e "CANTEIROS AJARDINADOS" são
       serviços do meio da obra, não o fim nem o começo. */
    if (/desmobiliza|limpeza final|limpeza geral da obra|recebimento (provis|definit)/.test(n)) return "fim";
    if (/administracao|adm\.? local|manutencao do canteiro/.test(n)) return "cont";
    if (/mobiliza|servicos? preliminar|(instala|implanta)cao do canteiro|canteiro de obras?|instalacoes? provis/.test(n)) return "ini";
    return "seq";
  }
  function elaborarCronograma(porEtapa, nMeses) {
    nMeses = Math.max(1, parseInt(nMeses, 10) || 1);
    var lista = (porEtapa || []).map(function (E) {
      return { E: E, valor: Number(E.comBdi) || 0, cls: classeEtapa(E.nome), p: [] };
    }), m, i;
    function zera(o) { o.p = []; for (m = 0; m < nMeses; m++) o.p.push(0); }
    var seq = lista.filter(function (o) { return o.cls === "seq" && o.valor > 0; });
    var totSeq = 0; seq.forEach(function (o) { totSeq += o.valor; });
    var cum = 0;
    lista.forEach(function (o) {
      zera(o);
      if (nMeses === 1 || !(o.valor > 0)) { o.p[0] = 100; return; }
      if (o.cls === "fim") { o.p[nMeses - 1] = 100; return; }
      if (o.cls === "cont") { for (m = 0; m < nMeses; m++) o.p[m] = 100 / nMeses; return; }
      if (o.cls === "ini") { o.p[0] = 100; return; }
      var a = cum / totSeq * nMeses, b = (cum + o.valor) / totSeq * nMeses;
      cum += o.valor;
      for (m = 0; m < nMeses; m++) {
        var ov = Math.min(b, m + 1) - Math.max(a, m);
        o.p[m] = ov > 1e-9 ? ov / (b - a) * 100 : 0;
      }
    });
    var etapas = lista.map(function (o) {
      var r = o.p.map(function (x) { return arr(x, 2); }), soma = 0, ult = -1, maior = 0;
      for (i = 0; i < r.length; i++) { soma += r[i]; if (o.p[i] > 1e-9) ult = i; if (o.p[i] > o.p[maior]) maior = i; }
      if (ult < 0) ult = 0;
      /* O resto (centavo do arredondamento) vai para o último mês com valor. Se isso o deixasse NEGATIVO (muitos meses
         arredondados para cima), vai para o mês de maior valor: o mês que ficasse negativo era descartado e a soma passava de 100,00. */
      var resto = arr(100 - arr(soma, 2), 2);
      if (r[ult] + resto < -1e-9) ult = maior;
      r[ult] = arr(r[ult] + resto, 2);
      var ms = {};
      r.forEach(function (x, k) { if (x > 0) ms[String(k + 1)] = { pct: x }; });
      return { etapa: s(o.E.codigo) || String((o.E.idx || 0) + 1), descricao: s(o.E.nome), meses: ms };
    });
    return { meses: nMeses, etapas: etapas, elaborado: true };
  }

  function montar(orc, empresa, opcoes) {
    opcoes = opcoes || {};
    var Orc = O(), Lic = L(), Ut = U();
    if (!orc || !Orc || !Lic) return { ok: false, erro: "Orçamento ou módulo de licitação indisponível." };
    var lic = Lic.cfg(orc);
    if (!lic || !lic.ativo) return { ok: false, erro: "O orçamento não está em modo licitação." };
    /* Em "BDI sobre o preço final" a planilha não tem preço unitário com BDI: a proposta no modelo do órgão não fecha. */
    if (Orc.garantirConfig(orc).bdiIncidencia === "final") return { ok: false, erro: "O pacote da proposta usa o BDI no preço unitário. Em Parâmetros do orçamento, troque a incidência do BDI para \"preço unitário\" e gere de novo." };
    var leitura = (lic.leitura && typeof lic.leitura === "object") ? lic.leitura : null;
    var pend = { preencher: [], conferencia: [], dados: [], licitante: [] };
    /* orcamento importado ANTES do preparo automatico (27/11/2026): o que o edital diz entra agora nos campos vazios, e fica dito */
    if (lic.certamepro && typeof Lic.prepararPeloEdital === "function") {
      try { (Lic.prepararPeloEdital(orc, lic) || []).forEach(function (f) { pend.dados.push("Preenchido pelo edital: " + f.campo + " = " + f.valor + " (" + f.de + ")."); }); } catch (ePrep) {}
    }
    /* seção exigida pelo edital que a escolha desligou: fica registrada nas pendências (também no modo automático); nunca bloqueia */
    avisosDeSecoes(opcoes.secoes, secoesExigidas(lic)).forEach(function (a) { pend.dados.push(a); });

    var valor = arr(Lic.totalProposta(orc), 2);
    var calc = Orc.calcular(orc);
    var linhas = (calc.linhas || []).filter(function (x) { return !x.opcional; });
    if (!linhas.length) return { ok: false, erro: "O orçamento não tem itens." };
    var bdiPct = orc.bdi ? nm(orc.bdi.percentual) : 0;
    /* prazo de execução lido do edital (dias): manda na carta e no cronograma */
    var prazoDias = (lic.prazoExecucaoDias > 0) ? Math.floor(lic.prazoExecucaoDias) : 0;
    /* número do documento = o do órgão. Item acrescentado pela pessoa nunca pode sair com número que o órgão já usa. */
    var numOrg = {}, dupOrg = {}, colidiu = [];
    linhas.forEach(function (Ln) {
      var k = s(Ln.item && Ln.item.numeroOrigem);
      if (!k) return;
      if (numOrg[k]) dupOrg[k] = true;
      numOrg[k] = true;
    });
    Object.keys(dupOrg).forEach(function (k) { pend.dados.push("Número " + k + " repetido na planilha do órgão (mais de um item). Conferir a numeração."); });
    /* VAGAS do CertamePRO ainda sem código e quantidade: a proposta sairia com linha em branco */
    try { var _vgD = Lic.vagas ? Lic.vagas(orc) : []; if (_vgD.length) pend.dados.push(Lic.textoVagas(_vgD) + ". Abra a vaga na planilha e preencha antes de entregar."); } catch (eVg) {}

    /* ---- base de referência: só vale se for a MESMA tabela do projeto ---- */
    var base = opcoes.base || null;
    var tab = leitura && leitura.tabelas ? leitura.tabelas : {};
    var tabelaRef = s(tab.seinfra) ? ("SEINFRA " + s(tab.seinfra)) : (s(tab.sinapi) ? ("SINAPI " + s(tab.sinapi)) : "");
    var baseOk = null;
    /* O edital CE 012 (p. 13) exige "inclusive as composições de preços unitários auxiliares": a exigência vem das bases exigidas que citam a
       SEINFRA OU da tabela SEINFRA que o projeto usa (`tabelas.seinfra`). Sem nenhuma das duas (Sangão, 7.20), as auxiliares não são exigidas. */
    var baseExigida = !!s(tab.seinfra) || (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).some(function (b) { return /SEINFRA/i.test(s(b && b.fonte)); });
    if (base) {
      if (s(tab.seinfra) && norm(base.mes) !== norm(tab.seinfra)) {
        pend.dados.push("A base de referência carregada é a tabela " + base.mes + ", e o projeto usa a SEINFRA " + s(tab.seinfra) + ": descrições e composições auxiliares da base NÃO foram usadas.");
      } else if ((base.desonerado === false && regimeProjeto(leitura, orc) === true) || (base.desonerado === true && regimeProjeto(leitura, orc) === false && !s(tab.seinfra))) {
        /* a 028.1 declarada e igual à base vale mesmo com o regime lido "não desonerado": ele pode ser o da SINAPI do mesmo edital */
        /* revisão 03/12/2026: auxiliar da 028 (onerada) num projeto desonerado sairia com o preço de outro regime */
        pend.dados.push("A base de referência carregada (" + base.mes + ") é " + (base.desonerado ? "desonerada" : "onerada") + " e o projeto é " + (base.desonerado ? "não desonerado" : "desonerado") + ": descrições e composições auxiliares da base NÃO foram usadas.");
      } else baseOk = base;
    } else if (baseExigida) {
      /* O item 7.20 do edital NÃO pede a abertura das auxiliares: este aviso só existe quando o edital/licitação EXIGE a base de
         referência (SEINFRA) para abri-las. Sem exigência, ficar sem ela não é pendência. */
      pend.dados.push("Base de referência (composições auxiliares) não carregada: as composições auxiliares saem sem detalhamento e as descrições ficam como lidas.");
    }

    /* Item sem composição e sem parcelas próprias: a base do MESMO tipo (SINAPI) só empresta a PROPORÇÃO
       material/mão de obra/equipamento do mesmo código. O custo, o preço e a composição do item não mudam. */
    var porProporcao = 0, fonteProporcao = "", porModoMO = 0, semUfBase = [], fontesProp = {}, auxProp = 0, auxPropDif = 0;
    /* UF do projeto: a do orçamento; vazia, a da obra ("Morada Nova/CE", a mesma do cabeçalho CIDADE). 27/11/2026: o orçamento de
       Morada Nova sem o campo UF deixava as 666 CPUs "Sem detalhamento" embora a base SEINFRA/CE abrisse todas. */
    var ufDoOrc = ufDoOrcamento(orc), ufOrcamento = ufDoOrc.uf, ufOrigem = ufDoOrc.origem;
    /* competência (AAAA-MM) que o órgão usa: a SINAPI exigida no edital; sem ela, a do orçamento */
    function compAAAAMM(v) {
      var t = s(v), m = /(\d{4})\D+(\d{1,2})/.exec(t);
      if (m) return m[1] + "-" + ("0" + m[2]).slice(-2);
      m = /(\d{1,2})\D+(\d{4})/.exec(t); if (m) return m[2] + "-" + ("0" + m[1]).slice(-2);
      m = /^(\d{4})(\d{2})$/.exec(t); return m ? m[1] + "-" + m[2] : "";
    }
    var compOrgao = "";
    (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).forEach(function (b) { if (!compOrgao && /SINAPI/i.test(s(b && b.fonte))) compOrgao = compAAAAMM(b.competencia); });
    if (!compOrgao) compOrgao = compAAAAMM(orc.competenciaSinapi);
    var compDif = { n: 0, base: "", orgao: compOrgao };
    function proporcaoDaBase(it, fonteRaw) {
      /* 20/11/2026 (Rogério, Morada Nova: 21% do custo direto em "outros"): auxiliar SEINFRA dentro da composição do órgão
         ficava sem repartição porque só a SINAPI era consultada. A base SEINFRA carregada traz custoMO/custoMAT/custoEQ de cada
         composição: a PROPORÇÃO vem dela (o custo e o preço do item não mudam). Base de outra competência que a do projeto
         ainda serve para a proporção, marcada para conferir (compDif). UF da base tem de ser a do orçamento. */
      if (/SEINFRA/i.test(s(fonteRaw)) || /SEINFRA/i.test(s(it.baseFonte)) || /SEINFRA/i.test(s(it.origem))) {
        var Bs = base;
        if (!Bs || typeof Bs.obter !== "function" || !s(it.codigo)) return null;
        var rs = Bs.obter(s(it.codigo));
        if (!rs) return null;
        var ufS = s(Bs.uf || (Bs.pacote && Bs.pacote.uf)).toUpperCase();
        if (ufS && ufOrcamento && ufS !== ufOrcamento) { semUfBase.push(s(it.codigo)); return null; }
        var Ut3 = U(), uk3 = function (u) { return (Ut3 && Ut3.unidadeChave) ? Ut3.unidadeChave(u) : s(u).toLowerCase(); };
        if (s(it.unidade) && s(rs.unidade) && uk3(rs.unidade) !== uk3(it.unidade)) return null;
        var mo3 = nm(rs.custoMO), mat3 = nm(rs.custoMAT), eq3 = nm(rs.custoEQ), so3 = mo3 + mat3 + eq3;
        if (!(mo3 >= 0 && mat3 >= 0 && eq3 >= 0 && so3 > 0)) return null;
        fontesProp["SEINFRA" + (s(Bs.mes) ? " " + s(Bs.mes) : "") + (ufS ? ", UF " + ufS : "")] = true;
        fonteProporcao = Object.keys(fontesProp).join(" e ");
        var difS = !!(s(tab.seinfra) && s(Bs.mes) && norm(Bs.mes) !== norm(tab.seinfra));
        if (difS) { compDif.base = "SEINFRA " + s(Bs.mes); compDif.orgao = "SEINFRA " + s(tab.seinfra); }
        return { mo: mo3 / so3, mat: mat3 / so3, eq: eq3 / so3, compDif: difS };
      }
      var Orc2 = O(), Ut2 = U();
      if (!Orc2 || !(Orc2.ehSinapi(it.origem) || Orc2.ehSinapi(it.baseFonte) || /^SINAPI/i.test(fonteRaw))) return null;
      var cod = s(it.codigo);
      if (!cod) return null;
      var uk = function (u) { return (Ut2 && Ut2.unidadeChave) ? Ut2.unidadeChave(u) : s(u).toLowerCase(); };
      /* Duas leituras da MESMA SINAPI, como o resto do app: a base de preços (Sinapi) e o analítico (Analitico, onde a
         composição traz custoMO/custoMAT/custoEQ; o pacote de preços da CAIXA em data/ não traz as parcelas). Vale a
         primeira que tenha o código, a mesma unidade e MO+MAT+EQ maior que zero. */
      var fontes = [_dep("Sinapi"), _dep("Analitico")], recusou = false;
      for (var k = 0; k < fontes.length; k++) {
        var B = fontes[k];
        if (!B || !B.carregado || typeof B.obter !== "function") continue;
        var reg = B.obter(cod);
        if (!reg || uk(reg.unidade) !== uk(it.unidade)) continue;
        var mo = nm(reg.custoMO), mat = nm(reg.custoMAT), eq = nm(reg.custoEQ), soma2 = mo + mat + eq;
        if (!(mo >= 0 && mat >= 0 && eq >= 0 && soma2 > 0)) continue;
        /* A proporção só vale se a base é a DA UF do orçamento: o mesmo código tem outra composição em outro estado. */
        var ufB = s(B.uf).toUpperCase();
        if (!ufOrcamento || !ufB || ufB !== ufOrcamento) { recusou = true; continue; }
        /* modo de custo do item: só as parcelas ativas dividem o custo */
        if (it.modoCusto === "matEq") { var s2 = mat + eq; if (!(s2 > 0)) continue; mo = 0; soma2 = s2; }
        fontesProp["SINAPI" + (s(B.competencia) ? " " + s(B.competencia) : "") + ", UF " + ufB] = true;
        fonteProporcao = Object.keys(fontesProp).join(" e ");
        var cB = compAAAAMM(B.competencia), difC = !!(cB && compOrgao && cB !== compOrgao);
        if (difC) compDif.base = cB;
        return { mo: mo / soma2, mat: mat / soma2, eq: eq / soma2, compDif: difC };
      }
      if (recusou) semUfBase.push(cod);
      return null;
    }

    /* ===== COMPOSIÇÃO DA BASE PARA O ITEM QUE NÃO A TROUXE (27/11/2026, Morada Nova, SEINFRA 028.1) =====
       Item sem composição no pacote saía "Sem detalhamento na base de referência" nas CPUs, com o custo em "outros" no resumo,
       embora o botão "Analítico do item" abrisse a composição completa da MESMA base. Agora o item abre pela base, com as travas
       da revisão de 27/11/2026 (cada uma é um jeito de imprimir outra composição com cara de certa):
       - SEINFRA: só pela base do documento (baseOk) e só com a tabela do projeto declarada (tab.seinfra, competência conferida);
         sem tab.seinfra (27/11/2026), vale a base carregada se a SEINFRA exigida no edital (quando informada) for a mesma; a soma ao centavo segue obrigatoria.
         As outras bases: pelo resolvedor do app (opcoes.composicaoDe), que tem de dizer UF, competência e regime.
       - UF da base = UF do orçamento, e regime da base = regime do projeto (tab.desonerado; sem ele, orc.desonerado; sem ele, o regime da tabela de encargos do orgao). UF: orc.uf; vazia, a do fim de orc.obra.local. Algum
         lado desconhecido: não abre.
       - Item "só mão de obra"/"material e equipamento" e administração local: não abre (fica a repartição de sempre).
       - A CPU IMPRESSA FECHA COM O CUSTO DO ITEM. Com desconto (custo do item ≠ o do órgão e a base explica o do órgão), os
         insumos recebem o mesmo fator de Licitacao._escalarInsumos (custo unitário x k, 4 casas). Se ainda assim a soma difere
         do custo do item em mais de R$ 0,01 (outra competência, preço à mão), NÃO imprime: "Sem detalhamento" + pendência.
       - Unidade diferente da do item ou soma zero: não abre. */
    /* regime: o das tabelas do edital; sem ele, o do orçamento; sem ele, o da tabela de encargos do órgão (que diz o próprio regime) */
    var regimeProj = regimeProjeto(leitura, orc);
    var daBaseN = 0, daBaseNao = [], daBaseRegime = 0, daBaseUn = [], daBaseEsc = 0, daBaseMoCoef = 0, daBasePorIgual = 0, daBaseMotivo = {};
    /* 27/11/2026: o motivo de cada item que NÃO abriu pela base vai escrito na pendência (antes: só "UF, competência ou regime") */
    function naoAbriu(m) { daBaseRegime++; daBaseMotivo[m] = (daBaseMotivo[m] || 0) + 1; return null; }
    function txtReg(r) { return r === true ? "desonerado" : (r === false ? "não desonerado" : "não informado"); }
    function regimeOk(r) { return regimeProj !== null && (r === true || r === false) && r === regimeProj; }
    function ufOk(u) { var x = s(u).toUpperCase(); return !!(x && ufOrcamento && x === ufOrcamento); }
    /* 26/12/2026: "Fechar em um valor" só no material. O item guarda as parcelas de depois do fechamento; a CPU aberta pela base levava o fator
       ÚNICO e a hora do servente saía de 25,80 para 22,54 num desconto que foi só em material (100 de 111 CPUs da CAERN), com o resumo MO/MAT/EQ
       diferente do da planilha. Aqui são dois passos: (1) o que mexeu em TUDO (desconto linear, fechar em todos os itens) é um fator só, em
       todos os insumos; (2) o que sobra é da parcela escolhida, e só os insumos dela levam.
       ⚠ O fator do passo 1 não se tira da parcela pequena: num item de R$ 0,28, os 10% do linear na mão de obra são menos de um centavo, pareciam
       arredondamento, e a hora do servente VOLTAVA ao preço cheio (15,66 -> 18,46). Por isso ele vem do custo do item antes do fechamento.
       ⚠ A divisão de ANTES é a que o ÓRGÃO mandou (it.orgao, gravada na importação), e só sem ela a da base: medindo contra a base, a diferença
       de classificação entre os dois passaria por ajuste.
       Devolve "ok", "igual" (o item não foi mexido por parcela: o fator único é o certo) ou "" (não separa: fator único, com pendência). */
    var FxDoc = _dep("Fechamento"), mexidas = (FxDoc && FxDoc.parcelasMexidas) ? FxDoc.parcelasMexidas(orc) : [], custoAntesFx = (FxDoc && FxDoc.custosAntes) ? FxDoc.custosAntes(orc) : {};
    var fechouValor = !!(orc.fechamento || orc.fechamentoAnterior);
    var dscDoc = lic.descontoLinear || lic.descontoItens || lic.readequadaAoLance || null, regraMoCoef = !!dscDoc && !dscDoc.incidencia && dscDoc.moCoeficiente === true;
    /* o fator do desconto linear: com a regra da mão de obra pelo coeficiente, a hora fica a da tabela; sem ela (ou sem MO), vai no unitário */
    function escalarLinear(ins, k) {
      var r = (regraMoCoef && global.Licitacao && global.Licitacao.escalarInsumosMO) ? global.Licitacao.escalarInsumosMO({ insumos: ins }, k) : { mo: 0 };
      if (r.mo) daBaseMoCoef++; else escalarTodos(ins, k);
    }
    function escalarPelaParcela(it, c, ins, sm, cu, orgCusto) {
      var P = ["custoMO", "custoMAT", "custoEQ"], tb = 0, ti = 0, p0 = {}, difs = {}, maior = "", fora0 = 0, fora1 = 0, k = 1;
      var cuFx = nm(custoAntesFx[it.id]), org = it.orgao || {}, antes = { custoMO: nm(org.mo), custoMAT: nm(org.mat), custoEQ: nm(org.eq) };
      P.forEach(function (p) { ti += nm(it[p]); });
      if (!(ti > 0)) return "igual";
      if (!(antes.custoMO + antes.custoMAT + antes.custoEQ > 0)) antes = c;
      P.forEach(function (p) { tb += nm(antes[p]); });
      if (!(tb > 0) || Math.abs(ti - cu) > 0.02) return "";
      P.forEach(function (p) {
        p0[p] = nm(antes[p]) / tb * sm;
        if (mexidas.indexOf(p) < 0) { fora0 += p0[p]; fora1 += nm(it[p]); }
      });
      /* 2 centavos: o que a repartição das parcelas pode deixar de sobra. O k0 é o MESMO fator que o documento dava antes do fechamento
         (kf, abaixo): assim o que o fechamento não mexeu sai igual ao documento de antes dele */
      var folga = 0.021 + Math.abs(sm - orgCusto), k0 = Math.abs(cuFx - orgCusto) <= 0.005 ? 1 : cuFx / (Math.abs(sm - orgCusto) <= 0.01 ? orgCusto : sm);
      if (fora0 > 0) k = Math.abs(k0 * fora0 - fora1) <= folga ? k0 : fora1 / fora0;
      if (Math.abs(k - 1) < 1e-9) k = 1;
      var resto = cu - k * sm;
      mexidas.forEach(function (p) {
        if (!(p0[p] > 0)) return;
        difs[p] = nm(it[p]) - k * p0[p]; resto -= difs[p]; p0[p] *= k;
        if (!maior || Math.abs(difs[p]) > Math.abs(difs[maior])) maior = p;
      });
      if (!maior) return "igual";
      difs[maior] += resto;
      var guarda = ins.map(function (x) { return [x.custoUnitario, x.custoTotal, x.coeficiente]; }), nMo = daBaseMoCoef;
      if (k0 !== 1) escalarLinear(ins, k0);
      if (Math.abs(k / k0 - 1) > 1e-9) escalarTodos(ins, k / k0);   // fechamento em todos os itens: no unitário, como na composição gravada
      if (FxDoc.moverComposicao(ins, difs, p0)) return "ok";
      ins.forEach(function (x, n) { x.custoUnitario = guarda[n][0]; x.coeficiente = guarda[n][2]; if (x.custoTotal != null) x.custoTotal = guarda[n][1]; });
      daBaseMoCoef = nMo;
      return "";
    }
    function escalarTodos(ins, k) {
      ins.forEach(function (x) { x.custoUnitario = Math.round(nm(x.custoUnitario) * k * 1e4) / 1e4; if (x.custoTotal != null) x.custoTotal = Math.round(nm(x.coeficiente) * nm(x.custoUnitario) * 1e4) / 1e4; });
    }
    function composicaoDaBase(it, Ln, fonteRaw, ehSeinfra, orgCusto) {
      var cod = s(Ln.codigo || it.codigo);
      if (!cod || cod === "—") return null;
      if (it.modoCusto === "mo" || it.modoCusto === "matEq") return null;
      if (/ADMINISTRA[ÇC][ÃA]O\s+(LOCAL|DA\s+OBRA|DE\s+OBRA)/i.test(s(Ln.descricao))) return null;
      var c = null, rot = "", mes = "", motivoMeta = "", compProvada = false;
      if (ehSeinfra) {
        /* sem a competencia SEINFRA declarada no projeto, a prova e a soma: a CPU da base tem de fechar ao centavo com o custo do item (ou o do orgao) */
        if (!baseOk) return naoAbriu("a base SEINFRA não foi carregada no programa ao gerar a proposta");
        if (!s(tab.seinfra)) {   /* sem a competencia do projeto: a da SEINFRA exigida no edital, se vier, tem de ser a da base */
          var exS = (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).filter(function (b) { return /SEINFRA/i.test(s(b && b.fonte)) && s(b && (b.mes || b.competencia || b.versao)); })[0];
          if (exS && norm(s(exS.mes || exS.competencia || exS.versao)) !== norm(baseOk.mes)) return naoAbriu("a SEINFRA exigida no edital (" + s(exS.mes || exS.competencia || exS.versao) + ") não é a da base carregada (" + s(baseOk.mes) + ")");
        }
        if (!regimeOk(baseOk.desonerado)) return naoAbriu("regime do projeto " + txtReg(regimeProj) + " e da base " + txtReg(baseOk.desonerado));
        if (!ufOk(baseOk.uf)) return naoAbriu("UF do orçamento " + (ufOrcamento || "não informada") + " e da base " + (s(baseOk.uf) || "não informada"));
        var rg = baseOk.obter(cod);
        if (rg && Array.isArray(rg.insumos) && rg.insumos.length) { c = rg; rot = s(baseOk.tabela) || "SEINFRA"; mes = s(baseOk.mes); compProvada = !!s(tab.seinfra) && norm(s(tab.seinfra)) === norm(s(baseOk.mes)); }
      } else if (typeof opcoes.composicaoDe === "function") {
        try {
          var r = opcoes.composicaoDe(it);
          /* a base não abriu e sabe dizer por quê (SETOP-MG: região em dúvida, arquivo do mês/regime que falta): o motivo vai na pendência */
          if (!r && typeof opcoes.motivoBase === "function") { var mBase = ""; try { mBase = s(opcoes.motivoBase(it)); } catch (eMb) { mBase = ""; } if (mBase) return naoAbriu(mBase); }
          if (r && Array.isArray(r.insumos) && r.insumos.length) {
            /* o resolvedor tem de dizer de onde veio: UF, competência e regime, os três conferidos.
               ⚠ 09/12/2026 (Paraipaba/CE, 6.4 105521 SINAPI): faltando um dos três (regime não lido, competência do orçamento em branco),
               a CPU saía "Sem detalhamento" embora o "Analítico do item" abrisse a composição. Agora o que não dá para conferir pelos
               dados da base passa a ser conferido pela CONTA: a CPU da base tem de fechar ao centavo com o custo do item, sem fator de
               desconto (soPelaSoma). Coeficientes e preços continuam os da base: nada é inventado. */
            if (!ufOk(r.uf) || !s(r.mes) || !regimeOk(r.desonerado) || r.competenciaConferida === false) motivoMeta = "UF, competência ou regime da base " + (s(r.fonte) || "do item") + " diferente do projeto (ou não informado)";
            else if (/SINAPI/i.test(s(r.fonte)) && compOrgao && compAAAAMM(r.mes) !== compOrgao) motivoMeta = "competência da SINAPI (" + s(r.mes) + ") diferente da do órgão";
            c = r; rot = s(r.fonte) || fonteRaw.toUpperCase(); mes = s(r.mes); compProvada = !motivoMeta && r.competenciaConferida === true;
          }
        } catch (eCd) { c = null; }
      }
      if (!c) return null;
      var Ut4 = U(), unI = s(Ln.unidade || it.unidade), unB = s(c.unidade);
      if (unI && unB && Ut4 && Ut4.unidadeChave && Ut4.unidadeChave(unI) !== Ut4.unidadeChave(unB)) { daBaseUn.push(cod + " (" + unI + " x " + unB + ")"); return null; }
      var ins = c.insumos.map(function (x) {
        var o = {}, k; for (k in x) if (Object.prototype.hasOwnProperty.call(x, k)) o[k] = x[k];
        if (!s(o.fonte)) o.fonte = rot;
        delete o.custoTotalOrgao;   // total impresso pelo órgão não existe aqui: a linha é coeficiente x unitário da base
        return o;
      });
      function soma() { var t = 0; ins.forEach(function (x) { t += nm(x.coeficiente) * nm(x.custoUnitario); }); return t; }
      /* 28/11/2026 (Morada Nova 8.1 e 10.1, SINAPI): o órgão TRUNCA cada linha nos centavos (0,058 x 24,19 = 1,403 -> 1,40;
         0,0205 x 31,54 = 0,6466 -> 0,64; soma 2,04, e a soma cheia dá 2,05). Fecha também pela soma das linhas truncadas, com a mesma
         CPU da base (nada é inventado: coeficientes e preços são os da base). */
      function somaTrunc() { var t = 0; ins.forEach(function (x) { t += Math.floor(nm(x.coeficiente) * nm(x.custoUnitario) * 100 + 1e-6) / 100; }); return Math.round(t * 100) / 100; }
      function fecha(alvo) { return Math.abs(soma() - alvo) <= 0.01 || Math.abs(somaTrunc() - alvo) <= 0.005; }
      /* 10/12/2026 (Forquilha/CE, SINAPI-CE 10/2026 desonerada): o órgão trunca o centavo também DENTRO das auxiliares (truncamento em
         cascata). A base fica sempre ACIMA do custo dele, de 2 a 4 centavos (105024: base 53,79 x órgão 53,76; 89866: 8,02 x 8,00), e 47
         de 71 CPUs saíam "Sem detalhamento". Cada linha impressa perde menos de 1 centavo no truncamento, então a base explica o custo do
         órgão quando 0 <= base - órgão < 1 centavo x linhas da composição (nunca o órgão acima da base). Só vale para levar a CPU ao custo
         do item pelo mesmo fator do desconto: coeficientes e insumos continuam os da base.
         Revisão 10/12: só com a competência PROVADA (SINAPI com competenciaConferida; SEINFRA com a tabela do projeto = a da base). Sem
         ela, outra versão da tabela até R$ 0,29 acima (30 linhas) sairia impressa como a do órgão. */
      function fechaCascata(alvo) { if (!compProvada) return false; var d = Math.round((soma() - alvo) * 100) / 100; return d >= 0 && d < 0.01 * ins.length; }
      var cu = nm(Ln.custoUnitario), sm = soma(), escalou = false;
      if (!(sm > 0)) return null;
      /* ⚠ base sem UF/competência/regime conferidos: só vale se fechar SOZINHA com o custo do item (nem fator de desconto, nem acerto de centavo) */
      /* 10/12/2026 (Forquilha/CE, 13 itens ORSE): base ESTADUAL de outra UF (ORSE é sempre SE) ou sem a base instalada para conferir o
         mês caía aqui e, com desconto, nunca fechava com o custo do item. A prova que vale mais que UF/mês/regime declarados: a soma
         CHEIA da composição da base é o custo do ÓRGÃO ao centavo (05067: 20,37 = 20,37) — é a composição que ele usou. Só para base
         estadual (SINAPI continua com a trava de competência) e só com a soma exata (nunca a cascata, que tolera centavos). */
      /* O site do ORSE arredonda cada linha e a soma delas pode passar 1 a 3 centavos do Valor Total oficial (05067: linhas 20,39;
         coeficiente x preço 20,3825; oficial 20,37). A prova é dupla: o preço OFICIAL do código na base (custoUnitario) é o custo do
         órgão ao centavo, e a soma das linhas fica dentro da tolerância do contrato da base (max(R$ 0,02; 0,5%)). */
      var ofB = nm(c.custoUnitario);
      var provadaPeloOrgao = !/SINAPI/i.test(rot) && orgCusto !== null && orgCusto > 0 && (Math.abs(sm - orgCusto) <= 0.01 ||
        (ofB > 0 && Math.abs(ofB - orgCusto) <= 0.005 && Math.abs(sm - orgCusto) <= Math.min(Math.max(0.02, 0.005 * orgCusto), 0.50)));
      /* revisão 10/12: teto de R$ 0,50 (sem ele, 0,5% de um item de R$ 8.000 = R$ 40 cobriria uma linha faltando, que o fator do
         desconto espalharia nos insumos, e a CPU fecharia disfarçando o buraco). Meio centavo por linha não basta: o ORSE põe a
         subcomposição pelo preço oficial arredondado (10549: 3,97; por dentro 3,9735), e 11092 fica 0,047 acima em 7 linhas. */
      var acertoSoCentavo = false;
      if (motivoMeta && !fecha(cu) && !provadaPeloOrgao) return naoAbriu(motivoMeta + ", e a composição da base não fecha com o custo do item");
      if (!fecha(cu)) {
        /* desconto: a base explica o custo do ÓRGÃO e o item tem outro custo → o fator de _escalarInsumos */
        /* revisão 10/12: SEM desconto (custo do item = custo do órgão) a CPU provada pelo órgão não leva fator nenhum: os preços dos
           insumos ficam os da tabela e só o centavo de cada linha é acertado (abaixo); não fechando assim, não abre. */
        if (provadaPeloOrgao && orgCusto !== null && Math.abs(cu - orgCusto) <= 0.011) acertoSoCentavo = true;
        else if (orgCusto !== null && orgCusto > 0 && (fecha(orgCusto) || fechaCascata(orgCusto) || provadaPeloOrgao) && Math.abs(cu - orgCusto) > (fechouValor || dscDoc ? 0.005 : 0.011)) {   // item que o fechamento ou o desconto (Jaguaré, 1% em R$ 0,81) baixou em 1 centavo saía "Sem detalhamento"
          /* 02/12/2026 (CAERN, revisão): o órgão TRUNCA cada linha, e a soma cheia da CPU passa alguns centavos do custo dele. O fator sobre
             o custo truncado levava essa sobra junto e ~300 de 697 saíam "Sem detalhamento" com 10% de desconto. A base já provou que é a
             do órgão (fecha(orgCusto)); o fator que leva a CPU ao custo do ITEM é sobre a soma dela mesma. */
          var kf = cu / (Math.abs(sm - orgCusto) <= 0.01 ? orgCusto : sm);   // soma cheia = custo do órgão: o mesmo fator dos itens com composição no pacote
          /* 01/12/2026 (Venâncio/Arcturo, Morada Nova 4.3 C0843): com o desconto linear ou por item feito com "mão de obra pelo
             coeficiente" (o padrão), a CPU montada pela base também segue a regra: o custo/hora do servente fica o da tabela
             (R$ 18,46) e o coeficiente cai (6,0 → 6,0 × k). Antes, aqui, TODO custo unitário levava o k e a MO saía a R$ 15,84,
             abaixo da tabela, enquanto o item com a composição no pacote (C1043) já saía certo. Sem MO na composição, ou sem
             essa escolha, o k vai no custo unitário como antes. */
          /* revisão 01/12: vale também a READEQUADA ao lance (a próxima peça que a licitante entrega); desconto concentrado
             (só material/MO/equipamento) não liga a regra; desconto gravado antes da escolha existir (sem o campo) = sem a regra,
             como os itens dele foram feitos.
             26/12/2026: "Fechar em um valor" por cima só tira a regra do item cujo CUSTO ele mexeu por igual (o fator dele vai no unitário).
             Fechamento no BDI não mexe em custo, e o de uma parcela só separa (escalarPelaParcela): nos dois a hora continua a da tabela. */
          var cuFx0 = nm(custoAntesFx[it.id]);
          if (!(cuFx0 > 0) || Math.abs(cuFx0 - cu) <= 0.005) escalarLinear(ins, kf);
          else {
            var porParc = mexidas.length ? escalarPelaParcela(it, c, ins, sm, cu, orgCusto) : "igual";
            if (porParc !== "ok") escalarTodos(ins, kf);
            if (!porParc) daBasePorIgual++;
          }
          sm = soma(); daBaseEsc++; escalou = true;
        }
        /* sobra de centavo da conta em 4 casas (coeficiente grande x unitário): cada linha imprime o valor ao centavo, para baixo ou para
           cima, até somar o custo do item (método do maior resto, o mesmo das etapas). Nenhuma linha sai mais de um centavo do coeficiente x unitário. */
        if ((escalou || acertoSoCentavo) && !fecha(cu)) {
          var brutos = ins.map(function (x) { return nm(x.coeficiente) * nm(x.custoUnitario); });
          /* revisão 02/12 (SICRO 3806396): só linha de um centavo para cima entra no acerto. Insumo de preço zero (ou de fração de centavo)
             nunca ganha valor nem fica negativo; sem linha que absorva, o item segue "Sem detalhamento". */
          var pos = []; brutos.forEach(function (v, n) { if (v >= 0.01) pos.push(n); });
          var fixo = 0, cents = brutos.map(function (v) { var c = v >= 0.01 ? 0 : Math.round(v * 100) / 100; fixo += c; return c; });
          alocarCentavos(pos.map(function (n) { return brutos[n]; }), Math.round((cu - fixo) * 100) / 100).forEach(function (v, k) { cents[pos[k]] = v; });
          var somaC = cents.reduce(function (a, b) { return a + b; }, 0);
          if (Math.abs(somaC - cu) <= 0.005 && cents.every(function (v, n) { return v >= 0 && Math.abs(v - brutos[n]) <= 0.0101; })) {
            ins.forEach(function (x, n) { x.custoTotalOrgao = Math.round(cents[n] * 100) / 100; });
            return { rotulo: rot, mes: mes, insumos: ins, porTrunc: true };
          }
        }
        if (!fecha(cu)) { daBaseNao.push(s(Ln.numero) + " (" + cod + ": base " + R(sm) + " x item " + R(cu) + ")"); return null; }
      }
      /* fechou SÓ pela soma truncada: cada linha leva o próprio total truncado (como o órgão imprime), para a CPU impressa somar o
         valor do item ao centavo e a conferência final aceitar (revisão 28/11: sem isto o pacote inteiro era recusado) */
      var porTruncB = Math.abs(soma() - cu) > 0.005 && Math.abs(somaTrunc() - cu) <= 0.005;
      if (porTruncB) ins.forEach(function (x) { x.custoTotalOrgao = Math.floor(nm(x.coeficiente) * nm(x.custoUnitario) * 100 + 1e-6) / 100; });
      return { rotulo: rot, mes: mes, insumos: ins, porTrunc: porTruncB };
    }

    /* 03/12/2026 (Pereiro/CE, 11.3 39521 TELHA, 17.3 I0915 CUBA): o órgão orça o INSUMO da tabela como item da planilha (só o fornecimento). Não
       existe composição para abrir e a CPU saía "Sem detalhamento", com o edital pedindo todos os insumos e coeficientes. A CPU é o próprio insumo:
       coeficiente 1 x o custo do item. Só com o código provado como insumo: na SEINFRA, I0000; na SINAPI, a base diz que é insumo, com a mesma
       unidade e a mesma descrição. */
    function insumoDireto(it, Ln, fonteRaw, ehSeinfra, orgCusto) {
      var comDesconto = orgCusto !== null && Math.abs(nm(Ln.custoUnitario) - orgCusto) > 0.011;
      var cod = s(Ln.codigo || it.codigo), un = s(Ln.unidade || it.unidade), cu = nm(Ln.custoUnitario), cat = "MAT", fonte = "";
      if (!cod || !(cu > 0) || it.modoCusto === "mo" || it.modoCusto === "matEq") return null;
      if (ehSeinfra) {
        if (!/^I\d{4}$/i.test(cod)) return null;
        fonte = "SEINFRA";
        /* sem a base confirmar o código, a descrição e a categoria, fica "Sem detalhamento" (revisão 03/12/2026: I9999 virava material) */
        var rI = baseOk ? baseOk.insumo(cod) : null, cI = String((rI && rI.categoria) || "").toUpperCase();
        if (!rI || !/^(MO|MAT|EQ)$/.test(cI) || parecido(Ln.descricao, rI.descricao) < LIM_PARECIDO) return null;
        var UtI = U(), ukI = function (u) { return (UtI && UtI.unidadeChave) ? UtI.unidadeChave(u) : s(u).toLowerCase(); };
        if (ukI(rI.unidade) !== ukI(un) || Math.abs(nm(rI.custoUnitario) - (orgCusto !== null ? orgCusto : cu)) > 0.0201 || cu > nm(rI.custoUnitario) + 0.0201) return null;   /* a unidade e o preço da tabela são a prova */
        cat = cI;
      } else if (/^SINAPI/i.test(fonteRaw)) {
        var Si = _dep("Sinapi"), Ut6 = U(), r = (Si && Si.carregado && typeof Si.obter === "function") ? Si.obter(cod) : null;
        var uk6 = function (u) { return (Ut6 && Ut6.unidadeChave) ? Ut6.unidadeChave(u) : s(u).toLowerCase(); };
        if (!r || !/insumo/i.test(String(r.tipo || r.tipoItem || "")) || uk6(r.unidade) !== uk6(un) || parecido(Ln.descricao, r.descricao) < LIM_PARECIDO) return null;
        fonte = "SINAPI";
        var cS = semAcento(s(r.categoria)).toUpperCase();
        if (/MAO DE OBRA/.test(cS)) cat = "MO"; else if (/EQUIP/.test(cS)) cat = "EQ"; else if (!/MATERIA/.test(cS)) return null;
      } else return null;
      if (cat === "MO" && (comDesconto || orgCusto === null)) return null;   /* mão de obra não baixa no preço da hora (piso da categoria) */
      return [{ codigo: cod, descricao: s(Ln.descricao), unidade: un, fonte: fonte, coeficiente: 1, custoUnitario: cu, categoria: cat, tipo: "INSUMO" }];
    }

    var descTrocadas = 0, descSemBase = [], descInsOficial = [];
    /* insumo marcado como composição pela leitura: a base diz que é insumo (não composição) e qual a categoria; sem base,
       o prefixo da SEINFRA decide (I = insumo, C = composição) e a categoria fica como lida */
    var insReclass = {}, codConsertado = [];
    function codigoPelaBase(cod, desc) {
      if (!baseOk || !cod || !s(desc) || typeof baseOk.codigosInsumo !== "function") return null;
      if (baseOk.obter(cod) || baseOk.insumo(cod)) return null;
      var dig = String(cod).replace(/\D/g, "");
      if (dig.length < 3 || dig !== String(cod).replace(/\s/g, "")) return null;   /* só código numérico truncado ("691") */
      var achados = baseOk.codigosInsumo().filter(function (k) {
        if (!/^[IC]\d{4}$/i.test(k) || k.slice(-dig.length) !== dig) return false;
        var r = baseOk.insumo(k);
        return !!(r && parecido(desc, r.descricao) >= LIM_PARECIDO);
      });
      return achados.length === 1 ? achados[0] : null;
    }
    function insumoReal(cod) {
      if (!cod) return null;
      if (baseOk) {
        if (baseOk.obter(cod)) return null;
        var r = baseOk.insumo(cod);
        if (r && String(r.tipo || "").toUpperCase() !== "COMPOSICAO") {
          var c = String(r.categoria || "").toUpperCase();
          return { cat: (c === "MO" || c === "MAT" || c === "EQ") ? c : null };
        }
      }
      return /^I\d{4}$/i.test(cod) ? { cat: null } : null;
    }
    function soLetras(x) { return semAcento(s(x)).toUpperCase().replace(/[^A-Z0-9]/g, ""); }
    function lidaEstragada(t, oficial) {
      if (/R\$\s*\d/.test(t)) return true;                                   /* preço grudado na descrição */
      if (/[A-Za-zÀ-ÿ]{16,}/.test(t)) return true;                             /* palavras coladas pela leitura */
      var a = soLetras(t), b = soLetras(oficial);
      if (a.length >= 10 && b.indexOf(a) === 0) return true;                    /* cortado no fim, com espaços trocados */
      if (b.length >= 10 && a.indexOf(b) === 0) return true;                    /* oficial + lixo no fim */
      return false;
    }
    function descPelaBase(cod, lida, ehInsumo, unLida) {
      var t = s(lida);
      if (!baseOk || !cod) return t;
      var reg = ehInsumo ? baseOk.insumo(cod) : (baseOk.obter(cod) || baseOk.insumo(cod));
      if (!reg || !s(reg.descricao)) return t;
      var p = parecido(t, reg.descricao);
      if (p >= LIM_PARECIDO) { if (s(reg.descricao) !== t) descTrocadas++; return s(reg.descricao); }
      /* 23/11/2026 (Morada Nova): leitura estragada da planilha do órgão vira o nome OFICIAL da tabela pelo código.
         "SERVENTE R$54,D9" (valor grudado), "CAMINHAOTANOUEBOCOICHP" (palavras coladas), "LONA C APLICAÇÃO DE ILHOS ESE ... IMPRESSA C" (cortado). */
      if (t && lidaEstragada(t, reg.descricao)) { descTrocadas++; return s(reg.descricao); }
      if (p < LIM_PARECIDO && !t) return s(reg.descricao);
      /* 27/11/2026: INSUMO da composição com o código na base é o insumo da base — o nome lido pelo OCR ("CARPINTEIRO RS1932860",
         "PEDREIRO ?") dá lugar ao oficial; o preço e o coeficiente continuam os do órgão. A troca fica nas pendências internas.
         Só com a UNIDADE lida igual à da base (revisão de 27/11/2026): unidade diferente pode ser outro insumo com o código trocado. */
      var Ut5 = U(), ukL = Ut5 && Ut5.unidadeChave ? Ut5.unidadeChave(s(unLida)) : s(unLida).toLowerCase(), ukB = Ut5 && Ut5.unidadeChave ? Ut5.unidadeChave(s(reg.unidade)) : s(reg.unidade).toLowerCase();
      if (ehInsumo && s(unLida) && ukL === ukB) { descTrocadas++; descInsOficial.push(cod + " (\"" + t + "\" → \"" + s(reg.descricao) + "\")"); return s(reg.descricao); }
      descSemBase.push(cod + " (\"" + t + "\" x \"" + s(reg.descricao) + "\")");
      return t;
    }

    /* ---- itens ---- */
    var itens = [], porEtapa = [], eIdx = {};
    var tot = { semBdi: 0, comBdi: 0, cat: { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 } };
    linhas.forEach(function (Ln) {
      var it = Ln.item || {};
      /* o documento vai ao órgão, que confere pela numeração DELE; a sequência interna fica em `seq` */
      var numeroDoc = s(it.numeroOrigem);
      if (!numeroDoc) {
        numeroDoc = s(Ln.numero);
        if (numOrg[numeroDoc]) { colidiu.push(numeroDoc); numeroDoc = "A." + numeroDoc; }
      }
      var fonteRaw = s(it.baseFonte || it.origem || "");
      var ehSeinfra = /SEINFRA/i.test(fonteRaw);
      /* custo editado à mão (ou por Fechar valor / orçar sozinho) deixa de ser o do órgão: nem o total impresso por ele nem a nota "já na planilha do
         órgão" valem mais (revisão de 09/11/2026, M5). O custo do órgão: it.orgao.custo ou o preço de referência sem BDI do pacote. */
      var orgCusto = (it.orgao && typeof it.orgao === "object" && it.orgao.custo != null) ? nm(it.orgao.custo) : (nm(it.precoReferenciaSemBdi) > 0 ? nm(it.precoReferenciaSemBdi) : null);
      var custoIgualOrgao = orgCusto === null || Math.abs(nm(Ln.custoUnitario) - orgCusto) <= 0.011;
      /* 05/12/2026 (Japoatã/SE, certame 46): o pacote manda baseFonte "Próprio" (como a planilha do órgão escreve) e /PROPRI/ não casava por
         causa do "Ó": as 7 CPUs próprias saíam com "Nenhuma composição própria". A origem "PROPRIA" NÃO serve de prova: o CertamePRO também a usa
         para base que o pacote não conhece (baseFonte "SBC"). A baseFonte vem da planilha do ÓRGÃO: "Próprio" ali é composição DO ÓRGÃO, mesmo
         quando a analítica dele não foi lida (não é "elaborada pela proponente"). Acento composto ou decomposto (NFD), os dois casam. */
      var propriaOrgao = !!(it.composicaoOrgao && it.composicaoOrgao.propria) || /^PROPRI/i.test(semAcento(it.baseFonte));
      var propria = propriaOrgao || /PROPRI/i.test(semAcento(fonteRaw));
      var insRaw = Array.isArray(it.insumos) ? it.insumos : [], daBase = null, insDireto = null;
      if (!insRaw.length && !(it.composicaoOrgao && it.composicaoOrgao.formato === "administracao")) {
        insDireto = insumoDireto(it, Ln, fonteRaw, ehSeinfra, orgCusto);
        if (insDireto) insRaw = insDireto;
        else {
          daBase = composicaoDaBase(it, Ln, fonteRaw, ehSeinfra, orgCusto);
          if (daBase) { insRaw = daBase.insumos; daBaseN++; }
        }
      }
      var ins = insRaw.map(function (x) {
        var cod = s(x.codigo), cat = catDe(x), eh = String(x.tipo || "").toUpperCase() !== "COMPOSICAO";
        /* 01/12/2026 (Venâncio/Arcturo, Morada Nova 2.6 C1630): a leitura do PDF escaneado perdeu o começo do código — "I1691
           PONTALETE / BARROTE DE 3x3" chegou "691" — e o insumo saiu no grupo "Serviços" (composição sem detalhamento), enquanto
           na 4.4 o mesmo barrote estava em Material. Código que a base não conhece: vale o código da base que TERMINA com os
           mesmos dígitos E tem a mesma descrição (≥ 0,8); mais de um candidato, nada muda. */
        var codCerto = codigoPelaBase(cod, x.descricao);
        if (codCerto) {
          codConsertado.push(cod + " → " + codCerto);
          cod = codCerto;
          var rgC = baseOk.insumo(codCerto);
          if (rgC && String(rgC.tipo || "").toUpperCase() !== "COMPOSICAO") {
            eh = true;
            var cC = String(rgC.categoria || "").toUpperCase();
            if (cC === "MO" || cC === "MAT" || cC === "EQ") cat = cC;
          }
        }
        /* 28/11/2026 (Morada Nova 2.6, 8.7, 10.14): linha no grupo "Serviços" do órgão vinha marcada como composição, mas I0101, I1263,
           I0796, I1180... são INSUMOS da SEINFRA (material). Saíam como "composição auxiliar sem detalhamento" e o custo ia para "outros". */
        if (!eh) {
          var ir = insumoReal(cod);
          if (ir) {
            eh = true;
            var catLida = String(x.categoria || "").toUpperCase();
            if (ir.cat) cat = ir.cat; else if (catLida === "MO" || catLida === "MAT" || catLida === "EQ") cat = catLida;
            insReclass[cod] = ir.cat ? "base" : "prefixo";
          }
        }
        /* insumo sem fonte com código no formato SEINFRA (I0498, C0171) também é conferido na base SEINFRA do projeto */
        var pelaBase = /SEINFRA/i.test(s(x.fonte)) || ehSeinfra || (!s(x.fonte) && /^[IC]\d{4}$/i.test(cod) && !!baseOk && !!(baseOk.insumo(cod) || baseOk.obter(cod)));
        /* composição PRÓPRIA do órgão: o insumo é o que ele descreveu, mesmo com o código da tabela (Pereiro/CE CP-002: "LAJE DE FUNDO P/ FOSSA, E=0,10M"
           saía "DE D=1,20M", da tabela, num conjunto de D=2 m). Só o texto estragado pela leitura é trocado. */
        var d = pelaBase ? descPelaBase(cod, x.descricao, eh, x.unidade) : s(x.descricao);
        if (propriaOrgao && s(x.descricao) && !lidaEstragada(s(x.descricao), d)) d = s(x.descricao);
        var un = s(x.unidade);
        if (!un && baseOk) { var rg = eh ? baseOk.insumo(cod) : (baseOk.obter(cod) || baseOk.insumo(cod)); if (rg && parecido(d, rg.descricao) >= LIM_PARECIDO) un = s(rg.unidade); }
        var co = nm(x.coeficiente), cu = nm(x.custoUnitario);
        /* total impresso pelo órgão nesta linha (ele trunca cada linha): só vale se veio no pacote como número */
        var cto = (x.custoTotalOrgao !== undefined && x.custoTotalOrgao !== null && x.custoTotalOrgao !== "" && isFinite(Number(x.custoTotalOrgao))) ? Number(x.custoTotalOrgao) : null;
        return { codigo: cod, descricao: d, unidade: un, fonte: s(x.fonte), coef: co, cu: cu, ct: co * cu, ctOrg: cto, cat: cat, composicao: !eh, razoes: (x.razoes && isFinite(x.razoes.mo)) ? x.razoes : null };
      });
      /* administração no formato do edital: fecha o centavo ANTES de repartir as categorias (usa os mesmos insumos) */
      var adm = null;
      if (it.composicaoOrgao && it.composicaoOrgao.formato === "administracao") {
        adm = fecharAdministracao(it.composicaoOrgao, ins, nm(Ln.custoUnitario), !(lic.descontoLinear || lic.descontoItens || fechouValor));
        if (!adm) pend.dados.push("Item " + numeroDoc + " (" + s(Ln.codigo) + "): a composição da administração (formato do edital) não fecha com o custo da planilha, diverge dos totais impressos pelo órgão (sem desconto) ou veio incompleta (" + R(nm(Ln.custoUnitario)) + ") ou veio incompleta; saiu no formato comum. Conferir.");
        else {
          adm.pu = Ln.precoUnit; adm.pt = Ln.precoTotal; adm.qtd = Ln.quantidade; adm.unidade = s(Ln.unidade);
          adm.perc = (it.composicaoOrgao.percentualAdministracao !== undefined && it.composicaoOrgao.percentualAdministracao !== null && it.composicaoOrgao.percentualAdministracao !== "") ? nm(it.composicaoOrgao.percentualAdministracao) : null;
          adm.formula = s(it.composicaoOrgao.formulaPercentual);
        }
      }
      var cats = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 }, auxRaw = 0;
      if (ins.length) {
        ins.forEach(function (x) {
          var val = Ln.quantidade * x.ct;
          if (x.composicao && x.cat === "OUTROS") {
            /* composição AUXILIAR (SINAPI) dentro da composição do órgão: se o analítico carregado é o da mesma UF, competência e
               regime, reparte MO/MAT/EQ pela proporção da própria auxiliar (mesma regra dos itens sem composição); senão fica em
               "outros", identificada (o detalhe da conferência diz quanto). */
            /* a própria base já reparte esta auxiliar (js/analiticobases.js: sub da base ou % de mão de obra publicado na linha) */
            if (x.razoes) { cats.MO += val * x.razoes.mo; cats.MAT += val * x.razoes.mat; cats.EQ += val * x.razoes.eq; auxProp++; return; }
            var pa = proporcaoDaBase({ origem: x.fonte || "SINAPI", baseFonte: x.fonte, codigo: x.codigo, unidade: x.unidade }, x.fonte);
            if (pa) { cats.MO += val * pa.mo; cats.MAT += val * pa.mat; cats.EQ += val * pa.eq; auxProp++; if (pa.compDif) auxPropDif++; return; }
            auxRaw += val;
          }
          cats[x.cat] += val;
        });
        /* O custo unitário do item vem arredondado (1,38) e a composição soma 1,3845: em 25 mil m² isso é dinheiro.
           As categorias repartem o custo da PLANILHA, na proporção da composição, para o resumo fechar com ela. */
        var somaI = cats.MO + cats.MAT + cats.EQ + cats.OUTROS;
        if (somaI > 0) { CATS.forEach(function (c) { cats[c] = cats[c] * Ln.custoTotal / somaI; }); auxRaw = auxRaw * Ln.custoTotal / somaI; }
      } else {
        /* sem composição: a parcela do próprio item (MO/MAT/EQ), se ele tiver; senão tudo em OUTROS, marcado */
        var rep = Orc.repartirCusto ? Orc.repartirCusto(it, Ln.custoTotal) : null;
        if (rep && (nm(rep.mo) + nm(rep.mat) + nm(rep.eq)) > 0) { cats.MO += nm(rep.mo); cats.MAT += nm(rep.mat); cats.EQ += nm(rep.eq); }
        else if (it.modoCusto === "mo") { cats.MO += Ln.custoTotal; porModoMO++; }   // item só mão de obra: tudo MO
        else if (/ADMINISTRA[ÇC][ÃA]O\s+(LOCAL|DA\s+OBRA|DE\s+OBRA)/i.test(s(Ln.descricao)) && (propria || /^C?X+$/i.test(s(Ln.codigo)) || !s(Ln.codigo)) && !proporcaoDaBase(it, fonteRaw)) {
          /* 20/11/2026: administração local sem composição publicada pelo órgão (Morada Nova 1.1, CXXXX) é a equipe da obra
             (engenheiro, encarregado, apontador): vai para MÃO DE OBRA, avisado para conferir — antes ia inteira para "outros". */
          cats.MO += Ln.custoTotal;
          pend.dados.push("Item " + numeroDoc + " (" + (Ln.codigo || "sem código") + ", administração local) sem composição do órgão: custo contado como mão de obra (equipe da obra). Conferir.");
        }
        else {
          var prop = proporcaoDaBase(it, fonteRaw);
          if (prop) { cats.MO += Ln.custoTotal * prop.mo; cats.MAT += Ln.custoTotal * prop.mat; cats.EQ += Ln.custoTotal * prop.eq; porProporcao++; if (prop.compDif) compDif.n++; }
          else { cats.OUTROS += Ln.custoTotal; pend.dados.push("Item " + numeroDoc + " (" + Ln.codigo + ") sem composição no pacote: custo no resumo foi para OUTROS."); }
        }
      }
      var linhaI = {
        numero: numeroDoc, seq: s(Ln.numero), etapaIdx: Ln.etapaIdx, codigo: s(Ln.codigo),
        descricao: ehSeinfra ? descPelaBase(Ln.codigo, Ln.descricao, false) : s(Ln.descricao),
        descricaoLida: s(Ln.descricao),
        unidade: s(Ln.unidade), fonte: propriaOrgao ? "PRÓPRIO" : (propria ? "PRÓPRIA" : fonteRaw.toUpperCase()),
        quantidade: Ln.quantidade, cu: Ln.custoUnitario, pu: Ln.precoUnit, ct: Ln.custoTotal, pt: Ln.precoTotal,
        bdiPct: (Ln.bdiPct != null) ? Ln.bdiPct : null, dif: !!Ln.bdiDiferenciado,   /* BDI efetivo da linha (geral ou diferenciado): o relatório analítico imprime o do item */
        insumos: ins, adm: adm, formatoAdm: !!(it.composicaoOrgao && it.composicaoOrgao.formato === "administracao"), cats: cats, propria: propria, propriaOrgao: propriaOrgao, doOrgao: !!it.composicaoOrgao, custoIgualOrgao: custoIgualOrgao, auxOutros: auxRaw, id: Ln.itemId, refMax: null,
        daBase: daBase ? (daBase.rotulo + (daBase.mes ? " " + daBase.mes : "")) : "", daBaseTrunc: !!(daBase && daBase.porTrunc), insumoDireto: !!insDireto
      };
      try { var rf = Lic.refDoItem ? Lic.refDoItem(orc, it) : null; if (rf && rf.comBdi > 0) linhaI.refMax = rf.comBdi; } catch (eRf) {}
      itens.push(linhaI);
      if (!eIdx[Ln.etapaIdx]) {
        eIdx[Ln.etapaIdx] = { idx: Ln.etapaIdx, codigo: s(Ln.etapaCodigo), nome: s(Ln.etapaNome).replace(/^[^A-Za-z0-9À-ÿ]+/, ""), itens: [], semBdi: 0, comBdi: 0, cat: { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 } };
        porEtapa.push(eIdx[Ln.etapaIdx]);
      }
      var E = eIdx[Ln.etapaIdx];
      E.itens.push(linhaI); E.semBdi += Ln.custoTotal; E.comBdi += Ln.precoTotal;
      CATS.forEach(function (c) { E.cat[c] += cats[c]; });
      tot.semBdi += Ln.custoTotal; tot.comBdi += Ln.precoTotal;
    });
    if (colidiu.length) pend.dados.push("Item(ns) acrescentado(s) por você com número igual ao do órgão (" + colidiu.slice(0, 8).join(", ") + (colidiu.length > 8 ? " e mais" : "") + "): saem com o número A.<nº> para não se confundir com a planilha do órgão.");
    if (daBaseN) pend.dados.push(daBaseN + " item(ns) sem composição no pacote saíram com a composição da base de referência pelo código (a mesma do \"Analítico do item\"); o preço é o da proposta.");
    if (daBaseEsc) pend.dados.push(daBaseEsc + " composição(ões) da base reescalada(s) pelo fator do desconto do item (o mesmo dos itens com composição do órgão).");
    if (daBaseMoCoef) pend.dados.push(daBaseMoCoef + " dessas com a mão de obra pelo coeficiente (custo/hora da tabela mantido), como os itens com composição do órgão.");
    if (codConsertado.length) pend.dados.push("Código de insumo lido pela metade no PDF do órgão e acertado pela base (mesmo final e mesma descrição): " + codConsertado.slice(0, 12).join("; ") + (codConsertado.length > 12 ? "…" : "") + ".");
    if (daBasePorIgual) pend.dados.push(daBasePorIgual + " composição(ões) da base em que não foi possível mexer só na parcela escolhida no \"Fechar em um valor\": nelas todos os insumos levaram o mesmo fator, inclusive a mão de obra. Conferir a hora de mão de obra antes de entregar.");
    if (daBaseNao.length) pend.dados.push(daBaseNao.length + " item(ns) com composição na base que NÃO fecha com o custo do item (diferença acima de R$ 0,01, mesmo com o fator do desconto): saem sem detalhamento. " + daBaseNao.slice(0, 8).join("; ") + (daBaseNao.length > 8 ? " e mais " + (daBaseNao.length - 8) : "") + ". Conferir.");
    if (daBaseRegime) pend.dados.push(daBaseRegime + " item(ns) sem composição no pacote NÃO foram abertos pela base e saem \"Sem detalhamento\". Motivo: " +
      Object.keys(daBaseMotivo).map(function (m) { return m + " (" + daBaseMotivo[m] + ")"; }).join("; ") + ". Corrija no orçamento (⚙ Parâmetros: UF e regime) ou envie o certame de novo ao OrçaPRO.");
    if (daBaseUn.length) pend.dados.push("Composição da base NÃO usada por unidade diferente da do item: " + daBaseUn.slice(0, 6).join("; ") + (daBaseUn.length > 6 ? " e mais " + (daBaseUn.length - 6) : "") + ".");
    if (porProporcao) pend.dados.push(porProporcao + " item(ns) com material, mão de obra e equipamento repartidos pela proporção da base " + fonteProporcao + " do mesmo código; o preço é o da proposta.");
    if (auxPropDif) pend.dados.push(auxPropDif + " composição(ões) auxiliar(es) repartida(s) em material, mão de obra e equipamento pela proporção da " + s(compDif.base) + "; o projeto usa a " + s(compDif.orgao) + ". A proporção pode diferir: conferir.");
    if (compDif.n) pend.dados.push(compDif.n + " item(ns) sem composição no pacote repartidos pela proporção da SINAPI " + compDif.base + "; o órgão usa " + compDif.orgao + ". A proporção pode diferir da do órgão: conferir.");
    if (porModoMO) pend.dados.push(porModoMO + " item(ns) \"só mão de obra\" sem parcelas: custo inteiro em mão de obra.");
    if (semUfBase.length) {
      var bAtual = _dep("Sinapi"), bAna = _dep("Analitico");
      pend.dados.push(semUfBase.length + " item(ns) NÃO repartidos pela proporção da base: a UF do orçamento (" + (ufOrcamento || "não informada") + ") não é a da base carregada (" +
        [bAna && bAna.carregado ? "analítico " + s(bAna.uf) + " " + s(bAna.competencia) : "", bAtual && bAtual.carregado ? "preços " + s(bAtual.uf) + " " + s(bAtual.competencia) : ""].filter(Boolean).join("; ") + "). O custo desses itens ficou em OUTROS.");
    }
    tot.semBdi = arr(tot.semBdi, 2); tot.comBdi = arr(tot.comBdi, 2);

    /* ---- CENTAVOS: uma regra só para todas as tabelas ----
       O total da proposta (Licitacao.totalProposta) soma os valores SEM arredondar e arredonda no fim; as linhas do
       documento são mostradas ao centavo. Em modo sem arredondamento por item ("nenhum") ou depois de um desconto, a soma
       das linhas arredondadas pode passar ou faltar um centavo. O centavo é absorvido pelas linhas de MAIOR resto (método
       do maior resto), primeiro entre as etapas e depois entre os itens de cada etapa, até a soma fechar com o total. Em
       modo que já arredonda por item o resto é zero e nada muda. Se a diferença for maior que o número de linhas, NÃO se
       mexe (é divergência de verdade, e conferirValores recusa o pacote). Não se alinha ao total da proposta de propósito:
       alinhar esconderia a divergência entre a planilha e o total. */
    function alocarCentavos(raws, alvo) {
      var n = raws.length, base = [], soma = 0, i;
      for (i = 0; i < n; i++) { base.push(Math.round(Math.abs(raws[i]) * 100 + 1e-9) * (raws[i] < 0 ? -1 : 1)); soma += base[i]; }
      var dif = Math.round(alvo * 100 + (alvo < 0 ? -1e-9 : 1e-9)) - soma;
      if (dif !== 0 && Math.abs(dif) <= n) {
        var ord = raws.map(function (x, k) { return { k: k, r: x * 100 - base[k] }; });
        ord.sort(function (a, b) { return dif > 0 ? (b.r - a.r) : (a.r - b.r); });
        for (i = 0; i < Math.abs(dif); i++) base[ord[i].k] += dif > 0 ? 1 : -1;
      }
      return base.map(function (c) { return c / 100; });
    }
    var ePt = alocarCentavos(porEtapa.map(function (E) { return E.comBdi; }), tot.comBdi);
    var eCt = alocarCentavos(porEtapa.map(function (E) { return E.semBdi; }), tot.semBdi);
    porEtapa.forEach(function (E, k) {
      var iPt = alocarCentavos(E.itens.map(function (I) { return I.pt; }), ePt[k]);
      var iCt = alocarCentavos(E.itens.map(function (I) { return I.ct; }), eCt[k]);
      E.itens.forEach(function (I, j) { I.pt = iPt[j]; I.ct = iCt[j]; });
      E.comBdi = ePt[k]; E.semBdi = eCt[k];
    });

    /* ---- CUSTOS POR ITEM: material, mão de obra e equipamento (item 7.20 do edital) ----
       Cada coluna é arredondada ao centavo; o centavo que sobrar para fechar com o custo direto do item
       fica na MAIOR categoria do item. O Resumo por etapa SOMA estas mesmas categorias (item a item), então as duas
       tabelas fecham por categoria, e as colunas somam o custo direto e o preço total da proposta — se não somarem,
       conferirValores recusa o pacote. */
    var custoItens = { linhas: [], semComposicao: 0, porProporcao: porProporcao, fonteProporcao: fonteProporcao, compDif: compDif, todosOutros: itens.length > 0, tot: { MAT: 0, MO: 0, EQ: 0, OUTROS: 0, ct: 0, bdi: 0, pt: 0 } };
    itens.forEach(function (I) {
      var ctI = arr(I.ct, 2), ptI = arr(I.pt, 2), cc = {}, maiorC = "MAT", somaC = 0;
      ["MAT", "MO", "EQ", "OUTROS"].forEach(function (c) { cc[c] = arr(I.cats[c], 2); somaC += cc[c]; if (cc[c] > cc[maiorC]) maiorC = c; });
      cc[maiorC] = arr(cc[maiorC] + (ctI - arr(somaC, 2)), 2);
      I.cc = cc;
      var semComp = !I.insumos.length && I.cats.OUTROS > 0;
      if (semComp) custoItens.semComposicao++;
      if (!(cc.OUTROS >= ctI - 0.005 && cc.MAT === 0 && cc.MO === 0 && cc.EQ === 0)) custoItens.todosOutros = false;
      var L = { numero: I.numero, fonte: I.fonte, etapaIdx: I.etapaIdx, codigo: I.codigo, descricao: I.descricao, MAT: cc.MAT, MO: cc.MO, EQ: cc.EQ, OUTROS: cc.OUTROS, ct: ctI, bdi: arr(ptI - ctI, 2), pt: ptI, semComposicao: semComp, doOrgao: !!I.doOrgao, auxOutros: arr(Math.min(Math.max(I.auxOutros || 0, 0), cc.OUTROS), 2) };
      custoItens.linhas.push(L);
      ["MAT", "MO", "EQ", "OUTROS", "ct", "bdi", "pt"].forEach(function (c) { custoItens.tot[c] = arr(custoItens.tot[c] + L[c], 2); });
    });

    /* Resumo por etapa: categoria da etapa = soma das categorias dos itens dela (as mesmas de "Custos por item") */
    tot.cat = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 };
    porEtapa.forEach(function (E) {
      E.cat = { MO: 0, MAT: 0, EQ: 0, OUTROS: 0 };
      E.itens.forEach(function (I) { CATS.forEach(function (c) { E.cat[c] = arr(E.cat[c] + I.cc[c], 2); }); });
      CATS.forEach(function (c) { tot.cat[c] = arr(tot.cat[c] + E.cat[c], 2); });
    });
    var somaCats = arr(tot.cat.MO + tot.cat.MAT + tot.cat.EQ + tot.cat.OUTROS, 2);
    var difCats = arr(tot.semBdi - somaCats, 2);

    var nRecl = Object.keys(insReclass);
    if (nRecl.length) {
      var porBase = nRecl.filter(function (k) { return insReclass[k] === "base"; }), porPref = nRecl.filter(function (k) { return insReclass[k] !== "base"; });
      var lst = function (a) { return a.slice(0, 8).join(", ") + (a.length > 8 ? " e mais " + (a.length - 8) : ""); };
      if (porBase.length) pend.dados.push(porBase.length + " insumo(s) que o órgão listou no grupo \"Serviços\" das composições são insumos da base (não composições) e entram pela categoria da base: " + lst(porBase) + ".");
      if (porPref.length) pend.dados.push(porPref.length + " linha(s) do grupo \"Serviços\" com código de insumo da SEINFRA (prefixo I) entram como insumo, não como composição; sem a base carregada, a categoria é a lida. Conferir: " + lst(porPref) + ".");
    }
    if (descInsOficial.length) pend.dados.push(descInsOficial.length + " insumo(s) com o nome lido do órgão trocado pelo nome oficial da base pelo código (preço e coeficiente do órgão mantidos): " + descInsOficial.slice(0, 6).join("; ") + (descInsOficial.length > 6 ? " e mais " + (descInsOficial.length - 6) : "") + ".");
    if (descSemBase.length) pend.dados.push("Descrição lida difere da base e foi mantida como lida: " + descSemBase.slice(0, 6).join("; ") + (descSemBase.length > 6 ? " e mais " + (descSemBase.length - 6) : "") + ".");

    /* ---- cabeçalho ---- */
    var emp = empresaResolvida(empresa);
    var tipoLic = s(lic.tipo), proc = s(lic.processo) || s(lic.certame);
    /* Contrato CertamePRO 0.18.6: `processo` = só o processo; `numero_edital` = número do edital (o "Nº" da modalidade).
       Pacote antigo (sem numero_edital) traz em `processo` o processo OU o edital: segue o comportamento de antes. */
    var nEdital = s(lic.numero_edital), modTxt = tipoLic ? tipoLic.toUpperCase() : "LICITAÇÃO";
    var edital;
    if (opcoes.edital) edital = s(opcoes.edital);
    else if (nEdital) {
      /* `processo_adm` = só o processo; sem ele, `processo` só conta se não for o próprio número do edital */
      var procAdm = lic.processo_adm !== undefined ? s(lic.processo_adm) : (s(lic.processo) !== nEdital ? s(lic.processo) : "");
      edital = modTxt + " Nº " + nEdital + (procAdm ? " · Processo nº " + procAdm : "");
    }
    else edital = modTxt + (proc ? " Nº " + proc : "");
    var objInfo = objetoDaCarta(orc, lic, opcoes);
    /* VALIDADE: a do edital (lic.validadeDiasEdital) manda na carta; sem ela, opcoes.validade ou a do comercial do orçamento.
       validadeDias nulo não é dado da empresa; 15 digitado é 15. (O 15 que versões antigas gravavam sozinho é desfeito pela migração.) */
    try { if (Orc.migrarValidadeCertame) Orc.migrarValidadeCertame(orc); } catch (eMig) {}
    var vEd = (lic.validadeDiasEdital > 0) ? Math.floor(lic.validadeDiasEdital) : 0;
    var vCom = parseInt(orc.comercial && orc.comercial.validadeDias, 10);
    if (!(vCom > 0)) vCom = 0;
    var vTxt = s(opcoes.validade);
    /* Cabeçalho de TODA página no modelo da Arcturo: REF. (número do edital), CIDADE, Data de Abertura, OBJETO. A data vem do certame
       (lic.abertura, ISO ou dd/mm/aaaa); sem ela o cabeçalho sai com aviso [PREENCHER], nunca com data inventada. */
    var abertura = "", mAb = /^(\d{4})-(\d{2})-(\d{2})/.exec(s(lic.abertura));
    if (mAb) abertura = mAb[3] + "/" + mAb[2] + "/" + mAb[1];
    else { mAb = /^(\d{2}\/\d{2}\/\d{4})/.exec(s(lic.abertura)); if (mAb) abertura = mAb[1]; }
    var cab = {
      refCab: nEdital || edital, abertura: abertura,
      edital: edital, objeto: objInfo.texto, cidade: cidadeDe(orc, lic, opcoes), orgao: s(lic.orgao && lic.orgao.nome),
      data: dataExtensoUpper(opcoes.data), dataCurta: dataCurta(opcoes.data), prazo: "",
      validade: vEd ? validadeExt(vEd) : (vTxt || validadeExt(vCom)),
      validadeInicio: contagemValidade(lic.validadeInicio),
      prazoInicio: s(opcoes.prazoInicio) || s(lic.prazoInicio)   // sem valor padrão escondido: sem opcoes.prazoInicio a frase de início não existe
    };
    /* CARTA DO EDITAL: o pacote pode trazer `carta_do_edital` ({nome, pagina}) quando o edital tem modelo próprio de carta (o CertamePRO
       preenche esse modelo à parte). ⚠ DECISÃO DO ROGÉRIO (10/12/2026, Pacajus 026/2026CP): a PROPOSTA COMPLETA sai SEMPRE no modelo
       completo (Pacoti 2611.01): "Proposta de Preços" (carta com declarações, dados bancários e assinatura) + 1 Planilha ... 7 Encargos.
       Antes, com carta_do_edital a proposta começava direto na planilha e saiu para o cliente "faltando as informações do início".
       Por isso `cartaEd` fica null (a carta do OrçaPRO e as pendências dela valem sempre); o modelo do edital só vira um aviso. */
    var cartaEdModelo = (lic.cartaDoEdital && typeof lic.cartaDoEdital === "object" && s(lic.cartaDoEdital.nome)) ? { nome: s(lic.cartaDoEdital.nome), pagina: lic.cartaDoEdital.pagina || null } : null;
    var cartaEd = null;
    if (cartaEdModelo) pend.dados.push("O edital tem modelo próprio de carta (" + cartaEdModelo.nome + "), preenchido no CertamePRO à parte. A proposta completa leva a carta \"Proposta de Preços\" do OrçaPRO.");
    var rotCarta = cartaEd ? "o orçamento" : "a carta";
    /* PRAZO DA CARTA. Com o prazo em dias lido do edital, a carta usa ELE ("120 (cento e vinte) dias"); o texto do comercial do
       orçamento não manda sobre ele. Se o texto existir e divergir (ou não der para converter em dias), avisa com os dois e a
       conferência do prazo reprova. Sem prazo em dias: o texto, como sempre, e a conferência fica "não conferido". */
    var txtPrazo = s(opcoes.prazo) || s(orc.comercial && orc.comercial.prazoExecucao), prazoDiverge = false, diasTxt = diasDoTexto(txtPrazo);
    if (prazoDias) {
      cab.prazo = prazoExt(prazoDias + " dias");
      if (txtPrazo && diasTxt !== prazoDias) {
        prazoDiverge = true;
        pend.dados.push("Prazo de execução: " + rotCarta + " usa " + cab.prazo + " (lido do edital), e o prazo do orçamento diz \"" + txtPrazo + "\"" + (diasTxt != null ? " (" + diasTxt + " dias)" : " (não consegui converter em dias)") + ". Conferir qual vale.");
      }
    } else cab.prazo = prazoExt(txtPrazo);
    if (!abertura) pend.preencher.push("data de abertura da sessão (cabeçalho de toda página; o pacote do certame não trouxe)");
    if (!cab.prazo && !cartaEd) pend.preencher.push("prazo de execução (comercial do orçamento)");
    if (!cab.validade && !cartaEd) pend.preencher.push("validade da proposta (o pacote não trouxe a validade do edital e o orçamento não tem validade em dias)");
    if (vEd) {
      var outrosV = [];
      if (vCom && vCom !== vEd) outrosV.push("o orçamento diz " + vCom + " dias");
      if (vTxt && diasDoTexto(vTxt) !== vEd) outrosV.push("o texto informado diz \"" + vTxt + "\"");
      if (outrosV.length) pend.dados.push("Validade da proposta: " + rotCarta + " usa " + cab.validade + " (lido do edital), e " + outrosV.join("; ") + ". " + (cartaEd ? "Vale o edital" : "A carta segue o edital") + "; conferir.");
    }
    if (objInfo.invalido) pend.preencher.push("objeto da licitação (" + objInfo.motivo + "; o pacote não trouxe o objeto do edital)");
    emp.faltando.forEach(function (f) { if (cartaEd && /^(inscrição municipal|banco|agência|conta corrente)$/i.test(f)) return; pend.preencher.push(f); });
    /* o que o CertamePRO avisou sobre o cadastro da empresa do certame (campo, texto, link) */
    (Array.isArray(lic.licitantePendencias) ? lic.licitantePendencias : []).forEach(function (p) {
      if (!p || typeof p !== "object") return;
      var t = (s(p.campo) ? s(p.campo) + ": " : "") + s(p.texto);
      if (s(p.link) && /^https?:\/\//i.test(s(p.link))) t += " (" + s(p.link) + ")";
      if (t) pend.licitante.push(t);
    });
    /* O que aconteceu com o timbrado na importação (Licitacao.guardarTimbrado): sem aviso, ele sumiria do documento sem explicação */
    var tbs = lic.licitanteTimbrado;
    if (emp.certame && tbs && tbs.guardou === false) pend.preencher.push("timbrado: o navegador não conseguiu guardar a imagem (armazenamento cheio). Ela vale só até fechar esta página; importe o pacote de novo antes de gerar o documento.");
    if (emp.certame && tbs && tbs.descartados > 0) pend.dados.push("Timbrado: para guardar o desta empresa, " + tbs.descartados + " timbrado(s) de outra(s) empresa(s) mais antigo(s) foi(ram) removido(s) deste navegador. Importe o pacote da outra empresa de novo se for usá-la.");
    if (emp.certame && !emp.semIdentificacao && !emp.timbradoTopo && !emp.timbradoPagina) {
      /* três causas diferentes, três avisos: despejado do navegador depois (a importação o guardou), recusado por tamanho, ou nunca veio */
      var motTb = (tbs && tbs.topo === true) ? "foi removido deste navegador por falta de espaço; importe o pacote de novo"
        : ((tbs && tbs.recusadas > 0) ? "passou do limite de tamanho e não foi guardado" : "não veio no pacote");
      pend.preencher.push("timbrado (logo) da empresa do certame: " + motTb + ". O documento sai sem timbrado.");
    }

    var extenso = Ut && Ut.valorExtenso ? Ut.valorExtenso(valor) : "";

    /* ---- composições auxiliares (recursivas, sem repetir) e quantidade total de cada uma ---- */
    /* Desconto concentrado (Licitacao.aplicarDescontoIncidencia) que abriu as auxiliares: a versão
       DESCONTADA mora no item (`auxiliaresDesconto`) e é ela que se imprime, senão a auxiliar sairia
       com a areia a 83,58 ao lado de uma planilha que a usou com o fator. */
    var auxDesc = {};
    linhas.forEach(function (Ln) {
      var m = Ln.item && Ln.item.auxiliaresDesconto;
      if (!m || typeof m !== "object") return;
      Object.keys(m).forEach(function (k) { if (!auxDesc[k] && m[k] && Array.isArray(m[k].insumos) && m[k].insumos.length) auxDesc[k] = m[k]; });
    });
    var aux = [], auxIdx = {};
    /* ===== AUXILIAR PELO ANALÍTICO DA PRÓPRIA BASE (09/12/2026, Paraipaba/CE, pedido do Rogério: "deve ir de qualquer forma") =====
       ⚠ Só a base de referência (SEINFRA) era consultada: C88243 AJUDANTE ESPECIALIZADO, C91635 GUINDAUTO, C88316 SERVENTE etc., que o
       órgão cita com fonte SINAPI (o "C" na frente é a marca de composição dele; o código SINAPI é 88243), saíam "Sem detalhamento na base
       de referência (SEINFRA 028.1)" enquanto o "Analítico do item" do OrçaPRO abria cada uma. Agora, sem a base de referência, a auxiliar
       abre pelo MESMO resolvedor do analítico (opcoes.composicaoDe: SINAPI pelo Analitico; estaduais pelo AnaliticoBases).
       Travas (cada uma impede imprimir outra composição com cara de certa):
       - código sem fonte só vai à SINAPI se tiver cara de SINAPI (5 ou 6 dígitos, com ou sem o "C"; SEINFRA é C + 4) E a descrição da
         base começar pela lida (ou for parecida); com fonte declarada, a fonte manda;
       - a unidade tem de ser a mesma da citada;
       - coeficientes e preços são os da base, sem ajuste. Se o valor da base difere do preço usado na composição do serviço, sai a
         pendência para conferir (nunca o valor de um ajustado em silêncio ao do outro). */
    function auxPeloAnalitico(cod, descLida, un, fonte) {
      if (typeof opcoes.composicaoDe !== "function") return null;
      var f = s(fonte).toUpperCase(), c = s(cod), Orc5 = O();
      /* 10/12/2026 (Forquilha, COMP. 15): o CertamePRO grava a fonte com a competência ("SINAPI 10-2026"); ehSinapi só aceita
         "SINAPI"/"SINAPI_DES" e a auxiliar ia procurar numa base "SINAPI 10-2026" que não existe: saía "Sem detalhamento". */
      var ehSin = !!f && ((Orc5 && Orc5.ehSinapi ? !!Orc5.ehSinapi(f) : false) || /^SINAPI(\b|_)/.test(f));
      if (!f) { if (!/^C?\d{5,6}$/i.test(c)) return null; ehSin = true; }
      if (ehSin) c = c.replace(/^C(?=\d{5,6}$)/i, "");
      /* revisão 10/12: a competência escrita na fonte ("SINAPI 09-2026") tem de ser a do analítico carregado; outra, não abre */
      var mF = ehSin ? f.match(/(\d{1,2})[-\/.](\d{4})/) : null;
      var compF = mF ? mF[2] + "-" + ("0" + mF[1]).slice(-2) : "";
      var r = null;
      try { r = opcoes.composicaoDe({ codigo: c, baseFonte: ehSin ? "SINAPI" : f, unidade: s(un) }); } catch (eAx) { r = null; }
      if (!r || !Array.isArray(r.insumos) || !r.insumos.length) return null;
      if (compF) {
        var mR = s(r.mes).match(/^(\d{4})-(\d{1,2})|^(\d{1,2})\/(\d{4})/), compR = mR ? (mR[1] ? mR[1] + "-" + ("0" + mR[2]).slice(-2) : mR[4] + "-" + ("0" + mR[3]).slice(-2)) : "";
        if (!compR || compR !== compF) return null;
      }
      var Ut7 = U(), uk7 = function (u) { return (Ut7 && Ut7.unidadeChave) ? Ut7.unidadeChave(u) : s(u).toLowerCase(); };
      if (s(un) && s(r.unidade) && uk7(un) !== uk7(r.unidade)) return null;
      if (!f || c !== s(cod)) {   /* código adivinhado (sem fonte, ou sem o "C"): a descrição é a prova */
        var dl = norm(descLida), db = norm(r.descricao);
        if (!dl || !db || !(db.indexOf(dl) === 0 || parecido(dl, db) >= LIM_PARECIDO)) return null;
      }
      var tot = 0; r.insumos.forEach(function (x) { tot += nm(x.coeficiente) * nm(x.custoUnitario); });
      var fonteR = s(r.fonte) || (ehSin ? "SINAPI" : f);
      return { descricao: s(r.descricao) || s(descLida), unidade: s(r.unidade) || s(un), insumos: r.insumos,
        custoUnitario: nm(r.custoUnitario) > 0 ? nm(r.custoUnitario) : Math.round(tot * 100) / 100,
        _fonte: fonteR, _rotulo: fonteR + (s(r.mes) ? " " + s(r.mes) : "") + (s(r.uf) ? "/" + s(r.uf).toUpperCase() : "") };
    }
    function auxEntra(cod, descLida, un, fonte) {
      if (!auxIdx[cod]) {
        var dsc = auxDesc[cod] || null;
        var reg = dsc || (baseOk ? baseOk.obter(cod) : null);
        if (!reg) reg = auxPeloAnalitico(cod, descLida, un, fonte);
        auxIdx[cod] = { codigo: cod, descLida: s(descLida), unidade: s(un), reg: reg, quantidade: 0, usadoEm: {}, cuUsado: null,
          descontada: !!(dsc && Math.abs(nm(dsc.custoBase) - nm(dsc.custoUnitario)) > 0.00005), custoTabela: dsc ? nm(dsc.custoBase) : null };
        aux.push(auxIdx[cod]);
      }
      return auxIdx[cod];
    }
    /* `fontePai` (15/12/2026, Viçosa/CE e Tauá/CE): a auxiliar de DENTRO da auxiliar vem do analítico sem fonte na linha. Sem fonte, só código
       de 5-6 dígitos ia à SINAPI, e as parcelas do custo horário de equipamento (7058-7061 CAMINHÃO BASCULANTE - DEPRECIAÇÃO/JUROS/
       MANUTENÇÃO/MATERIAIS, 5631 ESCAVADEIRA - MANUTENÇÃO...), que têm 4 dígitos, saíam "Sem detalhamento" embora o analítico tivesse cada
       uma. Quem cita a auxiliar é a composição da base: a fonte dela é a fonte da linha. Na 1ª camada (itens da planilha) nada é herdado. */
    function visita(lstIns, mult, trilha, origem, fontePai) {
      (lstIns || []).forEach(function (x) {
        if (!x) return;
        var isComp = (x.composicao === true) || String(x.tipo || "").toUpperCase() === "COMPOSICAO";
        if (!isComp) return;
        var cod = s(x.codigo);
        if (!cod || trilha[cod]) return;
        var a = auxEntra(cod, x.descricao, x.unidade, s(x.fonte) || s(fontePai));
        var cuX = (x.cu != null) ? nm(x.cu) : nm(x.custoUnitario);
        if (a.cuUsado === null && cuX > 0) a.cuUsado = cuX;
        var coef = (x.coef != null) ? x.coef : nm(x.coeficiente);
        a.quantidade += mult * coef;
        a.usadoEm[origem] = true;
        if (a.reg) {
          trilha[cod] = true;
          visita(a.reg.insumos, mult * coef, trilha, origem, a.reg._fonte);
          delete trilha[cod];
        }
      });
    }
    itens.forEach(function (I) { visita(I.insumos, I.quantidade, {}, I.numero); });
    aux.forEach(function (a) {
      if (a.reg) {
        a.descricao = s(a.reg.descricao);
        a.unidade = s(a.reg.unidade) || a.unidade;
        a.insumos = (a.reg.insumos || []).map(function (x) {
          var co = nm(x.coeficiente), cu = nm(x.custoUnitario);
          return { codigo: s(x.codigo), descricao: s(x.descricao), unidade: s(x.unidade), fonte: s(x.fonte) || s(a.reg._fonte) || (baseOk ? s(baseOk.tabela) : ""), coef: co, cu: cu, ct: co * cu, cat: catDe(x), composicao: String(x.tipo || "").toUpperCase() === "COMPOSICAO" };
        });
        a.valor = nm(a.reg.custoUnitario);
        a.rotuloBase = s(a.reg._rotulo);   /* aberta pelo analítico: o título diz de qual tabela */
      } else {
        a.descricao = a.descLida; a.insumos = null; a.valor = null;
      }
      a.usadoEm = Object.keys(a.usadoEm);
    });

    /* ---- detalhamento dos quantitativos: insumo → serviços que o usam ---- */
    var qMap = {}, qLista = [];
    itens.forEach(function (I) {
      I.insumos.forEach(function (x) {
        var chave = x.cat + "|" + x.codigo;
        if (!qMap[chave]) { qMap[chave] = { cat: x.cat, codigo: x.codigo, descricao: x.descricao, unidade: x.unidade, usos: [], total: 0 }; qLista.push(qMap[chave]); }
        var q = qMap[chave], t = I.quantidade * x.coef;
        q.usos.push({ numero: I.numero, codigo: I.codigo, descricao: I.descricao, unidade: I.unidade, quantidade: I.quantidade, coef: x.coef, total: t });
        q.total += t;
      });
    });
    qLista.sort(function (a, b) { var x = norm(a.descricao), y = norm(b.descricao); return x < y ? -1 : (x > y ? 1 : 0); });

    /* ---- curva ABC (sobre o preço com BDI e com desconto) ---- */
    var ord = itens.map(function (I, k) { return { I: I, k: k }; });
    ord.sort(function (a, b) { return (b.I.pt - a.I.pt) || (a.k - b.k); });
    var acum = 0, curva = ord.map(function (o) {
      var p = tot.comBdi > 0 ? o.I.pt / tot.comBdi * 100 : 0;
      acum += o.I.pt;
      var ac = tot.comBdi > 0 ? acum / tot.comBdi * 100 : 0;
      return { numero: o.I.numero, codigo: o.I.codigo, descricao: o.I.descricao, fonte: o.I.fonte, unidade: o.I.unidade, quantidade: o.I.quantidade,
        /* a classe é pelo acumulado ANTES do item: o item que cruza 50% é A (o maior item de 74% era impresso como B) */
        pu: o.I.pu, pt: o.I.pt, pct: p, acum: ac, classe: (ac - p) < 49.9999 ? "A" : ((ac - p) < 79.9999 ? "B" : "C") };
    });

    /* ---- cronograma físico-financeiro ---- */
    var crono = null, cr = leitura && leitura.cronograma, elaborado = false, cronoSemPrazo = false;
    var temCr = !!(cr && Array.isArray(cr.etapas) && cr.etapas.length);
    if (!temCr && prazoDias) {
      cr = elaborarCronograma(porEtapa, Math.max(1, Math.ceil(prazoDias / 30)));
      elaborado = true; temCr = true;
      pend.dados.push("Cronograma elaborado pelo sistema a partir do prazo de " + prazoDias + " dias, conferir.");
    }
    /* 27/11/2026 (Morada Nova): o cronograma do órgão ESCANEADO saiu lido pela metade (etapas sem %, somas ≠ 100%) e a seção ia como
       PENDÊNCIA mesmo com o prazo do edital conhecido. Agora: se o do órgão não fecha e há prazo, o sistema elabora pelo prazo (o mesmo
       critério de quando o órgão não publica cronograma) e diz isso; as pendências da tentativa com o do órgão saem, fica um resumo. */
    var rodarCrono = function () {
    if (temCr) {
      var nMeses = 0, linhasC = [], okC = true;
      cr.etapas.forEach(function (e) { Object.keys(e.meses || {}).forEach(function (k) { nMeses = Math.max(nMeses, parseInt(k, 10) || 0); }); });
      nMeses = Math.max(nMeses, parseInt(cr.meses, 10) || 0);
      if (!elaborado && prazoDias && nMeses * 30 !== prazoDias) {
        pend.dados.push("Cronograma do órgão: " + nMeses + " mês(es) (" + (nMeses * 30) + " dias), e o prazo do edital é de " + prazoDias + " dias. Conferir.");
      }
      /* casamento de etapas: código normalizado (sem espaço e sem ponto final); exato primeiro, senão sobe
         de pai em pai (3.2.1 -> 3.2 -> 3). Linha do órgão só agrupadora (tem filhas e nenhuma etapa própria
         na planilha) não serve de herança: é a soma das filhas. */
      var codN = function (c) { return s(c).replace(/\s+/g, "").replace(/\.+$/, ""); };
      var porCod = {}, codsE = {}, herancas = {}, herOrdem = [];
      cr.etapas.forEach(function (c) { var k = codN(c.etapa); if (k) porCod[k] = c; });
      porEtapa.forEach(function (E) { var k = codN(E.codigo); if (k) codsE[k] = true; });
      var agrupadora = function (k) {
        if (codsE[k]) return false;
        return cr.etapas.some(function (c) { return codN(c.etapa).indexOf(k + ".") === 0; });
      };
      porEtapa.forEach(function (E) {
        var ek = codN(E.codigo), ce = null, mae = "";
        if (ek) {
          if (porCod[ek]) ce = porCod[ek];
          else {
            var kk = ek;
            while (kk.indexOf(".") > 0) {
              kk = kk.slice(0, kk.lastIndexOf("."));
              if (porCod[kk] && !agrupadora(kk)) { ce = porCod[kk]; mae = kk; break; }
            }
          }
        } else {
          cr.etapas.forEach(function (c) { if (Number(c.etapa) === E.idx + 1) ce = c; });
        }
        if (!ce) { okC = false; pend.dados.push("Cronograma: sem percentuais lidos para a etapa " + E.codigo + " (" + E.nome + ")."); return; }
        if (mae) { if (!herancas[mae]) { herancas[mae] = []; herOrdem.push(mae); } herancas[mae].push(ek); }
        else if (s(ce.descricao) && parecido(ce.descricao, E.nome) < 0.5) pend.dados.push("Cronograma: a linha lida \"" + ce.descricao + "\" não parece ser a etapa " + E.codigo + " (" + E.nome + "). Conferir os percentuais.");
        var ms = [], soma = 0, ultimo = -1, m, somaR = 0, ceValor = nm(ce.valor);
        for (m = 1; m <= nMeses; m++) {
          var cm = ce.meses && ce.meses[String(m)];
          var pc = cm ? nm(cm.pct) : 0;
          ms.push({ pct: pc, valor: 0, rs: cm ? nm(cm.valor) : 0 }); soma += pc; somaR += cm ? nm(cm.valor) : 0;
          if (pc > 0) ultimo = m - 1;
        }
        if (Math.abs(soma - 100) > 0.1) { okC = false; pend.dados.push("Cronograma: os percentuais da etapa " + E.codigo + " somam " + fmt(soma, 2) + "%, não 100%."); }
        /* O órgão imprime o % com 2 casas (14,78%) mas calcula com o R$ (12.922,51 de 87.410,63). Quando os R$ da linha lida fecham
           com o valor dela, a parte de cada mês sai do R$: sem desconto o mês bate ao centavo com o do órgão (pelo % arredondado dava
           R$ 2,65 de diferença num mês); com desconto, a mesma proporção sobre o valor ofertado, e o último mês fecha a etapa. Sem R$
           lidos, ou se não fecham com o valor da linha: pelo %, como sempre foi. */
        /* O R$ só vale se for coerente mês a mês: em TODOS os meses |R$/valor x 100 - %| <= 0,01 (mês de % zero tem R$ zero; se
           algum mês sair negativo, por R$ negativo ou acima do valor da etapa, volta tudo ao %) E os R$ somam o valor da etapa. R$ que fecha na soma mas contradiz o % de algum
           mês ("27,55% : 7.057,00") não é lido: usa o %. */
        var porRs = ceValor > 0 && somaR > 0 && Math.abs(somaR - ceValor) <= Math.max(0.05, ceValor * 0.001);
        if (porRs) ms.forEach(function (x) {
          if ((x.pct <= 0 && x.rs > 0) || Math.abs(x.rs / ceValor * 100 - x.pct) > 0.01) porRs = false;
        });
        var repartir = function (usaRs) {
          var acm = 0;
          ms.forEach(function (x, ix) {
            if (ix === ultimo) x.valor = arr(E.comBdi - acm, 2);
            else { x.valor = arr(E.comBdi * (usaRs ? x.rs / ceValor : x.pct / 100), 2); acm = arr(acm + x.valor, 2); }
          });
        };
        repartir(porRs);
        if (porRs && ms.some(function (x) { return x.valor < 0; })) repartir(false);
        linhasC.push({ codigo: E.codigo, nome: E.nome, valor: E.comBdi, pct: tot.comBdi > 0 ? E.comBdi / tot.comBdi * 100 : 0, meses: ms });
      });
      herOrdem.forEach(function (mae) {
        var fl = herancas[mae];
        pend.dados.push("Cronograma: " + (fl.length > 1 ? "etapas " + fl.join(", ") + " usam" : "etapa " + fl[0] + " usa") + " os percentuais da " + mae + ".");
      });
      if (okC && linhasC.length) {
        var tm = [], ac2 = 0, ix2;
        for (ix2 = 0; ix2 < nMeses; ix2++) {
          var sv = 0; linhasC.forEach(function (l) { sv += l.meses[ix2].valor; });
          sv = arr(sv, 2); ac2 = arr(ac2 + sv, 2);
          tm.push({ valor: sv, pct: tot.comBdi > 0 ? sv / tot.comBdi * 100 : 0, acumValor: ac2, acumPct: tot.comBdi > 0 ? ac2 / tot.comBdi * 100 : 0 });
        }
        crono = { nMeses: nMeses, linhas: linhasC, totais: tm, total: arr(ac2, 2), elaborado: elaborado, prazoDias: prazoDias, criterio: elaborado ? CRONO_CRITERIO : "" };
      }
    } else {
      cronoSemPrazo = true;
      pend.dados.push("Cronograma físico-financeiro não informado no pacote e sem o prazo de execução do edital para elaborá-lo: a seção sai como PENDÊNCIA. Falta o prazo de execução.");
    }
    };
    var nPendCr = pend.dados.length;
    rodarCrono();
    if (!crono && temCr && !elaborado && prazoDias) {
      var probCr = pend.dados.splice(nPendCr).filter(function (t) { return /^Cronograma/.test(t); }).length;
      cr = elaborarCronograma(porEtapa, Math.max(1, Math.ceil(prazoDias / 30)));
      elaborado = true;
      pend.dados.push("Cronograma do órgão lido incompleto (" + probCr + " problema(s) na leitura do PDF): cronograma elaborado pelo sistema a partir do prazo de " + prazoDias + " dias, conferir.");
      rodarCrono();
    }

    var bdi = parseBdi(leitura, bdiPct);
    if (!bdi.ok) pend.dados.push("BDI: " + bdi.motivo + ".");
    else {
      bdi.avisos.forEach(function (a) { pend.dados.push("BDI: " + a + "."); });
      if (bdi.incoerente) pend.dados.push("BDI: " + bdi.msgIncoerente);
      /* quadro no formato do órgão: as parcelas impressas, pela fórmula, têm de dar o BDI da proposta (0,01 p.p.) */
      var qdB = quadroBdi(bdi);
      if (qdB && qdB.calculado != null && Math.abs(qdB.calculado - bdiPct) > 0.01) pend.dados.push("BDI: as parcelas do quadro dão " + fmt(qdB.calculado, 2) + "% pela fórmula e a proposta usa " + fmt(bdiPct, 2) + "%. Conferir.");
    }
    /* ENCARGOS: a tabela lida do órgão tem preferência. Se o órgão publicou só os totais (lic.encargosTotais),
       tenta a tabela da base (EncargosTab) cujos totais batem; sem ela, PENDÊNCIA. Nada é estimado. */
    var leituraEnc = leitura, encFalta = "", encOrigem = null;
    var temLinhasEnc = !!(leitura && leitura.encargos && Array.isArray(leitura.encargos.linhas) && leitura.encargos.linhas.length);
    /* 14/12/2026 (CertamePRO 0.23.56, decisão 156): planilha com bases misturadas (SINAPI + SEINFRA-CE + SICOR-MG) e edital sem tabela
       de encargos -> o CertamePRO manda UMA tabela oficial por base (leitura.encargos.por_base), porque cada base orça a mão de obra com
       os seus encargos (Tauá/CE imprime "SEINFRA ... 114,15% | SINAPI/CE ... 115,61%"). Vale só inteira: tabela sem linhas = nenhuma. */
    /* 14/12/2026: a SIURB (Prefeitura de SP, formato "horista_mensalista") pode vir sozinha em leitura.encargos, sem por_base:
       entra no mesmo caminho das tabelas por base, como uma tabela só. */
    var siurbSolo = !!(leitura && leitura.encargos && leitura.encargos.formato === "horista_mensalista");
    var porBaseEnc = siurbSolo ? [leitura.encargos] : ((leitura && leitura.encargos && Array.isArray(leitura.encargos.por_base)) ? leitura.encargos.por_base : []);
    /* ⚠ bloqueio: a planilha usa SEINFRA/SICOR e o CertamePRO recusou a tabela oficial (versão, regime, total impresso que não bate...).
       Sem isto o caminho "edital sem nada" punha a SINAPI da UF sozinha (rejeitado na decisão 155). Tabela por base incompleta = bloqueio. */
    var bloqueioEnc = leitura && leitura.encargos && Array.isArray(leitura.encargos.por_base) ? s(leitura.encargos.bloqueio) : "";
    /* 14/12/2026 (CertamePRO 0.23.57, decisão 157): a SICRO (DNIT) não tem tabela por grupo: vem por profissão (formato "profissoes",
       A/B/C/D, total e o aplicado = média móvel). Vale só inteira: profissão sem código ou sem número = tabela incompleta. */
    var motSiurb = "";
    if (!bloqueioEnc && porBaseEnc.some(function (t) {
      if (t && t.formato === "horista_mensalista") { motSiurb = siurbConferir(t); return !!motSiurb; }
      return !(t && (t.formato === "profissoes" ? sicroInteira(t) : (Array.isArray(t.linhas) && t.linhas.length)));
    })) bloqueioEnc = "a tabela de encargos de uma das bases veio incompleta do CertamePRO" + (motSiurb ? " (SIURB: " + motSiurb + ")" : "");
    if (!bloqueioEnc && porBaseEnc.length) {
      var regs = {}; porBaseEnc.forEach(function (t) { regs[t.desonerado === true ? "d" : (t.desonerado === false ? "n" : "?")] = true; });
      if (Object.keys(regs).length !== 1 || regs["?"]) bloqueioEnc = "as tabelas de encargos das bases vieram em regimes diferentes (ou sem regime)";
      else {
        /* ⚠ com a SIURB o regime único das bases tem de ser o do orçamento: orçamento desonerado com a SIURB onerada imprimia sem aviso
           e o checklist dizia "regime confirmado". Sem regime no orçamento não há com o que comparar. Só a SIURB por ora: as demais
           bases por_base (SINAPI/SEINFRA/SICOR/SICRO) seguem como antes, para não mudar o que as propostas já geradas mostram. */
        var regOrcB = regimeDoOrcamento(orc, tab), regBases = !!regs.d;
        if (porBaseEnc.some(function (t) { return t && t.formato === "horista_mensalista"; }) && regOrcB !== null && regOrcB !== regBases) bloqueioEnc = "as tabelas de encargos das bases vieram no regime " + (regBases ? "desonerado" : "não desonerado") + " e o orçamento está no regime " + (regOrcB ? "desonerado" : "não desonerado");
      }
    }
    if (bloqueioEnc) porBaseEnc = [];
    if (porBaseEnc.length || bloqueioEnc) temLinhasEnc = true;
    var etot = lic.encargosTotais;
    /* A TABELA DE ENCARGOS DA PROPOSTA É DA EMPRESA, não do órgão (decisão do Rogério, 27/11/2026, Morada Nova/CE: o PDF escaneado
       saiu com valores não lidos e não batia com nenhuma tabela oficial). lic.encargosProposta: "orgao" (padrão: a lida do edital),
       "sinapi" (SINAPI oficial da UF e do regime do orçamento) ou "empresa" (tabela cadastrada por CNPJ). Só a seção do documento muda. */
    var escEnc = (lic.encargosProposta === "sinapi" || lic.encargosProposta === "empresa") ? lic.encargosProposta : "orgao";
    if (escEnc === "sinapi") {
      var esN = sinapiDaEscolha(orc, tab);
      if (esN.tab) {
        leituraEnc = { encargos: { linhas: esN.tab.linhas }, tabelas: { desonerado: esN.regime === true }, regimeConfirmado: true };
        encOrigem = { tipo: "sinapi", uf: s(esN.tab.uf), competencia: s(esN.tab.competencia), fonte: s(esN.tab.fonte), rotulo: s(esN.tab.rotulo), regime: s(esN.tab.regime) };
        pend.dados.push("Encargos: a empresa escolheu a SINAPI oficial " + encOrigem.uf + " (" + (esN.regime === true ? "desonerado" : "não desonerado") + ", vigência " + vigAAAAMM(encOrigem.competencia) + ") no lugar da tabela do edital.");
      } else {
        leituraEnc = {};   /* a tabela do órgão NÃO entra no lugar da escolhida */
        encFalta = "A empresa escolheu a SINAPI oficial da UF para os encargos, mas falta " + esN.falta.join(" e ") + ". Nenhum valor foi estimado.";
      }
    } else if (escEnc === "empresa") {
      var cadE = encargosEmpresaDe(opcoes.encargosEmpresa, chaveEncargos(lic, empresa));
      var regE = regimeDoOrcamento(orc, tab), ETe = _dep("EncargosTab");
      if (cadE && ETe && ETe.construir) {
        var tE = ETe.construir(cadE.valores, { regime: regE === true ? "desonerado" : (regE === false ? "nao_desonerado" : ""), fonte: "Tabela de encargos da empresa" });
        leituraEnc = { encargos: { linhas: tE.linhas }, tabelas: regE === null ? {} : { desonerado: regE === true }, regimeConfirmado: regE !== null };
        encOrigem = { tipo: "empresa", regime: s(tE.regime), atualizado: s(cadE.atualizado), competencia: "", uf: "", fonte: tE.fonte, rotulo: "" };
        pend.dados.push("Encargos: a empresa escolheu a própria tabela de encargos sociais (cadastrada" + (encOrigem.atualizado ? " em " + dataBr(encOrigem.atualizado) : "") + ") no lugar da tabela do edital.");
      } else {
        leituraEnc = {};
        encFalta = "A empresa escolheu a tabela própria de encargos sociais, mas a empresa ainda não cadastrou a tabela de encargos. Cadastre em ⚙ Parâmetros > Encargos sociais na proposta. Nenhum valor foi estimado.";
      }
    }
    if (escEnc === "orgao" && !temLinhasEnc && etot && etot.horista > 0) {
      /* UF: 1º a que o órgão disse junto dos totais; 2º a das bases exigidas; senão, sem UF (só vale se UMA tabela fechar) */
      var ET = _dep("EncargosTab"), ufs = [], tabE = null, semUf = false;
      var ufDoOrgao = s(etot.uf).toUpperCase();
      if (ufDoOrgao) ufs.push(ufDoOrgao);
      else (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).forEach(function (b) {
        var u = s(b && b.uf).toUpperCase(); if (u && ufs.indexOf(u) < 0) ufs.push(u);
      });
      if (!ufs.length) { ufs.push(null); semUf = true; }
      if (ET && ET.achar) ufs.forEach(function (u) { if (!tabE) tabE = ET.achar(u, s(etot.regime), etot.horista, etot.mensalista); });
      if (tabE) {
        leituraEnc = { encargos: { linhas: tabE.linhas }, tabelas: { desonerado: tabE.regime === "desonerado" }, regimeConfirmado: true };
        encOrigem = { uf: s(tabE.uf), competencia: s(tabE.competencia), fonte: s(tabE.fonte), rotulo: s(tabE.rotulo), regime: s(tabE.regime), horista: etot.horista, mensalista: etot.mensalista, semUf: semUf };
        pend.dados.push("Encargos: tabela por grupo tirada da base (" + (tabE.nomeUf || encOrigem.uf) + ", " + (encOrigem.regime === "desonerado" ? "desonerado" : "não desonerado") + ", vigência " + (ET.vigenciaTexto ? ET.vigenciaTexto(encOrigem.competencia) : encOrigem.competencia) + "), conferida com os totais publicados pelo órgão" + (semUf ? "; o órgão não disse a UF e esta é a única tabela da base que fecha com os dois totais" : "") + ". Os totais do órgão não foram alterados.");
        /* vigência da tabela x competência do orçamento: avisa, não bloqueia */
        var compOrc = "";
        (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).forEach(function (b) { if (!compOrc && /^\d{4}-\d{2}$/.test(s(b && b.competencia))) compOrc = s(b.competencia); });
        if (!compOrc && /^\d{4}-\d{2}$/.test(s(orc.competenciaSinapi))) compOrc = s(orc.competenciaSinapi);
        if (compOrc && compOrc !== encOrigem.competencia) pend.dados.push("Encargos: a tabela da base tem vigência " + (ET.vigenciaTexto ? ET.vigenciaTexto(encOrigem.competencia) : encOrigem.competencia) + " e a competência do orçamento é " + (ET.vigenciaTexto ? ET.vigenciaTexto(compOrc) : compOrc) + ". Os totais conferem com os do órgão; conferir a vigência.");
      } else {
        var porque = semUf ? "nenhuma tabela da base, ou mais de uma, fecha com eles sem a UF" : "a base não tem a tabela por grupo que feche com eles" + (ufDoOrgao ? " em " + ufDoOrgao : "");
        encFalta = "O órgão publicou só os totais (horista " + fmt(etot.horista, 2) + "%, mensalista " + fmt(etot.mensalista, 2) + "%, fonte " + (s(etot.fonte) || "não informada") + ") e " + (semUf ? porque : porque) + ". Nenhum valor foi estimado.";
      }
    }
    /* 28/11/2026 (Rogério, Morada Nova): a proposta sai COMPLETA. Edital SEM NADA de encargos (nem tabela, nem totais) → vale a tabela
       que o sistema usa: a da empresa (cadastro por CNPJ); sem ela, a SINAPI oficial da UF e do regime do orçamento. Nada é estimado:
       é tabela cadastrada ou oficial. A empresa troca em ⚙ Parâmetros. Se o órgão publicou os totais e nenhuma tabela fecha com eles,
       continua PENDÊNCIA: a proposta não contraria o número do órgão sem a empresa decidir. */
    if (escEnc === "orgao" && !temLinhasEnc && !encOrigem && !(etot && (nm(etot.horista) > 0 || nm(etot.mensalista) > 0))) {
      var cadP = encargosEmpresaDe(opcoes.encargosEmpresa, chaveEncargos(lic, empresa)), ETp = _dep("EncargosTab");
      var notaTotP = "";
      var trocaP = " Para usar outra: ⚙ Parâmetros > Encargos sociais na proposta.";
      var regP = regimeDoOrcamento(orc, tab);
      /* revisão 28/11: no caminho AUTOMÁTICO a UF do orçamento tem de bater com a da obra e a das bases exigidas; divergiu, PENDÊNCIA */
      var ufsDiv = [], ufP = ufDoOrcamento(orc).uf;
      var mObra = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(semAcento(s(orc && orc.obra && orc.obra.local)).toUpperCase());
      if (mObra && UFS_BR_ENC.indexOf(mObra[1]) >= 0 && ufP && mObra[1] !== ufP) ufsDiv.push("a obra é em " + mObra[1]);
      (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).forEach(function (b) {
        var u = s(b && b.uf).toUpperCase(); if (u && ufP && u !== ufP && ufsDiv.indexOf("o edital exige base de " + u) < 0) ufsDiv.push("o edital exige base de " + u);
      });
      /* 29/11/2026: a tabela da EMPRESA (cadastro por CNPJ) é a folha da própria empresa e não muda com a UF — a divergência
         de UF só barra a SINAPI oficial, que é tabela por estado. Antes a divergência barrava as duas (cauteloso demais). */
      if (cadP && ETp && ETp.construir && regP !== null) {
        var tP = ETp.construir(cadP.valores, { regime: regP === true ? "desonerado" : (regP === false ? "nao_desonerado" : ""), fonte: "Tabela de encargos da empresa" });
        leituraEnc = { encargos: { linhas: tP.linhas }, tabelas: regP === null ? {} : { desonerado: regP === true }, regimeConfirmado: regP !== null };
        encOrigem = { tipo: "empresa", padrao: true, regime: s(tP.regime), atualizado: s(cadP.atualizado), competencia: "", uf: "", fonte: tP.fonte, rotulo: "" };
        encFalta = "";
        pend.dados.push("Encargos: o edital não trouxe a tabela de encargos; saiu a tabela da empresa (cadastrada" + (encOrigem.atualizado ? " em " + dataBr(encOrigem.atualizado) : "") + ")." + notaTotP +
          (ufsDiv.length ? " Atenção: a UF do orçamento (" + ufP + ") não confere (" + ufsDiv.join("; ") + "); a tabela da empresa não depende dela, mas confira a UF." : "") + trocaP);
      } else if (ufsDiv.length) {
        encFalta = "O edital não trouxe a tabela de encargos e a UF do orçamento (" + ufP + ") não confere: " + ufsDiv.join("; ") + ". A SINAPI oficial é por estado: corrija a UF" +
          (cadP ? "; a tabela da empresa está cadastrada, mas falta informar o regime do orçamento (desonerado ou não) para usá-la" : ", ou cadastre a tabela da empresa") +
          " / escolha a tabela em ⚙ Parâmetros > Encargos sociais na proposta. Nenhum valor foi estimado.";
      } else {
        var esP = sinapiDaEscolha(orc, tab);
        if (esP.tab) {
          leituraEnc = { encargos: { linhas: esP.tab.linhas }, tabelas: { desonerado: esP.regime === true }, regimeConfirmado: true };
          encOrigem = { tipo: "sinapi", padrao: true, uf: s(esP.tab.uf), competencia: s(esP.tab.competencia), fonte: s(esP.tab.fonte), rotulo: s(esP.tab.rotulo), regime: s(esP.tab.regime) };
          encFalta = "";
          pend.dados.push("Encargos: o edital não trouxe a tabela de encargos; saiu a SINAPI oficial " + encOrigem.uf + " (" + (esP.regime === true ? "desonerado" : "não desonerado") + ", vigência " + vigAAAAMM(encOrigem.competencia) + "), a que o sistema usa." + notaTotP +
            (s(tab.seinfra) ? " Atenção: a planilha cita a SEINFRA, que tem tabela de encargos própria; confira se a SINAPI vale para esta proposta." : "") + trocaP);
        } else if (!encFalta) {
          encFalta = "O edital não trouxe a tabela de encargos e, para usar a SINAPI oficial, falta " + esP.falta.join(" e ") + ". Nenhum valor foi estimado.";
        }
      }
    }
    /* 29/11/2026: só o total MENSALISTA publicado (sem o horista): nenhuma tabela é conferida com um total só. Antes saía a
       pendência genérica do parser ("tabela não lida"); agora o recado diz o que o órgão publicou e onde escolher. */
    if (escEnc === "orgao" && !temLinhasEnc && !encOrigem && !encFalta && etot && !(nm(etot.horista) > 0) && nm(etot.mensalista) > 0) {
      encFalta = "O órgão publicou só o total mensalista (" + fmt(etot.mensalista, 2) + "%" + (s(etot.fonte) ? ", fonte " + s(etot.fonte) : "") +
        "), sem o horista e sem a tabela por grupo: não dá para conferir qual tabela ele usou. Escolha em ⚙ Parâmetros > Encargos sociais na proposta (tabela da empresa ou SINAPI oficial da UF). Nenhum valor foi estimado.";
    }
    var enc;
    if (escEnc === "orgao" && bloqueioEnc) {
      enc = { ok: false, motivo: bloqueioEnc };
      encFalta = bloqueioEnc.charAt(0).toUpperCase() + bloqueioEnc.slice(1) + ". Nenhuma tabela foi posta no lugar. Escolha em ⚙ Parâmetros > Encargos sociais na proposta (tabela da empresa ou SINAPI oficial da UF), ou anexe a tabela de encargos do órgão. Nenhum valor foi estimado.";
    } else if (escEnc === "orgao" && porBaseEnc.length) {
      var partesEnc = porBaseEnc.map(function (t) {
        var pe = t.formato === "horista_mensalista"
          ? { ok: true, regimeSabido: true, desonerado: t.desonerado === true, siurb: true, listas: [t.horista, t.mensalista], total: { horista: t.horista.geral, mensalista: t.mensalista.geral }, grupos: [], avisos: [] }
          : t.formato === "profissoes"
          ? { ok: true, regimeSabido: true, desonerado: t.desonerado === true, sicro: true, profissoes: t.profissoes, legenda: t.legenda || {}, grupos: [], avisos: [] }
          : parseEncargos({ encargos: t, tabelas: { desonerado: t.desonerado === true } });
        pe.rotuloBase = s(t.rotulo) || (t.formato === "profissoes" ? "SICRO " + s(t.uf) + " " + s(t.vigencia) + (t.desonerado === true ? " (com desoneração)" : " (sem desoneração)")
          : (t.formato === "horista_mensalista" ? [(s(t.base) ? s(t.base) + (s(t.uf) ? "-" + s(t.uf) : "") : s(t.uf)), s(t.vigencia)].filter(Boolean).join(" ") + (t.desonerado === true ? " (desonerada)" : " (onerada)") : s(t.base)));
        pe.fonteBase = s(t.fonte);
        return pe;
      });
      var falhaP = partesEnc.filter(function (pe) { return !pe.ok || !pe.regimeSabido; })[0];
      if (falhaP) {
        enc = { ok: false, motivo: "a tabela de encargos da base " + falhaP.rotuloBase + " não fechou (" + (falhaP.ok ? "regime não confirmado" : falhaP.motivo) + ")" };
        enc.pendTexto = enc.motivo + ". Nenhum valor foi estimado.";
      } else {
        var baseEnc = partesEnc.filter(function (pe) { return !pe.sicro; })[0] || partesEnc[0];
        enc = {}; Object.keys(baseEnc).forEach(function (k) { enc[k] = baseEnc[k]; });
        enc.porBase = partesEnc; enc.avisos = [];
        partesEnc.forEach(function (pe) { pe.avisos.forEach(function (a) { enc.avisos.push(pe.rotuloBase + ": " + a); }); });
        encOrigem = { tipo: "por_base", fonte: s(leitura.encargos.fonte) };
        pend.dados.push(partesEnc.length > 1
          ? "Encargos: a planilha usa " + partesEnc.length + " bases; saiu uma tabela oficial por base (" + partesEnc.map(function (pe) { return pe.rotuloBase; }).join(", ") + "), enviada pelo CertamePRO."
          : "Encargos: saiu a tabela oficial " + partesEnc[0].rotuloBase + ", enviada pelo CertamePRO.");
      }
    } else enc = parseEncargos(leituraEnc);
    if (enc.ok && enc.total && etot && etot.horista > 0 && etot.mensalista > 0) {
      enc.totaisOrgao = { horista: etot.horista, mensalista: etot.mensalista, fonte: s(etot.fonte) };
      if ((!encOrigem || (encOrigem.tipo === "por_base" && enc.porBase && enc.porBase.length === 1)) && (Math.abs(enc.total.horista - etot.horista) > 0.015 || Math.abs(enc.total.mensalista - etot.mensalista) > 0.015)) {
        enc.totaisOrgao.diverge = true;
        pend.dados.push("Encargos: os totais publicados pelo órgão (horista " + fmt(etot.horista, 2) + "%, mensalista " + fmt(etot.mensalista, 2) + "%) diferem da tabela usada (" + fmt(enc.total.horista, 2) + "% / " + fmt(enc.total.mensalista, 2) + "%). Conferir.");
      }
    }
    if (!enc.ok) { if (encFalta) { enc.pendTexto = encFalta; pend.dados.push("Encargos sociais: " + encFalta); } else { if (enc.motivo !== "encargos não informados") enc.pendTexto = enc.motivo.charAt(0).toUpperCase() + enc.motivo.slice(1) + ". Nenhum valor foi estimado."; pend.dados.push("Encargos sociais: " + enc.motivo + "."); } }
    else {
      enc.avisos.forEach(function (a) { pend.dados.push("Encargos: " + a + "."); }); if (encOrigem) enc.origem = encOrigem;
      /* tabela do órgão com valor não lido (PDF escaneado): a pessoa é avisada de que a tabela da proposta pode ser a da empresa */
      if (escEnc === "orgao" && !enc.porBase) {
        var nNL = 0;
        enc.grupos.forEach(function (g) { g.linhas.forEach(function (l) { if (l.horistaNL) nNL++; if (l.mensalistaNL) nNL++; }); });
        if (nNL) pend.dados.push("Encargos: a tabela do edital tem " + nNL + " valor(es) não lido(s). A tabela de encargos da proposta é da empresa: escolha em ⚙ Parâmetros > Encargos sociais na proposta (SINAPI oficial da UF ou tabela da empresa).");
      }
    }

    /* o que a leitura do PDF já apontou como pendente de conferência */
    var conf = leitura && leitura.conferencia && Array.isArray(leitura.conferencia.pendencias) ? leitura.conferencia.pendencias : [];
    conf.forEach(function (p) {
      if (typeof p === "string") { pend.conferencia.push(p); return; }
      if (p && p.o_que) {  /* pendência da leitura do PDF do órgão: {onde, item, pagina, o_que} -> "Composição, item 2.2 (p. 21): insumo I2445: ..." */
        var onde = s(p.onde || ""), cabeca = (onde ? onde.charAt(0).toUpperCase() + onde.slice(1) : "Leitura") + (p.item ? ", item " + s(p.item) : "") + (p.pagina ? " (p. " + s(p.pagina) + ")" : "");
        pend.conferencia.push(cabeca + ": " + s(p.o_que));
        return;
      }
      pend.conferencia.push((p && (p.texto || p.mensagem || p.descricao)) ? s(p.texto || p.mensagem || p.descricao) : JSON.stringify(p));
    });

    var auxSem = aux.filter(function (a) { return !a.reg; });
    /* mesma regra do aviso de "base não carregada": o edital 7.20 não pede a abertura das auxiliares, então a lista só é pendência quando a base é exigida */
    if (auxSem.length && baseExigida) pend.dados.push(auxSem.length + " composição(ões) auxiliar(es) sem detalhamento na base: " + auxSem.map(function (a) { return a.codigo; }).join(", ") + ".");
    /* auxiliar aberta pelo analítico com valor diferente do preço que a composição do serviço usa: a pessoa confere (outra competência, UF ou desconto) */
    var auxDifPreco = aux.filter(function (a) { return a.rotuloBase && a.cuUsado > 0 && !a.descontada && Math.abs(nm(a.valor) - a.cuUsado) > 0.011; });
    if (auxDifPreco.length) pend.conferencia.push(auxDifPreco.length + " composição(ões) auxiliar(es) aberta(s) pelo analítico com valor diferente do usado nas composições dos serviços (conferir competência, UF e desconto): " +
      auxDifPreco.slice(0, 12).map(function (a) { return a.codigo + " (" + a.rotuloBase + ": " + R(a.valor) + " x usado " + R(a.cuUsado) + ")"; }).join("; ") + (auxDifPreco.length > 12 ? "; e mais " + (auxDifPreco.length - 12) : "") + ".");
    var dl = lic.descontoLinear;
    if (dl && dl.incidencia) {
      var rotInc = dl.incidencia === "MAT" ? "no material" : (dl.incidencia === "MO" ? "na mão de obra" : "no equipamento");
      if (dl.baseRecusada) pend.dados.push("Desconto só " + rotInc + ": a base carregada era a " + dl.baseRecusada + ", diferente da tabela do projeto, e as composições auxiliares NÃO receberam o desconto.");
      if (dl.auxSemComposicao && dl.auxSemComposicao.length) pend.dados.push("Desconto só " + rotInc + ": " + dl.auxSemComposicao.length + " composição(ões) auxiliar(es) sem composição conhecida ficaram sem desconto: " + dl.auxSemComposicao.join(", ") + ".");
      if (dl.auxDivergentes && dl.auxDivergentes.length) pend.dados.push("Desconto só " + rotInc + ": a composição da base não explica o preço usado no item para " + dl.auxDivergentes.join(", ") + " (outra tabela?); essa(s) auxiliar(es) ficaram sem desconto.");
      if (dl.auxCiclo && dl.auxCiclo.length) pend.dados.push("Desconto só " + rotInc + ": a base traz " + dl.auxCiclo.join(", ") + " dentro de si mesma; a repetição interna ficou sem desconto. Conferir a composição.");
    }

    var fontesTxt = (Array.isArray(lic.basesExigidas) ? lic.basesExigidas : []).map(function (b) {
      var f = s(b && b.fonte); if (!f) return "";
      return f + (s(b.uf) ? " " + s(b.uf) : "") + (s(b.competencia) ? " " + s(b.competencia) : "") + (s(b.regime) ? " (" + s(b.regime) + ")" : "");
    }).filter(Boolean).join(", ");
    /* 03/12/2026 (Pereiro/CE): base cujos itens já vêm todos com a composição do órgão sai das exigidas (não há o que instalar), mas a proposta
       tem de citar a FONTE de todos os preços: 202 itens SEINFRA 028 e a nota só dizia SINAPI. */
    if (fontesTxt) {
      var jaTem = norm(fontesTxt), extra = {};
      itens.forEach(function (I) {
        var f = s(I.fonte).toUpperCase();
        if (!/^(SINAPI|SEINFRA|SICRO|SETOP|ORSE|SBC|CPOS|CDHU|FDE|EMOP|SUDECAP|SCO|AGETOP|GOINFRA|CAERN|SIURB|EMBASA|COMPESA|SEDOP|DEINFRA|DER|DNIT)/.test(f) || jaTem.indexOf(norm(f.split(/[\s\/]/)[0])) >= 0) return;
        extra[/SEINFRA/.test(f) && s(tab.seinfra) ? "SEINFRA CE " + s(tab.seinfra) + (tab.desonerado === true ? " (desonerado)" : (tab.desonerado === false ? " (onerado)" : "")) : f] = true;
      });
      fontesTxt = Object.keys(extra).concat([fontesTxt]).join(", ");
    }
    if (!fontesTxt) { var fs_ = {}; itens.forEach(function (I) { if (s(I.fonte)) fs_[s(I.fonte)] = true; }); fontesTxt = Object.keys(fs_).join(", "); }
    /* BDI DIFERENCIADO (Súmula TCU 253): quadro próprio na seção do BDI, com as parcelas quando o orçamento as guarda
       (`orc.bdiDiferenciado.params`) e a lista dos itens que o usam. Sem parcelas, sai só o percentual e uma pendência interna:
       nunca se inventa composição. Só existe com item marcado e BDI no preço unitário (calc.pctDiferenciado + linha marcada). */
    var bdiDif = montarBdiDif(orc, calc, itens, pend);
    var dados = {
      bdiDif: bdiDif,
      valor: valor, valorExtenso: extenso, cab: cab, emp: emp, bdiPct: bdiPct, tabelaRef: tabelaRef,
      base: baseOk ? { tabela: baseOk.tabela, mes: baseOk.mes, uf: baseOk.uf, desonerado: baseOk.desonerado, fonte: baseOk.fonte } : null,
      etapas: porEtapa, itens: itens, tot: tot, somaCats: somaCats, difCats: difCats, custoItens: custoItens,
      baseExigida: baseExigida,
      consumoNoAnalitico: !!(leitura && leitura.composicoes_orgao && itens.length && itens.every(function (I) { return I.doOrgao; })),
      aux: aux, quant: qLista, curva: curva, crono: crono, bdi: bdi, enc: enc, prazoDias: prazoDias, cronoSemPrazo: cronoSemPrazo, valorMaximo: num0(lic.valorEstimado),
      objetoInfo: objInfo, validadeDias: vEd || vCom || 0, validadeEdital: !!vEd,
      pend: pend, descTrocadas: descTrocadas, prazoTexto: txtPrazo, prazoDiverge: prazoDiverge, prazoDiasTexto: diasTxt,
      desconto: lic.descontoLinear || lic.descontoItens || null, cartaDoEdital: cartaEd, secoesOff: copiaOff(opcoes.secoes),
      fontesTxt: fontesTxt, dataBase: s(lic.dataBase)
    };

    /* ---- UM valor só ---- */
    /* Analítico e planilha têm de dizer o mesmo, e preço zero ou negativo não sai em proposta. */
    var ruins = [];
    itens.forEach(function (x) {
      if (!(x.pu > 0)) ruins.push("item " + x.numero + " com preço " + R(x.pu));
      if (x.insumos.length) {
        var so = 0; x.insumos.forEach(function (i) { so += i.ct; });
        /* Composição lida da planilha analítica do órgão: ele trunca cada linha ao centavo, e coeficiente x valor pode passar da tolerância com a
           conta dele certa (Sangão 2.1.1: 1,9705 x 1,95). O excesso aceito é só o que o truncamento explica: até R$ 0,01 por linha, nunca para menos. */
        var porTrunc = (x.doOrgao || x.daBaseTrunc) && so >= x.cu && (so - x.cu) <= 0.01 * x.insumos.length + 1e-9;
        if (!porTrunc && Math.abs(so - x.cu) > Math.max(0.02, x.cu * 0.01)) ruins.push("item " + x.numero + " (" + x.codigo + "): a composição soma " + R(so) + " e o custo na planilha é " + R(x.cu));
      }
    });
    if (ruins.length) return { ok: false, erro: "O pacote não pode sair assim: " + ruins.slice(0, 5).join("; ") + (ruins.length > 5 ? " e mais " + (ruins.length - 5) : "") + ". Use o desconto por item ou desfaça a alteração manual do preço.", divergencias: ruins };
    var div = conferirValores(dados);
    if (div.length) return { ok: false, erro: "A proposta teria valores diferentes: " + div.join("; ") + ". Corrija o orçamento antes de gerar o pacote.", divergencias: div, dados: dados };
    return { ok: true, dados: dados, pendencias: pend };
  }

  function num0(v) { var x = nm(v); return x > 0 ? x : 0; }

  /* =====================================================================
   * CONFERÊNCIA CONTRA O ITEM 7.20 do edital — só na TELA, nunca no documento.
   * Pura: recebe os `dados` de montar() e o `lic`. Devolve [{item, ok, detalhe}].
   * ===================================================================== */
  function conferirEdital(d, lic) {
    var out = [], tot = d.tot;
    /* estado: "ok" (verificado de fato) | "nao_conferido" (não deu para verificar: NUNCA aparece como verde) | "reprovado".
       `ok` (boolean) continua, só true quando o estado é "ok". */
    function add(item, estado, detalhe) { out.push({ item: item, estado: estado, ok: estado === "ok", detalhe: detalhe }); }
    function lista(a, n) { return a.slice(0, n || 10).join("; ") + (a.length > (n || 10) ? " e mais " + (a.length - (n || 10)) : ""); }

    var falta = [];
    d.itens.forEach(function (I) {
      var f = [];
      if (!s(I.descricao)) f.push("descrição");
      if (!s(I.unidade)) f.push("unidade");
      if (!(I.quantidade > 0)) f.push("quantidade");
      if (!(I.pu > 0)) f.push("preço unitário");
      if (!(I.pt > 0)) f.push("total");
      if (f.length) falta.push("item " + I.numero + " sem " + f.join(", "));
    });
    add("Planilha com descrição, unidade, quantidade, preço unitário e total", falta.length ? "reprovado" : "ok",
      falta.length ? lista(falta) : d.itens.length + " itens completos.");

    /* MO/MAT/EQ: só "ok" se NENHUM item ficou em OUTROS. Sobra = não conferido (diz quantos itens e que % do custo); tudo em OUTROS = reprova. */
    var ci = d.custoItens, cT = ci ? ci.tot : null;
    /* Seção "Custos por item" DESLIGADA na escolha da proposta: o item 7.20 do edital pede custo de material, mão de obra e equipamento por item.
       Só avisa (não conferido, sem bloquear): quem gera decide se o edital dele exige. */
    if (d.secoesOff && d.secoesOff.custosItem === false) {
      add("Custos de material, mão de obra e equipamento (item 7.20)", "nao_conferido", "A seção \"Custos por item\" está desligada nesta proposta. O item 7.20 do edital pede o custo de material, mão de obra e equipamento por item: confira se o seu edital exige e ligue a seção se for o caso.");
    }
    if (!ci) add("Custos de material, mão de obra e equipamento", "reprovado", "Seção de custos por item ausente.");
    else {
      var fecha = Math.abs(arr(cT.MAT + cT.MO + cT.EQ + cT.OUTROS, 2) - arr(tot.semBdi, 2)) < 0.005 && Math.abs(cT.pt - arr(d.valor, 2)) < 0.005;
      var emOutros = ci.linhas.filter(function (L) { return L.OUTROS > 0.005; });
      var pctOutros = tot.semBdi > 0 ? cT.OUTROS / tot.semBdi * 100 : 0;
      /* "ok" quando TODOS os itens têm composição e as colunas fecham, MESMO com parcela em "outros" de serviço (ex.: limpeza de fossa) ou
         de composição auxiliar sem repartição: o detalhe diz quanto e por quê. Item sem composição continua "não conferido". */
      var semCompL = ci.linhas.filter(function (L) { return L.semComposicao; });
      var auxOut = 0, servOut = 0, nAuxOut = 0, nServOut = 0;
      emOutros.forEach(function (L) {
        if (L.semComposicao || !L.doOrgao) return;
        var a = Math.min(L.auxOutros || 0, L.OUTROS), sv = arr(L.OUTROS - a, 2);
        if (a > 0.005) { auxOut += a; nAuxOut++; }
        if (sv > 0.005) { servOut += sv; nServOut++; }
      });
      /* O VERDE tem condição dupla (revisão de 09/11/2026): TODOS os itens são composição do ÓRGÃO (composicaoOrgao) e o que ficou em "outros"
         (serviço + auxiliar sem repartição) é no máximo 2% do custo direto. Item com composição própria (sem composicaoOrgao) e custo em "outros"
         nunca é verde: nada garante que "outros" seja serviço que o órgão publica como um valor só. */
      /* 20/11/2026: a folga de 2% exige que os itens EM "outros" sejam composição do órgão (item próprio sem composição, já
         repartido — ex.: administração local como mão de obra —, não derruba o verde) */
      var todosOrgao = ci.linhas.length > 0 && emOutros.every(function (L) { return L.doOrgao; });
      var outrosTot = arr(auxOut + servOut, 2), pctOut = tot.semBdi > 0 ? outrosTot / tot.semBdi * 100 : 0;
      var foraOrgaoOutros = ci.linhas.filter(function (L) { return !L.doOrgao && L.OUTROS > 0.005 && !L.semComposicao; });
      var estCat = (!fecha || ci.todosOutros) ? "reprovado"
        : ((semCompL.length || (ci.compDif && ci.compDif.n)) ? "nao_conferido"
          : (!emOutros.length ? "ok" : ((todosOrgao && pctOut <= 2 + 1e-9) ? "ok" : "nao_conferido")));
      add("Custos de material, mão de obra e equipamento", estCat,
        "Seção \"Custos por item\": material " + R(cT.MAT) + "; mão de obra " + R(cT.MO) + "; equipamento " + R(cT.EQ) + "; outros " + R(cT.OUTROS) +
          (ci.porProporcao ? ". " + ci.porProporcao + " de " + ci.linhas.length + " item(ns) sem composição no pacote repartidos pela proporção da base " + ci.fonteProporcao + " do mesmo código" : "") +
          (ci.compDif && ci.compDif.n ? ". " + ci.compDif.n + " deles pela SINAPI " + ci.compDif.base + ", e o órgão usa " + ci.compDif.orgao + ": a proporção pode diferir, conferir" : "") +
          (ci.semComposicao ? ". " + ci.semComposicao + " de " + ci.linhas.length + " item(ns) sem composição no pacote (custo inteiro em \"outros\")" : "") +
          (ci.todosOutros ? ". Todos os itens caíram em \"outros\": não há custo por categoria" : "") +
          (estCat !== "reprovado" && (nAuxOut || nServOut) ? ". Nos itens COM composição, o que ficou em \"outros\" (" + R(arr(auxOut + servOut, 2)) + "): " +
            (nServOut ? R(arr(servOut, 2)) + " de serviço contratado (" + nServOut + " item(ns), a composição do órgão traz o serviço como um valor só)" : "") +
            (nServOut && nAuxOut ? " e " : "") +
            (nAuxOut ? R(arr(auxOut, 2)) + " de composição auxiliar sem repartição (" + nAuxOut + " item(ns); sem o analítico da MESMA UF carregado. Competência diferente é apontada, e o regime (onerado ou não) não é conferido)" : "") +
            (nServOut || nAuxOut ? "; " + P(pctOut) + " do custo direto, e o verde vale até 2%" : "") : "") +
          (foraOrgaoOutros.length ? ". " + foraOrgaoOutros.length + " item(ns) com composição própria (sem composição do órgão) têm custo em \"outros\": nada garante que seja serviço publicado como valor único" : "") +
          (!todosOrgao && ci.linhas.length ? ". Nem todos os itens vêm da composição do órgão" : "") +
          (estCat === "nao_conferido" ? ". " + emOutros.length + " de " + ci.linhas.length + " item(ns) ficaram com custo em \"outros\" (" + P(pctOutros) + " do custo direto): conferir a composição desses itens. Itens em outros (número, código, fonte, valor): " + lista(emOutros.map(function (L) { return L.numero + ", " + (L.codigo || "sem código") + ", " + (L.fonte || "sem fonte") + ", " + R(L.OUTROS); }), 30) : "") +
          (!fecha ? ". As colunas não fecham com o custo direto e o preço da proposta" : "") + ".");
    }

    var indiretos = arr(tot.comBdi - tot.semBdi, 2);
    add("Custos diretos, indiretos e BDI", (tot.semBdi > 0 && tot.comBdi >= tot.semBdi) ? "ok" : "reprovado",
      "Direto " + R(tot.semBdi) + "; indiretos (BDI) " + R(indiretos) + "; BDI do orçamento " + P(d.bdiPct) + ".");

    add("Soma dos itens igual ao preço global da proposta", Math.abs(arr(tot.comBdi, 2) - arr(d.valor, 2)) < 0.005 ? "ok" : "reprovado",
      "Itens " + R(tot.comBdi) + "; proposta " + R(d.valor) + ".");

    var acima = [], comRef = 0;
    d.itens.forEach(function (I) { if (I.refMax > 0) { comRef++; if (I.pu > I.refMax + 0.005) acima.push("item " + I.numero + " (" + R(I.pu) + " > " + R(I.refMax) + ")"); } });
    if (!comRef) add("Nenhum item acima do preço unitário máximo do órgão", "nao_conferido", "Nenhum item tem preço unitário de referência do órgão: não há com o que comparar.");
    else add("Nenhum item acima do preço unitário máximo do órgão", acima.length ? "reprovado" : "ok",
      acima.length ? acima.length + " item(ns) acima: " + lista(acima, 10) : comRef + " de " + d.itens.length + " itens conferidos contra o máximo do órgão; nenhum acima (os " + (d.itens.length - comRef) + " sem referência não entram).");

    var vm = lic && lic.valorEstimado > 0 ? lic.valorEstimado : (d.valorMaximo || 0);
    if (vm > 0) add("Total não acima do máximo global", d.valor <= vm + 0.005 ? "ok" : "reprovado", "Proposta " + R(d.valor) + "; máximo " + R(vm) + ".");
    else add("Total não acima do máximo global", "nao_conferido", "O pacote não informa máximo global: não há com o que comparar.");

    if (!(d.bdi && d.bdi.ok)) add("Composição do BDI", "reprovado", "Composição do BDI não informada.");
    else if (d.bdi.incoerente) add("Composição do BDI", "reprovado", d.bdi.msgIncoerente);
    else if (d.bdi.calculado == null) add("Composição do BDI", "nao_conferido", "Composição presente (" + d.bdi.grupos.length + " grupos), mas não consegui recalcular o BDI a partir das linhas para comparar com " + P(d.bdiPct) + ".");
    else add("Composição do BDI", "ok", "Composição presente (" + d.bdi.grupos.length + " grupos); dá " + P(d.bdi.calculado) + (d.bdi.impresso != null && Math.abs(d.bdi.impresso - d.bdi.calculado) > 0.005 ? " (o órgão imprime " + P(d.bdi.impresso) + ")" : "") + ", a proposta usa " + P(d.bdiPct) + ".");

    var en = d.enc;
    if (!(en && en.ok)) add("Composição dos encargos sociais", "reprovado", en && en.pendTexto ? en.pendTexto : "Encargos não informados.");
    else if (en.porBase && en.porBase.length) {
      var nNLb = 0;
      if (en.totaisOrgao && en.totaisOrgao.diverge) { add("Composição dos encargos sociais", "reprovado", "Os totais publicados pelo órgão diferem da tabela usada."); }
      else { en.porBase.forEach(function (pe) { (pe.grupos || []).forEach(function (g) { g.linhas.forEach(function (l) { if (l.mensalistaNL || l.horistaNL) nNLb++; }); }); });
      if (nNLb) add("Composição dos encargos sociais", "nao_conferido", "Tabelas por base presentes; " + nNLb + " linha(s) com valor não lido (saem como PENDÊNCIA).");
      else add("Composição dos encargos sociais", "ok", "Uma tabela oficial por base (" + en.porBase.map(function (pe) { return pe.rotuloBase; }).join(", ") + "), regime " + (en.desonerado ? "desonerado" : "não desonerado") + " confirmado.");
      }
    }
    else {
      var nNL = 0; en.grupos.forEach(function (g) { g.linhas.forEach(function (l) { if (l.mensalistaNL || l.horistaNL) nNL++; }); });
      if (en.totaisOrgao && en.totaisOrgao.diverge) add("Composição dos encargos sociais", "reprovado", "Os totais publicados pelo órgão diferem da tabela usada.");
      else if (!en.regimeSabido) add("Composição dos encargos sociais", "nao_conferido", "Tabela por grupo presente, mas o regime (desonerado ou não) não foi confirmado: conferir qual tabela vale.");
      else if (nNL) add("Composição dos encargos sociais", "nao_conferido", "Tabela por grupo presente; " + nNL + " linha(s) com valor não lido (saem como PENDÊNCIA).");
      else add("Composição dos encargos sociais", "ok", "Tabela por grupo presente, regime " + (en.desonerado ? "desonerado" : "não desonerado") + " confirmado.");
    }

    var oi = d.objetoInfo;
    if (oi) {
      if (oi.invalido) add("Objeto", "reprovado", "O objeto ficou [PREENCHER: objeto]" + (d.cartaDoEdital ? " no cabeçalho dos documentos" : " na carta") + ": " + oi.motivo + ". O pacote não trouxe o objeto do edital.");
      else if (oi.origem === "edital" || oi.origem === "opcoes") add("Objeto", "ok", "Objeto " + (oi.origem === "edital" ? "lido do edital" : "informado") + ": " + oi.texto.slice(0, 160) + (oi.texto.length > 160 ? "…" : ""));
      else add("Objeto", "nao_conferido", "O pacote não trouxe o objeto do edital; " + (d.cartaDoEdital ? "o cabeçalho dos documentos usa o nome " : "a carta usa o nome ") + (oi.origem === "obra" ? "da obra" : "") + " do orçamento (" + oi.texto.slice(0, 120) + "). " + (oi.comparou ? "Não é o nome do órgão, mas confira com o edital." : "Sem o nome do órgão para comparar: confira com o edital."));
    }
    if (d.validadeEdital) add("Validade", "ok", (d.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + d.cab.validade + ", a validade exigida no edital" + (d.cab.validadeInicio ? " (" + d.cab.validadeInicio + ")" : "") + ".");
    else add("Validade", "nao_conferido", "Validade do edital não conferida: o pacote não trouxe a validade exigida no edital; confira. " + (d.cab && d.cab.validade ? (d.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + d.cab.validade + " (do orçamento)." : (d.cartaDoEdital ? "A validade não está no orçamento." : "A carta sai com [PREENCHER: validade da proposta].")));

    /* prazo: a carta usa o prazo em dias lido do edital; o texto do orçamento não manda */
    if (!d.prazoDias) add("Prazo de execução da carta", "nao_conferido", "O edital não trouxe o prazo em dias; " + (d.cartaDoEdital ? "vale o texto do orçamento (" : "a carta usa o texto do orçamento (") + (d.cab && d.cab.prazo ? d.cab.prazo : "sem prazo") + ").");
    else if (d.prazoDiverge) add("Prazo de execução da carta", "reprovado", (d.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + d.cab.prazo + " (edital), e o orçamento diz \"" + d.prazoTexto + "\"" + (d.prazoDiasTexto != null ? " (" + d.prazoDiasTexto + " dias)" : " (não convertido em dias)") + ".");
    else add("Prazo de execução da carta", "ok", (d.cartaDoEdital ? "O orçamento usa " : "A carta usa ") + d.cab.prazo + ", o prazo lido do edital" + (d.prazoTexto ? " (o texto do orçamento concorda)" : "") + ".");

    var cr = d.crono;
    if (!cr) add("Cronograma compatível com o prazo", "reprovado", d.cronoSemPrazo ? "Sem cronograma e sem o prazo de execução." : "Cronograma ausente ou incompleto.");
    else {
      var esperado = d.prazoDias ? Math.ceil(d.prazoDias / 30) : 0;
      var okc = Math.abs(cr.total - d.valor) < 0.005 && (!esperado || cr.nMeses === esperado);
      add("Cronograma compatível com o prazo", !okc ? "reprovado" : (esperado ? "ok" : "nao_conferido"), cr.nMeses + " mês(es)" + (d.prazoDias ? " para o prazo de " + d.prazoDias + " dias" : " (prazo do edital não informado: não deu para conferir o número de meses)") +
        "; total " + R(cr.total) + (cr.elaborado ? "; elaborado pelo sistema, conferir." : "."));
    }
    return out;
  }

  /* soma de cada seção contra `totalProposta` — nenhuma pode divergir de um centavo */
  function conferirValores(d) {
    var dv = [], v = d.valor;
    function conf(rot, x) { if (Math.abs(arr(x, 2) - v) > 0.005) dv.push(rot + " " + R(x) + " ≠ total da proposta " + R(v)); }
    conf("soma dos itens da planilha", d.tot.comBdi);
    var sE = 0; d.etapas.forEach(function (E) { sE += E.comBdi; }); conf("soma das etapas", sE);
    var sC = 0; d.curva.forEach(function (c) { sC += c.pt; }); conf("curva ABC", sC);
    if (d.crono) conf("cronograma", d.crono.total);
    if (d.custoItens) {
      conf("preço total na seção de custos por item", d.custoItens.tot.pt);
      if (Math.abs(d.custoItens.tot.ct - arr(d.tot.semBdi, 2)) > 0.005) dv.push("custo direto na seção de custos por item " + R(d.custoItens.tot.ct) + " ≠ custo direto da planilha " + R(d.tot.semBdi));
      var sc4 = arr(d.custoItens.tot.MAT + d.custoItens.tot.MO + d.custoItens.tot.EQ + d.custoItens.tot.OUTROS, 2);
      if (Math.abs(sc4 - d.custoItens.tot.ct) > 0.005) dv.push("material + mão de obra + equipamento + outros " + R(sc4) + " ≠ custo direto " + R(d.custoItens.tot.ct));
      /* o Resumo por etapa e a seção de custos por item têm de fechar CATEGORIA por categoria */
      var rotCat = { MO: "mão de obra", MAT: "material", EQ: "equipamento", OUTROS: "outros" };
      CATS.forEach(function (c) {
        var sEt = 0; d.etapas.forEach(function (E) { sEt += E.cat[c]; });
        if (Math.abs(arr(sEt, 2) - d.custoItens.tot[c]) > 0.005) dv.push("Resumo por etapa (" + rotCat[c] + ") " + R(sEt) + " ≠ custos por item (" + rotCat[c] + ") " + R(d.custoItens.tot[c]));
        if (Math.abs(d.tot.cat[c] - d.custoItens.tot[c]) > 0.005) dv.push("total do Resumo (" + rotCat[c] + ") " + R(d.tot.cat[c]) + " ≠ custos por item (" + rotCat[c] + ") " + R(d.custoItens.tot[c]));
      });
    }
    return dv;
  }

  /* pendências ANTES de gerar (para o aviso do botão) */
  function pendencias(orc, empresa, opcoes) {
    var r = montar(orc, empresa, opcoes);
    if (!r.ok) return { ok: false, erro: r.erro, preencher: [], conferencia: [], dados: [] };
    return { ok: true, dados_: r.dados, preencher: r.pendencias.preencher, conferencia: r.pendencias.conferencia, dados: r.pendencias.dados, licitante: r.pendencias.licitante || [],
      total: r.pendencias.preencher.length + r.pendencias.conferencia.length + r.pendencias.dados.length + (r.pendencias.licitante || []).length };
  }

  /* =====================================================================
   * HTML
   * ===================================================================== */
  var CSS = [
    "@page ld{size:A4;margin:0}",
    ".ld-raiz{font-family:Arial,Helvetica,sans-serif;color:#111;font-size:8.5pt;line-height:1.28;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
    ".ld-raiz.rel-doc{width:auto;max-width:none;padding:0;box-shadow:none;background:transparent;margin:0;font-size:8.5pt}",
    ".ld-raiz *{box-sizing:border-box}",
    ".ld-fonte{display:none}",
    ".ld-pg{page:ld;position:relative;width:210mm;height:297mm;overflow:hidden;background:#fff;margin:0 auto 10px;page-break-after:always;break-after:page;box-shadow:0 2px 14px rgba(0,0,0,.35)}",
    ".ld-pg:last-child{page-break-after:auto;break-after:auto}",
    ".ld-wm{position:absolute;left:50%;top:50%;width:115mm;height:115mm;margin:-57mm 0 0 -57mm;object-fit:contain;opacity:.15;z-index:0}",
    /* ⚠ O CABEÇALHO NUNCA CORTA. Antes a altura era fixa (26 mm) com overflow:hidden: objeto longo perdia OBRA:/DATA: pela metade.
       paginar() mede o .ld-id de verdade e grava --ld-hd-h / --ld-corpo-top na raiz; todas as páginas usam a mesma altura. */
    ".ld-hd{position:absolute;left:12mm;right:12mm;top:var(--ld-hd-top,8mm);height:var(--ld-hd-h,26mm);display:flex;align-items:center;justify-content:space-between;z-index:2}",
    ".ld-id{font-size:7.4pt;line-height:1.3;max-width:132mm}.ld-id b{font-weight:700}",
    ".ld-id-peq .ld-id{font-size:7pt}",
    ".ld-logo{max-height:23mm;max-width:46mm;object-fit:contain}",
    ".ld-logo-bg{width:46mm;height:23mm;background-repeat:no-repeat;background-size:contain;background-position:right center}",
    ".ld-hd.big .ld-logo-bg{width:70mm;height:36mm;background-position:center}",
    ".ld-wm-bg{background-repeat:no-repeat;background-size:contain;background-position:center}",
    ".ld-hd.big{top:6mm;height:38mm;justify-content:center}.ld-hd.big .ld-logo{max-height:36mm;max-width:70mm}",
    ".ld-corpo{position:absolute;left:12mm;right:12mm;top:var(--ld-corpo-top,36mm);bottom:38mm;overflow:hidden;z-index:2}",
    /* a carta também leva o cabeçalho de identificação (REF., CIDADE, Data de Abertura, OBJETO): no modelo da Arcturo ele abre TODAS as páginas, a 1ª inclusive */
    ".ld-pg[data-t=cartaA] .ld-corpo,.ld-pg[data-t=cartaB] .ld-corpo{bottom:22mm}",
    ".ld-ass{position:absolute;left:12mm;right:12mm;bottom:15mm;height:22mm;display:flex;gap:14mm;align-items:flex-end;justify-content:center;z-index:2;font-size:7.4pt;text-align:center}",
    ".ld-ass div{flex:1;border-top:.7pt solid #222;padding-top:1mm}",
    ".ld-ass b{display:block}",
    ".ld-pg[data-t=cartaA] .ld-ass,.ld-pg[data-t=cartaB] .ld-ass{display:none}",
    /* PAPEL TIMBRADO DE PÁGINA INTEIRA (.ld-tp na raiz): a imagem é o fundo de cada folha; sem marca d'água, logo nem cabeçalho grande.
       --tp-top / --tp-base (mm) = o que o papel ocupa em cima e embaixo; --ld-id-w = largura da identificação à esquerda da logo. */
    ".ld-tp .ld-tpbg{position:absolute;left:0;top:0;right:0;bottom:0;background-repeat:no-repeat;background-size:100% 100%;z-index:0}",
    ".ld-tp .ld-hd{right:auto;width:var(--ld-id-w,186mm);display:block}",
    ".ld-tp .ld-id{max-width:none;width:100%}",
    ".ld-tp .ld-corpo{bottom:calc(var(--tp-base,27mm) + 31mm)}",
    ".ld-tp .ld-pg[data-t=cartaA] .ld-corpo,.ld-tp .ld-pg[data-t=cartaB] .ld-corpo{bottom:calc(var(--tp-base,27mm) + 9mm)}",
    ".ld-tp .ld-ass{bottom:calc(var(--tp-base,27mm) + 7mm);height:22mm}",
    ".ld-tp .ld-rod{bottom:calc(var(--tp-base,27mm) + 1.5mm);height:5mm;border-top:0;padding-top:0;justify-content:flex-end}",
    ".ld-rod{position:absolute;left:12mm;right:12mm;bottom:5mm;height:9mm;display:flex;justify-content:space-between;align-items:flex-end;font-size:6.4pt;line-height:1.3;z-index:2;border-top:.5pt solid #bbb;padding-top:1mm}",
    ".ld-rod .pag{white-space:nowrap;font-size:7pt}",
    ".ld-tit{font-size:12.5pt;font-weight:700;text-align:center;margin:2mm 0 3mm;text-transform:uppercase}",
    ".ld-sub{font-size:8pt;margin:0 0 2.5mm;text-align:justify}",
    ".ld-p{margin:0 0 2.4mm;text-align:justify;font-size:9pt;line-height:1.32}",
    ".ld-d{margin:0 0 1.2mm 5mm;text-indent:-5mm;padding-left:5mm;text-align:justify;font-size:9pt;line-height:1.3}",
    ".ld-dados{font-size:8.6pt;margin:0 0 1.2mm;line-height:1.32}",
    ".ld-t{width:100%;border-collapse:collapse;font-size:7.3pt;table-layout:fixed}",
    ".ld-t th{background:#d9d9d9;border:.5pt solid #777;padding:1mm 1mm;font-weight:700;text-align:center}",
    ".ld-t td{border:.5pt solid #888;padding:.7mm 1.1mm;vertical-align:middle;word-wrap:break-word;overflow-wrap:anywhere}",
    ".ld-cron td{padding:.35mm .6mm}.ld-cron th{padding:.6mm .4mm}",
    ".ld-t td.n{text-align:right;white-space:nowrap}.ld-t td.c{text-align:center}",
    ".ld-t tr.et td{background:#ececec;font-weight:700}",
    ".ld-t tr.tt td{background:#d9d9d9;font-weight:700}",
    ".ld-t tr.gr td{background:#f0f0f0;font-weight:700}",
    ".ld-ext{text-align:center;font-style:italic;margin:3mm 0;font-size:8.5pt}",
    ".ld-it{margin:0 0 4mm;page-break-inside:avoid}",
    ".ld-itt{font-weight:700;font-size:8.2pt;margin:0 0 1mm}",
    ".ld-itv{font-size:7.6pt;margin:0 0 0;text-align:right}.ld-itv b{display:inline-block;min-width:34mm;text-align:right}",
    ".ld-p0{color:#c00000;font-weight:700}",
    ".ld-pend{border:1px solid #c00000;color:#c00000;padding:3mm;font-weight:700;font-size:9pt;margin:3mm 0}",
    ".ld-nota{font-size:7.2pt;color:#444;margin:1.5mm 0}",
    ".ld-cab-q{font-weight:700;background:#ececec}",
    "@media print{.ld-pg{box-shadow:none;margin:0}.ld-raiz.rel-doc{margin:0}}"
  ].join("\n");

  /* campo que falta: vermelho. Campo presente: texto. */
  function campo(v, rotulo) {
    v = s(v);
    return v ? esc(v) : '<span class="ld-p0">[PREENCHER: ' + esc(rotulo) + ']</span>';
  }

  /* Registro do responsável técnico. Na empresa DO CERTAME imprime o que o cadastro trouxe, como veio (sem "CREA:" fixo: pode ser
     CAU ou outro conselho); se o texto não diz CREA nem CAU, sai como "Registro: ...". Fora do certame, como sempre foi. */
  function rtRegistro(e) {
    if (!e.certame) return 'CREA: ' + campo(e.rtCrea, "CREA do responsável técnico");
    var v = s(e.rtCrea);
    if (!v) return '<span class="ld-p0">[PREENCHER: registro (CREA/CAU) do responsável técnico]</span>';
    return /(^|[^A-Za-z])(CREA|CAU)([^A-Za-z]|$)/i.test(v) ? esc(v) : 'Registro: ' + esc(v);
  }

  function subst(texto, vars) {
    return texto.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  function tdN(v) { return '<td class="n">' + v + '</td>'; }
  function tdC(v) { return '<td class="c">' + v + '</td>'; }
  function td(v) { return '<td>' + v + '</td>'; }
  /* número do item (3.8.2.16) NUNCA quebra: partido em duas linhas ("3.7.1" / "0") cria um item que não existe */
  function tdI(v) { return '<td style="white-space:nowrap">' + v + '</td>'; }

  function secCarta(d) {
    var e = d.emp, cb = d.cab, h = "";
    var vars = {
      cidade: esc(cb.cidade), edital: esc(cb.edital), objeto: cb.objeto ? esc(cb.objeto) : '<span class="ld-p0">[PREENCHER: objeto]</span>',
      contagem: cb.validadeInicio ? esc(cb.validadeInicio) : "a contar da data de sua entrega",
      valor: '<b>' + esc(R(d.valor)) + ' (' + esc(d.valorExtenso) + ')</b>',
      valorExtenso: esc(d.valorExtenso), prazo: cb.prazo ? esc(cb.prazo) : '<span class="ld-p0">[PREENCHER: prazo de execução]</span>',
      validade: cb.validade ? esc(cb.validade) : '<span class="ld-p0">[PREENCHER: validade da proposta]</span>',
      inicio: esc(cb.prazoInicio)
    };
    h += '<div class="ld-tit">Proposta de Preços</div>';
    var anon = e.semIdentificacao === true;
    h += '<p class="ld-p">' + (anon ? esc(cb.dataCurta) : campo(e.cidade, "cidade da empresa") + ', ' + esc(cb.dataCurta)) + '.</p>';
    h += '<p class="ld-p" style="margin-bottom:1mm"><b>À<br>Comissão Permanente de Licitação<br>' + (cb.orgao ? esc(cb.orgao) + '<br>' : '') + vars.cidade + '<br>REF.: ' + vars.edital + '<br>Objeto: ' + vars.objeto + '</b></p>';
    h += '<p class="ld-p">Prezados Senhores,</p>';
    h += '<p class="ld-p">' + subst('Apresentamos a V. Sas. Nossa proposta para execução dos serviços objeto do Edital do certame em epígrafe, pelo valor global de {valor}, com prazo de execução de {prazo}, contados a partir da emissão da Ordem de Serviço pela CONTRATANTE.', vars) + '</p>';
    h += '<p class="ld-p">Concordamos integralmente e sem qualquer restrição com as condições desta licitação em referência, bem assim com as condições de contratação, estabelecidas na minuta do contrato que nos foi fornecida com o edital, e que nos submetemos às disposições regulamentares e legais sobre esta licitação, especialmente a Lei Federal nº 14.133 de 2021 e suas posteriores alterações.</p>';
    h += '<p class="ld-p">Comprometemo-nos a nos manifestarmos acerca da concordância da prorrogação e revalidação da proposta, caso seja necessário, antes de 10 (dez) dias do vencimento da mesma, por igual e sucessivo período, cientes que a falta de manifestação nos libera, excluindo-nos deste certame licitatório.</p>';
    if (!anon) h += '<p class="ld-p">Caso nos seja adjudicado o objeto da presente licitação, nos comprometemos a assinar o Contrato no prazo determinado no documento de convocação, indicando para esse fim o(a) Sr.(a) ' + campo(e.socioNome, "nome do sócio administrador") + ', portador(a) da Carteira de Identidade nº ' + campo(e.socioRg, "identidade e órgão expedidor do sócio") + ' e CPF nº ' + campo(e.socioCpf, "CPF do sócio") + ', como representante legal desta empresa.</p>';
    h += '<p class="ld-p">' + subst('Informamos que o prazo de validade da nossa proposta é de {validade}, {contagem}.', vars) + '</p>';
    h += '<p class="ld-p">Declaramos que:</p>';
    var decl = [
      "Temos conhecimento dos locais e das condições de execução da obra.",
      "Nos preços contidos na proposta escrita e naqueles que, porventura, vierem a ser ofertados por meios de lances verbais estão incluídos todos os custos e despesas, tais como: impostos, taxas, fretes e outros.",
      "Estamos de pleno acordo com todas as condições estabelecidas no Edital da Licitação e seus anexos.",
      "Na execução da obra observaremos, rigorosamente, as especificações das normas técnicas brasileiras, bem assim as recomendações e instruções da fiscalização do órgão promotor desta licitação, assumindo, desde já, a integral e exclusiva responsabilidade pela perfeita realização dos trabalhos.",
      "Estão contidas todas as despesas necessárias para a execução dos serviços, tais como:" +
        '<ul style="margin:.8mm 0 .8mm 6mm;padding:0"><li>Materiais, equipamentos e mão de obra;</li><li>Carga, transporte, descarga e montagem;</li><li>Salários, encargos sociais, trabalhistas, previdenciários e outros;</li><li>Tributos, taxas e tarifas, emolumentos, licenças, alvarás, multas e/ou quaisquer infrações;</li><li>Seguros em geral, bem como encargos decorrentes de fenômenos da natureza, da infortunística e de responsabilidade civil para quaisquer danos e prejuízos causados a Contratante e/ou a terceiros, gerados direta ou indiretamente pela execução das obras e/ou serviços.</li></ul>',
      "Nossas propostas econômicas compreendem a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega das propostas.",
      "Não empregamos menor de 18 (dezoito) anos em trabalho noturno, perigoso ou insalubre, nem menor de 16 (dezesseis) anos, salvo na condição de aprendiz, a partir dos 14 (quatorze) anos.",
      "Não possuímos em nossa cadeia produtiva empregados executando trabalho degradante ou forçado.",
      "Cumprimos a reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social, prevista no art. 93 da Lei nº 8.213/1991."
    ];
    decl.forEach(function (t, k) { h += '<p class="ld-d">' + String.fromCharCode(97 + k) + ")&nbsp;&nbsp;" + t + '</p>'; });
    if (!anon) {
    h += '<p class="ld-dados" style="margin-top:2.5mm"><b>Razão social:</b> ' + campo(e.nome, "razão social") + '</p>';
    h += '<p class="ld-dados"><b>CNPJ Nº:</b> ' + campo(e.cnpj, "CNPJ") + '</p>';
    h += '<p class="ld-dados"><b>Inscrição municipal:</b> ' + campo(e.inscricaoMunicipal, "inscrição municipal") + '</p>';
    h += '<p class="ld-dados"><b>Endereço:</b> ' + campo(e.endereco, "endereço") + '</p>';
    h += '<p class="ld-dados"><b>Fone:</b> ' + campo(e.telefone, "telefone") + ' . <b>E-mail:</b> ' + campo(e.email, "e-mail") + '</p>';
    h += '<p class="ld-dados"><b>Dados Bancários:</b> Banco ' + campo(e.banco, "banco") + ', Agência nº ' + campo(e.agencia, "agência") +
      ', Conta Corrente nº ' + campo(e.conta, "conta corrente") + ', em nome de ' + campo(e.nome, "razão social") + ', CNPJ nº ' + campo(e.cnpj, "CNPJ") + '</p>';
    }
    h += '<p class="ld-p" style="margin-top:2.5mm">' + subst('Finalizando, declaramos que assumimos inteira responsabilidade pela execução dos serviços objeto deste Edital e que serão executados conforme exigência editalícia e contratual' + (cb.prazoInicio ? ', e que serão iniciados dentro do prazo de até {inicio}' + (/[a-z]{3}/i.test(cb.prazoInicio.replace(/\([^)]*\)/g, "")) ? '' : ' dias consecutivos') + ', contados a partir da data de recebimento da Ordem de Serviço' : ', e que serão iniciados no prazo estabelecido no Edital, contado a partir do recebimento da Ordem de Serviço') + '.', vars) + '</p>';
    if (!anon) h += '<div style="display:flex;gap:14mm;margin-top:9mm;text-align:center;font-size:8.4pt">' +
      '<div style="flex:1;border-top:.7pt solid #222;padding-top:1mm"><b>' + campo(e.nome, "razão social") + '</b><br>' + campo(e.socioNome, "nome do sócio administrador") + '<br>' + campo(e.socioCargo, "cargo do sócio") + '</div>' +
      '<div style="flex:1;border-top:.7pt solid #222;padding-top:1mm"><b>' + campo(e.rtNome, "nome do responsável técnico") + '</b><br>Responsável Técnico<br>' + rtRegistro(e) + '</div></div>';
    return '<section class="ld-sec" data-tipo="carta" data-titulo="Carta proposta">' + h + '</section>';
  }

  /* "VALOR BDI TOTAL" e "VALOR ORÇAMENTO" (sem BDI) que o modelo da Arcturo imprime acima do valor total, na planilha e no resumo */
  function linhasTotais(d) {
    return '<p class="ld-p" style="margin:3mm 0 0;text-align:right">VALOR BDI TOTAL: <b>' + esc(R(d.tot.comBdi - d.tot.semBdi)) + '</b></p>' +
      '<p class="ld-p" style="margin:0;text-align:right">VALOR ORÇAMENTO: <b>' + esc(R(d.tot.semBdi)) + '</b></p>';
  }
  /* fontes e data-base como no modelo: só o que o edital/pacote traz (bases exigidas e data-base); sem isso, as fontes dos itens da planilha */
  function notaFontes(d) {
    var f = d.fontesTxt, t = "";
    if (f) t += 'Fontes utilizadas para composições e cotação de preços: ' + esc(f) + '. ';
    if (d.dataBase) t += 'Data-base: ' + esc(d.dataBase) + '. ';
    return t + 'BDI: ' + esc(P(d.bdiPct)) + '.';
  }

  function secResumo(d) {
    var h = '<div class="ld-tit">Resumo do Orçamento</div>';
    var t = '<table class="ld-t ld-split"><colgroup><col style="width:7mm"><col style="width:36mm"><col style="width:21mm"><col style="width:21mm"><col style="width:22mm"><col style="width:16mm"><col style="width:23mm"><col style="width:12mm"></colgroup>' +
      '<thead><tr><th rowspan="2">ITEM</th><th rowspan="2">DESCRIÇÃO</th><th colspan="4">CUSTO DIRETO (R$)</th><th rowspan="2">PREÇO TOTAL (R$)</th><th rowspan="2">%</th></tr>' +
      '<tr><th>MÃO DE OBRA</th><th>MATERIAL</th><th>EQUIPAMENTO</th><th>OUTROS</th></tr></thead><tbody>';
    d.etapas.forEach(function (E) {
      t += '<tr>' + tdC(esc(E.codigo)) + td(esc(E.nome)) + tdN(R(E.cat.MO)) + tdN(R(E.cat.MAT)) + tdN(R(E.cat.EQ)) + tdN(R(E.cat.OUTROS)) + tdN(R(E.comBdi)) +
        tdN(P(d.tot.comBdi > 0 ? E.comBdi / d.tot.comBdi * 100 : 0)) + '</tr>';
    });
    t += '<tr class="tt"><td></td><td>TOTAL:</td>' + tdN(R(d.tot.cat.MO)) + tdN(R(d.tot.cat.MAT)) + tdN(R(d.tot.cat.EQ)) + tdN(R(d.tot.cat.OUTROS)) + tdN(R(d.tot.comBdi)) + tdN("100,00%") + '</tr></tbody></table>';
    h += t + linhasTotais(d);
    h += '<p class="ld-p" style="margin-top:3mm;text-align:right"><b>VALOR TOTAL: ' + esc(R(d.valor)) + '</b></p>';
    h += '<p class="ld-ext">' + esc(cap(d.valorExtenso)) + '</p>';
    var ciR = d.custoItens || {}, nPropR = ciR.porProporcao || 0, nDifR = (ciR.compDif && ciR.compDif.n) || 0;
    var nota = "Custo direto da planilha repartido por categoria, na proporção de cada composição" +
      (nPropR ? "; nos " + nPropR + " item(ns) sem composição no pacote, na proporção da composição do mesmo código na " + s(ciR.fonteProporcao) + (nDifR ? " (competência diferente da usada pelo órgão, " + s(ciR.compDif.orgao) + ")" : "") : "") +
      ". O preço total é o da planilha (custo direto + BDI de " + P(d.bdiPct) + ").";
    h += '<p class="ld-nota">' + esc(nota) + '</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Resumo por etapa">' + h + '</section>';
  }

  function secSintetico(d) {
    var h = '<div class="ld-tit">Planilha Orçamentária</div>';
    var t = '<table class="ld-t ld-split"><colgroup><col style="width:13mm"><col style="width:13mm"><col style="width:38mm"><col style="width:14mm"><col style="width:9mm"><col style="width:16mm"><col style="width:17mm"><col style="width:17mm"><col style="width:19mm"><col style="width:20mm"></colgroup>' +
      '<thead><tr><th rowspan="2">ITEM</th><th rowspan="2">CÓDIGO</th><th rowspan="2">DESCRIÇÃO</th><th rowspan="2">FONTE</th><th rowspan="2">UNID.</th><th rowspan="2">QTD.</th><th colspan="2">VALOR UNITÁRIO R$</th><th colspan="2">PREÇO TOTAL R$</th></tr>' +
      '<tr><th>SEM BDI</th><th>COM BDI</th><th>SEM BDI</th><th>COM BDI</th></tr></thead><tbody>';
    d.etapas.forEach(function (E) {
      t += '<tr class="et kn"><td>' + esc(E.codigo) + '</td><td colspan="5">' + esc(E.nome) + '</td><td></td><td></td>' + tdN(R(E.semBdi)) + tdN(R(E.comBdi)) + '</tr>';
      E.itens.forEach(function (I) {
        t += '<tr>' + tdI(esc(I.numero)) + td(esc(I.codigo)) + td(esc(I.descricao)) + tdC(esc(I.fonte)) + tdC(esc(I.unidade)) + tdN(fmt(I.quantidade, 2)) +
          tdN(R(I.cu)) + tdN(R(I.pu)) + tdN(R(I.ct)) + tdN(R(I.pt)) + '</tr>';
      });
    });
    t += '<tr class="tt"><td colspan="8">VALOR TOTAL:</td>' + tdN(R(d.tot.semBdi)) + tdN(R(d.tot.comBdi)) + '</tr></tbody></table>';
    h += t + linhasTotais(d) + '<p class="ld-ext">' + esc(cap(d.valorExtenso)) + '</p>';
    h += '<p class="ld-nota">' + notaFontes(d) + '</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Planilha orçamentária">' + h + '</section>';
  }

  /* bloco analítico de UMA composição */
  function secCustosItem(d) {
    var h = '<div class="ld-tit">Custos por item: material, mão de obra e equipamento</div>';
    var t = '<table class="ld-t ld-split"><colgroup><col style="width:13mm"><col style="width:46mm"><col style="width:17mm"><col style="width:17mm"><col style="width:22mm"><col style="width:16mm"><col style="width:18mm"><col style="width:16mm"><col style="width:19mm"></colgroup>' +
      '<thead><tr><th>ITEM</th><th>DESCRIÇÃO</th><th>MATERIAL</th><th>MÃO DE OBRA</th><th>EQUIPAMENTO</th><th>OUTROS</th><th>CUSTO DIRETO</th><th>BDI</th><th>PREÇO TOTAL</th></tr></thead><tbody>';
    var porIdx = {};
    d.custoItens.linhas.forEach(function (L) { (porIdx[L.etapaIdx] = porIdx[L.etapaIdx] || []).push(L); });
    d.etapas.forEach(function (E) {
      t += '<tr class="et kn"><td>' + esc(E.codigo) + '</td><td colspan="8">' + esc(E.nome) + '</td></tr>';
      (porIdx[E.idx] || []).forEach(function (L) {
        t += '<tr>' + tdI(esc(L.numero)) + td(esc(L.descricao)) + tdN(fmt(L.MAT, 2)) + tdN(fmt(L.MO, 2)) + tdN(fmt(L.EQ, 2)) + tdN(fmt(L.OUTROS, 2)) + tdN(fmt(L.ct, 2)) + tdN(fmt(L.bdi, 2)) + tdN(fmt(L.pt, 2)) + '</tr>';
      });
    });
    var T = d.custoItens.tot;
    t += '<tr class="tt"><td colspan="2">TOTAL (R$):</td>' + tdN(fmt(T.MAT, 2)) + tdN(fmt(T.MO, 2)) + tdN(fmt(T.EQ, 2)) + tdN(fmt(T.OUTROS, 2)) + tdN(fmt(T.ct, 2)) + tdN(fmt(T.bdi, 2)) + tdN(fmt(T.pt, 2)) + '</tr></tbody></table>';
    var ciN = d.custoItens, nProp = ciN.porProporcao || 0, nDif = (ciN.compDif && ciN.compDif.n) || 0;
    h += t + '<p class="ld-nota">Custo direto de cada item repartido por categoria, na proporção da respectiva composição' +
      (nProp ? '; nos ' + nProp + ' item(ns) sem composição no pacote, na proporção da composição do mesmo código na ' + esc(ciN.fonteProporcao) + (nDif ? ' (' + nDif + ' deles de competência diferente da usada pelo órgão, ' + esc(ciN.compDif.orgao) + ')' : '') : '') +
      '; "Outros" reúne o que não é material, mão de obra nem equipamento (serviços e itens sem composição no pacote). BDI = preço total menos custo direto. As colunas somam o custo direto e o preço total da proposta.</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Custos por item">' + h + '</section>';
  }

  function usaTotalOrgao(d, I) {
    /* administração no formato do edital: o total do órgão é o MENSAL (2.165,75), não coeficiente x unitário da linha; o bloco comum usa coef x cu */
    if (I.formatoAdm) return false;
    /* CPU da base que fecha pelas linhas truncadas: os totais truncados somam o custo do item (com ou sem desconto) */
    if (I.daBaseTrunc) return !!(I.insumos && I.insumos.length) && I.insumos.every(function (x) { return x.ctOrg !== null && x.ctOrg !== undefined; });
    return !d.desconto && I.custoIgualOrgao !== false && !!(I.insumos && I.insumos.length) && I.insumos.every(function (x) { return x.ctOrg !== null && x.ctOrg !== undefined; });
  }
  function blocoComposicao(tit, insumos, valor, bdiPct, pu, qtdRot, qtd, nota, usaOrg, contRot) {
    var h = '<div class="ld-it"' + (contRot ? ' data-cont="' + esc(contRot) + '"' : '') + '><div class="ld-itt">' + esc(tit) + '</div>';
    if (!insumos || !insumos.length) {
      h += '<div class="ld-nota">Sem detalhamento na base de referência.</div>';
    } else {
      var ordem = [], seen = {};
      insumos.forEach(function (x) { if (!seen[x.cat]) { seen[x.cat] = []; ordem.push(x.cat); } seen[x.cat].push(x); });
      ordem.forEach(function (c) {
        h += '<table class="ld-t"><colgroup><col style="width:64mm"><col style="width:20mm"><col style="width:12mm"><col style="width:26mm"><col style="width:30mm"><col style="width:34mm"></colgroup>' +
          '<thead><tr><th style="text-align:left">' + esc(CAT_ROT[c]) + '</th><th>FONTE</th><th>UNID</th><th>COEFICIENTE</th><th>CUSTO UNITÁRIO</th><th>CUSTO TOTAL</th></tr></thead><tbody>';
        var sm = 0;
        seen[c].forEach(function (x) {
          var vl = usaOrg ? x.ctOrg : x.ct;
          sm += vl;
          h += '<tr>' + td(esc((x.codigo ? x.codigo + "  " : "") + x.descricao)) + tdC(esc(x.fonte)) + tdC(esc(x.unidade)) + tdN(C8(x.coef)) + tdN(R4(x.cu)) + tdN(R4(vl)) + '</tr>';
        });
        h += '<tr class="gr"><td colspan="5" style="text-align:right">TOTAL ' + esc(CAT_ROT[c]) + ':</td>' + tdN(R(sm)) + '</tr></tbody></table>';
      });
    }
    if (valor != null) {
      h += '<div class="ld-itv">VALOR: <b>' + esc(R(valor)) + '</b></div>' +
        '<div class="ld-itv">VALOR BDI (' + esc(P(bdiPct)) + '): <b>' + esc(R(pu - valor)) + '</b></div>' +
        '<div class="ld-itv">VALOR COM BDI: <b>' + esc(R(pu)) + '</b></div>';
    }
    if (qtd != null) h += '<div class="ld-itv">QUANTIDADE (' + esc(qtdRot) + '): <b>' + esc(fmt(qtd, 2)) + '</b></div>';
    if (nota) h += '<div class="ld-nota">' + esc(nota) + '</div>';
    return h + '</div>';
  }

  /* Administração da obra como o edital imprime (ver fecharAdministracao). Fórmula do percentual só sai se o pacote a trouxe (`formulaPercentual`):
     nunca se inventa a conta do órgão. */
  function blocoAdministracao(tit, I, bdiPct, qtdRot, contRot) {
    var a = I.adm;
    var h = '<div class="ld-it"' + (contRot ? ' data-cont="' + esc(contRot) + '"' : '') + '><div class="ld-itt">' + esc(tit) + '</div>';
    h += '<table class="ld-t"><colgroup><col style="width:16mm"><col style="width:68mm"><col style="width:12mm"><col style="width:32mm"><col style="width:28mm"><col style="width:30mm"></colgroup>' +
      '<thead><tr><th>COD</th><th style="text-align:left">DESCRIÇÃO</th><th>UNID</th><th>PREÇO UNITÁRIO</th><th>COEFICIENTE (MENSAL)</th><th>TOTAL</th></tr></thead><tbody>';
    a.linhas.forEach(function (l) {
      h += '<tr>' + td(esc(l.codigo)) + td(esc(l.descricao)) + tdC(esc(l.unidade)) + tdN(Math.abs(l.pu * 100 - Math.round(l.pu * 100)) < 1e-7 ? R(l.pu) : R4(l.pu)) + tdN(C8(l.cm)) + tdN(R(l.total)) + '</tr>';
    });
    h += '<tr class="gr"><td colspan="5" style="text-align:right">TOTAL SIMPLES:</td>' + tdN(R(a.totalSimples)) + '</tr>' +
      '<tr class="gr"><td colspan="5" style="text-align:right">TOTAL PARA ' + esc(fmt(a.prazo, a.prazo % 1 ? 2 : 0)) + ' ' + (a.prazo === 1 ? 'MÊS' : 'MESES') + ':</td>' + tdN(R(a.totalPrazo)) + '</tr>' +
      '<tr class="gr"><td colspan="5" style="text-align:right">FRAÇÃO DE ' + esc(fmt(a.fr, a.fr % 1 ? 2 : 0)) + '%:</td>' + tdN(R(a.valor)) + '</tr></tbody></table>';
    h += '<div class="ld-itv">VALOR: <b>' + esc(R(I.cu)) + '</b></div>' +
      '<div class="ld-itv">BDI (' + esc(P(bdiPct)) + '): <b>' + esc(R(I.pu - I.cu)) + '</b></div>' +
      '<div class="ld-itv">VALOR DA ADMINISTRAÇÃO DA OBRA: <b>' + esc(R(I.pu)) + '</b></div>';
    if (a.perc !== null && a.perc !== undefined) {
      h += '<div class="ld-itv">PERCENTUAL DA ADMINISTRAÇÃO' + (a.formula ? ' (' + esc(a.formula) + ')' : '') + ': <b>' + esc(P(a.perc)) + '</b></div>';
    }
    if (qtdRot) h += '<div class="ld-itv">QUANTIDADE (' + esc(qtdRot) + '): <b>' + esc(fmt(I.quantidade, 2)) + '</b></div>';
    return h + '</div>';
  }

  function secAnalitico(d) {
    var h = '<div class="ld-tit">Composições de Preços Unitários</div>';
    var n = 0;
    d.itens.forEach(function (I) {
      n++;
      /* Sem desconto, a linha imprime o TOTAL QUE O ÓRGÃO IMPRIMIU (ele trunca cada linha), e os totais de categoria somam esses valores. Com desconto
         (ou sem o total do órgão no pacote) imprime coeficiente x unitário. A nota só sai quando os totais IMPRESSOS não fecham com o valor do item
         já na planilha do órgão (Sangão: só o 3.4.1); com desconto não há nota, o valor impresso já não é o do órgão. */
      var usaOrg = usaTotalOrgao(d, I), somaI = 0; I.insumos.forEach(function (x) { somaI += usaOrg ? x.ctOrg : x.ct; });
      /* sem o total do órgão no pacote (pacote antigo), coeficiente x unitário passa do valor por até R$ 0,01 por linha (o órgão trunca): isso não é divergência dele */
      var limNota = usaOrg ? 0.005 : 0.01 * I.insumos.length + 0.005;
      var notaI = (!I.daBase && !d.desconto && I.doOrgao && I.custoIgualOrgao !== false && Math.abs(somaI - I.cu) >= limNota && R(somaI) !== R(I.cu)) ? (Math.abs(somaI - I.cu) < 0.0251 ? "Diferença de " + R(Math.abs(arr(somaI, 2) - arr(I.cu, 2))) + " entre a soma das linhas e o valor do item: arredondamento da planilha do órgão, cujo valor foi mantido." : "A soma das linhas (" + R(somaI) + ") difere do valor do item (" + R(I.cu) + ") já na planilha do órgão. Vale o valor da planilha.") : (I.insumoDireto ? "Item de fornecimento: o próprio insumo da tabela de referência, coeficiente 1." : "");
      var titI = I.numero + ". " + I.codigo + " " + I.descricao + " (" + I.unidade + ")";
      if (I.adm) { h += blocoAdministracao(titI, I, (I.bdiPct != null ? I.bdiPct : d.bdiPct), I.unidade, I.numero + ". " + I.codigo); return; }
      h += blocoComposicao(titI, I.insumos, I.cu, (I.bdiPct != null ? I.bdiPct : d.bdiPct), I.pu, I.unidade, I.quantidade, notaI, usaOrg, I.numero + ". " + I.codigo);
    });
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Relatório analítico">' + h + '</section>';
  }

  function secProprias(d) {
    var lst = d.itens.filter(function (I) { return I.propria; });
    /* ⚠ composição PRÓPRIA DO ÓRGÃO (banco "Próprio" da planilha analítica dele) não é "elaborada pela proponente": o texto antigo seria falso. */
    var doOrgao = lst.filter(function (I) { return I.propriaOrgao; }), daProp = lst.filter(function (I) { return !I.propriaOrgao; });
    var h = '<div class="ld-tit">' + (doOrgao.length && !daProp.length ? 'Composições Próprias do Orçamento do Órgão' : 'Composições Próprias') + '</div>';
    if (!lst.length) h += '<p class="ld-sub">Composições elaboradas pela proponente, fora da tabela oficial de referência (preços e origem informados na licitação).</p><p class="ld-p">Nenhuma composição própria nesta proposta.</p>';
    function grupo(arrI, sub) {
      if (!arrI.length) return;
      h += '<p class="ld-sub">' + sub + '</p>';
      arrI.forEach(function (I) {
        var titP = I.codigo + " " + I.descricao + " (" + I.unidade + ")";
        h += I.adm ? blocoAdministracao(titP, I, (I.bdiPct != null ? I.bdiPct : d.bdiPct), null, I.codigo) : blocoComposicao(titP, I.insumos, I.cu, (I.bdiPct != null ? I.bdiPct : d.bdiPct), I.pu, null, null, "", usaTotalOrgao(d, I), I.codigo);
      });
    }
    grupo(doOrgao, 'Composições próprias que integram o orçamento do órgão (planilha analítica do edital), fora das tabelas oficiais de referência. Preços e coeficientes como publicados pelo órgão.');
    grupo(daProp, 'Composições elaboradas pela proponente, fora da tabela oficial de referência (preços e origem informados na licitação).');
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Composições próprias">' + h + '</section>';
  }

  function secAuxiliares(d) {
    var ref = d.base ? (s(d.base.tabela) + " " + s(d.base.mes) + (d.base.uf ? "/" + d.base.uf : "") + (d.base.desonerado === true ? " (desonerada)" : (d.base.desonerado === false ? " (não desonerada)" : ""))) : d.tabelaRef;
    /* Sem exigência de base e sem nenhum detalhe, a seção NÃO sai (e nunca "Sem detalhamento" em lista). Com exigência (CE 012, p. 13), sai
       sempre: o que a base não tem aparece como "sem detalhamento", para o órgão ver que foi citada. */
    var abertas = d.aux.filter(function (a) { return a.insumos; });
    if (!abertas.length && !d.baseExigida) return '';
    var h = '<div class="ld-tit">Composições Auxiliares</div>';
    var dl = d.desconto, comDesc = abertas.some(function (a) { return a.descontada; });
    var rotInc = dl && dl.incidencia === "MO" ? "de mão de obra" : (dl && dl.incidencia === "EQ" ? "de equipamento" : "de material");
    h += '<p class="ld-sub">Composições auxiliares citadas nas composições dos serviços, abertas conforme a tabela de referência ' + esc(ref || "do projeto") + '. ' +
      (comDesc
        ? 'O desconto da proposta foi aplicado também aqui: cada insumo ' + esc(rotInc) + ' recebe o mesmo fator dos serviços da planilha (' + esc(fmt(dl.fator, 6)) + '), e o custo da auxiliar é o que entra na composição do serviço. As demais parcelas saem como na tabela.'
        : (d.desconto ? 'Valores da tabela, sem o desconto da proposta (o desconto está nos serviços da planilha).' : 'Valores da tabela de referência.')) +
      ' A quantidade é o consumo total no orçamento.</p>';
    if (!d.aux.length) h += '<p class="ld-p">Nenhuma composição auxiliar citada.</p>';
    d.aux.forEach(function (a) {
      var tit = a.codigo + " " + a.descricao + (a.unidade ? " (" + a.unidade + ")" : "");
      var nota = a.descontada ? "Com o desconto da proposta. Custo na tabela de referência: " + R(a.custoTabela) + "." : (a.rotuloBase ? "Composição da tabela " + a.rotuloBase + "." : "");
      if (a.insumos) h += blocoComposicao(tit, a.insumos, a.valor, d.bdiPct, arr(a.valor * (1 + d.bdiPct / 100), 2), a.unidade, a.quantidade, nota, false, a.codigo);
      else if (d.baseExigida) h += '<div class="ld-it"><div class="ld-itt">' + esc(tit) + '</div><div class="ld-nota">Sem detalhamento na base de referência' + (d.tabelaRef ? " (" + esc(d.tabelaRef) + ")" : "") + '. Usada em: ' + esc(a.usadoEm.join(", ")) + '.</div></div>';
    });
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Composições auxiliares">' + h + '</section>';
  }

  /* `ligQuant` / `ligConsumo`: o detalhamento dos quantitativos e o consumo de insumos por serviço são seções separadas na escolha da proposta.
     Os dois ligados (ou sem escolha) saem juntos, como sempre saíram — a impressão é a mesma de antes. */
  function secQuantitativos(d, ligQuant, ligConsumo) {
    if (ligQuant === undefined) ligQuant = true;
    if (ligConsumo === undefined) ligConsumo = true;
    var h = '<div class="ld-tit">Detalhamento dos Quantitativos</div>';
    h += '<p class="ld-sub">Quantidades dos serviços conforme memória de cálculo do projeto básico do órgão. ' + (d.consumoNoAnalitico ? 'Os coeficientes de cada insumo estão no relatório analítico.' : 'O consumo de cada insumo é a quantidade do serviço multiplicada pelo coeficiente da composição.') + '</p>';
    var t = '<table class="ld-t ld-split"><colgroup><col style="width:14mm"><col style="width:15mm"><col style="width:82mm"><col style="width:12mm"><col style="width:26mm"><col style="width:26mm"></colgroup>' +
      '<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UNID</th><th>QUANTIDADE DO SERVIÇO</th><th></th></tr></thead><tbody>';
    d.itens.forEach(function (I) {
      t += '<tr>' + tdI(esc(I.numero)) + td(esc(I.codigo)) + td(esc(I.descricao)) + tdC(esc(I.unidade)) + tdN(fmt(I.quantidade, 2)) + td("") + '</tr>';
    });
    t += '</tbody></table>';
    h += t;
    var qTit = '<div class="ld-tit" style="font-size:10.5pt;margin-top:5mm">Consumo de insumos por serviço</div>';
    var q = '<table class="ld-t ld-split"><colgroup><col style="width:14mm"><col style="width:15mm"><col style="width:64mm"><col style="width:12mm"><col style="width:26mm"><col style="width:20mm"><col style="width:26mm"></colgroup>' +
      '<thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>UNID</th><th>QUANTIDADE DO SERVIÇO</th><th>COEFICIENTE DO INSUMO</th><th>QUANTIDADE TOTAL</th></tr></thead><tbody>';
    d.quant.forEach(function (g) {
      q += '<tr class="gr kn"><td colspan="7">[ ' + esc(CAT_ROT_Q[g.cat]) + ' ] ' + esc(g.codigo) + ' — ' + esc(g.descricao) + (g.unidade ? ' (' + esc(g.unidade) + ')' : '') + '</td></tr>';
      g.usos.forEach(function (u) {
        q += '<tr>' + tdI(esc(u.numero)) + td(esc(u.codigo)) + td(esc(u.descricao)) + tdC(esc(u.unidade)) + tdN(fmt(u.quantidade, 2)) + tdN(C8(u.coef)) + tdN(C8(u.total)) + '</tr>';
      });
      q += '<tr class="tt"><td colspan="6" style="text-align:right">TOTAL:</td>' + tdN(C8(g.total)) + '</tr>';
    });
    q += '</tbody></table>';
    /* Toda composição veio da planilha analítica do órgão: o consumo por serviço só repetiria, em 60 folhas (Sangão), os coeficientes que o relatório analítico já traz. */
    if (ligQuant && ligConsumo) { if (!d.consumoNoAnalitico) h += qTit + q; return '<section class="ld-sec" data-tipo="corpo" data-titulo="Detalhamento dos quantitativos">' + h + '</section>'; }
    if (ligQuant) return '<section class="ld-sec" data-tipo="corpo" data-titulo="Detalhamento dos quantitativos">' + h + '</section>';
    if (!ligConsumo || d.consumoNoAnalitico) return '';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Consumo de insumos">' + '<div class="ld-tit">Consumo de Insumos por Serviço</div>' + q + '</section>';
  }

  function secCurva(d) {
    var h = '<div class="ld-tit">Orçamento - Curva ABC de Serviços</div>';
    var t = '<table class="ld-t ld-split"><colgroup><col style="width:15mm"><col style="width:52mm"><col style="width:15mm"><col style="width:10mm"><col style="width:18mm"><col style="width:17mm"><col style="width:23mm"><col style="width:13mm"><col style="width:14mm"><col style="width:8mm"></colgroup>' +
      '<thead><tr><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>FONTE</th><th>UNID.</th><th>QUANTIDADE</th><th>PREÇO UNITÁRIO</th><th>PREÇO TOTAL</th><th>%</th><th>ACUMUL. %</th><th>CL</th></tr></thead><tbody>';
    d.curva.forEach(function (c) {
      t += '<tr>' + td(esc(c.codigo)) + td(esc(c.descricao)) + tdC(esc(c.fonte)) + tdC(esc(c.unidade)) + tdN(fmt(c.quantidade, 2)) + tdN(R(c.pu)) + tdN(R(c.pt)) + tdN(P(c.pct)) + tdN(P(c.acum)) + tdC(c.classe) + '</tr>';
    });
    t += '<tr class="tt"><td colspan="6" style="text-align:right">Subtotal até 100,00%:</td>' + tdN(R(d.tot.comBdi)) + '<td colspan="3"></td></tr>' +
      '<tr class="gr"><td colspan="6" style="text-align:right">Outros:</td>' + tdN(R(0)) + '<td colspan="3"></td></tr>' +
      '<tr class="tt"><td colspan="6" style="text-align:right">Valor total do Orçamento:</td>' + tdN(R(d.valor)) + '<td colspan="3"></td></tr></tbody></table>';
    h += t + '<p class="ld-nota">Classe A: até 50% do valor acumulado; B: de 50% a 80%; C: acima de 80%. Valores com BDI e com o desconto da proposta.</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Curva ABC">' + h + '</section>';
  }

  var LARG_CORPO = 186;   // mm: folha A4 em pé menos as margens de 12 mm
  function secCronograma(d) {
    var h = '<div class="ld-tit">Cronograma Físico-Financeiro</div>';
    if (!d.crono) {
      h += '<div class="ld-pend">PENDÊNCIA: cronograma físico-financeiro não informado (ou incompleto) no pacote do órgão.' + (d.cronoSemPrazo ? ' Falta o prazo de execução do edital para elaborá-lo.' : '') + ' Preencher antes de entregar a proposta.</div>';
      return '<section class="ld-sec" data-tipo="corpo" data-titulo="Cronograma">' + h + '</section>';
    }
    var c = d.crono, POR_BLOCO = 6, blocos = [], k;
    for (k = 0; k < c.nMeses; k += POR_BLOCO) blocos.push([k, Math.min(c.nMeses, k + POR_BLOCO)]);
    function cel(m) { return '<td class="n" style="font-size:6.4pt">' + fmt(m.pct, 2) + '<br>' + fmt(m.valor, 2) + '</td>'; }
    blocos.forEach(function (bl, bi) {
      var ultimo = bi === blocos.length - 1, nm2 = bl[1] - bl[0], i;
      /* 03/12/2026 (Pereiro/CE, 12 meses): o bloco que não é o último somava 7+40+10+19+6x24 = 220 mm numa folha de 186 mm; o 5º mês saía
         cortado e o 6º não aparecia. As larguras agora são repartidas do que a folha tem, para qualquer número de meses. */
      var fixo = 7 + 10 + 19 + (ultimo ? 28 : 0), wMes = Math.min(24, Math.floor((LARG_CORPO - fixo - 32) / nm2 * 100) / 100), wDesc = Math.round((LARG_CORPO - fixo - wMes * nm2) * 100) / 100;
      var t = '<table class="ld-t ld-split ld-cron"' + (bi > 0 && c.linhas.length > 12 ? ' data-nova="1"' : '') + ' style="font-size:6.8pt"><colgroup><col style="width:7mm"><col style="width:' + wDesc + 'mm"><col style="width:10mm"><col style="width:19mm">';
      for (i = 0; i < nm2; i++) t += '<col style="width:' + wMes + 'mm">';
      if (ultimo) t += '<col style="width:9mm"><col style="width:19mm">';
      t += '</colgroup><thead><tr><th rowspan="2">ITEM</th><th rowspan="2">DESCRIÇÃO</th><th rowspan="2">%</th><th rowspan="2">VALOR (R$)</th>';
      for (i = bl[0] + 1; i <= bl[1]; i++) t += '<th>' + i + 'º MÊS</th>';
      if (ultimo) t += '<th colspan="2">Total parcela</th>';
      t += '</tr><tr>';
      for (i = 0; i < nm2; i++) t += '<th>% / R$</th>';
      if (ultimo) t += '<th>%</th><th>R$</th>';
      t += '</tr></thead><tbody>';
      c.linhas.forEach(function (l) {
        t += '<tr>' + tdC(esc(l.codigo)) + '<td style="font-size:6.2pt">' + esc(l.nome) + '</td>' + tdN(P(l.pct)) + tdN(R(l.valor));
        l.meses.slice(bl[0], bl[1]).forEach(function (m) { t += cel(m); });
        if (ultimo) t += tdN("100,00") + tdN(fmt(l.valor, 2));
        t += '</tr>';
      });
      t += '<tr class="tt"><td></td><td>TOTAL</td><td></td>' + tdN(R(c.total));
      c.totais.slice(bl[0], bl[1]).forEach(function (m) { t += cel(m); });
      if (ultimo) t += tdN("100,00") + tdN(fmt(c.total, 2));
      t += '</tr><tr class="gr"><td></td><td>Acumulado</td><td></td><td></td>';
      c.totais.slice(bl[0], bl[1]).forEach(function (m) { t += '<td class="n" style="font-size:6.4pt">' + fmt(m.acumPct, 2) + '<br>' + fmt(m.acumValor, 2) + '</td>'; });
      if (ultimo) t += '<td></td><td></td>';
      t += '</tr></tbody></table>';
      h += t + (ultimo || c.linhas.length > 12 ? "" : '<div style="height:4mm"></div>');   // o próximo bloco comprido abre folha nova: o espaço criava uma folha em branco
    });
    h += '<p class="ld-nota">Em cada mês: percentual da etapa e valor em R$. ' + (c.elaborado ? 'Cronograma elaborado pela proponente. ' + esc(c.criterio) + ' ' : 'Percentuais mensais conforme o cronograma do órgão; ') + 'Valores calculados sobre o total de cada etapa' + (d.desconto ? ' já com o desconto da proposta' : '') + '. A diferença de centavos fica no último mês de cada etapa.</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Cronograma">' + h + '</section>';
  }

  /* ===== QUADRO DO BDI NO FORMATO DO ÓRGÃO (27/11/2026, modelo SEINFRA/Morada Nova) =====
     Os grupos vinham pela POSIÇÃO das linhas "TOTAL" da leitura, e o PDF do órgão traz S+G e Lucro antes de AC/DF/R: saía
     "Despesas Indiretas" com S+G e Lucro. Agora o grupo vem da SIGLA: Despesas Indiretas = AC, DF, R; Benefício = S+G (ou S e G), L;
     I Impostos = PIS, COFINS, ISS, CPRB, com o total. Sem total por grupo (só o dos impostos). Sigla fora desse conjunto → null
     (o quadro antigo, pela leitura). Puro. */
  var BDI_GRUPOS = [
    { nome: "Despesas Indiretas", siglas: ["AC", "DF", "R"] },
    { nome: "Benefício", siglas: ["S+G", "SG", "S", "G", "L"] },
    { nome: "Impostos", siglas: ["PIS", "COFINS", "ISS", "CPRB"], impostos: true }
  ];
  function quadroBdi(bdi) {
    if (!bdi || !Array.isArray(bdi.grupos)) return null;
    var por = {}, ordem = [], desconhecida = false;
    bdi.grupos.forEach(function (g) { (g.itens || []).forEach(function (i) {
      var k = String(i.sigla || "").toUpperCase().replace(/\s+/g, "");
      if (k === "SG") k = "S+G";
      var ok = BDI_GRUPOS.some(function (G) { return G.siglas.indexOf(k) >= 0; });
      if (!ok) { desconhecida = true; return; }
      if (!por[k]) { por[k] = { sigla: k, descricao: BDI_NOMES[k === "S+G" ? "SG" : k] || s(i.descricao), pct: 0 }; ordem.push(k); }
      por[k].pct += nm(i.pct);
    }); });
    if (desconhecida || !ordem.length) return null;
    var grupos = BDI_GRUPOS.map(function (G) {
      var itens = G.siglas.filter(function (k) { return por[k]; }).map(function (k) { return por[k]; });
      var sm = 0; itens.forEach(function (i) { sm += i.pct; });
      return { nome: G.nome, impostos: !!G.impostos, itens: itens, total: arr(sm, 4) };
    });
    var f = function (k) { return (por[k] ? por[k].pct : 0) / 100; };
    var I = f("PIS") + f("COFINS") + f("ISS") + f("CPRB");
    var calc = I < 1 ? ((1 + f("AC") + f("S+G") + f("S") + f("G") + f("R")) * (1 + f("DF")) * (1 + f("L")) / (1 - I) - 1) * 100 : null;
    return { grupos: grupos, impostos: arr(I * 100, 4), calculado: calc };
  }
  /* A fórmula lida do edital é a PADRÃO (acórdão TCU 2622/2013: (1+AC+S+R+G)(1+DF)(1+L)/(1−I) − 1) em outra grafia?
     Normaliza (sem espaço, colchete, sinal de vezes, comentário entre parênteses, ordem das parcelas) e compara os fatores.
     Padrão → sai a fração do quadro; diferente → o texto do edital como ele escreveu. Puro. */
  function formulaBdiPadrao(f) {
    var t = semAcento(s(f)).replace(/\([^()]*[a-z]{3,}[^()]*\)/g, "").replace(/\)\s*x\s*\(/g, ")(").toUpperCase().replace(/[−–—]/g, "-");
    t = t.replace(/^\s*BDI\s*=?/, "").replace(/[^A-Z0-9+\-\/]/g, "");
    var m = /^(.+)\/1-I-1$/.exec(t);
    if (!m) return false;
    var fatores = m[1].split("1+").filter(function (x) { return x; }).map(function (x) {
      return x.split("+").map(function (p) { return p === "SG" ? "S+G" : p; }).join("+").split("+").sort().join("+");
    }).sort();
    return fatores.join("|") === ["AC+G+R+S", "DF", "L"].sort().join("|");
  }
  function htmlQuadroBdi(qd, bdiPct, formulaEdital) {
    var t = '<table class="ld-t ld-bdi" style="width:130mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:84mm"><col style="width:28mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
    qd.grupos.forEach(function (g) {
      if (!g.itens.length) return;
      if (g.impostos) t += '<tr class="et"><td>I</td><td>Impostos</td>' + tdN(P(qd.impostos)) + '</tr>';
      else t += '<tr class="et"><td colspan="3">' + esc(g.nome) + '</td></tr>';
      g.itens.forEach(function (i) { t += '<tr>' + td(esc(i.sigla)) + td(esc(i.descricao)) + tdN(P(i.pct)) + '</tr>'; });
      if (g.impostos) t += '<tr class="gr"><td></td><td>TOTAL DOS IMPOSTOS</td>' + tdN(P(qd.impostos)) + '</tr>';
    });
    t += '<tr class="tt"><td colspan="2">BDI =</td>' + tdN(P(bdiPct)) + '</tr></tbody></table>';
    /* fórmula em FRAÇÃO: tabela de 2 linhas (numerador com traço embaixo) — o conversor do Word (js/docx.js) leva a tabela igual */
    var bd = 'border:0;padding:.6mm 1.5mm;text-align:center;font-size:8.5pt;white-space:nowrap';
    /* a fórmula do EDITAL, quando a leitura a trouxe, sai como ele escreveu (regra de sempre) */
    if (s(formulaEdital) && !formulaBdiPadrao(formulaEdital)) return t +'<p class="ld-ext" style="font-style:normal">' + esc(formulaEdital) + '</p>';
    /* sem rowspan (o Word do js/docx.js não junta linhas): "BDI =" e "− 1" na 1ª linha, encostados no traço */
    t += '<table class="ld-fr" style="width:100mm;margin:3mm auto 0;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:14mm"><col style="width:74mm"><col style="width:12mm"></colgroup><tbody>' +
      '<tr><td style="' + bd + ';vertical-align:bottom;text-align:right">BDI =</td><td style="' + bd + ';border-bottom:.8pt solid #000">(1 + AC + S + R + G) × (1 + DF) × (1 + L)</td><td style="' + bd + ';vertical-align:bottom;text-align:left">− 1</td></tr>' +
      '<tr><td style="' + bd + '"></td><td style="' + bd + '">(1 − I)</td><td style="' + bd + '"></td></tr></tbody></table>';
    return t;
  }

  var PARC_DIF = [["AC", "Administração Central"], ["S", "Seguro"], ["R", "Risco"], ["G", "Garantia"], ["DF", "Despesas Financeiras"], ["L", "Lucro"]];
  var IMP_DIF = [["PIS", "PIS"], ["COFINS", "COFINS"], ["ISS", "ISS"], ["CPRB", "CPRB"]];
  function montarBdiDif(orc, calc, itens, pend) {
    var pct = nm(calc && calc.pctDiferenciado);
    var usa = (itens || []).filter(function (I) { return I.dif; });
    if (!(pct > 0) || !usa.length) return null;
    var prm = orc.bdiDiferenciado && orc.bdiDiferenciado.params;
    var parcelas = null, impostos = null, I = null, calculado = null;
    if (prm && typeof prm === "object" && !Array.isArray(prm)) {
      var tem = function (k) { return prm[k] != null && String(prm[k]) !== "" && isFinite(Number(prm[k])); };
      parcelas = PARC_DIF.filter(function (x) { return tem(x[0]); }).map(function (x) { return { sigla: x[0], descricao: x[1], pct: nm(prm[x[0]]) }; });
      /* impostos separados (PIS/COFINS/ISS/CPRB) quando vierem assim; senão o I agregado da aba BDI */
      impostos = IMP_DIF.filter(function (x) { return tem(x[0]); }).map(function (x) { return { sigla: x[0], descricao: x[1], pct: nm(prm[x[0]]) }; });
      if (impostos.length) { I = 0; impostos.forEach(function (x) { I += x.pct; }); I = arr(I, 4); }
      else if (tem("I")) { I = nm(prm.I); impostos = [{ sigla: "I", descricao: "Impostos (PIS+COFINS+ISS)", pct: I }]; }
      if (!parcelas.length && !impostos.length) { parcelas = null; impostos = null; }
      else {
        var f = function (k) { var x = (parcelas || []).filter(function (p) { return p.sigla === k; })[0]; return x ? x.pct / 100 : 0; };
        var fi = (I || 0) / 100;
        if (fi < 1) calculado = ((1 + f("AC") + f("S") + f("R") + f("G")) * (1 + f("DF")) * (1 + f("L")) / (1 - fi) - 1) * 100;
      }
    }
    if (!parcelas) pend.dados.push("BDI diferenciado: composição (parcelas) não informada no orçamento; o quadro da proposta mostra só o percentual " + P(pct) + ".");
    else if (calculado != null && Math.abs(calculado - pct) > 0.01) pend.dados.push("BDI diferenciado: as parcelas dão " + fmt(calculado, 2) + "% pela fórmula e a proposta usa " + P(pct) + ". Conferir.");
    var total = 0; usa.forEach(function (x) { total += nm(x.pt); });
    return { pct: pct, parcelas: parcelas, impostos: impostos, I: I, calculado: calculado,
      itens: usa.map(function (x) { return { numero: x.numero, codigo: x.codigo, descricao: x.descricao, pt: x.pt }; }), total: arr(total, 2) };
  }
  function htmlBdiDif(dd) {
    if (!dd) return "";
    var h = '<div class="ld-tit" style="margin-top:6mm">Composição do BDI Diferenciado (fornecimento de materiais e equipamentos)</div>';
    var t = '<table class="ld-t ld-bdi" style="width:130mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:84mm"><col style="width:28mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
    if (dd.parcelas) {
      dd.parcelas.forEach(function (i) { t += '<tr>' + td(esc(i.sigla)) + td(esc(i.descricao)) + tdN(P(i.pct)) + '</tr>'; });
      if (dd.impostos && dd.impostos.length) {
        if (dd.impostos.length > 1 || dd.impostos[0].sigla !== "I") {
          t += '<tr class="et"><td>I</td><td>Impostos</td>' + tdN(P(dd.I)) + '</tr>';
          dd.impostos.forEach(function (i) { t += '<tr>' + td(esc(i.sigla)) + td(esc(i.descricao)) + tdN(P(i.pct)) + '</tr>'; });
        } else t += '<tr>' + td("I") + td(esc(dd.impostos[0].descricao)) + tdN(P(dd.I)) + '</tr>';
      }
    }
    t += '<tr class="tt"><td colspan="2">BDI DIFERENCIADO =</td>' + tdN(P(dd.pct)) + '</tr></tbody></table>';
    if (dd.parcelas) t += '<p class="ld-ext" style="font-style:normal">BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) / (1 − I) ] − 1</p>';
    /* ld-split: com muitos itens de descrição longa (já apareceu um com 18) o quadro passa de uma folha e o pacote inteiro era recusado */
    var li = '<p class="ld-ext" style="font-style:normal;margin-top:3mm">Itens com BDI diferenciado:</p><table class="ld-t ld-split" style="width:170mm;margin:0 auto"><colgroup><col style="width:18mm"><col style="width:26mm"><col style="width:96mm"><col style="width:30mm"></colgroup><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>PREÇO TOTAL</th></tr></thead><tbody>';
    dd.itens.forEach(function (i) { li += '<tr>' + td(esc(i.numero)) + td(esc(i.codigo)) + td(esc(i.descricao)) + tdN(R(i.pt)) + '</tr>'; });
    li += '<tr class="tt"><td colspan="3">TOTAL DOS ITENS COM BDI DIFERENCIADO</td>' + tdN(R(dd.total)) + '</tr></tbody></table>';
    return h + t + li;
  }
  function secBdi(d) {
    var h0 = secBdiGeral(d);
    if (!d.bdiDif) return h0;
    var k = h0.lastIndexOf('</section>');
    return h0.slice(0, k) + htmlBdiDif(d.bdiDif) + h0.slice(k);
  }
  function secBdiGeral(d) {
    var h = '<div class="ld-tit">Composição do BDI</div>';
    if (!d.bdi.ok) {
      h += '<div class="ld-pend">PENDÊNCIA: composição do BDI não informada no pacote do órgão. BDI usado na proposta: ' + esc(P(d.bdiPct)) + '.</div>';
      return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + h + '</section>';
    }
    /* depois de um lance/fechamento que mexeu no BDI, a composição do órgão já não explica o BDI da proposta: imprimir as duas
       coisas lado a lado seria um documento incoerente. Nunca se recalcula os grupos sozinho. */
    if (d.bdi.incoerente) {
      h += '<div class="ld-pend">PENDÊNCIA: ' + esc(d.bdi.msgIncoerente) + ' BDI usado na proposta: ' + esc(P(d.bdiPct)) + '.</div>';
      return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + h + '</section>';
    }
    var qd = quadroBdi(d.bdi);
    if (qd) return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + h + htmlQuadroBdi(qd, d.bdiPct, d.bdi.formula) + '</section>';
    var t = '<table class="ld-t" style="width:120mm;margin:0 auto"><colgroup><col style="width:22mm"><col style="width:74mm"><col style="width:24mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
    d.bdi.grupos.forEach(function (g) {
      t += '<tr class="et"><td colspan="3">' + esc(g.nome) + '</td></tr>';
      g.itens.forEach(function (i) { t += '<tr>' + td(esc(i.sigla)) + td(esc(i.descricao)) + tdN(P(i.pct)) + '</tr>'; });
      t += '<tr class="gr"><td></td><td>TOTAL</td>' + tdN(P(g.totalLido != null ? g.totalLido : g.soma)) + '</tr>';
    });
    t += '<tr class="tt"><td colspan="2">BDI</td>' + tdN(P(d.bdiPct)) + '</tr></tbody></table>';
    /* a fórmula do edital, quando a leitura a trouxe (`leitura.bdi.formula`); sem ela, a do acórdão 2622/2013, que é a que o cálculo acima usa */
    h += t + '<p class="ld-ext" style="font-style:normal">' + (d.bdi.formula ? esc(d.bdi.formula) : 'BDI = [ (1 + AC + S + R + G) × (1 + DF) × (1 + L) / (1 − I) ] − 1') + '</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="BDI">' + h + '</section>';
  }

  function secEncargos(d) {
    var h = '<div class="ld-tit">Tabela de Encargos Sociais</div>';
    if (!d.enc.ok) {
      h += '<div class="ld-pend">PENDÊNCIA: ' + (d.enc.pendTexto ? esc(d.enc.pendTexto) : 'encargos não informados no pacote do órgão. Nenhum valor foi estimado.') + '</div>';
      return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + h + '</section>';
    }
    if (d.enc.porBase && d.enc.porBase.length) {
      /* uma tabela por base (bases misturadas na planilha): cada uma com o nome da base e a própria nota */
      if (d.enc.porBase.length > 1) h += '<p class="ld-nota">A planilha usa ' + d.enc.porBase.length + ' bases de preço e cada uma orça a mão de obra com os seus encargos sociais: segue a tabela oficial de cada base, no regime ' +
        (d.enc.desonerado ? 'desonerado' : 'não desonerado') + '.</p>';
      d.enc.porBase.forEach(function (pe) {
        h += '<p class="ld-ext" style="font-style:normal;margin-top:4mm"><b>Encargos sociais da base ' + esc(pe.rotuloBase) + '</b></p>';
        if (pe.siurb) { h += tabelaSiurb(pe) + '<p class="ld-nota">' + esc(pe.fonteBase) + '.</p>'; return; }
        if (pe.sicro) { h += tabelaSicro(pe) + '<p class="ld-nota">' + esc(pe.fonteBase) + '.</p>'; return; }
        h += tabelaEncargos(pe) + '<p class="ld-nota">' + esc(pe.fonteBase) + '; totais da tabela: horista ' + esc(P(pe.total.horista)) + ', mensalista ' + esc(P(pe.total.mensalista)) + '.</p>';
      });
      return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + h + '</section>';
    }
    h += tabelaEncargos(d.enc);
    h += '<p class="ld-nota">' + notaEncargos(d.enc) + '</p>';
    return '<section class="ld-sec" data-tipo="corpo" data-titulo="Encargos sociais">' + h + '</section>';
  }

  /* SICRO (DNIT): uma linha por profissão, com A/B/C/D, o total da referência e o aplicado (média móvel) */
  function tabelaSicro(pe) {
    var lg = pe.legenda || {}, gr = { A: [], B: [], C: [], D: [] };
    Object.keys(lg).forEach(function (k) { var g = k.charAt(0); if (gr[g]) gr[g].push(k + " " + lg[k]); });
    var nota = ["A", "B", "C", "D"].filter(function (g) { return gr[g].length; }).map(function (g) { return "Grupo " + g + ": " + gr[g].join("; "); }).join(". ");
    var t = (nota ? '<p class="ld-nota">' + esc(nota) + '.</p>' : '') +
      '<table class="ld-t ld-split" style="width:170mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:62mm"><col style="width:9mm">' +
      '<col style="width:13mm"><col style="width:13mm"><col style="width:13mm"><col style="width:13mm"><col style="width:16mm"><col style="width:17mm"></colgroup>' +
      '<thead><tr><th>CÓDIGO</th><th>PROFISSÃO</th><th>UN.</th><th>A %</th><th>B %</th><th>C %</th><th>D %</th><th>TOTAL %</th><th>APLICADO %</th></tr></thead><tbody>';
    pe.profissoes.forEach(function (p) {
      t += '<tr>' + td(esc(s(p.codigo))) + td(esc(s(p.descricao))) + td(esc(s(p.unidade))) + tdN(P(p.A)) + tdN(P(p.B)) + tdN(P(p.C)) + tdN(P(p.D)) +
        tdN(P(p.total)) + tdN(P(p.media_movel)) + '</tr>';
    });
    return t + '</tbody></table>';
  }
  /* SIURB (Prefeitura de São Paulo), formato "horista_mensalista" (CertamePRO, 14/12/2026): horista e mensalista têm LISTAS DE ITENS
     DIFERENTES (B1 horista = DSR, B1 mensalista = 13º), então não cabe em "uma linha por código com horista e mensalista".
     Devolve "" quando a tabela é inteira, ou o motivo. Soma dos itens com a precisão que veio (arredondar antes dá 34,24 no E horista
     contra o 34,25 oficial) e tolerância de 0,02; o que se imprime é o total oficial, nunca a soma das linhas arredondadas. */
  function siurbConferir(t) {
    if (!t || t.formato !== "horista_mensalista") return "formato desconhecido";
    if (t.desonerado !== true && t.desonerado !== false) return "regime (desonerado ou não) não informado";
    var nomes = ["horista", "mensalista"], GR = ["A", "B", "C", "D", "E"], i, j, k;
    for (i = 0; i < 2; i++) {
      var L = t[nomes[i]], soma = {}, qtd = {}, vistos = {}, soGrupos = 0;
      if (!L || !Array.isArray(L.linhas) || !L.linhas.length) return "a lista " + nomes[i] + " veio sem linhas";
      if (!L.totais || typeof L.geral !== "number" || !isFinite(L.geral)) return "a lista " + nomes[i] + " veio sem os totais";
      for (j = 0; j < L.linhas.length; j++) {
        var l = L.linhas[j];
        if (!(l && /^[A-E]\d+$/.test(s(l.codigo)) && s(l.descricao) && typeof l.valor === "number" && isFinite(l.valor) && l.valor >= 0)) return "linha sem código, descrição ou valor na lista " + nomes[i] + (l && s(l.codigo) ? " (" + s(l.codigo) + ")" : "");
        if (vistos[s(l.codigo)]) return "código " + s(l.codigo) + " repetido na lista " + nomes[i];
        vistos[s(l.codigo)] = true;
        var gk = s(l.codigo).charAt(0);   // ⚠ s(): código vindo com espaço (" A1") passa no regex mas charAt(0) daria " "
        soma[gk] = (soma[gk] || 0) + l.valor; qtd[gk] = (qtd[gk] || 0) + 1;
      }
      for (k = 0; k < GR.length; k++) {
        var tg = L.totais[GR[k]];
        /* IOPES/DER-ES (CertamePRO 0.23.60): o mensalista é o da SINAPI-ES, que não tem grupo E. O grupo E só é opcional AUSENTE
           POR INTEIRO (sem itens E e sem total E); total E sem itens, ou itens E sem total, continua sendo lista incompleta */
        if (GR[k] === "E" && soma.E == null && !Object.prototype.hasOwnProperty.call(L.totais, "E")) continue;
        if (soma[GR[k]] == null) return "a lista " + nomes[i] + " veio sem itens do grupo " + GR[k];
        if (typeof tg !== "number" || !isFinite(tg)) return "a lista " + nomes[i] + " veio sem o total do grupo " + GR[k];
        if (Math.abs(soma[GR[k]] - tg) > Math.max(0.02, 0.005 * qtd[GR[k]])) return "grupo " + GR[k] + " da lista " + nomes[i] + ", soma dos itens " + fmt(soma[GR[k]], 2) + "% difere do total " + fmt(tg, 2) + "%";
        soGrupos += tg;
      }
      if (Math.abs(soGrupos - L.geral) > 0.02) return "lista " + nomes[i] + ", soma dos grupos A–E " + fmt(soGrupos, 2) + "% difere do total " + fmt(L.geral, 2) + "%";
    }
    return "";
  }
  /* duas tabelas (Horista; Mensalista): CÓDIGO / DESCRIÇÃO / %, subtotal oficial por grupo e TOTAL */
  function tabelaSiurb(pe) {
    var h = "";
    pe.listas.forEach(function (L, i) {
      h += '<p class="ld-ext" style="font-style:normal;margin-top:2mm"><b>' + esc(s(L.titulo) || (i ? "Mensalista" : "Horista")) + '</b></p>' +
        '<table class="ld-t ld-split" style="width:150mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:116mm"><col style="width:20mm"></colgroup>' +
        '<thead><tr><th>CÓDIGO</th><th>DESCRIÇÃO</th><th>%</th></tr></thead><tbody>';
      var grs = ["A", "B", "C", "D", "E"].filter(function (g) { return g !== "E" || (L.totais && L.totais.E != null); });   // sem grupo E (mensalista SINAPI da IOPES): não imprime grupo vazio
      grs.forEach(function (g) {
        h += '<tr class="et kn"><td colspan="3">GRUPO ' + g + '</td></tr>';
        L.linhas.forEach(function (l) { if (s(l.codigo).charAt(0) === g) h += '<tr>' + td(esc(s(l.codigo))) + td(esc(s(l.descricao))) + tdN(P(l.valor)) + '</tr>'; });
        h += '<tr class="gr"><td></td><td>TOTAL GRUPO ' + g + '</td>' + tdN(P(L.totais[g])) + '</tr>';
      });
      h += '<tr class="gr"><td></td><td>TOTAL (' + grs.join(" + ") + ')</td>' + tdN(P(L.geral)) + '</tr></tbody></table>';
    });
    return h;
  }
  /* SICRO inteira: ao menos uma profissão e todas com código e os seis números */
  function sicroInteira(t) {
    var ps = Array.isArray(t.profissoes) ? t.profissoes : [];
    return ps.length > 0 && (t.desonerado === true || t.desonerado === false) && ps.every(function (p) {
      return p && s(p.codigo) && ["A", "B", "C", "D", "total", "media_movel"].every(function (k) { return typeof p[k] === "number" && isFinite(p[k]); });
    });
  }

  function tabelaEncargos(e) {
    var t = '<table class="ld-t ld-split" style="width:150mm;margin:0 auto"><colgroup><col style="width:14mm"><col style="width:96mm"><col style="width:20mm"><col style="width:20mm"></colgroup><thead><tr><th>COD</th><th>DESCRIÇÃO</th><th>HORISTA %</th><th>MENSALISTA %</th></tr></thead><tbody>';
    e.grupos.forEach(function (g) {
      t += '<tr class="et kn"><td colspan="4">GRUPO ' + g.grupo + '</td></tr>';
      g.linhas.forEach(function (l) {
        var pendC = '<span class="ld-p0">PENDÊNCIA</span>';
        t += '<tr' + (l.diferenca ? ' style="color:#c00000"' : '') + '>' + td(esc(l.codigo)) + td(esc(l.descricao)) +
          tdN(l.horistaNL ? pendC : P(l.horista)) + tdN(l.mensalistaNI ? 'Não incide' : (l.mensalistaNL ? pendC : P(l.mensalista))) + '</tr>';
      });
      t += '<tr class="gr"><td></td><td>TOTAL GRUPO ' + g.grupo + '</td>' + tdN(P(g.horista)) + tdN(P(g.mensalista)) + '</tr>';
    });
    t += '</tbody></table>';
    return t + '<p class="ld-ext" style="font-style:normal"><b>' + (e.grupos.length > 4 ? 'A + B + C + D + E' : 'A + B + C + D') + ' = ' + esc(P(e.total.horista)) + ' (horista)  /  ' + esc(P(e.total.mensalista)) + ' (mensalista)</b></p>';
  }

  /* Nota da seção de encargos. NUNCA diz "conforme a tabela do órgão" quando a tabela não veio do órgão: tabela SINAPI da
     base ou do CertamePRO sai com UF, regime, vigência e fonte, e diz se os totais conferem com os publicados pelo órgão. */
  function notaEncargos(enc) {
    var regime = enc.regimeSabido ? (enc.desonerado ? "desonerado" : "não desonerado") : null;
    var o = enc.origem, t = enc.tabelaFonte, to = enc.totaisOrgao, txt;
    if (o && o.tipo === "sinapi") {
      return 'SINAPI oficial ' + esc(o.uf) + ', ' + (o.regime === "desonerado" ? 'desonerado' : 'não desonerado') + ', vigência ' + esc(vigAAAAMM(o.competencia)) +
        (o.padrao ? '' : ' (escolhida pela empresa no lugar da tabela do edital)') + '; totais da tabela: horista ' + esc(P(enc.total.horista)) + ', mensalista ' + esc(P(enc.total.mensalista)) + '.';
    }
    if (o && o.tipo === "empresa") {
      return 'Tabela de encargos sociais da empresa' + (o.regime ? ', ' + (o.regime === "desonerado" ? 'desonerado' : 'não desonerado') : ', regime de desoneração não confirmado') +
        (o.padrao ? '' : ' (escolhida pela empresa no lugar da tabela do edital)') + '; totais da tabela: horista ' + esc(P(enc.total.horista)) + ', mensalista ' + esc(P(enc.total.mensalista)) + '.';
    }
    /* tabela oficial de outra base (SEINFRA-CE, SICOR-MG) mandada pelo CertamePRO: o nome é o da base, nunca "Tabela SINAPI" (revisão 14/12) */
    if (!o && t && t.base && t.base !== "SINAPI") {
      txt = esc(t.fonte) + ', ' + (regime || 'regime não confirmado');
      if (to && to.diverge) txt += '; ATENÇÃO: os totais publicados pelo órgão (horista ' + esc(P(to.horista)) + ', mensalista ' + esc(P(to.mensalista)) + ') diferem desta tabela';
      else if (to) txt += '; os totais conferem com os publicados pelo órgão: horista ' + esc(P(to.horista)) + ', mensalista ' + esc(P(to.mensalista));
      else txt += '; totais da tabela: horista ' + esc(P(enc.total.horista)) + ', mensalista ' + esc(P(enc.total.mensalista));
      return txt + '.';
    }
    var qual = o ? { uf: o.uf, vig: o.competencia, fonte: o.fonte, regime: o.regime === "desonerado" ? "desonerado" : "não desonerado" }
      : (t ? { uf: t.uf, vig: t.vigencia, fonte: t.fonte, regime: regime } : null);
    if (!qual) return (regime ? 'Regime ' + regime + ', conforme a tabela do órgão.' : 'Regime de desoneração não confirmado, conforme a tabela do órgão.');
    /* tabela impressa pelo ÓRGÃO (a fonte diz o arquivo): não é a SINAPI (Pereiro/CE usa a da SEINFRA 028) */
    var doOrg = /[óo]rg[ãa]o/i.test(s(qual.fonte)) && !/SINAPI/i.test(s(qual.fonte));
    txt = doOrg ? esc(qual.fonte) + ', ' + (qual.regime || 'regime não confirmado') : 'Tabela SINAPI' + (qual.uf ? ' – ' + esc(qual.uf) : '') + ', ' + (qual.regime || 'regime não confirmado') + (qual.vig ? ', vigência ' + esc(vigAAAAMM(qual.vig)) : '') + (qual.fonte ? ' (' + esc(qual.fonte) + ')' : '');
    if (to && to.diverge) txt += '; ATENÇÃO: os totais publicados pelo órgão (horista ' + esc(P(to.horista)) + ', mensalista ' + esc(P(to.mensalista)) + ') diferem desta tabela';
    else if (to) txt += '; os totais conferem com os publicados pelo órgão: horista ' + esc(P(to.horista)) + ', mensalista ' + esc(P(to.mensalista));
    else txt += '; totais da tabela: horista ' + esc(P(enc.total.horista)) + ', mensalista ' + esc(P(enc.total.mensalista));
    return txt + '.';
  }

  /* data URL de imagem que pode ir dentro de url("...") do CSS sem escapar nada; qualquer outra coisa volta vazia */
  function urlCss(v) {
    v = s(v);
    return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(v) ? v : "";
  }
  /* A imagem do timbrado é grande (até ~560 mil caracteres). Repetida em <img> em cada página, 200 páginas dariam 100 MB de HTML.
     Por isso vai uma vez só, numa regra de CSS compartilhada (background); as páginas só trazem <div class="ld-logo">. Imagem
     que não é data URL simples volta ao <img> de antes (caso raro: logo da conta por endereço). */
  function cssTimbrado(d) {
    var e = d.emp, a = urlCss(e.timbradoTopo), b = urlCss(e.timbradoFundo), c = "";
    if (a) c += '.ld-bg-topo{background-image:url("' + a + '")}';
    if (b) c += '.ld-bg-fundo{background-image:url("' + b + '")}';
    if (modoPagina(d)) c += '.ld-bg-pagina{background-image:url("' + urlCss(e.timbradoPagina) + '")}';
    return c;
  }
  /* papel timbrado de página inteira? (imagem em data URL simples + margens válidas) */
  function modoPagina(d) {
    var e = d && d.emp, m = e && e.timbradoMargens;
    return !!(e && urlCss(e.timbradoPagina) && m && isFinite(Number(m.topo_cm)) && isFinite(Number(m.base_cm)));
  }

  function tplTimbrado(d) {
    var e = d.emp, cb = d.cab;
    if (e.semIdentificacao === true) {
      var idA = '<div class="ld-id"><b>REF.:</b> ' + esc(cb.refCab) + '<br><b>CIDADE:</b> ' + esc(cb.cidade) + '<br><b>Data de Abertura:</b> ' + campo(cb.abertura, "data de abertura da sessão") + '<br><b>OBJETO:</b> ' + campo(cb.objeto, "objeto") + '</div>';
      return '<template class="ld-tpl" data-n="hd-big"><div class="ld-hd big"></div></template>' +
        '<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + idA + '</div></template>' +
        '<template class="ld-tpl" data-n="rod"><div class="ld-rod"><div class="pag">Página {{pag}} de {{tot}}</div></div></template>' +
        '<template class="ld-tpl" data-n="wm"></template>';
    }
    var logo = !e.timbradoTopo ? '<span class="ld-p0">[PREENCHER: timbrado (logo)]</span>'
      : (urlCss(e.timbradoTopo) ? '<div class="ld-logo ld-logo-bg ld-bg-topo"></div>' : '<img class="ld-logo" src="' + esc(e.timbradoTopo) + '" alt="">');
    var wm = !e.timbradoFundo ? '' : (urlCss(e.timbradoFundo) ? '<div class="ld-wm ld-wm-bg ld-bg-fundo"></div>' : '<img class="ld-wm" src="' + esc(e.timbradoFundo) + '" alt="">');
    var id = '<div class="ld-id"><b>REF.:</b> ' + esc(cb.refCab) + '<br><b>CIDADE:</b> ' + esc(cb.cidade) + '<br><b>Data de Abertura:</b> ' + campo(cb.abertura, "data de abertura da sessão") + '<br><b>OBJETO:</b> ' + campo(cb.objeto, "objeto") + '</div>';
    var ass = '<div><b>' + campo(e.nome, "razão social") + '</b>' + campo(e.socioNome, "nome do sócio administrador") + '<br>' + campo(e.socioCargo, "cargo do sócio") + '</div>' +
      '<div><b>' + campo(e.rtNome, "nome do responsável técnico") + '</b>Responsável Técnico<br>' + rtRegistro(e) + '</div>';
    var rod = '<div>' + campo(e.nome, "razão social") + ' CNPJ ' + campo(e.cnpj, "CNPJ") + '<br>' + campo(e.endereco, "endereço") + '<br>Fone: ' + campo(e.telefone, "telefone") + ' / E-mail: ' + campo(e.email, "e-mail") + '</div><div class="pag">Página {{pag}} de {{tot}}</div>';
    if (modoPagina(d)) {
      /* razão social, endereço e fone já estão impressos no papel: o rodapé só numera */
      return '<template class="ld-tpl" data-n="tpbg"><div class="ld-tpbg ld-bg-pagina"></div></template>' +
        '<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + id + '</div></template>' +
        '<template class="ld-tpl" data-n="ass"><div class="ld-ass">' + ass + '</div></template>' +
        '<template class="ld-tpl" data-n="rod"><div class="ld-rod"><div class="pag">Página {{pag}} de {{tot}}</div></div></template>';
    }
    return '<template class="ld-tpl" data-n="hd-big"><div class="ld-hd big">' + logo + '</div></template>' +
      '<template class="ld-tpl" data-n="hd-std"><div class="ld-hd">' + id + logo + '</div></template>' +
      '<template class="ld-tpl" data-n="ass"><div class="ld-ass">' + ass + '</div></template>' +
      '<template class="ld-tpl" data-n="rod"><div class="ld-rod">' + rod + '</div></template>' +
      '<template class="ld-tpl" data-n="wm">' + wm + '</template>';
  }

  /* html(dados): raiz com as seções em ordem + os modelos de cabeçalho/rodapé. Ainda NÃO paginado. */
  function html(d, secoes) {
    /* `secoes` (js/saidas.js): { id: false } pula a seção. Sem ele, o corpo é o de sempre (testado byte a byte em tools/test-saidas.js). */
    var lig = function (id) { return !(secoes && secoes[id] === false); };
    /* ORDEM E NUMERAÇÃO DO MODELO DA ARCTURO: carta, 1 Planilha, 2 Resumo, 3 Composições de preços unitários, 4 Composições auxiliares,
       5 Cronograma, 6 BDI, 7 Encargos. Seção desligada não deixa buraco na numeração. O que o modelo não tem (custos por item,
       quantitativos, curva ABC) vai depois, como anexo sem número. */
    var nSec = 0;
    var numera = function (h) { nSec++; return h.replace('<div class="ld-tit">', '<div class="ld-tit">' + nSec + '. '); };
    var corpo = (d.cartaDoEdital || !lig("carta") ? "" : secCarta(d));
    if (lig("sintetico")) corpo += numera(secSintetico(d));
    if (lig("resumoEtapas")) corpo += numera(secResumo(d));
    if (lig("custosItem")) corpo += secCustosItem(d);
    if (lig("analitico")) corpo += numera(secAnalitico(d));
    if (lig("composicoesProprias")) corpo += secProprias(d);
    if (lig("auxiliares")) corpo += numera(secAuxiliares(d));
    if (lig("cronograma")) corpo += numera(secCronograma(d));
    if (lig("bdi")) corpo += numera(secBdi(d));
    if (lig("encargos")) corpo += numera(secEncargos(d));
    /* consumo de insumos por serviço é seção própria; modelo antigo (sem a chave) segue o "quantitativos", como era quando saíam juntos */
    var ligConsumo = (secoes && secoes.consumoInsumos !== undefined) ? secoes.consumoInsumos !== false : lig("quantitativos");
    if (lig("quantitativos") || ligConsumo) corpo += secQuantitativos(d, lig("quantitativos"), ligConsumo);
    corpo += (lig("curvaAbc") ? secCurva(d) : "");
    var tpAttr = '';
    if (modoPagina(d)) {
      var mmDe = function (cm) { return String(+(Number(cm) * 10).toFixed(2)); };   // 3,6 cm -> "36" (e não 36.00000000000001)
      var mg = d.emp.timbradoMargens, lv = (mg.livre_ate_cm === null || mg.livre_ate_cm === undefined || mg.livre_ate_cm === "") ? "" : mmDe(mg.livre_ate_cm);
      tpAttr = ' data-tp-top="' + mmDe(mg.topo_cm) + '" data-tp-base="' + mmDe(mg.base_cm) + '" data-tp-livre="' + lv + '"';
    }
    return '<div class="ld-raiz rel-doc' + (tpAttr ? ' ld-tp' : '') + '"' + tpAttr + '><style>' + CSS + cssTimbrado(d) + '</style><div class="ld-fonte">' + corpo + '</div>' + tplTimbrado(d) + '<div class="ld-paginas"></div></div>';
  }

  /* gerar: tudo de uma vez → { ok, erro, html, dados, pendencias } */
  function gerar(orc, empresa, opcoes) {
    var r = montar(orc, empresa, opcoes);
    if (!r.ok) return r;
    return { ok: true, html: html(r.dados, opcoes && opcoes.secoes), dados: r.dados, pendencias: r.pendencias };
  }

  /* =====================================================================
   * PAGINAÇÃO (única parte que usa o DOM)
   * Mede a página de verdade: tabela que não cabe é partida em linhas (o
   * cabeçalho repete), bloco que não cabe vai inteiro para a página seguinte, e
   * título nunca fica sozinho no pé da página. Cada seção abre em página nova.
   * ===================================================================== */
  function paginar(raiz) {
    var doc = raiz.ownerDocument;
    var fonte = raiz.querySelector(".ld-fonte"), saida = raiz.querySelector(".ld-paginas");
    if (!fonte || !saida) return 0;
    var tpl = {};
    [].slice.call(raiz.querySelectorAll("template.ld-tpl")).forEach(function (t) { tpl[t.getAttribute("data-n")] = t.innerHTML; });
    var n = 0;
    var tp = raiz.classList.contains("ld-tp");

    /* CABEÇALHO MEDIDO (vale para todos os modelos): uma página de prova mede a altura real da identificação da obra e grava
       --ld-hd-top / --ld-hd-h / --ld-corpo-top (e, no papel timbrado, --ld-id-w) na raiz. Fonte cai de 7,4 para 7 pt se o objeto é longo. */
    function medirCabecalho() {
      var mm = function (px) { return px * 25.4 / 96; };
      var topoPapel = tp ? Number(raiz.getAttribute("data-tp-top")) || 36 : 0;
      var basePapel = tp ? Number(raiz.getAttribute("data-tp-base")) || 27 : 0;
      var livre = tp ? Number(raiz.getAttribute("data-tp-livre")) : 0;
      var temLivre = tp && isFinite(livre) && livre > 0 && raiz.getAttribute("data-tp-livre") !== "";
      var st = raiz.style;
      if (tp) { st.setProperty("--tp-top", topoPapel + "mm"); st.setProperty("--tp-base", basePapel + "mm"); }
      var hdTop = tp ? (temLivre ? 9 : topoPapel + 1) : 8;
      st.setProperty("--ld-hd-top", hdTop + "mm");
      if (tp) st.setProperty("--ld-id-w", (temLivre ? Math.max(40, livre - 12 - 4) : 186) + "mm");
      var pg = doc.createElement("div");
      pg.className = "ld-pg"; pg.setAttribute("data-t", "corpo"); pg.innerHTML = tpl["hd-std"] || "";
      saida.appendChild(pg);
      try {
        var id = pg.querySelector(".ld-id");
        if (!id) return;
        var h = mm(id.getBoundingClientRect().height);
        var lim = tp ? 24 : 26;
        if (h > lim) { raiz.classList.add("ld-id-peq"); h = mm(id.getBoundingClientRect().height); }
        var hdH = tp ? h : Math.max(26, h);
        st.setProperty("--ld-hd-h", Math.ceil(hdH * 10) / 10 + "mm");
        var base = tp ? (temLivre ? Math.max(topoPapel + 2, hdTop + hdH + 3) : hdTop + hdH + 3) : Math.max(36, hdTop + hdH + 2);
        st.setProperty("--ld-corpo-top", Math.ceil(base * 10) / 10 + "mm");
      } finally { saida.removeChild(pg); }
    }
    try { medirCabecalho(); } catch (eMed) {}

    function nova(tipo, idx) {
      n++;
      var pg = doc.createElement("div");
      var t = tipo === "carta" ? (idx === 0 ? "cartaA" : "cartaB") : "corpo";
      pg.className = "ld-pg"; pg.setAttribute("data-t", t); pg.setAttribute("data-sec", String(secN));
      var cab = tpl["hd-std"];
      pg.innerHTML = (tp ? (tpl.tpbg || "") : (tpl.wm || "")) + (cab || "") + '<div class="ld-corpo"></div>' + (tpl.ass || "") + (tpl.rod || "").replace("{{pag}}", String(n));
      saida.appendChild(pg);
      return { pg: pg, corpo: pg.querySelector(".ld-corpo") };
    }
    function cabe(corpo) { return corpo.scrollHeight <= corpo.clientHeight + 1; }
    function vazia(t) {
      var c = t.cloneNode(false);
      var cg = t.querySelector("colgroup"), th = t.tHead;
      if (cg) c.appendChild(cg.cloneNode(true));
      if (th) c.appendChild(th.cloneNode(true));
      c.appendChild(doc.createElement("tbody"));
      return c;
    }

    var erros = [];
    var secN = 0;
    [].slice.call(fonte.children).forEach(function (sec) {
      secN++;
      var tipo = sec.getAttribute("data-tipo"), idx = 0, P1 = nova(tipo, idx++);
      var corpo = P1.corpo;
      var contRot = "";   // item cuja composição continua na folha nova ("<número> <código> (continuação)")
      function proxima() { var q = nova(tipo, idx++); corpo = q.corpo; return q; }
      /* folha nova no meio de uma composição: repete o item no alto (a menos que o próprio título tenha vindo junto) */
      function novaFolha(junto) {
        proxima();
        if (contRot && !junto.some(function (x) { return x.getAttribute && x.getAttribute("data-itt") === "1"; })) {
          var cEl = doc.createElement("div");
          cEl.className = "ld-itt"; cEl.setAttribute("data-kn", "1");
          cEl.textContent = contRot + " (continuação)";
          corpo.appendChild(cEl);
        }
        junto.forEach(function (x) { corpo.appendChild(x); });
      }
      /* leva junto os blocos "kn" (título) que ficaram no fim da página */
      function carregaKn() {
        var acc = [];
        while (corpo.lastElementChild && corpo.lastElementChild.getAttribute("data-kn") === "1" && corpo.children.length > 1) {
          acc.unshift(corpo.lastElementChild); corpo.removeChild(corpo.lastElementChild);
        }
        return acc;
      }
      function colocaTabela(b) {
        var rows = [].slice.call(b.tBodies[0].rows), cur = vazia(b), tb = cur.tBodies[0];
        corpo.appendChild(cur);
        rows.forEach(function (r) {
          tb.appendChild(r);
          if (cabe(corpo)) return;
          var mover = [r];
          tb.removeChild(r);
          while (tb.rows.length && tb.rows[tb.rows.length - 1].classList.contains("kn")) {
            mover.unshift(tb.rows[tb.rows.length - 1]); tb.removeChild(tb.rows[tb.rows.length - 1]);
          }
          var tabVazia = !tb.rows.length, junto = [];
          if (tabVazia) { corpo.removeChild(cur); junto = carregaKn(); }
          if (tabVazia && !corpo.children.length && !junto.length) {
            /* já era uma página nova e a linha sozinha não cabe: a linha é PARTIDA entre folhas (ver partirLinhaAlta); só se nem assim couber
               (uma palavra mais alta que a folha) o final acusa — NUNCA em silêncio (a linha seria cortada) */
            corpo.appendChild(cur); mover.forEach(function (x) { tb.appendChild(x); });
            partirLinhaAlta(mover[mover.length - 1]);
            return;
          }
          novaFolha(junto);
          cur = vazia(b); tb = cur.tBodies[0]; corpo.appendChild(cur);
          mover.forEach(function (x) { tb.appendChild(x); });
          if (!cabe(corpo)) partirLinhaAlta(mover[mover.length - 1]);
        });
        /* ⚠ LINHA MAIS ALTA QUE A FOLHA (leva M, 10/11/2026 — "nada cortado"). Uma descrição de 1.800 caracteres numa coluna estreita dá uma
           linha de 950 px numa folha de 843: o paginador mandava a linha para a folha nova, ela estourava lá, e o pacote INTEIRO era
           recusado ("O documento sairia cortado"). Agora a célula mais comprida é partida por palavras: a 1ª parte fica nesta folha (o
           maior prefixo que cabe, achado por busca binária contra a altura real) e o resto vai numa linha de continuação na folha seguinte,
           com o cabeçalho repetido e as outras células em branco. Nada é descartado: o texto das duas partes é o da célula original. */
        function partirLinhaAlta(r) {
          var vezes = 0;
          while (!cabe(corpo) && vezes++ < 60) {
            var alvo = null, tam = 0, ix = -1;
            [].slice.call(r.cells).forEach(function (c, k) { var n = String(c.textContent || "").length; if (n > tam) { tam = n; alvo = c; ix = k; } });
            if (!alvo) return;
            var at = atomosDe(alvo);
            if (at.length < 2) return;
            var ini = 1, fimB = at.length - 1, bom = 0;
            while (ini <= fimB) {
              var meio = (ini + fimB) >> 1;
              alvo.innerHTML = htmlDeAtomos(at.slice(0, meio));
              if (cabe(corpo)) { bom = meio; ini = meio + 1; } else fimB = meio - 1;
            }
            if (!bom) { alvo.innerHTML = htmlDeAtomos(at); return; }      // nem uma palavra cabe: o final acusa
            alvo.innerHTML = htmlDeAtomos(at.slice(0, bom));
            var resto = r.cloneNode(true);
            [].slice.call(resto.cells).forEach(function (c, k) { if (k !== ix) c.innerHTML = ""; });
            resto.cells[ix].innerHTML = htmlDeAtomos(at.slice(bom));
            resto.classList.remove("kn");
            novaFolha([]);
            cur = vazia(b); tb = cur.tBodies[0]; corpo.appendChild(cur);
            tb.appendChild(resto);
            r = resto;
          }
        }
        /* a célula vira uma lista de palavras (e quebras <br>); palavra gigante (sem espaço) é fatiada em pedaços de 40 letras */
        function atomosDe(td) {
          var out = [];
          (function anda(no) {
            [].slice.call(no.childNodes).forEach(function (c) {
              if (c.nodeType === 3) {
                String(c.nodeValue).split(/\s+/).forEach(function (w) {
                  if (!w) return;
                  for (var q = 0; q < w.length; q += 40) out.push({ t: w.slice(q, q + 40), g: q > 0 });
                });
              } else if (c.nodeType === 1) {
                if (c.tagName === "BR") out.push({ br: true }); else anda(c);
              }
            });
          })(td);
          return out;
        }
        function htmlDeAtomos(at) {
          var h = "";
          at.forEach(function (a, k) {
            if (a.br) { h += "<br>"; return; }
            var e = String(a.t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            h += (k > 0 && !a.g && !at[k - 1].br ? " " : "") + e;
          });
          return h;
        }
        if (b.parentNode === sec) sec.removeChild(b);
      }
      /* ⚠ BLOCO ALTO NUNCA É CORTADO (revisão de 09/11/2026: 4 composições saíam sem linhas e sem o VALOR COM BDI). Bloco `.ld-it` que não cabe
         nem numa folha vazia é desmontado: o título fica na folha, cada tabela de categoria vira tabela partida por linha (cabeçalho repetido) e
         os totais (VALOR, BDI, VALOR COM BDI) vão como blocos próprios, nunca perdidos. */
      function colocaBloco(b) {
        if (b.classList.contains("ld-tit") || b.classList.contains("ld-sub")) b.setAttribute("data-kn", "1");
        /* bloco de cronograma comprido começa em folha própria: 28 etapas cabem numa folha, e o cabeçalho dos meses não fica no pé da anterior */
        if (b.getAttribute("data-nova") === "1" && corpo.children.length) novaFolha([]);
        if (b.tagName === "TABLE" && b.classList.contains("ld-split")) { colocaTabela(b); return; }
        corpo.appendChild(b);
        if (cabe(corpo)) return;
        if (corpo.children.length > 1) {
          corpo.removeChild(b);
          var junto = carregaKn();
          novaFolha(junto);
          corpo.appendChild(b);
          if (cabe(corpo)) return;
        }
        if (b.classList.contains("ld-it") && b.children.length > 1) {
          corpo.removeChild(b);
          var filhos = [].slice.call(b.children);
          contRot = b.getAttribute("data-cont") || String((b.firstElementChild && b.firstElementChild.textContent) || "").split(/\s+/).slice(0, 2).join(" ");
          /* VALOR, BDI, VALOR COM BDI e QUANTIDADE do mesmo bloco não se separam entre folhas: viram um bloco só */
          var itvs = filhos.filter(function (c) { return c.classList && c.classList.contains("ld-itv"); });
          if (itvs.length > 1) {
            var grp = doc.createElement("div"); grp.className = "ld-itvs";
            b.insertBefore(grp, itvs[0]);
            itvs.forEach(function (x) { grp.appendChild(x); });
            filhos = [].slice.call(b.children);
          }
          filhos.forEach(function (c, i) {
            if (c.tagName === "TABLE" && c.classList.contains("ld-t")) {
              c.classList.add("ld-split");
              /* a última linha de dados fica junto da linha de TOTAL (que não pode ficar sozinha no alto da folha seguinte) */
              var rr = c.tBodies[0] ? c.tBodies[0].rows : [];
              if (rr.length > 1) rr[rr.length - 2].classList.add("kn");
            }
            if (i === 0) { c.setAttribute("data-kn", "1"); c.setAttribute("data-itt", "1"); }
            colocaBloco(c);
          });
          contRot = "";
          return;
        }
        erros.push("um bloco (" + String(b.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60) + ") é mais alto que a folha");
      }
      [].slice.call(sec.children).forEach(colocaBloco);
    });
    raiz.removeChild(fonte);
    [].slice.call(raiz.querySelectorAll("template.ld-tpl")).forEach(function (t) { t.parentNode.removeChild(t); });
    /* NUNCA corpo cortado: depois de paginar, toda `.ld-corpo` tem de caber. Se alguma não couber, o gerador acusa (a página e o que sobrou),
       em vez de entregar um documento ao órgão com linha ou total faltando. */
    [].slice.call(saida.querySelectorAll(".pag")).forEach(function (el) { el.innerHTML = el.innerHTML.replace("{{tot}}", String(n)); });
    /* 23/11/2026 (Rogério): o campo de assinatura vai no FIM DE CADA PARTE (planilha, resumo, composições, cronograma, BDI,
       encargos...), na última folha dela, e não no pé de todas as folhas. A carta tem a assinatura dela no corpo e não conta aqui. */
    var ultimaDaSec = {};
    [].slice.call(saida.querySelectorAll(".ld-pg")).forEach(function (pg) {
      var t = pg.getAttribute("data-t");
      if (t === "cartaA" || t === "cartaB") return;
      var a = pg.querySelector(".ld-ass");
      if (!a) return;
      var k = pg.getAttribute("data-sec") || "0";
      if (ultimaDaSec[k]) ultimaDaSec[k].parentNode.removeChild(ultimaDaSec[k]);
      ultimaDaSec[k] = a;
    });
    [].slice.call(saida.querySelectorAll(".ld-corpo")).forEach(function (c, k) {
      if (c.scrollHeight > c.clientHeight + 1) erros.push("a folha " + (k + 1) + " tem conteúdo que não cabe (" + (c.scrollHeight - c.clientHeight) + " px a mais)");
    });
    if (erros.length) throw new Error("O documento sairia cortado: " + erros.slice(0, 3).join("; ") + (erros.length > 3 ? " e mais " + (erros.length - 3) : "") + ".");
    return n;
  }

  /* página HTML completa (navegador sem tela / janela própria) */
  function documento(htmlRaiz, titulo) {
    return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(titulo || "Proposta") + '</title>' +
      '<style>html,body{margin:0;padding:0;background:#fff}@media screen{body{background:#5b6b7b;padding:10px 0}}</style></head><body>' + htmlRaiz + '</body></html>';
  }

  /* =====================================================================
   * ESCOLHA DAS SEÇÕES DA PROPOSTA DO LICITANTE (painel antes de gerar; motor puro, sem DOM)
   * Padrão pedido pelo dono (26/11/2026): saem carta, planilha, resumo, composições, próprias, auxiliares, cronograma, BDI e encargos;
   * NÃO saem custo por item, detalhamento dos quantitativos, consumo de insumos e curva ABC (ligáveis no painel).
   * A escolha fica em `prefs.pacoteSecoes = { conta: {id:bool}, porLicitante: { <cnpj só dígitos>: {id:bool} } }` (por empresa da conta e,
   * quando o certame traz o licitante, por licitante). O modo automático não abre painel: usa a gravada, ou o padrão.
   * Ordem = a do documento. `aviso` = o que o edital costuma exigir quando a seção está desligada (só avisa, nunca bloqueia).
   * ===================================================================== */
  var SECOES_PACOTE = [
    { id: "carta", rotulo: "Carta-proposta", padrao: true },
    { id: "sintetico", rotulo: "Planilha orçamentária", padrao: true },
    { id: "resumoEtapas", rotulo: "Resumo por etapa", padrao: true },
    { id: "custosItem", rotulo: "Custo por item (material, mão de obra e equipamento)", padrao: false, aviso: "O item 7.20 do edital pede o custo de material, mão de obra e equipamento por item." },
    { id: "analitico", rotulo: "Composições de preços unitários", padrao: true },
    { id: "composicoesProprias", rotulo: "Composições próprias", padrao: true },
    { id: "auxiliares", rotulo: "Composições auxiliares", padrao: true },
    { id: "cronograma", rotulo: "Cronograma físico-financeiro", padrao: true },
    { id: "bdi", rotulo: "Composição do BDI", padrao: true },
    { id: "encargos", rotulo: "Encargos sociais", padrao: true },
    { id: "quantitativos", rotulo: "Detalhamento dos quantitativos", padrao: false },
    { id: "consumoInsumos", rotulo: "Consumo de insumos por serviço", padrao: false },
    { id: "curvaAbc", rotulo: "Curva ABC", padrao: false }
  ];
  function secoesPacote() { return SECOES_PACOTE.map(function (x) { return { id: x.id, rotulo: x.rotulo, padrao: x.padrao, aviso: x.aviso || "" }; }); }
  function secoesPadraoPacote() { var o = {}; SECOES_PACOTE.forEach(function (x) { o[x.id] = x.padrao; }); return o; }
  function chaveLicitante(lic) {
    var l = lic && lic.licitante;
    return l ? s(l.cnpj).replace(/\D+/g, "") : "";
  }
  /* escolha vigente: padrão <- a da conta <- a do licitante. Só ids conhecidos e booleanos entram (dado estragado nunca desliga/liga por acidente). */
  /* Seção que o edital exige: a conferência do item 7.20 (custo por item) vale para toda licitação ativa. Sem escolha EXPLÍCITA gravada, a exigida fica ligada. */
  function secoesExigidas(lic) {
    var o = {};
    if (lic && lic.ativo) o.custosItem = true;
    return o;
  }
  function secoesDoPacote(prefs, chave, exigidas) {
    var out = secoesPadraoPacote(), g = prefs && prefs.pacoteSecoes;
    if (!temEscolhaPacote(prefs, chave)) { Object.keys(exigidas || {}).forEach(function (id) { if (exigidas[id] && id in out) out[id] = true; }); return out; }
    function aplica(src) {
      if (!src || typeof src !== "object") return;
      Object.keys(out).forEach(function (id) { if (typeof src[id] === "boolean") out[id] = src[id]; });
    }
    if (g && typeof g === "object") { aplica(g.conta); if (chave && g.porLicitante) aplica(g.porLicitante[chave]); }
    return out;
  }
  /* a pessoa já escolheu (na conta ou para este licitante)? Sem escolha gravada, o app cai no modelo da prévia e depois no padrão. */
  function temEscolhaPacote(prefs, chave) {
    var g = prefs && prefs.pacoteSecoes;
    return !!(g && typeof g === "object" && ((g.conta && typeof g.conta === "object") || (chave && g.porLicitante && typeof g.porLicitante === "object" && g.porLicitante[chave])));
  }
  /* grava (muda `prefs`; quem chama salva). Com licitante: só dele; sem: a da conta. Idempotente. */
  function gravarSecoesPacote(prefs, chave, secoes) {
    if (!prefs || typeof prefs !== "object") return prefs;
    var g = (prefs.pacoteSecoes && typeof prefs.pacoteSecoes === "object") ? prefs.pacoteSecoes : {}, esc = {};
    SECOES_PACOTE.forEach(function (x) { esc[x.id] = secoes && typeof secoes[x.id] === "boolean" ? secoes[x.id] : x.padrao; });
    if (chave) { g.porLicitante = (g.porLicitante && typeof g.porLicitante === "object") ? g.porLicitante : {}; g.porLicitante[chave] = esc; }
    else g.conta = esc;
    prefs.pacoteSecoes = g;
    return prefs;
  }
  /* o que se passa a gerar()/montar() como `opcoes.secoes`: só os ids desligados, explícitos */
  function secoesParaGerar(escolha) {
    var o = {};
    SECOES_PACOTE.forEach(function (x) { if (escolha && escolha[x.id] === false) o[x.id] = false; });
    return o;
  }
  /* =====================================================================
   * ENCARGOS SOCIAIS DA PROPOSTA — escolha da empresa (lic.encargosProposta) e tabela própria por CNPJ
   * A tabela própria fica em `prefs.encargosEmpresa = { porLicitante: { <cnpj só dígitos>: { valores: { A1: {horista, mensalista}, ... }, atualizado: "AAAA-MM-DD" } } }`
   * (mesmo molde de prefs.pacoteSecoes). Os totais nunca são guardados: saem da soma das linhas (EncargosTab.construir).
   * ===================================================================== */
  var UFS_BR_ENC = "AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO".split(" ");
  /* UF do orçamento: orc.uf; vazia, a do fim de orc.obra.local ("Morada Nova/CE") */
  function ufDoOrcamento(orc) {
    var uf = s(orc && orc.uf).toUpperCase(), origem = uf ? "orcamento" : "";
    if (!uf) {
      var mUf = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(semAcento(s(orc && orc.obra && orc.obra.local)).toUpperCase());
      if (mUf && UFS_BR_ENC.indexOf(mUf[1]) >= 0) { uf = mUf[1]; origem = "obra"; }
    }
    return { uf: uf, origem: origem };
  }
  /* regime do orçamento: o das tabelas do edital (tab.desonerado); sem ele, orc.desonerado; sem ele, null (nunca se escolhe no escuro) */
  function regimeDoOrcamento(orc, tab) {
    if (tab && (tab.desonerado === true || tab.desonerado === false)) return tab.desonerado;
    if (orc && (orc.desonerado === true || orc.desonerado === false)) return orc.desonerado;
    return null;
  }
  /* a tabela SINAPI oficial da UF e do regime do orçamento (a de competência mais recente), ou o que falta */
  function sinapiDaEscolha(orc, tab) {
    var ET = _dep("EncargosTab"), uf = ufDoOrcamento(orc).uf, reg = regimeDoOrcamento(orc, tab), falta = [], t = null;
    if (!uf) falta.push("a UF do orçamento");
    if (reg === null) falta.push("o regime (desonerado ou não desonerado) do orçamento");
    if (!falta.length) {
      t = ET && ET.maisRecente ? ET.maisRecente(uf, reg === true ? "desonerado" : "nao_desonerado") : null;
      if (!t) falta.push("a tabela SINAPI de " + uf + " (" + (reg === true ? "desonerado" : "não desonerado") + ") na base");
    }
    return { tab: t, uf: uf, regime: reg, falta: falta };
  }
  function chaveEncargos(lic, empresa) { return chaveLicitante(lic) || s(empresa && (empresa.cnpj || empresa._chaveEncargos)).replace(/\D+/g, ""); }
  /* tabela cadastrada para o CNPJ: só devolve com valores numéricos válidos; dado estragado = como se não houvesse */
  function encargosEmpresaDe(cad, chave) {
    var g = cad && typeof cad === "object" ? cad : null, e = g && chave && g.porLicitante && g.porLicitante[chave];
    if (!e || typeof e !== "object" || !e.valores || typeof e.valores !== "object") return null;
    var ok = {}, n = 0;
    Object.keys(e.valores).forEach(function (k) {
      var v = e.valores[k];
      if (!v || typeof v !== "object") return;
      var h = Number(v.horista), m = Number(v.mensalista);
      if (!isFinite(h) || !isFinite(m) || h < 0 || m < 0 || h > 200 || m > 200) return;
      ok[k] = { horista: h, mensalista: m }; n++;
    });
    return n ? { valores: ok, atualizado: s(e.atualizado) } : null;
  }
  /* grava (muda `prefs`; quem chama salva). `valores` = { A1: {horista, mensalista}, ... } já validados. Idempotente. */
  function gravarEncargosEmpresa(prefs, chave, valores, hoje) {
    if (!prefs || typeof prefs !== "object" || !chave) return prefs;
    var g = (prefs.encargosEmpresa && typeof prefs.encargosEmpresa === "object") ? prefs.encargosEmpresa : {};
    g.porLicitante = (g.porLicitante && typeof g.porLicitante === "object") ? g.porLicitante : {};
    var v = {};
    Object.keys(valores || {}).forEach(function (k) { v[k] = { horista: Number(valores[k].horista) || 0, mensalista: Number(valores[k].mensalista) || 0 }; });
    g.porLicitante[chave] = { valores: v, atualizado: s(hoje) };
    prefs.encargosEmpresa = g;
    return prefs;
  }
  function dataBr(t) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s(t)); return m ? m[3] + "/" + m[2] + "/" + m[1] : s(t); }

  /* avisos de seção desligada que o edital costuma pedir (nunca bloqueia) */
  function avisosDeSecoes(escolha, exigidas) {
    var out = [];
    SECOES_PACOTE.forEach(function (x) { if (x.aviso && escolha && escolha[x.id] === false && (!exigidas || exigidas[x.id])) out.push('Seção "' + x.rotulo + '" desligada. ' + x.aviso); });
    return out;
  }

  var LicitacaoDocs = {
    montar: montar, html: html, gerar: gerar, pendencias: pendencias, paginar: paginar, documento: documento,
    elaborarCronograma: elaborarCronograma, empresaDoCertame: empresaDoCertame, anonimizar: anonimizar, temLicitante: temLicitante, conferirEdital: conferirEdital,
    baseDe: baseDe, regimeProjeto: regimeProjeto, parseEncargos: parseEncargos, parseBdi: parseBdi, quadroBdi: quadroBdi, formulaBdiPadrao: formulaBdiPadrao, conferirValores: conferirValores,
    css: CSS,
    secoesPacote: secoesPacote, secoesPadraoPacote: secoesPadraoPacote, chaveLicitante: chaveLicitante, secoesDoPacote: secoesDoPacote, secoesExigidas: secoesExigidas, temEscolhaPacote: temEscolhaPacote,
    gravarSecoesPacote: gravarSecoesPacote, secoesParaGerar: secoesParaGerar, avisosDeSecoes: avisosDeSecoes,
    ufDoOrcamento: ufDoOrcamento, regimeDoOrcamento: regimeDoOrcamento, sinapiDaEscolha: sinapiDaEscolha, chaveEncargos: chaveEncargos,
    encargosEmpresaDe: encargosEmpresaDe, gravarEncargosEmpresa: gravarEncargosEmpresa,
    _util: { fmt: fmt, R: R, norm: norm, parecido: parecido, arr: arr, prazoExt: prazoExt, diasDoTexto: diasDoTexto, objetoDaCarta: objetoDaCarta, dataExtensoUpper: dataExtensoUpper }
  };
  global.LicitacaoDocs = LicitacaoDocs;
  if (typeof module !== "undefined" && module.exports) module.exports = LicitacaoDocs;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
