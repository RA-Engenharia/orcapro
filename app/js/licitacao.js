/* =====================================================================
 * licitacao.js — MODO LICITAÇÃO DE VERDADE (integração com o CertamePRO)
 *
 * Até aqui "licitação" era só um flag em `config.licitacao` (orcamento.js):
 * ele mudava um rótulo no Excel e um aviso no Fechar valor, e nada mais.
 * Este módulo é a regra que faltava, em cima do contrato combinado com o
 * CertamePRO (docs/INTEGRACAO-ORCAPRO.md do projeto Licitacoes):
 *
 *   1. LEITURA do bloco `certamepro` do pacote → `config.licitacao`
 *      (valor estimado, critério, BDI e data-base de referência, preço de
 *      referência por item, para onde devolver).
 *   2. TRAVA dos itens que vieram do órgão: descrição, unidade e quantidade
 *      não mudam e o item não sai da planilha; o PREÇO continua livre (é o
 *      que se disputa). Todas as portas passam por `itemTravado` — a regra
 *      que cada mutador consulta mora em js/orcamento.js (_travadoOrgao).
 *   3. AVISOS (nunca bloqueiam): preço unitário COM BDI acima da referência
 *      do órgão, total acima do teto, e a faixa de exequibilidade em obra.
 *   4. DESCONTO LINEAR: um % único sobre os preços de referência.
 *
 * ⚠ POR QUE OS AVISOS NÃO BLOQUEIAM. Quem decide entrar com preço acima da
 *   referência num item (e compensar noutro) é o orçamentista; o sistema só
 *   faz a conta que ele faria na mão e mostra. Bloquear empurraria a pessoa
 *   para planilha paralela, que é exatamente o que este módulo existe para
 *   evitar. A TRAVA de quantidade, ao contrário, bloqueia: item do órgão com
 *   quantidade alterada é causa de desclassificação, e a pessoa tem uma porta
 *   (`liberarTrava`) para os casos em que o edital permite.
 *
 * ⚠ COMPARAÇÃO É SEMPRE COM BDI. A referência do órgão pode vir sem BDI
 *   (`precos_incluem_bdi:false`, caso do pacote do CertamePRO, que tira o BDI
 *   antes de entregar). O preço da proposta é o unitário COM BDI. Comparar o
 *   preço com BDI contra a referência sem BDI acusaria 100% dos itens; por isso
 *   a referência com BDI é a do ÓRGÃO quando o pacote a traz
 *   (`preco_unitario_bdi`, ver refDoItem) e, sem ela, a levada a "com BDI"
 *   pelo `bdi_referencia_pct` do edital. Sem esse percentual no pacote,
 *   usa-se o BDI do próprio orçamento — e o aviso DIZ que a referência foi
 *   assumida assim.
 *
 * Módulo PURO: sem DOM e sem rede (a fiação fica em js/app.js e js/ui.js).
 * ES5 de propósito (ver CLAUDE.md).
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
  function A() {
    if (global.Arred) return global.Arred;
    if (typeof require === "function") { try { return require("./arredondamento.js"); } catch (e) {} }
    return null;
  }

  function num(v) { var u = U(); return u ? u.num(v) : (Number(v) || 0); }
  function fmt(v) { var u = U(); return u && u.fmtMoeda ? u.fmtMoeda(v) : ("R$ " + Number(v).toFixed(2)); }
  function fmtPct(v) { var u = U(); return (u && u.fmtNum ? u.fmtNum(v, 2) : Number(v).toFixed(2)) + "%"; }
  function tr2(v) {
    var a = A();
    if (a && a.valor) return a.valor(v, "truncar2");
    var n = Number(v); if (!isFinite(n)) return 0;
    return (n < 0 ? -1 : 1) * (Math.floor(Math.abs(n) * 100 + 1e-9) / 100);
  }
  function s(v) { return String(v == null ? "" : v).trim(); }

  /* Limites da Lei 14.133/2021, art. 59 — OBRAS e serviços de engenharia,
     sobre o valor ORÇADO pela Administração (o valor estimado do edital). */
  var LIM_INEXEQUIVEL = 0.75;   // § 4º
  var LIM_GARANTIA = 0.85;      // § 5º

  /* Categoria do insumo: MO, MAT, EQ ou "" (composição auxiliar: tem de tudo dentro, e o
     analítico do órgão não abre). ⚠ A auxiliar é "" MESMO quando a base a rotula MAT: a
     SEINFRA marca C3130 (areia de rio, extração) e C3253 (brita produzida) como material,
     e por dentro elas são equipamento e servente. Dar o fator nelas inteiras era supor
     100% material; o que tem dentro só se sabe abrindo a composição (_listaComFator). */
  function _ehComp(i) { return String((i && i.tipo) || "").toUpperCase() === "COMPOSICAO"; }
  function _catDe(i) {
    if (_ehComp(i)) return "";
    var c = String((i && i.categoria) || "").toUpperCase();
    return (c === "MO" || c === "MAT" || c === "EQ") ? c : "";
  }
  function _r4(v) { return Math.round(v * 1e4) / 1e4; }
  function _normTxt(t) {
    var x = String(t == null ? "" : t).toUpperCase();
    try { x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {}
    return x.replace(/[^A-Z0-9]/g, "");
  }
  /* tolerância do contrato do analítico (docs/ANALITICO-BASES-CONTRATO.md): max(R$ 0,02; 0,5%) */
  function _tolAux(cu) { return Math.max(0.02, Math.abs(cu) * 0.005); }

  /* ------------------------------------------------------------------
   * DESCONTO CONCENTRADO DENTRO DAS AUXILIARES (pedido de cliente, 30/10/2026)
   * "Só no material" quer dizer TODO material da obra com o mesmo fator, inclusive
   * a areia e o cimento da argamassa C0171 que está dentro da C2895: o modelo de
   * 49 p. da CE 021 faz assim (areia 83,58 → 47,50; cimento 0,71 → 0,4035). Antes
   * a auxiliar entrava inteira, sem desconto, e o documento a imprimia pela base.
   * `ctx` = { obter(cod) → composição da base ou null, memo, semComp, divergente }.
   * Devolve a lista nova (cópia), Σ antes, Σ depois e, em `aux`, a versão
   * descontada de cada auxiliar aberta (para o documento imprimir os mesmos números).
   * Auxiliar sem composição conhecida, ou cuja composição não explica o preço
   * usado no item (outra competência), fica como está e é contada: nunca se
   * inventa parcela.
   * ------------------------------------------------------------------ */
  function _listaComFator(lista, fator, cat, ctx, trilha, aux) {
    var nova = [], somaO = 0, somaN = 0;
    (lista || []).forEach(function (i) {
      if (!i || typeof i !== "object") { nova.push(i); return; }
      var c = JSON.parse(JSON.stringify(i)), co = num(i.coeficiente), u = num(i.custoUnitario);
      /* 29/11/2026: INSUMO marcado como composição pela leitura (Morada Nova: "I0042" com tipo COMPOSICAO). O documento já o
         imprime como insumo (js/licitacaodocs.js insumoReal, 1.2.462), mas aqui ele ia para _auxNovoCusto, a base não tinha a
         "composição" e o desconto "só no material" passava por cima dele. Mesma regra do documento: a base diz que é insumo e
         a categoria. ⚠ Revisão de 29/11: SÓ A BASE decide aqui. Sem a base (só o prefixo I#### e a categoria lida no PDF)
         o servente I2543 lido como MAT levava o fator do material e saía impresso como mão de obra abaixo da tabela; e o
         I0537 sem categoria ficava cheio sem aviso. Sem a base, ou base sem categoria: o caminho de antes (fica no preço e
         entra na pendência de auxiliar sem composição). */
      var ir = (_ehComp(i) && ctx && ctx.insumoReal) ? ctx.insumoReal(s(i.codigo), i.descricao) : null;
      if (ir && ir.porBase && ir.cat) {
        if (ir.cat === cat) c.custoUnitario = _r4(u * fator);
        if (ctx.reclass) ctx.reclass[s(i.codigo)] = ir.cat;
      } else if (_ehComp(i)) {
        var nv = _auxNovoCusto(i, u, fator, cat, ctx, trilha, aux);
        if (nv != null) c.custoUnitario = nv;
      } else if (_catDe(i) === cat) c.custoUnitario = _r4(u * fator);
      if (c.custoTotal != null) c.custoTotal = _r4(co * num(c.custoUnitario));
      somaO += co * u; somaN += co * num(c.custoUnitario);
      nova.push(c);
    });
    return { lista: nova, antes: somaO, depois: somaN };
  }
  /* Custo novo da auxiliar `i` (custo `u` nesta linha) com o fator, ou null se não dá para abrir.
     O custo novo parte do preço DESTA linha (u − queda), e a versão guardada em `aux` leva o
     mesmo número: o documento imprime a auxiliar com o valor que a linha de cima usou. */
  function _auxNovoCusto(i, u, fator, cat, ctx, trilha, aux) {
    var cod = s(i.codigo);
    if (!ctx || !cod) { if (ctx) ctx.semComp[cod || "(sem código)"] = 1; return null; }
    if (trilha[cod]) { ctx.ciclo[cod] = 1; return null; }   /* auxiliar que contém a si mesma: não desce de novo */
    if (ctx.memoFator !== fator) { ctx.memo = {}; ctx.memoFator = fator; }
    var m = ctx.memo[cod];
    if (!m) {
      var comp = null;
      try { comp = ctx.obter(cod); } catch (e) { comp = null; }
      if (!comp || !Array.isArray(comp.insumos) || !comp.insumos.length) { ctx.memo[cod] = m = { sem: true }; }
      else {
        var sub = {};
        trilha[cod] = 1;
        var r = _listaComFator(comp.insumos, fator, cat, ctx, trilha, sub);
        delete trilha[cod];
        var cb = num(comp.custoUnitario) > 0 ? num(comp.custoUnitario) : r.antes;
        ctx.memo[cod] = m = { soma: r.antes, delta: r.antes - r.depois, sub: sub,
          ent: { codigo: cod, descricao: s(comp.descricao), unidade: s(comp.unidade), fonte: s(comp.fonte || i.fonte), custoBase: cb, insumos: r.lista } };
      }
    }
    if (m.sem) { ctx.semComp[cod] = 1; return null; }
    /* a composição da base tem de explicar o preço usado AQUI; senão é outra tabela */
    if (Math.abs(m.soma - u) > _tolAux(u)) { ctx.divergente[cod] = 1; return null; }
    /* sem a categoria dentro, a auxiliar fica no preço que já tinha (nem o arredondamento mexe) */
    var nv = m.delta > 1e-9 ? Math.max(0, Math.min(u, ctx.arrAux(u - m.delta))) : u;   /* auxiliar só de material com fator 0 não fica negativa */
    Object.keys(m.sub).forEach(function (k) { aux[k] = JSON.parse(JSON.stringify(m.sub[k])); });
    var e = JSON.parse(JSON.stringify(m.ent));
    e.custoUnitario = m.delta > 1e-9 ? nv : e.custoBase;
    aux[cod] = e;
    return nv;
  }
  /* Σ coeficiente × custo, com `fator` nos insumos da categoria `cat` */
  function _somaInsumos(lista, fator, cat) {
    var soma = 0;
    (lista || []).forEach(function (i) {
      if (!i || typeof i !== "object") return;
      var u = num(i.custoUnitario);
      soma += num(i.coeficiente) * ((!cat || _catDe(i) === cat) ? u * fator : u);
    });
    return soma;
  }
  /* o item importado não tinha parcela; um "Fechar valor" no meio (já desfeito ou não) pode ter gravado. Sem parcela no retrato e com a soma
     fora do custo que voltou, ela é do preço velho: sai. Retrato antigo sem o campo, com parcela que fecha, fica como está. */
  function _tirarParcelaVelha(it, a) {
    if (a.custoMO !== undefined || a.custoMAT !== undefined || a.custoEQ !== undefined) return;
    var s0 = num(it.custoMO) + num(it.custoMAT) + num(it.custoEQ);
    if (!(s0 > 0) || Math.abs(s0 - num(it.custoUnitario)) <= 0.02) return;
    delete it.custoMO; delete it.custoMAT; delete it.custoEQ;
  }
  function _copiaInsumos(it) {
    return (it && Array.isArray(it.insumos) && it.insumos.length) ? JSON.parse(JSON.stringify(it.insumos)) : null;
  }
  /* Desconto linear ou por item: o analítico anda junto, senão a composição impressa
     continua somando o preço cheio ao lado de uma planilha com desconto. */
  function _escalarInsumos(it, k) {
    if (!(it && Array.isArray(it.insumos) && it.insumos.length) || !(k > 0) || k === 1) return;
    it.insumos.forEach(function (i) {
      if (!i || typeof i !== "object") return;
      i.custoUnitario = Math.round(num(i.custoUnitario) * k * 1e4) / 1e4;
      if (i.custoTotal != null) i.custoTotal = Math.round(num(i.coeficiente) * num(i.custoUnitario) * 1e4) / 1e4;
    });
  }

  /* Desconto linear / por item com a mão de obra pelo COEFICIENTE (pedido do Rogério, 24/11/2026, licitação Arcturo):
     o custo/hora do insumo de MO fica IGUAL ao da tabela (piso da convenção + encargos) e o desconto (ou acréscimo) k reduz
     (ou aumenta) o COEFICIENTE; material, equipamento e composição auxiliar andam no custo unitário, como em _escalarInsumos.
     A soma do analítico fica em Σ original × k (a mesma de _escalarInsumos); o resíduo de arredondamento (custo a 4 casas,
     coeficiente a 8) vai no coeficiente do MAIOR insumo de MO, nunca no custo/hora.
     Devolve { mo: nº de insumos de MO com coeficiente ajustado, ajuste: resíduo absorvido }; mo = 0 quando o item não tem MO
     na composição (aí nada foi feito por aqui e o chamador usa _escalarInsumos). */
  function _r8(v) { return Math.round(v * 1e8) / 1e8; }
  function _escalarInsumosMO(it, k) {
    var out = { mo: 0, ajuste: 0 };
    if (!(it && Array.isArray(it.insumos) && it.insumos.length) || !(k > 0) || k === 1) return out;
    var lista = it.insumos, temMO = false, somaO = 0;
    lista.forEach(function (i) {
      if (!i || typeof i !== "object") return;
      somaO += num(i.coeficiente) * num(i.custoUnitario);
      if (_catDe(i) === "MO" && num(i.coeficiente) > 0 && num(i.custoUnitario) > 0) temMO = true;
    });
    if (!temMO) return out;
    var maior = null, maiorV = -1, soma = 0;
    lista.forEach(function (i) {
      if (!i || typeof i !== "object") return;
      if (_catDe(i) === "MO" && num(i.coeficiente) > 0 && num(i.custoUnitario) > 0) {
        i.coeficiente = _r8(num(i.coeficiente) * k);
        out.mo++;
        var v = num(i.coeficiente) * num(i.custoUnitario);
        if (v > maiorV) { maiorV = v; maior = i; }
      } else {
        i.custoUnitario = Math.round(num(i.custoUnitario) * k * 1e4) / 1e4;
      }
      soma += num(i.coeficiente) * num(i.custoUnitario);
    });
    var resid = somaO * k - soma;
    if (maior && Math.abs(resid) > 1e-9) {
      var c0 = num(maior.coeficiente), c1 = _r8(c0 + resid / num(maior.custoUnitario));
      if (c1 > 0 && Math.abs(c1 - c0) <= c0 * 0.01) { maior.coeficiente = c1; out.ajuste = resid; }
    }
    lista.forEach(function (i) {
      if (i && typeof i === "object" && i.custoTotal != null) i.custoTotal = Math.round(num(i.coeficiente) * num(i.custoUnitario) * 1e4) / 1e4;
    });
    return out;
  }

  /* ---------------- empresa do certame: campos e timbrado ---------------- */
  var CAMPOS_LICITANTE = ["nome", "cnpj", "inscricaoMunicipal", "endereco", "telefone", "email", "banco", "agencia", "conta",
    "socioNome", "socioCargo", "rtNome", "rtCrea", "cidade", "socioRg", "socioCpf"];
  /* imagem do timbrado: até ~400 KB por imagem (base64 ~ 4/3). O app reduz o timbrado a 1100 px antes
     de guardar (js/app.js), então isto só barra o que veio grande demais de fora. */
  var TIMBRADO_MAX_CHARS = 560000, TIMBRADO_MAX_CNPJS = 6;
  /* O localStorage do navegador tem ~5,24 milhões de caracteres para TUDO (orçamentos, bases). Seis CNPJs de 2 imagens de 560 mil
     estourariam isso sozinhos. Teto do conjunto de timbrados: 2 milhões de caracteres; passou, o CNPJ mais antigo sai. */
  var TIMBRADO_MAX_TOTAL = 2000000;
  function _timbTotal(o) {
    var t = 0;
    Object.keys(o.por).forEach(function (k) { var e = o.por[k] || {}; t += String(e.topo || "").length + String(e.fundo || "").length + String(e.pagina || "").length; });
    return t;
  }
  var TIMBRADO_CHAVE = "orcapro:timbrado-certame";
  var _timbMem = null;   // espelho em memória (e único lugar quando o navegador não guarda)
  function _soDigitos(v) { return String(v == null ? "" : v).replace(/\D+/g, ""); }
  function _imgOk(v) { v = s(v); return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(v) && v.length <= TIMBRADO_MAX_CHARS ? v : ""; }
  /* margens do papel timbrado de página inteira, em cm: { topo_cm, base_cm, livre_ate_cm }. `livre_ate_cm` null = a faixa de
     cima está toda ocupada (a identificação da obra desce para baixo dela). Número fora de 0..21 (ou texto) invalida o conjunto. */
  function _margensOk(m) {
    if (!m || typeof m !== "object" || Array.isArray(m)) return null;
    var t = Number(m.topo_cm), b = Number(m.base_cm), l = m.livre_ate_cm;
    if (!isFinite(t) || !isFinite(b) || t < 0 || b < 0 || t > 15 || b > 15) return null;
    if (l === null || l === undefined || l === "") l = null;
    else { l = Number(l); if (!isFinite(l) || l < 0 || l > 21) return null; }
    return { topo_cm: Math.round(t * 100) / 100, base_cm: Math.round(b * 100) / 100, livre_ate_cm: l === null ? null : Math.round(l * 100) / 100 };
  }
  function _timbLer() {
    if (_timbMem) return _timbMem;
    var o = { ordem: [], por: {} };
    try {
      var raw = (typeof localStorage !== "undefined") ? localStorage.getItem(TIMBRADO_CHAVE) : null;
      var j = raw ? JSON.parse(raw) : null;
      if (j && Array.isArray(j.ordem) && j.por && typeof j.por === "object") o = j;
    } catch (e) {}
    _timbMem = o;
    return o;
  }
  function _timbGravar(o) {
    _timbMem = o;
    try { if (typeof localStorage !== "undefined") { localStorage.setItem(TIMBRADO_CHAVE, JSON.stringify(o)); return true; } } catch (e) {}
    return false;
  }

  /* ---------------- READEQUAR AO LANCE: a conta (ver Licitacao.readequarAoLance) ----------------
     Tudo em CENTAVOS INTEIROS para somar e comparar: float acumulado erra o centavo que decide se a proposta passa do lance. */
  var LANCE_MAX_AJUSTE = 99;      /* centavos: nenhum item muda mais que isto em relação ao que o fator puro daria */
  var LANCE_MAX_PASSOS = 20000;
  /* BDI (%) que vale para UM item: o diferenciado quando o item está marcado e o BDI está no preço unitário; senão o geral.
     Espelha a regra do Orcamento.calcular — e só ela: refazer a conta por outro caminho já fez dois documentos do mesmo orçamento divergirem. */
  function _bdiPctDoItem(orc, it) {
    var g = (orc && orc.bdi) ? num(orc.bdi.percentual) : 0;
    var d = (orc && orc.bdiDiferenciado) ? num(orc.bdiDiferenciado.percentual) : 0;
    if (!(it && it.bdiDiferenciado === true && d > 0)) return g;
    var cfg = O().garantirConfig(orc);
    return cfg.bdiIncidencia === "final" ? g : d;
  }
  /* ⚠ BDI do ÓRGÃO para a referência de um item (refDoItem). Revisão de 15/12/2026, achado A1: com `bdiRef` lido do edital, o item de
     fornecimento marcado com o BDI diferenciado ganhava o BDI GERAL do órgão — preço sem BDI 1.000, geral 25%, diferenciado 12%: o teto
     virava 1.250 em vez de 1.120, o aviso "acima da referência" calava entre os dois e o desconto linear partia de 1.250, anulando o
     diferenciado. Item marcado com o diferenciado ativo usa o diferenciado do edital (`bdiRefDif` do pacote, senão o do orçamento). */
  function _bdiRefDoItem(orc, it, c) {
    var dif = it && it.bdiDiferenciado === true && orc && orc.bdiDiferenciado && num(orc.bdiDiferenciado.percentual) > 0
      && O().garantirConfig(orc).bdiIncidencia !== "final";
    if (dif) {
      if (c && c.bdiRefDif != null && num(c.bdiRefDif) > 0) return num(c.bdiRefDif);
      return _bdiPctDoItem(orc, it);
    }
    return num(c.bdiRef);
  }
  function _lcCt(x) { return Math.round(Number(x) * 100); }
  function _lcDc(n) { return Math.round(n) / 100; }
  /* O que o MOTOR do orçamento (Orcamento.calcular) faz com um custo unitário `c` e a quantidade `q`: preço usado e total do item.
     É a mesma conta de calcular(), linha a linha — a conferência final compara com o próprio calcular(). */
  function _lcEstado(ctx, q, c) {
    var a = ctx.a, cu = a.unitario(c, ctx.modo), pu = a.unitario(c * ctx.f, ctx.modo);
    var usado = ctx.exato ? cu * ctx.f : pu;
    return { c: c, pu: usado, total: a.valor(q * usado, ctx.modo) };
  }
  /* Custo unitário (até 4 casas) cujo preço com BDI, no modo do orçamento, é EXATAMENTE `T`. Só fora do arred2puexato. */
  function _lcCustoParaPU(ctx, T) {
    if (!(T > 0)) return null;
    var c0 = Math.round((T + (ctx.trunca ? 0.005 : 0)) / ctx.f * 1e4) / 1e4, k, s, c;
    for (k = 0; k <= 400; k++) {
      for (s = 0; s < 2; s++) {
        c = Math.round((c0 + (s ? -k : k) * 1e-4) * 1e4) / 1e4;
        if (c > 0 && _lcCt(ctx.a.unitario(c * ctx.f, ctx.modo)) === _lcCt(T)) return c;
      }
    }
    return null;
  }
  /* BDI DIFERENCIADO POR ITEM: o fator (1 + BDI) deixa de ser um só para o orçamento. Cada linha da readequação carrega o seu (`f`)
     e as contas acima passam a ler o fator da linha, não o do `ctx`. Sem item diferenciado, `f` é igual ao do `ctx` e nada muda. */
  function _lcCtxF(ctx, f) {
    if (f == null || f === ctx.f) return ctx;
    return { a: ctx.a, modo: ctx.modo, exato: ctx.exato, f: f, trunca: ctx.trunca };
  }
  function _lcAplicarFator(ctx, b, fator) {
    var st, c;
    ctx = _lcCtxF(ctx, b.f);
    if (!ctx.exato) {
      var T = _lcDc(_lcCt(ctx.a.unitario(b.pu0 * fator, ctx.modo)));
      if (!(T > 0)) T = 0.01;     /* preço unitário zero não é proposta */
      c = _lcCustoParaPU(ctx, T);
      if (c === null) return null;
      st = _lcEstado(ctx, b.q, c);
    } else {
      var puro = b.pu0 * fator, alvoT = _lcCt(ctx.a.valor(b.q * puro, ctx.modo)), c0 = Math.round(puro / ctx.f * 100) / 100, melhor = null, k, cc, ss, dd;
      for (k = -2; k <= 2; k++) {
        cc = Math.round((c0 + k * 0.01) * 100) / 100;
        if (!(cc > 0)) continue;
        ss = _lcEstado(ctx, b.q, cc); dd = Math.abs(_lcCt(ss.total) - alvoT);
        if (!melhor || dd < melhor.d) melhor = { s: ss, d: dd };
      }
      if (!melhor) return null;
      st = melhor.s;
    }
    return { etapaId: b.etapaId, itemId: b.itemId, numero: b.numero, q: b.q, opcional: b.opcional, ref: b.ref, custo: b.custo, pu0: b.pu0, total0: b.total0, f: b.f,
      c: st.c, pu: st.pu, total: st.total, totalFator: st.total, mexeu: 0 };
  }
  function _lcSoma(linhas) {
    var t = 0, i;
    for (i = 0; i < linhas.length; i++) if (!linhas[i].opcional) t += _lcCt(linhas[i].total);
    return t;
  }
  /* Menor mudança de preço que MOVE o total do item na direção `dir` (+1/-1): { c, pu, total, d (centavos) } ou null. */
  function _lcPasso(ctx, l, dir) {
    var k, c, pu, st, d;
    ctx = _lcCtxF(ctx, l.f);
    for (k = 1; k <= 5; k++) {
      if (ctx.exato) c = _lcDc(_lcCt(l.c) + dir * k);
      else {
        pu = _lcDc(_lcCt(l.pu) + dir * k);
        if (!(pu > 0)) return null;
        c = _lcCustoParaPU(ctx, pu);
        if (c === null) return null;
      }
      if (!(c > 0)) return null;
      st = _lcEstado(ctx, l.q, c);
      d = _lcCt(st.total) - _lcCt(l.total);
      if (d * dir > 0) return { c: c, pu: st.pu, total: st.total, d: d };
    }
    return null;
  }
  function _lcPermitido(l, mv, dir) {
    if (Math.abs(_lcCt(mv.total) - _lcCt(l.totalFator)) > LANCE_MAX_AJUSTE) return false;
    if (dir > 0 && l.ref !== null && mv.pu > l.ref + 0.005) return false;                                            /* nunca acima do preço do órgão */
    if (dir < 0 && l.custo !== null && mv.pu < l.custo - 0.005 && l.pu >= l.custo - 0.005) return false;           /* o acerto de centavos não leva item abaixo do custo */
    return true;
  }
  /* Acerta os centavos (regra no topo de readequarAoLance). Devolve os passos dados. Muda `linhas`. */
  function _lcAcertar(ctx, linhas, alvo) {
    var cache = {}, passos = [], el = [], n, i;
    function mv(i, d) {
      var k = i + "|" + d;
      if (!(k in cache)) { var m0 = _lcPasso(ctx, linhas[i], d); cache[k] = (m0 && _lcPermitido(linhas[i], m0, d)) ? m0 : null; }
      return cache[k];
    }
    function maior(b, c) { return (c.d > b.d || (c.d === b.d && (c.t > b.t || (c.t === b.t && c.i < b.i)))) ? c : b; }
    function menor(b, c) { return (c.d < b.d || (c.d === b.d && (c.t > b.t || (c.t === b.t && c.i < b.i)))) ? c : b; }
    for (i = 0; i < linhas.length; i++) if (!linhas[i].opcional) el.push(i);
    for (n = 0; n < LANCE_MAX_PASSOS; n++) {
      var r = alvo - _lcSoma(linhas), cands = [], pick = null, j, m;
      if (r === 0) break;
      if (r > 0) {
        for (j = 0; j < el.length; j++) { m = mv(el[j], 1); if (m && m.d <= r) cands.push({ d: m.d, t: _lcCt(linhas[el[j]].total), i: el[j], m: m }); }
        if (!cands.length) break;
        pick = cands.reduce(maior);
      } else {
        for (j = 0; j < el.length; j++) { m = mv(el[j], -1); if (m) cands.push({ d: -m.d, t: _lcCt(linhas[el[j]].total), i: el[j], m: m }); }
        if (!cands.length) break;
        var bastam = cands.filter(function (c) { return c.d >= -r; });
        pick = bastam.length ? bastam.reduce(menor) : cands.reduce(maior);
      }
      var l = linhas[pick.i];
      l.c = pick.m.c; l.pu = pick.m.pu; l.total = pick.m.total; l.mexeu++;
      passos.push({ numero: l.numero, centavos: pick.m.d });
      delete cache[pick.i + "|1"]; delete cache[pick.i + "|-1"];
    }
    return passos;
  }

  var Licitacao = {
    LIM_INEXEQUIVEL: LIM_INEXEQUIVEL,
    LIM_GARANTIA: LIM_GARANTIA,

    cfg: function (orc) {
      return (orc && orc.config && orc.config.licitacao && typeof orc.config.licitacao === "object") ? orc.config.licitacao : null;
    },
    ativo: function (orc) { var c = this.cfg(orc); return !!(c && c.ativo); },
    /* veio do CertamePRO (tem o bloco lido)? */
    temPacote: function (orc) { var c = this.cfg(orc); return !!(c && c.certamepro); },

    /* Empresa do certame: o pacote trouxe `licitante` com algum dado? */
    temLicitante: function (orc_ou_lic) {
      var l = orc_ou_lic && orc_ou_lic.config ? this.cfg(orc_ou_lic) : orc_ou_lic;
      /* licitante "sem identificação" (CertamePRO): tem licitante, só que anônimo. NUNCA cai na empresa da conta. */
      return !!(l && l.licitante && typeof l.licitante === "object" && (l.licitante.semIdentificacao === true || CAMPOS_LICITANTE.some(function (k) { return s(l.licitante[k]); })));
    },
    /* Timbrado do licitante, por CNPJ. Guarda no máximo TIMBRADO_MAX_CNPJS empresas (a mais antiga sai).
       Imagem inválida ou grande demais NÃO entra e é contada em `recusadas`. Imagem ausente no pacote
       não apaga a que já está. Devolve { topo, fundo, recusadas, guardou, descartados } (flags, nunca a imagem):
       `guardou` false = só vale nesta página (o navegador não gravou); `descartados` = quantos timbrados de outros CNPJs saíram. */
    guardarTimbrado: function (cnpj, topo, fundo, pagina, margens, substituir) {
      var chave = _soDigitos(cnpj), r = { topo: false, fundo: false, pagina: false, recusadas: 0, guardou: true, descartados: 0 };
      var vt = _imgOk(topo), vf = _imgOk(fundo), vp = _imgOk(pagina), vm = _margensOk(margens);
      if (s(topo) && !vt) r.recusadas++;
      if (s(fundo) && !vf) r.recusadas++;
      if (s(pagina) && !vp) r.recusadas++;
      /* a página inteira só vale com as margens: sem elas o corpo não saberia onde começar. Imagem sem margens válidas não entra. */
      if (vp && !vm) { vp = ""; r.recusadas++; }
      if (!chave) { r.guardou = !(vt || vf || vp); return r; }
      var o = _timbLer(), e = o.por[chave] || { topo: "", fundo: "" };
      /* `substituir` (pacote que traz chaves de timbrado) vale POR CHAVE: {topo, fundo, pagina}. Chave presente substitui (vazia limpa: "não usar neste
         certame", ou folha inteira seguida de só logo); chave AUSENTE preserva. Pacote com topo e fundo mas sem a chave de página não apaga a página
         guardada: não há como saber se é pacote antigo (revisão de 09/11/2026, baixo 3). `true` = todas as chaves. Sem o argumento, imagem ausente
         nunca apaga a guardada. */
      var sub = substituir === true ? { topo: true, fundo: true, pagina: true } : ((substituir && typeof substituir === "object") ? substituir : null);
      var mexeu = false;
      if (sub) {
        if (sub.topo) { e.topo = vt; mexeu = true; }
        if (sub.fundo) { e.fundo = vf; mexeu = true; }
        if (sub.pagina) { e.pagina = vp; if (vp) e.margens = vm; else delete e.margens; mexeu = true; }
      }
      if (vt && !(sub && sub.topo)) e.topo = vt;
      if (vf && !(sub && sub.fundo)) e.fundo = vf;
      if (vp && !(sub && sub.pagina)) { e.pagina = vp; e.margens = vm; }
      if (!e.topo && !e.fundo && !e.pagina && (mexeu || o.por[chave])) {
        delete o.por[chave]; o.ordem = o.ordem.filter(function (c) { return c !== chave; });
        r.guardou = _timbGravar(o);
        return r;
      }
      r.topo = !!e.topo; r.fundo = !!e.fundo; r.pagina = !!e.pagina;
      if (!(vt || vf || vp || mexeu)) return r;
      o.por[chave] = e;
      o.ordem = o.ordem.filter(function (c) { return c !== chave; }); o.ordem.push(chave);
      /* teto de quantidade e de tamanho: sai o CNPJ MAIS ANTIGO (nunca o que está entrando) */
      while ((o.ordem.length > TIMBRADO_MAX_CNPJS || _timbTotal(o) > TIMBRADO_MAX_TOTAL) && o.ordem.length > 1) { delete o.por[o.ordem.shift()]; r.descartados++; }
      r.guardou = _timbGravar(o);
      /* o navegador recusou gravar (cota cheia): tira o mais antigo e tenta de novo, até gravar ou sobrar só este */
      while (!r.guardou && o.ordem.length > 1) { delete o.por[o.ordem.shift()]; r.descartados++; r.guardou = _timbGravar(o); }
      return r;
    },
    timbradoDe: function (cnpj) {
      var chave = _soDigitos(cnpj);
      if (!chave) return { topo: "", fundo: "", pagina: "", margens: null };
      var e = _timbLer().por[chave] || {};
      var pg = _imgOk(e.pagina), mg = pg ? _margensOk(e.margens) : null;
      return { topo: s(e.topo), fundo: s(e.fundo), pagina: mg ? pg : "", margens: mg };
    },
    /* só para teste: esquece o espelho em memória e o que o navegador guardou */
    _timbradoLimpar: function () { _timbMem = null; try { if (typeof localStorage !== "undefined") localStorage.removeItem(TIMBRADO_CHAVE); } catch (e) {} },

    /* ------------------------------------------------------------------
     * 1) LEITURA DO BLOCO `certamepro`
     * Devolve o que foi gravado (para o resumo da importação) ou null se o
     * bloco não existe / não é objeto. Idempotente: importar o mesmo pacote
     * de novo reescreve os mesmos campos.
     * ------------------------------------------------------------------ */
    /* 20/11/2026 (Rogério, Morada Nova): a planilha do órgão veio de PDF escaneado e o OCR entregou descrições coladas
       ("LOCACAOOAOBRACOMAUXILIOTOPCGRAFICOAREA5OOOM2"). O item tem o código da SEINFRA e a base tem a descrição oficial:
       troca pela oficial SÓ quando é o mesmo texto mal lido (letras quase iguais, sem espaço/acento/pontuação — ≥ 80%).
       Descrição que o órgão escreveu diferente (outra redação) fica como veio. A lida fica em `descricaoOrgaoLida`.
       `obter(codigo)` → composição da base ({ descricao }). Devolve quantos itens trocou (idempotente: 2ª vez dá 0). */
    descricoesOficiais: function (orc, obter, fonte) {
      if (!orc || typeof obter !== "function") return 0;
      var F = s(fonte || "SEINFRA").toUpperCase(), n = 0;
      function parecido(a, b) {
        if (!a || !b) return 0;
        if (a === b) return 1;
        // LCS por programação dinâmica (textos de até ~200 letras)
        var m = a.length, k = b.length, prev = new Array(k + 1).fill(0), cur;
        for (var i = 1; i <= m; i++) {
          cur = new Array(k + 1).fill(0);
          for (var j = 1; j <= k; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
          prev = cur;
        }
        return 2 * prev[k] / (m + k);
      }
      (orc.etapas || []).forEach(function (e) {
        ((e && e.itens) || []).forEach(function (it) {
          if (!it || s(it.baseFonte || it.origem).toUpperCase() !== F) return;
          var cod = s(it.codigo).toUpperCase(), c = null;
          if (!cod) return;
          try { c = obter(cod); } catch (eO) { c = null; }
          var of = s(c && (c.descricao || c.desc));
          if (!of || s(it.descricao) === of) return;
          var a = _normTxt(it.descricao), b = _normTxt(of);
          if (a.length < 6 || parecido(a, b) < 0.8) return;
          if (!it.descricaoOrgaoLida) it.descricaoOrgaoLida = s(it.descricao);
          it.descricao = of; n++;
        });
      });
      return n;
    },

    /* 20/11/2026 (Rogério, Morada Nova: "a escrita deve ficar correta"): texto do órgão lido por OCR com palavra colada,
       espaço no lugar errado e sem acento ("ADMINISTRACAODAOBR A", "PAVIMENTACAOSISTEMAVIARIO"). Dicionário = palavras das
       descrições oficiais da base (milhares de palavras de orçamento, com acento) + conectivos. Só mexe numa frase (palavras
       separadas por espaço) que tenha palavra fora do dicionário, e só aceita quando TODAS as letras da frase ficam cobertas
       por palavras do dicionário, nas mesmas letras e na mesma ordem (nada é inventado nem trocado). */
    vocabulario: function (descricoes) {
      var cont = {}, voc = {};
      (descricoes || []).forEach(function (d) {
        (String(d || "").toUpperCase().match(/[A-ZÀ-Ü]+/g) || []).forEach(function (w) {
          var k = _normTxt(w); if (!k) return;
          cont[k] = cont[k] || {}; cont[k][w] = (cont[k][w] || 0) + 1;
        });
      });
      Object.keys(cont).forEach(function (k) {
        var formas = cont[k], melhor = null;
        Object.keys(formas).forEach(function (f) { if (!melhor || formas[f] > formas[melhor] || (formas[f] === formas[melhor] && f.length > melhor.length)) melhor = f; });
        // palavra de 1–2 letras só entra se for conectivo de verdade (sigla de 2 letras do catálogo vira ruído)
        if (k.length <= 2 && !/^(A|E|O|AS|OS|DA|DE|DO|EM|NA|NO|AO|OU)$/.test(k)) return;
        voc[k] = { forma: melhor, n: Object.keys(formas).reduce(function (s2, f) { return s2 + formas[f]; }, 0) };
      });
      /* palavras de orçamento que a base pode não ter (mesma lista do leitor do CertamePRO, leitura_projeto_basico.py) */
      "ABERTO ACABAMENTO ACESSIBILIDADE ACRÍLICA ACRÍLICO ADESIVA ADITIVO ADMINISTRATIVO ADMINISTRAÇÃO ADQUIRIDA ADQUIRIDO ADVERTÊNCIA AJUDANTE ALERTA ALTURA ALVENARIA AMPLIAÇÃO ANTICHAMA ANTICORROSIVO APARENTE APLICADA APLICAÇÃO APROXIMADO AREIA ARGAMASSA ARMADO ARRIMO ASFALTO ASSENTADO ASSENTAMENTO ATERRAMENTO ATÉ AUXÍLIO AVENIDA AÇO BANQUETA BANQUETAS BARRAMENTO BARREIRAS BASCULANTE BATATAIS BRAÇO BRILHANTE CABEÇA CABO CAIAÇÃO CAL CALCETEIRO CALÇADA CALÇADAS CAMINHONETE CAMINHÃO CAMPO CANTEIRAS CANTEIRO CANTEIROS CAPACIDADE CARBONO CARGA CARPINTEIRO CARREGADEIRA CARROCERIA CATEGORIA CAVA CAVALO CENTRAL CERÂMICO CHAPA CHAVE CIMENTO CIRCULAR COBERTURA COM COMANDO COMPACTADOR COMPENSADA COMPLEMENTARES COMPOSIÇÃO COMPOSIÇÕES COMPRESSOR COMPRESSÃO COMUM COMUNICAÇÃO CONCRETO CONFECÇÃO CONSTANTE CONSTRUÇÃO CONTENÇÃO CONTROLE CORRUGADO CORTADORA DAS DEMOLIÇÃO DEMOLIÇÕES DEMÃOS DESEMPOLADO DESEMPOLAMENTO DESMATAMENTO DESMOBILIZAÇÃO DIRECIONAL DISCOS DISJUNTOR DISTRIBUIÇÃO DIVERSAS DIVERSOS DOS DRENAGEM DUAS DUTO EDUCAÇÃO EIXOS ELETRICISTA ELETRODO ELETRODUTO ELEVADA ELEVADAS ELÉTRICA ELÉTRICO ENCARGOS ENCARREGADO ENERGIA ENFERMIDADE ENGENHEIRO ENSAIOS ENTERRADA ENTULHO EQUIPAMENTO EQUIPAMENTOS ESCAVAÇÃO ESGOTO ESMALTE ESQUADRIAS ESTABILIZAÇÃO ESTRUTURA ESTRUTURAL ESTRUTURAS EXECUÇÃO EXPURGO EXTERNAS FAIXA FAIXAS FERRO FERROSOS FINAL FIO FITA FLEXÍVEL FORMA FORNECEDOR FORNECIMENTO FOTOELÉTRICO FRETE FRIO FUNDAÇÃO FUNDAÇÕES FUNDO FURADO GALVANIZADA GALVANIZADO GASOLINA GERAL GRADE GRAMA GRANULOMÉTRICA GROSSA GUINDASTE GUINDAUTO HASTE HIDRATADA HIDROSSANITÁRIA HIDRÁULICA HIDRÁULICO HIDRÓFUGO IGUAL ILUMINAÇÃO INDENIZADAS INDENIZADO INDENIZAÇÃO INFRAESTRUTURA INSTALAÇÃO INSTALAÇÕES INTERTRAVADA INTERTRAVADO ISOLANTE JARDIM JARDINEIRO JARDINS JAZIDA JÚNIOR KOMBI LANÇAMENTO LASTRO LATERAIS LATERAL LED LEI LIMPEZA LOCAL LOMBO LONA LUMINÁRIA MADEIRA MANUAL MANUTENÇÃO MARCADOR MARTELETE MASSA MATERIAIS MATERIAL MATERNIDADE MECANIZADA MECÂNICO MEIO MENOR MESTRE METAIS MICROESFERA MISTA MISTURA MOBILIZAÇÃO MOBILIÁRIO MOLDADO MONOPOLAR MOTONIVELADORA MOTOR MOVIMENTAÇÃO MUDA MURO MÁXIMA MÉDIA NAS NIVELADOR NIVELADORA NOMINAL NOS NÃO OBRA OBRAS ORNAMENTAL PADRÃO PAISAGISMO PALMEIRA PARA PARALELEPÍPEDO PAREDE PAREDES PASSEIO PASSEIOS PATERNIDADE PAVIMENTAÇÃO PAVIMENTO PEAD PEDESTRE PEDESTRES PEDRA PEDREIRA PEDREIRO PENEIRADA PERFURADA PESO PINTOR PINTURA PISO PISOS PLACA PLACAS PLANA PLANTIO PLUVIAIS PLÁSTICA PNEUMÁTICO PNEUS PODOTÁTIL POLIDO PONTALETE PORTLAND POSTE POSTO PRANCHA PRAÇA PREGO PRELIMINAR PRELIMINARES PREPARO PRETA PRETO PROJETO PROJETOS PVC PÚBLICA QUADRO RAMPA REFLETIVA REFORMA REGULARIZAÇÃO REINCIDÊNCIA REJUNTAMENTO RELÉ RESCISÃO RESINA RESINADA RESISTÊNCIA RETIRADA RETIRADAS REVERSÍVEL REVESTIDO REVESTIMENTO REVESTIMENTOS REVITALIZAÇÃO RUA SAVEIRO SECA SEGURANÇA SELADOR SEM SERRALHEIRO SERVENTE SERVIÇO SERVIÇOS SIMPLES SINALIZAÇÃO SINTÉTICO SISTEMA SOBRE SOLDADOR SOLO STANDARD SUBSTITUIÇÃO SUPERCAL SUPERESTRUTURA SUPERFÍCIE TANQUE TECNOLÓGICO TEMPOS TEODOLITO TERRA TERRAPLENAGEM TEXTURA TIJOLINHO TIJOLO TINTA TIPO TOPOGRÁFICO TOPÓGRAFO TOSCA TRANSPORTE TRATOR TRAÇO TRIFÁSICO TRÂNSITO URBANAS URBANIZADA URBANIZAÇÃO URBANO USINADA UTILITÁRIO VALA VEGETAL VEÍCULO VIAS VIBRATÓRIA VIDRO VISUAL VIÁRIA VIÁRIO ÁGUA ÁGUAS ÁREA SUBLEITO VIÁRIO VIÁRIA VIÁRIOS URBANA URBANO MEIO-FIO".split(" ").forEach(function (w) { var k = _normTxt(w); if (k && !voc[k]) voc[k] = { forma: w, n: 5 }; });
      ["DA", "DE", "DO", "DAS", "DOS", "EM", "NA", "NO", "E", "A", "O", "COM", "PARA", "SEM", "AO"].forEach(function (w) { if (!voc[w]) voc[w] = { forma: w, n: 1000 }; });
      return voc;
    },

    corrigirTexto: function (t, voc) {
      t = String(t == null ? "" : t);
      if (!voc || !t || t !== t.toUpperCase()) return t;
      function conhece(w) { var k = _normTxt(w); return !k || /\d/.test(w) || !!voc[k]; }
      function segmentar(k) {
        var n = k.length, best = new Array(n + 1); best[0] = { c: 0, w: [] };
        for (var i = 0; i < n; i++) {
          if (!best[i]) continue;
          for (var j = i + 1; j <= Math.min(n, i + 24); j++) {
            var v = voc[k.slice(i, j)]; if (!v) continue;
            var c = best[i].c + 1 + (j - i <= 2 ? 0.6 : 0) - Math.min(0.3, Math.log(v.n + 1) / 40);
            if (!best[j] || c < best[j].c) best[j] = { c: c, w: best[i].w.concat([v.forma]) };
          }
        }
        return best[n] ? best[n].w : null;
      }
      // frases = sequências de palavras só de letras separadas por espaço
      /* acento: só ACRESCENTA (palavra escrita sem nenhum acento → forma acentuada da base); acento já escrito nunca sai
         ("LÁTEX", "CÉU" ficam) — a forma mais frequente da base às vezes é a sem acento */
      function acentuar(w) {
        if (w.length <= 2 || /[À-Ü]/.test(w)) return w;
        // palavras que existem com e sem acento, com sentidos diferentes (revolver o solo × revólver; secretaria × secretária)
        if (/^(CERA|REVOLVER|SECRETARIA|ESTA|ESTAO|SERIA|PUBLICO|PRATICA|PRATICO|DUVIDA|CAMARA|MEDICO|SABIA|VARIA|VARIO|INICIO|CRITICA|ARVORES?)$/.test(w)) return w;
        var v = voc[_normTxt(w)];
        return v && /[À-Ü]/.test(v.forma) && _normTxt(v.forma) === _normTxt(w) ? v.forma : w;
      }
      return t.replace(/[A-ZÀ-Ü]+(?: +[A-ZÀ-Ü]+)*/g, function (frase) {
        var partes = frase.split(/( +)/), toks = [], i, j;   // toks = índices das palavras em `partes`
        for (i = 0; i < partes.length; i += 2) toks.push(i);
        var feito = {};
        /* palavra colada/quebrada = desconhecida com 4+ letras (curta como "PÓ" não dispara nada). Remonta só a janela
           em volta dela (até 2 palavras de cada lado), a menor que fica toda coberta pelo dicionário. */
        for (var a = 0; a < toks.length; a++) {
          var w = partes[toks[a]];
          if (feito[a] || conhece(w) || _normTxt(w).length < 4) continue;
          var janelas = [[0, 0], [-1, 0], [0, 1], [-1, 1], [-2, 0], [0, 2], [-2, 1], [-1, 2], [-2, 2]], achou = null;
          for (j = 0; j < janelas.length && !achou; j++) {
            var de = a + janelas[j][0], ate = a + janelas[j][1];
            if (de < 0 || ate >= toks.length) continue;
            var livre = true; for (i = de; i <= ate; i++) if (feito[i]) livre = false;
            if (!livre) continue;
            var junto = ""; for (i = de; i <= ate; i++) junto += _normTxt(partes[toks[i]]);
            var seg = segmentar(junto);
            if (seg) achou = { de: de, ate: ate, seg: seg };
          }
          if (!achou) continue;
          /* artigo solto entre duas palavras ("PAVIMENTAÇÃO O SISTEMA") num título de orçamento é o "D" que o OCR perdeu
             ("DO SISTEMA"): só dentro da janela remontada (que já estava colada/quebrada) */
          var sg = achou.seg, ant = achou.de > 0 ? partes[toks[achou.de - 1]] : null;
          for (var q = 0; q < sg.length - 1; q++) if (/^(O|A|OS|AS)$/.test(sg[q]) && (q > 0 || ant)) sg[q] = "D" + sg[q];
          partes[toks[achou.de]] = sg.join(" ");
          for (i = achou.de + 1; i <= achou.ate; i++) { partes[toks[i]] = ""; partes[toks[i] - 1] = ""; }
          for (i = achou.de; i <= achou.ate; i++) feito[i] = true;
        }
        for (a = 0; a < toks.length; a++) if (!feito[a]) partes[toks[a]] = acentuar(partes[toks[a]]);
        return partes.join("");
      });
    },

    /* Aplica corrigirTexto nas etapas e nos itens do órgão (travadoOrgao) de um orçamento de licitação. Guarda o lido em
       `descricaoOrgaoLida`/`nomeOrgaoLido`. Devolve quantos textos mudaram (idempotente). */
    corrigirEscrita: function (orc, voc) {
      if (!orc || !voc || !this.cfg(orc)) return 0;
      var self = this, n = 0;
      (orc.etapas || []).forEach(function (e) {
        if (!e) return;
        var nm = s(e.nome); var nv = self.corrigirTexto(nm, voc);
        if (nv && nv !== nm) { if (!e.nomeOrgaoLido) e.nomeOrgaoLido = nm; e.nome = nv; n++; }
        (e.itens || []).forEach(function (it) {
          if (!it || !it.travadoOrgao) return;
          var d = s(it.descricao), dv = self.corrigirTexto(d, voc);
          if (dv && dv !== d) { if (!it.descricaoOrgaoLida) it.descricaoOrgaoLida = d; it.descricao = dv; n++; }
        });
      });
      return n;
    },

    aplicarPacote: function (orc, bloco) {
      if (!orc || !bloco || typeof bloco !== "object") return null;
      orc.config = (orc.config && typeof orc.config === "object") ? orc.config : {};
      var lic = (orc.config.licitacao && typeof orc.config.licitacao === "object") ? orc.config.licitacao : {};
      orc.config.licitacao = lic;
      lic.ativo = true;
      lic.certamepro = true;
      lic.certame = s(bloco.certame);
      lic.pncp = s(bloco.numero_controle_pncp);
      /* CertamePRO 0.18.6: número do edital e processo separados (o bloco traz os dois) */
      if (s(bloco.numero_edital) && !s(lic.numero_edital)) lic.numero_edital = s(bloco.numero_edital);
      if (bloco.processo !== undefined && lic.processo_adm === undefined) lic.processo_adm = s(bloco.processo);
      var org = (bloco.orgao && typeof bloco.orgao === "object") ? bloco.orgao : {};
      lic.orgao = { nome: s(org.nome), cnpj: s(org.cnpj) };
      lic.criterio = s(bloco.criterio_julgamento);
      lic.valorEstimado = num(bloco.valor_estimado) > 0 ? num(bloco.valor_estimado) : 0;
      lic.bdiRef = (bloco.bdi_referencia_pct != null && isFinite(Number(bloco.bdi_referencia_pct))) ? Number(bloco.bdi_referencia_pct) : null;
      lic.dataBase = s(bloco.data_base);
      lic.precosIncluemBdi = bloco.precos_incluem_bdi === true;
      lic.devolverPara = s(bloco.devolver_para);
      /* BDI DIFERENCIADO do edital (Súmula TCU 253 / Acórdão 2622/2013), campo OPCIONAL do pacote:
         `bdi_diferenciado: { percentual, params? }` → `orc.bdiDiferenciado`. Os itens que o usam chegam marcados no próprio orçamento
         do pacote (`item.bdiDiferenciado: true`) e passam como vieram. Pacote sem o campo não mexe no que o orçamento já tem
         (importar de novo é idempotente); percentual inválido (≤ 0 ou ≥ 100) é ignorado, nunca vira BDI. */
      var bdd = bloco.bdi_diferenciado;
      if (bdd && typeof bdd === "object" && !Array.isArray(bdd) && num(bdd.percentual) > 0 && num(bdd.percentual) < 100) {
        orc.bdiDiferenciado = { percentual: num(bdd.percentual) };
        if (bdd.params && typeof bdd.params === "object" && !Array.isArray(bdd.params)) {
          try { orc.bdiDiferenciado.params = JSON.parse(JSON.stringify(bdd.params)); } catch (eBd) {}
        }
      }
      /* campo PROPOSTO ao CertamePRO (docs/LANCE-READEQUADO.md): o último lance do certame. Ausente no pacote de hoje; quando vier, a tela de readequar já abre com ele. */
      if (bloco.ultimo_lance != null && num(bloco.ultimo_lance) > 0) lic.ultimoLance = num(bloco.ultimo_lance);
      /* link para voltar à tela do certame depois de devolver (só http/https;
         qualquer outro esquema, como javascript:, é descartado) */
      lic.urlCertame = /^https?:\/\//i.test(s(bloco.url_certame)) ? s(bloco.url_certame) : "";
      /* base do link dos PDFs do edital (vagas): url_arquivo + encodeURIComponent(caminho) + "#page=N" — só http/https */
      lic.urlArquivo = /^https?:\/\//i.test(s(bloco.url_arquivo)) ? s(bloco.url_arquivo) : "";
      /* o que o CertamePRO avisou ao montar o pacote (item fora por falta de
         quantidade, item sem preço do órgão) — ver avisos(), chave "pacote" */
      lic.avisosPacote = (Array.isArray(bloco.avisos) ? bloco.avisos : []).map(function (x) { return s(x); }).filter(function (x) { return !!x; }).slice(0, 10);
      /* ⚠ OBRA OU SERVIÇO DE ENGENHARIA (`obra_engenharia`) é o que liga os
         limites de 75%/85% do art. 59, §§ 4º e 5º — que a lei restringe a
         "obras e serviços de engenharia". Até 13/10/2026 o padrão era TRUE:
         pregão de serviço comum vindo do CertamePRO ganhava "proposta
         inexequível" por uma regra que não vale para ele. Sem a informação, o
         padrão agora é FALSE — e o aviso diz, com todas as letras, que os
         limites NÃO estão sendo aplicados (calar seria esconder o limite de
         quem disputa obra). Só booleano conta: texto ou número é "não
         informado". Uma escolha da pessoa em ⚙ Parâmetros (obraInformada)
         não é desfeita por pacote que não traz o campo. */
      if (bloco.obra_engenharia === true || bloco.obra_engenharia === false) {
        lic.obra = bloco.obra_engenharia; lic.obraInformada = true;
      } else if (!lic.obraInformada) {
        lic.obra = false; lic.obraInformada = false;
      }

      /* Mapa de referência. Por NÚMERO do item no órgão (numeroOrigem) é a chave
         forte; por CÓDIGO só vale quando o código aparece UMA vez na planilha do
         órgão — com duas ocorrências a chave seria ambígua e o aviso de um item
         sairia com o preço do outro (não se casa por semelhança). */
      var porN = {}, porC = {}, cont = {}, n = 0;
      var itens = Array.isArray(bloco.itens_referencia) ? bloco.itens_referencia : [];
      /* `preco_unitario_bdi`: o preço COM BDI do órgão (o que a planilha dele
         imprime) — ver refDoItem, que o prefere à conta sem × BDI. */
      var comBdiDe = function (r) { var v = num(r.preco_unitario_bdi); return v > 0 ? v : null; };
      itens.forEach(function (r) {
        if (!r || typeof r !== "object") return;
        var p = num(r.preco_unitario);
        if (!(p > 0)) return;
        var reg = { numero: s(r.numero), codigo: s(r.codigo), fonte: s(r.fonte), preco: p, precoBdi: comBdiDe(r) };
        if (reg.numero) { porN[reg.numero] = reg; n++; }
        if (reg.codigo) cont[reg.codigo] = (cont[reg.codigo] || 0) + 1;
      });
      itens.forEach(function (r) {
        if (!r || typeof r !== "object") return;
        var cod = s(r.codigo), p = num(r.preco_unitario);
        if (cod && p > 0 && cont[cod] === 1) porC[cod] = { numero: s(r.numero), codigo: cod, fonte: s(r.fonte), preco: p, precoBdi: comBdiDe(r) };
      });
      /* LEITURA DO PDF DO ÓRGÃO (BDI, encargos, cronograma, memória, tabelas, conferência), que o
         pacote do CertamePRO traz em `leitura`. É a matéria-prima do pacote da proposta
         (js/licitacaodocs.js). Fica dentro de config.licitacao, que o Excel leva inteiro na aba _meta
         e o orçamento leva em todo salvar/exportar — nada de campo solto que se perca no caminho.
         Cópia profunda: o pacote importado não pode ficar amarrado ao objeto do orçamento.
         Pacote SEM `leitura` não apaga a que já está (importar de novo é idempotente). */
      if (bloco.leitura && typeof bloco.leitura === "object" && !Array.isArray(bloco.leitura)) {
        try { lic.leitura = JSON.parse(JSON.stringify(bloco.leitura)); } catch (eL) {}
      }
      /* ORÇAMENTO AUTOMÁTICO (contrato v1, 08/11/2026; js/licitacaoauto.js). Campos
         OPCIONAIS: só gravam quando o pacote os traz — pacote sem eles deixa
         config.licitacao exatamente como era (compatibilidade). */
      if (bloco.orcamento_automatico === true || bloco.orcamento_automatico === false) lic.orcamentoAutomatico = bloco.orcamento_automatico;
      if (s(bloco.preset)) lic.presetPacote = s(bloco.preset);
      if (s(bloco.regime_execucao)) lic.regimeExecucao = s(bloco.regime_execucao);
      if (s(bloco.arredondamento)) lic.arredondamentoPacote = s(bloco.arredondamento);

      /* EMPRESA DO CERTAME (contrato proposta completa v1, 08/11/2026). `licitante` é a empresa que
         DISPUTA este certame (não a da conta). Os documentos da proposta usam SÓ ela
         (LicitacaoDocs.empresaDoCertame). Cópia só dos campos conhecidos, como texto.
         ⚠ As imagens (timbradoTopo/timbradoFundo) NÃO ficam em config.licitacao: ele vai inteiro na aba
         _meta do Excel e no armazenamento do orçamento. Vão para guardarTimbrado (por CNPJ).
         Pacote sem `licitante` não apaga o que já está (importar de novo é idempotente). */
      if (bloco.licitante && typeof bloco.licitante === "object" && !Array.isArray(bloco.licitante)) {
        var lt = {}, algum = false;
        CAMPOS_LICITANTE.forEach(function (k) { var v = s(bloco.licitante[k]); lt[k] = v; if (v) algum = true; });
        /* 23/11/2026: certame "Documentos sem identificação": o documento padrão sai sem nenhum dado (LicitacaoDocs.empresaDoCertame apaga tudo
           quando vê a marca). 02/12/2026: os dados que o CertamePRO 0.21.2 manda junto com a marca ficam guardados, para a versão
           IDENTIFICADA da proposta (as duas versões saem sempre). Pacote antigo, sem dados e com a marca: licitante vazio, como antes. */
        if (bloco.licitante.semIdentificacao === true && !algum) {
          lt.semIdentificacao = true;
          lic.licitante = lt;
          lic.licitanteTimbrado = null;
        } else if (algum) {
          if (bloco.licitante.semIdentificacao === true) lt.semIdentificacao = true;
          lic.licitante = lt;
          var temK = function (k) { return Object.prototype.hasOwnProperty.call(bloco.licitante, k); };
          var temChavesTimb = { topo: temK("timbradoTopo"), fundo: temK("timbradoFundo"), pagina: temK("timbradoPagina") };
          var tb = this.guardarTimbrado(lt.cnpj, bloco.licitante.timbradoTopo, bloco.licitante.timbradoFundo, bloco.licitante.timbradoPagina, bloco.licitante.timbradoMargens, temChavesTimb);
          lic.licitanteTimbrado = tb;
        }
      }
      /* CARTA DO EDITAL: {nome, pagina} quando o edital tem carta de apresentação própria (modelo preenchido no CertamePRO). Com ela o documento não
         sai com a carta do OrçaPRO. Pacote sem a chave preserva; chave presente e vazia/null remove. */
      if (Object.prototype.hasOwnProperty.call(bloco, "carta_do_edital")) {
        var cde = bloco.carta_do_edital;
        if (cde && typeof cde === "object" && !Array.isArray(cde) && s(cde.nome)) {
          var pgC = Number(cde.pagina);
          lic.cartaDoEdital = { nome: s(cde.nome).slice(0, 200), pagina: (isFinite(pgC) && pgC > 0) ? Math.floor(pgC) : null };
        } else delete lic.cartaDoEdital;
      }
      /* prazo de execução lido do edital: inteiro de 1 a 3650; fora disso ignora */
      var pz = Number(bloco.prazo_execucao_dias);
      if (isFinite(pz) && Math.floor(pz) === pz && pz >= 1 && pz <= 3650) lic.prazoExecucaoDias = pz;
      /* OBJETO do edital (texto) e VALIDADE DA PROPOSTA exigida nele (dias, inteiro de 1 a 3650) com o texto de quando ela
         começa a contar. Só gravam quando o pacote os traz: pacote sem eles não apaga o que já está (idempotente).
         A carta usa o objeto daqui, nunca o nome do órgão (js/licitacaodocs.js, objetoDaCarta). */
      if (s(bloco.objeto)) lic.objeto = s(bloco.objeto).slice(0, 2000);
      var vdE = Number(bloco.validade_dias);
      if (isFinite(vdE) && Math.floor(vdE) === vdE && vdE >= 1 && vdE <= 3650) lic.validadeDiasEdital = vdE;
      if (s(bloco.validade_inicio)) lic.validadeInicio = s(bloco.validade_inicio).slice(0, 200);
      /* totais de encargos que o órgão publicou sem a tabela por grupo. DOIS formatos chegam do CertamePRO:
           bloco.encargos_totais        { horista, mensalista, regime, uf, fonte }       (contrato)
           bloco.leitura.encargos_totais { horista, mensalista, desonerado (boolean), fonte }  (leitura dos anexos, leitura_anexos.py)
         Os dois viram um só (`regime` texto); o do próprio bloco vale primeiro. */
      var et = bloco.encargos_totais;
      if (!(et && typeof et === "object" && !Array.isArray(et)) && bloco.leitura && typeof bloco.leitura === "object") et = bloco.leitura.encargos_totais;
      if (et && typeof et === "object" && !Array.isArray(et)) {
        var eh = Number(et.horista), em = Number(et.mensalista);
        if (isFinite(eh) && isFinite(em) && eh > 0 && em > 0) {
          var regT = s(et.regime);
          if (!regT) regT = et.desonerado === true ? "desonerado" : (et.desonerado === false ? "nao_desonerado" : "");
          lic.encargosTotais = { horista: eh, mensalista: em, regime: regT, fonte: s(et.fonte) };
          /* UF opcional: o órgão que diz de que praça são os totais manda mais que qualquer dedução */
          var ufT = s(et.uf).toUpperCase();
          if (/^[A-Z]{2}$/.test(ufT)) lic.encargosTotais.uf = ufT;
        }
      }
      /* pendências do cadastro da empresa do certame que o CertamePRO avisou: [{campo, texto, link}] */
      if (Array.isArray(bloco.licitante_pendencias)) {
        lic.licitantePendencias = bloco.licitante_pendencias.slice(0, 30).map(function (p) {
          if (typeof p === "string") return { campo: "", texto: s(p).slice(0, 300), link: "" };
          p = (p && typeof p === "object") ? p : {};
          var lk = s(p.link);
          return { campo: s(p.campo).slice(0, 80), texto: s(p.texto).slice(0, 300), link: /^https?:\/\//i.test(lk) ? lk.slice(0, 500) : "" };
        }).filter(function (p) { return !!(p.campo || p.texto); });
      }

      lic.refs = { n: porN, c: porC };
      lic.nRefs = n || Object.keys(porC).length;
      lic.travaLiberada = false;

      /* BASES EXIGIDAS PELO EDITAL: fonte, UF, competência e regime de cada
         tabela que o edital fixa. Entrada sem fonte ou sem competência válida
         não entra (nunca se inventa o mês) — e a contagem das ignoradas fica,
         para o painel dizer que o pacote trouxe algo que não deu para ler.
         As escolhas já registradas (usar outra competência) sobrevivem a uma
         reimportação: são decisão de quem orça, com data e autor. */
      if (Array.isArray(bloco.bases_exigidas)) {
        var cont = { proprias: 0 };
        lic.basesExigidas = this.lerBasesExigidas(bloco.bases_exigidas, cont);
        lic.basesProprias = cont.proprias;
        lic.basesExigidasIgnoradas = bloco.bases_exigidas.length - lic.basesExigidas.length - cont.proprias;
      }

      /* Tudo que está no pacote veio da planilha do órgão: trava. Item que a
         pessoa acrescentar DEPOIS não leva a marca e continua livre (e o
         aviso de "fora da planilha do órgão" o mostra). */
      var travados = 0;
      /* 19/11/2026 (Rogério, Morada Nova): o projeto do órgão é SEINFRA e os itens chegam com o código da SEINFRA
         (C2872, C3233...), mas sem a base marcada: o item não abria o analítico e não aparecia a etiqueta SEINFRA.
         Quando o edital usa a SEINFRA (bases exigidas ou tabela lida do projeto) e o código tem o formato dela
         (C + 4 dígitos), o item já entra ligado à SEINFRA. Código fora desse formato (CXXXX, próprio) fica como veio. */
      var leitTab = (bloco.leitura && bloco.leitura.tabelas && typeof bloco.leitura.tabelas === "object") ? bloco.leitura.tabelas : {};
      var cabTxt = "";
      try { cabTxt = JSON.stringify((bloco.leitura && (bloco.leitura.cabecalho || bloco.leitura.desonerado)) || ""); } catch (eCab) { cabTxt = ""; }
      var usaSeinfra = !!s(leitTab.seinfra) || /SEINFRA/i.test(cabTxt)
        || (lic.basesExigidas || []).some(function (b) { return /SEINFRA/i.test(s(b && b.fonte)); });
      (orc.etapas || []).forEach(function (e) {
        ((e && e.itens) || []).forEach(function (it) {
          if (!it || s(it.baseFonte)) return;
          var oU = s(it.origem).toUpperCase(), fU = s(it.fonte).toUpperCase();
          var declarou = /SEINFRA/.test(fU) || /SEINFRA/.test(oU);
          if ((usaSeinfra || declarou) && /^C\d{4}$/.test(s(it.codigo).toUpperCase()) && !/SINAPI/.test(oU)) {
            it.baseFonte = "SEINFRA"; it.origem = "SEINFRA";
          }
        });
      });
      (orc.etapas || []).forEach(function (e) {
        ((e && e.itens) || []).forEach(function (it) {
          if (!it) return;
          it.travadoOrgao = true; travados++;
          /* MARCA DO QUE O ÓRGÃO MANDOU (orçamento automático, js/licitacaoauto.js): o preço e a
             identificação do item NA IMPORTAÇÃO. É daqui — não do preço atual — que o automático
             sabe o que é "preço do órgão" e se a pessoa já mexeu. Reimportar não a sobrescreve se o
             item já a tem (o orçamento que entra pelo pacote traz o item novo, sem a marca). */
          if (!it.orgao) it.orgao = { custo: num(it.custoUnitario), mo: it.custoMO != null ? num(it.custoMO) : null, mat: it.custoMAT != null ? num(it.custoMAT) : null,
            eq: it.custoEQ != null ? num(it.custoEQ) : null, codigo: s(it.codigo), origem: it.origem, baseFonte: it.baseFonte };
        });
      });
      lic.nTravados = travados;
      /* ITENS IDENTIFICADOS NO EDITAL (CertamePRO 0.12.4): vão para uma etapa
         OPCIONAL, depois da trava acima (eles NÃO são do órgão: o preço e a
         quantidade ficam livres para o orçamentista). */
      if (Array.isArray(bloco.itens_identificados)) {
        var ri = this.aplicarItensIdentificados(orc, bloco.itens_identificados);
        lic.itensIdentificados = { recebidos: bloco.itens_identificados.length, novos: ri.novos, mantidos: ri.mantidos, ignorados: ri.ignorados };
      }
      this.prepararPeloEdital(orc, lic);
      return lic;
    },

    /* PREPARO AUTOMATICO PELO EDITAL (27/11/2026, pedido do Rogerio: "o sistema identifica tudo e ja marca o que for preciso;
       se deixar para o usuario ele erra ou deixa desmarcado"). O que o edital/planilha do orgao DIZ entra sozinho no orcamento,
       so nos campos VAZIOS (escolha ja feita por quem orca nunca e desfeita). Cada campo preenchido fica registrado em
       lic.preparoAuto (de onde veio), para a tela e a auditoria. Morada Nova: sem o regime no orcamento, as 666 CPUs da
       proposta saiam "Sem detalhamento" embora a tabela de encargos do orgao dissesse "desonerado". */
    prepararPeloEdital: function (orc, lic) {
      if (!orc || !lic) return [];
      var feito = [], leit = (lic.leitura && typeof lic.leitura === "object") ? lic.leitura : {};
      var bases = Array.isArray(lic.basesExigidas) ? lic.basesExigidas : [];
      var UFS = "AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO".split(" ");
      /* UF: a da obra ("Morada Nova/CE"); sem ela, a UNICA UF das bases exigidas */
      if (!s(orc.uf)) {
        var loc = s(orc.obra && orc.obra.local).toUpperCase(), m = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(loc), uf = "", de = "";
        if (m && UFS.indexOf(m[1]) >= 0) { uf = m[1]; de = "local da obra (" + s(orc.obra.local) + ")"; }
        if (!uf) {
          var ufsB = []; bases.forEach(function (b) { var u = s(b && b.uf).toUpperCase(); if (u && ufsB.indexOf(u) < 0) ufsB.push(u); });
          if (ufsB.length === 1) { uf = ufsB[0]; de = "base exigida no edital"; }
        }
        if (uf) { orc.uf = uf; feito.push({ campo: "UF", valor: uf, de: de }); }
      }
      /* regime (desonerado ou nao): tabela de encargos do orgao > tabelas do projeto > bases exigidas (todas no mesmo regime) */
      if (orc.desonerado !== true && orc.desonerado !== false) {
        var rg = null, deR = "";
        if (leit.encargos && (leit.encargos.desonerado === true || leit.encargos.desonerado === false)) { rg = leit.encargos.desonerado; deR = "tabela de encargos do orgao"; }
        else if (leit.tabelas && (leit.tabelas.desonerado === true || leit.tabelas.desonerado === false)) { rg = leit.tabelas.desonerado; deR = "tabelas do projeto"; }
        else {
          var regs = []; bases.forEach(function (b) { var r = s(b && b.regime) || "?"; if (regs.indexOf(r) < 0) regs.push(r); });   /* base sem regime informado = duvida: nao decide */
          if (regs.length === 1 && regs[0] !== "?") { rg = regs[0] === "desonerado"; deR = "base exigida no edital"; }
        }
        if (rg !== null) { orc.desonerado = rg; feito.push({ campo: "regime", valor: rg ? "desonerado" : "nao desonerado", de: deR }); }
      }
      /* competencia SINAPI: a da base exigida (uma so) */
      if (!s(orc.competenciaSinapi)) {
        var cs = []; bases.forEach(function (b) { if (b && /SINAPI/.test(s(b.catId)) && s(b.competencia) && cs.indexOf(s(b.competencia)) < 0) cs.push(s(b.competencia)); });
        if (cs.length === 1) { orc.competenciaSinapi = cs[0]; feito.push({ campo: "competencia SINAPI", valor: cs[0], de: "base exigida no edital" }); }
      }
      /* prazo de execucao do edital no comercial, se vazio */
      if (lic.prazoExecucaoDias && orc.comercial && !s(orc.comercial.prazoExecucao)) {
        orc.comercial.prazoExecucao = lic.prazoExecucaoDias + " dias"; feito.push({ campo: "prazo de execucao", valor: orc.comercial.prazoExecucao, de: "edital" });
      }
      lic.preparoAuto = feito;
      return feito;
    },

    /* ------------------------------------------------------------------
     * 1b) ITENS IDENTIFICADOS NO EDITAL, FORA DA PLANILHA DO ÓRGÃO
     *
     * O CertamePRO acha no edital/memorial/projetos serviços que a planilha do
     * órgão não tem (`tipo:"omissao"`) ou tem com outra quantidade
     * (`tipo:"divergencia_quantidade"`). Em obra por preço global a proposta
     * segue a planilha do órgão — esses itens NÃO podem entrar no valor. Por
     * isso vão numa etapa OPCIONAL (fora de `precoObrigatorio`, que é o que
     * `totalProposta` lê), para o orçamentista dimensionar preço e risco e
     * embasar o pedido de esclarecimento.
     *
     * ⚠ NUNCA SE INVENTA CÓDIGO NEM PREÇO: o item nasce sem código ("—"), com
     *   custo 0 e marcado `aCompor` — o orçamentista escolhe a composição.
     * ⚠ O MOTIVO E A ORIGEM (arquivo, página, trecho) VÃO NA MEMÓRIA DE CÁLCULO
     *   do item: é onde o Excel, o laudo e a tela já mostram a justificativa.
     * ⚠ IMPORTAR DE NOVO NÃO DUPLICA: a chave é o `id` do pacote (guardado em
     *   `item.identificadoEdital.id`; o id do item é derivado dele). O item que
     *   já existe fica como está — preço e composição digitados não se perdem.
     * ------------------------------------------------------------------ */
    NOME_ETAPA_IDENTIFICADOS: "Itens identificados no edital (fora da planilha do órgão)",
    ID_ETAPA_IDENTIFICADOS: "eta-ident-edital",
    ehEtapaIdentificados: function (e) { return !!(e && (e.identificadosEdital === true || e.id === this.ID_ETAPA_IDENTIFICADOS)); },
    /* ------------------------------------------------------------------
     * VAGAS do CertamePRO: item do edital que a leitura não trouxe. Fica no
     * lugar exato (a numeração é por posição) e sai da lista quando ganha
     * código e quantidade (Orcamento.normalizarVaga).
     * ------------------------------------------------------------------ */
    ehVaga: function (it) { return !!(it && it.vaga === true); },
    vagas: function (orc) {
      var out = [];
      ((orc && orc.etapas) || []).forEach(function (e, ei) {
        ((e && e.itens) || []).forEach(function (it, ii) {
          if (it && it.vaga === true) out.push({ etapaId: e.id, itemId: it.id, numero: s(it.numeroOrigem) || (typeof Orcamento !== "undefined" ? Orcamento.itemNumero(ei, ii) : "") || s(it.descricao).slice(0, 40), motivo: s(it.vagaMotivo) });
        });
      });
      return out;
    },
    textoVagas: function (vs) {
      var n = vs.length, lista = vs.slice(0, 12).map(function (v) { return v.numero; }).join(", ") + (n > 12 ? " e mais " + (n - 12) : "");
      return n + " item(ns) do órgão ainda não preenchidos: " + lista;
    },
    /* link do PDF do edital na página do item; "" quando falta o arquivo ou a base do link */
    linkVagaPdf: function (orc, it) {
      var p = it && it.vagaPdf, c = this.cfg(orc);
      if (!p || !s(p.caminho) || !c || !/^https?:\/\//i.test(s(c.urlArquivo))) return "";
      var pg = parseInt(p.pagina, 10);
      return s(c.urlArquivo) + encodeURIComponent(s(p.caminho)) + (pg > 0 ? "#page=" + pg : "");
    },

    ehItemAComporIdentificado: function (it) { return !!(it && it.identificadoEdital && it.aCompor === true); },
    _memoriaIdentificado: function (x) {
      var o = (x.origem && typeof x.origem === "object") ? x.origem : {};
      var tipo = s(x.tipo) === "divergencia_quantidade" ? "divergência de quantidade" : "omissão (não está na planilha do órgão)";
      var t = "Item identificado no edital, FORA da planilha do órgão — " + tipo + ".";
      if (s(x.motivo)) t += "\nMotivo: " + s(x.motivo);
      var doc = s(o.arquivo), pg = (o.pagina != null && s(o.pagina) !== "") ? s(o.pagina) : "", tr = s(o.trecho);
      if (doc || pg || tr) t += "\nOrigem: " + (doc ? "documento " + doc : "documento não informado") + (pg ? ", página " + pg : "") + (tr ? "\nTrecho: “" + tr + "”" : "");
      if (s(x.tipo) === "divergencia_quantidade") {
        var qp = x.quantidade_planilha != null && s(x.quantidade_planilha) !== "" ? s(x.quantidade_planilha) : "";
        t += "\nQuantidade na planilha do órgão: " + (qp || "não informada") + (s(x.item_planilha) ? " (item " + s(x.item_planilha) + ")" : "") + "; quantidade do memorial/projeto: " + (num(x.quantidade) > 0 ? s(x.quantidade) : "não informada") + ".";
      }
      t += "\nSem preço e sem código: escolha a composição. Não entra no valor da proposta (etapa opcional); serve para justificar preço/risco e para o pedido de esclarecimento.";
      return t;
    },
    aplicarItensIdentificados: function (orc, lista) {
      var self = this, res = { novos: 0, mantidos: 0, ignorados: 0 };
      if (!orc || !Array.isArray(lista) || !lista.length) return res;
      orc.etapas = Array.isArray(orc.etapas) ? orc.etapas : [];
      var et = orc.etapas.filter(function (e) { return self.ehEtapaIdentificados(e); })[0] || null;
      var tem = {};
      if (et) (et.itens || []).forEach(function (it) { if (it && it.identificadoEdital && it.identificadoEdital.id != null) tem[String(it.identificadoEdital.id)] = 1; });
      var novos = [];
      lista.forEach(function (x) {
        if (!x || typeof x !== "object" || x.id == null || s(x.id) === "" || !s(x.descricao)) { res.ignorados++; return; }
        var chave = s(x.id);
        if (tem[chave]) { res.mantidos++; return; }
        tem[chave] = 1;
        var q = num(x.quantidade);
        var o = (x.origem && typeof x.origem === "object") ? x.origem : {};
        var it = {
          id: "ident-" + chave.replace(/[^A-Za-z0-9_-]/g, "_"), origem: "PROPRIA", baseFonte: null, codigo: "—",
          descricao: s(x.descricao), unidade: s(x.unidade), quantidade: q > 0 ? q : 0, custoUnitario: 0,
          custoMO: 0, custoMAT: 0, custoEQ: 0,
          aCompor: true,
          identificadoEdital: { id: chave, tipo: s(x.tipo), motivo: s(x.motivo), arquivo: s(o.arquivo), pagina: (o.pagina != null ? s(o.pagina) : ""), trecho: s(o.trecho) },
          memoriaCalculo: self._memoriaIdentificado(x)
        };
        if (!(q > 0)) it.qtdPendente = true;
        novos.push(it);
      });
      if (!novos.length) return res;
      if (!et) {
        et = { id: this.ID_ETAPA_IDENTIFICADOS, codigo: "", nome: this.NOME_ETAPA_IDENTIFICADOS, itens: [], opcional: true, identificadosEdital: true };
        orc.etapas.push(et);
        orc.etapas.forEach(function (e, i) { e.codigo = String(i + 1) + ".0"; });
      }
      et.opcional = true; et.identificadosEdital = true;
      et.itens = Array.isArray(et.itens) ? et.itens : [];
      novos.forEach(function (it) {
        /* id do item único dentro da etapa (dois ids do pacote podem virar o mesmo texto saneado) */
        var base = it.id, n = 2;
        while (et.itens.some(function (y) { return y && y.id === it.id; })) it.id = base + "-" + (n++);
        et.itens.push(it);
        res.novos++;
      });
      return res;
    },

    /* ------------------------------------------------------------------
     * 2) TRAVA
     * ------------------------------------------------------------------ */
    itemTravado: function (orc, it) {
      var c = this.cfg(orc);
      /* VAGA do CertamePRO (item não lido): quantidade, descrição e unidade ficam editáveis — é o que a pessoa vai preencher */
      return !!(c && c.ativo && !c.travaLiberada && it && it.travadoOrgao && it.vaga !== true);
    },
    liberarTrava: function (orc, liberar) {
      var c = this.cfg(orc); if (!c) return false;
      c.travaLiberada = !!liberar; return true;
    },

    /* Os campos que a trava segura. ⚠ O PREÇO (custoUnitario e as parcelas
       MO/MAT/EQ) fica de fora DE PROPÓSITO: é o que se disputa. O CÓDIGO
       também: o licitante pode precificar o item do órgão pela composição
       dele — o Orçamentista troca código e fonte, nunca descrição, unidade ou
       quantidade (js/orcamentistaui.js, _orcmAplicar). */
    CAMPOS_TRAVADOS: ["quantidade", "descricao", "unidade"],

    /* ⚠ UM RECADO SÓ PARA AS SETE PORTAS (célula da planilha, memória de
       cálculo, Reimportar Excel, edição por IA, remover item, remover etapa
       e a edição da composição própria que reprecifica os itens).
       Até 13/10/2026 só a célula e o remover item estavam travados: a memória
       de cálculo, o Reimportar Excel, a IA e o "Remover etapa" mudavam a
       quantidade ou apagavam o item do órgão por trás da trava. Cada porta com
       o seu texto acabaria com uma delas dizendo outra coisa — e trava sem
       porta escrita empurra a pessoa a refazer a planilha fora do sistema. */
    recadoTrava: function (acao) {
      var o = {
        quantidade: "a quantidade está travada",
        campos: "quantidade, descrição e unidade estão travadas",
        remover: "ele não pode ser removido"
      }[acao] || "quantidade, descrição e unidade estão travadas, e ele não pode ser removido";
      return "Item da planilha do órgão: " + o + " no modo licitação, para a proposta sair igual ao edital. O preço continua editável. " +
        "Se o edital permitir alterar a planilha, use 'Liberar edição' no painel Licitação, no topo do orçamento.";
    },

    /* ------------------------------------------------------------------
     * O PREÇO SIMBÓLICO DO PACOTE
     * Item que a planilha do órgão traz SEM preço vem do CertamePRO com
     * custoUnitario 0,01 e `semPrecoReferencia: true` — só porque o
     * importador recusa preço zero (app/modulos/orcapro.py, PRECO_SIMBOLICO).
     * ⚠ Até 13/10/2026 o OrçaPRO não lia a marca: o item ficava a R$ 0,01 na
     *   planilha, o painel só dizia "sem preço de referência", e o "Devolver
     *   ao CertamePRO" mandava a proposta assim — e lá ele também não é
     *   conferido (não há referência para comparar). Medido na ida e volta
     *   real. Devolve [{ itemId, etapaId, numero }] dos que AINDA estão no
     *   simbólico: o preço digitado tira o item da lista.
     * ------------------------------------------------------------------ */
    /* Aviso do pacote que é da leitura das COMPOSIÇÕES do órgão (analítico):
       "Conferir no PDF (p. 26): 2.5: insumo I2391: coeficiente × custo não confere",
       "...: soma dos insumos ...", "...: VALOR da composição ...", "código X sem
       composição lida". Não é do sintético (preço/quantidade do item). */
    avisoDeComposicao: function (t) {
      t = String(t || "");
      if (!/Conferir no PDF/i.test(t)) return false;
      return /insumo|composi[çc][ãa]o|do grupo|TOTAL do grupo/i.test(t) && !/sint[ée]tico|item do [óo]rg[ãa]o perdido/i.test(t);
    },
    PRECO_SIMBOLICO: 0.01,
    itensSimbolicos: function (orc) {
      var self = this, out = [];
      if (!this.ativo(orc)) return out;
      (orc.etapas || []).forEach(function (e) {
        ((e && e.itens) || []).forEach(function (it) {
          if (it && it.semPrecoReferencia === true && num(it.custoUnitario) <= self.PRECO_SIMBOLICO + 1e-9) {
            out.push({ itemId: it.id, etapaId: e.id, numero: s(it.numeroOrigem) || s(it.codigo) || s(it.descricao).slice(0, 40) });
          }
        });
      });
      return out;
    },
    textoSimbolicos: function (lista) {
      var ns = (lista || []).map(function (x) { return x.numero; }), mostra = ns.slice(0, 8);
      return lista.length + " item(ns) do órgão vieram SEM preço na planilha do órgão e estão com o preço simbólico de R$ 0,01, que o CertamePRO põe só para o pacote entrar: " +
        "preencha o preço antes de devolver (itens " + mostra.join(", ") + (ns.length > mostra.length ? " e mais " + (ns.length - mostra.length) : "") + ").";
    },

    /* quantos itens desta lista estão travados AGORA (a etapa inteira, para o
       "Remover etapa" recusar antes de perguntar) */
    contarTravados: function (orc, itens) {
      var self = this, n = 0;
      (itens || []).forEach(function (it) { if (self.itemTravado(orc, it)) n++; });
      return n;
    },

    /* ------------------------------------------------------------------
     * PARÂMETROS DA LICITAÇÃO (⚙ Parâmetros e assistente) — MESCLA.
     * ⚠ O bloco do CertamePRO (valor estimado, mapa de referência, destino
     * da devolução, desconto linear, bases exigidas) mora no MESMO
     * config.licitacao. Trocar o objeto inteiro apagava tudo isso ao salvar
     * Parâmetros, e o modo licitação morria em silêncio.
     * `novo` = { ativo, tipo, abertura, processo, obra }.
     * ⚠ `obraInformada` só vira true quando a pessoa MUDA a marcação: abrir e
     * salvar Parâmetros por outro motivo (o BDI, por exemplo) não pode
     * transformar "o pacote não informou" em "a pessoa decidiu que não é
     * obra" — o aviso passaria de alerta a informação sem ninguém olhar.
     * ------------------------------------------------------------------ */
    mesclarParametros: function (anterior, novo) {
      var ant = (anterior && typeof anterior === "object") ? anterior : {}, out = {}, k;
      for (k in ant) { if (Object.prototype.hasOwnProperty.call(ant, k)) out[k] = ant[k]; }
      novo = novo || {};
      out.ativo = !!novo.ativo;
      out.tipo = novo.ativo ? (novo.tipo || "") : "";
      out.abertura = novo.ativo ? (novo.abertura || "") : "";
      out.processo = novo.ativo ? (novo.processo || "") : "";
      if (novo.obra !== undefined) {
        var obra = novo.obra === true;
        if (obra !== (ant.obra === true)) out.obraInformada = true;
        out.obra = obra;
      }
      /* encargos sociais da proposta: "orgao" (padrão, tabela lida do edital) | "sinapi" | "empresa" (js/licitacaodocs.js) */
      if (novo.encargosProposta !== undefined) out.encargosProposta = (novo.encargosProposta === "sinapi" || novo.encargosProposta === "empresa") ? novo.encargosProposta : "orgao";
      return out;
    },

    /* ------------------------------------------------------------------
     * REFERÊNCIA DE UM ITEM
     * { preco, comBdi, bdiAssumido, fonte, doOrgao } — `preco` na base
     * original; `comBdi` é o preço de referência já COM BDI; `doOrgao` diz se
     * ele é o número do órgão (preco_unitario_bdi) ou uma conta nossa.
     *
     * ⚠ O PREÇO COM BDI DO ÓRGÃO VENCE A CONTA (achado na ida e volta REAL
     *   com o CertamePRO, 13/10/2026). O pacote traz `preco_unitario_bdi`, o
     *   número que a planilha do órgão imprime — e é contra ele que o órgão e
     *   o CertamePRO julgam "preço unitário excessivo". O OrçaPRO o ignorava
     *   e refazia sem × BDI truncado: no item de R$ 48,00 sem BDI o órgão
     *   imprime 59,61 e a conta dava 59,60. Quem cotava exatamente no preço
     *   do órgão via "acima do órgão" aqui, o CertamePRO não acusava nada, e
     *   o desconto linear partia de um centavo a menos. Pior no edital de UMA
     *   coluna com BDI: o pacote marca `precos_incluem_bdi` (a planilha inclui)
     *   mas manda em `preco_unitario` o custo SEM BDI (ele tira o BDI antes) —
     *   a conta antiga tomava esse custo como "com BDI" e acusava todos os
     *   itens. A conta sem × BDI fica para o pacote que não traz o número do
     *   órgão (versões antigas, edital sem preço com BDI).
     *   Quando o pacote NÃO sabe o BDI do órgão (bdi_referencia_pct nulo), o
     *   CertamePRO repete em `preco_unitario_bdi` o próprio preço sem BDI —
     *   não é preço com BDI, e a conta pelo BDI do orçamento (com o aviso
     *   "bdiAssumido") continua valendo. Por isso a regra: o número do órgão
     *   vale com o BDI do edital conhecido, ou quando ele é visivelmente maior
     *   que o sem BDI (as duas colunas impressas).
     * ------------------------------------------------------------------ */
    refDoItem: function (orc, it) {
      var c = this.cfg(orc);
      if (!it) return null;
      /* (07/11/2026) 1º, o que o PRÓPRIO ITEM traz (CertamePRO 0.12.3+):
         `precoReferencia` (COM BDI do órgão), `precoReferenciaSemBdi` e
         `referenciaOrigem`. Vale também sem `config.licitacao.refs`: a
         referência viaja com o item e sobrevive a copiar/colar de orçamento. */
      var pRef = num(it.precoReferencia), pSem = num(it.precoReferenciaSemBdi);
      if (pRef > 0 || pSem > 0) {
        var nb = { preco: pSem > 0 ? pSem : pRef, semBdi: pSem > 0 ? pSem : 0, fonte: s(it.baseFonte || it.origem), numero: s(it.numeroOrigem),
          codigo: s(it.codigo), origem: s(it.referenciaOrigem), doOrgao: true, bdiAssumido: false };
        if (pRef > 0) { nb.comBdi = tr2(pRef); return nb; }
        /* só o preço SEM BDI: a comparação com BDI continua possível pela conta
           de sempre (avisos), mas a coluna compara sem × sem e diz "s/ BDI" */
        var pct0, ass0 = false;
        if (c && c.precosIncluemBdi) pct0 = 0;
        else if (c && c.bdiRef != null) pct0 = _bdiRefDoItem(orc, it, c);
        else { pct0 = _bdiPctDoItem(orc, it); ass0 = true; }
        nb.comBdi = tr2(pSem * (1 + pct0 / 100)); nb.bdiAssumido = ass0; nb.doOrgao = false; nb.soSemBdi = true;
        return nb;
      }
      var reg = null;
      var n = s(it.numeroOrigem);
      if (c && c.refs && n && c.refs.n && c.refs.n[n]) reg = c.refs.n[n];
      else if (c && c.refs && !n && it.codigo && c.refs.c && c.refs.c[s(it.codigo)]) reg = c.refs.c[s(it.codigo)];
      if (!reg) {
        /* item vindo de base de órgão (app.js, importação): o preço COM BDI
           original ficou guardado em `precoComBDI` */
        var pOld = num(it.precoComBDI);
        if (pOld > 0) return { preco: pOld, comBdi: tr2(pOld), fonte: s(it.baseFonte || it.origem), numero: n, codigo: s(it.codigo), origem: "preço do órgão (base importada)", doOrgao: true, bdiAssumido: false };
        return null;
      }
      var base = { preco: reg.preco, fonte: reg.fonte, numero: reg.numero, codigo: reg.codigo, semBdi: reg.preco };
      var pb = num(reg.precoBdi);
      if (pb > 0 && (c.bdiRef != null || pb > num(reg.preco) + 0.005)) {
        base.comBdi = tr2(pb); base.bdiAssumido = false; base.doOrgao = true;
        return base;
      }
      var pct, assumido = false;
      if (c.precosIncluemBdi) pct = 0;
      else if (c.bdiRef != null) pct = _bdiRefDoItem(orc, it, c);
      else { pct = _bdiPctDoItem(orc, it); assumido = true; }
      base.comBdi = c.precosIncluemBdi ? tr2(reg.preco) : tr2(reg.preco * (1 + pct / 100));
      base.bdiAssumido = assumido; base.doOrgao = false;
      return base;
    },

    /* preço unitário COM BDI que a proposta pratica para a linha calculada */
    _puComBdi: function (orc, linha) {
      var cfg = O().garantirConfig(orc);
      if (cfg.bdiIncidencia !== "final") return num(linha.precoUnit);
      var pct = (orc.bdi ? num(orc.bdi.percentual) : 0);
      var a = A();
      return a && a.unitario ? a.unitario(num(linha.custoUnitario) * (1 + pct / 100), cfg.arredondamento) : tr2(num(linha.custoUnitario) * (1 + pct / 100));
    },

    /* o valor da proposta: o mesmo que o Fechar valor e a proposta imprimem */
    totalProposta: function (orc) {
      var t = O().totais(orc);
      var temOpc = (orc.etapas || []).some(function (e) { return e && e.opcional; });
      return temOpc ? num(t.precoObrigatorio) : num(t.precoVenda);
    },

    /* ------------------------------------------------------------------
     * 3) AVISOS
     * Devolve { ativo, itens:[...], total, faixa, resumo:[...] }.
     * `itens` só lista quem passou da referência; `porItem[itemId]` dá o
     * acesso rápido que a planilha usa para marcar a linha.
     * ------------------------------------------------------------------ */
    avisos: function (orc) {
      var out = { ativo: false, itens: [], porItem: {}, semReferencia: 0, comReferencia: 0, bdiAssumido: false,
        total: null, estimado: 0, razao: null, faixa: "", resumo: [], simbolicos: [] };
      var c = this.cfg(orc);
      if (!c || !c.ativo) return out;
      out.ativo = true;
      var self = this, calc = O().calcular(orc);
      (calc.linhas || []).forEach(function (L) {
        var ref = self.refDoItem(orc, L.item);
        if (!ref) { if (L.item && L.item.travadoOrgao) out.semReferencia++; return; }
        out.comReferencia++;
        if (ref.bdiAssumido) out.bdiAssumido = true;
        var pu = self._puComBdi(orc, L);
        if (pu > ref.comBdi + 0.005) {
          var a = { itemId: L.itemId, numero: L.numero, codigo: L.codigo, descricao: L.descricao,
            precoUnit: pu, refComBdi: ref.comBdi, excesso: tr2(pu - ref.comBdi),
            excessoPct: ref.comBdi > 0 ? (pu / ref.comBdi - 1) * 100 : 0,
            qtd: L.quantidade, impacto: tr2((pu - ref.comBdi) * L.quantidade) };
          out.itens.push(a); out.porItem[L.itemId] = a;
        }
      });

      var est = num(c.valorEstimado);
      out.estimado = est;
      /* só `obra === true` liga os limites — ver aplicarPacote */
      out.obra = c.obra === true;
      if (est > 0) {
        var tot = this.totalProposta(orc);
        out.total = tot; out.razao = tot / est;
        /* ⚠ A REDAÇÃO SEGUE O TEXTO LITERAL DA LEI (conferido em 13/10/2026
           contra docs/base-legal.md do projeto Licitacoes, item 1.3):
             § 4º "No caso de obras e serviços de engenharia, serão
                  consideradas inexequíveis as propostas cujos valores forem
                  inferiores a 75% (setenta e cinco por cento) do valor orçado
                  pela Administração."
             § 5º "Nas contratações de obras e serviços de engenharia, será
                  exigida garantia adicional do licitante vencedor cuja
                  proposta for inferior a 85% (oitenta e cinco por cento) do
                  valor orçado pela Administração, equivalente à diferença
                  entre este último e o valor da proposta, sem prejuízo das
                  demais garantias exigíveis de acordo com esta Lei."
           A versão anterior dizia "presumivelmente inexequível em obra" — o
           "presumivelmente" não está na lei (é leitura de jurisprudência, que
           a base legal do projeto não traz), e "obra" deixava de fora o
           serviço de engenharia. "Inferior a" é estrito: 75,00% exatos não
           cai no § 4º (as fronteiras são testadas). */
        var pctTxt = fmtPct(out.razao * 100), dif = fmt(tr2(est - tot));
        var base = "O total (" + fmt(tot) + ") é " + pctTxt + " do valor orçado pela Administração (" + fmt(est) + ", o valor estimado do edital). ";
        if (tot > est + 0.005) {
          out.faixa = "acima";
          out.resumo.push({ tom: "erro", chave: "teto", texto: "O total da proposta (" + fmt(tot) + ") está ACIMA do valor estimado do edital (" + fmt(est) + ") em " + fmt(tr2(tot - est)) +
            ". Preço acima do orçado pela Administração costuma desclassificar." });
        } else if (!out.obra) {
          /* sem os limites: a faixa não é "ok" — "ok" afirmaria uma conferência
             que não foi feita (o aviso "obra" abaixo diz por quê) */
          out.faixa = "sem-limites";
        } else if (out.razao < LIM_INEXEQUIVEL) {
          out.faixa = "inexequivel";
          out.resumo.push({ tom: "erro", chave: "exeq", texto: base +
            "Lei 14.133/2021, art. 59, § 4º: no caso de obras e serviços de engenharia, são consideradas inexequíveis as propostas inferiores a 75% do valor orçado pela Administração. " +
            "O § 2º permite à Administração exigir que a exequibilidade seja demonstrada — confira no edital como ela é aferida. " +
            "Se a proposta for aceita, vale também o § 5º: garantia adicional equivalente à diferença entre o valor orçado e a proposta (" + dif + "), sem prejuízo das demais garantias." });
        } else if (out.razao < LIM_GARANTIA) {
          out.faixa = "garantia";
          out.resumo.push({ tom: "alerta", chave: "exeq", texto: base +
            "Lei 14.133/2021, art. 59, § 5º: nas contratações de obras e serviços de engenharia, será exigida do licitante vencedor cuja proposta for inferior a 85% do valor orçado pela Administração " +
            "garantia adicional equivalente à diferença entre esse valor e o da proposta (" + dif + "), sem prejuízo das demais garantias exigíveis." });
        } else {
          out.faixa = "ok";
        }
        if (!out.obra) {
          /* ⚠ o aviso dos limites DESLIGADOS. Alerta quando ninguém informou
             (o pacote não trouxe e a pessoa não marcou); informação quando foi
             dito que não é obra nem serviço de engenharia. */
          out.resumo.push(c.obraInformada
            ? { tom: "info", chave: "obra", texto: "Objeto marcado como NÃO sendo obra nem serviço de engenharia: os limites de 75% e 85% do valor orçado (Lei 14.133/2021, art. 59, §§ 4º e 5º) não se aplicam e não são calculados aqui." }
            : { tom: "alerta", chave: "obra", texto: (c.certamepro ? "O pacote do certame não informou se o objeto é obra ou serviço de engenharia. " : "O orçamento não está marcado como obra ou serviço de engenharia. ") +
                "Os limites de 75% e 85% do valor orçado pela Administração (Lei 14.133/2021, art. 59, §§ 4º e 5º) NÃO estão sendo aplicados. " +
                "Se for obra ou serviço de engenharia, marque \"Obra ou serviço de engenharia (limites de 75%/85%)\" em ⚙ Parâmetros, no bloco da licitação." });
        }
      }
      if (out.itens.length) {
        var imp = 0; out.itens.forEach(function (a) { imp += a.impacto; });
        out.resumo.push({ tom: "alerta", chave: "itens", texto: out.itens.length + " item(ns) com preço unitário COM BDI acima da referência do órgão (excesso somado de " + fmt(tr2(imp)) + " nas quantidades do edital). Marcados na planilha." });
      }
      if (out.bdiAssumido) {
        out.resumo.push({ tom: "info", chave: "bdi", texto: "O pacote não trouxe o BDI de referência do órgão; a referência sem BDI foi levada a COM BDI pelo BDI deste orçamento (" + fmtPct(orc.bdi ? num(orc.bdi.percentual) : 0) + "). Informe o BDI do edital para uma comparação fiel." });
      }
      if (out.semReferencia) {
        out.resumo.push({ tom: "info", chave: "semref", texto: out.semReferencia + " item(ns) do órgão sem preço de referência no pacote — não há como compará-los." });
      }
      /* o preço simbólico vai na FRENTE: é o único que manda um preço que
         ninguém escolheu para a carta (ver itensSimbolicos) */
      var simb = this.itensSimbolicos(orc);
      out.simbolicos = simb;
      if (simb.length) out.resumo.unshift({ tom: "erro", chave: "simbolico", texto: this.textoSimbolicos(simb) });
      /* os avisos do próprio pacote, menos o do R$ 0,01: o de cima diz o mesmo
         e SOME quando o preço entra — o do pacote ficaria lá para sempre,
         mandando preencher o que já foi preenchido */
      /* Rogério, 27/11/2026: os avisos da LEITURA DAS COMPOSIÇÕES do órgão (páginas
         do analítico lidas por OCR: insumo sem custo lido, soma do grupo ≠ VALOR)
         são só conferência — a proposta usa o preço do sintético e a composição
         da base que fecha ao centavo (licitacaodocs.js). Soltos na tela pareciam
         problema a resolver; vão juntos num bloco recolhido (chave "pacote-comp"). */
      var _vgs = this.vagas(orc);
      if (_vgs.length) out.resumo.unshift({ tom: "alerta", chave: "vagas", texto: this.textoVagas(_vgs) + " — abra a vaga e preencha." });
      var comp = [];
      (c.avisosPacote || []).forEach(function (t) {
        if (/R\$\s?0,01/.test(t)) return;
        if (Licitacao.avisoDeComposicao(t)) { comp.push(t); return; }
        out.resumo.push({ tom: "info", chave: "pacote", texto: "Ao montar o pacote, o CertamePRO avisou: " + t });
      });
      if (comp.length) out.resumo.push({ tom: "info", chave: "pacote-comp", detalhes: comp,
        texto: "Leitura das composições do órgão: " + comp.length + " aviso(s) de conferência. Não mudam preço: a proposta usa o preço da planilha do órgão e a composição da base que fecha com ele." });
      return out;
    },

    /* ------------------------------------------------------------------
     * 4) DESCONTO LINEAR
     * Um % único sobre o preço de referência COM BDI do órgão. Para cada item
     * com referência, o preço unitário (com BDI) passa a ser ref × (1 − d) e o
     * custo unitário é o MAIOR que, com o BDI do orçamento, não passa disso
     * (o motor trunca em 2 casas; ver js/fechamento.js sobre o porquê).
     * Item sem referência fica como está. Guarda o retrato de antes e dá para
     * desfazer. Não convive com o "Fechar valor" ativo: os dois escrevem o
     * mesmo custo e o desfazer de um restauraria o preço errado do outro.
     * ------------------------------------------------------------------ */
    _custoParaPU: function (orc, alvoPU, it) {
      var cfg = O().garantirConfig(orc), a = A(), modo = cfg.arredondamento;
      var pct = _bdiPctDoItem(orc, it), f = 1 + pct / 100;   // `it` marcado com BDI diferenciado usa o diferenciado
      function pu(cu) { return a && a.unitario ? a.unitario(cu * f, modo) : tr2(cu * f); }
      var cu = tr2(alvoPU / f);
      if (!(cu > 0)) cu = 0.01;
      for (var i = 0; i < 5; i++) {
        var prox = Math.round((cu + 0.01) * 100) / 100;
        if (pu(prox) <= alvoPU + 0.0049) cu = prox; else break;
      }
      while (cu > 0.01 && pu(cu) > alvoPU + 0.0049) cu = Math.round((cu - 0.01) * 100) / 100;
      return cu;
    },

    /* MÃO DE OBRA PELO COEFICIENTE no desconto linear e no por item. Marcada por padrão (pedido de 24/11/2026): vale
       opts.moCoeficiente; sem ele, a escolha gravada em config.licitacao.descontoMoCoef; sem nenhuma, true. */
    _moCoefOpt: function (orc, opts) {
      if (opts && opts.moCoeficiente !== undefined && opts.moCoeficiente !== null) return !!opts.moCoeficiente;
      var lic = this.cfg(orc);
      return !(lic && lic.descontoMoCoef === false);
    },
    moCoefEscolhido: function (orc) { return this._moCoefOpt(orc, null); },
    /* o MESMO escalar da MO pelo coeficiente, para o documento (licitacaodocs composicaoDaBase) aplicar na CPU que ele monta
       pela base — antes só os itens com a composição no pacote seguiam a regra (01/12/2026, Arcturo/Morada Nova C0843) */
    escalarInsumosMO: function (it, k) { return _escalarInsumosMO(it, k); },
    /* Aplica o k de cada item do plano nos insumos. Com moCoef: MO pelo coeficiente; item que não tem MO na composição
       (ou nem composição) cai no preço, como antes. Devolve o registro: itens ajustados e os sem composição. */
    _escalarPlano: function (orc, plano, moCoef) {
      var reg = { itensMO: 0, semMO: [], semComposicao: [] };
      plano.forEach(function (x) {
        var it = x.item, k = num(it.custoUnitario) > 0 ? x.custo / num(it.custoUnitario) : 1;
        var temLista = Array.isArray(it.insumos) && it.insumos.length;
        var rotulo = x.numero || x.itemId;
        O().atualizarItem(orc, x.etapaId, x.itemId, { custoUnitario: x.custo });   /* o k acima já usou o custo de antes */
        if (!temLista) { reg.semComposicao.push(rotulo); return; }
        if (moCoef) {
          var r = _escalarInsumosMO(it, k);
          if (r.mo) { reg.itensMO++; return; }
          reg.semMO.push(rotulo);
        }
        _escalarInsumos(it, k);
      });
      return reg;
    },

    descontoPlano: function (orc, pct) {
      var self = this, plano = [], d = num(pct);
      if (!(d > 0 && d < 100)) return { ok: false, erro: "Informe um desconto entre 0 e 100%." };
      if (!this.ativo(orc)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
      var calc = O().calcular(orc), semRef = 0;
      (calc.linhas || []).forEach(function (L) {
        var it = L.item;
        if (L.opcional) return;
        var ref = self.refDoItem(orc, it);
        if (!ref) { semRef++; return; }
        if (it.qtdPendente || !(num(it.quantidade) > 0)) return;
        var alvo = tr2(ref.comBdi * (1 - d / 100));
        plano.push({ etapaId: L.etapaId, itemId: L.itemId, numero: L.numero, alvoPU: alvo, custo: self._custoParaPU(orc, alvo, it), item: it });
      });
      if (!plano.length) return { ok: false, erro: "Nenhum item tem preço de referência do órgão para aplicar o desconto." };
      return { ok: true, pct: d, plano: plano, semReferencia: semRef };
    },

    /* simula numa CÓPIA: devolve o total que ficaria e a faixa de exequibilidade */
    simularDesconto: function (orc, pct, opts) {
      opts = opts || {};
      if (opts.incidencia && opts.incidencia !== "todos") {
        var cpI = JSON.parse(JSON.stringify(orc));
        var rI = this.aplicarDescontoIncidencia(cpI, pct, opts.incidencia, opts);
        if (!rI.ok) return rI;
        return { ok: true, pct: rI.pct, itens: rI.itens, semReferencia: rI.semReferencia, semComposicao: rI.semComposicao, fator: rI.fator, efetivo: rI.efetivo,
          auxDescontadas: rI.auxDescontadas, auxSemComposicao: rI.auxSemComposicao, auxDivergentes: rI.auxDivergentes, auxCiclo: rI.auxCiclo, baseRecusada: rI.baseRecusada,
          totalAntes: rI.totalAntes, totalDepois: rI.totalDepois, avisos: this.avisos(cpI) };
      }
      var p = this.descontoPlano(orc, pct);
      if (!p.ok) return p;
      var cp = JSON.parse(JSON.stringify(orc));
      var r = this.aplicarDesconto(cp, pct, { semRegistro: true, moCoeficiente: opts.moCoeficiente });
      if (!r.ok) return r;
      var av = this.avisos(cp);
      return { ok: true, pct: p.pct, itens: p.plano.length, semReferencia: p.semReferencia, moCoeficiente: r.moCoeficiente, moCoef: r.moCoef,
        totalAntes: this.totalProposta(orc), totalDepois: this.totalProposta(cp), avisos: av };
    },

    aplicarDesconto: function (orc, pct, opts) {
      opts = opts || {};
      var Orc = O();
      if (orc.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto linear." };
      var lic = this.cfg(orc);
      if (opts.incidencia && opts.incidencia !== "todos") return this.aplicarDescontoIncidencia(orc, pct, opts.incidencia, opts);
      if (lic && lic.descontoLinear) return { ok: false, erro: "Já existe um desconto linear aplicado (" + fmtPct(lic.descontoLinear.pct) + "). Desfaça-o antes de aplicar outro." };
      if (lic && lic.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar o desconto linear." };
      var p = this.descontoPlano(orc, pct);
      if (!p.ok) return p;
      var antes = [];
      p.plano.forEach(function (x) {
        var it = x.item;
        antes.push({ etapaId: x.etapaId, itemId: x.itemId, custoUnitario: num(it.custoUnitario), custoMO: it.custoMO, custoMAT: it.custoMAT, custoEQ: it.custoEQ,
          custoBase: it.custoBase != null ? num(it.custoBase) : null, insumos: _copiaInsumos(it) });
      });
      var antesTotal = this.totalProposta(orc);
      var moCoef = this._moCoefOpt(orc, opts), regMO = this._escalarPlano(orc, p.plano, moCoef);
      if (lic && opts.moCoeficiente !== undefined) lic.descontoMoCoef = moCoef;
      lic.descontoLinear = { pct: p.pct, em: (U() && U().agoraISO) ? U().agoraISO() : new Date().toISOString(), antes: antes, totalAntes: antesTotal, moCoeficiente: moCoef };
      return { ok: true, pct: p.pct, itens: p.plano.length, semReferencia: p.semReferencia, totalAntes: antesTotal, totalDepois: this.totalProposta(orc), moCoeficiente: moCoef, moCoef: regMO };
    },

    desfazerDesconto: function (orc) {
      var lic = this.cfg(orc);
      if (!lic || !lic.descontoLinear) return { ok: false, erro: "Não há desconto linear para desfazer." };
      /* ⚠ com "Fechar valor" por cima, o desfazer daqui devolvia o preço cheio e deixava as parcelas do fechamento; desfazendo o fechamento
         depois, voltava o preço COM desconto, sem desconto nenhum registrado. A mesma trava do aplicar. */
      if (orc.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo por cima do desconto. Desfaça o fechamento antes." };
      var d = lic.descontoLinear, n = 0;
      d.antes.forEach(function (a) {
        var e = (orc.etapas || []).filter(function (x) { return x.id === a.etapaId; })[0];
        var it = e && (e.itens || []).filter(function (x) { return x.id === a.itemId; })[0];
        if (!it) return;
        it.custoUnitario = a.custoUnitario;
        if (a.custoMO !== undefined) it.custoMO = a.custoMO;
        if (a.custoMAT !== undefined) it.custoMAT = a.custoMAT;
        if (a.custoEQ !== undefined) it.custoEQ = a.custoEQ;
        _tirarParcelaVelha(it, a);
        if (a.custoBase != null) it.custoBase = a.custoBase;
        if (a.insumos) it.insumos = a.insumos; else if (a.insumos === null) delete it.insumos;
        /* as auxiliares descontadas nascem com o desconto concentrado; registro de antes dele não tem o campo */
        if (a.auxiliaresDesconto) it.auxiliaresDesconto = a.auxiliaresDesconto; else delete it.auxiliaresDesconto;
        n++;
      });
      delete lic.descontoLinear;
      return { ok: true, itens: n };
    },

    /* ------------------------------------------------------------------
     * 4a) DESCONTO CONCENTRADO: só no material, só na mão de obra ou só no
     * equipamento (pedido de cliente, 29/10/2026; é assim que o modelo de 49 p.
     * da CE 021-2026 foi feito: MO intacta, material com um fator único).
     * O percentual é sobre o TOTAL da proposta; o fator φ da parcela sai da
     * conta. φ é um só para a obra inteira: todo insumo da categoria recebe o
     * mesmo fator, e o custo do item passa a ser a soma do analítico, de forma
     * que o relatório analítico e a planilha fecham pelo mesmo número.
     * Item sem composição conhecida não recebe e vem contado em `semComposicao`:
     * nunca se inventa parcela. Quem pede o desconto vê o efetivo: o preço anda em
     * centavos, então o total fica no primeiro valor que não passa do alvo.
     * ------------------------------------------------------------------ */
    INCIDENCIAS: { MAT: "no material", MO: "na mão de obra", EQ: "no equipamento" },

    /* Composição do item: a que veio do órgão no pacote, ou a da base só quando ela
       dá o mesmo custo (até 1%). Tabela de outra competência daria parcela errada. */
    _insumosDoItem: function (it) {
      /* Composição que não dá o custo do item (preço cotado à mão, leitura incompleta) não recebe fator:
         com R$ 100 cotados numa composição de R$ 502,89, 20% no material dava custo negativo. */
      var conf = function (lista) {
        var cu0 = num(it.custoUnitario), so = _somaInsumos(lista, 1, "");
        return cu0 > 0 && Math.abs(so - cu0) <= Math.max(0.02, cu0 * 0.01);
      };
      if (Array.isArray(it.insumos) && it.insumos.length) return conf(it.insumos) ? it.insumos : null;
      var comp = null;
      try {
        if (it.origem === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) comp = Bases.obter("PROPRIA", String(it.codigo));
        else if (typeof Analitico !== "undefined" && Analitico.obter) comp = Analitico.obter(it.codigo);
      } catch (e) { comp = null; }
      var lista = comp && Array.isArray(comp.insumos) ? comp.insumos : null;
      if (!lista || !lista.length) return null;
      if (!conf(lista)) return null;
      return JSON.parse(JSON.stringify(lista));
    },

    /* Onde abrir a composição de uma auxiliar: a base passada em `opts.base` (o mesmo
       objeto de LicitacaoDocs.baseDe que o documento usa) ou a SEINFRA já carregada pelo
       AnaliticoBases; o Analitico (SINAPI) só para código que a base não tem. Base de outra
       versão da tabela do projeto não vale (mesma regra do documento): preço de outra
       competência dava parcela errada. */
    _ctxAux: function (orc, opts) {
      var lic = this.cfg(orc) || {}, tab = (lic.leitura && lic.leitura.tabelas) || {}, base = null, recusada = "";
      if (opts && opts.base && typeof opts.base.obter === "function") base = opts.base;
      else {
        try {
          if (typeof AnaliticoBases !== "undefined" && AnaliticoBases.urlsDe && AnaliticoBases._cache) {
            var u = AnaliticoBases.urlsDe("SEINFRA"), ent = u.nomes.length ? AnaliticoBases._cache[u.nomes[0]] : null;
            if (ent && ent.pacote && ent.porCodigo) base = { mes: s(ent.pacote.mes), obter: function (c) { return ent.porCodigo[String(c)] || null; },
              _dados: function () { return Array.isArray(ent.pacote.dados) ? ent.pacote.dados : []; } };
          }
        } catch (e) { base = null; }
      }
      if (base && s(tab.seinfra) && s(base.mes) && _normTxt(base.mes) !== _normTxt(tab.seinfra)) { recusada = s(base.mes); base = null; }
      /* insumo da base pelo código: a base do documento já tem `insumo`; a SEINFRA do AnaliticoBases, não — o índice sai das
         listas de insumos das composições (uma vez, na primeira pergunta) */
      var idxIns = null;
      var insumoDaBase = function (cod) {
        if (!base) return null;
        if (typeof base.insumo === "function") return base.insumo(cod);
        if (!idxIns) {
          idxIns = {};
          var dd = (base._dados && base._dados()) || [];
          dd.forEach(function (cp) { ((cp && cp.insumos) || []).forEach(function (x) { if (x && x.codigo != null && !idxIns[String(x.codigo)]) idxIns[String(x.codigo)] = x; }); });
        }
        return idxIns[String(cod)] || null;
      };
      var Ar = A(), modo = O().garantirConfig(orc).arredondamento;
      return {
        /* custo da auxiliar recalculada: a regra do modo de arredondamento para auxiliar (Arred.auxiliar:
           truncar2 trunca, arred2aux arredonda, os demais mantêm a precisão) e nunca acima do anterior */
        arrAux: function (v) { return _r4(Ar && Ar.auxiliar ? Ar.auxiliar(v, modo) : v); },
        baseRecusada: recusada, temBase: !!base, memo: {}, memoFator: null, semComp: {}, divergente: {}, ciclo: {}, reclass: {},
        /* insumo que a leitura marcou como composição (a mesma regra de js/licitacaodocs.js insumoReal) */
        insumoReal: function (cod, desc) {
          if (!cod) return null;
          if (base) {
            var ehComp = null; try { ehComp = base.obter(cod); } catch (eO) { ehComp = null; }
            if (ehComp) return null;
            var r = null; try { r = insumoDaBase(cod); } catch (eI) { r = null; }
            /* 01/12/2026: código lido pela metade ("691" = I1691 PONTALETE): a MESMA regra do documento (licitacaodocs codigoPelaBase:
               mesmo final + mesma descrição, candidato único), para o desconto e a CPU impressa classificarem o insumo igual */
            if (!r && desc && typeof base.codigosInsumo === "function") {
              var dig = String(cod).replace(/\D/g, ""), LD = global.LicitacaoDocs;
              var par = LD && LD._util && LD._util.parecido;
              if (par && dig.length >= 3 && dig === String(cod).replace(/\s/g, "")) {
                var achou = base.codigosInsumo().filter(function (k) {
                  if (!/^[IC]\d{4}$/i.test(k) || k.slice(-dig.length) !== dig) return false;
                  var rk = base.insumo(k); return !!(rk && par(desc, rk.descricao) >= 0.8);
                });
                if (achou.length === 1) r = base.insumo(achou[0]);
              }
            }
            if (r && String(r.tipo || "").toUpperCase() !== "COMPOSICAO") {
              var c = String(r.categoria || "").toUpperCase();
              return { cat: (c === "MO" || c === "MAT" || c === "EQ") ? c : null, porBase: true };
            }
          }
          return /^I\d{4}$/i.test(cod) ? { cat: null } : null;
        },
        obter: function (cod) {
          var c = null;
          try { if (base) c = base.obter(cod); } catch (e) { c = null; }
          if (!c) { try { if (typeof Analitico !== "undefined" && Analitico.obter) c = Analitico.obter(cod); } catch (e2) { c = null; } }
          return c;
        }
      };
    },

    /* Lista do item com o fator (auxiliares abertas pelo `ctx`) e o custo novo do item. */
    _itemComFator: function (orc, it, lista, cat, fator, ctx) {
      var a = A(), modo = O().garantirConfig(orc).arredondamento;
      var uni = function (v) { return a && a.unitario ? a.unitario(v, modo) : tr2(v); };
      var aux = {}, r = _listaComFator(lista, fator, cat, ctx, {}, aux);
      var cu = num(it.custoUnitario), novo;
      /* A soma do analítico é a verdade quando ela já dava o custo impresso. Se não dava
         (órgão arredondou diferente), o custo anda pela diferença e não pula um centavo. */
      if (fator === 1) novo = cu;
      /* Math.min: arredondar nunca pode subir o custo. 48,325 viraria 48,33 e o preço passaria da referência. */
      else if (Math.abs(uni(r.antes) - uni(cu)) < 0.005) novo = Math.min(cu, uni(r.depois));
      else novo = Math.min(cu, uni(cu - (r.antes - r.depois)));
      return { custo: novo, lista: r.lista, aux: aux, queda: r.antes - r.depois };
    },
    _custoComFator: function (orc, it, lista, cat, fator, ctx) {
      return this._itemComFator(orc, it, lista, cat, fator, ctx).custo;
    },

    aplicarDescontoIncidencia: function (orc, pct, cat, opts) {
      var self = this, Orc = O(), d = num(pct);
      if (!this.INCIDENCIAS[cat]) return { ok: false, erro: "Escolha onde o desconto incide." };
      if (!(d > 0 && d < 100)) return { ok: false, erro: "Informe um desconto entre 0 e 100%." };
      if (!this.ativo(orc)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
      if (orc.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto." };
      var lic = this.cfg(orc);
      if (lic && lic.descontoLinear) return { ok: false, erro: "Já existe um desconto aplicado (" + fmtPct(lic.descontoLinear.pct) + "). Desfaça-o antes de aplicar outro." };
      if (lic && lic.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar este." };
      var ctx = this._ctxAux(orc, opts);
      var calc = Orc.calcular(orc), alvos = [], semComp = 0, semRef = 0, base = 0;
      (calc.linhas || []).forEach(function (L) {
        var it = L.item;
        if (L.opcional || !it || it.qtdPendente || !(num(it.quantidade) > 0)) return;
        var ref = self.refDoItem(orc, it);
        if (ref) base += num(it.quantidade) * ref.comBdi;
        else { base += num(it.quantidade) * self._puComBdi(orc, L); semRef++; } /* com BDI: em "BDI sobre o preço final" precoTotal vem sem */
        var lista = self._insumosDoItem(it);
        if (!lista) { semComp++; return; }
        /* item sem a categoria em lugar nenhum, nem dentro das auxiliares */
        if (!(_listaComFator(lista, 0, cat, ctx, {}, {}).depois < _somaInsumos(lista, 1, "") - 1e-9)) return;
        alvos.push({ etapaId: L.etapaId, itemId: L.itemId, item: it, lista: lista });
      });
      if (!alvos.length) return { ok: false, erro: "Nenhum item tem " + (cat === "MAT" ? "material" : cat === "MO" ? "mão de obra" : "equipamento") + " na composição para receber o desconto." };
      var alvo = tr2(base * (1 - d / 100));
      var self2 = this, totalCom = function (fator) {
        var cp = JSON.parse(JSON.stringify(orc));
        var idx = {};
        (cp.etapas || []).forEach(function (e) { (e.itens || []).forEach(function (i) { idx[i.id] = i; }); });
        alvos.forEach(function (a) { idx[a.itemId].custoUnitario = self2._custoComFator(orc, a.item, a.lista, cat, fator, ctx); });
        return self2.totalProposta(cp);
      };
      var teto = totalCom(0);
      if (teto > alvo) {
        var max = base > 0 ? (1 - teto / base) * 100 : 0;
        return { ok: false, erro: "A parcela " + this.INCIDENCIAS[cat].replace(/^n[oa] /, "de ") + " não comporta " + fmtPct(d) + " sobre o total. O máximo possível zerando essa parcela é " + fmtPct(Math.floor(max * 100) / 100) + "." };
      }
      /* Bisseção: o maior fator cujo total não passa do alvo. */
      var lo = 0, hi = 1;
      for (var n = 0; n < 34; n++) {
        var meio = (lo + hi) / 2;
        if (totalCom(meio) <= alvo + 0.0049) lo = meio; else hi = meio;
      }
      var fator = Math.floor(lo * 1e6) / 1e6;
      var finais = alvos.map(function (a) { return self2._itemComFator(orc, a.item, a.lista, cat, fator, ctx); });
      var negativo = null;
      alvos.forEach(function (a, k) { if (!negativo && !(finais[k].custo > 0)) negativo = a; });
      if (negativo) return { ok: false, erro: "O desconto zeraria o custo do item " + (negativo.item.codigo || negativo.itemId) + ". Reduza o percentual ou confira a composição." };
      var antes = [], antesTotal = this.totalProposta(orc), nAux = {};
      alvos.forEach(function (a, k) {
        var it = a.item, f = finais[k];
        antes.push({ etapaId: a.etapaId, itemId: a.itemId, custoUnitario: num(it.custoUnitario), custoMO: it.custoMO, custoMAT: it.custoMAT, custoEQ: it.custoEQ,
          custoBase: it.custoBase != null ? num(it.custoBase) : null, insumos: _copiaInsumos(it),
          auxiliaresDesconto: it.auxiliaresDesconto ? JSON.parse(JSON.stringify(it.auxiliaresDesconto)) : null });
        Orc.atualizarItem(orc, a.etapaId, a.itemId, { custoUnitario: f.custo });
        it.insumos = f.lista;
        /* a versão descontada de cada auxiliar aberta, para o documento imprimir os mesmos números */
        var ks = Object.keys(f.aux);
        if (ks.length) { it.auxiliaresDesconto = f.aux; ks.forEach(function (c) { nAux[c] = 1; }); }
        else delete it.auxiliaresDesconto;
      });
      var depois = this.totalProposta(orc);
      var auxSem = Object.keys(ctx.semComp).sort(), auxDiv = Object.keys(ctx.divergente).sort(), auxCiclo = Object.keys(ctx.ciclo).sort();
      lic.descontoLinear = { pct: d, incidencia: cat, fator: fator, em: (U() && U().agoraISO) ? U().agoraISO() : new Date().toISOString(), antes: antes, totalAntes: antesTotal,
        auxDescontadas: Object.keys(nAux).sort(), auxSemComposicao: auxSem, auxDivergentes: auxDiv, auxCiclo: auxCiclo, baseRecusada: ctx.baseRecusada || "",
        insumosReclassificados: Object.keys(ctx.reclass || {}).sort() };
      return { ok: true, pct: d, incidencia: cat, fator: fator, efetivo: base > 0 ? (1 - depois / base) * 100 : 0, itens: alvos.length, semComposicao: semComp, semReferencia: semRef,
        auxDescontadas: Object.keys(nAux).length, auxSemComposicao: auxSem, auxDivergentes: auxDiv, auxCiclo: auxCiclo, baseRecusada: ctx.baseRecusada || "",
        insumosReclassificados: Object.keys(ctx.reclass || {}).sort(), totalAntes: antesTotal, totalDepois: depois };
    },

    /* ------------------------------------------------------------------
     * 4a) READEQUAR AO LANCE
     * Depois da disputa a proposta tem de ser entregue AJUSTADA ao último lance, com planilha, cronograma, BDI e encargos
     * (motivo nº 1 de desclassificação numa ata real). É o porte, número por número, da regra do CertamePRO
     * (Licitacoes/app/modulos/readequada.py, Disputa 2 item 1, 22/11/2026), para a PROPOSTA COMPLETA sair no valor do lance:
     *   1. fator = lance / total da proposta atual. Todo preço unitário COM BDI de todos os itens é multiplicado pelo MESMO fator e
     *      arredondado pelo modo de arredondamento do orçamento (BDI e encargos ficam como estão).
     *   2. o arredondamento deixa o total um pouco acima ou abaixo do lance. Os centavos que faltam (ou sobram) são acertados item a item,
     *      em passos de R$ 0,01 no preço unitário (no modo arred2puexato, no custo do item, que é o que o motor aceita): primeiro desce
     *      o que passou do lance, depois sobe, sempre no passo que mais se aproxima do lance sem passá-lo (de preferência no item de
     *      maior valor). Nenhum item sobe acima do preço do órgão, nenhum desce abaixo do custo e nenhum muda R$ 0,99 ou mais em relação
     *      ao que o fator puro daria.
     *   3. resultado: total <= lance, soma dos itens = total, diferença para o lance a menor possível (o que não fechar vai em aviso).
     * Não mexe no orçamento recebido: devolve uma CÓPIA com o custo (e a composição, pelo mesmo caminho do desconto linear) já no preço
     * readequado. Quem grava a cópia é a tela. Só vale com o BDI no preço unitário (com BDI no total não há preço unitário por item).
     * ⚠ O motor guarda o PREÇO com BDI como função do CUSTO unitário. Fora do modo arred2puexato o custo vai com até 4 casas, e então
     *   qualquer centavo de preço é alcançável (é como o CertamePRO trabalha). No arred2puexato o motor arredonda o custo a 2 casas ANTES
     *   de multiplicar pelo BDI, então o item só anda em degraus de q x 0,01 x (1+BDI): item de quantidade grande não fecha centavo e
     *   fica onde o degrau mais próximo do fator puro o deixa; os centavos são acertados nos itens de quantidade pequena.
     * ------------------------------------------------------------------ */
    readequarAoLance: function (orc, lance, opts) {
      opts = opts || {};
      var self = this, Orc = O(), a = A();
      var erro = function (m) { return { ok: false, erro: m }; };
      if (!orc || !Orc || !a) return erro("O orçamento não foi carregado.");
      if (!this.ativo(orc)) return erro("Este orçamento não está em modo licitação.");
      var cfg = Orc.garantirConfig(orc), modo = a.normalizar(cfg.arredondamento), exato = modo === "arred2puexato";
      if (modo === "nenhum") return erro("O modo \"Não arredondar\" não fecha centavo no lance. Escolha um modo de arredondamento no orçamento antes de readequar.");
      if (cfg.bdiIncidencia === "final") return erro("Este orçamento aplica o BDI no preço final, não em cada preço unitário: a readequação por item não vale nele.");
      var lanceN = Math.round(num(lance) * 100) / 100;
      if (!(lanceN > 0)) return erro("Informe o valor do último lance (maior que zero).");
      var pct = orc.bdi ? num(orc.bdi.percentual) : 0, f = 1 + pct / 100;
      var ctx = { a: a, modo: modo, exato: exato, f: f, trunca: (modo === "truncar2" || modo === "arred2truncpu") };

      /* a base: uma linha por item com quantidade e preço; os demais ficam como estão */
      var calc = Orc.calcular(orc), base = [], semBase = 0;
      (calc.linhas || []).forEach(function (L) {
        var it = L.item;
        if (!it || it.qtdPendente || !(num(it.quantidade) > 0) || !(num(L.precoUnit) > 0)) { semBase++; return; }
        var ref = self.refDoItem(orc, it);
        var fIt = 1 + (L.bdiPct != null ? num(L.bdiPct) : pct) / 100;   /* fator DESTA linha (BDI geral ou diferenciado) */
        var s0 = _lcEstado(_lcCtxF(ctx, fIt), L.quantidade, num(it.custoUnitario));
        base.push({ f: fIt, etapaId: L.etapaId, itemId: L.itemId, numero: L.numero, q: L.quantidade, opcional: !!L.opcional,
          ref: ref && ref.comBdi > 0 ? ref.comBdi : null, custo: a.unitario(num(it.custoUnitario), modo), c0: num(it.custoUnitario),
          pu0: s0.pu, total0: s0.total });
      });
      if (!base.some(function (b) { return !b.opcional; })) return erro("O orçamento não tem item com quantidade e preço para readequar.");
      var atual = _lcDc(base.reduce(function (t, b) { return b.opcional ? t : t + _lcCt(b.total0); }, 0));
      var totalEngine = this.totalProposta(orc);
      if (Math.abs(atual - totalEngine) > 0.015)
        return erro("A soma dos itens (" + fmt(atual) + ") não fecha com o total do orçamento (" + fmt(totalEngine) + "): confira o orçamento antes de readequar.");
      if (lanceN > atual + 0.005)
        return erro("O lance (" + fmt(lanceN) + ") é maior que a proposta atual (" + fmt(atual) + "): a readequação só reduz os preços. Confira o valor do lance.");
      var alvo = _lcCt(lanceN), fator = lanceN / atual, linhas = [], passos = [], tentativa, soma;
      for (tentativa = 0; tentativa < 30; tentativa++) {
        linhas = [];
        for (var i = 0; i < base.length; i++) {
          var l = _lcAplicarFator(ctx, base[i], fator);
          if (!l) return erro("Não foi possível calcular o preço do item " + base[i].numero + " no lance informado.");
          linhas.push(l);
        }
        passos = _lcAcertar(ctx, linhas, alvo);
        soma = _lcSoma(linhas);
        if (soma <= alvo) break;
        fator = fator * (alvo / soma) * (1 - 2e-7);   /* ainda passou do lance (item travado): baixa um pouco o fator e refaz */
      }
      var totalNovo = _lcDc(_lcSoma(linhas));
      if (totalNovo > lanceN + 0.005) return erro("Não foi possível fechar a proposta no lance: o total ficaria em " + fmt(totalNovo) + ". Confira o orçamento.");

      /* a CÓPIA: o original não muda */
      var copia = Orc.copiarDe(orc, { numero: opts.numero || ((orc.numero || "ORC") + "-LANCE"), nome: opts.nome || ((orc.nome || "Orçamento") + " (readequada ao lance)"),
        manterCliente: true, manterObra: true });
      var idx = {};
      (copia.etapas || []).forEach(function (e) { (e.itens || []).forEach(function (it) { idx[it.id] = it; }); });
      var plano = [], faltou = null;
      linhas.forEach(function (l) {
        var itc = idx[l.itemId];
        if (!itc) { faltou = l.numero; return; }
        plano.push({ etapaId: l.etapaId, itemId: l.itemId, numero: l.numero, custo: l.c, item: itc });
      });
      if (faltou) return erro("Não achei o item " + faltou + " na cópia do orçamento.");
      var moCoef = this._moCoefOpt(copia, opts), regMO = this._escalarPlano(copia, plano, moCoef);
      var lic = this.cfg(copia);
      /* o desfazer do desconto da origem restauraria custos de um retrato que já não vale nesta cópia */
      delete lic.descontoLinear; delete lic.descontoItens;
      lic.devolverPara = "";      /* a cópia NUNCA volta sozinha ao certame: o orçamento de lá é o original */
      lic.ultimoLance = lanceN;
      lic.readequadaAoLance = { lance: lanceN, fator: fator, totalAnterior: atual, totalNovo: totalNovo, origemId: orc.id || "", origemNumero: orc.numero || "",
        moCoeficiente: moCoef,   /* 01/12/2026: o documento monta pela base a CPU do item sem composição com a MESMA regra (licitacaodocs) */
        em: (U() && U().agoraISO) ? U().agoraISO() : new Date().toISOString() };

      /* CONFERÊNCIA: o que o motor calcula na cópia tem de ser exatamente o que a regra decidiu, item a item e no total */
      var calcC = Orc.calcular(copia), porId = {};
      (calcC.linhas || []).forEach(function (L) { porId[L.itemId] = L; });
      var diverge = null;
      linhas.forEach(function (l) {
        var L = porId[l.itemId];
        if (!L || _lcCt(L.precoTotal) !== _lcCt(l.total) || (!exato && _lcCt(L.precoUnit) !== _lcCt(l.pu))) { if (!diverge) diverge = l.numero; }
      });
      if (diverge) return erro("O motor do orçamento calculou o item " + diverge + " diferente da regra da readequação. Nada foi gerado; avise o suporte.");
      var totalCopia = this.totalProposta(copia);
      if (Math.abs(totalCopia - totalNovo) > 0.005) return erro("O total da cópia (" + fmt(totalCopia) + ") não fechou com o da regra (" + fmt(totalNovo) + "). Nada foi gerado.");

      var itensSaida = [], acima = [], abaixo = [];
      linhas.forEach(function (l) {
        itensSaida.push({ numero: l.numero, quantidade: l.q, opcional: l.opcional, precoAtual: l.pu0, precoNovo: l.pu, totalAtual: l.total0, totalNovo: l.total,
          totalPeloFator: l.totalFator, ajustado: l.mexeu > 0, ajuste: _lcDc(_lcCt(l.total) - _lcCt(l.totalFator)) });
        var puRef = exato ? Math.round(l.pu * 100) / 100 : l.pu;
        if (l.ref != null && puRef > l.ref + 0.005) acima.push(l.numero);
        if (l.custo != null && l.pu < l.custo - 0.005) abaixo.push(l.numero);
      });
      var diferenca = Math.round((lanceN - totalNovo) * 100) / 100, avisos = [], nums = {};
      passos.forEach(function (p) { nums[p.numero] = 1; });
      if (abaixo.length) avisos.push(abaixo.length + " item(ns) ficaram com preço unitário abaixo do custo (itens " + abaixo.slice(0, 20).join(", ") + "): confira se a empresa aceita vender abaixo do custo.");
      if (acima.length) avisos.push(acima.length + " item(ns) ficaram acima do preço do órgão (itens " + acima.slice(0, 20).join(", ") + "): o órgão pode desclassificar preço unitário acima do orçado.");
      if (diferenca >= 0.01) avisos.push("O total ficou " + fmt(diferenca) + " abaixo do lance (" + fmt(lanceN) + "): não há como fechar esses centavos sem passar do preço do órgão ou do custo de algum item" + (exato ? ", ou sem mexer em item de quantidade grande (neste modo o item anda em degraus maiores que um centavo)" : "") + ".");
      return { ok: true, copia: copia, relatorio: { modo: modo, lance: lanceN, totalAtual: atual, fator: fator, descontoPct: Math.round((1 - fator) * 1e8) / 1e6,
        totalNovo: totalNovo, diferencaParaOLance: diferenca, itens: itensSaida, passos: passos, ajustados: Object.keys(nums).sort(), acimaDaReferencia: acima,
        abaixoDoCusto: abaixo, avisos: avisos, itensSemPreco: semBase, moCoeficiente: moCoef, moCoef: regMO,
        somaConfere: _lcDc(itensSaida.reduce(function (t, x) { return x.opcional ? t : t + _lcCt(x.totalNovo); }, 0)) === totalNovo } };
    },

    /* ------------------------------------------------------------------
     * 4b) DESCONTO POR ITEM + COMPARATIVO DE CENÁRIOS
     * Cada item pode ter o seu %, com um % padrão para quem não está no mapa
     * (0 = sem desconto). A base é a referência do órgão COM BDI; sem
     * referência, o PU atual (com BDI) do próprio orçamento — marcado em
     * `baseOrigem`. Mesma conta de dinheiro do linear (tr2 + _custoParaPU).
     * Não convive com o linear nem com o Fechar valor (escrevem o mesmo custo
     * e o desfazer de um restauraria o preço errado do outro).
     * ------------------------------------------------------------------ */
    descontoItensPlano: function (orc, mapa, pctPadrao, opts) {
      opts = opts || {};
      var self = this, plano = [], semRef = 0, erro = "";
      mapa = (mapa && typeof mapa === "object") ? mapa : {};
      var padrao = (pctPadrao === undefined || pctPadrao === null || pctPadrao === "") ? 0 : num(pctPadrao);
      if (!(padrao >= 0 && padrao < 100)) return { ok: false, erro: "O percentual padrão deve estar entre 0 e 100% (100% não é permitido)." };
      if (!this.ativo(orc)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
      var calc = O().calcular(orc);
      (calc.linhas || []).forEach(function (L) {
        var it = L.item;
        if (erro || L.opcional || !it) return;
        if (it.qtdPendente || !(num(it.quantidade) > 0)) return;
        var tem = Object.prototype.hasOwnProperty.call(mapa, L.itemId) && mapa[L.itemId] !== "" && mapa[L.itemId] !== null && mapa[L.itemId] !== undefined;
        var pct = tem ? num(mapa[L.itemId]) : padrao;
        if (!(pct >= 0 && pct < 100)) { erro = "O desconto do item " + (L.numero || L.itemId) + " deve estar entre 0 e 100% (100% não é permitido)."; return; }
        var ref = self.refDoItem(orc, it), base, origem;
        if (ref) { base = ref.comBdi; origem = "referencia"; }
        else { base = self._puComBdi(orc, L); origem = "propria"; semRef++; }
        /* `incluirZero` (cenários): 0% leva o item com referência ao preço
           do ÓRGÃO; sem ele, 0% = item intocado. Sem isso o cenário 0% ficava
           no preço próprio e o de 5% na referência − 5%: com preço próprio
           abaixo da referência, 5% saía MAIS CARO que 0%. */
        if (!(pct > 0) && !(opts.incluirZero && origem === "referencia")) return;
        var alvo = tr2(base * (1 - pct / 100));
        plano.push({ etapaId: L.etapaId, itemId: L.itemId, numero: L.numero, pct: pct, base: base, baseOrigem: origem,
          alvoPU: alvo, custo: self._custoParaPU(orc, alvo, it), item: it });
      });
      if (erro) return { ok: false, erro: erro };
      return { ok: true, plano: plano, semReferencia: semRef, padrao: padrao };
    },

    /* simula numa CÓPIA: total que ficaria, avisos de teto / exequibilidade */
    simularDescontoItens: function (orc, mapa, pctPadrao, opts) {
      opts = opts || {};
      var p = this.descontoItensPlano(orc, mapa, pctPadrao, opts);
      if (!p.ok) return p;
      var cp = JSON.parse(JSON.stringify(orc));
      var r = this.aplicarDescontoItens(cp, mapa, pctPadrao, { permitirVazio: true, incluirZero: !!opts.incluirZero, moCoeficiente: opts.moCoeficiente });
      if (!r.ok) return r;
      return { ok: true, itens: p.plano.length, semReferencia: p.semReferencia, moCoeficiente: r.moCoeficiente, moCoef: r.moCoef, totalAntes: this.totalProposta(orc),
        totalDepois: this.totalProposta(cp), avisos: this.avisos(cp), plano: p.plano.map(function (x) {
          return { itemId: x.itemId, numero: x.numero, pct: x.pct, base: x.base, baseOrigem: x.baseOrigem, alvoPU: x.alvoPU };
        }) };
    },

    aplicarDescontoItens: function (orc, mapa, pctPadrao, opts) {
      opts = opts || {};
      var Orc = O();
      if (orc.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto por item." };
      var lic = this.cfg(orc);
      if (lic && lic.descontoLinear) return { ok: false, erro: "Já existe um desconto linear aplicado (" + fmtPct(lic.descontoLinear.pct) + "). Desfaça-o antes de aplicar o desconto por item." };
      if (lic && lic.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar outro." };
      var p = this.descontoItensPlano(orc, mapa, pctPadrao, { incluirZero: !!opts.incluirZero });
      if (!p.ok) return p;
      if (!p.plano.length && !opts.permitirVazio) return { ok: false, erro: "Nenhum item recebeu desconto: informe um percentual padrão ou o percentual de algum item." };
      var antes = [];
      p.plano.forEach(function (x) {
        var it = x.item;
        antes.push({ etapaId: x.etapaId, itemId: x.itemId, custoUnitario: num(it.custoUnitario), custoMO: it.custoMO, custoMAT: it.custoMAT, custoEQ: it.custoEQ,
          custoBase: it.custoBase != null ? num(it.custoBase) : null, insumos: _copiaInsumos(it) });
      });
      var antesTotal = this.totalProposta(orc);
      var moCoef = this._moCoefOpt(orc, opts), regMO = this._escalarPlano(orc, p.plano, moCoef);
      if (lic && opts.moCoeficiente !== undefined) lic.descontoMoCoef = moCoef;
      lic.descontoItens = { em: (U() && U().agoraISO) ? U().agoraISO() : new Date().toISOString(), padrao: p.padrao,
        mapa: JSON.parse(JSON.stringify(mapa || {})), antes: antes, totalAntes: antesTotal, moCoeficiente: moCoef };
      return { ok: true, itens: p.plano.length, semReferencia: p.semReferencia, totalAntes: antesTotal, totalDepois: this.totalProposta(orc), moCoeficiente: moCoef, moCoef: regMO };
    },

    desfazerDescontoItens: function (orc) {
      var lic = this.cfg(orc);
      if (!lic || !lic.descontoItens) return { ok: false, erro: "Não há desconto por item para desfazer." };
      if (orc.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo por cima do desconto. Desfaça o fechamento antes." };
      var d = lic.descontoItens, n = 0;
      d.antes.forEach(function (a) {
        var e = (orc.etapas || []).filter(function (x) { return x.id === a.etapaId; })[0];
        var it = e && (e.itens || []).filter(function (x) { return x.id === a.itemId; })[0];
        if (!it) return;
        it.custoUnitario = a.custoUnitario;
        if (a.custoMO !== undefined) it.custoMO = a.custoMO;
        if (a.custoMAT !== undefined) it.custoMAT = a.custoMAT;
        if (a.custoEQ !== undefined) it.custoEQ = a.custoEQ;
        _tirarParcelaVelha(it, a);
        if (a.custoBase != null) it.custoBase = a.custoBase;
        if (a.insumos) it.insumos = a.insumos; else if (a.insumos === null) delete it.insumos;
        n++;
      });
      delete lic.descontoItens;
      return { ok: true, itens: n };
    },

    /* comparativo: desconto UNIFORME em todos os itens, um % por linha. Não
       altera o orçamento. O custo direto "original" é o de antes de qualquer
       desconto já aplicado (linear ou por item), medido numa cópia desfeita. */
    cenarios: function (orc, listaPct, opts) {
      var self = this, inc = (opts && opts.incidencia && opts.incidencia !== "todos") ? opts.incidencia : null;
      var lista = (Array.isArray(listaPct) && listaPct.length) ? listaPct : [0, 5, 10, 15, 20, 25];
      if (!this.ativo(orc)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
      var cp0 = JSON.parse(JSON.stringify(orc)), lic0 = this.cfg(cp0);
      if (lic0 && lic0.descontoLinear) this.desfazerDesconto(cp0);
      if (lic0 && lic0.descontoItens) this.desfazerDescontoItens(cp0);
      var custoOrig = num(O().totais(cp0).custoDireto);
      var est = num((this.cfg(orc) || {}).valorEstimado);
      var linhas = [], erro = "";
      /* `atual` = o preço do orçamento hoje, sem desconto; cada linha = % sobre
         a referência do órgão (ou sobre o preço próprio, no item sem ela). */
      var totAtual = this.totalProposta(cp0), avAtual = this.avisos(cp0);
      var atual = { total: totAtual, pctDoEstimado: est > 0 ? (totAtual / est) * 100 : null,
        margemSobreCusto: custoOrig > 0 ? (totAtual / custoOrig - 1) * 100 : null,
        exequivel: !avAtual.resumo.some(function (a) { return a.chave === "exeq" && a.tom === "erro"; }) };
      lista.forEach(function (p) {
        if (erro) return;
        var pct = num(p);
        var s = (inc && pct > 0) ? self.simularDesconto(cp0, pct, { incidencia: inc, base: opts && opts.base }) : self.simularDescontoItens(cp0, {}, pct, { incluirZero: true });
        if (!s.ok) { if (inc) { linhas.push({ pct: pct, erro: s.erro }); return; } erro = s.erro; return; }
        var total = s.totalDepois;
        var inex = s.avisos.resumo.some(function (a) { return a.chave === "exeq" && a.tom === "erro"; });
        linhas.push({ pct: pct, total: total, pctDoEstimado: est > 0 ? (total / est) * 100 : null,
          custoDiretoOriginal: custoOrig, margemSobreCusto: custoOrig > 0 ? (total / custoOrig - 1) * 100 : null,
          exequivel: !inex, avisos: s.avisos.resumo.filter(function (a) { return a.chave === "exeq" || a.chave === "teto"; }) });
      });
      if (erro) return { ok: false, erro: erro };
      return { ok: true, linhas: linhas, atual: atual };
    },

    /* ------------------------------------------------------------------
     * 5) BASES EXIGIDAS PELO EDITAL (certamepro.bases_exigidas)
     *
     * O edital fixa a tabela ("SINAPI-MG 06/2026 desonerado", "SICRO-PA
     * 04/2026"). Usar outra muda o preço e pode desclassificar. A regra:
     *   · cada exigida tem uma SITUAÇÃO conferível: instalada (a que está em
     *     uso É a exigida), disponível (alguma fonte diz ter), indisponível;
     *   · o Orçamentista não roda com exigida pendente (js/orcamentistaui.js);
     *   · usar outra competência é ESCOLHA de quem orça: fica registrada com
     *     data, autor e motivo, e sai no Quadro de Justificativa de Preços
     *     (Excel e impressão). ⚠ Nunca outra tabela em silêncio.
     * Módulo puro: quem chama monta o `ctx` com o que o app sabe (o SINAPI
     * carregado, as bases instaladas, o disco, o servidor e o espelho).
     * ------------------------------------------------------------------ */
    _regime: function (r) {
      var t = s(r).toLowerCase();
      try { t = t.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {}
      if (/^(nao|sem)[ -]desoner/.test(t) || /^oner/.test(t)) return "onerado";
      if (/^desoner/.test(t) || /^com[ -]desoner/.test(t)) return "desonerado";
      return "";
    },
    _comp: function (c) {
      var t = s(c), m = /^(\d{4})-(\d{2})$/.exec(t) || null;
      if (m) return t;
      m = /^(\d{2})\/(\d{4})$/.exec(t);
      return m ? (m[2] + "-" + m[1]) : "";
    },
    /* Tabelas que NÃO são base de preço instalável: composição própria do órgão
       (CCU, CPU, COT). O edital as cita, mas não há o que instalar nem comparar:
       entram só na contagem `proprias` (basesProprias), nunca como "ignorada
       por erro". */
    FONTES_PROPRIAS: { CCU: 1, CPU: 1, COT: 1 },
    /* Tabela regional de UF/praça FIXA. O pacote antigo (CertamePRO < 0.12.3)
       mandava a UF do CERTAME (ex.: ORSE com uf "MG"), que nunca casaria com a
       base instalada (ORSE é de Sergipe; a SUDECAP é de Belo Horizonte). */
    /* Leva G (10/11/2026): SIURB (Edificações e Infraestrutura, Prefeitura de SP), AGESUL (MS), DER-PR e SEDOP/SEOP (PA) também são
       tabelas de uma UF só, e o edital da prefeitura/estado as cita como "SIURB", "DER-PR" etc. Sem entrar aqui, o pacote que mandasse a
       UF do CERTAME (ex.: DER-PR com uf "MG") nunca casaria com a base instalada (que grava a UF do órgão), e a exigência ficaria
       "indisponível" para sempre. "DER-PR" vira DERPR pela limpeza de pontuação de lerBasesExigidas (mesmo id do catálogo). */
    FONTES_FIXAS: { ORSE: { uf: "SE" }, SUDECAP: { uf: "MG", praca: "BH" }, SIURB: { uf: "SP" }, SIURB_INFRA: { uf: "SP" }, AGESUL: { uf: "MS" }, DERPR: { uf: "PR" }, SEDOP: { uf: "PA" }, CAERN: { uf: "RN" }, CPOS: { uf: "SP" }, SCO: { uf: "RJ" }, IOPES: { uf: "ES" } },
    lerBasesExigidas: function (lista, contagem) {
      var self = this, out = [], vistos = {};
      (Array.isArray(lista) ? lista : []).forEach(function (b) {
        if (!b || typeof b !== "object") return;
        var fonte = s(b.fonte).toUpperCase().replace(/[^A-Z0-9_]/g, "");
        if (self.FONTES_PROPRIAS[fonte]) { if (contagem) contagem.proprias = (contagem.proprias || 0) + 1; return; }
        var comp = self._comp(b.competencia), reg = self._regime(b.regime), uf = s(b.uf).toUpperCase(), praca = s(b.praca).toUpperCase();
        if (!fonte || !comp || (uf && !/^[A-Z]{2}$/.test(uf))) return;
        var fx = self.FONTES_FIXAS[fonte];
        if (fx) { uf = fx.uf; if (fx.praca && !praca) praca = fx.praca; }
        if (fonte === "SINAPIDESONERADA" || fonte === "SINAPI_DES") { fonte = "SINAPI"; reg = "desonerado"; }
        var catId = fonte === "SINAPI" ? (reg === "desonerado" ? "SINAPI_DES" : "SINAPI") : fonte;
        if (fonte === "SINAPI" && !reg) reg = "onerado";
        var e = { fonte: fonte, catId: catId, uf: uf, competencia: comp, regime: reg };
        if (praca) e.praca = praca;
        var k = self.chaveBase(e);
        if (vistos[k]) return;
        vistos[k] = 1; out.push(e);
      });
      return out;
    },
    chaveBase: function (e) { return [s(e.catId || e.fonte).toUpperCase(), s(e.uf).toUpperCase(), s(e.competencia), s(e.regime)].join("|"); },
    fmtComp: function (c) { var m = /^(\d{4})-(\d{2})$/.exec(s(c)); return m ? (m[2] + "/" + m[1]) : s(c); },
    /* "SINAPI-MG 06/2026 desonerado" · "SICRO-PA 04/2026" */
    fmtBase: function (e) {
      if (!e) return "";
      return s(e.fonte || e.catId).replace(/_DES$/, "") + (e.praca ? "-" + e.praca : (e.uf ? "-" + e.uf : "")) + " " + this.fmtComp(e.competencia) + (e.regime ? " " + e.regime : "");
    },
    basesExigidas: function (orc) { var c = this.cfg(orc); return (c && c.ativo && Array.isArray(c.basesExigidas)) ? c.basesExigidas : []; },
    temBasesExigidas: function (orc) { return this.basesExigidas(orc).length > 0; },
    escolhaDe: function (orc, exig) {
      var c = this.cfg(orc), k = this.chaveBase(exig);
      return ((c && c.basesEscolhas) || []).filter(function (x) { return x && x.chave === k; })[0] || null;
    },

    /* A base que ESTÁ EM USO para a família da exigida: o motor SINAPI
       carregado (onerada) ou a base extra instalada com aquela fonte. */
    _emUso: function (exig, ctx) {
      ctx = ctx || {};
      if (exig.catId === "SINAPI") {
        var sn = ctx.sinapi || {};
        return sn.carregado === false || !sn.competencia ? null : { catId: "SINAPI", fonte: "SINAPI", uf: s(sn.uf).toUpperCase(), competencia: this._comp(sn.competencia), regime: "onerado" };
      }
      var inst = (ctx.instaladas || []).filter(function (b) { return b && s(b.fonte).toUpperCase() === exig.catId; })[0];
      if (!inst) return null;
      var reg = inst.desonerado === true ? "desonerado" : (inst.desonerado === false ? "onerado" : (exig.catId === "SINAPI_DES" ? "desonerado" : ""));
      return { catId: exig.catId, fonte: exig.fonte, uf: s(inst.uf).toUpperCase(), competencia: this._comp(inst.competencia), regime: reg, fixada: !!(inst.sel && inst.sel.competencia) };
    },
    _confere: function (exig, uso) {
      if (!uso) return false;
      /* tabela com praça (SUDECAP → BH): a base instalada grava a PRAÇA no uf
         ("BH"); aceita também a UF do estado, que é o que o catálogo declara */
      if (exig.praca) { if (uso.uf !== exig.praca && uso.uf !== exig.uf) return false; }
      else if (exig.uf && uso.uf !== exig.uf) return false;
      if (uso.competencia !== exig.competencia) return false;
      if (exig.regime && uso.regime && uso.regime !== exig.regime) return false;
      return true;
    },

    /* Situação de cada exigida. ctx = {
         sinapi: {uf, competencia, carregado}   — o motor SINAPI (onerada)
         instaladas: Bases.lista()
         compsOnerada: {UF: [AAAA-MM]}          — App._compsPorUf (disco + espelho, com analítico)
         fatos: {servidor, disco, espelho}      — para BasesCat.competenciasConhecidas
         catalogo: BasesCat (opcional)          }
       estado: "instalada" | "outra" (outra competência em uso, ESCOLHA
       registrada) | "disponivel" | "indisponivel". */
    situacaoBases: function (orc, ctx) {
      var self = this;
      ctx = ctx || {};
      var Cat = ctx.catalogo || global.BasesCat || null;
      var fatos = ctx.fatos || {};
      return this.basesExigidas(orc).map(function (e) {
        var uso = self._emUso(e, ctx), esc = self.escolhaDe(orc, e), r = { exigida: e, emUso: uso, escolha: esc, estado: "", onde: "", texto: "" };
        if (self._confere(e, uso)) { r.estado = "instalada"; r.texto = "em uso"; return r; }
        if (esc && self._confere(esc.usada, uso)) {
          r.estado = "outra";
          r.texto = "em uso " + self.fmtBase(uso) + " — o edital pede " + self.fmtComp(e.competencia) + " (escolha registrada na justificativa de preços)";
          return r;
        }
        var conhecidas = [];
        if (e.catId === "SINAPI") {
          conhecidas = ((ctx.compsOnerada || {})[e.uf] || []).slice();
          var sv = fatos.servidor && fatos.servidor.sinapi;
          if (sv && self._comp(sv.competencia)) conhecidas.push(self._comp(sv.competencia));
        } else if (Cat && Cat.temHistorico && Cat.temHistorico(e.catId)) {
          conhecidas = Cat.competenciasConhecidas(e.catId, e.praca || e.uf, fatos, e.regime);   /* tabela de praça: a base instalada grava "BH" no uf, não "MG" */
        } else if (Cat && Cat.get && Cat.get(e.catId)) {
          /* sem histórico: só o que vem no pacote ou o atual do servidor */
          var ent = Cat.get(e.catId), sv2 = ent.chaveStatus && fatos.servidor ? fatos.servidor[ent.chaveStatus] : null;
          if (ent.versaoPacote) conhecidas.push(self._comp(ent.versaoPacote));
          if (sv2 && sv2.competencia) conhecidas.push(self._comp(sv2.competencia));
          r.semHistorico = true;
        } else {
          r.semFonte = true;    // base fora do catálogo (importação manual da planilha do órgão)
        }
        if (conhecidas.indexOf(e.competencia) >= 0) { r.estado = "disponivel"; r.texto = "disponível para baixar"; }
        else {
          r.estado = "indisponivel";
          r.texto = r.semFonte ? "não distribuída pelo OrçaPRO — importe a planilha oficial do órgão desta competência em Tabelas"
            : "não encontrada nas fontes conhecidas (disco, servidor da RA, espelho)";
        }
        /* (07/11/2026) a frase que a pessoa precisa: o que o edital pede × o que
           ela tem — com competência e regime dos dois lados */
        r.pede = self.fmtBase(e); r.tem = uso ? self.fmtBase(uso) : "";
        r.texto = "o edital pede " + r.pede + "; " + (uso ? "você tem " + r.tem : "você não tem nenhuma " + e.fonte + " instalada") + " — " + r.texto;
        return r;
      });
    },
    /* o que ainda impede o Orçamentista: nem instalada, nem escolha registrada */
    basesPendentes: function (orc, ctx) {
      return this.situacaoBases(orc, ctx).filter(function (x) { return x.estado !== "instalada" && x.estado !== "outra"; });
    },

    /* A família SINAPI que o edital exige (uma só). O Orçamentista usa SÓ ela
       para item SINAPI: sem isto, o item declarado "SINAPI" era procurado
       também na onerada (o motor sempre acrescenta a base canônica), e o
       desonerado do edital saía com preço onerado. null = sem restrição. */
    familiaSinapiExigida: function (orc) {
      var fams = [];
      this.basesExigidas(orc).forEach(function (e) { if ((e.catId === "SINAPI" || e.catId === "SINAPI_DES") && fams.indexOf(e.catId) < 0) fams.push(e.catId); });
      return fams.length === 1 ? fams[0] : null;
    },

    /* O documento declara a base dos preços que imprime (Orcamento.basesUsadas
       lê orc.competenciaSinapi/uf e config.bases). Ao instalar a exigida ou
       registrar outra, a declaração passa a ser a base EM USO. */
    declararBaseUsada: function (orc, uso) {
      if (!orc || !uso || !uso.catId) return;
      if (uso.catId === "SINAPI") {
        if (uso.uf) orc.uf = uso.uf;
        if (uso.competencia) orc.competenciaSinapi = uso.competencia;
        return;
      }
      orc.config = (orc.config && typeof orc.config === "object") ? orc.config : {};
      var lista = Array.isArray(orc.config.bases) ? orc.config.bases : (orc.config.bases = []);
      var reg = lista.filter(function (b) { return b && s(b.fonte).toUpperCase() === uso.catId; })[0];
      if (!reg) { reg = { fonte: uso.catId }; lista.push(reg); }
      reg.uf = uso.uf || reg.uf || ""; reg.competencia = uso.competencia || reg.competencia || "";
    },

    /* Registra que quem orça vai usar OUTRA base no lugar da exigida.
       Substitui a escolha anterior da mesma exigida (a última decisão vale).
       ⚠ Sem `usada` válida (UF + competência) não registra: escolha sem a
       tabela que vai de fato precificar seria o recado que mente. */
    registrarEscolhaBase: function (orc, exig, usada, extra) {
      var c = this.cfg(orc);
      if (!c || !exig || !usada || !usada.competencia) return null;
      extra = extra || {};
      var k = this.chaveBase(exig);
      var reg = { chave: k, exigida: { fonte: exig.fonte, catId: exig.catId, uf: exig.uf, competencia: exig.competencia, regime: exig.regime },
        usada: { fonte: usada.fonte || exig.fonte, catId: usada.catId || exig.catId, uf: s(usada.uf).toUpperCase(), competencia: this._comp(usada.competencia), regime: usada.regime || exig.regime },
        motivo: s(extra.motivo), por: s(extra.por), em: s(extra.em) || ((U() && U().agoraISO) ? U().agoraISO() : new Date().toISOString()) };
      c.basesEscolhas = (Array.isArray(c.basesEscolhas) ? c.basesEscolhas : []).filter(function (x) { return x && x.chave !== k; });
      c.basesEscolhas.push(reg);
      this.declararBaseUsada(orc, reg.usada);
      return reg;
    },

    /* Linhas para o Quadro de Justificativa de Preços (Excel e impressão). */
    justificativaBases: function (orc) {
      var self = this, c = this.cfg(orc);
      if (!c || !c.ativo) return [];
      var vigentes = {};
      this.basesExigidas(orc).forEach(function (e) { vigentes[self.chaveBase(e)] = 1; });
      return ((c.basesEscolhas) || []).filter(function (x) { return x && vigentes[x.chave]; }).map(function (x) {
        var dt = /^(\d{4})-(\d{2})-(\d{2})/.exec(s(x.em));
        var quando = dt ? (dt[3] + "/" + dt[2] + "/" + dt[1]) : "";
        return { exigida: self.fmtBase(x.exigida), usada: self.fmtBase(x.usada), motivo: x.motivo, por: x.por, em: quando,
          texto: "O edital exige " + self.fmtBase(x.exigida) + "; os preços usam " + self.fmtBase(x.usada) + "." +
            (x.motivo ? " Motivo: " + x.motivo + "." : "") + " Escolha registrada" + (x.por ? " por " + x.por : "") + (quando ? " em " + quando : "") + "." };
      });
    },

    /* ------------------------------------------------------------------
     * Devolução ao CertamePRO: só aceita DESTINO LOCAL sem perguntar.
     * ⚠ O `devolver_para` vem de um arquivo de fora. Um pacote malicioso com
     *   `devolver_para: "https://alheio/…"` faria o botão enviar o orçamento
     *   inteiro (preços, custos, BDI) a um terceiro. O CertamePRO desta etapa
     *   roda na própria máquina; destino que não seja local exige confirmação
     *   com o endereço na cara (feita em js/app.js).
     * ------------------------------------------------------------------ */
    destino: function (url) {
      var u = s(url);
      var inval = { ok: false, erro: "O endereço de devolução do certame é inválido." };
      /* ⚠ new URL(), não expressão regular (revisão de 08/11/2026): num endereço com arroba, o host é o que vem
         DEPOIS dela; um 127.0.0.1:8961 antes da arroba é só usuário e senha, e o regex lia o 127.0.0.1 e chamava
         de local. Endereço com usuário ou senha é recusado.
         `confiavel` = pode receber o orçamento SOZINHO: esta máquina ou o CertamePRO oficial, só por https, nome
         exato e porta padrão. Por quê: em produção o devolver_para é o do servidor oficial, e só com "local" o
         automático nunca enviava. O endereço vem de um arquivo de fora: qualquer outro host fica no botão manual. */
      if (typeof URL === "function") {
        var p;
        try { p = new URL(u); } catch (e) { return inval; }
        if (p.protocol !== "http:" && p.protocol !== "https:") return inval;
        if (p.username || p.password) return { ok: false, erro: "O endereço de devolução do certame leva usuário ou senha, o que esconde para onde ele realmente vai. Recusado." };
        var h = String(p.hostname || "").toLowerCase();
        var ehLocal = (h === "127.0.0.1" || h === "localhost" || h === "[::1]");
        return { ok: true, url: u, host: String(p.host || "").toLowerCase(), local: ehLocal, confiavel: ehLocal || (p.protocol === "https:" && String(p.host || "").toLowerCase() === "app.certamepro.com.br") };
      }
      var m = u.match(/^(https?):\/\/([^\/:?#@]+)(?::(\d+))?(\/[^?#@]*)?(?:[?#].*)?$/i);
      if (!m) return inval;
      var host = m[2].toLowerCase();
      var ehLocal2 = (host === "127.0.0.1" || host === "localhost" || host === "[::1]");
      return { ok: true, url: u, host: host + (m[3] ? ":" + m[3] : ""), local: ehLocal2, confiavel: ehLocal2 || (m[1].toLowerCase() === "https" && host === "app.certamepro.com.br" && !m[3]) };
    },

    /* ------------------------------------------------------------------
     * A RESPOSTA DA DEVOLUÇÃO (POST <devolver_para>)
     * O CertamePRO responde o que gravou no certame (app/modulos/orcapro.py,
     * `receber`): { preenchido: {valor_proposta, custo_estimado,
     * bdi_minimo_pct}, total, custo_direto, bdi_pct, arquivo, carta: {refeita,
     * aviso}, modelo_orgao: {gerado, itens_preenchidos}, alertas: [{tipo,
     * gravidade, mensagem, total_itens}] }.
     * ⚠ Até 13/10/2026 a tela listava as 12 primeiras CHAVES do JSON cru
     *   ("orcamento: {…}", "arredondamento: truncar2", os alertas como JSON
     *   numa linha só), e a carta e o arquivo ficavam fora do corte — medido na
     *   ida e volta real. Resposta sem esse formato devolve null e a tela cai
     *   no genérico (outro destino, versão antiga).
     * `totalLocal` é o que ESTE orçamento soma: o CertamePRO refaz a conta pelo
     *   _meta, e se os dois não baterem a tela diz — nunca silêncio sobre o
     *   valor que vai para a carta.
     * ------------------------------------------------------------------ */
    /* HTTP 409 do CertamePRO: o motivo é DELE (orçamento conferido, valor digitado, proposta pronta/enviada/encerrada, certame sendo
       montado...). Devolve "Não aplicado: <frase do campo erro | detail | mensagem>"; sem frase legível, o texto neutro. NUNCA afirma
       um motivo por conta própria. */
    motivoNaoAplicado: function (j) {
      var f = "";
      if (j && typeof j === "object") {
        ["erro", "detail", "mensagem"].forEach(function (k) { if (!f && typeof j[k] === "string" && s(j[k])) f = s(j[k]); });
      }
      f = f.replace(/\s+/g, " ").slice(0, 300);
      return f ? "Não aplicado: " + f : "Não aplicado: o CertamePRO não aceitou este orçamento agora; nada foi gravado lá.";
    },

    lerDevolucao: function (j, totalLocal) {
      if (!j || typeof j !== "object" || !Array.isArray(j.alertas)) return null;
      var pre = (j.preenchido && typeof j.preenchido === "object") ? j.preenchido : {};
      var temV = function (v) { return v != null && v !== "" && isFinite(Number(v)); };
      var valor = temV(pre.valor_proposta) ? num(pre.valor_proposta) : (temV(j.total) ? num(j.total) : null);
      if (valor == null) return null;
      var out = {
        valor: valor,
        custo: temV(pre.custo_estimado) ? num(pre.custo_estimado) : (temV(j.custo_direto) ? num(j.custo_direto) : null),
        bdi: temV(pre.bdi_minimo_pct) ? num(pre.bdi_minimo_pct) : (temV(j.bdi_pct) ? num(j.bdi_pct) : null),
        arquivo: s(j.arquivo),
        carta: (j.carta && typeof j.carta === "object") ? { refeita: j.carta.refeita === true, aviso: s(j.carta.aviso) } : null,
        modelo: (j.modelo_orgao && typeof j.modelo_orgao === "object") ? { gerado: j.modelo_orgao.gerado === true, itens: num(j.modelo_orgao.itens_preenchidos) } : null,
        alertas: [], divergencia: null
      };
      var peso = { critica: 0, alta: 1, media: 2, baixa: 3, info: 4 };
      j.alertas.forEach(function (a) {
        if (!a || typeof a !== "object") return;
        var g = s(a.gravidade).toLowerCase(), texto = s(a.mensagem) || s(a.tipo);
        /* o recado do CertamePRO diz "1 item(ns) …" — QUAIS vem na lista */
        var ns = Array.isArray(a.itens) ? a.itens.map(function (x) { return x && typeof x === "object" ? (s(x.numero) || s(x.descricao)) : ""; }).filter(function (x) { return !!x; }) : [];
        if (ns.length) {
          var tot = Math.max(num(a.total_itens), ns.length), mostra = ns.slice(0, 8);
          texto += " Itens: " + mostra.join(", ") + (tot > mostra.length ? " e mais " + (tot - mostra.length) : "") + ".";
        }
        out.alertas.push({ tipo: s(a.tipo), gravidade: g, tom: (g === "critica" || g === "alta") ? "erro" : (g === "info" ? "info" : "alerta"),
          texto: texto, peso: peso[g] != null ? peso[g] : 2 });
      });
      out.alertas.sort(function (a, b) { return a.peso - b.peso; });
      if (totalLocal != null && isFinite(Number(totalLocal)) && Math.abs(num(totalLocal) - valor) > 0.005) out.divergencia = { certame: valor, local: num(totalLocal) };
      return out;
    },

    /* texto de "Licitação" para cabeçalhos (Excel, relatórios) */
    identificacao: function (orc) {
      var c = this.cfg(orc);
      if (!c || !c.ativo) return null;
      function dt(x) {
        var m = String(x || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
        return m ? (m[3] + "/" + m[2] + "/" + m[1] + (m[4] ? " " + m[4] + ":" + m[5] : "")) : "";
      }
      var orgao = (c.orgao && c.orgao.nome) || (orc.cliente && orc.cliente.nome) || "";
      return {
        orgao: orgao,
        cnpj: (c.orgao && c.orgao.cnpj) || (orc.cliente && orc.cliente.doc) || "",
        processo: s(c.processo),
        edital: s(c.pncp) || s(c.certame) || s(c.numero_edital),
        numeroEdital: s(c.numero_edital),
        sessao: dt(c.abertura),
        modalidade: s(c.tipo),
        criterio: s(c.criterio),
        valorEstimado: num(c.valorEstimado),
        dataBase: s(c.dataBase)
      };
    }
  };

  global.Licitacao = Licitacao;
  if (typeof module !== "undefined" && module.exports) module.exports = Licitacao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
