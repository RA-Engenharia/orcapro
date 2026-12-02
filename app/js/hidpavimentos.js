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
  /* o nível que os próprios elementos da seleção guardam (nivelId de louça, peça ou tubo), quando guardam: o mais citado */
  function nivelGuardado(estado, ids, L) {
    var T = HT(); if (!T || !T._int) return null;
    var sel = T._int.colher(estado, ids), cont = {}, melhor = null;
    sel.familias.concat(sel.pecas, sel.trechos).forEach(function (e) { if (e && e.nivelId != null) cont[String(e.nivelId)] = (cont[String(e.nivelId)] || 0) + 1; });
    Object.keys(cont).forEach(function (k) { if (!melhor || cont[k] > cont[melhor]) melhor = k; });
    if (melhor == null) return null;
    for (var i = 0; i < L.length; i++) if (L[i].id === melhor) return L[i];
    return null;
  }
  function origemDe(estado, ids, niveis) {
    var L = niveisDe(niveis); if (!L.length) return null;
    var guardado = nivelGuardado(estado, ids, L); if (guardado) return guardado;
    var ref = referenciaY(estado, ids); if (ref == null) return null;
    var esc = null; L.forEach(function (n) { if (n.cota <= ref + K.folgaOrigem) esc = n; });
    return esc || L[0];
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
      }
      /* 3) as louças: a mesma cópia (transformar, mover 0,0) e o y novo */
      var fOps = [], novos = {};
      selD.familias.forEach(function (f) {
        var raiz = String(f.id).replace(/(-c\d+)+$/, ""), nid = B.idLivre(W, raiz, { sufixo: "-c", usados: usados, ops: hist.concat(ops, dOps) });
        novos[String(f.id)] = nid; var fc = cp(f); fc.id = nid; fc.y = r6(num(f.y, 0) + dy); delete fc.fixo; novasFam.push(fc);
      });
      if (selD.familias.length) {
        fOps.push({ op: "transformar", ids: selD.familias.map(function (f) { return String(f.id); }), T: { tipo: "mover", dx: 0, dz: 0 }, copia: true, novos: novos });
        selD.familias.forEach(function (f) { fOps.push({ op: "instancia", id: novos[String(f.id)], y: r6(num(f.y, 0) + dy) }); });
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
    fim.forEach(function (p) { nomes[p.nome] = (nomes[p.nome] || 0) + 1; });
    Object.keys(nomes).forEach(function (n) { if (nomes[n] > 1) rep.push(n); });
    if (rep.length) avisos.push("Atenção: o nome " + rep.join(", ") + " ficou em mais de uma prumada depois da cópia — confira com Nome da prumada.");
    var tot = { t: 0, p: 0, a: 0, f: 0, l: 0, s: 0 };
    feitos.forEach(function (r) { tot.t += r.itens.trechos; tot.p += r.itens.pecas; tot.a += r.itens.acessorios; tot.f += r.loucas; tot.l += r.ligados; tot.s += r.soltas; });
    var partes = []; if (tot.t) partes.push(plural(tot.t, "tubo", "tubos")); if (tot.p) partes.push(plural(tot.p, "peça", "peças")); if (tot.a) partes.push(plural(tot.a, "registro", "registros")); if (tot.f) partes.push(plural(tot.f, "louça", "louças"));
    var resumo = "Copiado para " + plural(feitos.length, "pavimento", "pavimentos") + " (" + feitos.map(function (r) { return r.nome; }).join(", ") + "): " + partes.join(", ") + " por pavimento"
      + (tot.l ? "; " + plural(tot.l, "ponta ligada", "pontas ligadas") + " nos tubos que já passam" : "") + (tot.s ? "; " + plural(tot.s, "ponta solta", "pontas soltas") + " (veja os avisos)" : "") + ".";
    return { ok: true, ops: ops, lote: lote(ops, "Copiar para " + feitos.map(function (r) { return r.nome; }).join(", ")), avisos: avisos, resumo: resumo, destinos: resDest, mapas: mapas, estadoDepois: W };
  }
  function idLote() { return "pv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }   // hid:ok base 36 do sufixo
  function lote(ops, pedido) { return { op: "lote", id: idLote(), origem: "copiar-pavimentos", pedido: pedido || "Copiar para pavimentos", ops: arr(ops).slice() }; }

  var HidPavimentos = { VERSAO: 1, K: K, niveisDe: niveisDe, origemDe: origemDe, opsCopiar: opsCopiar, lote: lote, referenciaY: referenciaY };
  /* hid:geometria-fim */
  global.HidPavimentos = HidPavimentos;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPavimentos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
