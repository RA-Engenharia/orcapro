/* =====================================================================
 * analiticobases.js — ANALÍTICO DAS BASES ESTADUAIS (IOPES, SICRO, SEINFRA,
 * ORSE, SETOP, SUDECAP, AGETOP/GOINFRA): composição → insumos, MO/MAT/EQ.
 *
 * ⚠ POR QUE UM MÓDULO À PARTE E NÃO O `Analitico`.
 *   O `Analitico` (js/analitico.js) é UM arquivo por vez — o da SINAPI da UF
 *   ativa — e carrega a trava de regime, a troca de UF e o aviso de outra
 *   competência que a SINAPI precisa. As bases estaduais são outra coisa: um
 *   orçamento mistura IOPES com SINAPI na mesma planilha, e cada base tem o
 *   SEU arquivo. Enfiar as duas no mesmo singleton faria um clique num item
 *   do IOPES descarregar o analítico da SINAPI (e vice-versa). Aqui há um
 *   cache por ARQUIVO, e a SINAPI não é tocada.
 *
 * ⚠ DEFEITO QUE ISTO FECHA (16/10/2026, cliente do ES): "não consigo abrir as
 *   composições analíticas do IOPES, só da SINAPI". As bases estaduais
 *   entravam só com o preço final (LACUNAS.md nº 26): sem desdobramento, sem
 *   MO/MAT/EQ e sem "Criar minha versão".
 *
 * O ARQUIVO (docs/ANALITICO-BASES-CONTRATO.md): o mesmo nome do sintético
 * da base com `-analitico.json` no lugar de `-current.json`
 * (data/iopes-ES-current.json → data/iopes-ES-analitico.json), no pacote e
 * no servidor (/analitico/). Gerado pelos robôs tools/analitico-<base>.js,
 * que conferem cada composição contra o preço do sintético.
 *
 * Lógica de nome/índice/conferência é pura e testável em Node
 * (tools/test-analitico-bases.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* bases que têm analítico próprio por aqui. SINAPI/SINAPI_DES ficam com o
     `Analitico`; PROPRIA traz os insumos dentro do próprio item. */
  var FORA = { SINAPI: 1, SINAPI_DES: 1, PROPRIA: 1, PROPRIO: 1, OUTRA: 1 };

  /* Base cujo órgão NÃO publica o detalhamento em arquivo aberto: o app diz
     isso de cara, em vez de tentar a rede e culpar a internet. Conferido em
     16/10/2026 (docs/ANALITICO-BASES-FONTES.md). */
  var SEM_PUBLICACAO = {
    SETOP: "A SETOP-MG só disponibiliza o detalhamento das composições de 2024 em diante dentro do SICOR, com login do órgão; a tabela pública de 2023 tem o analítico apenas em PDF. Por isso o OrçaPRO ainda não traz o desdobramento da SETOP para esta competência."
  };

  /* ===== SETOP-MG = SICOR-MG (DER-MG), 2026 =====
   * Quem publica a antiga SETOP é o SICOR-MG, com preço por REGIÃO e por mês. O analítico vem em UM arquivo por
   * região + mês + regime: setop-MG-<REGIAO>-<AAAA-MM>-<onerada|desonerada>-analitico.json[.gz], gerado de
   * RA-Equipe\licitacoes\fontes\sicor-mg (relatórios de composição do SICOR, conferidos: a soma das linhas = custo publicado).
   * ⚠ Sem remapeamento de preço: cada arquivo já é DA região. Região, mês e regime errados NUNCA são trocados em silêncio —
   *   o arquivo que não for exatamente o pedido é recusado e a mensagem diz qual combinação falta. */
  var SETOP_REGIOES = [
    { id: "CENTRAL", cat: "Central", rotulo: "Central" },
    { id: "JEQUITINHONHA_MUCURI", cat: "Jequitinhonha", rotulo: "Jequitinhonha/Mucuri" },
    { id: "LESTE", cat: "Leste", rotulo: "Leste" },
    { id: "NORTE", cat: "Norte", rotulo: "Norte" },
    { id: "SUL", cat: "Sul", rotulo: "Sul" },
    { id: "TRIANGULO_ALTO_PARNAIBA", cat: "Triangulo", rotulo: "Triângulo/Alto Paranaíba" }
  ];
  /* meses que TÊM arquivo (nos dois regimes e nas 6 regiões). Mês novo: gerar os 12 arquivos, subir no servidor e acrescentar aqui. */
  var SETOP_MESES = ["2026-01", "2026-04", "2026-07"];
  var SETOP_DESDE = "2024-01";   // antes disso a SETOP é a tabela de 2023 (sintético sem analítico, ver SEM_PUBLICACAO)

  function up(s) { return String(s == null ? "" : s).toUpperCase().trim(); }

  /* "05/2026", "2026-05", "2026-5" → "2026-05" (vazio se não reconhece) */
  function normComp(c) {
    var s = String(c || "").trim(), m;
    if ((m = /^(\d{4})-(\d{1,2})/.exec(s))) return m[1] + "-" + ("0" + m[2]).slice(-2);
    if ((m = /^(\d{1,2})\/(\d{4})$/.exec(s))) return m[2] + "-" + ("0" + m[1]).slice(-2);
    return "";
  }

  /* tolerância do contrato: max(R$ 0,02; 0,5% do custo unitário) */
  function tolerancia(cu) { return Math.max(0.02, Math.abs(Number(cu) || 0) * 0.005); }

  /* Razões MO/MAT/EQ (0..1) de uma composição DESCENDO nas sub-composições
     (puro). Sub-composição publicada como "serviço" (IOPES, SICRO: atividade
     auxiliar) não é material: a demolição manual do IOPES 010201 é feita de
     duas subs e saía 100% material. Memo + guarda de ciclo. */
  function razoesRec(porCodigo, cod, memo, trilha) {
    cod = String(cod);
    if (memo[cod]) return memo[cod];
    var c = porCodigo[cod];
    if (!c) return null;
    if (trilha[cod]) return null;
    trilha[cod] = 1;
    var mo = 0, mat = 0, eq = 0;
    var ins = Array.isArray(c.insumos) ? c.insumos : [];
    for (var i = 0; i < ins.length; i++) {
      var it = ins[i], ct = Number(it.custoTotal) || 0;
      if (ct <= 0) continue;
      var rz = (String(it.tipo).toUpperCase() === "COMPOSICAO" && !deOutraBase(it)) ? razoesRec(porCodigo, it.codigo, memo, trilha) : razoesDaLinha(it);
      if (rz) { mo += ct * rz.mo; mat += ct * rz.mat; eq += ct * rz.eq; }
      else if (it.categoria === "MO") mo += ct;
      else if (it.categoria === "EQ") eq += ct;
      else mat += ct;
    }
    delete trilha[cod];
    var t = mo + mat + eq;
    var r = t > 0 ? { mo: mo / t, mat: mat / t, eq: eq / t } : null;
    if (r) memo[cod] = r;
    return r;
  }

  /* sub-composição de OUTRA base (a CAERN cita serviço da SINAPI): não está neste arquivo e o código não é desta base */
  function deOutraBase(it) { return up(it && it.fonte) === "SINAPI"; }

  /* Parcela de mão de obra que o PRÓPRIO órgão publica na linha (`pctMO`, 0..1; CAERN): a linha é um serviço misto (assentamento, plantio)
     e jogá-la inteira em MO ou em material erraria a repartição. O resto é equipamento (CHP/CHI) ou material. Sem o campo: null. */
  function razoesDaLinha(it) {
    var eqCat = it && up(it.categoria) === "EQ";
    var p = it && typeof it.pctMO === "number" && isFinite(it.pctMO) ? it.pctMO : null;
    if (p === null || p < 0 || p > 1) return null;
    var eq = eqCat;
    return { mo: p, mat: eq ? 0 : 1 - p, eq: eq ? 1 - p : 0 };
  }

  function semAcento(t) { var x = String(t == null ? "" : t); return x.normalize ? x.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : x; }
  function chaveTxt(t) { return semAcento(t).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }

  /* "Leste", "LESTE", "Triangulo", "triângulo/alto paranaíba", "TRIANGULO_ALTO_PARNAIBA" → id do arquivo; vazio se não reconhece */
  function regiaoSetop(x) {
    var k = chaveTxt(x);
    if (!k) return "";
    for (var i = 0; i < SETOP_REGIOES.length; i++) {
      var r = SETOP_REGIOES[i];
      if (k === chaveTxt(r.id) || k === chaveTxt(r.cat) || k === chaveTxt(r.rotulo)) return r.id;
    }
    return "";
  }
  function rotuloRegiaoSetop(id) {
    for (var i = 0; i < SETOP_REGIOES.length; i++) if (SETOP_REGIOES[i].id === id) return SETOP_REGIOES[i].rotulo;
    return String(id || "");
  }
  function setopEra(comp) { var c = normComp(comp); return !!c && c >= SETOP_DESDE; }
  /* nome do arquivo (puro); vazio se faltar região, mês ou regime */
  function nomeSetop(regiao, comp, desonerado) {
    var r = regiaoSetop(regiao), c = normComp(comp);
    if (!r || !c || (desonerado !== true && desonerado !== false)) return "";
    return "setop-MG-" + r + "-" + c + "-" + (desonerado ? "desonerada" : "onerada") + "-analitico.json";
  }
  /* "região Leste, 2026-07, onerada" — a combinação, dita por extenso nas mensagens */
  function descSetop(regiao, comp, desonerado) {
    return (regiao ? "região " + rotuloRegiaoSetop(regiaoSetop(regiao) || regiao) : "região não definida") + ", " + (normComp(comp) || "mês não definido") + ", " +
      (desonerado === true ? "desonerada" : (desonerado === false ? "onerada" : "regime não definido"));
  }
  /* Os itens do orçamento (código + custo) fecham com a composição do arquivo? tolerância do contrato. Puro. */
  function avaliarPrecos(porCodigo, itens) {
    var av = 0, fe = 0, ruins = [];
    (itens || []).forEach(function (it) {
      var c = it && it.codigo != null ? String(it.codigo).trim() : "", cu = Number(it && it.custo);
      if (!c || !(cu > 0) || !porCodigo || !porCodigo[c]) return;
      var of = Number(porCodigo[c].custoUnitario) || 0;
      if (!(of > 0)) return;
      av++;
      if (Math.abs(of - cu) <= tolerancia(cu)) fe++; else if (ruins.length < 5) ruins.push(c);
    });
    return { avaliados: av, fecham: fe, ruins: ruins };
  }
  /* Qual região o preço aponta? resumos = { ID: {avaliados, fecham} }. Só decide com UMA região que fecha em >= 90% dos itens
     avaliados; duas ou mais = empate (nunca escolhe uma delas). Puro. */
  function decidirRegiaoPorPreco(resumos) {
    var ids = Object.keys(resumos || {}), ok = [], algum = false;
    ids.forEach(function (id) {
      var r = resumos[id] || {};
      if (r.avaliados > 0) algum = true;
      if (r.avaliados > 0 && r.fecham / r.avaliados >= 0.9) ok.push(id);
    });
    if (ok.length === 1) return { regiao: ok[0], empate: [], motivo: "" };
    if (ok.length > 1) return { regiao: "", empate: ok, motivo: "os preços do orçamento fecham em mais de uma região (" + ok.map(rotuloRegiaoSetop).join(", ") + ")" };
    return { regiao: "", empate: [], motivo: algum ? "os preços do orçamento não fecham com nenhuma região" : "nenhum item do orçamento tem código na tabela do SICOR-MG" };
  }
  /* Município → região, pelo `municipios` que o próprio arquivo traz. Só vale com UMA região. Puro. */
  function regiaoDoMunicipio(municipiosPorRegiao, nome) {
    var k = chaveTxt(nome), achou = [];
    if (!k) return { regiao: "", candidatas: [] };
    Object.keys(municipiosPorRegiao || {}).forEach(function (id) {
      var l = municipiosPorRegiao[id] || [];
      for (var i = 0; i < l.length; i++) if (chaveTxt(l[i]) === k) { achou.push(id); return; }
    });
    return { regiao: achou.length === 1 ? achou[0] : "", candidatas: achou };
  }
  /* "SOBRAL-CE" / "Pará de Minas/MG" → "Pará de Minas" */
  function municipioDe(local) {
    return String(local == null ? "" : local).replace(/\s*[-\/,]\s*[A-Za-z]{2}\s*$/, "").trim();
  }

  var AnaliticoBases = {
    _cache: {},      // nome do arquivo → { promise, pacote, porCodigo, nome }
    _setop: null,    // contexto SETOP-MG do pedido atual: { comp, desonerado, regiao, origem }
    _setopMotivo: "",// por que o analítico do SETOP não abriu (mensagem para a tela/pendência)

    SETOP_REGIOES: SETOP_REGIOES, SETOP_MESES: SETOP_MESES,
    regiaoSetop: regiaoSetop, nomeSetop: nomeSetop, descSetop: descSetop, setopEra: setopEra,
    avaliarPrecos: avaliarPrecos, decidirRegiaoPorPreco: decidirRegiaoPorPreco, regiaoDoMunicipio: regiaoDoMunicipio, municipioDe: municipioDe,

    normComp: normComp,
    razoesRec: function (porCodigo, cod) { return razoesRec(porCodigo, cod, {}, {}); },

    /* A base tem analítico por este módulo? (não diz se o arquivo existe —
       isso só se sabe ao carregar; o modal explica quando não vem) */
    suporta: function (fonte) {
      var f = up(fonte);
      if (!f || FORA[f]) return false;
      if (typeof BasesCat !== "undefined" && BasesCat.get) {
        var e = BasesCat.get(f);
        return !!(e && e.entrega);
      }
      return true;
    },

    /* nome do analítico a partir do arquivo do sintético */
    /* texto do motivo quando o órgão não publica (null = publica) */
    /* SETOP: há detalhamento (SICOR-MG) nos meses de SETOP_MESES; o contexto do pedido (ou a base instalada) diz o mês. Mês sem
       arquivo, ou sem mês conhecido, mantém o texto e diz o que existe. */
    semPublicacao: function (fonte, comp) {
      var f = up(fonte), t = SEM_PUBLICACAO[f] || null;
      if (!t) return null;
      if (f === "SETOP") {
        var cs = this.contextoSetop(), c = normComp(comp) || (cs && cs.comp) || "";
        if (c && SETOP_MESES.indexOf(c) >= 0) return null;
        return t + " Há detalhamento do SICOR-MG (por região e regime) para " + SETOP_MESES.join(", ") + (c ? "; a competência pedida é " + c + "." : ".");
      }
      return t;
    },

    /* ----- SETOP-MG / SICOR-MG por região, mês e regime ----- */
    /* contexto efetivo: o pedido fixado (definirSetop) manda; sem ele, a base SETOP instalada. A região da base instalada só vale
       para base instalada de 2024+ (o sel.regiao de uma base de 2023 é o padrão do catálogo, não escolha de edital). */
    contextoSetop: function () {
      var c = this._setop || null, b = this.baseInstalada("SETOP");
      var comp = (c && normComp(c.comp)) || (b ? normComp(b.competencia) : "");
      if (!comp) return null;
      var des = (c && (c.desonerado === true || c.desonerado === false)) ? c.desonerado
        : (!c && b && (b.desonerado === true || b.desonerado === false) ? b.desonerado : null);
      var reg = (c && regiaoSetop(c.regiao)) || ((!c && b && b.sel && setopEra(comp)) ? regiaoSetop(b.sel.regiao) : "");
      return { comp: comp, desonerado: des, regiao: reg, origem: (c && c.origem) || "base" };
    },
    definirSetop: function (c) { this._setop = c ? { comp: normComp(c.comp), desonerado: c.desonerado, regiao: regiaoSetop(c.regiao), origem: c.origem || "pedido" } : null; this._setopMotivo = ""; },
    motivoSetop: function () { return this._setopMotivo || ""; },

    /* Pedido a partir do orçamento: mês e regime da base EXIGIDA pelo edital (CertamePRO: fonte SETOP, competencia, regime) ou,
       sem ela, da base instalada; os itens SETOP (código + custo do órgão) servem para achar a região pelo preço. null = a SETOP
       deste orçamento não é a do SICOR (2023 ou sem mês): segue o caminho antigo. Puro sobre os argumentos. */
    pedidoSetop: function (exig, baseInst, orc) {
      var comp = normComp(exig && (exig.competencia || exig.mes)) || normComp(baseInst && baseInst.competencia);
      if (!setopEra(comp)) return null;
      var rg = String((exig && exig.regime) || "").toLowerCase(), des = null;
      if (rg === "desonerado" || rg === "desonerada") des = true; else if (rg === "onerado" || rg === "onerada") des = false;
      else if (exig && (exig.desonerado === true || exig.desonerado === false)) des = exig.desonerado;
      else if (!exig && baseInst && (baseInst.desonerado === true || baseInst.desonerado === false)) des = baseInst.desonerado;
      var itens = [];
      ((orc && orc.etapas) || []).forEach(function (e) { ((e && e.itens) || []).forEach(function (it) {
        if (!it || up(it.baseFonte || it.origem) !== "SETOP" || it.codigo == null) return;
        var cu = (it.orgao && typeof it.orgao === "object" && Number(it.orgao.custo) > 0) ? Number(it.orgao.custo) : (Number(it.precoReferenciaSemBdi) > 0 ? Number(it.precoReferenciaSemBdi) : Number(it.custoUnitario));
        itens.push({ codigo: String(it.codigo).trim(), custo: cu });
      }); });
      return { comp: comp, desonerado: des, regiao: regiaoSetop(exig && exig.regiao), municipio: municipioDe(orc && orc.obra && orc.obra.local), itens: itens };
    },

    /* Fixa o contexto do SETOP-MG para o pedido: região escolhida > município (pelo `municipios` do arquivo) > preço dos itens.
       Resolve com { regiao, origem, aviso }; rejeita (semArquivo) dizendo o que falta/qual dúvida. Guarda o motivo em motivoSetop(). */
    resolverSetop: function (p) {
      var self = this; p = p || {};
      var comp = normComp(p.comp), des = p.desonerado;
      function nao(msg, extra) {
        self._setopMotivo = msg;
        var e = new Error(msg); e.semArquivo = true; e.setopFalta = extra || { comp: comp };
        return Promise.reject(e);
      }
      if (!setopEra(comp)) return nao("SETOP-MG: competência " + (comp || "não identificada") + " não é do SICOR-MG (2024 em diante).");
      if (des !== true && des !== false) return nao("SETOP-MG " + comp + ": o regime (desonerado ou não) do orçamento não foi identificado.");
      if (SETOP_MESES.indexOf(comp) < 0) return nao("SETOP-MG " + comp + " " + (des ? "desonerada" : "onerada") + ": o OrçaPRO ainda não tem o detalhamento deste mês (tem " + SETOP_MESES.join(", ") + ").", { comp: comp, desonerado: des });
      function fixar(reg, origem, aviso) {
        self._setop = { comp: comp, desonerado: des, regiao: reg, origem: origem }; self._setopMotivo = "";
        return { regiao: reg, origem: origem, aviso: aviso || "" };
      }
      var reg = regiaoSetop(p.regiao);
      if (reg) return Promise.resolve(fixar(reg, "escolhida"));
      /* sem região: lê as 6 (uma por vez, descartando cada uma depois de medir — um arquivo na memória) */
      var resumos = {}, munis = {}, seguinte = 0;
      function medir() {
        if (seguinte >= SETOP_REGIOES.length) return Promise.resolve();
        var R = SETOP_REGIOES[seguinte++];
        return self.carregar("SETOP", { setop: { comp: comp, desonerado: des, regiao: R.id }, pegar: p.pegar }).then(function (ent) {
          resumos[R.id] = avaliarPrecos(ent.porCodigo, p.itens);
          munis[R.id] = ent.pacote && ent.pacote.municipios || [];
          delete self._cache[ent.nome];
          return medir();
        });
      }
      return medir().then(function () {
        var m = p.municipio ? regiaoDoMunicipio(munis, p.municipio) : { regiao: "", candidatas: [] };
        var d = decidirRegiaoPorPreco(resumos);
        if (m.regiao) {
          var r = resumos[m.regiao] || { avaliados: 0, fecham: 0 };
          var aviso = (r.avaliados > 0 && r.fecham / r.avaliados < 0.9)
            ? "Região " + rotuloRegiaoSetop(m.regiao) + " pelo município " + p.municipio + ", mas só " + r.fecham + " de " + r.avaliados + " preços do orçamento fecham com ela." : "";
          return fixar(m.regiao, "municipio", aviso);
        }
        if (d.regiao) return fixar(d.regiao, "preco", resumos[d.regiao].fecham + " de " + resumos[d.regiao].avaliados + " preços do orçamento fecham com a região " + rotuloRegiaoSetop(d.regiao) + ".");
        return nao("SETOP-MG " + comp + " " + (des ? "desonerada" : "onerada") + ": não consegui saber a região — " + d.motivo + ". Escolha a região (Tabelas → SETOP → Local) e abra de novo.", { comp: comp, desonerado: des, empate: d.empate });
      }, function (e) {
        self._setopMotivo = e && e.message || String(e); throw e;
      });
    },


    nomeAnalitico: function (arquivoSintetico) {
      var s = String(arquivoSintetico || "").replace(/\\/g, "/");
      var nome = s.split("/").pop();
      if (!nome || !/\.json$/i.test(nome)) return "";
      if (/-analitico\.json$/i.test(nome)) return nome;
      if (/-current\.json$/i.test(nome)) return nome.replace(/-current\.json$/i, "-analitico.json");
      return nome.replace(/\.json$/i, "-analitico.json");
    },

    /* a base INSTALADA (com sel/catId) — a que precifica o orçamento */
    baseInstalada: function (fonte) {
      var f = up(fonte);
      if (typeof Bases === "undefined" || !Bases.extras) return null;
      return Bases.extras().filter(function (b) { return b.fonte === f; })[0] || null;
    },

    /* Lista de URLs, em ordem: pacote local antes da rede; .gz é tentado
       primeiro dentro de cada uma (ver _pegarUma). */
    urlsDe: function (fonte, opts) {
      opts = opts || {};
      var f = up(fonte), b = opts.base || this.baseInstalada(f);
      /* SETOP-MG de 2024+: o nome sai de região + mês + regime; sem remapeamento de preço */
      if (f === "SETOP") {
        var cs = opts.setop ? { comp: normComp(opts.setop.comp), desonerado: opts.setop.desonerado, regiao: regiaoSetop(opts.setop.regiao) } : this.contextoSetop();
        if (cs && setopEra(cs.comp)) {
          var nS = nomeSetop(cs.regiao, cs.comp, cs.desonerado);
          var srvS = opts.servidor !== undefined ? opts.servidor
            : ((typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "");
          var altsS = [];
          if (nS) { altsS.push("data/" + nS); if (srvS) altsS.push(srvS + "/analitico/" + nS); }
          return { nomes: nS ? [nS] : [], alts: altsS, remap: null, setop: cs };
        }
      }
      var r = null;
      try {
        if (typeof BasesCat !== "undefined" && BasesCat.resolver) {
          var ctx = null;
          try { if (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) ctx = { servidor: Atualizacao._ultimoStatus }; } catch (eC) {}
          r = BasesCat.resolver((b && b.catId) || f, (b && b.sel) || null, ctx);
        }
      } catch (eR) { r = null; }
      var nomes = [];
      function juntar(n) { if (n && nomes.indexOf(n) < 0) nomes.push(n); }
      if (r) { juntar(this.nomeAnalitico(r.arquivo)); juntar(this.nomeAnalitico(r.vps)); }
      if (opts.arquivo) juntar(this.nomeAnalitico(opts.arquivo));
      var srv = opts.servidor !== undefined ? opts.servidor
        : ((typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "");
      var out = [];
      nomes.forEach(function (n) { out.push("data/" + n); });
      if (srv) nomes.forEach(function (n) { out.push(srv + "/analitico/" + n); });
      return { nomes: nomes, alts: out, remap: (r && r.remap) || null };
    },

    /* índice por código (puro) */
    indexar: function (pacote) {
      var dados = (pacote && Array.isArray(pacote.dados)) ? pacote.dados : [];
      var idx = {};
      for (var i = 0; i < dados.length; i++) {
        var it = dados[i];
        if (it && it.codigo != null) idx[String(it.codigo)] = it;
      }
      return idx;
    },

    _pegarUma: function (url) {
      var temDS = (typeof DecompressionStream !== "undefined") && (typeof Response !== "undefined");
      var puro = function () { return fetch(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); };
      if (!temDS || /\.gz$/.test(url)) return puro();
      return fetch(url + ".gz").then(function (r) {
        if (!r.ok || !r.body) throw new Error("sem .gz");
        return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json();
      }).catch(puro);
    },

    /* Carrega (uma vez por arquivo) o analítico da base. Resolve com a
       entrada do cache; rejeita com `semArquivo` quando nenhuma fonte tem. */
    carregar: function (fonte, opts) {
      var self = this;
      var u = this.urlsDe(fonte, opts);
      var setop = u.setop || null;
      if (!u.alts.length) {
        var e0 = new Error(setop ? "SETOP-MG (SICOR) " + descSetop(setop.regiao, setop.comp, setop.desonerado) + ": falta definir " +
          [!setop.regiao ? "a região" : "", (setop.desonerado !== true && setop.desonerado !== false) ? "o regime" : ""].filter(Boolean).join(" e ") + " para abrir o detalhamento."
          : "sem arquivo de analítico para " + up(fonte));
        e0.semArquivo = true;
        if (setop) this._setopMotivo = e0.message;
        return Promise.reject(e0);
      }
      var chave = u.nomes[0];
      var c = this._cache[chave];
      if (c && c.pacote) return Promise.resolve(c);
      if (c && c.promise) return c.promise;
      var pegar = (opts && opts.pegar) || function (url) { return self._pegarUma(url); };
      /* ⚠ A COMPETÊNCIA ESCOLHE O ARQUIVO, NÃO SÓ A ORDEM.
       *   O pacote leva o analítico do mês em que a versão saiu; o servidor
       *   regenera toda semana junto com o sintético, e a base instalada
       *   acompanha o servidor (Atualizacao._varrerExtras). Aceitar o primeiro
       *   arquivo que respondesse abriria o detalhamento de MAIO com o preço de
       *   JULHO, para sempre. Então: o primeiro arquivo do MESMO mês da base
       *   instalada vence; sem nenhum do mesmo mês, fica o primeiro válido (e a
       *   tela avisa a diferença). Arquivo de outra base é pulado. */
      var baseInst = (opts && opts.base) || this.baseInstalada(fonte);
      var compBase = setop ? setop.comp : (baseInst ? String(baseInst.competencia || "") : "");
      function mesmoMes(j) {
        if (!compBase) return true;
        var a = normComp(j.mes), b = normComp(compBase);
        return (a && b) ? a === b : String(j.mes || "") === compBase;
      }
      function valido(j) {
        if (!j || !Array.isArray(j.dados)) return "arquivo de analítico inválido";
        /* SETOP-MG: região, mês e regime do arquivo TÊM de ser os pedidos (nunca "o mais parecido") */
        if (setop) {
          if (up(j.tabela) !== "SETOP") return "analítico de outra base: pedi SETOP e veio " + up(j.tabela);
          if (regiaoSetop(j.regiao) !== setop.regiao) return "o arquivo é da região " + (j.regiao || "não declarada") + ", não da pedida";
          if (normComp(j.mes) !== setop.comp) return "o arquivo é de " + (j.mes || "mês não declarado") + ", não do mês pedido";
          if (j.desonerado !== setop.desonerado) return "o arquivo é de outro regime (" + (j.desonerado === true ? "desonerada" : (j.desonerado === false ? "onerada" : "não declarado")) + ")";
          return "";
        }
        /* "CAERN/pctMO": o que vem depois da barra é o recurso que o arquivo exige do app (versão antiga recusa o arquivo inteiro) */
        if (j.tabela && up(j.tabela).split("/")[0] !== up(fonte) && !(up(fonte) === "AGETOP" && /GOINFRA|AGETOP/.test(up(j.tabela)))) {
          return "analítico de outra base: pedi " + up(fonte) + " e veio " + up(j.tabela);
        }
        return "";
      }
      var reserva = null, ultimoErro = null;
      function tentar(i) {
        if (i >= u.alts.length) {
          if (reserva) return Promise.resolve(reserva);
          return Promise.reject(ultimoErro || new Error("sem analítico"));
        }
        return Promise.resolve().then(function () { return pegar(u.alts[i]); }).then(function (j) {
          var erro = valido(j);
          if (erro) { ultimoErro = new Error(erro); return tentar(i + 1); }
          if (mesmoMes(j)) return j;
          if (!reserva) reserva = j;
          return tentar(i + 1);
        }, function (e) { ultimoErro = e; return tentar(i + 1); });
      }
      var ent = { nome: chave, remap: u.remap, pacote: null, porCodigo: {}, promise: null };
      ent.promise = tentar(0).then(function (j) {
        ent.pacote = j; ent.porCodigo = self.indexar(j); ent.promise = null;
        return ent;
      }).catch(function (e) {
        delete self._cache[chave];
        if (setop) {
          var eS = new Error("SETOP-MG (SICOR) " + descSetop(setop.regiao, setop.comp, setop.desonerado) + ": o arquivo " + chave + " não está disponível (" + (e && e.message || e) + ").");
          eS.semArquivo = true; eS.causa = e; eS.setopFalta = { regiao: setop.regiao, comp: setop.comp, desonerado: setop.desonerado, arquivo: chave };
          self._setopMotivo = eS.message;
          throw eS;
        }
        if (!e.semArquivo) { var e2 = new Error(e.message || String(e)); e2.semArquivo = true; e2.causa = e; throw e2; }
        throw e;
      });
      this._cache[chave] = ent;
      return ent.promise;
    },

    /* Tabela FIXA que o edital usa e que não é a instalada (SEINFRA numera a tabela e o regime muda o preço: a 028 é a onerada, a 028.1 a
       desonerada, que é a base do app). Resolve com o pacote; rejeita quando a versão não existe em data/. */
    VERSOES: { "SEINFRA|028": "data/analitico-seinfra-CE-028.json.gz" },
    _versoesCache: {},
    carregarVersao: function (fonte, versao, desonerado) {
      var self = this, k = up(fonte) + "|" + String(versao == null ? "" : versao).trim(), url = this.VERSOES[k];
      if (!url) return Promise.reject(new Error("sem a tabela " + k));
      if (!this._versoesCache[k]) {
        this._versoesCache[k] = this._pegarUma(url.replace(/\.gz$/, "")).then(function (j) {
          if (!j || !Array.isArray(j.dados) || up(j.tabela) !== up(fonte) || String(j.mes) !== k.split("|")[1]) throw new Error("tabela " + k + " inválida");
          return j;
        }).catch(function (e) { delete self._versoesCache[k]; throw e; });
      }
      /* regime declarado no edital diferente do da tabela: não serve (revisão 03/12/2026) */
      return this._versoesCache[k].then(function (j) {
        if (typeof desonerado === "boolean" && j.desonerado !== desonerado) throw new Error("tabela " + k + " é de outro regime");
        return j;
      });
    },

    /* Composição pronta para mostrar: o preço de CABEÇALHO é o da base
       instalada (o que o orçamento usa, já com a região/regime escolhidos), e
       os insumos com preço por região são remapeados. Devolve null se a base
       não detalha esse código. Puro sobre (ent, itemDaBase). */
    montar: function (ent, codigo, itemDaBase) {
      if (!ent || !ent.porCodigo) return null;
      var a = ent.porCodigo[String(codigo)];
      if (!a) return null;
      var remap = ent.remap;
      var ins = (Array.isArray(a.insumos) ? a.insumos : []).map(function (it) {
        var o = {}; for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k)) o[k] = it[k];
        if (remap && it.precos && it.precos[remap] != null) {
          o.custoUnitario = Number(it.precos[remap]) || 0;
          o.custoTotal = Math.round((Number(o.coeficiente) || 0) * o.custoUnitario * 10000) / 10000;
        }
        return o;
      });
      var soma = 0, mo = 0, mat = 0, eq = 0;
      if (!ent.memo) ent.memo = {};
      ins.forEach(function (it) {
        var ct = Number(it.custoTotal) || 0;
        soma += ct;
        var daBase = String(it.tipo).toUpperCase() === "COMPOSICAO" && !deOutraBase(it);
        var rz = daBase ? razoesRec(ent.porCodigo, it.codigo, ent.memo, {}) : razoesDaLinha(it);
        if (rz) {
          it.razoes = { mo: rz.mo, mat: rz.mat, eq: rz.eq };   // quem reparte a linha em outra tela usa estas (proposta de licitação)
          /* a sub mostra a categoria que ela REALMENTE é (a predominante) */
          if (daBase) it.categoria = (rz.mo >= rz.mat && rz.mo >= rz.eq) ? "MO" : (rz.eq > rz.mat ? "EQ" : "MAT");
          mo += ct * rz.mo; mat += ct * rz.mat; eq += ct * rz.eq;
        }
        else if (it.categoria === "MO") mo += ct; else if (it.categoria === "EQ") eq += ct; else mat += ct;
      });
      /* "Com BDI oficial" (GOINFRA): os insumos são custo direto, então o
         detalhamento compara e reparte sobre o CUSTO DIRETO, e diz o preço com
         BDI que o orçamento usa (js/bases.js guarda custoDireto na troca) */
      var cDir = itemDaBase && Number(itemDaBase.custoDireto) > 0 ? Number(itemDaBase.custoDireto) : 0;
      var oficial = cDir || (itemDaBase && Number(itemDaBase.custoUnitario) > 0 ? Number(itemDaBase.custoUnitario) : (Number(a.custoUnitario) || 0));
      var notaBdi = cDir ? "Custo direto da composição. No orçamento este item usa o preço com BDI oficial do órgão: R$ " +
        (Number(itemDaBase.custoUnitario) || 0).toFixed(2).replace(".", ",") + "." : "";
      /* a repartição MO/MAT/EQ vale sobre o preço OFICIAL (o que o orçamento
         usa): as razões vêm dos insumos, a escala vem do sintético */
      var t = mo + mat + eq;
      var dif = Math.round((soma - oficial) * 100) / 100;
      return {
        codigo: a.codigo, descricao: a.descricao || (itemDaBase && itemDaBase.descricao) || "",
        unidade: a.unidade || (itemDaBase && itemDaBase.unidade) || "", grupo: a.grupo || "",
        custoUnitario: oficial,
        custoMO: t > 0 ? Math.round(oficial * mo / t * 100) / 100 : (Number(a.custoMO) || 0),
        custoMAT: t > 0 ? Math.round(oficial * mat / t * 100) / 100 : (Number(a.custoMAT) || 0),
        custoEQ: t > 0 ? Math.round(oficial * eq / t * 100) / 100 : (Number(a.custoEQ) || 0),
        insumos: ins,
        somaInsumos: Math.round(soma * 100) / 100,
        diferenca: dif,
        confere: Math.abs(dif) <= tolerancia(oficial),
        obs: [notaBdi, a.obs || ""].filter(Boolean).join(" "),
        producaoEquipe: a.producaoEquipe, unidadeProducao: a.unidadeProducao
      };
    },

    /* Analítico já carregado (síncrono) — null se não carregou ou não tem */
    obter: function (fonte, codigo) {
      var u = this.urlsDe(fonte);
      var ent = u.nomes.length ? this._cache[u.nomes[0]] : null;
      if (!ent || !ent.pacote) return null;
      /* a região (SETOP) pode ter mudado desde a carga: vale a de AGORA */
      if (ent.remap !== u.remap) { ent.remap = u.remap; ent.idxInsumos = null; }
      var cod = this.codigoNaBase(ent.porCodigo, codigo);
      var item = (typeof Bases !== "undefined" && Bases.obter) ? (Bases.obter(up(fonte), String(codigo)) || (cod !== String(codigo) ? Bases.obter(up(fonte), cod) : null)) : null;
      /* SETOP-MG: a base instalada de OUTRO mês (2023) não dá o preço de cabeçalho de um arquivo de 2026 */
      if (u.setop && item) { var bI = this.baseInstalada("SETOP"); if (!bI || normComp(bI.competencia) !== u.setop.comp) item = null; }
      return this.montar(ent, cod, item);
    },

    /* ⚠ ZERO À ESQUERDA PERDIDO NA PLANILHA DO ÓRGÃO (07/11/2026, orçamento de
       Muriaé). O ORSE numera as composições com 5 dígitos ("08759", "07967") e
       a planilha do edital, passada pelo Excel, chegou com "8759" e "7967" —
       mesmo número, mesmo preço, e o detalhamento dizia "código não
       encontrado". Só quando o código EXATO não existe e ele é só dígitos,
       tenta o mesmo número com zeros à esquerda (até 8 dígitos) e fica com o
       primeiro que existe. Não casa por descrição nem por "parecido": é o
       mesmo número. Puro. */
    codigoNaBase: function (porCodigo, codigo) {
      var c = String(codigo == null ? "" : codigo).trim();
      if (!porCodigo || porCodigo[c] || !/^\d{1,7}$/.test(c)) return c;
      for (var w = c.length + 1; w <= 8; w++) {
        var c2 = ("00000000" + c).slice(-w);
        if (porCodigo[c2]) return c2;
      }
      return c;
    },

    /* metadados do arquivo carregado (competência, UF, regime, fonte) */
    meta: function (fonte) {
      var u = this.urlsDe(fonte);
      var ent = u.nomes.length ? this._cache[u.nomes[0]] : null;
      if (!ent || !ent.pacote) return null;
      var j = ent.pacote;
      /* `mes` casa com a base instalada; `rotuloComp` é o mês REAL do
         detalhamento. Diferem no SUDECAP: o sintético se rotula 2026-04 mas o
         preço das composições é da tabela de construção 01/2026 — é dela o
         detalhamento (revisor, 16/10/2026: a tela dizia "2026-04"). */
      var compC = normComp(j.competenciaComposicoes) || "";
      return { tabela: String(j.tabela || up(fonte)).split("/")[0], mes: normComp(j.mes) || String(j.mes || ""), uf: j.uf || "", desonerado: (j.desonerado === true || j.desonerado === false) ? j.desonerado : null,
        rotuloComp: compC || normComp(j.mes) || String(j.mes || ""),
        compDiverge: !!(compC && compC !== normComp(j.mes)),
        fonte: j.fonte || "", fonteUrl: j.fonteUrl || "", conferencia: j.conferencia || null, arquivo: ent.nome, regiao: j.regiao || "" };
    },

    /* A competência do detalhamento é a mesma da base que precifica?
       (puro) → { mesmo, mesAnalitico, mesBase } */
    conferirCompetencia: function (metaAna, baseInst) {
      var ma = normComp(metaAna && metaAna.mes), mb = normComp(baseInst && baseInst.competencia);
      return { mesmo: !ma || !mb || ma === mb, mesAnalitico: ma, mesBase: mb };
    },

    /* Regime declarado pelos dois lados diverge? (puro) */
    regimeDiverge: function (metaAna, baseInst) {
      var ra = metaAna ? metaAna.desonerado : null, rb = baseInst ? baseInst.desonerado : null;
      return (ra === true || ra === false) && (rb === true || rb === false) && ra !== rb;
    },

    /* Razões MO/MAT/EQ (0..1) — para o item que entrou sem repartição */
    razoes: function (fonte, codigo) {
      var a = this.obter(fonte, codigo);
      if (!a) return null;
      var t = (a.custoMO || 0) + (a.custoMAT || 0) + (a.custoEQ || 0);
      if (t <= 0) return null;
      return { mo: a.custoMO / t, mat: a.custoMAT / t, eq: a.custoEQ / t };
    },

    /* Insumo REAL do analítico da base (nunca sub-composição): quem cria a
       versão própria a partir do IOPES precisa do preço do insumo, e o
       sintético do órgão às vezes só lista as composições. */
    insumo: function (fonte, codigo) {
      var u = this.urlsDe(fonte);
      var ent = u.nomes.length ? this._cache[u.nomes[0]] : null;
      if (!ent || !ent.pacote) return null;
      if (!ent.idxInsumos) {
        var idx = {};
        Object.keys(ent.porCodigo).forEach(function (cod) {
          var ins = ent.porCodigo[cod].insumos;
          if (!Array.isArray(ins)) return;
          for (var i = 0; i < ins.length; i++) {
            var it = ins[i];
            if (!it || it.codigo == null || (String(it.tipo).toUpperCase() === "COMPOSICAO" && !deOutraBase(it))) continue;
            var c = String(it.codigo), at = idx[c];
            if (!at || (!(Number(at.custoUnitario) > 0) && Number(it.custoUnitario) > 0)) idx[c] = it;
          }
        });
        ent.idxInsumos = idx;
      }
      var x = ent.idxInsumos[String(codigo)];
      if (!x) return null;
      var preco = (ent.remap && x.precos && x.precos[ent.remap] != null) ? Number(x.precos[ent.remap]) : Number(x.custoUnitario);
      return { codigo: String(x.codigo), descricao: x.descricao || "", unidade: x.unidade || "",
        custoUnitario: preco || 0, categoria: x.categoria || "", tipoItem: "insumo", fonte: up(fonte) };
    },

    /* a ficha tem serviço da SINAPI dentro? (quem abre em insumos precisa do detalhamento da SINAPI também) */
    temSubSinapi: function (fonte, codigo) {
      var a = this.suporta(fonte) ? this.obter(fonte, codigo) : null;
      return !!(a && a.insumos.some(function (i) { return String(i.tipo).toUpperCase() === "COMPOSICAO" && deOutraBase(i); }));
    },

    _limparCache: function () { this._cache = {}; }
  };

  if (global) global.AnaliticoBases = AnaliticoBases;
  if (typeof module !== "undefined" && module.exports) module.exports = AnaliticoBases;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
