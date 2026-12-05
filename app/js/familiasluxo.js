/* =====================================================================
 * familiasluxo.js — LINHA DE ALTO PADRÃO do NativBIM Acervo (E3, 05/12/2026)
 *
 * Pedido do Rogério (04/12/2026): uma "linha de luxo" no Acervo. Peças de alto padrão para sala e jantar:
 * sofá curvo em bouclê, mesa oval de mármore com pé escultural, aparador laqueado com pés de latão, poltrona
 * de leitura em madeira maciça e couro, luminária de piso em arco.
 *
 * ⚠ REGRAS (cada uma por um defeito que ela impede):
 *  1. DESENHO PRÓPRIO, nunca cópia de peça assinada. Cadeira, poltrona e luminária de designer famoso têm desenho
 *     industrial e marca protegidos (o mesmo motivo que tira 162 peças da vitrine pública em tools/gerar-acervo-publico.js).
 *     Aqui o luxo vem do MATERIAL e da PROPORÇÃO (mármore, latão, laca, couro, bouclê), não da silhueta de alguém.
 *  2. Medidas = proporção usual de mercado para a peça (dito em cada tipo); o engenheiro ajusta no tipo.
 *  3. Mobiliário: código de orçamento em BRANCO ("orçar à parte"), como todo o js/familiasmob.js.
 * Origem e eixos: os do js/familiasmob.js (piso; peça encostada com o fundo em Z = 0, solta no centro; frente em +Z).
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
  var MAT = FM.MAT, P = FM.P, T = FM.T, def = FM.def;
  var USUAL = "Proporção usual de mercado para a peça — desenho próprio RA; conferir a medida da peça comprada.";
  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  function cl(x, a, b) { return x < a ? a : (x > b ? b : x); }
  var EST = function (v) { return P("Estilo", "texto", v, "Identificação"); };

  /* ------------------------------------------------ 1. SOFÁ CURVO (meia-lua), solto, centro no meio da corda */
  def({
    id: "ra-luxo-sofa-curvo", nome: "Sofá curvo em bouclê", centro: true,
    descricao: "Sofá em meia-lua, assento contínuo e encosto curvo, sobre base recuada que some na sombra.",
    parametros: [P("Largura", "comprimento", 2.80, "Dimensões", "Corda da curva (de ponta a ponta)."), P("Profundidade", "comprimento", 1.05, "Dimensões"),
      P("Altura", "comprimento", 0.74, "Dimensões"), P("Tecido", "material", "tecido bege", "Materiais", "Bouclê: tecido bege, linho natural, tecido cinza ou tecido verde."), EST("Luxo contemporâneo")],
    tipos: [T("s280", "Sofá curvo 2,80 m", { Largura: 2.80, Profundidade: 1.05, Altura: 0.74 }, USUAL), T("s340", "Sofá curvo 3,40 m", { Largura: 3.40, Profundidade: 1.15, Altura: 0.74 }, USUAL)],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.8), 1.6, 5), D = cl(num(v.Profundidade, 1.05), 0.8, 1.6), H = cl(num(v.Altura, 0.74), 0.6, 1), tec = v.Tecido || "tecido bege";
      /* círculo com o centro NA FRENTE: o meio do sofá fica atrás (z = -D/2), as pontas avançam a flecha s; o encosto vai por
         fora (lado convexo) e o assento olha para o centro — o sofá de conversa */
      var s = D * 0.5, R = (W * W / 4 + s * s) / (2 * s), zc = -D / 2 + R, ang = Math.asin(cl(W / 2 / R, 0, 1)), n = 10, prof = D * 0.82, i;
      for (i = 0; i < n; i++) {
        var a0 = -ang + 2 * ang * i / n, a1 = a0 + 2 * ang / n, am = (a0 + a1) / 2, rm = R - prof / 2, larg = 2 * rm * Math.tan(ang / n) + 0.02;
        c.grupo(rm * Math.sin(am), 0, zc - rm * Math.cos(am), -am * 180 / Math.PI, function (k) {
          k.caixa(MAT.PRETO, 0, 0, 0.02, larg * 0.9, 0.10, prof * 0.70);                              /* base recuada */
          k.caixaR(tec, 0, 0.10, 0.02, larg + 0.06, 0.32, prof * 0.96, 0.05, { k: 2 });                       /* assento */
          k.caixaR(tec, 0, 0.36, -prof / 2 + 0.14, larg + 0.12, H - 0.36, 0.26, 0.05, { k: 2 });   /* gomos sobrepostos: encosto CONTÍNUO (em almofadas soltas lembrava um sofá assinado) */              /* encosto, por fora */
        });
      }
    }
  });

  /* ------------------------------------------------ 2. MESA DE JANTAR OVAL, mármore + pé escultural */
  def({
    id: "ra-luxo-mesa-oval", nome: "Mesa de jantar oval de mármore", centro: true,
    descricao: "Tampo oval de mármore com borda chanfrada sobre pé central escultural (tronco de cone duplo).",
    parametros: [P("Largura", "comprimento", 2.40, "Dimensões"), P("Profundidade", "comprimento", 1.10, "Dimensões"), P("Altura", "comprimento", 0.76, "Dimensões"),
      P("Tampo", "material", "marmore branco", "Materiais"), P("Pe", "material", "laca grafite", "Materiais", "Pé: laca grafite, latão, madeira nogueira ou cimento queimado."), EST("Luxo contemporâneo")],
    tipos: [T("m200", "Mesa oval 2,00 × 1,00 m (6 lugares)", { Largura: 2.00, Profundidade: 1.00, Altura: 0.76 }, USUAL),
            T("m240", "Mesa oval 2,40 × 1,10 m (8 lugares)", { Largura: 2.40, Profundidade: 1.10, Altura: 0.76 }, USUAL)],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.4), 1.2, 3.6), D = cl(num(v.Profundidade, 1.1), 0.8, 1.6), H = cl(num(v.Altura, 0.76), 0.7, 0.8), esp = 0.03;
      var rz = D / 2, ex = W / D;
      c.torno(v.Tampo || MAT.MARMORE, 0, H - esp, 0, [[0, 0], [rz - 0.012, 0], [rz, 0.012], [rz, esp], [0, esp]], { seg: 40, ex: ex });
      var rb = Math.min(0.30, D * 0.26);
      c.torno(v.Pe || MAT.GRAFITE, 0, 0, 0, [[0, 0], [rb, 0], [rb, 0.025], [rb * 0.42, 0.10], [rb * 0.28, (H - esp) * 0.55], [rb * 0.55, H - esp - 0.02], [rb * 0.6, H - esp], [0, H - esp]], { seg: 32, ex: 1 + (ex - 1) * 0.35 });
    }
  });

  /* ------------------------------------------------ 3. APARADOR LAQUEADO, encostado, pés de latão */
  def({
    id: "ra-luxo-aparador", nome: "Aparador laqueado com pés de latão",
    descricao: "Aparador suspenso em pés finos de latão, portas frisadas em laca e tampo de mármore.",
    parametros: [P("Largura", "comprimento", 1.80, "Dimensões"), P("Profundidade", "comprimento", 0.45, "Dimensões"), P("Altura", "comprimento", 0.80, "Dimensões"),
      P("Corpo", "material", "laca grafite", "Materiais"), P("Tampo", "material", "marmore branco", "Materiais"), P("Pes", "material", "latão", "Materiais"), EST("Luxo contemporâneo")],
    tipos: [T("a160", "Aparador 1,60 m", { Largura: 1.60, Profundidade: 0.45, Altura: 0.80 }, USUAL), T("a200", "Aparador 2,00 m", { Largura: 2.00, Profundidade: 0.45, Altura: 0.80 }, USUAL)],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 1.8), 0.9, 3), D = cl(num(v.Profundidade, 0.45), 0.3, 0.7), H = cl(num(v.Altura, 0.8), 0.6, 1.1);
      var corpo = v.Corpo || MAT.GRAFITE, pes = v.Pes || MAT.LATAO, hp = 0.18, et = 0.025, n = Math.max(2, Math.round(W / 0.45)), i;
      [-1, 1].forEach(function (sx) { [0.06, D - 0.06].forEach(function (zz) {
        c.cil(pes, sx * (W / 2 - 0.07), 0, zz, 0.011, hp + 0.01, { seg: 12, r2: 0.016 });
      }); });
      c.caixaR(corpo, 0, hp, D / 2, W, H - hp - et, D - 0.01, 0.01, { k: 2 });
      c.caixaR(v.Tampo || MAT.MARMORE, 0, H - et, D / 2, W + 0.02, et, D + 0.015, 0.004, { k: 1 });
      var lp = (W - 0.02) / n;
      for (i = 0; i < n; i++) {
        var x = -W / 2 + 0.01 + lp * (i + 0.5);
        c.caixa(corpo, x, hp + 0.03, D - 0.003, lp - 0.006, H - hp - et - 0.06, 0.012);   /* porta */
        for (var r = 0; r < 4; r++) c.caixa(corpo, x - lp * 0.32 + r * lp * 0.213, hp + 0.06, D + 0.008, 0.008, H - hp - et - 0.12, 0.008);   /* frisos verticais */
        c.cil(pes, x + (i % 2 ? -1 : 1) * (lp / 2 - 0.05), hp + (H - hp - et) * 0.5, D + 0.02, 0.009, 0.02, { seg: 10, rotX: 90, centro: true });   /* puxador */
      }
    }
  });

  /* ------------------------------------------------ 4. POLTRONA DE LEITURA, madeira maciça + almofadas de couro */
  def({
    id: "ra-luxo-poltrona", nome: "Poltrona de leitura em madeira e couro", centro: true,
    descricao: "Estrutura de madeira maciça com braços largos em tábua e almofadas soltas de couro (assento e encosto inclinado).",
    parametros: [P("Largura", "comprimento", 0.86, "Dimensões"), P("Profundidade", "comprimento", 0.90, "Dimensões"), P("Altura", "comprimento", 0.82, "Dimensões"),
      P("Madeira", "material", "madeira nogueira", "Materiais"), P("Couro", "material", "couro caramelo", "Materiais"), EST("Luxo contemporâneo")],
    tipos: [T("p86", "Poltrona 0,86 m", { Largura: 0.86, Profundidade: 0.90, Altura: 0.82 }, USUAL)],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 0.86), 0.7, 1.1), D = cl(num(v.Profundidade, 0.9), 0.7, 1.1), H = cl(num(v.Altura, 0.82), 0.7, 1.05);
      var mad = v.Madeira || MAT.NOZ, cou = v.Couro || MAT.COURO, ha = 0.56, eb = 0.06, ch = 0.10;
      [-1, 1].forEach(function (s) {
        var xb = s * (W / 2 - eb / 2);
        c.caixaR(mad, xb, 0, D / 2 - 0.08, eb * 0.9, ha, 0.06, 0.01, { k: 2 });          /* pé da frente */
        c.caixaR(mad, xb, 0, -D / 2 + 0.08, eb * 0.9, ha, 0.06, 0.01, { k: 2 });         /* pé de trás */
        c.caixaR(mad, xb, ha, 0, eb * 1.6, 0.035, D, 0.012, { k: 2 });                   /* braço em tábua */
        c.caixaR(mad, xb, 0.18, 0, eb * 0.8, 0.07, D - 0.10, 0.01, { k: 1 });           /* travessa lateral */
      });
      c.caixaR(mad, 0, 0.20, 0, W - eb * 2, 0.05, D - 0.12, 0.01, { k: 1 });              /* quadro do assento */
      c.caixaR(cou, 0, 0.25, 0.04, W - eb * 2 - 0.02, ch + 0.04, D - 0.20, 0.05, { k: 3 });   /* almofada do assento */
      c.caixaR(cou, 0, 0.36, -D / 2 + 0.16, W - eb * 2 - 0.04, H - 0.38, 0.16, 0.06, { k: 3, rotX: -14 });   /* encosto inclinado */
      c.caixaR(mad, 0, 0.30, -D / 2 + 0.07, W - eb * 2, H - 0.30, 0.03, 0.008, { k: 1, rotX: -14 });         /* tábua do encosto */
    }
  });

  /* ------------------------------------------------ 5. LUMINÁRIA DE PISO EM ARCO, base de mármore */
  def({
    id: "ra-luxo-luminaria-arco", nome: "Luminária de piso em arco",
    descricao: "Haste de latão em arco sobre base de mármore; a cúpula fica sobre a mesa ou o sofá, a 2 m da base. Peça decorativa (a fotometria fica com as luminárias de Iluminação).",
    parametros: [P("Largura", "comprimento", 0.40, "Dimensões", "Base."), P("Profundidade", "comprimento", 2.00, "Dimensões", "Alcance do arco, da base ao centro da cúpula."),
      P("Altura", "comprimento", 2.10, "Dimensões"), P("Haste", "material", "latão", "Materiais"), P("Base", "material", "marmore branco", "Materiais"), EST("Luxo contemporâneo")],
    tipos: [T("arco200", "Luminária em arco 2,00 m", { Largura: 0.40, Profundidade: 2.00, Altura: 2.10 }, USUAL)],
    gerar: function (c, v) {
      var B = cl(num(v.Largura, 0.4), 0.25, 0.6), A = cl(num(v.Profundidade, 2), 1.2, 2.6), H = cl(num(v.Altura, 2.1), 1.6, 2.5), has = v.Haste || MAT.LATAO;
      c.caixaR(v.Base || MAT.MARMORE, 0, 0, 0, B, 0.10, B * 0.62, 0.012, { k: 2 });
      /* arco: segmentos de cilindro de (0, 0.10) a (A, H-0.25) passando pelo topo (A*0.45, H) — parábola em z */
      var n = 22, i, pts = [], y0 = 0.10;
      for (i = 0; i <= n; i++) {   /* sobe em quarto de seno até o topo (42% do alcance) e desce 0,30 m em parábola até a cúpula */
        var t = i / n, y = t < 0.42 ? y0 + (H - y0) * Math.sin(t / 0.42 * Math.PI / 2) : H - 0.30 * Math.pow((t - 0.42) / 0.58, 2);
        pts.push([A * t, y]);
      }
      for (i = 0; i < n; i++) {
        var a = pts[i], b = pts[i + 1], dz = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dz * dz + dy * dy), gr = Math.atan2(dz, dy) * 180 / Math.PI;
        c.cil(has, 0, a[1], a[0], 0.012, L + 0.004, { seg: 10, rotX: gr });
      }
      var fim = pts[n];
      c.cil(has, 0, fim[1] - 0.06, fim[0], 0.012, 0.06, { seg: 10 });
      c.torno(has, 0, fim[1] - 0.30, fim[0], [[0.26, 0], [0.25, 0.01], [0.12, 0.18], [0.05, 0.24], [0.02, 0.24]], { seg: 32 });   /* cúpula metálica */
      c.cil("acrilico branco", 0, fim[1] - 0.30, fim[0], 0.22, 0.008, { seg: 24 });   /* difusor */
    }
  });

  FM.registrar();
  if (typeof module !== "undefined" && module.exports) module.exports = FM;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
