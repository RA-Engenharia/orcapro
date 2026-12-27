/* =====================================================================
 * misto.js — VIGA MISTA aço-concreto biapoiada (momento positivo), 27/12/2026. Motor PURO (ES5, sem DOM).
 *   Misto.calcular(e) → resultado no contrato do js/nativcalc.js (+ .dados para a tela, o 3D e o memorial).
 *
 * O QUE CALCULA: largura efetiva; conector de pino com cabeça (Rg, Rp); grau de interação e o mínimo; momento
 * resistente plástico (linha neutra na laje, na mesa ou na alma; interação completa ou parcial); cortante (só o
 * perfil); fase de concretagem sem escora (perfil isolado, com flambagem lateral pelo motor de aço da casa);
 * flecha (perfil isolado + seção mista com inércia efetiva, fluência com 3·αE e retração); tensão de serviço na
 * mesa de baixo; vibração; geometria dos conectores e da fôrma.
 *
 * ⚠ NÃO CALCULA (sai como pendência, nunca como "atende"): a própria laje (entre vigas) e a fôrma de aço na
 *   concretagem; armadura transversal na linha dos conectores; viga com carga concentrada (viga principal);
 *   viga contínua ou em balanço (momento negativo); alma semicompacta ou esbelta; perfil monossimétrico.
 *
 * EDIÇÃO: e.edicao "2024" (vigente, padrão) ou "2008". O que muda aqui: Rp do pino soldado direto na mesa (1,00 → 0,75),
 *   o grau mínimo de interação e o coeficiente do agregado em Ec.
 * CONFERIDO contra dois exemplos publicados (tools/test-misto.js): VS 450 × 60 com laje maciça, pela 8800:2008
 *   (UFPB, momento completo e parcial, inércias) e W 460 × 52 com fôrma MF-75, pela 8800:2024 (Lure Engenharia,
 *   momento, conectores, inércias, flechas e tensão). O TEXTO OFICIAL da norma não foi conferido.
 * Unidades internas: N, mm, MPa.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var E = 200000;                    /* módulo do aço (MPa) — NBR 8800 */
  var EPS_SH = 0.0002;               /* retração livre adotada: 200·10⁻⁶ */
  var AGREGADOS = { basalto: [1.2, "basalto / diabásio"], granito: [1.0, "granito / gnaisse"], calcario: [0.9, "calcário"], arenito: [0.7, "arenito"] };
  var USOS = { residencial: [0.4, 0.3, "Residencial (ψ1 = 0,4 · ψ2 = 0,3)"], comercial: [0.6, 0.4, "Escritório, comércio, acesso público (ψ1 = 0,6 · ψ2 = 0,4)"], deposito: [0.7, 0.6, "Depósito, arquivo, biblioteca (ψ1 = 0,7 · ψ2 = 0,6)"] };
  var PINOS = [13, 16, 19, 22];      /* diâmetros usuais (mm) */
  var FU_PINO = 415;

  /* ------------------------------------------------------------ perfil */
  function secaoDe(nome) {
    var P = dep("PerfisAco", "./perfisaco.js"), S = dep("AcoSecao", "./acosecao.js"); if (!P || !S || !nome) return null;
    var c = P.obter(nome); if (!c) return null;
    var p = S.dePerfil(c, c.forma); if (!p) return null;
    return { cat: c, mm: p, nome: c.nome };
  }

  /* ------------------------------------------------------------ conectores */
  /* Rg e Rp do pino com cabeça. forma = {tipo:"macica"|"deck", orient:"perp"|"par", bF, hF, emh}; nNerv = pinos por nervura */
  function fatores(forma, nNerv, ed) {
    if (forma.tipo !== "deck") return { Rg: 1, Rp: ed === "2008" ? 1 : 0.75, caso: "pino soldado direto na mesa, laje maciça" };
    if (forma.orient === "par") return { Rg: forma.bF / forma.hF >= 1.5 ? 1 : 0.85, Rp: 0.75, caso: "nervura paralela à viga, bF/hF = " + br(forma.bF / forma.hF, 2) };
    return { Rg: nNerv <= 1 ? 1 : (nNerv === 2 ? 0.85 : 0.7), Rp: forma.emh >= 50 ? 0.75 : 0.6, caso: "nervura perpendicular, " + nNerv + " pino(s) por nervura, emh = " + br(forma.emh, 0) + " mm" };
  }
  function qrd(d, fck, Ec, Rg, Rp) {
    var Acs = Math.PI * d * d / 4, q1 = 0.5 * Acs * Math.sqrt(fck * Ec) / 1.25, q2 = Rg * Rp * Acs * FU_PINO / 1.25;
    return { Q: Math.min(q1, q2), concreto: q1, aco: q2, Acs: Acs };
  }

  /* ------------------------------------------------------------ grau de interação mínimo */
  function etaMinimo(ed, fy, Le, escorada, cr) {
    if (ed === "2008") {
      if (Le > 25) return { v: 1, txt: "vão acima de 25 m: interação completa obrigatória" };
      var v8 = Math.max(0.4, 1 - E / (578 * fy) * (0.75 - 0.03 * Le));
      return { v: Math.min(1, v8), txt: "1 − E/(578·fy)·(0,75 − 0,03·Le) ≥ 0,40" };
    }
    var k = 0.75 - 0.030 * Le, n0 = k > 0 ? 1 - E / (580 * fy) * k : 1;
    var cp = escorada ? 1 : 0.85, c = Math.max(0.7, cr), lim = 0.4 * c, v = Math.min(1, Math.max(lim, cp * c * c * n0));
    return { v: v, txt: "cp·cr²·η0 ≥ 0,4·cr, com cp = " + br(cp, 2) + ", cr = " + br(c, 2) + ", η0 = " + br(n0, 3) };
  }

  /* ------------------------------------------------------------ momento plástico (seção I duplamente simétrica)
     Ccd = força no concreto = o menor entre ΣQRd, Aa·fyd e 0,85·ηc·fcd·b·tc. */
  function momentoPlastico(s, fyd, fc, b, tc, hF, SQ) {
    var Tmax = s.A * fyd, Cmax = fc * b * tc, Ccd = Math.min(SQ, Tmax, Cmax), a = Ccd / (fc * b);
    var Cad = (Tmax - Ccd) / 2, yp = 0, yc = 0, yt = s.d / 2, onde;
    if (Cad <= 1e-6) { Cad = 0; onde = "na laje"; }
    else {
      var Af = s.bf * s.tf, hw = s.d - 2 * s.tf, Aw = Math.max(0, s.A - 2 * Af), Ac = Cad / fyd;
      if (Ac <= Af) { yp = Ac / s.bf; yc = yp / 2; onde = "na mesa de cima do perfil"; }
      else { var tw2 = Aw / hw, h1 = (Ac - Af) / tw2; yp = s.tf + h1; yc = (Af * s.tf / 2 + (Ac - Af) * (s.tf + h1 / 2)) / Ac; onde = "na alma do perfil"; }
      yt = (s.A * s.d / 2 - Ac * (s.d - yc)) / (s.A - Ac);
    }
    var M = Cad * (s.d - yt - yc) + Ccd * (tc - a / 2 + hF + s.d - yt);
    return { M: M, Ccd: Ccd, Cad: Cad, Tad: Tmax - Cad, a: a, yp: yp, yc: yc, yt: yt, onde: onde };
  }

  /* ------------------------------------------------------------ seção homogeneizada (cotas a partir da base do perfil)
     nE = E/Ec (curta duração) ou 3·αE (longa, fluência). Concreto abaixo da linha neutra é desprezado. */
  function homogeneizada(s, b, tc, hF, nE) {
    var be = b / nE, y0 = s.d + hF, topo = y0 + tc, y = (s.A * s.d / 2 + be * tc * (y0 + tc / 2)) / (s.A + be * tc), h = tc;
    if (y > y0) {   /* linha neutra dentro da laje: só o que está acima dela trabalha */
      var q = s.A / be, x = -q + Math.sqrt(q * q + 2 * q * (topo - s.d / 2));   /* x = altura comprimida */
      h = x; y = topo - x;
    }
    var I = s.Ix + s.A * Math.pow(y - s.d / 2, 2) + be * h * h * h / 12 + be * h * Math.pow(topo - h / 2 - y, 2);
    return { I: I, y: y, W: I / y, nE: nE };
  }

  /* ------------------------------------------------------------ fase de concretagem (perfil isolado, motor de aço) */
  function isolado(sec, aco, L, trav, wd) {
    var D = dep("AcoDim8800", "./acodim8800.js"); if (!D) return null;
    var est = [], N = 40, i;
    for (i = 0; i <= N; i++) { var x = L * i / N; est.push({ x: x, N: 0, Mz: wd * x * (L - x) / 2, My: 0, Vy: wd * (L / 2 - x), Vz: 0, comb: "construção" }); }
    var pos = []; for (i = 1; i <= trav; i++) pos.push(L * i / (trav + 1));
    var r = D.verificarBarra({ secao: sec.mm, aco: aco, estacoes: est, L: L, travamentos: { mais: pos, menos: pos }, papel: "viga" });
    if (!r.verificacoes) return null;
    var f = null, v = null;
    r.verificacoes.forEach(function (x) { if (/^Flexão em torno do eixo de maior/.test(x.nome)) f = x; if (x.nome === "Cortante") v = x; });
    return { flexao: f, cortante: v, avisos: r.avisos || [] };
  }

  function normalizar(e) {
    var o = {};
    o.edicao = String(e.edicao) === "2008" ? "2008" : "2024";
    o.L = num(e.vao, 0) * 1000;
    o.lados = [{ tipo: e.lado1Tipo === "balanco" ? "balanco" : "viga", d: num(e.lado1, 0) * 1000 }, { tipo: e.lado2Tipo === "balanco" ? "balanco" : "viga", d: num(e.lado2, 0) * 1000 }];
    o.perfil = e.perfil; o.aco = e.aco || "ASTM A572 Gr.50";
    o.tipoLaje = e.tipoLaje === "deck" ? "deck" : "macica";
    o.tc = num(e.tc, 0); o.hF = o.tipoLaje === "deck" ? num(e.hF, 75) : 0;
    o.bF = num(e.bF, 0); o.sNerv = num(e.sNerv, 0); o.orient = e.orient === "par" ? "par" : "perp"; o.emh = num(e.emh, 50);
    o.fck = num(e.fck, 25); o.agregado = AGREGADOS[e.agregado] ? e.agregado : "granito";
    o.d = num(e.pino, 19); o.hPino = num(e.hPino, 0); o.n = Math.floor(num(e.nPinos, 0));
    o.escorada = !!e.escorada; o.trav = Math.max(0, Math.floor(num(e.travamentos, 0)));
    o.pesoLaje = num(e.pesoLaje, null); o.pesoForma = o.tipoLaje === "deck" ? num(e.pesoForma, 0.10) : 0;
    o.g2 = num(e.g2, 0); o.q = num(e.q, 0); o.qc = num(e.qc, 1.0);
    o.uso = USOS[e.uso] ? e.uso : "comercial";
    o.contraflecha = Math.max(0, num(e.contraflecha, 0)); o.limDiv = num(e.limDiv, 350);
    return o;
  }

  function validar(o, sec, aco) {
    if (!(o.L >= 1000 && o.L <= 40000)) return "Informe o vão da viga (entre 1 e 40 m).";
    if (!(o.lados[0].d > 0 || o.lados[1].d > 0)) return "Informe a distância até a viga vizinha (ou até a borda da laje) em pelo menos um lado.";
    if (!sec) return "Escolha um perfil I do catálogo (W, HP, VS ou CVS).";
    if (sec.mm.forma !== "I") return "Só perfil I duplamente simétrico nesta versão.";
    if (!aco) return "Aço não encontrado: escolha um da lista.";
    if (!(o.tc >= 50 && o.tc <= 400)) return o.tipoLaje === "deck" ? "Informe o concreto acima da fôrma (no mínimo 50 mm)." : "Informe a espessura da laje maciça (entre 50 e 400 mm).";
    if (o.tipoLaje === "deck") {
      if (!(o.hF >= 30 && o.hF <= 75)) return "A altura da nervura da fôrma deve ficar entre 30 e 75 mm (limite da norma para a viga mista).";
      if (!(o.bF > 0)) return "Informe a largura média da nervura (bF), do catálogo da fôrma.";
      if (o.orient === "perp" && !(o.sNerv > 0)) return "Informe o espaçamento entre nervuras, do catálogo da fôrma.";
    }
    if (!(o.fck >= 20 && o.fck <= 50)) return "O fck deve ficar entre 20 e 50 MPa (faixa coberta).";
    if (!(o.d >= 12 && o.d <= 23)) return "Diâmetro do pino fora da faixa (13 a 22 mm).";
    if (o.q < 0 || o.g2 < 0) return "Cargas não podem ser negativas.";
    return "";
  }

  /* ================================================================ CALCULAR */
  function calcular(e) {
    var N = NC(), o = normalizar(e || {}), sec = secaoDe(o.perfil), M = dep("AcoMateriais", "./acomateriais.js"), aco = M && M.aco ? M.aco(o.aco) : null;
    var erro = validar(o, sec, aco); if (erro) return N.invalido("metal-misto", erro);
    var s = sec.mm, cat = sec.cat, fy = aco.fy, fyd = fy / 1.10;
    var L = o.L, Lm = L / 1000;
    /* alma: h/tw decide se vale o momento plástico */
    var h = cat.dl || s.d - 2 * s.tf - 2 * (cat.r || 0), lamW = h / s.tw, lamP = 3.76 * Math.sqrt(E / fy);
    if (lamW > lamP) return N.invalido("metal-misto", "Alma semicompacta ou esbelta (h/tw = " + br(lamW, 1) + " > " + br(lamP, 1) + "): esta versão só calcula alma compacta. Escolha um perfil de alma mais grossa.");
    var B = N.novo("metal-misto");

    /* larguras: efetiva (cada lado, o menor entre L/8, metade até a vizinha, ou até a borda) e de influência (cargas) */
    var b = 0, trib = 0, bTxt = [];
    o.lados.forEach(function (ld) {
      if (!(ld.d > 0)) { bTxt.push("0"); return; }
      var meio = ld.tipo === "viga" ? ld.d / 2 : ld.d, bi = Math.min(L / 8, meio);
      b += bi; trib += meio; bTxt.push(br(bi, 0));
    });
    var tc = o.tc, hF = o.hF, fcd = o.fck / 1.4, etac = o.fck <= 40 ? 1 : Math.pow(40 / o.fck, 1 / 3), fc = 0.85 * etac * fcd;
    var aag = o.edicao === "2008" ? 1 : AGREGADOS[o.agregado][0], Ec = 4760 * aag * Math.sqrt(o.fck);

    /* ---------------- cargas (kN/m² → N/mm) */
    var wl = o.pesoLaje != null ? o.pesoLaje : 25 * (tc + hF / 2) / 1000;
    var gc = wl * trib / 1000, gaco = cat.massa * 9.80665 / 1000 + o.pesoForma * trib / 1000, g1 = gc + gaco, g2 = o.g2 * trib / 1000, q = o.q * trib / 1000, qc = o.qc * trib / 1000;
    var wd = 1.35 * gc + 1.25 * gaco + 1.5 * g2 + 1.5 * q, wdc = 1.25 * gc + 1.15 * gaco + 1.3 * qc;
    var MSd = wd * L * L / 8, VSd = wd * L / 2;

    /* ---------------- conectores */
    var forma = { tipo: o.tipoLaje, orient: o.orient, bF: o.bF, hF: hF, emh: o.emh };
    var nNervMeio = o.tipoLaje === "deck" && o.orient === "perp" ? Math.floor(L / 2 / o.sNerv + 1e-9) : 0;
    if (o.tipoLaje === "deck" && o.orient === "perp" && nNervMeio < 1) return N.invalido("metal-misto", "O espaçamento das nervuras é maior que meio vão: confira os dados da fôrma.");
    var Fhd = Math.min(s.A * fyd, fc * b * tc);
    function com(n) {
      var porNerv = nNervMeio ? Math.ceil(n / nNervMeio) : 0, ft = fatores(forma, porNerv, o.edicao), Q = qrd(o.d, o.fck, Ec, ft.Rg, ft.Rp), SQ = n * Q.Q;
      /* nervura perpendicular com mais de um pino: como se monta — umas nervuras com "base", outras com "base + 1", cada
         uma com o seu Rg. Q (o exibido) é o do pino na nervura mais cheia. */
      if (nNervMeio && porNerv > 1) {
        var base = Math.floor(n / nNervMeio), extra = n - base * nNervMeio, q0 = base ? qrd(o.d, o.fck, Ec, fatores(forma, base, o.edicao).Rg, ft.Rp).Q : 0;
        SQ = (nNervMeio - extra) * base * q0 + extra * (base + 1) * qrd(o.d, o.fck, Ec, fatores(forma, base + 1, o.edicao).Rg, ft.Rp).Q;
        if (!extra) Q = qrd(o.d, o.fck, Ec, ft.Rg, ft.Rp);
      }
      var mp = momentoPlastico(s, fyd, fc, b, tc, hF, SQ), eta = Math.min(1, SQ / Fhd);
      var em = etaMinimo(o.edicao, fy, Lm, o.escorada, MSd / mp.M);
      return { n: n, porNerv: porNerv, ft: ft, Q: Q, SQ: SQ, mp: mp, eta: eta, etaMin: em };
    }
    /* quantos pinos: o informado, ou o menor que atende o momento e o grau mínimo (por meio vão) */
    var nMax = nNervMeio ? 3 * nNervMeio : Math.floor(L / 2 / (4 * o.d)) * 2, c = null, automatico = !(o.n > 0), n;
    if (!automatico) c = com(o.n);
    else {
      for (n = 1; n <= Math.max(1, nMax); n++) { c = com(n); if (c.eta >= c.etaMin.v - 1e-9 && c.mp.M >= MSd) break; }
      if (!c) c = com(1);
    }
    var mp = c.mp, eta = c.eta;
    var nCompleta = null;
    for (n = 1; n <= 4000; n++) { var t = com(n); if (t.SQ >= Fhd - 1e-6) { nCompleta = n; break; } if (nNervMeio && n >= 3 * nNervMeio) break; }

    /* ---------------- resistências */
    B.ver("Momento fletor na viga mista", MSd / 1e6, mp.M / 1e6, "kN·m", { item: "linha neutra " + mp.onde + (eta < 1 ? " · interação parcial" : " · interação completa") });
    B.ver("Grau de interação mínimo", c.etaMin.v, eta, "", { item: c.etaMin.txt, obs: "exigido ≤ o fornecido pelos conectores" });
    var iso = isolado(sec, aco, L / 1000, o.escorada ? 0 : o.trav, wdc);   /* N/mm = kN/m */
    var VRd = null;
    if (iso && iso.cortante) VRd = iso.cortante.resistencia * 1000;
    B.ver("Força cortante (só o perfil de aço)", VSd / 1000, VRd != null ? VRd / 1000 : null, "kN", { item: "NBR 8800, 5.4.3" });
    var MRda = iso && iso.flexao ? iso.flexao.resistencia * 1e6 : null;
    if (!o.escorada) {
      var MSdc = wdc * L * L / 8;
      B.ver("Concretagem sem escora: momento no perfil isolado", MSdc / 1e6, MRda != null ? MRda / 1e6 : null, "kN·m", { item: "flambagem lateral com Lb = " + br(Lm / (o.trav + 1), 2) + " m" });
      B.ver("Concretagem sem escora: cortante", wdc * L / 2 / 1000, VRd != null ? VRd / 1000 : null, "kN", { item: "NBR 8800, 5.4.3" });
    }
    if (iso) iso.avisos.forEach(function (a) { B.aviso(a); });

    /* ---------------- serviço: flechas (mm) e tensão */
    var aE = E / Ec, Ss = homogeneizada(s, b, tc, hF, aE), Sl = homogeneizada(s, b, tc, hF, 3 * aE), r = Math.sqrt(eta);
    var Ie = function (S) { return s.Ix + r * (S.I - s.Ix); }, We = function (S) { return s.Wx + r * (S.W - s.Wx); };
    var Is = Ie(Ss), Il = Ie(Sl), k = 5 * Math.pow(L, 4) / (384 * E), psi1 = USOS[o.uso][0], psi2 = USOS[o.uso][1];
    var dg1 = k * g1 / (o.escorada ? Is : s.Ix), dg2 = k * g2 / Is, d1 = dg1 + dg2;
    var gMisto = o.escorada ? g1 + g2 : g2;   /* o que a seção mista sustenta de forma permanente (flui) */
    var dfl = k * gMisto * (1 / Il - 1 / Is);
    var Psh = EPS_SH * (Ec / 3) * b * tc, esh = s.d + hF + tc / 2 - Sl.y, dsh = Psh * esh * L * L / (8 * E * Il);
    var d2 = dfl + dsh, d3 = k * psi2 * q / Il, dtot = d1 + d2 + d3;
    var cf = o.contraflecha;
    if (cf > d1 + 1e-9) { B.aviso("Contraflecha de " + br(cf, 0) + " mm maior que a flecha permanente imediata (" + br(d1, 1) + " mm): só se desconta até esse valor."); cf = d1; }
    var lim = L / o.limDiv;
    B.ver("Flecha total (permanente, fluência, retração e uso)", dtot - cf, lim, "mm", { item: "L/" + br(o.limDiv, 0), obs: cf > 0 ? "já descontada a contraflecha de " + br(cf, 0) + " mm" : "" });
    var sigma = o.escorada
      ? (g1 + g2) * L * L / 8 / We(Sl) + q * L * L / 8 / We(Ss)
      : g1 * L * L / 8 / s.Wx + g2 * L * L / 8 / We(Sl) + q * L * L / 8 / We(Ss);
    B.ver("Tensão de serviço na mesa de baixo", sigma, fy, "MPa", { item: "regime elástico (combinação rara)" });
    var dvib = d1 + k * psi1 * q / Is;
    B.ver("Vibração do piso (flecha na combinação frequente)", dvib, 20, "mm", { soAviso: true, item: "limite usual de 20 mm para caminhada; avaliação dinâmica não feita" });

    /* ---------------- conectores: geometria e espaçamento */
    var htot = tc + hF;
    B.ver("Diâmetro do pino ≤ 2,5 × espessura da mesa", o.d, 2.5 * s.tf, "mm", { item: "pino fora da linha da alma" });
    var hPino = o.hPino > 0 ? o.hPino : (o.tipoLaje === "deck" ? Math.min(hF + 50, htot - 15) : Math.min(100, htot - 20));
    B.ver("Comprimento do pino ≥ 4 diâmetros", 4 * o.d, hPino, "mm", {});
    B.ver("Cobrimento sobre a cabeça do pino ≥ 10 mm", 10, htot - hPino, "mm", {});
    if (o.tipoLaje === "deck") {
      B.ver("Fôrma de aço: diâmetro do pino ≤ 19 mm", o.d, 19, "mm", {});
      B.ver("Pino acima da fôrma ≥ 40 mm", 40, hPino - hF, "mm", {});
      B.ver("Largura média da nervura ≥ 50 mm", 50, o.bF, "mm", {});
    }
    /* passo ao longo da viga: nervura perpendicular manda o passo; senão, distribuído por igual no meio vão */
    var passo = nNervMeio ? o.sNerv * Math.max(1, Math.floor(nNervMeio / c.n)) : (L / 2) / c.n;
    var linhas = 1;
    if (!nNervMeio) { var minL = (o.tipoLaje === "deck" ? 4 : 6) * o.d; while (passo * linhas < minL && linhas < 3) linhas++; passo = passo * linhas; }
    var sMin = (o.tipoLaje === "deck" ? 4 : 6) * o.d, sMax = Math.min(8 * htot, o.tipoLaje === "deck" && o.orient === "perp" ? 915 : 1e9);
    B.ver("Espaçamento mínimo entre pinos ao longo da viga", sMin, passo, "mm", {});
    B.ver("Espaçamento máximo entre pinos ao longo da viga", passo, sMax, "mm", { item: "8 × espessura da laje" + (o.tipoLaje === "deck" && o.orient === "perp" ? " e 915 mm" : "") });
    if (nNervMeio && c.porNerv > 3) B.ver("Pinos por nervura", c.porNerv, 3, "un", {});
    if (linhas > 1 || c.porNerv > 1) { var largura = (Math.max(linhas, c.porNerv) - 1) * 4 * o.d + o.d; B.ver("Pinos lado a lado cabem na mesa (4 diâmetros entre eles)", largura, s.bf - 2 * 20, "mm", { item: "folga de 20 mm de cada lado" }); }

    /* ---------------- premissas, pendências */
    B.premissa("Edição", "ABNT NBR 8800:" + o.edicao);
    B.premissa("Perfil e aço", cat.nome + " · " + aco.id + " (fy " + fy + " MPa)", cat.fabricante || cat.serie);
    B.premissa("Laje", o.tipoLaje === "deck" ? "fôrma de aço: " + br(hF, 0) + " mm de nervura + " + br(tc, 0) + " mm de concreto, nervuras " + (o.orient === "perp" ? "perpendiculares" : "paralelas") : "maciça de " + br(tc, 0) + " mm");
    B.premissa("Concreto", "fck " + br(o.fck, 0) + " MPa · Ec = " + br(Ec, 0) + " MPa" + (o.edicao === "2024" ? " (" + AGREGADOS[o.agregado][1] + ")" : ""));
    B.premissa("Largura efetiva", br(b, 0) + " mm (" + bTxt.join(" + ") + ")");
    B.premissa("Cargas por metro", "peso próprio " + br(g1, 2) + " · revestimentos " + br(g2, 2) + " · sobrecarga " + br(q, 2) + " kN/m · na concretagem " + br(qc, 2) + " kN/m");
    B.premissa("Combinações", "última 1,35·laje + 1,25·aço + 1,5·(revestimentos + uso) · concretagem 1,25·laje + 1,15·aço + 1,3·obra");
    B.premissa("Peso da laje", br(wl, 2) + " kN/m²" + (o.pesoLaje != null ? " (informado)" : " (calculado a 25 kN/m³" + (hF ? ", meia nervura" : "") + ")"));
    B.premissa("Construção", o.escorada ? "escorada até o concreto atingir 0,75·fck" : "sem escora; travamentos intermediários na concretagem: " + o.trav);
    B.premissa("Retração", "εsh = 200·10⁻⁶ com Ec/3, como força excêntrica na laje", "modelo do comentário AISC I3");
    B.premissa("Fluência", "αE de longa duração = 3·αE");
    if (o.tipoLaje === "deck") B.pendencia("A fôrma de aço (vão na concretagem e laje mista) não foi verificada: confira na tabela do fabricante.");
    else B.pendencia("A laje entre as vigas (armadura e flecha) não foi verificada: calcule-a no concreto.");
    B.pendencia("Armadura transversal na linha dos conectores (cisalhamento longitudinal da laje) não calculada.");
    if (o.tipoLaje === "deck" && o.pesoLaje == null) B.pendencia("Peso da laje com fôrma estimado: informe o do catálogo do fabricante.");
    if (!o.escorada && o.trav === 0) B.aviso("Na concretagem a viga foi considerada sem travamento no vão inteiro. Se a fôrma fixada na mesa travar a viga, informe os travamentos.");
    if (linhas > 1) B.aviso("Pinos em " + linhas + " linhas lado a lado sobre a mesa.");
    B.norma("ABNT NBR 8800:" + o.edicao); B.norma("ABNT NBR 8681"); B.norma("ABNT NBR 6120");

    var dados = {
      entrada: o, perfil: cat.nome, aco: { id: aco.id, fy: fy }, s: { d: s.d, bf: s.bf, tf: s.tf, tw: s.tw, A: s.A, Ix: s.Ix, massa: cat.massa },
      b: b, trib: trib, L: L, tc: tc, hF: hF, wd: wd, wdc: wdc, g1: g1, g2: g2, q: q, MSd: MSd, VSd: VSd, VRd: VRd, MRd: mp.M, MRda: MRda,
      pn: mp, Fhd: Fhd, QRd: c.Q.Q, QRdConcreto: c.Q.concreto, QRdAco: c.Q.aco, Rg: c.ft.Rg, Rp: c.ft.Rp, caso: c.ft.caso, eta: eta, etaMin: c.etaMin.v,
      nMeio: c.n, nTotal: 2 * c.n, nCompleta: nCompleta, automatico: automatico, porNervura: c.porNerv, linhas: linhas, passo: passo, hPino: hPino, d: o.d,
      curta: Ss, longa: Sl, Ief: { curta: Is, longa: Il }, flecha: { g1: dg1, g2: dg2, d1: d1, fluencia: dfl, retracao: dsh, d2: d2, d3: d3, total: dtot, contraflecha: cf, final: dtot - cf, limite: lim }, sigma: sigma,
      quantidades: { acoKg: cat.massa * Lm, pinos: 2 * c.n, concretoM3: (tc + hF / 2) / 1000 * (trib / 1000) * Lm, lajeM2: trib / 1000 * Lm }
    };
    return B.fechar({ tipo: "misto", dados: dados, assinatura: N.assinatura(e) });
  }

  var Misto = { calcular: calcular, momentoPlastico: momentoPlastico, homogeneizada: homogeneizada, fatores: fatores, qrd: qrd, etaMinimo: etaMinimo, normalizar: normalizar, AGREGADOS: AGREGADOS, USOS: USOS, PINOS: PINOS };
  global.Misto = Misto;
  if (typeof module !== "undefined" && module.exports) module.exports = Misto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
