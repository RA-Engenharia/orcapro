/* =====================================================================
 * familiasveic.js — VEÍCULOS DE AMBIENTAÇÃO do NativBIM Acervo (E3, 05/12/2026)
 *
 * Pedido do Rogério (04/12/2026): "carros brasileiros por segmento" no Acervo, para a garagem, a vaga e a
 * fachada. Até aqui o carro do terreno (js/bimterreno.js) era uma caixa.
 *
 * O QUE É: UMA família `geometria: "mob"` (o motor do js/mobgeo.js, como os móveis) com um tipo por SEGMENTO:
 * hatch compacto, sedã compacto, SUV compacto e picape média de cabine dupla. A carroceria é um LOFT (seções
 * transversais ao longo do comprimento): capô, para-brisa, teto, vigia e para-choque saem do perfil de cada
 * segmento, e as caixas de roda são recortadas no próprio perfil (a seção sobe sobre a roda).
 *
 * ⚠ REGRAS (cada uma por um defeito que ela impede):
 *  1. SEM MARCA E SEM MODELO REAL. O desenho é genérico do segmento; nome, grade e faróis de um modelo de
 *     fábrica são marca registrada (o mesmo cuidado da vitrine pública, tools/gerar-acervo-publico.js).
 *  2. Medidas = ESTIMATIVA de modelagem típica do segmento (dito em cada tipo, sem citar ficha que não foi lida). Quem precisa da vaga exata
 *     ajusta Comprimento e Largura no tipo.
 *  3. NÃO ENTRA NO ORÇAMENTO. Carro é ambientação, não item da obra: o quantitativo leva `ambientacao: true`
 *     (js/orcmodelo.js daFamilia não gera a linha). Sem isso, toda planta com garagem
 *     ganhava uma linha "carro — orçar à parte" na planilha do cliente.
 *  4. Origem no PISO, no CENTRO da projeção; a FRENTE do carro aponta para +Z (como toda peça solta do mob).
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require("./" + arq); } catch (e) { return null; } }
    return null;
  }
  var FM = dep("FamiliasMob", "familiasmob.js");
  if (!FM || !FM.def) return;
  var P = FM.P, T = FM.T, def = FM.def;

  /* materiais (nomes que o 3D conhece: js/bim.js FAM_PBR; cor da miniatura: js/familiasmob.js CORES) */
  var PINTURAS = ["pintura automotiva branca", "pintura automotiva prata", "pintura automotiva grafite", "pintura automotiva preta",
                  "pintura automotiva vermelha", "pintura automotiva azul"];
  var M = { VIDRO: "vidro automotivo", PNEU: "pneu", RODA: "roda de liga", FAROL: "farol", LANTERNA: "lanterna vermelha", PRETO: "plástico preto",
            GRADE: "tela preta", PLACA: "placa branca" };

  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  function cl(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function liso(t) { t = cl(t, 0, 1); return t * t * (3 - 2 * t); }

  /* ------------------------------------------------ LOFT
   * secoes: [{ z, pts: [[x, y]…] }] com o MESMO número de pontos, em ordem; fecha as duas pontas com leque a partir do centro.
   * Superfície lisa (vértice compartilhado entre seções, js/mobgeo.js regra 1). */
  function loft(c, mat, secoes) {
    var n = secoes[0].pts.length, v = [], f = [], i, j;
    secoes.forEach(function (s) { s.pts.forEach(function (p) { v.push(p[0], p[1], s.z); }); });
    for (i = 0; i + 1 < secoes.length; i++) for (j = 0; j < n; j++) {
      var a = i * n + j, b = i * n + (j + 1) % n, a2 = a + n, b2 = b + n;
      f.push(a, a2, b, b, a2, b2);
    }
    [0, secoes.length - 1].forEach(function (k, lado) {
      var s = secoes[k], cx = 0, cy = 0;
      s.pts.forEach(function (p) { cx += p[0]; cy += p[1]; });
      var ic = v.length / 3; v.push(cx / n, cy / n, s.z);
      for (j = 0; j < n; j++) { var p0 = k * n + j, p1 = k * n + (j + 1) % n; if (lado) f.push(ic, p0, p1); else f.push(ic, p1, p0); }
    });
    c._add(mat, v, f, {});
  }
  /* seção "quase retangular" (superelipse): meia largura embaixo (wb) e em cima (wt), de y0 a y1; expoente e = quão quadrada */
  function secao(wb, wt, y0, y1, e, n) {
    var pts = [], k;
    for (k = 0; k < n; k++) {
      var a = Math.PI * 2 * k / n, ca = Math.cos(a), sa = Math.sin(a);
      var ux = (ca < 0 ? -1 : 1) * Math.pow(Math.abs(ca), 2 / e), uy = (sa < 0 ? -1 : 1) * Math.pow(Math.abs(sa), 2 / e);
      var t = (uy + 1) / 2;
      pts.push([ux * lerp(wb, wt, t), lerp(y0, y1, t)]);
    }
    return pts;
  }

  /* ------------------------------------------------ PERFIL DE CADA SEGMENTO (frações do comprimento, z de -C/2 a +C/2)
   *   cintura = altura da linha da janela (fração da altura total); capo = altura do capô na ponta (fração da cintura);
   *   pb0/pb1 = para-brisa (início na cintura, fim no teto), teto1 = fim do teto, vig = fim da vigia (na cintura);
   *   bal = balanço dianteiro (m); sobe = quanto o para-choque sobe nas pontas (ângulo de ataque). */
  var PERFIS = {
    hatch:  { cintura: 0.62, capo: 0.76, pb0: 0.30, pb1: 0.06, teto1: -0.36, vig: -0.47, bal: 0.80, sobe: 0.14, vigia: "reta" },
    seda:   { cintura: 0.62, capo: 0.76, pb0: 0.24, pb1: 0.02, teto1: -0.20, vig: -0.36, bal: 0.85, sobe: 0.12, vigia: "inclinada" },
    suv:    { cintura: 0.60, capo: 0.80, pb0: 0.28, pb1: 0.08, teto1: -0.40, vig: -0.47, bal: 0.85, sobe: 0.16, vigia: "reta", rack: true },
    picape: { cintura: 0.58, capo: 0.82, pb0: 0.27, pb1: 0.13, teto1: -0.10, vig: -0.13, bal: 0.92, sobe: 0.16, vigia: "cabine" }
  };

  function gerarCarro(c, v) {
    var C = num(v.Comprimento, 4.05), W = num(v.Largura, 1.74), H = num(v.Altura, 1.48), E = num(v.Entre_eixos, 2.55);
    var D = num(v.Diametro_roda, 0.62), g = num(v.Altura_livre, 0.17);
    var pr = PERFIS[String(v.Carroceria || "hatch")] || PERFIS.hatch, cor = String(v.Cor || PINTURAS[0]);
    C = cl(C, 3, 7); W = cl(W, 1.4, 2.3); H = cl(H, 1.2, 2.4); D = cl(D, 0.45, 1); g = cl(g, 0.1, 0.4);
    E = cl(E, C * 0.45, C - pr.bal - 0.5);
    /* a roda cabe embaixo da cintura (revisão 1.2.512): com Altura 1,20 e roda 1,00 o pneu atravessava a lateral */
    /* folga 0,10 = 0,045 de vão da caixa de roda (Ra = R + 0,045, topo do recorte em D + 0,045) + 0,055 de chapa lateral
       acima do recorte, para a caixa não abrir a linha da cintura. Não é medida de carro: é o mínimo para a lateral fechar. */
    D = Math.min(D, H * pr.cintura - 0.10);
    var meio = C / 2, Yb = H * pr.cintura, hw = W / 2, R = D / 2, Ra = R + 0.045;
    var zF = meio - pr.bal, zT = zF - E;   /* eixo dianteiro e traseiro */
    function tz(fr) { return fr * meio; }

    /* ---- carroceria inferior (até a cintura), com as caixas de roda recortadas */
    var N = 52, sec = [], i;
    for (i = 0; i <= N; i++) {
      var t = -1 + 2 * i / N, z = t * meio, a = Math.abs(t);
      var ponta = liso((a - 0.72) / 0.28);
      var wb = hw * (1 - 0.10 * ponta * ponta), wt = wb * 0.95;
      var yTop = Yb;
      if (t > 0) yTop = lerp(Yb, Yb * pr.capo, liso((z - tz(pr.pb0)) / (meio - tz(pr.pb0))));
      else yTop = lerp(Yb, Yb * 0.94, liso((a - 0.85) / 0.15));
      var y0 = g + pr.sobe * liso((a - 0.70) / 0.30);
      [zF, zT].forEach(function (zr) { var d = Math.abs(z - zr); if (d < Ra) y0 = Math.max(y0, R + Math.sqrt(Ra * Ra - d * d) * 0.98); });
      y0 = Math.min(y0, yTop - 0.12);
      var enc = 1 - 0.06 * ponta;   /* nas pontas a seção arredonda mais (para-choque) */
      /* BICO: nos últimos 8% a seção fecha em largura e altura — sem isto a ponta era uma face reta ("banheira") */
      var bico = liso((a - 0.92) / 0.08);
      enc *= 1 - 0.16 * bico; yTop -= bico * (yTop - y0) * 0.16; y0 += bico * 0.05;
      sec.push({ z: z, pts: secao(wb * enc, wt * enc, y0, yTop, 4.2, 24) });
    }
    loft(c, cor, sec);

    /* ---- estufa (vidros) e teto */
    var z0 = tz(pr.pb0), z1 = tz(pr.pb1), z2 = tz(pr.teto1), z3 = tz(pr.vig), Ht = H - 0.012;
    function alturaEstufa(z) {
      if (z >= z1) return lerp(Yb, Ht, liso((z0 - z) / (z0 - z1)));
      if (z >= z2) return Ht;
      if (pr.vigia === "cabine") return Ht;   /* picape: a traseira da cabine é reta */
      return lerp(Ht, Yb, liso((z2 - z) / (z2 - z3)) * (pr.vigia === "reta" ? 1 : 1));
    }
    var NE = 28, est = [], teto = [], z;
    var zFim = pr.vigia === "cabine" ? z3 : z3;
    for (i = 0; i <= NE; i++) {
      z = lerp(z0, zFim, i / NE);
      var yt = Math.max(Yb + 0.015, alturaEstufa(z));
      var wb2 = hw * 0.94, wt2 = hw * 0.76;
      est.push({ z: z, pts: secao(wb2, lerp(wb2, wt2, cl((yt - Yb) / (Ht - Yb), 0, 1)), Yb - 0.02, yt, 3.6, 18) });
      if (z <= z1 + 0.02 && z >= z2 - 0.02) teto.push({ z: z, pts: secao(wt2 * 0.995, wt2 * 0.93, yt - 0.04, yt + 0.006, 5, 18) });
    }
    if (pr.vigia === "cabine") est.push({ z: z3 - 0.005, pts: est[est.length - 1].pts.map(function (p) { return [p[0] * 0.98, Math.min(p[1], Yb + 0.02)]; }) });
    loft(c, M.VIDRO, est);
    if (teto.length > 2) loft(c, cor, teto);
    /* coluna do meio (B) e a moldura de baixo dos vidros, na cor do carro */
    var zB = lerp(z1, z2, pr.vigia === "cabine" ? 0.42 : 0.45);
    [-1, 1].forEach(function (s) {
      /* a coluna acompanha a inclinação do vidro lateral (de 0,94 a 0,76 da meia largura): antes ela subia reta e passava do teto */
      var dxB = hw * (0.94 - 0.76), dyB = Ht - Yb, angB = Math.atan2(dxB, dyB) * 180 / Math.PI;
      c.caixa(cor, s * (hw * 0.94 + 0.004), Yb - 0.02, zB, 0.06, Math.sqrt(dxB * dxB + dyB * dyB) + 0.01, 0.10, { rotZ: s * angB });
      c.caixa(M.PRETO, s * (hw * 0.97), Yb - 0.035, (z0 + zFim) / 2, 0.012, 0.03, z0 - zFim);
    });
    if (pr.vigia === "cabine") c.caixa(cor, 0, Yb - 0.02, z3 + 0.02, hw * 1.5, Ht - Yb - 0.005, 0.05);

    /* ---- caçamba (picape): bordas e tampa traseira sobre a carroceria, fundo rebaixado */
    if (pr.vigia === "cabine") {
      var zc0 = z3 - 0.06, zc1 = -meio + 0.04, Lc = zc0 - zc1, hb = 0.05;
      c.caixa(M.PRETO, 0, Yb - 0.012, (zc0 + zc1) / 2, hw * 1.78, 0.02, Lc);   /* fundo/capota marítima, rente às bordas */
      [-1, 1].forEach(function (s) { c.caixa(cor, s * hw * 0.92, Yb - 0.01, (zc0 + zc1) / 2, hw * 0.13, hb, Lc); });
    }

    /* ---- rodas: pneu + aro de liga + cubo */
    var Lp = Math.min(0.24, W * 0.11), xr = hw - Lp / 2 - 0.035;
    [zF, zT].forEach(function (zr) {
      [-1, 1].forEach(function (s) {
        c.cilH(M.PNEU, s * xr, R, zr, R, Lp, "x", { seg: 24 });
        c.cilH(M.RODA, s * (xr + Lp * 0.06), R, zr, R * 0.64, Lp * 0.92, "x", { seg: 18 });
        c.cilH(M.PRETO, s * (xr + Lp * 0.12), R, zr, R * 0.14, Lp * 0.86, "x", { seg: 12 });
      });
    });

    /* ---- frente: faróis, grade, placa; traseira: lanternas, placa */
    var yF = lerp(g + pr.sobe, Yb * pr.capo, 0.70), zN = meio - 0.05;
    [-1, 1].forEach(function (s) {
      c.elipsoide(M.FAROL, s * hw * 0.60, yF, meio - 0.135, hw * 0.24, 0.06, 0.13, { seg: 16 });
      c.elipsoide(M.LANTERNA, s * hw * 0.64, Yb * 0.84, -meio + 0.17, hw * 0.20, 0.07, 0.10, { seg: 16 });
      c.caixaR(cor, s * (hw + 0.045), Yb + 0.01, z0 - 0.16, 0.13, 0.09, 0.07, 0.025);   /* retrovisor, encostado na porta, atrás da coluna A */
      c.caixa(M.PRETO, s * (hw - 0.01), Yb + 0.03, z0 - 0.16, 0.05, 0.03, 0.04);
    });
    c.caixa(M.GRADE, 0, lerp(g + pr.sobe, yF, 0.35), meio - 0.07, hw * 0.80, Math.max(0.10, (yF - g - pr.sobe) * 0.45), 0.12);
    c.caixa(M.PLACA, 0, g + pr.sobe + 0.08, meio - 0.03, 0.40, 0.13, 0.015);
    c.caixa(M.PLACA, 0, Yb * 0.62, -meio + 0.03, 0.40, 0.13, 0.015);
    if (pr.rack) [-1, 1].forEach(function (s) { c.caixa(M.PRETO, s * hw * 0.62, Ht + 0.005, (z1 + z2) / 2, 0.035, 0.035, (z1 - z2) * 0.9); });
  }

  var SEG = "Medida típica do segmento: estimativa de modelagem RA, sem ficha de um modelo específico — conferir o carro real se a vaga for justa.";
  /* UMA FAMÍLIA POR SEGMENTO (05/12/2026): com um tipo por segmento numa família só, a vitrine mostrava os quatro com o mesmo
     nome ("Carro de passeio"); o nome da família é o nome público da peça. O gerador é o mesmo. */
  var SEGMENTOS = [
    ["hatch", "Carro hatch compacto", { Comprimento: 4.05, Largura: 1.74, Altura: 1.48, Entre_eixos: 2.55, Diametro_roda: 0.62, Altura_livre: 0.17, Carroceria: "hatch", Cor: "pintura automotiva branca", Estilo: "Hatch compacto" }],
    ["seda", "Carro sedã compacto", { Comprimento: 4.48, Largura: 1.74, Altura: 1.47, Entre_eixos: 2.62, Diametro_roda: 0.62, Altura_livre: 0.16, Carroceria: "seda", Cor: "pintura automotiva prata", Estilo: "Sedã compacto" }],
    ["suv", "SUV compacto", { Comprimento: 4.30, Largura: 1.80, Altura: 1.62, Entre_eixos: 2.60, Diametro_roda: 0.68, Altura_livre: 0.20, Carroceria: "suv", Cor: "pintura automotiva grafite", Estilo: "SUV compacto" }],
    ["picape", "Picape média cabine dupla", { Comprimento: 5.30, Largura: 1.87, Altura: 1.82, Entre_eixos: 3.10, Diametro_roda: 0.76, Altura_livre: 0.23, Carroceria: "picape", Cor: "pintura automotiva vermelha", Estilo: "Picape média" }]
  ];
  SEGMENTOS.forEach(function (sg) {
    var v = sg[2];
    var fam = def({
      id: "ra-veic-" + sg[0], nome: sg[1], categoria: "veiculo", centro: true,
      descricao: sg[1] + " genérico para garagem, vaga e fachada. Não entra no orçamento (ambientação). Sem marca nem modelo real.",
      parametros: [
        P("Comprimento", "comprimento", v.Comprimento, "Dimensões", "Do para-choque dianteiro ao traseiro."),
        P("Largura", "comprimento", v.Largura, "Dimensões", "Sem os retrovisores (com eles, cerca de 0,20 m a mais)."),
        P("Altura", "comprimento", v.Altura, "Dimensões", "Do piso ao teto."),
        P("Entre_eixos", "comprimento", v.Entre_eixos, "Dimensões", "Distância entre os eixos."),
        P("Diametro_roda", "comprimento", v.Diametro_roda, "Dimensões", "Diâmetro externo do pneu."),
        P("Altura_livre", "comprimento", v.Altura_livre, "Dimensões", "Do piso ao fundo da carroceria."),
        P("Carroceria", "texto", v.Carroceria, "Construção", "hatch, seda, suv ou picape"),
        P("Cor", "material", v.Cor, "Materiais", "Pintura: " + PINTURAS.join(", ") + "."),
        P("Estilo", "texto", v.Estilo, "Identificação")
      ],
      tipos: [T(sg[0], sg[1], v, SEG)],
      gerar: gerarCarro
    });
    /* regra 3: ambientação = fora do orçamento (js/familia.js leva a marca; js/orcmodelo.js daFamilia não gera a linha) */
    fam.quantitativo.ambientacao = true; fam.quantitativo.descricao = sg[1] + " (ambientação — fora do orçamento)";
  });

  FM.registrar();
  if (typeof module !== "undefined" && module.exports) module.exports = { PINTURAS: PINTURAS, PERFIS: PERFIS, gerar: gerarCarro };
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
