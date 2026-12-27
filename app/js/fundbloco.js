/* =====================================================================
 * fundbloco.js — BLOCO SOBRE ESTACAS (1 a 6) de concreto armado: carga em cada estaca, altura pela inclinação da biela,
 * tensões nas bielas, tirantes, armaduras complementares, ancoragem e armadura em 3D. Motor PURO (ES5, sem DOM).
 * Cálculo de apoio — o engenheiro responsável confere e assina (ART). Números em js/funddados.js, cada um com fonte.
 * Método: Blévot (bielas e tirantes), como em Bastos, "Blocos de fundação" (UNESP). Conferido com os Ex. 1 e 3 da
 * apostila (tools/test-fund-bloco.js). Arranjos em planta iguais aos do modelo (BimFundacao.arranjo).
 *
 *   FundBloco.calcular({ pilar:{ap,bp,phi,gancho,n}, cargas:{N,MA,MB,HA,HB}, estaca:{tipo,d,Radm,L,n,e},
 *                        mat:{fck,cob}, geo:{h}, opc:{kmaj,KR,dLinha} })
 *   Unidades: cm na geometria, kN e kN·m nas ações (características), mm nas bitolas, L em m. A = x (lado ap do pilar).
 *
 * ⚠ 6 estacas é o retangular 2×3 do modelo: a apostila não dá fórmula fechada para ele, então os tirantes saem do
 *   equilíbrio da treliça (a mesma conta que, em 2 e 4 estacas, reproduz Blévot). Vira premissa declarada.
 * ⚠ Momento numa direção sem estacas para equilibrá-lo (1 estaca; 2 estacas fora da linha) NÃO é absorvido pelo
 *   bloco: vira pendência (viga de travamento), nunca some calado.
 * ⚠ A estaca em si (tensão no concreto, armadura da NBR 6122) não é verificada: a carga admissível é informada.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("FundDados", "./funddados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function NA() { return dep("NativArmadura", "./nativarmadura.js"); }
  function BF() { return dep("BimFundacao", "./bimfundacao.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function cv(k, d) { var X = D(); return X ? X.v(k, d) : d; }
  function fonte(k) { var X = D(); return X ? X.fonteDe(k) : ""; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function teto(v, p) { return Math.ceil(v / p - 1e-7) * p; }
  function areaBarra(phi) { return Math.PI * phi * phi / 400; }
  var BIT = [6.3, 8, 10, 12.5, 16, 20, 25];
  var TIPOS = { premoldada: "Pré-moldada", moldada: "Moldada no local" };

  /* posições em cm, centro do bloco no eixo do pilar (o triângulo tem o centroide no pilar) */
  function posicoesEstacas(n, e) { return BF().arranjo(n, e).map(function (q) { return { u: q[0], w: q[1] }; }); }

  /* reação em cada estaca: Ri = Kmaj·N/n ± M·u/Σu² ± M·w/Σw² (M em kN·m, u em m) */
  function reacoes(ests, P, MA, MB) {
    var su = 0, sw = 0; ests.forEach(function (s) { su += Math.pow(s.u / 100, 2); sw += Math.pow(s.w / 100, 2); });
    return ests.map(function (s) { return P / ests.length + (su > 1e-12 ? MA * (s.u / 100) / su : 0) + (sw > 1e-12 ? MB * (s.w / 100) / sw : 0); });
  }

  /* distância horizontal do ponto de partida da biela no pilar até a estaca (define α) */
  function braco(n, e, ap, bp, apEq) {
    if (n === 2) return e / 2 - ap / 4;
    if (n === 3) return e * Math.sqrt(3) / 3 - 0.3 * apEq;
    if (n === 4 || n === 5) return (e / 2 - apEq / 4) * Math.SQRT2;
    if (n === 6) return Math.sqrt(Math.pow(e - ap / 4, 2) + Math.pow(e / 2 - bp / 4, 2));
    return 0;
  }
  /* faixa de d da fonte para cada arranjo (45° a 55°) */
  function faixaD(n, e, ap, bp, apEq) {
    if (n === 2) return [0.5 * (e - ap / 2), 0.71 * (e - ap / 2)];
    if (n === 3) return [0.58 * (e - apEq / 2), 0.825 * (e - apEq / 2)];
    if (n === 4 || n === 5) return [0.71 * (e - apEq / 2), e - apEq / 2];
    var r = braco(n, e, ap, bp, apEq); return [r, r * Math.tan(cv("blocoAnguloMax", 55) * Math.PI / 180)];
  }

  function geometria(e, ctx) {
    var n = ctx.n, ests = posicoesEstacas(n, ctx.e), borda = n === 1 ? cv("blocoBordaUmaCm", 10) : cv("blocoBordaEstacaCm", 15), mu = 0, mw = 0;
    ests.forEach(function (s) { mu = Math.max(mu, Math.abs(s.u)); mw = Math.max(mw, Math.abs(s.w)); });
    var Bx = teto(Math.max(2 * (mu + ctx.de / 2 + borda), ctx.ap + 2 * 10), 5), Wz = teto(Math.max(2 * (mw + ctx.de / 2 + borda), ctx.bp + 2 * 10), 5);
    var apEq = Math.sqrt(ctx.ap * ctx.bp), aest = Math.sqrt(Math.PI) / 2 * ctx.de;
    var dL = num(ctx.dLinha, 0) > 0 ? num(ctx.dLinha) : Math.max(cv("blocoDlinhaMinCm", 5), Math.round(aest / 5));
    var fx = n === 1 ? [ctx.de, 1.2 * ctx.de] : faixaD(n, ctx.e, ctx.ap, ctx.bp, apEq);
    var h = num(ctx.h, 0);
    if (!(h > 0)) {
      var dAlvo = n === 1 ? cv("blocoUmaDFator", 1.1) * ctx.de : (fx[0] + fx[1]) / 2;
      h = teto(Math.max(dAlvo, ctx.lbPilar) + dL, 5);
    }
    return { ests: ests, borda: borda, Bx: Bx, Wz: Wz, h: h, d: h - dL, dL: dL, faixa: fx, apEq: apEq, aest: aest };
  }

  function invalido(m) { return NC().invalido("bloco", m); }

  function calcular(e) {
    e = e || {};
    var N = NC(), pil = e.pilar || {}, cg = e.cargas || {}, est = e.estaca || {}, mat = e.mat || {}, geo = e.geo || {}, opc = e.opc || {};
    var ap = num(pil.ap, 0), bp = num(pil.bp, 0), Nk = num(cg.N, 0), de = num(est.d, 0), Radm = num(est.Radm, 0), L = num(est.L, 0);
    if (!(ap > 0 && bp > 0)) return invalido("Informe as dimensões do pilar (ap e bp).");
    if (!(Nk > 0)) return invalido("Informe a carga vertical característica do pilar (compressão).");
    if (!(de >= 10)) return invalido("Informe o diâmetro da estaca.");
    if (!(Radm > 0)) return invalido("Informe a carga admissível da estaca (do laudo, da sondagem ou do fabricante).");
    var fck = num(mat.fck, 25), V = VG(), m = V.material(fck, cv("fykMPa", 500), {});
    if (!m || m.ok === false) return invalido((m && m.motivo) || "fck fora do intervalo do motor (C20 a C50).");
    var tipo = est.tipo === "moldada" ? "moldada" : "premoldada", cob = num(mat.cob, cv("blocoCobrimentoCm", 4)), phiP = num(pil.phi, 12.5), gancho = pil.gancho !== false;
    var MA = num(cg.MA, 0), MB = num(cg.MB, 0), HA = num(cg.HA, 0), HB = num(cg.HB, 0), gf = cv("gammaF", 1.4), kmaj = num(opc.kmaj, cv("kmajBloco", 1.1)), KR = num(opc.KR, cv("blocoKR", 0.95));
    var fator = tipo === "moldada" ? cv("blocoEspacamentoMoldada", 3) : cv("blocoEspacamentoPre", 2.5);
    var lbPilar = V.ancoragemNecessaria(phiP, m, 1, 1, { gancho: gancho }).lbNec;
    var nImp = Math.round(num(est.n, 0)), eImp = num(est.e, 0);
    if (nImp < 0 || nImp > 6) return invalido("O bloco vai de 1 a 6 estacas. Para mais estacas é outro cálculo.");
    var apEq = Math.sqrt(ap * bp);

    /* ⚠ com 5 estacas `e` é o lado do quadrado, e a do meio fica a e/√2 das outras: o mínimo vale para ESSA distância.
       Com e = 2,5φ a do meio ficava a 1,77φ */
    function espMin(n) { return fator * de * (n === 5 ? Math.SQRT2 : 1); }
    function contexto(n) {
      var esp = eImp > 0 ? eImp : teto(espMin(n), 5);
      /* a biela precisa sair do pilar para fora: espaçamento maior que meio pilar */
      if (!(eImp > 0) && n > 1) while (braco(n, esp, ap, bp, apEq) <= 0.2 * de && esp < 2000) esp += 5;
      return { n: n, e: esp, de: de, ap: ap, bp: bp, h: num(geo.h, 0), dLinha: opc.dLinha, lbPilar: lbPilar };
    }
    function solicita(n) {
      var c = contexto(n), g = geometria(e, c), R = reacoes(g.ests, kmaj * Nk, MA + HA * g.h / 100, MB + HB * g.h / 100);
      return { c: c, g: g, R: R, max: Math.max.apply(null, R), min: Math.min.apply(null, R) };
    }
    var n = nImp, s = null;
    if (!n) {
      for (n = 1; n <= 6; n++) { s = solicita(n); if (s.max <= Radm * (1 + 1e-9) && s.min >= -1e-9) break; }
      if (n > 6) return invalido("Nem 6 estacas de " + fmt(Radm, 0) + " kN atendem estas ações: aumente a estaca ou use outro arranjo (mais de 6 estacas).");
    } else s = solicita(n);
    var c = s.c, g = s.g, R = s.R, Rmax = s.max, Bx = g.Bx, Wz = g.Wz, h = g.h, d = g.d, esp = c.e;
    if (!(d > 0)) return invalido("Altura menor que d' (" + fmt(g.dL, 0) + " cm): aumente h.");

    var res = N.novo("bloco");
    res.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
    res.premissa("Estaca", TIPOS[tipo] + " Ø" + fmt(de, 0) + " cm, carga admissível " + fmt(Radm, 0) + " kN (informada)", "projetista");
    res.premissa("Espaçamento entre estacas", fmt(esp, 0) + " cm" + (eImp > 0 ? " (informado)" : " (mínimo)"), eImp > 0 ? "projetista" : fonte(tipo === "moldada" ? "blocoEspacamentoMoldada" : "blocoEspacamentoPre"));
    res.premissa("Concreto e aço", "C" + fck + ", CA-50", "projetista");
    res.premissa("Cobrimento", fmt(cob, 1) + " cm", fonte("blocoCobrimentoCm"));
    res.premissa("Majorador do peso próprio e solo (Kmaj)", fmt(kmaj, 2), fonte("kmajBloco"));
    res.premissa("γf, γc, γs", fmt(gf, 2) + " / " + fmt(cv("gammaC", 1.4), 2) + " / " + fmt(cv("gammaS", 1.15), 2), fonte("gammaF"));
    res.premissa("Método", "bielas e tirantes (Blévot), com todas as estacas na maior carga", fonte("blocoKR"));
    if (n === 6) res.premissa("Bloco de 6 estacas", "retangular 2×3: tirantes pelo equilíbrio da treliça; limites de tensão do bloco de 5", fonte("blocoLimiteBiela"));
    res.pendencia("Estaca não verificada como peça (tensão no concreto e armadura da NBR 6122): conferir com o fabricante ou o projeto da estaca.");
    res.pendencia("Recalque do grupo de estacas não calculado.");

    /* ---- estacas */
    res.ver("Carga na estaca mais carregada", Rmax, Radm, "kN", { fonte: fonte("kmajBloco") });
    res.ver("Tração em estaca (não admitida)", Math.max(0, -s.min), 0, "kN", { obs: s.min < 0 ? "há estaca tracionada: este motor não dimensiona estaca à tração" : "" });
    if (eImp > 0) res.ver(n === 5 ? "Espaçamento mínimo (estaca do meio até as outras)" : "Espaçamento mínimo entre estacas", fator * de, n === 5 ? esp / Math.SQRT2 : esp, "cm", { soAviso: true, fonte: fonte(tipo === "moldada" ? "blocoEspacamentoMoldada" : "blocoEspacamentoPre") });
    var su = 0, sw = 0; g.ests.forEach(function (q) { su += q.u * q.u; sw += q.w * q.w; });
    if (su < 1e-9 && (MA || HA)) res.pendencia("Momento/força na direção A não é equilibrado por este bloco: prever viga de travamento ou mais estacas nessa direção.");
    if (sw < 1e-9 && (MB || HB)) res.pendencia("Momento/força na direção B não é equilibrado por este bloco: prever viga de travamento ou mais estacas nessa direção.");
    if (HA || HB) res.pendencia("Força horizontal no topo das estacas não verificada (estaca sob esforço lateral).");
    if (n === 2) res.aviso("Bloco sobre 2 estacas pede viga de travamento na direção perpendicular à linha das estacas.");
    if (n === 1) res.aviso("Bloco sobre 1 estaca pede vigas de travamento nas duas direções e excentricidade executiva absorvida por elas.");

    /* ---- altura, bielas */
    var Nd = gf * n * Rmax, fcd = m.fcd, fyd = m.fyd, r = braco(n, esp, ap, bp, g.apEq), alfa = n > 1 ? Math.atan(d / r) * 180 / Math.PI : null, biela = null;
    res.ver("Ancoragem das barras do pilar no bloco", lbPilar, d, "cm", { norma: "NBR 6118", item: "22.7.4.1.4", obs: "φ" + fmt(phiP, 1) + (gancho ? " com gancho" : " reta") });
    if (n === 1) {
      res.ver("Altura útil mínima (d ≥ φ da estaca)", g.faixa[0], d, "cm", { fonte: fonte("blocoUmaDFator") });
    } else {
      res.ver("Inclinação da biela: mínimo " + cv("blocoAnguloMin", 45) + "°", cv("blocoAnguloMin", 45), alfa, "°", { soAviso: alfa >= cv("blocoAnguloAceito", 40), fonte: fonte("blocoAnguloMin") });
      res.ver("Inclinação da biela: máximo " + cv("blocoAnguloMax", 55) + "°", alfa, cv("blocoAnguloMax", 55), "°", { soAviso: true, fonte: fonte("blocoAnguloMax") });
      var lim = cv("blocoLimiteBiela", { "2": 1.4, "3": 1.75, "4": 2.1, "5pil": 2.6, "5est": 2.1 });
      var kp = n >= 5 ? lim["5pil"] : lim[String(n)], ke = n >= 5 ? lim["5est"] : lim[String(n)];
      var Ap = ap * bp, Ae = Math.PI * de * de / 4, s2 = Math.pow(Math.sin(alfa * Math.PI / 180), 2);
      biela = { alfa: alfa, sigPil: Nd / (Ap * s2) * 10, limPil: kp * KR * fcd * 10, sigEst: Nd / (n * Ae * s2) * 10, limEst: ke * KR * fcd * 10 };
      res.ver("Tensão na biela junto ao pilar", biela.sigPil, biela.limPil, "MPa", { fonte: fonte("blocoLimiteBiela") });
      res.ver("Tensão na biela junto à estaca", biela.sigEst, biela.limEst, "MPa", { fonte: fonte("blocoLimiteBiela") });
    }

    /* ---- tirantes (cm²) */
    var t = tirantes(n, Nd, d, esp, ap, bp, g.apEq, fyd, de, Bx, Wz);
    var det = detalhar({ n: n, ests: g.ests, Bx: Bx, Wz: Wz, h: h, d: d, dL: g.dL, de: de, ap: ap, bp: bp, borda: g.borda, cob: cob, t: t, m: m, fyd: fyd, Nd: Nd, phiP: phiP, gancho: gancho, nPilar: num(pil.n, 0), nx: num(pil.nx, 0), nz: num(pil.nz, 0), L: L, e: esp });
    det.verif.forEach(function (v) { res.ver.apply(res, v); });
    det.avisos.forEach(function (a) { res.aviso(a); });
    res.aviso("A apostila não fixa armadura mínima para o tirante do bloco: conferir a taxa adotada.");
    if (!(L > 0)) res.aviso("Comprimento da estaca não informado: as estacas não entram no quantitativo.");

    var vol = Bx * Wz * h / 1e6, lastro = cv("lastroMinimoCm", 5), tab = det.tabela;
    var quant = { concretoM3: vol, lastroM3: (Bx + 10) * (Wz + 10) * lastro / 1e6, formaM2: 2 * (Bx + Wz) * h / 1e4, estacas: n, estacasM: L > 0 ? n * L : null,
      concretoEstacasM3: L > 0 ? n * Math.PI * de * de / 4 / 1e4 * L : null, acoKg: tab ? tab.totalKg : null, taxaKgM3: tab && vol > 0 ? tab.totalKg / vol : null };

    return res.fechar({
      assinatura: N.assinatura(e), n: n, imposto: !!nImp, tipoEstaca: tipo,
      dims: { Bx: Bx, Wz: Wz, h: h, d: d, dL: g.dL, ap: ap, bp: bp, e: esp, de: de, borda: g.borda, L: L, lastro: lastro, cob: cob, faixaD: g.faixa },
      estacas: g.ests.map(function (q, i) { return { u: q.u, w: q.w, R: R[i] }; }), Rmax: Rmax, Rmin: s.min, Radm: Radm, Nd: Nd, biela: biela, tirantes: t, lbPilar: lbPilar, kmaj: kmaj,
      detalhe: det, quantitativos: quant
    });
  }

  /* áreas de aço dos tirantes e complementares (cm²), pelas fórmulas da fonte */
  function tirantes(n, Nd, d, e, ap, bp, apEq, fyd, de, Bx, Wz) {
    var o = { principais: [], malha: null, superior: null, peleFace: null, peleModo: "", suspensao: null, fretagem: null };
    var susp = n >= 3 ? Nd / (cv("blocoSuspensaoDiv", 1.5) * n * fyd) : null;
    if (n === 1) { o.fretagem = cv("blocoFretagemFracao", 0.25) * Nd / fyd; return o; }
    if (n === 2) o.principais.push({ id: "A", nome: "sobre as estacas", As: cv("blocoFator2Estacas", 1.15) * Nd * (2 * e - ap) / (8 * d * fyd), qtd: 1 });
    if (n === 3) o.principais.push({ id: "L", nome: "de cada lado", As: Math.sqrt(3) * Nd * (e * Math.sqrt(3) - 0.9 * apEq) / (27 * d * fyd), qtd: 3 });
    if (n === 4) o.principais.push({ id: "L", nome: "de cada lado", As: Nd * (2 * e - apEq) / (16 * d * fyd), qtd: 4 });
    if (n === 5) o.principais.push({ id: "L", nome: "de cada lado", As: Nd * (2 * e - apEq) / (20 * d * fyd), qtd: 4 });
    if (n === 6) {
      o.principais.push({ id: "X", nome: "de cada fileira (direção A)", As: Nd * (e - ap / 4) / (6 * d * fyd), qtd: 2 });
      o.principais.push({ id: "Z", nome: "de cada coluna (direção B)", As: Nd * (2 * e - bp) / (24 * d * fyd), qtd: 3 });
    }
    var total = o.principais.reduce(function (a, p) { return a + p.As * p.qtd; }, 0), maior = Math.max.apply(null, o.principais.map(function (p) { return p.As; }));
    o.superior = n === 2 ? cv("blocoAsSupFracao", 0.2) * total : cv("blocoAsSupFracao", 0.2) * total / 2;
    if (n === 2) { o.peleFace = cv("blocoPeleMinCoef", 0.075) * Wz; o.peleModo = "cm²/m"; }
    else {
      var faces = n === 3 ? 3 : 4; o.suspensao = susp; o.suspensaoFace = susp / faces;
      o.malha = Math.max(cv(n === 3 ? "blocoMalha3" : "blocoMalha4", n === 3 ? 0.2 : 0.25) * maior, susp / faces);
      o.peleFace = total / cv("blocoPeleDiv", 8); o.peleModo = "cm² por face";
    }
    o.total = total;
    return o;
  }

  /* n barras de φ que dão As e cabem na faixa (cm) sobre a estaca; devolve também a camada */
  function barrasNaFaixa(As, faixa, phiMin) {
    var i, ultimo, cabeUma = null;
    for (i = 0; i < BIT.length; i++) {
      var phi = BIT[i]; if (phi < phiMin - 1e-9) continue;
      var n = Math.max(2, Math.ceil(As / areaBarra(phi) - 1e-7)), cabe = Math.floor((faixa + 2) / (phi / 10 + 2));
      ultimo = { phi: phi, n: n, As: n * areaBarra(phi), camadas: Math.ceil(n / Math.max(1, cabe)) };
      /* até 6 barras por tirante: feixe de barras finas é difícil de montar e de ancorar */
      if (ultimo.camadas === 1) { if (n <= 6) return ultimo; if (!cabeUma) cabeUma = ultimo; }
    }
    return cabeUma || ultimo;
  }
  function barrasNaLargura(As, largura, sMax, phiMin) {
    var i, ultimo;
    for (i = 0; i < BIT.length; i++) {
      var phi = BIT[i]; if (phi < phiMin - 1e-9) continue;
      var n = Math.max(Math.ceil(As / areaBarra(phi) - 1e-7), Math.ceil(largura / sMax - 1e-7) + 1, 2);
      ultimo = { phi: phi, n: n, s: largura / (n - 1), As: n * areaBarra(phi) };
      if (ultimo.s >= 8) return ultimo;
    }
    return ultimo;
  }

  function detalhar(q) {
    var na = NA(), C = CD(), V = VG(), pos = [], verif = [], avisos = [], cob = q.cob, n = q.n;
    var yT = Math.max(q.dL, cv("blocoEmbutimentoCm", 5) + 1), id = 0;
    function nid() { id++; return "N" + id; }
    function P(pt, y) { return [pt.u, y, pt.w]; }
    /* tirante entre duas estacas: a barra passa pelas duas e segue até a face do bloco, com perna vertical nas pontas.
       Lados iguais viram UMA posição com todas as barras (e uma verificação), como no detalhamento da fonte. */
    function tirante(pares, T, y, desnivel) {
      var bar = barrasNaFaixa(T.As, q.de, 10), lb = V.ancoragemBasica(bar.phi, q.m, {}).lb, lbNec = Math.max(0.7 * lb * T.As / bar.As, 0.3 * lb, bar.phi, 10);
      var porCamada = Math.ceil(bar.n / bar.camadas), offs = na.distribuir(porCamada, Math.min(q.de - bar.phi / 10, (porCamada - 1) * (bar.phi / 10 + 6)));
      var barras = [], disp = 1e9, perna = 1e9, total = 0;
      pares.forEach(function (par, i) {
        var a = E[par[0]], b = E[par[1]], dx = b.u - a.u, dz = b.w - a.w, L = Math.sqrt(dx * dx + dz * dz), ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
        function atePonta(p, sx, sz) { var t = 1e9; if (Math.abs(sx) > 1e-9) t = Math.min(t, (q.Bx / 2 - cob - p.u * Math.sign(sx)) / Math.abs(sx)); if (Math.abs(sz) > 1e-9) t = Math.min(t, (q.Wz / 2 - cob - p.w * Math.sign(sz)) / Math.abs(sz)); return Math.min(t, q.de / 2 + q.borda - cob); }
        var yi = y + (desnivel ? desnivel(i) : 0);
        for (var k = 0; k < bar.n; k++) {
          var o = offs[k % porCamada], yy = yi + Math.floor(k / porCamada) * (bar.phi / 10 + 2);
          /* a ponta é medida na barra deslocada: nos lados inclinados do triângulo a do canto passaria da face */
          var e0 = atePonta({ u: a.u + nx * o, w: a.w + nz * o }, -ux, -uz), e1 = atePonta({ u: b.u + nx * o, w: b.w + nz * o }, ux, uz), dp = Math.min(e0, e1) + q.de / 2;   /* a partir da face interna da estaca */
          var pn = Math.round(Math.min(Math.max(C.ganchoTracao(bar.phi, 90), lbNec - dp), q.h - yy - cob));
          disp = Math.min(disp, dp); perna = Math.min(perna, pn);
          var A0 = [a.u - ux * e0 + nx * o, yy, a.w - uz * e0 + nz * o], B1 = [b.u + ux * e1 + nx * o, yy, b.w + uz * e1 + nz * o];
          var br = [[A0[0], yy + pn, A0[2]], A0, B1, [B1[0], yy + pn, B1[2]]];
          barras.push(br); total += na.comprimentoPolilinha(br);
        }
      });
      pos.push({ id: nid(), elemento: "Bloco", nome: "tirante " + T.nome, aco: C.acoDe(bar.phi), phi: bar.phi, qtd: barras.length, comprimentoCm: Math.round(total / barras.length * 100) / 100, pontos: null, copias: [], barras: barras });
      if (bar.camadas > 1) avisos.push("Tirante " + T.nome + ": " + bar.n + " barras em " + bar.camadas + " camadas sobre a estaca; conferir o d.");
      verif.push(["Armadura do tirante " + T.nome, T.As, bar.As, "cm²", { fonte: fonte(n === 2 ? "blocoFator2Estacas" : "blocoKR") }]);
      if (lbNec <= disp + 1e-6) verif.push(["Ancoragem do tirante " + T.nome + " (da face interna da estaca)", lbNec, disp, "cm", { norma: "NBR 6118", item: "22.7.4.1.1" }]);
      else verif.push(["Ancoragem do tirante " + T.nome + " (da face interna da estaca)", lbNec, disp + perna, "cm", { norma: "NBR 6118", item: "22.7.4.1.1", ressalva: true, obs: "completada pela perna vertical" }]);
    }
    var E = q.ests, T = q.t.principais;
    if (n === 2) tirante([[0, 1]], T[0], yT);
    if (n === 3) tirante([[0, 1], [1, 2], [2, 0]], T[0], yT, function (i) { return i * 1.2; });
    if (n === 4 || n === 5) tirante([[0, 1], [3, 2], [0, 3], [1, 2]], T[0], yT, function (i) { return i < 2 ? 0 : 1.6; });
    if (n === 6) { tirante([[0, 2], [3, 5]], T[0], yT); tirante([[0, 3], [1, 4], [2, 5]], T[1], yT + 1.6); }

    /* malhas (cada direção), superior e inferior */
    function malha(nome, As, y, fnt, semGancho) {
      var bx = barrasNaLargura(As, q.Wz - 2 * cob, 20, 8), bz = barrasNaLargura(As, q.Bx - 2 * cob, 20, 8);
      pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: nome + " direção A", phi: bx.phi, pontos: na.barraComGanchos("x", q.Bx - 2 * cob, semGancho ? 0 : 10), copias: na.distribuir(bx.n, q.Wz - 2 * cob).map(function (z) { return [0, y, z]; }) }));
      pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: nome + " direção B", phi: bz.phi, pontos: na.barraComGanchos("z", q.Wz - 2 * cob, semGancho ? 0 : 10), copias: na.distribuir(bz.n, q.Bx - 2 * cob).map(function (x) { return [x, y + bx.phi / 10, 0]; }) }));
      verif.push(["Armadura " + nome + " (cada direção)", As, Math.min(bx.As, bz.As), "cm²", { fonte: fnt }]);
    }
    if (q.t.malha != null) malha("em malha inferior", q.t.malha, yT + 3.2, fonte(n === 3 ? "blocoMalha3" : "blocoMalha4"));
    if (q.t.superior != null) {
      var ySup = q.h - cob - 2;
      if (n === 2) {
        var sx = barrasNaLargura(q.t.superior, q.Wz - 2 * cob, 20, 8);
        pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "superior", phi: sx.phi, pontos: na.barraComGanchos("x", q.Bx - 2 * cob, 0), copias: na.distribuir(sx.n, q.Wz - 2 * cob).map(function (z) { return [0, ySup, z]; }) }));
        verif.push(["Armadura superior", q.t.superior, sx.As, "cm²", { fonte: fonte("blocoAsSupFracao") }]);
      } else malha("superior", q.t.superior, ySup - 1.6, fonte("blocoAsSupFracao"), true); /* gancho para cima furaria o topo */
    }

    var phiEst = 8;
    if (n === 1) {
      /* fretagem: estribos horizontais fechados (2 ramos em cada direção) e verticais iguais nas duas direções */
      var As = q.t.fretagem, phi = As / (2 * areaBarra(8)) > 12 ? 10 : 8, qe = Math.max(3, Math.ceil(As / (2 * areaBarra(phi)) - 1e-7), Math.ceil((q.h - 2 * cob) / 20) + 1);
      var eh = na.estriboRet(q.Bx, q.Wz, cob, phi, "xz"), ys = na.distribuir(qe, q.h - 2 * cob - 4).map(function (y) { return [0, q.h / 2 + y, 0]; });
      pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "estribo horizontal (fretagem)", phi: phi, pontos: eh.pontos, comprimentoCm: eh.comprimentoCm, copias: ys }));
      var ev = na.estriboRet(q.Wz, q.h, cob, phi, "zy"), ev2 = [];
      pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "estribo vertical direção A", phi: phi, pontos: ev.pontos, comprimentoCm: ev.comprimentoCm, copias: na.distribuir(qe, q.Bx - 2 * cob - 4).map(function (x) { return [x, q.h / 2, 0]; }) }));
      var p2 = na.estriboRet(q.Bx, q.h, cob, phi, "zy"); p2.pontos.forEach(function (pt) { ev2.push([pt[2], pt[1], pt[0]]); });
      pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "estribo vertical direção B", phi: phi, pontos: ev2, comprimentoCm: p2.comprimentoCm, copias: na.distribuir(qe, q.Wz - 2 * cob - 4).map(function (z) { return [0, q.h / 2, z]; }) }));
      verif.push(["Armadura de fretagem", As, qe * 2 * areaBarra(phi), "cm²", { fonte: fonte("blocoFretagemFracao") }]);
    } else {
      /* pele: barras horizontais fechadas em volta, do tirante à malha superior */
      var y0 = yT + 8, y1 = q.h - cob - 8, sMax = Math.max(8, Math.min(20, q.d / 3)), AsFace = n === 2 ? q.t.peleFace * q.h / 100 : q.t.peleFace;
      /* pele com barra fina e mais fiadas (até 10 mm), espaçando no mínimo 8 cm; só então barra maior */
      var qtMin = Math.max(2, Math.ceil((y1 - y0) / sMax - 1e-7) + 1), qtMax = Math.max(qtMin, Math.floor((y1 - y0) / 8 + 1e-7) + 1), qt = qtMin, k, phiP2 = 6.3;
      for (k = 0; k < BIT.length; k++) { phiP2 = BIT[k]; qt = Math.max(qtMin, Math.ceil(AsFace / areaBarra(phiP2) - 1e-7)); if (qt <= qtMax) break; }
      var pe = na.estriboRet(q.Bx, q.Wz, cob, phiP2, "xz"), yp = [], i;
      for (i = 0; i < qt; i++) yp.push([0, y0 + (y1 - y0) * i / Math.max(1, qt - 1), 0]);
      if (y1 > y0) {
        pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "armadura de pele", phi: phiP2, pontos: pe.pontos, comprimentoCm: pe.comprimentoCm, copias: yp }));
        verif.push(["Armadura de pele (por face)", AsFace, qt * areaBarra(phiP2), "cm²", { fonte: fonte(n === 2 ? "blocoPeleMinCoef" : "blocoPeleDiv") }]);
      }
      if (n === 2) {
        /* estribos verticais ≤ 15 cm (a regra sobre as estacas, usada no bloco todo) */
        var sv = cv("blocoEstriboSobreEstacaCm", 15), aMin = cv("blocoPeleMinCoef", 0.075) * q.Wz / 100 * sv, phiV = 6.3;
        for (k = 0; k < BIT.length; k++) { phiV = BIT[k]; if (areaBarra(phiV) >= aMin - 1e-7) break; }
        var nv = Math.floor((q.Bx - 2 * cob) / sv) + 1, st = na.estriboRet(q.Wz, q.h, cob, phiV, "zy");
        pos.push(na.posicao({ id: nid(), elemento: "Bloco", nome: "estribo vertical c/" + fmt((q.Bx - 2 * cob - 4) / Math.max(1, nv - 1), 1), phi: phiV, pontos: st.pontos, comprimentoCm: st.comprimentoCm, copias: na.distribuir(nv, q.Bx - 2 * cob - 4).map(function (x) { return [x, q.h / 2, 0]; }) }));
        verif.push(["Estribos verticais (por face, s = " + sv + " cm)", aMin, areaBarra(phiV), "cm²", { fonte: fonte("blocoPeleMinCoef") }]);
      }
    }

    /* arranques do pilar */
    if (C) {
      var l0 = teto(C.traspasseComprimida(q.phiP, q.m, {}).l0c, 5);
      na.esperas({ ap: q.ap, bp: q.bp, nx: q.nx, nz: q.nz, n: q.nPilar, phi: q.phiP, yb: yT + 4.8, alto: q.h + l0, ys: [q.h - 10, q.h + l0 / 3, q.h + 2 * l0 / 3], elemento: "Bloco", traspasse: l0 }).forEach(function (p) { p.id = nid(); pos.push(p); });
    }

    /* concreto: bloco, pilar (esboço) e estacas (trecho de cima, para a cena) */
    var vis = q.L > 0 ? Math.min(90, q.L * 100) : 90, concreto = [{ tipo: "prisma", base: na.ret(q.Bx, q.Wz), y0: 0, y1: q.h }, { tipo: "prisma", base: na.ret(q.ap, q.bp), y0: q.h, y1: q.h + 40, esboco: true }];
    q.ests.forEach(function (s) { concreto.push({ tipo: "cilindro", cx: s.u, cz: s.w, r: q.de / 2, y0: -vis, y1: cv("blocoEmbutimentoCm", 5), estaca: true }); });
    return { posicoes: pos, tabela: C ? C.tabelaAco(pos) : null, concreto: concreto, verif: verif, avisos: avisos };
  }

  var FundBloco = { calcular: calcular, reacoes: reacoes, posicoesEstacas: posicoesEstacas, braco: braco, faixaD: faixaD, TIPOS: TIPOS };
  global.FundBloco = FundBloco;
  if (typeof module !== "undefined" && module.exports) module.exports = FundBloco;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
