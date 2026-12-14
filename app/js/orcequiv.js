/* =====================================================================
 * orcequiv.js — O MESMO SERVIÇO EM OUTRAS BASES (pesquisa de preço, motor)
 *
 * A pergunta: "este item da SINAPI, quanto custa na SICRO, na ORSE, na SEINFRA?".
 * O `orcbases.js` compara pelo CÓDIGO e só dentro da mesma família (o 100 da
 * SEINFRA não é o 100 da SINAPI). Aqui a ponte é outra: a DESCRIÇÃO + a UNIDADE.
 * Serve para a pesquisa de preços da Lei 14.133/2021 (art. 23: mais de uma
 * referência) e para escolher a base mais vantajosa — sempre como CONSULTA.
 *
 * ⚠ SÓ LEITURA. Nada aqui troca item, preço ou base do orçamento. Descrição
 *   parecida não é serviço igual: a pessoa confere a ficha antes de usar.
 * ⚠ UNIDADE IGUAL OU NADA (Util.unidadeChave). m² contra m³ com texto parecido
 *   seria a pior sugestão possível — preço por outra grandeza.
 * ⚠ OS NÚMEROS DA DESCRIÇÃO MANDAM. "Tubo PVC 50 mm" não é "Tubo PVC 100 mm",
 *   "e=8 cm" não é "e=10 cm". Todo número do item precisa estar no candidato,
 *   senão ele cai. O carimbo "AF_06/2014" da SINAPI sai antes (é data de
 *   aferição, não característica do serviço — sem isso nenhum item da SINAPI
 *   acharia par em base nenhuma).
 * ⚠ REPUBLICAÇÃO NÃO É REFERÊNCIA INDEPENDENTE. A ORSE (e outras) republicam
 *   composições da SINAPI com `fonteRef: "SINAPI"`. Para um item SINAPI isso
 *   devolveria a própria SINAPI com outro rótulo — "duas referências" que são
 *   uma. Candidato cuja fonteRef é a família do item é descartado.
 * ⚠ PREÇO ZERO NÃO É PREÇO. Candidato sem preço na base não entra na faixa.
 * Motor puro, ES5, Node-testável: tools/test-orcequiv.js.
 * ===================================================================== */
