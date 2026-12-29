/* =====================================================================
 * familiascasa.js — MARCENARIA E MARMORARIA SOB MEDIDA da casa modelo (apostila, 29/12/2026)
 *
 * Só o que NÃO existe no Acervo: painel ripado com porta mimetizada, painel de TV com rack suspenso,
 * cristaleira, bancada linear de cozinha (cooktop, churrasqueira, coifa e aéreo), ilha com mureta,
 * cabeceira estofada com criados suspensos, escrivaninha com armário, prateleiras em L e bancada de
 * lavanderia. Guarda-roupa, closet aberto, armário aéreo, torre, gabinetes de banho, camas, sofás,
 * mesas e eletrodomésticos vêm do Acervo (tools/apostila/moveis-casa.js).
 *
 * Desenho próprio RA, sem marca nem linha comercial de fornecedor. Mobiliário: código de orçamento em
 * BRANCO ("orçar à parte"), como o js/familiasmob.js.
 * Origem e eixos: os do js/familiasmob.js (piso; peça encostada com o fundo em Z = 0; solta no centro;
 * frente em +Z). Fita de LED desenhada em "acrilico branco": o 3D não tem material que acende sozinho.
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
  var MAT = FM.MAT, P = FM.P, T = FM.T, def = FM.def, H = FM.H;
  var LED = MAT.ACRILICO;
  /* UMA madeira só em toda a marcenaria da casa (29/12/2026): as "madeira freijo" e "madeira clara" do render saíam laranja no 3D. Este é o freijó claro do
     catálogo de acabamento (js/bimacabvis.js), o mesmo do ripado da fachada: menos saturado e com veio. */
  var MADEIRA = "Ripado de madeira (freijó)";
  var SOB = "Medida de projeto (marcenaria sob medida) — conferir no local antes de produzir.";
  function num(v, d) { return typeof v === "number" && isFinite(v) ? v : d; }
  function cl(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function M(nome, valor, descricao) { return P(nome, "material", valor, "Materiais", descricao); }
  function C(nome, valor, descricao) { return P(nome, "comprimento", valor, "Dimensões", descricao); }
  function N(nome, valor, descricao) { return P(nome, "inteiro", valor, "Construção", descricao); }
  function B(nome, valor, descricao) { return P(nome, "simnao", valor, "Construção", descricao); }
  /* identificação que aparece em Propriedades: estilo, descrição do móvel e ferragens */
  function ident(estilo, descricao, ferragens) {
    return [P("Estilo", "texto", estilo, "Identificação"), P("Descricao", "texto", descricao, "Identificação"),
      P("Ferragens", "texto", ferragens, "Ferragens")];
  }

  /* ------------------------------------------------ peças comuns */
  /* ripas verticais coladas na face (z = centro da ripa) */
  function ripas(c, mat, x0, x1, y, h, z, larg, vao, prof) {
    var total = x1 - x0, n = Math.max(1, Math.floor((total + vao) / (larg + vao))), passo = n > 1 ? (total - larg) / (n - 1) : 0, i;
    for (i = 0; i < n; i++) c.caixa(mat, n > 1 ? x0 + larg / 2 + i * passo : (x0 + x1) / 2, y, z, larg, h, prof);
  }
  /* porta de giro com puxador: lado -1 = dobradiça à esquerda, +1 = à direita. puxa: "perfil" (topo), "vertical" ou "cava" */
  function porta(c, id, mat, x, y, z, w, h, lado, estilo, puxa, metal) {
    H.giro(c, id, x + lado * w / 2, y + h / 2, z, lado, function () {
      H.porta(c, mat, x, y, z, w, h, 0.018, estilo || "liso");
      if (puxa === "vertical") H.puxador(c, x - lado * (w / 2 - 0.045), y + h / 2, z + 0.009, Math.min(0.32, h * 0.4), true, metal);
      else if (puxa === "topo") c.caixa(metal, x, y + h - 0.012, z + 0.014, w * 0.7, 0.012, 0.012);
      else if (puxa === "base") c.caixa(metal, x, y, z + 0.014, w * 0.7, 0.012, 0.012);
      else H.cava(c, x - lado * (w / 2 - 0.08), y + h - 0.04, z + 0.009, 0.1);
    });
  }
  /* gaveta com frente, perfil-puxador no topo e o corpo atrás */
  function gaveta(c, id, mat, x, y, z, w, h, prof, metal) {
    H.gaveta(c, id, prof * 0.7, function () {
      H.porta(c, mat, x, y, z, w, h, 0.018, "liso");
      c.caixa(metal, x, y + h - 0.012, z + 0.014, Math.min(w * 0.75, 0.6), 0.012, 0.012);
      H.gavetaCaixa(c, MADEIRA, x, y, z, w, h, prof);
    });
  }
  /* cuba de embutir em inox (caixa aberta), sem torneira: metais entram na hidráulica. y = topo da pedra */
  function cuba(c, x, z, y, w, d, p) {
    c.caixa(MAT.INOX, x, y - p, z, w, 0.008, d);
    [-1, 1].forEach(function (s) {
      c.caixa(MAT.INOX, x + s * (w / 2 - 0.004), y - p, z, 0.008, p - 0.002, d);
      c.caixa(MAT.INOX, x, y - p, z + s * (d / 2 - 0.004), w - 0.016, p - 0.002, 0.008);
    });
    c.cil(MAT.CROMO, x, y - p + 0.008, z, 0.028, 0.006, { seg: 14 });
  }
  /* tampo de pedra com um furo retangular (quatro tiras) */
  function tampo(c, mat, x0, x1, z0, z1, y, e, furos) {
    var lista = (furos || []).slice().sort(function (a, b) { return a.x - b.x; }), ini = x0, i, f;
    for (i = 0; i < lista.length; i++) {
      f = lista[i];
      var a = f.x - f.w / 2, b = f.x + f.w / 2, fz0 = f.z - f.d / 2, fz1 = f.z + f.d / 2;
      if (a > ini) c.caixa(mat, (ini + a) / 2, y, (z0 + z1) / 2, a - ini, e, z1 - z0);
      if (fz0 > z0) c.caixa(mat, f.x, y, (z0 + fz0) / 2, f.w, e, fz0 - z0);
      if (z1 > fz1) c.caixa(mat, f.x, y, (fz1 + z1) / 2, f.w, e, z1 - fz1);
      ini = b;
    }
    if (x1 > ini) c.caixa(mat, (ini + x1) / 2, y, (z0 + z1) / 2, x1 - ini, e, z1 - z0);
  }

  /* ================================================================ 1. PAINEL RIPADO COM PORTA MIMETIZADA */
  def({
    id: "ra-casa-painel-ripado", moveis: true, nome: "Painel ripado com porta mimetizada e móvel embutido",
    descricao: "Painel de parede em ripas verticais de freijó, porta de correr que some no ripado e móvel suspenso embutido com gavetas e prateleira iluminada.",
    parametros: [C("Largura", 6.28, SOB), C("Altura", 2.75), C("Ripa_largura", 0.03), C("Ripa_vao", 0.022),
      B("Porta", true, "Porta de correr mimetizada"), C("Porta_largura", 1.00), C("Porta_altura", 2.40), C("Porta_centro", -2.11, "Do meio do painel ao meio da porta"),
      B("Movel", true, "Móvel suspenso embutido"), C("Movel_largura", 4.50), C("Movel_centro", 0.86, "Do meio do painel ao meio do móvel"), C("Movel_profundidade", 0.30),
      N("Gavetas", 6), M("Painel", MADEIRA), M("Corpo", "mdf grafite"), M("Tampo", "quartzo branco"), M("Metal", "latão")]
      .concat(ident("Contemporâneo, madeira e grafite", "Painel ripado de piso a 2,75 m com porta de correr oculta e móvel suspenso de 30 cm.",
        "Trilho superior embutido com amortecedor e guia de piso; corrediças ocultas com amortecimento; perfil puxador em latão escovado; fita de LED 3000 K.")),
    tipos: [T("p628", "Painel 6,28 m com porta e móvel", {}), T("p300", "Painel 3,00 m só ripado", { Largura: 3.00, Porta: false, Movel: false })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 6.28), 1, 10), Ht = cl(num(v.Altura, 2.75), 2.2, 3.8), lr = cl(num(v.Ripa_largura, 0.03), 0.015, 0.1), vr = cl(num(v.Ripa_vao, 0.022), 0.005, 0.1);
      var tem = !!v.Porta, pw = cl(num(v.Porta_largura, 1), 0.6, 1.4), ph = cl(num(v.Porta_altura, 2.4), 2.0, Ht), px = cl(num(v.Porta_centro, 0), -(W - pw) / 2, (W - pw) / 2);
      function trecho(x0, x1, y, h) {
        if (x1 - x0 < 0.02) return;
        c.caixa(v.Painel, (x0 + x1) / 2, y, 0.029, x1 - x0, h, 0.018);
        ripas(c, v.Painel, x0 + 0.003, x1 - 0.003, y, h, 0.047, lr, vr, 0.018);
      }
      if (tem) {
        trecho(-W / 2, px - pw / 2 - 0.004, 0, Ht); trecho(px + pw / 2 + 0.004, W / 2, 0, Ht); trecho(px - pw / 2 - 0.004, px + pw / 2 + 0.004, ph + 0.006, Ht - ph - 0.006);
        var sent = px + pw > W / 2 - pw / 2 ? -1 : 1;
        H.correr(c, "porta-mimetizada", sent * (pw - 0.04), function () {
          c.caixa(v.Painel, px, 0.008, 0.032, pw, ph - 0.008, 0.018);
          ripas(c, v.Painel, px - pw / 2 + 0.003, px + pw / 2 - 0.003, 0.008, ph - 0.008, 0.050, lr, vr, 0.018);
          c.caixa(v.Metal, px - sent * (pw / 2 - 0.09), 0.95, 0.062, 0.016, 0.28, 0.006);
        });
        /* o trilho vai da folha fechada até a aberta, só do lado para onde ela corre: centrado na porta, sobrava para fora do painel */
        c.caixa(MAT.PRETO, px + sent * (pw - 0.04) / 2, ph, 0.012, pw * 2 - 0.04, 0.04, 0.016);
      } else trecho(-W / 2, W / 2, 0, Ht);
      c.caixa(LED, 0, Ht - 0.02, 0.008, W - 0.1, 0.012, 0.012);
      if (v.Movel) {
        var mw = cl(num(v.Movel_largura, 4.5), 0.8, W), md = cl(num(v.Movel_profundidade, 0.3), 0.2, 0.5), mx = num(v.Movel_centro, 0), ng = cl(Math.round(num(v.Gavetas, 6)), 1, 12);
        var z0 = 0.062, y0 = 0.30, hc = 0.40, zf = z0 + md - 0.009, i, wg = mw / ng;
        c.caixa(v.Corpo, mx, y0, z0 + (md - 0.02) / 2, mw, hc, md - 0.02);
        for (i = 0; i < ng; i++) gaveta(c, "gaveta" + (i + 1), v.Painel, mx - mw / 2 + wg * (i + 0.5), y0 + 0.004, zf, wg - 0.006, hc - 0.008, md - 0.06, v.Metal);
        c.caixaR(v.Tampo, mx, y0 + hc, z0 + md / 2, mw + 0.02, 0.025, md + 0.004, 0.004, { k: 1 });
        c.caixa(LED, mx, y0 - 0.01, z0 + md / 2, mw - 0.1, 0.01, 0.014);
        c.caixaR(v.Corpo, mx, 1.55, z0 + 0.12, mw, 0.035, 0.24, 0.006, { k: 1 });                       /* prateleira */
        c.caixa(LED, mx, 1.54, z0 + 0.20, mw - 0.1, 0.01, 0.014);
      }
    }
  });

  /* ================================================================ 2. PAINEL DE TV COM RACK SUSPENSO */
  def({
    id: "ra-casa-painel-tv", moveis: true, nome: "Painel de TV com rack suspenso e nichos",
    descricao: "Painel liso frisado com rack suspenso (gavetas e nichos), filete de muxarabi, porta de correr oculta e espelho iluminado opcionais. A TV é peça à parte.",
    parametros: [C("Largura", 2.40, SOB), C("Altura", 2.75), C("Friso_passo", 0.60, "Distância entre os frisos"),
      C("Rack_largura", 2.40), C("Rack_centro", 0), C("Rack_altura", 0.28), C("Rack_cota", 0.26, "Do piso à base do rack"), C("Rack_profundidade", 0.40), N("Nichos", 2, "Vãos abertos no rack"),
      C("Muxarabi_largura", 0.24, "0 = sem"),
      B("Porta", false, "Porta de correr oculta no painel"), C("Porta_largura", 0.90), C("Porta_altura", 2.20), C("Porta_centro", 0),
      B("Espelho", false, "Espelho de corpo inteiro com moldura de luz"), C("Espelho_largura", 0.55), C("Espelho_centro", 0),
      M("Painel", MADEIRA), M("Corpo", "mdf grafite"), M("Metal", "latão")]
      .concat(ident("Contemporâneo, madeira e grafite", "Painel de TV com afastamento da parede para luz indireta e rack suspenso.",
        "Fixação em sarrafo francês; corrediças ocultas com fecho toque; porta de correr em trilho embutido; fita de LED 3000 K no perímetro.")),
    tipos: [T("tv240", "Sala de TV 2,40 m", {}), T("tv400", "Suíte 4,00 m com porta oculta e espelho", { Largura: 4.00, Rack_largura: 1.72, Rack_centro: 0.50, Nichos: 0, Muxarabi_largura: 0, Porta: true, Porta_centro: -0.855, Espelho: true, Espelho_centro: 1.68 })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.4), 0.8, 7), Ht = cl(num(v.Altura, 2.75), 2.0, 3.8), passo = cl(num(v.Friso_passo, 0.6), 0.2, 2);
      var tem = !!v.Porta, pw = cl(num(v.Porta_largura, 0.9), 0.6, 1.4), ph = cl(num(v.Porta_altura, 2.2), 1.9, Ht), px = cl(num(v.Porta_centro, 0), -(W - pw) / 2, (W - pw) / 2);
      var mx = cl(num(v.Muxarabi_largura, 0), 0, 0.8), x;
      function chapa(x0, x1, y, h) { if (x1 - x0 > 0.02) c.caixa(v.Painel, (x0 + x1) / 2, y, 0.048, x1 - x0, h, 0.02); }
      function frisos(x0, x1, y, h, z) { var q; for (q = -W / 2 + passo; q < W / 2 - 0.05; q += passo) if (q > x0 + 0.03 && q < x1 - 0.03) c.caixa(MAT.PRETO, q, y, z, 0.008, h, 0.001); }
      c.caixa(MAT.GRAFITE, 0, 0.02, 0.019, W - 0.12, Ht - 0.06, 0.038);                               /* requadro recuado */
      c.caixa(LED, 0, Ht - 0.03, 0.02, W - 0.04, 0.012, 0.02); [-1, 1].forEach(function (s) { c.caixa(LED, s * (W / 2 - 0.02), 0.05, 0.02, 0.012, Ht - 0.1, 0.02); });
      if (tem) {
        chapa(-W / 2, px - pw / 2 - 0.004, 0, Ht); chapa(px + pw / 2 + 0.004, W / 2, 0, Ht); chapa(px - pw / 2 - 0.004, px + pw / 2 + 0.004, ph + 0.006, Ht - ph - 0.006);
        frisos(-W / 2, px - pw / 2, 0, Ht, 0.0585); frisos(px + pw / 2, W / 2, 0, Ht, 0.0585);
        var sent = px > 0 ? -1 : 1;
        H.correr(c, "porta-oculta", sent * (pw - 0.04), function () {
          c.caixa(v.Painel, px, 0.008, 0.052, pw, ph - 0.008, 0.02);
          c.caixa(v.Metal, px - sent * (pw / 2 - 0.08), 0.90, 0.064, 0.016, 0.40, 0.005);
        });
      } else { chapa(-W / 2, W / 2, 0, Ht); frisos(-W / 2 + mx, W / 2, 0, Ht, 0.0585); }
      if (mx > 0.05) {                                                                                 /* muxarabi: ripas cruzadas na ponta esquerda */
        ripas(c, v.Painel, -W / 2 + 0.01, -W / 2 + 0.01 + mx, 0.02, Ht - 0.04, 0.066, 0.018, 0.022, 0.015);
        for (x = 0.04; x < Ht - 0.06; x += 0.06) c.caixa(v.Painel, -W / 2 + 0.01 + mx / 2, x, 0.079, mx, 0.02, 0.01);
      }
      var rw = cl(num(v.Rack_largura, W), 0.8, W), rx = num(v.Rack_centro, 0), rh = cl(num(v.Rack_altura, 0.28), 0.18, 0.6), ry = cl(num(v.Rack_cota, 0.26), 0.05, 0.8), rd = cl(num(v.Rack_profundidade, 0.4), 0.25, 0.55);
      var nn = cl(Math.round(num(v.Nichos, 2)), 0, 4), n = Math.max(2, Math.round(rw / 0.55)), wm = rw / n, i, z0 = 0.058, zf = z0 + rd - 0.009;
      c.caixa(v.Corpo, rx, ry, z0 + 0.006, rw, rh, 0.012);
      c.caixaR(v.Painel, rx, ry + rh - 0.028, z0 + rd / 2, rw + 0.02, 0.028, rd, 0.008, { k: 1 });
      c.caixa(v.Corpo, rx, ry, z0 + (rd - 0.02) / 2, rw, 0.018, rd - 0.02);
      for (i = 0; i <= n; i++) c.caixa(v.Corpo, rx - rw / 2 + i * wm + (i === 0 ? 0.009 : (i === n ? -0.009 : 0)), ry + 0.018, z0 + (rd - 0.02) / 2, 0.018, rh - 0.046, rd - 0.02);
      for (i = 0; i < n; i++) if (!(nn > 0 && i >= n - nn)) gaveta(c, "gaveta" + (i + 1), v.Corpo, rx - rw / 2 + wm * (i + 0.5), ry + 0.004, zf, wm - 0.006, rh - 0.036, rd - 0.08, v.Metal);
      c.caixa(LED, rx, ry - 0.01, z0 + rd / 2, rw - 0.12, 0.01, 0.014);
      if (v.Espelho) {
        var ew = cl(num(v.Espelho_largura, 0.55), 0.3, 1.2), ex = num(v.Espelho_centro, 0);
        c.caixa(v.Metal, ex, 0.66, 0.064, ew + 0.04, 2.00, 0.012); c.caixa(LED, ex, 0.672, 0.067, ew + 0.016, 1.976, 0.012); c.caixa(MAT.ESPELHO, ex, 0.684, 0.071, ew - 0.008, 1.952, 0.01);
      }
    }
  });

  /* ================================================================ 3. CRISTALEIRA COM NICHOS E APARADOR */
  def({
    id: "ra-casa-cristaleira", moveis: true, nome: "Cristaleira com portas de vidro, nichos e aparador",
    descricao: "Coluna de nichos, cristaleira com portas de vidro em perfil metálico e prateleiras iluminadas, aparador baixo com portas e prateleiras suspensas, sobre base de alvenaria.",
    parametros: [C("Largura", 2.24, SOB), C("Altura", 2.45), C("Profundidade", 0.46), C("Base", 0.15, "Base de alvenaria"), C("Largura_nichos", 0.36), C("Largura_vidro", 0.82), C("Altura_aparador", 0.71),
      N("Prateleiras", 4), M("Corpo", MADEIRA), M("Frente", "mdf off-white"), M("Vidro", "vidro fume"), M("Metal", "latão"), M("Tampo", MADEIRA), M("Soco", "quartzo branco")]
      .concat(ident("Clássico leve, madeira, vidro fumê e latão", "Cristaleira com aparador para louças e bebidas.",
        "Dobradiças de 110° com amortecimento; portas de vidro temperado 4 mm em perfil metálico acabamento latão escovado; puxadores ponto em latão; fita de LED lateral 3000 K.")),
    tipos: [T("c224", "Cristaleira 2,24 m", {}), T("c260", "Cristaleira 2,60 m", { Largura: 2.60 })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.24), 1.6, 4), Ht = cl(num(v.Altura, 2.45), 1.8, 3), D = cl(num(v.Profundidade, 0.46), 0.3, 0.6), hb = cl(num(v.Base, 0.15), 0, 0.3);
      var wn = cl(num(v.Largura_nichos, 0.36), 0.25, 0.6), wv = cl(num(v.Largura_vidro, 0.82), 0.5, 1.4), wa = W - wn - wv, np = cl(Math.round(num(v.Prateleiras, 4)), 2, 8), e = 0.018, i;
      c.caixa(v.Soco, 0, 0, D / 2 - 0.02, W, hb, D - 0.04);
      var xn = -W / 2 + wn / 2, xv = -W / 2 + wn + wv / 2, xa = W / 2 - wa / 2, hu = Ht - hb;
      H.carcaca(c, v.Corpo, xn, hb, D / 2, wn, hu, D);
      for (i = 1; i < 5; i++) c.caixa(v.Corpo, xn, hb + i * hu / 5, D / 2, wn - 2 * e, e, D - 0.01);
      H.carcaca(c, v.Corpo, xv, hb, (D - 0.03) / 2, wv, hu, D - 0.03);
      for (i = 1; i <= np; i++) {
        var yp = hb + i * hu / (np + 1);
        c.caixa(MAT.VIDRO, xv, yp, (D - 0.06) / 2, wv - 2 * e, 0.008, D - 0.08);
        c.caixa(v.Metal, xv, yp, D - 0.075, wv - 2 * e, 0.008, 0.008);
      }
      [-1, 1].forEach(function (s) { c.caixa(LED, xv + s * (wv / 2 - e - 0.006), hb + 0.03, D - 0.09, 0.008, hu - 0.06, 0.012); });
      var wp = wv / 2;
      [-1, 1].forEach(function (s, k) {
        var x = xv + s * wp / 2, w = wp - 0.006, y = hb + 0.004, h = hu - 0.008, z = D - 0.012, f = 0.028;
        H.giro(c, "vidro" + (k + 1), x + s * w / 2, y + h / 2, z, s, function () {
          c.caixa(v.Metal, x - w / 2 + f / 2, y, z, f, h, 0.022); c.caixa(v.Metal, x + w / 2 - f / 2, y, z, f, h, 0.022);
          c.caixa(v.Metal, x, y, z, w - 2 * f, f, 0.022); c.caixa(v.Metal, x, y + h - f, z, w - 2 * f, f, 0.022);
          c.caixa(v.Vidro, x, y + f, z, w - 2 * f, h - 2 * f, 0.005);
          c.caixa(v.Metal, x - s * (w / 2 - 0.014), y + h * 0.42, z + 0.018, 0.012, 0.30, 0.012);
        });
      });
      var ha = cl(num(v.Altura_aparador, 0.71), 0.5, 0.95), na = Math.max(2, Math.round(wa / 0.55)), wm = wa / na;
      c.caixa(v.Corpo, xa, hb, (D - 0.03) / 2, wa, ha, D - 0.03);
      for (i = 0; i < na; i++) {
        var x = xa - wa / 2 + wm * (i + 0.5), lado = i % 2 ? 1 : -1;
        (function (xp, l, k) {
          H.giro(c, "porta" + k, xp + l * (wm - 0.008) / 2, hb + ha / 2, D - 0.021, l, function () {
            H.porta(c, v.Frente, xp, hb + 0.006, D - 0.021, wm - 0.008, ha - 0.012, 0.018, "friso");
            c.cil(v.Metal, xp - l * (wm / 2 - 0.06), hb + ha - 0.1, D - 0.012, 0.016, 0.022, { seg: 14, rotX: 90 });
          });
        })(x, lado, i + 1);
      }
      c.caixaR(v.Tampo, xa, hb + ha, D / 2, wa, 0.035, D, 0.006, { k: 1 });
      [1.45, 1.85].forEach(function (yy) {
        c.caixaR(v.Tampo, xa, yy, 0.16, wa, 0.032, 0.32, 0.006, { k: 1 });
        c.caixa(LED, xa, yy - 0.01, 0.24, wa - 0.08, 0.01, 0.012);
      });
    }
  });

  /* ================================================================ 4. BANCADA LINEAR DE COZINHA */
  def({
    id: "ra-casa-bancada-cozinha", moveis: true, categoria: "cozinha", nome: "Bancada de cozinha linear com cooktop, churrasqueira, coifa e aéreo",
    descricao: "Cozinha em linha: gavetões sobre base de alvenaria, pedra clara, churrasqueira a carvão embutida, cooktop, coifa de inox com duto até o forro e aéreo com portas de vidro e LED. A torneira e a cuba ficam na ilha.",
    parametros: [C("Comprimento", 4.44, SOB), C("Profundidade", 0.70), C("Altura_bancada", 0.90), C("Base", 0.15, "Base de alvenaria"), C("Rodabanca", 0.10),
      B("Churrasqueira", true), B("Cooktop", true), C("Coifa_largura", 1.80, "0 = sem coifa"), C("Coifa_cota", 1.80), C("Coifa_topo", 3.80, "O duto encosta no forro"), C("Coifa_corpo", 0.28, "Altura do corpo"),
      B("Aereo", true), C("Aereo_cota", 1.80), C("Aereo_altura", 1.06), C("Aereo_profundidade", 0.44),
      M("Corpo", "mdf grafite"), M("Pedra", "marmore branco"), M("Aereo_corpo", MADEIRA), M("Vidro", "vidro fume"), M("Metal", "latão"), M("Coifa", "inox")]
      .concat(ident("Contemporâneo, grafite, pedra clara e latão", "Parede de cozinha e churrasco em uma só linha, com aéreo sobre a janela.",
        "Corrediças telescópicas com amortecimento; perfil puxador slim em latão escovado; dobradiças com amortecimento no aéreo; fita de LED 3000 K; grelha em inox e fundo refratário.")),
    tipos: [T("k444", "Linha 4,44 m", {}), T("k360", "Linha 3,60 m", { Comprimento: 3.60 })],
    gerar: function (c, v) {
      var L = cl(num(v.Comprimento, 4.44), 2.4, 6), D = cl(num(v.Profundidade, 0.7), 0.55, 0.9), Ht = cl(num(v.Altura_bancada, 0.9), 0.85, 1.05), hb = cl(num(v.Base, 0.15), 0.05, 0.2), e = 0.04;
      var yt = Ht - e, zf = D - 0.029, i, x0 = -L / 2;
      var fr = [0.83, 0.81, 0.81, 0.22, 0.78, 0.99], soma = 0, x = x0;
      for (i = 0; i < fr.length; i++) soma += fr[i];
      c.caixa(MAT.PEDRA, 0, 0, D / 2 - 0.06, L, hb, D - 0.12);
      var xch = x0 + 0.50, xck = x0 + 1.34, ych = v.Churrasqueira ? Ht - 0.24 : yt;
      for (i = 0; i < fr.length; i++) {
        var w = L * fr[i] / soma, xm = x + w / 2, topo = v.Churrasqueira && xm < x0 + 0.9 ? ych : yt, hc = topo - hb;
        c.caixa(v.Corpo, xm, hb, (D - 0.04) / 2, w, hc, D - 0.04);
        if (fr[i] < 0.3) {                                                                             /* porta-temperos: frente alta que sai inteira */
          (function (xp, wp, hp) {
            H.gaveta(c, "temperos", (D - 0.1) * 0.8, function () { H.porta(c, v.Corpo, xp, hb + 0.004, zf, wp - 0.006, hp - 0.008, 0.018, "liso"); H.puxador(c, xp, hb + hp - 0.14, zf + 0.009, 0.18, true, v.Metal); });
          })(xm, w, hc);
        } else if (i === fr.length - 1) c.caixa(v.Corpo, xm, hb + 0.004, zf, w - 0.006, hc - 0.008, 0.018);       /* painel fixo */
        else {
          var h2 = (hc - 0.012) / 2;
          gaveta(c, "gaveta" + (i + 1) + "a", v.Corpo, xm, hb + 0.004, zf, w - 0.006, h2, D - 0.14, v.Metal);
          gaveta(c, "gaveta" + (i + 1) + "b", v.Corpo, xm, hb + 0.008 + h2, zf, w - 0.006, h2, D - 0.14, v.Metal);
        }
        x += w;
      }
      tampo(c, v.Pedra, x0, L / 2, 0, D, yt, e, v.Churrasqueira ? [{ x: xch, z: D / 2 + 0.02, w: 0.70, d: D - 0.22 }] : []);
      c.caixa(v.Pedra, 0, Ht, 0.01, L, num(v.Rodabanca, 0.1), 0.02);
      if (v.Churrasqueira) {
        var cw = 0.70, cd = D - 0.22, cz = D / 2 + 0.02;
        c.caixa(MAT.TIJOLO, xch, ych, cz, cw, 0.03, cd);
        [-1, 1].forEach(function (s) { c.caixa(MAT.TIJOLO, xch + s * (cw / 2 - 0.02), ych + 0.03, cz, 0.04, Ht - ych - 0.035, cd); c.caixa(MAT.TIJOLO, xch, ych + 0.03, cz + s * (cd / 2 - 0.02), cw - 0.08, Ht - ych - 0.035, 0.04); });
        for (i = 0; i < 5; i++) c.caixaR(MAT.PRETO, xch - 0.2 + i * 0.1, ych + 0.03, cz + (i % 2 ? 0.04 : -0.03), 0.08, 0.05, 0.11, 0.02, { k: 1, rotY: i * 37 });
        for (i = 0; i < 13; i++) c.cilH(MAT.INOX, xch - 0.30 + i * 0.05, Ht + 0.012, cz, 0.005, cd - 0.08, "z", { seg: 6 });
        [-1, 1].forEach(function (s) { c.caixa(MAT.INOX, xch, Ht, cz + s * (cd / 2 - 0.035), cw - 0.06, 0.018, 0.014); });
        c.caixa(MAT.VIDRO, xch + cw / 2 + 0.04, Ht, cz, 0.012, 0.28, cd + 0.04);
      }
      if (v.Cooktop) {
        c.caixaR(MAT.TELA, xck, Ht, D / 2 + 0.02, 0.75, 0.012, 0.50, 0.004, { k: 1 });
        [[-0.24, -0.12, 0.05], [-0.24, 0.12, 0.04], [0, 0, 0.065], [0.24, -0.12, 0.04], [0.24, 0.12, 0.05]].forEach(function (q) {
          c.cil(MAT.PRETO, xck + q[0], Ht + 0.012, D / 2 + 0.02 + q[1], q[2], 0.012, { seg: 16 });
          c.caixa(MAT.PRETO, xck + q[0], Ht + 0.028, D / 2 + 0.02 + q[1], q[2] * 2.4, 0.012, 0.012);
          c.caixa(MAT.PRETO, xck + q[0], Ht + 0.028, D / 2 + 0.02 + q[1], 0.012, 0.012, q[2] * 2.4);
        });
        for (i = 0; i < 5; i++) c.cil(MAT.INOX, xck - 0.2 + i * 0.1, Ht + 0.012, D / 2 + 0.24, 0.014, 0.016, { seg: 10 });
      }
      var cwc = cl(num(v.Coifa_largura, 1.8), 0, L), yc = num(v.Coifa_cota, 1.8), yct = num(v.Coifa_topo, 3.76);
      if (cwc > 0.3 && yct > yc + 0.3) {
        var xc = x0 + cwc / 2;
        /* corpo baixo + duto: a caixa maciça do corpo até o teto pesava como um bloco preto sobre a bancada */
        var hc2 = cl(num(v.Coifa_corpo, 0.28), 0.12, 0.6), dc = D - 0.14, dw = 0.42, dd = 0.32;
        c.caixa(v.Coifa, xc, yc + 0.06, dc / 2, cwc, hc2 - 0.06, dc);
        c.caixa(v.Coifa, xc, yc + hc2, dd / 2, dw, yct - yc - hc2, dd);
        c.caixa(MAT.PRETO, xc, yc, dc / 2, cwc, 0.06, dc);
        [-1, 0, 1].forEach(function (s) { c.caixa(MAT.INOX, xc + s * cwc * 0.28, yc - 0.006, dc / 2, cwc * 0.24, 0.006, dc - 0.16); });
        c.caixa(LED, xc, yc - 0.008, dc - 0.05, cwc - 0.2, 0.008, 0.02);
        c.caixa(v.Metal, xc, yc + 0.06, dc + 0.002, cwc, 0.012, 0.004);
      }
      if (v.Aereo) {
        var xa0 = x0 + (cwc > 0.3 ? cwc : 0), wa = L / 2 - xa0, ay = num(v.Aereo_cota, 1.8), ah = cl(num(v.Aereo_altura, 1.06), 0.4, 1.3), ad = cl(num(v.Aereo_profundidade, 0.44), 0.3, 0.55);
        if (wa > 0.4) {
          var na = Math.max(2, Math.round(wa / 0.44)), wm = wa / na, k;
          c.caixa(v.Aereo_corpo, xa0 + wa / 2, ay, 0.008, wa, ah, 0.016);
          [0, ah - 0.018, ah * 0.34, ah * 0.67].forEach(function (yy, q) { c.caixa(q < 2 ? v.Aereo_corpo : MAT.VIDRO, xa0 + wa / 2, ay + yy, (ad - 0.04) / 2, wa, q < 2 ? 0.018 : 0.008, ad - 0.04); });
          for (k = 0; k <= na; k += 2) c.caixa(v.Aereo_corpo, xa0 + Math.min(wa - 0.009, Math.max(0.009, k * wm)), ay + 0.018, (ad - 0.022) / 2, 0.018, ah - 0.036, ad - 0.022);
          for (k = 0; k < na; k++) {
            (function (xp, l, idp) {
              var w = wm - 0.006, z = ad - 0.011, f = 0.022;
              H.giro(c, "aereo" + idp, xp + l * w / 2, ay + ah / 2, z, l, function () {
                c.caixa(v.Metal, xp - w / 2 + f / 2, ay, z, f, ah, 0.02); c.caixa(v.Metal, xp + w / 2 - f / 2, ay, z, f, ah, 0.02);
                c.caixa(v.Metal, xp, ay, z, w - 2 * f, f, 0.02); c.caixa(v.Metal, xp, ay + ah - f, z, w - 2 * f, f, 0.02);
                c.caixa(v.Vidro, xp, ay + f, z, w - 2 * f, ah - 2 * f, 0.005);
              });
            })(xa0 + wm * (k + 0.5), k % 2 ? 1 : -1, k + 1);
          }
          c.caixa(LED, xa0 + wa / 2, ay - 0.008, ad - 0.08, wa - 0.08, 0.008, 0.016);
        }
      }
    }
  });

  /* ================================================================ 5. ILHA COM CUBA E MURETA */
  def({
    id: "ra-casa-ilha", moveis: true, categoria: "cozinha", centro: true, nome: "Ilha de cozinha com cuba, lava-louças e mureta de balcão",
    descricao: "Ilha com gavetas e portas no lado da cozinha, bancada de pedra com cuba de inox, lava-louças com frente de móvel e mureta de 1 m com balcão de pedra em balanço para banquetas. Torneira e ligações entram na hidráulica.",
    parametros: [C("Comprimento", 3.85, SOB), C("Profundidade_armario", 0.66), C("Mureta_espessura", 0.12), C("Mureta_altura", 1.00), C("Balanco", 0.35, "Do balcão, para as banquetas"),
      C("Altura_bancada", 0.90), C("Base", 0.15, "Base de alvenaria"), B("Cuba", true), B("Lava_loucas", true),
      M("Corpo", "mdf grafite"), M("Pedra", "marmore branco"), M("Fechamento", MADEIRA, "Face da mureta voltada para as banquetas"), M("Metal", "latão")]
      .concat(ident("Contemporâneo, grafite, pedra clara e freijó", "Ilha de preparo e refeição rápida, com balcão alto escondendo a bancada.",
        "Corrediças telescópicas com amortecimento; dobradiças com amortecimento; perfil puxador slim em latão escovado; cuba de inox de embutir 50 × 40 cm.")),
    tipos: [T("i385", "Ilha 3,85 m", {}), T("i300", "Ilha 3,00 m", { Comprimento: 3.00 })],
    gerar: function (c, v) {
      var L = cl(num(v.Comprimento, 3.85), 2, 5), da = cl(num(v.Profundidade_armario, 0.66), 0.55, 0.8), em = cl(num(v.Mureta_espessura, 0.12), 0.08, 0.2), bl = cl(num(v.Balanco, 0.35), 0.2, 0.5);
      var hm = cl(num(v.Mureta_altura, 1), 0.95, 1.2), Ht = cl(num(v.Altura_bancada, 0.9), 0.85, 1), hb = cl(num(v.Base, 0.15), 0.05, 0.2), D = da + em + bl, e = 0.04;
      var z1 = D / 2, za = z1 - da, zm = za - em, zf = z1 - 0.029, yt = Ht - e, hc = yt - hb, i;
      c.caixa(MAT.PEDRA, 0, 0, (za + z1) / 2 - 0.05, L - 0.04, hb, da - 0.10);
      var wL = 0.60, w1 = 1.12, w2 = L - w1 - wL - 0.04, x = -L / 2 + 0.02;
      [-1, 1].forEach(function (s) { c.caixa(v.Corpo, s * (L / 2 - 0.01), hb, (za + z1 - 0.02) / 2, 0.02, hc, da - 0.02); });
      /* bloco da esquerda: duas portas e quatro gavetas */
      var zc = (za + z1 - 0.04) / 2, pc = da - 0.04;
      c.caixa(v.Corpo, x + w1 / 2, hb, zc, w1, hc - (v.Cuba ? 0.21 : 0), pc);
      porta(c, "porta1", v.Corpo, x + 0.163, hb + 0.004, zf, 0.32, hc - 0.008, -1, "liso", "topo", v.Metal);
      porta(c, "porta2", v.Corpo, x + 0.493, hb + 0.004, zf, 0.32, hc - 0.008, 1, "liso", "topo", v.Metal);
      var hg = (hc - 0.02) / 4;
      for (i = 0; i < 4; i++) gaveta(c, "gaveta" + (i + 1), v.Corpo, x + 0.89, hb + 0.004 + i * (hg + 0.004), zf, w1 - 0.67, hg, da - 0.12, v.Metal);
      x += w1;
      if (v.Lava_loucas) {
        c.caixa(MAT.INOX, x + wL / 2, hb, zc, wL - 0.008, hc - 0.004, pc);
        c.caixa(v.Corpo, x + wL / 2, hb + 0.004, zf, wL - 0.006, hc - 0.072, 0.018);
        c.caixa(MAT.TELA, x + wL / 2, yt - 0.062, zf, wL - 0.006, 0.056, 0.018);
        c.caixa(v.Metal, x + wL / 2, yt - 0.082, zf + 0.014, wL * 0.75, 0.012, 0.012);
      } else c.caixa(v.Corpo, x + wL / 2, hb, zc, wL, hc, pc);
      x += wL;
      /* bloco da direita: gavetões, duas portas e gavetas */
      c.caixa(v.Corpo, x + w2 / 2, hb, zc, w2, hc, pc);
      var a = w2 * 0.47, b = w2 * 0.34, d = w2 - a - b, h2 = (hc - 0.012) / 2;
      [0, 1].forEach(function (g) { gaveta(c, "gavetao" + (g + 1), v.Corpo, x + a / 2, hb + 0.004 + g * (h2 + 0.004), zf, a - 0.006, h2, da - 0.12, v.Metal); });
      porta(c, "porta3", v.Corpo, x + a + b / 4, hb + 0.004, zf, b / 2 - 0.006, hc - 0.008, -1, "liso", "topo", v.Metal);
      porta(c, "porta4", v.Corpo, x + a + 3 * b / 4, hb + 0.004, zf, b / 2 - 0.006, hc - 0.008, 1, "liso", "topo", v.Metal);
      [0, 1].forEach(function (g) { gaveta(c, "gaveta" + (g + 5), v.Corpo, x + a + b + d / 2, hb + 0.004 + g * (h2 + 0.004), zf, d - 0.006, h2, da - 0.12, v.Metal); });
      var xcuba = -L / 2 + 0.02 + w1 / 2, furo = v.Cuba ? [{ x: xcuba, z: za + da / 2 + 0.02, w: 0.50, d: 0.40 }] : [];
      tampo(c, v.Pedra, -L / 2, L / 2, za, z1, yt, e, furo);
      if (v.Cuba) cuba(c, xcuba, za + da / 2 + 0.02, Ht, 0.50, 0.40, 0.18);
      /* mureta e balcão */
      c.caixa(MAT.CONCRETO, 0, 0, zm + em / 2 + 0.01, L - 0.004, hm, em - 0.02);
      c.caixa(v.Fechamento, 0, hb, zm + 0.01, L, hm - hb, 0.02);
      c.caixa(v.Pedra, 0, 0, zm + 0.01, L, hb, 0.02);
      ripas(c, v.Fechamento, -L / 2 + 0.01, L / 2 - 0.01, hb + 0.02, hm - hb - 0.04, zm - 0.006, 0.04, 0.02, 0.012);
      c.caixa(v.Pedra, 0, Ht, za - 0.005, L, hm - Ht, 0.01);
      c.caixaR(v.Pedra, 0, hm, (-D / 2 + za + 0.015) / 2, L, e, za + 0.015 + D / 2, 0.006, { k: 1 });
      c.caixa(LED, 0, hm - 0.012, zm - 0.06, L - 0.2, 0.01, 0.016);
    }
  });

  /* ================================================================ 6. CABECEIRA ESTOFADA COM CRIADOS SUSPENSOS */
  def({
    id: "ra-casa-cabeceira", moveis: true, nome: "Cabeceira estofada com LED e criados suspensos",
    descricao: "Painel de cabeceira na largura da parede, miolo estofado em gomos verticais, filete de luz indireta e criados suspensos com gaveta de frente ripada. A cama é peça à parte.",
    parametros: [C("Largura", 2.90, SOB), C("Altura", 1.30, "Topo do painel"), C("Vao_do_piso", 0.15), C("Cama_largura", 1.70, "Largura externa da cama"),
      C("Criado_largura", 0.48, "0 = sem criados"), C("Criado_profundidade", 0.40), C("Criado_cota", 0.36, "Do piso à base do criado"), C("Criado_altura", 0.22), C("Criado_vao", 0.02, "Entre a cama e o criado"),
      M("Painel", "mdf off-white"), M("Estofado", "tecido bege"), M("Criado", MADEIRA), M("Metal", "latão")]
      .concat(ident("Contemporâneo acolhedor", "Cabeceira de parede a parede com luz indireta e criados sem pés.",
        "Fixação em sarrafo francês; corrediças ocultas com fecho toque; fita de LED 3000 K no topo; puxador filete em latão escovado.")),
    tipos: [T("cb290", "2,90 m, cama queen", {}), T("cb400", "4,00 m, cama king", { Largura: 4.00, Cama_largura: 2.00, Criado_largura: 0.55 })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.9), 1.4, 6), Ht = cl(num(v.Altura, 1.3), 0.9, 2.8), y0 = cl(num(v.Vao_do_piso, 0.15), 0, 0.4), cama = cl(num(v.Cama_largura, 1.7), 0.9, 2.2);
      var cr = cl(num(v.Criado_largura, 0.48), 0, 0.8), pd = cl(num(v.Criado_profundidade, 0.4), 0.25, 0.55), yc = num(v.Criado_cota, 0.36), hc = cl(num(v.Criado_altura, 0.22), 0.12, 0.4), vao = num(v.Criado_vao, 0.02);
      c.caixa(v.Painel, 0, y0, 0.02, W, Ht - y0, 0.04);
      var we = Math.min(W - 0.04, cama + 0.06), n = Math.max(4, Math.round(we / 0.22)), wg = we / n, i;
      for (i = 0; i < n; i++) c.caixaR(v.Estofado, -we / 2 + wg * (i + 0.5), 0.30, 0.062, wg - 0.006, Ht - 0.33, 0.05, 0.02, { k: 2 });
      c.caixa(LED, 0, Ht, 0.014, W - 0.06, 0.012, 0.016);
      c.caixa(v.Metal, 0, Ht - 0.012, 0.042, W, 0.012, 0.006);
      if (cr < 0.2) return;
      [-1, 1].forEach(function (s, k) {
        var x = s * (cama / 2 + vao + cr / 2);
        if (Math.abs(x) + cr / 2 > W / 2 + 0.001) x = s * (W / 2 - cr / 2);
        c.caixa(v.Criado, x, yc, 0.04 + (pd - 0.06) / 2, cr, hc, pd - 0.06);
        c.caixaR(v.Criado, x, yc + hc, 0.04 + (pd - 0.04) / 2, cr, 0.02, pd - 0.04, 0.004, { k: 1 });
        H.gaveta(c, "criado" + (k + 1), (pd - 0.1) * 0.7, function () {
          c.caixa(v.Criado, x, yc + 0.006, pd - 0.016, cr - 0.008, hc - 0.012, 0.012);
          ripas(c, v.Criado, x - cr / 2 + 0.008, x + cr / 2 - 0.008, yc + 0.006, hc - 0.03, pd - 0.005, 0.015, 0.01, 0.01);
          c.caixa(v.Metal, x, yc + hc - 0.022, pd - 0.004, cr - 0.008, 0.01, 0.012);
          H.gavetaCaixa(c, MADEIRA, x, yc + 0.006, pd - 0.02, cr - 0.008, hc - 0.012, pd - 0.14);
        });
        c.caixa(LED, x, yc - 0.008, pd * 0.6, cr - 0.08, 0.008, 0.012);
      });
    }
  });

  /* ================================================================ 7. ESCRIVANINHA COM ARMÁRIO */
  def({
    id: "ra-casa-escrivaninha", moveis: true, nome: "Escrivaninha com painel e armário",
    descricao: "Bancada de trabalho suspensa sob medida com painel de fundo, gaveteiro e armário aéreo; na versão de armário baixo, a bancada ganha portas até o chão.",
    parametros: [C("Largura", 1.95, SOB), C("Profundidade", 0.48), C("Altura", 0.75), B("Painel", true), C("Painel_altura", 2.04),
      B("Aereo", false), C("Aereo_cota", 1.50), C("Aereo_altura", 0.50), C("Aereo_profundidade", 0.32), B("Gaveteiro", true), B("Armario_baixo", false, "Portas sob o tampo, em vez de vão para as pernas"),
      M("Tampo", MADEIRA), M("Corpo", "mdf off-white"), M("Metal", "latão")]
      .concat(ident("Contemporâneo, madeira e off-white", "Posto de estudo ou trabalho sob medida.",
        "Mãos francesas ocultas; corrediças telescópicas; dobradiças com amortecimento; passa-cabos; perfil puxador em latão escovado; fita de LED sob o aéreo.")),
    tipos: [T("e195", "Quarto 1,95 m com painel", {}), T("e155", "Mesa 1,55 × 0,70 sem painel", { Largura: 1.55, Profundidade: 0.70, Painel: false }), T("a224", "Armário baixo e aéreo 2,24 m", { Largura: 2.24, Profundidade: 0.50, Altura: 0.80, Aereo: true, Armario_baixo: true, Painel_altura: 2.60, Gaveteiro: false })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 1.95), 0.8, 4), D = cl(num(v.Profundidade, 0.48), 0.35, 0.8), Ht = cl(num(v.Altura, 0.75), 0.7, 0.95), yt = Ht - 0.04, i;
      var zp = v.Painel ? 0.018 : 0;
      if (v.Painel) c.caixa(v.Tampo, 0, 0.15, 0.009, W, cl(num(v.Painel_altura, 2.04), 1, 2.8) - 0.15, 0.018);
      c.caixaR(v.Tampo, 0, yt, (zp + D) / 2, W, 0.04, D - zp, 0.005, { k: 1 });
      if (v.Armario_baixo) {
        var n = Math.max(2, Math.round(W / 0.55)), wm = W / n;
        c.caixa(MAT.PRETO, 0, 0, D / 2 - 0.05, W - 0.04, 0.08, D - 0.14);
        c.caixa(v.Corpo, 0, 0.08, (zp + D - 0.03) / 2, W, yt - 0.08, D - 0.03 - zp);
        for (i = 0; i < n; i++) porta(c, "porta" + (i + 1), v.Corpo, -W / 2 + wm * (i + 0.5), 0.084, D - 0.021, wm - 0.008, yt - 0.092, i % 2 ? 1 : -1, "liso", "topo", v.Metal);
      } else {
        [-1, 1].forEach(function (s) { c.caixa(v.Tampo, s * (W / 2 - 0.015), 0, (zp + D - 0.04) / 2, 0.03, yt, D - 0.04 - zp); });
        if (v.Gaveteiro) {
          var gw = 0.42, gx = W / 2 - 0.03 - gw / 2, hg = 0.18;
          c.caixa(v.Corpo, gx, 0.08, (zp + D - 0.08) / 2, gw, 3 * hg + 0.02, D - 0.08 - zp);
          [-1, 1].forEach(function (s) { [0.10, D - 0.14].forEach(function (z) { c.cil(MAT.PRETO, gx + s * (gw / 2 - 0.05), 0, z, 0.025, 0.08, { seg: 8 }); }); });
          for (i = 0; i < 3; i++) gaveta(c, "gaveta" + (i + 1), v.Corpo, gx, 0.09 + i * hg, D - 0.07, gw - 0.008, hg - 0.008, D - 0.16, v.Metal);
        }
      }
      if (v.Aereo) {
        var ay = num(v.Aereo_cota, 1.5), ah = cl(num(v.Aereo_altura, 0.5), 0.3, 0.9), ad = cl(num(v.Aereo_profundidade, 0.32), 0.22, 0.45), na = Math.max(2, Math.round(W / 0.5)), wa = W / na;
        c.caixa(v.Corpo, 0, ay, (zp + ad - 0.02) / 2, W, ah, ad - 0.02 - zp);
        for (i = 0; i < na; i++) porta(c, "aereo" + (i + 1), v.Corpo, -W / 2 + wa * (i + 0.5), ay + 0.004, ad - 0.011, wa - 0.008, ah - 0.008, i % 2 ? 1 : -1, "liso", "base", v.Metal);
        c.caixa(LED, 0, ay - 0.008, ad - 0.07, W - 0.1, 0.008, 0.014);
      }
    }
  });

  /* ================================================================ 8. PRATELEIRAS EM L */
  def({
    id: "ra-casa-prateleiras-l", nome: "Prateleiras em L de despensa e depósito",
    descricao: "Prateleiras de 25 mm em L sobre suportes, na parede do fundo e numa parede lateral.",
    parametros: [C("Largura", 1.59, "Trecho do fundo. " + SOB), C("Comprimento_lateral", 1.20, "Da parede do fundo até a ponta"), C("Profundidade", 0.35), C("Altura", 2.10, "Última prateleira"), C("Primeira", 0.45), N("Prateleiras", 5), C("Espessura", 0.025),
      P("Lado", "texto", "direita", "Construção", "direita ou esquerda: a parede lateral"), M("Corpo", "mdf branco"), M("Suporte", "metal preto")]
      .concat(ident("Utilitário claro", "Armazenagem aberta em L.", "Suportes mão-francesa em aço pintado; parafusos com bucha 8 mm; fitas de borda em todas as faces aparentes.")),
    tipos: [T("l159", "L de 1,59 × 1,20 m", {}), T("l200", "L de 2,00 × 1,50 m", { Largura: 2.00, Comprimento_lateral: 1.50 })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 1.59), 0.6, 4), Ld = cl(num(v.Comprimento_lateral, 1.2), 0.4, 4), D = cl(num(v.Profundidade, 0.35), 0.2, 0.6), Ht = cl(num(v.Altura, 2.1), 1, 2.8), y1 = cl(num(v.Primeira, 0.45), 0.1, 1);
      var n = cl(Math.round(num(v.Prateleiras, 5)), 2, 10), es = cl(num(v.Espessura, 0.025), 0.015, 0.04), s = String(v.Lado || "direita").toLowerCase() === "esquerda" ? -1 : 1, i;
      for (i = 0; i < n; i++) {
        var y = y1 + i * (Ht - y1) / (n - 1) - es;
        c.caixa(v.Corpo, 0, y, D / 2, W, es, D);
        if (Ld > D + 0.05) c.caixa(v.Corpo, s * (W / 2 - D / 2), y, (D + Ld) / 2, D, es, Ld - D);
        [-W / 2 + 0.08, 0, W / 2 - 0.08].forEach(function (x) { c.caixa(v.Suporte, x, y - 0.02, D / 2 - 0.02, 0.02, 0.02, D - 0.06); c.caixa(v.Suporte, x, y - 0.14, 0.006, 0.02, 0.12, 0.012); });
        if (Ld > D + 0.2) c.caixa(v.Suporte, s * (W / 2 - D / 2 + 0.02), y - 0.02, Ld - 0.08, D - 0.06, 0.02, 0.02);
      }
    }
  });

  /* ================================================================ 9. BANCADA DE LAVANDERIA COM TANQUE */
  def({
    id: "ra-casa-lavanderia", moveis: true, nome: "Bancada de lavanderia com tanque, aéreo e armário de vassouras",
    descricao: "Bancada de pedra com tanque de inox embutido, armário baixo sobre base de alvenaria, aéreo com luz e armário alto de vassouras numa ponta. Torneira e ligações entram na hidráulica.",
    parametros: [C("Largura", 2.20, "Total, com o armário alto. " + SOB), C("Profundidade", 0.64), C("Altura", 0.90, "Tampo"), C("Base", 0.15), C("Largura_armario_alto", 0.55, "0 = sem"), C("Altura_armario_alto", 2.55),
      B("Tanque", true), B("Aereo", true), C("Aereo_cota", 1.55), C("Aereo_altura", 0.90), C("Aereo_profundidade", 0.36),
      M("Corpo", "mdf off-white"), M("Frente", "mdf azul"), M("Pedra", "quartzo branco"), M("Metal", "latão")]
      .concat(ident("Contemporâneo claro com frentes azuis", "Lavanderia completa em uma parede.",
        "Dobradiças com amortecimento; puxadores ponto em latão escovado; suporte de vassouras interno; fita de LED sob o aéreo; tanque de inox 50 × 40 cm.")),
    tipos: [T("lv220", "2,20 m", {}), T("lv180", "1,80 m", { Largura: 1.80 })],
    gerar: function (c, v) {
      var W = cl(num(v.Largura, 2.2), 1.2, 4), D = cl(num(v.Profundidade, 0.64), 0.55, 0.75), Ht = cl(num(v.Altura, 0.9), 0.85, 1), hb = cl(num(v.Base, 0.15), 0.05, 0.2);
      var wa = cl(num(v.Largura_armario_alto, 0.55), 0, 0.8), hal = cl(num(v.Altura_armario_alto, 2.55), 1.8, 2.75), e = 0.04, yt = Ht - e, i;
      var xb0 = -W / 2 + wa, wb = W - wa, xbm = xb0 + wb / 2, n = Math.max(2, Math.round(wb / 0.42)), wm = wb / n, zf = D - 0.029, hc = yt - hb;
      c.caixa(MAT.PEDRA, 0, 0, D / 2 - 0.06, W, hb, D - 0.12);
      function ponto(x, y, z) { c.cil(v.Metal, x, y, z, 0.016, 0.022, { seg: 14, rotX: 90 }); }
      var xt = xbm + wb * 0.12, hcx = v.Tanque ? hc - 0.22 : hc;
      c.caixa(v.Corpo, xbm, hb, (D - 0.04) / 2, wb, hcx, D - 0.04);
      for (i = 0; i < n; i++) {
        (function (x, l, k) {
          H.giro(c, "porta" + k, x + l * (wm - 0.008) / 2, hb + hc / 2, zf, l, function () {
            H.porta(c, v.Frente, x, hb + 0.004, zf, wm - 0.008, hc - 0.008, 0.018, "friso"); ponto(x - l * (wm / 2 - 0.07), yt - 0.09, zf + 0.02);
          });
        })(xb0 + wm * (i + 0.5), i % 2 ? 1 : -1, i + 1);
      }
      tampo(c, v.Pedra, xb0, W / 2, 0, D, yt, e, v.Tanque ? [{ x: xt, z: D / 2 + 0.03, w: 0.50, d: 0.40 }] : []);
      if (v.Tanque) cuba(c, xt, D / 2 + 0.03, Ht, 0.50, 0.40, 0.22);
      c.caixa(v.Pedra, xbm, Ht, 0.01, wb, 0.15, 0.02);
      if (wa > 0.3) {
        var xa = -W / 2 + wa / 2;
        c.caixa(v.Corpo, xa, hb, (D - 0.04) / 2, wa, hal - hb, D - 0.04);
        porta(c, "alto", v.Frente, xa, hb + 0.004, zf, wa - 0.008, hal - hb - 0.008, -1, "friso", "vertical", v.Metal);
      }
      if (v.Aereo) {
        var ay = num(v.Aereo_cota, 1.55), ah = cl(num(v.Aereo_altura, 0.9), 0.4, 1.1), ad = cl(num(v.Aereo_profundidade, 0.36), 0.25, 0.45), wu = wb * 0.66, nu = Math.max(2, Math.round(wu / 0.36)), wq = wu / nu;
        c.caixa(v.Corpo, xb0 + wu / 2, ay, (ad - 0.02) / 2, wu, ah, ad - 0.02);
        for (i = 0; i < nu; i++) {
          (function (x, l, k) {
            H.giro(c, "aereo" + k, x + l * (wq - 0.008) / 2, ay + ah / 2, ad - 0.011, l, function () {
              H.porta(c, v.Frente, x, ay + 0.004, ad - 0.011, wq - 0.008, ah - 0.008, 0.018, "friso"); ponto(x - l * (wq / 2 - 0.06), ay + 0.09, ad + 0.004);
            });
          })(xb0 + wq * (i + 0.5), i % 2 ? 1 : -1, i + 1);
        }
        /* nicho e aéreo curto sobre o tanque */
        var wn = wb - wu, xn = W / 2 - wn / 2;
        H.carcaca(c, v.Corpo, xn, ay, ad / 2, wn, 0.34, ad);
        c.caixa(v.Corpo, xn, ay + 0.34, (ad - 0.02) / 2, wn, ah - 0.34, ad - 0.02);
        porta(c, "curto", v.Frente, xn, ay + 0.344, ad - 0.011, wn - 0.008, ah - 0.348, 1, "friso", "cava", v.Metal);
        c.caixa(LED, xbm, ay - 0.008, ad - 0.08, wb - 0.1, 0.008, 0.014);
      }
    }
  });

  FM.registrar();
  if (typeof module !== "undefined" && module.exports) module.exports = FM;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
