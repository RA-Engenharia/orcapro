/* =====================================================================
 * orcmodelo.js — ORÇAMENTO PELO MODELO (F1, motor puro, Node-testável)
 *
 * Pedido do Rogério (07/10/2026): "quando o usuário modelar, ele já tem o
 * orçamento — e o tempo, e o peso". Cada peça do BIM (família colocada,
 * parede/laje/pilar/viga/cobertura criadas no editor) tem um ou mais
 * SERVIÇOS: um código de composição + a quantidade que a geometria dá. Este
 * motor cruza isso com a base SINAPI ANALÍTICA que o app já carrega
 * (js/analitico.js) e devolve, por serviço:
 *   custo MO/MAT/EQ (quantidade × composição), horas de mão de obra por
 *   FUNÇÃO (pedreiro, servente…, inclusive as que vêm de subcomposição),
 *   duração com a equipe informada e o peso da peça (NBR 6120, js/bimpeso.js).
 *
 * ⚠ AS TRÊS REGRAS QUE NÃO DOBRAM (é dinheiro):
 *   1. Código que não está na base = "pendente". Nunca se inventa composição,
 *      nem se procura "a parecida": o orçamento diria um serviço que ninguém
 *      escolheu.
 *   2. A unidade da composição TEM de ser a da quantidade (m² × M2). Se não
 *      bater, a linha sai com aviso e SEM custo — nunca se converte calado
 *      (m² de parede vezes um preço por m³ é erro de 7×, 10×, e ninguém vê).
 *   3. O preço vem da base VIGENTE no momento da conta, nunca da família: a
 *      família leva o código, não o valor (PLANO-BIM-FAMILIAS-FORMATOS.md §1).
 *      EXCEÇÃO DECLARADA (20/10/2026, mobiliário do catálogo — js/familiascat.js): a peça de VAREJO
 *      não tem composição; o tipo traz Preco_unitario + Fonte_preco + Data_preco (preço público com
 *      fonte) e a linha vira REFERÊNCIA DE MERCADO ("REF-MERC:MOB:<peça>", só material), no molde da
 *      hidro. Só quando o quantitativo NÃO tem código: com Composicao_id vai a composição e o preço do
 *      tipo é ignorado — nunca os dois (não cobra em dobro).
 *
 * P1-D (09/10/2026): a QUANTIDADE de cada serviço sai do REGISTRO ÚNICO de
 *   parâmetros (js/bimparam.js) pelo id do parâmetro (`orc.medida`), e a linha
 *   leva esse id (l.param) — o mesmo número da tela e do Qto do IFC. A regra 2
 *   compara com a unidade do PARÂMETRO. Prova: tools/test-p1-saida.js.
 *
 * P2 integração (09/10/2026): FORRO (Área, Área bruta, Perímetro = tabica,
 *   Volume) é peça do orçamento como as outras; AMBIENTE orça também pelas
 *   medidas DELE no registro (Área, Perímetro, Volume — além do acabamento
 *   da P2-C). Mesmas três regras. Prova: tools/test-p2-saida.js.
 *
 * ⚠ HORAS: só entra como hora de mão de obra o insumo que É mão de obra
 *   (`tipoInsumo: mao_obra`, ou "… COM ENCARGOS COMPLEMENTARES/SOCIAIS",
 *   "(HORISTA)", "(MENSALISTA)" — a mesma régua do Analitico._normalizar) e
 *   está em H. A `categoria` NÃO serve: o Analitico reclassifica subcomposição
 *   pela razão predominante, e uma argamassa com muita mão de obra viraria
 *   "hora de servente" inteira. Mão de obra em MES não vira hora (aviso).
 *   Subcomposição (argamassa, concreto…) é aberta: as horas dela, vezes o
 *   coeficiente, entram na função certa, com a trilha em `via`.
 *
 * ⚠ DURAÇÃO: por serviço, a função que mais demora com a equipe dada
 *   (h ÷ (nº de pessoas × horas/dia)) — a "crítica". No modelo inteiro são
 *   DOIS números, e a tela diz os dois: em paralelo (cada função trabalhando
 *   sem esperar a outra = o piso) e em sequência (um serviço depois do outro
 *   = o teto). A sequência real é do cronograma.
 *
 * ⚠ PESO: família = Σ volume de cada sólido × γ do material dele (tabela da
 *   NBR 6120 no js/bimpeso.js). Material sem γ (ex.: "Madeira" sem espécie)
 *   deixa a peça SEM peso, com o motivo — nunca um peso de reserva. Elemento
 *   do editor: volume × γ casado pela DESCRIÇÃO do serviço principal, só
 *   quando ele é de volume (alvenaria, concreto); pintura não pesa a parede.
 * ===================================================================== */
