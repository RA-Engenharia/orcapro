/* =====================================================================
 * BimCuboLogo — o CUBO DE VISTAS com o logo do NativBIM dentro
 * ---------------------------------------------------------------------
 * Pedido do RT da RA (24/12/2026): o cubo do canto do 3D passa a trazer o
 * PRÓPRIO logo em volume, girando junto com a vista, em pé sobre uma base com o
 * nome de cada lado (FRENTE, DIREITA, FUNDOS, ESQUERDA, BASE) e o TOPO lá em
 * cima. Materiais que ele pediu: o 1º pilar de vidro, a viga colorida com um
 * pouco de transparência e o 2º pilar (3 blocos) quase opaco. As quatro faces
 * em volta saíram a pedido dele ("deixar só o apoio ali, a base"): o cubo
 * continua existindo como zona de clique e só aparece sob o mouse.
 *
 * Depois ele pediu a abertura: toda vez que o 3D aparece, o que chega em cima
 * da base é um CUBO DE CUBINHOS nas cores da marca, com BIM escrito; no primeiro
 * giro da vista o cubo se parte e os cubinhos montam o N, na ordem de quem
 * escreve a letra. Ver `blocos`, `pose` e `Cena`. No fim, cada cubo do pilar
 * branco chega com a sua fase do BIM escrita: 3D, 4D, 5D, 6D e 7D (`FASES`).
 *
 * Aqui é só o MOTOR: `lista()` devolve o que desenhar, na ordem certa, e
 * `desenhar()` passa a lista para um canvas 2D. Quem cria o elemento, as zonas
 * de clique e chama a cada quadro é o `criarViewCube` (js/bim.js).
 *
 * Por que canvas 2D e não uma segunda cena 3D: são até 5 cubos ao mesmo tempo
 * (vista principal, vistas lado a lado e outra janela) e o navegador derruba a
 * tela 3D mais antiga quando os contextos de vídeo passam do limite.
 *
 * Eixos (os mesmos da cena): X = direita de quem olha de frente, Y = cima,
 * Z = para quem olha de frente. O cubo de clique vai de −1 a 1.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ---- a marca. Medidas tiradas do desenho aprovado em 23/12/2026 (js/iconesbim.js, `MARCA`, projeção 2:1):
     dois pilares A × B × H, a mesma distância A entre eles, e a viga do alto do 1º ao pé do 2º, saltando SALTO para a frente.
     ⚠ É marca: não esticar para "caber melhor" — muda a escala K, nunca a proporção. ---- */
  var A = 109.3, B = 81.9, H = 299.2, SALTO = 18.7;
  var CHAO = -0.62, ALTO = 0.88;          /* o tampo da base e o alto do N, dentro do cubo de clique */
  /* a moldura na tela, em px: quem desenha (canvas) e quem recebe o clique (js/bim.js, vcEstilo) usam as MESMAS medidas.
     Cabe entre a borda do 3D e a barra da mesa, que começa em 172 px (js/bimmesa.js). 48 px de meia-aresta, e não 40: com menos, o 3D e
     o 7D escritos nos cubos brancos não se liam na vista isométrica */
  var TELA = { w: 158, h: 160, cx: 79, cy: 75, meia: 48 };
  var K = (ALTO - CHAO) / H;
  function P(x, y, z) { return [(x - 1.5 * A) * K, CHAO + y * K, (z - B / 2) * K]; }

  /* nome de cada face, na língua de quem usa ("Lá em cima vai estar topo") */
  var NOMES = { frontal: "FRENTE", direita: "DIREITA", posterior: "FUNDOS", esquerda: "ESQUERDA", superior: "TOPO", inferior: "BASE" };
  /* normal e "direita" da figura de cada face — as MESMAS de VC_FACES (js/bim.js): o teste compara as duas */
  var FACES = {
    frontal:   { n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0] },
    direita:   { n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0] },
    posterior: { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
    esquerda:  { n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0] },
    superior:  { n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, -1] },
    inferior:  { n: [0, -1, 0], u: [1, 0, 0],  v: [0, 0, 1] }
  };
  var LADOS = ["frontal", "direita", "posterior", "esquerda"];
  /* as fases do BIM, uma por cubo do pilar branco, de baixo para cima ("não quero nada em inglês"). `nome` aparece com o mouse em cima */
  var FASES = [{ sigla: "3D", nome: "Modelo" }, { sigla: "4D", nome: "Planejamento" }, { sigla: "5D", nome: "Orçamento" }, { sigla: "6D", nome: "Sustentabilidade" }, { sigla: "7D", nome: "Operação e manutenção" }];
  /* corpo das letras, em meias-arestas do cubo: acompanham o tamanho do desenho */
  var CORPO = { base: 0.2875, bim: 0.625, fase: 0.272 };

  /* as cores da viga, do alto (0) ao pé (1): as do logo */
  var VIGA = [[0, "#ffd528"], [0.16, "#fbd52c"], [0.22, "#e5d341"], [0.34, "#98cb5f"], [0.47, "#37c36d"], [0.5, "#2cc272"], [0.66, "#29b2b4"], [0.81, "#3f98f1"], [0.91, "#468fff"], [1, "#468fff"]];
  var VIGA_SOMBRA = [[0, "#b8971c"], [0.16, "#b0941f"], [0.25, "#8f8f32"], [0.44, "#2f8748"], [0.56, "#1c8263"], [0.75, "#23709b"], [0.88, "#2b62b4"], [1, "#2a5cb0"]];

  /* ---------- a vista: rotação (3 linhas), centro e meia-aresta em px ---------- */
  function vista(e, cx, cy, h) {
    return { r: [e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]], dy: 0, cx: cx, cy: cy, h: h };
  }
  /* o reflexo no piso: o mesmo desenho com Y espelhado em volta do chão */
  function espelhada(v) {
    var r = v.r;
    return { r: [r[0], -r[1], r[2], r[3], -r[4], r[5], r[6], -r[7], r[8]], dx: r[1] * 2 * CHAO, dy: r[4] * 2 * CHAO, cx: v.cx, cy: v.cy, h: v.h };
  }
  function proj(v, p) {
    var r = v.r;
    return [v.cx + (r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + (v.dx || 0)) * v.h, v.cy - (r[3] * p[0] + r[4] * p[1] + r[5] * p[2] + (v.dy || 0)) * v.h];
  }
  /* > 0: a face está virada para quem olha (e quanto) */
  function frente(v, n) { var r = v.r; return r[6] * n[0] + r[7] * n[1] + r[8] * n[2]; }
  function dir2(v, d) { var r = v.r; return [(r[0] * d[0] + r[1] * d[1] + r[2] * d[2]) * v.h, -(r[3] * d[0] + r[4] * d[1] + r[5] * d[2]) * v.h]; }

  /* linha do degradê na tela: vai de p0 a p1 com as faixas PARALELAS ao eixo `eixo` do volume (na projeção elas não são
     perpendiculares à linha p0–p1; sem esta conta o amarelo da viga entortava quando o cubo girava) */
  function linhaGrad(v, p0, p1, eixo) {
    var a = proj(v, p0), b = proj(v, p1), q = dir2(v, eixo), L = Math.sqrt(q[0] * q[0] + q[1] * q[1]);
    if (L < 1e-6) return [a[0], a[1], b[0], b[1]];
    var nx = -q[1] / L, ny = q[0] / L, d = (b[0] - a[0]) * nx + (b[1] - a[1]) * ny;
    return [a[0], a[1], a[0] + nx * d, a[1] + ny * d];
  }

  var X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], X_ = [-1, 0, 0], Y_ = [0, -1, 0], Z_ = [0, 0, -1];
  var LNV = Math.sqrt(H * H + 4 * A * A), N_CIMA = [H / LNV, 2 * A / LNV, 0], N_BAIXO = [-H / LNV, -2 * A / LNV, 0];

  /* ---------- a lista de desenho ---------- */
  function Lista(v) { this.v = v; this.l = []; }
  Lista.prototype.poli = function (id, pts, n, est, avesso) {
    if (n) { var f = frente(this.v, n); if (avesso ? f >= -1e-6 : f <= 1e-6) return false; }
    var o = { t: "poli", id: id, p: [] }, i, k;
    for (i = 0; i < pts.length; i++) o.p.push(proj(this.v, pts[i]));
    for (k in est) o[k] = est[k];
    this.l.push(o); return true;
  };
  Lista.prototype.linha = function (id, pts, est) {
    var o = { t: "linha", id: id, p: [] }, i, k;
    for (i = 0; i < pts.length; i++) o.p.push(proj(this.v, pts[i]));
    for (k in est) o[k] = est[k];
    this.l.push(o);
  };
  Lista.prototype.grad = function (p0, p1, eixo, st) { return { g: linhaGrad(this.v, p0, p1, eixo), s: st }; };

  /* ---------- as três peças do N ----------
     Dois planos inclinados e PARALELOS (as faces de baixo e de cima da viga) separam o N em três peças que não se cruzam:
     o vidro (embaixo da viga), a viga e o branco (acima dela). Por isso a ordem de pintura é exata: de quem está do lado
     de lá do plano para quem está do lado de cá — sem ela o pilar branco aparecia por cima da viga em meia-volta. */
  /* ⚠ O logo fica solto sobre o desenho (branco, cinza, céu ou preto). Aresta clara some no branco e escura some no preto: por
     isso o vidro leva um risco escuro por baixo do claro (`por`) e o pilar branco leva contorno. */
  function vidro(L, forca) {
    var v = L.v, q = 1, fs = [
      { id: "vidro-frente", n: Z, p: [P(0, 0, B), P(A, 0, B), P(A, H / 2, B), P(0, H, B)], a: 0.26 },
      { id: "vidro-fundo", n: Z_, p: [P(A, 0, 0), P(0, 0, 0), P(0, H, 0), P(A, H / 2, 0)], a: 0.26 },
      { id: "vidro-esq", n: X_, p: [P(0, 0, 0), P(0, 0, B), P(0, H, B), P(0, H, 0)], a: 0.36 },
      { id: "vidro-dir", n: X, p: [P(A, 0, B), P(A, 0, 0), P(A, H / 2, 0), P(A, H / 2, B)], a: 0.32 },
      { id: "vidro-pe", n: Y_, p: [P(0, 0, 0), P(A, 0, 0), P(A, 0, B), P(0, 0, B)], a: 0.12 }
    ];
    var j1 = H / 3, j2 = 2 * H / 3, xj2 = 2 * A / 3;
    var juntas = {
      "vidro-frente": [[P(0, j1, B), P(A, j1, B)], [P(0, j2, B), P(xj2, j2, B)]],
      "vidro-fundo": [[P(0, j1, 0), P(A, j1, 0)], [P(0, j2, 0), P(xj2, j2, 0)]],
      "vidro-esq": [[P(0, j1, 0), P(0, j1, B)], [P(0, j2, 0), P(0, j2, B)]],
      "vidro-dir": [[P(A, j1, 0), P(A, j1, B)]]
    };
    var hh = 0.985 * H, hm = 0.985 * H / 2;
    var ar = [[P(0, 0, B), P(0, hh, B), Z, X_], [P(0, 0, 0), P(0, hh, 0), Z_, X_], [P(A, 0, B), P(A, hm, B), Z, X], [P(A, 0, 0), P(A, hm, 0), Z_, X],
      [P(0, 0, B), P(A, 0, B), Z, Y_], [P(0, 0, 0), P(A, 0, 0), Z_, Y_], [P(0, 0, 0), P(0, 0, B), X_, Y_], [P(A, 0, 0), P(A, 0, B), X, Y_]];
    function passa(avesso) {
      for (var i = 0; i < fs.length; i++) {
        var f = fs[i], est = avesso
          ? { cor: "#5aa9f5", a: f.a * 0.55 * forca }
          : { cor: "#7cc0ff", a: f.a * forca };
        if (!L.poli(f.id + (avesso ? "-tras" : ""), f.p, f.n, est, avesso)) continue;
        var js = juntas[f.id] || [];
        for (q = 0; q < js.length; q++) L.linha(f.id + "-junta", js[q], { tr: avesso ? "#8fd0ff" : "#b5e0ff", la: avesso ? 0.6 : 0.9, ta: (avesso ? 0.3 : 0.75) * forca });
      }
      /* as arestas da caixa de vidro (as de trás com as faces de trás). ⚠ A aresta inclinada, encostada na viga, não entra: riscada,
         ela furava a viga com um pontinho escuro na ponta de cima */
      for (var a = 0; a < ar.length; a++) {
        var vis = frente(v, ar[a][2]) > 1e-6 || frente(v, ar[a][3]) > 1e-6; if (vis === avesso) continue;
        L.linha("vidro-aresta", [ar[a][0], ar[a][1]], avesso ? { tr: "#8fd0ff", la: 0.7, ta: 0.42 * forca } : { por: "#1c5590", tr: "#c4e8ff", la: 1.1, ta: 0.95 * forca });
      }
    }
    passa(true); passa(false);
  }
  /* as arestas de trás aparecem de leve POR DENTRO da peça: é o que faz ler "um pouquinho de transparência" num desenho de 60 px
     (só baixar a opacidade escurecia a cor da marca sem parecer transparente) */
  function porDentro(L, id, pts, pares, est) {
    for (var i = 0; i < pares.length; i++) if (frente(L.v, pares[i][2]) < 0 && frente(L.v, pares[i][3]) < 0) L.linha(id, [pts[pares[i][0]], pts[pares[i][1]]], est);
  }
  function viga(L, forca) {
    var z1 = B + SALTO, a = 0.95 * forca;
    L.poli("viga-pe", [P(2 * A, 0, 0), P(3 * A, 0, 0), P(3 * A, 0, z1), P(2 * A, 0, z1)], Y_, { cor: "#1f4c9c", a: a });
    L.poli("viga-baixo", [P(0, H, 0), P(0, H, z1), P(2 * A, 0, z1), P(2 * A, 0, 0)], N_BAIXO, { gr: L.grad(P(0, H, 0), P(2 * A, 0, 0), Z, VIGA_SOMBRA), a: a });
    L.poli("viga-cima", [P(A, H, 0), P(3 * A, 0, 0), P(3 * A, 0, z1), P(A, H, z1)], N_CIMA, { gr: L.grad(P(A, H, 0), P(3 * A, 0, 0), Z, VIGA), a: a, luz: 0.10 });
    L.poli("viga-fundo", [P(A, H, 0), P(0, H, 0), P(2 * A, 0, 0), P(3 * A, 0, 0)], Z_, { gr: L.grad(P(0, H, 0), P(0, 0, 0), X, VIGA), a: a });
    L.poli("viga-frente", [P(0, H, z1), P(A, H, z1), P(3 * A, 0, z1), P(2 * A, 0, z1)], Z, { gr: L.grad(P(0, H, z1), P(0, 0, z1), X, VIGA), a: a });
    /* o topo: por cima do vidro a viga aparece clara; no salto, o amarelo vivo do logo */
    L.poli("viga-topo", [P(0, H, 0), P(A, H, 0), P(A, H, B), P(0, H, B)], Y, { cor: "#fbeebb", a: a, tr: "#ffffff", la: 0.6, ta: 0.7 * forca });
    L.poli("viga-quina", [P(0, H, B), P(A, H, B), P(A, H, z1), P(0, H, z1)], Y, { cor: "#ffe600", a: 0.97 * forca });
    if (L.brilho > 0 && L.brilho < 1) lampejo(L, z1);
    porDentro(L, "viga-dentro", [P(0, H, 0), P(A, H, 0), P(3 * A, 0, 0), P(2 * A, 0, 0), P(0, H, z1), P(A, H, z1), P(3 * A, 0, z1), P(2 * A, 0, z1)],
      [[0, 3, Z_, N_BAIXO], [1, 2, Z_, N_CIMA], [2, 3, Z_, Y_], [4, 7, Z, N_BAIXO], [5, 6, Z, N_CIMA], [6, 7, Z, Y_], [2, 6, Y_, N_CIMA], [3, 7, Y_, N_BAIXO]], { tr: "#ffffff", la: 0.8, ta: 0.26 * forca });
  }
  /* montou: um risco de luz desce a viga uma vez */
  function lampejo(L, z1) {
    var st = [], i, x = -0.25 + 1.5 * L.brilho;
    for (i = 0; i <= 10; i++) st.push([i / 10, "rgba(255,255,255," + (0.85 * Math.max(0, 1 - Math.abs(i / 10 - x) / 0.22)).toFixed(3) + ")"]);
    L.poli("lampejo", [P(A, H, 0), P(3 * A, 0, 0), P(3 * A, 0, z1), P(A, H, z1)], N_CIMA, { gr: L.grad(P(A, H, 0), P(3 * A, 0, 0), Z, st), a: 0.8 });
    L.poli("lampejo", [P(A, H, 0), P(0, H, 0), P(2 * A, 0, 0), P(3 * A, 0, 0)], Z_, { gr: L.grad(P(0, H, 0), P(0, 0, 0), X, st), a: 0.8 });
    L.poli("lampejo", [P(0, H, z1), P(A, H, z1), P(3 * A, 0, z1), P(2 * A, 0, z1)], Z, { gr: L.grad(P(0, H, z1), P(0, 0, z1), X, st), a: 0.8 });
  }
  function branco(L, forca) {
    var x0 = 2 * A, x1 = 3 * A, a = 0.95 * forca, j, y, x;
    var J = { tr: "#8298b8", la: 0.8, ta: 0.75 * forca }, risco = { tr: "#6f8bb3", la: 0.7, ta: 0.8 * forca };
    /* as juntas dos 5 cubos. Na frente e nos fundos a viga corta o pilar em diagonal: a junta começa onde ela termina */
    function juntas(z) { for (j = 1; j < 5; j++) { y = H * j / 5; x = Math.max(x0, A + 2 * A * (1 - j / 5)); L.linha("branco-junta", [P(x, y, z), P(x1, y, z)], J); } }
    if (L.poli("branco-dir", [P(x1, 0, B), P(x1, 0, 0), P(x1, H, 0), P(x1, H, B)], X, { gr: L.grad(P(x1, H, 0), P(x1, 0, 0), Z, [[0, "#c3d5ec"], [1, "#8facd2"]]), a: a, tr: risco.tr, la: risco.la, ta: risco.ta })) {
      for (j = 1; j < 5; j++) L.linha("branco-junta", [P(x1, H * j / 5, 0), P(x1, H * j / 5, B)], J);
    }
    if (L.poli("branco-esq", [P(x0, H / 2, 0), P(x0, H / 2, B), P(x0, H, B), P(x0, H, 0)], X_, { gr: L.grad(P(x0, H, 0), P(x0, H / 2, 0), Z, [[0, "#b9cde8"], [0.55, "#bcd3c9"], [1, "#8fcfa6"]]), a: a, tr: risco.tr, la: risco.la, ta: risco.ta })) {
      for (j = 3; j < 5; j++) L.linha("branco-junta", [P(x0, H * j / 5, 0), P(x0, H * j / 5, B)], J);
    }
    if (L.poli("branco-fundo", [P(x1, 0, 0), P(x0, H / 2, 0), P(x0, H, 0), P(x1, H, 0)], Z_, { gr: L.grad(P(x0, H, 0), P(x0, 0, 0), X, [[0, "#f7faff"], [1, "#d5e1f0"]]), a: a, tr: risco.tr, la: risco.la, ta: risco.ta })) {
      juntas(0);
    }
    if (L.poli("branco-frente", [P(x0, H / 2, B), P(x1, 0, B), P(x1, H, B), P(x0, H, B)], Z, { gr: L.grad(P(x0, H, B), P(x0, 0, B), X, [[0, "#ffffff"], [1, "#e1eaf5"]]), a: a, tr: risco.tr, la: risco.la, ta: risco.ta })) {
      juntas(B);
      /* a sombra que a viga (que salta para a frente) deixa no pilar */
      L.poli("branco-sombra", [P(x0, H / 2, B), P(x1, 0, B), P(x1, 0.30 * H, B), P(x0, 0.80 * H, B)], null, { gr: L.grad(P(x1, 0, B), P(x1, 0.30 * H, B), [2 * A, -H, 0], [[0, "rgba(20,52,104,.42)"], [0.4, "rgba(40,90,170,.14)"], [1, "rgba(70,143,255,0)"]]), a: forca });
    }
    L.poli("branco-topo", [P(x0, H, 0), P(x1, H, 0), P(x1, H, B), P(x0, H, B)], Y, { cor: "#ffffff", a: a, tr: risco.tr, la: risco.la, ta: risco.ta });
    porDentro(L, "branco-dentro", [P(x0, H, 0), P(x1, H, 0), P(x1, 0, 0), P(x0, H / 2, 0), P(x0, H, B), P(x1, H, B), P(x1, 0, B), P(x0, H / 2, B)],
      [[1, 2, Z_, X], [0, 3, Z_, X_], [5, 6, Z, X], [4, 7, Z, X_], [0, 1, Z_, Y], [4, 5, Z, Y]], { tr: "#5f86bb", la: 0.7, ta: 0.24 * forca });
    if (L.fases) { var ns = nomesDasFases(L); for (j = 0; j < ns.length; j++) L.l.push(ns[j]); }
  }
  /* o nome de cada cubo branco, escrito em TODA face dele que está à vista, como num dado: de qualquer lado que se olhe há um para ler.
     Da frente e de trás a viga tapa o pé do pilar: ali o 4D encolhe para o canto livre e o 3D só aparece pela direita.
     `L.fases(i)` = quanto o nome i já entrou (0 a 1): cada um cai no cubo quando ele encaixa */
  function nomesDasFases(L) {
    var v = L.v, out = [], i, y, a, m = B / 2, alto = H / 5;
    function nome(face, i, centro, c, w) {
      var F = FACES[face], f = frente(v, F.n), k = L.fases(i); if (f <= 0.10 || k <= 0.01) return;
      var no = face === "superior" ? quadrante(v.r, L.quad) : -1;                 /* no topo, em pé para quem olha */
      var cc = proj(v, centro), g = 1 + 0.9 * (1 - k), u = dir2(v, no < 0 ? F.u : DIREITA_DO_QUADRANTE[no]), q = dir2(v, no < 0 ? F.v : LONGE_DO_QUADRANTE[no]), h = v.h, W = w || 1;
      out.push({ t: "texto", id: "fase-" + FASES[i].sigla, cubo: i, face: face, s: FASES[i].sigla, m: [u[0] / h * g * W, u[1] / h * g * W, -q[0] / h * g, -q[1] / h * g, cc[0], cc[1]], px: h * CORPO.fase * c, cor: "#0c2b57", a: k * some(f, 0.10, 0.26) });
    }
    for (i = 0; i < 5; i++) {
      y = alto * (i + 0.5);
      nome("direita", i, P(3 * A, y, m), 1, 0.94);
      if (i > 2) nome("esquerda", i, P(2 * A, y, m), 1, 0.94);
      if (i > 1) { a = i === 2 ? 2.56 * A : 2.5 * A; nome("frontal", i, P(a, y, B), 1); nome("posterior", i, P(a, y, 0), 1); }
      if (i === 1) { nome("frontal", i, P(2.72 * A, y + 0.12 * alto, B), 0.76); nome("posterior", i, P(2.72 * A, y + 0.12 * alto, 0), 0.76); }
    }
    nome("superior", 4, P(2.5 * A, H, m), 1);
    return out;
  }
  /* qual fase está sob o ponto (px da moldura)? As faces de cada cubo branco que estão à vista */
  function faseEm(v, x, y) {
    var i, k, alto = H / 5, c, achou = -1;
    function dentro(ps) { var d = false, a, b, i, j; for (i = 0, j = 3; i < 4; j = i++) { a = proj(v, ps[i]); b = proj(v, ps[j]); if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) d = !d; } return d; }
    for (i = 0; i < 5; i++) {
      c = [P(2 * A, alto * i, 0), P(3 * A, alto * i, 0), P(3 * A, alto * i, B), P(2 * A, alto * i, B), P(2 * A, alto * (i + 1), 0), P(3 * A, alto * (i + 1), 0), P(3 * A, alto * (i + 1), B), P(2 * A, alto * (i + 1), B)];
      var fs = [[X, 1, 2, 6, 5], [X_, 0, 3, 7, 4], [Z, 3, 2, 6, 7], [Z_, 0, 1, 5, 4], [Y, 4, 5, 6, 7]];
      for (k = 0; k < 5; k++) if (frente(v, fs[k][0]) > 0.05 && (k !== 4 || i === 4) && dentro([c[fs[k][1]], c[fs[k][2]], c[fs[k][3]], c[fs[k][4]]])) { achou = i; break; }
      if (achou >= 0) break;
    }
    return achou < 0 ? null : FASES[achou];
  }
  function logo(L, forca) {
    var doAlto = frente(L.v, N_CIMA) > 0;          /* quem olha está do lado de cima da viga? */
    if (doAlto) { vidro(L, forca); viga(L, forca); branco(L, forca); }
    else { branco(L, forca); viga(L, forca); vidro(L, forca); }
  }

  /* =====================================================================
   * O CUBO DE CUBINHOS QUE VIRA O N
   * 64 cubinhos (4 × 4 × 4) que são, um a um, os 64 pedaços do N: 20 do vidro, 24 da viga e 20 do pilar branco. Nada some e
   * nada aparece no meio do caminho — cada cubinho voa, muda de forma e troca a cor dele pela do lugar aonde chega.
   * ===================================================================== */
  var CUBO = { n: 4, lado: 1.30, folga: 0.12, alta: 1.18 };
  var TEMPO = { chega: 950, monta: 2600, brilho: 620, gesto: 1500, sozinho: 900, quadro: 64 };        /* ms */
  /* a montagem de 0 a 1: em que momento o cubinho `vez` levanta voo. O vidro e a viga sobem corridos; os 5 cubos brancos vêm UM DE CADA
     VEZ, com intervalo que dá para acompanhar o nome de cada um caindo no lugar */
  var VOO = 0.20, BRANCO = 0.075;
  function parte(b) {
    if (b.vez < 20) return 0.07 + 0.15 * b.vez / 19;
    if (b.vez < 44) return 0.21 + 0.17 * (b.vez - 20) / 23;
    return 0.38 + BRANCO * b.alvo.cubo + 0.006 * b.alvo.ordem;
  }
  function nomeEntrou(m, i) { return suave((m - 0.585 - BRANCO * i) / 0.055); }
  function suave(t) { t = t < 0 ? 0 : (t > 1 ? 1 : t); return t * t * (3 - 2 * t); }
  function freia(t) { t = t < 0 ? 0 : (t > 1 ? 1 : t); return 1 - Math.pow(1 - t, 3); }
  function encaixa(t) { t = t < 0 ? 0 : (t > 1 ? 1 : t); return 1 + 2.35 * Math.pow(t - 1, 3) + 1.35 * Math.pow(t - 1, 2); }      /* passa um fio do ponto e volta */
  function unit(v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function gira(p, e, a) {
    var c = Math.cos(a), s = Math.sin(a), d = (e[0] * p[0] + e[1] * p[1] + e[2] * p[2]) * (1 - c);
    return [p[0] * c + (e[1] * p[2] - e[2] * p[1]) * s + e[0] * d, p[1] * c + (e[2] * p[0] - e[0] * p[2]) * s + e[1] * d, p[2] * c + (e[0] * p[1] - e[1] * p[0]) * s + e[2] * d];
  }
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mistura(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function css(c) { return "rgb(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + ")"; }
  function noDegrade(s, t) {
    if (t <= s[0][0]) return rgb(s[0][1]);
    for (var i = 1; i < s.length; i++) if (t <= s[i][0]) return mistura(rgb(s[i - 1][1]), rgb(s[i][1]), (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]));
    return rgb(s[s.length - 1][1]);
  }
  /* sorteio FIXO: o mesmo cubo, o mesmo voo, em toda máquina e em todo teste (Math.random daria um desenho novo por quadro) */
  function sorte(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }

  /* os que ficam fora do lugar, como quem está para se desmontar: [coluna, andar, fundo, e quanto saem em x, y, z (em células)].
     ⚠ No alto, só dois cantos opostos: solto no canto da frente ele tapava o BIM, e no de trás batia na plaquinha TOPO.
     ⚠ Cada um sai 0,95 célula por UMA face, isto é, inteiro para fora dela: saindo pela metade ele ficava em parte embaixo do vizinho e,
     pintado por último, aparecia por cima dele */
  var SOLTOS = [[0, 3, 3, -0.95, 0.34, -0.06], [3, 3, 0, 0.10, 0.12, -0.95], [3, 0, 3, 0.22, 0.02, 0.95], [0, 1, 3, -0.95, 0, 0.12], [3, 0, 0, 0.95, 0.02, -0.12], [0, 0, 0, -0.15, 0.02, -0.95]];
  /* o N em 64 pedaços de 8 cantos (bit 0 = x, 1 = y, 2 = z). Juntos eles dão exatamente o volume do logo
     (tools/test-bimcubologo.js soma): vidro 5 fatias × 4, viga 6 × 4 e o pilar branco em 5 cubos de altura igual */
  function pedacosDoN() {
    var out = [], i, j, k, c;
    /* um pedaço: os 4 cantos da frente [baixo-esq, baixo-dir, alto-esq, alto-dir] em unidades da marca, esticados em z */
    function pedaco(peca, cubo, ordem, f, k, fundo, cor, a) {
      var p = [], q; for (q = 0; q < 8; q++) p.push(P(f[q & 3][0], f[q & 3][1], (k + (q >> 2)) * fundo / 2));
      out.push({ peca: peca, cubo: cubo, ordem: ordem, cor: cor, a: a, p: p });
    }
    /* vidro: de baixo para cima, com as fatias acompanhando a face de baixo da viga */
    function v(i, j) { var x = i * A / 2; return [x, H * (1 - x / (2 * A)) * j / 5]; }
    for (j = 0; j < 5; j++) for (i = 0; i < 2; i++) for (k = 0; k < 2; k++) pedaco(0, 0, j * 4 + i * 2 + k, [v(i, j), v(i + 1, j), v(i, j + 1), v(i + 1, j + 1)], k, B, rgb("#7cc0ff"), 0.34);
    /* viga: do alto para o pé */
    function g(i, j) { return [2 * A * j / 6 + i * A / 2, H * (1 - j / 6)]; }
    for (j = 0; j < 6; j++) for (i = 0; i < 2; i++) for (k = 0; k < 2; k++) pedaco(1, 0, j * 4 + i * 2 + k, [g(i, j + 1), g(i + 1, j + 1), g(i, j), g(i + 1, j)], k, B + SALTO, noDegrade(VIGA, (j + 0.5) / 6), 0.95);
    /* pilar branco: 5 cubos, cada um com a sua fase do BIM. A viga corta o pilar em diagonal até meia altura: o 1º cubo é uma cunha
       (1 fatia), o do meio tem a quina do corte (3) e os outros são inteiros (2) */
    var M = 2.6, C = [[[[3, 0], [3, 0], [2.6, 1], [3, 1]]], [[[2.6, 1], [M + 0.2, 1], [2.2, 2], [M, 2]], [[M + 0.2, 1], [3, 1], [M, 2], [3, 2]]],
      [[[2.2, 2], [M, 2], [2, 2.5], [M, 2.5]], [[2, 2.5], [M, 2.5], [2, 3], [M, 3]], [[M, 2], [3, 2], [M, 3], [3, 3]]],
      [[[2, 3], [M, 3], [2, 4], [M, 4]], [[M, 3], [3, 3], [M, 4], [3, 4]]], [[[2, 4], [M, 4], [2, 5], [M, 5]], [[M, 4], [3, 4], [M, 5], [3, 5]]]];
    function marca(q) { return [q[0] * A, q[1] * H / 5]; }
    for (j = 0; j < 5; j++) for (i = 0; i < C[j].length; i++) for (k = 0; k < 2; k++) { c = C[j][i]; pedaco(2, j, i * 2 + k, [marca(c[0]), marca(c[1]), marca(c[2]), marca(c[3])], k, B, rgb("#eef4fc"), 0.95); }
    return out;
  }
  var _blocos = null;
  function blocos() {
    if (_blocos) return _blocos;
    var n = CUBO.n, cel = CUBO.lado / n, o = [], alvos = pedacosDoN(), grupos = [[], [], []], i, j, k, m, b, q, vez = 0;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) for (k = 0; k < n; k++) {
      m = o.length;
      /* as cores correm em diagonal: amarelo no alto da esquerda, verde no meio, azul embaixo à direita */
      q = 0.06 + 0.60 * (1 - j / (n - 1)) + 0.30 * i / (n - 1) + 0.08 * (1 - k / (n - 1)) + (sorte(m, 1) - 0.5) * 0.16;
      o.push({ m: m, i: i, j: j, k: k, r: cel * (1 - CUBO.folga) / 2, cor: noDegrade(VIGA, q), solto: null,
        casa: [(i + 0.5) * cel - CUBO.lado / 2, CHAO + (j + 0.5) * cel, (k + 0.5) * cel - CUBO.lado / 2], c: null, atraso: sorte(m, 2) });
    }
    for (i = 0; i < SOLTOS.length; i++) { q = SOLTOS[i]; o[(q[0] * n + q[1]) * n + q[2]].solto = [q[3] * cel, q[4] * cel, q[5] * cel]; }
    /* quem vai para onde: a esquerda do cubo vira o vidro, o meio vira a viga e a direita o pilar branco (ninguém cruza o N inteiro) */
    for (i = 0; i < o.length; i++) grupos[i < 20 ? 0 : (i < 44 ? 1 : 2)].push(o[i]);
    grupos[0].sort(debaixo); grupos[1].sort(decima); grupos[2].sort(debaixo);
    for (i = 0; i < 3; i++) for (j = 0; j < grupos[i].length; j++) { b = grupos[i][j]; b.vez = vez; b.alvo = alvos[vez]; vez++; }
    for (i = 0; i < o.length; i++) {
      b = o[i]; b.c = b.solto ? [b.casa[0] + b.solto[0], b.casa[1] + b.solto[1], b.casa[2] + b.solto[2]] : b.casa;
      q = [0, 0, 0]; for (j = 0; j < 8; j++) for (k = 0; k < 3; k++) q[k] += b.alvo.p[j][k] / 8;
      b.fim = q; b.forma = []; for (j = 0; j < 8; j++) b.forma.push([b.alvo.p[j][0] - q[0], b.alvo.p[j][1] - q[1], b.alvo.p[j][2] - q[2]]);
      b.eixo = unit([sorte(i, 3) - 0.5, sorte(i, 4) * 0.8 + 0.3, sorte(i, 5) - 0.5]);
      b.de = unit([b.casa[0] + (sorte(i, 6) - 0.5) * 0.5, Math.max(0.05, b.casa[1] + 0.25 + (sorte(i, 7) - 0.3) * 0.6), b.casa[2] + (sorte(i, 8) - 0.5) * 0.5]);
      b.tomba = (sorte(i, 9) - 0.5) * 1.3;
    }
    return (_blocos = o);
  }
  function debaixo(a, b) { return a.j - b.j || a.i - b.i || a.k - b.k; }
  function decima(a, b) { return b.j - a.j || a.i - b.i || a.k - b.k; }

  /* ONDE está um cubinho e com que forma. `m` = montagem (0 = cubo, 1 = N), `ent` = chegada (0 = espalhados, 1 = cubo pronto).
     A montagem tem três tempos que se encavalam: o cubo se abre; cada um, na sua vez, voa em arco dando uma volta em torno de si; e o
     desenho final do logo assume (ver `figura`). ⚠ A altura é medida do TAMPO, não do meio do cubo: abrindo pelo meio, a fila de
     baixo entrava na base e aparecia pintada por cima dela. */
  function pose(b, m, ent) {
    var abre = freia(m / 0.18), voo = suave((m - parte(b)) / VOO), ang = 0.9 * m, cg = Math.cos(ang), sg = Math.sin(ang);
    var x = b.c[0] * (1 + 0.42 * abre), z = b.c[2] * (1 + 0.42 * abre), p = [x * cg + z * sg, CHAO + (b.c[1] - CHAO) * (1 + 0.16 * abre) + 0.07 * abre, z * cg - x * sg];
    var esc = 1 - 0.24 * abre, a = abre * (1 - voo) * b.tomba + 2 * Math.PI * voo, alfa = 0.93, e, i, q, s, v = [];
    if (ent < 1) {
      e = encaixa((ent - 0.45 * b.atraso) / 0.55);
      p = [p[0] + b.de[0] * (1 - e), p[1] + b.de[1] * (1 - e), p[2] + b.de[2] * (1 - e)];
      esc *= Math.max(0.05, Math.min(1, 0.35 + 0.65 * e)); a += (1 - e) * 2.4; alfa *= suave(e * 1.6 + 0.12);
      if (ent <= 0) alfa = 0;
    }
    p = [p[0] + (b.fim[0] - p[0]) * voo, p[1] + (b.fim[1] - p[1]) * voo + Math.sin(Math.PI * voo) * 0.16, p[2] + (b.fim[2] - p[2]) * voo];
    s = b.r * esc;
    for (i = 0; i < 8; i++) {
      q = mistura([i & 1 ? s : -s, i & 2 ? s : -s, i & 4 ? s : -s], b.forma[i], voo);
      if (a) q = gira(q, b.eixo, a);
      v.push([p[0] + q[0], p[1] + q[1], p[2] + q[2]]);
    }
    return { b: b, c: p, v: v, voo: voo, cor: mistura(b.cor, b.alvo.cor, voo), a: alfa + (b.alvo.a - alfa) * suave(voo * 2 - 1) };
  }

  /* as 6 faces de um pedaço de 8 cantos, na volta anti-horária de quem olha de fora */
  var FACES8 = [[1, 3, 7, 5], [0, 4, 6, 2], [2, 6, 7, 3], [0, 1, 5, 4], [4, 5, 7, 6], [0, 2, 3, 1]];
  var LADO8 = { 0: "direita", 1: "esquerda", 4: "frontal", 5: "posterior" };
  var LUZ = unit([-0.42, 0.78, 0.46]);        /* anda com quem olha: de qualquer lado há topo claro, um lado médio e um escuro */
  function cubinhos(L, forca, m, ent) {
    var v = L.v, r = v.r, bs = blocos(), ps = [], tarde = [], i, j, k, q, f, a, b, c, d, n, luz, cor, lisa = m <= 0, face = CUBO.lado / 2 - CUBO.lado / CUBO.n * CUBO.folga / 2;
    /* cubo parado: a palavra BIM é uma só, por cima dos cubinhos da face; quem está solto NA FRENTE dela é pintado depois */
    function naFrente(x) { for (var k in LADO8) { var n = FACES[LADO8[k]].n; if (frente(v, n) > 1e-6 && n[0] * x.c[0] + n[2] * x.c[2] > face - 0.02) return true; } return false; }
    for (i = 0; i < bs.length; i++) {
      q = pose(bs[i], m, ent); q.z = r[6] * q.c[0] + r[7] * q.c[1] + r[8] * q.c[2];
      if (lisa && bs[i].solto && naFrente(q)) tarde.push(q); else ps.push(q);
    }
    function longe(x, y) { return x.z - y.z || x.b.m - y.b.m; }
    ps.sort(longe); tarde.sort(longe);
    if (lisa) ps = ps.concat([null], tarde);
    else if (L.fases) {
      /* o nome entra na fila logo depois do último pedaço do cubo dele, e antes do que passa na frente. ⚠ Pela profundidade da própria
         face não serve: vista de quina, metade do cubo era pintada depois do nome e sobrava só o D */
      var perto = [-9, -9, -9, -9, -9];
      for (i = 0; i < bs.length; i++) if (bs[i].alvo.peca === 2) { q = bs[i].fim; perto[bs[i].alvo.cubo] = Math.max(perto[bs[i].alvo.cubo], r[6] * q[0] + r[7] * q[1] + r[8] * q[2]); }
      ps = ps.concat(nomesDasFases(L).map(function (o) { o.z = perto[o.cubo] + 1e-4; return o; })).sort(function (x, y) { return x.z - y.z; });
    }
    for (i = 0; i < ps.length; i++) {
      q = ps[i];
      if (!q) { palavra(L, forca, ent, face); continue; }
      if (q.t) { q.a *= forca; L.l.push(q); continue; }
      if (q.a * forca < 0.01) continue;
      for (j = 0; j < 6; j++) {
        f = FACES8[j]; a = q.v[f[0]]; b = q.v[f[1]]; c = q.v[f[2]]; d = q.v[f[3]];
        n = [(c[1] - a[1]) * (d[2] - b[2]) - (c[2] - a[2]) * (d[1] - b[1]), (c[2] - a[2]) * (d[0] - b[0]) - (c[0] - a[0]) * (d[2] - b[2]), (c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0])];
        if (r[6] * n[0] + r[7] * n[1] + r[8] * n[2] <= 1e-9) continue;
        n = unit(n); luz = 0; for (k = 0; k < 3; k++) luz += (r[3 * k] * n[0] + r[3 * k + 1] * n[1] + r[3 * k + 2] * n[2]) * LUZ[k];
        cor = luz > 0.45 ? mistura(q.cor, [255, 255, 255], (luz - 0.45) * 0.62) : mistura(q.cor, [10, 34, 78], (0.45 - luz) * 0.46);
        L.l.push({ t: "poli", id: "bloco", p: [proj(v, a), proj(v, b), proj(v, c), proj(v, d)], cor: css(cor), a: q.a * forca, tr: css(mistura(cor, [255, 255, 255], 0.55)), la: 0.7, ta: 0.75 * q.a * forca * (1 - 0.6 * q.voo) });
        if (!lisa && forca > 0.9 && LADO8[j]) letra(L, q, j, m, ent, face);
      }
    }
  }
  /* o BIM deitado numa face do cubo: matriz do texto, com o centro levado por `d` (o quanto o cubinho já andou) */
  function bimNaFace(L, lado, face, d) {
    var F = FACES[lado], a = dir2(L.v, F.u), w = dir2(L.v, F.v), h = L.v.h, c = proj(L.v, [F.n[0] * face + d[0], CHAO + CUBO.lado / 2 + d[1], F.n[2] * face + d[2]]);
    return [a[0] / h, a[1] / h, -w[0] / h * CUBO.alta, -w[1] / h * CUBO.alta, c[0], c[1]];
  }
  function palavra(L, forca, ent, face) {
    var al = suave((ent - 0.70) / 0.30) * forca, k, f; if (al < 0.02) return;
    for (k in LADO8) {
      f = frente(L.v, FACES[LADO8[k]].n); if (f <= 0.02) continue;
      L.l.push({ t: "texto", id: "bim-" + LADO8[k], s: "BIM", m: bimNaFace(L, LADO8[k], face, [0, 0, 0]), px: L.v.h * CORPO.bim, cor: "#ffffff", a: al * some(f, 0.05, 0.22), halo: "rgba(10,38,84,.55)", lh: 1.6 });
    }
  }
  /* ao se partir, cada cubinho leva o pedaço da letra que estava pintado nele (o texto inteiro, recortado na face dele) */
  function letra(L, q, j, m, ent, face) {
    var lado = LADO8[j], n = FACES[lado].n, b = q.b, f = FACES8[j], al = (1 - suave(m / 0.13)) * suave((ent - 0.70) / 0.30);
    if (al < 0.02 || Math.abs(n[0] * b.casa[0] + n[2] * b.casa[2] + b.r - face) > 1e-6) return;
    L.l.push({ t: "letras", id: "bim-" + lado, s: "BIM", p: [proj(L.v, q.v[f[0]]), proj(L.v, q.v[f[1]]), proj(L.v, q.v[f[2]]), proj(L.v, q.v[f[3]])],
      m: bimNaFace(L, lado, face, [q.c[0] - b.casa[0], q.c[1] - b.casa[1], q.c[2] - b.casa[2]]), px: L.v.h * CORPO.bim, cor: "#ffffff", a: al });
  }
  /* o que está em pé na base: o cubo (montagem 0), a passagem ou o logo pronto (1). No fim o desenho exato do logo entra por cima dos
     pedaços ANTES de eles sumirem: trocando um pelo outro, a viga piscava transparente */
  function figura(L, forca, op) {
    var m = op.montagem == null ? 1 : op.montagem, ent = op.entrada == null ? 1 : op.entrada, chega;
    if (m < 1) {
      cubinhos(L, forca * (1 - suave((m - 0.95) / 0.05)), m, ent);
      chega = suave((m - 0.905) / 0.07); if (chega < 0.01) return;
      forca *= chega;
    }
    logo(L, forca);
  }

  /* ---------- QUANDO o cubo aparece e quando ele se desmonta ----------
     espera (3D escondido) → chega (os cubinhos se juntam) → cubo (parado) → monta (vira o N) → logo (parado, até o 3D ser reaberto).
     Quem chama passa a hora em ms; nada aqui lê relógio nem tela.
     ⚠ Só o giro PEDIDO monta o N. Ao abrir a obra o programa também mexe na câmera (enquadrar, voltar à vista salva) e a pessoa
     encontrava o N já montado sem ter visto o cubo: giro sem gesto nenhum só atualiza o repouso. Exceção: giro contínuo por mais tempo
     que um voo de câmera (controle de videogame, giro automático). Mover e aproximar não giram, então não contam. */
  var GRAU3 = Math.cos(3 * Math.PI / 180);
  function Cena() { this.fase = "espera"; this.t = 0; this.ult = 0; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.ini = 0; this.vez = -1e9; }
  Cena.prototype.entrar = function (agora) { this.fase = "chega"; this.t = 0; this.ult = agora; this.rep = null; this.ges = -1e9; this.preso = false; this.pede = false; this.vez = -1e9; };
  Cena.prototype.sair = function () { this.fase = "espera"; };
  Cena.prototype.gesto = function (agora, preso) { this.ges = agora; this.preso = !!preso; };
  /* a vista mudou (r = as 9 da rotação). true = começou a montar */
  Cena.prototype.girou = function (r, agora) {
    if (this.fase !== "cubo" && this.fase !== "chega") return false;
    if (!this.rep) { this.rep = r.slice(0); this.vez = agora; this.ini = agora; return false; }
    var c = 0, i; for (i = 0; i < 9; i++) c += this.rep[i] * r[i];
    if (agora - this.vez > 250) this.ini = agora;              /* parou e recomeçou: outro movimento */
    this.vez = agora;
    var pediu = this.preso || agora - this.ges < TEMPO.gesto || agora - this.ini > TEMPO.sozinho;
    if (!pediu) { if (agora - this.ini < 1) this.rep = r.slice(0); return false; }
    if ((c - 1) / 2 > GRAU3) return false;
    if (this.fase === "chega") { this.pede = true; return false; }          /* primeiro termina de chegar */
    this.fase = "monta"; this.t = 0; this.ult = agora; return true;
  };
  /* o que desenhar agora. ⚠ O relógio anda no máximo TEMPO.quadro por quadro: com o 3D ainda carregando, a página trava uns segundos e
     a chegada inteira passava sem ninguém ver */
  Cena.prototype.quadro = function (agora) {
    var d = Math.max(0, Math.min(TEMPO.quadro, agora - this.ult)), o = { montagem: 1, entrada: 1, brilho: 0, anima: false }; this.ult = agora;
    if (this.fase === "espera") { o.montagem = 0; o.entrada = 0; return o; }
    if (this.fase === "logo") return o;
    if (this.fase === "cubo") { o.montagem = 0; return o; }
    this.t += d;
    if (this.fase === "chega") {
      if (this.t < TEMPO.chega) { o.montagem = 0; o.entrada = this.t / TEMPO.chega; o.anima = true; return o; }
      o.montagem = 0;
      if (this.pede) { this.pede = false; this.fase = "monta"; this.t = 0; o.anima = true; } else this.fase = "cubo";
      return o;
    }
    if (this.t >= TEMPO.monta + TEMPO.brilho) { this.fase = "logo"; return o; }
    o.anima = true; o.montagem = Math.min(1, this.t / TEMPO.monta); o.brilho = Math.max(0, (this.t - 0.94 * TEMPO.monta) / (0.06 * TEMPO.monta + TEMPO.brilho));
    return o;
  };

  /* para que lado fica quem olha, visto de cima: 0 = frente, 1 = direita, 2 = fundos, 3 = esquerda. É ele que mantém o nome
     BASE em pé para quem olha de baixo. ⚠ Com 7° de folga na troca: sem ela, girando devagar em cima dos 45° o nome ficava
     pulando de lado. */
  function quadrante(r, antes) {
    var s = r[7] >= 0 ? 1 : -1, fx = -r[6] + s * r[3], fz = -r[8] + s * r[5];
    var az = Math.atan2(-fx, -fz) * 180 / Math.PI;      /* 0 = de frente, 90 = da direita */
    if (antes != null && Math.abs(((az - antes * 90) % 360 + 540) % 360 - 180) <= 52) return antes;
    return ((Math.round(az / 90 - 0.02) % 4) + 4) % 4;
  }
  var DIREITA_DO_QUADRANTE = [[1, 0, 0], [0, 0, -1], [-1, 0, 0], [0, 0, 1]];
  var LONGE_DO_QUADRANTE = [[0, 0, -1], [-1, 0, 0], [0, 0, 1], [1, 0, 0]];

  function soma(p, a, d, b, e) { return [p[0] + a[0] * d + (b ? b[0] * e : 0), p[1] + a[1] * d + (b ? b[1] * e : 0), p[2] + a[2] * d + (b ? b[2] * e : 0)]; }
  /* texto DEITADO na face: a matriz leva 1 px do texto para o plano da face (u = direita, w = cima) */
  function texto(L, id, t, centro, u, w, px, cor, alfa, halo) {
    var c = proj(L.v, centro), a = dir2(L.v, u), b = dir2(L.v, w), h = L.v.h;
    L.l.push({ t: "texto", id: id, s: t, m: [a[0] / h, a[1] / h, -b[0] / h, -b[1] / h, c[0], c[1]], px: px, cor: cor, a: alfa, halo: halo || "" });
  }
  function some(f, de, ate) { return Math.max(0, Math.min(1, (f - de) / (ate - de))); }

  /* ---------- as zonas de clique (3 × 3 em cada face: face, quina e canto) ----------
     Devolve a DIREÇÃO de onde olhar. ⚠ O nome mora na faixa de baixo de cada lado, que é zona de QUINA (lado + base): sem esta
     troca, clicar na palavra FRENTE levava a vista para debaixo do prédio. */
  var FAIXA = 0.56;                       /* onde a zona do meio termina: 22% · 56% · 22% da face */
  function alvo(face, i, j) {
    var F = FACES[face]; if (!F) return null;
    if (LADOS.indexOf(face) >= 0 && i === 0 && j === -1) j = 0;
    return [F.n[0] + F.u[0] * i + F.v[0] * j, F.n[1] + F.u[1] * i + F.v[1] * j, F.n[2] + F.u[2] * i + F.v[2] * j];
  }
  /* os pedaços de face que mostram um alvo: a face inteira, ou a faixa/canto em cada face que encosta nele */
  function pedacos(a) {
    var out = [], k, F, d, i, j, n = Math.abs(a[0]) + Math.abs(a[1]) + Math.abs(a[2]);
    function faixa(s) { return s > 0.5 ? [FAIXA, 1] : (s < -0.5 ? [-1, -FAIXA] : [-FAIXA, FAIXA]); }
    for (k in FACES) {
      F = FACES[k]; d = F.n[0] * a[0] + F.n[1] * a[1] + F.n[2] * a[2]; if (d < 0.5) continue;
      i = n < 1.5 ? [-1, 1] : faixa(F.u[0] * a[0] + F.u[1] * a[1] + F.u[2] * a[2]);
      j = n < 1.5 ? [-1, 1] : faixa(F.v[0] * a[0] + F.v[1] * a[1] + F.v[2] * a[2]);
      out.push({ face: k, n: F.n, p: [soma(F.n, F.u, i[0], F.v, j[0]), soma(F.n, F.u, i[1], F.v, j[0]), soma(F.n, F.u, i[1], F.v, j[1]), soma(F.n, F.u, i[0], F.v, j[1])] });
    }
    return out;
  }

  /* onde fica a plaquinha TOPO (px da moldura): sempre em pé, no meio, logo acima do ponto mais alto do logo NA TELA — de frente
     fica sobre os pilares, de cima fica sobre o tampo, e nunca em cima do N. a = 0 quando se olha de baixo. `m` = montagem: com o
     cubo em pé é o alto dele que conta */
  function placaTopo(v, m) {
    var y = 1e9, yc = 1e9, i, q = CUBO.lado / 2, c = [[0, 0], [3 * A, 0], [0, B + SALTO], [3 * A, B + SALTO]];
    for (i = 0; i < 4; i++) {
      y = Math.min(y, proj(v, P(c[i][0], H, c[i][1]))[1]);
      yc = Math.min(yc, proj(v, [i & 1 ? q : -q, CHAO + CUBO.lado, i & 2 ? q : -q])[1]);
    }
    if (m != null && m < 1) y = yc + (y - yc) * suave((m - 0.1) / 0.8);
    return { x: v.cx, y: y - 9.5, a: some(v.r[7], -0.16, -0.02) };
  }

  /* TUDO, na ordem de pintura. `op`: {quadrante: o de antes, alvo: direção sob o mouse, px: corpo da letra, montagem/entrada/brilho:
     o momento da abertura (Cena.quadro); sem eles sai o logo pronto; nomes: o que escrever nos lados da base (a tela inicial põe a marca)} */
  function lista(v, op) {
    op = op || {};
    var L = new Lista(v), deCima = v.r[7] > 0, q = quadrante(v.r, op.quadrante), px = op.px || v.h * CORPO.base, al = op.alvo;
    function canto(F, a, y) { return [F.n[0] + F.u[0] * a, y, F.n[2] + F.u[2] * a]; }
    function eAlvo(n) { return !!al && Math.abs(al[0] - n[0]) + Math.abs(al[1] - n[1]) + Math.abs(al[2] - n[2]) < 1e-6; }

    /* a base (maciça): tampo com a malha do piso e o reflexo do logo, e os quatro lados com o nome */
    function base() {
      var pp = [[-1, CHAO, -1], [1, CHAO, -1], [1, CHAO, 1], [-1, CHAO, 1]], t, k, f, n;
      if (deCima) {
        L.poli("tampo", pp, Y, { gr: L.grad([0, CHAO, -1], [0, CHAO, 1], X, eAlvo(Y) ? [[0, "#1d5596"], [1, "#2a6db8"]] : [[0, "#12305b"], [1, "#1a4475"]]), a: 1 });
        for (t = -2; t <= 2; t++) {
          L.linha("malha", [[t * 0.4, CHAO, -1], [t * 0.4, CHAO, 1]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
          L.linha("malha", [[-1, CHAO, t * 0.4], [1, CHAO, t * 0.4]], { tr: "#5f9bdc", la: 0.6, ta: 0.34 });
        }
        var rec = []; for (t = 0; t < 4; t++) rec.push(proj(v, pp[t]));
        L.l.push({ t: "recorte", p: rec });
        var L2 = new Lista(espelhada(v)); figura(L2, 0.24, op);
        for (t = 0; t < L2.l.length; t++) { L2.l[t].id = "reflexo-" + L2.l[t].id; L.l.push(L2.l[t]); }
        L.l.push({ t: "fim-recorte" });
      }
      for (t = 0; t < 4; t++) {
        k = LADOS[t]; f = FACES[k]; n = frente(v, f.n);
        if (!L.poli("base-" + k, [canto(f, -1, -1), canto(f, 1, -1), canto(f, 1, CHAO), canto(f, -1, CHAO)], f.n,
          { gr: L.grad(canto(f, -1, CHAO), canto(f, -1, -1), f.u, eAlvo(f.n) ? [[0, "#2f7fdc"], [1, "#1b57a3"]] : [[0, "#173c6d"], [1, "#0b1f3d"]]), a: 1 })) continue;
        texto(L, "nome-" + k, (op.nomes || NOMES)[k], [f.n[0], (CHAO - 1) / 2, f.n[2]], f.u, f.v, px, "#ffffff", some(n, 0.14, 0.34));
      }
      if (!deCima) {
        L.poli("fundo", [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [-1, -1, -1]], Y_, { cor: eAlvo(Y_) ? "#1f61b0" : "#123059", a: 1 });
        texto(L, "nome-inferior", NOMES.inferior, [0, -1, 0], DIREITA_DO_QUADRANTE[q], [-LONGE_DO_QUADRANTE[q][0], 0, -LONGE_DO_QUADRANTE[q][2]], px * 1.26, "#ffffff", some(-v.r[7], 0.14, 0.34));
      }
      /* as quinas da base: contorno firme; a quina entre duas faces à vista, suave */
      function quina(p1, p2, n1, n2) {
        var s = (frente(v, n1) > 1e-6 ? 1 : 0) + (frente(v, n2) > 1e-6 ? 1 : 0);
        if (s) L.linha(s === 1 ? "contorno" : "quina", [p1, p2], s === 1 ? { tr: "#a9d4ff", la: 1.1, ta: 0.9 } : { tr: "#8dbdf0", la: 0.8, ta: 0.55 });
      }
      for (t = 0; t < 4; t++) {
        f = FACES[LADOS[t]];
        quina(canto(f, 1, -1), canto(f, 1, CHAO), f.n, FACES[LADOS[(t + 1) % 4]].n);
        quina(canto(f, -1, CHAO), canto(f, 1, CHAO), f.n, Y);
        quina(canto(f, -1, -1), canto(f, 1, -1), f.n, Y_);
      }
    }
    L.brilho = op.brilho || 0; L.quad = op.quadrante;
    L.fases = function (i) { return op.montagem == null || op.montagem >= 1 ? 1 : nomeEntrou(op.montagem, i); };
    if (deCima) { base(); figura(L, 1, op); } else { figura(L, 1, op); base(); }

    /* a zona sob o mouse aparece como uma placa de vidro, em todas as faces que encostam nela (clara: os nomes 3D a 7D ficam atrás) */
    if (al) {
      var ps = pedacos(al), umaSo = Math.abs(al[0]) + Math.abs(al[1]) + Math.abs(al[2]) < 1.5, j;
      for (j = 0; j < ps.length; j++) L.poli("realce", ps[j].p, ps[j].n, { cor: "#6db4ff", a: umaSo ? 0.14 : 0.24, por: "#1c5590", tr: "#d8edff", la: 1, ta: 0.9 });
    }
    L.l.quadrante = q;
    L.l.topo = placaTopo(v, op.montagem);
    return L.l;
  }

  /* ---------- a lista vira tinta ---------- */
  function caminho(c, p, fecha) { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); if (fecha) c.closePath(); }
  function tinta(c, o) {
    if (!o.gr) return o.cor || "";
    var g = o.gr.g, s = o.gr.s, d = Math.abs(g[2] - g[0]) + Math.abs(g[3] - g[1]);
    if (d < 0.5) return s[Math.floor(s.length / 2)][1];
    var gr = c.createLinearGradient(g[0], g[1], g[2], g[3]);
    for (var i = 0; i < s.length; i++) gr.addColorStop(s[i][0], s[i][1]);
    return gr;
  }
  function desenhar(c, l, op) {
    op = op || {};
    var esc = op.escala || 1, i, o;
    c.setTransform(esc, 0, 0, esc, 0, 0);
    if (op.w) c.clearRect(0, 0, op.w, op.h);
    c.lineJoin = "round"; c.lineCap = "round";
    for (i = 0; i < l.length; i++) {
      o = l[i];
      if (o.t === "recorte") { c.save(); caminho(c, o.p, true); c.clip(); continue; }
      if (o.t === "fim-recorte") { c.restore(); continue; }
      if (o.t === "poli") {
        caminho(c, o.p, true); c.globalAlpha = o.a; c.fillStyle = tinta(c, o); c.fill();
        if (o.gr && o.a > 0.9) { c.strokeStyle = c.fillStyle; c.lineWidth = 0.5; c.stroke(); }     /* fecha a costura entre faces vizinhas */
        if (o.luz) { c.globalAlpha = o.luz; c.fillStyle = "#ffffff"; c.fill(); }
        if (o.por) { c.globalAlpha = o.ta * 0.55; c.strokeStyle = o.por; c.lineWidth = o.la + 1.3; c.stroke(); }
        if (o.tr) { c.globalAlpha = o.ta; c.strokeStyle = o.tr; c.lineWidth = o.la; c.stroke(); }
      } else if (o.t === "linha") {
        if (o.por) { caminho(c, o.p, false); c.globalAlpha = o.ta * 0.55; c.strokeStyle = o.por; c.lineWidth = o.la + 1.3; c.stroke(); }
        caminho(c, o.p, false); c.globalAlpha = o.ta; c.strokeStyle = o.tr; c.lineWidth = o.la; c.stroke();
      } else if (o.t === "texto" && o.a > 0.01) {
        c.save();
        c.transform(o.m[0], o.m[1], o.m[2], o.m[3], o.m[4], o.m[5]);
        c.globalAlpha = o.a; c.font = "700 " + o.px + "px Arial, 'Segoe UI', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        if (o.halo) { c.strokeStyle = o.halo; c.lineWidth = o.lh || 3; c.strokeText(o.s, 0, 0.5); }
        c.fillStyle = o.cor; c.fillText(o.s, 0, 0.5);
        c.restore();
      } else if (o.t === "letras") {
        c.save(); caminho(c, o.p, true); c.clip();
        c.transform(o.m[0], o.m[1], o.m[2], o.m[3], o.m[4], o.m[5]);
        c.globalAlpha = o.a; c.font = "700 " + o.px + "px Arial, 'Segoe UI', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillStyle = o.cor; c.fillText(o.s, 0, 0.5);
        c.restore();
      }
    }
    c.globalAlpha = 1;
  }

  var BimCuboLogo = {
    NOMES: NOMES, FASES: FASES, faseEm: faseEm, FACES: FACES, CHAO: CHAO, ALTO: ALTO, TELA: TELA,
    MEDIDAS: { A: A, B: B, H: H, SALTO: SALTO, K: K },
    CUBO: CUBO, TEMPO: TEMPO, SOLTOS: SOLTOS, blocos: blocos, pose: pose, Cena: Cena,
    vista: vista, lista: lista, desenhar: desenhar, quadrante: quadrante, placaTopo: placaTopo, alvo: alvo, pedacos: pedacos, projetar: proj, frente: frente
  };
  global.BimCuboLogo = BimCuboLogo;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCuboLogo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
