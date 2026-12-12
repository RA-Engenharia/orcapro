/* =====================================================================
 * infrelevomata.js — "REMOVER VEGETAÇÃO E MARCAR CURSO D'ÁGUA" (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável): DSM → terreno.
 * A fiação é do js/infmapaui.js (botões, mapa) e do js/infmapa.js (paraSuperficie chama `corrigir`); a máscara de árvore e o rio do OSM chegam do
 * servidor local (server/mapa-local.js).
 *
 * POR QUÊ (o roteiro do defeito): o Copernicus GLO-30 é modelo de SUPERFÍCIE (DSM): mede o TOPO DAS COPAS. Numa mata ciliar de 10–25 m de altura o rio
 * fica "em cima de um morro" — o ponto mais baixo da chácara, onde toda a água escoa, aparece como o mais alto. Não é erro de download: é o que o dado mede.
 *
 * O QUE FAZ (nesta ordem, cada passo testado em tools/test-infrelevomata.js):
 *  1. MÁSCARA: pontos que a ESA WorldCover marcou como árvore (já vêm do servidor, com a folga) + polígonos "Marcar mata" (entram) − polígonos "Desmarcar" (saem).
 *  2. REINTERPOLAÇÃO LAPLACIANA: os pontos sob a máscara são DESCARTADOS e recalculados como a média ponderada (1/d) dos vizinhos, resolvida por relaxação (SOR)
 *     até convergir — o terreno sob a mata é a superfície mais lisa que se apoia no chão aberto em volta (equação de Laplace com o chão aberto de contorno).
 *     ⚠ Por que Laplace e não IDW: o IDW puxa tudo para a média dos pontos mais próximos e faz "bacia" em clareira grande; a laplaciana segue as bordas.
 *     E por que não a biharmônica: ela extrapola a inclinação das bordas e pode passar da cota do chão aberto (princípio do máximo: a laplaciana nunca passa).
 *     Os pontos de chão aberto NÃO MUDAM (o assert do teste prova: diferença 0 fora da máscara e longe do curso).
 *  3. CURSO D'ÁGUA (polilinha, do OSM ou desenhada pelo dono): o leito é o nó da grade mais perto de cada trecho; fica `profLeito` abaixo do terreno de referência
 *     (PREMISSA, padrão 1,0 m, editável) e é forçado a ser DECRESCENTE no sentido do escoamento (declividade mínima `iMinLeito`, PREMISSA); as margens descem
 *     para o leito de forma suave (smoothstep) numa faixa de `largMargem` m (PREMISSA, padrão 30 m).
 *     O sentido vem da seta (OSM já vem no sentido da água) ou, sem seta, é deduzido: o fim mais baixo do terreno de referência é a jusante.
 * ⚠ ORIGEM de cada ponto: ausente = medido pelo satélite; "r" = reinterpolado (estava sob mata); "l" = leito/margem forçado. A incerteza vertical nos "r" e "l" é maior
 *   que a do satélite — o recado e o aviso dizem isso; serve para estudo, nunca para projeto executivo sem levantamento.
 * Pontos: [{x, z, y}] (metros do modelo; y = cota). Polígonos e polilinhas: [{x, z}].
 * Teste: node tools/test-infrelevomata.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var PADRAO = { folgaM: 30, profLeito: 1.0, largMargem: 30, iMinLeito: 0.0005, iterMax: 6000, tol: 0.0005, omega: 1.75 };
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }

  /* ---------- geometria ---------- */
  function dentro(x, z, P) {
    var n = P ? P.length : 0, c = false, i, j;
    for (i = 0, j = n - 1; i < n; j = i++) {
      if (((P[i].z > z) !== (P[j].z > z)) && (x < (P[j].x - P[i].x) * (z - P[i].z) / (P[j].z - P[i].z) + P[i].x)) c = !c;
    }
    return c;
  }
  function indice(pontos, cel) {
    var H = {}, i;
    for (i = 0; i < pontos.length; i++) { var k = Math.floor(pontos[i].x / cel) + "," + Math.floor(pontos[i].z / cel); (H[k] || (H[k] = [])).push(i); }
    return { H: H, cel: cel };
  }
  function perto(ind, pontos, x, z, r, fn) {
    var cel = ind.cel, i0 = Math.floor((x - r) / cel), i1 = Math.floor((x + r) / cel), j0 = Math.floor((z - r) / cel), j1 = Math.floor((z + r) / cel), i, j, a, l, r2_ = r * r;
    for (i = i0; i <= i1; i++) for (j = j0; j <= j1; j++) {
      l = ind.H[i + "," + j]; if (!l) continue;
      for (a = 0; a < l.length; a++) { var p = pontos[l[a]], dx = p.x - x, dz = p.z - z, d2 = dx * dx + dz * dz; if (d2 <= r2_) fn(l[a], Math.sqrt(d2)); }
    }
  }
  /* o espaçamento típico da grade: mediana da distância ao vizinho mais próximo (amostra de até 400 pontos) */
  function espacamento(pontos) {
    var n = pontos.length; if (n < 2) return 0;
    var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, i;
    pontos.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); });
    var chute = Math.max(1, Math.sqrt(Math.max(1, (x1 - x0) * (z1 - z0)) / n) * 2), ind = indice(pontos, chute), passo = Math.max(1, Math.floor(n / 400)), ds = [];
    for (i = 0; i < n; i += passo) {
      var m = Infinity, p = pontos[i];
      perto(ind, pontos, p.x, p.z, chute * 3, function (j, d) { if (j !== i && d < m) m = d; });
      if (isFinite(m)) ds.push(m);
    }
    ds.sort(function (a, b) { return a - b; });
    return ds.length ? ds[Math.floor(ds.length / 2)] : chute / 2;
  }

  /* ---------- 1. máscara ---------- */
  /* remover (bool por ponto, da WorldCover) + polígonos marcados − polígonos desmarcados → bool por ponto */
  function mascara(pontos, remover, marcas) {
    marcas = marcas || {};
    return pontos.map(function (p, i) {
      var v = !!(remover && remover[i]);
      (marcas.mata || []).forEach(function (P) { if (!v && P && P.length >= 3 && dentro(p.x, p.z, P)) v = true; });
      (marcas.desmarca || []).forEach(function (P) { if (v && P && P.length >= 3 && dentro(p.x, p.z, P)) v = false; });
      return v;
    });
  }

  /* ---------- 2. reinterpolação laplaciana ---------- */
  /* devolve { y: [...], resolvido: [bool], semChao: n, iter, residuo } — y dos pontos NÃO removidos é copiado sem mexer */
  function reinterpolar(pontos, remover, opc) {
    opc = opc || {};
    var n = pontos.length, y = pontos.map(function (p) { return p.y; }), ok = remover.map(function (r) { return !r; }), sp = opc.espacamento || espacamento(pontos), i, k;
    var nRem = 0; remover.forEach(function (r) { if (r) nRem++; });
    var res = { y: y, resolvido: ok.slice(), semChao: 0, iter: 0, residuo: 0, nRemovidos: nRem, espacamento: sp };
    if (!nRem || !sp) return res;
    var R = sp * 1.5, ind = indice(pontos, R), viz = [];
    for (i = 0; i < n; i++) {
      var l = [];
      if (remover[i]) perto(ind, pontos, pontos[i].x, pontos[i].z, R, function (j, d) { if (j !== i && d > 1e-9) l.push([j, 1 / d]); });
      viz.push(l);
    }
    /* chute inicial por camadas a partir do chão aberto (média ponderada dos vizinhos já resolvidos) */
    var pend = [], atual = ok.slice();
    for (i = 0; i < n; i++) if (remover[i]) pend.push(i);
    var mudou = true;
    while (mudou && pend.length) {
      mudou = false; var novos = [], resto = [];
      pend.forEach(function (q) {
        var s = 0, w = 0; viz[q].forEach(function (a) { if (atual[a[0]]) { s += y[a[0]] * a[1]; w += a[1]; } });
        if (w > 0) { y[q] = s / w; novos.push(q); } else resto.push(q);
      });
      novos.forEach(function (q) { atual[q] = true; res.resolvido[q] = true; });
      if (novos.length) mudou = true;
      pend = resto;
    }
    res.semChao = pend.length;   // buracos sem nenhum chão aberto ligado: ficam com a cota do satélite (e o recado diz)
    pend.forEach(function (q) { res.resolvido[q] = false; });
    /* relaxação (SOR) só nos resolvidos que eram removidos */
    var lista = []; for (i = 0; i < n; i++) if (remover[i] && res.resolvido[i]) lista.push(i);
    var om = opc.omega || PADRAO.omega, tol = opc.tol || PADRAO.tol, itMax = opc.iterMax || PADRAO.iterMax, it, md;
    for (it = 0; it < itMax; it++) {
      md = 0;
      for (k = 0; k < lista.length; k++) {
        var q = lista[k], s = 0, w = 0, v = viz[q];
        for (var a = 0; a < v.length; a++) if (atual[v[a][0]]) { s += y[v[a][0]] * v[a][1]; w += v[a][1]; }
        if (w > 0) { var nv = y[q] + om * (s / w - y[q]); md = Math.max(md, Math.abs(nv - y[q])); y[q] = nv; }
      }
      if (md < tol) { it++; break; }
    }
    res.iter = it; res.residuo = md;
    /* ⚠ O DSM nunca está ABAIXO do chão (a copa só soma): a laplaciana que passa por CIMA do satélite está errada — é a "ponte" sobre um vale mais fundo que a copa, que
       SUBIRIA o terreno. Medido na chácara de teste em 05/12/2026: sem este limite a correção levantava em média 2,3 m os pontos sob mata e 2,5 m um pasto só tocado pela folga.
       Vale o MENOR dos dois; o ponto continua marcado como sob mata (incerteza maior) mesmo quando fica com a cota do satélite. */
    if (opc.limitarPeloDsm !== false) for (k = 0; k < lista.length; k++) { var q2 = lista[k]; if (y[q2] > pontos[q2].y) { y[q2] = pontos[q2].y; res.mantidos = (res.mantidos || 0) + 1; } }
    return res;
  }

  /* ---------- 3. curso d'água ---------- */
  function comprimentos(L) { var a = [0], i; for (i = 1; i < L.length; i++) a.push(a[i - 1] + Math.sqrt(Math.pow(L[i].x - L[i - 1].x, 2) + Math.pow(L[i].z - L[i - 1].z, 2))); return a; }
  /* projeção de (x, z) na polilinha: { d: distância, s: abscissa curvilínea } */
  function projetar(x, z, L, acum) {
    var melhor = { d: Infinity, s: 0 }, i;
    for (i = 0; i + 1 < L.length; i++) {
      var ax = L[i].x, az = L[i].z, bx = L[i + 1].x, bz = L[i + 1].z, dx = bx - ax, dz = bz - az, t = (dx * dx + dz * dz) > 0 ? ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz) : 0;
      t = Math.max(0, Math.min(1, t));
      var px = ax + t * dx, pz = az + t * dz, d = Math.sqrt(Math.pow(x - px, 2) + Math.pow(z - pz, 2));
      if (d < melhor.d) melhor = { d: d, s: acum[i] + t * Math.sqrt(dx * dx + dz * dz) };
    }
    return melhor;
  }
  function suave(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* `y` = cotas de referência (já sem a mata); modifica uma cópia. curso = { pts:[{x,z}], sentido: 1 (como desenhado) | -1 (invertido) | 0/undefined (deduzir) }.
     Devolve { y, leito:[idx], marg:[idx], sentido, deduzido, nLeito, aviso?, declMedia, maiorFundura } ou { ok:false, motivo } se a linha não cai na superfície */
  function forcarLeito(pontos, y, curso, opc) {
    opc = opc || {};
    var prof = fin(opc.profLeito) ? opc.profLeito : PADRAO.profLeito, larg = fin(opc.largMargem) ? opc.largMargem : PADRAO.largMargem, iMin = fin(opc.iMinLeito) ? opc.iMinLeito : PADRAO.iMinLeito;
    var sp = opc.espacamento || espacamento(pontos), L = (curso && curso.pts) || [];
    if (L.length < 2 || !sp) return { ok: false, motivo: "O curso d'água precisa de 2 pontos ou mais." };
    var acum = comprimentos(L), total = acum[acum.length - 1], ind = indice(pontos, Math.max(1, sp * 1.5)), noLeito = {}, amostras = Math.max(2, Math.ceil(total / (sp / 2))), i, k;
    for (i = 0; i <= amostras; i++) {   // o nó da grade mais perto de cada trecho da linha
      var s = total * i / amostras, p = pontoEm(L, acum, s), m = Infinity, mj = -1;
      perto(ind, pontos, p.x, p.z, sp * 1.2, function (j, d) { if (d < m) { m = d; mj = j; } });
      if (mj >= 0) noLeito[mj] = true;
    }
    var idx = Object.keys(noLeito).map(Number);
    if (idx.length < 2) return { ok: false, motivo: "O curso d'água quase não cai sobre a superfície (menos de 2 pontos da grade): desenhe-o dentro da área." };
    var info = idx.map(function (j) { var pr = projetar(pontos[j].x, pontos[j].z, L, acum); return { j: j, s: pr.s, ref: y[j] }; }).sort(function (a, b) { return a.s - b.s; });
    /* sentido: pedido (seta/OSM) ou deduzido pelo fim mais baixo do terreno de referência */
    var sentido = curso.sentido === -1 ? -1 : curso.sentido === 1 ? 1 : 0, deduzido = false, aviso = null;
    var t = Math.max(1, Math.floor(info.length / 3)), ini = 0, fim = 0;
    for (k = 0; k < t; k++) { ini += info[k].ref; fim += info[info.length - 1 - k].ref; }
    ini /= t; fim /= t;
    if (!sentido) {
      deduzido = true;
      if (Math.abs(ini - fim) < 0.05) { sentido = 1; aviso = "Não deu para deduzir o sentido da água (as pontas do curso estão na mesma cota): confira a seta."; }
      else sentido = fim < ini ? 1 : -1;
    } else if (curso.conferir && Math.abs(ini - fim) >= 2 && ((sentido === 1) !== (fim < ini))) {
      /* ⚠ a seta (ou o sentido do OSM) vai CONTRA o terreno de referência: o leito forçado abriria um canal fundo — avisa para a pessoa conferir a seta */
      if (curso.trocarSeContra) { sentido = -sentido; deduzido = true; aviso = "O sentido do OSM (" + (curso.nome || "curso") + ") ia contra o terreno (jusante " + r2(Math.abs(ini - fim)) + " m mais alta): usei o sentido do terreno. Confira a seta."; }
      else aviso = "O sentido da água dado (" + (curso.nome || "OSM") + ") vai contra o terreno: a ponta de jusante é " + r2(Math.abs(ini - fim)) + " m mais alta. Confira a seta (botão Inverter).";
    }
    var ordem = sentido === 1 ? info.slice() : info.slice().reverse();   // montante → jusante
    var yb = [], d0 = [], ant = null, anteS = 0;
    ordem.forEach(function (e, q) {
      var alvo = e.ref - prof;
      if (q > 0) { var ds = Math.max(1, Math.abs(e.s - anteS)); alvo = Math.min(alvo, ant - iMin * ds); }
      yb.push(alvo); ant = alvo; anteS = e.s;
    });
    var out = y.slice(), leito = [], fundMax = 0, marg = [];
    ordem.forEach(function (e, q) { out[e.j] = yb[q]; leito.push(e.j); d0.push({ s: e.s, delta: e.ref - yb[q] }); fundMax = Math.max(fundMax, e.ref - yb[q]); });
    var dS = d0.slice().sort(function (a, b) { return a.s - b.s; });
    function deltaEm(s) {
      if (s <= dS[0].s) return dS[0].delta; if (s >= dS[dS.length - 1].s) return dS[dS.length - 1].delta;
      for (var q = 0; q + 1 < dS.length; q++) if (s >= dS[q].s && s <= dS[q + 1].s) { var u = dS[q + 1].s > dS[q].s ? (s - dS[q].s) / (dS[q + 1].s - dS[q].s) : 0; return dS[q].delta + u * (dS[q + 1].delta - dS[q].delta); }
      return dS[0].delta;
    }
    /* margens: os demais pontos da faixa descem em direção ao leito (smoothstep: 100% no eixo, 0% a `larg` m) */
    if (larg > 0) {
      var cx = {}; leito.forEach(function (j) { cx[j] = true; });
      var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      L.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); });
      for (i = 0; i < pontos.length; i++) {
        var p2 = pontos[i]; if (cx[i] || p2.x < x0 - larg || p2.x > x1 + larg || p2.z < z0 - larg || p2.z > z1 + larg) continue;
        var pr = projetar(p2.x, p2.z, L, acum); if (pr.d >= larg) continue;
        var cai = deltaEm(pr.s) * (1 - suave(pr.d / larg));
        if (cai > 0.02) { out[i] = y[i] - cai; marg.push(i); }
      }
    }
    if (fundMax > Math.max(3, 3 * prof)) aviso = (aviso ? aviso + " " : "") + "O leito ficou até " + r2(fundMax) + " m abaixo das margens (o terreno de referência sobe a jusante ou o sentido está errado): confira a seta e a profundidade.";
    var dm = 0; if (ordem.length > 1) { var dsT = Math.abs(ordem[ordem.length - 1].s - ordem[0].s); dm = dsT > 0 ? (yb[0] - yb[yb.length - 1]) / dsT : 0; }
    return { ok: true, y: out, leito: leito, marg: marg, ordem: ordem.map(function (e) { return e.j; }), cotas: yb, sentido: sentido, deduzido: deduzido, aviso: aviso, nLeito: leito.length, declMedia: dm, maiorFundura: fundMax };
  }
  function pontoEm(L, acum, s) {
    var i; for (i = 0; i + 1 < L.length; i++) if (s <= acum[i + 1] || i + 2 === L.length) { var d = acum[i + 1] - acum[i], t = d > 0 ? Math.max(0, Math.min(1, (s - acum[i]) / d)) : 0; return { x: L[i].x + t * (L[i + 1].x - L[i].x), z: L[i].z + t * (L[i + 1].z - L[i].z) }; }
    return L[0];
  }

  /* ---------- tudo junto ---------- */
  /* opc = { remover:[bool por ponto] (WorldCover), marcas:{ mata:[poly], desmarca:[poly] }, cursos:[{pts, sentido}], profLeito, largMargem, iMinLeito }
     Devolve { pontos:[{x,z,y,o?}], stats } — `o`: "r" reinterpolado, "l" leito/margem forçado (ausente = medido) */
  function corrigir(pontos, opc) {
    opc = opc || {};
    var n = pontos.length, rem = mascara(pontos, opc.remover, opc.marcas), sp = espacamento(pontos);
    var re = reinterpolar(pontos, rem, { espacamento: sp }), y = re.y, origem = [], i;
    var nR = 0; for (i = 0; i < n; i++) { origem.push(rem[i] && re.resolvido[i] ? "r" : ""); if (origem[i]) nR++; }   // contado ANTES do leito: um ponto sob mata que vira leito continua contando como reinterpolado
    var cursos = (opc.cursos || []).filter(function (c) { return c && c.pts && c.pts.length >= 2; }), avisos = [], nLeito = 0, nMarg = 0, leitos = [], eixo = {};
    cursos.forEach(function (c, q) {
      var f = forcarLeito(pontos, y, c, { profLeito: opc.profLeito, largMargem: opc.largMargem, iMinLeito: opc.iMinLeito, espacamento: sp });
      if (!f.ok) { if (!c.silencioso) avisos.push("Curso d'água " + (q + 1) + ": " + f.motivo); return; }
      if (f.aviso) avisos.push("Curso d'água " + (c.nome ? c.nome + " " : "") + (q + 1) + ": " + f.aviso);
      /* dois cursos se cruzando: vale a cota mais baixa */
      for (i = 0; i < n; i++) if (f.y[i] < y[i]) y[i] = f.y[i];
      f.leito.forEach(function (j) { origem[j] = "l"; eixo[j] = 1; }); f.marg.forEach(function (j) { if (origem[j] !== "l") origem[j] = "l"; });
      nLeito += f.nLeito; nMarg += f.marg.length; leitos.push({ ordem: f.ordem, cotas: f.cotas, sentido: f.sentido, deduzido: f.deduzido, maiorFundura: r2(f.maiorFundura), declMedia: f.declMedia });
    });
    var saida = pontos.map(function (p, i2) { var o = { x: p.x, z: p.z, y: r2(y[i2]) }; if (origem[i2]) o.o = origem[i2]; if (eixo[i2]) o.e = 1; return o; });
    if (re.semChao) avisos.push(re.semChao + " ponto(s) sob mata sem chão aberto em volta ficaram com a cota do satélite (copa).");
    return { pontos: saida, stats: { nPontos: n, nMascara: re.nRemovidos, nReinterpolados: nR, nMantidosDsm: re.mantidos || 0, nSemChao: re.semChao, nLeito: nLeito, nMargem: nMarg, nCursos: cursos.length, iter: re.iter, residuo: re.residuo, espacamento: sp, leitos: leitos, avisos: avisos } };
  }


  /* ---------- 4. contornos para a tela (05/12/2026, pedido do dono: "a imagem estava melhor antes") ----------
     ⚠ O defeito: a planta e o mapa pintavam UM QUADRADO OPACO por ponto reinterpolado (a grade é de 30 m): a mata virava um tabuleiro que tampava a foto e as curvas.
     Agora as células vizinhas viram POLÍGONOS (união de células: só ficam as arestas que dão para uma célula vazia, encadeadas em laços) e a borda é suavizada
     (corte de quinas de Chaikin). A tela desenha só o contorno tracejado fino e um preenchimento de no máximo 12 %. O leito vira uma linha fina (os nós do eixo,
     marcados `e`, encadeados do vizinho mais perto) mais a faixa de margem como polígono translúcido.
     pontos = [{x, z, o?, e?}] (como saem de `corrigir`); ex, ez = espaçamento da grade em x e em z (m). Devolve { r:[polígono], l:[polígono], eixos:[linha] }, tudo [{x, z}]. */
  function chaikin(P, vezes, fechado) {
    var v, i;
    for (v = 0; v < vezes; v++) {
      var Q = [], n = P.length;
      if (n < 3) return P;
      for (i = 0; i < n; i++) {
        var a = P[i], b = P[(i + 1) % n];
        if (!fechado && i === n - 1) break;
        Q.push({ x: 0.75 * a.x + 0.25 * b.x, z: 0.75 * a.z + 0.25 * b.z }, { x: 0.25 * a.x + 0.75 * b.x, z: 0.25 * a.z + 0.75 * b.z });
      }
      if (!fechado) { Q.unshift(P[0]); Q.push(P[n - 1]); }
      P = Q;
    }
    return P;
  }
  function uniaoDeCelulas(lista, ex, ez) {
    if (!lista.length || !(ex > 0) || !(ez > 0)) return [];
    var xo = lista[0].x, zo = lista[0].z, cel = {}, i, k;
    lista.forEach(function (p) { cel[Math.round((p.x - xo) / ex) + "," + Math.round((p.z - zo) / ez)] = [Math.round((p.x - xo) / ex), Math.round((p.z - zo) / ez)]; });
    var saem = {}, nArestas = 0;
    function aresta(a, b, c, d) { var k0 = a + "," + b; (saem[k0] || (saem[k0] = [])).push([c, d, false]); nArestas++; }
    Object.keys(cel).forEach(function (k1) {
      var i0 = cel[k1][0], j0 = cel[k1][1];
      if (!cel[i0 + "," + (j0 - 1)]) aresta(i0, j0, i0 + 1, j0);
      if (!cel[(i0 + 1) + "," + j0]) aresta(i0 + 1, j0, i0 + 1, j0 + 1);
      if (!cel[i0 + "," + (j0 + 1)]) aresta(i0 + 1, j0 + 1, i0, j0 + 1);
      if (!cel[(i0 - 1) + "," + j0]) aresta(i0, j0 + 1, i0, j0);
    });
    var lacos = [];
    for (k in saem) {
      if (!saem.hasOwnProperty(k)) continue;
      var tentar = true;
      while (tentar) {
        tentar = false;
        var ini = saem[k].filter(function (e) { return !e[2]; })[0]; if (!ini) break;
        var ps = k.split(","), a0 = +ps[0], b0 = +ps[1], laco = [{ a: a0, b: b0 }], e = ini, guarda = 0;
        e[2] = true;
        while (guarda++ < nArestas + 2) {
          var ca = e[0], cb = e[1];
          if (ca === a0 && cb === b0) break;
          laco.push({ a: ca, b: cb });
          var prox = (saem[ca + "," + cb] || []).filter(function (q) { return !q[2]; })[0];
          if (!prox) break;
          prox[2] = true; e = prox;
        }
        if (laco.length >= 3) lacos.push(laco);
        tentar = true;
      }
    }
    return lacos.map(function (laco) {
      /* tira os vértices em linha reta, passa para metros (o canto da célula = centro − meia célula) e suaviza a borda */
      var m = laco.length, reto = laco.filter(function (v, q) { var u = laco[(q + m - 1) % m], w = laco[(q + 1) % m]; return (v.a - u.a) * (w.b - v.b) - (v.b - u.b) * (w.a - v.a) !== 0; });
      var P = reto.map(function (v) { return { x: xo + (v.a - 0.5) * ex, z: zo + (v.b - 0.5) * ez }; });
      return chaikin(P, 2, true).map(function (q) { return { x: r2(q.x), z: r2(q.z) }; });
    });
  }
  /* o eixo do leito: liga cada nó `e` ao vizinho mais perto (≤ 1,6 do espaçamento), sem passar de 2 ligações por nó e sem fechar laço = caminhos */
  function linhasDoEixo(nos, esp) {
    var n = nos.length, arestas = [], i, j;
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { var d = Math.sqrt(Math.pow(nos[i].x - nos[j].x, 2) + Math.pow(nos[i].z - nos[j].z, 2)); if (d <= esp * 1.6) arestas.push([d, i, j]); }
    arestas.sort(function (a, b) { return a[0] - b[0]; });
    var pai = nos.map(function (_, q) { return q; }), grau = nos.map(function () { return 0; }), viz = nos.map(function () { return []; });
    function raiz(q) { while (pai[q] !== q) { pai[q] = pai[pai[q]]; q = pai[q]; } return q; }
    arestas.forEach(function (a) { var ri = raiz(a[1]), rj = raiz(a[2]); if (ri === rj || grau[a[1]] >= 2 || grau[a[2]] >= 2) return; pai[ri] = rj; grau[a[1]]++; grau[a[2]]++; viz[a[1]].push(a[2]); viz[a[2]].push(a[1]); });
    var visto = {}, linhas = [];
    for (i = 0; i < n; i++) {
      if (visto[i] || grau[i] > 1) continue;
      var L = [], q = i, ant = -1;
      while (q >= 0 && !visto[q]) { visto[q] = true; L.push({ x: nos[q].x, z: nos[q].z }); var pr = viz[q].filter(function (t) { return t !== ant; })[0]; ant = q; q = pr == null ? -1 : pr; }
      if (L.length >= 2) linhas.push(chaikin(L, 2, false).map(function (p) { return { x: r2(p.x), z: r2(p.z) }; }));
    }
    return linhas;
  }
  function contornos(pontos, ex, ez) {
    var R = [], Lg = [], E = [];
    (pontos || []).forEach(function (p) { if (!p) return; if (p.o === "r") R.push(p); else if (p.o === "l") { Lg.push(p); if (p.e) E.push(p); } });
    return { r: uniaoDeCelulas(R, ex, ez), l: uniaoDeCelulas(Lg, ex, ez), eixos: linhasDoEixo(E, Math.max(ex, ez)) };
  }

  var InfRelevoMata = { contornos: contornos, uniaoDeCelulas: uniaoDeCelulas, linhasDoEixo: linhasDoEixo, PADRAO: PADRAO, dentro: dentro, espacamento: espacamento, mascara: mascara, reinterpolar: reinterpolar, forcarLeito: forcarLeito, corrigir: corrigir, projetar: projetar, comprimentos: comprimentos };
  global.InfRelevoMata = InfRelevoMata;
  if (typeof module !== "undefined" && module.exports) module.exports = InfRelevoMata;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