(function (global) {
  "use strict";

  var G = 9.80665;   /* kN → kg (o mesmo do js/bimpeso.js) */
  var RE_MO = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/;

  function txt(v) { return v == null ? "" : String(v).trim(); }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d == null ? 0 : d); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function r2(v) { return Math.round((num(v) + 1e-9) * 100) / 100; }
  function r4(v) { return Math.round(num(v) * 10000) / 10000; }
  function semAcento(s) { return txt(s).normalize ? txt(s).normalize("NFD").replace(/[̀-ͯ]/g, "") : txt(s); }

  /* dependências do app, com a cópia para o Node (o gate roda sem DOM) */
  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }

  /* A UNIDADE comparada por CHAVE ("M2" = "m²" = "m2"): a régua do app é o
     Util.unidadeChave; sem ele (Node), a mesma regra curta. */
  function unidadeChave(u) {
    var U = global.Util;
    if (U && typeof U.unidadeChave === "function") return U.unidadeChave(u);
    var s = semAcento(u).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
    if (s === "und" || s === "unid" || s === "uni" || s === "unidade") return "un";
    if (s === "hora" || s === "hr") return "h";
    return s;
  }
  function mesmaUnidade(a, b) { return !!txt(a) && unidadeChave(a) === unidadeChave(b); }

  /* "PEDREIRO COM ENCARGOS COMPLEMENTARES" → "Pedreiro" (o nome que a tela mostra) */
  function funcaoDe(descricao) {
    var s = txt(descricao).toUpperCase().replace(RE_MO, "").replace(/\s+/g, " ").trim();
    if (!s) return "Mão de obra";
    return s.charAt(0) + s.slice(1).toLowerCase();
  }
  /* a chave da função para somar e para a equipe: sem acento, maiúscula */
  function chaveFuncao(nome) { return semAcento(nome).toUpperCase().replace(/\s+/g, " ").trim(); }
  function ehMaoDeObra(it) {
    return it && (it.tipoInsumo === "mao_obra" || RE_MO.test(txt(it.descricao).toUpperCase()) || (it.tipo === "INSUMO" && it.categoria === "MO"));
  }

  /* --------------------------------------------------------------------
   * HORAS de uma composição × quantidade, abrindo as subcomposições.
   * acc[chaveFuncao] = { funcao, h, direta, via:{codigoSub:1} }
   * ------------------------------------------------------------------ */
  function horasDe(comp, qtd, base, acc, avisos, trilha, via, prof) {
    arr(comp && comp.insumos).forEach(function (it) {
      var coef = num(it.coeficiente, 0);
      if (!(coef > 0)) return;
      if (ehMaoDeObra(it)) {
        var nome = funcaoDe(it.descricao), k = chaveFuncao(nome);
        if (unidadeChave(it.unidade) !== "h") {
          var av = "mão de obra em " + txt(it.unidade) + " não vira horas: " + nome + (via ? " (dentro de " + via + ")" : "");
          if (avisos.indexOf(av) < 0) avisos.push(av);
          return;
        }
        var a = acc[k] || (acc[k] = { funcao: nome, h: 0, direta: 0, via: {} });
        a.h += coef * qtd;
        if (via) a.via[via] = 1; else a.direta += coef * qtd;
        return;
      }
      if (it.tipo !== "COMPOSICAO") return;
      var cod = txt(it.codigo);
      if (trilha[cod] || prof > 8) return;           /* ciclo ou profundidade absurda: não segue */
      var sub = base && typeof base.obter === "function" ? base.obter(cod) : null;
      if (!sub) {
        var av2 = "subcomposição " + cod + " não está na base analítica: a mão de obra dela não foi contada";
        if (avisos.indexOf(av2) < 0) avisos.push(av2);
        return;
      }
      trilha[cod] = 1;
      horasDe(sub, qtd * coef, base, acc, avisos, trilha, via || cod, prof + 1);
      delete trilha[cod];
    });
  }

  function equipeDe(opcoes, chave) {
    var eq = (opcoes && opcoes.equipe) || {}, n = null;
    Object.keys(eq).forEach(function (k) { if (chaveFuncao(k) === chave) n = num(eq[k], 0); });
    return n > 0 ? n : 1;                             /* sem equipe informada: 1 pessoa por função */
  }
  function horasDia(opcoes) { var h = num(opcoes && opcoes.horasDia, 8); return h > 0 && h <= 24 ? h : 8; }

  /* lista de horas (ordenada, maior primeiro) + a função crítica e a duração */
  function fecharHoras(acc, opcoes) {
    var hd = horasDia(opcoes), lista = [], crit = null, dur = 0, tot = 0;
    Object.keys(acc).forEach(function (k) {
      var a = acc[k], n = equipeDe(opcoes, k), d = a.h / (n * hd);
      tot += a.h;
      lista.push({ funcao: a.funcao, chave: k, h: r2(a.h), direta: r2(a.direta), via: Object.keys(a.via || {}), pessoas: n, dias: r2(d) });
      if (d > dur + 1e-12) { dur = d; crit = a.funcao; }
    });
    lista.sort(function (x, y) { return y.h - x.h || x.funcao.localeCompare(y.funcao); });
    return { horas: lista, horasTotal: r2(tot), duracaoDias: r2(dur), funcaoCritica: crit, horasDia: hd };
  }

  /* --------------------------------------------------------------------
   * orcar — UM serviço: { codigo, unidade, quantidade, descricao? }
   * status: "ok" | "sem-codigo" | "pendente" (código fora da base) |
   *         "unidade" (não bate) | "sem-base" (base não carregada) |
   *         "fora-escopo" (código FORA-ESCOPO: a obra não executa a peça; o rótulo é o motivo)
   * ------------------------------------------------------------------ */
  function orcar(servico, base, opcoes) {
    servico = servico || {};
    var cod = txt(servico.codigo), q = num(servico.quantidade, 0), un = txt(servico.unidade);
    var L = { codigo: cod, descricao: txt(servico.descricao), unidade: "", unidadeQto: un, quantidade: r4(q), status: "ok",
              custo: null, unitario: null, horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [],
              servico: servico.id || null, rotulo: txt(servico.rotulo) };
    if (!cod) { L.status = "sem-codigo"; L.avisos.push("sem código de composição: não entra no orçamento"); return L; }
    /* FORA DO ESCOPO DA OBRA (04/12/2026): a peça que o projeto desenha mas a obra NÃO executa (mobiliário solto, eletrodoméstico,
       planta, marcenaria contratada à parte, o terreno e a rua existentes). Não é falta de composição — é decisão de escopo, e o
       motivo (o rótulo) vai escrito. Status próprio: nunca se confunde com "sem composição" nem entra no total. */
    if (/^FORA-ESCOPO$/i.test(cod)) {
      L.codigo = "FORA-ESCOPO"; L.status = "fora-escopo"; L.unidade = un || "UN"; L.custo = null; L.unitario = null;
      L.motivo = txt(servico.rotulo) || "fora do escopo da obra";
      L.descricao = "Fora do escopo da obra — " + L.motivo;
      L.avisos.push("fora do escopo da obra: " + L.motivo);
      return L;
    }
    if (!base || typeof base.obter !== "function") { L.status = "sem-base"; L.avisos.push("a base analítica não está carregada"); return L; }
    var c = base.obter(cod);
    if (!c) { L.status = "pendente"; L.avisos.push("o código " + cod + " não existe na base analítica carregada — pendente (nunca se inventa composição)"); return L; }
    L.descricao = txt(c.descricao) || L.descricao;
    L.unidade = txt(c.unidade);
    L.grupo = txt(c.grupo);
    if (!mesmaUnidade(c.unidade, un)) {
      L.status = "unidade";
      L.avisos.push("a composição " + cod + " é em " + txt(c.unidade) + " e a quantidade do modelo é em " + (un || "(sem unidade)") + " — não converto: escolha outra composição ou outra medida");
      return L;
    }
    /* ⚠ SÓ quem pede (semPrecoPendente: a fita 105547 e o driver 105549 da sanca, que têm referência de mercado). As outras composições
       sem preço na UF seguem pelo analítico como antes — revisão adversarial 18/12/2026: a trava valendo para TODAS tirava do total
       o quadro de distribuição (101871-101874, 106021), curvas de CPVC, dutos e alvenaria estrutural de toda obra em MG */
    if (c._semPrecoUF && servico.semPrecoPendente) {
      L.status = "pendente"; L.semPrecoUF = true;
      L.avisos.push("a composição " + cod + " não tem preço publicado pela CAIXA nesta UF (o analítico só traz a mão de obra; o material sai com preço zero) — pendente: cote o fornecimento");
      return L;
    }
    if (!(q > 0)) L.avisos.push("quantidade zero: confira as medidas da peça");
    var mo = num(c.custoMO), mat = num(c.custoMAT), eq = num(c.custoEQ), cu = num(c.custoUnitario, mo + mat + eq);
    L.unitario = { mo: mo, mat: mat, eq: eq, total: cu };
    L.custo = { mo: mo * q, mat: mat * q, eq: eq * q, total: cu * q };
    if (c._precoAviso) L.avisos.push(c._precoAviso);
    var acc = {};
    horasDe(c, q, base, acc, L.avisos, (function () { var t = {}; t[cod] = 1; return t; })(), "", 0);
    var fh = fecharHoras(acc, opcoes);
    L.horas = fh.horas; L.horasTotal = fh.horasTotal; L.duracaoDias = fh.duracaoDias; L.funcaoCritica = fh.funcaoCritica;
    return L;
  }

  /* --------------------------------------------------------------------
   * PESO
   * ------------------------------------------------------------------ */
  function volumeSolido(s) {
    if (!s) return 0;
    if (s.forma === "caixa") return num(s.dx) * num(s.dy) * num(s.dz);
    if (s.forma === "cilindro") return Math.PI * num(s.raio) * num(s.raio) * num(s.altura);
    var c = arr(s.contorno), a = 0;
    for (var i = 0; i < c.length; i++) { var p = c[i], q = c[(i + 1) % c.length]; a += num(p[0]) * num(q[1]) - num(q[0]) * num(p[1]); }
    return Math.abs(a) / 2 * num(s.altura);
  }
  function gamaDe(nomeMaterial) {
    var BP = dep("BimPeso", "./bimpeso.js");
    if (!BP || !BP.casarMaterial) return null;
    return BP.casarMaterial(nomeMaterial);
  }
  /* sólidos AVALIADOS da família → { ok, kg, kN, porMaterial:[...], motivo } */
  function pesoSolidos(solidos) {
    var faltam = [], porMat = {}, kN = 0, n = 0;
    arr(solidos).forEach(function (s) {
      var v = volumeSolido(s); if (!(v > 0)) return;
      n++;
      var nome = txt(s.material) || "(sem material)", t = txt(s.material) ? gamaDe(s.material) : null;
      if (!t) { if (faltam.indexOf(nome) < 0) faltam.push(nome); return; }
      var pm = porMat[t.id] || (porMat[t.id] = { material: nome, entrada: t.id, kNm3: t.kNm3, ref: t.ref, volume: 0, kN: 0 });
      pm.volume += v; pm.kN += v * t.kNm3; kN += v * t.kNm3;
    });
    if (!n) return { ok: false, motivo: "a peça não tem volume", kg: null, kN: null, porMaterial: [] };
    var lista = Object.keys(porMat).map(function (k) { var p = porMat[k]; return { material: p.material, entrada: p.entrada, kNm3: p.kNm3, ref: p.ref, volume: r4(p.volume), kg: r2(p.kN * 1000 / G) }; });
    if (faltam.length) return { ok: false, motivo: "material sem peso específico na NBR 6120: " + faltam.join(", ") + " (informe o material com a espécie/tipo)", kg: null, kN: null, porMaterial: lista };
    return { ok: true, kg: r2(kN * 1000 / G), kN: r4(kN), porMaterial: lista, motivo: "" };
  }
  /* elemento do editor: volume × γ pela descrição do serviço principal */
  function pesoPorDescricao(volume, descricao, classe) {
    var vol = num(volume, 0);
    if (!(vol > 0)) return { ok: false, motivo: "sem volume", kg: null };
    if (classe && !/^(alvenaria|concreto|parede_concreto|fundacao_concreto|premoldado)/.test(classe)) return { ok: false, motivo: "o serviço principal não é de volume (" + classe + "): o peso da peça não sai dele", kg: null };
    if (!classe && !/^(ALVENARIA|CONCRETAGEM|CONCRETO)/i.test(txt(descricao))) return { ok: false, motivo: "o serviço principal não é de alvenaria nem de concreto: o peso da peça não sai dele", kg: null };
    /* "CONCRETAGEM DE PILARES…" não diz "concreto armado" — mas concretagem de
       estrutura É concreto armado, e é o que a própria tabela do bimpeso usa
       para concreto sem especificação (25 kN/m³, o lado seguro no içamento) */
    var ehConc = classe ? /^(concreto|parede_concreto|fundacao_concreto|premoldado)/.test(classe) : /^CONCRETAGEM/i.test(txt(descricao));
    var t = gamaDe(ehConc ? "Concreto armado" : descricao);
    if (!t) return { ok: false, motivo: "a descrição do serviço não casa com material da NBR 6120", kg: null };
    var kN = vol * t.kNm3;
    return { ok: true, kg: r2(kN * 1000 / G), kN: r4(kN), porMaterial: [{ material: t.nome, entrada: t.id, kNm3: t.kNm3, ref: t.ref, volume: r4(vol), kg: r2(kN * 1000 / G) }], motivo: "" };
  }

  /* --------------------------------------------------------------------
   * RESUMO de várias linhas (uma peça, ou o modelo inteiro)
   * ------------------------------------------------------------------ */
  function resumir(linhas, opcoes) {
    var c = { mo: 0, mat: 0, eq: 0, total: 0 }, acc = {}, seq = 0, nOk = 0, prob = [];
    arr(linhas).forEach(function (l) {
      if (l.status !== "ok") { prob.push(l); return; }
      nOk++;
      c.mo += l.custo.mo; c.mat += l.custo.mat; c.eq += l.custo.eq; c.total += l.custo.total;
      seq += num(l.duracaoDias);
      arr(l.horas).forEach(function (h) {
        var a = acc[h.chave] || (acc[h.chave] = { funcao: h.funcao, h: 0, direta: 0, via: {} });
        a.h += num(h.h); a.direta += num(h.direta); arr(h.via).forEach(function (v) { a.via[v] = 1; });
      });
    });
    var fh = fecharHoras(acc, opcoes);
    return { custo: { mo: r2(c.mo), mat: r2(c.mat), eq: r2(c.eq), total: r2(c.total) }, horas: fh.horas, horasTotal: fh.horasTotal,
             prazoParaleloDias: fh.duracaoDias, funcaoCritica: fh.funcaoCritica, prazoSequencialDias: r2(seq), horasDia: fh.horasDia,
             linhasOk: nOk, problemas: prob.length };
  }
  /* FRENTE 1g (27/10/2026): a MÃO DE OBRA de instalação da peça que a SINAPI só tem como INSUMO (material) ou que só tem referência de MERCADO (material):
     a parcela de mão de obra (e as horas) da composição SINAPI da peça ANÁLOGA (mesmo material, DN igual ou o imediatamente acima), escolhida por tools/gerar-biminst-sinapi.js.
     Linha própria ("MO-ANAL:<composição>"): só MO, sem material — o material já está na linha do insumo/da referência de mercado (nada é cobrado duas vezes). Composição
     fora da base carregada: pendente com o motivo (nunca se inventa MO). */
  function linhaMoAnaloga(s, base, opcoes) {
    var m = s.moDe, q = r4(num(s.quantidade, 0));
    /* a composição SEM PREÇO na UF ainda tem a MÃO DE OBRA no analítico (só o material sai zerado) — aqui só a MO é usada */
    var c = orcar({ id: s.id, codigo: m.codigo, unidade: m.unidade || "UN", quantidade: q, descricao: m.descricao, rotulo: s.rotulo }, base, opcoes);
    if (c.status !== "ok" || !c.unitario) return { codigo: "", descricao: "Mão de obra de instalação — " + txt(s.rotulo), unidade: "", unidadeQto: s.unidade, quantidade: q, status: "pendente", horas: [], servico: s.id,
      avisos: [(m.unidade ? "instalação: a mão de obra da composição " + m.codigo + " não saiu da base carregada (" + (c.status || "?") + ")" : "instalação: a composição análoga " + m.codigo + " (" + txt(m.observacao) + ") não está na base carregada") + " — só o material entra; confira a mão de obra"] };
    var mo = num(c.unitario.mo, 0);
    return { codigo: "MO-ANAL:" + m.codigo, descricao: "Mão de obra de instalação pela composição SINAPI " + m.codigo + (m.unidade ? "" : " (peça análoga)") + " — " + txt(c.descricao), unidade: m.unidade || "UN", unidadeQto: s.unidade, quantidade: q, status: "ok",
      horas: c.horas, horasTotal: c.horasTotal, duracaoDias: c.duracaoDias, funcaoCritica: c.funcaoCritica, servico: s.id, unitario: { mo: mo, mat: 0, eq: 0, total: mo }, custo: { mo: mo * q, mat: 0, eq: 0, total: mo * q },
      codigoOrigem: "mo-analoga", moAnaloga: m, avisos: ["instalação de " + txt(s.rotulo) + ": só a mão de obra da composição " + m.codigo + " (" + txt(m.observacao) + "); o material está na linha da peça"] };
  }
  /* o MATERIAL DE FIXAÇÃO da composição análoga (moDe.insumos = códigos de insumo da composição moDe.codigo): coeficiente × quantidade da peça, preço do próprio
     insumo na composição. Composição fora da base: nada (a linha da MO já diz que está pendente). */
  function linhasInsumosAnalogos(s, base) {
    var m = s.moDe, out = [];
    if (!m || !arr(m.insumos).length || !base || typeof base.obter !== "function") return out;
    var c = base.obter(m.codigo); if (!c) return out;
    arr(m.insumos).forEach(function (cod) { arr(c.insumos).forEach(function (i) {
      if (String(i.codigo) !== String(cod)) return;
      var q = r4(num(s.quantidade, 0) * num(i.coeficiente, 1)), u = num(i.custoUnitario, 0);
      out.push({ codigo: "INS-ANAL:" + cod, descricao: "Material de fixação pela composição SINAPI " + m.codigo + " — " + txt(i.descricao), unidade: txt(i.unidade) || "UN", unidadeQto: s.unidade, quantidade: q, status: "ok", horas: [], horasTotal: 0, duracaoDias: 0, servico: s.id,
        unitario: { mo: 0, mat: u, eq: 0, total: u }, custo: { mo: 0, mat: u * q, eq: 0, total: u * q }, codigoOrigem: "insumo-analogo", avisos: ["fixação de " + txt(s.rotulo) + ": insumo " + cod + " da composição " + m.codigo + " (" + txt(m.observacao) + ")"] });
    }); });
    return out;
  }
  function linhasMoComInsumos(s, base, opcoes) { return [arredLinha(linhaMoAnaloga(s, base, opcoes))].concat(linhasInsumosAnalogos(s, base).map(arredLinha)); }
  function arredLinha(l) {
    if (l.custo) l.custo = { mo: r2(l.custo.mo), mat: r2(l.custo.mat), eq: r2(l.custo.eq), total: r2(l.custo.total) };
    return l;
  }

  /* --------------------------------------------------------------------
   * FAMÍLIA avaliada (Familia.avaliar) → linhas: o quantitativo (principal)
   * + os serviços da família + os que a INSTÂNCIA ganhou no editor
   * (servicosInst: [{codigo, medida:'quantidade', fator}]).
   * ------------------------------------------------------------------ */
  /* o MOTIVO do preço provisório, lido da fonte gravada no catálogo ("PROVISORIO maior preco lido da categoria (Tidelli sob consulta) …") */
  function motivoProvisorio(fonte) {
    var m = /\(([^)]*)\)/.exec(fonte || ""), dentro = m ? m[1] : "";
    if (/sob consulta/i.test(dentro)) return "fabricante " + dentro + ", sem preço público; valor = o maior preço de varejo lido da categoria";
    return "peça sem preço público; valor = o maior preço lido na categoria" + (dentro ? " (" + dentro + ")" : "");
  }
  /* PRODUTO DE CATÁLOGO SEM COMPOSIÇÃO (29/12/2026, o misturador de embutir). Sem isto a peça saía "sem código" e a obra perdia o valor dela. Mesmo molde da referência de
     mercado das instalações: o TIPO diz os ids (Ref_mercado, Ref_acab × Ref_acab_qtd) e a composição da mão de obra (Mo_composicao); o preço vem só da tabela conferida
     (js/hidprecomercado.js), nunca de valor escrito na família. Material em linhas "REF-MERC:" e MÃO DE OBRA em "MO-ANAL:" (o material da composição não entra).
     ⚠ Falta uma referência: a peça inteira fica pendente — nunca um total pela metade. */
  function linhasDeCatalogo(av, vf, q, base, opcoes) {
    var PM = dep("HidPrecoMercado", "./hidprecomercado.js"), qP = r4(num(q.quantidade, 1)), nome = txt(av.tipo && av.tipo.nome), qa = num(vf.Ref_acab_qtd, 0);
    var pecas = [{ id: txt(vf.Ref_mercado), n: 1, acab: false }];
    if (txt(vf.Ref_acab) && qa > 0) pecas.push({ id: txt(vf.Ref_acab), n: qa, acab: true });
    var refs = pecas.map(function (p) { return PM && PM.ref ? PM.ref(p.id) : null; });
    if (refs.some(function (r) { return !r; })) {
      var falta = { codigo: "", descricao: txt(q.descricao) + " — " + nome, unidade: "", unidadeQto: q.unidade, quantidade: qP, status: "pendente", horas: [], servico: "principal",
        avisos: [PM ? "a referência de mercado desta peça não está na tabela: cotar" : "a referência de mercado desta peça não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"] };
      if (!PM) falta.faltaMercado = true;
      return [falta];
    }
    var out = pecas.map(function (p, i) {
      var rm = refs[i], qt = r4(qP * p.n), deRef = p.acab && p.n > 1;
      /* ⚠ o texto da estimativa na tabela cita o id interno da referência; na linha vai o motivo escrito (a descrição vai para a proposta do cliente) */
      var texto = rm.estimativa ? "ESTIMATIVA: " + txt(rm.nota) : txt(rm.texto) + (rm.nFontes === 1 ? " — 1 fonte, conferir" : "");
      var desc = !p.acab ? "Misturador de embutir, bruto " + txt(vf.Codigo) + " (" + nome + ") — " + texto
        : (deRef ? "Acabamento para registro " + txt(rm.fabricante) + " " + txt(rm.modelo) + " " + txt(rm.codigoFabricante) + ", " + p.n + " por misturador de embutir — acabamento de referência — troque pela linha escolhida — " + texto
                 : "Acabamento do misturador de embutir " + txt(vf.Codigo) + " (" + txt(rm.fabricante) + " " + txt(rm.modelo) + " " + txt(rm.codigoFabricante) + ") — " + texto);
      var vt = r2(num(rm.valor) * qt), copia = {}; Object.keys(rm).forEach(function (k) { copia[k] = rm[k]; }); copia.texto = texto;
      var l = { codigo: "REF-MERC:" + rm.id, descricao: desc, unidade: (txt(rm.unidade) || "UN").toUpperCase(), unidadeQto: q.unidade, quantidade: qt, status: "ok", horas: [], horasTotal: 0, servico: "principal",
        unitario: r2(num(rm.valor)), custo: { mo: 0, mat: vt, eq: 0, total: vt }, codigoOrigem: "mercado", referenciaMercado: copia, rotulo: p.acab ? "Acabamento do misturador" : "Fornecimento do misturador",
        avisos: ["sem composição SINAPI: " + texto + " — " + txt(rm.criterio)] };
      if (deRef) l.provisorio = { motivo: "acabamento de referência — troque pela linha escolhida" };
      else if (rm.estimativa) l.provisorio = { motivo: texto };
      else if (num(rm.nFontes, 0) === 1) l.provisorio = { motivo: "1 fonte — conferir" };
      return l;
    });
    if (txt(vf.Mo_composicao)) out.push(arredLinha(linhaMoAnaloga({ id: "principal", rotulo: "Instalação do misturador de embutir", unidade: q.unidade, quantidade: qP,
      moDe: { codigo: txt(vf.Mo_composicao), unidade: "UN", descricao: "misturador monocomando de chuveiro", observacao: "a composição do misturador de chuveiro, a mais próxima: só a mão de obra" } }, base, opcoes)));
    return out;
  }
  function daFamilia(av, base, opcoes, servicosInst, peca) {
    if (!av || !av.quantitativo) return { linhas: [], resumo: resumir([], opcoes), peso: { ok: false, motivo: "família não avaliada", kg: null } };
    var q = av.quantitativo, linhas = [];
    /* P1-D: com a peça resolvida pelo registro, a quantidade e a unidade do
       quantitativo são as dos parâmetros RA_FAM_QUANTIDADE / RA_FAM_UNIDADE */
    var BP = dep("BimParam", "./bimparam.js"), qReg = peca && BP && BP.quantidade ? BP.quantidade(peca, "quantidade") : null;
    if (qReg) {
      var unR = peca.porId && peca.porId.RA_FAM_UNIDADE ? peca.porId.RA_FAM_UNIDADE.valor : q.unidade, q2 = {};
      Object.keys(q).forEach(function (k) { q2[k] = q[k]; });
      q2.quantidade = qReg.valorOrc != null ? qReg.valorOrc : qReg.valor; q2.unidade = unR; q2.param = qReg.def.id; q = q2;   /* P1-acab: a régua do orçamento */
    }
    /* serviços da INSTÂNCIA (Propriedades › Orçamento): "servico:<id>" dá o
       código a um serviço da família (SOBREPÕE o dela — nunca soma dois);
       "quantidade" é camada a mais sobre a quantidade da família (ex.: o
       reboco das duas faces da alvenaria, fator 2) */
    var sobre = {}, extras = [];
    arr(servicosInst).forEach(function (s) {
      var m = /^servico:(.+)$/.exec(txt(s.medida));
      if (m) sobre[m[1].toLowerCase()] = s; else extras.push(s);
    });
    /* AMBIENTAÇÃO (05/12/2026, Acervo E3: o carro da garagem, js/familiasveic.js): a peça não é item da obra e não vira linha
       "sem código" na planilha do cliente. Com serviço posto na INSTÂNCIA (Propriedades › Orçamento), ela é orçada como as outras. */
    if (q.ambientacao === true && !arr(servicosInst).length) return { linhas: [], resumo: resumir([], opcoes), peso: { ok: false, motivo: "ambientação: fora do orçamento", kg: null } };
    /* ⚠ A MESMA PEÇA PAGA DUAS VEZES (28/12/2026). A louça não tinha código no tipo; quem o dava era a INSTÂNCIA: o "Equipar ambiente" (bacia 100878, lavatório
       86940) ou a pessoa, em Propriedades › Orçamento. Com o código agora no tipo, o projeto salvo somaria as duas. Por isso a família declara em
       `quantitativo.equivale` as composições que são a peça INTEIRA: se a instância traz uma delas e ela tem preço na base, valem só as linhas da instância (o
       projeto abre com o valor de antes). Em `servicos[].equivale`, o mesmo por item: o sifão posto à mão toma o lugar do sifão do tipo, e só o dele.
       É lista fechada de código de composição, nunca semelhança de descrição. */
    function daInstancia(lista) { return arr(lista).length > 0 && arr(servicosInst).some(function (s) { return arr(lista).indexOf(txt(s.codigo)) >= 0 && num(s.fator, 1) > 0 && comPreco(s.codigo); }); }
    function comPreco(cod) { return orcar({ id: "eq", codigo: txt(cod), unidade: q.unidade, quantidade: 1 }, base, opcoes).status === "ok"; }
    var inteira = daInstancia(q.equivale);
    linhas.push(orcar({ id: "principal", codigo: inteira ? "" : q.codigo, unidade: q.unidade, quantidade: q.quantidade, descricao: q.descricao, rotulo: "Quantitativo da família" }, base, opcoes));
    linhas[0].codigoOrigem = q.codigoOrigem || "";
    if (q.param) linhas[0].param = q.param;
    var vf = av.valores || {}, pu = num(vf.Preco_unitario, 0);
    /* REVISÃO A1 (20/10/2026): a porta é SÓ a peça do catálogo de varejo — Peca_catalogo + Fonte_preco + preço > 0, quantitativo
       POR UNIDADE e sem código. Antes bastava Preco_unitario + Fonte_preco: qualquer família (do usuário, importada) com esses
       dois nomes passava a injetar preço, e um quantitativo em m² multiplicava o preço da PEÇA pela área. */
    if (linhas[0].status === "sem-codigo" && pu > 0 && txt(vf.Fonte_preco) && txt(vf.Peca_catalogo) && unidadeChave(q.unidade) === "un") {   /* MOBILIÁRIO DE VAREJO: referência de mercado do tipo (regra 3, exceção) */
      var idP = txt(vf.Peca_catalogo), qP = r4(num(q.quantidade, 1)), vtP = r2(pu * qP);
      /* a fonte sem o nome do arquivo INTERNO de dúvidas (a descrição vai para a proposta do cliente) */
      var fonteLimpa = txt(vf.Fonte_preco).replace(/\s*-?\s*DUVIDAS[-A-Z_]*/gi, "").trim();
      var fonteP = fonteLimpa + (txt(vf.Data_preco) && fonteLimpa.indexOf(txt(vf.Data_preco)) < 0 ? " (" + txt(vf.Data_preco) + ")" : "");
      /* PREÇO PROVISÓRIO (alto padrão "sob consulta" e peça sem preço público): o valor é o MAIOR da categoria (regra RA: incerto =
         o mais alto) e entra no orçamento, mas a linha diz que é provisório e por quê — nunca passa por preço real */
      var provP = vf.Preco_provisorio === true || /^\s*provis/i.test(txt(vf.Fonte_preco));
      var motP = provP ? (txt(vf.Motivo_preco) || motivoProvisorio(txt(vf.Fonte_preco))) : "";
      var rmP = { id: "MOB:" + idP, valor: pu, unidade: "un", texto: fonteP, data: txt(vf.Data_preco), criterio: "preço público da peça (fornecimento, sem montagem e sem frete)", url: txt(vf.Url_ficha) };
      if (provP) { rmP.provisorio = true; rmP.motivo = motP; }
      linhas[0] = { codigo: "REF-MERC:" + rmP.id, descricao: txt(q.descricao) + " — " + txt(av.tipo && av.tipo.nome) + (provP ? " — PREÇO PROVISÓRIO, cotar com o fornecedor (" + motP + (txt(vf.Data_preco) ? "; " + txt(vf.Data_preco) : "") + ")" : " — preço: " + fonteP),
        unidade: "UN", unidadeQto: q.unidade, quantidade: qP, status: "ok", horas: [], horasTotal: 0, servico: "principal",
        unitario: r2(pu), custo: { mo: 0, mat: vtP, eq: 0, total: vtP }, codigoOrigem: "mercado", referenciaMercado: rmP, rotulo: "Fornecimento da peça",
        avisos: [(provP ? "PREÇO PROVISÓRIO — cotar com o fornecedor (" + motP + "): " : "peça de varejo sem composição: ") + fonteP] };
      if (provP) linhas[0].provisorio = { motivo: motP };
      /* INCÊNDIO (BACKLOG #88, 11/12/2026): o extintor de pó ABC e as placas de sinalização vêm do VAREJO — preço da PEÇA, sem montagem. A montagem entra numa linha própria:
         extintor → a MÃO DE OBRA da composição SINAPI 101908 (extintor PQS 4 kg, FORNECIMENTO E INSTALAÇÃO: encanador + auxiliar + 2 buchas com parafuso, a fixação do
         suporte), só a MO (o material é o da linha da peça); placa → a SINAPI 06/2026 não tem composição de fixação de placa de sinalização de emergência (só o insumo
         37558 etc.): linha PENDENTE com o motivo (nunca código inventado). Quem tem composição SINAPI própria (PQS, CO2, água: "fornecimento e instalação") não passa aqui. */
      if (/^INC-EXT-/.test(idP)) linhasMoComInsumos({ id: "montagem", quantidade: qP, unidade: "un", rotulo: "Montagem do extintor (suporte e fixação na parede)", moDe: { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar e 2 buchas com parafuso para o suporte", insumos: ["4350"] } }, base, opcoes).forEach(function (lm) { linhas.push(lm); });
      else if (/^INC-PLACA-/.test(idP)) {
        /* FIXAÇÃO DA PLACA (revisão 11/12/2026, regra RA: orçamento sem "A COTAR"): a SINAPI 06/2026 não tem composição de fixação de placa de emergência (só o insumo).
           A referência com fixação é a SETOP-MG "PLACA FOTOLUMINESCENTE PARA SINALIZAÇÃO DE EMERGÊNCIA ... INCLUSIVE FIXAÇÃO" do tipo (valores Ref_fixacao_* do catálogo): a
           fixação = o que falta para o preço da peça chegar a ela (max(0, SETOP − peça)); quando a peça (o maior preço público lido) já é ≥ à SETOP, a fixação está
           coberta e a linha diz isso, valor 0. PROVISÓRIA, com a fonte escrita. */
        var rfV = r2(num(vf.Ref_fixacao_valor, 0)), rfF = txt(vf.Ref_fixacao_fonte);
        if (rfV > 0 && rfF) {
          var dif = r2(Math.max(0, rfV - pu)) * qP, difR = r2(dif);
          var lf = { codigo: "REF-MERC:" + txt(vf.Ref_fixacao_cod), descricao: "Fixação da placa — referência " + rfF + " (R$ " + String(rfV).replace(".", ",") + " por unidade, inclusive fixação)" + (difR > 0 ? ": diferencial sobre o preço da peça" : ": já coberta pelo preço da peça (R$ " + String(pu).replace(".", ",") + " ≥ referência)"),
            unidade: "UN", unidadeQto: "un", quantidade: qP, status: "ok", horas: [], horasTotal: 0, servico: "montagem", rotulo: "Fixação da placa", unitario: r2(difR / (qP || 1)), custo: { mo: 0, mat: difR, eq: 0, total: difR },
            codigoOrigem: "mercado", provisorio: { motivo: "fixação pela referência SETOP-MG (sem composição SINAPI de fixação de placa de emergência)" }, avisos: ["PROVISÓRIO: " + rfF + " — a SINAPI 06/2026 não tem composição de fixação de placa de emergência"] };
          linhas.push(lf);
        } else linhas.push({ codigo: "", descricao: "Fixação da placa de sinalização de emergência (" + txt(av.tipo && av.tipo.nome) + ")", unidade: "", unidadeQto: "un", quantidade: qP, status: "pendente", horas: [], servico: "montagem", rotulo: "Fixação da placa", avisos: ["sem referência de fixação no catálogo deste tipo de placa: cotar"] });
      }
    }
    arr(av.servicos).forEach(function (s) {
      var si = sobre[String(s.id).toLowerCase()], cod = si ? txt(si.codigo) : txt(s.codigo);
      if (si) delete sobre[String(s.id).toLowerCase()];
      if (!cod) {                                      /* serviço da família ainda sem código: não entra (a tela mostra o campo vazio) */
        /* ⚠ menos o que DIZ por que falta (a bancada de pedra sob a cuba): calado, o orçamento sairia sem a pedra. Se a instância trouxe a peça inteira (a bancada
           pronta 93396, com cuba e metais), não há pendência */
        if (s.falta && s.quantidade > 0 && !inteira) linhas.push({ codigo: "", descricao: s.descricao, unidade: "", unidadeQto: s.unidade, quantidade: s.quantidade, status: "pendente", horas: [], servico: s.id, rotulo: s.descricao, avisos: [s.falta] });
        return;
      }
      if (!si && (inteira || daInstancia(s.equivale))) return;   /* a instância já trouxe a peça inteira, ou este mesmo item */
      if (s.alternativa === true && !si && !(s.quantidade > 0)) return;   /* composição que concorre com outra (a placa montada a 0,30, a 1,30 ou a 2,00 m): só a que vale entra; as outras sairiam com "quantidade zero: confira as medidas" */
      var l = orcar({ id: s.id, codigo: cod, unidade: s.unidade, quantidade: s.quantidade * (si ? num(si.fator, 1) : 1), descricao: s.descricao, rotulo: s.descricao }, base, opcoes);
      l.codigoOrigem = si ? "instancia" : s.codigoOrigem; l.medida = "servico:" + s.id; linhas.push(l);
    });
    Object.keys(sobre).forEach(function (k) {         /* serviço que a família não tem (ela mudou): diz, não some */
      var lx = orcar({ id: "inst-" + k, codigo: sobre[k].codigo, unidade: "", quantidade: 0 }, null, opcoes);
      lx.status = "unidade"; lx.avisos = ["a família não tem mais o serviço \"" + k + "\""]; linhas.push(lx);
    });
    extras.forEach(function (s, i) {
      /* 25/10/2026: "un" = a CONTAGEM da peça (1 por peça × fator) — a composição em UN numa família medida em m² (a bancada de pedra
         em m² orçada pela composição SINAPI da bancada com cuba, por unidade); sem isto a camada saía "unidade" e a peça sem preço */
      if (s.medida === "un") {
        var lu = orcar({ id: "inst" + i, codigo: s.codigo, unidade: "un", quantidade: num(s.fator, 1), rotulo: s.rotulo || "Peça (contagem)" }, base, opcoes);
        lu.codigoOrigem = "instancia"; lu.medida = "un"; lu.fator = num(s.fator, 1); linhas.push(lu); return;
      }
      if (s.medida !== "quantidade") {
        var lx = orcar({ id: "inst" + i, codigo: s.codigo, unidade: "", quantidade: 0 }, null, opcoes);
        lx.status = "unidade"; lx.avisos = ["família colocada só aceita a medida \"quantidade da família\" ou um serviço dela"]; linhas.push(lx); return;
      }
      var l2 = orcar({ id: "inst" + i, codigo: s.codigo, unidade: q.unidade, quantidade: q.quantidade * num(s.fator, 1), rotulo: s.rotulo || "Camada da peça" }, base, opcoes);
      l2.codigoOrigem = "instancia"; l2.medida = "quantidade"; l2.fator = num(s.fator, 1); if (q.param) l2.param = q.param; linhas.push(l2);
    });
    /* N23 (23/10/2026): a família ORÇADA PELOS SERVIÇOS MEDIDOS (quantitativo.porServicos — a base de madeira da caixa d'água: pilares,
       vigas, tablado em m/m²) não tem composição na unidade dela; com um serviço orçado, a linha principal "sem código" não é falta de
       orçamento (ela ficava em "Fora do orçamento" com a base inteira paga pelos serviços). Sem nenhum serviço orçado, ela fica e diz. */
    if (q.porServicos && linhas[0] && linhas[0].status === "sem-codigo" && linhas.slice(1).some(function (l) { return l.status === "ok"; })) linhas.shift();
    /* ⚠ 25/10/2026: a família SEM código no quantitativo que recebeu a composição pela INSTÂNCIA (Propriedades › Orçamento: a
       "Camada por código", o serviço da família com o código da peça) — é o único jeito de dar código a uma família sem código, e é
       como o "Portas e janelas automáticas" (a janela com 94570) e a caixa d'água do barrilete (102607) gravam: a linha principal
       "sem código" ficava em "Fora do orçamento" com a peça JÁ orçada (projeto exemplo: 9 janelas e a caixa d'água). Com ao menos
       uma linha da instância orçada, a principal sai; sem nenhuma, ela fica e diz (nada some calado). */
    else if (linhas[0] && linhas[0].status === "sem-codigo" && linhas[0].servico === "principal" && arr(servicosInst).length &&
             linhas.slice(1).some(function (l) { return l.status === "ok" && l.codigoOrigem === "instancia"; })) linhas.shift();
    /* ⚠ DEPOIS da regra acima: se a pessoa já deu composição à peça na instância (era o único jeito antes), vale a dela e o mercado NÃO entra — senão a peça seria paga duas vezes */
    if (linhas[0] && linhas[0].status === "sem-codigo" && linhas[0].servico === "principal" && txt(vf.Ref_mercado) && unidadeChave(q.unidade) === "un")
      linhas = linhasDeCatalogo(av, vf, q, base, opcoes).concat(linhas.slice(1));
    linhas.forEach(arredLinha);
    var saida = { linhas: linhas, resumo: resumir(linhas, opcoes), peso: pesoSolidos(av.solidos) };
    if (inteira) saida.pecaDaInstancia = true;
    return saida;
  }

  /* --------------------------------------------------------------------
   * BANCADA DE PEDRA PELA TABELA DA MARMORARIA (módulo Marmoraria, 20/10/2026). Escolhido no painel ("usar a tabela da
   * marmoraria"), a bancada sai com os itens do quantitativo da marmoraria (pedra em m², borda e polimento em m, furos,
   * recortes, cuba, mão-francesa, instalação) precificados pela tabela DA EMPRESA (js/marmprecos.js) — e SÓ eles:
   * ⚠ SEM DOBRAR. A linha principal da família (m² sem código) e os serviços que a instância ganhou no editor (uma
   *   composição SINAPI posta à mão na bancada) NÃO entram junto; senão a mesma pedra seria paga duas vezes.
   * Item sem preço na tabela = "pendente" (fora do total, com o que fazer) — nunca preço inventado. O frete e a margem da
   * tabela do marmorista ficam na proposta dele; aqui vale o BDI do orçamento da obra.
   * cfg = { tabela: MarmPrecos.tabela(), km }. Sem os motores, devolve null e a família segue pelo caminho de sempre.
   * ------------------------------------------------------------------ */
  function daMarmoraria(f, av, cfg, opcoes) {
    var MMo = dep("Marmoraria", "./marmoraria.js"), MPr = dep("MarmPrecos", "./marmprecos.js");
    if (!MMo || !MPr || !cfg || !cfg.tabela || !MMo.ehMarmoraria(f.famId) || !av || !av.valores) return null;
    var def; try { def = MMo.montar(av.valores, { ambiente: /cozinha/.test(f.famId) ? "cozinha" : "banheiro" }); } catch (e) { return null; }
    var o = MPr.orcar([{ rotulo: String(f.id), id: f.id, def: def }], cfg.tabela, { km: cfg.km }), b = o.bancadas[0], linhas = [];
    arr(b && b.itens).forEach(function (it) {
      var qc = it.quantidadeCobrada != null ? it.quantidadeCobrada : it.quantidade, un = it.unidade, ok = !it.pendente && it.total != null;
      linhas.push({ codigo: "MARM:" + it.chave, descricao: "Marmoraria — " + it.descricao + (it.obs ? " (" + it.obs + ")" : ""), unidade: un, unidadeQto: un, quantidade: r4(qc),
        status: ok ? "ok" : "pendente", custo: ok ? { mo: 0, mat: r2(it.total), eq: 0, total: r2(it.total) } : null, unitario: ok ? { mo: 0, mat: it.unitario, eq: 0, total: it.unitario } : null,
        horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: ok ? arr(o.avisos).filter(function (a) { return /^pedra:/.test(it.chave); }) : ["preencha o preço na Tabela de preços da marmoraria"], servico: it.chave, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
    });
    /* ⚠ NADA SOME CALADO (revisão 21/10/2026): o que a tabela do marmorista deixa de fora não pode sumir do orçamento da
       obra — (1) parâmetro sem decisão (modo/valor da instalação, % de perda): antes a instalação simplesmente não
       aparecia e a pedra ia sem perda, com o item "ok"; (2) o que ele marcou "não fornecemos" (torneira, válvula,
       sifão, flexível, instalação): no caminho de sempre esses itens estavam na composição da bancada. Os dois viram
       linha PENDENTE (fora do total, com o que fazer). Frete e margem são da proposta dele, não da obra. */
    var CAMPOS_OBRA = { perdaModo: 1, perdaPct: 1, instalacaoModo: 1, instalacaoValor: 1 };
    function pendente(cod, desc, aviso) {
      linhas.push({ codigo: cod, descricao: "Marmoraria — " + desc, unidade: "un", unidadeQto: "un", quantidade: 0, status: "pendente", custo: null, unitario: null,
        horas: [], horasTotal: 0, duracaoDias: 0, funcaoCritica: null, avisos: [aviso], servico: cod, rotulo: "Tabela da marmoraria", fonte: "tabela da marmoraria" });
    }
    arr(o.pendencias).forEach(function (p) { if (p.chave === "_param" && CAMPOS_OBRA[p.campo]) pendente("MARM:_param:" + p.campo, p.texto, p.texto); });
    arr(o.naoIncluso).forEach(function (rot) { if (rot !== "Frete") pendente("MARM:fora:" + rot, rot + " — não fornecido pela marmoraria (tabela)", "orçar à parte: a tabela da marmoraria marca \"não fornecemos\""); });
    return { linhas: linhas, resumo: resumir(linhas, opcoes), peso: pesoSolidos(av.solidos), rotulo: "bancada " + f.id };
  }

  /* --------------------------------------------------------------------
   * P1-D — A QUANTIDADE SAI DO REGISTRO (js/bimparam.js), pelo id do
   * parâmetro: a mesma "Área" da tela de Propriedades e do Qto do IFC. Este
   * motor não faz conta de medida. Duas medidas não são parâmetro:
   *   "un"      = CONTAGEM da peça (1) — o campo "Contagem" da tabela;
   *   "kgPorM3" = o parâmetro Volume × a taxa de aço (o fator).
   * A regra 2 segue: a unidade da composição tem de ser a do PARÂMETRO.
   * Volume livre (B4) não é categoria do registro: as medidas da malha
   * (BimEdit.medidasDe), como sempre.
   * ------------------------------------------------------------------ */
  /* P2 integração: + forro (js/bimforro.js — Área, Área bruta, Perímetro = tabica, Volume) e
     ambiente (js/bimambiente.js — Área, Perímetro, Volume), as medidas do registro */
  var CAT_EL = { parede: "parede", laje: "laje", pilar: "pilar", viga: "viga", escada: "escada", guarda: "guarda", cobertura: "cobertura", rampa: "rampa", forro: "forro", ambiente: "ambiente" };   /* P9: rampa (Volume, Área de piso, Projeção, Fôrma, Percurso) */
  /* P11 (js/bimterreno.js): as peças do terreno e a lista do estado.terreno de cada uma */
  var CAT_P11 = { topossolido: "topossolido", subregiao: "subregiao", plataforma: "plataforma", divisa: "divisa", compTerreno: "componente_terreno" };
  var LISTA_P11 = { topossolido: "topos", subregiao: "subregioes", plataforma: "plataformas", divisa: "divisas", componente_terreno: "componentes" };
  Object.keys(CAT_P11).forEach(function (k) { CAT_EL[k] = CAT_P11[k]; });
  CAT_EL.telhado = "telhado"; CAT_EL.borda = "borda"; CAT_EL.fundacao = "fundacao";   /* P3: js/bimtelhado.js, js/bimfundacao.js */
  /* categorias que nunca são de concreto: não oferecem armação por taxa (kg/m³) */
  var SEM_ARMACAO = { cobertura: 1, guarda: 1, forro: 1, ambiente: 1, topossolido: 1, subregiao: 1, plataforma: 1, divisa: 1, componente_terreno: 1, telhado: 1, borda: 1 };   /* P3: telhado e borda */   /* P11: terreno */
  var ORDEM_MEDIDAS = ["area", "areaBruta", "volume", "comprimento", "areaForma", "areaProjecao", "un", "kgPorM3", "areaFora", "areaDentro", "massa", "corte", "aterro", "areaEspelho", "comprimentoCorrimao",
                       /* P3: linhas do telhado e derivados da fundação (BimEdit.MEDIDAS_ORC) */
                       "espigao", "rincao", "beiral", "empena", "acoKg", "contraventoKg", "calcoKg", "contrarrufoM", "escavacao", "reaterro", "lastro", "lastroArea", "aco", "estacas", "volumeEstacas", "acoEstacas"];   /* P11: corte e aterro da plataforma */
  function categoriaDe(el) { if (!el || el.tipo === "volume") return null; return el.planos ? "cobertura" : (CAT_EL[el.tipo] || null); }
  /* a peça do registro de UM elemento (o orçamento de uma peça recebe só ela e a área dos vãos).
     cat: a categoria quando o elemento não diz (o ambiente não tem `tipo`) */
  function pecaRegistro(el, areaVaos, catIn) {
    var BP = dep("BimParam", "./bimparam.js"), cat = catIn || categoriaDe(el);
    if (!BP || !BP.resolver || !cat || !el) return null;
    /* peça solta, sem id (montada direto do BimEdit): uma cópia rasa com id — o registro só lê */
    var e2 = el;
    if (el.id == null) { e2 = {}; Object.keys(el).forEach(function (k) { e2[k] = el[k]; }); e2.id = "peca"; }
    if (LISTA_P11[cat]) {   /* P11: a peça do terreno vai na lista dela em estado.terreno */
      var est11 = { caixas: [], coberturas: [], familias: [], terreno: { topos: [], subregioes: [], plataformas: [], divisas: [], componentes: [] } };
      est11.terreno[LISTA_P11[cat]].push(e2);
      return BP.resolver(est11, {}).porId[String(e2.id)] || null;
    }
    var est = cat === "cobertura" ? { caixas: [], coberturas: [e2], familias: [] } : (cat === "forro" ? { caixas: [], coberturas: [], familias: [], forros: [e2] }
      : (cat === "ambiente" ? { caixas: [], coberturas: [], familias: [], ambientes: [e2] } : { caixas: [e2], coberturas: [], familias: [] }));
    var LP3 = { telhado: "telhados", borda: "bordas", fundacao: "fundacoes" };   /* P3 */
    if (LP3[cat]) { est = { caixas: [], coberturas: [], familias: [] }; est[LP3[cat]] = [e2]; }
    var av = {}; av[String(e2.id)] = num(areaVaos, 0);
    return BP.resolver(est, { areaVaos: av }).porId[String(e2.id)] || null;
  }
  /* as medidas que o orçamento oferece numa categoria — as do registro, mais
     a contagem e a armação por taxa (quando há volume) */
  function medidasDaCategoria(tipo, el) {
    var BP = dep("BimParam", "./bimparam.js"), cat = CAT_EL[tipo];
    if (!BP || !BP.medidasOrc || !cat) return null;
    var tem = {}; BP.medidasOrc(cat, !!(el && el.conjunto)).forEach(function (k) { tem[k] = 1; });
    /* armação por taxa é de peça que PODE ser de concreto (parede, laje, pilar,
       viga, escada); telhado e guarda-corpo nunca ofereceram */
    tem.un = 1; if (tem.volume && !SEM_ARMACAO[cat]) tem.kgPorM3 = 1;
    return ORDEM_MEDIDAS.filter(function (k) { return tem[k]; });
  }
  /* medida → { valor, def } pelo registro (def null: contagem) */
  function medidasDaPeca(peca, cat) {
    var BP = dep("BimParam", "./bimparam.js"), out = {};
    /* P1-acab: o registro leva a medida EXATA (a do IFC); o orçamento segue com a
       RÉGUA DE 4 CASAS de sempre (valorOrc) — custo = preço × quantidade sem
       arredondar a quantidade antes: a medida exata mudaria o total de
       orçamentos existentes nos centavos (prova: tools/fixtures/orc-antes-p1acab.json) */
    BP.medidasOrc(cat, true).forEach(function (k) { var q = BP.quantidade(peca, k);   /* a PEÇA lê todas; as `so: conjunto` só têm item no conjunto */ if (q) out[k] = { valor: q.valorOrc != null ? q.valorOrc : q.valor, exato: q.valor, def: q.def }; });
    out.un = { valor: 1, def: null };
    return out;
  }

  /* --------------------------------------------------------------------
   * ELEMENTO do editor (caixa ou cobertura) com `servicos`. `peca` (opcional):
   * a peça já resolvida pelo registro (o doModelo resolve o estado inteiro).
   * ------------------------------------------------------------------ */
  function daElemento(el, areaVaos, base, opcoes, peca) {
    var BE = dep("BimEdit", "./bimedit.js"), linhas = [];
    var MU = (BE && BE.MEDIDAS_ORC) || {}, cat = categoriaDe(el);
    var pc = cat ? (peca || pecaRegistro(el, areaVaos)) : null, porMedida = null, med = {};
    if (pc) { porMedida = medidasDaPeca(pc, cat); Object.keys(porMedida).forEach(function (k) { med[k] = porMedida[k].valor; }); }
    else if (cat) {
      var lz = orcar({ id: "s0", codigo: "", unidade: "", quantidade: 0 }, null, opcoes);
      lz.status = "sem-base"; lz.avisos = ["o registro de parâmetros (js/bimparam.js) não carregou: sem ele o orçamento da peça não sai (a quantidade é do registro)"];
      return { linhas: arr(el && el.servicos).length ? [lz] : [], resumo: resumir([], opcoes), peso: { ok: false, motivo: "registro de parâmetros não carregado", kg: null }, medidas: med };
    } else med = BE && BE.medidasDe ? BE.medidasDe(el, areaVaos) : {};
    arr(BE && BE.limparServicos ? BE.limparServicos(el && el.servicos) : el && el.servicos).forEach(function (s, i) {
      var k = s.medida, fator = num(s.fator, 1), kb = k === "kgPorM3" ? "volume" : k, q;
      var fonte = porMedida && porMedida[kb] ? porMedida[kb].def : null;
      /* a unidade da quantidade: a do PARÂMETRO (o kg da armação é volume × kg/m³) */
      var un = k === "kgPorM3" ? MU.kgPorM3 : (fonte ? fonte.un : MU[k]);
      if (!MU[k] || med[kb] == null) {
        var lx = orcar({ id: "s" + i, codigo: s.codigo, unidade: "", quantidade: 0 }, null, opcoes);
        lx.status = "unidade"; lx.avisos = ["a medida \"" + k + "\" não existe para " + (el && el.tipo ? el.tipo : "este elemento")]; lx.medida = k; linhas.push(lx); return;
      }
      q = num(med[kb]) * fator;
      var l = orcar({ id: "s" + i, codigo: s.codigo, unidade: un, quantidade: q, rotulo: s.rotulo || "" }, base, opcoes);
      l.medida = k; l.fator = fator; l.codigoOrigem = "elemento";
      if (fonte) { l.param = fonte.id; l.paramNome = fonte.nome; } else if (pc && k === "un") l.param = "CONTAGEM";
      linhas.push(arredLinha(l));
    });
    var classeDe = opcoes && typeof opcoes.classeDe === "function" ? opcoes.classeDe : null;
    var p0 = linhas[0], peso;
    if (p0 && p0.status === "ok") peso = pesoPorDescricao(med.volume, p0.descricao, classeDe ? classeDe(p0.codigo) : null);
    else peso = { ok: false, motivo: linhas.length ? "o serviço principal não está orçado" : "sem serviço (dê um código à peça)", kg: null };
    return { linhas: linhas, resumo: resumir(linhas, opcoes), peso: peso, medidas: med };
  }

  /* --------------------------------------------------------------------
   * P2-C — AMBIENTE (js/bimacabamento.js): os serviços do acabamento que o
   * ambiente guarda (servicos: [{codigo, medida, fator, acab, rotulo}]) ×
   * as quantidades da fronteira (q = BimAcabamento.quantidades().porId[id]).
   * As três regras seguem: código fora da base = pendente; unidade da
   * composição = unidade da medida (m² × m² de piso, m × m de rodapé); preço
   * da base vigente. Ambiente sem região fechada = PENDENTE com o motivo
   * (nunca zero calado). Acabamento escolhido (o texto) sem
   * composição = linha "sem código" — aparece em "Fora do orçamento".
   * ------------------------------------------------------------------ */
  /* P2 integração: a medida do PRÓPRIO ambiente (Área, Perímetro, Volume —
     BimEdit.MEDIDAS_AMBIENTE_REG) sai do REGISTRO (js/bimparam.js, a mesma da
     tela de Propriedades e do Qto_SpaceBaseQuantities do IFC), na régua do
     orçamento (valorOrc); a unidade da composição tem de ser a do PARÂMETRO.
     `peca` (opcional): o ambiente já resolvido pelo registro. */
  var NOME_MED_AMB = { area: "Área", comprimento: "Perímetro", volume: "Volume" };
  function daAmbiente(amb, q, base, opcoes, peca) {
    var BE = dep("BimEdit", "./bimedit.js"), BA = dep("BimAcabamento", "./bimacabamento.js"), BP = dep("BimParam", "./bimparam.js"), linhas = [];
    var MU = (BE && BE.MEDIDAS_AMBIENTE) || { areaPiso: "m2", rodape: "m", areaParede: "m2", areaTeto: "m2" };
    var MR = (BE && BE.MEDIDAS_AMBIENTE_REG) || { area: "m2", comprimento: "m", volume: "m3" };
    var servs = BE && BE.limparServicosAmbiente ? BE.limparServicosAmbiente(amb && amb.servicos) : [];
    var delim = !!(q && q.estado === "delimitado") || (!q && amb && amb.calc && amb.calc.estado === "delimitado"), nome = txt(amb && amb.nome) || "Ambiente";
    var pc = null;
    if (servs.some(function (s) { return MR[s.medida] && !MU[s.medida]; })) pc = peca || (amb ? pecaRegistro(amb, 0, "ambiente") : null);
    servs.forEach(function (s, i) {
      var reg = !!MR[s.medida] && !MU[s.medida], qr = reg && pc && BP && BP.quantidade ? BP.quantidade(pc, s.medida) : null;
      var un = reg ? (qr ? qr.def.un : MR[s.medida]) : MU[s.medida], fator = num(s.fator, 1), it = !reg && BA ? BA.itemDoServico(s) : null;
      var rot = (s.rotulo || (it && it.rotulo) || (reg ? NOME_MED_AMB[s.medida] + " do ambiente" : s.medida)) + " — " + nome, l;
      /* PARTE DO PISO: o revestimento do piso vale só no que sobrou fora das partes; o contrapiso continua no cômodo inteiro */
      var soBase = !!(q && q.partesPiso) && s.medida === "areaPiso" && !(it && it.id === "contrapiso");
      var qv = !delim ? null : (reg ? (qr ? (qr.valorOrc != null ? qr.valorOrc : qr.valor) : null) : (q ? q[soBase ? "areaPisoBase" : s.medida] : null));
      if (qv == null) {
        var motivo = !delim ? ((q && q.avisos && q.avisos[0]) || "ambiente sem região fechada: sem quantidade — pendente")
          : (reg && !BP ? "o registro de parâmetros (js/bimparam.js) não carregou: sem ele a medida do ambiente não sai"
            : s.medida === "pecasPiso" || s.medida === "pecasParede" ? "sem paginação " + (s.medida === "pecasPiso" ? "de piso" : "de revestimento") + " aplicada neste ambiente: pagine em Acabamentos › Piso e revestimento — pendente"
            : "a medida \"" + s.medida + "\" não existe para este ambiente — pendente");
        l = { codigo: s.codigo, descricao: rot, unidade: "", unidadeQto: un, quantidade: 0, status: "pendente", horas: [], servico: "a" + i, rotulo: rot, avisos: [motivo] };
      } else {
        l = arredLinha(orcar({ id: "a" + i, codigo: s.codigo, unidade: un, quantidade: num(qv) * fator, rotulo: rot }, base, opcoes));
        if (qr) { l.param = qr.def.id; l.paramNome = qr.def.nome; }
        if (soBase && !(num(qv) > 0)) l.avisos.push("as partes delimitadas cobrem o piso inteiro (" + nome + "): nada sobrou para este acabamento");
      }
      if (q && q.partesPiso && q.partesPiso.length && s.medida === "pecasPiso") l.avisos.push("a paginação conta o piso inteiro, sem descontar as partes delimitadas (" + nome + "): confira as peças");
      l.medida = s.medida; l.fator = fator; l.codigoOrigem = "ambiente"; if (s.acab) l.acab = s.acab;
      /* PAGINAÇÃO NO MODELO (js/bimpaginacao.js via BimAcabamento.quantidades): o piso e a
         parede levam as peças a comprar e a perda da paginação gravada — a quantidade da
         composição continua a área (m²); a peça é o que vai para a compra */
      var pgA = q && q.paginacao, ehPiso = s.medida === "areaPiso" || s.medida === "pecasPiso", ehPar = s.medida === "areaParede" || s.medida === "pecasParede";
      if (pgA && (it ? it.id !== "contrapiso" : true) && (ehPiso || ehPar)) {
        if (ehPiso && pgA.piso) l.paginacao = { pecas: pgA.piso.pecas, perdaPct: pgA.piso.perdaPct, reservaPct: pgA.piso.reservaPct, cortadas: pgA.piso.cortadas, peca: pgA.piso.peca, m2Compra: pgA.piso.m2Compra, estado: pgA.piso.estado };
        if (ehPar && pgA.paredes.length) l.paginacao = { pecas: pgA.pecasParede, faces: pgA.paredes.length, peca: pgA.paredes.map(function (x) { return x.peca; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(", "), estado: pgA.paredes.every(function (x) { return x.estado === "ok"; }) ? "ok" : "desatualizada" };
        (ehPiso ? [pgA.piso && pgA.piso.estado !== "ok" ? "paginação do piso " + (pgA.piso.estado === "desatualizada" ? "desatualizada — repaginar" : "sem contorno") + " (" + nome + "): " + pgA.piso.motivo : null]
                : pgA.paredes.filter(function (x) { return x.estado !== "ok"; }).map(function (x) { return "paginação da parede " + x.chave + " " + (x.estado === "desatualizada" ? "desatualizada — repaginar" : "sem face") + " (" + nome + "): " + x.motivo; }))
          .forEach(function (av) { if (av && l.avisos.indexOf(av) < 0) l.avisos.push(av); });
      }
      linhas.push(l);
    });
    /* PARTE DO PISO: uma linha por parte, com a composição que a pessoa escolheu para ela (sem código = fora do orçamento, nunca a "parecida") */
    arr(q && q.partesPiso).forEach(function (p) {
      var rot = "Piso (parte: " + p.material + ") — " + nome, l = arredLinha(orcar({ id: p.id, codigo: p.codigo, unidade: "m2", quantidade: num(p.area), rotulo: rot, descricao: rot }, base, opcoes));
      l.servico = "parte:" + p.id; l.medida = "areaPiso"; l.fator = 1; l.codigoOrigem = "ambiente"; l.acab = "piso"; l.parte = p.id;
      linhas.push(l);
    });
    /* o acabamento escolhido (texto) sem nenhuma composição da medida dele */
    arr(BA && BA.ACABS).forEach(function (ac) {
      var t = txt(amb && amb[ac.campo]); if (!t) return;
      if (servs.some(function (s) { return s.acab === ac.id || (!s.acab && s.medida === ac.medida); })) return;
      linhas.push({ codigo: "", descricao: ac.nome + " \"" + t + "\" sem composição", unidade: "", unidadeQto: MU[ac.medida], quantidade: 0, status: "sem-codigo", horas: [], servico: "acab:" + ac.id,
                    avisos: ["escolha a composição em Propriedades do ambiente › Acabamentos e clique Aplicar por ambiente"] });
    });
    return { linhas: linhas, resumo: resumir(linhas, opcoes), peso: false, quantidades: q || null };
  }

  /* --------------------------------------------------------------------
   * O MODELO INTEIRO — estado de BimEdit.aplicar(); avaliarFam(famId,
   * tipoId, inst) = o mesmo do bim.js. Soma por COMPOSIÇÃO (código +
   * unidade): é o que vira linha de orçamento.
   * ------------------------------------------------------------------ */
  /* A SOMA POR COMPOSIÇÃO (a mesma regra no total do modelo e em cada disciplina: um agregador só, para os dois nunca divergirem) */
  function agregador(opcoes) {
    var porCod = {}, ordem = [];
    function soma(elId, l) {
      /* orçada: soma por composição; problema: agrupa pelo MESMO problema
         (as 12 paredes sem código viram uma linha "12 elementos") */
      var k = l.status === "ok" ? l.codigo + "|" + unidadeChave(l.unidade) : "~" + l.status + "|" + l.codigo + "|" + l.descricao + "|" + unidadeChave(l.unidadeQto);
      if (l.bloco) k = l.bloco + "#" + k;   /* P10: a demolição não soma com a construção (mesmo código, outro bloco) */
      /* ESTIMATIVA (pré-lançamento de estrutura, js/conclanc.js — revisão 21/10/2026): a linha cuja quantidade é
         PRÉ-DIMENSIONAMENTO (rótulo "ESTIMATIVA") não soma com a mesma composição orçada pelo projeto e leva a marca até
         o orçamento — antes chegava lá como um "CONCRETAGEM DE PILARES" qualquer, sem dizer que é estimativa */
      var est = /ESTIMATIVA/.test(txt(l.rotulo)) ? txt(l.rotulo).replace(/^.*?ESTIMATIVA/, "ESTIMATIVA") : "";
      if (est) k = "est#" + k;
      var g = porCod[k];
      if (!g) {
        g = porCod[k] = { chave: k, codigo: l.codigo, descricao: l.descricao, unidade: l.unidade || l.unidadeQto, status: l.status, quantidade: 0, bloco: l.bloco || null,
                          custo: { mo: 0, mat: 0, eq: 0, total: 0 }, unitario: l.unitario, horasAcc: {}, elementos: [], avisos: [] };
        ordem.push(k);
      }
      if (l.provisorio) g.provisorio = l.provisorio;   /* revisão A1: o preço provisório (mobiliário sob consulta) viaja até o orçamento */
      if (l.semPrecoBase) g.semPrecoBase = true;
      if (est) g.estimativa = est;
      g.quantidade += num(l.quantidade);
      if (g.elementos.indexOf(elId) < 0) g.elementos.push(elId);
      l.avisos.forEach(function (a) { if (g.avisos.indexOf(a) < 0) g.avisos.push(a); });
      if (l.status === "ok") {
        g.custo.mo += l.custo.mo; g.custo.mat += l.custo.mat; g.custo.eq += l.custo.eq; g.custo.total += l.custo.total;
        l.horas.forEach(function (h) { var a = g.horasAcc[h.chave] || (g.horasAcc[h.chave] = { funcao: h.funcao, h: 0, direta: 0, via: {} }); a.h += h.h; a.direta += h.direta; h.via.forEach(function (v) { a.via[v] = 1; }); });
      }
    }
    function fechar() {
      var porComposicao = ordem.map(function (k) {
        var g = porCod[k], fh = fecharHoras(g.horasAcc, opcoes);
        return { codigo: g.codigo, descricao: g.descricao, unidade: g.unidade, status: g.status, quantidade: r4(g.quantidade),
                 custo: g.status === "ok" ? { mo: r2(g.custo.mo), mat: r2(g.custo.mat), eq: r2(g.custo.eq), total: r2(g.custo.total) } : null,
                 unitario: g.unitario, horas: fh.horas, horasTotal: fh.horasTotal, duracaoDias: fh.duracaoDias, funcaoCritica: fh.funcaoCritica,
                 elementos: g.elementos, avisos: g.avisos, bloco: g.bloco || undefined, provisorio: g.provisorio || undefined, estimativa: g.estimativa || undefined,
                 semPrecoBase: g.semPrecoBase || undefined };
      });
      porComposicao.forEach(function (g) { if (!g.semPrecoBase) delete g.semPrecoBase; });
      porComposicao.forEach(function (g) { if (!g.provisorio) delete g.provisorio; if (!g.estimativa) delete g.estimativa; });
      porComposicao.forEach(function (g) { if (!g.bloco) delete g.bloco; });   /* P10: só a demolição leva bloco (o resto fica como antes) */
      return porComposicao;
    }
    return { soma: soma, fechar: fechar };
  }
  /* --------------------------------------------------------------------
   * O ORÇAMENTO POR DISCIPLINA (28/12/2026, pedido do Rogério: "preciso que já sai daqui mesmo o orçamento detalhado por disciplina").
   * Cada peça sabe de que bloco do modelo veio (sistema da rede, tipo da peça, categoria da família); a etapa sai daí.
   * Só a peça SEM tipo reconhecido (família de obra com a composição escolhida à mão) é separada pelo começo do nome do serviço
   * (etapaServico): na casa de exemplo, forro, piso, viga e impermeabilização dela somavam 19 % da obra em "Outros".
   * O valor não muda, só o grupo. O que nem assim se reconhece vai para "Outros serviços": nenhuma linha some e a soma das etapas é o total do modelo.
   * ------------------------------------------------------------------ */
  var ETAPAS = [["infra", "Terreno e infraestrutura", "Infraestrutura"], ["fundacao", "Fundação", "Estrutura"], ["estrutura", "Estrutura", "Estrutura"], ["paredes", "Paredes", "Arquitetura"], ["cobertura", "Cobertura", "Arquitetura"],
    ["esquadrias", "Esquadrias e guarda-corpos", "Arquitetura"], ["acabamento", "Revestimentos, pisos, forros, impermeabilização e pintura", "Arquitetura"],
    ["hid_af", "Hidrossanitário: água fria", "Hidrossanitário"], ["hid_aq", "Hidrossanitário: água quente", "Hidrossanitário"], ["hid_es", "Hidrossanitário: esgoto e ventilação", "Hidrossanitário"], ["hid_ap", "Hidrossanitário: águas pluviais", "Hidrossanitário"],
    ["hid_loucas", "Hidrossanitário: louças, metais e equipamentos", "Hidrossanitário"], ["gas", "Gás combustível", "Gás"], ["incendio", "Proteção contra incêndio", "Incêndio"],
    ["ele_infra", "Elétrica: eletrodutos e caixas", "Elétrica"], ["ele_pontos", "Elétrica: pontos, quadros e luminárias", "Elétrica"], ["ele_fiacao", "Elétrica: cabos e proteção", "Elétrica"], ["clima", "Climatização", "Climatização"],
    ["industrial", "Fluidos industriais", "Industrial"], ["piscina", "Piscina", "Piscina"], ["mobiliario", "Mobiliário e equipamentos", "Mobiliário"], ["outros", "Outros serviços", "Outros"], ["demolicao", "Demolição (reforma)", "Demolição"]];
  var ET_SIS = { agua_fria: "hid_af", agua_quente: "hid_aq", esgoto: "hid_es", ventilacao: "hid_es", pluvial: "hid_ap", gas: "gas", incendio: "incendio", industrial: "industrial", piscina: "piscina", ar: "clima", frigorigeno: "clima", dreno: "clima", bandeja: "ele_infra" };
  var ET_TIPO = { parede: "paredes", laje: "estrutura", pilar: "estrutura", viga: "estrutura", escada: "estrutura", rampa: "estrutura", guarda: "esquadrias", forro: "acabamento", fundacao: "fundacao", telhado: "cobertura", borda: "cobertura", cobertura: "cobertura", platibanda: "cobertura" };
  function etapaCaixa(c) { return c && c.cob ? "cobertura" : ET_TIPO[c && c.tipo] || "outros"; }
  function etapaInst(s) {
    if (s.pecaOrc === "cabo") return "ele_fiacao"; var e = ET_SIS[s.sistema]; if (e) return e;
    if (s.sistema === "eletrica") return !s.pecaOrc || /^(caixa|passante|rasgo|condulete|conexao)/.test(s.pecaOrc) ? "ele_infra" : "ele_pontos";
    return "outros";
  }
  function etapaFamilia(famId, cat) {
    var id = txt(famId), c = txt(cat);
    if (/^(porta|janela|guarda_corpo)$/.test(c)) return "esquadrias"; if (/piscina|dry-pump/.test(id)) return "piscina"; if (/^ra-telhado/.test(id)) return "cobertura"; if (/^(ra-caixa-dagua|ra-bomb|acs-)/.test(id)) return "hid_loucas"; if (/^ele-eq-/.test(id)) return "mobiliario"; if (/^(ra-)?gas-/.test(id)) return "gas"; if (/^(ra-)?inc-/.test(id)) return "incendio"; if (/^(ra-)?clim-/.test(id)) return "clima";
    if (/^ele-/.test(id) || /^(luminaria|dispositivo_eletrico|equipamento_eletrico)$/.test(c)) return "ele_pontos"; if (/^hid-/.test(id) || /^(loucas|aparelho|acessorio_tubo|conexao_tubo)$/.test(c)) return "hid_loucas";
    if (/^(pilar|viga|laje|escada)$/.test(c)) return "estrutura"; if (c === "alvenaria") return "paredes"; if (c === "piso") return "acabamento"; if (ET_TIPO[c]) return ET_TIPO[c]; if (/^(mobiliario|planejado|cozinha|banho|lazer|equipamento)$/.test(c)) return "mobiliario"; return "outros";
  }
  var ET_SERV = [["infra", /^(PLANTIO|EXECUCAO DE (PASSEIO|PAVIMENTO|ESCORAS)|ASSENTAMENTO DE GUIA|ESCAVACAO|REATERRO|ATERRO)/], ["cobertura", /^(TELHAMENTO|TRAMA DE|RUFO|CALHA|CUMEEIRA|SUBCOBERTURA|FABRICACAO E INSTALACAO DE (TESOURA|ESTRUTURA PONTALETADA))/],
    ["esquadrias", /^(JANELA|PORTA|KIT DE PORTA|GUARDA-CORPO|CORRIMAO|PORTAO|GRADIL)/], ["paredes", /^(ALVENARIA|PAREDE )/],
    ["acabamento", /^(REVESTIMENTO|ACABAMENTO|FORRO|PISO|CONTRAPISO|CHAPISCO|EMBOCO|MASSA UNICA|REBOCO|PINTURA|APLICACAO (MANUAL|MECANICA) DE (FUNDO|PINTURA|MASSA)|FUNDO SELADOR|TEXTURA|IMPERMEABILIZACAO|PROTECAO MECANICA|RODAPE|SOLEIRA|PEITORIL|CHAPIM)/],
    ["estrutura", /^(CONCRETAGEM|ARMACAO|MONTAGEM E DESMONTAGEM DE FORMA|FABRICACAO DE FORMA|LASTRO|(VIGA|PILAR|LAJE|ESCADA) )/]];
  function etapaServico(desc) {
    var t = txt(desc).toUpperCase(); if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (var i = 0; i < ET_SERV.length; i++) if (ET_SERV[i][1].test(t)) return ET_SERV[i][0]; return "outros";
  }
  /* as etapas com serviço, na ordem de execução: [{ id, nome, disciplina, porComposicao, custo }] */
  function porDisciplina(modelo, opcoes) {
    var g = {}; arr(modelo && modelo.elementos).forEach(function (el) { arr(el.linhas).forEach(function (l) { var e = l.bloco === "demolicao" ? "demolicao" : el.etapa || "outros"; if (e === "outros") e = etapaServico(l.descricao); (g[e] = g[e] || agregador(opcoes)).soma(el.id, l); }); });
    return ETAPAS.filter(function (e) { return g[e[0]]; }).map(function (e) {
      var L = g[e[0]].fechar(), c = { mo: 0, mat: 0, eq: 0, total: 0 }; L.forEach(function (x) { if (x.status === "ok") Object.keys(c).forEach(function (k) { c[k] = r2(c[k] + x.custo[k]); }); });
      return { id: e[0], nome: e[1], disciplina: e[2], porComposicao: L, custo: c };
    });
  }
  function doModelo(estado, avaliarFam, base, opcoes) {
    var BE = dep("BimEdit", "./bimedit.js");
    /* P10 — OPÇÕES DE PROJETO (js/bimopcoes.js): o orçamento é o do modelo principal +
       a opção escolhida de cada conjunto (padrão: a principal).
       FASES (js/bimfases.js): o EXISTENTE fica fora, o DEMOLIDO vira serviço de demolição
       (bloco "demolicao", no fim). Sem opção e sem fase, nada muda (FX = null). */
    var BOp = dep("BimOpcoes", "./bimopcoes.js"), BFa = dep("BimFases", "./bimfases.js");
    if (BOp && BOp.filtrar && estado && estado.opcoes) estado = BOp.filtrar(estado, opcoes && opcoes.escolhaOpcoes);
    var FX = BFa && BFa.paraOrcamento ? BFa.paraOrcamento(estado, opcoes) : null, estTodo = estado;
    if (FX) estado = FX.estado;
    /* ⚠ 21/12/2026 (Codex, rodada 2): os vãos e as medidas das paredes saem do que está FISICAMENTE na fase orçada. Antes valia o
       modelo todo (estTodo): um hidrômetro da Fase B já abria o nicho na parede da Fase A, e o orçamento da A saía com 1,6688 m³ em vez
       de 1,6800. Fica de fora só o que a classificação põe como "futuro"/"passado"; o existente e o demolido seguem (a peça existe na
       fase, e as aberturas que já estavam lá continuam descontando). */
    var estMed = estTodo;
    if (FX && FX.fora && FX.fora.length && Array.isArray(estTodo.familias)) {
      var idsFora = {};
      FX.fora.forEach(function (p) { idsFora[String(p.id)] = true; });
      estMed = {};
      Object.keys(estTodo).forEach(function (k) { estMed[k] = estTodo[k]; });
      estMed.familias = estTodo.familias.filter(function (f) { return !f || f.id == null || !idsFora[String(f.id)]; });
    }
    var vaos = (BE && BE.vaosDasParedes) ? BE.vaosDasParedes(estMed, avaliarFam) : {};
    /* P1-D: o registro resolve o modelo UMA vez (o mesmo resolver da tela de Propriedades e do IFC) */
    var BP = dep("BimParam", "./bimparam.js"), reg = null;
    if (BP && BP.resolver) reg = BP.resolver(estMed, { avaliarFam: typeof avaliarFam === "function" ? avaliarFam : null, categoriaFam: opcoes && opcoes.categoriaFam, niveis: opcoes && opcoes.niveis });
    function pecaDe(id) { return reg && reg.porId ? reg.porId[String(id)] || null : null; }
    var elementos = [], todas = [], geral = agregador(opcoes), pesoKg = 0, comPeso = 0, semPeso = 0, ETP = "outros";   /* ETP: a etapa (disciplina) do bloco que está somando; ver ETAPAS */
    function somar(elId, rotulo, r) {
      /* fora do escopo: na peça com uma linha "fora-escopo" sai SÓ o marcador genérico "sem código" (o da família/peça sem composição — o motivo
         do escopo já está dito). ⚠ 04/12/2026 (revisão do Codex, alto): antes TODAS as linhas eram trocadas pela fora-escopo — um serviço de uma
         parede marcado fora do escopo levava junto os serviços VÁLIDOS dela, e eles sumiam do total. Agora as linhas "ok" (e as pendentes/unidade,
         que são problema de verdade) ficam; o resumo e o peso ficam quando sobra linha válida. */
      if (r && r.linhas && r.linhas.some(function (l) { return l.status === "fora-escopo"; })) {
        var fic = r.linhas.filter(function (l) { return l.status !== "sem-codigo"; }), valida = fic.some(function (l) { return l.status === "ok"; });
        r = { linhas: fic, resumo: valida ? resumir(fic, opcoes) : null, peso: valida ? r.peso : false };
      }
      elementos.push({ id: elId, etapa: ETP, rotulo: rotulo, linhas: r.linhas, resumo: r.resumo, peso: r.peso });
      /* peso === false: a peça não entra na conta de peso (tubo, conexão — B5) */
      if (r.peso && r.peso.ok) { pesoKg += r.peso.kg; comPeso++; } else if (r.peso !== false) semPeso++;
      r.linhas.forEach(function (l) {
        todas.push(l); geral.soma(elId, l);
      });
    }
    /* peça do editor SEM serviço entra como "sem código" — some do total, mas
       aparece na lista: modelo com 12 paredes e orçamento com 9 tem de se ver */
    var NOME_EL = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", forro: "Forro", rampa: "Rampa", telhado: "Telhado", borda: "Borda do telhado", fundacao: "Fundação" };   /* P9: rampa */   /* escada e guarda-corpo: modelador B2; forro: P2 */
    function semServico(el, tipo) {
      var nm = (NOME_EL[tipo] || "Cobertura") + " sem composição";
      return { linhas: [{ codigo: "", descricao: nm, unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["dê uma composição à peça em Propriedades › Orçamento"], horas: [], servico: "principal" }],
               resumo: null, peso: tipo === "forro" ? false : { ok: false, kg: null, motivo: "sem serviço (dê um código à peça)" } };
    }
    /* ⚠ 25/10/2026: a PEÇA da estrutura do telhado (o "Estrutura do telhado" gera terças, vigas e pontaletes com c.cob.telhado) entra
       pela composição do TELHADO quando ele está orçado — trama de terças e pontaletes da SINAPI são por m² de telhado (92543,
       100382: a 100382 já traz as vigas 6×16 e 6×12 do pontaleteamento). Antes cada peça saía "sem composição" em "Fora do
       orçamento" (projeto exemplo: 76 peças) com a estrutura já paga pelo telhado. Telhado SEM serviço: as peças seguem aparecendo. */
    var telOrc = {}; arr(estado && estado.telhados).forEach(function (t) { if (t && t.id != null && arr(t.servicos).length) telOrc[String(t.id)] = 1; });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!arr(c.servicos).length && c.cob && c.cob.telhado != null && telOrc[String(c.cob.telhado)]) return;
      ETP = etapaCaixa(c);
      if (!arr(c.servicos).length) { somar(c.id, (c.tipo || "elemento") + " " + c.id, semServico(c, c.tipo)); return; }
      somar(c.id, (c.tipo || "elemento") + " " + c.id, daElemento(c, vaos[c.id] ? vaos[c.id].areaVaos : 0, base, opcoes, pecaDe(c.id)));
    });
    ETP = "acabamento";
    /* P4 — PINTAR FACE (js/bimpintar.js): cada região pintada (material por face,
       faixa do barrado) é uma linha em m² pela ÁREA DELA — líquida dos vãos, dos
       encostos e do que a peça unida tirou. Sem composição: "sem composição"
       com os m² (aparece em Fora do orçamento, nunca some). Mesmas três regras. */
    var BPt = dep("BimPintar", "./bimpintar.js");
    /* "A ORÇAR" do catálogo do Pintar (js/bimpintarcat.js): regra RA 100 % orçado, incerto = o MAIOR preço público, marcado PROVISÓRIO.
       A referência é a composição de maior preço (em m²) da mesma classe do mapa SINAPI — revestimento_parede para revestimento,
       pintura_parede para tinta — na base carregada. Sem base ou sem classe: segue "sem composição" (nunca se chuta código). */
    var refClasse = {};
    function maiorDaClasse(classe) {
      if (refClasse.hasOwnProperty(classe)) return refClasse[classe];
      var SM = dep("SinapiMapa", "./sinapimapa.js"), melhor = null;
      if (SM && SM.porClasse && SM.porClasse[classe] && base && typeof base.obter === "function") {
        SM.porClasse[classe].forEach(function (cod) {
          var c = base.obter(cod); if (!c || !mesmaUnidade(c.unidade, "m2")) return;
          var cu = num(c.custoUnitario, num(c.custoMO) + num(c.custoMAT) + num(c.custoEQ));
          if (cu > 0 && (!melhor || cu > melhor.cu)) melhor = { codigo: cod, cu: cu };
        });
      }
      return (refClasse[classe] = melhor);
    }
    if (BPt && BPt.servicosOrc) BPt.servicosOrc(estado, vaos).forEach(function (s) {
      var l, ref = !s.codigo && s.aOrcar ? maiorDaClasse(s.servicoTipo === "Pintura" ? "pintura_parede" : "revestimento_parede") : null;
      if (ref) {
        l = arredLinha(orcar({ id: s.id, codigo: ref.codigo, unidade: s.unidade, quantidade: s.quantidade, rotulo: s.rotulo }, base, opcoes)); l.codigoOrigem = "pintura-referencia";
        l.provisorio = { motivo: "PROVISÓRIO — composição de referência " + ref.codigo + " (maior preço público da classe); cotar o material " + s.material };
        (l.avisos = l.avisos || []).push(l.provisorio.motivo);
      }
      else if (s.codigo) { l = arredLinha(orcar({ id: s.id, codigo: s.codigo, unidade: s.unidade, quantidade: s.quantidade, rotulo: s.rotulo }, base, opcoes)); l.codigoOrigem = "pintura"; }
      else l = { codigo: "", descricao: (s.servicoTipo || "Pintura") + " \"" + s.material + "\" sem composição", unidade: "", unidadeQto: s.unidade, quantidade: r4(s.quantidade), status: "sem-codigo", horas: [], servico: s.id,
                 avisos: [s.aOrcar ? "a orçar: o sistema ainda não tem composição própria para este acabamento — informe o código na barra de opções do Pintar ou oriente pela regra do orçamento (maior preço público, marcado provisório)"
                                   : "escolha a composição na barra de opções do Pintar (ou pinte de novo a face com o código)"] };
      l.medida = "pintura"; l.face = s.face; l.regiao = s.regiao; l.material = s.material;
      if (s.aOrcar) l.aOrcar = true;   /* catálogo do Pintar (js/bimpintarcat.js): sem composição conhecida; o orçamento trata pela regra do sistema */
      if (s.servicoTipo) l.servicoTipo = s.servicoTipo;
      if (s.premissa) { l.premissa = s.premissa; (l.avisos = l.avisos || []).push("Premissa: " + s.premissa); }   /* pilar: a área exposta diz de onde veio */
      somar(s.id, s.rotulo, { linhas: [l], resumo: null, peso: false });
    });
    /* EMBREVE — GRAUTE E ARMADURA (js/bimgraute.js): cada parede de alvenaria
       estrutural grauteada dá o graute (m³ = pontos × furos × área do furo ×
       altura) e o aço vertical (kg, com o transpasse). Código: o da parede ou a
       tabela SINAPI do motor pelo fgk/bitola; sem composição = PENDENTE com a
       quantidade (nunca a parecida). Mesmas três regras. */
    ETP = "paredes";
    var BGr = dep("BimGraute", "./bimgraute.js");
    if (BGr && BGr.servicosOrc) BGr.servicosOrc(estado, vaos).forEach(function (s) {
      var l;
      if (s.codigo) { l = arredLinha(orcar({ id: s.id, codigo: s.codigo, unidade: s.unidade, quantidade: s.quantidade, descricao: s.descricao, rotulo: s.rotulo }, base, opcoes)); l.codigoOrigem = s.origemCodigo === "projeto" ? "projeto" : "graute"; }
      else l = { codigo: "", descricao: s.rotulo, unidade: "", unidadeQto: s.unidade, quantidade: r4(s.quantidade), status: "pendente", avisos: [s.motivo], horas: [], servico: s.id };
      l.medida = s.medida;
      somar(s.id, s.rotulo, { linhas: [l], resumo: null, peso: false });
    });
    ETP = "cobertura";
    arr(estado && estado.coberturas).forEach(function (c) {
      if (!arr(c.servicos).length) { somar(c.id, "cobertura " + c.id, semServico(c, "cobertura")); return; }
      somar(c.id, "cobertura " + c.id, daElemento(c, 0, base, opcoes, pecaDe(c.id)));
    });
    ETP = "acabamento";
    /* P2 integração — FORRO (js/bimforro.js): uma peça como as outras; a
       quantidade sai do REGISTRO (Área = placa, Área bruta, Perímetro =
       tabica/negativo, Volume). Forro sem contorno (ok:false) com serviço =
       PENDENTE com o motivo, nunca zero calado; sem serviço, "sem composição". */
    arr(estado && estado.forros).forEach(function (f) {
      if (!f || f.id == null) return;
      var rot = "forro " + (txt(f.tipoForro && f.tipoForro.rotulo) || "") + " " + f.id;
      if (!arr(f.servicos).length) { somar(f.id, rot, semServico(f, "forro")); return; }
      if (f.ok === false) {
        var mot = "forro sem contorno (" + (arr(f.avisos)[0] || "região não fechada") + "): sem quantidade — pendente";
        somar(f.id, rot, { linhas: (BE && BE.limparServicos ? BE.limparServicos(f.servicos) : []).map(function (s, i) {
          return { codigo: s.codigo, descricao: "Forro " + f.id, unidade: "", unidadeQto: (BE.MEDIDAS_ORC || {})[s.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + i, medida: s.medida, avisos: [mot] };
        }), resumo: null, peso: false });
        return;
      }
      var rF = daElemento(f, 0, base, opcoes, pecaDe(f.id)); rF.peso = false;   /* forro não entra na conta de peso da estrutura */
      somar(f.id, rot, rF);
    });
    ETP = "infra";
    /* P11 — TERRENO (js/bimterreno.js). A PLATAFORMA orça o CORTE e o ATERRO
       (Corte e Preenchimento do registro, m³ — o método está no js/bimterreno.js).
       Plataforma SEM composição: as duas linhas saem PENDENTES com a
       quantidade (o volume aparece no Orçamento do modelo; a composição de
       movimento de terra o usuário escolhe — nunca se inventa); plataforma
       sem terreno embaixo, pendente com o motivo. Topossólido, sub-região,
       divisa e componente entram só quando têm serviço (limpeza de terreno,
       grama, muro de divisa…), pelas medidas do registro. */
    var T11 = estado && estado.terreno;
    /* TERRAPLENAGEM etapa 2 (js/infterraplenagem.js, js/infterrabruckner.js): o que o talude e o transporte acrescentam. Cada linha sai PENDENTE com a
       quantidade (e a chave estável do transporte): a composição quem escolhe é o orçamentista, em Propriedades da plataforma › Orçamento — nunca se
       escolhe código aqui. Linha que o usuário já cobriu com um serviço (medida igual) não repete. */
    function fmtBR(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
    function linhasTerraExtra(pl) {
      var out = [], cobre = function (m) { return arr(pl.servicos).some(function (s) { return s && s.medida === m; }); };
      function add(medida, desc, un, q, avisos, chave) {
        if (!(q > 0) || cobre(medida)) return;
        var l = { codigo: "", descricao: desc, unidade: "", unidadeQto: un, quantidade: r4(q), status: "pendente", avisos: avisos, horas: [], servico: medida, medida: medida };
        if (chave) l.chave = chave;
        out.push(l);
      }
      var esc = "escolha a composição em Propriedades da plataforma › Orçamento (candidatos da base SINAPI carregada) — sem composição, pendente";
      if (pl.areaTalude != null) {
        add("areaTalude", "Terraplenagem: proteção do talude (área)", "m2", num(pl.areaTalude, 0), ["área de talude medida pela malha (m²); " + esc]);
        add("areaLimpeza", "Terraplenagem: limpeza do terreno (área dentro do pé do talude)", "m2", num(pl.areaLimpeza, 0), [esc]);
        if (pl.vegetal && num(pl.vegetal.volume, 0) > 0) add("vegetal", "Terraplenagem: camada vegetal removida (" + fmtBR(num(pl.vegetal.espessura, 0), 2) + " m de espessura)", "m3", num(pl.vegetal.volume, 0), ["a base SINAPI não tem composição de camada vegetal em m³ (a de limpeza é em m²): sem candidato, pendente"]);
      }
      var tr = pl.transporte;
      if (tr && tr.quantidade > 0 && tr.chave) {
        var med = tr.unidade === "m3" ? "transporteVol" : "transporteMomento", dm = fmtBR(tr.dmt_m, 2);
        var av = ["DMT " + dm + " m pelos centros de massa (método declarado no memorial); faixa: " + tr.faixaRotulo + (tr.unidade === "m3" ? "" : "; quantidade = m³ × km (" + fmtBR(tr.volume, 3) + " m³ × " + fmtBR(tr.dmt_m / 1000, 4) + " km)"),
                  "chave estável: escav_carga_transp, dmt_m = " + dm + ", faixa = " + tr.faixa, esc,
                  "cuidado com a duplicidade: se a composição de escavação do corte já inclui carga e transporte até essa DMT, esta linha não se soma a ela"];
        add(med, "Terraplenagem: transporte do corte aos aterros (DMT " + dm + " m)", tr.unidade, tr.quantidade, av, tr.chave);
      }
      if (tr && tr.botaFora > 1e-6) {
        var dB = tr.botaForaDmt_m;
        add("botaFora", "Terraplenagem: bota-fora (sobra de corte)", "m3", tr.botaFora, [dB == null ? "DMT até o bota-fora NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + fmtBR(dB, 0) + " m — escolha a composição de transporte dessa faixa", esc]);
      }
      if (tr && tr.emprestimo > 1e-6) {
        var dE = tr.emprestimoDmt_m;
        add("emprestimo", "Terraplenagem: empréstimo (aterro a complementar de jazida)", "m3", tr.emprestimo, [dE == null ? "DMT até a jazida NÃO informada (campo da plataforma): o transporte dessa parcela fica pendente" : "DMT informada: " + fmtBR(dE, 0) + " m — escolha a composição de transporte dessa faixa", esc]);
      }
      return out;
    }
    if (T11) {
      arr(T11.plataformas).forEach(function (pl) {
        if (!pl || pl.id == null) return;
        var rotP = "plataforma " + (txt(pl.nome) || pl.id);
        if (!arr(pl.servicos).length || pl.ok === false) {
          var ls = [];
          [["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (k) {
            var q = num(pl[k[0]], 0);
            var mot = pl.ok === false ? "plataforma sem terreno medido embaixo (" + (arr(pl.avisos)[0] || "sem topossólido") + "): sem quantidade — pendente"
              : "escolha a composição de " + k[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente";
            if (pl.ok !== false && !(q > 0)) return;
            ls.push({ codigo: "", descricao: k[1], unidade: "", unidadeQto: "m3", quantidade: r4(q), status: "pendente", avisos: [mot], horas: [], servico: k[0], medida: k[0] });
          });
          if (pl.ok !== false) linhasTerraExtra(pl).forEach(function (l) { ls.push(l); });
          if (ls.length) somar(pl.id, rotP, { linhas: ls, resumo: null, peso: false });
          return;
        }
        var rP = daElemento(pl, 0, base, opcoes, pecaDe(pl.id)); rP.peso = false;
        /* o volume (corte ou aterro) que nenhum serviço cobre segue PENDENTE com a quantidade — não some */
        [["corte", "Terraplenagem: corte (escavação)", "escavação"], ["aterro", "Terraplenagem: aterro (preenchimento)", "aterro"]].forEach(function (k) {
          var q = num(pl[k[0]], 0);
          if (!(q > 0) || arr(pl.servicos).some(function (s) { return s && s.medida === k[0]; })) return;
          rP.linhas.push({ codigo: "", descricao: k[1], unidade: "", unidadeQto: "m3", quantidade: r4(q), status: "pendente", horas: [], servico: k[0], medida: k[0],
                           avisos: ["escolha a composição de " + k[2] + " em Propriedades da plataforma › Orçamento (SINAPI, movimento de terra) — sem composição, pendente"] });
        });
        linhasTerraExtra(pl).forEach(function (l) { rP.linhas.push(l); });
        somar(pl.id, rotP, rP);
      });
      [].concat(arr(T11.topos), arr(T11.subregioes), arr(T11.divisas), arr(T11.componentes)).forEach(function (e) {
        if (!e || e.id == null || !arr(e.servicos).length) return;
        var rE = daElemento(e, 0, base, opcoes, pecaDe(e.id)); rE.peso = false;
        somar(e.id, (txt(e.nome) || e.tipo) + " " + e.id, rE);
      });
    }
    /* INF-4 VIAS (js/infviaops.js): o corredor, a interseção (esquina somada) e as famílias da via entram como linhas PENDENTES com a quantidade e a chave
       estável (InfViaOrc); os candidatos vêm da base SINAPI carregada (só filtram) — a composição quem escolhe é o orçamentista, nunca se escolhe código aqui.
       O estado do replay leva `infVias.ops` (não enumerável); sem ops de via, nada muda. */
    var IVO = dep("InfViaOps", "./infviaops.js"), ivEst = (estado && estado.infVias) ? estado : (estTodo && estTodo.infVias ? estTodo : null);
    if (IVO && ivEst) {
      var lvia = [];
      try {
        var ANV = (typeof window !== "undefined" && window.Analitico) || null, baseV = ANV && ANV.carregado && ANV._porCodigo ? Object.keys(ANV._porCodigo).map(function (k) { return ANV._porCodigo[k]; }) : null;
        lvia = IVO.linhasOrcDe({ infVias: ivEst.infVias, terreno: estado.terreno || (estTodo && estTodo.terreno) }, baseV);
      } catch (eV) { lvia = []; }
      if (lvia.length) somar("infvias", "vias (corredores, interseções e famílias)", { linhas: lvia.map(function (l) { l.horas = []; return l; }), resumo: null, peso: false });
    }
    /* CERCAS (js/infcerca.js): uma linha PENDENTE por cerca (comprimento em planta) com os candidatos SINAPI de cerca de madeira; nunca se escolhe código aqui. */
    var ICE = dep("InfCerca", "./infcerca.js"), cercasE = (estado && estado.cercas) ? estado.cercas : (estTodo && estTodo.cercas ? estTodo.cercas : null);
    if (ICE && ICE.linhasOrc && cercasE && cercasE.length) {
      var lce = [];
      try {
        var ANC = (typeof window !== "undefined" && window.Analitico) || null, baseC = ANC && ANC.carregado && ANC._porCodigo ? Object.keys(ANC._porCodigo).map(function (k) { return ANC._porCodigo[k]; }) : null;
        lce = ICE.linhasOrc(cercasE, baseC);
      } catch (eC) { lce = []; }
      if (lce.length) somar("infcercas", "cercas", { linhas: lce.map(function (l) { l.horas = []; return l; }), resumo: null, peso: false });
    }
    /* BUEIROS (js/infbueiro.js, INF-13): linhas PENDENTES (tubo, concreto e fôrma das bocas, berço, escavação, reaterro) com os candidatos SINAPI da base carregada; nunca se escolhe código aqui. */
    var IBU = dep("InfBueiro", "./infbueiro.js"), bueirosE = (estado && estado.bueiros) ? estado.bueiros : (estTodo && estTodo.bueiros ? estTodo.bueiros : null);
    if (IBU && IBU.linhasOrc && bueirosE && bueirosE.length) {
      var lbu = [];
      try {
        var ANB = (typeof window !== "undefined" && window.Analitico) || null, baseB = ANB && ANB.carregado && ANB._porCodigo ? Object.keys(ANB._porCodigo).map(function (k) { return ANB._porCodigo[k]; }) : null;
        lbu = IBU.linhasOrc(bueirosE, baseB);
      } catch (eB) { lbu = []; }
      if (lbu.length) somar("infbueiros", "bueiros", { linhas: lbu.map(function (l) { l.horas = []; return l; }), resumo: null, peso: false });
    }
    /* ILUMINAÇÃO VIÁRIA e SINALIZAÇÃO (js/infilum.js, js/infsinal.js; INF-11 e INF-12): linhas PENDENTES com os candidatos SINAPI da base carregada; nunca se escolhe código aqui. As ops ficam em estado.infIlum.ops / estado.infSinal.ops (não enumeráveis). */
    [["InfIlum", "./infilum.js", "infIlum", "infilum"], ["InfSinal", "./infsinal.js", "infSinal", "infsinal"]].forEach(function (par) {
      var MOD = dep(par[0], par[1]), est0 = (estado && estado[par[2]]) ? estado : (estTodo && estTodo[par[2]] ? estTodo : null), lin = [];
      if (!MOD || !MOD.linhasOrcDe || !est0) return;
      try {
        var ANX = (typeof window !== "undefined" && window.Analitico) || null, baseX = ANX && ANX.carregado && ANX._porCodigo ? Object.keys(ANX._porCodigo).map(function (k) { return ANX._porCodigo[k]; }) : null;
        lin = MOD.linhasOrcDe(est0, baseX);
      } catch (eX) { lin = []; }
      if (lin.length) somar(par[3], par[3] === "infilum" ? "iluminação viária" : "sinalização viária", { linhas: lin.map(function (l) { l.horas = []; return l; }), resumo: null, peso: false });
    });
    /* P3 — TELHADO, BORDAS e FUNDAÇÃO (js/bimtelhado.js, js/bimfundacao.js):
       peças como as outras, a quantidade sai do REGISTRO. Peça que não fechou
       (ok:false) com serviço = PENDENTE com o motivo, nunca zero calado; sem
       serviço, "sem composição". Telhado e borda não entram no peso da estrutura. */
    [["telhados", "telhado"], ["bordas", "borda"], ["fundacoes", "fundacao"]].forEach(function (par) {
      arr(estado && estado[par[0]]).forEach(function (e3) {
        if (!e3 || e3.id == null) return;
        ETP = ET_TIPO[par[1]];
        var rot = NOME_EL[par[1]].toLowerCase() + " " + e3.id;
        if (!arr(e3.servicos).length) {
          var s3 = semServico(e3, par[1]); if (par[1] !== "fundacao") s3.peso = false;
          /* TESTEIRA DO CONJUNTO (telhado paramétrico): sem composição na base, mas a lista de fora mostra a PEÇA, a quantidade e o motivo (antes: "Borda do telhado sem composição", quantidade 0) */
          if (par[1] === "borda" && e3.tipoBorda === "testeira" && e3.ok && num(e3.comprimento, 0) > 0 && arr(estado && estado.telhados).some(function (tx) { return tx && String(tx.id) === String(e3.telhado) && tx.conjunto; })) {
            s3.linhas[0].descricao = "Testeira do conjunto (" + String(Math.round(num(e3.alturaEf, 0) * 1000) / 10).replace(".", ",") + " cm de altura) sem composição";
            s3.linhas[0].unidadeQto = "m"; s3.linhas[0].quantidade = num(e3.comprimento, 0); s3.linhas[0].medida = "comprimento";
            s3.linhas[0].avisos = ["FORA do total: não há composição para a testeira (o 100327 é rufo de corte de 33 cm e a testeira tem a altura acima mais as dobras, desenvolvimento não conferido); a quantidade está aqui para o orçamentista compor"];
          }
          somar(e3.id, rot, s3); return;
        }
        if (e3.ok === false) {
          var mot3 = NOME_EL[par[1]].toLowerCase() + " sem geometria (" + (arr(e3.avisos)[0] || "confira as Propriedades") + "): sem quantidade — pendente";
          somar(e3.id, rot, { linhas: (BE && BE.limparServicos ? BE.limparServicos(e3.servicos) : []).map(function (s, i) {
            return { codigo: s.codigo, descricao: NOME_EL[par[1]] + " " + e3.id, unidade: "", unidadeQto: (BE.MEDIDAS_ORC || {})[s.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "s" + i, medida: s.medida, avisos: [mot3] };
          }), resumo: null, peso: false });
          return;
        }
        var r3 = daElemento(e3, 0, base, opcoes, pecaDe(e3.id)); if (par[1] !== "fundacao") r3.peso = false;
        /* fundação sem a TAXA de aço: o aço não tem quantidade — pendente com o que fazer (nunca zero calado, nem "medida que não existe") */
        if (par[1] === "fundacao") r3.linhas.forEach(function (l) {
          if ((l.medida === "aco" || l.medida === "acoEstacas") && l.status === "unidade") { l.status = "pendente"; l.avisos = ["informe a taxa de aço (kg/m³) " + (l.medida === "aco" ? "da fundação" : "das estacas") + " em Propriedades — sem ela o aço não tem quantidade"]; }
        });
        somar(e3.id, rot, r3);
      });
    });
    /* VOLUME LIVRE (B4): orça como a peça do editor — as medidas vêm da malha
       (BimEdit.medidasDe lê `medidas`); sem serviço, "sem composição" na lista */
    arr(estado && estado.volumes).forEach(function (v) {
      var rot = "volume " + (v.categoria || "") + " " + v.id; ETP = ET_TIPO[v.categoria] || "outros";
      if (!arr(v.servicos).length) { var s0 = semServico(v, "volume"); s0.linhas[0].descricao = "Volume (" + (v.categoria || "genérico") + ") sem composição"; somar(v.id, rot, s0); return; }
      somar(v.id, rot, daElemento(v, 0, base, opcoes));
    });
    var BIp12 = dep("BimInst", "./biminst.js");
    arr(estado && estado.familias).forEach(function (f) {
      var av = typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst) : null;
      /* P12: dispositivo MEP (tomada, interruptor, luminária, quadro — família com `mep`) sem serviço
         próprio é orçado pelo js/biminst.js com o código do MAPA (bloco INSTALAÇÕES abaixo): não conta duas vezes */
      if (av && BIp12 && BIp12.familiaMep && BIp12.familiaMep(av, f)) return;
      ETP = etapaFamilia(f.famId, (av && av.categoria) || (opcoes && (opcoes.categoriaFam || opcoes.categoriaFamFases) ? (opcoes.categoriaFam || opcoes.categoriaFamFases)(f.famId) : ""));
      if (!av) {
        somar(f.id, "família " + f.famId, { linhas: [{ codigo: "", descricao: "família \"" + f.famId + "\" não está na biblioteca deste aparelho", unidade: "", unidadeQto: "", quantidade: 0, status: "sem-codigo", avisos: ["família não carregada"], horas: [], servico: "principal" }], resumo: null, peso: { ok: false, kg: null, motivo: "família não carregada" } });
        return;
      }
      var rM = opcoes && opcoes.marmoraria ? daMarmoraria(f, av, opcoes.marmoraria, opcoes) : null;
      if (rM) { somar(f.id, rM.rotulo, rM); return; }
      somar(f.id, (av.quantitativo && av.quantitativo.descricao) || f.famId, daFamilia(av, base, opcoes, f.servicos, pecaDe(f.id)));
    });
    /* P2-C: ACABAMENTO POR AMBIENTE (js/bimacabamento.js) — piso, contrapiso,
       rodapé, revestimento/pintura de parede e teto, pelas quantidades da
       fronteira do ambiente. Ambiente sem acabamento escolhido não entra
       (ambiente não é peça que precise de composição). */
    ETP = "acabamento";
    var BA = dep("BimAcabamento", "./bimacabamento.js"), ambs = arr(estado && estado.ambientes);
    if (BA && ambs.length) {
      /* P10: o acabamento do ambiente mede as paredes de TODAS as fases (pintar a parede existente é serviço de reforma) */
      var QA = BA.quantidades(estMed, { avaliarFam: typeof avaliarFam === "function" ? avaliarFam : null, vaos: vaos, forroDe: opcoes && opcoes.forroDe, niveis: opcoes && opcoes.niveis });
      ambs.forEach(function (a) {
        if (!a || a.id == null) return;
        var r = daAmbiente(a, QA.porId[String(a.id)], base, opcoes, pecaDe(a.id));
        if (r.linhas.length) somar(a.id, "ambiente " + (txt(a.nome) || "Ambiente") + (a.calc && a.calc.numeroAuto && !a.numero ? " " + a.calc.numeroAuto : (a.numero ? " " + a.numero : "")), r);
      });
    }
    /* INSTALAÇÕES (B5, js/biminst.js): cada tubo, conexão e peça chega com a
       composição da tabela do mapa — ou PENDENTE com o motivo (sem chave na
       tabela nunca vira "a parecida"). A quantidade é a da geometria. */
    var BI = dep("BimInst", "./biminst.js");
    if (BI && BI.servicosOrc && estado && estado.instalacoes) BI.servicosOrc(estado, avaliarFam).forEach(function (s) {
      var l; ETP = etapaInst(s);
      var linhasS = null;
      if (s.codigo) { l = arredLinha(orcar({ id: s.id, codigo: s.codigo, unidade: s.unidade, quantidade: s.quantidade, descricao: s.descricao, rotulo: s.rotulo, semPrecoPendente: !!s.mercadoSemPrecoId }, base, opcoes)); l.codigoOrigem = "mapa";
        /* FRENTE 1g: insumo SINAPI (só material) + a MO da composição análoga — o aviso diz as duas coisas; sem análoga, a pendência fica NA linha */
        if (s.moDe) { linhasS = [l].concat(linhasMoComInsumos(s, base, opcoes)); (l.avisos = l.avisos || []).push(s.observacao); }
        else if (s.moFalta) (l.avisos = l.avisos || []).push(s.moFalta);
        /* série R no esgoto (26/12/2026): a composição é a de água pluvial — a linha DIZ que é análoga. Série normal DN 150 pela composição do subcoletor: a linha DIZ também */
        else if (/usada como análoga|usada a de esgoto:subcoletor /.test(txt(s.observacao))) (l.avisos = l.avisos || []).push(s.observacao);
        /* ⚠ FITA E DRIVER DA SANCA (18/12/2026, decisão do Rogério "usa referência de mercado"): a 105547 e a 105549 saem SEM PREÇO
           nas 27 UFs da SINAPI 06/2026 (semPrecoUF). O MATERIAL entra pela referência de mercado (o maior de ≥ 3 lojas, com data e URL;
           REF-MERC, nunca o código SINAPI com preço inventado) e a MÃO DE OBRA pela própria composição no analítico (linhaMoAnaloga) */
        if (l.semPrecoUF && s.mercadoSemPreco && num(s.mercadoSemPreco.valor) > 0) {
          var rmU = s.mercadoSemPreco, qU = r4(s.quantidade), vU = r2(num(rmU.valor) * qU);
          var lMat = { codigo: "REF-MERC:" + rmU.id, descricao: s.rotulo + " — material: " + rmU.texto, unidade: (rmU.unidade || "UN").toUpperCase(), unidadeQto: s.unidade, quantidade: qU, status: "ok", horas: [], servico: s.id,
                       unitario: r2(num(rmU.valor)), custo: { mo: 0, mat: vU, eq: 0, total: vU }, codigoOrigem: "mercado", referenciaMercado: rmU,
                       avisos: ["a composição SINAPI " + s.codigo + " não tem preço publicado nesta UF: o material pela " + rmU.texto + " — " + rmU.criterio + "; a mão de obra pela própria " + s.codigo + " (analítico)"] };
          /* a fonte é marcada PROVISÓRIA (iluminacao-fita-led.json: nenhuma loja confirma o perfil do insumo; preços lidos em busca) */
          lMat.provisorio = { motivo: rmU.provisorio && rmU.motivo ? rmU.motivo : "referência de mercado da fita/driver — conferir com o fornecedor" };
          if (!lMat.provisorio && num(rmU.nFontes, 0) === 1) lMat.provisorio = { motivo: "1 fonte — conferir" };
          linhasS = [lMat, arredLinha(linhaMoAnaloga({ id: s.id, rotulo: s.rotulo, unidade: s.unidade, quantidade: s.quantidade,
            moDe: { codigo: s.codigo, unidade: l.unidade, descricao: l.descricao, observacao: "a própria composição " + s.codigo + ", sem preço de material nesta UF" } }, base, opcoes))];
        }
        /* sem a tabela de mercado carregada (grupo "hidro" sob demanda): fica pendente e DIZ por quê — a tela do orçamento pede o grupo */
        else if (l.semPrecoUF) { l.faltaMercado = true; l.avisos.push("a referência de mercado do material (" + s.mercadoSemPrecoId + ") não está carregada — o orçamento a carrega sozinho; se não carregar, abra Instalações e recalcule"); } }
      else if (s.referenciaMercado && num(s.referenciaMercado.valor) > 0) {
        /* HIDRO (pendências finais, 18/10/2026 — só com o js/hidprecomercado.js, da prévia hidro): sem SINAPI, a REFERÊNCIA DE
           MERCADO — o maior preço público de varejo (regra RA: 100 % orçado, na incerteza o mais alto), com data e loja; nunca vira
           código SINAPI ("REF-MERC:"), só fornecimento (material), e o aviso diz isso */
        var rm = s.referenciaMercado, qm = r4(s.quantidade), vt = r2(num(rm.valor) * qm);
        l = { codigo: "REF-MERC:" + rm.id, descricao: s.rotulo + " — " + rm.texto, unidade: (rm.unidade || "UN").toUpperCase(), unidadeQto: s.unidade, quantidade: qm, status: "ok", horas: [], servico: s.id,
              unitario: r2(num(rm.valor)), custo: { mo: 0, mat: vt, eq: 0, total: vt }, codigoOrigem: "mercado", referenciaMercado: rm,
              avisos: ["sem composição SINAPI (" + s.motivo + "): " + rm.texto + " — " + rm.criterio] };
        if (rm.provisorio) l.provisorio = { motivo: rm.motivo || "provisório — cotar com o fornecedor" };   /* extintor do Hidro: o preço provisório da família inc-extintor vai MARCADO */
        /* FRENTE 1g: a referência de mercado de 1 só fonte entra, MARCADA "1 fonte — conferir" (vai ao orçamento como pendência de preço); + a MO da peça análoga */
        if (!l.provisorio && num(rm.nFontes, 0) === 1) l.provisorio = { motivo: "1 fonte — conferir" };
        if (s.moDe) linhasS = [l].concat(linhasMoComInsumos(s, base, opcoes)); else if (s.moFalta) l.avisos.push(s.moFalta);
      }
      else l = { codigo: "", descricao: s.rotulo, unidade: "", unidadeQto: s.unidade, quantidade: r4(s.quantidade), status: "pendente", avisos: [s.motivo], horas: [], servico: s.id };
      if (s.semPrecoBase) l.semPrecoBase = true;   /* cruzeta / junção dupla: vai ao orçamento SEM PREÇO (paraOrcamento) */
      somar(s.id, s.rotulo, { linhas: linhasS || [l], resumo: null, peso: false });
    });
    /* CIRCUITOS ELÉTRICOS (frente E2, js/elecircuitos.js): o que só o projeto dos circuitos sabe — cabo por seção (a cor vai no
       rótulo), disjuntores, DR e DPS. Eletroduto, caixa de passagem e quadro já vêm acima (instalações); dispositivo e caixa do ponto
       também — nada é cobrado duas vezes. Sem o projeto gravado no quadro, nada entra (o auditor dos circuitos acusa). */
    ETP = "ele_fiacao";
    var ECi = dep("EleCircuitos", "./elecircuitos.js");
    if (ECi && ECi.servicosOrc && estado) { var linhasEle = []; try { linhasEle = ECi.servicosOrc(estado, avaliarFam); } catch (eEle) { linhasEle = []; }
      linhasEle.forEach(function (s) {
        var l;
        if (s.codigo) { l = arredLinha(orcar({ id: s.id, codigo: s.codigo, unidade: s.unidade, quantidade: s.quantidade, rotulo: s.rotulo }, base, opcoes)); l.codigoOrigem = "eletrica"; if (s.observacao) (l.avisos = l.avisos || []).push(s.observacao);
          /* integração n23: o item fora da medida da SINAPI orçado pela composição de maior preço vai MARCADO provisório até o orçamento (pendenciasPreco) */
          if (s.provisorio || /provisório/.test(txt(s.observacao))) l.provisorio = { motivo: s.observacao || "provisório — cotar com o fornecedor" }; }
        else l = { codigo: "", descricao: s.rotulo, unidade: "", unidadeQto: s.unidade, quantidade: r4(s.quantidade), status: "pendente", avisos: [s.motivo], horas: [], servico: s.id };
        somar(s.id, s.rotulo, { linhas: [l], resumo: null, peso: false });
      });
    }
    /* P10 — DEMOLIÇÃO (js/bimfases.js): cada peça demolida na fase do orçamento vira o
       serviço de demolição do MAPA (código SINAPI conferido) ou do projeto, na medida do
       REGISTRO (a mesma da tela). Sem composição, ou sem a medida: PENDENTE com o motivo. */
    if (FX) {
      var catFx = opcoes && (opcoes.categoriaFamFases || opcoes.categoriaFam);
      FX.demolir.forEach(function (p) {
        var sv = BFa.servicoDemolicao(p, FX.mapa), rot = sv.rotulo || ("Demolição — " + p.rotulo), l, q = null;
        if (sv.codigo && sv.medida !== "un") {
          var pc = p.origem === "familia" && BP && BP.resolver && catFx ? BP.resolver({ caixas: [], coberturas: [], familias: [p.el] }, { avaliarFam: typeof avaliarFam === "function" ? avaliarFam : null, categoriaFam: catFx }).porId[String(p.id)] : pecaDe(p.id);
          q = pc && BP && BP.quantidade ? BP.quantidade(pc, sv.medida) : null;
        }
        if (!sv.codigo) l = { codigo: "", descricao: rot + " (" + p.rotulo + ")", unidade: "", unidadeQto: (BE && BE.MEDIDAS_ORC || {})[sv.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao", avisos: [sv.motivo] };
        else if (sv.medida !== "un" && !q) l = { codigo: sv.codigo, descricao: rot + " (" + p.rotulo + ")", unidade: "", unidadeQto: (BE && BE.MEDIDAS_ORC || {})[sv.medida] || "", quantidade: 0, status: "pendente", horas: [], servico: "demolicao",
                                                 avisos: ["a medida \"" + sv.medida + "\" não existe para " + p.rotulo + " no registro de parâmetros — pendente"] };
        else {
          l = arredLinha(orcar({ id: "demolicao", codigo: sv.codigo, unidade: q ? q.def.un : "un", quantidade: q ? (q.valorOrc != null ? q.valorOrc : q.valor) : 1, rotulo: rot }, base, opcoes));
          if (q) { l.param = q.def.id; l.paramNome = q.def.nome; }
        }
        l.bloco = "demolicao"; l.medida = sv.medida; l.codigoOrigem = sv.fonte || "mapa"; l.fase = FX.fase; l.statusFase = p.status;
        somar(p.id, rot + " — " + p.rotulo, { linhas: [l], resumo: resumir([l], opcoes), peso: false });
      });
      /* REFORMA (js/bimconstruirdemolir.js, 19/11/2026): com o projeto marcado como reforma, o piso de cada ambiente é "remover o piso existente + piso novo" — o piso novo
         já vem do acabamento do ambiente (bloco acima); aqui entra a REMOÇÃO, pela composição do mapa (cerâmica/madeira) ou PENDENTE com o motivo. Nunca código inventado. */
      var BCD = estTodo && estTodo.fases && estTodo.fases.reforma ? dep("BimConstruirDemolir", "./bimconstruirdemolir.js") : null;
      if (BCD) BCD.servicosOrc(estTodo, { avaliarFam: typeof avaliarFam === "function" ? avaliarFam : null, vaos: vaos, forroDe: opcoes && opcoes.forroDe, niveis: opcoes && opcoes.niveis }).forEach(function (s) {
        var lp;
        if (s.codigo) lp = arredLinha(orcar({ id: "demolicao", codigo: s.codigo, unidade: s.unidade, quantidade: s.quantidade, rotulo: s.rotulo }, base, opcoes));
        else lp = { codigo: "", descricao: s.rotulo, unidade: "", unidadeQto: s.unidade, quantidade: r4(s.quantidade), status: "pendente", horas: [], servico: "demolicao", avisos: [s.motivo] };
        lp.bloco = "demolicao"; lp.medida = "area"; lp.codigoOrigem = "mapa"; lp.fase = FX.fase; lp.statusFase = "existente";
        somar(s.id, s.rotulo, { linhas: [lp], resumo: resumir([lp], opcoes), peso: false });
      });
    }
    var porComposicao = geral.fechar();
    var ok = porComposicao.filter(function (g) { return g.status === "ok"; });
    var res = resumir(ok.map(function (g) { return { status: "ok", custo: g.custo, duracaoDias: g.duracaoDias, horas: g.horas }; }), opcoes);
    var saida = {
      porComposicao: porComposicao, elementos: elementos, resumo: res,
      peso: { kg: r2(pesoKg), comPeso: comPeso, semPeso: semPeso },
      pendencias: porComposicao.filter(function (g) { return g.status !== "ok" && g.status !== "fora-escopo"; }),
      /* fora do escopo da obra (decisão de escopo, com o motivo): não é pendência nem entra no total */
      foraEscopo: porComposicao.filter(function (g) { return g.status === "fora-escopo"; }),
      /* revisão A1: PENDÊNCIAS DE PREÇO — orçadas com valor provisório (o maior da categoria), a cotar com o fornecedor */
      pendenciasPreco: porComposicao.filter(function (g) { return g.status === "ok" && g.provisorio; })
    };
    /* P10: os três blocos da reforma (só quando o modelo usa fases) */
    if (FX) {
      var tot = function (b) { return r2(ok.filter(function (g) { return (g.bloco || "construcao") === b; }).reduce(function (s, g) { return s + g.custo.total; }, 0)); };
      saida.fases = { fase: FX.fase, lista: FX.lista, n: FX.n, avisos: FX.avisos,
                      construcao: tot("construcao"), demolicao: tot("demolicao"),
                      demolidos: FX.demolir.map(function (p) { return p.id; }),
                      existentes: FX.existentes.map(function (p) { return { id: p.id, rotulo: p.rotulo }; }),
                      fora: FX.fora.map(function (p) { return { id: p.id, rotulo: p.rotulo, status: p.status }; }) };
    }
    if (estTodo && estTodo.opcoesEscolha) saida.opcoes = estTodo.opcoesEscolha;   /* P10: a escolha de opções orçada */
    return saida;
  }

  /* --------------------------------------------------------------------
   * A BASE com o PREÇO VIGENTE: o analítico dá os insumos (horas, MO/MAT/EQ);
   * o preço é o da base sintética do orçamento, quando ela tem o código — é a
   * mesma régua do app (Analitico.quebra: a proporção do analítico aplicada
   * ao custo unitário real). Se os dois divergem, a linha leva o aviso.
   * ------------------------------------------------------------------ */
  function baseComPreco(analitico, sintetico, propria) {
    return {
      obter: function (cod) {
        var a = analitico && analitico.obter ? analitico.obter(cod) : null;
        /* COMPOSIÇÃO PRÓPRIA (PROP-…, ex.: o armário planejado PROP-MOB-90xx): a base PRÓPRIA do app tem os insumos e o preço dela */
        if (!a && propria && propria.obter && /^PROP-/i.test(String(cod))) { var pp = propria.obter(cod); if (pp) { var cp = {}; Object.keys(pp).forEach(function (k) { cp[k] = pp[k]; }); cp._precoFonte = "propria"; return cp; } }
        if (!a) {
          /* ⚠ 25/10/2026: o INSUMO SINAPI (não é composição) que o mapa das instalações usa de propósito — o prolongador da caixa
             sifonada 11735 (js/biminst.js PROLONGADOR_CS, "insumos conferidos"): só existe no sintético/no índice de insumos do
             analítico, e ficava "pendente" com o código certo. Vira linha de FORNECIMENTO (material) pelo preço oficial do insumo —
             código e preço da base, nada inventado; a mão de obra é a da peça onde ele entra (o ralo / a caixa sifonada). */
          var si = sintetico && sintetico.obter ? sintetico.obter(cod) : null, ins = null;
          if (si && /insumo/i.test(String(si.tipo || si.tipoItem || "")) && num(si.custoUnitario, 0) > 0) ins = { descricao: si.descricao, unidade: si.unidade, custoUnitario: num(si.custoUnitario, 0), categoria: si.categoria, origem: "sintético da UF" };
          else if (analitico && analitico.insumo) { var ia = analitico.insumo(cod); if (ia && num(ia.custoUnitario, 0) > 0) ins = { descricao: ia.descricao, unidade: ia.unidade, custoUnitario: num(ia.custoUnitario, 0), categoria: ia.categoria, origem: ia.origemPreco === "SP" ? "analítico (preço de SP atribuído pela CAIXA)" : "analítico" }; }
          if (!ins) return null;
          var catI = String(ins.categoria || "").toUpperCase(), cuI = ins.custoUnitario, moI = /M[ÃA]O/.test(catI) ? cuI : 0, eqI = /EQUIP/.test(catI) ? cuI : 0;
          return { codigo: String(cod), descricao: ins.descricao, unidade: ins.unidade, custoUnitario: cuI, custoMO: moI, custoMAT: moI || eqI ? 0 : cuI, custoEQ: eqI, insumos: [], tipoItem: "insumo",
                   _precoFonte: "insumo", _precoAviso: "insumo SINAPI " + cod + " (não é composição): só o fornecimento, pelo preço do insumo (" + ins.origem + ")" };
        }
        var s = sintetico && sintetico.obter ? sintetico.obter(cod) : null, cu = s ? num(s.custoUnitario, NaN) : NaN;
        /* ⚠ 18/12/2026 (revisão Codex, fita 105547 / driver 105549): a CAIXA publica a composição SEM PREÇO na UF (semPrecoUF)
           e os insumos dela vêm com preço zero no analítico — o analítico sozinho devolvia só a MÃO DE OBRA como se fosse o
           fornecimento e instalação (10 m de fita + 2 drivers = R$ 151,30 com R$ 0,00 de material, MG 06/2026). Composição
           sem preço na UF não se orça pelo analítico: a linha fica pendente para cotar o fornecimento (nunca R$ 0 de material). */
        if (!s && sintetico && typeof sintetico.obterSemPreco === "function" && sintetico.obterSemPreco(cod)) {
          var sp0 = {}; Object.keys(a).forEach(function (k) { sp0[k] = a[k]; }); sp0._semPrecoUF = true; return sp0;
        }
        if (!s || !isFinite(cu) || Math.abs(cu - num(a.custoUnitario)) < 0.005) return a;
        var t = num(a.custoMO) + num(a.custoMAT) + num(a.custoEQ), c = {};
        Object.keys(a).forEach(function (k) { c[k] = a[k]; });
        c.custoUnitario = cu;
        c.custoMO = t > 0 ? cu * num(a.custoMO) / t : 0; c.custoMAT = t > 0 ? cu * num(a.custoMAT) / t : cu; c.custoEQ = t > 0 ? cu * num(a.custoEQ) / t : 0;
        /* ⚠ DIFERENÇA DE CENTAVOS É A REGRA, NÃO A EXCEÇÃO: medido em 07/10/2026
           (MG 06/2026), 7.096 das 8.402 composições que estão nas duas bases
           diferem — 687,42 na sintética × 687,46 no analítico (arredondamento
           por insumo). Avisar em todas seria ruído que ensina a ignorar aviso;
           avisa quando passa de 0,5% (aí é base de outra competência/regime). */
        c._precoFonte = "sintetica";
        if (Math.abs(cu - num(a.custoUnitario)) > 0.005 * Math.max(Math.abs(cu), 0.01))
          c._precoAviso = "preço da base do orçamento (" + r2(cu) + ") difere do analítico (" + r2(a.custoUnitario) + ") em mais de 0,5%: MO/MAT/EQ na proporção do analítico — confira a competência das duas bases";
        return c;
      }
    };
  }

  /* --------------------------------------------------------------------
   * paraOrcamento — o que o botão "Enviar ao orçamento" lança: só as
   * composições ORÇADAS (o resto volta em `fora`, com o motivo, para a tela
   * mostrar antes de lançar — nada some calado).
   * ------------------------------------------------------------------ */
  function paraOrcamento(modelo, opts) {
    opts = opts || {};
    /* por disciplina: a MESMA conversão, etapa por etapa; cada item leva o nome da etapa dele */
    if (opts.porDisciplina) {
      var tudo = { nome: opts.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: [], fora: [], foraEscopo: [], etapas: [] };
      porDisciplina(modelo, opts.opcoes).forEach(function (e) {
        if (opts.disciplinas && opts.disciplinas.indexOf(e.disciplina) < 0) return;
        var p = paraOrcamento({ porComposicao: e.porComposicao }, {}); p.itens.forEach(function (it) { it.etapa = e.nome; });
        if (p.itens.length) tudo.etapas.push({ id: e.id, nome: e.nome, disciplina: e.disciplina, custo: e.custo, itens: p.itens.length });
        tudo.itens = tudo.itens.concat(p.itens); tudo.fora = tudo.fora.concat(p.fora); tudo.foraEscopo = tudo.foraEscopo.concat(p.foraEscopo);
      });
      return tudo;
    }
    var itens = [], fora = [], foraEscopo = [];
    arr(modelo && modelo.porComposicao).forEach(function (g) {
      if (g.status === "ok" && g.quantidade > 0) {
        var it = { codigo: g.codigo, descricao: g.descricao, unidade: g.unidade, quantidade: r4(g.quantidade), elementos: g.elementos.slice() };
        if (g.bloco === "demolicao") it.bloco = "demolicao";   /* P10: bloco */
        /* hidro (pendências finais): a referência de mercado vai como item PRÓPRIO com o preço e a fonte "MERCADO" (não é SINAPI) */
        if (/^REF-MERC:/.test(String(g.codigo)) && g.custo && g.quantidade > 0) it.mercado = { custoUnitario: r2(g.custo.total / g.quantidade), baseFonte: "MERCADO" };
        /* FRENTE 1g: a MO da peça análoga (só mão de obra) vai como item próprio, fonte "SINAPI-MO"; o material está no insumo/na referência de mercado */
        if (/^MO-ANAL:/.test(String(g.codigo)) && g.custo && g.quantidade > 0) it.mercado = { custoUnitario: r2(g.custo.total / g.quantidade), custoMO: r2(g.custo.mo / g.quantidade), baseFonte: "SINAPI-MO" };
        if (it.mercado && g.provisorio) it.mercado.provisorio = { motivo: g.provisorio.motivo };   /* revisão A1: vai marcado ao orçamento */
        /* bancada pela tabela da marmoraria: item próprio com o preço da tabela da empresa (nunca procurado na SINAPI) */
        if (/^MARM:/.test(String(g.codigo)) && g.custo && g.quantidade > 0) it.mercado = { custoUnitario: r2(g.custo.total / g.quantidade), baseFonte: "MARMORARIA" };
        if (g.estimativa) { it.estimativa = { motivo: g.estimativa }; it.descricao = txt(it.descricao) + " — " + g.estimativa; }   /* a marca vai NA LINHA */
        itens.push(it);
      }
      else if (g.semPrecoBase && g.status === "pendente" && g.quantidade > 0) {
        /* ⚠ sem código (nunca inventado) e sem preço: entra ZERADA, e o app já trata zero como lacuna (planilha em vermelho, proposta e
           apresentação bloqueadas). A descrição continua verdadeira depois que a pessoa informar o preço. */
        itens.push({ codigo: "", descricao: g.descricao + " (sem composição SINAPI)", unidade: g.unidade, quantidade: r4(g.quantidade), elementos: g.elementos.slice(),
                     semPreco: { motivo: (g.avisos || [])[0] || "sem composição SINAPI" } });
      }
      else if (g.status === "fora-escopo") foraEscopo.push({ codigo: g.codigo, descricao: g.descricao, status: g.status, quantidade: g.quantidade, motivo: (g.avisos || [])[0] || "fora do escopo da obra", elementos: g.elementos.slice() });
      else fora.push({ codigo: g.codigo, descricao: g.descricao, status: g.status, quantidade: g.quantidade, motivo: (g.avisos || [])[0] || (g.status === "ok" ? "quantidade zero" : g.status), elementos: g.elementos.slice() });
    });
    return { nome: opts.nomeEtapa || "Modelo BIM (orçamento pelo modelo)", itens: itens, fora: fora, foraEscopo: foraEscopo };
  }

  var OrcModelo = {
    VERSAO: 1,
    unidadeChave: unidadeChave, mesmaUnidade: mesmaUnidade, funcaoDe: funcaoDe, chaveFuncao: chaveFuncao,
    orcar: orcar, linhaMoAnaloga: linhaMoAnaloga, daFamilia: daFamilia, daMarmoraria: daMarmoraria, daElemento: daElemento, daAmbiente: daAmbiente, doModelo: doModelo, resumir: resumir,
    medidasDaCategoria: medidasDaCategoria, pecaRegistro: pecaRegistro,
    volumeSolido: volumeSolido, pesoSolidos: pesoSolidos, pesoPorDescricao: pesoPorDescricao,
    baseComPreco: baseComPreco, paraOrcamento: paraOrcamento, porDisciplina: porDisciplina, etapaFamilia: etapaFamilia, etapaInst: etapaInst, etapaServico: etapaServico
  };
  global.OrcModelo = OrcModelo;
  if (typeof module !== "undefined" && module.exports) module.exports = OrcModelo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
