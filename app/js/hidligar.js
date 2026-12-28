/* =====================================================================
 * hidligar.js — LIGAR A → B (modelagem pelos conectores, 17/10/2026). Motor PURO, ES5, Node-testável.
 *
 * Pedido do Rogério: "clico numa conexão e ligo até a outra, e ele já liga, já entendendo a inclinação que precisa";
 * "clicar num tubo a uma altura e depois num tubo a outra altura gera a ligação completa".
 *
 *   HidLigar.ligar(estado, avaliarFam, A, B, opts) → { ok, erro, opcoes: [{ estrategia, nome, ops, comprimento,
 *        avisos[] }], pendencias[] }
 *
 * A e B são PONTOS DE LIGAÇÃO (os mesmos que a tela mostra com o "+"):
 *   { tipo: "conector", x, y, z, sistema, dn, famInst?, parede? }   ponto de louça/equipamento (BimInst.conectoresDoEstado)
 *   { tipo: "peca", id, x, y, z, sistema }                          caixa/ralo (a entrada/saída é a captura da peça)
 *   { tipo: "ponta", trecho, x, y, z, sistema, dn }                 ponta solta de um tubo
 *   { tipo: "meio", trecho, x, y, z, sistema, dn }                  o meio de um tubo (vira tê/junção: o tubo é DIVIDIDO)
 *   { tipo: "vertical", trecho, x, z, yBase, yTopo, sistema, dn }   tubo de queda/coluna (a cota sai da inclinação)
 * O MESMO motor do traçado automático (js/hidrota.js) faz a rota: ortogonal/45°, nunca atravessa família, esgoto com
 * a declividade mínima por DN (HidNormas) e o sentido do escoamento A → B (A a montante). Se faltar altura até B, a
 * opção é descartada com o motivo (a tela mostra). Várias estratégias (parede/piso/forro) = várias opções: a tela
 * mostra a prévia, Tab alterna, Enter confirma.
 * ⚠ NENHUM valor de norma aqui: o que é norma vem do HidRota/HidNormas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HR() { return dep("HidRota", "./hidrota.js"); }
  function HB() { return dep("HidBocas", "./hidbocas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  function txt(v) { return v == null ? "" : String(v); }
  var EPS = 1e-6;   // hid:ok tolerância numérica de ponto flutuante (geometria, não norma)
  /* ⚠ A4 (revisão 13/11/2026): o último trecho da entrada a 45° (P → J) era empurrado DEPOIS da rota, sem passar por obstáculo — com o tubo de destino
     encostado na parede e A do lado da parede, o j45 atravessava a parede. Esta é a mesma conferência das pernas da rota: parede, pilar e outro tubo.
     Devolve o motivo da colisão, ou null se o trecho passa. */
  /* ⚠ NÃO CONFERIDO NÃO É LIVRE (revisão cruzada do Codex, volta 2, 20/12/2026, item 5 — ALTO): sem a leitura dos obstáculos (obs nulo: a leitura
     lançou) ou sem o motor geométrico, a conferência devolvia null — "passa" — e a perna entrava sem ninguém ter olhado parede nem pilar. Agora é um
     motivo: a opção sai com ele. tools/test-hid-caixa-perna-lateral.js [6] */
  var SEM_CONF = "não foi possível conferir os obstáculos";
  /* ⚠ PASSAR SOB (OU SOBRE) UMA PAREDE — DECISÃO PENDENTE DO ROGÉRIO (revisão cruzada do Codex, volta 2, 20/12/2026, item 6 — ALTO). Antes, a
     parede só contava se a faixa de cota do tubo cruzasse a dela: a perna 25 cm abaixo do piso passava "por baixo" da parede apoiada no piso. A
     base da parede não diz se ali há baldrame, laje ou espaço livre — e o Codex perguntou qual informação de projeto autoriza isso. Até o
     Rogério decidir, a regra é CONSERVADORA: toda parede cuja projeção em planta cruza a perna é obstáculo, e o motivo pede a conferência no
     projeto. A regra antiga (livre fora da faixa da parede) fica atrás de opcB.liberarSobParedeNoPiso, DESLIGADO: ninguém o liga hoje.
     tools/test-hid-caixa-perna-lateral.js [7] */
  /* ⚠ BALDRAME LIBERA (20/12/2026, decisão do Rogério: "passagem sob parede pode liberar quando tiver baldrame"). A perna que passa SOB a parede
     é liberada quando um baldrame corre sob ela no ponto da travessia: paralelo à parede (até ~6°), com o eixo da parede dentro da faixa do
     baldrame (meia largura + meia espessura + 5 cm) e cortado pela própria perna. Sem baldrame, continua o motivo "confirmar no projeto".
     tools/test-hid-caixa-perna-lateral.js [9] */
  function temBaldrameSob(G, obs, w, P, J, r) {
    var ax = w.p2.x - w.p1.x, az = w.p2.z - w.p1.z, La = Math.hypot(ax, az); if (La < EPS) return false;
    return arr(obs && obs.baldrames).some(function (b) {
      if (!b || !b.p1 || !b.p2) return false;
      var bx = b.p2.x - b.p1.x, bz = b.p2.z - b.p1.z, Lb = Math.hypot(bx, bz); if (Lb < EPS) return false;
      if (Math.abs(ax * bz - az * bx) / (La * Lb) > 0.1) return false;   // hid:ok ~6° de tolerância de paralelismo (geometria)
      var tol = num(b.largura, 0) / 2 + num(w.espessura, 0) / 2 + 0.05;   // hid:ok folga de 5 cm de desenho (geometria)
      function dl(q) { return Math.abs((q.x - b.p1.x) * bz - (q.z - b.p1.z) * bx) / Lb; }
      if (dl(w.p1) > tol || dl(w.p2) > tol) return false;
      var oB = G.retSeg(b.p1, b.p2, Math.max(num(b.largura, 0), num(w.espessura, 0)));
      return !!(oB && G.corta(oB, P, J, r));
    });
  }
  function bate45(estado, obs, P, J, dn, idTb, opcB) {
    var H = HR(), G = H && H._int; if (!G || !G.retSeg || !G.corta) return SEM_CONF + " (o motor geométrico não carregou)";
    if (!obs || typeof obs !== "object") return SEM_CONF + " (a leitura das paredes e pilares falhou)";
    if (arr(obs.pilares).length && !G.retCentro) return SEM_CONF + " (o motor geométrico não confere pilar)";
    if (arr(estado && estado.instalacoes && estado.instalacoes.trechos).length && !G.segSeg3) return SEM_CONF + " (o motor geométrico não confere tubo)";
    var r = num(dn, 50) / 2000, y0 = Math.min(P.y, J.y) - r, y1 = Math.max(P.y, J.y) + r;   // hid:ok raio = DN/2000 (mm → m) e DN de reserva (geometria)
    function faixa(b0, b1) { return y0 < b1 - EPS && y1 > b0 + EPS; }
    var m = null;
    var livreFora = !!(opcB && opcB.liberarSobParedeNoPiso);
    arr(obs && obs.paredes).forEach(function (w) {
      if (m) return; var o = G.retSeg(w.p1, w.p2, num(w.espessura, 0)), b0 = num(w.base, 0), b1 = b0 + num(w.altura, 0);
      if (!o || !G.corta(o, P, J, r)) return;
      if (faixa(b0, b1)) m = "atravessa a parede " + txt(w.id);
      else if (!livreFora) {
        if (y1 <= b0 + EPS && temBaldrameSob(G, obs, w, P, J, r)) return;   /* sob a parede COM baldrame: liberado (decisão do Rogério, 20/12) */
        m = (y1 <= b0 + EPS ? "passa sob a parede " + txt(w.id) + " sem baldrame" : "passa sobre a parede " + txt(w.id)) + " — confirmar no projeto";
      }
    });
    arr(obs && obs.pilares).forEach(function (q) {
      if (m || !G.retCentro) return; var o = G.retCentro(num(q.x, 0), num(q.z, 0), num(q.largura, 0), num(q.profundidade, 0), q.rotY);
      if (G.corta(o, P, J, r) && faixa(num(q.base, 0), num(q.base, 0) + num(q.altura, 0))) m = "atravessa o pilar " + txt(q.id);
    });
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (m || String(t.id) === String(idTb) || !t.p1 || !t.p2 || !G.segSeg3) return;
      if (G.segSeg3(P, J, t.p1, t.p2) < r + num(t.dn, 0) / 2000) m = "cruza o tubo " + txt(t.id);   // hid:ok raio = DN/2000 (mm → m) e DN de reserva (geometria)
    });
    return m;
  }
  /* a QUEDA do toco da caixa e das pernas laterais (revisão cruzada do Codex, 20/12/2026, item 4): cada trecho deitado desce ao menos a declividade
     mínima do DN (iS, m/m) — senão o motivo, com os números. Puro (exportado como _quedaToco para o teste ver a conferência sozinha). */
  /* rotulos (opcional): o nome de cada trecho no motivo (volta 2, item 4: "o 1º horizontal" do caminho "uma reta só") */
  function quedaToco(segs, iS, dn, idCx, rotulos) {
    var m = null;
    arr(segs).forEach(function (x, iX) {
      if (m || !x || !x.p1 || !x.p2) return;
      var Lx = Math.hypot(x.p2.x - x.p1.x, x.p2.z - x.p1.z), qx = x.p1.y - x.p2.y;
      if (Lx > 0.01 && qx < num(iS, 0) * Lx - 0.0002) m = (rotulos && rotulos[iX] ? rotulos[iX] : "a " + (iX === 0 ? "saída" : "perna lateral")) + " da caixa " + txt(idCx) + " ficaria " + (qx < 0 ? "SUBINDO " : "com queda de ") + (Math.abs(qx) * 1000).toFixed(1).replace(".", ",") + " mm em " + (Lx * 100).toFixed(0) + " cm (o mínimo do DN " + dn + " é " + (num(iS, 0) * 100).toFixed(1).replace(".", ",") + "%)";   // hid:ok 1 cm / 0,2 mm: tolerâncias de desenho e de arredondamento
    });
    return m;
  }
  var PREFIXO = "lg", SEQ = 0;   /* cada ligação com ids próprios (duas ligações no mesmo modelo não colidem) */

  /* o destino do HidRota a partir do ponto B */
  function destino(B, sis) {
    if (B.tipo === "vertical") return { tipo: sis === "esgoto" ? "tubo_queda" : "coluna", id: B.trecho, x: B.x, z: B.z, yBase: B.yBase, yTopo: B.yTopo, existente: true, ventilado: false };
    return { tipo: "ponto", id: B.trecho || B.id || "B", conector: { x: B.x, y: B.y, z: B.z, dn: num(B.dn, 0) } };
  }
  /* o tubo do meio é DIVIDIDO no ponto em que a ligação chega (a conexão — tê ou junção — fica no nó): js/biminst.js */
  function dividir(estado, idT, P) { var I = BI(); return I && I.dividirTrecho ? I.dividirTrecho(estado, idT, P) : []; }
  /* REBAIXO (13/11/2026): o corpo da caixa desce `dd` (grelha no piso): os tubos ligados nela descem junto (o arraste de js/biminstarr.js) e a peça
     grava o rebaixo (o 3D desenha o corpo e o prolongador por ele — js/biminstgeo.js corpoPeca; o orçamento conta o prolongador). → { ops } | { erro } */
  function opsRebaixo(estado, avaliarFam, pk, dd) {
    var ARR = dep("BimInstArr", "./biminstarr.js"), ra = ARR && ARR.arrastar ? ARR.arrastar(estado, avaliarFam, [pk.id], { x: 0, y: -dd, z: 0 }, { confirmar: true }) : null;
    if (!ra || !ra.ok) return { erro: ra ? ra.erro : "arraste indisponível" };
    return { ops: ra.ops.map(function (q) { if (q.op === "peca" && String(q.id) === String(pk.id)) { q.y = pk.y; q.rebaixo = r4(num(pk.rebaixo, 0) + dd); if (pk.saidaGirada) q.saidaGirada = true; } return q; }) };
  }
  /* o estado com a caixa rebaixada (só para achar as bocas: a rota não depende dela) */
  function comRebaixo(estado, pk, dd) {
    var e2 = {}; Object.keys(estado || {}).forEach(function (k) { e2[k] = estado[k]; });
    var ins = estado.instalacoes || {}; e2.instalacoes = {}; Object.keys(ins).forEach(function (k) { e2.instalacoes[k] = ins[k]; });
    var pk2 = JSON.parse(JSON.stringify(pk)); pk2.rebaixo = r4(num(pk.rebaixo, 0) + dd);
    e2.instalacoes.pecas = arr(ins.pecas).map(function (k) { return String(k.id) === String(pk.id) ? pk2 : k; });
    return { estado: e2, pk: pk2 };
  }
  /* ⚠ SEGUIR O TUBO (16/12/2026, pedido do Rogério): ligar a PONTA de um tubo deitado numa caixa ou num tubo maior SEM mexer na inclinação dele.
     "clicar no tubo e conectar a caixa: o tubo vai continuar descendo a inclinação que está predefinida para ele, a caixa fica onde você colocou,
     adapta a altura dela e conecta"; "clicar num tubo de 50 e num de 100: ele ajusta a altura do tubo de diâmetro menor, baixa ou sobe, e conecta
     seguindo a angulação das conexões, 45 ou 90 graus". O traçado de sempre (ligarRota) descia o tubo num joelho 90° até a cota da caixa — duas
     conexões a mais — e, com o tubo menor ABAIXO do maior, recusava. Esta é a 1ª opção da prévia; o Tab passa pelas rotas de sempre.
     → { opcao } | { motivo } | null (não se aplica: segue só o traçado de sempre) */
  function seguirTubo(estado, avaliarFam, A, B, opts) {
    var I = BI(); if (!I || !A || !B || A.tipo !== "ponta" || A.trecho == null) return null;
    var ins = (estado && estado.instalacoes) || {}, TS = arr(ins.trechos);
    var ta = TS.filter(function (t) { return String(t.id) === String(A.trecho); })[0]; if (!ta) return null;
    var Sis = I.SISTEMAS[ta.sistema]; if (!Sis || !Sis.gravidade) return null;   /* água: a ligação direta (js/hidmao.js) já sobe/desce no 2º tubo */
    var d3 = function (a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); };
    var k = d3(ta.p1, A) <= d3(ta.p2, A) ? "p1" : "p2", P = ta[k], Q = ta[k === "p1" ? "p2" : "p1"];
    var Lh = Math.hypot(P.x - Q.x, P.z - Q.z); if (Lh < 0.01) return null;   // hid:ok 1 cm: tubo de queda não "segue" (geometria)
    var u = { x: (P.x - Q.x) / Lh, z: (P.z - Q.z) / Lh }, imin = num(I.declMinDn(ta.sistema, num(ta.dn, 100)), 1) / 100, i0 = (Q.y - P.y) / Lh;   // hid:ok DN/declividade de reserva (o valor vem da norma)
    if (i0 < -1e-4) return null;   /* a ponta clicada é a de MONTANTE: seguir dela seria contra o escoamento */   // hid:ok 0,1 mm de tolerância (geometria)
    var i = Math.max(i0, imin), pref = PREFIXO + (opts.seq || (++SEQ) + "-");
    var ARR = dep("BimInstArr", "./biminstarr.js");
    var opTa = I.opDoTrecho(ta);
    function novoTrecho(id, a, b, dn) { var o = I.opDoTrecho(ta); o.id = id; o.dn = dn != null ? dn : ta.dn; o.p1 = a; o.p2 = b; delete o.continua; delete o.pecaIni; delete o.pecaFim; return o; }
    function pt(x, y, z) { return { x: r4(x), y: r4(y), z: r4(z) }; }
    function cm(v) { return (Math.abs(v) * 100).toFixed(1).replace(".", ","); }   // hid:ok m → cm (formatação)
    /* --- 3) caixa: ela fica onde está em planta; a altura dela vem do tubo */
    if (B.tipo === "peca" && B.id != null) {
      var pk = arr(ins.pecas).filter(function (q) { return String(q.id) === String(B.id); })[0], PP = pk ? I.PECAS[pk.peca] : null; if (!PP) return null;
      /* ⚠ a caixa com ENTRADAS DE CATÁLOGO (a sifonada: bocas DN 40/50) não recebe o tubo no centro: o ramal escolhe a boca e o DN dela (NBR 8160 —
         o DN 100 da bacia NÃO entra na caixa sifonada; tools/test-hid-clique.js [15e]). Essa fica com o traçado de sempre (ligarRota), que já trata as bocas */
      if (HB() && HB().bocas(estado, pk).some(function (b0) { return b0.papel === "entrada"; })) return null;
      var cx = pk.x - P.x, cz = pk.z - P.z, sC = cx * u.x + cz * u.z, eC = -cx * u.z + cz * u.x, ae = Math.abs(eC);
      if (sC <= 0.01) return { motivo: "a caixa " + pk.id + " fica para trás da ponta do tubo " + ta.id + " (o tubo seguindo a inclinação dele não chega nela)" };   // hid:ok 1 cm
      var cap = Math.max(num(PP.captura, 0), num(PP.r, 0)), ops = [], E, comp, como;
      if (ae <= cap) {   /* em linha: o tubo só ESTICA até a caixa (nenhuma conexão a mais) */
        E = pt(P.x + u.x * sC, P.y - i * sC, P.z + u.z * sC); opTa[k] = E; ops.push(opTa); comp = sC; como = "o tubo " + ta.id + " esticou " + cm(sC) + " cm até ela";
      } else {
        /* fora da linha: segue reto e entra na caixa por um desvio a 45° (cabe: a perna reta não fica negativa); senão joelho 90° */
        var s45 = sC - ae, a45 = s45 >= 0, sJ = a45 ? s45 : sC, Lj = a45 ? ae * Math.SQRT2 : ae;
        var J = pt(P.x + u.x * sJ, P.y - i * sJ, P.z + u.z * sJ); E = pt(pk.x, J.y - i * Lj, pk.z);
        opTa[k] = J; ops.push(opTa, novoTrecho(pref + "seg", J, E)); comp = sJ + Lj; como = "o tubo " + ta.id + " seguiu e entra nela por " + (a45 ? "um desvio a 45°" : "um joelho 90°");
      }
      var dy = r4(E.y - num(pk.y, 0)), avs = [];
      if (Math.abs(dy) > 1e-4) {   // hid:ok 0,1 mm de tolerância (geometria)
        var ra = ARR && ARR.arrastar ? ARR.arrastar(estado, avaliarFam, [pk.id], { x: 0, y: dy, z: 0 }, { confirmar: true }) : null;
        if (!ra || !ra.ok) return { motivo: "a caixa " + pk.id + " não " + (dy < 0 ? "desce" : "sobe") + " " + cm(dy) + " cm: " + (ra ? ra.erro : "arraste indisponível") };
        ops = ra.ops.concat(ops); avs = arr(ra.avisos).slice();
      }
      return { opcao: { estrategia: "seguir", nome: "Seguir o tubo " + ta.id + " na inclinação dele (" + (i * 100).toFixed(2).replace(".", ",") + "%) — a caixa " + pk.id + (Math.abs(dy) > 1e-4 ? (dy < 0 ? " desce " : " sobe ") + cm(dy) + " cm" : " já está na cota"),   // hid:ok % (formatação)
        ops: ops, comprimento: r4(comp), avisos: [como].concat(avs) } };
    }
    /* --- 4) tubo menor no maior: o menor sobe ou desce inteiro, na inclinação dele, e entra no maior por junção 45° (ou já chega a 45°) */
    if ((B.tipo === "meio" || B.tipo === "ponta") && B.trecho != null && String(B.trecho) !== String(ta.id)) {
      var tb = TS.filter(function (t) { return String(t.id) === String(B.trecho); })[0]; if (!tb || tb.sistema !== ta.sistema) return null;
      if (num(ta.dn, 0) > num(tb.dn, 0)) return null;   /* quem se ajusta é o MENOR: clicou o maior primeiro → o traçado de sempre */
      var up = tb.p1.y >= tb.p2.y ? tb.p1 : tb.p2, dw = up === tb.p1 ? tb.p2 : tb.p1, Lw = Math.hypot(dw.x - up.x, dw.z - up.z); if (Lw < 0.01) return null;   // hid:ok 1 cm
      var w = { x: (dw.x - up.x) / Lw, z: (dw.z - up.z) / Lw }, den = u.x * w.z - u.z * w.x; if (Math.abs(den) < 0.02) return null;   /* paralelos: não se cruzam */   // hid:ok seno de ~1° (geometria)
      var mx = up.x - P.x, mz = up.z - P.z, sX = (mx * w.z - mz * w.x) / den, tX = (mx * u.z - mz * u.x) / den, cs = u.x * w.x + u.z * w.z;
      var dnA = num(ta.dn, 40), dnB = num(tb.dn, 100), d45 = Math.max(0.15, (dnB + dnA) / 2000 + 0.10), BORDA = 0.15;   // hid:ok os mesmos 15 cm / meio-DN + 10 cm da junção a 45° do traçado (ligarRota)
      var sP, tJ, diag;
      if (Math.abs(cs) < 0.05) { sP = sX - d45; tJ = tX + d45; diag = true; }   // hid:ok perpendicular (±3°)
      else if (Math.abs(cs - Math.SQRT1_2) < 0.05) { sP = sX; tJ = tX; diag = false; }   // hid:ok já chega a 45° a favor do fluxo (±3°)
      else return null;
      if (sP < 0) return { motivo: "a ponta do tubo " + ta.id + " está perto demais do tubo " + tb.id + " para a junção a 45° (precisa de " + cm(d45) + " cm em linha antes dela)" };
      if (tJ < BORDA || tJ > Lw - BORDA) return { motivo: "a junção cairia fora do tubo " + tb.id + " (a menos de " + cm(BORDA) + " cm da ponta dele)" };
      var yJ = up.y + (dw.y - up.y) * (tJ / Lw), Jb = pt(up.x + w.x * tJ, yJ, up.z + w.z * tJ), Ldg = diag ? d45 * Math.SQRT2 : 0;
      var yPp = yJ + i * Ldg, Pp = pt(P.x + u.x * sP, yPp, P.z + u.z * sP), dyT = r4(yPp + i * sP - P.y), opsT = [], avT = [];
      if (Math.abs(dyT) > 1e-4 && ARR && ARR.arrastar) {   // hid:ok 0,1 mm de tolerância (geometria)
        var rt = ARR.arrastar(estado, avaliarFam, [ta.id], { x: 0, y: dyT, z: 0 }, { confirmar: true });
        if (rt && rt.ok) { opsT = rt.ops.filter(function (o) { return !(o.op === "trecho" && String(o.id) === String(ta.id)); }); avT = arr(rt.avisos).slice(); var oT = rt.ops.filter(function (o) { return o.op === "trecho" && String(o.id) === String(ta.id); })[0]; if (oT) opTa = oT; }
        else avT.push("o tubo " + ta.id + " não " + (dyT < 0 ? "desce" : "sobe") + " inteiro (" + (rt ? rt.erro : "arraste indisponível") + "): girou na outra ponta");
      }
      opTa = JSON.parse(JSON.stringify(opTa)); opTa[k] = Pp;
      var ko = k === "p1" ? "p2" : "p1", Lt = Math.hypot(opTa[ko].x - Pp.x, opTa[ko].z - Pp.z), it = Lt > 0.01 ? (k === "p2" ? opTa.p1.y - Pp.y : opTa.p2.y - Pp.y) / Lt : 0;   // hid:ok 1 cm
      if (it < imin - 1e-4) return { motivo: "o tubo " + ta.id + " ficaria com " + (it * 100).toFixed(2).replace(".", ",") + "%, abaixo da mínima do DN " + ta.dn + " (" + (imin * 100).toFixed(2).replace(".", ",") + "%)" };   // hid:ok % (formatação)
      var opsF = opsT.concat(dividir(estado, tb.id, Jb)).concat([opTa]);
      if (diag) opsF.push(novoTrecho(pref + "j45", Pp, Jb, ta.dn));
      return { opcao: { estrategia: "seguir", nome: "Ajustar o tubo " + ta.id + " (DN " + ta.dn + ") ao tubo " + tb.id + " (DN " + tb.dn + "): " + (Math.abs(dyT) > 1e-4 ? (dyT < 0 ? "desce " : "sobe ") + cm(dyT) + " cm" : "já está na cota") + ", junção a 45°",   // hid:ok 0,1 mm (geometria)
        ops: opsF, comprimento: r4(sP + Ldg), avisos: ["o tubo " + ta.id + " seguiu na inclinação dele (" + (i * 100).toFixed(2).replace(".", ",") + "%) e entra no " + tb.id + (diag ? " por um joelho 45° e a junção" : " pela junção a 45°")].concat(avT) } };   // hid:ok % (formatação)
    }
    return null;
  }
  /* ⚠ A METRAGEM DE UMA OPÇÃO PELA GEOMETRIA FINAL (revisão cruzada do Codex, volta 1 item 8 e volta 2 item 7, 20/12/2026). Cada opção media de um
     jeito: a rota pela proposta do HidRota, "Seguir o tubo" pela projeção horizontal do prolongamento (como se fosse tubo novo), "Pela linha de
     referência" somando por inteiro o tubo existente que aparecia nas ops. Aqui é um cálculo só: os tubos do modelo ANTES (excluir = ids que não
     contam como existentes: as provisórias do 1º clique) e DEPOIS das ops (trecho = o tubo com aquele id passa a ser este; apagar tira), em 3D:
       comprimento    = tubo NOVO de esgoto/água/pluvial = Δ total − prolongamento (o tubo dividido no meio não muda o total: não conta);
       prolongamento  = o quanto os tubos que já existiam CRESCERAM (o "seguir o tubo" que estica a ponta) — informado à parte;
       ventilacao     = Δ total da ventilação.
     Puro; a tela (js/biminstui.js) passa toda opção por aqui. tools/test-hid-caixa-perna-lateral.js [8] */
  function metragem(estado, ops, excluir) {
    var ex = {}; arr(excluir).forEach(function (id) { ex[String(id)] = 1; });
    function Lt(t) { return Math.hypot(num(t.p2.x, 0) - num(t.p1.x, 0), num(t.p2.y, 0) - num(t.p1.y, 0), num(t.p2.z, 0) - num(t.p1.z, 0)); }
    var antes = {}, depois = {};
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { if (!t || !t.p1 || !t.p2 || ex[String(t.id)]) return; antes[String(t.id)] = { L: Lt(t), v: t.sistema === "ventilacao" }; });
    Object.keys(antes).forEach(function (k) { depois[k] = antes[k]; });
    (function ach(l) { arr(l).forEach(function (o) {
      if (!o) return; if (o.op === "lote") { ach(o.ops); return; }
      if (o.op === "trecho" && o.id != null && o.p1 && o.p2) depois[String(o.id)] = { L: Lt(o), v: o.sistema === "ventilacao" };
      else if (o.op === "apagar" && o.id != null) delete depois[String(o.id)];
    }); })(ops);
    var dN = 0, dV = 0, pr = 0;
    Object.keys(depois).forEach(function (k) { if (depois[k].v) dV += depois[k].L; else dN += depois[k].L; var a = antes[k]; if (a && !depois[k].v && depois[k].L > a.L) pr += depois[k].L - a.L; });
    Object.keys(antes).forEach(function (k) { if (antes[k].v) dV -= antes[k].L; else dN -= antes[k].L; });
    return { comprimento: r4(dN - pr), prolongamento: r4(pr), ventilacao: r4(dV) };
  }
  /* aplica a metragem a cada opção (mantém o número antigo da rota em comprimentoRota, quando ele existe) */
  function medirOpcoes(estado, opcoes, excluir) {
    arr(opcoes).forEach(function (o) { if (!o) return; var m = metragem(estado, o.ops, excluir); o.comprimento = m.comprimento; o.comprimentoProlongamento = m.prolongamento; o.comprimentoVentilacao = m.ventilacao; });
    return opcoes;
  }
  /* o Ligar A → B: SEGUIR O TUBO (quando se aplica) é a 1ª opção; as rotas do traçado vêm depois (Tab) */
  /* RALO DE SAÍDA LATERAL (26/12/2026, hid-ralo tipos "-lateral"): o bocal é horizontal, então o tubo tem de SAIR NA DIREÇÃO DELE antes de qualquer descida — sem este toco a rota começava
     descendo na ponta do bocal, como se a saída fosse pelo fundo. O toco é o mesmo da peça caixa/ralo (15 cm na declividade mínima); destino atrás da saída → duas curvas de 45°
     para o lado dele (nunca joelho de 90° na planta), como na peça. → { ops:[trechos], fim:{x,y,z} } ou null (não é ralo de saída lateral) */
  function tocoLateral(estado, avaliarFam, famInst, B, prefixo) {
    var f = arr(estado && estado.familias).filter(function (x) { return String(x.id) === String(famInst); })[0];
    var sempre = f && f.famId === "hid-tg-ralo-quadrado";   /* o ralo quadrado Tigre só existe com saída lateral (+X); no hid-ralo quem diz é o tipo */
    if (!f || (f.famId !== "hid-ralo" && !sempre) || typeof avaliarFam !== "function") return null;
    var av = null; try { av = avaliarFam(f.famId, f.tipoId, f.inst || {}); } catch (e) { av = null; }
    if (!av || !av.valores || !(sempre || av.valores.Saida_lateral)) return null;
    var I = BI(), c = arr(I.conectoresDoEstado(estado, avaliarFam)).filter(function (k) { return String(k.famInst) === String(famInst) && k.sistema === "esgoto"; })[0];
    if (!c) return null;
    var rot = num(f.rotY, 0), dx = Math.cos(rot), dz = -Math.sin(rot), dn = num(c.dn, 40) || 40, iS = num(I.inclinacaoMinima ? I.inclinacaoMinima("esgoto", dn) : null, 2) / 100;   // hid:ok DN de reserva (a declividade vem da norma)
    var Lt = 0.15, q0 = { x: r4(c.x), y: r4(c.y), z: r4(c.z) }, q1 = { x: r4(q0.x + dx * Lt), y: r4(q0.y - iS * Lt), z: r4(q0.z + dz * Lt) };   // hid:ok 15 cm de toco reto: a bolsa + a folga até a 1ª conexão (o mesmo da peça)
    function T(n, p1, p2) { return { op: "trecho", id: prefixo + "toco" + n, sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: p1, p2: p2 }; }
    var ops = [T("", q0, q1)], fim = q1;
    if (B && (num(B.x, 0) - q1.x) * dx + (num(B.z, 0) - q1.z) * dz < 0) {
      var px = -dz, pz = dx; if ((B.x - q1.x) * px + (B.z - q1.z) * pz < 0) { px = -px; pz = -pz; }
      var L = 0.15, ux = (dx + px) * Math.SQRT1_2, uz = (dz + pz) * Math.SQRT1_2;   // hid:ok 15 cm cada perna (bolsa + folga), como na peça
      var qd = { x: r4(q1.x + ux * L), y: r4(q1.y - iS * L), z: r4(q1.z + uz * L) }, q2 = { x: r4(qd.x + px * L), y: r4(qd.y - iS * L), z: r4(qd.z + pz * L) };
      ops.push(T("2", q1, qd), T("3", qd, q2)); fim = q2;
    }
    return { ops: ops, fim: fim, dn: dn };
  }
  /* o "Ligar A → B" saindo de um ralo de saída lateral: a rota começa na ponta do toco (um tubo, não a louça) e o toco vai à frente das ops de cada opção */
  function ligarLateral(estado, avaliarFam, A, B, opts) {
    if (!A || A.tipo !== "conector" || A.famInst == null || !B || (A.sistema && A.sistema !== "esgoto")) return null;
    var pre = PREFIXO + (opts.seq || (++SEQ) + "-"), tk = tocoLateral(estado, avaliarFam, A.famInst, B, pre);
    if (!tk) return null;
    var obs = null; try { obs = HR().obstaculosDoBim(estado, avaliarFam); } catch (eO) { obs = null; }
    for (var i = 0; i < tk.ops.length; i++) {
      var bx = bate45(estado, obs, tk.ops[i].p1, tk.ops[i].p2, tk.dn, null, opts);
      if (bx) return { ok: false, erro: "a saída lateral do ralo " + txt(A.famInst) + " " + bx + " — gire o ralo para o lado da ligação", opcoes: [] };
    }
    var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; }); o2._quedaMin = 0.006;   // hid:ok 6 mm: a ponta do toco já é tubo (o mesmo da saída da peça)
    var r = ligarRota(estado, avaliarFam, { tipo: "ponta", x: tk.fim.x, y: tk.fim.y, z: tk.fim.z, sistema: "esgoto", dn: tk.dn, famInst: A.famInst }, B, o2);
    if (r && r.ok) r.opcoes = arr(r.opcoes).map(function (o) {
      var c = {}; Object.keys(o).forEach(function (k) { c[k] = o[k]; });
      c.ops = unirColineares(JSON.parse(JSON.stringify(tk.ops)).concat(o.ops), arr(estado && estado.instalacoes && estado.instalacoes.trechos));
      var m = metragem(estado, c.ops); c.comprimento = m.comprimento; c.comprimentoProlongamento = m.prolongamento; c.comprimentoVentilacao = m.ventilacao;
      return c;
    });
    return r;
  }
  function ligar(estado, avaliarFam, A, B, opts) {
    opts = opts || {};
    var lat = ligarLateral(estado, avaliarFam, A, B, opts);
    if (lat) { if (lat.ok) medirOpcoes(estado, lat.opcoes); return lat; }
    var sg = null; try { sg = opts.semSeguir ? null : seguirTubo(estado, avaliarFam, A, B, opts); } catch (eS) { sg = null; }
    var r = ligarRota(estado, avaliarFam, A, B, opts);
    if (!sg || !sg.opcao) { if (sg && sg.motivo && r && !r.ok) r.erro = r.erro + " (seguindo o tubo: " + sg.motivo + ")"; if (r && r.ok) medirOpcoes(estado, r.opcoes); return r; }
    if (r && r.ok) { r.opcoes = [sg.opcao].concat(r.opcoes); r.ladosSaida = null; r.entradasB = null; medirOpcoes(estado, r.opcoes); return r; }
    return { ok: true, opcoes: medirOpcoes(estado, [sg.opcao]), pendencias: r ? arr(r.pendencias) : [] };
  }
  /* ⚠ ÁGUA QUENTE NO LIGAR A → B (21/12/2026, pedido do Rogério "segue com a água quente no HidLigar"). O motor do traçado (js/hidrota.js)
     só tem a rota de ÁGUA FRIA; a quente caía em "o sistema agua_quente ainda não" e o Tab da ligação pela parede (js/hidmao.js) ficava
     sem a 2ª opção. A rota de pressão é a MESMA (ortogonal, embutida, sem declividade): a quente é traçada como fria e VOLTA quente —
     sistema, material da quente (ppr/cpvc/cobre, nunca o PVC soldável da fria) e o DN comercial desse material.
     ⚠ Os tubos de água quente que JÁ ESTÃO no modelo entram no motor como "água fria" (é a água que o motor desvia como obstáculo:
     js/hidrota.js tubosAgua) — sem isso a quente nova atravessava a quente existente. Tubo que já existia e volta na proposta
     (dividido/esticado) fica com o sistema e o material dele: só o tubo NOVO vira quente. */
  function ligarRota(estado, avaliarFam, A, B, opts) {
    opts = opts || {};
    var sisQ = (A && A.sistema) || (B && B.sistema), I = BI();
    if (sisQ !== "agua_quente" || !I || !I.SISTEMAS || !I.SISTEMAS.agua_quente || (A && B && A.sistema && B.sistema && A.sistema !== B.sistema)) return ligarRota0(estado, avaliarFam, A, B, opts);
    var SQ = I.SISTEMAS.agua_quente, mat = opts.material && arr(SQ.materiais).indexOf(opts.material) >= 0 ? opts.material : SQ.material;
    var dns = arr(I.MATERIAIS && I.MATERIAIS[mat] && I.MATERIAIS[mat].dns);
    function dnQ(d) { d = num(d, 0); if (!dns.length || dns.indexOf(d) >= 0) return d; var m = dns.filter(function (x) { return x >= d; })[0]; return m != null ? m : dns[dns.length - 1]; }
    function comoFria(P) { if (!P) return P; var o = JSON.parse(JSON.stringify(P)); if (o.sistema === "agua_quente") o.sistema = "agua_fria"; return o; }
    var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; });
    o2.opsModelo = (function rec(L) { return arr(L).map(function (op) { if (!op) return op; if (op.op === "lote") { var l = {}; Object.keys(op).forEach(function (k) { l[k] = op[k]; }); l.ops = rec(op.ops); return l; } return op.op === "trecho" && op.sistema === "agua_quente" ? comoFria(op) : op; }); })(opts.opsModelo);
    var orig = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { if (t && t.id != null) orig[String(t.id)] = t; });
    var r = ligarRota0(estado, avaliarFam, comoFria(A), comoFria(B), o2);
    function txtQ(v) { return typeof v === "string" ? v.replace(/água fria/g, "água quente").replace(/Água fria/g, "Água quente") : v; }
    if (r) {
      if (r.erro) r.erro = txtQ(r.erro);
      arr(r.opcoes).forEach(function (o) {
        (function rec(L) { arr(L).forEach(function (x) {
          if (!x) return; if (x.op === "lote") { rec(x.ops); return; }
          if (x.op !== "trecho" || x.sistema !== "agua_fria") return;
          var t0 = x.id != null ? orig[String(x.id)] : null;
          if (t0) { x.sistema = t0.sistema; if (t0.material) x.material = t0.material; return; }
          x.sistema = "agua_quente"; x.material = mat; x.dn = dnQ(x.dn);
        }); })(o.ops);
        if (o.nome) o.nome = txtQ(o.nome);
        o.avisos = arr(o.avisos).map(function (a) { if (a && typeof a === "object") { a.texto = txtQ(a.texto); return a; } return txtQ(a); });
      });
      r.pendencias = arr(r.pendencias).map(function (q) { if (q && typeof q === "object") { if (q.texto) q.texto = txtQ(q.texto); if (q.motivo) q.motivo = txtQ(q.motivo); return q; } return txtQ(q); });
    }
    return r;
  }
  function ligarRota0(estado, avaliarFam, A, B, opts) {
    opts = opts || {};
    var A0 = A ? JSON.parse(JSON.stringify(A)) : A, B0 = B ? JSON.parse(JSON.stringify(B)) : B, estado0 = estado;   /* estado0: o modelo como veio (a metragem compara com ele; abaixo `estado` pode virar a cópia com a caixa girada) */
    var H = HR(), I = BI(); if (!H || !I) return { ok: false, erro: "Motor do traçado não carregado.", opcoes: [] };
    if (!A || !B) return { ok: false, erro: "Clique o ponto de partida e o de chegada.", opcoes: [] };
    var sis = A.sistema || B.sistema;
    if (A.sistema && B.sistema && A.sistema !== B.sistema) return { ok: false, erro: "Sistemas diferentes (" + I.SISTEMAS[A.sistema].nome + " × " + I.SISTEMAS[B.sistema].nome + "): não se ligam.", opcoes: [] };
    if (!I.SISTEMAS[sis] || (sis !== "esgoto" && sis !== "agua_fria" && sis !== "pluvial")) return { ok: false, erro: "Ligar A → B: esgoto, pluvial, água fria e água quente (o sistema " + txt(sis) + " ainda não).", opcoes: [] };
    var sisRota = sis === "pluvial" ? "esgoto" : sis;
    /* LIGAR POR CLIQUE (13/11/2026): o aparelho do ponto A pela família (js/hidkit.js) — o DN do ramal de descarga sai da norma pelo aparelho
       (lavatório DN 40, bacia DN 100…), nunca o DN da ferramenta. O ponto do aparelho sem DN próprio não herda o DN do destino (a caixa) */
    if (A.tipo === "conector" && A.famInst != null && !A.aparelho) {
      var K = dep("HidKit", "./hidkit.js"), fA = arr(estado && estado.familias).filter(function (f) { return String(f.id) === String(A.famInst); })[0];
      if (K && fA && K.tipoDaFamilia) { var tA = K.tipoDaFamilia(fA.famId, fA.tipoId); if (K.aparelhoNorma) tA = K.aparelhoNorma(tA); if (tA) { A.aparelho = tA; if (opts.dnAparelho == null) A._dnPeloAparelho = true; } }
    }
    var dnA = num(A.dn, 0) || (A._dnPeloAparelho ? 0 : num(B.dn, 0));
    /* BOCAS DE CATÁLOGO NO DESTINO (13/11/2026, pedido do Rogério: "o tubo chega na caixa mas não no ponto da entrada"): a caixa sifonada tem N
       entradas DN 40 do catálogo (js/hidbocas.js). A ligação termina EXATAMENTE numa entrada livre do mesmo DN — a mais alinhada com a chegada;
       ocupada → a seguinte; nenhuma → recusa com o motivo. Peça sem boca de catálogo: o centro, com aviso. */
    /* a peça de ORIGEM (ralo, caixa) sai no DN da boca de saída do catálogo — nunca o DN da ferramenta */
    var PkA0 = A.tipo === "peca" && A.id != null && HB() ? arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return String(k.id) === String(A.id); })[0] : null;
    var sA0 = PkA0 ? HB().bocas(estado, PkA0).filter(function (b) { return b.papel === "saida"; })[0] : null;
    if (sA0) dnA = num(sA0.dn, dnA);
    var PkB0 = B.tipo === "peca" && B.id != null ? arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return String(k.id) === String(B.id); })[0] : null;
    var bocasB = null, avisoBoca = null, entradasB = null, avisoDnEntrada = null;
    if (PkB0 && sisRota === "esgoto" && HB()) {
      /* ⚠ DN DO APARELHO (29/11/2026, hidro à mão F1): sem DN no ponto, o do aparelho sai da norma (HidMao.dnDoPonto: lavatório 40, pia 50…) — antes o
         "DN de reserva 40" valia para qualquer aparelho e a chegada na caixa saía num DN que não era o do ramal. */
      var dnAp = dnA;
      if (!dnAp && A.tipo === "conector" && A.famInst != null) { var HMd = global.HidMao || null;   /* só se já está carregado (na tela está): o require traria o HidMao para os testes que não o têm e mudaria o traço à mão deles */ try { dnAp = HMd && HMd.dnDoPonto ? num(HMd.dnDoPonto(estado, { tipo: "aparelho", famInst: A.famInst, dn: 0 }, "esgoto"), 0) : 0; } catch (eDn) { dnAp = 0; } }
      var dnChega = dnA || dnAp || 40;   // hid:ok DN de reserva do ramal de descarga (o mesmo do traçado)
      var eB = HB().entradasLivres(estado, PkB0, A, dnChega);
      if (eB.semBoca) avisoBoca = "a " + txt((I.PECAS[PkB0.peca] || {}).nome).toLowerCase() + " " + PkB0.id + " não tem boca de entrada no catálogo: ligado ao centro dela (confira a entrada na obra)";
      else if (!eB.ok && eB.dnDiferente) {
        /* DN DIFERENTE (revisão 13/11, achado 3): nenhuma caixa do catálogo tem entrada DN 50 (Amanco: todas DN 40) e a caixa não ganha redução.
           NBR 8160: o aparelho do esgoto primário descarrega por um DESCONECTOR — a caixa sifonada é um; sem entrada do DN, o ramal entra no
           TUBO DE SAÍDA da caixa por junção (a jusante do fecho dela) e o aparelho leva o SIFÃO próprio (desconector), que fica como pendência. */
        var sCx = HB().bocas(estado, PkB0).filter(function (b) { return b.papel === "saida"; })[0], tS = null;
        if (sCx) arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
          if (tS || num(t.dn, 0) < dnChega) return;
          var dP = Math.hypot(t.p1.x - sCx.x, t.p1.y - sCx.y, t.p1.z - sCx.z), dc = Math.hypot(t.p1.x - PkB0.x, t.p1.z - PkB0.z);
          if (dP <= sCx.dn / 2000 + 0.02 || (dc <= num((PkB0.hub || {}).r, 0.12) + 0.01 && Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z) > 0.3)) tS = t;   // hid:ok 2 cm / 30 cm: tolerâncias de desenho
        });
        if (tS && !opts._semDesvioDn) {
          var Ls = Math.hypot(tS.p2.x - tS.p1.x, tS.p2.z - tS.p1.z), fr = Math.min(0.5, Math.max(0.2, (Ls - 0.3) / Ls));   // hid:ok o ponto da junção no tubo de saída (longe das bolsas)
          var Bm = { tipo: "meio", trecho: tS.id, x: r4(tS.p1.x + (tS.p2.x - tS.p1.x) * fr), y: r4(tS.p1.y + (tS.p2.y - tS.p1.y) * fr), z: r4(tS.p1.z + (tS.p2.z - tS.p1.z) * fr), sistema: B.sistema || "esgoto", dn: tS.dn };
          var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; }); o2._semDesvioDn = true;
          var rD = ligarRota0(estado, avaliarFam, A0, Bm, o2);
          if (rD.ok) { rD.opcoes.forEach(function (o) { o.avisos.unshift(eB.erro + ": pela NBR 8160 o ramal DN " + dnChega + " entra no tubo de saída " + tS.id + " da caixa por junção — o aparelho precisa de SIFÃO próprio DN " + dnChega + " (desconector; orce à parte)"); o.desvioDn = tS.id; }); return rD; }
          return { ok: false, erro: eB.erro + "; pelo tubo de saída " + tS.id + " também não fecha: " + rD.erro, opcoes: [] };
        }
        return { ok: false, erro: eB.erro + ". Pela NBR 8160 o ramal DN " + dnChega + " vai a uma caixa com entrada DN " + dnChega + " (nenhuma no catálogo) ou, com sifão próprio, ao ramal de esgoto: ligue primeiro a saída da caixa e clique no tubo de saída dela", opcoes: [] };
      }
      else if (!eB.ok) return { ok: false, erro: eB.erro, opcoes: [] };
      else { bocasB = eB.bocas; entradasB = bocasB.map(function (b0) { return b0.id; });
        /* ⚠ DN DA CHEGADA = DN DA ENTRADA DA CAIXA (29/11/2026, pedido do Rogério: "tem que lançar de acordo com o tubo que está na caixinha sifonada"):
           a entrada serve se o DN dela é IGUAL OU MAIOR que o do aparelho (HidBocas.entradasLivres já pulou as menores). O ramal INTEIRO sai no DN da entrada:
           nenhuma redução na caixa; a ampliação (se a entrada é maior que o aparelho; anel/adaptador do sifão) fica UMA vez, no ponto do aparelho — a rede hoje não a deduz (o conector da família não traz DN), por isso o aviso diz. Contra a alternativa (DN do aparelho no ramal e o da entrada só no último trecho): essa soma uma redução real no meio do ramal. */
        var dnEnt = num(bocasB[0].dn, 0);
        if (dnEnt > dnChega && A.tipo === "conector") { dnA = dnEnt; avisoDnEntrada = "o ramal sai do aparelho no DN " + dnChega + " e segue no DN " + dnEnt + ", o da entrada da caixa " + txt(PkB0.id) + ": ponha a ampliação (anel/adaptador) no ponto do aparelho — a rede não a deduz nem a conta; nenhuma redução na caixa"; }
        else if (dnEnt > dnChega) { dnA = dnEnt; avisoDnEntrada = "o ramal chega à caixa " + txt(PkB0.id) + " no DN " + dnEnt + ", o da entrada dela"; }
        if (arr(eB.puladas).length) avisoDnEntrada = (avisoDnEntrada ? avisoDnEntrada + "; " : "") + "a " + arr(eB.puladas).map(function (b0) { return String(b0.id).replace("entrada", "entrada "); }).join(", ") + " (DN " + eB.puladas[0].dn + ") é menor que o ramal DN " + dnChega + " e foi pulada";
        /* a ENTRADA escolhida pela pessoa (14/11/2026: "quando a peça tem mais de uma entrada, pedir qual") — sem ela, a mais alinhada (antes) */
        if (opts.entradaId != null) { var bE = bocasB.filter(function (b0) { return String(b0.id) === String(opts.entradaId); }); if (bE.length) bocasB = bE; } }
    }
    var bocaB = null, rebB = null, LBOCA = 0.15;   // hid:ok 15 cm retos antes da boca: o comprimento da bolsa + a folga até a 1ª conexão (o mesmo toco da saída)
    /* SAÍDA DA CAIXA SIFONADA/RALO (13/11/2026): a saída sai no SENTIDO que o usuário girou a peça (rotY, passos de 45° na colocação) — um toco reto
       da boca da saída para fora, na declividade de norma, e a rota segue da ponta dele. DN da saída = o último número do DN da peça (100x100x50 → 50) */
    var tocoLat = null, tocoA = null, PkA = A.tipo === "peca" && A.id != null ? arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return String(k.id) === String(A.id); })[0] : null;
    /* caixa nunca girada (rotY 0, o padrão da colocação): sem toco — o traçado escolhe por onde a saída vai, como antes; o giro da pessoa manda quando existe.
       ⚠ A6 (revisão 13/11/2026): "girada" é o campo saidaGirada (gravado pelo giro e pela colocação girada) — quem girava 8 × 45° voltava a 0° e perdia a
       escolha. Projeto salvo antes do campo: rotY ≠ 0 continua valendo como girada; rotY 0 sem o campo = livre, como sempre foi. */
    /* ⚠ SEMPRE PELA BOCA DE SAÍDA (14/11/2026 — o Rogério: "a saída da caixa sifonada tem que sair da saída mesmo, não pode ficar saindo de
       outro campo; as entradas têm as entradas"). A caixa nunca girada saía do CENTRO (a rota escolhia o lado — e o tubo saía por onde ficava
       uma entrada). Agora: caixa sem giro e SEM tubo ligado → a saída gira para o lado de B (passos de 45°, o mesmo giro da colocação) e o giro
       fica gravado na peça (instAlterar); com tubo já ligado nas bocas, o giro de agora vale (girar moveria as entradas dos tubos ligados).
       opts.saidaRot (rad) = a escolha da pessoa, quando a tela perguntar o lado. */
    var altSaida = null;
    if (PkA && sisRota === "esgoto" && /^(caixa_sifonada|ralo_)/.test(String(PkA.peca))) {
      var girada0 = PkA.saidaGirada === true || Math.abs(num(PkA.rotY, 0)) > EPS, rC0 = num((I.PECAS[PkA.peca] || {}).r, 0.05);   // hid:ok raio de reserva do corpo (geometria)
      var ligada0 = arr(estado && estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return [t.p1, t.p2].some(function (q) { return Math.hypot(q.x - PkA.x, q.z - PkA.z) <= rC0 + 0.06; }); });   // hid:ok 6 cm: a bolsa da boca (geometria)
      var rotN = opts.saidaRot != null ? num(opts.saidaRot, 0) : (!girada0 && !ligada0 ? Math.round(Math.atan2(-(B.z - PkA.z), B.x - PkA.x) / (Math.PI / 4)) * (Math.PI / 4) : null);   // hid:ok passos de 45° (o giro da colocação)
      if (rotN != null && (!girada0 || opts.saidaRot != null)) {
        var Pk2 = {}; Object.keys(PkA).forEach(function (k) { Pk2[k] = PkA[k]; }); Pk2.rotY = r4(rotN); Pk2.saidaGirada = true; PkA = Pk2;
        estado = JSON.parse(JSON.stringify(estado)); arr(estado.instalacoes && estado.instalacoes.pecas).forEach(function (k) { if (String(k.id) === String(PkA.id)) { k.rotY = PkA.rotY; k.saidaGirada = true; } });
        altSaida = { op: "instAlterar", id: PkA.id, rotY: PkA.rotY, saidaGirada: true };
      } else if (!girada0) { var Pk3 = {}; Object.keys(PkA).forEach(function (k) { Pk3[k] = PkA[k]; }); Pk3.saidaGirada = true; PkA = Pk3; }
    }
    if (PkA && sisRota === "esgoto" && /^(caixa_sifonada|ralo_)/.test(String(PkA.peca)) && (PkA.saidaGirada === true || Math.abs(num(PkA.rotY, 0)) > EPS)) {
      var PPa = I.PECAS[PkA.peca] || {}, dnS = num(String(PkA.dn || PPa.dn || "").split("x").pop(), 0) || 50, rot = num(PkA.rotY, 0);   // hid:ok tolerância de desenho / DN de reserva (geometria, não norma)
      var dx = Math.cos(rot), dz = -Math.sin(rot), rC = num(PPa.r, 0.05), yS = opts._yToco != null ? opts._yToco : r4(num(PkA.y, 0) - num(PPa.h, 0.1) + dnS / 2000 + 0.01);   // hid:ok 1 cm: a geratriz de baixo da saída acima do fundo do corpo (geometria)
      /* BOCAS DE CATÁLOGO (13/11/2026, js/hidbocas.js): a saída é a boca de saída da peça (DN do catálogo, no sentido do giro) */
      var bSa = HB() ? HB().bocas(estado, PkA).filter(function (b) { return b.papel === "saida"; })[0] : null;
      if (bSa) { dnS = num(bSa.dn, dnS); if (opts._yToco == null) yS = bSa.y; }
      var iS = num(I.inclinacaoMinima ? I.inclinacaoMinima("esgoto", dnS) : null, 2) / 100;   /* a declividade mínima do DN (a mesma do traçado) */
      var Lt = 0.15, q0 = bSa ? { x: bSa.x, y: yS, z: bSa.z } : { x: r4(PkA.x + dx * rC), y: yS, z: r4(PkA.z + dz * rC) }, q1 = { x: r4(q0.x + dx * Lt), y: r4(yS - iS * Lt), z: r4(q0.z + dz * Lt) };   // hid:ok 15 cm de toco reto: o comprimento da bolsa + a folga até a 1ª conexão (geometria)
      tocoA = { op: "trecho", id: "lgcx" + (opts.seq || (++SEQ) + "-") + "toco", sistema: "esgoto", material: "pvc_esgoto", dn: dnS, p1: q0, p2: q1 };
      A = { tipo: "ponta", x: q1.x, y: q1.y, z: q1.z, sistema: "esgoto", dn: dnS }; dnA = dnS;
      /* ⚠ A SAÍDA DE COSTAS PARA O DESTINO (14/11/2026 — print do Rogério: "o tubo não pode ficar passando pelo outro"): a caixa já ligada não gira
         (giraria as entradas dos tubos dela) e a saída apontava para longe de B — a rota saía da ponta do toco e VOLTAVA por cima dele (dois tubos
         um dentro do outro). Agora o toco vira de LADO (joelho 90° para o lado de B) antes de a rota seguir. */
      var vBx = B.x - q1.x, vBz = B.z - q1.z;
      if (vBx * dx + vBz * dz < 0) {
        var px = -dz, pz = dx; if (vBx * px + vBz * pz < 0) { px = -px; pz = -pz; }
        /* ⚠ DUAS CURVAS DE 45°, NUNCA UM JOELHO 90° NA PLANTA (19/12/2026 — o Rogério: "sempre em ângulos de curvas com 45 graus para não fazer curvas em
           90 graus na planta baixa"; nbr8160.json: mudança de direção horizontal de 45° no máximo). A perna lateral era UM trecho a 90° do toco; agora é
           uma diagonal a 45° (meio caminho entre a saída e o lado de B) e depois o lado de B — dois joelhos de 45°. Achado pelo ímã do traço à mão. */
        var Ld = 0.15, Ll = 0.15, ux = (dx + px) * Math.SQRT1_2, uz = (dz + pz) * Math.SQRT1_2;   // hid:ok 15 cm cada perna: bolsa + folga até a próxima conexão (geometria)
        var qd = { x: r4(q1.x + ux * Ld), y: r4(q1.y - iS * Ld), z: r4(q1.z + uz * Ld) }, q2 = { x: r4(qd.x + px * Ll), y: r4(qd.y - iS * Ll), z: r4(qd.z + pz * Ll) };
        tocoLat = [{ op: "trecho", id: tocoA.id + "2", sistema: "esgoto", material: "pvc_esgoto", dn: dnS, p1: q1, p2: qd },
                   { op: "trecho", id: tocoA.id + "3", sistema: "esgoto", material: "pvc_esgoto", dn: dnS, p1: qd, p2: q2 }];
        A = { tipo: "ponta", x: q2.x, y: q2.y, z: q2.z, sistema: "esgoto", dn: dnS };
      }
    }
    var con = { id: "c", sistema: sisRota, dn: dnA || num(A.dn, 0), x: A.x, y: A.y, z: A.z };
    if (A.parede) con.parede = A.parede;
    var par = { estrategias: opts.estrategias || (sisRota === "esgoto" ? ["piso", "forro"] : ["parede", "piso", "forro"]), prefixo: PREFIXO + (opts.seq || (++SEQ) + "-"), dn: {}, terreo: opts.terreo !== false,
               tracadoParcial: false /* rota:parcial só vale no traçado automático de AMBIENTE; a ligação pontual (1 aparelho → 1 destino) recusa com o motivo, nunca "liga" sem o tubo */ };
    /* ⚠ 6 mm, não 1 mm (26/11/2026): com 1 mm a "descida" do toco até o ramal saía com 0,9 mm, o modelador recusa tubo de até 5 mm e a estratégia
       inteira caía — caixa sifonada → tubo de queda nunca ligava ("o modelador recusou lg-piso-es-4"). Com 6 mm ela existe e o arremate abaixo (vt)
       a tira: a caixa desce com o prolongador ou o toco inclina e funde no 1º horizontal (um tubo só, nenhuma luva). */
    if (tocoA || opts._quedaMin) par.quedaMin = 0.006;   /* a ponta do toco da caixa já está na cota da rota: sem a descida mínima do ponto de APARELHO (é tubo, não louça) */   // hid:ok 6 mm: acima do menor tubo que o modelador aceita (5 mm)
    /* o id do "aparelho" é o da FAMÍLIA do ponto: a conferência tubo × louça sabe que o toco que chega nele é dela */
    var apId = A.famInst != null ? String(A.famInst) : "A";
    if (dnA > 0) par.dn[apId + ":c"] = dnA;
    /* CHEGAR NO MEIO DE UM TUBO DE ESGOTO (13/11/2026): a ligação entra por JUNÇÃO A 45° A FAVOR DO FLUXO (NBR 8160) — nunca correndo por cima do
       tubo até o ponto (o que saía antes: um trecho sobreposto e um tê). A rota vai até um ponto ao lado do tubo, recuado para montante, e o último
       trecho entra a 45° em planta no ponto clicado. O lado é o de A; o fluxo, o da declividade do tubo (p1 mais alto = montante). */
    var entra45 = null;
    if (sisRota === "esgoto" && B.tipo === "meio" && B.trecho) {
      var Tb = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(B.trecho); })[0];
      if (Tb) {
        var up = Tb.p1.y >= Tb.p2.y ? Tb.p1 : Tb.p2, dw = up === Tb.p1 ? Tb.p2 : Tb.p1, ux = dw.x - up.x, uz = dw.z - up.z, Lu = Math.hypot(ux, uz);
        if (Lu > 1e-6) {   // hid:ok tolerância de desenho / DN de reserva (geometria, não norma)
          ux /= Lu; uz /= Lu;
          var nx = -uz, nz = ux; if ((A.x - B.x) * nx + (A.z - B.z) * nz < 0) { nx = -nx; nz = -nz; }
          var obs45 = null; try { obs45 = H.obstaculosDoBim(estado, avaliarFam); } catch (eO45) { obs45 = null; }   /* falhou → bate45 dá o motivo (item 5) */
          var dnB = num(Tb.dn, 100), d45 = Math.max(0.15, (dnB + dnA) / 2000 + 0.10), iB = num(I.inclinacaoMinima ? I.inclinacaoMinima("esgoto", dnA || 40) : null, 2) / 100;   // hid:ok 15 cm mínimo / meio-DN + 10 cm: a derivação sai da bolsa da junção antes do joelho 45° (geometria)
          var J = { x: r4(B.x), y: r4(B.y), z: r4(B.z) }, Ld = d45 * Math.SQRT2, deslocJ = 0;
          /* A JUNÇÃO NUNCA A MONTANTE DE QUEM LIGA (15/11/2026, Casa 487: caixa sifonada em frente ao ponto clicado no DN 100): a junção a 45° é a favor do
             fluxo — o ramal tem de vir de MONTANTE dela. Com a caixa na altura do clique (ou depois dele), a rota fazia um zigue-zague (diagonal, volta de
             37 mm contra o fluxo e joelho 90° no horizontal: a caixa "não encaixava" no traçado). A junção anda a jusante, no mesmo tubo, até ficar
             a d45 (a distância da diagonal) à frente da caixa em planta: a rota é uma reta + UM joelho 45° + a junção. Só anda se couber no tubo (≥ 15 cm
             da ponta de jusante); senão fica como o clique e a rota se vira como antes. */
          var sA = (A.x - up.x) * ux + (A.z - up.z) * uz, sJ0 = (J.x - up.x) * ux + (J.z - up.z) * uz, sJ1 = sA + d45;
          if (sJ1 > sJ0 + 0.01 && sJ1 <= Lu - 0.15) {   // hid:ok 1 cm de tolerância / 15 cm até a ponta do tubo (geometria, não norma)
            var fJ = sJ1 / Lu; deslocJ = sJ1 - sJ0;
            J = { x: r4(up.x + ux * sJ1), y: r4(up.y + (dw.y - up.y) * fJ), z: r4(up.z + uz * sJ1) };
          }
          /* o lado de A primeiro; colidiu (parede, pilar, outro tubo) → o lado oposto; os dois colidem → recusa com o motivo */
          var Pp = null, mot = [];
          [1, -1].forEach(function (sg) {
            if (Pp) return;
            var Pc = { x: r4(J.x - ux * d45 + sg * nx * d45), y: 0, z: r4(J.z - uz * d45 + sg * nz * d45) };
            Pc.y = Math.ceil((J.y + iB * Math.hypot(Pc.x - J.x, Pc.z - J.z)) * 10000 - 1e-6) / 10000;   /* para CIMA no 0,1 mm: o arredondamento nunca deixa a junção abaixo da mínima */
            var b45 = bate45(estado, obs45, Pc, J, dnA || 40, Tb.id, opts);   // hid:ok raio = DN/2000 (mm → m) e DN de reserva (geometria)
            if (b45) mot.push((sg > 0 ? "do lado de A " : "do outro lado ") + b45); else Pp = Pc;
          });
          if (!Pp) return { ok: false, erro: "a entrada a 45° no tubo " + txt(Tb.id) + " não cabe: " + mot.join("; ") + " — escolha outro ponto do tubo (mais longe da parede) ou ligue numa ponta/caixa", opcoes: [] };
          entra45 = { J: J, P: Pp, deslocJ: deslocJ };
          B = { tipo: "ponto", x: Pp.x, y: Pp.y, z: Pp.z, sistema: B.sistema, dn: dnA, trecho: B.trecho };
        }
      }
    }
    var dest = {}; dest[sisRota] = destino(B, sisRota);
    var piso = num(opts.piso, num(A.y, 0));
    var entrada = { aparelhos: [{ id: apId, aparelho: txt(A.aparelho), grupo: "1", conectores: [con] }], pecas: [], destinos: dest, grupos: [{ id: "1", piso: piso }], piso: piso,
                    obstaculos: H.obstaculosDoBim(estado, avaliarFam), parametros: par, opsModelo: arr(opts.opsModelo) };
    var r = H.propor(entrada);
    if (bocasB) {
      var iBc = num(I.inclinacaoMinima ? I.inclinacaoMinima("esgoto", dnA || 40) : null, 2) / 100, r0 = r;   // hid:ok DN de reserva
      /* a ALTURA da entrada a ficha não cota (js/hidfamilias.js Entrada_prof: "o projeto grava a profundidade"): do topo do corpo para baixo, de
         1 em 1 cm, até a geratriz de cima da saída (a entrada fica sempre acima da saída: o fecho hídrico) */
      var yMinE = HB().yMinEntrada(estado, PkB0, dnA || 40);   // hid:ok DN de reserva
      function tentaBoca(b0, yb) {
        var bb = JSON.parse(JSON.stringify(b0)); bb.y = r4(yb);
        var Po = { x: r4(bb.x + bb.dir.x * LBOCA), y: r4(bb.y + iBc * LBOCA), z: r4(bb.z + bb.dir.z * LBOCA) };
        dest[sisRota] = destino({ tipo: "ponto", id: PkB0.id, x: Po.x, y: Po.y, z: Po.z, dn: dnA }, sisRota); entrada.destinos = dest;
        var rr = H.propor(entrada); return arr(rr.opcoes).length ? { r: rr, boca: bb, P: Po } : { r: rr };
      }
      /* desempenho: a mais baixa primeiro (se nem ela fecha, a boca não serve); fechou → busca binária da MAIS ALTA que fecha (1 cm) */
      for (var ib = 0; ib < bocasB.length && !bocaB; ib++) {
        var yTop = bocasB[ib].y, yLo = Math.min(yTop, yMinE), tl = tentaBoca(bocasB[ib], yLo);
        r = tl.r; if (!tl.boca) continue;
        var tt = tentaBoca(bocasB[ib], yTop), achou = tt.boca ? tt : tl;
        if (!tt.boca) { var lo = yLo, hi = yTop; while (hi - lo > 0.01) { var md = (hi + lo) / 2, tm = tentaBoca(bocasB[ib], md); if (tm.boca) { lo = md; achou = tm; } else hi = md; } }   // hid:ok 1 cm de resolução da busca (geometria)
        r = achou.r; bocaB = { boca: achou.boca, P: achou.P };
      }
      /* nenhuma altura do corpo fecha (o ramal chega mais fundo que a entrada mais baixa acima do fecho hídrico): a CAIXA DESCE com o prolongador
         (até BimInst.limiteRebaixo) e os tubos dela descem junto. A entrada NUNCA fica abaixo da saída (revisão 13/11, achado 2): sem rebaixo
         que feche, recusa com os números. */
      var limB = Math.max(0, HB().limiteRebaixo(PkB0) - num(PkB0.rebaixo, 0));
      function tentaRebaixo(dd) {
        var cr = comRebaixo(estado, PkB0, dd), e2 = HB().entradasLivres(cr.estado, cr.pk, A, dnChega); if (!e2.ok) return null;
        var yM = HB().yMinEntrada(cr.estado, cr.pk, dnChega), t2 = tentaBoca(e2.bocas[0], Math.min(e2.bocas[0].y, yM));
        return t2.boca ? { t: t2, b0: e2.bocas[0], yM: yM } : null;
      }
      if (!bocaB && bocasB.length && limB > 0.001 && tentaRebaixo(limB)) {   // hid:ok 1 mm
        var dLo = 0, dHi = limB, okR = tentaRebaixo(limB), ddB = limB;
        while (dHi - dLo > 0.005) { var dm = (dLo + dHi) / 2, tr = tentaRebaixo(dm); if (tr) { dHi = dm; okR = tr; ddB = dm; } else dLo = dm; }   // hid:ok 5 mm de resolução do rebaixo
        ddB = r4(Math.ceil(ddB * 200) / 200); okR = tentaRebaixo(ddB) || okR;   // hid:ok o rebaixo em passos de 5 mm (corte do prolongador)
        var hiE = okR.b0.y, loE = Math.min(okR.b0.y, okR.yM), ach3 = okR.t;
        while (hiE - loE > 0.01) { var mE = (hiE + loE) / 2, tE = tentaBoca(okR.b0, mE); if (tE.boca) { loE = mE; ach3 = tE; } else hiE = mE; }   // hid:ok 1 cm
        var oR = opsRebaixo(estado, avaliarFam, PkB0, ddB);
        if (oR.ops) { r = ach3.r; bocaB = { boca: ach3.boca, P: ach3.P }; rebB = { dd: ddB, ops: oR.ops }; }
      }
      if (!bocaB && bocasB.length) {
        var yM0 = HB().yMinEntrada(estado, PkB0, dnChega);
        return { ok: false, erro: "a entrada da " + txt((I.PECAS[PkB0.peca] || {}).nome).toLowerCase() + " " + PkB0.id + " não fecha: a mais baixa acima do fecho hídrico fica na cota " + yM0.toFixed(3).replace(".", ",") + " m" +
          (limB > 0.001 ? " e nem com o corpo " + Math.round(limB * 100) + " cm mais fundo (o prolongador de catálogo)" : " e esta caixa não tem prolongador com insumo no catálogo") + " o ramal chega com a declividade mínima — " +
          (r.descartadas && r.descartadas[0] ? r.descartadas[0].motivo : "sem altura") + ". Use caixa mais alta, suba o ramal ou ligue noutra caixa", opcoes: [], descartadas: r.descartadas, pendencias: r.pendencias };
      }
      if (!bocaB) return { ok: false, erro: "nenhuma entrada livre da " + txt((I.PECAS[PkB0.peca] || {}).nome).toLowerCase() + " " + PkB0.id + " fecha a rota: " + (r.descartadas && r.descartadas[0] ? r.descartadas[0].motivo : (r0.descartadas && r0.descartadas[0] ? r0.descartadas[0].motivo : "sem altura")), opcoes: [], descartadas: r.descartadas, pendencias: r.pendencias };
    }
    /* LIGAR POR CLIQUE (13/11/2026): o destino CAIXA SIFONADA / RALO / CAIXA DE INSPEÇÃO recebe o tubo em qualquer altura da captura do corpo — a
       cota do clique (logo abaixo da grelha) é só a 1ª tentativa. O esgoto chega com a declividade de norma (HidRota) e, sem altura, a entrada desce
       no corpo da peça de 2 em 2 cm até o fundo útil (a geratriz de baixo do tubo acima do fundo da peça). Nunca acima do clique. */
    var Pk = B.tipo === "peca" && B.id != null ? arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return String(k.id) === String(B.id); })[0] : null;
    var PP = Pk ? I.PECAS[Pk.peca] : null;
    if (sisRota === "esgoto" && PP && !bocasB && !arr(r.opcoes).length) {
      var yFundo = num(Pk.y, 0) - num(PP.prof, 0) + num(dnA, 40) / 2000 + 0.02, PASSO = 0.02;   // hid:ok 2 cm de folga do fundo e passo de busca (geometria, não norma)
      for (var yB = num(B.y, 0) - PASSO; yB >= yFundo && !arr(r.opcoes).length; yB -= PASSO) {
        var B2 = {}; Object.keys(B).forEach(function (q) { B2[q] = B[q]; }); B2.y = r4(yB);
        dest[sisRota] = destino(B2, sisRota); entrada.destinos = dest;
        r = H.propor(entrada);
      }
    }
    /* a saída da caixa na cota em que a rota anda: sem o toco no alto e o par de joelhos 90° descendo logo depois (nenhuma conexão a mais). A boca desce
       no corpo da caixa até a cota do 1º horizontal, se ela couber acima do fundo útil */
    if (tocoA) arr(r.opcoes).forEach(function (o) {
      var vt = arr(o.ops).filter(function (x) { return x.op === "trecho" && Math.abs(x.p1.x - A.x) + Math.abs(x.p1.z - A.z) < 1e-3 && Math.abs(x.p1.x - x.p2.x) + Math.abs(x.p1.z - x.p2.z) < 1e-3 && x.p2.y < x.p1.y - 0.001; })[0];   // hid:ok 1 mm / 0,1 mm: tolerâncias de desenho
      var yF = num(PkA.y, 0) - num((I.PECAS[PkA.peca] || {}).prof, 0.3) + num(tocoA.dn, 50) / 2000 + 0.02;   // hid:ok 2 cm acima do fundo útil (geometria)
      if (!vt) { o.toco = JSON.parse(JSON.stringify(tocoA)); return; }
      var dy = tocoA.p1.y - tocoA.p2.y, y2 = vt.p2.y;
      /* REBAIXO DA CAIXA (13/11/2026): a boca de saída é FIXA no corpo (catálogo). O destino mais baixo que a saída pede uma descida logo depois
         da caixa (par de joelhos 90°): em vez disso a CAIXA DESCE — o corpo com o prolongamento do catálogo, a grelha no piso acabado — até o
         limite do prolongamento; os tubos já ligados nela descem junto (o arraste de js/biminstarr.js) e a entrada é refeita com eles. */
      if (bSa) {
        var queda = vt.p1.y - vt.p2.y, lim = Math.max(0, HB().limiteRebaixo(PkA) - num(PkA.rebaixo, 0)), dd = r4(Math.min(queda, lim)), ARR = dep("BimInstArr", "./biminstarr.js");
        o.toco = JSON.parse(JSON.stringify(tocoA));
        if (!(dd >= 0.001)) { if (queda > 0.001) o.avisos.push("a caixa " + txt(PkA.id) + " não tem prolongamento no catálogo para descer: a saída desce " + (queda * 100).toFixed(1).replace(".", ",") + " cm logo depois dela"); return; }   // hid:ok 1 mm
        var oRa = opsRebaixo(estado, avaliarFam, PkA, dd);
        if (!oRa.ops) { o.avisos.push("a caixa " + txt(PkA.id) + " não pôde descer (" + oRa.erro + "): a saída desce logo depois dela"); return; }
        o.rebaixoOps = oRa.ops;
        o.toco.p1.y = r4(o.toco.p1.y - dd); o.toco.p2.y = r4(o.toco.p2.y - dd);
        /* o resto (o prolongador acabou) cabe no próprio toco sem passar da declividade MÁXIMA (NBR 8160, es8160.declividade_maxima)? o toco desce
           mais e some o degrau vertical (um tubo vertical de milímetros entre o toco e a rota virava cruzeta) */
        var rem = queda - dd, NNm = dep("HidNormas", "./hidnormas.js"), tMx = null; try { tMx = NNm && NNm.tabela ? NNm.tabela("es8160.declividade_maxima") : null; } catch (eM) { tMx = null; }
        var iMx = tMx && tMx.linhas && tMx.linhas[0] ? num(tMx.linhas[0].valor, 0) / 100 : 0, Lto = Math.hypot(o.toco.p2.x - o.toco.p1.x, o.toco.p2.z - o.toco.p1.z);
        if (rem > 1e-4 && iMx > 0 && Lto > 0 && ((o.toco.p1.y - o.toco.p2.y) + rem) / Lto <= iMx + 1e-9) { o.toco.p2.y = r4(o.toco.p2.y - rem); rem = 0; }
        /* ou no 1º horizontal depois dele (ele começa mais alto, na cota do toco, e fica mais inclinado — até a máxima) */
        var hz1 = rem > 1e-4 && iMx > 0 ? arr(o.ops).filter(function (x) { return x.op === "trecho" && x !== vt && Math.abs(x.p1.x - vt.p2.x) + Math.abs(x.p1.z - vt.p2.z) + Math.abs(x.p1.y - vt.p2.y) < 1e-3; })[0] : null;   // hid:ok 1 mm
        var Lh1 = hz1 ? Math.hypot(hz1.p2.x - hz1.p1.x, hz1.p2.z - hz1.p1.z) : 0;
        /* ⚠ com a PERNA LATERAL (duas de 45°) entre o toco e o 1º horizontal eles não se tocam: "uma reta só" igualava a ponta do toco e o início
           do horizontal à cota yJ, e a lateral voltava a SUBIR até yJ (revisão cruzada do Codex, 20/12/2026, item 4) — só sem a perna */
        var mesmaDir = !tocoLat && hz1 && Lto > 0 && Lh1 > 0 && Math.abs((hz1.p2.x - hz1.p1.x) / Lh1 - (o.toco.p2.x - o.toco.p1.x) / Lto) + Math.abs((hz1.p2.z - hz1.p1.z) / Lh1 - (o.toco.p2.z - o.toco.p1.z) / Lto) < 2e-3;   // hid:ok mesma direção (arredondamento)
        if (mesmaDir && (o.toco.p1.y - hz1.p2.y) / (Lto + Lh1) <= iMx + 1e-9) {   /* na mesma direção: UMA reta da boca até o fim dele (vira um tubo só, sem luva) */
          var iU = (o.toco.p1.y - hz1.p2.y) / (Lto + Lh1), yJ = r4(o.toco.p1.y - iU * Lto); o.toco.p2.y = yJ; hz1.p1 = { x: hz1.p1.x, y: yJ, z: hz1.p1.z }; rem = 0;
        } else if (hz1 && Lh1 > 0.05 && (hz1.p1.y + rem - hz1.p2.y) / Lh1 <= iMx + 1e-9) { hz1.p1 = { x: hz1.p1.x, y: r4(hz1.p1.y + rem), z: hz1.p1.z }; rem = 0; }   // hid:ok 5 cm
        if (rem <= 1e-4) o.ops = o.ops.filter(function (x) { return x !== vt; }); else vt.p1 = { x: vt.p1.x, y: r4(vt.p1.y - dd), z: vt.p1.z };
        o.avisos.push("o corpo da caixa " + txt(PkA.id) + " desceu " + (dd * 100).toFixed(1).replace(".", ",") + " cm com o prolongador (grelha no piso acabado; o prolongador entra no orçamento); os tubos ligados nela desceram junto");
        return;
      }
      /* ⚠ A QUEDA DA PERNA LATERAL (revisão cruzada do Codex, 20/12/2026, item 4): a boca desce até a cota do 1º horizontal MAIS a queda das duas
         pernas de 45° que ficam entre o toco e ele. Antes o toco terminava NA cota do horizontal: a diagonal descia dela e a lateral voltava a
         SUBIR até lá (contra-declividade de 3 mm em 15 cm — medido: toco3 com queda −0,0030). tools/test-hid-caixa-perna-lateral.js [1] */
      var dLat = tocoLat ? Math.max(0, tocoLat[0].p1.y - tocoLat[tocoLat.length - 1].p2.y) : 0;
      if (y2 + dLat + dy < yF) { o.toco = JSON.parse(JSON.stringify(tocoA)); return; }
      var tc = JSON.parse(JSON.stringify(tocoA)); tc.p1.y = r4(y2 + dLat + dy); tc.p2.y = r4(y2 + dLat); o.toco = tc;
      o.ops = o.ops.filter(function (x) { return x !== vt; });
    });
    var div = B.tipo === "meio" ? null : null, obsLat = null;
    /* ⚠ OS TUBOS EXISTENTES (revisão cruzada do Codex, 20/12/2026, item 8): o comprimento informado é o dos tubos NOVOS na geometria final — não o da
       proposta do HidRota (que não via o toco, as pernas, a boca, a junção, a ventilação). Dividido ou deslocado não conta: já existia.
       Desde a volta 2 (item 7) é a função metragem(), a mesma de toda opção; o crescimento de tubo existente sai em comprimentoProlongamento. */
    var opcoes = r.opcoes.map(function (o) {
      var ops = o.ops.filter(function (x) { return x.op === "trecho" || x.op === "acessorio"; }).filter(function (x) { return !(x.op === "acessorio"); });
      if (sis === "pluvial") ops.forEach(function (x) { if (x.op === "trecho") { x.sistema = "pluvial"; x.material = I.SISTEMAS.pluvial.material; } });
      var antes = [];
      if (entra45) {
        ops.push({ op: "trecho", id: par.prefixo + "j45", sistema: sis, material: (ops[ops.length - 1] || {}).material || "pvc_esgoto", dn: dnA || num((ops[ops.length - 1] || {}).dn, 40), p1: entra45.P, p2: entra45.J });   // hid:ok tolerância de desenho / DN de reserva (geometria, não norma)
        /* a rota pode chegar na ponta da diagonal virando 90° (a diagonal da junção vai para o outro lado): a mesma correção da chegada na caixa */
        var jL = Math.hypot(entra45.J.x - entra45.P.x, entra45.J.z - entra45.P.z), alJ = jL > 0.01 ? alinharChegada(ops, entra45.J, { x: (entra45.J.x - entra45.P.x) / jL, z: (entra45.J.z - entra45.P.z) / jL }, estado, avaliarFam, [A.famInst], (entra45.P.y - entra45.J.y) / jL, [B.trecho]) : null;   // hid:ok 1 cm
        if (alJ) ops = alJ.ops;
        antes = dividir(estado, B.trecho, entra45.J);
      } else if (B.tipo === "meio" && B.trecho) {
        /* o ponto de chegada é o do trecho dividido: a última ponta da rota toca o meio dele */
        var fim = null; ops.forEach(function (x) { if (x.op === "trecho" && Math.hypot(x.p2.x - B.x, x.p2.z - B.z) < 0.05) fim = x.p2; });   // hid:ok tolerância de desenho (5 cm) para achar a ponta da rota no meio do trecho — não é valor de norma
        antes = dividir(estado, B.trecho, fim || B);
      }
      if (A.tipo === "meio" && A.trecho) antes = antes.concat(dividir(estado, A.trecho, A));
      var avVent = null, noVent = null;
      if (tocoA) {
        var tocoO = o.toco || JSON.parse(JSON.stringify(tocoA)), vt0 = null;
        if (opts.ventilar !== false && /^caixa_sifonada/.test(String(PkA.peca))) { try { vt0 = ventilacaoDaCaixa(estado, avaliarFam, PkA, tocoO, par.prefixo, num(opts.piso, 0), ops); } catch (eV) { vt0 = null; if (typeof process !== "undefined" && process.env && process.env.HID_DEBUG) console.log("vent:", eV); } }
        var latL = tocoLat ? JSON.parse(JSON.stringify(tocoLat)) : null, lat0 = latL ? latL[0] : null, lat = latL ? latL[latL.length - 1] : null;
        if (lat) {   /* a perna lateral liga a ponta do toco ao 1º ponto da rota (a mesma cota: sem degrau de milímetros) */
          lat0.p1 = { x: tocoO.p2.x, y: tocoO.p2.y, z: tocoO.p2.z };
          if (lat0 !== lat) { lat0.p2.y = r4(tocoO.p2.y - (tocoLat[0].p1.y - tocoLat[0].p2.y));   /* a diagonal mantém a sua queda, a partir da ponta do toco (que pode ter descido com a caixa) */ lat.p1 = { x: lat0.p2.x, y: lat0.p2.y, z: lat0.p2.z }; }
          /* ⚠ (19/12/2026, achado pelo ímã do traço: caixa sifonada rebaixada → ramal DN 100 fundo) o 1º ponto da rota é a ponta que NENHUM outro trecho
             da rota alcança — não a primeira por x,z: com a caixa rebaixada a rota começa por uma VERTICAL no mesmo x,z do 1º horizontal, e a perna
             lateral ia direto ao pé dela (diagonal descendo) deixando a vertical solta (ponta solta + "joelho 90°" no horizontal). */
          var r1s = ops.filter(function (x) { return x.op === "trecho" && Math.abs(x.p1.x - lat.p2.x) + Math.abs(x.p1.z - lat.p2.z) < 1e-3; });   // hid:ok 1 mm: tolerância de desenho
          var r1o = r1s.filter(function (x) { return !ops.some(function (y) { return y !== x && y.op === "trecho" && Math.abs(y.p2.x - x.p1.x) + Math.abs(y.p2.z - x.p1.z) + Math.abs(y.p2.y - x.p1.y) < 1e-3; }); })[0] || r1s[0];   // hid:ok 1 mm
          if (r1o) lat.p2 = { x: r1o.p1.x, y: r1o.p1.y, z: r1o.p1.z };
          /* ⚠ CONFERÊNCIA FINAL DO TOCO E DAS PERNAS, nas cotas e pontas DEPOIS de todos os encaixes (revisão cruzada do Codex, 20/12/2026, itens 4 e 5):
             (4) cada um desce ao menos a declividade mínima do DN — a diagonal conservava a queda, mas a lateral podia voltar a subir até o 1º ponto
                 da rota; (5) as pernas não atravessam parede, pilar nem outro tubo — a busca da rota (HidRota) começa DEPOIS delas e elas entravam
                 no resultado sem a conferência que a chegada a 45° já tinha (bate45). Falhou → a opção sai, com o motivo (nunca oferecida torta). */
          var errLat = quedaToco(lat0 === lat ? [tocoO, lat0] : [tocoO, lat0, lat], iS, dnS, txt(PkA.id));
          if (!errLat) {
            if (!obsLat) { try { obsLat = H.obstaculosDoBim(estado, avaliarFam); } catch (eO) { obsLat = null; } }   /* falhou → bate45 dá "não foi possível conferir" (item 5) */
            [lat0, lat].forEach(function (x) { if (errLat || !x) return; var bx = bate45(estado, obsLat, x.p1, x.p2, dnS, null, opts); if (bx) errLat = "a perna lateral da caixa " + txt(PkA.id) + " (a saída de costas para o destino) " + bx; });
          }
          if (errLat) return { invalida: errLat };
        }
        /* ⚠ SEM A PERNA LATERAL (o caminho "uma reta só" do rebaixo e o toco que desce até o 1º horizontal) — revisão cruzada do Codex, volta 2,
           20/12/2026, item 4: a conferência final só rodava com a perna. Aqui o toco e o 1º horizontal (o trecho da rota que começa na ponta dele),
           nas cotas FINAIS, descem ao menos a mínima do DN; senão a opção sai com o motivo. tools/test-hid-caixa-perna-lateral.js [5] */
        if (!latL) {
          var hz1F = ops.filter(function (x) { return x.op === "trecho" && x.p1 && x.p2 && Math.abs(x.p1.x - tocoO.p2.x) + Math.abs(x.p1.z - tocoO.p2.z) + Math.abs(x.p1.y - tocoO.p2.y) < 1e-3 && Math.hypot(x.p2.x - x.p1.x, x.p2.z - x.p1.z) > 0.01; })[0];   // hid:ok 1 mm / 1 cm: tolerâncias de desenho
          var iS0 = num(I.inclinacaoMinima ? I.inclinacaoMinima("esgoto", num(tocoO.dn, 50)) : null, 2) / 100;   // hid:ok DN de reserva (o valor vem da norma)
          var errReta = quedaToco(hz1F ? [tocoO, hz1F] : [tocoO], iS0, num(tocoO.dn, 50), txt(PkA.id), ["a saída", "o 1º horizontal depois da saída"]);   // hid:ok DN de reserva
          if (errReta) return { invalida: errReta };
        }
        var pre = latL ? [tocoO].concat(latL) : [tocoO];
        if (vt0) { ops = pre.concat(ops).concat(vt0.ops.slice(2)); avVent = vt0.aviso; noVent = vt0.no; } else ops = pre.concat(ops);
      }
      if (altSaida) { ops = [JSON.parse(JSON.stringify(altSaida))].concat(ops); o.avisos = arr(o.avisos); o.avisos.push("a saída da " + txt((I.PECAS[PkA.peca] || {}).nome).toLowerCase() + " " + PkA.id + " foi virada para o lado da ligação (a peça girou " + Math.round(PkA.rotY * 180 / Math.PI) + "°)"); }
      if (bocaB) {
        var dbx = bocaB.boca.x - bocaB.P.x, dbz = bocaB.boca.z - bocaB.P.z, dbL = Math.hypot(dbx, dbz);
        var alC = dbL > 0.01 ? alinharChegada(ops, bocaB.P, { x: dbx / dbL, z: dbz / dbL }, estado, avaliarFam, [A.famInst], (bocaB.P.y - bocaB.boca.y) / dbL, null, bocaB.boca) : null;   // hid:ok 1 cm
        if (alC) { ops = alC.ops; if (alC.P) bocaB.P = alC.P; o.avisos = arr(o.avisos); o.avisos.push("a chegada na caixa " + txt(PkB0.id) + " foi alinhada com a boca por um desvio a 45° (sem joelho 90° no horizontal)"); }
      }
      if (bocaB) ops.push({ op: "trecho", id: par.prefixo + "boca", sistema: sis, material: (ops[ops.length - 1] || {}).material || "pvc_esgoto", dn: dnA || num(bocaB.boca.dn, 40), p1: bocaB.P, p2: { x: bocaB.boca.x, y: bocaB.boca.y, z: bocaB.boca.z } });   // hid:ok DN de reserva
      ops = unirColineares(ops, arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return String(t.id) !== String(B.trecho) && String(t.id) !== String(A.trecho); }));
      /* a VENTILAÇÃO deriva no meio do toco: depois de unir os colineares (o toco e o 1º trecho da rota viram um tubo), esse tubo é dividido no nó */
      if (noVent) {
        var nv = [], tomadaVent = null;
        ops.forEach(function (x) {
          if (x.op !== "trecho" || x.sistema === "ventilacao") { nv.push(x); return; }
          var ax = x.p2.x - x.p1.x, ay = x.p2.y - x.p1.y, az = x.p2.z - x.p1.z, L2 = ax * ax + ay * ay + az * az, t = L2 > 0 ? ((noVent.x - x.p1.x) * ax + (noVent.y - x.p1.y) * ay + (noVent.z - x.p1.z) * az) / L2 : -1;
          var Pq = { x: x.p1.x + ax * t, y: x.p1.y + ay * t, z: x.p1.z + az * t };
          if (t > 0.01 && t < 0.99 && Math.hypot(Pq.x - noVent.x, Pq.y - noVent.y, Pq.z - noVent.z) < 0.003) {   // hid:ok 3 mm: o nó está no eixo deste tubo
            /* 15/11/2026 (Casa 487, caixa 150x185x75): o tubo NÃO é cortado no nó. Cortado em dois, o nó virava esgoto × esgoto × ventilação — o
               motor da rede diz "sistemas diferentes se tocam: não se ligam", põe uma luva no lugar do tê e sobra um toco de 75 mm entre a luva e o
               joelho (o auditor: ENCAIXE_SOBREPOSTO + LUVA_DESNECESSARIA). Inteiro, a derivação da ventilação (marcada "continua" no pé + "tomada" = este
               tubo) vira o TÊ no meio dele, que é o que a obra monta. */
            nv.push(x); tomadaVent = x.id;
          } else nv.push(x);
        });
        if (tomadaVent) nv.forEach(function (x) { if (x.op === "trecho" && x.sistema === "ventilacao" && Math.hypot(x.p1.x - noVent.x, x.p1.y - noVent.y, x.p1.z - noVent.z) < 0.003) { x.continua = "p1"; x.tomada = tomadaVent; } });   // hid:ok 3 mm: o pé da derivação está no nó
        ops = nv;
      }
      var av = o.avisos.slice(); if (avisoBoca) av.push(avisoBoca); if (avVent) av.push(avVent); if (entra45 && entra45.deslocJ > 0.005) av.push("a junção no tubo " + txt(B.trecho) + " andou " + (entra45.deslocJ * 100).toFixed(0) + " cm a jusante do ponto clicado: a junção a 45° é a favor do fluxo, o ramal tem de chegar de montante dela"); if (bocaB) av.push("entra na " + bocaB.boca.id.replace("entrada", "entrada ") + " (DN " + bocaB.boca.dn + ") da caixa " + txt(PkB0.id)); if (bocaB && avisoDnEntrada) av.push(avisoDnEntrada);
      if (rebB) av.push("o corpo da caixa " + txt(PkB0.id) + " desceu " + (rebB.dd * 100).toFixed(1).replace(".", ",") + " cm com o prolongador para a entrada ficar acima do fecho hídrico; os tubos ligados nela desceram junto");
      var opsF = arr(rebB && rebB.ops).concat(arr(o.rebaixoOps)).concat(antes.concat(ops)), mF = metragem(estado0, opsF);
      return { estrategia: o.estrategia, nome: o.nome, ops: opsF, rebaixoB: rebB ? rebB.dd : 0, comprimento: mF.comprimento, comprimentoProlongamento: mF.prolongamento, comprimentoVentilacao: mF.ventilacao, comprimentoRota: o.comprimento, avisos: av, boca: bocaB ? bocaB.boca : null, rebaixo: o.rebaixoOps ? true : false };
    });
    /* as opções que a conferência final do toco/pernas recusou saem; o motivo vai à frente das descartadas (é ele que a tela mostra se nada sobrar) */
    var invLat = opcoes.filter(function (o) { return o && o.invalida; });
    if (invLat.length) { opcoes = opcoes.filter(function (o) { return o && !o.invalida; }); r.descartadas = invLat.map(function (o) { return { motivo: o.invalida }; }).concat(arr(r.descartadas)); }
    if (!opcoes.length && tocoA && B.y != null && num(B.y, 0) > tocoA.p2.y - 0.005) return { ok: false, erro: "a saída da caixa " + txt(PkA.id) + " (cota " + tocoA.p2.y.toFixed(2).replace(".", ",") + " m) fica abaixo do ponto de chegada (cota " + num(B.y, 0).toFixed(2).replace(".", ",") + " m): o esgoto não sobe — ligue a caixa mais a jusante (onde o tubo está mais fundo) ou direto na caixa de inspeção", opcoes: [], descartadas: r.descartadas, pendencias: r.pendencias };   // hid:ok 5 mm: tolerância de desenho
    if (!opcoes.length) return { ok: false, erro: (r.descartadas[0] ? r.descartadas[0].motivo : (r.pendencias[0] ? r.pendencias[0].motivo : "nenhuma rota fechou")), opcoes: [], descartadas: r.descartadas, pendencias: r.pendencias };
    /* as escolhas que a tela pode oferecer (Tab): as entradas livres da caixa de destino e, na caixa de origem sem tubo, os lados da saída */
    var lados = null; if (altSaida || (PkA && opts.saidaRot != null)) lados = [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) { return r4(q * Math.PI / 4); });   // hid:ok os 8 giros de 45° da colocação
    return { ok: true, opcoes: opcoes, descartadas: r.descartadas, pendencias: r.pendencias, entradasB: entradasB, saidaRot: PkA && (altSaida || opts.saidaRot != null) ? PkA.rotY : null, ladosSaida: lados };
  }

  /* NENHUMA LUVA À TOA (13/11/2026, regra da casa "nenhuma conexão a mais"): dois trechos novos da ligação que se encontram SÓ entre si, no mesmo DN e
     material, na mesma direção e na mesma inclinação, viram UM tubo (a luva só entra quando o comprimento passa da barra — js/biminst.js luvasBarra) */
  /* A8 (revisão 13/11/2026): `existentes` = trechos do modelo — um tubo existente (ou o ramal) que termina no nó intermediário é derivação: os dois
     novos não se fundem ali (antes só os novos contavam, e a derivação perdia o nó) */
  /* ⚠ VENTILAÇÃO AUTOMÁTICA DA CAIXA SIFONADA (14/11/2026 — o Rogério: "sempre que eu interligar a caixa sifonada à rede, ele já tem que entender
     que ali sai um tubo de ventilação, e vai para a parede mais próxima"; regra da casa: a ventilação depois da caixa é DN 50). O toco da saída é
     DIVIDIDO no meio; desse nó sai a ventilação: um trecho horizontal até o eixo da parede mais próxima (subindo para a derivação, que a água não
     entre nele) e a coluna vertical dentro da parede até KV.alto acima do piso, com a ponta marcada `continua` (segue até o terminal ou a coluna
     de ventilação). Sem parede no alcance (KV.alcance): a coluna sobe ali mesmo, com aviso. Já existe ventilação a menos de KV.jaTem da caixa:
     nada é lançado (a pessoa já ventilou). → { ops: [toco1, toco2, vent...], aviso } | null */
  var KV = { dn: 50, alto: 2.2, alcance: 2.5, jaTem: 1.0, subida: 0.12 };   // hid:ok DN 50 (regra da casa: ventilação depois da caixa), 2,2 m acima do piso, alcance de 2,5 m até a parede, 1 m e 5 cm de geometria
  function distSeg(a, b, c, d) {   /* menor distância entre dois segmentos 3D (amostrada: o caminho da ventilação é curto) */
    var m = INF0; for (var i = 0; i <= 24; i++) { var s0 = i / 24, p = [a.x + (b.x - a.x) * s0, a.y + (b.y - a.y) * s0, a.z + (b.z - a.z) * s0];
      for (var j = 0; j <= 24; j++) { var u = j / 24, q = [c.x + (d.x - c.x) * u, c.y + (d.y - c.y) * u, c.z + (d.z - c.z) * u]; m = Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])); } }
    return m;
  }
  var INF0 = 1e9;   // hid:ok infinito numérico
  function ventilacaoDaCaixa(estado, avaliarFam, PkA, toco, prefixo, pisoY, rota) {
    var H = HR(); if (!toco || !H) return null;
    var jaTem = arr(estado && estado.instalacoes && estado.instalacoes.trechos).some(function (t) {
      return t.sistema === "ventilacao" && [t.p1, t.p2].some(function (q) { return Math.hypot(q.x - PkA.x, q.z - PkA.z) <= KV.jaTem; });
    });
    if (jaTem) return null;
    var M = { x: r4((toco.p1.x + toco.p2.x) / 2), y: r4((toco.p1.y + toco.p2.y) / 2), z: r4((toco.p1.z + toco.p2.z) / 2) };
    var t1 = JSON.parse(JSON.stringify(toco)), t2 = JSON.parse(JSON.stringify(toco)); t1.p2 = M; t2.id = toco.id + "-2"; t2.p1 = M;   /* t1 mantém o id do toco (quem procura o toco acha) */
    /* os tubos que o caminho da ventilação não pode atravessar: os da rota desta ligação e os que já existem */
    var outros = arr(rota).filter(function (q) { return q && q.op === "trecho" && q.id !== toco.id; }).concat(arr(estado && estado.instalacoes && estado.instalacoes.trechos));
    /* ⚠ 26/11/2026 (test-hid-conectores, depois que caixa → tubo de queda passou a fechar): a coluna subia por dentro do LAVATÓRIO — o caminho só
       desviava de tubos. A louça/equipamento também bloqueia (o mesmo tuboEmVolume do traçado automático). */
    var volsV = []; try { volsV = BI().volumesFamilias ? BI().volumesFamilias(estado, avaliarFam) : []; } catch (eVv) { volsV = []; }
    function livreFam(a, b) { var I0 = BI(); return !I0.tuboEmVolume || volsV.every(function (v) { return !I0.tuboEmVolume(v, a, b, KV.dn / 2000, [], 0); }); }
    function livre(a, b) { return livreFam(a, b) && outros.every(function (q) { if (!q.p1 || !q.p2) return true; var enc = [q.p1, q.p2].some(function (r) { return Math.hypot(r.x - a.x, r.y - a.y, r.z - a.z) < 0.02; }); return enc || distSeg(a, b, q.p1, q.p2) >= (num(q.dn, 50) + KV.dn) / 2000 + 0.01; }); }   // hid:ok 1 cm de folga (geometria)
    var obs = null; try { obs = H.obstaculosDoBim(estado, avaliarFam); } catch (e) { obs = null; }
    var cands = [], y0 = r4(M.y + KV.subida);
    arr(obs && obs.paredes).forEach(function (w) {
      var ax = w.p2.x - w.p1.x, az = w.p2.z - w.p1.z, L2 = ax * ax + az * az; if (!(L2 > 1e-9)) return;
      var t = Math.max(0, Math.min(1, ((M.x - w.p1.x) * ax + (M.z - w.p1.z) * az) / L2)), F = { x: w.p1.x + ax * t, z: w.p1.z + az * t }, d = Math.hypot(F.x - M.x, F.z - M.z);
      if (d <= KV.alcance) cands.push({ d: d, F: F, id: w.id });
    });
    cands.sort(function (p, q) { return p.d - q.d; });
    /* a parede mais próxima cujo caminho (subida + horizontal + coluna) não atravessa nenhum tubo */
    var melhor = null;
    cands.forEach(function (c0) {
      if (melhor) return;
      var A0 = { x: M.x, y: y0, z: M.z }, Pw = { x: r4(c0.F.x), y: r4(y0 + 0.01 * c0.d), z: r4(c0.F.z) }, Tp = { x: Pw.x, y: Math.max(r4(num(pisoY, 0) + KV.alto), r4(Pw.y + 0.3)), z: Pw.z };   // hid:ok 1 % e 30 cm (geometria)
      if (livre({ x: M.x, y: M.y + 0.03, z: M.z }, A0) && livre(A0, Pw) && livre(Pw, Tp)) melhor = c0;   // hid:ok 3 cm acima do nó (o próprio toco encosta)
    });
    var yTopo = r4(num(pisoY, 0) + KV.alto), sq = (prefixo || "lgv") + "vent", out = [t1, t2];
    var base = { op: "trecho", sistema: "ventilacao", material: "pvc_esgoto", dn: KV.dn };
    function T(id, a, b, extra) { var o = {}; Object.keys(base).forEach(function (k) { o[k] = base[k]; }); o.id = sq + id; o.p1 = a; o.p2 = b; if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); out.push(o); }
    var P0 = { x: M.x, y: y0, z: M.z };
    T("0", M, P0);   /* a derivação sobe do toco */
    var topoX = M.x, topoZ = M.z;
    if (melhor && melhor.d > 0.03) { var Pw = { x: r4(melhor.F.x), y: r4(y0 + 0.01 * melhor.d), z: r4(melhor.F.z) }; T("1", P0, Pw); P0 = Pw; topoX = Pw.x; topoZ = Pw.z; }   // hid:ok 1 %: a horizontal da ventilação sobe para a parede (a água volta para o esgoto)
    T("2", P0, { x: topoX, y: Math.max(yTopo, r4(P0.y + 0.3)), z: topoZ }, { continua: "p2" });   // hid:ok 30 cm mínimos de coluna (desenho)
    return { ops: out, no: M, aviso: melhor ? "ventilação DN " + KV.dn + " da caixa " + PkA.id + " sobe na parede " + melhor.id + " (" + (melhor.d * 100).toFixed(0) + " cm) até +" + KV.alto.toFixed(2).replace(".", ",") + " m — continuar até o terminal ou a coluna de ventilação"
                                       : "ventilação DN " + KV.dn + " da caixa " + PkA.id + ": nenhuma parede a menos de " + KV.alcance.toFixed(1).replace(".", ",") + " m com caminho livre de outros tubos — a coluna sobe ao lado da caixa; confira" };
  }
  /* ⚠ CHEGADA ALINHADA NA BOCA (27/11/2026, bancada tools/hid-bancada-mao.js): a rota do HidRota termina no ponto P, a 15 cm da entrada da caixa, e
     o trecho da boca segue o eixo `dir` dela. Quando a última reta chega de LADO (90° no plano), a boca nascia com um joelho 90° no horizontal — a
     NBR 8160 (mudança de direção no trecho horizontal com peça de ângulo central ≤ 45°) e o próprio verificador do modelo reprovam. Aqui: voltando
     pela rota, o primeiro ponto Pk de onde UMA diagonal a 45° do eixo chega na linha da boca (X = P − dir·s, s ≥ 0), sem virar mais de 45° em Pk e
     sem cruzar tubo nem louça, troca os trechos de Pk até P por Pk → X → P. A cota corre reta de Pk.y a P.y (o caminho fica mais curto: a
     declividade só aumenta). Não achou → a rota fica como veio (o aviso do verificador continua). */
  function alinharChegada(ops, P, dir, estado, avaliarFam, ignFam, iBoca, ignTr, fim) {
    function r4Cima(v) { return Math.ceil(v * 10000 - 1e-6) / 10000; }   /* para CIMA no 0,1 mm: arredondar para baixo deitaria a reta abaixo da mínima */   // hid:ok 0,1 mm (a casa da cota)
    var tr = ops.filter(function (x) { return x.op === "trecho"; }), EPSP = 0.002;   // hid:ok 2 mm: o mesmo nó (arredondamento a 0,1 mm)
    function mesmo(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.z - b.z) <= EPSP && Math.abs(a.y - b.y) <= 0.01; }   // hid:ok 1 cm na cota: o nó da rota
    function hzv(t) { var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, L = Math.hypot(dx, dz); return L > 0.005 ? { x: dx / L, z: dz / L, L: L } : null; }   // hid:ok 5 mm: trecho vertical
    var cadeia = [], alvo = P;
    for (var g = 0; g < 8; g++) {   // hid:ok até 8 trechos para trás (a chegada, não a rota inteira)
      var t = tr.filter(function (x) { return cadeia.indexOf(x) < 0 && mesmo(x.p2, alvo); })[0];
      if (!t || !hzv(t)) break;
      cadeia.push(t); alvo = t.p1;
    }
    if (!cadeia.length) return null;
    var u0 = hzv(cadeia[0]), C45 = Math.SQRT1_2 - 1e-6;   // hid:ok tolerância numérica do cosseno de 45°
    if (u0.x * dir.x + u0.z * dir.z > 0.999) {   /* já chega no eixo: só mexe se a virada de ANTES dele passar de 45° (a junção a 45° do meio do tubo) */   // hid:ok cos ≈ 1
      var u1 = cadeia[1] ? hzv(cadeia[1]) : null; if (!u1 || u1.x * u0.x + u1.z * u0.z >= C45) return null;
    }
    var Ib = BI(), iMinDN = num(Ib && Ib.inclinacaoMinima ? Ib.inclinacaoMinima(cadeia[0].sistema || "esgoto", num(cadeia[0].dn, 40)) : null, 0) / 100;   /* a declividade mínima do DN (NBR 8160, HidNormas) */   // hid:ok DN de reserva
    for (var k = 0; k < cadeia.length; k++) {
      var Pk = cadeia[k].p1, ex = P.x - Pk.x, ez = P.z - Pk.z, a = ex * dir.x + ez * dir.z, w = Math.abs(ex * -dir.z + ez * dir.x), s = a - w;
      if (s < -1e-6 || w < 0.01) continue;   // hid:ok 1 cm: sem desvio lateral não há diagonal
      s = Math.max(0, s);
      var X = { x: r4(P.x - dir.x * s), z: r4(P.z - dir.z * s) }, dg = Math.hypot(X.x - Pk.x, X.z - Pk.z); if (dg < 0.05) continue;   // hid:ok 5 cm: diagonal curta demais para o joelho
      var ud = { x: (X.x - Pk.x) / dg, z: (X.z - Pk.z) / dg };
      /* em Pk: o trecho que chega (o de antes da cadeia) não pode virar mais de 45° para a diagonal; vertical (a perna) pode */
      var antes = tr.filter(function (x) { return cadeia.indexOf(x) < 0 && mesmo(x.p2, Pk); })[0], ua = antes ? hzv(antes) : null;
      if (ua && ua.x * ud.x + ua.z * ud.z < C45) continue;
      var Lt = dg + s, y0 = Pk.y, y1 = P.y; if (y1 > y0 + 1e-6) continue;   // hid:ok tolerância numérica
      /* o reto final X → P na declividade da boca (vira um tubo só com ela, sem luva); a diagonal leva o resto e não pode ficar mais deitada que ela */
      var iB0 = Math.max(num(iBoca, (y0 - y1) / Lt), iMinDN), Lf = fim ? Math.hypot(fim.x - P.x, fim.z - P.z) : 0, yP = fim ? r4Cima(Math.max(y1, fim.y + iB0 * Lf)) : y1;   /* com a boca (fim): a reta X → boca inteira na declividade (o toco da boca vira parte dela) */
      var Xp = { x: X.x, y: r4Cima(yP + iB0 * s), z: X.z }, Pn = { x: P.x, y: yP, z: P.z }; if ((y0 - Xp.y) / dg < iB0 - 1e-4) continue;   // hid:ok 0,01 %
      var segs = [{ a: Pk, b: Xp, sistema: cadeia[0].sistema }];
      if (s > 0.005) segs.push({ a: Xp, b: Pn, sistema: cadeia[0].sistema });   // hid:ok 5 mm
      var Hm = typeof global !== "undefined" && global.HidMao ? global.HidMao : (typeof window !== "undefined" ? window.HidMao : null);
      if (Hm && Hm._int && Hm._int.colide) { var mot = Hm._int.colide(estado, avaliarFam, segs, cadeia[0].dn, arr(ignTr), ignFam); if (mot) continue; }
      var novos = [], base = cadeia[0];
      segs.forEach(function (sg, i) { var n = JSON.parse(JSON.stringify(base)); n.id = base.id + (i ? "-al" + i : "-al"); n.p1 = { x: sg.a.x, y: sg.a.y, z: sg.a.z }; n.p2 = { x: sg.b.x, y: sg.b.y, z: sg.b.z }; delete n.comprimento; novos.push(n); });
      var fora = cadeia.slice(0, k + 1), i0 = ops.indexOf(fora[fora.length - 1]);
      var out = ops.filter(function (x) { return fora.indexOf(x) < 0; });
      var pos = Math.min(Math.max(0, out.indexOf(ops[i0 - 1]) + 1), out.length);
      Array.prototype.splice.apply(out, [pos, 0].concat(novos));
      return { ops: out, trocados: fora.length, s: s, P: Pn };
    }
    return null;
  }
  function unirColineares(ops, existentes) {
    var tr = ops.filter(function (x) { return x.op === "trecho"; }), mudou = true, fixo = {};
    function chave(p) { return r4(p.x) + "," + r4(p.y) + "," + r4(p.z); }
    arr(existentes).forEach(function (t) { if (t && t.p1 && t.p2 && tr.indexOf(t) < 0) { fixo[chave(t.p1)] = 1; fixo[chave(t.p2)] = 1; } });
    while (mudou) {
      mudou = false;
      var cont = {}; tr.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { var k = chave(p); cont[k] = (cont[k] || 0) + 1; }); });
      for (var i = 0; i < tr.length && !mudou; i++) for (var j = 0; j < tr.length && !mudou; j++) {
        var a = tr[i], b = tr[j]; if (i === j || chave(a.p2) !== chave(b.p1) || cont[chave(a.p2)] !== 2 || fixo[chave(a.p2)] || num(a.dn, 0) !== num(b.dn, 0) || a.material !== b.material || a.sistema !== b.sistema) continue;
        var ua = { x: a.p2.x - a.p1.x, y: a.p2.y - a.p1.y, z: a.p2.z - a.p1.z }, ub = { x: b.p2.x - b.p1.x, y: b.p2.y - b.p1.y, z: b.p2.z - b.p1.z };
        var La = Math.hypot(ua.x, ua.y, ua.z), Lb = Math.hypot(ub.x, ub.y, ub.z); if (!(La > 0) || !(Lb > 0)) continue;
        if (Math.abs(ua.x / La - ub.x / Lb) + Math.abs(ua.y / La - ub.y / Lb) + Math.abs(ua.z / La - ub.z / Lb) > 2e-3) continue;   // hid:ok mesma direção e inclinação (tolerância de arredondamento)
        a.p2 = b.p2; tr.splice(j, 1); ops.splice(ops.indexOf(b), 1); mudou = true;
      }
    }
    return ops;
  }
  /* ⚠ "LIGAR NA CAIXA SIFONADA" (29/11/2026, hidro à mão F1): a caixa sifonada / ralo sifonado mais perto do aparelho, no MESMO PAVIMENTO.
     Função pura (o menu da peça, js/hidkitui.js → BimInstUI.ligarNaCaixa, só a chama e abre a prévia do Ligar A → B).
       · mesmo pavimento: ambiente do aparelho e da caixa com a mesma base; sem ambiente no modelo, a caixa na cota do piso do aparelho (±30 cm);
       · ordem: caixa do MESMO AMBIENTE (se o modelo tem ambientes) → com entrada livre → distância em planta até o ponto de esgoto do aparelho.
     `ap` = o ponto do aparelho ({ x, y, z, famInst }). → { pk, dist, mesmoAmbiente, livre, candidatas } | null (sem caixa no pavimento) */
  var TIPOS_CAIXA = /^(caixa_sifonada|ralo_sifonado)$/;
  function caixaMaisPerto(estado, avaliarFam, ap) {
    var I = BI(), K = dep("HidKit", "./hidkit.js"), Ki = K && K._int ? K._int : null; if (!I || !ap || !estado) return null;
    var fi = arr(estado.familias).filter(function (f) { return String(f.id) === String(ap.famInst); })[0] || null;
    var base = function (a) { return a && a.calc ? num(a.calc.base, 0) : null; };
    var ambAp = null, pisoAp = null;
    try { ambAp = Ki && Ki.ambienteDe ? Ki.ambienteDe(estado, fi ? fi : { x: ap.x, y: ap.y, z: ap.z }) : null; } catch (e1) { ambAp = null; }
    try { var pz = Ki && Ki.pisoDe && fi ? Ki.pisoDe(estado, avaliarFam, fi, { x: ap.x, y: ap.y, z: ap.z }) : null; if (pz && pz.ok && isFinite(num(pz.y, NaN))) pisoAp = num(pz.y, 0); } catch (e2) { pisoAp = null; }
    var out = [];
    arr(estado.instalacoes && estado.instalacoes.pecas).forEach(function (pk) {
      if (!pk || pk.sistema !== "esgoto" || !TIPOS_CAIXA.test(String(pk.peca))) return;
      var ambPk = null; try { ambPk = Ki && Ki.ambienteDe ? Ki.ambienteDe(estado, { x: pk.x, y: pk.y, z: pk.z }) : null; } catch (e3) { ambPk = null; }
      var mesmoPav = true;
      if (ambAp && ambPk) mesmoPav = Math.abs(base(ambAp) - base(ambPk)) <= 0.05;   // hid:ok 5 cm: a mesma base de ambiente (a tolerância do HidKit)
      else if (pisoAp != null) mesmoPav = Math.abs(num(pk.y, 0) - pisoAp) <= 0.30;   // hid:ok 30 cm: a grelha da caixa fica no piso acabado do aparelho (o rebaixo mora em pk.rebaixo)
      if (!mesmoPav) return;
      var bs = HB() ? HB().bocas(estado, pk) : [], ent = bs.filter(function (b) { return b.papel === "entrada"; }), livre = !ent.length || ent.some(function (b) { return !b.ocupada; });
      out.push({ pk: pk, dist: Math.hypot(pk.x - ap.x, pk.z - ap.z), mesmoAmbiente: !!(ambAp && ambPk && String(ambAp.id) === String(ambPk.id)), livre: livre });
    });
    if (!out.length) return null;
    var temAmb = arr(estado.ambientes).length > 0;
    out.sort(function (a, b) { return (temAmb ? (b.mesmoAmbiente ? 1 : 0) - (a.mesmoAmbiente ? 1 : 0) : 0) || (b.livre ? 1 : 0) - (a.livre ? 1 : 0) || a.dist - b.dist; });
    var m = out[0]; return { pk: m.pk, dist: r4(m.dist), mesmoAmbiente: m.mesmoAmbiente, livre: m.livre, candidatas: out.length };
  }
  var HidLigar = { VERSAO: 1, caixaMaisPerto: caixaMaisPerto, tocoLateral: tocoLateral, bate45: bate45, unirColineares: unirColineares, ligar: ligar, seguirTubo: seguirTubo, metragem: metragem, medirOpcoes: medirOpcoes, destino: destino, dividir: dividir, opsRebaixo: opsRebaixo, _quedaToco: quedaToco };   /* opsRebaixo: o traço à mão (js/biminstui.js) rebaixa a caixa como aqui */
  global.HidLigar = HidLigar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLigar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
