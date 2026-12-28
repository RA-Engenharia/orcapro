/* =====================================================================
 * pesocarga.js (PesoCarga) — QUANTO PESA E QUANTO OCUPA A CARGA DE UM PEDIDO DE COMPRA (motor PURO, ES5). 28/12/2026.
 *
 * Pedido do Rogério: "quando fazer um pedido vamos saber o peso do frete". O pedido já tem descrição, unidade e quantidade de cada item; daqui sai o peso,
 * sempre em kg E em kN ("pra ficar fácil para os leigos"): kg primeiro, que é o que o motorista e o fornecedor leem.
 *
 *   deItem({ descricao, unidade, quantidade }) → { kg, m3, como, ref } | { motivo } | { semCarga: true }
 *   dePedido(itens) → { n, comPeso, kg, m3, comVolume, itens: [...], faltam: [...] }
 *   frase(r) · html(r)
 *
 * ⚠ É INFORMAÇÃO DE CARGA, NÃO É DINHEIRO: o frete em R$ continua sendo o do pedido. Nada aqui liga, soma ou corrige valor, e nada é gravado.
 * ⚠ A LEITURA É DA DESCRIÇÃO DO ITEM, e por isso cada peso diz DE ONDE veio ("lido como tê de PVC soldável 25"): a pessoa confere. Descrição que não diz a
 *   peça e a bitola fica SEM PESO e entra na contagem do que falta; nunca um valor de reserva.
 * ⚠ A ORDEM IMPORTA: o que o próprio item declara (unidade em kg, "50 KG", "3,48 KG/M") vale mais que qualquer tabela.
 * Teste: node tools/test-pesocarga.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function D() { return dep("PesoCargaDados", "./pesocargadados.js"); }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, casas) { var s = Number(v).toFixed(casas).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return s.join(","); }
  /* número como a pessoa escreve: "1.250,5", "2,5", "0.5" */
  function num(v) { if (typeof v === "number") return isFinite(v) ? v : 0; var s = txt(v).trim(); if (/,/.test(s)) s = s.replace(/\./g, "").replace(",", "."); var n = parseFloat(s); return isFinite(n) ? n : 0; }
  /* maiúsculo, sem acento, sem o * do SINAPI ("*2,5 X 30* CM"), "×" vira X */
  function norma(s) { s = txt(s); s = s.replace(/[º°]/g, " GRAUS ").replace(/[²]/g, "2").replace(/[³]/g, "3"); try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* sem normalize */ } return s.toUpperCase().replace(/\*/g, " ").replace(/×/g, "X").replace(/[“”″]/g, '"').replace(/\s+/g, " ").trim(); }
  var G = 9.80665, RHO_ACO = 7850;   /* CGPM 1901; aço das barras, a massa específica da ABNT NBR 7480 */
  function kgDe(m3, kNm3) { return m3 * kNm3 * 1000 / G; }

  /* a unidade: quantas peças ela vale e de que natureza é */
  function unidade(u) {
    var s = norma(u).replace(/[.\s]/g, ""), m;
    if (/^(H|HS|HORA|HORAS|MES|DIA|DIAS|DIARIA|KWH|MXMES|UNXMES|M2XMES|M\/MES|CHP|CHI|KM|TKM|TXKM|M3XKM|VB|VERBA)$/.test(s)) return { t: "nada" };
    if (/^(KG|KGS|QUILO|QUILOS)$/.test(s)) return { t: "kg", f: 1 };
    if (/^(G|GR|GRAMA|GRAMAS)$/.test(s)) return { t: "kg", f: 0.001 };
    if (/^(T|TN|TON|TONELADA|TONELADAS)$/.test(s)) return { t: "kg", f: 1000 };
    if (/^(M3|MC)$/.test(s)) return { t: "m3" };
    if (/^M2$/.test(s)) return { t: "m2" };
    if (/^(M|ML|MT|MTS|METRO|METROS)$/.test(s)) return { t: "m", f: 1 };
    if ((m = /^(SC|SACO|BD|BALDE|LT|LATA|GL|CX|PCT)?(\d+(?:,\d+)?)KG$/.exec(s))) return { t: "un", f: 1, kg: num(m[2]) };
    if (/^(MIL|MILHEIRO|MILH|MLH)$/.test(s)) return { t: "un", f: 1000 };
    if (/^(CENTO|CT)$/.test(s)) return { t: "un", f: 100 };
    if (/^(PAR|PARES)$/.test(s)) return { t: "un", f: 2 };
    if (/^(UN|UND|UNID|UNIDADE|UNIDADES|PC|PCA|PCS|PECA|PECAS|CJ|JG|BR|BARRA|BARRAS|SC|SACO|SACOS|BD|BALDE|LT|LATA|GL|GALAO|CX|CAIXA|PCT|PACOTE|RL|ROLO|FD|TB|TUBO|CH|CHAPA|FL|PT)$/.test(s)) return { t: "un", f: 1, embalagem: /^(SC|SACO|SACOS)$/.test(s) };
    return { t: "?", u: s };
  }

  /* ------------------------------------------------------------ as peças do hidrossanitário, pela descrição */
  var LINHAS = { pvc_soldavel: "PVC soldável", pvc_esgoto: "PVC esgoto série normal", pvc_serie_r: "PVC esgoto série reforçada", cpvc: "CPVC", ppr: "PPR" };
  var NOMES = { tubo: "tubo", joelho90: "joelho 90°", joelho45: "joelho 45°", curva90: "curva 90°", curva90_curta: "curva 90° curta", curva45: "curva 45°", te: "tê", te_reducao: "tê de redução", te_inspecao: "tê de inspeção", juncao: "junção simples", juncao_dupla: "junção dupla",
    luva: "luva", luva_correr: "luva de correr", luva_reducao: "luva de redução", bucha: "bucha de redução curta", bucha_longa: "bucha de redução longa", reducao: "redução excêntrica", uniao: "união", cap: "cap", plug: "plugue", adaptador: "adaptador curto", terminal_ventilacao: "terminal de ventilação",
    joelho_bucha: "joelho com bucha de latão", te_bucha: "tê com bucha de latão", luva_bucha: "luva com bucha de latão", caixa_sifonada: "caixa sifonada", ralo_sifonado: "ralo sifonado", ralo_seco: "ralo seco" };
  function linhaDe(s) {
    if (/ELETRODUT|ELETRIC|CORRUGAD|\bPBA\b|DEFOFO|OCRE|COLETOR|GEOMECANIC|DRENAG|\bDRENO|IRRIGA|INCENDIO|FERRO|CERAMIC|CONCRETO|\bACO\b|COBRE|POLIETILENO|PEAD|\bPEX\b|\bGAS\b|MANGUEIRA/.test(s.replace(/BUCHA DE LATAO/g, ""))) return null;
    if (/\bCPVC\b/.test(s)) return "cpvc";
    if (/\bPP-?R\b/.test(s)) return "ppr";
    if (/SERIE (R|REFORCADA)\b|\bSR\b/.test(s)) return "pvc_serie_r";
    if (/ESGOTO|SERIE NORMAL|\bSN\b/.test(s)) return "pvc_esgoto";
    if (/SOLDAVEL/.test(s)) return "pvc_soldavel";
    return null;
  }
  function tipoDe(s, lin) {
    var esg = /esgoto|serie_r/.test(lin), latao = /LATAO/.test(s), ang = /\b45\b/.test(s) && !/\b45 ?MM/.test(s) ? "45" : (/\b90\b/.test(s) ? "90" : ""), red = /REDUCAO/.test(s);
    if (/^TUBO\b/.test(s)) return "tubo";
    if (/^(JOELHO|COTOVELO)\b/.test(s)) return red ? null : latao ? "joelho_bucha" : /ROSC|VISITA|BOLSA DUPLA/.test(s) ? null : ang ? "joelho" + ang : null;
    if (/^CURVA\b/.test(s)) return /ROSC|TRANSP/.test(s) || !ang ? null : "curva" + ang + (/CURTA/.test(s) ? "_curta" : "");
    if (/^TE\b/.test(s)) return /INSPECAO/.test(s) ? "te_inspecao" : /ROSC|MISTURADOR|DUPLA CURVA/.test(s) && !latao ? null : latao ? "te_bucha" : red && !esg ? "te_reducao" : "te";
    if (/^JUNCAO\b/.test(s)) return /INVERTID/.test(s) ? null : /DUPLA/.test(s) ? "juncao_dupla" : "juncao";
    if (/^LUVA\b/.test(s)) return /CORRER/.test(s) ? "luva_correr" : red ? "luva_reducao" : latao ? "luva_bucha" : /ROSC|ELETROFUS/.test(s) ? null : "luva";
    if (/^BUCHA\b/.test(s)) return !red ? null : /LONGA/.test(s) ? "bucha_longa" : "bucha";
    if (/^REDUCAO\b/.test(s)) return "reducao";
    if (/^UNIAO\b/.test(s)) return /ROSC|FLANGE|BUCHA|TRANSIC/.test(s) ? null : "uniao";
    if (/^(CAP|TAMPAO)\b/.test(s)) return "cap";
    if (/^PLU?G/.test(s)) return /ROSC/.test(s) ? null : "plug";
    if (/^ADAPTADOR\b/.test(s)) return /FLANGE|CAIXA/.test(s) ? null : "adaptador";
    if (/^TERMINAL DE VENTILACAO/.test(s)) return "terminal_ventilacao";
    return null;
  }
  /* as bitolas: "32 X 25 MM", "25 MM X 3/4\"", "DN 50 X 50 X 50", "DN 100 MM", "25MM". Ângulo, norma, PN, parênteses e comprimento saem antes */
  function bitolas(s) {
    var t = s.replace(/\([^)]*\)/g, " ").replace(/\b(45|90) ?GRAUS/, " ").replace(/NBR[ -]?\d+/g, " ").replace(/\b(CLASSE )?PN ?\d+\b/g, " ").replace(/\b(BARRA|VARA)S?( DE| COM)? ?\d+ ?M\b/g, " ").replace(/\b\d+ ?M\b/g, " ");
    var q = "(\\d+(?: \\d+\\/\\d+|\\/\\d+|,\\d+)?)", m = new RegExp(q + ' ?(?:MM|")? ?X ?' + q).exec(t);
    if (m) return [m[1], m[2]];
    t = t.replace(/^(JOELHO|COTOVELO|CURVA|TE)([^0-9]*)\b(45|90)\b(?! ?MM)/, "$1$2 ");
    m = /\bDN ?(\d+)/.exec(t) || /\b(\d+) ?MM\b/.exec(t) || /\b(\d{2,3})\b/.exec(t); return m ? [m[1], ""] : null;
  }
  function pecaHidro(s) {
    var d = D(), lin, tp, b, k, it, m;
    if ((m = /^(CAIXA SIFONADA|RALO SIFONADO|RALO SECO)\b/.exec(s))) {
      if (!/FERRO|INOX|LATAO/.test(s) && (k = /(\d+) ?X ?(\d+)(?: ?X ?(\d+))?/.exec(s))) { tp = m[1] === "CAIXA SIFONADA" ? "caixa_sifonada" : m[1] === "RALO SECO" ? "ralo_seco" : "ralo_sifonado"; it = d.pecas.peca[tp + "|" + k.slice(1).filter(Boolean).join("x") + "|"]; if (it) return { g: it[0], ref: d.docs[it[1]], como: "lido como " + NOMES[tp] + " " + k.slice(1).filter(Boolean).join(" x ") }; }
      return null;
    }
    lin = linhaDe(s); if (!lin) return null; tp = tipoDe(s, lin); if (!tp) return null; b = bitolas(s); if (!b) return null;
    if (tp === "tubo") {
      if (lin === "ppr") { m = /PN ?(\d+)/.exec(s); if (!m) return null; k = d.tubos["ppr." + m[1]]; } else k = d.tubos[lin];
      if (!k || k.kgm[b[0]] == null) return null;
      m = /\b(\d+(?:,\d+)?) ?M(?:ETROS)?\b/.exec(s); return { tubo: 1, kgm: k.kgm[b[0]], dn: num(b[0]), barra: m ? num(m[1]) : null, ref: k.ref, como: "lido como tubo de " + LINHAS[lin] + " " + b[0] };
    }
    var P = d.pecas[lin] || {}, d2 = b[1] && b[1] !== b[0] ? b[1] : ""; it = P[tp + "|" + b[0] + "|" + d2] || (tp === "te" && d2 ? P["te_reducao|" + b[0] + "|" + d2] : null);
    return it ? { g: it[0], ref: d.docs[it[1]] + (it[2] ? ", p. " + it[2] : ""), como: "lido como " + (NOMES[tp] || tp) + " de " + LINHAS[lin] + " " + b[0] + (d2 ? " x " + d2 : "") } : null;
  }

  /* ------------------------------------------------------------ granel, madeira, chapa e bloco: ABNT NBR 6120 */
  function palavras(s) { return s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(" ").filter(Boolean).map(function (w) { return w.length > 3 && w.charAt(w.length - 1) === "s" ? w.slice(0, -1) : w; }).join(" "); }
  function material(s) {   /* a mesma busca por palavra inteira e na mesma ordem do js/bimpeso.js */
    var ws = " " + palavras(s) + " ", L = D().nbr, i, j;
    for (i = 0; i < L.length; i++) for (j = 0; j < L[i][3].length; j++) if (ws.indexOf(" " + palavras(L[i][3][j]) + " ") >= 0) return { nome: L[i][0], g: L[i][1], ref: L[i][2] };
    return null;
  }
  function comeco(s, n) { return s.split(/[ ,\/-]+/).slice(0, n).join(" "); }
  function gama(p) { return br(p.g, p.g % 1 ? 1 : 0) + " kN/m³ (" + p.nome.toLowerCase().replace(/\s*\(([^)]*)\)/g, ", $1") + ")"; }
  var MADEIRA = /^(TABUA|SARRAFO|PONTALETE|CAIBRO|VIGA|VIGOTA|RIPA|RIPAO|PRANCHA|PRANCHAO|BARROTE)\b/;

  function deItem(it) {
    it = it || {}; if (!D()) return { motivo: "os dados de peso não carregaram" };
    var s = norma(it.descricao), q = num(it.quantidade), U = unidade(it.unidade), m, p, a, b, c, v, w;
    if (U.t === "nada" || /^(FRETE|LOCACAO|ALUGUEL|MAO DE OBRA|SERVICO|TAXA|TARIFA)\b/.test(s)) return { semCarga: true };
    if (!(q > 0)) return { motivo: "item sem quantidade" };
    function R(kgT, m3T, como, ref) { return { kg: kgT, m3: m3T == null ? null : m3T, como: como, ref: ref || "" }; }
    function resiste() { return /(CAPACIDADE|CARGA|RESISTENCIA)[^0-9]*$/.test(s.slice(0, m.index)); }   /* "CAPACIDADE 500 KG" e "CARGA 100 KG/M" são resistência, não peso */
    var N = "(\\d+(?:[.,]\\d+)?)";
    if (U.t === "kg") return R(q * U.f, null, "a unidade do item já é peso");
    /* o peso escrito no próprio item */
    if (U.t === "m" && (m = new RegExp(N + " ?KG ?/ ?M(?![0-9A-Z])").exec(s)) && !resiste()) return R(q * num(m[1]), null, m[1] + " kg/m, escrito no item");
    if (U.t === "m2" && (m = new RegExp(N + " ?KG ?/ ?M2").exec(s)) && !resiste()) return R(q * num(m[1]), null, m[1] + " kg/m², escrito no item");
    if (U.t === "un" && U.kg) return R(q * U.kg, null, br(U.kg, U.kg % 1 ? 1 : 0) + " kg por unidade, escrito na unidade");
    if (U.t === "un") {
      m = new RegExp("(?:SACO|\\bSC|EMBALAGEM|BALDE|LATA|FRASCO|CARRETEL|PACOTE|BARRICA|GALAO|POTE|BISNAGA|CARTUCHO|BOMBONA)[^0-9]{0,18}" + N + " ?(KG|GRS|GR|G)\\b").exec(s) || (U.embalagem ? new RegExp(N + " ?(KG)\\b").exec(s) : null);
      if (m) return R(q * U.f * num(m[1]) * (m[2] === "KG" ? 1 : 0.001), null, m[1] + (m[2] === "KG" ? " kg" : " g") + " por embalagem, escrito no item");
      if (U.embalagem) return { motivo: "falta o peso do saco na descrição (ex.: 50 kg)" };
    }
    if (U.t === "m3") { p = material(comeco(s, 4)); return p && !/^(AGUA|ESCAVA|TRANSPORTE|CARGA|ATERRO|REATERRO|DEMOLI|REMOCAO)/.test(s) ? R(kgDe(q, p.g), q, gama(p), p.ref) : { motivo: "a NBR 6120 não traz o peso específico deste material pelo nome escrito" }; }
    /* tubo e conexão */
    p = pecaHidro(s);
    if (p && p.tubo) {
      var metros = U.t === "m" ? q : (U.t === "un" && p.barra > 0 && p.barra <= 12 ? q * U.f * p.barra : 0);
      if (metros) return R(metros * p.kgm, metros * p.dn * p.dn / 1e6, p.como + (U.t === "un" ? ", barra de " + br(p.barra, p.barra % 1 ? 1 : 0) + " m" : ""), p.ref);
      if (U.t === "un") return { motivo: "falta o comprimento da barra na descrição (ex.: barra 6 m)" };
    }
    if (p && p.g && U.t === "un") return R(q * U.f * p.g / 1000, null, p.como, p.ref);
    if (U.t === "un" && (m = /CAIXA D ?'? ?AGUA.*?(\d[\d.]*) ?(L|LITROS?)\b/.exec(s)) && !/FIBRA|POLIESTER|INOX|CONCRETO|TAMPA PARA|TORNEIRA|BOIA/.test(s)) { v = num(m[1].replace(/\./g, "")); c = D().caixas[String(v)]; if (c) return R(q * c[0] / 1000, q * v / 1000, "caixa de polietileno de " + br(v, 0) + " L com tampa, vazia; ocupa pelo menos o volume dela", c[1]); }
    /* barra de aço de armadura vendida por metro ou por barra */
    if (/^(VERGALHAO|BARRA DE ACO|ACO CA|FERRO CA|ACO)\b.*\bCA ?-? ?(25|50|60)\b/.test(s) && !/ROSCA/.test(s) && (m = new RegExp(N + " ?MM").exec(s))) {
      a = num(m[1]); b = U.t === "m" ? q : ((c = /\b(\d+(?:,\d+)?) ?M\b/.exec(s)) && U.t === "un" ? q * U.f * num(c[1]) : 0);
      if (b) return R(b * Math.PI * a * a / 4e6 * RHO_ACO, null, "barra de aço de " + m[1] + " mm, massa nominal", "ABNT NBR 7480 (7.850 kg/m³)");
      return { motivo: "falta o comprimento da barra na descrição (ex.: barra 12 m)" };
    }
    /* madeira serrada por metro: seção escrita no item */
    if (U.t === "m" && MADEIRA.test(s) && (m = new RegExp(N + " ?(?:CM)? ?X ?" + N + " ?CM").exec(s)) && (p = material(/MISTA|PINUS/.test(s) ? "PINUS" : s.slice(s.indexOf("EM ") + 3))) && p.g < 13) { v = num(m[1]) * num(m[2]) / 1e4 * q; return R(kgDe(v, p.g), v, "seção " + m[1] + " x " + m[2] + " cm, " + gama(p), p.ref); }
    /* chapa e placa por m²: espessura escrita no item */
    if (U.t === "m2" && (m = new RegExp("\\bE ?= ?" + N + " ?(MM|CM)").exec(s) || new RegExp("ESPESSURA(?: DE)? ?" + N + " ?(MM|CM)").exec(s))) {
      w = /MADEIRA COMPENSADA|COMPENSADO/.test(s) ? "COMPENSADO DE RESINOSA" : comeco(s, 6); p = material(w);
      if (p && /^(CHAPA|PLACA|PAINEL|VIDRO|GRANITO|MARMORE|PORCELANATO|PISO|OSB|MDF|COMPENSADO)/.test(s) && !/GESSO|TELHA/.test(s)) { v = num(m[1]) / (m[2] === "MM" ? 1000 : 100) * q; return R(kgDe(v, p.g), v, "espessura de " + m[1] + " " + m[2].toLowerCase() + ", " + gama(p), p.ref); }
    }
    /* bloco e tijolo */
    if (U.t === "un" && /^(BLOCO|TIJOLO)\b/.test(s) && (m = new RegExp(N + " ?X ?" + N + " ?X ?" + N + " ?(CM|MM)?").exec(s))) {
      a = [num(m[1]), num(m[2]), num(m[3])]; if (m[4] === "MM") a = a.map(function (x) { return x / 10; }); a.sort(function (x, y) { return x - y; }); v = a[0] * a[1] * a[2] / 1e6; var n = q * U.f, dim = m[1] + " x " + m[2] + " x " + m[3];
      p = /CELULAR/.test(s) ? material("CONCRETO CELULAR") : /CONCRETO/.test(s) ? material("BLOCO DE CONCRETO") : /MACICO/.test(s) ? material("TIJOLO MACICO") : /CERAMIC/.test(s) && /ESTRUTURAL|VERTICAL/.test(s) ? material("BLOCO CERAMICO") : null;
      if (/CONCRETO/.test(s) && !/CELULAR/.test(s)) {   /* o peso de catálogo do bloco inteiro, com a troca que a empresa fez para o fornecedor dela (js/blocos.js) */
        var B = dep("Blocos", "./blocos.js"), id = { "14x19x29": "29-inteiro", "14x19x39": "39-inteiro", "19x19x39": "39x19-inteiro" }[a.join("x")], pb = id && B && B.pesoDe ? num(B.pesoDe(id)) : 0;
        if (pb > 0) return R(n * pb, n * v, "bloco inteiro de concreto " + dim, "peso do catálogo de blocos do sistema");
      }
      if (p) return R(kgDe(n * v, p.g), n * v, "bloco de " + dim + " cm, " + gama(p), p.ref);
      if (/CERAMIC|FUROS|BAIANO/.test(s)) {   /* furo horizontal: o peso é o da parede pronta ÷ blocos por m² (junta de 1 cm). Inclui a argamassa: um pouco acima do bloco sozinho */
        var T = D().parede, i = T.cm.indexOf(a[0]); if (i >= 0) return R(n * T.kNm2[i] * 1000 / G * (a[1] + 1) * (a[2] + 1) / 1e4, n * v, "bloco cerâmico de " + dim + " cm, pelo peso da parede de " + br(a[0], a[0] % 1 ? 1 : 0) + " cm (inclui a argamassa: um pouco a mais)", T.ref);
      }
    }
    return { motivo: "a descrição não diz uma peça, um material e uma medida com peso conhecido" };
  }

  function dePedido(itens) {
    var r = { n: 0, comPeso: 0, comVolume: 0, kg: 0, m3: 0, itens: [], faltam: [] };
    (Array.isArray(itens) ? itens : []).forEach(function (it) {
      if (!it || !txt(it.descricao).trim()) return;
      var x = deItem(it); if (x.semCarga) return;
      x.descricao = txt(it.descricao); x.quantidade = it.quantidade; x.unidade = txt(it.unidade); r.n++; r.itens.push(x);
      if (x.kg != null) { r.comPeso++; r.kg += x.kg; if (x.m3 != null) { r.comVolume++; r.m3 += x.m3; } } else r.faltam.push(x);
    });
    return r;
  }
  function kgTxt(kg) { return br(kg, kg < 10 ? 2 : kg < 100 ? 1 : 0) + " kg"; }
  function kNTxt(kg) { var k = kg * G / 1000; return br(k, k >= 10 ? 1 : k >= 0.1 || k === 0 ? 2 : k >= 0.01 ? 3 : k >= 0.001 ? 4 : 5) + " kN"; }
  function peso(kg) { return kgTxt(kg) + " (" + kNTxt(kg) + ")"; }
  /* ⚠ com item sem peso a frase diz "pelo menos": total curto com cara de completo manda caminhão pequeno buscar carga grande */
  function frase(r) {
    if (!r || !r.comPeso) return "";
    return (r.comPeso < r.n ? "pelo menos " : "") + peso(r.kg) + (r.m3 >= 0.01 ? ", " + br(r.m3, 2) + " m³" : "") + (r.comPeso < r.n ? "; " + r.comPeso + " de " + r.n + " itens com peso conhecido" : "");
  }
  function html(r) {
    if (!r || !r.n) return "";
    var h = '<table class="tbl" style="font-size:12px;width:100%"><thead><tr><th>Item</th><th class="num">Peso (kg)</th><th class="num">Peso (kN)</th><th class="num">Volume</th><th>De onde vem</th></tr></thead><tbody>' + r.itens.map(function (x) {
      return "<tr><td>" + esc(x.descricao) + '</td><td class="num" style="white-space:nowrap">' + (x.kg == null ? "sem peso" : kgTxt(x.kg)) + '</td><td class="num" style="white-space:nowrap">' + (x.kg == null ? "" : kNTxt(x.kg)) + '</td><td class="num" style="white-space:nowrap">' + (x.m3 == null ? "" : br(x.m3, x.m3 < 0.1 ? 3 : 2) + " m³") + "</td><td>" + esc(x.motivo || x.como) + (x.ref ? '<br><span class="muted" style="font-size:11px">' + esc(x.ref) + "</span>" : "") + "</td></tr>";
    }).join("") + "</tbody></table>";
    return h + '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Peso do material, sem embalagem, palete e amarração. O volume conta tubos (na caixa que cada um ocupa), blocos, granel, madeira, chapas e caixas d\'água; conexão, saco e aço não entram nele.</p>';
  }

  var API = { VERSAO: 1, deItem: deItem, dePedido: dePedido, frase: frase, html: html, peso: peso };
  global.PesoCarga = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
