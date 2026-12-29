/* =====================================================================
 * elefamiliasgeo.js — GEOMETRIA das famílias elétricas v2 (lote L2a, 06/11/2026)
 *
 * Pedido do Rogério: família "igualzinha ao produto real" — volumetria de produto de loja, não bloco. Aqui ficam só as FORMAS
 * (o motor puro, ES5, sem DOM): tampa da octogonal, caixa de piso, dispositivos DIN (a caixa de luz, a placa e o pente têm malha própria em js/elefotocaixa.js e js/elefotoplaca.js)
 * (disjuntor, DR, DPS, trilho, barramento de neutro/terra) e o quadro montado. Os NÚMEROS (cotas, fonte, nível) não estão
 * aqui: vêm de js/elecatalogodados.js e chegam como parâmetros de cada função, em METROS. js/elefamilias.js define as famílias
 * (parâmetros, tipos do catálogo, conectores) e chama estas formas.
 *
 * FERRAMENTAS: a cena do js/mobgeo.js (Mob.cena()): caixa, caixaR, cil, cilH, torno, prisma, bandeja. Cada função desenha NA CENA
 * recebida, na origem LOCAL da peça (a família move a peça para a Altura_montagem). Nenhum NaN: toda cota passa por num().
 *
 * ORIGENS (iguais às de js/familiasra.js, para a peça trocar de lugar sem o resto notar):
 *   · caixa de embutir e placa: Z = 0 na face da parede; o corpo da caixa fica ATRÁS (Z < 0) e a boca abre para +Z; Y no centro.
 *   · caixa octogonal e tampa: Y = a face de baixo da laje/forro (a boca abre para baixo); o corpo sobe para dentro da laje.
 *   · dispositivo DIN: Z = 0 no plano de fixação (o fundo do dispositivo, sobre o trilho), a frente em +Z; X e Y no centro.
 *   · quadro: Z = 0 no fundo (a parede), a frente em +Z; Y no centro (o mesmo do ra-quadro-distribuicao).
 *
 * O QUE É INTERPRETAÇÃO (a ficha não diz): a posição dos recortes (knockouts), o ressalto das orelhas, as nervuras, o desenho do
 * manípulo e dos bornes, a cor do botão de teste do DR (amarelo, usual). Cada uma está dita no comentário de onde é usada;
 * a cota que o catálogo traz não é mexida aqui.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require("./" + arq); } catch (e) { return null; } }
    return null;
  }
  var Mob = dep("Mob", "mobgeo.js");
  var MM = 0.001;
  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(x) { return x == null ? "" : String(x); }

  /* nomes de material = chaves do FAM_PBR do js/bim.js (bloco ELÉTRICA V2) */
  var MAT = {
    PVC_AM: "pvc amarelo caixa", PVC_LJ: "pvc laranja reforçado", PVC: "pvc", GALV: "aço galvanizado estampado", BRANCO: "plástico branco", ACRIL: "acrílico translúcido",
    CINZA_DIN: "plástico cinza din", MANIP: "manípulo preto", MANIP_VM: "manípulo vermelho", COBRE: "cobre", LATAO: "latão borne",
    AZUL: "isolação azul", VERDE: "isolação verde-amarela", PRETA: "isolação preta", VERMELHA: "isolação vermelha", BRANCA: "isolação branca", CINZA: "isolação cinza",
    FUME: "policarbonato fumê", ESCURO: "borracha preta", METAL: "metal cromado", BOTAO: "botão de teste amarelo", DPS_OK: "indicador dps verde", QUADRO_METAL: "chapa pintada", QUADRO_PVC: "plástico branco din", DOBRADICA: "aço galvanizado"
  };

  /* ------------------------------------------------------------ PEQUENAS FERRAMENTAS */
  /* caixa CENTRADA nos três eixos (a caixa do Mob tem a base em y) */
  function box(c, mat, cx, cy, cz, dx, dy, dz) { c.caixa(mat, cx, cy - dy / 2, cz, dx, dy, dz); }
  /* disco chato centrado, com o eixo em x, y ou z */
  function disco(c, mat, x, y, z, r, esp, eixo, seg) {
    if (eixo === "y") c.cil(mat, x, y - esp / 2, z, r, esp, { seg: seg || 16 });
    else c.cilH(mat, x, y, z, r, esp, eixo, { seg: seg || 16 });
  }
  /* TAMPÃO PRÉ-CORTADO (knockout) na face de uma caixa: um anel escuro (a ranhura do tampão) e o disco do material por cima, 0,5 mm
     saliente. (x,y,z) = centro na superfície; eixo = normal da face; s = +1/−1 o lado para fora. */
  function ko(c, mat, x, y, z, r, eixo, s) {
    var o = { x: x, y: y, z: z }, o2 = { x: x, y: y, z: z };
    o[eixo] += s * 0.00025; o2[eixo] += s * 0.0005;
    disco(c, MAT.ESCURO, o.x, o.y, o.z, r + 0.0009, 0.0005, eixo, 18);
    disco(c, mat, o2.x, o2.y, o2.z, r, 0.001, eixo, 18);
  }

  /* ============================================================ CAIXA RETANGULAR (4x2 / 4x4), PVC ou metálica
   * p: { W, H (corpo, sem as orelhas), D, t (parede), yc, orelha (quanto a orelha passa do corpo, 0 = sem), furoV, furoH (distância
   *      entre os furos das orelhas; 0 = não tem), metal, dn (DN do eletroduto: o tampão tem DN + 2 mm), kind "4x2" | "4x4", mat, matInt }
   * O CORPO É OCO: casca de parede t com a cavidade aberta para +Z (Mob.bandeja) — de frente se vê o fundo e os tampões de dentro.
   * INTERPRETAÇÃO (a ficha Tigre só dá A, B, C, F e F1): o corpo é o retângulo nominal 4″×2″ / 4″×4″ e a orelha é a aba da boca que
   * passa dele; o furo da orelha é o furo do parafuso da espelho, num pino (boss) dentro do corpo, na distância F do catálogo. */
  function caixaRet(c, p) {
    var W = p.W, H = p.H, D = p.D, t = p.t, yc = p.yc, metal = !!p.metal, mat = p.mat, matI = p.matInt || p.mat;
    var rc = metal ? 0.0015 : 0.003;
    var ext = Mob.contornoRR(W, H, rc, 3), inte = Mob.contornoRR(W - 2 * t, H - 2 * t, Math.max(0.0003, rc - t * 0.5), 3);
    c.bandeja(mat, matI, 0, yc, -D, ext, inte, D, t, { rotX: 90 });
    var furos = [], fv = num(p.furoV, 0), fh = num(p.furoH, 0), sx, sy;
    if (fv > 0) { if (fh > 0) { for (sx = -1; sx <= 1; sx += 2) for (sy = -1; sy <= 1; sy += 2) furos.push([sx * fh / 2, sy * fv / 2]); } else { furos.push([0, fv / 2]); furos.push([0, -fv / 2]); } }
    /* orelhas: a aba da boca que passa do corpo (só a PVC; a metálica tem a aba para dentro) */
    if (num(p.orelha, 0) > 0.0003) {
      var e = p.orelha, xs = fh > 0 ? [-fh / 2, fh / 2] : [0];
      for (sy = -1; sy <= 1; sy += 2) xs.forEach(function (x) { box(c, mat, x, yc + sy * (H / 2 + e / 2 - 0.0004), -0.0015, 0.014, e + 0.0008, 0.003); });
    }
    /* o furo do parafuso: pino cilíndrico dentro do corpo, ligado à parede por uma nervura, com o furo escuro na ponta */
    furos.forEach(function (f) {
      var sgn = f[1] >= 0 ? 1 : -1, yi = H / 2 - t;
      if (metal) {
        /* aba dobrada para dentro, com o furo roscado */
        var yIn = Math.abs(f[1]) - 0.0055, h2 = yi - yIn;
        if (h2 > 0.0005) box(c, mat, f[0], yc + sgn * (yIn + h2 / 2), -0.006, 0.013, h2, 0.0012);
        disco(c, MAT.ESCURO, f[0], yc + f[1], -0.0053, 0.0017, 0.0006, "z", 12);
      } else {
        c.cilH(mat, f[0], yc + f[1], -0.009, 0.0036, 0.018, "z", { seg: 14 });
        var ya = Math.abs(f[1]) + 0.0036, hr = yi - ya;
        if (hr > 0.0004) box(c, mat, f[0], yc + sgn * (ya + hr / 2), -0.009, 0.006, hr, 0.018);
        disco(c, MAT.ESCURO, f[0], yc + f[1], -0.0004, 0.0017, 0.0009, "z", 12);
      }
    });
    /* nervuras no fundo (PVC): duas barras horizontais por fora, como na caixa Tigre */
    if (!metal) { box(c, mat, 0, yc + H * 0.28, -D - 0.0008, W - 2 * t - 0.004, 0.0016, 0.0016); box(c, mat, 0, yc - H * 0.28, -D - 0.0008, W - 2 * t - 0.004, 0.0016, 0.0016); }
    /* tampões: fundo, laterais, topo e base. Diâmetro = DN + 2 mm (modelagem: o catálogo dá só o tamanho máximo da entrada) */
    var r = (num(p.dn, 25) + 2) / 2 * MM, zf = -D, zi = -D + t, zm = -D / 2;
    /* fundo: 4×2 = um tampão do DN no centro e dois de 1/2″ (DN 20) acima e abaixo, como na ficha; 4×4 = cinco (quatro nos cantos e o do centro) */
    var r20 = Math.min(r, 0.011);
    var fundo = p.kind === "4x4" ? [[0, 0, r], [-0.027, 0.022, r20], [0.027, 0.022, r20], [-0.027, -0.022, r20], [0.027, -0.022, r20]] : [[0, 0, r], [0, 0.0257, r20], [0, -0.0257, r20]];
    fundo.forEach(function (q) { ko(c, mat, q[0], yc + q[1], zf, q[2], "z", -1); ko(c, mat, q[0], yc + q[1], zi, q[2], "z", 1); });
    var lat = p.kind === "4x4" ? [-0.025, 0.025] : [-0.0255, 0.0255];
    [-1, 1].forEach(function (s) { lat.forEach(function (yy) { ko(c, mat, s * W / 2, yc + yy, zm, r, "x", s); ko(c, mat, s * (W / 2 - t), yc + yy, zm, r, "x", -s); }); });
    var topo = p.kind === "4x4" ? [-0.025, 0.025] : [0];
    [-1, 1].forEach(function (s) { topo.forEach(function (xx) { ko(c, mat, xx, yc + s * H / 2, zm, Math.min(r, W / 2 - 0.004), "y", s); ko(c, mat, xx, yc + s * (H / 2 - t), zm, Math.min(r, W / 2 - 0.004), "y", -s); }); });
  }

  /* ============================================================ CAIXA OCTOGONAL (fundo móvel, laje)
   * p: { Dc (corpo), Dt (de ponta a ponta das orelhas; = Dc se não tem), D, t, yc (face de baixo da laje), recuo (do fundo móvel, m),
   *      metal, dn, mat }. PVC: corpo redondo (como no desenho da ficha Tigre); metálica: oito faces. A boca abre para BAIXO. */
  function caixaOct(c, p) {
    var Dc = p.Dc, D = p.D, t = p.t, yc = p.yc, mat = p.mat, ro = Dc / 2, ri = ro - t, metal = !!p.metal, recuo = Math.max(0, Math.min(num(p.recuo, 0), D - 2 * t - 0.01));
    var yFundo = yc + D - recuo - t;   /* face de baixo do fundo móvel */
    if (!metal) {
      c.torno(mat, 0, 0, 0, [[ri, yc], [ro, yc], [ro, yc + D], [ri, yc + D], [ri, yc]], { seg: 36, aberto: true });
      c.cil(mat, 0, yFundo, 0, ri - 0.0003, t, { seg: 36 });
    } else {
      var a = ri, lado = 2 * (a + t) * Math.tan(Math.PI / 8) + 0.0006, k;
      for (k = 0; k < 8; k++) c.grupo(0, 0, 0, k * 45, function (g) { g.caixa(mat, 0, yc, a + t / 2, lado, D, t); });
      c.cil(mat, 0, yFundo, 0, (a - 0.0002) / Math.cos(Math.PI / 8), t, { seg: 8, rotY: -22.5 });
    }
    /* orelhas ao longo de X: aba na boca, com o furo do parafuso escuro */
    var Dt = num(p.Dt, Dc), ext = (Dt - Dc) / 2;
    if (!metal && ext > 0.0004) {
      [-1, 1].forEach(function (s) {
        var larg = ext + 0.002, cx = s * (ro - 0.002 + larg / 2);   /* a ponta da orelha fica em Dt/2: o diâmetro de ponta a ponta é o da ficha */
        box(c, mat, cx, yc + 0.0015, 0, larg, 0.003, 0.012);
        disco(c, MAT.ESCURO, s * (Dt / 2 - 0.0045), yc - 0.0001, 0, 0.0021, 0.0006, "y", 14);
      });
    }
    if (metal) {
      [-1, 1].forEach(function (s) {
        box(c, mat, s * (a - 0.006), yc + D - 0.012, 0, 0.012, 0.0012, 0.012);
        disco(c, MAT.ESCURO, s * (a - 0.006), yc + D - 0.0114, 0, 0.0021, 0.0006, "y", 12);
      });
    }
    /* tampões do fundo móvel: quatro, em losango, nas duas faces; mais seis na lateral (±Z e as diagonais; as orelhas ficam em ±X) */
    var r = (num(p.dn, 25) + 2) / 2 * MM, kk;
    [[0.02, 0], [-0.02, 0], [0, 0.02], [0, -0.02]].forEach(function (q) {
      ko(c, mat, q[0], yFundo, q[1], r, "y", -1);
      ko(c, mat, q[0], yFundo + t, q[1], r, "y", 1);
    });
    var rad = metal ? a + t : ro;
    [0, 180, 45, 135, 225, 315].forEach(function (ang) {
      c.grupo(0, 0, 0, ang, function (g) { ko(g, mat, 0, yc + D * 0.55, rad, Math.min(r, 0.011), "z", 1); });
    });
    void kk;
  }

  /* ============================================================ TAMPA DA OCTOGONAL (de laje, cega ou com o furo do plafon)
   * p: { d (diâmetro), e, yc (face de baixo da laje), furo (diâmetro do furo central, 0 = cega) } — fica logo abaixo da face da laje. */
  function tampaOct(c, p) {
    var R = p.d / 2, e = p.e, y0 = p.yc - e, rh = num(p.furo, 0) / 2, mat = p.mat || MAT.PVC_AM, ch = Math.min(0.0012, e * 0.5);
    if (rh > 0.0005) c.torno(mat, 0, y0, 0, [[rh, e], [rh, 0], [R - ch, 0], [R, ch], [R, e], [rh, e]], { seg: 40, aberto: true });
    else c.torno(mat, 0, y0, 0, [[0, 0], [R - ch, 0], [R, ch], [R, e], [0, e]], { seg: 40 });
    /* os dois parafusos nas orelhas (a tampa cobre a orelha: o parafuso aparece) */
    [-1, 1].forEach(function (s) { disco(c, MAT.METAL, s * (R - 0.0075), y0 - 0.0003, 0, 0.0028, 0.0006, "y", 12); disco(c, MAT.ESCURO, s * (R - 0.0075), y0 - 0.0007, 0, 0.0009, 0.0004, "y", 8); });
  }

  /* ============================================================ PEÇA FEITA DA FICHA DO FABRICANTE, posta na cena com os três detalhes
   * nome = o gerador (js/elefoto.js e vizinhos) · P = as medidas dele · base = o detalhe de PERTO: 0 na peça solta, 1 ou 2 dentro de outra (17 módulos em 0
   * passavam de 60 mil triângulos). Os de longe vão em `lod`.
   * escondida = peça atrás de porta que não deixa ver: de longe ela não se desenha.
   * ⚠ Medida que o gerador recusa vira erro escrito na peça, não caixote no lugar dela. */
  function malhaFoto(c, nome, P, base, escondida) {
    var EFo = dep("EleFoto", "./elefoto.js"); if (!EFo) throw new Error("a malha da peça (js/elefoto.js) não carregou");
    EFo.naCena(c, nome, P, { base: base, escondida: escondida });
  }

  /* ============================================================ DISPOSITIVO DIN (disjuntor, DR, DPS e tampa cega)
   * A forma é a do js/elefotodin.js (perfil, parafuso, tambor, alavanca e gravação da ficha do fabricante), pelo js/elefoto.js.
   * o: { W, Ht (altura total), Dc (corpo), Dt (profundidade total), Hf (altura da face), polos, tipo "disj"|"dr"|"dps"|"cega", In, curva, kA, sens, imax, inom, uc, up,
   *      mp ("vermelho" = a do fabricante, com a marca | "preto"), ligado, claro (DPS claro), nivel, escondida (ver malhaFoto) } */
  function dispDin(c, o) {
    var tp = o.tipo === "dr" ? 1 : o.tipo === "dps" ? 2 : o.tipo === "cega" ? 3 : o.In > 63 ? 4 : 0;
    var P = { tp: tp, n: Math.max(1, o.polos || 1), W: o.W, alt: o.Ht, Dc: o.Dc, Dt: o.Dt, Hf: o.Hf, "in": num(o.In, 0), cv: Math.max(0, " BCD".indexOf(txt(o.curva) || " ")), ka: num(o.kA, 0), lig: o.ligado ? 1 : 0, vm: o.mp === "preto" ? 0 : 1 };
    if (tp === 1) P.sens = num(o.sens, 30); if (tp === 2) { P.claro = o.claro ? 1 : 0; P.imax = num(o.imax, 20); P.inom = num(o.inom, 0); P.uc = num(o.uc, 275); P.up = num(o.up, 0); }
    malhaFoto(c, "ele_din", P, o.nivel, o.escondida);
  }

  /* TRILHO DIN 35 × 7,5 (perfil chapéu), ao longo de X. o: { L, esp, w (35), h (7,5), fendas (false = sem os rasgos, quando fica atrás do espelho) } — Z = 0 na face que encosta no apoio, para +Z.
     ⚠ O fundo do chapéu (com as fendas do parafuso) fica NO APOIO e as duas abas ficam à FRENTE: é nas abas que o dispositivo engata. Até 28/12/2026
     estava ao contrário, com as abas na parede, e no quadro o disjuntor atravessava o topo do chapéu. */
  function trilho(c, o) {
    var L = o.L, e = Math.max(0.0006, o.esp), w = o.w, h = o.h, mat = MAT.GALV, hw = 0.0125, ab = w / 2 - hw, i;
    box(c, mat, 0, 0, e / 2, L, hw * 2 + e, e);                                               /* o fundo, no apoio */
    box(c, mat, 0, -hw, h / 2, L, e, h); box(c, mat, 0, hw, h / 2, L, e, h);                 /* as duas paredes do chapéu */
    box(c, mat, 0, -(hw + ab / 2), h - e / 2, L, ab, e); box(c, mat, 0, hw + ab / 2, h - e / 2, L, ab, e);   /* as abas, na frente */
    if (o.fendas === false) return; var passo = 0.025, nf = Math.floor((L - 0.02) / passo);
    for (i = 0; i <= nf; i++) box(c, MAT.ESCURO, -L / 2 + 0.01 + i * passo, 0, e + 0.0001, 0.015, 0.0062, 0.0003);   /* as fendas de fixação (oblongas, ao longo do trilho) */
  }

  /* BARRAMENTO DE NEUTRO OU TERRA (js/elefotoquadro.js, ficha do kit): barra de latão com os furos do fio e o parafuso de cada um, e o suporte isolante nas pontas,
     azul no neutro e verde no terra. o: { L, B (altura da face furada), C (espessura), D (furos grandes), E (furos pequenos), cor, vert (de pé), nivel, escondida }
     X ao longo do comprimento, parafusos para +Z; Y no centro; Z = 0 no fundo do suporte. */
  function barraNT(c, o) {
    malhaFoto(c, "ele_barra_nt", { L: o.L, B: num(o.B, 0.0096), C: num(o.C, 0.0063), D: num(o.D, 0.0055), E: num(o.E, 0.0033), cor: o.cor === "azul" ? 0 : 1, vert: o.vert ? 1 : 0 }, o.nivel, o.escondida);
  }

  /* ============================================================ QUADRO DE DISTRIBUIÇÃO MONTADO
   * p: { modelo (0 porta em faixa | 1 porta basculante | 2 chapa), L, A (externos, com a moldura), D, df (espessura da frente), sob (quanto a frente passa da caixa),
   *      t, yc, rows, capRow, itens (de EleFamilias.montarQuadro), portaAberta, fume (porta fumê), frente (false = sem espelho e sem porta), manipulo,
   *      barraN, barraT (comprimentos), secao { B, C, D, E } da barra, diagrama (de EleFamilias), pente (nº de fases do barramento pente, 0 = não desenha) }
   * A caixa, a frente e a porta são as do produto (js/elefotoquadro.js); aqui entram o trilho, os dispositivos na ordem de `itens`, a etiqueta de cada um e as barras.
   * ⚠ As posições (fileiras, fundo do dispositivo, barras) vêm de EleFotoQuadro.lugares: conta repetida aqui já deixou o disjuntor fora da janela do espelho. */
  var P17 = 0.0177, PENTE_Z = 0.022;   /* passo do módulo; do fundo do disjuntor ao fundo do pente: o dente entra no borne, que fica atrás da face do dispositivo */
  function medidas(p, parte, ab) { return { mod: p.modelo, W: p.L, H: p.A, D: p.D, df: p.df, sob: p.sob, t: p.t, rows: p.rows, cap: p.capRow, parte: parte, frente: p.frente === false ? 0 : 1, fume: parte && p.fume ? 1 : 0, ab: ab ? 1 : 0 }; }
  /* as ligações deste quadro (js/elequadrofios.js), sem a malha: { q (lugares), b (as barras), r } — o 3D e as chamadas da folha leem daqui */
  function ligacoes(p) {
    var Q = dep("EleFotoQuadro", "./elefotoquadro.js"), X = dep("EleQuadroFios", "./elequadrofios.js"), q, LN = num(p.barraN, 0.077) * 1000, LT = num(p.barraT, 0.077) * 1000, b; if (!Q || !X) return null;
    q = Q.lugares(medidas(p, 0, false)); b = Q.barras(q, LN);
    return { q: q, b: b, r: X.calcular(q, arr(p.itens).filter(function (it) { return q.y[it.fileira] != null; }), p.projeto, { N: LN, T: LT, vert: b.vert, x: b.x, y: b.y, z: b.z }) };
  }
  function quadro(c, p) {
    var Q = dep("EleFotoQuadro", "./elefotoquadro.js"), aberta = !!p.portaAberta, sem = p.frente === false, sc = p.secao || {}; if (!Q) throw new Error("a malha do quadro (js/elefotoquadro.js) não carregou");
    function med(parte, ab) { return medidas(p, parte, ab); }
    var P = med(0, false), q = Q.lugares(P); if (q.aperto) (c.avisos = c.avisos || []).push("A altura de " + Math.round(q.H) + " mm não comporta " + q.rows + " fileiras de dispositivos: aumente a altura do quadro ou diminua as fileiras.");
    var visto = aberta || sem || !!p.fume;   /* atrás da porta que não deixa ver, de longe os dispositivos não se desenham */
    function chapado(g, L) { L.forEach(function (m) { g._add(m.material, m.v, m.f, { aberta: true, volume: 0, lod: [{ v: m.v, f: m.f }, { v: [], f: [] }] }); }); }   /* letra: some de longe */
    c.grupo(0, p.yc, 0, 0, function (g) {
      malhaFoto(g, "ele_quadro", P, 0);
      if (!sem || p.modelo === 2) (p.modelo === 2 ? [0] : q.y).forEach(function (y, k) { portaMovel(g, y, k); });
      q.y.forEach(function (y) { g.grupo(0, y * MM, (q.zd - 2) * MM, 0, function (gt) { trilho(gt, { L: 2 * (q.ct + 7) * MM, esp: 0.001, w: 0.035, h: 0.0075, fendas: sem }); }); });   /* as abas ficam 5,5 mm à frente do fundo do dispositivo (ficha) */
      var itens = arr(p.itens).filter(function (it) { return q.y[it.fileira] != null; });
      itens.forEach(function (it) {
        g.grupo((-q.cap / 2 + it.coluna + it.modulos / 2) * P17, q.y[it.fileira] * MM, q.zd * MM, 0, function (gd) {
          var d = it.dim;   /* a mesma peça da biblioteca. No quadro pronto os dispositivos estão ligados */
          dispDin(gd, { W: it.In > 63 && d.W ? d.W : it.modulos * P17, Ht: d.Ht, Dc: d.Dc, Dt: d.Dt, Hf: d.Hf, polos: it.polos, tipo: it.tipo === "reserva" ? "cega" : it.tipo === "dps" || it.tipo === "dr" ? it.tipo : "disj",
            In: it.In, curva: d.curva, kA: d.kA, sens: d.sens, imax: it.In, inom: d.inom, uc: d.uc, up: d.up, mp: p.manipulo, ligado: true, nivel: 1, escondida: !visto });
        });
      });
      if (visto && !sem) chapado(g, Q.etiquetas(P, itens));
      [["azul", -1, num(p.barraN, 0.077)], ["verde", 1, num(p.barraT, 0.077)]].forEach(function (b) {
        var at = Q.barras(q, b[2] * 1000); g.grupo(b[1] * at.x * MM, at.y * MM, at.z * MM, 0, function (gb) { barraNT(gb, { L: b[2], B: sc.B, C: sc.C, D: sc.D, E: sc.E, cor: b[0], vert: at.vert, nivel: sem ? 0 : 2, escondida: !sem }); });
      });
      if (num(p.pente, 0) > 0) fiacao(g, itens);
    });
    c.estado = aberta ? 1 : 0;   /* o estado SALVO da porta: o 3D parte dele (js/familiasmob.js completar) */
    /* A PORTA QUE ABRE NO 3D (29/12/2026, pedido 251 do Rogério: "quando a gente clicar ele vai abrir a tampa e vai ter aquele diagrama lá dentro"): cada porta é uma parte
       móvel (js/partesmoveis.js), com o diagrama dos circuitos colado por dentro. As do mesmo quadro abrem juntas. */
    function portaMovel(g, y, k) {
      var d = Q.dobradica(q), s = Math.sin(d.ang), co = Math.cos(d.ang), id = "porta" + (k ? k + 1 : ""), P1 = med(1, aberta), dg = p.diagrama && (!sem || aberta) ? Q.diagrama(P1, p.diagrama, k) : [];
      P1.fil = k;
      var mv = { nome: "Porta do quadro", tipo: d.vertical ? "giro" : "basculante", grupo: "porta", geoEstado: true, eixo: d.vertical ? [d.x * MM, y * MM, d.z * MM] : [0, (y + q.dh / 2) * MM, d.z * MM], dir: d.vertical ? [0, 1, 0] : [1, 0, 0], angulo: Math.abs(d.ang) * 180 / Math.PI, sentido: (d.ang < 0 ? -1 : 1) * (d.vertical ? 1 : -1) };
      g.parte(id, mv, function (gp) { malhaFoto(gp, "ele_quadro", P1, 0); if (!p.fume) chapado(gp, dg); });
      if (!p.fume || !dg.length) return;
      /* ⚠ porta FUMÊ: a folha do diagrama colada nela taparia os disjuntores com o quadro fechado. Fechado, ela fica encostada no fundo da caixa, atrás do trilho; no fim do
         movimento aparece na porta. A conta: sai do fundo (h atrás da porta), gira com ela e anda h no sentido da normal já girada. */
      var zm = Infinity, m2 = {}, x, h; Q.diagrama(med(1, false), p.diagrama, k).forEach(function (w) { for (var i = 2; i < w.v.length; i += 3) zm = Math.min(zm, w.v[i]); });
      h = zm - (q.t + 1) * MM; for (x in mv) m2[x] = mv[x]; m2.nome = "Diagrama do quadro"; m2.tipo = "recolher"; m2.janela = [0.85, 1]; m2.curso = h; m2.vetor = d.vertical ? [s, 0, co] : [0, s, co];
      g.parte("diagrama" + (k ? k + 1 : ""), m2, function (gp) { gp.grupo(0, 0, aberta ? 0 : -h, 0, function (gd) { chapado(gd, dg); }); });
    }
    /* O QUADRO LIGADO (29/12/2026, pedidos 252, 254 e 255): fios, pente, barra de neutro de cada DR, terminais e anilhas. Quem liga em quem e por onde o fio passa é conta do
       js/elequadrofios.js, a mesma da folha do quadro (js/elepranchasdet.js). ⚠ volume 0: o que se orça é o circuito, não o desenho daqui */
    function fiacao(g, itens) {
      var X = dep("EleQuadroFios", "./elequadrofios.js"), lg = ligacoes(p), r = lg && lg.r; if (!r) return;
      X.malhas(r, { anilha: p.anilha }).forEach(function (m) { g._add(m.material, m.v, m.f, { aberta: true, volume: 0, lod: [m.simples.v.length ? m.simples : { v: m.v, f: m.f }, { v: [], f: [] }] }); });
      r.barrasDR.forEach(function (d) { g.grupo(d.x * MM, d.y * MM, d.z * MM, 0, function (gb) { barraNT(gb, { L: d.L * MM, B: sc.B, C: sc.C, D: sc.D, E: sc.E, cor: "azul", vert: d.vert, nivel: 0 }); }); });
      r.pentes.forEach(function (t) {
        var n = t.modulos, d = itens[t.itens[0]].dim;
        g.grupo((-q.cap / 2 + t.coluna + n / 2) * P17, q.y[t.fileira] * MM + d.Ht / 2 + 0.0006, q.zd * MM + PENTE_Z, 0, function (gp) { malhaFoto(gp, "ele_pente", { f: t.fases, n: n, L: n * P17 - 0.001, p: P17, e: 0.0015, ref: 0, rot: 1 }, 0); });
      });
    }
    /* a caixa envolvente é a do quadro FECHADO (o eletroduto procura as faces dela; a porta aberta é só posição de visualização) */
    if (c.env) c.env = { x0: -p.L / 2, y0: p.yc - p.A / 2, z0: 0, x1: p.L / 2, y1: p.yc + p.A / 2, z1: p.D };
  }

  /* ============================================================ CAIXA DE PISO (alumínio fundido, boca para CIMA) + TAMPA
   * p: { A (comprimento, eixo Z), B (largura, eixo X), C (profundidade), t (parede, modelagem), yc (a boca), mat, dn, rosca ("cega"|"furada"),
   *      tampa ("sem"|"cega"|"unha"), tl (tampa, eixo Z), tw (tampa, eixo X), te (espessura da tampa), kind ("4x2"|"4x4") }
   * Origem: no centro da caixa, na boca (Y = yc); o corpo desce (−Y). Os quatro pinos de parafuso nos cantos e os furos roscados (4x2: nas duas laterais
   * MENORES, as de Z; 4x4: um em cada lateral) como no desenho da ficha Tramontina DT-020. */
  function caixaPiso(c, p) {
    var A = p.A, B = p.B, C = p.C, t = p.t, yc = p.yc, mat = p.mat, y0 = yc - C;
    c.caixa(mat, 0, y0, 0, B, t, A);                                                /* o fundo */
    c.caixa(mat, -(B / 2 - t / 2), y0, 0, t, C, A);                                 /* lateral -X */
    c.caixa(mat, (B / 2 - t / 2), y0, 0, t, C, A);                                  /* lateral +X */
    c.caixa(mat, 0, y0, -(A / 2 - t / 2), B - 2 * t, C, t);                         /* lateral -Z */
    c.caixa(mat, 0, y0, (A / 2 - t / 2), B - 2 * t, C, t);                          /* lateral +Z */
    var sx, sz, rp = 0.0045, ox = B / 2 - t - rp * 0.6, oz = A / 2 - t - rp * 0.6;
    for (sx = -1; sx <= 1; sx += 2) for (sz = -1; sz <= 1; sz += 2) {
      c.cil(mat, sx * ox, y0 + t, sz * oz, rp, C - t - 0.002, { seg: 12 });         /* pino de parafuso no canto */
      disco(c, MAT.ESCURO, sx * ox, yc - 0.002 + 0.0003, sz * oz, 0.0018, 0.0006, "y", 10);
    }
    if (p.rosca === "furada") {
      var r = Math.min(num(p.dn, 25) / 2 * MM + 0.0006, C / 2 - 0.004), ym = yc - C / 2;
      [-1, 1].forEach(function (s) { disco(c, MAT.ESCURO, 0, ym, s * (A / 2) + s * 0.0003, r, 0.0006, "z", 18); });
      if (p.kind === "4x4") [-1, 1].forEach(function (s) { disco(c, MAT.ESCURO, s * (B / 2) + s * 0.0003, ym, 0, r, 0.0006, "x", 18); });
    }
    if (p.tampa === "cega" || p.tampa === "unha") {
      var te = Math.max(0.001, num(p.te, 0.005)), tl = Math.max(A, num(p.tl, 0.11)), tw = Math.max(B, num(p.tw, 0.11));
      c.caixa(mat, 0, yc, 0, tw, te, tl);
      [-1, 1].forEach(function (s) { disco(c, MAT.METAL, 0, yc + te + 0.0003, s * (tl / 2 - 0.007), 0.0028, 0.0006, "y", 12); });
      if (p.tampa === "unha") box(c, MAT.ESCURO, 0, yc + te + 0.0001, 0, 0.0245, 0.0004, 0.0445);   /* janela do módulo 22 x 42 + folga (modelagem) */
    }
  }

  var EleFamiliasGeo = {
    MAT: MAT, caixaRet: caixaRet, caixaOct: caixaOct, caixaPiso: caixaPiso, tampaOct: tampaOct, dispDin: dispDin, trilho: trilho, barraNT: barraNT,
    quadro: quadro, ligacoes: ligacoes, P17: P17
  };
  global.EleFamiliasGeo = EleFamiliasGeo;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFamiliasGeo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