(function (global) {
  "use strict";

  function txt(v) { return v == null ? "" : String(v); }
  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function r2(v) { return Math.round(num(v) * 100) / 100; }

  function normalizar(s) {
    if (global.Util && Util.normalizar) return Util.normalizar(s);
    return txt(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
  }
  function unidadeChave(u) {
    if (global.Util && Util.unidadeChave) return Util.unidadeChave(u);
    return normalizar(u).replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, "");
  }
  function familia(f) {
    f = txt(f).toUpperCase();
    if (global.OrcBases && OrcBases.familia) return OrcBases.familia(f);
    return f === "SINAPI_DES" ? "SINAPI" : f;
  }

  /* palavras que não distinguem serviço (artigos, preposições, termos de catálogo) */
  var VAZIAS = {};
  ("a o as os e ou de da do das dos em na no nas nos com sem para por pelo pela ate sob sobre " +
   "inclusive incluso inclui exclusive tipo conforme projeto fornecimento execucao servico servicos " +
   "composicao representativa utilizado utilizada utilizando ref referencia unid un und").split(" ").forEach(function (w) { VAZIAS[w] = 1; });

  /* verbos que abrem a descrição sem dizer QUE serviço é */
  var GENERICOS = {};
  ("aplicacao execucao instalacao assentamento fornecimento demolicao remocao retirada montagem desmontagem " +
   "fabricacao preparo lancamento colocacao limpeza recuperacao reparo substituicao transporte carga " +
   "acrescimo regularizacao marcacao locacao escavacao reaterro").split(" ").forEach(function (w) { GENERICOS[w] = 1; });
  /* materiais que mudam o serviço: ferro fundido não é concreto, alumínio não é PVC */
  var MATERIAIS = {};
  ("pvc cpvc ppr pead concreto ferro aco cobre aluminio madeira ceramico ceramica poliester polietileno vidro inox " +
   "latao bronze galvanizado fibrocimento gesso granito marmore porcelanato borracha emborrachado").split(" ").forEach(function (w) { MATERIAIS[w] = 1; });

  /* números: "1,50" → "1.5"; "08" → "8". Mesma grandeza escrita de jeitos diferentes. */
  function numCanon(s) {
    var v = parseFloat(String(s).replace(",", "."));
    return isFinite(v) ? String(Math.round(v * 10000) / 10000) : "";
  }

  /* plural e singular viram a mesma palavra: tubos/tubo, conexoes/conexao, argamassas/argamassa */
  function radical(w) {
    if (w.length > 5 && /oes$/.test(w)) return w.slice(0, -3) + "ao";
    if (w.length > 5 && /aes$/.test(w)) return w.slice(0, -3) + "ao";
    if (w.length > 4 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  /* Decompõe a descrição em { palavras:[...], numeros:[...] } (sem repetição). */
  function decompor(desc) {
    var s = normalizar(desc);
    /* ⚠ carimbo de aferição da SINAPI e afins: "af_06/2014", "af_12/2015_p", "(af_03/2024)" */
    s = s.replace(/\baf[_\s]*\d{1,2}\/\d{2,4}(_p)?\b/g, " ");
    /* ⚠ polegada fracionária é UM número: "2 1/2" = 2.5 e "1/2" = 0.5. Lido como 2, 1 e 2
       soltos, a luva 3" x 2 1/2" casava com a de 3" x 1 1/2" (os "números" batiam). */
    s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, function (m, a, b, c) { return " " + (Number(a) + Number(b) / Number(c)) + " "; });
    s = s.replace(/(\d+)\/(\d+)/g, function (m, b, c) { return Number(c) ? " " + (Number(b) / Number(c)) + " " : " "; });
    var nums = {}, ns = [];
    (s.match(/\d+(?:[.,]\d+)?/g) || []).forEach(function (n) {
      var c = numCanon(n);
      if (c && !nums[c]) { nums[c] = 1; ns.push(c); }
    });
    var pal = {}, ps = [];
    s.replace(/\d+(?:[.,]\d+)?/g, " ").split(/[^a-z]+/).forEach(function (w) {
      if (w.length < 3 || VAZIAS[w]) return;
      w = radical(w);
      if (pal[w]) return;
      pal[w] = 1; ps.push(w);
    });
    /* `nucleo` = a primeira palavra que sobra: o OBJETO do serviço (piso, tubo, luva…).
       É ela que impede "Fresagem de piso" de virar par de "Piso podotátil". Quando a
       primeira é um verbo genérico ("aplicacao", "assentamento"), o objeto é a seguinte:
       sem isso "Aplicação de massa acrílica" casava com "Aplicação de liquibrilho". */
    var nuc = ps[0] || "", obj = (GENERICOS[nuc] && ps[1]) ? ps[1] : "";
    var mats = ps.filter(function (w) { return MATERIAIS[w]; });
    return { palavras: ps, numeros: ns, nucleo: nuc, objeto: obj, materiais: mats };
  }

  /* Nota de semelhança 0..1, ou -1 quando um número do item falta no candidato. */
  function nota(a, b) {
    if (!a.palavras.length || !b.palavras.length) return -1;
    var setA = {}, setB = {}, comum = 0, i;
    for (i = 0; i < a.palavras.length; i++) setA[a.palavras[i]] = 1;
    for (i = 0; i < b.palavras.length; i++) setB[b.palavras[i]] = 1;
    /* ⚠ o objeto do serviço é a MESMA palavra dos dois lados (ver `nucleo`). Bastar
       "aparecer" deixava "Pintor com encargos" casar com "Encargos complementares - pintor". */
    if (a.nucleo !== b.nucleo) return -1;
    if (a.objeto && !setB[a.objeto]) return -1;
    if (b.objeto && !setA[b.objeto]) return -1;
    /* ⚠ material: se os dois dizem o material e nenhum coincide, é outro serviço */
    if (a.materiais.length && b.materiais.length && !a.materiais.some(function (m) { return setB[m]; })) return -1;
    for (i = 0; i < a.palavras.length; i++) if (setB[a.palavras[i]]) comum++;
    /* dice pune a descrição longa da SINAPI ("…instalado em ramal de distribuição…")
       contra a curta de outra base; a cobertura da MENOR compensa, sem deixar de exigir texto em comum */
    var dice = (2 * comum) / (a.palavras.length + b.palavras.length);
    dice = 0.5 * dice + 0.5 * (comum / Math.min(a.palavras.length, b.palavras.length));
    var nb = {}, nComum = 0;
    for (i = 0; i < b.numeros.length; i++) nb[b.numeros[i]] = 1;
    for (i = 0; i < a.numeros.length; i++) { if (nb[a.numeros[i]]) nComum++; else return -1; }
    var maxN = Math.max(a.numeros.length, b.numeros.length);
    var pNum = maxN ? nComum / maxN : 1;
    return 0.75 * dice + 0.25 * pNum;
  }

  /* "composicao" | "insumo" | "" (não informado). Insumo é só o material/equipamento/hora;
     composição é o serviço pronto. Comparar um com o outro mede coisas diferentes. */
  function tipoDe(it) {
    var t = normalizar(it && (it.tipoItem || it.tipo || it.categoria));
    if (t.indexOf("insumo") !== -1) return "insumo";
    if (t.indexOf("compos") !== -1) return "composicao";
    return "";
  }

  var OrcEquiv = { MIN_NOTA: 0.6, NOTA_ALTA: 0.8, RAZAO_MAX: 5, decompor: decompor, nota: nota, tipoDe: tipoDe };

  /* Índice de UMA base: palavra → posições. `fontes` = [{fonte, label, itens:[{codigo,descricao,unidade,custoUnitario,...}]}] */
  OrcEquiv.indexar = function (fontes) {
    return arr(fontes).filter(function (f) { return f && arr(f.itens).length; }).map(function (f) {
      var inv = {}, dec = new Array(f.itens.length), uks = new Array(f.itens.length);
      f.itens.forEach(function (it, i) {
        var d = decompor(it.descricao);
        dec[i] = d; uks[i] = unidadeChave(it.unidade);
        d.palavras.forEach(function (w) { (inv[w] = inv[w] || []).push(i); });
      });
      return { fonte: txt(f.fonte).toUpperCase(), label: txt(f.label || f.fonte), competencia: txt(f.competencia), uf: txt(f.uf),
        itens: f.itens, dec: dec, uks: uks, inv: inv };
    });
  };

  function precoDe(it, bi) {
    if (global.OrcBases && OrcBases.precoNaBase) { var p = OrcBases.precoNaBase(it, bi); return p ? num(p.unit) : 0; }
    return num(bi && bi.custoUnitario);
  }

  /* O melhor candidato de CADA base (exceto a família do próprio item).
     item = { descricao, unidade, baseFonte|origem, modoCusto? }. Devolve [{fonte,label,codigo,descricao,unidade,preco,nota,confianca}] */
  OrcEquiv.equivalentes = function (item, idx, opts) {
    opts = opts || {};
    var minN = opts.minNota != null ? opts.minNota : OrcEquiv.MIN_NOTA;
    var uk = unidadeChave(item && item.unidade);
    var famItem = familia(txt(item && (item.baseFonte || item.origem)));
    var a = decompor(item && item.descricao), ti = tipoDe(item);
    if (!uk || !a.palavras.length) return [];
    var out = [];
    arr(idx).forEach(function (B) {
      if (famItem && familia(B.fonte) === famItem) return;
      /* candidatos: quem divide palavras com o item; palavra muito comum (mais de 15% da base) não puxa ninguém sozinha */
      var cont = {}, teto = Math.max(50, B.itens.length * 0.15), lista = [];
      a.palavras.forEach(function (w) {
        var p = B.inv[w]; if (!p || p.length > teto) return;
        for (var k = 0; k < p.length; k++) { var i = p[k]; if (cont[i] === undefined) { cont[i] = 0; lista.push(i); } cont[i]++; }
      });
      lista.sort(function (x, y) { return cont[y] - cont[x]; });
      var melhor = null;
      for (var k = 0; k < lista.length && k < 400; k++) {
        var i = lista[k], bi = B.itens[i];
        if (B.uks[i] !== uk) continue;
        /* ⚠ composição contra insumo: o "joelho 45 PVC" da SEINFRA (insumo, R$ 7) não é o
           "joelho 45… fornecido e instalado" da SINAPI (composição, R$ 23). Sem tipo dos dois lados, não filtra. */
        var tc = tipoDe(bi);
        if (ti && tc && ti !== tc) continue;
        var ref = txt(bi.fonteRef).toUpperCase();
        if (famItem && ref && familia(ref) === famItem) continue;   /* republicação da base do item */
        var n = nota(a, B.dec[i]);
        if (n < minN) continue;
        var pr = precoDe(item, bi);
        if (!(pr > 0)) continue;
        /* ⚠ 5 vezes mais caro ou mais barato não é "outra base", é outro escopo (medido:
           "Marcação de pontos em gabarito" R$ 2,41 × "Marcação de pontos de segurança" R$ 477,95).
           Entrar na faixa estragaria a mediana de todos os outros. */
        var cu = num(item.custoUnitario);
        if (cu > 0 && (pr > cu * OrcEquiv.RAZAO_MAX || pr < cu / OrcEquiv.RAZAO_MAX)) continue;
        if (!melhor || n > melhor.nota || (n === melhor.nota && txt(bi.descricao).length < txt(melhor.descricao).length)) {
          melhor = { fonte: B.fonte, label: B.label, competencia: B.competencia, uf: B.uf, codigo: txt(bi.codigo), descricao: txt(bi.descricao),
            unidade: txt(bi.unidade), preco: r2(pr), nota: Math.round(n * 100) / 100 };
        }
      }
      if (melhor) { melhor.confianca = melhor.nota >= OrcEquiv.NOTA_ALTA ? "alta" : "media"; out.push(melhor); }
    });
    out.sort(function (x, y) { return x.preco - y.preco; });
    return out;
  };

  /* menor, mediana e maior de uma lista de preços */
  OrcEquiv.faixa = function (precos) {
    var v = arr(precos).map(num).filter(function (x) { return x > 0; }).sort(function (x, y) { return x - y; });
    if (!v.length) return null;
    var m = v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
    return { n: v.length, min: r2(v[0]), mediana: r2(m), max: r2(v[v.length - 1]) };
  };

  /* O MAPA do orçamento inteiro. linhas = as de Orcamento.calcular(orc).linhas (ou [{item,numero,...}]). */
  OrcEquiv.mapa = function (linhas, idx, opts) {
    opts = opts || {};
    var out = [], com = 0, abaixo = 0, acima = 0, semUn = 0;
    var tol = opts.tolerancia != null ? opts.tolerancia : 0.15;
    arr(linhas).forEach(function (L) {
      var it = L.item || L;
      var eqs = unidadeChave(it.unidade) ? OrcEquiv.equivalentes(it, idx, opts) : [];
      if (!unidadeChave(it.unidade)) semUn++;
      var fx = OrcEquiv.faixa(eqs.map(function (e) { return e.preco; }));
      var atual = num(L.custoUnitario != null ? L.custoUnitario : it.custoUnitario);
      var posicao = "", pctMed = null;
      if (fx && atual > 0) {
        pctMed = (atual / fx.mediana - 1) * 100;
        if (atual > fx.max * (1 + tol)) { posicao = "acima"; acima++; }
        else if (atual < fx.min * (1 - tol)) { posicao = "abaixo"; abaixo++; }
        else posicao = "dentro";
      }
      if (eqs.length) com++;
      out.push({ etapaId: L.etapaId || "", itemId: L.itemId || it.id || "", numero: txt(L.numero), codigo: txt(it.codigo), descricao: txt(it.descricao),
        unidade: txt(it.unidade), quantidade: num(L.quantidade != null ? L.quantidade : it.quantidade), fonte: txt(it.baseFonte || it.origem).toUpperCase(),
        atual: r2(atual), equivalentes: eqs, faixa: fx, posicao: posicao, pctMediana: pctMed });
    });
    return { linhas: out, total: out.length, comReferencia: com, semReferencia: out.length - com, acima: acima, abaixo: abaixo, semUnidade: semUn,
      bases: arr(idx).map(function (B) { return { fonte: B.fonte, label: B.label, itens: B.itens.length }; }), tolerancia: tol };
  };

  global.OrcEquiv = OrcEquiv;
  if (typeof module !== "undefined" && module.exports) module.exports = OrcEquiv;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
