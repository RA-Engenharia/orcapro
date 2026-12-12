/* =====================================================================
 * inffamilias.js — FAMÍLIAS REALISTAS DA VIA, EM PORTE REAL (INF-4 / INF-R, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * Cada família é uma função paramétrica que devolve MALHAS (grupos { cls, material, pos, nor, uv, col, idx }) em metros, na planta do BIM (x leste, z sul, y cota),
 * mais as MEDIDAS que o orçamento e as pranchas usam. As medidas padrão vêm de dados-fonte/infra/vias-fontes.json (documento e página); o que não tem fonte lida leva
 * "valor inicial de catálogo comum — confirmar com o padrão da prefeitura" e cada função devolve `pendencias`.
 *
 *   MEIO-FIO    perfilMeioFio / meioFio   perfil real (face inclinada ou vertical, canto boleado), segmentos com JUNTA, rebaixo (rampa de acessibilidade, garagem)
 *   RAMPA       rampaAcessibilidade       rampa central + 2 abas (NBR 9050:2020 6.12.7.3, p. 78-79): i preferencial < 5 %, máxima 8,33 %, largura ≥ 1,50 (mín. 1,20)
 *   PISO TÁTIL  pisoTatil                 alerta (relevo tronco-cônico, 25 mm de base, centros a 50 mm, 4 mm de altura) e direcional (barras, centros a 83 mm) — NBR 16537:2024
 *   BOCA DE LOBO bocaDeLobo               simples com guia-chapéu (IPR-736 d. 5.1, p. 67): abertura 1,00 m, aduelas 0,65 m, guia 0,15 m, depressão, tampa removível; ou com grelha
 *   POÇO DE VISITA pocoVisita             caixa por tubo (IPR-736 d. 5.6, p. 72) e TAMPÃO de ferro fundido Ø 0,73 m (d. 5.8, p. 74)
 *   INTERTRAVADO intertravado             paginação em espinha (90° e 45°) ou fileira, com contagem de peças
 *   JUNTAS      juntasTransversais        juntas de dilatação do passeio (linhas escuras em cada passo)
 *   SARJETÃO    sarjetao                  seção em V atravessando a rua (sem fonte lida: valor inicial)
 * MATERIAIS PBR (MATERIAIS): cor sRGB, rugosidade, metalicidade, textura CC0 do pipeline de data/texturas2k.json (asfalto, concreto, grama, terra…). A cor por vértice
 *   (`col`, multiplicador) dá a VARIAÇÃO: faixas de roda e manchas no asfalto, borda mais clara no concreto do meio-fio.
 * Teste: node tools/test-inffamilias.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var FONTE_INICIAL = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";

  /* ------------------------------------------------------------------ MATERIAIS PBR */
  /* slug = textura CC0 já existente em data/texturas2k.json (ambientCG); sem slug = cor/rugosidade/metal do material PBR direto. */
  /* slug = textura CC0 do pipeline de data/texturas2k.json (ambientCG). `tom` = multiplicador sRGB da cor da textura (escurece ou clareia sem trocar o desenho do grão);
     `soRelevo` = usa só o normal e a rugosidade da textura e a cor própria `cor` (tinta, piso tátil, ferro: a cor da textura estragaria). Sem textura: cor/rugosidade/metal direto. */
  var MATERIAIS = {
    asfalto:        { slug: "asfalto_cbuq", cor: [0.24, 0.24, 0.25], tom: [0.62, 0.62, 0.64], rug: 0.94, metal: 0, nota: "CBUQ novo: cinza muito escuro com agregado graúdo (ambientCG Asphalt015, CC0, 1,6 m por peça); luminosidade e trilhas de roda por vértice" },
    concreto_guia:  { slug: "concreto_liso_claro", cor: [0.66, 0.66, 0.64], tom: [0.90, 0.90, 0.88], rug: 0.88, metal: 0, nota: "concreto do meio-fio, claro; borda boleada e junta mais escura por vértice" },
    concreto_rampa:   { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], tom: [0.88, 0.87, 0.85], rug: 0.88, metal: 0, nota: "concreto da rampa de acessibilidade: o mesmo do passeio, um pouco mais escuro e liso (a inclinação e as abas se leem na vista)" },
    concreto_calcada: { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], tom: [0.97, 0.96, 0.94], rug: 0.92, metal: 0, nota: "concreto vassourado do passeio" },
    sarjeta_boca:   { slug: "concreto_liso_claro", cor: [0.46, 0.46, 0.44], tom: [0.62, 0.62, 0.60], rug: 0.92, metal: 0, nota: "depressão da sarjeta na frente da boca de lobo: concreto molhado e sujo, um pouco mais escuro que a sarjeta" },
    sarjeta:        { slug: "concreto_liso_claro", cor: [0.52, 0.52, 0.50], tom: [0.74, 0.74, 0.72], rug: 0.9, metal: 0, nota: "concreto da sarjeta, mais escuro que o meio-fio (pó, óleo e pneu)" },
    tatil_amarelo:  { slug: "concreto_liso_claro", soRelevo: true, cor: [0.76, 0.47, 0.02], rug: 0.62, metal: 0, nota: "piso tátil amarelo de alto contraste (NBR 16537: contraste visual com o piso adjacente)" },
    ferro_fundido:  { slug: "metal_preto_fosco", soRelevo: true, cor: [0.11, 0.10, 0.095], rug: 0.5, metal: 0.85, nota: "ferro fundido dúctil, relevo geométrico antiderrapante, brilho metálico baixo" },
    junta:          { slug: null, cor: [0.36, 0.35, 0.33], rug: 0.95, metal: 0, nota: "junta de dilatação / selante" },
    vazio:          { slug: null, cor: [0.09, 0.09, 0.09], rug: 1, metal: 0, nota: "interior escuro da boca de lobo" },
    intertravado:   { slug: "piso_tijolo_macico", cor: [0.62, 0.34, 0.26], rug: 0.88, metal: 0, nota: "peça de concreto pigmentada" },
    areia:          { slug: "areia", cor: [0.76, 0.68, 0.52], rug: 1, metal: 0, nota: "areia de assentamento nas juntas" },
    grama:          { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0, nota: "grama de loteamento novo: verde seco, sem jardim" },
    terra:          { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.96, 0.9, 0.84], rug: 1, metal: 0, nota: "terra vermelha da borda do passeio" },
    faixa_branca:   { slug: "asfalto_cbuq", soRelevo: true, cor: [0.86, 0.86, 0.84], rug: 0.72, metal: 0, nota: "tinta / termoplástico branco, desgastada, com o grão do asfalto por baixo" },
    faixa_amarela:  { slug: "asfalto_cbuq", soRelevo: true, cor: [0.88, 0.64, 0.05], rug: 0.72, metal: 0, nota: "tinta / termoplástico amarelo de sinalização central" }
  };
  /* material de cada CLASSE da seção (o que a seção-tipo traz de padrão); slug diferente do padrão = a pessoa escolheu: mantém o dela */
  var PADRAO_SLUG = { pista: "asfalto", ciclo: "asfalto", sarjeta: "concreto_liso_claro", meio_fio: "concreto_liso_claro", calcada: "concreto_natural_greige", canteiro: "grama", parede: "concreto_liso_claro" };
  var CHAVE_CLASSE = { pista: "asfalto", ciclo: "asfalto", sarjeta: "sarjeta", meio_fio: "concreto_guia", calcada: "concreto_calcada", canteiro: "grama", parede: "concreto_guia" };
  function materialDaClasse(cls, slug, tipoTalude) {
    if (cls === "talude") return tipoTalude === "corte" || slug === "terra" ? "terra" : "grama";
    if (!CHAVE_CLASSE[cls]) return null;
    if (slug && PADRAO_SLUG[cls] !== slug && slug !== "asfalto" && slug !== "concreto_natural_greige") return null;
    return CHAVE_CLASSE[cls];
  }
  function mat(k) { return MATERIAIS[k] || MATERIAIS.concreto_guia; }

  /* ------------------------------------------------------------------ MALHA */
  function novoGrupo(cls, matKey, extra) { var m = mat(matKey), g = { cls: cls, materialKey: matKey, material: m.slug, pbr: { cor: m.cor, rug: m.rug, metal: m.metal, tom: m.tom || null, soRelevo: !!m.soRelevo }, pos: [], nor: [], uv: [], col: [], idx: [] }; if (extra) for (var k in extra) g[k] = extra[k]; return g; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unit(v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  /* polígono convexo/estrelado a partir do 1º vértice (leque); normal pela regra da mão direita na ordem dada; cores opcionais por vértice */
  function leque(g, P, cores, uvs) {
    var n0 = g.pos.length / 3, N = unit(cross(sub(P[1], P[0]), sub(P[2], P[0]))), i, ax = Math.abs(N[0]), ay = Math.abs(N[1]), az = Math.abs(N[2]);
    for (i = 0; i < P.length; i++) {
      g.pos.push(P[i][0], P[i][1], P[i][2]); g.nor.push(N[0], N[1], N[2]); var c = cores ? cores[i] : 1; g.col.push(c, c, c);
      /* UV em metros pelo plano dominante da face (face vertical não estica a textura do chão): topo → (x, z); parede em x → (z, y); parede em z → (x, y) */
      var u = uvs ? uvs[i] : (ay >= ax && ay >= az ? [P[i][0], P[i][2]] : (ax >= az ? [P[i][2], P[i][1]] : [P[i][0], P[i][1]]));
      g.uv.push(u[0], u[1]);
    }
    for (i = 1; i + 1 < P.length; i++) g.idx.push(n0, n0 + i, n0 + i + 1);
  }
  function quadG(g, a, b, c, d, cores, uvs) { leque(g, [a, b, c, d], cores, uvs); }   /* a→b→c→d no sentido anti-horário visto da normal */
  function volumeAssinado(g) {
    var v = 0, i, P = g.pos;
    for (i = 0; i < g.idx.length; i += 3) { var a = g.idx[i] * 3, b = g.idx[i + 1] * 3, c = g.idx[i + 2] * 3; v += (P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c])) / 6; }
    return v;
  }
  function areaMalha(g) {
    var s = 0, i, P = g.pos;
    for (i = 0; i < g.idx.length; i += 3) { var a = g.idx[i] * 3, b = g.idx[i + 1] * 3, c = g.idx[i + 2] * 3, u = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], w = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]], x = cross(u, w); s += Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]) / 2; }
    return s;
  }
  function area2d(P) { var s = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }

  /* ------------------------------------------------------------------ MEIO-FIO */
  /* medidas do catálogo (a mesma tabela de InfViaSecao.MODELOS_MEIO_FIO, copiada para a família ser autônoma) */
  var MODELOS = {
    guia_comum: { altura: 0.15, topo: 0.12, base: 0.12, raio: 0.02, embutido: 0.10, fonte: "altura 0,15 m: IPR-736 d. 5.1, PDF p. 67; topo/base/raio: " + FONTE_INICIAL },
    "MFC-01": { altura: 0.15, topo: 0.06, base: 0.15, raio: 0.05, embutido: 0.10, fonte: "DNIT IPR-736 (2018), d. 1.10, PDF p. 36" },
    "MFC-03": { altura: 0.13, topo: 0.07, base: 0.12, raio: 0.03, embutido: 0.10, fonte: "DNIT IPR-736 (2018), d. 1.10, PDF p. 36" }
  };
  function paramsMeioFio(p) {
    p = p || {}; var m = MODELOS[p.modelo] || MODELOS.guia_comum, o = {};
    o.modelo = MODELOS[p.modelo] ? p.modelo : (p.modelo ? "personalizado" : "guia_comum");
    o.altura = Math.max(0.02, num(p.altura, m.altura)); o.topo = Math.max(0.02, num(p.topo, m.topo)); o.base = Math.max(o.topo, num(p.base, m.base)); o.embutido = Math.max(0, num(p.embutido, m.embutido));
    o.raio = Math.max(0, Math.min(num(p.raio, m.raio), o.altura * 0.45, o.topo * 0.9)); o.segmento = Math.max(0.2, num(p.segmento, 1.0)); o.junta = Math.max(0, num(p.junta, 0.012));
    o.fonte = m.fonte; return o;
  }
  /* perfil fechado (x para fora da rua, y para cima; origem no pé da face, na cota da sarjeta). Sentido anti-horário. Ponto = [x, y, claro] (claro = multiplicador de cor). */
  function perfilMeioFio(p, fat) {
    p = paramsMeioFio(p); fat = fat == null ? 1 : fat;
    var h = Math.max(0.006, p.altura * fat), t = p.topo, b = p.base, r = Math.min(p.raio, h * 0.45), e = Math.max(0.03, Math.min(p.embutido, 0.12)), x1 = b - t, P = [];
    P.push([0, -e, 0.9]);                       /* pé enterrado, face da rua */
    P.push([b, -e, 0.9]);                       /* costas enterradas */
    P.push([b, h, 1.12]);                       /* costas no topo (aresta externa, clara) */
    if (r > 1e-6 && h > 0.004) {                 /* canto boleado entre o topo e a face */
      var ang = Math.atan2(x1, h), cs = Math.cos(ang), sn = Math.sin(ang), q0 = [x1 + r, h], q2 = [x1 - sn * r, h - cs * r], q1 = [x1, h];
      P.push([q0[0] > b ? b : q0[0], h, 1.15]);
      for (var i = 1; i <= 3; i++) { var u = i / 4, a = (1 - u) * (1 - u), bb = 2 * u * (1 - u), c = u * u; P.push([a * q0[0] + bb * q1[0] + c * q2[0], a * q0[1] + bb * q1[1] + c * q2[1], 1.18]); }
      P.push([q2[0], q2[1], 1.05]);
    } else P.push([x1, h, 1.12]);
    P.push([0, 0, 0.92]);                       /* pé da face, na cota da sarjeta */
    /* tira pontos repetidos */
    var Q = []; P.forEach(function (q) { var l = Q[Q.length - 1]; if (!l || Math.abs(l[0] - q[0]) > 1e-9 || Math.abs(l[1] - q[1]) > 1e-9) Q.push(q); });
    return { pontos: Q, area: Math.abs(area2d(Q)), p: p };
  }
  /* fator de altura do meio-fio ao longo do caminho (rebaixos): 1 normal; `altura` (m) no trecho rebaixado; rampa de transição de `rampa` m (a aba da rampa de acessibilidade) */
  function fatorRebaixo(s, rebaixos, h) {
    var f = 1;
    arr(rebaixos).forEach(function (r) {
      var s0 = r.s0, s1 = r.s1, a = Math.max(1e-6, num(r.rampa, 0.5)), alvo = Math.max(0, num(r.altura, 0)) / h, v;
      if (s >= s0 && s <= s1) v = alvo; else if (s < s0 && s > s0 - a) v = alvo + (1 - alvo) * (s0 - s) / a; else if (s > s1 && s < s1 + a) v = alvo + (1 - alvo) * (s - s1) / a; else return;
      if (v < f) f = v;
    });
    return Math.max(0, Math.min(1, f));
  }
  function comprimentos(c) { var L = [0], i; for (i = 1; i < c.length; i++) { var dx = c[i][0] - c[i - 1][0], dz = c[i][2] - c[i - 1][2], dy = c[i][1] - c[i - 1][1]; L.push(L[i - 1] + Math.sqrt(dx * dx + dz * dz)); } return L; }
  function pontoEm(c, L, s) {
    var i = 1; while (i < c.length - 1 && L[i] < s) i++;
    var f = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); f = Math.max(0, Math.min(1, f));
    return { p: [c[i - 1][0] + (c[i][0] - c[i - 1][0]) * f, c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f, c[i - 1][2] + (c[i][2] - c[i - 1][2]) * f], d: unit([c[i][0] - c[i - 1][0], 0, c[i][2] - c[i - 1][2]]), i: i };
  }
  /* meioFio(caminho [[x,y,z]…] (pé da face, na ordem do eixo), opts) → { grupos, medidas }
     opts: { lado (+1 direita, −1 esquerda: o lado de FORA, onde ficam as costas), modelo, altura, topo, base, raio, embutido, segmento, junta, rebaixos: [{s0, s1, altura, rampa}] } */
  function meioFio(caminho, opts) {
    opts = opts || {}; var p = paramsMeioFio(opts), lado = opts.lado < 0 ? -1 : 1, c = arr(caminho), L = comprimentos(c), total = L[L.length - 1];
    var G = novoGrupo("meio_fio", "concreto_guia"), nSeg = 0, vol = 0, areaBase = perfilMeioFio(p).area, area0 = areaBase;
    if (c.length < 2 || total < 1e-6) return { grupos: [G], medidas: { comprimento: 0, nSegmentos: 0, nJuntas: 0, volumeConcreto: 0 }, params: p, pendencias: [] };
    var nSegs = Math.max(1, Math.ceil(total / p.segmento - 1e-9)), pas = total / nSegs, passoS = 0.5;
    for (var k = 0; k < nSegs; k++) {
      var sa = k * pas + (k > 0 ? p.junta / 2 : 0), sb = (k + 1) * pas - (k < nSegs - 1 ? p.junta / 2 : 0);
      /* amostras: cada vértice do caminho dentro do segmento + extremos + 1 a cada 0,5 m (os rebaixos e curvas pedem) */
      var ss = [sa]; for (var i = 1; i < c.length - 1; i++) if (L[i] > sa + 1e-6 && L[i] < sb - 1e-6) ss.push(L[i]);
      var n0 = Math.max(0, Math.floor((sb - sa) / passoS)); for (var q = 1; q < n0; q++) ss.push(sa + q * (sb - sa) / n0);
      ss.push(sb); ss.sort(function (a, b) { return a - b; });
      var u = []; ss.forEach(function (v) { if (!u.length || v - u[u.length - 1] > 1e-6) u.push(v); }); ss = u;
      var perfs = ss.map(function (s) { var fr = fatorRebaixo(s, p.rebaixos || opts.rebaixos, p.altura), pr = perfilMeioFio(p, fr); return { s: s, pr: pr, fr: fr, loc: pontoEm(c, L, s) }; });
      var np = perfs[0].pr.pontos.length, ok = perfs.every(function (x) { return x.pr.pontos.length === np; });
      /* (com altura rebaixada o perfil mantém o número de pontos: o fator só escala y > 0) */
      var Pos = perfs.map(function (x) {
        var d = x.loc.d, fora = [-d[2] * lado, 0, d[0] * lado];   /* à direita do sentido = (−dz, dx) */
        return x.pr.pontos.map(function (pt) { return { p: [x.loc.p[0] + fora[0] * pt[0], x.loc.p[1] + pt[1], x.loc.p[2] + fora[2] * pt[0]], c: pt[2] }; });
      });
      var g0 = G.idx.length, v0 = G.pos.length / 3;
      for (var a = 0; a + 1 < perfs.length; a++) for (var j = 0; j < np; j++) {
        var j2 = (j + 1) % np, A = Pos[a][j], B = Pos[a][j2], C = Pos[a + 1][j2], D = Pos[a + 1][j];
        quadG(G, A.p, D.p, C.p, B.p, [A.c, D.c, C.c, B.c]);
      }
      var capA = Pos[0].map(function (x) { return x.p; }), capB = Pos[Pos.length - 1].map(function (x) { return x.p; });
      leque(G, capA, capA.map(function () { return 0.34; })); leque(G, capB.slice().reverse(), capB.map(function () { return 0.34; }));   /* a face da junta fica escura: a emenda do pré-moldado aparece */
      /* o segmento fica com o volume fechado: confere o sinal e vira o que estiver para dentro */
      var Gt = { pos: G.pos.slice(v0 * 3), idx: G.idx.slice(g0).map(function (i) { return i - v0; }) }, vs = volumeAssinado(Gt);
      if (vs < 0) { for (var z = g0; z < G.idx.length; z += 3) { var tmp = G.idx[z + 1]; G.idx[z + 1] = G.idx[z + 2]; G.idx[z + 2] = tmp; } for (var w = v0 * 3; w < G.nor.length; w++) G.nor[w] = -G.nor[w]; vs = -vs; }
      vol += vs; nSeg++;
    }
    return { grupos: [G], medidas: { comprimento: total, nSegmentos: nSeg, nJuntas: nSeg - 1, volumeConcreto: vol, areaSecao: areaBase, junta: p.junta, segmento: pas }, params: p,
      pendencias: [(p.modelo === "guia_comum" || p.modelo === "personalizado") ? "Meio-fio: topo, base, raio e segmento de 1,00 m com " + FONTE_INICIAL + "." : "Meio-fio " + p.modelo + ": altura exposta lida do desenho do IPR-736 (a confirmar); segmento pré-moldado de 1,00 m com " + FONTE_INICIAL + "."] };
  }

  /* ------------------------------------------------------------------ PISO TÁTIL (NBR 16537:2024) */
  var TATIL = { alerta: { base: 0.025, topo: 0.015, centros: 0.050, altura: 0.004, nLados: 8, fonte: "NBR 16537:2024, 5.2, Tabela 1, p. 5 (PDF p. 13): base 25 mm, centros 50 mm, altura 4 mm (recomendados)" },
                direcional: { base: 0.030, topo: 0.025, centros: 0.083, altura: 0.004, fonte: "NBR 16537:2024, 5.4, Tabela 3, p. 8 (PDF p. 16): base 30 mm, topo 25 mm, centros 83 mm, altura 4 mm (recomendados)" },
                placa: 0.25, faixaAlerta: 0.50, afastamento: 0.50 };
  function tronco(g, cx, cy, cz, rb, rt, h, n, rot) {
    var i, base = [], top = [];
    for (i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; base.push([cx + rb * Math.cos(a), cy, cz + rb * Math.sin(a)]); top.push([cx + rt * Math.cos(a), cy + h, cz + rt * Math.sin(a)]); }
    for (i = 0; i < n; i++) { var j = (i + 1) % n; quadG(g, base[i], base[j], top[j], top[i], [1, 1, 1, 1.12]); }   /* lado: vista de fora (anti-horário) — conferido pelo teste de volume */
    leque(g, top.slice().reverse(), top.map(function () { return 1.12; }));
  }
  /* pisoTatil({ tipo, centro [x,z], y (cota da superfície), tang [tx,tz] (sentido da faixa), largura (m, ao longo de tang), profundidade (m, para `fora`), fora [nx,nz] }) */
  function pisoTatil(o) {
    o = o || {}; var tp = o.tipo === "direcional" ? "direcional" : "alerta", T = TATIL[tp], pl = num(o.placa, TATIL.placa);
    var tang = unit([num(o.tang && o.tang[0], 1), 0, num(o.tang && o.tang[1], 0)]), fora = unit([num(o.fora && o.fora[0], 0), 0, num(o.fora && o.fora[1], 1)]);
    var W = Math.max(pl, num(o.largura, 1.5)), D = Math.max(pl, num(o.profundidade, TATIL.faixaAlerta)), nu = Math.max(1, Math.round(W / pl)), nv = Math.max(1, Math.round(D / pl)), Wr = nu * pl, Dr = nv * pl;
    var cx = num(o.centro && o.centro[0], 0), cz = num(o.centro && o.centro[1], 0), y = num(o.y, 0);
    var Gp = novoGrupo("piso_tatil", "tatil_amarelo", { pecaTatil: tp }), Gc = novoGrupo("piso_tatil_relevo", "tatil_amarelo", { pecaTatil: tp });
    function P(u, v, h) { return [cx + tang[0] * u + fora[0] * v, y + h, cz + tang[2] * u + fora[2] * v]; }
    /* a placa: tampo em y + 1 mm (alinhado com o piso), junta de 2 mm entre placas */
    var i, j, nRelevos = 0, hp = 0.001, jt = 0.002;
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) {
      var u0 = -Wr / 2 + i * pl + jt / 2, u1 = u0 + pl - jt, v0 = j * pl + jt / 2, v1 = v0 + pl - jt;
      quadG(Gp, P(u0, v0, hp), P(u1, v0, hp), P(u1, v1, hp), P(u0, v1, hp), [1, 1, 1, 1]);
      if (tp === "alerta") {
        var m = Math.round(pl / T.centros);
        for (var a = 0; a < m; a++) for (var b = 0; b < m; b++) { var uu = u0 - jt / 2 + (a + 0.5) * T.centros, vv = v0 - jt / 2 + (b + 0.5) * T.centros, q = P(uu, vv, hp); tronco(Gc, q[0], q[1], q[2], T.base / 2, T.topo / 2, T.altura, T.nLados, 0.3926990817); nRelevos++; }
      } else {
        var nb = Math.max(1, Math.round(pl / T.centros)), bw = T.base, tw = T.topo;
        for (var k = 0; k < nb; k++) {
          var uc = u0 - jt / 2 + (k + 0.5) * pl / nb, ub0 = uc - bw / 2, ub1 = uc + bw / 2, ut0 = uc - tw / 2, ut1 = uc + tw / 2, vA = v0 + 0.01, vB = v1 - 0.01;
          var A0 = P(ub0, vA, hp), A1 = P(ub1, vA, hp), B1 = P(ub1, vB, hp), B0 = P(ub0, vB, hp), A0t = P(ut0, vA, hp + T.altura), A1t = P(ut1, vA, hp + T.altura), B1t = P(ut1, vB, hp + T.altura), B0t = P(ut0, vB, hp + T.altura);
          quadG(Gc, A0t, A1t, B1t, B0t); quadG(Gc, A0, A0t, B0t, B0); quadG(Gc, A1, B1, B1t, A1t); quadG(Gc, A0, A1, A1t, A0t); quadG(Gc, B0, B0t, B1t, B1); nRelevos++;
        }
      }
    }
    return { grupos: [Gp, Gc], medidas: { tipo: tp, largura: Wr, profundidade: Dr, area: Wr * Dr, nPlacas: nu * nv, nRelevos: nRelevos, alturaRelevo: T.altura }, fonte: T.fonte,
      pendencias: ["Placa do piso tátil de " + pl.toFixed(2).replace(".", ",") + " × " + pl.toFixed(2).replace(".", ",") + " m: " + FONTE_INICIAL + "."] };
  }

  /* ------------------------------------------------------------------ RAMPA DE ACESSIBILIDADE (NBR 9050:2020 6.12.7.3) */
  /* rampaAcessibilidade({ ponto [x,z] (na linha do pé da face do meio-fio, centro da rampa), yRua (cota da sarjeta nesse ponto), tang [tx,tz] (ao longo do meio-fio),
       fora [nx,nz] (da rua para a calçada), altura (m: desnível a vencer = altura da guia), largura (1,50), inclinacao (m/m, padrão 0,0833 = máxima; preferencial < 5 %), comprimento (m, opcional),
       aba (m, comprimento da aba ao longo do meio-fio; padrão = comprimento da rampa), alerta (bool), afastamento (m), direcional (bool) }) */
  function rampaAcessibilidade(o) {
    o = o || {};
    var h = Math.max(0.01, num(o.altura, 0.15)), W = Math.max(0.5, num(o.largura, 1.50)), i = num(o.inclinacao, 1 / 12), L = num(o.comprimento, null);
    var av = [], pend = [];
    if (L == null || !(L > 0)) L = h / i; else i = h / L;
    var tang = unit([num(o.tang && o.tang[0], 1), 0, num(o.tang && o.tang[1], 0)]), fora = unit([num(o.fora && o.fora[0], 0), 0, num(o.fora && o.fora[1], 1)]);
    var a = Math.max(0.1, num(o.aba, L)), cx = num(o.ponto && o.ponto[0], 0), cz = num(o.ponto && o.ponto[1], 0), y0 = num(o.yRua, 0);
    if (i > 1 / 12 + 1e-9) av.push("Rampa com inclinação " + (i * 100).toFixed(2).replace(".", ",") + " %, acima de 8,33 % (NBR 9050:2020 6.12.7.3, p. 78).");
    else if (i > 0.05 + 1e-9) av.push("Rampa com inclinação " + (i * 100).toFixed(2).replace(".", ",") + " %: a norma pede preferencialmente menos de 5 % (admite até 8,33 %).");
    if (W < 1.20 - 1e-9) av.push("Largura da rampa " + W.toFixed(2).replace(".", ",") + " m, abaixo do mínimo de 1,20 m (NBR 9050:2020 6.12.7.3, p. 78" + (W >= 0.90 ? "; 0,90 m só em caso excepcional justificado" : "") + ").");
    else if (W < 1.50 - 1e-9) av.push("Largura da rampa " + W.toFixed(2).replace(".", ",") + " m: recomenda-se 1,50 m ou mais (admite o mínimo de 1,20 m).");
    function P(u, v, y) { return [cx + tang[0] * u + fora[0] * v, y, cz + tang[2] * u + fora[2] * v]; }
    var G = novoGrupo("rampa", "concreto_rampa"), hw = W / 2;
    function triCima(g, p, q, r) { var N = cross(sub(q, p), sub(r, p)); if (N[1] < 0) leque(g, [p, r, q], [0.98, 1.02, 1.02]); else leque(g, [p, q, r], [0.98, 1.02, 1.02]); }
    /* rampa central: do pé da guia (v = 0, cota da rua) até o nível do passeio (v = L, cota rua + h) */
    triCima(G, P(-hw, 0, y0), P(hw, 0, y0), P(hw, L, y0 + h)); triCima(G, P(-hw, 0, y0), P(hw, L, y0 + h), P(-hw, L, y0 + h));
    /* abas: triângulos (borda da rampa no pé, borda da rampa no topo, ponto do meio-fio à distância `a`, na cota do passeio); todos voltados para cima */
    triCima(G, P(-hw, 0, y0), P(-hw, L, y0 + h), P(-hw - a, 0, y0 + h));
    triCima(G, P(hw, 0, y0), P(hw + a, 0, y0 + h), P(hw, L, y0 + h));
    var grupos = [G], extra = [];
    var buraco = [ [[-hw, 0], [hw, 0], [hw, L], [-hw, L]], [[-hw, 0], [-hw, L], [-hw - a, 0]], [[hw, 0], [hw + a, 0], [hw, L]] ].map(function (poly) { return poly.map(function (q) { var pp = P(q[0], q[1], 0); return [pp[0], pp[2]]; }); });
    if (o.alerta !== false) {
      /* faixa de alerta (NBR 16537:2024, 6.6, Figuras 22-23, p. 17): 0,50 m de largura, afastada 0,40 a 0,60 m da borda do rebaixamento, em toda a largura da rampa */
      var af = num(o.afastamento, TATIL.afastamento); if (af < 0.40 - 1e-9 || af > 0.60 + 1e-9) av.push("Faixa de alerta afastada " + af.toFixed(2).replace(".", ",") + " m do rebaixamento: a norma indica 0,40 a 0,60 m (NBR 16537:2024, 6.6).");
      var pt = pisoTatil({ tipo: "alerta", centro: [cx + fora[0] * (L + af), cz + fora[2] * (L + af)], y: y0 + h, tang: [tang[0], tang[2]], fora: [fora[0], fora[2]], largura: W, profundidade: TATIL.faixaAlerta });
      pt.grupos.forEach(function (g) { grupos.push(g); }); extra.push(pt.medidas);
      /* o centro da faixa: afastada `af` do topo da rampa, estendendo-se 0,50 m para o lado do lote */
      extra[extra.length - 1].afastamento = af;
    }
    var dirM = null;
    if (o.direcional) {
      var dd = pisoTatil({ tipo: "direcional", centro: [cx + fora[0] * (L + num(o.afastamento, TATIL.afastamento) + TATIL.faixaAlerta), cz + fora[2] * (L + num(o.afastamento, TATIL.afastamento) + TATIL.faixaAlerta)], y: y0 + h, tang: [tang[0], tang[2]], fora: [fora[0], fora[2]], largura: TATIL.placa, profundidade: num(o.comprimentoDirecional, 1.0) });
      dd.grupos.forEach(function (g) { grupos.push(g); }); dirM = dd.medidas;
    }
    return { grupos: grupos, buraco: buraco, medidas: { comprimento: L, largura: W, inclinacao: i, inclinacaoAba: h / L, abaAoLongoDoMeioFio: a, altura: h, area: W * L + a * L, alerta: extra[0] || null, direcional: dirM },
      rebaixo: { centro: [cx, cz], largura: W, aba: a, altura: 0 }, avisos: av, fonte: "NBR 9050:2020 6.12.7.3, p. 78-79 (PDF p. 92-93); NBR 16537:2024 6.6, p. 17 (PDF p. 25)",
      pendencias: pend.concat(["Comprimento da aba ao longo do meio-fio (= comprimento da rampa): valor inicial — confirmar com o padrão da prefeitura."]) };
  }

  /* ------------------------------------------------------------------ BOCA DE LOBO (IPR-736, desenhos 5.1 e 5.8) */
  var BL = { abertura: 1.00, aduela: 0.65, guia: 0.15, depressao: 0.10, depressaoCompr: 0.60, caixaL: 1.00, caixaP: 0.78, parede: 0.20, lajeTopo: 0.20, folgaTampa: 0.015, hMax: 1.50, fonte: "DNIT IPR-736 (2018), d. 5.1 (PDF p. 67) e d. 5.8 (PDF p. 74)" };
  /* bocaDeLobo({ ponto [x,z] (no pé da face do meio-fio, centro da abertura), yRua, tang, fora, tipo: "BLS" | "BLG", h (profundidade da caixa, m), larguraPasseio }) */
  function bocaDeLobo(o) {
    o = o || {}; var tp = o.tipo === "BLG" ? "BLG" : "BLS", h = Math.min(BL.hMax, Math.max(0.5, num(o.h, 1.00)));
    var tang = unit([num(o.tang && o.tang[0], 1), 0, num(o.tang && o.tang[1], 0)]), fora = unit([num(o.fora && o.fora[0], 0), 0, num(o.fora && o.fora[1], 1)]);
    var cx = num(o.ponto && o.ponto[0], 0), cz = num(o.ponto && o.ponto[1], 0), y0 = num(o.yRua, 0), gh = BL.guia, A = BL.abertura, ext = BL.aduela * 2 + A;
    function P(u, v, y) { return [cx + tang[0] * u + fora[0] * v, y, cz + tang[2] * u + fora[2] * v]; }
    var Gd = novoGrupo("boca_lobo_depressao", "sarjeta_boca"), Gv = novoGrupo("boca_lobo_vazio", "vazio"), Gc = novoGrupo("boca_lobo_guia", "concreto_guia"), Gt = novoGrupo("boca_lobo_tampa", "concreto_calcada"), Gm = novoGrupo("boca_lobo_grelha", "ferro_fundido");
    var d = BL.depressao, comp = BL.depressaoCompr, y1 = y0 + gh;
    /* depressão da sarjeta: cunha de `comp` m para cada lado, rebaixada `d` na frente da abertura (largura transversal da sarjeta: 0,50 m, p. 74) */
    var vD = -0.50, u0 = -A / 2 - comp, u1 = A / 2 + comp;
    quadG(Gd, P(-A / 2, vD, y0 - d), P(A / 2, vD, y0 - d), P(A / 2, 0, y0 - d), P(-A / 2, 0, y0 - d), [0.8, 0.8, 0.8, 0.8]);
    quadG(Gd, P(u0, vD, y0), P(-A / 2, vD, y0 - d), P(-A / 2, 0, y0 - d), P(u0, 0, y0), [1, 0.8, 0.8, 1]);
    quadG(Gd, P(A / 2, vD, y0 - d), P(u1, vD, y0), P(u1, 0, y0), P(A / 2, 0, y0 - d), [0.8, 1, 1, 0.8]);
    var medidas = { tipo: tp, profundidade: h, abertura: A, extensaoAoLongoDoMeioFio: ext, depressao: d, caixa: { largura: BL.caixaL + 2 * BL.parede, profundidade: BL.caixaP + 2 * BL.parede }, area: ext * (BL.caixaP + 2 * BL.parede) };
    if (tp === "BLS") {
      /* guia-chapéu: laje de 0,05 m sobre o vazio, com a face recuada; as aduelas laterais de 0,65 m ficam como meio-fio normal (o meioFio() as desenha) */
      var abertH = d + 0.07;   /* vão livre sob o chapéu, medido da depressão (0,10 + 0,07 ≈ 0,17 m, até 0,03 abaixo do topo da guia) */
      quadG(Gv, P(-A / 2, 0.01, y0 - d), P(A / 2, 0.01, y0 - d), P(A / 2, 0.01, y0 + abertH - d), P(-A / 2, 0.01, y0 + abertH - d));
      quadG(Gc, P(-A / 2, 0, y0 + abertH - d), P(A / 2, 0, y0 + abertH - d), P(A / 2, 0, y1), P(-A / 2, 0, y1), [1.1, 1.1, 1.14, 1.14]);
      quadG(Gc, P(-A / 2, 0, y1), P(A / 2, 0, y1), P(A / 2, 0.12, y1), P(-A / 2, 0.12, y1), [1.12, 1.12, 1.1, 1.1]);
    } else {
      /* grelha de ferro na sarjeta: 1,00 × 0,50 m, barras de 0,02 m a cada 0,06 m (valor inicial: os desenhos 5.3 e 5.4 não foram transcritos) */
      var nb = Math.round(A / 0.06), gy = y0 - d + 0.002;
      quadG(Gv, P(-A / 2, -0.50, gy - 0.001), P(A / 2, -0.50, gy - 0.001), P(A / 2, 0, gy - 0.001), P(-A / 2, 0, gy - 0.001));
      for (var b = 0; b < nb; b++) { var ub = -A / 2 + (b + 0.5) * A / nb; quadG(Gm, P(ub - 0.01, -0.50, gy + 0.012), P(ub + 0.01, -0.50, gy + 0.012), P(ub + 0.01, -0.01, gy + 0.012), P(ub - 0.01, -0.01, gy + 0.012)); quadG(Gm, P(ub - 0.01, -0.50, gy), P(ub - 0.01, -0.01, gy), P(ub - 0.01, -0.01, gy + 0.012), P(ub - 0.01, -0.50, gy + 0.012)); quadG(Gm, P(ub + 0.01, -0.50, gy), P(ub + 0.01, -0.50, gy + 0.012), P(ub + 0.01, -0.01, gy + 0.012), P(ub + 0.01, -0.01, gy)); }
      quadG(Gm, P(-A / 2, -0.51, gy + 0.012), P(A / 2, -0.51, gy + 0.012), P(A / 2, -0.50, gy + 0.012), P(-A / 2, -0.50, gy + 0.012));
      medidas.grelha = { barras: nb, largura: A, profundidade: 0.50 };
    }
    /* a tampa removível no passeio (à cota do passeio y1): 1,00 × 0,78 m, com folga de 1,5 cm no requadro e duas pegas */
    var tc = 0.12 + BL.caixaP / 2 + 0.01, tw = A - 2 * BL.folgaTampa, td = BL.caixaP - 2 * BL.folgaTampa;
    quadG(Gt, P(-tw / 2, tc - td / 2, y1 + 0.001), P(tw / 2, tc - td / 2, y1 + 0.001), P(tw / 2, tc + td / 2, y1 + 0.001), P(-tw / 2, tc + td / 2, y1 + 0.001), [1, 1, 1, 1]);
    var junta = novoGrupo("boca_lobo_junta", "junta"), jt = BL.folgaTampa;
    [[-A / 2, -A / 2 + jt, tc - td / 2 - jt, tc + td / 2 + jt], [A / 2 - jt, A / 2, tc - td / 2 - jt, tc + td / 2 + jt]].forEach(function (r) { quadG(junta, P(r[0], r[2], y1 + 0.0015), P(r[1], r[2], y1 + 0.0015), P(r[1], r[3], y1 + 0.0015), P(r[0], r[3], y1 + 0.0015)); });
    quadG(junta, P(-A / 2, tc - td / 2 - jt, y1 + 0.0015), P(A / 2, tc - td / 2 - jt, y1 + 0.0015), P(A / 2, tc - td / 2, y1 + 0.0015), P(-A / 2, tc - td / 2, y1 + 0.0015));
    quadG(junta, P(-A / 2, tc + td / 2, y1 + 0.0015), P(A / 2, tc + td / 2, y1 + 0.0015), P(A / 2, tc + td / 2 + jt, y1 + 0.0015), P(-A / 2, tc + td / 2 + jt, y1 + 0.0015));
    var Gh = novoGrupo("boca_lobo_pega", "ferro_fundido");
    [-0.30, 0.30].forEach(function (uu) { quadG(Gh, P(uu - 0.04, tc - 0.015, y1 + 0.004), P(uu + 0.04, tc - 0.015, y1 + 0.004), P(uu + 0.04, tc + 0.015, y1 + 0.004), P(uu - 0.04, tc + 0.015, y1 + 0.004)); });
    var rec = [[-A / 2 - 0.02, 0.12 - 0.02], [A / 2 + 0.02, 0.12 - 0.02], [A / 2 + 0.02, 0.12 + BL.caixaP + 0.04], [-A / 2 - 0.02, 0.12 + BL.caixaP + 0.04]].map(function (q) { var pp = P(q[0], q[1], 0); return [pp[0], pp[2]]; });
    return { grupos: [Gd, Gv, Gc, Gt, junta, Gh, Gm].filter(function (g) { return g.idx.length; }), recorte: rec, medidas: medidas,
      rebaixo: { centro: [cx, cz], largura: A, aba: BL.aduela, altura: gh - (d + 0.07) + 0, tipo: "chapeu" }, fonte: BL.fonte,
      pendencias: tp === "BLG" ? ["Grelha da boca de lobo: barras e quadro com valor inicial (os desenhos 5.3/5.4 do IPR-736 não foram transcritos)."] : [],
      chaves: [{ chave: "boca_lobo", tipo: tp, profundidade_m: h, unidade: "un", quantidade: 1 }] };
  }

  /* ------------------------------------------------------------------ POÇO DE VISITA E TAMPÃO */
  var PV_TAB = { 40: { H: 0.80, L: 0.90 }, 60: { H: 0.80, L: 0.90 }, 80: { H: 1.00, L: 0.90 }, 100: { H: 1.30, L: 1.00 }, 120: { H: 1.50, L: 1.20 }, 150: { H: 1.80, L: 1.50 } };
  var TAMPAO = { aroExt: 0.73, aroInt: 0.585, caixilhoExt: 0.595, tampa: 0.54, alturaAro: 0.11, espTampa: 0.028, espFlange: 0.028, pesoKgf: "105 a 110", fonte: "DNIT IPR-736 (2018), d. 5.8 (PDF p. 74): tampão de ferro fundido, Ø 73 cm, peso 105 a 110 kgf (NBR 6598/81, trem-tipo 45 t)" };
  function disco(g, cx, y, cz, r, n, up, cores) { var P = [], i; for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; P.push([cx + r * Math.cos(a), y, cz + r * Math.sin(a)]); } leque(g, up ? P.slice().reverse() : P, P.map(function () { return cores || 1; })); }
  function anel(g, cx, y, cz, r0, r1, n, y1, cores) {   /* coroa horizontal de r0 a r1 na cota y (voltada para cima); y1 ≠ y dá cone */
    var i; for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n; var A0 = [cx + r0 * Math.cos(a), y, cz + r0 * Math.sin(a)], B0 = [cx + r0 * Math.cos(b), y, cz + r0 * Math.sin(b)], A1 = [cx + r1 * Math.cos(a), y1 == null ? y : y1, cz + r1 * Math.sin(a)], B1 = [cx + r1 * Math.cos(b), y1 == null ? y : y1, cz + r1 * Math.sin(b)]; quadG(g, A0, A1, B1, B0, cores || [1, 1, 1, 1]); }
  }
  function parede(g, cx, y0, y1, cz, r, n, interno) {   /* cilindro entre y0 e y1; interno → normal para dentro */
    for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, p0 = [cx + r * Math.cos(a), y0, cz + r * Math.sin(a)], p1 = [cx + r * Math.cos(b), y0, cz + r * Math.sin(b)], q1 = [cx + r * Math.cos(b), y1, cz + r * Math.sin(b)], q0 = [cx + r * Math.cos(a), y1, cz + r * Math.sin(a)]; if (interno) quadG(g, p0, p1, q1, q0); else quadG(g, p1, p0, q0, q1); }
  }
  /* pocoVisita({ centro [x,z], y (cota do passeio/pista onde fica o tampão), D (tubo, cm: 40 60 80 100 120 150), nervuras: true }) */
  function pocoVisita(o) {
    o = o || {}; var D = num(o.D, 80), tab = PV_TAB[D] || PV_TAB[80], cx = num(o.centro && o.centro[0], 0), cz = num(o.centro && o.centro[1], 0), y = num(o.y, 0), T = TAMPAO, n = 48;
    var Ga = novoGrupo("pv_aro", "ferro_fundido"), Gl = novoGrupo("pv_tampa", "ferro_fundido"), Gn = novoGrupo("pv_nervura", "ferro_fundido"), Gb = novoGrupo("pv_vazio", "vazio");
    /* aro: flange de Ø 0,73 m (faixa de 8 cm de largura de cada lado, d. 5.8) na cota y; corpo do caixilho Ø 0,595 m, 0,11 m de altura, para baixo */
    anel(Ga, cx, y + 0.002, cz, T.aroInt / 2, T.aroExt / 2, n, y + 0.002, [1.05, 1.05, 1.05, 1.05]);
    parede(Ga, cx, y - T.alturaAro, y + 0.002, cz, T.aroExt / 2, n, false);
    anel(Ga, cx, y - T.alturaAro, cz, T.caixilhoExt / 2, T.aroExt / 2, n, y - T.alturaAro, null);
    parede(Ga, cx, y - T.alturaAro, y + 0.002, cz, T.aroInt / 2, n, true);
    /* tampa: disco Ø 0,54 m (tampa) apoiado no aro, 1 mm abaixo da borda; sulco de 2 mm entre a tampa e o aro */
    var yt = y + 0.001, rt = T.tampa / 2 + 0.012;
    disco(Gl, cx, yt, cz, rt, n, false, 1); parede(Gl, cx, yt - T.espTampa, yt, cz, rt, n, false);
    anel(Gb, cx, yt - 0.0005, cz, rt, T.aroInt / 2, n, yt - 0.0005);
    /* relevo: nervuras em losango (grade a 45°), 6 mm de largura, 3 mm de altura, passo de 3 cm — antiderrapante; furos de içamento ficam como marcas escuras */
    var passo = 0.03, w = 0.006, h = 0.003, k, nerv = 0, R = rt - 0.015;
    if (o.nervuras !== false) {
      for (k = -Math.floor(R / passo); k <= Math.floor(R / passo); k++) {
        [1, -1].forEach(function (sg) {
          var c = k * passo * Math.SQRT2, ex = Math.sqrt(Math.max(0, R * R - c * c)); if (ex < 0.02) return;
          /* a linha u·sg_x + v... : reta a 45° a `c` do centro, de comprimento 2·ex */
          var dx = Math.SQRT1_2, dz = sg * Math.SQRT1_2, nx = -dz, nz = dx, p0 = [cx + nx * c - dx * ex, yt, cz + nz * c - dz * ex], p1 = [cx + nx * c + dx * ex, yt, cz + nz * c + dz * ex];
          var a0 = [p0[0] - nx * w / 2, yt + h, p0[2] - nz * w / 2], a1 = [p0[0] + nx * w / 2, yt + h, p0[2] + nz * w / 2], b1 = [p1[0] + nx * w / 2, yt + h, p1[2] + nz * w / 2], b0 = [p1[0] - nx * w / 2, yt + h, p1[2] - nz * w / 2];
          quadG(Gn, a0, b0, b1, a1); nerv++;
        });
      }
      /* 4 orifícios (d. 5.8): discos escuros de Ø 3 cm a 0,17 m do centro; e a identificação (arco) */
      [[0.17, 0], [-0.17, 0], [0, 0.17], [0, -0.17]].forEach(function (q) { disco(Gb, cx + q[0], yt + h + 0.0005, cz + q[1], 0.015, 16, false); });
    }
    return { grupos: [Ga, Gl, Gn, Gb].filter(function (g) { return g.idx.length; }), medidas: { D: D, H: tab.H, L: tab.L, diametroAro: T.aroExt, diametroTampa: T.tampa, nNervuras: nerv, pesoKgf: T.pesoKgf, alturaChamine: null },
      fonte: T.fonte + "; caixa: IPR-736 d. 5.6 (PDF p. 72), PVI de D = " + D + " cm: H = " + tab.H + " m, L = " + tab.L + " m", chaves: [{ chave: "pv", altura_m: tab.H, D_cm: D, unidade: "un", quantidade: 1 }],
      pendencias: ["Chaminé do poço (altura entre a caixa e o tampão): depende da cota do greide — fica por conta da rede de drenagem (INF-6)."] };
  }

  /* ------------------------------------------------------------------ INTERTRAVADO */
  /* intertravado({ poligono [[x,z]…], tipo: "fileira" | "espinha90" | "espinha45", peca: { c, l, e } (m), angulo (rad), y, junta }) → { pecas: [{x, z, rot}], contagem, area, grupos } */
  function dentro(P, x, z) { var d = false, n = P.length; for (var a = 0, b = n - 1; a < n; b = a++) { if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; } return d; }
  function intertravado(o) {
    o = o || {}; var P = arr(o.poligono), pc = o.peca || {}, c = num(pc.c, 0.20), l = num(pc.l, 0.10), e = num(pc.e, 0.08), tipo = o.tipo || "fileira", ang = num(o.angulo, 0), jt = num(o.junta, 0.003), y = num(o.y, 0), i, j;
    var res = { ok: false, pecas: [], contagem: 0, area: 0, avisos: [], pendencias: [] };
    if (P.length < 3) { res.motivo = "Polígono com menos de 3 vértices."; return res; }
    var ca = Math.cos(ang), sa = Math.sin(ang), x0 = 1e18, x1 = -1e18, z0 = 1e18, z1 = -1e18;
    P.forEach(function (q) { var u = q[0] * ca + q[1] * sa, v = -q[0] * sa + q[1] * ca; x0 = Math.min(x0, u); x1 = Math.max(x1, u); z0 = Math.min(z0, v); z1 = Math.max(z1, v); });
    function lugar(u, v, rot) { var X = u * ca - v * sa, Z = u * sa + v * ca; if (dentro(P, X, Z)) res.pecas.push({ x: X, z: Z, rot: rot + ang }); }
    if (tipo === "fileira") {
      var nr = Math.ceil((z1 - z0) / l - 1e-9);
      for (j = 0; j < nr; j++) { var off = (j % 2) * c / 2, nc = Math.ceil((x1 - x0) / c + 1); for (i = -1; i < nc; i++) lugar(x0 + off + (i + 0.5) * c, z0 + (j + 0.5) * l, 0); }
    } else {
      /* espinha: peças de c = 2·l em duas orientações; a malha de células de lado l tem o ladrilhamento em redes (2,2) e (1,−1): horizontal com a célula do canto em (2k+m, 2k−m)
         e vertical em (2k+1+m, 2k+1−m) (conferido por busca exaustiva: cobre o plano sem furo e sem sobreposição). espinha45 gira o padrão 45° (e o `angulo` do chamador soma). */
      if (Math.abs(c - 2 * l) > 1e-6) res.avisos.push("Espinha: a peça tem c ≠ 2·l; o desenho usa c = 2·l (" + (2 * l).toFixed(2).replace(".", ",") + " m) para fechar o padrão.");
      var mg = tipo === "espinha45" ? Math.PI / 4 : 0, cm = Math.cos(mg), sm = Math.sin(mg), cu0 = (x0 + x1) / 2, cv0 = (z0 + z1) / 2, R = Math.sqrt(Math.pow(x1 - x0, 2) + Math.pow(z1 - z0, 2)) / 2 + 2 * c, N = Math.ceil(R / l) + 2, mm, kk;
      for (mm = -N; mm <= N; mm++) for (kk = -N; kk <= N; kk++) {
        var hx = (2 * kk + mm + 1) * l, hy = (2 * kk - mm + 0.5) * l, vx = (2 * kk + 1 + mm + 0.5) * l, vy = (2 * kk + 1 - mm + 1) * l;
        lugar(cu0 + hx * cm - hy * sm, cv0 + hx * sm + hy * cm, mg); lugar(cu0 + vx * cm - vy * sm, cv0 + vx * sm + vy * cm, mg + Math.PI / 2);
      }
    }
    res.area = Math.abs(area2d(P)); res.contagem = res.pecas.length; res.ok = true; res.peca = { c: c, l: l, e: e };
    res.pecasPorM2 = 1 / (c * l); res.volumeConcreto = res.area * e;
    res.pendencias.push("Peça de " + c.toFixed(2).replace(".", ",") + " × " + l.toFixed(2).replace(".", ",") + " × " + e.toFixed(2).replace(".", ",") + " m: " + FONTE_INICIAL + " (NBR 9781: confirmar a classe de resistência pelo tráfego).");
    var G = novoGrupo("intertravado", "intertravado", { espinha: tipo !== "fileira" }), Gs = novoGrupo("intertravado_areia", "areia");
    res.pecas.forEach(function (q, k) {
      var cs = Math.cos(q.rot), sn = Math.sin(q.rot), hc = c / 2 - jt, hl = l / 2 - jt, tom = 0.93 + 0.12 * (((k * 2654435761) >>> 0) % 1000) / 1000;
      function R(u, v) { return [q.x + u * cs - v * sn, y + 0.0005, q.z + u * sn + v * cs]; }
      quadG(G, R(-hc, -hl), R(hc, -hl), R(hc, hl), R(-hc, hl), [tom, tom, tom, tom]);
    });
    res.grupos = [G];
    return res;
  }

  /* ------------------------------------------------------------------ JUNTAS DE DILATAÇÃO DO PASSEIO */
  /* juntasTransversais(estacoes (corredor), { cada (m), largura (m), cls: "calcada" }) — linhas escuras de 1 cm, cada `cada` metros, atravessando a faixa livre */
  function juntasTransversais(corr, opts) {
    opts = opts || {}; var CO = global.InfViaCorredor || (typeof require === "function" ? (function () { try { return require("./infviacorredor.js"); } catch (e) { return null; } })() : null); var cada = Math.max(0.5, num(opts.cada, 1.20)), larg = num(opts.largura, 0.012), G = novoGrupo("junta_calcada", "junta"), E = arr(corr && corr.estacoes), n = 0;
    for (var i = 1; i < E.length; i++) {
      var a = E[i - 1], b = E[i]; if (!a.ok || !b.ok || a.regiao !== b.regiao || b.s - a.s < 1e-9 || a.perfil.trechos.length !== b.perfil.trechos.length) continue;
      var jan = CO && CO.aberto ? CO.aberto(corr.def, a.s, b.s) : { E: false, D: false };   /* onde a esquina abriu o passeio, ele é redesenhado pela interseção */
      var s0 = Math.ceil(a.s / cada - 1e-9) * cada;
      for (var s = s0; s < b.s - 1e-9; s += cada) {
        var f = (s - a.s) / (b.s - a.s);
        a.perfil.trechos.forEach(function (ta, j) {
          if (ta.cls !== "calcada" || (ta.lado < 0 ? jan.E : jan.D)) return; var tb = b.perfil.trechos[j];
          function pos(st, off, yy) { return [st.x + st.nn[0] * off, yy, st.z + st.nn[1] * off]; }
          var oa0 = ta.off0, oa1 = ta.off1, ob0 = tb.off0, ob1 = tb.off1, ya0 = ta.y0, ya1 = ta.y1, yb0 = tb.y0, yb1 = tb.y1;
          function mix(p, q) { return p + (q - p) * f; }
          var P0 = pos(a, oa0, ya0), P1 = pos(a, oa1, ya1), Q0 = pos(b, ob0, yb0), Q1 = pos(b, ob1, yb1);
          var m0 = [mix(P0[0], Q0[0]), mix(P0[1], Q0[1]) + 0.0015, mix(P0[2], Q0[2])], m1 = [mix(P1[0], Q1[0]), mix(P1[1], Q1[1]) + 0.0015, mix(P1[2], Q1[2])];
          var dx = a.az != null ? Math.cos(a.az - Math.PI / 2) : 1, dz = a.az != null ? Math.sin(a.az - Math.PI / 2) : 0;   /* direção do eixo: dirDe(az) = (sin az, −cos az) */
          var t = [Math.sin(a.az), 0, -Math.cos(a.az)], h = larg / 2;
          quadG(G, [m0[0] - t[0] * h, m0[1], m0[2] - t[2] * h], [m0[0] + t[0] * h, m0[1], m0[2] + t[2] * h], [m1[0] + t[0] * h, m1[1], m1[2] + t[2] * h], [m1[0] - t[0] * h, m1[1], m1[2] - t[2] * h]);
          n++;
        });
      }
    }
    return { grupos: [G], nJuntas: n, cada: cada, pendencias: ["Junta de dilatação do passeio a cada " + cada.toFixed(2).replace(".", ",") + " m: " + FONTE_INICIAL + "."] };
  }

  /* ------------------------------------------------------------------ SARJETÃO */
  /* seção em V atravessando a rua: sarjetao({ a [x,z], b [x,z] (linha de eixo do sarjetão), yA, yB, largura, profundidade }) — sem fonte lida */
  function sarjetao(o) {
    o = o || {}; var A = o.a || [0, 0], B = o.b || [1, 0], W = Math.max(0.5, num(o.largura, 2.0)), d = Math.max(0.02, num(o.profundidade, 0.10)), yA = num(o.yA, 0), yB = num(o.yB, 0);
    var dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz) || 1, t = [dx / L, dz / L], nn = [-t[1], t[0]], G = novoGrupo("sarjetao", "sarjeta");
    function P(f, v, dd) { return [A[0] + dx * f + nn[0] * v, yA + (yB - yA) * f - dd, A[1] + dz * f + nn[1] * v]; }
    quadG(G, P(0, -W / 2, 0), P(1, -W / 2, 0), P(1, 0, d), P(0, 0, d), [1, 1, 0.85, 0.85]); G.idx.length; quadG(G, P(0, 0, d), P(1, 0, d), P(1, W / 2, 0), P(0, W / 2, 0), [0.85, 0.85, 1, 1]);
    return { grupos: [G], medidas: { largura: W, profundidade: d, comprimento: L, area: W * L }, pendencias: ["Sarjetão (seção em V de " + W.toFixed(2).replace(".", ",") + " m e " + (d * 100).toFixed(0) + " cm de fundo): sem fonte lida — " + FONTE_INICIAL + "."] };
  }

  /* ------------------------------------------------------------------ VARIAÇÃO DO ASFALTO (cor por vértice) */
  /* multiplicador de cor do asfalto no ponto (off do centro da faixa, s): faixas de roda mais escuras e polidas, manchas de baixa frequência, ruído fino determinístico */
  function hash(a, b) { var h = Math.imul((a * 73856093) ^ (b * 19349663), 2654435761) >>> 0; return h / 4294967296; }
  function ruido(s, o) { var a = Math.floor(s / 6), fa = s / 6 - a, b = Math.floor(o / 3), fb = o / 3 - b; function sm(t) { return t * t * (3 - 2 * t); } var v00 = hash(a, b), v10 = hash(a + 1, b), v01 = hash(a, b + 1), v11 = hash(a + 1, b + 1), u = sm(fa), w = sm(fb); return (v00 * (1 - u) + v10 * u) * (1 - w) + (v01 * (1 - u) + v11 * u) * w; }
  function asfaltoVar(offDoCentroDaFaixa, s, largFaixa) {
    var bitola = 0.85, d1 = Math.abs(offDoCentroDaFaixa - bitola), d2 = Math.abs(offDoCentroDaFaixa + bitola), trilha = Math.exp(-d1 * d1 / (2 * 0.22 * 0.22)) + Math.exp(-d2 * d2 / (2 * 0.22 * 0.22)), centro = Math.exp(-offDoCentroDaFaixa * offDoCentroDaFaixa / (2 * 0.3 * 0.3));
    var mancha = (ruido(s, offDoCentroDaFaixa + 100) - 0.5) * 0.14, fino = (hash(Math.round(s * 10), Math.round(offDoCentroDaFaixa * 10)) - 0.5) * 0.04;
    return Math.max(0.55, Math.min(1.15, 1 - 0.14 * trilha + 0.05 * centro + mancha + fino));
  }

  var InfFamilias = { VERSAO: 1, MATERIAIS: MATERIAIS, MODELOS_MEIO_FIO: MODELOS, TATIL: TATIL, BOCA_LOBO: BL, TAMPAO: TAMPAO, PV_TAB: PV_TAB, FONTE_INICIAL: FONTE_INICIAL,
    paramsMeioFio: paramsMeioFio, perfilMeioFio: perfilMeioFio, meioFio: meioFio, fatorRebaixo: fatorRebaixo, pisoTatil: pisoTatil, rampaAcessibilidade: rampaAcessibilidade, bocaDeLobo: bocaDeLobo, pocoVisita: pocoVisita,
    intertravado: intertravado, juntasTransversais: juntasTransversais, sarjetao: sarjetao, asfaltoVar: asfaltoVar, materialDaClasse: materialDaClasse, volumeAssinado: volumeAssinado, areaMalha: areaMalha, area2d: area2d, mat: mat };
  global.InfFamilias = InfFamilias;
  if (typeof module !== "undefined" && module.exports) module.exports = InfFamilias;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
