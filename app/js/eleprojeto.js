/* =====================================================================
 * eleprojeto.js — "PROJETO ELÉTRICO COMPLETO" NUM CLIQUE (Elétrica v2, lote L6, 07/11/2026). Motor PURO, ES5, Node-testável.
 *
 * Costura os motores que já existem, na ordem, sobre o MESMO modelo e devolve UM lote só (um Ctrl+Z desfaz tudo):
 *   (a) EleAuto.gerar         pontos de luz, TUG, TUE (com o mobiliário e os aparelhos do modelo) e interruptores junto às portas;
 *   (b) EletIlum.ligar        a ligação da iluminação de cada ambiente que tem luminária (interruptor, eletroduto, fiação lógica);
 *   (c) EleCircuitos.lancar   divide os circuitos, posiciona o quadro (família ele-quadro), traça os eletrodutos (tracar: true) e dimensiona;
 *   (d) o projeto fica GRAVADO no quadro (Projeto_eletrico), e a família monta disjuntores, DR e DPS (EleFamilias.montarQuadro);
 *   (e) EleAuditor + EleCircAuditor conferem o resultado;
 *   (f) o relatório curto: pontos por tipo, circuitos, quadro, demanda, padrão de entrada, pendências.
 *
 *   EleProjeto.gerar({ ops | estado, avaliarFam, criterios, ambientes?, loteId? })
 *     → { ok, motivo?, lote (UM lote; null se nada a mudar), ops, passos[{id, rotulo, ops, mudou}], relatorio, avisos[], pendencias[] }
 *     tracado: "teto" | "parede" (29/12/2026, #244 — js/eleparede.js); sem ele, a opção gravada no quadro; no projeto novo, o mais barato ponto a ponto (js/elecircuitos.js peloCusto). As duas lado a lado, com números: js/eleopcoes.js
 *   EleProjeto.relatorio(estado, avaliarFam, criterios) → o relatório do que está no modelo (sem mudar nada)
 *
 * IDEMPOTENTE: depois de cada passo o estado é refeito com as ops (BimEdit.aplicar) e o passo só entra no lote se mudou o estado
 * (comparado por conteúdo): rodar de novo = lote nulo. Os motores já usam ids estáveis (elee-, elel-, lig-<amb>-, elec-, eleq-);
 * este arquivo só garante, por cima, que ninguém duplica. Convergência: o passo (c) roda até não haver mais mudança (no máx. 3 vezes).
 * NÃO escreve em nada que o usuário fez à mão: os motores já respeitam (ponto movido, circuito trocado no ponto, eletroduto manual).
 * Teste: node tools/test-ele-projeto.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function EA() { return dep("EleAuto", "./eleauto.js"); }
  function EI() { return dep("EletIlum", "./eletilum.js"); }
  function EC() { return dep("EleCircuitos", "./elecircuitos.js"); }
  function EAU() { return dep("EleAuditor", "./eleauditor.js"); }
  function ECA() { return dep("EleCircAuditor", "./elecircauditor.js"); }
  function EF() { return dep("EleFamilias", "./elefamilias.js"); }
  function ETR() { return dep("EleTracado", "./eletracado.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }

  function achatar(ops) { var o = []; arr(ops).forEach(function (x) { if (x && x.op === "lote") arr(x.ops).forEach(function (y) { if (y) o.push(y); }); else if (x) o.push(x); }); return o; }
  /* "o estado mudou?" — pelo conteúdo do que as ops produzem (não pelo número de ops: o religar da iluminação devolve ops que refazem o igual) */
  function assinatura(st) { try { return JSON.stringify([st.familias, st.instalacoes, st.caixas, st.ambientes && st.ambientes.length]); } catch (e) { return String(Math.random()); } }
  /* a rede elétrica do estado como o "Circuitos e quadro" a vê (o grafo do traçador, com os pontos e o quadro); null sem os motores */
  function rede(est, aval, crit) {
    var Ci = EC(), Tr = ETR(), Al = EA(); if (!Ci || !Tr || !Tr.grafo || !Al || !Al.leitura || !Ci.lerPontos) return null;
    try {
      var L = Al.leitura(est, aval), pts = Ci.lerPontos(est, aval, L, Ci.criterios(crit)), qd = Ci.quadroDe(est, aval);
      return Tr.grafo(est, qd && qd.p ? { id: qd.id || "QD", p: qd.p, raio: qd.raio, u: qd.u, dir: qd.dir, largura: qd.largura, altura: qd.altura } : null, pts.map(function (p) { return { id: p.id, no: p.caixaP, caixa: p.caixa }; }));
    } catch (e) { return null; }
  }
  /* as PONTAS SOLTAS da rede: ponta de eletroduto que não chega a outro eletroduto, a caixa, a ponto nem ao quadro (null sem a rede) */
  function pontasSoltas(G) { if (!G) return null; var n = 0; G.nos.forEach(function (nd) { if (nd.tipo === "ponta" && G.adj[nd.k].length === 1 && G.adj[nd.k][0].trecho) n++; }); return n; }
  /* (os eletrodutos que saem junto com o ponto: EleCircuitos.doPonto — a mesma regra do Corrigir do auditor dos pontos) */
  /* o aviso do ponto em lugar proibido que NÃO foi relançado sozinho: o motivo, o que o Corrigir do auditor tira (os ids) e o que fica,
     com o que fazer — q = o achado do auditor, cor = EleCircuitos.doPonto, s = a solução "relançar" dele (a caixa sai dela) */
  function avisoNaoRelanca(q, id0, cor, s) {
    var cx = arr(s && s.ops).filter(function (x) { return x && x.op === "apagar" && String(x.id) !== String(id0) && !/^(elec|lig)-/.test(String(x.id)); }).map(function (x) { return String(x.id); })[0];
    /* (o id da caixa de passagem é o que o Corrigir põe: livre, "elecp-<caixa>" ou com -2, -3… se esse já existe no modelo) */
    var cp = arr(s && s.ops).filter(function (x) { return x && x.op === "peca" && /^elecp-/.test(String(x.id)); }).map(function (x) { return String(x.id); })[0] || ("elecp-" + cx);
    var SEG = "segue para outros pontos", LIGA = "liga à rede um eletroduto que fica";
    function de(pq) { return arr(cor.ficam).filter(function (f) { return f.porque === pq; }).map(function (f) { return f.id; }); }
    var mao = arr(cor.ficam).filter(function (f) { return f.porque !== SEG && f.porque !== LIGA; }), segue = de(SEG), liga = de(LIGA);
    var t = q.titulo + ": " + cor.motivo + " — não foi relançado sozinho. Use o Corrigir (Tirar o ponto e relançar no lugar certo) no auditor dos pontos: ele tira o ponto";
    t += arr(cor.apagar).length ? " e os eletrodutos só dele (" + cor.apagar.join(", ") + ")" : "";
    t += cor.caixaFica && cx ? "; a caixa " + cx + " fica como caixa de passagem (" + cp + "), porque outros eletrodutos chegam nela" : "";
    t += ".";
    if (mao.length) t += " Ficam " + mao.map(function (f) { return f.id + " (" + f.porque + ")"; }).join(", ") + ": não são do traçado — apague ou ligue de novo à mão.";
    if (segue.length) t += " Ficam " + segue.join(", ") + ": seguem para outros pontos.";
    if (liga.length) t += " Ficam " + liga.join(", ") + ": ligam à rede um eletroduto que fica (sem eles a ponta dele ficava solta).";
    return t + " Depois rode Circuitos e quadro.";
  }

  /* ----------------------------------------------------------------- o relatório do que está no modelo */
  function relatorio(estado, avaliarFam, criterios) {
    var C = EC(), A = C && estado ? C.analisar({ estado: estado, avaliarFam: avaliarFam, criterios: criterios }) : null, R = { ok: false };
    if (!A) return R;
    if (!A.ok) { R.motivo = A.motivo; R.pendencias = arr(A.pendencias).map(function (p) { return p.texto; }); return R; }
    var porTipo = { luz: 0, interruptor: 0, tug: 0, tue: 0, ld: 0 }, porAmb = {};
    arr(A.pontos).forEach(function (p) {
      var k = p.kind === "ld" || p.kind === "direta" ? "ld" : p.kind; porTipo[k] = (porTipo[k] || 0) + 1;
      var a = porAmb[p.amb] = porAmb[p.amb] || { id: p.amb, nome: p.ambNome, luz: 0, interruptor: 0, tug: 0, tue: 0, ld: 0 };
      a[k] = (a[k] || 0) + 1;
    });
    var qd = A.quadro, mq = null, F = EF(), proj = A.projeto;
    if (F && F.montarQuadro && proj) {
      try {
        var qdf = qd && qd.f ? qd.f : null, avq = null; try { avq = qdf && typeof avaliarFam === "function" ? avaliarFam(qdf.famId, qdf.tipoId, qdf.inst) : null; } catch (e0) { avq = null; }
        var vq = (avq && avq.valores) || {}, capQ = Math.max(1, Math.round(num(vq.Disjuntores, qd && qd.espacos ? qd.espacos : 12)));
        var m = F.montarQuadro(JSON.stringify(proj), { capacidade: capQ, fileiras: Math.max(1, Math.round(num(vq.Fileiras, 1))), capFileira: Math.max(1, Math.round(num(vq.Modulos_fileira, capQ))), disjuntores: capQ });
        mq = { itens: arr(m.itens).length, porTipo: {}, disjuntores: 0, dr: 0, dps: 0, geral: 0, avisos: arr(m.avisos).slice() };
        arr(m.itens).forEach(function (it) { var t = String(it.tipo || ""); mq.porTipo[t] = (mq.porTipo[t] || 0) + 1; });
        mq.disjuntores = mq.porTipo.disj || 0; mq.dr = mq.porTipo.dr || 0; mq.dps = mq.porTipo.dps || 0; mq.geral = mq.porTipo.geral || 0;
      } catch (e) { mq = null; }
    }
    var dm = A.demanda || {}, en = dm.entrada || null;
    R = { ok: true, pontosPorTipo: porTipo, porAmbiente: Object.keys(porAmb).map(function (k) { return porAmb[k]; }), totalPontos: arr(A.pontos).length,
      circuitos: { total: A.circuitos.length, luz: A.circuitos.filter(function (c) { return c.tipo === "luz"; }).length, tug: A.circuitos.filter(function (c) { return c.tipo === "tug"; }).length, tue: A.circuitos.filter(function (c) { return c.tipo === "tue"; }).length, dr: arr(A.drs).length },
      quadro: qd ? { id: qd.id, espacos: qd.espacos || (A.quadroModelo && A.quadroModelo.espacos) || null, modulos: A.modulos, modelo: A.quadroModelo || null, montado: mq } : null,
      dps: A.dps ? { exigido: !!A.dps.exigido, quantidade: A.dps.quantidade || 0, classe: A.dps.classe } : null,
      demanda: { instalada_kW: dm.cargaInstalada_kW, demanda_kVA: dm.demanda_kVA, tipo: dm.tipo || null },
      entrada: en ? { faixa: en.faixa, disjuntor_A: en.disjuntor_A } : null,
      geral: A.geral ? { In: A.geral.In, polos: A.geral.polos } : null, alimentador: A.alimentador ? { secao: A.alimentador.secao, comprimento: A.alimentador.comprimento, provisorio: !!A.alimentador.provisorio } : null,
      eletrodutosMetros: 0, pendencias: arr(A.pendencias).map(function (p) { return p.texto; }), avisos: arr(A.avisos).slice() };
    var tr = estado.instalacoes && arr(estado.instalacoes.trechos) || [];
    tr.forEach(function (t) { if (t && t.sistema === "eletrica" && t.p1 && t.p2) R.eletrodutosMetros += Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.y - t.p2.y, 2) + Math.pow(t.p1.z - t.p2.z, 2)); });
    R.eletrodutosMetros = Math.round(R.eletrodutosMetros * 10) / 10;
    return R;
  }

  /* ----------------------------------------------------------------- o clique */
  function gerar(o) {
    o = o || {};
    var out = { ok: false, motivo: "", lote: null, ops: [], passos: [], relatorio: null, auditoria: null, avisos: [], pendencias: [] };
    var E = BE(), Au = EA(), Ci = EC(), aval = o.avaliarFam;
    if (!E || !Au || !Ci) { out.motivo = "os motores da elétrica não carregaram (eleauto, elecircuitos)."; return out; }
    var base = achatar(o.ops);
    if (!base.length && o.estado) { out.motivo = "passe as ops do modelo (ops), não só o estado: o lote único precisa refazer o estado a cada passo."; return out; }
    var acc = [], estado = E.aplicar(copia(base)), sig = assinatura(estado);
    if (!arr(estado.ambientes).length) { out.motivo = "O modelo não tem ambiente: crie os ambientes (Ambiente › clique na sala) e as paredes antes do projeto elétrico."; return out; }
    function refaz() { return E.aplicar(copia(base.concat(acc))); }
    /* um passo: devolve true se o estado mudou de fato */
    function passo(id, rotulo, ops) {
      ops = achatar(ops); var antes = acc.length;
      acc = acc.concat(copia(ops));
      var st = refaz(), s2 = assinatura(st), mudou = s2 !== sig;
      if (!mudou) acc.length = antes; else { estado = st; sig = s2; }
      out.passos.push({ id: id, rotulo: rotulo, ops: mudou ? ops.length : 0, mudou: mudou });
      return mudou;
    }
    /* (a) pontos */
    /* (as duas opções de traçado têm os passos (a) a (b) em comum — é mais da metade do tempo: quem compara (js/eleopcoes.js) passa `guarda` na 1ª e devolve o que ficou nela como `partida` na 2ª) */
    var PT = o.partida && o.partida.nOps === base.length ? o.partida : null;
    var ga = PT ? { ok: true, ops: [] } : Au.gerar({ estado: estado, avaliarFam: aval, ambientes: o.ambientes || null, criterios: o.criterios, loteId: "ep" });
    if (!ga.ok) { out.motivo = ga.motivo || "o lançamento dos pontos não rodou."; return out; }
    arr(ga.avisos).forEach(function (a) { out.avisos.push(a); }); arr(ga.pendencias).forEach(function (p) {
      var t = p.texto || String(p);
      if (/rode Instalações › Circuitos e quadro/.test(t)) return;   /* o aviso do "Lançar pontos" ("rode os circuitos") não vale aqui: este clique já os roda */
      out.pendencias.push(t);
    });
    if (!PT) passo("pontos", "Pontos elétricos (luz, TUG, TUE, interruptores)", ga.ops || (ga.lote ? ga.lote.ops : []));
    /* (a2) o ponto que o SISTEMA deixou em lugar PROIBIDO — nos volumes 0, 1 e 2 do banheiro (ELE_BOX, NBR 5410 9.1.4.3.1) ou no vão
       de porta/janela (ELE_EM_VAO) — é relançado sozinho, ANTES da ligação e dos circuitos (o eletroduto já nasce no lugar novo).
       ⚠ Por que isto é seguro (18/12/2026) — não afrouxe nenhuma das cinco:
         (1) só o ponto que o lançador pôs (elet-, elee-, elei-); o posto à mão foi decisão de quem projeta: fica o erro, com aviso e o
             Corrigir manual;
         (2) só a solução "relancar" do auditor, e ela só pode APAGAR o próprio ponto e a caixa dele (os ids da solução "apagar" do
             mesmo achado) — conferido aqui, não suposto;
         (3) fica só o que TIRA o erro daquele ponto E reduz os erros (pontos + ligação). O relançado que cai de novo em lugar proibido
             é desfeito — num projeto de cliente o Corrigir do auditor relançou duas tomadas do banheiro para DENTRO do volume do box;
         (4) auditor de novo a cada volta, na ordem dele: o mesmo modelo dá sempre o mesmo resultado; com limite de voltas, nunca
             entra em laço;
         (5) UM ponto por ambiente em cada volta (28/12/2026). O "relançar" de cada achado é montado com os OUTROS pontos do ambiente no lugar:
             com duas tomadas baixas no mesmo banheiro, cada um dizia "a outra já atende" e só apagava — os dois na mesma volta deixavam
             o banheiro SEM tomada, com "Corrigido sozinho" no resumo (projeto gravado antes, banheiro chamado "SUÍTE").
       Roteiro (projeto de cliente, 12/2026): o modelo saía com 3 tomadas no box e 4 no vão (o vão livre passou a contar como vão), o
       projeto completo rodado de novo não mexia nelas e o Corrigir à mão resolvia uma por uma. */
    /* ⚠ O PROJETO JÁ LIGADO (revisão adversarial, 18/12/2026). Roteiro do defeito: projeto pronto (rodado antes), tomada do lançador no
       box; o relançamento apagava o ponto e a caixa, e os 3 eletrodutos que chegavam nela (3,3 m) ficavam no ar, ainda com o circuito
       no projeto do quadro — 0 erro no auditor e "Corrigido sozinho" no resumo. Agora: a CORRENTE de eletrodutos que só serve àquele
       ponto (da caixa até a primeira junção) sai junto e os circuitos são refeitos ANTES de julgar; o ponto cuja caixa é passagem,
       ou cujo eletroduto é da ligação da iluminação, feito à mão ou continua para outros pontos, vai para o Corrigir manual, com
       aviso. O julgamento (3) conta também os erros do auditor dos circuitos e exige que as pontas soltas da rede não aumentem. */
    out.corrigidos = [];
    var manuais = [], PROIBIDO = { ELE_BOX: 1, ELE_EM_VAO: 1, ELE_TUG_BANHO_BAIXA: 1 }, AuP = EAU();
    var rl = null, voltas = 0, motivoC = "", nCirc = 0;   /* (do circuitos(), abaixo: o (a2) refaz os circuitos do projeto já ligado) */
    function errosPontos() { try { return arr(AuP.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas).filter(function (q) { return q.gravidade === "erro"; }); } catch (eP) { return null; } }
    function nErrosLigP() { var I = EI(); try { return I && I.auditar ? arr(I.auditar(estado, aval, base.concat(acc)).itens).filter(function (q) { return q.gravidade === "erro"; }).length : 0; } catch (eL) { return 0; } }
    function temRede() { return arr(estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return t && t.sistema === "eletrica"; }); }
    function nErrosCircP() { var A2 = ECA(); try { return A2 && temRede() ? arr(A2.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas).filter(function (q) { return q.gravidade === "erro"; }).length : 0; } catch (eC) { return 0; } }
    function soltasP() { return temRede() ? pontasSoltas(rede(estado, aval, o.criterios)) : 0; }
    /* os eletrodutos do traçado (elec-) que rota NENHUMA usa no estado est — o lançamento dos circuitos só acrescenta: o que perdeu o
       ponto ou o tê em que nascia fica no modelo, sem caixa na ponta ou em dobro com a rota nova. (Só a DIFERENÇA para antes da
       tentativa é retirada: o modelo já pode ter eletroduto sem rota que não é desta correção — 2ª revisão adversarial, 18/12/2026:
       um eletroduto alheio entre duas caixas e os 5 elec- sem rota da casa de teste sumiam em qualquer correção) */
    function semRotaElec(est) {
      var A3 = null; try { A3 = Ci.analisar({ estado: est, avaliarFam: aval, criterios: o.criterios }); } catch (eA) { A3 = null; }
      if (!A3 || !A3.rotas) return null;
      var usa = {}; Object.keys(A3.rotas).forEach(function (pid) { arr(A3.rotas[pid] && A3.rotas[pid].trechos).forEach(function (t) { usa[t] = 1; }); });
      return arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && /^elec-/.test(String(t.id)) && !usa[t.id]; }).map(function (t) { return String(t.id); });
    }
    /* os eletrodutos do traçado (elec-) que existiam em a e não existem mais em b. ⚠ (29/12/2026) o "Circuitos e quadro" passou a tirar sozinho o que sobra
       da rodada anterior (js/eletracado.js sobras), antes da limpeza daqui: contando só o que ESTA função apagava, o resumo deixava de dizer quais saíram. */
    function elecQueSairam(a, b) {
      var fica = {}; function lst(e) { return arr(e && e.instalacoes && e.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && /^elec-/.test(String(t.id)); }).map(function (t) { return String(t.id); }); }
      lst(b).forEach(function (id) { fica[id] = 1; });
      return lst(a).filter(function (id) { return !fica[id]; });
    }
    /* os eletrodutos da LIGAÇÃO da iluminação (lig-) com ponta solta no estado est → { id: ambiente } */
    function ligSoltos(est) {
      var G1 = rede(est, aval, o.criterios), m = {};
      if (G1) G1.nos.forEach(function (nd) { var e0 = G1.adj[nd.k][0], m0 = nd.tipo === "ponta" && G1.adj[nd.k].length === 1 && e0.trecho ? /^lig-(.+?)-el-\d/.exec(e0.trecho) : null; if (m0) m[e0.trecho] = m0[1]; });
      return m;
    }
    if (!PT && o.autoCorrigir !== false && AuP && AuP.auditar) {
      /* ⚠ O auditor de pontos é CARO no modelo grande (ele monta o "relançar" de cada achado: ~3 s numa casa de 50 ambientes). Por isso
         (medido 18/12/2026: 7 pontos, um por volta = +50 s no clique): uma auditoria por volta, e cada volta leva JUNTOS os pontos cujos
         relançamentos não tocam um id em comum (ambientes diferentes). O lote fica só se TODOS saem do lugar proibido e os erros caem
         pelo menos um por ponto; senão é desfeito e daí em diante vai um ponto por volta (o mesmo critério, sozinho). */
      var tentP = {}, eP = errosPontos(), nLP = eP ? nErrosLigP() : 0, nCP = eP ? nErrosCircP() : 0, nSP = eP ? soltasP() : 0, sozinho = false;
      for (var vp = 0; vp < 20 && eP; vp++) {
        var alvos = [], usados = {}, A0 = null, ambDe = {}, ambUsado = {};
        try { arr(Au.leitura(estado, aval).pontos).forEach(function (p0) { ambDe[String(p0.id)] = String(p0.amb || ""); }); } catch (eLe) { ambDe = {}; }
        if (temRede()) { try { A0 = Ci.analisar({ estado: estado, avaliarFam: aval, criterios: o.criterios }); } catch (eA0) { A0 = null; } if (!A0 || !A0.ok || !A0.grafo) break; }   /* (sem a rede não se sabe que eletroduto sai junto: nada é relançado sozinho) */
        eP.forEach(function (q) {
          var id0 = String(arr(q.pecas)[0] || ""), k = q.codigo + "|" + id0;
          if (!PROIBIDO[q.codigo] || !id0 || tentP[k] || (sozinho && alvos.length) || (ambDe[id0] && ambUsado[ambDe[id0]])) return;
          if (!/^(elet|elee|elei)-/.test(id0)) { tentP[k] = 1; manuais.push(q.titulo + ": posto à mão, não foi relançado sozinho — use o Corrigir (Tirar o ponto e relançar no lugar certo) no auditor dos pontos."); return; }
          var s = arr(q.solucoes).filter(function (x) { return x && x.id === "relancar"; })[0], sA = arr(q.solucoes).filter(function (x) { return x && x.id === "apagar"; })[0], pode = {};
          arr(sA && sA.ops).forEach(function (x) { if (x && x.op === "apagar") pode[String(x.id)] = 1; });
          if (!s || !arr(s.ops).length || !pode[id0] || arr(s.ops).some(function (x) { return x && x.op === "apagar" && !pode[String(x.id)]; })) { tentP[k] = 1; return; }
          var cor = A0 && Ci.doPonto ? Ci.doPonto(A0, id0) : { ok: true, apagar: [], ficam: [] };
          /* (2ª revisão adversarial, 18/12/2026: o aviso mandava "Corrigir + Circuitos e quadro" sem dizer o que sai e o que fica — e
             o Corrigir deixava os eletrodutos do ponto com o circuito. Agora o Corrigir tira os mesmos eletrodutos (doPonto) e o aviso
             lista os ids) */
          if (!cor.ok) { tentP[k] = 1; manuais.push(avisoNaoRelanca(q, id0, cor, s)); return; }
          var jaSai = {}; arr(s.ops).forEach(function (x) { if (x && x.op === "apagar") jaSai[String(x.id)] = 1; });
          var opsA = arr(s.ops).concat(cor.apagar.filter(function (t) { return !jaSai[t]; }).map(function (t) { return { op: "apagar", id: t }; }));
          var ids = opsA.map(function (x) { return String(x && x.id); });
          if (ids.some(function (i) { return usados[i]; })) return;   /* mexe no mesmo que outro desta volta: fica para a próxima */
          ids.forEach(function (i) { usados[i] = 1; }); if (ambDe[id0]) ambUsado[ambDe[id0]] = 1;
          alvos.push({ q: q, s: s, k: k, id: id0, ops: opsA, rede: cor.apagar.length > 0 });
        });
        if (!alvos.length) break;
        var accP = acc.slice(), estP = estado, sigP = sig, nPaP = out.passos.length, nAvP = out.avisos.length, nPeP = out.pendencias.length, mCP = motivoC, voP = voltas, rlP = rl;
        if (!passo("reposicionar" + vp, alvos.length > 1 ? "Relançados sozinhos: " + alvos.length + " pontos em lugar proibido" : "Relançado sozinho: " + alvos[0].q.titulo,
          alvos.reduce(function (L, a) { return L.concat(a.ops); }, []))) { alvos.forEach(function (a) { tentP[a.k] = 1; }); continue; }
        if (alvos.some(function (a) { return a.rede; })) circuitos();   /* o eletroduto do ponto saiu: os circuitos levam o novo até ele */
        var eP1 = errosPontos(), nL1 = nErrosLigP(), nC1 = nErrosCircP(), nS1 = soltasP();
        var ficouP = !eP1 || alvos.some(function (a) { return eP1.some(function (q) { return q.codigo === a.q.codigo && String(arr(q.pecas)[0]) === a.id; }); });
        if (ficouP || motivoC || eP1.length + nL1 + nC1 > eP.length + nLP + nCP - alvos.length || nS1 == null || nS1 > nSP) {
          acc = accP; estado = estP; sig = sigP; out.passos.length = nPaP; out.avisos.length = nAvP; out.pendencias.length = nPeP; motivoC = mCP; voltas = voP; rl = rlP;
          if (alvos.length > 1) sozinho = true; else tentP[alvos[0].k] = 1;
          continue;
        }
        eP = eP1; nLP = nL1; nCP = nC1; nSP = nS1;
        alvos.forEach(function (a) { tentP[a.k] = 1; out.corrigidos.push({ tipo: a.q.codigo, texto: a.q.titulo, solucao: arr(a.s.ops).some(function (x) { return x && x.op === "familia"; }) ? "Tirar o ponto e relançar no lugar certo" : "Tirar o ponto (os outros do ambiente já atendem)", ops: a.ops.length }); });
      }
    }
    /* (b) ligação da iluminação, ambiente por ambiente (só onde há luminária) */
    var Il = EI();
    if (!PT && Il && Il.ligar) {
      arr(estado.ambientes).forEach(function (a) {
        if (!a || !a.calc || arr(a.calc.contorno).length < 3) return;
        if (!arr(estado.familias).some(function (f) { return f && /^ra-luminaria$|^ra-ilum-/.test(String(f.famId)); })) return;
        /* ambiente que JÁ tem a ligação gravada (registro lig-<amb>) fica como está: religar aqui desfaria a alimentação que os circuitos
           acertaram e a 2ª rodada não seria nula; quem quer refazer usa o painel "Ligação da iluminação" */
        /* ⚠ …mas só o registro VIVO: o que ainda acende alguma luminária (uma luminária do modelo com o Comando de um comando dele).
           Roteiro do defeito (casa térrea real, 12/2026): a elétrica inteira foi apagada (462 "apagar" num lote) e os registros
           lig-<amb> ficaram; o "Projeto elétrico completo" relançou os pontos com os mesmos ids, pulou a ligação de 19 ambientes por
           causa do registro órfão, e o pacote saiu com 19 "luminária sem ponto de luz", 8 "sem comando" e 1 "comando sem
           interruptor" — que o auditor mandava "refazer a ligação" um ambiente por vez. */
        var cmdVivo = {}; arr(estado.familias).forEach(function (f) { var k = f && f.inst && f.inst.Comando; if (k) cmdVivo[String(k)] = 1; });
        if (arr(estado.instalacoes && estado.instalacoes.ligacoes).some(function (r) { return r && (r.amb === a.id || r.id === "lig-" + a.id) && arr(r.comandos).some(function (k) { return k && cmdVivo[String(k.id)]; }); })) return;
        var r = null; try { r = Il.ligar({ estado: estado, avaliarFam: aval, ambiente: a.id }); } catch (e) { r = null; }
        if (!r || !r.ok) { if (r && arr(r.pendencias).length) { var q0 = r.pendencias[0]; if (q0 && !/^(ambiente|luminarias)$/.test(String(q0.chave || ""))) out.pendencias.push("Ligação da iluminação de \"" + (a.nome || a.id) + "\": " + (q0.motivo || q0)); } return; }
        passo("ilum-" + a.id, "Ligação da iluminação: " + (a.nome || a.id), r.ops);
        arr(r.pendencias).forEach(function (q) { if (q && /^(interruptor|luminarias|teto)/.test(String(q.chave || ""))) out.pendencias.push("Ligação da iluminação de \"" + (a.nome || a.id) + "\": " + q.motivo); });
      });
    }
    /* (c)+(d) circuitos, quadro, eletrodutos e o projeto gravado no quadro — até convergir (rl, voltas, motivoC e nCirc: no (a2)) */
    function circuitos() {
      for (var v = 0; v < 3; v++) {
        rl = Ci.lancar({ estado: estado, avaliarFam: aval, criterios: o.criterios, loteId: "ep" + nCirc, tracar: true, tracado: o.tracado });
        voltas++;
        if (!rl.ok) { motivoC = rl.motivo || "os circuitos não rodaram."; break; }
        arr(rl.avisos).forEach(function (a) { if (out.avisos.indexOf(a) < 0) out.avisos.push(a); });
        out.tracado = rl.tracado; if (rl.parede && (rl.parede.ligacoes || arr(rl.parede.semUso).length)) out.parede = rl.parede;   /* (a volta seguinte acha tudo ligado e nada diz) */
        var k = nCirc++;
        if (!rl.lote || !passo("circuitos" + k, "Circuitos, quadro e eletrodutos" + (k ? " (acerto " + k + ")" : ""), rl.ops)) break;
      }
    }
    if (PT) {
      acc = copia(PT.acc); estado = refaz(); sig = assinatura(estado); out.passos = copia(PT.passos); out.avisos = PT.avisos.slice(); out.pendencias = PT.pendencias.slice(); out.corrigidos = copia(PT.corrigidos); manuais = PT.manuais.slice();
    } else if (o.guarda && !nCirc) {   /* (se a correção dos pontos já refez os circuitos, o que há aqui é da opção pedida: não serve à outra) */
      o.guarda.nOps = base.length; o.guarda.acc = copia(acc); o.guarda.passos = copia(out.passos); o.guarda.avisos = out.avisos.slice(); o.guarda.pendencias = out.pendencias.slice(); o.guarda.corrigidos = copia(out.corrigidos); o.guarda.manuais = manuais.slice();
    }
    circuitos();
    /* (c2) os CORRIGIR SEGUROS do auditor da ligação, sozinhos (18/12/2026): o projeto não pode terminar com erro que o próprio Corrigir
       resolve. Só os determinísticos — "interruptor atrás da porta" → mover (a caixa vai junto) e "comando sem interruptor" → refazer a
       ligação do ambiente; um por volta, com o auditor de novo depois de cada um e os circuitos refeitos (o eletroduto chega no lugar novo).
       ⚠ Fica só o que REDUZ os erros (pontos + circuitos + ligação); o que não reduz é desfeito. Limite de voltas: nunca entra em laço.
       Roteiro (casa térrea real, 12/2026): o pacote saía com esses 2 erros na folha 3 e o Corrigir resolvia os dois no primeiro clique. */
    var SEGUROS = { interruptor_atras_porta: "mover", comando_sem_interruptor: "religar" }, tentados = {};   /* out.corrigidos e manuais: passo (a2) */
    function errosLig() { var r0 = null; try { r0 = Il && Il.auditar ? Il.auditar(estado, aval, base.concat(acc)) : null; } catch (eA) { r0 = null; } return arr(r0 && r0.itens).filter(function (q) { return q.gravidade === "erro"; }); }
    /* ⚠ (revisão 18/12/2026) "reduziu" conta os erros de TODOS os auditores (pontos, circuitos e ligação): mover o interruptor pode
       resolver a ligação e criar erro de circuito (eletroduto, caixa) — aí a tentativa é desfeita */
    function errosTodos() {
      var n0 = errosLig().length, A1 = EAU(), A2 = ECA();
      try { if (A1) n0 += arr(A1.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas).filter(function (q) { return q.gravidade === "erro"; }).length; } catch (eP) { /* sem o auditor de pontos, conta o resto */ }
      try { if (A2) n0 += arr(A2.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas).filter(function (q) { return q.gravidade === "erro"; }).length; } catch (eC) { /* idem */ }
      return n0;
    }
    if (o.autoCorrigir !== false && !motivoC && Il && Il.auditar) {
      for (var va = 0; va < 6; va++) {
        var errs = errosLig(), alvo = null, sol = null;
        errs.some(function (q) {
          var k = q.tipo + "|" + arr(q.ids).join(","); if (tentados[k]) return false;
          var s0 = arr(q.solucoes).filter(function (x) { return x && x.id === SEGUROS[q.tipo] && arr(x.ops).length; })[0];
          if (!s0) return false; tentados[k] = 1;
          /* ⚠ (revisão 18/12/2026) mover sozinho só o interruptor que o SISTEMA pôs (lig-…, elei-…): o posto à mão foi decisão de quem
             projeta — fica para o Corrigir manual, com aviso (antes o automático mudava de lugar o interruptor que a pessoa escolheu) */
          if (SEGUROS[q.tipo] === "mover" && !arr(q.ids).slice(0, 1).every(function (id) { return /^(lig|elei)-/.test(String(id)); })) {
            manuais.push("Interruptor " + arr(q.ids)[0] + " atrás da porta" + (arr(q.ids)[1] ? " " + q.ids[1] : "") + ": posto à mão, não foi movido sozinho — use o Corrigir (Mover o interruptor e a caixa) no auditor da ligação.");
            return false;
          }
          alvo = q; sol = s0; return true;
        });
        if (!alvo) break;
        var acc0 = acc.slice(), est0 = estado, sig0 = sig, nPassos = out.passos.length, nAv = out.avisos.length, nPe = out.pendencias.length, tot0 = errosTodos(), nS0 = soltasP();
        if (!passo("corrigir" + va, "Corrigido sozinho: " + alvo.texto, sol.ops)) continue;
        circuitos();
        /* ⚠ PONTA SOLTA (18/12/2026, achada pela contagem nova no modelo real): o interruptor do lançador movido para o lado da maçaneta
           deixava a descida da ligação da iluminação (lig-<amb>-el-N) no lugar velho, terminando no ar a 1,05 m. A ligação daquele
           ambiente é refeita (ela reaproveita o interruptor onde ele está agora) e, se ainda sobrar ponta solta, a tentativa é desfeita. */
        var nS1 = soltasP();
        if (nS0 != null && nS1 != null && nS1 > nS0) {
          /* (só os ambientes com ponta solta NOVA da ligação — a que já estava solta antes da tentativa não é desta correção) */
          var lig0 = ligSoltos(est0), lig1 = ligSoltos(estado), ambR = {};
          Object.keys(lig1).forEach(function (t) { if (!lig0[t]) ambR[lig1[t]] = 1; });
          Object.keys(ambR).forEach(function (am) { var rr = null; try { rr = Il.ligar({ ops: base.concat(acc), estado: estado, avaliarFam: aval, ambiente: am }); } catch (eR) { rr = null; } if (rr && rr.ok) passo("religar" + va + "-" + am, "Ligação da iluminação refeita: " + am, rr.ops); });
          if (Object.keys(ambR).length) { circuitos(); nS1 = soltasP(); }
          /* (a ligação refeita aproveita os eletrodutos que já existem e apaga os dela: a corrida dos circuitos que nascia num tê do
             eletroduto apagado fica solta, e o lançamento refaz a rota por outro caminho, deixando a velha (e às vezes uma descida em
             dobro) sem uso. Roteiro: quarto de teste, interruptor do sistema atrás da porta → mover → religar: 2 trechos soltos e 1
             descida em dobro. Saem os elec- sem rota nenhuma; o julgamento abaixo desfaz tudo se piorar) */
          var semUso = null;
          if (nS1 != null && nS1 > nS0) { var sr0 = semRotaElec(est0), sr1 = semRotaElec(estado); if (sr0 && sr1) semUso = sr1.filter(function (id) { return sr0.indexOf(id) < 0; }); }
          if (semUso && semUso.length && passo("limpar" + va, "Eletrodutos sem uso retirados: " + semUso.join(", "), semUso.map(function (id) { return { op: "apagar", id: id }; }))) { circuitos(); nS1 = soltasP(); }
        }
        var depois = errosLig(), ficou = depois.some(function (q) { return q.tipo === alvo.tipo && arr(q.ids).join(",") === arr(alvo.ids).join(","); });
        /* desfeita: volta o modelo, os passos E os avisos/pendências que a tentativa deixou (o resumo não fala do que não ficou) */
        if (ficou || errosTodos() >= tot0 || (nS0 != null && (nS1 == null || nS1 > nS0))) { acc = acc0; estado = est0; sig = sig0; out.passos.length = nPassos; out.avisos.length = nAv; out.pendencias.length = nPe; motivoC = ""; continue; }
        out.corrigidos.push({ tipo: alvo.tipo, texto: alvo.texto, solucao: String(sol.texto || sol.id).split(" — ")[0], ops: sol.ops.length, retirados: elecQueSairam(est0, estado) });   /* os circuitos já foram refeitos aqui: o "depois rode…" do texto não vale */
      }
    }
    /* (c2a) a SANCA ligada pelos quatro lados num projeto gravado antes (29/12/2026 — js/eleregras.js pontoDaSanca): a ligação da sala tem o registro vivo e não é refeita,
       então as caixas e os eletrodutos dos outros lados ficavam para sempre. Saem essas caixas (lig-) e os eletrodutos do SISTEMA que chegam nelas, a ligação da sala e os
       circuitos são refeitos, e o elec- que perdeu a rota sai. A fita que a ligação antiga desceu para a cota do forro volta para a faixa da sanca.
       ⚠ O julgamento é o de sempre: nenhuma caixa de lado, os erros não aumentam, nenhuma ponta solta nova; senão tudo é desfeito, com aviso. O que foi feito à mão fica. */
    function caixasDeLado() { try { return arr(Au.leitura(estado, aval).caixasLadoSanca); } catch (eS) { return []; } }
    if (o.autoCorrigir !== false && !motivoC && Il && Il.ligar) {
      var cS = caixasDeLado();
      if (cS.length) {
        var accS = acc.slice(), estS = estado, sigS = sig, nPaS = out.passos.length, nAvS = out.avisos.length, nPeS = out.pendencias.length, volS = voltas, rlS = rl, totS = errosTodos(), nSS = soltasP(), srS = semRotaElec(estado), ids0 = {}, ambS = {}, sancaS = {};
        cS.forEach(function (k) { ids0[k.id] = 1; if (k.amb) ambS[k.amb] = 1; sancaS[k.sanca] = 1; });
        var cxsS = arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return k && ids0[String(k.id)]; }), opsS = cxsS.map(function (k) { return { op: "apagar", id: String(k.id) }; });
        arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
          if (!t || !/^(lig|elec)-/.test(String(t.id)) || !t.p1 || !t.p2) return;
          if (cxsS.some(function (k) { return [t.p1, t.p2].some(function (q) { return Math.sqrt(Math.pow(num(q.x, 0) - num(k.x, 0), 2) + Math.pow(num(q.y, 0) - num(k.y, 0), 2) + Math.pow(num(q.z, 0) - num(k.z, 0), 2)) <= 0.12; }); })) opsS.push({ op: "apagar", id: String(t.id) });
        });
        arr(estado.sancas).forEach(function (s) {
          if (!s || !s.ok || !sancaS[String(s.id)]) return;
          arr(estado.familias).forEach(function (f) {
            if (!f || f.famId !== "ra-ilum-fita" || !/^elef-/.test(String(f.id)) || String(f.inst && f.inst.Sanca) !== String(s.id) || Math.abs(num(f.y, 0) + num(f.inst.Altura_montagem, 0) - num(s.cota, 0)) > 0.005) return;
            opsS.push({ op: "instancia", id: String(f.id), inst: { Altura_montagem: Math.round((num(s.cotaFaixa, 0) - 0.015 - num(f.y, 0)) * 1e4) / 1e4 } });
          });
        });
        passo("sanca-um-ponto", "Sanca com um ponto só, no driver: " + Object.keys(sancaS).join(", "), opsS);
        Object.keys(ambS).forEach(function (am) { var rS = null; try { rS = Il.ligar({ ops: base.concat(acc), estado: estado, avaliarFam: aval, ambiente: am }); } catch (eR) { rS = null; } if (rS && rS.ok) passo("sanca-religar-" + am, "Ligação da iluminação refeita: " + am, rS.ops); });
        circuitos();
        var srS1 = semRotaElec(estado), foraS = srS && srS1 ? srS1.filter(function (id) { return srS.indexOf(id) < 0; }) : [];
        if (foraS.length && passo("sanca-limpar", "Eletrodutos sem uso retirados: " + foraS.join(", "), foraS.map(function (id) { return { op: "apagar", id: id }; }))) circuitos();
        var nSS1 = soltasP();
        if (motivoC || caixasDeLado().length || errosTodos() > totS || nSS1 == null || (nSS != null && nSS1 > nSS)) {
          acc = accS; estado = estS; sig = sigS; out.passos.length = nPaS; out.avisos.length = nAvS; out.pendencias.length = nPeS; motivoC = ""; voltas = volS; rl = rlS;
          manuais.push("Sanca " + Object.keys(sancaS).join(", ") + ": tem caixa e eletroduto em mais de um lado, e não consegui refazer sozinho sem piorar a rede. O ponto é um só, o do driver: apague à mão as caixas " + Object.keys(ids0).join(", ") + " e os eletrodutos delas e rode Circuitos e quadro.");
        } else out.corrigidos.push({ tipo: "ELE_SANCA_LADOS", texto: "Sanca " + Object.keys(sancaS).join(", ") + " com caixa em " + cS.length + " lado(s) além do driver", solucao: "Refazer a ligação da sala só pelo driver", ops: opsS.length, retirados: elecQueSairam(estS, estado).filter(function (id) { return !opsS.some(function (o1) { return o1.op === "apagar" && o1.id === id; }); }) });
      }
    }
    /* (c2b) a CAIXA DE PASSAGEM REPETIDA ou ACIMA DO TETO, com eletroduto chegando (28/12/2026). Roteiro do defeito (projeto do Rogério, gravado antes):
       caixas a 4 e 8 cm uma da outra no meio da sala e 4×4 acima do topo da parede; o traçado não faz mais isso, mas o "Projeto elétrico completo" rodado
       de novo no projeto pronto deixava as velhas, e a pessoa tinha de tirar uma por uma no auditor.
       ⚠ Só a elecp- (caixa do sistema), só a solução que apaga a própria caixa, e o julgamento de sempre: todas tiveram de sair da lista, os erros caem pelo
       menos um por caixa e nenhuma ponta solta aparece; senão é desfeito e vai uma por vez. A posta à mão fica, com o erro no auditor. */
    var CAIXA_RUIM = { ELE_CAIXA_DUPLICADA: 1, ELE_CAIXA_TETO: 1 }, audP = null, audPEst = null;   /* (a última auditoria dos pontos: serve ao (c3) e à (e) se o modelo não mudou) */
    function caixasRuins() {
      var L0 = null, viu = {}; try { L0 = arr(AuP.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas); audP = L0; audPEst = estado; } catch (eR0) { return []; }
      return L0.map(function (q) {
        var s = CAIXA_RUIM[q.codigo] ? arr(q.solucoes).filter(function (x) { return x && x.id === "apagar" && arr(x.ops).length === 1 && x.ops[0].op === "apagar" && /^elecp-/.test(String(x.ops[0].id)); })[0] : null;
        var id = s ? String(s.ops[0].id) : ""; if (!id || viu[id]) return null; viu[id] = 1; return { id: id, q: q };
      }).filter(Boolean);
    }
    if (o.autoCorrigir !== false && !motivoC && AuP && AuP.auditar) {
      var tentC = {}, umaC = false;
      for (var vc = 0; vc < 12; vc++) {
        var cR = caixasRuins().filter(function (x) { return !tentC[x.id]; }); if (umaC) cR = cR.slice(0, 1); if (!cR.length) break;
        var accC = acc.slice(), estC = estado, sigC = sig, nPaC = out.passos.length, nAvC = out.avisos.length, nPeC = out.pendencias.length, volC = voltas, rlC = rl, totC = errosTodos(), nSC = soltasP();
        if (!passo("caixas-repetidas" + vc, "Caixas de passagem repetidas ou acima do teto retiradas: " + cR.map(function (x) { return x.id; }).join(", "), cR.map(function (x) { return { op: "apagar", id: x.id }; }))) break;
        circuitos();
        var restam = caixasRuins(), nSd = soltasP();
        if (motivoC || cR.some(function (x) { return restam.some(function (y) { return y.id === x.id; }); }) || errosTodos() > totC - cR.length || nSd == null || nSd > nSC) {
          acc = accC; estado = estC; sig = sigC; out.passos.length = nPaC; out.avisos.length = nAvC; out.pendencias.length = nPeC; motivoC = ""; voltas = volC; rl = rlC;
          if (cR.length > 1) umaC = true; else tentC[cR[0].id] = 1;
          continue;
        }
        cR.forEach(function (x) { tentC[x.id] = 1; out.corrigidos.push({ tipo: x.q.codigo, texto: x.q.titulo, solucao: "Tirar a caixa de passagem " + x.id, ops: 1 }); });
      }
    }
    /* (c3) a CAIXA DE PASSAGEM SEM ELETRODUTO sai sozinha (3ª revisão adversarial, 18/12/2026). Roteiro do defeito: o Corrigir de um
       ponto deixava a caixa dele como passagem (elecp-) e o religar/os circuitos refaziam a rede por outro caminho — a elecp- ficava sem
       eletroduto nenhum, cobrada no orçamento. O auditor dos pontos a dá como ELE_CAIXA_SOLTA; tirá-la é seguro: nenhum eletroduto chega
       nela (a captura do auditor cobre a do grafo da rede), então nenhuma rota muda.
       ⚠ Só a elecp- (caixa do sistema) e só a solução que apaga a própria caixa — conferido aqui. Uma passada, no fim, depois de tudo
       que mexe na rede: sem volta, nunca entra em laço; rodado de novo não acha nada (idempotente). */
    if (o.autoCorrigir !== false && !motivoC && AuP) {
      /* (a auditoria daqui serve à (e) quando nada mudou: o auditor dos pontos é caro no modelo grande) */
      var pCx = null, pCxEst = null; try { pCx = audP && audPEst === estado ? audP : arr(AuP.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas); pCxEst = estado; } catch (eCx) { pCx = null; }
      var opsCx = [], cxs = [];
      arr(pCx).forEach(function (q) {
        var id0 = String(arr(q.pecas)[0] || ""), s = arr(q.solucoes).filter(function (x) { return x && x.id === "apagar"; })[0];
        if (q.codigo !== "ELE_CAIXA_SOLTA" || !/^elecp-/.test(id0) || !s || !arr(s.ops).length || arr(s.ops).some(function (x) { return !x || x.op !== "apagar" || String(x.id) !== id0; })) return;
        opsCx.push({ op: "apagar", id: id0 }); cxs.push(q);
      });
      if (opsCx.length && passo("caixas-soltas", "Caixas de passagem sem eletroduto retiradas: " + cxs.map(function (q) { return q.pecas[0]; }).join(", "), opsCx))
        cxs.forEach(function (q) { out.corrigidos.push({ tipo: q.codigo, texto: q.titulo, solucao: "Tirar a caixa", ops: 1 }); });
    }
    /* fora do if: o (a2) dos pontos também corrige e avisa quando a ligação não roda */
    out.corrigidos.forEach(function (c) { out.avisos.push("Corrigido sozinho: " + c.texto + " → " + c.solucao + "." + (arr(c.retirados).length ? " Eletrodutos retirados (ficaram sem uso depois da correção): " + c.retirados.join(", ") + "." : "")); });
    manuais.forEach(function (t) { if (out.avisos.indexOf(t) < 0) out.avisos.push(t); });
    if (motivoC && !out.passos.some(function (p) { return /^circuitos/.test(p.id) && p.mudou; })) { out.motivo = motivoC; out.relatorio = { ok: false, motivo: motivoC, pendencias: out.pendencias.slice() }; return out; }
    if (motivoC) out.pendencias.push(motivoC);
    out.ops = acc.slice();
    out.lote = acc.length ? { op: "lote", id: "eleproj-" + (o.loteId || Date.now().toString(36)), origem: "eletrica-projeto", pedido: "Projeto elétrico completo", ops: acc.slice() } : null;
    /* (e) auditoria sobre o estado final */
    var Ad = EAU(), Ac = ECA(), aud = { pontos: [], circuitos: [] };
    try { if (Ad) aud.pontos = pCx && pCxEst === estado ? pCx : Ad.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas; } catch (e1) { aud.pontos = []; }
    try { if (Ac) aud.circuitos = Ac.auditar({ estado: estado, avaliarFam: aval, criterios: o.criterios }).problemas; } catch (e2) { aud.circuitos = []; }
    function cont(L, g) { return L.filter(function (p) { return g === "erro" ? p.gravidade === "erro" : p.gravidade !== "erro"; }).length; }
    out.auditoria = { pontos: { erros: cont(aud.pontos, "erro"), avisos: cont(aud.pontos, "aviso") }, circuitos: { erros: cont(aud.circuitos, "erro"), avisos: cont(aud.circuitos, "aviso") },
      problemas: aud.pontos.concat(aud.circuitos).map(function (p) { return { codigo: p.codigo, gravidade: p.gravidade, titulo: p.titulo }; }) };
    /* (f) o relatório */
    var rep = relatorio(estado, aval, o.criterios);
    rep.auditoria = out.auditoria; rep.passos = out.passos.slice(); rep.voltas = voltas; rep.corrigidos = out.corrigidos.slice();
    out.relatorio = rep; out.estadoFinal = estado;
    arr(rep.pendencias).forEach(function (t) { if (out.pendencias.indexOf(t) < 0) out.pendencias.push(t); });
    out.ok = true;
    return out;
  }

  var EleProjeto = { gerar: gerar, relatorio: relatorio, achatar: achatar };
  global.EleProjeto = EleProjeto;
  if (typeof module !== "undefined" && module.exports) module.exports = EleProjeto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
