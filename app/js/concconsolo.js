/* =====================================================================
 * concconsolo.js — CONSOLO CURTO e DENTE GERBER de concreto armado. Motor PURO (ES5). Cálculo de apoio — o
 * engenheiro responsável confere e assina (ART).
 *
 *   ConcConsolo.calcular({ tipo "consolo"|"gerber", V (kN, característica), H (kN; vazio = 0,16·V), a (cm, da face
 *       até o centro do apoio), b, h (cm; no consolo, na face; no dente, a altura do dente), he (cm, altura na
 *       ponta do consolo; vazio = h/2), hv (cm, altura da viga, só dente), lp, bp (cm, placa de apoio), hp (cm, lado
 *       do pilar, só consolo), cob (cm), fck, phi (mm, tirante), interface "monolitico"|"rugosa"|"lisa", gn })
 *
 * REGRAS E DE ONDE VÊM (⚠ não trocar sem a fonte na mão):
 *  - consolo curto (0,5 < a/d ≤ 1): o tirante é o MAIOR entre
 *      NBR 9062:2017 — As = (0,1 + a/d)·Vd/fyd + Hd/fyd
 *      NBR 6118 (bielas e tirantes) — k = Vd/(b·fcd1); a' = a + (Hd/Vd)·(h − d) + k/2; y = d − √(d² − 2·a'·k);
 *        As = (Vd·y/k + Hd)/fyd; fcd1 = 0,85·αv2·fcd.
 *    Os dois conferem, caso a caso, com os 9 exemplos da Tabela 1 do artigo do CBPE 2025 (abpe.org.br,
 *    trabalhoscbpe2025, ID_035) — guardados em tools/test-conc-consolo.js.
 *  - costura: o maior entre 0,4·As,tir (NBR 6118), 0,4·As,v·2/3 e 0,15 %·b·2d/3 (NBR 9062), em 2/3·d junto ao tirante.
 *  - biela no nó do apoio e pressão sob a placa ≤ 0,72·αv2·fcd (NBR 6118 22.3, nó com um tirante).
 *  - consolo muito curto (a/d ≤ 0,5): atrito-cisalhamento As = (0,8·Vd/μ + Hd)/fyd, μ = 1,4 / 1,0 / 0,6 (NBR
 *    9062:2006, como reproduzida em monografia da UNESP) — A CONFERIR na versão de 2017.
 *  - dente Gerber: o dente é calculado como consolo de cabeça para baixo (tirante no fundo), com a distância até o
 *    CENTRO do grupo de estribos de suspensão; a suspensão leva TODA a reação: As = Vd/fyd — A CONFERIR no detalhe.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function acima5(v) { return Math.ceil(v / 5 - 1e-9) * 5; }
  var PI = Math.PI;
  function area(phi) { return PI * phi * phi / 400; }
  var MU = { monolitico: 1.4, rugosa: 1.0, lisa: 0.6 };

  /* tirante do consolo curto pelas duas normas (cm, kN) */
  function tirante(q) {
    var av = q.av2 != null ? q.av2 : 1 - q.fck / 250, fcd1 = 0.85 * av * q.fcd, fyd = q.fyd;
    var A9062v = (0.1 + q.a / q.d) * q.Vd / fyd, A9062 = A9062v + q.Hd / fyd;
    var k = q.Vd / (q.b * fcd1), al = q.a + (q.Vd > 0 ? q.Hd / q.Vd : 0) * (q.h - q.d) + k / 2, rad = q.d * q.d - 2 * al * k;
    if (rad < 0) return { ok: false, As9062: A9062, As9062v: A9062v, k: k, al: al, fcd1: fcd1 };
    var y = q.d - Math.sqrt(rad), C = q.Vd * y / k, A6118 = (C + q.Hd) / fyd;
    return { ok: true, As6118: A6118, As9062: A9062, As9062v: A9062v, As: Math.max(A6118, A9062), k: k, al: al, y: y, C: C, fcd1: fcd1 };
  }
  /* comprimento de ancoragem reto do tirante em má aderência (NBR 6118 9.4) — cm */
  function ancoragem(phi, fyd, fctd) { return phi / 10 / 4 * fyd / (2.25 * 0.7 * fctd); }

  /* estribos de suspensão agrupados junto à face: x1 = eixo do primeiro, xg = centro do grupo, fim = borda do último (cm) */
  function suspensao(As, hv, cob) {
    var zona = hv / 4, lista = [8, 10, 12.5], i, r = null;
    for (i = 0; i < lista.length; i++) {
      var p = lista[i], n = Math.max(2, Math.ceil(As / (2 * area(p)) - 1e-9)), x1 = cob + p / 20, passo = Math.max(p / 10 + 2, Math.min(5, (zona - cob - p / 10) / (n - 1)));
      r = { As: As, n: n, phi: p, zona: zona, x1: x1, passo: passo, xg: x1 + passo * (n - 1) / 2, fim: x1 + passo * (n - 1) + p / 20 };
      if (r.fim <= zona + 1e-9) return r;
    }
    return r;
  }

  function calcular(e) {
    e = e || {};
    var C = NC(), V = dep("ConcViga", "./concviga.js");
    var tipo = e.tipo === "gerber" ? "gerber" : "consolo", g = tipo === "gerber";
    var Vk = num(e.V, 0), a0 = num(e.a, 0), b = num(e.b, 0), h = num(e.h, 0), cob = num(e.cob, 3), fck = num(e.fck, 30), phi = num(e.phi, 12.5), gn = num(e.gn, 1);
    var lp = num(e.lp, 0), bp = num(e.bp, 0) || b, hv = num(e.hv, 0), hp = num(e.hp, 30), he = num(e.he, 0);
    var mu = MU[e["interface"]] || MU.monolitico;
    if (!(Vk > 0)) return C.invalido("consolo", "Informe a reação vertical característica no apoio.");
    if (!(b > 0 && h > 0)) return C.invalido("consolo", g ? "Informe a largura da viga e a altura do dente." : "Informe a largura e a altura do consolo na face.");
    if (!(a0 > 0)) return C.invalido("consolo", "Informe a distância da face até o centro do apoio.");
    if (!(lp > 0)) return C.invalido("consolo", "Informe o comprimento da placa (aparelho) de apoio.");
    if (!(fck >= 20 && fck <= 50)) return C.invalido("consolo", "fck fora do intervalo do motor (C20 a C50).");
    if (g && !(hv > h)) return C.invalido("consolo", "Informe a altura da viga (maior que a do dente).");
    if (!(gn >= 1)) return C.invalido("consolo", "O coeficiente γn não pode ser menor que 1.");
    var mat = V.material(fck); if (!mat.ok) return C.invalido("consolo", mat.motivo);
    var d = h - cob - 0.63 - phi / 20; if (!(d >= 5)) return C.invalido("consolo", "Altura pequena demais para o cobrimento.");
    var fyd = Math.min(mat.fyd, 43.5), Vd = 1.4 * gn * Vk, sus = g ? suspensao(Vd / fyd, hv, cob) : null;
    /* ⚠ no dente, a biela sobe até o CENTRO do grupo de estribos de suspensão, não até o primeiro deles */
    var a = g ? a0 + sus.xg : a0, lc = acima5(a0 + lp / 2 + 5);
    var he0 = g ? h : (he || acima5(h / 2));
    var Hk = e.H == null || e.H === "" ? null : Math.max(0, num(e.H, 0)), Hpad = Hk == null; if (Hpad) Hk = 0.16 * Vk;
    var Hd = 1.4 * gn * Hk, ad = a / d;
    if (ad > 1) return C.invalido("consolo", "a/d = " + fmt(ad, 2) + " maior que 1: isso é uma viga em balanço, não um consolo curto. Aumente a altura ou calcule como viga.");
    var muito = ad <= 0.5 + 1e-9, av2 = 1 - fck / 250;

    var res = C.novo("consolo");
    res.norma("ABNT NBR 9062:2017 (consolos)").norma("ABNT NBR 6118 (22, bielas e tirantes)");
    res.premissa("Peça", g ? "dente Gerber (dente no topo da extremidade da viga)" : "consolo engastado no pilar, moldado junto", "projetista");
    res.premissa("Materiais", "C" + fck + ", CA-50; γf 1,4, γc 1,4, γs 1,15, γn " + fmt(gn, 2), "NBR 6118");
    res.premissa("Força horizontal", fmt(Hk, 1) + " kN" + (Hpad ? " (0,16·V, usado para aparelho elastomérico)" : ""), Hpad ? "a conferir na NBR 9062 para o seu apoio" : "projetista");
    var tir, As, AsV, t = null, sig = null, th = null, fcd3 = 0.72 * av2 * mat.fcd;
    if (muito) {
      /* ⚠ nunca menos que o consolo no limite a/d = 0,5: sem isto, encurtar o braço um milímetro baixava o tirante de um salto */
      var tm = tirante({ Vd: Vd, Hd: Hd, a: a, d: d, h: h, b: b, fck: fck, fcd: mat.fcd, fyd: fyd });
      AsV = Math.max(0.8 * Vd / (mu * fyd), tm.As9062v); As = Math.max(AsV + Hd / fyd, tm.ok ? tm.As6118 : 0);
      if (!tm.ok) res.ver("Biela comprimida (equilíbrio)", 1, 0, "", { obs: "o concreto da biela não fecha o equilíbrio: aumente a altura, a largura ou o fck" });
      res.premissa("Modelo", "consolo muito curto (a/d ≤ 0,5): atrito-cisalhamento, μ = " + fmt(mu, 1), "NBR 9062:2006 — a conferir");
      res.ver("Tensão de cisalhamento", Vd / (b * d) * 10, Math.min(0.175 * mat.fcd * 10, 6), "MPa", { norma: "NBR 9062", fonte: "τ = Vd/(b·d) ≤ 0,175·fcd ≤ 6 MPa — a conferir" });
      tir = As;
    } else {
      t = tirante({ Vd: Vd, Hd: Hd, a: a, d: d, h: h, b: b, fck: fck, fcd: mat.fcd, fyd: fyd });
      res.premissa("Modelo", "consolo curto (0,5 < a/d ≤ 1): biela e tirante, o maior entre NBR 6118 e NBR 9062", "NBR 6118 22; NBR 9062:2017");
      if (!t.ok) { res.ver("Biela comprimida (equilíbrio)", 1, 0, "", { obs: "o concreto da biela não fecha o equilíbrio: aumente a altura, a largura ou o fck" }); As = t.As9062; AsV = t.As9062v; }
      else {
        As = t.As; AsV = t.As9062v;
        /* nó do apoio: a biela inclinada entra com a largura lp·senθ + u·cosθ (u = faixa do tirante) */
        th = Math.atan2(Vd, t.C); var u = 2 * (h - d), w = lp * Math.sin(th) + u * Math.cos(th), F = Math.sqrt(Vd * Vd + t.C * t.C);
        sig = F / (b * w) * 10;
        res.ver("Biela inclinada no nó do apoio", sig, fcd3 * 10, "MPa", { norma: "NBR 6118", item: "22.3", fonte: "σ = Fc/(b·(lp·senθ + u·cosθ)) ≤ 0,72·αv2·fcd" });
      }
      tir = As;
    }
    res.ver("Pressão sob a placa de apoio", Vd / (lp * bp) * 10, fcd3 * 10, "MPa", { norma: "NBR 6118", item: "22.3", fonte: "σ = Vd/(lp·bp) ≤ 0,72·αv2·fcd" });
    res.ver("Placa dentro da largura", bp, b, "cm", {});
    var fyk = 50, fckK = fck / 10, omega = tir * fyk / (b * d * fckK), AsMin = 0.04 * b * d * fckK / fyk;
    if (omega < 0.04) { res.premissa("Armadura mínima do tirante", "ω = 0,04 → " + fmt(AsMin, 2) + " cm²", "NBR 9062 — a conferir"); tir = AsMin; }
    res.ver("Taxa mecânica do tirante (ω)", tir * fyk / (b * d * fckK), 0.15, "", { norma: "NBR 9062", fonte: "0,04 ≤ ω ≤ 0,15 — a conferir", soAviso: true });

    /* barras do tirante: laços horizontais (2 pernas cada), numa camada; se não couber, falha */
    var nL = Math.max(1, Math.ceil(tir / (2 * area(phi)) - 1e-9)), n = 2 * nL, livre = Math.max(2, phi / 10), largura = n * phi / 10 + (n - 1) * livre + 2 * cob + 2 * 0.63;
    res.ver("Tirante cabe na largura (" + n + " pernas)", largura, b, "cm", { obs: largura > b ? "aumente a largura ou a bitola" : "" });

    /* costura: horizontal, em 2/3·d junto ao tirante */
    var AsC = muito ? Math.max(0.5 * tir, 0.0015 * b * 2 * d / 3) : Math.max(0.4 * tir, 0.4 * AsV * 2 / 3, 0.0015 * b * 2 * d / 3);
    var phiC = 6.3, nC = Math.max(2, Math.ceil(AsC / (2 * area(phiC)) - 1e-9));
    if (2 * d / 3 / nC < 7.5) { phiC = 8; nC = Math.max(2, Math.ceil(AsC / (2 * area(phiC)) - 1e-9)); }
    /* estribos verticais do consolo: 0,14 %·b no comprimento e ≥ 20 % do tirante */
    var AsW = Math.max(0.0014 * b * lc, 0.2 * tir), nW = Math.max(2, Math.ceil(AsW / (2 * area(6.3)) - 1e-9));
    if (g) {
      res.premissa("Braço do dente", "até o centro da suspensão: " + fmt(a0, 1) + " + " + fmt(sus.xg, 1) + " = " + fmt(a, 1) + " cm", "OrçaPRO");
      res.ver("Suspensão cabe junto à face (h/4)", sus.fim, sus.zona, "cm", { obs: "a faixa h/4 é a conferir", soAviso: true });
      res.ver("Dente com pelo menos meia altura da viga", hv / 2, h, "cm", { soAviso: true, obs: "regra de boa prática — a conferir" });
      res.pendencia("Ancorar a armadura longitudinal de baixo da viga atrás da suspensão (não calculada aqui).");
      res.pendencia("Suspensão com toda a reação (As = Vd/fyd) e posição h/4: a conferir no texto da norma.");
    } else res.ver("Altura na ponta ≥ h/2", h / 2, he0, "cm", { soAviso: true, obs: "NBR 9062 — a conferir" });
    res.ver("Placa dentro do " + (g ? "dente" : "consolo"), a0 + lp / 2, lc - cob, "cm", {});

    var lb = ancoragem(phi, fyd, mat.fctd);
    if (gn <= 1) res.pendencia("γn = 1,0: em peça pré-moldada a NBR 9062 pode exigir mais; confirmar e informar.");
    res.pendencia("Ancorar o tirante na ponta com laço ou barra transversal soldada (conferir o raio do laço).");
    res.pendencia("Texto das normas não lido: fórmulas conferidas por publicações abertas; os itens marcados estão a conferir.");
    if (!g) res.pendencia("Verificar o pilar para a reação excêntrica (momento Vd·(a + hp/2) no pilar).");

    /* ------------------------------------------------ posições (cm; x=0 na face, z no meio da largura, y para cima) */
    var geo = { a: a0, aCalc: a, d: d, h: h, he: he0, hv: g ? hv : h, hp: g ? 0 : hp, b: b, lc: lc, lp: lp, bp: bp, cob: cob, yBase: g ? hv - h : 0 };
    var NA = dep("NativArmadura", "./nativarmadura.js");
    var baixo = geo.yBase, topo = baixo + h;
    var yT = g ? baixo + cob + 0.63 + phi / 20 : topo - cob - 0.63 - phi / 20;
    /* ⚠ no dente, a ancoragem conta a partir do centro da suspensão (é ali que a biela entrega a força), não da face */
    var xi = g ? -Math.max(lb + sus.xg, hv / 2) : -Math.max(5, hp - cob), desce = g ? 0 : Math.max(10 * phi / 10, lb - (hp - cob));
    var largU = b - 2 * cob - 2 * 0.63 - phi / 10, zs = [], i;
    for (i = 0; i < n; i++) zs.push(n === 1 ? 0 : -largU / 2 + largU * i / (n - 1));
    function laco(z1, z2) {
      var pts = [[lc - cob - 1, yT, z1], [lc - cob - 1, yT, z2], [xi, yT, z2]];
      pts.unshift([xi, yT, z1]);
      if (desce > 0) { pts.unshift([xi, yT - desce, z1]); pts.push([xi, yT - desce, z2]); }
      return pts;
    }
    var p1 = laco(zs[0], zs[1]), cop = [], compT = Math.round(2 * (lc - cob - 1 - xi) + Math.abs(zs[1] - zs[0]) + 2 * desce);
    for (i = 0; i < nL; i++) cop.push([0, 0, zs[2 * i] - zs[0]]);
    var posicoes = [NA.posicao({ id: "N1", elemento: g ? "dente" : "consolo", nome: "Tirante (laços horizontais)", phi: phi, pontos: p1, copias: cop, comprimentoCm: compT })];
    /* costura: U horizontais a partir do tirante, para dentro da altura */
    var passoC = (2 * d / 3) / nC, sinal = g ? 1 : -1, costura = [], zc = b / 2 - cob - 0.3;
    for (i = 1; i <= nC; i++) {
      var y = yT + sinal * i * passoC, xf = lc - cob;
      if (!g && h - he0 > 0) xf = Math.min(xf, Math.max(a0 / 2, (y - cob) * lc / (h - he0)));
      costura.push({ y: y, xf: xf });
    }
    var cMed = costura.reduce(function (s, c) { return s + c.xf; }, 0) / costura.length;
    var cpts = [[g ? xi : -(hp - cob), costura[0].y, -zc], [costura[0].xf, costura[0].y, -zc], [costura[0].xf, costura[0].y, zc], [g ? xi : -(hp - cob), costura[0].y, zc]];
    var copC = costura.map(function (c) { return [0, c.y - costura[0].y, 0]; });
    posicoes.push(NA.posicao({ id: "N2", elemento: g ? "dente" : "consolo", nome: "Costura (U horizontais)", phi: phiC, pontos: cpts, copias: copC, comprimentoCm: Math.round(2 * (cMed - cpts[0][0]) + 2 * zc + 10) }));
    /* estribos verticais fechados ao longo do consolo/dente */
    function estribo(x, y0, y1, zz) { return [[x, y0, -zz], [x, y1, -zz], [x, y1, zz], [x, y0, zz], [x, y0, -zz]]; }
    var xs = [], hs = [], zz = b / 2 - cob - 0.3;
    for (i = 0; i < nW; i++) {
      var x = cob + (lc - 2 * cob) * (nW === 1 ? 0.5 : i / (nW - 1)), yb = g ? baixo + cob : (h - he0) * x / lc + cob;
      xs.push(x); hs.push([yb, topo - cob]);
    }
    var mh = hs.reduce(function (s, q) { return s + q[1] - q[0]; }, 0) / nW;
    posicoes.push(NA.posicao({ id: "N3", elemento: g ? "dente" : "consolo", nome: "Estribos verticais", phi: 6.3, pontos: estribo(xs[0], hs[0][0], hs[0][1], zz), copias: xs.map(function (x, i) { return [x - xs[0], 0, 0]; }), comprimentoCm: Math.round(2 * mh + 4 * zz + 10) }));
    var estribosVert = xs.map(function (x, i) { return estribo(x, hs[i][0], hs[i][1], zz); });
    if (sus) {
      var xsS = [], zz2 = b / 2 - cob;
      for (i = 0; i < sus.n; i++) xsS.push(-sus.x1 - i * sus.passo);
      posicoes.push(NA.posicao({ id: "N4", elemento: "viga", nome: "Suspensão (estribos fechados junto à face)", phi: sus.phi, pontos: estribo(xsS[0], cob, hv - cob, zz2), copias: xsS.map(function (x) { return [x - xsS[0], 0, 0]; }), comprimentoCm: Math.round(2 * (hv - 2 * cob) + 4 * zz2 + 15) }));
    }
    var tabela = dep("ConcDetalhe", "./concdetalhe.js").tabelaAco(posicoes);
    var vol = (g ? b * h * lc : b * lc * (h + he0) / 2) / 1e6;
    return res.fechar({ assinatura: C.assinatura(e), tipo: tipo, Vk: Vk, Hk: Hk, Hpad: Hpad, Vd: Vd, Hd: Hd, ad: ad, muitoCurto: muito, geo: geo,
      tirante: { As: tir, n: n, phi: phi, As6118: t && t.ok ? t.As6118 : null, As9062: t ? t.As9062 : null, k: t && t.k, y: t && t.y, teta: th == null ? null : th * 180 / PI, sigma: sig, lb: lb },
      costura: { As: AsC, n: nC, phi: phiC, faixa: 2 * d / 3, passo: passoC }, estribos: { As: AsW, n: nW, phi: 6.3, linhas: estribosVert }, suspensao: sus, costuraLinhas: costura,
      detalhe: { posicoes: posicoes, tabela: tabela }, quantitativos: { concretoM3: vol, acoKg: tabela.totalKg } });
  }

  var ConcConsolo = { calcular: calcular, tirante: tirante, ancoragem: ancoragem };
  global.ConcConsolo = ConcConsolo;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcConsolo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
