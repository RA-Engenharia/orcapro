/* =====================================================================
 * hidprumadas.js — NOME ÚNICO DAS PRUMADAS do hidrossanitário modelado (F4 da noite de 01/12/2026). Motor PURO, ES5, Node-testável.
 * Global: HidPrumadas.
 *
 * POR QUE. O nome da prumada (AF-1, TQ-2…) só existia nas pranchas, só para água fria e tubo de queda, e cada folha tinha a sua conta
 * (hidisometrico.colunasAF + o índice tq do cálculo). Na planta da tela a prumada era um círculo sem nome. Agora UM motor nomeia todas
 * as prumadas do modelo e o isométrico, as pranchas e a planta da tela leem dele.
 *
 * O QUE É UMA PRUMADA: a CADEIA de trechos VERTICAIS empilhados (mesmo x,z dentro de K.tolNo_m, ligados de ponta a ponta, atravessando
 * níveis) = UMA prumada. A tolerância é a MESMA do isométrico (5 cm): com outra, o nome da planta divergiria do da folha.
 *
 * PREFIXO PELO SISTEMA
 *   água fria    AF  coluna (parte do barrilete/caixa, ou do nível mais alto da rede, e desce ≥ K.colunaRealMin_m) · SR sub-ramal (o resto);
 *                a regra é a do hidisometrico (auditoria do PDF real, 15/11/2026) e está AQUI, o isométrico a chama
 *   água quente  AQ     esgoto  TQ (tubo de queda)     ventilação  TV (coluna de ventilação)     pluvial  AP (condutor vertical)
 *   outros sistemas (incêndio, gás, elétrica…) não ganham nome aqui.
 *   Só vale cadeia com comprimento total ≥ K.colunaMin_m (a descida curta até um aparelho NÃO é prumada). Numeração por prefixo, na
 *   ordem ESTÁVEL x depois z.
 *
 * TUBO COM DESVIO (28/12/2026): a coluna de ventilação que anda na horizontal e volta a subir, sem nenhuma derivação no desvio, é UM tubo: as duas
 *   cadeias levam o MESMO nome (cada uma segue na lista com o seu x,z; a segunda traz `segue` = id da primeira e as duas o mesmo `idsColuna`).
 *
 * NOME DO USUÁRIO VENCE. Fica em estado.instalacoes.nomesPrumada = { <idDeUmTrecho da cadeia>: "Nome" }, gravado pela op PRÓPRIA
 *   { op: "instPrumada", id: <trecho>, nome } (js/biminst.js). NÃO reaproveita instSistema/nomesSistema porque aquele nome é do SISTEMA
 *   inteiro (BimInst.sistemas: qualquer trecho com nome renomeia a rede toda) — renomear a coluna renomearia a rede. A chave é qualquer
 *   trecho da cadeia (a cadeia cresce/divide sem perder o nome); `codigo` guarda o nome automático (a numeração dos outros não muda
 *   quando uma prumada é renomeada).
 *
 *   nomear(estado, avaliarFam, o)  → { lista, porTrecho, nomeDe(id), de(id) }
 *       o.trechos  (padrão: estado.instalacoes.trechos)    o.minimo (padrão K.colunaMin_m)    o.nomes (padrão estado.instalacoes.nomesPrumada)
 *       prumada = { id, chave, sistema, prefixo, codigo, nome, auto, coluna, x, z, ymin, ymax, L, dn, ids, idsColuna, segue }
 *   faixas(ids, trechos, dnDe) → [{ dn, y0, y1 }] de cima para baixo: onde o DN da coluna muda.  textoFaixas(faixas) → "50/40"
 *   colunasAF(trechosAF, minimo, K?)  mapa trecho → cadeia { ids,x,z,ymin,ymax,L,coluna,nome } SÓ da água fria (o que o isométrico sempre devolveu)
 *   opNome(estado, aval, idTrecho, nome, o) → { ok, ops[] } para renomear num LOTE (limpa os nomes antigos de outros trechos da mesma cadeia)
 * ⚠ Nenhum valor de norma aqui.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — daqui até o marcador de fim, todo número é DESENHO da anotação (mm de papel, tolerância de geometria, formatação de texto): nenhum valor de norma */
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }

  var K = {
    tolNo_m: 0.05,            /* hid:ok tolerância x,z entre trechos da mesma prumada: a MESMA do isométrico */
    colunaRealMin_m: 1.5,     /* hid:ok coluna de verdade desce ≥ isto; o resto é sub-ramal (SR-n) */
    colunaMin_m: 1.0,         /* hid:ok cadeia vertical abaixo disto não é prumada */
    topo_m: 0.05,             /* hid:ok a cadeia parte do nível mais alto da rede / do barrilete dentro desta folga */
    quedaMin_m: 2.0,          /* hid:ok PREMISSA DECLARADA (não é norma): só o vertical com 2 m ou mais de desnível passa de um pavimento a outro; abaixo disto é a descida de um aparelho/ramal */
    eps: 1e-9
  };
  var PREFIXO = { agua_fria: "AF", agua_quente: "AQ", esgoto: "TQ", ventilacao: "TV", pluvial: "AP" };
  var NOME_PREFIXO = { AF: "Coluna de água fria", SR: "Sub-ramal de água fria", AQ: "Coluna de água quente", TQ: "Tubo de queda", TV: "Coluna de ventilação", AP: "Condutor vertical de águas pluviais" };

  /* cadeias de verticais que se tocam (x,z do p1 dentro da tolerância), em ordem de aparição; uma grade de células evita o O(n²) na tela */
  function cadeias(vert, tol, KK) {
    var n = vert.length, pai = [], cel = {}, i, j;
    for (i = 0; i < n; i++) pai.push(i);
    function f(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    function u(a, b) { a = f(a); b = f(b); if (a !== b) pai[b] = a; }
    function ch(v) { return Math.floor(v / tol); }
    for (i = 0; i < n; i++) { var k = ch(vert[i].p1.x) + "|" + ch(vert[i].p1.z); (cel[k] = cel[k] || []).push(i); }
    for (i = 0; i < n; i++) {
      var cx = ch(vert[i].p1.x), cz = ch(vert[i].p1.z);
      for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) {
        var viz = cel[(cx + dx) + "|" + (cz + dz)]; if (!viz) continue;
        for (var q = 0; q < viz.length; q++) {
          j = viz[q]; if (j <= i) continue;
          if (Math.abs(vert[i].p1.x - vert[j].p1.x) < tol && Math.abs(vert[i].p1.z - vert[j].p1.z) < tol) u(i, j);
        }
      }
    }
    var cad = {}, ordem = [];
    vert.forEach(function (t, ix) {
      var r = f(ix);
      if (!cad[r]) { cad[r] = { ids: [], x: t.p1.x, z: t.p1.z, ymin: Infinity, ymax: -Infinity, L: 0, dn: 0, trechos: [] }; ordem.push(r); }
      var c = cad[r]; c.ids.push(t.id); c.trechos.push(t); c.L += Math.abs(t.p2.y - t.p1.y);
      c.ymin = Math.min(c.ymin, t.p1.y, t.p2.y); c.ymax = Math.max(c.ymax, t.p1.y, t.p2.y);
      if (num(t.dn, 0) > c.dn) c.dn = num(t.dn, 0);
    });
    return ordem.map(function (r) { return cad[r]; });
  }
  function porXZ(a, b) { return a.x - b.x || a.z - b.z; }

  /* TUBO DE QUEDA DO ESGOTO (22/12/2026). Roteiro do defeito (relato do Rogério, 1.2.602): banheiro desenhado à mão — a descida de um lavatório
     que não encostava na boca do aparelho (e a do ralo linear) virava "tubo de queda" só por ser vertical: a planta rotulava TQ-1 junto do
     lavatório, tudo a jusante virava subcoletor com DN mínimo 100 (NBR 8160:1999, 5.1.4.1) e o "gerar pranchas" trocava o DN 40 e o DN 50 dele
     por 100. A NBR 8160:1999, 3.41, diz o que ele É (recebe subcoletores, ramais de esgoto e ramais de descarga); não há critério de altura na
     norma. A régua é da REDE (revisão do Codex, 22/12): TODA vertical é tubo de queda, menos a DESCIDA SOLTA — nenhum outro tubo chega nela
     acima do pé (nada a montante), a extensão contínua LIGADA é menor que K.quedaMin_m, não há ventilação subindo do topo e a pessoa não a
     marcou como "Tubo de queda (prumada)". A extensão é medida por tubo ligado: duas descidas no mesmo eixo não somam o vazio entre elas. */
  var MEMO_G = { R: null, G: null };
  function grafoEsgoto(estado, avaliarFam) {
    var BI = dep("BimInst", "./biminst.js"), HG = dep("HidGrafo", "./hidgrafo.js");
    if (!BI || !BI.rede || !HG || !HG.montar) return null;
    var HC = global.HidCalcUI, m = !avaliarFam && HC && HC.modeloAtual ? HC.modeloAtual() : null;
    var aval = avaliarFam || (m && m.avaliarFam) || null;
    /* VELOCIDADE: na tela, a rede vem da memória do desenho (BimInst.redeDesenho) e o grafo é guardado enquanto ela for a MESMA: a planta chama
       nomear() uma vez por etiqueta de prumada */
    var b = global.BIM, memo = !avaliarFam && BI.redeDesenho && b && b.familiaAvaliar && b.familiaVersao, R;
    try {
      R = memo ? BI.redeDesenho(estado, b.familiaAvaliar, b.familiaVersao()) : BI.rede(estado, aval);
      if (memo && MEMO_G.R === R) return MEMO_G.G;
      var g = HG.montar(R, estado, ["esgoto"]);
      if (memo) { MEMO_G.R = R; MEMO_G.G = g; }
      return g;
    } catch (e) { return null; }
  }
  /* as descidas do grafo do esgoto: eids = arestas verticais candidatas. → [{ eids, ids, ymin, ymax, topo, queda, motivo }] */
  function descidas(G, eids, trechos) {
    var porId = {}, cand = {}, pai = {}, noNo = {};
    arr(trechos).forEach(function (t) { if (t) porId[String(t.id)] = t; });
    arr(eids).forEach(function (e) { cand[e] = 1; pai[e] = e; });
    arr(G.ordemA).forEach(function (eid) { var e = G.arestas[eid]; [e.a, e.b].forEach(function (n) { (noNo[n] = noNo[n] || []).push(eid); }); });
    function f(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    Object.keys(noNo).forEach(function (n) { var l = noNo[n].filter(function (e) { return cand[e]; }); for (var i = 1; i < l.length; i++) pai[f(l[i])] = f(l[0]); });
    var comp = {}, ordem = [];
    arr(eids).forEach(function (e) { var r = f(e); if (!comp[r]) { comp[r] = []; ordem.push(r); } comp[r].push(e); });
    return ordem.map(function (r) {
      var es = comp[r], dentro = {}, nos = {}, ymin = Infinity, ymax = -Infinity, topo = null, pe = null;
      es.forEach(function (eid) { var e = G.arestas[eid]; dentro[eid] = 1; [e.a, e.b].forEach(function (n) { nos[n] = 1; var y = G.nos[n].y; if (y < ymin) { ymin = y; pe = n; } if (y > ymax) { ymax = y; topo = n; } }); });
      var ids = es.map(function (eid) { return G.arestas[eid].trecho; });
      var marcado = ids.some(function (id) { var t = porId[String(id)]; return !!t && t.aplicacaoAuto === false && t.aplicacao === "prumada"; });
      /* o "pé" é o NÓ mais baixo do componente ligado: tubo que chega em QUALQUER outro nó é recebido (sem tolerância de altura: o ramal 4 cm acima do pé conta) */
      var recebe = Object.keys(nos).some(function (n) { return n !== String(pe) && arr(noNo[n]).some(function (eid) { return !dentro[eid]; }); });
      var T = G.nos[topo];
      var ventilado = arr(trechos).some(function (t) {
        if (!t || t.sistema !== "ventilacao" || !t.p1 || !t.p2) return false;
        return [[t.p1, t.p2], [t.p2, t.p1]].some(function (p) {
          return Math.abs(p[0].x - T.x) < K.tolNo_m && Math.abs(p[0].z - T.z) < K.tolNo_m && Math.abs(p[0].y - ymax) < K.tolNo_m && p[1].y - p[0].y > K.tolNo_m && Math.abs(p[1].x - p[0].x) < K.tolNo_m && Math.abs(p[1].z - p[0].z) < K.tolNo_m;
        });
      });
      var alta = ymax - ymin >= K.quedaMin_m - K.eps;
      return { eids: es, ids: ids, ymin: ymin, ymax: ymax, topo: topo, queda: marcado || alta || ventilado || recebe };
    });
  }
  /* a cadeia nomeada (ids de trechos) é tubo de queda? vale a mesma régua do cálculo. Sem o grafo (módulo ausente) fica o critério antigo: vertical = queda */
  function descidasDaCadeia(c, trechos, G) {
    var set = {}; arr(c.ids).forEach(function (id) { set[String(id)] = 1; });
    var eids = arr(G.ordemA).filter(function (eid) { var e = G.arestas[eid]; return e.vertical && e.aplicacao !== "ramal" && set[String(e.trecho)]; });
    return descidas(G, eids, trechos);
  }
  function ehTuboQueda(c, trechos, G) {
    if (!G) return true;
    return descidasDaCadeia(c, trechos, G).some(function (d) { return d.queda; });
  }
  /* a cadeia vertical (mesmo eixo) pode juntar componentes SOLTOS entre si: a etiqueta TQ vai por componente ligado que o cálculo classificou */
  function partesQueda(c, trechos, G, minimo) {
    if (!G) return [c];
    var comps = descidasDaCadeia(c, trechos, G);
    if (comps.length === 1) return comps[0].queda ? [c] : [];
    return comps.filter(function (d) { return d.queda; }).map(function (d) {
      var set = {}; d.ids.forEach(function (id) { set[String(id)] = 1; });
      var s = { ids: c.ids.filter(function (id) { return set[String(id)]; }), x: c.x, z: c.z, ymin: Infinity, ymax: -Infinity, L: 0, dn: 0, trechos: c.trechos.filter(function (t) { return set[String(t.id)]; }) };
      s.trechos.forEach(function (t) { s.L += Math.abs(t.p2.y - t.p1.y); s.ymin = Math.min(s.ymin, t.p1.y, t.p2.y); s.ymax = Math.max(s.ymax, t.p1.y, t.p2.y); if (num(t.dn, 0) > s.dn) s.dn = num(t.dn, 0); });
      return s;
    }).filter(function (s) { return s.L >= minimo - K.eps; });
  }

  /* a parte da caixa d'água a que o tubo pertence: a marca do trecho (barParte) ou, sem ela, o id que o js/hidbarrilete.js dá ("bar-<caixa>-<parte>-n"). "" = rede comum */
  function parteDaCaixa(t) {
    if (t && t.barParte) return String(t.barParte);
    var m = /^bar-.+-(tomada|saida|barrilete|coluna|ventilacao|extravasor|limpeza|alimentacao|respiro)-\d+b?$/.exec(String(t && t.id));
    return m ? m[1] : "";
  }
  var AUX_CAIXA = { tomada: 1, saida: 1, ventilacao: 1, extravasor: 1, limpeza: 1, alimentacao: 1, respiro: 1 };
  /* água fria: a regra do isométrico (coluna × sub-ramal). Mesmo resultado que o hidisometrico.colunasAF sempre deu. */
  function colunasAF(trechosAF, minimo, KK) {
    KK = KK || K;
    var tol = num(KK.tolNo_m, K.tolNo_m), real = num(KK.colunaRealMin_m, K.colunaRealMin_m), eps = num(KK.eps, K.eps);
    /* ⚠ (21/12/2026, HID-R00 do RT: "3 colunas DN 50 para 2 aparelhos") as peças da CAIXA — tomada, respiro (ventilação do barrilete), extravasor,
       limpeza e alimentação da boia (js/hidbarrilete.js: bar-<caixa>-<parte>-n) — não são coluna nem sub-ramal: o respiro vertical de 1,09 m virava
       "SR-n DN 50" e, mais longo, "AF-n" na prancha. ⚠ 25/12/2026: vale também para o tubo desenhado à mão com a marca da parte (a alimentação que sobe da
       rua chega ao ponto mais alto da rede e era contada como coluna). */
    var vert = arr(trechosAF).filter(function (t) { return t.vertical && !AUX_CAIXA[parteDaCaixa(t)]; });
    var lista = cadeias(vert, tol, KK).filter(function (c) { return c.L >= minimo - eps; });
    lista.sort(porXZ);
    var out = {}, nC = 0, nS = 0, yTopo = -Infinity;
    arr(trechosAF).forEach(function (t) { yTopo = Math.max(yTopo, t.p1.y, t.p2.y); });
    /* 15/11/2026 (auditoria do PDF real): "AF-n" = COLUNA só se a cadeia vertical PARTE do barrilete/caixa (ou do nível mais alto da rede de AF) e desce ≥ 1,5 m;
       o resto (descida de um ramal horizontal até o ponto) é SUB-RAMAL "SR-n" */
    function ehColuna(c) {
      /* ⚠ 26/12/2026: a coluna do BARRILETE é coluna com qualquer comprimento. Ela passou a cair no topo da prumada do aparelho (js/hidbarrilete.js recolherTocos): a cadeia, que antes
         era um toco sem nome, ficou com 1,33 m (do forro à espera do lavatório) e saía "SR-n" — a folha do reservatório mostrava 2 das 5 colunas */
      if (c.trechos.some(function (t) { return parteDaCaixa(t) === "coluna"; })) return true;
      if (c.L < real - eps) return false;
      if (c.ids.some(function (id) { return /^bar-/.test(String(id)); })) return true;
      var doBar = arr(trechosAF).some(function (t) { return /^bar-/.test(String(t.id)) && !t.vertical && [t.p1, t.p2].some(function (p) { return Math.abs(p.x - c.x) < tol && Math.abs(p.z - c.z) < tol && Math.abs(p.y - c.ymax) < K.topo_m; }); });
      return doBar || c.ymax >= yTopo - K.topo_m;
    }
    lista.forEach(function (c) { c.coluna = ehColuna(c); c.nome = c.coluna ? "AF-" + (++nC) : "SR-" + (++nS); c.ids.forEach(function (id) { out[id] = c; }); });
    return out;
  }

  /* o nome que o USUÁRIO deu à cadeia (E, revisão de 01/12/2026): vale o nome de QUALQUER trecho da cadeia — a chave dele é um dos trechos, ou, se esse trecho
     foi apagado/unido, um dos ids da cadeia gravados junto com o nome (nomesPrumadaIds). Dois nomes na mesma cadeia: o mais antigo (a ordem das chaves) vence.
     usu = { chave: nome }, usuIds = { chave: [ids da cadeia] } (op antiga: só a chave). → "" se não há */
  function nomeDaCadeia(usu, usuIds, ids) {
    var set = {}; arr(ids).forEach(function (id) { set[String(id)] = 1; });
    var ks = Object.keys(usu || {});
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i], nm = usu[k] != null ? txt(usu[k]).trim() : ""; if (!nm) continue;
      if (set[k]) return nm;
      var l = arr(usuIds && usuIds[k]); for (var j = 0; j < l.length; j++) if (set[String(l[j])]) return nm;
    }
    return "";
  }

  /* ⚠ O MESMO TUBO, UM NOME SÓ (28/12/2026, corte esquemático de um banheiro: "TV-2 DN 50" e "TV-1 DN 50" escritos no mesmo tubo contínuo). A ventilação sobe do ramal, anda 75 cm na
     parede a 1,04 m para livrar o lavatório e segue até o telhado: eram duas cadeias (dois x,z) e, por isso, dois nomes. O desvio só emenda quando é o MESMO tubo: do topo de uma cadeia
     ao pé da outra por trechos ligados de ponta a ponta, sem derivação nenhuma no caminho. Com um tê no meio são dois tubos (o ramal de ventilação que chega na coluna) e cada um tem o seu nome.
     Só a ventilação: na água o trecho deitado é ramal ou barrilete, e o desvio do tubo de queda muda o cálculo dele (js/hides.js). → [índice da primeira cadeia do grupo] */
  function desvios(cs, trs) {
    var tol = K.tolNo_m, dono = {}, grupo = cs.map(function (c, i) { c.ids.forEach(function (id) { dono[String(id)] = i; }); return i; });
    function perto(p, q) { return Math.abs(p.x - q.x) < tol && Math.abs(p.y - q.y) < tol && Math.abs(p.z - q.z) < tol; }
    function noMeio(p, t) {
      if (perto(p, t.p1) || perto(p, t.p2)) return false;
      var d = [t.p2.x - t.p1.x, t.p2.y - t.p1.y, t.p2.z - t.p1.z], L2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2]; if (!(L2 > 0)) return false;
      var g = ((p.x - t.p1.x) * d[0] + (p.y - t.p1.y) * d[1] + (p.z - t.p1.z) * d[2]) / L2; if (g <= 0 || g >= 1) return false;
      return perto(p, { x: t.p1.x + d[0] * g, y: t.p1.y + d[1] * g, z: t.p1.z + d[2] * g });
    }
    /* o único outro tubo na ponta p; null quando a ponta está solta, tem derivação ou cai no meio de um tubo */
    function unico(p, eu) {
      var n = null, q = 0; trs.forEach(function (t) { if (t === eu) return; if (perto(p, t.p1) || perto(p, t.p2)) { q++; n = t; } else if (noMeio(p, t)) q += 2; });
      return q === 1 ? n : null;
    }
    function derivado(t) { return trs.some(function (v) { return v !== t && (noMeio(v.p1, t) || noMeio(v.p2, t)); }); }
    cs.forEach(function (c, i) {
      var eu = c.trechos.reduce(function (m, t) { return Math.max(t.p1.y, t.p2.y) > Math.max(m.p1.y, m.p2.y) ? t : m; }), p = eu.p1.y > eu.p2.y ? eu.p1 : eu.p2;
      if (c.trechos.some(derivado)) return;
      for (var n = 0; n < trs.length; n++) {
        var t = unico(p, eu); if (!t || derivado(t)) return;
        var j = dono[String(t.id)], o = perto(p, t.p1) ? t.p2 : t.p1;
        if (o.y < p.y - tol) return;   /* desce: não é a continuação da coluna que sobe */
        if (j != null) { if (j !== i) { var de = grupo[j], para = grupo[i], m = Math.min(de, para); grupo = grupo.map(function (g) { return g === de || g === para ? m : g; }); } return; }
        eu = t; p = o;
      }
    });
    return grupo;
  }
  /* ⚠ A COLUNA QUE MUDA DE DN (28/12/2026): o corte do banheiro dizia "AF-1 DN 40" e a folha do reservatório "Coluna AF-1 DN 50", e as duas estavam certas — a coluna é 50 do barrilete até
     +2,77 e 40 dali para baixo. Cada folha mostrava um pedaço e ninguém dizia onde muda. As faixas vêm de cima para baixo, juntas quando o DN é o mesmo (o registro parte o tubo em dois). */
  function faixas(ids, trechos, dnDe) {
    var set = {}, out = []; arr(ids).forEach(function (id) { set[String(id)] = 1; });
    arr(trechos).filter(function (t) { return t && set[String(t.id)] && t.p1 && t.p2; }).map(function (t) { return { dn: num(dnDe ? dnDe(t) : t.dn, 0), y0: Math.min(t.p1.y, t.p2.y), y1: Math.max(t.p1.y, t.p2.y) }; })
      .sort(function (a, b) { return b.y1 - a.y1; }).forEach(function (f) {
        var u = out[out.length - 1]; if (!(f.dn > 0)) return;
        if (u && u.dn === f.dn) { u.y0 = Math.min(u.y0, f.y0); return; } out.push(f);
      });
    return out;
  }
  /* "50/40" (de cima para baixo); com mais de três diâmetros, "50 a 20" */
  function textoFaixas(f) { f = arr(f); return f.length > 3 ? f[0].dn + " a " + f[f.length - 1].dn : f.map(function (q) { return q.dn; }).join("/"); }

  function nomear(estado, avaliarFam, o) {
    o = o || {};
    var G = null, montouG = false;
    function grafo() { if (!montouG) { montouG = true; G = grafoEsgoto(estado, o.avaliarFam || avaliarFam); } return G; }
    var inst = (estado && estado.instalacoes) || {};
    var trechos = arr(o.trechos || inst.trechos), minimo = num(o.minimo, K.colunaMin_m), usu = o.nomes || inst.nomesPrumada || {}, usuIds = o.nomesIds || inst.nomesPrumadaIds || {};
    var lista = [], porTrecho = {};
    function guarda(c, sistema, prefixo, codigo, coluna, idsColuna, segue) {
      var nomeU = nomeDaCadeia(usu, usuIds, idsColuna || c.ids);
      var p = { id: "pr:" + c.ids[0], chave: c.ids[0], sistema: sistema, prefixo: prefixo, codigo: codigo, nome: nomeU || codigo, auto: !nomeU, coluna: !!coluna,
                x: c.x, z: c.z, ymin: c.ymin, ymax: c.ymax, L: c.L, dn: c.dn, ids: c.ids.slice(), idsColuna: (idsColuna || c.ids).slice() };
      if (segue) p.segue = segue;
      lista.push(p); c.ids.forEach(function (id) { porTrecho[id] = p; });
    }
    Object.keys(PREFIXO).forEach(function (sis) {
      var trs = trechos.filter(function (t) { return t && t.sistema === sis && t.p1 && t.p2; });
      if (!trs.length) return;
      if (sis === "agua_fria") {
        var mapa = colunasAF(trs, minimo), vistos = {};
        trs.forEach(function (t) { var c = mapa[t.id]; if (!c || vistos[c.nome]) return; vistos[c.nome] = 1; guarda(c, sis, c.coluna ? "AF" : "SR", c.nome, c.coluna); });
        return;
      }
      var cs = cadeias(trs.filter(function (t) { return t.vertical; }), K.tolNo_m).filter(function (c) { return c.L >= minimo - K.eps; });
      /* esgoto: a mesma régua do cálculo (ehTuboQueda) — a descida de um aparelho não ganha TQ-n; o nome que o usuário deu fica */
      if (sis === "esgoto") { var partes = []; cs.forEach(function (c) { partes = partes.concat(nomeDaCadeia(usu, usuIds, c.ids) ? [c] : partesQueda(c, inst.trechos ? inst.trechos : trechos, grafo(), minimo)); }); cs = partes; }
      cs.sort(function (a, b) { return porXZ(a, b) || a.ymin - b.ymin; });
      var gr = sis === "ventilacao" ? desvios(cs, trs) : cs.map(function (c, i) { return i; }), numero = {}, n = 0;
      cs.forEach(function (c, i) {
        var g = gr[i], juntas = []; if (numero[g] == null) numero[g] = ++n;
        cs.forEach(function (d, k) { if (gr[k] === g) juntas = juntas.concat(d.ids); });
        guarda(c, sis, PREFIXO[sis], PREFIXO[sis] + "-" + numero[g], true, juntas, g !== i ? "pr:" + cs[g].ids[0] : null);
      });
    });
    return { lista: lista, porTrecho: porTrecho, nomeDe: function (id) { return porTrecho[id] ? porTrecho[id].nome : null; }, de: function (id) { return porTrecho[id] || null; } };
  }

  /* renomear a prumada do trecho `id`: nome novo na chave da cadeia, nomes velhos de outros trechos da mesma cadeia limpos — UM lote */
  function opNome(estado, avaliarFam, id, nome, o) {
    var r = nomear(estado, avaliarFam, o), p = r.de(id);
    if (!p) return { ok: false, ops: [], motivo: "Este trecho não é uma prumada (vertical com pelo menos " + String(K.colunaMin_m).replace(".", ",") + " m)." };
    var ins = (estado && estado.instalacoes) || {}, usu = ins.nomesPrumada || {}, usuIds = ins.nomesPrumadaIds || {}, novo = txt(nome).trim().slice(0, 60), ops = [], set = {};
    p.idsColuna.forEach(function (tid) { set[String(tid)] = 1; });
    /* os nomes velhos da cadeia saem (o da chave, o de outro trecho e o que ficou só na lista de ids de uma chave que já foi apagada) */
    Object.keys(usu).forEach(function (k) {
      if (k === p.chave || !txt(usu[k]).trim()) return;
      if (set[k] || arr(usuIds[k]).some(function (x) { return set[String(x)]; })) ops.push({ op: "instPrumada", id: k, nome: "" });
    });
    ops.push({ op: "instPrumada", id: p.chave, nome: novo, ids: p.idsColuna.slice() });
    return { ok: true, ops: ops, prumada: p, nome: novo || p.codigo };
  }

  /* usado pelo isométrico e pelas pranchas: o nome do USUÁRIO passa por cima do automático onde as folhas guardam o nome (colunas de AF, ix.tq) e
     ix.prum leva o nome das prumadas que o cálculo não nomeia (AQ, TV, AP e as com nome do usuário de outros sistemas) e ix.faixas, por trecho, onde o DN da coluna muda (só a coluna que muda). Não mexe nos nomes automáticos de AF/TQ:
     eles seguem a regra de sempre (isométrico) e o índice do cálculo (tubosQueda). Devolve ix.prum. */
  function aplicarNomes(estado, colunas, ix) {
    var r = nomear(estado, null, {}), prum = {}, fx = {}, trechos = arr(estado && estado.instalacoes && estado.instalacoes.trechos);
    function dnDe(t) { var inf = ix && ix[t.sistema] && ix[t.sistema][t.id]; return inf && inf.dn != null ? inf.dn : t.dn; }
    r.lista.forEach(function (p) {
      if (p.coluna) { var f = faixas(p.idsColuna, trechos, dnDe); if (f.length > 1) p.ids.forEach(function (id) { fx[id] = f; }); }
      if (!p.auto) {
        if (p.sistema === "agua_fria" && colunas) p.ids.forEach(function (id) { if (colunas[id]) colunas[id].nome = p.nome; });
        if (p.sistema === "esgoto" && ix) { ix.tq = ix.tq || {}; p.ids.forEach(function (id) { ix.tq[id] = p.nome; }); }
      }
      if (p.sistema === "agua_quente" || p.sistema === "ventilacao" || p.sistema === "pluvial") p.ids.forEach(function (id) { prum[id] = p.nome; });
    });
    if (ix) { ix.prum = prum; ix.faixas = fx; }
    return prum;
  }

  /* hid:geometria-fim */
  var HidPrumadas = { VERSAO: 2, ehTuboQueda: ehTuboQueda, descidas: descidas, nomeDaCadeia: nomeDaCadeia, K: K, PREFIXO: PREFIXO, NOME_PREFIXO: NOME_PREFIXO, nomear: nomear, colunasAF: colunasAF, parteDaCaixa: parteDaCaixa, AUX_CAIXA: AUX_CAIXA, aplicarNomes: aplicarNomes, faixas: faixas, textoFaixas: textoFaixas, cadeias: cadeias, opNome: opNome };
  global.HidPrumadas = HidPrumadas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPrumadas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
