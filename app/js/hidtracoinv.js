/* =====================================================================
 * hidtracoinv.js — INVARIANTES DO TRAÇADO AUTOMÁTICO (21/12/2026). Motor PURO, ES5, Node-testável.
 *
 * Pedido de 21/12/2026, depois do HID-R00 de 21/12/2026 (banheiro térreo com lavatório + bacia de caixa acoplada e caixa
 * d'água de 1000 L): "rodou o traçado automático num ambiente com área molhada → OBRIGATORIAMENTE sai com caixa sifonada,
 * ventilação e esgoto em árvore; com caixa d'água, a água fria SEMPRE sai ligada até cada ponto. Se não conseguir, RECUSA
 * com motivo claro — nunca entrega projeto incompleto como se estivesse pronto".
 *
 * Por que existe: o planejar (js/hidkitui.js) deixava o cômodo cujo traçado NÃO fechou "como estava" (só as esperas dos kits)
 * e ainda devolvia ok — a prévia aplicava um projeto sem caixa sifonada, sem ventilação, com a cruzeta do kit e tubos soltos,
 * e só o documento (HID-R00) acusava "NÃO LIBERADO". Este validador roda SEMPRE no fim do automático e nomeia cada falta.
 *
 *   HidTracoInv.validar({ estado, avaliarFam, ambientes[] (os R do HidAmbiente.ligar), aparelhos[] (ids do escopo) })
 *     → { ok, falhas: [{ chave, texto, elementos[] }] }
 *
 * Invariantes:
 *  I1 área molhada (cômodo com aparelho de esgoto que não seja só pia de cozinha): o traçado do cômodo FECHOU e tem caixa
 *     sifonada (ou ralo sifonado);
 *  I2 cômodo com bacia ou caixa sifonada: tem ventilação (trecho de ventilação do cômodo);
 *  I3 esgoto em árvore: nenhum nó com 2 saídas, nenhum ciclo (a mesma regra do HidES);
 *  I4 declividade: todo trecho horizontal de esgoto tem inclinação definida e ≥ a mínima do DN (BimInst.abaixoDaMinima);
 *  I5 água fria com caixa d'água no modelo: todo ponto de água fria dos aparelhos do escopo tem tubo e está ligado, pelo
 *     grafo, à saída de uma caixa d'água (nenhum trecho solto entre a caixa e o ponto).
 *  I7 (26/12/2026) tubo nenhum do traçado ATRAVESSA outro tubo do modelo (js/hidconflito.js entreTubos): o choque que sobrou vai nomeado, com o lugar.
 * Nenhum número de norma aqui: a declividade vem do BimInst (a regra do modelador, NBR 8160).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  var UM_PAVIMENTO = 2;   // hid:ok m: aparelhos a menos de 2 m de altura entre si = o mesmo pavimento (geometria, não norma)
  var RE_RES = /^hid-caixa-dagua|reservatorio/;
  /* o que fica na laje junto da caixa d'água e não faz dali um pavimento (26/12/2026: a base de apoio da caixa sobre a laje com platibanda contava como aparelho no "2º pavimento";
     a casa térrea deixava de ser térrea e o Traçar parava de pôr o ventilador primário DN 100) */
  var RE_EQUIP = /^hid-(base-caixa|torneira-boia|cisterna|bomba|motobomba|pressurizador|central-agua|boiler|aquecedor|registro|valvula|sn-|tela-ponta)/;

  function famDe(estado, id) { return arr(estado && estado.familias).filter(function (f) { return String(f.id) === String(id); })[0] || null; }
  function ehBacia(f) { return !!f && /bacia/.test(String(f.famId)); }

  function validar(e) {
    e = e || {};
    var est = e.estado, aval = e.avaliarFam, falhas = [], BI = dep("BimInst", "./biminst.js"), Gr = dep("HidGrafo", "./hidgrafo.js"), HA = dep("HidAmbiente", "./hidambiente.js");
    function falha(chave, texto, els) { falhas.push({ chave: chave, texto: texto, elementos: arr(els).map(String) }); }
    if (!est || !BI) return { ok: false, falhas: [{ chave: "inv.motores", texto: "validador do traçado sem o estado ou o BimInst", elementos: [] }] };
    var trechos = arr(est.instalacoes && est.instalacoes.trechos), pecas = arr(est.instalacoes && est.instalacoes.pecas);

    /* a caixa conta só LIGADA: um trecho de esgoto encosta nela (revisão item 9 — a caixa solta no cômodo não é desconector de nada) */
    var CAP = (BI.PECAS && BI.PECAS.caixa_sifonada && BI.PECAS.caixa_sifonada.captura) || BI.TOL;
    function ligadaAoEsgoto(p) { return trechos.some(function (t) { return t.sistema === "esgoto" && [t.p1, t.p2].some(function (q) { return q && Math.sqrt((q.x - p.x) * (q.x - p.x) + (q.z - p.z) * (q.z - p.z)) <= CAP; }); }); }
    /* I1/I2 — por cômodo traçado */
    arr(e.ambientes).forEach(function (R) {
      if (!R) return;
      /* ⚠ revisão 21/12/2026 (item 1): o cômodo que NÃO fechou e nem achou o ambiente (piso não achado) saía antes desta conferência — plano ok sem
         caixa, sem ventilação e sem esgoto. Sem ambiente, recusa pelo que houver: a semente e as pendências */
      /* o aparelho que outro cômodo LIGOU (a pia que entrou no ambiente vizinho) não é falta: só o que ninguém ligou */
      var ligadoPorOutro = R._seed != null && arr(e.ambientes).some(function (Q) { return Q && Q !== R && Q.ok && Q.ambiente && arr(Q.ambiente.aparelhos).some(function (a) { return String(a && a.id != null ? a.id : a) === String(R._seed); }); });
      if (!R.ambiente) { if (!R.ok && !ligadoPorOutro) falha("inv.ambiente_nao_fechou", "o traçado do aparelho " + (R._seed != null ? R._seed : "?") + " não fechou (" + (arr(R.pendencias).map(function (p) { return p.motivo || p.texto; })[0] || "cômodo não identificado") + ")", R._seed != null ? [R._seed] : []); return; }
      var idA = String(R.ambiente.id), aps = arr(R.ambiente.aparelhos).map(function (a) { return famDe(est, a && a.id != null ? a.id : a); }).filter(Boolean);
      var nomeA = "Ambiente " + idA;
      /* cozinha (pia/cuba → caixa de gordura) e área de serviço (tanque/máquina com sifão próprio) sem bacia, chuveiro, banheira ou ralo: o
         desconector é o sifão do aparelho (NBR 8160) — a caixa sifonada obrigatória vale para o cômodo de BANHO (decisão a confirmar com o RT) */
      /* a bacia SOZINHA tem fecho hídrico próprio e vai direto ao ramal: não há desconector a pôr. A caixa sifonada é obrigatória quando o cômodo de
         banho tem aparelho que descarrega nela (lavatório, chuveiro, banheira, bidê, ralo; a ducha higiênica não tem esgoto e o mictório tem sifão integrado) */
      var soPia = !aps.some(function (f) { return /lavatorio|chuveiro|banheira|ralo|bide/.test(String(f.famId)); });
      var temBacia = aps.some(ehBacia);
      if (!R.ok) { falha("inv.ambiente_nao_fechou", nomeA + ": o traçado do cômodo não fechou (" + (arr(R.pendencias).map(function (p) { return p.motivo || p.texto; })[0] || "sem rota") + ")", aps.map(function (f) { return f.id; })); return; }
      var opsA = arr(R.ops), csNoModelo = pecas.some(function (p) { return (p.peca === "caixa_sifonada" || p.peca === "ralo_sifonado") && ligadaAoEsgoto(p) && (String(p.amb) === idA || (R.caixaSifonada && String(p.id) === String(R.caixaSifonada.id))); });
      var temCS = !!(R.caixaSifonada && R.caixaSifonada.id) || csNoModelo || aps.some(function (f) { return /caixa-sifonada|ralo-sifonado/.test(String(f.famId)); });   /* a caixa sifonada posta como FAMÍLIA */
      if (!soPia && !temCS) falha("inv.caixa_sifonada", nomeA + ": área molhada sem caixa sifonada (NBR 8160) — o traçado não pôs o desconector do cômodo (" + aps.map(function (f) { return f.famId; }).join(", ") + ")", aps.map(function (f) { return f.id; }));
      var temVent = opsA.some(function (o) { return o && o.op === "trecho" && o.sistema === "ventilacao"; }) || trechos.some(function (t) { return t.sistema === "ventilacao" && String(t.amb) === idA; }) || !!(R.ventilacao && R.ventilacao.coluna)
        || trechos.some(function (t) { return t.sistema === "ventilacao" && arr(R.ventMantida).indexOf(String(t.id)) >= 0; });   /* a que a pessoa ajustou e ficou (js/hidmanter.js) */
      if ((temBacia || temCS) && !temVent) falha("inv.ventilacao", nomeA + ": sem ramal/coluna de ventilação (NBR 8160 4.3) — " + (temBacia ? "a bacia" : "a caixa sifonada") + " ficaria sem ventilação", aps.map(function (f) { return f.id; }));
    });

    /* I3 — esgoto em árvore */
    var A = null; try { var fA = HA && (HA.arvoreEsgoto || (HA._int && HA._int.arvoreEsgoto)); A = fA ? fA(est, aval) : null; } catch (eA) { A = null; }
    if (!A) falha("inv.esgoto_sem_conferencia", "não consegui conferir se o esgoto é árvore (HidAmbiente/HidGrafo não carregou)", []);
    /* ⚠ só o que o TRAÇADO criou (e.novos = ids dos trechos do lote; sem a lista, tudo): o tubo desenhado à mão pelo usuário (uma barreira, um
       ramal dele) é dele — o validador não recusa o traçado pelo desenho alheio (o Verificar sistemas aponta) */
    var novos = e.novos || null;
    function ehNovo(id) { return !novos || !!novos[String(id)] || !!novos[String(id).replace(/(#\d+|b)$/, "")]; }
    function noNovo(n) { return !A.G || !A.G.nos[n] ? true : arr(A.G.nos[n].arestas).some(function (a) { var x = A.G.arestas[a]; return x && ehNovo(x.trecho); }); }
    if (A && !A.ok) {
      var div = arr(A.divide).filter(noNovo), cic = Object.keys(A.restam || {}).filter(noNovo);
      if (div.length) falha("inv.esgoto_divide", "o esgoto se divide em " + div.length + " nó(s) (" + div.slice(0, 3).join(", ") + "): esgoto só se junta, nunca se divide", []);   // hid:ok até 3 nós citados no texto
      if (cic.length) falha("inv.esgoto_ciclo", "o esgoto tem um ciclo: " + cic.length + " nó(s) fora do escoamento", []);
    }

    /* I4 — declividade definida e ≥ mínima em todo horizontal de esgoto */
    trechos.forEach(function (t) {
      if (t.sistema !== "esgoto" || t.vertical || !ehNovo(t.id)) return;
      if (t.inclinacao == null || !isFinite(+t.inclinacao)) { falha("inv.declividade", "trecho de esgoto " + t.id + " (DN " + t.dn + ") sem declividade definida (cota de montante = jusante)", [t.id]); return; }
      if (+t.inclinacao <= 0 || BI.abaixoDaMinima("esgoto", t.dn, t.inclinacao)) falha("inv.declividade", "trecho de esgoto " + t.id + " (DN " + t.dn + ") com " + String(Math.round(+t.inclinacao * 100) / 100).replace(".", ",") + " % — abaixo da mínima de " + String(BI.inclinacaoMinima("esgoto", t.dn)).replace(".", ",") + " % (NBR 8160)", [t.id]);
    });

    /* I5 — água fria contínua da caixa d'água até cada ponto */
    var reserv = arr(est.familias).filter(function (f) { return RE_RES.test(String(f.famId)); });
    var esc = {}; arr(e.aparelhos).forEach(function (id) { esc[String(id)] = 1; });
    var Rd = null; if (aval) { try { Rd = BI.rede(est, aval); } catch (eR) { Rd = null; } }
    /* o ponto de água fria sem tubo é falta COM ou SEM caixa d'água (revisão item 3) */
    if (Rd) arr(Rd.conectoresLivres).forEach(function (k) { if (k.sistema === "agua_fria" && esc[String(k.famInst)]) falha("inv.af_ponto_sem_tubo", "ponto de água fria de " + k.famInst + " sem tubo", [k.famInst]); });
    if (reserv.length && Gr && aval) {
      if (Rd) {
        var G = null; try { G = Gr.montar(Rd, est, ["agua_fria"]); } catch (eG) { G = null; }
        if (G) {
          var idsRes = {}; reserv.forEach(function (f) { idsRes[String(f.id)] = 1; });
          var viz = {}; G.ordemN.forEach(function (n) { viz[n] = []; });
          G.ordemA.forEach(function (a) { var x = G.arestas[a]; viz[x.a].push(x.b); viz[x.b].push(x.a); });
          var vis = {}, fila = G.ordemN.filter(function (n) { var ap = G.nos[n].aparelho; return ap && idsRes[String(ap.famInst)] && /^saida\d*$/.test(String(ap.cid)); });   /* só a(s) SAÍDA(S) de consumo, não a entrada da boia (revisão item 8) */
          fila.forEach(function (n) { vis[n] = 1; });
          /* o aparelho de DOIS conectores de água (a válvula de descarga: entra a água, sai o tubo de descarga para a bacia) é um nó só no
             escoamento: chegou a água num conector dele, chegou nos outros — senão a bacia com válvula aparecia "sem caixa" */
          var porFam = {}; G.ordemN.forEach(function (n) { var ap = G.nos[n].aparelho; if (ap && !idsRes[String(ap.famInst)]) (porFam[String(ap.famInst)] = porFam[String(ap.famInst)] || []).push(n); });
          while (fila.length) {
            var n0 = fila.shift(), ap0 = G.nos[n0].aparelho, irm = ap0 && !idsRes[String(ap0.famInst)] ? porFam[String(ap0.famInst)] : [];
            viz[n0].concat(irm || []).forEach(function (m) { if (!vis[m]) { vis[m] = 1; fila.push(m); } });
          }
          var semCaixa = {};
          G.ordemN.forEach(function (n) { var ap = G.nos[n].aparelho; if (ap && esc[String(ap.famInst)] && !idsRes[String(ap.famInst)] && !vis[n]) semCaixa[String(ap.famInst)] = 1; });
          Object.keys(semCaixa).forEach(function (id) { falha("inv.af_sem_caixa", "o ponto de água fria de " + id + " não está ligado à caixa d'água (" + Object.keys(idsRes).join(", ") + "): falta trecho entre a saída da caixa e o ponto — a pressão não pode ser calculada", [id]); });
        }
      }
    }
    /* I6 — TODA edificação com bacia: existe um ventilador primário DN >= a regra (es8160 ventilador_predio_terreo_dn = 100)
       É GARANTIA DO TRAÇADO AUTOMÁTICO (prática da RA): a 4.3.11 pede o ventilador, mas não fixa o DN; quem desenha à mão com DN 75 atende.
      
       LIGADO ao esgoto — o TVP de fora (tomada no subcoletor) ou o tubo de queda prolongado (pé no topo do TQ). ⚠ revisão 21/12: antes bastava
       "algum trecho de ventilação DN 100" em qualquer lugar (um DN 100 solto passava) e só em térrea, decidida pela diferença de cota entre as
       bacias (o sobrado com bacia só em cima passava como térreo e o sobrado com bacias nos dois andares ficava sem exigência) */
    var bacias = arr(est.familias).filter(function (f) { return esc[String(f.id)] && /bacia/.test(String(f.famId)); });
    if (bacias.length) {
      var NN = dep("HidNormas", "./hidnormas.js"), dn100 = null;
      try { var cq = NN && NN.consulta ? NN.consulta("es8160.ventilacao_regras", { parametro: "ventilador_predio_terreo_dn" }, "valor") : null; dn100 = cq && cq.ok ? +cq.valor : null; } catch (eN) { dn100 = null; }
      if (dn100 == null || !isFinite(dn100)) falha("inv.ventilador_primario", "não consegui ler a regra do ventilador primário no HidNormas", []);
      else if (!trechos.some(function (t) { return t.sistema === "ventilacao" && +t.dn >= dn100 && ligadoAoEsgoto(est, t); }) && !(pisos(est).length <= 1 && HidTracoInv.ventiladorTerreo(est)))
        falha("inv.ventilador_primario", "edificação com bacia sem ventilador primário DN " + dn100 + " ligado ao coletor ou ao tubo de queda (NBR 8160 4.3.11 pede o ventilador; o DN é o padrão do traçado automático)" + (trechos.some(function (t) { return t.sistema === "ventilacao" && +t.dn >= dn100; }) ? " — há ventilação DN " + dn100 + ", mas solta do esgoto" : ""), bacias.map(function (f) { return f.id; }));
    }
    /* I7 — nenhum tubo do traçado atravessa outro. ⚠ O exemplo completo saiu com o barrilete DN 50 dentro do ladrão DN 75 da área técnica e um tubo dentro da
       ventilação, e nada acusava antes do auditor: o critério de projetista só dizia "tubos colados, 0 cm". */
    var HCf = dep("HidConflito", "./hidconflito.js"), CH = null; try { CH = HCf && HCf.entreTubos ? HCf.entreTubos(est, { novos: novos, avaliarFam: aval, rede: Rd }) : null; } catch (eCh) { CH = null; }
    if (!CH) falha("inv.choque_sem_conferencia", "não consegui conferir se algum tubo do traçado atravessa outro (HidConflito não carregou): confira no 3D", []);
    else CH.forEach(function (c) { falha("inv.choque", descTubo(c.a) + " atravessa " + descTubo(c.b) + " em (" + f2(c.x) + "; " + f2(c.y) + "; " + f2(c.z) + ") m: não achei passagem livre ali (faltam " + f2(-c.folga * 100) + " cm)", [c.a.id, c.b.id]); });   // hid:ok m → cm no texto
    return { ok: !falhas.length, falhas: falhas };
  }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok formatação
  var NOME_SIS = { esgoto: "esgoto", agua_fria: "água fria", agua_quente: "água quente", ventilacao: "ventilação", pluvial: "pluvial", gas: "gás", dreno: "dreno" };
  function descTubo(t) { return "o tubo " + t.id + " (" + (NOME_SIS[t.sistema] || String(t.sistema || "").replace(/_/g, " ")) + " DN " + t.dn + ")"; }

  /* o trecho de ventilação está LIGADO ao esgoto? uma ponta dele no fim de um trecho de esgoto (o topo do tubo de queda) ou no interior de um
     esgoto (o tê da tomada no subcoletor). Distância de ponto a segmento em 3D, tolerância do modelador */
  function ligadoAoEsgoto(est, t) {
    var BI = dep("BimInst", "./biminst.js"), tol = (BI && BI.TOL) || 0.02;   // hid:ok tolerância de nó do biminst
    function dps(q, a, b) {
      var abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z, L2 = abx * abx + aby * aby + abz * abz, s = L2 > 0 ? ((q.x - a.x) * abx + (q.y - a.y) * aby + (q.z - a.z) * abz) / L2 : 0;
      s = Math.max(0, Math.min(1, s)); var dx = a.x + abx * s - q.x, dy = a.y + aby * s - q.y, dz = a.z + abz * s - q.z; return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
    var es = arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (o) { return o && o.sistema === "esgoto" && o.p1 && o.p2; });
    return !!t && !!t.p1 && !!t.p2 && [t.p1, t.p2].some(function (q) { return es.some(function (o) { return dps(q, o.p1, o.p2) <= tol; }); });
  }

  /* ⚠ A CASA TÉRREA JÁ TEM O VENTILADOR? (27/12/2026, prancha do Rogério: "já tinha saído um tubo de ventilação normal, realmente precisa desse outro?"). A NBR 8160 4.3.11 pede
     PELO MENOS UM tubo ventilador ligado ao esgoto e prolongado acima da cobertura, sem fixar o DN; o DN 100 é da 4.3.12 (dispensar o prolongamento dos outros tubos de queda). A
     ventilação DN 50 do banheiro que nasce no esgoto e passa da cobertura é esse tubo: o segundo, DN 100, na fachada, era tubo à toa. Devolve { id, dn, topo, minimo } da que
     atende, ou null (nenhuma ligada, ou todas terminam abaixo da cobertura). Segue a ventilação de nó em nó desde a tomada no esgoto até a ponta mais alta. */
  function ventiladorTerreo(est) {
    var BI = dep("BimInst", "./biminst.js"), tol = (BI && BI.TOL) || 0.02, V = arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "ventilacao" && t.p1 && t.p2; });   // hid:ok tolerância de nó do biminst
    if (!V.length) return null;
    var HA = dep("HidAmbiente", "./hidambiente.js"), HN = dep("HidNormas", "./hidnormas.js"), tv = null;
    try { tv = HA && HA._int && HA._int.topoVentilacao ? HA._int.topoVentilacao(est, 0, { y: 0, origem: "" }, { terminal: function (p, uso) { var c = HN && HN.consulta ? HN.consulta("es8160.terminal_ventilacao", { parametro: p }, "valor", uso) : null; return c && c.ok ? +c.valor : null; } }) : null; } catch (e) { tv = null; }
    if (!tv || !isFinite(tv.y)) return null;
    function junto(a, b) { return Math.abs(a.x - b.x) <= tol && Math.abs(a.y - b.y) <= tol && Math.abs(a.z - b.z) <= tol; }
    function encosta(a, b) { return junto(a.p1, b.p1) || junto(a.p1, b.p2) || junto(a.p2, b.p1) || junto(a.p2, b.p2); }
    var melhor = null, visto = {};
    V.forEach(function (t, i) {
      if (visto[i] || !ligadoAoEsgoto(est, t)) return;
      var fila = [i], topo = t; visto[i] = 1;
      while (fila.length) {
        var a = V[fila.shift()]; if (Math.max(a.p1.y, a.p2.y) > Math.max(topo.p1.y, topo.p2.y)) topo = a;
        V.forEach(function (b, j) { if (!visto[j] && encosta(a, b)) { visto[j] = 1; fila.push(j); } });
      }
      var y = Math.max(topo.p1.y, topo.p2.y); if (y >= tv.y - tol && (!melhor || y > melhor.topo)) melhor = { id: topo.id, dn: +topo.dn || 0, topo: y, minimo: tv.y };
    });
    return melhor;
  }

  /* os PAVIMENTOS da edificação. ⚠ revisão 21/12 (volta 3): contar a base de TODA parede fazia da platibanda, da mureta da caixa d'água e do
     castelo d'água "outro pavimento" — a casa térrea com platibanda era recusada sem motivo real. Agora:
       · parede BAIXA (altura < meio pé-direito, o pé-direito = a parede mais alta do modelo) não marca pavimento (platibanda, mureta, peitoril);
       · um nível ACIMA do mais baixo só conta se tiver aparelho sanitário (família hid- que não é reservatório) — o castelo d'água não conta;
       · o mais baixo sempre conta (o térreo existe mesmo sem aparelho nele). */
  function pisos(est) {
    var ws = arr(est && est.caixas).filter(function (c) { return c && c.tipo === "parede" && isFinite(+c.cy) && isFinite(+c.altura); });
    var pd = Math.max.apply(null, [0].concat(ws.map(function (c) { return +c.altura; })));
    var bs = ws.filter(function (c) { return +c.altura >= pd / 2; }).map(function (c) { return +c.cy - +c.altura / 2; }).sort(function (a, b) { return a - b; });   // hid:ok meio pé-direito / meia altura
    var niv = []; bs.forEach(function (y) { if (!niv.length || y - niv[niv.length - 1] >= UM_PAVIMENTO) niv.push(y); });
    var aps = arr(est && est.familias).filter(function (f) { return /^hid-/.test(String(f.famId)) && !RE_RES.test(String(f.famId)) && !RE_EQUIP.test(String(f.famId)); }).map(function (f) { return +f.y || 0; });
    return niv.filter(function (y, i) { return i === 0 || aps.some(function (ya) { return ya >= y - UM_PAVIMENTO / 2 && ya < y + UM_PAVIMENTO; }); });   // hid:ok meio pavimento abaixo (piso rebaixado)
  }
  /* quem PROPÕE o TVP de fora (js/hidkitui.js): edificação TÉRREA (um pavimento só de paredes) com bacia do escopo no piso dela. ⚠ revisão
     21/12: decide pela cota do PISO em que a bacia está, não pela diferença entre as bacias — sobrado com bacia só em cima não é térreo */
  function terreoComBacia(est, escopoIds) {
    var esc = {}; arr(escopoIds).forEach(function (id) { esc[String(id && id.id != null ? id.id : id)] = 1; });
    var B = arr(est && est.familias).filter(function (f) { return /^hid-bacia/.test(String(f.famId)) && esc[String(f.id)]; });
    if (!B.length) return false;
    var P = pisos(est); if (P.length > 1) return false;
    var p0 = P.length ? P[0] : 0;
    return B.every(function (f) { var y = +f.y || 0; return y >= p0 - UM_PAVIMENTO / 2 && y < p0 + UM_PAVIMENTO; });   // hid:ok meio pavimento abaixo (piso rebaixado)
  }

  var HidTracoInv = { validar: validar, terreoComBacia: terreoComBacia, ligadoAoEsgoto: ligadoAoEsgoto, ventiladorTerreo: ventiladorTerreo, pisos: pisos };
  global.HidTracoInv = HidTracoInv;
  if (typeof module !== "undefined" && module.exports) module.exports = HidTracoInv;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
