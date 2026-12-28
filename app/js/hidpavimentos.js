/* =====================================================================
 * hidpavimentos.js — COPIAR PARA PAVIMENTOS (rodada 2 do Hidro, frente 3, 02/12/2026). Motor PURO, ES5, Node-testável. Global: HidPavimentos.
 * A tela é o js/hidpavimentosui.js (diálogo, botão da aba contextual, botão direito).
 *
 * A IDEIA (plugins "MEP Copy / copiar por nível"): o banheiro modelado num pavimento vai para os outros pavimentos num gesto só, e o que sobe e desce
 * (prumada, tubo de queda) NÃO é redesenhado: o ramal copiado liga na prumada que já passa naquele pavimento.
 *
 *   niveisDe(lista)                      os níveis do projeto (BimEdit.niveisAtuais) → [{ id, nome, cota }] por cota, sem terreno/fundação/cobertura
 *   origemDe(estado, ids, niveis)        o nível onde a seleção está (o mais alto até K.folgaOrigem acima do ponto de referência da seleção)
 *   opsCopiar(estado, ids, destinos, o)  as ops para copiar a seleção (tubos, conexões, registros, caixas e louças) para cada pavimento de `destinos`
 *                                        ([{ id, nome, cota }]). o = { origem:{ nome, cota }, avaliarFam, ops (histórico), tolLiga }
 *                                        → { ok, ops, lote, avisos, resumo, destinos:[{ nome, cota, dy, ids, ligados, soltas, ... }], motivo }
 *   lote(ops, pedido)                    as ops num LOTE só: UM Ctrl+Z desfaz a cópia de todos os pavimentos
 *
 * COMO O dy É CALCULADO. dy = cota do pavimento de destino − cota do pavimento de origem (a elevação do NÍVEL do projeto, em metros). Cada tubo, peça e
 * registro vai com o mesmo x,z e y + dy (o motor de cópia HidTransformar, T = mover 0,0, com o.dy); a louça copia com o mesmo x,z,rotY e y + dy.
 *
 * COMO LIGA. Depois de copiar um pavimento, HidCadTubo.ligarPontas(..., { soExistentes: true }) liga a ponta do ramal copiado na ponta (ou no meio)
 * do tubo do MESMO sistema que já passa ali — com tolerância PEQUENA (K.tolLiga, 1 cm): a cópia tem de continuar encostada nos conectores das louças
 * copiadas, e o ligarPontas anda o ramal inteiro para encaixar; mais que 1 cm viraria ramal desencostado da louça. O que não liga vira AVISO com
 * a distância e o nome da prumada ("ramal do 3º pav.: ponta solta a 12 cm da TQ-1"): a pessoa decide (Ligar A→B).
 *
 * REGRA DA PRUMADA (a mais segura): a prumada é UMA por coluna, com UM nome. Trecho vertical da seleção que é prumada (HidPrumadas: cadeia vertical
 * ≥ 1 m), nomeada ou não, NUNCA é duplicado: (1) se a cópia cairia em cima de tubo vertical do mesmo sistema que já passa no mesmo x,z naquele pavimento,
 * o trecho NÃO é copiado e o aviso diz que a prumada já passa ali (os ramais ligam nela); (2) se não há nada ali, o trecho é copiado como CONTINUAÇÃO: a
 * cadeia vertical do mesmo x,z é uma prumada só (HidPrumadas), então o nome do usuário vale para o conjunto e nenhum nome novo é gravado. Nunca se grava
 * nomesPrumada na cópia. Depois de montar tudo o motor confere: nenhum nome de prumada aparece em duas prumadas.
 * ⚠ Nenhum valor de norma aqui.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — daqui até o marcador de fim, todo número é GEOMETRIA de projeto (tolerâncias em metros): nenhum valor de norma */
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HT() { return dep("HidTransformar", "./hidtransformar.js"); }
  function HC() { return dep("HidCadTubo", "./hidcadtubo.js"); }
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function HPr() { return dep("HidPrumadas", "./hidprumadas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }   // hid:ok a cota se grava com 6 casas
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function distSeg3(p, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz;
    if (L2 < 1e-12) return d3(p, a);   // hid:ok segmento nulo
    var t = ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2; t = Math.max(0, Math.min(1, t));
    return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t });
  }
  var K = {
    folgaOrigem: 0.5,      // o nível de origem é o mais alto até esta folga (m) acima do ponto de referência da seleção
    tolDy: 0.01,           // pavimento a menos que isto (m) do de origem é o mesmo pavimento: não copia
    tolLiga: 0.01,         // tolerância (m) do ligarPontas: a cópia não anda mais que isto (senão desencosta da louça)
    raioAviso: 1,          // procura o tubo mais próximo para o aviso da ponta solta até esta distância (m)
    folgaFaixa: 0.05,      // só tubo que existe na faixa de altura da cópia (± esta folga, m) é alvo da ligação: o ligarPontas olha só a planta (x,z) e ligaria no pavimento errado
    sobrePrumada: 0.05,    // trecho vertical que se sobrepõe a outro em mais que isto (m) é duplicata
    tolPonta: 0.005,       // duas pontas a menos que isto (m) são a mesma ponta
    tolDerivado: 0.01,     // o tubo novo cujas duas pontas ficam a menos que isto (m) de um tubo que já existe é pedaço dele
    foraDosNiveis: /terreno|funda|sondag|cobertura|telhado/i
  };
  function recusa(motivo) { return { ok: false, motivo: motivo, erro: motivo, ops: [], lote: null, avisos: [], resumo: "", destinos: [] }; }

  /* ------------------------------------------------------------ os níveis */
  function niveisDe(lista) {
    var out = [], vistos = {};
    arr(lista).forEach(function (n) {
      if (!n || !isFinite(+n.elevacao) || K.foraDosNiveis.test(String(n.nome || ""))) return;
      var c = r6(+n.elevacao), ch = String(c); if (vistos[ch]) return; vistos[ch] = 1;
      out.push({ id: n.id != null ? String(n.id) : null, nome: String(n.nome || "Nível"), cota: c });
    });
    out.sort(function (a, b) { return a.cota - b.cota; });
    return out;
  }
  /* o ponto de referência da seleção: a mediana do y das louças e peças (o que está no piso do pavimento); sem elas, a do meio dos tubos */
  function referenciaY(estado, ids) {
    var T = HT(); if (!T || !T._int) return null;
    var sel = T._int.colher(estado, ids), ys = [];
    sel.familias.forEach(function (f) { ys.push(num(f.y, 0)); });
    sel.pecas.forEach(function (k) { ys.push(num(k.y, 0)); });
    /* sem louça nem peça (tubos pendurados sob a laje, prumada): a cota MAIS ALTA da seleção, não a mediana — a mediana dos meios de tubo vertical puxava a origem para o pavimento de baixo e dobrava o dy (revisão R2, achado 5) */
    if (!ys.length) { sel.trechos.forEach(function (t) { ys.push(num(t.p1.y, 0), num(t.p2.y, 0)); }); if (!ys.length) return null; return Math.max.apply(null, ys); }
    ys.sort(function (a, b) { return a - b; });
    var m = Math.floor(ys.length / 2);
    return ys.length % 2 ? ys[m] : (ys[m - 1] + ys[m]) / 2;
  }
  /* ------------------------------------------------------------ O PAVIMENTO DE CADA PEÇA (rodada 3 do Hidro, 02/12/2026)
     A FAIXA DE UM NÍVEL: da cota dele (menos K.folgaOrigem: o esgoto que passa sob a laje ainda é do pavimento de cima) até a cota do PRÓXIMO nível do projeto (inclusive
     cobertura, que não é pavimento) menos a mesma folga; o último pavimento não tem teto. É a mesma régua do origemDe antigo (o mais alto até folgaOrigem acima da referência).
     `niveis` = a lista crua do projeto (BimEdit.niveisAtuais). Sem lista ou sem o nível: null (= não dá para afirmar nada; quem chama NÃO grava a marca). */
  function faixaDoNivel(nivelId, niveis) {
    if (nivelId == null || nivelId === "") return null;
    var L = niveisDe(niveis), n = null; L.forEach(function (q) { if (q.id != null && String(q.id) === String(nivelId)) n = q; });
    if (!n) return null;
    var prox = null; arr(niveis).forEach(function (q) { if (!q || !isFinite(+q.elevacao)) return; var c = +q.elevacao; if (c > n.cota + K.tolDy && (prox === null || c < prox)) prox = c; });
    return { lo: n.cota - K.folgaOrigem, hi: prox === null ? Infinity : prox - K.folgaOrigem, nivel: n };
  }
  function dentroDaFaixa(ys, fx) {
    if (!fx || !ys.length) return false;
    for (var i = 0; i < ys.length; i++) { var y = Number(ys[i]); if (!isFinite(y) || y < fx.lo - K.tolPonta || y >= fx.hi - K.tolPonta) return false; }
    return true;
  }
  /* a marca `nivelId` ainda vale para estas cotas? (elevar, copiar na vertical, mover com dy: se a nova cota sai da faixa do pavimento marcado, a marca cai). Sem a lista de níveis: NÃO vale. */
  function marcaVale(nivelId, ys, niveis) { return dentroDaFaixa(arr(ys), faixaDoNivel(nivelId, niveis)); }
  /* o nível PELA COTA (a regra de sempre): o mais alto até K.folgaOrigem acima de y */
  function nivelPorCota(y, L) { var esc = null; L.forEach(function (n) { if (n.cota <= y + K.folgaOrigem) esc = n; }); return esc || L[0]; }
  function regraDaCota(estado, ids, L) { var ref = referenciaY(estado, ids); return ref == null ? null : nivelPorCota(ref, L); }
  /* OS VOTOS da seleção: cada elemento vota num nível. Com marca (de um nível que AINDA existe) vota nele; sem marca vota pela cota dele — a louça e a peça sempre, o tubo só quando a
     seleção não tem louça nem peça (tubo de esgoto sob a laje não puxa a origem para o pavimento de baixo: ver referenciaY) e só se não atravessa mais de um nível.
     Devolve { votos:{id:n}, marcados, total, porId } ou null. `marcados` = quantos votam por marca gravada. */
  function votosDe(estado, ids, L) {
    var T = HT(); if (!T || !T._int || !L.length) return null;
    var sel = T._int.colher(estado, ids), porId = {}, votos = {}, marcados = 0, total = 0, soTubo = !sel.familias.length && !sel.pecas.length, bloco = soTubo ? regraDaCota(estado, ids, L) : null;
    L.forEach(function (n) { if (n.id != null) porId[String(n.id)] = n; });
    function vota(n, porMarca) { if (!n) return; var k = String(n.id); votos[k] = (votos[k] || 0) + 1; total++; if (porMarca) marcados++; }
    function um(e, ys, ehTubo) {
      if (!e) return;
      if (e.nivelId != null && porId[String(e.nivelId)]) { vota(porId[String(e.nivelId)], true); return; }   // o nível apagado é ignorado e cai na regra da cota
      if (ehTubo) { if (soTubo) vota(bloco, false); return; }   // só tubos: os sem marca votam em BLOCO pela regra da cota da seleção (o tubo sob a laje não vira do pavimento de baixo)
      var ns = ys.map(function (y) { return nivelPorCota(num(y, 0), L); });
      if (ns.some(function (n) { return n !== ns[0]; })) return;   // atravessa mais de um nível: não vota
      vota(ns[0], false);
    }
    sel.familias.forEach(function (f) { um(f, [f.y], false); });
    sel.pecas.forEach(function (k) { um(k, [k.y], false); });
    sel.trechos.forEach(function (t) { um(t, [t.p1.y, t.p2.y], true); });
    return { votos: votos, marcados: marcados, total: total, porId: porId };
  }
  /* o vencedor: o mais votado do TOTAL; empate = a regra da cota (o comportamento de antes). Sem nenhuma marca na seleção: a regra da cota, byte a byte a de antes. */
  function origemDe(estado, ids, niveis) {
    var L = niveisDe(niveis); if (!L.length) return null;
    var regra = regraDaCota(estado, ids, L), v = votosDe(estado, ids, L);
    if (!v || !v.marcados) return regra;
    var ks = Object.keys(v.votos), mx = 0, topo = [];
    ks.forEach(function (k) { if (v.votos[k] > mx) mx = v.votos[k]; });
    ks.forEach(function (k) { if (v.votos[k] === mx) topo.push(k); });
    if (topo.length === 1) return v.porId[topo[0]];
    return regra || v.porId[topo[0]];
  }
  /* o pavimento de origem E o aviso para a tela: { origem, mistura, aviso } (aviso = texto ou null). Avisa SEMPRE que a seleção tem peças de pavimentos diferentes ou que a origem
     escolhida pela marca diverge da que a cota daria. */
  function origemInfo(estado, ids, niveis) {
    var L = niveisDe(niveis), og = origemDe(estado, ids, niveis), v = L.length ? votosDe(estado, ids, L) : null, aviso = null, mistura = [];
    if (v && v.marcados) {
      mistura = Object.keys(v.votos).map(function (k) { return { id: k, nome: v.porId[k].nome, n: v.votos[k] }; }).sort(function (a, b) { return b.n - a.n || v.porId[a.id].cota - v.porId[b.id].cota; });
      var regra = regraDaCota(estado, ids, L);
      if (mistura.length > 1) aviso = "A seleção tem peças de pavimentos diferentes (" + mistura.map(function (m) { return m.nome + ": " + plural(m.n, "peça", "peças"); }).join("; ") + "): usei " + (og ? og.nome : "o mais citado") + " (o mais citado) como origem" + (regra && og && regra.id !== og.id ? ", embora pela cota fosse " + regra.nome : "") + ". Troque a origem se não for esse.";
      else if (regra && og && String(regra.id) !== String(og.id)) aviso = "A seleção está gravada em " + og.nome + ", mas pela cota ela seria de " + regra.nome + ": usei " + og.nome + " (o pavimento gravado) como origem. Troque a origem se não for esse.";
    }
    return { origem: og, mistura: mistura, aviso: aviso };
  }

  /* ------------------------------------------------------------ a prumada */
  function vertical(t) { return !!(t && t.vertical); }
  function faixaY(t) { return [Math.min(num(t.p1.y, 0), num(t.p2.y, 0)), Math.max(num(t.p1.y, 0), num(t.p2.y, 0))]; }
  /* o trecho vertical existente do mesmo sistema, no mesmo x,z, que a cópia (faixa [y0,y1] já no pavimento de destino) cobriria em mais que K.sobrePrumada */
  function prumadaNoLugar(W, t, y0, y1, tolNo) {
    var achou = null;
    arr(W && W.instalacoes && W.instalacoes.trechos).forEach(function (u) {
      if (achou || !vertical(u) || u.sistema !== t.sistema) return;
      if (Math.abs(u.p1.x - t.p1.x) > tolNo || Math.abs(u.p1.z - t.p1.z) > tolNo) return;
      var f = faixaY(u), ov = Math.min(f[1], y1) - Math.max(f[0], y0);
      if (ov > K.sobrePrumada) achou = u;
    });
    return achou;
  }

  /* o estado SÓ com os tubos novos e os que existem na faixa de altura deles (o ligarPontas procura o alvo pela planta: sem este recorte ele ligaria o ramal
     do 3º pavimento no tubo de queda do térreo, que passa no mesmo x,z) */
  function soNaFaixa(W, novos) {
    var set = {}, y0 = Infinity, y1 = -Infinity, ins = (W && W.instalacoes) || {};
    novos.forEach(function (id) { set[String(id)] = 1; });
    arr(ins.trechos).forEach(function (t) { if (set[String(t.id)]) { var f = faixaY(t); y0 = Math.min(y0, f[0]); y1 = Math.max(y1, f[1]); } });
    var ficam = {}, tr = arr(ins.trechos).filter(function (t) { var f = faixaY(t), ok = !!set[String(t.id)] || (f[1] >= y0 - K.folgaFaixa && f[0] <= y1 + K.folgaFaixa); if (ok) ficam[String(t.id)] = 1; return ok; });
    var i2 = {}; Object.keys(ins).forEach(function (k) { i2[k] = ins[k]; });
    i2.trechos = tr;
    if (ins.acessorios) i2.acessorios = arr(ins.acessorios).filter(function (a) { return ficam[String(a.trecho)] && ficam[String(a.novoId)]; });
    var o2 = {}; Object.keys(W || {}).forEach(function (k) { o2[k] = W[k]; });
    o2.instalacoes = i2;
    return o2;
  }

  /* ------------------------------------------------------------ as pontas soltas da cópia */
  function ladoDe(t, p) { return d3(t.p1, p) <= K.tolPonta ? "p1" : (d3(t.p2, p) <= K.tolPonta ? "p2" : null); }
  function pontasLivresDe(B, estado, aval) {
    var R = null; try { R = B.rede(estado, aval || null); } catch (e) { R = null; }
    var por = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { por[String(t.id)] = t; });
    var out = [];
    if (R) arr(R.pontasLivres).forEach(function (p) { var t = por[String(p.trecho)]; if (!t) return; var l = ladoDe(t, p); if (l) out.push({ id: String(t.id), lado: l, p: { x: p.x, y: p.y, z: p.z } }); });
    return out;
  }
  function nomeSis(B, s) { return B && B.SISTEMAS && B.SISTEMAS[s] ? B.SISTEMAS[s].nome.toLowerCase() : String(s); }

  /* ------------------------------------------------------------ o motor */
  function opsCopiar(estado, ids, destinos, o) {
    o = o || {};
    var B = BI(), T = HT(), Hc = HC(), He = HE(), Hp = HPr();
    if (!B || !T || !T._int || !Hc || !He || !He._int || !Hp) return recusa("Os motores das instalações (cópia, ligação ou prumadas) não carregaram.");
    var origem = o.origem; if (!origem || !isFinite(+origem.cota)) return recusa("Escolha o pavimento de origem.");
    var aval = o.avaliarFam || null, tolLiga = num(o.tolLiga, K.tolLiga);
    var sel = T._int.colher(estado, ids), nInst = sel.trechos.length + sel.pecas.length + sel.acessorios.length;
    if (!nInst && !sel.familias.length) return recusa("Selecione tubos, conexões, registros ou louças para copiar.");
    var dest = arr(destinos).filter(function (d) { return d && isFinite(+d.cota); }).map(function (d) { return { id: d.id, nome: String(d.nome || "Pavimento"), cota: +d.cota }; });
    dest.sort(function (a, b) { return a.cota - b.cota; });
    if (!dest.length) return recusa("Marque ao menos um pavimento de destino.");

    var porPr = Hp.nomear(estado, aval, {}).porTrecho, tolNo = Hp.K.tolNo_m;
    var W = estado, usados = {}, hist = arr(o.ops).slice(), ops = [], avisos = [], resDest = [], mapas = [];
    dest.forEach(function (d) {
      var dy = r6(d.cota - num(origem.cota, 0)), pre = d.nome + ": ";
      var rD = { nome: d.nome, cota: d.cota, dy: dy, ids: [], ligados: 0, soltas: 0, recusadas: [], copiou: false };
      resDest.push(rD);
      if (Math.abs(dy) < K.tolDy) { avisos.push(pre + "é o mesmo pavimento da origem: nada copiado."); return; }

      /* 1) a prumada que já passa aqui não se duplica */
      var fora = {}, continua = {};
      sel.trechos.forEach(function (t) {
        var p = vertical(t) ? porPr[String(t.id)] : null; if (!p) return;
        var f = faixaY(t), u = prumadaNoLugar(W, t, f[0] + dy, f[1] + dy, tolNo);
        if (u) { fora[String(t.id)] = { t: t, u: u, p: p }; }
        else if (!p.auto) {
          if (!continua[p.nome]) { continua[p.nome] = 1; avisos.push(pre + "a prumada \"" + p.nome + "\" continua neste pavimento (a mesma prumada, o mesmo nome)."); }
        }
      });
      var nomesFora = {};
      Object.keys(fora).forEach(function (k) {
        var q = fora[k], nm = q.p.nome; nomesFora[nm] = (nomesFora[nm] || 0) + 1;
        rD.recusadas.push({ trecho: k, prumada: nm, existente: String(q.u.id) });
      });
      Object.keys(nomesFora).forEach(function (nm) {
        avisos.push(pre + "a prumada " + nm + " já passa neste pavimento: não copiei " + plural(nomesFora[nm], "trecho dela", "trechos dela") + " (a cópia ficaria em cima do tubo que existe); os ramais ligam nela.");
      });
      var idsCopiar = arr(ids).filter(function (id) { return !fora[String(id).replace(/^edit:/, "")]; });
      var selD = T._int.colher(W, idsCopiar), nInstD = selD.trechos.length + selD.pecas.length + selD.acessorios.length;
      if (!nInstD && !selD.familias.length) { avisos.push(pre + "nada para copiar (só prumada que já passa aqui)."); return; }

      /* 2) as instalações (o motor da cópia, com o dy) */
      var rI = null, dOps = [], novasFam = [], mapa = {};
      if (nInstD) {
        rI = T.opsTransformar(W, idsCopiar, { tipo: "mover", dx: 0, dz: 0 }, "copiar", { avaliarFam: aval, dy: dy, usados: usados, ops: hist, semTudo: true });
        if (!rI.ok) { avisos.push(pre + (rI.motivo || rI.erro || "o motor da cópia recusou") + " Nada foi copiado para este pavimento."); return; }
        rI.avisos.forEach(function (a) { if (/ponta(s)? (ficou|ficaram) solta/.test(a)) return; avisos.push(pre + a); });
        dOps = rI.ops.slice(); mapa = rI.mapaIds || {};
        /* RODADA 3: a cópia grava o pavimento de DESTINO (a do tubo/peça herdaria o da origem); destino sem id de nível = a cópia sai sem a marca */
        dOps.forEach(function (op) { if (op && (op.op === "trecho" || op.op === "peca")) { if (d.id != null) op.nivelId = String(d.id); else delete op.nivelId; } });
      }
      /* 3) as louças: a mesma cópia (transformar, mover 0,0) e o y novo */
      var fOps = [], novos = {};
      selD.familias.forEach(function (f) {
        var raiz = String(f.id).replace(/(-c\d+)+$/, ""), nid = B.idLivre(W, raiz, { sufixo: "-c", usados: usados, ops: hist.concat(ops, dOps) });
        novos[String(f.id)] = nid; var fc = cp(f); fc.id = nid; fc.y = r6(num(f.y, 0) + dy); delete fc.fixo;
        if (d.id != null) fc.nivelId = String(d.id); else delete fc.nivelId;   /* RODADA 3: a louça copiada é do pavimento de destino */
        novasFam.push(fc);
      });
      if (selD.familias.length) {
        fOps.push({ op: "transformar", ids: selD.familias.map(function (f) { return String(f.id); }), T: { tipo: "mover", dx: 0, dz: 0 }, copia: true, novos: novos });
        selD.familias.forEach(function (f) { fOps.push({ op: "instancia", id: novos[String(f.id)], y: r6(num(f.y, 0) + dy), nivelId: d.id != null ? String(d.id) : "" }); });
      }
      var opsD = fOps.concat(dOps);

      /* 4) o estado depois da cópia: instalações + louças novas */
      var Wc = null; try { Wc = He._int.estadoCom(W, dOps); } catch (eW) { Wc = null; }
      if (!Wc) { avisos.push(pre + "o editor recusaria as ops da cópia. Nada foi copiado para este pavimento."); return; }
      Wc.familias = arr(W.familias).concat(novasFam);
      var antes = {}; arr(W.instalacoes && W.instalacoes.trechos).forEach(function (t) { antes[String(t.id)] = 1; });
      var novosT = []; arr(Wc.instalacoes && Wc.instalacoes.trechos).forEach(function (t) { if (!antes[String(t.id)]) novosT.push(String(t.id)); });

      /* 5) a ligação nas prumadas/tubos que já passam aqui (nada de novo com novo) */
      var liga = null;
      if (novosT.length) {
        try { liga = Hc.ligarPontas(soNaFaixa(Wc, novosT), novosT, { avaliarFam: aval, ops: hist.concat(ops, opsD), tol: tolLiga, soExistentes: true }); }
        catch (eL) { liga = null; avisos.push(pre + "a ligação aos tubos que já existem não rodou (" + (eL && eL.message ? eL.message : eL) + "): os ramais ficam soltos."); }
      }
      var Wd = Wc;
      if (liga && liga.ok) {
        opsD = opsD.concat(liga.ops);
        try { Wd = He._int.estadoCom(Wc, liga.ops) || Wc; } catch (eD) { Wd = Wc; }
        Wd.familias = Wc.familias;
        rD.ligados = liga.ligados.length;
        liga.avisos.forEach(function (a) { if (/^Não liguei o tubo novo/.test(a)) return; avisos.push(pre + a); });
      }
      /* 6) o que ficou solto: pontas do ramal copiado que no pavimento de ORIGEM estavam ligadas em algo (o que não era da seleção) */
      var inv = {}; Object.keys(mapa).forEach(function (k) { inv[String(mapa[k])] = k; });
      var livresOrig = pontasLivresDe(B, W, aval), livreEm = {}; livresOrig.forEach(function (q) { livreEm[q.id + "|" + q.lado] = 1; });
      var novosSet = {}; novosT.forEach(function (id) { novosSet[id] = 1; });
      var recus = arr(liga && liga.recusados), prumDepois = Hp.nomear(Wd, aval, {});
      var trDepois = arr(Wd.instalacoes && Wd.instalacoes.trechos);
      pontasLivresDe(B, Wd, aval).forEach(function (q) {
        if (!novosSet[q.id]) return;
        var src = inv[q.id]; if (src == null || livreEm[src + "|" + q.lado]) return;   /* já era ponta livre na origem: não é ligação perdida */
        var t = null; trDepois.forEach(function (u) { if (String(u.id) === q.id) t = u; });
        var melhor = null;
        trDepois.forEach(function (u) { if (novosSet[String(u.id)] || !t || u.sistema !== t.sistema) return; var dd = distSeg3(q.p, u.p1, u.p2); if (!melhor || dd < melhor.d) melhor = { u: u, d: dd }; });
        rD.soltas++;
        var msg = pre + "ramal do " + d.nome + ": ponta solta";
        if (melhor && melhor.d <= K.raioAviso) {
          var pr = prumDepois.de(String(melhor.u.id)), nome = pr ? pr.nome : String(melhor.u.id);
          msg += " a " + cm(melhor.d) + " cm da " + nome;
          var rc = null; recus.forEach(function (r) { if (r.novo === q.id && r.lado === q.lado && String(r.alvo) === String(melhor.u.id)) rc = r; });
          if (rc) msg += " (" + String(rc.motivo).replace(/\.$/, "") + ")";
          else if (melhor.d > tolLiga) msg += " (a ligação automática só alcança " + cm(tolLiga) + " cm: a cópia não pode se afastar da louça); ligue com Ligar A→B";
          else msg += "; ligue com Ligar A→B";
        } else msg += ": não há tubo de " + (t ? nomeSis(B, t.sistema) : "mesmo sistema") + " por perto neste pavimento; ligue com Ligar A→B";
        avisos.push(msg.replace(pre + pre, pre));
      });

      rD.ids = novosT.concat(Object.keys(novos).map(function (k) { return novos[k]; }));
      rD.copiou = true; rD.itens = rI ? rI.itens : { trechos: 0, pecas: 0, acessorios: 0 }; rD.loucas = selD.familias.length;
      ops = ops.concat(opsD); mapas.push({ destino: d.nome, mapaIds: mapa, novasLoucas: novos });
      W = Wd;
    });

    var feitos = resDest.filter(function (r) { return r.copiou; });
    if (!feitos.length) return { ok: true, vazio: true, motivo: avisos[0] || "Nada foi copiado.", ops: [], lote: null, avisos: avisos, resumo: "", destinos: resDest, mapas: mapas };
    /* a conferência final: nenhum nome de prumada em duas prumadas */
    var fim = Hp.nomear(W, aval, {}).lista, nomes = {}, rep = [];
    fim.forEach(function (p) { if (p.segue) return; nomes[p.nome] = (nomes[p.nome] || 0) + 1; });
    Object.keys(nomes).forEach(function (n) { if (nomes[n] > 1) rep.push(n); });
    if (rep.length) avisos.push("Atenção: o nome " + rep.join(", ") + " ficou em mais de uma prumada depois da cópia — confira com Nome da prumada.");
    var tot = { t: 0, p: 0, a: 0, f: 0, l: 0, s: 0 };
    feitos.forEach(function (r) { tot.t += r.itens.trechos; tot.p += r.itens.pecas; tot.a += r.itens.acessorios; tot.f += r.loucas; tot.l += r.ligados; tot.s += r.soltas; });
    var partes = []; if (tot.t) partes.push(plural(tot.t, "tubo", "tubos")); if (tot.p) partes.push(plural(tot.p, "peça", "peças")); if (tot.a) partes.push(plural(tot.a, "registro", "registros")); if (tot.f) partes.push(plural(tot.f, "louça", "louças"));
    var resumo = "Copiado para " + plural(feitos.length, "pavimento", "pavimentos") + " (" + feitos.map(function (r) { return r.nome; }).join(", ") + "): " + partes.join(", ") + " por pavimento"
      + (tot.l ? "; " + plural(tot.l, "ponta ligada", "pontas ligadas") + " nos tubos que já passam" : "") + (tot.s ? "; " + plural(tot.s, "ponta solta", "pontas soltas") + " (veja os avisos)" : "") + ".";
    return { ok: true, ops: ops, lote: lote(ops, "Copiar para " + feitos.map(function (r) { return r.nome; }).join(", ")), avisos: avisos, resumo: resumo, destinos: resDest, mapas: mapas, estadoDepois: W };
  }
  /* ------------------------------------------------------------ ATRIBUIR PAVIMENTO (rodada 3 do Hidro, 02/12/2026)
     Grava o `nivelId` escolhido nos tubos, peças e louças da seleção SEM MOVER NADA: tubo e peça vão por instAlterar { nivelId } (o único campo que a op toca); a louça por
     instancia { nivelId }. Nenhuma coordenada muda (provado byte a byte em tools/test-hid-nivelid.js). Um lote = um Ctrl+Z. O que já está no pavimento escolhido fica de fora.
     niveis (opcional) = a lista do projeto: com ela o motor recusa um pavimento que não existe mais. */
  function opsAtribuir(estado, ids, nivel, o) {
    o = o || {}; var T = HT();
    if (!T || !T._int) return recusa("O motor das instalações não carregou.");
    if (!nivel || nivel.id == null || nivel.id === "") return recusa("Escolha o pavimento.");
    if (o.niveis && !niveisDe(o.niveis).some(function (n) { return String(n.id) === String(nivel.id); })) return recusa("Esse pavimento não existe mais no projeto.");
    var sel = T._int.colher(estado, ids), nid = String(nivel.id), ops = [], jaTem = 0, tr = 0, pc = 0, lf = 0;
    sel.trechos.forEach(function (t) { if (String(t.nivelId) === nid) { jaTem++; return; } ops.push({ op: "instAlterar", id: String(t.id), nivelId: nid }); tr++; });
    sel.pecas.forEach(function (k) { if (String(k.nivelId) === nid) { jaTem++; return; } ops.push({ op: "instAlterar", id: String(k.id), nivelId: nid }); pc++; });
    sel.familias.forEach(function (f) { if (String(f.nivelId) === nid) { jaTem++; return; } ops.push({ op: "instancia", id: String(f.id), nivelId: nid }); lf++; });
    if (!ops.length) return { ok: true, vazio: true, motivo: jaTem ? "Tudo o que foi selecionado já está em " + nivel.nome + "." : "Selecione tubos, peças ou louças para atribuir ao pavimento.", ops: [], lote: null, n: 0, jaTem: jaTem, resumo: "" };
    var partes = []; if (tr) partes.push(plural(tr, "tubo", "tubos")); if (pc) partes.push(plural(pc, "peça", "peças")); if (lf) partes.push(plural(lf, "louça", "louças"));
    return { ok: true, vazio: false, ops: ops, lote: lote(ops, "Atribuir pavimento: " + nivel.nome, "atribuir-pavimento"), n: ops.length, jaTem: jaTem, registros: sel.acessorios.length,
             resumo: partes.join(", ") + " atribuído" + (ops.length === 1 ? "" : "s") + " a " + nivel.nome + " (nada mudou de lugar)." + (sel.acessorios.length ? " " + plural(sel.acessorios.length, "registro não tem", "registros não têm") + " pavimento próprio: " + (sel.acessorios.length === 1 ? "acompanha" : "acompanham") + " os tubos que dividem." : "") };
  }
  /* ------------------------------------------------------------ O PAVIMENTO DA PEÇA CRIADA NUMA PLANTA (rodada 3)
     O ponto único de entrada das ops novas (js/bim.js editOp) chama isto com o nível da planta ativa. Grava `nivelId` em tubo, peça e louça de instalação (família hid-*, não
     hospedada) NOVOS — id que ainda não existe no projeto —, e NUNCA sobrescreve um nivelId já gravado (cópia para outro pavimento, dividir e estender herdam o deles).
     Sem nível claro (3D, corte, nível que não existe) não grava. Entra em lotes (ops de dentro). Devolve quantas ops marcou. */
  function carimbar(op, nivelId, estado, niveis) {
    if (!op || nivelId == null || nivelId === "") return 0;
    var fx = faixaDoNivel(nivelId, niveis); if (!fx) return 0;   /* sem a lista de níveis (ou nível que não existe) não dá para afirmar a cota: não grava */
    var ja = {}, ins = (estado && estado.instalacoes) || {}, tubos = arr(ins.trechos);
    [ins.trechos, ins.pecas, estado && estado.familias].forEach(function (l) { arr(l).forEach(function (x) { if (x && x.id != null) ja[String(x.id)] = 1; }); });
    /* o tubo NOVO que cabe inteiro dentro de um tubo que já existe é pedaço dele (dividir, partir nas conexões, a cópia que parte a prumada): o derivado herda a marca do original, ou fica sem */
    function pai(o) {
      if (!o.p1 || !o.p2) return null;
      for (var i = 0; i < tubos.length; i++) {
        var t = tubos[i]; if (!t || !t.p1 || !t.p2) continue;
        if (distSeg3(o.p1, t.p1, t.p2) <= K.tolDerivado && distSeg3(o.p2, t.p1, t.p2) <= K.tolDerivado) return t;
      }
      return null;
    }
    var n = 0;
    (function ver(o) {
      if (!o) return;
      if (o.op === "lote") { arr(o.ops).forEach(ver); return; }
      var ehInst = o.op === "trecho" || o.op === "peca" || (o.op === "familia" && !o.host && /^hid-/.test(String(o.famId || "")));
      if (!ehInst || o.id == null || ja[String(o.id)]) return;
      if (o.nivelId != null && o.nivelId !== "") return;
      var ys;
      if (o.op === "trecho") {
        var p = pai(o);
        if (p) { if (p.nivelId != null && p.nivelId !== "") o.nivelId = String(p.nivelId); return; }
        if (!o.p1 || !o.p2) return;
        ys = [o.p1.y, o.p2.y];
      } else ys = [o.y];
      if (!dentroDaFaixa(ys, fx)) return;   /* fora da faixa do pavimento da planta (ou trecho vertical que atravessa mais de um nível): nada */
      o.nivelId = String(nivelId); n++;
    })(op);
    return n;
  }
  function idLote() { return "pv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }   // hid:ok base 36 do sufixo
  function lote(ops, pedido, origem) { return { op: "lote", id: idLote(), origem: origem || "copiar-pavimentos", pedido: pedido || "Copiar para pavimentos", ops: arr(ops).slice() }; }
  /* o que um "Atribuir pavimento" GRAVARIA na seleção: tubos, peças e louças levam a marca; o registro (acessório) não tem pavimento próprio — acompanha os dois tubos que divide */
  function contarAtribuivel(estado, ids) {
    var T = HT(); if (!T || !T._int) return { gravaveis: 0, registros: 0 };
    var sel = T._int.colher(estado, ids);
    return { gravaveis: sel.trechos.length + sel.pecas.length + sel.familias.length, registros: sel.acessorios.length };
  }

  /* ⚠ O NÍVEL DA PEÇA DE ONDE O TRAÇO SAI (14/12/2026, print de cliente: bacia no térreo, tubo de esgoto subindo até o telhado).
     Com a vista da COBERTURA ativa, o "+" do ponto da bacia (ou o clique nela) começava o traço na altura de trabalho medida do nível
     DA VISTA: a perna embutida (biminstui pernaAparelho) ia do ponto da bacia até a cobertura, e todo o resto do traço seguia lá em cima.
     A altura de trabalho é do PAVIMENTO ONDE A PEÇA ESTÁ: a marca `nivelId` gravada nela (se o nível ainda existe e a cota dela cabe na
     faixa) ou, sem marca, o nível pela cota (a mesma régua do Copiar para pavimentos). Cobertura/telhado/terreno não são pavimento (niveisDe).
     `alvo` = o alvo do clique do Tubo: { tipo: "aparelho", famInst } ou { tipo: "peca", id }. Devolve { id, nome, cota, porMarca } | null
     (sem a lista de níveis, ou alvo que não é peça: null — quem chama fica com o nível da vista, como antes). */
  function nivelDaPeca(estado, alvo, niveis) {
    var L = niveisDe(niveis); if (!L.length || !alvo || !estado) return null;
    var e = null, y = null;
    if (alvo.tipo === "aparelho" && alvo.famInst != null) {
      e = arr(estado.familias).filter(function (f) { return f && String(f.id) === String(alvo.famInst); })[0] || null;
      y = e ? num(e.y, null) : null;
    } else if (alvo.tipo === "peca" && alvo.id != null) {
      e = arr((estado.instalacoes || {}).pecas).filter(function (k) { return k && String(k.id) === String(alvo.id); })[0] || null;
      y = e ? num(e.y, null) : null;
    }
    if (!e || y == null || !isFinite(y)) return null;
    /* ⚠ REVISÃO (14/12/2026): o forro não é pavimento (o chuveiro de teto fica NA cota do forro e caía nele) */
    L = L.filter(function (q) { return !/forro/i.test(q.nome); }); if (!L.length) return null;
    var louca = alvo.tipo === "aparelho";
    /* a marca vale da faixa do nível até a cota do PRÓXIMO nível (a faixa do Copiar termina folgaOrigem antes: o chuveiro a 2,20 m num pé-direito de 2,70 m ficava fora dela) */
    if (e.nivelId != null && e.nivelId !== "") {
      var fx = faixaDoNivel(e.nivelId, niveis);
      if (fx && fx.nivel && !/forro/i.test(fx.nivel.nome) && y >= fx.lo - K.tolPonta && y < fx.hi + K.folgaOrigem - K.tolPonta) return { id: fx.nivel.id, nome: fx.nivel.nome, cota: fx.nivel.cota, porMarca: true };
    }
    /* ⚠ REVISÃO (14/12/2026): a LOUÇA (família) fica no piso ou ACIMA dele (chuveiro a 2,20 m, lavatório a 0,80 m): o nível dela é o mais alto com cota até a
       altura dela (+ tolDy), SEM a folga de 0,5 m — com a folga o chuveiro de um pé-direito de 2,70 m caía no pavimento de cima e o traço de quem estava na vista
       certa mudava de nível. A folga fica para a PEÇA (caixa sifonada, ralo): ela desce abaixo do piso acabado. */
    var n = null;
    if (louca) { L.forEach(function (q) { if (q.cota <= y + K.tolDy) n = q; }); n = n || L[0]; }
    else n = nivelPorCota(y, L);
    return n ? { id: n.id, nome: n.nome, cota: n.cota, porMarca: false } : null;
  }

  var HidPavimentos = { VERSAO: 2, K: K, niveisDe: niveisDe, nivelDaPeca: nivelDaPeca, origemDe: origemDe, origemInfo: origemInfo, opsCopiar: opsCopiar, opsAtribuir: opsAtribuir, carimbar: carimbar, lote: lote, referenciaY: referenciaY, faixaDoNivel: faixaDoNivel, marcaVale: marcaVale, contarAtribuivel: contarAtribuivel };
  /* hid:geometria-fim */
  global.HidPavimentos = HidPavimentos;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPavimentos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
